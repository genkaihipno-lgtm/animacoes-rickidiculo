// Começa um vídeo novo a partir do MOLDE LIMPO (src/molde), nunca do último vídeo (lições do "O Motor", 06/12/2026).
// Uso: node scripts/novo_video.mjs <nome>      ex.: node scripts/novo_video.mjs davi10
//   cria src/videos/<nome>/ (cópia do molde com os caminhos certos), registra a composição <Nome> no Root.tsx
//   e cria projeto/<nome>/ com ROTEIRO-enviado.md e ROTEIRO.md vazios (para o guia de voz).
import fs from "node:fs";
import path from "node:path";

const nome = (process.argv[2] || "").toLowerCase();
if (!/^[a-z][a-z0-9]*$/.test(nome)) { console.log("uso: node scripts/novo_video.mjs <nome> (só letras minúsculas e números, ex.: davi10)"); process.exit(1); }
const dst = path.resolve("src/videos", nome);
if (fs.existsSync(dst)) { console.log(`já existe ${dst}: escolha outro nome`); process.exit(1); }
const Nome = nome[0].toUpperCase() + nome.slice(1), NOME = nome.toUpperCase();
fs.mkdirSync(dst, { recursive: true });
for (const f of fs.readdirSync("src/molde")) {
  let t = fs.readFileSync(path.join("src/molde", f), "utf8");
  if (/\.(ts|tsx)$/.test(f)) {
    t = t.replaceAll('from "../base/', 'from "../../base/').replaceAll('from "../videos/pisa/', 'from "../pisa/')
      .replaceAll("MoldeShort", `${Nome}Short`).replaceAll("MOLDE_FRAMES", `${NOME}_FRAMES`).replaceAll('"molde kit"', `"${nome} kit"`);
  }
  const out = f === "Molde.tsx" ? `${Nome}.tsx` : f;
  fs.writeFileSync(path.join(dst, out), t);
}
const root = "src/Root.tsx";
let r = fs.readFileSync(root, "utf8");
r = r.replace('import { MoldeShort, MOLDE_FRAMES } from "./molde/Molde";', `import { MoldeShort, MOLDE_FRAMES } from "./molde/Molde";\nimport { ${Nome}Short, ${NOME}_FRAMES } from "./videos/${nome}/${Nome}";`);
r = r.replace("    {/* novos vídeos */}", `    <Composition id="${Nome}" component={${Nome}Short} durationInFrames={${NOME}_FRAMES} fps={30} width={1080} height={1920} />\n    {/* novos vídeos */}`);
fs.writeFileSync(root, r);
const proj = path.resolve("..", nome);
fs.mkdirSync(proj, { recursive: true });
for (const f of ["ROTEIRO-enviado.md", "ROTEIRO.md"]) if (!fs.existsSync(path.join(proj, f))) fs.writeFileSync(path.join(proj, f), `# ${Nome}\n\n| Tempo | Narração | Imagem |\n|---|---|---|\n`);
console.log(`pronto: src/videos/${nome}/ (composição "${Nome}") e projeto/${nome}/ (roteiros)`);
console.log("próximos passos: roteiro (salvar o enviado em ROTEIRO-enviado.md), narração -> words.json, story/world/overlay, sonda, travas.");
