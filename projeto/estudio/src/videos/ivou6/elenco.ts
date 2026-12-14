// Quem é novo na parte 6: os dois seguranças do vereador (terno preto e óculos). Os outros vêm de ../ivou5/cast.ts.
// O look25 leva o look do 2D para o 2.5D com tudo (anatomia, tapa-olho, terno, óculos, rosto).
import { look25 } from "../../bonecos/estilos25";
import type { Look25 } from "../../bonecos/papel25";
import type { PaperLook } from "../microondas/paper";
import { DONA, IVOU_P, NARA } from "../ivou5/cast";
export const SEG1 = look25({ skin: "#d9a27a", hair: "#7b5a3e", hairStyle: "careca", glasses: true, shirt: "#f4f1ea", jacket: "#1f222c", tie: "#14141c", pants: "#1f222c", shoes: "#121218", sole: "#08080c" } as PaperLook, { musculo: 0.6 });
export const SEG2 = look25({ skin: "#8f5e3e", hair: "#141012", hairStyle: "curto", glasses: true, shirt: "#f4f1ea", jacket: "#262a36", tie: "#14141c", pants: "#262a36", shoes: "#121218", sole: "#08080c" } as PaperLook, { musculo: 0.6 });
export const IV = { ...look25(IVOU_P, { musculo: 0.5 }), patchLuz: true } as Look25, NA = look25(NARA), DO = look25(DONA);
/** os dois no 2.5D: o tronco é o paletó e a camisa branca só aparece no V */
export const S1 = { ...SEG1, shirt: SEG1.jacket, camisa: SEG1.shirt } as Look25, S2 = { ...SEG2, shirt: SEG2.jacket, camisa: SEG2.shirt } as Look25;
