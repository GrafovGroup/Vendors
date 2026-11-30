"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { MapPin, Search } from "lucide-react";
import { provinces } from "@/lib/provinces";
import { services } from "@/app/intake/options";
import {
  loadProvince,
  matchingPlaces,
  featureName,
  provinceName,
  type Place,
} from "./places";
import { currentCoverage } from "@/lib/coverage-status";
import styles from "./coverage.module.css";

const postalPattern =
  /^[ABCEGHJ-NPRSTVXY]\d[ABCEGHJ-NPRSTV-Z]\s?\d[ABCEGHJ-NPRSTV-Z]\d$/i;
type Props = {
  french: boolean;
  province?: string;
  placeId?: string;
  service?: string;
};

export function Finder({
  french,
  province = "",
  placeId = "",
  service = "",
}: Props) {
  const tr = (en: string, fr: string) => (french ? fr : en);
  const searchInput = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [selection, setSelection] = useState(service);
  const [limit, setLimit] = useState(10);
  const [retry, setRetry] = useState(0);
  const [state, setState] = useState<{
    places: Place[];
    loading: boolean;
    failed: boolean;
  }>({ places: [], loading: false, failed: false });
  const lookup = Boolean(province) || query.trim().length >= 2;
  const isPostal = postalPattern.test(query.trim());
  useEffect(() => {
    // A visitor can start typing while the search JavaScript is loading.
    if (searchInput.current) setQuery(searchInput.current.value);
  }, []);
  useEffect(() => {
    if (!lookup || isPostal) {
      setState({ places: [], loading: false, failed: false });
      return;
    }
    let current = true;
    setState({ places: [], loading: true, failed: false });
    const codes = province ? [province] : provinces.map((p) => p[0]);
    Promise.allSettled(codes.map(loadProvince)).then((results) => {
      if (current)
        setState({
          places: results.flatMap((v) =>
            v.status === "fulfilled" ? v.value : [],
          ),
          loading: false,
          failed: results.some((v) => v.status === "rejected"),
        });
    });
    return () => {
      current = false;
    };
  }, [province, lookup, isPostal, retry]);
  const selected =
    placeId && !query
      ? state.places.find((p) => p.row[0] === placeId)
      : undefined;
  const approved =
    selected && selection
      ? currentCoverage(selected.province, selected.row[0], selection)
      : undefined;
  const statusLabels = {
    confirmed: tr("Route confirmed", "Tournée confirmée"),
    conditional: tr("Available with conditions", "Service sous conditions"),
    unavailable: tr(
      "Temporarily unavailable",
      "Service temporairement indisponible",
    ),
  };
  const hits = useMemo(
    () => matchingPlaces(state.places, query),
    [state.places, query],
  );
  const duplicated = useMemo(() => {
    const seen = new Set<string>();
    const duplicates = new Set<string>();
    for (const { province: code, row } of hits) {
      const key = [code, row[1], row[3]].join("|");
      if (seen.has(key)) duplicates.add(key);
      seen.add(key);
    }
    return duplicates;
  }, [hits]);
  const serviceChoices = services.filter((s) => s[0] !== "unsure");
  function href(path: string, params: Record<string, string> = {}) {
    const values = new URLSearchParams();
    for (const [k, v] of Object.entries({
      ...params,
      service: selection,
      lang: french ? "fr" : "",
    }))
      if (v) values.set(k, v);
    return path + (values.size ? "?" + values : "");
  }
  const regionText = (place: Place) =>
    [place.row[3], provinceName(place.province, french)]
      .filter(Boolean)
      .join(" · ");
  return (
    <div className={styles.finder} id="community-search">
      <div className={styles.inputs}>
        <label>
          {tr(
            "City, town, community or postal code",
            "Ville, village, localité ou code postal",
          )}
          <div className={styles.searchBox}>
            <Search size={19} aria-hidden="true" />
            <input
              type="search"
              ref={searchInput}
              defaultValue=""
              placeholder={tr("Enter a place name", "Entrez un nom de lieu")}
              autoComplete="off"
              onChange={(event) => {
                setQuery(event.target.value);
                setLimit(10);
              }}
            />
          </div>
        </label>
        <label>
          {tr("Service", "Service")}
          <select
            value={selection}
            onChange={(event) => setSelection(event.target.value)}
          >
            <option value="">
              {tr("Help me choose", "Aidez-moi à choisir")}
            </option>
            {serviceChoices.map(([id, en, fr]) => (
              <option value={id} key={id}>
                {french ? fr : en}
              </option>
            ))}
          </select>
        </label>
      </div>
      {selected && (
        <div className={styles.selected}>
          <p className="eyebrow">
            <MapPin size={16} />
            {tr("Selected community", "Localité sélectionnée")}
          </p>
          <h2>{selected.row[1]}</h2>
          <p>{regionText(selected)}</p>
          {selection && (
            <p>
              <strong>
                {approved
                  ? statusLabels[approved.status]
                  : tr("Availability on request", "Disponibilité sur demande")}
              </strong>
              {approved ? " — " + (french ? approved.fr : approved.en) : ""}
            </p>
          )}
          <p>
            {tr(
              "Send us the site details. We’ll check the equipment, delivery route and service schedule for this address.",
              "Envoyez-nous les détails de votre établissement. Nous vérifierons l’équipement, le trajet de livraison et la fréquence des visites pour cette adresse.",
            )}
          </p>
          <a
            className="action action-red"
            href={href("/request", {
              placeId: selected.row[0],
              city: selected.row[1],
              province: selected.province,
            })}
          >
            {approved?.status === "unavailable"
              ? tr(
                  "Ask about future service",
                  "Se renseigner sur un service futur",
                )
              : tr("Request service here", "Demander un service ici")}
          </a>
        </div>
      )}
      <div aria-live="polite" className={styles.resultNote}>
        {state.loading
          ? tr("Loading communities…", "Chargement des localités…")
          : isPostal
            ? tr(
                "Continue with this postal code and confirm the community on the form.",
                "Continuez avec ce code postal et précisez la localité dans le formulaire.",
              )
            : state.failed
              ? tr(
                  "Part of the community list could not be loaded. You can still enter your location in the request form.",
                  "Une partie de la liste est indisponible. Vous pouvez toujours saisir votre localité dans le formulaire.",
                )
              : !lookup
                ? tr(
                    "Enter at least two characters to search across Canada, or choose a province or territory below.",
                    "Saisissez au moins deux caractères pour chercher au Canada ou choisissez une province ou un territoire ci-dessous.",
                  )
                : selected
                  ? ""
                  : placeId && !query
                    ? tr(
                        "This place could not be matched. Search for its current name or enter it on the form.",
                        "Cette localité est introuvable. Cherchez son nom actuel ou saisissez-le dans le formulaire.",
                      )
                    : hits.length
                      ? tr(
                          `${hits.length.toLocaleString("en-CA")} matching ${hits.length === 1 ? "place" : "places"}`,
                          `${hits.length.toLocaleString("fr-CA")} ${hits.length === 1 ? "localité trouvée" : "localités trouvées"}`,
                        )
                      : tr(
                          "No matching community found. You can enter your location directly.",
                          "Aucune localité trouvée. Vous pouvez inscrire votre emplacement directement.",
                        )}
      </div>
      {state.failed && (
        <button
          className="textlink"
          type="button"
          onClick={() => setRetry(retry + 1)}
        >
          {tr("Retry search", "Réessayer")}
        </button>
      )}
      {!selected && !isPostal && !state.loading && lookup && (
        <>
          <ul className={styles.results}>
            {hits.slice(0, limit).map((place) => (
              <li key={place.province + place.row[0]}>
                <a
                  href={href("/coverage/" + place.province.toLowerCase(), {
                    place: place.row[0],
                  })}
                >
                  <span>{place.row[1]}</span>
                  <small>
                    {regionText(place)}
                    {place.row[2]
                      ? " · " + featureName(place.row[2], french)
                      : ""}
                    {duplicated.has(
                      [place.province, place.row[1], place.row[3]].join("|"),
                    ) &&
                    place.row[4] !== null &&
                    place.row[5] !== null
                      ? ` · ${place.row[4].toFixed(3)}°, ${place.row[5].toFixed(3)}°`
                      : ""}
                  </small>
                </a>
              </li>
            ))}
          </ul>
          {hits.length > limit && (
            <button
              type="button"
              className={styles.more}
              onClick={() => setLimit(limit + 25)}
            >
              {tr("Show more communities", "Afficher plus de localités")}
            </button>
          )}
        </>
      )}
      {(!selected || query) && (
        <a
          className={"textlink " + styles.manual}
          href={href(
            "/request",
            isPostal
              ? { postalCode: query.trim().toUpperCase(), province }
              : { city: query.trim(), province },
          )}
        >
          {isPostal
            ? tr(
                "Continue with this postal code",
                "Continuer avec ce code postal",
              )
            : query.trim()
              ? tr(
                  "Enter this location manually",
                  "Saisir cet emplacement manuellement",
                )
              : tr(
                  "Enter my location manually",
                  "Saisir mon emplacement manuellement",
                )}
        </a>
      )}
    </div>
  );
}
