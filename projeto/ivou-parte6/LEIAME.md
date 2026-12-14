# Ivou parte 6: "três mentiras"

- [ROTEIRO.md](ROTEIRO.md): v4, aprovado em 14/12/2026. Formato 9:16, até 3 min.
- Visuais aprovados: história em 2D no mundo 3D (usar `MundoIvou`), invenções em 2D puro ("Caderno do Ivou"), perseguição e luta em 2.5D a 60 quadros.

## Andamento
1. Narração (voz Mário, eleven_v4, com emoções, 1.306 créditos): `narracao_voz.txt` é o texto mandado pra voz; `narracao_texto.txt`, o da legenda.
   - `narracao_original.mp3` (138,4 s) dizia "Senha nova" soando como "Sem a nova". O trecho foi regravado (`narracao_trecho.mp3`) como "Depois, ele trocou a senha e tampou a lente", e `emendar.py` juntou tudo em `narracao.mp3` (141,4 s).
   - `alinhar.py` grava `estudio/src/videos/ivou6/words.json` (405 palavras com o tempo). `voice.wav` (48 kHz) e `voice16k.wav` saem do `narracao.mp3` pelo ffmpeg e não sobem.
   - O vídeo fica com uns 2 min 40 s, contando uns 19 s de ação sem fala (abrir espaço na fala na hora da montagem).
2. Animação (`estudio/src/videos/ivou6/`): `historia.ts` (2D no mundo 3D), `caderno.ts` (Caderno em 2D), `luta.ts` (perseguição e luta em 2.5D), `cenas.ts` (ordem), `nucleo.ts` (ferramentas e legenda), `elenco.ts` (seguranças). Composição **Ivou6**: 9.630 quadros a 60 por segundo (160,5 s).
   - Fotos: em `projeto/estudio`, `bash scripts/fotos6.sh nome "4.2,58.5" 6 0.4`. Revisão rápida sem o 3D: composição `Ivou6Folha`.
   - O look de quem luta passa por `look25()`; sem isso o boneco 2.5D perde tapa-olho, terno e expressão.
3. Som: `python mix6.py` (copie antes `sfx/` da parte 5). `conf_voz.py` transcreve a mix e confere a voz com a legenda.
4. Render: `render.ps1` (blocos de 240 quadros, pula os prontos), depois `juntar.py`. Capa: `capa.py`. Descrição: `DESCRICAO.txt`.
   - Capa: a base é a cena de 83,2 s sem legenda (`PROPS='{"capa":true,"ts":[83.2]}'`) e os rostos vêm de 26, 28 e 31 s.

## Entregue em 14/12/2026
Release `ivou-parte6` do GitHub: vídeo 1440x2560 a 60 quadros (9.630 quadros, 160,5 s), versão leve para celular, capa e descrição. Conferência: nenhum quadro parado na abertura, na corrida e na luta; som em -15,4 LUFS com pico de -2,2 dB.
