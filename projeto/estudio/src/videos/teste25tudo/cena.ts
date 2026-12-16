// TESTE "TUDO EM 2.5D" (15/12/2026): a mesma cena de 15 s na lan house do Ivou, feita de dois jeitos, com a mesma câmera e os mesmos tempos.
//   0-5 s     o Ivou entra pela porta e anda até a bancada (passos travados no chão)
//   5-7 s     olha o celular na bancada, se inclina, pega e levanta para olhar
//   7-12 s    vira para a Nara e mostra a tela; ela chega perto, leva a mão à boca e ri. A câmera dá meia volta nos dois
//   12-13,7 s vira para a bancada e põe o celular de volta
//   13,7-15 s vira para a câmera e faz "psiu"
// modo "25": os dois em 2.5D, desenhados por cima do mundo.  modo "2d": os dois como cartão de papel dentro do mundo (como nas partes 1 a 6).
import * as THREE from "three";
import { METRO } from "../../bonecos/acoesPlus";
import { alcanca25, mistura25, passos25, reta25, virar25 } from "../../bonecos/andar25";
import { coordenar } from "../../bonecos/coordenacao";
import { Pose, andar, pose } from "../../bonecos/movimento";
import { pegarColocar } from "../../bonecos/pegar";
import { Extra25, POSE0, Pose25, Tela, Trecho, animar25, boneco25, esqueleto, naTela, sombra25, usarCamadaPelaMao, usarIKMacio } from "../../bonecos/papel25";
usarIKMacio(); // vídeo novo: joelho e cotovelo nunca travam retos
usarCamadaPelaMao(); // vídeo novo: mão atrás do corpo fica atrás do tronco
import type { Rosto } from "../../bonecos/rosto";
import type { Estado } from "../../mundos/ivou/mundo";
import { IVOU_P, NARA } from "../ivou5/cast";
import type { CastItem } from "../ivou5/scene";
import { IV, NA } from "../ivou6/elenco";
import { Cam, G, V3, camada, cartao, clamp, comRosto, face, lerp, semSuor, sm, trilho, u01, v3 } from "../ivou6/nucleo";

export const DUR = 15, FPS = 60, QUADROS = DUR * FPS;
const q = (t: number) => t * 30;
const fala = (n: Parameters<typeof face>[0], T: number, on = true): Rosto => { const r = face(n); return on ? { ...r, mouthShape: "D", mouthOpen: 0.25 + 0.5 * Math.abs(Math.sin(T * 13) * Math.sin(T * 5.3 + 1)) } as Rosto : r; };
export const EST: Estado = { horario: "dia", portaLan: 1, parte: 6 } as Estado;

// ---- onde cada coisa está (mundo do Ivou: lan x 105,32..108,88, z -13..-4,1; bancada x 105,6..107, z -10,8..-10,15, altura 0,78) ----
const BANC = 0.785, PORTA: V3 = [106.5, 0, -4.6], PARA: V3 = [106.5, 0, -9.8], NARA_P: V3 = [107.45, 0, -9.55];
export const CEL1: V3 = [106.5, BANC, -10.3], CEL2: V3 = [106.28, BANC, -10.32];
const R = reta25(PORTA, PARA), ANDA = passos25(0, R.D);
/** metros andados no segundo T: arranca, anda a 1,25 m/s e freia */
const V = 1.25, T0 = 0.3, ACEL = 0.45, FREIA = 0.55, TFIM = T0 + ACEL / 2 + (ANDA.fim - (V * (ACEL + FREIA)) / 2) / V + ACEL / 2 + FREIA;
const andou = (T: number) => { const t = T - T0, tc = TFIM - T0 - ACEL - FREIA; if (t <= 0) return 0; if (t < ACEL) return (V * t * t) / (2 * ACEL); const s1 = (V * ACEL) / 2; if (t < ACEL + tc) return s1 + V * (t - ACEL); const d = Math.min(FREIA, t - ACEL - tc); return Math.min(ANDA.fim, s1 + V * tc + V * d - (V * d * d) / (2 * FREIA)); };
export const CHEGA = TFIM;
/** para onde o Ivou está virado (graus; 180 = para a bancada, 90 = para a Nara, 360 = para a câmera) */
const VIRA: [number, number, number, number][] = [[7.0, 7.6, 180, 90], [12.0, 12.5, 90, 180], [13.7, 14.35, 180, 360]];
const giroIvou = (T: number) => { let g = 180; for (const [a, b, de, para] of VIRA) { if (T >= b) g = para; else if (T >= a) return virar25(de, para, u01(a, b, T)); } return { giro: g, peL: g, peR: g }; };

// ---- os braços: calculados uma vez, com o corpo na pose de cada momento ----
const vira = (g: number): Partial<Pose25> => ({ giro: g, peL: g, peR: g });
const INCLINA: Partial<Pose25> = { ...vira(180), frente: 30, y: -46, cabFrente: 26, torcao: -6 }, OLHA: Partial<Pose25> = { ...vira(180), frente: 6, cabFrente: 20 };
const MOSTRA: Partial<Pose25> = { ...vira(90), frente: 8, cabFrente: 6 }, PSIU: Partial<Pose25> = { ...vira(360), cabFrente: 4, cabLado: 6 };
const braco = (base: Partial<Pose25>, alvo: V3, lado: "l" | "r" = "r", quem = IV, onde = PARA) => alcanca25({ ...POSE0, ...base }, onde, quem.anat, lado, v3(alvo));
const em = (o: V3, d: V3): V3 => [o[0] + d[0], o[1] + d[1], o[2] + d[2]];
const PEGA = braco({ ...INCLINA, rPalma: 1 }, em(CEL1, [-0.054, 0.029, 0.056])), LEVANTA = braco(OLHA, em(PARA, [0.05, 1.12, -0.3])), ESTICA = braco(MOSTRA, em(PARA, [0.44, 1.18, 0.02])), PEITO = braco(MOSTRA, em(PARA, [0.24, 1.08, -0.06]));
// alvos medidos na ficha: a PEGADA desenhada (não o osso da mão) cai em cima do celular na mesa
const POE = braco({ ...INCLINA, rPalma: 1 }, em(CEL2, [-0.030, 0.035, 0.068]));
const bocaDe = (base: Partial<Pose25>, quem = IV, onde = PARA) => { const C = esqueleto({ ...POSE0, ...base }, onde, quem.anat); return C.cabeca.o.clone().addScaledVector(C.cabeca.Z, 0.11).addScaledVector(C.cabeca.Y, -0.07).toArray() as V3; };
const DEDO = braco(PSIU, bocaDe(PSIU));
const NARA_BASE: Partial<Pose25> = { ...vira(-90) }, NARA_PERTO: Partial<Pose25> = { ...vira(-90), frente: 14, cabFrente: 14, x: -18 };
const NARA_MAO = braco(NARA_PERTO, bocaDe(NARA_PERTO, NA, NARA_P), "l", NA, NARA_P);

const IVOU_T: Trecho[] = [
  [q(5.0), q(5.35), { cabFrente: 24, olhaY: 0.6 }],
  [q(5.3), q(5.95), { ...INCLINA, ...PEGA, rPunho: 0, rPalma: 0.7 }], [q(5.95), q(6.1), { rPunho: 0.85 }],
  [q(6.15), q(6.8), { ...OLHA, ...LEVANTA, rPalma: -0.4, olhaY: 0.3 }],
  // vira para a Nara e mostra
  [q(7.0), q(7.6), { ...PEITO, frente: 6, cabFrente: 6, olhaY: 0 }], [q(7.6), q(8.15), { ...ESTICA, rPalma: 0.9, torcao: 10 }],
  [q(8.3), q(8.6), { lx: 70, ly: -170, lz: 90, lPunho: 0.2 }], [q(9.0), q(9.3), { lx: 90, ly: -150, lz: 70 }], [q(9.6), q(9.9), { lx: 60, ly: -190, lz: 80 }], [q(10.3), q(10.7), { lx: 24, ly: -274, lz: 18, lPunho: 0.35 }],
  [q(10.8), q(11.3), { ...PEITO, rPalma: -0.3, torcao: 0, cabFrente: 8 }],
  // põe de volta
  [q(12.3), q(12.95), { ...INCLINA, ...POE, rPalma: 0.7 }], [q(13.1), q(13.2), { rPunho: 0 }],
  [q(13.3), q(13.8), { frente: 0, y: 0, cabFrente: 0, torcao: 0, rx: 24, ry: -274, rz: 18, rPunho: 0.35, rPalma: 0 }],
  // psiu
  [q(14.3), q(14.65), { ...DEDO, rPunho: 0.8, rAponta: 1, cabLado: 6, cabFrente: 4 }],
];
const NARA_T: Trecho[] = [
  [-2, -1, { ...NARA_BASE, lx: 34, ly: -250, lz: 40, rx: 34, ry: -250, rz: 40 }],
  [q(1.5), q(2.2), { cabGiro: -20 }], [q(3.0), q(3.6), { cabGiro: 0 }],
  [q(8.2), q(8.8), { ...NARA_PERTO }], [q(9.0), q(9.35), { ...NARA_MAO, lPunho: 0.1, lPalma: 0.3 }],
  [q(10.3), q(10.8), { frente: -4, cabFrente: -6, x: 0, lx: 34, ly: -250, lz: 40 }], [q(10.9), q(11.6), { frente: 0, cabFrente: 0, cabLado: -8 }],
];
const fonteI = animar25(IVOU_T, q(DUR) + 2), fonteN = animar25(NARA_T, q(DUR) + 2);
/** pose com molas, misturando dois quadros vizinhos (60 por segundo sem quadro repetido) */
const lerPose = (f: (i: number) => Pose25, t: number): Pose25 => { const x = q(t), i = Math.floor(x), A = f(i), B = f(i + 1), P = { ...POSE0 }; for (const k of Object.keys(POSE0) as (keyof Pose25)[]) P[k] = lerp(A[k], B[k], x - i); return P; };
// y da respiração fica sempre <= o da pose: y > 0 liga o "no ar" do esqueleto e os pés pulam junto com o corpo (tranco nos pés da Nara)
const respira = (P: Pose25, t: number, fase = 0): Pose25 => { const r = Math.sin(t * 1.6 + fase); return { ...P, frente: P.frente + r * 0.8, y: P.y + (r - 1) * 1.4, ly: P.ly + r * 3, ry: P.ry + r * 3 }; };
export const T_PEGA = 6.02, T_SOLTA = 13.15;
const SEGURA = (T: number) => T >= T_PEGA && T < T_SOLTA;
/** o celular na mão: baixo (entre os dedos, palma para baixo) quando pega e solta na mesa, e sobe para a altura de olhar em 0,35 s */
export const seguraIvou = (T: number): Extra25["segura"] => {
  if (!SEGURA(T)) return undefined;
  const u = Math.min(1, (T - T_PEGA) / 0.35, (T_SOLTA - T) / 0.35), e = u * u * (3 - 2 * u);
  return { r: "celular", sobeR: 2 + 20 * e };
};

export type Ator = { P: Pose25; onde: V3; rosto: Rosto; celular: boolean };
export const ivou = (T: number): Ator => {
  const s = andou(T), a = passos25(s, R.D), anda = T < TFIM + 0.05;
  // a respiração vem DEPOIS da caminhada: antes, ela sumia durante o andar e voltava de uma vez no fim (tranco nos cotovelos)
  let P = lerPose(fonteI, T);
  if (anda) P = { ...P, ...a.pose } as Pose25;
  P = respira(P, T);
  P = { ...P, ...giroIvou(T) } as Pose25;
  const rosto = T < 5 ? face("determinado") : T < 6.6 ? face("curioso") : T < 8.0 ? face("sorrateiro") : T < 10.5 ? fala("sorrateiro", T) : T < 12 ? face("planoMaligno") : T < 14.2 ? face("neutro") : face("sorrateiro");
  return { P, onde: R.em(a.chao), rosto, celular: SEGURA(T) };
};
export const nara = (T: number): Ator => ({ P: respira(lerPose(fonteN, T), T, 2), onde: NARA_P, rosto: T < 9.0 ? face("curioso") : T < 10.5 ? face("surpresa") : face("surpresaFeliz"), celular: false });

// ---- câmera: um trilho só, sem corte ----
export const camera: (T: number) => Cam = trilho([
  [0, [105.55, 1.55, -9.55], [106.6, 1.2, -5.2], 50], [3.4, [105.6, 1.5, -9.3], [106.5, 1.15, -7.6], 48],
  [5.0, [105.95, 1.6, -7.7], [106.45, 0.95, -10.1], 46], [6.9, [106.0, 1.55, -7.55], [106.55, 1.05, -9.95], 46],
  [7.8, [105.8, 1.45, -7.6], [107.0, 1.12, -9.68], 44], [9.3, [106.38, 1.45, -7.36], [107.0, 1.12, -9.68], 44], [10.7, [107.0, 1.45, -7.28], [107.0, 1.12, -9.68], 44],
  [12.0, [107.5, 1.5, -7.4], [106.7, 1.05, -9.9], 45], [13.4, [106.45, 1.55, -7.7], [106.45, 1.05, -10.0], 44], [15, [106.55, 1.45, -7.95], [106.5, 1.3, -9.8], 40],
]);

// ---- celular em cima da bancada (desenhado no plano da bancada) ----
export const celularNaMesa = (g: G, tela: Tela, c: V3) => {
  const p = (dx: number, dz: number) => naTela(tela, v3([c[0] + dx, c[1] + 0.006, c[2] + dz])), a = [p(-0.036, -0.075), p(0.036, -0.075), p(0.036, 0.075), p(-0.036, 0.075)], b = [p(-0.03, -0.066), p(0.03, -0.066), p(0.03, 0.064), p(-0.03, 0.064)];
  const poli = (l: typeof a, cor: string) => { g.beginPath(); l.forEach((o, i) => (i ? g.lineTo(o.x, o.y) : g.moveTo(o.x, o.y))); g.closePath(); g.fillStyle = cor; g.fill(); };
  g.save(); g.lineJoin = "round"; poli(a, "#1b1d2c"); g.strokeStyle = "#0c0c14"; g.lineWidth = 3; g.stroke(); poli(b, "#3b6fd8"); g.restore();
};

// ---- modo 2.5D: desenho por cima do mundo ----
export const pinta25 = (g: G, T: number, tela: Tela) => {
  if (!SEGURA(T)) celularNaMesa(g, tela, T < T_PEGA ? CEL1 : CEL2); // antes da pega ele está em CEL1 (com "T < 6" pulava para CEL2 por 2 quadros)
  const gente = [{ a: ivou(T), L: IV }, { a: nara(T), L: NA }].map((x) => ({ ...x, C: esqueleto(x.a.P, x.a.onde, x.L.anat) })).sort((x, y) => naTela(tela, y.C.peito.o).d - naTela(tela, x.C.peito.o).d);
  for (const x of gente) camada(g, undefined, (c) => { sombra25(c, x.C, tela, 0, { cor: "#2e3240", luz: [0.35, 1] }); boneco25(c, comRosto(x.L), x.a.P, x.C, tela, { face: semSuor(x.a.rosto), fase: T, segura: x.L === IV ? seguraIvou(T) : undefined }); });
};

// ---- modo 2D: cartões de papel no mundo (o mesmo jeito das partes 1 a 6) ----
const lado = (tela: Tela, onde: V3, giro: number) => {
  // turn do 2D: 0 de frente para a câmera, +1 de lado olhando para a direita da tela, ±2 de costas
  const cam = tela.cam.position, f = new THREE.Vector3(Math.sin((giro * Math.PI) / 180), 0, Math.cos((giro * Math.PI) / 180)), para = cam.clone().sub(v3(onde)).setY(0).normalize();
  const dir = new THREE.Vector3(); tela.cam.getWorldDirection(dir); const direita = dir.clone().cross(new THREE.Vector3(0, 1, 0)).setY(0).normalize();
  return (Math.atan2(f.dot(direita), f.dot(para)) / (Math.PI / 2));
};
/** onde fica um ponto do mundo no papel do cartão (600 x 1000, sola em y 975) */
const noPapel = (tela: Tela, onde: V3, p: V3, s: number): [number, number] => {
  const dir = new THREE.Vector3(); tela.cam.getWorldDirection(dir); const direita = dir.clone().cross(new THREE.Vector3(0, 1, 0)).setY(0).normalize();
  return [300 + (v3(p).sub(v3(onde)).dot(direita) * METRO) / s, 975 - ((p[1] - onde[1]) * METRO) / s];
};
const SI = 1.03, SN = 0.97;
export const gente2d = (T: number, tela: Tela): CastItem[] => {
  const a = ivou(T), giro = a.P.giro, tt = clamp(lado(tela, a.onde, giro), -2, 2), dir = (Math.abs(tt) < 0.5 ? 0 : Math.sign(tt)) as -1 | 0 | 1;
  const anda = T < TFIM ? andar(passos25(andou(T), R.D).chao, "normal", dir) : {};
  const conversa: Pose = coordenar(pose("parado", { turn: tt, face: a.rosto }), [
    { f: q(7.4), pose: pose("explicando", { turn: tt, armR: [70, -40], handR: "hold", armL: [16, -30], handL: "relaxed", face: a.rosto }), olhar: [0.6, 0] },
    { f: q(10.8), pose: pose("parado", { turn: tt, armR: [30, -70], handR: "hold", face: a.rosto }), olhar: [0.4, 0.2] },
    { f: q(14.3), pose: pose("parado", { turn: tt, maoR: { em: "boca", dz: 24 }, maoRk: 1, handR: "point", face: a.rosto }) },
  ], q(T));
  let P: Pose = { ...conversa, ...anda, turn: tt, face: a.rosto } as Pose;
  if (T >= CHEGA - 0.1) {
    const pc = pegarColocar(q(T), { prop: "celular", lado: 1, de: noPapel(tela, a.onde, CEL1, SI), para: noPapel(tela, a.onde, CEL2, SI), inicio: q(5.2), segura: q(12.4) - q(5.2) - 48 });
    P = pc.fase === "segura" ? { ...pc.pose, ...P, propR: "celular" } as Pose : pc.fase === "fim" ? { ...pc.pose, ...P } as Pose : { ...P, ...pc.pose } as Pose;
  }
  const n = nara(T), tn = clamp(lado(tela, n.onde, n.P.giro), -2, 2);
  const PN: Pose = coordenar(pose("parado", { turn: tn, face: n.rosto }), [
    { f: q(8.3), pose: pose("parado", { turn: tn, lean: 6, face: n.rosto }), olhar: [-0.5, 0.3] },
    { f: q(9.0), pose: pose("segurando", { turn: tn, armR: [20, -150], maoR: { em: "boca", dz: 20 }, maoRk: 1, handR: "open", armL: [10, -30], handL: "relaxed", face: n.rosto }), olhar: [-0.5, 0] },
    { f: q(10.4), pose: pose("parado", { turn: tn, face: n.rosto }), olhar: [-0.4, 0] },
  ], q(T));
  return [cartao("ivou", IVOU_P, a.onde, P, T, { s: SI, seed: 2 }), cartao("nara", NARA, n.onde, { ...PN, turn: tn } as Pose, T, { s: SN, seed: 3 })];
};
/** o celular na bancada no modo 2D, antes de o Ivou chegar (depois quem desenha é o próprio boneco) */
export const pinta2d = (g: G, T: number, tela: Tela) => { if (T < CHEGA - 0.1) celularNaMesa(g, tela, CEL1); };
void sm; void mistura25;
