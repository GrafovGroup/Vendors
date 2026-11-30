import { localized } from "@/components/site-chrome";
import { pageMetadata } from "@/lib/page-metadata";
import { ScorecardEditor } from "./scorecard-editor";
import styles from "../procurement.module.css";

type Props = { searchParams: Promise<{ lang?: string }> };
const titles = ["Vending service and pilot scorecards", "Fiches de suivi du service et des projets pilotes"];
const descriptions = [
  "Check whether service calls meet the agreed times, then compare vending performance on regular evenings and during a tournament.",
  "Vérifiez le respect des délais de service, puis comparez les résultats des distributrices en soirée et pendant un tournoi.",
];

export async function generateMetadata({ searchParams }: Props) {
  const french = (await searchParams).lang === "fr";
  const index = french ? 1 : 0;
  return pageMetadata("/procurement/scorecards", french, titles[index], descriptions[index]);
}

export default async function Scorecards({ searchParams }: Props) {
  const french = (await searchParams).lang === "fr";
  const index = french ? 1 : 0;
  return <main id="main" className={styles.main}>
    <header className={styles.hero}><div className={`wrapper ${styles.heading}`}>
      <nav aria-label={french ? "Fil d’Ariane" : "Breadcrumb"}><a href={localized("/procurement", french)}>{french ? "Guide d’approvisionnement" : "Procurement guide"}</a><span aria-hidden="true"> / </span>{french ? "Fiches de suivi" : "Scorecards"}</nav>
      <h1>{titles[index]}</h1><p>{descriptions[index]}</p>
      <div className={styles.actions}><a className="action action-red" href={"/downloads/vending-buyer-" + (french ? "fr" : "en") + ".xlsx"} download>{french ? "Télécharger le classeur (.xlsx)" : "Download the workbook (.xlsx)"}</a>
        <a className="textlink" href="#pilot">{french ? "Comparer les périodes du projet pilote" : "Compare pilot periods"}</a></div>
    </div></header>
    <ScorecardEditor french={french} />
  </main>;
}
