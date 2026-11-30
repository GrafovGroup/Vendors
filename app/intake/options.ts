import { services as catalogue } from "@/lib/services";

export type Choice = readonly [value: string, en: string, fr: string];

export { provinces } from "@/lib/provinces";

export const services: readonly Choice[] = [
  ...catalogue.map(({ id, en, fr }) => [id, en, fr] as const),
  ["unsure", "Help me choose", "J’aimerais être conseillé"],
];

export const intents: readonly Choice[] = [
  ["managed", "Arrange a new service", "Mettre en place un service"],
  ["procurement", "Plan an RFI, tender or pilot", "Préparer une demande d’information, un appel d’offres ou un projet pilote"],
  ["switch", "Change vending providers", "Changer de fournisseur"],
  [
    "repair",
    "Repair or move equipment I manage",
    "Réparer ou déplacer mon équipement",
  ],
  [
    "multi-site",
    "Plan service for several locations",
    "Planifier un service à plusieurs adresses",
  ],
  [
    "support",
    "Report a failed vend, charge or machine issue",
    "Signaler un débit, une vente manquée ou un problème",
  ],
  [
    "equipment",
    "Buy, rent or source equipment or parts",
    "Acheter ou louer un appareil, ou trouver une pièce",
  ],
];

export function hasChoice(choices: readonly Choice[], code: string) {
  return choices.some(([value]) => value === code);
}

export const issueTypes: readonly Choice[] = [
  ["failed-vend", "Paid but received no item", "Article payé et non reçu"],
  ["charge", "Incorrect or duplicate charge", "Débit incorrect ou en double"],
  ["stock", "Empty or unavailable product", "Produit épuisé ou indisponible"],
  [
    "machine",
    "Machine or payment terminal problem",
    "Problème d’appareil ou de terminal",
  ],
  ["other", "Another issue", "Autre problème"],
];

export const siteTypes: readonly Choice[] = [
  ["office", "Office", "Bureau"],
  ["industrial", "Warehouse or manufacturing plant", "Entrepôt ou usine"],
  ["residential", "Residential building", "Immeuble résidentiel"],
  [
    "hospitality",
    "Hotel or hospitality venue",
    "Hôtel ou établissement d’accueil",
  ],
  ["education", "School or campus", "École ou campus"],
  ["healthcare", "Health or care facility", "Établissement de santé"],
  [
    "community",
    "Community or recreation centre",
    "Centre communautaire ou sportif",
  ],
  ["other", "Other property", "Autre établissement"],
];

export const headcounts: readonly Choice[] = [
  ["under25", "Fewer than 25", "Moins de 25"],
  ["25-49", "25–49", "25 à 49"],
  ["50-99", "50–99", "50 à 99"],
  ["100-249", "100–249", "100 à 249"],
  ["250+", "250 or more", "250 ou plus"],
  ["unknown", "I’m not sure", "Je ne sais pas"],
];
