// "A água que ferve sem bolha" (teste @Rickidiculo, 06/12/2026). 2D em mundo 3D: cozinha de casa à noite.
// Tempos vêm da narração (projeto/teste-microondas/words.json, voz Mário, 25,36 s).
// Cenas:
//  1 gancho: close do micro-ondas parado, xícara a 102 °C sem bolha           "Essa água tá mais quente que fervendo..."
//  2 lupa: moléculas de água chacoalhando (micro-ondas ligado)                 "O micro-ondas chacoalha a água..."
//  3 plano médio: cozinha, fogão apagado, o rapaz esperando                     "Sem fogo. Sem panela pra lavar."
//  4 lupa: arranhão no copo faz nascer bolha                                    "Mas... bolha precisa de um arranhãozinho..."
//  5 lupa: copo liso, termômetro passa de 100 sem bolha                         "Num copo lisinho..."
//  6 close: porta abre, colher entra                                            "Até alguém mexer."
//  7 erupção (close) e o rapaz pulando pra trás (médio)                         "Aí ela ferve tudo de uma vez."
//  8 médio: xícara pela metade, respingos; pergunta                             "Rápido e prático... ou um susto escondido?..."
export const FPS = 30;
export const TOTAL = 786; // 26,2 s (voz até 25,36 s + respiro)
export type V3 = [number, number, number];

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };

/** instantes da narração (s) */
export const T = {
  hookEnd: 4.03, chacoalha: 4.81, dois: 7.4, semFogo: 8.35, mas: 10.73, arranhao: 12.6, num: 14.15, cem: 16.17,
  ate: 17.39, mexer: 17.89, ai: 18.645, vez: 20.04, rapido: 20.6, susto: 22.13, voce: 23.35, fim: 25.36,
};

export type ShotDef = { id: number; a: number; b: number; lupa?: "agua" | "arranhao" | "liso"; capY: number };
/** capY = altura do centro da legenda (fração da tela, sempre entre .10 e .62) */
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 121, capY: 0.6 },
  { id: 2, a: 121, b: 251, lupa: "agua", capY: 0.6 },
  { id: 3, a: 251, b: 318, capY: 0.125 },
  { id: 4, a: 318, b: 422, lupa: "arranhao", capY: 0.6 },
  { id: 5, a: 422, b: 520, lupa: "liso", capY: 0.6 },
  { id: 6, a: 520, b: 578, capY: 0.6 },
  { id: 7, a: 578, b: 616, capY: 0.125 },
  { id: 8, a: 616, b: TOTAL, capY: 0.125 },
];
export const FLASH_AT = 121;
export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];

// ---------------- estado do mundo por quadro ----------------
/** micro-ondas: ligado (luz dentro, prato girando), visor, porta (0 fechada .. 1 aberta) */
export const ovenAt = (f: number) => {
  const t = f / FPS;
  // flashback da explicação (cenas 2-5): ligado, contando de 2:00 para baixo. Gancho e fim: desligado ("0:00")
  const on = f >= 121 && f < 520;
  let secs = 0;
  if (on) secs = Math.max(0, Math.round(120 - ((f - 121) / (520 - 121)) * 118));
  const door = f < 522 ? 0 : smooth((f - 522) / 12);
  return { on, display: on ? `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}` : "0:00", door, t, spin: on ? (f - 121) * 0.035 : 0 };
};
/** colher (posição da ponta da concha) e o quanto a mão aparece */
export const spoonAt = (f: number): { show: boolean; tip: V3; tilt: number } => {
  if (f < 532 || f >= 578) return { show: false, tip: [0, 0, 0], tilt: 0 };
  const k = glide((f - 532) / 24); // entra até tocar a água no quadro ~556
  const a: V3 = [0.42, 1.2, 0.05], b: V3 = [0.2, 1.02, -0.345];
  let tip = a.map((v, i) => v + (b[i] - v) * k) as V3;
  if (f >= 560) { const u = clamp01((f - 560) / 10); tip = [tip[0] + 0.25 * u, tip[1] + 0.22 * u, tip[2] + 0.35 * u]; } // puxa a mão no susto
  return { show: true, tip, tilt: 0.9 };
};
export const ERUPT = 559; // quadro da erupção (logo depois de "mexer", em cima de "Aí")
/** nível da água na xícara (y do topo) */
export const waterY = (f: number) => (f < ERUPT ? 1.035 : 1.035 - 0.045 * smooth((f - ERUPT) / 8));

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
const CAMS: Record<number, Key[]> = {
  1: [{ f: 0, s: (f) => creep([0.19, 1.075, 0.42], [0.19, 0.965, -0.35], f, 0, 0.0022, { fov: 36, roll: 0.012 }) }],
  2: [{ f: 121, s: (f) => creep([0.3, 1.12, 0.78], [0.21, 0.99, -0.35], f, 121, 0.0012, { fov: 40 }) }],
  3: [
    { f: 251, s: (f) => creep([1.25, 1.3, 2.9], [0.75, 0.98, -0.25], f, 251, 0.001, { fov: 42, roll: -0.01 }) },
    { f: 268, dur: 34, s: (f) => creep([0.6, 1.32, 3.05], [0.5, 1.0, -0.2], f, 268, 0.0012, { fov: 42 }) },
  ],
  4: [{ f: 318, s: (f) => creep([0.1, 1.1, 0.7], [0.19, 0.99, -0.35], f, 318, 0.0012, { fov: 40, roll: 0.01 }) }],
  5: [{ f: 422, s: (f) => creep([0.3, 1.1, 0.7], [0.19, 0.99, -0.35], f, 422, 0.0012, { fov: 40, roll: -0.01 }) }],
  6: [{ f: 520, s: (f) => creep([0.6, 1.2, 0.48], [0.2, 0.99, -0.34], f, 520, 0.0035, { fov: 38 }) }],
  7: [{ f: 578, s: (f) => creep([0.6, 1.35, 2.85], [0.52, 1.05, -0.1], f, 578, 0.0015, { fov: 44, roll: 0.02 }) }],
  8: [{ f: 616, s: (f) => creep([0.58, 1.33, 2.95], [0.58, 1.07, -0.1], f, 616, 0.0011, { fov: 44 }) }],
};
/** tremidas de impacto: troca de lado todo quadro e some em 7 quadros */
const KICKS = [ERUPT, 579];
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
const MUG: V3 = [0.185, 1.0, -0.355];
export const DOF: Dof[] = [
  { f: 0, cInf: 12, focus: () => MUG },          // close: fundo do micro-ondas desfocado
  { f: 121, cInf: 14, focus: () => MUG },        // atrás da lupa: bem desfocado
  { f: 251, cInf: 0 },                           // plano médio nítido
  { f: 318, cInf: 14, focus: () => MUG },
  { f: 520, cInf: 12, focus: () => MUG },
  { f: 578, cInf: 0 },
];
export const dofAt = (f: number) => {
  let i = 0; while (i + 1 < DOF.length && f >= DOF[i + 1].f) i++;
  const d = DOF[i], p = DOF[Math.max(0, i - 1)];
  const k = d.dur ? Math.min(1, (f - d.f) / d.dur) : 1;
  return { cInf: p.cInf + (d.cInf - p.cInf) * k, focus: d.focus };
};
