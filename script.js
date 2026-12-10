/* Kyrgyzstan Photo & Travel Map — full country */
const i18n = {
  en: {
    title: "📸 Kyrgyzstan",
    subtitle: "Photo zones • Peaks • Lakes • Cities • Food",
    legend: "<strong>Mobile ★</strong> = phone friendliness · <strong>Alpine</strong> = peaks/routes · <strong>Food</strong> = where to eat · Filters by type",
    filters: { all: "All", city: "City", photo: "Photo", nature: "Nature", alpine: "Alpine", food: "Food" },
    mobileLabel: "mobile",
    badge: { city: "city", nature: "nature", photo: "photo", alpine: "alpine", food: "food" },
    spots: {
      // —— Bishkek & near ——
      1: { name: "Ala-Too Square", desc: "Central square of Bishkek: Manas statue, flagpole, Historical Museum. Classic city + mountain backdrop.", tip: "Golden hour or flag ceremony. Wide open — excellent for phones." },
      2: { name: "Oak Park", desc: "Tree alleys and outdoor sculptures. Soft light for portraits.", tip: "Soft light under trees works great on mobile." },
      3: { name: "Victory Square", desc: "Yurt-shaped monument and eternal flame. Strong geometry.", tip: "Evening lights add drama." },
      4: { name: "Panfilov Park & Ferris Wheel", desc: "Park with Ferris wheel — elevated city and mountain views.", tip: "Ride the wheel for unique angles." },
      5: { name: "Osh Bazaar (Bishkek)", desc: "Colours, spices, people. Authentic street photography.", tip: "Crowded, mixed light — use HDR carefully." },
      6: { name: "South hills viewpoint", desc: "Elevated spots south of Bishkek: full city + Ala-Too panorama.", tip: "Sunrise/sunset magic. Very phone-friendly." },
      7: { name: "Chunkurchak viewpoint", desc: "~40 min from city. Ridges framing the capital.", tip: "Great panoramas on clear days." },
      8: { name: "Ala-Archa Alplager", desc: "National park base ~2100 m. River, spruce, start of all trails.", tip: "Easy access, dramatic scale. Perfect mobile landscapes." },
      9: { name: "Ak-Sai Waterfall", desc: "Popular day hike. Forest, meadows, cascade ~2860 m.", tip: "Phones handle daylight well. Classic photo stop." },
      10: { name: "Broken Heart Rock", desc: "Iconic rock with split silhouette on Ak-Sai trail.", tip: "Excellent composition for phones." },
      11: { name: "Ala-Archa River Trail", desc: "Easy riverside walk with wide valley views.", tip: "Open, bright, easy framing — top mobile spot." },
      12: { name: "Racek Hut (Ratsek)", desc: "Climbers’ hut ~3350–3400 m at Ak-Sai glacier edge. Base for most peaks.", tip: "Views of Korona, Free Korea. Overnight for alpine starts." },
      13: { name: "Korona Hut", desc: "Higher hut ~3800 m on Ak-Sai moraine. Base for Korona towers.", tip: "Glacier approach. Gear often needed beyond Racek." },
      14: { name: "Peak Uchitel", desc: "~4530 m. Classic 1B training peak. Big views of the cirque.", tip: "Usually from Racek. Good acclimatisation." },
      15: { name: "Peak Boks", desc: "~4240 m. Glacier + scree. Grade ~1B–2A.", tip: "Day climb from Racek. Watch loose rock." },
      16: { name: "Peak Korona", desc: "Six towers, highest ~4860 m. Signature Ala-Archa peak. Routes 2A–6A.", tip: "Via Korona hut. Technical for most towers." },
      17: { name: "Peak Free Korea", desc: "~4740–4777 m. Famous north face. Serious alpine routes.", tip: "Experienced climbers only." },
      18: { name: "Peak Semenov-Tian-Shansky", desc: "Highest in the range ~4895 m. Long serious routes.", tip: "Expedition style. Not a day trip." },
      19: { name: "Adygene valley", desc: "Quieter side valley. Lake, trails, Peak Adygene ~4350 m.", tip: "Less crowded hiking and photography." },
      20: { name: "Ak-Sai glacier viewpoint", desc: "Moraine and glacier edge. Dramatic ice amphitheatre.", tip: "Strong photo zone. Watch crevasses." },
      21: { name: "Cafe Faiza", desc: "Legendary lagman, plov, manty, samsa. Generous portions.", tip: "Go for lunch. Busy at peak hours." },
      22: { name: "Navat", desc: "Traditional Kyrgyz restaurants. Plov, beshbarmak, ethno décor.", tip: "Good for groups. Several central branches." },
      23: { name: "Supara Ethno Complex", desc: "Yurts, national cuisine, cultural show outside the centre.", tip: "Book ahead. Strong tourist + food experience." },
      24: { name: "SIERRA Coffee", desc: "Coffee, breakfast, light meals between sightseeing.", tip: "Several locations. Reliable stop." },
      25: { name: "State Historical Museum", desc: "Main museum on Ala-Too Square. History of Kyrgyzstan.", tip: "Pair with the square and flag ceremony." },
      26: { name: "Bishkek Central Mosque", desc: "Large modern mosque. Impressive architecture and photo landmark.", tip: "Dress modestly. Exterior is very photogenic." },
      27: { name: "Frunze Museum", desc: "House-museum of Mikhail Frunze. Small Soviet-era site.", tip: "Quick central visit." },

      // —— Issyk-Kul ——
      28: { name: "Cholpon-Ata beach & Rukh Ordo", desc: "North shore of Issyk-Kul. Beach, open-air cultural centre, mountains across the lake.", tip: "Sunrise over the lake is magic on phones." },
      29: { name: "Cholpon-Ata petroglyphs", desc: "Open-air museum of ancient rock carvings (Saka period) with lake backdrop.", tip: "Morning light, wide shots + close details." },
      30: { name: "Grigorievka Gorge", desc: "Northern shore valley with river, spruce and alpine meadows. Popular day trip.", tip: "Easy access, strong colours for phones." },
      31: { name: "Semenovka Gorge", desc: "Neighbour to Grigorievka. Waterfalls, forests, higher meadows.", tip: "Combine both gorges in one day if possible." },
      32: { name: "Karakol town", desc: "Eastern Issyk-Kul hub. Wooden Russian cathedral, Dungan mosque, bazaar, base for treks.", tip: "Walk the historic centre; great street photos." },
      33: { name: "Holy Trinity Cathedral (Karakol)", desc: "Wooden Orthodox church, colourful and photogenic.", tip: "Soft exterior light; respect services." },
      34: { name: "Dungan Mosque (Karakol)", desc: "Chinese-style wooden mosque without nails. Unique architecture.", tip: "Excellent detail shots for phones." },
      35: { name: "Jeti-Oguz (Seven Bulls)", desc: "Famous red sandstone cliffs near Karakol. Icon of Issyk-Kul.", tip: "Late afternoon light on the red rock is perfect." },
      36: { name: "Broken Heart (Jeti-Oguz)", desc: "Heart-shaped red rock next to the Seven Bulls ridge.", tip: "Classic postcard composition." },
      37: { name: "Skazka Canyon (Fairy Tale)", desc: "Colourful eroded canyon on south shore. Sandstone towers and ridges.", tip: "Golden hour turns the colours unreal. Very phone-friendly." },
      38: { name: "Barskoon waterfall", desc: "Waterfalls and Soviet-era monuments in Barskoon valley. Road toward high passes.", tip: "Easy stop; good for cascading water shots." },
      39: { name: "Altyn-Arashan", desc: "Hot springs valley above Karakol. Hot pools, peaks, overnight yurts/guesthouses.", tip: "Combine soak + mountain photos. Access by 4WD or hike." },
      40: { name: "Karakol ski base / Kök-Jayik", desc: "Mountain valley and ski area. Summer meadows, winter slopes.", tip: "Wide alpine views; good for phones in clear weather." },

      // —— Central Kyrgyzstan ——
      41: { name: "Song-Kul lake", desc: "High alpine lake ~3016 m. Yurts, horses, endless meadows. Icon of nomadic Kyrgyzstan.", tip: "Sunrise/sunset reflections. Wide open — perfect for phones." },
      42: { name: "Song-Kul yurt camps", desc: "Stay with shepherds. Milky way, horses at dusk, traditional life.", tip: "Night sky is spectacular. Bring warm layers." },
      43: { name: "Kochkor", desc: "Gateway town to Song-Kul. Felt workshops, local market, homestays.", tip: "Good stop for crafts and lunch before the lake." },
      44: { name: "Tash-Rabat", desc: "15th-century stone caravanserai in a remote valley. Silk Road atmosphere.", tip: "Dramatic setting. Best in soft morning or evening light." },
      45: { name: "Naryn town", desc: "Mountain town on the river. Base for Tash-Rabat and central routes.", tip: "River and canyon views around town." },
      46: { name: "Kel-Suu lake", desc: "Spectacular high lake near Chinese border. Cliffs, turquoise water (seasonal access).", tip: "Remote and stunning. Check border permits and season." },

      // —— South ——
      47: { name: "Sulaiman-Too (Osh)", desc: "UNESCO sacred mountain in the middle of Osh. Caves, viewpoint, museum.", tip: "Climb for city + Fergana valley panorama. Strong photo zone." },
      48: { name: "Osh Jayma Bazaar", desc: "One of Central Asia’s largest markets. Colours, people, food.", tip: "Go early. HDR helps with mixed light." },
      49: { name: "Uzgen Minaret & mausoleums", desc: "11–12th century Karakhanid architecture. Brick tower and tombs.", tip: "Clear morning light on the brickwork." },
      50: { name: "Arslanbob", desc: "Huge walnut forest, waterfalls, village life. South Kyrgyzstan classic.", tip: "Forest light is soft; waterfalls need steady hands or short video." },
      51: { name: "Arslanbob Big Waterfall", desc: "Main cascade in the walnut forest area.", tip: "Spray and green frame well on phones." },
      52: { name: "Peak Lenin base camp", desc: "Alay region. Base for Peak Lenin (7134 m). Vast high plateau and views of the giant.", tip: "Acclimatise properly. Big landscape scale for photos." },
      53: { name: "Peak Lenin (7134 m)", desc: "One of the most accessible 7000ers. Classic snow peak of the Pamir.", tip: "Serious expedition. Guides and experience required." },
      54: { name: "Sary-Mogol / Alay valley", desc: "Wide high valley with yurts and Peak Lenin views. Authentic Pamir feel.", tip: "Open space, dramatic light, very phone-friendly panoramas." },

      // —— West & other ——
      55: { name: "Sary-Chelek", desc: "UNESCO biosphere. Turquoise mountain lake, forests, quieter than Issyk-Kul.", tip: "Boat or shoreline walks. Colours are exceptional." },
      56: { name: "Toktogul reservoir", desc: "Large artificial lake on the road south. Cliffs and water views.", tip: "Good roadside photo stops." },
      57: { name: "Burana Tower", desc: "11th-century minaret near Tokmok. Balasagun ruins, balbals (stone figures).", tip: "Climb the tower for steppe views. Easy day trip from Bishkek." },
      58: { name: "Boom Gorge", desc: "Dramatic canyon on the road from Bishkek to Issyk-Kul.", tip: "Short stops for rock walls and river." },

      // —— More food & tourist ——
      59: { name: "Karakol food (ashlyanfu & lagman)", desc: "Try Dungan ashlyanfu and Uyghur lagman in Karakol — local must-eat.", tip: "Morning ashlyanfu is a classic start." },
      60: { name: "Osh plov & shortan", desc: "Southern-style plov and other market food around Jayma Bazaar.", tip: "Eat where locals eat; ask for recommendations." }
    }
  },
  ru: {
    title: "📸 Кыргызстан",
    subtitle: "Фотозоны • Пики • Озёра • Города • Еда",
    legend: "<strong>★ мобильная</strong> = удобство для телефона · <strong>Alpine</strong> = пики · <strong>Еда</strong> = где поесть · Фильтры по типу",
    filters: { all: "Все", city: "Город", photo: "Фото", nature: "Природа", alpine: "Альп", food: "Еда" },
    mobileLabel: "моб.",
    badge: { city: "город", nature: "природа", photo: "фото", alpine: "альп", food: "еда" },
    spots: {
      1: { name: "Площадь Ала-Тоо", desc: "Главная площадь Бишкека: Манас, флагшток, Исторический музей. Город + горы.", tip: "Золотой час или церемония флага. Открытое пространство — отлично для телефона." },
      2: { name: "Дубовый парк", desc: "Аллеи и скульптуры. Мягкий свет для портретов.", tip: "Свет под деревьями хорошо ловит телефон." },
      3: { name: "Площадь Победы", desc: "Монумент в форме юрты и Вечный огонь. Сильная геометрия.", tip: "Вечерняя подсветка добавляет драмы." },
      4: { name: "Парк Панфилова и колесо", desc: "Парк с колесом обозрения — виды на город и горы.", tip: "Прокатитесь на колесе для необычных ракурсов." },
      5: { name: "Ошский базар (Бишкек)", desc: "Цвета, специи, люди. Живая уличная съёмка.", tip: "Многолюдно, смешанный свет — аккуратно с HDR." },
      6: { name: "Южные холмы", desc: "Видовые точки к югу от Бишкека: город + панорама Ала-Тоо.", tip: "Рассвет и закат. Очень дружелюбно к телефону." },
      7: { name: "Чункурчак", desc: "~40 мин от города. Хребты с видом на столицу.", tip: "Сильные панорамы в ясную погоду." },
      8: { name: "Ала-Арча Альплагерь", desc: "База нацпарка ~2100 м. Река, ели, начало всех троп.", tip: "Лёгкий доступ, масштаб. Отличные мобильные пейзажи." },
      9: { name: "Водопад Ак-Сай", desc: "Популярный дневной поход. Лес, луга, каскад ~2860 м.", tip: "Дневной свет телефон берёт хорошо. Классика." },
      10: { name: "Скала «Разбитое сердце»", desc: "Знаменитая скала с трещиной на тропе к Ак-Саю.", tip: "Отличная композиция для телефона." },
      11: { name: "Тропа вдоль реки Ала-Арча", desc: "Лёгкая прогулка вдоль реки с широкими видами.", tip: "Открыто, светло — топ для мобильной съёмки." },
      12: { name: "Хижина Рацека", desc: "Альпинистская хижина ~3350–3400 м у края ледника Ак-Сай.", tip: "Виды на Корону, Свободную Корею. Ночёвка перед выходами." },
      13: { name: "Хижина Короны", desc: "Выше ~3800 м на морене Ак-Сай. База под башни Короны.", tip: "Ледниковый подход. Часто нужно снаряжение." },
      14: { name: "Пик Учитель", desc: "~4530 м. Классика 1Б. Большие виды на цирк.", tip: "Обычно от Рацека. Хорошая акклиматизация." },
      15: { name: "Пик Бокс", desc: "~4240 м. Ледник + осыпь. ~1Б–2А.", tip: "Дневной выход от Рацека. Осторожно с камнями." },
      16: { name: "Пик Корона", desc: "Шесть башен, высшая ~4860 м. Символ Ала-Арчи. Маршруты 2А–6А.", tip: "Через хижину Короны. Технично на большинстве башен." },
      17: { name: "Пик Свободная Корея", desc: "~4740–4777 м. Знаменитая северная стена. Серьёзные маршруты.", tip: "Только для опытных." },
      18: { name: "Пик Семёнова-Тян-Шанского", desc: "Высшая точка района ~4895 м. Длинные серьёзные маршруты.", tip: "Экспедиционный стиль. Не дневной выход." },
      19: { name: "Ущелье Адыгене", desc: "Боковое ущелье. Озеро, тропы, пик Адыгене ~4350 м.", tip: "Меньше людей, хорошие фото." },
      20: { name: "Смотровая на ледник Ак-Сай", desc: "Морена и край ледника. Ледяной амфитеатр.", tip: "Сильная фотозона. Осторожно с трещинами." },
      21: { name: "Кафе «Фаиза»", desc: "Легендарный лагман, плов, манты, самса. Большие порции.", tip: "Лучше в обед. В час пик очередь." },
      22: { name: "Нават", desc: "Традиционные рестораны. Плов, бешбармак, этно-атмосфера.", tip: "Удобно для компаний. Несколько точек в центре." },
      23: { name: "Этнокомплекс «Супара»", desc: "Юрты, национальная кухня, программа за городом.", tip: "Лучше бронировать. Сильный туристический опыт." },
      24: { name: "SIERRA Coffee", desc: "Кофе, завтраки, лёгкая еда между осмотром.", tip: "Несколько точек. Надёжная остановка." },
      25: { name: "Исторический музей", desc: "Главный музей на Ала-Тоо. История Кыргызстана.", tip: "Совмещайте с площадью и флагом." },
      26: { name: "Центральная мечеть", desc: "Большая современная мечеть. Архитектура и фототочка.", tip: "Скромная одежда. Фасад очень фотогеничен." },
      27: { name: "Музей Фрунзе", desc: "Дом-музей Михаила Фрунзе. Небольшой советский объект.", tip: "Быстрый визит в центре." },

      28: { name: "Чолпон-Ата и Рух Ордо", desc: "Северный берег Иссык-Куля. Пляж, культурный центр, горы через озеро.", tip: "Рассвет над озером — магия для телефона." },
      29: { name: "Петроглифы Чолпон-Аты", desc: "Открытый музей древних наскальных рисунков с видом на озеро.", tip: "Утренний свет, общие планы + детали." },
      30: { name: "Ущелье Григорьевка", desc: "Долина северного берега: река, ели, альпийские луга.", tip: "Лёгкий доступ, сильные цвета." },
      31: { name: "Ущелье Семёновка", desc: "Рядом с Григорьевкой. Водопады, лес, луга выше.", tip: "Можно совместить оба ущелья за день." },
      32: { name: "Каракол", desc: "Восточный хаб Иссык-Куля. Собор, дунганская мечеть, базар, база для треков.", tip: "Прогулка по центру — отличные уличные кадры." },
      33: { name: "Свято-Троицкий собор", desc: "Деревянный православный храм, яркий и фотогеничный.", tip: "Мягкий свет снаружи; уважайте службы." },
      34: { name: "Дунганская мечеть", desc: "Деревянная мечеть в китайском стиле без гвоздей.", tip: "Отличные детальные снимки на телефон." },
      35: { name: "Джети-Огуз (Семь быков)", desc: "Знаменитые красные скалы у Каракола. Символ Иссык-Куля.", tip: "Поздний свет на красном камне идеален." },
      36: { name: "«Разбитое сердце» (Джети-Огуз)", desc: "Скала в форме сердца рядом с Семью быками.", tip: "Классическая открыточная композиция." },
      37: { name: "Каньон Сказка", desc: "Цветной эродированный каньон на южном берегу.", tip: "Золотой час делает цвета нереальными. Очень удобно для телефона." },
      38: { name: "Водопад Барскоон", desc: "Водопады и советские памятники в долине Барскоон.", tip: "Лёгкая остановка; хорошо для съёмки воды." },
      39: { name: "Алтын-Арашан", desc: "Долина горячих источников выше Каракола. Купальни, пики, ночёвки.", tip: "Совмещайте купание и горные фото. 4WD или пешком." },
      40: { name: "База Каракол / Кёк-Джайык", desc: "Горная долина и лыжная зона. Летом луга, зимой склоны.", tip: "Широкие альпийские виды." },

      41: { name: "Озеро Сон-Куль", desc: "Высокогорное озеро ~3016 м. Юрты, лошади, бескрайние луга. Символ кочевого Кыргызстана.", tip: "Рассвет/закат и отражения. Открытое пространство — идеально для телефона." },
      42: { name: "Юртовые лагеря Сон-Куля", desc: "Ночёвка у пастухов. Млечный путь, лошади на закате.", tip: "Ночное небо потрясающее. Тёплая одежда обязательна." },
      43: { name: "Кочкор", desc: "Город-ворота к Сон-Кулю. Войлок, рынок, гостевые дома.", tip: "Остановка за ремёслами и обедом перед озером." },
      44: { name: "Таш-Рабат", desc: "Каменный караван-сарай XV века в глухой долине. Атмосфера Шёлкового пути.", tip: "Драматичный пейзаж. Лучше мягкий утренний или вечерний свет." },
      45: { name: "Нарын", desc: "Горный город на реке. База для Таш-Рабата и центральных маршрутов.", tip: "Виды реки и каньонов вокруг города." },
      46: { name: "Озеро Кель-Суу", desc: "Высокогорное озеро у китайской границы. Скалы, бирюза (сезонный доступ).", tip: "Удалённо и красиво. Проверяйте разрешения и сезон." },

      47: { name: "Сулайман-Тоо (Ош)", desc: "Священная гора ЮНЕСКО в центре Оша. Пещеры, смотровая, музей.", tip: "Подъём даёт панораму города и Ферганы. Сильная фотозона." },
      48: { name: "Базар Джайма (Ош)", desc: "Один из крупнейших рынков Центральной Азии. Цвета, люди, еда.", tip: "Идите рано. HDR помогает при смешанном свете." },
      49: { name: "Узгенский минарет", desc: "Архитектура XI–XII вв. караханидов. Башня и мавзолеи.", tip: "Утренний свет на кирпиче." },
      50: { name: "Арсланбоб", desc: "Огромный ореховый лес, водопады, сельская жизнь. Классика юга.", tip: "Мягкий лесной свет; водопады — короткое видео или штатив." },
      51: { name: "Большой водопад Арсланбоба", desc: "Главный каскад в зоне орехового леса.", tip: "Брызги и зелень хорошо ловятся телефоном." },
      52: { name: "Базовый лагерь пика Ленина", desc: "Алай. База под пик Ленина (7134 м). Плато и виды на гиганта.", tip: "Правильная акклиматизация. Большой масштаб для фото." },
      53: { name: "Пик Ленина (7134 м)", desc: "Один из самых доступных семитысячников. Классика Памира.", tip: "Серьёзная экспедиция. Нужны гиды и опыт." },
      54: { name: "Сары-Могол / Алайская долина", desc: "Широкая высокая долина с юртами и видами на пик Ленина.", tip: "Открытое пространство, драматичный свет, отличные панорамы." },

      55: { name: "Сары-Челек", desc: "Биосферный резерват ЮНЕСКО. Бирюзовое озеро, леса, тише Иссык-Куля.", tip: "Лодка или берег. Цвета исключительные." },
      56: { name: "Токтогульское водохранилище", desc: "Большое озеро на пути на юг. Скалы и водные виды.", tip: "Удобные остановки у дороги." },
      57: { name: "Башня Бурана", desc: "Минарет XI века у Токмака. Руины Баласагуна, балбалы.", tip: "Подняться на башню — виды на степь. Лёгкий день из Бишкека." },
      58: { name: "Боомское ущелье", desc: "Драматичный каньон на дороге из Бишкека к Иссык-Кулю.", tip: "Короткие остановки у скал и реки." },

      59: { name: "Еда Каракола (ашлянфу и лагман)", desc: "Дунганский ашлянфу и уйгурский лагман — must-eat в Караколе.", tip: "Утренний ашлянфу — классика." },
      60: { name: "Плов и шорпо в Оше", desc: "Южный плов и еда вокруг базара Джайма.", tip: "Ешьте там, где местные; спрашивайте рекомендации." }
    }
  }
};

const spotsMeta = [
  // Bishkek & Ala-Archa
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
  { id: 21, lat: 42.8745, lng: 74.6120, type: "food", rating: 4 },
  { id: 22, lat: 42.8758, lng: 74.5985, type: "food", rating: 4 },
  { id: 23, lat: 42.7900, lng: 74.6200, type: "food", rating: 5 },
  { id: 24, lat: 42.8720, lng: 74.5950, type: "food", rating: 5 },
  { id: 25, lat: 42.8768, lng: 74.6045, type: "city", rating: 4 },
  { id: 26, lat: 42.8805, lng: 74.6155, type: "city", rating: 5 },
  { id: 27, lat: 42.8775, lng: 74.6080, type: "city", rating: 3 },

  // Issyk-Kul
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

  // Central
  { id: 41, lat: 41.8300, lng: 75.1500, type: "nature", rating: 5 },
  { id: 42, lat: 41.8400, lng: 75.1400, type: "nature", rating: 5 },
  { id: 43, lat: 42.2150, lng: 75.7550, type: "city", rating: 3 },
  { id: 44, lat: 40.8200, lng: 75.2900, type: "photo", rating: 5 },
  { id: 45, lat: 41.4280, lng: 75.9910, type: "city", rating: 3 },
  { id: 46, lat: 40.6500, lng: 76.3500, type: "nature", rating: 4 },

  // South
  { id: 47, lat: 40.5290, lng: 72.7820, type: "photo", rating: 5 },
  { id: 48, lat: 40.5300, lng: 72.8000, type: "city", rating: 3 },
  { id: 49, lat: 40.7680, lng: 73.3000, type: "city", rating: 4 },
  { id: 50, lat: 41.3350, lng: 72.9300, type: "nature", rating: 5 },
  { id: 51, lat: 41.3400, lng: 72.9400, type: "photo", rating: 5 },
  { id: 52, lat: 39.3500, lng: 72.9000, type: "alpine", rating: 2, diff: "base", elev: "~3600 m" },
  { id: 53, lat: 39.3450, lng: 72.9200, type: "alpine", rating: 1, diff: "snow", elev: "7134 m" },
  { id: 54, lat: 39.6800, lng: 72.8800, type: "nature", rating: 5 },

  // West & other
  { id: 55, lat: 41.8800, lng: 71.9500, type: "nature", rating: 5 },
  { id: 56, lat: 41.8800, lng: 72.9000, type: "nature", rating: 4 },
  { id: 57, lat: 42.7480, lng: 75.2500, type: "city", rating: 4 },
  { id: 58, lat: 42.5500, lng: 75.8500, type: "nature", rating: 4 },

  // Food extras
  { id: 59, lat: 42.4905, lng: 78.3940, type: "food", rating: 4 },
  { id: 60, lat: 40.5310, lng: 72.8020, type: "food", rating: 4 }
];

let lang = "en";
let currentFilter = "all";
let map;
let markers = {};
let group;

function t() {
  return i18n[lang];
}

function stars(n) {
  return "★".repeat(n) + "☆".repeat(5 - n);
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
    html: `<div style="
      width:28px;height:28px;border-radius:50%;
      background:${color};border:2px solid #fff;
      box-shadow:0 2px 8px rgba(0,0,0,.4);
      display:flex;align-items:center;justify-content:center;
      font:700 12px/1 system-ui,sans-serif;color:#fff;
    ">${meta.rating}</div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
    popupAnchor: [0, -14]
  });
}

function getText(id) {
  return t().spots[id] || { name: "?", desc: "", tip: "" };
}

function popupHtml(meta) {
  const s = getText(meta.id);
  const badge = t().badge[meta.type] || meta.type;
  let extra = "";
  if (meta.elev) extra += `<div class="pop-extra">${meta.elev}${meta.diff ? " · " + meta.diff : ""}</div>`;
  return `
    <div class="pop">
      <div class="pop-title">${s.name}</div>
      <div class="pop-stars">${stars(meta.rating)} <span class="pop-mobile">${t().mobileLabel}</span></div>
      <span class="badge ${meta.type}">${badge}</span>
      ${extra}
      <p class="pop-desc">${s.desc}</p>
      <p class="pop-tip">💡 ${s.tip}</p>
    </div>`;
}

function createMarker(meta) {
  const m = L.marker([meta.lat, meta.lng], { icon: makeIcon(meta) });
  m.bindPopup(popupHtml(meta), { maxWidth: 280 });
  m.on("click", () => highlightCard(meta.id));
  markers[meta.id] = m;
  return m;
}

function renderFilters() {
  const f = t().filters;
  const el = document.getElementById("filters");
  el.innerHTML = `
    <button data-filter="all" class="${currentFilter === "all" ? "active" : ""}">${f.all}</button>
    <button data-filter="city" class="${currentFilter === "city" ? "active" : ""}">${f.city}</button>
    <button data-filter="photo" class="${currentFilter === "photo" ? "active" : ""}">${f.photo}</button>
    <button data-filter="nature" class="${currentFilter === "nature" ? "active" : ""}">${f.nature}</button>
    <button data-filter="alpine" class="${currentFilter === "alpine" ? "active" : ""}">${f.alpine}</button>
    <button data-filter="food" class="${currentFilter === "food" ? "active" : ""}">${f.food}</button>
  `;
  el.querySelectorAll("button").forEach(btn => {
    btn.onclick = () => {
      currentFilter = btn.dataset.filter;
      renderFilters();
      renderList();
      updateMarkersVisibility();
    };
  });
}

function renderList() {
  const list = document.getElementById("spot-list");
  const filtered = spotsMeta.filter(s => currentFilter === "all" || s.type === currentFilter);
  list.innerHTML = filtered.map(meta => {
    const s = getText(meta.id);
    const badge = t().badge[meta.type] || meta.type;
    const elev = meta.elev ? `<span class="elev">${meta.elev}</span>` : "";
    return `
      <div class="spot-card" data-id="${meta.id}">
        <div class="spot-head">
          <strong>${s.name}</strong>
          <span class="badge ${meta.type}">${badge}</span>
        </div>
        <div class="spot-stars">${stars(meta.rating)} <span class="mobile-lab">${t().mobileLabel}</span> ${elev}</div>
        <p>${s.desc}</p>
        <p class="tip">💡 ${s.tip}</p>
      </div>`;
  }).join("");

  list.querySelectorAll(".spot-card").forEach(card => {
    card.onclick = () => {
      const id = +card.dataset.id;
      const meta = spotsMeta.find(s => s.id === id);
      if (!meta) return;
      map.setView([meta.lat, meta.lng], meta.type === "alpine" ? 12 : 13, { animate: true });
      markers[id]?.openPopup();
      highlightCard(id);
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
  spotsMeta.forEach(meta => {
    if (currentFilter === "all" || meta.type === currentFilter) {
      group.addLayer(markers[meta.id]);
    }
  });
  if (group.getLayers().length) {
    map.fitBounds(group.getBounds().pad(0.15));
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
  // refresh popups
  spotsMeta.forEach(meta => {
    markers[meta.id]?.setPopupContent(popupHtml(meta));
  });
  renderFilters();
  renderList();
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
    btn.onclick = () => {
      lang = btn.dataset.lang;
      applyLang();
    };
  });

  applyLang();
}

document.addEventListener("DOMContentLoaded", init);
