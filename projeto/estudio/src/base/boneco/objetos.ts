// Catálogo de OBJETOS NA MÃO do boneco único (paper.ts). Um objeto novo entra aqui uma vez e vale para todo vídeo:
// o vídeo só pede `segura: { side, item: "nome" }` na pose, nunca redesenha a mão.
// Regra da mão (06/12/2026, lições do "O Motor"): a mão é sempre a mesma; muda o objeto. Mão simples primeiro.
// Cada item recebe: W = pulso, fa = ângulo do antebraço, s = lado da tela (-1/1), mordido, cor da pele (para os dedos
// por cima). Escala: a mão do boneco tem ~60 unidades; 1 unidade ≈ 1,3 mm num boneco de 1,75 m.
import { Pen } from "../../videos/pisa/toon";

type P2 = [number, number];
const add = (a: P2, d: number, ang: number): P2 => [a[0] + Math.sin(ang) * d, a[1] + Math.cos(ang) * d]; // ang 0 = para baixo
export type ItemDraw = (p: Pen, W: P2, fa: number, s: number, mordido: boolean, skin: string) => void;
/** banana de ~19 cm (84 unidades) atravessada na mão: casca amarela, pontas marrons, mordida opcional */
export const drawBanana = (p: Pen, W: P2, fa: number, s: number, bite: boolean, skin = "#e8a878") => {
  const g = p.g, c = add(W, 30, fa), ax = fa + Math.PI / 2; // centro dentro da mão, eixo perpendicular ao antebraço
  const L = 150, T = 34, bow = 34 * s; // as mãos do boneco de papel são grandes: a banana acompanha a mesma escala
  const pt = (u: number, side: number): P2 => { // u -1..1 ao longo; side -1..1 na espessura
    const along = add(c, u * L / 2, ax), off = -bow * (1 - u * u) + side * T / 2 * (1 - 0.55 * u * u);
    return add(along, off, fa);
  };
  const N = 18, cut = bite ? 0.62 : 1;
  const up: P2[] = [], dn: P2[] = [];
  for (let i = 0; i <= N; i++) { const u = -1 + (1 + cut) * (i / N); up.push(pt(u, -1)); dn.push(pt(u, 1)); }
  g.save();
  p.poly([...up, ...dn.reverse()], "#f6d23c", 9);
  p.stroke([pt(-0.9, 0.1), pt(cut - 0.08, 0.1)], 4, "#d9a61f");
  // ponta de baixo (cabinho) e ponta de cima
  p.poly([pt(-1.0, -0.6), pt(-1.13, -0.4), pt(-1.13, 0.4), pt(-1.0, 0.6)], "#6b4a2a", 6);
  if (bite) { // polpa clara e dentes
    const a = pt(cut, -1), b = pt(cut, 1), m = pt(cut + 0.04, 0);
    p.poly([a, pt(cut - 0.05, -0.4), m, pt(cut - 0.05, 0.4), b], "#fbf3d2", 7);
  } else p.ell(...pt(1.0, 0), 6, 6, "#4a3420", 5);
  // dedos fechados por cima da casca (a mão segura de verdade)
  for (let k = -1; k <= 1; k++) p.ell(...pt(-0.22 + k * 0.2, 0.55), 15, 11, skin, 5);
  g.restore();
};

/** todos os objetos que o boneco sabe segurar */
export const ITENS = {
  banana: drawBanana as ItemDraw,
};
export type ItemNome = keyof typeof ITENS;
