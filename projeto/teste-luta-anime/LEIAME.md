# Teste: luta no jeito do anime (13/12/2026)

8,2 segundos (246 quadros, 30 por segundo). O Caíque desperta, desvia da chuva de socos do Ivou, segura um deles e devolve. Personagens originais, no campinho do mundo do Ivou.

O que está sendo testado: anatomia nova (braço, punho e mão numa forma só), aura, impacto em camadas, câmera de luta e contato de verdade.

## Renderizar de novo
Dentro de `projeto/estudio`:

1. `node scripts/render-blocks.mjs LutaAnime25 out/luta 246 41 1.0`
2. `python ../teste-luta-anime/som.py out/luta/som.wav`
3. Juntar os blocos e o som com o ffmpeg.

Para revisar o movimento quadro a quadro: composição `LutaAnimeMovimento`, com `{"de":0,"n":72,"passo":1}`.

Cena: `src/bonecos/lutaAnimeCena.ts`. Guia: `projeto/pesquisas/Anatomia e lutas do anime (ref6).md`.
