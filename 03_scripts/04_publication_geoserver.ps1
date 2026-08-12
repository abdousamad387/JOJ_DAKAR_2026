# Phase 5 : publication des couches PostGIS dans GeoServer via l'API REST
# Necessite GEOSERVER_ADMIN_PASSWORD et GEOSERVER_RO_PASSWORD (voir .env.example)
if (-not $env:GEOSERVER_ADMIN_PASSWORD -or -not $env:GEOSERVER_RO_PASSWORD) {
  throw "Variables GEOSERVER_ADMIN_PASSWORD / GEOSERVER_RO_PASSWORD manquantes (voir .env.example)."
}
$base = "http://localhost:8600/geoserver/rest"
$user = "admin"
$pass = $env:GEOSERVER_ADMIN_PASSWORD
$pair = "$user`:$pass"
$b64 = [Convert]::ToBase64String([Text.Encoding]::ASCII.GetBytes($pair))
$headers = @{ Authorization = "Basic $b64"; "Content-Type" = "application/json" }

function Rest-Post($url, $bodyObj) {
  $json = $bodyObj | ConvertTo-Json -Depth 10
  try {
    Invoke-RestMethod -Uri $url -Method Post -Headers $headers -Body $json -ErrorAction Stop
    Write-Output "OK  POST $url"
  } catch {
    $resp = $_.Exception.Response
    if ($resp) {
      $code = [int]$resp.StatusCode
      Write-Output "SKIP/ERR ($code) POST $url -> $($_.Exception.Message)"
    } else {
      Write-Output "ERR POST $url -> $($_.Exception.Message)"
    }
  }
}

# 1. Espace de travail "joj"
Rest-Post "$base/workspaces" @{ workspace = @{ name = "joj" } }

# 2. Entrepot PostGIS pour le schema joj
Rest-Post "$base/workspaces/joj/datastores" @{
  dataStore = @{
    name = "postgis_joj"
    connectionParameters = @{
      entry = @(
        @{ "@key"="host"; "$"="host.docker.internal" },
        @{ "@key"="port"; "$"="5432" },
        @{ "@key"="database"; "$"="ids_joj2026" },
        @{ "@key"="schema"; "$"="joj" },
        @{ "@key"="user"; "$"="geoserver_ro" },
        @{ "@key"="passwd"; "$"=$env:GEOSERVER_RO_PASSWORD },
        @{ "@key"="dbtype"; "$"="postgis" },
        @{ "@key"="Expose primary keys"; "$"="true" }
      )
    }
  }
}

# 3. Entrepot PostGIS pour le schema reference
Rest-Post "$base/workspaces/joj/datastores" @{
  dataStore = @{
    name = "postgis_reference"
    connectionParameters = @{
      entry = @(
        @{ "@key"="host"; "$"="host.docker.internal" },
        @{ "@key"="port"; "$"="5432" },
        @{ "@key"="database"; "$"="ids_joj2026" },
        @{ "@key"="schema"; "$"="reference" },
        @{ "@key"="user"; "$"="geoserver_ro" },
        @{ "@key"="passwd"; "$"=$env:GEOSERVER_RO_PASSWORD },
        @{ "@key"="dbtype"; "$"="postgis" },
        @{ "@key"="Expose primary keys"; "$"="true" }
      )
    }
  }
}

Start-Sleep -Seconds 2

# 4. Publication des couches thematiques (schema joj)
Rest-Post "$base/workspaces/joj/datastores/postgis_joj/featuretypes" @{
  featureType = @{ name = "sites_competition"; nativeName = "sites_competition"; srs = "EPSG:4326"; title = "Sites de competition - JOJ Dakar 2026" }
}

# 5. Publication des couches de reference (schema reference)
foreach ($t in @(
  @{n="region"; title="Regions - Dakar/Thies"},
  @{n="departement"; title="Departements - Dakar/Thies"},
  @{n="arrondissement"; title="Arrondissements - Dakar/Thies"},
  @{n="routes"; title="Reseau routier - Dakar/Thies (OSM)"}
)) {
  Rest-Post "$base/workspaces/joj/datastores/postgis_reference/featuretypes" @{
    featureType = @{ name = $t.n; nativeName = $t.n; srs = "EPSG:4326"; title = $t.title }
  }
}

Write-Output "`nPublication terminee."
