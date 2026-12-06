# Davi parte 9: "Sem limite" (como renderizar de novo)

Estilo 2D em mundo 3D (boneco de papel recortado), 1440x2560, 30 fps, 7230 quadros (241 s).

## O que tem aqui
- `ROTEIRO.md`: roteiro aprovado, ciência com fontes e o que é ficção.
- `narracao.mp3` / `voice.wav`: narração do ElevenLabs (voz Mário, com emoções). `words.json` fica em `estudio/src/videos/davi9/`.
- `sfx9.py`: gera os efeitos sintetizados em `sfx/`.
- `mix9.py`: mixagem (voz + trilha Incompetech por trecho com ducking + efeitos Freesound/sfx). Saída `mix.wav` (-14 LUFS, -1,5 dBTP).
- `render.ps1`: render em blocos de 131 quadros na pasta `blocos/` (pula os prontos: se cair, rode de novo).
- `juntar.py`: confere os quadros dos blocos, junta e põe o som. Saída `davi_parte9_sem_limite.mp4`.
- `capa.py`: capa a partir de `capa_base.png` (quadro 2560 renderizado com `--props='{"clean":true}'`, sem legendas).
- `DESCRICAO.txt`: descrição e hashtags.

## Código (em projeto/estudio/src/videos/davi9/)
- `story.ts`: tempos (T), 55 planos (SHOTS), câmeras (CAMS), tremidas, desfoque por plano (dofFor).
- `scene.ts`: quem está em cada plano, poses e efeitos (mochila, drone, faíscas...).
- `world.ts`: os 5 cenários (rua x=0, sala x=100, garagem x=200, subsolo x=300, faculdade x=400), luz, telas e peças animadas.
- `overlay.tsx`: legendas (10-62% da altura), lupas, celulares, cartões de ciência e a assinatura.
- `Davi9.tsx`: composição e acabamento (contorno, desfoque, bloom, cor).

## Passo a passo
1. Mudou o código? Apague `estudio/out/davi9/bundle`.
2. Fotos de teste: em `estudio`, `$env:CHROME="C:\Program Files\Google\Chrome\Application\chrome.exe"; $env:COMP="Davi9"; node scripts/bridge-stills.mjs out/davi9/s_ 100,2000 0.3`.
3. Mudou o tempo de algo? Refaça o som: `python sfx9.py` e `python mix9.py`.
4. Aqui: `powershell -ExecutionPolicy Bypass -File render.ps1` (~2h30-3h na Intel UHD) e depois `python juntar.py`.

## Consertos que valem para os próximos vídeos
- O `EffectPass` do postprocessing só copia near/far da câmera quando é criado. Se o mundo troca near/far por cenário, o desfoque lê a profundidade errada e borra o rosto nos closes. O `Davi9.tsx` copia near/far para os passes a cada quadro.
- Câmera que avança devagar (creep) num plano com duas pessoas nas bordas acaba cortando uma delas: confira a última foto do plano, não só a primeira.
