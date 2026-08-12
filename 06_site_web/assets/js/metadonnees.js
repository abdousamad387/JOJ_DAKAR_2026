// Rendu des fiches de metadonnees ISO 19139 - IDS JOJ Dakar 2026
const cont = document.getElementById("cartes-metadonnees");
const GS = IDS_CONFIG.geoserver, GN = IDS_CONFIG.geonetwork, WS = IDS_CONFIG.workspace;

IDS_CONFIG.couches.forEach(c => {
  const wmsCap = `${GS}/${c.schema === "joj" ? WS : "reference"}/wms?service=WMS&request=GetCapabilities`;
  const wfsGeojson = `${GS}/${c.schema === "joj" ? WS : "reference"}/wfs?service=WFS&version=2.0.0&request=GetFeature&typeName=${c.schema === "joj" ? WS : "reference"}:${c.id === "sites_competition" ? "sites_competition" : c.id}&outputFormat=application/json`;
  const cswUrl = `${GN}/srv/eng/csw?service=CSW&version=2.0.2&request=GetRecordById&id=${c.metadonneesUuid}&elementSetName=full`;

  const col = document.createElement("div");
  col.className = "col-lg-6";
  col.innerHTML = `
    <div class="card-ids p-4 h-100">
      <div class="d-flex justify-content-between align-items-start mb-2">
        <h5 class="fw-bold text-brand mb-0">${c.nom}</h5>
        <span class="badge-statut ok">${c.statut.includes("catalogu") ? "cataloguée" : c.statut}</span>
      </div>
      <p class="small text-secondary">${c.resume}</p>
      <div class="mb-2">${c.motscles.map(k => `<span class="kw-pill">${k}</span>`).join("")}</div>
      <dl class="meta-row mb-3">
        <dt>Couche</dt><dd><code class="code-inline">${c.couche}</code></dd>
        <dt>Géométrie</dt><dd>${c.geometrie} — ${c.entites} entité(s)</dd>
        <dt>SRS</dt><dd>${c.srs}</dd>
        <dt>Emprise</dt><dd>${c.bbox.west.toFixed(3)}, ${c.bbox.south.toFixed(3)} → ${c.bbox.east.toFixed(3)}, ${c.bbox.north.toFixed(3)}</dd>
        <dt>Date</dt><dd>${c.dateProduction}</dd>
        <dt>Généalogie</dt><dd>${c.genealogie}</dd>
        <dt>Conditions</dt><dd>${c.conditions}</dd>
      </dl>
      <div class="d-flex flex-wrap gap-2">
        <a class="btn btn-sm btn-brand" href="${c.telecharger}" download><i class="bi bi-download"></i> Télécharger</a>
        <a class="btn btn-sm btn-outline-brand" target="_blank" href="${wmsCap}"><i class="bi bi-box-arrow-up-right"></i> WMS</a>
        <a class="btn btn-sm btn-outline-brand" target="_blank" href="${wfsGeojson}"><i class="bi bi-box-arrow-up-right"></i> WFS (GeoJSON)</a>
        <a class="btn btn-sm btn-outline-brand" target="_blank" href="${cswUrl}"><i class="bi bi-journal-text"></i> Fiche CSW</a>
      </div>
    </div>`;
  cont.appendChild(col);
});
