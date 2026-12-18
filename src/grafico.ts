// grafico.ts — deterministic SVG line chart of Wolf number R over time.
import { runDemo } from "./demo.ts";
import type { DiaryAnalysis } from "./sunspot.ts";

const W = 880;
const H = 360;
const PAD = { l: 56, r: 24, t: 44, b: 44 };

function esc(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
}

export function chartSvg(a: DiaryAnalysis = runDemo()): string {
  const iw = W - PAD.l - PAD.r;
  const ih = H - PAD.t - PAD.b;
  const maxR = Math.max(10, Math.ceil((a.maxWolf * 1.15) / 10) * 10);
  const n = a.entries.length;
  const x = (i: number) => PAD.l + (n === 1 ? iw / 2 : (i / (n - 1)) * iw);
  const y = (r: number) => PAD.t + ih - (r / maxR) * ih;
  const pts = a.entries.map((e, i) => `${x(i).toFixed(1)},${y(e.wolf).toFixed(1)}`).join(" ");
  const area = `${PAD.l},${y(0).toFixed(1)} ${pts} ${x(n - 1).toFixed(1)},${y(0).toFixed(1)}`;
  const grid: string[] = [];
  for (let v = 0; v <= maxR; v += maxR / 4) {
    grid.push(
      `<line x1="${PAD.l}" y1="${y(v).toFixed(1)}" x2="${W - PAD.r}" y2="${y(v).toFixed(1)}" stroke="#2a2f1a" stroke-width="1"/>` +
        `<text x="${PAD.l - 8}" y="${(y(v) + 4).toFixed(1)}" fill="#a8a29e" font-size="12" text-anchor="end">${Math.round(v)}</text>`,
    );
  }
  const dots = a.entries
    .map((e, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(e.wolf).toFixed(1)}" r="3.5" fill="#facc15"><title>${esc(e.date)} R=${e.wolf}</title></circle>`)
    .join("\n  ");
  const meanY = y(a.meanWolf).toFixed(1);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Wolf number R over time">
  <rect width="${W}" height="${H}" rx="18" fill="#0b0e05"/>
  <text x="${PAD.l}" y="28" fill="#fef9c3" font-family="system-ui,sans-serif" font-size="18" font-weight="700">ARA 1457 · Sunspot Diary — Wolf number R = 10g + f</text>
  ${grid.join("\n  ")}
  <polygon points="${area}" fill="#facc15" opacity="0.14"/>
  <polyline points="${pts}" fill="none" stroke="#facc15" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
  <line x1="${PAD.l}" y1="${meanY}" x2="${W - PAD.r}" y2="${meanY}" stroke="#fef08a" stroke-width="1.5" stroke-dasharray="6 5"/>
  <text x="${W - PAD.r}" y="${Number(meanY) - 6}" fill="#fef08a" font-family="system-ui,sans-serif" font-size="12" text-anchor="end">mean R ${a.meanWolf}</text>
  ${dots}
  <text x="${PAD.l}" y="${H - 14}" fill="#a8a29e" font-family="system-ui,sans-serif" font-size="12">${esc(a.firstDate)}</text>
  <text x="${W - PAD.r}" y="${H - 14}" fill="#a8a29e" font-family="system-ui,sans-serif" font-size="12" text-anchor="end">${esc(a.lastDate)} · max R ${a.maxWolf} on ${esc(a.maxDate)}</text>
</svg>
`;
}
