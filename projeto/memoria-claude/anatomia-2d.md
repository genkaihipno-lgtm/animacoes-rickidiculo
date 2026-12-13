---
name: anatomia-2d
description: Pedido de 13/12/2026 - o boneco 2D (papel recortado) também tem anatomia de anime; todo vídeo novo liga com usarAnatomia(true)
metadata:
  type: feedback
---

O dono pediu: "Faça o mesmo nos personagens 2D também, principalmente em questão de ANATOMIA!". Código em `bonecos/corpo2d.ts`, guia na seção 6 de `projeto/pesquisas/Anatomia e lutas do anime (ref6).md`.

**Why:** ele não gosta de personagem com cara de boneco de peças (mão separada do braço, ombro de pílula).
**How to apply:** em todo vídeo novo chamar `usarAnatomia(true)`; vídeos antigos ficam como são. Objeto na mão: conferir o contato com zoom, porque a revisão automática já passou com a régua errada (juntas sem `PAPER_K`, corrigido em 13/12). Ligado a [[anatomia-lutas-anime-ref6]], [[estilo-papel-recortado]] e [[boneco-25d]].
