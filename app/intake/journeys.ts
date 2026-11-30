import type { FacilityPlan } from "./facilities";

type Question = {
  key: string;
  en: string;
  fr: string;
  required?: boolean;
  type?: "date" | "text";
  hint?: [string, string];
};

const shifts: Question = {
  key: "shifts",
  en: "People by shift and usual break times",
  fr: "Effectif et pauses par quart",
  hint: [
    "For example, 40 by day and 25 overnight.",
    "Par exemple, 40 le jour et 25 la nuit.",
  ],
};
const access: Question = {
  key: "access",
  en: "Site access or seasonal restrictions",
  fr: "Accès ou contraintes saisonnières",
  hint: [
    "Operating months, freight windows, power or mobile coverage.",
    "Mois d’activité, transport, alimentation électrique ou couverture mobile.",
  ],
};
const needs: Question = {
  key: "objective",
  en: "What would you like to arrange?",
  fr: "Que souhaitez-vous mettre en place?",
  required: true,
};
const machine: Question = {
  key: "asset",
  en: "Machine ID or exact location",
  fr: "Identifiant ou emplacement précis de l’appareil",
  required: true,
  type: "text",
  hint: [
    "Use the sticker number, or describe the room and machine.",
    "Indiquez le numéro sur l’étiquette ou décrivez la pièce et l’appareil.",
  ],
};
const model: Question = {
  key: "model",
  en: "Make, model or serial number, if known",
  fr: "Marque, modèle ou numéro de série, si connu",
  type: "text",
};
const timing: Question = {
  key: "targetDate",
  en: "Preferred start date",
  fr: "Date de début souhaitée",
  type: "date",
};

const branchQuestions: Record<string, Question[]> = {
  managed: [needs, shifts, access, timing],
  procurement: [
    {
      key: "scope",
      en: "What should this procurement achieve?",
      fr: "Quel est l’objectif de cet achat?",
      hint: ["For example, supply cold drinks to two arena concessions during the hockey season.", "Par exemple, approvisionner les comptoirs de deux arénas en boissons froides pendant la saison de hockey."],
      required: true,
    },
    {
      key: "stage",
      en: "Buying stage and target dates",
      fr: "Étape du processus d’achat et dates visées",
      hint: ["For example, market research, a pilot or a formal tender. For a published opportunity, include the public notice link.",
        "Par exemple, une étude de marché, un projet pilote ou un appel d’offres. Si l’avis est publié, indiquez le lien public."],
    },
    {
      key: "requirements",
      en: "Service levels, site restrictions or reporting requirements",
      fr: "Niveaux de service, contraintes des lieux ou rapports exigés",
      hint: ["Include public requirements such as refill targets, accessibility, category exclusivity or sales reports. Share only information you can disclose.",
        "Précisez les exigences publiques de remplissage, d’accessibilité, d’exclusivité ou de rapports de ventes. Fournissez uniquement les renseignements que vous pouvez communiquer."],
    },
  ],
  switch: [
    {
      key: "current",
      en: "Current equipment and reason for changing",
      fr: "Équipement actuel et raison du changement",
      required: true,
    },
    {
      key: "ownership",
      en: "Machine owner, notice period and removal access",
      fr: "Propriétaire, préavis et accès pour le retrait",
    },
    shifts,
    timing,
  ],
  repair: [
    machine,
    model,
    {
      key: "fault",
      en: "Fault or work needed",
      fr: "Panne ou travaux à effectuer",
      required: true,
      hint: [
        "Describe the symptoms, when they started and access for a technician.",
        "Décrivez les symptômes, leur début et l’accès pour un technicien.",
      ],
    },
  ],
  equipment: [
    {
      key: "purchase",
      en: "Equipment, parts or supplies needed",
      fr: "Équipement, pièces ou fournitures recherchés",
      required: true,
      hint: [
        "Include purchase, rental or lease preference, quantities and delivery needs.",
        "Précisez le mode d’acquisition, la quantité et les besoins de livraison.",
      ],
    },
    model,
  ],
  "multi-site": [needs, timing],
  support: [
    machine,
    {
      key: "occurred",
      en: "Date and approximate local time",
      fr: "Date et heure locale approximative",
      type: "text",
    },
    {
      key: "amount",
      en: "Amount in CAD, if charged",
      fr: "Montant débité en dollars canadiens",
      type: "text",
    },
    {
      key: "problem",
      en: "What happened?",
      fr: "Que s’est-il passé?",
      required: true,
    },
  ],
  partner: [
    {
      key: "territory",
      en: "Route towns and boundaries",
      fr: "Villes et limites des tournées",
      required: true,
    },
    {
      key: "capability",
      en: "Equipment and services you can support",
      fr: "Équipement pris en charge et services offerts",
      required: true,
    },
    {
      key: "capacity",
      en: "Site minimums, refill schedule and repair capacity",
      fr: "Minimums par site, fréquence de remplissage et capacité de réparation",
    },
    {
      key: "limits",
      en: "Seasonal restrictions and languages of service",
      fr: "Contraintes saisonnières et langues de service",
    },
    {
      key: "credentials",
      en: "Relevant insurance or credentials",
      fr: "Assurance ou qualifications pertinentes",
      hint: [
        "A short description is enough. Keep private policy numbers out of this form.",
        "Une courte description suffit. Évitez d’inscrire un numéro de police à cette étape.",
      ],
    },
  ],
};
const serviceQuestions: Record<string, Question> = {
  "fresh-food": {
    key: "coldChain",
    en: "Meal demand, refrigeration and delivery access",
    fr: "Demande par repas, réfrigération et accès pour la livraison",
  },
  "frozen-food": {
    key: "coldChain",
    en: "Freezer space, reheating facilities and delivery access",
    fr: "Espace de congélation, réchauffage et accès pour la livraison",
  },
  industrial: {
    key: "controls",
    en: "Approved products and issue controls",
    fr: "Produits approuvés et contrôles de distribution",
    hint: [
      "List required SKUs and any badge, budget or shift limits.",
      "Indiquez les articles approuvés et les limites par badge, budget ou quart.",
    ],
  },
  seasonal: {
    key: "season",
    en: "Operating months, freight access and payment connectivity",
    fr: "Mois d’activité, accès du fret et connexion pour les paiements",
  },
  essentials: {
    key: "goods",
    en: "Goods and venue sales permissions",
    fr: "Produits et autorisations de vente du site",
  },
};

export function questions(intent: string, service: string): Question[] {
  const branch = branchQuestions[intent] ?? [];
  const extra =
    ["managed", "switch"].includes(intent) && serviceQuestions[service];
  return extra ? [...branch, extra] : branch;
}

export type SiteBrief = {
  city: string;
  province: string;
  site: string;
  service: string;
  shifts: string;
  facility?: FacilityPlan;
  decision?: string;
  assignee?: string;
  note?: string;
  route?: string;
  fee?: string;
  handoff?: string;
};
