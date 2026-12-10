// Folha de teste das LUTAS (luta.ts + armas.ts + efeitosLuta.ts): uma tira de 7 quadros por ação, com as armas presas
// nas mãos, os efeitos de poder e a REVISÃO automática (pegada da arma, altura do golpe, mão abaixo do chão, pés no ar).
// No console: REVISAO_LUTA [...] (vazio = tudo certo) e ALCANCE {...} (distância do pé até o ponto do golpe, em m).
import React, { useEffect, useMemo, useRef } from "react";
import { continueRender, delayRender } from "remotion";
import { PaperLook } from "../videos/microondas/paper";
import { IVOU } from "../videos/ivou5/cast";
import { DAVI_SEM_LIMITE } from "../videos/davi9/cast";
import { Acao2, OpDesenho, desenharAcao, medirAcao, quadroAcao, METRO, InfoDesenho } from "./acoesPlus";
import * as L from "./luta";
import { Arma, desenharArma, discoNoAr } from "./armas";
import { cargaParticulas, auraChama, feixe, orbeEnergia, bolhaCavitacao, estrelaAcerto, rastroCorte, smearArco, coneVapor, cratera } from "./efeitosLuta";
import { Pose } from "./movimento";
import { NomeExpressao } from "./rosto";

type G = CanvasRenderingContext2D;
const useCanvas = (w: number, h: number, draw: (g: G) => void) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const handle = useMemo(() => delayRender("luta"), []);
  useEffect(() => { const g = ref.current!.getContext("2d")!; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h); draw(g); continueRender(handle); }, [handle]); // eslint-disable-line
  return <canvas ref={ref} width={w} height={h} />;
};
const texto = (g: G, s: string, x: number, y: number, t: number, c = "#2a2433", a: CanvasTextAlign = "center") => { g.fillStyle = c; g.font = `700 ${t}px "Trebuchet MS", sans-serif`; g.textAlign = a; g.fillText(s, x, y); };

/** cada linha da folha: a ação, a arma (com a mão que guia: 0 = braço de perto), o rosto e a cor do poder */
type Linha = { nome: string; a: () => Acao2; arma?: Arma; mao?: 0 | 1; rosto?: NomeExpressao; cor?: string; noAr?: boolean; golpe?: boolean; alvoNoAr?: boolean };
export const LINHAS_LUTA: Linha[] = [
  { nome: "guarda", a: L.guarda, rosto: "determinado" },
  { nome: "jab", a: L.jab, rosto: "determinado", golpe: true },
  { nome: "direto", a: L.direto, rosto: "raiva", golpe: true },
  { nome: "uppercut", a: L.uppercut, rosto: "furioso", golpe: true },
  { nome: "chuteGiratorio", a: L.chuteGiratorio, rosto: "raiva", golpe: true },
  { nome: "voadora", a: L.voadora, rosto: "gritando", golpe: true, noAr: true },
  { nome: "investida", a: L.investida, rosto: "furioso", golpe: true },
  { nome: "combo (jab+direto+uppercut)", a: () => L.emSequencia("combo", [L.jab(), L.direto(), L.uppercut()]), rosto: "furioso", golpe: true },
  { nome: "bloqueio", a: () => L.bloqueio(), rosto: "esforco" },
  { nome: "esquivaTras", a: () => L.esquivaTras(), rosto: "surpresa" },
  { nome: "esquivaBaixo", a: () => L.esquivaBaixo(), rosto: "serio" },
  { nome: "reacaoLeve", a: L.reacaoLeve, rosto: "surpresaAssustada" },
  { nome: "reacaoMedia", a: L.reacaoMedia, rosto: "tonto" },
  { nome: "lancado", a: () => L.lancado(), rosto: "tonto" },
  { nome: "corteDuasMaos (lâmina de luz)", a: L.corteDuasMaos, arma: "laminaLuz", rosto: "furioso", cor: "#ff5ad1", golpe: true },
  { nome: "corte (lâmina curva)", a: L.corteDuasMaos, arma: "laminaCurva", rosto: "serio", cor: "#7fd8ff", golpe: true },
  { nome: "estocada (lança de íons)", a: L.estocada, arma: "lancaIons", rosto: "determinado", golpe: true },
  { nome: "guarda (bastão de pulso)", a: () => ({ ...L.guarda(), nome: "guardaBastao", chaves: [{ f: 0, pose: L.GUARDA_HASTE }, { f: 24, pose: L.GUARDA_HASTE }] }), arma: "bastaoPulso", rosto: "serio" },
  { nome: "tiroPistola (pistola de raio)", a: () => L.tiroPistola(), arma: "pistolaRaio", mao: 0, rosto: "serio" },
  { nome: "tiroRifle (rifle de feixe)", a: L.tiroRifle, arma: "rifleFeixe", mao: 0, rosto: "serio" },
  { nome: "bloqueioEscudo (escudo hex)", a: () => L.bloqueioEscudo(), arma: "escudoHex", mao: 0, rosto: "esforco" },
  { nome: "lancarDisco (disco de volta)", a: L.lancarDisco, arma: "discoVolta", mao: 0, rosto: "determinado" },
  { nome: "direto (manopla de pulso)", a: L.direto, arma: "manoplaPulso", mao: 1, rosto: "furioso", golpe: true },
  { nome: "guardaAerea", a: () => L.guardaAerea(), rosto: "serio", cor: "#7fe0ff", noAr: true },
  { nome: "investidaAerea", a: () => L.investidaAerea(), rosto: "determinado", noAr: true },
  { nome: "socoAereo", a: () => L.socoAereo(), rosto: "furioso", golpe: true, noAr: true, alvoNoAr: true },
  { nome: "mergulho", a: () => L.mergulho(), rosto: "gritando", cor: "#ff6a3c" },
  { nome: "carregarPoder", a: () => L.carregarPoder(), rosto: "esforco", cor: "#ffcf3a" },
  { nome: "disparoFeixe", a: () => L.disparoFeixe(), rosto: "gritando", cor: "#5ee6ff" },
  { nome: "lancarOrbe", a: L.lancarOrbe, rosto: "determinado", cor: "#b06bff" },
  { nome: "powerUp", a: L.powerUp, rosto: "gritando", cor: "#ffcf3a" },
  { nome: "estaloEstelar (habilidade nova)", a: L.estaloEstelar, rosto: "convencido", cor: "#9ff3ff" },
];
const SEM_AURA = new Set(["carregarPoder", "powerUp", "guardaAerea", "disparoFeixe"]);

/** efeitos e armas de cada linha + a revisão. `alcanceFx` = até onde o feixe/bolha vai (px). */
export const celulaLuta = (g: G, look: PaperLook, ln: Linha, a: Acao2, f: number, x: number, chao: number, k: number, alcanceFx: number, d: 1 | -1 = 1): { erros: string[]; info: InfoDesenho } => {
  const erros: string[] = [], cor = ln.cor ?? "#5ee6ff", n = a.nome;
  const o: OpDesenho = { acao: a, f, x, chao, k, d, base: { face: ln.rosto ?? "neutro" } as Pose, cor, seed: n.length, semAura: SEM_AURA.has(n), semRaio: n === "disparoFeixe", alcanceRaio: 1 };
  const s = quadroAcao(a, f, d), fx = s.fx, q = s.q, contato = L.quadroContato(a), pausa = L.pausaGolpe(a);
  // atrás do corpo: aura de chama
  const auraK = SEM_AURA.has(n) ? fx.aura ?? 0 : 0;
  if (auraK > 0.01) { const m = medirAcao(g, look, o, f); auraChama(g, m.centro[0], m.pes[1], 330 * k, 980 * k, cor, auraK, f, 6); }
  const info = desenharAcao(g, look, o);
  // armas
  if (ln.arma) {
    const tiros = n === "tiroPistola" ? L.quadrosTiro(a) : n === "tiroRifle" ? [20] : [];
    const tiro = tiros.some((t) => q >= t && q < t + 2) ? 1 : 0, giro = tiros.some((t) => q >= t && q < t + 3) ? -12 : 0;
    const solto = n === "lancarDisco" && q >= 10;
    if (solto) { const m = medirAcao(g, look, o, 10), p = m.palmas[0]; discoNoAr(g, p[0] + d * (q - 10) * 70 * k, p[1] - (q - 10) * 2 * k, k, f, cor); }
    if (!solto) { const r = desenharArma(g, ln.arma, info, k, { mao: ln.mao, pele: look.skin, cor, f, tiro, giro, ligada: n === "bloqueioEscudo" ? Math.min(1, q / 4) : 1 }); erros.push(...r.erros); }
    // rastro do corte: do ângulo da ponta no alto até o contato, em volta do ombro
    if ((n === "corteDuasMaos" || n === "estocada") && q >= contato - 2 && q <= contato + 6) {
      const A = desenharArma(g, ln.arma, medirAcao(g, look, o, contato - 2), k, { mao: ln.mao, soMedir: true }), B = desenharArma(g, ln.arma, medirAcao(g, look, o, contato), k, { mao: ln.mao, soMedir: true });
      const c = info.ombros[info.frente], ang = (p: [number, number]) => Math.atan2(p[1] - c[1], p[0] - c[0]);
      if (n === "corteDuasMaos") rastroCorte(g, c, Math.hypot(B.ponta[0] - c[0], B.ponta[1] - c[1]) * 0.92, ang(A.ponta), ang(B.ponta), q - (contato - 2), { cor, vida: 7, larg: 70 * k });
    }
  }
  // efeitos de poder
  const meioPalmas: [number, number] = [(info.palmas[0][0] + info.palmas[1][0]) / 2, (info.palmas[0][1] + info.palmas[1][1]) / 2];
  if (n === "carregarPoder") cargaParticulas(g, meioPalmas[0], meioPalmas[1], 520 * k, fx.aura ?? 0, f, { cor });
  if (n === "disparoFeixe" && (fx.raio ?? 0) > 0.01) { const p = info.palmas[0]; feixe(g, p, [p[0] + d * alcanceFx, p[1]], 120 * k, cor, fx.raio!, f); }
  if (n === "lancarOrbe") { const sol = 11; if (q < sol && q > 3) orbeEnergia(g, info.palmas[1][0], info.palmas[1][1] - 20 * k, 40 * k * Math.min(1, (q - 3) / 5), cor, f); if (q >= sol) { const m = medirAcao(g, look, o, sol); orbeEnergia(g, m.palmas[1][0] + d * (q - sol) * 60 * k, m.palmas[1][1], 40 * k, cor, f); } }
  if (n === "estaloEstelar") { const sol = 15, m = medirAcao(g, look, o, sol), p = m.dedos[m.frente]; bolhaCavitacao(g, p[0] + d * alcanceFx * 0.7, p[1], q - sol, 110 * k, { cresce: L.ESTALO.cresce, cor }); }
  if (n === "investidaAerea" && q >= 6 && q <= 16) coneVapor(g, info.centro[0] + d * 120 * k, info.centro[1], q - 6, 260 * k);
  if (n === "mergulho" && q >= 13) cratera(g, info.pes[0] + d * 140 * k, chao, 300 * k, Math.min(1, (q - 13) / 3));
  if (n === "chuteGiratorio" && q >= contato - 1 && q <= contato) smearArco(g, info.centro, 470 * k, d > 0 ? 1.1 : Math.PI - 1.1, d > 0 ? -0.15 : Math.PI + 0.15, 90 * k, 1);
  // ponto do golpe e revisão
  if (ln.golpe && contato) {
    const m = medirAcao(g, look, o, contato), pe = (a.eventos ?? []).find((e) => e.tipo === "impacto")?.onde === "pe";
    const pt = pe ? m.pontasPe[m.frentePe] : ln.arma === "laminaLuz" || ln.arma === "laminaCurva" || ln.arma === "lancaIons" ? pontoLamina(desenharArma(g, ln.arma, m, k, { mao: ln.mao, soMedir: true }), ln.arma === "lancaIons" ? 1 : 0.65) : m.dedos[m.frente];
    const idade = f - contato; if (idade >= 0 && idade < pausa + 8) estrelaAcerto(g, pt[0], pt[1], idade, 70 * k, { seed: n.length });
    const alt = ((ln.alvoNoAr ? m.pes[1] : chao) - pt[1]) / (975 * k); // altura do golpe em corpos (alvo no ar: a partir dos pés de quem bate)
    if (alt < 0.3 || alt > 1.12) erros.push(`golpe fora do corpo do outro (${alt.toFixed(2)} da altura)`);
    ALCANCE[ln.nome] = +(((pt[0] - (x + quadroAcao(a, contato, d).corpo.x * k)) * d) / (METRO * k)).toFixed(2);
  }
  for (const i of [0, 1] as const) if (info.maos[i][1] > chao + 8 * k && n !== "mergulho") erros.push("mão abaixo do chão");
  if (ln.noAr && q > 8 && q < a.dur - 6 && n !== "voadora") { const pe = Math.max(info.tornozelos[0][1], info.tornozelos[1][1]); if (pe > chao - 20 * k) erros.push("pé no chão durante o voo"); }
  return { erros, info };
};
export const ALCANCE: Record<string, number> = {};
/** ponto da lâmina que acerta: `u` = fração do caminho da mão até a ponta */
export const pontoLamina = (r: { pega: [number, number]; ponta: [number, number] }, u: number): [number, number] => [r.pega[0] + (r.ponta[0] - r.pega[0]) * u, r.pega[1] + (r.ponta[1] - r.pega[1]) * u];

// ---- tira de quadros -----------------------------------------------------------------------------------------------------
const TIRA_N = 7, TW = 200, TH = 320, TK = 0.19, NOME_W = 250, METADE = Math.ceil(LINHAS_LUTA.length / 2);
export const LUTA_W = 2 * (NOME_W + TIRA_N * TW) + 40, LUTA_H = 170 + METADE * TH;
export const FolhaLuta: React.FC = () => useCanvas(LUTA_W, LUTA_H, (g) => {
  const ERROS: string[] = [];
  g.fillStyle = "#f3ead8"; g.fillRect(0, 0, LUTA_W, LUTA_H);
  texto(g, "Lutas, armas e poderes (7 quadros de cada)", LUTA_W / 2, 100, 56);
  LINHAS_LUTA.forEach((ln, i) => {
    const col = Math.floor(i / METADE), row = i % METADE, x0 = col * (NOME_W + TIRA_N * TW + 40), y0 = 170 + row * TH;
    const a = ln.a(), look = i % 2 ? DAVI_SEM_LIMITE : IVOU;
    g.fillStyle = row % 2 ? "#efe3cc" : "#f6eedf"; g.fillRect(x0, y0, NOME_W + TIRA_N * TW, TH);
    const [l1, l2] = ln.nome.includes(" (") ? [ln.nome.split(" (")[0], "(" + ln.nome.split(" (")[1]] : [ln.nome, ""];
    texto(g, l1, x0 + 12, y0 + TH / 2 - 10, 24, "#2a2433", "left"); if (l2) texto(g, l2, x0 + 12, y0 + TH / 2 + 18, 17, "#5a4a3a", "left");
    texto(g, `${a.dur} q${a.loop ? " (loop)" : ""}`, x0 + 12, y0 + TH / 2 + 44, 19, "#7a6a5a", "left");
    // quadros: espalhados, mas sempre incluindo o contato
    const c = L.quadroContato(a), pausa = L.pausaGolpe(a), tot = a.dur + pausa;
    const fs = Array.from({ length: TIRA_N }, (_, j) => Math.round((j * (tot - 1)) / (TIRA_N - 1)));
    if (c) { const alvo = c; let melhor = 0; fs.forEach((v, j) => { if (Math.abs(v - alvo) < Math.abs(fs[melhor] - alvo)) melhor = j; }); fs[melhor] = alvo; fs.sort((p, q) => p - q); }
    fs.forEach((f, j) => {
      const cx = x0 + NOME_W + j * TW, chao = y0 + TH - 30, dx = quadroAcao(a, f).corpo.x;
      g.save(); g.beginPath(); g.rect(cx, y0, TW, TH); g.clip();
      g.strokeStyle = "rgba(80,60,40,0.25)"; g.beginPath(); g.moveTo(cx, chao); g.lineTo(cx + TW, chao); g.stroke();
      const r = celulaLuta(g, look, ln, a, f, cx + TW / 2 - 30 - dx * TK, chao, TK, TW * 0.9);
      g.restore(); texto(g, `q${f}${c && f === c ? " ✦" : ""}`, cx + TW - 8, y0 + 24, 18, c && f === c ? "#c0392b" : "#9a8a7a", "right");
      if (r.erros.length) { texto(g, r.erros[0], cx + TW / 2, y0 + TH - 6, 14, "#d0201a"); ERROS.push(`${ln.nome} q${f}: ${r.erros.join("; ")}`); }
    });
  });
  g.globalAlpha = 0.35; texto(g, "@Rickidiculo", LUTA_W - 160, 60, 28); g.globalAlpha = 1;
  texto(g, ERROS.length ? `revisão: ${ERROS.length} erro(s)` : "revisão: pegadas, golpes e voo ok", 40, 150, 30, ERROS.length ? "#d0201a" : "#2a8a3a", "left");
  console.log("REVISAO_LUTA", JSON.stringify(ERROS));
  console.log("ALCANCE", JSON.stringify(ALCANCE));
});
