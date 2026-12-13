// DEMONSTRAÇÃO EXPLICADA: por que a mão quebra e a parede não? (29 s, uma frase curta por passo, sem narração)
// Ciência: a "fratura do boxeador" é no colo do 5º metacarpo (o osso fino atrás do mindinho). O soco empurra a parede, a
// parede empurra de volta igual (3ª lei), o osso entorta e racha no lado que ESTICA, porque osso aguenta menos esticão que
// aperto. A ponta quebrada cai para a palma. Sem sangue: tudo em raio X de papel. Guia: projeto/pesquisas/Demonstrações explicadas passo a passo.md
import * as THREE from "three";
import { IVOU } from "../videos/ivou5/cast";
import { E, Pose, linhaAcoes, pose, somaPose, vida } from "../bonecos/movimento";
import { linhaRosto } from "../bonecos/rosto";
import type { PaperPose } from "../videos/microondas/paper";
import { clamp, lerp } from "../bonecos/papel";
import type { Cam3 } from "../bonecos/lutaScifiCena";
import { BASE, H, W, boneco, px } from "./molaCena";

export const SOCO_FRAMES = 900;
/** quadro em que começa cada passo */
export const S = { bate: 66, dentro: 112, osso: 160, empurra: 244, volta: 290, entorta: 356, lados: 446, crec: 566, parede: 640, compara: 700, fim: 826 };
type G = CanvasRenderingContext2D; type P2 = [number, number];
const u01 = (f: number, a: number, b: number) => clamp((f - a) / (b - a), 0, 1), mola = (f: number, a: number, b: number) => E.inOut(u01(f, a, b));

// ---- CÂMERA DOS PLANOS ABERTOS ------------------------------------------------------------------------------------------------
type C = { x: number; y: number; alt: number; az: number };
const MURO = 0.42; // face do muro (m)
const CH: [number, C][] = [[0, { x: -0.1, y: 1.15, alt: 2.6, az: 12 }], [58, { x: -0.06, y: 1.12, alt: 2.4, az: 5 }], [66, { x: 0.02, y: 1.15, alt: 2.2, az: 3 }], [78, { x: -0.16, y: 1.12, alt: 2.3, az: 1 }], [100, { x: -0.1, y: 1.12, alt: 2.3, az: 0 }], [112, { x: 0.05, y: 1.15, alt: 2.1, az: 0 }], [136, { x: 0.3, y: 1.3, alt: 0.62, az: 0 }],
  [639, { x: 0.3, y: 1.3, alt: 0.7, az: 0 }], [640, { x: 0.0, y: 1.2, alt: 1.8, az: 0 }], [664, { x: -0.16, y: 1.13, alt: 2.4, az: -2 }], [700, { x: -0.16, y: 1.13, alt: 2.3, az: -4 }], [825, { x: -0.16, y: 1.13, alt: 2.3, az: -4 }], [826, { x: -0.26, y: 1.12, alt: 2.5, az: 8 }], [900, { x: -0.3, y: 1.14, alt: 2.2, az: 3 }]];
const FOV = 36;
export const camSoco = (f: number): Cam3 => {
  let i = 0; while (i < CH.length - 2 && f >= CH[i + 1][0]) i++;
  const [a, A] = CH[i], [b, B] = CH[i + 1], u = E.inOut(u01(f, a, b)), v = (k: keyof C) => lerp(A[k], B[k], u), az = (v("az") * Math.PI) / 180, d = v("alt") / 2 / Math.tan((FOV * Math.PI) / 360);
  const k = f >= S.bate && f < S.bate + 14 ? 0.03 * Math.exp(-(f - S.bate) / 3.5) : 0, L: [number, number, number] = [BASE[0] + v("x") + Math.sin(f * 2.9) * k, BASE[1] + v("y") + Math.cos(f * 3.7) * k, BASE[2]];
  return { pos: [L[0] + Math.sin(az) * d, L[1] + 0.03 * d, L[2] + Math.cos(az) * d], look: L, fov: FOV };
};
const tela = (f: number) => { const c = camSoco(f), cam = new THREE.PerspectiveCamera(c.fov, W / H, 0.03, 800); cam.position.set(...c.pos); cam.lookAt(...c.look); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); return cam; };

// ---- TIJOLOS --------------------------------------------------------------------------------------------------------------------
const h01 = (i: number) => Math.abs(Math.sin(i * 127.1 + 3.3) * 43758.5453) % 1;
const muroAberto = (g: G, cam: THREE.Camera) => {
  const topo = 2.3, bl = 0.24, al = 0.1, quad = (p: P2[], c: string) => { g.fillStyle = c; g.beginPath(); p.forEach((q, i) => (i ? g.lineTo(...q) : g.moveTo(...q))); g.closePath(); g.fill(); };
  const z = 0.22;
  quad([px(cam, MURO, 0, -z), px(cam, MURO, topo, -z), px(cam, MURO, topo, z), px(cam, MURO, 0, z)], "#7c3f2c"); // quina
  quad([px(cam, MURO, 0, z), px(cam, MURO, topo, z), px(cam, MURO + 3, topo, z), px(cam, MURO + 3, 0, z)], "#cdb9a4");
  for (let l = 0; l < topo / al; l++) for (let c = -1; c < 11; c++) {
    const x0 = Math.max(MURO, MURO + c * bl + (l % 2 ? bl / 2 : 0) + 0.006), x1 = MURO + (c + 1) * bl + (l % 2 ? bl / 2 : 0) - 0.006, y0 = l * al + 0.006, y1 = Math.min(topo, (l + 1) * al - 0.006); if (x1 <= x0) continue;
    const t = h01(l * 31 + c); quad([px(cam, x0, y0, z), px(cam, x0, y1, z), px(cam, x1, y1, z), px(cam, x1, y0, z)], `rgb(${178 + t * 26},${88 + t * 18},${62 + t * 14})`);
  }
  quad([px(cam, MURO - 0.03, topo, z), px(cam, MURO - 0.03, topo + 0.07, z), px(cam, MURO + 3, topo + 0.07, z), px(cam, MURO + 3, topo, z)], "#b8b2aa");
};

// ---- IVOU -----------------------------------------------------------------------------------------------------------------------
const PF = (x: Pose): Pose => pose("parado", { turn: 0.94, handL: "fist", handR: "fist", ...x });
const GUARDA = PF({ fwdL: [34, 112], fwdR: [30, 104], legL: [10, 0.1], legR: [-12, 0.1] }), PUXA = PF({ lean: -9, fwdL: [-42, 62], fwdR: [52, 118], legR: [20, 0.3], legL: [-18, 0.12] });
const BATEU = PF({ lean: 13, fwdL: [80, 82], fwdR: [-12, 70], legR: [22, 0.32], legL: [-24, 0] });
const DOR = PF({ turn: 0.55, lean: 9, fwdL: [34, 108], fwdR: [32, 96], handR: "open", legL: [8, 0.25], legR: [-8, 0.25] });
const ivou = (f: number): PaperPose => {
  const final = f >= S.fim, q = f < 600 ? Math.min(f, S.dentro + 2) : f, volta = f >= S.dentro - 12 && f < 600;
  const corpo = final ? linhaAcoes([{ f: S.fim, pose: PF({ turn: 0.5, fwdL: [38, 112], fwdR: [6, 14], handR: "relaxed", lean: 1 }) }, { f: S.fim + 30, pose: pose("pensando", { turn: 0.42, fwdL: [38, 112], handL: "fist", headPitch: 8 }), blend: 12 }], f)
    : volta || (f >= 600 && f < S.parede + 4) ? BATEU
    : f < 600 ? linhaAcoes([{ f: 0, pose: GUARDA }, { f: 34, pose: PUXA, blend: 16 }, { f: S.bate - 7, pose: BATEU, blend: 4 }, { f: S.bate + 7, pose: DOR, blend: 5 }], q)
    : linhaAcoes([{ f: 600, pose: BATEU }, { f: S.parede + 6, pose: DOR, blend: 6 }], q);
  const doi = !final && ((f > S.bate + 8 && f < S.dentro - 12) || f > S.parede + 8), rosto = linhaRosto(final ? [{ f: S.fim, rosto: "envergonhado" }, { f: S.fim + 32, rosto: "pensando" }] : [{ f: 0, rosto: "furioso" }, { f: S.bate + 2, rosto: "choque", dur: 2 }, { f: S.bate + 14, rosto: "chorando" }, { f: S.dentro - 12, rosto: "gritando", dur: 1 }, { f: S.parede + 6, rosto: "chorando", dur: 3 }], f);
  return { ...somaPose(corpo, { ...vida(f, { seed: 4 }), lift: doi ? -16 * Math.abs(Math.sin(f * 0.42)) : 0, lean: doi ? 3 * Math.sin(f * 0.42) : 0 }), face: rosto, fase: f / 30 } as PaperPose;
};
let onde: { x: number; y: number } | null = null;
/** põe o Ivou onde o punho esticado encosta no muro; y = altura do soco */
const acharIvou = (cam: THREE.Camera) => {
  if (onde) return onde; const c = document.createElement("canvas"); c.width = c.height = 8;
  const m = boneco(c.getContext("2d")!, cam, IVOU, { ...BATEU, face: "furioso" } as PaperPose, 0, 0, 1, 0.94).mundo.mao, i = m[0][0] > m[1][0] ? 0 : 1;
  return (onde = { x: MURO - m[i][0] - 0.035, y: m[i][1] });
};
const aberto = (g: G, f: number) => {
  const cam = tela(f), I = acharIvou(cam), longe = f >= S.parede + 4 || (f > S.bate + 6 && f < S.dentro - 12) ? 0.2 * E.outCubic(u01(f, f > 600 ? S.parede + 4 : S.bate + 6, (f > 600 ? S.parede + 4 : S.bate + 6) + 10)) : 0;
  const x = I.x - longe - (f >= S.fim ? 0.1 : 0), o = px(cam, x, 0), r = px(cam, x + 0.3, 0);
  g.fillStyle = "rgba(50,24,30,0.28)"; g.beginPath(); g.ellipse(o[0], o[1], r[0] - o[0], (r[0] - o[0]) * 0.16, 0, 0, 7); g.fill();
  muroAberto(g, cam);
  const ps = ivou(f), b = boneco(g, cam, IVOU, ps, x, 0, 1, 0.94), m = b.tela.mao, esc = px(cam, 1, 1)[0] - px(cam, 0, 1)[0], dor = f > S.bate + 2 && f < S.dentro - 12 || f > S.parede && f < S.fim;
  const mi = m[0], cont = px(cam, MURO, I.y, 0.2);
  if (dor) { const p = 0.75 + 0.25 * Math.sin(f * 0.5), R = esc * 0.1 * p, gr = g.createRadialGradient(mi[0], mi[1], 0, mi[0], mi[1], R); gr.addColorStop(0, "rgba(255,60,40,0.85)"); gr.addColorStop(1, "rgba(255,60,40,0)"); g.fillStyle = gr; g.beginPath(); g.arc(mi[0], mi[1], R, 0, 7); g.fill(); }
  if (f >= S.fim) { // gesso
    const R = esc * 0.062; g.save(); g.translate(mi[0], mi[1]); const e = b.tela.mao[0]; void e; g.rotate(-0.42); g.fillStyle = "#f7f4ea"; g.strokeStyle = "rgba(60,50,70,0.55)"; g.lineWidth = esc * 0.006; g.beginPath(); g.roundRect(-R * 3.1, -R * 0.95, R * 4.1, R * 1.9, R * 0.8); g.fill(); g.stroke();
    g.strokeStyle = "rgba(120,110,120,0.35)"; for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(-R * 2.6 + i * R * 0.8, -R * 0.9); g.lineTo(-R * 2.2 + i * R * 0.8, R * 0.9); g.stroke(); } g.restore();
  }
  for (const b0 of [S.bate]) if (f >= b0 && f < b0 + 10) { const u = (f - b0) / 10; g.save(); g.globalAlpha = 1 - u; g.strokeStyle = "#fff3b0"; g.lineCap = "round"; g.lineWidth = 16 * (1 - u) + 2; for (let i = 0; i < 11; i++) { const a = Math.PI / 2 + (i / 10) * Math.PI, r0 = 60 + 120 * u, r1 = 110 + 260 * u; g.beginPath(); g.moveTo(cont[0] + Math.cos(a) * r0, cont[1] + Math.sin(a) * r0); g.lineTo(cont[0] + Math.cos(a) * r1, cont[1] + Math.sin(a) * r1); g.stroke(); } g.restore(); }
  return cont;
};

// ---- A MÃO POR DENTRO (vista do lado do mindinho; unidades próprias; punho em (0,0), soco para a direita) ---------------------------
export type EstadoMao = { dobra: number; quebra: number; forca: number; foco?: number; raio: number };
const osso = (g: G, pts: P2[], w: (u: number) => number, cor: string, borda = "#16233f") => {
  const n = pts.length, a: P2[] = [], b: P2[] = [];
  pts.forEach((p, i) => { const q = pts[Math.min(n - 1, i + 1)], o = pts[Math.max(0, i - 1)], dx = q[0] - o[0], dy = q[1] - o[1], d = Math.hypot(dx, dy) || 1, k = w(i / (n - 1)) / 2; a.push([p[0] + (dy / d) * k, p[1] - (dx / d) * k]); b.unshift([p[0] - (dy / d) * k, p[1] + (dx / d) * k]); });
  const c = [...a, ...b]; g.beginPath(); c.forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p))); g.closePath(); g.lineJoin = "round"; g.strokeStyle = borda; g.lineWidth = 9; g.stroke(); g.fillStyle = cor; g.fill();
  g.strokeStyle = "rgba(255,255,255,0.75)"; g.lineWidth = 4; g.beginPath(); a.slice(1, -1).forEach((p, i) => { const q = b[n - 2 - i], x = lerp(p[0], q[0], 0.24), y = lerp(p[1], q[1], 0.24); if (i) g.lineTo(x, y); else g.moveTo(x, y); }); g.stroke();
};
const reta = (a: P2, b: P2, arco = 0, n = 16): P2[] => Array.from({ length: n + 1 }, (_, i) => { const u = i / n; return [lerp(a[0], b[0], u), lerp(a[1], b[1], u) - arco * Math.sin(Math.PI * u)]; });
const ponta = (meio: number, fim: number) => (u: number) => meio + (fim - meio) * (Math.abs(2 * u - 1) ** 3.2);
const COLO = 0.76; // onde quebra
/** linha do 5º metacarpo com o osso entortando (a ponta vai para a palma) */
const metac = (d: number): P2[] => reta([44, -2], [266, -8], 9, 30).map(([x, y], i) => { const u = i / 30; return [x - 8 * d * u, y + d * (34 * u * u - 25 * Math.sin(Math.PI * u))]; });
const rot = (p: P2, c: P2, a: number): P2 => [c[0] + (p[0] - c[0]) * Math.cos(a) - (p[1] - c[1]) * Math.sin(a), c[1] + (p[0] - c[0]) * Math.sin(a) + (p[1] - c[1]) * Math.cos(a)];
const pele = (g: G, q = 0) => { g.beginPath(); g.moveTo(-700, -66); g.lineTo(-20, -56); g.bezierCurveTo(60, -66, 180, -70, 262, -58); g.bezierCurveTo(312, -50, 330, -20, 328, 20); g.lineTo(326, 140 + q); g.bezierCurveTo(326, 200 + q, 290, 214 + q, 240, 212 + q); g.lineTo(190, 210 + q); g.bezierCurveTo(130, 206 + q, 84, 186 + q * 0.6, 56, 146 + q * 0.3); g.bezierCurveTo(34, 108, 10, 78, -40, 72); g.lineTo(-700, 96); g.closePath(); };
const mistura = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], clamp(k, 0, 1)))).join()})`;
const OSSO = [238, 244, 255], QUENTE = [255, 92, 60];
export const maoPele = (g: G) => {
  g.save(); g.shadowColor = "rgba(14,10,30,0.4)"; g.shadowBlur = 24; g.shadowOffsetY = 10; pele(g); g.fillStyle = "#f1c7a3"; g.fill(); g.restore();
  pele(g); const gr = g.createLinearGradient(0, -70, 0, 210); gr.addColorStop(0, "rgba(255,240,215,0.5)"); gr.addColorStop(0.5, "rgba(255,240,215,0)"); gr.addColorStop(1, "rgba(150,70,60,0.35)"); g.fillStyle = gr; g.fill(); g.strokeStyle = "#fff0dc"; g.lineWidth = 5; g.stroke();
  g.strokeStyle = "rgba(150,85,65,0.75)"; g.lineWidth = 6; g.lineCap = "round"; for (const l of [[[326, 60], [262, 44], [196, 66]], [[196, 66], [150, 84], [158, 124]], [[158, 124], [172, 158], [214, 148]], [[214, 148], [244, 136], [232, 108]], [[60, 4], [96, 60], [150, 104]], [[318, 150], [300, 158], [292, 176]]] as P2[][]) { g.beginPath(); g.moveTo(...l[0]); g.quadraticCurveTo(...l[1], ...l[2]); g.stroke(); }
  g.fillStyle = "#2f6fd1"; g.beginPath(); g.roundRect(-760, -92, 330, 212, 30); g.fill(); g.strokeStyle = "#78a6ee"; g.lineWidth = 5; g.stroke();
};
export const maoRaioX = (g: G, e: EstadoMao, f: number) => {
  pele(g, Math.max(0, metac(e.dobra * (1 - 0.72 * e.quebra))[30][1] + 8) + 12 * e.quebra); g.fillStyle = "rgba(92,150,220,0.26)"; g.fill(); g.strokeStyle = "rgba(150,205,255,0.8)"; g.lineWidth = 5; g.stroke();
  const ap = 1 - 0.55 * (e.foco ?? 0), fundo = (k: number) => `rgb(${[150, 175, 215].map((v) => Math.round(v * ap * k)).join()})`;
  // antebraço, punho e os outros dedos, atrás
  osso(g, reta([-700, -34], [-14, -26], 0), ponta(38, 56), fundo(0.95)); osso(g, reta([-700, 44], [-14, 24], 0), ponta(34, 48), fundo(1.05));
  osso(g, reta([20, -34], [250, -40], 6), ponta(34, 52), fundo(0.72)); osso(g, reta([272, -20], [282, 110], 0), ponta(30, 42), fundo(0.72)); osso(g, reta([30, -20], [258, -26], 8), ponta(30, 48), fundo(0.86));
  for (const [x, y, r] of [[6, -28, 22], [30, -4, 24], [4, 14, 23], [34, 30, 18]]) { g.beginPath(); g.ellipse(x, y, r, r * 0.86, 0.3, 0, 7); g.fillStyle = fundo(1.1); g.fill(); g.strokeStyle = "#16233f"; g.lineWidth = 5; g.stroke(); }
  // dedo mindinho dobrado: acompanha a cabeça do metacarpo
  const L = metac(e.dobra * (1 - 0.72 * e.quebra)), ic = Math.round(COLO * 30), c = L[ic], ang = 0.62 * e.quebra, cab = L.slice(ic).map((p) => rot([p[0] + 3 * e.quebra, p[1] + 10 * e.quebra], c, ang)), fim = cab[cab.length - 1], dx = fim[0] - 266, dy = fim[1] + 8, D = (p: P2): P2 => [p[0] + dx, p[1] + dy];
  const claro = `rgb(${[205, 222, 248].map((v) => Math.round(v * (1 - 0.35 * (e.foco ?? 0)))).join()})`;
  osso(g, reta(D([284, 22]), D([284, 142])), ponta(27, 38), claro); osso(g, reta(D([272, 168]), D([206, 170])), ponta(23, 32), claro); osso(g, reta(D([190, 152]), D([196, 98])), ponta(19, 26), claro);
  // o osso da história
  const w = (u: number) => 25 + 21 * Math.abs(2 * u - 1) ** 3 - 3 * Math.exp(-(((u - COLO) / 0.07) ** 2)), cor = mistura(OSSO, QUENTE, e.forca * 0.55), pul = (e.foco ?? 0) * (0.6 + 0.4 * Math.sin(f * 0.25));
  if (pul > 0.02) { g.save(); g.shadowColor = "#ffd93b"; g.shadowBlur = 60 * pul; osso(g, L, w, "#ffe680", "#ffd93b"); g.restore(); }
  if (e.quebra < 0.02) osso(g, L, w, cor);
  else { // duas pontas lascadas
    const t = L.slice(0, ic + 1), p = t[ic]; osso(g, t, (u) => w(u * COLO), cor); osso(g, cab, (u) => w(COLO + u * (1 - COLO)), cor);
    g.fillStyle = "#0d1a36"; g.strokeStyle = "#ff5a3c"; g.lineWidth = 5; g.beginPath(); g.moveTo(p[0] - 6, p[1] - 20); ([[8, -18], [4, -8], [13, -4], [2, 4], [9, 10], [0, 18]] as P2[]).forEach((q) => g.lineTo(p[0] + q[0] * 1.3, p[1] + q[1])); ([[-6, 12], [-1, 5], [-8, -2], [-2, -10]] as P2[]).forEach((q) => g.lineTo(p[0] + q[0], p[1] + q[1])); g.closePath(); g.fill(); g.stroke();
  }
  if (e.forca > 0.35 && e.quebra < 0.5) { const p = L[ic], R = 62 * e.forca, gr = g.createRadialGradient(p[0], p[1] - 8, 0, p[0], p[1] - 8, R); gr.addColorStop(0, `rgba(255,70,40,${0.75 * e.forca})`); gr.addColorStop(1, "rgba(255,70,40,0)"); g.fillStyle = gr; g.beginPath(); g.arc(p[0], p[1], R, 0, 7); g.fill(); }
};
const TOMBO = 0.2; // o punho vem um pouco de cima: a junta encosta primeiro
const TOCA = rot([327, -14], [0, 0], TOMBO);
/** leva as unidades da mão para a tela: a junta do mindinho fica em (x, y) */
const naMao = (g: G, x: number, y: number, k: number, d: () => void) => { g.save(); g.translate(x, y); g.scale(k, k); g.translate(-TOCA[0], -TOCA[1]); g.rotate(TOMBO); d(); g.restore(); };
/** ponto do osso (u de 0 a 1) na tela */
const pontoOsso = (x: number, y: number, k: number, d: number, u: number): P2 => { const p = rot(metac(d)[Math.round(u * 30)], [0, 0], TOMBO); return [x + (p[0] - TOCA[0]) * k, y + (p[1] - TOCA[1]) * k]; };
const tijolos = (g: G, x: number, raio: number, k = 1, y0 = -200, y1 = H + 200) => {
  g.fillStyle = mistura([205, 185, 164], [30, 52, 92], raio); g.fillRect(x, y0, W * 2, y1 - y0); const a = 96 * k, b = 230 * k;
  for (let l = Math.floor(y0 / a); l * a < y1; l++) for (let c = -1; c < 8; c++) { const bx = Math.max(x + 3, x + c * b + (l % 2 ? b / 2 : 0) + 7 * k), bx1 = x + (c + 1) * b + (l % 2 ? b / 2 : 0) - 7 * k, t = h01(l * 31 + c + 60); if (bx1 <= bx) continue; g.fillStyle = mistura([182 + t * 24, 90 + t * 16, 64 + t * 12], [17, 32, 62], raio); g.fillRect(bx, l * a + 7 * k, bx1 - bx, a - 14 * k); }
  g.fillStyle = mistura([120, 62, 46], [120, 170, 230], raio); g.fillRect(x - 5, y0, 9, y1 - y0);
};

// ---- PLANO DE PERTO ---------------------------------------------------------------------------------------------------------------
export const MURO_X = 800, TOQUE_Y = 860;
export const estado = (f: number): EstadoMao & { vao: number } => ({
  raio: mola(f, S.dentro + 34, S.dentro + 48), foco: mola(f, S.osso + 4, S.osso + 16) * (1 - mola(f, S.empurra, S.empurra + 14)),
  vao: 150 * (1 - E.inOut(u01(f, S.empurra - 6, S.empurra + 20))) * mola(f, S.dentro + 10, S.dentro + 30),
  forca: mola(f, S.empurra + 18, S.entorta + 60) * (f < S.crec + 8 ? 1 : 1 - 0.8 * mola(f, S.crec + 8, S.crec + 24)),
  dobra: E.inOut(u01(f, S.entorta, S.entorta + 70)) + (f > S.entorta + 60 && f < S.crec ? 0.04 * Math.sin(f * 1.9) : 0), quebra: E.outCubic(u01(f, S.crec + 2, S.crec + 9)),
});
const zoom = (f: number) => lerp(lerp(1.72, 1.95, mola(f, S.empurra, S.entorta)), 2.25, mola(f, S.entorta, S.entorta + 60)) - 0.35 * mola(f, S.crec + 18, S.crec + 60);
/** onde fica um ponto do osso na tela, para prender os rótulos */
export const ossoNaTela = (f: number, u: number) => { const e = estado(f); return pontoOsso(MURO_X - e.vao, TOQUE_Y, zoom(f), e.dobra, u); };
const fundoRaioX = (g: G) => { const gr = g.createRadialGradient(W / 2, 860, 100, W / 2, 860, 1300); gr.addColorStop(0, "#17305c"); gr.addColorStop(1, "#071024"); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.strokeStyle = "rgba(120,170,230,0.1)"; g.lineWidth = 2; for (let i = 0; i < 24; i++) { g.beginPath(); g.moveTo(0, i * 90); g.lineTo(W, i * 90); g.moveTo(i * 90, 0); g.lineTo(i * 90, H); g.stroke(); } };
const seta = (g: G, x0: number, y0: number, x1: number, y1: number, c: string, esp: number) => {
  const a = Math.atan2(y1 - y0, x1 - x0), d = Math.hypot(x1 - x0, y1 - y0); if (d < 12) return; const p = Math.min(esp * 1.5, d * 0.7); g.save(); g.translate(x0, y0); g.rotate(a); g.beginPath(); g.moveTo(0, -esp / 2); g.lineTo(d - p, -esp / 2); g.lineTo(d - p, -esp * 1.15); g.lineTo(d, 0); g.lineTo(d - p, esp * 1.15); g.lineTo(d - p, esp / 2); g.lineTo(0, esp / 2); g.closePath(); g.lineJoin = "round"; g.strokeStyle = "#111"; g.lineWidth = 12; g.stroke(); g.fillStyle = c; g.fill(); g.restore();
};
const perto = (g: G, f: number) => {
  if (f >= S.crec) fundoRaioX(g);
  const e = estado(f), k = zoom(f), x = MURO_X - e.vao, treme = f >= S.crec && f < S.crec + 16 ? 16 * Math.exp(-(f - S.crec) / 5) : 0;
  g.save(); g.translate(Math.sin(f * 3.1) * treme, Math.cos(f * 2.3) * treme);
  // a lupa abre em cima da pele e toma a tela inteira: dali em diante é raio X
  const L: P2 = [x - 190, TOQUE_Y - 20], aberta = mola(f, S.dentro + 34, S.dentro + 50), R = lerp(250 * E.outBack(u01(f, S.dentro + 14, S.dentro + 24)), 1700, aberta);
  if (aberta < 1) { g.fillStyle = "#9aa7ab"; g.fillRect(-50, -50, W + 100, H + 100); const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#b9c4c4"); gr.addColorStop(0.62, "#9b9c95"); gr.addColorStop(0.63, "#a8683a"); gr.addColorStop(1, "#8f5530"); g.fillStyle = gr; g.fillRect(-50, -50, W + 100, H + 100); tijolos(g, MURO_X, 0); naMao(g, x, TOQUE_Y, k, () => maoPele(g)); }
  if (R > 4) {
    g.save(); g.beginPath(); g.arc(L[0], L[1], R, 0, 7); g.clip(); fundoRaioX(g); tijolos(g, MURO_X, 1); naMao(g, x, TOQUE_Y, k, () => maoRaioX(g, e, f)); g.restore();
    if (aberta < 1) { g.lineWidth = 40; g.strokeStyle = "#111"; g.beginPath(); g.arc(L[0], L[1], R, 0, 7); g.stroke(); g.lineWidth = 24; g.strokeStyle = "#c9ced6"; g.stroke(); }
  }
  // forças: mesma grossura e mesmo tamanho nas duas setas
  const kv = mola(f, S.empurra + 18, S.empurra + 30) * (1 - mola(f, S.entorta - 6, S.entorta + 6)), kw = mola(f, S.volta + 6, S.volta + 18) * (1 - mola(f, S.entorta - 6, S.entorta + 6));
  if (kv > 0) seta(g, x - 300, TOQUE_Y - 190, x - 300 + 258 * kv, TOQUE_Y - 190, "#ffd93b", 50);
  if (kw > 0) seta(g, x + 262, TOQUE_Y + 34, x + 262 - 258 * kw, TOQUE_Y + 34, "#ff5a4f", 50);
  // a força subindo pelo osso
  const ks = mola(f, S.entorta, S.entorta + 10) * (1 - mola(f, S.lados - 14, S.lados - 4));
  if (ks > 0) for (let i = 0; i < 4; i++) { const u = ((f * 0.022 + i / 4) % 1), p = pontoOsso(x, TOQUE_Y, k, e.dobra, 1 - u * 0.55), q = pontoOsso(x, TOQUE_Y, k, e.dobra, 0.93 - u * 0.55), a = Math.atan2(q[1] - p[1], q[0] - p[0]); g.save(); g.globalAlpha = ks * Math.sin(Math.PI * u); g.translate(p[0], p[1]); g.rotate(a); g.strokeStyle = "#ff5a4f"; g.lineWidth = 13; g.lineCap = "round"; g.lineJoin = "round"; g.beginPath(); g.moveTo(-12, -24); g.lineTo(12, 0); g.lineTo(-12, 24); g.stroke(); g.restore(); }
  if (f >= S.crec && f < S.crec + 12) { const u = (f - S.crec) / 12, p = pontoOsso(x, TOQUE_Y, k, e.dobra, COLO); g.globalAlpha = 1 - u; g.strokeStyle = "#fff"; g.lineCap = "round"; g.lineWidth = 18 * (1 - u) + 2; for (let i = 0; i < 12; i++) { const a = (i / 12) * 6.283 + 0.2, r0 = 70 + 110 * u, r1 = 120 + 260 * u; g.beginPath(); g.moveTo(p[0] + Math.cos(a) * r0, p[1] + Math.sin(a) * r0); g.lineTo(p[0] + Math.cos(a) * r1, p[1] + Math.sin(a) * r1); g.stroke(); } }
  g.restore();
};

// ---- DENTRO DO OSSO: em cima estica, embaixo aperta ---------------------------------------------------------------------------------
const CY = 800;
const carinha = (g: G, x: number, y: number, r: number, a: number, medo: number, cor: string, esmaga: number) => {
  g.save(); g.translate(x, y); g.rotate(a); g.scale(1 - 0.3 * esmaga, 1 + 0.1 * esmaga); g.fillStyle = cor; g.strokeStyle = "#111"; g.lineWidth = 7; g.beginPath(); g.ellipse(0, 0, r * (1 + 0.12 * medo), r * (1 - 0.1 * medo), 0, 0, 7); g.fill(); g.stroke();
  for (const s of [-1, 1]) { g.fillStyle = "#fff"; g.lineWidth = 4; g.beginPath(); g.arc(s * r * 0.36, -r * 0.14, r * (0.2 + 0.1 * medo), 0, 7); g.fill(); g.stroke(); g.fillStyle = "#111"; g.beginPath(); g.arc(s * r * 0.36, -r * 0.12, r * 0.1, 0, 7); g.fill(); }
  g.lineWidth = 6; g.lineCap = "round"; g.beginPath(); if (medo > 0.35) { g.ellipse(0, r * 0.42, r * 0.2, r * 0.22 * medo, 0, 0, 7); g.fillStyle = "#7a1020"; g.fill(); } else g.arc(0, r * 0.2, r * 0.26, 0.4, 2.74); g.stroke(); g.restore();
};
const porDentro = (g: G, f: number) => {
  const c = 0.12 + 0.88 * mola(f, S.lados + 6, S.lados + 74) + (f > S.lados + 60 ? 0.03 * Math.sin(f * 1.7) : 0), kt = u01(f, S.crec - 36, S.crec - 16), abre = E.outCubic(u01(f, S.crec - 18, S.crec - 4)) * 0.13;
  const pt = (x: number, h: number): P2 => { const t = Math.atan((c * 0.46 * x) / 500), y = (c * 115 * x * x) / 250000; return [540 + x + h * Math.sin(t), CY + y - h * Math.cos(t)]; }, ang = (x: number) => Math.atan((c * 0.46 * x) / 500);
  fundoRaioX(g);
  const prof = lerp(0, 300, kt), dente = Array.from({ length: 9 }, (_, i): P2 => { const p = pt((i % 2 ? 16 : -16) * (i ? 1 : 0), 150 - (prof * i) / 8); return p; });
  const corpo = () => {
    const X = Array.from({ length: 41 }, (_, i) => -700 + i * 35); g.beginPath(); X.forEach((x, i) => (i ? g.lineTo(...pt(x, 150)) : g.moveTo(...pt(x, 150)))); [...X].reverse().forEach((x) => g.lineTo(...pt(x, -150))); g.closePath(); g.fillStyle = "#eef3fc"; g.fill(); g.strokeStyle = "#111"; g.lineWidth = 12; g.stroke();
    g.beginPath(); X.forEach((x, i) => (i ? g.lineTo(...pt(x, 58)) : g.moveTo(...pt(x, 58)))); [...X].reverse().forEach((x) => g.lineTo(...pt(x, -58))); g.closePath(); g.fillStyle = "#f3cf9a"; g.fill(); g.strokeStyle = "#d6a868"; g.lineWidth = 6; g.stroke();
    for (let i = 0; i < 46; i++) { const p = pt(-660 + i * 29, (h01(i) - 0.5) * 84); g.fillStyle = "rgba(190,130,70,0.5)"; g.beginPath(); g.ellipse(p[0], p[1], 11 + 9 * h01(i + 9), 8 + 6 * h01(i + 5), h01(i) * 3, 0, 7); g.fill(); }
    const n = 8, xs = Array.from({ length: n }, (_, i) => (i - (n - 1) / 2) * 132);
    g.lineCap = "round"; for (let i = 0; i < n - 1; i++) { if (i === 3 && kt > 0.12) continue; const a = pt(xs[i], 104), b = pt(xs[i + 1], 104); g.strokeStyle = "#111"; g.lineWidth = 26 - 10 * c; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke(); g.strokeStyle = "#ff8a6b"; g.lineWidth = 15 - 7 * c; g.stroke(); }
    xs.forEach((x) => { const a = pt(x, 104); carinha(g, a[0], a[1], 40, ang(x), c, "#ff6a55", 0); }); xs.forEach((x) => { const a = pt(x, -104); carinha(g, a[0], a[1], 40, ang(x), 0, "#4db8ff", c); });
  };
  if (kt <= 0) corpo();
  else { // racha de cima para baixo e as metades se afastam
    const base = pt(0, -150);
    for (const s of [-1, 1]) { g.save(); g.translate(...base); g.rotate(s * (abre + 0.035 * kt)); g.translate(-base[0], -base[1]); g.beginPath(); g.moveTo(540 + s * 1400, -300); g.lineTo(540, -300); g.lineTo(...pt(0, 170)); dente.forEach((p) => g.lineTo(...p)); g.lineTo(...pt(0, 150 - prof)); g.lineTo(...base); g.lineTo(540, H + 300); g.lineTo(540 + s * 1400, H + 300); g.closePath(); g.clip(); corpo(); g.strokeStyle = "#ff3d2a"; g.lineWidth = 16; g.lineJoin = "round"; g.beginPath(); dente.forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p))); g.stroke(); g.restore(); }
  }
  const ka = mola(f, S.lados + 14, S.lados + 30);
  if (ka > 0) { const v = 16 * Math.sin(f * 0.2); for (const s of [-1, 1]) { seta(g, 540 + s * 190, 520, 540 + s * (190 + 210 * ka + v), 520 + 14, "#ff6a55", 46); seta(g, 540 + s * (440 + v), 1196, 540 + s * (440 + v - 210 * ka), 1184, "#4db8ff", 46); } }
};

// ---- COMPARAÇÃO: parede x almofada (o mesmo soco; só muda o tempo de parar) ------------------------------------------------------------
export const QUADROS = [{ y: 330, h: 400 }, { y: 760, h: 400 }];
export const forcaEm = (qual: 0 | 1, t: number) => (qual ? 0.22 * Math.sin(Math.PI * clamp(t / 0.9, 0, 1)) : t < 0.2 ? Math.sin((Math.PI * t) / 0.2) : 0); // área igual: 0,2·1 ~ 0,9·0,22
export const tempoComp = (f: number) => clamp((f - S.compara - 22) / 80, 0, 1);
const compara = (g: G, f: number) => {
  fundoRaioX(g); const t = tempoComp(f), vem = E.inQuad(u01(f, S.compara + 8, S.compara + 22));
  QUADROS.forEach((q, i) => {
    const k = E.outBack(u01(f, S.compara + i * 5, S.compara + 10 + i * 5)); if (k <= 0) return; g.save(); g.translate(540, q.y + q.h / 2); g.scale(k, k); g.translate(-540, -(q.y + q.h / 2));
    g.beginPath(); g.roundRect(40, q.y, 1000, q.h, 36); g.save(); g.clip(); g.fillStyle = "#10264c"; g.fillRect(0, q.y, W, q.h); tijolos(g, 660, 1, 0.8, q.y, q.y + q.h);
    const FR = 512, fundo = i ? 84 * E.outCubic(clamp(t / 0.9, 0, 1)) : 0, x = (i ? FR : 660) + fundo - 200 * (1 - vem), y = q.y + 205, F = forcaEm(i as 0 | 1, t), qb = i ? 0 : E.outCubic(clamp((t - 0.1) / 0.1, 0, 1));
    if (i) { const a = FR + fundo, gr = g.createLinearGradient(a, 0, 660, 0); gr.addColorStop(0, "#ffd1e0"); gr.addColorStop(1, "#ff8fb4"); g.fillStyle = gr; g.strokeStyle = "#111"; g.lineWidth = 7; g.beginPath(); g.moveTo(658, q.y + 84); g.bezierCurveTo(570, q.y + 70, 516, q.y + 84, FR + 4, q.y + 120); g.quadraticCurveTo(a + 4, y - 60, a, y); g.quadraticCurveTo(a + 4, y + 110, FR + 8, q.y + 352); g.bezierCurveTo(540, q.y + 388, 600, q.y + 386, 658, q.y + 376); g.closePath(); g.fill(); g.stroke(); }
    naMao(g, x, y, 1.02, () => maoRaioX(g, { dobra: i ? F * 1.6 : clamp(F, 0, 1) * (1 - qb) + qb, quebra: qb, forca: i ? F : Math.max(F, qb * 0.3), raio: 1 }, f)); g.restore();
    g.beginPath(); g.roundRect(40, q.y, 1000, q.h, 36); g.strokeStyle = "#111"; g.lineWidth = 14; g.stroke(); g.strokeStyle = i ? "#3ddc84" : "#ff5a4f"; g.lineWidth = 7; g.stroke();
    // gráfico da força
    const gx = 720, gy = q.y + 350, gw = 280, gh = 220; g.fillStyle = "rgba(7,16,36,0.9)"; g.beginPath(); g.roundRect(gx - 26, gy - gh - 62, gw + 52, gh + 88, 22); g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 6; g.lineCap = "round"; g.beginPath(); g.moveTo(gx, gy - gh); g.lineTo(gx, gy); g.lineTo(gx + gw, gy); g.stroke();
    g.strokeStyle = "#ffd93b"; g.setLineDash([12, 12]); g.lineWidth = 5; g.beginPath(); g.moveTo(gx, gy - gh * 0.6); g.lineTo(gx + gw, gy - gh * 0.6); g.stroke(); g.setLineDash([]);
    g.beginPath(); g.moveTo(gx, gy); for (let j = 0; j <= 80; j++) { const tt = (t * j) / 80; g.lineTo(gx + 10 + tt * (gw - 20), gy - forcaEm(i as 0 | 1, tt) * gh); } g.strokeStyle = i ? "#3ddc84" : "#ff5a4f"; g.lineWidth = 11; g.lineJoin = "round"; g.stroke(); g.restore();
  });
};

export const desenharSoco = (g: G, f: number) => {
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  if (f < S.dentro + 14 || (f >= S.parede && f < S.compara) || f >= S.fim) aberto(g, f);
  const k = f < S.dentro + 14 ? mola(f, S.dentro + 2, S.dentro + 14) : f < S.lados ? 1 : f >= S.crec && f < S.parede ? 1 : 0;
  if (k > 0) { // a mão de perto abre num círculo que nasce no punho
    g.save(); if (k < 1) { const c = px(tela(f), MURO - 0.05, 1.09), R = 30 + 1900 * k * k; g.beginPath(); g.arc(c[0], c[1], R + 14, 0, 7); g.fillStyle = "#111"; g.fill(); g.beginPath(); g.arc(c[0], c[1], R, 0, 7); g.clip(); } perto(g, f); g.restore();
  }
  if (f >= S.lados - 10 && f < S.crec) { // mergulha no colo do osso
    const u = E.inOut(u01(f, S.lados - 10, S.lados + 2)), [x, y] = ossoNaTela(S.lados - 1, COLO); g.save(); g.beginPath(); g.arc(lerp(x, 540, u), lerp(y, CY, u), Math.max(1, 1250 * u * u + 60 * u), 0, 7); g.clip(); porDentro(g, f); g.restore();
  }
  if (f >= S.compara && f < S.fim) compara(g, f);
};
