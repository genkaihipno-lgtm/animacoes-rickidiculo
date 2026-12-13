# Teste do boneco 2.5D (12/12/2026): Ivou gira e dá um soco na câmera (7,5 s)

Pedido do dono: "e se os personagens fossem 2.5D?". Continua papel recortado, mas com esqueleto 3D. Estado: **teste, esperando a opinião dele**.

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
- Só existe o cabelo "curto"; acessórios (jaqueta, óculos, saia, tapa-olho) ainda não. Objetos na mão também não.
- As ações da biblioteca antiga (`acoesPlus.ts`) não servem direto: a pose aqui é outra.
