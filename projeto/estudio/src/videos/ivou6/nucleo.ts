// Ferramentas do Ivou parte 6 (9:16, 60 quadros): linha do tempo, câmera, boneco 2D/2.5D no mundo do Ivou, textos e legenda.
// Nasceu do nucleo.ts do Instinto Superior.
// Tempo sempre em SEGUNDOS do vídeo (T). q = T * 30 para as ações.
import * as THREE from "three";
import { METRO } from "../../bonecos/acoesPlus";
import { comVida } from "../../bonecos/coordenacao";
import { resolveRosto, type Rosto } from "../../bonecos/rosto";
import { giraCorpo, rostos as rostos0, sino } from "../../bonecos/luta25";
import { curva } from "../../bonecos/luta60";
import type { Pose } from "../../bonecos/movimento";
import { hash, piscar } from "../../bonecos/movimento";
import { clamp, lerp } from "../../bonecos/papel";
import { Corpo25, Extra25, Look25, M, Pose25, Tela, boneco25, esqueleto, naTela, sombra25 } from "../../bonecos/papel25";
import { PaperLook, paperHuman, usarAnatomia } from "../microondas/paper";
import { Pen } from "../pisa/toon";
import type { CastItem } from "../ivou5/scene";
import type { Estado } from "../../mundos/ivou/mundo";
import PALAVRAS0 from "./words.json";

export type G = CanvasRenderingContext2D; export type P2 = [number, number]; export type V3 = [number, number, number];
export const W = 1080, H = 1920, TAU = Math.PI * 2, FPS = 60, TOTAL = 160.5, QUADROS = Math.round(TOTAL * FPS);
export type Cam = { pos: V3; look: V3; fov: number; roll?: number };
export type Cena = { n: string; de: number; ate: number; cam?: (t: number) => Cam; est?: (t: number) => Estado; gente?: (t: number) => CastItem[]; desfoque?: number; foco?: (t: number) => V3; pinta?: (g: G, t: number, tela: Tela) => void; semLegenda?: boolean };
// ---- LINHA DO TEMPO: a narração (voz) ganha espaço para a ação. [a partir deste segundo da voz, quanto atrasa]
export const FOLGAS: [number, number][] = [[0, 0], [56.25, 7], [58.25, 8.2], [95.2, 14.2], [111.3, 18.5]];
/** segundo da voz -> segundo do vídeo */
export const V = (v: number) => v + FOLGAS.filter((f) => v >= f[0]).at(-1)![1];
/** 16:9: a câmera de cada cena chega mais perto por este fator (a tela larga mostra o que há dos lados) */
export const ZOOM = 1, fovLargo = (f: number, z = ZOOM) => (Math.atan(Math.tan((f * Math.PI) / 360) * z) * 360) / Math.PI;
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


// ---- camada com a cor do ambiente ---------------------------------------------------------------------------------------
let cam1: HTMLCanvasElement | null = null;
let cam2: HTMLCanvasElement | undefined;
export const camada = (g: G, cor: string | undefined, pinta: (q: G) => void, depois?: (c: HTMLCanvasElement, q: G) => void) => {
  if (!cor && !depois) { pinta(g); return; } const c = cam1 ?? (cam1 = Object.assign(document.createElement("canvas"), { width: W, height: H })); const q = c.getContext("2d")!; q.resetTransform(); q.globalAlpha = 1; q.globalCompositeOperation = "source-over"; q.clearRect(0, 0, W, H); q.setTransform(g.getTransform()); pinta(q); q.resetTransform();
  if (cor) { q.save(); q.globalCompositeOperation = "source-atop"; q.globalCompositeOperation = "multiply"; const d = cam2 ?? (cam2 = Object.assign(document.createElement("canvas"), { width: W, height: H })); const e = d.getContext("2d")!; e.globalCompositeOperation = "source-over"; e.clearRect(0, 0, W, H); e.drawImage(c, 0, 0); e.globalCompositeOperation = "source-in"; e.fillStyle = cor; e.fillRect(0, 0, W, H); q.drawImage(d, 0, 0); q.restore(); }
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
// ---- desenho e texto ------------------------------------------------------------------------------------------------------------
export const texto = (g: G, s: string, x: number, y: number, t = 60, c = "#ffd400", o: { alfa?: number; esc?: number; rot?: number; ali?: CanvasTextAlign } = {}) => { if ((o.alfa ?? 1) <= 0) return; g.save(); g.globalAlpha *= o.alfa ?? 1; g.translate(x, y); g.rotate(o.rot ?? 0); g.scale(o.esc ?? 1, o.esc ?? 1); g.font = `${t}px Impact, sans-serif`; g.textAlign = o.ali ?? "center"; g.lineJoin = "round"; g.lineWidth = t / 4.6; g.strokeStyle = "#14142a"; g.strokeText(s, 0, 0); g.fillStyle = c; g.fillText(s, 0, 0); g.restore(); };
export const trilha = (g: G, p: P2[], w: number, c: string) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = "round"; g.beginPath(); p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); };
export const luz = (g: G, x: number, y: number, r: number, c: string, a = 1) => { if (a <= 0 || r <= 0) return; const q = g.createRadialGradient(x, y, 0, x, y, r); const m = c[0] === "#" ? [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)) : c.match(/[\d.]+/g)!.map(Number), a0 = c[0] === "#" ? 0.75 : m[3] ?? 1; for (let i = 0; i <= 6; i++) q.addColorStop(i / 6, `rgba(${m[0]},${m[1]},${m[2]},${a0 * (1 - i / 6) ** 1.8})`); g.save(); g.globalAlpha = a; g.globalCompositeOperation = "lighter"; g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); g.restore(); };
/** sem y0/y1, enche a tela inteira, mesmo dentro de um quadro deslocado */
export const degrade = (g: G, cores: string[], y0?: number, y1?: number) => { if (y0 === undefined || y1 === undefined) { g.save(); g.resetTransform(); const c = g.canvas.width < 1000 ? g.canvas : { width: W, height: H }; const q = g.createLinearGradient(0, 0, 0, c.height); cores.forEach((x, i) => q.addColorStop(i / (cores.length - 1), x)); g.fillStyle = q; g.fillRect(0, 0, c.width, c.height); g.restore(); return; } const r = g.createLinearGradient(0, y0, 0, y1); cores.forEach((c, i) => r.addColorStop(i / (cores.length - 1), c)); g.fillStyle = r; g.fillRect(-1200, y0, 3600, y1 - y0); };
export const bola = (g: G, x: number, y: number, r: number, c: string, b?: string, lw = 5) => { g.beginPath(); g.arc(x, y, Math.max(0, r), 0, 7); g.fillStyle = c; g.fill(); if (b) { g.strokeStyle = b; g.lineWidth = lw; g.stroke(); } };
export const faixa = (g: G, s: string, x: number, y: number, t: number, cor: string, e: number) => { if (e <= 0) return; g.save(); g.translate(x, y); g.scale(pulo(e), pulo(e)); g.font = `${t}px Impact, sans-serif`; const w = g.measureText(s).width + t * 0.9, h = t * 1.45; g.fillStyle = cor; g.strokeStyle = "#14142a"; g.lineWidth = 7; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 16); g.fill(); g.stroke(); g.fillStyle = "#14142a"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(s, 0, t * 0.04); g.restore(); };
export const cartaz = (g: G, x: number, y: number, w: number, h: number, e: number, pinta: () => void, cor = "#fbf3e0") => { if (e <= 0) return; g.save(); g.translate(x + w / 2, y + h / 2); const s = pulo(e); g.scale(s, s); g.translate(-w / 2, -h / 2); g.shadowColor = "rgba(0,0,0,0.35)"; g.shadowBlur = 26; g.shadowOffsetY = 12; g.fillStyle = cor; g.beginPath(); g.roundRect(0, 0, w, h, 30); g.fill(); g.shadowColor = "transparent"; g.strokeStyle = "#14142a"; g.lineWidth = 9; g.stroke(); g.save(); g.clip(); pinta(); g.restore(); g.restore(); };

// ---- legenda --------------------------------------------------------------------------------------------------------------------
type Pal = { text: string; start: number; end: number };
export const PALAVRAS: Pal[] = (PALAVRAS0 as Pal[]).map((w) => ({ text: w.text, start: V(w.start), end: V(w.start) + w.end - w.start }));
const GRUPOS = (() => { const r: { a: number; b: number; p: Pal[] }[] = []; let p: Pal[] = []; const fecha = () => { if (p.length) r.push({ a: p[0].start, b: p[p.length - 1].end, p }); p = []; }; for (const w of PALAVRAS) { if (p.length && (w.start - p[p.length - 1].end > 0.6 || (p.map((x) => x.text).join(" ") + " " + w.text).length > 22)) fecha(); p.push(w); if (/[.!?:,]$/.test(w.text)) fecha(); } fecha(); r.forEach((x, i) => { const n = r[i + 1]; x.b = n ? Math.min(n.a, x.b + 0.45) : x.b + 0.6; }); return r; })();
const FORTE = /Ivou|mentira|tapa|Nara|segredo|cofre|senha|vazar|vazaram|lagartixa|pelinhos|vidro|tênis|poeira|passado|luz|ontem|robozinho|espião|presente|chave|capa|cego|desculpa|rosto|família|velho|cinco|Cinquenta|Morty|Loucura/i;
/** legenda entre 55% e 60% da altura (os 30% de baixo ficam atrás do texto do TikTok) */
export const legenda = (g: G, T: number, y = 1130) => { const x = GRUPOS.find((r) => T >= r.a - 0.03 && T < r.b); if (!x) return; const e = 0.82 + 0.18 * pulo((T - x.a + 0.03) / 0.22), limpa = (s: string) => s.replace(/[.,:]+$/, ""); g.save(); g.translate(W / 2, y); g.scale(e, e); g.font = "78px Impact, sans-serif"; const pal = x.p.map((w) => limpa(w.text)), esp = 20, ws = pal.map((s) => g.measureText(s).width), tot = ws.reduce((a, b) => a + b, 0) + esp * (pal.length - 1), s = Math.min(1, 960 / tot); g.scale(s, s); let px = -tot / 2; g.lineJoin = "round"; pal.forEach((p, i) => { const fala = T >= x.p[i].start - 0.04; g.textAlign = "left"; g.lineWidth = 18; g.strokeStyle = "#14142a"; g.strokeText(p, px, 0); g.fillStyle = FORTE.test(p) ? "#ffd84a" : "#ffffff"; g.globalAlpha = fala ? 1 : 0.55; g.fillText(p, px, 0); g.globalAlpha = 1; px += ws[i] + esp; }); g.restore(); };
export const assinatura = (g: G) => { g.save(); g.globalAlpha = 0.28; g.font = "34px Impact, sans-serif"; g.textAlign = "right"; g.fillStyle = "#ffffff"; g.strokeStyle = "rgba(0,0,0,0.5)"; g.lineWidth = 3; g.strokeText("@Rickidiculo", 1040, 1262); g.fillText("@Rickidiculo", 1040, 1262); g.restore(); };
/** texto curto no alto (fato real), em uma ou duas linhas, sobre uma tarja */
export const aviso = (g: G, T: number, de: number, ate: number, linhas: string[], y = 250) => { if (T < de || T > ate) return; const e = pulo((T - de) / 0.35), a = 1 - sm(ate - 0.25, ate, T); g.save(); g.globalAlpha = a; g.translate(W / 2, y); g.scale(e, e); g.font = "54px Impact, sans-serif"; const w = Math.max(...linhas.map((l) => g.measureText(l).width)) + 70, h = linhas.length * 66 + 38; g.fillStyle = "rgba(16,20,46,0.9)"; g.strokeStyle = "#5ff0e0"; g.lineWidth = 6; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 22); g.fill(); g.stroke(); g.fillStyle = "#ffffff"; g.textAlign = "center"; g.textBaseline = "middle"; linhas.forEach((l, i) => g.fillText(l, 0, (i - (linhas.length - 1) / 2) * 66 + 3)); g.restore(); };
// ---- gente de papel em cartão (entra no mundo 3D: móvel na frente esconde de verdade) -------------------------------------------
export const cartao = (key: string, look: PaperLook, pos: V3, p: Pose, t: number, o: { seed?: number; s?: number; vida?: number; noBlob?: boolean } = {}): CastItem => { const q = o.vida === 0 ? p : comVida(p, t * 30, o.seed ?? 1, o.vida ?? 1); return { key, look, pos, s: o.s ?? 1, noBlob: o.noBlob, pose: { ...q, blink: q.blink ?? piscar(t * 30, (o.seed ?? 1) * 5) } as CastItem["pose"] }; };
/** boneco 2.5D com o corpo todo girado (parede, queda, cambalhota). eixo: "x" deita para fora da parede, "z" gira no plano da tela */
export const p25g = (g: G, tela: Tela, L: Look25, P: Pose25, onde: V3, giro: { x?: number; z?: number; pivo?: V3 }, ex: Extra25 & { amb?: string; chao?: number; semSombra?: boolean } = {}): Corpo25 => {
  let C = esqueleto(P, onde, L.anat); const rad = Math.PI / 180, pv = giro.pivo ? v3(giro.pivo) : C.bacia.o.clone(); if (giro.z) C = giraCorpo(C, giro.z * rad, new THREE.Vector3(0, 0, 1), pv, new THREE.Vector3()); if (giro.x) C = giraCorpo(C, giro.x * rad, new THREE.Vector3(1, 0, 0), pv, new THREE.Vector3());
  camada(g, ex.amb, (q) => { if (!ex.semSombra) sombra25(q, C, tela, ex.chao ?? onde[1]); boneco25(q, comRosto(L), P, C, tela, { ...ex, face: semSuor(ex.face) }); }); return C;
};
/** desenha numa superfície do mundo (parede, tela, chão): origem = canto de cima à esquerda, u e v = os lados em metros; px = tamanho do desenho */
export const naSuperficie = (g: G, tela: Tela, o: V3, u: V3, v: V3, w: number, h: number, pinta: () => void) => { const A = naTela(tela, v3(o)), B = naTela(tela, v3(o).add(v3(u))), C = naTela(tela, v3(o).add(v3(v))); g.save(); g.transform((B.x - A.x) / w, (B.y - A.y) / w, (C.x - A.x) / h, (C.y - A.y) / h, A.x, A.y); pinta(); g.restore(); };
