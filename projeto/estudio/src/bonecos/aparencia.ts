// APARÊNCIAS dos bonecos de papel: pele (12 tons), cabelos (crespos, trançados, lisos, raspados), pelos do rosto,
// chapéus e lenços, óculos, brincos, fone e detalhes de pele. Tudo opcional no PaperLook: quem não usa, não muda.
// Regras do relatório: a sombra da pele puxa para o vermelho (nunca cinza), cabelo crespo com linhas orgânicas e
// textura mais clara em cabelo preto, pele e cabelo sorteados independentes do papel do personagem.
import { Pen, mul, mix } from "../videos/pisa/toon";
import { bend, ellP } from "../videos/microondas/human";
import { P2, rad, clamp, piece, line, traco, semente } from "./papel";

// ---- paletas -----------------------------------------------------------------------------------------------------
export type Pele = { nome: string; base: string; sombra: string; blush: string; labio: string };
/** 12 tons (base: Monk Skin Tone Scale e NHS Turas; sombra, blush e lábio derivados) */
export const PELES: Pele[] = [
  { nome: "muito clara rosada", base: "#f6e3d8", sombra: "#e8bfaf", blush: "#f2a7a0", labio: "#d98c88" },
  { nome: "clara", base: "#f3e7db", sombra: "#e2c6af", blush: "#f0a99a", labio: "#d4897e" },
  { nome: "clara dourada", base: "#f7daaf", sombra: "#e5b987", blush: "#efa27f", labio: "#cf8670" },
  { nome: "média clara", base: "#eadaba", sombra: "#d4b68d", blush: "#e89e80", labio: "#c47e6a" },
  { nome: "morena clara", base: "#d7bd96", sombra: "#be9a6f", blush: "#d98c6c", labio: "#b9705c" },
  { nome: "morena oliva", base: "#c9a27a", sombra: "#ad8358", blush: "#cc7f5f", labio: "#a86450" },
  { nome: "morena", base: "#cf8655", sombra: "#b0683c", blush: "#c56a4a", labio: "#9e523f" },
  { nome: "parda", base: "#a07e56", sombra: "#85633f", blush: "#b0654b", labio: "#8a4e3c" },
  { nome: "marrom", base: "#825c43", sombra: "#69442f", blush: "#9c523d", labio: "#6f3b2e" },
  { nome: "marrom escura", base: "#733f29", sombra: "#5a2e1c", blush: "#8e4433", labio: "#5c2c22" },
  { nome: "escura", base: "#604134", sombra: "#4a2e25", blush: "#7e3e33", labio: "#4e2a24" },
  { nome: "muito escura", base: "#3a312a", sombra: "#2c211c", blush: "#6b3a30", labio: "#3e2620" },
];
export const CABELOS = {
  preto: "#1b1716", castanhoEscuro: "#2f1f1e", castanho: "#4a3022", caramelo: "#92571a", loiro: "#e6a50a", loiroClaro: "#f3cb61",
  ruivo: "#d36716", vinho: "#721821", grisalho: "#97abbc", branco: "#e5edf5", platinado: "#efe9dc", azul: "#3a6ee8", rosa: "#f08bb4", roxo: "#8a5cd6",
} as const;
/** paleta-mãe das roupas (relatório): no máximo pele + cabelo + 3 cores de roupa + 1 acento por personagem */
export const PALETA = ["#f2c14e", "#e9724c", "#c5283d", "#2e8b57", "#3a6ea5", "#22333b", "#f4a6c1", "#9b7ede", "#f8f4ea", "#2a2a2a"];
export const BRASIL = { amarelo: "#ffd400", verde: "#009c3b", azul: "#002776" };
export const OURO = "#d4a62a";

// ---- cabelos ------------------------------------------------------------------------------------------------------------
export type CabeloNovo = "blackPower" | "crespoCurto" | "afroPuff" | "cacheado" | "boxBraids" | "nago" | "dreads" | "rabo" | "coqueAlto"
  | "lisoLongo" | "chanel" | "franja" | "degrade" | "moicano" | "raspado" | "calvicie";
export const CABELOS_NOVOS: CabeloNovo[] = ["blackPower", "crespoCurto", "afroPuff", "cacheado", "boxBraids", "nago", "dreads", "rabo", "coqueAlto", "lisoLongo", "chanel", "franja", "degrade", "moicano", "raspado", "calvicie"];
export const ehCabeloNovo = (s: string): s is CabeloNovo => (CABELOS_NOVOS as string[]).includes(s);

type CabeloLook = { hair: string; hairStyle: string; hair2?: string; mechas?: string; skin: string };
/** cor da textura: escurece 15-20 %; em cabelo muito escuro, linhas MAIS CLARAS */
const textura = (c: string) => {
  const v = parseInt(c.slice(1, 3), 16) + parseInt(c.slice(3, 5), 16) + parseInt(c.slice(5, 7), 16);
  return v < 150 ? mix(c, "#8a7a70", 0.35) : mul(c, [0.8, 0.8, 0.82]);
};
/** contorno com lóbulos (nuvem de cachos) */
const nuvem = (cx: number, cy: number, rx: number, ry: number, lobos: number, amp: number, a0 = 0, a1 = 360, fase = 0): P2[] => {
  const pts: P2[] = [], n = lobos * 8;
  for (let i = 0; i <= n; i++) {
    const a = rad(a0 + ((a1 - a0) * i) / n), b = Math.abs(Math.sin((i / 8) * Math.PI + fase));
    pts.push([cx + Math.cos(a) * (rx + amp * b), cy + Math.sin(a) * (ry + amp * b)]);
  }
  return pts;
};
const espiral = (p: Pen, x: number, y: number, r: number, col: string, w = 2.6) => {
  const pts: P2[] = []; for (let i = 0; i <= 14; i++) { const a = i * 0.55, rr = r * (0.25 + i / 18); pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]); }
  line(p, pts, w, col);
};
/** calota (o cabelo colado na cabeça), de a0 a a1 graus, com borda na testa */
const calota = (hx: number, hy: number, R: number, folga: number, testa: number, sh: number, t: number): P2[] => {
  const pts: P2[] = [];
  for (let i = 0; i <= 40; i++) { const a = rad(160 + (220 * i) / 40); pts.push([hx + sh + Math.cos(a) * (R + folga), hy + Math.sin(a) * (R + folga)]); }
  pts.push([hx + R * 0.82 + sh * 0.5 + t * 8, hy - testa + 6], [hx + t * 14, hy - testa - 4], [hx - R * 0.82 + sh * 0.5 + t * 8, hy - testa + 6]);
  return pts;
};

/** parte do cabelo que fica ATRÁS DO CORPO (fios compridos, tranças, dreads, rabo). Chame antes do tronco. */
export const cabeloNuca = (p: Pen, L: CabeloLook, hx: number, hy: number, R: number, t: number, light: number, balanco = 0) => {
  const st = L.hairStyle, sh = -t * 8, c = L.hair, dim = mul(c, [0.82, 0.82, 0.9]);
  if (st === "lisoLongo" || st === "franja") {
    const fim = st === "franja" ? hy + R * 1.5 : hy + R * 2.35, w = R * 1.08;
    const pts: P2[] = [...ellP(hx + sh, hy - 6, w, R + 8, 0, 30, 180, 360), [hx + sh + w + 4 + balanco * 10, fim - 20], ...bend([hx + sh + w - 6 + balanco * 14, fim], [hx + sh + balanco * 14, fim + 10], [hx + sh - w + 6 + balanco * 14, fim], 8), [hx + sh - w - 4 + balanco * 10, fim - 20]];
    piece(p, pts, dim, light, { flat: 0.5 });
    for (let i = -2; i <= 2; i++) line(p, [[hx + sh + i * w * 0.32, hy + R * 0.6], [hx + sh + i * w * 0.36 + balanco * 12, fim - 6]], 2.4, mul(dim, [0.82, 0.82, 0.88]));
  } else if (st === "boxBraids" || st === "dreads") {
    const n = st === "dreads" ? 12 : 11, fim = hy + R * (st === "dreads" ? 1.9 : 2.4);
    const r = semente(st.length * 31);
    for (let i = 0; i < n; i++) {
      const u = i / (n - 1), a = rad(180 - u * 180), x0 = hx + sh + Math.cos(a) * R * 0.92, y0 = hy + Math.sin(a) * R * 0.3 + 10;
      const x1 = x0 * 1.04 - hx * 0.04 + (u - 0.5) * 30 + balanco * 16, y1 = fim - Math.abs(u - 0.5) * 40 + r() * 20;
      const wd = st === "dreads" ? 13 + r() * 5 : 11;
      piece(p, [[x0 - wd, y0], [x0 + wd, y0], [x1 + wd * 0.8, y1], ...bend([x1 + wd * 0.8, y1], [x1, y1 + wd], [x1 - wd * 0.8, y1], 5), [x1 - wd * 0.8, y1]], dim, light, { rim: 2.5 });
      const tx = textura(dim);
      for (let k = 1; k < 8; k++) { const y = y0 + ((y1 - y0) * k) / 8, x = x0 + ((x1 - x0) * k) / 8; line(p, st === "dreads" ? [[x - wd * 0.7, y], [x + wd * 0.7, y + 3]] : [[x - wd * 0.7, y - 4], [x, y + 3], [x + wd * 0.7, y - 4]], 2, tx); }
      if (st === "boxBraids" && L.hair2 && i % 2 === 0) p.poly(ellP(x1, y1 + wd * 0.2, 7, 6), L.hair2, 0);
    }
  } else if (st === "rabo") {
    const dir = t >= 0 ? -1 : 1, bx = hx + dir * R * 0.55 * (0.4 + Math.abs(t)) + sh, by = hy - R * 0.55;
    const ang = rad(28 + balanco * 22) * dir;
    const tip: P2 = [bx + Math.sin(ang) * R * 1.9 + dir * 20, by + Math.cos(ang) * R * 1.9];
    piece(p, [[bx - 18, by], [bx + 18, by], ...bend([bx + 26, by + R * 0.7], [tip[0] + 10, tip[1] - 30], tip, 8), ...bend(tip, [tip[0] - 16, tip[1] - 40], [bx - 22, by + R * 0.6], 8)], dim, light);
    piece(p, ellP(bx, by + 6, 15, 9), L.hair2 ?? "#e9724c", light, { shadow: false, rim: 2 });
  } else if (st === "nago") {
    for (const s of [-1, 1]) {
      const x0 = hx + sh + s * 22, y0 = hy + R * 0.6;
      piece(p, [[x0 - 9, y0], [x0 + 9, y0], [x0 + s * 8 + 6, hy + R * 1.9], [x0 + s * 8 - 6, hy + R * 1.9]], dim, light, { rim: 2 });
      for (let k = 1; k < 7; k++) { const y = y0 + ((hy + R * 1.9 - y0) * k) / 7, x = x0 + (s * 8 * k) / 7; line(p, [[x - 6, y - 3], [x, y + 2], [x + 6, y - 3]], 2, textura(dim)); }
    }
  }
};

/** volume ATRÁS DA CABEÇA (black power, puffs, nuvem de cachos, coque alto). Chame antes do círculo da cabeça. */
export const cabeloVolume = (p: Pen, L: CabeloLook, hx: number, hy: number, R: number, t: number, light: number) => {
  const st = L.hairStyle, sh = -t * 10, c = L.hair, tx = textura(c);
  if (st === "blackPower") {
    const cx = hx + sh, cy = hy - R * 0.32, rr = R * 1.5;
    piece(p, nuvem(cx, cy, rr, rr * 0.92, 18, 9), c, light, { flat: 0.55, rim: 4 });
    const r = semente(11);
    for (let i = 0; i < 16; i++) { const a = r() * Math.PI * 2, d = rr * (0.35 + r() * 0.55); const x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d * 0.9; if (y > hy + R * 0.2 && Math.abs(x - hx) < R * 0.9) continue; espiral(p, x, y, 8 + r() * 5, tx); }
  } else if (st === "afroPuff") {
    for (const s of [-1, 1]) {
      const cx = hx + sh + s * R * 0.78, cy = hy - R * 0.72;
      piece(p, nuvem(cx, cy, R * 0.52, R * 0.5, 10, 6, 0, 360, s), c, light, { flat: 0.55, rim: 3.5 });
      for (let i = 0; i < 4; i++) espiral(p, cx + Math.cos(i * 1.7 + s) * R * 0.25, cy + Math.sin(i * 1.7 + s) * R * 0.25, 7, tx);
    }
  } else if (st === "cacheado") {
    const cx = hx + sh, cy = hy + R * 0.05;
    piece(p, nuvem(cx, cy, R * 1.32, R * 1.18, 12, 10), c, light, { flat: 0.55, rim: 4 });
    for (let i = 0; i < 10; i++) { const a = rad(30 + i * 13), side = i % 2 ? -1 : 1; const x = cx + side * Math.cos(a) * R * 1.1, y = cy + Math.sin(a) * R * 0.95 - 10; line(p, bend([x, y - 10], [x + 7 * side, y], [x, y + 10], 6), 2.6, tx); }
  } else if (st === "coqueAlto") {
    const cx = hx + sh * 0.5, cy = hy - R - 22;
    piece(p, ellP(cx, cy, 36, 30), c, light, { rim: 3.5 });
    line(p, bend([cx - 24, cy - 6], [cx, cy - 18], [cx + 24, cy - 6], 6), 2.6, tx);
    piece(p, [[cx - 22, cy + 22], [cx + 22, cy + 22], [cx + 20, cy + 30], [cx - 20, cy + 30]], L.hair2 ?? "#e9724c", light, { shadow: false, rim: 2 });
  } else if (st === "dreads" || st === "boxBraids") {
    piece(p, ellP(hx + sh, hy - 8, R * 1.08, R * 1.02), mul(c, [0.9, 0.9, 0.95]), light, { flat: 0.5 });
  } else if (st === "chanel" || st === "lisoLongo" || st === "franja") {
    const fim = st === "chanel" ? hy + R * 0.85 : hy + R * 0.95;
    const pts: P2[] = [...ellP(hx + sh, hy - 4, R * 1.12, R + 10, 0, 32, 180, 360), [hx + sh + R * 1.12, fim], [hx + sh - R * 1.12, fim]];
    piece(p, pts, mul(c, [0.88, 0.88, 0.94]), light, { flat: 0.5 });
  }
};

/** parte da FRENTE (por cima da cabeça). Devolve false se o estilo não é novo (o paper.ts desenha os antigos). */
export const cabeloFrente = (p: Pen, L: CabeloLook, hx: number, hy: number, R: number, t: number, light: number): boolean => {
  const st = L.hairStyle;
  if (!ehCabeloNovo(st)) return false;
  const sh = -t * 8, c = L.hair, tx = textura(c);
  const plain = (pts: P2[], col = c) => piece(p, pts, col, light, { flat: 0.5, rim: 4 });
  switch (st) {
    case "blackPower": case "afroPuff": case "coqueAlto": case "rabo": {
      const cal = calota(hx, hy, R, st === "blackPower" ? 6 : 3, st === "blackPower" ? 26 : 30, sh, t);
      plain(cal);
      if (st === "blackPower") for (let i = 0; i < 9; i++) p.poly(ellP(hx + sh * 0.5 + t * 8 - R * 0.8 + i * R * 0.2, hy - 22 - (i % 2) * 5, 11, 9), c, 0); // linha da testa em cachinhos
      if (st === "rabo" || st === "coqueAlto") for (const s of [-0.4, 0, 0.4]) line(p, bend([hx + sh + s * R * 1.5, hy - 26], [hx + sh + s * R * 0.9, hy - R * 0.85], [hx + sh + s * R * 0.2 - t * 20, hy - R - 4], 6), 2.2, tx);
      if (st === "afroPuff") line(p, [[hx + sh, hy - R - 6], [hx + sh + t * 14, hy - 34]], 2.4, tx); // risca do meio
      break;
    }
    case "crespoCurto": {
      plain(nuvem(hx + sh, hy - 8, R + 10, R + 6, 16, 4, 175, 365).concat([[hx + R * 0.86 + sh * 0.5 + t * 8, hy - 24], [hx - R * 0.86 + sh * 0.5 + t * 8, hy - 24]]));
      const r = semente(5); for (let i = 0; i < 26; i++) { const a = rad(195 + r() * 150), d = R * (0.5 + r() * 0.45); p.dot(hx + sh + Math.cos(a) * d, hy - 8 + Math.sin(a) * d, 2.2, tx); }
      break;
    }
    case "cacheado": {
      const pts: P2[] = nuvem(hx + sh, hy - 6, R + 12, R + 8, 12, 6, 170, 370);
      for (let i = 0; i <= 8; i++) pts.push([hx + R * 0.95 - (R * 1.9 * i) / 8 + t * 10, hy - 26 - (i % 2 ? 14 : 0)]);
      plain(pts);
      for (let i = 0; i < 6; i++) { const a = rad(200 + i * 28); line(p, bend([hx + sh + Math.cos(a) * R * 0.75 - 6, hy - 6 + Math.sin(a) * R * 0.75], [hx + sh + Math.cos(a) * R * 0.75 + 4, hy + Math.sin(a) * R * 0.75], [hx + sh + Math.cos(a) * R * 0.75 - 4, hy + 8 + Math.sin(a) * R * 0.75], 5), 2.6, tx); }
      break;
    }
    case "boxBraids": case "dreads": {
      plain(calota(hx, hy, R, 4, 30, sh, t));
      for (let i = 0; i < 7; i++) { const u = i / 6 - 0.5; line(p, bend([hx + sh + u * R * 1.6, hy - 28], [hx + sh + u * R * 1.1, hy - R * 0.8], [hx + sh + u * R * 0.3, hy - R - 2], 6), 2.2, tx); }
      if (st === "dreads") for (const s of [-1, 1]) { const x = hx + sh + s * R * 0.7; piece(p, [[x - 10, hy - 40], [x + 10, hy - 40], [x + 8 + s * 6, hy + 18], [x - 8 + s * 6, hy + 18]], c, light, { rim: 2.5 }); }
      break;
    }
    case "nago": {
      plain(calota(hx, hy, R, 2, 32, sh, t), mul(c, [0.95, 0.95, 1]));
      const n = 6;
      for (let i = 0; i <= n; i++) { // faixas trançadas da testa até a nuca, com o couro aparecendo entre elas
        const u = i / n - 0.5, x0 = hx + sh * 0.5 + t * 8 + u * R * 1.5, pts = bend([x0, hy - 30], [hx + sh + u * R * 1.25, hy - R * 0.75], [hx + sh + u * R * 0.9 - t * 26, hy - R - 2], 8);
        if (i < n) { const v = (i + 0.5) / n - 0.5; line(p, bend([hx + sh * 0.5 + t * 8 + v * R * 1.5, hy - 30], [hx + sh + v * R * 1.25, hy - R * 0.75], [hx + sh + v * R * 0.9 - t * 26, hy - R - 2], 8), 2.4, mix(L.skin, c, 0.45)); }
        for (let k = 0; k < pts.length - 1; k += 2) { const [x, y] = pts[k]; line(p, [[x - 4, y - 3], [x, y + 2], [x + 4, y - 3]], 1.8, tx); }
      }
      break;
    }
    case "lisoLongo": case "franja": case "chanel": {
      const cal = calota(hx, hy, R, 8, st === "lisoLongo" ? 34 : 18, sh, t);
      plain(cal);
      if (st === "lisoLongo") line(p, [[hx + sh + t * 14, hy - R - 6], [hx + sh * 0.5 + t * 18, hy - 30]], 2.6, tx); // risca no meio
      else { // franja reta
        const y = hy - 18; plain([[hx - R * 0.92 + sh * 0.5, hy - R * 0.6], [hx + R * 0.92 + sh * 0.5, hy - R * 0.6], [hx + R * 0.9 + sh * 0.5, y], [hx - R * 0.9 + sh * 0.5, y]]);
        for (let i = 1; i < 6; i++) line(p, [[hx - R * 0.9 + sh * 0.5 + (i * R * 1.8) / 6, y - 30], [hx - R * 0.9 + sh * 0.5 + (i * R * 1.8) / 6, y - 2]], 2, tx);
      }
      // mechas laterais emoldurando o rosto
      for (const s of [-1, 1]) {
        if (t * s < -0.55) continue;
        const x0 = hx + sh + s * R * 0.98, fim = st === "chanel" ? hy + R * 0.82 : hy + R * 1.05;
        piece(p, [[x0 - s * 30, hy - R * 0.55], [x0 + s * 10, hy - R * 0.3], [x0 + s * 6, fim], [x0 - s * 16, fim - 6], [x0 - s * 24, hy + 6]], c, light, { rim: 3 });
      }
      break;
    }
    case "degrade": {
      // laterais em 3 faixas (100/60/25 %) sobre a pele e o topo cheio
      for (const [k, a] of [[1, 0.25], [0.97, 0.6]] as [number, number][]) { p.g.save(); p.g.globalAlpha = a; piece(p, calota(hx, hy, R * k, 2, 6 - (1 - k) * 200, sh, t), c, light, { shadow: false, rim: 0 }); p.g.restore(); }
      const top: P2[] = []; for (let i = 0; i <= 30; i++) { const a = rad(195 + (150 * i) / 30); top.push([hx + sh + Math.cos(a) * (R + 12), hy - 10 + Math.sin(a) * (R + 10)]); }
      top.push([hx + R * 0.78 + sh * 0.5 + t * 8, hy - 30], [hx - R * 0.78 + sh * 0.5 + t * 8, hy - 30]);
      plain(top);
      const r = semente(9); for (let i = 0; i < 16; i++) p.dot(hx + sh + (r() - 0.5) * R * 1.5, hy - R * 0.55 - r() * R * 0.4, 2, tx);
      line(p, [[hx + sh - R * 0.45, hy - R * 0.62], [hx + sh - R * 0.2, hy - R * 0.84]], 2.4, mix(L.skin, c, 0.3)); // risca de navalha
      break;
    }
    case "moicano": {
      p.g.save(); p.g.globalAlpha = 0.3; piece(p, calota(hx, hy, R, 2, 22, sh, t), c, light, { shadow: false, rim: 0 }); p.g.restore();
      const pts: P2[] = [[hx + sh - 20, hy - R * 0.6]];
      for (let i = 0; i <= 6; i++) { const a = rad(200 + i * 23), up = i % 2 === 0 ? 34 : 8; pts.push([hx + sh + Math.cos(a) * (R + up) * 0.5, hy - 10 + Math.sin(a) * (R + up)]); }
      pts.push([hx + sh + 20, hy - R * 0.6]);
      plain(pts);
      break;
    }
    case "raspado": {
      p.g.save(); p.g.globalAlpha = 0.55; piece(p, calota(hx, hy, R, 2, 24, sh, t), c, light, { shadow: false, rim: 0 }); p.g.restore();
      const r = semente(13); for (let i = 0; i < 30; i++) { const a = rad(190 + r() * 160), d = R * (0.3 + r() * 0.62); p.dot(hx + sh + Math.cos(a) * d, hy - 6 + Math.sin(a) * d, 1.5, tx); }
      break;
    }
    case "calvicie": {
      for (const sd of [-1, 1]) {
        const q: P2[] = []; for (let i = 0; i <= 14; i++) { const a = rad(sd < 0 ? 140 + i * 5 : 40 - i * 5); q.push([hx + sh + Math.cos(a) * (R + 8), hy + Math.sin(a) * (R + 8)]); }
        q.push([hx + sh + sd * R * 0.8, hy - 24], [hx + sh + sd * R * 0.72, hy + 10]); piece(p, q, c, light, { rim: 3 });
      }
      break;
    }
  }
  if (L.mechas && st !== "raspado" && st !== "calvicie") {
    p.g.save(); p.g.globalAlpha = 0.85;
    for (const u of [-0.45, 0.1, 0.5]) line(p, bend([hx + sh + u * R * 1.4, hy - 30], [hx + sh + u * R, hy - R * 0.75], [hx + sh + u * R * 0.4, hy - R - 2], 6), 6, L.mechas);
    p.g.restore();
  }
  return true;
};
/** brilho na careca (careca e calvície) */
export const brilhoCareca = (p: Pen, hx: number, hy: number, R: number) => {
  p.g.save(); p.g.globalAlpha = 0.45; line(p, bend([hx - R * 0.45, hy - R * 0.7], [hx - R * 0.1, hy - R * 0.9], [hx + R * 0.25, hy - R * 0.86], 6), 7, "#ffffff"); p.g.restore();
};

// ---- pelos do rosto -------------------------------------------------------------------------------------------------
export type Barba = "rala" | "cheia" | "cavanhaque" | "bigode" | "bigodao" | "porFazer";
/** barba por baixo da boca (chame depois da pele e antes do rosto) */
export const barbaAtras = (p: Pen, tipo: Barba | undefined, cor: string, hx: number, hy: number, R: number, fx: number, t: number, light: number) => {
  if (!tipo || tipo === "bigode" || tipo === "bigodao") return;
  const cabeca = ellP(hx, hy, R, R, 0, 48), at = Math.abs(t);
  const queixo = (): P2[] => {
    const pts: P2[] = [];
    for (let i = 0; i <= 30; i++) { const a = rad(8 + (164 * i) / 30); pts.push([hx + Math.cos(a) * (R + 4) + t * 10 * Math.sin(a), hy + Math.sin(a) * (R + 4) + (tipo === "cheia" ? 10 * Math.sin(a) : 0)]); }
    pts.push([fx - 50 * (1 - 0.4 * at), hy + 8], ...bend([fx - 30, hy + 30], [fx, hy + 26], [fx + 30, hy + 30], 6), [fx + 50 * (1 - 0.4 * at), hy + 8]);
    return pts;
  };
  if (tipo === "porFazer") { p.g.save(); p.g.globalAlpha = 0.28; p.clip(cabeca, () => p.poly(queixo(), cor, 0)); p.g.restore(); return; }
  if (tipo === "rala") { const r = semente(21); p.clip(cabeca, () => { for (let i = 0; i < 90; i++) { const a = rad(15 + r() * 150), d = R * (0.55 + r() * 0.42); const x = hx + Math.cos(a) * d, y = hy + Math.sin(a) * d; if (y < hy + 12 || (Math.abs(x - fx) < 26 && y < hy + 52)) continue; p.dot(x, y, 1.8, cor); } }); return; }
  if (tipo === "cheia") { piece(p, queixo(), cor, light, { flat: 0.5, rim: 3.5 }); return; }
  if (tipo === "cavanhaque") piece(p, [[fx - 18, hy + 50], [fx + 18, hy + 50], ...bend([fx + 20, hy + 62], [fx, hy + R + 8], [fx - 20, hy + 62], 8)], cor, light, { rim: 2.5 });
};
/** bigode por cima da boca (chame depois do rosto) */
export const bigode = (p: Pen, tipo: Barba | undefined, cor: string, fx: number, hy: number, t: number, light: number) => {
  if (!tipo || tipo === "rala" || tipo === "porFazer") return;
  const k = 1 - 0.35 * Math.abs(t), x = fx + t * 6;
  if (tipo === "bigodao") {
    for (const s of [-1, 1]) piece(p, [[x, hy + 26], ...bend([x + s * 14 * k, hy + 22], [x + s * 30 * k, hy + 28], [x + s * 36 * k, hy + 46], 6), [x + s * 22 * k, hy + 38], [x, hy + 36]], cor, light, { rim: 2.5 });
  } else traco(p, bend([x - 22 * k, hy + 33], [x, hy + 27], [x + 22 * k, hy + 33], 8), tipo === "cheia" || tipo === "cavanhaque" ? 9 : 6, cor, 0.5);
};

// ---- detalhes de pele ----------------------------------------------------------------------------------------------
export type DetalhesPele = { sardas?: boolean; vitiligo?: boolean; rugas?: boolean; curativo?: boolean; pinta?: boolean };
export const detalhesPele = (p: Pen, d: DetalhesPele, skin: string, hx: number, hy: number, R: number, fx: number, t: number, light: number) => {
  const sombra = mul(skin, [0.72, 0.58, 0.55]);
  if (d.vitiligo) { const claro = mix(skin, "#fbeee6", 0.75); p.clip(ellP(hx, hy, R, R, 0, 48), () => { p.poly(nuvemSimples(hx - R * 0.55, hy - R * 0.35, 26, 20, 1), claro, 0); p.poly(nuvemSimples(fx + 30, hy + 30, 18, 14, 2), claro, 0); p.poly(nuvemSimples(hx + R * 0.2, hy - R * 0.75, 20, 13, 3), claro, 0); }); }
  if (d.sardas) { const r = semente(4); for (const s of [-1, 1]) for (let i = 0; i < 7; i++) p.dot(fx + s * (22 + r() * 22), hy + 10 + r() * 16, 1.8, mul(skin, [0.68, 0.5, 0.42])); }
  if (d.rugas) {
    for (let i = 0; i < 2; i++) line(p, bend([fx - 24, hy - 46 - i * 9], [fx, hy - 50 - i * 9], [fx + 24, hy - 46 - i * 9], 6), 2.2, sombra);
    for (const s of [-1, 1]) { const X = fx + s * 46; line(p, [[X, hy - 10], [X + s * 8, hy - 13]], 2, sombra); line(p, [[X, hy - 3], [X + s * 9, hy - 2]], 2, sombra); line(p, bend([fx + s * 16, hy + 22], [fx + s * 24, hy + 34], [fx + s * 26, hy + 46], 5), 2.2, sombra); }
  }
  if (d.pinta) p.dot(fx + 30, hy + 30, 3, mul(skin, [0.45, 0.35, 0.3]));
  if (d.curativo) { const x = fx - 38, y = hy + 22; piece(p, [[x - 16, y - 10], [x + 16, y - 2], [x + 12, y + 10], [x - 20, y + 2]], "#f2c9a0", light, { shadow: false, rim: 2 }); line(p, [[x - 4, y - 4], [x + 2, y + 4]], 1.5, "#d9a57a"); }
  void t;
};
const nuvemSimples = (x: number, y: number, rx: number, ry: number, seed: number): P2[] => {
  const r = semente(seed * 17), pts: P2[] = [];
  for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2, k = 0.75 + r() * 0.4; pts.push([x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k]); }
  return pts;
};

// ---- chapéus, lenços, óculos, brincos, fone --------------------------------------------------------------------------
export type Chapeu = "bone" | "boneTras" | "touca" | "turbante" | "lenco" | "rolos" | "chapeuPalha" | "capacete" | "chapeuCouro";
export const chapeu = (p: Pen, tipo: Chapeu | undefined, cor: string, cor2: string, hx: number, hy: number, R: number, t: number, light: number) => {
  if (!tipo) return;
  const sh = -t * 6, dir = t >= 0 ? 1 : -1;
  const cupula = (folga: number, base: number): P2[] => { const pts: P2[] = []; for (let i = 0; i <= 36; i++) { const a = rad(180 + (180 * i) / 36); pts.push([hx + sh + Math.cos(a) * (R + folga), hy - base + Math.sin(a) * (R + folga) * 0.95]); } return pts; };
  switch (tipo) {
    case "bone": case "boneTras": {
      const aba = tipo === "bone" ? 1 : -1;
      piece(p, [...cupula(6, 22)], cor, light);
      line(p, [[hx + sh, hy - R - 18], [hx + sh + t * 30, hy - 30]], 2.5, mul(cor, [0.75, 0.75, 0.82]));
      p.dot(hx + sh + t * 10, hy - R - 20, 5, mul(cor, [0.8, 0.8, 0.86]));
      const ax = Math.abs(t) > 0.3 ? dir * aba : 0;
      const abaPts: P2[] = ax === 0 && aba > 0 ? ellP(hx + sh, hy - 24, R * 1.0, 14, 0, 30, 0, 180) : ax === 0 ? [] : [[hx + sh + ax * R * 0.5, hy - 30], [hx + sh + ax * (R + 60), hy - 22], [hx + sh + ax * (R + 56), hy - 12], [hx + sh + ax * R * 0.5, hy - 16]];
      if (abaPts.length) piece(p, abaPts, mul(cor, [0.88, 0.88, 0.94]), light, { rim: 3 });
      break;
    }
    case "touca": {
      piece(p, cupula(10, 14), cor, light);
      piece(p, [[hx + sh - R - 10, hy - 38], [hx + sh + R + 10, hy - 38], [hx + sh + R + 8, hy - 12], [hx + sh - R - 8, hy - 12]], mul(cor, [0.85, 0.85, 0.92]), light, { rim: 3 });
      for (let i = -4; i <= 4; i++) line(p, [[hx + sh + i * R * 0.22, hy - 36], [hx + sh + i * R * 0.22, hy - 14]], 2, mul(cor, [0.7, 0.7, 0.8]));
      piece(p, ellP(hx + sh, hy - R * 1.95 + 22, 18, 16), cor2, light, { rim: 3 }); // pompom
      break;
    }
    case "turbante": {
      const top = cupula(16, 20);
      piece(p, top, cor, light);
      for (let i = 0; i < 4; i++) line(p, bend([hx + sh - R * 0.95, hy - 30 - i * 22], [hx + sh - R * 0.1, hy - R * 0.9 - i * 6 + 30], [hx + sh + R * 0.95, hy - 44 - i * 26], 8), 4, mul(cor, [0.72, 0.72, 0.8]));
      piece(p, nuvemSimples(hx + sh + R * 0.35, hy - R - 34, 32, 22, 5), cor2, light, { rim: 3 }); // laço
      break;
    }
    case "lenco": {
      piece(p, cupula(8, 16), cor, light);
      for (const s of [-1, 1]) p.dot(hx + sh + s * R * 0.5, hy - R * 0.7, 6, cor2);
      p.dot(hx + sh, hy - R * 0.95, 6, cor2);
      const n = hx + sh - dir * R * 0.9; piece(p, [[n, hy - 10], [n - dir * 30, hy + 18], [n - dir * 6, hy + 30]], cor, light, { rim: 2.5 });
      break;
    }
    case "rolos": {
      piece(p, cupula(4, 18), mix(cor2, "#ffffff", 0.2), light, { rim: 2.5 });
      for (let i = 0; i < 5; i++) { const a = rad(205 + i * 32), x = hx + sh + Math.cos(a) * (R + 4), y = hy - 14 + Math.sin(a) * (R + 4); piece(p, ellP(x, y, 20, 14, (a * 180) / Math.PI + 90), cor, light, { rim: 2.5 }); for (const k of [-6, 0, 6]) p.dot(x + Math.cos(a) * k * 0.2 + Math.sin(a) * k, y - Math.cos(a) * k, 2, mul(cor, [0.7, 0.7, 0.78])); }
      break;
    }
    case "chapeuPalha": case "chapeuCouro": {
      const aba = ellP(hx + sh, hy - 34, R * 1.75, 22, 0, 40);
      piece(p, aba, cor, light, { rim: 3.5 });
      const copa: P2[] = [[hx + sh - R * 0.72, hy - 36], ...bend([hx + sh - R * 0.8, hy - R - 30], [hx + sh, hy - R - 50], [hx + sh + R * 0.8, hy - R - 30], 10), [hx + sh + R * 0.72, hy - 36]];
      piece(p, copa, cor, light);
      if (tipo === "chapeuPalha") {
        for (let i = -3; i <= 3; i++) line(p, [[hx + sh + i * R * 0.22, hy - 40], [hx + sh + i * R * 0.18, hy - R - 34]], 2, mul(cor, [0.78, 0.74, 0.62]));
        piece(p, [[hx + sh - R * 0.74, hy - 58], [hx + sh + R * 0.74, hy - 58], [hx + sh + R * 0.73, hy - 44], [hx + sh - R * 0.73, hy - 44]], cor2, light, { shadow: false, rim: 2 });
      } else { // chapéu de couro do sertão: estrelas e meia-lua gravadas
        p.poly(star(hx + sh, hy - R - 8, 14, 5, 0.42), cor2, 0);
        line(p, bend([hx + sh - R * 1.5, hy - 34], [hx + sh, hy - 16], [hx + sh + R * 1.5, hy - 34], 10), 3, cor2);
      }
      break;
    }
    case "capacete": {
      piece(p, cupula(16, 6), cor, light);
      piece(p, [[hx + sh - R - 14, hy - 4], [hx + sh + R + 14, hy - 4], [hx + sh + R + 10, hy + 10], [hx + sh - R - 10, hy + 10]], mul(cor, [0.8, 0.8, 0.88]), light, { rim: 2.5 });
      line(p, [[hx + sh - R * 0.5, hy - R - 8], [hx + sh + R * 0.6, hy - R * 0.6 - 10]], 8, cor2);
      break;
    }
  }
};
const star = (x: number, y: number, r: number, n = 5, k = 0.45): P2[] => { const pts: P2[] = []; for (let i = 0; i < n * 2; i++) { const a = rad(-90 + (i * 180) / n), rr = i % 2 ? r * k : r; pts.push([x + Math.cos(a) * rr, y + Math.sin(a) * rr]); } return pts; };

export type Oculos = "redondo" | "quadrado" | "gatinho" | "escuro";
export const oculos = (p: Pen, tipo: Oculos | undefined, cor: string, fx: number, hy: number, t: number) => {
  if (!tipo) return;
  const at = Math.abs(t);
  const lentes: P2[][] = [];
  for (const s of [-1, 1]) {
    if (t * s < -0.3 && at > 0.7) continue;
    const X = fx + s * 27 * (1 - 0.35 * at), k = t * s < -0.3 ? 1 - 0.45 * at : 1, Y = hy - 4;
    const l = tipo === "redondo" ? ellP(X, Y, 20 * k, 19, 0, 28)
      : tipo === "gatinho" ? [[X - s * 20 * k, Y - 8], [X + s * 26 * k, Y - 20], [X + s * 20 * k, Y + 8], ...bend([X + s * 14 * k, Y + 16], [X, Y + 18], [X - s * 18 * k, Y + 10], 5)] as P2[]
      : [[X - 22 * k, Y - 16], [X + 22 * k, Y - 16], [X + 20 * k, Y + 15], [X - 20 * k, Y + 15]] as P2[];
    lentes.push(l);
  }
  for (const l of lentes) {
    if (tipo === "escuro") { p.poly(l, "#1d2230", 0); p.g.save(); p.g.globalAlpha = 0.5; line(p, [l[2], l[Math.floor(l.length / 2)]], 3, "#8fa3c8"); p.g.restore(); }
    else { p.g.save(); p.g.globalAlpha = 0.18; p.poly(l, "#dff3ff", 0); p.g.restore(); }
    line(p, [...l, l[0]], tipo === "gatinho" ? 5 : 4, cor);
  }
  if (lentes.length === 2) line(p, [[fx - 27 * (1 - 0.35 * at) + 20, hy - 6], [fx + 27 * (1 - 0.35 * at) - 20, hy - 6]], 4, cor);
};
export type Brinco = "argola" | "ponto";
export const brinco = (p: Pen, tipo: Brinco | undefined, ex: number, ey: number, light: number) => {
  if (!tipo) return;
  if (tipo === "argola") { line(p, ellP(ex, ey + 30, 11, 13, 0, 24), 3.5, OURO); }
  else piece(p, ellP(ex, ey + 22, 5, 5), "#f4f1ea", light, { shadow: false, rim: 1.5 });
};
export const fone = (p: Pen, cor: string, hx: number, hy: number, R: number, t: number, light: number) => {
  line(p, ellP(hx - t * 6, hy - 4, R + 12, R + 10, 0, 30, 185, 355), 10, cor);
  for (const s of [-1, 1]) { if (t * s > 0.55) continue; const ex = hx + s * R * 0.96 * (1 - 0.5 * Math.max(0, t * s)) - t * R * 0.4 * (s * t < 0 ? 1 : 0.2); piece(p, ellP(ex, hy + 8, 20, 26), cor, light, { rim: 3 }); }
};

// ---- elenco sorteado ---------------------------------------------------------------------------------------------------
/** sorteia aparência SEM olhar para o papel do personagem (pele e cabelo independentes). Use uma semente fixa. */
export const sortearAparencia = (seed: number) => {
  const r = semente(seed * 7919 + 1), pick = <T,>(a: readonly T[]) => a[Math.floor(r() * a.length) % a.length];
  const pele = pick(PELES);
  const estilos = ["curto", "cachos", "coque", "espetado", "careca", ...CABELOS_NOVOS] as const;
  const naturais = [CABELOS.preto, CABELOS.castanhoEscuro, CABELOS.castanho, CABELOS.caramelo, CABELOS.loiro, CABELOS.ruivo, CABELOS.preto, CABELOS.castanhoEscuro];
  return { skin: pele.base, blushCol: pele.blush, lip: pele.labio, hair: r() < 0.1 ? pick([CABELOS.vinho, CABELOS.azul, CABELOS.rosa, CABELOS.roxo, CABELOS.platinado]) : pick(naturais), hairStyle: pick(estilos), shirt: pick(PALETA), pants: pick(["#3b5b8c", "#2f3542", "#22333b", "#ece6d8", "#5c4033"]) };
};
void clamp;
