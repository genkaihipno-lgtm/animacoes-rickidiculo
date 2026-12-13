// Elenco da parte 5 do Ivou (o mesmo da parte 4, mais a dona do prédio e o tapa-olho), no boneco de papel recortado (../microondas/paper.ts).
import type { PaperLook } from "../microondas/paper";

/** o Ivou: branco, cabelo marrom, camisa azul, calça amarela, sapato azul (memória da série) */
export const IVOU: PaperLook = { skin: "#f1c7a3", hair: "#6b4226", hairStyle: "curto", iris: "#5a3a22", shirt: "#2f6fd1", pants: "#e8c33a", shoes: "#2a4fa8", sole: "#f4f1ea" };
/** o Ivou de tapa-olho (olho tapado do lado direito da tela) */
export const IVOU_P: PaperLook = { ...IVOU, patch: 1 };
/** a dona do prédio da frente (inventada), com o molho de chaves */
export const DONA: PaperLook = { mulher: "adulta", skin: "#c98a5c", hair: "#e4e0d8", hairStyle: "cachos", shirt: "#7a9c5a", skirt: true, pants: "#6b4a3a", shoes: "#c25a3c", sole: "#8a3a2a", chinelo: true, blush: true };
/** a Nara (a da moeda do bairro, da parte 3) */
export const NARA: PaperLook = { mulher: "adulta", cabeloCheio: true, skin: "#b07045", hair: "#2b1a12", hairStyle: "cachos", iris: "#3a2214", shirt: "#2a9d8f", pants: "#2f3542", shoes: "#f4f1ea", sole: "#c9c3b8", blush: true };
/** o vereador (inventado: sem nome, sem partido) */
export const VEREADOR: PaperLook = { skin: "#efc19a", hair: "#b9bcc4", hairStyle: "curto", shirt: "#f4f1ea", jacket: "#2b2f3a", tie: "#b3262e", pants: "#2b2f3a", shoes: "#1b1b1f", sole: "#0f0f12" };
export const PADEIRO: PaperLook = { skin: "#d9a066", hair: "#2a201a", hairStyle: "careca", shirt: "#f4f1ea", pants: "#3b4a66", shoes: "#3a3f4a", sole: "#e9e6de" };
export const ACAI: PaperLook = { mulher: "adulta", skin: "#8a5a3c", hair: "#1c120c", hairStyle: "coque", shirt: "#7b3f8c", pants: "#1f2a4a", shoes: "#f4f1ea", sole: "#c9c3b8", blush: true };
export const BARBEIRO: PaperLook = { skin: "#5c3a24", hair: "#141010", hairStyle: "curto", shirt: "#222831", pants: "#3b4a66", shoes: "#f4f1ea", sole: "#c9c3b8" };
export const COSTUREIRA: PaperLook = { mulher: "adulta", skin: "#e0ac84", hair: "#a9a9b0", hairStyle: "coque", glasses: true, shirt: "#e89aa8", skirt: true, pants: "#5a4a7a", shoes: "#3a2a22", sole: "#1b1410" };
export const FORNECEDOR: PaperLook = { skin: "#c98a5c", hair: "#2a201a", hairStyle: "curto", shirt: "#f08a2c", pants: "#2f3542", shoes: "#3a3f4a", sole: "#e9e6de" };
/** gente da fila da padaria */
export const FILA: PaperLook[] = [
  { skin: "#e8a878", hair: "#2a201a", hairStyle: "curto", shirt: "#f4f1ea", jacket: "#3f6fb5", pants: "#3b4a66", shoes: "#f4f1ea", sole: "#c9c3b8" },
  { mulher: "jovem", skin: "#a8673f", hair: "#2b1a12", hairStyle: "cachos", shirt: "#e9c46a", pants: "#3b4a66", shorts: true, shoes: "#e2453c", sole: "#f4f1ea", blush: true },
  { skin: "#f0c49a", hair: "#c98b3a", hairStyle: "espetado", shirt: "#5e9c5a", pants: "#2f3542", shoes: "#3a3f4a", sole: "#e9e6de" },
  { mulher: "adulta", skin: "#cb925e", hair: "#4a2a1c", hairStyle: "coque", shirt: "#c25a7a", pants: "#ece6d8", shoes: "#f4f1ea", sole: "#c9c3b8", blush: true },
];
