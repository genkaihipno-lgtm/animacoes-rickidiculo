// ADEREÇOS presos ao corpo (caixa, bola, banana, pedra, saco de pancada, degrau, colchão).
// REGRA: objeto que a mão ou o pé toca é desenhado A PARTIR do ponto medido do corpo, nunca numa posição fixa:
//  - empurrar: a face da caixa fica na PONTA DOS DEDOS da mão da frente e a caixa é mais alta que as mãos;
//  - segurar: as laterais da caixa ficam nas PALMAS (a largura sai da distância entre as mãos);
//  - antes de pegar: a caixa já está no chão exatamente onde as palmas VÃO chegar (`medirAcao` no quadro "pega");
//  - chutar: a bola fica no chão onde o BICO DO PÉ vai estar no quadro do chute; arremessar: a bola sai da palma no "solta";
//  - pisar: o degrau é posto sob os pés do quadro final e nunca embaixo dos pés do quadro inicial.
// Depois do contato o objeto segue a física (parábola, mola amortecida), sempre em função do quadro.
import { InfoDesenho } from "./acoesPlus";
import { clamp } from "./papel";

type G = CanvasRenderingContext2D;
type P2 = [number, number];
export type Ret = { x: number; y: number; w: number; h: number }; // x,y = canto de cima à esquerda

const contorno = (g: G, k: number, cor: string) => { g.strokeStyle = cor; g.lineWidth = Math.max(2, 7 * k); g.lineJoin = "round"; };
/** caixa de papelão (x, y = centro), com giro em graus */
export const caixa = (g: G, x: number, y: number, w: number, h: number, k: number, o: { cor?: string; rot?: number; fita?: boolean } = {}) => {
  g.save(); g.translate(x, y); g.rotate(((o.rot ?? 0) * Math.PI) / 180);
  g.fillStyle = o.cor ?? "#c98a4a"; g.fillRect(-w / 2, -h / 2, w, h);
  g.fillStyle = "rgba(0,0,0,0.12)"; g.fillRect(w * 0.18, -h / 2, w * 0.32, h); // lado na sombra
  if (o.fita !== false) { g.fillStyle = "rgba(230,200,140,0.9)"; g.fillRect(-w / 2, -h * 0.06, w, h * 0.12); }
  contorno(g, k, "#7a4a22"); g.strokeRect(-w / 2, -h / 2, w, h); g.restore();
};
/** caixa empurrada: face encostada na ponta dos dedos da mão da frente; mais alta que as mãos. Devolve o retângulo. */
export const caixaEmpurrada = (g: G, info: InfoDesenho, chao: number, k: number, o: { larg?: number; alt?: number; cor?: string } = {}): Ret => {
  const d = info.d, ponta = d > 0 ? Math.max(info.dedos[0][0], info.dedos[1][0]) : Math.min(info.dedos[0][0], info.dedos[1][0]);
  const maoY = Math.min(info.dedos[0][1], info.dedos[1][1]);
  const w = (o.larg ?? 520) * k, h = Math.max((o.alt ?? 0) * k, chao - maoY + 90 * k);
  const x = d > 0 ? ponta : ponta - w;
  caixa(g, x + w / 2, chao - h / 2, w, h, k, { cor: o.cor });
  return { x, y: chao - h, w, h };
};
/** caixa segurada, desenhada NA FRENTE do corpo. "lados": as palmas ficam nas bordas (meia mão aparece de cada lado,
 *  a largura sai da distância entre as mãos); "emcima": a caixa apoia nas palmas (acima da cabeça). Antes de pegar,
 *  use `info` medido no quadro "pega" e `noChao`: a caixa espera no chão exatamente sob as mãos. */
export const caixaSegurada = (g: G, info: InfoDesenho, k: number, o: { modo?: "lados" | "emcima"; alt?: number; noChao?: number; cor?: string; min?: number; larg?: number } = {}): Ret => {
  const [a, b] = info.palmas, span = Math.abs(a[0] - b[0]), h = (o.alt ?? 170) * k;
  const w = o.larg !== undefined ? o.larg * k : o.modo === "emcima" ? 420 * k : Math.max(span - 36 * k, (o.min ?? 110) * k);
  const cx = (a[0] + b[0]) / 2;
  let cy = (a[1] + b[1]) / 2;
  if (o.modo === "emcima") cy = Math.min(a[1], b[1]) - h / 2 + 22 * k;
  if (o.noChao !== undefined) cy = o.noChao - h / 2;
  caixa(g, cx, cy, w, h, k, { cor: o.cor });
  return { x: cx - w / 2, y: cy - h / 2, w, h };
};
/** bola (de futebol simples) */
export const bola = (g: G, x: number, y: number, r: number, k: number, rot = 0, cor = "#f5f5f5") => {
  g.save(); g.translate(x, y); g.rotate(rot); g.fillStyle = cor; g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#222"; for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; g.beginPath(); g.arc(Math.cos(a) * r * 0.62, Math.sin(a) * r * 0.62, r * 0.2, 0, Math.PI * 2); g.fill(); }
  g.beginPath(); g.arc(0, 0, r * 0.24, 0, Math.PI * 2); g.fill();
  contorno(g, k, "#333"); g.beginPath(); g.arc(0, 0, r, 0, Math.PI * 2); g.stroke(); g.restore();
};
/** posição de algo lançado de p0 no quadro t (q depois do lançamento), velocidade v (px/q) e gravidade gr (px/q²).
 *  Quica no chão com perda de energia. */
export const lancado = (p0: P2, v: P2, t: number, gr: number, chao: number, r: number): P2 => {
  let x = p0[0], y = p0[1], vx = v[0], vy = v[1], tt = t;
  for (let quique = 0; quique < 4 && tt > 0; quique++) {
    const a = gr / 2, tChao = (-vy + Math.sqrt(vy * vy + 4 * a * Math.max(0, chao - r - y))) / (2 * a); // tempo até tocar o chão
    if (tt <= tChao) return [x + vx * tt, y + vy * tt + a * tt * tt];
    x += vx * tChao; y = chao - r; tt -= tChao; vy = -(vy + gr * tChao) * 0.45; vx *= 0.7;
    if (Math.abs(vy) < 1) return [x + vx * tt * 0.5, chao - r];
  }
  return [x, chao - r];
};
/** casca de banana (x = centro, apoiada no chão) */
export const banana = (g: G, x: number, chao: number, k: number, rot = 0, alto = 0) => {
  g.save(); g.translate(x, chao - 14 * k - alto); g.rotate((rot * Math.PI) / 180);
  g.fillStyle = "#f2d33c"; contorno(g, k, "#8a6a12");
  for (const a of [-0.9, 0.1, 1.1]) { g.save(); g.rotate(a); g.beginPath(); g.ellipse(0, -30 * k, 14 * k, 34 * k, 0, 0, Math.PI * 2); g.fill(); g.stroke(); g.restore(); }
  g.fillStyle = "#6b4a1a"; g.beginPath(); g.arc(0, 0, 9 * k, 0, Math.PI * 2); g.fill(); g.restore();
};
/** pedra no chão (tropeço) */
export const pedra = (g: G, x: number, chao: number, k: number, r = 46) => {
  g.save(); g.fillStyle = "#8d8a86"; contorno(g, k, "#4d4a46"); g.beginPath(); g.ellipse(x, chao - r * 0.45 * k, r * k, r * 0.55 * k, 0, Math.PI, 0); g.closePath(); g.fill(); g.stroke(); g.restore();
};
/** saco de pancada pendurado: `x` = face que o punho toca, `topo` = gancho. Balança com mola amortecida depois do soco. */
export const sacoPancada = (g: G, x: number, topo: number, chao: number, k: number, idade: number, d: 1 | -1 = 1) => {
  const w = 170 * k, h = Math.min(560 * k, (chao - topo) * 0.62), cx = x + (d * w) / 2;
  const ang = idade > 0 ? 0.32 * Math.exp(-idade / 18) * Math.sin(idade * 0.32) * d : 0;
  g.save(); g.translate(cx, topo); g.rotate(-ang);
  g.strokeStyle = "#555"; g.lineWidth = 4 * k; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, (chao - topo) - h - 260 * k); g.stroke();
  const y0 = (chao - topo) - h - 260 * k;
  g.fillStyle = "#b8352f"; contorno(g, k, "#5a1a16"); g.beginPath(); g.roundRect(-w / 2, y0, w, h, 30 * k); g.fill(); g.stroke();
  g.fillStyle = "#222"; g.fillRect(-w / 2, y0 + h * 0.18, w, 18 * k); g.fillRect(-w / 2, y0 + h * 0.78, w, 18 * k);
  g.restore();
  return { y0: topo + y0, h };
};
/** degrau ou caixote para subir: posto sob os pés do quadro final (`fim`) e sem invadir os pés do quadro inicial (`ini`) */
export const degrau = (g: G, ini: InfoDesenho, fim: InfoDesenho, chao: number, k: number, hPx: number) => {
  const cx = (fim.tornozelos[0][0] + fim.tornozelos[1][0]) / 2, d = fim.d;
  const pontaIni = d > 0 ? Math.max(ini.pontasPe[0][0], ini.pontasPe[1][0]) : Math.min(ini.pontasPe[0][0], ini.pontasPe[1][0]);
  let x0 = cx - 160 * k, x1 = cx + 160 * k;
  if (d > 0) x0 = Math.max(x0, pontaIni + 12 * k); else x1 = Math.min(x1, pontaIni - 12 * k);
  g.fillStyle = "#a0703f"; g.fillRect(x0, chao - hPx, x1 - x0, hPx);
  g.fillStyle = "#b8844f"; g.fillRect(x0, chao - hPx, x1 - x0, 14 * k);
  contorno(g, k, "#5a3a1a"); g.strokeRect(x0, chao - hPx, x1 - x0, hPx);
  return { x: x0, y: chao - hPx, w: x1 - x0, h: hPx };
};
/** colchonete sob quem dorme (da cabeça aos pés) */
export const colchao = (g: G, info: InfoDesenho, chao: number, k: number) => {
  const xs = [info.cabeca[0], ...info.pontasPe.map((p) => p[0]), ...info.tornozelos.map((p) => p[0])];
  const x0 = Math.min(...xs) - 70 * k, x1 = Math.max(...xs) + 50 * k, h = 30 * k;
  g.fillStyle = "#6f8fd0"; g.beginPath(); g.roundRect(x0, chao - h, x1 - x0, h, 12 * k); g.fill();
  g.fillStyle = "#f1f1f1"; g.beginPath(); g.roundRect(info.d > 0 ? x1 - 150 * k : x0 + 10 * k, chao - h - 30 * k, 140 * k, 40 * k, 16 * k); g.fill();
};
/** distância entre dois pontos (para a revisão automática de contato) */
export const distancia = (a: P2, b: P2) => Math.hypot(a[0] - b[0], a[1] - b[1]);
export const dentro = (p: P2, r: Ret, folga = 0) => p[0] > r.x - folga && p[0] < r.x + r.w + folga && p[1] > r.y - folga && p[1] < r.y + r.h + folga;
void clamp;
