# Ivou parte 4: "a cara de paisagem"

Pasta do vídeo da parte 4 da série do Ivou ("Evil Morty na vida real").

## Onde está
- [ROTEIRO.md](ROTEIRO.md): o roteiro (v3, aprovado em 06/12/2026).
- `narracao.mp3`, `narracao_texto.txt`, `narracao_palavras.json`, `alinhar.py`: a narração e os tempos.

## Andamento
1. Tipo de animação escolhido: 2D em mundo 3D (papel recortado), 06/12/2026.
2. Roteiro v3 (o Ivou resolve o lado ruim; político no final) aprovado em 06/12/2026.
3. Narração gerada (voz Mário, sem emoções, eleven_v4, 2.370 créditos): `narracao.mp3`, 164,8 s. `alinhar.py` marca o tempo de cada palavra (faster-whisper) e grava `estudio/src/videos/ivou4/words.json` com o texto do roteiro (`narracao_texto.txt`). `voice.wav` (48 kHz, não sobe pro GitHub) sai de `ffmpeg -i narracao.mp3 -ar 48000 voice.wav`.
4. A seguir: animação, fotos de teste, render em blocos, revisão, capa, descrição.

(Este LEIAME vai ganhar o passo a passo de como renderizar de novo quando a animação estiver pronta.)
