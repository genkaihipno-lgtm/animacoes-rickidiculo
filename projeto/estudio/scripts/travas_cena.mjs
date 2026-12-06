// TRAVAS DA CENA: roda as contas de src/base/travas.ts em TODOS os quadros de um vídeo (sem renderizar nada, leva segundos).
// Uso: node scripts/travas_cena.mjs <video>        ex.: node scripts/travas_cena.mjs banana
//   o vídeo precisa ter src/videos/<video>/sonda.ts (o molde já vem com um)
//   --foto <quadro>  desenha as cabeças e as caixas por cima de uma foto (confere se a sonda bate com a imagem):
//   node scripts/travas_cena.mjs banana --foto 30 out/base/antes/Banana_30.png
import { build } from "esbuild";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { pathToFileURL } from "node:url";

const [video, ...rest] = process.argv.slice(2);
if (!video) { console.log("uso: node scripts/travas_cena.mjs <video> [--foto quadro imagem]"); process.exit(1); }
const entry = path.resolve(video === "molde" ? "src/molde/sonda.ts" : `src/videos/${video}/sonda.ts`);
if (!fs.existsSync(entry)) { console.log(`falta ${entry}: copie o sonda.ts do molde e ajuste`); process.exit(1); }
const tmp = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "travas-")), "sonda.mjs");
await build({
  stdin: { contents: `export * from ${JSON.stringify(entry)}; export { checa, projeta } from ${JSON.stringify(path.resolve("src/base/travas.ts"))};`, resolveDir: process.cwd(), loader: "ts" },
  bundle: true, platform: "node", format: "esm", outfile: tmp, logLevel: "error",
});
const m = await import(pathToFileURL(tmp).href);

if (rest[0] === "--foto") {
  // desenha um SVG por cima da foto para conferir a sonda a olho
  const f = Number(rest[1]), img = rest[2], s = m.sonda(f);
  const box = (b, c) => b ? `<rect x="${b.x0}" y="${b.y0}" width="${b.x1 - b.x0}" height="${b.y1 - b.y0}" fill="none" stroke="${c}" stroke-width="6"/>` : "";
  const heads = s.rostos.map((r) => { const q = m.projeta(s.cam, r.pos); return `<circle cx="${q.x}" cy="${q.y}" r="${r.r * q.px}" fill="none" stroke="#00ff66" stroke-width="6"/>`; }).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920">${heads}${box(s.legenda, "#ff2bd6")}${box(s.assinatura, "#00c8ff")}${(s.demonstracoes || []).map((d) => box(d.caixa, "#ffae00")).join("")}</svg>`;
  const out = `out/travas_${video}_${f}.svg`; fs.mkdirSync("out", { recursive: true }); fs.writeFileSync(out, svg);
  console.log("svg:", out, img ? `(junte com: python scripts/sobrepor.py ${img} ${out})` : "");
  process.exit(0);
}

// percorre todos os quadros e junta problemas iguais em trechos
const trechos = [];
for (let f = 0; f < m.QUADROS; f++) {
  for (const p of m.checa(m.sonda(f))) {
    const k = `${p.trava}|${p.msg.replace(/\d+%/g, "")}`, last = trechos.findLast((t) => t.k === k);
    if (last && last.b === f - 1) { last.b = f; last.msg = p.msg; } else trechos.push({ k, a: f, b: f, trava: p.trava, msg: p.msg });
  }
}
const s = (f) => (f / 30).toFixed(1) + "s";
if (!trechos.length) { console.log(`[PASSOU] travas da cena (${m.QUADROS} quadros): legenda na faixa, fora do rosto e da demonstração, nenhuma cabeça cortada`); process.exit(0); }
for (const t of trechos) console.log(`[BARRADO] ${t.trava}: ${t.msg} — quadros ${t.a}-${t.b} (${s(t.a)} a ${s(t.b + 1)})`);
console.log(`RESULTADO: BARRADO (${trechos.length} trecho(s))`);
process.exit(1);
