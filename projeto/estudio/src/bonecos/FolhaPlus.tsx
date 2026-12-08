// Folhas de teste das AÇÕES PLUS (vida real + superpoderes): uma tira de 7 quadros por ação e um vídeo com 12 células.
import React, { useEffect, useMemo, useRef } from "react";
import { continueRender, delayRender, useCurrentFrame } from "remotion";
import { PaperLook } from "../videos/microondas/paper";
import { IVOU } from "../videos/ivou5/cast";
import { DAVI_SEM_LIMITE } from "../videos/davi9/cast";
import { ACOES_PLUS, NomeAcaoPlus, Acao2, desenharAcao, quadroAcao, tremorDaAcao, impactoDaAcao, levitacao, METRO } from "./acoesPlus";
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

/** desenha uma ação numa célula (com objetos de cena: caixa, degrau, água) */
const celula = (g: G, look: PaperLook, n: NomeAcaoPlus, a: Acao2, f: number, x: number, chao: number, k: number, cx0: number, cw: number) => {
  const cor = COR[n];
  const q0 = quadroAcao(a, f).q;
  if (n === "subir") { g.fillStyle = "#a0703f"; g.fillRect(x + 0.12 * METRO * k, chao - 0.45 * METRO * k, 0.7 * METRO * k, 0.45 * METRO * k); }
  if (n === "congelarTempo") { const c = quadroAcao(a, f).fx.cinza ?? 0; if (c > 0) { g.save(); g.globalCompositeOperation = "saturation"; g.globalAlpha = c; g.fillStyle = "#808080"; g.fillRect(cx0, chao - 700, cw, 760); g.restore(); } }
  if (n === "telecinese") { // caixa levitando ao lado
    const L = levitacao(q0, { altura: 260 }), bx = x + 330 * k + L.dx * k, by = chao + L.dy * k;
    g.fillStyle = `rgba(30,22,15,${0.2 * L.sombra})`; g.beginPath(); g.ellipse(x + 330 * k, chao, 60 * k, 9 * k, 0, 0, Math.PI * 2); g.fill();
    g.save(); g.translate(bx, by - 60 * k); g.rotate((L.rot * Math.PI) / 180); g.shadowColor = "#b06bff"; g.shadowBlur = 30 * (1 - L.sombra + 0.3); g.fillStyle = "#c98a4a"; g.fillRect(-60 * k, -60 * k, 120 * k, 120 * k); g.strokeStyle = "#8a5a2b"; g.lineWidth = 6 * k; g.strokeRect(-60 * k, -60 * k, 120 * k, 120 * k); g.restore();
  }
  const info = desenharAcao(g, look, { acao: a, f, x, chao, k, base: BASE(n), cor, alcanceRaio: cw, seed: n.length });
  if (n === "carregar" || n === "superForca") {
    const pegou = (a.eventos ?? []).find((e) => e.tipo === "pega")!.f, m: [number, number] = [(info.maos[0][0] + info.maos[1][0]) / 2, (info.maos[0][1] + info.maos[1][1]) / 2];
    const [bx, by] = f >= pegou ? [m[0], m[1] + (n === "superForca" ? -70 * k : 40 * k)] : [x, chao - 80 * k];
    g.fillStyle = n === "superForca" ? "#d33b3b" : "#c98a4a"; g.fillRect(bx - 110 * k, by - 80 * k, 220 * k, 160 * k); g.strokeStyle = "#5a3520"; g.lineWidth = 6 * k; g.strokeRect(bx - 110 * k, by - 80 * k, 220 * k, 160 * k);
  }
  if (n === "empurrar") { const mx = Math.max(info.maos[0][0], info.maos[1][0]); g.fillStyle = "#c98a4a"; g.fillRect(mx, chao - 300 * k, 300 * k, 300 * k); g.strokeStyle = "#8a5a2b"; g.lineWidth = 6 * k; g.strokeRect(mx, chao - 300 * k, 300 * k, 300 * k); }
  if (n === "nadar") { g.fillStyle = "rgba(60,150,220,0.55)"; g.fillRect(cx0, chao - 430 * k, cw, 430 * k); }
  return info;
};
/** faixa de deslocamento x da ação (para centralizar na célula) */
const faixaX = (a: Acao2) => { let mn = 0, mx = 0; for (let f = 0; f <= a.dur; f += 2) { const x = quadroAcao(a, f).corpo.x; mn = Math.min(mn, x); mx = Math.max(mx, x); } return [mn, mx]; };

// ---- tira de quadros ---------------------------------------------------------------------------------------------------
const NOMES = Object.keys(ACOES_PLUS) as NomeAcaoPlus[];
const TIRA_N = 7, TW = 190, TH = 300, TK = 0.19, NOME_W = 210, METADE = Math.ceil(NOMES.length / 2);
export const PLUS_W = 2 * (NOME_W + TIRA_N * TW) + 40, PLUS_H = 170 + METADE * TH;
export const FolhaAcoesPlus: React.FC = () => useCanvas(PLUS_W, PLUS_H, (g) => {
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
      celula(g, look, n, a, f, cx + TW / 2 - dx * TK - (n === "telecinese" ? 30 : 0), chao, TK, cx, TW);
      g.restore(); texto(g, `q${f}`, cx + TW - 8, y0 + 24, 18, "#9a8a7a", "right");
    }
  });
  g.globalAlpha = 0.35; texto(g, "@Rickidiculo", PLUS_W - 160, 60, 28); g.globalAlpha = 1;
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
