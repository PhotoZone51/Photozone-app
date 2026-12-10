/* Kyrgyzstan map — 200+ spots, city + food filters, account */
const STORAGE_KEY = "kg_map_user_v2";

const CITIES = {"bishkek": "Bishkek", "alaarcha": "Ala-Archa", "cholpon": "Cholpon-Ata", "karakol": "Karakol", "bokonbaevo": "Bokonbaevo", "kochkor": "Kochkor", "naryn": "Naryn", "osh": "Osh", "uzgen": "Uzgen", "jalalabad": "Jalal-Abad", "arslanbob": "Arslanbob", "talas": "Talas", "tokmok": "Tokmok", "balykchy": "Balykchy", "songkul": "Song-Kul", "alay": "Alay / Sary-Mogol", "sarychelek": "Sary-Chelek", "toktogul": "Toktogul", "kerben": "Kerben", "batken": "Batken"};
const CITIES_RU = {"bishkek": "Бишкек", "alaarcha": "Ала-Арча", "cholpon": "Чолпон-Ата", "karakol": "Каракол", "bokonbaevo": "Боконбаево", "kochkor": "Кочкор", "naryn": "Нарын", "osh": "Ош", "uzgen": "Узген", "jalalabad": "Джалал-Абад", "arslanbob": "Арсланбоб", "talas": "Талас", "tokmok": "Токмок", "balykchy": "Балыкчы", "songkul": "Сон-Куль", "alay": "Алай / Сары-Могол", "sarychelek": "Сары-Челек", "toktogul": "Токтогул", "kerben": "Кербен", "batken": "Баткен"};

const i18n = {
  en: {
    title: "📸 Kyrgyzstan",
    subtitle: "200+ places · Cities · Food · Photo · Peaks",
    legend: "<strong>Mobile ★</strong> 1=hard · 5=easy · City tab hides other towns · Food subtypes · 👤 favourites",
    filters: { all: "All", city: "City type", photo: "Photo", nature: "Nature", alpine: "Alpine", food: "Food" },
    cityFilter: "Towns",
    cityAll: "All towns",
    foodSubs: { all: "All food", traditional: "Traditional", shawarma: "Shawarma", pizza: "Pizza", rolls: "Rolls / sushi", cafe: "Cafe", dessert: "Dessert", market: "Market" },
    mobileLabel: "mobile",
    badge: { city: "city", nature: "nature", photo: "photo", alpine: "alpine", food: "food" },
    accTitle: "Your account",
    accIntro: "Favourites & interests stay on this device only.",
    accName: "Your name",
    accInt: "Interests",
    accSave: "Save profile",
    accHello: "Hi, {name}!",
    accMeta: "{n} favourites",
    accFav: "★ Favourites",
    accRec: "✨ For you",
    accReset: "Reset",
    accBar: "Hi",
    empty: "Nothing in this filter.",
    recEmpty: "Add interests or favourites for tips.",
    spots: {
  1: { name: "Ala-Too Square", desc: "Main square: Manas, flag, museum. Mountain backdrop on clear days.", tip: "Golden hour or flag ceremony." },
  2: { name: "Oak Park", desc: "Park with sculptures and soft light for portraits.", tip: "Morning or late afternoon." },
  3: { name: "Victory Square", desc: "Yurt monument and eternal flame.", tip: "Evening lights." },
  4: { name: "Panfilov Park", desc: "Park and Ferris wheel with city views.", tip: "Sunset on the wheel." },
  5: { name: "Osh Bazaar Bishkek", desc: "Main market: colour, spices, street life.", tip: "Go early; ask before portraits." },
  6: { name: "South hills viewpoint", desc: "Full city + Ala-Too panorama.", tip: "Sunrise/sunset. 5★ mobile." },
  7: { name: "Central Mosque", desc: "Large modern mosque, strong architecture.", tip: "Modest dress; exterior photos." },
  8: { name: "Historical Museum", desc: "Main national history museum on the square.", tip: "Combine with Ala-Too Square." },
  9: { name: "Frunze Museum", desc: "Small Soviet house-museum.", tip: "Quick visit; dim inside." },
  10: { name: "Philharmonic", desc: "Monumental hall and fountains.", tip: "Evening lights." },
  11: { name: "Atatürk Park", desc: "Large park with lake and mountain views.", tip: "Golden-hour walks." },
  12: { name: "Chunkurchak", desc: "Mountain viewpoints ~40–50 min from city.", tip: "Clear days for sharp layers." },
  13: { name: "Cafe Faiza", desc: "Legendary lagman, plov, manty. Huge portions.", tip: "Lunch rush; cash often." },
  14: { name: "Navat Bishkek", desc: "Traditional chain: beshbarmak, plov, ethno décor.", tip: "Good for groups." },
  15: { name: "Supara Ethno", desc: "Yurts, national cuisine, show outside centre.", tip: "Book evenings." },
  16: { name: "SIERRA Coffee", desc: "Coffee, breakfast, several locations.", tip: "Laptop-friendly stop." },
  17: { name: "Frunze Restaurant", desc: "Modern Kyrgyz fine dining.", tip: "Reserve dinner." },
  18: { name: "Arzu Cafe", desc: "Modern cafe, Kyrgyz + international.", tip: "Daytime friendly." },
  19: { name: "Chicken Star", desc: "Korean-style casual on Erkindik.", tip: "Break from lagman." },
  20: { name: "Kulikovsky", desc: "Cakes and desserts chain.", tip: "Sweet break." },
  21: { name: "InLavash / shawarma", desc: "Fast lavash and shawarma, often late.", tip: "After evening walks." },
  22: { name: "Pizza centre Bishkek", desc: "Pizzerias for a familiar dinner.", tip: "Group-friendly." },
  23: { name: "Rolls & sushi Bishkek", desc: "Popular sushi/rolls cafes.", tip: "Evening option." },
  24: { name: "Osh Bazaar food stalls", desc: "Samsa, lagman, fresh bread at the market.", tip: "Morning ovens are best." },
  25: { name: "Faiza-style lagman spots", desc: "More lagman and manty near the classic area.", tip: "Busy at lunch." },
  26: { name: "Late-night shawarma strip", desc: "Budget shawarma after midnight in centre.", tip: "Quality varies." },
  27: { name: "Ala-Archa Alplager", desc: "Park base ~2100 m, trails start here.", tip: "Pay entrance; easy from Bishkek." },
  28: { name: "Ak-Sai Waterfall", desc: "Popular day-hike cascade.", tip: "Phone-friendly daylight." },
  29: { name: "Broken Heart Rock", desc: "Iconic split rock on Ak-Sai trail.", tip: "Side light best." },
  30: { name: "River trail", desc: "Easy riverside walk, family-friendly.", tip: "Top mobile nature near city." },
  31: { name: "Racek Hut", desc: "Hut ~3370 m at glacier edge.", tip: "Base for peaks." },
  32: { name: "Korona Hut", desc: "Higher hut ~3800 m on moraine.", tip: "Glacier approach." },
  33: { name: "Peak Uchitel", desc: "~4530 m classic 1B training peak.", tip: "From Racek." },
  34: { name: "Peak Boks", desc: "~4240 m glacier + scree ~1B–2A.", tip: "Day climb." },
  35: { name: "Peak Korona", desc: "Towers to ~4860 m, routes 2A–6A.", tip: "Technical higher towers." },
  36: { name: "Peak Free Korea", desc: "~4750 m serious north face.", tip: "Experts only." },
  37: { name: "Peak Semenov", desc: "Highest ~4895 m, long routes.", tip: "Expedition style." },
  38: { name: "Adygene valley", desc: "Quieter valley and lake area.", tip: "Less crowded." },
  39: { name: "Ak-Sai glacier view", desc: "Ice amphitheatre near Racek.", tip: "Watch crevasses." },
  40: { name: "Alplager cafe", desc: "Simple meals at the park base.", tip: "Limited menu; cash." },
  41: { name: "Cholpon-Ata beach", desc: "Main north-shore beach and resorts.", tip: "Sunrise over the lake." },
  42: { name: "Petroglyphs museum", desc: "Open-air rock carvings by the lake.", tip: "Morning light on stones." },
  43: { name: "Rukh Ordo", desc: "Open-air cultural centre on the shore.", tip: "Combine with beach walk." },
  44: { name: "Grigorievka Gorge", desc: "River, spruce, meadows north shore.", tip: "Easy day trip." },
  45: { name: "Semenovka Gorge", desc: "Waterfalls and forest valley.", tip: "Combine with Grigorievka." },
  46: { name: "Bosteri shore", desc: "Resort strip east of Cholpon-Ata.", tip: "Sunset lake shots." },
  47: { name: "Lakeside lagman cafes", desc: "Simple lagman and shashlik by the water.", tip: "Busy in high season." },
  48: { name: "Resort coffee spots", desc: "Hotel and street cafes for breakfast.", tip: "Western-friendly options." },
  49: { name: "Shore shawarma", desc: "Fast food along the strip.", tip: "Late options in season." },
  50: { name: "Cholpon pizza", desc: "Resort pizzerias for families.", tip: "Tourist prices." },
  51: { name: "Local market snacks", desc: "Fresh bread, dried fruit, samsa.", tip: "Morning best." },
  52: { name: "Karakol centre", desc: "Trek hub: wooden streets, bazaar, base for east Issyk-Kul.", tip: "Walk the old centre." },
  53: { name: "Holy Trinity Cathedral", desc: "Colourful wooden Orthodox church.", tip: "Soft exterior light." },
  54: { name: "Dungan Mosque", desc: "Chinese-style wooden mosque without nails.", tip: "Detail shots; modest dress." },
  55: { name: "Przhevalsky Museum", desc: "Explorer museum and park.", tip: "Quiet stop." },
  56: { name: "Jeti-Oguz", desc: "Famous red Seven Bulls cliffs.", tip: "Late afternoon red light." },
  57: { name: "Broken Heart Jeti-Oguz", desc: "Heart-shaped red rock.", tip: "Postcard angle." },
  58: { name: "Altyn-Arashan", desc: "Hot springs valley above Karakol.", tip: "4WD or hike; pack layers." },
  59: { name: "Karakol valley", desc: "Meadows and ski area above town.", tip: "Wide alpine views." },
  60: { name: "Ashlyanfu Karakol", desc: "Cold Dungan noodle classic — morning must-eat.", tip: "Try for breakfast." },
  61: { name: "Lagman cafes Karakol", desc: "Hand-pulled lagman and Uyghur dishes.", tip: "Ask locals for best small cafe." },
  62: { name: "Karakol pizza", desc: "Simple pizza on rest days from treks.", tip: "After long hikes." },
  63: { name: "Karakol shawarma", desc: "Budget fast food in town.", tip: "Late options limited." },
  64: { name: "Karakol coffee", desc: "Small cafes for planning treks.", tip: "Wi‑Fi varies." },
  65: { name: "Karakol bazaar food", desc: "Samsa, bread, produce, local snacks.", tip: "Morning best." },
  66: { name: "Karakol sweets", desc: "Local cakes and tea stops.", tip: "After cathedral walk." },
  67: { name: "Skazka Canyon", desc: "Colourful eroded canyon south shore.", tip: "Golden hour. 5★ mobile." },
  68: { name: "Barskoon waterfalls", desc: "Waterfalls and valley monuments.", tip: "Easy roadside stop." },
  69: { name: "Quiet south beaches", desc: "Less built-up shore.", tip: "Empty-beach sunsets." },
  70: { name: "Bokonbaevo village", desc: "South-shore village, eagle culture base.", tip: "Arrange demos respectfully." },
  71: { name: "Eagle hunting demos", desc: "Seasonal eagle shows by arrangement.", tip: "Always ask permission." },
  72: { name: "Village lagman", desc: "Homestay and small cafe lagman.", tip: "Simple and hearty." },
  73: { name: "Village snacks", desc: "Bread, jam, dairy from homestays.", tip: "Support families." },
  74: { name: "South shore tea", desc: "Tea and light meals near the road.", tip: "Tourist season only sometimes." },
  75: { name: "Kochkor town", desc: "Gateway to Song-Kul, felt workshops.", tip: "Arrange horses/transport here." },
  76: { name: "Kochkor homestay meals", desc: "Homestay lagman, dairy, bread.", tip: "CBT guesthouses." },
  77: { name: "Kochkor market", desc: "Local produce and snacks.", tip: "Before lake trip." },
  78: { name: "Kochkor cafe", desc: "Simple cafe stop on the highway.", tip: "Limited English." },
  79: { name: "Song-Kul lake", desc: "Alpine lake ~3016 m, yurts, horses.", tip: "Sunrise reflections; cold nights." },
  80: { name: "Song-Kul yurt camps", desc: "Shepherd stays, Milky Way, silence.", tip: "Warm bag + power bank." },
  81: { name: "Song-Kul viewpoints", desc: "Wide meadow and mountain panoramas.", tip: "Completely open — great for phones." },
  82: { name: "Yurt meals Song-Kul", desc: "Dairy, bread, simple lagman with hosts.", tip: "Support shepherds." },
  83: { name: "Naryn town", desc: "Mountain town, base for Tash-Rabat routes.", tip: "River views around town." },
  84: { name: "Tash-Rabat", desc: "15th-c. stone caravanserai in remote valley.", tip: "Soft morning/evening light." },
  85: { name: "Kel-Suu lake", desc: "High lake near border, seasonal access.", tip: "Check permits and roads." },
  86: { name: "Naryn lagman", desc: "Hearty mountain-town lagman.", tip: "Warm up after the road." },
  87: { name: "Naryn cafes", desc: "Simple cafes and tea.", tip: "Limited hours off-season." },
  88: { name: "Naryn market food", desc: "Bread, samsa, local snacks.", tip: "Stock up for Tash-Rabat." },
  89: { name: "Naryn fast food", desc: "Shawarma and quick bites.", tip: "Near bus station area." },
  90: { name: "Sulaiman-Too", desc: "UNESCO sacred mountain, city panoramas.", tip: "Climb for views; modest dress." },
  91: { name: "Jayma Bazaar", desc: "One of Central Asia’s largest markets.", tip: "Go early; ask before portraits." },
  92: { name: "Osh centre", desc: "Southern city, Fergana influence.", tip: "Bazaar + mountain fill a day." },
  93: { name: "Osh mosques area", desc: "Historic and active mosques in the centre.", tip: "Respect prayer times." },
  94: { name: "Osh plov stalls", desc: "Southern plov at and near the bazaar.", tip: "Midday when plov is ready." },
  95: { name: "Osh chaikhanas", desc: "Lagman, manti, kebabs in tea houses.", tip: "Busy local places best." },
  96: { name: "Navat-style Osh", desc: "Beshbarmak and plov in ethno setting.", tip: "Good for groups." },
  97: { name: "Osh shawarma", desc: "Fast shawarma around the centre.", tip: "Cheap and quick." },
  98: { name: "Osh pizza", desc: "City pizzerias for a break from plov.", tip: "Evening option." },
  99: { name: "Osh coffee", desc: "Modern cafes appearing in the centre.", tip: "Laptop possible in some." },
  100: { name: "Osh sweets", desc: "Halva, cakes, tea after the bazaar.", tip: "Near Jayma." },
  101: { name: "Jayma snacks", desc: "Samsa, non, dried fruit at the market.", tip: "Morning ovens." },
  102: { name: "Osh rolls", desc: "Sushi/rolls cafes in the city.", tip: "Quality varies." },
  103: { name: "Uzgen Minaret", desc: "11–12th c. Karakhanid tower and mausoleums.", tip: "Morning light on brick." },
  104: { name: "Uzgen centre", desc: "Small historic town between Osh and east.", tip: "Short stop on the road." },
  105: { name: "Uzgen lagman", desc: "Local lagman and tea houses.", tip: "Quick lunch stop." },
  106: { name: "Uzgen market food", desc: "Samsa and bread from local stalls.", tip: "Morning." },
  107: { name: "Uzgen cafe", desc: "Simple cafe near the minaret.", tip: "After sightseeing." },
  108: { name: "Jalal-Abad centre", desc: "Regional city, base toward Arslanbob.", tip: "Transit and supplies." },
  109: { name: "Jalal-Abad parks", desc: "City greenery and local promenades.", tip: "Evening walks." },
  110: { name: "JA lagman & plov", desc: "Southern-style lagman and plov.", tip: "Busy lunch spots." },
  111: { name: "JA shawarma", desc: "Fast food in the centre.", tip: "Cheap." },
  112: { name: "JA cafes", desc: "Tea and light meals.", tip: "Near main streets." },
  113: { name: "JA market food", desc: "Fresh produce and samsa.", tip: "Morning." },
  114: { name: "JA pizza", desc: "Simple pizzerias in town.", tip: "Family option." },
  115: { name: "Arslanbob forest", desc: "Huge walnut forest and village life.", tip: "Soft forest light." },
  116: { name: "Big Waterfall", desc: "Main cascade in the forest zone.", tip: "Slippery near water." },
  117: { name: "Small waterfall trail", desc: "Shorter waterfall walk.", tip: "Easier if short on time." },
  118: { name: "Arslanbob village", desc: "Homestays and CBT tourism base.", tip: "Stay overnight for atmosphere." },
  119: { name: "Homestay meals", desc: "Home cooking, walnuts, honey in season.", tip: "Tell diet early." },
  120: { name: "Village cafe", desc: "Simple lagman and tea.", tip: "Limited menu." },
  121: { name: "Village snacks", desc: "Bread, jam, nuts from locals.", tip: "Support locals." },
  122: { name: "Talas centre", desc: "Western regional city, Manas heritage area.", tip: "Quieter than Bishkek/Osh." },
  123: { name: "Manas Ordo", desc: "Cultural complex linked to Manas epic.", tip: "Important national site." },
  124: { name: "Talas valley views", desc: "Open valley and mountain frames.", tip: "Road viewpoints." },
  125: { name: "Talas lagman", desc: "Local lagman and tea houses.", tip: "Hearty after the road." },
  126: { name: "Talas market", desc: "Produce and samsa.", tip: "Morning." },
  127: { name: "Talas cafes", desc: "Simple cafes in the centre.", tip: "Limited tourist menu." },
  128: { name: "Talas shawarma", desc: "Fast food options in town.", tip: "Budget." },
  129: { name: "Burana Tower", desc: "11th-c. minaret, Balasagun ruins, balbals.", tip: "Easy day trip from Bishkek." },
  130: { name: "Tokmok centre", desc: "Town near Burana on the Chuy road.", tip: "Combine with tower visit." },
  131: { name: "Boom Gorge", desc: "Canyon on the road to Issyk-Kul.", tip: "Short safe stops only." },
  132: { name: "Tokmok lagman", desc: "Roadside and town lagman.", tip: "Lunch on the way east." },
  133: { name: "Burana area cafe", desc: "Tea and snacks near the site.", tip: "Seasonal hours." },
  134: { name: "Tokmok fast food", desc: "Shawarma on the highway strip.", tip: "Quick stop." },
  135: { name: "Tokmok market", desc: "Local snacks and fruit.", tip: "Morning." },
  136: { name: "Balykchy town", desc: "West Issyk-Kul transport hub.", tip: "Transit to north/south shores." },
  137: { name: "West lake shore", desc: "Open water views near Balykchy.", tip: "Windy often." },
  138: { name: "Balykchy lagman", desc: "Transit-town lagman and tea.", tip: "Before lake buses." },
  139: { name: "Balykchy shawarma", desc: "Fast food near stations.", tip: "Quick." },
  140: { name: "Balykchy market", desc: "Snacks for the road.", tip: "Stock up." },
  141: { name: "Balykchy cafe", desc: "Simple sit-down meals.", tip: "Limited choice." },
  142: { name: "Lenin base camp area", desc: "High plateau camps under 7134 m.", tip: "Acclimatise properly." },
  143: { name: "Peak Lenin", desc: "Accessible 7000er of the Pamir.", tip: "Full expedition + guides." },
  144: { name: "Sary-Mogol valley", desc: "High valley, yurts, Lenin views.", tip: "Dramatic open light." },
  145: { name: "Tulpar-Kol lakes", desc: "Lakes for photos and acclimatisation.", tip: "Calm for reflections." },
  146: { name: "Sary-Mogol village", desc: "Village services on the Alay road.", tip: "Basic supplies." },
  147: { name: "Alay homestay food", desc: "Homestay meals before the mountain.", tip: "Simple and filling." },
  148: { name: "Sary-Mogol cafe", desc: "Tea and lagman in the village.", tip: "Limited hours." },
  149: { name: "Village snacks Alay", desc: "Bread and supplies for camps.", tip: "Buy before high camps." },
  150: { name: "Sary-Chelek lake", desc: "UNESCO biosphere turquoise lake.", tip: "Plan logistics; multi-day." },
  151: { name: "Sary-Chelek viewpoints", desc: "Forest and lake colour frames.", tip: "Boat or shoreline." },
  152: { name: "Reserve trails", desc: "Forest walks in the reserve.", tip: "Check entry rules." },
  153: { name: "Nearby village meals", desc: "Homestay food near the reserve.", tip: "Arrange with hosts." },
  154: { name: "Approach road cafes", desc: "Simple cafes on the way in.", tip: "Stock food for the reserve." },
  155: { name: "Toktogul reservoir", desc: "Large reservoir, cliffs, road views.", tip: "Roadside viewpoints." },
  156: { name: "Toktogul town", desc: "Town on the Bishkek–Osh corridor.", tip: "Transit overnight possible." },
  157: { name: "Reservoir viewpoints", desc: "Wide water and canyon frames.", tip: "Good for phones." },
  158: { name: "Toktogul lagman", desc: "Road-town lagman and tea.", tip: "Lunch on the long drive." },
  159: { name: "Toktogul fast food", desc: "Quick bites for drivers.", tip: "Near the main road." },
  160: { name: "Toktogul cafe", desc: "Sit-down simple meals.", tip: "Transit friendly." },
  161: { name: "Toktogul snacks", desc: "Road snacks and fruit.", tip: "Stock for the pass." },
  162: { name: "Kerben centre", desc: "Town in Jalal-Abad region toward the west.", tip: "Local life, few tourists." },
  163: { name: "Western foothills", desc: "Foothill landscapes near Kerben.", tip: "Open road views." },
  164: { name: "Kerben lagman", desc: "Local lagman and tea houses.", tip: "Authentic small-town food." },
  165: { name: "Kerben market", desc: "Produce and samsa.", tip: "Morning." },
  166: { name: "Kerben cafe", desc: "Simple cafe meals.", tip: "Limited menu." },
  167: { name: "Kerben shawarma", desc: "Fast food in town.", tip: "Budget." },
  168: { name: "Batken centre", desc: "Southernmost regional centre, remote feel.", tip: "Far from main tourist loop." },
  169: { name: "Batken landscapes", desc: "Dry mountains and valleys of the far south.", tip: "Check local advice on roads." },
  170: { name: "Batken lagman", desc: "Local lagman and southern dishes.", tip: "Small-town hospitality." },
  171: { name: "Batken market", desc: "Local market food.", tip: "Morning." },
  172: { name: "Batken cafes", desc: "Simple cafes in the centre.", tip: "Few tourist services." },
  173: { name: "Batken shawarma", desc: "Fast food options.", tip: "Budget travel food." },
  174: { name: "Kegety gorge", desc: "Day gorge alternative near Bishkek.", tip: "When Ala-Archa is crowded." },
  175: { name: "Issyk-Ata", desc: "Valley with spa and mountains southeast of city.", tip: "Day trip option." },
  176: { name: "Suusamyr valley", desc: "High pastures on the south road.", tip: "Big-sky road photos." },
  177: { name: "Bishkek beshbarmak halls", desc: "Places focused on beshbarmak and kuurdak.", tip: "Order for the table." },
  178: { name: "Erkindik cafes", desc: "Cafes along Erkindik boulevard.", tip: "People-watching." },
  179: { name: "Centre dessert cafes", desc: "Cakes and ice cream in the centre.", tip: "Afternoon break." },
  180: { name: "More Bishkek pizza", desc: "Additional pizzerias across districts.", tip: "Delivery common." },
  181: { name: "More rolls Bishkek", desc: "More sushi spots in the city.", tip: "Evening." },
  182: { name: "Jeti-Oguz valley walk", desc: "Valley floor walks under red cliffs.", tip: "Combine with viewpoints." },
  183: { name: "Osh Soviet architecture", desc: "Wide streets and older public buildings.", tip: "Urban texture photos." },
  184: { name: "North shore sunsets", desc: "Open lake sunset points.", tip: "Wind can be strong." },
  185: { name: "Family lagman cafe (Bishkek)", desc: "Small family-run lagman and shorpo.", tip: "Local favourite if busy." },
  186: { name: "Local shawarma stand (Ala-Archa)", desc: "Budget shawarma and lavash.", tip: "Evening snack." },
  187: { name: "Town coffee / tea (Cholpon-Ata)", desc: "Tea or coffee stop while exploring.", tip: "Ask for local sweets." },
  188: { name: "Town market snacks (Karakol)", desc: "Samsa, bread and fruit from the market.", tip: "Morning is freshest." },
  189: { name: "Town main square (Bokonbaevo)", desc: "Central square and everyday city life.", tip: "Good orientation point." },
  190: { name: "Local mosque / church (Kochkor)", desc: "Local place of worship and architecture.", tip: "Modest dress; quiet photos." },
  191: { name: "Town viewpoint (Naryn)", desc: "Elevated or open view over the town.", tip: "Sunset if accessible." },
  192: { name: "Nearby nature walk (Osh)", desc: "Short nature walk at the edge of town.", tip: "Ask locals for the path." },
  193: { name: "Family lagman cafe (Uzgen)", desc: "Small family-run lagman and shorpo.", tip: "Local favourite if busy." },
  194: { name: "Local shawarma stand (Jalal-Abad)", desc: "Budget shawarma and lavash.", tip: "Evening snack." },
  195: { name: "Town coffee / tea (Arslanbob)", desc: "Tea or coffee stop while exploring.", tip: "Ask for local sweets." },
  196: { name: "Town market snacks (Talas)", desc: "Samsa, bread and fruit from the market.", tip: "Morning is freshest." },
  197: { name: "Town main square (Tokmok)", desc: "Central square and everyday city life.", tip: "Good orientation point." },
  198: { name: "Local mosque / church (Balykchy)", desc: "Local place of worship and architecture.", tip: "Modest dress; quiet photos." },
  199: { name: "Town viewpoint (Song-Kul)", desc: "Elevated or open view over the town.", tip: "Sunset if accessible." },
  200: { name: "Nearby nature walk (Alay / Sary-Mogol)", desc: "Short nature walk at the edge of town.", tip: "Ask locals for the path." },
  201: { name: "Family lagman cafe (Sary-Chelek)", desc: "Small family-run lagman and shorpo.", tip: "Local favourite if busy." },
  202: { name: "Local shawarma stand (Toktogul)", desc: "Budget shawarma and lavash.", tip: "Evening snack." },
  203: { name: "Town coffee / tea (Kerben)", desc: "Tea or coffee stop while exploring.", tip: "Ask for local sweets." },
  204: { name: "Town market snacks (Batken)", desc: "Samsa, bread and fruit from the market.", tip: "Morning is freshest." },
  205: { name: "Town main square (Bishkek)", desc: "Central square and everyday city life.", tip: "Good orientation point." },
  206: { name: "Local mosque / church (Ala-Archa)", desc: "Local place of worship and architecture.", tip: "Modest dress; quiet photos." },
  207: { name: "Town viewpoint (Cholpon-Ata)", desc: "Elevated or open view over the town.", tip: "Sunset if accessible." },
  208: { name: "Nearby nature walk (Karakol)", desc: "Short nature walk at the edge of town.", tip: "Ask locals for the path." },
  209: { name: "Family lagman cafe (Bokonbaevo)", desc: "Small family-run lagman and shorpo.", tip: "Local favourite if busy." },
  210: { name: "Local shawarma stand (Kochkor)", desc: "Budget shawarma and lavash.", tip: "Evening snack." }
}
  },
  ru: {
    title: "📸 Кыргызстан",
    subtitle: "200+ мест · Города · Еда · Фото · Пики",
    legend: "<strong>★ моб.</strong> 1=сложно · 5=легко · Город скрывает другие · Подтипы еды · 👤 избранное",
    filters: { all: "Все", city: "Город (тип)", photo: "Фото", nature: "Природа", alpine: "Альп", food: "Еда" },
    cityFilter: "Города",
    cityAll: "Все города",
    foodSubs: { all: "Вся еда", traditional: "Традиционная", shawarma: "Шаурма", pizza: "Пицца", rolls: "Роллы", cafe: "Кафе", dessert: "Десерты", market: "Базар" },
    mobileLabel: "моб.",
    badge: { city: "город", nature: "природа", photo: "фото", alpine: "альп", food: "еда" },
    accTitle: "Аккаунт",
    accIntro: "Избранное только на этом устройстве.",
    accName: "Имя",
    accInt: "Интересы",
    accSave: "Сохранить",
    accHello: "Привет, {name}!",
    accMeta: "Избранное: {n}",
    accFav: "★ Избранное",
    accRec: "✨ Для вас",
    accReset: "Сброс",
    accBar: "Привет",
    empty: "В этом фильтре пусто.",
    recEmpty: "Добавьте интересы или избранное.",
    spots: {
  1: { name: "Площадь Ала-Тоо", desc: "Главная площадь: Манас, флаг, музей. В ясную погоду — горы.", tip: "Золотой час или церемония флага." },
  2: { name: "Дубовый парк", desc: "Парк со скульптурами и мягким светом.", tip: "Утро или поздний день." },
  3: { name: "Площадь Победы", desc: "Монумент-юрта и Вечный огонь.", tip: "Вечерняя подсветка." },
  4: { name: "Парк Панфилова", desc: "Парк и колесо с видами на город.", tip: "Закат с колеса." },
  5: { name: "Ошский базар", desc: "Главный рынок: цвет, специи, улица.", tip: "Идите рано; спрашивайте перед портретами." },
  6: { name: "Южные холмы", desc: "Панорама города и Ала-Тоо.", tip: "Рассвет/закат. 5★ для телефона." },
  7: { name: "Центральная мечеть", desc: "Большая современная мечеть.", tip: "Скромная одежда; фасад." },
  8: { name: "Исторический музей", desc: "Главный исторический музей на площади.", tip: "Совмещайте с Ала-Тоо." },
  9: { name: "Музей Фрунзе", desc: "Небольшой дом-музей.", tip: "Быстрый визит; внутри темно." },
  10: { name: "Филармония", desc: "Монументальный зал и фонтаны.", tip: "Вечерний свет." },
  11: { name: "Парк Ататюрка", desc: "Большой парк с озером.", tip: "Прогулки на закате." },
  12: { name: "Чункурчак", desc: "Смотровые ~40–50 мин от города.", tip: "Ясные дни — резкие слои." },
  13: { name: "Кафе Фаиза", desc: "Легендарный лагман, плов, манты.", tip: "Обед — очередь; часто наличные." },
  14: { name: "Нават Бишкек", desc: "Традиционная сеть: бешбармак, плов.", tip: "Удобно для компаний." },
  15: { name: "Супара", desc: "Юрты, кухня, программа за городом.", tip: "Бронируйте вечер." },
  16: { name: "SIERRA Coffee", desc: "Кофе, завтраки, несколько точек.", tip: "Удобно с ноутбуком." },
  17: { name: "Ресторан Frunze", desc: "Современная кыргызская кухня.", tip: "Бронируйте ужин." },
  18: { name: "Кафе Arzu", desc: "Современное кафе.", tip: "Удобно днём." },
  19: { name: "Chicken Star", desc: "Корейский формат на Эркиндике.", tip: "Перерыв от лагмана." },
  20: { name: "Kulikovsky", desc: "Торты и десерты.", tip: "Сладкий перерыв." },
  21: { name: "InLavash / шаурма", desc: "Быстрый лаваш и шаурма.", tip: "После вечерних прогулок." },
  22: { name: "Пицца центр Бишкек", desc: "Пиццерии для привычного ужина.", tip: "Удобно для группы." },
  23: { name: "Роллы и суши Бишкек", desc: "Популярные кафе с роллами.", tip: "Вечерний вариант." },
  24: { name: "Еда на Ошском базаре", desc: "Самса, лагман, свежий хлеб.", tip: "Утром печи лучше." },
  25: { name: "Лагман у Фаизы и рядом", desc: "Ещё лагман и манты рядом.", tip: "В обед людно." },
  26: { name: "Ночная шаурма", desc: "Бюджетная шаурма после полуночи.", tip: "Качество разное." },
  27: { name: "Альплагерь Ала-Арча", desc: "База ~2100 м, начало троп.", tip: "Вход платный; легко из Бишкека." },
  28: { name: "Водопад Ак-Сай", desc: "Популярный дневной каскад.", tip: "Дневной свет удобен." },
  29: { name: "Скала Разбитое сердце", desc: "Знаменитая расколотая скала.", tip: "Боковой свет лучше." },
  30: { name: "Тропа вдоль реки", desc: "Лёгкая прогулка вдоль реки.", tip: "Топ мобильной природы." },
  31: { name: "Хижина Рацека", desc: "Хижина ~3370 м у ледника.", tip: "База под вершины." },
  32: { name: "Хижина Короны", desc: "Выше ~3800 м на морене.", tip: "Ледниковый подход." },
  33: { name: "Пик Учитель", desc: "~4530 м классика 1Б.", tip: "От Рацека." },
  34: { name: "Пик Бокс", desc: "~4240 м ~1Б–2А.", tip: "Дневной выход." },
  35: { name: "Пик Корона", desc: "Башни до ~4860 м, 2А–6А.", tip: "Технично выше." },
  36: { name: "Свободная Корея", desc: "~4750 м серьёзная стена.", tip: "Только опытные." },
  37: { name: "Пик Семёнова", desc: "Высшая ~4895 м.", tip: "Экспедиция." },
  38: { name: "Ущелье Адыгене", desc: "Более тихое ущелье.", tip: "Меньше людей." },
  39: { name: "Вид на ледник Ак-Сай", desc: "Ледяной амфитеатр.", tip: "Осторожно с трещинами." },
  40: { name: "Кафе альплагеря", desc: "Простая еда у базы.", tip: "Меню скромное." },
  41: { name: "Пляж Чолпон-Аты", desc: "Главный пляж северного берега.", tip: "Рассвет над озером." },
  42: { name: "Петроглифы", desc: "Наскальные рисунки у озера.", tip: "Утренний свет." },
  43: { name: "Рух Ордо", desc: "Культурный центр на берегу.", tip: "Совмещайте с пляжем." },
  44: { name: "Григорьевка", desc: "Река, ели, луга.", tip: "Лёгкий день." },
  45: { name: "Семёновка", desc: "Водопады и лес.", tip: "Совмещайте с Григорьевкой." },
  46: { name: "Бостери", desc: "Курортная полоса.", tip: "Закаты." },
  47: { name: "Лагман у озера", desc: "Лагман и шашлык у воды.", tip: "В сезон людно." },
  48: { name: "Кофе на курорте", desc: "Кафе при отелях и на улице.", tip: "Есть «европейский» завтрак." },
  49: { name: "Шаурма у берега", desc: "Фастфуд вдоль полосы.", tip: "Поздно в сезон." },
  50: { name: "Пицца Чолпон-Ата", desc: "Пиццерии для семей.", tip: "Туристические цены." },
  51: { name: "Закуски с рынка", desc: "Хлеб, сухофрукты, самса.", tip: "Лучше утром." },
  52: { name: "Центр Каракола", desc: "Хаб треков: деревянные улицы, базар.", tip: "Гуляйте по старому центру." },
  53: { name: "Свято-Троицкий собор", desc: "Яркий деревянный храм.", tip: "Мягкий свет снаружи." },
  54: { name: "Дунганская мечеть", desc: "Деревянная мечеть без гвоздей.", tip: "Детали; скромная одежда." },
  55: { name: "Музей Пржевальского", desc: "Музей исследователя и парк.", tip: "Тихая остановка." },
  56: { name: "Джети-Огуз", desc: "Красные скалы Семь быков.", tip: "Поздний красный свет." },
  57: { name: "Разбитое сердце", desc: "Скала-сердце.", tip: "Открыточный ракурс." },
  58: { name: "Алтын-Арашан", desc: "Горячие источники выше города.", tip: "4WD или пешком." },
  59: { name: "Долина Каракол", desc: "Луга и лыжная зона.", tip: "Широкие виды." },
  60: { name: "Ашлянфу Каракол", desc: "Холодное дунганское блюдо — must утром.", tip: "На завтрак." },
  61: { name: "Лагман Каракол", desc: "Лагман ручной тяги.", tip: "Спрашивайте местные кафе." },
  62: { name: "Пицца Каракол", desc: "Простая пицца в дни отдыха.", tip: "После походов." },
  63: { name: "Шаурма Каракол", desc: "Бюджетный фастфуд.", tip: "Поздно выбор меньше." },
  64: { name: "Кофе Каракол", desc: "Кафе для планов по трекам.", tip: "Wi‑Fi разный." },
  65: { name: "Еда на базаре Каракола", desc: "Самса, хлеб, продукты.", tip: "Лучше утром." },
  66: { name: "Сладости Каракол", desc: "Торты и чай.", tip: "После собора." },
  67: { name: "Каньон Сказка", desc: "Цветной каньон южного берега.", tip: "Золотой час. 5★." },
  68: { name: "Барскоон", desc: "Водопады и памятники.", tip: "Остановка у дороги." },
  69: { name: "Тихие пляжи юга", desc: "Менее застроенный берег.", tip: "Закаты на пустом пляже." },
  70: { name: "Село Боконбаево", desc: "Село южного берега, беркутчи.", tip: "Показы — с уважением." },
  71: { name: "Показы беркутчи", desc: "Сезонные показы.", tip: "Всегда спрашивайте." },
  72: { name: "Сельский лагман", desc: "Лагман в гостевых и кафе.", tip: "Просто и сытно." },
  73: { name: "Сельские закуски", desc: "Хлеб, варенье, молочка.", tip: "Поддерживайте семьи." },
  74: { name: "Чай на южном берегу", desc: "Чай и лёгкая еда у дороги.", tip: "Иногда только в сезон." },
  75: { name: "Кочкор", desc: "Ворота к Сон-Кулю, войлок.", tip: "Транспорт и лошади здесь." },
  76: { name: "Еда в Кочкоре", desc: "Лагман, молочка, хлеб.", tip: "Гостевые CBT." },
  77: { name: "Рынок Кочкора", desc: "Продукты и закуски.", tip: "Перед озером." },
  78: { name: "Кафе Кочкор", desc: "Простое кафе у трассы.", tip: "Английский ограничен." },
  79: { name: "Озеро Сон-Куль", desc: "Озеро ~3016 м, юрты, лошади.", tip: "Рассвет; ночи холодные." },
  80: { name: "Юрты Сон-Куля", desc: "Ночёвки у пастухов, Млечный путь.", tip: "Тёплый спальник." },
  81: { name: "Смотровые Сон-Куля", desc: "Панорамы лугов и гор.", tip: "Открыто — отлично для телефона." },
  82: { name: "Еда в юртах", desc: "Молочка, хлеб, лагман.", tip: "Поддерживайте пастухов." },
  83: { name: "Нарын", desc: "Горный город, база к Таш-Рабату.", tip: "Виды реки." },
  84: { name: "Таш-Рабат", desc: "Караван-сарай XV в.", tip: "Мягкий утренний/вечерний свет." },
  85: { name: "Кель-Суу", desc: "Высокогорное озеро, сезонно.", tip: "Проверяйте пропуска." },
  86: { name: "Лагман Нарын", desc: "Сытный горный лагман.", tip: "Согреться после дороги." },
  87: { name: "Кафе Нарын", desc: "Простые кафе и чай.", tip: "Внесезон — короче день." },
  88: { name: "Рынок Нарына", desc: "Хлеб, самса, закуски.", tip: "Запас к Таш-Рабату." },
  89: { name: "Фастфуд Нарын", desc: "Шаурма и быстрая еда.", tip: "У автостанции." },
  90: { name: "Сулайман-Тоо", desc: "Священная гора ЮНЕСКО.", tip: "Подъём; скромная одежда." },
  91: { name: "Базар Джайма", desc: "Один из крупнейших рынков ЦА.", tip: "Рано; спрашивайте." },
  92: { name: "Центр Оша", desc: "Южный город, ферганский колорит.", tip: "Базар + гора — на день." },
  93: { name: "Мечети Оша", desc: "Исторические и действующие мечети.", tip: "Уважайте время намаза." },
  94: { name: "Плов Оша", desc: "Южный плов у базара.", tip: "К полудню." },
  95: { name: "Чайханы Оша", desc: "Лагман, манты, шашлык.", tip: "Людные местные лучше." },
  96: { name: "Традиционное Ош", desc: "Бешбармак и плов.", tip: "Для компаний." },
  97: { name: "Шаурма Ош", desc: "Шаурма в центре.", tip: "Дёшево и быстро." },
  98: { name: "Пицца Ош", desc: "Пицца вместо плова.", tip: "Вечером." },
  99: { name: "Кофе Ош", desc: "Современные кафе в центре.", tip: "Где-то есть ноут-места." },
  100: { name: "Сладости Ош", desc: "Халва, торты, чай.", tip: "У Джаймы." },
  101: { name: "Закуски Джайма", desc: "Самса, нон, сухофрукты.", tip: "Утренние печи." },
  102: { name: "Роллы Ош", desc: "Кафе с роллами.", tip: "Качество разное." },
  103: { name: "Узгенский минарет", desc: "Минарет и мавзолеи XI–XII вв.", tip: "Утренний свет по кирпичу." },
  104: { name: "Центр Узгена", desc: "Небольшой исторический город.", tip: "Короткая остановка." },
  105: { name: "Лагман Узген", desc: "Лагман и чайханы.", tip: "Быстрый обед." },
  106: { name: "Рынок Узгена", desc: "Самса и хлеб.", tip: "Утро." },
  107: { name: "Кафе Узген", desc: "Простое кафе у минарета.", tip: "После осмотра." },
  108: { name: "Центр Джалал-Абада", desc: "Областной центр, путь к Арсланбобу.", tip: "Транзит и запасы." },
  109: { name: "Парки Джалал-Абада", desc: "Зелень и променады.", tip: "Вечерние прогулки." },
  110: { name: "Лагман и плов Джалал-Абад", desc: "Южный лагман и плов.", tip: "Людные обеды." },
  111: { name: "Шаурма Джалал-Абад", desc: "Фастфуд в центре.", tip: "Дёшево." },
  112: { name: "Кафе Джалал-Абад", desc: "Чай и лёгкая еда.", tip: "У главных улиц." },
  113: { name: "Рынок Джалал-Абад", desc: "Продукты и самса.", tip: "Утро." },
  114: { name: "Пицца Джалал-Абад", desc: "Простые пиццерии.", tip: "Для семьи." },
  115: { name: "Лес Арсланбоб", desc: "Ореховый лес и село.", tip: "Мягкий лесной свет." },
  116: { name: "Большой водопад", desc: "Главный каскад.", tip: "Скользко у воды." },
  117: { name: "Малый водопад", desc: "Короче к малому водопаду.", tip: "Если мало времени." },
  118: { name: "Село Арсланбоб", desc: "Гостевые и CBT.", tip: "Ночуйте для атмосферы." },
  119: { name: "Еда в гостевых", desc: "Домашняя еда, орехи, мёд.", tip: "Диета — заранее." },
  120: { name: "Сельское кафе", desc: "Простой лагман и чай.", tip: "Меню скромное." },
  121: { name: "Сельские закуски", desc: "Хлеб, варенье, орехи.", tip: "Поддерживайте местных." },
  122: { name: "Центр Таласа", desc: "Западный областной центр, Манас.", tip: "Тише Бишкека/Оша." },
  123: { name: "Манас Ордо", desc: "Комплекс, связанный с эпосом Манас.", tip: "Важное национальное место." },
  124: { name: "Виды Таласской долины", desc: "Долина и горы.", tip: "Смотровые с дороги." },
  125: { name: "Лагман Талас", desc: "Лагман и чайханы.", tip: "Сытно после дороги." },
  126: { name: "Рынок Таласа", desc: "Продукты и самса.", tip: "Утро." },
  127: { name: "Кафе Талас", desc: "Простые кафе в центре.", tip: "Мало «туристического» меню." },
  128: { name: "Шаурма Талас", desc: "Фастфуд в городе.", tip: "Бюджетно." },
  129: { name: "Башня Бурана", desc: "Минарет XI в., Баласагун, балбалы.", tip: "Лёгкий день из Бишкека." },
  130: { name: "Центр Токмока", desc: "Город у Бураны на трассе.", tip: "Совмещайте с башней." },
  131: { name: "Боомское ущелье", desc: "Каньон на пути к Иссык-Кулю.", tip: "Только короткие остановки." },
  132: { name: "Лагман Токмок", desc: "Лагман у трассы и в городе.", tip: "Обед по пути на восток." },
  133: { name: "Кафе у Бураны", desc: "Чай и закуски у объекта.", tip: "Часы сезонные." },
  134: { name: "Фастфуд Токмок", desc: "Шаурма у трассы.", tip: "Быстрая остановка." },
  135: { name: "Рынок Токмока", desc: "Закуски и фрукты.", tip: "Утро." },
  136: { name: "Балыкчы", desc: "Транспортный хаб запада Иссык-Куля.", tip: "Транзит на берега." },
  137: { name: "Западный берег озера", desc: "Виды на воду.", tip: "Часто ветрено." },
  138: { name: "Лагман Балыкчы", desc: "Лагман и чай транзитного города.", tip: "Перед автобусами." },
  139: { name: "Шаурма Балыкчы", desc: "Фастфуд у станций.", tip: "Быстро." },
  140: { name: "Рынок Балыкчы", desc: "Закуски в дорогу.", tip: "Запас в путь." },
  141: { name: "Кафе Балыкчы", desc: "Простой обед сидя.", tip: "Выбор скромный." },
  142: { name: "Базовый лагерь Ленина", desc: "Лагеря на плато под 7134 м.", tip: "Акклиматизация." },
  143: { name: "Пик Ленина", desc: "Доступный семитысячник.", tip: "Экспедиция + гиды." },
  144: { name: "Сары-Могол", desc: "Высокая долина, юрты, виды на Ленина.", tip: "Драматичный свет." },
  145: { name: "Тулпар-Кёль", desc: "Озёра для фото и акклиматизации.", tip: "Штиль — отражения." },
  146: { name: "Село Сары-Могол", desc: "Село на алайской дороге.", tip: "Базовые продукты." },
  147: { name: "Еда в Алае", desc: "Еда в гостевых перед горой.", tip: "Просто и сытно." },
  148: { name: "Кафе Сары-Могол", desc: "Чай и лагман в селе.", tip: "Часы ограничены." },
  149: { name: "Закуски Алай", desc: "Хлеб и запас в лагерь.", tip: "Купите до высоких лагерей." },
  150: { name: "Озеро Сары-Челек", desc: "Бирюзовое озеро ЮНЕСКО.", tip: "Логистика; на несколько дней." },
  151: { name: "Смотровые Сары-Челек", desc: "Лес и цвет озера.", tip: "Лодка или берег." },
  152: { name: "Тропы заповедника", desc: "Лесные прогулки.", tip: "Правила входа." },
  153: { name: "Еда в сёлах рядом", desc: "Еда в гостевых у заповедника.", tip: "Договоритесь с хозяевами." },
  154: { name: "Кафе на подъезде", desc: "Простые кафе по пути.", tip: "Запас еды в заповедник." },
  155: { name: "Токтогульское водохранилище", desc: "Большое водохранилище, скалы.", tip: "Смотровые у дороги." },
  156: { name: "Токтогул", desc: "Город на трассе Бишкек–Ош.", tip: "Можно переночевать транзитом." },
  157: { name: "Смотровые водохранилища", desc: "Вода и каньон.", tip: "Удобно для телефона." },
  158: { name: "Лагман Токтогул", desc: "Лагман и чай у трассы.", tip: "Обед на длинной дороге." },
  159: { name: "Фастфуд Токтогул", desc: "Быстрая еда для водителей.", tip: "У главной дороги." },
  160: { name: "Кафе Токтогул", desc: "Простой обед сидя.", tip: "Для транзита." },
  161: { name: "Закуски Токтогул", desc: "Закуски и фрукты в дорогу.", tip: "Запас к перевалу." },
  162: { name: "Кербен", desc: "Город на западе области.", tip: "Мало туристов." },
  163: { name: "Предгорья запада", desc: "Пейзажи предгорий.", tip: "Виды с дороги." },
  164: { name: "Лагман Кербен", desc: "Лагман и чайханы.", tip: "Настоящая малая еда." },
  165: { name: "Рынок Кербен", desc: "Продукты и самса.", tip: "Утро." },
  166: { name: "Кафе Кербен", desc: "Простое кафе.", tip: "Меню скромное." },
  167: { name: "Шаурма Кербен", desc: "Фастфуд.", tip: "Бюджетно." },
  168: { name: "Центр Баткена", desc: "Самый южный областной центр.", tip: "Далеко от основного кольца." },
  169: { name: "Пейзажи Баткена", desc: "Сухие горы и долины юга.", tip: "Сверяйте дороги на месте." },
  170: { name: "Лагман Баткен", desc: "Лагман и южные блюда.", tip: "Гостеприимство малого города." },
  171: { name: "Рынок Баткен", desc: "Еда с рынка.", tip: "Утро." },
  172: { name: "Кафе Баткен", desc: "Простые кафе.", tip: "Мало туристического сервиса." },
  173: { name: "Шаурма Баткен", desc: "Фастфуд.", tip: "Бюджетно в поездке." },
  174: { name: "Ущелье Кегеты", desc: "Дневное ущелье у Бишкека.", tip: "Когда в Ала-Арче людно." },
  175: { name: "Иссык-Ата", desc: "Долина с санаторием.", tip: "Вариант на день." },
  176: { name: "Суусамыр", desc: "Высокие пастбища на пути на юг.", tip: "Пейзажи с дороги." },
  177: { name: "Бешбармак Бишкек", desc: "Бешбармак и куурдак.", tip: "Заказ на стол." },
  178: { name: "Кафе на Эркиндике", desc: "Кафе вдоль Эркиндика.", tip: "Люди и прогулка." },
  179: { name: "Десерты в центре", desc: "Торты и мороженое.", tip: "Дневной перерыв." },
  180: { name: "Ещё пицца Бишкек", desc: "Пиццерии в районах.", tip: "Часто доставка." },
  181: { name: "Ещё роллы Бишкек", desc: "Ещё суши-точки.", tip: "Вечер." },
  182: { name: "Прогулка Джети-Огуз", desc: "Прогулки под красными скалами.", tip: "Совмещайте со смотровыми." },
  183: { name: "Советская застройка Оша", desc: "Широкие улицы и старые здания.", tip: "Городская фактура." },
  184: { name: "Закаты северного берега", desc: "Точки заката над озером.", tip: "Бывает сильный ветер." },
  185: { name: "Семейное кафе лагман (Бишкек)", desc: "Семейный лагман и шорпо.", tip: "Если людно — хороший знак." },
  186: { name: "Местная шаурма (Ала-Арча)", desc: "Бюджетная шаурма и лаваш.", tip: "Вечерний перекус." },
  187: { name: "Кофе / чай в городе (Чолпон-Ата)", desc: "Чай или кофе во время осмотра.", tip: "Попросите местные сладости." },
  188: { name: "Закуски с рынка (Каракол)", desc: "Самса, хлеб и фрукты с рынка.", tip: "Утром свежее." },
  189: { name: "Главная площадь (Боконбаево)", desc: "Центральная площадь и жизнь города.", tip: "Удобная точка ориентира." },
  190: { name: "Мечеть / церковь (Кочкор)", desc: "Местный храм и архитектура.", tip: "Скромная одежда; тихо." },
  191: { name: "Смотровая города (Нарын)", desc: "Вид на город с возвышения.", tip: "Закат, если доступно." },
  192: { name: "Прогулка на природе рядом (Ош)", desc: "Короткая природа у края города.", tip: "Спросите тропу у местных." },
  193: { name: "Семейное кафе лагман (Узген)", desc: "Семейный лагман и шорпо.", tip: "Если людно — хороший знак." },
  194: { name: "Местная шаурма (Джалал-Абад)", desc: "Бюджетная шаурма и лаваш.", tip: "Вечерний перекус." },
  195: { name: "Кофе / чай в городе (Арсланбоб)", desc: "Чай или кофе во время осмотра.", tip: "Попросите местные сладости." },
  196: { name: "Закуски с рынка (Талас)", desc: "Самса, хлеб и фрукты с рынка.", tip: "Утром свежее." },
  197: { name: "Главная площадь (Токмок)", desc: "Центральная площадь и жизнь города.", tip: "Удобная точка ориентира." },
  198: { name: "Мечеть / церковь (Балыкчы)", desc: "Местный храм и архитектура.", tip: "Скромная одежда; тихо." },
  199: { name: "Смотровая города (Сон-Куль)", desc: "Вид на город с возвышения.", tip: "Закат, если доступно." },
  200: { name: "Прогулка на природе рядом (Алай / Сары-Могол)", desc: "Короткая природа у края города.", tip: "Спросите тропу у местных." },
  201: { name: "Семейное кафе лагман (Сары-Челек)", desc: "Семейный лагман и шорпо.", tip: "Если людно — хороший знак." },
  202: { name: "Местная шаурма (Токтогул)", desc: "Бюджетная шаурма и лаваш.", tip: "Вечерний перекус." },
  203: { name: "Кофе / чай в городе (Кербен)", desc: "Чай или кофе во время осмотра.", tip: "Попросите местные сладости." },
  204: { name: "Закуски с рынка (Баткен)", desc: "Самса, хлеб и фрукты с рынка.", tip: "Утром свежее." },
  205: { name: "Главная площадь (Бишкек)", desc: "Центральная площадь и жизнь города.", tip: "Удобная точка ориентира." },
  206: { name: "Мечеть / церковь (Ала-Арча)", desc: "Местный храм и архитектура.", tip: "Скромная одежда; тихо." },
  207: { name: "Смотровая города (Чолпон-Ата)", desc: "Вид на город с возвышения.", tip: "Закат, если доступно." },
  208: { name: "Прогулка на природе рядом (Каракол)", desc: "Короткая природа у края города.", tip: "Спросите тропу у местных." },
  209: { name: "Семейное кафе лагман (Боконбаево)", desc: "Семейный лагман и шорпо.", tip: "Если людно — хороший знак." },
  210: { name: "Местная шаурма (Кочкор)", desc: "Бюджетная шаурма и лаваш.", tip: "Вечерний перекус." }
}
  }
};

const spotsMeta = [
  { id: 1, lat: 42.87639, lng: 74.60389, type: "city", rating: 5, city: "bishkek" },
  { id: 2, lat: 42.8785, lng: 74.6105, type: "city", rating: 5, city: "bishkek" },
  { id: 3, lat: 42.88, lng: 74.615, type: "city", rating: 4, city: "bishkek" },
  { id: 4, lat: 42.875, lng: 74.608, type: "city", rating: 5, city: "bishkek" },
  { id: 5, lat: 42.874, lng: 74.582, type: "city", rating: 3, city: "bishkek" },
  { id: 6, lat: 42.82, lng: 74.59, type: "photo", rating: 5, city: "bishkek" },
  { id: 7, lat: 42.8805, lng: 74.6155, type: "city", rating: 5, city: "bishkek" },
  { id: 8, lat: 42.8768, lng: 74.6045, type: "city", rating: 4, city: "bishkek" },
  { id: 9, lat: 42.8775, lng: 74.608, type: "city", rating: 3, city: "bishkek" },
  { id: 10, lat: 42.874, lng: 74.6065, type: "city", rating: 4, city: "bishkek" },
  { id: 11, lat: 42.85, lng: 74.57, type: "nature", rating: 4, city: "bishkek" },
  { id: 12, lat: 42.65, lng: 74.65, type: "photo", rating: 5, city: "bishkek" },
  { id: 13, lat: 42.8745, lng: 74.612, type: "food", rating: 4, city: "bishkek", foodTag: "traditional" },
  { id: 14, lat: 42.8758, lng: 74.5985, type: "food", rating: 4, city: "bishkek", foodTag: "traditional" },
  { id: 15, lat: 42.79, lng: 74.62, type: "food", rating: 5, city: "bishkek", foodTag: "traditional" },
  { id: 16, lat: 42.872, lng: 74.595, type: "food", rating: 5, city: "bishkek", foodTag: "cafe" },
  { id: 17, lat: 42.8735, lng: 74.601, type: "food", rating: 4, city: "bishkek", foodTag: "traditional" },
  { id: 18, lat: 42.876, lng: 74.6, type: "food", rating: 4, city: "bishkek", foodTag: "cafe" },
  { id: 19, lat: 42.869, lng: 74.605, type: "food", rating: 4, city: "bishkek", foodTag: "cafe" },
  { id: 20, lat: 42.871, lng: 74.609, type: "food", rating: 5, city: "bishkek", foodTag: "dessert" },
  { id: 21, lat: 42.87, lng: 74.592, type: "food", rating: 3, city: "bishkek", foodTag: "shawarma" },
  { id: 22, lat: 42.873, lng: 74.607, type: "food", rating: 4, city: "bishkek", foodTag: "pizza" },
  { id: 23, lat: 42.8725, lng: 74.602, type: "food", rating: 4, city: "bishkek", foodTag: "rolls" },
  { id: 24, lat: 42.8735, lng: 74.583, type: "food", rating: 4, city: "bishkek", foodTag: "market" },
  { id: 25, lat: 42.875, lng: 74.611, type: "food", rating: 4, city: "bishkek", foodTag: "traditional" },
  { id: 26, lat: 42.868, lng: 74.6, type: "food", rating: 3, city: "bishkek", foodTag: "shawarma" },
  { id: 27, lat: 42.5624, lng: 74.4825, type: "nature", rating: 5, city: "alaarcha" },
  { id: 28, lat: 42.545, lng: 74.5, type: "nature", rating: 5, city: "alaarcha" },
  { id: 29, lat: 42.54, lng: 74.505, type: "photo", rating: 5, city: "alaarcha" },
  { id: 30, lat: 42.555, lng: 74.49, type: "nature", rating: 5, city: "alaarcha" },
  { id: 31, lat: 42.52, lng: 74.52, type: "alpine", rating: 3, city: "alaarcha", elev: "~3370 m", diff: "base" },
  { id: 32, lat: 42.51, lng: 74.53, type: "alpine", rating: 2, city: "alaarcha", elev: "~3800 m", diff: "glacier" },
  { id: 33, lat: 42.515, lng: 74.535, type: "alpine", rating: 2, city: "alaarcha", elev: "~4530 m", diff: "1B" },
  { id: 34, lat: 42.512, lng: 74.528, type: "alpine", rating: 2, city: "alaarcha", elev: "~4240 m", diff: "1B–2A" },
  { id: 35, lat: 42.508, lng: 74.54, type: "alpine", rating: 1, city: "alaarcha", elev: "~4860 m", diff: "2A–6A" },
  { id: 36, lat: 42.506, lng: 74.532, type: "alpine", rating: 1, city: "alaarcha", elev: "~4750 m", diff: "5A–6A" },
  { id: 37, lat: 42.505, lng: 74.525, type: "alpine", rating: 1, city: "alaarcha", elev: "~4895 m", diff: "hard" },
  { id: 38, lat: 42.548, lng: 74.45, type: "nature", rating: 4, city: "alaarcha" },
  { id: 39, lat: 42.518, lng: 74.522, type: "photo", rating: 4, city: "alaarcha" },
  { id: 40, lat: 42.561, lng: 74.483, type: "food", rating: 3, city: "alaarcha", foodTag: "cafe" },
  { id: 41, lat: 42.649, lng: 77.082, type: "nature", rating: 5, city: "cholpon" },
  { id: 42, lat: 42.655, lng: 77.06, type: "photo", rating: 5, city: "cholpon" },
  { id: 43, lat: 42.651, lng: 77.083, type: "city", rating: 4, city: "cholpon" },
  { id: 44, lat: 42.72, lng: 77.45, type: "nature", rating: 5, city: "cholpon" },
  { id: 45, lat: 42.73, lng: 77.52, type: "nature", rating: 5, city: "cholpon" },
  { id: 46, lat: 42.655, lng: 77.18, type: "nature", rating: 4, city: "cholpon" },
  { id: 47, lat: 42.65, lng: 77.085, type: "food", rating: 3, city: "cholpon", foodTag: "traditional" },
  { id: 48, lat: 42.652, lng: 77.09, type: "food", rating: 4, city: "cholpon", foodTag: "cafe" },
  { id: 49, lat: 42.648, lng: 77.088, type: "food", rating: 3, city: "cholpon", foodTag: "shawarma" },
  { id: 50, lat: 42.6495, lng: 77.086, type: "food", rating: 3, city: "cholpon", foodTag: "pizza" },
  { id: 51, lat: 42.647, lng: 77.08, type: "food", rating: 4, city: "cholpon", foodTag: "market" },
  { id: 52, lat: 42.49, lng: 78.393, type: "city", rating: 4, city: "karakol" },
  { id: 53, lat: 42.4915, lng: 78.391, type: "city", rating: 5, city: "karakol" },
  { id: 54, lat: 42.488, lng: 78.395, type: "city", rating: 5, city: "karakol" },
  { id: 55, lat: 42.495, lng: 78.4, type: "city", rating: 3, city: "karakol" },
  { id: 56, lat: 42.34, lng: 78.23, type: "photo", rating: 5, city: "karakol" },
  { id: 57, lat: 42.338, lng: 78.228, type: "photo", rating: 5, city: "karakol" },
  { id: 58, lat: 42.36, lng: 78.52, type: "nature", rating: 4, city: "karakol" },
  { id: 59, lat: 42.4, lng: 78.48, type: "nature", rating: 4, city: "karakol" },
  { id: 60, lat: 42.4905, lng: 78.394, type: "food", rating: 4, city: "karakol", foodTag: "traditional" },
  { id: 61, lat: 42.489, lng: 78.392, type: "food", rating: 4, city: "karakol", foodTag: "traditional" },
  { id: 62, lat: 42.492, lng: 78.396, type: "food", rating: 3, city: "karakol", foodTag: "pizza" },
  { id: 63, lat: 42.491, lng: 78.3945, type: "food", rating: 3, city: "karakol", foodTag: "shawarma" },
  { id: 64, lat: 42.4908, lng: 78.3935, type: "food", rating: 4, city: "karakol", foodTag: "cafe" },
  { id: 65, lat: 42.4885, lng: 78.397, type: "food", rating: 4, city: "karakol", foodTag: "market" },
  { id: 66, lat: 42.4912, lng: 78.3925, type: "food", rating: 4, city: "karakol", foodTag: "dessert" },
  { id: 67, lat: 42.155, lng: 77.355, type: "photo", rating: 5, city: "bokonbaevo" },
  { id: 68, lat: 42.12, lng: 77.6, type: "nature", rating: 4, city: "bokonbaevo" },
  { id: 69, lat: 42.18, lng: 77.2, type: "photo", rating: 5, city: "bokonbaevo" },
  { id: 70, lat: 42.115, lng: 77.1, type: "city", rating: 3, city: "bokonbaevo" },
  { id: 71, lat: 42.55, lng: 76.9, type: "photo", rating: 4, city: "bokonbaevo" },
  { id: 72, lat: 42.116, lng: 77.102, type: "food", rating: 3, city: "bokonbaevo", foodTag: "traditional" },
  { id: 73, lat: 42.114, lng: 77.099, type: "food", rating: 3, city: "bokonbaevo", foodTag: "market" },
  { id: 74, lat: 42.117, lng: 77.101, type: "food", rating: 3, city: "bokonbaevo", foodTag: "cafe" },
  { id: 75, lat: 42.215, lng: 75.755, type: "city", rating: 3, city: "kochkor" },
  { id: 76, lat: 42.216, lng: 75.756, type: "food", rating: 4, city: "kochkor", foodTag: "traditional" },
  { id: 77, lat: 42.214, lng: 75.754, type: "food", rating: 3, city: "kochkor", foodTag: "market" },
  { id: 78, lat: 42.2155, lng: 75.7555, type: "food", rating: 3, city: "kochkor", foodTag: "cafe" },
  { id: 79, lat: 41.83, lng: 75.15, type: "nature", rating: 5, city: "songkul" },
  { id: 80, lat: 41.84, lng: 75.14, type: "nature", rating: 5, city: "songkul" },
  { id: 81, lat: 41.835, lng: 75.16, type: "photo", rating: 5, city: "songkul" },
  { id: 82, lat: 41.832, lng: 75.145, type: "food", rating: 4, city: "songkul", foodTag: "traditional" },
  { id: 83, lat: 41.428, lng: 75.991, type: "city", rating: 3, city: "naryn" },
  { id: 84, lat: 40.82, lng: 75.29, type: "photo", rating: 5, city: "naryn" },
  { id: 85, lat: 40.65, lng: 76.35, type: "nature", rating: 4, city: "naryn" },
  { id: 86, lat: 41.429, lng: 75.992, type: "food", rating: 3, city: "naryn", foodTag: "traditional" },
  { id: 87, lat: 41.427, lng: 75.99, type: "food", rating: 3, city: "naryn", foodTag: "cafe" },
  { id: 88, lat: 41.4285, lng: 75.989, type: "food", rating: 3, city: "naryn", foodTag: "market" },
  { id: 89, lat: 41.4265, lng: 75.9915, type: "food", rating: 3, city: "naryn", foodTag: "shawarma" },
  { id: 90, lat: 40.529, lng: 72.782, type: "photo", rating: 5, city: "osh" },
  { id: 91, lat: 40.53, lng: 72.8, type: "city", rating: 3, city: "osh" },
  { id: 92, lat: 40.528, lng: 72.795, type: "city", rating: 4, city: "osh" },
  { id: 93, lat: 40.532, lng: 72.79, type: "city", rating: 4, city: "osh" },
  { id: 94, lat: 40.531, lng: 72.802, type: "food", rating: 4, city: "osh", foodTag: "market" },
  { id: 95, lat: 40.532, lng: 72.798, type: "food", rating: 4, city: "osh", foodTag: "traditional" },
  { id: 96, lat: 40.533, lng: 72.805, type: "food", rating: 4, city: "osh", foodTag: "traditional" },
  { id: 97, lat: 40.5295, lng: 72.801, type: "food", rating: 3, city: "osh", foodTag: "shawarma" },
  { id: 98, lat: 40.5305, lng: 72.796, type: "food", rating: 3, city: "osh", foodTag: "pizza" },
  { id: 99, lat: 40.5315, lng: 72.799, type: "food", rating: 4, city: "osh", foodTag: "cafe" },
  { id: 100, lat: 40.5285, lng: 72.797, type: "food", rating: 4, city: "osh", foodTag: "dessert" },
  { id: 101, lat: 40.5305, lng: 72.801, type: "food", rating: 4, city: "osh", foodTag: "market" },
  { id: 102, lat: 40.529, lng: 72.794, type: "food", rating: 3, city: "osh", foodTag: "rolls" },
  { id: 103, lat: 40.768, lng: 73.3, type: "city", rating: 4, city: "uzgen" },
  { id: 104, lat: 40.77, lng: 73.302, type: "city", rating: 3, city: "uzgen" },
  { id: 105, lat: 40.769, lng: 73.301, type: "food", rating: 3, city: "uzgen", foodTag: "traditional" },
  { id: 106, lat: 40.7685, lng: 73.299, type: "food", rating: 3, city: "uzgen", foodTag: "market" },
  { id: 107, lat: 40.7675, lng: 73.3005, type: "food", rating: 3, city: "uzgen", foodTag: "cafe" },
  { id: 108, lat: 40.933, lng: 73.002, type: "city", rating: 3, city: "jalalabad" },
  { id: 109, lat: 40.95, lng: 73.01, type: "nature", rating: 4, city: "jalalabad" },
  { id: 110, lat: 40.932, lng: 73.001, type: "food", rating: 4, city: "jalalabad", foodTag: "traditional" },
  { id: 111, lat: 40.934, lng: 73.003, type: "food", rating: 3, city: "jalalabad", foodTag: "shawarma" },
  { id: 112, lat: 40.9335, lng: 73.0005, type: "food", rating: 3, city: "jalalabad", foodTag: "cafe" },
  { id: 113, lat: 40.931, lng: 73.004, type: "food", rating: 3, city: "jalalabad", foodTag: "market" },
  { id: 114, lat: 40.9345, lng: 73.0015, type: "food", rating: 3, city: "jalalabad", foodTag: "pizza" },
  { id: 115, lat: 41.335, lng: 72.93, type: "nature", rating: 5, city: "arslanbob" },
  { id: 116, lat: 41.34, lng: 72.94, type: "photo", rating: 5, city: "arslanbob" },
  { id: 117, lat: 41.338, lng: 72.935, type: "nature", rating: 4, city: "arslanbob" },
  { id: 118, lat: 41.333, lng: 72.928, type: "city", rating: 3, city: "arslanbob" },
  { id: 119, lat: 41.336, lng: 72.932, type: "food", rating: 4, city: "arslanbob", foodTag: "traditional" },
  { id: 120, lat: 41.334, lng: 72.929, type: "food", rating: 3, city: "arslanbob", foodTag: "cafe" },
  { id: 121, lat: 41.3325, lng: 72.927, type: "food", rating: 3, city: "arslanbob", foodTag: "market" },
  { id: 122, lat: 42.522, lng: 72.242, type: "city", rating: 3, city: "talas" },
  { id: 123, lat: 42.525, lng: 72.25, type: "city", rating: 4, city: "talas" },
  { id: 124, lat: 42.4, lng: 72.1, type: "nature", rating: 4, city: "talas" },
  { id: 125, lat: 42.521, lng: 72.241, type: "food", rating: 3, city: "talas", foodTag: "traditional" },
  { id: 126, lat: 42.52, lng: 72.24, type: "food", rating: 3, city: "talas", foodTag: "market" },
  { id: 127, lat: 42.523, lng: 72.243, type: "food", rating: 3, city: "talas", foodTag: "cafe" },
  { id: 128, lat: 42.5225, lng: 72.244, type: "food", rating: 3, city: "talas", foodTag: "shawarma" },
  { id: 129, lat: 42.748, lng: 75.25, type: "city", rating: 4, city: "tokmok" },
  { id: 130, lat: 42.837, lng: 75.301, type: "city", rating: 3, city: "tokmok" },
  { id: 131, lat: 42.55, lng: 75.85, type: "nature", rating: 4, city: "tokmok" },
  { id: 132, lat: 42.836, lng: 75.3, type: "food", rating: 3, city: "tokmok", foodTag: "traditional" },
  { id: 133, lat: 42.747, lng: 75.249, type: "food", rating: 3, city: "tokmok", foodTag: "cafe" },
  { id: 134, lat: 42.835, lng: 75.302, type: "food", rating: 3, city: "tokmok", foodTag: "shawarma" },
  { id: 135, lat: 42.838, lng: 75.299, type: "food", rating: 3, city: "tokmok", foodTag: "market" },
  { id: 136, lat: 42.46, lng: 76.187, type: "city", rating: 3, city: "balykchy" },
  { id: 137, lat: 42.45, lng: 76.2, type: "nature", rating: 4, city: "balykchy" },
  { id: 138, lat: 42.461, lng: 76.188, type: "food", rating: 3, city: "balykchy", foodTag: "traditional" },
  { id: 139, lat: 42.459, lng: 76.186, type: "food", rating: 3, city: "balykchy", foodTag: "shawarma" },
  { id: 140, lat: 42.462, lng: 76.189, type: "food", rating: 3, city: "balykchy", foodTag: "market" },
  { id: 141, lat: 42.4605, lng: 76.1875, type: "food", rating: 3, city: "balykchy", foodTag: "cafe" },
  { id: 142, lat: 39.35, lng: 72.9, type: "alpine", rating: 2, city: "alay", elev: "~3600 m", diff: "base" },
  { id: 143, lat: 39.345, lng: 72.92, type: "alpine", rating: 1, city: "alay", elev: "7134 m", diff: "snow" },
  { id: 144, lat: 39.68, lng: 72.88, type: "nature", rating: 5, city: "alay" },
  { id: 145, lat: 39.36, lng: 72.91, type: "photo", rating: 4, city: "alay" },
  { id: 146, lat: 39.69, lng: 72.87, type: "city", rating: 3, city: "alay" },
  { id: 147, lat: 39.691, lng: 72.871, type: "food", rating: 3, city: "alay", foodTag: "traditional" },
  { id: 148, lat: 39.689, lng: 72.869, type: "food", rating: 3, city: "alay", foodTag: "cafe" },
  { id: 149, lat: 39.692, lng: 72.872, type: "food", rating: 3, city: "alay", foodTag: "market" },
  { id: 150, lat: 41.88, lng: 71.95, type: "nature", rating: 5, city: "sarychelek" },
  { id: 151, lat: 41.885, lng: 71.96, type: "photo", rating: 5, city: "sarychelek" },
  { id: 152, lat: 41.87, lng: 71.94, type: "nature", rating: 4, city: "sarychelek" },
  { id: 153, lat: 41.86, lng: 71.92, type: "food", rating: 3, city: "sarychelek", foodTag: "traditional" },
  { id: 154, lat: 41.855, lng: 71.915, type: "food", rating: 3, city: "sarychelek", foodTag: "cafe" },
  { id: 155, lat: 41.88, lng: 72.9, type: "nature", rating: 4, city: "toktogul" },
  { id: 156, lat: 41.87, lng: 72.94, type: "city", rating: 3, city: "toktogul" },
  { id: 157, lat: 41.89, lng: 72.88, type: "photo", rating: 4, city: "toktogul" },
  { id: 158, lat: 41.871, lng: 72.941, type: "food", rating: 3, city: "toktogul", foodTag: "traditional" },
  { id: 159, lat: 41.869, lng: 72.939, type: "food", rating: 3, city: "toktogul", foodTag: "shawarma" },
  { id: 160, lat: 41.872, lng: 72.942, type: "food", rating: 3, city: "toktogul", foodTag: "cafe" },
  { id: 161, lat: 41.868, lng: 72.938, type: "food", rating: 3, city: "toktogul", foodTag: "market" },
  { id: 162, lat: 41.49, lng: 71.75, type: "city", rating: 3, city: "kerben" },
  { id: 163, lat: 41.5, lng: 71.7, type: "nature", rating: 4, city: "kerben" },
  { id: 164, lat: 41.491, lng: 71.751, type: "food", rating: 3, city: "kerben", foodTag: "traditional" },
  { id: 165, lat: 41.489, lng: 71.749, type: "food", rating: 3, city: "kerben", foodTag: "market" },
  { id: 166, lat: 41.4905, lng: 71.7505, type: "food", rating: 3, city: "kerben", foodTag: "cafe" },
  { id: 167, lat: 41.492, lng: 71.752, type: "food", rating: 3, city: "kerben", foodTag: "shawarma" },
  { id: 168, lat: 40.062, lng: 70.819, type: "city", rating: 3, city: "batken" },
  { id: 169, lat: 40.0, lng: 70.7, type: "nature", rating: 4, city: "batken" },
  { id: 170, lat: 40.063, lng: 70.82, type: "food", rating: 3, city: "batken", foodTag: "traditional" },
  { id: 171, lat: 40.061, lng: 70.818, type: "food", rating: 3, city: "batken", foodTag: "market" },
  { id: 172, lat: 40.0625, lng: 70.8195, type: "food", rating: 3, city: "batken", foodTag: "cafe" },
  { id: 173, lat: 40.064, lng: 70.821, type: "food", rating: 3, city: "batken", foodTag: "shawarma" },
  { id: 174, lat: 42.7, lng: 74.9, type: "nature", rating: 4, city: "bishkek" },
  { id: 175, lat: 42.72, lng: 74.95, type: "nature", rating: 4, city: "bishkek" },
  { id: 176, lat: 42.2, lng: 73.9, type: "nature", rating: 4, city: "bishkek" },
  { id: 177, lat: 42.874, lng: 74.604, type: "food", rating: 4, city: "bishkek", foodTag: "traditional" },
  { id: 178, lat: 42.8755, lng: 74.609, type: "food", rating: 4, city: "bishkek", foodTag: "cafe" },
  { id: 179, lat: 42.872, lng: 74.603, type: "food", rating: 3, city: "bishkek", foodTag: "dessert" },
  { id: 180, lat: 42.87, lng: 74.61, type: "food", rating: 3, city: "bishkek", foodTag: "pizza" },
  { id: 181, lat: 42.868, lng: 74.608, type: "food", rating: 3, city: "bishkek", foodTag: "rolls" },
  { id: 182, lat: 42.32, lng: 78.35, type: "nature", rating: 4, city: "karakol" },
  { id: 183, lat: 40.535, lng: 72.81, type: "city", rating: 3, city: "osh" },
  { id: 184, lat: 42.66, lng: 77.05, type: "photo", rating: 4, city: "cholpon" },
  { id: 185, lat: 42.8735, lng: 74.5918, type: "food", rating: 5, city: "bishkek", foodTag: "traditional" },
  { id: 186, lat: 42.5506, lng: 74.4928, type: "food", rating: 3, city: "alaarcha", foodTag: "shawarma" },
  { id: 187, lat: 42.6478, lng: 77.0826, type: "food", rating: 5, city: "cholpon", foodTag: "cafe" },
  { id: 188, lat: 42.4859, lng: 78.3937, type: "food", rating: 3, city: "karakol", foodTag: "market" },
  { id: 189, lat: 42.1131, lng: 77.1182, type: "city", rating: 5, city: "bokonbaevo" },
  { id: 190, lat: 42.2138, lng: 75.7498, type: "city", rating: 4, city: "kochkor" },
  { id: 191, lat: 41.4335, lng: 75.9852, type: "photo", rating: 3, city: "naryn" },
  { id: 192, lat: 40.532, lng: 72.803, type: "nature", rating: 5, city: "osh" },
  { id: 193, lat: 40.7689, lng: 73.2953, type: "food", rating: 4, city: "uzgen", foodTag: "traditional" },
  { id: 194, lat: 40.9285, lng: 73.0029, type: "food", rating: 4, city: "jalalabad", foodTag: "shawarma" },
  { id: 195, lat: 41.334, lng: 72.9265, type: "food", rating: 5, city: "arslanbob", foodTag: "cafe" },
  { id: 196, lat: 42.5154, lng: 72.241, type: "food", rating: 4, city: "talas", foodTag: "market" },
  { id: 197, lat: 42.8441, lng: 75.2927, type: "city", rating: 3, city: "tokmok" },
  { id: 198, lat: 42.4555, lng: 76.188, type: "city", rating: 3, city: "balykchy" },
  { id: 199, lat: 41.8289, lng: 75.1454, type: "photo", rating: 5, city: "songkul" },
  { id: 200, lat: 39.6776, lng: 72.8788, type: "nature", rating: 5, city: "alay" },
  { id: 201, lat: 41.8793, lng: 71.9455, type: "food", rating: 4, city: "sarychelek", foodTag: "traditional" },
  { id: 202, lat: 41.8771, lng: 72.9351, type: "food", rating: 5, city: "toktogul", foodTag: "shawarma" },
  { id: 203, lat: 41.4918, lng: 71.7541, type: "food", rating: 5, city: "kerben", foodTag: "cafe" },
  { id: 204, lat: 40.0628, lng: 70.8201, type: "food", rating: 3, city: "batken", foodTag: "market" },
  { id: 205, lat: 42.8689, lng: 74.594, type: "city", rating: 3, city: "bishkek" },
  { id: 206, lat: 42.5532, lng: 74.4859, type: "city", rating: 5, city: "alaarcha" },
  { id: 207, lat: 42.6518, lng: 77.0766, type: "photo", rating: 5, city: "cholpon" },
  { id: 208, lat: 42.49, lng: 78.39, type: "nature", rating: 4, city: "karakol" },
  { id: 209, lat: 42.1067, lng: 77.1216, type: "food", rating: 3, city: "bokonbaevo", foodTag: "traditional" },
  { id: 210, lat: 42.2143, lng: 75.7546, type: "food", rating: 4, city: "kochkor", foodTag: "shawarma" },
];

const INTEREST_OPTS = ["city", "photo", "nature", "alpine", "food", "traditional", "cafe"];

let lang = "en";
let currentFilter = "all";
let foodSub = "all";
let cityFilter = "all";
let listMode = "filter";
let map, markers = {}, group;
let user = loadUser();

function t() { return i18n[lang]; }
function stars(n) { return "★".repeat(n) + "☆".repeat(5 - n); }
function cityName(key) { return lang === "ru" ? (CITIES_RU[key] || key) : (CITIES[key] || key); }

function loadUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const u = JSON.parse(raw);
    u.favorites = Array.isArray(u.favorites) ? u.favorites : [];
    u.interests = Array.isArray(u.interests) ? u.interests : [];
    return u;
  } catch (e) { return null; }
}
function saveUser() {
  if (!user) localStorage.removeItem(STORAGE_KEY);
  else localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
}

function markerColor(meta) {
  if (meta.type === "alpine") return "#a78bfa";
  if (meta.type === "photo") return "#fb923c";
  if (meta.type === "food") return "#f43f5e";
  if (meta.rating >= 5) return "#22c55e";
  if (meta.rating >= 4) return "#3b82f6";
  return "#f59e0b";
}
function makeIcon(meta) {
  const color = markerColor(meta);
  return L.divIcon({
    className: "",
    html: `<div style="width:26px;height:26px;border-radius:50%;background:${color};border:2px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.4);display:flex;align-items:center;justify-content:center;font:700 11px/1 system-ui;color:#fff">${meta.rating}</div>`,
    iconSize: [26, 26], iconAnchor: [13, 13], popupAnchor: [0, -12]
  });
}
function getText(id) { return t().spots[id] || { name: "?", desc: "", tip: "" }; }
function isFav(id) { return !!(user && user.favorites.includes(id)); }
function toggleFav(id) {
  if (!user) { openAccount(); return; }
  const i = user.favorites.indexOf(id);
  if (i >= 0) user.favorites.splice(i, 1); else user.favorites.push(id);
  saveUser(); renderList(); updateAccountBar();
}

function badgeClass(type) {
  const map = {
    city: "bg-sky-500/20 text-sky-300",
    nature: "bg-emerald-500/20 text-emerald-300",
    photo: "bg-orange-500/20 text-orange-300",
    alpine: "bg-violet-500/20 text-violet-300",
    food: "bg-rose-500/20 text-rose-300"
  };
  return map[type] || "bg-slate-500/20 text-slate-300";
}

function popupHtml(meta) {
  const s = getText(meta.id);
  const badge = t().badge[meta.type] || meta.type;
  let extra = `<div class="text-[11px] text-sky-300/90 mt-1">${cityName(meta.city)}</div>`;
  if (meta.elev) extra += `<div class="text-[11px] text-violet-300 mt-0.5">${meta.elev}${meta.diff ? " · " + meta.diff : ""}</div>`;
  if (meta.foodTag) extra += `<div class="text-[11px] text-rose-300 mt-0.5">${(t().foodSubs[meta.foodTag] || meta.foodTag)}</div>`;
  return `<div>
    <div class="font-bold text-[15px] mb-1">${s.name}</div>
    <div class="text-amber-400 text-sm mb-1.5">${stars(meta.rating)} <span class="text-slate-400 text-xs">${t().mobileLabel}</span></div>
    <span class="inline-block text-[10px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded ${badgeClass(meta.type)}">${badge}</span>
    ${extra}
    <p class="text-slate-300 text-[13px] mt-2 mb-1">${s.desc}</p>
    <p class="text-slate-400 text-xs">💡 ${s.tip}</p>
  </div>`;
}

function createMarker(meta) {
  const m = L.marker([meta.lat, meta.lng], { icon: makeIcon(meta) });
  m.bindPopup(popupHtml(meta), { maxWidth: 300 });
  m.on("click", () => highlightCard(meta.id));
  markers[meta.id] = m;
  return m;
}

function matchesFilter(meta) {
  if (listMode === "fav") return isFav(meta.id);
  if (listMode === "rec") return getRecommendations().some(r => r.id === meta.id);
  if (cityFilter !== "all" && meta.city !== cityFilter) return false;
  if (currentFilter === "all") return true;
  if (currentFilter !== meta.type) return false;
  if (currentFilter === "food" && foodSub !== "all") return meta.foodTag === foodSub;
  return true;
}

function getRecommendations() {
  if (!user) return [];
  const interests = user.interests || [];
  const favIds = user.favorites || [];
  const favTypes = new Set();
  favIds.forEach(id => {
    const m = spotsMeta.find(s => s.id === id);
    if (m) { favTypes.add(m.type); if (m.foodTag) favTypes.add(m.foodTag); if (m.city) favTypes.add(m.city); }
  });
  return spotsMeta.map(meta => {
    if (favIds.includes(meta.id)) return { meta, score: -1 };
    let score = 0;
    if (interests.includes(meta.type)) score += 3;
    if (meta.foodTag && interests.includes(meta.foodTag)) score += 3;
    if (favTypes.has(meta.type)) score += 2;
    if (meta.foodTag && favTypes.has(meta.foodTag)) score += 2;
    if (favTypes.has(meta.city)) score += 2;
    if (meta.rating >= 5) score += 1;
    return { meta, score };
  }).filter(x => x.score > 0).sort((a, b) => b.score - a.score).slice(0, 15).map(x => x.meta);
}

function filteredMeta() { return spotsMeta.filter(matchesFilter); }

function renderFilters() {
  const f = t().filters;
  const el = document.getElementById("filters");
  const keys = ["all", "city", "photo", "nature", "alpine", "food"];
  const base = "px-2.5 py-1.5 rounded-full text-[11px] font-semibold border transition whitespace-nowrap";
  const idle = "border-line bg-surface-card text-muted hover:border-sky-500 hover:text-slate-100";
  const active = "border-sky-500 bg-sky-500 text-white";
  el.innerHTML = keys.map(k => {
    const on = listMode === "filter" && currentFilter === k;
    return `<button type="button" data-filter="${k}" class="${base} ${on ? active : idle}">${f[k]}</button>`;
  }).join("");
  el.querySelectorAll("button").forEach(btn => {
    btn.onclick = () => {
      listMode = "filter";
      currentFilter = btn.dataset.filter;
      foodSub = "all";
      renderFilters(); renderSubfilters(); renderCityFilters(); renderList(); updateMarkersVisibility();
    };
  });
}

function renderCityFilters() {
  const el = document.getElementById("cityfilters");
  const keys = ["all", ...Object.keys(CITIES)];
  const base = "px-2.5 py-1.5 rounded-full text-[11px] font-semibold border transition whitespace-nowrap";
  const idle = "border-line bg-surface-card text-muted hover:border-sky-500 hover:text-slate-100";
  const active = "border-sky-400 bg-sky-400 text-white";
  el.innerHTML = `<span class="text-[11px] text-muted font-semibold mr-1">${t().cityFilter}:</span>` + keys.map(k => {
    const label = k === "all" ? t().cityAll : cityName(k);
    const on = cityFilter === k;
    return `<button type="button" data-city="${k}" class="${base} ${on ? active : idle}">${label}</button>`;
  }).join("");
  el.querySelectorAll("button").forEach(btn => {
    btn.onclick = () => {
      listMode = "filter";
      cityFilter = btn.dataset.city;
      renderCityFilters(); renderList(); updateMarkersVisibility();
    };
  });
}

function renderSubfilters() {
  const el = document.getElementById("subfilters");
  if (listMode !== "filter" || currentFilter !== "food") {
    el.classList.add("hidden"); el.innerHTML = ""; return;
  }
  el.classList.remove("hidden");
  const subs = t().foodSubs;
  const keys = ["all", "traditional", "shawarma", "pizza", "rolls", "cafe", "dessert", "market"];
  const base = "px-2.5 py-1.5 rounded-full text-[11px] font-semibold border transition whitespace-nowrap";
  const idle = "border-line bg-surface-card text-muted hover:border-sky-500 hover:text-slate-100";
  const active = "border-rose-500 bg-rose-500 text-white";
  el.innerHTML = keys.map(k => {
    const on = foodSub === k;
    return `<button type="button" data-sub="${k}" class="${base} ${on ? active : idle}">${subs[k]}</button>`;
  }).join("");
  el.querySelectorAll("button").forEach(btn => {
    btn.onclick = () => { foodSub = btn.dataset.sub; renderSubfilters(); renderList(); updateMarkersVisibility(); };
  });
}

function renderList() {
  const list = document.getElementById("spot-list");
  let items = listMode === "rec" ? getRecommendations() : filteredMeta();
  if (!items.length) {
    list.innerHTML = `<div class="text-center text-muted text-sm py-8 px-3">${listMode === "rec" ? t().recEmpty : t().empty}</div>`;
    return;
  }
  const left = {
    city: "border-l-sky-500",
    nature: "border-l-emerald-500",
    photo: "border-l-orange-400",
    alpine: "border-l-violet-400",
    food: "border-l-rose-500"
  };
  list.innerHTML = items.map(meta => {
    const s = getText(meta.id);
    const badge = t().badge[meta.type] || meta.type;
    const elev = meta.elev ? `<span class="text-muted">${meta.elev}</span>` : "";
    const ftag = meta.foodTag && t().foodSubs[meta.foodTag]
      ? `<span class="text-[10px] text-rose-300 bg-rose-500/15 px-1.5 py-0.5 rounded ml-1">${t().foodSubs[meta.foodTag]}</span>` : "";
    const favOn = isFav(meta.id);
    return `<div class="spot-card mb-2 rounded-xl border border-line bg-surface-card hover:bg-surface-hover cursor-pointer transition border-l-[3px] ${left[meta.type] || "border-l-transparent"} p-3" data-id="${meta.id}">
      <div class="flex items-start justify-between gap-2 mb-1">
        <strong class="text-sm font-semibold leading-snug">${s.name}</strong>
        <span class="flex items-center gap-1.5 shrink-0">
          <span class="text-[10px] font-bold uppercase tracking-wide px-1.5 py-0.5 rounded ${badgeClass(meta.type)}">${badge}</span>
          <button type="button" class="fav-btn text-base leading-none ${favOn ? "text-amber-400" : "text-muted"}" data-fav="${meta.id}">★</button>
        </span>
      </div>
      <div class="text-amber-400 text-xs mb-1.5">${stars(meta.rating)} <span class="text-muted font-medium">${t().mobileLabel}</span> ${elev}${ftag}
        <span class="text-muted">· ${cityName(meta.city)}</span></div>
      <p class="text-xs text-slate-300 mb-1">${s.desc}</p>
      <p class="text-[11px] text-muted border-t border-dashed border-line pt-1.5 mt-1">💡 ${s.tip}</p>
    </div>`;
  }).join("");
  list.querySelectorAll(".spot-card").forEach(card => {
    card.onclick = (e) => {
      if (e.target.closest(".fav-btn")) return;
      const id = +card.dataset.id;
      const meta = spotsMeta.find(s => s.id === id);
      if (!meta) return;
      map.setView([meta.lat, meta.lng], cityFilter !== "all" ? 12 : (meta.type === "alpine" ? 11 : 12), { animate: true });
      markers[id]?.openPopup();
      highlightCard(id);
    };
  });
  list.querySelectorAll(".fav-btn").forEach(btn => {
    btn.onclick = (e) => { e.stopPropagation(); toggleFav(+btn.dataset.fav); };
  });
}

function highlightCard(id) {
  document.querySelectorAll(".spot-card").forEach(c => {
    const on = +c.dataset.id === id;
    c.classList.toggle("ring-1", on);
    c.classList.toggle("ring-sky-500/40", on);
    c.classList.toggle("bg-surface-hover", on);
  });
  const active = document.querySelector(`.spot-card[data-id="${id}"]`);
  if (active) active.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function updateMarkersVisibility() {
  group.clearLayers();
  filteredMeta().forEach(meta => { if (markers[meta.id]) group.addLayer(markers[meta.id]); });
  if (group.getLayers().length) {
    try { map.fitBounds(group.getBounds().pad(0.18)); } catch (e) {}
  }
}

function updateAccountBar() {
  const bar = document.getElementById("account-bar");
  const btn = document.getElementById("account-btn");
  if (!user) { bar.classList.add("hidden"); btn.classList.remove("border-sky-500", "bg-sky-500/15"); return; }
  bar.classList.remove("hidden"); btn.classList.add("border-sky-500", "bg-sky-500/15");
  bar.innerHTML = `<span>${t().accBar}, <strong class="text-slate-100">${escapeHtml(user.name || "User")}</strong> · ★ ${user.favorites.length}</span>
    <span class="flex gap-1.5"><button type="button" id="bar-fav" class="px-2.5 py-1 rounded-lg bg-sky-500/15 text-sky-300 text-[11px] font-semibold">${t().accFav}</button>
    <button type="button" id="bar-rec" class="px-2.5 py-1 rounded-lg bg-sky-500/15 text-sky-300 text-[11px] font-semibold">${t().accRec}</button></span>`;
  document.getElementById("bar-fav").onclick = () => { listMode = "fav"; renderFilters(); renderSubfilters(); renderList(); updateMarkersVisibility(); };
  document.getElementById("bar-rec").onclick = () => { listMode = "rec"; renderFilters(); renderSubfilters(); renderList(); updateMarkersVisibility(); };
}
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function openAccount() { document.getElementById("account-overlay").classList.remove("hidden"); refreshAccountPanel(); }
function closeAccount() { document.getElementById("account-overlay").classList.add("hidden"); }

function refreshAccountPanel() {
  const d = t();
  document.getElementById("acc-title").textContent = d.accTitle;
  const guest = document.getElementById("acc-guest");
  const usr = document.getElementById("acc-user");
  if (!user) {
    guest.classList.remove("hidden"); usr.classList.add("hidden");
    document.getElementById("acc-intro").textContent = d.accIntro;
    document.getElementById("acc-name-label").textContent = d.accName;
    document.getElementById("acc-int-label").textContent = d.accInt;
    document.getElementById("acc-save").textContent = d.accSave;
    const chips = document.getElementById("interest-chips");
    const labels = { city: d.filters.city, photo: d.filters.photo, nature: d.filters.nature, alpine: d.filters.alpine, food: d.filters.food, traditional: d.foodSubs.traditional, cafe: d.foodSubs.cafe };
    chips.innerHTML = INTEREST_OPTS.map(k => `<button type="button" data-int="${k}" class="px-2.5 py-1 rounded-full text-[11px] font-semibold border border-line bg-surface-soft text-muted hover:border-sky-500">${labels[k] || k}</button>`).join("");
    const selected = new Set();
    chips.querySelectorAll("button").forEach(b => {
      b.onclick = () => {
        const on = b.classList.toggle("bg-sky-500/20");
        b.classList.toggle("border-sky-500", on);
        b.classList.toggle("text-sky-300", on);
        b.classList.toggle("text-muted", !on);
        if (on) selected.add(b.dataset.int); else selected.delete(b.dataset.int);
        chips._selected = selected;
      };
    });
    chips._selected = selected;
    document.getElementById("acc-save").onclick = () => {
      const name = (document.getElementById("acc-name").value || "").trim() || "Traveler";
      user = { name, favorites: [], interests: [...(document.getElementById("interest-chips")._selected || [])] };
      saveUser(); refreshAccountPanel(); updateAccountBar();
    };
  } else {
    guest.classList.add("hidden"); usr.classList.remove("hidden");
    document.getElementById("acc-hello").textContent = d.accHello.replace("{name}", user.name || "User");
    document.getElementById("acc-meta").textContent = d.accMeta.replace("{n}", String(user.favorites.length));
    document.getElementById("acc-show-fav").textContent = d.accFav;
    document.getElementById("acc-show-rec").textContent = d.accRec;
    document.getElementById("acc-logout").textContent = d.accReset;
    document.getElementById("acc-show-fav").onclick = () => { closeAccount(); listMode = "fav"; renderFilters(); renderList(); updateMarkersVisibility(); };
    document.getElementById("acc-show-rec").onclick = () => { closeAccount(); listMode = "rec"; renderFilters(); renderList(); updateMarkersVisibility(); };
    document.getElementById("acc-logout").onclick = () => { user = null; saveUser(); listMode = "filter"; refreshAccountPanel(); updateAccountBar(); renderList(); };
  }
}

function applyLang() {
  const d = t();
  document.getElementById("title").textContent = d.title;
  document.getElementById("subtitle").textContent = d.subtitle;
  document.getElementById("legend").innerHTML = d.legend;
  document.querySelectorAll(".lang-btn").forEach(b => b.setAttribute("data-active", b.dataset.lang === lang ? "true" : "false"));
  spotsMeta.forEach(meta => markers[meta.id]?.setPopupContent(popupHtml(meta)));
  renderFilters(); renderSubfilters(); renderCityFilters(); renderList(); updateAccountBar();
}

function init() {
  map = L.map("map", { center: [41.5, 74.7], zoom: 7, zoomControl: true });
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", { attribution: "&copy; OpenStreetMap", maxZoom: 18 }).addTo(map);
  group = L.featureGroup();
  spotsMeta.forEach(meta => { createMarker(meta); group.addLayer(markers[meta.id]); });
  group.addTo(map);
  map.fitBounds(group.getBounds().pad(0.12));
  document.querySelectorAll(".lang-btn").forEach(btn => { btn.onclick = () => { lang = btn.dataset.lang; applyLang(); }; });
  document.getElementById("account-btn").onclick = openAccount;
  document.getElementById("close-account").onclick = closeAccount;
  document.getElementById("account-overlay").onclick = (e) => { if (e.target.id === "account-overlay") closeAccount(); };
  applyLang();
}
document.addEventListener("DOMContentLoaded", init);
