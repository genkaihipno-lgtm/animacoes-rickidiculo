// BONECO ÚNICO do @Rickidiculo (decidido em 06/12/2026, lições do "O Motor"):
// - um corpo só para todos os vídeos e séries; de um personagem para outro muda só o visual (PaperLook: roupa,
//   cabelo, pele, acessórios, estampa @Rickidiculo);
// - objetos na mão vêm do catálogo objetos.ts;
// - vídeo nenhum copia ou redesenha o boneco: se faltar alguma coisa, ela entra AQUI e vale para todo mundo;
// - depois de mexer aqui, rode o teste da base (scripts/teste_base.mjs + compara_fotos.py): os vídeos aprovados
//   têm que continuar iguais.
export * from "./paper";
export * from "./objetos";
export { human, HUMAN_K, RAPAZ_H } from "./human";
export type { HumanLook, HumanPose, HandK, HExpr } from "./human";
