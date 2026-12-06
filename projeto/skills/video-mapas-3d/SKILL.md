---
name: "video-mapas-3d"
description: "Faz vídeos verticais de curiosidades de geografia e história num mapa de satélite 3D (estados e países subindo com bandeira, pinos, setas, números). Use para 'vídeo de mapa', 'kit mapas 3D' ou curiosidade geográfica."
---

# Vídeo de mapa 3D (kit-mapas-3d)

Formato: curiosidade de geografia/história em mapa de satélite NASA, 1080x1920. O estado ou país sobe do mapa com a
bandeira, sigla grande, pinos de cidade, setas, contadores, poucos emojis 3D e legenda. Não é animação feita do zero:
o motor do kit transforma um `roteiro.json` em MP4. Serve também de referência visual para outros vídeos (mostrar onde
fica um lugar, rota, território).

## 1. Pegar o kit
O kit (39 MB, com assets) não mora neste arquivo. Procure nesta ordem:
1. `kit-mapas-3d.zip` nos anexos da conversa (`/mnt/user-data/uploads/`) ou numa pasta conectada do computador do usuário.
2. Se não achar, peça para o usuário anexar o `kit-mapas-3d.zip`.
Descompacte numa pasta própria (ex.: `~/kitmapas/`). Chamamos a pasta que tem o `CLAUDE.md` de `KIT/`.

**Leia o `KIT/CLAUDE.md` inteiro** antes de começar: ele tem a fórmula do roteiro, o formato do `roteiro.json`
(câmera, alvos, ações, receitas) e os problemas comuns. Não leia os arquivos grandes de `assets/`; use
`grep` em `KIT/guia/lista-emojis.txt` e `KIT/guia/lista-mesorregioes.txt`. Ideias em `KIT/guia/ideias.md`.

## 2. Ambiente (testado nesta configuração)
- `cd KIT/motor && npm install` (precisa de rede liberada para gerenciadores de pacotes).
- O `npx playwright install chromium` costuma falhar (download bloqueado). Use o Chrome do sistema: aplique este
  patch uma vez no `KIT/motor/render.mjs`, logo antes de `let browser, LANCE = null;`:
  `if (process.env.CHROME_PATH) LAUNCH.forEach(l => l.executablePath = process.env.CHROME_PATH);`
  e rode sempre com `CHROME_PATH=/usr/bin/google-chrome node render.mjs ...`.
- Ignore o aviso de Chromium do `checar.mjs` depois do patch; confira Node, ffmpeg e Python.

## 3. Preferências do usuário (valem por cima do CLAUDE.md do kit)
- **Canal:** `"canal": "@Rickidiculo"`. Não pergunte o @ (pule o passo 2 do kit).
- **Legenda alta:** o padrão do kit (y 0.69) cai atrás do nome/descrição do TikTok. Use sempre
  `"legenda": { "y": 0.58 }` no `config` (texto importante entre 10% e 62% da altura). Números, títulos, emojis e fotos
  com `pos` y ≤ 0.6 e longe da faixa direita dos ícones.
- **Voz:** o usuário usa o ElevenLabs com a voz "Mário - Excited, Constant and Cheerful". Dá para gerar pelo conector
  do ElevenLabs (voice_id pelo creative_list_voices), mas o plano é gratuito (~10.000 caracteres/mês e cada geração
  sai em 2 versões): avise o custo antes. Se o usuário gerar, ele manda o MP3 e segue o passo 5 do kit.
- **Antes de produzir:** liste o que falta (tamanho, tema, áudio) e pergunte só isso.
- **Entrega:** vídeo + capa (thumbnail, é diferencial: capriche, título grande dentro da área segura) + descrição
  sem spoiler + no máximo 5 hashtags.
- **Mixagem:** voz clara e na frente; mantenha a música baixa (`volume_musica` 0.10–0.13).

## 4. Fluxo (resumo do kit)
1. Tamanho do vídeo (30 s, 1 min, 1min30, 2 min) e tema (4 ideias virais + "mande a sua").
2. Cheque os fatos na web. Escreva `KIT/projetos/<nome>/roteiro.json` (palavras/cenas pela tabela do kit).
3. `python3 KIT/motor/sincronizar.py --texto KIT/projetos/<nome>` → entregue o `texto_elevenlabs.txt` numa caixa de
   código para colar no ElevenLabs sem mudar nada.
4. Com o áudio: `python3 KIT/motor/sincronizar.py KIT/projetos/<nome> <audio>` e confira os "⚠️ conferir".
5. Prévia obrigatória: `node render.mjs KIT/projetos/<nome> --previa`, corrija os AVISOS DO MOTOR e olhe a
   `previa/folha.jpg` (assunto grande, nada cobrindo sigla ou legenda, legenda acima de 62%).
6. Final: `node render.mjs KIT/projetos/<nome>` (~6-8 min por minuto de vídeo; rode em segundo plano).
7. Entregue `video_final.mp4` e `capa.jpg` com título, descrição e hashtags.

Regras de ouro do formato: algo muda a cada 2-3 s (toda cena com `na_palavra`), poucos emojis (30 s até 2, 1 min até 4),
cor com significado (perde = vermelho, ganha = bandeira/verde, antigo = vidro), `impacto` só na virada, última cena = CTA.