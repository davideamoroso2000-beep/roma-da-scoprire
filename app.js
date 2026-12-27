const places = [
  {
    id: "colosseo",
    name: "Colosseo",
    category: "Monumenti",
    icon: "🏛",
    color: "#b87658",
    coordinates: [41.8902, 12.4922],
    description: "Il simbolo senza tempo di Roma.",
    hours: ["08:30 – chiusura stagionale", "08:30 – chiusura stagionale", "08:30 – chiusura stagionale", "08:30 – chiusura stagionale", "08:30 – chiusura stagionale", "08:30 – chiusura stagionale", "08:30 – chiusura stagionale"],
    hoursNote: "L'orario di chiusura varia in base alla stagione; ultimo ingresso un'ora prima."
  },
  {
    id: "fontana-trevi",
    name: "Fontana di Trevi",
    category: "Monumenti",
    icon: "⛲",
    color: "#568078",
    coordinates: [41.9009, 12.4833],
    description: "Una meraviglia barocca nel cuore della città.",
    hours: ["Accessibile 24 ore", "Accessibile 24 ore", "Accessibile 24 ore", "Accessibile 24 ore", "Accessibile 24 ore", "Accessibile 24 ore", "Accessibile 24 ore"],
    hoursNote: "L'accesso alla vasca può essere soggetto a limitazioni temporanee."
  },
  {
    id: "pantheon",
    name: "Pantheon",
    category: "Monumenti",
    icon: "🏛",
    color: "#b87658",
    coordinates: [41.8986, 12.4769],
    description: "Duemila anni di storia sotto una cupola perfetta.",
    hours: ["09:00 – 19:00", "09:00 – 19:00", "09:00 – 19:00", "09:00 – 19:00", "09:00 – 19:00", "09:00 – 19:00", "09:00 – 19:00"],
    hoursNote: "Ultimo ingresso alle 18:30; orari soggetti a variazioni per celebrazioni e festività."
  },
  {
    id: "piazza-navona",
    name: "Piazza Navona",
    category: "Piazze",
    icon: "✦",
    color: "#b78c52",
    coordinates: [41.8992, 12.4731],
    description: "Barocco, artisti di strada e la Fontana dei Quattro Fiumi.",
    hours: ["Accessibile 24 ore", "Accessibile 24 ore", "Accessibile 24 ore", "Accessibile 24 ore", "Accessibile 24 ore", "Accessibile 24 ore", "Accessibile 24 ore"],
    hoursNote: "Piazza pubblica; eventuali eventi possono modificare temporaneamente l'accesso."
  },
  {
    id: "piazza-spagna",
    name: "Piazza di Spagna",
    category: "Piazze",
    icon: "✦",
    color: "#b78c52",
    coordinates: [41.9059, 12.4823],
    description: "La scalinata più amata della città.",
    hours: ["Accessibile 24 ore", "Accessibile 24 ore", "Accessibile 24 ore", "Accessibile 24 ore", "Accessibile 24 ore", "Accessibile 24 ore", "Accessibile 24 ore"],
    hoursNote: "Piazza e scalinata pubbliche; possono esserci limitazioni temporanee."
  },
  {
    id: "vaticani",
    name: "Musei Vaticani",
    category: "Musei",
    icon: "🎨",
    color: "#78779a",
    coordinates: [41.9065, 12.4536],
    description: "Un viaggio tra capolavori, fino alla Cappella Sistina.",
    hours: ["08:00 – 20:00", "08:00 – 20:00", "08:00 – 20:00", "08:00 – 20:00", "08:00 – 20:00", "08:00 – 20:00", "Chiuso*"],
    hoursNote: "*Aperto l'ultima domenica del mese, 09:00–14:00, salvo festività. Ultimo ingresso ordinario alle 18:00."
  },
  {
    id: "villa-borghese",
    name: "Villa Borghese",
    category: "Natura",
    icon: "🌿",
    color: "#6f8b61",
    coordinates: [41.9142, 12.4922],
    description: "Un'oasi verde con giardini, arte e scorci panoramici.",
    hours: ["07:00 – tramonto", "07:00 – tramonto", "07:00 – tramonto", "07:00 – tramonto", "07:00 – tramonto", "07:00 – tramonto", "07:00 – tramonto"],
    hoursNote: "Orario indicativo del parco; musei e attrazioni all'interno hanno orari propri."
  },
  {
    id: "trastevere",
    name: "Trastevere",
    category: "Quartieri",
    icon: "☕",
    color: "#ae795f",
    coordinates: [41.8897, 12.4691],
    description: "Vicoli pieni di vita, botteghe e sapori romani.",
    hours: ["Accessibile 24 ore", "Accessibile 24 ore", "Accessibile 24 ore", "Accessibile 24 ore", "Accessibile 24 ore", "Accessibile 24 ore", "Accessibile 24 ore"],
    hoursNote: "Quartiere pubblico; negozi, ristoranti e monumenti seguono orari propri."
  },
  {
    id: "foro-romano",
    name: "Foro Romano",
    category: "Monumenti",
    icon: "🏛",
    color: "#b87658",
    coordinates: [41.8925, 12.4853],
    description: "Il centro pulsante dell'antica Roma.",
    hours: ["08:30 – chiusura stagionale", "08:30 – chiusura stagionale", "08:30 – chiusura stagionale", "08:30 – chiusura stagionale", "08:30 – chiusura stagionale", "08:30 – chiusura stagionale", "08:30 – chiusura stagionale"],
    hoursNote: "L'orario di chiusura varia in base alla stagione; ultimo ingresso un'ora prima."
  }
];

const weekdays = ["Lunedì", "Martedì", "Mercoledì", "Giovedì", "Venerdì", "Sabato", "Domenica"];
const categories = [
  { name: "Tutti", color: "#526653" },
  { name: "Monumenti", color: "#b87658" },
  { name: "Musei", color: "#78779a" },
  { name: "Piazze", color: "#b78c52" },
  { name: "Natura", color: "#6f8b61" },
  { name: "Quartieri", color: "#ae795f" }
];

const map = L.map("map", { zoomControl: false }).setView([41.9005, 12.478], 14);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);
L.control.zoom({ position: "bottomright" }).addTo(map);

const markers = new Map();
let activeCategory = "Tutti";
let selectedPlace = places[0];

function createMarker(place) {
  const icon = L.divIcon({
    className: "",
    html: `<div class="custom-marker" style="--marker-color:${place.color}"><span>${place.icon}</span></div>`,
    iconSize: [35, 35],
    iconAnchor: [17, 32],
    popupAnchor: [0, -30]
  });
  const marker = L.marker(place.coordinates, { icon, title: place.name })
    .bindPopup(`
      <div class="popup-title">${place.name}</div>
      <div class="popup-category">${place.description}</div>
      <section class="popup-hours" aria-label="Orari settimanali">
        <h3 class="hours-heading">Orari di apertura</h3>
        <div class="hours-list">
          ${weekdays.map((day, index) => `
            <div class="hours-row">
              <span>${day}</span>
              <strong>${place.hours[index]}</strong>
            </div>`).join("")}
        </div>
        <p class="hours-note">${place.hoursNote}</p>
      </section>
    `, { maxWidth: 320 });
  marker.on("click", () => selectPlace(place, false));
  return marker;
}

places.forEach((place) => {
  const marker = createMarker(place);
  markers.set(place.id, marker);
  marker.addTo(map);
});

function renderFilters() {
  const filterContainer = document.getElementById("filters");
  filterContainer.replaceChildren(...categories.map((category) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filter-chip";
    button.setAttribute("aria-pressed", String(activeCategory === category.name));
    button.innerHTML = `<span class="filter-dot" style="--dot-color:${category.color}"></span>${category.name}`;
    button.addEventListener("click", () => {
      activeCategory = category.name;
      renderFilters();
      renderPlaces();
    });
    return button;
  }));
}

function getVisiblePlaces() {
  const query = document.getElementById("search").value.trim().toLocaleLowerCase("it");
  return places.filter((place) => {
    const matchesCategory = activeCategory === "Tutti" || place.category === activeCategory;
    const matchesSearch = `${place.name} ${place.category} ${place.description}`
      .toLocaleLowerCase("it").includes(query);
    return matchesCategory && matchesSearch;
  });
}

function renderPlaces() {
  const visiblePlaces = getVisiblePlaces();
  const list = document.getElementById("place-list");
  list.replaceChildren(...visiblePlaces.map((place) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "place-card";
    button.setAttribute("aria-current", String(selectedPlace.id === place.id));
    button.innerHTML = `
      <span class="place-icon" style="--icon-bg:${place.color}20">${place.icon}</span>
      <span class="place-info">
        <span class="place-name">${place.name}</span>
        <span class="place-category">${place.category}</span>
      </span>
      <span class="place-arrow" aria-hidden="true">↗</span>`;
    button.addEventListener("click", () => selectPlace(place, true));
    return button;
  }));
  document.getElementById("place-count").textContent = `${visiblePlaces.length} ${visiblePlaces.length === 1 ? "luogo" : "luoghi"}`;
  document.getElementById("empty-state").hidden = visiblePlaces.length > 0;

  places.forEach((place) => {
    const visible = visiblePlaces.includes(place);
    const marker = markers.get(place.id);
    if (visible && !map.hasLayer(marker)) marker.addTo(map);
    if (!visible && map.hasLayer(marker)) map.removeLayer(marker);
    marker.getElement()?.querySelector(".custom-marker")
      ?.classList.toggle("is-selected", selectedPlace.id === place.id);
  });
}

function selectPlace(place, moveMap) {
  selectedPlace = place;
  renderPlaces();
  if (moveMap) {
    map.flyTo(place.coordinates, Math.max(map.getZoom(), 15), { duration: 0.6 });
    markers.get(place.id).openPopup();
  }
}

document.getElementById("search").addEventListener("input", renderPlaces);
document.getElementById("clear-filters").addEventListener("click", () => {
  activeCategory = "Tutti";
  document.getElementById("search").value = "";
  renderFilters();
  renderPlaces();
});
document.getElementById("locate-me").addEventListener("click", () => {
  if (!navigator.geolocation) {
    window.alert("La geolocalizzazione non è supportata da questo browser.");
    return;
  }
  navigator.geolocation.getCurrentPosition(
    ({ coords }) => map.flyTo([coords.latitude, coords.longitude], 15, { duration: 0.8 }),
    () => window.alert("Impossibile ottenere la posizione. Controlla i permessi del browser."),
    { enableHighAccuracy: true, timeout: 10000 }
  );
});
document.addEventListener("keydown", (event) => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    document.getElementById("search").focus();
  }
});

renderFilters();
renderPlaces();
markers.get(selectedPlace.id).openPopup();
