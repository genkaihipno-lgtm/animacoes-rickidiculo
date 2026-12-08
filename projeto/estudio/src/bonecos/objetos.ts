// OBJETOS NA MÃO dos bonecos de papel. O paperHuman desenha o objeto por cima da mão e põe o polegar por cima do objeto.
// Uso: PaperPose.propR = "celular" (mão "hold"). Objetos que obedecem à gravidade (xícara, copo, garrafa, sacola, chaves)
// ficam de pé no mundo; os outros seguem a direção dos dedos.
import { Pen, mul } from "../videos/pisa/toon";
import { bend, ellP } from "../videos/microondas/human";
import { P2, add, piece, line } from "./papel";

export type Objeto = "celular" | "xicara" | "copo" | "garrafa" | "livro" | "sacola" | "chaves" | "caneta" | "microfone" | "folha"
  | "pao" | "moeda" | "guardaChuva" | "controle" | "lupa" | "vassoura";
export const OBJETOS: Objeto[] = ["celular", "xicara", "copo", "garrafa", "livro", "sacola", "chaves", "caneta", "microfone", "folha", "pao", "moeda", "guardaChuva", "controle", "lupa", "vassoura"];
const DE_PE: Objeto[] = ["xicara", "copo", "garrafa", "sacola", "chaves", "guardaChuva", "vassoura"];

/** W = punho, fa = ângulo do antebraço (0 = para baixo), s = lado da tela, cor = cor principal opcional,
 *  pele = cor da mão (desenha o polegar por cima), tam = escala do objeto (1 = tamanho de mão de adulto) */
export const objetoNaMao = (p: Pen, tipo: Objeto, W: P2, fa: number, s: number, light: number, cor?: string, fase = 0, pele?: string, tam = 1.45) => {
  const g = p.g, grip = add(W, 22, fa), [X, Y] = p.P(grip[0], grip[1]);
  g.save(); g.translate(X, Y);
  if (!DE_PE.includes(tipo)) g.rotate(-fa);
  g.scale(tam, tam);
  // no quadro local: (0,0) = meio da mão; +y = para onde os dedos apontam (de pé: para baixo)
  const sv = p.rot; p.rot = null;
  const L = (pts: P2[], c: string, rimW = 2.5) => piece(p, pts, c, light - (DE_PE.includes(tipo) ? 0 : -fa), { rim: rimW, shadow: true });
  const rr = (x0: number, y0: number, x1: number, y1: number, r: number): P2[] => [...ellP(x1 - r, y0 + r, r, r, 0, 6, 270, 360), ...ellP(x1 - r, y1 - r, r, r, 0, 6, 0, 90), ...ellP(x0 + r, y1 - r, r, r, 0, 6, 90, 180), ...ellP(x0 + r, y0 + r, r, r, 0, 6, 180, 270)];
  switch (tipo) {
    case "celular": {
      const c = cor ?? "#22252e";
      L(rr(-19, -36, 19, 36, 7), c, 2);
      g.save(); g.shadowColor = "#9fd8ff"; g.shadowBlur = 10; p.poly(rr(-15, -30, 15, 28, 4), "#bfe7ff", 0); g.restore();
      for (let i = 0; i < 3; i++) p.poly(rr(-11, -24 + i * 14, 11, -16 + i * 14, 2), i === 1 ? "#ffffff" : "#8fc4ea", 0);
      break;
    }
    case "xicara": {
      const c = cor ?? "#f4f1ea";
      line(p, ellP(s * 22, -6, 10, 11, 0, 20), 5, mul(c, [0.85, 0.85, 0.9]));
      L([[-20, -26], [20, -26], [16, 8], ...bend([12, 14], [0, 16], [-12, 14], 4), [-16, 8]], c);
      p.poly(ellP(0, -26, 20, 5), "#5a3420", 0);
      for (let i = 0; i < 2; i++) { const u = (fase * 0.7 + i / 2) % 1; g.save(); g.globalAlpha = 0.5 * (1 - u); line(p, bend([-4 + i * 8, -32 - u * 30], [2 + i * 8, -42 - u * 30], [-4 + i * 8, -52 - u * 30], 5), 3, "#ffffff"); g.restore(); }
      break;
    }
    case "copo": { const c = cor ?? "#f2c14e"; g.save(); g.globalAlpha = 0.85; L([[-17, -34], [17, -34], [13, 20], [-13, 20]], "#e6f2f7", 2); g.restore(); p.poly([[-15, -18], [15, -18], [13, 18], [-13, 18]], c, 0); break; }
    case "garrafa": { const c = cor ?? "#2e8b57"; L([[-6, -64], [6, -64], [6, -46], [15, -30], [15, 30], [-15, 30], [-15, -30], [-6, -46]], c); p.poly([[-15, -12], [15, -12], [15, 10], [-15, 10]], "#f8f4ea", 0); p.poly([[-7, -70], [7, -70], [7, -62], [-7, -62]], "#c5283d", 0); break; }
    case "livro": { const c = cor ?? "#c5283d"; L([[-30, -40], [30, -40], [30, 40], [-30, 40]], c); p.poly([[-26, -36], [-22, -36], [-22, 36], [-26, 36]], mul(c, [0.7, 0.7, 0.75]), 0); line(p, [[-10, -20], [20, -20]], 3, "#f8f4ea"); break; }
    case "sacola": {
      const c = cor ?? "#f8f4ea";
      line(p, bend([-16, 6], [0, -16], [16, 6], 6), 4, mul(c, [0.7, 0.7, 0.75]));
      L([[-30, 6], [30, 6], [34, 84], [-34, 84]], c);
      for (let i = 0; i < 4; i++) p.poly([[-31 + i * 0, 18 + i * 18], [31, 18 + i * 18], [32, 26 + i * 18], [-32, 26 + i * 18]], "#3a6ea5", 0); // listras de sacola de feira
      p.poly(ellP(-10, 4, 12, 10), "#2e8b57", 0); p.poly(ellP(12, 2, 10, 12), "#e9724c", 0); // verdura e fruta saindo
      break;
    }
    case "chaves": {
      line(p, ellP(0, 8, 10, 10, 0, 18), 3, "#9aa3b2");
      for (const [dx, a] of [[-6, -0.3], [4, 0.1], [10, 0.4]] as [number, number][]) { const b: P2 = [dx, 16], e: P2 = [dx + Math.sin(a + Math.sin(fase * 6) * 0.15) * 30, 16 + Math.cos(a) * 30]; line(p, [b, e], 6, "#d4a62a"); p.dot(b[0], b[1] + 2, 6, "#d4a62a"); }
      break;
    }
    case "caneta": { const c = cor ?? "#3a6ea5"; L([[-4, -46], [4, -46], [4, 30], [0, 42], [-4, 30]], c, 1.5); p.poly([[-4, -46], [4, -46], [4, -36], [-4, -36]], "#f8f4ea", 0); break; }
    case "microfone": { const c = cor ?? "#2a2a2a"; L([[-7, -10], [7, -10], [5, 50], [-5, 50]], c, 2); L(ellP(0, -24, 16, 18), "#9aa3b2", 2); for (let i = -1; i <= 1; i++) line(p, [[-12, -24 + i * 8], [12, -24 + i * 8]], 1.5, "#5a6170"); break; }
    case "folha": { L([[-34, -10], [34, -16], [38, 70], [-30, 76]], cor ?? "#fbf8f0", 2); for (let i = 0; i < 4; i++) line(p, [[-22, 6 + i * 14], [26, 2 + i * 14]], 2, "#9aa3b2"); break; }
    case "pao": { L(ellP(0, 0, 34, 18, 0, 24), cor ?? "#d9a05b"); for (let i = -1; i <= 1; i++) line(p, [[i * 14 - 5, -10], [i * 14 + 5, 10]], 3, "#a8703a"); break; }
    case "moeda": { L(ellP(0, 0, 14, 14), cor ?? "#f2c14e", 2); p.poly(ellP(0, 0, 8, 8), "#e0a92a", 0); break; }
    case "controle": { L(rr(-34, -14, 34, 14, 12), cor ?? "#22252e", 2); p.dot(-18, 0, 5, "#e9724c"); p.dot(18, -4, 4, "#3a6ea5"); p.dot(24, 4, 4, "#2e8b57"); break; }
    case "lupa": { line(p, [[0, 0], [0, -40]], 9, "#5c4033"); line(p, ellP(0, -66, 26, 26, 0, 30), 7, "#9aa3b2"); g.save(); g.globalAlpha = 0.25; p.poly(ellP(0, -66, 23, 23), "#dff3ff", 0); g.restore(); break; }
    case "guardaChuva": {
      const c = cor ?? "#c5283d";
      line(p, [[0, 10], [0, -220]], 5, "#3b3f52");
      g.translate(0, -70); L([[-92, -140], ...bend([-60, -196], [0, -214], [60, -196], 10), [92, -140], ...bend([62, -150], [46, -136], [31, -150], 3), ...bend([16, -140], [0, -152], [-16, -140], 3), ...bend([-31, -150], [-46, -136], [-62, -150], 3)], c);
      g.translate(0, 70); line(p, bend([0, 10], [6, 22], [14, 16], 4), 5, "#3b3f52");
      break;
    }
    case "vassoura": { line(p, [[0, -130], [0, 120]], 8, "#a8703a"); L([[-14, 110], [14, 110], [32, 170], [-32, 170]], cor ?? "#e9c46a"); for (let i = -2; i <= 2; i++) line(p, [[i * 6, 120], [i * 12, 166]], 2, "#b8933a"); break; }
  }
  if (pele && tipo !== "guardaChuva" && tipo !== "vassoura" && tipo !== "sacola" && tipo !== "chaves") { // polegar por cima do objeto
    g.save(); if (DE_PE.includes(tipo)) g.rotate(-fa);
    piece(p, ellP(-s * 13, 4, 7, 11, s * 20, 12), pele, light, { rim: 1.5 }); g.restore();
  }
  p.rot = sv; g.restore();
};

/** luz da tela do celular no rosto (0..1): desenhar por cima do rosto, dentro do círculo da cabeça */
export const luzTela = (p: Pen, hx: number, hy: number, R: number, k: number, cor = "#9fd8ff") => {
  if (k <= 0.01) return;
  const g = p.g, [cx, cy] = p.P(hx, hy + R * 1.1), [ex, ey] = p.P(hx, hy - R * 0.4);
  g.save(); p.path(ellP(hx, hy, R, R, 0, 48), true); g.clip();
  const gr = g.createLinearGradient(cx, cy, ex, ey);
  gr.addColorStop(0, `rgba(159,216,255,${0.26 * k})`); gr.addColorStop(1, "rgba(159,216,255,0)");
  g.globalCompositeOperation = "screen"; g.fillStyle = gr; g.fillRect(-3000, -3000, 9000, 9000); g.restore();
  void cor;
};
