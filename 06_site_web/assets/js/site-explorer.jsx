// Explorateur de sites - composant React (sans etape de build, JSX transforme par Babel standalone)
const { useState, useMemo } = React;

const POLE_COLORS = { Dakar: "#2a78d6", Diamniadio: "#eb6834", Saly: "#1baf7a" };

function PolePill({ pole }) {
  return (
    <span className="pole-pill" style={{ background: POLE_COLORS[pole] || "#898781" }}>
      {pole}
    </span>
  );
}

function StatutBadge({ statut }) {
  const ok = ["Pret", "Ouvert"].includes(statut);
  const warn = ["En rehabilitation", "En amenagement"].includes(statut);
  const cls = ok ? "ok" : warn ? "warn" : "info";
  return <span className={"badge-statut " + cls}>{statut}</span>;
}

function SiteCard({ site }) {
  return (
    <div className="col-md-6 col-lg-4">
      <div className="site-card h-100">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <div>
            <div className="fw-bold" style={{ color: "#13314A" }}>{site.nom}</div>
            <div className="text-muted small">{site.code} · {site.type}</div>
          </div>
          <PolePill pole={site.pole} />
        </div>
        <div className="small text-secondary mb-2">{site.disciplines}</div>
        <div className="d-flex justify-content-between align-items-center">
          <StatutBadge statut={site.statut} />
          <span className="small text-muted">{site.nbDisc} discipline(s)</span>
        </div>
      </div>
    </div>
  );
}

function SiteExplorer() {
  const [filtre, setFiltre] = useState("Tous");
  const poles = ["Tous", "Dakar", "Diamniadio", "Saly"];

  const sitesFiltres = useMemo(() => {
    return filtre === "Tous" ? JOJ.sites : JOJ.sites.filter(s => s.pole === filtre);
  }, [filtre]);

  const totalDisciplines = useMemo(
    () => sitesFiltres.reduce((sum, s) => sum + s.nbDisc, 0),
    [sitesFiltres]
  );

  return (
    <div>
      <div className="d-flex flex-wrap gap-2 mb-3">
        {poles.map(p => (
          <button
            key={p}
            className={"btn btn-sm " + (filtre === p ? "btn-brand pole-filter-btn active" : "btn-outline-brand")}
            onClick={() => setFiltre(p)}
          >
            {p}
          </button>
        ))}
      </div>

      <p className="small text-muted mb-3">
        <strong>{sitesFiltres.length}</strong> site(s) affiché(s) — <strong>{totalDisciplines}</strong> discipline(s) au total
      </p>

      <div className="row g-3">
        {sitesFiltres.map(site => <SiteCard key={site.code} site={site} />)}
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("react-explorer-root"));
root.render(<SiteExplorer />);
