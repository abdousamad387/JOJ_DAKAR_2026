// Carte interactive - IDS JOJ Dakar 2026
// Deux modes :
//  - "live"  : services WMS/WFS GeoServer (localhost:8600), disponible seulement en local
//              (une page HTTPS comme GitHub Pages ne peut pas appeler un service HTTP local -
//              "contenu mixte" bloque par le navigateur ; et un service localhost n'est de toute
//              facon joignable que depuis la machine qui le fait tourner).
//  - "repli" : GeoJSON statiques deja presents dans le depot (02_donnees_preparees/), toujours
//              disponibles, y compris sur la version publiee du site.
const GEOSERVER = IDS_CONFIG.geoserver;
const WS = IDS_CONFIG.workspace;
const DONNEES_PREPAREES = "../02_donnees_preparees/";

const carte = L.map("carte").setView([14.72, -17.30], 10);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap",
  maxZoom: 19
}).addTo(carte);

L.control.scale({ imperial: false }).addTo(carte);

function majEtat(html) {
  const etat = document.getElementById("etat-service");
  if (etat) etat.innerHTML = html;
}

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
function couleurPole(pole) { return JOJ.poles[pole] || "#13314A"; }

function ajouterSites(features) {
  const groupe = L.layerGroup();
  features.forEach(f => {
    const [lon, lat] = f.geometry ? f.geometry.coordinates : [f.lon, f.lat];
    const props = f.properties || f;
    L.circleMarker([lat, lon], {
      radius: 8, fillColor: couleurPole(props.pole), color: "#13314A", weight: 1.5, fillOpacity: 0.9
    }).bindPopup(popupSite(props)).addTo(groupe);
  });
  return groupe;
}

/* =========================================================
   MODE LIVE - services GeoServer
   ========================================================= */
function coucheWMS(nomCouche, options) {
  return L.tileLayer.wms(`${GEOSERVER}/${WS}/wms`, Object.assign({
    layers: `${WS}:${nomCouche}`, format: "image/png", transparent: true,
    attribution: "GeoServer - IDS JOJ Dakar 2026"
  }, options || {}));
}

function demarrerModeLive() {
  const coucheRegion = coucheWMS("region", { opacity: 0.5 });
  const coucheDepartement = coucheWMS("departement", { opacity: 0.6 });
  const coucheArrondissement = coucheWMS("arrondissement", { opacity: 0.6 });
  const coucheRoutes = coucheWMS("routes");
  const coucheSitesWMS = coucheWMS("sites_competition");

  coucheRegion.addTo(carte);
  coucheRoutes.addTo(carte);
  coucheSitesWMS.addTo(carte);

  const urlWFS = `${GEOSERVER}/${WS}/wfs?service=WFS&version=2.0.0&request=GetFeature&typeName=${WS}:sites_competition&outputFormat=application/json`;
  fetch(urlWFS).then(r => r.ok ? r.json() : Promise.reject()).then(data => {
    const groupe = ajouterSites(data.features).addTo(carte);
    L.control.layers(null, {
      "Régions (WMS)": coucheRegion, "Départements (WMS)": coucheDepartement,
      "Arrondissements (WMS)": coucheArrondissement, "Réseau routier (WMS)": coucheRoutes,
      "Sites de compétition (WMS)": coucheSitesWMS, "Sites — popups (WFS)": groupe
    }, { collapsed: false }).addTo(carte);
  }).catch(() => {
    L.control.layers(null, {
      "Régions (WMS)": coucheRegion, "Départements (WMS)": coucheDepartement,
      "Arrondissements (WMS)": coucheArrondissement, "Réseau routier (WMS)": coucheRoutes,
      "Sites de compétition (WMS)": coucheSitesWMS
    }, { collapsed: false }).addTo(carte);
    ajouterSites(JOJ.sites).addTo(carte);
  });

  majEtat('<i class="bi bi-check-circle text-success"></i> Connecté aux services GeoServer (WMS/WFS en direct)');
}

/* =========================================================
   MODE REPLI - GeoJSON statiques du depot
   ========================================================= */
function demarrerModeRepli() {
  const styleLimites = (couleur, opacite) => ({ color: couleur, weight: 1.2, fillOpacity: opacite, fillColor: couleur });

  const promesses = {
    region: fetch(DONNEES_PREPAREES + "region.geojson").then(r => r.json()),
    departement: fetch(DONNEES_PREPAREES + "DPT.geojson").then(r => r.json()),
    arrondissement: fetch(DONNEES_PREPAREES + "ARRONDISSEMENT.geojson").then(r => r.json()),
    routes: fetch(DONNEES_PREPAREES + "routes.geojson").then(r => r.json())
  };

  Promise.allSettled(Object.values(promesses)).then(([region, departement, arrondissement, routes]) => {
    const couches = {};

    if (region.status === "fulfilled") {
      couches["Régions"] = L.geoJSON(region.value, { style: styleLimites("#2a78d6", 0.08) }).addTo(carte);
    }
    if (departement.status === "fulfilled") {
      couches["Départements"] = L.geoJSON(departement.value, { style: styleLimites("#eb6834", 0.06) });
    }
    if (arrondissement.status === "fulfilled") {
      couches["Arrondissements"] = L.geoJSON(arrondissement.value, { style: styleLimites("#1baf7a", 0.05) });
    }
    if (routes.status === "fulfilled") {
      couches["Réseau routier"] = L.geoJSON(routes.value, {
        style: { color: "#52514e", weight: 1 }
      }).addTo(carte);
    }

    const groupeSites = ajouterSites(JOJ.sites).addTo(carte);
    couches["Sites de compétition"] = groupeSites;

    L.control.layers(null, couches, { collapsed: false }).addTo(carte);

    const echecs = [region, departement, arrondissement, routes].filter(p => p.status === "rejected").length;
    majEtat(echecs === 0
      ? '<i class="bi bi-hdd-network text-brand-green"></i> Mode local — données statiques du dépôt (GeoServer non joignable depuis cette page)'
      : `<i class="bi bi-exclamation-triangle text-warning"></i> Mode local partiel — ${echecs} couche(s) indisponible(s)`);
  });
}

/* =========================================================
   Detection : GeoServer joignable ou non ?
   ========================================================= */
const urlTest = `${GEOSERVER}/${WS}/wfs?service=WFS&version=2.0.0&request=GetFeature&typeName=${WS}:sites_competition&outputFormat=application/json&count=1`;
const controleur = new AbortController();
const delai = setTimeout(() => controleur.abort(), 3000);

majEtat('<i class="bi bi-arrow-repeat"></i> Connexion aux services…');

fetch(urlTest, { signal: controleur.signal })
  .then(r => { clearTimeout(delai); if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
  .then(() => demarrerModeLive())
  .catch(() => { clearTimeout(delai); demarrerModeRepli(); });
