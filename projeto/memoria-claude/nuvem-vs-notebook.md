---
name: nuvem-vs-notebook
description: O que foi feito nas conversas do claude.ai (nuvem) e o que de fato existe no notebook; o Claude Code aqui tem o terminal que lá faltava
metadata:
  node_type: memory
  type: project
  originSessionId: 8fc68c37-36da-4add-9f1f-f06811d8afb3
  modified: 2026-12-06T16:50:57.176Z
---

Até 05/12/2026 os vídeos do Davi e do Ivou eram feitos em conversas do claude.ai, renderizados na nuvem, sem terminal no notebook. Lá foi montada uma biblioteca de recursos de ~811 MB (Kenney, Poly Haven, ambientCG, OpenGameArt, Incompetech) e o teste "Davi_teste.mp4" (8 s, quarto às 3h, micro-ondas). **Nada disso está no notebook**: só chegaram o kit `projeto/componentes/animated-23d-xavier.zip`, o `kenney-particle-pack.zip` e as skills. O código do teste do Davi não foi salvo.

Desde 06/12/2026 o usuário usa o Claude Code no notebook, então agora há terminal (resolve o bloqueio das conversas antigas). Instalado em 06/12: Git, pacotes Python (pillow, numpy, scipy, faster-whisper), o estúdio three.js+Remotion em `Animações\projeto\estudio` (ver LEIAME de lá; medido ~1,6 s/quadro em 1080×1920) e a biblioteca em `projeto\biblioteca` (~1,2 GB: Poly Haven, ambientCG, OpenGameArt CC0, 26 músicas Incompetech que pedem crédito, e 27 pacotes Kenney). Os pacotes do Kenney NÃO baixam por script (o site responde 403 e o bloqueio é proposital; não contornar). Em 06/12 vieram pelo Chrome do usuário (Claude in Chrome, clique em Download → "Continue without donating..."; o usuário liberou downloads múltiplos para kenney.nl). Também em 06/12:
- **Quaternius**: 8 pacotes vieram do itch.io (quaternius.itch.io → "Download Now" → "No thanks, just take me to the downloads"). Os pacotes antigos que só existem no Google Drive (casa por dentro, móveis) ficaram de fora.
- **Freesound**: 27 sons, só CC0, baixados com o login do próprio usuário. Os que proíbem uso comercial são evitados, porque o TikTok pode render dinheiro.

A biblioteca ficou com ~1,8 GB (e ~2,6 GB depois dos downloads da parte 9).

**Why:** evita prometer recursos que só existiam na nuvem e repetir o diagnóstico de "sem terminal".

**How to apply:** antes de produzir, conferir o que está de fato em `Animações\projeto\`; recursos da biblioteca de nuvem precisam ser baixados de novo aqui (os sites já foram liberados pelo usuário). Ver [[usuario-criador-de-videos]] e [[estudio-videos-3d-espaco]].
