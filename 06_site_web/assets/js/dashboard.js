// Tableau de bord - IDS JOJ Dakar 2026
Chart.defaults.font.family = "system-ui, -apple-system, 'Segoe UI', sans-serif";
Chart.defaults.color = "#52514e";
Chart.defaults.plugins.legend.labels.usePointStyle = true;
Chart.defaults.plugins.legend.labels.boxWidth = 8;
Chart.defaults.plugins.legend.labels.boxHeight = 8;

const GRID = "#e1e0d9";
const SERIES = ["#2a78d6", "#eb6834", "#1baf7a"]; // palette validee (skill dataviz), slots 1-3

function poleColor(pole) {
  const first = (pole || "").split("/")[0].trim();
  return JOJ.poles[first] || "#898781";
}

/* ---------- KPI ---------- */
const kpiRow = document.getElementById("kpi-row");
JOJ.chiffresCles.forEach(k => {
  const el = document.createElement("div");
  el.className = "stat-tile";
  el.innerHTML = `<div class="value">${k.value}</div><div class="label">${k.label}</div><div class="delta text-muted">${k.note}</div>`;
  kpiRow.appendChild(el);
});

/* ---------- Sites par pole ---------- */
new Chart(document.getElementById("chartSitesPole"), {
  type: "bar",
  data: {
    labels: JOJ.sitesParPole.map(d => d.pole),
    datasets: [{
      label: "Sites",
      data: JOJ.sitesParPole.map(d => d.sites),
      backgroundColor: JOJ.sitesParPole.map(d => poleColor(d.pole)),
      borderRadius: 4,
      maxBarThickness: 56
    }]
  },
  options: {
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { callbacks: { label: c => ` ${c.parsed.y} site(s)` } } },
    scales: {
      x: { grid: { display: false } },
      y: { beginAtZero: true, ticks: { precision: 0 }, grid: { color: GRID } }
    }
  }
});

/* ---------- Disciplines par pole ---------- */
new Chart(document.getElementById("chartDiscPole"), {
  type: "bar",
  data: {
    labels: JOJ.disciplinesParPole.map(d => d.pole),
    datasets: [{
      label: "Disciplines",
      data: JOJ.disciplinesParPole.map(d => d.disciplines),
      backgroundColor: JOJ.disciplinesParPole.map(d => poleColor(d.pole)),
      borderRadius: 4,
      maxBarThickness: 56
    }]
  },
  options: {
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { callbacks: { label: c => ` ${c.parsed.y} discipline(s)` } } },
    scales: {
      x: { grid: { display: false } },
      y: { beginAtZero: true, ticks: { precision: 0 }, grid: { color: GRID } }
    }
  }
});

/* ---------- Epreuves par genre ---------- */
new Chart(document.getElementById("chartGenre"), {
  type: "doughnut",
  data: {
    labels: JOJ.epreuvesParGenre.map(d => d.genre),
    datasets: [{
      data: JOJ.epreuvesParGenre.map(d => d.epreuves),
      backgroundColor: SERIES,
      borderColor: "#fcfcfb",
      borderWidth: 2
    }]
  },
  options: {
    responsive: true, maintainAspectRatio: false,
    cutout: "62%",
    plugins: {
      legend: { position: "bottom" },
      tooltip: { callbacks: { label: c => ` ${c.label} : ${c.parsed} épreuves` } }
    }
  }
});

/* ---------- Epreuves par sport (sequential, trie desc) ---------- */
const sportsTries = [...JOJ.epreuvesParSport].sort((a, b) => b.total - a.total);
new Chart(document.getElementById("chartSport"), {
  type: "bar",
  data: {
    labels: sportsTries.map(d => d.sport),
    datasets: [{
      label: "Épreuves",
      data: sportsTries.map(d => d.total),
      backgroundColor: "#3987e5",
      borderRadius: 3,
      maxBarThickness: 18
    }]
  },
  options: {
    indexAxis: "y",
    responsive: true, maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: c => {
            const d = sportsTries[c.dataIndex];
            return ` ${d.total} épreuves (H:${d.h} F:${d.f} Mixte:${d.mixte})`;
          }
        }
      }
    },
    scales: {
      x: { beginAtZero: true, ticks: { precision: 0 }, grid: { color: GRID } },
      y: { grid: { display: false }, ticks: { font: { size: 10.5 } } }
    }
  }
});

/* ---------- Calendrier (Gantt via barres flottantes) ---------- */
const START = new Date(2026, 9, 30); // 30 octobre 2026 = jour 0
function dayOffset(mmdd) {
  const [m, d] = mmdd.split("-").map(Number);
  return Math.round((new Date(2026, m - 1, d) - START) / 86400000);
}
const cal = JOJ.calendrier.filter(d => d.debut && d.fin)
  .map(d => ({ ...d, s: dayOffset(d.debut), e: dayOffset(d.fin) }))
  .sort((a, b) => a.s - b.s);

new Chart(document.getElementById("chartCalendrier"), {
  type: "bar",
  data: {
    labels: cal.map(d => d.discipline),
    datasets: [{
      label: "Fenêtre de compétition",
      data: cal.map(d => [d.s, Math.max(d.e, d.s + 0.3)]),
      backgroundColor: cal.map(d => poleColor(d.pole)),
      borderRadius: 4,
      barThickness: 14
    }]
  },
  options: {
    indexAxis: "y",
    responsive: true, maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: c => {
            const d = cal[c.dataIndex];
            return ` ${d.dates} — ${d.site}`;
          }
        }
      }
    },
    scales: {
      x: {
        min: 0, max: 14,
        ticks: {
          stepSize: 2,
          callback: v => {
            const dt = new Date(START.getTime() + v * 86400000);
            return dt.getDate() + "/" + (dt.getMonth() + 1);
          }
        },
        grid: { color: GRID }
      },
      y: { grid: { display: false }, ticks: { font: { size: 10.5 } } }
    }
  }
});

/* ---------- Transport ---------- */
const tbody = document.getElementById("tbl-transport");
JOJ.transport.forEach(t => {
  const tr = document.createElement("tr");
  tr.innerHTML = `<td class="fw-semibold">${t.mode}</td><td>${t.desserte}</td><td>${t.frequence}</td><td class="text-secondary">${t.pertinence}</td>`;
  tbody.appendChild(tr);
});

/* ---------- Distances ---------- */
const distList = document.getElementById("list-distances");
JOJ.distances.forEach(d => {
  const li = document.createElement("li");
  li.className = "list-group-item d-flex justify-content-between align-items-center px-0";
  li.innerHTML = `<div><div class="fw-semibold small">${d.trajet}</div><div class="text-muted small">${d.mode}</div></div><span class="badge-statut info">${d.temps}</span>`;
  distList.appendChild(li);
});
