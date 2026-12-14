import { camera1234, capa, cemPessoas, cincoChaves, lanterna, pedraCeu, poeiraSola, tenis, vaquinha } from "./caderno";
import { HISTORIA } from "./historia";
import { ACAO } from "./luta";
import { Cena, aviso } from "./nucleo";
const D2 = (n: string, de: number, ate: number, f: (g: CanvasRenderingContext2D, T: number, de: number) => void): Cena => ({ n, de, ate, pinta: (g, T) => f(g, T, de) });
/** todas as cenas, em ordem de tempo */
export const CENAS: Cena[] = [
  ...HISTORIA, ...ACAO,
  D2("cem", 17.1, 21.4, cemPessoas), D2("tenis", 49.7, 56.3, tenis),
  { n: "poeira", de: 63.4, ate: 65.2, pinta: (g, T) => poeiraSola(g, T, 63.4, 65.2) },
  D2("lanterna", 71.3, 79, lanterna), D2("pedra", 79, 82.3, pedraCeu), D2("camera", 87.5, 92.2, (g, T) => { camera1234(g, T); aviso(g, T, 90.4, 93.4, ["2016: UM PROGRAMA TOMOU CENTENAS", "DE MILHARES DE APARELHOS ASSIM"], 235); }), D2("vaquinha", 95.5, 99.6, vaquinha), D2("capa", 111.9, 118.9, capa), D2("chaves", 133.2, 139.9, cincoChaves),
].sort((a, b) => a.de - b.de);
