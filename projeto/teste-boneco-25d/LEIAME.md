# Teste do boneco 2.5D (12/12/2026): Ivou gira e dá um soco na câmera (7,5 s)

Pedido do dono: "e se os personagens fossem 2.5D?". Continua papel recortado, mas com esqueleto 3D. Ele viu o teste do Ivou e pediu o Davi também (13/12/2026, seção no fim).

## Onde está (em `projeto/estudio/src/bonecos/`)
- `papel25.ts`: o boneco (`POSE0`, `animar25`, `esqueleto`, `boneco25`, `sombra25`). O `paper.ts` antigo não mudou.
- `giro25Cena.ts`: a cena (câmera, trechos de movimento e efeitos). `Giro25.tsx`: composições `Giro25` (vídeo), `Giro25Movimento` (quadros seguidos, PROPS `{"de":120,"n":35}`) e `Folha25` (o boneco em volta toda e poses).
- `MundoFundo` em `LutaScifi.tsx`: o mundo do Ivou com câmera e horário escolhidos, para reaproveitar.

## Renderizar de novo (em `projeto/estudio`)
1. `node scripts/render-blocks.mjs Giro25 out/giro25/blocos 225 75 1.0` (uns 3 min; apague os blocos que mudaram).
2. `python som.py` nesta pasta gera `mix.wav`; juntar com `ffmpeg -f concat`.

## Como funciona
- Membro = contorno em volta de dois círculos projetados (encurta sozinho quando aponta para a câmera). Tronco = fatias elípticas numa coluna que torce. Cabeça = bola, com rosto, cabelo e orelhas colados nela. A mão tem palma, 4 dedos e polegar em 3D, abre e fecha de 0 a 1.
- Ordem das peças pela distância até a câmera. O braço ganha 0,15 m de vantagem, senão a manga entra na camisa de frente.
- Pose só com números: cada parte passa por uma mola (bacia, peito, mãos, cabeça).
- Soco na câmera: câmera chega perto e abre a lente (fov 60 → 74) e a mão cresce 1,6x. O alvo da mão é no espaço do PEITO: com torção de +46°, "para a câmera" é (para fora 176, para a frente 236).

## Erros já corrigidos
- Cabeça vista de baixo ficava careca (o raio do cabelo começava fora dele). Bacia desenhada por cima das pernas parecia fralda.

## Falta
- Cabelos: só "curto" e "cachos". Jaqueta, óculos, saia e tapa-olho ainda não. Objetos na mão também não.
- As ações da biblioteca antiga (`acoesPlus.ts`) não servem direto: a pose aqui é outra.

## Davi e Ivou juntos (13/12/2026, 8 s)
- Cena em `bonecos/dupla25Cena.ts`, composição `Dupla25` (240 quadros): o Davi se espreguiça girando, o Ivou cai do pulo e soca, o Davi desvia para trás em câmera lenta com a câmera dando meia volta, peteleco na testa, Davi dá de ombros.
- Render: `node scripts/render-blocks.mjs Dupla25 out/giro25/dupla 240 60 1.0` (uns 4 min) e `python som.py dupla` (gera `mix-dupla.wav`). Folha do Davi: `Folha25` com PROPS `{"quem":"davi"}`; quadros seguidos: `Giro25Movimento` com `{"cena":"dupla","de":110,"n":24}`.
- Novo no boneco: cachos (bolinhas presas na cabeça, giram junto), bermuda, chinelo, estampa, braço biônico e emissor do peito.
- **Câmera lenta:** a atuação é escrita no tempo da ação e `tempo(f)` diz a que velocidade ela anda (10% no desvio). A câmera continua em tempo normal, e poeira parada no ar mostra o giro.
- **Lado da volta da câmera:** passar por trás de quem DESVIA (o punho vem para a câmera). Por trás de quem soca, as costas dele tapam tudo.
- **Dois em 9:16:** de perfil precisam de uns 4,5 m de distância com lente 38-40; no fim, câmera na diagonal com um mais ao fundo.
- Erros corrigidos: o soco passava pelo rosto (abaixar mais quem desvia E subir o punho); o braço do soco atravessava o outro quando ele levantava (recolher antes); tronco apontado para a câmera virava uma caixa (agora usa o contorno de todas as fatias).
