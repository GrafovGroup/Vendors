import { localized } from "@/components/site-chrome";
import { pageMetadata } from "@/lib/page-metadata";
import styles from "./information.module.css";

type PageProps = { searchParams: Promise<{ lang?: string }> };

const copy = {
  en: {
    title: "About Vendors.ca",
    intro: "Vendors.ca helps Canadian workplaces arrange vending service. Start with one request, whether you manage a single break room or buildings across several provinces.",
    contact: "Who handles your request?",
    contactText: "Vendors Canada Inc. owns and operates Vendors.ca and receives the details you send. We review your location, operating hours and service needs, then confirm whether there is a fit for your site. For a group of properties, we check each address separately.",
    delivery: "Who does the work?",
    models: [
      ["Direct service", "When Vendors.ca offers to serve your site directly, the quote identifies our responsibilities for equipment, stocking, maintenance, billing and refunds."],
      ["Service through a subcontractor", "A regional operator may carry out some of the work. The proposal identifies the operator, the work they will perform and who you should contact if something goes wrong."],
      ["Introduction to an independent operator", "With your permission, we may introduce you to a provider who quotes and contracts with you directly. Some introductions earn Vendors.ca a referral fee. You can also choose a reply from Vendors.ca only."],
    ],
    coverage: "Can my location be served?",
    coverageText: "Our city and town guides help you prepare a request. Before you choose a service, ask us to confirm the route, equipment availability, proposed visit schedule and commercial terms for your address.",
    areas: "Find your community",
    request: "Request service",
    privacy: "How we handle your information",
  },
  fr: {
    title: "À propos de Vendors.ca",
    intro: "Vendors.ca aide les milieux de travail au Canada à organiser leurs services de vente automatisée. Une seule demande suffit pour présenter vos besoins, qu’il s’agisse d’une salle de pause ou de plusieurs immeubles dans différentes provinces.",
    contact: "Qui reçoit votre demande?",
    contactText: "Vendors Canada Inc. est propriétaire et exploitante de Vendors.ca. Elle reçoit les renseignements que vous transmettez. Nous examinons l’emplacement, les heures d’ouverture et le service recherché pour déterminer ce qui est possible. Pour un projet touchant plusieurs établissements, nous vérifions chaque adresse.",
    delivery: "Qui fournit le service?",
    models: [
      ["Service direct", "Lorsque Vendors.ca propose de desservir directement votre établissement, la soumission précise nos responsabilités à l’égard de l’équipement, du réapprovisionnement, de l’entretien, de la facturation et des remboursements."],
      ["Service en sous-traitance", "Un exploitant régional peut réaliser une partie du travail. La proposition précise son identité, ses tâches et la personne à qui vous adresser en cas de problème."],
      ["Mise en relation avec un exploitant indépendant", "Avec votre accord, nous pouvons vous présenter un fournisseur qui vous soumettra sa propre offre et pourra conclure une entente directement avec vous. Vendors.ca peut recevoir une commission pour cette mise en relation. Vous pouvez aussi choisir de recevoir une réponse de Vendors.ca seulement."],
    ],
    coverage: "Mon établissement peut-il être desservi?",
    coverageText: "Nos guides des villes et des petites localités vous aident à préparer votre demande. Avant de choisir un service, faites confirmer la tournée, la disponibilité de l’équipement, la fréquence des visites et les conditions commerciales pour votre adresse.",
    areas: "Trouver votre localité",
    request: "Demander un service",
    privacy: "Comment nous traitons vos renseignements",
  },
};

export async function generateMetadata({ searchParams }: PageProps) {
  const french = (await searchParams).lang === "fr";
  const t = copy[french ? "fr" : "en"];
  return pageMetadata("/about", french, t.title, t.intro);
}

export default async function AboutPage({ searchParams }: PageProps) {
  const french = (await searchParams).lang === "fr";
  const t = copy[french ? "fr" : "en"];
  return (
    <main id="main" className={styles.page}>
      <header className={styles.hero}>
        <div className={`wrapper ${styles.heroInner}`}>
          <div><h1>{t.title}</h1><p>{t.intro}</p></div>
          <img className={styles.mark} src="/brand/emblem-512.png" width="128" height="128" alt="" />
        </div>
      </header>
      <div className={`wrapper ${styles.body}`}>
        <section className={styles.section}>
          <h2>{t.contact}</h2>
          <div><p>{t.contactText}</p><a className="textlink" href={localized("/privacy", french)}>{t.privacy}</a></div>
        </section>
        <section className={styles.section}>
          <h2>{t.delivery}</h2>
          <dl className={styles.models}>
            {t.models.map(([model, description]) => <div key={model}><dt>{model}</dt><dd>{description}</dd></div>)}
          </dl>
        </section>
        <section className={styles.section}>
          <h2>{t.coverage}</h2>
          <div><p>{t.coverageText}</p><div className={styles.actions}>
            <a className="action action-red" href={localized("/request", french)}>{t.request}</a>
            <a className="textlink" href={localized("/coverage", french)}>{t.areas}</a>
          </div></div>
        </section>
      </div>
    </main>
  );
}
