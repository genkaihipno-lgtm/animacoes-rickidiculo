// ARMAS E OBJETOS DE LUTA de ficção científica (relatório "Lutas e poderes de anime", parte das pegadas).
// Todas são invenções genéricas (nada copiado). A arma é desenhada A PARTIR DAS MÃOS do boneco (InfoDesenho de
// desenharAcao): o cabo passa pela palma da mão que guia e segue a direção do polegar (ou o eixo do antebraço,
// conforme a pegada). Assim a pegada já sai certa. `desenharArma` devolve os erros de pegada (outra mão fora do cabo,
// coronha longe do ombro) para a revisão automática.
//
// Pegadas (com fonte no relatório):
//  - lâmina de duas mãos: a mão da FRENTE junto à guarda guia, a de TRÁS perto do pomo dá a força; mínimo e anelar
//    apertam, pulso alinhado ao antebraço, e a pegada só aperta no instante do acerto;
//  - bastão: em terços, palmas para lados opostos; lança: a da frente guia, a de trás trava e empurra;
//  - pistola: braço esticado, cano alinhado ao antebraço, polegares para a frente; no tiro a ponta sobe 10-20°;
//  - rifle: coronha no "bolso" do ombro, a mão da frente sob o guarda-mão, cotovelo de apoio para baixo;
//  - escudo: alça no antebraço (fica entre o cotovelo e o punho, de frente para fora);
//  - manopla: o punho fechado inteiro dentro, até meio antebraço; disco: segura pela borda, solta de costas da mão.
import { lerp } from "./papel";
import { InfoDesenho, METRO } from "./acoesPlus";
import { boil } from "./efeitosLuta";

type G = CanvasRenderingContext2D;
type P2 = [number, number];
export type Arma = "laminaLuz" | "laminaCurva" | "bastaoPulso" | "lancaIons" | "pistolaRaio" | "rifleFeixe" | "escudoHex" | "manoplaPulso" | "discoVolta";
export const ARMAS: Arma[] = ["laminaLuz", "laminaCurva", "bastaoPulso", "lancaIons", "pistolaRaio", "rifleFeixe", "escudoHex", "manoplaPulso", "discoVolta"];

/** medidas em metros (boneco de 1,70 m) e a pegada de cada arma.
 *  eixo: "polegar" = o cabo cruza a mão e a ponta sai para o lado do polegar (espada, bastão);
 *        "antebraco" = alinhado ao antebraço (pistola, manopla); "ombro" = do ombro até a mão da frente (rifle);
 *        "travado" = preso no antebraço (escudo).
 *  maos: posição de cada mão no cabo, em metros a partir do PONTO DE PEGA da mão que guia (negativo = para o pomo). */
export const MEDIDAS: Record<Arma, { comp: number; cabo: number; eixo: "polegar" | "maos" | "antebraco" | "ombro" | "travado"; duasMaos: boolean; atras?: number; inclina?: number }> = {
  laminaLuz: { comp: 1.05, cabo: 0.28, eixo: "polegar", duasMaos: true, atras: -0.13, inclina: 12 },
  laminaCurva: { comp: 1.0, cabo: 0.26, eixo: "polegar", duasMaos: true, atras: -0.13, inclina: 12 },
  bastaoPulso: { comp: 1.65, cabo: 0.95, eixo: "maos", duasMaos: true, atras: -0.5 },
  lancaIons: { comp: 2.1, cabo: 1.2, eixo: "maos", duasMaos: true, atras: -0.5 },
  pistolaRaio: { comp: 0.26, cabo: 0.05, eixo: "antebraco", duasMaos: false },
  rifleFeixe: { comp: 0.95, cabo: 0.55, eixo: "ombro", duasMaos: true },
  escudoHex: { comp: 0.62, cabo: 0, eixo: "travado", duasMaos: false },
  manoplaPulso: { comp: 0.22, cabo: 0, eixo: "antebraco", duasMaos: false },
  discoVolta: { comp: 0.32, cabo: 0, eixo: "antebraco", duasMaos: false },
};

export type OpArma = {
  /** índice da mão que guia (0/1). Padrão: a mão da frente (info.frente) */
  mao?: 0 | 1;
  /** giro extra da arma em graus (corte, recuo do tiro) */
  giro?: number;
  /** cor da energia */
  cor?: string;
  /** pele (dedos por cima do cabo) */
  pele?: string;
  /** 0..1: lâmina/escudo ligado (acende e apaga em 2-4 q) */
  ligada?: number;
  /** quadro (para o zumbido e o boil) */
  f?: number;
  /** clarão de tiro 0..1 */
  tiro?: number;
  /** só calcula (ponta, cabo, erros), sem desenhar */
  soMedir?: boolean;
};
export type InfoArma = { ponta: P2; pega: P2; ang: number; cabo: [P2, P2]; erros: string[] };

const unit = (a: P2, b: P2): P2 => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
/** distância de um ponto ao segmento ab */
export const distSegmento = (p: P2, a: P2, b: P2) => { const [vx, vy] = [b[0] - a[0], b[1] - a[1]], L2 = vx * vx + vy * vy || 1, t = Math.max(0, Math.min(1, ((p[0] - a[0]) * vx + (p[1] - a[1]) * vy) / L2)); return Math.hypot(p[0] - (a[0] + vx * t), p[1] - (a[1] + vy * t)); };

/** bolso do ombro (onde a coronha encosta): um pouco abaixo e à frente da junta do ombro */
const bolso = (info: InfoDesenho, j: 0 | 1, k: number): P2 => [info.ombros[j][0] + info.d * 30 * k, info.ombros[j][1] + 44 * k];
/** desenha a arma presa às mãos do boneco (chame depois de desenharAcao). k = escala do boneco. */
export const desenharArma = (g: G, tipo: Arma, info: InfoDesenho, k: number, o: OpArma = {}): InfoArma => {
  const M = MEDIDAS[tipo], i = o.mao ?? info.frente, j = (1 - i) as 0 | 1, d = info.d, px = METRO * k, erros: string[] = [];
  const W = info.maos[i], Pm = info.palmas[i], C = info.cotovelos[i];
  const ante = unit(C, W);                                   // direção do antebraço (cotovelo -> punho)
  const pol: P2 = d > 0 ? [ante[1], -ante[0]] : [-ante[1], ante[0]]; // lado do polegar (de perfil)
  let ang: number, pega = Pm;
  if (M.eixo === "maos" && Math.hypot(Pm[0] - info.palmas[j][0], Pm[1] - info.palmas[j][1]) > 0.15 * px) ang = Math.atan2(Pm[1] - info.palmas[j][1], Pm[0] - info.palmas[j][0]);
  else if (M.eixo === "polegar" || M.eixo === "maos") { const inc = ((M.inclina ?? 0) * Math.PI) / 180 * d; ang = Math.atan2(pol[1], pol[0]) + inc; }
  else if (M.eixo === "antebraco") ang = Math.atan2(ante[1], ante[0]);
  else if (M.eixo === "ombro") { const S = bolso(info, j, k); ang = Math.atan2(Pm[1] - S[1], Pm[0] - S[0]); }
  else { ang = Math.atan2(ante[1], ante[0]); pega = [lerp(C[0], W[0], 0.55), lerp(C[1], W[1], 0.55)]; }
  if (M.eixo === "polegar") ang += ((info.fx.punho ?? 0) * Math.PI) / 180 * d; // pulso: no fim do corte a lâmina segue o antebraço
  ang += ((o.giro ?? 0) * Math.PI) / 180 * d;
  // rifle: a coronha vai SEMPRE até o bolso do ombro (o comprimento do cabo é a distância ombro -> mão da frente)
  const cabo = M.eixo === "ombro" ? Math.hypot(Pm[0] - bolso(info, j, k)[0], Pm[1] - bolso(info, j, k)[1]) / px : M.cabo;
  const u: P2 = [Math.cos(ang), Math.sin(ang)], at = (m: number): P2 => [pega[0] + u[0] * m * px, pega[1] + u[1] * m * px];
  const pomo = at(M.eixo === "ombro" ? -cabo : -cabo + 0.04), ponta = at(M.comp - cabo);
  // ---- revisão da pegada ----
  const tol = 30 * k;
  if (M.eixo === "maos") { const sep = Math.hypot(Pm[0] - info.palmas[j][0], Pm[1] - info.palmas[j][1]) / px; if (sep < 0.18 || sep > 0.85) erros.push(`mãos ${sep < 0.18 ? "juntas" : "afastadas"} demais no cabo (${sep.toFixed(2)} m)`); }
  if (M.duasMaos && M.eixo === "polegar") {
    const atras = at(M.atras ?? -0.12), dist = Math.hypot(info.palmas[j][0] - atras[0], info.palmas[j][1] - atras[1]), fora = distSegmento(info.palmas[j], pomo, at(0.02));
    if (fora > tol && dist > tol * 1.6) erros.push(`mão de trás fora do cabo ${Math.round(fora / k)}`);
  }
  if (M.eixo === "ombro") {
    if (cabo < 0.25 || cabo > 0.7) erros.push(`braço da frente ${cabo < 0.25 ? "encolhido" : "esticado"} demais para o rifle (${cabo.toFixed(2)} m)`);
    const gat = at(-cabo * 0.55), fora = distSegmento(info.palmas[j], at(-cabo), at(0.05));
    if (fora > 55 * k && Math.hypot(info.palmas[j][0] - gat[0], info.palmas[j][1] - gat[1]) > 70 * k) erros.push(`mão do gatilho fora ${Math.round(fora / k)}`);
  }
  if (o.soMedir) return { ponta, pega, ang, cabo: [pomo, at(0)], erros };
  // ---- desenho (quadro local: x ao longo da arma, y para o lado; 1 unidade = 1 m) ----
  const cor = o.cor ?? "#5ee6ff", lig = o.ligada ?? 1, f = o.f ?? 0, bb = boil(f, 2);
  g.save(); g.translate(pega[0], pega[1]); g.rotate(ang); g.scale(px, px);
  const lado = d > 0 ? 1 : -1; // o "topo" da arma (lado do polegar) fica em -y para quem olha à direita
  const caixa = (x0: number, x1: number, h0: number, h1: number, c: string, borda = "#1b1622") => {
    g.fillStyle = c; g.strokeStyle = borda; g.lineWidth = 0.006; g.beginPath(); g.moveTo(x0, -h0); g.lineTo(x1, -h1); g.lineTo(x1, h1); g.lineTo(x0, h0); g.closePath(); g.fill(); g.stroke();
  };
  const brilhoLinha = (x0: number, x1: number, larg: number, c: string, al = 1) => {
    g.save(); g.globalCompositeOperation = "lighter";
    for (const [e, a, cc] of [[2.6, 0.25, c], [1.4, 0.7, c], [0.55, 1, "#ffffff"]] as [number, number, string][]) { g.globalAlpha = a * al; g.strokeStyle = cc; g.lineCap = "round"; g.lineWidth = larg * e; g.beginPath(); g.moveTo(x0, 0); g.lineTo(x1, 0); g.stroke(); }
    g.restore();
  };
  const dedos = (x: number, n = 3) => { if (!o.pele) return; g.fillStyle = o.pele; g.strokeStyle = "rgba(0,0,0,0.25)"; g.lineWidth = 0.004; for (let q = 0; q < n; q++) { g.beginPath(); g.ellipse(x + (q - (n - 1) / 2) * 0.026, 0.018 * lado, 0.014, 0.03, 0, 0, Math.PI * 2); g.fill(); g.stroke(); } };
  const L0 = -cabo, L1 = M.comp - cabo;
  switch (tipo) {
    case "laminaLuz": case "laminaCurva": {
      caixa(L0, 0.02, 0.018, 0.02, "#2b2f3a"); for (let x = L0 + 0.03; x < 0; x += 0.045) caixa(x, x + 0.012, 0.021, 0.021, "#c9a227");
      caixa(0.02, 0.045, 0.06, 0.06, "#4a5160"); // guarda
      if (tipo === "laminaLuz") { if (lig > 0.01) brilhoLinha(0.05, lerp(0.05, L1, lig), 0.035 * (1 + 0.05 * Math.sin(bb * 2.3)), cor); }
      else { g.fillStyle = "#dfe6ee"; g.strokeStyle = "#1b1622"; g.lineWidth = 0.006; g.beginPath(); g.moveTo(0.045, -0.022 * lado); g.quadraticCurveTo(L1 * 0.6, -0.05 * lado, L1, -0.03 * lado); g.lineTo(L1 * 0.62, 0.02 * lado); g.lineTo(0.045, 0.018 * lado); g.closePath(); g.fill(); g.stroke(); brilhoLinha(0.06, L1 * 0.95, 0.008, cor, 0.7 * lig); }
      dedos(-0.03); dedos(-0.16);
      break;
    }
    case "bastaoPulso": case "lancaIons": {
      g.fillStyle = "#3a3f4d"; g.fillRect(L0, -0.016, M.comp, 0.032); g.strokeStyle = "#1b1622"; g.lineWidth = 0.006; g.strokeRect(L0, -0.016, M.comp, 0.032);
      for (const x of [L0, L1]) caixa(x - 0.03 * Math.sign(x || 1), x, 0.026, 0.026, "#6b7385");
      if (tipo === "bastaoPulso") { brilhoLinha(L0 + 0.02, L0 + 0.12, 0.02, cor, lig); brilhoLinha(L1 - 0.12, L1 - 0.02, 0.02, cor, lig); }
      else { g.fillStyle = "#cfd8e3"; g.strokeStyle = "#1b1622"; g.beginPath(); g.moveTo(L1, -0.035); g.lineTo(L1 + 0.22, 0); g.lineTo(L1, 0.035); g.closePath(); g.fill(); g.stroke(); brilhoLinha(L1 + 0.02, L1 + 0.2, 0.012, cor, lig); }
      dedos(0); dedos(-Math.hypot(Pm[0] - info.palmas[j][0], Pm[1] - info.palmas[j][1]) / px);
      break;
    }
    case "pistolaRaio": {
      // coronha desce para o lado do mindinho; cano reto no eixo do antebraço
      g.fillStyle = "#2b2f3a"; g.strokeStyle = "#1b1622"; g.lineWidth = 0.006;
      g.beginPath(); g.moveTo(-0.03, -0.01 * lado); g.lineTo(0.02, -0.01 * lado); g.lineTo(0.01, 0.075 * lado); g.lineTo(-0.035, 0.07 * lado); g.closePath(); g.fill(); g.stroke();
      caixa(-0.04, L1, 0.03, 0.022, "#4a5160"); brilhoLinha(0.02, L1 - 0.02, 0.01, cor, 0.9);
      if ((o.tiro ?? 0) > 0.01) { g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha = o.tiro!; const gr = g.createRadialGradient(L1 + 0.04, 0, 0, L1 + 0.04, 0, 0.14); gr.addColorStop(0, "#ffffff"); gr.addColorStop(0.35, cor); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.beginPath(); g.arc(L1 + 0.04, 0, 0.14, 0, Math.PI * 2); g.fill(); g.restore(); }
      dedos(0, 3);
      break;
    }
    case "rifleFeixe": {
      caixa(L0, L0 + 0.14, 0.05, 0.035, "#2b2f3a"); // coronha
      caixa(L0 + 0.14, 0.1, 0.04, 0.04, "#4a5160"); caixa(0.1, L1, 0.026, 0.02, "#3a3f4d");
      g.fillStyle = "#2b2f3a"; g.fillRect(-cabo * 0.62, 0, 0.04, 0.07 * lado); // empunhadura
      g.fillStyle = "#1b1622"; g.fillRect(-0.08, -0.07 * lado, 0.16, 0.025 * lado); // mira
      brilhoLinha(L0 + 0.2, L1 - 0.03, 0.012, cor, 0.9);
      if ((o.tiro ?? 0) > 0.01) { g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha = o.tiro!; const gr = g.createRadialGradient(L1 + 0.05, 0, 0, L1 + 0.05, 0, 0.2); gr.addColorStop(0, "#ffffff"); gr.addColorStop(0.35, cor); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.beginPath(); g.arc(L1 + 0.05, 0, 0.2, 0, Math.PI * 2); g.fill(); g.restore(); }
      dedos(0, 3); dedos(-cabo * 0.6, 2);
      break;
    }
    case "escudoHex": {
      // aparelho no antebraço + placa hexagonal de luz que abre em 2-4 q (escala), de frente para fora
      caixa(-0.08, 0.08, 0.03, 0.03, "#3a3f4d");
      if (lig > 0.01) {
        const R = (M.comp / 2) * Math.min(1, lig * 1.15);
        // placa comprida AO LONGO do antebraço, do lado de fora (de perfil quase de lado: fina)
        g.save(); g.translate(0.02, 0.06 * lado); g.globalAlpha = 0.35 + 0.05 * Math.sin(bb); g.fillStyle = cor; g.beginPath();
        for (let q = 0; q < 6; q++) { const a = (q / 6) * Math.PI * 2; g.lineTo(Math.cos(a) * R, Math.sin(a) * R * 0.42); } g.closePath(); g.fill();
        g.globalAlpha = 0.95; g.strokeStyle = "#e9fbff"; g.lineWidth = 0.012; g.stroke(); g.restore();
      }
      break;
    }
    case "manoplaPulso": {
      caixa(-0.16, 0.02, 0.05, 0.055, "#3a3f4d"); caixa(0.0, 0.1, 0.062, 0.058, "#4a5160");
      for (const x of [0.03, 0.065]) caixa(x, x + 0.012, 0.064, 0.064, "#22252e");
      brilhoLinha(-0.14, 0.0, 0.012, cor, 0.9 * lig); g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha = lig; g.fillStyle = cor; g.beginPath(); g.arc(-0.06, -0.045 * lado, 0.018, 0, Math.PI * 2); g.fill(); g.restore();
      break;
    }
    case "discoVolta": {
      g.save(); g.translate(0.08, 0); g.fillStyle = "#4a5160"; g.strokeStyle = "#1b1622"; g.lineWidth = 0.006; g.beginPath(); g.ellipse(0, 0, 0.16, 0.05, 0, 0, Math.PI * 2); g.fill(); g.stroke();
      g.globalCompositeOperation = "lighter"; g.strokeStyle = cor; g.lineWidth = 0.014; g.globalAlpha = lig; g.beginPath(); g.ellipse(0, 0, 0.13, 0.035, 0, 0, Math.PI * 2); g.stroke(); g.restore();
      dedos(0.0, 2);
      break;
    }
  }
  g.restore();
  return { ponta, pega, ang, cabo: [pomo, at(0)], erros };
};
/** disco em voo (depois de solto): gira chapado, com rastro */
export const discoNoAr = (g: G, x: number, y: number, k: number, f: number, cor = "#5ee6ff") => {
  const px = METRO * k;
  g.save(); g.translate(x, y); g.scale(px, px);
  g.globalCompositeOperation = "lighter"; for (let i = 1; i < 5; i++) { g.globalAlpha = 0.15 * (5 - i) / 5; g.fillStyle = cor; g.beginPath(); g.ellipse(-i * 0.09, 0, 0.16, 0.05, 0, 0, Math.PI * 2); g.fill(); }
  g.globalCompositeOperation = "source-over"; g.globalAlpha = 1; g.fillStyle = "#4a5160"; g.beginPath(); g.ellipse(0, 0, 0.16, 0.05 + 0.015 * Math.sin(f * 1.7), 0, 0, Math.PI * 2); g.fill();
  g.strokeStyle = cor; g.lineWidth = 0.014; g.beginPath(); g.ellipse(0, 0, 0.13, 0.035, 0, 0, Math.PI * 2); g.stroke(); g.restore();
};
