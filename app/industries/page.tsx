import { VendingPhoto } from "@/components/vending-photo";
import type { Metadata } from "next";
import { localized } from "@/components/site-chrome";
import { pageMetadata } from "@/lib/page-metadata";
import { services, type ServiceId } from "@/lib/services";
import styles from "./industries.module.css";

type Sector = {
  en: [string, string, string];
  fr: [string, string, string];
  services: ServiceId[];
};
const sectors: Sector[] = [
  {
    en: [
      "Factories, warehouses & distribution",
      "When breaks are short and shifts change overnight, the refill schedule matters as much as the equipment.",
      "Share staffing by shift, receiving hours, PPE rules and meal storage capacity.",
    ],
    fr: [
      "Usines, entrepôts et distribution",
      "Quand les pauses sont courtes et que les quarts se succèdent la nuit, la fréquence des visites compte autant que l’équipement.",
      "Précisez les effectifs par quart, les heures de réception, les règles de sécurité et la capacité de stockage réfrigéré.",
    ],
    services: ["fresh-food", "vending", "industrial"],
  },
  {
    en: [
      "Offices & hybrid workplaces",
      "A Tuesday rush and an empty Friday call for different quantities. Compare employer-paid pantry service with pay-per-use vending or coffee.",
      "Share actual attendance by day, peak coffee demand and the employer’s budget.",
    ],
    fr: [
      "Bureaux et milieux hybrides",
      "Un mardi achalandé et un vendredi tranquille demandent des quantités différentes. Comparez le garde-manger payé par l’employeur avec des distributrices ou un café à la tasse.",
      "Indiquez la présence par jour, la consommation de café aux heures de pointe et le budget de l’employeur.",
    ],
    services: ["coffee", "pantry", "water"],
  },
  {
    en: [
      "Hotels, apartments & residences",
      "An unattended lobby can offer late check-in essentials and food when nearby shops are closed.",
      "Include guest or resident access, building approval, laundry needs and who receives supplier deliveries.",
    ],
    fr: [
      "Hôtels, immeubles et résidences",
      "Un hall en libre-service permet aux occupants de trouver une collation ou des articles de dépannage en dehors des heures des commerces.",
      "Précisez les accès, l’autorisation de la direction, les besoins en buanderie et la réception des commandes.",
    ],
    services: ["essentials", "smart-fridges", "washroom"],
  },
  {
    en: [
      "Hospitals & care facilities",
      "Staff areas and visitor waiting rooms can have different product, access and service requirements.",
      "Identify the intended users, after-hours access and the facility’s infection-control and purchasing requirements.",
    ],
    fr: [
      "Hôpitaux et établissements de soins",
      "Les salles du personnel et les aires d’attente peuvent avoir des besoins différents en matière de produits et d’accès.",
      "Précisez la clientèle, les accès en dehors des heures normales et les exigences de prévention des infections et d’approvisionnement.",
    ],
    services: ["fresh-food", "coffee", "assortments"],
  },
  {
    en: [
      "Schools, campuses & recreation",
      "A residence, a school cafeteria and an arena have different audiences, nutrition policies and seasonal peaks.",
      "Share venue rules, the age group, concession rights and the academic or event calendar.",
    ],
    fr: [
      "Écoles, campus et loisirs",
      "Une résidence étudiante, une école et un aréna accueillent des clientèles différentes et connaissent des pointes saisonnières distinctes.",
      "Indiquez les règles alimentaires, le groupe d’âge, les droits de concession et le calendrier des activités.",
    ],
    services: ["assortments", "drinks", "markets", "concession-supply"],
  },
  {
    en: [
      "Remote camps & resource sites",
      "Freight, connectivity and safe storage shape what can reach a site reliably between shifts.",
      "Describe seasonal access, receiving capacity, backup power and local staff available to manage stock.",
    ],
    fr: [
      "Camps éloignés et sites de ressources",
      "Le fret, la connectivité et le stockage déterminent ce qui peut être offert de façon fiable entre les quarts.",
      "Décrivez l’accès saisonnier, la réception, l’alimentation électrique de secours et la disponibilité du personnel local.",
    ],
    services: ["industrial", "pantry", "lockers"],
  },
  {
    en: [
      "Retail, travel & seasonal venues",
      "At a marina, farm gate, dealership or travel stop, opening hours and customer traffic guide the assortment and equipment.",
      "Share outdoor exposure, the travel season, water and power access, and the stock you want to sell.",
    ],
    fr: [
      "Commerces, transport et sites saisonniers",
      "À la marina, à la ferme, chez un concessionnaire ou dans une halte, les heures d’ouverture et l’achalandage orientent le choix de produits.",
      "Précisez l’exposition aux intempéries, la saison d’activité, les services disponibles et les produits à vendre.",
    ],
    services: ["seasonal", "bulk", "water"],
  },
  {
    en: [
      "Municipal buildings & events",
      "A permanent community centre installation and a weekend festival have different setup, access and removal needs.",
      "Include the procurement contact, venue permissions, operating dates, expected peaks and who will staff the event.",
    ],
    fr: [
      "Bâtiments municipaux et événements",
      "Un centre communautaire permanent et un festival de fin de semaine n’ont pas les mêmes besoins d’installation, d’accès et de démontage.",
      "Indiquez le contact aux achats, les autorisations, les dates, les pointes prévues et le personnel sur place.",
    ],
    services: ["events", "concession-supply", "drinks", "equipment"],
  },
];
type Props = { searchParams: Promise<{ lang?: string }> };
export async function generateMetadata({
  searchParams,
}: Props): Promise<Metadata> {
  const fr = (await searchParams).lang === "fr";
  return pageMetadata(
    "/industries",
    fr,
    fr ? "Services par secteur" : "Vending services by industry",
    fr
      ? "Choisissez des services selon les utilisateurs, les horaires et les accès de votre site."
      : "Plan vending, refreshments and specialty dispensing around the people who use your site.",
  );
}
export default async function Industries({ searchParams }: Props) {
  const fr = (await searchParams).lang === "fr";
  return (
    <div lang={fr ? "fr" : "en"}>
      <main id="main" className={"wrapper " + styles.main}>
        <div className={styles.cover}>
          <div>
            <p className="eyebrow">{fr ? "Par secteur" : "By industry"}</p>
            <h1>
              {fr ? "À chaque site ses besoins." : "Vending for your industry."}
            </h1>
            <p className={styles.intro}>
              {fr
                ? "Choisissez votre type d’établissement pour explorer les services et préparer les renseignements utiles à une offre."
                : "Choose your type of facility to explore service options and see what to include in a request."}
            </p>
            <a className="textlink" href={localized("/procurement", fr)}>
              {fr ? "Guide d’achat pour les établissements publics" : "Procurement guide for public facilities"}
            </a>
          </div>
          <VendingPhoto
            path="pages/industries"
            alt={fr
              ? "Une salle de pause avec des distributrices de collations et de boissons donne sur un atelier de fabrication."
              : "Snack and drink machines in a break room overlooking a manufacturing floor."}
            sizes="(max-width: 700px) 92vw, (max-width: 1440px) 42vw, 565px"
            priority
          />
        </div>
        <div className={styles.grid}>
          {sectors.map((s) => {
            const [name, desc, ask] = fr ? s.fr : s.en;
            return (
              <section key={s.en[0]}>
                <h2>{name}</h2>
                <p>{desc}</p>
                <p>{ask}</p>
                <ul>
                  {s.services.map((id) => {
                    const service = services.find((x) => x.id === id)!;
                    return (
                      <li key={id}>
                        <a href={localized("/services/" + id, fr)}>
                          {fr ? service.fr : service.en}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>
        <a className="action action-red" href={localized("/request", fr)}>
          {fr ? "Demander un service" : "Request service"}
        </a>
      </main>
    </div>
  );
}
