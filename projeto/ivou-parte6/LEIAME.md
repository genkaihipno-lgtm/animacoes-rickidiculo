# Ivou parte 6: "três mentiras"

- [ROTEIRO.md](ROTEIRO.md): v4, aprovado em 14/12/2026. Formato 9:16, até 3 min.
- Visuais aprovados: história em 2D no mundo 3D (usar `MundoIvou`), invenções em 2D puro ("Caderno do Ivou"), perseguição e luta em 2.5D a 60 quadros.

## Andamento
1. Narração (voz Mário, eleven_v4, com emoções, 1.306 créditos): `narracao_voz.txt` é o texto mandado pra voz; `narracao_texto.txt`, o da legenda.
   - `narracao_original.mp3` (138,4 s) dizia "Senha nova" soando como "Sem a nova". O trecho foi regravado (`narracao_trecho.mp3`) como "Depois, ele trocou a senha e tampou a lente", e `emendar.py` juntou tudo em `narracao.mp3` (141,4 s).
   - `alinhar.py` grava `estudio/src/videos/ivou6/words.json` (405 palavras com o tempo). `voice.wav` (48 kHz) e `voice16k.wav` saem do `narracao.mp3` pelo ffmpeg e não sobem.
   - O vídeo fica com uns 2 min 40 s, contando uns 19 s de ação sem fala (abrir espaço na fala na hora da montagem).
2. Falta: ampliar o mundo, animação, sons (`projeto/sons/`), prévia, render, capa e descrição.
