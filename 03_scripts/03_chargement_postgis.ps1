# Phase 4 : chargement des couches preparees dans PostGIS (schemas reference / joj)
# Necessite la variable d'environnement POSTGRES_PASSWORD (voir .env.example)
if (-not $env:POSTGRES_PASSWORD) { throw "Variable d'environnement POSTGRES_PASSWORD manquante (voir .env.example)." }
$ogr2ogr = "C:\Program Files\QGIS 4.2.0\bin\ogr2ogr.exe"
$root = "c:\Users\asfbi\OneDrive\Desktop\PROJET IDS JOJ"
$prep = Join-Path $root "02_donnees_preparees"
$PG = "PG:host=localhost dbname=ids_joj2026 user=postgres password=$env:POSTGRES_PASSWORD"

# Couches de reference (limites administratives + reseau routier)
$refLayers = @{
  "ARRONDISSEMENT.geojson" = "arrondissement"
  "DPT.geojson"            = "departement"
  "region.geojson"         = "region"
  "routes.geojson"         = "routes"
}
foreach ($f in $refLayers.Keys) {
  $table = $refLayers[$f]
  & $ogr2ogr -f PostgreSQL $PG (Join-Path $prep $f) `
    -nln "reference.$table" -lco GEOMETRY_NAME=geom -lco FID=id `
    -t_srs EPSG:4326 -nlt PROMOTE_TO_MULTI -overwrite -lco SPATIAL_INDEX=GIST
}

# Couches thematiques JOJ
& $ogr2ogr -f PostgreSQL $PG (Join-Path $prep "sites_competition.gpkg") `
  -nln "joj.sites_competition" -lco GEOMETRY_NAME=geom -lco FID=id `
  -t_srs EPSG:4326 -overwrite -lco SPATIAL_INDEX=GIST

Write-Output "Chargement termine."
