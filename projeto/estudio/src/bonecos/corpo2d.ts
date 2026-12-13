// ANATOMIA DO BONECO 2D (papel recortado). Usa os MESMOS músculos, mãos e pés do 2.5D (corpo25.ts): as juntas do desenho 2D viram
// pontos num "mundo" visto de frente, sem perspectiva. Assim o personagem tem o mesmo corpo na conversa (2D) e na luta (2.5D).
// Liga com `anat: { musculo: 0.4 }` no PaperLook (ou `comAnatomia(look)`). Sem `anat`, o boneco antigo sai idêntico.
import * as THREE from "three";
import type { Pen } from "../videos/pisa/toon";
import type { PaperLook } from "../videos/microondas/paper";
import type { HandK } from "../videos/microondas/human";
import { Braco3, V3 as Vetor, ik3 } from "./anatomia";
import type { Objeto } from "./objetos";
import { Corpinho, PEGADAS, Pegada, comPostura, ondeFica } from "./pegadas";
import { P2, clamp, contorno, lerp, rad, sombraAnime } from "./papel";
import { Corpo, Ctx, Elo, Massa, NoTronco, ao, bracoAnat, emenda, fatiasAnat, mangaAnat, membro, pernaAnat, someEm, troncoAnat } from "./corpo25";
import { Corpo25, Look25, M, POSE0, Pose25, Pt, oval } from "./papel25";

type V = THREE.Vector3;
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z), suave = (x: number) => x * x * (3 - 2 * x);
/** liga a anatomia num visual já existente, com o músculo certo para o tipo de corpo e a idade */
export const comAnatomia = <T extends PaperLook>(L: T, o: Corpo = {}): T => {
  const tipo = { magro: 0.15, robusto: 0.45, musculoso: 1, gordo: 0.2 } as Record<string, number>, idade = { crianca: 0.05, pre: 0.15, idoso: 0.2 } as Record<string, number>;
  const mulher = !!L.mulher || !!L.vestido || L.corpo === "gestante", nova = L.mulher === "jovem" || L.idade === "crianca" || L.idade === "pre";
  return { ...L, anat: { musculo: Math.min(tipo[L.corpo ?? ""] ?? 0.4, idade[L.idade ?? ""] ?? 1), fem: mulher, ...(mulher ? { busto: nova ? 0 : L.idade === "idoso" ? 0.5 : 0.62 } : {}), ...o } };
};

/** medidas do corpo desenhado neste quadro. lw = grossura dos membros; psi = giro em radianos */
export type Corpo2D = { p: Pen; L: PaperLook; light: number; lw: number; psi: number; lean: number; cor: (c: string) => string };
const ponto = (q: P2, z: number, lw: number) => V3((q[0] / lw) * M, (-q[1] / lw) * M, (z / lw) * M);
const ctx = (b: Corpo2D, inclina = 0, z0 = 0): Ctx => ({
  g: b.p.g, p: b.p, K: 1, luz: b.light, olho: V3(0, 0, 1e4), cor: (c) => b.cor(c),
  pj: (v) => ({ x: (v.x / M) * b.lw, y: (-v.y / M) * b.lw + ((v.z / M) * b.lw - z0) * inclina, k: b.lw, d: -v.z }) as Pt,
});
const base = (b: Corpo2D) => { const c = Math.cos(b.psi), s = Math.sin(b.psi), l = b.lean; return { o: V3(), X: V3(c * Math.cos(l), -c * Math.sin(l), -s), Y: V3(Math.sin(l), Math.cos(l), 0), Z: V3(s, 0, c) }; };
const visual = (L: PaperLook, o: Partial<Look25> = {}) => ({ ...L, ...o }) as Look25;

const MAO: Record<HandK, Partial<Pose25>> = { relaxed: { lPunho: 0.34 }, open: { lPunho: 0 }, fist: { lPunho: 1 }, hold: { lPunho: 0.92 }, point: { lPunho: 1, lAponta: 1 } };
/** para onde a palma olha: braço caído mostra as costas da mão, mão levantada mostra a palma, mão no próprio rosto mostra as costas */
const palma = (E: V, W: V, s: number, B: { X: V; Y: V; Z: V }) => {
  const d = W.clone().sub(E).normalize(), para = clamp(-s * d.dot(B.X) * 1.6, 0, 1), cima = suave(clamp((d.y + 0.35) / 0.8, 0, 1)), a = rad(lerp(-52, 78, cima) - 110 * para);
  return V3().addScaledVector(B.X, -s * Math.cos(a)).addScaledVector(B.Y, -0.45 * (1 - Math.abs(d.y))).addScaledVector(B.Z, Math.sin(a));
};
/** manga comprida (jaqueta, moletom, jaleco): duas massas de pano, o risco some no ombro e no cotovelo, o punho aperta */
const mangaLonga = (x: Ctx, S: V, E: V, W: V, cor: string, m: number, parte: 0 | 1 | 2) => {
  const a: Elo[] = [[S.clone(), 28 + 7 * m], [ao(S, E, 0.25), 28 + 7 * m], [ao(S, E, 0.6), 25 + 5 * m], [E.clone(), 22 + 3 * m]], f: Elo[] = [[E.clone(), 22 + 3 * m], [ao(E, W, 0.25), 23.5 + 5 * m], [ao(E, W, 0.6), 21 + 3 * m], [ao(E, W, 0.86), 18.5 + m], [ao(E, W, 0.94), 16 + m]];
  const c = contorno(cor), q0 = x.pj(S), q1 = x.pj(E), gr = x.g.createLinearGradient(q0.x, q0.y, q1.x + 0.01, q1.y), j = x.pj(E); gr.addColorStop(0, c + "00"); gr.addColorStop(0.16, c + "00"); gr.addColorStop(0.4, c + "ff");
  const ms: Massa[] = [{ d: x.pj(E).d / 2 + q0.d / 2, cor, ...emenda(x, a, [f[0], f[1]]), fio0: gr, some: someEm(x, j, 24, 50, c) }, { d: (q1.d + x.pj(W).d) / 2 - 0.001, cor, ...emenda(x, f, [a[2], a[3]]), some: someEm(x, j, 24, 50, c) }];
  membro(x, parte === 1 ? ms.slice(0, 1) : parte === 2 ? ms.slice(1) : ms, { sombra: false, parte: parte === 2 });
};
type BracoEntra = { s: number; S: P2; E: P2; W: P2; z?: [number, number, number]; mao: HandK; pega?: Pegada; abre?: number; forca?: number; metal?: boolean; parte: 0 | 1 | 2; jaqueta?: string; quebra?: number };
export const braco2d = (b: Corpo2D, a: BracoEntra) => {
  const i = a.s > 0 ? 1 : 0, x = ctx(b), B = base(b), z = a.z ?? [0, 0, 16], an = b.L.anat!, S = ponto(a.S, z[0], b.lw), E = ponto(a.E, z[1], b.lw), W = ponto(a.W, z[2], b.lw), par = (v: V) => [v, v] as [V, V];
  const C = { peito: B, ombro: par(S), cotovelo: par(E), punho: par(W) } as unknown as Corpo25, H = MAO[a.mao];
  const P: Pose25 = { ...POSE0, lPunho: H.lPunho!, rPunho: H.lPunho!, lAponta: H.lAponta ?? 0, rAponta: H.lAponta ?? 0, lQuebra: a.quebra ?? 0, rQuebra: a.quebra ?? 0 };
  const g = a.pega, ab = clamp(a.abre ?? 0, 0, 1), fg = clamp(a.forca ?? 1, 0, 1), n = g ? (g.palma === "corpo" ? V3().addScaledVector(B.X, -a.s).addScaledVector(B.Z, -0.35) : V3(0, -0.12, -1)) : palma(E, W, a.s, B); if (g && fg < 1) n.normalize().lerp(palma(E, W, a.s, B).normalize(), 1 - fg); /* segurando: as costas da mão ficam para a câmera e os dedos dão a volta no objeto */ if (a.quebra) n.lerp(V3(0, -1, 0), Math.min(1, Math.abs(a.quebra) / 45)); // pulso dobrado: a palma vira para baixo e a mão sobe
  const nu = !!(b.L.tank || b.L.semCamisa), manga = nu || a.jaqueta || a.metal ? undefined : () => mangaAnat(x, visual(b.L), C, i);
  bracoAnat(x, visual(b.L), P, C, i, a.metal ? "#8e98a8" : b.L.skin, !!a.metal, manga, { n, solto: !!b.L.semCamisa, ...(g ? { dedos: g.dedos.map((q, k) => lerp(H.lPunho!, lerp(q, 0.08 + 0.05 * k, ab), fg)), polegar: lerp(H.lPunho!, lerp(g.polegar, 0, ab), fg) } : {}) }).pinta(a.parte);
  if (a.jaqueta) mangaLonga(x, S, E, W, a.jaqueta, an.musculo ?? 0.4, a.parte);
};

/** onde a mão desenhada encosta nas coisas (ponta dos dedos, nós do punho ou palma em pé), na linha do antebraço */
export const pontaMao2d = (G: { E: P2; W: P2; fa: number; b3: { dE: number; dW: number } | null }, mao: HandK = "relaxed", pulso = 0, lw = 1): P2 => {
  const cru = { relaxed: 70, open: 83, fist: 50, hold: 52, point: 83 }[mao], q = Math.abs(rad(pulso)), L = Math.hypot(G.W[0] - G.E[0], G.W[1] - G.E[1]), dz = G.b3 ? G.b3.dW - G.b3.dE : 0, r = lerp(cru, 14, Math.sin(Math.min(q, Math.PI / 2))) * lw * (L / (Math.hypot(L, dz) || 1));
  return [G.W[0] + ((G.W[0] - G.E[0]) / (L || 1)) * r, G.W[1] + ((G.W[1] - G.E[1]) / (L || 1)) * r];
};

// ---- braço com juntas de verdade para as poses comuns (só ângulos) -----------------------------------------------------------
// A mão vai para o mesmo ponto da tela que a pose pede, mas o cotovelo é achado em 3D: aponta para baixo, um pouco para trás e para
// fora (para fora e para a frente quando a mão sobe). Assim ele nunca dobra ao contrário, e a mão na frente do corpo vem para a câmera.
type Natural = { prop?: Objeto; S: P2; W: P2; s: number; t: number; costas: boolean; longe: number; a: number; b: number; cx: number; meia: number; shY: number; hipY: number; cab: P2; R: number; chao: number; /** 0..1: quanto o braço está só caído ao lado do corpo */ solto: number };
export type Geo2 = { S0: P2; E: P2; W: P2; ua: number; fa: number; b3: Braco3 | null };
export const corpinho = (o: Natural): Corpinho => ({ s: o.s, h: o.t >= 0 ? 1 : -1, at: o.longe === o.s ? 1 - (1 - Math.min(1, Math.abs(o.t))) ** 2.6 : Math.min(1, Math.abs(o.t)), /* o braço de trás leva o objeto logo para a frente do corpo, onde dá para ver */ S: o.S, cab: o.cab, R: o.R, cx: o.cx, meia: o.meia, shY: o.shY, hipY: o.hipY, chao: o.chao, braco: o.a });
/** onde a mão fica quando o braço está solto: caída, ou no jeito certo de segurar o objeto. De lado, os dois braços caídos se separam:
 *  o de trás fica um pouco à frente do corpo, com o cotovelo mole, e o da frente um pouco atrás. Assim dá para ver que são dois */
export const repouso = (o: Natural): P2 => {
  const w = o.solto, q = Math.min(1, Math.abs(o.t)), f = o.t >= 0 ? 1 : -1;
  if (o.prop && comPostura(o.prop)) { const P = PEGADAS[o.prop]!.postura!(corpinho(o)); return [lerp(o.W[0], P[0], w), lerp(Math.min(o.W[1], o.S[1] + o.a * 0.95), P[1], w)]; } // braço já em uso: só não deixa a mão cair
  if (o.prop === "sacola") return [o.S[0] + lerp(o.s * 26, (o.W[0] - o.S[0]) * 0.5 + (o.longe === o.s ? f * 34 : 0), q), lerp(o.W[1], o.S[1] + (o.a + o.b) * 0.97, w)]; // peso: o braço estica
  if (!o.longe) return o.W; const k = w * suave(clamp((q - 0.3) / 0.6, 0, 1));
  return o.longe === o.s ? [o.W[0] + f * 42 * k, o.W[1] - 12 * k] : [o.W[0] - f * 10 * k, o.W[1]];
};
export const bracoNatural = (o: Natural): Geo2 => {
  const at = Math.min(1, Math.abs(o.t)), f = o.t >= 0 ? 1 : -1, fz = o.costas ? -1 : 1, lado = o.longe ? (o.longe === o.s ? -1 : 1) : 0, L = (o.a + o.b) * 0.985;
  const noTronco = suave(clamp((o.meia + 24 - Math.abs(o.W[0] - o.cx)) / 48, 0, 1)) * (o.W[1] > o.shY - 30 && o.W[1] < o.hipY + 70 ? 1 : 0), naCara = suave(clamp((o.R * 1.5 - Math.hypot(o.W[0] - o.cab[0], o.W[1] - o.cab[1])) / (o.R * 0.5), 0, 1));
  const zS = lado * 34 * at, d = Math.hypot(o.W[0] - o.S[0], o.W[1] - o.S[1]), k = d > L ? L / d : 1, W: P2 = [o.S[0] + (o.W[0] - o.S[0]) * k, o.S[1] + (o.W[1] - o.S[1]) * k];
  const quer = lerp(fz * Math.max(14 + 80 * noTronco, 80 * naCara), zS + lado * 12 + fz * 30 * naCara, at), vao = Math.sqrt(Math.max(0, L * L - (d * k) ** 2)), zW = zS + clamp(quer - zS, -vao, vao);
  const sobe = suave(clamp((o.shY + 30 - W[1]) / 150, 0, 1)), fora = lerp(0.6, 1, sobe), baixo = lerp(1, 0.3, sobe), frente = lerp(-0.5, 0.25, sobe);
  const polo: Vetor = [o.s * fora * (1 - at) + f * frente * at, baixo, fz * frente * (1 - at) + lado * fora * 0.6 * at];
  const r = ik3([o.S[0], o.S[1], zS], [W[0], W[1], zW], o.a, o.b, polo), E: P2 = [r.E[0], r.E[1]], ang = (p: P2, q: P2, v: number) => (Math.hypot(q[0] - p[0], q[1] - p[1]) < 5 ? v : Math.atan2(q[0] - p[0], q[1] - p[1])), ua = ang(o.S, E, 0);
  return { S0: o.S, E, W, ua, fa: ang(E, W, ua), b3: { S: o.S, E, W, dS: zS, dE: r.E[2], dW: zW, S3: [o.S[0], o.S[1], zS], E3: r.E, W3: [W[0], W[1], zW] } };
};
/** 0 = atrás do tronco, 1 = na frente do tronco, 2 = na frente da cabeça */
export const camadaNatural = (g: Geo2, s: number, longe: number, costas: boolean, cab: P2, R: number): { cima: 0 | 1 | 2; baixo: 0 | 1 | 2 } => {
  const z = g.b3!.dW, perto = Math.hypot(g.W[0] - cab[0], g.W[1] - cab[1]) < R * 1.45;
  if (costas) return s === longe ? { cima: 0, baixo: 0 } : { cima: 1, baixo: z < -30 ? 0 : 1 };
  if (s === longe) return z > 8 ? { cima: 0, baixo: perto ? 2 : 1 } : { cima: 0, baixo: 0 };
  return { cima: 1, baixo: perto ? 2 : 1 };
};
/** objetos com pegada própria: são desenhados antes, e os dedos passam por cima */
export const SEGURA = Object.keys(PEGADAS) as Objeto[];
/** punho que deixa o centro do objeto exatamente em `alvo` (a mesa, a mão de outra pessoa) */
export const punhoPara = (prop: Objeto, alvo: P2, o: Natural): P2 => {
  let W: P2 = [alvo[0] - (o.t >= 0 ? 1 : -1) * 30, alvo[1]]; const b = corpinho(o);
  for (let i = 0; i < 12; i++) { const g = bracoNatural({ ...o, W }), C = ondeFica(prop, W, g.fa, b).C; W = [W[0] + (alvo[0] - C[0]) * 0.7, W[1] + (alvo[1] - C[1]) * 0.7]; }
  return W;
};

type PernaEntra = { s: number; H: P2; K: P2; A: P2; chao: number; z?: [number, number, number]; pe: number; ar: number };
/** `chao` = y da sola deste pé; `pe` = giro do pé em graus (0 = para a câmera, 90 = para a direita); `ar` = quanto está no ar (px) */
export const perna2d = (b: Corpo2D, a: PernaEntra) => {
  const i = a.s > 0 ? 1 : 0, z = a.z ?? [0, 0, 0], calc = b.L.calcado ?? (b.L.chinelo ? "chinelo" : "tenis"), x = ctx(b, 0.1, z[2]), lw = b.lw;
  const A: P2 = [a.A[0], a.chao - 34 * lw], par = (v: V) => [v, v] as [V, V], C = { bacia: base(b), quadril: par(ponto(a.H, z[0], lw)), joelho: par(ponto(a.K, z[1], lw)), torn: par(ponto(A, z[2], lw)) } as unknown as Corpo25;
  const L = visual(b.L, { skirt: b.L.skirt || b.L.vestido, chinelo: calc === "chinelo" || calc === "sandalia" || calc === "descalco", descalco: calc === "descalco" ? (i as 0 | 1) : undefined });
  pernaAnat(x, L, { ...POSE0, peL: a.pe, peR: a.pe, lSobe: a.ar, rSobe: a.ar }, C, i as 0 | 1).pinta();
};

/** largura e centro do tronco em cada altura. hipY/topo em px da tela; eixo(y) = x da linha do meio */
export type Tronco2D = { hipY: number; kT: number; eixo: (y: number) => number; sw: number; ww: number; hw: number };
const larg = (h: number, t: Tronco2D) => (h < 68 ? lerp(t.hw, t.ww, suave(clamp((h - 14) / 54, 0, 1))) : lerp(t.ww, t.sw, suave(clamp((h - 68) / 80, 0, 1))));
const noTronco = (b: Corpo2D, t: Tronco2D): NoTronco => (h, a, z) => { const y = t.hipY - h * t.kT, w = larg(h, t), c = Math.cos(b.psi), s = Math.sin(b.psi); return ponto([t.eixo(y) + a * w * c + z * s, y], -a * w * s + z * c, b.lw); };
/** 0 = sem busto. Criança e adolescente nunca têm */
export const bustoDe = (L: PaperLook) => (!L.anat?.fem || L.mulher === "jovem" || L.idade === "crianca" || L.idade === "pre" ? 0 : L.anat.busto ?? 0.6);
/** silhueta do tronco (trapézio, peito, cintura e quadril), já girada */
export const silhueta2d = (b: Corpo2D, t: Tronco2D): P2[] => {
  const c = Math.cos(b.psi), s = Math.sin(b.psi), F = fatiasAnat(b.L.anat!).map(([h, w, z, q]) => { const y = t.hipY - h * t.kT, x = t.eixo(y) + q * s, r = Math.hypot(w * larg(h, t) * c, z * (b.L.anat!.fem && h > 120 ? 0.88 : 1) * lerp(1, t.ww, 0.6) * s); return [y, x - r, x + r]; });
  const bu = bustoDe(b.L); if (bu > 0) F.forEach((q, i) => { const h = fatiasAnat(b.L.anat!)[i][0], e = bu * 19 * b.lw * Math.exp(-(((h - 160) / (h > 160 ? 34 : 46)) ** 2)); if (s > 0) q[2] += e * s; else q[1] += e * s; }); // de lado o busto aparece só para a frente, e a blusa cai dele até a cintura
  const lado = (k: 1 | 2): P2[] => { const out: P2[] = []; for (let i = 0; i < F.length - 1; i++) { const q = [F[Math.max(0, i - 1)], F[i], F[i + 1], F[Math.min(F.length - 1, i + 2)]]; for (let n = 0; n < 5; n++) { const u = n / 5, cr = (a: number, d: number, e: number, f: number) => 0.5 * (2 * d + (e - a) * u + (2 * a - 5 * d + 4 * e - f) * u * u + (3 * d - a - 3 * e + f) * u ** 3); out.push([cr(q[0][k], q[1][k], q[2][k], q[3][k]), cr(q[0][0], q[1][0], q[2][0], q[3][0])]); } } const z = F[F.length - 1]; out.push([z[k], z[0]]); return out; };
  return [...lado(1), ...lado(2).reverse()];
};
export const tronco2d = (b: Corpo2D, t: Tronco2D, poli: P2[], ombros: [P2, P2], cotovelos: [P2, P2], cor: string) => {
  const pt = (q: P2) => ponto(q, 0, b.lw), C = { peito: base(b), ombro: ombros.map(pt), cotovelo: cotovelos.map(pt) } as unknown as Corpo25;
  troncoAnat(ctx(b), visual(b.L, { shirt: cor, anat: b.L.anat!.fem ? { ...b.L.anat!, busto: bustoDe(b.L) } : b.L.anat }), POSE0, C, poli, noTronco(b, t), Math.cos(b.psi), true);
};
/** pescoço e decote. `cab` = centro da cabeça na tela. Coluna reta: sai do meio da gola e entra embaixo do crânio, quase da mesma largura em cima e embaixo */
export const pescoco2d = (b: Corpo2D, t: Tronco2D, cab: P2, R: number) => {
  const x = ctx(b), q = x.pj(noTronco(b, t)(243, 0, 6)), an = b.L.anat!, m = an.musculo ?? 0.4, f = an.fem ? 0.82 : 1, sn = Math.sin(b.psi), l = Math.abs(sn), lw = b.lw, c = b.L.skin;
  const gx = lerp(q.x, cab[0] - sn * 3, 0.75), gw = 37 * (an.fem ? 0.9 : 1) * lerp(1, t.sw, 0.6) * (1 - 0.24 * l), gola = oval(gx, q.y, gw, 16, 30), topo: P2 = [cab[0] - sn * 5, cab[1] + R * 0.62], wT = (25 + 4 * m) * f * lw * (1 - 0.04 * l), wB = (26.5 + 6 * m) * f * lw * (1 - 0.04 * l), y1 = q.y - 4;
  const lado = (s: number): P2[] => [[topo[0] + s * wT, topo[1]], [lerp(topo[0], gx, 0.5) + s * lerp(wT, wB, 0.35), lerp(topo[1], y1, 0.55)], [gx + s * wB, y1 - 5], [gx + s * Math.min(gw, wB + 5), y1 + 3]], d = lado(1), e = lado(-1).reverse(), baixo = oval(gx, q.y, gw, 16, 30).filter((v) => v[1] >= q.y).sort((u, v) => v[0] - u[0]) as P2[], pol: P2[] = [...d, ...baixo, ...e];
  const lx = Math.cos(b.light) * 9, ly = Math.sin(b.light) * 5;
  membro(x, [{ d: 0, cor: c, pol: [pol], claro: [pol.map(([u, v]) => [u + lx, v + ly] as P2)], brilho: [], enfeite: () => {
    x.g.fillStyle = sombraAnime(c); x.g.beginPath(); x.g.ellipse(cab[0] + sn * 6, cab[1] + R * 0.78, R * 0.66, R * 0.5, 0, 0, 7); x.g.fill(); // sombra do queixo
  } }] as Massa[], { sombra: false });
  return gola;
};
