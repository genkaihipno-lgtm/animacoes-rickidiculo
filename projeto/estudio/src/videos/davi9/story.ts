// Davi parte 9 "Sem limite" (@Rickidiculo, 06/12/2026). 2D em mundo 3D, boneco de papel recortado.
// Tempos da narração: davi9/words.json (voz Mário, 239,9 s). Roteiro: projeto/davi-parte9/ROTEIRO.md.
// Cenários num mundo só: RUA x=0, SALA x=100, GARAGEM x=200, SUBSOLO x=300, LABORATÓRIO x=400.
export const FPS = 30;
export const TOTAL = 7230; // 241 s
export type V3 = [number, number, number];

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
export const S = (t: number) => Math.round(t * FPS); // segundos -> quadro
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const lerp3 = (a: V3, b: V3, k: number): V3 => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];

export type SetId = "rua" | "sala" | "garagem" | "subsolo" | "lab";
export const SET_X: Record<SetId, number> = { rua: 0, sala: 100, garagem: 200, subsolo: 300, lab: 400 };

/** inserts 2D do overlay (ciência, celular, lupa, HUD) */
export type Ins = "recap" | "lupaMosca" | "heart" | "crack" | "vidro" | "harvard" | "celMae" | "drone" | "emg" | "terra" | "celAmigo" | "maos"
  | "japao" | "celAndroide" | "alarme" | "radio" | "lupaAlca" | "lupaCopia" | "fala" | "lupaVazia" | "rec" | "lupaFinal" | "pergunta";
export type ShotDef = { id: number; a: number; b: number; set: SetId; capY: number; ins?: Ins; teal?: boolean; gray?: boolean };

const sh = (id: number, t0: number, t1: number, set: SetId, capY: number, ins?: Ins, extra: Partial<ShotDef> = {}): ShotDef =>
  ({ id, a: S(t0), b: S(t1), set, capY, ...(ins ? { ins } : {}), ...extra });
/** capY = centro da legenda (fração da altura, sempre entre .10 e .62) */
export const SHOTS: ShotDef[] = [
  // ---- fuga ----
  sh(1, 0, 2.5, "rua", 0.13),                        // Davi corre na calçada (travelling)
  sh(2, 2.5, 6.6, "rua", 0.13),                      // por cima do ombro: os três aparecem sob os postes
  sh(3, 6.6, 9.2, "rua", 0.13, "recap"),             // close correndo + lembranças (micro-ondas, drone, 3:17)
  sh(4, 9.2, 11.8, "rua", 0.13, "lupaMosca"),        // professor com a mosca nos dedos
  sh(5, 11.8, 15.4, "sala", 0.13, "heart"),          // porta batida, coração a 180
  // ---- a quebra ----
  sh(6, 15.4, 18.7, "sala", 0.13, "crack"),          // close no escuro: "quebrou"
  sh(7, 18.7, 27.4, "sala", 0.13, "vidro"),          // a placa "AINDA NÃO DÁ" estilhaça
  sh(8, 27.4, 31.6, "sala", 0.13),                   // transformação (órbita): olhos e cabelo
  sh(9, 31.6, 40.6, "sala", 0.13, "harvard"),        // ratos de Harvard
  sh(10, 40.6, 46.5, "sala", 0.13, "celMae"),        // recado da mãe + saldo
  // ---- as invenções ----
  sh(11, 46.5, 54.6, "garagem", 0.13),               // paredes que giram
  sh(12, 54.6, 61.7, "subsolo", 0.13),               // química e exaustor
  sh(13, 61.7, 68.3, "rua", 0.13, "drone"),          // janelas de aço + casa some pros drones
  sh(14, 68.3, 70.6, "subsolo", 0.13),               // "ele mesmo"
  sh(15, 70.6, 76.5, "subsolo", 0.13, "emg"),        // eletricidade do músculo
  sh(16, 76.5, 80.3, "subsolo", 0.13),               // braço biônico
  sh(17, 80.3, 82.0, "subsolo", 0.13),               // lâminas
  sh(18, 82.0, 84.3, "subsolo", 0.13),               // campo de força
  sh(19, 84.3, 88.2, "subsolo", 0.13, "terra"),      // campo magnético da Terra
  // ---- prós ----
  sh(20, 88.2, 90.4, "rua", 0.13),                   // ninguém entra sem ele saber
  sh(21, 90.4, 91.7, "rua", 0.13),                   // ninguém escuta (sinal bate na casa)
  sh(22, 91.7, 93.1, "garagem", 0.13),               // nada atinge ele
  sh(23, 93.1, 95.6, "subsolo", 0.13),               // tudo que imagina, constrói
  // ---- contras ----
  sh(24, 95.6, 99.0, "subsolo", 0.13),               // não dormiu
  sh(25, 99.0, 100.5, "subsolo", 0.13, "celAmigo"),  // não respondeu o amigo
  sh(26, 100.5, 102.1, "garagem", 0.13),             // levanta um carro
  sh(27, 102.1, 104.0, "garagem", 0.13, "maos"),     // não sente o calor de uma mão
  sh(28, 104.0, 106.8, "rua", 0.13),                 // lá fora, estranhavam o sumiço
  // ---- o androide ----
  sh(29, 106.8, 111.5, "subsolo", 0.13),             // "fez outro Davi"
  sh(30, 111.5, 118.9, "subsolo", 0.13, "japao"),    // rosto de robô com pele (Tóquio 2024)
  sh(31, 118.9, 126.4, "subsolo", 0.13),             // pele + esqueleto + cérebro
  sh(32, 126.4, 129.6, "subsolo", 0.13),             // o Davi de antes
  sh(33, 129.6, 131.5, "lab", 0.13),                 // androide na faculdade
  sh(34, 131.5, 133.2, "lab", 0.13, "celAndroide"),  // responde o amigo, atende a mãe
  sh(35, 133.2, 137.6, "subsolo", 0.13),             // Davi assiste pela tela e inventa
  sh(36, 137.6, 141.6, "sala", 0.13, "alarme"),      // o alarme
  // ---- a visita ----
  sh(37, 141.6, 148.2, "rua", 0.13),                 // campainha
  sh(38, 148.2, 153.6, "rua", 0.13),                 // o androide abre e fecha a porta
  sh(39, 153.6, 158.4, "subsolo", 0.13),             // Davi assiste pela tela
  sh(40, 158.4, 161.2, "subsolo", 0.13, "alarme"),   // alarme disparou
  sh(41, 161.2, 169.7, "subsolo", 0.13, "radio"),    // detector de escuta
  sh(42, 169.7, 171.7, "sala", 0.13),                // o zumbido vinha da mochila
  // ---- o plot ----
  sh(43, 171.7, 179.6, "subsolo", 0.13, "lupaAlca"), // zoom: mosca costurada na alça
  sh(44, 179.6, 184.5, "lab", 0.13, "lupaCopia", { teal: true }), // professor copiou (lembrança)
  sh(45, 184.5, 190.0, "rua", 0.13, "fala"),         // "Pronto, professor. Tá lá dentro."
  sh(46, 190.0, 195.9, "rua", 0.13),                 // o professor e os dois
  // ---- consequências ----
  sh(47, 195.9, 200.0, "subsolo", 0.13),             // pegou a traição na hora
  sh(48, 200.0, 202.8, "subsolo", 0.13),             // sabe quem tá do lado de quem
  sh(49, 202.8, 205.7, "rua", 0.13),                 // professor nem desconfia
  sh(50, 205.7, 207.5, "rua", 0.13, undefined, { gray: true }), // mas foi o androide que abriu a porta
  sh(51, 207.5, 214.1, "subsolo", 0.13, "lupaVazia"),// a alça vazia
  sh(52, 214.1, 218.6, "rua", 0.13),                 // as duas pessoas... do outro lado
  // ---- final ----
  sh(53, 218.6, 224.5, "rua", 0.13, "rec"),          // a casa-cofre não deixa sinal sair
  sh(54, 224.5, 231.8, "sala", 0.13, "lupaFinal"),   // em algum lugar da casa: 5 mm
  sh(55, 231.8, TOTAL / FPS, "subsolo", 0.13, "pergunta"), // e você?
];
export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];
export const shotById = (id: number) => SHOTS.find((s) => s.id === id)!;

/** instantes-chave (s) */
export const T = {
  amigo: 3.5, garota: 4.4, professor: 5.6, mosca: 9.7, porta: 12.1, coracao: 12.9, quebrou: 17.26, da: 26.76,
  olhos: 28.3, cabelo: 29.9, botao: 49.2, ferramenta: 50.5, outro: 51.96, exaustor: 57.0, botaoCasa: 64.3, aco: 65.88, some: 66.9,
  mao: 79.6, laminas: 80.34, campo: 82.98, carro: 101.4, outroDavi: 110.0, colou: 122.04, cerebro: 124.6, castanho: 126.48,
  alarme1: 140.16, campainha: 143.1, abriu: 148.4, sorriu: 151.5, fechou: 152.5, alarme2: 159.34, zoom: 172.2,
  pronto: 187.9, vilao: 190.88, vazia: 210.6, zumbido: 229.48, voce: 231.88, segue: 238.62,
};

// ---------------- estado do mundo por quadro ----------------
/** porta da frente da casa (rua) e da sala: 0 fechada .. 1 aberta */
export const doorAt = (f: number) => {
  const t = f / FPS;
  if (t >= 11.6 && t < 12.3) return t < 11.95 ? smooth((t - 11.6) / 0.25) : 1 - smooth((t - 12.0) / 0.12); // entra e bate
  if (t >= T.abriu && t < 153) return t < T.fechou ? smooth((t - T.abriu) / 0.5) * 0.85 : 0.85 * (1 - smooth((t - T.fechou) / 0.35));
  if (t >= 205.7 && t < 207.5) return smooth((t - 205.8) / 0.5) * 0.85; // replay
  return 0;
};
/** janelas de aço (0 abertas em cima .. 1 fechadas) */
export const shutterAt = (f: number) => { const t = f / FPS; return t < 61 ? 0 : smooth((t - T.aco + 0.1) / 0.9); };
/** casa sumindo pros drones (só no plano 13: 1 = invisível) */
export const cloakAt = (f: number) => { const t = f / FPS; return t < T.some || t > 68.3 ? 0 : smooth((t - T.some) / 0.6) * 0.82; };
/** paredes giratórias da garagem: ângulo (rad). 0 = ferramentas pra frente, PI = invenções */
export const panelAt = (f: number) => {
  const t = f / FPS;
  if (t < T.botao + 0.15) return 0;
  if (t < T.ferramenta + 0.1) return Math.PI * 2 * glide((t - T.botao - 0.15) / (T.ferramenta - T.botao - 0.05)); // volta inteira
  if (t < T.outro) return 0;
  return Math.PI * glide((t - T.outro) / 0.85);
};
/** fases do androide no tubo: 0 vazio, 1 esqueleto, 2 com pele, 3 cérebro aceso, 4 olhos abertos */
export const podAt = (f: number) => {
  const t = f / FPS;
  if (t < T.outroDavi - 0.2) return 0;
  if (t < T.colou) return 1;
  if (t < T.cerebro) return 2;
  if (t < T.castanho - 0.1) return 3;
  return 4;
};

// ---------------- câmera ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
type Shot = Partial<Cam> & { pos: V3; look: V3 };
type Key = { f: number; dur?: number; cut?: boolean; s: (f: number) => Shot };
const mix = (a: Cam, b: Cam, k: number): Cam => ({
  pos: lerp3(a.pos, b.pos, k), look: lerp3(a.look, b.look, k), fov: lerp(a.fov, b.fov, k), roll: lerp(a.roll, b.roll, k),
});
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
/** câmera que anda (dolly) de a até b entre f0 e f1 */
const dolly = (p0: V3, p1: V3, l0: V3, l1: V3, f: number, f0: number, f1: number, rest: Partial<Cam> = {}): Shot => {
  const k = glide((f - f0) / (f1 - f0));
  return { pos: lerp3(p0, p1, k), look: lerp3(l0, l1, k), ...rest };
};
const X = SET_X;
const ox = (set: SetId, v: V3): V3 => [v[0] + X[set], v[1], v[2]];

// posições usadas pela câmera E pelo elenco
export const DAVI_RUN = (f: number) => -17 + 5.2 * (f / FPS); // x do Davi correndo na calçada (z = 1.9)
export const DAVI_RUN3 = (f: number) => -9 + 3.2 * ((f - S(6.6)) / FPS); // plano 3 (close, mais perto da casa)
export const SEAT: V3 = [300.2, 0, -2.0]; // Davi em frente às telas do subsolo
export const POD: V3 = [297.4, 0, -2.0];  // tubo do androide
export const BENCH: V3 = [302.6, 0, -2.3]; // bancada de química

const CAMS: Record<number, Key[]> = {
  1: [{ f: 0, s: (f) => { const x = DAVI_RUN(f); return { pos: [x + 0.5, 1.3, 5.3], look: [x + 0.25, 1.05, 1.9], fov: 38 }; } }],
  2: [{ f: S(2.5), s: (f) => creep([-1.7, 1.62, 3.25], [-22, 1.25, 2.2], f, S(2.5), 0.0035, { fov: 34, roll: -0.02 }) }],
  3: [{ f: S(6.6), s: (f) => { const x = DAVI_RUN3(f); return { pos: [x + 0.08, 1.62, 3.4], look: [x + 0.02, 1.58, 1.9], fov: 34 }; } }],
  4: [{ f: S(9.2), s: (f) => creep([-21.2, 1.75, 5.1], [-22.6, 1.62, 3.4], f, S(9.2), 0.004, { fov: 34, roll: 0.03 }) }],
  5: [
    { f: S(11.8), s: (f) => creep(ox("sala", [0.9, 1.45, 1.4]), ox("sala", [0, 1.25, -2.6]), f, S(11.8), 0.002, { fov: 42 }) },
    { f: S(12.9), dur: 60, s: (f) => creep(ox("sala", [0.5, 1.5, 0.3]), ox("sala", [0, 1.4, -2.6]), f, S(12.9), 0.0025, { fov: 40 }) },
  ],
  6: [{ f: S(15.4), s: (f) => creep(ox("sala", [0.22, 1.62, -1.25]), ox("sala", [0, 1.56, -2.55]), f, S(15.4), 0.003, { fov: 36, roll: 0.02 }) }],
  7: [{ f: S(18.7), s: (f) => creep(ox("sala", [0, 1.45, 3.0]), ox("sala", [0, 1.15, -0.6]), f, S(18.7), 0.0018, { fov: 44 }) }],
  8: [{ f: S(27.4), s: (f) => {
    const a = -0.9 + 1.4 * glide((f - S(27.4)) / S(4.2)), r = 1.55, c = ox("sala", [0, 1.52, -0.6]);
    return { pos: [c[0] + Math.sin(a) * r, 1.6 - 0.15 * Math.sin(a), c[2] + Math.cos(a) * r], look: c, fov: 34 };
  } }],
  9: [{ f: S(31.6), s: (f) => creep(ox("sala", [0.3, 1.58, 0.7]), ox("sala", [0, 1.5, -0.6]), f, S(31.6), 0.001, { fov: 36 }) }],
  10: [{ f: S(40.6), s: (f) => creep(ox("sala", [1.6, 1.5, 2.3]), ox("sala", [1.5, 1.3, -1.0]), f, S(40.6), 0.0018, { fov: 40 }) }],
  11: [
    { f: S(46.5), s: (f) => creep(ox("garagem", [0.2, 1.7, 4.6]), ox("garagem", [-0.1, 1.35, -3]), f, S(46.5), 0.0012, { fov: 52 }) },
    { f: S(51.8), dur: 40, s: (f) => creep(ox("garagem", [0.1, 1.55, 2.6]), ox("garagem", [0, 1.45, -3.3]), f, S(51.8), 0.0015, { fov: 50 }) },
  ],
  12: [{ f: S(54.6), s: (f) => dolly(ox("subsolo", [-2.6, 2.35, 2.6]), ox("subsolo", [0.2, 1.55, 1.2]), ox("subsolo", [0.5, 0.9, -1]), ox("subsolo", [2.6, 1.25, -2.4]), f, S(54.6), S(58.5), { fov: 46 }) }],
  13: [
    { f: S(61.7), s: (f) => creep([0.6, 1.5, 14.5], [0, 2.0, -4], f, S(61.7), 0.0015, { fov: 44 }) },
    { f: S(66.4), dur: 30, s: (f) => creep([0, 9.5, 18], [0, 1.4, -4], f, S(66.4), 0.002, { fov: 44 }) },
  ],
  14: [{ f: S(68.3), s: (f) => creep(ox("subsolo", [0.95, 1.5, 0.3]), ox("subsolo", [0.1, 1.35, -1.6]), f, S(68.3), 0.003, { fov: 38 }) }],
  15: [{ f: S(70.6), s: (f) => creep(ox("subsolo", [0.9, 1.5, 0.6]), ox("subsolo", [0.1, 1.35, -1.6]), f, S(70.6), 0.0008, { fov: 40 }) }],
  16: [{ f: S(76.5), s: (f) => creep(ox("subsolo", [-0.4, 1.35, 1.6]), ox("subsolo", [0.1, 1.25, -1.6]), f, S(76.5), 0.0025, { fov: 42, roll: -0.02 }) }],
  17: [{ f: S(80.3), s: (f) => creep(ox("subsolo", [0.95, 1.4, -0.85]), ox("subsolo", [0.42, 1.38, -2.0]), f, S(80.3), 0.004, { fov: 40, roll: 0.04 }) }],
  18: [{ f: S(82.0), s: (f) => creep(ox("subsolo", [0.1, 1.4, 1.5]), ox("subsolo", [0.1, 1.25, -1.6]), f, S(82.0), 0.0025, { fov: 44 }) }],
  19: [{ f: S(84.3), s: (f) => creep(ox("subsolo", [0.1, 1.4, 1.5]), ox("subsolo", [0.1, 1.25, -1.6]), f, S(84.3), 0.0008, { fov: 44 }) }],
  20: [{ f: S(88.2), s: (f) => creep([-3.6, 1.7, 6.5], [-0.5, 2.0, -2.5], f, S(88.2), 0.0035, { fov: 42 }) }],
  21: [{ f: S(90.4), s: (f) => creep([5.5, 6.5, 16], [0, 2.4, -5], f, S(90.4), 0.003, { fov: 46 }) }],
  22: [{ f: S(91.7), s: (f) => creep(ox("garagem", [-1.2, 1.45, 3.2]), ox("garagem", [-0.6, 1.25, -0.2]), f, S(91.7), 0.003, { fov: 46, roll: 0.02 }) }],
  23: [{ f: S(93.1), s: (f) => creep(ox("subsolo", [1.0, 1.45, 0.6]), ox("subsolo", [0.2, 1.1, -1.6]), f, S(93.1), 0.003, { fov: 42 }) }],
  24: [{ f: S(95.6), s: (f) => creep(ox("subsolo", [0.8, 1.4, 1.6]), ox("subsolo", [0.2, 1.05, -1.6]), f, S(95.6), 0.0022, { fov: 42 }) }],
  25: [{ f: S(99.0), s: (f) => creep(ox("subsolo", [0.6, 1.3, 0.7]), ox("subsolo", [0.2, 1.0, -1.6]), f, S(99.0), 0.002, { fov: 40 }) }],
  26: [{ f: S(100.5), s: (f) => creep(ox("garagem", [-2.3, 1.1, -0.2]), ox("garagem", [2.0, 1.05, -0.4]), f, S(100.5), 0.004, { fov: 50, roll: -0.03 }) }],
  27: [{ f: S(102.1), s: (f) => creep(ox("garagem", [0.6, 1.5, 0.2]), ox("garagem", [2.2, 1.45, -0.95]), f, S(102.1), 0.0015, { fov: 40 }) }],
  28: [{ f: S(104.0), s: (f) => creep([4.4, 1.5, 6.6], [1.2, 1.5, -1.5], f, S(104.0), 0.0025, { fov: 42 }) }],
  29: [
    { f: S(106.8), s: (f) => creep(ox("subsolo", [0.9, 1.5, 1.2]), ox("subsolo", [0.0, 1.35, -1.4]), f, S(106.8), 0.002, { fov: 42 }) },
    { f: S(109.6), cut: true, s: (f) => creep(ox("subsolo", [-1.6, 1.5, 1.4]), ox("subsolo", [-2.1, 1.3, -1.9]), f, S(109.6), 0.003, { fov: 46 }) },
  ],
  30: [{ f: S(111.5), s: (f) => creep(ox("subsolo", [-1.6, 1.55, 1.2]), ox("subsolo", [-2.5, 1.35, -1.9]), f, S(111.5), 0.0008, { fov: 42 }) }],
  31: [
    { f: S(118.9), s: (f) => creep(ox("subsolo", [-1.2, 1.5, 1.4]), ox("subsolo", [-2.4, 1.3, -1.9]), f, S(118.9), 0.0015, { fov: 44 }) },
    { f: S(123.7), dur: 30, s: (f) => creep(ox("subsolo", [-2.35, 1.75, -0.4]), ox("subsolo", [-2.6, 1.75, -2.0]), f, S(123.7), 0.002, { fov: 40 }) },
  ],
  32: [{ f: S(126.4), s: (f) => creep(ox("subsolo", [-1.95, 1.6, 2.5]), ox("subsolo", [-1.92, 1.35, -1.8]), f, S(126.4), 0.0012, { fov: 46 }) }],
  33: [{ f: S(129.6), s: (f) => creep(ox("lab", [0.25, 1.55, 3.8]), ox("lab", [0.2, 1.25, -0.5]), f, S(129.6), 0.002, { fov: 50 }) }],
  34: [{ f: S(131.5), s: (f) => creep(ox("lab", [0.25, 1.55, 3.8]), ox("lab", [0.2, 1.25, -0.5]), f, S(131.5), 0.0008, { fov: 50 }) }],
  35: [{ f: S(133.2), s: (f) => creep(ox("subsolo", [3.0, 1.5, -0.6]), ox("subsolo", [-0.5, 1.55, -2.8]), f, S(133.2), 0.0018, { fov: 44 }) }],
  36: [{ f: S(137.6), s: (f) => creep(ox("sala", [0.6, 1.6, 1.3]), ox("sala", [1.0, 1.55, -1.1]), f, S(137.6), 0.003, { fov: 38 }) }],
  37: [
    { f: S(141.6), s: (f) => creep([5.5, 1.6, 4.4], [-0.5, 1.4, -1.6], f, S(141.6), 0.0015, { fov: 42 }) },
    { f: S(144.2), dur: 40, s: (f) => creep([3.2, 1.5, 1.6], [-0.2, 1.25, -1.3], f, S(144.2), 0.002, { fov: 40 }) },
  ],
  38: [{ f: S(148.2), s: (f) => creep([0.15, 1.55, 1.6], [0, 1.45, -2.4], f, S(148.2), 0.002, { fov: 40 }) }],
  39: [{ f: S(153.6), s: (f) => creep(ox("subsolo", [3.0, 1.55, -0.5]), ox("subsolo", [-0.5, 1.55, -2.9]), f, S(153.6), 0.003, { fov: 44 }) }],
  40: [{ f: S(158.4), s: (f) => creep(ox("subsolo", [1.5, 1.55, -0.6]), ox("subsolo", [0.25, 1.55, -2.0]), f, S(158.4), 0.004, { fov: 40, roll: 0.03 }) }],
  41: [{ f: S(161.2), s: (f) => creep(ox("subsolo", [1.5, 1.55, -0.6]), ox("subsolo", [0.25, 1.55, -2.0]), f, S(161.2), 0.0006, { fov: 40 }) }],
  42: [{ f: S(169.7), s: (f) => creep(ox("sala", [0.3, 1.25, -0.2]), ox("sala", [-0.4, 1.0, -2.0]), f, S(169.7), 0.004, { fov: 38 }) }],
  43: [{ f: S(171.7), s: (f) => creep(ox("subsolo", [2.2, 1.6, -0.9]), ox("subsolo", [0.4, 1.7, -3.3]), f, S(171.7), 0.005, { fov: 40 }) }],
  44: [{ f: S(179.6), s: (f) => creep(ox("lab", [0.35, 1.5, 1.2]), ox("lab", [0, 1.15, -0.6]), f, S(179.6), 0.003, { fov: 40 }) }],
  45: [{ f: S(184.5), s: (f) => creep([1.5, 1.4, 7.5], [-4.5, 1.35, 2.0], f, S(184.5), 0.0025, { fov: 38 }) }],
  46: [
    { f: S(190.0), s: (f) => creep([-6.5, 1.6, 7.8], [-15, 1.4, 3.2], f, S(190.0), 0.0045, { fov: 40 }) },
    { f: S(191.8), dur: 50, s: (f) => creep([-9.5, 1.55, 6.6], [-14.2, 1.4, 3.2], f, S(191.8), 0.002, { fov: 40 }) },
  ],
  47: [{ f: S(195.9), s: (f) => creep(ox("subsolo", [3.0, 1.55, -0.5]), ox("subsolo", [-0.4, 1.55, -2.9]), f, S(195.9), 0.002, { fov: 44 }) }],
  48: [{ f: S(200.0), s: (f) => creep(ox("subsolo", [1.1, 1.62, -0.95]), ox("subsolo", [0.2, 1.6, -2.0]), f, S(200.0), 0.004, { fov: 36 }) }],
  49: [{ f: S(202.8), s: (f) => { const x = -19 - 1.1 * ((f - S(202.8)) / FPS); return { pos: [x + 2.6, 1.55, 6.4], look: [x - 0.3, 1.4, 3.0], fov: 38 }; } }],
  50: [{ f: S(205.7), s: (f) => creep([0.15, 1.55, 1.6], [0, 1.45, -2.4], f, S(205.7), 0.003, { fov: 40 }) }],
  51: [{ f: S(207.5), s: (f) => creep(ox("subsolo", [2.4, 1.6, -1.0]), ox("subsolo", [0.4, 1.7, -3.3]), f, S(207.5), 0.004, { fov: 40 }) }],
  52: [{ f: S(214.1), s: (f) => creep([-12, 1.7, 8.5], [-21.5, 1.3, 3.3], f, S(214.1), 0.0018, { fov: 36 }) }],
  53: [{ f: S(218.6), s: (f) => creep([6.5, 5.0, 17], [0, 2.2, -5], f, S(218.6), 0.0015, { fov: 46 }) }],
  54: [
    { f: S(224.5), s: (f) => dolly(ox("sala", [2.6, 1.7, 2.6]), ox("sala", [-0.6, 1.6, 1.4]), ox("sala", [1.5, 1.3, -2]), ox("sala", [-2.6, 1.45, -1.6]), f, S(224.5), S(229.0), { fov: 44 }) },
    { f: S(229.0), dur: 26, s: (f) => creep(ox("sala", [-3.55, 1.6, -1.75]), ox("sala", [-3.9988, 1.575, -2.1]), f, S(229.0), 0.004, { fov: 30 }) },
  ],
  55: [{ f: S(231.8), s: (f) => creep(ox("subsolo", [1.0, 1.62, -0.85]), ox("subsolo", [0.2, 1.6, -2.0]), f, S(231.8), 0.0022, { fov: 38 }) }],
};

/** tremidas de impacto */
const KICKS = [S(T.porta), S(T.quebrou), S(T.da), S(T.laminas), S(T.carro), S(T.alarme2), S(T.vilao)];
export const kickAt = (f: number) => {
  for (const k of KICKS) { const n = f - k; if (n >= 0 && n < 7) return (n % 2 ? -1 : 1) * (1 - n / 7); }
  return 0;
};
export const camAt = (id: number, f: number): Cam => {
  const c = run(CAMS[id], f), a = kickAt(f);
  if (!a) return c;
  const d: V3 = [c.look[0] - c.pos[0], c.look[1] - c.pos[1], c.look[2] - c.pos[2]];
  const L = Math.hypot(...d), h = Math.hypot(d[0], d[2]) || 1;
  const m = (3 / 640) * Math.tan((c.fov * Math.PI) / 360) * L * a * 2.5;
  return { ...c, look: [c.look[0] - (d[2] / h) * m, c.look[1] + 0.6 * m, c.look[2] + (d[0] / h) * m], roll: c.roll + a * 0.008 };
};

// ---------------- desfoque (cInf em px a 1080; só closes e por cima do ombro) ----------------
export const dofFor = (id: number): number => {
  const close = [3, 4, 6, 8, 9, 14, 15, 17, 19, 25, 27, 30, 32, 40, 41, 42, 44, 48, 54, 55];
  const ots = [2];
  if (close.includes(id)) return [9, 15, 19, 30, 41].includes(id) ? 16 : 11;
  if (ots.includes(id)) return 9;
  return 0;
};
