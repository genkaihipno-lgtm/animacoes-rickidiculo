# Montagem, render, áudio e controle de qualidade (mini curso de 15/12/2026)

Curso inteiro, com fontes: `projeto/pesquisas/Mini curso de animação 2D, 2.5D e 3D.md` (módulos 8 a 10). "(a calibrar)" = ajustar nos vídeos já aprovados antes de valer como reprovação.

## 1. Montagem (Murch e continuidade)
- Ordem do que sacrificar num corte: emoção 51% > história 23% > ritmo 10% > olhar 7% > plano da tela 5% > espaço 3D 4%.
- **180°:** cada cena tem a linha anotada (ex.: herói pela esquerda). Cruzar só com a câmera passando em movimento contínuo.
- **30°:** corte entre planos do mesmo boneco = giro ≥ 30° E outro tamanho de plano. Senão, movimento contínuo.
- Corte na ação: o plano A vai até o golpe começar, o B mostra o golpe chegando.
- Trilha do olhar: onde o olho estava no fim do plano A é onde a coisa importante está no começo do B (< ~20% da largura).
- Som do lugar novo começa 10 a 15 q antes do corte (J-cut). Corte seco é o padrão; dissolve = tempo passando.
- Plano geral de 1 a 2 s ao entrar num lugar novo; reação de 0,5 a 1 s para vender a emoção.
- **Antes de animar:** color script de 8 a 12 miniaturas (primeiro em cinza) e animatic com o ritmo.

## 2. Render e entrega
1. **Blocos sem áudio** (`--muted`), parâmetros idênticos, emenda com concat `-c copy`. Conferir: total de quadros = soma dos blocos, `r_frame_rate` = `avg_frame_rate` = 60/1.
2. **Áudio numa trilha única** (WAV 48 kHz): voz → efeitos → música com ducking de ~12 dB (música 18 a 25 dB abaixo da voz) → `loudnorm=I=-14:TP=-1.5:LRA=11` em duas passagens. Mux final `-c:v copy -c:a aac -b:a 320k -movflags +faststart`.
3. **Cor:** conversão real para BT.709 (`--color-space=bt709` no Remotion ≥ 4.0.83, ou `scale=out_color_matrix=bt709`), não só etiqueta. Conferir no `ffprobe` color_space/primaries/transfer = bt709.
4. Master: `libx264 -profile:v high -pix_fmt yuv420p -g 30 -keyint_min 30 -sc_threshold 0 -bf 2 -flags +cgop -r 60`.
5. TikTok e Reels: 1080x1920 (eles reduzem de qualquer jeito). 1440x2560 só para o YouTube e só se renderizado assim, nunca ampliado.
6. **Banding** (céu, aura, luz suave): grão de ±1 a 2 níveis (de 255) trocado a cada 1 ou 2 quadros antes do encode.
7. Fade de 5 a 10 ms em toda emenda de áudio. O som do impacto cai no quadro do contato; se errar, 1 a 2 q depois, nunca antes (som adiantado se percebe a partir de 45 ms, atrasado só a partir de 125 ms).
8. Room tone baixo por lugar (nunca silêncio digital). Impacto em três camadas: estalo + corpo grave + cauda.
9. Prévia em 540x960 para ritmo e sincronia; render cheio só do que foi aprovado.

## 3. Controle de qualidade: medir em vez de olhar
- **Princípio:** medir os dados da cena é mais certeiro que medir pixels. Toda composição nova deve exportar um JSON por quadro (ossos no mundo, objetos, abertura da boca, câmera, textos, cortes).
- Testes no JSON: pé deslizando (velocidade do pé com altura < 2% da altura do boneco), pé no ar (±1 px), salto de pose (pico > 5× a mediana), atravessar móvel (cápsulas × caixas), objeto solto da mão (> 1 a 2 px), pose não lida (< 15 q), segmento linear, twinning, olhar morto, boca × RMS da voz.
- Testes no MP4 (ffmpeg): `blackdetect=d=0.01:pic_th=0.95:pix_th=0.08` · `freezedetect=n=0.003:d=0.25` · `mpdecimate` (duplicados) · `scdet` (corte que não está no roteiro = bug) · SSIM e média Lab na emenda de cada bloco · contagem de pixels do boneco (sumiu 1 quadro?) · `ebur128` (salto > 3 LU entre cenas) · derivada do WAV perto dos cortes (estalos).
- **Clarões (ITU-R BT.1702):** nunca mais de 3 clarões grandes (> 1/4 da tela) por segundo; clarões grandes espaçados por ≥ 10 quadros; nunca vermelho saturado piscando (R/(R+G+B) ≥ 0,8) em área grande; evitar preto ↔ branco puro. Vale para lutas, auras e cortes rápidos.
- **Revisão por quadros seguidos:** em cada ponto suspeito, impacto, contato pé-chão e emenda de bloco, uma tira de 12 quadros seguidos (`-ss T -vf "scale=360:-1,tile=6x2" -frames:v 1`). A folha de 1 quadro por segundo serve só para continuidade, enquadramento e legenda.
- Ferramentas de olho: onion skin `tmix=frames=8` (arcos, deslizamento), `tblend=all_mode=difference` (parado, z-fighting, tremor de linha), `hflip` (assimetria), `format=gray` (valor), tudo reduzido a ~360 px (tamanho real do celular).
- Cada achado vira **código, tempo, gravidade (precisa corrigir / só aviso) e correção**. Essa lista é a "revisão descrita em frases" da regra 13.

## 4. O que ainda é palpite
Não há métrica padronizada de "flutuando" ou twinning; não há zona segura nem volume oficial do TikTok; o detector caseiro de clarões não substitui um analisador profissional (Harding/PEAT).

## 5. As ferramentas prontas (16/12/2026)
- **Render:** sempre `--color-space=bt709` (testado: sai yuv420p, faixa de TV, BT.709) e `--muted` nos blocos.
- `python estudio/scripts/montar-master.py <blocos> <mix.wav> <saida.mp4> --quadros N [--celular saida_1080.mp4]`: confere os blocos (formato igual, 60/1, sem áudio, soma de quadros), normaliza o áudio em duas passagens (−14 LUFS, −1,5 dBTP, AAC 320k 48 kHz), junta sem recomprimir quando o bloco já é BT.709 (senão converte a cor de verdade, uma vez), GOP 30, faststart, e confere o resultado (cor, quadros, duração do áudio = do vídeo).
- `python estudio/scripts/checar-video.py <video.mp4> --bloco 240 [--cortes t1,t2]`: lista com código, tempo, gravidade e correção (cor, taxa variável, quadro preto, repetido, salto fora dos cortes, 15+ quadros parados, emenda de bloco, clarões BT.1702, vermelho piscando, volume, pico, estalo, salto de volume) e tira de 12 quadros seguidos de cada ponto. Os limiares são de partida.
- `python estudio/scripts/tiras.py <video.mp4> t1 t2 ... [--modo normal|fantasma|diferenca|cinza|espelho]`: tiras de 12 quadros seguidos a 360 px.
- **No boneco 2.5D:** `sombra25(g, C, tela, chao, { cor: "<cor escura do chão>", luz: [x, z] })` acrescenta a sombra projetada achatada (sem o 4º argumento fica igual aos vídeos antigos); no `lutador25`, `ex.sombra`. **Grão:** `<Grao />` (`bonecos/Grao.tsx`) como último filho da composição, por cima do mundo e do boneco.
- Recomprimir bloco antigo (sem `--color-space=bt709`) é lento: ~1,7 min por segundo de vídeo em 1440p no notebook (testado em 16/12). Por isso, renderizar já em BT.709 e juntar sem recomprimir.
- Primeira rodada na parte 6 do Ivou (4 min): achou a cor em BT.601 de faixa cheia e **o teto da padaria piscando** (faixa escura do alto trocando de quadro em quadro, perto de 28 s e 32 s), que ninguém tinha visto.

## 6. Ficha por quadro (16/12/2026): checar a animação nos dados, sem render
- Cada vídeo novo tem um `src/videos/<video>/ficha.ts` que exporta `gerar(): Ficha` (formato em `src/qc/ficha.ts`): ossos de cada ator no mundo (`ossos25`), olhar, boca, objetos, câmera, as **caixas** dos móveis, os **eventos** de pega/solta e os cortes. Modelo: `src/videos/teste25tudo/ficha.ts`.
- `node scripts/ficha.mjs <ficha.ts> <ficha.json>` (meio segundo) e `python scripts/checar-ficha.py <ficha.json>` (~30 s).
- Códigos: PE-DESLIZA (pé apoiado a mais de 0,2 m/s com altura < 8 mm), PE-AR, PE-AFUNDA, POP (pico de 1 quadro; pouso e saída do pé não contam), TELEPORTE, OBJ-PULA, OBJ-LONGE (mão a mais de 6 cm do objeto no pega/solta), INTERSEC (membro dentro de móvel/parede), ATRAVESSA (gente com gente), POSE-CURTA (< 15 q), SEM-EASE, LINEAR, TWIN, OLHAR-MORTO (> 2,5 s), AUD-SINC (boca × voz, quando a ficha tem `voz`). Câmera, montagem e texto (CAM-, MONT-, TXT-): ver `edicao-cor-design.md`, "Já em código".
- Rodar **a cada mudança de animação**, antes de qualquer render: no teste da lan house ela achou, em segundos, 7 erros que eu não tinha visto nas fotos (abaixo). Conferir no vídeo só os pontos que ela listar, com `tiras.py`.
- Primeiros achados (teste 2.5D da lan): os dois pés no ar no 1º passo (largada sem meio passo); tranco nos braços quando a caminhada acaba; pé saindo e pousando a toda (`sin` puro); a respiração empurrando `y` acima de 0 e os pés pulando junto (o "no ar" do esqueleto); joelho estalando com a perna 99,8% esticada; mão parando a 7 cm do celular; antebraço entrando no tampo. Corrigir um erro pode criar outro: rodar de novo depois de cada correção.
- **A ficha também roda o próprio desenho (16/12/2026):** com `instalarNavegadorFalso()` + `ctxFalso()` (src/qc/ctxFalso.ts) e `ligarRegistro()`/`desligarRegistro()` (src/qc/registro.ts) em volta do `boneco25`, ela grava a ordem em que cada peça foi pintada (pernas, tronco, braços, cabeça), a caixa de cada uma na tela e o ponto 3D/2D onde o objeto foi desenhado na mão. Checagens novas: **ANIM-CAMADA** (mão atrás do tronco pintada por cima, ou o contrário) e **ANIM-OBJ-TELA** (objeto pula na tela), e o ANIM-OBJ-LONGE passou a medir a troca de lugar do objeto entre a mesa e a pegada desenhada. Modelo: `src/videos/teste25tudo/ficha.ts`. A ficha leva ~12 s com o desenho.
- Achados no teste da lan: o celular era desenhado no lugar de SOLTAR por 2 quadros antes de ser pego (condição `T < 6` contra a pega em 6,02); a mão do Ivou ficava atrás das costas e era pintada por cima delas por 85 quadros; a pegada desenhada ficava 3 a 5 cm fora do celular da mesa (o `sobe: 22` do NA_MAO serve para segurar na frente do rosto, não para pegar na mesa). Regra: **a condição de tempo de todo objeto vem de UMA constante** (`T_PEGA`, `T_SOLTA`), usada pela cena e pela ficha.
