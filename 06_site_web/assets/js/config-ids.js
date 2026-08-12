/* ============================================================
   Configuration des services de l'IDS (GeoServer / GeoNetwork / PostGIS)
   Reutilisee par carte.html, metadonnees.html, inventaire.html
   ============================================================ */

const IDS_CONFIG = {
  geoserver: "http://localhost:8600/geoserver",
  geonetwork: "http://localhost:8700/geonetwork",
  workspace: "joj",

  // Inventaire complet des couches produites (phases 3-4 de la methodologie)
  // Champs alignes avec les fiches ISO 19139 reellement inserees dans GeoNetwork
  // (voir 03_scripts/05_metadonnees_geonetwork.ps1)
  couches: [
    {
      id: "sites_competition",
      nom: "Sites de competition — JOJ Dakar 2026",
      couche: "joj:sites_competition",
      schema: "joj",
      geometrie: "Point",
      entites: 9,
      srs: "EPSG:4326",
      formatSource: "CSV (coord. officielles) → GeoPackage",
      origine: "Numerisation a partir des coordonnees officielles (classeur JOJ_Dakar2026_Donnees.xlsx)",
      dateProduction: "2026-08-11",
      statut: "Chargee + publiee + cataloguee",
      telecharger: "../02_donnees_preparees/sites_competition.gpkg",
      metadonneesUuid: "d1a1f7b0-0001-4c1a-9a1a-idsjoj2026001",
      resume: "Localisation et attributs des 8 sites de competition et du Village Olympique de la Jeunesse pour les Jeux Olympiques de la Jeunesse Dakar 2026.",
      motscles: ["JOJ", "Dakar 2026", "sites", "sport", "evenement"],
      genealogie: "Numerisation a partir des coordonnees officielles publiees dans le classeur JOJ_Dakar2026_Donnees.xlsx (sources CIO / olympics.com).",
      conditions: "Donnee ouverte - usage pedagogique et demonstratif du projet IDS.",
      bbox: { west: -17.472, south: 14.445, east: -17.008, north: 14.742 }
    },
    {
      id: "region",
      nom: "Regions administratives — Dakar / Thies",
      couche: "joj:region",
      schema: "reference",
      geometrie: "MultiPolygon",
      entites: 2,
      srs: "EPSG:4326",
      formatSource: "Shapefile → GeoJSON",
      origine: "Limites administratives (source fournie), decoupees a l'emprise Dakar/Thies",
      dateProduction: "2026-08-11",
      statut: "Chargee + publiee + cataloguee",
      telecharger: "../02_donnees_preparees/region.geojson",
      metadonneesUuid: "d1a1f7b0-0002-4c1a-9a1a-idsjoj2026002",
      resume: "Limites administratives des regions de Dakar et de Thies.",
      motscles: ["JOJ", "Dakar 2026", "limites administratives", "region"],
      genealogie: "Shapefile source fourni pour le projet, decoupe a l'emprise Dakar/Thies, reprojete en EPSG:4326.",
      conditions: "Donnee de reference - verifier la licence de la source avant toute diffusion publique.",
      bbox: { west: -17.52984, south: 14.05121, east: -16.1755, north: 15.45987 }
    },
    {
      id: "departement",
      nom: "Departements administratifs — Dakar / Thies",
      couche: "joj:departement",
      schema: "reference",
      geometrie: "MultiPolygon",
      entites: 7,
      srs: "EPSG:4326",
      formatSource: "Shapefile → GeoJSON",
      origine: "Limites administratives (source fournie), decoupees a l'emprise Dakar/Thies",
      dateProduction: "2026-08-11",
      statut: "Chargee + publiee + cataloguee",
      telecharger: "../02_donnees_preparees/DPT.geojson",
      metadonneesUuid: "d1a1f7b0-0003-4c1a-9a1a-idsjoj2026003",
      resume: "Limites administratives des departements de la zone Dakar/Thies.",
      motscles: ["JOJ", "Dakar 2026", "limites administratives", "departement"],
      genealogie: "Shapefile source fourni pour le projet, decoupe a l'emprise Dakar/Thies, reprojete en EPSG:4326.",
      conditions: "Donnee de reference - verifier la licence de la source avant toute diffusion publique.",
      bbox: { west: -17.52984, south: 14.05121, east: -16.1755, north: 15.45987 }
    },
    {
      id: "arrondissement",
      nom: "Arrondissements administratifs — Dakar / Thies",
      couche: "joj:arrondissement",
      schema: "reference",
      geometrie: "MultiPolygon",
      entites: 22,
      srs: "EPSG:4326",
      formatSource: "Shapefile → GeoJSON",
      origine: "Limites administratives (source fournie), decoupees a l'emprise Dakar/Thies",
      dateProduction: "2026-08-11",
      statut: "Chargee + publiee + cataloguee",
      telecharger: "../02_donnees_preparees/ARRONDISSEMENT.geojson",
      metadonneesUuid: "d1a1f7b0-0004-4c1a-9a1a-idsjoj2026004",
      resume: "Limites administratives des arrondissements de la zone Dakar/Thies.",
      motscles: ["JOJ", "Dakar 2026", "limites administratives", "arrondissement"],
      genealogie: "Shapefile source fourni pour le projet, decoupe a l'emprise Dakar/Thies, reprojete en EPSG:4326.",
      conditions: "Donnee de reference - verifier la licence de la source avant toute diffusion publique.",
      bbox: { west: -17.52984, south: 14.05121, east: -16.1755, north: 15.45987 }
    },
    {
      id: "routes",
      nom: "Reseau routier — Dakar / Thies (OSM)",
      couche: "joj:routes",
      schema: "reference",
      geometrie: "MultiLineString",
      entites: 1735,
      srs: "EPSG:4326",
      formatSource: "Shapefile OSM → GeoJSON",
      origine: "Extrait OpenStreetMap (Geofabrik Senegal-Gambie), decoupe a l'emprise Dakar/Thies",
      dateProduction: "2026-08-11",
      statut: "Chargee + publiee + cataloguee",
      telecharger: "../02_donnees_preparees/routes.geojson",
      metadonneesUuid: "d1a1f7b0-0005-4c1a-9a1a-idsjoj2026005",
      resume: "Troncons routiers issus d'OpenStreetMap, decoupes a l'emprise Dakar/Thies.",
      motscles: ["JOJ", "Dakar 2026", "transport", "routes", "OSM"],
      genealogie: "Extrait OpenStreetMap (Geofabrik Senegal-Gambie), decoupe a l'emprise Dakar/Thies, reprojete en EPSG:4326.",
      conditions: "Licence ODbL (OpenStreetMap) - attribution requise.",
      bbox: { west: -17.51472, south: 14.0553, east: -16.18156, north: 15.4417 }
    }
  ],

  // Couches thematiques prevues par la methodologie mais non encore produites (numerisation manuelle QGIS)
  couchesAProduire: [
    { nom: "Zones fonctionnelles", geometrie: "Polygone", methode: "Numerisation sur plans du comite" },
    { nom: "Acces et entrees", geometrie: "Point", methode: "Numerisation + releve terrain GPS" },
    { nom: "Reseau TER et gares", geometrie: "Ligne / Point", methode: "Filtrage OSM + verification" },
    { nom: "Corridor BRT et stations", geometrie: "Ligne / Point", methode: "Filtrage OSM + verification" },
    { nom: "Points d'interet visiteurs", geometrie: "Point", methode: "Filtrage OSM par categorie" }
  ]
};
