---
name: mundo-proprio-por-personagem
description: "Regra do dono (09/12/2026): cada personagem/série tem o próprio mundo, reaproveitado e atualizado a cada parte com o que a história traz"
metadata:
  node_type: memory
  type: feedback
  originSessionId: 0f1b7696-985b-47bb-98da-997a505f5afc
  modified: 2026-12-09T05:44:55.681Z
---

O dono pediu que, a partir de 09/12/2026, cada personagem (ou série) tenha o próprio mundo: casa, bairro, os lugares da história e onde as invenções são feitas, tudo ligado para a câmera andar de um lugar ao outro sem corte, como o mundo do Ivou (`projeto/estudio/src/mundos/ivou/`, lugares e câmeras com nome em `mapa.ts`). No mesmo dia ele completou: o mundo cresce com a série, e sempre se atualiza com o que for aparecendo.

**Why:** assim os vídeos ficam mais dinâmicos (câmera passeando, continuidade entre as partes) e as cenas saem mais rápido, sem montar cenário avulso a cada vídeo.
**How to apply:**
- Personagem novo ganha o mundo antes do primeiro vídeo.
- O Davi ainda não tem mundo próprio. Quando for produzir a próxima parte, monte o mundo dele: a casa-cofre com a garagem de paredes giratórias e o subsolo, a faculdade em Fortaleza e o laboratório do professor.
- A cada parte nova, o que apareceu na história entra no mundo para ficar: lugar, invenção, móvel, morador, placa ou estrago. Isso fica ligado a um estado por parte (ex.: `estado.parte >= 6`), para as partes antigas renderizarem como eram, e é anotado no LEIAME do mundo.
- Antes de produzir, confira se o mundo tem tudo o que o roteiro usa e acrescente o que faltar. Nunca monte cenário avulso na cena.
- Os bonecos e as ações seguem [[estilo-papel-recortado]].
- Regra 18 do CLAUDE.md.
