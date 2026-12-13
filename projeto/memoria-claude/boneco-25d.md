---
name: boneco-25d
description: Usar SÓ em cenas de luta (decisão de 13/12/2026). Personagens 2.5D (papel recortado com esqueleto 3D) - Ivou e Davi prontos em teste (12 e 13/12/2026); luta sci-fi refeita com eles em 13/12
metadata:
  type: project
---

O dono perguntou se os personagens podiam ser 2.5D. Viu o teste do Ivou (12/12/2026) e pediu o Davi também; o teste com os dois juntos ficou pronto em 13/12/2026. LEIAME em `projeto/teste-boneco-25d/`, boneco em `bonecos/papel25.ts`.

**Why:** ele quer movimento mais perto da referência ([[movimento-fluido-bonecos]]), com giro, golpes em direção à câmera e câmera andando em volta.
Em 13/12/2026 ele pediu e a luta sci-fi foi refeita em 2.5D ([[lutas-scifi-ref5]]).
**How to apply:** ações antigas passam para o boneco novo pela ponte `bonecos/ponte25.ts`. **Decisão do dono (13/12/2026): 2.5D só em cenas de luta.** O resto do episódio segue com o boneco normal (papel recortado, [[estilo-papel-recortado]]); não perguntar de novo. Vídeos antigos continuam com o boneco antigo.
Anatomia nova (membros contínuos) em 13/12/2026: [[anatomia-lutas-anime-ref6]].
Exceção pedida por ele em 13/12/2026: o vídeo do Instinto Superior é inteiro em 2.5D em mundo 3D ([[instinto-superior-caique]]).

**Pedido de 13/12/2026:** "vamos adicionar tudo o que falta no 2.5D" (poderes novos, objetos na mão, molas, roupas, culturas, corpos, coordenação). Continua só em lutas. Melhoria nova no 2D passa a vir junto para o 2.5D.
Guia: `projeto/pesquisas/Boneco 2.5D completo.md`. Exemplos: `luta25FluidaCena.ts` e `Desfile25.tsx`. Ligado a [[estilos-culturas-poderes]], [[coordenacao-e-figurantes]] e [[movimento-fluido-bonecos]].
