// PONTE 2D -> 2.5D: traduz as poses da biblioteca antiga (ângulos de perfil: lean, fwdL/fwdR, legL/legR...) para o boneco com
// esqueleto 3D (papel25.ts). Serve para levar ações prontas para o boneco novo sem reescrever a atuação.
//   - a mão "L" da pose antiga é sempre a do lado da câmera (z+): no Davi, que olha para -x, é a de metal.
//   - a torção dos ombros não existe no boneco antigo: sai sozinha da diferença entre as duas mãos (quem soca leva o ombro).
//   - os pés ficam no chão e o joelho dobra por IK; `lift` negativo grande = pulo.
import * as THREE from "three";
import type { Corpo, InfoDesenho } from "./acoesPlus";
import type { Pose } from "./movimento";
import { Corpo25, POSE0, Pose25, Tela, M, naTela } from "./papel25";
import { P2, clamp, lerp, rad } from "./papel";
import type { NomeExpressao } from "./rosto";

const BR = 150, AN = 136, COXA = 190, CANELA = 185;
type Par = [number, number];
type Rosto25 = Partial<Pick<Pose25, "olho" | "olhaX" | "olhaY" | "sobrDentro" | "sobrFora" | "sobrSobe" | "sorriso" | "boca" | "dentes" | "pisca" | "cabLado" | "cabFrente">>;
/** sobrDentro + = ponta de dentro desce (bravo); - = sobe (preocupado) */
const ROSTOS: Partial<Record<NomeExpressao, Rosto25>> = {
  entediado: { olho: 0.58, sorriso: -0.05, olhaX: 0.2, sobrSobe: -1 }, deadpan: { olho: 0.5, sorriso: 0, sobrSobe: 0 },
  serio: { olho: 0.85, sorriso: -0.15, sobrDentro: 4 }, determinado: { olho: 0.9, sorriso: -0.1, sobrDentro: 9, sobrFora: -3 },
  furioso: { olho: 0.85, sorriso: -0.5, dentes: 1, sobrDentro: 12, sobrFora: -6 }, gritando: { olho: 1.1, sorriso: 0.1, boca: 1.15, sobrDentro: 10, sobrFora: -6 },
  esforco: { pisca: 0.86, sorriso: -0.4, dentes: 1, sobrDentro: 12, sobrFora: -2 }, bocejo: { pisca: 0.92, boca: 1.1, sorriso: 0, sobrSobe: -8 },
  confuso: { olho: 1.05, sorriso: -0.35, olhaX: 0.5, olhaY: -0.5, sobrDentro: -5, sobrSobe: -7, cabLado: 12 },
  curioso: { olho: 1.15, sorriso: 0.1, boca: 0.22, sobrSobe: -9, cabLado: 9 }, planoMaligno: { olho: 0.72, sorriso: 1.1, dentes: 0.8, sobrDentro: 12, sobrFora: -9 },
  preocupado: { olho: 1, sorriso: -0.5, olhaY: 0.35, sobrDentro: -9, sobrFora: 3, sobrSobe: -5 }, panico: { olho: 1.3, sorriso: -0.7, boca: 1.05, sobrDentro: -11, sobrFora: 2, sobrSobe: -10 },
  choque: { olho: 1.34, sorriso: -0.2, boca: 0.95, sobrDentro: -6, sobrSobe: -13 }, surpresa: { olho: 1.22, sorriso: 0, boca: 0.6, sobrSobe: -12 },
  surpresaAssustada: { olho: 1.3, sorriso: -0.5, boca: 1, sobrDentro: -9, sobrSobe: -11 }, tonto: { olho: 0.62, sorriso: -0.6, boca: 0.35, olhaX: 0.6, olhaY: -0.7, sobrDentro: -8, sobrFora: 4 },
  sorrisoNervoso: { olho: 1.12, sorriso: 0.75, dentes: 0.8, olhaX: 0.5, sobrDentro: -9, sobrSobe: -6 },
};
const PUNHO: Record<string, number> = { fist: 1, point: 1, hold: 0.55, open: 0, relaxed: 0.35 };
const q1 = new THREE.Quaternion(), v1 = new THREE.Vector3();

/** pose antiga (já com molas, sem espelhar) -> pose 2.5D. `sobeChao` = metros que os pés saem do chão; `anda` = metros para a frente */
export const traduz = (p: Pose, co: Corpo, d: 1 | -1, rosto: NomeExpressao | undefined, f: number, quem: number): { P: Pose25; sobeChao: number; anda: number } => {
  const P: Pose25 = { ...POSE0 }, lado = (k: "l" | "r") => (d > 0 ? k : k === "l" ? "r" : "l"); // quem olha para -x é o espelho
  const set = (k: "l" | "r", nome: string, v: number) => { (P as Record<string, number>)[lado(k) + nome] = v; };
  P.giro = 90 * d;
  for (const k of ["peL", "peR"] as const) P[k] = P.giro;
  P.frente = clamp((p.lean ?? 0) * 1.15, -62, 62);
  const fl = (p.fwdL ?? [4, 10]) as Par, fr = (p.fwdR ?? [4, 10]) as Par;
  const alvo = ([a, b]: Par): Par => [Math.sin(rad(a)) * BR + Math.sin(rad(b)) * AN, -Math.cos(rad(a)) * BR - Math.cos(rad(b)) * AN]; // [para a frente, para cima]
  const L = alvo(fl), R = alvo(fr), tor = clamp(((L[0] - R[0]) / 300) * 40, -48, 48); // mão L à frente leva o ombro L à frente
  P.torcao = tor * d; P.cabGiro = -P.torcao * 0.88;
  q1.setFromEuler(new THREE.Euler(rad(P.frente), rad(tor), 0, "YXZ")).invert();
  for (const [k, [z, y], s] of [["l", L, -1], ["r", R, 1]] as ["l" | "r", Par, number][]) {
    v1.set(s * (26 + 18 * clamp(Math.abs(z) / 250, 0, 1)), y, z).applyQuaternion(q1);
    set(k, "x", s * v1.x); set(k, "y", v1.y); set(k, "z", v1.z);
    const h = ((k === "l" ? p.handL : p.handR) as string | undefined) ?? "relaxed"; set(k, "Punho", PUNHO[h] ?? 0.35); set(k, "Aponta", h === "point" ? 1 : 0); set(k, "Palma", clamp(Math.abs(z) / 240, 0, 1));
  }
  // pernas: R vai para a frente e L para trás com o mesmo sinal de ângulo (como no boneco antigo)
  const legs = [["l", (p.legL ?? [6, 0.04]) as Par, -1], ["r", (p.legR ?? [7, 0.06]) as Par, 1]] as ["l" | "r", Par, number][];
  const comp = ([a, b]: Par) => (COXA + CANELA) * (1 - 0.22 * b) * Math.cos(rad(a)) + 30, alto = Math.max(...legs.filter((q) => Math.abs(q[1][0]) <= 44).map((q) => comp(q[1])), 170);
  const lift = p.lift ?? 0, pulo = Math.max(0, -lift - 12);
  P.y = Math.min(0, alto + 12 - 412 - 10) - Math.max(0, lift) + Math.min(12, Math.max(0, -lift)) * 0.5 - 34 * clamp(co.chao ?? 0, 0, 1);
  for (const [k, [a, b], s] of legs) {
    const g = s * rad(a), c = 1 - 0.22 * b, alta = Math.abs(a) > 44 && (co.chao ?? 0) < 0.5;
    const shin = g - Math.sign(g || 1) * b * 1.85;
    set(k, "Frente", alta ? Math.sin(g) * COXA + Math.sin(shin) * CANELA : Math.sin(g) * COXA * c + Math.sin(g * 0.4) * CANELA * c);
    const sobe = alta ? Math.max(0, 412 + P.y - Math.cos(g) * COXA - Math.cos(shin) * CANELA - 30) : 0;
    set(k, "Sobe", sobe); set(k, "Abre", 44);
  }
  // o Ivou (cabelo curto) não joga a cabeça para trás: visto de baixo ele parece careca
  const t = p.headTilt ?? 0; P.cabFrente = clamp(-(p.headPitch ?? 0) + t * 0.4 - P.frente * 0.15, quem ? -20 : -4, 34); P.cabLado = t * 0.6 * d;
  P.sorriso = 0;
  for (const [k, v] of Object.entries((rosto && ROSTOS[rosto]) || {})) (P as Record<string, number>)[k] = k.startsWith("cab") ? (P as Record<string, number>)[k] + v : v;
  // piscadas naturais (só de olho aberto)
  const pq = (f + quem * 37) % 74; if (P.pisca < 0.3 && pq < 5) P.pisca = [0.5, 1, 1, 0.6, 0.2][Math.floor(pq)];
  return { P, sobeChao: pulo * M - (co.y ?? 0) * M * 0.85, anda: (co.x ?? 0) * M * 0.85 };
};

/** estrelinhas que dão a volta na cabeça de verdade (passam por trás dela). `frente` = as que estão na frente */
export const estrelas = (g: CanvasRenderingContext2D, C: Corpo25, tela: Tela, f: number, frente: boolean) => {
  const meio = naTela(tela, C.cabeca.o).d;
  for (let i = 0; i < 4; i++) {
    const a = f * 0.22 + (i / 4) * Math.PI * 2, q = naTela(tela, C.cabeca.o.clone().add(new THREE.Vector3(Math.cos(a) * 0.25, 0.2 + 0.025 * Math.sin(a * 2 + f * 0.1), Math.sin(a) * 0.25)));
    if (q.d < meio !== frente) continue;
    g.save(); g.translate(q.x, q.y); g.rotate(f * 0.1 + i); g.fillStyle = "#ffd84a"; g.strokeStyle = "#7a5410"; g.lineWidth = 3 * q.k; g.lineJoin = "round"; g.beginPath();
    for (let n = 0; n < 10; n++) { const r = (n % 2 ? 9 : 20) * q.k, b = (n / 10) * Math.PI * 2 - Math.PI / 2; g.lineTo(Math.cos(b) * r, Math.sin(b) * r); }
    g.closePath(); g.stroke(); g.fill(); g.restore();
  }
};

/** pontos do corpo na tela, no formato que os efeitos da biblioteca esperam ([0] = mão/pé "L" da pose antiga) */
export const infoDe = (C: Corpo25, tela: Tela, d: 1 | -1, chao: P2): InfoDesenho => {
  const t = (v: THREE.Vector3): P2 => { const q = naTela(tela, v); return [q.x, q.y]; }, i0 = d > 0 ? 0 : 1, i1 = 1 - i0;
  const par = (v: [THREE.Vector3, THREE.Vector3]): [P2, P2] => [t(v[i0]), t(v[i1])];
  const ponta = (i: number, n: number) => C.punho[i].clone().addScaledVector(C.punho[i].clone().sub(C.cotovelo[i]).normalize(), n * M);
  const px = (i: number) => C.mao[i].x * d, pex = (i: number) => C.torn[i].x * d, frente = (px(i0) >= px(i1) ? 0 : 1) as 0 | 1;
  return {
    maos: par(C.punho), palmas: par(C.mao), dedos: [t(ponta(i0, 82)), t(ponta(i1, 82))], cotovelos: par(C.cotovelo), ombros: par(C.ombro), tornozelos: par(C.torn), pontasPe: par(C.torn),
    frente, frentePe: (pex(i0) >= pex(i1) ? 0 : 1) as 0 | 1, cabeca: t(C.cabeca.o.clone().addScaledVector(C.cabeca.Y, 88 * M)), centro: t(C.bacia.o), pes: chao,
    corpo: { x: 0, y: 0, rot: 0, sx: 1, sy: 1, alpha: 1, chao: 0 }, fx: {}, q: 0, d,
  };
};

/** mistura duas poses 2.5D escritas em chaves [quadro, pose] (para poses próprias do boneco novo, sem molas) */
export const chaves25 = (ks: [number, Partial<Pose25>][], q: number): Partial<Pose25> => {
  const out: Record<string, number> = {}, nomes = new Set(ks.flatMap((k) => Object.keys(k[1])));
  for (const n of nomes) {
    const l = ks.filter((k) => (k[1] as Record<string, number>)[n] !== undefined) as [number, Record<string, number>][]; let v = l[0][1][n];
    for (let i = 1; i < l.length; i++) if (q > l[i - 1][0]) { const u = clamp((q - l[i - 1][0]) / (l[i][0] - l[i - 1][0]), 0, 1); v = lerp(l[i - 1][1][n], l[i][1][n], u * u * (3 - 2 * u)); }
    out[n] = v;
  }
  return out as Partial<Pose25>;
};
