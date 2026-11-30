type Pair = [string, string];
export type NoticePortal = "MERX" | "bids&tenders" | "BC Bid";
export type BuyerNotice = {
  reference: string;
  buyer: Pair;
  title: Pair;
  scope: Pair;
  region: string;
  type: "RFP" | "RFI" | "ITT";
  portals: NoticePortal[];
  closes: string;
  zone: Pair;
  url: string;
  urlFr?: string;
  bidSystem?: string;
  awarded?: boolean;
};

// Dates retain the buyer's local wall clock and UTC offset. Use the issuing
// authority's amendments for changes and review each notice before publication.
export const reviewedOn = "2026-11-30";
const eastern: Pair = ["ET", "HE"];
const pacific: Pair = ["Pacific time", "heure du Pacifique"];
export const buyerNotices: BuyerNotice[] = [
  {
    reference: "C2026-094", buyer: ["City of Oshawa", "Ville d’Oshawa"], region: "ON",
    title: ["Vending machines for civic facilities", "Distributrices pour les installations municipales"],
    scope: ["Supply and service snack machines, manage stock and refunds, and report the City’s share of sales. Search the City’s bid system using the contract number.", "Fournir et entretenir les distributrices de collations, gérer les stocks et les remboursements, puis déclarer la part des ventes de la Ville. Recherchez le numéro du contrat dans le système municipal."],
    type: "RFP", portals: ["bids&tenders"], closes: "2026-12-02T14:00:00-05:00", zone: eastern,
    url: "https://www.oshawa.ca/city-hall/budget-and-financial/procurement/",
    bidSystem: "https://oshawa.bidsandtenders.ca/",
  },
  {
    reference: "RFI2026-356", buyer: ["City of Brampton", "Ville de Brampton"], region: "ON",
    title: ["Self-service food options for recreation centres", "Options alimentaires en libre-service pour les centres de loisirs"],
    scope: ["The City is gathering information about alternatives to conventional vending for recreation facilities, including fresh and hot food. Operators can describe their equipment, service model and experience.", "La Ville recueille des renseignements sur les solutions de rechange aux distributrices classiques, notamment pour les repas frais et chauds. Les exploitants peuvent présenter leur équipement, leur mode de service et leur expérience."],
    type: "RFI", portals: ["bids&tenders"], closes: "2026-12-15T14:00:00-05:00", zone: eastern,
    url: "https://www.brampton.ca/EN/Business/Doing-Business-with-the-City/Pages/Understanding-Procurement.aspx",
    bidSystem: "https://brampton.bidsandtenders.ca/",
  },
  {
    reference: "1220-030-2026-074", buyer: ["City of Surrey", "Ville de Surrey"], region: "BC",
    title: ["Snack vending and concession beverage supply", "Distributrices de collations et boissons pour comptoirs"],
    scope: ["The scope includes vending equipment and restocking, beverage cases and refrigeration for staffed counters, sales reporting and sponsorship proposals. The City posts addenda on its website and BC Bid.", "Le mandat comprend les distributrices et leur remplissage, les caisses de boissons et la réfrigération aux comptoirs, les rapports de ventes et les propositions de commandite. La Ville publie les addendas sur son site et sur BC Bid."],
    type: "RFP", portals: ["BC Bid"], closes: "2027-01-04T15:00:00-07:00", zone: pacific,
    url: "https://www.surrey.ca/business-economy/tenders-rfqs-rfps/snack-food-beverage-vending-services",
  },
  {
    reference: "2025 094", buyer: ["Ontario Northland Transportation Commission", "Commission de transport Ontario Northland"], region: "ON",
    title: ["Vending equipment for passenger stations", "Distributrices pour les gares de voyageurs"],
    scope: ["The railway sought snack and beverage machines, delivery and maintenance across multiple northern Ontario stations and staff facilities.", "Le transporteur cherchait un fournisseur de distributrices de collations et de boissons pour plusieurs gares et locaux du personnel dans le nord de l’Ontario, avec livraison et entretien."],
    type: "RFP", portals: ["MERX"], closes: "2026-01-23T14:00:00-05:00", zone: eastern, awarded: true,
    url: "https://ontarionorthland.ca/en/company/supply-delivery-maintenance-station",
  },
  {
    reference: "2025128", buyer: ["House of Commons", "Chambre des communes"], region: "ON",
    title: ["Self-service food market research", "Étude de marché sur la vente alimentaire libre-service"],
    scope: ["The House of Commons invited information from suppliers about automated food market solutions in the National Capital Region.", "La Chambre des communes a sollicité des renseignements auprès de fournisseurs sur des solutions de vente alimentaire automatisée dans la région de la capitale nationale."],
    type: "RFI", portals: ["MERX"], closes: "2026-01-27T12:00:00-05:00", zone: eastern,
    url: "https://canadabuys.canada.ca/en/tender-opportunities/tender-notice/cb-68-22110448",
    urlFr: "https://achatscanada.canada.ca/fr/occasions-de-marche/appels-d-offres/cb-68-22110448",
  },
  {
    reference: "1220-20-0430", buyer: ["City of Powell River", "Ville de Powell River"], region: "BC",
    title: ["Healthy vending at the recreation complex and airport", "Distributrices de produits sains au centre de loisirs et à l’aéroport"],
    scope: ["The City sought an operator to install, stock and maintain machines offering nutritious snacks and drinks at both facilities.", "La Ville cherchait un exploitant pour installer, remplir et entretenir des distributrices de collations et de boissons nutritives dans les deux établissements."],
    type: "RFP", portals: ["MERX", "BC Bid"], closes: "2026-07-06T14:00:00-07:00", zone: pacific,
    url: "https://canadabuys.canada.ca/en/tender-opportunities/tender-notice/bc1220-20-0430",
    urlFr: "https://achatscanada.canada.ca/fr/occasions-de-marche/appels-d-offres/bc1220-20-0430",
  },
  {
    reference: "NWRFP-26-09", buyer: ["City of New Westminster", "Ville de New Westminster"], region: "BC",
    title: ["Snack vending and cold drinks for recreation facilities", "Distributrices de collations et boissons froides pour les installations de loisirs"],
    scope: ["The contract covered vending at six parks and recreation facilities and packaged cold beverages for food counters. It included equipment, stocking and maintenance.", "Le contrat portait sur les distributrices de six installations de parcs et de loisirs ainsi que sur les boissons froides en contenants individuels pour les comptoirs alimentaires. Il comprenait l’équipement, le remplissage et l’entretien."],
    type: "RFP", portals: ["MERX", "bids&tenders", "BC Bid"], closes: "2026-06-30T15:00:01-07:00", zone: pacific, awarded: true,
    url: "https://canadabuys.canada.ca/en/tender-opportunities/tender-notice/bcnwrfp-26-09",
    urlFr: "https://achatscanada.canada.ca/fr/occasions-de-marche/appels-d-offres/bcnwrfp-26-09",
  },
  {
    reference: "2889", buyer: ["Technical Standards and Safety Authority", "Office des normes techniques et de la sécurité"], region: "ON",
    title: ["Office refreshments and vending in Toronto", "Boissons chaudes et distributrices dans des bureaux à Toronto"],
    scope: ["The buyer sought one supplier to take over hot beverage service and food and drink vending, previously handled by separate providers.", "L’organisme souhaitait confier à un seul fournisseur le service de boissons chaudes et la vente d’aliments et de boissons en distributrice, jusque-là assurés par deux fournisseurs."],
    type: "RFP", portals: ["MERX"], closes: "2026-01-29T11:00:00-05:00", zone: eastern, awarded: true,
    url: "https://tssa.bonfirehub.ca/opportunities/100803",
  },
  {
    reference: "202605001", buyer: ["VIA Rail Canada Inc.", "VIA Rail Canada Inc."], region: "Canada",
    title: ["Coffee machines for rail business lounges", "Machines à café pour les salons Affaires de VIA Rail"],
    scope: ["VIA Rail sought coffee machines and maintenance for eight business lounges across Canada, along with coffee, tea and related hot beverage supplies.", "VIA Rail cherchait un fournisseur de machines à café et de services d’entretien pour huit salons Affaires au Canada. Le marché comprenait aussi le café, le thé et les fournitures pour boissons chaudes."],
    type: "ITT", portals: ["MERX"], closes: "2026-09-30T16:00:00-04:00", zone: eastern,
    url: "https://canadabuys.canada.ca/en/tender-opportunities/tender-notice/mx-444137119963",
    urlFr: "https://achatscanada.canada.ca/fr/occasions-de-marche/appels-d-offres/mx-444137119963",
  },
];
