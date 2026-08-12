// Carte interactive - IDS JOJ Dakar 2026 (integree au site complet)
const GEOSERVER = IDS_CONFIG.geoserver;
const WS = IDS_CONFIG.workspace;

const carte = L.map("carte").setView([14.72, -17.30], 10);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap",
  maxZoom: 19
}).addTo(carte);

function coucheWMS(nomCouche, options) {
  return L.tileLayer.wms(`${GEOSERVER}/${WS}/wms`, Object.assign({
    layers: `${WS}:${nomCouche}`,
    format: "image/png",
    transparent: true,
    attribution: "GeoServer - IDS JOJ Dakar 2026"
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
  "Régions": coucheRegion,
  "Départements": coucheDepartement,
  "Arrondissements": coucheArrondissement,
  "Réseau routier": coucheRoutes,
  "Sites de compétition (WMS)": coucheSitesWMS
}, { collapsed: false }).addTo(carte);

L.control.scale({ imperial: false }).addTo(carte);

function popupSite(props) {
  return `<div>
    <h6 class="fw-bold mb-1" style="color:#1E7A46">${props.nom}</h6>
    <table class="small mb-0">
      <tr><td class="text-secondary pe-2">Code</td><td>${props.code}</td></tr>
      <tr><td class="text-secondary pe-2">Pôle</td><td>${props.pole}</td></tr>
      <tr><td class="text-secondary pe-2">Disciplines</td><td>${props.disciplines}</td></tr>
      <tr><td class="text-secondary pe-2">Type</td><td>${props.type || props.type_capacite}</td></tr>
      <tr><td class="text-secondary pe-2">Statut</td><td>${props.statut}</td></tr>
    </table>
  </div>`;
}

function couleurPole(pole) {
  return JOJ.poles[pole] || "#13314A";
}

function afficherSites(features, source) {
  features.forEach(f => {
    const [lon, lat] = f.geometry ? f.geometry.coordinates : [f.lon, f.lat];
    const props = f.properties || f;
    L.circleMarker([lat, lon], {
      radius: 8,
      fillColor: couleurPole(props.pole),
      color: "#13314A",
      weight: 1.5,
      fillOpacity: 0.9
    }).bindPopup(popupSite(props)).addTo(carte);
  });
  const etat = document.getElementById("etat-service");
  if (etat) {
    etat.innerHTML = source === "wfs"
      ? '<i class="bi bi-check-circle text-success"></i> Services WMS/WFS connectés (GeoServer)'
      : '<i class="bi bi-exclamation-triangle text-warning"></i> WFS injoignable — données de repli locales affichées';
  }
}

const urlWFS = `${GEOSERVER}/${WS}/wfs?service=WFS&version=2.0.0&request=GetFeature&typeName=${WS}:sites_competition&outputFormat=application/json`;

fetch(urlWFS)
  .then(r => { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
  .then(data => afficherSites(data.features, "wfs"))
  .catch(() => afficherSites(JOJ.sites, "repli"));
