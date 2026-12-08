// EFEITOS 2D das ações (relatório "Ações e superpoderes de bonecos"): linhas de velocidade, poeira, anel de choque,
// rachadura, aura, brilho, raio de energia, faíscas, nuvem de briga, tremor de tela por trauma, hit-stop e quadro de impacto.
// Tudo é função do quadro (idade do efeito) e de uma semente: nada guarda estado.
import { clamp, lerp } from "./papel";

type G = CanvasRenderingContext2D;
/** número pseudo-aleatório estável (mulberry32: igual em qualquer máquina) */
export const sorteio = (seed: number, i = 0) => {
  let t = (Math.imul(seed | 0, 0x9e3779b1) ^ Math.imul(i | 0, 0x85ebca6b)) >>> 0;
  t = (t + 0x6d2b79f5) >>> 0; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const ruido = (x: number, seed: number) => { // ruído suave 1D (valor interpolado)
  const i = Math.floor(x), u = x - i, s = u * u * (3 - 2 * u);
  return lerp(sorteio(seed, i) * 2 - 1, sorteio(seed, i + 1) * 2 - 1, s);
};

// ---- câmera: tremor por trauma e hit-stop ----------------------------------------------------------------------------
export type Impacto = { f: number; forca: number };
/** tremor de tela (Eiserloh): cada impacto soma trauma (0..1) que cai `queda`/s; deslocamento = trauma² × ruído suave.
 *  Recalculado da lista de impactos, sem acumular. Devolve [dx px, dy px, rot graus]. */
export const tremorTela = (f: number, impactos: Impacto[], o: { fps?: number; queda?: number; px?: number; graus?: number; seed?: number } = {}): [number, number, number] => {
  const fps = o.fps ?? 30, queda = o.queda ?? 1.6, seed = o.seed ?? 7;
  let tr = 0;
  for (const im of impactos) if (f >= im.f) tr += Math.max(0, im.forca - ((f - im.f) / fps) * queda);
  tr = clamp(tr, 0, 1); const k = tr * tr, t = (f / fps) * 22;
  return [ruido(t, seed) * (o.px ?? 26) * k, ruido(t + 100, seed) * (o.px ?? 26) * k, ruido(t + 200, seed) * (o.graus ?? 3) * k];
};
/** hit-stop: congela o relógio da AÇÃO por `dur` quadros a cada golpe (câmera e partículas seguem no quadro real).
 *  30 fps: leve 2-3 q, médio 4-5, forte 6-8 (acima de ~10 parece travamento). */
export const hitStop = (f: number, golpes: { f: number; dur: number }[]) => {
  let q = f;
  for (const g of golpes) if (f > g.f) q -= Math.min(f - g.f, g.dur);
  return q;
};
/** quadro de impacto (1-2 q): tela em preto e branco invertido, como nos animes. `k` 0..1. */
export const quadroDeImpacto = (g: G, w: number, h: number, k: number) => {
  if (k <= 0) return;
  g.save(); g.globalAlpha = k; g.globalCompositeOperation = "difference"; g.fillStyle = "#fff"; g.fillRect(0, 0, w, h);
  g.globalCompositeOperation = "saturation"; g.fillStyle = "#000"; g.fillRect(0, 0, w, h); g.restore();
};

// ---- movimento -------------------------------------------------------------------------------------------------------
/** linhas de velocidade atrás de quem corre: `ang` = direção do movimento (rad); as linhas vão para trás */
export const linhasVelocidade = (g: G, x: number, y: number, ang: number, k: number, f: number, o: { n?: number; larg?: number; alt?: number; comp?: number; cor?: string; seed?: number } = {}) => {
  if (k <= 0.01) return;
  const n = o.n ?? 12, larg = o.larg ?? 260, alt = o.alt ?? 520, comp = o.comp ?? 320, seed = o.seed ?? 3;
  const dx = Math.cos(ang), dy = Math.sin(ang), px = -dy, py = dx;
  g.save(); g.strokeStyle = o.cor ?? "rgba(255,255,255,0.9)"; g.lineCap = "round";
  for (let i = 0; i < n; i++) {
    const fase = (f * 0.18 + sorteio(seed, i)) % 1, off = (sorteio(seed, i + 50) - 0.5) * alt;
    const l = comp * (0.4 + sorteio(seed, i + 90) * 0.6) * k, ini = larg * 0.3 + fase * larg;
    const a0 = [x - dx * ini + px * off, y - dy * ini + py * off], a1 = [a0[0] - dx * l, a0[1] - dy * l];
    g.globalAlpha = (1 - fase) * 0.75 * k; g.lineWidth = 3 + sorteio(seed, i + 7) * 5;
    g.beginPath(); g.moveTo(a0[0], a0[1]); g.lineTo(a1[0], a1[1]); g.stroke();
  }
  g.restore();
};
/** nuvem de poeira no chão: `idade` em quadros desde o contato; some em ~`vida` quadros */
export const poeira = (g: G, x: number, y: number, idade: number, o: { forca?: number; vida?: number; dir?: number; cor?: string; seed?: number } = {}) => {
  const vida = o.vida ?? 22, forca = o.forca ?? 1, seed = o.seed ?? 11, dir = o.dir ?? 0;
  if (idade < 0 || idade > vida) return;
  const u = idade / vida, n = 9;
  g.save(); g.fillStyle = o.cor ?? "#d9c9ac";
  for (let i = 0; i < n; i++) {
    const lado = i % 2 ? 1 : -1, sp = (0.4 + sorteio(seed, i) * 0.8) * forca;
    const vx = lado * sp * (dir ? (lado === Math.sign(dir) ? 0.4 : 1.4) : 1);
    const px = x + vx * 150 * (1 - Math.pow(1 - u, 2.4)), py = y - 10 - sorteio(seed, i + 30) * 50 * forca * Math.sin(u * Math.PI * 0.8);
    const r = (18 + sorteio(seed, i + 60) * 26) * forca * (0.5 + u);
    g.globalAlpha = (1 - u) * 0.75; g.beginPath(); g.arc(px, py, r, 0, Math.PI * 2); g.fill();
  }
  g.restore();
};
/** anel de choque no chão (pouso de herói, soco no chão) */
export const anelChoque = (g: G, x: number, y: number, idade: number, o: { raio?: number; vida?: number; cor?: string; achatado?: number } = {}) => {
  const vida = o.vida ?? 14; if (idade < 0 || idade > vida) return;
  const u = idade / vida, r = (o.raio ?? 320) * (1 - Math.pow(1 - u, 3));
  g.save(); g.strokeStyle = o.cor ?? "#fff"; g.globalAlpha = 1 - u; g.lineWidth = 16 * (1 - u) + 2;
  g.beginPath(); g.ellipse(x, y, r, r * (o.achatado ?? 0.22), 0, 0, Math.PI * 2); g.stroke(); g.restore();
};
/** rachadura no chão (fica: "permanência" do impacto). `k` 0..1 cresce rápido. */
export const rachadura = (g: G, x: number, y: number, k: number, o: { raio?: number; seed?: number; cor?: string } = {}) => {
  if (k <= 0) return;
  const seed = o.seed ?? 5, R = (o.raio ?? 220) * k;
  g.save(); g.strokeStyle = o.cor ?? "rgba(30,20,15,0.8)"; g.lineWidth = 5; g.lineJoin = "round";
  for (let i = 0; i < 7; i++) {
    let a = (i / 7) * Math.PI * 2 + sorteio(seed, i) * 0.5, px = x, py = y;
    g.beginPath(); g.moveTo(px, py);
    for (let s = 1; s <= 4; s++) { a += (sorteio(seed, i * 10 + s) - 0.5) * 0.9; px += Math.cos(a) * R * 0.25; py += Math.sin(a) * R * 0.25 * 0.25; g.lineTo(px, py); }
    g.stroke();
  }
  g.restore();
};

// ---- energia ---------------------------------------------------------------------------------------------------------
/** brilho redondo (mão carregando, faísca). Mistura "lighter": soma luz. */
export const brilho = (g: G, x: number, y: number, r: number, cor: string, k = 1) => {
  if (k <= 0 || r <= 0) return;
  g.save(); g.globalAlpha = clamp(k, 0, 1) * 0.85;
  const gr = g.createRadialGradient(x, y, 0, x, y, r);
  gr.addColorStop(0, "#ffffff"); gr.addColorStop(0.18, "#ffffff"); gr.addColorStop(0.35, cor); gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
  g.globalCompositeOperation = "lighter"; g.globalAlpha = clamp(k, 0, 1) * 0.5;
  const g2 = g.createRadialGradient(x, y, 0, x, y, r * 0.4); g2.addColorStop(0, cor); g2.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = g2; g.beginPath(); g.arc(x, y, r * 0.4, 0, Math.PI * 2); g.fill(); g.restore();
};
/** aura ondulante em volta do corpo (telecinese, poder carregando) */
export const aura = (g: G, cx: number, cy: number, rx: number, ry: number, cor: string, k: number, f: number, seed = 2) => {
  if (k <= 0.01) return;
  g.save();
  for (let c = 2; c >= 0; c--) { // de fora para dentro: camadas da cor, translúcidas (vale em fundo claro e escuro)
    g.globalAlpha = k * (0.16 + c * 0.05); g.fillStyle = cor; g.beginPath();
    for (let i = 0; i <= 48; i++) {
      const a = (i / 48) * Math.PI * 2, w = 1 + 0.07 * ruido(i * 0.7 + f * 0.25 + c * 9, seed) + (a > Math.PI ? 0.12 * Math.max(0, -Math.sin(a)) * ruido(f * 0.4 + i, seed + 1) : 0);
      const px = cx + Math.cos(a) * rx * w * (1 + c * 0.12), py = cy + Math.sin(a) * ry * w * (1 + c * 0.08);
      i ? g.lineTo(px, py) : g.moveTo(px, py);
    }
    g.fill();
  }
  g.restore();
};
/** raio de energia saindo das mãos: núcleo branco, borda colorida, ondulação e faíscas */
export const raioEnergia = (g: G, x0: number, y0: number, x1: number, y1: number, larg: number, cor: string, k: number, f: number) => {
  if (k <= 0.01) return;
  const ang = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0), w = larg * k * (1 + 0.08 * Math.sin(f * 1.7));
  g.save(); g.translate(x0, y0); g.rotate(ang); g.globalCompositeOperation = "lighter";
  for (const [esc, a, c] of [[1.6, 0.25, cor], [1, 0.8, cor], [0.45, 1, "#fff"]] as [number, number, string][]) {
    g.globalAlpha = a * k; g.fillStyle = c; g.beginPath(); g.moveTo(0, -w * esc * 0.5);
    for (let i = 0; i <= 20; i++) { const u = i / 20; g.lineTo(u * L, -w * esc * 0.5 * (1 + 0.1 * Math.sin(u * 30 - f * 2))); }
    g.arc(L, 0, w * esc * 0.5, -Math.PI / 2, Math.PI / 2);
    for (let i = 20; i >= 0; i--) { const u = i / 20; g.lineTo(u * L, w * esc * 0.5 * (1 + 0.1 * Math.sin(u * 30 + f * 2))); }
    g.closePath(); g.fill();
  }
  g.restore();
  brilho(g, x0, y0, larg * 1.4 * k, cor, k);
};
/** faíscas que voam para fora de um ponto (teleporte, golpe): `idade` em quadros */
export const faiscas = (g: G, x: number, y: number, idade: number, cor: string, o: { n?: number; vida?: number; raio?: number; seed?: number } = {}) => {
  const vida = o.vida ?? 16; if (idade < 0 || idade > vida) return;
  const u = idade / vida, n = o.n ?? 14, seed = o.seed ?? 9;
  g.save(); g.globalCompositeOperation = "lighter"; g.strokeStyle = cor; g.lineCap = "round";
  for (let i = 0; i < n; i++) {
    const a = sorteio(seed, i) * Math.PI * 2, v = (o.raio ?? 220) * (0.5 + sorteio(seed, i + 40) * 0.6);
    const d0 = v * (1 - Math.pow(1 - u, 2)), d1 = d0 - 30 * (1 - u);
    g.globalAlpha = 1 - u; g.lineWidth = 5 * (1 - u) + 1;
    g.beginPath(); g.moveTo(x + Math.cos(a) * d1, y + Math.sin(a) * d1); g.lineTo(x + Math.cos(a) * d0, y + Math.sin(a) * d0); g.stroke();
  }
  g.restore();
};
/** nuvem de briga de desenho (bola de poeira com braços, pernas e estrelas saindo) */
export const nuvemBriga = (g: G, x: number, y: number, r: number, f: number, seed = 4, pele = "#c98f62") => {
  g.save();
  for (let i = 0; i < 4; i++) { // membros que aparecem e somem
    const j = Math.floor(f / 4) + i * 7, a = sorteio(seed, j) * Math.PI * 2, L = r * (0.95 + sorteio(seed, j + 3) * 0.3);
    g.strokeStyle = pele; g.lineWidth = 26; g.lineCap = "round";
    g.beginPath(); g.moveTo(x + Math.cos(a) * r * 0.5, y + Math.sin(a) * r * 0.5); g.lineTo(x + Math.cos(a) * L, y + Math.sin(a) * L); g.stroke();
  }
  g.fillStyle = "#e8dcc4";
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + f * 0.05, w = r * (0.55 + 0.18 * ruido(i + f * 0.6, seed));
    g.beginPath(); g.arc(x + Math.cos(a) * r * 0.45, y + Math.sin(a) * r * 0.35, w * 0.6, 0, Math.PI * 2); g.fill();
  }
  g.fillStyle = "#ffd400";
  for (let i = 0; i < 3; i++) { // estrelinhas
    const a = f * 0.3 + i * 2.1, sx = x + Math.cos(a) * r * 0.9, sy = y - r * 0.5 + Math.sin(a) * r * 0.3;
    g.beginPath(); for (let k = 0; k < 10; k++) { const rr = k % 2 ? 9 : 22, aa = (k / 10) * Math.PI * 2; g.lineTo(sx + Math.cos(aa) * rr, sy + Math.sin(aa) * rr); } g.fill();
  }
  g.restore();
};
/** "Z" do sono subindo */
export const zzz = (g: G, x: number, y: number, f: number, k = 1, esc = 1) => {
  if (k <= 0) return;
  g.save(); g.fillStyle = "#3a3a6a"; g.textAlign = "center";
  for (let i = 0; i < 3; i++) {
    const u = ((f / 45 + i / 3) % 1);
    g.globalAlpha = k * Math.sin(u * Math.PI); g.font = `900 ${(30 + u * 40) * esc}px sans-serif`;
    g.fillText("Z", x + (u * 60 + Math.sin(u * 6) * 12) * esc, y - u * 160 * esc);
  }
  g.restore();
};
/** sombra no chão que encolhe com a altura (vende o pulo e o voo) */
export const sombraAltura = (g: G, x: number, chao: number, rx: number, alturaPx: number) => {
  const k = 1 / (1 + Math.max(0, alturaPx) / 260);
  g.save(); g.fillStyle = `rgba(30,22,15,${0.25 * k})`; g.beginPath(); g.ellipse(x, chao, rx * (0.4 + 0.6 * k), rx * 0.13 * (0.4 + 0.6 * k), 0, 0, Math.PI * 2); g.fill(); g.restore();
};
