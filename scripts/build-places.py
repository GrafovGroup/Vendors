"""Build Canada's community search shards from public government files. Python 3 stdlib."""
import argparse
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
import csv
from datetime import date
import hashlib
import io
import json
from math import cos, floor, radians
from pathlib import Path
import re
from tempfile import TemporaryDirectory
from urllib.parse import urlencode
from urllib.request import urlopen
import unicodedata
from zipfile import ZipFile


CGN_URL = "https://ftp.maps.canada.ca/pub/nrcan_rncan/vector/geobase_cgn_toponyme/prov_csv_eng/cgn_canada_csv_eng.zip"
CENSUS_URL = "https://geo.statcan.gc.ca/geo_wa/rest/services/2026/Cartographic_boundary_files/MapServer"
PROVINCES = {
    "10": ("nl", "Newfoundland and Labrador"), "11": ("pe", "Prince Edward Island"),
    "12": ("ns", "Nova Scotia"), "13": ("nb", "New Brunswick"), "24": ("qc", "Quebec"),
    "35": ("on", "Ontario"), "46": ("mb", "Manitoba"), "47": ("sk", "Saskatchewan"),
    "48": ("ab", "Alberta"), "59": ("bc", "British Columbia"), "60": ("yt", "Yukon"),
    "61": ("nt", "Northwest Territories"), "62": ("nu", "Nunavut"),
}
# CGNDB classifies some transport, recreation and historical features as Populated Place.
NON_COMMUNITIES = {
    "Post Office", "Military Post Office", "Railway Point", "Railway Stop", "Railway Yard",
    "Railway Junction", "Station", "Metro Station", "REM Station", "Landing", "Ski Area",
    "Weather Station", "Research Station", "Customs Point", "Trading Post", "Fort", "Ranch",
    "Vacated or Seasonal Settlement", "Resort", "Resort Area", "Industrial Area", "Industrial Park",
    "Metropolitan Community Territory",
}
# These are statistical geographies or administrative districts. Inhabited places within
# them can still appear with their CGNDB names.
NON_SETTLEMENT_AREAS = {"NO", "SNO", "SC", "RDA", "FD"}
CSD_TYPES = {
    "C": "City", "CY": "City", "CV": "City", "CC": "Chartered Community",
    "CG": "Community Government", "CT": "Township Municipality", "CU": "United Townships Municipality",
    "DM": "District Municipality", "GR": "Regional Government", "HAM": "Hamlet",
    "ID": "Improvement District", "IM": "Island Municipality", "LGD": "Local Government District",
    "M": "Municipality", "MD": "Municipal District", "MÉ": "Municipality",
    "MRM": "Regional Municipality", "MU": "Municipality", "NH": "Northern Hamlet",
    "NV": "Northern Village", "PE": "Parish Municipality", "R": "Reserve",
    "RCR": "Rural Community", "RDR": "Rural District", "RGM": "Regional Municipality",
    "RM": "Rural Municipality", "RMU": "Resort Municipality", "RV": "Resort Village",
    "SA": "Special Area", "SÉ": "Settlement", "S-É": "Settlement", "SET": "Settlement",
    "SG": "Self-Government", "SM": "Specialized Municipality", "SV": "Summer Village",
    "T": "Town", "TP": "Township", "TV": "Town", "V": "Ville", "VC": "Cree Village",
    "VK": "Naskapi Village", "VL": "Village", "VN": "Northern Village",
}
URBAN_TYPES = {"C", "CY", "CV", "V", "T", "TV", "VL", "CG", "HAM", "NH", "NV", "RV", "SV", "VN", "VC", "VK"}
MUNICIPAL_TERMS = {"City", "Municipality", "Town", "Borough", "Village Municipality", "District Municipality",
                   "Northern Village Municipality", "Parish Municipality", "Township Municipality"}
# Search aliases used by the town itself. The printed federal name stays Mont-Royal.
LOCAL_ALIASES = {
    "2466072": ["Mount Royal", "Town of Mount Royal", "Ville de Mont-Royal", "TMR"],
    "2423027": ["Québec City", "Ville de Québec", "City of Québec"],
}


def key(value):
    return "".join(c for c in unicodedata.normalize("NFKD", value.casefold()) if c.isalnum())


def fetch(path, url):
    if not path.exists():
        with urlopen(url, timeout=150) as response:
            body = response.read()
        if path.suffix == ".json":
            parse_features(body)
        path.write_bytes(body)
    return path


def parse_features(body):
    payload = json.loads(body)
    if not payload.get("features") or payload.get("exceededTransferLimit"):
        raise ValueError("Incomplete Statistics Canada response")
    return payload["features"]


def source_urls():
    files = {"cgn.zip": CGN_URL}
    query = {"where": "1=1", "outFields": "CDUID,CDNAME", "returnGeometry": "false", "orderByFields": "CDUID", "f": "json"}
    files["cd.json"] = CENSUS_URL + "/4/query?" + urlencode(query)
    for code in PROVINCES:
        query = {"where": f"PRUID='{code}'", "outFields": "CSDUID,CSDNAME,CSDENAME,CSDFNAME,CSDTYPE,PRUID",
                 "returnGeometry": "true", "outSR": "4326", "maxAllowableOffset": "0.005",
                 "geometryPrecision": 4, "orderByFields": "CSDUID", "f": "json"}
        files[code + ".json"] = CENSUS_URL + "/6/query?" + urlencode(query)
    return files


def gazetteer(path):
    groups = defaultdict(dict)
    with ZipFile(path) as archive:
        member, = [f for f in archive.infolist() if f.filename.endswith(".csv")]
        snapshot = date(*member.date_time[:3]).isoformat()
        with archive.open(member) as stream:
            for src in csv.DictReader(io.TextIOWrapper(stream, encoding="utf-8-sig")):
                term = src["Generic Term"]
                if (src["Generic Category"] != "Populated Place" or term in NON_COMMUNITIES
                        or term.startswith(("Abandoned", "Former"))):
                    continue
                places = groups[src["Province - Territory"]]
                # One toponymic feature can have several official names and scripts.
                feature = src["Toponymic Feature ID"]
                if feature not in places:
                    places[feature] = []
                places[feature].append(src)
    return groups, snapshot


class CensusGeography:
    """Index ring bounds by whole degree. A point in a hole toggles back outside."""
    def __init__(self, features):
        self.attributes = {}
        self.cells = defaultdict(list)
        self.rings = defaultdict(list)
        for feature in features:
            attrs = feature["attributes"]
            uid = attrs["CSDUID"]
            self.attributes[uid] = attrs
            for ring in (feature.get("geometry") or {}).get("rings", []):
                xs, ys = zip(*ring)
                box = min(xs), min(ys), max(xs), max(ys)
                self.rings[uid].append((box, ring))
                for x in range(floor(box[0]), floor(box[2]) + 1):
                    for y in range(floor(box[1]), floor(box[3]) + 1):
                        self.cells[x, y].append((uid, box, ring))

    def near_boundary(self, uid, lon, lat):
        # Approximate local distances in km. A gazetteer point can be slightly offshore
        # of a coastal community in the simplified cartographic geometry.
        kx = 111.32 * cos(radians(lat))
        for (x0, y0, x1, y1), ring in self.rings[uid]:
            if not (x0 - 2/kx <= lon <= x1 + 2/kx and y0 - 2/111 <= lat <= y1 + 2/111):
                continue
            ax, ay = (ring[-1][0] - lon) * kx, (ring[-1][1] - lat) * 111
            for x, y in ring:
                bx, by = (x - lon) * kx, (y - lat) * 111
                vx, vy = bx - ax, by - ay
                length_squared = vx * vx + vy * vy
                t = max(0, min(1, -(ax * vx + ay * vy) / length_squared)) if length_squared else 0
                if (ax + t * vx) ** 2 + (ay + t * vy) ** 2 <= 4:
                    return True
                ax, ay = bx, by
        return False

    def containing(self, x, y):
        hits = set()
        for uid, (x0, y0, x1, y1), ring in self.cells[floor(x), floor(y)]:
            if x0 <= x <= x1 and y0 <= y <= y1 and inside_ring(x, y, ring):
                hits.symmetric_difference_update([uid])
        return hits.pop() if len(hits) == 1 else None


def inside_ring(x, y, ring):
    inside = False
    last_x, last_y = ring[-1]
    for next_x, next_y in ring:
        if (next_y > y) != (last_y > y):
            crossing = next_x + (last_x - next_x) * (y - next_y) / (last_y - next_y)
            if x < crossing:
                inside = not inside
        last_x, last_y = next_x, next_y
    return inside


def combine_province(features, place_groups, divisions):
    geography = CensusGeography(features)
    municipalities, names, rows, best_rank = {}, {}, [], {}
    urban_names = defaultdict(set)
    for uid, attrs in geography.attributes.items():
        code = attrs["CSDTYPE"]
        if code in NON_SETTLEMENT_AREAS:
            continue
        name = attrs["CSDNAME"]
        alternatives = [attrs.get("CSDENAME"), attrs.get("CSDFNAME"), *LOCAL_ALIASES.get(uid, [])]
        aliases = sorted({alt for alt in alternatives if alt and alt != name})
        row = ["c-" + uid, name, CSD_TYPES.get(code, "Census Subdivision"), divisions.get(uid[:4], ""), None, None, aliases]
        rows.append(row)
        municipalities[uid] = row
        names[uid] = {key(t) for t in [name, *aliases]}
        if code in URBAN_TYPES:
            for normalized in names[uid]:
                urban_names[normalized].add(uid)

    for variants in place_groups.values():
        # The alphabetical CGNDB identifier gives deterministic selection between official forms.
        src = min(variants, key=lambda v: v["CGNDB ID"])
        name, term = src["Geographical Name"], src["Generic Term"]
        lat, lon = float(src["Latitude"]), float(src["Longitude"])
        all_names = {v[f] for v in variants for f in ["Geographical Name", "Syllabic Form"] if v[f]}
        host = geography.containing(lon, lat)
        if term in {"City", "Town", "Village", "Hamlet", "Northern Hamlet", "Organized Hamlet", "Northern Village"}:
            candidates = set().union(*(urban_names[key(n)] for n in all_names))
            if candidates and host not in candidates:
                nearby = [uid for uid in candidates if geography.near_boundary(uid, lon, lat)]
                if len(nearby) == 1:
                    host = nearby[0]
        attrs = geography.attributes.get(host, {})
        row = municipalities.get(host)
        if row and names[host].intersection(map(key, all_names)) and (
            attrs["CSDTYPE"] in URBAN_TYPES or term in MUNICIPAL_TERMS or row[2] == term
        ):
            row[6] = sorted((set(row[6]) | all_names) - {row[1]})
            rank = (term in MUNICIPAL_TERMS or term == row[2], int(src["Relevance at Scale"] or "0"))
            if host not in best_rank or rank > best_rank[host]:
                row[4:6] = [round(lat, 4), round(lon, 4)]
                best_rank[host] = rank
            continue
        region = attrs.get("CSDNAME", "")
        if attrs.get("CSDTYPE") in NON_SETTLEMENT_AREAS or not region or key(region) == key(name):
            region = divisions.get((host or "")[:4], "") or src["Location"]
        region = re.sub(r"\s+", " ", region.replace(";", ",")).strip()
        rows.append(["g-" + src["CGNDB ID"].lower(), name, term, region,
                     round(lat, 4), round(lon, 4), sorted(all_names - {name})])
    return sorted(rows, key=lambda r: (key(r[1]), r[1], r[0]))


def build(cache, out):
    cache.mkdir(parents=True, exist_ok=True)
    files = source_urls()
    with ThreadPoolExecutor(max_workers=4) as pool:
        list(pool.map(lambda item: fetch(cache / item[0], item[1]), files.items()))
    groups, snapshot = gazetteer(cache / "cgn.zip")
    divisions = {row["attributes"]["CDUID"]: row["attributes"]["CDNAME"]
                 for row in parse_features((cache / "cd.json").read_bytes())}
    counts, output, ids = {}, {}, set()
    for code, (abbreviation, province) in PROVINCES.items():
        features = parse_features((cache / (code + ".json")).read_bytes())
        if not groups[province] or any(f["attributes"]["PRUID"] != code for f in features):
            raise ValueError("Incomplete provincial coverage for " + province)
        rows = combine_province(features, groups[province], divisions)
        for row in rows:
            if row[0] in ids or not row[1].strip():
                raise ValueError(f"Duplicate identifier or blank place: {row}")
            ids.add(row[0])
        counts[abbreviation] = len(rows)
        output[abbreviation + ".json"] = "[\n" + ",\n".join(compact(row) for row in rows) + "\n]\n"
    manifest = {"version": 1, "total": sum(counts.values()), "provinces": counts,
                "fields": ["id", "name", "type", "region", "lat", "lon", "aliases"],
                "gazetteerArchiveDate": snapshot, "censusReferenceDate": "2026-01-01",
                "sources": {"gazetteer": CGN_URL, "census": CENSUS_URL},
                "inputSHA256": {name: hashlib.sha256((cache / name).read_bytes()).hexdigest() for name in files}}
    output["manifest.json"] = json.dumps(manifest, ensure_ascii=False, indent=2) + "\n"
    out.mkdir(parents=True, exist_ok=True)
    for filename, content in output.items():
        dest = out / filename
        temp = dest.with_suffix(".tmp")
        temp.write_text(content, encoding="utf-8")
        temp.replace(dest)
    print(f"{sum(counts.values()):,} records across {len(counts)} provinces and territories")


def compact(row):
    return json.dumps(row, ensure_ascii=False, separators=(",", ":"), allow_nan=False)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--cache", type=Path, help="Reuse a directory of original downloaded sources")
    parser.add_argument("--output", type=Path, default=Path(__file__).resolve().parents[1] / "public/data/places")
    args = parser.parse_args()
    with TemporaryDirectory() as temporary:
        build(args.cache or Path(temporary), args.output)
