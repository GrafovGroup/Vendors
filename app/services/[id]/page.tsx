import { VendingPhoto } from "@/components/vending-photo";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { localized } from "@/components/site-chrome";
import { services, type ServiceId } from "@/lib/services";
import { procurementGuide } from "@/data/procurement-guide";
import { pageMetadata } from "@/lib/page-metadata";
import { servicePhotoAlts } from "../photo-alts";
import { guides } from "../details";
import styles from "../services.module.css";

type PageProps = { params: Promise<{ id: string }>; searchParams: Promise<{ lang?: string }> };
const purchasingTopics: Partial<Record<ServiceId, string>> = {
  vending: "service-levels", drinks: "facility-brief", assortments: "menu", "concession-supply": "commercial-terms",
  "fresh-food": "menu", "frozen-food": "installation", coffee: "menu",
  "smart-fridges": "payments-and-reporting", markets: "commercial-terms", equipment: "installation",
};
const text = {
  en: {
    catalogue: "All services", choices: "Options to discuss", fit: "Will it work at your site?",
    operation: "Who looks after it?", terms: "What belongs in the quote?",
    request: "Request this service", related: "Related services", crumb: "Breadcrumb",
    local: "We check equipment, service coverage and commercial terms for your address.",
    specialist: "We’ll check whether a specialist can support this request at your address.",
  },
  fr: {
    catalogue: "Tous les services", choices: "Options à considérer", fit: "Est-ce adapté à votre établissement?",
    operation: "Qui s’en occupe?", terms: "Que doit préciser la soumission?",
    request: "Demander ce service", related: "Services connexes", crumb: "Fil d’Ariane",
    local: "Nous vérifions l’équipement, la couverture et les modalités pour votre adresse.",
    specialist: "Nous vérifierons si un spécialiste peut répondre à votre demande à cette adresse.",
  },
};

export async function generateMetadata({ params, searchParams }: PageProps): Promise<Metadata> {
  const [{ id }, query] = await Promise.all([params, searchParams]);
  const french = query.lang === "fr";
  const lang = french ? "fr" : "en";
  const service = services.find(item => item.id === id);
  if (!service) return {};
  return pageMetadata("/services/" + service.id, french, service[lang], guides[service.id][lang].intro, "/images/services/" + service.id + ".webp");
}

export default async function ServiceDetail({ params, searchParams }: PageProps) {
  const [{ id }, query] = await Promise.all([params, searchParams]);
  const service = services.find(item => item.id === id);
  if (!service) notFound();
  const french = query.lang === "fr";
  const lang = french ? "fr" : "en";
  const t = text[lang];
  const guide = guides[service.id];
  const info = guide[lang];
  const purchasingTopic = procurementGuide[lang].sections.find(section => section.id === purchasingTopics[service.id]);
  const request = localized("/request?service=" + service.id, french);
  const topics = [[t.fit, info.fit], [t.operation, info.operation], [t.terms, info.terms]];
  return (
    <div lang={lang}>
      <main id="main" className={styles.main}>
        <div className={styles.introBand}>
          <div className={`wrapper ${styles.detailCover}`}>
            <div>
              <nav className={styles.breadcrumb} aria-label={t.crumb}><a href={localized("/services", french)}>{t.catalogue}</a></nav>
              <h1>{service[lang]}</h1>
              <p>{info.intro}</p>
              <div className={styles.quote}>
                <a className="action action-red" href={request}>{t.request}</a>
                <a className={styles.communityLink} href={localized("/coverage?service=" + service.id, french)}>
                  {french ? "Vérifier ma localité" : "Check my community"}
                </a>
                <p>{service.group === "specialty" ? t.specialist : t.local}</p>
              </div>
            </div>
            <VendingPhoto
              path={"services/" + service.id}
              alt={servicePhotoAlts[service.id][french ? 1 : 0]}
              sizes="(max-width: 680px) 92vw, (max-width: 1440px) 41vw, 565px"
              priority
            />
          </div>
        </div>
        <div className="wrapper">
          <div className={styles.detailBody}>
            <section className={styles.options}>
              <h2>{t.choices}</h2>
              <ul>{info.choices.map(choice => <li key={choice}>{choice}</li>)}</ul>
            </section>
            <div className={styles.topics}>
              {topics.map(([heading, body]) => (
                <section key={heading}><h2>{heading}</h2><p>{body}</p></section>
              ))}
              {purchasingTopic && <section>
                <h2>{french ? "Pour un appel d’offres" : "For a vending tender"}</h2>
                <p><a className="textlink" href={localized("/procurement", french) + "#" + purchasingTopic.id}>{purchasingTopic.title}</a></p>
                {service.id === "concession-supply" && <p><a className="textlink" href={localized("/request?intent=procurement&service=concession-supply", french)}>{french ? "Décrire plusieurs comptoirs ou établissements" : "Request supply for multiple counters or facilities"}</a></p>}
              </section>}
            </div>
          </div>
          <section className={styles.related}>
            <h2>{t.related}</h2>
            <div>{guide.related.map(relatedId => {
              const item = services.find(candidate => candidate.id === relatedId)!;
              return <a key={item.id} href={localized("/services/" + item.id, french)}>{item[lang]}</a>;
            })}</div>
          </section>
        </div>
      </main>
    </div>
  );
}
