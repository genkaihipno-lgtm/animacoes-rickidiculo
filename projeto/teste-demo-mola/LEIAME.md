# Teste de demonstração: a mola parada no ar (13/12/2026)

Vídeo de 26 s, sem narração, feito para testar as receitas de `projeto/pesquisas/Demonstrações que despertam curiosidade.md`.
O Davi solta uma mola do alto da escada e a ponta de baixo espera cerca de 0,28 s antes de cair na cabeça do Ivou.

- **Cena:** `estudio/src/demos/molaCena.ts` (física, câmera, bonecos) e `DemoMola.tsx` (textos e lupa).
- **Som:** `python som.py` gera `mix.wav` (todo sintetizado).
- **Rascunho rápido:** `npx remotion render src/index.ts DemoMolaRascunho out/mola/r.mp4 --scale=0.35`
- **Vídeo final:** em `projeto/estudio`, `node scripts/render-blocks.mjs DemoMola out/mola/b 780 130 1.0` (cerca de 7 min), depois juntar os blocos com o `mix.wav` no ffmpeg (crf 21).
- **Resposta da pergunta final:** com a bolinha, a ponta também espera parada (filmado pelo Veritasium com Rod Cross).
- **Física:** Cross e Wheatland, 2012, arXiv 1208.4629. A mola é de brinquedo grande, com 12 cm de largura, para aparecer no celular.
