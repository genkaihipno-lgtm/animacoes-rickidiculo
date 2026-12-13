// LUTA FLUIDA (pedido do dono, 13/12: "capriche nos frames"). Vale para toda cena nova:
//  1) vídeo a 60 quadros por segundo. O tempo da cena continua em "q" (30 por segundo), só que com casas decimais: q = quadro / 2.
//  2) nada de pose a pose: as ações viram uma linha só (`emTempo`) e as molas de fluido.ts emendam uma na outra sem tranco.
//  3) membro rápido deixa rastro (`lutador`), para o olho ligar um quadro no outro.
//  4) a pausa do golpe nunca congela: o tempo fica lento (`tempoGolpe`), e o corpo e os efeitos continuam andando.
// Guia: projeto/pesquisas/Fluidez e quadros.md
import { PaperLook } from "../videos/microondas/paper";
import { Acao2, Chave2, Corpo, InfoDesenho, desenharAcao, quadroAcao } from "./acoesPlus";
import { Arma, InfoArma, OpArma, desenharArma } from "./armas";
import { sombraAltura } from "./efeitos2d";
import { mistura, telaLimpa } from "./efeitosScifi";
import { acaoViva, curvaColuna } from "./fluido";
import { GUARDA } from "./luta";
import { mola } from "./movimento";
import { clamp } from "./papel";

type G = CanvasRenderingContext2D; type P2 = [number, number];
export const FPS_FLUIDO = 60;
/** quadro do vídeo -> tempo da cena (q, 30 por segundo, com casas decimais) */
export const emQ = (quadro: number, fps = FPS_FLUIDO) => (quadro * 30) / fps;
const suave = (a: number, b: number, x: number) => { const t = clamp((x - a) / (b - a || 1), 0, 1); return t * t * t * (t * (6 * t - 15) + 10); };

/** várias ações numa linha só. [começo, ação, avanço em px do boneco]. Uma corta a outra no meio sem tranco: a mola emenda */
export type Marca = [number, Acao2, number?];
export const emTempo = (nome: string, marcas: Marca[], fim = 400): Acao2 => {
  const M = [...marcas].sort((a, b) => a[0] - b[0]), ch: Chave2[] = [], off: number[] = []; let x = 0, dx = 0;
  M.forEach(([t, a, av], i) => {
    const prox = M[i + 1]?.[0] ?? fim, dur = Math.min(a.loop ? prox - t : a.dur, prox - t); off.push(x);
    let run: Required<Corpo> = { x: 0, y: 0, rot: 0, sx: 1, sy: 1, alpha: 1, chao: 0 };
    for (const k of [...a.chaves].sort((p, q) => p.f - q.f)) { run = { ...run, ...(k.corpo ?? {}) }; if (k.f < prox - t - 0.5 && (!a.loop || k.f === 0)) ch.push({ ...k, f: k.f + t, corpo: { ...run, x: run.x + x } }); }
    if (!a.loop) x += quadroAcao({ ...a, eventos: [] }, dur).corpo.x; dx += av ?? 0;
  });
  return { nome, dur: fim, chaves: ch, eventos: [], extra: (q) => {
    let i = M.length - 1; while (i > 0 && q < M[i][0]) i--; const [t, a] = M[i], l = q - t, e = a.extra ? a.extra(a.loop ? ((l % a.dur) + a.dur) % a.dur : clamp(l, 0, a.dur), l) : {};
    const avanco = M.reduce((s, m) => s + (m[2] ?? 0) * suave(m[0], m[0] + 12, q), 0); return { ...e, corpo: { ...(e.corpo ?? {}), x: (e.corpo?.x ?? 0) + avanco } };
  } };
};

/** tempo da luta: em cada golpe ele quase para (nunca para de vez) e volta em curva. Os dois lutadores e os efeitos usam o MESMO tempo */
export const tempoGolpe = (q: number, golpes: { f: number; dur: number; vel?: number }[]) => {
  const tira = golpes.map((g) => ({ ...g, v: g.vel ?? 0.12 })), perda = (x: number, d: number) => (x <= 0 ? 0 : x >= d ? d / 2 : d * (x / d - (Math.sin((x / d) * Math.PI * 2) / (Math.PI * 2)) ) / 2);
  // velocidade = 1 - (1 - v) * sen²: sai do normal, quase para e volta, sem degrau
  return tira.reduce((s, g) => s - (1 - g.v) * perda(q - g.f, g.dur), q);
};

// posições já medidas: cada quadro só calcula um ponto novo do rastro
const medidas = new Map<string, unknown>();
const lembra = <T,>(k: string, faz: () => T): T => { if (medidas.has(k)) return medidas.get(k) as T; const v = faz(); if (medidas.size > 6000) medidas.clear(); medidas.set(k, v); return v; };
/** caminho de um ponto nos últimos `n` q (do mais antigo para o mais novo), amostrado a cada `passo` */
export const caminho = (id: string, q: number, n: number, ponto: (q: number) => P2, passo = 0.5): P2[] => {
  const out: P2[] = []; for (let i = Math.ceil((q - n) / passo); i * passo < q - 0.01; i++) if (i >= 0) out.push(lembra(`${id}|${i}|${passo}`, () => ponto(i * passo))); out.push(ponto(q)); return out;
};

export type OpLutador = {
  id: string; acao: Acao2; q: number; /** número, ou o x em cada q (veja `acertar`) */ x: number | ((q: number) => number); chao: number; k: number; d: 1 | -1; seed?: number; vida?: number; base?: Record<string, unknown>;
  arma?: Arma; opArma?: OpArma; /** 0 = sem rastro nos membros */ rastro?: number; corRastro?: string; semSombra?: boolean; /** desenha só numa camada (devolve `tela`) */ camada?: boolean;
};
export type InfoLutador = InfoDesenho & { lamina?: InfoArma; tela?: HTMLCanvasElement };

const px = (o: OpLutador, q: number) => (typeof o.x === "number" ? o.x : o.x(q));
const viva = (o: OpLutador, q: number) => {
  const t = Math.max(0, q), v = acaoViva(o.acao, t, { vida: o.vida ?? 1, seed: o.seed ?? 1, f: t }), c = v.acao.chaves[0];
  // o pulso da arma também vai de mola, atrasado em relação ao braço
  const ch: [number, number][] = []; for (let n = Math.max(0, Math.ceil(t) - 40); n <= t - 1; n++) ch.push([n + 1, quadroAcao(o.acao, n + 2).fx.punho ?? 0]);
  if (ch.length) c.fx = { ...(c.fx ?? {}), punho: mola(ch, t, { f: 5.5, z: 0.55, r: 0.4 }) }; c.fx = { ...c.fx, rastro: 0, linhas: 0, esticar: 0 };
  // olhando para a esquerda, a perna da frente é a outra: sem esta troca o chute sai para trás (acoesPlus não troca, para os vídeos antigos não mudarem)
  if (o.d < 0 && c.pose) { const p = c.pose as Record<string, unknown>; c.pose = { ...p, legL: p.legR, legR: p.legL } as typeof c.pose; }
  return v;
};
const medir = (g: G, look: PaperLook, o: OpLutador, q: number) => {
  const v = viva(o, q), h = telaLimpa(8, 8, "medida"), i = desenharAcao(h, look, { acao: v.acao, f: 0, x: px(o, q), chao: o.chao, k: o.k, d: o.d, sombra: false, semAura: true, semRaio: true, base: o.base });
  return dobra(i, v, o);
};
const desvioDe = (v: ReturnType<typeof acaoViva>, o: OpLutador, pe: number) => { const rot = Math.abs(v.acao.chaves[0].corpo?.rot ?? 0), f = clamp(1 - rot / 30, 0, 1); return (y: number) => curvaColuna((pe - y) / (975 * o.k), v.barriga, v.topo) * o.k * o.d * f; };
const dobra = (i: InfoDesenho, v: ReturnType<typeof acaoViva>, o: OpLutador): InfoDesenho => {
  const d = desvioDe(v, o, i.pes[1]), W = (p: P2): P2 => [p[0] + d(p[1]), p[1]], W2 = (a: [P2, P2]): [P2, P2] => [W(a[0]), W(a[1])];
  return { ...i, maos: W2(i.maos), palmas: W2(i.palmas), dedos: W2(i.dedos), cotovelos: W2(i.cotovelos), ombros: W2(i.ombros), pontasPe: W2(i.pontasPe), tornozelos: W2(i.tornozelos), cabeca: W(i.cabeca), centro: W(i.centro) };
};
/** ponto medido em outro momento (para prender efeito na mão, no pé ou na ponta da lâmina) */
export const pontoEm = (g: G, look: PaperLook, o: OpLutador, q: number, qual: "ponta" | "mao0" | "mao1" | "pe0" | "pe1" | "centro" | "cabeca"): P2 => {
  const i = lembra(`${o.id}|info|${q.toFixed(3)}`, () => medir(g, look, o, q));
  if (qual === "ponta" && o.arma) return desenharArma(g, o.arma, i, o.k, { ...o.opArma, soMedir: true }).ponta;
  return qual === "mao0" ? i.palmas[0] : qual === "mao1" ? i.palmas[1] : qual === "pe0" ? i.pontasPe[o.d < 0 ? 1 : 0] : qual === "pe1" ? i.pontasPe[o.d < 0 ? 0 : 1] : qual === "cabeca" ? i.cabeca : i.centro;
};
export type Acerto = { f: number; com: "mao0" | "mao1" | "pe0" | "pe1"; de?: "a" | "b"; /** não procura o ponto mais esticado */ fixo?: boolean; r?: number };
/** DISTÂNCIA CERTA: acha o quadro em que cada golpe está mais esticado e faz A andar até a mão ou o pé encostar mesmo no outro.
 *  Devolve o x de A em cada q e o ponto e o tempo reais de cada contato (para prender estrela, tremor e reação) */
export const acertar = (g: G, la: PaperLook, a: OpLutador, lb: PaperLook, b: OpLutador, golpes: Acerto[]): { x: (q: number) => number; hits: { f: number; p: P2 }[] } => lembra(`${a.id}|acertar`, () => {
  const A = { ...a, id: a.id + "~m" }, B = { ...b, id: b.id + "~m" }, x0 = a.x as number, ds: [number, number][] = [[0, 0]], hits: { f: number; p: P2 }[] = [];
  for (const h of golpes) { const [lq, Q, lv, V] = h.de === "b" ? ([lb, B, la, A] as const) : ([la, A, lb, B] as const); let f = h.f, m = -1e9;
    if (!h.fixo) for (let t = h.f - 2; t <= h.f + 4; t += 0.5) { const e = Q.d * (pontoEm(g, lq, Q, t, h.com)[0] - pontoEm(g, lq, Q, t, "centro")[0]); if (e > m) { m = e; f = t; } }
    const p = pontoEm(g, lq, Q, f, h.com), c = pontoEm(g, lv, V, f, "centro"), cab = pontoEm(g, lv, V, f, "cabeca"), r = (h.r ?? 55) * a.k, alvo = c[0] - Q.d * r, y = clamp(p[1], cab[1] + 20 * a.k, c[1] + 170 * a.k);
    if (h.de === "b") { ds.push([f, p[0] + Q.d * r - c[0]]); hits.push({ f, p: [p[0], y] }); } else { ds.push([f, alvo - p[0]]); hits.push({ f, p: [alvo, y] }); } }
  // ninguém atravessa ninguém: onde os corpos ficariam perto demais, A recua o que falta, com a borda suavizada
  const fim = Math.max(...golpes.map((h) => h.f)) + 40, falta: number[] = []; for (let t = 0; t <= fim; t++) falta.push(Math.max(0, 200 * a.k - a.d * (pontoEm(g, lb, B, t, "centro")[0] - pontoEm(g, la, A, t, "centro")[0] - curva(t, ds))));
  const larga = falta.map((_, i) => Math.max(...falta.slice(Math.max(0, i - 4), i + 5))), lisa = larga.map((_, i) => { let s = 0, w = 0; for (let j = -4; j <= 4; j++) { const v = larga[clamp(i + j, 0, larga.length - 1)], p = 5 - Math.abs(j); s += v * p; w += p; } return s / w; });
  const recuo = (q: number) => { const i = clamp(Math.floor(q), 0, lisa.length - 2), u = clamp(q - i, 0, 1); return lisa[i] + (lisa[i + 1] - lisa[i]) * u; };
  return { x: (q: number) => x0 + curva(q, ds) - a.d * recuo(q), hits };
});

/** desenha o lutador vivo: molas, coluna que curva, sombra, rastro nos membros rápidos e arma na mão */
export const lutador = (g: G, look: PaperLook, o: OpLutador): InfoLutador => {
  const v = viva(o, o.q), W = g.canvas.width, H = g.canvas.height, h = telaLimpa(W, H, "lutador"), M = g.getTransform(), esc = Math.hypot(M.a, M.b);
  h.setTransform(M); const i = desenharAcao(h, look, { acao: v.acao, f: 0, x: px(o, o.q), chao: o.chao, k: o.k, d: o.d, sombra: false, semAura: true, semRaio: true, base: { fase: o.q / 30, ...o.base } });
  const r: InfoLutador = dobra(i, v, o), d = desvioDe(v, o, i.pes[1]), inv = M.inverse(), y2 = (Y: number) => inv.b * (W / 2) + inv.d * Y + inv.f;
  const alvo = o.camada ? telaLimpa(W, H, "camada-" + o.id) : g;
  if (!o.camada && !o.semSombra) sombraAltura(g, Math.abs(v.acao.chaves[0].corpo?.rot ?? 0) > 50 ? i.centro[0] : i.pes[0], o.chao - 12 * o.k, 95 * o.k * (1 + Math.abs(Math.sin(((v.acao.chaves[0].corpo?.rot ?? 0) * Math.PI) / 180)) * 1.6), Math.max(0, (o.chao - i.pes[1])));
  // rastro: só aparece quando a mão ou o pé anda rápido
  if ((o.rastro ?? 1) > 0 && !o.camada) for (const [n, cor, larg] of [["mao0", look.skin, 58], ["mao1", look.skin, 58], ["pe0", look.shoes ?? "#333", 62], ["pe1", look.shoes ?? "#333", 62]] as ["mao0", string, number][]) {
    if (o.arma && n.startsWith("mao")) continue; const pts = caminho(`${o.id}|${n}`, o.q, 3, (q) => pontoEm(g, look, o, q, n)), L = pts.reduce((s, p, j) => (j ? s + Math.hypot(p[0] - pts[j - 1][0], p[1] - pts[j - 1][1]) : 0), 0), f = clamp((L / o.k - 130) / 260, 0, 1) * (o.rastro ?? 1); if (f <= 0 || pts.length < 4) continue;
    g.save(); for (const [w, c, a] of [[1, o.corRastro ?? mistura(cor, "#ffffff", 0.35), 0.5], [0.45, "#ffffff", 0.55]] as [number, string, number][]) { const A: P2[] = [], B: P2[] = []; pts.forEach((p, j) => { const a0 = pts[Math.max(0, j - 1)], b0 = pts[Math.min(pts.length - 1, j + 1)], l = Math.hypot(b0[0] - a0[0], b0[1] - a0[1]) || 1, e = (larg / 2) * o.k * w * Math.pow(j / (pts.length - 1), 0.7), nx = -(b0[1] - a0[1]) / l, ny = (b0[0] - a0[0]) / l; A.push([p[0] + nx * e, p[1] + ny * e]); B.push([p[0] - nx * e, p[1] - ny * e]); }); g.globalAlpha = a * f; g.fillStyle = c; g.beginPath(); [...A, ...B.reverse()].forEach((p, j) => (j ? g.lineTo(...p) : g.moveTo(...p))); g.closePath(); g.fill(); } g.restore();
  }
  alvo.save(); alvo.setTransform(1, 0, 0, 1, 0, 0); const c0 = M.transformPoint(new DOMPoint(i.centro[0], i.centro[1])), R = 900 * o.k * esc, x0 = Math.max(0, Math.floor(c0.x - R)), lw = Math.min(W, Math.ceil(c0.x + R)) - x0, ya = Math.max(0, Math.floor(c0.y - R)), yb = Math.min(H, Math.ceil(c0.y + R)), P = 3;
  if (lw > 0) { if (Math.abs(v.barriga) + Math.abs(v.topo) < 1) alvo.drawImage(h.canvas, 0, 0); else for (let y = ya; y < yb; y += P) alvo.drawImage(h.canvas, x0, y, lw, P, x0 + d(y2(y + P / 2)) * esc, y, lw, P); } alvo.restore();
  if (o.arma) { alvo.save(); alvo.setTransform(M); r.lamina = desenharArma(alvo, o.arma, r, o.k, { f: o.q, pele: look.skin, ...o.opArma }); alvo.restore(); }
  if (o.camada) r.tela = alvo.canvas; return r;
};
/** rumo suave entre valores no tempo (câmera, distância, brilho): passa por todos sem parar em nenhum */
export const curva = (q: number, pts: [number, number][]) => {
  if (q <= pts[0][0]) return pts[0][1]; const n = pts.length; if (q >= pts[n - 1][0]) return pts[n - 1][1]; let i = 1; while (pts[i][0] < q) i++;
  const inc = (j: number) => { if (j <= 0 || j >= n - 1) return 0; const a = (pts[j][1] - pts[j - 1][1]) / (pts[j][0] - pts[j - 1][0]), b = (pts[j + 1][1] - pts[j][1]) / (pts[j + 1][0] - pts[j][0]); return a * b <= 0 ? 0 : (2 * a * b) / (a + b); };
  const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], h = x1 - x0, u = (q - x0) / h; return (2 * u ** 3 - 3 * u * u + 1) * y0 + (u ** 3 - 2 * u * u + u) * h * inc(i - 1) + (-2 * u ** 3 + 3 * u * u) * y1 + (u ** 3 - u * u) * h * inc(i);
};
export { GUARDA };
