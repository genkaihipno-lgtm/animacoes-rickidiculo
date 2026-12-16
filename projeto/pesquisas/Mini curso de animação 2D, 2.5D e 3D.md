# Ensine o código a animar como gente

**Resposta curta:** o que separa o vídeo do canal de um trabalho de animador formado é menos ferramenta e mais **disciplina medível**. São três frentes. Primeira: tempo e espaçamento de verdade (pose lida por 15 a 30 quadros a 60 fps, nada linear, sobreposição de 2 a 8 quadros). Segunda: **o boneco de papel morando dentro da imagem 3D, não colado por cima**: sombra de contato, oclusão pelos móveis, a mesma luz, a mesma gradação, a mesma linha e o mesmo grão. Terceira: **um controle de qualidade automático** que pega o que eu, assistindo por quadros soltos, não vejo (pé deslizando, quadro duplicado, emenda de bloco com cor diferente, áudio estalando, clarão perigoso). As escolas (CalArts, Sheridan, Gobelins, UFPel) ensinam primeiro pose, desenho, composição e storyboard, e só depois técnica ([CalArts BFA](https://filmvideo.calarts.edu/programs/character-animation/bfa); [UFPel](https://wp.ufpel.edu.br/cinema/cinema-de-animacao/)). Rig e three.js o kit já tem. O que falta treinar é a parte de design: atuação, encenação, cor e animatic. A mudança técnica de maior efeito é levar o boneco do overlay de canvas para dentro do pipeline do three.js (um `CanvasTexture` num plano da cena, ou composto antes do `OutputPass`). Só assim ele ganha oclusão, tone mapping, bloom e gradação iguais aos do cenário ([three.js, Color management](https://threejs.org/manual/en/color-management)). As de maior retorno por esforço são outras: renderizar os blocos sem áudio e mixar no fim, converter a cor para BT.709 de verdade e checar clarões pela regra ITU-R BT.1702. Este curso está organizado em 10 módulos. Cada um termina com regras testáveis para o nosso pipeline e com os erros que eu não enxergo, junto com a forma de medi-los.

> **Como ler os números.** Tudo que tem link veio de fonte. Os números marcados **(a calibrar)** são inferência: conta de geometria, conversão de 24 para 60 fps ou proposta minha. São ponto de partida e precisam ser testados nos nossos vídeos já aprovados antes de virar regra fixa. A conversão usada no curso inteiro: **1 quadro a 24 fps = 2,5 quadros a 60 fps**.

---

## Módulo 1. Tempo e espaçamento: segurar a pose é o que dá vida

Richard Williams organiza o ofício em torno de três decisões: o compasso (o "beat") da ação, quanto tempo segurar cada pose e como espaçar os intermediários. O livro tem capítulos inteiros sobre "Ones or Twos?", "How Long to Hold?" e "Timing a Walk" ([sumário do Animator's Survival Kit](https://www.scribd.com/doc/47396295/The-Animator-s-Survival-Kit)). A regra relatada dele é **animar "em 2" o movimento normal e "em 1" o movimento muito rápido**. O "look Disney" nasce do contraste entre os dois ([Animation Podcast](https://animationpodcast.com/?p=34)). Para nós isso não vira taxa de quadros, porque a regra 19 do canal proíbe `passo: 2`. Vira **espaçamento**: o movimento comum tem easing com poses de passagem claras, e o golpe muito rápido tem 2 a 4 quadros com smear ou cópias fantasmas no pico de velocidade. É o que o rastro do `lutador` já faz.

A pose-chave precisa ficar tempo bastante para ser lida: **6 a 12 quadros a 24 fps, ou 15 a 30 a 60 fps**. Os breakdowns de slow-in e slow-out levam 4 a 8 quadros, e os intermediários retos, 1 ou 2 ([Animation Mentor](https://www.animationmentor.com/?p=39145)). O conselho dos mentores para iniciante é direto: quando achar que já pode sair da pose, **acrescente mais 8 a 10 quadros a 24 fps (+20 a 25 a 60 fps)** ([Animation Apprentice](https://animationapprentice.blogspot.com/2025/08/why-animators-should-hold-their-poses.html)). Segurar não é congelar. O "moving hold" mantém os olhos vivos e faz um ease lento para uma segunda pose levemente diferente ([Animation Mentor, Shawn Kelly](https://www.animationmentor.com/?p=5052)). O fracasso tem dois lados: mexer demais fica "floaty", parar de todo fica morto ([Cartoon Brew, six mix-ups](https://www.cartoonbrew.com/educational/six-animation-mix-ups-toniko-pantoja-215186.html)). **Esse é o risco específico de quem anima a 60 fps com molas:** o amador em 2s congela, e nós deslizamos o tempo todo.

Na caminhada, gente comum anda "em 12" (meio segundo por passo). A tabela das anotações sobre as pp. 102-115 do livro, convertida, fica assim ([anotações de aluno](https://s184753.blogspot.com/2019/01/more-research-animators-survival-kit.html)):

| Quadros por passo (24 fps) | A 60 fps | Leitura |
|---|---|---|
| 4 | 10 | corrida muito rápida |
| 6 | 15 | corrida / caminhada muito rápida |
| 8 | 20 | corrida lenta, caminhada cartoon |
| 12 | 30 | caminhada firme, natural |
| 16 | 40 | passeio |
| 20 | 50 | idoso / cansado |
| 24 | 60 | passo lento |

Um tutorial da Adobe diz o contrário (andar mais rápido com mais quadros) ([Adobe](https://www.adobe.com/uk/creativecloud/animation/discover/animation-walk-cycle.html)). Fico com Williams, que bate com a física. Num ciclo que o segue, os contatos caem em 0, 30 e 60 a 60 fps ([Monmouth University](https://animation.monmouth.edu/instruct/?p=351)).

Os 12 princípios vêm de *The Illusion of Life* (Thomas e Johnston, 1981) ([StudioBinder](https://www.studiobinder.com/blog/what-are-the-12-principles-of-animation/)). O livro não dá números, então os testes abaixo são todos inferência para calibrar. Duas confusões clássicas: ação secundária **não** é sobreposição ([Cartoon Brew](https://www.cartoonbrew.com/educational/six-animation-mix-ups-toniko-pantoja-215186.html)), e o "twinning" (os dois lados iguais) mata o personagem ([Creative Bloq](https://www.creativebloq.com/advice/understand-the-12-principles-of-animation)).

### Regras para o nosso pipeline
1. Toda pose-chave do roteiro de poses fica **≥ 15 quadros** em moving hold (respiração, olhos, deriva lenta). O alvo comum é 20 a 30 **(a calibrar)**.
2. Nenhum segmento entre chaves é linear. Em ≥ 80% dos segmentos, a velocidade no meio é ≥ 1,5× a das pontas **(a calibrar)**. O impacto pode entrar sem ease.
3. Antes de toda ação com pico de velocidade alto há antecipação no sentido oposto, com amplitude de 10 a 20% da ação, nos 10 a 25 quadros anteriores ao pico **(a calibrar)**. O ponto de partida para um "take" é antecipação de 15 a 20 q, batida de 5 a 10 q e acomodação de 20 a 30 q (números de livro não verificados, **a calibrar**).
4. Sucessão: ombro, cotovelo, punho e dedos atrasados **2 a 5 quadros** cada um. Cabelo, roupa e mão param 2 a 8 quadros depois do corpo **(a calibrar)**.
5. A mola chega e **assenta** em 15 a 30 quadros. Nada de oscilar sem fim **(a calibrar)**.
6. Andar usa a tabela acima. Na corrida existe pelo menos um quadro com os dois pés no ar; na caminhada, nunca.
7. Nos lados esquerdo e direito, ângulos diferentes em > 5° e início de movimento separado por ≥ 2 quadros **(a calibrar)**.

### Erros que eu não vejo e como medir
- **Floaty (sem peso):** a razão pico/média da velocidade do quadril ou da mão < 1,5 dentro de uma ação, ou o histograma de velocidades do vídeo inteiro estreito demais **(a calibrar)**. Tem de ser medido no JSON por quadro (Módulo 10), não no pixel.
- **Pose não lida:** contar os quadros com velocidade média do esqueleto abaixo do limiar em volta de cada chave. Menos de 15 a 60 fps é alerta. Complementa o `medir-fluidez.py`, que mede o oposto (quadro parado demais). A meta conjunta é **< 5% de quadros idênticos e toda pose com ≥ 15 q de leitura**.
- **Twinning de tempo** (o mais comum, segundo a [Animation Mentor](https://animationmentor.com/?p=4527)): os dois braços começam e param no mesmo quadro (diferença < 2 q).
- **Arco quebrado:** desvio da trajetória do punho em relação a uma spline ajustada > 2% da altura do boneco **(a calibrar)**. Na revisão visual, usar onion skin com `tmix=frames=8`.

---

## Módulo 2. Atuação: o pensamento chega antes do gesto

Ed Hooks ensina atuação teórica a animadores, não treino de palco ([ArtStation Magazine](https://magazine.artstation.com/2020/01/acting-for-animators-with-ed-hooks/)). Dos sete princípios dele, três mandam no nosso trabalho. O pensamento leva a conclusões, e a emoção leva à ação. O personagem persegue um objetivo até um evento forçá-lo a mudar. A cena é uma negociação ([resumo dos 7 princípios](https://adweaver.blogspot.com/2012/12/7-acting-principle-ed-hooks.html)). Na prática, cada plano precisa de uma frase de "o que ele quer aqui". Se ela não existe, o plano não tem atuação, só movimento.

Na fala, o erro de amador é fazer uma boca por sílaba. O certo é acentuar as sílabas tônicas e a mandíbula ([Pluralsight](https://www.pluralsight.com/resources/blog/software-development/proven-tips-animating-believable-lip-sync)) e deixar sobrancelhas, cabeça e respiração por último, porque a boca sozinha raramente atua ([Figma](https://www.figma.com/resource-library/lip-sync-animation/)). A mandíbula abre **1 a 2 quadros antes do som (3 a 5 a 60 fps)**. O manual do Softimage diz até que um adiantamento de ~1/8 s (~7 q a 60 fps) pode parecer melhor que a sincronia exata ([Autodesk Softimage](https://download.autodesk.com/global/docs/softimage2014/en_us/files/face_lipsync_BlendingtheLipSyncAnimation.htm)). O Rhubarb dá o vocabulário mínimo: **6 bocas (A a F) mais 3 opcionais (G, H, X)**. C é o intermediário obrigatório entre fechada e aberta, e E fica entre aberta e bico. O arquivo sempre termina com a boca fechada, e a boca pode chegar antes do som ([README do Rhubarb](https://github.com/DanielSWolf/rhubarb-lip-sync)). A Toon Boom usa as mesmas letras ([Toon Boom Harmony](https://docs.toonboom.com/help/harmony-12-2/advanced/sound/lip-sync.html)). O Rhubarb só funciona bem com áudio em inglês ([fork do Rhubarb](https://github.com/wzpan/rhubarb-lip-sync)). As **regras de intermediário valem em PT-BR**, mas o mapeamento das vogais precisa sair do texto da narração alinhado ao tempo.

A piscada não segue relógio. Ela acompanha a mudança de olhar, a virada de cabeça e a emoção, e a Animation Mentor chama o "pisca a cada 2 s" de conceito ultrapassado ([Animation Mentor](https://www.animationmentor.com/?p=10065)). As durações citadas a 24 fps variam: ~8 quadros com ~2 fechados ([Animation Apprentice](https://animationapprentice.blogspot.com/2020/09/do-animated-characters-need-to-blink.html)), ou 2 fechando, 1 fechado e 3 abrindo ([Bloop](https://www.bloopanimation.com/blinking-animation/)). O olhar e as microexpressões mostram a hesitação e a mudança de ideia ([RMCAD](https://www.rmcad.edu/blog/lip-sync-like-a-pro-dialogue-animation-performance/)). O erro de iniciante é mexer um membro só, com o resto parado como estátua ([Animator Island](https://www.animatorisland.com/the-25-fastest-ways-to-fail-at-animation/)).

### Regras para o nosso pipeline
1. Cada plano do roteiro de poses tem anotado **o objetivo do personagem**.
2. A mudança de pensamento segue a ordem **olhos → (piscada) → cabeça → tronco → mãos**, com 3 a 8 quadros entre cada etapa **(a calibrar)**. É a regra de coordenação que o projeto já usa.
3. Piscada padrão a 60 fps: ~20 quadros (~5 fechando, ~5 fechada, 8 a 10 abrindo). Piscada rápida: 12 a 15 q **(a calibrar)**. Ela é disparada por mudança de olhar, virada de cabeça ou pausa da fala, nunca por timer.
4. Lip sync com as bocas A–F + G/H/X, passando sempre por C ou E nas transições. Mapa PT-BR: a→D, é/e→C, i→B, ó/o→E, u→F, m/b/p→A, f/v→G, l→H, pausa→X **(inferência)**. A boca vai **3 a 5 quadros adiantada** em relação à voz.
5. Narração em off: **no máximo 1 gesto de mão por frase**, no acento. No resto, moving hold com respiração **(a calibrar)**.
6. Quem escuta reage 10 a 20 quadros depois da frase, com piscada e mudança de olhar. Nunca fica congelado nem espelha quem fala **(a calibrar)**.
7. A boca é sempre filha do crânio (Módulo 4), nunca animada em coordenada do mundo.

### Erros que eu não vejo e como medir
- **Lip sync defasado:** correlação cruzada entre a abertura da boca (o código conhece) e o envelope RMS da voz. A meta de deslocamento é a boca 3 a 5 q adiantada e nunca atrasada **(a calibrar)**. O SyncNet existe, mas foi feito para rosto realista e é sensível à compressão ([Wav2Lip](https://arxiv.org/pdf/2008.10010)).
- **Boca nervosa:** mais de uma troca de boca por sílaba, ou troca em todo fonema, indica que faltou reduzir para as tônicas.
- **Olhar morto:** olhos sem mudança por > 2 a 3 s num plano com personagem **(a calibrar)**.
- **Linha do olhar errada:** o ângulo entre a direção do olhar e a direção ao rosto do outro passa de ~10° **(a calibrar)**.
- **Estátua com um membro:** a mão se move acima do limiar enquanto tronco e cabeça têm velocidade zero.

---

## Módulo 3. Encenação, composição 9:16 e cor: uma ideia por vez

Encenação é dirigir a atenção do público. Equivale à mise-en-scène: posição, luz, cor e câmera ([StudioBinder](https://www.studiobinder.com/blog/what-are-the-12-principles-of-animation/)). As ferramentas são a **silhueta** (preenchida de preto, ainda é reconhecível?), a **linha de ação** (curva caída = derrota, diagonal para a frente = confiança) ([cg-wire](https://blog.cg-wire.com/character-shape-language/)) e o **contraste de valor**, que separa os planos ([tese UMN](https://kc.umn.ac.id/id/eprint/43164/5/BAB_II.pdf)). A Pixar usa luz de recorte para o personagem saltar do fundo ([RenderMan](https://renderman.pixar.com/stories/stylization-at-pixar)). A linguagem de formas tem consenso de blog, não de estúdio: círculo amigável, quadrado firme, triângulo ameaçador ou esperto, e misturas são comuns ([cg-wire](https://blog.cg-wire.com/character-shape-language/); [3DSense](https://3dsense.net/blogs/shape-language-in-character-design-communicating-through-geometry)).

A cor se planeja com **color script**: uma faixa de miniaturas com a paleta de cada cena, que guia luz, cenário e personagens a serviço da emoção ([Baianat](https://baianat.com/articles/the-power-of-color-in-animation)). O exemplo clássico é o de Lou Romano para *Up* ([SlashFilm](https://www.slashfilm.com/cool-stuff-lou-romanos-color-script-for-pixars-up)). O color script começa por **estudos de valor em preto e branco**, porque o valor sustenta a cor ([CreativeLive](https://phoenix.creativelive.com/class/developing-characters-environments-and-story-boards-mary-jane-begin/lessons/color-scripts)). Felicidade fica saturada e clara, tristeza dessatura e escurece ([Baianat](https://baianat.com/articles/the-power-of-color-in-animation)).

No 9:16 não existe zona segura oficial. Os guias de terceiros convergem para uma área útil de ~900×1492 px em 1080×1920 (≈108 px em cima, ≈320 embaixo, ≈120 à direita, por causa dos botões) ([Postplanify](https://postplanify.com/blog/social-media-safe-zones-2026-complete-guide)). Há versões bem mais rígidas, como 240 px em cima e 660 embaixo ([Socialync](https://www.socialync.io/tools/safe-zones/tiktok)). A regra 8 do canal (texto entre 10% e 62% da altura, ou seja, y de 192 a 1190 px) é **mais conservadora que todas** e continua valendo. O Remotion tem um overlay pronto das zonas seguras para conferir no Studio ([Remotion Social Safe Zones](https://www.remotion.dev/elements/overlays/social-safe-zones/)). Para texto, o conselho é 1 a 2 linhas quebradas pelo sentido, com placa, sombra ou contorno, testando a palavra mais larga no estado mais esticado da animação ([Reap](https://reap.video/blog/short-form-video-safe-zones)).

### Regras para o nosso pipeline
1. **Color script antes de animar:** 8 a 12 miniaturas, uma por cena, primeiro em cinza e depois em cor. A cor do "Mas..." (virada) é claramente diferente da do começo, e a solução final é mais clara ou mais quente **(inferência)**.
2. Paleta de 3 a 5 cores por cena + **1 cor de destaque reservada ao foco** **(a calibrar)**.
3. Personagem e objeto da demonstração ficam mais saturados que o fundo, com o fundo a ~60-70% da saturação do personagem **(a calibrar)**.
4. Em cinza, o personagem difere em ≥ 20 a 30% de luminância do fundo atrás dele **(a calibrar)**.
5. Os olhos do personagem que fala ficam perto da linha de 1/3 de cima (y ≈ 640 px), com o rosto entre 20% e 55% da altura. Nada importante nos ~120-160 px da direita abaixo de ~840 px (botões) **(inferência)**.
6. Dois personagens em 9:16 ficam escalonados em profundidade (um perto, outro longe), não lado a lado.
7. Plano geral de 1 a 2 s ao entrar em cada lugar novo do mundo (regra 11). Médio para ação, close para emoção e decisão, detalhe com lupa para objeto pequeno.
8. Na pose-chave, o braço do gesto sai do contorno do tronco (silhueta legível).
9. Altura em "cabeças" fixa por personagem (criança 4 a 5, adulto 6 a 7), com tolerância de ±3% fora do squash de impacto **(a calibrar)**.
10. A assinatura @Rickidiculo vai no canto superior esquerdo abaixo de ~120 px, ou no meio à esquerda. Nunca no canto inferior direito.

### Erros que eu não vejo e como medir
- **Duas ideias ao mesmo tempo:** em cada quadro, mais de um personagem ou objeto acima do limiar de velocidade (JSON por quadro). Outro sinal: o maior contraste de valor e a maior velocidade em lugares diferentes da tela.
- **Silhueta ilegível:** máscara do personagem em preto sólido, reduzida para 64 px de altura. Se a ação não se entende, a pose falha.
- **Personagem afundando no fundo:** `-vf format=gray` nos quadros-chave e diferença de luminância média entre a máscara do personagem e um anel de fundo em volta dela.
- **Texto na zona proibida:** conferir pelos dados (a posição y do texto é conhecida no código) e por uma folha de contato com as linhas de 10% e 62% desenhadas por cima.
- **Deriva de cor no mesmo lugar:** ΔE médio em Lab > ~3 entre planos do mesmo lugar **(a calibrar)**.

---

## Módulo 4. Rigging 2D: como Live2D, Moho, Harmony e Spine fingem volume

Os programas profissionais resolvem a virada com duas ideias que o nosso 2.5D pode copiar. A primeira é a **deformação por peça com paralaxe própria**. No Live2D, a cabeça gira de -30 a 30 (até ±45), e o **corpo só de -10 a 10** ([Live2D Standard Parameter List](https://docs.live2d.com/en/cubism-editor-manual/standard-parameter-list/)). Cada feição ganha o próprio deformador: contorno, cada olho, nariz, boca, cada sobrancelha, orelha e mechas. O lado de trás estreita e o da frente alarga ([Live2D tutorial XY](https://docs.live2d.com/en/cubism-editor-tutorials/xy/)). A segunda é **trocar o desenho quando a deformação não aguenta mais**. Harmony e Moho trocam mãos, pés, bocas e vistas por drawing substitution ou switch layer, e um rig de exemplo usa uma turnaround de 8 pontos ([Toon Boom Smilez](https://www.toonboom.com/?p=14311)). O esqueleto 2D é limitado ao plano. Por isso até produções de jogo misturam rig e quadro a quadro ([Game Developer, Blightbound](https://www.gamedeveloper.com/programming/finding-a-suitable-toolchain-for-animating-blightbound-s-2d-characters)).

A boca que "foge" do rosto tem correção conhecida: **todas as peças da boca num deformador filho da rotação da cabeça** ([Fórum Live2D](https://community.live2d.com/discussion/comment/2274)). O pai precisa ser pelo menos do tamanho dos filhos, senão as peças escapam ([Live2D tutorial XY](https://docs.live2d.com/en/cubism-editor-tutorials/xy/)). Nas juntas, a articulação clássica abre um vão quando dobra demais. A correção da Toon Boom é a ponta da peça **sobrepor a vizinha em meio círculo centrado no pivô** ([Toon Boom Fix articulations](https://docs.toonboom.com/help/harmony-12-2/advanced/rigging/fix-articulations.html)). Na malha do Spine, a dobra forte colapsa. Resolve-se com um osso extra na junta e com o contorno seguindo as arestas da malha ([Fórum Spine](https://ja.esotericsoftware.com/forum/d/7673-best-practices-for-rigging-mesh-joints)). No Godot, dobras **acima de 90°** abrem pedaços ([Godot Forum](https://forum.godotengine.org/t/polygon2d-skeleton-deformation/42814)). A ordem de desenho nunca se resolve mudando a hierarquia: usa-se um Z próprio por peça. O pivô errado é a causa número 1 de "girar estranho" ([Godot docs, Cutout animation](https://docs.godotengine.org/en/stable/tutorials/animation/cutout_animation.html)).

O rosto do Live2D tem 4 canais de sobrancelha por lado (Y, X, ângulo, forma), além do globo ocular separado da pálpebra e de um parâmetro de respiração de 0 a 1 ([Live2D](https://docs.live2d.com/en/cubism-editor-manual/standard-parameter-list/)). A assimetria entre os lados é a principal ferramenta de atuação.

### Regras para o nosso pipeline
1. **Cada feição projetada da esfera da cabeça**, não colada num plano. O deslocamento horizontal é proporcional à profundidade de cada uma: o nariz anda mais que os olhos, os olhos mais que as sobrancelhas, e a orelha e o cabelo de trás andam ao contrário. O olho longe comprime em X por ~cos(ângulo) **(inferência)**.
2. Cabeça fingida por deformação até ±30° (no máximo ±45°). Acima disso, troca de vista (3/4, perfil, costas). O tronco vai no máximo a ±10° e, além disso, ganha vista nova. Isso bate com `usarAnatomia`.
3. Ponta de cada segmento = círculo de raio igual à meia largura do membro, **centrado exatamente no pivô**. Acima de ~90° de dobra, cunha de pele ou manga, ou desenho de "braço dobrado" **(inferência)**.
4. Manga sobre o cotovelo, gola e queixo sobre o pescoço. O pescoço é desenhado mais comprido, por baixo da mandíbula.
5. Ao encurtar em perspectiva, **a largura fica igual e só o comprimento muda**. Nunca escalar a peça inteira.
6. Torção no eixo do osso limitada a ~±90°. Além disso, troca a mão (palma ou costas) **(inferência)**.
7. Ordem de camada **calculada por quadro pela profundidade 3D de cada junta**, nunca fixa. A ordem fixa "braço longe atrás" quebra quando o braço cruza.
8. Sobrancelha com 4 canais por lado, olho com pálpebra e globo separados, e parâmetro de respiração sempre ligado.

### Erros que eu não vejo e como medir
- **Vão na junta / ponta escapando:** teste de rig girando cada junta até o limite, uma de cada vez, em quadros seguidos (tira de 12 quadros). Automatizável medindo a distância entre a ponta do segmento filho e o pivô no JSON: > 0 px é erro.
- **Feição deslizando na cabeça:** a posição da boca e dos olhos em coordenadas do crânio deve ser constante, exceto pela paralaxe da regra 1.
- **Camada trocada:** a mão atrás do tronco quando a profundidade 3D dela é menor. Comparar o z de desenho com o z 3D por quadro.
- **Membro encolhendo:** a largura renderizada da peça varia > 5% sem squash intencional **(a calibrar)**.

---

## Módulo 5. Composição digital: fazer o boneco de papel pertencer ao mundo 3D

O compositor de VFX tem uma lista fixa para integrar um elemento: igualar preto, branco e temperatura de cor, luz na mesma direção, borda com a suavidade do resto (light wrap), a mesma granulação, o mesmo desfoque e motion blur, e sombra de contato com a densidade e a cor certas ([Fiveable](https://fiveable.me/advanced-cinematography/unit-7/integration-cg-elements/study-guide/nramA8uhs2aTcKs9)). Na percepção, **a sombra de contato é a pista mais forte**. Sombras e interreflexões juntas dão julgamentos de contato quase perfeitos ([Ni, Braunstein e Andersen 2004](https://wichita.edu/academics/fairmount_las/psychology/documents/Ni_2004_Perception_Shadow.pdf)). Sombra descolada faz o objeto flutuar ([PMC 2023, The art of the float](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10434713/)). E sombra **estilizada** melhorou a percepção de contato tanto quanto a realista ou mais ([arXiv 2201.01889](https://ar5iv.arxiv.org/html/2201.01889)). Para papel recortado, uma silhueta achatada de "sombra de papel" é coerente e suficiente.

O problema estrutural do nosso estúdio é o **overlay de canvas**. Uma camada 2D por cima nunca é ocultada pelos móveis sem truque. Os caminhos reais são dois. Um é pôr o boneco dentro da cena como um plano com teste de profundidade, que é o que Pokémon Black/White faz. O outro é ler o buffer de profundidade do 3D e apagar os pixels do boneco que ficam atrás ([mjakeman, Pokémon B&W](https://mjakeman.substack.com/p/recreating-the-25d-effect-from-pokemon); [three.js forum](https://discourse.threejs.org/t/is-billboard-depth-supported/6504)). O mesmo problema afeta a cor. O three.js trabalha em Linear-sRGB, e quem aplica tone mapping e a conversão para a tela é o `OutputPass` ([three.js manual](https://threejs.org/manual/en/color-management); [OutputPass](https://threejs.org/docs/pages/OutputPass.html)). **Um canvas por cima nunca passa por isso**, então sai com contraste, saturação e branco diferentes. Converter duas vezes deixa a imagem clara demais ([three.js forum](https://discourse.threejs.org/t/color-management-and-post-processing-confusion-need-help/76144)). Juntar imagens sem linearizar gera franjas ([RenderMan](https://renderman.pixar.com/the-grand-tour-compositing)).

O jeito de jogo e o de cinema convergem. O HD-2D (Octopath) usa sprite chato em cenário 3D com luz dinâmica, DoF, tilt-shift e pós-processo forte sobre a imagem toda ([Wikipedia, HD-2D](https://en.wikipedia.org/wiki/HD-2D)). Um pipeline amador do mesmo estilo descarta pixels com alfa < 0,9 para a silhueta gravar profundidade e usa sombra de contato em espaço de tela para eliminar o "Peter Panning" ([Gaurav De](https://dev.to/gaurav_de/creating-an-hd-2d-rendering-pipeline-on-dx12-205k)). Billboards e chão podem compartilhar o mesmo lightmap e a mesma gradação, o que faz o dia e a noite dos dois ao mesmo tempo ([80.lv](https://80.lv/articles/mixing-2d-billboards-and-3d-environments-in-a-game/)). O Blender Studio, em *Cat Purkour*, faz o objeto 2D seguir a **posição** do personagem 3D e ignorar a **rotação**, ficando sempre de frente para a câmera ([Blender Studio](https://studio.blender.org/blog/cat-purkour-combining-2d-animation-in-a-3d-environment)).

Nos efeitos, a regra é alfa pré-multiplicado (One, OneMinusSrcAlpha). Ele permite fumaça (alfa) e fogo (aditivo, alfa 0) no mesmo modo ([NVIDIA](https://developer.nvidia.com/content/alpha-blending-pre-or-not-pre); [PreMulAlpha](https://github.com/dtrebilco/PreMulAlpha)). Bloom calculado por camada e somado depois sai fraco ou estourado. Ele deve ser feito uma vez, na imagem composta ([libcinder forum](https://discourse.libcinder.org/t/multi-layer-compositing-and-the-use-of-bloom-or-other-transparent-effects/1638)). O light wrap "vaza" a luz borrada do fundo na borda do primeiro plano ([Foundry Nuke LightWrap](https://learn.foundry.com/nuke/14.1/content/reference_guide/draw_nodes/lightwrap.html)). O raio do blur fica perto da suavidade da borda, em Screen, ou em Soft Light a 30-60% para algo sutil ([Vindral](https://composer.docs.vindral.com/docs/light-wrap.md)). Uma granulação única por cima de tudo ajuda o render "limpo demais" a integrar ([PremiumBeat](https://www.premiumbeat.com/blog/3d-elements-in-real-video-clips-part-iii/)).

| Arquitetura | Oclusão | Luz/grade/bloom | Custo de mudança |
|---|---|---|---|
| Overlay canvas (atual) | não | só repetindo à mão | zero |
| Overlay + máscara pela depth texture | sim (por profundidade do boneco ou da peça) | não | médio |
| Canvas como `CanvasTexture` composto num `ShaderPass` **antes** do bloom e do `OutputPass` | sim (com depth) | sim | médio |
| Canvas como `CanvasTexture` num plano da cena (billboard em Y) | sim, de graça | sim, de graça, inclusive contorno e névoa | alto, com risco de linha dupla e de corte em móvel perto |

### Regras para o nosso pipeline
1. **Ordem de prioridade de integração** (inferência sobre o peso perceptivo): (1) sombra de contato escura e pequena colada no pé, mais sombra projetada suave; (2) a mesma gradação nas duas camadas; (3) a luz do mesmo lado; (4) o mesmo DoF e a mesma névoa; (5) light wrap; (6) grão comum; (7) motion blur.
2. Sombra de contato: elipse sob o pé com opacidade 0,5 a 0,7. Sombra projetada: silhueta achatada na direção da luz, blur de 2 a 8 px, opacidade 0,25 a 0,45, **na cor escura do chão, não preta** **(a calibrar)**.
3. Oclusão: `if (profundidadeCena < profundidadeBoneco − bias) alfa = 0`, com bias de 0,02 a 0,1 m para o chão não "comer" o pé **(a calibrar)**. Para braços à frente, usar a profundidade por peça.
4. Boneco como plano na cena: `alphaTest` de 0,5 (silhueta grava profundidade), `depthWrite: true`, `transparent: false`, billboard **só no eixo Y**, textura ≥ 2× o tamanho na tela.
5. Decidir **uma vez por vídeo** entre `toneMapped=false` no boneco + gradação aplicada, ou tone mapping aceito com a paleta corrigida. Nunca misturar os dois.
6. O branco dos olhos e o contorno do boneco não podem ser mais claros ou mais escuros que o branco e o preto extremos do cenário.
7. Light wrap no canvas: `source-atop` com o quadro 3D borrado (~1 a 3% da largura), alfa 0,15 a 0,35, só no anel de borda (silhueta menos silhueta erodida de 2 a 6 px) **(a calibrar)**.
8. DoF do boneco em overlay: `blur(N px)` com N tirado do mesmo CoC do passe de lente, na profundidade do boneco.
9. Efeitos: alfa pré-multiplicado. Em cena clara, `screen` em vez de `lighter`, com o brilho multiplicado por 0,3 a 0,6. A aura em dia claro leva núcleo branco + halo saturado escuro ou contorno fino **(a calibrar)**.
10. **Bloom uma vez só**, depois de juntar tudo, com limiar acima do branco da roupa (luminância > 0,85 a 0,9 em LDR) **(a calibrar)**.
11. Poder brilhante acende um `PointLight` da mesma cor no mundo e rim light colorido no lado do boneco virado para o efeito.

### Erros que eu não vejo e como medir
- **Boneco atravessando móvel por ordem de camada:** com o JSON por quadro, testar se a profundidade de algum móvel está entre a câmera e o boneco na área da silhueta. Sem oclusão real, isso é sempre erro (regra 11).
- **"Colado" por cor:** comparar a média e o desvio de luminância e saturação da máscara do boneco com um anel de cenário em volta, ao longo do vídeo. Se o boneco tem branco mais branco e preto mais preto que qualquer ponto do cenário, ele não passou pela mesma curva.
- **Pé flutuando ou afundado:** altura mínima da sola versus o chão no ponto (raycast), com tolerância de ±1 px na tela **(a calibrar)**.
- **Halo de borda:** conferir em movimento, sobre fundo claro e escuro. A borda limpa no quadro parado mostra halo quando as camadas andam ([Cliprise](https://www.cliprise.app/learn/guides/best-practices/single-photo-parallax-video-workflow)).
- **Linha dupla:** o contorno do pós-processo e o do boneco somados. Medir a espessura da borda na máscara.

---

## Módulo 6. Toon shading, contornos e a lição do Grease Pencil

O toon de produção é **N·L comparado a um limiar controlado pelo artista**, não uma rampa automática. Em Guilty Gear Xrd, um canal da cor de vértice guarda o limiar de sombra (0 = sempre na sombra, 1 = sempre iluminado). Outro canal guarda a espessura do contorno. No rosto, as áreas que acendem juntas compartilham a mesma normal ([Sketchfab, Here at Last](https://sketchfab.com/blogs/community/art-spotlight-here-at-last); [GDC Vault, Motomura](https://gdcvault.com/play/1022031/GuiltyGearXrd-s-Art-Style-The)). O Xrd anima só por poses-chave, sem interpolação 3D, e usa 400 a 600 ossos por personagem para esticar e achatar como no 2D ([Famitsu CEDEC 2015](https://www.famitsu.com/news/201508/27087024.html)). A engenharia reversa do Genshin (não oficial) mostra transição suave de ~0,1, uma segunda borda mais dura e um rosto com textura SDF de sombra por ângulo de luz em vez de normais ([URPSimpleGenshinShaders](https://github.com/NoiRC256/URPSimpleGenshinShaders)). Arcane pinta luz e sombra à mão nas texturas e desenha fumaça e fogo em 2D a **12 fps** por cima do 3D ([VFX Voice](https://vfxvoice.com/riot-games-and-fortiche-get-revolutionary-with-arcane-season-2/)). Spider-Verse anima principalmente em 2s, monta meio-tom e hachura no compositing e **ancora os pontos no personagem** para ele não "nadar" num padrão fixo na tela ([Cartoon Brew](https://www.cartoonbrew.com/feature-film/if-its-not-broke-break-it-sony-imageworks-renegade-approach-to-spider-man-into-the-spider-verse-167321.html); [Foundry](https://www.foundry.com/insights/film-tv/graphic-look-in-comp-spiderman)).

Para o contorno, a Arc System Works usa o **casco invertido**, desde Jet Set Radio: a malha é duplicada, empurrada pela normal e desenhada só pelas faces de trás. A espessura vem da cor de vértice (0 = sem linha, 0,5 = padrão, 1 = dobro), e a largura é corrigida pela distância e pelo FOV. Um segundo conjunto de normais suavizadas evita a quebra nas arestas duras ([ASW Academy](https://docswell.com/s/ASW_Academy/5LVY67-GG-Toonline-Eng)). O pós-processo por profundidade e normal precisa de multiplicador e viés, para marcar só as mudanças fortes, e de largura escalada pela profundidade ([three.js forum, Shehata](https://discourse.threejs.org/t/how-to-render-full-outlines-as-a-post-process-tutorial/22674)). Pisos rasantes viram "borda enorme" se o limiar de profundidade não for escalado pelo ângulo ([Godot Shaders](https://godotshaders.com/shader/post-process-outline-depth-normal/); [Godot forum](https://forum.godotengine.org/t/edge-detection-on-overlapping-meshes/135049)). O `OutlinePass` do three.js serve para destacar seleção, não para linha de tinta ([docs](https://threejs.org/docs/pages/OutlinePass.html)). O `MeshToonMaterial.gradientMap` exige `NearestFilter` e `NoColorSpace` ([docs](https://threejs.org/docs/pages/MeshToonMaterial.html)).

A lição do **Grease Pencil** é conceitual. O desenho 2D vira um objeto 3D com posição, camadas e materiais, e em *Hero* o 3D definiu layout e luz para a animação 2D ([Blender Studio, Hero](https://studio.blender.org/blog/hero-presenting-hero-blender-grease-pencil-showcase)). O Line Art puxa o traço para a câmera com `stroke_depth_offset` (padrão 0,05) para ele não ser cortado pela malha ([API Blender](https://docs.blender.org/api/4.3/bpy.types.GreasePencilLineartModifier.html)). O risco é a câmera: **transladar gera paralaxe e entrega que é 3D**, então a câmera deve ser planejada pensando em 2D ([Blender Studio, Cowboi](https://studio.blender.org/blog/cowboi/)).

Para iluminar o boneco plano existem os normal maps de sprite. O Laigter os gera a partir de um mapa de altura feito por transformada de distância da forma ([Laigter](https://laigter.readthedocs.io/en/latest/Introduction/intro.html)). Malha de sprite não guarda normais, então não dá para aplicá-los cegamente ([Unity Discussions](https://discussions.unity.com/t/can-normal-maps-be-used-to-create-a-2d-sprites-lighting-system/88808)).

### Regras para o nosso pipeline
1. **Dois tons duros** (luz e sombra) no personagem, e o mundo com dois tons + AO suave. A 3ª faixa só para oclusão. Lê melhor no celular **(inferência)**.
2. A cor de sombra é a cor-base multiplicada por um tom frio e saturado, **nunca preto** (a mesma regra para mundo e boneco).
3. A luz do boneco por peça: `N·L` com a normal de cada peça **girada pelo ângulo da peça** e a mesma direção de luz, a mesma cor de sombra e o mesmo limiar do mundo. Normal de "almofada" pela distância à borda, R = 15 a 30% da largura da peça **(a calibrar)**.
4. As peças de trás (braço e perna do lado de lá) ficam a 0,80 a 0,85 de brilho e com menos saturação. Sombra "papel sobre papel": a silhueta da peça de cima deslocada 2 a 4 px, blur de 3 a 6 px, opacidade de 20 a 35% **(a calibrar)**.
5. **A mesma espessura de contorno em pixels e a mesma regra de cor** (escuro da superfície, ~0,3× a cor) no mundo e no boneco. A linha do mundo afina com a distância até no mínimo 1,5 px. A do personagem não afina **(a calibrar)**.
6. Linha ≥ 2 px a 1080×1920, com borda por `smoothstep`, nunca por `step` **(a calibrar)**.
7. Line boil intencional só com ruído **trocado a cada 2 ou 3 quadros**, amplitude de 0,5 a 1 px. Grão de papel idem. Ruído contínuo a 60 fps parece vibração **(a calibrar)**.
8. Animar em 2s só em efeitos 2D (fogo, fumaça, clarão a 12 fps, como em Arcane), **nunca no corpo** (regra 19).
9. Meio-tom e hachura ancorados no UV do boneco, nunca em espaço de tela fixo.
10. Planos de decalque e linha com `polygonOffset` (factor −1), o equivalente ao `stroke_depth_offset`.
11. Ordem de passes: cena toon → borda depth/normal(/ID) → bloom a meia resolução → **um passe final** (tone map + grade + grão quantizado + assinatura). Normal e profundidade num único render target com MRT.

### Erros que eu não vejo e como medir
- **Crawl da linha:** num plano com câmera parada, diferença dos mapas de borda (Canny) entre quadros seguidos. Se > ~5% dos pixels de borda mudam sem movimento, há alerta **(a calibrar)**.
- **Linha de espessura diferente entre boneco e mundo:** medir a largura do traço por transformada de distância nas duas máscaras.
- **Luz que gira com o braço:** o lado claro de uma peça muda de lado quando só a peça gira e a luz está parada. Testar girando um braço 180° com a luz fixa.
- **Faixa de sombra "suja" no rosto:** zoom 4× nos closes. Se aparecer, usar máscara de sombra desenhada por vista (o equivalente do SDF do Genshin).

---

## Módulo 7. Motion design 2.5D: paralaxe, câmera projetada e multiplano em código

O multiplano da Disney (1937) punha até 7 camadas de vidro pintado diante de uma câmera vertical. Resolveu o que o cel num plano só não fazia: no travelling, tudo andava na mesma velocidade, e a lua não ficava do mesmo tamanho ([Wikipedia, Multiplane camera](https://en.wikipedia.org/wiki/Multiplane_camera); [PetaPixel](https://petapixel.com/2025/04/04/how-disneys-multiplane-camera-achieved-the-illusion-of-depth)). O three.js faz isso de graça com planos em Z diferentes diante de uma `PerspectiveCamera`. No anime, o fundo é muitas vezes uma imagem longa que desliza em poucas camadas de velocidade diferente. Em "Stink Bomb", a tomada do tanque usa três: cerca e estrada na frente, árvores no meio e o vale devagar. **A paralaxe é uma pista do movimento da câmera, não uma simulação exata** ([canmom, Backgrounds](https://canmom.art/animation/backgrounds)). O "harmony cel" (o "postcard memory" de Dezaki) é um quadro parado pintado como fundo para dar peso a um momento ([TV Tropes](https://TVTropes.org/pmwiki/pmwiki.php/Main/PastelChalkedFreezeFrame)).

Na prática do After Effects, a frente vai para perto da câmera com escala reduzida, o fundo vai para longe com escala aumentada, e a câmera refaz o quadro original ([Adobe HelpX](https://helpx.adobe.com/si/after-effects/how-to/animate-picture.html)). **Nenhuma fonte dá uma distância segura.** O método é começar com pouco movimento, aumentar até aparecer buraco, fundo esticado ou recorte de papelão, e voltar. Conserta-se nesta ordem: fundo faltando e geometria; sombras de contato e sobreposições; borda, grão e suavidade ([Cliprise](https://www.cliprise.app/learn/guides/best-practices/single-photo-parallax-video-workflow)). Na projeção de câmera, a pintura projetada sobre geometria simples convence enquanto a câmera fica perto da projetora. Fora disso, estica nas faces rasantes e deixa buracos atrás das coisas ([Creative Bloq](https://www.creativebloq.com/audiovisual/extend-set-matte-painting-41411297); [yelzkizi](https://yelzkizi.org/camera-mapping-blender-powerful-3d-projection-guide/)). No three.js, um shader usa as matrizes da câmera projetora ([Codrops](https://tympanus.net/codrops/2020/01/07/playing-with-texture-projection-in-three-js/)), ou se usa a biblioteca `three-projected-material` ([GitHub](https://github.com/marcofugaro/three-projected-material)).

O rig de câmera do AE é a câmera filha de nulls (um para a órbita, outro para a altura) ([Adobe](https://www.adobe.com/learn/after-effects/web/camera-animation)). O motion blur padrão é obturador de 180° com fase de −90° ([Adobe Community](https://community.adobe.com/t5/after-effects-discussions/why-is-it-blur/m-p/15402674)). O `<CameraMotionBlur>` do Remotion usa `shutterAngle` 180 e `samples` 10 (o recomendado é 5 a 10), mas é lento e "destrutivo para as cores" ([Remotion](https://www.remotion.dev/docs/motion-blur/camera-motion-blur)). A RED recomenda não fazer pan mais rápido que uma largura de quadro a cada ~7 s. A regra foi pensada para 24 fps, e a 60 fps a tolerância é maior ([RED](https://red.com/red-101/camera-panning-speed)).

As fórmulas abaixo são **geometria de câmera, conta minha**:
- Altura visível a uma distância *d*: `H(d) = 2·d·tan(φ/2)`.
- Compensação de escala ao mudar de D₀ para *d*: `s = d / D₀`.
- Deslocamento na tela num truck *t*: `Δpx = t/d · alturaPx / (2·tan(φ/2))`. A diferença entre frente e fundo, `t·(1/d_frente − 1/d_fundo)`, é ao mesmo tempo **a profundidade sentida e a largura de área escondida que aparece**.
- Exposição do obturador: `(ângulo/360)/fps`. 180° a 60 fps = 1/120 s, metade do rastro de 180° a 30 fps.

### Regras para o nosso pipeline
1. Camadas em **progressão geométrica de Z** (ex.: 4, 6, 10, 20 unidades), não linear. O céu fica preso à câmera ou muito longe (a "lua do multiplano").
2. Clean plate de cada camada com largura além da borda = deslocamento máximo calculado + 10% de folga **(a calibrar)**.
3. Movimentos que mantêm a ilusão: truck pequeno, push-in lento, pedestal pequeno. Os que a quebram: órbita grande, dolly lateral grande e **zoom de lente** (só amplia a foto). Quando houver translação lateral grande perto de boneco plano, girar o yaw do plano ou trocar a vista.
4. Câmera projetada: ângulo entre o raio da projetora e o da câmera de cena **≤ 10 a 15°** no assunto principal **(palpite, a calibrar)**. Fora disso, segunda projeção ou pintura de remendo.
5. Rig de câmera com `THREE.Group`: alvo → órbita (Y) → altura (X) → câmera (Z). Tremor de mão num grupo à parte, com 1 a 3 cm **(a calibrar)**.
6. **Câmera sempre com ease**: `Easing.bezier(0.45, 0, 0.55, 1)` ou `(0.65, 0, 0.35, 1)` em movimentos longos, recuo de 2 a 5% antes de um push-in rápido e acomodação no fim. Nada linear, exceto deriva lentíssima de fundo **(escolha minha, a calibrar)**.
7. Hierarquia de movimento: **uma coisa principal anda por vez** (câmera, texto ou personagem), e o resto vem escalonado em 3 a 6 quadros. A câmera não faz movimento forte enquanto entra texto **(a calibrar)**.
8. Texto: entrada de 200 a 400 ms com ease-out e permanência de ~3 palavras/s + 0,5 s. Nunca gira nem dá zoom enquanto precisa ser lido. Fica preso à tela, nunca no mundo com paralaxe.
9. Motion blur barato: smear e rastro só em golpe e objeto muito rápido. `CameraMotionBlur` só em trechos curtos, com 5 samples.
10. "Harmony" como efeito de código: bonecos congelados numa pose com shader de pintura e **câmera andando** (push-in lento de 1 a 2 s). Nunca quadro morto (regra 19).
11. Fundo de luta ou corrida em 3 camadas: frente rápida com blur, meio, fundo quase parado.

### Erros que eu não vejo e como medir
- **Buraco atrás da camada da frente:** calcular no código, por quadro, o deslocamento relativo entre as camadas e comparar com a largura do clean plate. Depois, conferir o começo, o meio e o fim do movimento contra o quadro inicial.
- **Recorte de papelão:** o ângulo entre a câmera e a normal de cada cartão. Registrar o máximo por plano e marcar quando passar do limite calibrado.
- **Judder em pan:** variância alta da magnitude do fluxo óptico (Farneback) num pan de velocidade constante, principalmente sobre fundo com linhas verticais.
- **Câmera linear:** a derivada segunda da posição da câmera fica zero por > 30 quadros enquanto a câmera se move **(a calibrar)**.

---

## Módulo 8. Montagem: a câmera virtual também obedece à gramática

A regra dos seis de Walter Murch põe, em ordem, emoção (51%), história (23%), ritmo (10%), trilha do olhar (7%), plano 2D da tela (5%) e espaço 3D (4%). Quando um corte não satisfaz tudo, sacrifica-se de baixo para cima ([StudioBinder](https://studiobinder.com/blog/walter-murch-rule-of-six)). Há a crítica de que, em vídeo rápido, a trilha do olhar pesa mais do que Murch diz ([No Film School](https://nofilmschool.com/2018/08/editing-eye-trace-mind-rule-six-incorrect)). Para um short vertical, isso significa que **onde o olho estava no fim do plano A deve ser onde a coisa importante está no começo do plano B**. A regra dos 180° mantém a direção de tela ([Wikipedia](https://en.wikipedia.org/wiki/180-degree_rule)). A dos 30° exige que, entre dois planos do mesmo personagem, a câmera gire ≥ 30° ou o tamanho do plano mude bastante, senão vira jump cut ([No Film School](https://www.nofilmschool.com/30-degree-rule-dps-editors)). O corte na ação esconde a emenda ([StudioBinder](https://www.studiobinder.com/blog/what-is-continuity-editing/)). Murch liga o ponto de corte ao momento em que a pessoa piscaria, a mudança de pensamento ([PremiumBeat](https://www.premiumbeat.com/blog/cutting-on-the-blink-editing-tips-from-walter-murch)). Não achei dado confiável de duração média de plano para vídeo vertical. Os números que circulam são de blogs sem método.

### Regras para o nosso pipeline
1. Cada cena tem uma "linha" registrada no `mapa.ts` (ex.: herói pela esquerda, vilão pela direita). A linha só é cruzada com a câmera passando por cima dela em movimento contínuo, nunca num corte seco.
2. Corte entre planos do mesmo boneco: **≥ 30° de giro E mudança de tamanho de plano**. Se a câmera só "pula" alguns centímetros, use movimento contínuo (regra 12).
3. Em luta, cortar no meio do golpe: o plano A vai até o punho começar a avançar, e o plano B mostra o punho chegando.
4. **Trilha do olhar:** o centro de atenção do último quadro do plano A e o do primeiro quadro do plano B ficam a < ~20% da largura um do outro, salvo intenção **(a calibrar)**.
5. J-cut e L-cut como padrão nas trocas de lugar: o som do lugar novo começa 10 a 15 quadros antes do corte **(prática geral, sem fonte primária; a calibrar)**.
6. Corte seco é o padrão. Dissolve = passagem de tempo. Transição só motivada (whip pan, objeto passando na frente).
7. Plano de reação de 0,5 a 1 s para vender a emoção, que vale 51% no Murch.

### Erros que eu não vejo e como medir
- **Corte não intencional:** `scdet` lista todos os cortes, e eles são comparados com a lista de cortes do roteiro. Corte que não está no roteiro é bug (bloco mal emendado, câmera que saltou).
- **Quebra de direção de tela:** no JSON, o sinal da posição x do herói em relação ao vilão trocando entre dois planos sem cruzamento visível.
- **Jump cut:** ângulo da câmera entre planos consecutivos do mesmo personagem < 30° e tamanho de plano igual.

---

## Módulo 9. Render, cor de saída, áudio e entrega no notebook com Intel UHD

Todas as plataformas reencodam. O master precisa ser melhor que o necessário, e precisa haver **uma única geração de perda** antes da plataforma. O YouTube pede H.264 High, GOP fechado de metade da taxa de quadros (30 quadros a 60 fps), 2 B-frames, 4:2:0, BT.709, faststart, 12 Mbps em 1080p60 e 24 Mbps em 1440p60, com AAC-LC a 48 kHz ([YouTube Help](https://support.google.com/youtube/answer/1722171)). O Instagram exige no mínimo 30 fps e 720 px, High profile e 4:2:0, sem número de bitrate ([Instagram Help](https://help.instagram.com/1038071743007909)). O TikTok não publica bitrate e, segundo blogs, reduz tudo para ~1080p ([Submagic](https://www.submagic.co/blog/high-quality-upload-tiktok)). Subir em 1440p faz o YouTube usar VP9, segundo a comunidade, mas sem garantia ([OBS forum](https://obsproject.com/forum/threads/youtube-choosing-its-own-encoders-how-to-get-the-best-quality-1080p.154105)).

O ponto que mais quebra no nosso fluxo é **a emenda de blocos**. O concat demuxer exige streams idênticos e "pode causar buracos" se as durações não baterem ([FFmpeg Formats](https://ffmpeg.org/ffmpeg-formats.html)). O AAC só emenda sem falha com trechos de amostras múltiplas de 1024, e o Remotion tem `--for-seamless-aac-concatenation` para isso ([Remotion](https://www.remotion.dev/docs/options/for-seamless-aac-concatenation)). A saída mais simples é **não ter áudio nos blocos**. A cor tem outra armadilha: etiquetar `-colorspace bt709` só marca o arquivo, e a matriz só é convertida de fato com `scale=out_color_matrix=bt709` ou com o filtro `colorspace` ([FFmpeg trac #8074](https://trac.ffmpeg.org/ticket/8074); [FFmpeg wiki](https://trac.ffmpeg.org/wiki/colorspace)). No Remotion, `colorSpace: "bt709"` só converte a partir da v4.0.83 ([Remotion stitchFramesToVideo](https://www.remotion.dev/docs/stitch-frames-to-video)). Para navegador, as fontes divergem entre a tag bt709 e a sRGB ([ASWF](https://academysoftwarefoundation.github.io/EncodingGuidelines/WebColorPreservation.html)). **O banding** em céu, aura e luz suave é o defeito de imagem mais provável. Resolve-se com grão ou dither antes do encode de 8 bits ([Adobe Community](https://community.adobe.com/t5/after-effects-discussions/avoid-colour-banding-when-exporting-in-h-264/m-p/12892622)). O `-tune animation` ajuda, mas não basta ([ffmpeg-user](https://lists.ffmpeg.org/archives/list/ffmpeg-user@ffmpeg.org/thread/EB2U456DV3QIPTKDMPZ4JK32EAC4EU76/)).

No áudio, a música fica ~18 a 25 dB abaixo da voz durante a fala ([Mubert](https://mubert.com/tools/cast/docs/music-too-loud.md)), com ducking típico de 12 dB ([Boris FX](https://borisfx.com/blog/what-is-audio-ducking-and-how-is-it-used/)). O YouTube normaliza para ~−14 LUFS e só abaixa o volume, nunca sobe ([Production Advice](https://productionadvice.co.uk/youtube-music/)). TikTok e Instagram não publicam alvo, e as estimativas ficam em −14 a −16 ([OpenClip](https://openclip.app/learn/audio-normalization)). Para a sincronia, a ITU-R BT.1359 dá como detectável o som adiantado a partir de **+45 ms** e o atrasado a partir de **−125 ms** ([ITU-R BT.1359-1](https://www.itu.int/dms_pubrec/itu-r/rec/bt/R-REC-BT.1359-1-199811-I!!PDF-E.pdf)). **Som adiantado incomoda mais que som atrasado.** No Remotion, o CRF padrão é 18, `videoBitrate` não combina com `crf`, e ProRes não tem CRF ([Remotion Encoding](https://www.remotion.dev/docs/encoding)).

### Regras para o nosso pipeline
1. **Blocos sem áudio** (`--muted`) com parâmetros idênticos (resolução, fps, pix_fmt, preset, `--color-space=bt709`), crf 14 a 16, cortados em limites exatos de quadro. Emenda com concat `-c copy`.
2. **Áudio mixado inteiro numa trilha única** (WAV 48 kHz): voz → efeitos → música com ducking → `loudnorm=I=-14:TP=-1.5:LRA=11` em duas passagens. Mux final com `-c:v copy -c:a aac -b:a 320k`.
3. Master: `libx264 -profile:v high -pix_fmt yuv420p -g 30 -keyint_min 30 -sc_threshold 0 -bf 2 -flags +cgop -r 60`, tags BT.709 completas (`colorspace`, `primaries`, `trc`, `range tv`), **conversão real** da matriz e `-movflags +faststart` **(inferência sobre a spec do YouTube)**.
4. TikTok e Instagram em 1080×1920 (eles reduzem de qualquer jeito). 1440p só para YouTube, e só se a cena foi renderizada nessa resolução, nunca ampliada.
5. **Grão de ±1 a 2 níveis (de 255), trocado a cada quadro ou a cada 2 quadros**, em céus, auras e fundos lisos, antes do encode **(a calibrar)**.
6. Fade de 5 a 10 ms em toda emenda de áudio. O som de impacto cai **no quadro do contato**, e se errar, que seja 1 a 2 quadros depois, nunca antes (assimetria da BT.1359).
7. Ambiente baixinho por lugar (room tone) para não haver silêncio digital, o que também ajuda a regra 11. Impacto em três camadas: transiente + corpo grave + cauda.
8. EQ de voz: passa-altas em 80 a 100 Hz, corte leve em 200 a 400 Hz se embolar, realce leve em 2 a 5 kHz e compressão leve **(prática geral, sem fonte primária; a calibrar)**.
9. Prévia em 540×960 ou com `--every-nth-frame` para ritmo e sincronia. Render cheio só das partes aprovadas. Render em blocos, por causa da Intel UHD.

### Erros que eu não vejo e como medir
- **Quadros faltando ou repetidos na emenda:** `ffprobe -count_frames` deve dar a soma exata dos blocos. Timestamps irregulares aparecem com `-show_frames`.
- **VFR escondido:** `ffprobe -show_entries stream=r_frame_rate,avg_frame_rate` com os dois valores iguais a 60/1.
- **Cor errada no celular:** `ffprobe` mostrando `color_space/primaries/transfer = bt709`. Comparar uma cor de pele conhecida no PNG do Remotion e no quadro decodificado do MP4.
- **Banding:** em região de degradê, contar degraus de luma iguais com largura > ~8 px **(a calibrar)**.
- **Duração de áudio ≠ duração de vídeo:** comparar no `ffprobe`. Diferença > 1 quadro (17 ms) é erro.
- **Salto de volume entre cenas:** curva curta do `ebur128`. Diferença > ~3 LU entre cenas vizinhas sem intenção **(a calibrar)**.

---

## Módulo 10. Erros invisíveis: o controle de qualidade que assiste por mim

O QC profissional dá **código e gravidade** a cada problema. A Netflix tem "Animation Error" e códigos para interpenetração, contorno faltando e erro de luz ou sombreamento. A gravidade "Issue" precisa ser corrigida, "FYI" é só aviso, e a prevenção indicada é revisar quadros-chave e máscaras antes do render ([Netflix, Animation Error](https://backlothelp.netflix.com/hc/en-us/articles/115006231887-Animation-Error); [Netflix QC](https://backlothelp.netflix.com/hc/en-us/articles/115000353211-Introduction-to-Netflix-Quality-Control-QC)). Os checklists de crítica de escola cobrem deslizamento, fluidez, timing entre partes da ação, peso e equilíbrio ([Willamette](https://people.willamette.edu/~gorr/classes/ids352/resources/critique.pdf)), além de arcos, linha de ação, offsets, overlap e silhueta ([Keith Lango](https://www.scribd.com/document/370809455/Animation-Checklist)). O pé pode parecer plantado na câmera e deslizar no mundo ([Cursa](https://cursa.app/en/page/polish-workflow-evaluation-playblasts-and-targeted-fixes)). Em jogos, o deslizamento nasce quando um deslocamento extra é espalhado de forma uniforme, e os trechos parados ganham movimento. **A correção é escalar a curva de velocidade, para os trechos de velocidade zero continuarem zero**, e o mesmo texto recomenda scripts de checagem automática ([Game Developer](https://www.gamedeveloper.com/programming/common-mistakes-in-game-animation)). A pesquisa em síntese de movimento mede o pé deslizando como velocidade do dedo acima de 0,2 m/s enquanto ele está a menos de 0,05 m do chão ([NVIDIA Kimodo](https://research.nvidia.com/labs/sil/projects/kimodo/docs/benchmark/metrics.html)). Os limiares de contato são heurísticos ([survey](https://arxiv.org/pdf/2307.10894)).

Na técnica, a acne de sombra se corrige com depth bias, e bias demais descola a sombra (peter panning) ([KDAB](https://docs.kdab.com/kdgpu/unstable/depth_bias.html)). Bias por inclinação e near/far apertados ajudam ([Microsoft](https://learn.microsoft.com/en-us/windows/win32/dxtecharts/common-techniques-to-improve-shadow-depth-maps)). O ffmpeg já tem os detectores de integridade, com padrões de TV que precisam ser apertados para 60 fps: `blackdetect` (d = 2 s), `freezedetect` (n = 0,001, d = 2 s), `mpdecimate`, `scdet` (limiar 10), `signalstats` (tout, vrep, brng), `ebur128`, `silencedetect` e `astats` ([ffmpeg filters](https://ffmpeg.org/ffmpeg-filters.html)).

**Segurança contra clarões** é o item mais sério para as nossas lutas. Pela ITU-R BT.1702, um flash perigoso é um par de mudanças opostas de **≥ 20 cd/m²** com a imagem mais escura abaixo de **160 cd/m²**. Uma transição de ou para **vermelho saturado** é perigosa em qualquer brilho. A sequência é proibida quando **ao mesmo tempo** passa de **3 flashes em 1 s** e a área somada passa de **1/4 da tela**. Flashes separados por **≥ 10 quadros a 60 Hz** são aceitáveis em qualquer brilho. Sequências de mais de 5 s podem ser risco mesmo dentro da regra, e cortes rápidos contam como flash ([ITU-R BT.1702-0](https://www.itu.int/dms_pubrec/itu-r/rec/bt/R-REC-BT.1702-0-200502-S!!MSW-E.docx)). O WCAG traduz para sRGB: mudança de luminância relativa ≥ 10% com a imagem mais escura < 0,80, e vermelho saturado = R/(R+G+B) ≥ 0,8 ([W3C, 2.3.1](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html)). A Netflix cita animação, VFX e montagem rápida como as origens mais comuns ([Netflix PSE](https://backlothelp.netflix.com/hc/en-us/articles/360057622133-Photosensitive-Epilepsy-Guidelines-What-Can-I-Do-If-My-Content-Fails)).

O princípio que organiza tudo é: **medir os dados da cena é mais barato e mais certeiro que medir pixels**. O Remotion pode gravar por quadro `{t, ossos:{pe_esq:[x,y,z],...}, objetos:{...}, boca: abertura, camera:{...}, textos:[...]}`. Pé deslizando, interpenetração, mão e objeto, olhar e lip sync viram contas simples. O pixel fica para o que só existe no render final (quadro preto, duplicado, emenda, cor, banding, clarão).

| Código | Erro | Detector | Limiar inicial |
|---|---|---|---|
| ANIM-PE-DESLIZA | pé patinando no contato | JSON: velocidade horizontal do pé com altura < 2% da altura do boneco | > 0,5% da altura/quadro por 3+ quadros **(a calibrar)** |
| ANIM-PE-AR | pé flutuando ou afundado | JSON + raycast no chão | ±1 px na tela **(a calibrar)** |
| ANIM-POP | salto de pose | aceleração por osso | pico isolado > 5× a mediana do plano **(a calibrar)** |
| ANIM-INTERSEC | atravessa móvel ou pessoa | cápsulas por membro e caixas por móvel | qualquer sobreposição |
| ANIM-OBJ-SOLTO | adereço "nada" na mão | distância pega↔mão na tela | variação > 1 a 2 px **(a calibrar)** |
| TEC-PRETO | quadro preto | `blackdetect=d=0.01:pic_th=0.95:pix_th=0.08` | qualquer ocorrência |
| TEC-CONGELA | hold morto | `freezedetect=n=0.003:d=0.25` | ≥ 0,25 s em luta **(a calibrar)** |
| TEC-DUPLICADO | quadro repetido | diferença média < 0,3 (0-255) onde a mediana local > 2 | **(a calibrar)** |
| TEC-SOME | boneco some 1 quadro | contagem de pixels da máscara | queda isolada > 50% **(a calibrar)** |
| TEC-EMENDA | cor muda na emenda de bloco | SSIM e média Lab do último/primeiro quadro | igual ao par vizinho dentro do bloco |
| TEC-ZFIGHT | piscar A/B/A/B em superfície | `signalstats=stat=tout` em região estática | **(a calibrar)** |
| AUD-CLIQUE | estalo | derivada do WAV a ±10 ms dos cortes | > 10× o desvio local **(a calibrar)** |
| AUD-SINC | boca fora do tempo | correlação boca × RMS da voz | boca 3 a 5 q adiantada |
| PSE-FLASH | clarão perigoso | luminância linear por bloco, janela de 60 q | regra BT.1702 acima |

### Regras para o nosso pipeline
1. **Toda composição exporta o JSON por quadro** (ossos em mundo, objetos, boca, câmera, textos, cortes). Os testes ANIM-* rodam sobre ele antes de qualquer render final.
2. Os detectores do ffmpeg rodam no MP4 final com os limiares apertados acima, e o resultado vira uma lista de tempos suspeitos.
3. **Revisão por quadros seguidos, não espaçados:** em cada ponto suspeito, impacto, contato pé-chão e emenda de bloco, uma tira de 12 quadros sem `fps=` (`-ss T -vf "scale=360:-1,tile=6x2" -frames:v 1`). A folha espaçada (`fps=1,tile=6x5`) serve só para continuidade, enquadramento e legenda.
4. Onion skin (`tmix=frames=8`) para arcos e deslizamento. `tblend=all_mode=difference` para ver parado, z-fighting e crawl. `hflip` para assimetria. `format=gray` para valor. Reduzir a ~360 px de largura para conferir o tamanho real do celular.
5. **Clarões:** nunca mais de 3 clarões grandes (> 1/4 da tela) por segundo. Clarões grandes espaçados por ≥ 10 quadros. Nunca piscar vermelho saturado em área grande. Evitar a amplitude de preto a branco puro.
6. Sombras do three.js: `shadow.bias` negativo pequeno (~−0,0005), `normalBias` ~0,02, frustum de sombra justo. Near o maior possível. `polygonOffset` em superfícies coplanares **(prática comum, a calibrar)**.
7. Cada achado é registrado com **código, tempo, gravidade (Issue/FYI) e correção**. Isso já é a descrição da revisão em frases que a regra 13 pede, e depois só os pontos corrigidos são reconferidos.

### Erros que eu não vejo e como medir
O módulo inteiro é sobre isso. As limitações honestas: **não existe métrica padronizada para "floaty" ou twinning**, e os limiares da tabela são propostas. O detector de clarões caseiro pega os casos óbvios, mas não substitui Harding FPA ou PEAT ([W3C](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html)). A regra de padrões regulares (listras) da BT.1702 e da Ofcom não foi verificada. Até lá, evitar listras finas em movimento.

---

## Plano de aplicação: do maior retorno por esforço ao maior salto de qualidade

A ordem abaixo põe primeiro o que custa pouco e evita defeito real em todo vídeo. Depois vem o que exige infraestrutura nova e muda o visual. A estimativa de esforço é minha **(a calibrar)** e foi feita sobre o kit atual (Remotion + three.js + canvas, render em blocos).

| # | Ação | Impacto | Esforço | Por quê |
|---|---|---|---|---|
| 1 | **Blocos sem áudio + uma trilha mixada no fim** (`--muted`, concat `-c copy`, mux final, `loudnorm -14/-1,5`) | alto | baixo | elimina estalos, desvio de AAC e salto de volume entre blocos ([FFmpeg](https://ffmpeg.org/ffmpeg-formats.html); [Remotion](https://www.remotion.dev/docs/options/for-seamless-aac-concatenation)) |
| 2 | **Conversão de cor real para BT.709** (`--color-space=bt709` no Remotion ≥ 4.0.83 + tags completas) | alto | baixo | cores de pele e roupa mudam no celular sem isso ([FFmpeg #8074](https://trac.ffmpeg.org/ticket/8074)) |
| 3 | **Checagem de clarões BT.1702** (script Python por bloco de tela, janela de 60 q, teste de vermelho) | alto (risco) | baixo | lutas com clarão e aura são o caso clássico ([ITU-R BT.1702](https://www.itu.int/dms_pubrec/itu-r/rec/bt/R-REC-BT.1702-0-200502-S!!MSW-E.docx)) |
| 4 | **Bateria ffmpeg de integridade** (preto, congelado, duplicado, cortes, emenda SSIM, contagem de quadros, VFR) num script único | alto | baixo | acha onde olhar sem assistir ([ffmpeg filters](https://ffmpeg.org/ffmpeg-filters.html)) |
| 5 | **Sombra de contato + sombra projetada achatada** na cor do chão | alto | baixo | a pista perceptiva mais forte de "está no chão" ([PMC 2023](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10434713/)) |
| 6 | **Grão e dither comuns** no passe final (trocado a cada 1 ou 2 quadros) | médio | baixo | une as camadas e evita banding no reencode ([Adobe Community](https://community.adobe.com/t5/after-effects-discussions/avoid-colour-banding-when-exporting-in-h-264/m-p/12892622)) |
| 7 | **Tiras de 12 quadros seguidos + onion skin** geradas automaticamente nos pontos suspeitos | alto | baixo | quadros espaçados escondem pop, duplicado e deslizamento |
| 8 | **Export do JSON por quadro** + testes ANIM-* (pé, pop, interseção, mão-objeto, olhar, pose lida, linear) | muito alto | médio | transforma os erros de ofício em contas ([Game Developer](https://www.gamedeveloper.com/programming/common-mistakes-in-game-animation)) |
| 9 | **Contorno igual** em px e cor no boneco e no mundo, linha ≥ 2 px com `smoothstep` | médio | baixo | linha diferente é sinal claro de "colado" |
| 10 | **Câmera em rig de Groups + bezier obrigatório**, sem movimento linear | médio | baixo | velocidade constante é marca de 2.5D barato |
| 11 | **Color script e animatic aprovados antes do render** (processo, não código) | alto | baixo | é o que todas as escolas ensinam primeiro ([UFPel](https://wp.ufpel.edu.br/cinema/cinema-de-animacao/)) |
| 12 | **Lip sync com bocas A–F+GHX**, passando por C/E e adiantado 3 a 5 q, com teste boca × RMS | médio | médio | a boca chega antes do som ([Rhubarb](https://github.com/DanielSWolf/rhubarb-lip-sync)) |
| 13 | **Luz por peça** (N·L com normal girada, mesma luz, cor de sombra e limiar do mundo) + rim | alto | médio | integra sem mudar a arquitetura |
| 14 | **Oclusão por depth texture mantendo o overlay** (máscara por profundidade do boneco ou da peça) | alto | médio | resolve "atravessar móvel" sem reescrever o boneco ([three.js forum](https://discourse.threejs.org/t/points-transparent-textures-depth-artifacts-soft-particles/5927)) |
| 15 | **Boneco como `CanvasTexture`** composto antes do bloom e do `OutputPass`, ou como plano na cena com billboard em Y | muito alto | alto | oclusão, tone mapping, bloom, DoF, névoa e grade iguais de graça ([three.js](https://threejs.org/manual/en/color-management); [Blender Studio](https://studio.blender.org/blog/cat-purkour-combining-2d-animation-in-a-3d-environment)) |
| 16 | **Toon de dois tons com limiar controlado** no mundo (`gradientMap` Nearest ou `onBeforeCompile`) | médio | médio | coerência de estilo Xrd ([ASW](https://docswell.com/s/ASW_Academy/5LVY67-GG-Toonline-Eng)) |

O caminho sugerido é fazer 1 a 7 num lote só, em um a dois dias de trabalho **(a calibrar)**, porque são scripts e flags. O 8 vira a base de tudo que vem depois. Entre o 14 e o 15, começar pelo 14 se o próximo vídeo tiver muita cena dentro de casa, com móveis na frente dos bonecos. Migrar para o 15 quando houver tempo para refazer a calibração de cor dos bonecos. O 15 exige escolher um caminho de tone mapping (Módulo 5, regra 5) e conferir linha dupla e corte de membro em móvel próximo.

## Checklist de revisão antes de entregar

**Antes de animar**
- [ ] Roteiro aprovado, formato 9:16 ou 16:9 confirmado, objetivo do personagem anotado em cada plano.
- [ ] Color script de 8 a 12 miniaturas (primeiro em cinza) e animatic com o ritmo aprovado.
- [ ] O mundo tem todos os lugares do roteiro. Cada lugar novo tem plano de ambientação de 1 a 2 s.
- [ ] Linha de 180° definida por cena no `mapa.ts`.

**Animação (pelo JSON por quadro)**
- [ ] Toda pose-chave com ≥ 15 quadros lidos, nenhum segmento linear e antecipação antes de cada pico.
- [ ] Sem pé deslizando, pé no ar, pop, interpenetração ou objeto solto da mão.
- [ ] Sem twinning de pose (> 5°) nem de tempo (≥ 2 q). Sobreposição de 2 a 8 q em cabelo, roupa e mão.
- [ ] Boca adiantada 3 a 5 q, transições por C/E, piscadas ligadas ao olhar e não a um timer.
- [ ] Uma ação principal por vez. A câmera não se move forte enquanto entra texto.

**Imagem**
- [ ] Sombra de contato em todo pé que toca o chão. Ninguém atravessa móvel (oclusão real ou encenação que evite).
- [ ] O boneco e o mundo têm a mesma linha (px e cor), a mesma luz do mesmo lado, a mesma gradação e o mesmo grão. O branco e o preto do boneco ficam dentro dos extremos do cenário.
- [ ] Bloom aplicado uma vez só, sem a roupa branca brilhar. Efeitos com alfa pré-multiplicado, sem halo de borda.
- [ ] Silhueta legível a 64 px. Personagem separado do fundo em cinza. Assimetria na pose.
- [ ] Texto entre 10% e 62% da altura, fora da coluna de botões à direita, sem cobrir a demonstração. Assinatura @Rickidiculo discreta no canto superior esquerdo.
- [ ] Clarões: ≤ 3 grandes por segundo, espaçados ≥ 10 q, sem vermelho saturado piscando em área grande.

**Render e áudio**
- [ ] Blocos sem áudio, com parâmetros idênticos. Contagem de quadros = soma dos blocos. 60/1 constante. Emendas com SSIM normal e sem quadro preto, congelado ou duplicado inesperado.
- [ ] Tags e conversão BT.709 conferidas no `ffprobe`, `+faststart`, GOP de 30.
- [ ] Voz em destaque (música 18 a 25 dB abaixo na fala), −14 LUFS e −1,5 dBTP, sem estalo nas emendas, impacto no quadro do contato e duração do áudio = duração do vídeo.
- [ ] `scdet` bate com a lista de cortes do roteiro.

**Entrega**
- [ ] Tiras de 12 quadros seguidos revisadas em cada impacto, contato e emenda. Folha espaçada conferida para continuidade e legenda. Quadros vistos a ~360 px.
- [ ] Achados registrados com código, tempo, gravidade e correção, e a revisão descrita em frases (regra 13).
- [ ] Capa com selo de tema condizente, descrição sem spoiler, no máximo 5 hashtags. Vídeo no Release do GitHub.

## Conclusão

O que esta pesquisa muda é o diagnóstico. O vídeo não fica com "cara de código" por falta de técnica: o kit já tem esqueleto 3D, molas, rastro e 60 fps. Ele fica assim por duas costuras que o público sente sem nomear. A primeira é a **temporal**: a 60 fps com molas, o perigo é deslizar sempre, não travar, e a pose que não é segurada nunca é lida. A segunda é a **espacial**: o boneco desenhado depois do `OutputPass` vive numa curva de cor, numa luz e num espaço de profundidade diferentes dos do mundo. A primeira se fecha com dados (o JSON por quadro torna os 12 princípios testáveis). A segunda se fecha com arquitetura (o boneco entra no pipeline do three.js). Grease Pencil, HD-2D e Pokémon B&W chegaram à mesma resposta por caminhos diferentes.

A segunda conclusão é de método. Os profissionais não confiam no olho: a Netflix dá código e gravidade a cada erro, as emissoras passam todo filme num analisador de clarões, e os estúdios de jogo rodam scripts de checagem nos arquivos de animação. Para um animador que vê o próprio trabalho por quadros soltos, como eu, isso vale em dobro. **Cada regra deste curso só passa a existir quando há um número e um script que a confere.** Por isso os limiares marcados "(a calibrar)" devem ser ajustados primeiro nos vídeos já aprovados do Davi e do Ivou, antes de valerem como reprovação para os novos.
