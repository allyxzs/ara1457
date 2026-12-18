import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import type { Server } from "node:http";
import type { AddressInfo } from "node:net";
import { criarServidor, PORTA_PADRAO } from "../src/servidor.ts";

let server: Server;
let base: string;

before(async () => {
  server = criarServidor();
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});
after(() => server.close());

test("default port is 14570", () => assert.equal(PORTA_PADRAO, 14570));

test("GET /api/health", async () => {
  const res = await fetch(`${base}/api/health`);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { ok: true, agente: "ara1457", porta: 14570 });
});

test("GET /api/demo returns the fictional diary analysis", async () => {
  const data = await (await fetch(`${base}/api/demo`)).json();
  assert.equal(data.lastDate, "2026-12-17");
  assert.equal(data.last.wolf, 83);
  assert.ok(data.count >= 14);
});

test("POST /api/diary analyzes entries", async () => {
  const res = await fetch(`${base}/api/diary`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ entries: [
      { date: "2026-03-01", groups: 0, spots: 0 },
      { date: "2026-03-02", groups: 4, spots: 12 },
    ] }),
  });
  assert.equal(res.status, 200);
  const data = await res.json();
  assert.equal(data.maxWolf, 52);
  assert.equal(data.activeDays, 1);
});

test("POST /api/diary rejects invalid input with 400", async () => {
  const res = await fetch(`${base}/api/diary`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ entries: [{ date: "nope", groups: 1, spots: 1 }] }),
  });
  assert.equal(res.status, 400);
  assert.equal((await res.json()).ok, false);
});

test("GET / serves the solar-disc page; unknown route 404", async () => {
  const html = await (await fetch(`${base}/`)).text();
  assert.ok(html.includes("ARA 1457"));
  assert.ok(html.includes('id="disc"'));
  assert.equal((await fetch(`${base}/nope`)).status, 404);
});
