// Faixa na testa do boneco 2D (a mesma que o 2.5D já tinha): anel em volta da cabeça, por cima do cabelo, com as pontas do nó na nuca.
import type { Pen } from "../videos/pisa/toon";
import { P2, clamp, piece } from "./papel";
const bend = (a: P2, b: P2, c: P2, n: number): P2[] => Array.from({ length: n + 1 }, (_, i) => { const u = i / n, v = 1 - u; return [v * v * a[0] + 2 * u * v * b[0] + u * u * c[0], v * v * a[1] + 2 * u * v * b[1] + u * u * c[1]]; });
export const testeira = (p: Pen, cor: string, hx: number, hy: number, R: number, t: number, costas: boolean, light: number, cheio: boolean) => {
  const r = R * (cheio ? 1.13 : 1.04), m = clamp(t, -1, 1), y = hy - R * 0.5, w = r * 0.9, c = costas ? -5 : 7, h = R * 0.25;
  const pontas = (x: number, d: number) => { for (const s of [0, 1]) piece(p, [[x - 5, y - 4], [x + 8, y - 2], [x + d * (16 + s * 12) + 9, y + 44 + s * 12], [x + d * (16 + s * 12) - 8, y + 48 + s * 12]], cor, light, { rim: 2 }); };
  if (!costas && Math.abs(m) > 0.75) pontas(hx - Math.sign(m) * r * 0.92, -Math.sign(m));
  const arco = (dy: number): P2[] => bend([hx - w - dy * 0.12, y + dy], [hx + m * R * 0.35, y + dy + c * 2], [hx + w + dy * 0.12, y + dy], 14);
  piece(p, [...arco(-h / 2), ...arco(h / 2).reverse()], cor, light, { rim: 2.5 });
  if (costas) pontas(hx + m * R * 0.3, m >= 0 ? 1 : -1);
};
