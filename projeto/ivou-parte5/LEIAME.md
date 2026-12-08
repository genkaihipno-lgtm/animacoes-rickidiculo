# Ivou parte 5: "o tapa-olho"

Pasta do vídeo da parte 5 da série do Ivou ("Evil Morty na vida real").

## Onde está
- [ROTEIRO.md](ROTEIRO.md): o roteiro (v3, aprovado em 07/12/2026).

## Andamento
1. Tipo de animação escolhido: 2D em mundo 3D (papel recortado), 07/12/2026. Reaproveita a lan house, a rua e o escritório da parte 4 (`projeto/estudio/src/videos/ivou4/`).
2. Pedido do dono: o vereador quer a Curva; o Ivou cria um tapa-olho tecnológico (controle à distância, escaneamento, ligação com o cérebro e conhecimento sobre tudo), que chega por uma "quebra de limites", como a do Davi.
3. Roteiro v3 aprovado em 07/12/2026 (2:46).
4. Narração gerada (voz Mário, sem emoções, eleven_v4, 2.455 créditos): `narracao_original.mp3` (167,1 s). Para o vídeo dar uns 2:45, `narracao.mp3` = a original 3% mais rápida (`ffmpeg -i narracao_original.mp3 -af atempo=1.03 narracao.mp3`, 162,3 s). `narracao_texto.txt` = texto da legenda; `narracao_voz.txt` = texto mandado pra voz ("TI" escrito "tê í"). `alinhar.py` grava `estudio/src/videos/ivou5/words.json` (446 palavras). `voice.wav` (48 kHz, não sobe) sai de `ffmpeg -i narracao.mp3 -ar 48000 voice.wav`.
5. A seguir: animação, fotos de teste, render, revisão, capa e descrição.
