// MOLDE LIMPO (06/12/2026): vídeo novo COPIA ESTA PASTA (node scripts/novo_video.mjs <nome>), nunca o último vídeo.
// Aqui só entra o que foi aprovado em todos os vídeos. Troque o que está marcado com "TROQUE".
// Tempos: vêm da narração (words.json gerado pelo ElevenLabs). Cada plano tem a altura da legenda (capY, entre .10 e .62).
export const FPS = 30;
export const TOTAL = 246; // TROQUE: fim da voz + ~0,5 s de respiro
export type V3 = [number, number, number];

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };

/** TROQUE: instantes da narração (s), tirados do words.json */
export const T = { molde: 1.0, troque: 1.6, resto: 5.6, fim: 7.69 };

export type ShotDef = { id: number; a: number; b: number; lupa?: boolean; capY: number };
/** TROQUE: os planos. O gancho (plano 1) é o plano mais caprichado do vídeo: 1 em cada 3 pessoas sai nos 3 primeiros segundos */
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 60, capY: 0.13 },    // gancho: close com movimento forte
  { id: 2, a: 60, b: 150, capY: 0.13 },  // aberto: mostra onde a cena acontece (regra 11)
  { id: 3, a: 150, b: TOTAL, capY: 0.13 }, // médio: fecha no rosto na pergunta final
];
export const FLASH_AT = -1; // TROQUE: quadro de um flash de corte (ou -1 para nenhum)
export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];

// ---------------- lugares (metros, tamanho real) ----------------
/** o personagem fica em pé na frente da pia (cozinha do cenário único) */
export const BOY: V3 = [-0.8, 0, 0.42];

// ---------------- câmera (nada fica parado: toda espera avança devagar) ----------------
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
/** zoom lento (a lente fecha devagar): a câmera nunca fica parada */
export const creep = (pos: V3, look: V3, f: number, f0: number, rate = 0.0025, rest: Partial<Cam> = {}): Shot => {
  const k = Math.exp(-rate * Math.max(0, f - f0)), fov = rest.fov ?? 40;
  return { pos, look, ...rest, fov: (360 / Math.PI) * Math.atan(Math.tan((fov * Math.PI) / 360) * k) };
};
const [bx, , bz] = BOY;
/** altura do centro da cabeça do boneco único em pé (medida nas fotos): o rosto fica entre ~1,40 e ~1,55 m */
export const HEAD_Y = 1.45;
// TROQUE: as câmeras de cada plano. Dica: confira com `node scripts/travas_cena.mjs <nome>` (legenda fora do rosto).
const CAMS: Record<number, Key[]> = {
  1: [
    { f: 0, s: (f) => creep([bx + 0.02, HEAD_Y - 0.05, bz + 1.6], [bx + 0.02, HEAD_Y - 0.12, bz], f, 0, 0.004, { fov: 36, roll: 0.01 }) },
  ],
  2: [{ f: 60, s: (f) => creep([-0.6, 1.4, 3.6], [-0.75, 1.0, 0.2], f, 60, 0.0012, { fov: 44, roll: -0.006 }) }],
  3: [
    { f: 150, s: (f) => creep([-0.9, 1.35, 2.6], [-0.82, 1.05, 0.42], f, 150, 0.0016, { fov: 44 }) },
    { f: 200, dur: 30, s: (f) => creep([-0.82, 1.38, 2.0], [-0.8, 1.15, 0.42], f, 200, 0.0016, { fov: 42 }) },
  ],
};
/** tremida de impacto: troca de lado todo quadro e some em 7 quadros. TROQUE: os quadros dos impactos */
const KICKS: number[] = [];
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

// ---------------- desfoque (cInf em px a 1080; 0 = nítido) ----------------
export type Dof = { f: number; dur?: number; cInf: number; focus?: () => V3 };
const FACE: V3 = [bx, HEAD_Y, bz];
export const DOF: Dof[] = [
  { f: 0, cInf: 8, focus: () => FACE },  // close: fundo desfocado
  { f: 60, cInf: 0 },                    // aberto nítido
  { f: 200, dur: 30, cInf: 5, focus: () => FACE },
];
export const dofAt = (f: number) => {
  let i = 0; while (i + 1 < DOF.length && f >= DOF[i + 1].f) i++;
  const d = DOF[i], p = DOF[Math.max(0, i - 1)];
  const k = d.dur ? Math.min(1, (f - d.f) / d.dur) : 1;
  return { cInf: p.cInf + (d.cInf - p.cInf) * k, focus: d.focus };
};
