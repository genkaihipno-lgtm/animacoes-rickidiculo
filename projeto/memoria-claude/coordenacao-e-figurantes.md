---
name: coordenacao-e-figurantes
description: Pedido de 13/12/2026 - movimento coordenado (olho, cabeça, corpo, mão), figurante sempre com tique e reação, nada atravessa o corpo
metadata:
  type: feedback
---

O dono pediu que os personagens tenham coordenação motora "em todos os sentidos", que figurante tenha reação, expressão e tique (coçar, cutucar o nariz), e que nenhum objeto atravesse ninguém. Reparou também que o cabelo da Nara ficava parado quando ela girava.

**Why:** "tudo tem que ter uma lógica afinal, mesmo sendo um personagem de animaçãozinha 2D".
**How to apply:** em vídeo novo, usar `coordenar` para o principal e `figurante` para todo mundo de fundo (`bonecos/coordenacao.ts`, `bonecos/figurantes.ts`), cada um com `seed` e jeito próprios, `apertado: true` em fila ou plateia. Conferir quadro a quadro se braço ou objeto cruza móvel, vizinho ou tronco: a biblioteca não conhece a mesa. Guia: `projeto/pesquisas/Coordenação motora e figurantes.md`. Ligado a [[anatomia-2d]] e [[movimento-fluido-bonecos]].
