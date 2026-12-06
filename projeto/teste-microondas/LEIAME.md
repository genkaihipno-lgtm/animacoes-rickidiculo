# Teste: "A água que ferve sem bolha" (06/12/2026)

2D em mundo 3D (cozinha à noite), 26,2 s, 1440×2560. Narração do ElevenLabs (voz Mário, sem emoções).

## Arquivos
- `narracao.mp3` / `voice.wav`: a narração. `words.json`: o tempo de cada palavra (uma cópia fica em `estudio/src/videos/microondas/`).
- `mix.py`: a mixagem (voz, música "Investigations" com ducking, efeitos CC0 do Freesound). Ela gera `mix.wav` em −14 LUFS.
- `render.ps1`: renderiza em blocos de 131 quadros (pula os blocos já prontos), junta tudo e põe o som. O resultado é `agua_sem_bolha.mp4`.
- `capa.jpg` e `descricao.txt`: a postagem.
- O código está em `estudio/src/videos/microondas/`: `story.ts` (tempos, câmera, desfoque), `world.ts` (cozinha, micro-ondas, rapaz, efeitos) e `overlay.tsx` (lupa, termômetro, legendas, assinatura). A composição se chama `Microondas`.

## Refazer
Mudou alguma coisa no código? Apague `estudio/out/micro/bundle` e os blocos afetados em `blocos/`. Depois rode:
```
python mix.py
powershell -ExecutionPolicy Bypass -File .\render.ps1
```
Fotos de conferência (dentro de `estudio`):
```
$env:CHROME="C:\Program Files\Google\Chrome\Application\chrome.exe"; $env:COMP="Microondas"; node scripts/bridge-stills.mjs out/micro/x_ 30,180,590 0.5
```

## Versão com o boneco de papel (06/12/2026)
- O rapaz agora é o boneco de papel recortado (`estudio/src/videos/microondas/paper.ts`), no estilo da `referencias/BIBLIOTECA-ESTILO.md`.
- Para renderizar com o boneco antigo: `--props='{\"boneco\":\"antigo\"}'`. A versão antiga está em `versao_boneco_antigo/`.
- Plano final: câmera recuada e centrada no rapaz (story.ts, plano 8).
- A capa não mudou (o quadro 60 não tem o rapaz).
