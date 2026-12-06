---
name: estudio-videos-3d-espaco
description: "O kit espaco-em-codigo instalado em Documentos\\Videos 3D (vídeos curtos 3D de espaço/ciência, Three.js); onde estão as regras e em que estado ficou no Windows"
metadata:
  node_type: memory
  type: project
  originSessionId: 8fc68c37-36da-4add-9f1f-f06811d8afb3
  modified: 2026-12-06T03:13:32.018Z
---

O usuário tem o kit **espaco-em-codigo** (v0.4.0, do canal LABS, repo paullabs/espaco-em-codigo) em `C:\Users\workn\OneDrive\Documentos\Videos 3D`, instalado em 30/11/2026. Ele faz Shorts/Reels 9:16 de espaço e ciência em 3D feito em código (Three.js + Chrome headless + ffmpeg), a partir de `roteiro.json` + `plano.json` em `estudio/espaco/projetos/<nome>/`, com `npm run video -- novo|voz|quadros|estilos|rascunho|voz-final|final`.

Antes de qualquer vídeo lá, ler nesta ordem: `perfil/perfil_da_casa.md`, `.claude/skills/video-espaco/SKILL.md`, `estudio/espaco/projetos/LEIA_O_PLANO.md` (e `roteiros/consciencia/00_PRINCIPIOS.md` antes do roteiro). Exemplo de referência: `projetos/lua_mares` (um palco só, zero alertas).

Estado no Windows (verificado em 06/12/2026):
- Node v26, ffmpeg do winget, Git NÃO instalado. Dependências em `estudio/motor3d` e `estudio/ferramentas_locais` já instaladas.
- O rascunho do `exemplo_lua` rodou de verdade no Windows em 30/11 (voz-guia SAPI, 28,2 s, 1 alerta em B3.1 e 6 avisos de plano longo). O LEIAME diz que o Windows nunca tinha sido testado — agora foi, pelo menos o rascunho.
- `.env` não existe (sem chave ElevenLabs); `perfil_da_casa.md` ainda com campos em branco (nome do aprovador, voz final, reprovações).

**Why:** o usuário pediu para eu ler a pasta toda e aprender; isto evita reler tudo e lembra o que já funciona nesta máquina.

**How to apply:** em pedido de vídeo de espaço, trabalhar dentro dessa pasta seguindo os portões (roteiro → sim → plano/rascunho → sim → voz paga → final). Sempre avisar a linha de crédito do canal LABS e a marca d'água obrigatória (licença, seção 3; nunca remover). Gasto de crédito e render final 1080×1920 só com o sim do usuário. Relacionado: [[usuario-criador-de-videos]].
