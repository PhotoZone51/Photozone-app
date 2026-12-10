/* Kyrgyzstan full map + food tabs + account */
const STORAGE_KEY = "kg_map_user_v1";

const i18n = {
  en: {
    title: "📸 Kyrgyzstan",
    subtitle: "Photo • Peaks • Nature • Food — full country",
    legend: "<strong>Mobile ★</strong> 1=hard · 5=phone-friendly · Open a tab to hide the rest · 👤 account = favourites & tips",
    filters: { all: "All", city: "City", photo: "Photo", nature: "Nature", alpine: "Alpine", food: "Food" },
    foodSubs: {
      all: "All food",
      traditional: "Traditional",
      shawarma: "Shawarma",
      pizza: "Pizza",
      rolls: "Rolls / sushi",
      cafe: "Cafe / coffee",
      dessert: "Dessert",
      market: "Market food"
    },
    mobileLabel: "mobile",
    badge: { city: "city", nature: "nature", photo: "photo", alpine: "alpine", food: "food" },
    accTitle: "Your account",
    accIntro: "Save favourites and interests. Data stays only on this device (no server).",
    accName: "Your name",
    accInt: "What do you like?",
    accSave: "Save profile",
    accHello: "Hi, {name}!",
    accMeta: "{n} favourites · interests saved",
    accFav: "★ My favourites",
    accRec: "✨ Recommended for you",
    accReset: "Reset profile",
    accBar: "Signed in as",
    empty: "Nothing in this tab.",
    recEmpty: "Add interests or favourites to get recommendations.",
    spots: {}
  },
  ru: {
    title: "📸 Кыргызстан",
    subtitle: "Фото • Пики • Природа • Еда — вся страна",
    legend: "<strong>★ моб.</strong> 1=сложно · 5=удобно для телефона · Вкладка скрывает остальное · 👤 аккаунт = избранное",
    filters: { all: "Все", city: "Город", photo: "Фото", nature: "Природа", alpine: "Альп", food: "Еда" },
    foodSubs: {
      all: "Вся еда",
      traditional: "Традиционная",
      shawarma: "Шаурма",
      pizza: "Пицца",
      rolls: "Роллы / суши",
      cafe: "Кафе / кофе",
      dessert: "Десерты",
      market: "Еда с базара"
    },
    mobileLabel: "моб.",
    badge: { city: "город", nature: "природа", photo: "фото", alpine: "альп", food: "еда" },
    accTitle: "Аккаунт",
    accIntro: "Избранное и интересы. Данные только на этом устройстве (без сервера).",
    accName: "Ваше имя",
    accInt: "Что вам интересно?",
    accSave: "Сохранить профиль",
    accHello: "Привет, {name}!",
    accMeta: "Избранное: {n} · интересы сохранены",
    accFav: "★ Моё избранное",
    accRec: "✨ Рекомендации для вас",
    accReset: "Сбросить профиль",
    accBar: "Вы вошли как",
    empty: "В этой вкладке пока пусто.",
    recEmpty: "Добавьте интересы или избранное для рекомендаций.",
    spots: {}
  }
};

// ---- EN texts ----
Object.assign(i18n.en.spots, {
  1: { name: "Ala-Too Square", desc: "Main square of Bishkek: Manas, flagpole, museum. Open space with mountain backdrop on clear days.", tip: "Golden hour or flag ceremony. Excellent for phones." },
  2: { name: "Oak Park", desc: "Central park with sculpture garden and soft light under trees.", tip: "Morning or late afternoon for portraits." },
  3: { name: "Victory Square", desc: "Yurt monument and eternal flame. Strong geometry.", tip: "Evening lights work well." },
  4: { name: "Panfilov Park & Ferris Wheel", desc: "Park with elevated city and mountain views from the wheel.", tip: "Sunset ride for unique angles." },
  5: { name: "Osh Bazaar (Bishkek)", desc: "Spices, produce, chaos and colour. Best street photography in the capital.", tip: "Go early. Use HDR carefully." },
  6: { name: "South hills viewpoint", desc: "Full Bishkek + Ala-Too panorama from the southern hills.", tip: "Sunrise/sunset. 5★ mobile." },
  7: { name: "Chunkurchak", desc: "Mountain zone ~40–50 min from city. Ridges and viewpoints.", tip: "Clear days give sharp layers." },
  8: { name: "Ala-Archa Alplager", desc: "Park base ~2100 m. River, spruce, start of all trails.", tip: "Easy access, dramatic scale." },
  9: { name: "Ak-Sai Waterfall", desc: "Popular day hike. Forest, meadows, cascade ~2860 m.", tip: "Daylight is phone-friendly." },
  10: { name: "Broken Heart Rock (Ala-Archa)", desc: "Iconic split rock on the Ak-Sai trail.", tip: "Side light, mid-morning or late day." },
  11: { name: "Ala-Archa River Trail", desc: "Easy riverside walk with wide valley views.", tip: "Top mobile-friendly nature near the city." },
  12: { name: "Racek Hut", desc: "Climbers’ hut ~3370 m at Ak-Sai glacier edge.", tip: "Base for most peaks. Overnight for alpine starts." },
  13: { name: "Korona Hut", desc: "Higher hut ~3800 m on the moraine. Base for Korona towers.", tip: "Glacier approach. Gear often needed." },
  14: { name: "Peak Uchitel", desc: "~4530 m. Classic 1B training peak with big cirque views.", tip: "From Racek. Good acclimatisation." },
  15: { name: "Peak Boks", desc: "~4240 m. Glacier + scree. ~1B–2A.", tip: "Day climb from Racek." },
  16: { name: "Peak Korona", desc: "Towers up to ~4860 m. Signature Ala-Archa peak. Routes 2A–6A.", tip: "Technical for higher towers." },
  17: { name: "Peak Free Korea", desc: "~4750 m. Famous north face. Serious alpine routes.", tip: "Experienced climbers only." },
  18: { name: "Peak Semenov-Tian-Shansky", desc: "Highest in the range ~4895 m. Long serious routes.", tip: "Expedition style." },
  19: { name: "Adygene valley", desc: "Quieter side valley. Lake, trails, Peak Adygene ~4350 m.", tip: "Less crowded hiking." },
  20: { name: "Ak-Sai glacier viewpoint", desc: "Ice and peak amphitheatre near Racek.", tip: "Strong photo zone. Watch crevasses." },
  21: { name: "Cafe Faiza", desc: "Legendary lagman, plov, manty, samsa. Huge portions, local prices.", tip: "Lunch rush — worth the wait. Cash often." },
  22: { name: "Navat", desc: "Traditional chain: beshbarmak, plov, ethno décor.", tip: "Good for groups. Several branches." },
  23: { name: "Supara Ethno Complex", desc: "Yurts, national cuisine, cultural show outside the centre.", tip: "Book evenings. Great photos + food." },
  24: { name: "SIERRA Coffee", desc: "Coffee, breakfast, brunch. Several locations.", tip: "Reliable stop between sightseeing." },
  25: { name: "State Historical Museum", desc: "Main museum on Ala-Too Square.", tip: "Pair with the square." },
  26: { name: "Bishkek Central Mosque", desc: "Large modern mosque. Strong architecture.", tip: "Modest dress. Exterior is very photogenic." },
  27: { name: "Frunze Museum", desc: "Small Soviet-era house museum.", tip: "Quick visit. Dim inside." },
  28: { name: "Cholpon-Ata & Rukh Ordo", desc: "North shore beach and open-air cultural centre.", tip: "Sunrise over the lake is magic." },
  29: { name: "Cholpon-Ata petroglyphs", desc: "Ancient rock carvings with lake backdrop.", tip: "Morning light on the stones." },
  30: { name: "Grigorievka Gorge", desc: "North-shore valley: river, spruce, meadows.", tip: "Easy access, strong colours." },
  31: { name: "Semenovka Gorge", desc: "Waterfalls and forest next to Grigorievka.", tip: "Combine both gorges in one day." },
  32: { name: "Karakol", desc: "Eastern Issyk-Kul hub. Cathedral, Dungan mosque, bazaar, trek base.", tip: "Walk the historic centre." },
  33: { name: "Holy Trinity Cathedral", desc: "Colourful wooden Orthodox church in Karakol.", tip: "Soft exterior light." },
  34: { name: "Dungan Mosque", desc: "Wooden Chinese-style mosque, traditionally without nails.", tip: "Great detail shots. Modest dress." },
  35: { name: "Jeti-Oguz (Seven Bulls)", desc: "Famous red sandstone cliffs near Karakol.", tip: "Late afternoon red light." },
  36: { name: "Broken Heart (Jeti-Oguz)", desc: "Heart-shaped red rock by the Seven Bulls.", tip: "Classic postcard angle." },
  37: { name: "Skazka Canyon", desc: "Colourful eroded canyon on the south shore.", tip: "Golden hour. 5★ mobile." },
  38: { name: "Barskoon waterfalls", desc: "Waterfalls and monuments in Barskoon valley.", tip: "Easy roadside stop." },
  39: { name: "Altyn-Arashan", desc: "Hot springs above Karakol. Pools, peaks, overnight stays.", tip: "4WD or hike. Pack layers." },
  40: { name: "Karakol valley / Kök-Jayik", desc: "Alpine meadows and ski area above Karakol.", tip: "Wide views in clear weather." },
  41: { name: "Song-Kul lake", desc: "Alpine lake ~3016 m. Yurts, horses, endless meadows.", tip: "Sunrise reflections. Nights are cold." },
  42: { name: "Song-Kul yurt camps", desc: "Stay with shepherds. Milky Way and horses at dusk.", tip: "Night sky is spectacular." },
  43: { name: "Kochkor", desc: "Gateway to Song-Kul. Felt workshops and homestays.", tip: "Arrange transport here." },
  44: { name: "Tash-Rabat", desc: "15th-c. stone caravanserai in a remote valley.", tip: "Soft morning or evening light." },
  45: { name: "Naryn", desc: "Mountain town on the river. Base for central routes.", tip: "Practical overnight stop." },
  46: { name: "Kel-Suu lake", desc: "High lake near the Chinese border. Seasonal access.", tip: "Check permits and road conditions." },
  47: { name: "Sulaiman-Too (Osh)", desc: "UNESCO sacred mountain in central Osh. City + valley views.", tip: "Climb for the panorama. Modest dress." },
  48: { name: "Osh Jayma Bazaar", desc: "One of Central Asia’s largest markets.", tip: "Go early. Ask before portraits." },
  49: { name: "Uzgen Minaret", desc: "11–12th c. Karakhanid brick tower and mausoleums.", tip: "Morning light on brick." },
  50: { name: "Arslanbob", desc: "Huge walnut forest, waterfalls, village life.", tip: "Soft forest light." },
  51: { name: "Arslanbob Big Waterfall", desc: "Main cascade in the forest area.", tip: "Watch slippery rocks." },
  52: { name: "Peak Lenin base camp", desc: "Alay plateau base for 7134 m Peak Lenin.", tip: "Acclimatise. Huge landscape scale." },
  53: { name: "Peak Lenin (7134 m)", desc: "Accessible 7000er of the Pamir / Trans-Alay.", tip: "Full expedition. Guides required." },
  54: { name: "Sary-Mogol / Alay valley", desc: "High valley with yurts and Lenin views.", tip: "Open space, dramatic light." },
  55: { name: "Sary-Chelek", desc: "UNESCO biosphere. Turquoise lake and forests.", tip: "Plan logistics — not a quick stop." },
  56: { name: "Toktogul reservoir", desc: "Large lake on the south road. Cliffs and water views.", tip: "Roadside viewpoints." },
  57: { name: "Burana Tower", desc: "11th-c. minaret near Tokmok + balbals. Easy from Bishkek.", tip: "Climb for steppe views." },
  58: { name: "Boom Gorge", desc: "Canyon on the road to Issyk-Kul.", tip: "Short safe stops only." },
  59: { name: "Karakol ashlyanfu", desc: "Cold Dungan noodle dish — local must-eat, especially morning.", tip: "Try for breakfast." },
  60: { name: "Osh plov (bazaar)", desc: "Southern plov and market food around Jayma.", tip: "Eat where locals queue at midday." },
  61: { name: "Philharmonic area", desc: "Monumental architecture and fountains in central Bishkek.", tip: "Evening lights." },
  62: { name: "Atatürk Park", desc: "Large park with lake and mountain views on clear days.", tip: "Relaxed golden-hour walks." },
  63: { name: "Frunze Restaurant", desc: "Modern Kyrgyz fine dining in Bishkek.", tip: "Reserve for dinner." },
  64: { name: "Arzu cafe", desc: "Modern cafe with Kyrgyz and international dishes.", tip: "Good daytime option." },
  65: { name: "Chicken Star", desc: "Korean-style casual restaurant on Erkindik.", tip: "Break from lagman." },
  66: { name: "Kulikovsky", desc: "Cakes, desserts and coffee — local chain.", tip: "Sweet break, several branches." },
  67: { name: "InLavash / shawarma spots", desc: "Fast lavash and shawarma. Budget, often late.", tip: "After evening walks." },
  68: { name: "Bosteri shore", desc: "Resort strip east of Cholpon-Ata.", tip: "Sunset lake shots." },
  69: { name: "Przhevalsky Museum", desc: "Explorer museum and park in Karakol.", tip: "Quiet historical stop." },
  70: { name: "Karakol lagman cafes", desc: "Hand-pulled lagman and Uyghur/Dungan dishes.", tip: "Ask locals for their favourite small place." },
  71: { name: "Issyk-Kul lakeside cafes", desc: "Simple fish, lagman, shashlik by the water.", tip: "Sunset dinners; quality varies." },
  72: { name: "Kochkor / Song-Kul meals", desc: "Homestay and yurt food: dairy, bread, simple lagman.", tip: "Support local families." },
  73: { name: "Osh centre", desc: "Southern city vibe: markets, mosques, Fergana influence.", tip: "Sulaiman-Too + bazaar fill a day." },
  74: { name: "Osh chaikhanas", desc: "Tea houses with lagman, manti, kebabs.", tip: "Choose busy local spots." },
  75: { name: "Arslanbob homestay food", desc: "Village home cooking, walnuts and honey in season.", tip: "Tell hosts about diet early." },
  76: { name: "Tulpar-Kol lakes", desc: "Lakes near Peak Lenin for acclimatisation and photos.", tip: "Reflections when calm." },
  77: { name: "Kegety / Issyk-Ata valleys", desc: "Day gorges near Bishkek when Ala-Archa is crowded.", tip: "Check roads after rain." },
  78: { name: "South shore quiet beaches", desc: "Less built-up Issyk-Kul south shore.", tip: "Empty-beach sunsets." },
  79: { name: "Eagle hunting demos", desc: "Seasonal eagle-hunter shows (by arrangement).", tip: "Always ask permission first." },
  80: { name: "Suusamyr valley", desc: "High pastures on the road south. Big sky and yurts.", tip: "Road-trip landscapes." },
  81: { name: "Pizza spots (Bishkek centre)", desc: "International and local pizzerias in the centre — casual dinner option.", tip: "Useful when the group wants familiar food." },
  82: { name: "Rolls & sushi (Bishkek)", desc: "Sushi/rolls cafes popular with locals and visitors.", tip: "Evening option; quality varies by place." },
  83: { name: "Navat / traditional Osh branch", desc: "Traditional Kyrgyz/Uzbek dishes in the south.", tip: "Beshbarmak and plov in ethno setting." },
  84: { name: "Karakol pizza & fast food", desc: "Simple pizza and fast options for trek rest days.", tip: "After long hikes when you want easy food." },
  85: { name: "Market samsa & snacks", desc: "Fresh samsa, bread and snacks at Osh and Karakol markets.", tip: "Best mid-morning when ovens are hot." }
});

Object.assign(i18n.ru.spots, {
  1: { name: "Площадь Ала-Тоо", desc: "Главная площадь Бишкека: Манас, флагшток, музей. В ясную погоду — горы на фоне.", tip: "Золотой час или церемония флага. Отлично для телефона." },
  2: { name: "Дубовый парк", desc: "Центральный парк, скульптуры, мягкий свет под деревьями.", tip: "Утро или поздний день для портретов." },
  3: { name: "Площадь Победы", desc: "Монумент-юрта и Вечный огонь. Сильная геометрия.", tip: "Вечерняя подсветка." },
  4: { name: "Парк Панфилова и колесо", desc: "Парк с колесом — виды на город и горы.", tip: "Закат с колеса." },
  5: { name: "Ошский базар (Бишкек)", desc: "Специи, продукты, хаос и цвет. Лучшая уличная съёмка столицы.", tip: "Идите рано. Аккуратно с HDR." },
  6: { name: "Южные холмы", desc: "Панорама Бишкека и Ала-Тоо с южных холмов.", tip: "Рассвет/закат. 5★ для телефона." },
  7: { name: "Чункурчак", desc: "Горная зона ~40–50 мин от города. Хребты и смотровые.", tip: "В ясную погоду резкие слои." },
  8: { name: "Ала-Арча Альплагерь", desc: "База парка ~2100 м. Река, ели, начало троп.", tip: "Лёгкий доступ, сильный масштаб." },
  9: { name: "Водопад Ак-Сай", desc: "Популярный дневной поход. Лес, луга, каскад ~2860 м.", tip: "Дневной свет удобен для телефона." },
  10: { name: "Скала «Разбитое сердце»", desc: "Знаменитая расколотая скала на тропе Ак-Сай.", tip: "Боковой свет утром или ближе к вечеру." },
  11: { name: "Тропа вдоль реки", desc: "Лёгкая прогулка с широкими видами долины.", tip: "Топ мобильной природы у города." },
  12: { name: "Хижина Рацека", desc: "Альпинистская хижина ~3370 м у ледника Ак-Сай.", tip: "База под вершины. Ночёвка перед выходами." },
  13: { name: "Хижина Короны", desc: "Выше ~3800 м на морене. База под башни Короны.", tip: "Ледник. Часто нужно снаряжение." },
  14: { name: "Пик Учитель", desc: "~4530 м. Классика 1Б с видами на цирк.", tip: "От Рацека. Хорошая акклиматизация." },
  15: { name: "Пик Бокс", desc: "~4240 м. Ледник + осыпь. ~1Б–2А.", tip: "День от Рацека." },
  16: { name: "Пик Корона", desc: "Башни до ~4860 м. Символ Ала-Арчи. 2А–6А.", tip: "Технично на верхних башнях." },
  17: { name: "Пик Свободная Корея", desc: "~4750 м. Северная стена. Серьёзные маршруты.", tip: "Только для опытных." },
  18: { name: "Пик Семёнова-Тян-Шанского", desc: "Высшая ~4895 м. Длинные маршруты.", tip: "Экспедиционный стиль." },
  19: { name: "Ущелье Адыгене", desc: "Более тихое ущелье. Озеро, тропы, пик ~4350 м.", tip: "Меньше людей." },
  20: { name: "Смотровая на ледник Ак-Сай", desc: "Лёд и амфитеатр вершин у Рацека.", tip: "Сильная фотозона. Осторожно с трещинами." },
  21: { name: "Кафе «Фаиза»", desc: "Легендарный лагман, плов, манты, самса. Большие порции.", tip: "Обед — очередь. Часто наличные." },
  22: { name: "Нават", desc: "Традиционная сеть: бешбармак, плов, этно-декор.", tip: "Удобно для компаний." },
  23: { name: "Этнокомплекс «Супара»", desc: "Юрты, кухня, программа за городом.", tip: "Бронируйте вечер. Еда + фото." },
  24: { name: "SIERRA Coffee", desc: "Кофе, завтраки, бранчи. Несколько точек.", tip: "Остановка между осмотром." },
  25: { name: "Исторический музей", desc: "Главный музей на Ала-Тоо.", tip: "Совмещайте с площадью." },
  26: { name: "Центральная мечеть", desc: "Большая современная мечеть. Сильная архитектура.", tip: "Скромная одежда. Фасад фотогеничен." },
  27: { name: "Музей Фрунзе", desc: "Небольшой дом-музей советской эпохи.", tip: "Быстрый визит. Внутри темновато." },
  28: { name: "Чолпон-Ата и Рух Ордо", desc: "Северный берег: пляж и культурный центр.", tip: "Рассвет над озером." },
  29: { name: "Петроглифы Чолпон-Аты", desc: "Древние рисунки на фоне озера.", tip: "Утренний свет." },
  30: { name: "Ущелье Григорьевка", desc: "Река, ели, луга северного берега.", tip: "Лёгкий доступ, сильные цвета." },
  31: { name: "Ущелье Семёновка", desc: "Водопады и лес рядом с Григорьевкой.", tip: "Можно совместить за день." },
  32: { name: "Каракол", desc: "Восточный хаб Иссык-Куля. Собор, мечеть, базар, база треков.", tip: "Прогулка по старому центру." },
  33: { name: "Свято-Троицкий собор", desc: "Яркий деревянный храм в Караколе.", tip: "Мягкий свет снаружи." },
  34: { name: "Дунганская мечеть", desc: "Деревянная мечеть в китайском стиле, без гвоздей.", tip: "Детали на телефон. Скромная одежда." },
  35: { name: "Джети-Огуз", desc: "Красные скалы у Каракола.", tip: "Поздний свет — глубокий красный." },
  36: { name: "«Разбитое сердце» (Джети-Огуз)", desc: "Скала-сердце у Семи быков.", tip: "Открыточный ракурс." },
  37: { name: "Каньон Сказка", desc: "Цветной каньон южного берега.", tip: "Золотой час. 5★ для телефона." },
  38: { name: "Водопады Барскоон", desc: "Водопады и памятники в долине Барскоон.", tip: "Лёгкая остановка у дороги." },
  39: { name: "Алтын-Арашан", desc: "Горячие источники выше Каракола.", tip: "4WD или пешком. Слои одежды." },
  40: { name: "Долина Каракол / Кёк-Джайык", desc: "Альпийские луга и лыжная зона.", tip: "Широкие виды в ясную погоду." },
  41: { name: "Озеро Сон-Куль", desc: "Озеро ~3016 м. Юрты, лошади, луга.", tip: "Рассветные отражения. Ночи холодные." },
  42: { name: "Юрты Сон-Куля", desc: "Ночёвка у пастухов. Млечный путь, лошади.", tip: "Ночное небо потрясающее." },
  43: { name: "Кочкор", desc: "Ворота к Сон-Кулю. Войлок, гостевые дома.", tip: "Здесь договаривайтесь о транспорте." },
  44: { name: "Таш-Рабат", desc: "Каменный караван-сарай XV в. в глухой долине.", tip: "Мягкий утренний или вечерний свет." },
  45: { name: "Нарын", desc: "Горный город на реке. База центральных маршрутов.", tip: "Практичная ночёвка." },
  46: { name: "Озеро Кель-Суу", desc: "Высокогорное озеро у границы. Сезонный доступ.", tip: "Проверяйте пропуска и дорогу." },
  47: { name: "Сулайман-Тоо (Ош)", desc: "Священная гора ЮНЕСКО. Виды на город и Фергану.", tip: "Подъём ради панорамы. Скромная одежда." },
  48: { name: "Базар Джайма (Ош)", desc: "Один из крупнейших рынков Центральной Азии.", tip: "Рано утром. Спрашивайте перед портретами." },
  49: { name: "Узгенский минарет", desc: "Кирпичная башня и мавзолеи XI–XII вв.", tip: "Утренний свет по кирпичу." },
  50: { name: "Арсланбоб", desc: "Ореховый лес, водопады, село.", tip: "Мягкий лесной свет." },
  51: { name: "Большой водопад Арсланбоба", desc: "Главный каскад в лесу.", tip: "Осторожно — скользко." },
  52: { name: "Базовый лагерь пика Ленина", desc: "Алайское плато, база под 7134 м.", tip: "Акклиматизация. Огромный масштаб." },
  53: { name: "Пик Ленина (7134 м)", desc: "Доступный семитысячник Памира.", tip: "Экспедиция. Нужны гиды." },
  54: { name: "Сары-Могол / Алай", desc: "Высокая долина с юртами и видами на Ленина.", tip: "Открытое пространство, драматичный свет." },
  55: { name: "Сары-Челек", desc: "Биосферный резерват. Бирюзовое озеро и леса.", tip: "Планируйте логистику." },
  56: { name: "Токтогульское водохранилище", desc: "Большое озеро на трассе на юг.", tip: "Смотровые у дороги." },
  57: { name: "Башня Бурана", desc: "Минарет XI в. у Токмака + балбалы.", tip: "Подъём — виды на степь." },
  58: { name: "Боомское ущелье", desc: "Каньон на дороге к Иссык-Кулю.", tip: "Только короткие безопасные остановки." },
  59: { name: "Ашлянфу в Караколе", desc: "Холодное дунганское блюдо — must-eat по утрам.", tip: "Попробуйте на завтрак." },
  60: { name: "Плов на базаре Оша", desc: "Южный плов и еда вокруг Джаймы.", tip: "Где очередь местных в обед." },
  61: { name: "Район Филармонии", desc: "Монументальная архитектура и фонтаны.", tip: "Вечерний свет." },
  62: { name: "Парк Ататюрка", desc: "Большой парк с озером и видами на горы.", tip: "Спокойные прогулки на закате." },
  63: { name: "Ресторан Frunze", desc: "Современная кыргызская кухня в Бишкеке.", tip: "Бронируйте ужин." },
  64: { name: "Кафе Arzu", desc: "Современное кафе: кыргызское и международное.", tip: "Удобно днём." },
  65: { name: "Chicken Star", desc: "Кафе в корейском стиле на Эркиндике.", tip: "Перерыв от лагмана." },
  66: { name: "Kulikovsky", desc: "Торты, десерты, кофе — местная сеть.", tip: "Сладкий перерыв." },
  67: { name: "InLavash / шаурма", desc: "Быстрый лаваш и шаурма. Бюджетно, часто допоздна.", tip: "После вечерних прогулок." },
  68: { name: "Бостери", desc: "Курортная полоса восточнее Чолпон-Аты.", tip: "Закаты над озером." },
  69: { name: "Музей Пржевальского", desc: "Музей исследователя и парк в Караколе.", tip: "Тихая историческая остановка." },
  70: { name: "Лагман-кафе Каракола", desc: "Лагман ручной тяги, уйгурская/дунганская кухня.", tip: "Спрашивайте у местных маленькое кафе." },
  71: { name: "Кафе у Иссык-Куля", desc: "Рыба, лагман, шашлык у воды.", tip: "Ужин на закате; качество разное." },
  72: { name: "Еда в Кочкоре и на Сон-Куле", desc: "Гостевые дома и юрты: молочка, хлеб, простой лагман.", tip: "Поддерживайте местные семьи." },
  73: { name: "Центр Оша", desc: "Южный город: рынки, мечети, ферганский колорит.", tip: "Сулайман-Тоо + базар — на день." },
  74: { name: "Чайханы Оша", desc: "Лагман, манты, шашлык в чайханах.", tip: "Людные местные точки." },
  75: { name: "Еда в Арсланбобе", desc: "Домашняя еда, сезонно орехи и мёд.", tip: "Сообщите о диете заранее." },
  76: { name: "Озёра Тулпар-Кёль", desc: "Озёра у пика Ленина для акклиматизации и фото.", tip: "Отражения в безветрие." },
  77: { name: "Кегеты / Иссык-Ата", desc: "Дневные ущелья у Бишкека, если людно в Ала-Арче.", tip: "После дождя проверяйте дорогу." },
  78: { name: "Тихие пляжи юга Иссык-Куля", desc: "Менее застроенный южный берег.", tip: "Закаты на пустом пляже." },
  79: { name: "Показы беркутчи", desc: "Сезонные показы охоты с орлом (по договорённости).", tip: "Всегда спрашивайте разрешение." },
  80: { name: "Суусамыр", desc: "Высокие пастбища на пути на юг. Большое небо.", tip: "Пейзажи с дороги." },
  81: { name: "Пицца (центр Бишкека)", desc: "Пиццерии в центре — привычный ужин для группы.", tip: "Когда хочется знакомой еды." },
  82: { name: "Роллы и суши (Бишкек)", desc: "Кафе с роллами/суши, популярны у местных и гостей.", tip: "Вечерний вариант; качество разное." },
  83: { name: "Нават / традиционное в Оше", desc: "Традиционные блюда на юге.", tip: "Бешбармак и плов в этно-обстановке." },
  84: { name: "Пицца и фастфуд Каракола", desc: "Простая пицца и быстрая еда в дни отдыха от треков.", tip: "После длинных походов." },
  85: { name: "Самса и закуски с базара", desc: "Свежая самса, хлеб и закуски на базарах Оша и Каракола.", tip: "Лучше к середине утра, пока печи горячие." }
});

const spotsMeta = [
  { id: 1, lat: 42.87639, lng: 74.60389, type: "city", rating: 5 },
  { id: 2, lat: 42.8785, lng: 74.6105, type: "city", rating: 5 },
  { id: 3, lat: 42.8800, lng: 74.6150, type: "city", rating: 4 },
  { id: 4, lat: 42.8750, lng: 74.6080, type: "city", rating: 5 },
  { id: 5, lat: 42.8740, lng: 74.5820, type: "city", rating: 3 },
  { id: 6, lat: 42.8200, lng: 74.5900, type: "photo", rating: 5 },
  { id: 7, lat: 42.6500, lng: 74.6500, type: "photo", rating: 5 },
  { id: 8, lat: 42.5624, lng: 74.4825, type: "nature", rating: 5 },
  { id: 9, lat: 42.5450, lng: 74.5000, type: "nature", rating: 5 },
  { id: 10, lat: 42.5400, lng: 74.5050, type: "photo", rating: 5 },
  { id: 11, lat: 42.5550, lng: 74.4900, type: "nature", rating: 5 },
  { id: 12, lat: 42.5200, lng: 74.5200, type: "alpine", rating: 3, diff: "base", elev: "~3370 m" },
  { id: 13, lat: 42.5100, lng: 74.5300, type: "alpine", rating: 2, diff: "glacier", elev: "~3800 m" },
  { id: 14, lat: 42.5150, lng: 74.5350, type: "alpine", rating: 2, diff: "1B", elev: "~4530 m" },
  { id: 15, lat: 42.5120, lng: 74.5280, type: "alpine", rating: 2, diff: "1B–2A", elev: "~4240 m" },
  { id: 16, lat: 42.5080, lng: 74.5400, type: "alpine", rating: 1, diff: "2A–6A", elev: "~4860 m" },
  { id: 17, lat: 42.5060, lng: 74.5320, type: "alpine", rating: 1, diff: "5A–6A", elev: "~4750 m" },
  { id: 18, lat: 42.5050, lng: 74.5250, type: "alpine", rating: 1, diff: "hard", elev: "~4895 m" },
  { id: 19, lat: 42.5480, lng: 74.4500, type: "nature", rating: 4 },
  { id: 20, lat: 42.5180, lng: 74.5220, type: "photo", rating: 4 },
  { id: 21, lat: 42.8745, lng: 74.6120, type: "food", rating: 4, foodTag: "traditional" },
  { id: 22, lat: 42.8758, lng: 74.5985, type: "food", rating: 4, foodTag: "traditional" },
  { id: 23, lat: 42.7900, lng: 74.6200, type: "food", rating: 5, foodTag: "traditional" },
  { id: 24, lat: 42.8720, lng: 74.5950, type: "food", rating: 5, foodTag: "cafe" },
  { id: 25, lat: 42.8768, lng: 74.6045, type: "city", rating: 4 },
  { id: 26, lat: 42.8805, lng: 74.6155, type: "city", rating: 5 },
  { id: 27, lat: 42.8775, lng: 74.6080, type: "city", rating: 3 },
  { id: 28, lat: 42.6490, lng: 77.0820, type: "nature", rating: 5 },
  { id: 29, lat: 42.6550, lng: 77.0600, type: "photo", rating: 5 },
  { id: 30, lat: 42.7200, lng: 77.4500, type: "nature", rating: 5 },
  { id: 31, lat: 42.7300, lng: 77.5200, type: "nature", rating: 5 },
  { id: 32, lat: 42.4900, lng: 78.3930, type: "city", rating: 4 },
  { id: 33, lat: 42.4915, lng: 78.3910, type: "city", rating: 5 },
  { id: 34, lat: 42.4880, lng: 78.3950, type: "city", rating: 5 },
  { id: 35, lat: 42.3400, lng: 78.2300, type: "photo", rating: 5 },
  { id: 36, lat: 42.3380, lng: 78.2280, type: "photo", rating: 5 },
  { id: 37, lat: 42.1550, lng: 77.3550, type: "photo", rating: 5 },
  { id: 38, lat: 42.1200, lng: 77.6000, type: "nature", rating: 4 },
  { id: 39, lat: 42.3600, lng: 78.5200, type: "nature", rating: 4 },
  { id: 40, lat: 42.4000, lng: 78.4800, type: "nature", rating: 4 },
  { id: 41, lat: 41.8300, lng: 75.1500, type: "nature", rating: 5 },
  { id: 42, lat: 41.8400, lng: 75.1400, type: "nature", rating: 5 },
  { id: 43, lat: 42.2150, lng: 75.7550, type: "city", rating: 3 },
  { id: 44, lat: 40.8200, lng: 75.2900, type: "photo", rating: 5 },
  { id: 45, lat: 41.4280, lng: 75.9910, type: "city", rating: 3 },
  { id: 46, lat: 40.6500, lng: 76.3500, type: "nature", rating: 4 },
  { id: 47, lat: 40.5290, lng: 72.7820, type: "photo", rating: 5 },
  { id: 48, lat: 40.5300, lng: 72.8000, type: "city", rating: 3 },
  { id: 49, lat: 40.7680, lng: 73.3000, type: "city", rating: 4 },
  { id: 50, lat: 41.3350, lng: 72.9300, type: "nature", rating: 5 },
  { id: 51, lat: 41.3400, lng: 72.9400, type: "photo", rating: 5 },
  { id: 52, lat: 39.3500, lng: 72.9000, type: "alpine", rating: 2, diff: "base", elev: "~3600 m" },
  { id: 53, lat: 39.3450, lng: 72.9200, type: "alpine", rating: 1, diff: "snow", elev: "7134 m" },
  { id: 54, lat: 39.6800, lng: 72.8800, type: "nature", rating: 5 },
  { id: 55, lat: 41.8800, lng: 71.9500, type: "nature", rating: 5 },
  { id: 56, lat: 41.8800, lng: 72.9000, type: "nature", rating: 4 },
  { id: 57, lat: 42.7480, lng: 75.2500, type: "city", rating: 4 },
  { id: 58, lat: 42.5500, lng: 75.8500, type: "nature", rating: 4 },
  { id: 59, lat: 42.4905, lng: 78.3940, type: "food", rating: 4, foodTag: "traditional" },
  { id: 60, lat: 40.5310, lng: 72.8020, type: "food", rating: 4, foodTag: "market" },
  { id: 61, lat: 42.8740, lng: 74.6065, type: "city", rating: 4 },
  { id: 62, lat: 42.8500, lng: 74.5700, type: "nature", rating: 4 },
  { id: 63, lat: 42.8735, lng: 74.6010, type: "food", rating: 4, foodTag: "traditional" },
  { id: 64, lat: 42.8760, lng: 74.6000, type: "food", rating: 4, foodTag: "cafe" },
  { id: 65, lat: 42.8690, lng: 74.6050, type: "food", rating: 4, foodTag: "cafe" },
  { id: 66, lat: 42.8710, lng: 74.6090, type: "food", rating: 5, foodTag: "dessert" },
  { id: 67, lat: 42.8700, lng: 74.5920, type: "food", rating: 3, foodTag: "shawarma" },
  { id: 68, lat: 42.6550, lng: 77.1800, type: "nature", rating: 4 },
  { id: 69, lat: 42.4950, lng: 78.4000, type: "city", rating: 3 },
  { id: 70, lat: 42.4890, lng: 78.3920, type: "food", rating: 4, foodTag: "traditional" },
  { id: 71, lat: 42.6400, lng: 77.1000, type: "food", rating: 3, foodTag: "traditional" },
  { id: 72, lat: 42.2160, lng: 75.7560, type: "food", rating: 4, foodTag: "traditional" },
  { id: 73, lat: 40.5280, lng: 72.7950, type: "city", rating: 4 },
  { id: 74, lat: 40.5320, lng: 72.7980, type: "food", rating: 4, foodTag: "traditional" },
  { id: 75, lat: 41.3360, lng: 72.9320, type: "food", rating: 4, foodTag: "traditional" },
  { id: 76, lat: 39.3600, lng: 72.9100, type: "photo", rating: 4 },
  { id: 77, lat: 42.7000, lng: 74.9000, type: "nature", rating: 4 },
  { id: 78, lat: 42.1800, lng: 77.2000, type: "photo", rating: 5 },
  { id: 79, lat: 42.5500, lng: 76.9000, type: "photo", rating: 4 },
  { id: 80, lat: 42.2000, lng: 73.9000, type: "nature", rating: 4 },
  { id: 81, lat: 42.8730, lng: 74.6070, type: "food", rating: 4, foodTag: "pizza" },
  { id: 82, lat: 42.8725, lng: 74.6020, type: "food", rating: 4, foodTag: "rolls" },
  { id: 83, lat: 40.5330, lng: 72.8050, type: "food", rating: 4, foodTag: "traditional" },
  { id: 84, lat: 42.4920, lng: 78.3960, type: "food", rating: 3, foodTag: "pizza" },
  { id: 85, lat: 40.5305, lng: 72.8010, type: "food", rating: 4, foodTag: "market" }
];

const INTEREST_OPTS = ["city", "photo", "nature", "alpine", "food", "traditional", "cafe"];

let lang = "en";
let currentFilter = "all";
let foodSub = "all";
let listMode = "filter"; // filter | fav | rec
let map, markers = {}, group;
let user = loadUser();

function t() { return i18n[lang]; }
function stars(n) { return "★".repeat(n) + "☆".repeat(5 - n); }

function loadUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const u = JSON.parse(raw);
    if (!u || typeof u !== "object") return null;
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
    html: `<div style="width:28px;height:28px;border-radius:50%;background:${color};border:2px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.4);display:flex;align-items:center;justify-content:center;font:700 12px/1 system-ui,sans-serif;color:#fff">${meta.rating}</div>`,
    iconSize: [28, 28], iconAnchor: [14, 14], popupAnchor: [0, -14]
  });
}

function getText(id) {
  return t().spots[id] || { name: "?", desc: "", tip: "" };
}

function isFav(id) {
  return !!(user && user.favorites.includes(id));
}

function toggleFav(id) {
  if (!user) {
    openAccount();
    return;
  }
  const i = user.favorites.indexOf(id);
  if (i >= 0) user.favorites.splice(i, 1);
  else user.favorites.push(id);
  saveUser();
  renderList();
  updateAccountBar();
}

function popupHtml(meta) {
  const s = getText(meta.id);
  const badge = t().badge[meta.type] || meta.type;
  let extra = "";
  if (meta.elev) extra += `<div class="pop-extra">${meta.elev}${meta.diff ? " · " + meta.diff : ""}</div>`;
  if (meta.foodTag) {
    const label = (t().foodSubs && t().foodSubs[meta.foodTag]) || meta.foodTag;
    extra += `<div class="pop-extra">${label}</div>`;
  }
  return `<div class="pop"><div class="pop-title">${s.name}</div><div class="pop-stars">${stars(meta.rating)} <span class="pop-mobile">${t().mobileLabel}</span></div><span class="badge ${meta.type}">${badge}</span>${extra}<p class="pop-desc">${s.desc}</p><p class="pop-tip">💡 ${s.tip}</p></div>`;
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
  if (currentFilter === "all") return true;
  if (currentFilter !== meta.type) return false;
  if (currentFilter === "food" && foodSub !== "all") {
    return meta.foodTag === foodSub;
  }
  return true;
}

function getRecommendations() {
  if (!user) return [];
  const interests = user.interests || [];
  const favIds = user.favorites || [];
  const favTypes = new Set();
  favIds.forEach(id => {
    const m = spotsMeta.find(s => s.id === id);
    if (m) {
      favTypes.add(m.type);
      if (m.foodTag) favTypes.add(m.foodTag);
    }
  });
  const scores = spotsMeta.map(meta => {
    if (favIds.includes(meta.id)) return { meta, score: -1 };
    let score = 0;
    if (interests.includes(meta.type)) score += 3;
    if (meta.foodTag && interests.includes(meta.foodTag)) score += 3;
    if (favTypes.has(meta.type)) score += 2;
    if (meta.foodTag && favTypes.has(meta.foodTag)) score += 2;
    if (meta.rating >= 5) score += 1;
    return { meta, score };
  }).filter(x => x.score > 0).sort((a, b) => b.score - a.score);
  return scores.slice(0, 12).map(x => x.meta);
}

function filteredMeta() {
  return spotsMeta.filter(matchesFilter);
}

function renderFilters() {
  const f = t().filters;
  const el = document.getElementById("filters");
  const keys = ["all", "city", "photo", "nature", "alpine", "food"];
  el.innerHTML = keys.map(k =>
    `<button type="button" data-filter="${k}" class="${listMode === "filter" && currentFilter === k ? "active" : ""}">${f[k]}</button>`
  ).join("");
  el.querySelectorAll("button").forEach(btn => {
    btn.onclick = () => {
      listMode = "filter";
      currentFilter = btn.dataset.filter;
      foodSub = "all";
      renderFilters();
      renderSubfilters();
      renderList();
      updateMarkersVisibility();
    };
  });
}

function renderSubfilters() {
  const el = document.getElementById("subfilters");
  if (listMode !== "filter" || currentFilter !== "food") {
    el.classList.add("hidden");
    el.innerHTML = "";
    return;
  }
  el.classList.remove("hidden");
  const subs = t().foodSubs;
  const keys = ["all", "traditional", "shawarma", "pizza", "rolls", "cafe", "dessert", "market"];
  el.innerHTML = keys.map(k =>
    `<button type="button" data-sub="${k}" class="${foodSub === k ? "active" : ""}">${subs[k]}</button>`
  ).join("");
  el.querySelectorAll("button").forEach(btn => {
    btn.onclick = () => {
      foodSub = btn.dataset.sub;
      renderSubfilters();
      renderList();
      updateMarkersVisibility();
    };
  });
}

function renderList() {
  const list = document.getElementById("spot-list");
  let items = filteredMeta();
  if (listMode === "rec") items = getRecommendations();
  if (!items.length) {
    const msg = listMode === "rec" ? t().recEmpty : t().empty;
    list.innerHTML = `<div class="empty-list">${msg}</div>`;
    return;
  }
  list.innerHTML = items.map(meta => {
    const s = getText(meta.id);
    const badge = t().badge[meta.type] || meta.type;
    const elev = meta.elev ? `<span class="elev">${meta.elev}</span>` : "";
    const ftag = meta.foodTag && t().foodSubs[meta.foodTag]
      ? `<span class="food-tag">${t().foodSubs[meta.foodTag]}</span>` : "";
    const favOn = isFav(meta.id) ? "on" : "";
    return `<div class="spot-card type-${meta.type}" data-id="${meta.id}">
      <div class="spot-head">
        <strong>${s.name}</strong>
        <span style="display:flex;align-items:center;gap:6px">
          <span class="badge ${meta.type}">${badge}</span>
          <button type="button" class="fav-btn ${favOn}" data-fav="${meta.id}" title="Favourite">★</button>
        </span>
      </div>
      <div class="spot-stars">${stars(meta.rating)} <span class="mobile-lab">${t().mobileLabel}</span> ${elev}${ftag}</div>
      <p>${s.desc}</p>
      <p class="tip">💡 ${s.tip}</p>
    </div>`;
  }).join("");

  list.querySelectorAll(".spot-card").forEach(card => {
    card.onclick = (e) => {
      if (e.target.closest(".fav-btn")) return;
      const id = +card.dataset.id;
      const meta = spotsMeta.find(s => s.id === id);
      if (!meta) return;
      map.setView([meta.lat, meta.lng], meta.type === "alpine" ? 12 : 13, { animate: true });
      markers[id]?.openPopup();
      highlightCard(id);
    };
  });
  list.querySelectorAll(".fav-btn").forEach(btn => {
    btn.onclick = (e) => {
      e.stopPropagation();
      toggleFav(+btn.dataset.fav);
    };
  });
}

function highlightCard(id) {
  document.querySelectorAll(".spot-card").forEach(c => {
    c.classList.toggle("active", +c.dataset.id === id);
  });
  const active = document.querySelector(`.spot-card[data-id="${id}"]`);
  if (active) active.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function updateMarkersVisibility() {
  group.clearLayers();
  const visible = filteredMeta();
  visible.forEach(meta => {
    if (markers[meta.id]) group.addLayer(markers[meta.id]);
  });
  if (group.getLayers().length) {
    try { map.fitBounds(group.getBounds().pad(0.15)); } catch (e) {}
  }
}

function updateAccountBar() {
  const bar = document.getElementById("account-bar");
  const btn = document.getElementById("account-btn");
  if (!user) {
    bar.classList.add("hidden");
    btn.classList.remove("has-user");
    return;
  }
  bar.classList.remove("hidden");
  btn.classList.add("has-user");
  bar.innerHTML = `<span>${t().accBar} <strong>${escapeHtml(user.name || "User")}</strong> · ★ ${user.favorites.length}</span>
    <span><button type="button" id="bar-fav">${t().accFav}</button>
    <button type="button" id="bar-rec">${t().accRec}</button></span>`;
  document.getElementById("bar-fav").onclick = () => {
    listMode = "fav";
    renderFilters();
    renderSubfilters();
    renderList();
    updateMarkersVisibility();
  };
  document.getElementById("bar-rec").onclick = () => {
    listMode = "rec";
    renderFilters();
    renderSubfilters();
    renderList();
    updateMarkersVisibility();
  };
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function openAccount() {
  document.getElementById("account-overlay").classList.remove("hidden");
  refreshAccountPanel();
}

function closeAccount() {
  document.getElementById("account-overlay").classList.add("hidden");
}

function refreshAccountPanel() {
  const d = t();
  document.getElementById("acc-title").textContent = d.accTitle;
  const guest = document.getElementById("acc-guest");
  const usr = document.getElementById("acc-user");
  if (!user) {
    guest.classList.remove("hidden");
    usr.classList.add("hidden");
    document.getElementById("acc-intro").textContent = d.accIntro;
    document.getElementById("acc-name-label").textContent = d.accName;
    document.getElementById("acc-int-label").textContent = d.accInt;
    document.getElementById("acc-save").textContent = d.accSave;
    const chips = document.getElementById("interest-chips");
    const labels = {
      city: d.filters.city, photo: d.filters.photo, nature: d.filters.nature,
      alpine: d.filters.alpine, food: d.filters.food,
      traditional: d.foodSubs.traditional, cafe: d.foodSubs.cafe
    };
    chips.innerHTML = INTEREST_OPTS.map(k =>
      `<button type="button" data-int="${k}">${labels[k] || k}</button>`
    ).join("");
    const selected = new Set();
    chips.querySelectorAll("button").forEach(b => {
      b.onclick = () => {
        b.classList.toggle("on");
        if (b.classList.contains("on")) selected.add(b.dataset.int);
        else selected.delete(b.dataset.int);
        chips._selected = selected;
      };
    });
    chips._selected = selected;
    document.getElementById("acc-save").onclick = () => {
      const name = (document.getElementById("acc-name").value || "").trim() || "Traveler";
      const interests = [...(document.getElementById("interest-chips")._selected || [])];
      user = { name, favorites: [], interests };
      saveUser();
      refreshAccountPanel();
      updateAccountBar();
    };
  } else {
    guest.classList.add("hidden");
    usr.classList.remove("hidden");
    document.getElementById("acc-hello").textContent = d.accHello.replace("{name}", user.name || "User");
    document.getElementById("acc-meta").textContent = d.accMeta.replace("{n}", String(user.favorites.length));
    document.getElementById("acc-show-fav").textContent = d.accFav;
    document.getElementById("acc-show-rec").textContent = d.accRec;
    document.getElementById("acc-logout").textContent = d.accReset;
    document.getElementById("acc-show-fav").onclick = () => {
      closeAccount();
      listMode = "fav";
      renderFilters();
      renderSubfilters();
      renderList();
      updateMarkersVisibility();
    };
    document.getElementById("acc-show-rec").onclick = () => {
      closeAccount();
      listMode = "rec";
      renderFilters();
      renderSubfilters();
      renderList();
      updateMarkersVisibility();
    };
    document.getElementById("acc-logout").onclick = () => {
      user = null;
      saveUser();
      listMode = "filter";
      refreshAccountPanel();
      updateAccountBar();
      renderList();
    };
  }
}

function applyLang() {
  const d = t();
  document.getElementById("title").textContent = d.title;
  document.getElementById("subtitle").textContent = d.subtitle;
  document.getElementById("legend").innerHTML = d.legend;
  document.querySelectorAll(".lang-btn").forEach(b => {
    b.classList.toggle("active", b.dataset.lang === lang);
  });
  spotsMeta.forEach(meta => {
    markers[meta.id]?.setPopupContent(popupHtml(meta));
  });
  renderFilters();
  renderSubfilters();
  renderList();
  updateAccountBar();
}

function init() {
  map = L.map("map", { center: [41.5, 74.7], zoom: 7, zoomControl: true });
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap",
    maxZoom: 18
  }).addTo(map);

  group = L.featureGroup();
  spotsMeta.forEach(meta => {
    createMarker(meta);
    group.addLayer(markers[meta.id]);
  });
  group.addTo(map);
  map.fitBounds(group.getBounds().pad(0.12));

  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.onclick = () => { lang = btn.dataset.lang; applyLang(); };
  });
  document.getElementById("account-btn").onclick = openAccount;
  document.getElementById("close-account").onclick = closeAccount;
  document.getElementById("account-overlay").onclick = (e) => {
    if (e.target.id === "account-overlay") closeAccount();
  };

  applyLang();
}

document.addEventListener("DOMContentLoaded", init);
