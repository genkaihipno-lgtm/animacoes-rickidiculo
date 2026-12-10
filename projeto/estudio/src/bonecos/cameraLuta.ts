// CÂMERA DE LUTA para cenas 2D em canvas (relatório "Lutas e poderes de anime", parte da câmera).
// Vocabulário do timesheet: FIX (parada), FOLLOW (o lutador fica e o fundo corre), PAN, T.U./T.B. (aproxima/afasta).
// Regras: os bonecos posam em dois (`emDois`), a câmera e o tremor andam em um; o tranco do impacto vai NA DIREÇÃO do
// golpe; eixo de 180° (cada lutador fica sempre do mesmo lado da tela); ação perto do centro (o olho viaja menos);
// insertos de impacto de 3-8 q alternados com planos legíveis de 12-24 q. Legenda nunca treme (fica fora da câmera).
import { E, Ease } from "./movimento";
import { clamp, lerp } from "./papel";
import { tremorTela, Impacto } from "./efeitos2d";

/** câmera 2D: centro (x, y) do mundo que vai para o meio da tela, escala s e giro (graus, holandês) */
export type Cam = { x: number; y: number; s: number; rot?: number };
export type ChaveCam = { f: number; cam: Cam; e?: Ease };
/** cardápio de planos (duração em quadros a 30 fps e quanto do corpo aparece) */
export const PLANOS = {
  aberto: { dur: [45, 75], corpos: 2.2, nota: "mostra os dois e ONDE estão" },
  encarada: { dur: [20, 40], corpos: 0.35, nota: "close nos olhos antes da 1ª troca, push de 5-10%" },
  contraPlongee: { dur: [30, 45], corpos: 1.3, nota: "câmera baixa olhando para cima: carga e transformação" },
  holandes: { dur: [6, 30], corpos: 1.2, nota: "giro de 8-20°: desequilíbrio, golpe entrando" },
  whipPan: { dur: [4, 8], corpos: 1.5, nota: "corte escondido no quadro mais borrado" },
  crashZoom: { dur: [3, 6], corpos: 0.6, nota: "zoom rápido (-30 a -50%) + hold de 6-12 q" },
  follow: { dur: [15, 30], corpos: 1.4, nota: "lutador travado a 40-50% da largura, o fundo corre" },
  inserto: { dur: [3, 8], corpos: 0.4, nota: "detalhe do impacto (punho, pé, olho)" },
} as const;

/** o boneco posa "em dois": o quadro de pose só muda a cada `passo` quadros (a câmera continua em um) */
export const emDois = (f: number, passo = 2) => Math.floor(f / passo) * passo;
/** câmera por chaves (segura a última) */
export const camChaves = (f: number, ks: ChaveCam[]): Cam => {
  if (f <= ks[0].f) return ks[0].cam;
  for (let i = 1; i < ks.length; i++) if (f <= ks[i].f) {
    const A = ks[i - 1], B = ks[i], w = (B.e ?? E.inOut)(clamp((f - A.f) / Math.max(1, B.f - A.f), 0, 1));
    return { x: lerp(A.cam.x, B.cam.x, w), y: lerp(A.cam.y, B.cam.y, w), s: lerp(A.cam.s, B.cam.s, w), rot: lerp(A.cam.rot ?? 0, B.cam.rot ?? 0, w) };
  }
  return ks[ks.length - 1].cam;
};
/** tranco do impacto na direção do golpe (dir = +1 golpe para a direita): vai em 2 q, volta em 6 com leve overshoot.
 *  Devolve [dx, dy] em px de tela. Some ao tremor por trauma. */
export const tranco = (f: number, golpes: { f: number; forca: number; dir: number; ang?: number }[], px = 26): [number, number] => {
  let x = 0, y = 0;
  for (const g of golpes) {
    const t = f - g.f; if (t < 0 || t > 10) continue;
    const a = t < 2 ? E.outQuad(t / 2) : 1 - E.outBack(clamp((t - 2) / 8, 0, 1)), k = a * g.forca * px, ang = g.ang ?? 0;
    x += Math.cos(ang) * g.dir * k; y += Math.sin(ang) * k;
  }
  return [x, y];
};
/** crash zoom: de `de` para `ate` em `dur` q (ease-out forte) e segura */
export const crashZoom = (f: number, f0: number, de: number, ate: number, dur = 4) => lerp(de, ate, E.outCubic(clamp((f - f0) / dur, 0, 1)));
/** quanto borrar no whip pan (0..1): pico no meio do movimento */
export const borraoPan = (f: number, f0: number, dur = 6) => { const u = (f - f0) / dur; return u < 0 || u > 1 ? 0 : Math.sin(u * Math.PI); };
/** aplica a câmera e o tremor no contexto (chame antes de desenhar o mundo; restaure antes da legenda) */
export const aplicarCam = (g: CanvasRenderingContext2D, W: number, H: number, cam: Cam, extra: { dx?: number; dy?: number; rot?: number } = {}) => {
  g.translate(W / 2 + (extra.dx ?? 0), H / 2 + (extra.dy ?? 0));
  g.rotate((((cam.rot ?? 0) + (extra.rot ?? 0)) * Math.PI) / 180);
  g.scale(cam.s, cam.s); g.translate(-cam.x, -cam.y);
};
/** tremor por trauma (Eiserloh) + tranco direcional, tudo determinístico: [dx, dy, rot] */
export const tremorLuta = (f: number, impactos: (Impacto & { dir?: number })[], o: { px?: number; graus?: number; seed?: number } = {}): [number, number, number] => {
  const [tx, ty, tr] = tremorTela(f, impactos, { px: o.px ?? 22, graus: o.graus ?? 1.6, seed: o.seed ?? 3 });
  const [bx, by] = tranco(f, impactos.filter((i) => i.dir !== undefined).map((i) => ({ f: i.f, forca: i.forca, dir: i.dir! })));
  return [tx + bx, ty + by, tr];
};
/** câmera que segue o ponto médio entre dois lutadores e afasta quando eles se separam (mantém os dois no quadro) */
export const camDupla = (a: [number, number], b: [number, number], W: number, o: { margem?: number; sMin?: number; sMax?: number; altura?: number } = {}): Cam => {
  const dist = Math.abs(a[0] - b[0]) + (o.margem ?? 520), s = clamp(W / dist, o.sMin ?? 0.55, o.sMax ?? 1.4);
  return { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2 - (o.altura ?? 0), s };
};
