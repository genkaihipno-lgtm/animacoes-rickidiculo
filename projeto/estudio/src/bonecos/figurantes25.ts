// FIGURANTES E COORDENAÇÃO NO 2.5D: tiques, reações e vida própria com esqueleto 3D (o irmão de figurantes.ts).
// Cada gesto diz ONDE a mão encosta (um ponto do corpo: queixo, nuca, barriga...), e o ponto anda junto com o corpo. Por isso a mão
// nunca atravessa nem erra o lugar. Ordem: olhos, cabeça, tronco, braço, dedos (as folgas de cada canal estão em fluido25).
// Uso: const eu = figurante25({ seed: 3, jeito: "nervoso", eventos: [{ f: 120, tipo: "susto", x: 0.6 }] }, onde, L.anat, 500);
//      const { P, rosto } = eu(q); desenhe com esqueleto(P, onde, L.anat) e boneco25(..., { face: rosto }).
import * as THREE from "three";
import type { NomeExpressao, Rosto } from "./rosto";
import { hash, piscar } from "./movimento";
import { clamp, lerp } from "./papel";
import { Corpo25, Look25, M, Pose25, Trecho, esqueleto } from "./papel25";
import { Ponto3, fluido25, maoEm25, rostos, sino } from "./luta25";

type V = THREE.Vector3;
export type Marco25 = "topo" | "nuca" | "orelha" | "testa" | "olho" | "nariz" | "boca" | "queixo" | "bochecha" | "peito" | "coracao" | "barriga" | "quadril" | "bracoOposto" | "pulsoOposto" | "ombroOposto" | "frente" | "alto" | "lado";
/** ponto do corpo no mundo. s = lado da mão (-1 ou 1) */
export const marco25 = (C: Corpo25, m: Marco25, s: -1 | 1): V => {
  const H = (x: number, y: number, z: number) => C.cabeca.o.clone().addScaledVector(C.cabeca.X, x * 74 * M).addScaledVector(C.cabeca.Y, y * 74 * M).addScaledVector(C.cabeca.Z, z * 74 * M), T = (h: number, x: number, z: number) => { const b = C.espinha(h); return b.o.clone().addScaledVector(b.X, x * M).addScaledVector(b.Z, z * M); }, o = s > 0 ? 0 : 1;
  switch (m) {
    case "topo": return H(s * 0.62, 0.82, 0.1); case "nuca": return H(s * 0.35, -0.35, -0.98); case "orelha": return H(s * 1.05, -0.1, 0); case "testa": return H(s * 0.3, 0.5, 0.95); case "olho": return H(s * 0.38, 0.02, 1.02); case "nariz": return H(s * 0.06, -0.24, 1.16);
    case "boca": return H(s * 0.08, -0.55, 1.12); case "queixo": return H(s * 0.12, -0.95, 0.86); case "bochecha": return H(s * 0.78, -0.35, 0.72); case "peito": return T(196, s * 36, 66); case "coracao": return T(190, -s * 30, 68); case "barriga": return T(100, s * 20, 70); case "quadril": return T(44, s * 84, 8);
    case "bracoOposto": return C.ombro[o].clone().lerp(C.cotovelo[o], 0.7).addScaledVector(C.peito.Z, 40 * M); case "pulsoOposto": return C.punho[o].clone().addScaledVector(C.peito.Z, 34 * M).addScaledVector(C.peito.X, -s * -10 * M); case "ombroOposto": return C.ombro[o].clone().addScaledVector(C.peito.Z, 46 * M);
    case "frente": return T(176, s * 26, 170); case "alto": return T(250, s * 150, 40).setY(C.cabeca.o.y + 0.34); case "lado": return T(120, s * 190, 110);
  }
};
type Alvo = { m: Marco25; folga?: number; /** vezes por segundo, para o lado e para cima (unidades de papel) */ esfrega?: [number, number, number] };
export type Gesto25 = { dur: number; l?: Alvo; r?: Alvo; pose?: (s: -1 | 1) => Partial<Pose25>; rosto?: NomeExpressao; /** tremida do corpo: [vezes por segundo, força] */ sacode?: [number, number]; pe?: boolean };
/** gesto com a mão de fora (r). No lado -1 tudo é espelhado */
export const TIQUES25 = {
  cocarCabeca: { dur: 46, r: { m: "topo", esfrega: [3.4, 9, 4] }, pose: (s) => ({ cabLado: s * 8, rPunho: 0.35, lPunho: 0.35, lado: s * -2 }), rosto: "confuso" }, cocarNuca: { dur: 44, r: { m: "nuca", esfrega: [3, 4, 8] }, pose: (s) => ({ cabFrente: 10, cabLado: s * -5, rPunho: 0.3 }), rosto: "sorrisoNervoso" },
  cocarNariz: { dur: 26, r: { m: "nariz", folga: 62, esfrega: [5, 5, 2] }, pose: () => ({ rAponta: 1, rPunho: 1, cabFrente: 4 }) }, cocarBraco: { dur: 44, r: { m: "bracoOposto", esfrega: [3.4, 2, 12] }, pose: (s) => ({ torcao: s * 9, cabGiro: s * 18, cabFrente: 12, rPunho: 0.4 }) }, cocarBarriga: { dur: 46, r: { m: "barriga", esfrega: [2.8, 12, 3] }, pose: () => ({ frente: -3, rPunho: 0.4 }), rosto: "entediado" },
  esfregarOlho: { dur: 34, r: { m: "olho", folga: 40, esfrega: [4.4, 5, 3] }, pose: () => ({ rPunho: 0.9, cabFrente: 9, pisca: 0.6 }), rosto: "entediado" }, bocejar: { dur: 54, r: { m: "boca", folga: 52 }, pose: () => ({ frente: -6, cabFrente: -12, rPunho: 0.15 }), rosto: "bocejo" }, limparSuor: { dur: 34, r: { m: "testa", folga: 30, esfrega: [0.9, 34, 2] }, pose: (s) => ({ cabLado: s * -5, rPunho: 0.5 }), rosto: "preocupado" },
  pensar: { dur: 70, r: { m: "queixo", folga: 40, esfrega: [0.8, 2, 2] }, l: { m: "barriga" }, pose: (s) => ({ cabLado: s * 6, cabFrente: 5, rPunho: 0.75, olhaX: s * 0.5, olhaY: -0.4 }), rosto: "curioso" }, olharRelogio: { dur: 46, l: { m: "frente", folga: 20 }, pose: (s) => ({ cabFrente: 22, cabGiro: s * -12, lPunho: 0.6, lPalma: 1, olhaY: 0.5 }), rosto: "entediado" },
  maoNaCintura: { dur: 80, r: { m: "quadril", folga: 16 }, pose: (s) => ({ x: s * 9, lado: s * -4, rPunho: 0.5 }) }, maosNaCintura: { dur: 80, l: { m: "quadril", folga: 16 }, r: { m: "quadril", folga: 16 }, pose: () => ({ frente: -3, lPunho: 0.5, rPunho: 0.5 }), rosto: "determinado" }, bracosCruzados: { dur: 90, l: { m: "bracoOposto", folga: 30 }, r: { m: "bracoOposto", folga: 44 }, pose: (s) => ({ frente: -3, lado: s * 2, lPunho: 0.4, rPunho: 0.5 }), rosto: "cetico" as NomeExpressao },
  esfregarMaos: { dur: 44, l: { m: "frente", folga: 34, esfrega: [2.6, 5, 5] }, r: { m: "frente", folga: 34, esfrega: [2.6, -5, -5] }, pose: () => ({ frente: 6, lPunho: 0.15, rPunho: 0.15 }), rosto: "planoMaligno" }, espreguicar: { dur: 62, l: { m: "alto" }, r: { m: "alto" }, pose: (s) => ({ frente: -10, lado: s * 7, cabFrente: -12, lPunho: 0.9, rPunho: 0.9, y: 5 }), rosto: "bocejo" },
  olharEmVolta: { dur: 70, pose: (s) => ({ cabGiro: s * 48, torcao: s * 12, olhaX: s * 0.7 }) }, trocarPeso: { dur: 60, pose: (s) => ({ x: s * 15, lado: s * -5, giro: s * 4 }) }, suspirar: { dur: 50, pose: () => ({ frente: 9, cabFrente: 15, y: -4 }), rosto: "entediado" }, baterPe: { dur: 60, pose: () => ({ cabFrente: 4 }), rosto: "entediado", pe: true },
} satisfies Record<string, Gesto25>;
export type Tique25 = keyof typeof TIQUES25;
export type Evento25 = { f: number; tipo: keyof typeof REACOES25; /** -1..1: de que lado aconteceu (esquerda ou direita da pessoa) */ x?: number; dur?: number };
export const REACOES25 = {
  susto: [{ dur: 40, l: { m: "peito", folga: 60 }, r: { m: "peito", folga: 60 }, pose: () => ({ frente: -13, y: -10, lPunho: 0, rPunho: 0, cabFrente: -6 }), rosto: "surpresaAssustada", sacode: [9, 1.2] }, { dur: 40, r: { m: "boca", folga: 54 }, pose: (s) => ({ frente: -9, x: s * -8, rPunho: 0.1 }), rosto: "choque" }],
  comemora: [{ dur: 52, l: { m: "alto" }, r: { m: "alto" }, pose: () => ({ frente: -5, cabFrente: -10, lPunho: 1, rPunho: 1 }), rosto: "gritando", sacode: [2.4, 9] }, { dur: 52, r: { m: "alto", esfrega: [3, 12, 10] }, pose: (s) => ({ lado: s * -4, rPunho: 1 }), rosto: "sorrisao", sacode: [2.2, 6] }],
  graca: [{ dur: 54, r: { m: "barriga" }, l: { m: "barriga", folga: 50 }, pose: () => ({ frente: 15, cabFrente: -14 }), rosto: "sorrisao", sacode: [4, 4] }, { dur: 50, r: { m: "boca", folga: 50 }, pose: () => ({ frente: 7, rPunho: 0.25 }), rosto: "sorrisao", sacode: [4.4, 3] }],
  medo: [{ dur: 56, l: { m: "boca", folga: 50 }, r: { m: "boca", folga: 50 }, pose: () => ({ y: -22, frente: 8, lPunho: 0.8, rPunho: 0.8, lAbre: 30, rAbre: 30 }), rosto: "panico", sacode: [9, 1.5] }],
  duvida: [{ dur: 48, l: { m: "lado" }, r: { m: "lado" }, pose: (s) => ({ lPunho: 0, rPunho: 0, lPalma: -0.9, rPalma: -0.9, cabLado: s * 12 }), rosto: "confuso" }, { dur: 50, r: { m: "topo", esfrega: [3, 8, 3] }, pose: (s) => ({ cabLado: s * 9, rPunho: 0.35 }), rosto: "confuso" }],
  curiosidade: [{ dur: 56, pose: (s) => ({ frente: 13, lado: s * 5, cabLado: s * 8 }), rosto: "curioso" }],
} satisfies Record<string, Gesto25[]>;
export const JEITOS25: Record<string, { faz: Tique25[]; pausa: [number, number]; calma: number; rosto: NomeExpressao }> = {
  comum: { faz: ["trocarPeso", "cocarNariz", "olharEmVolta", "maoNaCintura", "cocarBraco"], pausa: [40, 90], calma: 1, rosto: "deadpan" }, nervoso: { faz: ["cocarNuca", "limparSuor", "olharEmVolta", "esfregarMaos", "baterPe"], pausa: [10, 34], calma: 1.5, rosto: "preocupado" }, tranquilo: { faz: ["bocejar", "espreguicar", "cocarBarriga", "trocarPeso"], pausa: [50, 120], calma: 0.8, rosto: "entediado" },
  impaciente: { faz: ["olharRelogio", "baterPe", "bracosCruzados", "suspirar"], pausa: [12, 40], calma: 1.1, rosto: "entediado" }, curioso: { faz: ["pensar", "olharEmVolta", "cocarCabeca"], pausa: [16, 50], calma: 1, rosto: "curioso" }, confiante: { faz: ["maosNaCintura", "bracosCruzados", "trocarPeso"], pausa: [26, 60], calma: 0.9, rosto: "determinado" },
};
/** espelha um pedaço de pose (o lado l vira r) */
const espelha = (p: Partial<Pose25>, s: -1 | 1): Partial<Pose25> => (s > 0 ? p : Object.fromEntries(Object.entries(p).map(([k, v]) => [/^[lr][A-Zxyz]/.test(k) ? (k[0] === "l" ? "r" : "l") + k.slice(1) : k, v]))) as Partial<Pose25>;
export type Pessoa25 = { seed: number; jeito?: keyof typeof JEITOS25; base?: Partial<Pose25>; eventos?: Evento25[]; /** faz só isto, nesta ordem: [quadro, tique, lado] */ roteiro?: [number, Tique25, (1 | -1)?][]; inicio?: number };
/** devolve a pessoa viva: q -> pose e rosto. `onde` pode mudar com o tempo */
export const figurante25 = (c: Pessoa25, onde: Ponto3, an: Look25["anat"], dur: number): ((q: number) => { P: Pose25; rosto: Rosto; fazendo: string }) => {
  const J = JEITOS25[c.jeito ?? "comum"], r = (n: number) => hash(c.seed * 13.7 + n * 2.93), lista: { f: number; g: Gesto25; s: -1 | 1; nome: string }[] = [], ev = (c.eventos ?? []).map((e, i) => { const l = REACOES25[e.tipo] as Gesto25[], g = l[Math.floor(r(50 + i) * l.length) % l.length]; return { f: e.f + 2 + r(60 + i) * 7, g: { ...g, dur: e.dur ?? g.dur }, s: (e.x ? (e.x > 0 ? 1 : -1) : r(70 + i) < 0.5 ? 1 : -1) as -1 | 1, nome: e.tipo, x: e.x ?? 0 }; });
  if (c.roteiro) for (const [f, n, s] of c.roteiro) lista.push({ f, g: TIQUES25[n] as Gesto25, s: s ?? 1, nome: n });
  else { let t = (c.inicio ?? 0) + r(1) * 40, ult = ""; for (let i = 0; i < 80 && t < dur; i++) { let n = J.faz[Math.floor(r(i * 3 + 2) * J.faz.length) % J.faz.length]; if (n === ult) n = J.faz[(J.faz.indexOf(n) + 1) % J.faz.length]; ult = n; const g = TIQUES25[n] as Gesto25; for (const e of ev) if (t < e.f + e.g.dur + 16 && t + g.dur > e.f - 4) t = e.f + e.g.dur + 16 + r(i + 90) * 20; lista.push({ f: t, g, s: r(i * 3 + 3) < 0.65 ? 1 : -1, nome: n }); t += g.dur + lerp(J.pausa[0], J.pausa[1], r(i * 3 + 4)); } }
  for (const e of ev) lista.push(e); lista.sort((a, b) => a.f - b.f);
  const tr: Trecho[] = [], ro: [number, NomeExpressao, number?][] = [[0, J.rosto, 0.7]], B = { ...(c.base ?? {}) }, zero = { x: 0, y: 0, frente: 0, lado: 0, torcao: 0, cabGiro: 0, cabFrente: 0, cabLado: 0, lPunho: 0.3, rPunho: 0.3, lPalma: 0, rPalma: 0, lAponta: 0, rAponta: 0, olhaX: 0, olhaY: 0, pisca: 0, lAbre: 46, rAbre: 46, ...B } as Partial<Pose25>;
  for (const i of lista) { const p = espelha(i.g.pose?.(i.s) ?? {}, i.s), x = (i as { x?: number }).x, olha = x !== undefined ? { olhaX: clamp(x * 1.2, -1, 1), cabGiro: x * 42 } : {}, giro = p.giro !== undefined ? { giro: (B.giro ?? 0) + p.giro } : {}, q: Partial<Pose25> = { ...p, ...olha, ...giro }, volta: Partial<Pose25> = {}; for (const k of Object.keys(q) as (keyof Pose25)[]) volta[k] = (zero[k] ?? B[k] ?? 0) as number; tr.push([i.f, i.f + 9, q], [i.f + i.g.dur - 9, i.f + i.g.dur + 4, volta]); if (i.g.rosto) ro.push([i.f - 1, i.g.rosto], [i.f + i.g.dur - 4, J.rosto, 0.7]); }
  const pose = fluido25(tr, dur + 30, B), face = rostos(ro, 6);
  return (q) => {
    const P = { ...pose(q) }, T = q / 30, sd = c.seed * 1.7, res = Math.sin(T * 2.1 + sd); let fazendo = "parado";
    // respiração, balanço lento e piscadas
    P.y += res * 1.1 * J.calma; P.frente += res * 0.9 * J.calma; P.x += Math.sin(T * 0.7 + sd) * 3 * J.calma; P.lado += Math.sin(T * 0.7 + sd + 0.6) * 0.9; P.ly += res * 2.4; P.ry += res * 2.4; P.cabGiro += Math.sin(T * 0.43 + sd * 2) * 4; P.pisca = Math.max(clamp(P.pisca, 0, 1), piscar(q, c.seed * 5 + 1));
    let S = P; const onde2 = onde;
    for (const i of lista) {
      const l = q - i.f, w = sino((l - 1) / 9) * (1 - sino((l - i.g.dur + 10) / 11)); if (l < -2 || l > i.g.dur + 4) continue; fazendo = i.nome;
      if (i.g.sacode && w > 0) { const o = Math.sin((l / 30) * Math.PI * 2 * i.g.sacode[0]) * i.g.sacode[1] * w; S = { ...S, y: S.y + (i.nome === "comemora" ? Math.max(0, o) * 2.4 : o), frente: S.frente + o * 0.3 }; }
      if (i.g.pe) { const o = Math.max(0, Math.sin((l / 30) * Math.PI * 2 * 2.6)) * 12 * w; if (i.s > 0) S = { ...S, rSobe: S.rSobe + o }; else S = { ...S, lSobe: S.lSobe + o }; }
      for (const [lado, a] of [["r", i.g.r], ["l", i.g.l]] as ["r" | "l", Alvo | undefined][]) {
        if (!a || w <= 0) continue; const s = ((lado === "r" ? 1 : -1) * i.s) as -1 | 1, C = esqueleto(S, onde2, an), alvo = marco25(C, a.m, s), na = sino((l - 10) / 5), fo = (l / 30) % 1.5 < 1.15 ? 1 : 0.2;
        if (a.esfrega) { const o = Math.sin((l / 30) * Math.PI * 2 * a.esfrega[0]) * na * fo * M; alvo.addScaledVector(C.peito.X, o * a.esfrega[1]).addScaledVector(C.peito.Y, o * a.esfrega[2]); }
        // a mão passa pela frente do corpo no caminho (nunca por dentro)
        alvo.addScaledVector(C.peito.Z, Math.sin(Math.PI * clamp(w, 0, 1)) * 70 * M); S = maoEm25(S, onde2, an, s > 0 ? 1 : 0, alvo, w, a.folga ?? 44);
      }
    }
    return { P: S, rosto: face(q), fazendo };
  };
};
