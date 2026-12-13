// Elenco da parte 9 do Davi, no boneco de papel recortado (../microondas/paper.ts).
import type { PaperLook } from "../microondas/paper";

/** o Davi antes da quebra (é também o visual do androide): cachos castanhos, olho castanho, bermuda e chinelo verde */
export const DAVI_ANTES: PaperLook = {
  skin: "#c98a5c", hair: "#3a2418", hairStyle: "cachos", iris: "#6b3f22", shirt: "#3d5a80", pants: "#2f3542", shorts: true,
  shoes: "#3fa34d", sole: "#2f7a3a", chinelo: true, print: "@Rickidiculo",
};
/** o Davi depois da quebra: cabelo branco prateado com brilho, olhos dourados acesos */
export const DAVI_SEM_LIMITE: PaperLook = { ...DAVI_ANTES, hair: "#d9dde4", hairShine: true, iris: "#ffc62e", irisGlow: true };
/** com o braço biônico (lado direito da tela) e o emissor do campo de força no peito */
export const DAVI_CIBER: PaperLook = { ...DAVI_SEM_LIMITE, bionic: 1, core: true };
/** o androide: o Davi de antes, idêntico (o público reconhece pelo cabelo castanho) */
export const ANDROIDE: PaperLook = { ...DAVI_ANTES };
/** o professor (o vilão): cabelo branco, óculos, regata branca e calça preta */
export const PROFESSOR: PaperLook = {
  skin: "#e9b48c", hair: "#f2f2f0", hairStyle: "curto", glasses: true, shirt: "#f7f6f2", tank: true,
  pants: "#1c1c22", shoes: "#2a2622", sole: "#141210",
};
/** o melhor amigo */
export const AMIGO: PaperLook = { skin: "#f0c49a", hair: "#e3c46a", hairStyle: "espetado", shirt: "#1f3566", pants: "#18181d", shoes: "#f4f1ea", sole: "#c9c3b8" };
/** a garota que ele gosta */
export const GAROTA: PaperLook = { mulher: "jovem", skin: "#f3d2b6", hair: "#6b4226", hairStyle: "coque", shirt: "#7a1f35", pants: "#1f2a4a", skirt: true, shoes: "#f4f1ea", sole: "#c9c3b8", blush: true };
