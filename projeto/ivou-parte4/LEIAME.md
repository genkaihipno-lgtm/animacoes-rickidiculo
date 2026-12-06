# Ivou parte 4: "a cara de paisagem"

Pasta do vídeo da parte 4 da série do Ivou ("Evil Morty na vida real").

## Onde está
- [ROTEIRO.md](ROTEIRO.md): o roteiro (v3, aprovado em 06/12/2026).
- `narracao.mp3`, `narracao_texto.txt`, `narracao_palavras.json`, `alinhar.py`: a narração e os tempos.
- Código da animação: `projeto/estudio/src/videos/ivou4/` (story.ts = planos, tempos e câmera; scene.ts = poses e objetos; world.ts = cenários; overlay.tsx = legendas, balões e quadros; cast.ts = personagens). Composições `Ivou4` e `Ivou4Elenco` no `Root.tsx`. `elenco.jpg` = folha dos personagens.
- `sfx4.py` (efeitos sintetizados em `sfx/`), `mix4.py` (mixagem), `render.ps1` (render em blocos), `juntar.py` (junta os blocos e põe o som).
- `capa.py` + `capa_base.jpg` (quadro 505 sem legendas) + `capa_foto.jpg` (a foto da janela) = `capa.jpg`. `DESCRICAO.txt` = descrição e hashtags.

## Andamento
1. Tipo de animação escolhido: 2D em mundo 3D (papel recortado), 06/12/2026.
2. Roteiro v3 (o Ivou resolve o lado ruim; político no final) aprovado em 06/12/2026.
3. Narração gerada (voz Mário, sem emoções, eleven_v4, 2.370 créditos): `narracao.mp3`, 164,8 s. `alinhar.py` marca o tempo de cada palavra (faster-whisper) e grava `estudio/src/videos/ivou4/words.json` com o texto do roteiro (`narracao_texto.txt`). `voice.wav` (48 kHz, não sobe pro GitHub) sai de `ffmpeg -i narracao.mp3 -ar 48000 voice.wav`.
4. Animação feita e revisada em fotos de teste (37 quadros, um por plano): rostos acima da faixa do TikTok, textos dos quadros maiores, van fora do plano 14, chave na mão da Nara.
5. Efeitos, música (Kevin MacLeod / Incompetech, CC BY 4.0) e mixagem a -14 LUFS.
6. Render em blocos (06/12/2026, ~90 min), revisão com `qa4.py` (sem quadro preto/congelado, -15,1 LUFS, pico -1,9 dB; corrigido o letreiro "PARTE 5" que ficava atrás da legenda), capa e descrição. Vídeo, capa e descrição no Release `ivou-parte4` do GitHub.

## Como fazer de novo (Windows)
1. `ffmpeg -i narracao.mp3 -ar 48000 voice.wav`
2. `python sfx4.py` e depois `python mix4.py` -> `mix.wav` (precisa da `projeto/biblioteca`, que fica fora do GitHub).
3. `powershell -ExecutionPolicy Bypass -File render.ps1` -> `blocos/` (40 blocos de 126 quadros, 1440x2560; se cair, rode de novo que ele pula os prontos; uns 3 h no notebook). Mudou o código? Apague `estudio/out/ivou4/bundle` antes.
4. `python juntar.py` -> `ivou_parte4_cara_de_paisagem.mp4` (junta re-codificando, confere os quadros e põe o som). `python qa4.py` -> folhas de revisão em `qa/`.
5. Fotos de teste: em `projeto/estudio`, `powershell -File out/ivou4/stills.ps1` (um quadro por plano, em `out/ivou4/`). Capa: quadro sem legendas com `PROPS={"clean":true}` no `bridge-stills.mjs`, depois `python capa.py`.
