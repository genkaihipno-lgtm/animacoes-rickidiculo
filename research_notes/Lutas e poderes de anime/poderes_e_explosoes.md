# Poderes e explosões no anime e na animação de efeitos 2D (sakuga FX): técnica para canvas-2D e three.js a 30 fps

Observação geral: as fontes de animação tradicional falam em 24 fps (anime real costuma desenhar a 24 fps, "em 1s/2s/3s"). Para 30 fps, multiplicar as contagens por 1,25. Em 30 fps, "em 2s" é segurar cada desenho 2 quadros (15 desenhos/s) e "em 3s" é 10 desenhos/s. Quase todos os números exatos de tempo vêm de tutoriais e fóruns de praticantes, não de livros ou estúdios. Onde não houve fonte, o número está em "Inferências".

## 1. Carga e disparo: etapas, quadros e pose do corpo

### Takeaway
Nenhuma fonte dá uma tabela canônica de "acumular, carregar, segurar, disparar, sustentar, dissipar". O que as fontes confirmam é um contraste de ritmo: antecipação lenta e longa, disparo de 1 a 3 quadros, e pose com joelhos dobrados e corpo travado contra a carga, com overshoot e acomodação depois.

### Cited Findings
- Os impactos duram de 1 a 3 quadros. Há alto contraste entre antecipação lenta e disparo rápido. Variar a velocidade (estouro rápido, fumaça lenta) dá textura — [Sakuga Glossary (Skool)](https://skool.com/sakuga-design-club-8919/sakuga-glossary); [yelzkizi, anime FX](https://yelzkizi.org/anime-fx-blender-after-effects-tutorial/)
- Ritmo de "super golpe" relatado por um praticante: carga rápida, câmera lenta quando a carga completa, velocidade normal no disparo — [RealtimeVFX, feedback de super move](https://realtimevfx.com/t/feedback-fighting-game-character-super-move/9250)
- Os VFX foram remapeados no tempo para bater com os "hit stops" da animação do personagem — [80.lv, kit de VFX de combate](https://80.lv/articles/check-out-this-set-of-combat-vfx-built-for-easy-animation-creation)
- Exemplo de carga em jogo: a Aura Sphere do Lucario (Smash Ultimate) começa a carregar no quadro 9 e leva 90 quadros (a 60 fps, 1,5 s) para encher. O aviso de "carga cheia" aparece 1 quadro depois do ponto real — [SSBWiki, Lucario neutral special](https://www.ssbwiki.com/Lucario_(SSBU)/Neutral_special). Golpes carregáveis do Smash aceitam até 60 quadros (1 s) de carga — [SSBWiki, Charge](https://www.ssbwiki.com/Charge)
- Pacote de sprites de "carga" em pixel art: 4 cargas elementais, cada uma com laço de 6 quadros — [sangoro, charging animations](https://sangoro.itch.io/charging-animations)
- A pose de antecipação é a base. A pose de overshoot dá o "estalo" que o cérebro lê como impacto. Antecipação mais longa e quadros segurados fazem golpes pesados parecerem mais pesados — [Gnomon, Animating Stylized Attacks](https://ilm.thegnomonworkshop.com/blog/animating-stylized-attacks-in-maya/)
- Dobrar os joelhos baixa o quadril e "guarda energia, como uma cobra enrolada" — [Peachpit, Animating Martial Arts](https://peachpit.com/articles/article.aspx?p=22803)
- Pés ficam plantados a menos que o peso force um passo. Depois do impacto: overshoot pequeno e acomodação numa base equilibrada. Acomodação demais parece bambo, de menos parece parada robótica — [Cursa, body mechanics](https://cursa.app/en/page/character-animation-starter-kit-body-mechanics-mini-shots-lift-push-sit-and-stop)
- Poses em que o corpo trava contra uma carga combinam com esforço e peso. Um brilho pode passar a energia sem muita partícula, desde que a atuação do personagem carregue o momento — [Animation Mentor](https://www.animationmentor.com/?p=89314)
- Golpes físicos travam os dois lutadores (hitstop). Projéteis normalmente travam só quem leva o golpe — [Dustloop, GGACR Attack Attributes](https://www.dustloop.com/w/GGACR/Attack_Attributes)

### Inferences
- Roteiro de carga e disparo proposto para 30 fps, montado a partir dos princípios acima (não é norma de estúdio):
  1. Acumular, 10 a 20 quadros: partículas vindo de fora para o centro (mãos), aura fraca e base baixando (joelhos dobrando).
  2. Carregar, 20 a 60 quadros, em laço: esfera nas mãos pulsando (escala 0,9 a 1,1 a cada 4 a 6 quadros), aura subindo, pedrinhas flutuando, chão tremendo de leve. Pode acelerar no fim.
  3. Segurar, 6 a 15 quadros: tudo para (câmera lenta ou hold). É o "momento cheio". Combina com um zoom lento.
  4. Disparo, 1 a 3 quadros: flash branco ou quadro de impacto, mais a pose extrema (braços esticados, tronco para a frente).
  5. Sustentar, 15 a 60 quadros: o feixe com a largura pulsando. Recuo: os pés deslizam 5 a 20% da altura do boneco para trás, deixando um rastro de poeira em cada pé.
  6. Dissipar, 10 a 20 quadros: o feixe afina de trás para a frente, faíscas caem, fumaça sobe. O boneco faz overshoot e acomoda (2 a 4 quadros de overshoot, 6 a 10 de acomodação).
- Uma mão contra duas mãos: o disparo de uma mão pede o outro braço segurando o pulso ou indo para trás como contrapeso. O de duas mãos junta os pulsos no centro do peito ou na frente do corpo. Em ambos, o pé de trás é o que trava e desliza, e o de frente fica dobrado.
- Esforço no corpo: tremor de 1 a 2 px em quadros alternados, dentes cerrados, ombros subindo e veias ou sombras mais duras. Animetudes nota que, no estilo Dragon Ball, "mais sombra = emoção mais intensa" ([Skool glossary](https://skool.com/sakuga-design-club-8919/sakuga-glossary)).

### Gaps
- Não encontrei contagens de quadros de estúdio para cada etapa da carga. O livro *Elemental Magic* (Gilland) não tem trechos abertos com números.
- Nenhuma fonte trata dos pés deslizando para trás no recuo de um disparo de energia.

## 2. Feixes e rajadas de energia

### Takeaway
O feixe estilizado é feito em camadas: um miolo branco-quente, uma faixa colorida saturada em volta, fios em espiral ou ruído rolando ao longo do feixe, uma "tampa" na origem que se desfaz em ruído, anéis de impacto no alvo e faíscas nas duas pontas. O brilho é aditivo, e a cor vai do miolo branco para a borda saturada mudando de matiz, em vez de só ficar transparente.

### Cited Findings
- Feixe estilizado (Godot), em cinco camadas. (1) Miolo: dois quads cruzados, com fade nas pontas. (2) Envoltório: cilindro com fios em espiral calculados pelo UV e deformados pelo mesmo ruído, que rolam (a velocidade de rolagem do envoltório é 1,5x a do miolo). (3) Tampa: esfera na origem cujas bordas se dissolvem com ruído animado. (4) Impacto: anéis que se expandem, deformados por ruído para não ficarem redondos perfeitos. (5) Faíscas na origem e no impacto — [Breakdown of a stylized energy beam](https://d34kmbgkaszffl.cloudfront.net/blog/breaking-down-a-stylized-energy-beam-vfx)
- Rampa de cor do mesmo feixe: base para meio com smoothstep(0,0,5) da intensidade, depois meio para miolo com smoothstep(0,45,1,0). Curva por canal: R linear, G^1,5, B^2,5. Assim, o que é intenso vira branco e o que é fraco fica na cor da base — [mesma fonte](https://d34kmbgkaszffl.cloudfront.net/blog/breaking-down-a-stylized-energy-beam-vfx)
- Brilho com valores HDR e blend aditivo — [Godot Shaders, Energy Beams](https://godotshaders.com/shader/energy-beams/). Ruído rolando no tempo, passado por smoothstep para criar o miolo quente, mais um fade vertical — [Godot Shaders, Jet thruster](https://godotshaders.com/shader/jet-engine-thrustler-shader/)
- Luz analógica: perto da fonte, a luz é "quente e densa" e cai de forma brusca. Um único blur gaussiano fica chapado. A solução é empilhar blurs de vários raios, cada um com ganho e cor próprios. O centro muda de cor ao esmaecer. Halação (halo vermelho ou laranja em fontes fortes) e bloom (névoa ciano, porque o azul espalha mais) são as duas assinaturas — [Animation Obsessive, Dangerous Light](https://animationobsessive.substack.com/p/dangerous-light)
- O brilho de cel tradicional era feito em várias passadas: uma máscara nítida com filtro de cor, mais uma passada fora de foco ou com gel fosco. O resultado é uma borda nítida com halo suave — [Animation Obsessive](https://animationobsessive.substack.com/p/dangerous-light)
- Estilo Kanada: luz e explosões com bordas retas e geometria forte, e raios de luz que criam perspectiva com o personagem no centro — [Animetudes, Kanada](https://animetudes.com/2021/07/21/yoshinori-kanada-and-the-nature-of-animation/)

### Inferences
- Receita para canvas-2D: desenhar o feixe três vezes com `globalCompositeOperation='lighter'`. Primeiro o halo (largura L×2,5, cor da borda, alfa 0,25, blur de 20 a 40 px). Depois a faixa (L, cor saturada, alfa 0,9). Por último o miolo (L×0,35, #FFFFFF). Largura pulsando: L·(1 + 0,08·sin(2π·f/4) + 0,05·ruído(f)), ou seja, um ciclo a cada 4 quadros mais um tremor aleatório com semente fixa.
- A ponta do feixe é uma "cabeça" redonda 1,3 a 1,6x mais larga que o corpo, com franjas ou "dedos" de energia para trás. A cabeça avança rápido (atravessa a tela em 4 a 8 quadros) e o corpo vem cheio atrás dela.
- Paleta (inferida das regras de rampa): miolo #FFFFFF, faixa intermediária a 60 a 80% do valor, borda com saturação máxima. Ciano e azul: #FFFFFF, #9FF3FF, #00B7FF. Amarelo e laranja: #FFFFFF, #FFF27A, #FF8A00. Roxo: #FFFFFF, #E2A8FF, #8A2BFF.
- Luz no personagem e no chão: uma elipse aditiva no chão embaixo do feixe (cor da borda, alfa 0,3 a 0,5), um "rim light" no lado do boneco virado para o feixe e o resto do cenário escurecido 20 a 40% enquanto o feixe dura (fica mais fácil ver o feixe).

### Gaps
- Não achei valores de largura nem tempos de avanço da ponta medidos em produções.

## 3. Auras

### Takeaway
Uma aura legível tem um elemento sólido ligado ao corpo (um círculo ou "cesto" brilhante), línguas de chama ou faíscas por cima, chamas na frente dos pés para dar volume e uma cor própria do personagem. Fogo e eletricidade são animados em laços curtos, segurando desenhos (em 2s e 3s), e o raio é irregular.

### Cited Findings
- Aura elétrica de jogo de luta: faíscas girando em volta de um círculo sólido central. O círculo liga as faíscas ao personagem, e o brilho dele mostra onde o personagem está e quanto poder tem. Os revisores sugeriram fazer o círculo pulsar ou ser oval e girar, pôr um "cesto" semiesférico embaixo da aura de fogo e chamas na frente, por cima dos pés — [RealtimeVFX, Fire auras for a fighting game](https://realtimevfx.com/t/fire-auras-for-a-fighting-game/2576)
- A cor da aura identifica o personagem. Pôr o brilho direto no corpo mudava as cores do personagem, então o brilho foi para o círculo — [mesma fonte](https://realtimevfx.com/t/fire-auras-for-a-fighting-game/2576)
- Fogo e fumaça chapados, feitos de campos de cor sem contorno (Nakamura), contra o fogo líquido e orgânico de Kanada. Linhas dentro dos efeitos ("wakame shadows") — [Animetudes, The Kanada style now](https://animetudes.com/2021/07/09/the-kanada-style-now/)
- Fogo de toon por shader: ruído remapeado acima de um corte e arredondado para baixo (floor) em degraus. O corte varia com a altura na tela, para a chama "subir" — [Godot Shaders, Stylized 3D Fire and Smoke](https://godotshaders.com/shader/stylized-3d-fire-and-smoke/)

### Inferences
- Tipos (síntese):
  - Aura de chama: línguas em forma de gota que nascem na base, sobem 1,5 a 2,5x a altura do boneco em 8 a 12 quadros, afinam e se soltam no topo. Em 2s ou 3s, com troca de desenho a cada 2 a 3 quadros.
  - Aura elétrica: o contorno do corpo mais arcos em zigue-zague que mudam todo quadro (em 1s), ficam visíveis 1 a 2 quadros e somem por 1 a 3.
  - Aura de fumaça ou sombra: bolhas escuras lentas (em 3s), subindo 0,5 a 1 px por quadro, com borda dura e núcleo mais claro.
- Procedural determinístico: usar um ruído com semente fixa e "quantizar o tempo", t_q = floor(f/2)·2, para imitar desenhos em 2s. Contorno de chama: o raio de cada ponto do contorno é r0 + A·ruído(ângulo·k, t_q − y·velocidade), com o corte por degrau (step) e 2 a 3 tons.

### Gaps
- Nenhuma fonte deu contagem de quadros do laço de aura de produções de anime.

## 4. Explosões

### Takeaway
A explosão estilizada segue "aparecer, transformar-se, quebrar, espalhar, sumir". O flash dura 1 a 2 quadros. O tamanho máximo, com a onda de choque, aparece em cerca de 4 a 5 quadros. Depois a fumaça e os destroços demoram muito mais. Ficam formas simples, chapadas ou em dois tons, esferas que incham e viram fumaça, destroços em cubos e o miolo que nunca encolhe de repente.

### Cited Findings
- O estouro inicial dura no máximo 1 quadro, 2 no máximo. O tamanho máximo (área visível) dura cerca de 4 a 5 quadros. As faíscas atingem o tamanho máximo nessa mesma janela, e a onda de choque some junto. Fumaça e destroços de fogo crescem e ficam mais tempo. O miolo deve continuar crescendo, porque um quadro muito claro seguido de queda brusca no tamanho do miolo faz a explosão "encolher". O anel nítido puxa o olho para fora do centro (que é o foco) — [RealtimeVFX, Stylized Cartoon Explosion](https://realtimevfx.com/t/stylized-cartoon-explosion-overwatch-inspired/1767/6)
- Tutorial de Toon Boom, quadro a quadro. Impacto: 1 a 5 desce esticando, no 6 nasce o efeito em volta do contato, no 7 está na massa máxima com "buracos" como pontos fracos e de 8 a 12 os buracos crescem, ele se desfaz em pedaços que vão para fora e somem. Primeira onda de fumaça: 1 a 4 nasce do chão e se curva, 5 a 8 parte em dois grupos que seguem dois caminhos e de 9 a 11 encolhe e some. Segunda onda: 1 a 10 balança com vento alternado em "S", no 11 se solta do chão e de 12 a 16 se parte e espalha — [Envato Tuts+, How to Animate Explosion Effects](https://design.tutsplus.com/tutorials/how-to-animate-explosion-effects--cms-30960)
- Explosões de Anno: redondas e em camadas, "as chamas incham em várias esferas e viram fumaça". A onda de choque se espalha primeiro e a chama sobe depois. Estilhaços desenhados como ondulações na água. Masuo insere quadros totalmente brancos no começo ou no fim do impacto. Numa sequência de torpedo, 7 quadros de impacto, 4 deles vazios. Um torpedo se desfaz em uma série de pequenas explosões esféricas — [Animetudes, Shôichi Masuo](https://animetudes.com/2021/04/25/artist-spotlight-shoichi-masuo/)
- Kanada: a explosão começa como um simples círculo e depois sai em todas as direções. As formas ficam retas e geométricas — [Animetudes, Kanada](https://animetudes.com/2021/07/21/yoshinori-kanada-and-the-nature-of-animation/)
- Destroços em cubos ("Yutapon cubes", de Yutaka Nakamura), fumaça e fogo chapados sem linhas e destroços reduzidos e cúbicos em prédios caindo. Quase sempre em 1s, com 3s ocasionais nos impactos (Yamashita), ou 1s/2s com acentos em câmera lenta (Nakamura) — [Animetudes, The Kanada style now](https://animetudes.com/2021/07/09/the-kanada-style-now/); [Skool glossary](https://skool.com/sakuga-design-club-8919/sakuga-glossary)
- Explosão de anime com formas de nuvem distintas em vez de simulação, camadas separadas (estouro, fumaça, destroços), gradientes de cor que sugerem a forma e o movimento e fumaça escura contra luz forte. Na prática, uma explosão radial para o flash e várias nuvens escalonadas crescendo para fora para a fumaça — [yelzkizi](https://yelzkizi.org/anime-fx-blender-after-effects-tutorial/)
- Explosão estilizada em 3D (EmberGen): formas simples, ruído grande e fraco para manter a silhueta limpa, quantização baixa (poucos tons na paleta), AO forte e "dilate" alto na fumaça para formas sólidas. A saída vira flipbook — [80.lv, anime-inspired explosions with EmberGen](https://80.lv/articles/making-anime-inspired-stylized-3d-explosions-with-jangafx-s-embergen)

### Inferences
- Tempos propostos a 30 fps (adaptados dos números acima, que valem de 24 a 30 fps):
  - Pequena (soco, faísca, granada de desenho): flash 1 quadro, bola de fogo até o máximo em 3 a 4, anel de choque em 4 a 5, fumaça 12 a 20, total de cerca de 0,8 s.
  - Média (rajada no chão): flash 1 a 2, quadro de impacto ou branco 1 a 2, bola até o máximo em 5 a 6, anel 5 a 6, destroços em arco 15 a 25, fumaça rolando 30 a 45, brilho residual (afterglow) 20 a 30, total de 1,5 a 2 s.
  - Enorme (cidade, cogumelo): tela branca 2 a 4 quadros (ou a sequência de Masuo, branco, preto, branco), cúpula crescendo devagar de 20 a 40 quadros (as coisas grandes parecem lentas), anel de poeira correndo pelo chão de 15 a 30, coluna e cogumelo de 60 a 120, câmera tremendo de 20 a 40 quadros e diminuindo.
- "Boil" da fumaça: redesenhar o contorno a cada 2 a 3 quadros com ruído de semente nova (t_q), mantendo a massa. Sombra da fumaça é uma segunda forma (offset para baixo e para o lado contrário à luz), em degrau duro, nunca degradê.
- Destroços: arco parabólico (y = y0 + v·t + ½g·t²), girando, com cubos ou triângulos chapados, 6 a 20 peças, e as maiores mais lentas. Quicam ou somem ao tocar o chão.

### Gaps
- *Elemental Magic* (Gilland, cap. 5 "Fire, Smoke, and Explosions") não está acessível. Não confirmei números dele.

## 5. Raio, faíscas, fogo e fumaça

### Takeaway
O raio é feito em 1s, com holds irregulares (2, 1, 3 quadros) e flash entre os golpes. As faíscas são traços retos e curtos que nascem rápido e caem com gravidade. O fogo e a fumaça são em 2s e 3s, em formas que se partem e somem.

### Cited Findings
- Animador de efeitos tradicional: "quando animo coisas como raios, costumo animar em 1s" — [Skillshare, Johannes Fast](https://www.skillshare.com/en/classes/traditional-animation-how-to-animate-energy-and-lightning-effects/996095661)
- Hold de raio: 2 quadros, depois 1, depois 3, com flash branco entre os golpes — [Adobe, animate lightning](https://www.adobe.com/au/learn/animate/web/animate-lightning-photoshop)
- Tutorial de eletricidade em Clip Studio: 12 quadros a 12 fps — [Clip Studio Tips, 3 Magical Effects](https://tips.clip-studio.com/es-es/articles/7688?org=1)
- Raio em *Gunbuster* com ciclo irregular de cerca de 4 ou 5 quadros, não um laço simples de 2 ou 3 — [Animetudes, Masuo](https://animetudes.com/2021/04/25/artist-spotlight-shoichi-masuo/)
- Raio reto e angular (Kanada) contra raio curvo em zigue-zague (Kutsuna) — [Animetudes, Kanada style now](https://animetudes.com/2021/07/09/the-kanada-style-now/)
- Fumaça não tem esqueleto e pode dobrar à vontade. Os princípios de todo efeito são aparecer, transformar, quebrar, espalhar e sumir — [Envato Tuts+](https://design.tutsplus.com/tutorials/how-to-animate-explosion-effects--cms-30960)
- O curso de FX de Jason Keyser (VFX Apprentice) trabalha bola de fogo, raios, brilhos e "blips negativos", com animação straight-ahead e limpeza de formas negativas na dissipação — [VFX Apprentice, Applied Foundations](https://www.vfxapprentice.com/courses/applied-foundations-animations)

### Inferences
- Raio procedural: deslocamento recursivo do ponto médio (de 4 a 6 níveis, desvio de 0,25 a 0,5 do comprimento do segmento, caindo pela metade a cada nível), com 1 a 3 ramos laterais. Nova semente a cada 1 a 2 quadros. Desenho em três passadas (halo, cor, miolo branco de 1 a 2 px). Vida: 1 a 3 quadros acesos e 1 a 4 apagados, com sequência pseudoaleatória fixa (ex.: 2,1,3,1,2). Pode pôr 1 quadro de tela clara a cada golpe.
- Faíscas: 8 a 30, cada uma um traço de comprimento proporcional à velocidade, nascendo com velocidade alta, com atrito (v·0,85 por quadro), gravidade e 6 a 15 quadros de vida, mudando de cor do branco para o amarelo e do laranja ao sumir.
- Fogo chapado: 3 tons (miolo amarelo claro, meio laranja, borda vermelha) mais um contorno escuro opcional. Línguas sobem e se soltam no topo em pedaços que encolhem.

### Gaps
- Faltaram números de produções para fogo e fumaça em contagens exatas (além do tutorial Tuts+).

## 6. Flashes de impacto, tela branca, inversão de cor, tinta de tela e bloom

### Takeaway
O quadro de impacto dura de 1 a 3 quadros, é monocromático (silhueta preta e branca ou inversão de cor) e marca o instante do contato. Tela branca no começo ou no fim do impacto é recurso clássico. Hitstop (congelar o golpe) e tremor de câmera curto completam a sensação de força.

### Cited Findings
- Quadros de impacto são planos estilizados, normalmente monocromáticos, em explosões, tiros e socos. Duram de 1 a 3 quadros. Variações são linhas concêntricas, flash de transição e inversão (negativo) — [Know Your Meme, Impact frames](https://knowyourmeme.com/memes/cultures/impact-frames); [TV Tropes, Monochrome Impact Shot](https://tvtropes.org/pmwiki/pmwiki.php/Main/MonochromeImpactShot)
- Personagem branco num fundo preto, ou o contrário — [Roblox DevForum, Advanced impact frames](https://devforum.roblox.com/t/advanced-impact-frames/2468478)
- Quadros de impacto preto e branco em UE5 feitos com 7 materiais de pós-processamento, cada um ativo 1 quadro, espalhados por 12 quadros com repetições — [80.lv, MHA-style attack VFX](https://80.lv/articles/my-hero-academia-style-attack-vfx-in-unreal-engine-5/)
- Masuo põe quadros todos brancos no início ou no fim do impacto. São 7 quadros de impacto, 4 vazios — [Animetudes, Masuo](https://animetudes.com/2021/04/25/artist-spotlight-shoichi-masuo/)
- Quadros de impacto geométricos simples (linha Imaishi), figurativos com poucas cores (Nakamura) e quadros abstratos parados que "apagam" a ação (Yoshiyama) — [Animetudes, Kanada style now](https://animetudes.com/2021/07/09/the-kanada-style-now/)
- Hitlag no Smash Ultimate: ⌊(dano·0,65 + 6)·multiplicadores⌋ a 60 fps. Um golpe de 15% dá cerca de 15 quadros, o limite é 30 e o elétrico multiplica por 1,5 — [SSBWiki, Hitlag](https://www.ssbwiki.com/Hitlag)
- Um bom tremor é forte por 1 ou 2 quadros e some rápido — guia de game feel citado em [busca: UE5 game feel](https://uhiyama-lab.com/en/notes/ue/game-feel-hit-feedback/) (fonte secundária)
- Bloom com deslocamento para ciano longe do centro branco (*Akira*), halação vermelha em explosões e granulado de filme para o brilho não parecer estéril — [Animation Obsessive](https://animationobsessive.substack.com/p/dangerous-light)
- "Kagenashi": cores chapadas sem sombra. "Sombras claras e antinaturais" nos personagens durante os efeitos (Yamashita) — [Animetudes, Kanada style now](https://animetudes.com/2021/07/09/the-kanada-style-now/)

### Inferences
- Pacote de impacto a 30 fps (convertido do hitlag a 60 fps: dividir por 2): hitstop de 3 a 8 quadros em golpe médio e de 8 a 15 em golpe enorme. Quadro de impacto de 1 a 3 quadros. Tremor de câmera de 8 a 12 px nos quadros 1 e 2, caindo a cada quadro (×0,6). Depois, tinta de tela da cor do poder (alfa 0,15 a 0,3) por 10 a 20 quadros, e bloom de 2 a 3 raios somados.
- Sequência de branco e inversão para golpe enorme: quadro 1 todo branco, quadro 2 silhueta preta num fundo branco (ou o negativo da cena, `filter: invert(1)`), quadro 3 branco, e depois volta a cena com a explosão já grande. Regra 9 do dono: a legenda nunca por cima, então nesses quadros a legenda pode sumir.

### Gaps
- Nenhuma fonte primária dá números de hitstop para produções de anime (os números são de jogos).

## 7. Como jogos e produções fazem isso de forma procedural e determinística

### Takeaway
A base dos efeitos estilizados em tempo real é ruído com rolagem, rampa de cor, máscaras, erosão de alfa com step/smoothstep (bordas duras de toon), quantização em degraus e flipbooks pré-renderizados. Tudo isso dá para repetir com ruído de semente fixa e tempo quantizado, então o render em blocos sai sempre igual.

### Cited Findings
- Erosão de alfa: step dá pixel todo opaco ou todo transparente (borda dura, serrilha). Smoothstep entre um mínimo e um máximo suaviza a borda — [vfxdoc, alpha erosion](https://vfxdoc.readthedocs.io/en/latest/shaders/alpha-erosion/)
- Dissolve: compara o ruído com um limiar que segue o "quanto dissolveu", com uma borda emissiva onde o limiar está passando. Usar smoothstep para não serrilhar — [gamedev.net, sprite dissolve](https://gamedev.net/shaderlab/14-sprite-dissolve-effect/); [fork](https://gamedev.net/shaderlab/64-sprite-dissolve-effect-fork/)
- Fogo e fumaça de toon: ruído acima de um corte, floor em degraus e corte que varia com a altura — [Godot Shaders](https://godotshaders.com/shader/stylized-3d-fire-and-smoke/)
- UV rolando com tempo × vetor de velocidade, e bloom tratando o brilho de contornos com cor HDR — [Mirza Beig, dissolve parte 2](https://mirzabeig.substack.com/p/unity-tutorial-dissolve-shader-part-2)
- Simulação estilizada exportada como flipbook para não desenhar quadro a quadro — [80.lv EmberGen](https://80.lv/articles/making-anime-inspired-stylized-3d-explosions-with-jangafx-s-embergen)
- Artigo técnico sobre fumaça em toon (NPR, 2006) disponível — [DigiPen, toonsmoke PDF](https://faculty.digipen.edu/~gherron/references/References/NPR/mf-2006-toonsmoke.pdf) (não li o conteúdo)

### Inferences
- Para o estúdio (three.js + Remotion, 30 fps):
  - Nunca usar `Math.random()`. Usar um PRNG com semente (mulberry32) e ruído simplex com semente fixa, tudo calculado a partir de `useCurrentFrame()`. Assim cada bloco renderiza igual.
  - "Desenho em 2s/3s": t = floor(f/N)·N antes de calcular o ruído. Isso dá o "boil" de anime de graça e deixa o render mais barato.
  - Shader de explosão em three.js: uma esfera ou sprite com `MeshBasicMaterial` personalizado (ShaderMaterial). Alfa = step(limiar(t), ruído(pos·escala + t·velocidade)). Cor = rampa de 3 tons por floor(ruído·3)/3. Borda clara no limiar (smoothstep estreito). O limiar sobe de 0 a 1 ao longo da vida para a "erosão" final.
  - Brilho: `UnrealBloomPass` (threshold 0,8, strength 1 a 2,5, raio 0,4 a 0,8), ou em canvas, 2 a 3 cópias aditivas com blur diferente. Na GPU integrada, prefira o canvas com blur pré-calculado ou sprites de brilho radial em vez de bloom em tela cheia.
  - Partículas: `InstancedMesh` ou `Points` com posições calculadas analiticamente a partir de f (posição = p0 + v0·t + ½g·t²), sem integrar quadro a quadro. Assim, pular para qualquer quadro dá o mesmo resultado.

### Gaps
- Não achei palestras GDC sobre VFX de anime com números abertos dentro do limite de buscas. As palestras de Guilty Gear Xrd e Genshin existem, mas não foram verificadas aqui.
