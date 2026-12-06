// Sonda das travas da cena (src/base/travas.ts): para cada quadro, a câmera, as cabeças e os textos na tela.
// TROQUE: acrescente uma linha em `rostos` para cada personagem que aparecer.
import { TOTAL, FPS, BOY, HEAD_Y, shotAt, camAt } from "./story";
import WORDS from "./words.json";
import { fazBlocos, limpa, blocoEm, Palavra } from "../base/legendas";
import { Sonda, caixaLegenda, ASSINATURA, CABECA, TELA } from "../base/travas";
import { caixaLupa } from "../base/camada2d";

const blocos = fazBlocos(WORDS as Palavra[]);
export const QUADROS = TOTAL;
export const sonda = (f: number): Sonda => {
  const s = shotAt(f), b = blocoEm(blocos, f / FPS);
  return {
    cam: camAt(s.id, f),
    rostos: [{ nome: "protagonista", pos: [BOY[0], HEAD_Y, BOY[2]], r: CABECA.r }],
    legenda: b ? caixaLegenda(b.words.map((w) => limpa(w.text)).join(" "), s.capY * TELA.H) : null,
    assinatura: ASSINATURA,
    demonstracoes: s.lupa ? [{ nome: "lupa", caixa: caixaLupa() }] : [],
  };
};
