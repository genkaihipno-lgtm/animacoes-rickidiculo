# Rigging 2D/2.5D de papel recortado e design de personagem (Live2D, Spine, Moho, Harmony) + currículo de design de animação

> Pesquisa de 15/12/2026. Fontes oficiais (docs Live2D, README do Rhubarb, Toon Boom, Godot) e blogs de animadores. Vários manuais da Toon Boom (Harmony 22/24 "How to Rig a Cut-out Character", "Fix articulations") deram 404 na busca; os trechos deles aparecem só como resumo da busca, então são citados com essa ressalva. O fórum do Moho (lostmarble.com) não abriu (página de redirecionamento).

## 1. Como os programas profissionais fingem a virada da cabeça e do corpo

### Takeaway
O Live2D usa um ângulo de cabeça de ±30 (até ±45) com **um deformador por peça do rosto**, cada um com 3 poses em X e 3 em Y; os cantos diagonais são gerados automaticamente. O lado longe fica mais estreito e o perto mais largo. Passando de uns 30 a 45 graus, Moho e Harmony **trocam o desenho** (switch layer ou drawing substitution, numa turnaround de vistas fixas) em vez de deformar mais. O corpo gira bem menos que a cabeça: o padrão do Live2D é ±10.

### Cited Findings
- Parâmetros padrão do Live2D: ParamAngleX, Y e Z vão de -30 a 30 (padrão 0). ParamBodyAngleX, Y e Z vão de **-10 a 10**. Olho aberto vai de 0 a 1, eyeball X e Y de -1 a 1, sobrancelha (Y, X, ângulo e forma) de -1 a 1, MouthForm de -1 a 1, MouthOpenY de 0 a 1, Breath de 0 a 1, e cabelo frente, lado e trás de -1 a 1. — [Live2D Standard Parameter List](https://docs.live2d.com/en/cubism-editor-manual/standard-parameter-list/)
- A regra do Live2D é olho e boca em 0 = fechado e 1 = aberto. A faixa pode ser estendida em passos de 0,1 (olho até 1,5 ou 2, olho fechado até -0,5, boca até 1,5). Para virar mais a cabeça, usar ±45. O balanço do cabelo normalmente vem da física. — [Live2D Standard Parameter List](https://docs.live2d.com/en/cubism-editor-manual/standard-parameter-list/)
- Cada peça ganha o próprio warp deformer: contorno, cada olho, nariz, boca, cada sobrancelha, cada orelha e as mechas de cabelo (frente, lados e trás). Os do cabelo ficam aninhados (pai e filho). — [Live2D tutorial XY](https://docs.live2d.com/en/cubism-editor-tutorials/xy/)
- Princípio de perspectiva: em Angle X, **o lado de trás fica um pouco mais estreito e o da frente mais largo**. Em Angle Y, o lado de trás estreita um pouco. — [Live2D tutorial XY](https://docs.live2d.com/en/cubism-editor-tutorials/xy/)
- São 3 poses em X e 3 em Y por deformador. As diagonais vêm de "Auto Generate 4 Corners" e depois se conferem e corrigem. Sem deformador, uma única sobrancelha precisaria de cerca de 9 formas só em X e 27 com Y. — [Live2D tutorial XY](https://docs.live2d.com/en/cubism-editor-tutorials/xy/)
- Grade de cada deformador: 3×3 no olho, 2×2 em nariz pequeno, 2×3 em peça alta e 3×2 na boca ou em peça larga. O deformador pai tem de ser **pelo menos do tamanho dos filhos**, senão os filhos "caem para fora". — [Live2D tutorial XY](https://docs.live2d.com/en/cubism-editor-tutorials/xy/)
- Um defeito comum é a boca não acompanhar a cabeça. A correção é pôr todas as peças da boca num warp deformer filho do deformador de rotação da cabeça. — [Fórum Live2D](https://community.live2d.com/discussion/comment/2274); a hierarquia "peças dentro de Face Rotation" também aparece em [R3D Live2D Cookbook](https://r3dhummingbird.gitbook.io/live2d-cubism-cookbook/modeling-and-rigging/deformer-hierarchy)
- No Moho, a virada falsa de cabeça costuma prender todas as feições a um único osso que desliza dentro do formato da cabeça, com uma Switch layer em "Interpolate sub-layers", e a Smart Bone Action "morfa" as feições e o crânio da frente até 3/4. As mãos podem ter um controle que gira e mostra a pose de cada ângulo. — resumo de busca de fóruns Lost Marble ([1](https://lostmarble.com/forum/viewtopic.php?p=213723), [2](https://www.lostmarble.com/forum/viewtopic.php?p=155510)) e [AnimeStudioTutor: Control Switch Layers With Bones](https://www.animestudiotutor.com/past/control_switch_layers_with_bones/) (páginas não abertas, confiabilidade média)
- No Harmony, as mãos, os pés, os olhos e as poses de boca se trocam por **drawing substitution**, o que evita deformar as extremidades quando o membro estica. Também há rig de "full character turnaround". Um rig de exemplo (Smilez) usa uma **turnaround de 8 pontos**. — resumo de busca de [Toon Boom About Swapping Drawings](https://docs.toonboom.com/help/harmony-21/premium/cut-out-animation/about-swap-drawing.html) e [Toon Boom: Smilez](https://www.toonboom.com/?p=14311)
- O esqueleto 2D tem limite: "restrito ao plano 2D, há muita animação que não dá para fazer com esqueleto padrão". A equipe de Blightbound misturou esqueleto e quadro a quadro. — [Game Developer: Blightbound toolchain](https://www.gamedeveloper.com/programming/finding-a-suitable-toolchain-for-animating-blightbound-s-2d-characters)

### Inferences
- **Regra para o nosso boneco 2.5D:** os olhos, o nariz e a boca colados na esfera deslizam porque se movem todos juntos. A forma "Live2D" de resolver é dar a **cada feição um deslocamento horizontal próprio, proporcional à profundidade dela**. O nariz (mais à frente) anda mais que os olhos, os olhos mais que as sobrancelhas, e a orelha e o cabelo de trás andam no sentido contrário. Além disso, o olho longe se comprime em X (escala de cerca de cos(ângulo)) e o perto quase não muda. Isso equivale a projetar cada feição de um ponto 3D na superfície da esfera, em vez de colá-la num plano.
- **Faixas práticas:** cabeça fingida por deformação até ±30 graus (±45 no máximo). Acima disso, trocar o desenho (3/4, perfil, costas). Tronco no máximo ±10 graus de "virada falsa" e, acima disso, vista nova. Isso bate com os nossos módulos de 3/4 e costas (`usarAnatomia`).
- A ordem pai e filho (boca filha da cabeça) resolve "boca fora do lugar" (regra 11 do dono): a boca nunca pode ser animada em coordenada do mundo, só relativa ao crânio.

### Gaps
- Não achei número oficial de "a partir de quantos graus trocar o desenho" no Moho ou no Harmony. A faixa de ±30 a 45 é a do Live2D.
- As páginas do Moho (Lost Marble) e o manual de turnaround do Harmony não abriram, então não há números de parallax por feição.
- Não achei fonte sobre os rigs de Cuphead (quadro a quadro, não é rig) nem de Hollow Knight. Silksong é descrito como quadro a quadro só por um fã. Darkest Dungeon só tem a palestra da GDC do DD2 ([GDC Vault](https://gdcvault.com/play/1034466/Independent-Games-Summit-Critical-Combat)), sem detalhe de rig.

## 2. Como cortar e desenhar as peças para esconder as juntas e quebras comuns

### Takeaway
A articulação clássica abre um vão quando dobra demais. A correção padrão é **a ponta da peça sobrepor a vizinha em meio círculo centrado no pivô**. Com malha deformável, as juntas não precisam sobrepor, mas a malha "colapsa" em dobras fortes. Nesse caso, a correção é um osso extra na junta, pesos em degradê e os contornos alinhados às arestas da malha. A ordem das camadas se resolve com z próprio por peça, nunca mudando a hierarquia.

### Cited Findings
- Sem junta bem feita, "o boneco não se mexe direito e não fica bonito". A articulação clássica pode abrir vão se a peça dobra demais. A correção é a junta **sobrepor a outra peça em forma de meio círculo**. Com deformador, a sobreposição não é necessária, porque o deformador cria a junta. Um rig básico tem pelo menos uma hierarquia por braço e por perna, mais um master peg. — resumo de busca de [Toon Boom Getting Started: Character Building](https://docs.toonboom.com/help/animate-pro/Content/HAR/Getting_Started/007_CT_Character_Building.html) e [Toon Boom Fix articulations](https://docs.toonboom.com/help/harmony-12-2/advanced/rigging/fix-articulations.html) (as duas deram 404 ao abrir)
- Na malha do Spine, só posicionar vértices tem limite: dobrando muito, a malha colapsa na junta. A solução é pôr um osso na junta (cotovelo ou joelho) com peso nos vértices que colapsam, ou mover os vértices à mão. **O contorno precisa seguir as arestas da malha** para manter a linha sob controle. — [Fórum Esoteric/Spine: best practices for rigging mesh joints](https://ja.esotericsoftware.com/forum/d/7673-best-practices-for-rigging-mesh-joints)
- Cotovelo: a mistura entre braço e antebraço deve ser gradual. Transição dura de peso gera vinco. Teste uma junta por vez em pose extrema. — resumo de busca de [CG Cookie](https://blog.cgcookie.com/?p=11316) e de guias gerais de pintura de peso (fonte 3D, confiabilidade média)
- Usuário do Godot com Polygon2D: com dobras **acima de 90 graus** aparecem pedaços e vãos, e a deformação "vaza" para o braço e o antebraço. — [Godot Forum: Polygon2D skeleton deformation](https://forum.godotengine.org/t/polygon2d-skeleton-deformation/42814)
- No 2D, o filho é desenhado na frente do pai. **Não** se deve subir o membro na árvore para mudar a ordem, porque isso quebra a herança. Use Z próprio, "Behind Parent" ou RemoteTransform2D, que separam a ordem de desenho da hierarquia. O quadril é a raiz e o tronco é filho dele. Ponha um nó de ponta em cada extremidade. O pivô errado é a causa número 1 de "girar estranho". IK serve para mão e pé. — [Godot docs: Cutout animation](https://docs.godotengine.org/en/stable/tutorials/animation/cutout_animation.html)
- Live2D: o deformador pai menor que os filhos faz a peça escapar. — [Live2D tutorial XY](https://docs.live2d.com/en/cubism-editor-tutorials/xy/)

### Inferences
- **Para o canvas (membros desenhados como casca em volta de círculos de junta):**
  1. A ponta de cada segmento é um **círculo de raio igual à meia largura do membro, centrado exatamente no pivô**. Assim nunca abre vão em nenhum ângulo, e o equivalente em código ao "meio círculo" da Toon Boom é desenhar a casca do braço e a do antebraço com esse círculo comum.
  2. Acima de cerca de 90 graus de dobra, a parte de dentro da junta se sobrepõe e a de fora fica com a "dobra" (cunha). Dá para desenhar uma cunha de pele ou manga ou trocar por um desenho de "braço dobrado", como a substitution do Harmony.
  3. **Manga sobre o cotovelo, gola sobre o pescoço e queixo sobre o pescoço:** a peça de cima cobre a junta. O pescoço é desenhado mais comprido e passa por baixo da mandíbula, para que ao levantar a cabeça não apareça vão.
  4. Torção do tipo "candy wrapper" (antebraço girando no eixo) não existe num boneco chapado. Com esqueleto 3D, limite a rotação no eixo do osso a cerca de ±90 graus e, além disso, troque o desenho da mão (palma ou costas).
  5. Perda de volume: ao encurtar um membro em perspectiva, **mantenha a largura** e encurte só o comprimento. Nunca escale a peça inteira.
  6. Braços cruzados ou à frente do corpo: z por peça calculado pela profundidade 3D da junta (mão, cotovelo) em relação ao tronco a cada quadro, como no RemoteTransform/Z do Godot. A ordem fixa "braço longe atrás, braço perto na frente" quebra quando o braço cruza.
- Checklist de teste de rig: girar cada junta até o limite, uma de cada vez, em quadros seguidos, olhando o vão, a ponta que escapa e a ordem de camada.

### Gaps
- Não achei fonte primária com o termo "candy wrapper" aplicado a rig 2D. É um termo do skinning 3D (linear blend skinning), e a correção 2D acima é uma inferência.
- Os números exatos de sobreposição (por exemplo, "x% da largura") não apareceram em nenhuma fonte.

## 3. Rig facial: bocas para lip sync, piscada e sobrancelhas

### Takeaway
**Seis bocas (A a F) são o mínimo** e as três extras (G, H, X) são opcionais. C é o intermediário obrigatório entre fechado e aberto, e E entre aberto e bico. A boca **chega um pouco antes do som**. A piscada típica tem uns 8 quadros a 24 fps (pálpebra fechada cerca de 2 quadros), fecha mais rápido do que abre e vem ligada a uma virada de cabeça ou de olhar, não a um relógio fixo.

### Cited Findings
- Rhubarb: A = lábios fechados com pressão (P, B, M). B = levemente aberta com dentes cerrados (a maioria das consoantes, K, S, T, e o "EE"). C = aberta (EH, AE). D = bem aberta (AA). E = levemente arredondada, nunca mais aberta que C (AO, ER). F = bico (UW, OW, W). Extras: G = dente de cima no lábio de baixo (F, V); H = língua atrás dos dentes, aberta entre C e D (L longo); X = repouso relaxado (pausas). — [README do Rhubarb Lip Sync](https://github.com/DanielSWolf/rhubarb-lip-sync)
- **C é o intermediário entre A/B e D.** As sequências A→C→D e B→C→D precisam ficar suaves. **E é o intermediário entre C/D e F.** O formato de saída é TSV com o tempo em segundos e a letra. A boca pode **antecipar** o som (no exemplo "Hi", D aparece em 0,05 s, antes do AY). O arquivo termina sempre com a boca fechada (X ou A). O H pode nem aparecer, conforme o estilo. — [README do Rhubarb](https://github.com/DanielSWolf/rhubarb-lip-sync)
- O Rhubarb só dá bons resultados com gravação em **inglês**. — resumo de busca sobre o Rhubarb ([fork](https://github.com/wzpan/rhubarb-lip-sync))
- A Toon Boom usa as mesmas letras (A: m, b, p, h; B: s, d, j, i, k, t; C: e, a; D: A, E; E: o; F: u, oo; G: f, ph; X: silêncio) e avisa que as letras são só identificadores. — [Toon Boom Harmony 12.2: Lip sync](https://docs.toonboom.com/help/harmony-12-2/advanced/sound/lip-sync.html)
- Piscada: a Animation Apprentice fala em cerca de 8 quadros, com cerca de 2 fechados, e em piscar quando os olhos mudam de direção ([fonte](https://animationapprentice.blogspot.com/2020/09/do-animated-characters-need-to-blink.html)). A Bloop fala em 2 quadros fechando, 1 fechado e 3 abrindo, e na piscada rápida sem quadro fechado ([fonte](https://www.bloopanimation.com/blinking-animation/)). A Animation Mentor fala em 3 a 5 quadros descendo, uma pausa curta e 2 a 4 subindo, chama "piscar a cada 2 s" de conceito ultrapassado e liga a piscada a emoção e a virada rápida de cabeça ([fonte](https://www.animationmentor.com/?p=10065)). A AnimSchool fala em 3 a 10 quadros ([fonte](https://blog.animschool.edu/tag/eye-animation/)). Todos usam 24 fps como referência, segundo os resumos de busca.
- Live2D: sobrancelha com 4 parâmetros por lado (Y, X, ângulo, forma) e eyeball X/Y separado da pálpebra. — [Live2D Standard Parameter List](https://docs.live2d.com/en/cubism-editor-manual/standard-parameter-list/)

### Inferences
- **Convertendo para 60 fps** (multiplicar por 2,5): piscada padrão de cerca de 20 quadros, com uns 5 fechando, 5 fechada e 8 a 10 abrindo. Piscada rápida de 12 a 15 quadros. A piscada sai a cada mudança de olhar ou virada de cabeça e nas pausas de fala, não por timer.
- Lip sync em português: o Rhubarb não é confiável em PT-BR, mas o **conjunto de 6 + 3 bocas e as regras de intermediário (C e E) valem igual**. Dá para mapear as vogais do PT (a→D, é/e→C, i→B, ó/o→E, u→F, m/b/p→A, f/v→G, l→H, pausa→X) a partir do texto alinhado com o tempo da narração do ElevenLabs. Adiante a boca de 1 a 2 quadros a 24 fps (cerca de 3 a 5 a 60 fps) em relação ao som. (Inferência a partir do exemplo do Rhubarb.)
- Sobrancelha: tratar como 4 canais independentes (altura, posição X, inclinação e curvatura) por lado. A assimetria entre os lados é a principal ferramenta de atuação.

### Gaps
- Não achei a fonte primária da tabela de Preston Blair nem do Papagayo (conjunto de cerca de 10 bocas). Fica só a menção.
- Não há número oficial de "quantas bocas bastam" além do "mínimo 6" do Rhubarb e da Toon Boom.

## 4. Currículo de design de animação: o que é mais violado em animação barata ou automática

### Takeaway
Só consegui fontes de primeira mão sobre "uns e dois" (ones/twos). Williams: **dois para movimento normal e um para movimento muito rápido**. O contraste entre eles é o "look Disney". Os 12 princípios e os conteúdos de cursos (Gobelins, CalArts, bacharelados brasileiros) não foram verificados nesta rodada.

### Cited Findings
- *The Animator's Survival Kit* tem os capítulos "Ones or Twos?" e "The Great Ones and Twos Battle". A maioria das coisas pode ser animada em dois. Animação casada com ação ao vivo ou com pegs que andam em quadro único precisa ser em um. — [Taylor & Francis, capítulo do livro](https://www.taylorfrancis.com/books/9781136134623/chapters/10.4324/9780080519272-31) (resumo de busca)
- Williams: "dois para ações normais, um para ações muito rápidas". O "look Disney" é o contraste entre "a espessura dos dois" e "a flexibilidade dos um" nos casos especiais. — [Animation Podcast: Ones and Twos](https://animationpodcast.com/?p=34) (resumo de busca)
- Um desenho mantido por 2 quadros está "em dois". O 2D clássico usa 24 fps. — [iD Tech](https://www.idtech.com/blog/what-does-animating-on-ones-twos-and-threes-mean)
- Projetos de animação de jogos misturam esqueleto com quadro a quadro nos momentos que o esqueleto não resolve. — [Game Developer: Blightbound](https://www.gamedeveloper.com/programming/finding-a-suitable-toolchain-for-animating-blightbound-s-2d-characters)

### Inferences
- **Para o nosso 60 fps (regra 19: nunca passo 2):** o "um ou dois" de Williams vira uma decisão de **espaçamento e pausas**, não de taxa de quadros. Movimento comum: easing com poses de passagem claras. Ação muito rápida (golpe): 2 a 4 quadros com quadros de borrão (smear) ou múltiplos (cópias fantasmas do membro) no quadro de maior velocidade, que é o que o "rastro" do `lutador` já faz. O "stepped" (segurar pose) só deve aparecer como intenção (pausa dramática em câmera lenta, regra 19), nunca como quadro congelado.
- Defeitos típicos de animação automática que valem como checklist (baseados no conhecimento geral dos 12 princípios de Thomas & Johnston, **sem fonte aberta nesta rodada**): movimento linear sem easing (falta slow in/out), trajetória reta em vez de arco, tudo parando ao mesmo tempo (falta overlapping e follow-through), personagem parado "morto" (falta pausa viva com respiração, que o Live2D tem como parâmetro Breath 0 a 1), silhueta ilegível (braço na frente do corpo), simetria perfeita (twinning) e falta de antecipação antes de ação grande.

### Gaps
- Não busquei nem verifiquei: ementas de bacharelado brasileiro em Design de Animação (ex.: UFMG, UFPel), Gobelins e CalArts; os textos de *The Illusion of Life*; color script e direção de arte; e os números de espaçamento e pausas de Williams (por exemplo, a duração mínima de uma pausa). Essa parte do objetivo ficou **incompleta** por limite de chamadas e precisa de uma rodada própria.
- As regras de "turnaround / model sheet" (quantas vistas, linhas de proporção) só aparecem de forma indireta (turnaround de 8 pontos do Smilez).
