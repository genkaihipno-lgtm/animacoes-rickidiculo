// Folhas de teste das AÇÕES PLUS (vida real + superpoderes): uma tira de 7 quadros por ação e um vídeo com 12 células.
import React, { useEffect, useMemo, useRef } from "react";
import { continueRender, delayRender, useCurrentFrame } from "remotion";
import { PaperLook } from "../videos/microondas/paper";
import { IVOU } from "../videos/ivou5/cast";
import { DAVI_SEM_LIMITE } from "../videos/davi9/cast";
import { ACOES_PLUS, NomeAcaoPlus, Acao2, OpDesenho, desenharAcao, medirAcao, quadroAcao, tremorDaAcao, impactoDaAcao, levitacao, METRO } from "./acoesPlus";
import { caixa, caixaEmpurrada, caixaSegurada, bola, lancado, banana, pedra, sacoPancada, degrau, colchao, dentro } from "./aderecos";
import { quadroDeImpacto } from "./efeitos2d";
import { Pose } from "./movimento";
import { NomeExpressao } from "./rosto";

type G = CanvasRenderingContext2D;
const useCanvas = (w: number, h: number, draw: (g: G) => void, deps: unknown[] = []) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const handle = useMemo(() => delayRender("plus"), deps); // eslint-disable-line
  useEffect(() => { const g = ref.current!.getContext("2d")!; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h); draw(g); continueRender(handle); }, [handle]); // eslint-disable-line
  return <canvas ref={ref} width={w} height={h} />;
};
const texto = (g: G, s: string, x: number, y: number, t: number, c = "#2a2433", a: CanvasTextAlign = "center") => { g.fillStyle = c; g.font = `700 ${t}px "Trebuchet MS", sans-serif`; g.textAlign = a; g.fillText(s, x, y); };

/** rosto de cada ação (o corpo já fala, o rosto confirma) */
const ROSTO: Partial<Record<NomeAcaoPlus, NomeExpressao>> = {
  pulo: "empolgado", pulao: "surpresaFeliz", queda: "surpresaAssustada", arrancada: "determinado", derrapar: "surpresa", subir: "esforco", empurrar: "esforco", carregar: "esforco",
  arremessar: "determinado", chutar: "raiva", tropecar: "surpresaAssustada", levantarDoChao: "tonto", escorregar: "panico", dancar: "rindo", nadar: "determinado", cochilar: "sono",
  dormir: "sono", espreguicar: "bocejo", comer: "feliz", abracar: "feliz", decolar: "determinado", voar: "determinado", pairar: "serio", pousoHeroi: "serio",
  superVelocidade: "convencido", telecinese: "esforco", soco: "furioso", superForca: "convencido", teleporte: "sorrateiro", ficarInvisivel: "sorrateiro", aparecer: "convencido",
  raio: "gritando", crescer: "orgulhoso", encolher: "medo", congelarTempo: "convencido",
};
const COR: Partial<Record<NomeAcaoPlus, string>> = { telecinese: "#b06bff", raio: "#3cc8ff", superVelocidade: "#ffcc33", arrancada: "#ffcc33", decolar: "#ff6a3c", pousoHeroi: "#ff6a3c", pairar: "#7fe0ff", teleporte: "#bfe9ff", congelarTempo: "#9fd8ff" };
const BASE = (n: NomeAcaoPlus): Pose => ({ face: ROSTO[n] ?? "neutro", ...(n === "comer" ? { propR: "pao" } : {}) } as Pose);

/** desenha uma ação numa célula, com os objetos de cena PRESOS ao corpo (aderecos.ts). Devolve os erros de contato
 *  achados pela revisão automática (texto vazio = ok). */
const celula = (g: G, look: PaperLook, n: NomeAcaoPlus, a: Acao2, f: number, x: number, chao: number, k: number, cx0: number, cw: number): string => {
  const cor = COR[n], erros: string[] = [];
  const o: OpDesenho = { acao: a, f, x, chao, k, base: BASE(n), cor, alcanceRaio: cw, seed: n.length };
  const medir = (fq: number) => medirAcao(g, look, o, fq);
  const ev = (t: string) => (a.eventos ?? []).find((e) => e.tipo === t)?.f ?? 0;
  const q0 = quadroAcao(a, f).q, d = 1 as const;
  const px = (v: number) => Math.round(v / k); // erro em px do boneco
  // ---- atrás do boneco ----
  if (n === "congelarTempo") { const c = quadroAcao(a, f).fx.cinza ?? 0; if (c > 0) { g.save(); g.globalCompositeOperation = "saturation"; g.globalAlpha = c; g.fillStyle = "#808080"; g.fillRect(cx0, chao - 2000 * k, cw, 2100 * k); g.restore(); } }
  if (n === "subir") {
    const ini = medir(0), fim = medir(a.dur), r = degrau(g, ini, fim, chao, k, 0.45 * METRO * k);
    const sola = Math.max(fim.tornozelos[0][1], fim.tornozelos[1][1]) + 22 * k; // tornozelo -> sola
    if (Math.abs(sola - r.y) > 14 * k) erros.push(`pé fora do degrau ${px(sola - r.y)}`);
    if (ini.pontasPe.some((p) => dentro(p, r))) erros.push("pé dentro do degrau");
  }
  if (n === "dormir") colchao(g, medir(f), chao, k);
  if (n === "telecinese") { // caixa a um palmo da mão estendida, levitando
    const m = medir(30), mao = m.dedos[m.frente], L = levitacao(q0, { altura: 260 }), base = mao[0] + d * 130 * k;
    g.fillStyle = `rgba(30,22,15,${0.2 * L.sombra})`; g.beginPath(); g.ellipse(base, chao, 70 * k, 10 * k, 0, 0, Math.PI * 2); g.fill();
    g.save(); g.shadowColor = "#b06bff"; g.shadowBlur = 40 * k * (1.3 - L.sombra); caixa(g, base + L.dx * k, chao - 70 * k + L.dy * k, 140 * k, 140 * k, k, { rot: L.rot }); g.restore();
  }
  let saco = -1;
  if (n === "soco") { const m = medir(ev("impacto")), ponta = m.dedos[m.frente]; saco = ponta[0]; const pausa = (a.eventos ?? []).find((e) => e.tipo === "hitstop")?.dur ?? 0; const s = sacoPancada(g, saco, chao - 1500 * k, chao, k, f - ev("impacto") - pausa, d); if (ponta[1] < s.y0 || ponta[1] > s.y0 + s.h) erros.push("punho fora do saco"); }
  if (n === "tropecar") { const m = medir(4), tras = m.pontasPe[1 - m.frentePe]; pedra(g, tras[0] + d * 40 * k, chao, k); }
  // ---- o boneco ----
  const info = desenharAcao(g, look, o);
  if (n === "carregar" || n === "superForca") { // caixa NA FRENTE do corpo; as mãos aparecem nas bordas (ou por baixo)
    const pega = ev("pega"), sup = n === "superForca", cor = sup ? "#d33b3b" : undefined, modo = "lados" as const;
    const mp = medir(pega), alt = sup ? 230 : 170;
    // no chão: a caixa espera onde a caixa vai estar no quadro "pega" (sem pulo quando a mão chega)
    const noPega = chao;
    const larg = (Math.abs(mp.palmas[0][0] - mp.palmas[1][0]) - 36 * k) / k; // caixa rígida: largura do quadro em que pegou
    const r = f < pega ? caixaSegurada(g, mp, k, { modo, noChao: noPega, cor, alt, larg }) : caixaSegurada(g, info, k, { modo, cor, alt, larg });
    if (f < pega && noPega < chao - 4 * k) erros.push(`caixa flutuando ${px(chao - noPega)}`);
    if (f >= pega && !info.palmas.every((p) => Math.abs(p[1] - (r.y + r.h / 2)) < r.h / 2 + 6 * k && Math.min(Math.abs(p[0] - r.x), Math.abs(p[0] - r.x - r.w)) < 30 * k)) erros.push("mão fora da borda");
  }
  // ---- na frente do boneco ----
  if (n === "empurrar") { const r = caixaEmpurrada(g, info, chao, k); if (dentro(info.centro, r) || dentro(info.cabeca, r)) erros.push("corpo dentro da caixa"); const ponta = Math.max(info.dedos[0][0], info.dedos[1][0]); if (Math.abs(ponta - r.x) > 3 * k) erros.push(`mão longe ${px(r.x - ponta)}`); }
  if (n === "arremessar") {
    const sol = ev("solta"), r = 34 * k;
    if (f < sol) { const p = info.palmas[info.frente]; bola(g, p[0], p[1], r, k); }
    else { const m = medir(sol), p0 = m.palmas[m.frente], p = lancado(p0, [d * 110 * k, -55 * k], f - sol, 6.2 * k, chao, r); bola(g, p[0], p[1], r, k, (f - sol) * 0.4); }
  }
  if (n === "chutar") {
    const imp = ev("impacto"), m = medir(imp), bico = m.pontasPe[m.frentePe], r = 62 * k, base: [number, number] = [bico[0] + d * r * 0.8, chao - r];
    const p = f < imp ? base : lancado(base, [d * 150 * k, -80 * k], f - imp, 6.2 * k, chao, r);
    bola(g, p[0], p[1], r, k, f < imp ? 0 : (f - imp) * 0.5);
    if (Math.abs(bico[1] - (chao - r)) > r * 1.6) erros.push(`chute alto/baixo ${px(bico[1] - (chao - r))}`);
  }
  if (n === "escorregar") { // a casca está sob o pé da frente; no escorregão voa para trás girando e sai de cena
    const m = medir(0), pe = m.tornozelos[m.frentePe], t = f - 3;
    banana(g, t < 0 ? pe[0] + d * 10 * k : pe[0] + d * 10 * k - d * t * 34 * k, chao, k, t < 0 ? 0 : t * 30, t < 0 ? 0 : Math.max(0, 160 * k * Math.sin(Math.min(1, t / 16) * Math.PI)));
  }
  if (n === "nadar") { g.fillStyle = "rgba(60,150,220,0.55)"; g.fillRect(cx0, chao - 430 * k, cw, 430 * k); }
  if (n === "soco" && f >= ev("impacto") && f < ev("impacto") + 2) { const ponta = info.dedos[info.frente]; if (Math.abs(ponta[0] - saco) > 16 * k) erros.push(`soco longe ${px(saco - ponta[0])}`); }
  return erros.join("; ");
};
/** faixa de deslocamento x da ação (para centralizar na célula) */
const faixaX = (a: Acao2) => { let mn = 0, mx = 0; for (let f = 0; f <= a.dur; f += 2) { const x = quadroAcao(a, f).corpo.x; mn = Math.min(mn, x); mx = Math.max(mx, x); } return [mn, mx]; };

// ---- tira de quadros ---------------------------------------------------------------------------------------------------
const NOMES = Object.keys(ACOES_PLUS) as NomeAcaoPlus[];
const TIRA_N = 7, TW = 190, TH = 300, TK = 0.19, NOME_W = 210, METADE = Math.ceil(NOMES.length / 2);
export const PLUS_W = 2 * (NOME_W + TIRA_N * TW) + 40, PLUS_H = 170 + METADE * TH;
const ERROS: string[] = [];
export const FolhaAcoesPlus: React.FC = () => useCanvas(PLUS_W, PLUS_H, (g) => {
  ERROS.length = 0;
  g.fillStyle = "#f3ead8"; g.fillRect(0, 0, PLUS_W, PLUS_H);
  texto(g, "Ações plus: vida real e superpoderes (7 quadros de cada)", PLUS_W / 2, 100, 56);
  NOMES.forEach((n, i) => {
    const col = Math.floor(i / METADE), row = i % METADE, x0 = col * (NOME_W + TIRA_N * TW + 40), y0 = 170 + row * TH;
    const a = ACOES_PLUS[n](), look = i % 2 ? DAVI_SEM_LIMITE : IVOU;
    g.fillStyle = row % 2 ? "#efe3cc" : "#f6eedf"; g.fillRect(x0, y0, NOME_W + TIRA_N * TW, TH);
    texto(g, n, x0 + 12, y0 + TH / 2, 26, "#2a2433", "left"); texto(g, `${a.dur} q${a.loop ? " (loop)" : ""}`, x0 + 12, y0 + TH / 2 + 34, 20, "#7a6a5a", "left");
    for (let j = 0; j < TIRA_N; j++) {
      const f = Math.round((j * (a.dur - 1)) / (TIRA_N - 1)), cx = x0 + NOME_W + j * TW, chao = y0 + TH - 26;
      const dx = quadroAcao(a, f).corpo.x; // tira: cancela o deslocamento para caber
      g.save(); g.beginPath(); g.rect(cx, y0, TW, TH); g.clip();
      g.strokeStyle = "rgba(80,60,40,0.25)"; g.beginPath(); g.moveTo(cx, chao); g.lineTo(cx + TW, chao); g.stroke();
      const erro = celula(g, look, n, a, f, cx + TW / 2 - dx * TK - (n === "telecinese" ? 30 : n === "soco" ? 25 : n === "empurrar" ? 60 : 0), chao, TK, cx, TW);
      g.restore(); texto(g, `q${f}`, cx + TW - 8, y0 + 24, 18, "#9a8a7a", "right");
      if (erro) { texto(g, erro, cx + TW / 2, y0 + TH - 4, 15, "#d0201a"); ERROS.push(`${n} q${f}: ${erro}`); }
    }
  });
  g.globalAlpha = 0.35; texto(g, "@Rickidiculo", PLUS_W - 160, 60, 28); g.globalAlpha = 1;
  texto(g, ERROS.length ? `revisão: ${ERROS.length} erro(s) de contato` : "revisão de contato: tudo ok", 40, 150, 30, ERROS.length ? "#d0201a" : "#2a8a3a", "left");
  console.log("REVISAO_CONTATO", JSON.stringify(ERROS));
}, []);

// ---- vídeo: 12 células ------------------------------------------------------------------------------------------------
export const PLUSV_W = 1080, PLUSV_H = 1920, PLUSV_FRAMES = 30 * 30;
const ORDEM: NomeAcaoPlus[] = ["pulo", "arrancada", "superVelocidade", "tropecar", "decolar", "voar", "telecinese", "raio", "soco", "teleporte", "crescer", "dancar",
  "pulao", "derrapar", "escorregar", "levantarDoChao", "pousoHeroi", "pairar", "superForca", "carregar", "chutar", "ficarInvisivel", "encolher", "nadar",
  "queda", "subir", "empurrar", "abaixar", "espreguicar", "cochilar", "comer", "abracar", "arremessar", "aparecer", "congelarTempo", "brigaComica", "dormir"];
const CELS = 12, CW = 360, CH = 410, CY0 = 200, VK = 0.22;
const listas = Array.from({ length: CELS }, (_, c) => ORDEM.filter((_, i) => i % CELS === c));
export const DemoAcoesPlus: React.FC = () => {
  const f = useCurrentFrame();
  return useCanvas(PLUSV_W, PLUSV_H, (g) => {
    g.fillStyle = "#f3ead8"; g.fillRect(0, 0, PLUSV_W, PLUSV_H);
    texto(g, "Ações novas (teste)", PLUSV_W / 2, 140, 58);
    listas.forEach((lista, c) => {
      const cx0 = (c % 3) * CW, cy0 = CY0 + Math.floor(c / 3) * CH, chao = cy0 + CH - 50;
      // qual ação toca agora nesta célula
      const acs = lista.map((n) => { const a = ACOES_PLUS[n](); return { n, a, d: Math.max(a.dur, a.loop ? 120 : 40) + 14 }; });
      const tot = acs.reduce((s, x) => s + x.d, 0); let t = (f + c * 17) % tot, i = 0;
      while (t >= acs[i].d) { t -= acs[i].d; i++; }
      const { n, a } = acs[i], fa = Math.max(0, t - 6);
      const [mn, mx] = faixaX(a), x = cx0 + CW / 2 - ((mn + mx) / 2) * VK;
      const [tx, ty, tr] = tremorDaAcao(a, fa);
      g.save(); g.beginPath(); g.rect(cx0 + 4, cy0 + 4, CW - 8, CH - 8); g.clip();
      g.fillStyle = c % 2 ? "#efe3cc" : "#f6eedf"; g.fillRect(cx0, cy0, CW, CH);
      g.translate(cx0 + CW / 2 + tx * 0.6, chao + ty * 0.6); g.rotate((tr * Math.PI) / 180); g.translate(-(cx0 + CW / 2), -chao);
      g.fillStyle = "#d8c7a6"; g.fillRect(cx0 - 20, chao, CW + 40, 60);
      celula(g, c % 2 ? DAVI_SEM_LIMITE : IVOU, n, a, fa, x, chao, VK, cx0, CW);
      g.setTransform(1, 0, 0, 1, 0, 0);
      quadroDeImpacto(g, PLUSV_W, PLUSV_H, 0); // (o impacto vai só na célula, abaixo)
      if (impactoDaAcao(a, fa)) { g.save(); g.beginPath(); g.rect(cx0 + 4, cy0 + 4, CW - 8, CH - 8); g.clip(); quadroDeImpacto(g, PLUSV_W, PLUSV_H, 1); g.restore(); }
      g.restore();
      texto(g, n, cx0 + CW / 2, cy0 + 40, 30);
    });
    g.globalAlpha = 0.35; texto(g, "@Rickidiculo", PLUSV_W - 140, 200, 26); g.globalAlpha = 1;
  }, [f]);
};
