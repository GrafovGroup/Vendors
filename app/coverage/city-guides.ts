import type { ServiceId } from "@/lib/services";

type CityGuide = {
  en: string;
  fr: string;
  services: readonly ServiceId[];
};

export const cityGuides: Record<string, CityGuide> = {
  "burnaby": {
    en: "For a Burnaby film studio, the first call time may come well before nearby cafés open. Tell us the crew size on shoot days, how often the stage is dark and where a supplier can restock without interrupting a take.",
    fr: "Dans un studio de tournage de Burnaby, l’heure de convocation peut précéder l’ouverture des cafés du quartier. Indiquez la taille des équipes les jours de tournage, les périodes sans production et l’accès qui permet un remplissage sans interrompre une prise.",
    services: ["coffee", "fresh-food", "lockers"],
  },
  "richmond": {
    en: "For a cargo warehouse near Vancouver International Airport in Richmond, plan around the freight schedule. Let us know when a late crew can take a meal break, whether drivers share the lunchroom and which loading entrance accepts food deliveries.",
    fr: "Pour un entrepôt de fret près de l’aéroport international de Vancouver, à Richmond, tenez compte de l’horaire des cargaisons. Précisez l’heure du repas de l’équipe de soir, si les chauffeurs utilisent la même salle et à quel quai les aliments peuvent être livrés.",
    services: ["fresh-food", "drinks", "smart-fridges"],
  },
  "markham": {
    en: "For a Markham technology office with a test lab, locate snacks and beverages where both office and lab teams can take a break. Include the days spent on site and whether the employer covers refreshments for visiting project teams.",
    fr: "Pour un bureau de technologie de Markham doté d’un laboratoire d’essais, choisissez un espace où les deux équipes peuvent prendre une pause. Précisez les journées de présence et si l’employeur paie aussi les collations des équipes de projet en visite.",
    services: ["pantry", "coffee", "assortments"],
  },
  "vaughan": {
    en: "If your Vaughan warehouse issues scanners or gloves at the start of a shift, tell us where staff queue and how equipment is returned. Separate those transactions from paid snacks so inventory and employee charges can be tracked independently.",
    fr: "Si votre entrepôt de Vaughan distribue des lecteurs ou des gants au début du quart, indiquez où les équipes font la file et comment elles rendent le matériel. Distinguez ces retraits des achats de collations pour suivre séparément les stocks et les frais payés par le personnel.",
    services: ["industrial", "lockers", "markets"],
  },
  "oakville": {
    en: "For an Oakville recreation facility, list the simultaneous bookings across rinks, gyms or courts. A two-hour tournament rush may require more cold drinks than a full day of lessons. Indicate when vendors can refill between sessions.",
    fr: "Pour un centre sportif d’Oakville, recensez les réservations simultanées des patinoires, gymnases ou terrains. Deux heures de tournoi peuvent exiger plus de boissons froides qu’une journée de cours. Indiquez les moments où le remplissage est possible entre les séances.",
    services: ["drinks", "assortments", "events"],
  },
  "richmond-hill": {
    en: "For a Richmond Hill medical office building, identify whether the refreshment area serves waiting patients, clinic staff or both. If suites keep different hours, tell us who controls the common lobby and when the water station can be serviced.",
    fr: "Pour un immeuble de cliniques à Richmond Hill, indiquez si l’espace de boissons dessert les patients en attente, le personnel ou les deux. Si les horaires varient selon la clinique, précisez qui gère le hall commun et quand l’entretien de la station d’eau est possible.",
    services: ["water", "coffee", "vending"],
  },
  "longueuil": {
    en: "For an aerospace or precision workshop in Longueuil on Montréal’s South Shore, trace where technicians collect approved tools before entering production. Tell us what needs an employee sign-out, where drinks are permitted and which entrance receives supplies.",
    fr: "Pour un atelier d’aérospatiale ou de mécanique de précision à Longueuil, sur la Rive-Sud de Montréal, repérez l’endroit où les techniciens prennent leurs outils avant d’entrer en production. Précisez quels retraits doivent être consignés, où les boissons sont permises et par où les fournitures sont livrées.",
    services: ["industrial", "lockers", "coffee"],
  },
  "calgary": {
    en: "In a downtown Calgary office, size the coffee station for the busiest in-office morning. For a multi-tenant tower, tell us who books the loading dock and whether each floor has its own breakroom.",
    fr: "Dans un immeuble de bureaux du centre-ville de Calgary, dimensionnez la station de café pour la matinée où le personnel est le plus nombreux. Précisez qui réserve le quai de livraison et si chaque étage possède sa propre salle de pause.",
    services: ["coffee", "pantry", "markets"],
  },
  "edmonton": {
    en: "For an Edmonton fabrication shop, count the people on the night shift separately from the day crew. A heated meal at midnight and controlled access to work gloves call for different equipment and refill schedules.",
    fr: "Dans un atelier de fabrication d’Edmonton, comptez séparément les effectifs de jour et de nuit. Un repas à réchauffer à minuit et des gants de travail distribués sur autorisation exigent des appareils et des horaires de remplissage différents.",
    services: ["industrial", "frozen-food", "vending"],
  },
  "lethbridge": {
    en: "If your Lethbridge facility packs or processes agricultural products, your busiest harvest week can be a better guide to drink capacity than your annual headcount. Include seasonal staffing and the rules for deliveries near production areas.",
    fr: "Si votre établissement de Lethbridge emballe ou transforme des produits agricoles, la semaine la plus chargée des récoltes peut mieux indiquer les besoins en boissons que l’effectif annuel. Précisez le nombre de travailleurs saisonniers et les règles de livraison près des zones de production.",
    services: ["drinks", "industrial", "seasonal"],
  },
  "red-deer": {
    en: "For a Red Deer dispatch yard, tell us when crews pick up their vehicles and how long they stay on site. Grab-and-go breakfast before departure and a pickup locker for returning tools serve different parts of that day.",
    fr: "Dans un centre de répartition de Red Deer, indiquez quand les équipes prennent leur véhicule et combien de temps elles restent sur place. Un déjeuner à emporter au départ et un casier où rendre les outils au retour répondent à deux besoins distincts.",
    services: ["fresh-food", "coffee", "lockers"],
  },
  "abbotsford-mission": {
    en: "If you manage a Fraser Valley operation on both sides of the river, identify the receiving entrance in Abbotsford and the one in Mission. For farm or packing sites, include peak crew size and the start and end of the busy season.",
    fr: "Si vous exploitez des installations des deux côtés du fleuve dans la vallée du Fraser, précisez les accès de livraison à Abbotsford et à Mission. Pour une ferme ou un centre d’emballage, indiquez l’effectif en période de pointe et les dates de la haute saison.",
    services: ["seasonal", "drinks", "fresh-food"],
  },
  "chilliwack": {
    en: "For a Chilliwack workshop with a separate yard, decide whether staff need cold water at the work area or snacks in the lunchroom. Share the distance between the two and whether deliveries use the same gate as heavy vehicles.",
    fr: "Si votre atelier de Chilliwack dispose d’une cour, indiquez si le personnel a besoin d’eau fraîche près des postes de travail ou de collations dans la salle de pause. Précisez la distance entre les deux et si les livraisons passent par la même entrée que les poids lourds.",
    services: ["water", "vending", "industrial"],
  },
  "kamloops": {
    en: "If drivers use your Kamloops depot between runs, peak demand can move with dispatch times. Tell us how many drivers and mechanics overlap, whether they can heat meals and when a supplier can enter the yard.",
    fr: "Si des chauffeurs passent par votre dépôt de Kamloops entre deux trajets, la demande peut varier selon les départs. Précisez combien de chauffeurs et de mécaniciens s’y trouvent en même temps, s’ils peuvent réchauffer un repas et quand les fournisseurs peuvent entrer.",
    services: ["drinks", "frozen-food", "coffee"],
  },
  "kelowna": {
    en: "For a Kelowna tasting room or lakeside venue, give the attendance on a busy summer weekend as well as a quiet weekday. Seasonal drink vending needs a shaded location, a suitable power supply and a plan for the months you close.",
    fr: "Pour une salle de dégustation ou un établissement au bord du lac à Kelowna, donnez la fréquentation d’une fin de semaine d’été achalandée et celle d’un jour de semaine calme. Prévoyez un espace ombragé, une alimentation électrique adéquate et l’entreposage durant la fermeture.",
    services: ["seasonal", "drinks", "events"],
  },
  "nanaimo": {
    en: "Planning a guest amenity in Nanaimo on Vancouver Island? Compare the front desk’s overnight requests with what guests can buy after check-in. For a hotel, tell us whether the lobby is accessible when reception closes.",
    fr: "Vous aménagez un espace libre-service pour les visiteurs à Nanaimo, sur l’île de Vancouver? Comparez les demandes reçues la nuit à la réception avec les articles accessibles après l’arrivée. Pour un hôtel, précisez si le hall demeure accessible après la fermeture de la réception.",
    services: ["essentials", "vending", "coffee"],
  },
  "surrey": {
    en: "In a Surrey distribution centre with several breakrooms, a single site-wide headcount can hide long walks from the loading bays. Give us the crew count per breakroom and the length of each scheduled break.",
    fr: "Dans un centre de distribution de Surrey comptant plusieurs salles de pause, l’effectif total ne révèle pas toujours la distance à parcourir depuis les quais. Indiquez le nombre de personnes par salle et la durée des pauses.",
    services: ["markets", "water", "industrial"],
  },
  "vancouver": {
    en: "For a Vancouver office tower, a chilled food cabinet has to fit the loading bay, service elevator and final doorway. Include the narrowest opening and your peak in-office days so we can assess both installation and food turnover.",
    fr: "Pour un immeuble de bureaux à Vancouver, une armoire réfrigérée doit passer par le quai, le monte-charge et la porte de la pièce. Indiquez la largeur du passage le plus étroit et les jours de forte présence pour évaluer l’installation et la rotation des repas.",
    services: ["smart-fridges", "coffee", "pantry"],
  },
  "victoria": {
    en: "For a Victoria hotel or conference property on Vancouver Island, distinguish guest demand from staff breaks. A guest may need a charger after the desk closes, while a housekeeping team may need coffee before breakfast service begins.",
    fr: "Dans un hôtel ou un centre de congrès de Victoria, sur l’île de Vancouver, distinguez les besoins du personnel de ceux des visiteurs. Un client peut chercher un chargeur après la fermeture de la réception, et l’équipe d’entretien, un café avant le service du déjeuner.",
    services: ["coffee", "essentials", "assortments"],
  },
  "winnipeg": {
    en: "For a Winnipeg warehouse with an unheated receiving area, identify a heated indoor spot for the equipment and the path from the dock. Include night-shift staffing and access to a microwave when asking about frozen meals.",
    fr: "Si l’aire de réception de votre entrepôt à Winnipeg est non chauffée, indiquez un emplacement intérieur chauffé pour l’appareil et le trajet depuis le quai. Pour des repas surgelés, précisez l’effectif de nuit et la disponibilité d’un four à micro-ondes.",
    services: ["frozen-food", "vending", "industrial"],
  },
  "fredericton": {
    en: "For a Fredericton campus or office with hybrid schedules, tell us how many people are actually present on your busiest Tuesday and quietest Friday. Those numbers help compare pantry deliveries with a machine that sells items individually.",
    fr: "Pour un campus ou un bureau de Fredericton où les horaires sont hybrides, indiquez la présence réelle un mardi achalandé et un vendredi tranquille. Ces chiffres aident à comparer la livraison de collations avec une distributrice qui vend les articles à l’unité.",
    services: ["coffee", "pantry", "fresh-food"],
  },
  "moncton": {
    en: "If you manage a Moncton dispatch centre, tell us which shifts overlap and which language the receiving team prefers. We can assess a simple snack machine alongside a fresh-food option for crews who stay through lunch.",
    fr: "Si vous gérez un centre de répartition à Moncton, précisez quels quarts se chevauchent et la langue de préférence du personnel qui reçoit les livraisons. Nous pouvons évaluer une distributrice de collations et une option de repas frais pour les équipes présentes à l’heure du dîner.",
    services: ["vending", "fresh-food", "assortments"],
  },
  "saint-john": {
    en: "For a Saint John waterfront or industrial site, specify whether the break area is inside a controlled gate. The route assessment needs the visitor procedure, the safe unloading point and any protective gear the delivery crew must bring.",
    fr: "Pour une installation portuaire ou industrielle de Saint John, indiquez si la salle de pause se trouve derrière une barrière d’accès. Pour évaluer les livraisons, il faut connaître la procédure d’entrée, le point de déchargement sécuritaire et l’équipement de protection exigé.",
    services: ["industrial", "coffee", "drinks"],
  },
  "st-johns": {
    en: "For a St. John’s site on the island of Newfoundland, tell us how much stock the building can hold between deliveries. If a night crew relies on the lunchroom, specify freezer space and the number of microwaves available at break time.",
    fr: "Pour un établissement de St. John’s sur l’île de Terre-Neuve, précisez la quantité de produits que vous pouvez entreposer entre les livraisons. Si le personnel de nuit utilise la salle de pause, indiquez l’espace de congélation et le nombre de fours à micro-ondes disponibles.",
    services: ["coffee", "frozen-food", "assortments"],
  },
  "halifax": {
    en: "The Halifax Regional Municipality covers several distinct communities. Include the civic address and community for each building, especially when one request covers sites in both Halifax and Dartmouth with different receiving hours.",
    fr: "La municipalité régionale de Halifax regroupe plusieurs localités. Donnez l’adresse municipale et la localité de chaque bâtiment, surtout si la demande comprend des sites à Halifax et à Dartmouth dont les heures de réception diffèrent.",
    services: ["fresh-food", "smart-fridges", "coffee"],
  },
  "yellowknife": {
    en: "A lunchroom in Yellowknife and a remote worksite supplied from Yellowknife need separate delivery plans. Identify the final receiving point, who handles onward transport and what frozen or dry storage is available there.",
    fr: "Une salle de pause à Yellowknife et un chantier éloigné approvisionné depuis la ville exigent des plans de livraison distincts. Indiquez le point de réception final, le responsable de la suite du transport et l’espace d’entreposage sec ou congelé sur place.",
    services: ["frozen-food", "industrial", "coffee"],
  },
  "iqaluit": {
    en: "For an Iqaluit installation, start with how stock and replacement parts will reach the building. Include air cargo or seasonal sealift arrangements, shelf-life requirements and a contact who can receive and store goods locally.",
    fr: "Pour une installation à Iqaluit, commencez par préciser comment les produits et les pièces de rechange parviendront au bâtiment. Indiquez le transport aérien ou la desserte maritime saisonnière, la durée de conservation souhaitée et le responsable de la réception et de l’entreposage.",
    services: ["vending", "assortments", "equipment"],
  },
  "barrie": {
    en: "For a Barrie arena or recreation centre, compare a tournament weekend with an ordinary practice night. Include the hours the concession is staffed and which lobby remains open to families between games.",
    fr: "Pour un aréna ou un centre récréatif de Barrie, comparez l’achalandage d’une fin de semaine de tournoi à celui d’un soir d’entraînement. Précisez les heures du casse-croûte et le hall où les familles peuvent attendre entre les matchs.",
    services: ["drinks", "events", "vending"],
  },
  "belleville-quinte-west": {
    en: "For a Bay of Quinte workplace with locations in Belleville and Quinte West, send a headcount and receiving window for each address. If one crew starts before the cafeteria opens, indicate whether they need breakfast or a full meal.",
    fr: "Pour des installations dans la région de la baie de Quinte, indiquez l’effectif et les heures de réception à chaque adresse de Belleville et de Quinte West. Si une équipe commence avant l’ouverture de la cafétéria, précisez si elle cherche un déjeuner ou un repas complet.",
    services: ["vending", "coffee", "frozen-food"],
  },
  "brampton": {
    en: "For a Brampton distribution site, tell us how many permanent and agency staff share each break. A micro-market for hundreds of workers with staggered lunches has different checkout needs from one that sees everyone at once.",
    fr: "Pour un centre de distribution à Brampton, indiquez combien d’employés permanents et de travailleurs d’agence prennent leur pause ensemble. Un micromarché où les dîners sont échelonnés n’aura pas les mêmes besoins en caisses que si tout le monde arrive en même temps.",
    services: ["markets", "fresh-food", "water"],
  },
  "brantford": {
    en: "For a Brantford production floor, separate the items employees can buy from the supplies the employer issues. If you want gloves or tool pickups tracked, specify who authorizes a withdrawal and how it should be recorded.",
    fr: "Pour un atelier de production de Brantford, distinguez les articles que les employés achètent des fournitures prises en charge par l’employeur. Pour suivre la distribution de gants ou le retrait d’outils, indiquez qui autorise chaque retrait et comment le consigner.",
    services: ["industrial", "lockers", "drinks"],
  },
  "greater-sudbury": {
    en: "A Greater Sudbury mine-service shop and a worksite reached from that shop can have very different access rules. Give the final installation address, shift rotation, induction requirements and the point where deliveries change hands.",
    fr: "Un atelier de services miniers du Grand Sudbury et le chantier qu’il approvisionne peuvent avoir des règles d’accès différentes. Précisez l’adresse finale de l’installation, la rotation des quarts, les consignes d’accueil et le point de transfert des marchandises.",
    services: ["industrial", "lockers", "frozen-food"],
  },
  "guelph": {
    en: "For a Guelph campus residence, use occupied beds and meal-plan hours to estimate after-hours demand. Let us know when students leave for the summer and who can receive refrigerated products outside the academic term.",
    fr: "Pour une résidence étudiante de Guelph, utilisez le nombre de lits occupés et l’horaire du service alimentaire pour estimer la demande en soirée. Indiquez les dates de départ pour l’été et qui peut recevoir les produits réfrigérés hors trimestre.",
    services: ["fresh-food", "assortments", "smart-fridges"],
  },
  "hamilton": {
    en: "If workers at your Hamilton plant cannot leave the production area during short breaks, identify which change rooms or lunchrooms they can reach. For an industrial supply cabinet, send your glove sizes and replenishment rules for each shift.",
    fr: "Si le personnel de votre usine à Hamilton ne peut pas quitter la zone de production pendant les courtes pauses, indiquez les vestiaires ou les salles de pause accessibles. Pour une armoire de fournitures, précisez les tailles de gants et les règles de réapprovisionnement par quart.",
    services: ["industrial", "water", "markets"],
  },
  "kingston": {
    en: "For a Kingston hospital or campus building, staff, students and visitors may have different access after hours. Identify who can reach the proposed machine at night and whether a facilities team can admit a supplier on weekends.",
    fr: "Dans un hôpital ou un pavillon universitaire de Kingston, le personnel, les étudiants et les visiteurs peuvent avoir des accès différents après les heures d’ouverture. Précisez qui peut utiliser l’appareil la nuit et qui peut accueillir un fournisseur la fin de semaine.",
    services: ["coffee", "fresh-food", "smart-fridges"],
  },
  "kitchener-cambridge-waterloo": {
    en: "A Waterloo office, a Kitchener campus building and a Cambridge plant can share a purchasing contact while needing different equipment. Give attendance, break times and who pays for products at each address in Waterloo Region.",
    fr: "Un bureau de Waterloo, un pavillon de Kitchener et une usine de Cambridge peuvent avoir le même responsable des achats tout en nécessitant des appareils différents. Indiquez la fréquentation, les pauses et qui paie les produits à chaque adresse de la région de Waterloo.",
    services: ["pantry", "markets", "industrial"],
  },
  "london": {
    en: "For a London, Ontario health facility, check when the kitchen closes and count people still on duty overnight. Share any visitor-access restrictions and whether the staff room already has a microwave and refrigerator.",
    fr: "Pour un établissement de santé de London, en Ontario, indiquez l’heure de fermeture de la cuisine et le nombre de personnes encore en poste la nuit. Précisez les restrictions d’accès des visiteurs et la présence d’un four à micro-ondes et d’un réfrigérateur dans la salle du personnel.",
    services: ["frozen-food", "smart-fridges", "coffee"],
  },
  "mississauga": {
    en: "For a workplace near Pearson airport in Mississauga, specify whether deliveries go to a public loading bay or a restricted receiving area. Crew meals and equipment pickups can share a location only if both groups can reach it during their shifts.",
    fr: "Pour un établissement près de l’aéroport Pearson à Mississauga, indiquez si la livraison se fait à un quai public ou dans une aire à accès restreint. Les repas et le retrait d’équipement peuvent partager un emplacement si les deux groupes y ont accès pendant leur quart.",
    services: ["fresh-food", "lockers", "coffee"],
  },
  "oshawa": {
    en: "For an Oshawa assembly site, consider how many people arrive in the breakroom at the same bell. Include shift-change timing, permitted product containers and whether the beverage and snack queues can use separate machines.",
    fr: "Pour une usine d’assemblage d’Oshawa, comptez les personnes qui entrent dans la salle de pause au même signal. Précisez les changements de quart, les contenants autorisés et la possibilité de séparer les files d’attente pour les boissons et les collations.",
    services: ["industrial", "vending", "drinks"],
  },
  "ottawa": {
    en: "For an Ottawa office with controlled entry, identify who can escort a delivery past reception and which days the most employees are on site. If your portfolio also includes Gatineau, give each building its own province and receiving details.",
    fr: "Pour un bureau d’Ottawa à accès contrôlé, indiquez qui peut accompagner le livreur après la réception et les jours de forte présence. Si votre parc immobilier comprend aussi Gatineau, précisez la province et les modalités de réception de chaque immeuble.",
    services: ["coffee", "pantry", "smart-fridges"],
  },
  "peterborough": {
    en: "For a Peterborough community venue, check who uses the lobby between booked activities. Share the weekly program calendar, event attendance and the times when the concession or front desk is closed.",
    fr: "Pour un lieu communautaire de Peterborough, vérifiez qui utilise le hall entre les activités réservées. Transmettez l’horaire hebdomadaire, l’assistance aux événements et les périodes de fermeture du casse-croûte ou de la réception.",
    services: ["vending", "drinks", "events"],
  },
  "st-catharines-niagara": {
    en: "For a Niagara hospitality site, distinguish visitor demand in peak season from year-round staff needs. Give the property’s actual municipality, such as St. Catharines or Niagara Falls, plus overnight access and the months the property operates.",
    fr: "Pour un établissement touristique du Niagara, distinguez la demande des visiteurs en haute saison des besoins du personnel à l’année. Précisez la municipalité, par exemple St. Catharines ou Niagara Falls, les accès de nuit et les mois d’ouverture.",
    services: ["essentials", "seasonal", "drinks"],
  },
  "thunder-bay": {
    en: "If your Thunder Bay depot supplies crews farther along Lake Superior, distinguish what gets consumed at the depot from what leaves with the crew. Include departure times, packaging needs and the availability of refrigeration at the destination.",
    fr: "Si votre dépôt de Thunder Bay approvisionne des équipes ailleurs sur le lac Supérieur, distinguez les produits consommés au dépôt de ceux emportés par les équipes. Indiquez les heures de départ, l’emballage requis et la réfrigération disponible à destination.",
    services: ["frozen-food", "coffee", "industrial"],
  },
  "toronto": {
    en: "For a downtown Toronto tower, tell us when delivery vehicles can enter the loading bay and which service elevator reaches the breakroom. Give the number of people in the building on a busy office day so fresh-food quantities reflect actual attendance.",
    fr: "Pour une tour du centre-ville de Toronto, précisez quand les véhicules peuvent accéder au quai et quel monte-charge dessert la salle de pause. Indiquez l’effectif présent lors d’une journée achalandée pour ajuster les quantités de repas frais à la fréquentation réelle.",
    services: ["markets", "smart-fridges", "coffee"],
  },
  "windsor": {
    en: "For a Windsor automotive supplier, scheduled line breaks and protective-equipment rules shape where a machine can go. Tell us whether trades staff and production crews share a lunchroom and who can approve a restock during a shift.",
    fr: "Chez un fournisseur automobile de Windsor, les pauses de la chaîne et les règles de protection influencent l’emplacement des appareils. Indiquez si les gens de métier et le personnel de production partagent la même salle et qui peut autoriser un remplissage pendant un quart.",
    services: ["industrial", "frozen-food", "vending"],
  },
  "charlottetown": {
    en: "For a Charlottetown inn or event venue, compare demand during summer arrivals with a typical winter week. Include the date you need the equipment in place and whether guests can use it when the front desk is unattended.",
    fr: "Pour une auberge ou une salle événementielle de Charlottetown, comparez la demande pendant les arrivées estivales à celle d’une semaine d’hiver. Précisez la date d’installation souhaitée et si les clients ont accès à l’appareil en l’absence du personnel de réception.",
    services: ["essentials", "events", "coffee"],
  },
  "drummondville": {
    en: "For a Drummondville plant adding a second shift, count the people present after the canteen closes and check whether a supplier can replenish between shifts. If the shop floor restricts packaging, identify what staff can bring back to their stations.",
    fr: "Pour une usine de Drummondville qui ajoute un quart de travail, comptez les personnes présentes après la fermeture de la cantine et vérifiez si le remplissage peut se faire entre deux quarts. Si certains emballages sont interdits en production, précisez lesquels sont admis aux postes de travail.",
    services: ["markets", "industrial", "drinks"],
  },
  "gatineau": {
    en: "For a Gatineau office serving teams on both sides of the Ottawa River, list each building separately. Indicate the service language, security desk procedure and attendance by weekday so we can assess deliveries to the Québec address.",
    fr: "Pour un bureau de Gatineau qui dessert des équipes des deux côtés de la rivière des Outaouais, détaillez chaque immeuble. Précisez la langue de service, la procédure au poste de sécurité et les effectifs par jour pour évaluer les livraisons à l’adresse québécoise.",
    services: ["coffee", "pantry", "assortments"],
  },
  "laval": {
    en: "For a Laval facility with laboratory or production space, mark where food and drinks may be consumed. A cabinet for protective supplies may need a different location from a lunchroom machine, even when both serve the same shift.",
    fr: "Pour une installation de Laval qui comprend un laboratoire ou une aire de production, indiquez où les aliments et les boissons sont permis. Une armoire de fournitures de protection peut devoir être placée ailleurs que la distributrice de la salle de pause, même pour un seul quart de travail.",
    services: ["markets", "water", "industrial"],
  },
  "montreal": {
    en: "For a Montréal building with a street-level delivery door and an upstairs breakroom, share the borough, elevator hours and cart access. If employees buy lunch on site, include the length of the midday rush and the available refrigerated storage.",
    fr: "Pour un immeuble montréalais dont la porte de livraison donne sur la rue et la salle de pause se trouve à l’étage, précisez l’arrondissement, les horaires d’ascenseur et l’accès des chariots. Si le personnel dîne sur place, indiquez la durée de la pointe du midi et l’espace réfrigéré disponible.",
    services: ["coffee", "fresh-food", "smart-fridges"],
  },
  "quebec-city": {
    en: "For a Québec City hotel or meeting venue, compare late guest arrivals with daytime conference breaks. Tell us where visitors can reach the equipment after hours and whether a delivery cart can move from the entrance to that floor.",
    fr: "Pour un hôtel ou une salle de réunion de Québec, comparez les arrivées tardives de la clientèle aux pauses de congrès en journée. Précisez où les visiteurs peuvent accéder à l’appareil en soirée et si un chariot peut se rendre de l’entrée à l’étage visé.",
    services: ["essentials", "coffee", "events"],
  },
  "saguenay": {
    en: "If you manage sites in more than one Saguenay borough, specify whether each address is in Chicoutimi, Jonquière or La Baie. Include the lunchroom headcount and contractor access procedure at each plant or workshop.",
    fr: "Si vous gérez des installations dans plusieurs arrondissements de Saguenay, précisez si chaque adresse se trouve à Chicoutimi, à Jonquière ou à La Baie. Indiquez l’effectif qui utilise la salle de pause et les règles d’accès des sous-traitants dans chaque usine ou atelier.",
    services: ["industrial", "coffee", "frozen-food"],
  },
  "sherbrooke": {
    en: "For a Sherbrooke teaching or research building, identify the floors that remain open in the evening. Include the academic calendar and note whether students, staff and cleaning crews can all enter the proposed food-service area.",
    fr: "Pour un pavillon d’enseignement ou de recherche à Sherbrooke, indiquez quels étages demeurent ouverts le soir. Joignez le calendrier scolaire et précisez si les étudiants, le personnel et l’équipe d’entretien ont tous accès à l’espace de vente envisagé.",
    services: ["fresh-food", "smart-fridges", "coffee"],
  },
  "trois-rivieres": {
    en: "For a Trois-Rivières mill or workshop, show where drivers can unload without crossing a production lane. If operators work rotating shifts, include the size of each crew and any restrictions on bottles or wrappers inside the work area.",
    fr: "Pour une usine ou un atelier de Trois-Rivières, indiquez où le déchargement peut se faire sans traverser une voie de production. Si les quarts sont rotatifs, précisez la taille des équipes et les restrictions sur les bouteilles ou les emballages dans la zone de travail.",
    services: ["industrial", "drinks", "vending"],
  },
  "regina": {
    en: "A Regina office and its equipment yard may order together but use supplies differently. Tell us which site needs employer-paid coffee and which needs controlled access to safety supplies, along with a receiving contact for each.",
    fr: "À Regina, un bureau et sa cour d’équipement peuvent commander ensemble tout en utilisant des fournitures différentes. Indiquez quel site veut du café offert par l’employeur et lequel nécessite un accès contrôlé au matériel de sécurité. Précisez qui reçoit les livraisons à chaque endroit.",
    services: ["coffee", "pantry", "industrial"],
  },
  "saskatoon": {
    en: "For a Saskatoon agricultural or research facility, separate lab and production areas from places where people can eat. Tell us when crews change over, who can receive chilled food and where the delivery vehicle should stop.",
    fr: "Pour un établissement agricole ou de recherche de Saskatoon, distinguez les laboratoires et les zones de production des espaces où il est permis de manger. Précisez l’heure des changements d’équipe, qui peut recevoir les aliments réfrigérés et où le véhicule doit s’arrêter.",
    services: ["water", "industrial", "fresh-food"],
  },
  "whitehorse": {
    en: "For a Whitehorse property that also equips crews heading farther into Yukon, distinguish on-site purchases from supplies needed for a trip. Include your busiest travel months, storage capacity and what happens to the equipment in the off-season.",
    fr: "Si votre établissement de Whitehorse approvisionne aussi des équipes qui se rendent ailleurs au Yukon, distinguez les achats sur place des provisions de voyage. Précisez les mois les plus achalandés, la capacité d’entreposage et ce que vous prévoyez faire de l’appareil hors saison.",
    services: ["vending", "essentials", "seasonal"],
  },
};
