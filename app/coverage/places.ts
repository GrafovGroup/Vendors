import { provinces } from "@/lib/provinces";

export type PlaceRow = [
  id: string,
  name: string,
  type: string,
  region: string,
  latitude: number | null,
  longitude: number | null,
  aliases: string[],
];
export type Place = { province: string; row: PlaceRow; terms: string[] };
export const provinceName = (code: string, french: boolean) =>
  provinces.find(([p]) => p === code)?.[french ? 2 : 1] ?? code;

// Keep the printed name intact. Normalize only the search keys.
export function searchKey(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .replace(/œ/g, "oe")
    .replace(/æ/g, "ae")
    .replace(/['’`]/g, "")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .trim();
}
const cached = new Map<string, Promise<Place[]>>();
export function loadProvince(province: string) {
  let pending = cached.get(province);
  if (!pending) {
    pending = fetch("/data/places/" + province.toLowerCase() + ".json")
      .then(async (response) => {
        if (!response.ok) throw new Error("Community list unavailable");
        const rows: PlaceRow[] = await response.json();
        return rows.map((row) => ({
          province,
          row,
          terms: [row[1], ...row[6]].map(searchKey),
        }));
      })
      .catch((error) => {
        cached.delete(province);
        throw error;
      });
    cached.set(province, pending);
  }
  return pending;
}
export function matchingPlaces(places: Place[], text: string) {
  const needle = searchKey(text);
  if (!needle) return places;
  return places
    .map((place) => {
      let rank = 4;
      for (const term of place.terms) {
        if (term === needle) {
          rank = 0;
          break;
        }
        if (term.startsWith(needle)) rank = Math.min(rank, 1);
        else if (term.includes(" " + needle)) rank = Math.min(rank, 2);
        else if (term.includes(needle)) rank = Math.min(rank, 3);
      }
      return { place, rank };
    })
    .filter((hit) => hit.rank < 4)
    .sort(
      (a, b) =>
        a.rank - b.rank ||
        a.place.row[1].localeCompare(b.place.row[1]) ||
        a.place.province.localeCompare(b.place.province),
    )
    .map((hit) => hit.place);
}

const frenchFeatureNames: Record<string, string> = {
  ville: "Ville",
  city: "Ville",
  town: "Ville",
  village: "Village",
  hamlet: "Hameau",
  community: "Collectivité",
  municipality: "Municipalité",
  locality: "Localité",
  "named locality": "Localité nommée",
  "urban community": "Collectivité urbaine",
  "dispersed rural community": "Collectivité rurale dispersée",
  "compact rural community": "Collectivité rurale regroupée",
  "rural community": "Collectivité rurale",
  "residential area": "Secteur résidentiel",
  neighbourhood: "Quartier",
  "administrative sector": "Secteur administratif",
  settlement: "Établissement",
  "resort area": "Secteur de villégiature",
  "northern community": "Collectivité nordique",
  "district municipality": "Municipalité de district",
  "rural municipality": "Municipalité rurale",
  township: "Canton",
  "township municipality": "Municipalité de canton",
  "summer village": "Village estival",
  borough: "Arrondissement",
  "village municipality": "Municipalité de village",
  "resort village": "Village de villégiature",
  "rural village": "Village rural",
  "first nation": "Première Nation",
  "indian reserve": "Réserve indienne",
  "indigenous community": "Communauté autochtone",
  "census subdivision": "Subdivision de recensement",
  "local government district": "District d’administration locale",
  "regional municipality": "Municipalité régionale",
};
export function featureName(type: string, french: boolean) {
  return french ? frenchFeatureNames[type.toLowerCase()] || "Localité" : type;
}
