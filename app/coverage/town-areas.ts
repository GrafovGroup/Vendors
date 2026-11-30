import type { CityArea } from "./city-index";

export const townAreas: readonly CityArea[] = [
  {
    province: "AB", slug: "brooks", name: "Brooks",
    places: [["c-4802034", "Brooks"]],
    town: {
      context: [
        "The Eastern Irrigation District is based in Brooks. For a contractor servicing irrigation equipment, the most useful dispensing point may be where field crews pick up supplies before driving out, even if the lunchroom is elsewhere.",
        "Le siège de l’Eastern Irrigation District est à Brooks. Pour un entrepreneur qui entretient des équipements d’irrigation, le meilleur emplacement pour distribuer les fournitures peut être le point de départ des équipes de terrain, même si la salle de pause se trouve ailleurs.",
      ],
      tip: [
        "List the employer-approved glove models, sizes and eyewear that crews take to the field. If you need consumption records by truck or employee, include that requirement in the quote. Coffee or cold drinks can go in a separate clean area where staff take their breaks.",
        "Précisez les modèles et les tailles de gants ainsi que les lunettes approuvés par l’employeur pour le travail sur le terrain. Indiquez si vous souhaitez suivre les retraits par camion ou par employé. Le café ou les boissons froides peuvent être installés dans un espace propre réservé aux pauses.",
      ],
      services: ["industrial", "lockers", "drinks"],
      sourceUrl: "https://www.eid.ca/",
      sourceLabel: ["Eastern Irrigation District", "Eastern Irrigation District de Brooks"],
      alt: [
        "Protective supplies cabinet beside an agricultural workshop break area.",
        "Armoire de matériel de protection près de la salle de pause d’un atelier agricole.",
      ],
    },
  },
  {
    province: "AB", slug: "camrose", name: "Camrose",
    places: [["c-4810011", "Camrose"]],
    town: {
      context: [
        "The University of Alberta offers student residences at its Augustana campus in Camrose. In a residence-style building, dinner service, evening study and semester breaks create three different patterns of demand for a common-room fridge.",
        "L’Université de l’Alberta offre des logements étudiants sur son campus Augustana, à Camrose. Dans une résidence, le repas du soir, les périodes d’étude et les congés entre les sessions créent trois profils de demande distincts pour le frigo de la salle commune.",
      ],
      tip: [
        "Tell us when residents lose access to a staffed meal counter and whether a microwave is available. Start with a short list of ready-to-eat items, then track which sell after dinner. Include move-out dates so that perishable orders can be reduced before the building empties.",
        "Indiquez à quelle heure le comptoir de repas ferme et si les résidents disposent d’un micro-ondes. Commencez avec quelques produits prêts à manger et relevez ceux qui se vendent après le souper. Donnez aussi les dates de départ pour réduire les commandes de produits périssables avant que la résidence se vide.",
      ],
      services: ["smart-fridges", "fresh-food", "assortments"],
      sourceUrl: "https://www.ualberta.ca/en/residence/our-residences/unit-types.html",
      sourceLabel: ["University of Alberta residence options", "Logements de l’Université de l’Alberta"],
      alt: [
        "Student next to a stocked smart fridge in a residence common room.",
        "Une personne près d’un frigo intelligent dans la salle commune d’une résidence étudiante.",
      ],
    },
  },
  {
    province: "AB", slug: "drumheller", name: "Drumheller",
    places: [["c-4805026", "Drumheller"]],
    town: {
      context: [
        "The Royal Tyrrell Museum is in Midland Provincial Park, six kilometres northwest of Drumheller. For a motel in town, guests preparing to head into the badlands may want different items from families arriving after the front desk closes.",
        "Le Royal Tyrrell Museum se trouve dans le parc provincial Midland, à six kilomètres au nord-ouest de Drumheller. Dans un motel en ville, les visiteurs qui s’apprêtent à partir dans les badlands et les familles qui arrivent après la fermeture de la réception peuvent chercher des articles différents.",
      ],
      tip: [
        "Compare morning requests for water and sunscreen with late-night requests for toiletries. A combination machine in a guest-accessible vestibule can carry both. Check that your preferred sunscreen package fits the dispensing mechanism and indicate how guests enter the space after hours.",
        "Comparez les demandes d’eau et de crème solaire le matin à celles d’articles de toilette le soir. Une distributrice mixte dans un vestibule accessible aux clients peut offrir les deux. Vérifiez que le format de la crème solaire convient au mécanisme et précisez comment les clients entrent après la fermeture.",
      ],
      services: ["essentials", "vending", "assortments"],
      sourceUrl: "https://www.tyrrellmuseum.com/visit/Directions_Parking",
      sourceLabel: ["Royal Tyrrell Museum directions", "Accès au Royal Tyrrell Museum"],
      alt: [
        "Travel supplies in a machine in a small badlands motel lobby.",
        "Articles de voyage dans une distributrice à la réception d’un motel des badlands.",
      ],
    },
  },
  {
    province: "AB", slug: "jasper", name: "Jasper",
    places: [["c-4815033", "Jasper"]],
    town: {
      context: [
        "Parks Canada’s Jasper hiking guide lists both short outings such as the Old Fort Point loop and routes that take much of a day. At a lodge, a breakfast to eat before departure serves a different purpose from food a guest intends to carry on a long hike.",
        "Le guide de randonnée de Parcs Canada pour Jasper comprend de courtes sorties, comme la boucle d’Old Fort Point, et des itinéraires qui prennent une bonne partie de la journée. À l’auberge, un déjeuner consommé avant le départ et des provisions emportées en randonnée répondent à deux besoins distincts.",
      ],
      tip: [
        "Track early departures separately from guests who eat in the dining room. Offer chilled breakfast cups for immediate consumption alongside shelf-stable trail snacks. Tell us when an attendant can check the fridge temperature and replenish stock before the morning groups leave.",
        "Comptez séparément les départs matinaux et les personnes qui déjeunent en salle. Proposez des portions réfrigérées à consommer sur place et des collations de randonnée qui se conservent à température ambiante. Précisez quand quelqu’un peut vérifier le frigo et le remplir avant les départs de groupe.",
      ],
      services: ["fresh-food", "assortments", "smart-fridges"],
      sourceUrl: "https://parks.canada.ca/pn-np/ab/jasper/activ/experience/sentiers-trails",
      sourceLabel: ["Parks Canada guide to day hiking in Jasper", "Randonnée d’une journée à Jasper, Parcs Canada"],
      alt: [
        "Grab-and-go breakfast fridge near daypacks in a mountain lodge.",
        "Frigo de déjeuners à emporter près de sacs de randonnée dans une auberge de montagne.",
      ],
    },
  },
  {
    province: "BC", slug: "fernie", name: "Fernie",
    places: [["c-5901012", "Fernie"]],
    town: {
      context: [
        "Fernie’s mountain biking includes valley trails and a lift-accessed downhill park. For a rental shop, the rush when riders collect their bikes can look quite different from the late-afternoon queue for returns.",
        "À Fernie, les cyclistes ont accès à des sentiers de vallée et à un parc de descente desservi par remontée mécanique. Dans une boutique de location, l’achalandage au départ des vélos peut être très différent de celui des retours en fin de journée.",
      ],
      tip: [
        "Use your busiest pickup and return windows to size the drink machine. Ask for compact trail snacks that fit a jersey pocket and put the payment reader within reach of customers standing clear of the repair stand. Note when a restocking cart can enter without crossing the bike queue.",
        "Dimensionnez la distributrice de boissons selon les périodes les plus chargées de départ et de retour. Demandez des collations qui tiennent dans une poche de maillot. Prévoyez un accès au lecteur de paiement à l’écart de l’atelier et un créneau de remplissage sans vélos dans le passage.",
      ],
      services: ["drinks", "assortments", "seasonal"],
      sourceUrl: "https://tourismfernie.com/things-to-do/mountain-biking",
      sourceLabel: ["Tourism Fernie mountain biking guide", "Guide du vélo de montagne de Tourisme Fernie"],
      alt: [
        "Drink and snack vending beside a bicycle workshop.",
        "Distributrice de boissons et de collations près d’un atelier de vélos.",
      ],
    },
  },
  {
    province: "BC", slug: "osoyoos", name: "Osoyoos",
    places: [["c-5907005", "Osoyoos"]],
    town: {
      context: [
        "Around Osoyoos, British Columbia’s harvest guide places the average apricot harvest between mid-July and early August, with apple picking extending into autumn. A packing shed can have very different drink requirements on a full harvest shift and on a day devoted to equipment maintenance.",
        "Pour Osoyoos, le calendrier agricole de la Colombie-Britannique situe généralement la récolte des abricots entre la mi-juillet et le début d’août. La cueillette des pommes se poursuit à l’automne. Les besoins en boissons d’une station de conditionnement varient entre un quart en pleine récolte et une journée d’entretien du matériel.",
      ],
      tip: [
        "Tell us how many pickers and packers share each break and what drinking water is already available. A chilled beverage cabinet in the crew room can supplement that supply. Identify a refill entrance away from fruit bins and give the dates when seasonal staff arrive and leave.",
        "Précisez combien de personnes des équipes de cueillette et d’emballage prennent leur pause ensemble et où se trouve l’eau potable. Une armoire à boissons réfrigérée peut compléter cette offre. Indiquez un accès de livraison à l’écart des bennes de fruits, ainsi que les dates d’arrivée et de départ du personnel saisonnier.",
      ],
      services: ["drinks", "water", "seasonal"],
      sourceUrl: "https://www2.gov.bc.ca/assets/gov/farming-natural-resources-and-industry/agriculture-and-seafood/animal-and-crops/crop-production/tree_fruit_blossom_and_harvest_schedule.pdf",
      sourceLabel: ["B.C. tree fruit harvest calendar", "Calendrier de récolte des fruits de la Colombie-Britannique"],
      alt: [
        "Cold drinks in a crew lunch area beside fruit-packing bins.",
        "Boissons fraîches dans une salle de pause près de bennes de fruits.",
      ],
    },
  },
  {
    province: "BC", slug: "prince-rupert", name: "Prince Rupert",
    places: [["c-5947012", "Prince Rupert"]],
    town: {
      context: [
        "Prince Rupert’s Fairview terminal transfers containers between ships and trains using rail tracks beside its berths. For a freight office serving that traffic, the time a dispatch or yard crew can actually stop is a better starting point for meal planning than a conventional lunch hour.",
        "Au terminal Fairview de Prince Rupert, les voies ferrées longent les postes d’amarrage pour permettre le transfert des conteneurs entre navires et trains. Dans un bureau de transport qui dessert le port, le moment où les équipes peuvent réellement s’arrêter compte plus que l’heure habituelle du dîner.",
      ],
      tip: [
        "List the first and last breaks on each shift, along with the number of people allowed into the lunchroom. If the delivery driver cannot enter your controlled yard, identify a receiving point and a staff contact before choosing chilled sandwiches or other short-dated meals.",
        "Indiquez la première et la dernière pause de chaque quart et le nombre de personnes ayant accès à la salle. Si le livreur ne peut pas entrer dans la cour à accès contrôlé, désignez un point de réception et une personne-ressource avant de choisir des sandwichs réfrigérés ou d’autres repas à courte durée de conservation.",
      ],
      services: ["fresh-food", "smart-fridges", "coffee"],
      sourceUrl: "https://www.rupertport.com/terminal_details/fairview-container-terminal/",
      sourceLabel: ["Prince Rupert Port Authority on the Fairview terminal", "Présentation du terminal Fairview par l’Administration portuaire de Prince Rupert"],
      alt: [
        "Refrigerated meal cabinet in a harbour-side dispatch breakroom.",
        "Armoire à repas réfrigérés dans une salle de pause près du port.",
      ],
    },
  },
  {
    province: "BC", slug: "revelstoke", name: "Revelstoke",
    places: [["c-5939019", "Revelstoke"]],
    town: {
      context: [
        "At Revelstoke Mountain Resort, the gondola and chairlifts have their own operating hours. A nearby lodge can use the first lift as a reference point when deciding how early guests need breakfast and when staff can refill a machine.",
        "À la station de Revelstoke, la télécabine et les télésièges ont chacun leur horaire. Dans un établissement d’hébergement voisin, le premier départ peut servir de repère pour offrir le déjeuner aux skieurs et organiser le remplissage.",
      ],
      tip: [
        "Count guests passing through the boot room in the half-hour before your first shuttle. Packaged breakfasts and coffee can serve that rush. Leave a dry, level spot for the machine clear of ski racks, and identify when a cart can pass without blocking the benches.",
        "Comptez les personnes qui passent dans le local à bottes pendant la demi-heure précédant votre première navette. Des déjeuners emballés et du café peuvent convenir à cet achalandage. Prévoyez une surface plane et sèche à l’écart des râteliers et un passage pour le chariot qui laisse les bancs accessibles.",
      ],
      services: ["fresh-food", "coffee", "vending"],
      sourceUrl: "https://www.revelstokemountainresort.com/mountain/hours-of-operations/",
      sourceLabel: ["Revelstoke Mountain Resort lift hours", "Horaires des remontées de la station de Revelstoke"],
      alt: [
        "Snack machine beside ski equipment in a lodge boot room.",
        "Distributrice de collations près de l’équipement de ski dans un local à bottes.",
      ],
    },
  },
  {
    province: "MB", slug: "churchill", name: "Churchill",
    places: [["c-4623056", "Churchill"]],
    town: {
      context: [
        "Churchill has no road connection to the rest of Manitoba. Parks Canada identifies rail and air as ways to reach the community. For a workplace considering vending, the space available for reserve stock is as important as the capacity of the machine.",
        "Churchill n’est pas reliée par la route au reste du Manitoba. Parcs Canada indique que l’on peut s’y rendre en train ou en avion. Pour un employeur qui envisage une distributrice, l’espace disponible pour le stock de réserve compte autant que la capacité de l’appareil.",
      ],
      tip: [
        "Begin with products that keep at room temperature and list who can receive and store a shipment. Share the stock you can hold through a delayed delivery. Before considering fresh foods, confirm refrigerated transport, local replenishment and a contact who can respond to a service interruption.",
        "Commencez par des produits qui se conservent à température ambiante et désignez la personne qui réceptionnera et rangera les envois. Indiquez combien de jours votre réserve peut couvrir. Avant d’envisager des produits frais, vérifiez le transport réfrigéré, le remplissage sur place et la marche à suivre en cas de panne.",
      ],
      services: ["vending", "assortments", "equipment"],
      sourceUrl: "https://parks.canada.ca/pn-np/mb/wapusk/visit/directions",
      sourceLabel: ["Parks Canada on travel to Churchill", "Accès à Churchill selon Parcs Canada"],
      alt: [
        "Stock cart with packaged goods beside a machine in a northern supply room.",
        "Chariot de produits emballés près d’une distributrice dans une réserve nordique.",
      ],
    },
  },
  {
    province: "MB", slug: "dauphin", name: "Dauphin",
    places: [["c-4617050", "Dauphin"]],
    town: {
      context: [
        "Dauphin’s Countryfest offers camping on its festival grounds. For accommodation operators in town, breakfast demand depends on which visitors sleep at the property and when they leave for the grounds, rather than overall festival attendance.",
        "Le festival Countryfest de Dauphin offre du camping sur son site. Dans un établissement d’hébergement en ville, la demande de déjeuners dépend des clients qui y passent la nuit et de leur heure de départ pour le site du festival.",
      ],
      tip: [
        "For a festival weekend, count booked rooms and ask groups if they plan an early departure. Set a short breakfast menu that can be stocked before check-out. Tell us when unsold chilled items can be removed and how orders should change once regular weekday occupancy resumes.",
        "Pour la fin de semaine du festival, partez des chambres réservées et demandez aux groupes s’ils comptent partir tôt. Choisissez quelques déjeuners à mettre en place avant les départs. Précisez quand retirer les invendus réfrigérés et quelles quantités prévoir au retour du taux d’occupation habituel.",
      ],
      services: ["fresh-food", "coffee", "seasonal"],
      sourceUrl: "https://www.countryfest.ca/tickets/camping",
      sourceLabel: ["Dauphin’s Countryfest camping information", "Renseignements de camping du Countryfest de Dauphin"],
      alt: [
        "Breakfast fridge and coffee station in a small guest accommodation.",
        "Frigo de déjeuners et station de café dans un petit établissement d’hébergement.",
      ],
    },
  },
  {
    province: "MB", slug: "gimli", name: "Gimli",
    places: [["c-4618031", "Gimli"]],
    town: {
      context: [
        "Gimli Harbour on Lake Winnipeg serves commercial fishing families as well as visiting pleasure boats. A guest shopping before a day on the water and a regular crew member stocking up between trips are likely to come through the door at different times.",
        "Le port de Gimli, sur le lac Winnipeg, accueille des familles de pêcheurs commerciaux et des plaisanciers de passage. Un visiteur qui s’équipe pour une journée sur l’eau et un membre d’équipage qui revient entre deux sorties n’ont pas forcément le même horaire.",
      ],
      tip: [
        "For a shore-side shop or clubhouse, record purchases before opening and after the last staffed shift separately. A compact essentials dispenser can carry sunscreen, sunglasses or dry pouches. Confirm the package dimensions and choose a location protected from spray where customers can pay with dry hands.",
        "Pour un commerce ou un pavillon riverain, relevez séparément les demandes avant l’ouverture et après le départ du personnel. Une distributrice compacte peut offrir crème solaire, lunettes de soleil ou pochettes étanches. Vérifiez le format des emballages et choisissez un endroit abrité des éclaboussures où l’on peut payer les mains sèches.",
      ],
      services: ["essentials", "seasonal", "assortments"],
      sourceUrl: "https://www.gimliharbour.ca/",
      sourceLabel: ["Gimli Harbour Authority", "Administration portuaire de Gimli"],
      alt: [
        "Travel essentials dispenser in a clubhouse by a freshwater marina.",
        "Distributrice d’articles de dépannage dans un pavillon de marina en eau douce.",
      ],
    },
  },
  {
    province: "MB", slug: "morden", name: "Morden",
    places: [["c-4603053", "Morden"]],
    town: {
      context: [
        "Morden’s Corn and Apple Festival features a parade, music stages and a farmers’ market. A guesthouse or event venue nearby may see a short burst of arrivals after a performance even when its usual afternoon lobby traffic is light.",
        "Le festival Corn and Apple de Morden comprend un défilé, des scènes musicales et un marché fermier. Une auberge ou une salle voisine peut connaître une vague d’arrivées après un spectacle, même si son hall est habituellement calme l’après-midi.",
      ],
      tip: [
        "Compare the programme with your own check-in times before requesting extra drinks. Ask which door a cart can use while guests are arriving and whether your venue needs temporary equipment or simply more stock in an existing machine. Set a date to remove surpluses when the event ends.",
        "Comparez le programme avec les heures d’arrivée de votre clientèle avant de prévoir davantage de boissons. Indiquez par quelle porte un chariot peut entrer et si vous avez besoin d’un appareil temporaire ou de plus de stock dans une distributrice existante. Prévoyez une date de reprise des surplus après l’événement.",
      ],
      services: ["events", "drinks", "equipment"],
      sourceUrl: "https://cornandapple.com/about/committees/",
      sourceLabel: ["Morden Corn & Apple Festival programme committees", "Comités de programmation du festival Corn and Apple de Morden"],
      alt: [
        "A replenishment cart beside a lobby vending machine.",
        "Chariot de remplissage près d’une distributrice dans un hall.",
      ],
    },
  },
  {
    province: "NB", slug: "grand-falls", name: "Grand Falls", fr: "Grand-Sault",
    places: [["c-1321004", "Grand-Sault / Grand Falls"]],
    town: {
      context: [
        "In Grand Falls, the Saint John River drops into a gorge in the centre of town. The seasonal falls draw people to the lookouts around the Malabeam visitor centre, making a busy sightseeing weekend a useful test for a nearby shop.",
        "À Grand-Sault, le fleuve Saint-Jean se jette dans une gorge au centre-ville. Les chutes saisonnières attirent des visiteurs vers les belvédères du centre Malabeam. Pour un commerce voisin, une fin de semaine d’affluence constitue un bon essai.",
      ],
      tip: [
        "Try a limited run of cold drinks and wrapped snacks before committing floor space year-round. Compare sales on a good viewing day with a quiet weekday, and note whether customers can buy without joining the checkout queue.",
        "Essayez un petit assortiment de boissons froides et de collations emballées avant d’y consacrer un espace à l’année. Comparez les ventes d’une journée propice à l’observation avec celles d’un jour de semaine calme. Vérifiez si l’achat peut se faire sans passer par la file de la caisse.",
      ],
      services: ["drinks", "seasonal", "vending"],
      sourceUrl: "https://tourismnewbrunswick.ca/listing/grand-falls-visitor-information-centre-malabeam",
      sourceLabel: ["Tourism New Brunswick on the Malabeam visitor centre", "Tourisme Nouveau-Brunswick sur le centre d’information Malabeam"],
      alt: [
        "A counter display of chilled drinks and snacks with a payment terminal near a river-facing window.",
        "Présentoir de boissons fraîches et de collations avec terminal de paiement près d’une fenêtre donnant sur la rivière.",
      ],
    },
  },
  {
    province: "NB", slug: "miramichi", name: "Miramichi",
    places: [["c-1325021", "Miramichi"]],
    town: {
      context: [
        "River tours depart from Ritchie Wharf in Miramichi. For a marina shop, customers gathering before boarding have a different buying window from passengers browsing after they come ashore.",
        "À Miramichi, des excursions fluviales partent du quai Ritchie. Dans une boutique de marina, les passagers pressés d’embarquer et ceux qui flânent au retour n’ont pas le même temps pour faire leurs achats.",
      ],
      tip: [
        "Place a drinks machine where the next group can find it before boarding. Count units sold between check-in and departure, then plan refills for the period when the boat is out and the aisle is clear.",
        "Installez la distributrice de boissons à un endroit visible avant l’embarquement. Comptez les ventes entre l’enregistrement et le départ, puis prévoyez le remplissage pendant que le bateau est sur l’eau et que l’allée est dégagée.",
      ],
      services: ["drinks", "vending", "seasonal"],
      sourceUrl: "https://tourismnewbrunswick.ca/listing/miramichi-river-boat-tours",
      sourceLabel: ["Tourism New Brunswick on Ritchie Wharf boat tours", "Tourisme Nouveau-Brunswick sur les excursions au départ du quai Ritchie"],
      alt: [
        "Beverage vending beside a marina-shop window overlooking a moored riverboat.",
        "Distributrice de boissons près de la fenêtre d’une boutique de marina donnant sur un bateau amarré.",
      ],
    },
  },
  {
    province: "NB", slug: "saint-andrews", name: "Saint Andrews",
    places: [["c-1330056", "Saint Andrews"]],
    town: {
      context: [
        "The Huntsman Fundy Discovery Aquarium in Saint Andrews offers group visits and a hands-on introduction to Bay of Fundy marine life. If your excursion business also takes groups, a whole party may want a hot drink during the same short break.",
        "À Saint Andrews, l’Aquarium-découverte du Fundy Huntsman reçoit des groupes pour leur faire découvrir la faune de la baie de Fundy, notamment dans un bassin tactile. Si votre entreprise organise aussi des excursions, tout un groupe peut vouloir une boisson chaude pendant la même courte pause.",
      ],
      tip: [
        "Time how long your brewer takes to fill a travel mug, then multiply by the number of people due back together. If that exceeds the break between outings, a second pour point may help more than a longer drink menu.",
        "Chronométrez le remplissage d’une tasse de voyage et multipliez cette durée par le nombre de personnes attendues au retour. Si le groupe y passe toute sa pause, un deuxième point de service peut être plus utile qu’un menu plus long.",
      ],
      services: ["coffee", "water", "assortments"],
      sourceUrl: "https://tourismnewbrunswick.ca/listing/huntsman-fundy-discovery-aquarium",
      sourceLabel: ["Tourism New Brunswick on the Fundy Discovery Aquarium", "Tourisme Nouveau-Brunswick sur l’Aquarium-découverte du Fundy"],
      alt: [
        "A self-serve coffee station beside hanging life jackets at a coastal excursion office.",
        "Poste de café libre-service près des gilets de sauvetage dans un local d’excursions en bord de mer.",
      ],
    },
  },
  {
    province: "NB", slug: "shediac", name: "Shediac",
    places: [["c-1327037", "Shediac"]],
    town: {
      context: [
        "The campground at Parlee Beach Provincial Park near Shediac is within walking distance of the beach. For a campground laundry, a forgotten dose of detergent can matter more to a guest than another snack selection.",
        "Le camping du parc provincial de la Plage-Parlee, près de Shediac, se trouve à distance de marche de la plage. Dans la buanderie d’un camping, une dose de détergent oubliée peut être plus utile aux campeurs qu’un choix de collations supplémentaire.",
      ],
      tip: [
        "Match single-load detergent packs to the washers on site. Estimate stock from completed wash cycles on a full weekend and choose a dry mounting point clear of wet towels and folding tables.",
        "Choisissez des sachets de détergent compatibles avec les laveuses sur place. Estimez le stock d’après le nombre de brassées un week-end où le camping affiche complet et prévoyez un emplacement sec, à l’écart des serviettes mouillées et des tables de pliage.",
      ],
      services: ["essentials", "seasonal", "equipment"],
      sourceUrl: "https://tourismnewbrunswick.ca/listing/parlee-beach-provincial-park",
      sourceLabel: ["Tourism New Brunswick on Parlee Beach Provincial Park", "Tourisme Nouveau-Brunswick sur le parc provincial de la Plage-Parlee"],
      alt: [
        "A wall-mounted laundry-supply dispenser beside campground washing machines.",
        "Distributrice murale de produits de lessive près des laveuses d’un camping.",
      ],
    },
  },
  {
    province: "NL", slug: "bonavista", name: "Bonavista",
    places: [["c-1007023", "Bonavista"]],
    town: {
      context: [
        "The Ryan Premises on Bonavista harbour preserve the former base of a Newfoundland fish merchant. For a guesthouse hosting people who want an early walk along the waterfront, breakfast demand can start before the dining room opens.",
        "Sur le port de Bonavista, l’établissement Ryan conserve les anciens locaux d’un marchand de poisson terre-neuvien. Dans une auberge où les visiteurs partent tôt se promener sur le quai, la demande de déjeuner peut précéder l’ouverture de la salle à manger.",
      ],
      tip: [
        "A coffee brewer and a small shelf of individually wrapped oatcakes take less room than a full machine. Include your breakfast hours, available counter depth and number of occupied rooms on a busy morning.",
        "Une cafetière et une tablette de galettes d’avoine emballées à l’unité prennent peu de place. Indiquez l’heure du déjeuner, la profondeur du comptoir et le nombre de chambres occupées un matin de forte affluence.",
      ],
      services: ["coffee", "pantry", "assortments"],
      sourceUrl: "https://parks.canada.ca/lhn-nhs/nl/ryan/info",
      sourceLabel: ["Parks Canada on Ryan Premises", "Parcs Canada sur l’établissement Ryan"],
      alt: [
        "A self-serve coffee brewer and packaged oatcakes in a harbour guesthouse breakfast nook.",
        "Cafetière libre-service et galettes d’avoine emballées dans le coin déjeuner d’une auberge près du port.",
      ],
    },
  },
  {
    province: "NL", slug: "channel-port-aux-basques", name: "Channel-Port aux Basques",
    places: [["c-1003034", "Channel-Port aux Basques"]],
    town: {
      context: [
        "Marine Atlantic’s year-round crossing links Port aux Basques with North Sydney. A roadside stop serving ferry traffic can see a line of drivers arrive together after a sailing unloads.",
        "La traversée assurée à l’année par Marine Atlantique relie Port aux Basques à North Sydney. À l’arrivée du traversier, plusieurs camionneurs peuvent se présenter en même temps dans un relais routier.",
      ],
      tip: [
        "For a truck stop, count breakfast purchases in the first hour after an arrival. Tell us which door drivers can use overnight and whether there is a microwave beside the proposed meal machine.",
        "Dans un relais routier, comptez les déjeuners vendus durant l’heure qui suit une arrivée. Précisez par quelle porte les camionneurs entrent la nuit et si un four à micro-ondes se trouve près de l’emplacement prévu.",
      ],
      services: ["fresh-food", "coffee", "frozen-food"],
      sourceUrl: "https://www.marineatlantic.ca/sailing-information/sailing-routes",
      sourceLabel: ["Marine Atlantic ferry routes", "Traversées de Marine Atlantique"],
      alt: [
        "Chilled breakfast vending beside a truck-stop window overlooking parked trailers.",
        "Distributrice de déjeuners réfrigérés près d’une fenêtre de relais routier donnant sur des remorques.",
      ],
    },
  },
  {
    province: "NL", slug: "gander", name: "Gander",
    places: [["c-1006009", "Gander"]],
    town: {
      context: [
        "Gander International Airport supports round-the-clock technical stops and crew rest on North Atlantic routes. A hangar lunchroom serving one overnight crew has different needs from a public passenger lounge.",
        "L’aéroport international de Gander accueille jour et nuit des escales techniques et des équipages en repos sur les liaisons de l’Atlantique Nord. Une salle de pause de hangar utilisée la nuit se planifie différemment d’une salle d’attente publique.",
      ],
      tip: [
        "List the meals needed on each overnight shift and where a supplier can hand off chilled stock before the secure entrance. A small fridge near crew sign-in can be easier to replenish than a machine deep inside the hangar.",
        "Indiquez combien de repas sont nécessaires par quart de nuit et où le fournisseur peut remettre les produits réfrigérés avant le contrôle d’accès. Un petit frigo près du point d’arrivée des équipes peut être plus facile à remplir qu’un appareil au fond du hangar.",
      ],
      services: ["smart-fridges", "fresh-food", "coffee"],
      sourceUrl: "https://ganderairport.com/flights/technical-stops/",
      sourceLabel: ["Gander International Airport technical stops", "Escales techniques à l’aéroport international de Gander"],
      alt: [
        "A mechanic chooses a packaged meal from a lit fridge in an aviation breakroom.",
        "Une personne en combinaison de travail choisit un repas emballé dans le frigo éclairé d’une salle de pause d’aviation.",
      ],
    },
  },
  {
    province: "NL", slug: "rocky-harbour", name: "Rocky Harbour",
    places: [["c-1009013", "Rocky Harbour"]],
    town: {
      context: [
        "Backcountry registration is available at the Gros Morne Visitor Centre in Rocky Harbour. For an outfitter preparing walking groups, drinks and food bought before departure need to fit in a daypack.",
        "Le centre d’accueil du Gros-Morne à Rocky Harbour permet de s’inscrire aux excursions dans l’arrière-pays. Pour une entreprise qui prépare des groupes de randonneurs, boissons et provisions doivent tenir dans un sac à dos de jour.",
      ],
      tip: [
        "Stock resealable drinks and compact, shelf-stable snacks by the gear pickup bench. Send your largest group size and earliest departure so we can size the cabinet for the morning rush and discuss the quieter months.",
        "Placez des boissons refermables et des collations compactes qui se conservent à température ambiante près du comptoir de prêt. Indiquez la taille du plus grand groupe et l’heure du premier départ pour ajuster la capacité et prévoir la basse saison.",
      ],
      services: ["drinks", "assortments", "seasonal"],
      sourceUrl: "https://parks.canada.ca/pn-np/nl/grosmorne/visit/voyagistes-traveltrade/gm",
      sourceLabel: ["Parks Canada on the Rocky Harbour visitor centre", "Parcs Canada sur le centre d’accueil de Rocky Harbour"],
      alt: [
        "A chilled drink machine beside a boot bench and rain gear in a hiking outfitter.",
        "Distributrice de boissons fraîches près d’un banc et de vêtements de pluie dans un magasin de randonnée.",
      ],
    },
  },
  {
    province: "NS", slug: "amherst", name: "Amherst",
    places: [["c-1211011", "Amherst"]],
    town: {
      context: [
        "Amherst Stadium hosts minor hockey, junior hockey and figure skating, and it also has an indoor walking track. A rink operator sizing vending for the public concourse needs to account for regular walkers as well as the intermission crowd.",
        "Le stade d’Amherst accueille du hockey mineur et junior ainsi que du patinage artistique. Il comprend aussi une piste de marche intérieure. Pour dimensionner une distributrice d’aréna, il faut donc compter les marcheurs habituels en plus du public qui arrive à l’entracte.",
      ],
      tip: [
        "Record the number of purchases during a single game intermission and during a quiet walking session. Use the first number to check payment speed and the second to decide how many products can stay fresh between games.",
        "Notez les achats pendant un seul entracte, puis pendant une séance de marche tranquille. Le premier chiffre aide à évaluer la rapidité du paiement, le second à choisir des quantités qui resteront fraîches entre les matchs.",
      ],
      services: ["vending", "drinks", "assortments"],
      sourceUrl: "https://amherst.ca/amherst-stadium.html",
      sourceLabel: ["Town of Amherst on Amherst Stadium", "Ville d’Amherst sur le stade municipal"],
      alt: [
        "A snack-and-drink machine and a hockey bag in an indoor rink viewing gallery.",
        "Distributrice de collations et de boissons près d’un sac de hockey dans la galerie d’un aréna.",
      ],
    },
  },
  {
    province: "NS", slug: "lunenburg", name: "Lunenburg",
    places: [["c-1206006", "Lunenburg"]],
    town: {
      context: [
        "Lunenburg’s Fisheries Museum of the Atlantic interprets boatbuilding at the Big Boat Shed on the waterfront. For a working boat shop, a pair of replacement gloves or safety glasses may be the item a crew needs between tasks.",
        "Sur le front de mer de Lunenburg, le Fisheries Museum of the Atlantic présente la construction navale dans son Big Boat Shed. Dans un atelier naval en activité, des gants ou des lunettes de protection de rechange peuvent être indispensables entre deux tâches.",
      ],
      tip: [
        "Start an industrial cabinet with the glove sizes and eye protection your shop has already approved. Count withdrawals by bin and keep the cabinet on the dry route to the work area, where a crew member can reach it before starting a task.",
        "Garnissez d’abord l’armoire des tailles de gants et des modèles de lunettes déjà approuvés par votre atelier. Comptez les retraits par compartiment et placez l’armoire sur un trajet au sec, à portée de l’équipe avant le début des travaux.",
      ],
      services: ["industrial", "lockers", "equipment"],
      sourceUrl: "https://novascotia.com/listing/fisheries-museum-of-the-atlantic/",
      sourceLabel: ["Tourism Nova Scotia on the Fisheries Museum of the Atlantic", "Tourisme Nouvelle-Écosse sur le Fisheries Museum of the Atlantic"],
      alt: [
        "Packaged safety gloves and glasses in a supply cabinet in a boatyard workspace.",
        "Gants et lunettes de protection emballés dans une armoire de distribution d’un atelier naval.",
      ],
    },
  },
  {
    province: "NS", slug: "truro", name: "Truro",
    places: [["c-1210006", "Truro"]],
    town: {
      context: [
        "Victoria Park brings woodland trails into the centre of Truro, and the town maps cross-country ski routes there as well. A shop serving trail users can have summer bottle refills and winter snack stops in the same doorway.",
        "Le parc Victoria offre un réseau de sentiers boisés au centre de Truro. La ville y cartographie aussi des pistes de ski de fond. Une boutique qui dessert ces sentiers peut accueillir à la même porte les cyclistes qui remplissent leur gourde l’été et les skieurs en quête d’une collation l’hiver.",
      ],
      tip: [
        "At a bike or ski shop, measure the space needed for a customer to refill a bottle while carrying equipment. Choose an indoor location for any water line exposed to freezing temperatures and place packaged snacks within reach of the same stop.",
        "Dans une boutique de vélos ou de skis, mesurez l’espace qu’il faut pour remplir une gourde avec du matériel en main. Installez à l’intérieur toute conduite d’eau qui risquerait de geler et gardez les collations emballées à proximité.",
      ],
      services: ["water", "vending", "seasonal"],
      sourceUrl: "https://truro.ca/victoria-park.html",
      sourceLabel: ["Town of Truro on Victoria Park", "Ville de Truro sur le parc Victoria"],
      alt: [
        "Bottle refill and snack stations at the sheltered entrance of a trail-side shop.",
        "Poste de remplissage de gourdes et distributrice de collations à l’entrée abritée d’une boutique de plein air.",
      ],
    },
  },
  {
    province: "NS", slug: "yarmouth", name: "Yarmouth",
    places: [["c-1202006", "Yarmouth"]],
    town: {
      context: [
        "The CAT ferry connects Yarmouth with Bar Harbor, Maine. For a harbourside inn receiving passengers from a crossing, the night desk can see several requests for forgotten travel items just after check-in.",
        "Le traversier The CAT relie Yarmouth à Bar Harbor, dans le Maine. À la réception de nuit d’une auberge près du port, plusieurs demandes d’articles de dépannage peuvent suivre de près l’arrivée des passagers.",
      ],
      tip: [
        "Use the front desk’s record of requests to decide which charging cables, toothbrush kits and other essentials belong in a lobby machine. Test the payment terminal with the card types your cross-border guests use.",
        "Consultez les demandes reçues à la réception pour choisir les câbles de recharge, trousses dentaires et autres articles à mettre dans la distributrice du hall. Testez le terminal avec les types de cartes utilisés par votre clientèle transfrontalière.",
      ],
      services: ["essentials", "assortments", "equipment"],
      sourceUrl: "https://www.ferries.ca/seaside-experiences",
      sourceLabel: ["Bay Ferries on the Yarmouth–Bar Harbor crossing", "Bay Ferries sur la traversée Yarmouth–Bar Harbor"],
      alt: [
        "A travel-essentials machine and luggage trolley in a small harbour inn after dark.",
        "Distributrice d’articles de voyage et chariot à bagages dans le hall d’une auberge du port à la tombée du jour.",
      ],
    },
  },
  {
    province: "NT", slug: "fort-smith", name: "Fort Smith",
    places: [["c-6105001", "Fort Smith"]],
    town: {
      context: [
        "Fort Smith has a Wood Buffalo National Park visitor centre. Parks Canada makes maps and brochures available in the building lobby even when the centre is closed. Local lodgings can use a similar after-hours approach for guests preparing for an early departure.",
        "Fort Smith abrite un centre d’accueil du parc national Wood Buffalo. Parcs Canada laisse des cartes et des brochures dans le hall lorsque le centre est fermé. Un hébergement des environs peut aussi prévoir un espace accessible hors des heures de réception pour les départs matinaux.",
      ],
      tip: [
        "If guests have key access overnight, mark the part of the lobby they can reach and the space available for a travel cabinet. Tell us which small items guests regularly ask for after hours, such as insect repellent, bottled water or an extra snack.",
        "Si les clients entrent avec une clé la nuit, indiquez la partie du hall accessible et l’espace prévu pour une armoire de dépannage. Recensez les demandes fréquentes après la fermeture, par exemple du chasse-moustiques, de l’eau embouteillée ou une collation supplémentaire.",
      ],
      services: ["essentials", "drinks", "assortments"],
      sourceUrl: "https://www.parks.canada.ca/pn-np/nt/woodbuffalo/visit/heures-hours",
      sourceLabel: ["Parks Canada • Wood Buffalo visitor centres", "Parcs Canada • Centres d’accueil de Wood Buffalo"],
      alt: [
        "A lobby travel cabinet with trail snacks beside a bench.",
        "Armoire d’articles de voyage et de collations près d’un banc dans un hall.",
      ],
    },
  },
  {
    province: "NT", slug: "hay-river", name: "Hay River",
    places: [["c-6105016", "Hay River"]],
    town: {
      context: [
        "Hay River is home to Marine Transportation Services’ main terminal and shipyards. Freight can arrive there by rail and by road from Alberta. In a yard handling transfers, a driver’s meal break may fall on a different schedule from a crew working on the vessel.",
        "Hay River accueille le terminal principal et les chantiers navals des Services de transport maritime. Le fret peut y arriver par train ou par la route depuis l’Alberta. Dans une cour de transbordement, les pauses des chauffeurs peuvent différer de celles des équipes à bord.",
      ],
      tip: [
        "For an unattended meal station, note who shares the lunchroom, where food can be heated and when the vessel crew can come ashore. Compare a small frozen selection with fresh meals using actual break counts and the receiving times at your own gate.",
        "Pour un point de repas libre-service, indiquez qui partage la salle, où réchauffer les plats et quand l’équipage peut descendre à terre. Comparez une petite offre surgelée à des repas frais selon le nombre de pauses et les heures de réception à votre propre entrée.",
      ],
      services: ["frozen-food", "fresh-food", "coffee"],
      sourceUrl: "https://www.inf.gov.nt.ca/en/MTS",
      sourceLabel: ["Northwest Territories • Marine Transportation Services", "Territoires du Nord-Ouest • Services de transport maritime"],
      alt: [
        "A freezer vending cabinet in a freight-yard breakroom.",
        "Distributrice de produits surgelés dans la salle de pause d’une cour de fret.",
      ],
    },
  },
  {
    province: "NT", slug: "inuvik", name: "Inuvik",
    places: [["c-6101017", "Inuvik"]],
    town: {
      context: [
        "The Dempster Highway reaches Inuvik by an unpaved route that crosses the Arctic Circle. For a shop dispatching vehicles along the highway, getting small supplies into each crew’s hands before departure can matter more than serving a steady lunchroom queue.",
        "La route Dempster, non asphaltée, franchit le cercle polaire avant d’atteindre Inuvik. Dans un atelier qui envoie des véhicules sur cette route, il peut être plus utile de remettre les petites fournitures à chaque équipe avant le départ que de servir une file continue à la salle de pause.",
      ],
      tip: [
        "Estimate how many crews leave in the same half hour and which glove sizes they draw. A sign-out cabinet beside the dispatch desk can record issues by crew. Include who can authorize substitutes and how spare stock reaches the building.",
        "Estimez le nombre d’équipes qui partent dans la même demi-heure et les tailles de gants utilisées. Une armoire près de la répartition peut consigner les retraits par équipe. Précisez qui autorise les substitutions et comment le stock de réserve arrive à l’atelier.",
      ],
      services: ["industrial", "lockers"],
      sourceUrl: "https://www.inuvik.ca/discovering-inuvik/getting-here/",
      sourceLabel: ["Town of Inuvik • Getting here", "Ville d’Inuvik • Accès à la ville"],
      alt: [
        "Work gloves in an industrial dispenser at a northern dispatch shop.",
        "Gants de travail dans une distributrice industrielle d’un atelier nordique.",
      ],
    },
  },
  {
    province: "NT", slug: "norman-wells", name: "Norman Wells",
    places: [["c-6102007", "Norman Wells"]],
    town: {
      context: [
        "Norman Wells lies between the Tulita and Fort Good Hope sections of the Mackenzie Valley winter road. The territorial government publishes historical opening and closing dates for those sections. Equipment planning needs a way to accommodate a missed freight window.",
        "Norman Wells se trouve entre les tronçons de Tulita et de Fort Good Hope de la route d’hiver de la vallée du Mackenzie. Le gouvernement territorial publie les dates historiques d’ouverture et de fermeture de ces tronçons. Pour l’équipement, mieux vaut prévoir le cas où un envoi manquerait sa fenêtre de transport.",
      ],
      tip: [
        "Include your machine model, photographs of the problem and a list of spare parts already on site. Before moving a whole cabinet, ask whether a replaceable component will fit on your next shipment and who can receive it in heated storage.",
        "Joignez le modèle de l’appareil, des photos du problème et la liste des pièces déjà sur place. Avant de faire transporter une armoire entière, vérifiez si un composant de remplacement peut partir avec votre prochain envoi et qui pourra le recevoir dans un entrepôt chauffé.",
      ],
      services: ["equipment", "vending"],
      sourceUrl: "https://www.inf.gov.nt.ca/en/services/highways-ferries-and-winter-roads/winter-roads-average-openclose-dates",
      sourceLabel: ["Northwest Territories • Winter road operating dates", "Territoires du Nord-Ouest • Dates d’exploitation des routes d’hiver"],
      alt: [
        "A vending-machine spare part being checked in a freight workshop.",
        "Vérification d’une pièce de distributrice dans un atelier de fret.",
      ],
    },
  },
  {
    province: "NU", slug: "arviat", name: "Arviat",
    places: [["c-6205015", "Arviat"]],
    town: {
      context: [
        "Arviat’s recreation department takes bookings for Mark Kalluak Community Hall, King Arena and an indoor playground. Even within one community, a hall rental and a family play session call for different quantities and different serving arrangements.",
        "Le service des loisirs d’Arviat gère les réservations de la salle communautaire Mark Kalluak, de l’aréna King et d’une aire de jeux intérieure. Une location de salle et une séance de jeux en famille peuvent demander des quantités et des modes de service très différents.",
      ],
      tip: [
        "At a hall with a shared kitchen, decide which refreshments a host will provide and which visitors can purchase themselves. Include the expected attendance, who controls the pantry key and when someone can count unopened stock between bookings.",
        "Dans une salle où la cuisine est partagée, décidez quelles boissons ou collations la personne qui réserve offrira et lesquelles les visiteurs pourront acheter. Indiquez l’assistance prévue, qui détient la clé du garde-manger et quand faire l’inventaire entre deux réservations.",
      ],
      services: ["pantry", "coffee", "vending"],
      sourceUrl: "https://www.arviat.ca/hamlet-office/departments/recreation",
      sourceLabel: ["Hamlet of Arviat • Recreation facilities", "Hameau d’Arviat • Installations de loisirs"],
      alt: [
        "Tea service and a compact pantry machine in a community kitchen.",
        "Thé et petite distributrice de collations dans une cuisine communautaire.",
      ],
    },
  },
  {
    province: "NU", slug: "cambridge-bay", name: "Cambridge Bay",
    places: [["c-6208073", "Cambridge Bay"]],
    town: {
      context: [
        "Cambridge Bay’s Canadian High Arctic Research Station supports field operations involving boats, snowmobiles and other vehicles. At a fieldwork base, small items issued for a day trip may need to be counted back in when a team returns.",
        "La Station canadienne de recherche dans l’Extrême-Arctique, à Cambridge Bay, appuie des sorties sur le terrain en bateau, en motoneige et avec d’autres véhicules. À une base de terrain, il est utile de vérifier au retour le petit matériel confié à chaque équipe.",
      ],
      tip: [
        "For a shared equipment locker, distinguish items that come back from consumables that travel with the crew. Include the dimensions of the longest item, the person who can release a late pickup and the check-in procedure after a trip is postponed.",
        "Pour des casiers de matériel partagé, distinguez les articles à rendre des fournitures que l’équipe emporte. Précisez les dimensions de l’objet le plus long, la personne qui peut autoriser un retrait tardif et la marche à suivre si une sortie est reportée.",
      ],
      services: ["lockers", "industrial"],
      sourceUrl: "https://www.canada.ca/en/polar-knowledge/charsusingcampus.html",
      sourceLabel: ["Polar Knowledge Canada • Using the research station", "Savoir polaire Canada • Utiliser la station de recherche"],
      alt: [
        "Equipment lockers and packed field gear in a staging room.",
        "Casiers de matériel et sacs de terrain dans un local de préparation.",
      ],
    },
  },
  {
    province: "NU", slug: "pangnirtung", name: "Pangnirtung",
    places: [["c-6204009", "Pangnirtung"]],
    town: {
      context: [
        "Pangnirtung provides southern access to Auyuittuq National Park along Pangnirtung Fiord. Parks Canada notes that local operators use boats or snowmobiles according to the season. The last opportunity to pick up a snack can come well before a group reaches the park.",
        "Pangnirtung donne accès au sud du parc national Auyuittuq par le fjord de Pangnirtung. Selon Parcs Canada, les exploitants locaux empruntent le bateau ou la motoneige selon la saison. La dernière occasion de se procurer une collation peut donc se présenter bien avant l’entrée dans le parc.",
      ],
      tip: [
        "For an outfitting room, tell us the usual group size, where pre-departure briefings take place and how long groups may wait for travel conditions. Choose compact, shelf-stable items that can remain in stock through a postponed departure.",
        "Pour un local de préparation, précisez la taille habituelle des groupes, l’emplacement des séances avant départ et la durée possible de l’attente. Privilégiez des produits compacts et de longue conservation qui peuvent rester en stock lorsqu’un départ est reporté.",
      ],
      services: ["assortments", "vending", "seasonal"],
      sourceUrl: "https://www.parcs.canada.ca/pn-np/nu/auyuittuq/visit/directions",
      sourceLabel: ["Parks Canada • Access to Auyuittuq", "Parcs Canada • Accès au parc Auyuittuq"],
      alt: [
        "A snack cabinet beside outdoor gear with an Arctic fjord in view.",
        "Armoire à collations près de matériel de plein air, avec vue sur un fjord arctique.",
      ],
    },
  },
  {
    province: "NU", slug: "rankin-inlet", name: "Rankin Inlet",
    places: [["c-6205017", "Rankin Inlet"]],
    town: {
      context: [
        "Rankin Inlet’s recreation calendar lists minor hockey tournaments and a senior men’s tournament. For a rink or tournament host, one changeover can bring two teams, families and volunteers to the lobby at the same time.",
        "Le calendrier des loisirs de Rankin Inlet comprend des tournois de hockey mineur et un tournoi masculin senior. À l’aréna, un seul changement de match peut amener deux équipes, des familles et des bénévoles dans le hall en même temps.",
      ],
      tip: [
        "Send the game blocks and the longest break before the next faceoff. Put fast-moving drinks within easy reach and reserve a window to restock when the ice is in use. If a concession is open, identify which categories you want the vending machine to carry.",
        "Fournissez les blocs de matchs et la plus longue pause avant la prochaine mise au jeu. Gardez les boissons les plus demandées à portée de main et prévoyez le remplissage pendant le jeu. Si une cantine est ouverte, précisez les catégories à confier à la distributrice.",
      ],
      services: ["drinks", "vending", "events"],
      sourceUrl: "https://rankininlet.ca/events/",
      sourceLabel: ["Hamlet of Rankin Inlet • Recreation events", "Hameau de Rankin Inlet • Calendrier des loisirs"],
      alt: [
        "A snack and drinks machine near the benches in a rink lobby.",
        "Distributrice de collations et de boissons près des bancs dans un hall d’aréna.",
      ],
    },
  },
  {
    province: "ON", slug: "kenora", name: "Kenora",
    places: [["c-3560010", "Kenora"]],
    town: {
      context: [
        "Kenora’s public launches and docks give boaters access to both Lake of the Woods and the Winnipeg River. At a marina, the most useful place for cold drinks may be on the walking route between the parking area and the dock, especially while crews are carrying gear.",
        "Les quais et rampes de mise à l’eau de Kenora donnent accès au lac des Bois et à la rivière Winnipeg. Dans une marina, une distributrice de boissons peut être particulièrement utile sur le trajet à pied entre le stationnement et le quai, surtout quand les plaisanciers transportent leur matériel.",
      ],
      tip: [
        "For a summer installation, mark the covered power outlet and the route a delivery cart can use while trailers are unloading. Tell us how many slips are occupied on a busy launch morning and when you close the building for the season.",
        "Pour une installation estivale, indiquez l’emplacement de la prise à l’abri et le passage qu’un chariot peut emprunter pendant la mise à l’eau. Précisez le nombre de places à quai occupées un matin achalandé et la date de fermeture saisonnière du bâtiment.",
      ],
      services: ["drinks", "water", "seasonal"],
      sourceUrl: "https://www.kenora.ca/visit-and-play/boating/public-docking/",
      sourceLabel: ["City of Kenora • Public docking", "Ville de Kenora • Quais publics"],
      alt: [
        "A drinks machine beside a window overlooking a marina.",
        "Distributrice de boissons près d’une fenêtre donnant sur une marina.",
      ],
    },
  },
  {
    province: "ON", slug: "parry-sound", name: "Parry Sound",
    places: [["c-3549032", "Parry Sound"]],
    town: {
      context: [
        "Parry Sound’s Shoppers Dock on McIsaac Way offers short-term mooring near the Seguin River Parkette. For a waterfront business, customers stepping ashore briefly have different needs from staff staying on site all day.",
        "À Parry Sound, le quai de courte durée Shoppers Dock, sur McIsaac Way, se trouve près du petit parc de la rivière Seguin. Pour un commerce riverain, les besoins des plaisanciers de passage diffèrent de ceux du personnel qui reste sur place toute la journée.",
      ],
      tip: [
        "Consider a compact selection of bottled drinks and snacks near your entrance. Mark a refill slot before your first group embarks and show us the door width and threshold height so the cart can reach the cabinet without crossing a boarding line.",
        "Envisagez un assortiment restreint de boissons embouteillées et de collations près de l’entrée. Prévoyez un remplissage avant le premier embarquement et indiquez la largeur de la porte et la hauteur du seuil pour que le chariot puisse passer sans traverser la file.",
      ],
      services: ["drinks", "vending"],
      sourceUrl: "https://www.parrysound.ca/explore-play/boat-launches-marinas/",
      sourceLabel: ["Town of Parry Sound • Boat launches and marinas", "Ville de Parry Sound • Rampes de mise à l’eau et marinas"],
      alt: [
        "A snack machine stocked beside a dockside window.",
        "Distributrice de collations près d’une fenêtre donnant sur un quai.",
      ],
    },
  },
  {
    province: "ON", slug: "smiths-falls", name: "Smiths Falls",
    places: [["c-3509004", "Smiths Falls"]],
    town: {
      context: [
        "The Rideau Canal’s Smiths Falls Combined lock is a popular overnight mooring in the centre of town. A nearby lodging or boating business can plan for two shopping windows, when visitors first tie up and when they leave the next morning.",
        "L’écluse combinée de Smiths Falls, sur le canal Rideau, accueille de nombreux plaisanciers pour la nuit en plein centre-ville. Un hébergement ou un commerce nautique voisin peut prévoir deux périodes d’achat, à l’arrivée des embarcations et avant leur départ le lendemain.",
      ],
      tip: [
        "Tell us which door overnight guests can use after reception closes. A small cabinet beyond that door could offer sealed snacks, sunscreen and travel-size toiletries. Include your opening date on the canal and the months you need off-season service.",
        "Indiquez quelle entrée reste accessible après la fermeture de la réception. Une petite armoire à cet endroit pourrait offrir des collations emballées, de la crème solaire et des articles de toilette en format voyage. Précisez votre date d’ouverture et vos besoins hors saison.",
      ],
      services: ["essentials", "vending", "seasonal"],
      sourceUrl: "https://www.parcs.canada.ca/lhn-nhs/on/rideau/visit/posteeclusage-lockstation/ecluse-lock-smiths-falls-combined-combine",
      sourceLabel: ["Parks Canada • Smiths Falls Combined Lock", "Parcs Canada • Écluse combinée de Smiths Falls"],
      alt: [
        "A travel essentials machine overlooking a canal.",
        "Distributrice d’articles de voyage devant un canal.",
      ],
    },
  },
  {
    province: "ON", slug: "stratford", name: "Stratford",
    places: [["c-3531011", "Stratford"]],
    town: {
      context: [
        "Ontario’s Stratford Festival uses four main theatres. For a venue or guesthouse nearby, the rush before a matinee has a different shape from the crew break after an evening show. Count those two groups separately when you plan coffee and snacks.",
        "Le Festival de Stratford se déroule dans quatre théâtres principaux. Pour une salle ou une auberge des environs, l’affluence avant une matinée diffère de celle de l’équipe technique après une représentation du soir. Comptez ces deux groupes séparément pour prévoir le café et les collations.",
      ],
      tip: [
        "Send a sample performance week with curtain times, intermission length and the hours the front doors stay open. A backstage coffee station can serve a late crew even after the public snack counter closes.",
        "Fournissez l’horaire d’une semaine type, la durée des entractes et l’heure de fermeture des portes. Une station de café en coulisses peut servir l’équipe du soir après la fermeture du comptoir public.",
      ],
      services: ["coffee", "vending", "events"],
      sourceUrl: "https://www.destinationontario.com/en-ca/attractions/stratford-festival",
      sourceLabel: ["Destination Ontario • Stratford Festival", "Destination Ontario • Festival de Stratford"],
      alt: [
        "Coffee and packaged snacks beside a backstage curtain.",
        "Café et collations emballées près d’un rideau de scène.",
      ],
    },
  },
  {
    province: "PE", slug: "kensington", name: "Kensington",
    places: [["c-1103014", "Kensington"]],
    town: {
      context: [
        "The Confederation Trail follows the former railway through the heart of Kensington and links the town to neighbouring communities. A cyclist stopping for a repair may have only a handlebar bag for the next leg.",
        "Le Sentier de la Confédération emprunte l’ancienne emprise ferroviaire au cœur de Kensington et relie la ville aux collectivités voisines. Un cycliste qui s’arrête pour une réparation peut n’avoir qu’une sacoche de guidon pour la suite du trajet.",
      ],
      tip: [
        "For a cycle shop, try slim refill bottles and snacks that fit a jersey pocket. Mark the space between the repair queue and the dispenser so a touring bike with full panniers can turn without blocking the door.",
        "Dans une boutique de vélos, privilégiez des bouteilles étroites et des collations qui tiennent dans la poche d’un maillot. Mesurez le passage entre la file de l’atelier et la distributrice pour qu’un vélo chargé puisse tourner sans bloquer la porte.",
      ],
      services: ["drinks", "assortments", "seasonal"],
      sourceUrl: "https://kensington.ca/parks-and-playgrounds/",
      sourceLabel: ["Town of Kensington on the Confederation Trail", "Ville de Kensington sur le Sentier de la Confédération"],
      alt: [
        "A bicycle and a compact snack-and-drink vending machine inside a trail-side repair shop.",
        "Vélo et distributrice compacte de collations et de boissons dans un atelier en bordure du sentier.",
      ],
    },
  },
  {
    province: "PE", slug: "north-rustico", name: "North Rustico",
    places: [["c-1102046", "North Rustico"]],
    town: {
      context: [
        "At North Rustico Beach, the Gulf Shore Way West passes beside the beach and the harbour lies nearby. A local rental shop can serve visitors arriving by bicycle as well as those stepping off the sand.",
        "À la plage de North Rustico, le sentier polyvalent longe la côte près du port. Une boutique de location peut donc recevoir aussi bien des cyclistes que des baigneurs qui reviennent de la plage.",
      ],
      tip: [
        "For a beach outfitter, test small sunscreen tubes and dry pouches in a cabinet inside the entrance. Measure the available doorway clearance on a busy day and keep footwear covered in sand away from the payment reader.",
        "Pour une boutique d’équipement de plage, essayez de petits tubes de crème solaire et des pochettes étanches dans une armoire à l’intérieur de l’entrée. Mesurez le dégagement un jour d’affluence et placez le lecteur de paiement à l’abri des projections de sable.",
      ],
      services: ["essentials", "seasonal", "assortments"],
      sourceUrl: "https://parks.canada.ca/pn-np/pe/pei-ipe/activ/natation-swim/rustico",
      sourceLabel: ["Parks Canada on North Rustico Beach", "Parcs Canada sur la plage de North Rustico"],
      alt: [
        "Travel essentials in a vending cabinet near beach towels and an open shop doorway.",
        "Articles de dépannage dans une distributrice près de serviettes de plage et de la porte ouverte d’une boutique.",
      ],
    },
  },
  {
    province: "PE", slug: "souris", name: "Souris",
    places: [["c-1101036", "Souris"]],
    town: {
      context: [
        "Souris is the Prince Edward Island departure point for the ferry to Cap-aux-Meules in the Îles de la Madeleine. At an inn, several guests may need to settle up and collect breakfast before the same sailing.",
        "À l’Île-du-Prince-Édouard, Souris est le point de départ du traversier pour Cap-aux-Meules, aux Îles-de-la-Madeleine. Dans une auberge, plusieurs clients peuvent vouloir régler leur séjour et récupérer leur déjeuner avant la même traversée.",
      ],
      tip: [
        "Give prepaid breakfast bags their own labelled shelf in a pickup fridge. Tell us how guests collect them before reception opens and what happens to an order when a sailing is rescheduled.",
        "Réservez dans le frigo une tablette identifiée aux sacs-déjeuners prépayés. Précisez comment les clients les récupèrent avant l’ouverture de la réception et ce que devient une commande si l’heure de traversée change.",
      ],
      services: ["smart-fridges", "fresh-food", "lockers"],
      sourceUrl: "https://www.traversierctma.ca/en/before-departure/getting-to-the-port",
      sourceLabel: ["CTMA ferry terminals", "Terminaux de la CTMA"],
      alt: [
        "Wrapped breakfast parcels in a pickup fridge beside a traveller’s bag at a seaside inn.",
        "Déjeuners emballés dans un frigo de collecte à côté d’un sac de voyage dans une auberge du littoral.",
      ],
    },
  },
  {
    province: "PE", slug: "summerside", name: "Summerside",
    places: [["c-1103025", "Summerside"]],
    town: {
      context: [
        "Summerside’s Credit Union Place combines swimming facilities and ice surfaces. At a sporting venue, families leaving a swim lesson and players arriving for ice time can converge on the same concourse.",
        "À Summerside, le complexe Credit Union Place regroupe des piscines et des patinoires. Dans un centre sportif, les familles qui sortent de la piscine peuvent croiser les joueurs qui arrivent pour leur séance sur glace.",
      ],
      tip: [
        "Use the busiest overlap between swim lessons and rink bookings to estimate cold-drink capacity. Put payment and collection on the dry side of the changing rooms, leaving enough space for hockey bags and strollers to pass.",
        "Estimez la capacité en boissons froides à partir de la période où cours de natation et réservations de glace se chevauchent le plus. Prévoyez le paiement et le retrait du côté sec des vestiaires, avec un passage pour les sacs de hockey et les poussettes.",
      ],
      services: ["drinks", "water", "vending"],
      sourceUrl: "https://www.creditunionplace.ca/recreation",
      sourceLabel: ["Credit Union Place recreation facilities", "Installations récréatives de Credit Union Place"],
      alt: [
        "A beverage machine and folded towels in the dry concourse beside an indoor pool.",
        "Distributrice de boissons et serviettes pliées dans le couloir sec près d’une piscine intérieure.",
      ],
    },
  },
  {
    province: "QC", slug: "amos", name: "Amos",
    places: [["c-2488057", "Amos"]],
    town: {
      context: [
        "The City of Amos identifies forest-product processing and specialized forestry and mining contractors as parts of the local economy. For an Abitibi workshop, the equipment issued at the start of a job may be a better starting point for vending than the number of desks in the office.",
        "La Ville d’Amos compte la transformation du bois ainsi que la sous-traitance forestière et minière parmi ses activités économiques. Pour un atelier abitibien, le matériel remis au début d’un chantier donne souvent une meilleure idée des besoins en distributrice que le nombre de postes de bureau.",
      ],
      tip: [
        "List the sizes and approved models of eye and hearing protection your crews use. Specify which items need an employee sign-out and which can be freely taken, then identify a dry indoor location before equipment is carried out to the yard.",
        "Dressez la liste des tailles et modèles de protecteurs oculaires et auditifs approuvés pour vos équipes. Distinguez les articles à consigner au nom de l’employé de ceux en libre accès, puis repérez un emplacement au sec avant la sortie vers la cour.",
      ],
      services: ["industrial", "lockers", "equipment"],
      sourceUrl: "https://amos.quebec/decouvrir-amos/affaires-et-economie/portrait-economique",
      sourceLabel: ["City of Amos • Economic profile", "Ville d’Amos • Portrait économique"],
      alt: [
        "Eye and hearing protection displayed in an industrial vending cabinet.",
        "Protecteurs oculaires et auditifs dans une distributrice de fournitures industrielles.",
      ],
    },
  },
  {
    province: "QC", slug: "baie-comeau", name: "Baie-Comeau",
    places: [["c-2496020", "Baie-Comeau"]],
    town: {
      context: [
        "At Baie-Comeau’s marine terminal, the stevedore handles cargo for mining and manufacturing and has access to storage by truck and rail. A nearby freight business may have drivers who stop briefly as well as crews who spend a whole shift in the yard.",
        "Au terminal maritime de Baie-Comeau, le manutentionnaire reçoit des marchandises destinées aux industries minière et manufacturière et dispose d’un entreposage accessible par camion et par train. Une entreprise de fret peut y accueillir à la fois des chauffeurs de passage et des équipes présentes tout le quart.",
      ],
      tip: [
        "For a dispatch breakroom, give us the window between the first driver arrival and the next crew change. Indicate whether visiting drivers can reach the coffee machine without a site badge and where a supplier can deliver outside cargo movements.",
        "Pour une salle de pause à la répartition, indiquez le délai entre l’arrivée du premier chauffeur et la relève. Précisez si les chauffeurs visiteurs peuvent prendre un café sans carte d’accès et par quelle entrée les fournisseurs peuvent passer entre les manutentions.",
      ],
      services: ["coffee", "vending", "fresh-food"],
      sourceUrl: "https://qsl.com/fr/our-network/baie-comeau/",
      sourceLabel: ["QSL • Baie-Comeau terminal", "QSL • Terminal de Baie-Comeau"],
      alt: [
        "A coffee station and chilled drinks in a freight-yard breakroom.",
        "Station de café et boissons réfrigérées dans la salle de pause d’une cour de fret.",
      ],
    },
  },
  {
    province: "QC", slug: "gaspe", name: "Gaspé",
    places: [["c-2403005", "Gaspé"]],
    town: {
      context: [
        "At Forillon near Gaspé, the Le Portage trail crosses the park from the L’Anse-au-Griffon side to the southern sector. A Gaspé outfitter can use customers’ planned time on the trail to decide how much space to reserve for water and packable food.",
        "Au parc Forillon, près de Gaspé, le sentier Le Portage traverse le parc entre le secteur de L’Anse-au-Griffon et le secteur sud. Pour un commerce de plein air à Gaspé, la durée prévue des sorties aide à déterminer la place à réserver à l’eau et aux aliments à glisser dans un sac.",
      ],
      tip: [
        "If your shop opens before local breakfast counters, estimate the number of early departures and ask about a small chilled selection. For days between outings, a shelf-stable assortment cuts the number of fresh items you need to rotate.",
        "Si votre boutique ouvre avant les comptoirs de déjeuner, estimez le nombre de départs matinaux pour dimensionner un petit assortiment réfrigéré. Entre les sorties, les produits qui se gardent à température ambiante réduisent le nombre de denrées fraîches à écouler.",
      ],
      services: ["fresh-food", "water", "assortments"],
      sourceUrl: "https://www.parcs.canada.ca/pn-np/qc/forillon/activ/randonnee-hiking",
      sourceLabel: ["Parks Canada • Hiking in Forillon", "Parcs Canada • Randonnée au parc Forillon"],
      alt: [
        "Breakfast and drinks in a glass-front machine beside hiking gear.",
        "Déjeuners et boissons dans une distributrice vitrée près de matériel de randonnée.",
      ],
    },
  },
  {
    province: "QC", slug: "perce", name: "Percé",
    places: [["c-2402005", "Percé"]],
    town: {
      context: [
        "Visitors leave Percé by boat for Île Bonaventure. The local tourism office encourages an early departure with a picnic and plenty of water. For an excursion counter, the morning boarding window is a practical starting point for sizing a vending selection.",
        "Au départ de Percé, les visiteurs gagnent l’île Bonaventure en bateau. L’office de tourisme suggère de partir tôt, avec un pique-nique et suffisamment d’eau. Pour un comptoir d’excursions, l’embarquement du matin donne un premier repère pour dimensionner l’offre en distributrice.",
      ],
      tip: [
        "Share how many passengers your earliest departures can carry and what happens to bookings in rough weather. Offer picnic items only in quantities you can rotate after a cancellation, and leave room in the cabinet for water that will keep until the next sailing.",
        "Précisez la capacité de vos premiers départs et le sort des réservations par mauvais temps. Limitez les aliments de pique-nique aux quantités que vous pourrez écouler après une annulation et réservez de la place à l’eau qui se conservera jusqu’à la prochaine traversée.",
      ],
      services: ["drinks", "fresh-food", "seasonal"],
      sourceUrl: "https://perce.info/infos-utiles/faq/",
      sourceLabel: ["Tourisme Percé • Visitor questions", "Tourisme Percé • Foire aux questions"],
      alt: [
        "A seaside excursion counter with a drinks and snack machine.",
        "Comptoir d’excursions en bord de mer avec une distributrice de boissons et de collations.",
      ],
    },
  },
  {
    province: "SK", slug: "humboldt", name: "Humboldt",
    places: [["c-4715008", "Humboldt"]],
    town: {
      context: [
        "Humboldt’s municipal Uniplex brings the Elgar Petersen Arena, an aquatic centre and a curling rink under one roof. That mix illustrates why a single headcount can hide demand when lessons and ice bookings end at the same time.",
        "À Humboldt, l’Uniplex municipal regroupe l’aréna Elgar Petersen, un centre aquatique et des pistes de curling. Dans un complexe de ce type, une moyenne quotidienne peut masquer l’achalandage lorsque la baignade et les réservations de glace se terminent en même temps.",
      ],
      tip: [
        "For a sports lobby, mark the overlapping changeovers on a weekly schedule and identify a dry route from the entrance to the machine. Ask whether glass containers are permitted. That answer and the space available for a refill cart help determine beverage formats and cabinet size.",
        "Pour un hall sportif, marquez les changements de groupes simultanés sur l’horaire et repérez un passage sec entre l’entrée et la distributrice. Vérifiez si les contenants en verre sont permis. Cette règle et l’espace disponible pour le chariot aideront à choisir les formats de boissons et la taille de l’appareil.",
      ],
      services: ["drinks", "water", "assortments"],
      sourceUrl: "https://humboldt.ca/leisure-services/",
      sourceLabel: ["City of Humboldt recreation facilities", "Installations de loisirs de la Ville de Humboldt"],
      alt: [
        "A chilled-drink machine and hockey equipment in a recreation-centre lobby.",
        "Distributrice de boissons froides et équipement de hockey dans un hall sportif.",
      ],
    },
  },
  {
    province: "SK", slug: "maple-creek", name: "Maple Creek",
    places: [["c-4704048", "Maple Creek"]],
    town: {
      context: [
        "Maple Creek’s visitor guide lists places to stay in town and camping in the West Block of Cypress Hills Interprovincial Park. A campground with a locked office at night can still have guests who need a forgotten item after setup.",
        "Le guide de Maple Creek répertorie des hébergements en ville et des terrains de camping dans le secteur ouest du parc interprovincial des Collines-Cypress. Dans un camping où l’accueil ferme le soir, des campeurs peuvent encore chercher un article oublié une fois leur tente montée.",
      ],
      tip: [
        "Use your after-hours request log to choose between small batteries, toiletries and insect repellent. Measure the widest package before choosing a dispenser. Let us know whether the cabinet will be sheltered and what happens to power and stock when the campground closes for the season.",
        "Consultez les demandes reçues après la fermeture pour choisir entre les piles, les articles de toilette et le chasse-moustiques. Mesurez l’emballage le plus large avant de choisir l’appareil. Précisez si l’armoire sera abritée et ce qu’il advient de l’alimentation électrique et du stock à la fin de la saison.",
      ],
      services: ["essentials", "seasonal", "assortments"],
      sourceUrl: "https://www.maplecreek.ca/play/town-map-visitor-guide/accommodations",
      sourceLabel: ["Town of Maple Creek accommodation guide", "Guide d’hébergement de la Ville de Maple Creek"],
      alt: [
        "After-hours essentials machine by a campground office.",
        "Distributrice d’articles de dépannage près de l’accueil d’un camping.",
      ],
    },
  },
  {
    province: "SK", slug: "moose-jaw", name: "Moose Jaw",
    places: [["c-4707039", "Moose Jaw"]],
    town: {
      context: [
        "The Moose Jaw Curling Centre has eight sheets of ice. A draw can bring several teams off the ice together, a useful distinction for anyone planning refreshments at a curling event or a viewing lounge elsewhere in town.",
        "Le centre de curling de Moose Jaw compte huit pistes. Plusieurs équipes peuvent donc quitter la glace à quelques minutes d’intervalle, un facteur à prendre en compte pour les boissons lors d’un tournoi ou dans un salon de spectateurs ailleurs en ville.",
      ],
      tip: [
        "Count teams finishing each draw and ask the concession which products it already carries. An after-hours machine might cover bottled drinks once counter service ends. Place it where curlers in clean footwear and spectators can both reach it without crossing a playing surface.",
        "Comptez les équipes qui terminent chaque séance et vérifiez ce que propose déjà le comptoir. Une distributrice peut prendre le relais pour les boissons embouteillées après la fermeture. Choisissez un emplacement accessible aux spectateurs et aux curleurs en chaussures propres sans traverser la surface de jeu.",
      ],
      services: ["drinks", "events", "vending"],
      sourceUrl: "https://www.templegardenscentre.ca/curling-centre",
      sourceLabel: ["Moose Jaw Curling Centre facilities", "Installations du centre de curling de Moose Jaw"],
      alt: [
        "Drink machine in a viewing lounge overlooking curling ice.",
        "Distributrice de boissons dans un salon donnant sur les pistes de curling.",
      ],
    },
  },
  {
    province: "SK", slug: "weyburn", name: "Weyburn",
    places: [["c-4702047", "Weyburn"]],
    town: {
      context: [
        "Weyburn is a grain-handling centre, and the city identifies agricultural services and shipping among its economic activities. At a receiving yard, employees who stay on site and drivers who stop briefly may need breakfast at the same hour but have very different access to the building.",
        "Weyburn est un centre de manutention du grain. La Ville compte les services agricoles et l’expédition parmi ses activités économiques. Dans une cour de réception, les équipes sur place et les chauffeurs de passage peuvent vouloir déjeuner à la même heure sans avoir accès aux mêmes locaux.",
      ],
      tip: [
        "If drivers may use your coffee station, identify a public-side entrance and give the average time a truck waits there. For a staff-only room, base breakfast quantities on the shift roster instead. Share harvest receiving hours so a proposal can distinguish peak-season stock from winter stock.",
        "Si les chauffeurs peuvent prendre un café sur place, indiquez l’entrée qu’ils peuvent utiliser et leur temps d’attente moyen. Pour une salle réservée au personnel, fondez plutôt les quantités sur les effectifs de chaque quart. Précisez les heures de réception pendant la récolte afin d’adapter le stock en haute saison et en hiver.",
      ],
      services: ["coffee", "fresh-food", "seasonal"],
      sourceUrl: "https://weyburn.ca/visitor-information/",
      sourceLabel: ["City of Weyburn community profile", "Portrait de Weyburn par la Ville"],
      alt: [
        "Coffee and packaged breakfast at a prairie grain-receiving office.",
        "Café et déjeuners emballés au bureau d’un centre de réception du grain.",
      ],
    },
  },
  {
    province: "YT", slug: "carmacks", name: "Carmacks",
    places: [["c-6001012", "Carmacks"]],
    town: {
      context: [
        "Carmacks is a riverfront stop on the Klondike Highway. The village’s visitor centre on River Drive runs on a warm-season schedule. A small reception serving river users and road travellers may need to change both product quantities and opening hours as the season winds down.",
        "Carmacks se trouve au bord de la rivière, sur la route du Klondike. Le centre d’accueil du village, sur River Drive, fonctionne selon un horaire estival. Une petite réception qui reçoit à la fois les visiteurs par la rivière et par la route peut devoir ajuster son assortiment et ses heures en fin de saison.",
      ],
      tip: [
        "For a seasonal reception, give us your last staffed day and the storage space available after closing. Stock compact snack portions that visitors can carry on the water, and agree in advance who will empty and secure the unit before winter.",
        "Pour une réception saisonnière, précisez le dernier jour de présence du personnel et l’espace de rangement disponible ensuite. Privilégiez les portions compactes faciles à emporter sur l’eau et convenez de la personne qui videra et sécurisera l’appareil avant l’hiver.",
      ],
      services: ["vending", "seasonal", "equipment"],
      sourceUrl: "https://carmacks.ca/vic",
      sourceLabel: ["Village of Carmacks • Visitor Information Centre", "Village de Carmacks • Centre d’information touristique"],
      alt: [
        "A snack dispenser and paddling gear at a riverside reception.",
        "Distributrice de collations et matériel de canot à un accueil riverain.",
      ],
    },
  },
  {
    province: "YT", slug: "dawson-city", name: "Dawson City",
    places: [["c-6001029", "Dawson"]],
    town: {
      context: [
        "The Klondike and Yukon rivers draw paddlers to Dawson City. At a lodge that receives river travellers, guests may need a snack on arrival and a separate supply for an early start the next day, even when reception is closed.",
        "Les rivières Klondike et Yukon attirent les pagayeurs à Dawson. Dans un hébergement qui les reçoit, les voyageurs peuvent vouloir une collation à l’arrivée, puis des provisions pour le départ matinal, même si la réception est fermée.",
      ],
      tip: [
        "Sketch the route between your gear-storage area and guest entrance. If both remain accessible overnight, a secure snack cabinet on that route can serve late arrivals. Provide separate headcounts for guided groups and individual guests when planning summer stock.",
        "Tracez le trajet entre le rangement du matériel et l’entrée des clients. Si ces espaces restent accessibles la nuit, une armoire à collations sécurisée peut servir les arrivées tardives. Pour le stock d’été, comptez séparément les groupes guidés et les voyageurs individuels.",
      ],
      services: ["vending", "assortments", "seasonal"],
      sourceUrl: "https://dawsoncity.ca/klondike-waterways/",
      sourceLabel: ["Klondike Visitors Association • Local waterways", "Klondike Visitors Association • Cours d’eau du Klondike"],
      alt: [
        "A compact refreshment cabinet in a timber-lined lodge.",
        "Petite armoire de rafraîchissements dans un hébergement aux murs de bois.",
      ],
    },
  },
  {
    province: "YT", slug: "haines-junction", name: "Haines Junction",
    places: [["c-6001018", "Haines Junction"]],
    town: {
      context: [
        "Haines Junction is a base for exploring Kluane. From town, the Haines Highway and Alaska Highway lead in different directions along the park’s eastern edge. Groups may leave the same outfitter for very different kinds of days outdoors.",
        "Haines Junction sert de point de départ pour explorer Kluane. Depuis le village, la route de Haines et la route de l’Alaska longent la bordure est du parc dans des directions différentes. Deux groupes partant du même commerce peuvent donc prévoir des journées très différentes.",
      ],
      tip: [
        "For a trail-preparation room, tell us how many people typically fill bottles at once and whether you have a water line with drainage. Set aside a separate spot for wrapped snacks so a queue at the refill station leaves access to the food.",
        "Pour un local de préparation, indiquez combien de personnes remplissent leurs gourdes en même temps et si vous disposez d’une arrivée d’eau avec évacuation. Prévoyez un emplacement distinct pour les collations emballées afin que la file au point d’eau en laisse l’accès libre.",
      ],
      services: ["water", "assortments", "seasonal"],
      sourceUrl: "https://www.parcs.canada.ca/pn-np/yt/kluane/visit",
      sourceLabel: ["Parks Canada • Planning a visit to Kluane", "Parcs Canada • Planifier une visite à Kluane"],
      alt: [
        "Water refill station and snacks in a hiking outfitter’s room.",
        "Point de remplissage de gourdes et collations dans un local de plein air.",
      ],
    },
  },
  {
    province: "YT", slug: "watson-lake", name: "Watson Lake",
    places: [["c-6001003", "Watson Lake"]],
    town: {
      context: [
        "Watson Lake’s Sign Post Forest grew from a sign erected during construction of the Alaska Highway. For businesses welcoming highway travellers, the sharpest demand can come from a vehicle unloading several passengers at once.",
        "À Watson Lake, la forêt de panneaux indicateurs est née d’un panneau posé à l’époque de la construction de la route de l’Alaska. Pour les commerces qui accueillent les voyageurs, la pointe peut survenir dès qu’un véhicule dépose plusieurs passagers.",
      ],
      tip: [
        "If your roadside lounge serves both freight drivers and families, list the hours each group can enter. Reserve quick-grab spaces for water and shelf-stable food, and use a separate compartment for travel essentials so they stay easy to find during a short stop.",
        "Si votre halte accueille des camionneurs et des familles, indiquez les heures d’accès de chaque groupe. Gardez l’eau et les aliments de longue conservation à portée de main et réservez un compartiment distinct aux articles de voyage pour qu’on les trouve pendant un bref arrêt.",
      ],
      services: ["essentials", "drinks", "vending"],
      sourceUrl: "https://register.yukonhistoricplaces.ca/Place/4029",
      sourceLabel: ["Yukon Register of Historic Places • Sign Post Forest", "Répertoire des lieux patrimoniaux du Yukon • Forêt de panneaux indicateurs"],
      alt: [
        "A roadside lounge with a glass-front travel supplies machine.",
        "Halte routière avec distributrice vitrée d’articles de voyage.",
      ],
    },
  },
];
