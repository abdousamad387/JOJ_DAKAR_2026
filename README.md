# Journal du projet — IDS JOJ Dakar 2026

Infrastructure de Données Spatiales pour les Jeux Olympiques de la Jeunesse Dakar 2026.
Méthodologie suivie : `Methodologie_IDS_BoutEnBout.pdf` (8 phases, PostGIS · GeoServer · GeoNetwork · QGIS · client web).

## Arborescence

```
01_donnees_brutes/       sources telechargees / archivees (limites, osm, dem, imagerie)
02_donnees_preparees/    couches nettoyees, decoupees Dakar/Thies, EPSG:4326, pretes a charger
03_scripts/              scripts SQL et ogr2ogr
04_metadonnees/          fiches ISO 19139 (a produire, phase 6)
05_geoportail/           client web Leaflet (a produire, phase 7)
```

## Etat d'avancement (2026-08-11)

### Phase 0 — Environnement — TERMINE
- PostgreSQL 16 (natif Windows, service actif) + PostGIS 3.6.2
- QGIS 4.2.0 (fournit ogr2ogr / ogrinfo / GDAL)
- GeoServer 2.25.2 (kartoza/geoserver, Docker) — port 8600 — deja demarre par l'utilisateur
- GeoNetwork 4.4.5 (Docker) + Elasticsearch 7.17.28 — port 8700 — deja demarre par l'utilisateur
- Arborescence de projet creee

### Phase 1 — Collecte des donnees — TERMINE (donnees deja disponibles)
- Limites administratives Dakar/Thies (region, departement, arrondissement) — shapefiles sources
  copies dans `01_donnees_brutes/limites/` (origine : HDX/OCHA COD-AB Senegal ou equivalent)
- Reseau routier Dakar/Thies (OSM) — 1735 troncons
- Donnees thematiques JOJ (8 sites + village olympique) : coordonnees officielles extraites de
  `JOJ_Dakar2026_Donnees.xlsx` (feuille "2. Sites de competition"), sourcees CIO/olympics.com

### Phase 2 — Base PostGIS — TERMINE
- Base `ids_joj2026` creee, extensions `postgis`, `postgis_topology`, `pgrouting` activees
- Schemas `reference` (limites, voirie) et `joj` (couches thematiques)
- Role applicatif `geoserver_ro` (lecture seule, droits par defaut sur les futures tables)
- Scripts : `03_scripts/01_creation_base.sql`, `03_scripts/02_extensions_schemas_roles.sql`

### Phase 3 — Preparation des donnees — TERMINE pour les couches de reference
- `ARRONDISSEMENT.geojson`, `DPT.geojson`, `region.geojson`, `routes.geojson` : deja decoupees
  a l'emprise Dakar/Thies et en EPSG:4326 (verifie via ogrinfo), copiees dans `02_donnees_preparees/`
- `sites_competition.gpkg` : genere par script depuis les coordonnees officielles Excel
  (9 entites : 8 sites de competition + Village Olympique de la Jeunesse), EPSG:4326
- Reste a faire (numerisation manuelle sous QGIS, hors automatisation) : zones fonctionnelles,
  points d'acces/entrees, arrets TER/BRT filtres depuis OSM, POI visiteurs

### Phase 4 — Chargement dans PostGIS — TERMINE
Script : `03_scripts/03_chargement_postgis.ps1` (ogr2ogr, index spatial GiST systematique)

| Table                          | Entites | Geometrie      | Index GiST |
|---------------------------------|--------:|----------------|:----------:|
| reference.region                |       2 | MultiPolygon   | OK |
| reference.departement            |       7 | MultiPolygon   | OK |
| reference.arrondissement         |      22 | MultiPolygon   | OK |
| reference.routes                 |    1735 | MultiLineString| OK |
| joj.sites_competition             |       9 | Point          | OK |

Verifications effectuees : `ST_IsValid` = 0 geometrie invalide sur toutes les tables ; le role
`geoserver_ro` lit correctement `joj.sites_competition` et `reference.routes`.

### Phase 5 — Diffusion GeoServer — TERMINE (sans styles SLD)
- GeoServer (Docker, kartoza/geoserver 2.25.2, port 8600) connecte a PostGIS via
  `host.docker.internal:5432` avec le role `geoserver_ro`
- pg_hba.conf du serveur PostgreSQL hote : regle ajoutee autorisant uniquement
  `geoserver_ro` sur la base `ids_joj2026` depuis les sous-reseaux Docker
  (`172.18.0.0/16` = bridge `ids-stack_default`, `192.168.65.0/24` = VM Docker Desktop)
- Espace de travail `joj` cree ; deux entrepots : `postgis_joj` (schema joj),
  `postgis_reference` (schema reference)
- 5 couches publiees (bounding box calculee automatiquement) :
  `joj:sites_competition`, `joj:region`, `joj:departement`, `joj:arrondissement`, `joj:routes`
- Verifie : WMS GetCapabilities liste les 5 couches ; WFS GetFeature renvoie les 9 sites
  avec leurs attributs
- Script : `03_scripts/04_publication_geoserver.ps1`
- Reste a faire : styles SLD par couche (methode recommandee : styler dans QGIS puis exporter)

### Phase 6 — Catalogage GeoNetwork — TERMINE (apres correction d'un bug de l'image Docker)
- 5 fiches ISO 19139 generees dans `04_metadonnees/` (sites_competition, region, departement,
  arrondissement, routes), avec titre/resume/mots-cles/emprise/SRS/genealogie/conditions d'usage
  et une ressource en ligne pointant vers le WMS GeoServer correspondant (lien fiche -> service,
  point 6.3 de la methodologie)
- Insertion via CSW-Transaction (`POST /geonetwork/srv/eng/csw-publication`, operation `Insert`) —
  le bon point d'entree pour l'ecriture ; le point `/geonetwork/srv/eng/csw` classique est
  reserve a la lecture (Discovery)
- Script : `03_scripts/05_metadonnees_geonetwork.ps1`
- Verification finale : `CSW GetRecords` (authentifie admin) renvoie `numberOfRecordsMatched=5`,
  et `CSW GetRecordById` renvoie le contenu complet de chaque fiche

**Bug identifie et corrige :** le conteneur `geonetwork` (image `geonetwork:4.4.5`) ignore
completement les variables d'environnement `ES_HOST`/`ES_PORT`/`ES_PROTOCOL` — son script de
demarrage ne les substitue jamais dans `WEB-INF/config.properties`, qui contient en dur
`es.host=localhost`. Consequence : GeoNetwork essayait de joindre Elasticsearch sur son propre
`localhost` (donc rien, ES est dans un autre conteneur) au lieu de `es:9200`, d'ou des
`java.net.ConnectException: Connection refused` sur toutes les operations de LECTURE dependant de
l'index (recherche, `GetRecordById`, interface web), alors que l'ECRITURE (CSW-T Insert, qui passe
par la base relationnelle) fonctionnait normalement. **Correctif appliqu** : la propriete
`es.host` est desormais surchargee via une system property JVM (`-Des.host=es`, ainsi que
`-Des.port=9200 -Des.protocol=http`) ajoutee a la variable `GN_CONFIG_PROPERTIES`, qui est le
mecanisme reellement utilise par cette image pour les overrides (confirme car `-Dgeonetwork.dir=...`
y etait deja present et actif). Ce correctif est integre en dur dans `docker-compose.yml`
(service `geonetwork`, variable `GN_CONFIG_PROPERTIES`).

⚠️ Un bug distinct et non corrige subsiste sur ce conteneur : les chemins `/geonetwork/srv/api/*`
(API REST Angular) renvoient une erreur 500 (`LocaleRedirects.redirectRootPath`,
`NullPointerException`). Sans impact sur le catalogage : tout est fait via les operations CSW
standard (`/geonetwork/srv/eng/csw` et `/csw-publication`), qui fonctionnent normalement.
Consequence pratique : l'interface web GeoNetwork (`http://localhost:8700/geonetwork/`) peut
elle aussi etre affectee ; utiliser les operations CSW pour toute interaction programmatique.

## Docker Compose
Un fichier `docker-compose.yml` a ete cree a la racine du projet, decrivant fidelement la pile
(GeoServer + GeoNetwork + Elasticsearch) telle qu'elle tourne actuellement, correctif `es.host`
inclus. **Il n'a pas ete applique** sur les conteneurs actuellement en cours d'execution (deja
demarres manuellement par l'utilisateur puis corriges en place) pour ne pas perturber un etat qui
fonctionne. Pour l'utiliser sur une machine propre ou apres un `docker compose down` :
```
docker compose up -d
```
Note : les conteneurs actuels utilisent des volumes anonymes pour les donnees GeoNetwork ; un
demarrage via `docker compose` creera des volumes nommes distincts (donc un catalogue vide au
depart). Il suffit de relancer `03_scripts/05_metadonnees_geonetwork.ps1` pour repeupler les 5
fiches en quelques secondes.

### Phase 7 — Geoportail web Leaflet — TERMINE
- 3 fichiers dans `05_geoportail/` : `index.html`, `style.css`, `carte.js`
- Fond OpenStreetMap + 5 couches WMS GeoServer (region, departement, arrondissement,
  routes, sites_competition), avec selecteur de couches et echelle
- Popups interactives sur les sites (nom, pole, disciplines, type/capacite, statut) :
  recuperees en direct via WFS (`joj:sites_competition`, GeoJSON), avec repli automatique
  sur des donnees locales embarquees si le service est injoignable (voir piege CORS ci-dessous)
- Verifie par capture d'ecran (Edge headless) servi via `python -m http.server 8890` depuis
  `05_geoportail/` : fond de carte, polygone des regions, reseau routier et sites tous
  visibles correctement

⚠️ **Bug decouvert et corrige en cours de route** : toutes les couches (schemas `joj` ET
`reference`) sont publiees dans un seul et meme workspace GeoServer `joj` (deux entrepots
distincts a l'interieur, mais un seul workspace). Le nom qualifie correct est donc
**`joj:region`, `joj:departement`, etc.**, jamais `reference:region` (qui renvoie une 404).
`carte.js` a ete corrige en consequence.

⚠️ **Piege CORS confirme** (exactement celui decrit par la methodologie, section 7.4) :
un filtre CORS a ete active dans `web.xml` de GeoServer (Tomcat), mais reste sans effet
apres redemarrage (cause non identifiee avec certitude — probable redeploiement/cache cote
Tomcat qui ignore l'edition manuelle). Consequence : l'appel `fetch()` WFS depuis le
navigateur est bloque par la politique CORS. **Contournement implemente** : `carte.js` bascule
automatiquement sur un jeu de donnees local integre (memes 9 sites) si le WFS echoue, donc les
popups fonctionnent dans tous les cas. Pour un vrai correctif cote GeoServer, envisager de
placer un reverse proxy (Nginx) devant GeoServer et le geoportail sur le meme domaine, comme
suggere par la methodologie.

## Prochaines etapes
- Styles SLD pour les couches GeoServer (actuellement rendu par defaut)
- Corriger durablement le CORS sur GeoServer (ou deployer un reverse proxy Nginx commun)
- Publier les 5 fiches GeoNetwork au groupe "tous" pour les rendre visibles anonymement
  (actuellement visibles seulement en authentifie admin)
- Corriger le bug distinct `/geonetwork/srv/api/*` (LocaleRedirects) si l'interface web
  Angular de GeoNetwork doit etre utilisee

## Site web complet (06_site_web) — TERMINE
En plus du geoportail minimal de la phase 7 (`05_geoportail/`), un site complet a ete construit
dans `06_site_web/` : HTML5 + Bootstrap 5 + Chart.js + Leaflet + un composant React (CDN, sans
etape de build). Sept sections, navigation commune :

| Page | Contenu |
|---|---|
| `index.html` | Accueil — presentation, chiffres cles, etat des services |
| `carte.html` | Carte interactive (memes couches WMS/WFS que 05_geoportail, integree au site) |
| `dashboard.html` | Tableau de bord : 8 indicateurs cles, 5 graphiques Chart.js (sites/disciplines par pole, epreuves par genre et par sport, calendrier en Gantt), widget React "explorateur de sites" filtrable par pole, tableaux transport/distances |
| `metadonnees.html` | Catalogue : une fiche par couche (resume, mots-cles, emprise, genealogie, conditions d'usage) avec liens de telechargement direct, WMS, WFS et fiche CSW GeoNetwork |
| `inventaire.html` | Inventaire detaille : couches produites/chargees, couches thematiques restant a numeriser, donnees de reference externes, volumetrie |
| `reference.html` | Sources de donnees, chaine logicielle complete (versions), normes respectees (EPSG:4326, OGC WMS/WFS, ISO 19115/19139, CSW) |
| `rapport.html` | Journal des 8 phases, les 4 incidents techniques rencontres et resolus, checklist de validation finale, schema d'architecture |

Donnees partagees dans `06_site_web/assets/js/` : `data-joj.js` (statistiques extraites du
classeur Excel) et `config-ids.js` (inventaire des couches + config GeoServer/GeoNetwork).

Teste par capture d'ecran (Edge headless) sur les 7 pages, servi via
`python -m http.server 8901` depuis `06_site_web/` : mise en page, graphiques, carte et
composant React tous verifies visuellement.

Pour lancer le site : `cd 06_site_web` puis `python -m http.server 8901`, puis ouvrir
`http://localhost:8901/index.html`.

## Identifiants / acces (developpement local)
Tous les mots de passe sont externalises dans `.env` (non versionne — voir `.env.example`
pour la liste des variables a renseigner : `POSTGRES_PASSWORD`, `GEOSERVER_RO_PASSWORD`,
`GEOSERVER_ADMIN_PASSWORD`, `GEONETWORK_ADMIN_PASSWORD`). Aucun secret n'est present dans
ce depot Git.
- PostgreSQL superuser : `postgres`
- Role lecture seule GeoServer : `geoserver_ro`
- GeoServer (Docker) : http://localhost:8600/geoserver
- GeoNetwork (Docker) : http://localhost:8700/geonetwork
