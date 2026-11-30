import { localized } from "@/components/site-chrome";
import { procurementGuide } from "@/data/procurement-guide";
import { pageMetadata } from "@/lib/page-metadata";
import styles from "./procurement.module.css";

type Props = { searchParams: Promise<{ lang?: string }> };

export async function generateMetadata({ searchParams }: Props) {
  const french = (await searchParams).lang === "fr";
  const guide = procurementGuide[french ? "fr" : "en"];
  return pageMetadata("/procurement", french, guide.title, guide.description);
}

export default async function ProcurementPage({ searchParams }: Props) {
  const french = (await searchParams).lang === "fr";
  const guide = procurementGuide[french ? "fr" : "en"];
  const contents = french ? "Dans ce guide" : "In this guide";
  const enquiry = localized("/request?intent=procurement", french);
  return (
    <main id="main" className={styles.main}>
      <header className={styles.hero}>
        <div className={`wrapper ${styles.heading}`}>
          <nav aria-label={french ? "Fil d’Ariane" : "Breadcrumb"}>
            <a href={localized("/industries", french)}>{french ? "Secteurs" : "Industries"}</a>
            <span aria-hidden="true"> / </span>{french ? "Approvisionnement" : "Procurement"}
          </nav>
          <h1>{guide.title}</h1>
          <p>{guide.introduction}</p>
          <div className={styles.actions}>
            <a className="action action-red" href={enquiry}>{french ? "Préparer une demande multiétablissements" : "Start a multi-facility request"}</a>
            <a className="textlink" href="#buyer-workbook">{french ? "Télécharger le cahier de l’acheteur" : "Download the buyer workbook"}</a>
          </div>
        </div>
      </header>
      <div className={`wrapper ${styles.body}`}>
        <nav className={styles.contents} aria-label={contents}>
          <h2>{contents}</h2>
          <ol>
            <li><a href="#buyer-workbook">{french ? "Cahier et fiches de suivi" : "Workbook and scorecards"}</a></li>
            {guide.sections.map(section => <li key={section.id}><a href={"#" + section.id}>{section.title}</a></li>)}
          </ol>
        </nav>
        <article className={styles.guide}>
          <section id="buyer-workbook">
            <h2>{french ? "Cahier de l’acheteur" : "Buyer workbook"}</h2>
            <p>{french
              ? "Utilisez le même classeur pour comparer les prix par article et par caisse, les consignes, les frais, les commissions et le minimum annuel garanti. Distinguez les commandites en argent des produits offerts et rapprochez les montants lors du règlement mensuel."
              : "Use one workbook to compare unit and case prices, deposits, fees, commissions and an annual minimum guarantee. Track cash and in-kind sponsorship separately and reconcile the figures at monthly settlement."}</p>
            <div className={styles.actions}>
              <a className="action action-red" href={"/downloads/vending-buyer-" + (french ? "fr" : "en") + ".xlsx"} download>{french ? "Télécharger le classeur français (.xlsx)" : "Download English workbook (.xlsx)"}</a>
              <a className="textlink" href={"/downloads/vending-buyer-" + (french ? "en" : "fr") + ".xlsx"} download hrefLang={french ? "en" : "fr"} lang={french ? "en" : "fr"}>{french ? "English workbook (.xlsx)" : "Classeur français (.xlsx)"}</a>
            </div>
            <ul>
              <li><a href={localized("/tenders", french)}>{french ? "Consulter les appels d’offres et leurs échéances" : "Find vending tenders and closing dates"}</a></li>
              <li><a href={localized("/procurement/scorecards", french)}>{french ? "Mesurer le service et comparer deux périodes de projet pilote" : "Score service performance and compare two pilot periods"}</a></li>
              <li><a href={localized("/services/concession-supply", french)}>{french ? "Planifier l’approvisionnement en boissons d’un comptoir" : "Plan beverage case delivery for a staffed concession"}</a></li>
            </ul>
          </section>
          {guide.sections.map(section => (
            <section key={section.id} id={section.id}>
              <h2>{section.title}</h2>
              {section.paragraphs.map(p => <p key={p}>{p}</p>)}
              <ul>{section.checklist.map(item => <li key={item}>{item}</li>)}</ul>
            </section>
          ))}
          <section>
            <h2>{french ? "Exemples municipaux" : "Municipal buying examples"}</h2>
            <p>{french
              ? "Le cahier des charges d’Oshawa illustre comment préciser les obligations de remplissage, d’entretien et de remboursement. À Brampton, la demande d’information explore les options de restauration en libre-service dans les centres de loisirs. Les portails municipaux publient les documents officiels et leurs addendas."
              : "Oshawa’s vending RFP illustrates how a buyer can specify restocking, maintenance and refund responsibilities. Brampton’s RFI explores unattended food service in recreation facilities. The cities publish the official documents and any addenda on their procurement portals."}</p>
            <ul>
              <li><a href="https://oshawa.bidsandtenders.ca/Module/Tenders/en/Tender/Detail/a0dda3c5-3a58-4e76-88c0-66ce3e9f4053">{french ? "Ville d’Oshawa, appel d’offres C2026-094" : "City of Oshawa, RFP C2026-094"}</a></li>
              <li><a href="https://brampton.bidsandtenders.ca/Module/Tenders/en/Tender/Detail/92ad0a10-b06d-4ddf-9a49-fe033a1a2fe7">{french ? "Ville de Brampton, demande d’information RFI2026-356" : "City of Brampton, RFI2026-356"}</a></li>
              <li>{french ? "Pour la réfrigération au comptoir, les commissions et les commandites, voir " : "For counter refrigeration, commissions and sponsorship, see "}<a href="https://www.surrey.ca/business-economy/tenders-rfqs-rfps/snack-food-beverage-vending-services">{french ? "l’appel d’offres 1220-030-2026-074 de la Ville de Surrey" : "City of Surrey RFP 1220-030-2026-074"}</a>.</li>
            </ul>
          </section>
          <aside className={styles.contact}>
            <h2>{guide.quoteTitle}</h2>
            <p>{guide.quoteText}</p>
            <a className="action action-red" href={enquiry}>{french ? "Décrire votre projet" : "Discuss your procurement brief"}</a>
          </aside>
        </article>
      </div>
    </main>
  );
}
