// main.ts — CLI of ARA 1457 Sunspot Diary.
//   bin/ara1457 demo [--json]
//   bin/ara1457 diary exemplo/registro.json [--json]
//   bin/ara1457 grafico [file.svg]
//   bin/ara1457 serve [--porta 14570]
//   bin/ara1457 --version
import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { analyzeDiary, DiaryError } from "./sunspot.ts";
import { runDemo, demoReport } from "./demo.ts";
import { chartSvg } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1457 · Sunspot Diary ${VERSAO}
Sunspot counts and solar-cycle diary — local and private.

Each diary entry (date, groups g, spots f) becomes a Wolf number
R = 10g + f, with mean/max, active and spotless days, a simple
regression trend and a qualitative cycle phase. Amateur/educational
observation only — not an official space-weather forecast.

Usage:
  ./bin/ara1457 demo                            offline demo (fictional diary)
  ./bin/ara1457 demo --json                     the same demo as JSON
  ./bin/ara1457 diary exemplo/registro.json     analyze a diary JSON file
  ./bin/ara1457 diary file.json --json          full analysis as JSON
  ./bin/ara1457 grafico                         print assets/grafico.svg
  ./bin/ara1457 grafico out.svg                 write the chart to out.svg
  ./bin/ara1457 serve                           solar disc at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1457 --version                       version
  ./bin/ara1457 help                            this help

Input JSON: an array of entries, or {"entries":[...]}. Each entry:
  date (YYYY-MM-DD), groups g, spots f, optional note.
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1457 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = runDemo();
      console.log(rest.includes("--json") ? JSON.stringify(demo, null, 2) : demoReport(demo).trimEnd());
    } else if (cmd === "diary" || cmd === "diario") {
      const file = rest.find((a) => !a.startsWith("--"));
      if (!file) throw new DiaryError("usage: ara1457 diary <registro.json> [--json]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new DiaryError(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const analise = analyzeDiary(parsed);
      console.log(rest.includes("--json") ? JSON.stringify(analise, null, 2) : demoReport(analise, `diary from ${file}`).trimEnd());
    } else if (cmd === "grafico") {
      const svg = chartSvg();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new DiaryError("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
