// Ivou parte 4 "a cara de paisagem" (@Rickidiculo, 06/12/2026). 2D em mundo 3D, boneco de papel recortado.
// Tempos da narração: ivou4/words.json (voz Mário, 164,8 s). Roteiro: projeto/ivou-parte4/ROTEIRO.md.
// Cenários num mundo só: LAN HOUSE x=0, RUA x=100, ESCRITÓRIO x=200, PALCO x=300 (fundo das explicações).
export const FPS = 30;
export const TOTAL = 5040; // 168 s
export type V3 = [number, number, number];

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const S = (t: number) => Math.round(t * FPS);
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const lerp3 = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];

export type SetId = "lan" | "rua" | "escritorio" | "palco";
export const SET_X: Record<SetId, number> = { lan: 0, rua: 100, escritorio: 200, palco: 300 };

/** inserts 2D do overlay */
export type Ins = "baloes" | "reacao" | "lupaSombra" | "sombra" | "nota" | "balde" | "contador" | "marica" | "palmas" | "regras" | "regra1"
  | "regra2" | "regra3" | "regra4" | "dobro" | "voce" | "parte5";
export type ShotDef = { id: number; a: number; b: number; set: SetId; capY: number; ins?: Ins; noCap?: [number, number][] };

const sh = (id: number, t0: number, t1: number, set: SetId, ins?: Ins, extra: Partial<ShotDef> = {}): ShotDef =>
  ({ id, a: S(t0), b: S(t1), set, capY: 0.13, ...(ins ? { ins } : {}), ...extra });
export const SHOTS: ShotDef[] = [
  sh(1, 0, 3.3, "lan"),                          // a foto da janela na parede de prints (câmera chega perto)
  sh(2, 3.3, 5.75, "lan"),                       // close no Ivou: nem pisca
  sh(3, 5.75, 12.45, "lan"),                     // o Ivou e a Nara diante da parede
  sh(4, 12.45, 17.4, "lan", "baloes", { noCap: [[12.45, 17.4]] }), // "Não tem problema." / "Vou calcular..."
  sh(5, 17.4, 29.9, "palco", "reacao"),          // reação é informação
  sh(6, 29.9, 33.6, "lan"),                      // o Ivou entrega... nada
  sh(7, 33.6, 37.4, "lan", "lupaSombra"),        // a sombra do poste na foto
  sh(8, 37.4, 43.9, "palco", "sombra"),          // sol alto x sol baixo
  sh(9, 43.9, 51.0, "lan", "nota"),              // a Nara abre a caixa das Curvas
  sh(10, 51.0, 56.1, "palco", "balde"),          // o balde furado
  sh(11, 56.1, 61.3, "rua"),                     // a banquinha da troca: um real vira uma Curva
  sh(12, 61.3, 70.3, "rua", "contador"),         // a mesma nota passa por quatro lojas
  sh(13, 70.3, 80.3, "palco", "marica"),         // Maricá e a mumbuca
  sh(14, 80.3, 86.7, "rua"),                     // o fornecedor não aceita Curva
  sh(15, 86.7, 95.6, "palco", "palmas"),         // Banco Palmas
  sh(16, 95.6, 100.6, "lan"),                    // a chave do cofre no bolso da Nara
  sh(17, 100.6, 104.9, "lan", "regras"),         // o Ivou escreve as quatro regras
  sh(18, 104.9, 112.0, "lan", "regra1"),         // um real entra, uma Curva sai
  sh(19, 112.0, 121.0, "rua", "regra2"),         // o carrinho com tecido e gás
  sh(20, 121.0, 127.3, "rua", "regra3"),         // a Curva no celular (barbearia)
  sh(21, 127.3, 132.5, "rua", "regra4"),         // o saldo do cofre no celular de todo mundo
  sh(22, 132.5, 136.9, "rua", "dobro"),          // fila na padaria; a costureira paga o tecido
  sh(23, 136.9, 142.9, "lan"),                   // o servidor e a senha
  sh(24, 142.9, 147.3, "lan"),                   // o Ivou, dono de um sistema
  sh(25, 147.3, 151.9, "lan", "voce"),           // e você?
  sh(26, 151.9, 159.0, "rua"),                   // fim de tarde: a conta da sombra
  sh(27, 159.0, TOTAL / FPS, "escritorio", "parte5"), // o vereador
];
export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];
export const shotById = (id: number) => SHOTS.find((s) => s.id === id)!;

/** instantes-chave (s), tirados do words.json */
export const T = {
  nao: 13.5, vou: 15.62, apaga: 22.36, muda: 23.38, fecha: 24.44, acertou: 27.04, reacao: 27.54, nada: 32.44,
  poste: 36.44, alto: 37.88, baixo: 39.94, enorme: 42.7, moeda: 45.9, salario: 51.72, sai: 54.56, volta: 55.72,
  real: 57.74, curva: 58.56, padaria: 62.56, acai: 63.32, barbeiro: 64.64, costureira: 66.2, quatro: 68.44,
  marica: 72.14, mumbuca: 76.24, dois: 77.16, tecido: 81.22, gas: 82.16, remedio: 82.7, zero: 86.24, palmas: 87.64,
  sumindo: 92.06, cartao: 94.84, imprime: 97.92, primeiro: 104.92, real1: 107.66, cofre: 108.48, umPorUm: 109.12,
  trocar: 110.6, segundo: 112.0, junto: 116.36, barato: 118.48, emCurva: 120.44, terceiro: 121.28, celular: 123.14,
  aplicativo: 126.3, saldo: 129.44, dobro: 134.58, pagou: 136.02, computador: 138.88, senha: 140.44, tem: 142.08,
  dono: 146.2, voce: 147.54, quatroMeia: 154.96, segundoAndar: 156.34, outroLado: 157.64, centro: 159.62, conta: 162.02, cinco: 163.0,
};

// ---------------- estado do mundo por quadro ----------------
/** tampa da caixa das Curvas (0 fechada .. 1 aberta) */
export const lidAt = (f: number) => { const t = f / FPS; return t < 45.3 ? 0 : smooth((t - 45.3) / 0.7); };
/** elevação do sol no fim de tarde (graus): a sombra do poste cresce até ficar igual à da foto */
export const sunElevAt = (f: number) => { const t = f / FPS; return lerp(34, 17, smooth((t - 152.2) / 2.9)); };
/** cortina do segundo andar do outro lado da rua (0 parada .. 1 balançando) */
export const curtainAt = (f: number) => { const t = f / FPS; return t < 157.6 ? 0 : Math.sin((t - 157.6) * 5.5) * Math.exp(-(t - 157.6) * 0.9); };
/** panfleto "Baixe a Curva" nos postes: só depois que a Curva vira aplicativo */
export const flyerOn = (f: number) => f >= S(121.0);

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
const L = (v: V3) => ox("lan", v), R = (v: V3) => ox("rua", v), E = (v: V3) => ox("escritorio", v), P = (v: V3) => ox("palco", v);

// ---------------- lugares (usados pela câmera, pelo elenco e pelo mundo) ----------------
/** a foto da janela (A4 em pé) pregada na parede de prints da lan house */
export const PHOTO: V3 = [-1.7, 1.66, -2.95];
export const PHOTO_W = 0.21, PHOTO_H = 0.30;
export const IVOU_LAN: V3 = [-1.15, 0, -1.75];   // o Ivou diante da parede de prints
export const NARA_LAN: V3 = [-0.25, 0, -1.55];
export const TABLE = { x0: 0.2, x1: 1.6, z0: -1.6, z1: -0.95, h: 0.78 }; // mesa do meio
export const BOX: V3 = [0.62, TABLE.h, -1.28];   // caixa das Curvas na mesa
export const SAFE = { x0: 1.62, x1: 2.22, z0: -2.9, z1: -2.38, h: 0.72 }; // cofre (a impressora fica em cima)
export const SERVER = { x0: 2.45, x1: 3.35, z0: -2.95, z1: -2.35, h: 0.75 }; // mesa do servidor
export const SCREEN: V3 = [2.9, 1.08, -2.8];      // monitor do servidor (centro)
/** rua: fachadas de trás em z=-4 (lojas e a casa do Ivou), calçada até z=-2.2; do outro lado, calçada a partir de z=4.2 e fachadas em z=6 */
export const SHOPS = [
  { key: "padaria", x0: 92.4, x1: 96.0, col: "#f3d36b", sign: "PADARIA PÃO QUENTE" },
  { key: "acai", x0: 96.2, x1: 99.0, col: "#8a4a9c", sign: "AÇAÍ DA RUA" },
  { key: "barbearia", x0: 99.2, x1: 102.0, col: "#3f7fbf", sign: "BARBEARIA" },
  { key: "costura", x0: 102.2, x1: 105.0, col: "#e89aa8", sign: "COSTURA" },
  { key: "lan", x0: 105.2, x1: 109.0, col: "#5aa36b", sign: "LAN HOUSE" },
] as const;
export const HOUSE = { x0: 109.3, x1: 114.2, win: 111.8 };       // casa do Ivou (janela do quarto no térreo)
export const POSTE: V3 = [110.6, 0.12, -2.55];                   // o poste da foto
export const POSTE2: V3 = [100.9, 0.12, -2.55];                  // poste da barbearia
export const SPY = { x0: 110.0, x1: 114.0, win: 112.0, y0: 3.55, y1: 4.75 }; // prédio do outro lado: janela do 2º andar
export const STALL: V3 = [107.0, 0.12, -3.05];                   // banquinha da troca, na frente da lan house
export const VAN: V3 = [111.5, 0, -0.9];
/** x de quem atende cada loja, na calçada em frente */
export const KEEPER: Record<string, number> = { padaria: 95.2, acai: 97.6, barbearia: 100.2, costura: 103.4 };
export const KZ = -3.05; // z da calçada onde o pessoal fica
/** carrinho (plano 19): x ao longo da rua */
export const cartX = (f: number) => lerp(97.0, 104.2, smooth((f / FPS - 112.4) / 7.2));
/** escritório: janela grande na parede da esquerda (x = 197) */
export const VER: V3 = [198.35, 0, -0.75];

const CAMS: Record<number, Key[]> = {
  1: [{ f: 0, s: (f) => dolly(L([-1.62, 1.6, -1.3]), L([-1.7, 1.66, -2.32]), L([-1.66, 1.62, -2.95]), L([-1.7, 1.66, -2.95]), f, 0, S(3.0), { fov: 40, roll: 0.01 }) }],
  2: [{ f: S(3.3), s: (f) => creep(L([-1.1, 1.42, -2.95]), L([-1.15, 1.40, -1.75]), f, S(3.3), 0.002, { fov: 44 }) }],
  3: [{ f: S(5.75), s: (f) => creep(L([1.2, 1.5, -0.35]), L([-1.4, 1.3, -2.2]), f, S(5.75), 0.0018, { fov: 46 }) }],
  4: [{ f: S(12.45), s: (f) => creep(L([-1.12, 1.44, -3.0]), L([-1.15, 1.40, -1.75]), f, S(12.45), 0.0012, { fov: 46 }) }],
  5: [{ f: S(17.4), s: () => ({ pos: P([0, 1.5, 4]), look: P([0, 1.5, 0]), fov: 40 }) }],
  6: [{ f: S(29.9), s: (f) => creep(L([-0.65, 1.45, 1.6]), L([-0.7, 1.15, -1.7]), f, S(29.9), 0.0016, { fov: 44 }) }],
  7: [{ f: S(33.6), s: (f) => creep(L([-1.7, 1.66, -2.4]), L([-1.7, 1.66, -2.95]), f, S(33.6), 0.002, { fov: 40 }) }],
  8: [{ f: S(37.4), s: () => ({ pos: P([0, 1.5, 4]), look: P([0, 1.5, 0]), fov: 40 }) }],
  9: [
    { f: S(43.9), s: (f) => creep(L([0.95, 1.55, 0.9]), L([0.9, 1.0, -1.6]), f, S(43.9), 0.0015, { fov: 46 }) },
    { f: S(45.3), dur: 36, s: (f) => creep(L([0.72, 1.5, -0.15]), L([0.62, 0.95, -1.4]), f, S(45.3), 0.0015, { fov: 44 }) },
  ],
  10: [{ f: S(51.0), s: () => ({ pos: P([0, 1.5, 4]), look: P([0, 1.5, 0]), fov: 40 }) }],
  11: [{ f: S(56.1), s: (f) => creep(R([7.4, 1.45, 0.4]), R([7.0, 1.15, -3.2]), f, S(56.1), 0.0018, { fov: 44 }) }],
  12: [{ f: S(61.3), s: (f) => dolly(R([-5.4, 1.55, 1.6]), R([3.8, 1.55, 1.6]), R([-5.2, 1.2, -3.2]), R([3.6, 1.2, -3.2]), f, S(62.1), S(67.0), { fov: 46 }) },
    { f: S(67.3), dur: 40, s: (f) => creep(R([-1.5, 2.6, 6.0]), R([-1.5, 1.3, -3.0]), f, S(67.3), 0.0012, { fov: 56 }) }],
  13: [{ f: S(70.3), s: () => ({ pos: P([0, 1.5, 4]), look: P([0, 1.5, 0]), fov: 40 }) }],
  14: [{ f: S(80.3), s: (f) => creep(R([3.3, 1.5, 1.6]), R([4.0, 1.15, -2.8]), f, S(80.3), 0.0015, { fov: 46 }) }],
  15: [{ f: S(86.7), s: () => ({ pos: P([0, 1.5, 4]), look: P([0, 1.5, 0]), fov: 40 }) }],
  16: [{ f: S(95.6), s: (f) => creep(L([1.45, 1.45, 1.2]), L([1.45, 1.1, -2.0]), f, S(95.6), 0.0018, { fov: 44 }) }],
  17: [{ f: S(100.6), s: (f) => creep(L([0.95, 1.65, -0.05]), L([1.0, 0.95, -1.5]), f, S(100.6), 0.0025, { fov: 42 }) }],
  18: [{ f: S(104.9), s: (f) => creep(L([1.9, 1.2, -1.15]), L([1.92, 0.88, -2.65]), f, S(104.9), 0.0012, { fov: 42 }) }],
  19: [{ f: S(112.0), s: (f) => { const x = cartX(f); return { pos: [x - 0.35, 1.4, 3.4] as V3, look: [x - 0.35, 0.95, -1.4] as V3, fov: 44 }; } }],
  20: [{ f: S(121.0), s: (f) => creep(R([0.4, 1.5, 1.2]), R([0.6, 1.4, -2.8]), f, S(121.0), 0.0016, { fov: 46 }) }],
  21: [{ f: S(127.3), s: (f) => creep(R([7.2, 1.5, 0.8]), R([7.0, 1.2, -3.2]), f, S(127.3), 0.0012, { fov: 46 }) }],
  22: [{ f: S(132.5), s: (f) => dolly(R([-5.2, 1.6, 1.5]), R([6.6, 1.55, 0.9]), R([-5.4, 1.15, -3.2]), R([7.0, 1.15, -3.2]), f, S(134.5), S(136.4), { fov: 46 }) }],
  23: [{ f: S(136.9), s: (f) => creep(L([2.55, 1.25, -1.75]), L([2.9, 1.05, -2.8]), f, S(136.9), 0.0028, { fov: 40 }) }],
  24: [{ f: S(142.9), s: (f) => creep(L([2.0, 1.58, -0.75]), L([2.35, 1.52, -1.95]), f, S(142.9), 0.003, { fov: 36, roll: -0.015 }) }],
  25: [{ f: S(147.3), s: (f) => creep(L([2.35, 1.5, -0.55]), L([2.35, 1.42, -1.95]), f, S(147.3), 0.002, { fov: 40 }) }],
  26: [
    { f: S(151.9), s: (f) => creep(R([8.2, 1.1, 1.4]), R([11.6, 0.15, -2.4]), f, S(151.9), 0.001, { fov: 50 }) },
    { f: S(156.0), dur: 46, s: (f) => creep(R([11.7, 2.3, -1.3]), R([12.0, 4.15, 6.0]), f, S(156.0), 0.0035, { fov: 40 }) },
  ],
  27: [
    { f: S(159.0), s: (f) => creep(E([0.9, 1.55, 1.9]), E([-1.7, 1.35, -1.4]), f, S(159.0), 0.0015, { fov: 48 }) },
    { f: S(162.0), dur: 60, s: (f) => creep(E([-1.0, 1.5, 0.75]), E([-1.62, 1.42, -0.75]), f, S(162.0), 0.0014, { fov: 36 }) },
  ],
};

export const camAt = (id: number, f: number): Cam => run(CAMS[id], f);

/** desfoque (cInf em px a 1080; só closes) */
export const dofFor = (id: number): number => {
  if ([2, 4, 24, 25].includes(id)) return 12;
  if ([1, 7, 17, 18, 23].includes(id)) return 7;
  if (id === 27) return 9;
  return 0;
};
