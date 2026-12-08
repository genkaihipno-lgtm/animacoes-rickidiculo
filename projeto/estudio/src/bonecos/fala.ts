// FALA dirige a atuação: boca (visemas em PT-BR), gestos nas palavras fortes, piscadas e o aceno de quem escuta.
// Entrada: o words.json do projeto ([{ text, start, end }] em segundos). Tudo por quadro, sem estado.
import { Rosto, NEUTRO } from "./rosto";
import { clamp, lerp } from "./papel";
import { FPS, E, janela, hash } from "./movimento";

export type Palavra = { text: string; start: number; end: number };
export type Visema = "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H" | "X";
/** formas de boca do Rhubarb (A-H, X) desenhadas com o rosto paramétrico */
export const VISEMAS: Record<Visema, Partial<Rosto>> = {
  A: { mouthShape: "line", mouthOpen: 0, mouthW: 0.85, teeth: 0, tongue: 0 }, // m, b, p: fechada com pressão
  B: { mouthShape: "rect", mouthOpen: 0.2, mouthW: 1.05, teeth: 1, tongue: 0 }, // t, d, s, r...: dentes
  C: { mouthShape: "D", mouthOpen: 0.45, mouthW: 1.05, teeth: 1, tongue: 0.25 }, // é, ê: aberta
  D: { mouthShape: "D", mouthOpen: 0.9, mouthW: 1.15, teeth: 1, tongue: 0.4 }, // a tônico: bem aberta
  E: { mouthShape: "O", mouthOpen: 0.55, mouthW: 0.8, teeth: 0, tongue: 0.2 }, // ó, ou
  F: { mouthShape: "bico", mouthOpen: 0.1, mouthW: 0.65, teeth: 0, tongue: 0 }, // u, ô, "o" final, l final: bico
  G: { mouthShape: "dentes", mouthOpen: 0.1, mouthW: 0.95, teeth: 1, tongue: 0 }, // f, v
  H: { mouthShape: "D", mouthOpen: 0.5, mouthW: 1, teeth: 1, tongue: 0.9 }, // l antes de vogal: língua
  X: { mouthShape: "line", mouthOpen: 0, mouthW: 1, teeth: 0, tongue: 0 }, // repouso
};

const sem = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, (m) => (m === "́" ? "´" : m === "̂" ? "^" : m === "̃" ? "~" : ""));
/** letras -> visemas (regras do relatório, aproximadas por grafia; tônica = acento ou penúltima vogal) */
export const visemasDaPalavra = (palavra: string): Visema[] => {
  const w = sem(palavra).replace(/[^a-zç´^~ ]/g, "");
  const out: Visema[] = [];
  const vog = "aeiou";
  // tônica: vogal com acento; senão penúltima vogal (paroxítona, o mais comum em PT-BR)
  const posVog: number[] = []; for (let i = 0; i < w.length; i++) if (vog.includes(w[i])) posVog.push(i);
  let tonica = posVog.length >= 2 ? posVog[posVog.length - 2] : posVog[0] ?? -1;
  for (let i = 0; i < w.length - 1; i++) if ((w[i + 1] === "´" || w[i + 1] === "^") && vog.includes(w[i])) tonica = i;
  if (/(r|l|z|x|i|u|im|um|ins|uns)$/.test(w) && posVog.length) tonica = posVog[posVog.length - 1];
  for (let i = 0; i < w.length; i++) {
    const c = w[i], n = w[i + 1] ?? "", fim = i === w.length - 1 || (i === w.length - 2 && n === "s");
    if ("´^~ ".includes(c)) continue;
    if ("mbp".includes(c)) { if (c === "m" && fim && i > 0) continue; out.push("A"); continue; } // "em/am" final é vogal nasal
    if ("fv".includes(c)) { out.push("G"); continue; }
    if (c === "l") { if (n && vog.includes(n)) out.push("H"); else if (n !== "h") out.push("F"); continue; }
    if (vog.includes(c)) {
      const ac = n === "´" ? "´" : n === "^" ? "^" : n === "~" ? "~" : "";
      if (c === "a") out.push(i === tonica || ac ? (ac === "~" ? "D" : "D") : "C");
      else if (c === "e") out.push(ac === "´" || ac === "^" || i === tonica ? "C" : fim ? "B" : "C");
      else if (c === "i") out.push("B");
      else if (c === "o") out.push(ac === "´" ? "E" : ac === "^" ? "F" : fim ? "F" : i === tonica ? "E" : "E");
      else if (c === "u") out.push("F");
      if (c === "a" && ac === "~" && n2(w, i) === "o") { out.push("F"); i += 2; } // "ão": abre e fecha em bico
      continue;
    }
    if (c === "h") continue;
    out.push("B"); // t, d, n, s, z, ç, c, ch, x, j, g, lh, nh, k, q, r, rr
  }
  return out.length ? out : ["X"];
};
const n2 = (w: string, i: number) => w[i + 2] ?? "";

export type Trilha = { f: number; v: Visema }[];
/** trilha de visemas por quadro: cada palavra dividida entre os seus sons, boca adiantada 2 q, mínimo 2 q por forma,
 *  repouso X nas pausas de 4 q ou mais */
export const trilhaVisemas = (palavras: Palavra[], fps = FPS, adianta = 2): Trilha => {
  const tr: Trilha = [{ f: 0, v: "X" }];
  let fimAnt = -99;
  for (const p of palavras) {
    const a = Math.round(p.start * fps) - adianta, b = Math.round(p.end * fps) - adianta;
    if (fimAnt >= 0 && a - fimAnt >= 4) tr.push({ f: fimAnt + 1, v: "X" });
    const vs = visemasDaPalavra(p.text), dur = Math.max(1, b - a), passo = dur / vs.length;
    vs.forEach((v, i) => tr.push({ f: Math.round(a + i * passo), v }));
    fimAnt = b;
  }
  tr.push({ f: fimAnt + 1, v: "X" });
  // mínimo de 2 q por forma: junta as curtas
  const lim: Trilha = [];
  for (const x of tr.sort((p, q) => p.f - q.f)) { const u = lim[lim.length - 1]; if (u && x.f - u.f < 2) { if (x.v !== "X") u.v = x.v; continue; } lim.push({ ...x }); }
  return lim;
};
/** boca no quadro f (com 1 q de mistura entre formas) */
export const bocaNoQuadro = (tr: Trilha, f: number): Partial<Rosto> => {
  let i = 0; while (i < tr.length - 1 && tr[i + 1].f <= f) i++;
  const cur = VISEMAS[tr[i].v], prev = i > 0 ? VISEMAS[tr[i - 1].v] : cur, w = clamp(f - tr[i].f + 0.5, 0, 1);
  return { ...cur, mouthOpen: lerp(prev.mouthOpen ?? 0, cur.mouthOpen ?? 0, w), mouthW: lerp(prev.mouthW ?? 1, cur.mouthW ?? 1, w) };
};
/** põe a boca da fala por cima da expressão: a forma vem do visema; os cantos guardam 60 % da emoção (fala sorrindo) */
export const comBoca = (r: Rosto, boca: Partial<Rosto>, peso = 1): Rosto => {
  if (peso <= 0) return r;
  const out: Rosto = { ...r, ...boca };
  out.mouthCorner = [r.mouthCorner[0] * 0.6, r.mouthCorner[1] * 0.6];
  out.mouthW = lerp(r.mouthW, (boca.mouthW ?? 1) * (0.7 + 0.3 * r.mouthW), peso);
  out.mouthOpen = lerp(r.mouthOpen, boca.mouthOpen ?? 0, peso);
  if (boca.mouthShape === "line" && (r.mouthShape === "smile" || r.mouthShape === "smirk")) out.mouthShape = r.mouthShape;
  return out;
};
/** fala completa no quadro f: rosto da emoção + boca da trilha */
export const rostoFalando = (emocao: Rosto, tr: Trilha, f: number) => comBoca(emocao, bocaNoQuadro(tr, f));

// ---- gestos -----------------------------------------------------------------------------------------------------------
export type Gesto = { prep: number; golpe: number; segura: number; volta: number; palavra: string; tipo: "bater" | "apontar" | "abrir" | "contar" | "cabeca" };
const FORTES = /^(nunca|sempre|todo|toda|todos|nada|ninguém|ninguem|muito|muita|demais|maior|menor|mil|milhão|milhões|bilhão|nunca|jamais|impossível|impossivel|perigo|morre|morreu|explodiu|rápido|rapido|enorme|gigante|minúsculo|minusculo|super|mas|só|so)$/i;
/** gestos automáticos: golpe 2 q antes da tônica da palavra forte (número, palavra enfática, palavra longa depois de pausa),
 *  no máximo 1 gesto grande a cada ~2,5 s; preparação 8 q, golpe 4 q, segura enquanto a palavra dura, volta 12 q. */
export const gestosDaFala = (palavras: Palavra[], fps = FPS, espaco = 75): Gesto[] => {
  const out: Gesto[] = []; let ult = -999;
  palavras.forEach((p, i) => {
    const txt = p.text.replace(/[^\p{L}\p{N}]/gu, ""), num = /\d/.test(txt), caps = txt.length > 2 && txt === txt.toUpperCase() && /\p{L}/u.test(txt);
    const pausaAntes = i > 0 && p.start - palavras[i - 1].end > 0.25;
    if (!(num || caps || FORTES.test(txt) || (pausaAntes && txt.length >= 7))) return;
    const ini = Math.round(p.start * fps), fim = Math.round(p.end * fps), golpe = ini + Math.round((fim - ini) * 0.3) - 2;
    if (golpe - ult < espaco) return;
    const tipo: Gesto["tipo"] = num ? "contar" : /^(mas|só|so)$/i.test(txt) ? "cabeca" : caps ? "bater" : hash(i) < 0.5 ? "abrir" : "apontar";
    out.push({ prep: golpe - 8, golpe, segura: Math.max(golpe + 4, fim), volta: Math.max(golpe + 4, fim) + 12, palavra: p.text, tipo });
    ult = golpe;
  });
  for (let i = 0; i < out.length - 1; i++) if (out[i + 1].prep - out[i].volta < 12) out[i].volta = out[i + 1].prep; // emenda gestos próximos
  return out;
};
/** peso do gesto no quadro (0 descanso .. 1 golpe, com overshoot) e qual gesto */
export const gestoNoQuadro = (gs: Gesto[], f: number) => {
  for (const g of gs) {
    if (f < g.prep || f > g.volta + 2) continue;
    const w = f < g.golpe ? janela(f, g.prep, g.golpe, E.inQuad) * 0.85 : f < g.segura ? lerp(0.85, 1, E.outBack(clamp((f - g.golpe) / 4, 0, 1))) : 1 - janela(f, g.segura, g.volta, E.inOut);
    return { gesto: g, w: clamp(w, 0, 1.1) };
  }
  return null;
};

// ---- quem fala e quem escuta -----------------------------------------------------------------------------------------
export const falandoEm = (palavras: Palavra[], f: number, fps = FPS) => palavras.some((p) => f >= p.start * fps - 2 && f <= p.end * fps + 2);
/** aceno de quem escuta: depois de ≥ 30 q de fala vem uma pausa ≥ 12 q -> 5 q depois, a cabeça desce 5° em 4 q e sobe em 5 q
 *  (2 vezes). Em pergunta ("?") as sobrancelhas sobem em vez do aceno. Devolve { pitch, sobrancelha }. */
export const ouvinte = (palavras: Palavra[], f: number, fps = FPS) => {
  let falaIni = -1;
  for (let i = 0; i < palavras.length; i++) {
    const p = palavras[i], fim = Math.round(p.end * fps), prox = palavras[i + 1];
    if (falaIni < 0) falaIni = Math.round(p.start * fps);
    const gap = prox ? Math.round(prox.start * fps) - fim : 999;
    if (gap >= 12) {
      if (fim - falaIni >= 30) {
        const a = fim + 5, d = f - a;
        if (/\?$/.test(p.text.trim())) { if (d >= 0 && d < 20) return { pitch: 0, sobrancelha: d < 3 ? d / 3 : d < 12 ? 1 : 1 - (d - 12) / 8 }; }
        else if (d >= 0 && d < 18) { const c = d % 9; return { pitch: -(c < 4 ? (c / 4) * 5 : (1 - (c - 4) / 5) * 5) * (d < 9 ? 1 : 0.6), sobrancelha: 0 }; }
      }
      falaIni = -1;
    }
  }
  return { pitch: 0, sobrancelha: 0 };
};
/** flash de sobrancelha (ênfase): sobe 3 q, segura 6, desce 5 */
export const flashSobrancelha = (f: number, f0: number) => { const d = f - f0; return d < 0 || d > 14 ? 0 : d < 3 ? d / 3 : d < 9 ? 1 : 1 - (d - 9) / 5; };
export const comSobrancelha = (r: Rosto, k: number): Rosto => (k <= 0 ? r : { ...r, browIn: [r.browIn[0] + 0.6 * k, r.browIn[1] + 0.6 * k], browOut: [r.browOut[0] + 0.5 * k, r.browOut[1] + 0.5 * k] });
void NEUTRO;
