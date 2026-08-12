# Phase 6 : creation des fiches de metadonnees ISO 19139 et publication dans GeoNetwork via CSW-Transaction
# Note technique : l'API REST Angular de GeoNetwork (/srv/api/*) renvoie une erreur 500
# (bug connu LocaleRedirects.redirectRootPath sur ce conteneur), mais le service CSW
# (/srv/eng/csw) fonctionne normalement et supporte l'operation Transaction (Insert).
# On utilise donc CSW-T, qui est de toute facon le protocole standard OGC recommande
# par la methodologie pour l'interoperabilite du catalogue.

# Necessite GEONETWORK_ADMIN_PASSWORD (voir .env.example) - a changer imperativement
# si la valeur par defaut "admin" est encore active sur l'instance.
if (-not $env:GEONETWORK_ADMIN_PASSWORD) { throw "Variable GEONETWORK_ADMIN_PASSWORD manquante (voir .env.example)." }
$root = "c:\Users\asfbi\OneDrive\Desktop\PROJET IDS JOJ"
$mdDir = Join-Path $root "04_metadonnees"
$cswUrl = "http://localhost:8700/geonetwork/srv/eng/csw-publication"
$user = "admin"; $pass = $env:GEONETWORK_ADMIN_PASSWORD
$b64 = [Convert]::ToBase64String([Text.Encoding]::ASCII.GetBytes("$user`:$pass"))
$headers = @{ Authorization = "Basic $b64"; "Content-Type" = "application/xml" }
$dateStamp = "2026-08-11"

function New-Iso19139 {
  param($uuid, $titre, $resume, $motscles, $genealogie, $conditions, $bbox, $wmsLayer, $workspace)

  $wmsCap = "http://localhost:8600/geoserver/$workspace/wms?service=WMS&amp;request=GetCapabilities"

  return @"
<gmd:MD_Metadata xmlns:gmd="http://www.isotc211.org/2005/gmd" xmlns:gco="http://www.isotc211.org/2005/gco" xmlns:gml="http://www.opengis.net/gml" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
  <gmd:fileIdentifier><gco:CharacterString>$uuid</gco:CharacterString></gmd:fileIdentifier>
  <gmd:language><gco:CharacterString>fre</gco:CharacterString></gmd:language>
  <gmd:characterSet>
    <gmd:MD_CharacterSetCode codeList="http://standards.iso.org/iso/19139/resources/gmxCodelists.xml#MD_CharacterSetCode" codeListValue="utf8"/>
  </gmd:characterSet>
  <gmd:hierarchyLevel>
    <gmd:MD_ScopeCode codeList="http://standards.iso.org/iso/19139/resources/gmxCodelists.xml#MD_ScopeCode" codeListValue="dataset"/>
  </gmd:hierarchyLevel>
  <gmd:contact>
    <gmd:CI_ResponsibleParty>
      <gmd:organisationName><gco:CharacterString>Projet IDS JOJ Dakar 2026</gco:CharacterString></gmd:organisationName>
      <gmd:role><gmd:CI_RoleCode codeList="http://standards.iso.org/iso/19139/resources/gmxCodelists.xml#CI_RoleCode" codeListValue="pointOfContact"/></gmd:role>
    </gmd:CI_ResponsibleParty>
  </gmd:contact>
  <gmd:dateStamp><gco:Date>$dateStamp</gco:Date></gmd:dateStamp>
  <gmd:referenceSystemInfo>
    <gmd:MD_ReferenceSystem>
      <gmd:referenceSystemIdentifier>
        <gmd:RS_Identifier>
          <gmd:code><gco:CharacterString>EPSG:4326</gco:CharacterString></gmd:code>
        </gmd:RS_Identifier>
      </gmd:referenceSystemIdentifier>
    </gmd:MD_ReferenceSystem>
  </gmd:referenceSystemInfo>
  <gmd:identificationInfo>
    <gmd:MD_DataIdentification>
      <gmd:citation>
        <gmd:CI_Citation>
          <gmd:title><gco:CharacterString>$titre</gco:CharacterString></gmd:title>
          <gmd:date>
            <gmd:CI_Date>
              <gmd:date><gco:Date>$dateStamp</gco:Date></gmd:date>
              <gmd:dateType><gmd:CI_DateTypeCode codeList="http://standards.iso.org/iso/19139/resources/gmxCodelists.xml#CI_DateTypeCode" codeListValue="creation"/></gmd:dateType>
            </gmd:CI_Date>
          </gmd:date>
        </gmd:CI_Citation>
      </gmd:citation>
      <gmd:abstract><gco:CharacterString>$resume</gco:CharacterString></gmd:abstract>
      <gmd:pointOfContact>
        <gmd:CI_ResponsibleParty>
          <gmd:organisationName><gco:CharacterString>Projet IDS JOJ Dakar 2026</gco:CharacterString></gmd:organisationName>
          <gmd:role><gmd:CI_RoleCode codeList="http://standards.iso.org/iso/19139/resources/gmxCodelists.xml#CI_RoleCode" codeListValue="originator"/></gmd:role>
        </gmd:CI_ResponsibleParty>
      </gmd:pointOfContact>
      <gmd:descriptiveKeywords>
        <gmd:MD_Keywords>
$motscles
        </gmd:MD_Keywords>
      </gmd:descriptiveKeywords>
      <gmd:resourceConstraints>
        <gmd:MD_Constraints>
          <gmd:useLimitation><gco:CharacterString>$conditions</gco:CharacterString></gmd:useLimitation>
        </gmd:MD_Constraints>
      </gmd:resourceConstraints>
      <gmd:language><gco:CharacterString>fre</gco:CharacterString></gmd:language>
      <gmd:extent>
        <gmd:EX_Extent>
          <gmd:geographicElement>
            <gmd:EX_GeographicBoundingBox>
              <gmd:westBoundLongitude><gco:Decimal>$($bbox.minx)</gco:Decimal></gmd:westBoundLongitude>
              <gmd:eastBoundLongitude><gco:Decimal>$($bbox.maxx)</gco:Decimal></gmd:eastBoundLongitude>
              <gmd:southBoundLatitude><gco:Decimal>$($bbox.miny)</gco:Decimal></gmd:southBoundLatitude>
              <gmd:northBoundLatitude><gco:Decimal>$($bbox.maxy)</gco:Decimal></gmd:northBoundLatitude>
            </gmd:EX_GeographicBoundingBox>
          </gmd:geographicElement>
        </gmd:EX_Extent>
      </gmd:extent>
    </gmd:MD_DataIdentification>
  </gmd:identificationInfo>
  <gmd:distributionInfo>
    <gmd:MD_Distribution>
      <gmd:transferOptions>
        <gmd:MD_DigitalTransferOptions>
          <gmd:onLine>
            <gmd:CI_OnlineResource>
              <gmd:linkage><gmd:URL>$wmsCap</gmd:URL></gmd:linkage>
              <gmd:protocol><gco:CharacterString>OGC:WMS</gco:CharacterString></gmd:protocol>
              <gmd:name><gco:CharacterString>$wmsLayer</gco:CharacterString></gmd:name>
              <gmd:description><gco:CharacterString>Service WMS GeoServer - couche $wmsLayer</gco:CharacterString></gmd:description>
            </gmd:CI_OnlineResource>
          </gmd:onLine>
        </gmd:MD_DigitalTransferOptions>
      </gmd:transferOptions>
    </gmd:MD_Distribution>
  </gmd:distributionInfo>
  <gmd:dataQualityInfo>
    <gmd:DQ_DataQuality>
      <gmd:scope>
        <gmd:DQ_Scope>
          <gmd:level><gmd:MD_ScopeCode codeList="http://standards.iso.org/iso/19139/resources/gmxCodelists.xml#MD_ScopeCode" codeListValue="dataset"/></gmd:level>
        </gmd:DQ_Scope>
      </gmd:scope>
      <gmd:lineage>
        <gmd:LI_Lineage>
          <gmd:statement><gco:CharacterString>$genealogie</gco:CharacterString></gmd:statement>
        </gmd:LI_Lineage>
      </gmd:lineage>
    </gmd:DQ_DataQuality>
  </gmd:dataQualityInfo>
</gmd:MD_Metadata>
"@
}

function KW($values) {
  ($values | ForEach-Object { "          <gmd:keyword><gco:CharacterString>$_</gco:CharacterString></gmd:keyword>" }) -join "`n"
}

$records = @(
  @{
    uuid = "d1a1f7b0-0001-4c1a-9a1a-idsjoj2026v2001"; file="sites_competition.xml"
    titre = "Sites de competition - JOJ Dakar 2026"
    resume = "Localisation et attributs des 8 sites de competition et du Village Olympique de la Jeunesse pour les Jeux Olympiques de la Jeunesse Dakar 2026."
    motscles = KW @("JOJ","Dakar 2026","sites","sport","evenement")
    genealogie = "Numerisation a partir des coordonnees officielles publiees dans le classeur JOJ_Dakar2026_Donnees.xlsx (sources CIO / olympics.com)."
    conditions = "Donnee ouverte - usage pedagogique et demonstratif du projet IDS."
    bbox = @{minx=-17.472000122070312; maxx=-17.007999420166016; miny=14.444999694824219; maxy=14.742000579833984}
    wmsLayer = "joj:sites_competition"; workspace = "joj"
  },
  @{
    uuid = "d1a1f7b0-0002-4c1a-9a1a-idsjoj2026v2002"; file="region.xml"
    titre = "Regions administratives - Dakar / Thies"
    resume = "Limites administratives des regions de Dakar et de Thies."
    motscles = KW @("JOJ","Dakar 2026","limites administratives","region")
    genealogie = "Shapefile source fourni pour le projet, decoupe a l'emprise Dakar/Thies, reprojete en EPSG:4326."
    conditions = "Donnee de reference - verifier la licence de la source avant toute diffusion publique."
    bbox = @{minx=-17.52984046936035; maxx=-16.17550277709961; miny=14.051210403442383; maxy=15.459867477416992}
    wmsLayer = "reference:region"; workspace = "reference"
  },
  @{
    uuid = "d1a1f7b0-0003-4c1a-9a1a-idsjoj2026v2003"; file="departement.xml"
    titre = "Departements administratifs - Dakar / Thies"
    resume = "Limites administratives des departements de la zone Dakar/Thies."
    motscles = KW @("JOJ","Dakar 2026","limites administratives","departement")
    genealogie = "Shapefile source fourni pour le projet, decoupe a l'emprise Dakar/Thies, reprojete en EPSG:4326."
    conditions = "Donnee de reference - verifier la licence de la source avant toute diffusion publique."
    bbox = @{minx=-17.52984046936035; maxx=-16.17550277709961; miny=14.051210403442383; maxy=15.459867477416992}
    wmsLayer = "reference:departement"; workspace = "reference"
  },
  @{
    uuid = "d1a1f7b0-0004-4c1a-9a1a-idsjoj2026v2004"; file="arrondissement.xml"
    titre = "Arrondissements administratifs - Dakar / Thies"
    resume = "Limites administratives des arrondissements de la zone Dakar/Thies."
    motscles = KW @("JOJ","Dakar 2026","limites administratives","arrondissement")
    genealogie = "Shapefile source fourni pour le projet, decoupe a l'emprise Dakar/Thies, reprojete en EPSG:4326."
    conditions = "Donnee de reference - verifier la licence de la source avant toute diffusion publique."
    bbox = @{minx=-17.52984046936035; maxx=-16.17550277709961; miny=14.051210403442383; maxy=15.459867477416992}
    wmsLayer = "reference:arrondissement"; workspace = "reference"
  },
  @{
    uuid = "d1a1f7b0-0005-4c1a-9a1a-idsjoj2026v2005"; file="routes.xml"
    titre = "Reseau routier - Dakar / Thies (OSM)"
    resume = "Troncons routiers issus d'OpenStreetMap, decoupes a l'emprise Dakar/Thies."
    motscles = KW @("JOJ","Dakar 2026","transport","routes","OSM")
    genealogie = "Extrait OpenStreetMap (Geofabrik Senegal-Gambie), decoupe a l'emprise Dakar/Thies, reprojete en EPSG:4326."
    conditions = "Licence ODbL (OpenStreetMap) - attribution requise."
    bbox = @{minx=-17.514720916748047; maxx=-16.181564331054688; miny=14.055304527282715; maxy=15.44170093536377}
    wmsLayer = "reference:routes"; workspace = "reference"
  }
)

New-Item -ItemType Directory -Force -Path $mdDir | Out-Null

foreach ($rec in $records) {
  $xml = New-Iso19139 -uuid $rec.uuid -titre $rec.titre -resume $rec.resume -motscles $rec.motscles `
    -genealogie $rec.genealogie -conditions $rec.conditions -bbox $rec.bbox -wmsLayer $rec.wmsLayer -workspace $rec.workspace

  $path = Join-Path $mdDir $rec.file
  $xml | Out-File -FilePath $path -Encoding utf8

  $cswInsert = @"
<?xml version="1.0" encoding="UTF-8"?>
<csw:Transaction xmlns:csw="http://www.opengis.net/cat/csw/2.0.2" service="CSW" version="2.0.2">
  <csw:Insert>
$xml
  </csw:Insert>
</csw:Transaction>
"@

  try {
    $resp = Invoke-WebRequest -Uri $cswUrl -Method Post -Headers $headers -Body ([System.Text.Encoding]::UTF8.GetBytes($cswInsert)) -UseBasicParsing -ErrorAction Stop
    if ($resp.Content -match "totalInserted>(\d+)") {
      Write-Output "OK  $($rec.file) -> insere: $($Matches[1])"
    } else {
      Write-Output "ATTENTION $($rec.file) -> reponse inattendue :"
      Write-Output $resp.Content.Substring(0, [Math]::Min(500, $resp.Content.Length))
    }
  } catch {
    Write-Output "ERR $($rec.file) -> $($_.Exception.Message)"
  }
}

