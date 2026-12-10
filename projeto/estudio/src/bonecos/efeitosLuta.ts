// EFEITOS DE LUTA (relatório "Lutas e poderes de anime"). Só técnica: nada copiado de anime nenhum.
// Tudo é função do quadro (idade do efeito em quadros, 30 fps) e de uma semente: nada guarda estado, cada bloco do
// render sai igual. Regras de ofício que estes efeitos seguem:
//  - smear e rastro de golpe: 1-2 quadros no smear, 4-7 no rastro de corte, seguindo o ARCO do golpe;
//  - quadro de impacto: 1-3 quadros, chapado e de alto contraste, em no máximo 1-3 golpes por vídeo;
//  - explosão: clarão 1-2 q, a ONDA DE CHOQUE vem antes do fogo, tamanho máximo em 4-5 q, o miolo nunca encolhe de
//    repente (ele se desfaz por buracos/erosão), fumaça em 2 ondas, destroços em cubos chapados;
//  - energia em 3 camadas: miolo branco, brilho saturado, halo largo (mistura "lighter");
//  - "boil" de desenho: a forma muda a cada 2-3 quadros (tempo quantizado), não a cada quadro.
import { clamp, lerp } from "./papel";
import { sorteio } from "./efeitos2d";

type G = CanvasRenderingContext2D;
type P2 = [number, number];
/** tempo "em dois/três": o desenho do efeito só muda a cada `passo` quadros (boil) */
export const boil = (f: number, passo = 2) => Math.floor(f / passo);
const ruido = (x: number, seed: number) => { const i = Math.floor(x), u = x - i, s = u * u * (3 - 2 * u); return lerp(sorteio(seed, i) * 2 - 1, sorteio(seed, i + 1) * 2 - 1, s); };
const smooth = (a: number, b: number, x: number) => { const t = clamp((x - a) / (b - a || 1), 0, 1); return t * t * (3 - 2 * t); };

// ---- golpes --------------------------------------------------------------------------------------------------------------
/** smear em arco: meia-lua chapada que o punho, o pé ou a arma deixam no caminho (de `a0` a `a1`, em radianos, em volta
 *  de `centro`, raio `r`). k 0..1 = força (1-2 quadros só). Mais grosso no fim do arco (onde o golpe chega). */
export const smearArco = (g: G, centro: P2, r: number, a0: number, a1: number, larg: number, k: number, cor = "rgba(255,255,255,0.92)") => {
  if (k <= 0.01) return;
  const n = 18, [cx, cy] = centro;
  g.save(); g.fillStyle = cor; g.globalAlpha = clamp(k, 0, 1); g.beginPath();
  for (let i = 0; i <= n; i++) { const u = i / n, a = lerp(a0, a1, u), w = larg * Math.pow(u, 1.6); g.lineTo(cx + Math.cos(a) * (r + w * 0.5), cy + Math.sin(a) * (r + w * 0.5)); }
  for (let i = n; i >= 0; i--) { const u = i / n, a = lerp(a0, a1, u), w = larg * Math.pow(u, 1.6); g.lineTo(cx + Math.cos(a) * (r - w * 0.5), cy + Math.sin(a) * (r - w * 0.5)); }
  g.closePath(); g.fill(); g.restore();
};
/** rastro de corte (arma): meia-lua que nasce no golpe e some em `vida` quadros (4-7), afinando da ponta para o cabo.
 *  `idade` em quadros desde o começo do corte. Cor em 3 camadas (halo, cor, miolo branco). */
export const rastroCorte = (g: G, centro: P2, r: number, a0: number, a1: number, idade: number, o: { vida?: number; larg?: number; cor?: string } = {}) => {
  const vida = o.vida ?? 6; if (idade < 0 || idade > vida) return;
  const u = idade / vida, larg = (o.larg ?? r * 0.32) * (1 - u * 0.7), fim = lerp(a0, a1, clamp(idade / 2, 0, 1)), ini = lerp(a0, fim, smooth(0.2, 1, u));
  g.save(); g.globalCompositeOperation = "lighter";
  for (const [esc, a, c] of [[1.7, 0.25, o.cor ?? "#7fd8ff"], [1, 0.7, o.cor ?? "#7fd8ff"], [0.4, 1, "#ffffff"]] as [number, number, string][]) {
    g.globalAlpha = a * (1 - u); g.fillStyle = c; g.beginPath(); const n = 20;
    for (let i = 0; i <= n; i++) { const t = i / n, ang = lerp(ini, fim, t), w = larg * esc * Math.sin(t * Math.PI * 0.5 + 0.15); g.lineTo(centro[0] + Math.cos(ang) * (r + w * 0.3), centro[1] + Math.sin(ang) * (r + w * 0.3)); }
    for (let i = n; i >= 0; i--) { const t = i / n, ang = lerp(ini, fim, t), w = larg * esc * Math.sin(t * Math.PI * 0.5 + 0.15); g.lineTo(centro[0] + Math.cos(ang) * (r - w * 0.7), centro[1] + Math.sin(ang) * (r - w * 0.7)); }
    g.closePath(); g.fill();
  }
  g.restore();
};
/** estrela de acerto (o "pow" chapado no ponto de contato): pontas irregulares, some em ~8 q */
export const estrelaAcerto = (g: G, x: number, y: number, idade: number, r: number, o: { cor?: string; seed?: number; vida?: number } = {}) => {
  const vida = o.vida ?? 8; if (idade < 0 || idade > vida) return;
  const u = idade / vida, seed = o.seed ?? 3, n = 11, R = r * (0.6 + 0.5 * Math.min(1, idade / 2));
  g.save(); g.globalAlpha = 1 - u * u;
  for (const [esc, c] of [[1, o.cor ?? "#ffd23c"], [0.55, "#ffffff"]] as [number, string][]) {
    g.fillStyle = c; g.beginPath();
    for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * Math.PI * 2 + sorteio(seed, 99) * 3, rr = (i % 2 ? 0.42 : 0.8 + sorteio(seed, i) * 0.5) * R * esc; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
    g.closePath(); g.fill();
  }
  g.restore();
};

// ---- quadro de impacto e linhas de foco ---------------------------------------------------------------------------------
export type TipoImpacto = "inverter" | "silhueta" | "preto" | "branco";
/** quadro de impacto "de anime": 1-3 q por golpe forte.
 *  inverter = cores trocadas; silhueta = tudo vira preto/branco chapado (limiar); preto/branco = tela chapada com
 *  linhas radiais saindo do ponto. `centro` = ponto do acerto. Use poucas vezes (o olho cansa). */
export const quadroImpactoAnime = (g: G, w: number, h: number, tipo: TipoImpacto, centro: P2, f: number, seed = 1) => {
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0);
  if (tipo === "inverter") { g.globalCompositeOperation = "difference"; g.fillStyle = "#fff"; g.fillRect(0, 0, w, h); }
  else if (tipo === "silhueta") {
    const img = g.getImageData(0, 0, w, h), d = img.data;
    for (let i = 0; i < d.length; i += 4) { const l = d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11, v = l > 150 ? 255 : 0; d[i] = d[i + 1] = d[i + 2] = 255 - v; }
    g.putImageData(img, 0, 0);
  } else { g.fillStyle = tipo === "preto" ? "#0b0b10" : "#ffffff"; g.globalAlpha = 0.9; g.fillRect(0, 0, w, h); g.globalAlpha = 1; }
  linhasFoco(g, centro[0], centro[1], Math.hypot(w, h), 1, f, { cor: tipo === "preto" || tipo === "silhueta" ? "#ffffff" : "#0b0b10", n: 44, vazio: Math.min(w, h) * 0.12, seed });
  g.restore();
};
/** linhas de foco (radiais, apontando para o alvo): o fundo "corre" e o personagem fica nítido no meio.
 *  Mudam a cada 2 quadros (boil). `vazio` = raio limpo no centro. */
export const linhasFoco = (g: G, x: number, y: number, R: number, k: number, f: number, o: { n?: number; cor?: string; vazio?: number; seed?: number; passo?: number } = {}) => {
  if (k <= 0.01) return;
  const n = o.n ?? 60, b = boil(f, o.passo ?? 2), seed = (o.seed ?? 5) + b * 31, v = o.vazio ?? R * 0.2;
  g.save(); g.fillStyle = o.cor ?? "#ffffff"; g.globalAlpha = clamp(k, 0, 1) * 0.85;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + (sorteio(seed, i) - 0.5) * 0.12, w = 0.006 + sorteio(seed, i + 300) * 0.02, r0 = v * (0.8 + sorteio(seed, i + 600) * 0.8);
    g.beginPath(); g.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0);
    g.lineTo(x + Math.cos(a - w) * R, y + Math.sin(a - w) * R); g.lineTo(x + Math.cos(a + w) * R, y + Math.sin(a + w) * R); g.closePath(); g.fill();
  }
  g.restore();
};

// ---- explosão --------------------------------------------------------------------------------------------------------------
/** explosão de desenho, quadro a quadro (idade em quadros, R = raio máximo do fogo em px):
 *  q0-1 clarão branco; q0-4 onda de choque (anel) na frente; q1-5 a bola de fogo incha até R (esferas que se
 *  sobrepõem); depois NÃO encolhe: abre buracos (erosão) e vira fumaça em 2 ondas; destroços em cubos voam em parábola.
 *  tamanho: "pequena" ~ 24 q, "media" ~ 40 q, "enorme" ~ 70 q (fumaça fica mais). */
export const explosao = (g: G, x: number, y: number, idade: number, R: number, o: { seed?: number; tamanho?: "pequena" | "media" | "enorme"; cor?: string; chao?: number } = {}) => {
  const tam = o.tamanho ?? "media", vida = tam === "pequena" ? 24 : tam === "media" ? 40 : 70, seed = o.seed ?? 7;
  if (idade < 0 || idade > vida) return;
  const t = idade, b = boil(t, 2), chao = o.chao ?? y + R * 0.6;
  g.save();
  // 1) clarão (1-2 q)
  if (t < 2) { g.globalAlpha = t < 1 ? 1 : 0.5; const gr = g.createRadialGradient(x, y, 0, x, y, R * 2.4); gr.addColorStop(0, "#ffffff"); gr.addColorStop(0.5, "rgba(255,250,220,0.9)"); gr.addColorStop(1, "rgba(255,240,200,0)"); g.fillStyle = gr; g.beginPath(); g.arc(x, y, R * 2.4, 0, Math.PI * 2); g.fill(); g.globalAlpha = 1; }
  // 2) onda de choque: anel que corre na frente do fogo
  if (t < 9) { const u = t / 9, rr = R * (0.4 + 2.2 * (1 - Math.pow(1 - u, 3))); g.strokeStyle = "#ffffff"; g.globalAlpha = 1 - u; g.lineWidth = R * 0.12 * (1 - u) + 2; g.beginPath(); g.ellipse(x, y, rr, rr * 0.82, 0, 0, Math.PI * 2); g.stroke(); g.globalAlpha = 1; }
  // 3) fumaça (2 ondas, atrás do fogo, sobe devagar)
  for (const [ini, dur, cor] of [[6, vida * 0.55, "#5d5560"], [12, vida * 0.8, "#857c84"]] as [number, number, string][]) {
    const u = (t - ini) / dur; if (u < 0 || u > 1) continue;
    g.fillStyle = cor; g.globalAlpha = 0.85 * (1 - smooth(0.55, 1, u));
    for (let i = 0; i < 9; i++) {
      const a = sorteio(seed + ini, i) * Math.PI * 2, d = R * (0.5 + 0.6 * sorteio(seed + ini, i + 20)) * (0.6 + u * 0.6);
      const px = x + Math.cos(a) * d, py = y + Math.sin(a) * d * 0.6 - u * R * 1.3, rr = R * (0.35 + sorteio(seed + ini, i + 40) * 0.25) * (0.8 + u * 0.7) * (1 - smooth(0.6, 1, u) * 0.6);
      g.beginPath(); g.arc(px, py, rr, 0, Math.PI * 2); g.fill();
    }
  }
  g.globalAlpha = 1;
  // 4) bola de fogo: esferas chapadas que incham até R em ~5 q e depois se desfazem por buracos
  const cresce = 1 - Math.pow(1 - clamp((t - 1) / 4, 0, 1), 3), erode = smooth(vida * 0.18, vida * 0.62, t);
  if (t >= 1 && erode < 1) {
    const camadas: [number, string][] = [[1, o.cor ?? "#ff6a2a"], [0.78, "#ffb43a"], [0.52, "#fff1a8"]];
    for (const [esc, cor] of camadas) {
      g.fillStyle = cor;
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + sorteio(seed, i) * 0.6, d = R * 0.45 * esc * cresce, rr = R * 0.5 * esc * cresce * (0.85 + 0.25 * sorteio(seed + b, i)) * (1 + 0.15 * (t / vida));
        const px = x + Math.cos(a) * d, py = y + Math.sin(a) * d * 0.8 - (t / vida) * R * 0.5;
        // erosão: cada esfera some num quadro diferente (buracos), as de dentro por último
        if (sorteio(seed, i + 70) * (1.1 - esc * 0.3) < erode) continue;
        g.beginPath(); g.arc(px, py, rr, 0, Math.PI * 2); g.fill();
      }
    }
  }
  // 5) destroços em cubos chapados (parábola, giram, quicam no chão)
  for (let i = 0; i < 12; i++) {
    const a = -Math.PI * (0.1 + 0.8 * sorteio(seed, i + 90)), v = R * (0.18 + 0.2 * sorteio(seed, i + 110)), tt = Math.max(0, t - 1);
    let px = x + Math.cos(a) * v * tt * 0.9, py = y + Math.sin(a) * v * tt * 0.9 + 0.5 * (R * 0.035) * tt * tt;
    if (py > chao) py = chao; if (tt < 1 || tt > vida * 0.8) continue; // no 1º quadro estão todos no miolo (escondidos pelo clarão)
    const s = R * (0.04 + 0.05 * sorteio(seed, i + 130)), rot = tt * (0.3 + sorteio(seed, i + 150)) * (i % 2 ? 1 : -1);
    g.save(); g.translate(px, py); g.rotate(rot); g.fillStyle = i % 3 ? "#3a3033" : "#6b5a4e"; g.globalAlpha = 1 - smooth(vida * 0.6, vida * 0.8, tt); g.fillRect(-s, -s, s * 2, s * 2); g.restore();
  }
  g.restore();
};
/** cratera que FICA no chão depois do golpe (permanência): elipse escura com borda clara e pedras */
export const cratera = (g: G, x: number, chao: number, r: number, k = 1, seed = 4) => {
  if (k <= 0) return; const R = r * k;
  g.save(); g.fillStyle = "rgba(40,30,30,0.55)"; g.beginPath(); g.ellipse(x, chao + R * 0.04, R, R * 0.2, 0, 0, Math.PI * 2); g.fill();
  g.strokeStyle = "rgba(255,255,255,0.35)"; g.lineWidth = R * 0.04; g.beginPath(); g.ellipse(x, chao, R * 1.02, R * 0.21, 0, Math.PI * 1.05, Math.PI * 1.95); g.stroke();
  g.fillStyle = "#6b5a4e"; for (let i = 0; i < 7; i++) { const a = sorteio(seed, i) * Math.PI * 2, d = R * (1 + 0.25 * sorteio(seed, i + 9)); g.fillRect(x + Math.cos(a) * d, chao + Math.sin(a) * d * 0.2 - R * 0.05, R * 0.07, R * 0.06); }
  g.restore();
};

// ---- eletricidade e feixe -----------------------------------------------------------------------------------------------
/** raio elétrico entre dois pontos por deslocamento do ponto médio; a forma muda num ciclo irregular (segura 2, 1, 3
 *  quadros), com 3 camadas (halo, cor, miolo branco) e galhos. */
export const raioEletrico = (g: G, a: P2, b: P2, f: number, o: { cor?: string; larg?: number; seed?: number; galhos?: number; k?: number } = {}) => {
  const k = o.k ?? 1; if (k <= 0.01) return;
  const ciclo = [2, 1, 3], tot = 6, base = Math.floor(f / tot) * 3; let r = f % tot, j = 0; while (r >= ciclo[j]) { r -= ciclo[j]; j++; }
  const seed = (o.seed ?? 1) * 1000 + base + j, L = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const pontos = (p0: P2, p1: P2, rug: number, sd: number): P2[] => {
    let pts: P2[] = [p0, p1];
    for (let n = 0; n < 5; n++) {
      const nv: P2[] = [pts[0]];
      for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], l = Math.hypot(x1 - x0, y1 - y0), off = (sorteio(sd, n * 64 + i) - 0.5) * l * rug; nv.push([(x0 + x1) / 2 - ((y1 - y0) / (l || 1)) * off, (y0 + y1) / 2 + ((x1 - x0) / (l || 1)) * off], pts[i]); }
      pts = nv;
    }
    return pts;
  };
  const traco = (pts: P2[], larg: number) => {
    for (const [esc, al, c] of [[3.2, 0.25, o.cor ?? "#8fd8ff"], [1.6, 0.8, o.cor ?? "#8fd8ff"], [0.6, 1, "#ffffff"]] as [number, number, string][]) {
      g.strokeStyle = c; g.globalAlpha = al * k; g.lineWidth = larg * esc; g.beginPath(); pts.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.stroke();
    }
  };
  g.save(); g.globalCompositeOperation = "lighter"; g.lineCap = "round"; g.lineJoin = "round";
  const pr = pontos(a, b, 0.55, seed); traco(pr, o.larg ?? 6);
  for (let i = 0; i < (o.galhos ?? 3); i++) { const p0 = pr[Math.floor(sorteio(seed, 500 + i) * (pr.length - 2)) + 1], ang = Math.atan2(b[1] - a[1], b[0] - a[0]) + (sorteio(seed, 520 + i) - 0.5) * 1.8, l = L * (0.15 + 0.2 * sorteio(seed, 540 + i)); traco(pontos(p0, [p0[0] + Math.cos(ang) * l, p0[1] + Math.sin(ang) * l], 0.6, seed + 77 + i), (o.larg ?? 6) * 0.5); }
  g.restore();
};
/** feixe de energia em camadas (sai de `a` para `b`): halo largo, cor saturada, miolo branco, espiral que corre ao longo
 *  do feixe, "tampa" redonda na origem e anel de impacto na ponta. `k` 0..1 abre e fecha a largura. */
export const feixe = (g: G, a: P2, b: P2, larg: number, cor: string, k: number, f: number, o: { espiral?: boolean; impacto?: boolean } = {}) => {
  if (k <= 0.01) return;
  const ang = Math.atan2(b[1] - a[1], b[0] - a[0]), L = Math.hypot(b[0] - a[0], b[1] - a[1]), w = larg * k, bb = boil(f, 2);
  g.save(); g.translate(a[0], a[1]); g.rotate(ang); g.globalCompositeOperation = "lighter";
  for (const [esc, al, c] of [[1.9, 0.22, cor], [1.15, 0.75, cor], [0.5, 1, "#ffffff"]] as [number, number, string][]) {
    g.globalAlpha = al * k; g.fillStyle = c; g.beginPath(); const n = 26;
    for (let i = 0; i <= n; i++) { const u = i / n, ww = w * esc * 0.5 * (0.75 + 0.25 * smooth(0, 0.15, u)) * (1 + 0.07 * ruido(u * 9 - bb * 0.9, 3)); g.lineTo(u * L, -ww); }
    g.arc(L, 0, w * esc * 0.5, -Math.PI / 2, Math.PI / 2);
    for (let i = n; i >= 0; i--) { const u = i / n, ww = w * esc * 0.5 * (0.75 + 0.25 * smooth(0, 0.15, u)) * (1 + 0.07 * ruido(u * 9 + bb * 0.9, 4)); g.lineTo(u * L, ww); }
    g.closePath(); g.fill();
  }
  if (o.espiral !== false) { // espiral corre 1,5× mais rápido que o feixe
    g.strokeStyle = "#ffffff"; g.globalAlpha = 0.55 * k; g.lineWidth = Math.max(2, w * 0.06); g.beginPath();
    for (let i = 0; i <= 80; i++) { const u = i / 80, x = u * L, y = Math.sin(u * L * 0.035 - f * 0.9) * w * 0.62; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke();
  }
  // tampa na origem (esfera que segura o feixe na mão)
  g.globalAlpha = k; const gr = g.createRadialGradient(0, 0, 0, 0, 0, w * 1.2); gr.addColorStop(0, "#ffffff"); gr.addColorStop(0.45, cor); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.beginPath(); g.arc(0, 0, w * 1.2, 0, Math.PI * 2); g.fill();
  // anel de impacto na ponta (deformado, muda em dois)
  if (o.impacto !== false) { g.strokeStyle = cor; g.lineWidth = w * 0.18; g.globalAlpha = 0.8 * k; for (let r = 0; r < 2; r++) { const ph = ((f * 0.12 + r * 0.5) % 1), rr = w * (0.8 + ph * 1.4); g.globalAlpha = (1 - ph) * 0.8 * k; g.beginPath(); g.ellipse(L, 0, rr * 0.45, rr * (1 + 0.1 * ruido(bb + r * 5, 9)), 0, 0, Math.PI * 2); g.stroke(); } }
  g.restore();
};

// ---- carga, aura e projétil ---------------------------------------------------------------------------------------------
/** carga de poder: partículas e riscos SUGADOS para o ponto (mão), cada vez mais rápidos com `k` (0..1).
 *  Leia junto: tremor do corpo crescendo, poeira/pedrinhas subindo do chão, a cor ficando mais branca no fim. */
export const cargaParticulas = (g: G, x: number, y: number, R: number, k: number, f: number, o: { cor?: string; n?: number; seed?: number } = {}) => {
  if (k <= 0.01) return;
  const n = o.n ?? 26, seed = o.seed ?? 21, cor = o.cor ?? "#7fd8ff";
  g.save(); g.globalCompositeOperation = "lighter"; g.strokeStyle = cor; g.lineCap = "round";
  for (let i = 0; i < n; i++) {
    const vel = 0.025 + 0.03 * k, ph = (sorteio(seed, i) + f * vel) % 1, a = sorteio(seed, i + 50) * Math.PI * 2, d = R * (1 - ph) * (0.5 + 0.5 * sorteio(seed, i + 90));
    const d2 = d + R * 0.1 * (0.5 + k); g.globalAlpha = k * smooth(0, 0.3, ph) * 0.9; g.lineWidth = 2 + 4 * k * ph;
    g.beginPath(); g.moveTo(x + Math.cos(a) * d2, y + Math.sin(a) * d2); g.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); g.stroke();
  }
  g.restore();
};
/** aura de chama: labaredas chapadas que sobem em volta do corpo (muda em dois), com um anel sólido no pé que liga a
 *  aura ao chão. `cx, pes` = meio do corpo e altura da sola; `alt`, `larg` = tamanho do corpo (a aura é 10-30% maior). */
export const auraChama = (g: G, cx: number, pes: number, larg: number, alt: number, cor: string, k: number, f: number, seed = 6) => {
  if (k <= 0.01) return;
  const b = boil(f, 2), W = larg * (1.15 + 0.15 * k), H = alt * (1.1 + 0.2 * k);
  g.save();
  for (const [esc, al, c] of [[1, 0.35, cor], [0.82, 0.55, cor], [0.6, 0.5, "#ffffff"]] as [number, number, string][]) {
    g.globalAlpha = al * k; g.fillStyle = c; g.beginPath(); const n = 40;
    for (let i = 0; i <= n; i++) {
      const u = i / n, a = Math.PI * (1 - u), sx = Math.cos(a), sy = Math.sin(a), lingua = i % 4 === 2 ? 1 : 0;
      const ext = 1 + 0.12 * ruido(i * 0.9 + b * 1.3, seed) + lingua * (0.18 + 0.2 * sorteio(seed + b, i)) * sy;
      g.lineTo(cx + sx * W * 0.5 * esc * ext, pes - (0.08 + sy) * H * esc * ext * 0.95);
    }
    g.lineTo(cx + W * 0.5 * esc, pes); g.ellipse(cx, pes, W * 0.5 * esc, W * 0.08 * esc, 0, 0, Math.PI); g.closePath(); g.fill();
  }
  // anel sólido no chão
  g.globalAlpha = 0.7 * k; g.strokeStyle = cor; g.lineWidth = Math.max(3, larg * 0.035); g.beginPath(); g.ellipse(cx, pes, W * 0.62, W * 0.1, 0, 0, Math.PI * 2); g.stroke();
  g.restore();
};
/** projétil de energia (bola) com cauda de risco na direção contrária ao voo */
export const orbeEnergia = (g: G, x: number, y: number, r: number, cor: string, f: number, dirAng = 0) => {
  g.save(); g.globalCompositeOperation = "lighter";
  for (let i = 1; i <= 6; i++) { g.globalAlpha = 0.18 * (1 - i / 7); g.fillStyle = cor; g.beginPath(); g.arc(x - Math.cos(dirAng) * r * i * 0.55, y - Math.sin(dirAng) * r * i * 0.55, r * (1 - i * 0.1), 0, Math.PI * 2); g.fill(); }
  const w = 1 + 0.06 * Math.sin(boil(f, 2) * 2.1);
  for (const [esc, al, c] of [[1.6, 0.3, cor], [1, 0.85, cor], [0.55, 1, "#ffffff"]] as [number, number, string][]) { g.globalAlpha = al; g.fillStyle = c; g.beginPath(); g.arc(x, y, r * esc * w, 0, Math.PI * 2); g.fill(); }
  g.restore();
};
/** cone de vapor / anel de ar ao romper a velocidade (voo): 1-2 q de clarão e um anel que abre em 6-10 q.
 *  (Ciência: o ar se expande, esfria e a umidade condensa; o "estrondo" é outra coisa.) */
export const coneVapor = (g: G, x: number, y: number, idade: number, r: number, ang = 0) => {
  if (idade < 0 || idade > 10) return;
  const u = idade / 10;
  g.save(); g.translate(x, y); g.rotate(ang);
  if (idade < 2) { g.globalAlpha = 0.9; g.fillStyle = "#ffffff"; g.beginPath(); g.ellipse(0, 0, r * 0.35, r * 0.9, 0, 0, Math.PI * 2); g.fill(); }
  g.globalAlpha = 0.8 * (1 - u); g.strokeStyle = "#ffffff"; g.lineWidth = r * 0.1 * (1 - u) + 2;
  for (let i = 0; i < 2; i++) { const rr = r * (0.7 + u * (1.2 + i * 0.5)); g.beginPath(); g.ellipse(-i * r * 0.3 - u * r * 0.4, 0, rr * 0.3, rr, 0, 0, Math.PI * 2); g.stroke(); }
  g.restore();
};
/** bolha de cavitação (habilidade nova "Estalo Estelar"): a bolha cresce `cresce` q, colapsa em 2 q e solta um clarão
 *  de luz + anel de choque (inspirado no camarão-pistola, que faz isso de verdade na água). idade em quadros. */
export const bolhaCavitacao = (g: G, x: number, y: number, idade: number, r: number, o: { cresce?: number; cor?: string } = {}) => {
  const T = o.cresce ?? 8, cor = o.cor ?? "#9ff3ff";
  if (idade < 0 || idade > T + 16) return;
  g.save();
  if (idade <= T) { // bolha crescendo, borda brilhante, reflexo
    const u = idade / T, rr = r * (0.2 + 0.8 * Math.sin(u * Math.PI * 0.5));
    g.globalAlpha = 0.35; g.fillStyle = cor; g.beginPath(); g.arc(x, y, rr, 0, Math.PI * 2); g.fill();
    g.globalAlpha = 0.9; g.strokeStyle = "#ffffff"; g.lineWidth = Math.max(2, r * 0.05); g.beginPath(); g.arc(x, y, rr, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.arc(x - rr * 0.35, y - rr * 0.35, rr * 0.25, Math.PI, Math.PI * 1.5); g.stroke();
  } else { // colapso: ponto de luz (clarão de 1-2 q) e anel de choque
    const t = idade - T;
    if (t < 3) { g.globalCompositeOperation = "lighter"; const gr = g.createRadialGradient(x, y, 0, x, y, r * (1.6 - t * 0.3)); gr.addColorStop(0, "#ffffff"); gr.addColorStop(0.3, cor); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r * 1.6, 0, Math.PI * 2); g.fill(); g.globalCompositeOperation = "source-over"; }
    const u = t / 16; g.globalAlpha = 1 - u; g.strokeStyle = "#ffffff"; g.lineWidth = r * 0.12 * (1 - u) + 2; g.beginPath(); g.arc(x, y, r * (0.3 + 3 * (1 - Math.pow(1 - u, 2))), 0, Math.PI * 2); g.stroke();
  }
  g.restore();
};
