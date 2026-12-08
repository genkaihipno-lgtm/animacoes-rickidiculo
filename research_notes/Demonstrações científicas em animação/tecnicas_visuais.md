# Técnicas visuais para demonstrações científicas em animação (3D e 2D)

> Notas de pesquisa para o estúdio three.js + Remotion (bonecos de papel recortado num mundo 3D).
> Regra de leitura: em **Cited Findings** só entra o que tem fonte. Em **Inferences** ficam as recomendações de ofício (tempos, cores, receitas de componente) derivadas dos achados e da prática comum de motion design. Não as trate como resultado de pesquisa.
> Limite desta rodada: cerca de 20 chamadas de ferramenta. Várias fontes primárias (PDFs do Mayer e do de Koning, artigo do PMC) não puderam ser lidas no texto completo (PDF comprimido ou CAPTCHA). Isso está registrado nas lacunas.

---

## 0. Base: o que a pesquisa diz sobre animação que ensina (vale para todos os itens)

### Takeaway
A animação só ensina melhor que uma imagem parada quando mostra **mudança no tempo** (princípio da congruência) e é **lenta e simples o bastante para ser percebida** (princípio da apreensão). As dicas visuais de atenção (sinalização: destacar, escurecer o resto, setas) atraem o olhar de forma confiável, mas o ganho no aprendizado é menos constante. Por isso o destaque precisa vir junto com a narração e com passos discretos.

### Cited Findings
- Tversky, Morrison e Betrancourt (2002, *Int. J. Human-Computer Studies* 57:247–262) propõem o **princípio da congruência**: o conteúdo e o formato do gráfico devem corresponder ao conteúdo e ao formato do conceito. Logo, mudança no tempo pede animação. — [Tversky et al. 2002 (PDF)](https://hci.stanford.edu/courses/cs448b/papers/Tversky_AnimationFacilitate_IJHCS02.pdf)
- O mesmo artigo propõe o **princípio da apreensão**: animações costumam ser "complexas ou rápidas demais para serem percebidas com precisão", e muitos eventos contínuos são pensados pelas pessoas como **sequências de passos discretos**. — [Tversky et al. 2002](https://www.uky.edu/~gmswan3/575/Tversky_2002.pdf)
- Conclusão do artigo: a animação não é superior de forma confiável à imagem estática. A interatividade bem usada pode compensar as duas desvantagens. — [Tversky et al. 2002](https://faculty.washington.edu/aragon/classes/hcde411/w13/readings/Tversky_AnimationFacilitate_IJHCS02.pdf)
- O princípio da **sinalização (cueing)** de Mayer: o material multimídia fica mais eficaz quando se acrescentam pistas que guiam a atenção para os elementos relevantes ou destacam a organização. Ele faz parte dos princípios que reduzem o processamento desnecessário, junto com coerência, redundância e contiguidade. — [Cambridge Handbook of Multimedia Learning, cap. de sinalização](https://www.cambridge.org/core/books/abs/cambridge-handbook-of-multimedia-learning/signaling-or-cueing-principle-in-multimedia-learning/E1DB12F23DEC7C6BABF198FB991523F4)
- de Koning et al. (2007): a sinalização numa animação do sistema cardiovascular melhorou a compreensão e a transferência, tanto da informação destacada quanto da não destacada. — [repub.eur.nl 12095](https://repub.eur.nl/pub/12095/)
- de Koning et al. (2010, rastreamento ocular): os alunos olharam mais vezes e por mais tempo para as partes destacadas, mas **não houve efeito** na busca visual nem na carga cognitiva. — [repub.eur.nl](https://repub.eur.nl/pub/17496)
- de Koning et al. (2011): com a velocidade de apresentação variando, a sinalização não melhorou o resultado. Os grupos com animação **lenta** tiveram o mesmo desempenho, mas investiram mais esforço mental. — [repub.eur.nl](https://repub.eur.nl/pub/16961)
- Revisão de de Koning et al. (2009): pistas de atenção "podem facilitar a seleção" da informação e às vezes melhoram o aprendizado. Já as pistas de organização e de relação pedem mais cuidado. A tese de 2009 conclui que a sinalização é **necessária mas não suficiente**. — [Springer, Educ. Psychol. Review 2009](https://link.springer.com/article/10.1007/s10648-009-9098-7)
- Frankel e DePace (*Visual Strategies*, Yale 2012) dividem os gráficos científicos em três tipos: **forma e estrutura**, **processo e tempo**, **comparar e contrastar**. — [MIT News](https://news.mit.edu/2012/communicating-science-visually-felice-frankel-1026)
- Frankel mostra que a cor nem sempre ajuda. Num exemplo, a informação principal ficou muito mais óbvia **sem cor nenhuma**. — [MIT News](https://news.mit.edu/2012/communicating-science-visually-felice-frankel-1026)

### Inferences
- Cada demonstração deve ser classificada antes de ser desenhada: é **forma/estrutura** (corte, vista explodida, raio X), **processo/tempo** (animação passo a passo) ou **comparar/contrastar** (tela dividida, lado a lado)? O tipo define o componente.
- Pelo princípio da apreensão, todo componente de demonstração deve ter **modo "passos"**: o processo contínuo é quebrado em 3 a 5 batidas, cada uma com pausa ou congelamento (freeze) curto de cerca de 0,5 a 1 s, sincronizada com a frase da narração.
- Sinalização sem narração ajuda pouco. O destaque deve acender **na mesma palavra** em que o narrador cita o objeto (contiguidade temporal), não antes nem depois.
- Usar a cor como **sinal**, não como enfeite: o resto da cena fica dessaturado ou escurecido e só o objeto da explicação fica colorido (lição de Frankel).

### Gaps
- Não consegui ler o texto completo dos PDFs de Mayer e de de Koning (PDF comprimido; o PMC pediu CAPTCHA). Por isso não há tamanhos de efeito nem detalhes do tipo exato de pista (holofote, contraste de luz, cor) usada em de Koning 2007.

---

## 1. Tornar o invisível visível (campos, partículas, ondas, calor, pressão, eletricidade, magnetismo, energia, som, radiação)

### Takeaway
Os fenômenos invisíveis viram visíveis com **marcadores que se movem** (partículas, linhas de campo, frentes de onda) e com **mapas de cor**. Esses marcadores são uma metáfora: a narração deve dizer isso e não tratá-los como literais. Isso vale sobretudo para "partículas virtuais" e "energia do vácuo", em que até a física discute a imagem usada.

### Cited Findings
- A ilustração mais comum do efeito Casimir (Wikipedia) usa **fótons virtuais com código de cor** entre as placas, descrita como uma "abstração simplificada da energia do vácuo". — [Wikimedia: Casimir plates with color coded virtual photons](https://www.wikipedia.com/wiki/File:Casimir_plates_with_color_coded_virtual_photons.jpg)
- O Wolfram Demonstrations Project mostra os **modos excluídos** entre as placas desenhados como ondas pretas, com separação e tamanho das placas ajustáveis. — [Wolfram Demonstration](https://www.wolframcloud.com/objects/demonstrations/TheCasimirEffect-source.nb)
- Há um análogo físico filmado (Naval Postgraduate School): duas placas numa cuba de álcool tingido sobre um agitador. Há menos ondas entre as placas, então as ondas de fora empurram as placas para dentro e elas se aproximam quando a amplitude aumenta. — [Calhoun / NPS](https://calhoun.nps.edu/entities/publication/cf7dab39-3c78-424e-b812-84f2a060db98)
- O micro-ondas aquece porque a molécula de água é um **dipolo** que tenta se reorientar o tempo todo com o campo elétrico oscilante, e esse atrito vira calor. **Não é ressonância**: o primeiro pico de ressonância da água fica acima de 1 THz e a perda dielétrica máxima fica perto de 20 GHz, enquanto o forno usa 2,45 GHz. — [LSBU Water Structure](https://water.lsbu.ac.uk/water/microwave_water.html); [Baird, WTAMU](https://www.wtamu.edu/~cbaird/sq/2014/10/15/why-are-the-microwaves-in-a-microwave-oven-tuned-to-water)
- O gelo aquece mal no micro-ondas porque as moléculas estão presas na rede e não giram com facilidade. — [Baird, WTAMU](https://www.wtamu.edu/~cbaird/sq/2014/10/15/why-are-the-microwaves-in-a-microwave-oven-tuned-to-water)

### Inferences (receitas de componente, prática de ofício)
- **Linhas de campo (elétrico/magnético):** curvas que crescem do polo com traço animado (stroke-dashoffset no 2D; `Line2` ou tubo com `drawRange` no three.js). Pequenas setas ou "contas" correm ao longo da linha para mostrar o sentido. A densidade das linhas indica a intensidade. Partículas de limalha de ferro se alinhando são a versão "de verdade", ótima com lupa.
- **Partículas (átomos, elétrons, fótons):** a mesma forma, com uma cor por tipo, e sempre uma legenda curta na primeira aparição ("bolinha azul = elétron"). No estilo papel, use discos de papel com sombra projetada leve e borda branca recortada.
- **Partículas virtuais / flutuação do vácuo:** pares que aparecem e somem (escala 0→1→0 em 6 a 12 quadros) em pontos aleatórios, com um leve brilho. Dizer na narração que é "um jeito de imaginar" (ver caveat em 7).
- **Ondas estacionárias:** uma senoide com nós fixos nas paredes; a amplitude oscila com `sin(t)`. Entre placas, só desenhar as ondas que "cabem" (n meios comprimentos de onda). As ondas que não cabem tentam entrar, batem e somem (ou ficam cinza/pretas, como no Wolfram).
- **Interferência:** dois conjuntos de anéis concêntricos que se expandem, com as cristas somando em claro e se anulando em escuro. Mostrar primeiro uma fonte, depois a segunda.
- **Calor:** convenção quente = vermelho/laranja, frio = azul; o mapa de cor passa de azul para vermelho (para crianças, evite arco-íris completo). Use também a **velocidade das partículas** (calor = agitação, ótimo para "uma criança de 5 anos") e ondulação de ar quente (shimmer: deslocamento por ruído num shader de pós-processamento ou num filtro SVG `feTurbulence`/`feDisplacementMap`).
- **Pressão:** muitas bolinhas batendo nas paredes, com setas curtas no ponto de impacto. Mais bolinhas ou mais rápidas = setas maiores. A diferença de pressão é uma soma de setas de um lado contra o outro, que é exatamente a imagem do Casimir.
- **Corrente elétrica:** pontos que andam devagar dentro do fio (deriva), enquanto o "empurrão" (sinal) acende o fio todo quase de uma vez. Arco elétrico: polilinha com ruído recalculado a cada 2 ou 3 quadros, núcleo branco e halo azul/violeta, com flash curto na luz da cena.
- **Magnetismo:** linhas de campo e bússolas pequenas girando para o norte.
- **Energia:** brilho (bloom ou halo de papel amarelo) e um **contador numérico** ou uma barra que enche. A energia passa de um objeto para o outro como uma "bolinha de luz" que viaja.
- **Som:** anéis de compressão (linhas mais juntas = ar apertado) saindo da fonte; partículas de ar só vão e voltam, sem viajar.
- **Radiação/luz:** raios como ondas senoidais com cor pelo comprimento de onda (vermelho = longo, azul/violeta = curto). Raios invisíveis (micro-ondas, IV, UV) usam cor "falsa" com contorno tracejado e um rótulo "invisível ao olho".
- **Convenções de cor fixas no kit:** positivo = vermelho, negativo = azul; quente = vermelho, frio = azul; norte = vermelho, sul = azul (como nas bússolas escolares). Manter isso em **todos** os vídeos para o público aprender o código.

### Gaps
- Não encontrei um guia oficial de cores de divulgação científica (por exemplo do NASA SVS) nesta rodada. As convenções acima são de uso escolar comum, não de uma fonte citada.

---

## 2. Escala e zoom (Potências de Dez, lupa, microscópio, picture-in-picture, raio X, vista explodida, comparação de tamanho)

### Takeaway
O zoom contínuo em **passos constantes de 10×** é a referência clássica para atravessar escalas. Para objetos pequenos no meio de uma cena, a **lupa ou inserção circular** mantém o contexto (onde estamos) e o detalhe (o que acontece) ao mesmo tempo.

### Cited Findings
- *Powers of Ten* (Charles e Ray Eames, 1977, baseado em *Cosmic View* de Kees Boeke, 1957) começa num piquenique perto de Chicago e se afasta **um fator de 10 a cada 10 segundos**, mostrando sempre um quadrado 10× mais largo. — [NASA APOD 2022-12-04](https://science.nasa.gov/image-article/apod-2022-december-4-video-powers-of-ten/); [Wikipedia](https://en.wikipedia.com/wiki/Powers_of_Ten_(film))
- Na volta, segundo a NASA, o zoom entra 10× **a cada 2 segundos** até dentro de um próton. A narração do filme citada pela TU Delft fala em 10× a cada 10 s também na volta. **As fontes divergem.** — [NASA APOD 2011-02-01](https://science.nasa.gov/image-article/apod-2011-february-1-powers-of-ten/); contradito por [TU Delft OCW](https://ocw.tudelft.nl/course-lectures/powers-of-ten/)

### Inferences
- **Zoom de potências de dez em código:** a câmera anda em escala **logarítmica**: `scale = 10^(t / T)`. Com velocidade linear o zoom parece acelerar ou travar. Para um vídeo curto, use T de 1 a 2 s por potência (o ritmo de 10 s do filme é longo demais para TikTok). Em cada potência, um rótulo de régua ("1 mm", "0,1 mm") e uma moldura quadrada que encolhe ajudam a contar.
- Troca de modelos durante o zoom: em cada nível, o próximo nível já está carregado dentro do atual (cena "boneca russa") e o anterior some com fade quando fica maior que a tela. Isso evita problemas de precisão de ponto flutuante no three.js; reescalar o mundo a cada nível também ajuda.
- **Lupa:** um círculo com borda de lente, reflexo e uma pequena distorção na borda. Dentro, um segundo render (render target do three.js ou uma `<Composition>` aninhada no Remotion) com a câmera mais perto do mesmo ponto. Uma linha liga a lupa ao ponto real. A lupa nunca deve cobrir o objeto que ela amplia. Isso atende à regra 17 do dono (usar lupa nas demonstrações).
- **Círculo de microscópio:** o resto da tela fica preto (vinheta circular), com retícula/escala no canto, foco começando borrado e entrando em 0,5 s. É bom para "agora estamos no mundo das moléculas".
- **Picture-in-picture:** um quadro pequeno no canto superior (sempre entre 10% e 62% da altura, regra 8) com o "por dentro" enquanto o quadro grande mostra o "por fora".
- **Raio X / corte:** a casca fica com 20 a 30% de opacidade em wireframe ou contorno (fantasma) e o miolo fica opaco e colorido. No three.js, use material com `transparent`, `depthWrite: false` e um plano de corte (`clippingPlanes`).
- **Vista explodida:** as peças se afastam ao longo do eixo de montagem com easing out e pequeno atraso entre elas (stagger de 2 a 4 quadros), mostram rótulos e depois voltam. É bom para "como a invenção foi feita".
- **Comparação de tamanho:** sempre colocar um objeto familiar ao lado (moeda, formiga, fio de cabelo de cerca de 0,07 mm, grão de arroz). A mosca-robô de 2 a 7 mm fica ao lado de uma moeda ou da unha do professor. Primeiro aparece o objeto conhecido, depois o novo cresce até o tamanho real.

### Gaps
- Não encontrei estudos com tempos ideais de zoom para vídeo vertical curto. Os valores acima são sugestão de ofício.
- Não achei uma fonte boa para o tamanho do fio de cabelo nesta rodada; o valor (~0,07 mm) é aproximado e precisa ser conferido antes de ir para um roteiro.

---

## 3. Tempo (câmera lenta, congelar com anotações, time-lapse, rebobinar, antes/depois, construção passo a passo)

### Takeaway
Como as pessoas pensam processos contínuos como **passos discretos** (Tversky), as ferramentas de tempo servem para cortar o processo em pedaços digeríveis. Congelar e anotar é a mais segura; a câmera lenta é a mais "uau".

### Cited Findings
- Muitos eventos contínuos são pensados como sequências de passos discretos, e animações rápidas demais não são percebidas com precisão. — [Tversky et al. 2002](https://hci.stanford.edu/courses/cs448b/papers/Tversky_AnimationFacilitate_IJHCS02.pdf)
- Em de Koning et al. (2011), a animação lenta e a rápida tiveram desempenho igual, mas a lenta pediu mais esforço mental. — [repub.eur.nl](https://repub.eur.nl/pub/16961)
- O "processo e tempo" é um dos três tipos de visualização de Frankel e DePace. — [MIT News](https://news.mit.edu/2012/communicating-science-visually-felice-frankel-1026)

### Inferences
- **Câmera lenta:** no Remotion, a parte animada é uma função do tempo `f(t)`. Para câmera lenta, use `t' = t0 + (t - t0) * 0.2` num intervalo, com rampa suave de entrada e saída (speed ramp) de 6 a 10 quadros. Tudo dependente do tempo, partículas inclusive, deve usar o tempo remapeado. Sinalize com um rótulo pequeno "câmera lenta" ou "×0,1".
- **Congelar com anotações:** a cena para, satura menos, entram setas e rótulos com stagger e a narração explica. Duração de 1,5 a 3 s. O retorno ao movimento deve ter um "respiro" (2 a 4 quadros de easing).
- **Time-lapse:** um relógio ou um contador de dias girando rápido no canto, com motion blur ou rastros. É bom para crescimento, ferrugem e reações lentas.
- **Rebobinar:** o tempo corre ao contrário com efeito de "fita" (leve linha de varredura, som de rebobinar). É útil para "como ele descobriu isso" (regra 7 do roteiro sem furos).
- **Antes/depois em tela dividida:** uma linha vertical que desliza (wipe) revelando o "depois", ou dois quadros lado a lado com o mesmo enquadramento. A mesma câmera e a mesma luz são essenciais para comparar.
- **Construção passo a passo:** cada peça entra com "pop" (escala 0→1,1→1 em cerca de 8 a 12 quadros) na palavra correspondente da narração.

### Gaps
- Não encontrei estudos sobre a velocidade ideal de câmera lenta ou a duração ideal de congelamento para crianças. Os números acima são sugestão.

---

## 4. Câmera (órbita, dolly-in, foco seletivo, tremor, câmera que segue a partícula, transição do 3D para diagrama 2D, match cut)

### Takeaway
O movimento de câmera deve **revelar** e **orientar**, não decorar. A transição do 3D realista para um diagrama 2D (vista de cima ou de lado que "achata" e vira esquema) é a ponte mais forte entre "a cena" e "a ciência". Ela casa com o estilo papel recortado.

### Cited Findings
- A Kurzgesagt descreve seu processo como: esboçar as **metáforas visuais** de cada cena, ilustrar, e então a narração define o tempo da animação. A animação mistura 2D flat clássico com elementos 3D. — [Kurzgesagt: Our video process](https://kurzgesagt.org/youtube/)
- A Kurzgesagt mostrou que assets do seu jogo, feitos em Blender, parecem 2D a menos que se veja como foram construídos. — [80.lv](https://80.lv/articles/kurzgesagt-revealed-how-it-uses-blender-for-new-video-game)
- Tversky et al. sugerem que a animação pode ser melhor para **reorientações em tempo real no espaço e no tempo**, ou seja, para mostrar mudança de ponto de vista. — [Tversky et al. 2002](https://faculty.washington.edu/aragon/classes/hcde411/w13/readings/Tversky_AnimationFacilitate_IJHCS02.pdf)

### Inferences
- **Órbita:** 20 a 45° em torno do experimento durante uma frase, com easing in-out, para mostrar que é 3D e onde as coisas estão (regra 11). Evite giros de 360° rápidos no celular.
- **Dolly-in de revelação:** começar no plano geral (onde estamos: cozinha, faculdade) e entrar até o objeto pequeno em 1,5 a 3 s. Termina na lupa.
- **Foco seletivo (rack focus):** profundidade de campo (DOF) no pós-processamento do three.js (`BokehPass`) ou, no papel recortado, desfoque por camada. Trocar o foco do personagem para o objeto em cerca de 12 a 18 quadros direciona o olhar sem seta.
- **Tremor no impacto:** 4 a 8 quadros de deslocamento com ruído e amplitude que decai, mais um flash curto. Use pouco.
- **Câmera que segue a partícula:** a câmera fica presa a uma molécula ou um elétron com atraso suave (lerp de 0,1 a 0,2 por quadro). As outras partículas passam pela tela. É bom para "a jornada do elétron".
- **3D → diagrama 2D:** a câmera vai para vista ortográfica de cima ou de lado (ou o FOV cai até perto de 0 com recuo, um "dolly zoom" até ficar plano). Os materiais passam a cores chapadas com contorno, o fundo some e aparecem setas e rótulos. Isso **é** o estilo papel recortado. Voltar ao 3D no fim fecha a explicação.
- **Match cut:** a forma de um plano casa com a do próximo (o prato girando no micro-ondas vira uma molécula girando; duas placas viram duas mãos batendo palmas). A posição e o tamanho na tela devem ser iguais no corte.
- Para todos os movimentos, usar a **narração como relógio** (como a Kurzgesagt): cada movimento começa numa palavra-chave.

### Gaps
- Não encontrei material primário da Kurzgesagt, Veritasium ou PBS Space Time sobre regras de câmera. O vídeo "How to make a Kurzgesagt video in 1200 hours" é citado, mas não foi assistido nesta rodada.

---

## 5. Gráficos/HUD (rótulos com linha guia, setas que crescem, medidores, gráficos ao vivo, números contando, destaque, escurecer o resto)

### Takeaway
Esta é a parte com mais evidência: **sinalizar** (destacar o objeto e escurecer o resto, setas, rótulos ligados ao objeto) atrai o olhar de forma confiável. Rótulos devem ficar **junto** do objeto (contiguidade espacial) e aparecer **junto** da fala (contiguidade temporal).

### Cited Findings
- Sinalização: pistas que guiam a atenção ou destacam a organização tornam o material mais eficaz. — [Cambridge Handbook, cap. de sinalização](https://www.cambridge.org/core/books/abs/cambridge-handbook-of-multimedia-learning/signaling-or-cueing-principle-in-multimedia-learning/E1DB12F23DEC7C6BABF198FB991523F4)
- Partes destacadas recebem mais fixações e mais tempo de olhar. — [de Koning et al. 2010, repub.eur.nl](https://repub.eur.nl/pub/17496)
- Animações com pistas foram mais eficazes que sem pistas, tanto com narração quanto com explicação gerada pelo próprio aluno. — [de Koning et al. 2010 (Computers & Education), repub.eur.nl](https://repub.eur.nl/pub/15347)
- Frankel: retirar a cor pode deixar a informação principal mais óbvia. — [MIT News](https://news.mit.edu/2012/communicating-science-visually-felice-frankel-1026)

### Inferences
- **Rótulo com linha guia:** um ponto no objeto, uma linha que cresce em 6 a 10 quadros e o texto que entra depois. No 3D, o ponto é projetado na tela a cada quadro (`vector.project(camera)`) para a linha seguir o objeto durante o movimento da câmera. O texto fica entre 10% e 62% da altura e nunca por cima da demonstração (regras 8 e 9).
- **Seta que cresce:** comprimento 0→1 com easing out e a ponta chega por último. O tamanho da seta indica a intensidade da força. Setas de força sempre começam no objeto que sofre a força.
- **Medidores:** termômetro que enche, ponteiro com mola (overshoot pequeno), barra de energia. Sempre com a unidade.
- **Gráfico desenhado ao vivo:** a linha avança com o tempo da cena e um ponto brilhante na ponta. O eixo e o rótulo aparecem antes da linha.
- **Números contando:** `interpolate` com easing out e números inteiros arredondados. Mostrar 2 ou 3 casas no máximo. Números grandes viram comparações ("do tamanho de 10 campos de futebol").
- **Destaque e escurecer o resto (spotlight):** o resto da cena cai para 30 a 40% de brilho e perde saturação; o objeto ganha contorno (no papel, borda branca mais grossa) e uma pequena pulsação de escala (1→1,05→1). Entrada de 8 a 12 quadros, acompanhando a palavra da narração.
- Um componente `<Destaque alvo="..." palavra="...">` reutilizável combina spotlight, rótulo e seta: é o componente com mais base de pesquisa no kit.

### Gaps
- Não consegui confirmar o tipo exato de pista (holofote ou cor) usado em de Koning 2007, nem tamanhos de efeito, porque o PDF não pôde ser lido.

---

## 6. Estilos de referência (Kurzgesagt, Veritasium, 3Blue1Brown/Manim, Primer, TED-Ed, Vox, papel recortado)

### Takeaway
Os canais de referência têm em comum: **metáfora visual decidida antes de animar**, **narração como relógio** e uma **biblioteca de objetos reutilizáveis feita por código** (Manim, a biblioteca do Primer). Isso confirma a abordagem do estúdio de montar componentes de demonstração.

### Cited Findings
- Kurzgesagt: cinco fases (pesquisa com planilha de fontes, roteiro com cerca de uma dúzia de versões, ilustração a partir de esboços de metáforas visuais, narração e animação, música e efeitos). O estilo é ilustração vetorial "vibrante e divertida" com personagens peculiares e identificáveis, 2D flat com elementos 3D. — [Kurzgesagt: Our video process](https://kurzgesagt.org/youtube/)
- O número mais citado é de cerca de **1.200 horas** por vídeo da Kurzgesagt. — [Gigazine](https://www.gigazine.net/gsc_news/en/20200217-science-animation-making/); [Kottke](https://kottke.org/20/02/how-to-make-a-kurzgesagt-video-in-just-1200-hours)
- Uma apresentação de um membro da Kurzgesagt no CERN enfatiza escrever "muitas, muitas, muitas versões" e incluir revisão de cientistas antes da final. — [CERN Indico (PDF)](https://indico.cern.ch/event/914586/sessions/348932/attachments/2160174/3644471/Kurzgesagt.pdf)
- Um curso de motion graphics da Kurzgesagt no Skillshare ensina a técnica em After Effects com formas vetoriais 2D e animação de caminhos. — [Skillshare](https://www.skillshare.com/en/classes/Motion-Graphics-with-Kurzgesagt-%E2%80%93-Part-1/631970755)
- Primer (Justin Helps): o código é uma biblioteca que permite escrever funções de alto nível para construir e animar objetos no **Blender** (2.79). A classe raiz `Bobject` cria o objeto e adiciona keyframes; a estrutura foi emprestada do **manim** (3Blue1Brown). Os blobs não são gerados por código: vêm de arquivos .blend reutilizados. — [GitHub Helpsypoo/primer](https://github.com/Helpsypoo/primer)
- 3Blue1Brown tem uma lição "por trás das câmeras" sobre o Manim (com Ben Sparks, 2024), e o código de cada vídeo fica em github.com/3b1b/videos. — [3Blue1Brown: Manim demo](https://www.3blue1brown.com/lessons/manim-demo/)

### Inferences
- **Kurzgesagt → o que copiar:** fundos escuros com objetos muito saturados, formas simples com cantos arredondados, sem contorno preto, brilho suave e personagens "pássaro" simples. Para o @Rickidiculo, o equivalente é o papel recortado com sombra projetada (profundidade por camadas).
- **3Blue1Brown/Manim → o que copiar:** **transformar** uma forma na outra (morph), em vez de cortar. Exemplo: a onda entre as placas vira o gráfico da energia. Código de cor fixo para cada grandeza do começo ao fim do vídeo.
- **Primer → o que copiar:** personagens simples (blobs) que **representam agentes de uma simulação**: cada bolinha de papel é uma molécula com "carinha", e a simulação é real (física simples em código), não só desenhada. Crianças se apegam a agentes com rosto.
- **Papel recortado:** profundidade por camadas (parallax), sombras projetadas suaves, bordas brancas irregulares, leve tremor de "stop motion" (a pose muda a cada 2 quadros, animando "em 2s") e partículas de papel (confete, círculos recortados).
- **Pixar (encenação):** uma ideia por plano, silhueta legível e o olho do público levado por contraste e movimento. Isso coincide com o princípio da sinalização.

### Gaps
- Não encontrei fontes primárias sobre o processo de animação do Veritasium, TED-Ed, Vox, PBS Space Time, CERN ou Perimeter Institute nesta rodada.
- A lição do Manim não trazia texto com técnicas, só o vídeo. As regras do Manim acima vêm do conhecimento geral do estilo, não de fonte citada.

---

## 7. Exemplos práticos de física (Casimir, micro-ondas, corrente, laser, gravidade, empuxo, reações químicas)

### Takeaway
O Casimir tem uma imagem pronta e honesta: **menos ondas cabem entre as placas, então as ondas de fora empurram mais**. Ela pode ser mostrada com o **análogo das ondas na água**, que é real e filmável. O micro-ondas deve ser mostrado como **moléculas-ímã girando para lá e para cá** (atrito vira calor), **sem dizer que é ressonância**.

### Cited Findings
- **Casimir, explicação simples:** entre duas placas condutoras, só cabem as ondas estacionárias cujos comprimentos encaixam entre elas; fora há muito mais. Os modos de dentro somam menos energia, e o lado de fora empurra as placas uma contra a outra (atração). — [Wikipedia: Casimir effect](https://en.wikipedia.org/wiki/Casimir_effect)
- **Casimir, números:** a pressão ideal é F/A = −ħcπ²/(240a⁴) e cai com 1/a⁴. A **10 nm**, cerca de **1 atmosfera**. A 1 µm é cerca de 10⁸ vezes menor (cálculo pela lei de 1/a⁴, não citado diretamente pela página). — [Wikipedia: Casimir effect](https://en.wikipedia.org/wiki/Casimir_effect)
- **Casimir, história:** Sparnaay (1958) teve resultado compatível com grandes erros; **Lamoreaux (1997)** mediu diretamente, dentro de 5% da previsão. — [Wikipedia: Casimir effect](https://en.wikipedia.org/wiki/Casimir_effect)
- **Casimir, ressalva honesta:** Jaffe (2005) argumentou que a força de Casimir pode ser calculada **sem** energia do vácuo, como forças de van der Waals entre cargas e correntes nas placas. Nikolić (2016) defende algo parecido. — [Wikipedia: Casimir effect](https://en.wikipedia.org/wiki/Casimir_effect)
- **Casimir, análogos:** contas num barbante, placas mergulhadas em água turbulenta e uma versão acústica em gás. — [Wikipedia: Casimir effect](https://en.wikipedia.org/wiki/Casimir_effect); vídeo real do análogo em água: [NPS Calhoun](https://calhoun.nps.edu/entities/publication/cf7dab39-3c78-424e-b812-84f2a060db98)
- **Micro-ondas:** o dipolo da água tenta se reorientar com o campo, e o atrito gera calor. Não há ressonância da água em 2,45 GHz; a frequência foi escolhida para penetrar mais fundo no alimento e para não atrapalhar comunicações. O magnetron emite numa faixa de cerca de 2,40 a 2,50 GHz. — [LSBU](https://water.lsbu.ac.uk/water/microwave_water.html); [Baird, WTAMU](https://www.wtamu.edu/~cbaird/sq/2014/10/15/why-are-the-microwaves-in-a-microwave-oven-tuned-to-water)
- O gelo aquece mal porque suas moléculas estão presas. — [Baird, WTAMU](https://www.wtamu.edu/~cbaird/sq/2014/10/15/why-are-the-microwaves-in-a-microwave-oven-tuned-to-water)

### Inferences (roteiros visuais prontos para componentes)
- **`<Casimir>` (cerca de 15 a 20 s):**
  1. Plano geral: duas placas metálicas pequenas, com uma moeda ao lado para escala, e a lupa entra.
  2. O "mar de ondas" aparece por todo lado: senoides de várias cores (comprimentos diferentes) tremendo.
  3. As placas se aproximam: as ondas grandes **não cabem** entre elas, batem e somem (ficam cinza). Entre as placas, só sobram as que encaixam (nós nas paredes).
  4. Congelar: setas de empurrão. Muitas setas grandes de fora e poucas pequenas de dentro.
  5. As placas se juntam com um "clique" e um pequeno tremor.
  6. Opcional: um match cut para o análogo real com ondas na água (dois cartões numa bacia vibrando).
  - Narração honesta: "um jeito de imaginar é..." ou "os físicos imaginam assim", porque há físicos (Jaffe) que explicam sem energia do vácuo.
  - Número com comparação: separação de 10 nm (cerca de 10 mil vezes mais fino que um fio de cabelo) dá cerca de 1 atmosfera de pressão (o ar empurrando você agora).
- **`<MicroOndas>`:** dentro do forno, o campo elétrico aparece como setas que trocam de sentido (alternando bem devagar, com um rótulo "na verdade, 2,45 bilhões de vezes por segundo"). As moléculas de água (bolinha vermelha com duas bolinhas brancas e sinais +/−) giram para acompanhar e esbarram umas nas outras; o mapa de cor vai de azul a vermelho. Comparação: o cubo de gelo com moléculas presas numa grade quase não gira. **Não** usar a palavra "ressonância".
- **`<CorrenteEletrica>`:** elétrons (bolinhas azuis com "−") arrastando-se devagar no fio, enquanto o fio todo acende quase de uma vez quando o interruptor liga; a lâmpada brilha e um medidor sobe.
- **`<Laser>`:** luz comum = ondas de várias cores e fases bagunçadas; laser = ondas iguais, da mesma cor e em fila (em fase), com um feixe fino que não se espalha. Mostrar os dois lado a lado (comparar/contrastar).
- **`<Gravidade>`:** a seta de peso sempre para baixo, a partir do centro do objeto; o cair em câmera lenta com marcas de posição a cada intervalo igual (estroboscópio), com espaços que crescem para mostrar a aceleração.
- **`<Empuxo>`:** a água empurra de todos os lados, com setas maiores embaixo (mais fundo = mais pressão); a soma das setas resulta numa seta para cima. Comparar com a seta do peso: flutua ou afunda.
- **`<ReacaoQuimica>`:** átomos como bolinhas de papel com cores fixas por elemento (convenção CPK: H branco, O vermelho, C preto/cinza, N azul). Ligações "estalam" com faísca, átomos trocam de par e a energia sai como brilho e calor (setas onduladas vermelhas).

### Gaps
- Não pesquisei fontes específicas para laser, corrente, gravidade, empuxo e reações nesta rodada. As receitas acima são de física escolar padrão e devem ser conferidas com a skill de ciência antes de virar roteiro.
- Não confirmei a convenção CPK de cores com fonte nesta rodada.
- O valor de 1 atm a 10 nm é para placas ideais perfeitas; materiais reais dão menos força.
