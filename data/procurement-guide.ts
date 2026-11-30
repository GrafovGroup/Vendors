// Editorial sources: Oshawa C2026-094, master PDF pp. 3, 44–51 and bid form pp. 2–6;
// Brampton RFI2026-356, PDF pp. 11–14. The latter is a market enquiry.
// These are buyer planning questions. Municipal figures and commitments are site-specific.
type GuideSection = {
  id: string;
  title: string;
  paragraphs: string[];
  checklist: string[];
};

type ProcurementGuide = {
  title: string;
  description: string;
  introduction: string;
  sections: GuideSection[];
  quoteTitle: string;
  quoteText: string;
};

export const procurementGuide: Record<"en" | "fr", ProcurementGuide> = {
  en: {
    title: "How to buy vending services for public facilities",
    description: "Plan a vending RFI or RFP for arenas, recreation centres and civic buildings. Compare menus, equipment, service levels, revenue and pilot results.",
    introduction: "An arena might need a meal option after its concession closes. A municipal depot might need snacks throughout a shift. Write a brief for each building so operators can price the same hours, menu and service expectations.",
    sections: [
      {
        id: "facility-brief",
        title: "Start with the building and its users",
        paragraphs: ["Use a request for information (RFI) to explore what would work. When you are ready to seek priced proposals, put the locations, responsibilities and evaluation criteria in your request for proposals (RFP)."],
        checklist: [
          "List each building, its opening hours, concession hours, approximate traffic and event calendar. Separate a typical weekday from a tournament weekend, camp or seasonal closure.",
          "Identify any existing beverage, concession, sponsorship or equipment agreement. Mark reserved products, brands, advertising space and placement rights. Ask for an alternative menu wherever rights overlap.",
          "Identify who approves the location and which doors and service hours the operator can use while programs are running.",
        ],
      },
      {
        id: "menu",
        title: "Choose the food before the machine",
        paragraphs: ["Packaged snacks such as chips, gum, chocolate and candy can suit a lower-volume lobby. A busy evening venue may warrant a smart fridge with sandwiches or salads, a cashierless micro-market, or a machine that prepares hot food. Ask how many sales each format needs to keep its menu fresh."],
        checklist: [
          "Request a sample menu with portion sizes, retail prices and substitutions. Include nutritious snacks, family portions, culturally varied meals and choices for specific dietary needs.",
          "Ask how customers see ingredients, allergens and nutrition information before paying. Include shelf life, refrigeration during delivery and storage, temperature alerts, expiry checks, product recalls and spoilage.",
          "Where beverage rights allow, compare coffee, tea, hot chocolate, smoothies and protein shakes. Ask how preparation equipment is cleaned and who replaces cups and other supplies.",
        ],
      },
      {
        id: "installation",
        title: "Check what fits and who installs it",
        paragraphs: ["Ask for a photo and specification sheet for the exact model proposed at each site, including its age and condition. New and refurbished units can differ in price, warranty and replacement arrangements."],
        checklist: [
          "Confirm footprint, door swing, loading access, floor capacity and anchoring. Walk the route a wheelchair user would take to select, pay for and retrieve an item.",
          "List power, water, drainage, ventilation, connectivity and fire-safety needs. Identify who approves modifications, pays for utilities, installs the unit and signs off after a test purchase.",
          "Request energy consumption, expected service life and supporting evidence for environmental certifications. Document responsibility for relocation, removal and restoring the space.",
        ],
      },
      {
        id: "service-levels",
        title: "Define a stocked and working machine",
        paragraphs: ["A machine with 20 selections and four empty rows has an 80% fill rate if each row is one selection. That measure tells you what a visitor can buy. Uptime tells you whether the machine can complete a purchase. Give each measure its own target."],
        checklist: [
          "Set refill triggers, routine visits and peak-event top-ups. Specify evening and weekend access and who handles a missed visit when a building is locked.",
          "Distinguish acknowledgement time from time to restore service. Assign cleaning, preventive maintenance, repairs, replacement equipment and emergency escalation to named roles.",
          "Walk through a failed purchase or a temperature alarm. Agree how the operator issues a refund, takes affected food out of sale, records complaints and manages vandalism or equipment loss.",
        ],
      },
      {
        id: "payments-and-reporting",
        title: "Test payment and ask for a sample report",
        paragraphs: ["At a demonstration, try the full purchase and refund process. Check tap debit and credit, whether a phone or app is required, which interface languages are available and what happens when connectivity drops."],
        checklist: [
          "Ask what the operator can monitor remotely, from stock and temperature to faults and service calls. Find out who receives each alert and how the site learns it was resolved.",
          "Request a sample statement for one building showing sales by product, refunds, stockouts, uptime, service visits and waste. Check whether machine counters or point-of-sale records can reconcile the totals.",
          "For connected equipment, ask what customer data is collected, where it is hosted, who can access it and what the facility must connect to its network.",
        ],
      },
      {
        id: "commercial-terms",
        title: "Compare the full cost and the host’s share",
        paragraphs: ["Ask each operator to price the same site under the models it can support. Vendor-funded equipment, a lease, a purchase or a licence can assign costs differently. A revenue share or a minimum guarantee needs an explicit sales assumption."],
        checklist: [
          "Itemize equipment, installation, software, licensing, transaction fees, utilities, maintenance and removal. Set out minimum sales, site count, purchase volumes and any exclusivity.",
          "For a commission, define the sales base, treatment of refunds and taxes, payment frequency and facility-level statement. Compare the host’s proceeds at both the expected sales volume and a quieter one.",
          "Agree who approves retail prices and changes, how concession prices affect the menu, and what triggers renewal, relocation or exit if demand falls short.",
        ],
      },
      {
        id: "operator-evidence",
        title: "Identify the team that will service each site",
        paragraphs: ["Request one accountable contract contact and the operator assigned to each location. Where a partner will restock or repair a unit, ask who supervises that work and how a change of partner is approved."],
        checklist: [
          "Ask for comparable facilities, references the buyer can contact, proposed staff roles and training, and the local team’s available service hours.",
          "Specify the insurance, workers’ compensation clearance, safety records and staff screening your facility needs. Ask for dated evidence and name the person responsible for renewals.",
          "Ask how accessible instructions, reports and complaints channels will be provided. Record exceptions in the proposal so the buyer can evaluate them before award.",
        ],
      },
      {
        id: "pilot",
        title: "Agree how to judge a pilot",
        paragraphs: ["Choose a representative building and a trial period that includes ordinary days and a peak event. Before installation, agree on the evidence that would justify expanding, changing the menu or removing the equipment."],
        checklist: [
          "Set an installation date, a commissioning checklist, a review date and a minimum level of demand. A product trial or site visit can help confirm fit before a wider rollout.",
          "Compare sales by time of day with product availability, downtime, refunds and discarded food. Ask about recyclable packaging, local sourcing and changes that could reduce energy use or waste.",
          "At the review, record the decision for each site, who pays for any move and which service and commercial terms will carry forward.",
        ],
      },
    ],
    quoteTitle: "Planning a program for one or more facilities?",
    quoteText: "Include the municipality, building type, opening hours, expected traffic and any existing product agreements. Add your target start date and the service levels you want the local operator to confirm.",
  },
  fr: {
    title: "Choisir un service de distribution automatique pour des installations publiques",
    description: "Préparez une demande d’information ou un appel de propositions pour vos arénas, centres de loisirs et édifices municipaux. Comparez menus, équipement, service et revenus.",
    introduction: "Un aréna peut avoir besoin de repas après la fermeture de son comptoir alimentaire. Dans un garage municipal, les équipes peuvent chercher une collation tout au long de leur quart. Décrivez chaque bâtiment pour que les exploitants chiffrent les mêmes heures de service, le même menu et les mêmes attentes.",
    sections: [
      {
        id: "facility-brief",
        title: "Décrire le bâtiment et ses usagers",
        paragraphs: ["Une demande d’information permet d’explorer les options. Pour obtenir des propositions chiffrées, indiquez les emplacements, les responsabilités et les critères d’évaluation dans votre appel de propositions."],
        checklist: [
          "Dressez la liste des bâtiments, des heures d’ouverture des lieux et des comptoirs, de l’achalandage estimé et des activités prévues. Distinguez une journée de semaine ordinaire d’un tournoi, d’un camp ou d’une fermeture saisonnière.",
          "Vérifiez les ententes de boissons, de concession, de commandite et d’équipement. Relevez les produits, marques, espaces publicitaires et emplacements réservés. Demandez un menu de rechange en cas de chevauchement.",
          "Précisez qui choisit l’emplacement et par quelles portes et à quelles heures l’exploitant peut entrer pendant les activités.",
        ],
      },
      {
        id: "menu",
        title: "Choisir les aliments avant l’appareil",
        paragraphs: ["Des collations emballées comme les croustilles, la gomme, le chocolat ou les bonbons peuvent convenir à un hall peu fréquenté. Pour des soirées achalandées, comparez un frigo intelligent garni de sandwichs ou de salades, un micromarché sans caisse et un appareil qui prépare des repas chauds. Demandez combien de ventes chaque formule exige pour assurer la fraîcheur des aliments."],
        checklist: [
          "Demandez un exemple de menu avec portions, prix et substitutions. Prévoyez des collations nutritives, des portions familiales, des repas de différentes traditions culinaires et des choix adaptés aux besoins alimentaires.",
          "Vérifiez comment les clients consultent les ingrédients, les allergènes et la valeur nutritive avant de payer. Précisez la durée de conservation, la réfrigération en livraison et sur place, les alertes de température, le contrôle des dates, les rappels et les pertes.",
          "Si les ententes le permettent, comparez café, thé, chocolat chaud, boissons fouettées aux fruits et boissons protéinées. Précisez qui nettoie les appareils et renouvelle les gobelets et les fournitures.",
        ],
      },
      {
        id: "installation",
        title: "Vérifier l’espace et les travaux nécessaires",
        paragraphs: ["Demandez une photo et la fiche technique du modèle proposé pour chaque emplacement, avec son âge et son état. Comparez le prix, la garantie et les modalités de remplacement des appareils neufs et remis à neuf."],
        checklist: [
          "Vérifiez les dimensions, le dégagement de la porte, le trajet de livraison, la capacité portante du plancher et l’ancrage. Examinez le parcours d’une personne en fauteuil roulant qui choisit, paie et récupère un article.",
          "Précisez les besoins en électricité, en eau, en évacuation, en ventilation, en réseau et en sécurité incendie. Indiquez qui approuve les travaux, paie les services publics, installe l’appareil et valide un achat d’essai.",
          "Demandez la consommation d’énergie, la durée de vie prévue et les pièces à l’appui de toute certification environnementale. Attribuez les frais et travaux de déplacement, de retrait et de remise en état des lieux.",
        ],
      },
      {
        id: "service-levels",
        title: "Mesurer la disponibilité des produits et des appareils",
        paragraphs: ["Un appareil de 20 sélections dont quatre rangées sont vides affiche un taux de remplissage de 80 % si chaque rangée correspond à une sélection. Ce taux décrit le choix offert. Le temps de fonctionnement indique si l’appareil peut conclure une vente. Fixez une cible pour chaque mesure."],
        checklist: [
          "Fixez les seuils de réapprovisionnement, les visites régulières et les livraisons supplémentaires avant un événement. Précisez les accès de soir et de fin de semaine et la marche à suivre si le bâtiment est fermé.",
          "Distinguez le délai d’accusé de réception du délai de remise en service. Attribuez le nettoyage, l’entretien préventif, les réparations, le remplacement et la prise en charge des urgences.",
          "Simulez un achat manqué ou une alarme de température. Convenez du remboursement, du retrait des aliments touchés, du suivi des plaintes et des responsabilités en cas de vandalisme ou de perte.",
        ],
      },
      {
        id: "payments-and-reporting",
        title: "Essayer le paiement et demander un exemple de rapport",
        paragraphs: ["Lors d’une démonstration, effectuez un achat puis un remboursement. Essayez le paiement sans contact par débit et crédit. Vérifiez si un téléphone ou une application est nécessaire, quelles langues sont offertes et ce qui se passe en cas de panne du réseau."],
        checklist: [
          "Demandez quelles données sont suivies à distance, des stocks et températures aux pannes et appels de service. Identifiez qui reçoit chaque alerte et comment le responsable du site apprend que le problème est réglé.",
          "Demandez un relevé par bâtiment indiquant les ventes par produit, les remboursements, les ruptures de stock, le temps de fonctionnement, les visites et les pertes alimentaires. Vérifiez les totaux avec le compteur de l’appareil ou les données du point de vente.",
          "Pour les appareils connectés, demandez quels renseignements sur la clientèle sont recueillis, où ils sont hébergés, qui peut y accéder et quels appareils utiliseront le réseau du bâtiment.",
        ],
      },
      {
        id: "commercial-terms",
        title: "Comparer le coût total et la part de l’établissement",
        paragraphs: ["Faites chiffrer le même emplacement selon les modèles que chaque exploitant peut offrir. Le financement par le fournisseur, la location, l’achat et la licence répartissent les coûts différemment. Un partage des revenus ou un minimum garanti doit préciser le volume de ventes prévu."],
        checklist: [
          "Ventilez les coûts de l’appareil, de l’installation, des logiciels, des licences, des transactions, des services publics, de l’entretien et du retrait. Indiquez les seuils de ventes, d’emplacements ou d’achats et toute exclusivité.",
          "Pour une commission, précisez les ventes servant au calcul, le traitement des taxes et remboursements, la fréquence des versements et le contenu du relevé par bâtiment. Calculez la part de l’établissement pour une période normale et une période creuse.",
          "Déterminez qui approuve les prix et leurs modifications, comment les prix du comptoir influencent le menu et à quelles conditions renouveler l’entente, déplacer l’appareil ou y mettre fin si la demande est insuffisante.",
        ],
      },
      {
        id: "operator-evidence",
        title: "Identifier l’équipe responsable de chaque site",
        paragraphs: ["Demandez le nom du gestionnaire du contrat et celui de l’exploitant affecté à chaque bâtiment. Si un partenaire remplit ou répare l’appareil, précisez qui supervise ses interventions et qui approuve son remplacement."],
        checklist: [
          "Demandez des exemples d’établissements comparables, des références vérifiables, les rôles et la formation du personnel, ainsi que les heures de service de l’équipe locale.",
          "Précisez les assurances, les attestations de l’organisme d’indemnisation des accidents du travail, les dossiers de sécurité et les vérifications du personnel exigés sur votre site. Demandez des justificatifs datés et désignez un responsable des renouvellements.",
          "Demandez comment les consignes, les rapports et les moyens de déposer une plainte seront rendus accessibles. Faites préciser les écarts aux exigences pour pouvoir les évaluer avant l’attribution.",
        ],
      },
      {
        id: "pilot",
        title: "Fixer les critères du projet pilote",
        paragraphs: ["Choisissez un bâtiment représentatif et une période d’essai qui comprend des journées ordinaires et un événement achalandé. Avant l’installation, convenez des résultats qui justifieraient un déploiement ailleurs, un changement de menu ou le retrait de l’appareil."],
        checklist: [
          "Fixez la date d’installation, les vérifications à effectuer avant la mise en service, la date du bilan et le seuil minimal de demande. Un essai de produits ou une visite des lieux peut aider à confirmer le choix.",
          "Examinez les ventes selon l’heure, les ruptures de stock, les pannes, les remboursements et les aliments jetés. Renseignez-vous sur l’emballage recyclable, l’approvisionnement local et les moyens de réduire la consommation d’énergie ou les pertes.",
          "Au bilan, consignez la décision pour chaque site, la responsabilité des frais de déplacement et les modalités de service et de paiement à reconduire.",
        ],
      },
    ],
    quoteTitle: "Vous préparez un projet pour un ou plusieurs bâtiments?",
    quoteText: "Indiquez la municipalité, le type de bâtiment, les heures d’ouverture, l’achalandage prévu et les ententes existantes sur les produits. Ajoutez la date de démarrage souhaitée et les niveaux de service que l’exploitant local devra confirmer.",
  },
};
