# Ivou parte 5: "o tapa-olho"

Pasta do vídeo da parte 5 da série do Ivou ("Evil Morty na vida real").

## Onde está
- [ROTEIRO.md](ROTEIRO.md): o roteiro (v3, aprovado em 07/12/2026).

## Andamento
1. Tipo de animação escolhido: 2D em mundo 3D (papel recortado), 07/12/2026. Reaproveita a lan house, a rua e o escritório da parte 4 (`projeto/estudio/src/videos/ivou4/`).
2. Pedido do dono: o vereador quer a Curva; o Ivou cria um tapa-olho tecnológico (controle à distância, escaneamento, ligação com o cérebro e conhecimento sobre tudo), que chega por uma "quebra de limites", como a do Davi.
3. Roteiro v3 aprovado em 07/12/2026 (2:46).
4. Narração gerada (voz Mário, sem emoções, eleven_v4, 2.455 créditos): `narracao_original.mp3` (167,1 s). Para o vídeo dar uns 2:45, `narracao.mp3` = a original 3% mais rápida (`ffmpeg -i narracao_original.mp3 -af atempo=1.03 narracao.mp3`, 162,3 s). `narracao_texto.txt` = texto da legenda; `narracao_voz.txt` = texto mandado pra voz ("TI" escrito "tê í"). `alinhar.py` grava `estudio/src/videos/ivou5/words.json` (446 palavras). `voice.wav` (48 kHz, não sobe) sai de `ffmpeg -i narracao.mp3 -ar 48000 voice.wav`.
5. Animação (07/12/2026): código em `projeto/estudio/src/videos/ivou5/` (`story.ts` = 30 planos e câmeras, `scene.ts` = bonecos e objetos, `world.ts` = cenários, `overlay.tsx` = encartes e legendas, `cast.ts` = elenco). O tapa-olho é desenhado em `projeto/estudio/src/videos/microondas/paper.ts` (`patch`/`patchGlow`).
   - Pedido do dono: o tapa-olho imita um tapa-olho de pirata, liso e preso por duas faixas pela cabeça, sem fio, botão ou lente à mostra. Aceso, só a costura brilha. A curva amarela no meio é o símbolo da série (a Curva) e fica.
   - Três rodadas de fotos de teste (`projeto/estudio/out/ivou5/`) e correções: câmeras que cortavam bonecos, rostos baixos demais, textos de encarte encavalados, a sombra de contato em quadrado escuro (o canvas dela precisa de fundo branco), o carro preto, o aperto de mão e a transição final.
6. Render em blocos aprovado pelo dono. Passo a passo para refazer:
   - `python sfx5.py` (efeitos em `sfx/`) e `python mix5.py` (gera `mix.wav`, -14 LUFS).
   - Fotos de teste: em `projeto/estudio`, `COMP=Ivou5 node scripts/bridge-stills.mjs out/ivou5/<nome> <quadros> 0.4` (com `CHROME` apontando pro Chrome).
   - Render: apagar `projeto/estudio/out/ivou5/bundle` se o código mudou e rodar, em `projeto/ivou-parte5`, `powershell -ExecutionPolicy Bypass -File render.ps1` (blocos de 126 quadros em `blocos/`; se cair, rodar de novo que ele pula os prontos).
   - `python juntar.py` (junta os blocos com o `mix.wav` em `ivou_parte5_tapa_olho.mp4`) e `python qa5.py` (revisão: quadros pretos/congelados, volume e um quadro por plano em `qa/`).
   - Capa: quadro 2165 sem legendas (`PROPS={"clean":true}`) salvo como `capa_base.jpg`, depois `python capa.py` (selos "IVOU · PARTE 5" e "ROBÓTICA"). `DESCRICAO.txt` = descrição e hashtags.
7. Render em blocos (07-08/12/2026, ~85 min) e revisão com `qa5.py`: 4.950 quadros (2:45), sem quadro preto ou congelado, -15,1 LUFS, pico -2,2 dB, único silêncio no 1,3 s final. Corrigido depois do render: o capacete de piloto e o texto dele saíam cortados no encarte "uma tela num olho só" (rerenderizados só os blocos `b_1008` e `b_1134`). O `juntar.py` estava gravando com o nome da parte 4: corrigido para `ivou_parte5_tapa_olho.mp4`. Vídeo, capa e descrição no Release `ivou-parte5` do GitHub.
