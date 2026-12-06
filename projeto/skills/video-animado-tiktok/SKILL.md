---
name: "video-animado-tiktok"
description: "Use para criar vídeos animados de TikTok no estilo 'E se X na vida real?' (série em partes): roteiro, animação, efeitos, mixagem com narração, capa, descrição e hashtags."
---

# Vídeo animado para TikTok — fluxo completo

Formato de referência: vídeo viral 2.5D (personagens 2D chapados em cenários com profundidade), 60–80 s, vertical 1080×1920, um corte a cada ~2–3 s, legendas de 1 a 3 palavras, série com gancho para a próxima parte.

## 0. Antes de começar: checar o que falta e perguntar
Antes de produzir, liste o que você tem e o que falta, e pergunte ao usuário só o que for necessário:
- Premissa do episódio (ou se é continuação: qual parte).
- Narração: o usuário grava no ElevenLabs (voz "Mário - Excited, Constant and Cheerful"). Sem o áudio, faça roteiro e animação provisória e peça o arquivo.
- Cidade/ambientação (identidade local ajuda o vídeo; não presuma a cidade sem confirmar).
- Nome do protagonista, se for personagem recorrente da série.
Não pergunte o que dá para decidir sozinho (paleta, enquadramento, efeitos).

## 1. Roteiro (doc)
**Sempre mostrar o roteiro completo ao usuário e esperar a aprovação antes de gerar narração, animação ou capa.** Todo vídeo mostra o Lado A (prós) primeiro e o Lado B (contras) no mesmo nível, depois as consequências sem dizer qual lado é o certo, e termina com uma pergunta aberta para o público pensar por conta própria (detalhes na skill roteiro-viral, seção 1b). Os lados são só estrutura interna: no vídeo nada de rótulos "lado A/B", "prós/contras" ou placar "ganhou/perdeu"; a virada é um "Mas..." natural na narração. O selo da capa segue o tema do vídeo (ex.: PSICOLOGIA), não "CIÊNCIA REAL" para tudo. Revisar sempre em detalhes antes de enviar, incluindo personagem atravessando móvel.
Estrutura que funciona:
1. Gancho (0–6 s): premissa absurda já em ação.
2. Problema físico com números reais na tela.
3. Quase desastre + humor de bairro.
4. Três tentativas de ganhar dinheiro: misturar fracasso e sucesso, cada uma com conta real e reviravolta.
5. Cliffhanger com proposta grande + "segue aí pra parte N".
Antes de escrever, siga também a skill `roteiro-viral` (modelo "parte de série"). Pontos-chave:
- Orçamento de palavras da voz Mário (~2,67 palavras/s com pausas): parte de 75 s ≈ 190-200 palavras, 90 s ≈ 230-240,
  95 s ≈ 250. Na parte 5, 288 palavras viraram 108 s e foi preciso cortar pausas e acelerar 8%.
- Abrir pelo resultado do cliffhanger anterior + "Parte N" na tela; depois a frase fixa "Davi, 19 anos, Fortaleza. Acordou
  com a inteligência do Rick." (cada parte precisa funcionar para quem nunca viu as outras).
- Ciência: dizer o equívoco em voz alta antes de corrigir; tentativa caseira falha → tentativa séria funciona com custo.
- Mini-payoff: a pergunta da parte é respondida antes do cliffhanger. CTA no meio ou na legenda, nunca no último segundo.
- Partes com 61 s ou mais (Recompensas do TikTok só pagam a partir de 60 s).
Checar todos os números na web e listar fontes. Marcar o que é ficção.
Personagens de terceiros (ex.: Rick) só na narração; na tela, tudo original (sem jaleco, cabelo azul, arma de portal etc.). Sem marcas reais.
Entregar roteiro (uma frase por plano) + decupagem (tempo, narração, cena, câmera, infográfico, cor da legenda: amarelo = informação, vermelho = número/perigo/punchline).

## 2. Animação
- Motor em Python + PIL + numpy + ffmpeg (funciona com ou sem rede). Mundo 1440x2560, câmera recorta e reduz para
  1080x1920; desenhar o mundo em modo RGB com ImageDraw(..., "RGBA") para as transparências misturarem (em imagem RGBA o
  desenho semitransparente substitui em vez de misturar).
- Personagens com os pés na altura de ~70% da tela (cabeça perto de 40%): nunca atrás da faixa de baixo do TikTok.
- Motor: canvas com câmera (zoom/pan/tremida) aplicada a todas as coordenadas, desenho em 2× e redução LANCZOS, ImageDraw em modo RGBA para transparências.
- Personagem (padrão v2, projeto de referência em /home/claude/ivou1/scenes.py, funções person/draw_head/draw_arm): ~4 cabeças de altura, pescoço, camiseta afinando na cintura com sombra num lado, gola V, manga curta, mão com polegar, calça com dobra no joelho, tênis com sola branca, rosto com olhos de branco+íris+brilho, sobrancelha que muda com a expressão, nariz, orelha e sombra suave na bochecha; cabelo com volume e reflexo, nunca cobrindo os olhos. Bonecos de bolinha simples o usuário acha "de desenhista iniciante".
- Braços: braço aberto para fora é desenhado ATRÁS do tronco; braço que cruza o corpo, na frente. Nunca a pose "L" (braço pra cima e antebraço caindo): use poses prontas — mão no queixo (armR=-35, elR=-145), mão na cabeça de susto (armR=160, elR=50), apontando (armR=100, elR=-15), alcançando objeto (armR=60, elR=-30). Gerar uma folha com as poses antes de usar.
- Abertura que mostra o lugar: se a frase diz "acordou", o primeiro plano mostra a cama inteira (cabeceira, travesseiro, coberta) antes de qualquer close; quando ele senta, cobrir as pernas com a frente do colchão.
- Não cabe na tela? Resolva com a câmera (afastar, panorâmica, mudar o ângulo, dividir em dois planos), nunca deixando cortado.
- Checagem automática de enquadramento (obrigatória antes do render): todo desenho importante registra sua caixa (reg(nome, x0, y0, x1, y1, tipo)); a câmera guarda o recorte; um script (qa.py) roda o vídeo de 5 em 5 quadros e lista cabeça cortada, cabeça abaixo de 70% ou sob a legenda (54,5-60,5%), corpo cortado na lateral e objeto saindo do quadro. Corrigir até dar zero. Câmera com camf(z, x, y_cabeça, fração): põe o rosto na altura pedida e aumenta o zoom sozinha sem passar da borda do mundo (mantendo o movimento).
- Área segura do TikTok: legendas e textos importantes (números, HUD, etiquetas) sempre entre 10% e 62% da altura da tela. Os 30% de baixo ficam atrás do nome e da descrição, e a faixa direita (x > 86%, de 45% a 90% da altura) fica atrás dos ícones. Largura máxima da legenda: 76% da tela. Antes de renderizar, gerar uma prévia com essas zonas pintadas de vermelho e conferir.
- Câmera sempre em movimento (push-in lento por padrão). Infográficos dentro da cena (contadores, réguas, HUD). Rimas visuais entre começo e fim.
- Uma função por cena; renderizar cada cena num .mp4 (libx264 veryfast crf 18, 30 fps) e juntar com concat -c copy.
- Antes do render completo, gerar folhas de contato com os momentos mais cheios e conferir rostos, legendas e sobreposições.

## 2b. Efeitos de luz e partículas (vfx.py, sempre)
- Sprites CC0 do Kenney Particle Pack em /home/claude/assets/kenney_particles (clonado de github.com/Calinou/kenney-particle-pack): estrela, faísca, fumaça, luz, janela (luz de lua), flare, slash, magic, trace.
- Por quadro, em espaço de tela: brilho (bloom) só no que é luz de verdade (pela luminância média e pouco nos brancos, senão a tela do celular estoura e a calça amarela brilha), correção de cor (sombra fria, alta quente), poeira no ar nas cenas noturnas, faíscas nos olhos quando o poder acende (posição da cabeça vem do registro de caixas), explosão de faíscas e aberração cromática de 2 quadros nos impactos, fumaça depois do quadro de impacto, flare no anel/globo.
- Conferir em fotos se nada ficou lavado/ilegível antes do render.

## 3. Efeitos sonoros e música
Sem bancos de som: sintetizar com numpy/scipy (whoosh em todo corte, clique leve a cada troca de legenda, estrondos, faíscas, glitch, tique-taque, riser, cha-ching, notificação, trilha de fundo ~100 BPM em tom menor). Silenciar a trilha nos momentos de impacto. Gerar música e efeitos em faixas separadas.

## 4. Sincronizar com a narração
- Com faster-whisper instalado (modelo small; decodificar o áudio com ffmpeg para 16 kHz e passar como array numpy):
  tempos por palavra. Cortar pausas maiores que ~0,32 s, acelerar até ~8-10% e remapear os tempos das palavras. Cada plano
  começa na 1ª palavra da frase dele; legendas distribuídas proporcionalmente dentro da fala do plano.
- Sem transcrição automática: alinhar pelas pausas (ffmpeg silencedetect -38 dB, d=0.1) com programação dinâmica, comparando com o tamanho esperado de cada frase (número de letras). Conferir que a duração de cada frase bate com o esperado.
- Narração pelo conector do ElevenLabs: o áudio fica em elevenlabsusercontent.com (precisa estar liberado na rede);
  gerar sai em 2 versões e gasta ~2x os caracteres do texto (plano gratuito: 10.000/mês). Avisar o custo antes.
- Conferir no fim com ffmpeg freezedetect (n=0.001, d=0.5): todo trecho parado precisa de movimento de câmera.
- Se a voz ficar mais longa que o vídeo: acelerar até ~10% (atempo, sem mudar o tom) e esticar as cenas com mapeamento de tempo; pôr âncoras nos momentos-chave (cortes, carimbos, números) usando as pausas internas das frases. Se for muito mais longa, oferecer estender com mais exemplos.
- Legendas distribuídas só no tempo de fala de cada cena.

## 5. Mixagem (voz clara e confortável)
Voz: atempo, highpass 80 Hz, -2 dB em 250 Hz, +2,5 dB em 3,5 kHz, compressor 3:1, loudnorm -16 LUFS.
Música: loudnorm -31 LUFS + sidechaincompress com a voz (ducking).
Efeitos: loudnorm -27 LUFS.
Meta: voz ~10 dB acima do fundo. Final: alimiter + loudnorm -14 LUFS, pico -1,5 dBTP (padrão TikTok/Reels). Medir com ebur128 e conferir.

Sem cortes de áudio (o usuário percebe e reclama):
- Não encurtar pausas curtas nem acelerar a voz; só pausas maiores que 0,75 s viram 0,5 s, com fade de 40 ms.
- A música vai até o fim (parte final mais calma, sem bateria) e some com fade de ~1,2 s; abaixar nos impactos com rampa, nunca zerar. Pad sem buracos entre compassos.
- Ruído de ambiente bem baixo por baixo de tudo, para pausa nunca virar silêncio digital.
- Volume final em duas passadas (loudnorm com linear=true), nunca o loudnorm dinâmico de uma passada (ele "bombeia" antes de um impacto e parece corte).
- Conferir no arquivo final: nenhuma queda > 14 dB entre janelas de 50 ms e nível mínimo acima de -40 dB.

## 5b. Assinatura (sempre)
Queimar no vídeo final a marca "@Rickidiculo" contra roubo: fonte condensada bold ~42 px, branco com ~40% de opacidade e contorno escuro leve, alinhada à esquerda em x ≈ 48, y ≈ 1300 (68% da altura): abaixo das legendas e acima da descrição do TikTok. Fazer como PNG transparente + overlay no ffmpeg (áudio com -c:a copy).

## 5c. Revisão antes de enviar (sempre)
Assistir o vídeo pronto em folhas de meio em meio segundo, rodar a checagem de enquadramento, congelamento/preto e quedas de áudio, e escrever a revisão plano a plano em frases (o que foi visto, o que estava errado e como foi corrigido). Achou erro: volta, corrige e renderiza de novo antes de mandar.

## 6. Pacote de postagem (sempre entregar)
- Capa 1080×1920, no padrão das que mais deram views no perfil (dez/2026: 111 mil, 30,2 mil e 8,1 mil x 1,5 mil, 1,6 mil e 255; views também dependem da ordem da série e do algoritmo, então é correlação e não prova):
  - **Texto em cima (y ~300-850):** linha pequena branca + 1 palavra-chave ENORME amarela (~280 px) + linha pequena branca, com contorno preto grosso; depois o selo vermelho "CIÊNCIA REAL" (ou "NA VIDA REAL"). Folga extra acima da palavra grande para o til/acento não bater na linha de cima.
  - **Frase-afirmação concreta e absurda** ("ELE FABRICOU ENERGIA NEGATIVA", "ELE PEGOU UM ESPIÃO") ou número + pergunta ("1 BILHÃO PRA ROUBAR UM COFRE?"). Funciona sozinha para quem nunca viu a série.
  - **Nada de "PARTE N" grande** nem frase que só faz sentido para quem viu as outras partes; a parte vai na descrição.
  - **Rosto do protagonista grande e centralizado** (cabeça ~40-45% da largura, centro em y ~1100-1250), olhos brilhando (o "superpoder"), expressão forte (choque, determinação).
  - **Fundo escuro de alto contraste** com anéis/brilho radial atrás da cabeça e **um objeto brilhante** ligado à promessa (bilhete, energia, espião de olhos vermelhos), dentro do recorte.
  - **Grid do perfil = recorte 3:4 central (y 240-1680), visto a ~1/3 da largura:** gerar prévia 360×480 e conferir que texto, rosto e objeto leem nesse tamanho.
  - Lembrar o usuário de **escolher a capa ao postar**: sem isso o grid e o rascunho mostram o 1º quadro do vídeo. Por isso o 1º quadro também deve ter algo forte (nunca tela/papel vazio).
- Descrição: 1 linha de gancho em forma de pergunta + chamada para comentar + aviso de série ("Parte 2 amanhã/segue pra não perder").
- No máximo 5 hashtags (limite do usuário), misturando amplas e de nicho; dizer que são perenes e que vale conferir as em alta no app na hora de postar.