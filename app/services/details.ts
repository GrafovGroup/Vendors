import type { ServiceId } from "@/lib/services";

type Description = {
  intro: string;
  choices: string[];
  fit: string;
  operation: string;
  terms: string;
};

type Guide = {
  en: Description;
  fr: Description;
  related: ServiceId[];
};

export const guides: Record<ServiceId, Guide> = {
  vending: {
    en: {
      intro: "A glass-front snack machine or a snack-and-drink combo gives people a quick purchase during a short break.",
      choices: ["Chips, popcorn, crackers and savoury snacks", "Chocolate, cookies, nuts, dried fruit and protein bars", "Compact, countertop and full-size machines"],
      fit: "Count people physically on site by shift and note when breaks overlap. A single combo unit can suit a small footprint. Separate units give busy sites more capacity.",
      operation: "Set a refill target by counting which selections are available for purchase. Agree on event-day top-ups, best-before checks and the operator contact shown on the machine for a refund.",
      terms: "Ask for item prices and whether staff pay, the employer subsidizes purchases, or a minimum spend applies. The provider must confirm any placement offer for your address.",
    },
    fr: {
      intro: "Une distributrice vitrée de collations ou un appareil combiné permet de faire un achat rapide pendant une courte pause.",
      choices: ["Croustilles, maïs soufflé, craquelins et collations salées", "Chocolat, biscuits, noix, fruits séchés et barres protéinées", "Appareils compacts, de comptoir ou pleine grandeur"],
      fit: "Comptez les personnes présentes par quart et notez les pauses simultanées. Un appareil combiné prend moins de place. Des appareils séparés augmentent la capacité aux heures de pointe.",
      operation: "Fixez un objectif de remplissage selon le nombre de sélections disponibles à l’achat. Convenez des visites les jours d’événement, de la vérification des dates et du contact affiché pour les remboursements.",
      terms: "Demandez le prix des articles, la part assumée par l’employeur et tout minimum d’achat. Le prestataire doit confirmer les modalités d’installation pour votre adresse.",
    },
    related: ["drinks", "assortments"],
  },
  drinks: {
    en: {
      intro: "A refrigerated machine reserves its capacity for bottles and cans. A combination machine shares that space with snacks.",
      choices: ["Water, juice, sparkling water and soft drinks", "Iced tea, cold brew, sports drinks and zero-sugar selections", "Bottle and can units or chilled combination machines"],
      fit: "Estimate the busiest shift or game day. Check container sizes, electrical access and how the refill crew will move heavy cases to the machine.",
      operation: "Discuss the refill schedule during heat waves or events, cooling checks, and substitutions when the preferred brand or size is unavailable.",
      terms: "Request prices by container size. Flag any existing beverage exclusivity agreement or institutional product rules before requesting a particular brand.",
    },
    fr: {
      intro: "Une distributrice réfrigérée réserve son espace aux bouteilles et aux canettes. Un appareil combiné en consacre aussi une partie aux collations.",
      choices: ["Eau, jus, eau pétillante et boissons gazeuses", "Thé glacé, café infusé à froid, boissons pour sportifs et choix sans sucre", "Distributrices de bouteilles et de canettes ou appareils combinés réfrigérés"],
      fit: "Estimez la demande du quart le plus achalandé ou d’un jour de match. Vérifiez les formats, la prise électrique et le trajet pour livrer les caisses.",
      operation: "Discutez des livraisons pendant les canicules ou les événements, de la surveillance du froid et des produits de remplacement.",
      terms: "Demandez les prix par format. Signalez toute entente d’exclusivité ou politique de l’établissement avant de demander une marque précise.",
    },
    related: ["vending", "water", "concession-supply"],
  },
  "concession-supply": {
    en: {
      intro: "Order beverage cases and plan cooler service for a staffed arena, pool or recreation counter. Your staff sell across the counter. We confirm delivery, equipment and service options for each facility.",
      choices: ["Case delivery of water, sparkling drinks, juice and sports drinks in approved sizes", "Glass-door display coolers, undercounter refrigeration or supply to an existing cooler", "Standing orders for regular hours and pre-booked deliveries for tournaments or seasonal peaks"],
      fit: "Send the counter’s opening hours, case storage capacity, receiving entrance and event calendar. Identify who can accept a delivery, stock the display and approve a substitute when a product is short.",
      operation: "Agree on order cut-offs, minimum quantities, delivery windows and returns. Assign cooler ownership, installation, cleaning, temperature checks, repair and replacement. Include a contact for shortages before a busy event.",
      terms: "Compare case price, pack size, unit cost, deposits, tax, delivery fees and credits for returns. List permitted brands and categories by counter or machine. Keep wholesale purchases and vending commission on separate lines. Record any cash or product sponsorship separately.",
    },
    fr: {
      intro: "Planifiez la livraison de boissons en caisses et l’entretien des réfrigérateurs pour un comptoir d’aréna, de piscine ou de centre de loisirs. Votre personnel assure la vente au comptoir. Nous confirmons les options de livraison, d’équipement et d’entretien pour chaque établissement.",
      choices: ["Livraison d’eau, d’eau pétillante, de jus et de boissons pour sportifs en caisses, dans les formats approuvés", "Réfrigérateurs de présentation vitrés, appareils sous le comptoir ou approvisionnement d’un appareil existant", "Commandes régulières et livraisons prévues pour les tournois ou la haute saison"],
      fit: "Indiquez les heures d’ouverture, l’espace d’entreposage, l’entrée de livraison et le calendrier des activités. Précisez qui reçoit les caisses, garnit le réfrigérateur et autorise une substitution en cas de pénurie.",
      operation: "Convenez des heures limites de commande, des quantités minimales, des plages de livraison et des retours. Précisez à qui appartient le réfrigérateur et qui assure l’installation, le nettoyage, le suivi des températures, les réparations et le remplacement. Désignez un contact en cas de rupture avant un événement.",
      terms: "Comparez le prix par caisse et par unité, le nombre d’unités, la consigne, les taxes, les frais de livraison et les crédits de retour. Précisez les marques et catégories autorisées par comptoir ou appareil. Inscrivez séparément les achats en gros, les commissions sur les ventes en distributrice et les commandites en argent ou en produits.",
    },
    related: ["drinks", "events", "assortments"],
  },
  "fresh-food": {
    en: {
      intro: "Refrigerated vending can put breakfast and lunch within reach during shifts when the cafeteria is closed.",
      choices: ["Yogurt, fruit cups and breakfast pots", "Sandwiches, wraps, salads and prepared bowls", "Refrigerated food machines, coolers and local meal supply"],
      fit: "Share expected buyers at each meal period, days of operation and the delivery hours your building allows. Short shelf lives make refill timing important.",
      operation: "Ask who verifies temperatures, rotates dated products, handles recalls and removes unsold meals. Agree on what happens after an outage.",
      terms: "Compare per-meal prices, minimum delivery quantities, subsidy options and who absorbs waste before choosing a menu.",
    },
    fr: {
      intro: "Les repas réfrigérés peuvent desservir le personnel lorsque la cafétéria est fermée, du déjeuner jusqu’au quart de nuit.",
      choices: ["Yogourts, coupes de fruits et déjeuners en pot", "Sandwichs, roulés, salades et bols-repas", "Distributrices réfrigérées, frigos et approvisionnement local"],
      fit: "Indiquez le nombre d’acheteurs par repas, les jours d’ouverture et les heures de livraison permises. La courte durée de conservation détermine la fréquence des visites.",
      operation: "Précisez qui vérifie la température, assure la rotation, gère les rappels et retire les invendus. Convenez des mesures en cas de panne.",
      terms: "Comparez le prix par repas, les quantités minimales, la contribution de l’employeur et la responsabilité des pertes avant de choisir le menu.",
    },
    related: ["smart-fridges", "frozen-food"],
  },
  "frozen-food": {
    en: {
      intro: "A freezer can hold ice cream or individual meals. For a hot lunch, choose a separate microwave or ask about a machine that cooks to order.",
      choices: ["Frozen entrées and heat-and-eat meals", "Ice cream, fruit bars and other frozen treats", "Specialist hot-food equipment, including pizza vending"],
      fit: "Estimate the lunch rush, available power, space for heating and any ventilation needs. Check how long people can wait during a break.",
      operation: "Identify who monitors the freezer, cleans heating surfaces and decides what to discard after an equipment fault.",
      terms: "Compare frozen item prices with cooking equipment, utility and cleaning costs. Specialist machines need local technical support.",
    },
    fr: {
      intro: "Un congélateur peut contenir des desserts glacés ou des repas individuels. Pour servir un repas chaud, prévoyez un micro-ondes ou un appareil qui cuit sur commande.",
      choices: ["Plats surgelés et repas à réchauffer", "Crème glacée, barres de fruits et autres desserts glacés", "Distributrices spécialisées de repas chauds, dont la pizza"],
      fit: "Évaluez la pointe du dîner, la puissance électrique, l’espace de réchauffage et la ventilation. Tenez compte du temps d’attente permis pendant une pause.",
      operation: "Déterminez qui surveille le congélateur, nettoie les surfaces de cuisson et décide des produits à retirer après une panne.",
      terms: "Examinez le prix des portions, le coût de l’appareil de cuisson, l’électricité et le nettoyage. Vérifiez la disponibilité du soutien technique local.",
    },
    related: ["fresh-food", "equipment"],
  },
  assortments: {
    en: {
      intro: "Build a product list around your team’s preferences, dietary requests, institutional policy and budget.",
      choices: ["Local brands, seasonal selections and lower-sugar options", "Vegetarian, vegan and gluten-free product requests", "Product-specific halal, kosher or allergen information"],
      fit: "Send the policy or priority ingredients, preferred package sizes and price ceiling. State which items require certification or individual labels.",
      operation: "Review current product labels, availability and approved alternatives. Ask for notice before a substitution changes ingredients or suitability.",
      terms: "Agree on any special-order minimums, price differences and a review date for slow sellers. Request evidence for each dietary claim.",
    },
    fr: {
      intro: "Adaptez l’assortiment aux préférences de votre équipe, aux demandes alimentaires, aux règles de votre établissement et à votre budget.",
      choices: ["Marques locales, choix saisonniers et produits moins sucrés", "Sélections végétariennes, végétaliennes ou sans gluten", "Information par produit sur les allergènes ou les certifications halal et casher"],
      fit: "Fournissez vos critères, les formats recherchés et le prix maximal. Précisez les articles qui exigent une certification ou un étiquetage individuel.",
      operation: "Vérifiez l’étiquette à jour, la disponibilité et les remplacements approuvés. Demandez un avis si un changement modifie les ingrédients ou la convenance.",
      terms: "Confirmez les minimums de commande spéciale, les écarts de prix et la date de révision des ventes. Demandez des pièces justificatives pour chaque allégation alimentaire.",
    },
    related: ["vending", "pantry"],
  },
  markets: {
    en: {
      intro: "Open shelves, chilled displays and a self-checkout kiosk let staff pick up several items together.",
      choices: ["Open snack racks and refrigerated meal displays", "Freezers, beverage coolers and modular shelving", "Barcode checkout, card payments and employee credits"],
      fit: "Map floor area, power, connectivity and the path between the shelves and checkout. Identify who can enter the market outside regular hours.",
      operation: "Agree on merchandising, inventory counts, checkout support, cooler monitoring and how to report an unavailable item.",
      terms: "Ask who owns the fixtures and kiosk, who pays for unscanned goods, and how an employer subsidy or site minimum would be calculated.",
    },
    fr: {
      intro: "Des étagères ouvertes, des présentoirs réfrigérés et une caisse libre-service permettent d’acheter plusieurs articles en une visite.",
      choices: ["Étalages de collations et présentoirs de repas réfrigérés", "Congélateurs, frigos à boissons et rayonnages modulaires", "Lecteur de codes-barres, paiement par carte et crédits au personnel"],
      fit: "Prévoyez la superficie, l’alimentation, le réseau et le parcours jusqu’à la caisse. Précisez qui peut entrer après les heures normales.",
      operation: "Convenez de la disposition des produits, des inventaires, du soutien à la caisse, de la surveillance des frigos et du signalement des ruptures de stock.",
      terms: "Demandez qui possède les présentoirs et la caisse, qui assume les pertes et comment seraient calculés une subvention ou un minimum de ventes.",
    },
    related: ["smart-fridges", "fresh-food"],
  },
  "smart-fridges": {
    en: {
      intro: "A locked cooler or cabinet gives shoppers access after a payment tap. The checkout method varies by model.",
      choices: ["Refrigerated meals, dairy, snacks and drinks", "Ambient cabinets for packaged goods", "Card-unlocked doors, scanned or automatically recognized selections"],
      fit: "Check power, connectivity, door clearance and the space for a shopper to reach the products. Ask how the unit behaves when the network is unavailable.",
      operation: "Request a demonstration of checkout, temperature alerts and receipt retrieval. Confirm the contact for an incorrect charge and how shopper data is used.",
      terms: "Ask about card preauthorizations, processing or platform fees, minimum sales and responsibility for missing inventory.",
    },
    fr: {
      intro: "Un paiement sans contact peut déverrouiller un frigo ou une armoire. Le mode de facturation dépend de l’appareil.",
      choices: ["Repas réfrigérés, produits laitiers, collations et boissons", "Armoires à température ambiante pour produits emballés", "Déverrouillage par carte, lecture des codes ou reconnaissance automatique des articles"],
      fit: "Vérifiez l’alimentation, le réseau, le dégagement de la porte et l’accès aux tablettes. Demandez comment l’appareil fonctionne en cas de perte de connexion.",
      operation: "Demandez une démonstration du paiement, des alertes de température et des reçus. Confirmez le traitement des erreurs de facturation et des données des utilisateurs.",
      terms: "Vérifiez les préautorisations de carte, les frais de traitement ou de plateforme, les minimums de vente et la responsabilité en cas de perte.",
    },
    related: ["markets", "fresh-food"],
  },
  pantry: {
    en: {
      intro: "An employer-funded pantry keeps food in the kitchen for staff to take without checking out.",
      choices: ["Fruit baskets, snack boxes and bulk dispensers", "Cereal, yogurt, milk and drinks for the staff fridge", "Meeting packs, shift packs, case delivery or shelf stocking"],
      fit: "Estimate attendance by day and by shift. Note available fridge and shelf space, delivery access and which products run out first.",
      operation: "Choose between cases delivered to reception and a service that unpacks, rotates and refills the shelves. Assign responsibility for cleaning and waste.",
      terms: "Set a monthly or per-person budget. Ask about delivery minimums, special orders and approval for spending above the agreed cap.",
    },
    fr: {
      intro: "Un garde-manger financé par l’employeur permet au personnel de se servir dans la cuisine sans passer à la caisse.",
      choices: ["Paniers de fruits, boîtes de collations et distributeurs de produits en vrac", "Céréales, yogourt, lait et boissons pour le frigo du personnel", "Trousses pour réunions ou quarts, livraison de caisses ou remplissage des étagères"],
      fit: "Estimez la présence par jour et par quart. Notez l’espace disponible, l’accès pour la livraison et les produits qui s’épuisent en premier.",
      operation: "Choisissez la livraison à la réception ou un service qui déballe les caisses, assure la rotation et remplit les étagères. Attribuez le nettoyage et le retrait des invendus.",
      terms: "Fixez un budget mensuel ou par personne. Discutez des minimums de livraison, des commandes spéciales et de l’autorisation nécessaire pour dépasser le budget.",
    },
    related: ["coffee", "assortments"],
  },
  coffee: {
    en: {
      intro: "Choose a brewer for the busiest ten minutes of the day, then plan how beans, milk, cups and filters will reach it.",
      choices: ["Batch brewers, thermal carafes and single-cup systems", "Bean-to-cup coffee, espresso, tea and hot chocolate", "Milk and alternatives, sweeteners, cups, lids and filters"],
      fit: "Count cups at peak break time as well as over a full day. Check counter space, power, water connection and room for refrigerated milk.",
      operation: "Set a supply schedule, daily cleaning duties and a descaling and repair contact. Ask who covers a brewer outage.",
      terms: "Compare purchase or lease with a brewer supplied under a consumables agreement. Confirm cost per serving, delivery minimums and whether employees pay.",
    },
    fr: {
      intro: "Choisissez la cafetière en fonction des dix minutes les plus occupées de la journée, puis prévoyez l’approvisionnement en café, lait, gobelets et filtres.",
      choices: ["Cafetières à infusion par lots, carafes thermiques et systèmes à tasse unique", "Machines à café en grains, espresso, thé et chocolat chaud", "Lait et substituts, édulcorants, gobelets, couvercles et filtres"],
      fit: "Comptez les tasses à la pause la plus occupée et sur toute la journée. Vérifiez le comptoir, l’électricité, le raccordement d’eau et l’espace réfrigéré.",
      operation: "Précisez la fréquence des livraisons, le nettoyage quotidien et le contact pour le détartrage ou les réparations. Prévoyez le suivi en cas de panne.",
      terms: "Comparez l’achat ou la location à un appareil fourni avec un contrat d’approvisionnement. Confirmez le coût par tasse, les minimums de livraison et la part payée par le personnel.",
    },
    related: ["pantry", "water"],
  },
  water: {
    en: {
      intro: "Compare a line-fed dispenser with delivered water jugs. Retail ice and water vending has different space and utility requirements.",
      choices: ["Filtered water dispensers and bottle-filling stations", "Hot, cold or sparkling water and returnable jugs", "Outdoor ice sales and self-service water refill kiosks"],
      fit: "Locate the potable water supply and any drain. Check jug storage and return access, or seasonal demand and winter exposure for an outdoor installation.",
      operation: "Agree on cleaning, filter changes, cylinder exchanges for sparkling water and collection of empty jugs.",
      terms: "Compare rental, installation and recurring supplies. For retail kiosks, confirm ownership, utility costs and any proposed site revenue share.",
    },
    fr: {
      intro: "Comparez un appareil raccordé à l’aqueduc et la livraison de bonbonnes. La vente de glace et d’eau en libre-service exige un espace et des branchements adaptés.",
      choices: ["Fontaines d’eau filtrée et stations de remplissage", "Eau chaude, froide ou pétillante et bonbonnes consignées", "Vente extérieure de glace et kiosques de remplissage d’eau"],
      fit: "Repérez l’alimentation en eau potable et le drain éventuel. Vérifiez l’espace pour les bonbonnes ou, à l’extérieur, l’affluence saisonnière et l’exposition au gel.",
      operation: "Convenez du nettoyage, du remplacement des filtres et des bouteilles de gaz, et de la collecte des bonbonnes vides.",
      terms: "Comparez la location, l’installation et les consommables. Pour un kiosque de vente, vérifiez la propriété, les frais de services publics et le partage éventuel des recettes.",
    },
    related: ["drinks", "seasonal"],
  },
  industrial: {
    en: {
      intro: "Place approved supplies near the work area and record which person or cost centre takes each item.",
      choices: ["Gloves, eye protection and hearing protection", "Fasteners, abrasives, drill bits and cutting tools", "Badge or PIN access, issue limits and replenishment alerts"],
      fit: "Send approved stock numbers, sizes, shift demand and access rules. Flag items that must remain accessible during an outage.",
      operation: "Ask who maintains access permissions, replenishes critical sizes and investigates stock discrepancies. Test issue and restock with your safety lead.",
      terms: "Compare equipment and software fees, consumable prices and inventory ownership. Define who approves substitutions for safety-critical items.",
    },
    fr: {
      intro: "Rendez les fournitures approuvées accessibles près des postes de travail et associez chaque retrait à une personne ou à un centre de coûts.",
      choices: ["Gants, protection oculaire et protecteurs auditifs", "Fixations, abrasifs, forets et outils de coupe", "Accès par badge ou NIP, limites de retrait et alertes de réapprovisionnement"],
      fit: "Fournissez les références approuvées, les tailles, les besoins par quart et les droits d’accès. Précisez ce qui doit rester accessible en cas de panne.",
      operation: "Désignez qui gère les accès, remplit les tailles critiques et traite les écarts d’inventaire. Testez le retrait et le remplissage avec le responsable de la sécurité.",
      terms: "Comparez les frais d’appareil et de logiciel, le prix des consommables et la propriété des stocks. Définissez qui autorise la substitution d’un article de protection.",
    },
    related: ["lockers", "equipment"],
  },
  lockers: {
    en: {
      intro: "A locker can record the loan and return of a shared asset or hold an order until its intended recipient collects it.",
      choices: ["Tool and device loans with return records", "Parts pickup and collection of advance orders", "Refrigerated compartments for food pickup"],
      fit: "Measure the largest item and identify who may load, collect and return it. Specify charging needs or the temperature range for food.",
      operation: "Define custody at handover and the response to a lost credential, late return, uncollected order or compartment that fails to open.",
      terms: "Ask for hardware, software and support charges separately. Establish who bears the cost of lost assets or uncollected chilled orders.",
    },
    fr: {
      intro: "Un casier peut consigner le prêt et le retour d’un appareil partagé ou conserver une commande jusqu’à sa collecte par la personne autorisée.",
      choices: ["Prêt d’outils ou d’appareils avec registre des retours", "Collecte de pièces et de commandes réservées", "Compartiments réfrigérés pour les commandes alimentaires"],
      fit: "Mesurez l’article le plus volumineux et précisez qui peut déposer, retirer ou retourner les biens. Indiquez les besoins de recharge ou la température exigée.",
      operation: "Définissez le transfert de garde ainsi que la marche à suivre en cas d’accès perdu, de retard, de commande non réclamée ou de porte bloquée.",
      terms: "Faites détailler le matériel, le logiciel et le soutien. Entendez-vous sur la responsabilité des biens perdus ou des commandes réfrigérées non réclamées.",
    },
    related: ["industrial", "seasonal"],
  },
  essentials: {
    en: {
      intro: "Stock things guests and residents need when the front desk, laundry counter or nearby shop is closed.",
      choices: ["Toiletry kits and baby-care essentials", "Charging cables, adapters and earbuds", "Single-load detergent, dryer sheets, laundry bags and change machines"],
      fit: "List common requests at the front desk. Check package dimensions, venue sales rights, laundry payment method and access after hours.",
      operation: "Agree on who replaces incompatible accessories, handles refunds, clears jams and replenishes high-turnover essentials.",
      terms: "Separate complimentary guest items from retail purchases. Review selling prices, inventory ownership and any site commission.",
    },
    fr: {
      intro: "Offrez aux clients et aux résidents des articles de dépannage lorsque la réception, la buanderie ou le commerce de proximité est fermé.",
      choices: ["Trousses de toilette et articles pour bébés", "Câbles de recharge, adaptateurs et écouteurs", "Doses de détergent, feuilles assouplissantes, sacs à linge et changeurs de monnaie"],
      fit: "Dressez la liste des demandes courantes à la réception. Vérifiez les formats, les droits de vente, le paiement à la buanderie et l’accès après les heures d’ouverture.",
      operation: "Précisez qui échange un accessoire incompatible, rembourse un achat, dégage un article coincé et remplit les articles les plus demandés.",
      terms: "Distinguez les articles offerts aux clients de ceux vendus sur place. Vérifiez les prix, la propriété des stocks et la commission éventuelle.",
    },
    related: ["washroom", "equipment"],
  },
  washroom: {
    en: {
      intro: "Put menstrual products within reach in washrooms and set a refill routine for every dispenser.",
      choices: ["Pad and tampon dispensers, including free-vend models", "Compatible refill packs, mounting and stock checks", "Sanitary disposal bins and separately arranged servicing"],
      fit: "List washrooms, wall clearances, mounting permissions and cleaning schedules. Specify which products must be available to users without payment.",
      operation: "Assign refill checks and an empty-dispenser contact. Confirm disposal servicing separately with the facility team.",
      terms: "Request dispenser, installation, refill and disposal costs. Check product compatibility before purchasing supplies in bulk.",
    },
    fr: {
      intro: "Rendez les produits menstruels accessibles dans les toilettes et planifiez le réapprovisionnement de chaque distributeur.",
      choices: ["Distributeurs de serviettes et de tampons, y compris à distribution gratuite", "Recharges compatibles, installation murale et vérification des stocks", "Bacs sanitaires et service de collecte convenu séparément"],
      fit: "Recensez les toilettes, l’espace mural, les autorisations et les horaires de nettoyage. Précisez quels produits doivent être gratuits pour les utilisateurs.",
      operation: "Attribuez les vérifications de stock et affichez un contact en cas de rupture. Confirmez séparément la collecte des déchets avec le responsable de l’immeuble.",
      terms: "Demandez les coûts du distributeur, de la pose, des recharges et de la collecte. Vérifiez la compatibilité avant un achat en gros.",
    },
    related: ["essentials", "equipment"],
  },
  bulk: {
    en: {
      intro: "A compact mechanical dispenser can sell individual treats, toys or flat paper goods at a counter or family venue.",
      choices: ["Bulk candy and gumball dispensers", "Toy capsules, stickers and temporary tattoos", "Countertop, wall-mounted or pedestal units"],
      fit: "Check the footprint, item dimensions, approved merchandise and how customers will pay. Match the dispensing mechanism to the product.",
      operation: "Agree on cleaning food-contact compartments, changing assortments, collecting coins and freeing jammed capsules.",
      terms: "Establish who owns the machine and stock, sets the price and reconciles the venue’s share of collections.",
    },
    fr: {
      intro: "Un petit appareil mécanique peut distribuer des friandises, des jouets ou des articles plats au comptoir d’un commerce ou dans un lieu familial.",
      choices: ["Distributrices de bonbons en vrac et de gommes à mâcher", "Capsules de jouets, autocollants et tatouages temporaires", "Appareils de comptoir, muraux ou sur pied"],
      fit: "Vérifiez l’espace, les dimensions des articles, les marchandises permises et le mode de paiement. Associez le mécanisme au produit à distribuer.",
      operation: "Répartissez le nettoyage des compartiments alimentaires, la rotation des articles, la collecte de monnaie et le dégagement des capsules bloquées.",
      terms: "Précisez qui possède la machine et le stock, fixe le prix et calcule la part des recettes revenant à l’établissement.",
    },
    related: ["events", "equipment"],
  },
  seasonal: {
    en: {
      intro: "Farm shops, campgrounds and marinas can use unattended retail when customers arrive outside staffed hours.",
      choices: ["Farm-gate egg or produce lockers", "Advance-order pickup and local food sales", "Seasonal supplies, ice and weather-rated outdoor units"],
      fit: "Describe public access, operating months, shelter, power and mobile signal. For food, specify the required storage temperature and supply route.",
      operation: "Plan peak-weekend replenishment, winter shut-down, reopening checks and what happens if a delivery cannot reach the site.",
      terms: "Compare seasonal rental with equipment purchase. Confirm freight, winter storage, travel charges and the cost of stock left at season’s end.",
    },
    fr: {
      intro: "Les fermes, campings et marinas peuvent servir leur clientèle en dehors des heures de présence du personnel grâce à la vente en libre-service.",
      choices: ["Casiers d’œufs ou de fruits et légumes à la ferme", "Collecte de commandes et vente d’aliments locaux", "Fournitures saisonnières, glace et appareils conçus pour l’extérieur"],
      fit: "Décrivez l’accès public, les mois d’ouverture, l’abri, l’électricité et le signal cellulaire. Pour les aliments, précisez la température et le trajet de livraison.",
      operation: "Planifiez le remplissage des fins de semaine achalandées, la fermeture hivernale, la remise en service et les retards d’approvisionnement.",
      terms: "Comparez la location saisonnière à l’achat. Confirmez le transport, l’entreposage hivernal, les déplacements et le coût des stocks de fin de saison.",
    },
    related: ["lockers", "water"],
  },
  events: {
    en: {
      intro: "Use a short-term installation to hand out samples, redeem vouchers or serve a sponsor-funded product at an event.",
      choices: ["Temporary rentals and branded machine wraps", "Free dispensing, voucher or QR-code redemption", "Sample loading, event-day refills and collection"],
      fit: "Provide dates, venue and loading windows, expected visitors per hour, sample dimensions and permission for the installation.",
      operation: "Plan artwork approval, a trial vend with the actual sample, queue space, refill staffing and a confirmed removal time.",
      terms: "Request separate amounts for rental, print, freight, event staffing and pickup. Agree on any campaign data collection before launch.",
    },
    fr: {
      intro: "Une installation temporaire permet de distribuer des échantillons, d’échanger des coupons ou d’offrir un produit commandité lors d’un événement.",
      choices: ["Location courte durée et habillage aux couleurs de la marque", "Distribution gratuite ou sur présentation d’un coupon ou code QR", "Chargement des échantillons, remplissage sur place et reprise"],
      fit: "Indiquez les dates, le lieu, les heures de livraison, le nombre de visiteurs à l’heure, le format des échantillons et les autorisations requises.",
      operation: "Planifiez l’approbation du visuel, un essai avec l’échantillon réel, la file d’attente, le remplissage et l’heure de démontage.",
      terms: "Faites détailler la location, l’impression, le transport, le personnel et la reprise. Convenez de toute collecte de données avant le lancement.",
    },
    related: ["bulk", "vending"],
  },
  equipment: {
    en: {
      intro: "Specify whether you need a machine, a part, a repair visit or someone to stock equipment you already own.",
      choices: ["New or refurbished machines, rental and lease enquiries", "Coin mechanisms, bill validators, card readers, trays, motors and refrigeration parts", "Installation, moves, cashless upgrades, cleaning, repairs and wholesale supplies"],
      fit: "For a repair, include the make, model, serial number and symptoms. For a move or replacement, measure doors and lifts and confirm loading access.",
      operation: "Define what a site visit covers, which parts need approval and how the technician tests the machine before returning it to service.",
      terms: "Request labour, call-out, mileage, parts, freight and warranty terms. Ask about model compatibility and local service availability before ordering.",
    },
    fr: {
      intro: "Précisez si vous cherchez un appareil, une pièce, une visite de réparation ou un service de remplissage pour une distributrice qui vous appartient.",
      choices: ["Appareils neufs ou remis à neuf, location et crédit-bail", "Monnayeurs, accepteurs de billets, lecteurs de cartes, plateaux, moteurs et pièces de réfrigération", "Installation, déplacement, paiement sans contact, nettoyage, réparation et produits en gros"],
      fit: "Pour une réparation, indiquez la marque, le modèle, le numéro de série et les symptômes. Pour un déplacement, mesurez les portes et ascenseurs et confirmez l’accès au quai.",
      operation: "Précisez la portée de la visite, les pièces qui exigent votre accord et les essais à faire avant la remise en service.",
      terms: "Demandez les frais de visite, de main-d’œuvre, de déplacement, de pièces et de transport ainsi que la garantie. Vérifiez la compatibilité et la disponibilité locale avant la commande.",
    },
    related: ["vending", "industrial"],
  },
};
