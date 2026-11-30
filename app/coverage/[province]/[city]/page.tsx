import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { localized, SiteFooter, SiteHeader } from "@/components/site-chrome";
import { VendingPhoto } from "@/components/vending-photo";
import { coverageStatusLabel, currentCoverage } from "@/lib/coverage-status";
import { pageMetadata, siteOrigin } from "@/lib/page-metadata";
import { provinces } from "@/lib/provinces";
import { services } from "@/lib/services";
import { cityAreas, cityName, cityPath, guidePhotoPath } from "../../city-index";
import { guideContent } from "../../guide-content";
import type { Query } from "../../coverage-view";
import styles from "../../coverage.module.css";

type Props = {
  params: Promise<{ province: string; city: string }>;
  searchParams: Promise<Query>;
};

function findArea(params: Awaited<Props["params"]>) {
  return cityAreas.find((area) => area.province.toLowerCase() === params.province && area.slug === params.city);
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const [location, query] = await Promise.all([params, searchParams]);
  const area = findArea(location);
  if (!area) return {};
  const french = query.lang === "fr";
  const name = cityName(area, french);
  const locationLabel = area.town ? name + ", " + area.province : name;
  const title = french ? locationLabel + " | Services de distributrices" : "Vending services in " + locationLabel;
  const { intro: description, alt } = guideContent(area, french);
  const url = siteOrigin + localized(cityPath(area), french);
  const image = siteOrigin + "/images/" + guidePhotoPath(area) + ".webp";
  return {
    ...pageMetadata(cityPath(area), french, title, description),
    openGraph: {
      title, description, url, siteName: "Vendors.ca", type: "website",
      locale: french ? "fr_CA" : "en_CA",
      alternateLocale: french ? "en_CA" : "fr_CA",
      images: [{ url: image, width: 1000, height: 667, alt }],
    },
    twitter: { card: "summary_large_image", title, description, images: [{ url: image, alt }] },
  };
}

export default async function CityPage({ params, searchParams }: Props) {
  const [location, query] = await Promise.all([params, searchParams]);
  const area = findArea(location);
  if (!area) notFound();
  const french = query.lang === "fr";
  const lang = french ? "fr" : "en";
  const tr = (en: string, fr: string) => french ? fr : en;
  const name = cityName(area, french);
  const region = provinces.find(([code]) => code === area.province)!;
  const regionPath = "/coverage/" + location.province;
  const info = guideContent(area, french);
  const place = area.places.find(([id]) => id === query.place) || area.places[0];
  const service = services.find((item) => item.id === query.service);
  const selectedService = service ? "?service=" + service.id : "";
  const pageParams = new URLSearchParams();
  if (area.places.length > 1 && query.place === place[0]) pageParams.set("place", place[0]);
  if (service) pageParams.set("service", service.id);
  const headerPath = cityPath(area) + (pageParams.size ? "?" + pageParams : "");
  const requestPath = (municipality: typeof place) => {
    const city = area.places.length === 1 && !area.town ? name : municipality[1];
    const values = new URLSearchParams({ city, province: area.province, placeId: municipality[0] });
    if (service) values.set("service", service.id);
    return "/request?" + values;
  };
  const approved = service && currentCoverage(area.province, place[0], service.id);
  const subject = area.places.length > 1 ? place[1] : name;
  const cta = approved?.status === "unavailable"
    ? tr("Ask about future service", "Se renseigner sur un service futur")
    : tr("Request service", "Demander un service");
  return (
    <div lang={lang}>
      <SiteHeader french={french} path={headerPath} requestPath={requestPath(place)} />
      <main id="main" className={"wrapper " + styles.main}>
        <nav aria-label={tr("Breadcrumb", "Fil d’Ariane")} className={styles.crumb}>
          <a href={localized("/coverage" + selectedService, french)}>{tr("Service areas", "Régions")}</a>
          <span aria-hidden="true">/</span>
          <a href={localized(regionPath + selectedService, french)}>{region[french ? 2 : 1]}</a>
          <span aria-hidden="true">/</span>
          <strong>{name}</strong>
        </nav>
        <section className={styles.cityHero}>
          <div>
            <p className="eyebrow">{tr("Commercial vending services", "Services de distributrices commerciales")}</p>
            <h1>{name}</h1>
            <p className={styles.cityIntro}>{info.intro}</p>
            <a href={localized(requestPath(place), french)} className="action action-red">
              {cta}{area.places.length > 1 ? " · " + subject : ""}
            </a>
            {service && <p className={styles.cityStatus}>
              <strong>{service[lang]}</strong>{" · "}
              {approved
                ? coverageStatusLabel(approved.status, french) + " · " + approved[lang]
                : tr("Availability on request", "Disponibilité sur demande")}
            </p>}
            {area.town && !service && <p className={styles.cityStatus}>{tr(
              "We’ll confirm the refill route and delivery costs for your address.",
              "Nous confirmerons la tournée de remplissage et les frais de livraison à votre adresse.",
            )}</p>}
          </div>
          <VendingPhoto path={guidePhotoPath(area)} alt={info.alt}
            sizes="(max-width: 760px) 92vw, (max-width: 1440px) 42vw, 590px"
            className={styles.cityPhoto} priority />
        </section>
        {area.places.length > 1 && (
          <section className={styles.regions}>
            <h2>{tr("Choose your site’s municipality", "Choisissez la municipalité du site")}</h2>
            <ul>{area.places.map((municipality) => (
              <li key={municipality[0]}><a href={localized(requestPath(municipality), french)}>{municipality[1]}</a></li>
            ))}</ul>
          </section>
        )}
        <section className={styles.regions}>
          <h2>{tr("Services to consider", "Services à considérer")}</h2>
          <ul>{info.services.map((id) => {
            const item = services.find((entry) => entry.id === id)!;
            return <li key={id}><a href={localized("/services/" + id, french)}>{item[lang]}</a></li>;
          })}</ul>
          <a className="textlink" href={localized("/services", french)}>{tr("Explore all vending services", "Voir tous les services de distributrices")}</a>
        </section>
        <section className={info.source ? styles.townPlanning : styles.cityPlanning}>
          <div className={styles.regionNote}>
            <h2>{tr("Planning a delivery", "Préparer la livraison")}</h2>
            <p>{info.tip || tr(
              "Send us your site address, expected daily use and receiving hours. We’ll check equipment, refill frequency and delivery costs for that location before preparing a quote.",
              "Indiquez l’adresse du site, l’utilisation quotidienne prévue et vos heures de réception. Nous vérifierons l’équipement, la fréquence des visites et les frais de livraison à cette adresse avant de préparer une soumission.",
            )}</p>
            <a className="textlink" href={localized(regionPath + selectedService, french) + "#community-search"}>
              {tr("Find another city or small town", "Chercher une autre ville ou un village")}
            </a>
          </div>
          {info.source && <aside className={styles.localSource}>
            <h3>{tr("Local reference", "Référence locale")}</h3>
            <a className="textlink" href={info.source.url}>{info.source.label}</a>
          </aside>}
          {info.detailAlt && <VendingPhoto path={guidePhotoPath(area) + "-detail"} alt={info.detailAlt}
            sizes="(max-width: 760px) 92vw, (max-width: 1440px) 38vw, 535px"
            className={styles.cityPhoto} />}
        </section>
      </main>
      <SiteFooter french={french} />
    </div>
  );
}
