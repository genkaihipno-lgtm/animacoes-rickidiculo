// AÇÕES PLUS: vida real e superpoderes (relatório "Ações e superpoderes de bonecos").
// Cada ação = chaves de pose + CORPO (deslocar, girar, esticar/achatar, sumir) + FX (rastro, linhas, aura...) + EVENTOS
// no quadro (poeira, choque, impacto, hit-stop, faíscas). Os tempos saem da física quando dá (voo = 2·√(2h/g)) e
// das regras de ofício (antecipação 2-3× o golpe, smear 1-2 q, hold 6-12 q). Tudo é função do quadro.
// Convenções do rig (conferidas na folha Sonda): de perfil para a DIREITA (turn 1), `fwd*[0]` = braço para a frente
// (90 = horizontal, 170 = para cima, negativo = para trás), `fwd*[1]` = antebraço (ângulo absoluto); legR > 0 = perna
// para a frente, legL > 0 = perna para trás; lean > 0 inclina para a direita da tela. As ações são escritas olhando
// para a direita; `d = -1` espelha (turn, lean, giro e deslocamento).
import { Pen } from "../videos/pisa/toon";
import { PAPER_K, paperHuman, PaperLook, PaperPose } from "../videos/microondas/paper";
import { E, Ease, Pose, pose, misturaPose, somaPose, andar, NomePose } from "./movimento";
import { clamp, lerp } from "./papel";
import { Juntas } from "./anatomia";
import { sorteio, tremorTela, Impacto, hitStop, linhasVelocidade, poeira, anelChoque, rachadura, brilho, aura, raioEnergia, faiscas, nuvemBriga, zzz, sombraAltura } from "./efeitos2d";

type P2 = [number, number];
export const FPS = 30;
/** pixels do boneco por metro (o boneco tem 975 px ≈ 1,70 m) */
export const METRO = 975 / 1.7;
const G = 9.81;
/** quadros no ar de um pulo de altura h (m): 2·√(2h/g) × 30. 0,3 m ≈ 15 q; 0,5 ≈ 19; 1 m ≈ 27 */
export const quadrosNoAr = (h: number) => Math.max(6, Math.round(2 * Math.sqrt((2 * h) / G) * FPS));
/** quadros de queda livre de uma altura h (m): cadeira ≈ 9 q, mesa ≈ 12, 1 m ≈ 14, 2 m ≈ 19 */
export const quadrosDeQueda = (h: number) => Math.max(3, Math.round(Math.sqrt((2 * h) / G) * FPS));
const HIP = 415; // quadril acima da sola (px do boneco): pivô dos giros

// ---- tipos -----------------------------------------------------------------------------------------------------------
/** transformação do corpo inteiro (px do boneco). y < 0 = para cima. rot em graus (pivô no quadril).
 *  sx/sy = esticar/achatar (pivô nos pés). chao 0..1 = encosta o ponto mais baixo no chão (deitado, ajoelhado). */
export type Corpo = { x?: number; y?: number; rot?: number; sx?: number; sy?: number; alpha?: number; chao?: number };
/** camadas de efeito (0..1) */
export type Fx = { rastro?: number; linhas?: number; linhasAng?: number; aura?: number; brilhoMao?: number; raio?: number; invis?: number; branco?: number; esticar?: number; zzz?: number; nuvem?: number; cinza?: number;
  /** giro do pulso que segura a arma (graus): 0 = lâmina para o lado do polegar, ~70 = alinhada ao antebraço (fim do corte) */
  punho?: number };
export type TipoEvento = "poeira" | "choque" | "rachadura" | "faiscas" | "impacto" | "hitstop" | "tremor" | "pop" | "solta" | "pega" | "estalo";
/** evento num quadro da ação. Posição: "pes" (padrão), "mao" (mão da frente), "maos", "corpo" */
export type Evento = { f: number; tipo: TipoEvento; forca?: number; dur?: number; onde?: "pes" | "pe" | "mao" | "maos" | "corpo"; dir?: number };
export type Chave2 = { f: number; pose?: Pose; corpo?: Corpo; fx?: Fx; e?: Ease };
export type Extra = { pose?: Pose; corpo?: Corpo; fx?: Fx };
export type Acao2 = {
  nome: string; dur: number; chaves: Chave2[]; loop?: boolean; eventos?: Evento[];
  /** camada procedural por cima das chaves (parábola do pulo, tremor de esforço, pernas girando). q = quadro da ação,
   *  bruto = quadro sem dar a volta (para deslocamentos que se acumulam em ações em loop) */
  extra?: (q: number, bruto: number) => Extra;
};

// ---- montar e amostrar -------------------------------------------------------------------------------------------------
const NUM_CORPO: (keyof Corpo)[] = ["x", "y", "rot", "sx", "sy", "alpha", "chao"];
const PADRAO_CORPO: Required<Corpo> = { x: 0, y: 0, rot: 0, sx: 1, sy: 1, alpha: 1, chao: 0 };
const NUM_FX: (keyof Fx)[] = ["rastro", "linhas", "linhasAng", "aura", "brilhoMao", "raio", "invis", "branco", "esticar", "zzz", "nuvem", "cinza", "punho"];
type ChaveCheia = { f: number; pose: Pose; corpo: Required<Corpo>; fx: Fx; e?: Ease };
const cheias = new WeakMap<Acao2, ChaveCheia[]>();
/** completa cada chave com o que vinha da anterior (pose, corpo e fx "seguram" até mudar) */
const completar = (a: Acao2): ChaveCheia[] => {
  const c = cheias.get(a); if (c) return c;
  const ks = [...a.chaves].sort((x, y) => x.f - y.f);
  let po: Pose = ks[0].pose ?? pose("parado"), co: Required<Corpo> = { ...PADRAO_CORPO }, fx: Fx = {};
  const out = ks.map((k) => {
    po = k.pose ?? po; co = { ...co, ...(k.corpo ?? {}) }; fx = { ...fx, ...(k.fx ?? {}) };
    return { f: k.f, pose: po, corpo: co, fx, e: k.e };
  });
  cheias.set(a, out); return out;
};
const mistura = <T extends object>(a: T, b: T, w: number, chaves: (keyof T)[]): T => {
  const o = { ...a } as Record<string, unknown>;
  for (const k of chaves) { const va = (a[k] as number | undefined) ?? 0, vb = (b[k] as number | undefined) ?? 0; o[k as string] = lerp(va, vb, w); }
  return o as T;
};
const amostra = (a: Acao2, q: number) => {
  const ks = completar(a);
  if (q <= ks[0].f) return ks[0];
  for (let i = 1; i < ks.length; i++) if (q <= ks[i].f) {
    const A = ks[i - 1], B = ks[i], w = (B.e ?? E.smooth)(clamp((q - A.f) / Math.max(1, B.f - A.f), 0, 1));
    return { f: q, pose: misturaPose(A.pose, B.pose, w), corpo: mistura(A.corpo, B.corpo, w, NUM_CORPO), fx: mistura(A.fx, B.fx, w, NUM_FX) };
  }
  return ks[ks.length - 1];
};
const ATRASO: [keyof Pose, number][] = [["armL", 1], ["armR", 1], ["fwdL", 1], ["fwdR", 1], ["headTilt", 2], ["headPitch", 2], ["handL", 2], ["handR", 2]];
/** espelha para olhar para a esquerda */
const espelhar = (p: Pose, c: Required<Corpo>, d: number): [Pose, Required<Corpo>] => {
  if (d === 1) return [p, c];
  const o = { ...p } as Pose;
  if (o.turn !== undefined) o.turn = -o.turn; if (o.lean !== undefined) o.lean = -o.lean; if (o.headTilt !== undefined) o.headTilt = -o.headTilt;
  return [o, { ...c, x: -c.x, rot: -c.rot }];
};
export type Quadro = { pose: Pose; corpo: Required<Corpo>; fx: Fx; q: number };
/** pose, corpo e fx da ação no quadro f (contado do início dela). `passo` 2 = animar "em dois" (Spider-Verse). */
export const quadroAcao = (a: Acao2, f: number, d: 1 | -1 = 1, passo = 1): Quadro => {
  const golpes = (a.eventos ?? []).filter((e) => e.tipo === "hitstop").map((e) => ({ f: e.f, dur: e.dur ?? 4 }));
  let bruto = hitStop(f, golpes);
  if (passo > 1) bruto = Math.floor(bruto / passo) * passo;
  const q = a.loop ? ((bruto % a.dur) + a.dur) % a.dur : clamp(bruto, 0, a.dur);
  const s = amostra(a, q), po = { ...s.pose } as Record<string, unknown>;
  for (const [k, atr] of ATRASO) if (s.pose[k] !== undefined) { const v = amostra(a, a.loop ? (((q - atr) % a.dur) + a.dur) % a.dur : Math.max(0, q - atr)).pose[k]; if (v !== undefined) po[k as string] = v; }
  let pose2 = po as Pose, corpo = { ...s.corpo }, fx = { ...s.fx };
  if (a.extra) {
    const x = a.extra(q, bruto);
    if (x.pose) pose2 = { ...somaPose(pose2, x.pose) };
    if (x.corpo) for (const k of NUM_CORPO) if (x.corpo[k] !== undefined) corpo[k] = k === "sx" || k === "sy" || k === "alpha" ? corpo[k] * (x.corpo[k] as number) : corpo[k] + (x.corpo[k] as number);
    if (x.fx) for (const k of NUM_FX) if (x.fx[k] !== undefined) fx[k] = Math.max(fx[k] ?? 0, x.fx[k] as number);
  }
  const [pf, cf] = espelhar(pose2, corpo, d);
  return { pose: pf, corpo: cf, fx, q };
};
/** tremor de câmera que a ação pede no quadro f (eventos "impacto" e "tremor") */
export const tremorDaAcao = (a: Acao2, f: number, seed = 7): [number, number, number] =>
  tremorTela(f, (a.eventos ?? []).filter((e) => e.tipo === "impacto" || e.tipo === "tremor").map((e) => ({ f: e.f, forca: e.forca ?? 0.5 }) as Impacto), { seed });
/** força do quadro de impacto (tela invertida) no quadro f: 1-2 q depois do evento "impacto" */
export const impactoDaAcao = (a: Acao2, f: number) => {
  for (const e of a.eventos ?? []) if (e.tipo === "impacto" && (e.forca ?? 0.5) >= 0.6 && f >= e.f && f < e.f + 2) return 1;
  return 0;
};

// ---- atalhos de pose ---------------------------------------------------------------------------------------------------
export const P = (n: NomePose = "parado", x: Pose = {}): Pose => pose(n, x);
/** de perfil, olhando para a direita */
export const PF = (x: Pose = {}, n: NomePose = "parado"): Pose => pose(n, { turn: 1, fwdL: [4, 4], fwdR: [4, 4], ...x });
/** 3/4 */
export const P34 = (x: Pose = {}, n: NomePose = "parado"): Pose => pose(n, { turn: 0.35, ...x });
export const K = (f: number, p?: Pose, corpo?: Corpo, fx?: Fx, e?: Ease): Chave2 => ({ f, pose: p, corpo, fx, e });
const parabola = (u: number) => 4 * u * (1 - u);
const pernasCorrendo = (dist: number, modo: "correr" | "trote" = "correr"): Pose => { const a = andar(dist, modo, 1); return { legL: a.legL, legR: a.legR, fwdL: a.fwdL, fwdR: a.fwdR }; };

// ==== VIDA REAL ===========================================================================================================
/** abaixar e ficar agachado */
export const abaixar = (): Acao2 => ({ nome: "abaixar", dur: 18, chaves: [K(0, P()), K(3, P("parado", { lift: -4 })), K(11, P("agachado"), { sy: 0.97 }, undefined, E.inOut), K(15, undefined, { sy: 1.01 }), K(18, undefined, { sy: 1 })] });
/** pulo (h em metros, dist em metros para a frente). Tempo no ar pela física. */
export const pulo = (o: { h?: number; dist?: number } = {}): Acao2 => {
  const h = o.h ?? 0.5, dist = o.dist ?? 0, T = quadrosNoAr(h), A = Math.round(7 + 4 * Math.min(h, 1.5)), L = 12, t0 = A + 1;
  const agacha = PF({ legL: [-10, 0.8], legR: [12, 0.8], lean: 16, fwdL: [-45, -15], fwdR: [-50, -20] });
  return {
    nome: "pulo", dur: t0 + T + L,
    chaves: [K(0, PF()), K(Math.round(A * 0.6), agacha, { sy: 0.94 }), K(A, PF({ legL: [-10, 0.9], legR: [12, 0.9], lean: 18, fwdL: [-55, -20], fwdR: [-60, -25] }), { sy: 0.92 }),
      K(t0 + 1, PF({ legL: [12, 0], legR: [-6, 0], lean: 6, fwdL: [155, 160], fwdR: [140, 150] }), { sy: 1.1, sx: 0.95 }, undefined, E.outQuad),
      K(t0 + Math.round(T / 2), PF({ legL: [-4, 0.55], legR: [26, 0.5], lean: 4, fwdL: [120, 100], fwdR: [105, 90] }), { sy: 1, sx: 1 }),
      K(t0 + T - 1, PF({ legL: [2, 0.1], legR: [16, 0.1], fwdL: [70, 60], fwdR: [60, 50] })),
      K(t0 + T, PF({ legL: [-8, 0.8], legR: [12, 0.8], lean: 18, fwdL: [40, 20], fwdR: [30, 10] }), { sy: 0.9, sx: 1.04 }, undefined, E.linear),
      K(t0 + T + 3, undefined, { sy: 0.96, sx: 1 }), K(t0 + T + L, PF(), { sy: 1 }, undefined, E.inOut)],
    eventos: [{ f: t0, tipo: "poeira", forca: 0.5 }, { f: t0 + T, tipo: "poeira", forca: 0.4 + h * 0.5 }, ...(h > 1 ? [{ f: t0 + T, tipo: "tremor" as const, forca: 0.2 + h * 0.15 }] : [])],
    extra: (q) => { const u = clamp((q - t0) / T, 0, 1); return { corpo: { y: q > t0 && q < t0 + T ? -parabola(u) * h * METRO : 0, x: dist * METRO * E.smooth(u) } }; },
  };
};
/** cair do alto (começa no ar, h m acima do chão) e aterrissar amortecendo */
export const queda = (o: { h?: number } = {}): Acao2 => {
  const h = o.h ?? 1, T = quadrosDeQueda(h), R = 16, sq = clamp(0.92 - h * 0.04, 0.8, 0.92);
  return {
    nome: "queda", dur: T + R + 6,
    chaves: [K(0, P34({ legL: [8, 0.35], legR: [12, 0.25], armL: [150, 40], armR: [140, 30], handL: "open", handR: "open" })),
      K(T, P34({ legL: [16, 0.9], legR: [16, 0.9], lean: 10, armL: [50, -20], armR: [50, -20] }, "agachado"), { sy: sq, sx: 1.06 }, undefined, E.linear),
      K(T + 3, undefined, { sy: 0.97, sx: 1 }), K(T + R, P34(), { sy: 1 }, undefined, E.inOut), K(T + R + 6, P34())],
    eventos: [{ f: T, tipo: "poeira", forca: 0.6 + h * 0.3 }, { f: T, tipo: "tremor", forca: clamp(0.2 + h * 0.15, 0, 0.8) }, ...(h >= 2 ? [{ f: T, tipo: "choque" as const, forca: 0.6 }] : [])],
    extra: (q) => ({ corpo: { y: q < T ? -h * METRO * (1 - (q / T) ** 2) : 0 }, pose: q < T ? { armL: [Math.sin(q * 1.3) * 18, 0], armR: [Math.cos(q * 1.3) * 18, 0] } : {} }),
  };
};
/** arrancada de desenho: pernas girando no lugar e ZUUM (dist m) */
export const arrancada = (o: { dist?: number } = {}): Acao2 => {
  const dist = o.dist ?? 6, z0 = 18, z1 = 23;
  return {
    nome: "arrancada", dur: z1 + 10,
    chaves: [K(0, PF()), K(5, PF({ lean: -10, fwdL: [-30, 20], fwdR: [-30, 20] }), { sx: 0.96 }), K(9, PF({ lean: 26, fwdL: [40, 100], fwdR: [-50, 40], handL: "fist", handR: "fist" }), { sx: 1.04 }, undefined, E.outBack),
      K(z0, undefined, { x: 0 }, { linhas: 0.3, linhasAng: 0 }), K(z0 + 1, undefined, { sx: 1.25, sy: 0.92 }, { rastro: 1, linhas: 1 }), K(z1, undefined, { x: dist * METRO, sx: 1 }, { rastro: 0.6, linhas: 1 }, E.inQuad), K(z1 + 10, undefined, undefined, { rastro: 0, linhas: 0 })],
    eventos: [{ f: 9, tipo: "poeira", forca: 0.4 }, { f: 13, tipo: "poeira", forca: 0.5 }, { f: z0, tipo: "poeira", forca: 1.1, dir: -1 }],
    extra: (q) => (q >= 8 ? { pose: { ...pernasCorrendo(q * 0.42), lift: -6 + Math.abs(Math.sin(q * 1.5)) * -8 } } : {}),
  };
};
/** chega correndo de trás e para derrapando */
export const derrapar = (o: { de?: number } = {}): Acao2 => {
  const de = (o.de ?? 2.5) * METRO;
  return {
    nome: "derrapar", dur: 36,
    chaves: [K(0, PF({ lean: 14 }), { x: -de }, { linhas: 0.8, linhasAng: 0 }), K(6, PF({ lean: 14 }), { x: -0.7 * METRO }, { linhas: 0.6 }, E.linear),
      K(9, PF({ lean: -18, legR: [38, 0.05], legL: [28, 0.65], fwdL: [70, 80], fwdR: [-35, -20], handL: "open", handR: "open" }), { x: -0.45 * METRO, sy: 0.95 }, { linhas: 0.2 }),
      K(20, undefined, { x: 0, sy: 1 }, { linhas: 0 }, E.outCubic), K(25, PF({ lean: 9, legR: [8, 0.1], legL: [6, 0.2], fwdL: [60, 70], fwdR: [30, 40] }), undefined, undefined, E.outQuad), K(36, PF(), undefined, undefined, E.inOut)],
    eventos: [6, 9, 12, 15, 18].map((f) => ({ f, tipo: "poeira" as const, forca: 0.7 - (f - 6) * 0.03, dir: -1 })),
    extra: (q) => (q < 7 ? { pose: pernasCorrendo(q * 0.5) } : {}),
  };
};
/** subir num degrau, cadeira ou caixa (h m de altura, avança dx m) */
export const subir = (o: { h?: number; dx?: number } = {}): Acao2 => {
  const h = (o.h ?? 0.45) * METRO, dx = (o.dx ?? 0.55) * METRO;
  return {
    nome: "subir", dur: 40,
    chaves: [K(0, PF()), K(4, PF({ lean: 4, headPitch: -6 })), K(10, PF({ legR: [70, 0.95], lean: 12, fwdL: [35, 50], fwdR: [-25, -10] }), undefined, undefined, E.outQuad),
      K(14, PF({ legR: [62, 0.92], lean: 22, fwdL: [45, 60], fwdR: [-30, -10] })),
      K(26, PF({ legR: [0, 0.05], legL: [34, 0.7], lean: 6, fwdL: [10, 20], fwdR: [20, 30] }), { y: -h, x: dx }, undefined, E.inOut),
      K(32, PF({ legL: [3, 0.1] }), { y: -h, x: dx }), K(40, PF(), { y: -h, x: dx }, undefined, E.outQuad)],
    eventos: [{ f: 13, tipo: "poeira", forca: 0.2 }],
  };
};
/** empurrar algo pesado (loop de 30 q; avança `passo` m por ciclo) */
/** passada com o pé de apoio TRAVADO no chão: cada perna fica parada no chão (o ângulo sai do asin da distância pé-quadril)
 *  enquanto o corpo anda, e na outra metade do ciclo volta para a frente com o joelho dobrado. `dist` em m, `S` = passo (m),
 *  `atras` = quanto os pés ficam atrás do quadril (m). Devolve legL/legR no padrão de perfil (legR > 0 frente, legL > 0 trás). */
export const passadaTravada = (dist: number, S = 0.3, atras = 0.1): Pose => {
  const L = HIP * 0.98 * 0.67 * PAPER_K, perna = (fase: number): [number, number] => {
    const u = (((fase % 1) + 1) % 1); // 0..0,5 apoio, 0,5..1 balanço
    let xr: number, joelho: number;
    if (u < 0.5) { xr = S / 2 - (u / 0.5) * S; joelho = 0.05; }
    else { const v = (u - 0.5) / 0.5, e = 0.5 - 0.5 * Math.cos(v * Math.PI); xr = -S / 2 + e * S; joelho = 0.05 + 0.55 * Math.sin(v * Math.PI); }
    return [(Math.asin(clamp(((xr - atras) * METRO) / L, -0.9, 0.9)) * 180) / Math.PI, joelho];
  };
  const f = dist / (2 * S), r = perna(f), l = perna(f + 0.5);
  return { legR: r, legL: [-l[0], l[1]] };
};
export const empurrar = (o: { passo?: number } = {}): Acao2 => {
  // passos de verdade: pé de apoio travado no chão (`passadaTravada`), tronco inclinado e braços esticados na caixa.
  // `passo` = velocidade em m/s.
  const vel = o.passo ?? 0.33;
  const corpo = PF({ lean: 28, fwdL: [78, 84], fwdR: [74, 80], handL: "open", handR: "open", pulsoL: -86, pulsoR: -86, legR: [0, 0], legL: [0, 0] });
  return {
    nome: "empurrar", dur: 30, loop: true,
    chaves: [K(0, corpo), K(30, corpo)],
    extra: (q, bruto) => {
      const dist = (bruto / 30) * vel, pa = passadaTravada(dist);
      return { corpo: { x: dist * METRO }, pose: { ...pa, lean: Math.sin((dist / 0.3) * Math.PI) * 1.2 } };
    },
  };
};
/** levantar e carregar peso (peso 0 leve .. 1 muito pesado; `super` = força sobre-humana, ergue acima da cabeça) */
export const carregar = (o: { peso?: number; super?: boolean } = {}): Acao2 => {
  const w = clamp(o.peso ?? 0.6, 0, 1), sup = !!o.super, s = sup ? 0.6 : 1 + w * 0.8;
  const pega = Math.round(14 * s), sobe = Math.round(pega + (sup ? 6 : 28 * s));
  // segurar pelas bordas: as mãos ficam afastadas (a caixa cabe entre elas)
  const fim = sup ? P34({ armL: [52, 0], armR: [52, 0], fwdL: [172, 172], fwdR: [172, 172], handL: "open", handR: "open", lean: -2, legL: [10, 0.05], legR: [10, 0.05] }) : P34({ armL: [39, -42], armR: [39, -42], handL: "hold", handR: "hold", lean: -4 - 4 * w, legL: [9, 0.12 + 0.1 * w], legR: [9, 0.12 + 0.1 * w] });
  return {
    nome: sup ? "superForca" : "carregar", dur: sobe + 26,
    chaves: [K(0, P34()), K(Math.round(pega * 0.6), P34({ headPitch: -8, lean: 6 })),
      K(pega, P34({ legL: [16, 0.85], legR: [16, 0.85], lean: 22, armL: [16, 0], armR: [16, 0], handL: "open", handR: "open" }), undefined, undefined, E.inOut),
      K(pega + 3, P34({ legL: [16, 0.85], legR: [16, 0.85], lean: 22, armL: [16, 0], armR: [16, 0], handL: "hold", handR: "hold" })),
      K(sobe, fim, { sy: sup ? 1.04 : 1 }, undefined, sup ? E.outBack : E.inOut), K(sobe + 6, undefined, { sy: 1 }), K(sobe + 26, fim)],
    eventos: [{ f: pega + 2, tipo: "pega" }, ...(sup ? [{ f: sobe, tipo: "poeira" as const, forca: 0.8 }, { f: sobe, tipo: "tremor" as const, forca: 0.35 }] : [])],
    extra: (q) => { const esf = !sup && q > pega + 3 && q < sobe + 4 ? (0.6 + w) : 0; return { pose: { lean: esf * (sorteio(3, q) - 0.5) * 3, lift: esf * (sorteio(5, q) - 0.5) * 3 } }; },
  };
};
/** arremessar (mão da frente; evento "solta" no quadro em que o objeto sai) */
export const arremessar = (): Acao2 => ({
  nome: "arremessar", dur: 40,
  chaves: [K(0, PF({ handL: "hold" })), K(10, PF({ lean: -12, fwdL: [-80, -10], fwdR: [70, 80], handL: "hold", handR: "open", legR: [26, 0.2], legL: [16, 0.3] }), undefined, undefined, E.inOut),
    K(13, PF({ lean: -4, fwdL: [150, 175], fwdR: [40, 40], handL: "hold", handR: "open", legR: [24, 0.25], legL: [18, 0.1] }), { sx: 1.03 }, { esticar: 1 }, E.inQuad),
    K(15, PF({ lean: 18, fwdL: [100, 100], fwdR: [-20, -10], handL: "open", handR: "fist", legR: [22, 0.3], legL: [28, 0.05] }), { sx: 1 }, { esticar: 0 }, E.linear),
    K(22, PF({ lean: 24, fwdL: [30, 10], fwdR: [-30, -20], handL: "open", legR: [22, 0.35], legL: [30, 0.05] }), undefined, undefined, E.outQuad), K(40, PF(), undefined, undefined, E.inOut)],
  eventos: [{ f: 15, tipo: "solta", onde: "mao" }],
});
/** chutar (perna da frente): o pé encosta BAIXO na bola (q9) e a perna continua subindo (follow-through) */
export const chutar = (): Acao2 => ({
  nome: "chutar", dur: 38,
  chaves: [K(0, PF()), K(7, PF({ legR: [-38, 0.75], lean: 8, fwdL: [45, 60], fwdR: [-35, -20], handL: "fist", handR: "fist" }), undefined, undefined, E.inOut),
    K(9, PF({ legR: [12, 0.12], lean: -4, fwdL: [-20, -10], fwdR: [50, 50], handL: "fist", handR: "fist" }), { sx: 1.03 }, { esticar: 1 }, E.inQuad),
    K(12, PF({ legR: [86, 0], lean: -16, fwdL: [-45, -30], fwdR: [70, 70], handL: "fist", handR: "fist" }), { sx: 1 }, { esticar: 0 }, E.outQuad),
    K(19, PF({ legR: [70, 0.15], lean: -12, fwdL: [-40, -30], fwdR: [60, 60] })), K(28, PF({ legR: [12, 0.3], lean: 2 }), undefined, undefined, E.inOut), K(38, PF(), undefined, undefined, E.outQuad)],
  eventos: [{ f: 9, tipo: "impacto", forca: 0.35, onde: "pe" }],
});
/** tropeçar e cair de cara no chão (fica deitado; depois use `levantarDoChao`) */
export const tropecar = (): Acao2 => ({
  nome: "tropecar", dur: 44,
  chaves: [K(0, PF({ legR: [18, 0.1], legL: [16, 0.2], fwdL: [-20, -10], fwdR: [20, 20] })), K(4, PF({ legL: [38, 0.25], legR: [20, 0.1], lean: 14, fwdL: [40, 40], fwdR: [40, 40] }), undefined, undefined, E.linear),
    K(9, PF({ legL: [40, 0.1], legR: [-10, 0.6], lean: 10, fwdL: [160, 150], fwdR: [130, 170], handL: "open", handR: "open" }), { rot: 30 }, undefined, E.inQuad),
    K(13, PF({ legL: [10, 0.1], legR: [0, 0.3], fwdL: [175, 175], fwdR: [165, 170], handL: "open", handR: "open" }), { rot: 70, chao: 0.6 }, undefined, E.inQuad),
    K(16, PF({ legL: [4, 0.05], legR: [2, 0.15], fwdL: [178, 178], fwdR: [172, 172], handL: "open", handR: "open", lean: 0 }), { rot: 92, chao: 1, sy: 0.95 }, undefined, E.inQuad),
    K(19, undefined, { rot: 88, sy: 1 }, undefined, E.outQuad), K(22, undefined, { rot: 90 }), K(44, undefined, { rot: 90 })],
  eventos: [{ f: 16, tipo: "poeira", forca: 0.9, onde: "corpo" }, { f: 16, tipo: "tremor", forca: 0.4 }],
});
/** levantar do chão (deitado de bruços -> de pé), cada troca de peso com apoio */
export const levantarDoChao = (): Acao2 => {
  const deitado = PF({ legL: [4, 0.05], legR: [2, 0.15], fwdL: [178, 178], fwdR: [172, 172], handL: "open", handR: "open" });
  return {
    nome: "levantarDoChao", dur: 48,
    chaves: [K(0, deitado, { rot: 90, chao: 1 }), K(6, deitado, { rot: 90, chao: 1 }), K(13, PF({ fwdL: [95, 95], fwdR: [92, 92], handL: "open", handR: "open", legL: [4, 0.1], legR: [2, 0.2] }), { rot: 72, chao: 1 }, undefined, E.inOut),
      K(22, PF({ fwdL: [70, 70], fwdR: [68, 68], handL: "open", handR: "open", legL: [-60, 1], legR: [-50, 1] }), { rot: 40, chao: 1 }, undefined, E.inOut),
      K(31, PF({ fwdL: [40, 40], fwdR: [20, 20], legR: [80, 0.95], legL: [-20, 1] }), { rot: 14, chao: 1 }, undefined, E.inOut),
      K(40, PF({ lean: 8, legR: [6, 0.2], legL: [4, 0.2] }), { rot: 0, chao: 1 }, undefined, E.inOut), K(48, PF(), { chao: 1 }, undefined, E.outQuad)],
  };
};
/** escorregar na casca de banana: pés para cima, "pausa no caos" no ar, cai de costas */
export const escorregar = (): Acao2 => ({
  nome: "escorregar", dur: 50,
  chaves: [K(0, PF({ legR: [18, 0.1], legL: [16, 0.2] })), K(3, PF({ legR: [55, 0], legL: [10, 0.2], lean: -10, fwdL: [80, 120], fwdR: [60, 100], handL: "open", handR: "open" }), { rot: -25 }, undefined, E.linear),
    K(7, PF({ legR: [40, 0.1], legL: [30, 0.3], fwdL: [170, 150], fwdR: [150, 170], handL: "open", handR: "open" }), { rot: -80, y: -0.45 * METRO }, undefined, E.outQuad),
    K(15, undefined, { rot: -84, y: -0.48 * METRO }),
    K(19, PF({ legR: [20, 0.2], legL: [10, 0.3], fwdL: [120, 130], fwdR: [110, 120], handL: "open", handR: "open" }), { rot: -90, y: 0, chao: 1, sy: 0.92 }, undefined, E.inQuad),
    K(23, undefined, { sy: 1, rot: -88 }, undefined, E.outQuad), K(26, PF({ legR: [12, 0.1], legL: [6, 0.2], fwdL: [100, 100], fwdR: [95, 95] }), { rot: -90 }), K(50, undefined, { rot: -90 })],
  eventos: [{ f: 19, tipo: "poeira", forca: 0.9, onde: "corpo" }, { f: 19, tipo: "tremor", forca: 0.5 }],
  extra: (q) => (q >= 7 && q < 18 ? { pose: { fwdL: [Math.sin(q * 1.4) * 30, Math.sin(q * 1.4 + 1) * 30], fwdR: [Math.cos(q * 1.4) * 30, Math.cos(q * 1.4 + 1) * 30], legR: [Math.sin(q * 1.1) * 14, 0], legL: [Math.cos(q * 1.1) * 14, 0] } } : {}),
});
/** dançar no ritmo (bpm): 4 batidas por ciclo, quadros por batida = 1800 / bpm */
export const dancar = (o: { bpm?: number } = {}): Acao2 => {
  const b = 1800 / (o.bpm ?? 120);
  const passo = (s: number, cima: boolean): Pose => P34({ lean: 7 * s, legL: [s < 0 ? 16 : 6, 0.25], legR: [s > 0 ? 16 : 6, 0.25], armL: cima ? [150, 30] : [40, -70], armR: cima ? [40, -70] : [150, 30], handL: "point", handR: "point", headTilt: -6 * s });
  return {
    nome: "dancar", dur: Math.round(4 * b), loop: true,
    chaves: [K(0, passo(1, true)), K(b, passo(-1, false), undefined, undefined, E.outBack), K(2 * b, P34({ armL: [160, 14], armR: [160, 14], handL: "open", handR: "open", legL: [14, 0.35], legR: [14, 0.35] }), undefined, undefined, E.outBack),
      K(3 * b, P34({ armL: [30, 20], armR: [30, 20], handL: "point", handR: "point", legL: [8, 0.5], legR: [8, 0.5], lean: 0 }), undefined, undefined, E.outBack), K(4 * b, passo(1, true), undefined, undefined, E.outBack)],
    extra: (q) => ({ corpo: { y: -Math.abs(Math.sin((q / b) * Math.PI)) * 18 } }),
  };
};
/** nadar crawl (loop 30 q, deitado de bruços; desenhe a água na cena) */
export const nadar = (): Acao2 => ({
  nome: "nadar", dur: 30, loop: true,
  chaves: [K(0, PF({ legL: [6, 0.1], legR: [2, 0.1] }), { rot: 82 }), K(30, undefined, { rot: 82 })],
  extra: (q) => { const u = (q / 30) * Math.PI * 2; return { pose: { fwdL: [85 + 95 * Math.cos(u), 85 + 95 * Math.cos(u)], fwdR: [85 - 95 * Math.cos(u), 85 - 95 * Math.cos(u)], handL: "open", handR: "open", legL: [8 * Math.sin(u * 3), 0], legR: [-8 * Math.sin(u * 3), 0], headTilt: 4 * Math.sin(u) }, corpo: { y: -6 * Math.sin(u * 2) } }; },
});
/** cochilar em pé: a cabeça cai devagar e acorda num tranco (loop) */
export const cochilar = (): Acao2 => ({
  nome: "cochilar", dur: 84, loop: true,
  chaves: [K(0, P34({ headPitch: 0, lean: 1 }), undefined, { zzz: 0.6 }), K(58, P34({ headPitch: -16, headTilt: 5, lean: 5, armL: [4, -2], armR: [4, -2] }), undefined, { zzz: 1 }, E.inQuad),
    K(61, P34({ headPitch: 6, lean: -3, armL: [16, -6], armR: [16, -6] }), { y: -8 }, { zzz: 0 }, E.outQuad), K(70, P34({ headPitch: 0, lean: 1 }), { y: 0 }, undefined, E.outBounce), K(84, undefined, undefined, { zzz: 0.6 })],
});
/** dormir deitado de costas (loop com respiração e Zzz) */
export const dormir = (): Acao2 => ({
  nome: "dormir", dur: 90, loop: true,
  chaves: [K(0, PF({ fwdL: [20, 60], fwdR: [16, 50], legL: [3, 0.1], legR: [6, 0.2] }), { rot: -90, chao: 1 }, { zzz: 1 }), K(90, undefined, { rot: -90 })],
  extra: (q) => ({ corpo: { sx: 1 + 0.02 * Math.sin((q / 90) * Math.PI * 2) } }),
});
/** acordar e espreguiçar */
export const espreguicar = (): Acao2 => ({
  nome: "espreguicar", dur: 64,
  chaves: [K(0, P34()), K(8, P34({ lift: 4, headPitch: -6 })), K(22, P34({ armL: [172, 18], armR: [172, 18], handL: "fist", handR: "fist", lean: -6, headPitch: 10, lift: -12, legL: [4, 0], legR: [4, 0] }), { sy: 1.04 }, undefined, E.inOut),
    K(44, P34({ armL: [176, 10], armR: [176, 10], handL: "open", handR: "open", lean: -8, headPitch: 12, lift: -14 }), { sy: 1.05 }), K(56, P34({ armL: [30, -10], armR: [30, -10] }), { sy: 0.98 }, undefined, E.inQuad), K(64, P34(), { sy: 1 }, undefined, E.outQuad)],
});
/** comer ou beber (mão à boca em loop; ponha `propR` = pao/copo/xicara na pose base) */
export const comer = (): Acao2 => ({
  nome: "comer", dur: 44, loop: true,
  chaves: [K(0, P34({ armR: [16, -60], handR: "hold", maoR: { em: "boca", dz: 30 }, maoRk: 0 })), K(10, P34({ handR: "hold", maoR: { em: "boca", dz: 30 }, maoRk: 1, headPitch: 3 }), undefined, undefined, E.inOut),
    K(24, P34({ handR: "hold", maoR: { em: "boca", dz: 30 }, maoRk: 1, headPitch: -2 })), K(34, P34({ armR: [16, -60], handR: "hold", maoR: { em: "boca", dz: 30 }, maoRk: 0 }), undefined, undefined, E.inOut), K(44, undefined)],
  extra: (q) => (q > 12 && q < 24 ? { pose: { headPitch: Math.sin(q * 1.6) * 3 } } : {}),
});
/** abraçar (de perfil, braços fecham para a frente; o outro personagem fica na frente) */
export const abracar = (): Acao2 => ({
  nome: "abracar", dur: 50,
  chaves: [K(0, PF()), K(8, PF({ fwdL: [70, 40], fwdR: [70, 40], armL: [40, 10], armR: [40, 10], handL: "open", handR: "open", lean: -4 }), undefined, undefined, E.outBack),
    K(16, PF({ fwdL: [72, 98], fwdR: [70, 96], handL: "open", handR: "open", lean: 10 }), undefined, undefined, E.inOut), K(24, undefined, { y: -10, sy: 1.02 }), K(32, undefined, { y: 0, sy: 1 }), K(50, undefined)],
  extra: (q) => (q > 16 ? { pose: { lean: Math.sin(q * 0.25) * 3 } } : {}),
});
/** briga de desenho: o corpo some numa nuvem com braços e estrelas */
export const brigaComica = (): Acao2 => ({ nome: "brigaComica", dur: 60, loop: true, chaves: [K(0, P(), { alpha: 0 }, { nuvem: 1 }), K(60, undefined)] , eventos: [] });

// ==== SUPERPODERES ========================================================================================================
/** decolar (agacha, estica e some para cima) */
export const decolar = (): Acao2 => ({
  nome: "decolar", dur: 32,
  chaves: [K(0, P34()), K(8, P34({ legL: [14, 0.8], legR: [14, 0.8], lean: 8, armL: [30, 10], armR: [30, 10], handL: "fist", handR: "fist" }, "agachado"), { sy: 0.88, sx: 1.06 }, undefined, E.inOut),
    K(10, P34({ legL: [2, 0], legR: [2, 0], armR: [176, 2], armL: [14, -30], handL: "fist", handR: "fist", lean: 0 }), { sy: 1.3, sx: 0.82 }, { rastro: 0.8, linhas: 1, linhasAng: -Math.PI / 2 }, E.linear),
    K(14, undefined, { sy: 1.12, sx: 0.92 }), K(24, undefined, { sy: 1.05, sx: 0.96 }, { rastro: 0.5 }), K(32, undefined, undefined, { rastro: 0, linhas: 0 })],
  eventos: [{ f: 10, tipo: "poeira", forca: 1.3 }, { f: 10, tipo: "choque", forca: 0.7 }, { f: 10, tipo: "tremor", forca: 0.4 }],
  extra: (q) => ({ corpo: { y: q > 10 ? -Math.pow((q - 10) / 14, 2) * 3.5 * METRO : 0 } }),
});
/** voar (loop): corpo deitado na horizontal, braço da frente esticado */
export const voar = (): Acao2 => ({
  nome: "voar", dur: 48, loop: true,
  chaves: [K(0, PF({ fwdL: [178, 178], fwdR: [-4, -4], handL: "fist", handR: "fist", legL: [6, 0.05], legR: [-4, 0.2] }), { rot: 78, y: -0.6 * METRO }, { linhas: 0.8, linhasAng: 0 }), K(48, undefined)],
  extra: (q) => ({ corpo: { y: Math.sin((q / 48) * Math.PI * 2) * 14, rot: Math.sin((q / 48) * Math.PI * 2 + 1) * 2 }, pose: { legR: [-4 + Math.sin((q / 24) * Math.PI * 2) * 4, 0] } }),
});
/** pairar no ar (loop): sobe e desce devagar, pernas soltas, aura leve */
export const pairar = (o: { h?: number } = {}): Acao2 => ({
  nome: "pairar", dur: 60, loop: true,
  chaves: [K(0, P34({ legL: [5, 0.2], legR: [3, 0.35], armL: [26, -12], armR: [26, -12], handL: "open", handR: "open" }), { y: -(o.h ?? 0.35) * METRO }, { aura: 0.45 }), K(60, undefined)],
  extra: (q) => { const u = (q / 60) * Math.PI * 2; return { corpo: { y: Math.sin(u) * 12 }, pose: { legL: [5 + Math.sin(u - 0.8) * 3, 0], legR: [3 + Math.sin(u - 1.2) * 3, 0], armL: [Math.sin(u - 0.5) * 4, 0], armR: [Math.sin(u - 0.7) * 4, 0] } }; },
});
/** pouso de super-herói (três apoios: joelho, pé e punho no chão) com onda de choque, rachadura e pausa */
export const pousoHeroi = (o: { de?: number } = {}): Acao2 => {
  const de = (o.de ?? 3) * METRO, T = 8;
  // de perfil: pé da frente plantado (joelho alto), joelho de trás no chão, punho da frente no chão, braço de trás para trás
  const pouso = PF({ legR: [66, 1], legL: [62, 1], lean: 42, fwdL: [4, -4], fwdR: [-70, -40], handL: "fist", handR: "open", headPitch: -8 });
  return {
    nome: "pousoHeroi", dur: 72,
    chaves: [K(0, PF({ legL: [10, 0.3], legR: [16, 0.4], fwdL: [160, 160], fwdR: [150, 150], handL: "fist", handR: "fist" }), { y: -de }, { rastro: 0.8, linhas: 1, linhasAng: Math.PI / 2 }),
      K(T, pouso, { y: 0, sy: 0.9, sx: 1.06, chao: 1 }, { rastro: 0, linhas: 0 }, E.inQuad), K(T + 3, undefined, { sy: 1, sx: 1 }, undefined, E.outQuad), K(40, pouso, { chao: 1 }),
      K(50, PF({ legR: [40, 0.8], legL: [20, 0.6], lean: 12, fwdL: [20, 20], fwdR: [-20, -10], headPitch: 4 }), { chao: 1 }, undefined, E.inOut),
      K(60, PF({ lean: -3, headPitch: 6 }, "orgulhoso"), { chao: 1 }, undefined, E.inOut), K(72, PF({}, "orgulhoso"), { chao: 1 })],
    eventos: [{ f: T, tipo: "impacto", forca: 0.85 }, { f: T, tipo: "hitstop", dur: 4 }, { f: T, tipo: "choque", forca: 1 }, { f: T, tipo: "rachadura" }, { f: T, tipo: "poeira", forca: 1.5 }],
  };
};
/** supervelocidade: some num risco e reaparece `dist` m à frente, freando */
export const superVelocidade = (o: { dist?: number } = {}): Acao2 => {
  const dist = (o.dist ?? 4) * METRO, a = 8, b = 12;
  return {
    nome: "superVelocidade", dur: 40,
    chaves: [K(0, PF()), K(6, PF({ lean: -6, legL: [6, 0.3], legR: [6, 0.3], fwdL: [-20, 10], fwdR: [-20, 10] })), K(a, PF({ lean: 32, fwdL: [60, 120], fwdR: [-50, 30], handL: "fist", handR: "fist" }), { x: 0, sx: 1.2 }, { rastro: 1, linhas: 1, linhasAng: 0 }, E.linear),
      K(b, PF({ lean: -16, legR: [36, 0.05], legL: [26, 0.6], fwdL: [70, 70], fwdR: [-40, -20] }), { x: dist, sx: 1 }, { rastro: 0.6, linhas: 0.4 }, E.linear),
      K(17, undefined, { x: dist + 0.22 * METRO }, { rastro: 0, linhas: 0 }, E.outQuad), K(26, PF({ lean: 2 }), { x: dist + 0.18 * METRO }, undefined, E.inOut), K(40, PF({}, "orgulhoso"), undefined, undefined, E.inOut)],
    eventos: [{ f: a, tipo: "poeira", forca: 1, dir: -1 }, { f: b, tipo: "poeira", forca: 0.9, dir: -1 }, { f: b + 3, tipo: "poeira", forca: 0.6, dir: -1 }],
    extra: (q) => (q >= a && q < b ? { pose: pernasCorrendo(q * 0.6) } : {}),
  };
};
/** telecinese: mão na têmpora, a outra estendida para o objeto, tremor e aura crescendo (use `levitacao` no objeto) */
export const telecinese = (o: { dur?: number } = {}): Acao2 => {
  const dur = o.dur ?? 90;
  const foco = P34({ maoL: { em: "testa" }, maoLk: 1, armL: [150, 120], handL: "point", armR: [84, 8], handR: "open", headTilt: -5, headPitch: -4, lean: -2, legL: [8, 0.1], legR: [8, 0.1] });
  return {
    nome: "telecinese", dur,
    chaves: [K(0, P34()), K(4, P34({ headPitch: -3, lift: 2 })), K(12, foco, undefined, { aura: 0 }, E.outBack), K(30, foco, undefined, { aura: 0.8, brilhoMao: 0.8 }, E.inOut), K(dur - 10, foco, undefined, { aura: 0.9, brilhoMao: 1 }), K(dur, foco)],
    extra: (q) => { const k = clamp((q - 12) / 40, 0, 1) * 1.4; return { pose: { headTilt: (sorteio(8, q) - 0.5) * k * 2, armR: [(sorteio(9, q) - 0.5) * k * 3, (sorteio(10, q) - 0.5) * k * 3] } }; },
  };
};
/** onde fica o objeto levitado no quadro q da telecinese: sobe com overshoot e treme (px do boneco) */
export const levitacao = (q: number, o: { inicio?: number; altura?: number; forca?: number } = {}) => {
  const u = clamp((q - (o.inicio ?? 20)) / 24, 0, 1), k = o.forca ?? 1;
  return { dy: -(o.altura ?? 300) * E.outBack(u), dx: (sorteio(12, q) - 0.5) * 6 * k * u, rot: Math.sin(q * 0.15) * 8 * u + (sorteio(13, q) - 0.5) * 4 * k * u, sombra: 1 - u * 0.7 };
};
/** soco forte (super força): recua o punho, estica num smear, pausa no acerto, quadro de impacto */
export const soco = (): Acao2 => ({
  nome: "soco", dur: 38,
  chaves: [K(0, PF({ handL: "fist", handR: "fist", fwdL: [30, 110], fwdR: [30, 110] })), K(6, PF({ lean: -8, fwdL: [-40, 60], fwdR: [50, 120], handL: "fist", handR: "fist", legR: [22, 0.3], legL: [20, 0.15] }), undefined, undefined, E.inOut),
    K(8, PF({ lean: 18, fwdL: [90, 90], fwdR: [-10, 70], handL: "fist", handR: "fist", legR: [24, 0.35], legL: [28, 0] }), { sx: 1.08 }, { esticar: 1 }, E.inQuad), K(9, undefined, { sx: 1 }, { esticar: 0 }),
    K(18, undefined), K(30, PF({ handL: "fist", handR: "fist", fwdL: [30, 110], fwdR: [30, 110] }), undefined, undefined, E.inOut), K(38, undefined)],
  eventos: [{ f: 8, tipo: "impacto", forca: 0.7, onde: "mao" }, { f: 8, tipo: "hitstop", dur: 5 }, { f: 8, tipo: "faiscas", onde: "mao" }, { f: 8, tipo: "choque", forca: 0.4, onde: "mao" }],
});
/** teletransporte: achata numa linha, estoura, reaparece `dist` m à frente */
export const teleporte = (o: { dist?: number } = {}): Acao2 => {
  const dist = (o.dist ?? 2) * METRO;
  return {
    nome: "teleporte", dur: 36,
    chaves: [K(0, P34()), K(4, P34({ lift: 3 }), { sy: 0.92, sx: 1.06 }), K(8, undefined, { sx: 0.05, sy: 1.3 }, { branco: 1 }, E.inCubic), K(9, undefined, { alpha: 0 }),
      K(17, undefined, { alpha: 0, sx: 0.05, sy: 1.3 }), K(18, undefined, { alpha: 1, sx: 0.05, sy: 1.3 }, { branco: 1 }), K(22, undefined, { sx: 1.15, sy: 0.92 }, { branco: 0.3 }, E.outCubic),
      K(26, undefined, { sx: 1, sy: 1 }, { branco: 0 }, E.inOut), K(36, undefined)],
    eventos: [{ f: 9, tipo: "pop", onde: "corpo" }, { f: 18, tipo: "pop", onde: "corpo" }],
    extra: (q) => ({ corpo: { x: q >= 13 ? dist : 0 } }),
  };
};
/** ficar invisível (ou `volta: true` para reaparecer): some com brilho tremido */
export const invisivel = (o: { volta?: boolean } = {}): Acao2 => {
  const [a, b] = o.volta ? [1, 0] : [0, 1];
  return { nome: o.volta ? "aparecer" : "ficarInvisivel", dur: 30, chaves: [K(0, P34(), undefined, { invis: a }), K(4, P34({ headPitch: -3 }), undefined, { invis: a }), K(24, P34(), undefined, { invis: b }, E.inOut), K(30, undefined)] };
};
/** raio de energia: carrega com as mãos para trás (aura, tremor), solta para a frente (raio + recuo) */
export const raio = (o: { carga?: number; disparo?: number } = {}): Acao2 => {
  const c = o.carga ?? 42, s = 10 + c, dd = o.disparo ?? 30;
  const carrega = PF({ legR: [30, 0.5], legL: [30, 0.4], lean: -6, fwdL: [-35, 40], fwdR: [-30, 45], handL: "open", handR: "open" });
  const solta = PF({ legR: [32, 0.45], legL: [34, 0.15], lean: 10, fwdL: [90, 90], fwdR: [87, 87], handL: "open", handR: "open" });
  return {
    nome: "raio", dur: s + dd + 16,
    chaves: [K(0, PF()), K(10, carrega, undefined, { aura: 0, brilhoMao: 0.2 }, E.inOut), K(s - 2, carrega, undefined, { aura: 0.9, brilhoMao: 1 }, E.inQuad),
      K(s, solta, { x: 0 }, { raio: 1, aura: 1 }, E.outBack), K(s + 8, undefined, { x: -0.15 * METRO }, undefined, E.outCubic), K(s + dd, undefined, undefined, { raio: 1, aura: 0.6 }),
      K(s + dd + 6, undefined, undefined, { raio: 0, aura: 0, brilhoMao: 0 }), K(s + dd + 16, PF(), { x: -0.15 * METRO }, undefined, E.inOut)],
    eventos: [{ f: s, tipo: "impacto", forca: 0.65, onde: "maos" }, { f: s, tipo: "tremor", forca: 0.4 }, { f: s, tipo: "poeira", forca: 0.8, dir: -1 }],
    extra: (q) => { const k = q > 10 && q < s ? ((q - 10) / c) * 1.5 : 0; return { pose: { lean: (sorteio(14, q) - 0.5) * k * 2, lift: (sorteio(15, q) - 0.5) * k * 2 } }; },
  };
};
/** crescer (escala > 1) ou encolher (< 1) com mola */
export const mudarTamanho = (o: { escala?: number } = {}): Acao2 => {
  const e = o.escala ?? 1.8;
  return { nome: e >= 1 ? "crescer" : "encolher", dur: 34, chaves: [K(0, P34()), K(4, P34({ lift: 2 }), { sx: 1.04, sy: 0.95 }), K(26, P34({}, e >= 1 ? "orgulhoso" : "medo"), { sx: e, sy: e }, undefined, E.outElastic), K(34, undefined)], eventos: [{ f: 4, tipo: "faiscas", onde: "corpo" }] };
};
/** congelar o tempo: estala os dedos e o mundo fica cinza (a cena usa fx.cinza para dessaturar) */
export const congelarTempo = (): Acao2 => ({
  nome: "congelarTempo", dur: 40,
  chaves: [K(0, P34()), K(8, P34({ armR: [120, 70], handR: "fist", headPitch: -3 }), undefined, { cinza: 0 }, E.outBack), K(12, P34({ armR: [124, 66], handR: "point" }), undefined, { cinza: 0 }), K(20, undefined, undefined, { cinza: 1 }, E.outCubic), K(40, P34({}, "orgulhoso"), undefined, { cinza: 1 }, E.inOut)],
  eventos: [{ f: 12, tipo: "estalo", onde: "mao" }],
});

/** catálogo com os valores padrão (para folhas e testes) */
export const ACOES_PLUS = {
  abaixar, pulo, pulao: () => pulo({ h: 1.1, dist: 0.6 }), queda, arrancada, derrapar, subir, empurrar, carregar, arremessar, chutar, tropecar, levantarDoChao, escorregar,
  dancar, nadar, cochilar, dormir, espreguicar, comer, abracar, brigaComica,
  decolar, voar, pairar, pousoHeroi, superVelocidade, telecinese, soco, superForca: () => carregar({ super: true }), teleporte, ficarInvisivel: () => invisivel(), aparecer: () => invisivel({ volta: true }),
  raio, crescer: () => mudarTamanho({ escala: 1.7 }), encolher: () => mudarTamanho({ escala: 0.45 }), congelarTempo,
} satisfies Record<string, () => Acao2>;
export type NomeAcaoPlus = keyof typeof ACOES_PLUS;

// ---- desenhar ------------------------------------------------------------------------------------------------------------
const telas = new Map<string, HTMLCanvasElement>();
const tela = (w: number, h: number, tag = "") => {
  const k = `${w}x${h}${tag}`; let c = telas.get(k);
  if (!c) { c = document.createElement("canvas"); c.width = w; c.height = h; telas.set(k, c); }
  return c;
};
/** ponto mais baixo do corpo depois de girar/esticar (relativo aos pés, px do boneco) */
const PONTOS: P2[] = [[-60, 0], [60, 0], [-70, -415], [70, -415], [-75, -650], [75, -650], [-110, -800], [110, -800], [0, -920]];
const maisBaixo = (c: Required<Corpo>) => {
  const a = (c.rot * Math.PI) / 180, co = Math.cos(a), si = Math.sin(a);
  let m = -1e9;
  for (const [x, y0] of PONTOS) { const y = y0 * c.sy, X = x * c.sx, ry = y + HIP; const yy = X * si + ry * co - HIP; m = Math.max(m, yy); }
  return m;
};
export type OpDesenho = {
  acao: Acao2; f: number; x: number; chao: number; k: number; d?: 1 | -1; base?: Pose; passo?: number;
  /** cor da energia (aura, brilho, raio, rastro) */
  cor?: string; sombra?: boolean; alcanceRaio?: number; seed?: number;
  /** não desenhar a aura/o raio padrão (a cena usa auraChama / feixe de efeitosLuta.ts) */
  semAura?: boolean; semRaio?: boolean;
};
/** pontos na TELA para prender objetos: `maos` = punhos, `palmas` = meio da mão (onde se segura), `dedos` = ponta dos
 *  dedos (onde se empurra/toca), `frente` = índice (0/1) da mão e do pé que estão à frente na direção `d`,
 *  `tornozelos`, `pontasPe` (bico do sapato: onde se chuta), `sola` = altura do chão sob os pés. */
export type InfoDesenho = {
  maos: [P2, P2]; palmas: [P2, P2]; dedos: [P2, P2]; cotovelos: [P2, P2]; ombros: [P2, P2]; tornozelos: [P2, P2]; pontasPe: [P2, P2]; frente: 0 | 1; frentePe: 0 | 1;
  cabeca: P2; centro: P2; pes: P2; corpo: Required<Corpo>; fx: Fx; q: number; d: 1 | -1; juntas?: Juntas;
};

/** desenha o boneco fazendo a ação no quadro `f` (contado do início dela), com os efeitos.
 *  `x`, `chao` = posição dos pés na tela; `k` = escala do boneco. Devolve onde ficaram as mãos, a cabeça e o centro. */
export const desenharAcao = (g: CanvasRenderingContext2D, look: PaperLook, o: OpDesenho): InfoDesenho => {
  const d = o.d ?? 1, k = o.k, cor = o.cor ?? "#8f6bff", seed = o.seed ?? 1;
  const s = quadroAcao(o.acao, o.f, d, o.passo ?? 1);
  const pos = (c: Required<Corpo>) => { const y = c.chao > 0 ? lerp(c.y, -maisBaixo(c), c.chao) : c.y; return [o.x + c.x * k, o.chao + y * k] as P2; };
  const [px, py] = pos(s.corpo);
  const centro: P2 = [px, py - HIP * k * s.corpo.sy];
  const transforma = (h: CanvasRenderingContext2D, c: Required<Corpo>) => {
    const [x, y] = pos(c);
    h.translate(x, y); h.translate(0, -HIP * k); h.rotate((c.rot * Math.PI) / 180); h.translate(0, HIP * k); h.scale(c.sx, c.sy); h.translate(-300 * k, -975 * k); h.scale(k, k);
  };
  const poseFinal = (p: Pose): PaperPose => ({ ...(o.base ?? {}), ...p, fase: (o.base?.fase as number | undefined) ?? o.f / FPS } as PaperPose);
  let J: Juntas | undefined, M: DOMMatrix | null = null;
  const boneco = (h: CanvasRenderingContext2D, q: Quadro, captura: boolean) => {
    h.save(); transforma(h, q.corpo);
    const pp = poseFinal(q.pose); if (captura) { M = h.getTransform(); pp.juntas = (j) => { J = j; }; }
    paperHuman(new Pen(h), look, pp); h.restore();
  };
  /** desenha numa tela separada para tingir (rastro, branco do teleporte, invisível) */
  const tingido = (q: Quadro, alpha: number, tint: string, tk: number, desloc: P2 = [0, 0]) => {
    if (alpha <= 0.01) return;
    const c = tela(g.canvas.width, g.canvas.height), h = c.getContext("2d")!;
    h.setTransform(1, 0, 0, 1, 0, 0); h.clearRect(0, 0, c.width, c.height); h.setTransform(g.getTransform()); h.translate(desloc[0], desloc[1]);
    boneco(h, q, false);
    if (tk > 0) { h.setTransform(1, 0, 0, 1, 0, 0); h.globalCompositeOperation = "source-atop"; h.globalAlpha = tk; h.fillStyle = tint; h.fillRect(0, 0, c.width, c.height); h.globalCompositeOperation = "source-over"; h.globalAlpha = 1; }
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = alpha; g.drawImage(c, 0, 0); g.restore();
  };
  const fx = s.fx, alt = Math.max(0, -(pos(s.corpo)[1] - o.chao) / k);
  // atrás do corpo: sombra, linhas, aura, rastro
  if (o.sombra !== false && fx.nuvem === undefined) sombraAltura(g, px, o.chao, 95 * k * Math.max(s.corpo.sx, 0.3) * (s.corpo.rot ? 1 + Math.abs(Math.sin((s.corpo.rot * Math.PI) / 180)) * 1.6 : 1), alt * k);
  if ((fx.linhas ?? 0) > 0.01) linhasVelocidade(g, centro[0], centro[1], (fx.linhasAng ?? 0) + (d < 0 && Math.abs(Math.cos(fx.linhasAng ?? 0)) > 0.5 ? Math.PI : 0), fx.linhas!, o.f, { larg: 420 * k, alt: 900 * k, comp: 520 * k, seed });
  if (!o.semAura && (fx.aura ?? 0) > 0.01) aura(g, centro[0], centro[1] - 120 * k, 260 * k * s.corpo.sx, 560 * k * s.corpo.sy, cor, fx.aura!, o.f, seed);
  if ((fx.rastro ?? 0) > 0.01) for (let i = 4; i >= 1; i--) tingido(quadroAcao(o.acao, o.f - i * 2, d, o.passo ?? 1), (fx.rastro! * 0.5 * (5 - i)) / 5, cor, 0.55);
  // corpo
  const invis = fx.invis ?? 0, alpha = s.corpo.alpha * (1 - 0.94 * invis);
  if ((fx.nuvem ?? 0) > 0) nuvemBriga(g, px, py - 420 * k, 380 * k, o.f, seed, look.skin);
  else if ((fx.branco ?? 0) > 0.01 || invis > 0.01 || alpha < 0.999) {
    tingido(s, alpha, "#ffffff", fx.branco ?? 0);
    if (invis > 0.05 && invis < 0.98) tingido(s, 0.25 * Math.sin(invis * Math.PI), "#bfe9ff", 1, [Math.sin(o.f * 0.9) * 6 * k * 4, 0]); // brilho tremido
    // as juntas vêm de um desenho invisível (para efeitos nas mãos)
    const c = tela(g.canvas.width, g.canvas.height), h = c.getContext("2d")!; h.setTransform(g.getTransform()); h.save(); h.globalAlpha = 0; boneco(h, s, true); h.restore();
  } else boneco(g, s, true);
  // mapeia juntas para a tela
  const tl = (p: P2): P2 => { if (!M) return p; const m = M as DOMMatrix, gi = g.getTransform().inverse(); const q = m.transformPoint(new DOMPoint(300 + (p[0] - 300) * PAPER_K, 975 + (p[1] - 975) * PAPER_K)); /* as juntas vêm antes da redução do boneco */ const r = gi.transformPoint(q); return [r.x, r.y]; };
  const Jj = J as Juntas | undefined;
  const maos: [P2, P2] = Jj ? [tl(Jj.punho[0]), tl(Jj.punho[1])] : [[px - 120 * k, py - 500 * k], [px + 120 * k, py - 500 * k]];
  const cabeca: P2 = Jj ? tl(Jj.cabeca) : [px, py - 800 * k], pes: P2 = [px, py];
  const maoFrente = d > 0 ? (maos[0][0] > maos[1][0] ? maos[0] : maos[1]) : (maos[0][0] < maos[1][0] ? maos[0] : maos[1]);
  // mão: o antebraço serve de régua (136 px no boneco); palma a ~28, ponta dos dedos a ~78 do punho
  const cot: [P2, P2] = Jj ? [tl(Jj.cotovelo[0]), tl(Jj.cotovelo[1])] : maos;
  const ao = (i: 0 | 1, dist: number): P2 => { const [w, e] = [maos[i], cot[i]], L = Math.hypot(w[0] - e[0], w[1] - e[1]) || 1; return [w[0] + ((w[0] - e[0]) / L) * L * (dist / 136), w[1] + ((w[1] - e[1]) / L) * L * (dist / 136)]; };
  const palmas: [P2, P2] = [ao(0, 28), ao(1, 28)], dedos: [P2, P2] = Jj?.ponta ? [tl(Jj.ponta[0]), tl(Jj.ponta[1])] : [ao(0, 80), ao(1, 80)];
  const tor: [P2, P2] = Jj ? [tl(Jj.tornozelo[0]), tl(Jj.tornozelo[1])] : [pes, pes], joe: [P2, P2] = Jj ? [tl(Jj.joelho[0]), tl(Jj.joelho[1])] : tor;
  const bico = (i: 0 | 1): P2 => { const L = Math.hypot(tor[i][0] - joe[i][0], tor[i][1] - joe[i][1]) || 1, giro = Math.abs(s.pose.turn ?? 0); return [tor[i][0] + d * L * 0.36 * giro, tor[i][1] + L * 0.12]; };
  const frente: 0 | 1 = d * (dedos[1][0] - dedos[0][0]) > 0 ? 1 : 0, frentePe: 0 | 1 = d * (tor[1][0] - tor[0][0]) > 0 ? 1 : 0;
  // na frente do corpo: smear, brilho das mãos, raio, Zzz
  if ((fx.esticar ?? 0) > 0.01) linhasVelocidade(g, dedos[frente][0], dedos[frente][1], d > 0 ? 0 : Math.PI, fx.esticar!, o.f, { n: 6, larg: 80 * k, alt: 120 * k, comp: 260 * k, cor: "rgba(255,255,255,0.95)", seed: seed + 5 });
  if ((fx.brilhoMao ?? 0) > 0.01) for (const m of fx.raio && fx.raio > 0.01 ? [] : (fx.aura ?? 0) > 0 && (o.acao.nome === "raio") ? palmas : [palmas[frente]]) brilho(g, m[0], m[1], 90 * k * fx.brilhoMao! * (1 + 0.1 * Math.sin(o.f * 1.3)), cor, fx.brilhoMao!);
  if (!o.semRaio && (fx.raio ?? 0) > 0.01) { const m: P2 = [(dedos[0][0] + dedos[1][0]) / 2, (dedos[0][1] + dedos[1][1]) / 2]; raioEnergia(g, m[0], m[1], m[0] + d * (o.alcanceRaio ?? 1400 * k), m[1], 130 * k, cor, fx.raio!, o.f); }
  if ((fx.zzz ?? 0) > 0.01) zzz(g, cabeca[0] + 60 * k * d, cabeca[1] - 60 * k, o.f, fx.zzz!, k * 3.2);
  // eventos (pelo quadro real, para as partículas seguirem durante o hit-stop)
  for (const ev of o.acao.eventos ?? []) {
    const idade = o.f - ev.f; if (idade < 0 || idade > 40) continue;
    const onde: P2 = ev.onde === "pe" ? (() => { const t = tor[frentePe]; const L = Math.hypot(t[0] - joe[frentePe][0], t[1] - joe[frentePe][1]); return [t[0] + d * L * 0.36, t[1] + L * 0.1] as P2; })() : ev.onde === "mao" ? dedos[frente] : ev.onde === "maos" ? [(dedos[0][0] + dedos[1][0]) / 2, (dedos[0][1] + dedos[1][1]) / 2] : ev.onde === "corpo" ? (ev.tipo === "poeira" ? [centro[0], o.chao] : centro) : [px, o.chao];
    const F = ev.forca ?? 0.6;
    if (ev.tipo === "poeira") poeira(g, onde[0], onde[1], idade, { forca: F * k * 2.2, dir: (ev.dir ?? 0) * d, seed: seed + ev.f });
    if (ev.tipo === "choque") anelChoque(g, onde[0], ev.onde === "mao" ? onde[1] : o.chao, idade, { raio: 700 * k * F, achatado: ev.onde === "mao" ? 1 : 0.22 });
    if (ev.tipo === "rachadura") rachadura(g, onde[0], o.chao, clamp(idade / 4, 0, 1), { raio: 420 * k, seed: seed + 3 });
    if (ev.tipo === "faiscas" || ev.tipo === "pop" || ev.tipo === "estalo" || (ev.tipo === "impacto" && ev.onde)) faiscas(g, onde[0], onde[1], idade, ev.tipo === "pop" ? "#ffffff" : ev.tipo === "estalo" ? "#9fd8ff" : "#ffd23c", { raio: (ev.tipo === "estalo" ? 120 : 260) * k * 2, seed: seed + ev.f });
    if (ev.tipo === "pop") brilho(g, onde[0], onde[1], 360 * k * (1 - idade / 10), "#bfe9ff", 1 - idade / 10);
    if (ev.tipo === "estalo") anelChoque(g, onde[0], onde[1], idade, { raio: 260 * k, achatado: 1, cor: "#9fd8ff", vida: 10 });
  }
  return { maos, palmas, dedos, cotovelos: cot, ombros: Jj ? [tl(Jj.ombro[0]), tl(Jj.ombro[1])] : [centro, centro], tornozelos: tor, pontasPe: [bico(0), bico(1)], frente, frentePe, cabeca, centro, pes, corpo: s.corpo, fx, q: s.q, d, juntas: Jj };
};

/** mede onde ficam mãos e pés da ação num OUTRO quadro (sem desenhar): para pôr o objeto onde a mão VAI pegar,
 *  a bola onde o pé VAI chutar, o degrau onde o pé VAI pisar. Use o mesmo `o` do desenho. */
export const medirAcao = (g: CanvasRenderingContext2D, look: PaperLook, o: OpDesenho, fq: number): InfoDesenho => {
  const c = tela(g.canvas.width, g.canvas.height, "medir"), h = c.getContext("2d")!;
  h.setTransform(g.getTransform()); h.save(); h.globalAlpha = 0;
  const r = desenharAcao(h, look, { ...o, f: fq, sombra: false });
  h.restore(); h.setTransform(1, 0, 0, 1, 0, 0); h.clearRect(0, 0, c.width, c.height);
  return r;
};
