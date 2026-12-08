// O CHÃO DO MUNDO: a altura do terreno (ALT) e as vias amostradas.
// O bairro do Ivou fica numa baixada (altura 0) entre o morro de trás (z < -36), o da frente (z > 34) e a serra a oeste
// (x de 34 a -150). A Estrada da Serra passa num vão aberto na serra e chega à Vila São Pedro, na outra baixada (x < -150).
// Cada via "corta" o morro: em volta dela o chão fica no nível da pista (plano) e volta ao morro aos poucos (queda).
import * as THREE from "three";
import { VIAS, Via } from "./mapa";

const sm = (a: number, b: number, v: number) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };

/** o morro "cru", sem as vias */
export const ALT0 = (x: number, z: number) => {
  const n = Math.sin(x * 0.045) * 2.2 + Math.sin(x * 0.11 + z * 0.07) * 1.3 + Math.sin(z * 0.09) * 1.0;
  const serra = sm(34, -30, x) * (1 - sm(-95, -150, x)) * (26 + n * 2);
  const tras = z < -36 ? sm(-38, -125, z) * (30 + n * 2.5) + Math.max(0, n) * sm(-38, -55, z) : 0;
  const frente = z > 34 ? sm(36, 120, z) * (16 + n * 1.5) + Math.max(0, n * 0.6) * sm(36, 50, z) : 0;
  return serra + tras + frente;
};

/** uma via amostrada a cada ~2 m: pontos, direção, altura da pista e distância corrida */
export type Amostra = { via: Via; p: [number, number][]; t: [number, number][]; h: number[]; s: number[]; bb: [number, number, number, number] };
const amostrar = (via: Via): Amostra => {
  let pts: [number, number][];
  if (via.suave && via.pts.length > 2) {
    const c = new THREE.CatmullRomCurve3(via.pts.map(([x, z]) => new THREE.Vector3(x, 0, z)), false, "centripetal");
    const n = Math.max(8, Math.round(c.getLength() / 2));
    pts = c.getSpacedPoints(n).map((v) => [v.x, v.z]);
  } else {
    pts = [];
    for (let i = 0; i + 1 < via.pts.length; i++) {
      const [a, b] = [via.pts[i], via.pts[i + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(L / 2));
      for (let k = 0; k < n; k++) pts.push([a[0] + (b[0] - a[0]) * (k / n), a[1] + (b[1] - a[1]) * (k / n)]);
    }
    pts.push(via.pts[via.pts.length - 1]);
  }
  const t = pts.map((_, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)]; const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / L, (b[1] - a[1]) / L] as [number, number]; });
  const s: number[] = [0]; for (let i = 1; i < pts.length; i++) s.push(s[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  // altura da pista: o morro alisado ao longo da via (sem degraus bruscos); a estrada fica no 0
  const raw = pts.map(([x, z]) => (via.zero ? 0 : ALT0(x, z)));
  let h = raw.slice();
  for (let it = 0; it < 6; it++) h = h.map((_, i) => { let a = 0, c = 0; for (let k = -5; k <= 5; k++) { const j = i + k; if (j >= 0 && j < h.length) { a += h[j]; c++; } } return a / c; });
  if (!via.zero) h[0] = raw[0]; // a ponta de baixo encosta na rua do bairro
  const pad = via.meia + Math.max((via.plano ?? 0) + (via.queda ?? 0), (via.calc ?? 1.8) + 3);
  const xs = pts.map((p) => p[0]), zs = pts.map((p) => p[1]);
  return { via, p: pts, t, h, s, bb: [Math.min(...xs) - pad, Math.min(...zs) - pad, Math.max(...xs) + pad, Math.max(...zs) + pad] };
};
export const AMOSTRAS: Amostra[] = VIAS.map(amostrar);

/** ponto mais perto de uma via: distância, altura da pista ali, índice e "lado" (+ à esquerda da direção) */
export const perto = (a: Amostra, x: number, z: number) => {
  let best = 1e9, bi = 0, bk = 0;
  for (let i = 0; i + 1 < a.p.length; i++) {
    const [x0, z0] = a.p[i], [x1, z1] = a.p[i + 1], dx = x1 - x0, dz = z1 - z0, L2 = dx * dx + dz * dz || 1;
    const k = Math.max(0, Math.min(1, ((x - x0) * dx + (z - z0) * dz) / L2));
    const d = Math.hypot(x - (x0 + dx * k), z - (z0 + dz * k));
    if (d < best) { best = d; bi = i; bk = k; }
  }
  const h = a.h[bi] + (a.h[Math.min(a.h.length - 1, bi + 1)] - a.h[bi]) * bk;
  return { d: best, h, i: bi, k: bk };
};

/** a altura do chão em (x, z), já com as vias cortando o morro */
export const ALT = (x: number, z: number) => {
  let h = ALT0(x, z);
  for (const a of AMOSTRAS) {
    if (a.via.pronta || a.via.plano === undefined) continue;
    if (x < a.bb[0] || x > a.bb[2] || z < a.bb[1] || z > a.bb[3]) continue;
    const q = perto(a, x, z), w = 1 - sm(a.via.meia + a.via.plano!, a.via.meia + a.via.plano! + (a.via.queda ?? 0), q.d);
    if (w > 0) h = h * (1 - w) + q.h * w;
  }
  return h;
};

/** um ponto (x, z) está em cima de alguma via (com a calçada e uma folga)? */
export const naVia = (x: number, z: number, folga = 0.3) => {
  for (const a of AMOSTRAS) {
    const m = a.via.meia + (a.via.calc ?? 1.8) + folga;
    if (x < a.bb[0] || x > a.bb[2] || z < a.bb[1] || z > a.bb[3]) continue;
    if (perto(a, x, z).d < m) return true;
  }
  return false;
};
