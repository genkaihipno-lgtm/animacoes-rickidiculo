// Folha de revisão dos efeitos sci-fi (efeitosScifi.ts): 8 quadros de cada, com o número do quadro.
import React, { useEffect, useMemo, useRef } from "react";
import { continueRender, delayRender } from "remotion";
import * as S from "./efeitosScifi";
import { IVOU } from "../videos/ivou5/cast";
import { DAVI_SEM_LIMITE } from "../videos/davi9/cast";
import { desenharAcao } from "./acoesPlus";
import * as L from "./luta";

type G = CanvasRenderingContext2D;
const CW = 260, CH = 260, NOME = 250, N = 8;
const IV = "#ffb02e", DA = "#39e0d0";
type Lin = [string, number[], (g: G, x: number, y: number, t: number) => void];
export const SCIFI_W = NOME + N * CW;
/** boneco numa camada do tamanho da folha (para os efeitos de corpo) */
const camada = (x: number, y: number, look = DAVI_SEM_LIMITE) => {
  const h = S.telaLimpa(SCIFI_W, SCIFI_H, "folha-boneco");
  desenharAcao(h, look, { acao: L.guarda(), f: 0, x, chao: y + 105, k: 0.21, d: -1, sombra: false }); S.marcarCentro(h.canvas, [x, y]);
  return h.canvas;
};
const LIN: Lin[] = [
  ["luz do golpe no boneco", [0, 1, 2, 3, 4, 5, 6, 7], (g, x, y, t) => {
    const k = t / 7, lx = x + 100 * Math.cos(t * 0.9), ly = y - 40, c = t % 2 ? IV : DA;
    S.clarao(g, lx, ly, 110, c, k); S.colar(g, S.luzGolpe(camada(x, y, IVOU), [0.5, 0.52, 0.72], [{ x: lx, y: ly, raio: 240, cor: c, k }], { fio: 3 }));
  }],
  ["explosão por dentro", [0, 3, 8, 13, 16, 20, 25, 29], (g, x, y, t) => S.explosaoDentro(g, x, y, t, 92)],
  ["explosão pequena", [0, 1, 2, 3, 4, 5, 7, 9], (g, x, y, t) => S.explosaoPequena(g, x, y, t, 60)],
  ["disparo (estrela, anel, cone)", [0, 1, 2, 4, 8, 12, 15, 18], (g, x, y, t) => S.disparo(g, [x - 85, y + 40], [x + 95, y - 40], 24, 60, IV, t, 12)],
  ["tiro comum", [0, 1, 2, 3, 4, 5, 6, 7], (g, x, y, t) => S.tiroComum(g, [x - 110, y + 60], [x + 50, y + 20], t, 14, IV)],
  ["escudo de dobradura (toque)", [0, 1, 2, 3, 5, 8, 11, 14], (g, x, y, t) => S.escudoPapel(g, x, y, 100, [{ ang: Math.PI * 0.9, t }], { cor: DA, f: t })],
  ["escudo: bateria acabando", [0, 1, 2, 3, 4, 5, 6, 7], (g, x, y, t) => S.escudoPapel(g, x, y, 100, [{ ang: Math.PI, t: 3 }], { cor: DA, f: t * 2, bateria: 1 - t / 7, pressao: 0.9 })],
  ["escudo quebrando", [0, 2, 5, 9, 15, 24, 36, 50], (g, x, y, t) => S.cacosEscudo(g, x, y, 70, t, "#ff3348", y + 110)],
  ["raio contra raio", [0, 8, 16, 24, 30, 36, 40, 44], (g, x, y, t) => S.raiosContra(g, [x - 115, y + 30], [x + 115, y - 30], 34, 20, IV, DA, S.pontoDisputa(t, 44), t)],
  ["atravessar (papel vegetal)", [0, 1, 2, 3, 4, 5, 6, 7], (g, x, y, t) => S.vegetal(g, camada(x, y), Math.sin((t / 7) * Math.PI), t * 2, "#bff4ee", 0.5)],
  ["teleporte em tiras", [0, 1, 2, 3, 4, 5, 6, 7], (g, x, y, t) => S.tiras(g, camada(x, y), x, 70, y - 115, y + 112, t)],
  ["choque elétrico", [0, 2, 4, 6, 8, 10, 12, 14], (g, x, y, t) => S.eletrocutado(g, camada(x, y, IVOU), [x, y], 125, t)],
  ["corte atrasado (só objetos)", [0, 2, 3, 5, 7, 10, 14, 18], (g, x, y, t) => {
    const h = S.telaLimpa(SCIFI_W, SCIFI_H, "folha-pedra"); h.fillStyle = "#8d95a5"; h.fillRect(x - 60, y - 70, 120, 150); h.fillStyle = "#a9b1c0"; h.fillRect(x - 60, y - 70, 120, 18);
    S.corteAtrasado(g, h.canvas, [x - 90, y + 25], [x + 90, y - 35], t);
  }],
  ["portal: rasgo no papel", [0, 2, 4, 7, 12, 20, 25, 27], (g, x, y, t) => S.rasgoPortal(g, x, y, 60, 92, t, 24, { cor: IV })],
  ["lâmina vira disco", [0, 1, 2, 4, 6, 8, 9, 10], (g, x, y, t) => S.discoLamina(g, x, y, 100, t)],
  ["esfera de átomo", [0, 2, 4, 6, 9, 12, 15, 16], (g, x, y, t) => S.esferaAtomo(g, x, y, 46, Math.min(1, (t + 1) / 12), t, IV, t === 16 ? 1 : 0)],
  ["pulso em ondas", [0, 2, 4, 7, 10, 14, 20, 26], (g, x, y, t) => S.pulsoOndas(g, x, y, 112, t, 24)],
  ["chicote líquido", [1, 2, 3, 4, 6, 8, 11, 15], (g, x, y, t) => S.chicote(g, [x - 110, y + 70], [x + 105, y - 50], 55, 30, Math.min(1, t / 10), t)],
  ["esfera de lava", [0, 6, 12, 18, 24, 30, 36, 42], (g, x, y, t) => S.esferaLava(g, x, y, 70, t)],
];
export const SCIFI_H = 90 + LIN.length * CH;
export const FolhaScifi: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null), h = useMemo(() => delayRender("scifi"), []);
  useEffect(() => {
    const g = ref.current!.getContext("2d")!; g.fillStyle = "#232742"; g.fillRect(0, 0, SCIFI_W, SCIFI_H);
    const tx = (s: string, x: number, y: number, t: number, c = "#fff") => { g.fillStyle = c; g.font = `700 ${t}px "Trebuchet MS", sans-serif`; g.fillText(s, x, y); };
    tx("Efeitos de luta sci-fi (efeitosScifi.ts) · número = quadro a 30 fps · @Rickidiculo", 20, 56, 34);
    LIN.forEach(([nome, ts, d], i) => {
      const y0 = 90 + i * CH, linhas = [""]; g.fillStyle = i % 2 ? "#2b3052" : "#232742"; g.fillRect(0, y0, SCIFI_W, CH);
      for (const w of nome.split(" ")) { const u = linhas.length - 1; if ((linhas[u] + " " + w).length < 18) linhas[u] = (linhas[u] + " " + w).trim(); else linhas.push(w); }
      linhas.forEach((l, j) => tx(l, 14, y0 + 110 + j * 30, 24));
      ts.forEach((t, j) => { const x0 = NOME + j * CW; g.save(); g.beginPath(); g.rect(x0, y0, CW, CH); g.clip(); d(g, x0 + CW / 2, y0 + CH / 2, t); g.restore(); tx(`q${t}`, x0 + 8, y0 + 24, 18, "#9aa4d0"); });
    });
    continueRender(h);
  }, [h]);
  return <canvas ref={ref} width={SCIFI_W} height={SCIFI_H} />;
};
