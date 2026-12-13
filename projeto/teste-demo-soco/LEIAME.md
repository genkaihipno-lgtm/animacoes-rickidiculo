# Teste de demonstração explicada: o soco na parede (13/12/2026)

Vídeo de 30 s, sem narração: o Ivou soca a parede, a câmera entra na mão e quatro passos mostram por que o osso quebra.

- **Cena:** `estudio/src/demos/socoCena.ts` (tempos, câmera, mão em raio X, comparação) e `DemoSoco.tsx` (frases).
- **Som:** `python som.py` gera `mix.wav` (todo sintetizado).
- **Vídeo final:** em `projeto/estudio`, `node scripts/render-blocks.mjs DemoSoco out/soco/b 900 150 1.0`, depois juntar os blocos com o `mix.wav` no ffmpeg (crf 21).
- **Resposta da pergunta final:** a luva faz a mão parar mais devagar, e isso diminui o pico de força no osso (não zera o risco).
- **Fontes e simplificações:** seção 5 de `projeto/pesquisas/Demonstrações explicadas passo a passo.md`.
