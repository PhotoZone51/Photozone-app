/* Kyrgyzstan Photo & Travel Map — expanded */
const i18n = {
  en: {
    title: "📸 Kyrgyzstan",
    subtitle: "Photo zones • Peaks • Lakes • Cities • Food — full country guide",
    legend: "<strong>Mobile ★</strong> = phone-camera friendliness (1 hard · 5 easy) · Filters: City · Photo · Nature · Alpine · Food",
    filters: { all: "All", city: "City", photo: "Photo", nature: "Nature", alpine: "Alpine", food: "Food" },
    mobileLabel: "mobile",
    badge: { city: "city", nature: "nature", photo: "photo", alpine: "alpine", food: "food" },
    spots: {
      // ——— Bishkek city ———
      1: { name: "Ala-Too Square", desc: "Main square of Bishkek: Manas statue, huge flagpole, Historical Museum, government buildings. Classic first stop. Open space with Ala-Too range visible on clear days.", tip: "Best at golden hour or during the hourly flag ceremony. Very wide — phones handle it easily. Night lights also work well." },
      2: { name: "Oak Park (Dubovy Park)", desc: "Central park with oak alleys, outdoor sculpture garden and quiet paths. Soft, filtered light ideal for portraits and relaxed walking shots.", tip: "Go in the morning or late afternoon. Tree canopy makes mobile portraits look professional." },
      3: { name: "Victory Square", desc: "Yurt-shaped monumental complex and eternal flame. Strong geometric lines and solemn atmosphere.", tip: "Evening illumination adds drama. Good contrast for black-and-white phone shots." },
      4: { name: "Panfilov Park & Ferris Wheel", desc: "Green park in the centre with a Ferris wheel that gives elevated views over the city and toward the mountains.", tip: "Ride the wheel near sunset for unique city + peaks frames. Steady the phone on the cabin rail." },
      5: { name: "Osh Bazaar (Bishkek)", desc: "The main market: spices, dried fruits, meat, clothes, chaos and colour. Best street-photography location in the capital.", tip: "Go early. Mixed shade and bright stalls — use HDR or tap to expose for faces. Ask before close portraits." },
      6: { name: "South hills / Chon-Aryk viewpoints", desc: "Hills south of the city with full panoramas of Bishkek and the Ala-Too wall behind it.", tip: "Sunrise and sunset are spectacular. Completely open — 5★ for phones. Bring a light jacket." },
      7: { name: "Chunkurchak", desc: "Mountain area ~40–50 min south of Bishkek. Ridges, ski base in winter, hiking and viewpoints in summer.", tip: "Clear days give sharp city + mountain layers. Easy access by car or taxi." },
      25: { name: "State Historical Museum", desc: "Main museum on Ala-Too Square. Archaeology, ethnography and modern history of Kyrgyzstan under one roof.", tip: "Combine with the square. Some halls are dim — phone photos of objects may need higher ISO or careful framing." },
      26: { name: "Bishkek Central Mosque", desc: "Large modern mosque with striking white architecture and minarets. One of the most photogenic buildings in the city.", tip: "Dress modestly. Exterior is excellent for phones; interior may have restrictions. Soft morning light is best." },
      27: { name: "Frunze Museum", desc: "House-museum dedicated to Mikhail Frunze. Small, atmospheric Soviet-era interiors.", tip: "Quick 30–40 min visit. Limited light inside — phones struggle a bit (3★)." },
      61: { name: "Philharmonic & Opera area", desc: "Soviet monumental architecture, fountains and open plazas around the Philharmonic. Good for city geometry shots.", tip: "Evening fountains and warm lights photograph well on mobile." },
      62: { name: "Atatürk Park", desc: "Large park with lake, walking paths and mountain views on clear days. Quieter than the centre.", tip: "Good for relaxed nature-in-city photos and golden-hour walks." },

      // ——— Bishkek food ———
      21: { name: "Cafe Faiza", desc: "Legendary local canteen-style place. Lagman, plov, manty, samsa, shorpo. Huge portions, very local prices. The classic first Kyrgyz meal in Bishkek.", tip: "Lunch is peak time — expect a short queue. Cash often preferred. No alcohol. Perfect for authentic atmosphere shots too." },
      22: { name: "Navat", desc: "Popular traditional restaurant chain. Beshbarmak, plov, kuurdak, ethno décor, sometimes live music. Several branches in the centre.", tip: "Good for groups and first-time visitors. Décor is photogenic. Mid-range prices." },
      23: { name: "Supara Ethno Complex", desc: "Ethno complex south of the centre: yurts, national cuisine, cultural shows, crafts. Strong tourist experience combined with food.", tip: "Book if possible, especially evenings. Great for photos of yurts + mountains. Combine with a short trip out of the city." },
      24: { name: "SIERRA Coffee", desc: "Reliable cafe chain for coffee, breakfast, brunch and light meals. Comfortable, Wi‑Fi, several locations.", tip: "Useful laptop / planning stop between sightseeing. Food is Western-friendly." },
      63: { name: "Frunze Restaurant", desc: "Modern Kyrgyz fine dining. Traditional ingredients with contemporary technique. One of the city’s more upscale dinner addresses.", tip: "Reserve for dinner. Beautiful plating — good for detail food photos if lighting allows." },
      64: { name: "Arzu / similar modern cafes", desc: "Modern cafe style with Kyrgyz and international dishes. Comfortable for mixed groups and daytime meals.", tip: "Good middle ground between local canteens and fine dining." },
      65: { name: "Chicken Star", desc: "Popular Korean-style cafe/restaurant on Erkindik. Casual, good for groups, sometimes events.", tip: "Evening atmosphere. Solid option when you want a break from lagman." },
      66: { name: "Kulikovsky / dessert cafes", desc: "Local confectionery and cafe chain. Cakes, coffee, quick sweet stop.", tip: "Easy for a break. Several branches across the city." },
      67: { name: "InLavash / fast local", desc: "Quick lavash, shawarma-style and fast local food. Budget, open late in some spots.", tip: "Useful after evening walks or late arrival." },

      // ——— Ala-Archa ———
      8: { name: "Ala-Archa Alplager (base)", desc: "Main base of Ala-Archa National Park ~2100 m. River, spruce forest, cafes, lodging, start of all major trails. Dramatic mountain walls right above you.", tip: "Easiest access from Bishkek (~40–50 min). Wide valley shots are perfect for phones. Pay park entrance." },
      9: { name: "Ak-Sai Waterfall", desc: "Popular day hike (~3–4 h round trip depending on pace). Forest, open meadows, cascade around 2800–2900 m.", tip: "Daylight is strong — phones do well. Classic stop; can be busy on weekends." },
      10: { name: "Broken Heart Rock (Ala-Archa)", desc: "Iconic split rock formation on the way to / near Ak-Sai trail. One of the most photographed landmarks in the park.", tip: "Mid-morning or late afternoon side light. Excellent composition for phones." },
      11: { name: "Ala-Archa River Trail", desc: "Easy riverside walk from the alplager with wide valley views. Suitable for families and casual visitors.", tip: "Open, bright, simple framing — top mobile-friendly nature spot near the city." },
      12: { name: "Racek Hut (Ratsek)", desc: "Legendary climbers’ hut ~3350–3400 m at the edge of the Ak-Sai glacier. Base for most technical peaks in the cirque.", tip: "Overnight recommended for alpine starts. Views of Korona, Free Korea, Semenov. Glacier travel beyond — experience needed." },
      13: { name: "Korona Hut", desc: "Higher metal hut ~3800 m on the Ak-Sai moraine. Staging point for the Korona towers.", tip: "Glacier approach from Racek. Crampons and rope often required. Serious alpine environment." },
      14: { name: "Peak Uchitel (Teacher)", desc: "~4530 m. Classic 1B training peak. Steep but non-technical for experienced hikers/climbers. Big views over the whole cirque.", tip: "Usually climbed from Racek. Excellent acclimatisation before harder objectives." },
      15: { name: "Peak Boks (Box)", desc: "~4240 m. Glacier + scree gully. Grade roughly 1B–2A. Close views of Free Korea and Korona.", tip: "Day climb from Racek in good conditions. Watch loose rock in the gully." },
      16: { name: "Peak Korona (Crown)", desc: "Six rock towers; highest around 4860 m. The signature peak of Ala-Archa. Routes range from moderate to very hard (2A–6A).", tip: "Most parties use Korona hut. Glacier + rock. Technical for the higher towers." },
      17: { name: "Peak Free Korea", desc: "~4740–4777 m. Famous for its steep north face. Serious alpine climbing (often 5A–6A).", tip: "Experienced climbers only. Approach from Racek / glacier." },
      18: { name: "Peak Semenov-Tian-Shansky", desc: "Highest summit in the Ala-Archa massif ~4895 m. Long, serious routes from the Ak-Sai / Korona side.", tip: "Expedition-style objective. Not a day trip from the alplager." },
      19: { name: "Adygene valley", desc: "Quieter side valley west of the main Ala-Archa gorge. Lake area, forests, Peak Adygene (~4350 m, about 1B).", tip: "Less crowded than Ak-Sai. Good for hiking and calmer photography." },
      20: { name: "Ak-Sai glacier viewpoint", desc: "Moraine and glacier edge near Racek and higher. Ice, crevasses and the full peak amphitheatre.", tip: "Strong landscape photo zone. Stay away from active crevasse zones unless equipped and experienced." },

      // ——— Issyk-Kul north ———
      28: { name: "Cholpon-Ata beach & Rukh Ordo", desc: "Main resort strip on the north shore. Beach, open-air cultural centre Rukh Ordo, mountains across the lake. Classic Issyk-Kul postcard.", tip: "Sunrise over the water is outstanding on phones. Evenings can be crowded in high season." },
      29: { name: "Cholpon-Ata petroglyphs", desc: "Open-air museum of Bronze/Iron Age rock carvings (Saka and later) with the lake and mountains as backdrop.", tip: "Morning light for the stones. Wide shots + close details of animals and hunters." },
      30: { name: "Grigorievka Gorge", desc: "Northern shore valley: river, spruce, alpine meadows, yurts in summer. Very popular day trip from the shore resorts.", tip: "Easy road access. Strong greens and mountain walls — phones love it." },
      31: { name: "Semenovka Gorge", desc: "Next valley east of Grigorievka. Waterfalls, denser forest, higher meadows. Slightly quieter.", tip: "Combine both gorges in one day if you have a car. Good waterfall detail shots." },
      68: { name: "Bosteri / north shore resorts", desc: "Resort area east of Cholpon-Ata. Beaches, hotels, evening promenades in season.", tip: "Sunset lake shots. Can be lively and noisy in July–August." },

      // ——— Karakol & east ———
      32: { name: "Karakol town", desc: "Main town of eastern Issyk-Kul. Base for Jeti-Oguz, Altyn-Arashan, high treks. Wooden architecture, Dungan and Russian heritage, lively bazaar.", tip: "Walk the old centre. Street photography is rewarding; mornings are quieter." },
      33: { name: "Holy Trinity Cathedral (Karakol)", desc: "Colourful wooden Orthodox cathedral, one of the most photographed buildings in Karakol.", tip: "Soft exterior light. Respect services if you enter. Phones handle the colours well." },
      34: { name: "Dungan Mosque (Karakol)", desc: "Unique wooden mosque built by Dungan (Hui) craftsmen in Chinese style, traditionally without nails.", tip: "Excellent architectural details for mobile close-ups. Modest dress." },
      35: { name: "Jeti-Oguz (Seven Bulls)", desc: "Famous red sandstone ridge near Karakol. The ‘Seven Bulls’ and surrounding cliffs are an Issyk-Kul icon.", tip: "Late afternoon light turns the rock deep red-orange. Very phone-friendly." },
      36: { name: "Broken Heart (Jeti-Oguz)", desc: "Heart-shaped red rock next to the Seven Bulls formation. Classic postcard angle.", tip: "Same light as the Seven Bulls. Easy walk from the viewpoint area." },
      37: { name: "Skazka Canyon (Fairy Tale)", desc: "Colourful eroded canyon on the southern shore. Towers, ridges and bands of red, orange and yellow sandstone.", tip: "Golden hour is magical. Completely open terrain — 5★ mobile. Wear sturdy shoes." },
      38: { name: "Barskoon valley & waterfalls", desc: "Valley on the south shore with waterfalls and Soviet-era monuments. Road continues toward high passes (e.g. toward Arabel).", tip: "Easy roadside stops. Good for cascading water and valley depth shots." },
      39: { name: "Altyn-Arashan", desc: "Hot-springs valley above Karakol. Hot pools, peaks, overnight guesthouses and yurts. Access by rugged 4WD or on foot.", tip: "Combine soaking with mountain photography. Weather changes fast; pack layers." },
      40: { name: "Karakol valley / Kök-Jayik", desc: "Mountain valley and ski area above Karakol. Summer meadows and wide alpine views; winter slopes.", tip: "Clear weather gives excellent phone panoramas. Popular for day hikes." },
      69: { name: "Przhevalsky Museum (Karakol)", desc: "Museum dedicated to explorer Nikolai Przhevalsky, with park and monument. Quiet historical stop.", tip: "Combine with a town walk. Gardens are pleasant for soft photos." },

      // ——— Issyk-Kul food ———
      59: { name: "Karakol ashlyanfu", desc: "Local must-eat: cold Dungan noodle dish with starch jelly, vinegar, garlic and spices. Sold in small cafes and market stalls, especially in the morning.", tip: "Try it for breakfast. Very local, cheap, photogenic bowls." },
      70: { name: "Karakol lagman & Uyghur cafes", desc: "Hand-pulled lagman and other Uyghur/Dungan dishes. Hearty, authentic, widely available in town.", tip: "Ask locals for their favourite small cafe — quality varies by place." },
      71: { name: "Issyk-Kul lakeside cafes", desc: "Fish (when available), lagman, shashlik and simple lakeside meals along the north and south shores.", tip: "Sunset dinners by the water. Quality is uneven — choose busier places." },

      // ——— Central Kyrgyzstan ———
      41: { name: "Song-Kul lake", desc: "High alpine lake at ~3016 m. Endless meadows, horses, yurts, 360° mountains. The classic image of nomadic Kyrgyzstan.", tip: "Sunrise and sunset reflections are unforgettable. Completely open — perfect for phones. Nights are cold even in summer." },
      42: { name: "Song-Kul yurt camps", desc: "Stay with shepherds or organised camps. Milky Way, horses at dusk, fresh dairy, silence.", tip: "Night sky is exceptional. Bring a warm sleeping bag and a power bank. Ask before photographing people closely." },
      43: { name: "Kochkor", desc: "Gateway town to Song-Kul. Felt (shyrdak) workshops, small market, homestays, CBT tourism office.", tip: "Good place to buy crafts and arrange transport or horses to the lake." },
      44: { name: "Tash-Rabat", desc: "Stone caravanserai from roughly the 15th century in a remote high valley. Silk Road atmosphere, dramatic setting.", tip: "Soft morning or evening light. Remote — plan transport and weather carefully." },
      45: { name: "Naryn", desc: "Mountain town on the Naryn river. Base for Tash-Rabat, central routes and further south.", tip: "River and canyon views around town. Practical overnight stop." },
      46: { name: "Kel-Suu lake", desc: "Spectacular high lake near the Chinese border. Cliffs, turquoise water, seasonal access and sometimes border-permit requirements.", tip: "Remote and stunning when open. Check current access, permits and road conditions." },
      72: { name: "Kochkor / Song-Kul food", desc: "Homestay meals: fresh bread, jam, dairy, simple lagman or beshbarmak. On the lake — meals in yurts with shepherds.", tip: "Support local families. Food is simple and hearty; dietary options can be limited." },

      // ——— South: Osh & around ———
      47: { name: "Sulaiman-Too (Osh)", desc: "UNESCO sacred mountain rising from the centre of Osh. Caves, viewpoints, museum, pilgrimage sites. Panoramas over the city and Fergana valley.", tip: "Climb for the view. Strong photo zone. Respect religious sites and modest dress." },
      48: { name: "Osh Jayma Bazaar", desc: "One of the largest and liveliest markets in Central Asia. Spices, produce, livestock areas, clothes, chaos and colour.", tip: "Go early. HDR helps. Ask before portraits. Excellent street photography." },
      49: { name: "Uzgen Minaret & mausoleums", desc: "11th–12th century Karakhanid brick architecture: minaret and cluster of mausoleums. Important historical stop between Osh and the east.", tip: "Clear morning light on the brick. Quiet compared with Osh." },
      50: { name: "Arslanbob", desc: "Huge walnut forest, waterfalls, village life in the south. Classic overnight destination for nature and culture.", tip: "Forest light is soft and beautiful. Trails can be muddy after rain." },
      51: { name: "Arslanbob Big Waterfall", desc: "Main cascade in the walnut-forest area. Popular short hike from the village.", tip: "Spray and green frame well on phones. Can be slippery near the water." },
      73: { name: "Osh city centre & mosques", desc: "Busy southern city with a different feel from Bishkek. Mix of markets, Soviet and newer architecture, strong Uzbek cultural influence.", tip: "Sulaiman-Too + bazaar fill most of a day. Evenings are lively." },

      // ——— South food ———
      60: { name: "Osh plov & market food", desc: "Southern-style plov, shorpo, samsa and other market food around Jayma Bazaar. Richer and often spicier than northern versions.", tip: "Eat where locals queue. Plov is often ready at midday." },
      74: { name: "Osh chaikhanas & lagman", desc: "Tea houses and small cafes serving lagman, manti and kebabs. Everyday southern Kyrgyz / Uzbek food culture.", tip: "Look for busy local places rather than pure tourist spots." },
      75: { name: "Arslanbob homestay meals", desc: "Village home cooking: bread, jam, eggs, simple lagman or fried dishes, walnuts and honey in season.", tip: "Part of the stay experience. Inform hosts about diet in advance if needed." },

      // ——— Alay / Peak Lenin ———
      52: { name: "Peak Lenin base camp area", desc: "Alay region. Base camps for Peak Lenin (7134 m) on a vast high plateau with enormous mountain views.", tip: "Acclimatise properly. Landscape scale is huge — phones capture the width well; long lenses help for the summit." },
      53: { name: "Peak Lenin (7134 m)", desc: "One of the most accessible 7000 m peaks in the world. Classic snow mountain of the Pamir / Trans-Alay.", tip: "Full expedition. Guides, experience and proper gear required. Not a trek." },
      54: { name: "Sary-Mogol & Alay valley", desc: "Wide high valley with yurts, pastures and clear views toward Peak Lenin and the Trans-Alay range. Strong Pamir feel.", tip: "Open space and dramatic light. Excellent phone panoramas. Basic services in villages." },
      76: { name: "Tulpar-Kol / Lenin viewpoint lakes", desc: "Small lakes and viewpoints in the Peak Lenin area used by trekkers and climbers for acclimatisation and photos.", tip: "Reflections of the big peak when the wind is calm. Cold and exposed." },

      // ——— West & north of Bishkek ———
      55: { name: "Sary-Chelek", desc: "UNESCO biosphere reserve. Turquoise mountain lake, dense forests, quieter and greener than Issyk-Kul. Multi-day trip from the main road.", tip: "Boat or shoreline walks. Colours are exceptional. Plan logistics — it is not a quick stop." },
      56: { name: "Toktogul reservoir", desc: "Large reservoir on the main road south. Cliffs, water and long views. Useful scenic break on the Bishkek–Osh journey.", tip: "Roadside viewpoints. Good for wide landscape phone shots." },
      57: { name: "Burana Tower", desc: "11th-century minaret near Tokmok, remains of the city of Balasagun, and a field of balbals (ancient stone figures). Easy day trip from Bishkek.", tip: "Climb the tower for steppe views. Combine with a short museum visit. Very accessible." },
      58: { name: "Boom Gorge", desc: "Dramatic canyon on the highway from Bishkek to Issyk-Kul. Steep rock walls and the river far below.", tip: "Short safe stops only — busy road. Good for quick canyon frames." },
      77: { name: "Konek / Kegety / other valleys", desc: "Several valleys south and southeast of Bishkek (Kegety, Issyk-Ata, etc.) with gorges, waterfalls and day-hike options.", tip: "Good alternatives when Ala-Archa is crowded. Check road conditions after rain." },

      // ——— Extra photo / nature ———
      78: { name: "South shore Issyk-Kul quiet beaches", desc: "Less developed stretches of the southern shore. Pebble beaches, open water, fewer hotels than the north.", tip: "Sunset and empty-beach shots. Wind can be strong — protect the phone." },
      79: { name: "Kyzyl-Tuu / eagle hunting demos", desc: "Village area known for traditional eagle hunting demonstrations for visitors (seasonal / by arrangement).", tip: "Powerful photo subject. Always ask permission and agree terms with the hunters." },
      80: { name: "Suusamyr valley", desc: "High valley on the way toward the south / Toktogul. Wide pastures, yurts in summer, big sky.", tip: "Road trip scenery. Good for landscape phone work from viewpoints." }
    }
  },
  ru: {
    title: "📸 Кыргызстан",
    subtitle: "Фотозоны • Пики • Озёра • Города • Еда — гид по всей стране",
    legend: "<strong>★ мобильная</strong> = удобство для телефона (1 сложно · 5 легко) · Фильтры: Город · Фото · Природа · Альп · Еда",
    filters: { all: "Все", city: "Город", photo: "Фото", nature: "Природа", alpine: "Альп", food: "Еда" },
    mobileLabel: "моб.",
    badge: { city: "город", nature: "природа", photo: "фото", alpine: "альп", food: "еда" },
    spots: {
      1: { name: "Площадь Ала-Тоо", desc: "Главная площадь Бишкека: Манас, огромный флагшток, Исторический музей, госучреждения. Классическая первая остановка. В ясную погоду виден хребет Ала-Тоо.", tip: "Лучше на золотой час или во время церемонии флага. Очень открытое пространство — телефону легко. Ночная подсветка тоже хороша." },
      2: { name: "Дубовый парк", desc: "Центральный парк с дубовыми аллеями, садом скульптур и тихими дорожками. Мягкий рассеянный свет — идеален для портретов.", tip: "Утро или поздний день. Крона деревьев делает мобильные портреты «дороже»." },
      3: { name: "Площадь Победы", desc: "Монументальный комплекс в форме юрты и Вечный огонь. Сильная геометрия и торжественная атмосфера.", tip: "Вечерняя подсветка добавляет драмы. Хороший контраст для ч/б на телефоне." },
      4: { name: "Парк Панфилова и колесо", desc: "Зелёный парк в центре с колесом обозрения — виды на город и горы.", tip: "Катайтесь ближе к закату. Телефон можно слегка опереть о бортик кабины." },
      5: { name: "Ошский базар (Бишкек)", desc: "Главный рынок: специи, сухофрукты, мясо, одежда, хаос и цвет. Лучшее место для уличной съёмки в столице.", tip: "Идите рано. Смешанная тень и яркие прилавки — HDR или экспонируйте по лицам. Спрашивайте перед крупными портретами." },
      6: { name: "Южные холмы / Чон-Арык", desc: "Холмы к югу от города с полной панорамой Бишкека и стены Ала-Тоо.", tip: "Рассвет и закат. Полностью открыто — 5★ для телефона. Возьмите лёгкую куртку." },
      7: { name: "Чункурчак", desc: "Горная зона ~40–50 мин к югу от Бишкека. Хребты, зимой база, летом треккинг и смотровые.", tip: "В ясную погоду резкие слои города и гор. Легко доехать на машине/такси." },
      25: { name: "Исторический музей", desc: "Главный музей на Ала-Тоо. Археология, этнография и новейшая история Кыргызстана.", tip: "Совмещайте с площадью. В некоторых залах темновато — для экспонатов телефону может не хватить света." },
      26: { name: "Центральная мечеть", desc: "Большая современная мечеть с выразительной белой архитектурой и минаретами. Одно из самых фотогеничных зданий города.", tip: "Скромная одежда. Фасад отлично снимается на телефон; внутри могут быть ограничения. Лучше мягкий утренний свет." },
      27: { name: "Музей Фрунзе", desc: "Дом-музей Михаила Фрунзе. Небольшие атмосферные интерьеры советской эпохи.", tip: "Визит на 30–40 мин. Внутри мало света — телефону сложнее (3★)." },
      61: { name: "Филармония и район театра", desc: "Советская монументальная архитектура, фонтаны и площади у Филармонии. Геометрия города.", tip: "Вечерние фонтаны и тёплый свет хорошо ловятся телефоном." },
      62: { name: "Парк Ататюрка", desc: "Большой парк с озером, дорожками и видами на горы в ясную погоду. Тише центра.", tip: "Спокойные «природные» кадры в городе и прогулки на золотой час." },

      21: { name: "Кафе «Фаиза»", desc: "Легендарная столовая. Лагман, плов, манты, самса, шорпо. Огромные порции, очень местные цены. Классика первого кыргызского обеда в Бишкеке.", tip: "Обед — час пик, бывает очередь. Часто удобнее наличные. Без алкоголя. Атмосфера тоже фотогенична." },
      22: { name: "Нават", desc: "Популярная сеть традиционных ресторанов. Бешбармак, плов, куурдак, этно-декор, иногда живая музыка. Несколько филиалов в центре.", tip: "Удобно для компаний и первого визита. Интерьер фотогеничен. Средний чек." },
      23: { name: "Этнокомплекс «Супара»", desc: "Этнокомплекс к югу от центра: юрты, национальная кухня, программа, ремёсла. Сильный туристический опыт + еда.", tip: "Лучше бронировать, особенно вечер. Юрты на фоне гор — отличные кадры." },
      24: { name: "SIERRA Coffee", desc: "Надёжная сеть кофеен: кофе, завтраки, бранчи, лёгкая еда. Удобно, Wi‑Fi, несколько точек.", tip: "Остановка между осмотром достопримечательностей. Еда ближе к западному формату." },
      63: { name: "Ресторан Frunze", desc: "Современная кыргызская кухня высокого уровня. Традиционные продукты в современной подаче. Один из более «вечерних» адресов города.", tip: "Бронируйте ужин. Красивая подача — можно снять детали, если позволяет свет." },
      64: { name: "Arzu и похожие кафе", desc: "Современный формат кафе с кыргызскими и международными блюдами. Удобно для смешанных компаний и дневных приёмов пищи.", tip: "Золотая середина между столовыми и fine dining." },
      65: { name: "Chicken Star", desc: "Популярное кафе/ресторан в корейском стиле на Эркиндике. Неформально, удобно для компаний, иногда мероприятия.", tip: "Вечерняя атмосфера. Хороший вариант, когда хочется перерыва от лагмана." },
      66: { name: "Kulikovsky / десертные кафе", desc: "Местная сеть кондитерских и кафе. Торты, кофе, быстрый сладкий перерыв.", tip: "Лёгкая остановка. Несколько филиалов по городу." },
      67: { name: "InLavash / быстрая еда", desc: "Быстрый лаваш, шаурма и локальный фастфуд. Бюджетно, в некоторых точках допоздна.", tip: "После вечерних прогулок или позднего приезда." },

      8: { name: "Ала-Арча Альплагерь", desc: "Главная база нацпарка Ала-Арча ~2100 м. Река, еловый лес, кафе, жильё, начало всех основных троп. Стены гор прямо над головой.", tip: "Легче всего из Бишкека (~40–50 мин). Широкие кадры долины — идеальны для телефона. Вход в парк платный." },
      9: { name: "Водопад Ак-Сай", desc: "Популярный дневной поход (~3–4 ч туда-обратно). Лес, луга, каскад около 2800–2900 м.", tip: "Дневной свет сильный — телефон справляется. Классика; в выходные бывает людно." },
      10: { name: "Скала «Разбитое сердце» (Ала-Арча)", desc: "Знаменитая расколотая скала на тропе к Ак-Саю. Одна из самых снимаемых точек парка.", tip: "Боковой свет в середине утра или ближе к вечеру. Отличная композиция для телефона." },
      11: { name: "Тропа вдоль реки Ала-Арча", desc: "Лёгкая прогулка от альплагеря вдоль реки с широкими видами долины. Подходит семьям.", tip: "Открыто, светло, простой кадр — топ мобильной природы у города." },
      12: { name: "Хижина Рацека", desc: "Легендарная альпинистская хижина ~3350–3400 м у края ледника Ак-Сай. База под большинство вершин цирка.", tip: "Ночёвка перед выходами. Виды на Корону, Свободную Корею, Семёнова. Дальше — ледник, нужен опыт." },
      13: { name: "Хижина Короны", desc: "Выше ~3800 м на морене Ак-Сай. Старт под башни Короны.", tip: "Ледниковый подход от Рацека. Часто кошки и верёвка. Серьёзная альпийская среда." },
      14: { name: "Пик Учитель", desc: "~4530 м. Классика 1Б. Круто, но для подготовленных не технично. Большие виды на весь цирк.", tip: "Обычно от Рацека. Отличная акклиматизация перед более сложными целями." },
      15: { name: "Пик Бокс", desc: "~4240 м. Ледник + осыпной кулуар. Примерно 1Б–2А. Близкие виды на Свободную Корею и Корону.", tip: "Дневной выход от Рацека в хорошую погоду. Осторожно с камнями в кулуаре." },
      16: { name: "Пик Корона", desc: "Шесть скальных башен; высшая ~4860 м. Символ Ала-Арчи. Маршруты от средних до очень сложных (2А–6А).", tip: "Чаще через хижину Короны. Ледник + скалы. Технично на верхних башнях." },
      17: { name: "Пик Свободная Корея", desc: "~4740–4777 м. Знаменит крутой северной стеной. Серьёзный альпинизм (часто 5А–6А).", tip: "Только для опытных. Подход от Рацека / ледника." },
      18: { name: "Пик Семёнова-Тян-Шанского", desc: "Высшая точка массива Ала-Арча ~4895 м. Длинные серьёзные маршруты со стороны Ак-Сая / Короны.", tip: "Экспедиционный формат. Не дневной выход от альплагеря." },
      19: { name: "Ущелье Адыгене", desc: "Более тихое боковое ущелье западнее основной Ала-Арчи. Озеро, лес, пик Адыгене (~4350 м, около 1Б).", tip: "Меньше людей, чем на Ак-Сае. Хорошо для треккинга и спокойных фото." },
      20: { name: "Смотровая на ледник Ак-Сай", desc: "Морена и край ледника у Рацека и выше. Лёд, трещины и полный амфитеатр вершин.", tip: "Сильная пейзажная зона. Не подходите к активным трещинам без снаряжения и опыта." },

      28: { name: "Чолпон-Ата и Рух Ордо", desc: "Главная курортная полоса северного берега. Пляж, культурный центр Рух Ордо, горы через озеро. Классическая открытка Иссык-Куля.", tip: "Рассвет над водой — отличный кадр на телефон. Вечерами в сезон людно." },
      29: { name: "Петроглифы Чолпон-Аты", desc: "Открытый музей наскальных рисунков бронзового/железного века (саки и позже) на фоне озера и гор.", tip: "Утренний свет по камням. Общие планы + крупные детали животных и охотников." },
      30: { name: "Ущелье Григорьевка", desc: "Долина северного берега: река, ели, альпийские луга, летом юрты. Очень популярный день из курортов.", tip: "Лёгкий подъезд. Сильная зелень и стены гор — телефон «любит» это." },
      31: { name: "Ущелье Семёновка", desc: "Соседняя долина восточнее Григорьевки. Водопады, более густой лес, луга выше. Чуть тише.", tip: "При наличии машины можно совместить оба ущелья. Хорошие детали водопадов." },
      68: { name: "Бостери / северный берег", desc: "Курортная зона восточнее Чолпон-Аты. Пляжи, отели, вечерние променады в сезон.", tip: "Закаты над озером. В июле–августе шумно и людно." },

      32: { name: "Каракол", desc: "Главный город восточного Иссык-Куля. База для Джети-Огуза, Алтын-Арашана, высокогорных треков. Деревянная архитектура, дунганское и русское наследие, живой базар.", tip: "Гуляйте по старому центру. Утренняя уличная съёмка спокойнее." },
      33: { name: "Свято-Троицкий собор", desc: "Яркий деревянный православный собор — одно из самых снимаемых зданий Каракола.", tip: "Мягкий свет снаружи. Уважайте службы, если заходите. Цвета телефон берёт хорошо." },
      34: { name: "Дунганская мечеть", desc: "Уникальная деревянная мечеть дунганских мастеров в китайском стиле, традиционно без гвоздей.", tip: "Отличные архитектурные детали для крупных планов. Скромная одежда." },
      35: { name: "Джети-Огуз (Семь быков)", desc: "Знаменитый красный скальный гребень у Каракола. «Семь быков» — символ Иссык-Куля.", tip: "Поздний дневной свет делает камень глубоко красно-оранжевым. Очень удобно для телефона." },
      36: { name: "«Разбитое сердце» (Джети-Огуз)", desc: "Красная скала в форме сердца рядом с Семью быками. Классический открыточный ракурс.", tip: "Тот же свет, что и у Семи быков. Короткая прогулка от смотровой." },
      37: { name: "Каньон Сказка", desc: "Цветной эродированный каньон на южном берегу. Башни, гребни, полосы красного, оранжевого и жёлтого песчаника.", tip: "Золотой час волшебный. Полностью открытый рельеф — 5★ для мобильной съёмки. Удобная обувь." },
      38: { name: "Барскоон и водопады", desc: "Долина южного берега с водопадами и советскими памятниками. Дорога ведёт к высоким перевалам.", tip: "Лёгкие остановки у дороги. Хорошо для воды и глубины долины." },
      39: { name: "Алтын-Арашан", desc: "Долина горячих источников выше Каракола. Купальни, пики, ночёвки в гостевых домах и юртах. Подъезд на жёстком 4WD или пешком.", tip: "Совмещайте купание и горные фото. Погода меняется быстро — слои одежды." },
      40: { name: "Долина Каракол / Кёк-Джайык", desc: "Горная долина и лыжная зона выше Каракола. Летом луга и широкие виды; зимой склоны.", tip: "В ясную погоду отличные панорамы на телефон. Популярно для дневных походов." },
      69: { name: "Музей Пржевальского", desc: "Музей исследователя Николая Пржевальского, парк и памятник. Спокойная историческая остановка.", tip: "Совмещайте с прогулкой по городу. Сад приятен для мягких кадров." },

      59: { name: "Ашлянфу в Караколе", desc: "Местный must-eat: холодное дунганское блюдо с крахмальной лапшой/желе, уксусом, чесноком и специями. В маленьких кафе и на рынке, особенно утром.", tip: "Попробуйте на завтрак. Дёшево, локально, миски хорошо смотрятся на фото." },
      70: { name: "Лагман и уйгурские кафе Каракола", desc: "Лагман ручной тяги и другие уйгурские/дунганские блюда. Сытно, аутентично, много где в городе.", tip: "Спрашивайте у местных любимое маленькое кафе — качество разное." },
      71: { name: "Кафе у Иссык-Куля", desc: "Рыба (когда есть), лагман, шашлык и простая еда у воды на северном и южном берегах.", tip: "Ужины на закате у озера. Качество разное — выбирайте более людные места." },

      41: { name: "Озеро Сон-Куль", desc: "Высокогорное озеро ~3016 м. Бескрайние луга, лошади, юрты, горы на 360°. Классический образ кочевого Кыргызстана.", tip: "Рассвет и закат с отражениями незабываемы. Полностью открыто — идеально для телефона. Ночи холодные даже летом." },
      42: { name: "Юртовые лагеря Сон-Куля", desc: "Ночёвка у пастухов или в организованных лагерях. Млечный путь, лошади на закате, свежая молочка, тишина.", tip: "Ночное небо исключительное. Тёплый спальник и пауэрбанк. Спрашивайте перед крупными портретами людей." },
      43: { name: "Кочкор", desc: "Город-ворота к Сон-Кулю. Мастерские войлока (шырдак), рынок, гостевые дома, офис CBT.", tip: "Удобно купить ремёсла и договориться о транспорте или лошадях к озеру." },
      44: { name: "Таш-Рабат", desc: "Каменный караван-сарай примерно XV века в глухой высокой долине. Атмосфера Шёлкового пути, драматичный пейзаж.", tip: "Мягкий утренний или вечерний свет. Удалённо — планируйте транспорт и погоду." },
      45: { name: "Нарын", desc: "Горный город на реке Нарын. База для Таш-Рабата и маршрутов центра.", tip: "Виды реки и каньонов. Практичная ночёвка." },
      46: { name: "Озеро Кель-Суу", desc: "Эффектное высокогорное озеро у китайской границы. Скалы, бирюза, сезонный доступ и иногда погранразрешения.", tip: "Когда открыто — очень красиво. Проверяйте доступ, пропуска и дорогу." },
      72: { name: "Еда в Кочкоре и на Сон-Куле", desc: "Еда в гостевых домах: хлеб, варенье, молочка, простой лагман или бешбармак. На озере — еда в юртах у пастухов.", tip: "Поддерживайте местные семьи. Еда простая и сытная; выбор по диете может быть ограничен." },

      47: { name: "Сулайман-Тоо (Ош)", desc: "Священная гора ЮНЕСКО в центре Оша. Пещеры, смотровые, музей, места паломничества. Панорамы города и Ферганской долины.", tip: "Поднимитесь ради вида. Сильная фотозона. Уважайте религиозные места и скромную одежду." },
      48: { name: "Базар Джайма (Ош)", desc: "Один из крупнейших и живых рынков Центральной Азии. Специи, продукты, скот, одежда, хаос и цвет.", tip: "Идите рано. HDR помогает. Спрашивайте перед портретами. Отличная уличная съёмка." },
      49: { name: "Узгенский минарет и мавзолеи", desc: "Кирпичная архитектура караханидов XI–XII вв.: минарет и группа мавзолеев. Важная историческая точка между Ошем и востоком.", tip: "Утренний свет по кирпичу. Тише, чем Ош." },
      50: { name: "Арсланбоб", desc: "Огромный ореховый лес, водопады, сельская жизнь на юге. Классика для ночёвки «природа + культура».", tip: "Лесной свет мягкий и красивый. После дождя тропы бывают грязными." },
      51: { name: "Большой водопад Арсланбоба", desc: "Главный каскад в зоне орехового леса. Популярный короткий поход от села.", tip: "Брызги и зелень хорошо ловятся телефоном. У воды скользко." },
      73: { name: "Центр Оша и мечети", desc: "Южный город с другим характером, чем Бишкек. Рынки, советская и новая застройка, сильное узбекское влияние.", tip: "Сулайман-Тоо + базар закрывают большую часть дня. Вечера оживлённые." },

      60: { name: "Плов и еда базара в Оше", desc: "Южный плов, шорпо, самса и другая еда вокруг Джаймы. Часто насыщеннее и острее, чем на севере.", tip: "Ешьте там, где очередь из местных. Плов часто готов к полудню." },
      74: { name: "Чайханы и лагман Оша", desc: "Чайханы и маленькие кафе с лагманом, мантами и шашлыком. Повседневная южная кыргызская/узбекская еда.", tip: "Ищите людные местные точки, а не чисто туристические." },
      75: { name: "Еда в гостевых домах Арсланбоба", desc: "Домашняя еда: хлеб, варенье, яйца, простой лагман или жареное, сезонно орехи и мёд.", tip: "Часть опыта проживания. Сообщите хозяевам о диете заранее." },

      52: { name: "Район базовых лагерей пика Ленина", desc: "Алай. Базовые лагеря под пик Ленина (7134 м) на огромном высоком плато с грандиозными видами.", tip: "Правильная акклиматизация. Масштаб огромный — телефон хорошо берёт ширину; для вершины полезен зум." },
      53: { name: "Пик Ленина (7134 м)", desc: "Один из самых доступных семитысячников мира. Классическая снежная вершина Памира / Заалая.", tip: "Полноценная экспедиция. Нужны гиды, опыт и снаряжение. Это не трек." },
      54: { name: "Сары-Могол и Алайская долина", desc: "Широкая высокая долина с юртами, пастбищами и видами на пик Ленина и Заалайский хребет. Сильный «памирский» характер.", tip: "Открытое пространство и драматичный свет. Отличные панорамы на телефон. В сёлах базовый сервис." },
      76: { name: "Тулпар-Кёль / озёра у Ленина", desc: "Небольшие озёра и смотровые в районе пика Ленина для акклиматизации и фото.", tip: "Отражения большой вершины в безветрие. Холодно и открыто." },

      55: { name: "Сары-Челек", desc: "Биосферный резерват ЮНЕСКО. Бирюзовое горное озеро, густые леса, тише и зеленее Иссык-Куля. Поездка на несколько дней от основной трассы.", tip: "Лодка или берег. Цвета исключительные. Планируйте логистику — это не быстрая остановка." },
      56: { name: "Токтогульское водохранилище", desc: "Большое водохранилище на трассе на юг. Скалы, вода, дальние виды. Удобный живописный перерыв на пути Бишкек–Ош.", tip: "Смотровые у дороги. Хорошо для широких пейзажей на телефон." },
      57: { name: "Башня Бурана", desc: "Минарет XI века у Токмака, остатки города Баласагун и поле балбалов. Лёгкий день из Бишкека.", tip: "Подняться на башню — виды на степь. Совмещайте с коротким музеем. Очень доступно." },
      58: { name: "Боомское ущелье", desc: "Драматичный каньон на трассе из Бишкека к Иссык-Кулю. Крутые стены и река внизу.", tip: "Только короткие безопасные остановки — оживлённая дорога. Быстрые кадры каньона." },
      77: { name: "Кегеты / Иссык-Ата и другие ущелья", desc: "Несколько долин к югу и юго-востоку от Бишкека (Кегеты, Иссык-Ата и др.) с ущельями, водопадами и дневными маршрутами.", tip: "Альтернатива, когда в Ала-Арче людно. После дождя проверяйте дорогу." },

      78: { name: "Тихие пляжи южного берега Иссык-Куля", desc: "Менее застроенные участки южного берега. Галечные пляжи, открытая вода, меньше отелей, чем на севере.", tip: "Закаты и «пустой» пляж. Ветер бывает сильным — берегите телефон." },
      79: { name: "Кызыл-Туу / показы беркутчи", desc: "Район, где для гостей устраивают традиционные показы охоты с беркутом (сезонно / по договорённости).", tip: "Сильный сюжет. Всегда спрашивайте разрешение и договаривайтесь с охотниками." },
      80: { name: "Суусамырская долина", desc: "Высокая долина по пути на юг / к Токтогулу. Широкие пастбища, летом юрты, большое небо.", tip: "Пейзажи с дороги. Хорошо для ландшафтной съёмки со смотровых." }
    }
  }
};

const spotsMeta = [
  // Bishkek city
  { id: 1, lat: 42.87639, lng: 74.60389, type: "city", rating: 5 },
  { id: 2, lat: 42.8785, lng: 74.6105, type: "city", rating: 5 },
  { id: 3, lat: 42.8800, lng: 74.6150, type: "city", rating: 4 },
  { id: 4, lat: 42.8750, lng: 74.6080, type: "city", rating: 5 },
  { id: 5, lat: 42.8740, lng: 74.5820, type: "city", rating: 3 },
  { id: 6, lat: 42.8200, lng: 74.5900, type: "photo", rating: 5 },
  { id: 7, lat: 42.6500, lng: 74.6500, type: "photo", rating: 5 },
  { id: 25, lat: 42.8768, lng: 74.6045, type: "city", rating: 4 },
  { id: 26, lat: 42.8805, lng: 74.6155, type: "city", rating: 5 },
  { id: 27, lat: 42.8775, lng: 74.6080, type: "city", rating: 3 },
  { id: 61, lat: 42.8740, lng: 74.6065, type: "city", rating: 4 },
  { id: 62, lat: 42.8500, lng: 74.5700, type: "nature", rating: 4 },

  // Bishkek food
  { id: 21, lat: 42.8745, lng: 74.6120, type: "food", rating: 4 },
  { id: 22, lat: 42.8758, lng: 74.5985, type: "food", rating: 4 },
  { id: 23, lat: 42.7900, lng: 74.6200, type: "food", rating: 5 },
  { id: 24, lat: 42.8720, lng: 74.5950, type: "food", rating: 5 },
  { id: 63, lat: 42.8735, lng: 74.6010, type: "food", rating: 4 },
  { id: 64, lat: 42.8760, lng: 74.6000, type: "food", rating: 4 },
  { id: 65, lat: 42.8690, lng: 74.6050, type: "food", rating: 4 },
  { id: 66, lat: 42.8710, lng: 74.6090, type: "food", rating: 5 },
  { id: 67, lat: 42.8700, lng: 74.5920, type: "food", rating: 3 },

  // Ala-Archa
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

  // Issyk-Kul north
  { id: 28, lat: 42.6490, lng: 77.0820, type: "nature", rating: 5 },
  { id: 29, lat: 42.6550, lng: 77.0600, type: "photo", rating: 5 },
  { id: 30, lat: 42.7200, lng: 77.4500, type: "nature", rating: 5 },
  { id: 31, lat: 42.7300, lng: 77.5200, type: "nature", rating: 5 },
  { id: 68, lat: 42.6550, lng: 77.1800, type: "nature", rating: 4 },

  // Karakol & east
  { id: 32, lat: 42.4900, lng: 78.3930, type: "city", rating: 4 },
  { id: 33, lat: 42.4915, lng: 78.3910, type: "city", rating: 5 },
  { id: 34, lat: 42.4880, lng: 78.3950, type: "city", rating: 5 },
  { id: 35, lat: 42.3400, lng: 78.2300, type: "photo", rating: 5 },
  { id: 36, lat: 42.3380, lng: 78.2280, type: "photo", rating: 5 },
  { id: 37, lat: 42.1550, lng: 77.3550, type: "photo", rating: 5 },
  { id: 38, lat: 42.1200, lng: 77.6000, type: "nature", rating: 4 },
  { id: 39, lat: 42.3600, lng: 78.5200, type: "nature", rating: 4 },
  { id: 40, lat: 42.4000, lng: 78.4800, type: "nature", rating: 4 },
  { id: 69, lat: 42.4950, lng: 78.4000, type: "city", rating: 3 },

  // Issyk-Kul food
  { id: 59, lat: 42.4905, lng: 78.3940, type: "food", rating: 4 },
  { id: 70, lat: 42.4890, lng: 78.3920, type: "food", rating: 4 },
  { id: 71, lat: 42.6400, lng: 77.1000, type: "food", rating: 3 },

  // Central
  { id: 41, lat: 41.8300, lng: 75.1500, type: "nature", rating: 5 },
  { id: 42, lat: 41.8400, lng: 75.1400, type: "nature", rating: 5 },
  { id: 43, lat: 42.2150, lng: 75.7550, type: "city", rating: 3 },
  { id: 44, lat: 40.8200, lng: 75.2900, type: "photo", rating: 5 },
  { id: 45, lat: 41.4280, lng: 75.9910, type: "city", rating: 3 },
  { id: 46, lat: 40.6500, lng: 76.3500, type: "nature", rating: 4 },
  { id: 72, lat: 42.2160, lng: 75.7560, type: "food", rating: 4 },

  // South Osh
  { id: 47, lat: 40.5290, lng: 72.7820, type: "photo", rating: 5 },
  { id: 48, lat: 40.5300, lng: 72.8000, type: "city", rating: 3 },
  { id: 49, lat: 40.7680, lng: 73.3000, type: "city", rating: 4 },
  { id: 50, lat: 41.3350, lng: 72.9300, type: "nature", rating: 5 },
  { id: 51, lat: 41.3400, lng: 72.9400, type: "photo", rating: 5 },
  { id: 73, lat: 40.5280, lng: 72.7950, type: "city", rating: 4 },

  // South food
  { id: 60, lat: 40.5310, lng: 72.8020, type: "food", rating: 4 },
  { id: 74, lat: 40.5320, lng: 72.7980, type: "food", rating: 4 },
  { id: 75, lat: 41.3360, lng: 72.9320, type: "food", rating: 4 },

  // Alay
  { id: 52, lat: 39.3500, lng: 72.9000, type: "alpine", rating: 2, diff: "base", elev: "~3600 m" },
  { id: 53, lat: 39.3450, lng: 72.9200, type: "alpine", rating: 1, diff: "snow", elev: "7134 m" },
  { id: 54, lat: 39.6800, lng: 72.8800, type: "nature", rating: 5 },
  { id: 76, lat: 39.3600, lng: 72.9100, type: "photo", rating: 4 },

  // West & other
  { id: 55, lat: 41.8800, lng: 71.9500, type: "nature", rating: 5 },
  { id: 56, lat: 41.8800, lng: 72.9000, type: "nature", rating: 4 },
  { id: 57, lat: 42.7480, lng: 75.2500, type: "city", rating: 4 },
  { id: 58, lat: 42.5500, lng: 75.8500, type: "nature", rating: 4 },
  { id: 77, lat: 42.7000, lng: 74.9000, type: "nature", rating: 4 },
  { id: 78, lat: 42.1800, lng: 77.2000, type: "photo", rating: 5 },
  { id: 79, lat: 42.5500, lng: 76.9000, type: "photo", rating: 4 },
  { id: 80, lat: 42.2000, lng: 73.9000, type: "nature", rating: 4 }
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
  m.bindPopup(popupHtml(meta), { maxWidth: 300 });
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
