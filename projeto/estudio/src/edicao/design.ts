// DESIGN DO CANAL (curso de edição, cor e design, 16/12/2026): um lugar só para fontes, cores, tamanhos, zonas seguras e tempos.
// Regras: no máximo 2 fontes e 1 cor de destaque; legenda <= 17 caracteres/s e >= 50 q na tela; texto dentro da zona segura
// (regra 8 do dono: 10% a 62% da altura); entradas e saídas com as curvas do Material 3. Tudo em px para 1080 x 1920 e quadros a 60 q/s.
export const FPS = 60;
export const DESIGN = {
  fonte: { titulo: "Impact, 'Arial Black', sans-serif", texto: "'Arial Black', Arial, sans-serif" }, // 2 fontes, nunca mais
  cor: { texto: "#ffffff", contorno: "#14142a", destaque: "#ffd23f", sombra: "rgba(0,0,0,0.35)" }, // 1 cor de destaque
  legenda: { tamanho: 64, contorno: 11, entrelinha: 1.12, larguraLetra: 0.62, yCentro: 0.42 }, // larguraLetra: largura média de 1 letra / tamanho (Arial Black)
  leitura: { carPorSeg: 17, minQ: 50, maxQ: 420, intervaloMin: 30 }, // Netflix para crianças; intervalo entre textos: 0 ou >= 30 q
  tempo: { entra: 14, sai: 10, escalonado: 8 }, // quadros: entrada, saída, atraso entre palavras/linhas
  enfase: { punch: 1.18, sobe: 12, desce: 24, porSegundos: 5 }, // no máximo 1 punch-in a cada 5 s, sempre com som no mesmo quadro
  tremor: { amp: 0.025, giro: 2, decai: 2.2, freq: 16 }, // amp em fração da largura; giro em graus; decai em trauma/s; freq do ruído em Hz
};
export type Zona = { x0: number; y0: number; x1: number; y1: number };
/** área onde texto pode ficar; "reels" deixa o topo maior (Reels e Shorts cobrem ~290 px em cima) */
export const zonaSegura = (onde: "tiktok" | "reels" = "tiktok", W = 1080, H = 1920): Zona =>
  ({ x0: 65 * W / 1080, x1: W - 192 * W / 1080, y0: (onde === "reels" ? 290 : 192) * H / 1920, y1: 0.62 * H });

// curvas cúbicas (como o cubic-bezier do CSS): x(u) -> y(u)
const bezier = (x1: number, y1: number, x2: number, y2: number) => (t: number) => {
  if (t <= 0) return 0; if (t >= 1) return 1;
  const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx, cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
  let u = t; for (let k = 0; k < 8; k++) { const x = ((ax * u + bx) * u + cx) * u - t, d = (3 * ax * u + 2 * bx) * u + cx; if (Math.abs(x) < 1e-5 || !d) break; u -= x / d; }
  return ((ay * u + by) * u + cy) * u;
};
/** curvas do Material 3: entrar (desacelera), sair (acelera), padrão */
export const CURVA = { entra: bezier(0.05, 0.7, 0.1, 1), sai: bezier(0.3, 0, 0.8, 0.15), padrao: bezier(0.2, 0, 0, 1), suave: bezier(0.42, 0, 0.58, 1) };
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

/** ruído suave determinístico (nunca Math.random: o render em blocos precisa do mesmo quadro sempre) */
const hash = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
export const ruido = (t: number, canal = 0) => { const i = Math.floor(t), f = t - i, u = f * f * (3 - 2 * f); return (hash(i + canal * 101) * (1 - u) + hash(i + 1 + canal * 101) * u) * 2 - 1; };
export const sorteio = (semente: number) => hash(semente * 9.17 + 0.5); // 0..1, sempre o mesmo para a mesma semente
