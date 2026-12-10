const i18n = {
  en: {
    title: "📸 Bishkek & Ala-Archa",
    subtitle: "Photo zones • Peaks • Routes • City",
    legend: "<strong>Mobile ★</strong> = phone friendliness · <strong>Alpine</strong> = peaks/routes · <strong>Food</strong> = where to eat · Filters by type",
    filters: { all: "All", city: "City", photo: "Photo", nature: "Hike", alpine: "Alpine", food: "Food" },
    mobileLabel: "mobile",
    badge: { city: "city", nature: "hike", photo: "photo", alpine: "alpine", food: "food" },
    spots: {
      1: { name: "Ala-Too Square", desc: "Central square: Manas statue, flagpole, Historical Museum. Classic city + mountain shots.", tip: "Golden hour or flag ceremony. Wide open — excellent for phones." },
      2: { name: "Oak Park", desc: "Tree alleys and outdoor sculptures. Portraits and autumn colours.", tip: "Soft light under trees works great on mobile." },
      3: { name: "Victory Square", desc: "Yurt-shaped monument and eternal flame. Strong geometry.", tip: "Good contrast; better with evening lights." },
      4: { name: "Panfilov Park & Ferris Wheel", desc: "Park with Ferris wheel — elevated city and mountain views.", tip: "Ride the wheel for unique angles." },
      5: { name: "Osh Bazaar", desc: "Colours, spices, people. Authentic street photography.", tip: "Crowded, mixed light — use HDR carefully." },
      6: { name: "South hills viewpoint", desc: "Elevated spots south of the city: full Bishkek + Ala-Too panorama.", tip: "Sunrise/sunset magic. Very phone-friendly." },
      7: { name: "Chunkurchak viewpoint", desc: "~40 min from city. Ridges with capital framed by mountains.", tip: "Great panoramas for phones on clear days." },
      8: { name: "Ala-Archa Alplager (base)", desc: "Park base ~2100 m. River, spruce, start of all trails. Cafes & lodging.", tip: "Easy access, dramatic scale. Perfect mobile landscapes." },
      9: { name: "Ak-Sai Waterfall", desc: "Popular day hike (~4 km one way). Forest, meadows, cascade ~2860 m.", tip: "Phones handle daylight well. Classic photo stop." },
      10: { name: "Broken Heart Rock", desc: "Iconic rock with split silhouette. Famous photo landmark on Ak-Sai trail.", tip: "Excellent composition for phones. Mid-morning or late afternoon." },
      11: { name: "Ala-Archa River Trail", desc: "Easy riverside walk with wide valley views. Family-friendly.", tip: "Open, bright, easy framing — top mobile-friendly spot." },
      12: { name: "Racek Hut (Ratsek)", desc: "Legendary climbers’ hut ~3350–3400 m at the edge of Ak-Sai glacier. Base for most peaks.", tip: "Views of Korona, Free Korea, Semenov. Overnight for alpine starts." },
      13: { name: "Korona Hut", desc: "Higher metal hut ~3800 m on Ak-Sai moraine. Base for Korona towers.", tip: "Glacier approach. Crampons & rope often needed beyond Racek." },
      14: { name: "Peak Uchitel (Teacher)", desc: "~4530 m. Classic 1B training peak. Non-technical but steep & high. Big views of the cirque.", tip: "Usually from Racek. Good acclimatisation before harder peaks." },
      15: { name: "Peak Boks (Box)", desc: "~4240 m. Glacier + scree gully. Grade ~1B–2A. Close views of Free Korea & Korona.", tip: "Day climb from Racek. Watch loose rock in the gully." },
      16: { name: "Peak Korona (Crown)", desc: "Six rock towers, highest ~4860 m. Signature peak of Ala-Archa. Many routes 2A–6A.", tip: "Usually via Korona hut. Glacier + rock. Technical for most towers." },
      17: { name: "Peak Free Korea", desc: "~4740–4777 m. Famous north face. Serious alpine routes (5A–6A).", tip: "From Racek / glacier. Experienced climbers only." },
      18: { name: "Peak Semenov-Tian-Shansky", desc: "Highest in the range ~4895 m. Long serious routes from the Ak-Sai / Korona area.", tip: "High mountain expedition style. Not a day trip." },
      19: { name: "Adygene valley / lake area", desc: "Side valley west of main Ala-Archa. Lake, quieter trails, Peak Adygene ~4350 m (1B).", tip: "Good for less crowded hiking and photography." },
      20: { name: "Ak-Sai glacier viewpoint", desc: "Moraine and glacier edge near Racek / higher. Dramatic ice and peak amphitheatre.", tip: "Strong photo zone for alpinists and landscape shooters. Watch crevasses." },
      21: { name: "Cafe Faiza", desc: "Famous local spot for lagman, plov, manty and samsa. Generous portions, fair prices. Classic first Kyrgyz meal.", tip: "Go for lunch. Busy at peak hours — worth the wait." },
      22: { name: "Navat", desc: "Traditional Kyrgyz restaurant chain. Plov, beshbarmak, ethno décor and atmosphere.", tip: "Good for groups. Several branches in the centre." },
      23: { name: "Supara Ethno Complex", desc: "Ethno complex outside the city centre: yurts, national cuisine, cultural show. Strong tourist experience + food.", tip: "Book if possible. Combine with a short trip out of the centre." },
      24: { name: "SIERRA Coffee", desc: "Popular cafe for coffee, breakfast and light meals. Comfortable stop between sightseeing.", tip: "Several locations. Reliable for laptop or quick break." },
      25: { name: "State Historical Museum", desc: "Main museum on Ala-Too Square. History of Kyrgyzstan from ancient times to independence.", tip: "Pair with the square and flag ceremony." },
      26: { name: "Bishkek Central Mosque", desc: "Large modern mosque with impressive architecture. Important cultural and photo landmark.", tip: "Dress modestly. Exterior is very photogenic." },
      27: { name: "Frunze Museum", desc: "House-museum of Mikhail Frunze. Small but atmospheric Soviet-era history site.", tip: "Quick visit near the centre." },
    }
  },
  ru: {
    title: "📸 Бишкек и Ала-Арча",
    subtitle: "Фотозоны • Пики • Маршруты • Город",
    legend: "<strong>★ мобильная</strong> = удобство для телефона · <strong>Alpine</strong> = пики · <strong>Еда</strong> = где поесть · Фильтры по типу",
    filters: { all: "Все", city: "Город", photo: "Фото", nature: "Трек", alpine: "Альп", food: "Еда" },
    mobileLabel: "моб.",
    badge: { city: "город", nature: "трек", photo: "фото", alpine: "альп", food: "еда" },
    spots: {
      1: { name: "Площадь Ала-Тоо", desc: "Центр: статуя Манаса, флагшток, Исторический музей. Классика города на фоне гор.", tip: "Золотой час или церемония флага. Открыто — отлично для телефона." },
      2: { name: "Дубовый парк", desc: "Аллеи и скульптуры. Портреты и осенние краски.", tip: "Мягкий свет под деревьями хорошо ложится на телефон." },
      3: { name: "Площадь Победы", desc: "Монумент-юрта и вечный огонь. Сильная геометрия.", tip: "Хороший контраст; лучше с вечерней подсветкой." },
      4: { name: "Парк Панфилова и колесо", desc: "Парк с колесом обозрения — вид на город и горы с высоты.", tip: "Прокатитесь на колесе за необычными ракурсами." },
      5: { name: "Ошский базар", desc: "Цвета, специи, люди. Уличная фотография.", tip: "Толпа и смешанный свет — HDR осторожно." },
      6: { name: "Смотровая (южные холмы)", desc: "Возвышенности к югу: панорама Бишкека и Ала-Тоо.", tip: "Рассвет/закат. Очень удобно для телефона." },
      7: { name: "Смотровая Чункурчак", desc: "~40 мин от города. Хребты с видом на столицу в обрамлении гор.", tip: "Панорамы для телефона в ясные дни." },
      8: { name: "Ала-Арча, альплагерь (база)", desc: "База парка ~2100 м. Река, ели, старт всех троп. Кафе и ночлег.", tip: "Лёгкий доступ, мощный масштаб. Идеальные мобильные пейзажи." },
      9: { name: "Водопад Ак-Сай", desc: "Популярный дневной поход (~4 км). Лес, луга, каскад ~2860 м.", tip: "Телефон хорошо справляется днём. Классическая фототочка." },
      10: { name: "Скала «Разбитое сердце»", desc: "Знаменитая скала с расщелиной. Иконка на тропе к Ак-Саю.", tip: "Отличная композиция. Утро или ближе к закату." },
      11: { name: "Тропа вдоль реки Ала-Арча", desc: "Лёгкая прогулка с широкими видами долины. Для семей.", tip: "Открыто, светло — одно из самых удобных мест для телефона." },
      12: { name: "Хижина Рацека", desc: "Легендарная хижина ~3350–3400 м у ледника Ак-Сай. База для большинства вершин.", tip: "Виды на Корону, Свободную Корею, Семёнова. Ночёвка для ранних стартов." },
      13: { name: "Хижина Корона", desc: "Выше, металлическая ~3800 м на морене Ак-Сая. База под башни Короны.", tip: "Подход по леднику. Выше Рацека часто нужны кошки и верёвка." },
      14: { name: "Пик Учитель", desc: "~4530 м. Классика 1Б для тренировки. Не технический, но крутой и высокий. Виды на цирк.", tip: "Обычно с Рацека. Хорошая акклиматизация перед более сложными пиками." },
      15: { name: "Пик Бокс", desc: "~4240 м. Ледник + осыпной кулуар. ~1Б–2А. Виды на Свободную Корею и Корону.", tip: "Дневное восхождение с Рацека. Следите за живыми камнями в кулуаре." },
      16: { name: "Пик Корона", desc: "Шесть башен, высшая ~4860 м. Визитная карточка Ала-Арчи. Много маршрутов 2А–6А.", tip: "Обычно через хижину Корона. Ледник + скалы. Для большинства башен нужна техника." },
      17: { name: "Пик Свободная Корея", desc: "~4740–4777 м. Знаменитая северная стена. Серьёзные маршруты 5А–6А.", tip: "С Рацека / ледника. Только для опытных." },
      18: { name: "Пик Семёнова-Тян-Шанского", desc: "Высшая точка района ~4895 м. Длинные серьёзные маршруты из зоны Ак-Сай / Корона.", tip: "Экспедиционный характер. Не однодневка." },
      19: { name: "Ущелье Адыгене / озеро", desc: "Боковое ущелье западнее главной долины. Озеро, тише тропы, пик Адыгене ~4350 м (1Б).", tip: "Меньше людей — хорошо для трека и фото." },
      20: { name: "Смотровая на ледник Ак-Сай", desc: "Морена и край ледника у Рацека / выше. Лёд и амфитеатр вершин.", tip: "Сильная фотозона для альпинистов и пейзажистов. Осторожно с трещинами." },
      21: { name: "Кафе «Фаиза»", desc: "Легендарное место: лагман, плов, манты, самса. Большие порции, доступные цены. Классика для первого кыргызского обеда.", tip: "Лучше в обед. В час пик очередь — стоит подождать." },
      22: { name: "Нават", desc: "Сеть традиционных ресторанов. Плов, бешбармак, этно-атмосфера.", tip: "Удобно для компаний. Несколько филиалов в центре." },
      23: { name: "Этнокомплекс «Супара»", desc: "За городом: юрты, национальная кухня, культурная программа. Сильный туристический опыт + еда.", tip: "Лучше забронировать. Можно совместить с короткой поездкой." },
      24: { name: "SIERRA Coffee", desc: "Популярная кофейня: кофе, завтраки, лёгкая еда. Удобная остановка между осмотром города.", tip: "Несколько точек. Надёжно для перерыва." },
      25: { name: "Исторический музей", desc: "Главный музей на площади Ала-Тоо. История Кыргызстана от древности до независимости.", tip: "Совмещайте с площадью и церемонией флага." },
      26: { name: "Центральная мечеть", desc: "Большая современная мечеть, впечатляющая архитектура. Важная культурная и фототочка.", tip: "Скромная одежда. Фасад очень фотогеничен." },
      27: { name: "Музей Фрунзе", desc: "Дом-музей Михаила Фрунзе. Небольшой, но атмосферный советский исторический объект.", tip: "Быстрый визит недалеко от центра." },
    }
  }
};

const spotsMeta = [
  { id: 1, lat: 42.87639, lng: 74.60389, type: "city", rating: 5 },
  { id: 2, lat: 42.8785, lng: 74.6105, type: "city", rating: 5 },
  { id: 3, lat: 42.8768, lng: 74.5975, type: "city", rating: 4 },
  { id: 4, lat: 42.8750, lng: 74.6000, type: "city", rating: 4 },
  { id: 5, lat: 42.8740, lng: 74.5820, type: "city", rating: 3 },
  { id: 6, lat: 42.8300, lng: 74.5900, type: "photo", rating: 5 },
  { id: 7, lat: 42.7200, lng: 74.5200, type: "photo", rating: 5 },
  { id: 10, lat: 42.5500, lng: 74.4900, type: "photo", rating: 5 },
  { id: 20, lat: 42.5280, lng: 74.5020, type: "photo", rating: 4 },
  { id: 8, lat: 42.5624, lng: 74.4825, type: "nature", rating: 5 },
  { id: 9, lat: 42.5450, lng: 74.4950, type: "nature", rating: 4 },
  { id: 11, lat: 42.5550, lng: 74.4750, type: "nature", rating: 5 },
  { id: 19, lat: 42.5480, lng: 74.4550, type: "nature", rating: 4 },
  { id: 12, lat: 42.5320, lng: 74.4980, type: "alpine", rating: 3, diff: "hut", elev: "~3400 m" },
  { id: 13, lat: 42.5180, lng: 74.5100, type: "alpine", rating: 2, diff: "hut", elev: "~3800 m" },
  { id: 14, lat: 42.5250, lng: 74.4920, type: "alpine", rating: 2, diff: "1B", elev: "~4530 m" },
  { id: 15, lat: 42.5220, lng: 74.5050, type: "alpine", rating: 2, diff: "1B–2A", elev: "~4240 m" },
  { id: 16, lat: 42.5100, lng: 74.5150, type: "alpine", rating: 1, diff: "2A–6A", elev: "~4860 m" },
  { id: 17, lat: 42.5150, lng: 74.5200, type: "alpine", rating: 1, diff: "5A–6A", elev: "~4750 m" },
  { id: 18, lat: 42.5050, lng: 74.5250, type: "alpine", rating: 1, diff: "hard", elev: "~4895 m" },
  // Food
  { id: 21, lat: 42.8745, lng: 74.6120, type: "food", rating: 4 },
  { id: 22, lat: 42.8758, lng: 74.5985, type: "food", rating: 4 },
  { id: 23, lat: 42.7900, lng: 74.6200, type: "food", rating: 5 },
  { id: 24, lat: 42.8720, lng: 74.5950, type: "food", rating: 5 },
  // More tourist
  { id: 25, lat: 42.8768, lng: 74.6045, type: "city", rating: 4 },
  { id: 26, lat: 42.8805, lng: 74.6155, type: "city", rating: 5 },
  { id: 27, lat: 42.8775, lng: 74.6080, type: "city", rating: 3 }
];

let currentLang = "en";
let currentFilter = "all";
const markers = {};
let map;

function starsHtml(r) {
  let s = "";
  for (let i = 1; i <= 5; i++) s += i <= r ? "★" : "<span class='empty'>★</span>";
  return s;
}

function getSpotText(id) {
  return i18n[currentLang].spots[id];
}

function markerColor(meta) {
  if (meta.type === "alpine") return "#a78bfa";
  if (meta.type === "photo") return "#fb923c";
  if (meta.type === "food") return "#f43f5e";
  if (meta.rating >= 5) return "#22c55e";
  if (meta.rating >= 4) return "#3b82f6";
  return "#f59e0b";
}

function createMarker(meta) {
  const color = markerColor(meta);
  const label = meta.type === "alpine" && meta.diff ? meta.diff.slice(0, 3) : meta.rating;
  const icon = L.divIcon({
    className: "",
    html: `<div style="background:${color};width:30px;height:30px;border-radius:50%;border:3px solid #fff;box-shadow:0 3px 10px rgba(0,0,0,0.45);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;color:#fff;">${label}</div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15]
  });
  const marker = L.marker([meta.lat, meta.lng], { icon }).addTo(map);
  marker.on("click", () => {
    highlightCard(meta.id);
    updatePopup(meta.id);
  });
  markers[meta.id] = marker;
  return marker;
}

function updatePopup(id) {
  const meta = spotsMeta.find(s => s.id === id);
  const text = getSpotText(id);
  let metaLine = "";
  if (meta.diff || meta.elev) {
    metaLine = `<div class="popup-meta">${[meta.diff, meta.elev].filter(Boolean).join(" · ")}</div>`;
  }
  const content = `
    <div class="popup-title">${text.name}</div>
    <div class="popup-stars">${starsHtml(meta.rating)} <span style="color:#94a3b8;font-size:0.75rem">${i18n[currentLang].mobileLabel}</span></div>
    ${metaLine}
    <div class="popup-desc">${text.desc}</div>
    <div class="popup-tip">💡 ${text.tip}</div>
  `;
  markers[id].bindPopup(content).openPopup();
}

function renderFilters() {
  const f = i18n[currentLang].filters;
  const container = document.getElementById("filters");
  container.innerHTML = `
    <button data-filter="all" class="${currentFilter === "all" ? "active" : ""}">${f.all}</button>
    <button data-filter="city" class="${currentFilter === "city" ? "active" : ""}">${f.city}</button>
    <button data-filter="photo" class="${currentFilter === "photo" ? "active" : ""}">${f.photo}</button>
    <button data-filter="nature" class="${currentFilter === "nature" ? "active" : ""}">${f.nature}</button>
    <button data-filter="alpine" class="${currentFilter === "alpine" ? "active" : ""}">${f.alpine}</button>
    <button data-filter="food" class="${currentFilter === "food" ? "active" : ""}">${f.food}</button>
  `;
  container.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
      currentFilter = btn.dataset.filter;
      renderFilters();
      renderList();
    });
  });
}

function renderList() {
  const listEl = document.getElementById("spot-list");
  listEl.innerHTML = "";
  const filtered = spotsMeta.filter(s => currentFilter === "all" || s.type === currentFilter);
  filtered.sort((a, b) => a.id - b.id);

  filtered.forEach(meta => {
    const text = getSpotText(meta.id);
    const badgeLabel = i18n[currentLang].badge[meta.type] || meta.type;
    const tipClass = meta.type === "alpine" ? "tip alpine-tip" : "tip";

    let metaHtml = `<div class="meta-row"><span class="stars">${starsHtml(meta.rating)}</span><span>${i18n[currentLang].mobileLabel}</span>`;
    if (meta.diff) metaHtml += `<span class="diff">${meta.diff}</span>`;
    if (meta.elev) metaHtml += `<span class="height">${meta.elev}</span>`;
    metaHtml += `</div>`;

    const card = document.createElement("div");
    card.className = "spot-card";
    card.dataset.id = meta.id;
    card.innerHTML = `
      <h3>
        <span class="name">${text.name}</span>
        <span class="badge ${meta.type}">${badgeLabel}</span>
      </h3>
      ${metaHtml}
      <p>${text.desc}</p>
      <div class="${tipClass}">💡 ${text.tip}</div>
    `;
    card.addEventListener("click", () => {
      map.setView([meta.lat, meta.lng], meta.type === "alpine" ? 13 : 14, { animate: true });
      updatePopup(meta.id);
      highlightCard(meta.id);
    });
    listEl.appendChild(card);
  });
}

function highlightCard(id) {
  document.querySelectorAll(".spot-card").forEach(c => c.classList.remove("active"));
  const card = document.querySelector(`.spot-card[data-id="${id}"]`);
  if (card) {
    card.classList.add("active");
    card.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

function setLang(lang) {
  currentLang = lang;
  document.getElementById("btn-en").classList.toggle("active", lang === "en");
  document.getElementById("btn-ru").classList.toggle("active", lang === "ru");
  document.documentElement.lang = lang;
  document.getElementById("app-title").textContent = i18n[lang].title;
  document.getElementById("app-subtitle").textContent = i18n[lang].subtitle;
  document.getElementById("legend").innerHTML = i18n[lang].legend;
  renderFilters();
  renderList();
  const openId = Object.keys(markers).find(id => markers[id].isPopupOpen());
  if (openId) updatePopup(Number(openId));
}

map = L.map("map", { center: [42.70, 74.55], zoom: 10, zoomControl: true });
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "© OpenStreetMap",
  maxZoom: 18
}).addTo(map);

spotsMeta.forEach(createMarker);
const group = L.featureGroup(Object.values(markers));
map.fitBounds(group.getBounds().pad(0.12));
setLang("en");
