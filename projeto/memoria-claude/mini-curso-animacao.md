---
name: mini-curso-animacao
description: "Pedido de 15/12/2026 — mini curso para o Claude (não para o dono) sobre animação 2D/2.5D/3D, composição, montagem, render e erros invisíveis; regras já nas skills"
metadata:
  node_type: memory
  type: project
  originSessionId: 0f1b7696-985b-47bb-98da-997a505f5afc
  modified: 2026-12-16T02:48:26.922Z
---

Em 15/12/2026 o dono pediu que eu fizesse um "mini curso pra mim mesmo" (deep research) para aprender o que um profissional formado sabe e ele não sabe: design de animação, rigging 2D (Live2D/Spine/Moho), juntar 2D e 3D com a mesma luz e cor, toon shading e Grease Pencil, motion design (paralaxe, projeção de câmera), montagem, render e erros que nem ele enxerga. Ele disse que o curso é para mim e não precisa ser mandado para ele.

Curso: `projeto/pesquisas/Mini curso de animação 2D, 2.5D e 3D.md` (10 módulos + plano de aplicação + checklist). Notas em `projeto/pesquisas/notas-das-pesquisas/Mini curso de animação 2D e 3D/`.
Regras levadas às skills: `bonecos-lutas-e-poderes/references/oficio-e-integracao.md` e `producao-video-animado/references/render-montagem-e-qc.md` (e uma seção curta em cada SKILL.md).

**Why:** ele percebeu que só tinha pedido acessórios e anatomia, nunca como editar, renderizar e montar melhor, e que há regras importantes que ele mesmo não conhecia.
**How to apply:** usar as regras em todo vídeo novo; os números "(a calibrar)" se ajustam primeiro nos vídeos aprovados do Davi e do Ivou. A maior lacuna que sobra: o boneco 2.5D desenhado por cima do 3D não fica atrás de móvel nem passa pela gradação do mundo. Ligado a [[boneco-25d]], [[movimento-fluido-bonecos]] e [[anatomia-2d]].

**16/12/2026 — o que já virou código:** consertos baratos (`montar-master.py`, `checar-video.py`, `tiras.py`, `Grao.tsx`, sombra projetada em `sombra25`) e a **ficha por quadro** (`src/qc/ficha.ts`, `scripts/ficha.mjs`, `scripts/checar-ficha.py`, `usarIKMacio()`), testada no teste 2.5D da lan; ela também roda o próprio desenho sem tela (ctxFalso + registro: camadas e pegada do objeto) e `usarCamadaPelaMao()`. Falta: oclusão pelo depth, mesma luz/cor no boneco, bocas A–F, toon no cenário. O dono decidiu não refazer a parte 6 (cor BT.601 e teto da padaria piscando ficam como estão).
