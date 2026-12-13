// TESTE 2.5D COM OS DOIS (240 quadros = 8 s, 30 fps), no campinho, de tarde:
//   0-84 o Davi se espreguiça dando a volta · 84-108 o Ivou cai do pulo em guarda · 108-126 soco · 126-170 CÂMERA LENTA: o Davi
//   desvia para trás e a câmera dá meia volta nos dois · 170-200 peteleco na testa · 200-240 o Davi dá de ombros para a câmera.
// A atuação é escrita no tempo da AÇÃO (ta); `tempo(f)` diz em que ponto da ação cada quadro do vídeo está.
import * as THREE from "three";
import { IVOU } from "../videos/ivou5/cast";
import { DAVI_CIBER } from "../videos/davi9/cast";
import type { Cam3 } from "./lutaScifiCena";
import { CHAO, G25_H, G25_W, clarao, linhas, noFimDeTarde, poeira, telaCom } from "./giro25Cena";
import { POSE0, Canal, Pose25, Trecho, animar25, boneco25, esqueleto, naTela, sombra25 } from "./papel25";
import { clamp, lerp, rad } from "./papel";

export const D25_FRAMES = 240;
const SOCO = 125, LENTO = [126, 170], RITMO = 0.1, PETELECO = 148, DIST = 0.95;
const suave = (x: number) => x * x * (3 - 2 * x), sai = (x: number) => 1 - (1 - x) ** 3, entra = (x: number) => x ** 3, reta = (x: number) => x;
const u01 = (f: number, a: number, b: number) => clamp((f - a) / (b - a), 0, 1);
/** quadro do vídeo -> tempo da ação (corre a 10% durante a câmera lenta) */
export const tempo = (f: number) => (f < LENTO[0] ? f : f < LENTO[1] ? LENTO[0] + (f - LENTO[0]) * RITMO : LENTO[0] + (LENTO[1] - LENTO[0]) * RITMO + (f - LENTO[1]));
const quadroDe = (ta: number) => { for (let f = 0; f < D25_FRAMES; f++) if (tempo(f) >= ta) return f; return D25_FRAMES; };
const F_PETELECO = quadroDe(PETELECO), AZ_FIM = 234;

const pisca = (...q: number[]): Trecho[] => q.flatMap((f): Trecho[] => [[f, f + 2, { pisca: 1 }], [f + 3, f + 5, { pisca: 0 }]]);
const DAVI: Trecho[] = [
  [0, 1, { olho: 0.72, sorriso: 0.3, lado: 3 }],
  // boceja e se espreguiça enquanto dá a volta
  [6, 16, { boca: 1, pisca: 0.9, cabFrente: -14, frente: -7, sorriso: 0.1, sobrSobe: -7 }], [18, 30, { cabGiro: 24, torcao: 20 }],
  [20, 36, { giro: 95 }], [36, 52, { giro: 190 }], [52, 68, { giro: 285 }], [68, 82, { giro: 360 }],
  [19, 26, { peR: 95 }, reta], [28, 35, { peL: 95 }, reta], [36, 43, { peR: 190 }, reta], [45, 52, { peL: 190 }, reta], [52, 59, { peR: 285 }, reta], [61, 68, { peL: 285 }, reta], [68, 74, { peR: 360 }, reta], [76, 82, { peL: 360 }, reta],
  [14, 30, { lx: 70, ly: 215, lz: 10, rx: 56, ry: 235, rz: -10, lPunho: 0.8, rPunho: 0.8 }], [30, 40, { lado: -9, frente: -11 }], [40, 52, { lado: 9 }],
  [34, 40, { boca: 0, pisca: 0.5 }], [52, 66, { lx: 60, ly: -240, lz: -30, rx: 56, ry: -240, rz: 10, lPunho: 0.3, rPunho: 0.3, frente: 0, lado: 0, cabFrente: 0, pisca: 0, sorriso: 0.6, sobrSobe: -3 }], [66, 80, { cabGiro: 6, torcao: 2 }],
  // ouve o Ivou chegando: só a cabeça vira primeiro
  [88, 94, { cabGiro: 58, sobrSobe: -8, olho: 0.9 }], [98, 110, { giro: 450, cabGiro: 0 }], [98, 104, { peL: 450 }, reta], [103, 109, { peR: 450 }, reta], [106, 112, { sorriso: 0.8, olho: 0.78, sobrSobe: -4, sobrDentro: 3 }],
  // DESVIO: quadril para a frente, tronco para trás, braços ficando para trás
  [117, SOCO, { frente: -80, x: 46, y: -112, cabFrente: 30, lFrente: 56, rFrente: -30, lAbre: 70, rAbre: 70, lx: 90, ly: -170, lz: -90, rx: 100, ry: -150, rz: -80, lPunho: 0, rPunho: 0, olho: 1.12, sobrSobe: -9, sobrDentro: 0, sorriso: 0.9 }, suave],
  // volta e encosta a mão de metal na testa do Ivou
  [132, 140, { frente: 6, x: 62, y: -14, cabFrente: 0, rx: -62, ry: 104, rz: 196, rPunho: 0.95, rPalma: 0.6, lx: 40, ly: -235, lz: 20, lPunho: 0.3, olho: 0.74, sobrSobe: -5, torcao: -22, cabGiro: 14 }],
  [142, 146, { rz: 176 }], [146, PETELECO, { rPunho: 0, rz: 232, torcao: -30 }, entra],
  [156, 166, { rx: 60, ry: -200, rz: 40, rPalma: 0, torcao: 0, y: 0, x: 0, lFrente: 0, rFrente: 0, lAbre: 48, rAbre: 48 }],
  // vira para a câmera e dá de ombros
  [160, 174, { giro: 360 + AZ_FIM, cabGiro: 0 }], [160, 165, { peR: 525 }, reta], [165, 170, { peL: 360 + AZ_FIM }, reta], [170, 175, { peR: 360 + AZ_FIM }, reta],
  [168, 177, { lx: 100, ly: -84, lz: 104, rx: 92, ry: -84, rz: 110, lPunho: 0, rPunho: 0, lPalma: -0.9, rPalma: -0.9, cabLado: 11, lado: 4, sobrSobe: -10, olho: 1, sorriso: 1 }], [182, 190, { boca: 0.6 }],
  ...pisca(76, 152, 180),
];
const IVO: Trecho[] = [
  [0, 1, { giro: -90, peL: -90, peR: -90, lx: 40, ly: 110, lz: 60, rx: 30, ry: -60, rz: 120, lPunho: 1, rPunho: 1, lPalma: 0.3, rPalma: 0.3, sobrDentro: 9, sobrFora: -5, sorriso: -0.2, boca: 0.8, frente: 14, lFrente: 50, rFrente: -50, lSobe: 30, rSobe: 70, y: -40, lAbre: 60, rAbre: 60 }],
  // cai em guarda
  [102, 106, { lSobe: 0, rSobe: 0, y: -105, frente: 24 }, sai], [106, 113, { y: -34, frente: 9, boca: 0, lx: -6, ly: -34, lz: 150, rx: -26, ry: -50, rz: 104, lFrente: 10, rFrente: -10 }],
  [112, 119, { torcao: -50, cabGiro: 46, lx: 14, ly: -50, lz: -36, rx: -30, ry: -16, rz: 190, y: -48, lFrente: -40, rFrente: 50, dentes: 1 }, sai],
  // o soco passa por cima do Davi
  [121, SOCO, { torcao: 46, cabGiro: -40, lx: 176, ly: 112, lz: 236, lPalma: 1, rx: 30, ry: -80, rz: 30, frente: 12, y: -24, x: -22, lFrente: 56, rFrente: -60, lTam: 1.15, dentes: 0, boca: 1.05 }, entra],
  // percebe que errou
  [130, 136, { olho: 1.28, sobrDentro: -8, sobrFora: 2, sobrSobe: -13, boca: 0.45, sorriso: -0.5, lTam: 1 }], [129, 135, { lx: 60, ly: -170, lz: 70, lPunho: 0.5, lPalma: 0 }], [138, 144, { olhaY: -0.8, olhaX: 0, torcao: 22, cabGiro: -18, frente: 12 }], 
  // leva o peteleco
  [PETELECO, PETELECO + 4, { cabFrente: -34, frente: -26, x: 30, y: -10, torcao: 0, cabGiro: 0, pisca: 1, boca: 0.8, lx: 130, ly: 90, lz: 60, rx: 150, ry: 60, rz: 40, lPunho: 0, rPunho: 0 }, sai],
  [PETELECO + 6, PETELECO + 13, { lx: 110, ly: 10, lz: -30, rx: 90, ry: 130, rz: 20, frente: 12, cabFrente: 10, x: 0, y: -30 }],
  [PETELECO + 16, PETELECO + 27, { rx: -66, ry: 146, rz: 88, rPunho: 0.25, lx: 30, ly: -250, lz: 20, lPunho: 0.6, frente: 5, cabFrente: 8, cabLado: -9, pisca: 0, olho: 0.62, olhaY: 0, sobrDentro: 8, sobrFora: -4, sobrSobe: -1, boca: 0, sorriso: -0.9, y: -6, lFrente: 0, rFrente: 0 }], // esfrega a testa
];
const fonte = [animar25(DAVI, 240), animar25(IVO, 240)], canais = Object.keys(POSE0) as Canal[];
export const poseDupla = (quem: 0 | 1, f: number): Pose25 => {
  const ta = tempo(f), i = Math.floor(ta), A = fonte[quem](i), B = fonte[quem](i + 1), P = { ...POSE0 };
  for (const c of canais) P[c] = lerp(A[c], B[c], ta - i);
  const resp = Math.sin(ta / 30 * 2 * Math.PI * (quem ? 1 : 0.5) + quem);
  P.frente += resp * 0.9; P.y += resp * 1.6; P.ly += resp * 3; P.ry += resp * 3;
  if (!quem) { P.lSobe += Math.min(46, Math.abs(B.peL - A.peL) * 3.4); P.rSobe += Math.min(46, Math.abs(B.peR - A.peR) * 3.4); } // o pé que gira sai do chão
  else {
    const t = ta - PETELECO - 2; // cambaleia: passinhos para trás
    if (t > 0 && t < 20) { P.lSobe += 40 * Math.max(0, Math.sin(t * 0.63)); P.rSobe += 40 * Math.max(0, -Math.sin(t * 0.63)); P.lFrente += 34 * Math.cos(t * 0.63) * (1 - t / 20); P.rFrente -= 34 * Math.cos(t * 0.63) * (1 - t / 20); }
    if (ta > 170) P.ry += 9 * Math.sin(ta * 0.8); // esfregando
  }
  return P;
};
/** onde cada um pisa: o Ivou entra pulando pela direita e recua com o peteleco */
const lugar = (quem: 0 | 1, f: number): [number, number, number] => {
  if (!quem) return CHAO;
  const ta = tempo(f), u = u01(ta, 86, 104), rec = 0.4 * sai(u01(ta, PETELECO, PETELECO + 20));
  return [CHAO[0] + DIST + 3.2 * (1 - u) + rec, CHAO[1] + 4 * 0.75 * u * (1 - u), CHAO[2]];
};

const chaves: [number, { az: number; d: number; alt: number; mira: number; cx: number; fov: number }][] = [
  [0, { az: 14, d: 4.1, alt: 1.3, mira: 0.98, cx: 0, fov: 34 }], [80, { az: -6, d: 3.8, alt: 1.1, mira: 0.98, cx: 0, fov: 34 }],
  [104, { az: -20, d: 4.6, alt: 1.05, mira: 0.95, cx: 0.45, fov: 38 }], [116, { az: -24, d: 4.5, alt: 1.0, mira: 0.95, cx: 0.36, fov: 38 }], [125, { az: -30, d: 4.5, alt: 1.0, mira: 0.95, cx: 0.16, fov: 40 }],
  [148, { az: -105, d: 3.5, alt: 1.5, mira: 0.95, cx: 0.1, fov: 42 }], [168, { az: -188, d: 4.4, alt: 1.1, mira: 0.95, cx: 0.2, fov: 40 }],
  [186, { az: -206, d: 3.7, alt: 1.3, mira: 1.1, cx: 0.6, fov: 38 }], [194, { az: -198, d: 4.7, alt: 1.3, mira: 1.0, cx: 0.76, fov: 38 }], [218, { az: -134, d: 4.4, alt: 1.25, mira: 0.97, cx: 0.38, fov: 38 }], [240, { az: -125, d: 4.1, alt: 1.3, mira: 0.99, cx: 0.26, fov: 38 }],
];
/** câmera numa curva que passa suave por todas as chaves (Catmull-Rom com tempos desiguais) */
export const camDupla = (f: number): Cam3 => {
  let i = 0; while (i < chaves.length - 2 && f >= chaves[i + 1][0]) i++;
  const K = (n: number) => chaves[clamp(n, 0, chaves.length - 1)], [t1, a] = K(i), [t2, b] = K(i + 1), [t0, z] = K(i - 1), [t3, c] = K(i + 2), u = clamp((f - t1) / (t2 - t1), 0, 1), h = t2 - t1;
  const v = (k: keyof typeof a) => { const m1 = t2 > t0 && i > 0 ? (b[k] - z[k]) / (t2 - t0) : 0, m2 = t3 > t1 && i + 2 < chaves.length ? (c[k] - a[k]) / (t3 - t1) : 0, u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * a[k] + (u3 - 2 * u2 + u) * h * m1 + (3 * u2 - 2 * u3) * b[k] + (u3 - u2) * h * m2; };
  const az = rad(v("az")), k = [[104, 0.02], [F_PETELECO, 0.035]].reduce((s, [q, w]) => s + (f >= q ? w * Math.exp(-(f - q) / 3.5) : 0), 0), tx = Math.sin(f * 2.9) * k, ty = Math.cos(f * 3.7) * k;
  return { pos: [CHAO[0] + v("cx") + Math.sin(az) * v("d"), CHAO[1] + v("alt") + ty, CHAO[2] + Math.cos(az) * v("d")], look: [CHAO[0] + v("cx") + tx, CHAO[1] + v("mira") + ty * 2, CHAO[2]], fov: v("fov") };
};

type G = CanvasRenderingContext2D;
const h01 = (i: number) => Math.abs(Math.sin(i * 127.1) * 43758.5453) % 1;
export const desenharDupla = (g: G, f: number) => {
  g.clearRect(0, 0, G25_W, G25_H);
  const t = telaCom(camDupla(f)), ta = tempo(f), lento = suave(u01(f, 124, 132)) * (1 - suave(u01(f, 166, 174)));
  if (lento > 0) { // câmera lenta: o mundo escurece nas bordas, os dois não
    const v = g.createRadialGradient(G25_W / 2, 900, 300, G25_W / 2, 900, 1250); v.addColorStop(0, "rgba(20,14,50,0.12)"); v.addColorStop(1, "rgba(20,14,50,0.72)");
    g.save(); g.globalAlpha = lento; g.fillStyle = v; g.fillRect(0, 0, G25_W, G25_H); g.restore();
  }
  const gente = ([0, 1] as const).map((quem) => { const P = poseDupla(quem, f), C = esqueleto(P, lugar(quem, f)); return { quem, P, C, d: naTela(t, C.peito.o).d }; }).filter((b) => b.quem === 0 || ta > 84);
  for (const b of gente) sombra25(g, b.C, t, CHAO[1]);
  poeira(g, t, ta, 104, DIST, 0, 1.2); poeira(g, t, ta, PETELECO + 4, DIST + 0.35, 0, 0.8);
  const pos = (i: number) => new THREE.Vector3(CHAO[0] + 0.4 + (h01(i) - 0.5) * 2.6, CHAO[1] + 0.2 + h01(i + 50) * 1.9 + 0.04 * Math.sin(ta + i), CHAO[2] + (h01(i + 99) - 0.5) * 2.6);
  const ciscos = (frente: boolean) => { // poeira parada no ar: é ela que mostra a câmera girando
    if (lento <= 0) return; const meio = naTela(t, new THREE.Vector3(CHAO[0] + 0.4, 1, CHAO[2])).d;
    for (let i = 0; i < 46; i++) { const q = naTela(t, pos(i)); if (q.d < meio !== frente) continue; g.save(); g.globalAlpha = lento * 0.75; g.fillStyle = i % 3 ? "#ffe9c4" : "#ffc98a"; g.beginPath(); g.arc(q.x, q.y, (1.6 + 3 * h01(i + 7)) * q.k * 1.3, 0, 7); g.fill(); g.restore(); }
  };
  /** vento do soco: riscos no ar ao longo do braço, que ficam parados na câmera lenta */
  const iv = gente.find((b) => b.quem === 1), al = iv ? u01(ta, SOCO - 2, SOCO) * (1 - u01(ta, SOCO + 4, SOCO + 5.4)) : 0;
  const vento = () => {
    if (!iv || al <= 0) return; const A = iv.C.mao[0], dir = iv.C.mao[0].clone().sub(iv.C.ombro[0]).normalize(), up = new THREE.Vector3(0, 1, 0), la = dir.clone().cross(up).normalize();
    for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2, r = 0.085 + 0.05 * h01(i), o = A.clone().addScaledVector(up, Math.cos(a) * r).addScaledVector(la, Math.sin(a) * r), p0 = naTela(t, o.clone().addScaledVector(dir, 0.02)), p1 = naTela(t, o.clone().addScaledVector(dir, -0.28 - 0.3 * h01(i + 20))); g.save(); g.globalAlpha = 0.85 * al; g.strokeStyle = "#fff8e6"; g.lineCap = "round"; g.lineWidth = 4 * p0.k; g.beginPath(); g.moveTo(p0.x, p0.y); g.lineTo(p1.x, p1.y); g.stroke(); g.restore(); }
  };
  const testa = iv ? naTela(t, iv.C.cabeca.o.clone().addScaledVector(iv.C.cabeca.Z, 0.15).addScaledVector(iv.C.cabeca.Y, 0.05)) : null, dp = f - F_PETELECO;
  if (testa && dp >= 0 && dp < 12) linhas(g, testa.x, testa.y, 90 * testa.k, 0.7 * Math.exp(-dp / 4), f);
  ciscos(false);
  for (const b of gente.sort((a, c) => c.d - a.d)) { if (b.quem === 1 && al > 0) vento(); noFimDeTarde(g, (q) => boneco25(q, b.quem ? IVOU : DAVI_CIBER, b.P, b.C, t)); }
  ciscos(true);
  if (testa && dp >= 0 && dp < 6) clarao(g, testa.x, testa.y, testa.k, dp / 6, 24);
};
