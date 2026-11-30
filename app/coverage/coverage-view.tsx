import { VendingPhoto } from "@/components/vending-photo";
import { SiteHeader, SiteFooter, localized } from "@/components/site-chrome";
import { provinces } from "@/lib/provinces";
import { Finder } from "./finder";
import { regionPhotoAlts } from "./photo-alts";
import { localQuestions } from "./regions";
import { cityAreas, cityName, cityPath, finderGuidePaths, guidePhotoPath } from "./city-index";
import { guideContent } from "./guide-content";
import { CoverageSelection, LocationLink } from "./browse-links";
import styles from "./coverage.module.css";

export type Query = { lang?: string; place?: string; service?: string };
const featuredCities = ["vancouver", "toronto", "montreal"].map((slug) => cityAreas.find((area) => area.slug === slug)!);
const featuredTowns = ["MB", "NL", "YT"].map((code) => cityAreas.find((area) => area.town && area.province === code)!);
export function CoverageView({
  query,
  province,
}: {
  query: Query;
  province?: readonly [string, string, string];
}) {
  const french = query.lang === "fr";
  const tr = (en: string, fr: string) => (french ? fr : en);
  const region = province?.[french ? 2 : 1];
  const path = "/coverage" + (province ? "/" + province[0].toLowerCase() : "");
  const localPages = province ? cityAreas.filter((area) => area.province === province[0])
    .sort((a, b) => cityName(a, french).localeCompare(cityName(b, french), french ? "fr-CA" : "en-CA")) : [];
  const params = new URLSearchParams();
  if (query.place) params.set("place", query.place);
  if (query.service) params.set("service", query.service);
  return (
    <div lang={french ? "fr" : "en"}>
      <SiteHeader
        french={french}
        path={path + (params.size ? "?" + params : "")}
      />
      <CoverageSelection initialService={query.service || ""}>
      <main id="main" className={"wrapper " + styles.main}>
        <nav
          aria-label={tr("Breadcrumb", "Fil d’Ariane")}
          className={styles.crumb}
        >
          <a href={localized("/", french)}>{tr("Home", "Accueil")}</a>
          <span>/</span>
          {province ? (
            <>
              <LocationLink path="/coverage" french={french}>
                {tr("Service areas", "Régions")}
              </LocationLink>
              <span>/</span>
              <strong>{region}</strong>
            </>
          ) : (
            <strong>{tr("Service areas", "Régions")}</strong>
          )}
        </nav>
        <div className={styles.overview}>
          <div className={styles.lead}>
            <p className="eyebrow">{tr("Service areas", "Régions")}</p>
            <h1>
              {region || tr("Find your community.", "Trouvez votre localité.")}
            </h1>
            <p>
              {province
                ? tr(
                    "Check vending options for your site and send a request with the community already filled in.",
                    "Explorez les options et envoyez une demande avec la localité de votre établissement déjà indiquée.",
                  )
                : tr(
                    "Start with a city, small town or remote site anywhere in Canada. We confirm each service at your address before preparing a quote.",
                    "Indiquez une ville, un village ou un site éloigné au Canada. Nous vérifions chaque service à votre adresse avant de préparer une offre.",
                  )}
            </p>
          </div>
          <VendingPhoto
            path={province ? "regions/" + province[0].toLowerCase() : "pages/coverage"}
            alt={province
              ? regionPhotoAlts[province[0].toLowerCase()][french ? 1 : 0]
              : tr("A route operator wheels bottled drinks from a van toward a vending machine.", "Une personne transporte des boissons en chariot d’une fourgonnette vers une distributrice.")}
            sizes="(max-width: 700px) 92vw, (max-width: 1440px) 37vw, 510px"
            className={styles.regionPhoto}
            priority
          />
          <Finder
            french={french}
            province={province?.[0]}
            placeId={query.place}
            guidePaths={finderGuidePaths(province ? localPages : cityAreas)}
          />
        </div>
        {!province && (
          <section className={styles.cityHighlights}>
            <h2>{tr("City and town vending guides", "Guides de vente automatisée par localité")}</h2>
            <ul>
              {[...featuredCities, ...featuredTowns].map((area) => (
                <li key={cityPath(area)}>
                  <LocationLink path={cityPath(area)} french={french}>
                    <VendingPhoto path={guidePhotoPath(area)} alt={guideContent(area, french).alt}
                      sizes="(max-width: 600px) 92vw, (max-width: 1440px) 30vw, 420px" />
                    <span>{cityName(area, french)} <span aria-hidden="true">→</span></span>
                  </LocationLink>
                </li>
              ))}
            </ul>
          </section>
        )}
        {province && [true, false].map((towns) => (
          <section className={styles.regions} key={towns ? "towns" : "metros"}>
            <h2>{towns ? tr("Smaller cities and towns", "Petites villes et localités")
              : tr("City and metro area guides", "Guides des villes et régions métropolitaines")}</h2>
            <ul>
              {localPages.filter((area) => Boolean(area.town) === towns).map((area) => (
                <li key={area.slug}>
                  <LocationLink path={cityPath(area)} french={french}>
                    {cityName(area, french)}
                  </LocationLink>
                </li>
              ))}
            </ul>
          </section>
        ))}
        {province && (
          <section className={styles.regionNote}>
            <h2>
              {tr(
                "What to include in your request",
                "À préciser dans votre demande",
              )}
            </h2>
            <p>{localQuestions[province[0]][french ? 1 : 0]}</p>
            <a className="textlink" href={localized("/services", french)}>
              {tr("Explore vending services", "Explorer les services")}
            </a>
          </section>
        )}
        <section className={styles.regions}>
          <h2>
            {tr(
              "Browse by province or territory",
              "Parcourir les provinces et les territoires",
            )}
          </h2>
          <ul>
            {provinces.map(([code, en, fr]) => (
              <li key={code}>
                <LocationLink path={"/coverage/" + code.toLowerCase()} french={french} current={province?.[0] === code}>
                  {french ? fr : en}
                </LocationLink>
              </li>
            ))}
          </ul>
        </section>
        <details className={styles.sources}>
          <summary>
            {tr(
              "About the community data",
              "À propos des données géographiques",
            )}
          </summary>
          <p>
            {tr(
              "Place names are drawn from official Canadian geographic data. A place in this search means we accept inquiries there. Our team verifies equipment, route capacity and any travel costs for each request.",
              "Les noms proviennent de données géographiques officielles canadiennes. Une localité affichée peut faire l’objet d’une demande. Notre équipe vérifie l’équipement, les tournées et les frais de déplacement pour chaque demande.",
            )}
          </p>
          <p>
            {tr(
              "Adapted from Natural Resources Canada’s Canadian Geographical Names Database and Statistics Canada’s 2026 census subdivision boundaries. Place names and administrative areas can change between editions.",
              "Données adaptées de la Base de données toponymiques du Canada de Ressources naturelles Canada et des limites des subdivisions de recensement de 2026 de Statistique Canada. Les noms et les limites peuvent changer entre les éditions.",
            )}
          </p>
          <a href="/data/places/manifest.json" className="textlink">
            {tr("Geographic data sources", "Sources des données géographiques")}
          </a>
          <p>
            {tr(
              "The local guides include all 2021 census metropolitan areas, every provincial and territorial capital, and every municipality with at least 200,000 residents in the 2021 Census.",
              "Les guides locaux couvrent toutes les régions métropolitaines du Recensement de 2021, les capitales provinciales et territoriales et toutes les municipalités d’au moins 200 000 habitants au Recensement de 2021.",
            )}{" "}
            <a href={french
              ? "https://www150.statcan.gc.ca/n1/daily-quotidien/220209/t002a-fra.htm"
              : "https://www150.statcan.gc.ca/n1/daily-quotidien/220209/t002a-eng.htm"}>
              {tr("Statistics Canada metropolitan areas", "Régions métropolitaines de Statistique Canada")}
            </a>{" · "}
            <a href={french
              ? "https://www150.statcan.gc.ca/t1/tbl1/fr/tv.action?pid=9810000201"
              : "https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=9810000201"}>
              {tr("2021 municipal population counts", "Population des municipalités en 2021")}
            </a>
          </p>
        </details>
      </main>
      </CoverageSelection>
      <SiteFooter french={french} />
    </div>
  );
}
