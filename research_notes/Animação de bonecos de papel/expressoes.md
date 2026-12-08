# Expressões faciais para rostos 2D simples desenhados em código (estilo papel recortado)

> Notas de pesquisa (08/12/2026). Tudo que tem link foi conferido na fonte; tudo que está em "Inferências" é proposta de implementação montada a partir das fontes, não é dado publicado. Valores numéricos dos parâmetros do catálogo são **propostas de design**, a calibrar no boneco `paper.ts`.

---

## 1. Emoções básicas (Ekman/FACS) e como viram parâmetros de desenho

### Takeaway
As 7 emoções básicas têm "assinaturas" FACS bem definidas (ex.: alegria = AU6+AU12; tristeza = AU1+AU4+AU15) e quase todas se traduzem em 4 controles simples: ponta interna e externa da sobrancelha, abertura das pálpebras e cantos/abertura da boca. O padrão de parâmetros do Live2D (faixas -1..1 e 0..1) é um bom modelo para a nossa API.

### Cited Findings
- Tabela FACS de emoções: Alegria 6+12; Tristeza 1+4+15; Surpresa 1+2+5B+26; Medo 1+2+4+5+7+20+26; Raiva 4+5+7+23; Nojo 9+15+17; Desprezo R12A+R14A — [Wikipedia: Facial Action Coding System](https://en.wikipedia.org/wiki/Facial_Action_Coding_System)
- Nomes das AUs: 1 elevador interno da sobrancelha; 2 elevador externo; 4 abaixador da sobrancelha; 5 elevador da pálpebra superior; 6 elevador da bochecha; 7 tensor da pálpebra; 9 franzidor do nariz; 10 elevador do lábio superior; 12 puxador do canto da boca; 14 covinha; 15 depressor do canto da boca; 17 elevador do queixo; 20 esticador dos lábios; 23 tensor dos lábios; 24 pressor dos lábios; 25 lábios separados; 26 queda da mandíbula; 27 boca esticada; 43 olhos fechados; 45 piscada; 46 piscadela — [Wikipedia FACS](https://en.wikipedia.org/wiki/Facial_Action_Coding_System)
- Letras A–E depois do número = intensidade (A = traço, E = máximo); "5B" = AU5 leve — [Wikipedia FACS](https://en.wikipedia.org/wiki/Facial_Action_Coding_System)
- Outra tabela (iMotions) dá tristeza como AU1+AU4+AU15+AU17 (inclui queixo) e chama AU6+AU12 de "alegria autêntica" (sorriso de Duchenne: o olho participa) — [iMotions: Duchenne smile](https://imotions.com/blog/learning/research-fundamentals/duchenne-smile/); [iMotions: facial expression pictures](https://imotions.com/blog/facial-expression-pictures/)
- Ressalva: estudo da Frontiers achou que os perfis de AU previstos para tristeza só batem em parte (AU4 apareceu, AU1 e canto da boca não seguiram o previsto) — [Frontiers in Psychology 2018](https://www.frontiersin.org/articles/10.3389/fpsyg.2018.02678/full)
- Resumo "de desenhista" (Ekman/Friesen via Black & Yacoob 1995): tristeza = parte interna da sobrancelha sobe, cantos da boca descem; surpresa = sobrancelhas em arco, olhos arregalados mostrando mais branco, mandíbula cai um pouco; medo = sobrancelhas sobem, olhos abertos, boca abre um pouco; nojo = lábio superior sobe, nariz franze, bochechas sobem; raiva = sobrancelhas baixas, olhos saltados, lábios apertados. Pupilas podem dilatar/contrair e os olhos podem desviar ou revirar para reforçar qualquer uma — [Cornell, projeto de alunos](https://people.ece.cornell.edu/land/OldStudentProjects/cs490-95to96/HJKIM/emotions.html)
- Live2D, Lista de Parâmetros Padrão (faixas recomendadas, podem ser estendidas): ParamAngleX/Y/Z -30..30 (virar, inclinar cabeça); ParamEyeL/ROpen 0..1 (padrão 1, pode passar do limite para arregalar ou apertar mais); ParamEyeL/RSmile 0..1 ("olho sorrindo"); ParamEyeBallX/Y -1..1; ParamEyeBallForm -1..1 (encolhe/aumenta a pupila); ParamBrowL/RY -1..1 (sobe/desce); ParamBrowL/RX -1..1 (negativo puxa para o centro); ParamBrowL/RAngle -1..1 (negativo = inclina para "bravo"); ParamBrowL/RForm -1..1 (negativo = forma brava); ParamMouthForm -1..1 (+ sorriso, − boca brava); ParamMouthOpenY 0..1 (pode passar de 1); ParamCheek 0..1 (blush) — [Live2D Standard Parameter List](https://docs.live2d.com/en/cubism-editor-manual/standard-parameter-list/)
- Live2D recomenda usar esses IDs quando não houver especificação própria, e permite estender a faixa (ex.: boca até 1,5) — [Live2D Standard Parameter List](https://docs.live2d.com/en/cubism-editor-manual/standard-parameter-list/)
- Gary Faigin (*The Artist's Complete Guide to Facial Expression*, 1990): diz que uma pequena região do rosto carrega "85%" do conteúdo emocional; em testes dele, mudar só os cantos da boca subiu as notas de "feliz" em cerca de 30%; um ar "saudoso" vem de sorriso leve assimétrico + leve "dobra" na parte interna das sobrancelhas — [resumo em blog de Jeff Searle](https://jeffsearle.blogspot.com/2016/06/?m=0) (fonte secundária; não consegui o texto do livro)

### Inferências
**Esquema de parâmetros proposto (um objeto `Face` por quadro; L/R separados para permitir assimetria):**

| Parâmetro | Faixa | Neutro | O que desenha | AU de origem |
|---|---|---|---|---|
| `browIn` (L/R) | -1..1 | 0 | altura da ponta interna da sobrancelha | +AU1 / −AU4 |
| `browOut` (L/R) | -1..1 | 0 | altura da ponta externa | +AU2 |
| `browCurve` (L/R) | -1..1 | 0.2 | −1 reta/em "V", +1 arco alto | AU1+2 arqueia |
| `browX` (L/R) | -1..0.5 | 0 | aproximar do centro (franzir) | AU4 |
| `lidUp` (L/R) | 0..1.4 | 1 | abertura da pálpebra superior (0 fechado, >1 arregalado mostra branco acima da pupila) | AU5 (+), AU43/45 (0) |
| `lidLow` (L/R) | 0..1 | 0 | pálpebra de baixo sobe ("olho sorrindo"/apertar) | AU6, AU7 |
| `lidTilt` (L/R) | -1..1 | 0 | inclinação da linha da pálpebra (−: canto interno baixo = bravo; +: canto externo baixo = triste/cansado) | AU4+7 / AU1 |
| `pupil` | 0.4..1.5 | 1 | tamanho da pupila (medo/choque = pequena; fofura/amor = grande) | — |
| `lookX`, `lookY` | -1..1 | 0 | direção do olhar | AU61–64 |
| `mouthW` | 0.4..1.6 | 1 | largura | AU12/20 (+), AU18/22 (−) |
| `mouthOpen` | 0..1.5 | 0 | abertura vertical | AU25/26/27 |
| `mouthCorner` (L/R) | -1..1 | 0 | canto sobe (+) ou desce (−) | AU12 / AU15 |
| `mouthShape` | enum | `line` | `line`, `smile`, `frown`, `O`, `wavy`, `rect` (dentes cerrados), `D` (risada), `smirk`, `triangle` (grito), `cat` (":3") | — |
| `teeth` | 0..1 | 0 | faixa de dentes visível (superior) | AU10/25 |
| `tongue` | 0..1 | 0 | língua visível | — |
| `upperLip` | 0..1 | 0 | lábio superior sobe de um lado/ambos (nojo, desprezo) | AU10 |
| `cheek` (L/R) | 0..1 | 0 | bochecha sobe (empurra pálpebra de baixo) | AU6 |
| `blush` | 0..1 | 0 | opacidade das manchas rosadas | ParamCheek |
| `noseWrinkle` | 0..1 | 0 | 2–3 risquinhos no dorso do nariz | AU9 |
| `headTilt` | -20..20° | 0 | inclinação lateral (ParamAngleZ) | — |
| `headPitch` | -15..15° | 0 | queixo pra baixo (−) / pra cima (+) | — |
| `fx` | lista | [] | símbolos: `sweat`, `tears`, `stream`, `vein`, `stars`, `spiral`, `hearts`, `gloom`, `blushLines`, `zzz`, `bulb`, `question`, `sparkle` | mangá |

**Mapeamento das 7 básicas (valores propostos):**

| Emoção | browIn / browOut | browCurve, browX | lidUp / lidLow / lidTilt | pupila | boca (W, open, corner, shape) | extras |
|---|---|---|---|---|---|---|
| Alegria (AU6+12) | 0.2 / 0.2 | 0.5, 0 | 0.8 / 0.6 / 0 | 1.1 | 1.3, 0.3, +0.9, `smile`/`D` | cheek 0.7, blush 0.3 |
| Tristeza (AU1+4+15) | +0.7 / −0.3 | −0.2, −0.2 | 0.7 / 0.1 / +0.6 | 1.1, lookY −0.4 | 0.8, 0, −0.7, `frown` | headPitch −8 |
| Surpresa (AU1+2+5B+26) | +0.9 / +0.9 | 0.9, 0 | 1.3 / 0 / 0 | 0.8 | 0.6, 0.9, 0, `O` | headPitch +5, recuar a cabeça |
| Medo (AU1+2+4+5+7+20+26) | +0.8 / +0.3 | −0.3, −0.4 | 1.35 / 0.2 / +0.3 | 0.5 | 1.4, 0.6, −0.4, `rect`/`wavy` | sweat, encolher |
| Raiva (AU4+5+7+23) | −1 / +0.3 | −0.8, −0.6 | 0.75 / 0.4 / −0.8 | 0.8 | 0.9, 0, −0.4, `line` ou `rect` (dentes) | vein, headPitch −6 |
| Nojo (AU9+15+17) | −0.5 / −0.2 | −0.3, −0.3 | 0.6 / 0.6 / 0 | 1 | 0.8, 0.1, −0.5, `wavy`, upperLip 0.7 | noseWrinkle 1, tongue opcional, head para trás |
| Desprezo (R12A+R14A) | sobrancelha de um lado −0.2 | — | 0.75 (pálpebra "pesada") | 1, olhar lateral | canto de UM lado +0.5, outro 0, `smirk` | headPitch +6 (nariz empinado) |

### Gaps
- Não consegui o texto original do FACS Manual nem do livro de Faigin; usei a tabela da Wikipedia (secundária, mas amplamente citada) e um resumo de blog.
- Nenhuma fonte dá valores numéricos de "quanto" cada AU vira em desenho cartoon: os números da tabela são propostas.

---

## 2. Catálogo de expressões compostas e símbolos de cartoon (45 expressões)

### Takeaway
As expressões narrativas (desconfiado, convencido, culpado, plano maligno etc.) são combinações das básicas, quase sempre com **assimetria** ou **direção do olhar** como diferencial; os símbolos do mangá (gota de suor, veia de raiva, linhas de rubor, espiral, estrelas) resolvem o que o rosto simples não consegue dizer sozinho.

### Cited Findings
- Símbolos (manpu) e significados: gota de suor = constrangimento, exasperação, confusão, desânimo ou choque; veia em cruz na cabeça = raiva/irritação (mais pulsos = mais raiva); bochechas vermelhas ou hachuradas = vergonha (muitas vezes romântica), "bolinhas ovais" = bochecha corada; bolha de catarro inflando/esvaziando = dormindo; linhas verticais com sombra sobre a cabeça ou sob o olho = mortificação, cansaço, horror (onduladas = nojo); olhos em espiral = tontura/confusão; olhos de estrela = deslumbrado/empolgado; olhos de coração = paixão; olhos "X X" = atordoado/desmaiado (cômico); olhos sombreados = raiva profunda/magoado; bolhas no canto do olho = quase chorando; lágrimas = alegria ou tristeza intensas; fantasminha saindo da boca = depressão/"morte" cômica; reticências sobre a cabeça = silêncio constrangido — [Wikipedia: Manga iconography](https://en.wikipedia.org/wiki/Manga_iconography)
- Veia de raiva: 3–4 linhas curvas vermelhas que não se tocam, formando triângulo/quadrado côncavo (o contorno de uma veia saltada) — [Japanese With Anime: anger mark](https://www.japanesewithanime.com/2020/03/anger-mark.html)
- Gota de suor: o número e o tamanho das gotas mostram o grau; quase sempre simbólica (não é suor de verdade) — [Japanese With Anime: small sweat drop](https://www.japanesewithanime.com/2020/03/small-sweat-drop.html)
- Rubor azul = vergonha forte misturada com raiva ou depressão; vermelho = vergonha romântica; ovais rosa = alegria/fofura, não romance — [Japan Powered: anime's visual language](https://japanpowered.com/japan-culture/animes-visual-language); [WhatNerd: 16 símbolos](https://whatnerd.com/manga-iconography-explained-common-symbols)
- Linhas de rubor (tere-sen): riscos diagonais nas bochechas, raramente usados sozinhos, servem para reforçar outros símbolos; gotas + rubor + veia combinam para "raiva envergonhada" — [Japanese With Anime: blue lines / line effects](https://www.japanesewithanime.com/2020/03/blue-lines.html)
- Sorriso "saudoso" = sorriso leve assimétrico + leve dobra interna das sobrancelhas (Faigin) — [Jeff Searle blog](https://jeffsearle.blogspot.com/2016/06/?m=0)
- Ekman & Friesen (1982) separam sorriso sentido, sorriso falso (deliberado) e sorriso "infeliz" (a pessoa admite que está mal e não tenta disfarçar) — [J Nonverbal Behav, doi 10.1007/BF00987191](https://www.doi.org/10.1007/BF00987191)
- O sorriso de verdade envolve o olho (AU6 sobe a bochecha); o sorriso só de boca (AU12 sem AU6) é o "social"/forçado — [iMotions: Duchenne smile](https://imotions.com/blog/learning/research-fundamentals/duchenne-smile/)

### Inferências
**Catálogo (valores propostos; "L"/"R" = esquerda/direita do boneco; omitido = neutro).** Abreviações: bI/bO = browIn/browOut; lU/lL = lidUp/lidLow; C = mouthCorner; O = mouthOpen; W = mouthWidth.

| # | Expressão (PT) | Sobrancelhas | Pálpebras / olhar | Boca | Extras / cabeça |
|---|---|---|---|---|---|
| 1 | Neutro | 0/0 | lU 1 | `line` W1 | — |
| 2 | Feliz (Duchenne) | bI .2 bO .2 arco | lU .8 lL .6 | `smile` C+.9 O.2 | cheek .7, blush .3 |
| 3 | Rindo muito | bI .5 bO .3 | olhos fechados em "^ ^" (lU 0, lL 1) | `D` O1.2 W1.4, teeth 1, tongue .5 | headPitch +12 balançando, tears pequenas, sacudir 4–6 Hz |
| 4 | Sorriso tímido | bI .4 bO 0 | lU .7, olhar baixo-lado | `smile` C+.5 W.8 fechado | blush .7, headTilt 8, blushLines |
| 5 | Sorriso triste | bI .7 bO −.2 | lU .7, lTilt +.4 | `smile` fraco C+.3, assimétrico | headTilt 6 |
| 6 | Sorriso forçado | 0/0 (sobrancelha não acompanha) | lU 1, lL 0 (olho NÃO sorri) | `rect` W1.4 teeth 1, C+.6 duro | sweat 1, tremor leve 1 px |
| 7 | Sorriso nervoso | bI .6 bO −.1 | lU 1.1, pupila .8 | `wavy` W1.3 C+.4, teeth .5 | sweat 2, olhar foge |
| 8 | Convencido (smug) | bI −.1 bO .2 | lU .55 (pálpebra pesada), lL .3 | `smirk`: C R+.7 L+.1, fechado | headPitch +8, olhos de lado |
| 9 | Sarcástico | uma sobe (L .7), outra baixa (R −.2) | lU .6, revirar olho (lookY +1) | `smirk` C L+.4 R−.1 | headTilt −5 |
| 10 | Desconfiado | bI −.5 bO 0, uma mais baixa | lU .5 lL .4 (semicerrado), olhar de lado | `line` W.7, canto −.2 | headPitch −5, inclinar pra frente |
| 11 | Cético | uma sobrancelha bem alta (R +.9), outra reta | lU 1 / .7 | `line` puxada para um lado | headTilt 5 |
| 12 | Culpado | bI .6 bO −.3 | lU .7, olhar baixo e desviando | `wavy` pequeno W.6 C−.2 | sweat 1, headPitch −10 |
| 13 | Envergonhado | bI .6 bO 0 | lU .6, olhar baixo | `wavy` W.6 C−.1 | blush 1, blushLines, sweat 1 |
| 14 | Vergonha profunda (shame) | bI .8 bO −.4 | olhos fechados apertados ou olhar no chão | `frown` C−.6 | gloom (linhas verticais), headPitch −15, cobrir rosto |
| 15 | Determinado | bI −.6 bO .2, reta | lU .85 lL .3 lTilt −.4 | `line` firme W1 C−.1, ou sorriso de canto | headPitch −5, sparkle no olho |
| 16 | Orgulhoso | bI .1 bO .3 | lU .7 (olhos semicerrados contentes) | `smile` fechado C+.6 | headPitch +12, peito estufado |
| 17 | Entediado | 0/−.2, reta | lU .45 (pálpebra caída) | `line` W.8 deslocada ou bochecha apoiada | headTilt 12 (cabeça na mão), suspiro |
| 18 | Cansado/sono | bI .3 bO −.3 | lU .3 lTilt +.5, piscadas lentas | `line` ou bocejo `O` 1.3 | zzz, bolha no nariz, headPitch oscila e "cai" |
| 19 | Confuso | uma sobe (L .8), outra desce (R −.4) | lU 1 / .8, olhar cima-lado | `wavy` W.7 deslocada pro lado | question (?), headTilt 15 |
| 20 | Pensando | bI .3 bO .1 ou uma levantada | olhar cima-lado (lookY +.7, lookX .6) | `line` apertada pro lado / bico (`O` pequeno) | dedo no queixo, "..." |
| 21 | Ideia! (eureka) | bI .9 bO .9 | lU 1.3, pupila 1.2, sparkle | `O` → `D` | bulb, sobe a cabeça (anticipação: abaixa 2 fr) |
| 22 | Plano maligno | bI −1 bO +.5 (V forte) | lU .55 lL .4, sombreado | `D` W1.6 C+1 teeth 1 (sorriso enorme) | sombra na testa, esfregar as mãos, headPitch −10 |
| 23 | Paquerador (flirty) | uma levantada R .5 | piscadela (R lU 0) ou pálpebras .6 | `smirk` C+.6 | blush .4, headTilt 10, sparkle |
| 24 | Nojo | bI −.5 | lU .6 lL .6 | `wavy` C−.5, upperLip .7, tongue opcional | noseWrinkle 1, head recua |
| 25 | Desprezo | quase neutras, uma −.2 | lU .7, olhar de cima pra baixo | canto R+.5 só de um lado | headPitch +8 |
| 26 | Alívio | bI .5 bO −.1 (relaxam) | olhos fechando (lU .3) | `smile` C+.4, sopro (`O` pequeno) | sweat sumindo, ombros caem, suspiro |
| 27 | Admiração (awe) | bI .7 bO .7 | lU 1.2, pupila 1.4, sparkle/stars | `O` O.6 W.6 | headPitch +10 (olhando pra cima) |
| 28 | Pânico | bI 1 bO .2 (internas bem altas) | lU 1.4, pupila .35, olhar tremendo | `triangle`/`rect` O1.2 W1.5 teeth | sweat 3+, gloom, tremor 2 px |
| 29 | Chorando | bI 1 bO −.5 | lU .3 (apertado) ou aberto com lágrimas | `wavy` O.8 W1.3 C−.8 | tears em cascata (stream), queixo treme |
| 30 | Quase chorando | bI .8 bO −.3 | lU .9, pupila 1.3 brilhante, bolhas no canto | `wavy` fechado C−.5, queixo enrugado (AU17) | tremor leve no lábio |
| 31 | Cara de paisagem (poker face) | 0/0 reta | lU .8 | `line` W.7 | nada: a falta de reação é a piada; segurar 1–2 s |
| 32 | Deadpan | 0/−.1, reta | lU .6 (meio fechado), olhar pra câmera | `line` W.6 | sem movimento; corte seco |
| 33 | Irritado | bI −.6 bO 0 | lU .7 lTilt −.4 | `line` apertada C−.3 | vein 1, tique na pálpebra |
| 34 | Furioso | bI −1 bO .4 | lU .7 lL .5, sem pupila ou pupila .5 | `rect` dentes cerrados W1.4 O.3 | vein pulsando, vapor, rosto vermelho |
| 35 | Preocupado | bI .7 bO −.1 | lU 1, olhar vai e vem | `wavy` W.7 C−.3 | sweat 1, mãos juntas |
| 36 | Esperançoso | bI .6 bO .3 | lU 1.1, pupila 1.3, sparkle | `smile` leve C+.3 fechado | mãos juntas, headPitch +5 |
| 37 | Surpresa feliz | bI .9 bO .9 | lU 1.3, pupila 1.2 | `D` O1 C+.8 | stars/sparkle, pulinho |
| 38 | Surpresa assustada | bI .9 bO .4 | lU 1.4, pupila .4 | `O`/`rect` O1 C−.4 W1.3 | sweat, recua o corpo |
| 39 | Empolgado | bI .6 bO .6 | lU 1.2, pupila 1.3 ou stars | `D` O1 W1.4 C+1 | pulinhos, sparkle |
| 40 | Sorrateiro (sneaky) | bI −.4 bO .3 | lU .5, olhar de lado (lookX ±1) | `smirk` fechado | corpo agachado, passos na ponta |
| 41 | Tonto | desencontradas (L .5, R −.3) | spiral nos dois olhos ou X X | `wavy` O.3 língua de lado | headTilt oscilando, estrelinhas girando |
| 42 | Apaixonado | bI .5 bO .2 | hearts no lugar das pupilas ou lU .5 sonhador | `smile` C+.6, `cat` | blush 1, corações flutuando, headTilt 10 |
| 43 | Mente explodida | bI 1 bO 1 | lU 1.4, pupila .3 | `O` O1.4 | cabeça "explode" em confete/fumaça, linhas de impacto |
| 44 | Choque (tela branca) | bI 1 bO 1 | olhos brancos sem pupila | `O`/`rect` O1.3 | gloom, cor some do rosto, congela 10–20 fr |
| 45 | Bocejando | bI .3 bO −.2 | lU 0 (fechados apertados) | `O` O1.5 W.9 | lágrima no canto, braços pra cima |
| 46 | Piscadela | normal, a do lado fechado desce −.3 | um olho lU 0 e lL .6 | `smile` C+.6 assimétrico (lado da piscadela mais alto) | sparkle, headTilt 5 |
| 47 | Emburrado/birra | bI −.6 | lU .8, olhar de lado | bico, bochechas infladas (cheek inflate) | braços cruzados |

**Símbolos (fx) — como desenhar em código:**
- `sweat`: gota (círculo + triângulo) azul-clara na têmpora/topo; quantidade 1–3 = intensidade; desliza 3–6 px.
- `vein`: 4 arcos vermelhos em "cruz" no canto superior da cabeça; pulsar em escala 0,9↔1,15 a ~3 Hz.
- `blushLines`: 3–5 riscos diagonais curtos sobre a bochecha.
- `gloom`: linhas verticais roxas/azuis da testa até os olhos, opacidade 0,5.
- `tears`: gota no canto inferior do olho; `stream` = duas faixas descendo (choro cômico).
- `stars`/`hearts`/`spiral`: substituem a pupila (troca de desenho, estilo South Park/Paper Mario).
- `zzz`, `?`, `!`, `...`, `bulb`: objetos de papel que "saltam" acima da cabeça com overshoot.

### Gaps
- Não encontrei fonte acadêmica que descreva rostos de "convencido", "sarcástico", "flirty", "sorrateiro" em AUs; essas linhas do catálogo são convenção de desenho (inferência).

---

## 3. Tempo: microexpressões, duração das poses, piscadas e transições

### Takeaway
A 30 fps: microexpressão = 1 a 6 quadros (1/25–1/5 s); expressão comum = 15 a 120 quadros (0,5–4 s); um sorriso espontâneo leva ~15–23 quadros para "subir". As sobrancelhas puxam a transição (depois olhos, depois boca), e uma piscada no meio da virada de cabeça disfarça a troca de expressão.

### Cited Findings
- Microexpressões são geralmente definidas como expressões de 1/25 a 1/5 s (0,04–0,20 s); no caso clássico, Ekman e Friesen viram um lampejo de angústia de 2 quadros de filme (~1/12 s) — [PMC3296074](https://pmc.ncbi.nlm.nih.gov/articles/PMC3296074/); [Frontiers 2018](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2018.02545/pdf)
- Há quem proponha limite maior (≤ 0,5 s, ou início ≤ 260 ms) — [Frontiers 2018](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2018.02545/pdf); [SAMM Long Videos, arXiv 1911.01519](https://ar5iv.labs.arxiv.org/html/1911.01519)
- Macroexpressões duram cerca de 0,5 a 4 s; cada expressão tem 3 fases: início (onset), ápice e saída (offset) — [SAMM Long Videos](https://ar5iv.labs.arxiv.org/html/1911.01519)
- Sorrisos sentidos duram 0,5–4 s; os falsos podem ser mais curtos ou mais longos; o início do sorriso falso tende a ser curto demais ("abrupto"); sorrisos espontâneos têm início médio de 0,5–0,75 s — [Krumhuber 2005 (PDF)](https://www.ffri.hr/~ibrdar/komunikacija/seminari/Krumhuber,%202005%20-%20Genuineness%20of%20smiles.pdf); [PMC2668537](https://pmc.ncbi.nlm.nih.gov/articles/PMC2668537); [Ekman 1993 (PDF)](https://www.ffri.hr/~ibrdar/komunikacija/seminari/Ekman,%201993%20-%20Smile%20of%20enjoyment.pdf)
- Sorrisos deliberados tiveram velocidade de início/saída, amplitude e duração da saída maiores que os espontâneos — [Schmidt et al., doi 10.1007/s10919-008-0059-5](https://dx.doi.org/10.1007/s10919-008-0059-5)
- Sobrancelhas quase sempre lideram a expressão; os olhos "vendem o pensamento" antes; ex.: na surpresa, puxar as sobrancelhas antes de arregalar os olhos (Animation Mentor, via resumo da busca; página bloqueou acesso direto) — [Animation Mentor](https://www.animationmentor.com/?p=3653)
- Personagem que vai falar costuma levantar as sobrancelhas antes de abrir a boca (antecipação); pálpebras e sobrancelhas funcionam como uma "máscara do olho" que estica e comprime junta — [AnimSchool blog: facial animation](https://blog.animschool.edu/tag/facial-animation/)
- Antecipação e follow-through no rosto são para expressões exageradas; em trabalho sutil, timing e overlap bastam — [Animating with Blender (O'Reilly)](https://www.oreilly.com/library/view/animating-with-blender/9780080928111/9780080928111_ch11lev2sec8.html)
- Piscada no meio ou no fim de uma virada rápida de cabeça esconde a troca de direção do olho; não fazer a troca completa de expressão no meio de um movimento rápido de cabeça; uma piscada no pico da virada serve de transição para a nova expressão; piscadas mais lentas para cansaço/tristeza e mais rápidas para empolgação/nervosismo; piscar "por um motivo" (mudança de pensamento, virada, emoção), não num intervalo fixo — [Animation Mentor: Tips & Tricks Blinks](https://newsletters.animationmentor.com/newsletter/1105/feature_tiptricks.html); [portfólio Bruce Wu: head turn](https://mayhooves.github.io/BruceWu.portfolio.io/portfolio/turn.html); [Animation Apprentice: zombie eyes](https://animationapprentice.blogspot.com/2024/04/how-to-avoid-zombie-eyes.html)

### Inferências
**Tabela de tempos a 30 fps (proposta derivada das fontes acima):**

| Evento | Quadros (30 fps) | Base |
|---|---|---|
| Microexpressão (escape de emoção escondida) | 2–6 | 1/25–1/5 s |
| Início de expressão natural (onset) | 8–15 (cartoon) / 15–23 (sorriso realista) | 0,5–0,75 s |
| Início de sorriso falso | 3–5 (abrupto de propósito) | início curto = falso |
| Segurar expressão (hold) para leitura no celular | mínimo 15–24; normal 30–60; piada de reação (poker face) 45–90 | 0,5–4 s |
| Saída (offset) | 6–15 | — |
| Piscada normal | ~2 fechando, 1 fechado, 3–4 abrindo (inferência; não achei número citável) | Gap |
| Piscada lenta (sono/triste) | 10–16 | "mais lenta" |

**Ordem de uma transição (overlap), proposta:**
1. Olhar muda (pupila/lookX) — quadro 0 (o pensamento).
2. Piscada opcional — quadros 1–6; trocar a pálpebra-base enquanto o olho está fechado.
3. Sobrancelhas — começam no quadro 2–4, chegam primeiro.
4. Pálpebras — atrasam 2 quadros em relação às sobrancelhas.
5. Boca — atrasa 3–6 quadros; formas de boca (enum) trocam no quadro em que `mouthOpen` passa pelo mínimo ou durante a piscada, para não "estalar".
6. Cabeça/corpo — começam junto com a sobrancelha (antecipação pequena no sentido contrário: 2–4 quadros) e terminam por último com leve overshoot.
7. Símbolos (gota, veia) entram depois que o rosto chegou (4–8 quadros após o ápice) e saem antes do offset.

**Interpolação:** interpolar todos os parâmetros contínuos com easing (ease-in-out ou mola com amortecimento ~0,7); trocas de `mouthShape` e de olhos especiais (estrela, coração, espiral) são "swaps" instantâneos, escondidos por piscada, squash da cabeça ou 1 quadro de pose intermediária (estilo South Park). Ao misturar duas expressões, fazer `lerp` por parâmetro e só trocar o enum quando o peso passar de 0,5.

### Gaps
- Não encontrei número publicado de quadros por piscada em guias de animação (as páginas da Animation Mentor bloquearam o acesso). A linha da piscada na tabela é estimativa.
- Fontes sobre a ordem sobrancelha → olho → boca são de blogs de animação (prática), não estudos.

---

## 4. Assimetria: quais expressões são assimétricas e como aplicar

### Takeaway
Desprezo é a única emoção básica codificada como unilateral no FACS (R12A+R14A); smirk, ceticismo (uma sobrancelha), piscadela, sarcasmo e confusão também dependem de assimetria. Um pouco de assimetria (5–15%) em qualquer expressão deixa o rosto vivo; sorriso falso tende a ser mais assimétrico que o verdadeiro.

### Cited Findings
- FACS usa R/L para lado; "U" para unilateral sem lado definido; "A" para bilateral mais forte de um lado; desprezo = R12A+R14A — [Wikipedia FACS](https://en.wikipedia.org/wiki/Facial_Action_Coding_System)
- Hipótese de Ekman (1980): sorrisos verdadeiros mais simétricos, falsos mais assimétricos; a maioria dos estudos confirmou, mas o apoio é misto — [Krumhuber 2005](https://www.ffri.hr/~ibrdar/komunikacija/seminari/Krumhuber,%202005%20-%20Genuineness%20of%20smiles.pdf); [PMC2668537](https://pmc.ncbi.nlm.nih.gov/articles/PMC2668537)
- Expressões espontâneas começam antes na metade esquerda do rosto; as posadas, na direita — [Springer, Atten Percept Psychophys 2020](https://link.springer.com/10.3758/s13414-020-02080-5)
- Ar saudoso = sorriso leve **assimétrico** + dobra interna sutil das sobrancelhas (Faigin) — [Jeff Searle blog](https://jeffsearle.blogspot.com/2016/06/?m=0)
- Live2D separa sobrancelhas e olhos em L/R (BrowLY/BrowRY, EyeLOpen/EyeROpen etc.), o que permite assimetria por parâmetro — [Live2D Standard Parameter List](https://docs.live2d.com/en/cubism-editor-manual/standard-parameter-list/)

### Inferências
- Implementar todo parâmetro de olho/sobrancelha/canto como par L/R e um parâmetro `asym` (−1..1) que multiplica um lado: `R = base*(1+asym*0.5)`, `L = base*(1−asym*0.5)`.
- Fortemente assimétricas: desprezo, smirk/convencido, sarcástico, cético (uma sobrancelha), piscadela, confuso, sorriso triste, tonto, sorriso forçado (lado mais alto + tremor).
- Simétricas: surpresa, medo, pânico, alegria verdadeira, choro forte, choque.
- Assimetria "de vida": em toda expressão, deslocar um lado em 5–10% e atrasar um lado em 1–2 quadros (mais natural); no sorriso falso, atrasar 0 quadros e subir tudo de uma vez (abrupto).

### Gaps
- Não há estudo sobre quanto de assimetria em rostos cartoon é percebido como "falso" vs "natural"; percentuais acima são proposta.

---

## 5. Legibilidade em tela de celular e exagero; referências de papel recortado e rigs

### Takeaway
Rostos mais "cartunizados" (simples, alto contraste) são lidos mais rápido em exposições curtas; para o celular, exagerar as poses-chave, segurar pelo menos ~0,5 s e testar no tamanho real. South Park, Paper Mario e rigs de Moho/Live2D mostram o mesmo método: um conjunto pequeno de peças trocáveis (olhos, bocas) + alguns controles contínuos (sobrancelhas, pálpebras, cabeça).

### Cited Findings
- Estudo (Cognitive Research 2016): rostos mais "cartunizados" melhoraram a identificação da emoção em tempos curtos de exibição; maior contraste e menos detalhe ajudaram a acertar — [Springer, Cogn Res 2016, s41235-016-0021-8](https://link.springer.com/article/10.1186/s41235-016-0021-8)
- Teste de silhueta/miniatura: ver o personagem no menor tamanho em que aparecerá e checar se a atitude ainda se lê; exagero demais perde credibilidade, de menos perde apelo — [itechguides](https://www.itechguides.com/what-makes-a-fictional-character-design-visually-appealing/); [Fiveable](https://fiveable.me/lists/character-design-elements) (fontes de blog, qualidade média)
- Exagero facilita a leitura do movimento, mas pode reduzir simpatia dependendo do estilo — [wikidocs (coreano)](https://wikidocs.net/461485)
- Faigin: os cantos da boca sozinhos mudam muito a leitura ("feliz" +30% em teste dele) — [Jeff Searle blog](https://jeffsearle.blogspot.com/2016/06/?m=0)
- South Park: piloto em recorte de papel real; depois animação por computador imitando o recorte; personagens feitos de formas geométricas simples e cores chapadas; a maioria das crianças compartilha os mesmos olhos e o mesmo tipo de boca; uma linha fina entre os olhos e novas expressões/bocas redesenhadas foram adicionadas depois — [Wikipedia: South Park](https://en.wikipedia.org/wiki/South_Park); [WatchMojo: How South Park is made](https://watchmojo.com/articles/how-south-park-is-made)
- Paper Mario: estilo de papel criado por Naohiko Aoyama; Mario tem olhos "de conta" pretos e olhos brancos vazios quando surpreso (expressão por troca de arte do olho); a ideia de que o rosto é uma textura trocada no modelo 3D vem de comentário de fórum (não oficial) — [Super Mario Wiki](https://www.mariowiki.com/Paper_Mario_(series)); [TV Tropes](https://tvtropes.org/pmwiki/pmwiki.php/Characters/PaperMario)
- Moho: sobrancelhas controladas por um Smart Bone ("dial") dão acesso rápido às emoções básicas; o mesmo princípio vira dial de piscada; rigs usam "switch" de olhos e de bocas e controlador de pupila — [Udemy: Rigging and animating vectors in Moho Pro](https://www.udemy.com/course/rigging-and-animating-vectors-in-moho-pro/); [Skillshare: Rigging and animating images in Moho Pro](https://www.skillshare.com/en/classes/rigging-and-animating-images-in-moho-pro/327360209); [AnimeStudio Tutor: Moho mouth rig](https://animestudiotutor.com/bones/moho_mouth_rig/)
- Live2D: modelo de parâmetros contínuos por parte do rosto (lista na seção 1) — [Live2D](https://docs.live2d.com/en/cubism-editor-manual/standard-parameter-list/)

### Inferências
**Regras de legibilidade para o boneco de papel (vídeo vertical 1080×1920):**
- Rosto ocupando pelo menos ~8–10% da largura da tela nos momentos de reação; senão, aproximar a câmera (regra 12 do dono: resolver com câmera).
- Linhas de sobrancelha/boca com espessura ≥ 1/25 da largura do rosto (no 1080p, rosto de 200 px → traço ≥ 8 px). Olhos com pupila ≥ 1/10 da largura do rosto.
- Exagero: usar 1,3–1,5× os valores do catálogo nas poses-chave das piadas; 0,6–0,8× em falas calmas. Diferença entre emoções vizinhas (preocupado × triste) vem de um só parâmetro forte (aqui: boca `wavy` + gota de suor).
- Hold mínimo de 15 quadros; reação-chave 30–60 quadros; legendas não podem cobrir o rosto (regras 8–9).
- Símbolos (gota, veia, coração) ajudam no celular porque são lidos mesmo pequenos; usar 1 símbolo por vez.
- Testar exportando um quadro e reduzindo para ~360 px de largura: se a emoção não se lê, exagerar.

**Arquitetura sugerida (mistura South Park + Live2D):**
- Peças contínuas (desenhadas por parâmetro): sobrancelhas (curva Bézier com 3 pontos: interno, meio, externo), pálpebra superior/inferior (máscara recortando o olho branco), pupila (círculo com posição/escala), cantos da boca, cabeça.
- Peças trocáveis (swap): formas de boca (`line`, `smile`, `D`, `O`, `rect`, `wavy`, `triangle`, `cat`, `smirk`), olhos especiais (`^ ^`, `X`, espiral, estrela, coração, branco vazio).
- Bordas de papel: manter contorno branco/sombra projetada em cada peça para continuar parecendo recorte; troca de peça com 1 quadro de "pop" (escala 1,08 → 1).
- Presets = dicionário `{nome: Face}`; animar com `blend(faceA, faceB, t, offsets)` onde `offsets` atrasa cada grupo (sobrancelha 0, pálpebra 2, boca 4, cabeça −2 de antecipação).

### Gaps
- Não achei documentação técnica de como Tearaway anima rostos (não houve tempo de pesquisar; nenhuma fonte encontrada).
- Não achei documentação oficial de Rive sobre face rig (state machine/blend); a sugestão de `blend` vem do modelo Live2D.
- Sobre South Park, nenhuma fonte confiável descreve o software ou o processo exato de troca de bocas/olhos.
- Os números de espessura de traço e tamanho mínimo de rosto são inferência; não há estudo sobre tamanho mínimo de rosto em vídeo vertical.
