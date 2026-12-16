// Grava a FICHA POR QUADRO de um vídeo sem renderizar nada (segundos, não horas).
//   node scripts/ficha.mjs <src/.../ficha.ts> <saida.json>
// O ficha.ts exporta gerar(): Ficha (ver src/qc/ficha.ts). Ele é empacotado com o esbuild para o Node;
// o que só existe no navegador (document, canvas) não pode rodar na hora do import.
import { build } from "esbuild";
import { writeFileSync, mkdirSync, rmSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const [entrada, saida] = process.argv.slice(2);
if (!entrada || !saida) { console.error("uso: node scripts/ficha.mjs <ficha.ts> <saida.json>"); process.exit(1); }
const tmp = resolve("out/.ficha-tmp.mjs");
mkdirSync(dirname(tmp), { recursive: true });
await build({ entryPoints: [entrada], bundle: true, platform: "node", format: "esm", outfile: tmp, logLevel: "error",
  loader: { ".png": "empty", ".jpg": "empty", ".glb": "empty", ".mp3": "empty", ".wav": "empty", ".css": "empty" },
  external: ["remotion", "@remotion/*", "react", "react-dom", "@react-three/*"] });
const t0 = Date.now();
const { gerar } = await import(pathToFileURL(tmp).href + "?" + t0);
const f = gerar();
f.fonte ??= dirname(resolve(entrada)); // pasta do vídeo: a checagem procura Math.random ali
mkdirSync(dirname(resolve(saida)), { recursive: true });
writeFileSync(saida, JSON.stringify(f));
rmSync(tmp, { force: true });
console.log(`${f.nome}: ${f.quadros.length} quadros, ${f.quadros[0]?.atores.length ?? 0} atores, ${f.caixas.length} caixas, ${f.eventos.length} eventos -> ${saida} (${((Date.now() - t0) / 1000).toFixed(1)} s)`);
