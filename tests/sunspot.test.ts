import { test } from "node:test";
import assert from "node:assert/strict";
import { analyzeDiary, cyclePhase, DiaryError, regressionSlope, wolfNumber } from "../src/sunspot.ts";
import { DEMO_ENTRIES, runDemo } from "../src/demo.ts";
import { chartSvg } from "../src/grafico.ts";

test("Wolf number R = 10g + f", () => {
  assert.equal(wolfNumber(0, 0), 0);
  assert.equal(wolfNumber(1, 3), 13);
  assert.equal(wolfNumber(8, 38), 118);
});

test("statistics: mean, max, active/spotless days, streak", () => {
  const a = analyzeDiary([
    { date: "2026-01-03", groups: 2, spots: 5 },
    { date: "2026-01-01", groups: 0, spots: 0 },
    { date: "2026-01-02", groups: 0, spots: 0 },
    { date: "2026-01-04", groups: 1, spots: 1 },
  ]);
  assert.equal(a.count, 4);
  assert.equal(a.firstDate, "2026-01-01"); // sorted
  assert.deepEqual(a.entries.map((e) => e.wolf), [0, 0, 25, 11]);
  assert.equal(a.meanWolf, 9);
  assert.equal(a.maxWolf, 25);
  assert.equal(a.maxDate, "2026-01-03");
  assert.equal(a.activeDays, 2);
  assert.equal(a.spotlessDays, 2);
  assert.equal(a.longestSpotlessStreak, 2);
  assert.equal(a.last.wolf, 11);
});

test("regression slope and trend labels", () => {
  assert.equal(regressionSlope([0, 1, 2], [0, 10, 20]), 10);
  assert.equal(regressionSlope([0], [5]), 0);
  const rising = analyzeDiary([
    { date: "2026-01-01", groups: 0, spots: 0 },
    { date: "2026-01-31", groups: 5, spots: 10 },
  ]);
  assert.equal(rising.trend, "rising");
  assert.equal(rising.slopePer30Days, 60);
  const falling = analyzeDiary([
    { date: "2026-01-01", groups: 5, spots: 10 },
    { date: "2026-01-31", groups: 0, spots: 0 },
  ]);
  assert.equal(falling.trend, "falling");
  const flat = analyzeDiary([{ date: "2026-01-01", groups: 2, spots: 3 }]);
  assert.equal(flat.trend, "stable");
  assert.equal(flat.slopePerDay, 0);
});

test("qualitative cycle phase from mean R", () => {
  assert.equal(cyclePhase(0), "minimum");
  assert.equal(cyclePhase(12), "low");
  assert.equal(cyclePhase(55), "moderate");
  assert.equal(cyclePhase(110), "high");
  assert.equal(cyclePhase(200), "peak-like");
});

test("validation rejects bad diaries", () => {
  assert.throws(() => analyzeDiary([]), DiaryError);
  assert.throws(() => analyzeDiary({ nope: 1 }), DiaryError);
  assert.throws(() => analyzeDiary([{ date: "2026-13-01", groups: 1, spots: 1 }]), DiaryError);
  assert.throws(() => analyzeDiary([{ date: "2026-01-01", groups: -1, spots: 0 }]), DiaryError);
  assert.throws(() => analyzeDiary([{ date: "2026-01-01", groups: 0, spots: 3 }]), DiaryError);
  assert.throws(() => analyzeDiary([
    { date: "2026-01-01", groups: 1, spots: 1 },
    { date: "2026-01-01", groups: 2, spots: 2 },
  ]), DiaryError);
});

test("accepts {entries:[...]} and g/f aliases", () => {
  const a = analyzeDiary({ entries: [{ date: "2026-02-01", g: 3, f: 7 }] });
  assert.equal(a.last.wolf, 37);
});

test("demo is deterministic with fixed reference series", () => {
  const a = runDemo();
  const b = runDemo();
  assert.deepEqual(a, b);
  assert.equal(a.count, DEMO_ENTRIES.length);
  assert.equal(a.lastDate, "2026-12-17");
  assert.equal(a.maxWolf, 118);
  assert.equal(a.spotlessDays, 2);
  assert.equal(a.trend, "rising");
  assert.equal(a.phase, "moderate");
});

test("chart SVG is deterministic and shows R line + mean", () => {
  const svg = chartSvg();
  assert.equal(svg, chartSvg());
  assert.ok(svg.startsWith("<svg"));
  assert.ok(svg.includes("#facc15"));
  assert.ok(svg.includes("mean R"));
  assert.ok(svg.includes("2026-12-17"));
});
