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
        </div>
      </header>
      <div className={`wrapper ${styles.body}`}>
        <nav className={styles.contents} aria-label={contents}>
          <h2>{contents}</h2>
          <ol>{guide.sections.map(section => <li key={section.id}><a href={"#" + section.id}>{section.title}</a></li>)}</ol>
        </nav>
        <article className={styles.guide}>
          {guide.sections.map(section => (
            <section key={section.id} id={section.id}>
              <h2>{section.title}</h2>
              {section.paragraphs.map(p => <p key={p}>{p}</p>)}
              <ul>{section.checklist.map(item => <li key={item}>{item}</li>)}</ul>
            </section>
          ))}
          <section>
            <h2>{french ? "Deux exemples municipaux" : "Two municipal buying examples"}</h2>
            <p>{french
              ? "Le cahier des charges d’Oshawa illustre comment préciser les obligations de remplissage, d’entretien et de remboursement. À Brampton, la demande d’information explore les options de restauration en libre-service dans les centres de loisirs. Les portails municipaux publient les documents officiels et leurs addendas."
              : "Oshawa’s vending RFP illustrates how a buyer can specify restocking, maintenance and refund responsibilities. Brampton’s RFI explores unattended food service in recreation facilities. The cities publish the official documents and any addenda on their procurement portals."}</p>
            <ul>
              <li><a href="https://oshawa.bidsandtenders.ca/Module/Tenders/en/Tender/Detail/a0dda3c5-3a58-4e76-88c0-66ce3e9f4053">{french ? "Ville d’Oshawa, appel d’offres C2026-094" : "City of Oshawa, RFP C2026-094"}</a></li>
              <li><a href="https://brampton.bidsandtenders.ca/Module/Tenders/en/Tender/Detail/92ad0a10-b06d-4ddf-9a49-fe033a1a2fe7">{french ? "Ville de Brampton, demande d’information RFI2026-356" : "City of Brampton, RFI2026-356"}</a></li>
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
