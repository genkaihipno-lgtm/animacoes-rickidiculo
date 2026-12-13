// PEGADAS: como a mão, o pulso e o braço seguram CADA objeto (guia: projeto/pesquisas/Como segurar objetos.md).
// Só na anatomia nova. Para cada objeto: quanto cada dedo fecha, o polegar, onde o objeto encosta na mão, a inclinação,
// onde a mão fica quando a pessoa só está segurando (postura) e onde entra a segunda mão.
import type { Pen } from "../videos/pisa/toon";
import { mul } from "../videos/pisa/toon";
import { bend, ellP } from "../videos/microondas/human";
import { P2, add, clamp, lerp, line, piece } from "./papel";
import { Objeto, objetoNaMao } from "./objetos";

const K = 1.45;
/** dados do corpo neste quadro: h = para onde a pessoa olha (1 direita, -1 esquerda), at = quanto está de lado (0..1) */
export type Corpinho = { s: number; h: number; at: number; S: P2; cab: P2; R: number; cx: number; meia: number; shY: number; hipY: number; chao: number; braco: number };
export type Pegada = {
  nome: string;
  /** indicador, médio, anelar e mindinho: 0 = esticado, 1 = fechado */
  dedos: [number, number, number, number]; polegar: number;
  /** palma virada para o corpo (sacola pendurada); sem isso, as costas da mão ficam para a câmera */
  palma?: "corpo";
  /** do punho ao centro do objeto: quanto à frente (na linha do antebraço) e desvio na tela (x para onde o antebraço aponta, y para baixo) */
  frente: number; dx?: number; dy?: number;
  /** inclinação do objeto em radianos (0 = de pé). fa = ângulo do antebraço, l = lado para onde a mão aponta */
  ang?: (fa: number, l: number, C: P2, b: Corpinho) => number;
  /** para onde vai a mão quando o braço estava solto */
  postura?: (b: Corpinho) => P2;
  /** segunda mão: ponto no desenho do objeto */
  outra?: (b: Corpinho) => P2;
};
const meioFrente = (b: Corpinho, x: number, y: number): P2 => [lerp(b.cx + b.s * x, b.cx + b.h * (b.meia + 62), b.at), y];
const cotovelo90 = (b: Corpinho, dy = 0): P2 => [lerp(b.S[0] - b.s * 34, b.cx + b.h * (b.meia + 74), b.at), b.S[1] + b.braco * 0.8 + dy];
const pouco = (fa: number, l: number) => clamp((Math.abs(fa) - Math.PI / 2) * -l, -0.5, 0.5) * 0.5;
export const PEGADAS: Partial<Record<Objeto, Pegada>> = {
  xicara: { nome: "gancho na alça: dois dedos na alça, polegar em cima", dedos: [0.95, 0.95, 1, 1], polegar: 0.8, frente: 26, dx: 33, dy: 4, postura: (b) => cotovelo90(b) },
  copo: { nome: "cilindro: quatro dedos de um lado, polegar do outro", dedos: [0.72, 0.76, 0.8, 0.84], polegar: 0.75, frente: 32, dy: -6, postura: (b) => cotovelo90(b) },
  garrafa: { nome: "cilindro, perto do ombro da garrafa", dedos: [0.76, 0.8, 0.84, 0.88], polegar: 0.8, frente: 32, dy: 18, ang: (fa, l) => pouco(fa, l), postura: (b) => cotovelo90(b, 8) },
  celular: { nome: "base do aparelho na palma, dedos na borda, polegar livre na tela", dedos: [0.5, 0.56, 0.62, 0.7], polegar: 0.25, frente: 34, dy: -24, ang: (_f, l, _c, b) => -l * 0.1 * (1 - b.at) + b.h * 0.3 * b.at, postura: (b) => meioFrente(b, 34, b.shY + 100) },
  livro: { nome: "aberto: a mão apoia a lombada por baixo, polegar na dobra", dedos: [0.12, 0.1, 0.14, 0.3], polegar: 0.6, frente: 30, dy: -40, ang: (_f, _l, _c, b) => b.h * 0.22 * b.at, postura: (b) => meioFrente(b, 44, b.shY + 138), outra: (b) => [-b.s * 24 * (1 - b.at), 26] },
  sacola: { nome: "gancho: dedos dobrados na alça, braço reto, peso para baixo", dedos: [0.96, 0.96, 0.96, 0.96], polegar: 0.7, palma: "corpo", frente: 42, dy: 10 },
  chaves: { nome: "pinça lateral: a chave entre o polegar e o lado do indicador", dedos: [0.82, 0.95, 1, 1], polegar: 0.75, frente: 44, dy: -8, postura: (b) => cotovelo90(b) },
  caneta: { nome: "tripé: polegar, indicador e médio; anelar e mindinho recolhidos", dedos: [0.5, 0.62, 0.9, 0.95], polegar: 0.75, frente: 46, dy: -18, ang: (_f, l) => l * 0.62, postura: (b) => cotovelo90(b, 10) },
  microfone: { nome: "no meio do cabo, longe da tela, inclinado para a boca", dedos: [0.86, 0.9, 0.94, 0.96], polegar: 0.85, frente: 32,
    ang: (_f, _l, C, b) => { const bo: P2 = [b.cab[0] + b.h * b.R * 0.5 * b.at, b.cab[1] + b.R * 0.56]; return clamp(Math.atan2(C[0] - bo[0], C[1] - bo[1]), -0.75, 0.75); }, // a cabeça do microfone (que é para cima) aponta para a boca
    postura: (b) => [lerp(b.cab[0] + b.s * 74, b.cab[0] + b.h * (b.R + 62), b.at), b.cab[1] + b.R * lerp(2.3, 1.95, b.at)] },
  folha: { nome: "pinça na borda: polegar na frente, dedos esticados atrás", dedos: [0.22, 0.26, 0.34, 0.45], polegar: 0.55, frente: 40, dx: -8, dy: -48, ang: (_f, _l, _c, b) => b.h * 0.22 * b.at, postura: (b) => meioFrente(b, 50, b.shY + 152), outra: (b) => [-b.s * 24 * (1 - b.at), 62] },
  pao: { nome: "embaixo e em volta, perto da boca", dedos: [0.55, 0.6, 0.64, 0.7], polegar: 0.5, frente: 46, dy: -8, postura: (b) => meioFrente(b, 46, b.shY + 64) },
  moeda: { nome: "pinça de ponta: só polegar e indicador", dedos: [0.5, 0.34, 0.3, 0.34], polegar: 0.8, frente: 56, dy: -14, postura: (b) => cotovelo90(b, -20) },
  guardaChuva: { nome: "cilindro na altura do peito, cabo de pé ao lado da cabeça, pano por cima dela", dedos: [0.92, 0.95, 0.97, 1], polegar: 0.9, frente: 30,
    ang: (_f, _l, C, b) => clamp((C[0] - b.cab[0]) / 560, -0.2, 0.2), postura: (b) => [lerp(b.S[0] + b.s * 14, b.cab[0] + b.h * (b.R + 34), b.at), b.shY + 84] },
  controle: { nome: "duas mãos nas pontas, polegares em cima", dedos: [0.72, 0.8, 0.86, 0.9], polegar: 0.35, frente: 34, dx: 40, dy: 0, postura: (b) => meioFrente(b, 62, b.shY + 150), outra: (b) => [-b.s * 34 * (1 - b.at), 2] },
  lupa: { nome: "cabo na mão e indicador esticado, lente na altura do olho", dedos: [0.45, 0.88, 0.94, 0.97], polegar: 0.75, frente: 32, dy: 12, ang: (_f, l) => -l * 0.28, postura: (b) => [lerp(b.cx + b.s * 64, b.cx + b.h * (b.meia + 96), b.at), b.shY + lerp(138, 96, b.at)] },
  vassoura: { nome: "duas mãos no cabo: uma perto da ponta, a outra uns 40 cm abaixo", dedos: [0.93, 0.95, 0.97, 1], polegar: 0.9, frente: 30,
    ang: (_f, _l, C, b) => { const x = lerp(b.cx + b.s * 168, b.cx + b.h * 215, b.at); return Math.atan2(x - C[0], b.chao - C[1]); },
    postura: (b) => [lerp(b.cx + b.s * 52, b.cx + b.h * (b.meia + 36), b.at), b.shY + 82], outra: () => [0, 92] },
};
/** objetos em que o braço solto sobe sozinho para a posição de segurar */
export const comPostura = (t?: Objeto) => !!t && !!PEGADAS[t]?.postura;

/** para que lado da tela a mão aponta (x = seno do ângulo do antebraço). De lado, é para onde a pessoa olha, salvo mão bem para trás */
export const ladoMao = (x: number, b: Corpinho) => (b.at > 0.3 ? (x * b.h < -0.6 ? -b.h : b.h) : Math.abs(x) > 0.12 ? Math.sign(x) : -b.s);
/** centro e inclinação do objeto para esta mão. W = punho, fa = ângulo do antebraço na tela */
export const ondeFica = (t: Objeto, W: P2, fa: number, b: Corpinho): { C: P2; ang: number } => {
  const g = PEGADAS[t]!, c = add(W, g.frente, fa), x = Math.sin(fa), l = ladoMao(x, b), C: P2 = [c[0] + (g.dx ?? 0) * l, c[1] + (g.dy ?? 0)];
  return { C, ang: g.ang ? g.ang(fa, l, C, b) : 0 };
};
/** ponto do desenho do objeto (local, antes da escala) na tela */
export const noObjeto = (C: P2, ang: number, q: P2): P2 => { const c = Math.cos(ang), s = Math.sin(ang), x = q[0] * K, y = q[1] * K; return [C[0] + x * c + y * s, C[1] + y * c - x * s]; };

/** desenha o objeto solto no mundo ou na mão (a mão é desenhada depois, por cima). l = lado da mão em relação ao objeto; at = de lado */
export const desenhaObjeto = (p: Pen, t: Objeto, C: P2, ang: number, l: number, light: number, o: { cor?: string; fase?: number; at?: number; chao?: number } = {}) => {
  const at = o.at ?? 0, N = (x: number, y: number) => noObjeto(C, ang, [x, y]), poli = (q: P2[]) => q.map(([x, y]) => N(x, y)), fino = lerp(1, 0.3, at);
  if (t === "celular") { // quem olha de fora vê as costas do aparelho; de lado, vê a borda
    const w = 13 * fino + 2, c = (x: number, y: number, a: number) => ellP(x, y, Math.min(6, w * 0.6), 6, 0, 5, a, a + 90), r = w - Math.min(6, w * 0.6);
    piece(p, poli([...c(r, -24, 270), ...c(r, 24, 0), ...c(-r, 24, 90), ...c(-r, -24, 180)]), o.cor ?? "#2b2f3a", light, { rim: 3 });
    if (at < 0.6) { const q = N(-l * (r - 3), -22); p.poly(ellP(q[0], q[1], 7 * fino, 7), "#0d1017", 0); p.poly(ellP(q[0], q[1], 3 * fino, 3), "#7fb6e6", 0); } return;
  }
  if (t === "livro") { // aberto, com a capa para fora
    const c = o.cor ?? "#c5283d", w = 40 * lerp(1, 0.42, at), ab = 5 * (1 - at) + 3;
    for (const s of [-1, 1]) piece(p, poli([[0, -30], [s * w, -30 - ab], [s * w, 28 - ab], [0, 30]]), s > 0 ? c : mul(c, [0.9, 0.88, 0.92]), light, { rim: 2.5 });
    for (const s of [-1, 1]) line(p, poli([[s * 3, -31], [s * (w - 1), -32 - ab]]), 4, "#f8f4ea"); // folhas aparecendo em cima
    line(p, poli([[0, -30], [0, 30]]), 5, mul(c, [0.66, 0.6, 0.68])); if (at < 0.5) line(p, poli([[l * 12, -14], [l * 30, -15]]), 3.5, "#f8e2b0"); return;
  }
  if (t === "folha") { const w = 32 * lerp(1, 0.4, at); piece(p, poli([[-w, -42], [w, -42], [w, 42], [-w, 42]]), o.cor ?? "#fbf8f0", light, { rim: 2 }); for (let i = 0; i < 4; i++) line(p, poli([[-w * 0.7, -26 + i * 13], [w * (i === 3 ? 0.1 : 0.7), -26 + i * 13]]), 2, "#b9c0cc"); return; }
  if (t === "xicara") { // a alça fica do lado da mão
    const c = o.cor ?? "#f4f1ea"; line(p, poli(ellP(-l * 21, -8, 11, 12, 0, 24)), 7, mul(c, [0.78, 0.78, 0.86])); line(p, poli(ellP(-l * 21, -8, 11, 12, 0, 24)), 4, mul(c, [0.93, 0.93, 0.96]));
    piece(p, poli([[-19, -26], [19, -26], [17, 10], ...bend([14, 15], [0, 18], [-14, 15], 4), [-17, 10]]), c, light, { rim: 2.5 }); p.poly(poli(ellP(0, -26, 19, 4.5)), "#5a3420", 0);
    for (let i = 0; i < 2; i++) { const u = ((o.fase ?? 0) * 0.7 + i / 2) % 1; p.g.save(); p.g.globalAlpha = 0.5 * (1 - u); line(p, poli(bend([-4 + i * 8, -32 - u * 30], [2 + i * 8, -42 - u * 30], [-4 + i * 8, -52 - u * 30], 5)), 4, "#ffffff"); p.g.restore(); } return;
  }
  if (t === "chaves") { // uma chave na pinça, as outras penduradas na argola
    const ch = (a: P2, b: P2) => { const A = N(...a), B = N(...b); line(p, [A, B], 6, "#b98a1e"); line(p, [A, B], 3.4, "#e6bd4a"); }, bal = Math.sin((o.fase ?? 0) * 6) * 3;
    ch([-l * 6, 0], [l * 22, 0]); ch([l * 14, 1], [l * 14, 6]); ch([l * 20, 1], [l * 20, 6]); line(p, poli(ellP(-l * 8, 9, 8, 8, 0, 18)), 3.4, "#8a93a3"); ch([-l * 11, 16], [-l * 14 + bal, 38]); ch([-l * 6, 16], [-l * 2 + bal, 36]); return;
  }
  if (t === "vassoura") { // a palha sempre encosta no chão
    const L = o.chao ? (o.chao - C[1]) / (K * Math.max(0.4, Math.cos(ang))) : 170, y = L - 44; line(p, poli([[0, -34], [0, y + 6]]), 11, "#8a5a2e"); line(p, poli([[-1, -34], [-1, y + 6]]), 5, "#b98350");
    piece(p, poli([[-12, y], [12, y], [26, L], [-26, L]]), o.cor ?? "#e9c46a", light, { rim: 2.5 }); line(p, poli([[-14, y + 7], [14, y + 7]]), 4, "#c5283d"); for (let i = -2; i <= 2; i++) line(p, poli([[i * 5, y + 12], [i * 10, L - 3]]), 2, "#b8933a"); return;
  }
  if (t === "guardaChuva") { const c = o.cor ?? "#c5283d"; line(p, poli([[0, 14], [0, -250]]), 8, "#3b3f52"); line(p, poli(bend([0, 14], [0, 30], [-l * 12, 28], 6)), 9, "#8a5a2e"); piece(p, poli([[-96, -220], ...bend([-64, -276], [0, -294], [64, -276], 12), [96, -220], ...bend([64, -230], [48, -216], [32, -230], 3), ...bend([16, -220], [0, -232], [-16, -220], 3), ...bend([-32, -230], [-48, -216], [-64, -230], 3)]), c, light, { rim: 4 }); for (const x of [-32, 0, 32]) line(p, poli(bend([x, -227], [x * 0.8, -262], [0, -286], 6)), 2.5, mul(c, [0.72, 0.68, 0.76])); return; }
  const pen = p as Pen & { rot: number[] | null }; const [X, Y] = p.P(C[0], C[1]), sv = pen.rot; pen.rot = null; p.g.save(); p.g.translate(X, Y); p.g.rotate(-ang); p.g.translate(-X, -Y); objetoNaMao(p, t, [X, Y - 22], 0, -l, light, o.cor, o.fase ?? 0); p.g.restore(); pen.rot = sv;
};
