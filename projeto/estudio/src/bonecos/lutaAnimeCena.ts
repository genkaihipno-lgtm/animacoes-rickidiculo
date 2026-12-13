// LUTA DE TESTE NO JEITO DO ANIME (246 quadros = 8,2 s): Caíque (2.5D com anatomia nova) contra o Ivou, no campinho.
//   A 0-46   o instinto desperta: câmera sobe dos pés ao rosto, ele encolhe, a aura estoura e a câmera é jogada para trás
//   B 46-70  o Ivou vem voando para a câmera; o punho cresce; corte seco no olho
//   C 70-116 chuva de socos vista pelos olhos do Ivou: cada pose dura só 2 quadros e as poses se repetem embaralhadas
//   D 116-146 o Caíque SEGURA o soco: raios, arcos, poeira, e os dois parados 20 quadros
//   E 146-186 contra-ataque: ele enrola o corpo enquanto a câmera recua; soco; a câmera é jogada para trás de novo
//   F 186-246 o Ivou voa; o Caíque olha a própria mão, a aura apaga e o cabelo escurece
import * as THREE from "three";
import { IVOU } from "../videos/ivou5/cast";
import { CAIQUE_CORDA, CAIQUE_DESPERTO } from "../videos/caique/cast";
import type { Cam3, Luz3 } from "./lutaScifiCena";
import { CHAO, G25_H as H, G25_W as W, telaCom } from "./giro25Cena";
import { Corpo25, Look25, M, POSE0, Pose25, Tela, Trecho, animar25, boneco25, esqueleto, naTela, sombra25 } from "./papel25";
import { AURA_PRATA, Ponto, aura, banho, gotas, impactoRaios, laminasPoeira, tunel } from "./kiAnime";
import { clamp, lerp, rad } from "./papel";

export const LA_FRAMES = 246;
export const CORTES = [0, 46, 70, 116, 146, 206, LA_FRAMES];
const ESTOURO = 26, PEGA = 118, SOCO = 172;
const IVO: Look25 = { ...IVOU, anat: { musculo: 0.55 } }, DIST = 0.98;
const suave = (x: number) => x * x * (3 - 2 * x), sai = (x: number) => 1 - (1 - x) ** 3, entra = (x: number) => x ** 3, u01 = (f: number, a: number, b: number) => clamp((f - a) / (b - a), 0, 1);
const vira = (a: number): Partial<Pose25> => ({ giro: a, peL: a, peR: a });

// ---- A: despertar (de frente para a câmera, giro 20) ---------------------------------------------------------------------------
const A = animar25([
  [-1, 0, { ...vira(16), lx: 34, ly: -262, lz: 20, rx: 34, ry: -262, rz: 20, lPunho: 0.35, rPunho: 0.35, cabFrente: 22, pisca: 1, sorriso: 0, lAbre: 60, rAbre: 60 }],
  [10, 22, { y: -74, frente: 34, cabFrente: 26, lx: 10, ly: -120, lz: 130, rx: 10, ry: -120, rz: 130, lPunho: 1, rPunho: 1, lPalma: -0.8, rPalma: -0.8, lAbre: 96, rAbre: 96, sobrDentro: 10, sobrFora: -5, dentes: 1 }, suave],
  [ESTOURO - 2, ESTOURO + 2, { y: -44, frente: -13, cabFrente: -10, lx: 104, ly: -170, lz: -34, rx: 104, ry: -170, rz: -34, pisca: 0, olho: 0.86, sorriso: -0.2, dentes: 0, boca: 0 }, sai],
  [34, 44, { y: -34, frente: -4, cabFrente: 2, sobrDentro: 7, sobrFora: -4, lx: 78, ly: -210, lz: 0, rx: 78, ry: -210, rz: 0, olho: 0.78 }],
], 60);
// ---- B: o Ivou voando para a câmera ------------------------------------------------------------------------------------------------
const VOA: Partial<Pose25> = { ...vira(-90), frente: 50, cabFrente: -8, y: 30, lx: 40, ly: -60, lz: -120, lPunho: 1, rx: -44, ry: 20, rz: 180, rPunho: 1, rPalma: 1, lFrente: -150, rFrente: -60, lSobe: 120, rSobe: 60, lAbre: 30, rAbre: 40, boca: 1, sobrDentro: 12, sobrFora: -7, sorriso: -0.4, torcao: 26 };
const B = animar25([[-1, 0, VOA], [7, 14, { rx: 40, ry: 170, rz: 190, torcao: -16, cabGiro: 10, rTam: 1.25, lz: -170 }, entra]], 40);
// ---- C: chuva de socos. Uma linha = uma pose de 2 quadros ----------------------------------------------------------------------------
type Golpe = { e: Partial<Pose25>; c: Partial<Pose25> };
const punhos = { lPunho: 1, rPunho: 1, lPalma: 1, rPalma: 1 };
const GOLPES: Golpe[] = [
  { e: { lx: -58, ly: 6, lz: 246, rx: 30, ry: -90, rz: 60, torcao: 26 }, c: { lado: 30, torcao: 24, x: 34, y: -50, cabLado: 10, lx: 20, ly: -40, lz: 110, rx: -10, ry: 40, rz: 120, rPunho: 0 } },
  { e: { rx: -40, ry: 24, rz: 250, lx: 30, ly: -70, lz: 70, torcao: -26 }, c: { lado: -32, torcao: -26, x: -38, y: -46, cabLado: -12, rx: 20, ry: -60, rz: 90, lx: -16, ly: 50, lz: 118, lPunho: 0 } },
  { e: { lx: 40, ly: 40, lz: 200, rx: 60, ry: -60, rz: 100, torcao: 8 }, c: { frente: 30, y: -128, cabFrente: -22, lx: -20, ly: -20, lz: 130, rx: -30, ry: -10, rz: 130, lado: 6 } },
  { e: { rx: -70, ry: -20, rz: 236, lx: 20, ly: -60, lz: 40, torcao: -34 }, c: { frente: -32, x: -16, y: -54, cabFrente: 18, lx: 60, ly: -60, lz: 60, rx: -30, ry: 20, rz: 150, rPunho: 0.1 } },
  { e: { lx: -36, ly: 60, lz: 230, rx: 40, ry: -110, rz: 30, torcao: 30 }, c: { lado: 34, x: 58, y: -70, torcao: -30, lx: 30, ly: 60, lz: 120, lPunho: 0, rx: 60, ry: -110, rz: 20, cabLado: 14 } },
  { e: { rx: -14, ry: -40, rz: 246, lx: 50, ly: -20, lz: 110, torcao: -18 }, c: { lado: -20, x: -44, y: -30, torcao: 40, rx: -50, ry: -70, rz: 150, rPunho: 0, lx: 40, ly: -30, lz: 90 } },
];
const ORDEM = [0, 1, 2, 3, 4, 5, 1, 0, 3, 2, 5, 4, 1, 3, 0, 5, 2, 4, 1, 0, 3, 5, 4];
const pose = (...ps: Partial<Pose25>[]): Pose25 => Object.assign({ ...POSE0 }, ...ps);
const rajada = (f: number) => { // pose nova a cada 2 quadros; o segundo quadro assenta um pouco (senão parece foto)
  const n = Math.floor((f - 70) / 2), q = GOLPES[ORDEM[n % ORDEM.length]], z = GOLPES[ORDEM[(n + 22) % ORDEM.length]], u = (f - 70) % 2 ? 1 : 0.8, jx = Math.sin(n * 4.1) * 8;
  const mis = (a: Pose25, b: Pose25) => { const r = { ...b }; for (const k of Object.keys(r) as (keyof Pose25)[]) r[k] = lerp(a[k], b[k], u); return r; };
  const be = { ...vira(-90), ...punhos }, bc = { ...vira(90), ...punhos, olho: 0.74, sobrDentro: 5, sobrFora: -3, sorriso: 0.1, lAbre: 80, rAbre: 80, lFrente: 30, rFrente: -40 };
  const c = mis(pose(bc, z.c), pose(bc, q.c)); c.x += 0; c.y += jx * 0.4;
  const z2 = c.x; c.x = 0; c.z = -z2; // ele olha para +x: o desvio lateral dele é no eixo z do mundo
  return { e: mis(pose(be, z.e), pose(be, q.e)), c };
};
// ---- D: segura o soco ----------------------------------------------------------------------------------------------------------------
const Dc = animar25([
  [-1, 0, { ...vira(90), lFrente: 60, rFrente: -80, lAbre: 60, rAbre: 60, y: -66, frente: 10, torcao: 12, lx: 10, ly: 30, lz: 150, lPunho: 0, lPalma: -0.9, lQuebra: -50, rx: 30, ry: -120, rz: 60, rPunho: 1, olho: 0.74, sobrDentro: 6, sobrFora: -3, sorriso: 0.1, olhaX: 0 }],
  [2, 5, { x: -16, lx: 12, ly: 26, lz: 132, lPunho: 0.35, frente: -4, y: -74 }, sai], [22, 30, { sorriso: 0.5, sobrDentro: 2 }],
], 40);
const De = animar25([
  [-1, 0, { ...vira(-90), lFrente: -90, rFrente: 70, lAbre: 60, rAbre: 60, y: -52, frente: 22, torcao: -30, cabGiro: 48, rx: -24, ry: 30, rz: 250, rPunho: 1, rPalma: 1, lx: 50, ly: -110, lz: -60, lPunho: 1, boca: 1, sobrDentro: 12, sobrFora: -7, sorriso: -0.4 }],
  [10, 14, { boca: 0.35, olho: 1.28, sobrDentro: -7, sobrFora: 2, sobrSobe: -12 }], [14, 30, { torcao: -24 }],
], 40);
// ---- E: contra-ataque -----------------------------------------------------------------------------------------------------------------
const Ec = animar25([
  [-1, 0, { ...vira(90), lFrente: 60, rFrente: -80, lAbre: 60, rAbre: 60, y: -74, x: -16, frente: -4, torcao: 12, lx: 12, ly: 26, lz: 132, lPunho: 0.35, lPalma: -0.9, lQuebra: -50, rx: 30, ry: -120, rz: 60, rPunho: 1, olho: 0.74, sobrDentro: 6, sobrFora: -3, sorriso: 0.5 }],
  [2, 14, { y: -118, frente: 20, torcao: 48, cabGiro: -30, lado: 6, rx: 60, ry: -110, rz: -90, lx: 10, ly: -30, lz: 150, lQuebra: 0, sorriso: 0, sobrDentro: 10, dentes: 1 }, suave],
  [21, 26, { y: -60, x: 96, z: 0, frente: 20, torcao: -56, cabGiro: 40, lado: 0, rx: -40, ry: -64, rz: 250, rPalma: 1, rTam: 1.14, lx: 74, ly: -150, lz: -60, lPunho: 1, lPalma: 0, lFrente: 130, rFrente: -70, dentes: 0, boca: 1 }, entra],
  [40, 52, { rx: -30, ry: -60, rz: 236, boca: 0.2, rTam: 1 }],
], 70);
const Ee = animar25([
  [-1, 0, { ...vira(-90), lFrente: -90, rFrente: 70, lAbre: 60, rAbre: 60, y: -52, frente: 22, torcao: -24, cabGiro: 48, rx: -24, ry: 30, rz: 250, rPunho: 1, rPalma: 1, lx: 50, ly: -110, lz: -60, lPunho: 1, boca: 0.35, olho: 1.28, sobrDentro: -7, sobrFora: 2, sobrSobe: -12, sorriso: -0.4 }],
  [6, 16, { rx: 50, ry: -100, rz: 120, torcao: -4, cabGiro: 30, cabFrente: 10 }],
  [26, 28, { frente: 54, cabFrente: -26, y: -30, x: 30, rx: 40, ry: -40, rz: 226, lx: 40, ly: -40, lz: 220, lPunho: 0, rPunho: 0, lPalma: 1, rPalma: 1, pisca: 1, boca: 1.1, torcao: 0 }, sai],
  [38, 43, { lFrente: 250, rFrente: 300, lSobe: 250, rSobe: 330, y: 10, frente: 40, lx: 70, ly: 60, lz: 200, rx: 80, ry: 30, rz: 210, cabFrente: 14 }], [43, 60, { lSobe: 330, rSobe: 270, lado: 34 }],
], 70);
// ---- F: olha a própria mão ------------------------------------------------------------------------------------------------------------
const F = animar25([
  [-1, 0, { ...vira(30), lAbre: 56, rAbre: 56, lx: 30, ly: -250, lz: 20, rx: 10, ry: -90, rz: 150, rPunho: 1, rPalma: -0.9, cabFrente: 14, cabGiro: 10, olho: 0.8, olhaY: 0.5, sorriso: 0, frente: 4 }],
  [6, 16, { rPunho: 0, rx: -4, ry: -36, rz: 158, rQuebra: -24 }, suave], [18, 23, { olho: 1.2, sobrSobe: -11, sobrDentro: -4, boca: 0.45 }], [26, 31, { rPunho: 0.75 }], [29, 34, { cabFrente: 0, cabGiro: -22, olhaY: 0, sorriso: 1, boca: 0.5, olho: 1, sobrSobe: -8, sobrDentro: 0 }],
], 50);

/** leva a mão até um ponto do mundo (contato de verdade: palma no punho, punho na barriga). `u` 0..1 mistura com a pose */
const maoEm = (P: Pose25, onde: [number, number, number], corpo: Look25["anat"], i: 0 | 1, alvo: THREE.Vector3, u: number, folga = 30): Pose25 => {
  if (u <= 0) return P; let Q = P; const s = i ? 1 : -1, ks = i ? (["rx", "ry", "rz"] as const) : (["lx", "ly", "lz"] as const);
  for (let n = 0; n < 3; n++) { const C = esqueleto(Q, onde, corpo), S = C.ombro[i], v = alvo.clone().sub(S); v.setLength(Math.max(0.05, v.length() - folga * M)); Q = { ...Q, [ks[0]]: (v.dot(C.peito.X) * s) / M, [ks[1]]: v.dot(C.peito.Y) / M, [ks[2]]: v.dot(C.peito.Z) / M }; }
  const R = { ...P }; for (const k of ks) R[k] = lerp(P[k], Q[k], u); return R;
};
const LONGE = 1.06, SEGURA = new THREE.Vector3(CHAO[0] + 0.47, CHAO[1] + 1.3, CHAO[2] + 0.05);
type Ator = { L: Look25; P: Pose25; onde: [number, number, number]; aura: number; soBracos?: boolean };
const plano = (f: number) => { let i = 0; while (i < CORTES.length - 2 && f >= CORTES[i + 1]) i++; return i; };
const em = (x: number, y = 0, z = 0): [number, number, number] => [CHAO[0] + x, CHAO[1] + y, CHAO[2] + z];
const voo = (f: number) => u01(f, SOCO + 15, 208); // depois do golpe parado, ele sai voando
const atores = (f: number): Ator[] => {
  const t = plano(f), l = f - CORTES[t], treme = (P: Pose25, k: number): Pose25 => ({ ...P, x: P.x + Math.sin(f * 2.7) * k, y: P.y + Math.cos(f * 3.1) * k });
  if (t === 0) { const k = sai(u01(f, ESTOURO - 1, ESTOURO + 5)); return [{ L: f >= ESTOURO ? CAIQUE_DESPERTO : CAIQUE_CORDA, P: treme(A(l), f > 14 && f < ESTOURO ? 2.4 : 0.8), onde: em(0), aura: k }]; }
  if (t === 1) { const u = u01(l, 0, 17); return [{ L: IVO, P: B(l), onde: em(lerp(6, 0.98, u ** 1.15), 0.1 * Math.sin(u * 3)), aura: 0 }]; }
  if (t === 2) { const r = rajada(f); return [{ L: CAIQUE_DESPERTO, P: r.c, onde: em(0), aura: 1 }, { L: IVO, P: r.e, onde: em(DIST), aura: 0, soBracos: true }]; }
  const ele = em(LONGE);
  if (t === 3) { const k = 1.6 * Math.exp(-l / 8), al = SEGURA.clone().add(new THREE.Vector3(-0.05 * sai(u01(l, 1, 5)), 0, 0)); return [{ L: CAIQUE_DESPERTO, P: maoEm(treme(Dc(l), k), em(0), CAIQUE_DESPERTO.anat, 0, al.clone().add(new THREE.Vector3(-0.045, -0.01, 0)), 1, 20), onde: em(0), aura: 1 }, { L: IVO, P: maoEm(treme(De(l), k), ele, IVO.anat, 1, al, 1, 44), onde: ele, aura: 0 }]; }
  if (t === 4) {
    const v = voo(f), so = 1 - suave(u01(l, 3, 9)), al = SEGURA.clone().add(new THREE.Vector3(-0.05, 0, 0)), on: [number, number, number] = em(LONGE + 8 * v, 1.5 * Math.sin(v * 2.9), -0.75 * v), pe = treme(maoEm(Ee(l), ele, IVO.anat, 1, al, so, 44), f >= SOCO && v <= 0 ? 4 * Math.exp(-(f - SOCO) / 6) : 0);
    const barriga = esqueleto(Ee(SOCO + 4 - CORTES[4]), ele, IVO.anat).espinha(84).o.clone().add(new THREE.Vector3(-0.1, 0, 0.02));
    return [{ L: CAIQUE_DESPERTO, P: maoEm(maoEm(Ec(l), em(0), CAIQUE_DESPERTO.anat, 0, al.clone().add(new THREE.Vector3(-0.045, -0.01, 0)), so, 20), em(0), CAIQUE_DESPERTO.anat, 1, barriga, entra(u01(f, SOCO - 5, SOCO)), 44), onde: em(0), aura: 1 }, { L: IVO, P: pe, onde: on, aura: 0 }];
  }
  const a = 1 - suave(u01(l, 8, 26)); return [{ L: a > 0.35 ? CAIQUE_DESPERTO : CAIQUE_CORDA, P: F(l), onde: em(0), aura: a }];
};

const giraCam = (az: number, d: number, alt: number, mx: number, my: number, fov: number, sx = 0, sy = 0): Cam3 => ({ pos: [CHAO[0] + mx + Math.sin(rad(az)) * d, CHAO[1] + alt + sy, CHAO[2] + Math.cos(rad(az)) * d], look: [CHAO[0] + mx + sx, CHAO[1] + my + sy * 1.6, CHAO[2]], fov });
export const camAnime = (f: number): Cam3 => {
  const t = plano(f), l = f - CORTES[t], tr = (q: number, k: number) => (f >= q ? k * Math.exp(-(f - q) / 4.5) : 0), k = tr(ESTOURO, 0.07) + tr(PEGA, 0.07) + tr(SOCO, 0.09), sx = Math.sin(f * 2.9) * k, sy = Math.cos(f * 3.7) * k;
  if (t === 0) { const sobe = suave(u01(l, 0, 20)), z = sai(u01(f, ESTOURO - 1, ESTOURO + 6)), anda = u01(f, ESTOURO + 6, 46); return giraCam(lerp(-14, 16, sobe) + 10 * z, lerp(1.55, 3.5, z) - 0.25 * anda, lerp(lerp(0.22, 1.0, sobe), 0.42, z), 0, lerp(lerp(0.12, 1.06, sobe), 1.02, z), lerp(40, 46, z), sx, sy); }
  if (t === 1) {
    if (l < 17) return { pos: [CHAO[0], CHAO[1] + 1.12, CHAO[2] + 0.16], look: [CHAO[0] + 4, CHAO[1] + 1.2, CHAO[2]], fov: 52 };
    const c = esqueleto(B(17), em(0.98, 0.1 * Math.sin(3)), IVO.anat).cabeca, o = c.o.clone().addScaledVector(c.X, -0.03).addScaledVector(c.Y, 0.015), q = o.clone().addScaledVector(c.Z, 0.62 - (l - 17) * 0.012).addScaledVector(c.X, -0.12); return { pos: [q.x, q.y, q.z], look: [o.x, o.y, o.z], fov: 24 };
  }
  if (t === 2) { const b = Math.floor(l / 2); return { pos: [CHAO[0] + DIST + 0.42, CHAO[1] + 1.52 + Math.sin(b * 2.3) * 0.02, CHAO[2] + Math.sin(b * 1.7) * 0.03], look: [CHAO[0] - 0.2, CHAO[1] + 1.12, CHAO[2] + Math.sin(b * 1.3) * 0.05], fov: 54 }; }
  if (t === 3) { const z = sai(u01(l, 0, 6)); return giraCam(lerp(6, -10, u01(l, 0, 30)), lerp(2.2, 4.3, z) - 0.5 * u01(l, 8, 30), lerp(1.4, 0.8, z), 0.52, lerp(1.25, 1.0, z), 40, sx, sy); }
  if (t === 4) { const enr = suave(u01(l, 0, 20)), z = sai(u01(f, SOCO - 1, SOCO + 5)), v = suave(u01(f, SOCO + 8, SOCO + 21)); return giraCam(lerp(40, 20, enr) - 14 * z - 78 * v, lerp(lerp(2.5, 3.1, enr), 4.4, z) - 0.3 * v, lerp(lerp(1.3, 0.8, enr), 0.62, z) + 0.55 * v, lerp(0.44, 0.55, z) + 0.75 * v, lerp(1.1, 1.0, z) + 0.1 * v, 42, sx, sy); }
  return giraCam(lerp(8, 20, suave(u01(l, 0, 40))), lerp(1.9, 2.2, suave(u01(l, 16, 34))), 1.36, 0, lerp(1.22, 1.26, u01(l, 20, 34)), 40);
};
export const luzesAnime = (f: number): Luz3[] => {
  const r: Luz3[] = []; for (const a of atores(f)) if (a.aura > 0) r.push({ pos: [a.onde[0], a.onde[1] + 1, a.onde[2]], cor: "#6cc8ff", raio: 4.5, k: 0.55 * a.aura * (0.85 + 0.15 * Math.sin(Math.floor(f / 2) * 2.4)) });
  for (const q of [PEGA, SOCO]) if (f >= q && f < q + 10) r.push({ pos: [CHAO[0] + 0.7, CHAO[1] + 1.1, CHAO[2]], cor: "#fff0b0", raio: 7, k: 1.6 * Math.exp(-(f - q) / 3) }); return r;
};

const pontosDe = (C: Corpo25, t: Tela): Ponto[] => {
  const p: Ponto[] = [], põe = (v: THREE.Vector3, r: number) => { const q = naTela(t, v); p.push({ x: q.x, y: q.y, r: r * q.k }); }; põe(C.cabeca.o, 76); põe(C.cabeca.o, 70); põe(C.espinha(120).o, 80); põe(C.espinha(200).o, 92);
  for (const i of [0, 1]) { põe(C.ombro[i], 34); põe(C.ombro[i].clone().lerp(C.cotovelo[i], 0.5), 26); põe(C.cotovelo[i], 22); põe(C.punho[i], 22); põe(C.mao[i], 26); põe(C.quadril[i].clone().lerp(C.joelho[i], 0.4), 40); põe(C.joelho[i], 32); põe(C.joelho[i].clone().lerp(C.torn[i], 0.5), 28); põe(C.torn[i], 26); } return p;
};
let camada: HTMLCanvasElement | null = null;
type G = CanvasRenderingContext2D;
export const desenharAnime = (g: G, f: number) => {
  g.clearRect(0, 0, W, H); const t = telaCom(camAnime(f)), n = plano(f), c = camada ?? (camada = Object.assign(document.createElement("canvas"), { width: W, height: H })), q = c.getContext("2d")!;
  const forca = n === 0 ? u01(f, ESTOURO, ESTOURO + 3) : n === 2 || n === 3 || n === 4 ? 1 : 0; // o mundo escurece para a energia aparecer
  if (forca > 0) { const v = g.createRadialGradient(W / 2, H * 0.48, 260, W / 2, H * 0.48, 1250); v.addColorStop(0, "rgba(26,14,70,0.30)"); v.addColorStop(1, "rgba(18,8,58,0.80)"); g.save(); g.globalAlpha = forca; g.fillStyle = v; g.fillRect(0, 0, W, H); g.restore(); }
  const gente = atores(f).map((a) => { const C = esqueleto(a.P, a.onde, a.L.anat); return { ...a, C, d: naTela(t, C.peito.o).d }; }).sort((a, b) => (a.soBracos ? 1 : 0) - (b.soBracos ? 1 : 0) || b.d - a.d);
  if (n === 1 && f < CORTES[1] + 17) tunel(g, W / 2, H * 0.46, W, H, f, 0.8); if (n === 2) tunel(g, W / 2, H * 0.4, W, H, f, 0.35, "#bfe6ff");
  for (const a of gente) if (!a.soBracos) sombra25(g, a.C, t, CHAO[1]);
  const chaoDe = (x: number) => naTela(t, new THREE.Vector3(...em(x))), contato = (a: THREE.Vector3) => naTela(t, a);
  if (n === 0) { const p = chaoDe(0); laminasPoeira(g, p.x, p.y, f - ESTOURO, 520 * p.k); }
  for (const a of gente) {
    q.globalCompositeOperation = "source-over"; q.clearRect(0, 0, W, H); boneco25(q, a.L, a.P, a.C, t, { soBracos: a.soBracos });
    const e = naTela(t, a.C.peito.o).k, pts = a.aura > 0 ? pontosDe(a.C, t) : [];
    if (a.aura > 0) { aura(g, c, pts, e, f, a.aura); banho(c, f, a.aura, pts, e); }
    g.drawImage(c, 0, 0); if (a.aura > 0) gotas(g, pts, e, f, a.aura);
  }
  const eu = gente.find((a) => a.L !== IVO);
  if (n === 3 && eu) { const m = contato(eu.C.mao[0]), p = chaoDe(0.55); laminasPoeira(g, p.x, p.y, f - PEGA - 5, 430 * p.k, "#cdb791", 9); impactoRaios(g, m.x, m.y, f - PEGA, 620, "#ffe14a", 4); }
  if (n === 4 && eu) { const m = contato(eu.C.mao[1]), p = chaoDe(0.7); laminasPoeira(g, p.x, p.y, f - SOCO - 5, 560 * p.k, "#cdb791", 21); impactoRaios(g, m.x, m.y, f - SOCO, 760, "#ffe14a", 8); }
  if (f === ESTOURO || f === ESTOURO + 1) { g.fillStyle = f === ESTOURO ? "rgba(255,255,255,0.85)" : "rgba(220,245,255,0.45)"; g.fillRect(0, 0, W, H); }
  if (f === SOCO) { g.save(); g.globalCompositeOperation = "difference"; g.fillStyle = "#ffffff"; g.fillRect(0, 0, W, H); g.restore(); } // um quadro em negativo no golpe final
};
