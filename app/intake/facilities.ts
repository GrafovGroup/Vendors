import type { Choice } from "./options";

export const facilityChannels: readonly Choice[] = [
  ["vending", "Self-service vending", "Distributrices en libre-service"],
  ["concession", "Supply to a staffed concession", "Approvisionnement d’un comptoir avec personnel"],
  ["both", "Vending and concession supply", "Distributrices et approvisionnement d’un comptoir"],
  ["other", "Another service model", "Autre mode de service"],
  ["undecided", "To be determined", "À déterminer"],
];

export const equipmentCounts = [
  ["snackMachines", "Snack machines", "Distributrices de collations"],
  ["beverageMachines", "Beverage machines", "Distributrices de boissons"],
  ["comboMachines", "Combination machines", "Distributrices combinées"],
  ["otherMachines", "Other machines", "Autres distributrices"],
  ["coolers", "Concession coolers", "Réfrigérateurs de comptoir"],
] as const;

export const facilityNotes = [
  ["hours", "Operating hours and delivery windows", "Heures d’ouverture et plages de livraison", 180],
  ["peaks", "Events and peak demand", "Événements et périodes de pointe", 240],
  ["restrictions", "Product categories, exclusions and existing supply agreements", "Catégories de produits, exclusions et ententes d’approvisionnement en vigueur", 360],
] as const;

export const startDateLabel = ["Target start date", "Date de début visée"] as const;
export type FacilityPlan = {
  channel: string;
  startDate?: string;
} & Partial<Record<typeof equipmentCounts[number][0], number>>
  & Partial<Record<typeof facilityNotes[number][0], string>>;
