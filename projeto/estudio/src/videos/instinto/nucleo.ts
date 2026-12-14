// Ferramentas do vídeo "Instinto Superior": boneco 2D e 2.5D no mesmo mundo 3D, chinelo em 3D, textos, placar e legenda.
// Tempo sempre em SEGUNDOS do vídeo (T). q = T * 30 para as ações.
import * as THREE from "three";
import type { Cam, Quadro3 } from "../../mundos/caique/Fundo";
import type { EstadoCaique } from "../../mundos/caique/mundo";
import { METRO } from "../../bonecos/acoesPlus";
import { comVida } from "../../bonecos/coordenacao";
import { resolveRosto, type Rosto } from "../../bonecos/rosto";
import { rostos as rostos0, sino } from "../../bonecos/luta25";
import { curva } from "../../bonecos/luta60";
import type { Pose } from "../../bonecos/movimento";
import { hash, piscar } from "../../bonecos/movimento";
import { clamp, lerp } from "../../bonecos/papel";
import { Corpo25, Extra25, Look25, M, Pose25, Tela, boneco25, esqueleto, naTela, sombra25 } from "../../bonecos/papel25";
import { PaperLook, paperHuman, usarAnatomia } from "../microondas/paper";
import { Pen } from "../pisa/toon";
import PALAVRAS from "./words.json";

export type G = CanvasRenderingContext2D; export type P2 = [number, number]; export type V3 = [number, number, number];
export const W = 1920, H = 1080, TAU = Math.PI * 2, FPS = 60, TOTAL = 173.74, QUADROS = Math.round(TOTAL * FPS);
/** 16:9: a câmera de cada cena chega mais perto por este fator (a tela larga mostra o que há dos lados) */
export const ZOOM = 0.7, fovLargo = (f: number, z = ZOOM) => (Math.atan(Math.tan((f * Math.PI) / 360) * z) * 360) / Math.PI;
/** cenas "por dentro" são desenhadas numa folha de 1080 x 1920; a parte útil (480 a 1330) cai no meio da tela larga. Dos lados: x de LX0 a LX1 */
export const LX0 = -420, LX1 = 1500, LY0 = 430, LY1 = 1510;
export { clamp, lerp, sino, curva, hash, METRO };
export const u01 = (a: number, b: number, x: number) => clamp((x - a) / (b - a || 1), 0, 1);
export const sm = (a: number, b: number, x: number) => sino(u01(a, b, x));
/** entra passando um pouco do ponto */
export const pulo = (x: number) => { const u = clamp(x, 0, 1); return u >= 1 ? 1 : 1 - Math.exp(-6 * u) * Math.cos(u * 9); };
export const v3 = (a: V3) => new THREE.Vector3(...a);
export const misV = (a: V3, b: V3, u: number): V3 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
/** câmera por pontos: [t, pos, look, fov] (passa sem parar) */
export const trilho = (pts: [number, V3, V3, number?][]) => (t: number): Cam => {
  const c = (f: (p: (typeof pts)[0]) => number) => curva(t, pts.map((p) => [p[0], f(p)] as [number, number])), vida = (s: number, a: number) => a * Math.sin(t * s);
  return { pos: [c((p) => p[1][0]) + vida(0.7, 0.012), c((p) => p[1][1]) + vida(0.9, 0.01), c((p) => p[1][2])], look: [c((p) => p[2][0]), c((p) => p[2][1]), c((p) => p[2][2])], fov: fovLargo(c((p) => p[3] ?? 40)) };
};
export const treme = (c: Cam, t: number, batidas: [number, number][]): Cam => { let x = 0, y = 0, r = 0; for (const [b, f] of batidas) { const d = t - b; if (d < 0 || d > 0.7) continue; const e = f * Math.exp(-d * 8); x += Math.sin(d * 71) * e; y += Math.cos(d * 83) * e; r += Math.sin(d * 57) * e * 0.35; } return { ...c, pos: [c.pos[0] + x, c.pos[1] + y, c.pos[2]], look: [c.look[0] + x * 1.6, c.look[1] + y * 1.4, c.look[2]], roll: (c.roll ?? 0) + r }; };
export const telaDe = (c: Cam, w = W, h = H): Tela => { const cam = new THREE.PerspectiveCamera(c.fov, w / h, 0.03, 3000); cam.position.set(...c.pos); cam.lookAt(...c.look); cam.rotateZ(c.roll ?? 0); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); cam.matrixWorldInverse.copy(cam.matrixWorld).invert(); return { cam, W: w, H: h }; };

export type Cena = { n: string; de: number; ate: number; cam?: (t: number) => Cam; est?: (t: number) => EstadoCaique; luzes?: (t: number) => Quadro3["luzes"]; desfoque?: number; foco?: (t: number) => V3; pinta: (g: G, t: number, tela: Tela) => void };

// ---- camada com a cor do ambiente ---------------------------------------------------------------------------------------
let cam1: HTMLCanvasElement | null = null;
export const camada = (g: G, cor: string | undefined, pinta: (q: G) => void, depois?: (c: HTMLCanvasElement, q: G) => void) => {
  if (!cor && !depois) { pinta(g); return; } const c = cam1 ?? (cam1 = document.createElement("canvas")); c.width = W; c.height = H; const q = c.getContext("2d")!; q.setTransform(g.getTransform()); pinta(q); q.resetTransform();
  if (cor) { q.save(); q.globalCompositeOperation = "source-atop"; q.globalCompositeOperation = "multiply"; const d = document.createElement("canvas"); d.width = W; d.height = H; const e = d.getContext("2d")!; e.drawImage(c, 0, 0); e.globalCompositeOperation = "source-in"; e.fillStyle = cor; e.fillRect(0, 0, W, H); q.drawImage(d, 0, 0); q.restore(); }
  if (depois) depois(c, q); else { g.save(); g.resetTransform(); g.drawImage(c, 0, 0); g.restore(); }
};
export const NOITE_COR = "#7f8fd0", MANHA_COR = "#ffdcb4";
const semGrito = (r: Rosto): Rosto => ({ ...r, fx: { ...r.fx, exclaim: 0 } });
export const rostos: typeof rostos0 = (...a) => { const f = rostos0(...a); return (q) => semGrito(f(q)); };
export const face = (n: Parameters<typeof resolveRosto>[0], k = 1) => semGrito(resolveRosto(n, k));

// ---- boneco 2D num lugar do mundo -------------------------------------------------------------------------------------------
/** desenha no papel: pé em (x, chao), k = px por unidade */
export const bon2 = (g: G, L: PaperLook, p: Pose, x: number, chao: number, k: number, sombra = true) => {
  usarAnatomia(true); g.save(); g.translate(x, chao); if (sombra) { g.fillStyle = "rgba(20,16,50,0.28)"; g.beginPath(); g.ellipse(0, 2, 130 * k, 17 * k, 0, 0, 7); g.fill(); } g.scale(k, k); g.translate(-300, -975); paperHuman(new Pen(g), (L as Look25).corda && !(L as { faixaCintura?: string }).faixaCintura ? { ...L, faixaCintura: (L as Look25).corda } as PaperLook : L, p); g.restore();
};
export type Op2 = { seed?: number; escala?: number; amb?: string; sombra?: boolean; vida?: number; vira?: 1 | -1 };
export const p2d = (g: G, tela: Tela, L: PaperLook, pose: Pose, pos: V3, t: number, o: Op2 = {}) => {
  const a = naTela(tela, v3(pos)), k = ((a.k / M) / METRO) * (o.escala ?? 1), p = o.vida === 0 ? pose : comVida(pose, t * 30, o.seed ?? 1, o.vida ?? 1); if (p.blink === undefined) (p as Pose).blink = piscar(t * 30, (o.seed ?? 1) * 5);
  camada(g, o.amb, (q) => bon2(q, L, p, a.x, a.y, k, o.sombra !== false)); return { ...a, k };
};
// ---- boneco 2.5D num lugar do mundo -----------------------------------------------------------------------------------------
/** o rosto da biblioteca (expressões) só entra no 2.5D quando o boneco tem `estilo` */
/** de perfil, o suor, a veia e a sombra de mangá caem em cima do olho: no 2.5D ficam de fora */
export const semSuor = (r?: Rosto): Rosto | undefined => (r ? { ...r, fx: { ...r.fx, sweat: 0, gota: 0, vein: 0, gloom: 0, exclaim: 0, question: 0 } } as Rosto : r);
export const comRosto = (L: Look25): Look25 => (L.estilo ? L : { ...L, estilo: {} });
export const p25 = (g: G, tela: Tela, L: Look25, P: Pose25, onde: V3, ex: Extra25 & { amb?: string; chao?: number; semSombra?: boolean } = {}): Corpo25 => {
  const C = esqueleto(P, onde, L.anat); camada(g, ex.amb, (q) => { if (!ex.semSombra) sombra25(q, C, tela, ex.chao ?? onde[1]); boneco25(q, comRosto(L), P, C, tela, { ...ex, face: semSuor(ex.face) }); }); return C;
};
/** o chinelo em 3D: sola com espessura e as tiras. pos = centro; giro em radianos */
export const chinelo = (g: G, tela: Tela, pos: V3, rot: V3, o: { cor?: string; tira?: string; s?: number; alfa?: number } = {}) => {
  const e = new THREE.Euler(rot[0], rot[1], rot[2]), s = o.s ?? 1, c = v3(pos), P = (x: number, y: number, z: number) => { const a = naTela(tela, new THREE.Vector3(x * s, y * s, z * s).applyEuler(e).add(c)); return [a.x, a.y] as P2; };
  const N = 34, forma = Array.from({ length: N }, (_, i) => { const a = (i / N) * TAU, z = Math.cos(a), w = 0.046 + 0.012 * z - 0.011 * Math.exp(-((z + 0.25) ** 2) / 0.08); return [Math.sin(a) * w, z * 0.135] as P2; }), topo = forma.map(([x, z]) => P(x, 0.011, z)), base = forma.map(([x, z]) => P(x, -0.011, z));
  const cam = tela.cam.position, n = new THREE.Vector3(0, 1, 0).applyEuler(e), cima = n.dot(cam.clone().sub(c)) > 0, L = naTela(tela, c).k / M * 0.005 * s, fecha = (p: P2[]) => { g.beginPath(); p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); };
  const cor = o.cor ?? "#2f7fd6"; g.save(); g.globalAlpha *= o.alfa ?? 1; g.lineJoin = g.lineCap = "round"; g.strokeStyle = "#14142a"; g.lineWidth = Math.max(2, L * 1.6);
  const [longe, perto] = cima ? [base, topo] : [topo, base]; g.fillStyle = "#f4f1ea"; for (let i = 0; i < N; i++) { const j = (i + 1) % N; g.beginPath(); g.moveTo(...longe[i]); g.lineTo(...longe[j]); g.lineTo(...perto[j]); g.lineTo(...perto[i]); g.closePath(); g.fill(); g.stroke(); }
  fecha(longe); g.fill(); g.stroke(); for (let i = 0; i < N; i++) { const j = (i + 1) % N; g.beginPath(); g.moveTo(...longe[i]); g.lineTo(...longe[j]); g.lineTo(...perto[j]); g.lineTo(...perto[i]); g.closePath(); g.fill(); }
  g.fillStyle = cima ? cor : "#1d5fa8"; fecha(perto); g.fill(); g.stroke();
  const tira = () => { for (const lado of [-1, 1]) { const pts = Array.from({ length: 9 }, (_, i) => { const u = i / 8; return P(lado * 0.044 * u, 0.012 + 0.04 * Math.sin(Math.PI * u), 0.085 - u * 0.1); }); g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.strokeStyle = "#14142a"; g.lineWidth = L * 5; g.stroke(); g.strokeStyle = o.tira ?? "#ffffff"; g.lineWidth = L * 3.2; g.stroke(); } };
  if (cima) tira(); else { g.strokeStyle = "rgba(255,255,255,0.35)"; g.lineWidth = L; for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(...P(-0.035, -0.0115, i * 0.03)); g.lineTo(...P(0.035, -0.0115, i * 0.03)); g.stroke(); } }
  g.restore();
};
// ---- desenho e texto ------------------------------------------------------------------------------------------------------------
export const texto = (g: G, s: string, x: number, y: number, t = 60, c = "#ffd400", o: { alfa?: number; esc?: number; rot?: number; ali?: CanvasTextAlign } = {}) => { if ((o.alfa ?? 1) <= 0) return; g.save(); g.globalAlpha *= o.alfa ?? 1; g.translate(x, y); g.rotate(o.rot ?? 0); g.scale(o.esc ?? 1, o.esc ?? 1); g.font = `${t}px Impact, sans-serif`; g.textAlign = o.ali ?? "center"; g.lineJoin = "round"; g.lineWidth = t / 4.6; g.strokeStyle = "#14142a"; g.strokeText(s, 0, 0); g.fillStyle = c; g.fillText(s, 0, 0); g.restore(); };
export const trilha = (g: G, p: P2[], w: number, c: string) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = "round"; g.beginPath(); p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); };
export const luz = (g: G, x: number, y: number, r: number, c: string, a = 1) => { if (a <= 0 || r <= 0) return; const q = g.createRadialGradient(x, y, 0, x, y, r); const m = c[0] === "#" ? [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)) : c.match(/[\d.]+/g)!.map(Number), a0 = c[0] === "#" ? 0.75 : m[3] ?? 1; for (let i = 0; i <= 6; i++) q.addColorStop(i / 6, `rgba(${m[0]},${m[1]},${m[2]},${a0 * (1 - i / 6) ** 1.8})`); g.save(); g.globalAlpha = a; g.globalCompositeOperation = "lighter"; g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); g.restore(); };
/** sem y0/y1, enche a tela inteira, mesmo dentro de um quadro deslocado */
export const degrade = (g: G, cores: string[], y0?: number, y1?: number) => { if (y0 === undefined || y1 === undefined) { g.save(); g.resetTransform(); const c = g.canvas.width < 1000 ? g.canvas : { width: W, height: H }; const q = g.createLinearGradient(0, 0, 0, c.height); cores.forEach((x, i) => q.addColorStop(i / (cores.length - 1), x)); g.fillStyle = q; g.fillRect(0, 0, c.width, c.height); g.restore(); return; } const r = g.createLinearGradient(0, y0, 0, y1); cores.forEach((c, i) => r.addColorStop(i / (cores.length - 1), c)); g.fillStyle = r; g.fillRect(-1200, y0, 3600, y1 - y0); };
export const bola = (g: G, x: number, y: number, r: number, c: string, b?: string, lw = 5) => { g.beginPath(); g.arc(x, y, Math.max(0, r), 0, 7); g.fillStyle = c; g.fill(); if (b) { g.strokeStyle = b; g.lineWidth = lw; g.stroke(); } };
export const faixa = (g: G, s: string, x: number, y: number, t: number, cor: string, e: number) => { if (e <= 0) return; g.save(); g.translate(x, y); g.scale(pulo(e), pulo(e)); g.font = `${t}px Impact, sans-serif`; const w = g.measureText(s).width + t * 0.9, h = t * 1.45; g.fillStyle = cor; g.strokeStyle = "#14142a"; g.lineWidth = 7; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 16); g.fill(); g.stroke(); g.fillStyle = "#14142a"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, 0, t * 0.04); g.restore(); };
export const cartaz = (g: G, x: number, y: number, w: number, h: number, e: number, pinta: () => void, cor = "#fbf3e0") => { if (e <= 0) return; g.save(); g.translate(x + w / 2, y + h / 2); const s = pulo(e); g.scale(s, s); g.translate(-w / 2, -h / 2); g.shadowColor = "rgba(0,0,0,0.35)"; g.shadowBlur = 26; g.shadowOffsetY = 12; g.fillStyle = cor; g.beginPath(); g.roundRect(0, 0, w, h, 30); g.fill(); g.shadowColor = "transparent"; g.strokeStyle = "#14142a"; g.lineWidth = 9; g.stroke(); g.save(); g.clip(); pinta(); g.restore(); g.restore(); };
/** placar mãe x Caíque */
export const placar = (g: G, t: number, mae: number, filho: number, o: { y?: number; antes?: [number, number]; troca?: number } = {}) => { if (t <= 0) return; const y = o.y ?? 150, e = pulo(t / 0.4), tr = o.troca ?? 0.45, [a, b] = t < tr && o.antes ? o.antes : [mae, filho], bt = 1 + 0.3 * Math.exp(-Math.max(0, t - tr) * 9) * (t >= tr ? 1 : 0), mudaM = o.antes && o.antes[0] !== mae, mudaF = o.antes && o.antes[1] !== filho;
  g.save(); g.translate(W / 2, y); g.scale(e, e); g.fillStyle = "#1c2452"; g.strokeStyle = "#ffffff"; g.lineWidth = 8; g.beginPath(); g.roundRect(-330, -85, 660, 170, 28); g.fill(); g.stroke(); texto(g, "MÃE", -190, -32, 42, "#ffffff"); texto(g, "CAÍQUE", 190, -32, 42, "#ffffff"); texto(g, String(a), -190, 60, 88, "#ff8fc2", { esc: mudaM ? bt : 1 }); texto(g, String(b), 190, 60, 88, "#7ff0dc", { esc: mudaF ? bt : 1 }); texto(g, "x", 0, 48, 64, "#ffd400"); g.restore(); };
/** bonequinho do canto: cada treino acende uma parte */
export const PARTES = ["pernas", "ouvido", "olhos", "nervos", "músculos", "peito"] as const;
export const bonequinho = (g: G, t: number, acesas: number, novo: number, x = 1810, y = 120) => { const e = pulo(t / 0.4); if (t <= 0) return; g.save(); g.translate(x, y); g.scale(e * 0.8, e * 0.8); g.fillStyle = "rgba(20,24,58,0.82)"; g.strokeStyle = "#ffffff"; g.lineWidth = 5; g.beginPath(); g.roundRect(-66, -88, 132, 250, 26); g.fill(); g.stroke();
  const ap = "#5d6a9c", on = "#ffd75a", k = (i: number) => (i < acesas ? on : ap), br = (i: number) => (i === acesas - 1 ? 14 + 26 * Math.exp(-novo * 2) : 6); const pt = (i: number, f: () => void) => { g.save(); if (i < acesas) { g.shadowColor = "#ffce3c"; g.shadowBlur = br(i); } f(); g.restore(); };
  pt(0, () => { trilha(g, [[-13, 72], [-20, 138]], 17, k(0)); trilha(g, [[13, 72], [20, 138]], 17, k(0)); }); pt(4, () => { trilha(g, [[-32, 4], [-42, 60]], 14, k(4)); trilha(g, [[32, 4], [42, 60]], 14, k(4)); }); g.fillStyle = ap; g.beginPath(); g.roundRect(-27, -10, 54, 82, 18); g.fill(); pt(3, () => trilha(g, [[0, -8], [0, 64]], 6, k(3))); pt(5, () => bola(g, 0, 20, 15, k(5))); bola(g, 0, -44, 30, ap); pt(1, () => { bola(g, -30, -42, 8, k(1)); bola(g, 30, -42, 8, k(1)); }); pt(2, () => { bola(g, -11, -46, 7, k(2)); bola(g, 11, -46, 7, k(2)); }); g.restore(); };
export const titulo = (g: G, t: number, dur: number, n: string, s: string) => { if (t < 0 || t > dur) return; const e = pulo(t / 0.4), a = 1 - sm(dur - 0.25, dur, t); g.save(); g.globalAlpha = a; g.translate(W / 2, 150); g.scale(e, e); g.rotate(-0.025); g.font = "78px Impact, sans-serif"; const w = Math.max(g.measureText(s).width, 320) + 90; g.fillStyle = "#e2453c"; g.strokeStyle = "#14142a"; g.lineWidth = 8; g.beginPath(); g.roundRect(-w / 2, -56, w, 112, 18); g.fill(); g.stroke(); texto(g, s, 0, 29, 78, "#ffffff"); texto(g, n, 0, -62, 46, "#ffd400"); g.restore(); };

// ---- legenda --------------------------------------------------------------------------------------------------------------------
type Pal = { text: string; start: number; end: number; quem: string };
const GRUPOS = (() => { const r: { a: number; b: number; p: Pal[] }[] = []; let p: Pal[] = []; const fecha = () => { if (p.length) r.push({ a: p[0].start, b: p[p.length - 1].end, p }); p = []; }; for (const w of PALAVRAS as Pal[]) { if (p.length && (p[0].quem !== w.quem || w.start - p[p.length - 1].end > 0.6 || (p.map((x) => x.text).join(" ") + " " + w.text).length > 34)) fecha(); p.push(w); if (/[.!?:,]$/.test(w.text)) fecha(); } fecha(); r.forEach((x, i) => { const n = r[i + 1]; x.b = n ? Math.min(n.a, x.b + 0.45) : x.b + 0.6; }); return r; })();
const FORTE = /chinelo|Goku|pensar|Mushin|corpo|cabeça|ginga|tendão|mola|pé só|ouvido|caindo|olhar|peito|ombro|repetir|nervo|capa|freio|meditação|coração|Deus|silêncio|espada|perdeu|gruda|dia|quatro|mil|mentira|vício|escolheu|finta|par|querer|escolher|treinou/i;
export const legenda = (g: G, T: number, y = 1000) => { const x = GRUPOS.find((r) => T >= r.a - 0.03 && T < r.b); if (!x) return; const e = 0.82 + 0.18 * pulo((T - x.a + 0.03) / 0.22), limpa = (s: string) => s.replace(/[.,:]$/, "").replace(/^\.+|\.{3}$/g, ""); g.save(); g.translate(W / 2, y); g.scale(e, e); g.font = "700 64px 'Arial Black', Impact, sans-serif"; const pal = x.p.map((w) => limpa(w.text)), esp = 22, ws = pal.map((s) => g.measureText(s).width), tot = ws.reduce((a, b) => a + b, 0) + esp * (pal.length - 1), s = Math.min(1, 1600 / tot); g.scale(s, s); let px = -tot / 2; g.lineJoin = "round"; pal.forEach((p, i) => { const fala = T >= x.p[i].start - 0.04; g.textAlign = "left"; g.lineWidth = 20; g.strokeStyle = "#14142a"; g.strokeText(p, px, 0); g.fillStyle = x.p[i].quem === "dita" ? (fala ? "#ffb7e0" : "#e6c9da") : FORTE.test(p) ? "#ffd400" : "#ffffff"; g.fillText(p, px, 0); px += ws[i] + esp; }); g.restore(); };
export const assinatura = (g: G) => { g.save(); g.globalAlpha = 0.3; g.font = "32px Impact, sans-serif"; g.textAlign = "right"; g.fillStyle = "#ffffff"; g.strokeStyle = "rgba(0,0,0,0.5)"; g.lineWidth = 3; g.strokeText("@Rickidiculo", 1880, 1046); g.fillText("@Rickidiculo", 1880, 1046); g.restore(); };
