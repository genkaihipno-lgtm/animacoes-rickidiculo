# Biblioteca de estilo: as 4 referências (analisadas em 06/12/2026)

> Lutas de ficção científica (ref5, dez/2026): ver `LUTAS-SCIFI-REF5.md`.

Material de **estudo**. Daqui só saem técnicas: nunca copiar os personagens, nomes, histórias, o poder de ninguém, o
"@" do outro canal ou as cenas. No vídeo, a assinatura é sempre **@Rickidiculo**.

## Onde está cada coisa
- `videos/ref1..4.mp4`: cópias locais dos 4 vídeos (1080×1920, 30 fps; 116, 143, 147 e 123 s).
- `refN/quadros.csv`: medição de **cada quadro** (15.876 no total). Colunas:
  - luz média e luz dos 5 % mais escuros e mais claros;
  - croma (saturação);
  - "quente" (amarelado ou azulado);
  - salto de histograma (corte);
  - movimento da imagem;
  - pan, tilt, zoom e giro da câmera, medidos por fluxo óptico.
- `refN/planos.json` + `refN/PLANOS.md`: os 388 planos detectados. Cada um tem início, duração, câmera, luz, cor e a fala daquele trecho.
- `refN/chaves/`: 3 quadros por plano (início, meio e fim). `refN/folhas/`: folhas de contato.
- `refN/narracao.json`: transcrição com o tempo de cada palavra. `refN/paleta.png/json`: 16 cores dominantes.
- `estudo_rostos.jpg`: 10 closes em resolução cheia, para estudar como o boneco é construído.
- `scripts/`: os scripts que geraram tudo isso. Para medir um vídeo novo: `python -I scripts/analisa.py <video> <pasta>`.

---

## 1. Números gerais (medidos)
| | ref1 | ref2 | ref3 | ref4 |
|---|---|---|---|---|
| duração | 116 s | 143 s | 147 s | 123 s |
| planos | 82 | 91 | 130 | 85 |
| plano mediano | 0,98 s | 1,50 s | 0,97 s | 1,17 s |
| luz mediana (0-1) | 0,25 | 0,33 | 0,39 | 0,44 |
| pretos (luz dos 5 % mais escuros) | 0,08 | 0,13 | 0,15 | 0,17 |
| croma mediano | 26 | 21 | 27 | 23 |
| quente (b) | −19 (azul) | +1 | −6 | +5 |
| quadros parados | 12 % | 12 % | 8 % | 14 % |
| volume do áudio | −14,2 LUFS | −14,0 | −14,0 | −14,0 |

Duração dos planos, somando os 4 vídeos:

| duração | menos de 0,5 s | 0,5–1 s | 1–1,5 s | 1,5–2 s | 2–3 s | 3–5 s | mais de 5 s |
|---|---|---|---|---|---|---|---|
| planos | 89 | 87 | 67 | 58 | 56 | 25 | 6 |

Quase metade dos planos dura menos de 1 s. Os de menos de 0,5 s são quadros de impacto, flashes e insertos.

**Câmera, contando os 388 planos:** a câmera aparece parada ou quase parada em 187 planos. Mesmo esses têm, quase sempre, um deslize lento abaixo do limite de detecção. Depois vêm:
- push-in (aproximar): 90;
- tremida em ação: 52;
- roll (girar o quadro): 51;
- tilt: 78 (43 para baixo e 35 para cima);
- pan: 75 (40 para a direita e 35 para a esquerda);
- pull-out (afastar): 34.

Só 8 a 14 % dos quadros ficam totalmente parados.

**O som dos quatro está em −14 LUFS**, igual à nossa meta.

---

## 2. Personagens: como são construídos
**Bonecos de papel recortado dentro de um mundo 3D (2.5D).** Os closes de `estudo_rostos.jpg` mostram isso:
- **Corpo em peças chapadas.** Braço, antebraço, coxa, canela, tronco e cabeça são placas planas com pontas arredondadas, montadas como boneco articulado de papel. Nas juntas (ombro, cotovelo, joelho) uma peça fica por cima da outra e aparece a curva da ponta (ref1 q1318, ref2 q1980). As placas giram no espaço 3D: o boneco aparece de 3/4, de costas e de cima (ref1 q2312, ref3 q1196), sempre achatado.
- **Sem contorno preto.** A borda de cada peça é um **filete claro** (luz de recorte), mais forte no lado da luz. O contorno escuro só aparece no rosto.
- **Textura de papel ou tecido** bem fina em toda peça, como uma trama de canvas. A camiseta do ref1 q150 mostra isso bem.
- **Sombreado:** um degradê suave em cada peça (mais escura embaixo e no lado oposto à luz), mais a sombra que o mundo projeta. Nada de dois tons duros.
- **Cabeça:** círculo quase perfeito e grande, com uns 1/4 a 1/5 da altura nos adultos e 1/3 nas crianças.
  - A orelha é um semicírculo da cor da pele, no lado. O pescoço é curto ou nem aparece.
  - O cabelo é uma peça chapada por cima da cabeça. Tipos vistos:
    - cachos (borda recortada em "c", amarelo ou castanho);
    - tigela lisa com filete claro;
    - espetado (pontas triangulares);
    - coque no alto (personagem feminina);
    - careca com mecha;
    - boné.
- **Rosto 2D desenhado na cabeça:**
  - **Olhos:** círculos brancos com contorno preto fino e pupila preta pequena. A pupila muda de lugar para mostrar a direção do olhar. No susto o olho cresce; em gente calma, sem branco, fica só um ponto preto.
  - **Sobrancelhas:** barras grossas escuras. São elas que fazem a expressão: inclinam para baixo e para dentro na raiva, sobem no susto, ficam em "/ \" na tristeza.
  - **Nariz:** um "c" pequeno ou um ponto curvo. **Boca:** forma escura simples. O "O" do susto tem língua rosa; o sorriso é um arco; a raiva é uma linha.
  - **Bochecha rosada** em algumas meninas (ref4 q3060).
- **Mãos:** formas simples, uma peça (palma com dedos juntos ou separados por linhas). Fecham em punho, cobrem a boca no bocejo (ref3 q1690) e abrem no "o que é isso?" (ref2 q3590).
- **Roupa:** a peça do tronco já é a roupa. Tipos: camiseta (manga é outra peça), regata, moletom com capuz e cordão, camisa xadrez, jaqueta de uniforme com faixa colorida, bermuda e chinelo.
  - A marca do canal vai impressa na roupa e no cenário (placas, lousa, adesivo). A assinatura faz parte do mundo.
- **Pele:** pêssego-laranja `#e0955c`/`#cb925e`, marrom `#925333`/`#603e35` e clara `#dbae7f`. Os tons variam entre personagens.
- **Multidões:** os mesmos bonecos em fileira, com variação de roupa e cabelo e sem animação individual (ref1 plano 20, ref4 plano 76).
- **Personagens especiais** (só a técnica, não o personagem):
  - Corpo inteiro brilhando: preenchimento verde translúcido, contorno claro e partículas subindo.
  - Figura de capuz com máscara rachada: a máscara é uma peça 2D cinza com rachaduras verdes.
  - Gigante: o mesmo boneco escalado, com a câmera baixa.

## 3. Expressões e como elas mudam
- **Troca seca:** a expressão muda de um quadro para o outro, sem transição. O que suaviza é o corpo, que reage junto (ombro sobe, cabeça inclina).
- **Catálogo visto:**
  - neutro: olho ponto, boca linha;
  - surpresa: olho grande, sobrancelha alta, boca "o" pequena;
  - susto: boca "O" com língua, braços abertos;
  - raiva: sobrancelha em "\ /", boca reta;
  - esforço: olhos ">  <" e boca serrilhada (ref1 q1318);
  - dor: olho apertado;
  - triste ou derrotado: pálpebra a meio, sobrancelha "/ \", boca "n" (ref3 plano 50);
  - convencido: pálpebra baixa e sorriso de lado (ref3 plano 34);
  - bocejo: olho fechado em arco e mão na boca;
  - gargalhada: olhos fechados em arco e boca grande (ref4 q1569);
  - transe ou poder: olhos substituídos por barras brilhantes.
- **Piscada:** um ou dois quadros com o olho em arco.
- **Olhar:** a pupila vai para o lado antes de a cabeça virar.
- **Reação em cadeia:** num grupo, cada um reage com um pequeno atraso (ref1 q150–184: três closes seguidos com a mesma expressão de surpresa).

## 4. Movimento do corpo
- **Poses fortes e legíveis em silhueta:**
  - soco em primeiro plano, com o punho grande na lente;
  - pulo com braços para cima;
  - queda de costas;
  - ajoelhado com a mão no chão;
  - sentado de pernas cruzadas;
  - mão na nuca;
  - apontar;
  - segurar algo acima da cabeça.
- **Animação por pose:** os segmentos giram nas juntas, como recorte. Entre poses o movimento é rápido, e depois a pose fica parada com leve respiração e o deslize da câmera. A caminhada balança o corpo e alterna as peças das pernas.
- **Contato e peso:** o pé fica no chão, a sombra de contato fica embaixo, e quem segura um carro dobra os braços.
- **Ação rápida:**
  - rastro de vento ou fumaça curvo atrás de quem voa (ref1 planos 27–30);
  - borrão de movimento forte no corte (ref1 q32, ref3 q665).

## 5. Câmera
- **Tudo se mexe:** push-in lento nas falas e roll leve, de 2 a 6°, nos momentos tensos.
- **Tilt** acompanhando queda ou subida. **Pan** seguindo quem corre.
- **Tremida** de 5 a 10 quadros nos impactos.
- **Ângulos:**
  - contra-plongée (câmera baixa) em gigante e em quem ameaça;
  - plongée e aéreo para mostrar avenida, grupo ou queda (ref3 q1101, com régua de 20 m);
  - close extremo no olho (ref4 plano 32);
  - por cima do ombro, com nuca e cabelo desfocados em primeiro plano (ref1 planos 7–8 e 21).
- **Profundidade:** desfoque forte no fundo dos closes. Primeiro plano desfocado (cabeça ou ombro) em muitos planos médios. Os planos abertos ficam nítidos.
- **Cortes:** um plano a cada ~1 s. A mesma frase pode passar por 3 ou 4 ângulos (ref1 planos 3–5). Corte na ação. Quadro de impacto no ponto da batida.

## 6. Luz e cor
- **Noite índigo é a base:** `#1e1e46`, `#151438`, `#292c52` e `#353867` cobrem metade dos pixels.
  - Pontos quentes: janelas amarelas `#e9c46a`, postes, fogo.
  - Pretos levantados (os 5 % mais escuros ficam em 0,08–0,17): nunca preto puro.
- **Cada "cor de poder" muda a cena:** a luz verde-lima `#79a04d`/`#b6f04a` tinge tudo em volta e aparece com bloom forte. O roxo é para tempo ou energia. O azul elétrico é para raio. O laranja é para fogo.
- **Cor por lugar e por tempo:**
  - flashback na mata: verde-musgo `#405144` e `#5e7054`, com fogueira laranja;
  - caverna: laranja-terra `#97603d` e `#c18849`, iluminada por tocha;
  - dia: creme `#e9e9ac`/`#eff1e5`, céu claro;
  - explicação de ciência: fundo limpo, claro ou azul-escuro liso;
  - quarto de manhã: luz dourada com raios pela janela.
- **Acabamento:**
  - vinheta forte (cantos ~40 % mais escuros);
  - bloom nas luzes;
  - leve granulado ou textura de papel;
  - aberração cromática só nas transições de "REW";
  - degradê de cor puxando para azul nas sombras e para amarelo nas luzes.

## 7. Ambientes vistos (para inspirar os nossos, sem copiar)
- Avenida urbana à noite: prédios de tijolo e reboco com sacadas, portas de aço, faixa amarela, postes, carros, cones, barreiras listradas, pichação.
- Laboratório com monitores azuis e gráficos.
- Mata com árvores low-poly, oca de palha, fogueira e caverna com placas de barro.
- Escola de pedra com bandeiras, sala de aula com lousa, quarto com cama e janela, consultório branco.
- Paisagem de fantasia com nuvens e torre, no fim do ref4.

O mundo é 3D de verdade (texturas, luz, sombra) e os bonecos são de papel dentro dele.

## 8. Efeitos (catálogo de técnicas)
1. **Quadro de impacto** (1–5 quadros): fundo chapado (amarelo, branco, lilás, verde-limão) com estilhaços radiais brancos e as silhuetas pretas dos personagens no golpe. Às vezes há uma estrela de brilho no ponto do contato. Variante "estilhaço": o quadro quebra em cacos que voam. Toda batida principal tem um.
2. **Rasgo no céu:** fenda vertical irregular com bordas de raio verde, mostrando outro mundo (rosa ou laranja) dentro.
3. **Brilho de poder:** contorno luminoso em volta do corpo, partículas subindo, linhas de energia nos braços e olhos substituídos por barras de luz.
4. **Raio:** zigue-zague branco-azulado com bloom e faísca na ponta.
5. **Fogo:** chamas 2D laranja e amarelas, com brilho na mão.
6. **Rastro de voo:** curva branca de fumaça seguindo a trajetória.
7. **Lupa e círculo de zoom:** um círculo com borda clara amplia um detalhe (a pele por dentro, a dor passando).
8. **Inserto de ciência:** mini-cena limpa com etiqueta amarela e uma linha apontando ("fungo", "cérebro", "músculo", "digestão" com barra de progresso). Pode trazer o nome científico em branco embaixo ("FLOR-DE-COCO *Neonothopanus gardneri*") ou um diagrama simples ("VÊ → PISCA").
9. **HUD de número real em amarelo:** "64 km/h → 70 km/h", régua "20 m", "2,0 s", "1.200 kg", "40 km", "0,1 mm". O número aparece junto da coisa medida.
10. **Transições:**
    - "REW", com rebobinar VHS, linhas e aberração cromática, para voltar no tempo;
    - flash branco ou verde;
    - borrão de movimento;
    - tela de celular com comentários e grade de vídeos, quebrando a quarta parede (ref4);
    - fita de filme (ref4 "sessenta por segundo");
    - desenho a lápis (ref4 "do jeito certo").
11. **Partículas:** vagalumes e esporos verdes, poeira na luz e faíscas.

## 9. Texto na tela
- **Legenda:** caixa alta, fonte condensada e grossa (tipo Roboto Condensed Bold), com 1 a 3 palavras por vez.
  - O texto é branco `#feffff`; a palavra-chave vem em amarelo `#ebb939`.
  - Leva sombra escura suave, sem contorno grosso.
  - A altura da letra é ~60 px em 1080×1920, e o centro da legenda fica a **74 %** da altura.
  - **Nós não fazemos isso:** a regra do dono manda deixar a legenda entre 10 % e 62 %.
- **Etiquetas:** minúsculas, amarelas, pequenas, com linha fina até o objeto.
- **Marca:** "@" do canal pequeno, semitransparente e dentro do mundo (camiseta, placa, adesivo), além de um canto discreto.

## 10. Montagem e narrativa
- **Ritmo da fala:** ~2,6–3 palavras/s, com frases de 3 a 8 palavras. O volume é −14 LUFS.
- **Estrutura de cada parte:**
  1. abre na consequência do capítulo anterior, com a frase-identidade de um personagem;
  2. problema;
  3. ciência real como virada, com analogia do dia a dia: fungo que controla formiga, vagalume que pisca junto, placebo, fibra ótica, queda livre, 60 quadros por segundo;
  4. ação;
  5. termina com "Segue aí pra ver ... na parte N".
- **A ciência entra em inserto curto (2–4 s)**, com etiqueta e número real, e volta logo para a história.
- **Blocos sem fala:** às vezes 15–25 s de pura ação, com música e efeitos (ref1 32→53 s; ref3 64→82 s).
- **Cada frase da fala tem uma imagem nova.** Nada de plano parado explicando.

---

## 11. Como aplicar nos nossos vídeos (receitas para o kit)
| Elemento | Receita no nosso kit | Ajuste pelas regras do dono |
|---|---|---|
| Boneco | papel recortado 2.5D: peças chapadas com pontas redondas, filete claro, textura de canvas, cabeça-círculo e rosto 2D (`estudio/src/videos/microondas/paper.ts`, folha `ModeloPapel`) | anatomia completa: mãos, juntas, orelhas |
| Mundo | three.js com Kenney e Quaternius, luz real e sombra; noite índigo e janelas quentes | dizer onde a cena acontece |
| Cor | base `#1e1e46` com pontos quentes, pretos em ~0,1, vinheta e bloom | cor de poder = cor de tema |
| Câmera | `creep` (push-in) em tudo, roll leve na tensão, chute de 7 quadros no impacto; plano a cada ~1 s | coisas pequenas com lupa e câmera colada |
| Impacto | quadro de 2–4 quadros: fundo chapado, estilhaços e silhueta | — |
| Ciência | inserto com etiqueta amarela, número real e lupa | linguagem de criança de 5 anos |
| Legenda | branca com palavra-chave `#ebb939`, condensada, sombra suave | **entre 10 % e 62 %**, nunca por cima da demonstração |
| Marca | **@Rickidiculo** na camiseta e em placas do cenário, mais um canto a 40 % | — |
| Som | −14 LUFS, voz por cima | igual |
