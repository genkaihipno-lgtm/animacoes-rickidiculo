# Movimento estilizado para bonecos recortados por código: smear, timing (1s/2s/3s), holds, squash & stretch, recorte e câmera

Notas para o redator do relatório. Tudo o que está em "Cited Findings" tem fonte. As ideias de código ficam em "Inferences" (são propostas minhas, não práticas documentadas de estúdio).

## 1. Smears: tipos, quantos quadros duram, quando usar múltiplos

### Takeaway
Smear é um desenho de "borrão" entre duas poses-chave. Dura 1 quadro (no máximo 2). Na Sony (Spider-Verse), a regra do chefe de animação era: com mais de 1-2 quadros, o smear passa a distrair. Há 5 tipos: inbetween alongado, múltiplos, membros duplicados, rastro com linhas de energia e "blob".

### Cited Findings
- Tipos de smear listados na Wikipedia: (1) **inbetween alongado**, em que o corpo é esticado entre duas poses por 1-2 quadros; o termo foi popularizado por Richard Williams em *The Animator's Survival Kit*; (2) **múltiplos**, em que o corpo ou suas partes se repetem ao longo do caminho sem deformar, usados também em ações repetidas como caminhadas; (3) **smears duplicados**, partes que se repetem e ficam para trás da silhueta para sugerir velocidade ou peso; (4) **smear trails**, formas triangulares e linhas de energia saindo das bordas do objeto; (5) **blob**, em que o objeto perde os traços e vira uma mancha de cor que guia o olho pelo arco. — [Wikipedia: Smear frame](https://en.wikipedia.org/wiki/Smear_frame)
- A Wikipedia só dá número para o inbetween alongado (1-2 quadros). — [Wikipedia: Smear frame](https://en.wikipedia.org/wiki/Smear_frame)
- A técnica foi desenvolvida e padronizada por Tex Avery e Chuck Jones na Warner, nas décadas de 1930-40. — [Wikipedia: Smear frame](https://en.wikipedia.org/wiki/Smear_frame)
- *The Dover Boys at Pimento University* (1942, Chuck Jones) é citado como o grande marco: os personagens são esticados de uma pose até a seguinte. Também é um dos primeiros exemplos de animação limitada. — [Wikipedia: Dover Boys](https://en.wikipedia.org/wiki/The_Dover_Boys_at_Pimento_University); [Animation Wiki](https://animation.fandom.com/wiki/Dover_Boys)
- O curta *Dover Boys* tem mais de três dúzias de smears. — [Bloop Animation](https://www.bloopanimation.com/the-art-of-smear-frames/)
- Ken Harris já usava smears em 1937. O quanto Bobe Cannon contribuiu é discutido. — [Cartoon Brew: Bobe Cannon](https://www.cartoonbrew.com/?p=239528)
- Muitas vezes basta **um quadro** de smear para dar a ilusão de movimento. Em *ParaNorman*, três smears acontecem ao mesmo tempo, e o nariz é duplicado 2 vezes num recuo muito rápido (múltiplos). — [Bloop Animation](https://www.bloopanimation.com/the-art-of-smear-frames/)
- Outros tipos históricos: smear de pincel seco (*The Tortoise and the Hare*, Disney, 1935); nuvem ou fumaça deixada para trás (*Feline Follies*, 1919); smear de golpe de espada em jogos (*Hollow Knight*, *Genshin Impact*). — [Bloop Animation](https://www.bloopanimation.com/the-art-of-smear-frames/)
- Em CG: *Hotel Transylvania* (2012) usou inbetweens alongados e múltiplos; *Lego Movie* fez smear com peças de Lego da cor do personagem; *Spider-Verse* misturou squash & stretch com efeitos 2D desenhados por cima; *Tartarugas Ninja: Caos Mutante* esticou a malha de propósito. — [Wikipedia: Smear frame](https://en.wikipedia.org/wiki/Smear_frame)
- Spider-Verse: no começo alguns artistas exageraram nos smears e nas linhas de tinta. Josh Beveridge, chefe de animação de personagens, definiu que funcionam por **1 ou 2 quadros** e que, passando disso, distraem. — [Creative Bloq](https://www.creativebloq.com/features/how-into-the-spider-verse-got-its-mind-blowing-look)
- O artigo "Velocity Skinning" (SIGGRAPH/arXiv) mostra um smear e squash procedurais guiados pela velocidade de cada osso, em tempo real. — [arXiv 2104.04934](https://arxiv.org/pdf/2104.04934)

### Inferences
- **Regra prática para o nosso kit:** smear de 1 quadro a 24 fps (ou 2 quadros a 30/60 fps), só no quadro de maior velocidade (o meio do arco), nunca na pose-chave.
- **Quando usar cada tipo:**
  - Alongado: ações rápidas com o corpo todo, como um pulo ou uma saída correndo.
  - Múltiplos (2 a 4 cópias): membros que balançam rápido (soco em sequência, pés correndo, mãos acenando, cabeça sacudindo "não").
  - Rastro/linhas: golpe ou arremesso.
  - Blob/nuvem de poeira: personagem que some da cena ("zuuum").
- **Implementação procedural num boneco recortado (three.js/Remotion):**
  1. *Alongado:* no quadro em que a velocidade v de uma peça passa de um limiar, escalar a peça no eixo do movimento (rotacionar o eixo de escala para alinhar com v) por `1+s`, com `s = clamp(k·|v|, 0, 1.5)`, e no eixo perpendicular por `1/sqrt(1+s)` em 3D ou `1/(1+s)` em 2D, para manter o volume (fórmula do Velocity Skinning). Deslocar o pivô para trás, para a peça "esticar" entre a posição anterior e a atual.
  2. *Múltiplos:* desenhar N cópias (2-4) da textura do membro nas posições dos quadros t-1, t-2..., com opacidade 100%, 70%, 40%, apenas no quadro em que |v| > limiar.
  3. *Linhas de velocidade:* gerar de 3 a 6 linhas (planos finos ou `Line2`) a partir das bordas traseiras da silhueta, paralelas a -v, durante 1-3 quadros, com fade.
  4. *Blob/poeira:* na saída de cena, trocar o boneco por 1 quadro de mancha alongada da cor principal e emitir partículas de poeira (Kenney).
  5. Em vez de deformar, também dá para usar **troca de desenho**: um sprite "smear" pintado à mão para a mão ou o pé, mostrado num único quadro (como os switch layers do Moho e o drawing substitution do Harmony, ver seção 4).

### Gaps
- Não achei fonte primária com contagem de quadros smear por smear em *Dover Boys* nem nos curtas de Chuck Jones. A afirmação de que "menos de 4 quadros não é lido" aparece atribuída a Richard Williams num blog, mas não consegui confirmar no livro.
- Não encontrei porcentagens "canônicas" de alongamento num smear. O valor de `s` acima é uma escolha de ajuste, não um padrão de estúdio.

## 2. Animar em 1s, 2s e 3s; interpolação em degraus; holds

### Takeaway
Animar em 2s (12 desenhos/s) e 3s (8 desenhos/s) não é só economia: é uma ferramenta de estilo. Spider-Verse animou os personagens majoritariamente em 2s e as simulações (e muitas vezes a câmera) em 1s. Os animadores japoneses trocam de 1s, 2s e 3s dentro do mesmo plano para guiar o olho: 1s para o que é rápido ou importante, 3s para peso e escala. Um hold no impacto deixa o golpe mais pesado.

### Cited Findings
- *Into the Spider-Verse* foi feito principalmente em 2s (cada pose segura por 2 quadros). Animador: posar direto a cada 2 quadros fica com cara de "degrau" demais. Funcionou melhor animar em 1s, "assar" a animação e apagar uma chave a cada duas. Cabelo e roupa precisaram ser simulados em 1s, senão "pula tudo". — [Creative Bloq](https://www.creativebloq.com/features/how-into-the-spider-verse-got-its-mind-blowing-look)
- Beveridge: animar em 2s "não quer dizer matematicamente um quadro sim, um não"; na maioria das vezes são 12 quadros por segundo, mas é uma escala fluida. Miles (inexperiente) aparece em 2s e Peter B. (experiente) em 1s. As atuações são em degrau, e os movimentos de câmera frequentemente em 1s. — reunido de [Into The Spider-Verse: Animation Techniques (Substack)](https://marilajane.substack.com/p/into-the-spider-verse-animation-techniques) e [CG Spectrum](https://www.cgspectrum.com/blog/spider-man-into-the-spider-verse-how-they-got-that-mind-blowing-look) (fontes secundárias; não abri as páginas inteiras).
- A SIGGRAPH chama a técnica de "variable rate animation" (segurar um quadro da atuação por 2 ou mais quadros). Para *Across the Spider-Verse*, foi construída uma camada de pipeline não destrutiva só para isso. — [SIGGRAPH History: Oskarsson & Chazot](https://history.siggraph.org/learning/fitting-variable-rate-animation-into-a-modern-feature-film-pipeline-by-oskarsson-and-chazot)
- Em 3s, cada desenho fica 3 quadros na tela, cerca de 8 desenhos por segundo, contra 24 em 1s. A TV japonesa costuma ser "em 3s". — [Anime News Network: Shot on threes](https://AnimeNewsNetwork.com/encyclopedia/lexicon.php?id=61)
- Exemplos de troca de ritmo dentro do mesmo plano ("framerate modulation"):
  - *Digimon* (Hosoda): a bola de fogo em 1s e o pássaro gigante em 2s, que passa a 1s quando a asa é destruída; os raios elétricos começam em 1s e passam a 3s para "saltar" da tela.
  - *Samurai Giants* (Miyazaki): quase tudo em 3s e o arremesso em 2s.
  - *Horus* (Otsuka): monstros gigantes em 3s para dar peso e escala.
  - *Gurren Lagann*: o ritmo cai quando o robô sobe e acelera na queda.
  - *One-Punch Man*: o rosto do monstro fica parado (hold) mais tempo no impacto para o golpe pesar, enquanto o fogo do fundo continua se mexendo (moving hold).
  - Ressalva do artigo: 1s não é automaticamente melhor; 1s com espaçamento uniforme fica "sem alma". Timing e espaçamento importam mais que a taxa de quadros. — [Wave Motion Cannon: Introduction to Framerate Modulation](https://wavemotioncannon.com/2016/12/31/an-introduction-to-framerate-modulation/)
- Otsuka usa 1s para enfatizar a velocidade de um machado arremessado e 3s para a escala de um gigante. — [animetudes: framerate modulation](https://animetudes.com/2020/05/17/animation-and-subjectivity-towards-a-theory-of-framerate-modulation/)

### Inferences
- **Esquema para o kit (render a 30 fps no TikTok):**
  - Personagem em "2s" = pose recalculada a cada 2 quadros (15 poses/s).
  - Câmera, partículas, cabelo e roupa (molas) em 1s.
  - Golpe, soco, chicote e o quadro do smear em 1s.
  - Gigantes e coisas pesadas em 3s (10 poses/s).
- **Implementação:** `tPose = floor(frame / step) * step`, com `step` dependendo da velocidade, por exemplo `step = |v| > vRápido ? 1 : (|v| < vLento ? 3 : 2)`. Na mudança de step, alinhar com o próximo múltiplo para não dar "tranco". Calcular a física das molas em 1s e só a pose do esqueleto em degrau, como no Spider-Verse.
- **Interpolação em degrau:** no Remotion/three, usar `interpolate` com easing `step` entre poses-chave para o "snap" cartoon: a pose-chave aparece pronta, sem in-between, e depois fica em hold. Bom para reação cômica (susto, "plim").
- **Hold e moving hold:** segurar a pose de impacto ou reação por 6 a 12 quadros (0,2 a 0,4 s a 30 fps), mas mantendo um "respiro" mínimo (escala 1→1,01, ou piscada) para o boneco não parecer congelado. Enquanto isso, o fundo e os efeitos continuam se mexendo (exemplo de *One-Punch Man*).

### Gaps
- Não abri a talk SIGGRAPH do Spider-Verse inteira. Os critérios exatos de "quando trocar de 2s para 1s por velocidade" não estão documentados nas fontes lidas; o critério por velocidade acima é uma inferência.

## 3. Squash & stretch, antecipação, overshoot/assentamento, arcos e curvas

### Takeaway
O volume deve se conservar: esticar por (1+s) num eixo pede encolher por 1/√(1+s) nos outros dois (ou 1/(1+s) em 2D). O estique fica alinhado com a direção do movimento. Em ação rápida, a antecipação deve ser maior e mais longa do que parece necessário.

### Cited Findings
- Matriz de squash do Velocity Skinning: o eixo do movimento escala por **1+s** e os outros dois por **1/√(1+s)**, o que conserva o volume; s é proporcional à velocidade. Na variante 2D, um eixo vai a 1/(1+s). — [arXiv 2104.04934](https://arxiv.org/pdf/2104.04934)
- Esticar numa direção exige achatar nas outras, e o estique deve seguir a direção do movimento, o que pode exigir girar o eixo de escala. — [SIGGRAPH Education: Squash and Stretch](https://education.siggraph.org/static/HyperGraph/animation/character_animation/principles/squash_and_stretch.htm)
- O constraint "Maintain Volume" do Blender reduz os outros eixos automaticamente quando um eixo cresce. — [Blender Manual](https://docs.blender.org/manual/en/dev/animation/constraints/transform/maintain_volume.html)
- Em ação rápida a antecipação é "muito importante": o público precisa estar preparado para o movimento rápido. Geralmente a antecipação fica pequena e/ou curta demais. — [Animation Mentor: Anticipation](https://animationmentor.com/blog/anticipation-the-12-basic-principles-of-animation/); [Wikipedia: Anticipation](https://en.wikipedia.org/wiki/Anticipation_(animation))
- No soco, puxar o braço bem para trás antes. Erro comum: a cabeça começar a recuar antes de levar o soco. — [Animation Mentor](https://animationmentor.com/blog/anticipation-the-12-basic-principles-of-animation/)

### Inferences
- **Números de partida (ajustáveis):**
  - Squash no pouso: Y 0,7 e X 1,2 (≈1/√0,7) por 2-3 quadros.
  - Stretch na subida do pulo: Y 1,3 e X 0,88 por 2-4 quadros.
  - Volta ao normal com mola: overshoot de 5-10% e assentamento em 4-8 quadros (mola sub-amortecida, ζ entre 0,3 e 0,5).
  - Antecipação: 2 a 3 vezes mais longa que a ação rápida. Exemplo de soco a 30 fps: 6-8 quadros de recuo, 2-3 quadros de golpe (com smear no do meio), 2-4 quadros de hitstop (seção 5) e 6-10 quadros de assentamento.
- **Curvas:** o cartoon usa ease-in forte na antecipação, quase linear (ou "snap", em degrau) na ação e ease-out com overshoot (`back`/`elastic` suave, ou mola) na chegada. O realista usa easeInOut simétrico e pouco overshoot.
- **Arcos:** interpolar a posição da mão ou do pé por uma curva (Bézier ou rotações encadeadas dos ossos), nunca em linha reta entre as chaves. Num rig por rotação, isso já acontece se a interpolação for feita nos ângulos e não nas posições.

### Gaps
- Não achei fonte primária com porcentagens fixas de squash/stretch nem a razão antecipação:ação de Richard Williams. Os números acima são valores de partida para ajuste, não citações.

## 4. Recorte (cut-out): trocar desenhos, deformar ossos, South Park, Moho, Harmony, Paper Mario, Rayman

### Takeaway
Os estúdios de recorte vendem ações rápidas trocando desenhos prontos (bibliotecas de mãos, bocas, poses especiais, vistas), não deformando tudo. Harmony tem "Drawing Substitution", Moho tem "Switch Layers" controlados por Smart Bones e South Park troca peças por slider dentro do Maya. A virada do Paper Mario é um achatamento em X até zero, com espelhamento no meio.

### Cited Findings
- **Harmony:** a Library tem um painel "Drawing Substitution" para trocar o desenho de uma camada por slider, número ou nome. A troca substitui a exposição até o próximo bloco e cria uma exposição-chave. — [Toon Boom Docs: About Swapping Drawings](https://docs.toonboom.com/help/harmony-21/premium/cut-out-animation/about-swap-drawing.html)
- **Harmony, lip sync:** a camada da boca precisa ter um desenho para cada forma da tabela de bocas, nomeado pela letra. O lip sync manual usa troca de desenhos mais scrub de som. — [Toon Boom Docs: Animating Lip-Sync](https://docs.toonboom.com/help/harmony-22/premium/cut-out-animation/animate-lip-sync.html)
- **Harmony, rig:** o rig é o modelo dividido em camadas móveis numa hierarquia. "Patch articulation": o remendo da junta troca junto com o desenho principal. — [Toon Boom: How to Rig a Cut-out Character](https://docs.toonboom.com/help/harmony-22/advanced/getting-started/character-building.html); [Harmony 10: Patch Articulation](https://docs.toonboom.com/help/harmony/Content/HAR/Stage/011_Character_Building/071_H2_Patch_Articulation.html)
- **Moho:** um switch layer guarda cada desenho numa subcamada, e você escolhe qual fica ativa (serve até para quadro a quadro). Um Smart Bone pode controlar o switch layer, por exemplo uma "discagem" das bocas para lip sync. — [Moho Tutorial 5.7](https://www.lostmarble.com/moho/manual/tut05/07/index.html); [AnimeStudioTutor: Smart Bones With Switch Layers](https://www.animestudiotutor.com/layers/using_smart_bones_with_switch_layers_update/)
- **Moho, "switch bones":** cada versão do braço fica num switch layer com ossos próprios. — [Lost Marble forum](https://www.lostmarble.com/forum/viewtopic.php?p=173251)
- **South Park:**
  - É feito no Maya desde a 5ª temporada (2001). — [South Park Studios FAQ](https://southpark.cc.com/news/78zs1w/fan-question-do-you-hand-draw-every-scene); [Engadget](https://www.engadget.com/2012/01/30/macworld-iworlds-south-park-talk/)
  - Cada personagem tem cerca de 10.000 peças de geometria e pelo menos 4 vistas (esquerda, direita, frente, costas). Poses especiais têm animações de substituição, e um slider liga uma peça e desliga outra. Só a vista de frente pode ter cerca de 12 mãos diferentes.
  - Regras fixas: piscar antes de falar; a cabeça vira antes do corpo. Os animadores comparam o processo a stop-motion digital.
  - — [Game Informer](https://gameinformer.com/b/features/archive/2016/10/21/the-secrets-behind-south-park-s-pain-staking-animation.aspx)
- **South Park, sem ciclo tradicional:** um blog de estudante diz que os personagens não têm ciclo de caminhada tradicional e andam com "tweens" de peças prontas. Outro artigo diz que a animação cuida "dos ciclos de caminhada à piscada". As fontes divergem e nenhuma é oficial. — [blog de estudante](https://jfoster259956-studio-practice.blogspot.com/2015/11/identify-south-park-and-process-of.html); [WatchMojo](https://watchmojo.com/articles/how-south-park-is-made)
- **Rayman Origins/Legends (UbiArt):** o artista desenha as poses-chave e a ferramenta cuida da deformação da imagem entre elas. Qualquer arte digitalizada pode ser separada em peças, e os desenhos 2D ganham esqueleto com pontos de pivô para animar sem redesenhar. — [Giant Bomb: UbiArt](https://giantbomb.com/wiki/Concepts/Ubiart_Framework); [Korben.info](https://korben.info/decouvrez-ubi-art-le-framework-danimation-dubisoft.html)
- **Rayman Legends, luz:** o motor ilumina os personagens 2D em tempo real com luz 3D. — [TV Tropes: Rayman Legends](https://tvtropes.org/pmwiki/pmwiki.php/VideoGame/RaymanLegends)
- **Paper Mario:**
  - A virada de 180° mostra o personagem girando como uma folha de papel virada; a piada é ele ser fino. — [All The Tropes: Instant 180 Degree Turn](https://allthetropes.fandom.com/wiki/Instant_180_Degree_Turn); [Kinephanos: Fold, Flip, Stick](https://www.kinephanos.ca/2015/fold-flip-stick/)
  - Tutorial de estilo Paper Mario: a virada pode ser falsificada achatando e inclinando (squash + skew) a arte; separar um pouco as partes no eixo Z dá profundidade (separar demais "solta" os membros); espelhar em X na metade da virada e usar easing. — resumo do tutorial "How to Animate like Paper Mario" (Crowne Prince), via [legendas no theponyarchive](https://www.theponyarchive.com/archive/youtube/UCwf7GkXUML0Whgdt6lvMFTw/How_to_Animate_like_Paper_Mario_Scribble_Kibble-Crowne_Prince-20190816-youtube-1920x1080-zikNSjOdsmU.en.vtt) (só vi o resumo da busca; a página não carregou).

### Inferences
- **Bibliotecas para cada boneco do kit:**
  - Mãos: 6 a 12 (aberta, punho, apontando, segurando, joinha, smear).
  - Bocas: o conjunto de fonemas.
  - 1 a 2 desenhos de smear por membro.
  - Poses especiais: susto, voando.
  - 3 a 4 vistas.
  - A troca acontece no quadro exato do pico de velocidade (mão vira "punho-smear" por 1 quadro e depois "punho").
- **Corrida em recorte:** ciclo de 8 quadros em 2s (16 quadros reais a 30 fps ≈ 0,53 s por passo duplo). O corpo inclina 10-15° para a frente, os pés trocam de desenho no contato e os pés de trás ganham múltiplos/smear. Poeira a cada contato.
- **Pulo:** agachar com squash (4-6 quadros), smear de stretch no lançamento (1-2 quadros), pose no ar com hold suave no ápice e pouso com squash e assentamento.
- **Briga:** em vez de animar cada in-between, alternar poses-chave fortes em 2s com 1 quadro de smear ou impacto entre elas, mais hitstop e tremida de tela.
- **Virada Paper Mario em three.js:** animar `scale.x` de 1 → 0 em 3-4 quadros com easeIn, trocar a textura (frente/costas ou espelhar) no quadro em que `scale.x≈0` e voltar de 0 → 1 em 3-4 quadros com easeOut e leve overshoot (1,05). Somar um skew/rotação Y de ±15° e separar as camadas em Z (0,5-2% da altura do boneco) para dar paralaxe.

### Gaps
- Não achei documentação oficial de como South Park anima corridas e brigas quadro a quadro, nem a matemática interna de deformação da UbiArt.
- Não achei tutorial específico de "smear" no Moho ou no Harmony; a ligação smear ↔ troca de desenho é uma inferência baseada no sistema de substituição.

## 5. Truques de câmera e impacto no 2D em mundo 3D

### Takeaway
Os impactos são vendidos por uma combinação de congelamento curto (hitstop), tremida de tela proporcional à força, impact frame (1-2 quadros em alto contraste ou monocromático) e câmera com whip pan, crash zoom ou rampa de velocidade, usando motion blur para esconder o corte.

### Cited Findings
- **Hitstop em Street Fighter V:** pausa de 8, 12 e 15 quadros (a 60 fps) para golpes fracos, médios e fortes. Devil May Cry 5 só usa em golpes pesados. Fonte única, uma thread. — [Thread Reader: Jason de Heras](https://threadreaderapp.com/thread/1385104062157254660)
- **Faixas sugeridas de hitstop (60 fps):** leve 2-4 quadros, médio 5-8, chefão/finalização 12-20. Congelar só o alvo faz parecer um "soluço"; congelar atacante e alvo juntos. O impacto dura 1 quadro (~16 ms a 60 fps), e o hitstop o estica para o olho registrar. São regras de bolso. — [Bugnet: hit pause](https://bugnet.io/blog/how-to-use-hit-pause-to-make-impacts-feel-powerful); [Uhiyama Lab: Godot hitstop](https://uhiyama-lab.com/en/notes/godot/hit-feedback-hitstop/)
- **Tremida de tela:** elevar a intensidade ao quadrado, para que golpes leves quase não mexam a tela e golpes fortes chutem forte. — [DEV: Godot screen shake and hit stop](https://dev.to/saltmire/godot-4-screen-shake-and-hit-stop-in-one-script-11eh)
- **Smash Bros.:** o mesmo efeito se chama "hitlag" (hitstop/freeze frames). — [SSBWiki: Hitlag](https://ssbwiki.com/Hitlag)
- **Impact frames:** desenhos monocromáticos ou estilizados inseridos na sequência que piscam por uma fração de segundo. O termo foi descrito online por um usuário da Sakugabooru em 2013 e ficou famoso no arco de Wano de One Piece. — [Know Your Meme: Impact Frames](https://knowyourmeme.com/memes/cultures/impact-frames)
- **Sakuga:** sequência de qualidade de animação claramente superior, usada para destacar um momento importante. — [Nihon Narratives](https://nihonnarratives.substack.com/p/sakuga-animation)
- **Whip pan:** panorâmica rápida com motion blur entre duas cenas. O blur é o que esconde o corte. Na pós-produção, acelera-se o trecho e aplica-se frame blending. — [PremiumBeat](https://www.premiumbeat.com/blog/create-seamless-transitons-whip-pan/); [No Film School](https://nofilmschool.com/how-to-do-a-whip-pan)
- **Swish pan com rampa:** começa devagar, acelera até o pico de blur e desacelera até pousar nítido no novo assunto. — [Morphic glossary](https://morphic.com/ai-glossary/swish-pan) (glossário de IA, fonte fraca)
- **Crash/whip zoom:** zoom muito rápido para dentro ou para fora. O blur é radial (pela focal), diferente do borrão lateral do whip pan. — [Wikipedia: Whip zoom](https://en.wikipedia.com/wiki/Whip_zoom)
- **Spider-Verse:** os movimentos de câmera eram frequentemente em 1s enquanto os personagens ficavam em 2s. — [Substack](https://marilajane.substack.com/p/into-the-spider-verse-animation-techniques) (secundária)

### Inferences
- **Convertendo para 30 fps (TikTok), metade dos quadros de 60 fps:** hitstop leve 1-2 quadros, médio 3-4, finalização 6-10. Durante o hitstop, tremida de 4-8 quadros com amplitude ∝ força² e decaimento exponencial (ruído, não seno puro).
- **Impact frame procedural:** 1-2 quadros com a cena trocada por silhuetas pretas sobre fundo branco (ou cores invertidas). No three.js, basta trocar os materiais por `MeshBasicMaterial` preto/branco ou aplicar um shader de inversão/threshold no pós-processamento. Depois, 1 quadro de flash branco a 60% e o retorno.
- **Whip pan entre cenas:** girar a câmera 60-90° em 6-8 quadros com curva easeIn-easeOut forte, desfoque direcional (ou 3-5 renders acumulados) no pico e o corte escondido no quadro mais borrado.
- **Crash zoom:** FOV de 50° → 25° (ou dolly) em 3-5 quadros com easeOut e overshoot leve, normalmente no rosto que reage ou num objeto pequeno, combinando com a regra da lupa do dono.
- **Rampa de velocidade:** remapear o tempo da cena, por exemplo 1,0x → 0,2x por 15-20 quadros no momento-chave (gota caindo, mosca-robô decolando) → 1,5x para sair. Com uma timeline baseada em `t` isso é trivial: `tCena = f(frame)` com uma curva monotônica.
- **Dutch angle:** rolar a câmera 10-20° em cenas de tensão, briga ou confusão, e voltar a 0° com mola quando a cena se acalma.
- Todos os textos e legendas continuam entre 10% e 62% da altura (regra do dono). A tremida de tela não deve tremer as legendas; elas ficam numa camada fora da câmera tremida.

### Gaps
- Não achei fonte com contagem de quadros de whip pan ou crash zoom para animação. Os números acima são propostas.
- Os valores de hitstop vêm de blogs e threads de desenvolvedores, não de documentação oficial dos jogos.
- Não consultei o livro *Game Feel* de Steve Swink diretamente.
