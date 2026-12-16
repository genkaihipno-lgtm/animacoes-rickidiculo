// EFEITOS SONOROS NO QUADRO CERTO (16/12/2026): o TRANSIENTE (a "batida" do LISTA.json de projeto/sons) cai no quadro do contato,
// não o começo do arquivo. Repetições variam a amostra e o tom (±1,5 semitom), sempre do mesmo jeito em todo render.
import { FPS, sorteio } from "./design";

export type Som = { arq: string; batida: number };
/** quadro em que o arquivo começa para a batida cair no contato (aceita de -1 a +2 q; aqui fica exato) */
export const inicioDoSom = (tContato: number, s: Som) => Math.round((tContato - s.batida) * FPS);
/** escolhe a variação k de uma lista e o tom (toneFrequency do <Audio> do Remotion) */
export const variar = (lista: Som[], k: number) => ({ ...lista[Math.floor(sorteio(k) * lista.length) % lista.length], tom: 2 ** (((sorteio(k + 77) * 2 - 1) * 1.5) / 12) });
