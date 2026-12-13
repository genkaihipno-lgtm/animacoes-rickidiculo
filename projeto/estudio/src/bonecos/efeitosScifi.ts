// EFEITOS DE LUTA SCI-FI (estudo quadro a quadro: projeto/referencias/LUTAS-SCIFI-REF5.md). Só a TÉCNICA vem da
// referência; o visual é do canal: papel recortado (escudo de dobradura, portal que é um rasgo no papel, corpo que vira
// papel vegetal, teleporte em tiras). Tudo é função da idade `t` em quadros (30 fps) e de uma semente: não guarda estado.
// Regras: formas chapadas com contorno COLORIDO (nunca preto), desenho em dois (boil), nada de branco na tela toda.
import { clamp, lerp } from "./papel";
import { sorteio } from "./efeitos2d";
import { boil } from "./efeitosLuta";

type G = CanvasRenderingContext2D;
export type P2 = [number, number];
export type RGB = [number, number, number];
const TAU = Math.PI * 2;
const sm = (a: number, b: number, x: number) => { const t = clamp((x - a) / (b - a || 1), 0, 1); return t * t * (3 - 2 * t); };
export const rgb = (hex: string): RGB => { const n = parseInt(hex.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const css = (c: RGB, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
export const mistura = (a: string, b: string, u: number): string => {
  const A = rgb(a), B = rgb(b);
  return "#" + [0, 1, 2].map((i) => Math.round(lerp(A[i], B[i], clamp(u, 0, 1))).toString(16).padStart(2, "0")).join("");
};
const claro = (c: string, u = 0.6) => mistura(c, "#fffbe8", u);
const escuro = (c: string, u = 0.45) => mistura(c, "#2a0f1c", u);

// ---- telas de apoio (reaproveitadas) ---------------------------------------------------------------------------------------
const guarda = new Map<string, HTMLCanvasElement>();
/** tela limpa (chave = nome + tamanho): devolve o contexto com a transformação zerada */
export const telaLimpa = (w: number, h: number, nome: string): G => {
  const k = `${nome}|${w}x${h}`; let c = guarda.get(k);
  if (!c) { c = document.createElement("canvas"); c.width = w; c.height = h; guarda.set(k, c); }
  const g = c.getContext("2d")!;
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = "source-over"; g.globalAlpha = 1; g.filter = "none"; g.clearRect(0, 0, w, h);
  return g;
};
/** põe uma tela inteira em cima da outra, pixel a pixel */
export const colar = (g: G, c: HTMLCanvasElement, alpha = 1, dx = 0, dy = 0) => { g.save(); g.setTransform(1, 0, 0, 1, dx, dy); g.globalAlpha = alpha; g.drawImage(c, 0, 0); g.restore(); };

// ---- formas base -------------------------------------------------------------------------------------------------------------
/** estrela irregular (pontas de tamanhos diferentes) */
const estrela = (g: G, x: number, y: number, r: number, n: number, seed: number, dentro = 0.4, sx = 1, sy = 1) => {
  g.beginPath();
  for (let i = 0; i < n * 2; i++) {
    const a = (i / (n * 2)) * TAU + sorteio(seed, 99) * 6, rr = r * (i % 2 ? dentro * (0.8 + 0.4 * sorteio(seed, i + 50)) : 0.65 + 0.55 * sorteio(seed, i));
    g.lineTo(x + Math.cos(a) * rr * sx, y + Math.sin(a) * rr * sy);
  }
  g.closePath();
};
/** nuvem de gomos (contorno de couve-flor), um caminho só */
const gomos = (g: G, x: number, y: number, r: number, n: number, seed: number, sy = 0.88) => {
  g.beginPath();
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU + sorteio(seed, 77), d = r * (0.52 + 0.14 * sorteio(seed, i)), rr = r * (0.38 + 0.16 * sorteio(seed, i + 30)), px = x + Math.cos(a) * d, py = y + Math.sin(a) * d * sy;
    g.moveTo(px + rr, py); g.arc(px, py, rr, 0, TAU);
  }
  g.moveTo(x + r * 0.62, y); g.arc(x, y, r * 0.62, 0, TAU);
};

// ---- 1) LUZ DO GOLPE: pinta o boneco (e a cena) com a cor do raio ---------------------------------------------------------------
export type Luz2 = { x: number; y: number; raio: number; cor: string; k: number };
const centros = new WeakMap<HTMLCanvasElement, P2>();
/** diga onde está o meio do boneco na camada (para a direção do fio de luz) */
export const marcarCentro = (c: HTMLCanvasElement, p: P2) => { centros.set(c, p); };
const centroX = (c: HTMLCanvasElement): P2 => centros.get(c) ?? [c.width / 2, c.height / 2];
/** Ilumina uma camada já desenhada (boneco em fundo transparente). `amb` = luz do lugar (1,1,1 = normal).
 *  Faz um MAPA de luz (ambiente + cada golpe em degradê) e multiplica; depois acende um fio de luz no lado que olha para
 *  a luz mais forte. Devolve a tela pronta para `colar`. */
export const luzGolpe = (camada: HTMLCanvasElement, amb: RGB, luzes: Luz2[], o: { fio?: number } = {}): HTMLCanvasElement => {
  const W = camada.width, H = camada.height, m = telaLimpa(W, H, "luz-mapa"), r = telaLimpa(W, H, "luz-fim");
  m.fillStyle = css([amb[0] * 255, amb[1] * 255, amb[2] * 255]); m.fillRect(0, 0, W, H); m.globalCompositeOperation = "lighter";
  for (const l of luzes) if (l.k > 0.01) {
    const c = rgb(mistura(l.cor, "#ffffff", 0.18)), gr = m.createRadialGradient(l.x, l.y, 0, l.x, l.y, l.raio), k = Math.min(1, l.k);
    gr.addColorStop(0, css(c, k)); gr.addColorStop(0.45, css(c, 0.55 * k)); gr.addColorStop(1, css(c, 0)); m.fillStyle = gr; m.fillRect(0, 0, W, H);
  }
  r.drawImage(camada, 0, 0); r.globalCompositeOperation = "multiply"; r.drawImage(m.canvas, 0, 0); r.globalCompositeOperation = "destination-in"; r.drawImage(camada, 0, 0);
  const forte = luzes.filter((l) => l.k > 0.15).sort((a, b) => b.k - a.k)[0], fio = o.fio ?? 5;
  if (forte && fio > 0) {
    // fio de luz: a silhueta menos a própria silhueta empurrada para longe da luz
    const s = telaLimpa(W, H, "luz-fio"); s.drawImage(camada, 0, 0); s.globalCompositeOperation = "source-in"; s.fillStyle = claro(forte.cor, 0.45); s.fillRect(0, 0, W, H);
    const cx = centroX(camada), dx = cx[0] - forte.x, dy = cx[1] - forte.y, L = Math.hypot(dx, dy) || 1;
    s.globalCompositeOperation = "destination-out"; s.drawImage(camada, (dx / L) * fio, (dy / L) * fio);
    r.globalCompositeOperation = "source-atop"; r.globalAlpha = Math.min(0.95, forte.k); r.drawImage(s.canvas, 0, 0);
  }
  r.globalCompositeOperation = "source-over"; r.globalAlpha = 1;
  return r.canvas;
};
/** clarão colorido no ar em volta do golpe (o "ar" também acende). Usar ATRÁS dos bonecos. */
export const clarao = (g: G, x: number, y: number, r: number, cor: string, k: number) => {
  if (k <= 0.01) return;
  const c = rgb(cor), gr = g.createRadialGradient(x, y, 0, x, y, r);
  gr.addColorStop(0, css(c, 0.55 * k)); gr.addColorStop(0.4, css(c, 0.22 * k)); gr.addColorStop(1, css(c, 0));
  g.save(); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); g.restore();
};

// ---- 2) EXPLOSÃO QUE ABRE POR DENTRO ---------------------------------------------------------------------------------------------
/** q0-1 miolo escuro com espinhos; q2-4 estrela; q5-12 bola cheia; q13+ um BURACO nasce no meio e o anel fica laranja;
 *  q17-24 desfoca; q25-31 farrapos. Nunca encolhe. `r` = raio em px. */
export const explosaoDentro = (g: G, x: number, y: number, t: number, r: number, o: { seed?: number; cor?: string; vida?: number } = {}) => {
  const u = (t / (o.vida ?? 31)) * 31; if (t < 0 || u > 31) return;
  const seed = o.seed ?? 5, b = boil(t, 2), cor = o.cor ?? "#ff7a1e", h = telaLimpa(g.canvas.width, g.canvas.height, "expl");
  h.setTransform(g.getTransform());
  if (u < 2) {
    h.fillStyle = "#ffd94a"; estrela(h, x, y, r * (0.5 + 0.25 * u), 13, seed + b, 0.3); h.fill();
    h.fillStyle = "#fff6cf"; estrela(h, x, y, r * (0.36 + 0.2 * u), 11, seed + b + 3, 0.35); h.fill();
    h.fillStyle = "#2a1020"; estrela(h, x, y, r * 0.2, 9, seed + 8, 0.5); h.fill();
  } else {
    const R = r * (u < 5 ? lerp(0.62, 0.92, (u - 2) / 3) : lerp(0.92, 1.08, sm(5, 24, u))), quente = sm(11, 20, u);
    if (u < 5) {
      h.fillStyle = cor; estrela(h, x, y, R * 1.25, 15, seed + b, 0.62); h.fill();
      h.fillStyle = "#ffd53a"; estrela(h, x, y, R * 1.08, 13, seed + b + 1, 0.6); h.fill();
      h.fillStyle = "#fff4c4"; gomos(h, x, y, R * 0.6, 7, seed + b); h.fill();
    } else {
      h.fillStyle = mistura(escuro(cor, 0.2), "#5a2430", sm(17, 28, u)); gomos(h, x, y, R * 1.06, 11, seed); h.fill();
      h.fillStyle = mistura("#ffcf2e", cor, quente); gomos(h, x, y, R * 0.97, 11, seed); h.fill();
      for (let i = 0; i < 11; i++) { // células claras em folha (o desenho muda em dois)
        const a = (i / 11) * TAU + sorteio(seed, i) * 0.8, d = R * (0.3 + 0.42 * sorteio(seed, i + 12)), rr = R * (0.13 + 0.15 * sorteio(seed + b, i + 40)) * (1 - quente * 0.5);
        h.fillStyle = mistura("#fff6cf", "#ffc233", quente); h.beginPath(); h.ellipse(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.88, rr * 1.5, rr, a + 1.2, 0, TAU); h.fill();
      }
      if (u < 14) { h.fillStyle = "#fffbe6"; gomos(h, x - R * 0.08, y + R * 0.05, R * 0.46 * (1 - sm(10, 14, u) * 0.4), 7, seed + 2 + b); h.fill(); }
    }
    // o buraco nasce no meio e come a explosão de dentro para fora
    const bur = sm(12.5, 30, u);
    if (bur > 0) {
      const rb = R * 1.12 * bur;
      h.globalCompositeOperation = "source-atop"; h.fillStyle = "#b5321a"; gomos(h, x, y, rb * 1.07 + R * 0.03, 9, seed + 4); h.fill();
      h.globalCompositeOperation = "destination-out"; gomos(h, x, y, rb, 9, seed + 4); h.fill();
      for (let i = 0; i < 16; i++) {
        const a = sorteio(seed, i + 200) * TAU, d = R * (0.7 + 0.4 * sorteio(seed, i + 220)), k = sm(15 + 9 * sorteio(seed, i + 240), 30, u);
        h.beginPath(); h.arc(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.88, R * 0.42 * k, 0, TAU); h.fill();
      }
    }
  }
  h.globalCompositeOperation = "source-over"; h.strokeStyle = "#ffe27a"; h.lineCap = "round"; // faíscas em risco
  if (u < 13) for (let i = 0; i < 12; i++) {
    const a = sorteio(seed, i + 300) * TAU, d = r * (0.7 + (0.06 + 0.08 * sorteio(seed, i + 320)) * u), c = r * 0.16 * (1 - u / 13);
    h.lineWidth = r * 0.03 * (1 - u / 13) + 1; h.beginPath(); h.moveTo(x + Math.cos(a) * d, y + Math.sin(a) * d); h.lineTo(x + Math.cos(a) * (d + c), y + Math.sin(a) * (d + c)); h.stroke();
  }
  const des = sm(16, 25, u) * r * 0.05;
  g.save(); if (des > 0.5) g.filter = `blur(${des.toFixed(1)}px)`; colar(g, h.canvas, 1 - sm(28, 31, u)); g.restore();
};
/** explosão pequena (9 q): faísca, bola, bola com borda e sobram só meias-luas */
export const explosaoPequena = (g: G, x: number, y: number, t: number, r: number, cor = "#ff8a2a", seed = 3) => {
  if (t < 0 || t > 9) return;
  g.save();
  if (t < 2) { g.fillStyle = claro(cor, 0.7); estrela(g, x, y, r * 1.2, 8, seed, 0.25); g.fill(); }
  else if (t < 6) {
    if (t >= 4) { g.fillStyle = cor; gomos(g, x, y, r * 1.08, 8, seed); g.fill(); }
    g.fillStyle = "#ffd94a"; gomos(g, x, y, r * 0.9, 8, seed); g.fill(); g.fillStyle = "#fff8dc"; gomos(g, x, y, r * 0.5, 6, seed + 1); g.fill();
  } else {
    g.strokeStyle = cor; g.lineCap = "round"; g.lineWidth = r * 0.16 * (1 - (t - 6) / 4);
    for (let i = 0; i < 3; i++) { const a = ((i + 0.6 * sorteio(seed, i)) / 3) * TAU; g.beginPath(); g.arc(x, y, r * (1 + 0.05 * (t - 6)), a, a + 0.9 - 0.12 * (t - 6)); g.stroke(); }
  }
  g.restore();
};

// ---- 3) RAIO com estrela antes, cone em perspectiva e miolo serrilhado ------------------------------------------------------------
/** corpo do raio de `a` (largura wa) até `b` (largura wb): larguras diferentes = perspectiva. `k` 0..1 afina (fim). */
export const raioCone = (g: G, a: P2, b: P2, wa: number, wb: number, cor: string, k: number, t: number, seed = 1) => {
  if (k <= 0.01) return;
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]), L = Math.hypot(b[0] - a[0], b[1] - a[1]), bb = boil(t, 2), n = 22;
  g.save(); g.translate(a[0], a[1]); g.rotate(ang); g.lineJoin = "round";
  const faixa = (esc: number, c: string, dente: number, sd: number) => {
    const lado = (s: number) => Array.from({ length: n + 1 }, (_, i): P2 => {
      const u = i / n, w = lerp(wa, wb, u) * 0.5 * esc * k, d = 1 + dente * (sorteio(seed + sd + bb * 7 + (s > 0 ? 50 : 0), i) - 0.5) * (i % 2 ? 1.6 : 0.6);
      return [u * L, s * w * d];
    });
    g.fillStyle = c; g.beginPath(); lado(-1).forEach((p) => g.lineTo(p[0], p[1])); g.arc(L, 0, wb * 0.5 * esc * k, -Math.PI / 2, Math.PI / 2);
    lado(1).reverse().forEach((p) => g.lineTo(p[0], p[1])); g.arc(0, 0, wa * 0.5 * esc * k, Math.PI / 2, Math.PI * 1.5); g.closePath(); g.fill();
  };
  g.globalAlpha = 0.28; faixa(1.75, cor, 0.1, 1); g.globalAlpha = 1;
  faixa(1.18, escuro(cor, 0.12), 0.16, 2); faixa(0.95, cor, 0.12, 3); faixa(0.68, claro(cor, 0.5), 0.35, 4); faixa(0.36, "#fffdf2", 0.8, 5);
  g.strokeStyle = claro(cor, 0.75); g.lineCap = "round"; // riscos claros correndo pelo raio (velocidade)
  const w = (u: number) => lerp(wa, wb, u) * k;
  for (let i = 0; i < 6; i++) {
    const ph = (sorteio(seed, i + 9) + t * 0.16) % 1, u1 = Math.min(1, ph + 0.14), y = sorteio(seed, i + 19) - 0.5;
    g.lineWidth = Math.max(1.5, w(ph) * 0.05); g.beginPath(); g.moveTo(ph * L, y * w(ph)); g.lineTo(u1 * L, y * w(u1)); g.stroke();
  }
  g.restore();
};
/** disparo completo: t 0 estrela do tamanho do corpo, 1 anel e riscos quebrados, 2+ cone na largura TOTAL (nunca cresce da
 *  mão), e no fim afina até virar fio em 7 q. `dura` = quadros ligado. Devolve a força da luz (0..1) para `luzGolpe`. */
export const disparo = (g: G, a: P2, b: P2, wa: number, wb: number, cor: string, t: number, dura: number, o: { seed?: number; estrela?: number } = {}): number => {
  const seed = o.seed ?? 1, r = o.estrela ?? wa * 2.6; if (t < 0 || t > dura + 7) return 0;
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  if (t < 1) {
    g.save(); g.fillStyle = cor; estrela(g, a[0], a[1], r * 1.15, 10, seed, 0.22); g.fill(); g.fillStyle = "#fffbe8"; estrela(g, a[0], a[1], r * 0.8, 9, seed + 1, 0.25); g.fill(); g.restore();
    return 1;
  }
  const k = t <= dura ? 1 : Math.pow(1 - (t - dura) / 7, 1.6);
  if (t >= 2) raioCone(g, a, b, wa, wb, cor, k, t, seed);
  if (t < 6) { // anel que abre, atravessado, e vira tracinhos
    const u = (t - 1) / 5, rr = r * (0.5 + 0.8 * u);
    g.save(); g.translate(a[0], a[1]); g.rotate(ang); g.strokeStyle = t < 3 ? "#fffbe8" : claro(cor, 0.5); g.lineWidth = r * 0.1 * (1 - u) + 1.5;
    if (t >= 2) g.setLineDash([rr * 0.35, rr * (0.1 + 0.5 * u)]);
    g.beginPath(); g.ellipse(r * 0.2 * u, 0, rr * 0.38, rr, 0, 0, TAU); g.stroke(); g.setLineDash([]); g.lineCap = "round";
    for (let i = 0; i < 10; i++) { const q = sorteio(seed, i + 60) * TAU, d = rr * (0.7 + 0.5 * sorteio(seed, i + 70)), c = r * 0.3 * (1 - u); g.beginPath(); g.moveTo(Math.cos(q) * d, Math.sin(q) * d); g.lineTo(Math.cos(q) * (d + c), Math.sin(q) * (d + c)); g.stroke(); }
    g.restore();
  }
  return k;
};
/** tiro comum: fio 1 q -> traço 1 q -> estrela 1 q -> cacos em zigue-zague 3 q */
export const tiroComum = (g: G, a: P2, b: P2, t: number, w: number, cor: string, seed = 1) => {
  if (t < 0 || t > 6) return;
  g.save(); g.lineCap = "round";
  const li = (u0: number, u1: number, lw: number, c: string) => { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); g.moveTo(lerp(a[0], b[0], u0), lerp(a[1], b[1], u0)); g.lineTo(lerp(a[0], b[0], u1), lerp(a[1], b[1], u1)); g.stroke(); };
  if (t < 1) li(0, 0.55, w * 0.3, claro(cor));
  else if (t < 2) { li(0.25, 1, w, cor); li(0.3, 1, w * 0.45, "#fffbe8"); }
  else if (t < 3) { li(0.8, 1, w * 0.5, cor); g.fillStyle = cor; estrela(g, b[0], b[1], w * 3.4, 8, seed, 0.3); g.fill(); g.fillStyle = "#fffbe8"; estrela(g, b[0], b[1], w * 2, 7, seed + 1, 0.3); g.fill(); }
  else {
    g.strokeStyle = cor; g.lineWidth = w * 0.3 * (1 - (t - 3) / 4);
    for (let i = 0; i < 6; i++) {
      const q = -Math.PI * sorteio(seed, i + 3), d = w * (2 + 0.8 * (t - 2)); g.beginPath();
      for (let j = 0; j < 4; j++) { const dd = d + j * w * 0.7, e = (j % 2 ? 1 : -1) * w * 0.35; g.lineTo(b[0] + Math.cos(q) * dd - Math.sin(q) * e, b[1] + Math.sin(q) * dd + Math.cos(q) * e); }
      g.stroke();
    }
  }
  g.restore();
};

// ---- 4) ESCUDO DE DOBRADURA (esfera de triângulos de papel) -----------------------------------------------------------------------
type Faceta = { p: [P2, P2, P2]; c: P2; n: number };
const FACETAS: Faceta[] = (() => { // triângulos em anéis, já projetados como esfera (raio 1)
  const out: Faceta[] = [], N = 5;
  const pt = (i: number, j: number): P2 => { const m = Math.max(1, i * 6), r = Math.sin((i / N) * Math.PI * 0.5), a = (j / m) * TAU + i * 0.18; return i === 0 ? [0, 0] : [Math.cos(a) * r, Math.sin(a) * r]; };
  const add = (p: [P2, P2, P2]) => out.push({ p, c: [(p[0][0] + p[1][0] + p[2][0]) / 3, (p[0][1] + p[1][1] + p[2][1]) / 3], n: out.length });
  for (let i = 0; i < N; i++) for (let s = 0; s < 6; s++) for (let j = 0; j <= i; j++) {
    const a = pt(i, s * i + j), b = pt(i + 1, s * (i + 1) + j), c = pt(i + 1, s * (i + 1) + j + 1);
    add([a, b, c]); if (j < i) add([a, c, pt(i, s * i + j + 1)]);
  }
  return out;
})();
/** cor do escudo pela bateria: 1 cheia (cor do dono) -> 0,5 lilás -> 0 vermelho. Conta a regra do poder sem texto. */
export const corBateria = (cor: string, bat: number) => (bat > 0.5 ? mistura("#a06bff", cor, (bat - 0.5) * 2) : mistura("#ff3348", "#a06bff", bat * 2));
/** `dist` 0..1 = quão longe do meio do disco fica o toque (0,82 = na beirada; numa câmera diagonal o toque aparece mais para dentro) */
export type Toque = { ang: number; t: number; forca?: number; dist?: number };
/** Só acende ONDE é tocado: no toque nasce uma mancha clara (2 q), as dobras se espalham pela esfera e somem do lado do
 *  golpe para o outro (12 q). `pressao` 0..1 = golpe contínuo (fica aceso e solta faíscas). `ang` = lado do toque. */
export const escudoPapel = (g: G, x: number, y: number, r: number, toques: Toque[], o: { cor?: string; bateria?: number; pressao?: number; f?: number } = {}) => {
  const bat = o.bateria ?? 1, f = o.f ?? 0, cor = corBateria(o.cor ?? "#39e0d0", bat), pr = o.pressao ?? 0;
  const falha = bat < 0.4 ? (sorteio(81, boil(f, bat < 0.2 ? 2 : 4)) > 0.35 ? 1 : 0.25) : 1;
  const ativos = toques.filter((q) => q.t >= 0 && q.t < 18); if (!ativos.length && pr <= 0) return;
  const q0 = ativos[0] ?? toques[0], D0 = q0?.dist ?? 0.82, hx0 = Math.cos(q0?.ang ?? Math.PI) * D0, hy0 = Math.sin(q0?.ang ?? Math.PI) * D0;
  let borda = pr > 0 ? pr : 0; for (const q of ativos) borda = Math.max(borda, (q.forca ?? 1) * sm(1, 4, q.t) * (1 - sm(7, 15, q.t)));
  g.save(); g.translate(x, y);
  for (const fa of FACETAS) {
    let k = 0, b = 0;
    for (const q of ativos) {
      const d = Math.hypot(fa.c[0] - Math.cos(q.ang) * (q.dist ?? 0.82), fa.c[1] - Math.sin(q.ang) * (q.dist ?? 0.82)), id = q.t - d * 2.2, F = q.forca ?? 1; if (id < 0) continue;
      k = Math.max(k, F * (1 - sm(5, 12, id + (2 - d) * 1.5))); b = Math.max(b, F * (1 - clamp(id / 2.5, 0, 1)) * (1 - d * 0.35));
    }
    if (pr > 0) { const d = Math.hypot(fa.c[0] - hx0, fa.c[1] - hy0); k = Math.max(k, pr * (0.95 - d * 0.28)); b = Math.max(b, pr * clamp(0.9 - d * 0.9, 0, 1) * (0.7 + 0.3 * sorteio(boil(f), fa.n))); }
    k *= falha; if (k <= 0.02) continue;
    const inc = 0.5 + 0.5 * sorteio(17, fa.n), rim = Math.hypot(fa.c[0], fa.c[1]); // cada dobra pega a luz de um jeito; a beirada é mais opaca (esfera)
    g.beginPath(); fa.p.forEach((p) => g.lineTo(p[0] * r, p[1] * r)); g.closePath();
    g.globalAlpha = clamp(k * (0.16 + 0.5 * rim * rim) * (0.6 + 0.6 * inc) + b * 0.75, 0, 0.96); g.fillStyle = mistura(mistura(cor, "#ffffff", 0.25 * inc), "#fffdf4", b); g.fill();
    g.globalAlpha = k * 0.85; g.strokeStyle = claro(cor, 0.5); g.lineWidth = Math.max(1, r * 0.008); g.stroke();
  }
  borda *= falha;
  if (borda > 0.02) { g.globalAlpha = borda; g.strokeStyle = claro(cor, 0.35); g.lineWidth = r * 0.035; g.beginPath(); for (let i = 0; i <= 30; i++) { const a = (i / 30) * TAU + 0.9; g.lineTo(Math.cos(a) * r, Math.sin(a) * r); } g.stroke(); }
  if (pr > 0.2) {
    g.globalAlpha = pr * falha; g.strokeStyle = claro(cor, 0.7); g.lineCap = "round"; g.lineWidth = r * 0.018; const b = boil(f);
    for (let i = 0; i < 7; i++) {
      const a = sorteio(b, i) * TAU; let px = Math.cos(a) * r, py = Math.sin(a) * r; g.beginPath(); g.moveTo(px, py);
      for (let j = 0; j < 4; j++) { const q = a + (sorteio(b, i * 5 + j + 30) - 0.5) * 2.2; px += Math.cos(q) * r * 0.11; py += Math.sin(q) * r * 0.11; g.lineTo(px, py); }
      g.stroke();
    }
  }
  g.restore();
};
/** o escudo quebra: cada dobra vira um pedaço de papel que voa, gira e cai no `chao` */
export const cacosEscudo = (g: G, x: number, y: number, r: number, t: number, cor = "#ff3348", chao = 1e9) => {
  if (t < 0 || t > 60) return;
  g.save();
  for (const fa of FACETAS) {
    const a = Math.atan2(fa.c[1], fa.c[0]) + (sorteio(5, fa.n) - 0.5) * 0.7, v = r * (0.09 + 0.13 * sorteio(6, fa.n)), tt = 10 * (1 - Math.exp(-t / 10));
    const px = x + fa.c[0] * r + Math.cos(a) * v * tt; let py = y + fa.c[1] * r + Math.sin(a) * v * tt + r * 0.0055 * t * t; const no = py > chao + r * 0.1; if (no) py = chao + r * 0.4 * (sorteio(10, fa.n) - 0.35);
    const esc = 1 - 0.3 * sm(0, 30, t);
    g.save(); g.translate(px, py); g.rotate(no ? fa.n : t * (0.12 + 0.25 * sorteio(7, fa.n))); g.scale(esc, no ? 0.25 : Math.abs(Math.cos(t * 0.22 + fa.n)) * 0.8 + 0.2);
    g.globalAlpha = 1 - sm(42, 60, t + 8 * sorteio(8, fa.n)); g.fillStyle = mistura(mistura(cor, "#fff4ea", sorteio(9, fa.n) * 0.7), "#ffffff", 1 - clamp(t / 4, 0, 1));
    g.beginPath(); fa.p.forEach((p) => g.lineTo((p[0] - fa.c[0]) * r, (p[1] - fa.c[1]) * r)); g.closePath(); g.fill(); g.restore();
  }
  g.restore();
};

// ---- 5) RAIO CONTRA RAIO ---------------------------------------------------------------------------------------------------------------
/** curva do ponto de disputa: começa no meio, treme, cede um pouco para cada lado e no fim corre até o perdedor (0 = A, 1 = B) */
export const pontoDisputa = (t: number, dura: number, vence: 0 | 1 = 1) => {
  const u = clamp(t / dura, 0, 1), base = 0.5 + 0.1 * Math.sin(u * 9) * (1 - u), fim = sm(0.55, 1, u);
  return lerp(base, vence === 1 ? 0.06 : 0.94, fim * fim) + (sorteio(44, boil(t)) - 0.5) * 0.02;
};
/** dois raios que se encontram em `u` (0 = em A, 1 = em B). Devolve o ponto do encontro (para a luz). */
export const raiosContra = (g: G, a: P2, b: P2, wa: number, wb: number, corA: string, corB: string, u: number, t: number): P2 => {
  const p: P2 = [lerp(a[0], b[0], u), lerp(a[1], b[1], u)], wm = lerp(wa, wb, u), bb = boil(t);
  raioCone(g, a, p, wa, wm * 1.15, corA, 1, t, 3); raioCone(g, b, p, wb, wm * 1.15, corB, 1, t, 8);
  g.save();
  g.fillStyle = corA; estrela(g, p[0], p[1], wm * 2.5, 13, bb + 1, 0.42); g.fill(); g.fillStyle = corB; estrela(g, p[0], p[1], wm * 2.1, 12, bb + 9, 0.42); g.fill();
  g.fillStyle = "#fffdf2"; estrela(g, p[0], p[1], wm * 1.45, 11, bb + 5, 0.55); g.fill(); g.lineCap = "round"; g.lineWidth = wm * 0.1;
  for (let i = 0; i < 10; i++) {
    const q = sorteio(bb, i + 40) * TAU, d = wm * (1.8 + 1.8 * sorteio(bb, i + 60)); g.strokeStyle = i % 2 ? claro(corA) : claro(corB);
    g.beginPath(); g.moveTo(p[0] + Math.cos(q) * d, p[1] + Math.sin(q) * d); g.lineTo(p[0] + Math.cos(q) * d * 1.3, p[1] + Math.sin(q) * d * 1.3); g.stroke();
  }
  g.restore(); return p;
};

// ---- 6) CORPO: papel vegetal (atravessar), tiras (teleporte), choque, corte -----------------------------------------------------------
/** atravessar: o corpo vira papel vegetal (claro, translúcido, com tirinhas deslocadas) SÓ no instante em que o tiro passa */
export const vegetal = (g: G, camada: HTMLCanvasElement, k: number, t: number, cor = "#bff4ee", esc = 1) => {
  if (k <= 0.01) { colar(g, camada); return; }
  const W = camada.width, H = camada.height, h = telaLimpa(W, H, "vegetal"), passo = Math.max(6, Math.round(15 * esc)), b = boil(t);
  h.drawImage(camada, 0, 0); h.globalCompositeOperation = "source-atop"; h.globalAlpha = 0.72 * k; h.fillStyle = cor; h.fillRect(0, 0, W, H);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1 - 0.42 * k;
  for (let y = 0, i = 0; y < H; y += passo, i++) { const dx = (sorteio(b, i) > 0.78 ? (sorteio(b, i + 99) - 0.5) * 46 * esc : 0) * k, al = passo * (1 - 0.22 * k); g.drawImage(h.canvas, 0, y, W, al, dx, y, W, al); }
  g.restore();
};
/** teleporte em tiras: o corpo é fatiado na vertical, as tiras se fecham numa linha e somem. t 0..8 (para chegar, use 8 - t) */
export const tiras = (g: G, camada: HTMLCanvasElement, cx: number, meia: number, topo: number, base: number, t: number, cor = "#39e0d0") => {
  if (t <= 0) { colar(g, camada); return; } if (t > 8) return;
  const n = 9, u = sm(1, 6, t), w = (meia * 2) / n, A = base - topo;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  for (let i = 0; i < n; i++) { const x0 = cx - meia + i * w, dy = (i % 2 ? 1 : -1) * A * 0.12 * Math.sin(Math.min(1, t / 5) * Math.PI); g.globalAlpha = 1 - sm(5, 7, t); g.drawImage(camada, x0, topo, w, A, lerp(x0, cx, u), topo + dy, w * (1 - 0.95 * u), A); }
  const L = A * (1 - sm(5, 8, t) * 0.8), my = (topo + base) / 2; g.globalAlpha = sm(2, 5, t) * (1 - sm(6, 8, t));
  g.fillStyle = cor; g.fillRect(cx - meia * 0.07, my - L / 2, meia * 0.14, L); g.fillStyle = "#fffdf2"; g.fillRect(cx - meia * 0.03, my - L / 2, meia * 0.06, L);
  g.restore();
};
/** choque elétrico: alterna a cada 2 q o desenho normal, a silhueta escura em fundo claro espinhoso e a silhueta na cor */
export const eletrocutado = (g: G, camada: HTMLCanvasElement, c: P2, r: number, t: number, cor = "#ffd23c") => {
  const f = boil(t) % 3; if (f === 0) { colar(g, camada); return; }
  const s = telaLimpa(camada.width, camada.height, "choque"); s.drawImage(camada, 0, 0); s.globalCompositeOperation = "source-in"; s.fillStyle = f === 1 ? "#1b1030" : claro(cor, 0.3); s.fillRect(0, 0, camada.width, camada.height);
  if (f === 1) { g.save(); g.fillStyle = claro(cor, 0.75); estrela(g, c[0], c[1], r, 16, boil(t), 0.72, 0.7, 1.1); g.fill(); g.restore(); }
  colar(g, s.canvas);
};
/** corte com atraso: o risco aparece (3 q), clareia (2 q) e só DEPOIS as metades escorregam, com a borda em brasa.
 *  Para robô, pedra, parede ou arma (nunca gente). `a`-`b` = linha do corte em px da tela. */
export const corteAtrasado = (g: G, camada: HTMLCanvasElement, a: P2, b: P2, t: number, cor = "#ff5a36") => {
  if (t < 0) { colar(g, camada); return; }
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]), ab = Math.max(0, t - 5), co = Math.cos(ang), si = Math.sin(ang);
  for (const s of [1, -1]) {
    const h = telaLimpa(camada.width, camada.height, "corte");
    h.save(); h.translate(a[0], a[1]); h.rotate(ang); h.beginPath(); h.rect(-4000, s < 0 ? -4000 : 0, 8000, 4000); h.setTransform(1, 0, 0, 1, 0, 0); h.clip(); h.drawImage(camada, 0, 0); h.restore();
    if (ab > 0) { h.globalCompositeOperation = "source-atop"; h.strokeStyle = mistura("#ffe27a", cor, clamp(ab / 10, 0, 1)); h.lineWidth = 12; h.beginPath(); h.moveTo(a[0] - co * 3000, a[1] - si * 3000); h.lineTo(a[0] + co * 3000, a[1] + si * 3000); h.stroke(); }
    const d = s < 0 ? -(ab * 1.2 + ab * ab * 0.16) : 0; colar(g, h.canvas, 1, co * d, si * d); // a metade de cima escorrega pela rampa do corte
  }
  if (t < 6) {
    const u = clamp((t + 1) / 2, 0, 1); g.save(); g.lineCap = "round"; g.strokeStyle = cor; g.lineWidth = t < 3 ? 5 : 16; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(lerp(a[0], b[0], u), lerp(a[1], b[1], u)); g.stroke();
    g.strokeStyle = "#fffbe8"; g.lineWidth = t < 3 ? 2 : 7; g.stroke(); g.restore();
  }
};

// ---- 7) PORTAL: um RASGO no papel ---------------------------------------------------------------------------------------------------------
/** O ar é papel: aparece um furo, rasga em zigue-zague e abre em oval (10 q), com a beirada branca. Fecha em 4 q.
 *  Dentro desenha `dentro(g)` recortado (o outro lugar) ou um fundo escuro com riscos. Quem sai: rosto primeiro. */
export const rasgoPortal = (g: G, x: number, y: number, rx: number, ry: number, t: number, dura: number, o: { cor?: string; dentro?: (g: G) => void; seed?: number; ang?: number } = {}) => {
  const ab = t < 0 ? 0 : t < 10 ? 1 - Math.pow(1 - (t + 1) / 11, 2.4) : t < dura ? 1 : 1 - (t - dura + 1) / 5; if (ab <= 0.01) return;
  const seed = o.seed ?? 2, cor = o.cor ?? "#ffb52e", n = 26;
  const borda = (e: number, s: number) => {
    g.beginPath();
    for (let i = 0; i < n; i++) { const a = (i / n) * TAU, z = (i % 2 ? 1 : -1) * (0.05 + 0.07 * sorteio(seed + s, i)) * (1.6 - ab * 0.8); g.lineTo(Math.cos(a) * (rx * Math.pow(ab, 1.5) * (1 + z) + e), Math.sin(a) * (ry * Math.pow(ab, 0.6) * (1 + z) + e)); }
    g.closePath();
  };
  g.save(); g.translate(x, y); g.rotate(o.ang ?? 0);
  g.globalAlpha = 0.45; g.fillStyle = cor; borda(rx * 0.24, 0); g.fill(); g.globalAlpha = 1; g.fillStyle = "#fff8ea"; borda(rx * 0.13, 0); g.fill(); g.fillStyle = "#d9cdb8"; borda(rx * 0.045, 1); g.fill();
  g.save(); borda(0, 2); g.clip(); g.fillStyle = "#2a1a4a"; g.fillRect(-rx * 2, -ry * 2, rx * 4, ry * 4);
  if (o.dentro) o.dentro(g);
  else {
    g.strokeStyle = cor; g.globalAlpha = 0.8; g.lineWidth = rx * 0.05;
    for (let i = 0; i < 9; i++) { const a = sorteio(seed, i) * TAU, d = ((sorteio(seed, i + 9) + t * 0.05) % 1) * ry; g.beginPath(); g.moveTo(Math.cos(a) * d * 0.7, Math.sin(a) * d); g.lineTo(Math.cos(a) * d * 0.9, Math.sin(a) * d * 1.25); g.stroke(); }
  }
  g.restore(); g.restore();
};

// ---- 8) OUTROS PODERES -----------------------------------------------------------------------------------------------------------------------
/** lâmina girando: vira um disco elíptico cheio com cunhas claras. `t` 0..11, `incl` = achatamento */
export const discoLamina = (g: G, x: number, y: number, r: number, t: number, cor = "#5ee6ff", incl = 0.36, rot = -0.3) => {
  if (t < 0 || t > 11) return;
  const k = Math.min(1, (t + 1) / 2) * (1 - sm(8, 11, t));
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(1, incl); g.globalAlpha = 0.42 * k; g.fillStyle = cor; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fill(); g.globalAlpha = 0.95 * k;
  for (let i = 0; i < 5; i++) { const a = t * 1.9 + (i / 5) * TAU, w = 0.1 + 0.28 * sorteio(i, boil(t)); g.fillStyle = i % 2 ? "#fffdf2" : claro(cor, 0.5); g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, r * (0.9 + 0.1 * sorteio(i, 3)), a, a + w); g.closePath(); g.fill(); }
  g.lineWidth = r * 0.05; g.strokeStyle = claro(cor, 0.6); g.beginPath(); g.arc(0, 0, r, 0, TAU); g.stroke(); g.restore();
};
/** esfera carregada com elipses de átomo girando. `k` 0..1 carga; `aperta` 0..1 = encolhe 1 q antes de disparar */
export const esferaAtomo = (g: G, x: number, y: number, r: number, k: number, t: number, cor = "#ffb52e", aperta = 0) => {
  if (k <= 0.01) return;
  const R = r * (0.35 + 0.65 * k) * (1 - 0.55 * aperta), b = boil(t);
  g.save(); g.translate(x, y); g.globalAlpha = 0.25; g.fillStyle = cor; g.beginPath(); g.arc(0, 0, R * 2.1, 0, TAU); g.fill(); g.globalAlpha = 1;
  gomos(g, 0, 0, R * 1.05, 9, b, 1); g.fill(); g.fillStyle = claro(cor, 0.6); g.beginPath(); g.arc(0, 0, R * 0.74, 0, TAU); g.fill(); g.fillStyle = "#fffdf2"; g.beginPath(); g.arc(-R * 0.1, -R * 0.1, R * 0.46, 0, TAU); g.fill();
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI + t * 0.05, w = t * 0.42 + i * 2, ex = Math.cos(w + 4.4) * R * 2.1, ey = Math.sin(w + 4.4) * R * 2.1 * 0.32;
    g.save(); g.rotate(a); g.scale(1, 0.32); g.strokeStyle = claro(cor, 0.5); g.globalAlpha = 0.9 * k; g.lineWidth = R * 0.07; g.beginPath(); g.arc(0, 0, R * 2.1, w, w + 4.4); g.stroke(); g.restore();
    g.fillStyle = "#fffdf2"; g.beginPath(); g.arc(Math.cos(a) * ex - Math.sin(a) * ey, Math.sin(a) * ex + Math.cos(a) * ey, R * 0.15, 0, TAU); g.fill();
  }
  g.restore();
};
/** pulso em ondas: cúpulas de espinhos saindo do peito, uma a cada `cada` q */
export const pulsoOndas = (g: G, x: number, y: number, rMax: number, t: number, dura: number, cor = "#ff5ad1", cada = 7) => {
  if (t < 0) return;
  g.save();
  for (let n = 0; n * cada < Math.min(t + 1, dura); n++) {
    const u = (t - n * cada + 1) / 14, m = 28; if (u > 1) continue; const r = rMax * (1 - Math.pow(1 - u, 2)); g.globalAlpha = (1 - u) * 0.95;
    for (const [c, w] of [[cor, 0.09], ["#fffdf2", 0.035]] as [string, number][]) {
      g.strokeStyle = c; g.lineWidth = rMax * w * (1 - u * 0.6); g.beginPath();
      for (let i = 0; i < m * 2; i++) { const a = (i / (m * 2)) * TAU, rr = r * (i % 2 ? 1.12 + 0.1 * sorteio(n, i) : 0.96); g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
      g.closePath(); g.stroke();
    }
  }
  g.restore();
};
/** chicote líquido: fio branco que engrossa em fita brilhante. `k` 0..1 = quanto já saiu; `curva` = barriga em px */
export const chicote = (g: G, a: P2, b: P2, curva: number, w: number, k: number, t: number, cor = "#ff5ad1") => {
  if (k <= 0.01) return;
  const n = 30, gro = sm(0.25, 0.8, k), dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
  const pt = (u: number): P2 => { const v = u * k, o = Math.sin(v * Math.PI) * curva + Math.sin(v * 9 - t * 0.35) * w * 0.9 * v * (1 - k * 0.5); return [a[0] + dx * v - (dy / L) * o, a[1] + dy * v + (dx / L) * o]; };
  const fita = (off: number, lw: number, c: string, u0 = 0, u1 = 1) => {
    g.strokeStyle = c; g.lineCap = "round";
    for (let i = Math.floor(u0 * n); i < u1 * n; i++) { const p = pt(i / n), q = pt((i + 1) / n), l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, s = 1 - 0.65 * (i / n), nx = (-(q[1] - p[1]) / l) * off * s, ny = ((q[0] - p[0]) / l) * off * s; g.lineWidth = Math.max(1.5, lw * s); g.beginPath(); g.moveTo(p[0] + nx, p[1] + ny); g.lineTo(q[0] + nx, q[1] + ny); g.stroke(); }
  };
  g.save(); fita(0, w * (0.15 + 0.95 * gro) * 1.18, escuro(cor, 0.3)); fita(0, w * (0.15 + 0.95 * gro), gro < 0.15 ? "#fffdf2" : cor);
  fita(-w * 0.24 * gro, w * 0.16, claro(cor, 0.85), 0.04, 0.86); fita(w * 0.2 * gro, w * 0.07, claro(cor, 0.5), 0.1, 0.7); g.restore();
};
/** esfera de lava que esfria: respingos voltam para dentro (18 q), depois amarelo -> vermelho -> crosta escura rachada */
export const esferaLava = (g: G, x: number, y: number, r: number, t: number, o: { esfria?: number; seed?: number } = {}) => {
  if (t < 0) return;
  const jun = sm(0, 18, t), q = clamp((t - 18) / (o.esfria ?? 22), 0, 1), b = q > 0.5 ? 0 : boil(t), seed = o.seed ?? 3, R = r * (0.45 + 0.55 * jun);
  g.save();
  if (jun < 1) for (let i = 0; i < 18; i++) { const a = sorteio(seed, i) * TAU, d = r * (0.8 + 2.4 * (1 - jun) * (0.6 + sorteio(seed, i + 20))), s = r * (0.1 + 0.16 * sorteio(seed, i + 40)); g.fillStyle = i % 2 ? "#ff7a1e" : "#ffc93a"; g.beginPath(); g.ellipse(x + Math.cos(a) * d, y + Math.sin(a) * d, s * 1.9, s * 0.7, a, 0, TAU); g.fill(); }
  g.fillStyle = q < 0.5 ? mistura("#ff8a1e", "#e0321e", q * 2) : mistura("#e0321e", "#2c2228", (q - 0.5) * 2); g.beginPath();
  for (let i = 0; i < 40; i++) { const a = (i / 40) * TAU, rr = R * (1 + 0.1 * (1 - q) * (sorteio(seed + b, i) - 0.5)); g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
  g.closePath(); g.fill(); g.clip(); g.strokeStyle = mistura("#fff0a0", "#ff9a2a", q); g.lineCap = g.lineJoin = "round";
  for (let i = 0; i < 12; i++) {
    g.lineWidth = r * (0.11 - 0.07 * q) * (0.6 + 0.8 * sorteio(seed, i + 80)); let px = x + (sorteio(seed, i + 90) - 0.5) * 1.8 * r, py = y + (sorteio(seed, i + 110) - 0.5) * 1.8 * r, a = sorteio(seed, i + 130) * TAU;
    g.beginPath(); g.moveTo(px, py); for (let j = 0; j < 5; j++) { a += (sorteio(seed + i, j + b) - 0.5) * 2; px += Math.cos(a) * r * 0.24; py += Math.sin(a) * r * 0.24; g.lineTo(px, py); } g.stroke();
  }
  g.restore();
};
/** estrago que FICA: a borda em brasa esfria devagar (t em quadros). Use em buraco, sulco ou cratera em TODOS os planos seguintes. */
export const corBrasa = (t: number) => (t < 12 ? mistura("#fff0a0", "#ff9a2a", t / 12) : mistura("#ff9a2a", "#8a3020", sm(12, 150, t)));
