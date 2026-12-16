// ANDAR, VIRAR E ALCANÇAR no boneco 2.5D (15/12/2026, teste "tudo em 2.5D").
// O pé do 2.5D é posto em relação ao `chao` do boneco (lFrente/rFrente, em unidades de papel). Por isso dá para travar o pé no chão de verdade:
// o pé de apoio fica parado no mundo e o `chao` anda; o outro pé vai em arco até a próxima pisada. Nada escorrega, em qualquer velocidade.
//   const a = passos25(s, D);            // s = metros já andados (de 0 até a.fim), D = distância até onde ele para
//   esqueleto({ ...POSE0, ...a.pose, giro: g, peL: g, peR: g }, noCaminho(a.chao), L.anat)
//   virar25(de, para, u)  -> gira no lugar dando passinhos (o pé que gira sai do chão)
//   alcanca25(P, chao, L.anat, "r", alvo) -> os canais da mão (rx, ry, rz) que levam o punho até um ponto do mundo
import * as THREE from "three";
import type { Corpo } from "./corpo25";
import { M, POSE0, Pose25, esqueleto } from "./papel25";
import { clamp, lerp } from "./papel";

const sino = (x: number) => x * x * (3 - 2 * x);
export type Passo25 = { pose: Partial<Pose25>; /** quanto o corpo andou (m), para pôr o chão do boneco */ chao: number; /** s em que os dois pés terminam juntos */ fim: number };
/** caminhada com o pé travado. passo = comprimento de uma passada (m); o último passo fecha os pés juntos */
export const passos25 = (s: number, D: number, o: { passo?: number; altura?: number; braco?: number } = {}): Passo25 => {
  // largada e chegada com MEIO passo de corpo (16/12/2026: a ficha por quadro mostrou os dois pés no ar por 11 q no 1º passo,
  // porque o corpo andava um passo inteiro com o pé de trás parado no 0 e a perna não alcançava o chão). Pés pousam em 0, Lp, 2Lp ... D.
  const N = Math.max(1, Math.round(D / (o.passo ?? 0.55))), Lp = D / N, fim = D;
  s = clamp(s, 0, fim);
  const chao = s;
  let n: number, u: number;
  if (s < Lp / 2) { n = 0; u = s / (Lp / 2); }
  else if (s >= D - Lp / 2) { n = N; u = clamp((s - (D - Lp / 2)) / (Lp / 2), 0, 1); }
  else { n = Math.floor((s - Lp / 2) / Lp) + 1; u = (s - (n - 0.5) * Lp) / Lp; }
  const pisa = (k: number) => clamp(k * Lp, 0, D);
  const apoio = n % 2, pe = [0, 0], sobe = [0, 0];
  pe[apoio] = pisa(n); const ar = 1 - apoio, ua = sino(u); pe[ar] = lerp(pisa(n - 1), pisa(n + 1), ua);
  const anda = pisa(n + 1) - pisa(n - 1) > 1e-3 ? 1 : 0; // parado: nenhum pé sobe
  sobe[ar] = anda * (o.altura ?? 52) * 1.25 * Math.sin(Math.PI * u) * (1 - u ** 4); // sai rápido do chão (sem arrastar) e pousa devagar (com sin puro ele batia a toda)
  const rel = (i: number) => (pe[i] - chao) / M, frente = (i: number) => clamp((pe[i] - chao) / Lp, -1, 1);
  const vai = anda * (n < N ? 1 : 1 - u), br = (o.braco ?? 1) * vai;
  // corpo: mais baixo quando as pernas estão abertas, mais alto no meio do apoio; o ombro gira contra o quadril
  const y = -34 * vai + 14 * vai * Math.sin(Math.PI * u) ** 2 /* sin²: sobe-e-desce liso entre passos; mais baixo: perna nunca 100% esticada (a ficha achou o joelho estalando a 99,8%) */, tor = 9 * br * (frente(0) - frente(1)) * 0.5;
  return {
    chao, fim,
    pose: {
      y, frente: 4 * vai, torcao: tor, cabGiro: -tor * 0.6, lado: 2.5 * vai * (apoio ? 1 : -1) * Math.sin(Math.PI * u) ** 2,
      lFrente: rel(0), rFrente: rel(1), lSobe: sobe[0], rSobe: sobe[1], lAbre: lerp(POSE0.lAbre, 24, vai), rAbre: lerp(POSE0.rAbre, 24, vai),
      // braço contrário à perna: perna esquerda na frente = braço esquerdo atrás. Parado (vai = 0) termina EXATAMENTE na POSE0,
      // para a troca de "andando" para a pose da cena não dar tranco (a ficha por quadro achou o tranco nos dois braços).
      lx: lerp(POSE0.lx, 22, vai), ly: lerp(POSE0.ly, -262, vai) + 10 * br, lz: lerp(POSE0.lz, 18, vai) - 78 * br * frente(0),
      rx: lerp(POSE0.rx, 22, vai), ry: lerp(POSE0.ry, -262, vai) + 10 * br, rz: lerp(POSE0.rz, 18, vai) - 78 * br * frente(1), lPunho: lerp(POSE0.lPunho, 0.35, vai), rPunho: lerp(POSE0.rPunho, 0.35, vai),
    },
  };
};
/** caminho reto de A para B: giro em graus (0 = olhando para +z) e o ponto do chão a s metros */
export const reta25 = (A: [number, number, number], B: [number, number, number]) => {
  const dx = B[0] - A[0], dz = B[2] - A[2], D = Math.hypot(dx, dz), giro = (Math.atan2(dx, dz) * 180) / Math.PI;
  return { D, giro, em: (s: number): [number, number, number] => [A[0] + (dx * s) / D, lerp(A[1], B[1], s / D), A[2] + (dz * s) / D] };
};
/** gira no lugar dando passinhos: o pé de dentro vai primeiro, o corpo vem junto e o outro pé fecha */
export const virar25 = (de: number, para: number, u: number): Partial<Pose25> => {
  u = clamp(u, 0, 1); const g = lerp(de, para, sino(u)), d = para - de, primeiro = d > 0 ? "L" : "R";
  // o pé só gira enquanto está no alto (meio da subida); perto do chão ele fica parado, senão escorrega
  const a = sino(clamp((u / 0.6 - 0.2) / 0.6, 0, 1)), b = sino(clamp(((u - 0.4) / 0.6 - 0.2) / 0.6, 0, 1)), pa = lerp(de, para, a), pb = lerp(de, para, b);
  // sin² em vez de sin: o pé sai e pousa devagar (com sin ele saía do chão já na velocidade máxima, tranco que a ficha achou)
  const sobeA = Math.abs(d) > 5 ? 38 * Math.sin(Math.PI * clamp(u / 0.6, 0, 1)) ** 2 : 0, sobeB = Math.abs(d) > 5 ? 38 * Math.sin(Math.PI * clamp((u - 0.4) / 0.6, 0, 1)) ** 2 : 0;
  return primeiro === "L" ? { giro: g, peL: pa, peR: pb, lSobe: sobeA, rSobe: sobeB, cabGiro: 14 * Math.sign(d) * Math.sin(Math.PI * u) } : { giro: g, peR: pa, peL: pb, rSobe: sobeA, lSobe: sobeB, cabGiro: 14 * Math.sign(d) * Math.sin(Math.PI * u) };
};
/** canais da mão que põem o PUNHO num ponto do mundo (o resto do corpo como está em P). Três voltas, porque o ombro anda com o braço */
export const alcanca25 = (P: Pose25, chao: [number, number, number], an: Corpo | undefined, lado: "l" | "r", alvo: THREE.Vector3): Partial<Pose25> => {
  const i = lado === "r" ? 1 : 0, s = i ? 1 : -1, Q = { ...POSE0, ...P };
  for (let k = 0; k < 3; k++) {
    const C = esqueleto(Q, chao, an), S = C.ombro[i], d = alvo.clone().sub(S).divideScalar(M), X = C.peito.X, Y = C.peito.Y, Z = C.peito.Z;
    const folga = 30 * Math.max(0, an?.peso ?? 0) * clamp((-d.dot(Y) - 60) / 200, 0, 1);
    const mx = s * d.dot(X) - folga, my = d.dot(Y), mz = d.dot(Z);
    if (i) { Q.rx = mx; Q.ry = my; Q.rz = mz; } else { Q.lx = mx; Q.ly = my; Q.lz = mz; }
  }
  return i ? { rx: Q.rx, ry: Q.ry, rz: Q.rz } : { lx: Q.lx, ly: Q.ly, lz: Q.lz };
};
/** mistura de poses canal a canal (troca sem pulo) */
export const mistura25 = (a: Partial<Pose25>, b: Partial<Pose25>, u: number): Partial<Pose25> => {
  if (u <= 0) return a; if (u >= 1) return { ...a, ...b }; const o: Partial<Pose25> = { ...a };
  for (const k of Object.keys(b) as (keyof Pose25)[]) o[k] = lerp(a[k] ?? POSE0[k], b[k]!, u);
  return o;
};
