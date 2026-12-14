// Elenco do vídeo "Como despertar o Instinto Superior na vida real": família do Caíque, Salvador (BA). Bonecos 2.5D.
import type { Look25 } from "../../bonecos/papel25";

/** Caíque, 17 anos: cachos, faixa amarela na testa, calça branca de capoeira */
export const CAIQUE: Look25 = { skin: "#8f5635", hair: "#231815", hairStyle: "cachos", shirt: "#14907f", pants: "#f1ece0", shoes: "#e2453c", sole: "#f4f1ea", chinelo: true, faixa: "#ffc933", iris: "#4a2c1c", print: "@Rickidiculo", anat: { musculo: 0.5 } };
/** depois do treino: ganha a corda da avó */
export const CAIQUE_CORDA: Look25 = { ...CAIQUE, corda: "#ffc933" };
/** o instinto desperto (ficção): cabelo e olhos claros. Desenho nosso, não copia personagem nenhum */
export const CAIQUE_DESPERTO: Look25 = { ...CAIQUE_CORDA, hair: "#dfe6f2", iris: "#8fe8ff", irisGlow: true };
/** Dona Lu, a mãe: coque, vestido magenta, o chinelo mais temido do bairro */
export const DONA_LU: Look25 = { mulher: "adulta", skin: "#9a5f3c", hair: "#3a2018", hairStyle: "coque", shirt: "#c2417a", pants: "#c2417a", skirt: true, saiaLonga: 1.25, shoes: "#2f7fd6", sole: "#f4f1ea", chinelo: true, argola: "#ffcf4a", iris: "#3a2116", anat: { musculo: 0.35, fem: true } };
/** com um chinelo na mão: um pé fica descalço */
export const DONA_LU_ARMADA: Look25 = { ...DONA_LU, descalco: 1 };
/** Vó Dita, 70 anos, mestra de capoeira: toda de branco, coque prateado, corda branca */
export const VO_DITA: Look25 = { mulher: "adulta", skin: "#7f4b30", hair: "#d9d6d2", hairStyle: "coque", shirt: "#fbf8f0", pants: "#f4efe2", skirt: true, saiaLonga: 1.25, shoes: "#b98a4a", sole: "#f4f1ea", chinelo: true, argola: "#e8dcc0", rugas: true, corda: "#e8dcc0", iris: "#3a2116", anat: { musculo: 0.2, fem: true } };
