// Geoportail IDS - JOJ Dakar 2026
// Consomme les services WMS/WFS publies par GeoServer (phase 5) sur les couches
// chargees dans PostGIS (phase 4) : sites_competition (schema joj), region,
// departement, arrondissement, routes (schema reference).

const GEOSERVER = "http://localhost:8600/geoserver";

// Repli local (memes 9 entites que joj.sites_competition) utilise uniquement si
// le service WFS est injoignable (ex. CORS non active sur GeoServer, service coupe).
const SITES_REPLI = {
  type: "FeatureCollection",
  features: [
    { type: "Feature", geometry: { type: "Point", coordinates: [-17.4442, 14.6708] }, properties: { code: "CID", nom: "Complexe Iba Mar Diop", pole: "Dakar", disciplines: "Athletisme, Boxe, Futsal, Rugby a 7", type_capacite: "Permanent renove", statut: "En rehabilitation" } },
    { type: "Feature", geometry: { type: "Point", coordinates: [-17.4573, 14.6937] }, properties: { code: "CTO", nom: "Complexe Tour de l'Oeuf", pole: "Dakar", disciplines: "Natation, Basket 3x3, Breaking, Baseball5, Skateboard", type_capacite: "Permanent renove", statut: "En rehabilitation" } },
    { type: "Feature", geometry: { type: "Point", coordinates: [-17.472, 14.687] }, properties: { code: "COW", nom: "Corniche Ouest", pole: "Dakar", disciplines: "Cyclisme (depart/arrivee), 10 sports d'engagement", type_capacite: "Site urbain / hub festif", statut: "Ouvert" } },
    { type: "Feature", geometry: { type: "Point", coordinates: [-17.184, 14.728] }, properties: { code: "CED", nom: "Centre Equestre de Diamniadio", pole: "Diamniadio", disciplines: "Equitation (saut d'obstacles)", type_capacite: "Permanent", statut: "Pret" } },
    { type: "Feature", geometry: { type: "Point", coordinates: [-17.179, 14.734] }, properties: { code: "ARN", nom: "Dakar Arena", pole: "Diamniadio", disciplines: "Badminton, Futsal, Natation (partiel)", type_capacite: "Permanent - 15000 places", statut: "Pret" } },
    { type: "Feature", geometry: { type: "Point", coordinates: [-17.172, 14.742] }, properties: { code: "SAW", nom: "Stade Abdoulaye Wade", pole: "Diamniadio", disciplines: "Tir a l'arc, Ceremonie d'ouverture", type_capacite: "Grand stade national", statut: "Pret" } },
    { type: "Feature", geometry: { type: "Point", coordinates: [-17.188, 14.731] }, properties: { code: "DEX", nom: "Centre des Expositions (Dakar Expo Center)", pole: "Diamniadio", disciplines: "Escrime, Tennis de table, Taekwondo, Wushu, Judo, Gymnastique, Boxe", type_capacite: "Permanent polyvalent", statut: "Pret" } },
    { type: "Feature", geometry: { type: "Point", coordinates: [-17.008, 14.445] }, properties: { code: "SBW", nom: "Saly Plage Ouest", pole: "Saly", disciplines: "Beach handball, Beach volley, Lutte de plage, Aviron cotier, Voile, Triathlon", type_capacite: "Temporaire amenage", statut: "En amenagement" } },
    { type: "Feature", geometry: { type: "Point", coordinates: [-17.185, 14.736] }, properties: { code: "VOJ", nom: "Village Olympique de la Jeunesse", pole: "Diamniadio", disciplines: "Hebergement des athletes", type_capacite: "Campus universitaire", statut: "Noeud logistique" } }
  ]
};

const carte = L.map("carte").setView([14.72, -17.30], 10);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap",
  maxZoom: 19
}).addTo(carte);

// Toutes les couches (schemas PostGIS "joj" et "reference") sont publiees dans
// un seul et meme workspace GeoServer nomme "joj" (deux entrepots distincts a
// l'interieur : postgis_joj et postgis_reference - voir phase 5 du README).
// Le prefixe qualifie des couches est donc toujours "joj:...".
function coucheWMS(nomCouche, options) {
  return L.tileLayer.wms(`${GEOSERVER}/joj/wms`, Object.assign({
    layers: `joj:${nomCouche}`,
    format: "image/png",
    transparent: true,
    attribution: "GeoServer - Projet IDS JOJ Dakar 2026"
  }, options || {}));
}

const coucheRegion = coucheWMS("region", { opacity: 0.5 });
const coucheDepartement = coucheWMS("departement", { opacity: 0.6 });
const coucheArrondissement = coucheWMS("arrondissement", { opacity: 0.6 });
const coucheRoutes = coucheWMS("routes");
const coucheSitesWMS = coucheWMS("sites_competition");

coucheRegion.addTo(carte);
coucheRoutes.addTo(carte);
coucheSitesWMS.addTo(carte);

L.control.layers(null, {
  "Regions": coucheRegion,
  "Departements": coucheDepartement,
  "Arrondissements": coucheArrondissement,
  "Reseau routier": coucheRoutes,
  "Sites de competition (WMS)": coucheSitesWMS
}, { collapsed: false }).addTo(carte);

L.control.scale({ imperial: false }).addTo(carte);

function popupSite(feature) {
  const p = feature.properties;
  return `<div class="gn-popup">
    <h3>${p.nom}</h3>
    <table>
      <tr><td class="label">Code</td><td>${p.code}</td></tr>
      <tr><td class="label">Pole</td><td>${p.pole}</td></tr>
      <tr><td class="label">Disciplines</td><td>${p.disciplines}</td></tr>
      <tr><td class="label">Type / capacite</td><td>${p.type_capacite}</td></tr>
      <tr><td class="label">Statut</td><td>${p.statut}</td></tr>
    </table>
  </div>`;
}

function afficherSitesInteractifs(geojson, source) {
  const marqueurs = L.geoJSON(geojson, {
    pointToLayer: (feature, latlng) => L.circleMarker(latlng, {
      radius: 8, fillColor: "#1E7A46", color: "#13314A", weight: 1.5, fillOpacity: 0.9
    }),
    onEachFeature: (feature, layer) => layer.bindPopup(popupSite(feature))
  }).addTo(carte);
  document.getElementById("etat-service").textContent =
    source === "wfs" ? "services WFS/WMS connectes (GeoServer)" : "WFS injoignable - donnees de repli locales affichees";
  return marqueurs;
}

// Recuperation des sites via WFS (interactivite au clic) ; repli local si le
// service est injoignable (GeoServer eteint, CORS non actif...).
const urlWFS = `${GEOSERVER}/joj/wfs?service=WFS&version=2.0.0&request=GetFeature&typeName=joj:sites_competition&outputFormat=application/json`;

fetch(urlWFS)
  .then(r => { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
  .then(data => afficherSitesInteractifs(data, "wfs"))
  .catch(() => afficherSitesInteractifs(SITES_REPLI, "repli"));
