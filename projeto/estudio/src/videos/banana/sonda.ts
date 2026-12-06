// Sonda das travas da cena (src/base/travas.ts): para cada quadro, a câmera, a cabeça do rapaz e os textos na tela.
import { TOTAL, FPS, BOY, shotAt, camAt } from "./story";
import WORDS from "./words.json";
import { fazBlocos, limpa, blocoEm, Palavra } from "../../base/legendas";
import { Sonda, caixaLegenda, ASSINATURA, CABECA, TELA } from "../../base/travas";

const blocos = fazBlocos(WORDS as Palavra[]);
export const QUADROS = TOTAL;
export const sonda = (f: number): Sonda => {
  const s = shotAt(f), b = blocoEm(blocos, f / FPS);
  const texto = b ? b.words.map((w) => limpa(w.text)).join(" ") : "";
  return {
    cam: camAt(s.id, f),
    rostos: [{ nome: "rapaz", pos: [BOY[0], CABECA.y, BOY[2]], r: CABECA.r }],
    legenda: b ? caixaLegenda(texto, s.capY * TELA.H) : null,
    assinatura: ASSINATURA,
    // a lupa do potássio (plano 2): círculo em (540, 640) com raio 315 e o cabo para baixo à direita
    demonstracoes: s.lupa ? [{ nome: "lupa do potássio", caixa: { x0: 225, y0: 325, x1: 900, y1: 1000 } }] : [],
  };
};
