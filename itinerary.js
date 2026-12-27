const places = {
  home: { name: "Via Sardegna 29", coordinates: [41.90895, 12.48966] },
  col: { name: "Colosseo", coordinates: [41.89021, 12.49223] },
  for: { name: "Foro Romano", coordinates: [41.89209, 12.48644] },
  cam: { name: "Campidoglio", coordinates: [41.89317, 12.48279] },
  boc: { name: "Bocca della Verità", coordinates: [41.88824, 12.48144] },
  ara: { name: "Giardino degli Aranci", coordinates: [41.88513, 12.48039] },
  tre: { name: "Fontana di Trevi", coordinates: [41.90093, 12.48331] },
  spa: { name: "Piazza di Spagna", coordinates: [41.9057, 12.48233] },
  vat: { name: "Musei Vaticani", coordinates: [41.90649, 12.45364] },
  squ: { name: "Piazza San Pietro", coordinates: [41.90222, 12.45729] },
  pie: { name: "Basilica di San Pietro", coordinates: [41.90217, 12.45394] },
  acq: { name: "Parco degli Acquedotti", coordinates: [41.85039, 12.55746] },
  nav: { name: "Piazza Navona", coordinates: [41.89916, 12.47307] },
  pan: { name: "Pantheon", coordinates: [41.89861, 12.47688] },
  fio: { name: "Campo de’ Fiori", coordinates: [41.8956, 12.47218] },
  cin: { name: "Cinecittà si Mostra", coordinates: [41.84962, 12.5746] },
  cas: { name: "Castel Sant’Angelo", coordinates: [41.90306, 12.46628] },
  bar: { name: "Palazzo Barberini", coordinates: [41.90336, 12.48983] },
  cor: { name: "Galleria Corsini", coordinates: [41.89322, 12.46684] },
  bor: { name: "Galleria Borghese", coordinates: [41.91421, 12.49214] }
};

const days = [
  {
    label: "Venerdì 1",
    date: "Venerdì 1 gennaio",
    stops: [
      { time: "13:30", place: "home" },
      { time: "14:15", place: "col", note: "Confermate l’ingresso con il venditore" },
      { time: "15:15", place: "for" },
      { time: "16:15", place: "cam" },
      { time: "16:45", place: "boc", note: "Orario festivo da controllare" },
      { time: "17:15", place: "ara", note: "Chiude alle 18:00" },
      { time: "18:15", place: "tre" },
      { time: "19:00", place: "spa", note: "Poi rientro a piedi" }
    ]
  },
  {
    label: "Sabato 2",
    date: "Sabato 2 gennaio",
    stops: [
      { time: "07:15", place: "home", note: "Metro A fino a Ottaviano" },
      { time: "08:00", place: "vat" },
      { time: "11:30", place: "pie", note: "Poi pranzo" },
      { time: "14:00", place: "acq", note: "Metro A, Giulio Agricola; fino alle 15:30" },
      { time: "16:45", place: "nav" },
      { time: "17:30", place: "pan" },
      { time: "18:30", place: "fio", note: "Cena con Davide" }
    ]
  },
  {
    label: "Sabato 2 · Davide",
    date: "Sabato 2 gennaio · programma con Davide",
    stops: [
      { time: "07:15", place: "home", note: "Con il gruppo; metro A fino a Ottaviano" },
      { time: "08:00", place: "vat", note: "Con il gruppo" },
      { time: "11:30", place: "squ", note: "Con il gruppo" },
      { time: "14:00", place: "acq", note: "Con il gruppo; alle 15:00 a piedi verso Cinecittà" },
      { time: "15:30", place: "cin", note: "Fino alle 18:00" },
      { time: "19:00", place: "fio", note: "Con il gruppo" }
    ]
  },
  {
    label: "Domenica 3",
    date: "Domenica 3 gennaio",
    stops: [
      { time: "08:25", place: "home" },
      { time: "09:00", place: "cas", note: "Fino alle 10:30" },
      { time: "11:05", place: "bar", note: "Fino alle 12:45, poi pranzo" },
      { time: "14:30", place: "cor", note: "Fino alle 15:30" },
      { time: "16:15", place: "bor", note: "Passeggiata, poi visita 17:00–19:00" }
    ]
  }
];

const map = L.map("map", { zoomControl: false }).setView([41.9005, 12.478], 13);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);
L.control.zoom({ position: "bottomright" }).addTo(map);

const routeLayer = L.layerGroup().addTo(map);
let activeDay = 0;
let selectedStop = -1;
let routeMarkers = [];

function markerIcon(label, isHome, selected) {
  const classes = ["route-marker"];
  if (isHome) classes.push("is-home");
  if (selected) classes.push("is-selected");
  return L.divIcon({
    className: "",
    html: `<span class="${classes.join(" ")}">${label}</span>`,
    iconSize: [40, 40],
    iconAnchor: [20, 20],
    popupAnchor: [0, -18]
  });
}

function selectStop(index, moveMap) {
  selectedStop = index;
  document.querySelectorAll(".stop-button").forEach((button, buttonIndex) => {
    button.setAttribute("aria-current", String(buttonIndex === selectedStop));
  });
  routeMarkers.forEach((marker, markerIndex) => {
    const stop = days[activeDay].stops[markerIndex];
    marker.setIcon(markerIcon(
      stop.place === "home" ? "C" : String(markerIndex),
      stop.place === "home",
      markerIndex === selectedStop
    ));
  });
  if (moveMap) {
    const current = days[activeDay].stops[index];
    const place = places[current.place];
    map.flyTo(place.coordinates, Math.max(map.getZoom(), 15), { duration: 0.6 });
    routeMarkers[index]?.openPopup();
  }
}

function renderDayTabs() {
  const tabs = document.getElementById("day-tabs");
  tabs.replaceChildren(...days.map((day, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "day-tab";
    button.textContent = day.label;
    button.setAttribute("aria-pressed", String(index === activeDay));
    button.addEventListener("click", () => {
      activeDay = index;
      selectedStop = -1;
      renderDay();
    });
    return button;
  }));
}

function renderStops() {
  const list = document.getElementById("itinerary-list");
  const stops = days[activeDay].stops;
  list.replaceChildren(...stops.map((stop, index) => {
    const place = places[stop.place];
    const item = document.createElement("li");
    item.className = "itinerary-item";

    const button = document.createElement("button");
    button.type = "button";
    button.className = "stop-button";
    button.setAttribute("aria-current", String(index === selectedStop));
    button.innerHTML = `
      <span class="stop-number">${stop.place === "home" ? "C" : index}</span>
      <span class="stop-time">${stop.time}</span>
      <span class="stop-info">
        <span class="stop-name">${place.name}</span>
        ${stop.note ? `<span class="stop-note">${stop.note}</span>` : ""}
      </span>`;
    button.addEventListener("click", () => selectStop(index, true));
    item.append(button);
    return item;
  }));
}

function renderRoute() {
  const stops = days[activeDay].stops;
  const coordinates = stops.map((stop) => places[stop.place].coordinates);
  routeLayer.clearLayers();
  routeMarkers = [];

  L.polyline(coordinates, {
    color: "#9e2b25",
    weight: 4,
    opacity: 0.72,
    dashArray: "7 7"
  }).addTo(routeLayer);

  stops.forEach((stop, index) => {
    const place = places[stop.place];
    const label = stop.place === "home" ? "C" : String(index);
    const description = stop.note
      ? `<div class="popup-note">${stop.note}</div>`
      : "";
    const marker = L.marker(place.coordinates, {
      icon: markerIcon(label, stop.place === "home", index === selectedStop),
      title: `${stop.time} ${place.name}`
    }).bindPopup(`
      <div class="popup-title">${place.name}</div>
      <div class="popup-time">${stop.time}</div>
      ${description}
    `);
    marker.on("click", () => selectStop(index, false));
    marker.addTo(routeLayer);
    routeMarkers.push(marker);
  });

  const route = stops
    .map((stop) => encodeURIComponent(`${places[stop.place].name}, Roma`))
    .join("/");
  document.getElementById("google-route").href = `https://www.google.com/maps/dir/${route}`;
  map.fitBounds(L.latLngBounds(coordinates), { padding: [65, 65], maxZoom: 15 });
}

function renderDay() {
  const day = days[activeDay];
  document.getElementById("trip-date").textContent = day.date;
  document.getElementById("map-day").textContent = day.date;
  renderDayTabs();
  renderStops();
  renderRoute();
}

renderDay();
