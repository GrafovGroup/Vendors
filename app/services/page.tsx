import { VendingPhoto } from "@/components/vending-photo";
import type { Metadata } from "next";
import { localized } from "@/components/site-chrome";
import { services } from "@/lib/services";
import { pageMetadata } from "@/lib/page-metadata";
import { guides } from "./details";
import styles from "./services.module.css";

type PageProps = { searchParams: Promise<{ lang?: string }> };

const content = {
  en: {
    title: "Commercial vending services",
    intro: "Explore machines, food programs and specialist equipment for your site. Choose a service to see the options, what it takes to run it and what to ask for in a quote.",
    groups: [
      { id: "workplace", title: "Food, drinks & workplace markets" },
      { id: "specialty", title: "Specialist vending & equipment" },
    ],
    heroAlt: "Snack, cold-drink and coffee machines lined up in a sunlit lobby",
    guidance: "Plan the service around your site.",
    steps: [
      ["Site survey & installation", "Map delivery access, power, water, connectivity and busy break times. Before installation, confirm the equipment, its owner, utility work and the first fill."],
      ["Stocking, payments & repairs", "Agree on the product list, refill windows, stock rotation and refund contact. Ask who monitors equipment, collects payments and dispatches a technician."],
      ["Changing providers or moving equipment", "Check the existing agreement, ownership, notice and removal dates. For a move, confirm who disconnects, transports, tests and refills each machine."],
      ["Several locations", "Send one brief for the group. List each address and the service needed there so coverage, provider, commercial terms and responsibilities can be confirmed site by site."],
    ],
    request: "Help me choose a service",
  },
  fr: {
    title: "Services de vente automatisée",
    intro: "Explorez les distributrices, les services alimentaires et l’équipement spécialisé pour votre établissement. Choisissez un service pour voir les options, les conditions d’exploitation et les points à préciser dans une soumission.",
    groups: [
      { id: "workplace", title: "Aliments, boissons et micromarchés" },
      { id: "specialty", title: "Distribution spécialisée et équipement" },
    ],
    heroAlt: "Distributrices de collations, de boissons froides et de café alignées dans un hall lumineux",
    guidance: "Planifiez le service pour votre établissement.",
    steps: [
      ["Visite des lieux et installation", "Évaluez les accès, l’électricité, l’eau, le réseau et les pointes d’achalandage. Confirmez l’équipement, son propriétaire, les raccordements et le premier remplissage."],
      ["Stocks, paiements et réparations", "Convenez des produits, des heures de livraison, de la rotation et du contact pour les remboursements. Précisez qui surveille l’équipement, encaisse les ventes et envoie un technicien."],
      ["Changement de fournisseur ou déplacement", "Vérifiez l’entente en vigueur, la propriété, le préavis et les dates de retrait. Pour un déplacement, confirmez qui débranche, transporte, teste et remplit les appareils."],
      ["Plusieurs établissements", "Présentez une seule demande pour le groupe. Précisez chaque adresse et les services recherchés pour confirmer la couverture, le prestataire, les modalités et les responsabilités à chaque endroit."],
    ],
    request: "Aidez-moi à choisir un service",
  },
};

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const french = (await searchParams).lang === "fr";
  const t = content[french ? "fr" : "en"];
  return pageMetadata("/services", french, t.title, t.intro);
}

export default async function ServiceCatalogue({ searchParams }: PageProps) {
  const french = (await searchParams).lang === "fr";
  const lang = french ? "fr" : "en";
  const t = content[lang];
  return (
    <div lang={lang}>
      <main id="main" className={styles.main}>
        <div className={styles.introBand}>
          <div className={`wrapper ${styles.cover}`}>
            <div>
              <h1>{t.title}</h1>
              <p>{t.intro}</p>
              <nav className={styles.jumpLinks} aria-label={french ? "Familles de services" : "Service families"}>
                {t.groups.map(group => <a key={group.id} href={"#" + group.id}>{group.title}</a>)}
              </nav>
            </div>
            <VendingPhoto path="pages/catalogue" alt={t.heroAlt} sizes="(max-width: 680px) 92vw, (max-width: 1440px) 39vw, 540px" priority />
          </div>
        </div>
        <div className="wrapper">
          {t.groups.map(group => (
            <section className={styles.family} id={group.id} key={group.id}>
              <h2>{group.title}</h2>
              <ul className={styles.entries}>
                {services.filter(service => service.group === group.id).map(service => (
                  <li key={service.id}>
                    <a href={localized("/services/" + service.id, french)}>
                      <h3>{service[lang]}</h3>
                      <p>{guides[service.id][lang].intro}</p>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          <section className={styles.lifecycle}>
            <h2>{t.guidance}</h2>
            <div>
              {t.steps.map(([heading, body]) => (
                <details key={heading}><summary>{heading}</summary><p>{body}</p></details>
              ))}
              <p><a className="textlink" href={localized("/procurement", french)}>
                {french ? "Préparer un appel d’offres pour des distributrices" : "Plan a vending tender or pilot"}
              </a></p>
              <a className="action action-red" href={localized("/request?service=unsure", french)}>{t.request}</a>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
