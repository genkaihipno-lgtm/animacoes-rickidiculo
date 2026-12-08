// MOVIMENTO dos bonecos de papel (relatório "Animação de bonecos de papel"): curvas, molas, poses, ações, camada de
// vida (respirar, piscar, trocar o peso, mexer os olhos), andar travado na distância, IK de 2 ossos e olhar.
// REGRA DE OURO: tudo é função do número do quadro. O Remotion renderiza fora de ordem (e em blocos), então nada aqui
// guarda estado nem usa Math.random: as molas têm fórmula fechada e os sorteios usam semente.
import type { PaperPose } from "../videos/microondas/paper";
import { Rosto, misturaRosto, resolveRosto } from "./rosto";
import { clamp, lerp } from "./papel";

export const FPS = 30;

// ---- curvas ----------------------------------------------------------------------------------------------------------
export type Ease = (x: number) => number;
export const E = {
  linear: (x: number) => x,
  smooth: (x: number) => x * x * (3 - 2 * x), // smoothstep: o padrão das transições
  smoother: (x: number) => x * x * x * (x * (6 * x - 15) + 10),
  inQuad: (x: number) => x * x, outQuad: (x: number) => 1 - (1 - x) * (1 - x),
  inCubic: (x: number) => x * x * x, outCubic: (x: number) => 1 - Math.pow(1 - x, 3),
  inOut: (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2),
  outQuart: (x: number) => 1 - Math.pow(1 - x, 4), // porta abrindo
  /** passa do alvo e volta (overshoot de ~10 %): golpe do gesto */
  outBack: (x: number) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2); },
  /** recua antes de ir: antecipação embutida */
  inBack: (x: number) => { const c1 = 1.70158, c3 = c1 + 1; return c3 * x * x * x - c1 * x * x; },
  outElastic: (x: number) => (x === 0 || x === 1 ? x : Math.pow(2, -10 * x) * Math.sin((x * 10 - 0.75) * ((2 * Math.PI) / 3)) + 1),
  outBounce: (x: number) => { const n = 7.5625, d = 2.75; if (x < 1 / d) return n * x * x; if (x < 2 / d) return n * (x -= 1.5 / d) * x + 0.75; if (x < 2.5 / d) return n * (x -= 2.25 / d) * x + 0.9375; return n * (x -= 2.625 / d) * x + 0.984375; },
};
/** 0..1 entre os quadros a e b, com curva */
export const janela = (f: number, a: number, b: number, e: Ease = E.smooth) => e(clamp((f - a) / Math.max(1e-6, b - a), 0, 1));
/** valor por chaves [quadro, valor, curva para chegar nesta chave] */
export const curva = (chaves: [number, number, Ease?][], f: number) => {
  if (!chaves.length) return 0;
  if (f <= chaves[0][0]) return chaves[0][1];
  for (let i = 1; i < chaves.length; i++) {
    const [f1, v1, e] = chaves[i], [f0, v0] = chaves[i - 1];
    if (f <= f1) return lerp(v0, v1, (e ?? E.smooth)(clamp((f - f0) / Math.max(1e-6, f1 - f0), 0, 1)));
  }
  return chaves[chaves.length - 1][1];
};

// ---- molas de segunda ordem (t3ssel8r) em forma FECHADA -----------------------------------------------------------------
// y + k1·y' + k2·y'' = x + k3·x', com k1 = z/(πf), k2 = 1/(2πf)², k3 = r·z/(2πf).
// f = frequência (Hz: rapidez), z = amortecimento (<1 balança, 1 chega sem passar), r = resposta inicial
// (>1 passa do alvo de cara, <0 recua antes de ir = antecipação). O alvo muda em degraus (chaves); a resposta a cada
// degrau tem fórmula, então dá para calcular qualquer quadro sem simular os anteriores.
export type Mola = { f: number; z: number; r: number };
export const MOLAS = {
  cabeca: { f: 3, z: 0.7, r: 0 }, mao: { f: 4, z: 0.5, r: 1.5 }, cabelo: { f: 2, z: 0.3, r: 0 }, camera: { f: 1, z: 1, r: 0 },
  estalo: { f: 5, z: 0.4, r: 2 }, antecipa: { f: 3.5, z: 0.5, r: -1.5 }, macia: { f: 2, z: 0.9, r: 0 },
} satisfies Record<string, Mola>;
const degrau = (tau: number, m: Mola) => {
  if (tau <= 0) return 0;
  const w = 2 * Math.PI * m.f, z = Math.max(1e-4, m.z), k3 = (m.r * m.z) / (2 * Math.PI * m.f);
  let S: number, h: number;
  if (z < 0.999) {
    const wd = w * Math.sqrt(1 - z * z), ex = Math.exp(-z * w * tau);
    S = 1 - ex * (Math.cos(wd * tau) + (z / Math.sqrt(1 - z * z)) * Math.sin(wd * tau));
    h = (w / Math.sqrt(1 - z * z)) * ex * Math.sin(wd * tau);
  } else if (z < 1.001) {
    const ex = Math.exp(-w * tau); S = 1 - ex * (1 + w * tau); h = w * w * tau * ex;
  } else {
    const q = Math.sqrt(z * z - 1), s1 = -w * (z - q), s2 = -w * (z + q);
    S = 1 + (s2 * Math.exp(s1 * tau) - s1 * Math.exp(s2 * tau)) / (s1 - s2); h = (w * w * (Math.exp(s1 * tau) - Math.exp(s2 * tau))) / (s1 - s2);
  }
  return S + k3 * h;
};
/** valor da mola no quadro f, seguindo um alvo que muda em degraus: chaves [quadro, alvo] */
export const mola = (chaves: [number, number][], f: number, m: Mola = MOLAS.cabeca, fps = FPS) => {
  if (!chaves.length) return 0;
  let y = chaves[0][1];
  for (let i = 1; i < chaves.length; i++) y += (chaves[i][1] - chaves[i - 1][1]) * degrau((f - chaves[i][0]) / fps, m);
  return y;
};
/** mola seguindo um alvo contínuo (amostra o alvo a cada `passo` quadros: bom para a câmera ou o cabelo seguir o corpo) */
export const seguir = (alvo: (q: number) => number, f: number, m: Mola = MOLAS.cabeca, passo = 2, janelaQ = 90) => {
  const ch: [number, number][] = [];
  const q0 = Math.max(0, Math.floor((f - janelaQ) / passo) * passo);
  for (let q = q0; q <= f; q += passo) ch.push([q, alvo(q)]);
  return mola(ch, f, m);
};

/** balanço do cabelo comprido / rabo / tranças (PaperPose.hairSwing) seguindo o corpo com a mola do cabelo (f 2, z 0,3).
 *  `poseEm(q)` = a pose do personagem no quadro q; `deslocX(q)` = quanto ele andou na tela (px), se andar. */
export const cabeloAuto = (poseEm: (q: number) => Pose, f: number, deslocX?: (q: number) => number, m: Mola = MOLAS.cabelo) => {
  const cache = new Map<number, Pose>(), ps = (q: number) => { let v = cache.get(q); if (!v) { v = poseEm(q); cache.set(q, v); } return v; };
  const x = (q: number) => { const a = ps(q); return (a.lean ?? 0) * 3 + (a.turn ?? 0) * 30 + (a.headTilt ?? 0) * 2 + (deslocX ? deslocX(q) : 0); };
  const y = (q: number) => ps(q).lift ?? 0;
  const dx = seguir(x, f, m, 2, 90) - x(f), dy = seguir(y, f, m, 2, 90) - y(f);
  return clamp(dx / 30 + dy / 80, -1, 1);
};

// ---- sorteio com semente ----------------------------------------------------------------------------------------------
export const hash = (n: number) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };

// ---- poses --------------------------------------------------------------------------------------------------------------
// armL/armR = [ombro, cotovelo] em graus. Ombro 0 = braço pendurado, 90 = para o lado, 180 = para cima.
// Cotovelo positivo dobra para FORA/cima, negativo dobra para DENTRO (cruza o corpo). L = lado esquerdo da TELA.
// legL/legR = [abertura, joelho 0..1]. As poses são parciais: misture com a base do personagem.
export type Pose = Partial<PaperPose>;
export const POSES = {
  parado: { armL: [8, -6], armR: [8, -6], handL: "relaxed", handR: "relaxed", legL: [3, 0], legR: [3, 0], lean: 0, headTilt: 0, lift: 0, anat: true, maoLk: 0, maoRk: 0 },
  firme: { armL: [6, -4], armR: [6, -4], legL: [7, 0], legR: [7, 0] },
  maosNaCintura: { armL: [34, -92], armR: [34, -92], maoL: { em: "quadril" }, maoR: { em: "quadril" }, maoLk: 1, maoRk: 1, handL: "fist", handR: "fist", legL: [6, 0], legR: [6, 0] },
  bracosCruzados: { armL: [12, -104], armR: [14, -108], handL: "fist", handR: "fist", headTilt: -3 },
  apontando: { armR: [86, 6], handR: "point", lean: 2 },
  apontandoCima: { armR: [150, 4], handR: "point" },
  acenando: { armR: [148, 22], handR: "open" },
  pensando: { armR: [18, -152], maoR: { em: "queixo" }, maoRk: 1, handR: "fist", armL: [14, -96], handL: "fist", headTilt: 6 },
  cocandoCabeca: { armR: [142, 96], maoR: { em: "cabeca" }, maoRk: 1, handR: "relaxed", headTilt: 9 },
  deOmbros: { armL: [30, 78], armR: [30, 78], handL: "open", handR: "open", headTilt: 6 },
  comemorando: { armL: [165, 12], armR: [165, 12], handL: "fist", handR: "fist", lift: -8 },
  maosNaCabeca: { armL: [150, 102], armR: [150, 102], maoL: { em: "cabeca" }, maoR: { em: "cabeca" }, maoLk: 1, maoRk: 1, handL: "open", handR: "open" },
  maoNoPeito: { armR: [14, -138], maoR: { em: "coracao" }, maoRk: 1, handR: "open" },
  suplicando: { armL: [40, -60], armR: [40, -60], handL: "open", handR: "open", headTilt: 8 },
  celular: { armR: [14, -118], maoR: { em: "frente", dy: -10 }, maoRk: 1, handR: "hold", armL: [12, -96], handL: "relaxed", headTilt: 4 },
  digitando: { armL: [22, -82], armR: [22, -82], handL: "relaxed", handR: "relaxed" },
  contandoDedos: { armL: [26, -112], armR: [30, -96], handL: "open", handR: "point" },
  explicando: { armL: [24, -58], armR: [36, -42], handL: "open", handR: "open" },
  segurando: { armL: [20, -70], armR: [20, -70], handL: "hold", handR: "hold" },
  agachado: { legL: [18, 0.8], legR: [18, 0.8], armL: [30, -40], armR: [30, -40], lean: 6 },
  sentado: { sentado: 1, legL: [4, 0], legR: [4, 0], armL: [12, -40], armR: [12, -40], handL: "relaxed", handR: "relaxed" },
  pulando: { legL: [8, 0.35], legR: [8, 0.35], armL: [150, 20], armR: [150, 20], lift: -70, handL: "open", handR: "open" },
  susto: { armL: [62, 62], armR: [62, 62], handL: "open", handR: "open", lift: -36, lean: -6, legL: [10, 0.15], legR: [10, 0.15] },
  rindoBarriga: { armL: [16, -118], armR: [18, -112], maoL: { em: "barriga" }, maoR: { em: "barriga" }, maoLk: 1, maoRk: 1, handL: "open", handR: "open", lean: 5 },
  chorandoRosto: { armL: [30, -150], armR: [30, -150], maoL: { em: "olhos" }, maoR: { em: "olhos" }, maoLk: 1, maoRk: 1, handL: "open", handR: "open", headTilt: -4, lean: 6 },
  esforco: { armL: [70, -70], armR: [70, -70], handL: "fist", handR: "fist", legL: [12, 0.3], legR: [12, 0.3], lean: 4 },
  cansado: { armL: [4, -4], armR: [4, -4], lean: 7, headTilt: -6, legL: [5, 0.1], legR: [5, 0.1] },
  orgulhoso: { armL: [34, -92], armR: [34, -92], maoL: { em: "quadril" }, maoR: { em: "quadril" }, maoLk: 1, maoRk: 1, handL: "fist", handR: "fist", lean: -4, headTilt: -4 },
  sorrateiro: { armL: [40, -86], armR: [44, -80], handL: "relaxed", handR: "relaxed", legL: [10, 0.45], legR: [10, 0.45], lean: 8 },
  medo: { armL: [26, -126], armR: [28, -122], maoL: { em: "boca", dz: 30 }, maoR: { em: "boca", dz: 30 }, maoLk: 1, maoRk: 1, handL: "fist", handR: "fist", legL: [4, 0.2], legR: [4, 0.2], lean: -4 },
} satisfies Record<string, Pose>;
export type NomePose = keyof typeof POSES;

const ehPar = (v: unknown): v is [number, number] => Array.isArray(v) && v.length === 2 && typeof v[0] === "number";
/** mistura duas poses: números e pares por interpolação; mãos, expressão e formas trocam na metade; rostos se misturam */
export const misturaPose = (a: Pose, b: Pose, w: number): Pose => {
  const out: Record<string, unknown> = { ...a };
  for (const k of Object.keys(b) as (keyof Pose)[]) {
    const va = a[k] as unknown, vb = b[k] as unknown;
    if (va === undefined) { out[k] = w >= 0.5 || typeof vb !== "number" ? vb : (vb as number) * w; continue; }
    if (typeof va === "number" && typeof vb === "number") out[k] = lerp(va, vb, w);
    else if (ehPar(va) && ehPar(vb)) out[k] = [lerp(va[0], vb[0], w), lerp(va[1], vb[1], w)];
    else if (k === "face" && va && vb) out[k] = misturaRosto(resolveRosto(va as Rosto), resolveRosto(vb as Rosto), w);
    else out[k] = w >= 0.5 ? vb : va;
  }
  return out as Pose;
};
export const somaPose = (base: Pose, delta: Pose): Pose => { // camada aditiva (respiração, tremor, balanço)
  const out: Record<string, unknown> = { ...base };
  for (const k of Object.keys(delta) as (keyof Pose)[]) {
    const vb = base[k] as unknown, vd = delta[k] as unknown;
    if (typeof vd === "number") out[k] = (typeof vb === "number" ? vb : 0) + vd;
    else if (ehPar(vd)) out[k] = ehPar(vb) ? [vb[0] + vd[0], vb[1] + vd[1]] : vd;
  }
  return out as Pose;
};
export const pose = (nome: NomePose, extra: Pose = {}): Pose => ({ ...POSES.parado, ...POSES[nome], ...extra }) as Pose;

// ---- ações (clipes) ------------------------------------------------------------------------------------------------------
// Tempos do relatório (A = antecipação, Aç = ação, S = acomodação), em quadros a 30 fps.
export type Chave = { f: number; pose: Pose; e?: Ease };
export type Acao = { nome: string; dur: number; chaves: Chave[]; loop?: boolean };
const K = (f: number, p: Pose, e?: Ease): Chave => ({ f, pose: p, e });
const P = (n: NomePose, extra: Pose = {}) => pose(n, extra);
export const ACOES = {
  acenar: { nome: "acenar", dur: 44, chaves: [K(0, P("parado")), K(3, P("parado", { armR: [4, -14] }), E.outQuad), K(10, P("acenando"), E.outBack), K(17, P("acenando", { armR: [148, 52] })), K(24, P("acenando", { armR: [148, 4] })), K(31, P("acenando", { armR: [148, 44] })), K(36, P("acenando")), K(44, P("parado"), E.inOut)] },
  apontar: { nome: "apontar", dur: 30, chaves: [K(0, P("parado")), K(4, P("parado", { armR: [20, -60], handR: "fist" }), E.outQuad), K(8, P("apontando", { armR: [94, 6] }), E.outBack), K(12, P("apontando")), K(30, P("apontando"))] },
  cruzarBracos: { nome: "cruzarBracos", dur: 22, chaves: [K(0, P("parado")), K(3, P("parado", { armL: [14, -10], armR: [14, -10], lift: -3 })), K(14, P("bracosCruzados"), E.outCubic), K(22, P("bracosCruzados", { headTilt: -2 }))] },
  cocarCabeca: { nome: "cocarCabeca", dur: 46, chaves: [K(0, P("parado")), K(2, P("parado", { armR: [4, -6] })), K(11, P("cocandoCabeca"), E.outCubic), K(15, P("cocandoCabeca", { armR: [138, 104] })), K(19, P("cocandoCabeca")), K(23, P("cocandoCabeca", { armR: [138, 104] })), K(27, P("cocandoCabeca")), K(31, P("cocandoCabeca", { armR: [138, 104] })), K(38, P("cocandoCabeca")), K(46, P("parado"), E.inOut)] },
  darDeOmbros: { nome: "darDeOmbros", dur: 40, chaves: [K(0, P("parado")), K(3, P("parado", { lift: 2 })), K(9, P("deOmbros", { lift: -6 }), E.outBack), K(21, P("deOmbros")), K(31, P("parado"), E.inOut), K(40, P("parado"))] },
  susto: { nome: "susto", dur: 40, chaves: [K(0, P("parado")), K(1, P("parado", { lift: 4, legL: [3, 0.1], legR: [3, 0.1] })), K(4, P("susto", { lift: -48 }), E.outCubic), K(8, P("susto"), E.outQuad), K(30, P("susto", { lift: 0, legL: [10, 0], legR: [10, 0] }), E.outBounce), K(40, P("medo"), E.inOut)] },
  risada: { nome: "risada", dur: 60, loop: false, chaves: Array.from({ length: 9 }, (_, i) => K(i * 6 + 3, P("rindoBarriga", { lean: 5 + (i % 2 ? 4 : -1) * (1 - i / 10), headTilt: (i % 2 ? 5 : -2) * (1 - i / 10), lift: i % 2 ? 0 : -4 * (1 - i / 10) }))).concat([K(0, P("parado")), K(60, P("parado"), E.inOut)]).sort((a, b) => a.f - b.f) },
  suspiro: { nome: "suspiro", dur: 52, chaves: [K(0, P("parado")), K(13, P("parado", { lift: -4, headTilt: 3, lean: -2, armL: [12, -6], armR: [12, -6] }), E.inOut), K(18, P("parado", { lift: -4, headTilt: 3, lean: -2, armL: [12, -6], armR: [12, -6] })), K(40, P("cansado", { armL: [2, -2], armR: [2, -2] }), E.outQuad), K(52, P("parado"), E.inOut)] },
  sim: { nome: "sim", dur: 34, chaves: [K(0, P("parado", { headPitch: 0 })), K(4, P("parado", { headPitch: -12 }), E.outQuad), K(12, P("parado", { headPitch: 1 }), E.inOut), K(16, P("parado", { headPitch: -9 }), E.outQuad), K(24, P("parado", { headPitch: 0 }), E.inOut), K(34, P("parado", { headPitch: 0 }))] },
  nao: { nome: "nao", dur: 40, chaves: [K(0, P("parado", { turn: 0 })), K(5, P("parado", { turn: 0.22 }), E.outQuad), K(14, P("parado", { turn: -0.2 }), E.inOut), K(22, P("parado", { turn: 0.14 }), E.inOut), K(30, P("parado", { turn: -0.06 }), E.inOut), K(40, P("parado", { turn: 0 }), E.inOut)] },
  sentar: { nome: "sentar", dur: 34, chaves: [K(0, P("parado", { sentado: 0 })), K(5, P("parado", { headTilt: -4, lift: -2, sentado: 0 })), K(12, P("parado", { lean: 20, sentado: 0.3, legL: [6, 0.2], legR: [6, 0.2] }), E.inOut), K(26, P("sentado", { lean: 6, sentado: 1 }), E.outCubic), K(28, P("sentado", { lean: 4, lift: 4 })), K(34, P("sentado"), E.outQuad)] },
  levantar: { nome: "levantar", dur: 34, chaves: [K(0, P("sentado")), K(8, P("sentado", { lean: 26, armL: [30, -20], armR: [30, -20] }), E.outQuad), K(24, P("parado", { lean: 6, sentado: 0 }), E.inOut), K(34, P("parado", { sentado: 0 }), E.outQuad)] },
  pegarDoChao: { nome: "pegarDoChao", dur: 50, chaves: [K(0, P("parado")), K(5, P("parado", { headTilt: -6, lean: 4 })), K(17, P("agachado", { armR: [22, 8], handR: "open", lean: 22 }), E.inOut), K(21, P("agachado", { armR: [22, 8], handR: "hold", lean: 22 })), K(36, P("segurando", { armL: [8, -6], handL: "relaxed", armR: [24, -78] }), E.inOut), K(50, P("segurando", { armL: [8, -6], handL: "relaxed", armR: [24, -78] }), E.outQuad)] },
  abrirPorta: { nome: "abrirPorta", dur: 44, chaves: [K(0, P("parado")), K(4, P("parado", { armR: [10, -20] })), K(12, P("parado", { armR: [60, -36], handR: "hold" }), E.outCubic), K(17, P("parado", { armR: [60, -36], handR: "hold", headTilt: 3 })), K(36, P("parado", { armR: [34, -12], handR: "hold", lean: -5 }), E.outQuart), K(44, P("parado"), E.inOut)] },
  digitar: { nome: "digitar", dur: 24, loop: true, chaves: [K(0, P("digitando")), K(4, P("digitando", { armL: [24, -88] })), K(8, P("digitando")), K(12, P("digitando", { armR: [24, -88] })), K(16, P("digitando")), K(20, P("digitando", { armL: [24, -86], armR: [23, -86] })), K(24, P("digitando"))] },
  usarCelular: { nome: "usarCelular", dur: 30, loop: true, chaves: [K(0, P("celular")), K(5, P("celular", { armL: [12, -104] })), K(10, P("celular")), K(20, P("celular", { armL: [12, -102] })), K(30, P("celular"))] },
  comemorar: { nome: "comemorar", dur: 40, chaves: [K(0, P("parado")), K(4, P("parado", { lift: 6, legL: [4, 0.3], legR: [4, 0.3], armL: [14, -40], armR: [14, -40], handL: "fist", handR: "fist" })), K(10, P("comemorando", { lift: -60 }), E.outCubic), K(18, P("comemorando", { lift: -40 }), E.inQuad), K(24, P("comemorando", { lift: 4, legL: [6, 0.3], legR: [6, 0.3] }), E.inQuad), K(32, P("comemorando", { lift: 0 }), E.outQuad), K(40, P("comemorando"))] },
  pular: { nome: "pular", dur: 36, chaves: [K(0, P("parado")), K(6, P("agachado", { armL: [40, 10], armR: [40, 10] }), E.inOut), K(12, P("pulando"), E.outCubic), K(20, P("pulando", { lift: -54 }), E.inQuad), K(26, P("agachado", { lift: 0, armL: [30, -20], armR: [30, -20] }), E.inQuad), K(36, P("parado"), E.outQuad)] },
} satisfies Record<string, Acao>;
export type NomeAcao = keyof typeof ACOES;

/** atraso (em quadros) por parte do corpo: ombro puxa, mão e cabeça chegam depois (overlap / follow-through) */
const ATRASO: Partial<Record<keyof Pose, number>> = { lean: 0, lift: 0, turn: 0, legL: 0, legR: 0, armL: 1, armR: 1, headTilt: 2, headPitch: 2, handL: 3, handR: 3 };
const amostra = (a: Acao, f: number): Pose => {
  const ks = a.chaves, q = a.loop ? ((f % a.dur) + a.dur) % a.dur : clamp(f, 0, a.dur);
  if (q <= ks[0].f) return ks[0].pose;
  for (let i = 1; i < ks.length; i++) if (q <= ks[i].f) return misturaPose(ks[i - 1].pose, ks[i].pose, (ks[i].e ?? E.smooth)(clamp((q - ks[i - 1].f) / Math.max(1, ks[i].f - ks[i - 1].f), 0, 1)));
  return ks[ks.length - 1].pose;
};
/** pose da ação no quadro f (contado do início da ação), com overlap por parte do corpo */
export const poseDaAcao = (acao: NomeAcao | Acao, f: number): Pose => {
  const a: Acao = typeof acao === "string" ? ACOES[acao] : acao;
  const base = amostra(a, f), out: Record<string, unknown> = { ...base };
  for (const k of Object.keys(ATRASO) as (keyof Pose)[]) { const d = ATRASO[k]!; if (d && base[k] !== undefined) out[k] = amostra(a, f - d)[k]; }
  return out as Pose;
};
export type Trecho = { f: number; acao?: NomeAcao | Acao; pose?: Pose | NomePose; blend?: number };
/** sequência de ações e poses na linha do tempo, emendadas com blend (3-4 q parecidas; 6 padrão; 12-18 postura grande) */
export const linhaAcoes = (trechos: Trecho[], f: number): Pose => {
  const ts = [...trechos].sort((a, b) => a.f - b.f);
  const em = (i: number, q: number): Pose => {
    const tr = ts[i];
    if (tr.acao) return poseDaAcao(tr.acao, q - tr.f);
    return typeof tr.pose === "string" ? pose(tr.pose) : { ...POSES.parado, ...(tr.pose ?? {}) } as Pose;
  };
  let i = -1; for (let j = 0; j < ts.length; j++) if (ts[j].f <= f) i = j;
  if (i < 0) return em(0, f);
  const b = ts[i].blend ?? 6;
  if (i === 0 || f - ts[i].f >= b) return em(i, f);
  return misturaPose(em(i - 1, f), em(i, f), E.smooth((f - ts[i].f) / b));
};

// ---- camada de vida (idle aditivo) --------------------------------------------------------------------------------------
/** piscada com semente: ~`porMin` por minuto (falante 20-26, ouvinte 15-20). 1 q fechando, 2 fechado, 2-3 abrindo. */
export const piscar = (f: number, seed = 1, porMin = 18) => {
  const media = (60 * FPS) / porMin, k = Math.floor(f / media);
  for (const j of [k - 1, k]) {
    const ini = j * media + hash(j * 13.7 + seed) * media * 0.8, d = f - ini;
    if (d >= 0 && d < 6) return d < 1 ? 0.5 : d < 3 ? 1 : d < 4 ? 0.6 : d < 5 ? 0.3 : 0.1;
  }
  return 0;
};
/** olhar que salta (sacada em 2 q) para pontos perto do centro a cada 15-60 q */
export const sacadas = (f: number, seed = 1, amp = 0.35): [number, number] => {
  const passo = 38, k = Math.floor(f / passo), pos = (j: number): [number, number] => [(hash(j * 3.1 + seed) - 0.5) * 2 * amp, (hash(j * 7.7 + seed) - 0.5) * amp];
  const ini = k * passo + hash(k * 5.3 + seed) * 20, a = pos(k - 1), b = pos(k), w = janela(f, ini, ini + 2, E.linear);
  return f < ini ? a : [lerp(a[0], b[0], w), lerp(a[1], b[1], w)];
};
export type Vida = { calma?: number; seed?: number; pisca?: number; olhos?: boolean };
/** camada de vida: respiração (≈105 q), troca de peso (5,3 s + 7,9 s, não parece loop), cabeça à deriva, piscadas e sacadas.
 *  Some com `somaPose(poseDaCena, vida(f))`. */
export const vida = (f: number, o: Vida = {}): Pose => {
  const s = o.seed ?? 1, k = o.calma ?? 1, t = f / FPS;
  const peso = Math.sin((t / 5.3) * Math.PI * 2 + s) * 0.6 + Math.sin((t / 7.9) * Math.PI * 2 + s * 2) * 0.4;
  const out: Pose = { breathe: (f / 105 + hash(s)) % 1, lean: peso * 1.4 * k, headTilt: Math.sin((t / 6.7) * Math.PI * 2 + s * 3) * 1.6 * k, blink: piscar(f, s, o.pisca ?? 18) };
  if (o.olhos !== false) out.look = sacadas(f, s, 0.3 * k);
  return out;
};

// ---- andar travado na distância ----------------------------------------------------------------------------------------
export type Passo = "passeio" | "normal" | "apressado" | "trote" | "correr" | "pontaPes";
/** comprimento do passo (m) e amplitude, do relatório (Williams: passo normal 15-16 q a 30 fps ≈ 1,4 m/s) */
export const PASSOS: Record<Passo, { passoM: number; perna: number; braco: number; joelho: number; bob: number; lean: number; cot: number }> = {
  passeio: { passoM: 0.55, perna: 13, braco: 12, joelho: 0.22, bob: 8, lean: 3, cot: -10 },
  normal: { passoM: 0.7, perna: 22, braco: 24, joelho: 0.3, bob: 14, lean: 3, cot: -16 },
  apressado: { passoM: 0.75, perna: 30, braco: 38, joelho: 0.38, bob: 24, lean: 7, cot: -30 },
  trote: { passoM: 0.85, perna: 34, braco: 46, joelho: 0.55, bob: 30, lean: 8, cot: -80 },
  correr: { passoM: 1.0, perna: 42, braco: 58, joelho: 0.65, bob: 38, lean: 12, cot: -90 },
  pontaPes: { passoM: 0.4, perna: 14, braco: 6, joelho: 0.45, bob: 4, lean: 9, cot: -84 },
};
/** pose de andar a partir da DISTÂNCIA percorrida (pé nunca escorrega): `dir` = 1 indo para a direita da tela, -1 esquerda,
 *  0 = de frente (vindo para a câmera). */
export const andar = (distM: number, modo: Passo = "normal", dir: -1 | 0 | 1 = 1): Pose => {
  const c = PASSOS[modo], ph = (distM / c.passoM) * Math.PI, s = Math.sin(ph), co = Math.cos(ph);
  const kL = Math.max(0, co) * c.joelho + 0.04, kR = Math.max(0, -co) * c.joelho + 0.04;
  const bob = -Math.abs(Math.sin(ph)) * c.bob * 0.5 + c.bob * 0.25;
  if (dir === 0) return { turn: 0, legL: [4 + 4 * Math.max(0, co), kL], legR: [4 + 4 * Math.max(0, -co), kR], armL: [6 + c.braco * 0.15 * Math.max(0, -s), -8 - c.braco * 0.2 * Math.max(0, -s)], armR: [6 + c.braco * 0.15 * Math.max(0, s), -8 - c.braco * 0.2 * Math.max(0, s)], lift: bob, lean: c.lean * 0.3 };
  const d = dir;
  return {
    turn: d * 0.92,
    // no rig, o MESMO valor nos dois lados dá balanço oposto na tela (o lado esquerdo é espelhado)
    legL: [d * c.perna * s, kL], legR: [d * c.perna * s, kR],
    armL: [-d * c.braco * s, d * c.cot * 0.3 + (modo === "correr" || modo === "trote" ? -d * 70 : 0)], armR: [-d * c.braco * s, -d * c.cot * 0.3 + (modo === "correr" || modo === "trote" ? d * 70 : 0)],
    // modo anat (braço em 3D): de lado o balanço é para a frente/para trás, braço oposto à perna
    fwdL: [c.braco * s, c.braco * s + c.cot * 0.3 + 8], fwdR: [-c.braco * s, -c.braco * s + c.cot * 0.3 + 8],
    lift: bob, lean: d * c.lean, headTilt: d * 1.5 * Math.sin(ph * 2),
  };
};
/** anda por um caminho [x, z] em m/s, acelerando e freando (0,4 s). Devolve posição, rumo (rad), distância e se parou. */
export const andarAte = (caminho: [number, number][], vel: number, f: number, f0 = 0, fps = FPS) => {
  const segs: number[] = []; let tot = 0;
  for (let i = 1; i < caminho.length; i++) { const l = Math.hypot(caminho[i][0] - caminho[i - 1][0], caminho[i][1] - caminho[i - 1][1]); segs.push(l); tot += l; }
  const ac = 0.4, tTot = tot / vel + ac; // trapézio de velocidade: rampas de 0,4 s nas pontas
  const t = clamp((f - f0) / fps, 0, tTot);
  const dist = t < ac ? (vel * t * t) / (2 * ac) : t > tTot - ac ? tot - (vel * (tTot - t) ** 2) / (2 * ac) : vel * (t - ac / 2);
  let r = clamp(dist, 0, tot), i = 0;
  while (i < segs.length - 1 && r > segs[i]) { r -= segs[i]; i++; }
  const a = caminho[i], b = caminho[Math.min(i + 1, caminho.length - 1)], u = segs[i] ? r / segs[i] : 0;
  return { x: lerp(a[0], b[0], u), z: lerp(a[1], b[1], u), rumo: Math.atan2(b[0] - a[0], b[1] - a[1]), dist, parado: t >= tTot, total: tot };
};

// ---- IK de 2 ossos (lei dos cossenos) --------------------------------------------------------------------------------------
/** ângulos para a mão (ou pé) alcançar o alvo. Ângulos no padrão do rig (0 = para baixo, positivo para a direita da tela).
 *  `dobra` = 1 ou -1 (lado do cotovelo). Alvo além de 98 % do alcance é puxado para dentro (sem "estalo"). */
export const ik2 = (ombro: [number, number], alvo: [number, number], L1: number, L2: number, dobra: 1 | -1 = 1) => {
  const dx = alvo[0] - ombro[0], dy = alvo[1] - ombro[1], dist = Math.hypot(dx, dy) || 1e-6;
  const d = clamp(dist, Math.abs(L1 - L2) + 1e-4, 0.98 * (L1 + L2));
  const base = Math.atan2(dx, dy); // 0 = para baixo
  const a1 = Math.acos(clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1));
  const a2 = Math.acos(clamp((L1 * L1 + L2 * L2 - d * d) / (2 * L1 * L2), -1, 1));
  const ombroAng = base + dobra * a1, cotovelo = -dobra * (Math.PI - a2);
  return { ombro: ombroAng, cotovelo, alcancou: dist <= 0.98 * (L1 + L2) };
};
/** IK direto para o braço do paperHuman: devolve [ombro, cotovelo] em graus no formato do PaperPose (lado s = -1 esq, 1 dir da tela).
 *  Coordenadas na tela do boneco (600 x 1000). Braço: 150 + 136. */
export const ikBraco = (s: -1 | 1, ombro: [number, number], alvo: [number, number], dobra: 1 | -1 = -1, L1 = 150, L2 = 136): [number, number] => {
  const r = ik2(ombro, alvo, L1, L2, (dobra * s) as 1 | -1);
  const deg = (x: number) => (x * 180) / Math.PI;
  return [deg(r.ombro) * s, deg(r.cotovelo) * s];
};

// ---- olhar em escada: olhos -> cabeça -> tronco ---------------------------------------------------------------------------
/** olhar para um alvo que muda (chaves [quadro, x, y] em -1..1). Os olhos saltam em 2 q; a cabeça vem depois com mola
 *  (f 3, z 0,8) e só leva uma parte do giro; o tronco leva menos ainda. */
export const olharEscada = (chaves: [number, number, number][], f: number) => {
  const olhoX = curva(chaves.flatMap(([q, x], i) => (i ? [[q, chaves[i - 1][1]], [q + 2, x, E.linear]] : [[q, x]])) as [number, number, Ease?][], f);
  const olhoY = curva(chaves.flatMap(([q, , y], i) => (i ? [[q, chaves[i - 1][2]], [q + 2, y, E.linear]] : [[q, y]])) as [number, number, Ease?][], f);
  const cab = mola(chaves.map(([q, x]) => [q + 1, x] as [number, number]), f, { f: 3, z: 0.8, r: 0 });
  const tronco = mola(chaves.map(([q, x]) => [q + 4, x] as [number, number]), f, { f: 1.6, z: 1, r: 0 });
  return { look: [clamp(olhoX - cab * 0.5, -1, 1), olhoY] as [number, number], turn: cab * 0.35 + tronco * 0.15, headTilt: olhoY * -4 };
};
