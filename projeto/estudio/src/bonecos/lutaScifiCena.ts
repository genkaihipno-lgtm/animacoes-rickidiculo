// LUTA SCI-FI DE TESTE (12 s = 360 q a 30 fps): Ivou x Davi no campinho do mundo 3D do Ivou, à noite. Este arquivo é a
// CENA (roteiro de câmera, luz, poses e efeitos); o render (mundo 3D + tela 2D por cima) está em LutaScifi.tsx.
// História em uma linha: Ivou gasta tudo no escudo do Davi, voa longe, perde o duelo de raios, repara que o escudo muda de
// cor quando cansa... e derruba o resto da bateria com um chinelo.
// Regra do encaixe: mundo e bonecos usam a MESMA câmera (camDe). `pj` leva um ponto do mundo (metros) para a tela e `pm`
// diz quantos px vale 1 metro naquela distância, então o boneco fica do tamanho certo em qualquer ângulo.
import * as THREE from "three";
import { IVOU } from "../videos/ivou5/cast";
import { DAVI_SEM_LIMITE } from "../videos/davi9/cast";
import { Acao2, InfoDesenho, K, METRO, PF, desenharAcao } from "./acoesPlus";
import * as L from "./luta";
import * as S from "./efeitosScifi";
import { cargaParticulas, linhasFoco, raioEletrico } from "./efeitosLuta";
import { Impacto, anelChoque, poeira, sorteio, tremorTela } from "./efeitos2d";
import { andar, E } from "./movimento";
import { clamp, lerp } from "./papel";
import type { NomeExpressao } from "./rosto";

type G = CanvasRenderingContext2D;
type P2 = [number, number];
export type V3 = [number, number, number];
export const SC_W = 1080, SC_H = 1920, SC_FRAMES = 360;
const IV = "#ffb02e", DA = "#39e0d0", CHAO = 0.05, MURO = 132.15; // MURO = face do muro atrás do gol da esquerda
const AMB: S.RGB = [0.66, 0.69, 0.9];
const u01 = (f: number, a: number, b: number, e: (x: number) => number = (x) => x) => e(clamp((f - a) / (b - a), 0, 1));
const suave = (x: number) => x * x * (3 - 2 * x);
const mixV = (a: V3, b: V3, u: number): V3 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];

// ---- câmera -----------------------------------------------------------------------------------------------------------------
export type Cam3 = { pos: V3; look: V3; fov: number; roll?: number };
/** pancadas de câmera: [quadro, força] */
export const PANCADAS: Impacto[] = [
  { f: 61, forca: 0.75 }, { f: 65, forca: 0.6 }, { f: 119, forca: 0.5 }, { f: 127, forca: 1 }, { f: 155, forca: 0.6 }, { f: 200, forca: 1 },
  { f: 256, forca: 0.35 }, { f: 266, forca: 0.4 }, { f: 276, forca: 0.5 }, { f: 312, forca: 0.7 },
];
export type Luz3 = { pos: V3; cor: string; raio: number; k: number };
type Plano = { de: number; ate: number; nome: string; cam: (u: number, f: number) => Cam3; luz: (f: number) => Luz3[]; pinta: (c: Ctx, f: number) => void };

const camera = new THREE.PerspectiveCamera(50, SC_W / SC_H, 0.03, 800), v = new THREE.Vector3();
const enquadrados = new Map<string, Cam3>();
/** ENQUADRAR: acha a câmera que põe todos os pontos (metros) dentro da caixa segura da tela. `az` = lado da câmera em graus
 *  (0 = de frente para a linha da luta, negativo = de trás do Ivou, positivo = de trás do Davi), `el` = altura em graus.
 *  Em pé (9:16) dois lutadores só cabem grandes com a câmera na DIAGONAL (az de 45 a 60). */
export const enquadrar = (pts: V3[], az: number, el: number, fov: number, roll = 0, caixa = [120, 480, 960, 1300]): Cam3 => {
  const ch = JSON.stringify([pts, az, el, fov, roll, caixa]), pronto = enquadrados.get(ch); if (pronto) return pronto;
  const A = (az * Math.PI) / 180, B = (el * Math.PI) / 180, dir = new THREE.Vector3(Math.sin(A) * Math.cos(B), Math.sin(B), Math.cos(A) * Math.cos(B));
  const look = new THREE.Vector3(); for (const p of pts) look.add(v.set(...p)); look.divideScalar(pts.length);
  let d = 7; const lado = new THREE.Vector3(), cima = new THREE.Vector3(), tg = Math.tan((fov * Math.PI) / 360), co = Math.cos(roll), se = Math.sin(roll);
  for (let n = 0; n < 60; n++) {
    camera.fov = fov; camera.position.copy(look).addScaledVector(dir, d); camera.up.set(0, 1, 0); camera.lookAt(look); camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (const p of pts) { v.set(...p).project(camera); const a = v.x * 0.5 * SC_W, b = -v.y * 0.5 * SC_H, x = co * a - se * b + SC_W / 2, y = se * a + co * b + SC_H / 2; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const mpp = (2 * d * tg) / SC_H; lado.setFromMatrixColumn(camera.matrixWorld, 0); cima.setFromMatrixColumn(camera.matrixWorld, 1);
    look.addScaledVector(lado, ((x0 + x1) / 2 - (caixa[0] + caixa[2]) / 2) * mpp * 0.7).addScaledVector(cima, -((y0 + y1) / 2 - (caixa[1] + caixa[3]) / 2) * mpp * 0.7);
    d = clamp(d * (1 + 0.5 * (Math.max((x1 - x0) / (caixa[2] - caixa[0]), (y1 - y0) / (caixa[3] - caixa[1])) - 1)), 1.2, 16);
  }
  const p = look.clone().addScaledVector(dir, d), c: Cam3 = { pos: [p.x, Math.max(0.35, p.y), p.z], look: [look.x, look.y, look.z], fov, roll }; enquadrados.set(ch, c); return c;
};
/** pontos de um lutador em pé (pés, cabeça e os lados do corpo) */
const corpo = (x: number, z = -13, larg = 0.35, alt = 1.8): V3[] => [[x - larg, CHAO, z], [x + larg, CHAO, z], [x - larg, alt, z], [x + larg, alt, z]];
/** movimento lento entre dois enquadramentos */
const entre = (a: Cam3, b: Cam3, u: number): Cam3 => ({ pos: mixV(a.pos, b.pos, u), look: mixV(a.look, b.look, u), fov: lerp(a.fov, b.fov, u), roll: lerp(a.roll ?? 0, b.roll ?? 0, u) });

// ---- contexto de desenho de um quadro -----------------------------------------------------------------------------------------
type OpLut = {
  x: number; z: number; y?: number; d: 1 | -1; a: Acao2; q: number; rosto?: NomeExpressao; rot?: number;
  /** fuligem 0..1 (estrago que fica) */
  sujo?: number; passo?: number; semSombra?: boolean;
  modo?: (g: G, c: HTMLCanvasElement, i: InfoDesenho, k: number) => void;
};
type Ctx = {
  g: G; f: number; pj: (p: V3) => P2; pm: (p: V3) => number; luzes: S.Luz2[];
  lut: (quem: 0 | 1, o: OpLut) => InfoDesenho;
  chao: (x: number, z: number, r: number, cor: string, seed?: number, al?: number) => void;
  naFrente: (p: V3, r: number) => boolean;
};
// ---- ações próprias da cena ------------------------------------------------------------------------------------------------------
const parado = (x = {}): Acao2 => ({
  nome: "parado", dur: 400, chaves: [K(0, PF({ legR: [7, 0.06], legL: [6, 0.04], fwdL: [4, 10], fwdR: [-2, 6], ...x }))],
  extra: (q) => ({ pose: { lean: Math.sin(q * 0.11) * 0.7, lift: Math.sin(q * 0.11) * 1.2 } }),
});
const MIRA = PF({ lean: 8, fwdL: [90, 92], fwdR: [62, 100], handL: "open", handR: "fist", legR: [26, 0.35], legL: [26, 0.1] });
/** tiros com o dedo, um a cada `cada` q (o primeiro no q 4); recuo de 2 q */
const aponta = (n: number, cada: number): Acao2 => {
  const m = PF({ lean: 4, fwdL: [90, 90], fwdR: [24, 118], handL: "point", handR: "fist", legR: [18, 0.2], legL: [18, 0.08] }), ch = [K(0, m, { x: 0 })];
  for (let i = 0; i < n; i++) ch.push(K(i * cada + 4, m), K(i * cada + 6, PF({ ...m, fwdL: [106, 112], lean: -3 }), { x: -8 }, undefined, E.outQuad), K(i * cada + 11, m, { x: 0 }, undefined, E.inOut));
  return { nome: "aponta", dur: n * cada + 20, chaves: ch };
};
const carga = (): Acao2 => ({
  nome: "carga", dur: 60,
  chaves: [K(0, PF({ ...MIRA, fwdL: [50, 84], fwdR: [36, 92], lean: -6 })), K(26, PF({ ...MIRA, fwdL: [56, 92], fwdR: [44, 100], lean: -12, legR: [30, 0.5] }), undefined, undefined, E.inOut)],
  extra: (q) => ({ pose: { lean: (sorteio(31, q >> 1) - 0.5) * q * 0.1, lift: (sorteio(32, q >> 1) - 0.5) * q * 0.12 } }),
});
const DEDO = PF({ lean: 1, fwdL: [88, 92], fwdR: [-2, 6], handL: "point", legR: [9, 0.08], legL: [8, 0.05] });
const dedo = (): Acao2 => ({ nome: "dedo", dur: 60, chaves: [K(0, PF({ ...DEDO, fwdL: [6, 12] })), K(3, PF({ ...DEDO, fwdL: [-4, 6] })), K(9, DEDO, undefined, undefined, E.outBack), K(60, DEDO)] });
const voando = (): Acao2 => ({
  nome: "voando", dur: 60,
  chaves: [K(0, PF({ lean: 20, fwdL: [70, 80], fwdR: [60, 70], handL: "open", handR: "open", legR: [40, 0.2], legL: [34, 0.1], headPitch: -10 })), K(6, PF({ lean: -12, fwdL: [110, 120], fwdR: [96, 110], handL: "open", handR: "open", legR: [46, 0.3], legL: [30, 0.3] }))],
});
const grudado = (): Acao2 => ({ nome: "grudado", dur: 60, chaves: [K(0, { turn: 0.1, armL: [112, 34], armR: [112, 34], handL: "open", handR: "open", legL: [26, 0.1], legR: [26, 0.1], lean: 0 })] });
const agachado = (): Acao2 => ({
  nome: "agachado", dur: 60, chaves: [K(0, PF({ lean: 24, fwdL: [40, 60], fwdR: [20, 50], legR: [62, 1], legL: [30, 1], handL: "relaxed", handR: "fist" }), { chao: 1 })],
  extra: (q) => ({ pose: { lean: Math.sin(q * 0.5) * 2 } }),
});
const tremendo = (base: ReturnType<typeof PF>, k: number, seed: number): Acao2 => ({
  nome: "tremendo", dur: 400, chaves: [K(0, base)], extra: (q) => ({ pose: { lean: (sorteio(seed, q >> 1) - 0.5) * 2.4 * k, lift: (sorteio(seed + 1, q >> 1) - 0.5) * 3 * k } }),
});
const andando = (dist: (q: number) => number): Acao2 => ({ nome: "andando", dur: 400, chaves: [K(0, { turn: 0, lift: 0, lean: 0 })], extra: (q) => ({ pose: andar(dist(q), "normal", 1) }) });

// ---- objetos de papel arremessados -------------------------------------------------------------------------------------------------
type Coisa = "pedra" | "bola" | "lixeira" | "chinelo";
/** m = px por metro */
const coisa = (g: G, t: Coisa, x: number, y: number, m: number, rot: number) => {
  g.save(); g.translate(x, y); g.rotate(rot); g.lineJoin = "round"; g.lineCap = "round";
  const p = (c: string, pts: number[]) => { g.fillStyle = c; g.beginPath(); for (let i = 0; i < pts.length; i += 2) g.lineTo(pts[i] * m, pts[i + 1] * m); g.closePath(); g.fill(); };
  if (t === "pedra") { p("#7d7468", [-0.15, 0.03, -0.11, -0.1, 0.02, -0.14, 0.14, -0.07, 0.16, 0.06, 0.04, 0.13, -0.1, 0.11]); p("#a09686", [-0.11, -0.1, 0.02, -0.14, 0.14, -0.07, 0.02, -0.02]); }
  if (t === "bola") {
    g.fillStyle = "#f4f1ea"; g.beginPath(); g.arc(0, 0, 0.12 * m, 0, 7); g.fill(); g.clip(); g.fillStyle = "#26242c";
    for (let i = 0; i < 6; i++) { const a = (i / 5) * Math.PI * 2, r = i === 5 ? 0 : 0.1 * m; g.beginPath(); for (let j = 0; j < 5; j++) g.lineTo(Math.cos(a) * r + Math.cos(j * 1.2566 + a) * 0.034 * m, Math.sin(a) * r + Math.sin(j * 1.2566 + a) * 0.034 * m); g.closePath(); g.fill(); }
  }
  if (t === "lixeira") {
    p("#3f7d52", [-0.2, -0.3, 0.2, -0.3, 0.16, 0.3, -0.16, 0.3]); p("#2f6340", [0.06, -0.3, 0.2, -0.3, 0.16, 0.3, 0.05, 0.3]); p("#56996a", [-0.24, -0.37, 0.24, -0.37, 0.23, -0.28, -0.23, -0.28]);
    g.strokeStyle = "#2f6340"; g.lineWidth = 0.02 * m; for (const a of [-0.09, 0, 0.1]) { g.beginPath(); g.moveTo(a * m, -0.24 * m); g.lineTo(a * 0.8 * m, 0.26 * m); g.stroke(); }
  }
  if (t === "chinelo") {
    const sola = (c: string, e: number) => { g.fillStyle = c; g.beginPath(); g.ellipse(0.06 * m, e * m, 0.085 * m, 0.058 * m, 0, 0, 7); g.ellipse(-0.075 * m, e * m, 0.07 * m, 0.046 * m, 0, 0, 7); g.rect(-0.075 * m, (e - 0.045) * m, 0.14 * m, 0.09 * m); g.fill(); };
    sola("#174a8c", 0.016); sola("#f4f1ea", 0); g.strokeStyle = "#2a7bd6"; g.lineWidth = 0.018 * m;
    g.beginPath(); g.moveTo(-0.03 * m, -0.045 * m); g.quadraticCurveTo(0.05 * m, -0.045 * m, 0.1 * m, 0); g.quadraticCurveTo(0.05 * m, 0.045 * m, -0.03 * m, 0.045 * m); g.stroke();
  }
  g.restore();
};

// ---- estado que fica (estrago) e peças do lugar ----------------------------------------------------------------------------------------
const CHEIO = 1.22, ALT = 0.98; // raio e altura do centro do escudo, em metros
const ARRASTO = (f: number) => 142.5 + 1.05 * u01(f, 64, 80, E.outCubic); // Davi é arrastado pelo raio
const MZ = -12.1, MY = 1.2; // onde o Ivou bate no muro
const DX = 142.6, LADO = DX - CHEIO; // Davi depois do arrasto e a casca do escudo do lado do Ivou
const marcaMuro = (c: Ctx, f: number) => {
  const { g } = c, pt = (a: number, r: number): P2 => c.pj([MURO + 0.02, MY + Math.sin(a) * r, MZ + Math.cos(a) * r]);
  g.save(); g.fillStyle = "#3f3b48"; g.beginPath(); for (let i = 0; i < 18; i++) { const p = pt((i / 18) * 6.283, 0.62 + 0.22 * sorteio(8, i)); g.lineTo(p[0], p[1]); } g.closePath(); g.fill();
  g.strokeStyle = "#2b2833"; g.lineWidth = Math.max(2, c.pm([MURO, MY, MZ]) * 0.022); const cresce = u01(f, 127, 130);
  for (let i = 0; i < 9; i++) {
    let a = (i / 9) * 6.283 + sorteio(9, i), r = 0.6; g.beginPath();
    for (let j = 0; j < 4; j++) { const s = Math.sin(a), p = pt(a, s < -0.1 ? Math.min(r, 1.1 / -s) : s > 0.1 ? Math.min(r, 0.95 / s) : r); g.lineTo(p[0], p[1]); r += 0.16 * cresce * (0.6 + sorteio(10, i * 4 + j)); a += (sorteio(11, i * 4 + j) - 0.5) * 0.5; }
    g.stroke();
  }
  g.restore();
};
const estragos = (c: Ctx, f: number) => {
  if (f >= 65) for (let i = 0; i <= 7; i++) c.chao(lerp(142.5, ARRASTO(f), i / 7), -13, 0.14, "#2c1c18", i, 0.75);
  if (f >= 200) { c.chao(137.4, -12.6, 0.95, "#2a1a18", 3, 0.8); c.chao(137.4, -12.6, 0.72, S.corBrasa((f - 200) * 0.5), 4, 0.5); c.chao(137.4, -12.6, 0.63, "#201414", 5, 0.95); }
  if (f >= 127 && c.naFrente([MURO, MY, MZ], 1.3)) marcaMuro(c, f);
};
/** trave da frente (fica entre a câmera e quem está dentro do gol, então é redesenhada por cima) */
const trave = (c: Ctx, x: number, z: number) => {
  const { g } = c, a = c.pj([x, CHAO, z]), b = c.pj([x, 2, z]), w = c.pm([x, 1, z]) * 0.1;
  g.save(); g.lineCap = "round"; for (const [cor, e] of [["#14101c", 1.5], ["#8f94b8", 1]] as const) { g.strokeStyle = cor; g.lineWidth = w * e; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); } g.restore();
};
/** tijolinhos que saltam do muro */
const pedacos = (c: Ctx, t: number) => {
  if (t < 0 || t > 40) return;
  const { g } = c, p = c.pj([MURO + 0.3, MY, MZ]), m = c.pm([MURO, MY, MZ]), ch = c.pj([MURO + 0.5, CHAO, MZ])[1];
  g.save();
  for (let i = 0; i < 16; i++) {
    const a = -Math.PI * sorteio(60, i), w = m * (0.05 + 0.07 * sorteio(61, i)), y0 = p[1] + Math.sin(a) * t * m * 0.08 + m * 0.0055 * t * t, fim = ch + w * 2 * sorteio(63, i), no = y0 > fim;
    g.save(); g.translate(p[0] + Math.cos(a) * Math.min(t, 18) * m * 0.07 * (0.5 + sorteio(62, i)), no ? fim : y0); g.rotate(no ? i : t * (sorteio(64, i) - 0.5) * 1.2); g.fillStyle = i % 2 ? "#6a6472" : "#8a8290"; g.fillRect(-w / 2, -w / 3, w, w * 0.66); g.restore();
  }
  g.restore();
};

// ---- escudo do Davi no mundo -----------------------------------------------------------------------------------------------------------
/** `t` = idade do toque. O lugar do toque vem do mundo (a casca do lado do Ivou), então acende onde o golpe bate em qualquer câmera */
const escudo = (c: Ctx, x: number, t: number, o: { bateria?: number; pressao?: number; y?: number }) => {
  const p = c.pj([x, ALT, -13]), r = CHEIO * c.pm([x, ALT, -13]), q = c.pj([x - CHEIO * 0.97, o.y ?? 1.14, -13]), dx = (q[0] - p[0]) / r, dy = (q[1] - p[1]) / r;
  S.escudoPapel(c.g, p[0], p[1], r, [{ ang: Math.atan2(dy, dx), dist: Math.min(0.9, Math.hypot(dx, dy)), t }], { cor: DA, f: c.f, bateria: o.bateria, pressao: o.pressao });
};
/** arremessos: [o quê, quadro em que aparece, bateria depois] */
const JOGA: [Coisa, number, number][] = [["pedra", 251, 0.45], ["bola", 261, 0.32], ["lixeira", 271, 0.18]];
const chineloFim = (f: number): V3 => (f < 312 ? [LADO, 1.35, -13] : [LADO + 0.07 * (f - 312), 1.35 + 0.19 * (f - 312), -13]);

// ==== PLANOS ==========================================================================================================================
const TIROS = [4, 14, 24];
const tiroEm = (f: number) => TIROS.map((q) => f - q).find((t) => t >= 0 && t < 8) ?? 9;

/** 1) caminha no meio dos tiros: vira papel vegetal só na hora em que o tiro passa */
const atravessar: Plano = {
  de: 0, ate: 36, nome: "atravessar", cam: (u) => entre(enquadrar([...corpo(138.7), ...corpo(144.4)], -69, 4, 50, -0.02), enquadrar([...corpo(138.7), ...corpo(143.4)], -64, 4, 50, -0.05), u),
  luz: (f) => { const t = tiroEm(f); return [{ pos: [139.8, 1.35, -12.4], cor: IV, raio: 6, k: t < 2 ? 2.2 : t < 5 ? 0.8 : 0 }]; },
  pinta: (c, f) => {
    const t = tiroEm(f), kv = t < 5 ? 1 : t < 8 ? (8 - t) / 3 : 0;
    c.lut(1, { x: 145.0 - 0.052 * f, z: -13, d: -1, a: andando((q) => q * 0.052), q: f, rosto: "entediado", modo: (g, cv, _i, k) => S.vegetal(g, cv, kv, f, "#c8f5ef", k * 1.9) });
    const i = c.lut(0, { x: 138.7, z: -13, d: 1, a: aponta(3, 10), q: f, rosto: "furioso" }), a = i.dedos[i.frente], b = c.pj([149, 1.2, -13.6]);
    for (const q of TIROS) { S.tiroComum(c.g, a, b, f - q, 20, IV, q); if (f - q >= 0 && f - q < 2) S.clarao(c.g, a[0], a[1], 190, IV, 1); }
  },
};
/** 2) de perto: carrega a esfera */
const carregar: Plano = {
  de: 36, ate: 61, nome: "carga", cam: (u) => ({ pos: mixV([140.5, 1.35, -10.3], [140.1, 1.35, -10.7], suave(u)), look: [139.1, 1.22, -13], fov: 42, roll: 0.02 + 0.03 * u }),
  luz: (f) => [{ pos: [139.5, 1.3, -12.6], cor: IV, raio: 7, k: 3 * u01(f, 38, 58) * (0.9 + 0.1 * Math.sin(f * 1.7)) }],
  pinta: (c, f) => {
    const k = u01(f, 37, 57), pr = c.pj([139.5, 1.25, -13]), m = c.pm([139, 1.2, -13]); S.clarao(c.g, pr[0], pr[1], 700, IV, 0.75 * k); cargaParticulas(c.g, pr[0], pr[1], 1.0 * m, k, f, { cor: "#ffd98a", n: 30 });
    const i = c.lut(0, { x: 138.7, z: -13, d: 1, a: carga(), q: f - 36, rosto: "furioso" }), p: P2 = [i.dedos[i.frente][0] + 0.12 * m, i.dedos[i.frente][1]];
    S.esferaAtomo(c.g, p[0], p[1], 0.17 * m, k, f, IV, f >= 59 ? 1 : 0);
  },
};
/** 3) dispara: estrela, anel, cone... e o escudo nasce no ponto do toque e vai sendo empurrado */
const disparar: Plano = {
  de: 61, ate: 83, nome: "disparo", cam: (u) => entre(enquadrar([...corpo(138.5), ...corpo(142.9, -13, 0.9)], -62, 4, 56, -0.06), enquadrar([...corpo(138.4), ...corpo(143.6, -13, 0.9)], -52, 4, 56, -0.02), u),
  luz: (f) => {
    const k = 1 - u01(f, 77, 83), x = ARRASTO(f);
    return [{ pos: [139.6, 1.3, -12.5], cor: IV, raio: 6, k: 3.2 * k }, { pos: [x - 1.2, 1.2, -12.5], cor: "#ffe0a0", raio: 6.5, k: f >= 63 ? 3.2 * k : 0 }, { pos: [x + 0.4, 1.0, -12.2], cor: DA, raio: 4, k: f >= 65 ? 1.4 : 0 }];
  },
  pinta: (c, f) => {
    const xd = ARRASTO(f), t = f - 61, al = c.pj([xd - CHEIO * 0.97, 1.16, -13]), cl = c.pj([140.6, 1.2, -13]), m = c.pm([138.9, 1.3, -13]);
    S.clarao(c.g, cl[0], cl[1], 800, IV, 0.7 * (1 - u01(f, 77, 83)));
    c.lut(1, { x: xd, z: -13, d: -1, a: parado(), q: f, rosto: "entediado" });
    const i = c.lut(0, { x: 138.6, z: -13, d: 1, a: { ...L.disparoFeixe({ segura: 16 }), eventos: [] }, q: t + 8, rosto: "gritando" });
    if (f >= 64) { const p = c.pj([xd + 0.2, CHAO, -13]); poeira(c.g, p[0], p[1], f - 64, { forca: 1.3, dir: 1, cor: "#b08a6a" }); }
    escudo(c, xd, f - 63, { bateria: 1, pressao: f >= 65 ? 0.9 * (1 - u01(f, 78, 83)) : 0 });
    S.disparo(c.g, i.dedos[i.frente], al, 0.24 * m, 0.3 * c.pm([xd, 1.2, -13]), IV, t, 15, { estrela: 0.75 * m });
    if (f >= 63 && f < 78) S.explosaoPequena(c.g, al[0], al[1], 2 + ((f - 63) % 4), 0.3 * c.pm([xd, 1.2, -13]), IV, f >> 1);
  },
};
/** 4) de perto: o Davi boceja atrás do escudo */
const tedio: Plano = {
  de: 83, ate: 96, nome: "tédio", cam: (u) => ({ pos: [141.9, 1.5, lerp(-10.55, -10.75, u)], look: [143.4, 1.32, -13], fov: 36 }),
  luz: (f) => [{ pos: [142.6, 1.3, -12.4], cor: DA, raio: 4, k: 1.6 * (1 - u01(f, 86, 96)) }],
  pinta: (c, f) => {
    c.lut(1, { x: 143.55, z: -13, d: -1, a: parado({ fwdL: f > 87 ? [70, 152] : [10, 20], handL: "relaxed" }), q: f, rosto: f > 86 ? "bocejo" : "entediado" });
    escudo(c, 143.55, f - 80, { bateria: 0.95 });
  },
};
/** 5) levanta UM dedo */
const umDedo: Plano = {
  de: 96, ate: 111, nome: "um dedo", cam: (u) => ({ pos: [141.4, 1.35, lerp(-9.9, -10.3, suave(u))], look: [143.0, 1.2, -13], fov: 40 }),
  luz: (f) => [{ pos: [142.7, 1.4, -12.6], cor: DA, raio: 4, k: 2.2 * u01(f, 104, 110) }],
  pinta: (c, f) => {
    const i = c.lut(1, { x: 143.55, z: -13, d: -1, a: dedo(), q: f - 96, rosto: "deadpan" }), p = i.dedos[i.frente], k = u01(f, 104, 109), m = c.pm([143, 1.3, -13]);
    if (k > 0) { S.clarao(c.g, p[0], p[1], 0.7 * m * k, DA, 0.9 * k); S.esferaAtomo(c.g, p[0] - 0.05 * m, p[1], 0.05 * m, k, f, DA); }
  },
};
/** 6) o vazio: nada acontece (a pausa antes da pancada) */
const vazio: Plano = {
  de: 111, ate: 119, nome: "vazio", cam: () => ({ pos: [140.6, 1.3, -10.2], look: [138.9, 1.2, -13], fov: 38 }), luz: () => [],
  pinta: (c, f) => { c.lut(0, { x: 138.5, z: -13, d: 1, a: parado({ fwdL: [34, 66], fwdR: [26, 74] }), q: f, rosto: "confuso" }); },
};
/** 7) atravessa o campo e o gol com cópias fantasma e bate no muro */
const voo: Plano = {
  de: 119, ate: 136, nome: "voo", cam: (_u, f) => ({ pos: [137.6, 1.5, -7.2], look: [lerp(137.0, 133.4, u01(f, 119, 126)), 1.2, -12.4], fov: 52, roll: 0.05 }),
  luz: (f) => [{ pos: [lerp(138, 133, u01(f, 119, 127)), 1.4, -11.8], cor: DA, raio: 6, k: f < 128 ? 3 : 2 * (1 - u01(f, 128, 134)) }],
  pinta: (c, f) => {
    const X = (q: number) => lerp(137.6, MURO + 0.35, u01(q, 119, 127)), Z = (q: number) => lerp(-13, MZ, u01(q, 119, 127)), Y = (q: number) => 0.4 * u01(q, 119, 127);
    if (f < 128) {
      if (f > 119) S.raioCone(c.g, c.pj([142, 1.35, -13]), c.pj([X(f) + 0.3, 1.3, Z(f)]), 30, 46, DA, 1 - 0.8 * u01(f, 121, 127), f, 4);
      const fantasma = (al: number) => (g: G, cv: HTMLCanvasElement) => { const h = S.telaLimpa(cv.width, cv.height, "fantasma"); h.drawImage(cv, 0, 0); h.globalCompositeOperation = "source-atop"; h.globalAlpha = 0.6; h.fillStyle = DA; h.fillRect(0, 0, cv.width, cv.height); S.colar(g, h.canvas, al); };
      for (let i = 3; i >= 0; i--) { const q = f - i * 1.3; if (i && q < 119) continue; c.lut(0, { x: X(q), z: Z(q), y: Y(q), d: 1, a: voando(), q: q - 119, rosto: "surpresaAssustada", rot: -20, passo: 1, semSombra: i > 0, modo: i ? fantasma(0.5 - i * 0.11) : undefined }); }
      if (f < 122) { const s: V3 = [138, 1.3, -13], p = c.pj(s); S.explosaoPequena(c.g, p[0], p[1], f - 119, 0.5 * c.pm(s), DA, 4); }
    } else c.lut(0, { x: MURO + 0.35, z: MZ, y: 0.42, d: 1, a: grudado(), q: 0, rosto: "tonto", semSombra: true });
    if (f >= 127) {
      const p = c.pj([MURO + 0.3, MY, MZ]), m = c.pm([MURO, MY, MZ]), ch = c.pj([MURO + 0.4, CHAO, MZ])[1]; anelChoque(c.g, p[0], p[1], f - 127, { raio: 1.9 * m, achatado: 1, cor: "#e8e0d0" });
      for (const s of [-1, 0, 1]) poeira(c.g, p[0] + s * 0.5 * m, ch, f - 127, { forca: 1.6, dir: s || 1, cor: "#b9ab9c", seed: 5 + s }); pedacos(c, f - 127);
    }
    trave(c, 133.2, -10.5);
  },
};
/** 8) grudado no muro, dentro do gol... e escorrega */
const gol: Plano = {
  de: 136, ate: 151, nome: "gol", cam: (u) => enquadrar([[132.6, 0.15, -12.9], [132.6, 0.15, -11.3], [132.6, 2.0, -12.1]], 62, 3, lerp(46, 43, u)),
  luz: () => [],
  pinta: (c, f) => { c.lut(0, { x: MURO + 0.35, z: MZ, y: 0.42 - 0.4 * u01(f, 143, 151, (x) => x * x), d: 1, a: grudado(), q: 0, rosto: "tonto", semSombra: true }); pedacos(c, f - 127); },
};
/** 9) raio contra raio: o ponto do encontro anda até quem perde */
const duelo = (de: number, ate: number, lado: boolean): Plano => ({
  de, ate, nome: "duelo",
  cam: (u) => (lado ? entre(enquadrar([...corpo(137.3, -12.6), ...corpo(142.6)], 60, 3, 58, 0.06), enquadrar([...corpo(137.3, -12.6), ...corpo(142.6)], 52, 3, 58, 0.12), u) : entre(enquadrar([...corpo(137.2, -12.6), ...corpo(142.6)], -60, 3, 58, -0.03), enquadrar([...corpo(137.2, -12.6), ...corpo(142.6)], -50, 3, 58, -0.08), u)),
  luz: (f) => [{ pos: [lerp(137.9, 141.9, S.pontoDisputa(f - 155, 45, 1)), 1.3, -12.2], cor: "#fff0c8", raio: 5, k: f >= 155 ? 3 : 0 }, { pos: [138.2, 1.3, -12.2], cor: IV, raio: 5, k: 2.2 }, { pos: [141.7, 1.3, -12.4], cor: DA, raio: 5, k: 2.2 }],
  pinta: (c, f) => {
    const p0 = c.pj([138.6, 1.3, -13]), p1 = c.pj([141.5, 1.3, -13]), t = f - 151; S.clarao(c.g, p0[0], p0[1], 620, IV, 0.55); S.clarao(c.g, p1[0], p1[1], 620, DA, 0.55);
    const D = () => c.lut(1, { x: DX, z: -13, d: -1, a: tremendo(DEDO, 0.4, 35), q: f, rosto: "serio" }), I = () => c.lut(0, { x: 137.4, z: -12.6, d: 1, a: tremendo(MIRA, 1, 33), q: f, rosto: "gritando" });
    const primeiro = lado ? I() : D(), segundo = lado ? D() : I(), i = lado ? primeiro : segundo, d = lado ? segundo : primeiro; // quem está mais longe primeiro
    const a = i.dedos[i.frente], b = d.dedos[d.frente], ma = c.pm([138, 1.3, -12.6]), mb = c.pm([142, 1.3, -13]), meio: P2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    if (t < 4) { const ate2 = (o: P2): P2 => (t < 3 ? [lerp(o[0], meio[0], 0.55), lerp(o[1], meio[1], 0.55)] : meio); S.disparo(c.g, a, ate2(a), 0.2 * ma, 0.2 * ma, IV, t, 9, { estrela: 0.6 * ma }); S.disparo(c.g, b, ate2(b), 0.2 * mb, 0.2 * mb, DA, t, 9, { estrela: 0.6 * mb }); }
    else S.raiosContra(c.g, a, b, 0.17 * ma, 0.2 * mb, IV, DA, S.pontoDisputa(f - 155, 45, 1), f);
  },
});
const esforco: Plano = {
  de: 176, ate: 188, nome: "esforço", cam: (u) => enquadrar([[137.15, 1.95, -12.6], [138.45, 0.95, -12.6]], 14, 2, lerp(36, 33, u), 0.06, [40, 480, 1060, 1400]),
  luz: (f) => [{ pos: [138.6, 1.35, -12.0], cor: f % 4 < 2 ? DA : "#fff0c8", raio: 4, k: 2.6 }],
  pinta: (c, f) => {
    const p = c.pj([139.0, 1.3, -12.6]), m = c.pm([138, 1.3, -12.6]); S.clarao(c.g, p[0], p[1], 900, DA, 0.7); const cb = c.pj([137.42, 1.2, -12.6]); linhasFoco(c.g, cb[0], cb[1], 1500, 0.5, f, { cor: "rgba(200,245,240,0.6)", vazio: 0.42 });
    const i = c.lut(0, { x: 137.4, z: -12.6, d: 1, a: tremendo(MIRA, 1.4, 33), q: f, rosto: "esforco" }), a = i.dedos[i.frente];
    S.raioCone(c.g, a, [a[0] + 1.4 * m, a[1] + 8], 0.2 * m, 0.26 * m, IV, 1, f, 3);
  },
};
/** 10) a explosão que abre por dentro */
const explode: Plano = {
  de: 200, ate: 222, nome: "explosão", cam: (u) => ({ pos: mixV([141.4, 1.5, -7.4], [141.2, 1.5, -7.7], u), look: [137.5, 1.2, -12.7], fov: 54 }),
  luz: (f) => [{ pos: [137.6, 1.4, -11.6], cor: "#ffab4a", raio: 10, k: 4 * (1 - u01(f, 206, 222)) }],
  pinta: (c, f) => {
    const o: V3 = [137.5, 1.15, -12.6], p = c.pj(o), m = c.pm(o), ch = c.pj([137.5, CHAO, -12.6])[1]; S.clarao(c.g, p[0], p[1], 3.4 * m, "#ff9a3a", 1 - u01(f, 208, 222));
    if (f > 213) c.lut(0, { x: 137.3, z: -12.6, d: 1, a: agachado(), q: f, rosto: "tonto", sujo: 0.5 });
    S.explosaoDentro(c.g, p[0], p[1], (f - 200) * 1.25, 1.35 * m, { seed: 6 }); for (const s of [-1, 1]) poeira(c.g, p[0] + s * m, ch, f - 202, { forca: 1.6, dir: s, cor: "#9a7a62", seed: s + 4 });
  },
};
/** 11) ele repara: o escudo falha e muda de cor */
const bateria: Plano = {
  de: 222, ate: 238, nome: "a bateria", cam: (u) => enquadrar([[DX - 1.2, 0, -13], [DX + 1.2, 0, -13], [DX, 2.1, -13]], lerp(-30, -34, u), 4, lerp(50, 46, u), 0, [60, 420, 1020, 1330]),
  luz: (f) => [{ pos: [DX, 1.1, -11.8], cor: "#a06bff", raio: 4.5, k: 1.5 + 0.7 * sorteio(81, f >> 2) }],
  pinta: (c, f) => { c.lut(1, { x: DX, z: -13, d: -1, a: parado({ fwdL: [34, 50], headPitch: -14 }), q: f, rosto: "preocupado" }); escudo(c, DX, 4, { bateria: lerp(0.8, 0.45, u01(f, 222, 234)), pressao: f % 8 < 5 ? 0.8 : 0.3 }); },
};
/** 12) tem uma ideia */
const ideia: Plano = {
  de: 238, ate: 251, nome: "ideia", cam: (u) => ({ pos: [138.9, 1.2, lerp(-10.2, -10.5, u)], look: [137.6, 1.05, -12.6], fov: 36 }), luz: () => [{ pos: [139.4, 1.4, -11.9], cor: "#a06bff", raio: 4, k: 1.1 }],
  pinta: (c, f) => { c.lut(0, { x: 137.3, z: -12.6, d: 1, a: f < 243 ? agachado() : parado({ lean: 8, fwdL: [24, 110], fwdR: [18, 100], handL: "fist", handR: "fist" }), q: f, rosto: f < 243 ? "curioso" : "planoMaligno", sujo: 0.45 }); },
};
/** 13) arremessos: 10 q cada, com a câmera trocando de lugar (sempre do mesmo lado da linha) */
const arremesso = ([o, q0, bat]: [Coisa, number, number], n: number): Plano => ({
  de: q0, ate: q0 + 10, nome: `joga ${o}`, cam: (u) => enquadrar([...corpo(138.2), ...corpo(DX, -13, 0.9)], [-64, 50, -54][n], [5, 2, 0][n], 58 - 2 * u, [-0.06, 0.08, -0.1][n]),
  luz: (f) => { const t = f - q0 - 5; return [{ pos: [141.2, 1.3, -12.2], cor: S.corBateria(DA, bat), raio: 5.5, k: t >= 0 ? 2.6 * (1 - t / 9) : 0.4 }]; },
  pinta: (c, f) => {
    const t = f - q0, D = () => { c.lut(1, { x: DX, z: -13, d: -1, a: parado({ lean: -4 * u01(t, 5, 7), fwdL: [60, 120], handL: "open" }), q: f, rosto: n ? "panico" : "preocupado" }); escudo(c, DX, t - 5, { bateria: bat, pressao: t >= 5 ? 0.9 - (t - 5) * 0.1 : 0.12 }); };
    const I = () => { const i = c.lut(0, { x: 138.2, z: -13, d: 1, a: { ...L.lancarOrbe(), eventos: [] }, q: 8 + t * 1.5, rosto: "gritando", sujo: 0.4, passo: 1 }); if (t < 2) { const p = i.palmas[i.palmas[0][1] < i.palmas[1][1] ? 0 : 1]; coisa(c.g, o, p[0], p[1], c.pm([138.2, 1.4, -13]), t * 0.4); } };
    if (n === 1) { I(); D(); } else { D(); I(); }
    const a: V3 = [139.0, 1.75, -13], b: V3 = [LADO, 1.1, -13], pb = c.pj(b), mb = c.pm(b);
    if (t >= 2) {
      const u = Math.min(1, (t - 1) / 4), volta = Math.max(0, t - 5), w: V3 = volta ? [b[0] - volta * 0.2, b[1] + volta * 0.12 - volta * volta * 0.03, -13] : mixV(a, b, u), p = c.pj(w), m = c.pm(w);
      if (!volta) { const r = c.pj(mixV(a, b, Math.max(0, u - 0.4))); c.g.save(); c.g.strokeStyle = "rgba(255,250,235,0.6)"; c.g.lineCap = "round"; c.g.lineWidth = 0.03 * m; for (const s of [-1, 0, 1]) { c.g.beginPath(); c.g.moveTo(r[0], r[1] + s * 0.1 * m); c.g.lineTo(p[0], p[1] + s * 0.07 * m); c.g.stroke(); } c.g.restore(); }
      coisa(c.g, o, p[0], p[1], m, t * 0.9);
    }
    if (t >= 5) { S.explosaoPequena(c.g, pb[0], pb[1], t - 5, 0.34 * mb, S.corBateria(DA, bat), n + 2); anelChoque(c.g, pb[0], pb[1], t - 5, { raio: 0.9 * mb, achatado: 1, cor: "#fff4e0" }); }
  },
});
const MAOS_PRA_CIMA = { fwdL: [60, 130], fwdR: [50, 120], handL: "open", handR: "open" };
/** 14) o chinelo: silêncio, bem devagar */
const chinelo: Plano = {
  de: 281, ate: 305, nome: "chinelo", cam: (_u, f) => { const x = lerp(139.4, 141.1, u01(f, 281, 305)); return { pos: [x - 0.2, 1.35, -11.1], look: [x + 0.12, 1.42, -13], fov: 40 }; },
  luz: () => [{ pos: [142.0, 1.2, -12.2], cor: "#ff3348", raio: 4, k: 1.4 }],
  pinta: (c, f) => {
    c.lut(1, { x: DX, z: -13, d: -1, a: parado(MAOS_PRA_CIMA), q: f, rosto: "panico" }); escudo(c, DX, 6, { bateria: 0.1, pressao: 0.6 });
    const u = u01(f, 281, 304), w: V3 = [lerp(139.2, LADO, u), 1.45 + 0.84 * u * (1 - u) - 0.1 * u, -13], p = c.pj(w); coisa(c.g, "chinelo", p[0], p[1], c.pm(w), f * 0.16);
  },
};
/** 15) encosta... pausa... e o escudo vira confete de papel */
const quebra: Plano = {
  de: 305, ate: 324, nome: "quebra", cam: (u) => enquadrar([[DX - 1.25, 0, -13], [DX + 1.2, 0, -13], [DX, 2.1, -13]], -20, 3, lerp(52, 49, u), 0.03, [80, 420, 1000, 1320]),
  luz: (f) => [{ pos: [142.3, 1.2, -12], cor: "#ff3348", raio: 6, k: f < 312 ? 1.6 + 0.8 * (f % 2) : 3.2 * (1 - u01(f, 312, 324)) }],
  pinta: (c, f) => {
    const p = c.pj([DX, ALT, -13]), m = c.pm([DX, ALT, -13]), w = chineloFim(f), q = c.pj(w);
    c.lut(1, { x: DX, z: -13, d: -1, a: parado(f < 312 ? MAOS_PRA_CIMA : { fwdL: [80, 110], fwdR: [70, 100], handL: "open", handR: "open", lean: -7 }), q: f, rosto: f < 312 ? "panico" : "choque" });
    if (f < 312) { escudo(c, DX, f - 305, { bateria: 0, pressao: 1 }); raioEletrico(c.g, q, [p[0] + 0.5 * m * Math.cos(f), p[1] - 0.9 * m], f, { cor: "#ff5a6a", larg: 7 }); }
    else S.cacosEscudo(c.g, p[0], p[1], CHEIO * m, f - 312, "#ff3348", c.pj([DX, CHAO, -13])[1]);
    coisa(c.g, "chinelo", q[0], q[1], c.pm(w), f < 312 ? -0.3 : f * 0.2);
  },
};
/** 16) silêncio: os dois parados, papelzinho caindo, o buraco em brasa, e o chinelo termina na cabeça */
const silencio: Plano = {
  de: 324, ate: 360, nome: "silêncio", cam: (u) => enquadrar([...corpo(138.2), ...corpo(DX, -13, 0.35, 2.0)], lerp(-60, -63, suave(u)), 6, 54),
  luz: (f) => [{ pos: [137.4, 0.4, -12.2], cor: "#ff7a2a", raio: 3.5, k: 1.5 + 0.2 * Math.sin(f * 0.6) }],
  pinta: (c, f) => {
    const p = c.pj([DX, ALT, -13]), m = c.pm([DX, ALT, -13]), i = c.lut(1, { x: DX, z: -13, d: -1, a: parado(), q: f, rosto: f < 341 ? "choque" : "deadpan" });
    S.cacosEscudo(c.g, p[0], p[1], CHEIO * m, f - 312, "#ff3348", c.pj([DX, CHAO, -13])[1]);
    c.lut(0, { x: 138.2, z: -13, d: 1, a: parado({ fwdL: [16, 34], fwdR: [10, 40] }), q: f + 9, rosto: f < 341 ? "surpresa" : "sorrisoNervoso", sujo: 0.4 });
    const ty = i.cabeca[1] + 0.06 * m, quica = f > 339 && f < 346 ? Math.sin(((f - 339) / 7) * Math.PI) * 0.06 * m : 0; coisa(c.g, "chinelo", i.cabeca[0], lerp(ty - 2.1 * m, ty, u01(f, 324, 339, (x) => x * x)) - quica, m, f < 339 ? f * 0.25 : 0.12);
  },
};
export const PLANOS: Plano[] = [atravessar, carregar, disparar, tedio, umDedo, vazio, voo, gol, duelo(151, 176, false), esforco, duelo(188, 200, true), explode, bateria, ideia, ...JOGA.map(arremesso), chinelo, quebra, silencio];

// ==== QUADRO ============================================================================================================================
export const planoEm = (f: number) => PLANOS.find((p) => f >= p.de && f < p.ate)!;
/** câmera do quadro (com o tremor), igual para o mundo 3D e para os bonecos */
export const camDe = (f: number): Cam3 => {
  const p = planoEm(f), c = p.cam((f - p.de) / Math.max(1, p.ate - p.de - 1), f), [dx, dy, r] = tremorTela(f, PANCADAS, { seed: 7 });
  const d = Math.hypot(c.look[0] - c.pos[0], c.look[1] - c.pos[1], c.look[2] - c.pos[2]), s = (2 * d * Math.tan((c.fov * Math.PI) / 360)) / SC_H; // px -> metros no foco
  return { ...c, look: [c.look[0] + dx * s, c.look[1] + dy * s, c.look[2]], roll: (c.roll ?? 0) + (r * Math.PI) / 180 };
};
export const luzesDe = (f: number) => planoEm(f).luz(f);
/** planos fechados (fundo mais desfocado; corpo cortado de propósito) */
export const PERTO = new Set(["carga", "tédio", "um dedo", "vazio", "esforço", "ideia", "chinelo"]);
/** avisos da revisão automática */
export const REVISAO_SCIFI: string[] = [];

export const desenharCena = (g: G, f: number, revisa = false) => {
  const cam = camDe(f), pl = planoEm(f);
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, SC_W, SC_H);
  camera.position.set(...cam.pos); camera.up.set(0, 1, 0); camera.lookAt(...cam.look); camera.fov = cam.fov; camera.updateProjectionMatrix(); camera.updateMatrixWorld();
  const foco = SC_H / 2 / Math.tan((cam.fov * Math.PI) / 360);
  const pj = (p: V3): P2 => { v.set(...p).project(camera); return [(v.x * 0.5 + 0.5) * SC_W, (0.5 - v.y * 0.5) * SC_H]; };
  const pm = (p: V3) => { v.set(...p).applyMatrix4(camera.matrixWorldInverse); return foco / Math.max(0.1, -v.z); };
  /** o ponto (com folga de r metros) está na frente da câmera? (o que fica atrás viraria um borrão gigante) */
  const naFrente = (p: V3, r: number) => { v.set(...p).applyMatrix4(camera.matrixWorldInverse); return -v.z > r + 0.2; };
  g.save(); g.translate(SC_W / 2, SC_H / 2); g.rotate(cam.roll ?? 0); g.translate(-SC_W / 2, -SC_H / 2); // a câmera gira para um lado, a imagem para o outro
  const M = g.getTransform(), dev = (p: P2): P2 => [M.a * p[0] + M.c * p[1] + M.e, M.b * p[0] + M.d * p[1] + M.f];
  const luzes: S.Luz2[] = pl.luz(f).map((l) => { const p = dev(pj(l.pos)); return { x: p[0], y: p[1], raio: l.raio * 0.85 * pm(l.pos), cor: l.cor, k: Math.min(1, l.k / 2.4) }; });
  const chao: Ctx["chao"] = (x, z, r, cor, seed = 1, al = 1) => {
    g.save(); g.globalAlpha = al; g.fillStyle = cor; g.beginPath();
    if (!naFrente([x, CHAO, z], r * 1.2)) { g.restore(); return; }
    for (let i = 0; i < 26; i++) { const a = (i / 26) * 6.283, rr = r * (0.86 + 0.24 * sorteio(seed, i)), p = pj([x + Math.cos(a) * rr, CHAO, z + Math.sin(a) * rr]); g.lineTo(p[0], p[1]); }
    g.closePath(); g.fill(); g.restore();
  };
  const lut: Ctx["lut"] = (quem, o) => {
    const p: V3 = [o.x, CHAO + (o.y ?? 0), o.z], [x, y] = pj(p), k = pm(p) / METRO;
    if (!o.semSombra) { g.save(); g.filter = "blur(5px)"; chao(o.x, o.z, 0.34, "#0c0a1c", 2, 0.5 / (1 + (o.y ?? 0) * 3)); g.restore(); }
    const h = S.telaLimpa(SC_W, SC_H, "camada"); h.setTransform(g.getTransform());
    const acao: Acao2 = o.rot ? { ...o.a, extra: (q, b) => { const e = o.a.extra?.(q, b) ?? {}; return { ...e, corpo: { ...e.corpo, rot: (e.corpo?.rot ?? 0) + o.rot! } }; } } : o.a;
    const i = desenharAcao(h, quem ? DAVI_SEM_LIMITE : IVOU, { acao, f: Math.max(0, o.q), x, chao: y, k, d: o.d, passo: o.passo ?? 2, sombra: false, semAura: true, semRaio: true, base: o.rosto ? { face: o.rosto } : undefined });
    if (o.sujo) {
      h.save(); h.setTransform(1, 0, 0, 1, 0, 0); h.globalCompositeOperation = "source-atop"; h.globalAlpha = o.sujo; h.fillStyle = "#3a2c30";
      h.filter = `blur(${Math.max(1, 7 * k).toFixed(1)}px)`; for (let n = 0; n < 44; n++) { const q = dev([i.centro[0] + (sorteio(70, n) - 0.5) * 380 * k, i.centro[1] + (sorteio(71, n) - 0.65) * 1000 * k]), w = (9 + 26 * sorteio(72, n)) * k; h.beginPath(); h.ellipse(q[0], q[1], w * 1.9, w * 0.6, -0.5 + sorteio(73, n) * 0.8, 0, 7); h.fill(); }
      h.restore();
    }
    S.marcarCentro(h.canvas, dev(i.centro));
    const pronto = S.luzGolpe(h.canvas, AMB, luzes, { fio: clamp(11 * k, 3, 14) });
    if (o.modo) o.modo(g, pronto, i, k); else S.colar(g, pronto);
    if (revisa && !PERTO.has(pl.nome) && pl.nome !== "voo") {
      const c = dev(i.cabeca), q = dev([x, y]), nome = quem ? "Davi" : "Ivou";
      if (c[0] < 60 || c[0] > SC_W - 60 || c[1] < 150) REVISAO_SCIFI.push(`q${f} ${pl.nome}: cabeça do ${nome} perto da borda (${c.map(Math.round)})`);
      if (q[1] > 1400) REVISAO_SCIFI.push(`q${f} ${pl.nome}: pés do ${nome} muito embaixo (${Math.round(q[1])})`);
    }
    return i;
  };
  const ctx: Ctx = { g, f, pj, pm, luzes, lut, chao, naFrente };
  estragos(ctx, f); pl.pinta(ctx, f); g.restore();
};
