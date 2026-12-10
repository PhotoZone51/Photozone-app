// ========== i18n ==========
const i18n = {
  en: {
    title: "📸 Bishkek Photo Spots",
    subtitle: "Best places for phone & camera • City + Ala-Archa",
    legend: "<strong>Mobile Camera Rating:</strong> 1★ hard / low light · 5★ perfect for phones (open, bright, easy framing)",
    filters: {
      all: "All",
      city: "City",
      nature: "Nature",
      photo: "Top Photo",
      five: "★★★★★ only"
    },
    mobileLabel: "mobile camera",
    badge: { city: "city", nature: "nature", photo: "photo" },
    spots: {
      1: {
        name: "Ala-Too Square",
        desc: "Central square with Manas statue, huge flagpole and Historical Museum. Classic city + mountain backdrop shots.",
        tip: "Best at golden hour or during flag ceremony. Wide open, very phone-friendly."
      },
      2: {
        name: "Oak Park (Dubovy Park)",
        desc: "Tree-lined paths and open-air sculptures. Great for portraits and autumn colors.",
        tip: "Soft light under trees works well on mobile. Easy framing."
      },
      3: {
        name: "Victory Square",
        desc: "Yurt-shaped monument and eternal flame. Strong geometric lines and city views.",
        tip: "Good contrast for phones. Slightly better with evening lights."
      },
      4: {
        name: "Panfilov Park & Ferris Wheel",
        desc: "Green park with Ferris wheel offering elevated city + mountain views.",
        tip: "Ride the wheel for unique angles. Mobile works well in good weather."
      },
      5: {
        name: "Osh Bazaar",
        desc: "Vibrant market colors, spices, people. Authentic street photography.",
        tip: "Crowded and mixed light — phones struggle a bit. Use HDR / night mode carefully."
      },
      6: {
        name: "City Viewpoint (south hills)",
        desc: "Elevated spots south of the city with full Bishkek + Ala-Too mountain panorama.",
        tip: "Sunrise/sunset magic. Wide open — excellent for phones."
      },
      7: {
        name: "Chunkurchak Gorge viewpoint",
        desc: "About 40 min from city. Ridges with full capital view framed by mountains.",
        tip: "Very phone-friendly panoramic shots. Clear air days are best."
      },
      8: {
        name: "Ala-Archa Alplager (base)",
        desc: "Main valley base in Ala-Archa National Park. River, spruce forest, snow peaks.",
        tip: "Easy access, dramatic scale. Perfect for mobile landscape shots."
      },
      9: {
        name: "Ak-Sai Waterfall trail",
        desc: "Popular hike to waterfall (~4 km one way). Forests, meadows, cascade.",
        tip: "Great scenery. Phones handle it well in daylight; steeper sections need care."
      },
      10: {
        name: "Broken Heart Rock (Ala-Archa)",
        desc: "Iconic rock formation with distinctive silhouette. Popular photo stop.",
        tip: "Excellent composition for phones. Best mid-morning or late afternoon."
      },
      11: {
        name: "Racek Hut area / glacier views",
        desc: "Higher alpine zone (~3300 m). Glacier and peak amphitheater views.",
        tip: "Epic but harder access & weather. Phones work, but conditions can be tough."
      },
      12: {
        name: "Ala-Archa River Trail",
        desc: "Easy riverside walk with wide valley and mountain views. Family-friendly.",
        tip: "Open, bright, easy framing — one of the most mobile-friendly spots."
      }
    }
  },
  ru: {
    title: "📸 Фотоместа Бишкека",
    subtitle: "Лучшие места для телефона и камеры • Город + Ала-Арча",
    legend: "<strong>Рейтинг для мобильной камеры:</strong> 1★ сложно / мало света · 5★ идеально для телефона (открыто, светло, легко кадрировать)",
    filters: {
      all: "Все",
      city: "Город",
      nature: "Природа",
      photo: "Топ фото",
      five: "Только ★★★★★"
    },
    mobileLabel: "мобильная камера",
    badge: { city: "город", nature: "природа", photo: "фото" },
    spots: {
      1: {
        name: "Площадь Ала-Тоо",
        desc: "Центральная площадь со статуей Манаса, огромным флагштоком и Историческим музеем. Классические кадры города на фоне гор.",
        tip: "Лучше всего в золотой час или во время церемонии флага. Открытое пространство — очень удобно для телефона."
      },
      2: {
        name: "Дубовый парк",
        desc: "Аллеи и скульптуры под открытым небом. Отлично для портретов и осенних красок.",
        tip: "Мягкий свет под деревьями хорошо ложится на мобильную камеру. Легко кадрировать."
      },
      3: {
        name: "Площадь Победы",
        desc: "Монумент в форме юрты и вечный огонь. Сильные геометрические линии и виды города.",
        tip: "Хороший контраст для телефона. Ещё лучше с вечерней подсветкой."
      },
      4: {
        name: "Парк Панфилова и колесо обозрения",
        desc: "Зелёный парк с колесом обозрения — вид на город и горы с высоты.",
        tip: "Прокатитесь на колесе для необычных ракурсов. Телефон справляется хорошо в ясную погоду."
      },
      5: {
        name: "Ошский базар",
        desc: "Яркие цвета рынка, специи, люди. Аутентичная уличная фотография.",
        tip: "Толпа и смешанный свет — телефону чуть сложнее. Используйте HDR / ночной режим осторожно."
      },
      6: {
        name: "Смотровая площадка (южные холмы)",
        desc: "Возвышенности к югу от города с панорамой Бишкека и гор Ала-Тоо.",
        tip: "Магия рассвета и заката. Открытое пространство — отлично для телефона."
      },
      7: {
        name: "Смотровая в ущелье Чункурчак",
        desc: "Около 40 минут от города. Хребты с видом на всю столицу в обрамлении гор.",
        tip: "Очень удобные панорамные кадры для телефона. Лучше в ясные дни."
      },
      8: {
        name: "Ала-Арча, альплагерь (база)",
        desc: "Главная долина в национальном парке Ала-Арча. Река, еловый лес, снежные вершины.",
        tip: "Лёгкий доступ, мощный масштаб. Идеально для мобильных пейзажей."
      },
      9: {
        name: "Тропа к водопаду Ак-Сай",
        desc: "Популярный поход к водопаду (~4 км в одну сторону). Лес, луга, каскад.",
        tip: "Красивые виды. Телефон хорошо справляется днём; на крутых участках будьте аккуратны."
      },
      10: {
        name: "Скала «Разбитое сердце» (Ала-Арча)",
        desc: "Знаменитая скала с узнаваемым силуэтом. Популярная фототочка.",
        tip: "Отличная композиция для телефона. Лучше утром или ближе к закату."
      },
      11: {
        name: "Район хижины Рацека / виды на ледник",
        desc: "Высокогорная зона (~3300 м). Виды на ледник и амфитеатр вершин.",
        tip: "Эпично, но сложнее доступ и погода. Телефон работает, но условия могут быть тяжёлыми."
      },
      12: {
        name: "Тропа вдоль реки Ала-Арча",
        desc: "Лёгкая прогулка вдоль реки с широкими видами долины и гор. Подходит для семей.",
        tip: "Открыто, светло, легко кадрировать — одно из самых удобных мест для телефона."
      }
    }
  }
};

// ========== Spot data (coordinates + type + rating) ==========
const spotsMeta = [
  { id: 1, lat: 42.87639, lng: 74.60389, type: "city", rating: 5 },
  { id: 2, lat: 42.8785, lng: 74.6105, type: "city", rating: 5 },
  { id: 3, lat: 42.8768, lng: 74.5975, type: "city", rating: 4 },
  { id: 4, lat: 42.8750, lng: 74.6000, type: "city", rating: 4 },
  { id: 5, lat: 42.8740, lng: 74.5820, type: "city", rating: 3 },
  { id: 6, lat: 42.8300, lng: 74.5900, type: "photo", rating: 5 },
  { id: 7, lat: 42.7200, lng: 74.5200, type: "nature", rating: 5 },
  { id: 8, lat: 42.5624, lng: 74.4825, type: "nature", rating: 5 },
  { id: 9, lat: 42.5450, lng: 74.4950, type: "nature", rating: 4 },
  { id: 10, lat: 42.5500, lng: 74.4900, type: "photo", rating: 5 },
  { id: 11, lat: 42.5200, lng: 74.5050, type: "nature", rating: 3 },
  { id: 12, lat: 42.5550, lng: 74.4750, type: "nature", rating: 5 }
];

let currentLang = "en";
let currentFilter = "all";
const markers = {};
let map;

function starsHtml(r) {
  let s = "";
  for (let i = 1; i <= 5; i++) {
    s += i <= r ? "★" : "<span class='empty'>★</span>";
  }
  return s;
}

function getSpotText(id) {
  return i18n[currentLang].spots[id];
}

function createMarker(meta) {
  const color = meta.rating >= 5 ? "#22c55e" : meta.rating >= 4 ? "#3b82f6" : "#f59e0b";
  const icon = L.divIcon({
    className: "",
    html: `<div style="
      background:${color};
      width:30px;height:30px;border-radius:50%;
      border:3px solid #fff;box-shadow:0 3px 10px rgba(0,0,0,0.45);
      display:flex;align-items:center;justify-content:center;
      font-size:13px;font-weight:700;color:#fff;">${meta.rating}</div>`,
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
  const content = `
    <div class="popup-title">${text.name}</div>
    <div class="popup-stars">${starsHtml(meta.rating)}</div>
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
    <button data-filter="nature" class="${currentFilter === "nature" ? "active" : ""}">${f.nature}</button>
    <button data-filter="photo" class="${currentFilter === "photo" ? "active" : ""}">${f.photo}</button>
    <button data-filter="5" class="${currentFilter === "5" ? "active" : ""}">${f.five}</button>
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
  const filtered = spotsMeta.filter(s => {
    if (currentFilter === "all") return true;
    if (currentFilter === "5") return s.rating === 5;
    return s.type === currentFilter;
  });

  filtered.forEach(meta => {
    const text = getSpotText(meta.id);
    const badgeLabel = i18n[currentLang].badge[meta.type] || meta.type;
    const card = document.createElement("div");
    card.className = "spot-card";
    card.dataset.id = meta.id;
    card.innerHTML = `
      <h3>
        <span class="name">${text.name}</span>
        <span class="badge ${meta.type}">${badgeLabel}</span>
      </h3>
      <div class="stars-row">
        <div class="stars">${starsHtml(meta.rating)}</div>
        <span class="rating-label">${i18n[currentLang].mobileLabel}</span>
      </div>
      <p>${text.desc}</p>
      <div class="tip">💡 ${text.tip}</div>
    `;
    card.addEventListener("click", () => {
      map.setView([meta.lat, meta.lng], 14, { animate: true });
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

  // Refresh open popup if any
  const openId = Object.keys(markers).find(id => markers[id].isPopupOpen());
  if (openId) updatePopup(Number(openId));
}

// ========== Init ==========
map = L.map("map", {
  center: [42.75, 74.55],
  zoom: 10,
  zoomControl: true
});

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "© OpenStreetMap",
  maxZoom: 18
}).addTo(map);

spotsMeta.forEach(createMarker);

const group = L.featureGroup(Object.values(markers));
map.fitBounds(group.getBounds().pad(0.15));

setLang("en");
