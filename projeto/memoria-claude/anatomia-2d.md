---
name: anatomia-2d
description: Pedido de 13/12/2026 - o boneco 2D (papel recortado) também tem anatomia de anime; todo vídeo novo liga com usarAnatomia(true)
metadata:
  type: feedback
---

O dono pediu: "Faça o mesmo nos personagens 2D também, principalmente em questão de ANATOMIA!". Código em `bonecos/corpo2d.ts`, guia na seção 6 de `projeto/pesquisas/Anatomia e lutas do anime (ref6).md`.

**Why:** ele não gosta de personagem com cara de boneco de peças (mão separada do braço, ombro de pílula).
**How to apply:** em todo vídeo novo chamar `usarAnatomia(true)`; vídeos antigos ficam como são. Objeto na mão: conferir o contato com zoom, porque a revisão automática já passou com a régua errada (juntas sem `PAPER_K`, corrigido em 13/12). Ligado a [[anatomia-lutas-anime-ref6]], [[estilo-papel-recortado]] e [[boneco-25d]].

No mesmo dia ele reclamou de braço que se move errado, mão que não pega o objeto, personagem sempre de lado e olho maior que o outro quando vira. Corrigido (seção 7 do guia): rosto sempre com os dois olhos iguais, 3/4 por padrão, `turn` até ±2 para costas, objeto dentro da mão. Antes de usar pose nova, girar o boneco no estúdio de poses: `projeto/estudio-de-poses/`, publicado em https://claude.ai/artifact/BVF9SZRHV9QE8X3MStVhMU (privado dele).

Ainda em 13/12 ele pediu pescoço ereto, pegada certa para cada objeto, mulheres que pareçam mulheres (rosto e seios) e os dois braços visíveis de lado, sem transparência nem braço atravessando o corpo. Feito: `bonecos/pegadas.ts`, `bonecos/pegar.ts`, `mulher: "adulta" | "jovem"` (seios só em adulta). Guia: `projeto/pesquisas/Como segurar objetos.md`. A Nara foi tratada como adulta por dedução; a idade dela não está nos documentos.
