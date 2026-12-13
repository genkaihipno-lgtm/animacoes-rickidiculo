// DEMONSTRAÇÃO DA MOLA (teste das receitas de curiosidade, sem narração): o Davi solta uma mola comprida do alto de uma
// escada e a ponta de baixo fica PARADA NO AR até a "notícia" da soltura chegar nela. O Ivou está bem embaixo.
// Física: modelo do colapso (Calkin 1993; Cross e Wheatland 2012, arXiv 1208.4629). Nas molas medidas a ponta espera ~0,27 s;
// aqui, com 1,12 m de esticamento, dá 0,276 s. Tudo é função do quadro; a mesma física serve à mola e às argolas da lupa.
//   0-70 gancho · 70-190 aposta · 190-232 tensão · 232-292 tempo real (rápido demais) · 292-312 volta · 312-440 câmera lenta
//   440-620 a notícia descendo · 620-692 chegou! · 692-780 pergunta nova (a mesma imagem do começo, com uma bolinha)
import * as THREE from "three";
import { Pen } from "../videos/pisa/toon";
import { PAPER_K, PaperLook, PaperPose, paperHuman } from "../videos/microondas/paper";
import { IVOU } from "../videos/ivou5/cast";
import { DAVI_CIBER } from "../videos/davi9/cast";
import { E, Pose, linhaAcoes, pose, somaPose, vida } from "../bonecos/movimento";
import { ChaveRosto, linhaRosto } from "../bonecos/rosto";
import { clamp, lerp } from "../bonecos/papel";
import type { Cam3 } from "../bonecos/lutaScifiCena";

export const MOLA_FRAMES = 780, W = 1080, H = 1920;
export const T = { aposta: 70, tensao: 190, solta: 232, volta: 292, lento: 312, noticia: 440, chegou: 620, nova: 692 };
type G = CanvasRenderingContext2D;
type V = [number, number, number];
/** o meio da cena no campinho do mundo do Ivou (metros) */
export const BASE: V = [143.6, 0.05, -13.6]; // longe da grade da frente (z -4,2): a câmera nunca sai do campinho

// ---- FÍSICA ---------------------------------------------------------------------------------------------------------------
const GR = 9.8, L = 1.12, L0 = 0.1, RAIO = 0.058, VOLTAS = 38;
export const TOPO = 3.0, PONTA = TOPO - L - L0, TC = Math.sqrt((2 * L) / (3 * GR));
/** mola pendurada: altura de cada pedaço u (0 = topo, 1 = ponta de baixo); as voltas de cima esticam mais (seguram mais peso) */
const pendurada = (u: number) => TOPO - L * (2 * u - u * u) - L0 * u;
/** até que pedaço a notícia já chegou, t segundos depois de soltar (0..1) */
export const noticia = (t: number) => {
  if (t <= 0) return 0; if (t >= TC) return 1;
  let a = 0, b = 1; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (2 * L * (m * m / 2 - m ** 3 / 3) < (GR * t * t) / 2) a = m; else b = m; }
  return (a + b) / 2;
};
/** altura do pedaço u, t segundos depois de soltar (sem bater em nada) */
export const alturaMola = (u: number, t: number) => {
  if (t <= 0) return pendurada(u);
  if (t < TC) { const n = noticia(t); return u >= n ? pendurada(u) : pendurada(n) + L0 * (n - u); }
  const d = t - TC; return PONTA - GR * TC * d - (GR * d * d) / 2 + L0 * (1 - u);
};

// ---- TEMPO: quadro do vídeo -> quadro da ação -------------------------------------------------------------------------------
const R = T.solta, FIM = R + TC * 30;
export const acaoEm = (f: number) => {
  if (f < T.volta) return f;
  if (f < T.lento) return lerp(T.volta, R - 1.2, E.inOut((f - T.volta) / (T.lento - T.volta)));
  if (f < T.noticia - 14) return lerp(R - 1.2, FIM - 1, (f - T.lento) / (T.noticia - 14 - T.lento));
  if (f < T.noticia) return lerp(FIM - 1, R, E.inOut((f - T.noticia + 14) / 14));
  if (f < T.chegou) return lerp(R, FIM, clamp((f - T.noticia - 24) / (T.chegou - T.noticia - 24), 0, 1));
  const d = f - T.chegou; return FIM + (d < 16 ? d * d / 32 : 8 + d - 16); // acelera até o tempo normal
};
/** segundos depois da soltura */
export const segundos = (f: number) => (acaoEm(f) - R) / 30;
/** quantas vezes mais lento é o replay (conferido pela conta, para o selo não mentir) */
export const LENTIDAO = Math.round((T.noticia - 14 - T.lento) / (FIM - 1 - (R - 1.2)));
const BATE = FIM + 1; // a mola encosta na cabeça do Ivou

// ---- CÂMERA ---------------------------------------------------------------------------------------------------------------
type C = { x: number; y: number; alt: number; az: number; el: number };
const CH: [number, C][] = [
  [0, { x: -0.2, y: 1.72, alt: 1.75, az: -10, el: 3 }], [20, { x: -0.2, y: 1.76, alt: 1.65, az: -8, el: 3 }], [52, { x: 0.24, y: 2.9, alt: 1.9, az: 8, el: 2 }], [64, { x: 0.26, y: 2.88, alt: 2.0, az: 9, el: 2 }],
  [88, { x: 0.3, y: 2.62, alt: 5.5, az: 6, el: 5 }], [188, { x: 0.28, y: 2.6, alt: 5.2, az: -5, el: 5 }], [228, { x: 0.14, y: 2.4, alt: 3.7, az: -9, el: 5 }], [240, { x: 0.14, y: 2.38, alt: 3.7, az: -9, el: 5 }],
  [262, { x: 0.2, y: 2.3, alt: 4.1, az: -5, el: 5 }], [290, { x: 0.2, y: 2.3, alt: 4.0, az: -3, el: 5 }], [312, { x: 0.12, y: 2.42, alt: 3.5, az: -14, el: 6 }], [352, { x: 0.1, y: 2.32, alt: 3.1, az: -8, el: 6 }], [392, { x: -0.16, y: 2.02, alt: 2.0, az: 4, el: 7 }], [426, { x: -0.18, y: 2.02, alt: 1.9, az: 14, el: 7 }],
  [456, { x: 0.12, y: 2.42, alt: 3.9, az: 6, el: 5 }], [600, { x: 0.12, y: 2.38, alt: 3.7, az: -8, el: 5 }], [620, { x: 0.08, y: 2.2, alt: 3.3, az: -8, el: 5 }], [646, { x: 0.2, y: 2.22, alt: 3.9, az: -4, el: 5 }], [691, { x: 0.22, y: 2.26, alt: 4.0, az: 0, el: 5 }],
  [692, { x: 0.02, y: 2.55, alt: 5.0, az: 8, el: 5 }], [714, { x: 0.02, y: 2.55, alt: 4.9, az: 7, el: 5 }], [752, { x: -0.2, y: 1.72, alt: 1.8, az: -9, el: 3 }], [780, { x: -0.2, y: 1.72, alt: 1.75, az: -10, el: 3 }],
];
const FOV = 36;
export const camMola = (f: number): Cam3 => {
  let i = 0; while (i < CH.length - 2 && f >= CH[i + 1][0]) i++;
  const [a, A] = CH[i], [b, B] = CH[i + 1], u = b - a <= 1 ? 0 : E.inOut(clamp((f - a) / (b - a), 0, 1)), v = (k: keyof C) => lerp(A[k], B[k], u);
  const az = (v("az") * Math.PI) / 180, el = (v("el") * Math.PI) / 180, d = v("alt") / 2 / Math.tan((FOV * Math.PI) / 360);
  const bate = [BATE, T.chegou + 6].reduce((s, q) => s + (f >= q && f < q + 14 ? 0.028 * Math.exp(-(f - q) / 3.5) : 0), 0), tx = Math.sin(f * 2.9) * bate, ty = Math.cos(f * 3.7) * bate;
  const L3: V = [BASE[0] + v("x") + tx, BASE[1] + v("y") + ty, BASE[2]];
  return { pos: [L3[0] + Math.sin(az) * Math.cos(el) * d, Math.max(0.25, L3[1] + Math.sin(el) * d), L3[2] + Math.cos(az) * Math.cos(el) * d], look: L3, fov: FOV };
};
const tela = (f: number) => { const c = camMola(f), cam = new THREE.PerspectiveCamera(c.fov, W / H, 0.03, 800); cam.position.set(...c.pos); cam.lookAt(...c.look); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); return cam; };
const P = new THREE.Vector3();
export const px = (cam: THREE.Camera, x: number, y: number, z = 0): [number, number] => { P.set(BASE[0] + x, BASE[1] + y, BASE[2] + z).project(cam); return [((P.x + 1) / 2) * W, ((1 - P.y) / 2) * H]; };
/** ponto da cena (metros, em volta da mola) -> pixel, para prender os rótulos */
export const naTelaMola = (f: number, x: number, y: number) => px(tela(f), x, y);

// ---- BONECOS --------------------------------------------------------------------------------------------------------------
/** metros por unidade de papel: o Davi desenhado tem ~728 unidades e 1,74 m. As juntas vêm ANTES da redução PAPER_K do boneco */
const S0 = 1.74 / 728;
type Info = { mao: [[number, number], [number, number]]; cabeca: [number, number] };
/** desenha o boneco em pé em (x, y) metros e devolve mãos e cabeça no mundo (metros) e na tela */
export const boneco = (g: G, cam: THREE.Camera, look: PaperLook, ps: PaperPose, x: number, y: number, sy = 1, tam = 1) => {
  const S = S0 * tam;
  const o = px(cam, x, y), ex = px(cam, x + 0.5, y), ey = px(cam, x, y + 1), J: { v?: Parameters<NonNullable<PaperPose["juntas"]>>[0] } = {};
  const a = [(ex[0] - o[0]) * 2 * S, (ex[1] - o[1]) * 2 * S], b = [-(ey[0] - o[0]) * S * sy, -(ey[1] - o[1]) * S * sy], sx = 1 + (1 - sy) * 0.6;
  g.save(); g.transform(a[0] * sx, a[1] * sx, b[0], b[1], o[0], o[1]); g.translate(-300, -975);
  paperHuman(new Pen(g), look, { ...ps, juntas: (j) => { J.v = j; } }); g.restore();
  const red = (p: readonly number[]) => [300 + (p[0] - 300) * PAPER_K, 975 + (p[1] - 975) * PAPER_K], j = J.v!, mao = ([0, 1] as const).map((i) => { const w = red(j.punho[i]), c = red(j.cotovelo[i]), d = Math.hypot(w[0] - c[0], w[1] - c[1]) || 1; return [w[0] + ((w[0] - c[0]) / d) * 34, w[1] + ((w[1] - c[1]) / d) * 34]; });
  const mundo = (p: number[]): [number, number] => [x + (p[0] - 300) * S * sx, y + (975 - p[1]) * S * sy], tl = (p: number[]): [number, number] => [o[0] + a[0] * sx * (p[0] - 300) + b[0] * (p[1] - 975), o[1] + a[1] * sx * (p[0] - 300) + b[1] * (p[1] - 975)];
  return { mundo: { mao: mao.map(mundo), cabeca: mundo(red(j.cabeca)) } as Info, tela: { mao: mao.map(tl), cabeca: tl(red(j.cabeca)) } as Info };
};
const braco = (a: number, b: number, extra: Pose = {}): Pose => pose("parado", { turn: -0.8, fwdL: [a, b], fwdR: [8, 26], handL: "fist", handR: "relaxed", ...extra });
const SEGURA = braco(126, 134);
const davi = (f: number): PaperPose => {
  const q = acaoEm(f), nova = f >= T.nova;
  const corpo = nova ? SEGURA : linhaAcoes([
    { f: 0, pose: SEGURA }, { f: R - 22, pose: braco(126, 134, { lean: -3, headTilt: 4 }), blend: 14 }, { f: R - 1, pose: braco(130, 134, { handL: "open", lean: 2 }), blend: 2 },
    { f: R + 8, pose: braco(104, 110, { handL: "open", lean: 7, headTilt: -6 }), blend: 8 }, { f: R + 24, pose: pose("rindoBarriga", { turn: -0.45 }), blend: 10 },
  ], q);
  const rostos: ChaveRosto[] = nova ? [{ f: T.nova, rosto: "convencido" }] : [{ f: 0, rosto: "curioso" }, { f: T.aposta + 20, rosto: "convencido" }, { f: T.tensao, rosto: "sorrateiro" }, { f: R + 3, rosto: "surpresaFeliz" }, { f: R + 22, rosto: "rindo" }];
  const ri = nova ? 0 : E.smooth(clamp((q - R - 26) / 8, 0, 1));
  return { ...somaPose(corpo, { ...vida(q, { seed: 5, calma: 0.8 }), lift: -6 * ri * Math.abs(Math.sin(q * 0.55)) }), face: linhaRosto(rostos, nova ? f : q), fase: q / 30 } as PaperPose;
};
const ivou = (f: number): PaperPose => {
  const q = acaoEm(f), olhaCima = { headPitch: 16, headTilt: -4 };
  if (f >= T.nova) {
    const c = linhaAcoes([{ f: T.nova, pose: pose("maosNaCintura", { turn: 0.5, ...olhaCima }) }, { f: T.nova + 34, pose: pose("pensando", { turn: 0.45, ...olhaCima }), blend: 12 }], f);
    return { ...somaPose(c, vida(f, { seed: 9 })), face: linhaRosto([{ f: T.nova, rosto: "desconfiado" }, { f: T.nova + 36, rosto: "pensando" }], f), fase: f / 30 } as PaperPose;
  }
  const corpo = linhaAcoes([
    { f: 0, pose: pose("pensando", { turn: 0.45, ...olhaCima }) }, { f: T.aposta + 4, pose: pose("parado", { turn: 0.4, armL: [152, 4], handL: "point", ...olhaCima }), blend: 10 }, { f: T.aposta + 50, pose: pose("maosNaCabeca", { turn: 0.3, headPitch: 10, legL: [10, 0.28], legR: [10, 0.28] }), blend: 9 },
    { f: T.tensao + 8, pose: pose("esforco", { turn: 0.3, headPitch: -6, armL: [24, -30], armR: [24, -30], legL: [9, 0.2], legR: [9, 0.2] }), blend: 10 },
    { f: BATE, pose: pose("susto", { turn: 0.2, lift: 0, legL: [14, 0.5], legR: [14, 0.5], headPitch: -12 }), blend: 2 }, { f: BATE + 12, pose: pose("cansado", { turn: 0.15, armL: [14, 6], armR: [14, 6] }), blend: 10 }, { f: BATE + 34, pose: pose("bracosCruzados", { turn: 0.2 }), blend: 12 },
  ], q);
  const rosto = linhaRosto([{ f: 0, rosto: "curioso" }, { f: T.aposta + 8, rosto: "preocupado" }, { f: T.aposta + 52, rosto: "medo" }, { f: T.tensao + 8, rosto: "esforco" }, { f: BATE, rosto: "surpresaAssustada", dur: 2 }, { f: BATE + 10, rosto: "tonto" }, { f: BATE + 36, rosto: "emburrado" }], q);
  const treme = q > T.aposta + 56 && q < R ? Math.sin(q * 2.1) * 1.1 : 0, zonzo = q > BATE + 8 ? 7 * Math.sin((q - BATE) * 0.3) * Math.exp(-(q - BATE) / 26) : 0;
  return { ...somaPose(corpo, { ...vida(q, { seed: 9 }), lean: treme + zonzo }), face: rosto, fase: q / 30 } as PaperPose;
};
const squash = (q: number) => (q > BATE && q < BATE + 16 ? 1 - 0.1 * Math.exp(-(q - BATE) / 4) * Math.cos((q - BATE) * 0.9) : 1);

// ---- MOLA -----------------------------------------------------------------------------------------------------------------
const ARCO = ["#ff5a4f", "#ff9f3c", "#ffd93b", "#57d06b", "#3db4ff", "#9b6bff"], SABE = "#ff4b3e", NAO = "#3ca8ff";
const mistura = (a: string, b: string, k: number) => { const n = (s: string, i: number) => parseInt(s.slice(1 + i * 2, 3 + i * 2), 16); return `rgb(${[0, 1, 2].map((i) => Math.round(lerp(n(a, i), n(b, i), k))).join()})`; };
const escuro = (rgb: string, k: number) => rgb.replace(/\d+/g, (v) => String(Math.round(+v * k)));
type Forma = { c: (u: number) => [number, number]; desl: (u: number) => [number, number]; cor: (u: number) => string; gira?: number; inclina?: number };
const mola = (g: G, cam: THREE.Camera, F: Forma) => {
  const n = 14, total = VOLTAS * n, esc = px(cam, 1, 2)[0] - px(cam, 0, 2)[0], esp = Math.max(2.4, esc * 0.0115);
  const pt = (i: number): [number, number, number] => { const u = i / total, th = (i / n) * 2 * Math.PI + (F.gira ?? 0), [cx, cy] = F.c(u), [dx, dy] = F.desl(u), s = Math.sin(th), co = Math.cos(th), q = px(cam, cx + RAIO * co, cy + RAIO * co * (F.inclina ?? 0), RAIO * s); return [q[0] + dx, q[1] + dy, s]; };
  const pts = Array.from({ length: total + 1 }, (_, i) => pt(i));
  g.save(); g.lineCap = "round"; g.lineJoin = "round";
  for (const frente of [false, true]) for (const capa of [0, 1]) for (let i = 0; i < total; i++) {
    const meio = (pts[i][2] + pts[i + 1][2]) / 2; if (meio >= 0 !== frente) continue;
    const c = F.cor(i / total); g.strokeStyle = capa ? (frente ? c : escuro(c, 0.62)) : "rgba(38,18,40,0.55)"; g.lineWidth = capa ? esp : esp * 1.6;
    g.beginPath(); g.moveTo(pts[i][0], pts[i][1]); g.lineTo(pts[i + 1][0], pts[i + 1][1]); g.stroke();
  }
  g.restore();
};

// ---- CENÁRIO DA CENA: escada de abrir e sombras ------------------------------------------------------------------------------
const tabua = (g: G, cam: THREE.Camera, a: V, b: V, larg: number, cor: string) => {
  const p = px(cam, ...a), q = px(cam, ...b), esc = px(cam, 1, 1)[0] - px(cam, 0, 1)[0];
  g.lineCap = "round"; g.strokeStyle = "rgba(30,16,20,0.35)"; g.lineWidth = larg * esc + 5; g.beginPath(); g.moveTo(p[0] + 2, p[1] + 4); g.lineTo(q[0] + 2, q[1] + 4); g.stroke();
  g.strokeStyle = cor; g.lineWidth = larg * esc; g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.stroke();
  g.strokeStyle = "rgba(255,240,210,0.35)"; g.lineWidth = larg * esc * 0.22; g.beginPath(); g.moveTo(p[0] - larg * esc * 0.2, p[1]); g.lineTo(q[0] - larg * esc * 0.2, q[1]); g.stroke();
};
const escada = (g: G, cam: THREE.Camera, x: number, h: number) => {
  const lado = (s: number, y: number) => x + s * lerp(0.46, 0.17, y / h);
  for (const z of [-0.24, 0.24]) {
    if (z > 0) for (let i = 1; i <= 4; i++) { const y = (h * i) / 5; for (const s of [-1, 1]) { const A = px(cam, lado(s, y) - 0.06, y, -0.24), B = px(cam, lado(s, y) + 0.06, y, -0.24), Cc = px(cam, lado(s, y) + 0.06, y, 0.24), D = px(cam, lado(s, y) - 0.06, y, 0.24); g.fillStyle = "#b9793f"; g.strokeStyle = "#7d4a24"; g.lineWidth = 3; g.beginPath(); g.moveTo(...A); g.lineTo(...B); g.lineTo(...Cc); g.lineTo(...D); g.closePath(); g.fill(); g.stroke(); tabua(g, cam, [lado(s, y) - 0.06, y, 0.24], [lado(s, y) + 0.06, y, 0.24], 0.035, "#c98a4b"); } }
    for (const s of [-1, 1]) tabua(g, cam, [lado(s, 0), 0, z], [lado(s, h), h, z], 0.05, z > 0 ? "#d99a58" : "#a96d38");
    if (z > 0) tabua(g, cam, [lado(-1, h * 0.42), h * 0.42, z], [lado(1, h * 0.42), h * 0.42, z], 0.022, "#8e99a8");
  }
  const A = px(cam, x - 0.26, h, -0.26), B = px(cam, x + 0.26, h, -0.26), Cc = px(cam, x + 0.26, h, 0.26), D = px(cam, x - 0.26, h, 0.26);
  g.fillStyle = "#c98a4b"; g.beginPath(); g.moveTo(...A); g.lineTo(...B); g.lineTo(...Cc); g.lineTo(...D); g.closePath(); g.fill();
  tabua(g, cam, [x - 0.26, h - 0.02, 0.26], [x + 0.26, h - 0.02, 0.26], 0.06, "#e0a565");
};
const sombra = (g: G, cam: THREE.Camera, x: number, r: number, al = 0.28) => {
  const o = px(cam, x, 0), a = px(cam, x + r, 0), b = px(cam, x, 0, r * 0.55); g.save(); g.fillStyle = `rgba(50,24,30,${al})`; g.beginPath(); g.ellipse(o[0], o[1], Math.abs(a[0] - o[0]), Math.max(3, Math.abs(b[1] - o[1])), 0, 0, 7); g.fill(); g.restore();
};

let lugarDavi: [number, number] | null = null;
/** põe o Davi onde a mão dele cai exatamente no topo da mola */
const acharDavi = (cam: THREE.Camera): [number, number] => {
  if (lugarDavi) return lugarDavi;
  const c = document.createElement("canvas"); c.width = c.height = 8;
  const m = boneco(c.getContext("2d")!, cam, DAVI_CIBER, { ...SEGURA, face: "curioso" } as PaperPose, 0, 0).mundo.mao[0];
  return (lugarDavi = [-m[0], TOPO - m[1]]);
};
/** o alto da cabeça do Ivou (fim do cabelo), em metros acima do centro da cabeça */
const CABELO = 0.16;

export const desenharMola = (g: G, f: number) => {
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  const cam = tela(f), q = acaoEm(f), t = segundos(f), nova = f >= T.nova, [dx, dh] = acharDavi(cam), ivX = nova ? -0.34 : -0.03;
  sombra(g, cam, dx, 0.62, 0.2); sombra(g, cam, ivX, 0.3);
  escada(g, cam, dx, dh);
  const I = boneco(g, cam, IVOU, ivou(f), ivX, 0, nova ? 1 : squash(q), 0.94);
  const alvo = I.mundo.cabeca[1] + CABELO, D0 = davi(f);
  const pinta = () => {
    const cores = f >= T.noticia && f < T.chegou + 30 ? E.smooth(clamp((f - T.noticia) / 14, 0, 1)) * (1 - E.smooth(clamp((f - T.chegou - 14) / 16, 0, 1))) : 0, n = noticia(t);
    const cor = (u: number) => { const k = u * (ARCO.length - 1), i = Math.min(ARCO.length - 2, Math.floor(k)), base = mistura(ARCO[i], ARCO[i + 1], k - i); if (!cores) return base; const hex = u <= n && t > 0 ? SABE : NAO; return mistura("#" + base.match(/\d+/g)!.map((v) => (+v).toString(16).padStart(2, "0")).join(""), hex, cores); };
    const caiu = !nova && q >= BATE;
    if (caiu) { // vira chapéu do Ivou: quica, amassa e balança
      const d = q - BATE, pulo = 0.16 * Math.abs(Math.sin(d * 0.36)) * Math.exp(-d / 9), bal = 0.5 * Math.sin(d * 0.42) * Math.exp(-d / 16), alt = L0 * (1 + 0.5 * Math.sin(d * 0.8) * Math.exp(-d / 12));
      mola(g, cam, { c: (u) => [I.mundo.cabeca[0] + 0.02 + (1 - u) * bal * 0.1, alvo - 0.045 + pulo + alt * (1 - u)], desl: () => [0, 0], cor, inclina: -0.12 + bal * 0.4 });
      return;
    }
    const preso = nova || q < R, vento = preso ? 0.012 * Math.sin(q * 0.11) : 0;
    const ext = nova ? 0.11 : 0;
    const bx = (u: number) => vento * u * u;
    const mao = M.mundo.mao[0], dm = px(cam, 0, TOPO), corr: [number, number] = preso ? [M.tela.mao[0][0] - dm[0], M.tela.mao[0][1] - dm[1]] : [0, 0]; void mao;
    mola(g, cam, { c: (u) => [bx(u), Math.max(preso ? -9 : alvo - 0.045 + L0 * (1 - u), alturaMola(u, nova ? -1 : t) - ext * u)], desl: (u) => [corr[0] * (1 - u) ** 2, corr[1] * (1 - u) ** 2], cor });
    if (nova) { // a bolinha amarrada
      const a = px(cam, bx(1), PONTA - ext), b = px(cam, bx(1), PONTA - ext - 0.085), r = Math.abs(px(cam, 0.042, PONTA)[0] - px(cam, 0, PONTA)[0]);
      g.strokeStyle = "#5a3a2a"; g.lineWidth = r * 0.14; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.stroke();
      const gr = g.createRadialGradient(b[0] - r * 0.35, b[1] - r * 0.4, r * 0.1, b[0], b[1], r); gr.addColorStop(0, "#f4ff9a"); gr.addColorStop(0.6, "#c9e23a"); gr.addColorStop(1, "#8da51e");
      g.fillStyle = gr; g.beginPath(); g.arc(b[0], b[1], r, 0, 7); g.fill(); g.strokeStyle = "rgba(38,18,40,0.6)"; g.lineWidth = r * 0.1; g.stroke();
      g.strokeStyle = "#f8ffe0"; g.lineWidth = r * 0.13; g.beginPath(); g.arc(b[0] - r * 1.05, b[1], r * 0.85, -0.75, 0.75); g.stroke(); g.beginPath(); g.arc(b[0] + r * 1.05, b[1], r * 0.85, Math.PI - 0.75, Math.PI + 0.75); g.stroke();
    }
  };
  // a mola passa por dentro da mão fechada: primeiro mede a mão, pinta a mola e depois o Davi por cima
  const rasc = document.createElement("canvas"); rasc.width = rasc.height = 8;
  const M = boneco(rasc.getContext("2d")!, cam, DAVI_CIBER, D0, dx, dh);
  pinta();
  boneco(g, cam, DAVI_CIBER, D0, dx, dh);
  // estrelinhas da pancada
  if (!nova && q >= BATE && q < BATE + 10) {
    const u = (q - BATE) / 10, c = px(cam, I.mundo.cabeca[0], alvo); g.save(); g.globalAlpha = 1 - u; g.strokeStyle = "#fff3b0"; g.lineCap = "round"; g.lineWidth = 12 * (1 - u) + 2;
    for (let i = 0; i < 9; i++) { const a = -Math.PI + (i / 8) * Math.PI, r0 = 70 + 90 * u, r1 = 100 + 170 * u; g.beginPath(); g.moveTo(c[0] + Math.cos(a) * r0, c[1] + Math.sin(a) * r0); g.lineTo(c[0] + Math.cos(a) * r1, c[1] + Math.sin(a) * r1); g.stroke(); } g.restore();
  }
};
