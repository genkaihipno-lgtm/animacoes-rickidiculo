---
name: movimento-fluido-bonecos
description: Dono quer bonecos 2D se mexendo com fluidez o tempo todo, não uma pose por plano com reação; usar fluido.ts
metadata:
  type: feedback
---

Em 12/12/2026, sobre a luta sci-fi de teste (v1), ele disse que os personagens estavam "muito parados, sem fluidez, apenas tem uma reação" e que quer chegar mais perto do movimento 2D da referência.

**Why:** cada plano tinha uma pose só, com balanço minúsculo. Efeito bonito não compensa boneco parado.
**How to apply:** em toda cena, cada plano tem atuação de corpo inteiro com 4 a 12 poses (preparar, ação, passar do ponto, acomodar), passando por `acaoViva` de `projeto/estudio/src/bonecos/fluido.ts`. Conferir com folha de quadros SEGUIDOS, não só quadros soltos. Falta a opinião dele sobre a v2. Ver [[lutas-scifi-ref5]] e [[estilo-papel-recortado]].
