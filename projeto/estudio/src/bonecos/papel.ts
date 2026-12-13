// Material de PAPEL RECORTADO: a "peça" usada por todos os bonecos (paper.ts, rosto, cabelos, roupas).
// Cada peça tem uma sombrinha de papel sobre papel, um degradê na direção da luz, uma textura e um filete de luz na borda.
// O material muda a textura e a borda: papel (padrão), cartolina, feltro, papelão, colagem e giz de cera.
import { Pen, mul, mix } from "../videos/pisa/toon";

export type P2 = [number, number];
export const rad = (d: number) => (d * Math.PI) / 180;
export const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
/** ponto a uma distância d de a, no ângulo ang (0 = para baixo, como no rig) */
export const add = (a: P2, d: number, ang: number): P2 => [a[0] + Math.sin(ang) * d, a[1] + Math.cos(ang) * d];

export type Material = "papel" | "cartolina" | "feltro" | "papelao" | "colagem" | "giz" | "anime";
let MAT: Material = "papel";
/** troca o material das próximas peças; devolve o anterior (para restaurar) */
export const usarMaterial = (m: Material | undefined): Material => { const old = MAT; MAT = m ?? "papel"; return old; };
export const materialAtual = () => MAT;

// ---- texturas (padrões de canvas guardados por contexto) -----------------------------------------------------------
const PADROES = new WeakMap<CanvasRenderingContext2D, Record<string, CanvasPattern>>();
const padrao = (g: CanvasRenderingContext2D, nome: string, faz: (x: CanvasRenderingContext2D, c: HTMLCanvasElement) => void, tam: number) => {
  let m = PADROES.get(g); if (!m) { m = {}; PADROES.set(g, m); }
  if (!m[nome]) {
    const c = document.createElement("canvas"); c.width = c.height = tam;
    faz(c.getContext("2d")!, c); m[nome] = g.createPattern(c, "repeat")!;
  }
  return m[nome];
};
/** semente determinística (o Remotion renderiza fora de ordem: nada de Math.random) */
export const semente = (s: number) => () => { s = (s * 16807 + 11) % 2147483647; return (s % 100000) / 100000; };

/** trama fina de canvas (fios cruzados claros e escuros, bem fraca) */
export const weave = (g: CanvasRenderingContext2D) => padrao(g, "trama", (x) => {
  for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) {
    const thread = i % 3 === 0 || j % 3 === 0, cross = i % 3 === 0 && j % 3 === 0;
    const v = cross ? 0 : thread ? 255 : 0, a = cross ? 0.08 : thread ? 0.06 : 0.03;
    x.fillStyle = `rgba(${v},${v},${v},${a})`; x.fillRect(i, j, 1, 1);
  }
}, 6);
const fiapos = (g: CanvasRenderingContext2D) => padrao(g, "feltro", (x) => {
  const r = semente(7);
  for (let i = 0; i < 260; i++) { const v = r() > 0.5 ? 255 : 0; x.fillStyle = `rgba(${v},${v},${v},${0.05 + r() * 0.07})`; x.fillRect(r() * 24, r() * 24, 1 + r() * 2, 1); }
}, 24);
const ondas = (g: CanvasRenderingContext2D) => padrao(g, "papelao", (x) => {
  for (let i = 0; i < 12; i++) { x.fillStyle = `rgba(60,35,10,${0.05 + 0.05 * Math.sin((i / 12) * Math.PI * 2)})`; x.fillRect(i, 0, 1, 12); }
}, 12);
const reticula = (g: CanvasRenderingContext2D) => padrao(g, "colagem", (x) => {
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.fillStyle = "rgba(20,20,40,0.12)"; x.beginPath(); x.arc(i * 5 + 2.5 + (j % 2) * 2.5, j * 5 + 2.5, 1.1, 0, 7); x.fill(); }
}, 20);
const hachura = (g: CanvasRenderingContext2D) => padrao(g, "giz", (x) => {
  const r = semente(3);
  for (let i = -16; i < 32; i += 3) { x.strokeStyle = `rgba(255,255,255,${0.16 + r() * 0.12})`; x.lineWidth = 1 + r(); x.beginPath(); x.moveTo(i, 16); x.lineTo(i + 16, 0); x.stroke(); }
}, 16);

export const centre = (pts: P2[]) => {
  let cx = 0, cy = 0; for (const [x, y] of pts) { cx += x / pts.length; cy += y / pts.length; }
  let R = 1; for (const [x, y] of pts) R = Math.max(R, Math.hypot(x - cx, y - cy));
  return { cx, cy, R };
};
/** filete de luz na borda: claro do lado da luz, quase some do outro lado */
export const rim = (p: Pen, pts: P2[], col: string, light: number, w: number) => {
  const g = p.g, { cx, cy, R } = centre(pts), dx = Math.cos(light), dy = Math.sin(light);
  const [ax, ay] = p.P(cx + dx * R, cy + dy * R), [bx, by] = p.P(cx - dx * R, cy - dy * R);
  const gr = g.createLinearGradient(ax, ay, bx, by);
  gr.addColorStop(0, mix(col, "#fff4dc", 0.72)); gr.addColorStop(0.45, mix(col, "#ffffff", 0.28)); gr.addColorStop(1, mul(col, [0.62, 0.62, 0.74]));
  g.save(); p.path(pts, true); g.strokeStyle = gr; g.lineWidth = w; g.lineJoin = "round"; g.stroke(); g.restore();
};
/** cor da sombra da peça: azulada no geral (papel sob luz do céu); em tons claros e quentes (pele clara) puxa para o
 *  vermelho, senão a pele fica cinza */
export const ehQuente = (col: string) => {
  const r = parseInt(col.slice(1, 3), 16), g = parseInt(col.slice(3, 5), 16), b = parseInt(col.slice(5, 7), 16);
  return (r + g + b) / 765 > 0.84 && r - b > 15;
};
const QUENTES = new Set<string>();
/** cor de pele clara escurecida (membro de trás): continua quente, e a sombra dela também */
export const escureceQuente = (col: string) => { const c = mul(col, [0.86, 0.8, 0.79]); QUENTES.add(c); return c; };
export const sombraDe = (col: string, leve = false) => {
  if (QUENTES.has(col) || ehQuente(col)) return mul(col, leve ? [0.86, 0.8, 0.8] : [0.8, 0.68, 0.66]);
  return mul(col, leve ? [0.8, 0.8, 0.9] : [0.66, 0.68, 0.84]);
};
// ---- traço de anime (anatomia nova): contorno escuro da própria cor e sombra de corte seco --------------------------------
const somaCor = (c: string) => [1, 3, 5].reduce((q, n) => q + parseInt(c.slice(n, n + 2), 16), 0);
export const sombraAnime = (c: string) => mul(c, somaCor(c) > 500 && parseInt(c.slice(1, 3), 16) - parseInt(c.slice(5, 7), 16) > 40 && parseInt(c.slice(5, 7), 16) > 100 ? [0.83, 0.66, 0.63] : somaCor(c) > 600 ? [0.73, 0.74, 0.86] : [0.66, 0.57, 0.64]);
export const contorno = (c: string) => mul(mix(c, "#2a1424", 0.45), [0.52, 0.46, 0.52]);
/** grossura média da peça (2 x área / perímetro): a sombra seca acompanha o tamanho dela */
const grossura = (q: P2[]) => { let a = 0, c = 0; q.forEach((u, i) => { const v = q[(i + 1) % q.length]; a += u[0] * v[1] - v[0] * u[1]; c += Math.hypot(v[0] - u[0], v[1] - u[1]); }); return Math.abs(a) / (c || 1); };
const pecaAnime = (p: Pen, pts: P2[], col: string, light: number, o: PieceOpt) => {
  const g = p.g, w = o.rim ?? 4.5, d = Math.min(20, grossura(pts) * 0.34), dx = Math.cos(light) * d, dy = Math.sin(light) * d;
  g.save(); g.lineJoin = "round"; p.path(pts, true);
  if (o.shadow !== false) { g.save(); g.shadowColor = "rgba(14,10,30,0.34)"; g.shadowBlur = 10; g.shadowOffsetX = 2; g.shadowOffsetY = 6; g.fillStyle = col; g.fill(); g.restore(); }
  if (w > 0) { g.strokeStyle = contorno(col); g.lineWidth = Math.min(5.2, 1.8 + w * 0.75); g.stroke(); }
  g.fillStyle = sombraAnime(col); g.fill(); g.clip(); p.path(pts.map(([x, y]) => [x + dx, y + dy] as P2), true); g.fillStyle = col; g.fill();
  if (o.tex !== false) { p.path(pts, true); g.fillStyle = weave(g); g.fill(); }
  g.restore();
};
export type PieceOpt = { shadow?: boolean; rim?: number; flat?: number; tex?: boolean };
/** uma peça de papel: sombrinha embaixo + degradê + textura do material + borda */
export const piece = (p: Pen, pts: P2[], col0: string, light: number, o: PieceOpt = {}) => {
  const g = p.g, m = MAT;
  if (m === "anime") return pecaAnime(p, pts, col0, light, o);
  const col = m === "papelao" ? mix(col0, "#b98e5a", 0.3) : col0;
  if (o.shadow !== false) {
    g.save(); g.shadowColor = m === "feltro" ? "rgba(14,10,30,0.25)" : "rgba(14,10,30,0.34)"; g.shadowBlur = m === "feltro" ? 14 : 10; g.shadowOffsetX = 2; g.shadowOffsetY = 6;
    p.path(pts, true); g.fillStyle = col; g.fill(); g.restore();
  }
  if (m === "giz") { p.path(pts, true); g.fillStyle = col; g.fill(); }
  else p.gradFill(pts, col, sombraDe(col, m === "cartolina"), light, m === "cartolina" ? 0.6 : o.flat ?? 0.35);
  if (o.tex !== false) {
    const pat = m === "feltro" ? fiapos(g) : m === "papelao" ? ondas(g) : m === "colagem" ? reticula(g) : m === "giz" ? hachura(g) : m === "cartolina" ? null : weave(g);
    if (pat) p.clip(pts, () => { g.fillStyle = pat; g.fillRect(-1000, -1000, 3000, 3000); });
  }
  const w = o.rim ?? 4.5;
  if (w <= 0) return;
  if (m === "feltro") { // sem borda de luz: costura tracejada por dentro
    g.save(); g.setLineDash([5, 5]); p.path(pts, true); g.strokeStyle = mul(col, [0.6, 0.6, 0.7]); g.lineWidth = Math.max(1.5, w * 0.45); g.stroke(); g.restore();
  } else if (m === "cartolina") { g.save(); p.path(pts, true); g.strokeStyle = mix(col, "#ffffff", 0.55); g.lineWidth = w * 0.7; g.lineJoin = "round"; g.stroke(); g.restore(); }
  else if (m === "giz") { g.save(); p.path(pts, true); g.strokeStyle = mul(col, [0.55, 0.55, 0.62]); g.lineWidth = w * 0.8; g.setLineDash([9, 3, 2, 3]); g.stroke(); g.restore(); }
  else rim(p, pts, col, light, w);
};
export const line = (p: Pen, pts: P2[], w: number, col: string) => p.stroke(pts, w, col);
/** traço afinando nas pontas (sobrancelha, bigode): grosso no meio */
export const traco = (p: Pen, pts: P2[], w: number, col: string, pontas = 0.45) => {
  const n = pts.length; if (n < 2) return;
  for (let i = 0; i < n - 1; i++) {
    const u = (i + 0.5) / (n - 1), k = pontas + (1 - pontas) * Math.sin(u * Math.PI);
    p.stroke([pts[i], pts[i + 1]], w * k, col);
  }
};
