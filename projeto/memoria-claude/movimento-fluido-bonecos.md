---
name: movimento-fluido-bonecos
description: Dono quer bonecos 2D se mexendo com fluidez o tempo todo, não uma pose por plano com reação; 60 quadros por segundo e luta60.ts em todo vídeo novo
metadata:
  type: feedback
---

Em 12/12/2026, sobre a luta sci-fi de teste (v1), ele disse que os personagens estavam "muito parados, sem fluidez, apenas tem uma reação" e que quer chegar mais perto do movimento 2D da referência.

**Why:** cada plano tinha uma pose só, com balanço minúsculo. Efeito bonito não compensa boneco parado.
**How to apply:** em toda cena, cada plano tem atuação de corpo inteiro com 4 a 12 poses (preparar, ação, passar do ponto, acomodar), passando por `acaoViva` de `projeto/estudio/src/bonecos/fluido.ts`. Conferir com folha de quadros SEGUIDOS, não só quadros soltos. Falta a opinião dele sobre a v2. Ver [[lutas-scifi-ref5]] e [[estilo-papel-recortado]].

**Reforço de 13/12/2026:** sobre o vídeo de técnicas ele disse "faltou mais fluidez, coloque mais frames [...] isso serve para toda animação [...] principalmente as lutas". A causa foi eu ter usado `passo: 2` e pulado o `acaoViva`, apesar desta memória. Agora é a regra 19 do CLAUDE.md: 60 quadros por segundo e o motor `luta60.ts` (`emQ`, `emTempo`, `lutador`, `tempoGolpe`, `acertar`, `caminho`, `curva`). Exemplo: `TecnicasFluidas.tsx`. Guia: `projeto/pesquisas/Fluidez e quadros.md`. Render demora cerca do dobro. Falta a opinião dele sobre esse teste. Ver [[estilos-culturas-poderes]].
