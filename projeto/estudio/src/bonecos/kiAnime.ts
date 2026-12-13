// ENERGIA E IMPACTO DE ANIME (estudo ref6). Tudo determinístico e redesenhado a cada 2 quadros, como no anime.
//   aura: 4 camadas, de trás para a frente: halo largo e macio > línguas de chama que nascem no corpo e sobem > fio branco colado na
//         silhueta > gotinhas que sobem. E o corpo também muda: clareia e ganha um banho da cor da aura (`banho`).
//   impacto: 0-1 clarão e duas lanças > 2-3 raios em zigue-zague > 4-8 arcos enormes > 6+ muralha de lâminas de poeira que cresce
//         enquanto os dois ficam PARADOS na pose do golpe.
type G = CanvasRenderingContext2D;
const TAU = Math.PI * 2, cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x)), h = (i: number) => { const v = Math.sin(i * 127.1 + 3.7) * 43758.5453; return v - Math.floor(v); };
const passo2 = (f: number) => Math.floor(f / 2) * 2;
export type Ponto = { x: number; y: number; r: number };
export type CorAura = { dentro: string; fora: string; halo: string };
export const AURA_PRATA: CorAura = { dentro: "#f2fdff", fora: "#5cc8ff", halo: "#3f7dff" };
export const AURA_FOGO: CorAura = { dentro: "#fff3d8", fora: "#ff6a3c", halo: "#e0204a" };

let tmp: HTMLCanvasElement | null = null, min1: HTMLCanvasElement | null = null, min2: HTMLCanvasElement | null = null;
const mixar = (a: string, b: string) => "#" + [1, 3, 5].map((n) => Math.round((parseInt(a.slice(n, n + 2), 16) * 2 + parseInt(b.slice(n, n + 2), 16)) / 3).toString(16).padStart(2, "0")).join("");
/** a silhueta da camada numa cor só */
const tinta = (camada: HTMLCanvasElement, cor: string) => {
  const c = tmp ?? (tmp = document.createElement("canvas")); if (c.width !== camada.width || c.height !== camada.height) { c.width = camada.width; c.height = camada.height; }
  const q = c.getContext("2d")!; q.globalCompositeOperation = "copy"; q.drawImage(camada, 0, 0); q.globalCompositeOperation = "source-in"; q.fillStyle = cor; q.fillRect(0, 0, c.width, c.height); q.globalCompositeOperation = "source-over"; return c;
};
/** aura ATRÁS do corpo. `pontos` = juntas na tela com o raio da carne ali; `e` = px por unidade de papel; `k` 0..1 = força */
export const aura = (g: G, camada: HTMLCanvasElement, pontos: Ponto[], e: number, f: number, k: number, cor: CorAura = AURA_PRATA) => {
  if (k <= 0) return; const ff = passo2(f);
  g.save(); g.globalCompositeOperation = "lighter";
  // halo em 1/6 do tamanho: borrar a tela cheia custa segundos por quadro
  const hw = Math.round(camada.width / 6), hh = Math.round(camada.height / 6), mini = min1 ?? (min1 = document.createElement("canvas")), mq = mini.getContext("2d")!; mini.width = hw; mini.height = hh;
  mq.filter = `blur(${Math.max(1, (34 * e) / 6).toFixed(1)}px)`; mq.drawImage(tinta(camada, cor.halo), 0, 0, hw, hh); mq.filter = "none";
  g.imageSmoothingEnabled = true; g.globalAlpha = 0.75 * k; g.drawImage(mini, 0, -10 * e, camada.width, camada.height); g.globalAlpha = 0.5 * k; g.drawImage(mini, 0, -46 * e, camada.width, camada.height); g.restore();
  // línguas: cada uma nasce numa junta, sobe afinando e morre em 10 quadros
  const VIDA = 10, n = pontos.length * 5, linguas = (cr: string, es: number, al: number) => {
    g.save(); g.globalAlpha = al * k; g.fillStyle = cr; g.beginPath();
    for (let i = 0; i < n; i++) {
      const fase = h(i + 11) * VIDA, t = (((ff + fase) % VIDA) + VIDA) % VIDA, ciclo = Math.floor((ff + fase) / VIDA), s = i * 31 + ciclo * 17, p = pontos[i % pontos.length], u = t / VIDA;
      const lado = h(s) * 2 - 1, x0 = p.x + lado * p.r * 1.12, y0 = p.y + (h(s + 1) - 0.3) * p.r - u * 70 * e, larg = (9 + 15 * h(s + 2)) * e * es * (1 - u * 0.75), alt = (50 + 105 * h(s + 3)) * e * es * (0.45 + 0.75 * Math.sin(Math.PI * Math.min(1, u * 1.3))), tx = lado * 16 * e + Math.sin(s + ff * 0.7) * 9 * e;
      g.moveTo(x0 - larg, y0); g.quadraticCurveTo(x0 - larg * 0.9, y0 + larg * 1.2, x0, y0 + larg * 1.2); g.quadraticCurveTo(x0 + larg * 0.9, y0 + larg * 1.2, x0 + larg, y0);
      g.quadraticCurveTo(x0 + larg * 0.8, y0 - alt * 0.45, x0 + tx, y0 - alt); g.quadraticCurveTo(x0 - larg * 0.4, y0 - alt * 0.5, x0 - larg, y0);
    }
    g.fill("nonzero"); g.restore();
  };
  linguas(cor.fora, 1, 0.62); linguas(cor.dentro, 0.5, 0.7);
  g.save(); g.globalAlpha = k; const fio = tinta(camada, cor.fora); for (let i = 0; i < 7; i++) g.drawImage(fio, Math.cos((i / 7) * TAU) * 8 * e, Math.sin((i / 7) * TAU) * 8 * e - 2 * e);
  const br = tinta(camada, cor.dentro); for (let i = 0; i < 6; i++) g.drawImage(br, Math.cos((i / 6) * TAU) * 4 * e, Math.sin((i / 6) * TAU) * 4 * e); g.restore();
};
/** banho de luz: o corpo inteiro clareia e puxa para a cor da aura (muda a camada) */
export const banho = (camada: HTMLCanvasElement, f: number, k: number, pontos: Ponto[], e: number, cor: CorAura = AURA_PRATA) => {
  if (k <= 0) return; const q = camada.getContext("2d")!, ff = passo2(f), c = min2 ?? (min2 = document.createElement("canvas")); if (c.width !== camada.width || c.height !== camada.height) { c.width = camada.width; c.height = camada.height; }
  const b = c.getContext("2d")!; // clareia em "overlay": a cor acende em vez de ficar cinza
  b.globalCompositeOperation = "copy"; b.drawImage(camada, 0, 0); b.globalCompositeOperation = "overlay"; b.globalAlpha = 0.62 * k; b.fillStyle = mixar(cor.dentro, cor.fora); b.fillRect(0, 0, c.width, c.height); b.globalAlpha = 1; b.globalCompositeOperation = "destination-in"; b.drawImage(camada, 0, 0);
  q.save(); q.globalCompositeOperation = "copy"; q.drawImage(c, 0, 0); q.globalCompositeOperation = "source-atop";
  q.globalAlpha = 0.5 * k; q.fillStyle = cor.dentro; // reflexos que sobem pelo corpo
  for (let i = 0; i < 34; i++) { const s = i * 7 + Math.floor((ff + i * 3) / 12) * 13, p = pontos[Math.floor(h(s) * pontos.length)], u = ((ff + i * 3) % 12) / 12; q.beginPath(); q.ellipse(p.x + (h(s + 1) * 2 - 1) * p.r, p.y + (h(s + 2) * 2 - 1) * p.r - u * 60 * e, 1.7 * e, (7 + 13 * h(s + 3)) * e * (1 - u), 0, 0, 7); q.fill(); } q.restore();
};
/** gotinhas NA FRENTE do corpo */
export const gotas = (g: G, pontos: Ponto[], e: number, f: number, k: number, cor: CorAura = AURA_PRATA) => {
  if (k <= 0) return; const ff = passo2(f); g.save();
  for (let i = 0; i < 40; i++) { const V = 16, t = (ff + h(i) * V) % V, c = Math.floor((ff + h(i) * V) / V), s = i * 13 + c * 7, p = pontos[Math.floor(h(s) * pontos.length)], u = t / V; g.globalAlpha = k * Math.sin(Math.PI * u) * 0.9; g.fillStyle = i % 3 ? cor.dentro : cor.fora; g.beginPath(); g.ellipse(p.x + (h(s + 1) * 2 - 1) * (p.r + 60 * e), p.y - u * 190 * e, (1.5 + 2 * h(s + 2)) * e, (3 + 9 * h(s + 3)) * e, 0, 0, 7); g.fill(); } g.restore();
};

const lanca = (g: G, x: number, y: number, a: number, r0: number, r1: number, w: number) => { const c = Math.cos(a), s = Math.sin(a); g.beginPath(); g.moveTo(x + c * r0 - s * w, y + s * r0 + c * w); g.lineTo(x + c * r1, y + s * r1); g.lineTo(x + c * r0 + s * w, y + s * r0 - c * w); g.closePath(); g.fill(); };
/** raios do impacto. `t` = quadros desde o golpe (quadro 0 = contato); `R` = tamanho em px */
export const impactoRaios = (g: G, x: number, y: number, t: number, R: number, cor = "#ffe14a", seed = 1) => {
  if (t < 0 || t > 11) return; const tt = Math.floor(t / 2); g.save(); g.lineCap = "round"; g.lineJoin = "round";
  const duas = (f: (w: number) => void) => { g.shadowColor = cor; g.shadowBlur = 26; g.strokeStyle = g.fillStyle = cor; f(1); g.shadowBlur = 0; g.strokeStyle = g.fillStyle = "#fffdf0"; f(0.45); };
  if (tt === 0) { // contato: estrela branca e lanças finas
    const gr = g.createRadialGradient(x, y, 0, x, y, R * 0.6); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(0.35, "rgba(255,250,220,0.8)"); gr.addColorStop(1, "rgba(255,240,180,0)"); g.fillStyle = gr; g.beginPath(); g.arc(x, y, R * 0.6, 0, 7); g.fill();
    duas((w) => { for (let i = 0; i < 4; i++) lanca(g, x, y, h(seed + i) * 1.2 + (i * TAU) / 4, 0, R * (0.9 + 0.7 * h(seed + i + 9)), 13 * w); });
  } else if (tt === 1) duas((w) => { for (let i = 0; i < 6; i++) { // zigue-zague
    const a = (i / 6) * TAU + h(seed + i) * 0.7, L = R * (1 + 0.7 * h(seed + i + 4)), no = (u: number, d: number): [number, number] => [x + Math.cos(a) * L * u - Math.sin(a) * d * R, y + Math.sin(a) * L * u + Math.cos(a) * d * R], d1 = 0.05 + 0.05 * h(seed + i + 8), e = 0.02 * w;
    const A = [no(0.1, 0), no(0.5, d1), no(0.44, -d1 * 0.7), no(0.74, d1 * 0.5), no(0.69, -d1 * 0.3), no(1, 0)], B = [no(0.72, -d1 * 0.3 - e), no(0.77, d1 * 0.5 - e), no(0.48, -d1 * 0.7 - e * 1.6), no(0.53, d1 - e * 2)];
    g.beginPath(); [...A, ...B].forEach((q, n) => (n ? g.lineTo(...q) : g.moveTo(...q))); g.closePath(); g.fill(); } });
  else { // arcos gigantes que abrem e saem da tela
    const u = (t - 4) / 7; g.globalAlpha = 1 - cl((u - 0.6) / 0.4); duas((w) => { for (let i = 0; i < 4; i++) { const a = h(seed + i + 3) * TAU, d = R * (0.2 + 0.9 * h(seed + i + 13) + 1.5 * u), r = R * (0.55 + 0.9 * h(seed + i + 23) + 1.6 * u); const cx = x + Math.cos(a) * d, cy = y + Math.sin(a) * d, gs = R * 0.17 * w * (1 - u * 0.7), n0 = a + 2, n1 = a + 3.2 + 1.3 * h(seed + i + 33); // lua crescente: grossa no meio, some nas pontas
    g.beginPath(); for (let n = 0; n <= 24; n++) { const b = n0 + ((n1 - n0) * n) / 24; g.lineTo(cx + Math.cos(b) * (r + gs * Math.sin((Math.PI * n) / 24) * 0.5), cy + Math.sin(b) * (r + gs * Math.sin((Math.PI * n) / 24) * 0.5)); } for (let n = 24; n >= 0; n--) { const b = n0 + ((n1 - n0) * n) / 24; g.lineTo(cx + Math.cos(b) * (r - gs * Math.sin((Math.PI * n) / 24) * 0.5), cy + Math.sin(b) * (r - gs * Math.sin((Math.PI * n) / 24) * 0.5)); } g.closePath(); g.fill(); } });
  }
  g.restore();
};
/** muralha de poeira: lâminas que saem do chão em leque. `k` 0..1 = altura; com k perto de 1 ela toma a tela */
export const laminasPoeira = (g: G, x: number, chao: number, t: number, R: number, cor = "#cdb791", seed = 5) => {
  if (t < 0) return; const tt = passo2(t), sobe = 1 - Math.exp(-tt / 6), some = cl((t - 22) / 18); if (some >= 1) return;
  g.save();
  for (const cam of [0, 1, 2]) { // três camadas: lâminas de trás, lâminas da frente e rolos baixos no pé
    const c = [cor, "#e2cfa8", cor][cam], gr = g.createLinearGradient(0, chao - R * 1.3 * sobe, 0, chao + R * 0.11); gr.addColorStop(0, c + (cam ? "cc" : "88")); gr.addColorStop((1.3 * sobe) / (1.3 * sobe + 0.16), c + "ff"); gr.addColorStop(1, c + "00");
    g.globalAlpha = (1 - some) * [0.75, 0.9, 0.85][cam]; g.fillStyle = gr; g.beginPath();
    if (cam === 2) for (let i = 0; i < 16; i++) { const s = seed + i * 5, u = ((i + h(s)) / 16) * 2 - 1, q = R * (0.1 + 0.12 * h(s + 1)) * (0.6 + 0.6 * sobe), bx = x + u * R * (0.3 + 1.3 * sobe), by = chao - q * 0.45 + R * 0.05 * (1 - u * u); g.moveTo(bx + q, by); g.arc(bx, by, q, 0, 7); }
    else for (let i = 0; i < 13; i++) { const s = seed + i * 3 + cam * 99, u = ((i + h(s)) / 13) * 2 - 1, bx = x + u * R * (0.3 + 0.9 * sobe), lg = R * (0.2 + 0.16 * h(s + 1)), alt = R * sobe * (0.3 + (0.4 + 0.8 * Math.abs(u)) * h(s + 2 + Math.floor(tt / 6))) * (cam ? 0.7 : 1.15), px = bx + u * R * 0.7 * sobe, py = chao - alt, b0 = chao + R * 0.12; g.moveTo(bx - lg, b0); g.bezierCurveTo(bx - lg * 0.3, chao - alt * 0.1, px - u * lg * 0.2, py + alt * 0.4, px, py); g.bezierCurveTo(px - u * lg * 0.1 + lg * 0.25, py + alt * 0.5, bx + lg * 0.5, chao - alt * 0.12, bx + lg, b0); }
    g.fill();
  }
  g.globalAlpha = 1 - some; g.fillStyle = "#4a3b2c"; // pedrinhas que sobem girando
  for (let i = 0; i < 22; i++) { const a = -Math.PI * (0.12 + 0.76 * h(seed + i + 40)), v = R * (0.5 + 1.2 * h(seed + i + 60)), u = t / 24, px = x + Math.cos(a) * v * u * 2, py = chao + Math.sin(a) * v * u * 2.4 + R * 1.4 * u * u, r = 5 + 15 * h(seed + i + 80), g0 = t * 0.3 * (h(i) - 0.5) + i; if (py > chao + 10) continue; g.beginPath(); for (let n = 0; n < 5; n++) { const b = g0 + (n / 5) * TAU, q = r * (0.7 + 0.5 * h(i * 7 + n)); g.lineTo(px + Math.cos(b) * q, py + Math.sin(b) * q); } g.closePath(); g.fill(); }
  g.restore();
};
/** riscos de velocidade saindo de um ponto (o mundo correndo para trás) */
export const tunel = (g: G, x: number, y: number, W: number, H: number, f: number, k: number, cor = "#ffffff") => {
  if (k <= 0) return; const ff = passo2(f); g.save(); g.fillStyle = cor; for (let i = 0; i < 46; i++) { const a = (i / 46) * TAU + h(i + ff) * 0.14, r0 = Math.max(W, H) * (0.34 + 0.22 * h(i * 3 + ff)); g.globalAlpha = k * (0.25 + 0.55 * h(i + ff * 2)); lanca(g, x, y, a, r0 * 2.4, r0, 2 + 9 * h(i * 5 + ff)); } g.restore();
};
