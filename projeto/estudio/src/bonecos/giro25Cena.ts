// CENA DO TESTE 2.5D (225 quadros = 7,5 s, 30 fps), no campinho do mundo do Ivou, de tarde:
//   0-24 parado de frente · 24-96 volta completa devagar (mostra lado, costas e lado) · 96-116 guarda ·
//   116-140 giro rápido no ar · 140-168 soco na câmera · 168-225 relaxa e sorri, com a câmera andando em volta dele.
// Boneco e mundo usam a MESMA câmera (camGiro).
import * as THREE from "three";
import { IVOU } from "../videos/ivou5/cast";
import type { Cam3 } from "./lutaScifiCena";
import { Corpo25, Pose25, Tela, Trecho, animar25, boneco25, esqueleto, naTela, sombra25 } from "./papel25";
import { clamp, lerp, rad } from "./papel";

export const G25_W = 1080, G25_H = 1920, G25_FRAMES = 225, BATE = 146;
export const CHAO: [number, number, number] = [141, 0.05, -12];
const suave = (x: number) => x * x * (3 - 2 * x), sai = (x: number) => 1 - (1 - x) ** 3, entra = (x: number) => x ** 3, reta = (x: number) => x;
const u01 = (f: number, a: number, b: number) => clamp((f - a) / (b - a), 0, 1);

const GUARDA: Partial<Pose25> = { lx: -6, ly: -34, lz: 158, rx: -26, ry: -52, rz: 104, lPunho: 1, rPunho: 1, lPalma: 0.2, rPalma: 0.2, y: -34, frente: 9, lAbre: 66, rAbre: 66 };
const BRAVO: Partial<Pose25> = { sobrDentro: 9, sobrFora: -5, sobrSobe: -1, sorriso: -0.15, olho: 0.86 };
const T: Trecho[] = [
  // parado: muda o peso de perna e olha para o lado antes de virar (a cabeça puxa, depois o peito, depois a bacia)
  [2, 14, { x: -10, lado: -4, cabLado: 3 }], [16, 24, { olhaX: 1, sobrSobe: -6 }], [18, 28, { cabGiro: 42, torcao: -8 }],
  [24, 34, { torcao: 26, x: 8, lado: 3, sorriso: 0.5 }],
  // volta devagar, em quatro passos
  [30, 48, { giro: 95 }], [48, 66, { giro: 190 }], [66, 84, { giro: 285 }], [84, 97, { giro: 360 }],
  [29, 37, { peR: 95 }, reta], [38, 46, { peL: 95 }, reta], [48, 56, { peR: 190 }, reta], [57, 65, { peL: 190 }, reta], [66, 74, { peR: 285 }, reta], [75, 83, { peL: 285 }, reta], [84, 90, { peR: 360 }, reta], [90, 96, { peL: 360 }, reta],
  [30, 44, { lx: 70, lz: -30, rx: 60, rz: 50, ly: -255, ry: -255 }], [60, 74, { lx: 50, lz: 60, rx: 74, rz: -30 }], [84, 92, { cabGiro: 8, torcao: 4, olhaX: 0 }],
  // olha por cima do ombro quando está de costas
  [52, 60, { cabGiro: 62, olhaX: 0.6 }], [70, 80, { cabGiro: 30, olhaX: 0.4 }],
  // guarda: desce o corpo e sobe os punhos
  [94, 104, { ...GUARDA, ...BRAVO, x: 0, lado: 0, cabGiro: 0, cabLado: 0, torcao: -14, cabFrente: 6 }, sai], [98, 103, { lFrente: 34, rFrente: -20 }],
  [105, 110, { y: -20 }], [110, 115, { y: -38 }],
  // giro rápido: torce para o lado contrário, agacha, salta girando com os braços fechados
  [114, 122, { giro: 318, torcao: -42, y: -92, frente: 22, cabGiro: 48, lx: -70, lz: 130, rx: 10, rz: 40, peL: 345, peR: 345 }, sai],
  [123, 137, { giro: 720, peL: 720, peR: 720 }, (x) => sai(x) * 0.6 + suave(x) * 0.4], [123, 128, { torcao: 20, cabGiro: 30, y: 62, frente: 6 }, sai], [130, 137, { y: -60 }, entra],
  [124, 129, { lx: -50, ly: -60, lz: 90, rx: -50, ry: -70, rz: 90 }],
  // cai já com o punho puxado lá atrás
  [133, 140, { torcao: -52, cabGiro: 48, lx: 14, ly: -66, lz: -36, rx: -30, ry: -20, rz: 190, lFrente: -40, rFrente: 60, lAbre: 74, frente: 4, dentes: 1, lado: -4 }, sai],
  // SOCO: 4 quadros até esticar, com o corpo inteiro atrás
  [142, 146, { torcao: 46, cabGiro: -38, lx: 176, ly: 38, lz: 236, lPalma: 1, rx: 30, ry: -80, rz: 40, frente: 20, y: -52, z: 70, x: 20, lFrente: 60, lTam: 1.6, dentes: 0, boca: 1.05, sorriso: -0.3, lado: 4, cabFrente: -6 }, entra],
  [147, 153, { lx: 138 }], [149, 158, { lTam: 1.35 }], [156, 166, { lz: 228 }],
  // recolhe, relaxa, sacode a mão e sorri
  [168, 178, { ...GUARDA, torcao: -10, cabGiro: 6, z: 0, x: 0, lTam: 1, boca: 0, lFrente: 20, rFrente: -10, lado: 0, cabFrente: 0, lPalma: 0.2 }, suave],
  [182, 192, { y: -4, frente: 0, torcao: 10, cabGiro: 12, sobrDentro: 0, sobrFora: 0, sobrSobe: -5, olho: 1, sorriso: 0.95, lAbre: 48, rAbre: 48, lFrente: 4, rFrente: 0, rx: 34, ry: -262, rz: 18, rPunho: 0.35, rPalma: 0, lx: 30, ly: -70, lz: 150, lPunho: 0.3 }],
  [188, 191, { lx: 120, ly: -50, lPunho: 0 }], [191, 194, { lx: -30, ly: -80 }], [194, 197, { lx: 120, ly: -50 }], [197, 200, { lx: -30, ly: -80 }], [200, 203, { lx: 80 }], // sacode
  [206, 216, { lx: 26, ly: -268, lz: 24, lPunho: 0.35, torcao: -14, cabGiro: -26, cabLado: 6, x: -8, lado: -3 }], [212, 218, { boca: 0.75, sorriso: 1 }],
  // piscadas
  ...[10, 100, 180, 208].flatMap((f): Trecho[] => [[f, f + 2, { pisca: 1 }], [f + 3, f + 5, { pisca: 0 }]]),
];
const pose0 = animar25(T, G25_FRAMES + 1);
export const poseGiro = (f: number): Pose25 => {
  const P = { ...pose0(f) }, v = (c: "peL" | "peR") => Math.abs(pose0(f + 1)[c] - pose0(f - 1)[c]) / 2;
  const resp = Math.sin((f / 30) * 2 * Math.PI * (f > 165 ? 1.1 : 0.55)), q = f > 165 && f < 200 ? 1.8 : 1;
  P.frente += resp * 0.9 * q; P.ly += resp * 3 * q; P.ry += resp * 3 * q; P.y += resp * 1.6 * q; P.cabFrente -= resp * 0.7;
  if (f < 118) { P.lSobe += Math.min(46, v("peL") * 3.4); P.rSobe += Math.min(46, v("peR") * 3.4); } // o pé que gira sai do chão
  if (f >= BATE && f < BATE + 12) { const d = Math.exp(-(f - BATE) / 3.5), t = f % 2 ? 1 : -1; P.lx += t * 5 * d; P.ly -= t * 7 * d; P.cabLado += t * 2 * d; } // o braço treme na batida
  return P;
};

/** câmera: quase parada no giro devagar, chega perto no soco e depois anda em volta */
export const camGiro = (f: number): Cam3 => {
  const a = suave(u01(f, 0, 110)), b = suave(u01(f, 112, 142)), c = suave(u01(f, 168, 224)), volta = rad(lerp(lerp(14, -6, a), 3, b) - 46 * c);
  let d = lerp(lerp(4.3, 3.9, a), 2.05, b), alt = lerp(lerp(1.25, 1.05, a), 1.2, b), mira = lerp(0.92, 1.12, b), fov = lerp(34, 60, b);
  const soco = sai(u01(f, BATE - 3, BATE + 1)) * (1 - suave(u01(f, 164, 180))); d -= 0.72 * soco; fov += 14 * soco;
  d = lerp(d, 3.5, c); alt = lerp(alt, 1.35, c); mira = lerp(mira, 0.98, c); fov = lerp(fov, 36, c);
  const k = f >= BATE ? Math.exp(-(f - BATE) / 4) : 0, tx = Math.sin(f * 2.9) * 0.035 * k, ty = Math.cos(f * 3.7) * 0.04 * k;
  return { pos: [CHAO[0] + Math.sin(volta) * d + tx, CHAO[1] + alt + ty, CHAO[2] + Math.cos(volta) * d], look: [CHAO[0] + tx * 2, CHAO[1] + mira + ty, CHAO[2]], fov, roll: 0.05 * soco };
};
export const telaCom = (c: Cam3): Tela => {
  const cam = new THREE.PerspectiveCamera(c.fov, G25_W / G25_H, 0.03, 800);
  cam.position.set(...c.pos); cam.lookAt(...c.look); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  return { cam, W: G25_W, H: G25_H };
};

type G = CanvasRenderingContext2D;
/** riscos do giro: arcos em volta do corpo que seguem a rotação. `frente` = só a parte na frente do boneco (a outra vai atrás dele) */
const riscosGiro = (g: G, f: number, t: Tela, frente: boolean) => {
  const al = clamp((f - 123) / 3, 0, 1) * clamp((137 - f) / 5, 0, 1); if (al <= 0) return;
  const P = poseGiro(f), meio = naTela(t, new THREE.Vector3(...CHAO)).d; g.save(); g.globalAlpha = 0.75 * al; g.fillStyle = "#fff8e6";
  [[0.62, 0.4, 150], [1.0, 0.47, 175], [1.3, 0.42, 130]].forEach(([h, raio, arco], i) => {
    let a: [number, number][] = [], b: [number, number][] = [];
    const fecha = () => { if (a.length > 1) { g.beginPath(); [...a, ...b.reverse()].forEach(([x, y], n) => (n ? g.lineTo(x, y) : g.moveTo(x, y))); g.fill(); } a = []; b = []; };
    for (let q = 0; q <= 60; q++) {
      const u = q / 60, an = rad(P.giro + i * 95 - 15 - arco * u), p = naTela(t, new THREE.Vector3(CHAO[0] + Math.sin(an) * raio, CHAO[1] + h + P.y * 0.002 - 0.07 * u, CHAO[2] + Math.cos(an) * raio));
      if ((p.d < meio) !== frente) { fecha(); continue; }
      const w = 10 * p.k * Math.sin(Math.PI * Math.sqrt(u)); a.push([p.x, p.y - w]); b.push([p.x, p.y + w]);
    }
    fecha();
  });
  g.restore();
};
/** linhas de velocidade em volta do punho, saindo do centro para as bordas */
export const linhas = (g: G, cx: number, cy: number, r0: number, al: number, f: number) => {
  g.save(); g.globalAlpha = al; g.fillStyle = "#fffaf0";
  for (let i = 0; i < 44; i++) {
    const h = Math.abs(Math.sin(i * 127.1 + Math.floor(f / 2) * 311.7) * 43758.5) % 1, a = ((i + h * 0.8) / 44) * Math.PI * 2, r = r0 * (1.1 + h * 0.55), w = 0.006 + 0.014 * h;
    g.beginPath(); g.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); g.lineTo(cx + Math.cos(a - w) * 2400, cy + Math.sin(a - w) * 2400); g.lineTo(cx + Math.cos(a + w) * 2400, cy + Math.sin(a + w) * 2400); g.fill();
  }
  g.restore();
};
export const poeira = (g: G, t: Tela, f: number, f0: number, x: number, z: number, forca: number) => {
  const q = f - f0; if (q < 0 || q > 20) return; const u = q / 20;
  for (let i = 0; i < 12; i++) {
    const h = Math.abs(Math.sin(i * 91.7 + f0) * 9973.1) % 1, a = (i / 12) * Math.PI * 2 + h, r = (0.12 + forca * 0.5 * sai(u)) * (0.7 + h * 0.5);
    const p = naTela(t, new THREE.Vector3(CHAO[0] + x + Math.cos(a) * r, CHAO[1] + 0.03 + 0.12 * u * h, CHAO[2] + z + Math.sin(a) * r));
    g.save(); g.filter = `blur(${(7 * p.k).toFixed(1)}px)`; g.globalAlpha = 0.5 * (1 - u); g.fillStyle = h > 0.5 ? "#d9b48a" : "#c79a6b"; g.beginPath(); g.arc(p.x, p.y, (16 + 30 * u) * (0.6 + h) * p.k * forca, 0, 7); g.fill(); g.restore();
  }
};

let folha: HTMLCanvasElement | null = null;
/** desenha o boneco numa folha à parte para receber a luz laranja do fim de tarde sem manchar o fundo */
export const noFimDeTarde = (g: G, pinta: (q: G) => void) => {
  const c = folha ?? (folha = Object.assign(document.createElement("canvas"), { width: G25_W, height: G25_H })), q = c.getContext("2d")!;
  q.globalCompositeOperation = "source-over"; q.clearRect(0, 0, G25_W, G25_H); pinta(q);
  q.globalCompositeOperation = "source-atop"; q.fillStyle = "rgba(255,150,80,0.08)"; q.fillRect(0, 0, G25_W, G25_H); g.drawImage(c, 0, 0);
};
/** anel de clarão que abre (u de 0 a 1); r = raio inicial em unidades de papel */
export const clarao = (g: G, x: number, y: number, k: number, u: number, r: number) => {
  g.save(); g.globalAlpha = 1 - u; g.strokeStyle = "#fff6dc"; g.lineWidth = 34 * (1 - u) * Math.min(1, r / 40); g.beginPath(); g.arc(x, y, r * (1 + 1.13 * sai(u)) * k, 0, 7); g.stroke(); g.restore();
};
export const desenharGiro = (g: G, f: number) => {
  g.clearRect(0, 0, G25_W, G25_H);
  const t = telaCom(camGiro(f)), P = poseGiro(f), C: Corpo25 = esqueleto(P, CHAO);
  sombra25(g, C, t, CHAO[1]);
  poeira(g, t, f, 124, 0, 0, 0.8); poeira(g, t, f, 138, 0, 0.05, 1.1);
  riscosGiro(g, f, t, false);
  const soco = f >= BATE - 2 && f < BATE + 22, punho = naTela(t, C.mao[0]);
  if (soco) { const al = f < BATE ? 0.4 : 0.85 * Math.exp(-(f - BATE) / 9); linhas(g, punho.x, punho.y, 60 * punho.k, al, f); }
  noFimDeTarde(g, (q) => boneco25(q, IVOU, P, C, t));
  riscosGiro(g, f, t, true);
  if (f >= BATE && f < BATE + 5) clarao(g, punho.x, punho.y, punho.k, (f - BATE) / 5, 62);
};
