# Teste: "Banana é radioativa?" (06/12/2026, feito pelo celular, sessão na nuvem)

2D em mundo 3D (cozinha de dia, boneco de papel), 14,2 s, 1440×2560, 30 fps. Narração do ElevenLabs (voz Mário, sem emoções, versão B).

## Arquivos
- `ROTEIRO.md`: roteiro aprovado, ciência e o que é ficção.
- `narracao_B.mp3` (usada) e `narracao_A.mp3` (reserva). `words.json`: o tempo de cada palavra (cópia em `estudio/src/videos/banana/`).
- `mix.py`: voz + "Investigations" (Incompetech) com ducking + efeitos CC0 do Freesound -> `mix.wav` (-15 LUFS, -1,5 dBTP).
- `capa.py` / `capa_base.png` / `capa.jpg`: capa com o selo "CIÊNCIA NA COZINHA". `descricao.txt`: descrição e hashtags.
- Código em `estudio/src/videos/banana/` (composição `Banana`): `story.ts` (tempos, câmeras, desfoque, lugares), `world.ts`
  (cozinha de dia, rapaz, monte de bananas), `overlay.tsx` (lupa do potássio, legendas, assinatura), `paper.ts` (o boneco de papel
  com a banana na mão: `PaperPose.banana`).

## Refazer (Linux/nuvem; no Windows troque o navegador e use --gl=angle)
```
cd projeto/teste-banana && python3 mix.py
cd ../estudio && npx remotion render src/index.ts Banana ../teste-banana/video_mudo.mp4 --codec h264 --crf 16 \
  --scale 1.3333333333333333 --concurrency=1 --gl=swangle --browser-executable=/opt/pw-browsers/chromium
cd ../teste-banana && ffmpeg -i video_mudo.mp4 -i mix.wav -map 0:v:0 -map 1:a:0 -c:v libx264 -crf 19 -preset slow \
  -movflags +faststart -c:a aac -b:a 256k -shortest banana_radioativa_tiktok.mp4
```

## Consertos que valem para os próximos vídeos
- **Render na nuvem (WebGL por software, swangle): use `--concurrency=1`.** Com 3 processos, ~70 dos 426 quadros saíram quebrados
  (a imagem repetida em grade). Com 1 processo: nenhum. Leva ~2,5 s por quadro em 2K (14 s de vídeo ≈ 20 min).
- `--scale 1.3333` dá 2559,9 px de altura e o Remotion recusa. Use `--scale 1.3333333333333333` (exatamente 2560).
- Conferir os quadros com uma folha de quadros soltos (`select=not(mod(n\,15))`), não com o filtro `tile` do ffmpeg.
- Tamanho real: 300 bananas (~36 kg) fazem um monte de ~60 cm, não "mais alto que a geladeira" (corrigido antes de animar).

## Achado das travas (06/12/2026)
A trava da cena (`node scripts/travas_cena.mjs banana`) achou: de 1,4 s a 2,4 s (quadros 42-71), a legenda "RADIOATIVA"/"SÉRIO" fica em cima dos olhos. A câmera desce até a banana e o rosto sobe para a altura da legenda (capY 0,12). **Consertado na v2 (06/12/2026), primeiro teste do processo novo:**
- A trava testou várias alturas sem renderizar nada: 0,40 a 0,50 ainda pegavam a boca; com 0,55 passou em todos os quadros. Ficou 0,55, perto do 0,60 do plano 2, então a legenda quase não pula no corte.
- Só os quadros 0-71 foram renderizados de novo (3,5 min em vez de ~18) e emendados com o resto do vídeo antigo (`v2_inicio.mp4` + `video_mudo.mp4` + `mix.wav`).
- As duas travas passaram (`planejados.json` marca o flash do quadro 72).
- A comparação lado a lado com a v1 está em `comparacao_v1_v2.jpg`: diferença zero depois do quadro 72.
- Vídeo: `banana_radioativa_tiktok.mp4` (v2). A v1 ficou como `banana_v1_tiktok.mp4`.
