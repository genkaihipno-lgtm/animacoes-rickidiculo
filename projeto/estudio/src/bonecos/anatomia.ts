// ANATOMIA dos bonecos de papel (pesquisa: reports/Anatomia de bonecos de papel.md).
// O braço é calculado em 3D no espaço do corpo e projetado pelo giro (turn), em vez de girar só no plano da tela:
//   x = para o lado (s = lado da tela visto de frente), y = para baixo (mesmo y da tela), z = para a frente do peito.
//   giro ψ = turn · 90°: x_tela = x·cos ψ + z·sin ψ; profundidade (para a câmera) = −x·sin ψ + z·cos ψ.
// Com isso: braço que cruza o peito fica NA FRENTE do tronco mesmo do lado de trás; mão no rosto fica na frente da cara;
// mão nas costas fica atrás; braço que aponta para a câmera encurta (escorço) em vez de girar.
// Ligado por PaperPose.anat = true (as poses da biblioteca já ligam). Bonecos antigos sem `anat` não mudam.
import { P2, clamp, lerp, rad } from "./papel";

export type V3 = [number, number, number];
const ad = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sb = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const ml = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
const dt = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const ln = (a: V3) => Math.sqrt(dt(a, a));
const nr = (a: V3): V3 => { const l = ln(a) || 1; return ml(a, 1 / l); };
const lp3 = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];

/** pontos do corpo onde a mão pode ir (PaperPose.maoL / maoR) */
export type Marco = "rosto" | "olhos" | "boca" | "queixo" | "testa" | "cabeca" | "nuca" | "orelha" | "peito" | "coracao" | "barriga" | "quadril" | "bolso" | "frente" | "costas" | "ombroOposto" | "nariz" | "bochecha" | "pescoco" | "bracoOposto" | "pulsoOposto";
/** ponta = a PONTA DO DEDO encosta no lugar (e não o punho). O número é o tamanho da mão em px: ~74 com o dedo esticado, ~46 fechada */
export type AlvoMao = { em: Marco; dx?: number; dy?: number; dz?: number; ponta?: number };
export const MARCOS: Marco[] = ["rosto", "olhos", "boca", "queixo", "testa", "cabeca", "nuca", "orelha", "peito", "coracao", "barriga", "quadril", "bolso", "frente", "costas", "ombroOposto", "nariz", "bochecha", "pescoco", "bracoOposto", "pulsoOposto"];

/** limites das juntas (graus), tabela AAOS conservadora; o boneco é estilizado, então valem como "nunca passe disso" */
export const LIMITES = {
  cotovelo: [0, 145], joelho: [0, 135], ombroFlexao: [-60, 180], ombroAbducao: [-30, 180], punho: [-70, 80],
  pescocoFrente: 45, pescocoTras: 45, pescocoGiro: 60, pescocoLado: 45, troncoFrente: 50, troncoTras: 25, quadrilFlexao: 120, tornozelo: [-20, 50],
} as const;

/** medidas do corpo já desenhado (paper.ts preenche) */
export type CorpoGeo = {
  ombroX: number; ombroY: number; ombroZ: number; // ombro no espaço do corpo (x sem o sinal do lado)
  braco: number; antebraco: number;              // comprimentos
  shY: number; waistY: number; hipY: number; HW: number; // marcos do tronco
  hy: number; R: number;                         // centro e raio da cabeça
  eixo: (y: number) => number;                   // x da linha do meio do corpo na tela (com a inclinação)
  psi: number;                                   // giro em radianos
  cabT?: number; cabRot?: number;                // giro e inclinação do rosto desenhado (só de frente até de lado)
};
export type Braco3 = { S: P2; E: P2; W: P2; dS: number; dE: number; dW: number; S3: V3; E3: V3; W3: V3 };

/** posição de um marco no espaço do corpo, para o braço do lado s */
export const marco = (m: Marco, s: number, C: CorpoGeo): V3 => {
  const R = C.R, hy = C.hy;
  switch (m) {
    case "rosto": return [s * 0.62 * R, hy + 0.3 * R, 0.55 * R];
    case "olhos": return [s * 0.3 * R, hy + 0.22 * R, 0.95 * R];
    case "boca": return [s * 0.16 * R, hy + 0.56 * R, 0.98 * R];
    case "queixo": return [s * 0.05 * R, hy + 1.08 * R, 0.6 * R];
    case "testa": return [s * 0.2 * R, hy - 0.5 * R, 0.85 * R];
    case "cabeca": return [s * 0.72 * R, hy - 0.72 * R, -0.05 * R];
    case "nuca": return [s * 0.35 * R, hy - 0.05 * R, -0.98 * R];
    case "orelha": return [s * 1.02 * R, hy + 0.05 * R, 0];
    case "peito": return [s * 10, C.shY + 64, 70];
    case "coracao": return [-s * 34, C.shY + 70, 72];
    case "barriga": return [s * 36, C.waistY - 6, 70];
    case "quadril": return [s * (C.HW + 4), C.hipY - 22, 6];
    case "bolso": return [s * (C.HW - 6), C.hipY + 30, 34];
    case "frente": return [s * 26, C.shY + 104, 120];
    case "costas": return [s * 20, C.waistY + 16, -74];
    case "ombroOposto": return [-s * C.ombroX * 0.9, C.shY + 26, 52];
    case "nariz": return [s * 0.04 * R, hy + 0.3 * R, 1.02 * R];
    case "bochecha": return [s * 0.6 * R, hy + 0.5 * R, 0.8 * R];
    case "pescoco": return [s * 0.5 * R, hy + 1.16 * R, 0.2 * R];
    case "bracoOposto": return [-s * (C.ombroX + 12), C.ombroY + C.braco * 0.86, 40];
    case "pulsoOposto": return [-s * 34, C.shY + 150, 92];
  }
};
/** pontos do rosto como ele é DESENHADO (frações do raio: lado, altura, profundidade). O rosto só gira até 3/4, então a conta é feita na tela */
const NA_CARA: Partial<Record<Marco, V3>> = { nariz: [0.05, 0.12, 0.95], boca: [0.14, 0.5, 0.95], olhos: [0.36, 0.06, 0.95], testa: [0.25, -0.45, 0.9], queixo: [0.06, 0.96, 0.9], bochecha: [0.62, 0.42, 0.85], rosto: [0.7, 0.2, 0.8], cabeca: [0.66, -0.78, 0.4], orelha: [0.98, 0.12, 0.4], nuca: [0.95, 0.72, 0.3], pescoco: [0.66, 1.1, 0.5] };
const naCaraDesenhada = (m: Marco, s: number, C: CorpoGeo): V3 | null => {
  const q = NA_CARA[m]; if (!q || C.cabT === undefined) return null;
  const a = C.cabRot ?? 0, x = s * q[0] * C.R + C.cabT * C.R * 0.37, y = (q[1] - 1) * C.R, X = x * Math.cos(a) - y * Math.sin(a), Y = C.hy + C.R + x * Math.sin(a) + y * Math.cos(a), d = q[2] * C.R, c = Math.cos(C.psi), sn = Math.sin(C.psi);
  return [X * c - d * sn, Y, X * sn + d * c];
};
/** para onde o cotovelo aponta em cada alvo (vetor "polo" do IK) */
const polo = (m: Marco | undefined, s: number): V3 => {
  switch (m) {
    case "cabeca": case "nuca": case "orelha": return [s, 0.15, -0.35];
    case "testa": case "olhos": case "rosto": case "boca": case "queixo": case "nariz": case "bochecha": return [s * 0.3, 1, 0.55];
    case "quadril": case "costas": return [s, 0.35, -0.6];
    case "coracao": case "ombroOposto": return [s * 0.5, 1, 0.2];
    default: return [s * 0.65, 1, -0.45];
  }
};

/** IK 3D de 2 ossos: ombro S, alvo T, comprimentos a e b, polo p (para onde o cotovelo vai) */
export const ik3 = (S: V3, T: V3, a: number, b: number, p: V3): { E: V3; W: V3 } => {
  const v = sb(T, S), d0 = ln(v), d = clamp(d0, Math.abs(a - b) + 1, (a + b) * 0.995), n = d0 > 1e-6 ? ml(v, 1 / d0) : [0, 1, 0] as V3;
  const x = (a * a - b * b + d * d) / (2 * d), h = Math.sqrt(Math.max(0, a * a - x * x));
  let m = sb(p, ml(n, dt(p, n))); if (ln(m) < 1e-6) m = [0, 0, 1]; m = nr(m);
  const E = ad(ad(S, ml(n, x)), ml(m, h)), W = ad(S, ml(n, d));
  return { E, W };
};

/** direção a partir do ângulo de frente (θ, o mesmo número das poses antigas, para fora = +) e da inclinação para a frente φ */
const dir = (s: number, th: number, ph: number): V3 => [s * Math.sin(rad(th)) * Math.cos(rad(ph)), Math.cos(rad(th)) * Math.cos(rad(ph)), Math.sin(rad(ph))];

/** projeta um ponto do corpo na tela: [x, y] e profundidade (positivo = para a câmera) */
export const projeta = (P: V3, C: CorpoGeo): { p: P2; d: number } => {
  const c = Math.cos(C.psi), sn = Math.sin(C.psi);
  return { p: [C.eixo(P[1]) + P[0] * c + P[2] * sn, P[1]], d: -P[0] * sn + P[2] * c };
};

/** o braço do lado s: ângulos antigos [ombro, cotovelo] + inclinação para a frente [braço, antebraço] (opcional; sem ela
 *  a biblioteca inclina sozinha o braço que cruzaria o tronco) + alvo de mão com peso k (0..1, IK). */
export const bracoAnat = (s: number, a: [number, number], fwd: [number, number] | undefined, alvo: AlvoMao | undefined, k: number, C: CorpoGeo): Braco3 => {
  const S3: V3 = [s * C.ombroX, C.ombroY, C.ombroZ];
  let ph = fwd ?? [0, 0];
  if (!fwd) { // automático: a mão que cairia dentro do tronco (de frente) vai para a frente do peito
    const u0 = dir(s, a[0], 0), v0 = dir(s, a[0] + a[1], 0);
    const W0 = ad(ad(S3, ml(u0, C.braco)), ml(v0, C.antebraco));
    const dentro = W0[1] > C.shY - 20 && W0[1] < C.hipY + 40 && Math.abs(W0[0]) < C.ombroX + 4 && a[1] < -30;
    if (dentro) ph = [26, 6];
  }
  const u = dir(s, a[0], ph[0]), v = dir(s, a[0] + a[1], ph[1]);
  let E3 = ad(S3, ml(u, C.braco)), W3 = ad(E3, ml(v, C.antebraco));
  if (alvo && k > 0.001) {
    const T0 = marco(alvo.em, s, C), T: V3 = [T0[0] + s * (alvo.dx ?? 0), T0[1] + (alvo.dy ?? 0), T0[2] + (alvo.dz ?? 0)];
    const pl = lp3(sb(E3, S3), ml(alvo.ponta && alvo.em === "testa" ? [s, 0.25, 0.15] : alvo.ponta && alvo.em === "pescoco" ? [s, 0.7, 0.2] : polo(alvo.em, s), 60), clamp(k, 0, 1));
    if (alvo.ponta) { // o dedo encosta: o punho recua o tamanho da mão, na direção do antebraço
      const c0 = naCaraDesenhada(alvo.em, s, C), D: V3 = c0 ? [c0[0] + s * (alvo.dx ?? 0), c0[1] + (alvo.dy ?? 0), c0[2]] : [...T]; let q = ik3(S3, D, C.braco, C.antebraco, pl);
      for (let i = 0; i < 6; i++) { const n = nr(sb(q.W, q.E)), m = sb(D, ml(n, alvo.ponta)); q = ik3(S3, m, C.braco, C.antebraco, pl); }
      T[0] = q.W[0]; T[1] = q.W[1]; T[2] = q.W[2];
    }
    const r = ik3(S3, lp3(W3, T, clamp(k, 0, 1)), C.braco, C.antebraco, pl);
    E3 = r.E; W3 = r.W;
  }
  const pS = projeta(S3, C), pE = projeta(E3, C), pW = projeta(W3, C);
  return { S: pS.p, E: pE.p, W: pW.p, dS: pS.d, dE: pE.d, dW: pW.d, S3, E3, W3 };
};

/** camada de cada parte: 0 = atrás do tronco, 1 = na frente do tronco, 2 = na frente da cabeça */
export const camadasBraco = (b: Braco3, lado: number, longe: number, C: CorpoGeo, cabeca: P2): { cima: 0 | 1 | 2; baixo: 0 | 1 | 2 } => {
  const atras = -26;
  const pertoCabeca = Math.hypot(b.W[0] - cabeca[0], b.W[1] - cabeca[1]) < C.R * 1.4;
  const naCara = pertoCabeca && (b.dW > 0.18 * C.R || b.W[1] < C.hy - 0.78 * C.R);
  const cima: 0 | 1 = lado !== longe ? (b.dE < -60 ? 0 : 1) : (Math.max(b.dE, b.dS) > atras ? 1 : 0);
  const baixo: 0 | 1 | 2 = naCara ? 2 : (lado !== longe ? (b.dW < -40 ? 0 : 1) : (b.dW > atras || b.dE > atras + 20 ? 1 : 0));
  return { cima, baixo };
};

// ---- checagens automáticas (pesquisa: 14 checagens; aqui as que valem para o boneco de papel) -----------------------------------
export type Juntas = {
  ombro: [P2, P2]; cotovelo: [P2, P2]; punho: [P2, P2]; quadril: [P2, P2]; joelho: [P2, P2]; tornozelo: [P2, P2];
  pescoco: P2; cabeca: P2; R: number; chao: number; braco3?: [Braco3 | null, Braco3 | null];
  /** ponta de verdade da mão desenhada (só com a anatomia nova): muda com a mão aberta, fechada ou em pé */
  ponta?: [P2, P2];
};
/** peso de cada parte (Dempster/Winter, fração do corpo) para o centro de massa */
export const MASSA = { cabeca: 0.081, tronco: 0.497, braco: 0.028, antebraco: 0.016, mao: 0.006, coxa: 0.1, perna: 0.0465, pe: 0.0145 };
const meio = (a: P2, b: P2, k = 0.5): P2 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
/** centro de massa do boneco (x, y) somando as peças */
export const centroDeMassa = (j: Juntas): P2 => {
  const M = MASSA; let x = 0, y = 0, m = 0;
  const soma = (p: P2, w: number) => { x += p[0] * w; y += p[1] * w; m += w; };
  soma(j.cabeca, M.cabeca); soma(meio(j.pescoco, meio(j.quadril[0], j.quadril[1]), 0.55), M.tronco);
  for (const i of [0, 1]) {
    soma(meio(j.ombro[i], j.cotovelo[i], 0.44), M.braco); soma(meio(j.cotovelo[i], j.punho[i], 0.43), M.antebraco); soma(j.punho[i], M.mao);
    soma(meio(j.quadril[i], j.joelho[i], 0.43), M.coxa); soma(meio(j.joelho[i], j.tornozelo[i], 0.43), M.perna); soma(j.tornozelo[i], M.pe);
  }
  return [x / m, y / m];
};
/** problemas de anatomia num quadro (vazio = tudo certo). apoio = faixa x extra de apoio (assento, bengala, mão no chão) */
export const checarAnatomia = (j: Juntas, o: { sentado?: number; apoioExtra?: [number, number]; noAr?: boolean } = {}): string[] => {
  const out: string[] = [];
  const ang = (a: P2, b: P2, c: P2) => { const u = [a[0] - b[0], a[1] - b[1]], v = [c[0] - b[0], c[1] - b[1]]; const cs = (u[0] * v[0] + u[1] * v[1]) / ((Math.hypot(u[0], u[1]) * Math.hypot(v[0], v[1])) || 1); return 180 - (Math.acos(clamp(cs, -1, 1)) * 180) / Math.PI; };
  for (const i of [0, 1]) {
    const b = j.braco3?.[i];
    if (b) { const u = sb(b.E3, b.S3), v = sb(b.W3, b.E3); const fl = (Math.acos(clamp(dt(u, v) / ((ln(u) * ln(v)) || 1), -1, 1)) * 180) / Math.PI; if (fl > LIMITES.cotovelo[1] + 3) out.push(`cotovelo ${i ? "dir" : "esq"} dobrado demais (${fl.toFixed(0)}°)`); }
    const kn = ang(j.quadril[i], j.joelho[i], j.tornozelo[i]); if (kn > LIMITES.joelho[1] + 3) out.push(`joelho ${i ? "dir" : "esq"} dobrado demais (${kn.toFixed(0)}°)`);
    if (j.punho[i][1] > j.chao + 2) out.push(`mão ${i ? "dir" : "esq"} abaixo do chão`);
  }
  const nd = Math.hypot(j.cabeca[0] - j.pescoco[0], j.cabeca[1] - j.pescoco[1]); if (nd > j.R * 1.35) out.push("cabeça solta do pescoço");
  if (!o.noAr && !(o.sentado && o.sentado > 0.5)) {
    const cm = centroDeMassa(j), xs = [j.tornozelo[0][0], j.tornozelo[1][0], ...(o.apoioExtra ?? [])];
    const lo = Math.min(...xs) - 40, hi = Math.max(...xs) + 40;
    if (cm[0] < lo || cm[0] > hi) out.push(`fora de equilíbrio (centro de massa ${cm[0] < lo ? lo - cm[0] : cm[0] - hi | 0} px fora dos pés)`);
  }
  return out;
};
