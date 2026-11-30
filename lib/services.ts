export type ServiceGroup = "workplace" | "specialty";

export type Service = {
  id: string;
  en: string;
  fr: string;
  group: ServiceGroup;
};

// IDs are saved on service requests and are part of the public URLs.
export const services = [
  { id: "vending", en: "Snack & drink vending", fr: "Distributrices de collations et de boissons", group: "workplace" },
  { id: "drinks", en: "Cold beverage machines", fr: "Distributrices de boissons froides", group: "workplace" },
  { id: "concession-supply", en: "Concession beverage supply", fr: "Approvisionnement en boissons pour comptoirs de vente", group: "specialty" },
  { id: "fresh-food", en: "Breakfast & fresh meals", fr: "Déjeuners et repas frais", group: "workplace" },
  { id: "frozen-food", en: "Frozen food & hot meals", fr: "Produits surgelés et repas chauds", group: "workplace" },
  { id: "assortments", en: "Custom product selections", fr: "Assortiments sur mesure", group: "workplace" },
  { id: "markets", en: "Self-serve micro-markets", fr: "Micromarchés libre-service", group: "workplace" },
  { id: "smart-fridges", en: "Smart fridges & cabinets", fr: "Frigos et armoires intelligents", group: "workplace" },
  { id: "pantry", en: "Office pantry & snack delivery", fr: "Garde-manger et livraison de collations", group: "workplace" },
  { id: "coffee", en: "Workplace coffee & tea", fr: "Café et thé au travail", group: "workplace" },
  { id: "water", en: "Water, hydration & ice", fr: "Eau, hydratation et glace", group: "workplace" },
  { id: "industrial", en: "PPE & industrial supplies", fr: "Équipements de protection et fournitures industrielles", group: "specialty" },
  { id: "lockers", en: "Equipment & pickup lockers", fr: "Casiers de prêt et de collecte", group: "specialty" },
  { id: "essentials", en: "Travel, building & laundry essentials", fr: "Articles de voyage, d’immeuble et de buanderie", group: "specialty" },
  { id: "washroom", en: "Washroom & menstrual supplies", fr: "Produits sanitaires et menstruels", group: "specialty" },
  { id: "bulk", en: "Bulk candy, capsules & small retail", fr: "Bonbons en vrac, capsules et petits articles", group: "specialty" },
  { id: "seasonal", en: "Farm, outdoor & seasonal vending", fr: "Vente à la ferme, extérieure et saisonnière", group: "specialty" },
  { id: "events", en: "Event rentals & sampling", fr: "Location pour événements et distribution d’échantillons", group: "specialty" },
  { id: "equipment", en: "Equipment, parts & service", fr: "Équipement, pièces et entretien", group: "specialty" },
] as const satisfies readonly Service[];

export type ServiceId = (typeof services)[number]["id"];
