import { localized } from "@/components/site-chrome";
import { buyerNotices, reviewedOn, type BuyerNotice, type NoticePortal } from "@/data/tender-notices";
import { getTenderFeed } from "@/data/tender-feed";
import { pageMetadata } from "@/lib/page-metadata";
import styles from "./tenders.module.css";

export const dynamic = "force-dynamic";
type Props = { searchParams: Promise<{ lang?: string; source?: string }> };
const platformFilters: Record<string, NoticePortal> = { merx: "MERX", bidsandtenders: "bids&tenders", bcbid: "BC Bid" };
const title = ["Canadian vending tenders", "Appels d’offres canadiens en distribution automatique"];
const description = [
  "Find public contracts and requests for information for vending machines, self-service food and concession beverage supply. Check upcoming deadlines and open the buyer’s instructions.",
  "Repérez les marchés publics et les demandes de renseignements pour les distributrices, les repas en libre-service et les boissons vendues au comptoir. Consultez les échéances et les instructions de l’acheteur.",
];
const types = { RFP: ["Request for proposals", "Demande de propositions"], RFI: ["Request for information", "Demande de renseignements"], ITT: ["Invitation to tender", "Appel d’offres"] };
const date = (iso: string, french: boolean) => new Intl.DateTimeFormat(french ? "fr-CA" : "en-CA", { timeZone: "UTC", year: "numeric", month: "long", day: "numeric" }).format(new Date(iso.slice(0, 10) + "T12:00:00Z"));

export async function generateMetadata({ searchParams }: Props) {
  const french = (await searchParams).lang === "fr";
  return pageMetadata("/tenders", french, title[+french], description[+french]);
}

function Notice({ record, french, past }: { record: BuyerNotice; french: boolean; past: boolean }) {
  const i = +french;
  const localTime = new Intl.DateTimeFormat(french ? "fr-CA" : "en-CA", { hour: "numeric", minute: "2-digit", timeZone: "UTC" }).format(new Date(record.closes.slice(0, 19) + "Z"));
  return <article className={styles.notice}>
    <div className={styles.deadline}>
      <span>{past ? (french ? "Clôture passée" : "Past deadline") : (french ? "Date de clôture" : "Closes")}</span>
      <time dateTime={record.closes}>{date(record.closes, french)}<small>{localTime} · {record.zone[i]}</small></time>
    </div>
    <div className={styles.details}>
      <p className={styles.byline}>{record.buyer[i]} · {record.region}</p>
      <h3>{record.title[i]}</h3>
      <p>{record.scope[i]}</p>
      <p className={styles.facts}>{types[record.type][i]} · {record.reference} · {record.portals.join(" / ")}{record.awarded ? (french ? " · Attribué" : " · Awarded") : ""}</p>
      <div className={styles.links}>
        {record.bidSystem && <a className="textlink" href={record.bidSystem}>{french ? "Ouvrir le portail de l’acheteur" : "Open buyer’s bid portal"} <span aria-hidden="true">↗</span></a>}
        <a className="textlink" href={french && record.urlFr || record.url}>{french ? "Consulter la source de l’acheteur" : "View buyer’s procurement source"} <span aria-hidden="true">↗</span></a>
      </div>
    </div>
  </article>;
}

export default async function TendersPage({ searchParams }: Props) {
  const query = await searchParams;
  const french = query.lang === "fr";
  const i = +french;
  const t = (en: string, fr: string) => french ? fr : en;
  const source = query.source && Object.hasOwn(platformFilters, query.source) ? platformFilters[query.source] : undefined;
  const now = Date.now();
  const records = buyerNotices.filter(n => !source || n.portals.includes(source));
  const byTime = (a: BuyerNotice, b: BuyerNotice) => Date.parse(a.closes) - Date.parse(b.closes);
  const active = records.filter(n => Date.parse(n.closes) > now && !n.awarded).sort(byTime);
  const past = records.filter(n => Date.parse(n.closes) <= now || n.awarded).sort((a,b) => byTime(b,a));
  const feed = await getTenderFeed();
  const supplement = feed.notices.filter(n => (!source || n.platform === source) && Date.parse(n.closingDate) > now && !buyerNotices.some(r => [r.url,r.urlFr].includes(n.sourceEn) || r.reference === n.id));
  const filters = (key?: string) => localized("/tenders" + (key ? "?source=" + key : ""), french) + "#notices";
  return <main id="main" className={styles.main}>
    <header className={styles.hero}><div className={`wrapper ${styles.heroInner}`}>
      <nav aria-label={t("Breadcrumb", "Fil d’Ariane")}><a href={localized("/procurement", french)}>{t("Procurement guide", "Guide d’approvisionnement")}</a> / {t("Tenders", "Appels d’offres")}</nav>
      <h1>{title[i]}</h1><p>{description[i]}</p>
      <a className="action action-red" href="#notices">{t("See deadlines", "Voir les échéances")}</a>
    </div></header>
    <div className={`wrapper ${styles.layout}`}>
      <div className={styles.results} id="notices">
        <h2>{t("Upcoming deadlines", "Échéances à venir")}</h2>
        <p>{t("Filter by the portal where the opportunity was advertised. Check the buyer’s latest addenda before preparing a response.", "Filtrez selon le portail où le marché a été annoncé. Consultez les derniers addendas de l’acheteur avant de préparer votre réponse.")}</p>
        <nav className={styles.filters} aria-label={t("Filter by portal", "Filtrer par portail")}>
          <a href={filters()} aria-current={source ? undefined : "true"}>{t("All portals", "Tous les portails")}</a>
          {Object.entries(platformFilters).map(([key, name]) => <a key={key} href={filters(key)} aria-current={name === source ? "true" : undefined}>{name}</a>)}
        </nav>
        {active.map(n => <Notice key={n.reference} record={n} french={french} past={false} />)}
        {!active.length && !supplement.length && <p className={styles.empty}>{t("No upcoming deadline is listed here for this selection. Check the portal searches for new notices.", "Aucune échéance à venir n’est affichée pour cette sélection. Consultez les portails pour les nouveaux avis.")}</p>}
        {!!supplement.length && <section className={styles.supplement}>
          <h3>{t("Additional open notices from CanadaBuys", "Autres avis ouverts sur AchatsCanada")}</h3>
          {supplement.map(n => <article key={n.id}><p className={styles.byline}>{(french ? n.buyerFr : n.buyerEn) || n.buyerEn || n.buyerFr} · {n.platform}</p>
            <h4><a href={french ? n.sourceFr : n.sourceEn}>{(french ? n.titleFr : n.titleEn) || n.titleEn || n.titleFr}</a></h4>
            <span>{t("Closing date", "Date de clôture")} · {date(n.closingDate, french)} · {n.id}</span>
          </article>)}
        </section>}
        <p className={styles.review}>{t("Buyer notices reviewed", "Avis des acheteurs vérifiés le")} <time dateTime={reviewedOn}>{date(reviewedOn,french)}</time>.{" "}
          {feed.checked && <>{t("CanadaBuys open data checked", "Données ouvertes d’AchatsCanada consultées le")} <time dateTime={feed.checked}>{date(feed.checked, french)}</time>. </>}
          {!feed.available && t("The CanadaBuys feed is temporarily unavailable.", "Le flux d’AchatsCanada est temporairement indisponible.")}</p>
        {past.length > 0 && <details className={styles.archive}><summary>{t("Past deadlines", "Échéances passées")} ({past.length})</summary>{past.map(n => <Notice key={n.reference} record={n} french={french} past />)}</details>}
      </div>
      <aside className={styles.aside}>
        <section><h2>{t("Search the portals", "Rechercher dans les portails")}</h2>
          <p>{t("Search Canada-wide for vending machines, micro-markets, smart fridges, office coffee and concession beverages. Also try French terms such as « distributrices » and « distribution automatique ».", "Recherchez au Canada les distributrices, les micromarchés, les frigos intelligents, le café au bureau et les boissons pour comptoirs. Essayez aussi les termes anglais « vending machines » et « micro-markets ».")}</p>
          <a className="textlink" href="https://www.merx.com/public/solicitations/open">{t("Search MERX", "Rechercher sur MERX")} ↗</a>
          <a className="textlink" href="https://bidsandtenders.com/bid-opportunities/">{t("Search bids&tenders", "Rechercher sur bids&tenders")} ↗</a>
        </section>
        <section><h2>{t("What this page covers", "Couverture de cette page")}</h2>
          <p>{t("The list combines buyer-issued notices with matches in the federal open-data feed that identify MERX or bids&tenders. Some buyers publish only inside a portal. Its search and supplier alerts can surface opportunities before they appear here.", "La liste réunit les avis d’acheteurs et les marchés du jeu de données fédéral qui renvoient à MERX ou à bids&tenders. Certains acheteurs publient uniquement sur un portail. Ses outils de recherche et ses alertes peuvent signaler des occasions avant leur affichage ici.")}</p>
          <a className="textlink" href="https://open.canada.ca/data/dataset/6abd20d4-7a1c-4b38-baa2-9525d0bb2fd2">{t("CanadaBuys tender data", "Données d’AchatsCanada")} ↗</a>
          <p className={styles.licence}><a href={french ? "https://ouvert.canada.ca/fr/licence-du-gouvernement-ouvert-canada" : "https://open.canada.ca/en/open-government-licence-canada"}>{t("Contains information licensed under the Open Government Licence – Canada.", "Contient de l’information visée par la Licence du gouvernement ouvert – Canada.")}</a></p>
        </section>
        <a className="textlink" href={localized("/procurement", french) + "#buyer-workbook"}>{t("Download the vending buyer workbook", "Télécharger le cahier de l’acheteur")}</a>
      </aside>
    </div>
  </main>;
}
