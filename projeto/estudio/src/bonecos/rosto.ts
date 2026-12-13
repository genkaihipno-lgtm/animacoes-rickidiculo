// ROSTO PARAMÉTRICO dos bonecos de papel (relatório "Animação de bonecos de papel", seção dos rostos).
// Em vez de 12 caras fixas, o rosto é um conjunto de números (sobrancelha, pálpebra, pupila, boca, bochecha) que se
// misturam entre si. Daí saem 60+ expressões prontas (EXPRESSOES), a intensidade (0,6x numa fala calma, 1,4x numa
// piada), a assimetria e as transições na ordem certa: olhar -> sobrancelha -> pálpebra -> boca -> símbolos.
// Todos os pares [a, b] são [lado ESQUERDO da tela, lado DIREITO da tela].
import { Pen, mul, mix } from "../videos/pisa/toon";
import { bend, ellP } from "../videos/microondas/human";
import { P2, clamp, lerp, piece, line, traco, rad } from "./papel";

export type Lado = [number, number];
export type Boca = "line" | "smile" | "frown" | "O" | "wavy" | "rect" | "D" | "smirk" | "triangle" | "cat" | "bico" | "lingua" | "dentes";
export type Olho = "normal" | "feliz" | "fechado" | "aperto" | "xis" | "espiral" | "coracao" | "estrela" | "branco" | "linha";
export type Fx = "sweat" | "gota" | "tears" | "stream" | "vein" | "stars" | "hearts" | "gloom" | "blushLines" | "zzz" | "bulb"
  | "question" | "exclaim" | "sparkle" | "steam" | "shadow" | "dots" | "red" | "pale" | "impact" | "music";

export type Rosto = {
  /** ponta interna / externa da sobrancelha (-1 desce .. 1 sobe) */
  browIn: Lado; browOut: Lado;
  /** arco da sobrancelha (-1 "V" .. 1 arco alto) e aproximação do centro (franzir) */
  browCurve: number; browX: number;
  /** pálpebra de cima (0 fechado, 1 normal, 1,4 arregalado) e de baixo (0..1, "olho sorrindo") */
  lidUp: Lado; lidLow: Lado;
  /** inclinação da pálpebra (- bravo, canto de dentro baixo; + triste) */
  lidTilt: number;
  pupil: number; look: [number, number];
  /** forma especial de cada olho */
  eye: [Olho, Olho];
  mouthW: number; mouthOpen: number; mouthCorner: Lado; mouthShape: Boca;
  /** boca deslocada para um lado (-1..1) */
  mouthX: number;
  teeth: number; tongue: number; upperLip: number;
  cheek: number; blush: number; noseWrinkle: number;
  /** graus */
  headTilt: number; headPitch: number;
  /** símbolos de mangá e efeitos (intensidade 0..1; sweat aceita 1..3 = gotas) */
  fx: Partial<Record<Fx, number>>;
  /** tremor em px (pânico, sorriso forçado) */
  shake: number;
};

export const NEUTRO: Rosto = {
  browIn: [0, 0], browOut: [0, 0], browCurve: 0.2, browX: 0,
  lidUp: [1, 1], lidLow: [0, 0], lidTilt: 0, pupil: 1, look: [0, 0], eye: ["normal", "normal"],
  mouthW: 1, mouthOpen: 0, mouthCorner: [0, 0], mouthShape: "line", mouthX: 0,
  teeth: 0, tongue: 0, upperLip: 0, cheek: 0, blush: 0, noseWrinkle: 0, headTilt: 0, headPitch: 0, fx: {}, shake: 0,
};

/** atalho para escrever o catálogo: números soltos viram pares iguais */
type Spec = Partial<Omit<Rosto, "browIn" | "browOut" | "lidUp" | "lidLow" | "mouthCorner" | "eye">> & {
  browIn?: number | Lado; browOut?: number | Lado; lidUp?: number | Lado; lidLow?: number | Lado; mouthCorner?: number | Lado; eye?: Olho | [Olho, Olho];
};
const par = (v: number | Lado | undefined, d: Lado): Lado => (v === undefined ? d : typeof v === "number" ? [v, v] : v);
export const rostoDe = (s: Spec): Rosto => ({
  ...NEUTRO, ...s,
  browIn: par(s.browIn, NEUTRO.browIn), browOut: par(s.browOut, NEUTRO.browOut), lidUp: par(s.lidUp, NEUTRO.lidUp), lidLow: par(s.lidLow, NEUTRO.lidLow),
  mouthCorner: par(s.mouthCorner, NEUTRO.mouthCorner), eye: s.eye === undefined ? NEUTRO.eye : typeof s.eye === "string" ? [s.eye, s.eye] : s.eye,
  look: s.look ?? NEUTRO.look, fx: s.fx ?? {},
});

// ---- catálogo -------------------------------------------------------------------------------------------------------
// Valores do relatório (tabela das 47 expressões e das 7 emoções básicas), ajustados ao desenho do boneco.
export const EXPRESSOES = {
  neutro: rostoDe({}),
  // emoções básicas (Ekman / FACS)
  alegria: rostoDe({ browIn: 0.2, browOut: 0.2, browCurve: 0.5, lidUp: 0.8, lidLow: 0.6, pupil: 1.1, mouthW: 1.3, mouthOpen: 0.3, mouthCorner: 0.9, mouthShape: "D", teeth: 1, cheek: 0.7, blush: 0.3 }),
  tristeza: rostoDe({ browIn: 0.7, browOut: -0.3, lidUp: 0.7, lidLow: 0.1, lidTilt: 0.6, pupil: 1.1, look: [0, 0.4], mouthW: 0.8, mouthCorner: -0.7, mouthShape: "frown", headPitch: -8 }),
  surpresa: rostoDe({ browIn: 0.9, browOut: 0.9, browCurve: 0.8, lidUp: 1.3, pupil: 0.8, mouthW: 0.6, mouthOpen: 0.9, mouthShape: "O", headPitch: 5 }),
  medo: rostoDe({ browIn: 0.8, browOut: 0.3, browX: -0.3, lidUp: 1.35, lidLow: 0.2, lidTilt: 0.3, pupil: 0.5, mouthW: 1.4, mouthOpen: 0.6, mouthCorner: -0.4, mouthShape: "rect", teeth: 1, fx: { sweat: 1 } }),
  raiva: rostoDe({ browIn: -1, browOut: 0.3, browCurve: -0.4, browX: -0.4, lidUp: 0.75, lidLow: 0.4, lidTilt: -0.8, pupil: 0.8, mouthW: 0.9, mouthCorner: -0.4, mouthShape: "rect", teeth: 1, mouthOpen: 0.1, headPitch: -6, fx: { vein: 1 } }),
  nojo: rostoDe({ browIn: -0.5, browOut: -0.2, lidUp: 0.6, lidLow: 0.6, mouthW: 0.8, mouthOpen: 0.1, mouthCorner: [0.2, -0.5], mouthShape: "wavy", upperLip: 0.7, noseWrinkle: 1, headPitch: -4, fx: { pale: 0.4 } }),
  desprezo: rostoDe({ browIn: [0, -0.2], browOut: [0, -0.2], lidUp: 0.7, look: [0.6, -0.2], mouthCorner: [-0.1, 0.5], mouthShape: "smirk", mouthX: 0.2, headPitch: 8 }),
  // as 47 do catálogo
  feliz: rostoDe({ browIn: 0.2, browOut: 0.2, browCurve: 0.5, lidUp: 0.8, lidLow: 0.6, mouthShape: "smile", mouthCorner: 0.9, mouthOpen: 0.2, teeth: 1, cheek: 0.7, blush: 0.3 }),
  rindo: rostoDe({ browIn: 0.5, browOut: 0.3, browCurve: 0.6, eye: "feliz", lidUp: 0, lidLow: 1, mouthShape: "D", mouthOpen: 1.2, mouthW: 1.4, mouthCorner: 1, teeth: 1, tongue: 0.5, cheek: 1, blush: 0.4, headPitch: 12, fx: { tears: 0.6 } }),
  timido: rostoDe({ browIn: 0.4, browOut: 0, lidUp: 0.7, look: [0.6, 0.6], mouthShape: "smile", mouthCorner: 0.5, mouthW: 0.8, blush: 0.7, headTilt: 8, fx: { blushLines: 1 } }),
  sorrisoTriste: rostoDe({ browIn: 0.7, browOut: -0.2, lidUp: 0.7, lidTilt: 0.4, mouthShape: "smile", mouthCorner: [0.4, 0.2], mouthW: 0.85, headTilt: 6 }),
  sorrisoForcado: rostoDe({ lidUp: 1, lidLow: 0, mouthShape: "rect", mouthW: 1.4, mouthCorner: 0.6, mouthOpen: 0.25, teeth: 1, shake: 1, fx: { sweat: 1 } }),
  sorrisoNervoso: rostoDe({ browIn: 0.6, browOut: -0.1, lidUp: 1.1, pupil: 0.8, look: [0.5, 0], mouthShape: "wavy", mouthW: 1.3, mouthCorner: 0.4, fx: { sweat: 2 } }),
  convencido: rostoDe({ browIn: [-0.1, 0.1], browOut: [0.2, 0.4], lidUp: 0.55, lidLow: 0.3, look: [0.5, 0], mouthShape: "smirk", mouthCorner: [0.1, 0.7], headPitch: 8 }),
  sarcastico: rostoDe({ browIn: [0.7, -0.2], browOut: [0.7, -0.2], lidUp: 0.6, look: [0.4, -0.8], mouthShape: "smirk", mouthCorner: [0.4, -0.1], headTilt: -5 }),
  desconfiado: rostoDe({ browIn: [-0.5, -0.3], browOut: [-0.1, 0.1], lidUp: 0.5, lidLow: 0.4, look: [0.8, 0], mouthShape: "line", mouthW: 0.7, mouthCorner: -0.2, mouthX: -0.3 }),
  cetico: rostoDe({ browIn: [0, 0.9], browOut: [0, 0.9], lidUp: [0.7, 1], mouthShape: "line", mouthX: 0.4, mouthCorner: [-0.2, 0.1], headTilt: 5 }),
  culpado: rostoDe({ browIn: 0.6, browOut: -0.3, lidUp: 0.7, look: [-0.7, 0.6], mouthShape: "wavy", mouthW: 0.6, mouthCorner: -0.2, headPitch: -10, fx: { sweat: 1 } }),
  envergonhado: rostoDe({ browIn: 0.6, lidUp: 0.6, look: [0.3, 0.8], mouthShape: "wavy", mouthW: 0.6, blush: 1, fx: { blushLines: 1, sweat: 1 } }),
  vergonhaProfunda: rostoDe({ browIn: 0.8, browOut: -0.4, eye: "aperto", mouthShape: "frown", mouthCorner: -0.6, headPitch: -15, blush: 0.6, fx: { gloom: 1 } }),
  determinado: rostoDe({ browIn: -0.6, browOut: 0.2, browX: -0.2, lidUp: 0.85, lidLow: 0.3, lidTilt: -0.4, mouthShape: "line", mouthW: 0.9, mouthCorner: -0.1, fx: { sparkle: 1 } }),
  orgulhoso: rostoDe({ browIn: 0.1, browOut: 0.3, lidUp: 0.7, mouthShape: "smile", mouthCorner: 0.6, headPitch: 12 }),
  entediado: rostoDe({ browIn: 0, browOut: -0.2, browCurve: 0, lidUp: 0.45, look: [0.3, 0.2], mouthShape: "line", mouthW: 0.8, mouthX: 0.3 }),
  sono: rostoDe({ browIn: 0.3, browOut: -0.3, lidUp: 0.3, lidTilt: 0.5, mouthShape: "line", mouthW: 0.7, mouthOpen: 0.05, headTilt: 10, fx: { zzz: 1 } }),
  confuso: rostoDe({ browIn: [0.8, -0.4], browOut: [0.8, -0.4], look: [0.6, -0.7], mouthShape: "wavy", mouthW: 0.7, mouthX: 0.3, headTilt: 15, fx: { question: 1 } }),
  pensando: rostoDe({ browIn: [0.3, 0.6], browOut: [0.1, 0.5], look: [0.6, -0.7], mouthShape: "line", mouthW: 0.6, mouthX: 0.4, mouthCorner: [0, 0.2], fx: { dots: 1 } }),
  ideia: rostoDe({ browIn: 0.9, browOut: 0.9, browCurve: 0.8, lidUp: 1.3, pupil: 1.2, mouthShape: "D", mouthOpen: 0.6, mouthCorner: 0.6, teeth: 1, fx: { bulb: 1, sparkle: 1 } }),
  planoMaligno: rostoDe({ browIn: -1, browOut: 0.5, browCurve: -0.5, lidUp: 0.55, lidLow: 0.4, lidTilt: -0.6, mouthShape: "D", mouthW: 1.6, mouthCorner: 1, mouthOpen: 0.4, teeth: 1, headPitch: -8, fx: { shadow: 1 } }),
  paquerador: rostoDe({ browIn: [0, 0.5], browOut: [0, 0.5], eye: ["normal", "feliz"], lidUp: [0.6, 0], lidLow: [0.2, 0.6], mouthShape: "smirk", mouthCorner: [0.3, 0.6], blush: 0.4, headTilt: 10, fx: { sparkle: 1 } }),
  alivio: rostoDe({ browIn: 0.5, browOut: -0.1, lidUp: 0.3, mouthShape: "smile", mouthCorner: 0.4, mouthW: 0.8, headPitch: 4 }),
  admiracao: rostoDe({ browIn: 0.7, browOut: 0.7, browCurve: 0.8, eye: "estrela", lidUp: 1.2, pupil: 1.4, look: [0, -0.5], mouthShape: "O", mouthOpen: 0.6, mouthW: 0.6, headPitch: 8, fx: { sparkle: 1, stars: 0.6 } }),
  panico: rostoDe({ browIn: 1, browOut: 0.2, browX: -0.3, lidUp: 1.4, pupil: 0.35, mouthShape: "triangle", mouthOpen: 1.2, mouthW: 1.5, mouthCorner: -0.3, tongue: 0.5, shake: 2, fx: { sweat: 3, gloom: 0.6, pale: 0.5 } }),
  chorando: rostoDe({ browIn: 1, browOut: -0.5, eye: "aperto", lidUp: 0.3, mouthShape: "wavy", mouthOpen: 0.8, mouthW: 1.3, mouthCorner: -0.8, tongue: 0.4, shake: 0.6, fx: { stream: 1 } }),
  quaseChorando: rostoDe({ browIn: 0.8, browOut: -0.3, lidUp: 0.9, lidTilt: 0.5, pupil: 1.3, mouthShape: "wavy", mouthW: 0.8, mouthCorner: -0.5, shake: 0.4, fx: { tears: 0.5, sparkle: 0.5 } }),
  paisagem: rostoDe({ browCurve: 0, lidUp: 0.8, mouthShape: "line", mouthW: 0.7 }),
  deadpan: rostoDe({ browCurve: -0.1, eye: "linha", lidUp: 0.6, mouthShape: "line", mouthW: 0.6 }),
  irritado: rostoDe({ browIn: -0.6, browOut: 0.1, browX: -0.2, lidUp: 0.7, lidTilt: -0.4, mouthShape: "line", mouthW: 0.8, mouthCorner: -0.3, fx: { vein: 0.7 } }),
  furioso: rostoDe({ browIn: -1, browOut: 0.4, browCurve: -0.5, browX: -0.5, lidUp: 0.7, lidLow: 0.5, lidTilt: -0.9, pupil: 0.5, mouthShape: "rect", mouthW: 1.4, mouthOpen: 0.3, mouthCorner: -0.5, teeth: 1, shake: 1, fx: { vein: 1, steam: 1, red: 0.5 } }),
  preocupado: rostoDe({ browIn: 0.7, browOut: -0.1, browX: -0.2, lidUp: 1, look: [-0.3, 0.2], mouthShape: "wavy", mouthW: 0.7, mouthCorner: -0.3, fx: { sweat: 1 } }),
  esperancoso: rostoDe({ browIn: 0.6, browOut: 0.3, lidUp: 1.1, pupil: 1.3, look: [0, -0.4], mouthShape: "smile", mouthCorner: 0.3, mouthW: 0.8, headPitch: 5, fx: { sparkle: 1 } }),
  surpresaFeliz: rostoDe({ browIn: 0.9, browOut: 0.9, browCurve: 0.8, lidUp: 1.3, pupil: 1.2, mouthShape: "D", mouthOpen: 1, mouthCorner: 0.8, teeth: 1, tongue: 0.4, fx: { stars: 0.6 } }),
  surpresaAssustada: rostoDe({ browIn: 0.9, browOut: 0.4, lidUp: 1.4, pupil: 0.4, mouthShape: "O", mouthOpen: 0.8, mouthCorner: -0.4, headPitch: -4, fx: { sweat: 1, exclaim: 1 } }),
  empolgado: rostoDe({ browIn: 0.6, browOut: 0.6, browCurve: 0.7, lidUp: 1.2, pupil: 1.3, mouthShape: "D", mouthOpen: 1, mouthW: 1.4, mouthCorner: 1, teeth: 1, tongue: 0.5, cheek: 0.6, fx: { sparkle: 1 } }),
  sorrateiro: rostoDe({ browIn: -0.4, browOut: 0.3, lidUp: 0.5, look: [0.8, 0], mouthShape: "smirk", mouthCorner: [0.1, 0.5] }),
  tonto: rostoDe({ browIn: [0.5, -0.3], browOut: [0.5, -0.3], eye: "espiral", mouthShape: "lingua", mouthOpen: 0.3, mouthX: 0.2, tongue: 1, headTilt: -12, fx: { stars: 1 } }),
  apaixonado: rostoDe({ browIn: 0.5, browOut: 0.2, eye: "coracao", mouthShape: "cat", mouthCorner: 0.6, blush: 1, headTilt: 8, fx: { hearts: 1 } }),
  menteExplodida: rostoDe({ browIn: 1, browOut: 1, browCurve: 1, lidUp: 1.4, pupil: 0.3, mouthShape: "O", mouthOpen: 1.4, mouthW: 0.9, fx: { impact: 1, stars: 0.5 } }),
  choque: rostoDe({ browIn: 1, browOut: 1, browCurve: 0.9, eye: "branco", lidUp: 1.35, mouthShape: "O", mouthOpen: 1.3, mouthW: 0.8, fx: { gloom: 1, pale: 0.6 } }),
  bocejo: rostoDe({ browIn: 0.3, browOut: -0.2, eye: "aperto", lidUp: 0, mouthShape: "O", mouthOpen: 1.5, mouthW: 0.9, tongue: 0.6, headPitch: 10, fx: { tears: 0.5 } }),
  piscadela: rostoDe({ browIn: [0.3, -0.3], browOut: [0.3, -0.3], eye: ["normal", "feliz"], lidLow: [0, 0.6], mouthShape: "smile", mouthCorner: [0.4, 0.8], teeth: 0, fx: { sparkle: 1 } }),
  emburrado: rostoDe({ browIn: -0.6, browOut: 0, lidUp: 0.8, look: [0.8, 0.2], mouthShape: "bico", mouthW: 0.7, cheek: 0.8, headTilt: -6 }),
  // extras úteis no canal
  esforco: rostoDe({ browIn: -0.8, browOut: 0.3, eye: "aperto", mouthShape: "rect", mouthW: 1.2, mouthOpen: 0.25, mouthCorner: -0.2, teeth: 1, shake: 1, fx: { sweat: 2, red: 0.3 } }),
  sorrisao: rostoDe({ browIn: 0.3, browOut: 0.3, browCurve: 0.5, lidUp: 0.9, lidLow: 0.4, mouthShape: "D", mouthOpen: 0.6, mouthW: 1.3, mouthCorner: 0.9, teeth: 1, tongue: 0.4, cheek: 0.6 }),
  assobiando: rostoDe({ browIn: 0.4, browOut: 0.4, lidUp: 0.8, look: [0.6, -0.6], mouthShape: "bico", mouthW: 0.5, mouthX: 0.3, fx: { music: 1 } }),
  falando: rostoDe({ browIn: 0.15, browOut: 0.1, mouthShape: "D", mouthOpen: 0.45, mouthCorner: 0.2, teeth: 1, tongue: 0.3 }),
  gritando: rostoDe({ browIn: -0.7, browOut: 0.4, lidUp: 1.1, lidTilt: -0.4, mouthShape: "D", mouthOpen: 1.4, mouthW: 1.4, mouthCorner: -0.2, teeth: 1, tongue: 0.6, headPitch: 6, shake: 1, fx: { exclaim: 1 } }),
  curioso: rostoDe({ browIn: [0.2, 0.6], browOut: [0.1, 0.5], lidUp: 1.1, pupil: 1.2, look: [0.5, 0], mouthShape: "O", mouthOpen: 0.25, mouthW: 0.5, headTilt: 10 }),
  serio: rostoDe({ browIn: -0.25, browOut: 0, browCurve: 0, lidUp: 0.9, mouthShape: "line", mouthW: 0.85, mouthCorner: -0.15 }),
  melancia: rostoDe({ browIn: 0.4, browOut: 0.3, eye: "feliz", lidUp: 0, mouthShape: "D", mouthOpen: 0.8, mouthW: 1.6, mouthCorner: 1, teeth: 1, cheek: 0.9, blush: 0.5 }),
} satisfies Record<string, Rosto>;
export type NomeExpressao = keyof typeof EXPRESSOES;
export const NOMES_EXPRESSOES = Object.keys(EXPRESSOES) as NomeExpressao[];

/** as 12 expressões antigas do paper.ts viram rostos do catálogo (para quem quiser misturar a partir delas) */
export const DE_PEXPR: Record<string, NomeExpressao> = {
  neutral: "neutro", smile: "feliz", grin: "sorrisao", laugh: "rindo", surprise: "surpresa", shock: "choque", angry: "raiva",
  sad: "tristeza", worried: "preocupado", nervous: "sorrisoNervoso", smug: "convencido", effort: "esforco",
};

// ---- mistura, intensidade, assimetria ----------------------------------------------------------------------------------
const lp = (a: Lado, b: Lado, w: number): Lado => [lerp(a[0], b[0], w), lerp(a[1], b[1], w)];
/** mistura dois rostos (w = 0 só a, 1 só b). As formas (olho, boca) trocam quando o peso passa de 0,5;
 *  a boca troca de forma no ponto em que está mais fechada, então a troca não aparece. */
export const misturaRosto = (a: Rosto, b: Rosto, w: number): Rosto => {
  w = clamp(w, 0, 1.6);
  const fx: Partial<Record<Fx, number>> = {};
  for (const k of new Set([...Object.keys(a.fx), ...Object.keys(b.fx)]) as Set<Fx>) {
    const v = lerp(a.fx[k] ?? 0, b.fx[k] ?? 0, clamp(w, 0, 1)); if (v > 0.01) fx[k] = v;
  }
  const troca = w >= 0.5;
  // a boca passa pelo fechado: abre de novo a partir do meio da mistura
  const open = a.mouthShape === b.mouthShape ? lerp(a.mouthOpen, b.mouthOpen, w)
    : w < 0.5 ? lerp(a.mouthOpen, 0, w * 2) : lerp(0, b.mouthOpen, (w - 0.5) * 2);
  return {
    browIn: lp(a.browIn, b.browIn, w), browOut: lp(a.browOut, b.browOut, w), browCurve: lerp(a.browCurve, b.browCurve, w), browX: lerp(a.browX, b.browX, w),
    lidUp: lp(a.lidUp, b.lidUp, w), lidLow: lp(a.lidLow, b.lidLow, w), lidTilt: lerp(a.lidTilt, b.lidTilt, w), pupil: lerp(a.pupil, b.pupil, w),
    look: lp(a.look, b.look, w), eye: [w >= 0.5 ? b.eye[0] : a.eye[0], w >= 0.5 ? b.eye[1] : a.eye[1]],
    mouthW: lerp(a.mouthW, b.mouthW, w), mouthOpen: Math.max(0, open), mouthCorner: lp(a.mouthCorner, b.mouthCorner, w),
    mouthShape: troca ? b.mouthShape : a.mouthShape, mouthX: lerp(a.mouthX, b.mouthX, w),
    teeth: lerp(a.teeth, b.teeth, w), tongue: lerp(a.tongue, b.tongue, w), upperLip: lerp(a.upperLip, b.upperLip, w),
    cheek: lerp(a.cheek, b.cheek, w), blush: lerp(a.blush, b.blush, w), noseWrinkle: lerp(a.noseWrinkle, b.noseWrinkle, w),
    headTilt: lerp(a.headTilt, b.headTilt, w), headPitch: lerp(a.headPitch, b.headPitch, w), fx, shake: lerp(a.shake, b.shake, w),
  };
};
/** expressão do catálogo com intensidade (0,6-0,8 fala calma; 1,3-1,5 piada) e assimetria (-1..1: um lado mais forte).
 *  Toda expressão ganha 5-10 % de diferença entre os lados para ter vida (`vida`). */
export const rosto = (nome: NomeExpressao | Rosto, intensidade = 1, assim = 0, vida = 0.07): Rosto => {
  const base = typeof nome === "string" ? EXPRESSOES[nome] ?? NEUTRO : nome;
  const r = misturaRosto(NEUTRO, base, intensidade);
  r.eye = base.eye; r.mouthShape = intensidade > 0.25 ? base.mouthShape : "line";
  const k = assim * 0.5 + vida;
  const lado = (v: Lado, n: Lado): Lado => [n[0] + (v[0] - n[0]) * (1 - k), n[1] + (v[1] - n[1]) * (1 + k)];
  r.browIn = lado(r.browIn, NEUTRO.browIn); r.browOut = lado(r.browOut, NEUTRO.browOut); r.mouthCorner = lado(r.mouthCorner, NEUTRO.mouthCorner);
  return r;
};
export const resolveRosto = (f: NomeExpressao | Partial<Rosto> | Rosto | string, intensidade = 1): Rosto => {
  if (typeof f === "string") {
    const n = (f in EXPRESSOES ? f : DE_PEXPR[f] ?? "neutro") as NomeExpressao;
    return rosto(n, intensidade);
  }
  return { ...NEUTRO, ...f } as Rosto;
};

// ---- transição na ordem certa -------------------------------------------------------------------------------------------
const ss = (x: number) => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
/** de -> para, `f` quadros depois do início. Ordem (relatório): olhar 0 -> sobrancelha +2 -> pálpebra +4 -> boca +5 ->
 *  símbolos depois que tudo chega. `dur` = quadros de cada canal (8-15 no cartum; 3-5 num sorriso falso, de propósito). */
export const transicaoRosto = (de: Rosto, para: Rosto, f: number, dur = 10, piscar = false): Rosto => {
  const w = (atraso: number, d = dur) => ss((f - atraso) / d);
  const olhar = w(0, 3), sob = w(2), pal = w(4), boca = w(5), sim = w(dur + 6, 5);
  const r = misturaRosto(de, para, boca);
  const s = misturaRosto(de, para, sob), l = misturaRosto(de, para, pal);
  r.browIn = s.browIn; r.browOut = s.browOut; r.browCurve = s.browCurve; r.browX = s.browX; r.headTilt = s.headTilt; r.headPitch = s.headPitch;
  r.lidUp = l.lidUp; r.lidLow = l.lidLow; r.lidTilt = l.lidTilt; r.pupil = l.pupil; r.eye = l.eye;
  r.look = misturaRosto(de, para, olhar).look;
  const fxS = misturaRosto(de, para, sim).fx, fxSai = misturaRosto(de, para, w(0, 4)).fx;
  r.fx = {};
  for (const k of new Set([...Object.keys(de.fx), ...Object.keys(para.fx)]) as Set<Fx>) r.fx[k] = (para.fx[k] ?? 0) >= (de.fx[k] ?? 0) ? fxS[k] : fxSai[k];
  if (piscar) { const b = f < 1 || f > 6 ? 0 : f < 2 ? 0.5 : f < 4 ? 1 : f < 6 ? 0.5 : 0; r.lidUp = [r.lidUp[0] * (1 - b), r.lidUp[1] * (1 - b)]; }
  return r;
};
export type ChaveRosto = { f: number; rosto: NomeExpressao | Rosto; k?: number; dur?: number; piscar?: boolean };
/** linha do tempo de expressões: cada chave começa no quadro f e transita a partir de onde o rosto estava */
export const linhaRosto = (chaves: ChaveRosto[], f: number): Rosto => {
  const ks = [...chaves].sort((a, b) => a.f - b.f);
  const ate = (i: number, q: number): Rosto => {
    if (i < 0) return NEUTRO;
    const c = ks[i], alvo = typeof c.rosto === "string" ? rosto(c.rosto, c.k ?? 1) : c.rosto;
    if (i === 0) return transicaoRosto(NEUTRO, alvo, q - c.f + 99, c.dur);
    return transicaoRosto(ate(i - 1, c.f), alvo, q - c.f, c.dur, c.piscar);
  };
  let i = -1; for (let j = 0; j < ks.length; j++) if (ks[j].f <= f) i = j;
  return ate(i, f);
};

// ---- desenho ---------------------------------------------------------------------------------------------------------------
const FACE = "#1b1420", BOCA_DENTRO = "#3a1620", LINGUA = "#e9808a";
export type RostoLook = { skin: string; hair: string; iris?: string; irisGlow?: boolean; browCol?: string; sobrancelha?: "grossa" | "fina" | "unida" | "grisalha"; blushCol?: string; lip?: string; /** mulher: olho um pouco maior, cílios, sobrancelha fina em arco e lábio com cor */ cilios?: boolean };
const heart = (x: number, y: number, r: number): P2[] => {
  const pts: P2[] = [];
  for (let i = 0; i <= 40; i++) { const a = (i / 40) * Math.PI * 2; pts.push([x + r * 0.95 * Math.pow(Math.sin(a), 3), y - r * (0.8 * Math.cos(a) - 0.3 * Math.cos(2 * a) - 0.12 * Math.cos(3 * a) - 0.05 * Math.cos(4 * a)) - r * 0.1]); }
  return pts;
};
const star = (x: number, y: number, r: number, n = 5, k = 0.45, rot = -90): P2[] => {
  const pts: P2[] = [];
  for (let i = 0; i < n * 2; i++) { const a = rad(rot + (i * 180) / n), rr = i % 2 ? r * k : r; pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]); }
  return pts;
};
const drop = (x: number, y: number, s: number): P2[] => [[x, y - 16 * s], ...bend([x + 9 * s, y + 2 * s], [x, y + 12 * s], [x - 9 * s, y + 2 * s], 8)];
const alpha = (p: Pen, a: number, fn: () => void) => { if (a <= 0.01) return; p.g.save(); p.g.globalAlpha *= clamp(a, 0, 1); fn(); p.g.restore(); };
const texto = (p: Pen, s: string, x: number, y: number, size: number, col: string, rot = 0) => {
  const g = p.g, [X, Y] = p.P(x, y); g.save(); g.translate(X, Y); g.rotate(rot); g.font = `900 ${size}px Arial`; g.textAlign = "center"; g.textBaseline = "middle";
  g.lineWidth = size * 0.18; g.strokeStyle = "#fdf8ee"; g.strokeText(s, 0, 0); g.fillStyle = col; g.fillText(s, 0, 0); g.restore();
};

/** desenha olhos, sobrancelhas, boca, bochechas e símbolos. (hx, hy) = centro da cabeça, R = raio, fx = centro do rosto,
 *  t = giro (-1..1), fase = tempo em segundos (anima estrelas, corações, tremor). */
export const desenhaRosto = (p: Pen, L: RostoLook, F: Rosto, hx: number, hy0: number, R: number, fx0: number, t: number, light: number, fase = 0, blink = 0) => {
  const at = Math.abs(t);
  const sh = F.shake ? F.shake * 1.6 * Math.sin(fase * 71) : 0, shy = F.shake ? F.shake * 1.2 * Math.cos(fase * 53) : 0;
  const pitch = clamp(F.headPitch, -20, 20), hy = hy0 + shy - pitch * 0.55, fx = fx0 + sh;
  const lk = F.look;
  const cabeca = ellP(hx, hy0, R, R, 0, 48);
  // tintas por cima da pele (rosto vermelho, pálido, sombra do plano maligno)
  if (F.fx.red) alpha(p, F.fx.red * 0.4, () => p.clip(cabeca, () => p.poly(ellP(hx, hy0 + 20, R * 1.1, R * 0.9), "#ff3b3b", 0)));
  if (F.fx.pale) alpha(p, F.fx.pale * 0.35, () => p.clip(cabeca, () => p.poly(ellP(hx, hy0 - R * 0.7, R * 1.2, R * 0.8), "#7fb8c9", 0)));
  if (F.fx.shadow) alpha(p, F.fx.shadow * 0.55, () => p.clip(cabeca, () => {
    const g = p.g, [, y0] = p.P(hx, hy0 - R), [, y1] = p.P(hx, hy0 - 6), gr = g.createLinearGradient(0, y0, 0, y1);
    gr.addColorStop(0, "#1a0f2e"); gr.addColorStop(1, "rgba(26,15,46,0)"); p.path(cabeca, true); g.fillStyle = gr; g.fill();
  }));
  if (F.fx.gloom) alpha(p, F.fx.gloom, () => p.clip(cabeca, () => {
    for (let i = 0; i < 7; i++) { const x = hx - R * 0.6 + i * R * 0.2; line(p, [[x, hy0 - R], [x, hy0 - R * 0.35 - (i % 2) * 10]], 4, "rgba(60,50,120,0.55)"); }
  }));
  // bochecha (o sorriso de verdade sobe a bochecha) e rubor
  const blushCol = L.blushCol ?? "#ff6f7d";
  for (const s of [-1, 1]) {
    if (t * s < -0.6) continue;
    const bx = fx + s * 36 * (1 - 0.4 * at);
    if (F.blush > 0.01) alpha(p, F.blush * 0.5, () => p.poly(ellP(bx, hy + 22, 14, 8.5), blushCol, 0));
    if (F.fx.blushLines) alpha(p, F.fx.blushLines, () => { for (let i = -1; i <= 1; i++) line(p, [[bx + i * 8 - 4, hy + 27], [bx + i * 8 + 3, hy + 17]], 2.6, mul(blushCol, [0.75, 0.5, 0.5])); });
    if (F.cheek > 0.05) alpha(p, F.cheek * 0.8, () => line(p, bend([bx - 12, hy + 20], [bx - s * 2, hy + 14 - F.cheek * 3], [bx + 10, hy + 19], 6), 2.6, mul(L.skin, [0.72, 0.6, 0.58])));
  }
  if (F.noseWrinkle > 0.05) alpha(p, F.noseWrinkle, () => { for (const s of [-1, 1]) line(p, bend([fx + s * 4, hy - 2], [fx + s * 9, hy + 2], [fx + s * 6, hy + 7], 4), 2.4, mul(L.skin, [0.62, 0.48, 0.44])); });

  // olhos
  for (const s of [-1, 1]) {
    const i = s < 0 ? 0 : 1, farEye = t * s < -0.3;
    if (farEye && at > 0.7) continue;
    const k = farEye ? 1 - 0.45 * at : 1, X = fx + s * 27 * (1 - 0.35 * at), Y = hy - 4, r = L.cilios ? 15.5 : 14;
    const pisca = L.cilios ? blink : 0, up = pisca > 0.75 ? 0 : clamp(F.lidUp[i] * (1 - (L.cilios ? 0 : blink)), 0, 1.5), low = clamp(F.lidLow[i], 0, 1);
    const big = Math.max(1, up), rx = r * k * (1 + (big - 1) * 0.4), ry = r * big * (1 - 0.85 * pisca);
    let forma = F.eye[i];
    if (forma === "normal" && up < 0.12) forma = low > 0.4 ? "feliz" : "fechado";
    const w = 4.5, cilio = () => { if (L.cilios) for (const [a, l] of [[-30, 8], [-56, 7]]) { const c = Math.cos(rad(a)), q = Math.sin(rad(a)); line(p, [[X + s * (rx - 1) * c, Y + (r - 1) * q], [X + s * (rx + l * k) * c, Y + (r + l) * q - 2]], 3.4, FACE); } };
    if (forma === "feliz" || forma === "fechado" || forma === "linha") { if (L.cilios) line(p, [[X + s * rx * 0.9, Y + 1], [X + s * (rx + 6), Y - 4]], 3.4, FACE); }
    if (forma === "feliz") { line(p, bend([X - rx, Y + 4], [X, Y - 9], [X + rx, Y + 4], 6), w, FACE); continue; }
    if (forma === "fechado") { line(p, bend([X - rx, Y - 1], [X, Y + 6], [X + rx, Y - 1], 6), w, FACE); continue; }
    if (forma === "linha") { line(p, [[X - rx, Y], [X + rx, Y]], w, FACE); continue; }
    if (forma === "aperto") { line(p, [[X - s * rx, Y - 8], [X + s * rx * 0.6, Y], [X - s * rx, Y + 8]], w, FACE); continue; }
    if (forma === "xis") { line(p, [[X - 10 * k, Y - 10], [X + 10 * k, Y + 10]], w, FACE); line(p, [[X + 10 * k, Y - 10], [X - 10 * k, Y + 10]], w, FACE); continue; }
    if (forma === "espiral") {
      const pts: P2[] = []; for (let j = 0; j <= 40; j++) { const a = j * 0.45 + fase * 8 * s, rr = 1.5 + j * 0.33; pts.push([X + Math.cos(a) * rr * k, Y + Math.sin(a) * rr]); }
      p.poly(ellP(X, Y, rx, r), "#ffffff", 0); line(p, pts, 2.8, FACE); line(p, ellP(X, Y, rx, r, 0, 28), 3.2, FACE); continue;
    }
    if (forma === "coracao") { const b = 1 + 0.1 * Math.sin(fase * 12); piece(p, heart(X, Y, 15 * b * k), "#e63950", light, { shadow: false, rim: 2.5 }); continue; }
    if (forma === "estrela") { p.poly(ellP(X, Y, rx, ry), "#ffffff", 0); p.poly(star(X, Y, 11 * k, 5, 0.45), "#ffcf3a", 0); line(p, ellP(X, Y, rx, ry, 0, 28), 3.2, FACE); continue; }
    const eye = ellP(X, Y, rx, ry);
    p.poly(eye, "#ffffff", 0);
    const pr = 5.5 * clamp(F.pupil, 0.3, 1.6);
    const px = X + clamp(lk[0] * 6 + t * 5, -rx + pr + 2, rx - pr - 2), py = Y + clamp(lk[1] * 6, -ry + pr + 1, ry - pr - 1);
    p.clip(eye, () => {
      if (forma !== "branco") {
        if (L.iris) { if (L.irisGlow) { p.g.save(); p.g.shadowColor = L.iris; p.g.shadowBlur = 14; p.dot(px, py, pr * 2, L.iris); p.g.restore(); } else p.dot(px, py, pr * 2, L.iris); }
        p.dot(px, py, pr, FACE);
        if (F.pupil > 1.15 || F.fx.sparkle) { p.dot(px - pr * 0.35, py - pr * 0.4, Math.max(1.6, pr * 0.38), "#ffffff"); p.dot(px + pr * 0.4, py + pr * 0.35, Math.max(1, pr * 0.18), "#ffffff"); }
      }
      // pálpebra de cima: cobre de cima até a linha (inclinada pelo lidTilt: o canto de dentro desce no bravo)
      const cover = up >= 1 ? 0 : 1 - up, yl = Y - ry + 2 * ry * cover, inner = -s;
      const tilt = F.lidTilt * 7;
      if (cover > 0.01 || Math.abs(tilt) > 0.5) {
        const yIn = yl - tilt, yOut = yl + tilt, xIn = X + inner * (rx + 2), xOut = X - inner * (rx + 2);
        p.poly([[xIn, Y - ry - 3], [xOut, Y - ry - 3], [xOut, yOut], [xIn, yIn]], L.skin, 0);
        line(p, [[xIn, yIn], [xOut, yOut]], 3.5, FACE);
      }
      // pálpebra de baixo: sobe em arco ("olho sorrindo")
      if (low > 0.02) {
        const yb = Y + ry - 2 * ry * low * 0.55;
        const arc = bend([X - rx - 3, yb + 5], [X, yb - 3 - 3 * low], [X + rx + 3, yb + 5], 8);
        p.poly([...arc, [X + rx + 3, Y + ry + 3], [X - rx - 3, Y + ry + 3]], L.skin, 0);
        line(p, arc, 2.8, FACE);
      }
    });
    p.g.save(); p.path(eye, true); p.g.strokeStyle = FACE; p.g.lineWidth = 3.2; p.g.stroke(); p.g.restore();
    if (L.cilios) { line(p, ellP(X, Y, rx, ry, 0, 16, 195, 345), 5, FACE); cilio(); }
  }
  // sobrancelhas
  const estilo = L.sobrancelha ?? "grossa";
  const bc = L.browCol ?? (estilo === "grisalha" ? "#c9cfd6" : mul(L.hair, [0.8, 0.8, 0.8]));
  const bw = estilo === "fina" ? 5 : estilo === "grisalha" ? 10 : 9;
  const inners: P2[] = [];
  for (const s of [-1, 1]) {
    const i = s < 0 ? 0 : 1;
    if (t * s < -0.3 && at > 0.7) continue;
    const k = t * s < -0.3 ? 1 - 0.45 * at : 1, X = fx + s * 27 * (1 - 0.35 * at);
    const y0 = hy - (L.cilios ? 29 : 30) - Math.max(0, Math.max(F.lidUp[i], 1) - 1) * 8;
    const pin: P2 = [X - s * (4 + F.browX * 9) * k, y0 - F.browIn[i] * 10];
    const pout: P2 = [X + s * 16 * k, y0 - F.browOut[i] * 8];
    const mid: P2 = [(pin[0] + pout[0]) / 2, (pin[1] + pout[1]) / 2 - F.browCurve * 5 - (L.cilios ? 4 : 0)];
    traco(p, bend(pin, mid, pout, 6), bw, bc, 0.7);
    inners.push(pin);
  }
  if (estilo === "unida" && inners.length === 2) line(p, bend(inners[0], [(inners[0][0] + inners[1][0]) / 2, (inners[0][1] + inners[1][1]) / 2 + 3], inners[1], 4), bw * 0.6, bc);
  desenhaBoca(p, L, F, fx + t * 6 + F.mouthX * 10, hy + 40 + pitch * 0.15, 22 * (1 - 0.35 * at));
  desenhaFx(p, F, hx + sh, hy0 + shy, R, fx, hy, t, light, fase);
};

export const desenhaBoca = (p: Pen, L: RostoLook, F: Rosto, mx: number, my: number, mw0: number) => {
  const mw = mw0 * clamp(F.mouthW, 0.3, 1.8), open = clamp(F.mouthOpen, 0, 1.6);
  const cL = F.mouthCorner[0] + F.upperLip * 0.4, cR = F.mouthCorner[1];
  const pl: P2 = [mx - mw, my - cL * 8], pr: P2 = [mx + mw, my - cR * 8];
  const avg = (cL + cR) / 2;
  const tracoBoca = (pts: P2[]) => line(p, pts, 4.5, FACE);
  const aberta = (top: P2[], bot: P2[]) => { // boca aberta: interior escuro, dentes em cima e língua embaixo
    const m: P2[] = [...top, ...bot];
    p.poly(m, BOCA_DENTRO, 0);
    p.clip(m, () => {
      if (F.teeth > 0.3) p.poly([[mx - mw * 1.3, my - 30], [mx + mw * 1.3, my - 30], [mx + mw * 1.3, Math.min(...top.map((q) => q[1])) + 7], [mx - mw * 1.3, Math.min(...top.map((q) => q[1])) + 7]], "#ffffff", 0);
      const yb = Math.max(...bot.map((q) => q[1]));
      if (F.tongue > 0.05) p.poly(ellP(mx + 2, yb - 2, mw * 0.55, 6 + 8 * F.tongue), LINGUA, 0);
    });
    p.g.save(); p.path(m, true); p.g.strokeStyle = FACE; p.g.lineWidth = 3.2; p.g.lineJoin = "round"; p.g.stroke(); p.g.restore();
  };
  if (L.cilios && L.lip && open <= 0.15 && (F.mouthShape === "line" || F.mouthShape === "smile")) { // lábios: um pouco mais cheios embaixo
    const m = mw * 0.62, k = F.mouthShape === "smile" ? 5 : 1, y = my + avg * 1.5; p.poly([...bend([mx - m, y - 1], [mx - m * 0.35, y - 5 + k * 0.3], [mx, y - 2 + k * 0.4], 5), ...bend([mx, y - 2 + k * 0.4], [mx + m * 0.35, y - 5 + k * 0.3], [mx + m, y - 1], 5), ...bend([mx + m, y - 1], [mx, y + 10 + k], [mx - m, y - 1], 8)], L.lip, 0);
  }
  switch (F.mouthShape) {
    case "line":
      if (open > 0.12) aberta(bend(pl, [mx, my - 1 - avg * 3], pr, 8), bend(pr, [mx, my + 6 + 16 * open], pl, 8));
      else tracoBoca(bend(pl, [mx, my + avg * 2], pr, 6));
      break;
    case "smile":
      if (open > 0.15) aberta(bend(pl, [mx, my + 1], pr, 8), bend(pr, [mx, my + 8 + 6 * Math.max(0, avg) + 18 * open], pl, 10));
      else tracoBoca(bend(pl, [mx, my + 5 + 5 * Math.max(0, avg)], pr, 8));
      break;
    case "D": aberta(bend(pl, [mx, my - 2], pr, 8), bend(pr, [mx, my + 8 + 20 * open + 4 * Math.max(0, avg)], pl, 10)); break;
    case "frown":
      if (open > 0.15) aberta(bend(pl, [mx, my - 6 - 4 * open], pr, 8), bend(pr, [mx, my + 4 + 8 * open], pl, 8));
      else tracoBoca(bend([pl[0] * 0.95 + mx * 0.05, pl[1] + 4], [mx, my - 4 - 3 * Math.abs(avg)], [pr[0] * 0.95 + mx * 0.05, pr[1] + 4], 8));
      break;
    case "O": {
      const m = ellP(mx, my + 3 + 4 * open, Math.max(5, mw * 0.42), 5 + 13 * open, 0, 36);
      p.poly(m, BOCA_DENTRO, 0);
      if (F.tongue > 0.05) p.clip(m, () => p.poly(ellP(mx + 1, my + 3 + 17 * open, mw * 0.4, 4 + 6 * F.tongue), LINGUA, 0));
      line(p, m, 3, FACE); break;
    }
    case "rect": {
      const h = 6 + 18 * open, y0 = my - h / 2 - avg * 3;
      const box: P2[] = [[pl[0], y0 - (cL - avg) * 4], [pr[0], y0 - (cR - avg) * 4], [pr[0] - 3, y0 + h], [pl[0] + 3, y0 + h]];
      if (open > 0.45) {
        p.poly(box, BOCA_DENTRO, 0);
        p.clip(box, () => { p.poly([[mx - mw * 1.2, y0 - 20], [mx + mw * 1.2, y0 - 20], [mx + mw * 1.2, y0 + 7], [mx - mw * 1.2, y0 + 7]], "#ffffff", 0); p.poly([[mx - mw * 1.2, y0 + h - 6], [mx + mw * 1.2, y0 + h - 6], [mx + mw * 1.2, y0 + h + 9], [mx - mw * 1.2, y0 + h + 9]], "#ffffff", 0); });
      } else {
        p.poly(box, "#ffffff", 0);
        line(p, [[pl[0] + 2, y0 + h / 2], [pr[0] - 2, y0 + h / 2]], 2.2, "#8a8a96");
        for (let j = 1; j < 4; j++) { const x = lerp(pl[0], pr[0], j / 4); line(p, [[x, y0 + 1], [x, y0 + h - 1]], 1.6, "#a9a9b4"); }
      }
      p.g.save(); p.path(box, true); p.g.strokeStyle = FACE; p.g.lineWidth = 3.4; p.g.lineJoin = "round"; p.g.stroke(); p.g.restore();
      break;
    }
    case "wavy": {
      if (open > 0.25) {
        const n = 8, top: P2[] = [], bot: P2[] = [];
        for (let j = 0; j <= n; j++) top.push([lerp(pl[0], pr[0], j / n), lerp(pl[1], pr[1], j / n) - 4 + (j % 2 ? -3 : 3)]);
        for (let j = n; j >= 0; j--) bot.push([lerp(pl[0], pr[0], j / n) * 0.92 + mx * 0.08, my + 6 + 18 * open + (j % 2 ? -3 : 3) - Math.sin((j / n) * Math.PI) * 3]);
        aberta(top, bot);
      } else {
        const pts: P2[] = []; for (let j = 0; j <= 8; j++) pts.push([lerp(pl[0], pr[0], j / 8), lerp(pl[1], pr[1], j / 8) + (j % 2 ? -3 : 3)]);
        line(p, pts, 4, FACE);
      }
      if (F.upperLip > 0.2) line(p, [[mx - mw * 0.5, my - 4], [mx - mw * 0.3, my - 4 - 8 * F.upperLip]], 3, FACE);
      break;
    }
    case "smirk": {
      const alto = cR >= cL ? 1 : -1, pa = alto > 0 ? pr : pl;
      tracoBoca(bend(pl, [mx + alto * mw * 0.25, my + 3], pr, 8));
      line(p, [pa, [pa[0] + alto * 5, pa[1] - 5]], 3.4, FACE); // covinha
      break;
    }
    case "triangle": {
      const h = 14 + 14 * open;
      aberta([[mx, my - 8], [mx + mw * 0.9, my + h]], [[mx - mw * 0.9, my + h]]);
      break;
    }
    case "cat": {
      const q = mw * 0.5;
      tracoBoca([...bend([mx - mw, my - 4 - avg * 2], [mx - q, my + 6], [mx, my - 1], 6), ...bend([mx, my - 1], [mx + q, my + 6], [mx + mw, my - 4 - avg * 2], 6).slice(1)]);
      break;
    }
    case "bico": {
      const lipCol = L.lip ?? mul(L.skin, [0.82, 0.62, 0.6]);
      p.poly(ellP(mx, my + 2, 9 * clamp(F.mouthW, 0.5, 1.5), 8, 0, 24), lipCol, 0);
      line(p, ellP(mx, my + 2, 9 * clamp(F.mouthW, 0.5, 1.5), 8, 0, 24), 3, FACE);
      p.dot(mx, my + 2, 2.6, BOCA_DENTRO);
      break;
    }
    case "lingua": {
      tracoBoca(bend(pl, [mx, my + 3], pr, 6));
      const tx = mx + mw * 0.45;
      piece(p, [[tx - 9, my + 1], [tx + 9, my + 1], ...bend([tx + 9, my + 10], [tx + 2, my + 22 + 6 * F.tongue], [tx - 9, my + 10], 6)], LINGUA, -2.2, { shadow: false, rim: 2.2 });
      line(p, [[tx, my + 4], [tx, my + 13]], 1.8, mul(LINGUA, [0.7, 0.55, 0.6]));
      break;
    }
    case "dentes": { // f, v: dentes de cima por cima do lábio de baixo
      const box: P2[] = [[mx - mw * 0.75, my - 5], [mx + mw * 0.75, my - 5], [mx + mw * 0.7, my + 4], [mx - mw * 0.7, my + 4]];
      p.poly(box, "#ffffff", 0); line(p, box.concat([box[0]]), 3, FACE);
      line(p, bend([mx - mw * 0.85, my + 6], [mx, my + 10], [mx + mw * 0.85, my + 6], 6), 3.6, FACE);
      break;
    }
  }
};

/** símbolos de mangá em volta da cabeça */
export const desenhaFx = (p: Pen, F: Rosto, hx: number, hy: number, R: number, fx: number, fy: number, t: number, light: number, fase: number) => {
  const e = F.fx, lado = t > 0 ? -1 : 1; // símbolos do lado de trás do giro (não cobrem o rosto)
  if (e.sweat) {
    const n = Math.round(clamp(e.sweat, 1, 3));
    const spots: P2[] = [[hx + lado * (R - 8), hy - 28], [hx - lado * (R - 6), hy - 18], [hx + lado * (R - 2), hy + 6]];
    for (let i = 0; i < n; i++) alpha(p, Math.min(1, e.sweat), () => piece(p, drop(spots[i][0], spots[i][1] + ((fase * 30 + i * 13) % 20) * 0.3 * (n > 1 ? 1 : 0), 1 - i * 0.12), "#bfe6ff", light, { shadow: false, rim: 2.5 }));
  }
  if (e.gota) alpha(p, e.gota, () => piece(p, drop(hx + lado * (R + 4), hy - R * 0.55, 1.9), "#bfe6ff", light, { shadow: false, rim: 3 }));
  if (e.tears) alpha(p, e.tears, () => { for (const s of [-1, 1]) { if (t * s < -0.5) continue; piece(p, drop(fx + s * 40, fy + 16, 0.55), "#bfe6ff", light, { shadow: false, rim: 2 }); } });
  if (e.stream) alpha(p, e.stream * 0.85, () => {
    for (const s of [-1, 1]) {
      if (t * s < -0.5) continue;
      const x = fx + s * 27, w0 = 7 + 2 * Math.sin(fase * 20 + s);
      p.poly([[x - w0, fy + 6], [x + w0, fy + 6], [x + w0 + 4 * s, hy + R + 30], [x - w0 + 4 * s, hy + R + 30]], "#8fd3ff", 0);
      line(p, [[x - w0 * 0.3, fy + 10], [x - w0 * 0.3 + 2 * s, hy + R + 26]], 2.5, "#e6f7ff");
    }
  });
  if (e.vein) alpha(p, e.vein, () => {
    // veia de mangá (o símbolo de raiva): quatro arcos curtos, cada um curvado PARA o centro, sem pontas viradas
    const vx = hx - lado * R * 0.5, vy = hy - R * 0.62, k = 1 + 0.15 * Math.sin(fase * 14);
    for (let q = 0; q < 4; q++) {
      const a = rad(45 + q * 90), cx = vx + Math.cos(a) * 15 * k, cy = vy + Math.sin(a) * 15 * k, rr = 10 * k, pts: P2[] = [];
      for (let j = 0; j <= 10; j++) { const b = a + Math.PI + rad(-48 + j * 9.6); pts.push([cx + Math.cos(b) * rr, cy + Math.sin(b) * rr]); }
      line(p, pts, 4.5, "#d62839");
    }
  });
  if (e.stars) alpha(p, e.stars, () => { for (let i = 0; i < 4; i++) { const a = fase * 3 + (i * Math.PI) / 2; piece(p, star(hx + Math.cos(a) * R * 0.95, hy - R * 1.08 + Math.sin(a) * 16, 11, 5), "#ffd23f", light, { shadow: false, rim: 2 }); } });
  if (e.hearts) alpha(p, e.hearts, () => { for (let i = 0; i < 3; i++) { const u = (fase * 0.6 + i / 3) % 1; alpha(p, 1 - u, () => piece(p, heart(hx + (i - 1) * 40 + Math.sin(u * 9) * 8, hy - R - 10 - u * 60, 12 + 4 * i % 8), "#ef476f", light, { shadow: false, rim: 2 })); } });
  if (e.zzz) alpha(p, e.zzz, () => { for (let i = 0; i < 3; i++) { const u = (fase * 0.5 + i / 3) % 1; alpha(p, Math.sin(u * Math.PI), () => texto(p, "Z", hx - lado * (R * 0.7 + u * 50), hy - R - u * 70, 22 + i * 6, "#3a6ea5", -0.2)); } });
  if (e.bulb) alpha(p, e.bulb, () => {
    const bx = hx, by = hy - R - 62, g = p.g;
    g.save(); g.shadowColor = "#fff27a"; g.shadowBlur = 30; piece(p, ellP(bx, by, 24, 26), "#ffe55c", light, { shadow: false, rim: 3 }); g.restore();
    piece(p, [[bx - 11, by + 20], [bx + 11, by + 20], [bx + 9, by + 36], [bx - 9, by + 36]], "#9aa3b2", light, { shadow: false, rim: 2 });
    for (let i = 0; i < 7; i++) { const a = rad(-180 + i * 30); line(p, [[bx + Math.cos(a) * 34, by + Math.sin(a) * 34], [bx + Math.cos(a) * 48, by + Math.sin(a) * 48]], 4, "#ffd23f"); }
  });
  if (e.question) alpha(p, e.question, () => texto(p, "?", hx - lado * (R + 22), hy - R * 0.9 + Math.sin(fase * 4) * 4, 64, "#3a6ea5", -lado * 0.25));
  if (e.exclaim) alpha(p, e.exclaim, () => texto(p, "!", hx - lado * (R + 18), hy - R * 0.95, 70, "#e9724c", -lado * 0.15));
  if (e.dots) alpha(p, e.dots, () => { for (let i = 0; i < 3; i++) p.dot(hx - lado * (R + 14 + i * 20), hy - R * 0.7 - i * 10, 5 + (Math.floor(fase * 3) % 3 === i ? 2 : 0), "#3b3f52"); });
  if (e.sparkle) alpha(p, e.sparkle, () => { for (let i = 0; i < 3; i++) { const u = (fase * 0.8 + i * 0.37) % 1, k = Math.sin(u * Math.PI); if (k > 0.05) p.poly(star(hx + (i - 1) * R * 0.9, hy - R * (0.95 + 0.2 * (i % 2)), 10 * k, 4, 0.3, 0), "#fff6b8", 0); } });
  if (e.steam) alpha(p, e.steam, () => { for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const u = (fase * 0.9 + i / 3) % 1; alpha(p, 1 - u, () => p.poly(ellP(hx + s * (R * 0.75 + u * 30), hy - R * 0.85 - u * 60, 12 + u * 14, 10 + u * 10), "#f4f1ea", 0)); } });
  if (e.music) alpha(p, e.music, () => { for (let i = 0; i < 2; i++) { const u = (fase * 0.7 + i / 2) % 1; alpha(p, Math.sin(u * Math.PI), () => texto(p, "♪", fx + 30 + u * 40, fy + 20 - u * 60 - i * 10, 34, "#3a6ea5", 0.2)); } });
  if (e.impact) alpha(p, e.impact, () => { for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2 + 0.2, r0 = R * 1.25 + (i % 3) * 8; line(p, [[hx + Math.cos(a) * r0, hy + Math.sin(a) * r0], [hx + Math.cos(a) * (r0 + 26 + (i % 2) * 14), hy + Math.sin(a) * (r0 + 26 + (i % 2) * 14)]], 4, "#2a2a2a"); } });
  void mix;
};
