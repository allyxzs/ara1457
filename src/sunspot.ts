// sunspot.ts — core of ARA 1457 Sunspot Diary.
// Diary entries (date, groups g, spots f) -> Wolf number R = 10g + f,
// statistics, simple linear-regression trend and a qualitative cycle phase.
// Amateur / educational observation only: not an official space-weather forecast.

export class DiaryError extends Error {}

export interface DiaryEntry {
  date: string; // YYYY-MM-DD
  groups: number; // g
  spots: number; // f
  note?: string;
}

export interface EnrichedEntry extends DiaryEntry {
  wolf: number; // R = 10g + f
}

export type CyclePhase = "minimum" | "low" | "moderate" | "high" | "peak-like";
export type TrendLabel = "rising" | "falling" | "stable";

export interface DiaryAnalysis {
  entries: EnrichedEntry[];
  count: number;
  firstDate: string;
  lastDate: string;
  last: EnrichedEntry;
  meanWolf: number;
  maxWolf: number;
  maxDate: string;
  minWolf: number;
  meanGroups: number;
  meanSpots: number;
  activeDays: number; // R > 0
  spotlessDays: number; // R = 0
  longestSpotlessStreak: number;
  slopePerDay: number; // regression of R on days since first entry
  slopePer30Days: number;
  trend: TrendLabel;
  phase: CyclePhase;
}

function round2(x: number): number {
  return Math.round(x * 100) / 100;
}

export function wolfNumber(groups: number, spots: number): number {
  return 10 * groups + spots;
}

export function cyclePhase(meanWolf: number): CyclePhase {
  if (meanWolf < 5) return "minimum";
  if (meanWolf < 30) return "low";
  if (meanWolf < 80) return "moderate";
  if (meanWolf < 150) return "high";
  return "peak-like";
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function parseEntry(raw: unknown, i: number): DiaryEntry {
  if (!isRecord(raw)) throw new DiaryError(`entry ${i} must be an object`);
  const date = raw.date;
  if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date))
    throw new DiaryError(`entry ${i}: date must be YYYY-MM-DD`);
  const d = new Date(`${date}T00:00:00Z`);
  if (Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== date)
    throw new DiaryError(`entry ${i}: invalid calendar date ${date}`);
  const groups = raw.groups ?? raw.g;
  const spots = raw.spots ?? raw.f;
  for (const [name, v] of [["groups", groups], ["spots", spots]] as const) {
    if (typeof v !== "number" || !Number.isInteger(v) || v < 0 || v > 10000)
      throw new DiaryError(`entry ${i}: ${name} must be an integer 0..10000`);
  }
  if ((groups as number) === 0 && (spots as number) > 0)
    throw new DiaryError(`entry ${i}: spots without any group is inconsistent (g=0, f>0)`);
  const note = raw.note;
  if (note !== undefined && typeof note !== "string")
    throw new DiaryError(`entry ${i}: note must be a string`);
  return { date, groups: groups as number, spots: spots as number, ...(note ? { note } : {}) };
}

export function parseDiary(input: unknown): DiaryEntry[] {
  let list: unknown;
  if (Array.isArray(input)) list = input;
  else if (isRecord(input) && Array.isArray(input.entries)) list = input.entries;
  else if (isRecord(input) && Array.isArray(input.diary)) list = input.diary;
  else throw new DiaryError('input must be an array of entries or {"entries":[...]}');
  const entries = (list as unknown[]).map(parseEntry);
  if (entries.length === 0) throw new DiaryError("diary must contain at least one entry");
  const seen = new Set<string>();
  for (const e of entries) {
    if (seen.has(e.date)) throw new DiaryError(`duplicate date in diary: ${e.date}`);
    seen.add(e.date);
  }
  return [...entries].sort((a, b) => a.date.localeCompare(b.date));
}

/** Ordinary least squares slope of y on x; 0 when x has no variance. */
export function regressionSlope(xs: number[], ys: number[]): number {
  const n = xs.length;
  if (n < 2) return 0;
  const mx = xs.reduce((a, b) => a + b, 0) / n;
  const my = ys.reduce((a, b) => a + b, 0) / n;
  let num = 0;
  let den = 0;
  for (let i = 0; i < n; i++) {
    num += (xs[i] - mx) * (ys[i] - my);
    den += (xs[i] - mx) ** 2;
  }
  return den === 0 ? 0 : num / den;
}

export function analyzeDiary(input: unknown): DiaryAnalysis {
  const parsed = parseDiary(input);
  const entries: EnrichedEntry[] = parsed.map((e) => ({ ...e, wolf: wolfNumber(e.groups, e.spots) }));
  const wolves = entries.map((e) => e.wolf);
  const meanWolf = wolves.reduce((a, b) => a + b, 0) / entries.length;
  const maxWolf = Math.max(...wolves);
  const t0 = Date.parse(`${entries[0].date}T00:00:00Z`);
  const xs = entries.map((e) => (Date.parse(`${e.date}T00:00:00Z`) - t0) / 86_400_000);
  const slope = regressionSlope(xs, wolves);
  const slope30 = slope * 30;
  let streak = 0;
  let longest = 0;
  for (const w of wolves) {
    streak = w === 0 ? streak + 1 : 0;
    longest = Math.max(longest, streak);
  }
  return {
    entries,
    count: entries.length,
    firstDate: entries[0].date,
    lastDate: entries[entries.length - 1].date,
    last: entries[entries.length - 1],
    meanWolf: round2(meanWolf),
    maxWolf,
    maxDate: entries[wolves.indexOf(maxWolf)].date,
    minWolf: Math.min(...wolves),
    meanGroups: round2(entries.reduce((a, e) => a + e.groups, 0) / entries.length),
    meanSpots: round2(entries.reduce((a, e) => a + e.spots, 0) / entries.length),
    activeDays: wolves.filter((w) => w > 0).length,
    spotlessDays: wolves.filter((w) => w === 0).length,
    longestSpotlessStreak: longest,
    slopePerDay: Math.round(slope * 10000) / 10000,
    slopePer30Days: round2(slope30),
    trend: slope30 > 2 ? "rising" : slope30 < -2 ? "falling" : "stable",
    phase: cyclePhase(meanWolf),
  };
}
