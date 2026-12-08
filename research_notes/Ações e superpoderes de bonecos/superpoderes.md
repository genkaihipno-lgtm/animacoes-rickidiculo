# Superpoderes em animação 2D/cartoon: poses, tempos e efeitos (para fazer por código)

> Convenção: "f" = frames. Salvo indicação, números de jogos de luta estão a 60 fps; para converter a 30 fps divida por 2, a 24 fps multiplique por 0,4. Tudo em "Inferências" é dedução de prática de animação / do autor destas notas, NÃO tem fonte direta; use como ponto de partida e ajuste no olho.

## 1. Fundamentos comuns a todo poder (energia, impacto, hit-stop, tremor de tela, ones/twos)

### Takeaway
Os efeitos de superpoder são "energia" (Gilland) com o mesmo ciclo antecipação → carga → disparo → segurar → recuperação; o que vende o peso é congelar a ação no contato (hit-stop de ~8-14 f a 60 fps, mais longo quanto mais forte), um tremor de tela por "trauma" ao quadrado com ruído, e alternar animação em 1s/2s.

### Cited Findings
- Gilland (ex-Disney) trata todo efeito como energia: a substância de todo efeito é "pura energia", e discute o que acontece quando ela colide com um objeto ou outra força. Em magia, pode-se abandonar a física e inventar regras próprias — [O'Reilly, Elemental Magic cap. de prévia](https://www.oreilly.com/library/view/elemental-magic/9780240811635/000_9781136137259_chapter6.html); [AWN sobre o livro](https://www.awn.com/animationworld/animated-scene-elemental-magic-classical-art-hand-drawn-effects-animation)
- Vol. I (2009) cobre fundamentos, líquidos, fogo, fumaça, explosões; Vol. II (2012) cobre explosões, vento, "encantamentos mágicos" e fogo — [Taylor & Francis](https://www.taylorfrancis.com/books/9780240814797); [Routledge](https://www.routledge.com/Elemental-Magic-Volume-I-The-Art-of-Special-Effects-Animation-1st-Edition/Gilland/p/book/9780240811635)
- Hit-stop (impact freeze): pausa breve em que os DOIS personagens param; dá sensação de acerto e peso; ataques mais pesados têm hit-stop mais longo; vale também na defesa ("block stop") — [SuperCombo Wiki SFV Game Data](https://srk.shib.live/w/Street_Fighter_V/Game_Data); [Capcom SF Seminar](https://game.capcom.com/cfn/sfv/column/131545?lang=en) (usa 8 f como exemplo didático)
- Na maioria dos jogos de luta: golpe fraco ≈ 9 f, médio ≈ 11 f, forte ≈ 13 f de congelamento; no SF2 antigo todos os normais ≈ 14 f; projétil: só a vítima congela (≈12 f), o atacante não; SF4: 8 f para todo projétil; Ultimate Mortal Kombat 3 não tem hit-stop e os golpes "somem" no contato — [Sonic Hurricane, Impact Freeze](https://sonichurricane.com/?p=1043)
- Smash Ultimate: hitlag = ⌊(dano×0,65 + 6) × mult. do golpe × elétrico(1,5) …⌋; 15% de dano → 15 f; teto de 30 f (desde Brawl); Melee teto 20 f; ataques elétricos multiplicam por 1,5 — [SmashWiki, Hitlag](https://www.ssbwiki.com/Hitlag)
- Vlambeer ("The Art of Screenshake", Jan Willem Nijman, 2013): 30 pequenos ajustes num shooter sem graça, incluindo hit pause, screenshake, explosões maiores, "permanência" (fumaça/marcas que ficam) e câmera lenta — [Game Developer](https://gamedeveloper.com/design/vlambeer-co-founder-shares-advice-on-building-better-action-games); [recriação, devlog](https://dkliao.itch.io/the-art-of-screenshake-recreation/devlog/451576/quick-breakdown-of-all-the-effects). Valor de ~20 ms de pausa por acerto atribuído a ele só em fonte secundária — [wikidocs (coreano)](https://wikidocs.net/461505)
- Tremor de tela de Squirrel Eiserloh (GDC 2016, "Juicing Your Cameras With Math"): variável "trauma" 0-1 que decai com o tempo; deslocamento = trauma² (ou ³) × ruído contínuo (Perlin), aplicado em translação e rotação; quadrado porque linear "não fica punchy" — [GDC Vault](https://gdcvault.com/play/1023146/Math-for-Game-Programmers-Juicing); [exemplo Bevy](https://bevy.org/examples/camera/2d-screen-shake/); [Godot recipe](https://kidscancode.org/godot_recipes/3.x/2d/screen_shake/)
- Spider-Verse: animação "stepped", geralmente 12 fps (em 2s) mas "escala fluida"; exemplo de plano de 60 f: 16 f em 2s, 3 f parado, depois em 1s; limite: evitar estroboscópio e movimento "mole" — [VFX Voice](https://vfxvoice.com/?p=5908138)
- Spider-Verse: Miles em 2s (desajeitado, novato) e os Aranhas veteranos em 1s; trocar 1s/2s varia velocidade e impacto — [CG Spectrum](https://www.cgspectrum.com/blog/spider-man-into-the-spider-verse-how-they-got-that-mind-blowing-look); [Slashfilm](https://www.slashfilm.com/562748/into-the-spider-verse-technique)
- Spider-Verse: smears geométricos (personagens viram "bolhas" esticadas entre poses, membros elásticos), ferramenta "pose stamp" (cópia simplificada do rig deixada para trás); linhas de velocidade desenhadas presas ao corpo; aberração cromática por profundidade (cores desalinhadas como gibi mal impresso, no lugar de desfoque); retícula de pontos (halftone) feita na composição — [VFX Voice](https://vfxvoice.com/?p=5908138); smear com a arma num giro — [Marvel, Nick Kondo](https://www.marvel.com/articles/movies/spider-man-into-the-spider-verse-animator-nick-kondo-difficult-shot)
- Impact frames: desenhos estilizados monocromáticos/alto contraste inseridos por um instante; descritos no wiki do Sakugabooru em 2013; viralizaram com o estilo do animador francês Vincent Chansard em One Piece (arco Wano) — [Know Your Meme](https://knowyourmeme.com/memes/cultures/impact-frames); paleta de alto contraste (vermelho e preto contra amarelo) citada em análise — [Nihon Narratives](https://nihonnarratives.substack.com/p/sakuga-animation)

### Inferences
- Receita de impacto em código (30 fps): 2-4 f de antecipação extra → contato → 1 f flash branco + 1 f cores invertidas (`filter: invert(1)` ou shader 1−rgb) ou silhueta preta em fundo branco → hit-stop 4-7 f (≈ 9-14 f a 60) com o alvo tremendo ±2-4 px → trauma += 0,4-0,8 → pós-golpe com partículas e "permanência" (rachadura, fumaça que fica).
- Tremor de tela (Eiserloh): `shake = trauma²; offX = maxOff*shake*noise(seed, t*freq)`, maxOff ≈ 2-4% da largura (20-40 px em 1080), maxAngle ≈ 2-5°, freq do ruído ≈ 15-30 Hz, decaimento ≈ 1-1,5 trauma/s. Em vídeo vertical de TikTok, manter legenda FORA do grupo que treme (regra 9 do dono).
- Ones/twos em Remotion/three.js: quantizar o tempo da animação do personagem `tq = floor(frame/2)*2` (2s a 24/30 fps) e passar para 1s nos picos de ação; efeitos (partículas) podem ficar em 1s.
- Ordem universal para cada poder: antecipação (1/3 do tempo do disparo, encolhe/agacha) → carga (brilho cresce, partículas convergem, tremor leve crescente) → disparo (smear/estica, flash, hit-stop) → segurar (pose "de capa", 8-24 f) → recuperação (overshoot e acomodação, partículas se dissipam).

### Gaps
- Não achei o texto do Gilland com números de quadros por efeito, nem o ensaio de Drew Malou sobre impact frames. Valores exatos de tremor de tela da palestra (só o modelo matemático) também não foram confirmados.

## 2. Voo (decolagem, poses de voo, curva inclinada, pouso de super-herói)

### Takeaway
A pose clássica de pouso é o "three-point landing" (agachado, um joelho e uma mão no chão), clichê tão gasto que Deadpool e Black Widow fazem piada; dá para reutilizar com humor (dor no joelho) ou com cratera/anel de poeira (Ground-Shattering Landing).

### Cited Findings
- Three-Point Landing: pouso agachado com um punho/mão no chão, tratado como "Rule of Cool"; de altura pequena seria mais lógico um pouso de "dois pontos" — [TV Tropes, Three-Point Landing](https://tvtropes.org/pmwiki/pmwiki.php/Main/ThreePointLanding); [Tropedia](https://tropedia.fandom.com/wiki/Three-Point_Landing)
- Deadpool (2016) zoa o "superhero landing": "really hard on your knees" — [TV Tropes](https://tvtropes.org/pmwiki/pmwiki.php/Main/ThreePointLanding); Black Widow também ironiza a pose — [cópia de notícia](https://zezuhomibule.pages.dev/black-widow-pokes-fun-at-classic-superhero-landing-pose) (fonte fraca)
- A pose de pouso do Homem de Ferro é atribuída ao artista Adi Granov — [The Star](https://www.thestar.com.my/lifestyle/culture/2017/10/13/superhero-landing-adi-granov-created-iron-mans-iconic-pose)
- Variante "Ground-Shattering Landing": o chão racha/afunda no pouso — [AllTheTropes](https://AllTheTropes.org/wiki/Ground-Shattering_Landing)
- Origem japonesa ("san-ten chakuchi") só em fonte duvidosa — tratar como não confirmada.

### Inferences
- Decolagem (30 fps): agacha 6-8 f (squash 0,85 em Y, 1,1 em X) → segura 2-4 f com poeira começando → lança 2-3 f (stretch 1,2-1,3 em Y, smear vertical) → sobe com ease-out; anel de poeira radial no chão + linhas de velocidade verticais 4-8 f.
- Voo: pose "Superman" (um braço à frente, corpo horizontal, capa/cabelo para trás com mola), linhas de velocidade passando no fundo (mais fácil que mover o boneco). Hover parado: bob senoidal amplitude 1,5-3% da altura do boneco, período 1,5-2,5 s; pés soltos com atraso (overlap) de 3-5 f; sombra no chão encolhe quando sobe.
- Curva: inclinar o corpo (roll) 20-45° para dentro da curva antes de mudar a direção (antecipação), capa atrasada.
- Pouso: desacelerar nos 2-3 f finais NÃO é realista; melhor chegar rápido → contato com squash 0,7 → hit-stop 3-5 f → anel de poeira (escala 0→1,5 em 10-15 f, opacidade 1→0) + rachaduras radiais (permanência) + trauma 0,5 → levantar devagar (o "cool" está no levantar lento, 20-30 f). Gag possível: mão no joelho, "ai".

### Gaps
- Sem fonte com frame counts de decolagem/pouso de produções reais.

## 3. Supervelocidade (afterimages, smears, linhas, rastro, tempo dilatado)

### Takeaway
A referência de "tempo dilatado" é a cena do Quicksilver em X-Men: Dias de um Futuro Esquecido: o mundo quase parado (filmado a ~3200-3600 fps) e o velocista em velocidade normal, com a câmera NÃO acompanhando a velocidade dele; em 2D, o padrão é smear + afterimages + linhas de velocidade.

### Cited Findings
- Cena do Quicksilver filmada com câmeras Phantom 3D de alta velocidade: Bryan Singer disse 3600 fps; fontes de VFX (fxguide/Richard Stammers) dizem 3200 fps — divergência; precisou de muita luz (7 SoftSuns no set da cozinha) — [IBTimes](https://ibtimes.com/quicksilver-scenes-x-men-days-future-past-shot-3600-fps-1376751); [fxguide](https://www.fxguide.com/?p=50744); [CGW / Rising Sun Pictures](https://www.cgw.com/Press-Center/Web-Exclusives/2014/Rising-Sun-Pictures-Makes-Time-Stand-Still.aspx)
- Combinação de material a 3600 fps com cenas a 120 fps; elementos de "tempo Quicksilver" (gotas, objetos) feitos em CG pela Rising Sun Pictures — [TechRadar](https://techradar.com/news/world-of-tech/the-origins-of-the-quicksilver-kitchen-scene-in-x-men-days-of-future-past-1269094)
- Uma versão inicial acelerava a câmera junto com ele, e isso "afastava o espectador da ação" — [TechRadar](https://techradar.com/news/world-of-tech/the-origins-of-the-quicksilver-kitchen-scene-in-x-men-days-of-future-past-1269094/2)
- Spider-Verse: smears "blobby", membros elásticos, pose stamp deixado no caminho, linhas de velocidade presas ao corpo e em objetos previsíveis em panorâmicas rápidas — [VFX Voice](https://vfxvoice.com/?p=5908138)

### Inferences
- Afterimages: guardar as últimas N=4-6 poses (a cada 1-2 f) e desenhar com opacidade 0,5→0,1 e tinta da cor do herói (Flash: amarelo/raio; Quicksilver: azul-prateado; Sonic: azul; Dash: vermelho). Em three.js: clonar mesh/sprite com material aditivo.
- Smear: no frame de maior velocidade, esticar o boneco na direção do movimento (escala 1,5-3× no eixo do deslocamento, 0,8 no perpendicular) por 1-2 f; ou "multiples" (3-4 cópias de braço/perna no mesmo frame) — esse é o truque do Road Runner/Looney Tunes (pernas em roda).
- Gag Road Runner/Papa-léguas: segurar 6-12 f no ar antes de "zarpar" (antecipação exagerada), sumir em 1-2 f deixando nuvem de poeira em forma do corpo que se desfaz em 10-20 f.
- Tempo dilatado: mundo em 0,02-0,1× (gotas, pó, cabelo flutuando), velocista em 1×; câmera em velocidade "normal" ou lenta, nunca acompanhando o velocista (lição do Quicksilver); desaturar um pouco o mundo e manter o herói saturado.
- Fundo com linhas de velocidade radiais (foco) ou paralelas (deslocamento); motion blur direcional só no fundo para não borrar o rosto.

### Gaps
- Não encontrei fontes primárias sobre o rastro de cor do Flash (CW/filme), Dash (The Incredibles) ou Sonic; nenhuma contagem de frames de smear publicada.

## 4. Telecinese (mão na têmpora, mão estendida, tremor, aura, cabelo subindo, sangue no nariz, Mob, Eleven, Jean Grey, Matilda)

### Takeaway
Em Mob Psycho 100 (Bones), o contador de porcentagem que sobe com a emoção do Mob funciona como "barra de carga" que anuncia as cenas de sakuga mais pesadas; é um modelo excelente para vídeo curto: um número que sobe = tensão.

### Cited Findings
- As grandes cenas de sakuga de Mob Psycho 100 são "previstas" pelo contador de porcentagem que marca a instabilidade emocional do Mob — [Ranker](https://www.ranker.com/list/best-sakuga-anime-scenes/anna-lindwasser)
- Sakugabooru destaca a recompensa "mostrada pelo salto no contador" (S2 ep. 3) e credita o departamento de animação da Bones; Miyuki Kameda ganhou o título de animador principal — [Sakugabooru, ep. 10](https://blog.sakugabooru.com/2016/09/13/mob-psycho-100-episode-10/); [Production Notes 3](https://blog.sakugabooru.com/2019/01/26/mob-psycho-100-ii-production-notes-3/)

### Inferences
- Sequência (30 fps): olhar fixo + mão estendida (ou dois dedos na têmpora) 6-10 f de antecipação → objeto treme (jitter ±1-3 px, 12-20 Hz, ruído aleatório por frame em 2s) por 15-30 f → sobe com ease-in-out e bob leve (amplitude 2-4 px) → aura (contorno com glow aditivo, pulsando 1-2 Hz) → cabelo/roupa sobem (gravidade invertida nas molas do cabelo).
- Medidor estilo Mob (`???%`): número no canto subindo em saltos (10%…50%…100%) com tremor da fonte proporcional; a 100% → flash branco 1-2 f + impact frame. Respeitar área segura (10%-62% da altura).
- Nariz sangrando (Eleven/Stranger Things): clichê forte de "custo" do poder; filete vermelho descendo devagar (40-60 f) depois do esforço máximo. Para público infantil, preferir suor/cansaço.
- Matilda: humor de objetos pequenos (giz escrevendo sozinho); Jean Grey: aura de fogo/fênix. Clichê a evitar: tudo flutuar sem tremor (fica sem peso). Peso = objeto pesado treme mais e sobe mais devagar.

### Gaps
- Sem fonte primária (making-of) para efeitos de Eleven, Jean Grey ou Matilda; nenhum frame count de Mob Psycho publicado.

## 5. Superforça, teletransporte, invisibilidade, raio de energia (Kamehameha), crescer/encolher, parar o tempo

### Takeaway
O Kamehameha é o molde do "carregar e disparar": carga falada sílaba a sílaba ("Ka…me…ha…me…") com energia nas mãos e o disparo no "HA!"; o choque de dois raios (beam struggle) é um clichê do Dragon Ball Z. Para os outros poderes não achei fontes de produção com números: ficam como receitas inferidas.

### Cited Findings
- Kamehameha: Goku carrega ki nas mãos dizendo progressivamente "Ka…me…ha…me…" e libera o raio na carga total com "HA!" — [SmashWiki (página de usuário)](https://www.ssbwiki.com/User:Aidanzapunk/Dragon_Ball_pages/Kamehameha); [Kanzenshuu](https://www.kanzenshuu.com/wiki/Kamehameha)
- Beam-o-War / "beam struggle": dois raios se chocando no meio, marca registrada do DBZ (ex.: Gohan × Cell) — [TV Tropes, Beam-O-War](https://tvtropes.org/pmwiki/pmwiki.php/Main/BeamOWar); [Twinfinite](https://twinfinite.net/2022/11/top-best-kamehameha-waves-in-the-dragon-ball-franchise-ranked-by-awesomeness/)
- Ataques elétricos em Smash têm 1,5× de hit-stop (o "choque" dura mais) — [SmashWiki, Hitlag](https://www.ssbwiki.com/Hitlag)

### Inferences
- Raio de energia (30 fps, ~3 s): antecipação (mãos para trás do quadril, corpo torce) 10-15 f → carga 30-60 f (esfera nas mãos cresce 0→1 com ease-in, partículas convergindo de raio 200→0 px, tremor do chão e trauma 0,1→0,3, pedrinhas flutuando) → disparo 2-3 f (flash, impact frame invertido) → raio: cilindro/retângulo com núcleo branco + borda colorida aditiva, comprimento cresce em 4-6 f, largura pulsando ±5% a 8-12 Hz, UV rolando → segurar 20-40 f → raio afina e some em 8-12 f, fumaça residual.
- Superforça: levantar carro = antecipação longa (agachar, 10-20 f), esforço (tremor do carro ±2 px, pés afundando, rachaduras) e então leveza súbita (o contraste é o gag). Soco: windup 6-10 f → 1-2 f de smear → impact frame 1-2 f (silhueta/inverso) → hit-stop 5-7 f → onda de choque em anel + trauma 0,6-0,8. One Punch Man inverte o clichê: carga exagerada do inimigo × golpe simples e casual do Saitama (cômico).
- Teletransporte: squash até virar linha (escala Y 1→0,05 em 3-4 f, X estica) → "pop" (círculo branco 2 f + 8-15 partículas) → reaparece em ordem inversa; com som de "pop" curto.
- Invisibilidade: fade não-linear (opacidade 1→0,1 em 15-20 f com cintilação); depois manter "shimmer" por refração (distorção do fundo por ruído na silhueta; em three.js, MeshPhysicalMaterial com transmission ou shader de distorção da tela).
- Crescer/encolher: escala com overshoot (1→2,2→1,9) e tremor; os pés ficam no mesmo ponto (pivô no chão); câmera recua para caber (regra 12 do dono).
- Parar o tempo: desaturação 100→10% em 6-10 f, partículas de poeira paradas, gotas suspensas, um relógio com ponteiro parado; só quem tem o poder mantém cor e movimento; som some (abafado).

### Gaps
- Não encontrei fonte com tempos reais de carga do Kamehameha no anime (a carga varia de segundos a episódios), nem breakdowns de teletransporte/invisibilidade/encolher de produções.

## 6. Referências de estilo: Spider-Verse, One Punch Man, Invincible, Avatar, Dragon Ball, Jujutsu Kaisen

### Takeaway
Spider-Verse é a referência mais documentada para "3D com cara de 2D" (12 fps variável, smears, aberração cromática, halftone); Avatar mostra que poder elemental fica crível quando cada elemento segue uma arte marcial real; para anime (OPM, JJK, DB), as fontes acessíveis são de fã, sem números.

### Cited Findings
- Spider-Verse: 2s na maior parte, 1s e 3s também; liberdade de trocar 1s/2s (Josh Beveridge); ao posar a cada 2 frames "dá para perceber" (Kemp Panko); cabelo e tecido tiveram que se adaptar — [CG Spectrum](https://www.cgspectrum.com/blog/spider-man-into-the-spider-verse-how-they-got-that-mind-blowing-look); [Creative Bloq](https://creativebloq.com/features/how-into-the-spider-verse-got-its-mind-blowing-look); [VFX Voice](https://vfxvoice.com/?p=5908138)
- Avatar: dobra de água = tai chi; terra = hung gar; fogo = kung fu Shaolin do Norte; ar = baguazhang; consultor Sifu Kisu. Tai chi é "menos força, mais alinhamento, estrutura, respiração e visualização"; hung gar foca em base firme e parada; tigre = força dura, garça = força suave — [Screen Rant](https://screenrant.com/avatar-last-airbender-beding-powers-martial-arts-inspiration/); [Slashfilm](https://www.slashfilm.com/1526194/avatar-the-last-airbender-powers-explained)
- Toph: Chow Gar (Louva-a-deus do Sul) segundo Kisu; outra fonte diz Louva-a-deus do Sul genericamente — conflito leve — [NickALive](https://www.nickalive.net/2020/07/avatar-last-airbender-martial-arts.html); [Combat Museum](https://combatmuseum.com/what-martial-arts-are-used-in-avatar-the-last-airbender/)
- Animadores de Avatar usaram referências filmadas de artistas marciais — [CBR](https://www.cbr.com/avatar-animator-realistic-martial-arts/)

### Inferences
- Para bonecos por código: ligar o efeito ao movimento do corpo (a água segue o arco da mão com atraso de 3-6 f; a pedra só sobe depois de um "pisão" com hit-stop) — o efeito é consequência da pose, não decoração.
- Spider-Verse em three.js: personagem em 2s, câmera em 1s; pós-processo de deslocamento RGB proporcional à profundidade e halftone em shader.
- Clichês a reutilizar com moderação: impact frame invertido (1-2 f, no máximo 1 por cena); três-pontos com cratera; contador de %; beam struggle. Clichês a evitar: tremor de tela em tudo (perde força e cansa), brilho sem fonte de luz no cenário, poder sem custo nem lógica (regra 11 do dono: mostrar como funciona).
- Acessibilidade: flashes brancos/invertidos repetidos rapidamente podem incomodar; limitar a ≤3 flashes por segundo (diretriz geral WCAG, não pesquisada aqui).

### Gaps
- Não achei fonte primária sobre efeitos de One Punch Man (Madhouse), Invincible ou Jujutsu Kaisen (MAPPA), nem sobre o processo dos impact frames de Dragon Ball; a página do TV Tropes "Monochrome Impact Shot" bloqueou o acesso (403).
