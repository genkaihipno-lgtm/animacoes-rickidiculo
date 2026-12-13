---
name: anatomia-lutas-anime-ref6
description: Pedido de 13/12/2026 - levar anatomia, aura, ki, ritmo e câmera de luta de anime (vídeo de Dragon Ball Super) para os personagens originais; guia, código e teste de 8 s prontos
metadata:
  type: project
---

O dono mandou uma luta de 27 min e pediu para aprender a anatomia (a mão ligada ao braço, sem cara de boneco), os poderes, a aura, as poses e a câmera, antes de produzir o vídeo do [[instinto-superior-caique]].
Guia: `projeto/pesquisas/Anatomia e lutas do anime (ref6).md`. Código: `bonecos/corpo25.ts`, `kiAnime.ts`, `lutaAnimeCena.ts`. Teste: `projeto/teste-luta-anime/`.

**Why:** ele reparou que as juntas do boneco 2.5D pareciam peças encaixadas.
**How to apply:** ligar com `anat: { musculo: 0.5 }` no visual do personagem (sem isso o boneco fica como era). No soco, o tronco gira levando o ombro que bate para a frente: braço `r` = `torcao` negativa, braço `l` = positiva. Usar `maoEm` para o golpe encostar de verdade. Levar só a técnica, nunca copiar personagem ou desenho do anime; quadros da referência não vão para o GitHub. Vale para [[boneco-25d]] e [[lutas-scifi-ref5]].
