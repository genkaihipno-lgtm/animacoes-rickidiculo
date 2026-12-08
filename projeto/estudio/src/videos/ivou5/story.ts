// Ivou parte 5 "o tapa-olho" (@Rickidiculo, 07/12/2026). 2D em mundo 3D, boneco de papel recortado.
// Tempos da narração: ivou5/words.json (voz Mário, 161,9 s). Roteiro: projeto/ivou-parte5/ROTEIRO.md.
// Cenários num mundo só: LAN HOUSE x=0, RUA x=100 (com a SALA vazia no 2º andar do prédio da frente), ESCRITÓRIO x=200,
// PALCO x=300 (fundo das explicações).
export const FPS = 30;
export const TOTAL = 4950; // 165 s
export type V3 = [number, number, number];

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const S = (t: number) => Math.round(t * FPS);
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const lerp3 = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];

export type SetId = "lan" | "rua" | "sala" | "escritorio" | "palco";
/** a sala fica dentro do cenário da rua (2º andar do prédio da frente) */
export const SET_X: Record<SetId, number> = { lan: 0, rua: 100, sala: 100, escritorio: 200, palco: 300 };

/** inserts 2D do overlay */
export type Ins = "parte5" | "lupaTripe" | "recibo" | "convite" | "telaOlho" | "olhar" | "mira" | "cirurgia" | "pupilaNara" | "chip" | "flash"
  | "hud" | "memoria" | "gavetas" | "renda" | "servidor" | "pupilaVer" | "urna" | "prefeito" | "vouPensar" | "alerta" | "parte6";
export type ShotDef = { id: number; a: number; b: number; set: SetId; capY: number; ins?: Ins; noCap?: [number, number][] };

const sh = (id: number, t0: number, t1: number, set: SetId, ins?: Ins, extra: Partial<ShotDef> = {}): ShotDef =>
  ({ id, a: S(t0), b: S(t1), set, capY: 0.13, ...(ins ? { ins } : {}), ...extra });
export const SHOTS: ShotDef[] = [
  sh(1, 0, 4.74, "sala", "parte5"),               // a sala vazia do outro lado da rua (a dona abriu)
  sh(2, 4.74, 6.94, "sala", "lupaTripe"),          // as três marquinhas do tripé no pó
  sh(3, 6.94, 10.6, "sala", "recibo"),             // o recibo na lixeira
  sh(4, 10.6, 17.72, "sala"),                      // o Ivou na janela, olhando a janela dele
  sh(5, 17.72, 21.92, "rua", "convite"),           // manhã: carro preto, o convite
  sh(6, 21.92, 26.16, "rua"),                      // o Ivou pensando
  sh(7, 26.16, 30.6, "escritorio"),                // a cara de paisagem do vereador
  sh(8, 30.6, 34.0, "lan"),                        // a bancada de robótica, o tapa-olho
  sh(9, 34.0, 40.02, "palco", "telaOlho"),         // uma tela num olho só (capacete de piloto)
  sh(10, 40.02, 45.46, "palco", "olhar"),          // escrever com os olhos
  sh(11, 45.46, 50.16, "lan", "mira"),             // o robozinho vai pra onde o Ivou olha
  sh(12, 50.16, 55.44, "palco", "cirurgia"),       // Nova York -> França, 2001
  sh(13, 55.44, 63.0, "lan", "pupilaNara"),        // a pupila da Nara cresce na conta de cabeça
  sh(14, 63.0, 68.9, "palco", "chip"),             // chip no cérebro, 2024
  sh(15, 68.9, 74.1, "lan", "flash"),              // o Ivou liga o tapa-olho no nervo: quebra
  sh(16, 74.1, 78.64, "lan", "hud"),               // sumiu o "não sei"
  sh(17, 78.64, 89.6, "palco", "memoria"),         // a Wikipédia num cartão, IA no celular, dentro do olho
  sh(18, 89.6, 101.5, "palco", "gavetas"),         // as quatro gavetas do conhecimento
  sh(19, 101.5, 106.06, "escritorio"),             // a proposta
  sh(20, 106.06, 114.2, "palco", "renda"),         // ECONOMIA: renda em Curva, Maricá
  sh(21, 114.2, 117.5, "palco", "servidor"),       // servidor de verdade com cópia
  sh(22, 117.5, 119.64, "rua"),                    // o dinheiro novo roda no bairro
  sh(23, 119.64, 127.84, "escritorio", "pupilaVer"), // PSICOLOGIA: a pupila do vereador dobra
  sh(24, 127.84, 130.18, "lan"),                   // a senha muda de dono
  sh(25, 130.18, 137.32, "palco", "urna"),         // DIREITO: a lei eleitoral
  sh(26, 137.32, 141.16, "escritorio", "prefeito"), // o retrato troca, a Curva fica cinza
  sh(27, 141.16, 144.32, "escritorio", "vouPensar", { noCap: [[143.2, 144.32]] }), // cara de paisagem; a Nara aperta a mão
  sh(28, 144.32, 149.06, "escritorio"),            // e você?
  sh(29, 149.06, 157.24, "escritorio", "alerta"),  // SEGURANÇA DA INFORMAÇÃO: novo acesso admin
  sh(30, 157.24, TOTAL / FPS, "escritorio", "parte6"), // quem deu a senha?
];
export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];
export const shotById = (id: number) => SHOTS.find((s) => s.id === id)!;

/** instantes-chave (s), tirados do words.json */
export const T = {
  sala: 2.18, chao: 4.9, tripe: 6.2, lixo: 7.16, recibo: 7.92, gabinete: 8.82, ivou: 10.74, evil: 13.72, sistema: 15.66,
  convite: 18.86, curva: 21.3, pensou: 22.48, boca: 25.9, mas1: 26.16, lido: 29.76, sucata: 30.74, tapa: 32.94, tapar: 34.22,
  tela: 36.34, rua: 37.88, dados: 39.28, primeiro: 40.02, olhar: 41.5, escreve: 43.72, olhos: 44.82, segundo: 45.46, robozinho: 47.9,
  olha: 49.48, em2001: 50.16, novaYork: 51.72, franca: 53.48, remoto: 54.5, terceiro: 55.44, pupila: 57.7, cresce: 58.02,
  forca: 59.52, pensamento: 60.64, esforco: 61.96, em2024: 63.0, paralisado: 64.56, cursor: 65.88, chip: 67.78, ligou: 69.36,
  nervo: 71.1, quebrou: 72.24, ontem: 74.34, rapido: 75.48, agora: 76.28, naoSei: 77.7, wiki: 78.72, cartao: 81.16, ia: 82.54,
  celular: 84.8, semNet: 85.42, juntou: 87.12, dentro: 88.32, robotica: 89.6, psico: 92.68, medicina: 95.0, tudo: 97.66,
  responde: 99.02, quinta: 101.68, adotar: 104.64, todoMes: 106.06, renda: 107.96, marica: 110.62, mumbuca: 111.38, mil93: 112.15,
  servidor: 115.36, copia: 116.8, roda: 118.3, mas2: 119.64, via: 121.32, quando: 122.74, senha: 124.18, prefeitura: 125.18,
  dobrou: 126.94, pupilaV: 126.28, paga: 128.0, manda: 128.82, eleicao: 130.74, lei: 131.46, proibe: 131.62, beneficio: 133.1,
  dinheiro: 134.48, urna: 136.04, voto: 136.84, prefeito: 137.84, mudar: 138.2, garante: 139.18, continua: 140.14, paisagem: 142.24,
  vouPensar: 143.3, voce: 144.42, deixaria: 145.0, apitou: 149.92, lan: 150.76, avisou: 151.92, admin: 153.64, deCelular: 154.82,
  centro: 156.36, soIvou: 157.24, entao: 158.8, quemDeu: 159.56, seis: 160.44,
};

// ---------------- câmera ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
type Shot = Partial<Cam> & { pos: V3; look: V3 };
type Key = { f: number; dur?: number; cut?: boolean; s: (f: number) => Shot };
const mix = (a: Cam, b: Cam, k: number): Cam => ({ pos: lerp3(a.pos, b.pos, k), look: lerp3(a.look, b.look, k), fov: lerp(a.fov, b.fov, k), roll: lerp(a.roll, b.roll, k) });
const full = (c: Shot): Cam => ({ fov: 40, roll: 0, ...c });
const run = (keys: Key[], f: number) => {
  let cur = full(keys[0].s(f));
  for (let i = 1; i < keys.length; i++) {
    const k = keys[i];
    if (f < k.f) break;
    cur = k.cut ? full(k.s(f)) : mix(cur, full(k.s(f)), glide((f - k.f) / (k.dur ?? 24)));
  }
  return cur;
};
/** toda espera avança devagar: zoom lento de lente */
const creep = (pos: V3, look: V3, f: number, f0: number, rate = 0.0022, rest: Partial<Cam> = {}): Shot => {
  const k = Math.exp(-rate * Math.max(0, f - f0)), fov = rest.fov ?? 40;
  return { pos, look, ...rest, fov: (360 / Math.PI) * Math.atan(Math.tan((fov * Math.PI) / 360) * k) };
};
const dolly = (p0: V3, p1: V3, l0: V3, l1: V3, f: number, f0: number, f1: number, rest: Partial<Cam> = {}): Shot => {
  const k = glide((f - f0) / (f1 - f0));
  return { pos: lerp3(p0, p1, k), look: lerp3(l0, l1, k), ...rest };
};
const ox = (set: SetId, v: V3): V3 => [v[0] + SET_X[set], v[1], v[2]];
const L = (v: V3) => ox("lan", v), R = (v: V3) => ox("rua", v), E = (v: V3) => ox("escritorio", v);

// ---------------- lugares (usados pela câmera, pelo elenco e pelo mundo) ----------------
// lan house (x = 0): a mesa do meio virou a bancada de robótica
export const TABLE = { x0: 0.2, x1: 1.6, z0: -1.6, z1: -0.95, h: 0.78 };
export const SAFE = { x0: 1.62, x1: 2.22, z0: -2.9, z1: -2.38, h: 0.72 }; // cofre (a impressora fica em cima)
export const SERVER = { x0: 2.45, x1: 3.35, z0: -2.95, z1: -2.35, h: 0.75 }; // mesa do servidor
export const SCREEN: V3 = [2.9, 1.08, -2.8];      // monitor do servidor (centro)
export const PHOTO: V3 = [-1.7, 1.66, -2.95];     // a foto da janela (parte 4) ainda na parede de prints
export const PHOTO_W = 0.21, PHOTO_H = 0.30;
export const IVOU_BENCH: V3 = [0.9, 0, -1.95];    // o Ivou atrás da bancada
export const PATCH_BENCH: V3 = [1.2, TABLE.h + 0.004, -1.22]; // o tapa-olho deitado na bancada (6 cm)
// rua (x = 100): fachadas de trás em z=-4 (lojas e a casa do Ivou), calçada até z=-2.2; do outro lado, calçada a partir de z=4.2 e fachadas em z=6
export const SHOPS = [
  { key: "padaria", x0: 92.4, x1: 96.0, col: "#f3d36b", sign: "PADARIA PÃO QUENTE" },
  { key: "acai", x0: 96.2, x1: 99.0, col: "#8a4a9c", sign: "AÇAÍ DA RUA" },
  { key: "barbearia", x0: 99.2, x1: 102.0, col: "#3f7fbf", sign: "BARBEARIA" },
  { key: "costura", x0: 102.2, x1: 105.0, col: "#e89aa8", sign: "COSTURA" },
  { key: "lan", x0: 105.2, x1: 109.0, col: "#5aa36b", sign: "LAN HOUSE" },
] as const;
export const HOUSE = { x0: 109.3, x1: 114.2, win: 111.8 };       // casa do Ivou (janela do quarto no térreo)
export const POSTE: V3 = [110.6, 0.12, -2.55];
export const POSTE2: V3 = [100.9, 0.12, -2.55];
/** prédio do outro lado: a sala vazia do 2º andar (piso em y = 3.3), janela virada para a rua */
export const SPY = { x0: 110.0, x1: 114.0, win: 112.0, y0: 4.2, y1: 5.35 };
export const FL = 3.3;
export const SALA = { x0: 110.12, x1: 113.88, z0: 6.1, z1: 10.4, ceil: 5.6 };
export const DOOR_SALA: V3 = [110.6, FL, 9.55];   // a porta da sala (parede da esquerda)
export const TRIPOD: V3 = [112.35, FL, 6.75];     // centro das três marquinhas
export const BIN: V3 = [113.45, FL, 6.55];        // lixeira
export const CAR: V3 = [107.7, 0, -1.25];          // carro preto na porta da lan house
export const LAN_DOOR: V3 = [106.6, 0.12, -3.3];
/** x de quem atende cada loja, na calçada em frente */
export const KEEPER: Record<string, number> = { padaria: 95.2, acai: 97.6, barbearia: 100.2, costura: 103.4 };
export const KZ = -3.05;
// escritório (x = 200): janelão na parede da esquerda (x = 197), mesa no meio
export const VER: V3 = [199.6, 0, -1.25];         // o vereador atrás da mesa
export const IVOU_OFF: V3 = [199.2, 0, 0.2];      // na chegada
export const NARA_OFF: V3 = [198.7, 0, 0.45];
export const IVOU_END: V3 = [200.7, 0, 0.55];     // da cara de paisagem em diante
export const NARA_END: V3 = [200.6, 0, -0.35];    // na ponta da mesa (aperto de mão)
export const DESK = { x0: 198.9, x1: 200.4, z0: -1.0, z1: -0.2, h: 0.76 };
export const PHONE_OFF: V3 = [199.45, 0.765, -0.62];
export const PORTRAIT: V3 = [200.6, 1.8, -2.98];

// ---------------- estado do mundo por quadro ----------------
/** onde o Ivou olha (o robozinho vai até lá) */
export const ROBOT_END: V3 = [-0.1, 0, 0.55];
/** robozinho: posição e rumo (ry) */
export const robotAt = (f: number): { pos: V3; ry: number; on: boolean } => {
  const t = f / FPS;
  if (t < 45.46) { const k = smooth((t - 30.9) / 2.2); return { pos: [lerp(0.42, 0.62, k), TABLE.h, -1.2], ry: Math.PI / 2, on: true }; }
  const a: V3 = [0.5, 0, -0.45], b: V3 = [ROBOT_END[0], 0, ROBOT_END[2]], k = smooth((t - 47.95) / 2.1);
  return { pos: lerp3(a, b, k), ry: Math.atan2(b[0] - a[0], b[2] - a[2]), on: true };
};
/** brilho do anel do tapa-olho */
export const glowAt = (f: number) => {
  const t = f / FPS;
  if (t < 71.0) return t > 45.4 && t < 50.2 ? 0.45 : 0;
  if (t < T.quebrou) return smooth((t - 71.0) / 1.2) * 0.8;
  if (t < 74.1) return 1;
  return 0.55 + 0.15 * Math.sin(t * 3);
};
/** usuário no servidor: "IVOU" -> "PREFEITURA" */
export const loginUserAt = (f: number) => {
  const t = f / FPS, A = "IVOU", B = "PREFEITURA";
  if (t < 128.4) return A;
  const del = Math.floor((t - 128.4) / 0.08);
  if (del < A.length) return A.slice(0, A.length - del);
  return B.slice(0, Math.min(B.length, Math.floor((t - 128.4 - A.length * 0.08) / 0.07)));
};
/** retrato do prefeito: 0 o atual .. 1 o novo (gira no meio) */
export const portraitAt = (f: number) => smooth((f / FPS - T.mudar) / 0.5);

// ---------------- câmera por plano ----------------
const CAMS: Record<number, Key[]> = {
  1: [{ f: 0, s: (f) => creep([112.1, 5.0, 10.25], [112.05, 4.2, 6.4], f, 0, 0.0026, { fov: 58 }) }],
  2: [{ f: S(4.74), s: (f) => creep([112.95, FL + 0.62, 7.65], [112.3, FL + 0.05, 6.72], f, S(4.74), 0.003, { fov: 42 }) }],
  3: [{ f: S(6.94), s: (f) => creep([112.15, FL + 1.4, 8.75], [113.2, FL + 0.95, 6.75], f, S(6.94), 0.0022, { fov: 46 }) }],
  4: [
    { f: S(10.6), s: (f) => creep([113.45, FL + 1.55, 8.35], [111.7, FL + 1.3, 6.2], f, S(10.6), 0.0018, { fov: 46 }) },
    { f: S(14.3), dur: 50, s: (f) => creep([112.45, FL + 1.55, 6.7], [111.8, 1.55, -4.0], f, S(14.3), 0.006, { fov: 34 }) },
  ],
  5: [{ f: S(17.72), s: (f) => creep(R([4.0, 1.5, 1.4]), R([6.9, 1.05, -2.4]), f, S(17.72), 0.0018, { fov: 50 }) }],
  6: [{ f: S(21.92), s: (f) => creep(R([5.95, 1.66, -1.95]), R([5.85, 1.62, -3.45]), f, S(21.92), 0.0022, { fov: 40 }) }],
  7: [{ f: S(26.16), s: (f) => dolly(E([1.45, 1.6, -1.25]), E([1.05, 1.58, -1.28]), E([-0.4, 1.5, -1.3]), E([-0.4, 1.5, -1.3]), f, S(26.16), S(30.6), { fov: 38 }) }],
  8: [
    { f: S(30.6), s: (f) => creep(L([0.95, 1.6, 0.45]), L([0.85, 1.15, -1.45]), f, S(30.6), 0.0018, { fov: 48 }) },
    { f: S(32.5), dur: 30, s: (f) => creep(L([0.92, 1.6, -0.75]), L([0.9, 1.5, -1.95]), f, S(32.5), 0.002, { fov: 42 }) },
  ],
  9: [{ f: S(34.0), s: () => ({ pos: [300, 1.5, 4], look: [300, 1.5, 0], fov: 40 }) }],
  10: [{ f: S(40.02), s: () => ({ pos: [300, 1.5, 4], look: [300, 1.5, 0], fov: 40 }) }],
  11: [{ f: S(45.46), s: (f) => creep(L([-1.2, 1.55, 3.3]), L([0.5, 0.7, -1.2]), f, S(45.46), 0.0012, { fov: 54 }) }],
  12: [{ f: S(50.16), s: () => ({ pos: [300, 1.5, 4], look: [300, 1.5, 0], fov: 40 }) }],
  13: [{ f: S(55.44), s: (f) => creep(L([-0.15, 1.5, -0.6]), L([-0.5, 1.38, -1.75]), f, S(55.44), 0.0015, { fov: 44 }) }],
  14: [{ f: S(63.0), s: () => ({ pos: [300, 1.5, 4], look: [300, 1.5, 0], fov: 40 }) }],
  15: [{ f: S(68.9), s: (f) => creep(L([0.92, 1.6, -0.55]), L([0.9, 1.5, -1.95]), f, S(68.9), 0.004, { fov: 42 }) }],
  16: [{ f: S(74.1), s: (f) => creep(L([0.9, 1.62, -0.7]), L([0.9, 1.52, -1.95]), f, S(74.1), 0.002, { fov: 44, roll: 0.02 }) }],
  17: [{ f: S(78.64), s: () => ({ pos: [300, 1.5, 4], look: [300, 1.5, 0], fov: 40 }) }],
  18: [{ f: S(89.6), s: () => ({ pos: [300, 1.5, 4], look: [300, 1.5, 0], fov: 40 }) }],
  19: [{ f: S(101.5), s: (f) => creep(E([2.8, 1.62, -0.55]), E([-0.8, 1.2, -0.6]), f, S(101.5), 0.0012, { fov: 64 }) }],
  20: [{ f: S(106.06), s: () => ({ pos: [300, 1.5, 4], look: [300, 1.5, 0], fov: 40 }) }],
  21: [{ f: S(114.2), s: () => ({ pos: [300, 1.5, 4], look: [300, 1.5, 0], fov: 40 }) }],
  22: [{ f: S(117.5), s: (f) => dolly(R([-5.4, 1.55, 1.6]), R([3.6, 1.55, 1.6]), R([-5.2, 1.2, -3.2]), R([3.4, 1.2, -3.2]), f, S(117.5), S(119.6), { fov: 48 }) }],
  23: [{ f: S(119.64), s: (f) => creep(E([1.35, 1.6, -1.3]), E([-0.4, 1.56, -1.3]), f, S(119.64), 0.0016, { fov: 40 }) }],
  24: [{ f: S(127.84), s: (f) => creep(L([2.9, 1.12, -1.3]), L([2.9, 1.06, -2.8]), f, S(127.84), 0.001, { fov: 44 }) }],
  25: [{ f: S(130.18), s: () => ({ pos: [300, 1.5, 4], look: [300, 1.5, 0], fov: 40 }) }],
  26: [
    { f: S(137.32), s: (f) => creep(E([0.55, 1.75, -1.35]), E([0.6, 1.8, -2.98]), f, S(137.32), 0.002, { fov: 40 }) },
    { f: S(139.0), dur: 30, s: (f) => creep(E([0.2, 1.55, 0.3]), E([-0.55, 0.78, -0.62]), f, S(139.0), 0.002, { fov: 40 }) },
  ],
  27: [{ f: S(141.16), s: (f) => creep(E([1.9, 1.6, 1.4]), E([-0.7, 1.25, -1.1]), f, S(141.16), 0.0016, { fov: 46 }) }],
  28: [{ f: S(144.32), s: (f) => creep(E([1.95, 1.62, 0.55]), E([0.7, 1.42, 0.55]), f, S(144.32), 0.0022, { fov: 40 }) }],
  29: [{ f: S(149.06), s: (f) => creep(E([2.1, 1.62, 0.62]), E([0.7, 1.36, 0.5]), f, S(149.06), 0.0012, { fov: 44, roll: -0.012 }) }],
  30: [
    { f: S(157.24), s: (f) => creep(E([0.95, 1.6, 0.8]), E([-0.45, 0.95, -0.75]), f, S(157.24), 0.002, { fov: 48 }) },
    { f: S(T.seis), cut: true, s: (f) => creep(E([1.75, 1.64, 1.3]), E([0.7, 1.44, 0.55]), f, S(T.seis), 0.002, { fov: 40 }) },
  ],
};

export const camAt = (id: number, f: number): Cam => run(CAMS[id], f);

/** projeta um ponto do mundo na tela (px de 1080 x 1920) com a câmera do plano */
export const project = (id: number, f: number, p: V3): [number, number] => {
  const c = camAt(id, f);
  const fw = norm(sub(c.look, c.pos)), rt = norm(cross(fw, [0, 1, 0])), up = cross(rt, fw), d = sub(p, c.pos);
  const x = dot(d, rt), y = dot(d, up), z = Math.max(0.01, dot(d, fw)), tn = Math.tan((c.fov * Math.PI) / 360);
  return [540 + (x / z / (tn * 0.5625)) * 540, 960 - (y / z / tn) * 960];
};
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

/** desfoque (cInf em px a 1080; só closes) */
export const dofFor = (id: number): number => {
  if ([6, 7, 15, 16, 23, 28, 29].includes(id)) return 12;
  if ([2, 3, 8, 13, 24, 26].includes(id)) return 7;
  if ([27, 30].includes(id)) return 9;
  return 0;
};
