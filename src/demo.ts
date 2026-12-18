// demo.ts — deterministic fictional diary, fixed reference date.
import { analyzeDiary } from "./sunspot.ts";
import type { DiaryAnalysis, DiaryEntry } from "./sunspot.ts";

export const DEMO_REFERENCE_DATE = "2026-12-17";

// Fictional fixed series: a quiet spell, then activity climbs.
export const DEMO_ENTRIES: DiaryEntry[] = [
  { date: "2026-11-27", groups: 1, spots: 3, note: "small pore near the limb" },
  { date: "2026-11-28", groups: 0, spots: 0 },
  { date: "2026-11-29", groups: 0, spots: 0 },
  { date: "2026-11-30", groups: 1, spots: 2 },
  { date: "2026-12-01", groups: 2, spots: 7 },
  { date: "2026-12-02", groups: 2, spots: 9 },
  { date: "2026-12-03", groups: 3, spots: 11 },
  { date: "2026-12-04", groups: 3, spots: 14 },
  { date: "2026-12-05", groups: 4, spots: 16 },
  { date: "2026-12-06", groups: 5, spots: 21, note: "bipolar group growing" },
  { date: "2026-12-07", groups: 5, spots: 19 },
  { date: "2026-12-08", groups: 6, spots: 24 },
  { date: "2026-12-09", groups: 6, spots: 27 },
  { date: "2026-12-10", groups: 7, spots: 31 },
  { date: "2026-12-11", groups: 7, spots: 29 },
  { date: "2026-12-12", groups: 8, spots: 34 },
  { date: "2026-12-13", groups: 8, spots: 38, note: "largest group of the spell" },
  { date: "2026-12-14", groups: 7, spots: 30 },
  { date: "2026-12-15", groups: 7, spots: 28 },
  { date: "2026-12-16", groups: 6, spots: 25 },
  { date: "2026-12-17", groups: 6, spots: 23, note: "reference day" },
];

export function runDemo(): DiaryAnalysis {
  return analyzeDiary(DEMO_ENTRIES);
}

export function demoReport(a: DiaryAnalysis, title = "demo (fictional diary)"): string {
  const lines: string[] = [];
  lines.push(`ARA 1457 Sunspot Diary — ${title} (${DEMO_REFERENCE_DATE})`);
  lines.push(`Entries: ${a.count} · ${a.firstDate} → ${a.lastDate}`);
  lines.push(
    `Wolf number R=10g+f · mean ${a.meanWolf} · max ${a.maxWolf} on ${a.maxDate} · min ${a.minWolf}`,
  );
  lines.push(
    `Active days ${a.activeDays} · spotless days ${a.spotlessDays} · longest spotless streak ${a.longestSpotlessStreak}`,
  );
  lines.push(
    `Trend ${a.trend} (${a.slopePer30Days >= 0 ? "+" : ""}${a.slopePer30Days} R per 30 days) · cycle phase (qualitative): ${a.phase}`,
  );
  lines.push("");
  lines.push("Date         g    f    R");
  for (const e of a.entries) {
    lines.push(
      `${e.date}  ${String(e.groups).padStart(3)}  ${String(e.spots).padStart(3)}  ${String(e.wolf).padStart(3)}${e.note ? `  ${e.note}` : ""}`,
    );
  }
  lines.push("");
  lines.push("Amateur/educational observation only — not an official space-weather forecast.");
  return lines.join("\n") + "\n";
}
