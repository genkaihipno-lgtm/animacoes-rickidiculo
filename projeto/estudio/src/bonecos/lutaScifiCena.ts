// LUTA SCI-FI DE TESTE (12 s = 360 q a 30 fps): Ivou x Davi no campinho do mundo 3D do Ivou, à noite. Este arquivo é a
// CENA (roteiro de câmera, luz, poses e efeitos); o render (mundo 3D + tela 2D por cima) está em LutaScifi.tsx.
// História em uma linha: Ivou gasta tudo no escudo do Davi, voa longe, perde o duelo de raios, repara que o escudo muda de
// cor quando cansa... e derruba o resto da bateria com um chinelo.
// Regra do encaixe: mundo e bonecos usam a MESMA câmera (camDe). `pj` leva um ponto do mundo (metros) para a tela e `pm`
// diz quantos px vale 1 metro naquela distância, então o boneco fica do tamanho certo em qualquer ângulo.
import * as THREE from "three";
import { IVOU } from "../videos/ivou5/cast";
import { DAVI_CIBER, DAVI_SEM_LIMITE } from "../videos/davi9/cast";
import { Acao2, InfoDesenho, K, METRO, PF, desenharAcao } from "./acoesPlus";
import * as L from "./luta";
import * as S from "./efeitosScifi";
import { cargaParticulas, linhasFoco, raioEletrico } from "./efeitosLuta";
import { Impacto, anelChoque, poeira, sorteio, tremorTela } from "./efeitos2d";
import { andar, E } from "./movimento";
import { acaoViva, curvaColuna, entortar } from "./fluido";
import { clamp, lerp } from "./papel";
import type { NomeExpressao } from "./rosto";
import { Pose25, boneco25, esqueleto, sombra25 } from "./papel25";
import { chaves25, estrelas, infoDe, traduz } from "./ponte25";

type G = CanvasRenderingContext2D;
type P2 = [number, number];
/** v25 = os lutadores com esqueleto 3D (composição Luta25) e câmeras que andam mais em volta deles; false = a luta original */
export const MODO = { v25: false };
const ou = <T,>(antes: T, novo: T): T => (MODO.v25 ? novo : antes);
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

/** só no 2.5D: a câmera anda em volta da luta de az0 até az1, sempre com os pontos dentro da área segura */
const volta = (a: V3[], b: V3[], az0: number, az1: number, el: number, fov: number, r0: number, r1: number, u: number, caixa?: number[]): Cam3 =>
  enquadrar(a.map((p, i) => mixV(p, b[i], u)), lerp(az0, az1, u), el, fov, lerp(r0, r1, u), caixa);
/** só no 2.5D: câmera numa roda em volta de um ponto (metros, graus) */
const roda = (o: V3, az: number, d: number, alt: number, fov: number, roll = 0): Cam3 => ({ pos: [o[0] + Math.sin((az * Math.PI) / 180) * d, alt, o[2] + Math.cos((az * Math.PI) / 180) * d], look: o, fov, roll });

// ---- contexto de desenho de um quadro -----------------------------------------------------------------------------------------
type OpLut = {
  x: number; z: number; y?: number; d: 1 | -1; a: Acao2; q: number; rosto?: NomeExpressao; rot?: number;
  /** fuligem 0..1 (estrago que fica) */
  sujo?: number; passo?: number; semSombra?: boolean; /** respiração e troca de peso: 0 nada, 1 normal, 2 ofegante */ vida?: number;
  modo?: (g: G, c: HTMLCanvasElement, i: InfoDesenho, k: number) => void;
  /** só no 2.5D: pose própria do boneco novo, por cima da traduzida */ p25?: Partial<Pose25>;
};
type Ctx = {
  g: G; f: number; pj: (p: V3) => P2; pm: (p: V3) => number; luzes: S.Luz2[];
  lut: (quem: 0 | 1, o: OpLut) => InfoDesenho;
  chao: (x: number, z: number, r: number, cor: string, seed?: number, al?: number) => void;
  naFrente: (p: V3, r: number) => boolean;
};
// ---- ações próprias da cena ------------------------------------------------------------------------------------------------------
const parado = (x = {}): Acao2 => ({ nome: "parado", dur: 400, chaves: [K(0, PF({ legR: [7, 0.06], legL: [6, 0.04], fwdL: [4, 10], fwdR: [-2, 6], ...x }))] });
type Pz = Parameters<typeof PF>[0];
const A = (nome: string, ...ch: [number, Pz, Parameters<typeof K>[2]?, ((x: number) => number)?][]): Acao2 => ({ nome, dur: 400, chaves: ch.map(([q, p, c, e]) => K(q, PF({ legR: [7, 0.06], legL: [6, 0.04], headPitch: 0, headTilt: 0, ...p }), c, undefined, e)) });
/** tiros com os dois braços, um de cada vez: recolhe o ombro, pisa à frente, estica, leva o coice. Tiro no q 4 + 10n */
const aponta = (): Acao2 => {
  const ch: Parameters<typeof A>[1][] = [[0, { lean: -6, fwdL: [-40, 60], fwdR: [60, 100], handL: "point", handR: "point", legR: [16, 0.3], legL: [20, 0.2] }, { x: -60 }]];
  for (let i = 0; i < 3; i++) {
    const q = i * 10 + 3, L1 = i % 2 === 0, tiro: [number, number] = [90, 90], puxa: [number, number] = [-52, 48], coice: [number, number] = [112, 128], x = i * 62, m = { handL: "point", handR: "point" } as const;
    ch.push([q, { ...m, lean: 17, fwdL: L1 ? tiro : puxa, fwdR: L1 ? puxa : tiro, legR: [32, 0.42], legL: [32, 0.05], headTilt: 4 }, { x }, E.inCubic]);
    ch.push([q + 2, { ...m, lean: -9, fwdL: L1 ? coice : puxa, fwdR: L1 ? puxa : coice, legR: [28, 0.2], legL: [28, 0.3], headTilt: -6 }, { x: x - 16 }, E.outQuad]);
    ch.push([q + 6, { ...m, lean: -3, fwdL: L1 ? [30, 80] : [-10, 70], fwdR: L1 ? [-10, 70] : [30, 80], legR: [12, 0.45], legL: [16, 0.15] }, { x: x + 24 }, E.inOut]);
  }
  ch.push([40, { lean: 6, fwdL: [20, 70], fwdR: [30, 90] }]);
  return A("aponta", ...ch);
};
/** carga: abre os braços num arco por cima, junta a energia, afunda, leva para trás do quadril e começa a empurrar */
const carga = (): Acao2 => {
  const a = A("carga",
    [0, { lean: -10, fwdL: [150, 170], fwdR: [140, 165], handL: "open", handR: "open", legR: [14, 0.1], legL: [14, 0.1], headPitch: 10 }],
    [6, { lean: 12, fwdL: [82, 96], fwdR: [70, 100], handL: "open", handR: "open", legR: [28, 0.45], legL: [28, 0.2] }, { x: 20 }, E.inOut],
    [12, { lean: 4, fwdL: [56, 100], fwdR: [46, 106], handL: "open", handR: "open", legR: [30, 0.6], legL: [30, 0.4] }, { x: 0 }, E.inOut],
    [21, { lean: -18, fwdL: [8, 86], fwdR: [-4, 92], handL: "open", handR: "open", legR: [36, 0.35], legL: [30, 0.75], headPitch: -8 }, { x: -70 }, E.inOut],
    [25, { lean: 2, fwdL: [50, 88], fwdR: [40, 92], handL: "open", handR: "open", legR: [40, 0.6], legL: [34, 0.2] }, { x: -20 }, E.inCubic]);
  return { ...a, extra: (q) => ({ pose: { lean: (sorteio(31, q >> 1) - 0.5) * q * 0.16, fwdL: [0, (sorteio(33, q >> 1) - 0.5) * q * 0.4] } }) };
};
/** solta tudo: estica com o corpo inteiro, é empurrado para trás, os braços sobem, e no fim murcha */
const solta = (): Acao2 => {
  const a = A("solta",
    [0, { lean: -16, fwdL: [20, 86], fwdR: [8, 92], handL: "open", handR: "open", legR: [34, 0.3], legL: [30, 0.7] }, { x: -50 }],
    [3, { lean: 24, fwdL: [92, 92], fwdR: [80, 96], handL: "open", handR: "open", legR: [42, 0.62], legL: [38, 0] }, { x: 34 }, E.outQuad],
    [9, { lean: 6, fwdL: [94, 98], fwdR: [80, 104], handL: "open", handR: "open", legR: [36, 0.3], legL: [36, 0.3] }, { x: -20 }, E.inOut],
    [19, { lean: -12, fwdL: [98, 106], fwdR: [84, 112], handL: "open", handR: "open", legR: [34, 0.12], legL: [40, 0.55], headPitch: -6 }, { x: -110 }, E.inOut],
    [23, { lean: 26, fwdL: [42, 30], fwdR: [30, 22], handL: "relaxed", handR: "relaxed", legR: [22, 0.4], legL: [22, 0.3], headPitch: -16 }, { x: -90 }, E.inOut],
    [28, { lean: 34, fwdL: [34, 10], fwdR: [26, 8], handL: "relaxed", handR: "relaxed", legR: [20, 0.5], legL: [20, 0.4], headPitch: -20 }, { x: -90 }]);
  return { ...a, extra: (q) => ({ pose: q > 2 && q < 20 ? { lean: (sorteio(51, q) - 0.5) * 6, fwdL: [(sorteio(52, q) - 0.5) * 7, (sorteio(53, q) - 0.5) * 9] } : {} }) };
};
const DEDO = PF({ lean: 1, fwdL: [88, 92], fwdR: [-2, 6], handL: "point", legR: [9, 0.08], legL: [8, 0.05] });
/** rebola o ombro, sobe o braço num arco grande, mira com UM dedo e relaxa o quadril */
const dedo = (): Acao2 => A("dedo",
  [0, { lean: 6, fwdL: [12, 30], fwdR: [-6, 10], handL: "fist", headTilt: 6 }], [3, { lean: -9, fwdL: [-46, -20], fwdR: [10, 30], handL: "fist", legR: [10, 0.2], legL: [12, 0.02], headTilt: -8 }, { x: -14 }, E.inOut],
  [7, { lean: 8, fwdL: [128, 150], fwdR: [-26, 20], handL: "point", legR: [20, 0.16], legL: [14, 0], headTilt: 5 }, { x: 24 }, E.inOut], [10, { lean: 3, fwdL: [86, 90], fwdR: [-14, 40], handL: "point", legR: [18, 0.1], legL: [12, 0.02] }, { x: 16 }, E.outQuad],
  [15, { lean: -5, fwdL: [90, 94], fwdR: [-20, 64], handL: "point", handR: "fist", legR: [16, 0.05], legL: [10, 0.12], headTilt: -5 }, { x: 8 }]);
/** bocejo com o corpo todo: puxa o ar e cresce, segura, murcha */
const bocejo = (): Acao2 => A("bocejo",
  [0, { lean: 3, fwdL: [8, 16], fwdR: [0, 12] }], [3, { lean: 7, fwdL: [30, 90], fwdR: [-10, 30], lift: 5, headPitch: -8 }],
  [8, { lean: -15, fwdL: [74, 156], fwdR: [-50, 20], handL: "relaxed", handR: "fist", lift: -12, headPitch: 20, headTilt: -8 }, { sy: 1.03 }, E.inOut], [14, { lean: 10, fwdL: [40, 120], fwdR: [6, 14], handL: "relaxed", lift: 5, headPitch: -12, headTilt: 5 }, { sy: 0.98 }, E.inOut]);
/** nada acontece: procura o golpe, dá de ombros, coça */
const cade = (): Acao2 => A("cade", [0, { lean: 10, fwdL: [44, 84], fwdR: [34, 84], legR: [18, 0.3], legL: [16, 0.2], headPitch: -10 }], [4, { lean: -6, fwdL: [28, 104], fwdR: [20, 110], handL: "open", handR: "open", legR: [12, 0.05], legL: [12, 0.1], headTilt: -12, headPitch: 8 }, undefined, E.inOut], [8, { lean: 4, fwdL: [36, 120], fwdR: [30, 126], handL: "open", handR: "open", legR: [12, 0.1], legL: [12, 0.05], headTilt: 10 }, undefined, E.inOut]);
/** arremessado: dobra em volta da pancada e depois braços e pernas ficam para trás, batendo */
const voando = (): Acao2 => ({
  ...A("voando", [0, { lean: 6, fwdL: [40, 70], fwdR: [30, 60], handL: "open", handR: "open" }], [1, { lean: 40, fwdL: [96, 104], fwdR: [84, 96], handL: "open", handR: "open", legR: [66, 0.1], legL: [-40, 0.1], headPitch: -24 }, { rot: 0, sx: 0.9 }], [5, { lean: 22, fwdL: [108, 100], fwdR: [80, 84], handL: "open", handR: "open", legR: [74, 0.15], legL: [-58, 0.1], headPitch: -20 }, { rot: -16, sx: 1.06 }], [9, { lean: -10, fwdL: [150, 160], fwdR: [120, 140], handL: "open", handR: "open", legR: [50, 0.4], legL: [-20, 0.4] }, { rot: -34 }]),
  extra: (q) => ({ pose: { fwdL: [Math.sin(q * 1.7) * 16, Math.sin(q * 1.7 - 1) * 24], fwdR: [Math.sin(q * 1.7 + 2) * 16, Math.sin(q * 1.7 + 1) * 24], legR: [Math.sin(q * 1.5) * 10, 0], legL: [Math.sin(q * 1.5 + 2) * 10, 0] } }),
});
/** bate e amassa, treme, tenta se soltar, um braço cai, o outro cai, escorrega. q 0 = batida */
/** 2.5D: dobrado em volta da pancada, voando de costas com braços e pernas ficando para trás */
const voando25 = (q: number): Partial<Pose25> => {
  const b = (n: number) => Math.sin(q * 1.7 + n) * 14, P = chaves25([
    [0, { frente: 8, y: -20, lx: 40, ly: -120, lz: 190, rx: 40, ry: -140, rz: 170, lFrente: 60, rFrente: 30, lSobe: 0, rSobe: 0, cabFrente: -10 }],
    [2, { frente: 46, y: -60, lx: 70, ly: 20, lz: 260, rx: 80, ry: -10, rz: 250, lFrente: 250, rFrente: 290, lSobe: 190, rSobe: 130, cabFrente: 24 }],
    [5, { frente: 30, y: -70, lx: 120, ly: 60, lz: 230, rx: 130, ry: 30, rz: 220, lFrente: 280, rFrente: 250, lSobe: 250, rSobe: 180, cabFrente: 14 }],
    [8, { frente: -12, y: -40, lx: 190, ly: 120, lz: 60, rx: 190, ry: 100, rz: 80, lFrente: 190, rFrente: 120, lSobe: 120, rSobe: 60, cabFrente: -14 }]], q);
  return { ...P, torcao: b(0) * 0.6, cabGiro: 0, lPunho: 0, rPunho: 0, lAponta: 0, rAponta: 0, lPalma: 0.5, rPalma: 0.5, lAbre: 70 + b(1), rAbre: 70 + b(2), ly: P.ly! + b(3), ry: P.ry! + b(4) };
};
/** 2.5D: estatelado no muro, de frente para o campo; os membros caem um de cada vez */
const grudado25 = (q: number): Partial<Pose25> => ({
  torcao: 0, cabGiro: 0, lPunho: 0, rPunho: 0, lAponta: 0, rAponta: 0, lPalma: 0, rPalma: 0, ...chaves25([
    [0, { frente: -16, y: -30, lx: 150, ly: 40, lz: 60, rx: 150, ry: 40, rz: 60, lFrente: 60, rFrente: 60, lSobe: 60, rSobe: 60, lAbre: 70, rAbre: 70, cabFrente: -26, cabLado: 0, lado: 0 }],
    [2, { frente: 0, y: -8, lx: 200, ly: 170, lz: 6, rx: 200, ry: 170, rz: 6, lFrente: 10, rFrente: 10, lSobe: 16, rSobe: 16, lAbre: 170, rAbre: 170, cabFrente: -14 }],
    [8, { lx: 214, ly: 130, rx: 214, ry: 130, cabLado: -14, cabFrente: 0, lado: 0 }], [12, { cabLado: 13, lado: 6, rx: 200, ry: 90, lFrente: 40, lSobe: 50, lAbre: 120 }],
    [15, { cabLado: -12, lado: -6, lx: 190, ly: 160, rFrente: 46, rSobe: 60, rAbre: 110, lSobe: 10 }], [18, { cabLado: 15, lado: 8, rx: 60, ry: -230, rz: 30, rSobe: 10 }],
    [21, { cabLado: -16, cabFrente: 14, lado: -7, rx: 40, ry: -262, lx: 150, ly: 200 }], [25, { cabLado: 4, cabFrente: 24, lado: 3, frente: 10, lx: 70, ly: -210, lz: 40, lFrente: 60, rFrente: 50 }]], q),
});
/** 2.5D, no fim: depois da chinelada ele vira para a câmera (a cabeça primeiro), dá de ombros e mostra o sorriso amarelo */
const disfarca25 = (q: number): Partial<Pose25> | undefined => {
  if (q < 17) return undefined;
  const u = (a: number, b: number) => u01(q, a, b, suave), so = (a: number, b: number) => 34 * Math.sin(Math.PI * u01(q, a, b)), v = u(19, 27), k = u(22, 29);
  return { giro: 90 - 130 * v, torcao: 0, cabGiro: -50 * u(17, 20) * (1 - v), peL: 90 - 130 * u(19, 24), peR: 90 - 130 * u(22, 27), lSobe: so(19, 24), rSobe: so(22, 27), lFrente: 0, rFrente: 0, lAbre: 46, rAbre: 46, frente: 2, cabFrente: -2,
    lx: lerp(30, 112, k), rx: lerp(30, 112, k), ly: lerp(-230, -78, k), ry: lerp(-230, -78, k), lz: lerp(60, 96, k), rz: lerp(60, 96, k), lPunho: 0.1, rPunho: 0.1, lPalma: -0.9 * k, rPalma: -0.9 * k, cabLado: 10 * k, lado: 4 * k };
};
const G0 = { turn: 0.1, armL: [112, 34], armR: [112, 34], handL: "open", handR: "open", legL: [26, 0.1], legR: [26, 0.1], lean: 0, lift: 0, headTilt: 0, headPitch: 0 } as Pz;
const grudado = (): Acao2 => ({
  nome: "grudado", dur: 400, chaves: [K(0, { ...G0, armL: [70, 10], armR: [70, 10] }, { sx: 1.22, sy: 0.84 }), K(1, { ...G0, armL: [134, 20], armR: [134, 20], legL: [40, 0.1], legR: [40, 0.1] }, { sx: 1.3, sy: 0.8 }), K(3, G0, { sx: 1, sy: 1 }), K(9, { ...G0, headTilt: -14 }), K(12, { ...G0, headTilt: 12, lean: 5, armR: [100, 50], legL: [18, 0.5] }),
    K(15, { ...G0, headTilt: -10, lean: -6, armL: [104, 60], armR: [118, 20], legR: [16, 0.55] }, undefined, undefined, E.inOut), K(18, { ...G0, headTilt: 14, lean: 8, armR: [26, 10], armL: [124, 30], legL: [22, 0.2] }, undefined, undefined, E.inCubic), K(21, { ...G0, headTilt: -16, headPitch: -14, lean: -7, armR: [14, 4], armL: [138, 30] }, undefined, undefined, E.inOut), K(24, { ...G0, headPitch: -22, lean: 4, armR: [40, 30], armL: [150, 10], legL: [34, 0.3], legR: [34, 0.3] }, { sy: 1.05 })],
});
/** depois da explosão: tosse ajoelhado, olha para cima, pula de pé com a ideia e esfrega as mãos. q 0 = quadro 213 */
const CHAO_POSE = { lean: 26, fwdL: [40, 60], fwdR: [20, 50], legR: [62, 1], legL: [30, 1], handL: "relaxed", handR: "fist" } as Pz;
const recupera = (): Acao2 => A("recupera",
  [0, { ...CHAO_POSE, lean: 38, headPitch: -20 }, { chao: 1 }], [3, { ...CHAO_POSE, lean: 18, fwdL: [60, 140] }], [5, { ...CHAO_POSE, lean: 36, fwdL: [54, 136], headPitch: -18 }], [7, { ...CHAO_POSE, lean: 20, fwdL: [60, 140] }], [9, { ...CHAO_POSE, lean: 34, fwdL: [50, 100], headPitch: -16 }],
  [24, { ...CHAO_POSE, lean: 30, headPitch: -16 }], [27, { ...CHAO_POSE, lean: 10, headPitch: 14, fwdL: [30, 60] }, undefined, E.inOut], [29, { ...CHAO_POSE, lean: 30, headPitch: 4, fwdL: [-30, 10], fwdR: [-34, 10] }, { chao: 1 }, E.inOut],
  [32, { lean: -8, fwdL: [130, 160], fwdR: [110, 150], handL: "point", handR: "fist", legR: [12, 0], legL: [12, 0], lift: -26, headPitch: 10 }, { chao: 0, sy: 1.05 }, E.outCubic], [34, { lean: 8, fwdL: [60, 120], fwdR: [50, 116], handL: "fist", handR: "fist", legR: [16, 0.35], legL: [14, 0.25], lift: 4 }, { sy: 0.97 }, E.inQuad],
  [36, { lean: 14, fwdL: [44, 108], fwdR: [30, 92], handL: "open", handR: "fist", legR: [14, 0.25], legL: [14, 0.2], headPitch: -6 }, { sy: 1 }], [38, { lean: 10, fwdL: [32, 92], fwdR: [44, 110], handL: "open", handR: "fist", legR: [14, 0.2], legL: [14, 0.25], headPitch: -6 }]);
/** duelo do Ivou. q 0 = quadro 151: estica, empurra em duas arrancadas, perde força, escorrega, é dobrado até o joelho */
const dueloIvou = (): Acao2 => {
  const b = { handL: "open", handR: "fist" } as const, a = A("dueloI",
    [0, { ...b, lean: -14, fwdL: [24, 84], fwdR: [4, 90], legR: [28, 0.3], legL: [30, 0.6] }, { x: -50 }], [3, { ...b, lean: 20, fwdL: [90, 92], fwdR: [62, 104], legR: [38, 0.5], legL: [34, 0] }, { x: 20 }, E.outQuad],
    [8, { ...b, lean: 2, fwdL: [90, 96], fwdR: [50, 110], legR: [26, 0.25], legL: [32, 0.4] }, { x: -10 }, E.inOut], [12, { ...b, lean: 25, fwdL: [92, 90], fwdR: [80, 96], legR: [44, 0.62], legL: [40, 0] }, { x: 60 }, E.inOut], [17, { ...b, lean: 6, fwdL: [90, 96], fwdR: [60, 110], legR: [30, 0.3], legL: [36, 0.35] }, { x: 34 }, E.inOut],
    [21, { ...b, lean: 24, fwdL: [92, 90], fwdR: [86, 92], legR: [44, 0.6], legL: [42, 0] }, { x: 70 }, E.inOut], [27, { ...b, lean: 12, fwdL: [92, 94], fwdR: [84, 100], legR: [40, 0.5], legL: [40, 0.15], headPitch: -8 }, { x: 40 }, E.inOut], [36, { ...b, lean: -12, fwdL: [94, 104], fwdR: [80, 118], legR: [32, 0.15], legL: [38, 0.7], headPitch: 6 }, { x: -20 }, E.inOut],
    [42, { ...b, lean: 4, fwdL: [96, 100], fwdR: [84, 110], legR: [40, 0.75], legL: [34, 0.75] }, { x: -36 }, E.inOut], [48, { ...b, lean: -22, fwdL: [112, 124], fwdR: [100, 130], legR: [46, 0.9], legL: [30, 0.95], headPitch: 12 }, { x: -60 }, E.inOut]);
  return { ...a, extra: (q) => ({ pose: q > 3 ? { lean: (sorteio(33, q) - 0.5) * (3 + q * 0.06), fwdL: [(sorteio(34, q) - 0.5) * 5, (sorteio(36, q) - 0.5) * 8] } : {} }) };
};
/** duelo do Davi: estica o dedo sem pressa, troca o peso, mão na cintura, e no fim empurra de verdade com um passo */
const dueloDavi = (): Acao2 => A("dueloD",
  [0, { lean: -5, fwdL: [40, 100], fwdR: [0, 10], handL: "point" }], [4, { lean: 7, fwdL: [88, 92], fwdR: [-20, 10], handL: "point", legR: [16, 0.15], legL: [14, 0] }, { x: 14 }, E.outQuad], [11, { lean: -6, fwdL: [90, 96], fwdR: [-28, 62], handL: "point", handR: "fist", legR: [14, 0.04], legL: [10, 0.16], headTilt: -8 }, { x: 0 }, E.inOut],
  [20, { lean: 3, fwdL: [88, 90], fwdR: [-26, 64], handL: "point", handR: "fist", legR: [16, 0.14], legL: [10, 0.02], headTilt: 7 }, { x: 8 }, E.inOut], [34, { lean: -4, fwdL: [90, 94], fwdR: [-26, 64], handL: "point", handR: "fist", headTilt: -4 }, { x: 0 }, E.inOut], [38, { lean: -12, fwdL: [78, 104], fwdR: [10, 60], handL: "point", handR: "fist", legR: [10, 0.25], legL: [18, 0.2] }, { x: -20 }, E.inOut],
  [43, { lean: 18, fwdL: [90, 90], fwdR: [-56, -20], handL: "point", handR: "open", legR: [36, 0.45], legL: [30, 0] }, { x: 60 }, E.inCubic], [49, { lean: 14, fwdL: [90, 92], fwdR: [-44, 0], handL: "point", handR: "open", legR: [34, 0.4], legL: [30, 0.04] }, { x: 50 }]);
/** arrastado para trás dentro do escudo, com as mãos no bolso: escorrega, se equilibra */
const arrastado = (): Acao2 => A("arrastado", [0, { lean: 0, fwdL: [4, 10], fwdR: [0, 8] }], [3, { lean: 0, fwdL: [4, 10], fwdR: [0, 8] }], [6, { lean: 22, fwdL: [54, 70], fwdR: [40, 60], legR: [26, 0], legL: [8, 0.4], headPitch: -14 }, undefined, E.outQuad], [12, { lean: 13, fwdL: [22, 34], fwdR: [12, 26], legR: [22, 0.02], legL: [8, 0.3] }, undefined, E.inOut], [19, { lean: -4, fwdL: [4, 14], fwdR: [-6, 10], legR: [8, 0.1], legL: [8, 0] }, undefined, E.inOut], [23, { lean: 0, fwdL: [2, 10], fwdR: [-2, 8] }]);
/** o escudo falha: leva um susto, olha a mão, dá tapinhas, sacode */
const conserta = (): Acao2 => A("conserta", [0, { lean: 4, fwdL: [30, 60], fwdR: [4, 14] }], [2, { lean: -12, fwdL: [60, 120], fwdR: [40, 110], handL: "open", handR: "open", headPitch: 12, lift: -8 }, undefined, E.outQuad], [6, { lean: 12, fwdL: [40, 96], fwdR: [20, 90], handL: "open", handR: "fist", headPitch: -20, legR: [12, 0.15] }, undefined, E.inOut],
  [8, { lean: 10, fwdL: [44, 92], fwdR: [60, 120], handL: "open", handR: "fist", headPitch: -18 }], [10, { lean: 15, fwdL: [38, 88], fwdR: [32, 84], handL: "open", handR: "fist", headPitch: -22 }, undefined, E.inQuad], [12, { lean: 10, fwdL: [44, 92], fwdR: [62, 124], handL: "open", handR: "fist", headPitch: -18 }], [14, { lean: 16, fwdL: [36, 86], fwdR: [32, 84], handL: "open", handR: "fist", headPitch: -22 }, undefined, E.inQuad], [17, { lean: -4, fwdL: [70, 130], fwdR: [60, 120], handL: "open", handR: "open" }]);
/** leva a pancada no escudo no q 5: dobra para trás, cambaleia um passo, volta à guarda */
const segura = (n: number): Acao2 => A("segura", [0, { lean: 10, fwdL: [66, 110], fwdR: [50, 110], handL: "open", handR: "open", legR: [18, 0.3], legL: [18, 0.15] }], [4, { lean: 14, fwdL: [78, 120], fwdR: [66, 126], handL: "open", handR: "open", legR: [22, 0.4], legL: [20, 0.1] }],
  [6, { lean: -18 - n * 4, fwdL: [104, 150], fwdR: [90, 150], handL: "open", handR: "open", legR: [34, 0.05], legL: [20, 0.6], headPitch: -12 }, { x: -36 - n * 12 }, E.outQuad], [10, { lean: 6, fwdL: [60, 110], fwdR: [50, 104], handL: "open", handR: "open", legR: [18, 0.3], legL: [22, 0.3] }, { x: -24 }, E.inOut]);
/** arremesso de corpo inteiro: solta no q 3, o braço atravessa, a perna de trás passa à frente */
const joga = (): Acao2 => A("joga", [0, { lean: -24, fwdL: [196, 226], fwdR: [70, 80], handL: "hold", handR: "open", legR: [44, 0.5], legL: [16, 0.35], headPitch: 6 }, { x: -60 }], [1, { lean: -16, fwdL: [186, 220], fwdR: [80, 84], handL: "hold", handR: "open", legR: [42, 0.2], legL: [26, 0.2] }, { x: -30 }],
  [3, { lean: 20, fwdL: [112, 104], fwdR: [-10, 20], handL: "open", handR: "open", legR: [40, 0.55], legL: [36, 0] }, { x: 40 }, E.inQuad], [5, { lean: 36, fwdL: [20, -16], fwdR: [-60, -20], handL: "relaxed", handR: "open", legR: [38, 0.7], legL: [48, 0.1], headPitch: 14 }, { x: 70 }, E.outQuad], [10, { lean: 12, fwdL: [20, 60], fwdR: [-10, 40], handL: "relaxed", legR: [22, 0.3], legL: [24, 0.15] }, { x: 50 }, E.inOut]);
/** chute de corpo inteiro: pé na bola no q 2,5; o corpo deita para trás e a perna sobe */
const chuta = (): Acao2 => A("chuta", [0, { lean: 10, fwdL: [74, 90], fwdR: [-50, -20], handL: "open", handR: "open", legR: [-46, 0.8], legL: [6, 0.2] }, { x: -50 }], [1, { lean: 6, fwdL: [50, 70], fwdR: [-40, -10], handL: "open", handR: "open", legR: [-24, 0.7], legL: [8, 0.15] }, { x: -30 }],
  [3, { lean: -12, fwdL: [-30, 0], fwdR: [60, 80], handL: "open", handR: "open", legR: [50, 0.05], legL: [4, 0.15] }, { x: 0 }, E.inQuad], [5, { lean: -24, fwdL: [-56, -20], fwdR: [96, 110], handL: "open", handR: "open", legR: [84, 0], legL: [4, 0.05], lift: -10, headPitch: 8 }, { x: 10 }, E.outQuad], [10, { lean: 8, fwdL: [20, 50], fwdR: [10, 50], handL: "open", handR: "open", legR: [26, 0.3], legL: [20, 0.1], lift: 0 }, { x: 30 }, E.inOut]);
/** lixeira: duas mãos acima da cabeça, arqueia inteiro para trás e chicoteia */
const jogaDuas = (): Acao2 => A("jogaDuas", [0, { lean: -28, fwdL: [196, 200], fwdR: [188, 196], handL: "open", handR: "open", legR: [30, 0.4], legL: [26, 0.7], lift: 4 }, { x: -50 }], [1, { lean: -22, fwdL: [190, 198], fwdR: [184, 194], handL: "open", handR: "open", legR: [34, 0.2], legL: [26, 0.4] }, { x: -30 }],
  [3, { lean: 18, fwdL: [124, 112], fwdR: [116, 108], handL: "open", handR: "open", legR: [40, 0.4], legL: [34, 0], lift: -14 }, { x: 40 }, E.inQuad], [5, { lean: 42, fwdL: [44, 20], fwdR: [34, 10], handL: "open", handR: "open", legR: [40, 0.75], legL: [44, 0.1] }, { x: 70 }, E.outQuad], [10, { lean: 26, fwdL: [30, 20], fwdR: [24, 14], handL: "relaxed", handR: "relaxed", legR: [24, 0.5], legL: [24, 0.3], headPitch: -12 }, { x: 60 }, E.inOut]);
/** o chinelo encosta (q 0 = 305): se encolhe cada vez mais; no q 7 o escudo estoura e ele é jogado para trás, gira os braços e para duro */
const estoura = (): Acao2 => A("estoura", [0, { lean: -6, fwdL: [66, 130], fwdR: [56, 124], handL: "open", handR: "open", legR: [14, 0.2], legL: [12, 0.2] }], [6, { lean: 16, fwdL: [84, 156], fwdR: [78, 156], handL: "open", handR: "open", legR: [20, 0.6], legL: [18, 0.55], headPitch: -16 }, { sy: 0.97 }, E.inOut],
  [8, { lean: -28, fwdL: [150, 170], fwdR: [136, 160], handL: "open", handR: "open", legR: [48, 0.1], legL: [10, 0.7], lift: -24, headPitch: 14 }, { x: -60, sy: 1.04 }, E.outQuad], [11, { lean: -14, fwdL: [60, 40], fwdR: [160, 190], handL: "open", handR: "open", legR: [12, 0.5], legL: [30, 0.2], lift: 0 }, { x: -86, sy: 1 }, E.inOut], [14, { lean: 14, fwdL: [150, 180], fwdR: [40, 30], handL: "open", handR: "open", legR: [26, 0.2], legL: [12, 0.4] }, { x: -70 }, E.inOut], [19, { lean: -3, fwdL: [70, 96], fwdR: [60, 90], handL: "open", handR: "open", legR: [12, 0.1], legL: [12, 0.1] }, { x: -76 }, E.inOut]);
/** fim do Davi (q 0 = 324): braços descem, olha para cima, o chinelo bate no q 15 e ele amassa; volta e suspira */
const levaChinelo = (): Acao2 => A("levaChinelo", [0, { lean: -3, fwdL: [66, 92], fwdR: [56, 86], handL: "open", handR: "open" }, { x: -76 }], [7, { lean: 2, fwdL: [16, 28], fwdR: [6, 20] }, { x: -76 }, E.inOut], [12, { lean: -7, fwdL: [10, 24], fwdR: [0, 14], headPitch: 22 }, undefined, E.inOut], [15, { lean: -7, fwdL: [10, 24], fwdR: [0, 14], headPitch: 22 }],
  [16, { lean: 8, fwdL: [44, 70], fwdR: [36, 64], handL: "open", handR: "open", legR: [14, 0.45], legL: [14, 0.45], lift: 12, headPitch: -18 }, { sy: 0.94 }], [20, { lean: -2, fwdL: [4, 10], fwdR: [-2, 8], lift: -4 }, { sy: 1 }, E.inOut], [26, { lean: -4, fwdL: [6, 10], fwdR: [-2, 6], lift: -9, headPitch: 8 }, undefined, E.inOut], [34, { lean: 9, fwdL: [12, 8], fwdR: [6, 4], lift: 6, headPitch: -14 }, undefined, E.inOut]);
/** fim do Ivou (q 0 = 324): ofegante, acompanha o chinelo subindo e caindo, se encolhe na batida, dá de ombros */
const disfarca = (): Acao2 => A("disfarca", [0, { lean: 24, fwdL: [34, 20], fwdR: [28, 16], legR: [18, 0.35], legL: [18, 0.25], headPitch: 4 }], [6, { lean: 4, fwdL: [16, 34], fwdR: [10, 40], headPitch: 16, legR: [10, 0.1], legL: [10, 0.08] }, undefined, E.inOut], [14, { lean: 6, fwdL: [24, 70], fwdR: [16, 60], headPitch: 4 }, undefined, E.inOut],
  [16, { lean: -12, fwdL: [66, 140], fwdR: [60, 136], handL: "open", handR: "open", legR: [14, 0.3], legL: [14, 0.3], lift: -5 }, { x: -20 }, E.outQuad], [23, { lean: -4, fwdL: [34, 110], fwdR: [30, 112], handL: "open", handR: "open", lift: -8, headTilt: 8 }, undefined, E.inOut], [29, { lean: 2, fwdL: [44, 118], fwdR: [38, 120], handL: "open", handR: "open", lift: -10, headTilt: -10 }, undefined, E.inOut], [35, { lean: -3, fwdL: [-10, 20], fwdR: [-14, 14], headTilt: -6 }, undefined, E.inOut]);
const MEDO = (): Acao2 => A("medo", [0, { lean: -5, fwdL: [60, 130], fwdR: [50, 120], handL: "open", handR: "open" }], [12, { lean: -12, fwdL: [70, 140], fwdR: [64, 136], handL: "open", handR: "open", legR: [14, 0.2], legL: [14, 0.2] }], [24, { lean: -6, fwdL: [66, 130], fwdR: [56, 124], handL: "open", handR: "open", legR: [14, 0.2], legL: [12, 0.2] }]);
/** andar malandro: o passo da biblioteca com o tronco jogando para os lados e desviando o ombro a cada tiro */
const andando = (dist: (q: number) => number): Acao2 => ({ nome: "andando", dur: 400, chaves: [K(0, { turn: 0, lift: 0, lean: 0, headTilt: 0 })], extra: (q) => {
  const t = tiroEm(q), de = t < 8 ? Math.sin((Math.min(t + 2, 8) / 8) * Math.PI) : 0, p = andar(dist(q), "normal", 1);
  return { pose: { ...p, lean: (p.lean ?? 0) - 12 * de + 3 * Math.sin(dist(q) * 4.5), headTilt: (p.headTilt ?? 0) + 7 * de } };
} });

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
  de: 0, ate: 36, nome: "atravessar", cam: (u, f) => ou<(u: number, f: number) => Cam3>((u) => entre(enquadrar([...corpo(138.7), ...corpo(144.4)], -69, 4, 50, -0.02), enquadrar([...corpo(138.7), ...corpo(143.4)], -64, 4, 50, -0.05), u),
    (q) => volta([...corpo(138.7), ...corpo(144.4)], [...corpo(138.8), ...corpo(143.4)], -76, -62, 4, 50, -0.02, -0.07, suave(q)))(u, f),
  luz: (f) => { const t = tiroEm(f); return [{ pos: [139.8, 1.35, -12.4], cor: IV, raio: 6, k: t < 2 ? 2.2 : t < 5 ? 0.8 : 0 }]; },
  pinta: (c, f) => {
    const t = tiroEm(f), kv = t < 5 ? 1 : t < 8 ? (8 - t) / 3 : 0;
    c.lut(1, { x: 145.0 - 0.052 * f, z: -13, d: -1, a: andando((q) => q * 0.052), q: f, rosto: "entediado", modo: (g, cv, _i, k) => S.vegetal(g, cv, kv, f, "#c8f5ef", k * 1.9) });
    const i = c.lut(0, { x: 138.7, z: -13, d: 1, a: aponta(), q: f, rosto: "furioso" }), a = i.dedos[i.frente], b = c.pj([149, 1.2, -13.6]);
    for (const q of TIROS) { S.tiroComum(c.g, a, b, f - q, 20, IV, q); if (f - q >= 0 && f - q < 2) S.clarao(c.g, a[0], a[1], 190, IV, 1); }
  },
};
/** 2) de perto: carrega a esfera */
const carregar: Plano = {
  de: 36, ate: 61, nome: "carga", cam: (u, f) => ou<(u: number, f: number) => Cam3>((u) => ({ pos: mixV([140.5, 1.35, -10.3], [140.1, 1.35, -10.7], suave(u)), look: [lerp(139.1, 138.95, suave(u)), 1.22, -13], fov: lerp(43, 47, suave(u)), roll: 0.02 + 0.03 * u }),
    (q) => roda([lerp(139.05, 138.95, q), 1.2, -13], lerp(74, 18, suave(q)), lerp(3.9, 2.5, suave(Math.min(1, q * 1.6))), 1.35, 45, 0.02 + 0.05 * q))(u, f),
  luz: (f) => [{ pos: [139.5, 1.3, -12.6], cor: IV, raio: 7, k: 3 * u01(f, 38, 58) * (0.9 + 0.1 * Math.sin(f * 1.7)) }],
  pinta: (c, f) => {
    const k = u01(f, 37, 57), pr = c.pj([139.5, 1.25, -13]), m = c.pm([139, 1.2, -13]); S.clarao(c.g, pr[0], pr[1], 700, IV, 0.75 * k); cargaParticulas(c.g, pr[0], pr[1], 1.0 * m, k, f, { cor: "#ffd98a", n: 30 });
    const i = c.lut(0, { x: 138.7, z: -13, d: 1, a: carga(), q: f - 36, vida: 0.5, rosto: f < 55 ? "furioso" : "gritando" }), de = i.dedos[i.frente], pa = i.palmas[i.frente], l = Math.hypot(de[0] - pa[0], de[1] - pa[1]) || 1, p: P2 = [de[0] + ((de[0] - pa[0]) / l) * 0.1 * m, de[1] + ((de[1] - pa[1]) / l) * 0.1 * m];
    S.esferaAtomo(c.g, p[0], p[1], 0.17 * m, k, f, IV, f >= 59 ? 1 : 0);
  },
};
/** 3) dispara: estrela, anel, cone... e o escudo nasce no ponto do toque e vai sendo empurrado */
const disparar: Plano = {
  de: 61, ate: 83, nome: "disparo", cam: (u, f) => ou<(u: number, f: number) => Cam3>((u) => entre(enquadrar([...corpo(138.5), ...corpo(142.9, -13, 0.9)], -62, 4, 56, -0.06), enquadrar([...corpo(138.4), ...corpo(143.6, -13, 0.9)], -52, 4, 56, -0.02), u),
    (q) => volta([...corpo(138.5), ...corpo(142.9, -13, 0.9)], [...corpo(138.4), ...corpo(143.6, -13, 0.9)], -70, -60, 4, 56, -0.06, 0, q))(u, f),
  luz: (f) => {
    const k = 1 - u01(f, 77, 83), x = ARRASTO(f);
    return [{ pos: [139.6, 1.3, -12.5], cor: IV, raio: 6, k: 3.2 * k }, { pos: [x - 1.2, 1.2, -12.5], cor: "#ffe0a0", raio: 6.5, k: f >= 63 ? 3.2 * k : 0 }, { pos: [x + 0.4, 1.0, -12.2], cor: DA, raio: 4, k: f >= 65 ? 1.4 : 0 }];
  },
  pinta: (c, f) => {
    const xd = ARRASTO(f), t = f - 61, al = c.pj([xd - CHEIO * 0.97, 1.16, -13]), cl = c.pj([140.6, 1.2, -13]), m = c.pm([138.9, 1.3, -13]);
    S.clarao(c.g, cl[0], cl[1], 800, IV, 0.7 * (1 - u01(f, 77, 83)));
    c.lut(1, { x: xd, z: -13, d: -1, a: arrastado(), q: f - 61, rosto: "entediado" });
    const i = c.lut(0, { x: 138.6, z: -13, d: 1, a: solta(), q: t + 2, vida: t > 16 ? 2 : 0, rosto: t > 16 ? "tonto" : "gritando" });
    if (f >= 64) { const p = c.pj([xd + 0.2, CHAO, -13]); poeira(c.g, p[0], p[1], f - 64, { forca: 1.3, dir: 1, cor: "#b08a6a" }); }
    escudo(c, xd, f - 63, { bateria: 1, pressao: f >= 65 ? 0.9 * (1 - u01(f, 78, 83)) : 0 });
    S.disparo(c.g, i.dedos[i.frente], al, 0.24 * m, 0.3 * c.pm([xd, 1.2, -13]), IV, t, 15, { estrela: 0.75 * m });
    if (f >= 63 && f < 78) S.explosaoPequena(c.g, al[0], al[1], 2 + ((f - 63) % 4), 0.3 * c.pm([xd, 1.2, -13]), IV, f >> 1);
  },
};
/** 4) de perto: o Davi boceja atrás do escudo */
const tedio: Plano = {
  de: 83, ate: 96, nome: "tédio", cam: (u, f) => ou<(u: number, f: number) => Cam3>((u) => ({ pos: [141.9, 1.5, lerp(-10.55, -10.75, u)], look: [143.4, 1.32, -13], fov: 36 }),
    (q) => roda([143.45, 1.3, -13], lerp(-62, -38, q), lerp(2.9, 2.6, q), 1.45, 38))(u, f),
  luz: (f) => [{ pos: [142.6, 1.3, -12.4], cor: DA, raio: 4, k: 1.6 * (1 - u01(f, 86, 96)) }],
  pinta: (c, f) => {
    c.lut(1, { x: 143.55, z: -13, d: -1, a: bocejo(), q: f - 83, rosto: f > 86 ? "bocejo" : "entediado" });
    escudo(c, 143.55, f - 80, { bateria: 0.95 });
  },
};
/** 5) levanta UM dedo */
const umDedo: Plano = {
  de: 96, ate: 111, nome: "um dedo", cam: (u, f) => ou<(u: number, f: number) => Cam3>((u) => ({ pos: [141.4, 1.35, lerp(-9.9, -10.3, suave(u))], look: [143.0, 1.2, -13], fov: 40 }),
    (q) => ({ pos: mixV([140.9, 1.5, -11.0], [141.75, 1.6, -11.75], suave(q)), look: mixV([143.2, 1.2, -13], [143.12, 1.36, -13], suave(q)), fov: 46 }))(u, f),
  luz: (f) => [{ pos: [142.7, 1.4, -12.6], cor: DA, raio: 4, k: 2.2 * u01(f, 104, 110) }],
  pinta: (c, f) => {
    const i = c.lut(1, { x: 143.55, z: -13, d: -1, a: dedo(), p25: { rTam: 1 + 0.3 * u01(f, 102, 107) }, q: f - 96 + 1, rosto: "deadpan" }), p = i.dedos[i.frente], k = u01(f, 104, 109), m = c.pm([143, 1.3, -13]);
    if (k > 0) { S.clarao(c.g, p[0], p[1], 0.7 * m * k, DA, 0.9 * k); S.esferaAtomo(c.g, p[0] - ou(0.05, 0.07) * m, p[1], ou(0.05, 0.035) * m, k, f, DA); }
  },
};
/** 6) o vazio: nada acontece (a pausa antes da pancada) */
const vazio: Plano = {
  de: 111, ate: 119, nome: "vazio", cam: (u, f) => ou<(u: number, f: number) => Cam3>(() => ({ pos: [140.6, 1.3, -10.2], look: [138.9, 1.2, -13], fov: 38 }),
    (q) => roda([138.65, 1.15, -13], lerp(48, 40, q), 3.1, 1.6, 40))(u, f), luz: () => [],
  pinta: (c, f) => { c.lut(0, { x: 138.5, z: -13, d: 1, a: cade(), q: f - 111, vida: 2, rosto: "confuso" }); },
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
      for (let i = 3; i >= 0; i--) { const q = f - i * 1.3; if (i && q < 119) continue; c.lut(0, { x: X(q), z: Z(q), y: Y(q), d: 1, a: voando(), p25: voando25(q - 119), q: q - 119, rosto: "surpresaAssustada", vida: 0, semSombra: i > 0, modo: i ? fantasma(0.5 - i * 0.11) : undefined }); }
      if (f < 122) { const s: V3 = [138, 1.3, -13], p = c.pj(s); S.explosaoPequena(c.g, p[0], p[1], f - 119, 0.5 * c.pm(s), DA, 4); }
    } else c.lut(0, { x: MURO + 0.35, z: MZ, y: 0.42, d: 1, a: grudado(), p25: grudado25(f - 128), q: f - 128, vida: 0, rosto: "tonto", semSombra: true });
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
  pinta: (c, f) => { c.lut(0, { x: MURO + 0.35, z: MZ, y: 0.42 - 0.4 * u01(f, 143, 151, (x) => x * x), d: 1, a: grudado(), p25: grudado25(f - 128), q: f - 128, vida: 0.6, rosto: "tonto", semSombra: true }); pedacos(c, f - 127); },
};
/** 9) raio contra raio: o ponto do encontro anda até quem perde */
const duelo = (de: number, ate: number, lado: boolean): Plano => ({
  de, ate, nome: "duelo",
  cam: (u) => MODO.v25 ? volta([...corpo(137.3, -12.6), ...corpo(142.6)], [...corpo(137.3, -12.6), ...corpo(142.6)], lado ? 66 : -64, lado ? 60 : -57, lado ? 3 : 13, 58, lado ? 0.06 : -0.03, lado ? 0.12 : -0.08, u) : (lado ? entre(enquadrar([...corpo(137.3, -12.6), ...corpo(142.6)], 60, 3, 58, 0.06), enquadrar([...corpo(137.3, -12.6), ...corpo(142.6)], 52, 3, 58, 0.12), u) : entre(enquadrar([...corpo(137.2, -12.6), ...corpo(142.6)], -60, 3, 58, -0.03), enquadrar([...corpo(137.2, -12.6), ...corpo(142.6)], -50, 3, 58, -0.08), u)),
  luz: (f) => [{ pos: [lerp(137.9, 141.9, S.pontoDisputa(f - 155, 45, 1)), 1.3, -12.2], cor: "#fff0c8", raio: 5, k: f >= 155 ? 3 : 0 }, { pos: [138.2, 1.3, -12.2], cor: IV, raio: 5, k: 2.2 }, { pos: [141.7, 1.3, -12.4], cor: DA, raio: 5, k: 2.2 }],
  pinta: (c, f) => {
    const p0 = c.pj([138.6, 1.3, -13]), p1 = c.pj([141.5, 1.3, -13]), t = f - 151; S.clarao(c.g, p0[0], p0[1], 620, IV, 0.55); S.clarao(c.g, p1[0], p1[1], 620, DA, 0.55);
    const D = () => c.lut(1, { x: DX, z: -13, d: -1, a: dueloDavi(), q: f - 151 + 1, rosto: f > 190 ? "determinado" : "serio" }), I = () => c.lut(0, { x: 137.4, z: -12.6, d: 1, a: dueloIvou(), q: f - 151 + 1, vida: 0.4, rosto: f > 188 ? "panico" : "gritando" });
    const primeiro = lado ? I() : D(), segundo = lado ? D() : I(), i = lado ? primeiro : segundo, d = lado ? segundo : primeiro; // quem está mais longe primeiro
    const a = i.dedos[i.frente], b = d.dedos[d.frente], ma = c.pm([138, 1.3, -12.6]), mb = c.pm([142, 1.3, -13]), meio: P2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    if (t < 4) { const ate2 = (o: P2): P2 => (t < 3 ? [lerp(o[0], meio[0], 0.55), lerp(o[1], meio[1], 0.55)] : meio); S.disparo(c.g, a, ate2(a), 0.2 * ma, 0.2 * ma, IV, t, 9, { estrela: 0.6 * ma }); S.disparo(c.g, b, ate2(b), 0.2 * mb, 0.2 * mb, DA, t, 9, { estrela: 0.6 * mb }); }
    else S.raiosContra(c.g, a, b, 0.17 * ma, 0.2 * mb, IV, DA, S.pontoDisputa(f - 155, 45, 1), f);
  },
});
const esforco: Plano = {
  de: 176, ate: 188, nome: "esforço", cam: (u, f) => ou<(u: number, f: number) => Cam3>((u) => enquadrar([[137.15, 1.95, -12.6], [138.45, 0.95, -12.6]], 14, 2, lerp(36, 33, u), 0.06, [40, 480, 1060, 1400]),
    (q) => roda([137.75, 1.25, -12.6], lerp(52, 34, q), lerp(2.7, 2.4, q), 1.15, 44, 0.08))(u, f),
  luz: (f) => [{ pos: [138.6, 1.35, -12.0], cor: f % 4 < 2 ? DA : "#fff0c8", raio: 4, k: 2.6 }],
  pinta: (c, f) => {
    const p = c.pj([139.0, 1.3, -12.6]), m = c.pm([138, 1.3, -12.6]); S.clarao(c.g, p[0], p[1], 900, DA, 0.7); const cb = c.pj([137.42, 1.2, -12.6]); linhasFoco(c.g, cb[0], cb[1], 1500, 0.5, f, { cor: "rgba(200,245,240,0.6)", vazio: 0.42 });
    const i = c.lut(0, { x: 137.4, z: -12.6, d: 1, a: dueloIvou(), q: f - 151 + 1, vida: 0.4, rosto: "esforco" }), a = i.dedos[i.frente];
    S.raioCone(c.g, a, [a[0] + 1.4 * m, a[1] + 8], 0.2 * m, 0.26 * m, IV, 1, f, 3);
  },
};
/** 10) a explosão que abre por dentro */
const explode: Plano = {
  de: 200, ate: 222, nome: "explosão", cam: (u) => ({ pos: mixV([141.4, 1.5, -7.4], [141.2, 1.5, -7.7], u), look: [137.5, 1.2, -12.7], fov: 54 }),
  luz: (f) => [{ pos: [137.6, 1.4, -11.6], cor: "#ffab4a", raio: 10, k: 4 * (1 - u01(f, 206, 222)) }],
  pinta: (c, f) => {
    const o: V3 = [137.5, 1.15, -12.6], p = c.pj(o), m = c.pm(o), ch = c.pj([137.5, CHAO, -12.6])[1]; S.clarao(c.g, p[0], p[1], 3.4 * m, "#ff9a3a", 1 - u01(f, 208, 222));
    if (f > 213) c.lut(0, { x: 137.3, z: -12.6, d: 1, a: recupera(), q: f - 213, vida: 1.5, rosto: "tonto", sujo: 0.5 });
    S.explosaoDentro(c.g, p[0], p[1], (f - 200) * 1.25, 1.35 * m, { seed: 6 }); for (const s of [-1, 1]) poeira(c.g, p[0] + s * m, ch, f - 202, { forca: 1.6, dir: s, cor: "#9a7a62", seed: s + 4 });
  },
};
/** 11) ele repara: o escudo falha e muda de cor */
const bateria: Plano = {
  de: 222, ate: 238, nome: "a bateria", cam: (u, f) => ou<(u: number, f: number) => Cam3>((u) => enquadrar([[DX - 1.2, 0, -13], [DX + 1.2, 0, -13], [DX, 2.1, -13]], lerp(-30, -34, u), 4, lerp(50, 46, u), 0, [60, 420, 1020, 1330]),
    (q) => enquadrar([[DX - 1.2, 0, -13], [DX + 1.2, 0, -13], [DX, 2.1, -13]], lerp(-58, -22, suave(q)), 4, lerp(50, 46, q), 0, [60, 420, 1020, 1330]))(u, f),
  luz: (f) => [{ pos: [DX, 1.1, -11.8], cor: "#a06bff", raio: 4.5, k: 1.5 + 0.7 * sorteio(81, f >> 2) }],
  pinta: (c, f) => { c.lut(1, { x: DX, z: -13, d: -1, a: conserta(), q: f - 222, rosto: "preocupado" }); escudo(c, DX, 4, { bateria: lerp(0.8, 0.45, u01(f, 222, 234)), pressao: f % 8 < 5 ? 0.8 : 0.3 }); },
};
/** 12) tem uma ideia */
const ideia: Plano = {
  de: 238, ate: 251, nome: "ideia", cam: (u, f) => ou<(u: number, f: number) => Cam3>((u) => ({ pos: [138.9, 1.2, lerp(-10.2, -10.5, u)], look: [137.6, 1.05, -12.6], fov: 36 }),
    (q) => roda([137.5, 1.02, -12.6], lerp(62, 26, suave(q)), lerp(3.1, 3.5, q), 1.5, 40))(u, f), luz: () => [{ pos: [139.4, 1.4, -11.9], cor: "#a06bff", raio: 4, k: 1.1 }],
  pinta: (c, f) => { c.lut(0, { x: 137.3, z: -12.6, d: 1, a: recupera(), q: f - 213, rosto: f < 243 ? "curioso" : "planoMaligno", sujo: 0.45 }); },
};
/** 13) arremessos: 10 q cada, com a câmera trocando de lugar (sempre do mesmo lado da linha) */
const arremesso = ([o, q0, bat]: [Coisa, number, number], n: number): Plano => ({
  de: q0, ate: q0 + 10, nome: `joga ${o}`, cam: (u) => enquadrar([...corpo(138.2), ...corpo(DX, -13, 0.9)], ou([-64, -44, -56], [-68 + 8 * u, 66 - 6 * u, -56 - 8 * u])[n], [5, 2, 0][n], ou(58, [58, 42, 56][n]) - 2 * u, [-0.06, 0.08, -0.1][n]),
  luz: (f) => { const t = f - q0 - 5; return [{ pos: [141.2, 1.3, -12.2], cor: S.corBateria(DA, bat), raio: 5.5, k: t >= 0 ? 2.6 * (1 - t / 9) : 0.4 }]; },
  pinta: (c, f) => {
    const t = f - q0, D = () => { c.lut(1, { x: DX, z: -13, d: -1, a: segura(n), q: t, rosto: n ? "panico" : "preocupado" }); escudo(c, DX, t - 5, { bateria: bat, pressao: t >= 5 ? 0.9 - (t - 5) * 0.1 : 0.12 }); };
    const I = () => { const i = c.lut(0, { x: 138.2, z: -13, d: 1, a: [joga, chuta, jogaDuas][n](), q: t, vida: 0.4, rosto: "gritando", sujo: 0.4 }); if (t < 3 && n !== 1) { const p = i.palmas, m: P2 = n ? [(p[0][0] + p[1][0]) / 2, (p[0][1] + p[1][1]) / 2 - 0.2 * c.pm([138.2, 1.4, -13])] : p[p[0][1] < p[1][1] ? 0 : 1]; coisa(c.g, o, m[0], m[1], c.pm([138.2, 1.4, -13]), n ? -0.5 + t * 0.35 : t * 0.4); } };
    if (MODO.v25 && n === 1) { I(); D(); } else { D(); I(); } // quem está mais longe da câmera primeiro
    const a: V3 = n === 1 ? [138.85, 0.2, -13] : [139.0, 1.6, -13], b: V3 = [LADO, 1.1, -13], pb = c.pj(b), mb = c.pm(b);
    if (n === 1 && t < 2) { const p = c.pj(a); coisa(c.g, o, p[0], p[1], c.pm(a), 0); }
    if (t >= (n === 1 ? 2 : 3)) {
      const u = Math.min(1, n === 1 ? (t - 1) / 4 : (t - 2) / 3), volta = Math.max(0, t - 5), w: V3 = volta ? [b[0] - volta * 0.2, b[1] + volta * 0.12 - volta * volta * 0.03, -13] : mixV(a, b, u), p = c.pj(w), m = c.pm(w);
      if (!volta) { const r = c.pj(mixV(a, b, Math.max(0, u - 0.4))); c.g.save(); c.g.strokeStyle = "rgba(255,250,235,0.6)"; c.g.lineCap = "round"; c.g.lineWidth = 0.03 * m; for (const s of [-1, 0, 1]) { c.g.beginPath(); c.g.moveTo(r[0], r[1] + s * 0.1 * m); c.g.lineTo(p[0], p[1] + s * 0.07 * m); c.g.stroke(); } c.g.restore(); }
      coisa(c.g, o, p[0], p[1], m, t * 0.9);
    }
    if (t >= 5) { S.explosaoPequena(c.g, pb[0], pb[1], t - 5, 0.34 * mb, S.corBateria(DA, bat), n + 2); anelChoque(c.g, pb[0], pb[1], t - 5, { raio: 0.9 * mb, achatado: 1, cor: "#fff4e0" }); }
  },
});
/** 14) o chinelo: silêncio, bem devagar */
const chinelo: Plano = {
  de: 281, ate: 305, nome: "chinelo", cam: (u, f) => ou<(u: number, f: number) => Cam3>((_u, f) => { const x = lerp(139.4, 141.1, u01(f, 281, 305)); return { pos: [x - 0.2, 1.35, -11.1], look: [x + 0.12, 1.42, -13], fov: 40 }; },
    (_q, n) => { const x = lerp(139.2, LADO, u01(n, 281, 304)), k = suave(u01(n, 281, 305)); return { pos: [x - lerp(1.3, 1.05, k), 1.92, -12.78], look: [x + 1.0, 1.28, -12.98], fov: 50, roll: -0.04 }; })(u, f),
  luz: () => [{ pos: [142.0, 1.2, -12.2], cor: "#ff3348", raio: 4, k: 1.4 }],
  pinta: (c, f) => {
    c.lut(1, { x: DX, z: -13, d: -1, a: MEDO(), q: f - 281, vida: 1.6, rosto: "panico" }); escudo(c, DX, 6, { bateria: 0.1, pressao: 0.6 });
    const u = u01(f, 281, 304), w: V3 = [lerp(139.2, LADO, u), 1.45 + 0.84 * u * (1 - u) - 0.1 * u, -13], p = c.pj(w); coisa(c.g, "chinelo", p[0], p[1], c.pm(w), f * 0.16);
  },
};
/** 15) encosta... pausa... e o escudo vira confete de papel */
const quebra: Plano = {
  de: 305, ate: 324, nome: "quebra", cam: (u, f) => ou<(u: number, f: number) => Cam3>((u) => enquadrar([[DX - 1.25, 0, -13], [DX + 1.2, 0, -13], [DX, 2.1, -13]], -20, 3, lerp(52, 49, u), 0.03, [80, 420, 1000, 1320]),
    (q) => enquadrar([[DX - 1.25, 0, -13], [DX + 1.2, 0, -13], [DX, 2.1, -13]], lerp(-62, 8, suave(q)), 3, 52, 0.03, [80, 420, 1000, 1320]))(u, f),
  luz: (f) => [{ pos: [142.3, 1.2, -12], cor: "#ff3348", raio: 6, k: f < 312 ? 1.6 + 0.8 * (f % 2) : 3.2 * (1 - u01(f, 312, 324)) }],
  pinta: (c, f) => {
    const p = c.pj([DX, ALT, -13]), m = c.pm([DX, ALT, -13]), w = chineloFim(f), q = c.pj(w);
    c.lut(1, { x: DX, z: -13, d: -1, a: estoura(), q: f - 305, vida: 0.6, rosto: f < 312 ? "panico" : "choque" });
    if (f < 312) { escudo(c, DX, f - 305, { bateria: 0, pressao: 1 }); raioEletrico(c.g, q, [p[0] + 0.5 * m * Math.cos(f), p[1] - 0.9 * m], f, { cor: "#ff5a6a", larg: 7 }); }
    else S.cacosEscudo(c.g, p[0], p[1], CHEIO * m, f - 312, "#ff3348", c.pj([DX, CHAO, -13])[1]);
    coisa(c.g, "chinelo", q[0], q[1], c.pm(w), f < 312 ? -0.3 : f * 0.2);
  },
};
/** 16) silêncio: os dois parados, papelzinho caindo, o buraco em brasa, e o chinelo termina na cabeça */
const silencio: Plano = {
  de: 324, ate: 360, nome: "silêncio", cam: (u, f) => ou<(u: number, f: number) => Cam3>((u) => enquadrar([...corpo(138.2), ...corpo(DX, -13, 0.35, 2.0)], lerp(-60, -63, suave(u)), 6, 54),
    (q) => volta([...corpo(138.2), ...corpo(DX, -13, 0.35, 2.0)], [...corpo(138.2), ...corpo(DX, -13, 0.35, 2.0)], -66, -61, 6, 54, 0, 0, suave(q)))(u, f),
  luz: (f) => [{ pos: [137.4, 0.4, -12.2], cor: "#ff7a2a", raio: 3.5, k: 1.5 + 0.2 * Math.sin(f * 0.6) }],
  pinta: (c, f) => {
    const p = c.pj([DX, ALT, -13]), m = c.pm([DX, ALT, -13]), i = c.lut(1, { x: DX, z: -13, d: -1, a: levaChinelo(), q: f - 324, rosto: f < 341 ? "choque" : "deadpan" });
    S.cacosEscudo(c.g, p[0], p[1], CHEIO * m, f - 312, "#ff3348", c.pj([DX, CHAO, -13])[1]);
    c.lut(0, { x: 138.2, z: -13, d: 1, a: disfarca(), p25: disfarca25(f - 324), q: f - 324, vida: f < 339 ? 1.8 : 1, rosto: f < 341 ? "surpresa" : "sorrisoNervoso", sujo: 0.4 });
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
  const suja = (h: G, i: InfoDesenho, k: number, sujo: number) => { // fuligem: só onde o boneco foi desenhado
    h.save(); h.setTransform(1, 0, 0, 1, 0, 0); h.globalCompositeOperation = "source-atop"; h.globalAlpha = sujo; h.fillStyle = "#3a2c30";
    h.filter = `blur(${Math.max(1, 7 * k).toFixed(1)}px)`; for (let n = 0; n < 44; n++) { const q = dev([i.centro[0] + (sorteio(70, n) - 0.5) * 380 * k, i.centro[1] + (sorteio(71, n) - 0.65) * 1000 * k]), w = (9 + 26 * sorteio(72, n)) * k; h.beginPath(); h.ellipse(q[0], q[1], w * 1.9, w * 0.6, -0.5 + sorteio(73, n) * 0.8, 0, 7); h.fill(); }
    h.restore();
  };
  const confere = (quem: 0 | 1, cab: P2, pe: P2) => {
    if (!revisa || PERTO.has(pl.nome) || pl.nome === "voo") return;
    const c = dev(cab), q = dev(pe), nome = quem ? "Davi" : "Ivou";
    if (c[0] < 60 || c[0] > SC_W - 60 || c[1] < 150) REVISAO_SCIFI.push(`q${f} ${pl.nome}: cabeça do ${nome} perto da borda (${c.map(Math.round)})`);
    if (q[1] > 1400) REVISAO_SCIFI.push(`q${f} ${pl.nome}: pés do ${nome} muito embaixo (${Math.round(q[1])})`);
  };
  /** o lutador com esqueleto 3D: mesma ação, traduzida (ponte25) */
  const lut25: Ctx["lut"] = (quem, o) => {
    const viva = acaoViva(o.a, Math.max(0, o.q), { vida: o.vida ?? 1, seed: quem + 1, f }), c0 = viva.acao.chaves[0];
    const { P, sobeChao, anda } = traduz(c0.pose!, c0.corpo ?? {}, o.d, o.rosto, f, quem); Object.assign(P, o.p25);
    const tela = { cam: camera, W: SC_W, H: SC_H }, pe: V3 = [o.x + anda * o.d, CHAO + (o.y ?? 0) + (o.p25?.y !== undefined ? 0 : Math.max(0, sobeChao)), o.z], C = esqueleto(P, pe), k = pm([pe[0], 1, pe[2]]) / METRO;
    if (!o.semSombra) sombra25(g, C, tela, CHAO);
    const h = S.telaLimpa(SC_W, SC_H, "camada"), i = infoDe(C, tela, o.d, pj(pe)); h.setTransform(g.getTransform());
    if (o.rosto === "tonto") estrelas(h, C, tela, f, false);
    boneco25(h, quem ? DAVI_CIBER : IVOU, P, C, tela);
    if (o.sujo) suja(h, i, k, o.sujo);
    if (o.rosto === "tonto") estrelas(h, C, tela, f, true);
    S.marcarCentro(h.canvas, dev(i.centro));
    const pronto = S.luzGolpe(h.canvas, AMB, luzes, { fio: clamp(9 * k, 3, 12) });
    if (o.modo) o.modo(g, pronto, i, k); else S.colar(g, pronto);
    confere(quem, i.cabeca, pj(pe)); return i;
  };
  const lut: Ctx["lut"] = (quem, o) => {
    if (MODO.v25) return lut25(quem, o);
    const p: V3 = [o.x, CHAO + (o.y ?? 0), o.z], [x, y] = pj(p), k = pm(p) / METRO;
    if (!o.semSombra) { g.save(); g.filter = "blur(5px)"; chao(o.x, o.z, 0.34, "#0c0a1c", 2, 0.5 / (1 + (o.y ?? 0) * 3)); g.restore(); }
    const h = S.telaLimpa(SC_W, SC_H, "camada"); h.setTransform(g.getTransform());
    const acao: Acao2 = o.rot ? { ...o.a, extra: (q, b) => { const e = o.a.extra?.(q, b) ?? {}; return { ...e, corpo: { ...e.corpo, rot: (e.corpo?.rot ?? 0) + o.rot! } }; } } : o.a;
    const viva = acaoViva(acao, Math.max(0, o.q), { vida: o.vida ?? 1, seed: quem + 1, f });
    const i = desenharAcao(h, quem ? DAVI_SEM_LIMITE : IVOU, { acao: viva.acao, f: 0, x, chao: y, k, d: o.d, passo: 1, sombra: false, semAura: true, semRaio: true, base: { fase: f / 30, ...(o.rosto ? { face: o.rosto } : {}) } });
    if (o.sujo) suja(h, i, k, o.sujo);
    // coluna curvada: o desenho e os pontos (mãos, cabeça) andam juntos
    const pe = dev(i.pes), alto = 975 * k, dev1 = M.inverse(), desvio = (yy: number) => curvaColuna((pe[1] - yy) / alto, viva.barriga, viva.topo) * k * o.d;
    const t2 = S.telaLimpa(SC_W, SC_H, "torta"); entortar(h.canvas, t2, pe[1] - alto * 1.2, pe[1], desvio);
    const W = (p: P2): P2 => { const a = dev(p), q = dev1.transformPoint(new DOMPoint(a[0] + desvio(a[1]), a[1])); return [q.x, q.y]; }, W2 = (a: [P2, P2]): [P2, P2] => [W(a[0]), W(a[1])];
    i.maos = W2(i.maos); i.palmas = W2(i.palmas); i.dedos = W2(i.dedos); i.pontasPe = W2(i.pontasPe); i.cabeca = W(i.cabeca); i.centro = W(i.centro);
    S.marcarCentro(t2.canvas, dev(i.centro));
    const pronto = S.luzGolpe(t2.canvas, AMB, luzes, { fio: clamp(11 * k, 3, 14) });
    if (o.modo) o.modo(g, pronto, i, k); else S.colar(g, pronto);
    confere(quem, i.cabeca, [x, y]);
    return i;
  };
  const ctx: Ctx = { g, f, pj, pm, luzes, lut, chao, naFrente };
  estragos(ctx, f); pl.pinta(ctx, f); g.restore();
};
