// Teste da base ("refaz o que já foi aprovado"): tira as mesmas fotos de todos os vídeos aprovados.
// Rode antes e depois de mexer no boneco base, no molde ou nos módulos comuns, e compare com compara_fotos.py.
// Uso: node scripts/teste_base.mjs <pasta> [escala=0.5]
//   CHROME=<navegador> GL=<angle|swangle> (na nuvem: CHROME=/opt/pw-browsers/chromium GL=swangle)
import fs from "node:fs";
import path from "node:path";
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";

/** quadros fixos de cada vídeo aprovado (com gente na tela) */
export const FOTOS = {
  Banana: [30, 150, 250, 400],
  Microondas: [60, 300, 600],
  Davi9: [300, 1500, 3000, 4500, 6000, 7000],
  ModeloPapel: [0],
  Davi9Elenco: [0],
};
const [dir, scale = "0.5"] = process.argv.slice(2);
if (!dir) { console.log("uso: node scripts/teste_base.mjs <pasta> [escala]"); process.exit(1); }
fs.mkdirSync(dir, { recursive: true });
const browserExecutable = process.env.CHROME || "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const chromiumOptions = { gl: process.env.GL || "angle" };
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), publicDir: path.resolve("public") });
const only = process.env.SO ? process.env.SO.split(",") : null;
for (const [id, frames] of Object.entries(FOTOS)) {
  if (only && !only.includes(id)) continue;
  const composition = await selectComposition({ serveUrl, id, browserExecutable, chromiumOptions });
  for (const f of frames) {
    const t0 = Date.now();
    await renderStill({ composition, serveUrl, frame: f, output: path.join(dir, `${id}_${f}.png`), imageFormat: "png", scale: Number(scale),
      browserExecutable, chromiumOptions, timeoutInMilliseconds: 240000 });
    console.log(id, f, ((Date.now() - t0) / 1000).toFixed(1) + "s");
  }
}
