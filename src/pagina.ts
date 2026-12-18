// pagina.ts — trilingual solar-disc page (EN default, PT, ES), glass/neon yellow.
export const DICIONARIOS = {
  en: {
    title: "Sunspot Diary",
    subtitle: "Sunspot counts and solar-cycle diary — Wolf number R = 10g + f, computed locally.",
    discCaption: "Solar disc from the latest entry (spots placed deterministically)",
    latest: "Latest entry",
    wolf: "Wolf number R",
    groups: "Groups (g)",
    spots: "Spots (f)",
    mean: "Mean R",
    max: "Max R",
    activeDays: "Active days",
    spotlessDays: "Spotless days",
    trend: "Trend (per 30 days)",
    phase: "Cycle phase (qualitative)",
    rising: "rising",
    falling: "falling",
    stable: "stable",
    "phase-minimum": "minimum",
    "phase-low": "low activity",
    "phase-moderate": "moderate activity",
    "phase-high": "high activity",
    "phase-peak-like": "peak-like activity",
    addTitle: "Add a diary entry",
    date: "Date",
    note: "Note (optional)",
    add: "Add & recalculate",
    diaryTitle: "Diary",
    colDate: "Date",
    colGroups: "g",
    colSpots: "f",
    colWolf: "R",
    error: "Could not add that entry",
    loading: "Loading the demo diary…",
    localNote: "Local and private: everything stays on 127.0.0.1, no account, no telemetry.",
    honestLimit: "Amateur / educational observation only — this is not an official space-weather forecast. Never look at the Sun without proper solar filters.",
  },
  pt: {
    title: "Diário de Manchas Solares",
    subtitle: "Contagens de manchas solares e diário do ciclo solar — número de Wolf R = 10g + f, calculado localmente.",
    discCaption: "Disco solar a partir da última entrada (manchas posicionadas deterministicamente)",
    latest: "Última entrada",
    wolf: "Número de Wolf R",
    groups: "Grupos (g)",
    spots: "Manchas (f)",
    mean: "R médio",
    max: "R máximo",
    activeDays: "Dias ativos",
    spotlessDays: "Dias sem manchas",
    trend: "Tendência (por 30 dias)",
    phase: "Fase do ciclo (qualitativa)",
    rising: "subindo",
    falling: "descendo",
    stable: "estável",
    "phase-minimum": "mínimo",
    "phase-low": "atividade baixa",
    "phase-moderate": "atividade moderada",
    "phase-high": "atividade alta",
    "phase-peak-like": "atividade de pico",
    addTitle: "Adicionar entrada ao diário",
    date: "Data",
    note: "Nota (opcional)",
    add: "Adicionar e recalcular",
    diaryTitle: "Diário",
    colDate: "Data",
    colGroups: "g",
    colSpots: "f",
    colWolf: "R",
    error: "Não foi possível adicionar essa entrada",
    loading: "Carregando o diário de demonstração…",
    localNote: "Local e privado: tudo fica em 127.0.0.1, sem conta, sem telemetria.",
    honestLimit: "Observação amadora / educacional apenas — isto não é uma previsão oficial de clima espacial. Nunca olhe para o Sol sem filtros solares adequados.",
  },
  es: {
    title: "Diario de Manchas Solares",
    subtitle: "Conteos de manchas solares y diario del ciclo solar — número de Wolf R = 10g + f, calculado localmente.",
    discCaption: "Disco solar a partir de la última entrada (manchas ubicadas determinísticamente)",
    latest: "Última entrada",
    wolf: "Número de Wolf R",
    groups: "Grupos (g)",
    spots: "Manchas (f)",
    mean: "R medio",
    max: "R máximo",
    activeDays: "Días activos",
    spotlessDays: "Días sin manchas",
    trend: "Tendencia (por 30 días)",
    phase: "Fase del ciclo (cualitativa)",
    rising: "subiendo",
    falling: "bajando",
    stable: "estable",
    "phase-minimum": "mínimo",
    "phase-low": "actividad baja",
    "phase-moderate": "actividad moderada",
    "phase-high": "actividad alta",
    "phase-peak-like": "actividad de pico",
    addTitle: "Añadir entrada al diario",
    date: "Fecha",
    note: "Nota (opcional)",
    add: "Añadir y recalcular",
    diaryTitle: "Diario",
    colDate: "Fecha",
    colGroups: "g",
    colSpots: "f",
    colWolf: "R",
    error: "No se pudo añadir esa entrada",
    loading: "Cargando el diario de demostración…",
    localNote: "Local y privado: todo queda en 127.0.0.1, sin cuenta, sin telemetría.",
    honestLimit: "Observación amateur / educativa solamente — esto no es un pronóstico oficial del clima espacial. Nunca mires el Sol sin filtros solares adecuados.",
  },
} as const;

export function paginaHtml(): string {
  const i18n = JSON.stringify(DICIONARIOS);
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1457 · Sunspot Diary</title>
<style>
  :root{--accent:#facc15;--bg:#070805;--glass:rgba(255,244,190,.06);--line:rgba(250,204,21,.25);--text:#fefce8;--muted:#d6d3c4}
  *{box-sizing:border-box}
  body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:var(--text);
    background:radial-gradient(900px 520px at 18% -10%,rgba(250,204,21,.22),transparent 60%),
               radial-gradient(700px 500px at 95% 10%,rgba(249,115,22,.14),transparent 55%),var(--bg);min-height:100vh}
  .wrap{max-width:1180px;margin:0 auto;padding:28px 20px 48px}
  header{display:flex;flex-wrap:wrap;gap:16px;align-items:flex-start;justify-content:space-between}
  .badge{display:inline-block;padding:5px 12px;border:1px solid var(--line);border-radius:999px;color:var(--accent);font-weight:700;letter-spacing:.08em;font-size:12px}
  h1{font-size:clamp(34px,6vw,58px);margin:10px 0 6px;line-height:1.02}
  .sub{color:var(--muted);max-width:640px;margin:0;font-size:17px}
  .langs{display:flex;gap:6px;background:var(--glass);border:1px solid var(--line);border-radius:999px;padding:5px;backdrop-filter:blur(10px)}
  .langs button{border:0;background:transparent;color:var(--muted);padding:7px 16px;border-radius:999px;cursor:pointer;font-weight:700}
  .langs button.on{background:var(--accent);color:#1c1503;box-shadow:0 0 18px rgba(250,204,21,.55)}
  .hero{display:grid;grid-template-columns:minmax(300px,1.05fr) minmax(280px,.95fr);gap:20px;margin-top:26px}
  @media(max-width:820px){.hero{grid-template-columns:1fr}}
  .card{background:var(--glass);border:1px solid var(--line);border-radius:24px;padding:22px;backdrop-filter:blur(12px);box-shadow:0 18px 50px rgba(0,0,0,.45)}
  .disc-wrap{display:flex;flex-direction:column;align-items:center;gap:14px}
  .disc{position:relative;width:min(430px,86vw);aspect-ratio:1;border-radius:50%;overflow:hidden;flex:none;
    background:radial-gradient(circle at 38% 34%,#fff7cc 0%,#fde68a 26%,#facc15 52%,#f59e0b 78%,#b45309 100%);
    box-shadow:0 0 70px rgba(250,204,21,.5),0 0 160px rgba(249,115,22,.3),inset -34px -30px 70px rgba(120,53,15,.55),inset 18px 16px 44px rgba(255,255,230,.5)}
  .spot{position:absolute;border-radius:50%;background:radial-gradient(circle,#1c1005 0 42%,rgba(69,26,3,.85) 58%,rgba(120,53,15,0) 78%);transform:translate(-50%,-50%)}
  .caption{color:var(--muted);text-align:center;font-size:14px;margin:0}
  .big{font-size:clamp(52px,8vw,84px);font-weight:800;line-height:1;color:var(--accent);text-shadow:0 0 26px rgba(250,204,21,.45)}
  .pill{display:inline-block;padding:6px 14px;border-radius:999px;border:1px solid var(--line);color:var(--accent);font-weight:700}
  .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:14px;margin-top:20px}
  .stat b{display:block;font-size:32px;color:#fff}
  .stat span{color:var(--muted);font-size:13px;text-transform:uppercase;letter-spacing:.06em}
  form{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px;align-items:end}
  label{display:flex;flex-direction:column;gap:6px;color:var(--muted);font-size:13px;font-weight:600}
  input{background:rgba(0,0,0,.4);border:1px solid var(--line);border-radius:12px;color:var(--text);padding:11px 12px;font-size:16px;width:100%}
  .cta{background:var(--accent);color:#1c1503;border:0;border-radius:999px;padding:13px 22px;font-weight:800;cursor:pointer;box-shadow:0 0 22px rgba(250,204,21,.4)}
  table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}
  th,td{padding:8px 10px;border-bottom:1px solid rgba(250,204,21,.14);text-align:right}
  th:first-child,td:first-child{text-align:left}
  th{color:var(--accent)}
  .err{color:#fca5a5;min-height:20px}
  footer{color:var(--muted);margin-top:22px;display:grid;gap:8px;font-size:14px}
  h2{margin:0 0 14px;font-size:22px}
</style>
</head>
<body>
<div class="wrap">
  <header>
    <div>
      <span class="badge">ARA 1457</span>
      <h1 data-i18n="title"></h1>
      <p class="sub" data-i18n="subtitle"></p>
    </div>
    <nav class="langs" aria-label="Language">
      <button type="button" data-lang="en">EN</button>
      <button type="button" data-lang="pt">PT</button>
      <button type="button" data-lang="es">ES</button>
    </nav>
  </header>

  <section class="hero">
    <div class="card disc-wrap">
      <div class="disc" id="disc" role="img" aria-label="Solar disc with sunspots"></div>
      <p class="caption" data-i18n="discCaption"></p>
    </div>
    <div class="card">
      <div class="pill" id="latestPill">—</div>
      <p style="color:var(--muted);margin:16px 0 4px" data-i18n="wolf"></p>
      <div class="big" id="bigWolf">–</div>
      <div class="grid">
        <div class="stat"><span data-i18n="groups"></span><b id="stGroups">–</b></div>
        <div class="stat"><span data-i18n="spots"></span><b id="stSpots">–</b></div>
        <div class="stat"><span data-i18n="mean"></span><b id="stMean">–</b></div>
        <div class="stat"><span data-i18n="max"></span><b id="stMax">–</b></div>
        <div class="stat"><span data-i18n="activeDays"></span><b id="stActive">–</b></div>
        <div class="stat"><span data-i18n="spotlessDays"></span><b id="stSpotless">–</b></div>
        <div class="stat"><span data-i18n="trend"></span><b id="stTrend" style="font-size:22px">–</b></div>
        <div class="stat"><span data-i18n="phase"></span><b id="stPhase" style="font-size:22px">–</b></div>
      </div>
    </div>
  </section>

  <section class="card" style="margin-top:20px">
    <h2 data-i18n="addTitle"></h2>
    <form id="addForm">
      <label><span data-i18n="date"></span><input id="inDate" type="date" required></label>
      <label><span data-i18n="groups"></span><input id="inGroups" type="number" min="0" step="1" required value="3"></label>
      <label><span data-i18n="spots"></span><input id="inSpots" type="number" min="0" step="1" required value="9"></label>
      <label><span data-i18n="note"></span><input id="inNote" type="text"></label>
      <button class="cta" type="submit" data-i18n="add"></button>
    </form>
    <p class="err" id="err"></p>
  </section>

  <section class="card" style="margin-top:20px;overflow-x:auto">
    <h2 data-i18n="diaryTitle"></h2>
    <table>
      <thead><tr><th data-i18n="colDate"></th><th data-i18n="colGroups"></th><th data-i18n="colSpots"></th><th data-i18n="colWolf"></th></tr></thead>
      <tbody id="rows"><tr><td colspan="4" data-i18n="loading"></td></tr></tbody>
    </table>
  </section>

  <footer>
    <div data-i18n="localNote"></div>
    <div data-i18n="honestLimit"></div>
  </footer>
</div>
<script id="i18n-data" type="application/json">${i18n}</script>
<script>
const I18N = JSON.parse(document.getElementById("i18n-data").textContent);
let lang = localStorage.getItem("ara1457-lang") || "en";
if (!I18N[lang]) lang = "en";
let entries = [];
let analysis = null;
const t = (k) => (I18N[lang] && I18N[lang][k]) || I18N.en[k] || k;
function applyLang() {
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-lang]").forEach((b) => b.classList.toggle("on", b.dataset.lang === lang));
  if (analysis) render();
}
document.querySelectorAll("[data-lang]").forEach((b) => b.addEventListener("click", () => {
  lang = b.dataset.lang;
  localStorage.setItem("ara1457-lang", lang);
  applyLang();
}));
// Deterministic spot placement seeded by the latest entry.
function seeded(seed) { let s = seed >>> 0 || 1; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
function drawDisc(last) {
  const disc = document.getElementById("disc");
  disc.innerHTML = "";
  const rnd = seeded(last.wolf * 7919 + last.groups * 104729 + last.spots * 1299709 + 1457);
  for (let gi = 0; gi < last.groups; gi++) {
    const ang = rnd() * Math.PI * 2, rad = Math.sqrt(rnd()) * 0.72;
    const cx = 50 + Math.cos(ang) * rad * 46, cy = 50 + Math.sin(ang) * rad * 40;
    const per = Math.max(1, Math.round(last.spots / Math.max(1, last.groups)));
    for (let si = 0; si < per; si++) {
      const el = document.createElement("div");
      el.className = "spot";
      const size = 4 + rnd() * 9;
      el.style.left = (cx + (rnd() - 0.5) * 13) + "%";
      el.style.top = (cy + (rnd() - 0.5) * 10) + "%";
      el.style.width = size + "%";
      el.style.height = size + "%";
      disc.appendChild(el);
    }
  }
}
function render() {
  const a = analysis, last = a.last;
  drawDisc(last);
  document.getElementById("latestPill").textContent = t("latest") + " · " + last.date;
  document.getElementById("bigWolf").textContent = last.wolf;
  document.getElementById("stGroups").textContent = last.groups;
  document.getElementById("stSpots").textContent = last.spots;
  document.getElementById("stMean").textContent = a.meanWolf;
  document.getElementById("stMax").textContent = a.maxWolf;
  document.getElementById("stActive").textContent = a.activeDays;
  document.getElementById("stSpotless").textContent = a.spotlessDays;
  document.getElementById("stTrend").textContent = t(a.trend) + " (" + (a.slopePer30Days >= 0 ? "+" : "") + a.slopePer30Days + ")";
  document.getElementById("stPhase").textContent = t("phase-" + a.phase);
  document.getElementById("rows").innerHTML = a.entries.slice().reverse().map((e) =>
    "<tr><td>" + e.date + "</td><td>" + e.groups + "</td><td>" + e.spots + "</td><td><b>" + e.wolf + "</b></td></tr>").join("");
}
async function load() {
  const res = await fetch("/api/demo");
  analysis = await res.json();
  entries = analysis.entries.map((e) => ({ date: e.date, groups: e.groups, spots: e.spots, note: e.note }));
  render();
}
document.getElementById("addForm").addEventListener("submit", async (ev) => {
  ev.preventDefault();
  const err = document.getElementById("err");
  err.textContent = "";
  const entry = {
    date: document.getElementById("inDate").value,
    groups: Number(document.getElementById("inGroups").value),
    spots: Number(document.getElementById("inSpots").value),
  };
  const note = document.getElementById("inNote").value.trim();
  if (note) entry.note = note;
  const next = entries.filter((e) => e.date !== entry.date).concat([entry]);
  try {
    const res = await fetch("/api/diary", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ entries: next }) });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || res.status);
    analysis = data;
    entries = next;
    render();
  } catch (e) { err.textContent = t("error") + ": " + e.message; }
});
applyLang();
load();
</script>
</body>
</html>
`;
}
