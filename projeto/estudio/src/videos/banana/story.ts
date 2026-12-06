// "Banana é radioativa?" (teste @Rickidiculo, 06/12/2026). 2D em mundo 3D: cozinha de casa de dia.
// Tempos vêm da narração (projeto/teste-banana/words.json, voz Mário, sem emoções, 13,38 s).
// Cenas:
//  1 gancho: close no rapaz com a banana na boca; ele congela de boca aberta     "Essa banana é radioativa. Sério!"
//  2 lupa: potássio dentro da banana, um ou outro pisca verde                   "Ela tem potássio, e um tiquinho dele solta radiação."
//  3 aberto: ele olha o próprio corpo; ao lado surge o monte de 300 bananas     "Mas calma: dentro do seu corpo... trezentas bananas."
//  4 médio: olha a banana, olha a câmera, dá de ombros e morde                  "E aí, tá com medo da banana… ou de você?"
export const FPS = 30;
export const TOTAL = 426; // 14,2 s (voz até 13,38 s + respiro)
export type V3 = [number, number, number];

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };

/** instantes da narração (s) */
export const T = {
  radio: 0.766, serio: 1.776, ela: 2.461, potassio: 2.844, tiquinho: 3.796, radiacao: 5.05,
  mas: 6.026, corpo: 7.686, potassio2: 8.324, trezentas: 9.265, bananas: 9.88, e: 10.553, medo: 11.343,
  banana: 11.738, ou: 12.446, voce: 12.759, fim: 13.375,
};

export type ShotDef = { id: number; a: number; b: number; lupa?: boolean; capY: number };
/** capY = altura do centro da legenda (fração da tela, sempre entre .10 e .62) */
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 72, capY: 0.12 },
  { id: 2, a: 72, b: 178, lupa: true, capY: 0.6 },
  { id: 3, a: 178, b: 318, capY: 0.125 },
  { id: 4, a: 318, b: TOTAL, capY: 0.125 },
];
export const FLASH_AT = 72;
export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];

// ---------------- lugares (metros) ----------------
/** o rapaz fica na frente da pia; o monte de bananas à esquerda dele (lado da geladeira) */
export const BOY: V3 = [-0.8, 0, 0.42];
export const PILE: V3 = [-1.45, 0, 0.5];
/** monte: 300 bananas (~36 kg, ~19 cm cada) ficam num monte de ~0,6 m de altura por ~0,85 m de largura */
export const PILE_H = 0.62, PILE_W = 0.85;
export const PILE_A = 238, PILE_B = 296; // quadros em que as bananas vão caindo no monte ("corpo" .. "trezentas")
export const pileAt = (f: number) => Math.round(300 * clamp01((f - PILE_A) / (PILE_B - PILE_A)));

// ---------------- câmera ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
type Shot = Partial<Cam> & { pos: V3; look: V3 };
type Key = { f: number; dur?: number; cut?: boolean; s: (f: number) => Shot };
const mix = (a: Cam, b: Cam, k: number): Cam => ({
  pos: a.pos.map((v, i) => v + (b.pos[i] - v) * k) as V3, look: a.look.map((v, i) => v + (b.look[i] - v) * k) as V3,
  fov: a.fov + (b.fov - a.fov) * k, roll: a.roll + (b.roll - a.roll) * k,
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
/** toda espera avança devagar: zoom lento (a lente fica parada) */
const creep = (pos: V3, look: V3, f: number, f0: number, rate = 0.0025, rest: Partial<Cam> = {}): Shot => {
  const k = Math.exp(-rate * Math.max(0, f - f0)), fov = rest.fov ?? 40;
  return { pos, look, ...rest, fov: (360 / Math.PI) * Math.atan(Math.tan((fov * Math.PI) / 360) * k) };
};
const [bx, , bz] = BOY;
/** altura da boca/banana no close (o rapaz tem ~1,75 m) */
export const MOUTH_Y = 1.42;
/** altura da banana na mão, na frente do peito */
export const BAN_Y = 1.1;
const CAMS: Record<number, Key[]> = {
  // gancho: começa no rosto e avança rápido até a banana
  1: [
    { f: 0, s: (f) => creep([bx + 0.03, 1.38, bz + 1.2], [bx + 0.03, 1.33, bz], f, 0, 0.002, { fov: 34, roll: 0.01 }) },
    { f: 24, dur: 26, s: (f) => creep([bx + 0.06, BAN_Y + 0.2, bz + 1.05], [bx + 0.05, BAN_Y + 0.18, bz], f, 24, 0.002, { fov: 34, roll: 0.012 }) },
  ],
  // atrás da lupa: banana de perto, bem desfocada
  2: [{ f: 72, s: (f) => creep([bx + 0.06, BAN_Y + 0.2, bz + 1.0], [bx + 0.05, BAN_Y + 0.18, bz], f, 72, 0.0015, { fov: 34 }) }],
  // aberto: recua para caber o rapaz e o monte inteiro, e sobe um pouco quando o monte cresce
  3: [
    { f: 178, s: (f) => creep([-0.92, 1.38, 2.7], [-0.84, 1.05, 0.4], f, 178, 0.0008, { fov: 44, roll: -0.008 }) },
    { f: 198, dur: 40, s: (f) => creep([-1.16, 1.45, 3.95], [-1.16, 0.86, 0.4], f, 226, 0.0006, { fov: 44 }) },
  ],
  // médio: o rapaz e a beirada do monte; avança devagar até o rosto na pergunta
  4: [
    { f: 318, s: (f) => creep([-1.0, 1.32, 2.75], [-1.02, 1.0, 0.4], f, 318, 0.0016, { fov: 44, roll: 0.006 }) },
    { f: 372, dur: 30, s: (f) => creep([-0.84, 1.36, 1.95], [-0.82, 1.22, 0.42], f, 372, 0.0016, { fov: 42 }) },
  ],
};
/** tremidas de impacto: troca de lado todo quadro e some em 7 quadros */
const KICKS = [Math.round(T.serio * FPS)];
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

// ---------------- desfoque por batida (cInf em px a 1080; 0 = nítido) ----------------
export type Dof = { f: number; dur?: number; cInf: number; focus?: () => V3 };
const FACE: V3 = [bx, MOUTH_Y, bz];
const BAN: V3 = [bx + 0.06, BAN_Y, bz];
export const DOF: Dof[] = [
  { f: 0, cInf: 10, focus: () => BAN },       // close: cozinha desfocada atrás
  { f: 72, cInf: 14, focus: () => BAN },     // atrás da lupa: bem desfocado
  { f: 178, cInf: 0 },                        // plano aberto nítido
  { f: 372, dur: 30, cInf: 5, focus: () => FACE }, // fecha no rosto na pergunta: desfoque leve
];
export const dofAt = (f: number) => {
  let i = 0; while (i + 1 < DOF.length && f >= DOF[i + 1].f) i++;
  const d = DOF[i], p = DOF[Math.max(0, i - 1)];
  const k = d.dur ? Math.min(1, (f - d.f) / d.dur) : 1;
  return { cInf: p.cInf + (d.cInf - p.cInf) * k, focus: d.focus };
};
