# Aparências de bonecos de papel recortado (série de bairro brasileiro)

Notas de pesquisa para ampliar o gerador de bonecos 2D (`paper.ts`: pele, cor e estilo de cabelo curto/cachos/coque/espetado/careca, camisa, jaqueta, calça/bermuda, sapato, blush, texto estampado). Pesquisa feita em 08/12/2026. Fatos com fonte ficam em "Cited Findings". As propostas de parâmetros, hex e formas que **não** vêm de fonte ficam em "Inferences" (são sugestões de design para o código).

---

## 1. Formas, silhueta, proporções por idade e tipos de corpo

### Takeaway
A linguagem de formas é a base: círculo = amigável, quadrado = firme/forte, triângulo = afiado/antagonista. A idade se lê principalmente pelo tamanho da cabeça em relação ao corpo (criança 4 a 6 cabeças, adolescente 7 a 7,5, adulto 7,5 a 8; no desenho animado a criança pode ter cabeça ainda maior) e o idoso pela coluna curvada para a frente. Se a silhueta for clara, o personagem é reconhecido sem cor nem detalhe.

### Cited Findings
- Círculos se associam a simpatia e calor; quadrados a confiabilidade e força; triângulos a antagonistas e "afiado" — [BINUS DKV, Character Design 101](https://binus.ac.id/bandung/dkv/2025/11/04/character-design-101-turning-simple-shapes-into-personality/); [Dream Farm Studios, shape language](https://dreamfarmstudios.com/shape-language-in-character-design/)
- Círculos e ovais são usados sobretudo em rostos amigáveis e extrovertidos; personagens quadrados são lidos como fisicamente fortes e robustos — [Dream Farm Studios](https://dreamfarmstudios.com/shape-language-in-character-design/); [GraphicMama blog](https://graphicmama.com/blog/?p=2774)
- Designers começam pela silhueta; com silhueta clara, o espectador reconhece o personagem sem cor nem detalhe — [BINUS DKV](https://binus.ac.id/bandung/dkv/2025/11/04/character-design-101-turning-simple-shapes-into-personality/)
- Estilizar é, em parte, mudar proporções: aumentar a cabeça e diminuir o corpo — [Daulova, TU Sofia (PDF)](https://e-university.tu-sofia.bg/e-publ/files/13435_KIN%2723_Ivelina_Daulova_doklad_EN.pdf)
- Cabeça pequena com corpo pesado e apontando para baixo sugere personagem forte e "não tão esperto" — [ImagineFX via PressReader](https://www.pressreader.com/australia/imagine-fx/20161104/283390536410807)
- Para público mais novo: menos formas angulosas/quadradas/ásperas e mais curvas; homens mais velhos tendem a sobrancelhas grossas e corpo maior, o que combina com desenho quadrado — [GraphicMama](https://graphicmama.com/blog/?p=2774)
- Contagem de cabeças (aproximada, as fontes divergem): 1 ano ≈ 4 cabeças, 3 anos ≈ 5; 2 a 5 anos ≈ 5 a 6; 6 a 9 anos ≈ 6; 6 a 12 anos ≈ 6 a 6,5; 16 a 18 anos ≈ 7,5; adolescentes 7 a 7,5 (estirão deixa membros compridos); adulto 7,5 (cartum às vezes 8; heroico 8,5) — [O'Reilly, Cartooning: Character Design cap. 9](https://www.oreilly.com/library/view/cartooning-character-design/9781560109679/xhtml/ch09.html); [Fiveable, proporções](https://fiveable.me/drawing-foundations/unit-10/proportions-human-body/study-guide/bVYcw96jRRpCUZJk); [Tuts+, desenhar crianças](https://design.tutsplus.com/tutorials/cartoon-fundamentals-how-to-draw-children--cms-21954); [Wikipedia, Body proportions](https://wikipedia.com/wiki/Body_proportion)
- A cabeça quase não cresce com a idade; o que cresce são pernas, peito e pescoço. No cartum, crianças podem ter cabeças ainda maiores que as dos adultos — [Tuts+, Designing a character's lifespan](https://design.tutsplus.com/tutorials/designing-a-characters-lifespan--vector-3976); [Clip Studio Tips, personagens de todas as idades](https://tips.clip-studio.com/ja-jp/articles/7059?org=1)
- Idoso: a coluna comprime (fica mais baixo), a postura vai para a frente; desenhar a corcunda como um "3 invertido" em vez de curva simples. A linha de ação do adolescente curva um pouco para a frente; a do idoso fica mais "cansada" — [Clip Studio Tips](https://tips.clip-studio.com/ja-jp/articles/7059?org=1); [Tuts+, lifespan](https://design.tutsplus.com/tutorials/designing-a-characters-lifespan--vector-3976)
- Disney Research estudou como crianças de idades diferentes percebem personagens animados (pesquisa de referência sobre design para público infantil) — [Disney Research (PDF)](https://la.disneyresearch.com/wp-content/uploads/Designing-Animated-Characters-for-Children-of-Different-Ages-Paper.pdf)

### Inferences (propostas para o código)
- **Parâmetro `idade`** controlando `cabecas` (altura total ÷ altura da cabeça). Como o estilo é cartum, comprimir a escala real:
  | faixa | `cabecas` | `cabecaEscala` | extras |
  |---|---|---|---|
  | criança 4-7 | 3,0-3,5 | 1,15 | olhos mais baixos no rosto, bochecha redonda, pernas curtas |
  | criança 8-12 | 3,5-4,0 | 1,05 | mochila, joelho com curativo opcional |
  | adolescente | 4,5-5,0 | 1,0 | braços/pernas finos e longos, ombro estreito, leve curvatura para a frente (celular) |
  | adulto | 5,0-5,5 | 1,0 | ombro mais largo, pescoço mais grosso |
  | idoso | 4,8-5,2 | 1,0 | `postura=curvada` (inclina tronco 8°-15°, cabeça à frente), joelho levemente dobrado, bengala opcional |
  (Manter a mesma relação de ordem que as fontes indicam; os números absolutos são reduzidos porque o estilo papel é "chibi-ish".)
- **Parâmetro `corpo`** (multiplicadores sobre o tronco base):
  - `magro`: largura tronco ×0,8, braços ×0,8 → forma retângulo fino/triângulo invertido.
  - `robusto/atarracado`: largura ×1,2, altura ×0,9, pescoço quase some → quadrado.
  - `alto`: pernas ×1,25. `baixo`: pernas ×0,8.
  - `gordo/pesado`: tronco oval (círculo), largura ×1,4, barriga como elipse que passa da linha da calça, bochecha cheia → círculo = simpático (útil para dono de bar/feirante, sem fazer disso piada).
  - `musculoso`: tronco trapézio (ombro ×1,4, cintura ×0,9), braço com "bíceps" em elipse → triângulo invertido/quadrado.
  - `gestante`: elipse de barriga na frente (perfil) e mão apoiada; centro de gravidade para trás.
  - `idoso`: ver tabela; ombro caído, mãos atrás das costas ou bengala.
- **Mapear arquétipos da série a formas** (para a silhueta falar sozinha):
  - Vizinha fofoqueira: círculos (corpo redondo, bobs/rolos redondos, óculos redondos) + um acento triangular (nariz/queixo ou dedo apontando) para o "veneno" leve; silhueta marcada pelos rolos e pelo pescoço esticado na janela.
  - Político: triângulo invertido/quadrado (ombro largo do paletó, queixo quadrado), gravata como seta triangular apontando para baixo; sorriso largo. Silhueta: paletó com ombreiras + cabelo "capacete" lustroso.
  - Dono de loja/bar: quadrado + barriga circular, avental retangular, lápis na orelha.
  - Adolescentes: retângulos finos e compridos, acessórios grandes que mudam a silhueta (boné, capuz, black power, fone).
  - Crianças: círculos (cabeça grande, mãos redondas).
  - Idosos: curva em "3" nas costas, chapéu/boina ou cabelo branco, bengala.
- **Teste de silhueta** automatizável: renderizar o boneco em preto chapado e comparar pares (ex.: IoU das máscaras); se dois personagens fixos da série ficarem acima de ~0,85 de sobreposição, mudar forma de cabelo, corpo ou acessório.

### Gaps
- Não encontrei fonte com proporções específicas para cut-out/South Park (cabeça ≈ metade do corpo é observação comum, mas não achei citação confiável).
- Não li o livro de Tom Bancroft ("Creating Characters with Personality") diretamente; as regras de formas acima vêm de blogs/cursos que repetem a mesma ideia.
- Dados sobre representar gestante/corpos gordos de forma respeitosa em animação não foram encontrados nesta rodada.

---

## 2. Paleta de tons de pele (diversidade brasileira), sombreado e lábios/bochechas

### Takeaway
Use uma escala ampla e testada (Monk Skin Tone Scale, 10 tons, CC BY 4.0; ou a paleta do NHS Turas, 16 tons) como base e crie variações de subtom. No estilo chapado, a sombra nunca é cinza/preto: escureça puxando para vermelho/roxo e mantenha saturação alta em peles escuras.

### Cited Findings
- **Monk Skin Tone Scale** (Ellis Monk + Google, 10 tons, licença CC BY 4.0): `#F6EDE4, #F3E7DB, #F7EAD0, #EADABA, #D7BD96, #A07E56, #825C43, #604134, #3A312A, #292420` — [Wikiwand, Monk Skin Tone Scale](https://www.wikiwand.com/en/articles/Monk_Skin_Tone_Scale); [Outmost Studio](https://www.outmost.studio/post/the-monk-skin-tone-scale-a-guide-for-us-all) (hex não conferidos no site oficial skintone.google, cuja página não carregou)
- A escala Monk deve ser usada como ponto de partida, não como faixa completa, e não se deve atrelar valores a identidades étnicas — [Made Good Designs, Skin Tone Color Palette](https://madegooddesigns.com/?p=134640)
- **Paleta NHS Turas (16 tons de pele):** `#F7DBC0 #F7DAAF #EAD7BE #EFD4BD #EAD0AD #DFB992 #B6A188 #D49F78 #EFB48B #ED9F64 #CF8655 #875440 #733F29 #604029 #584C46 #43352F` — [NHS Turas Design System, skin and hair tones](https://www.turasdesignsystem.nhs.scot/design/illustrations/skin-and-hair-tones/)
- **Paleta NHS Turas (16 tons de cabelo):** `#F3CB61 #E6A50A #E88A03 #D36716 #721821 #2F1F1E #B28045 #92571A #736659 #615344 #403F3E #282725 #010000 #E5EDF5 #97ABBC #6B7882` (os três últimos servem para grisalho/branco) — [NHS Turas](https://www.turasdesignsystem.nhs.scot/design/illustrations/skin-and-hair-tones/)
- Não usar preto puro para sombra; deslocar para vermelho ou roxo baixando o brilho — [Tuts+, skin tones in portrait illustration](https://design.tutsplus.com/articles/a-quick-lesson-on-using-different-skin-tones-in-portrait-illustration--vector-9075)
- Tons acinzentados/"ashy" deixam a pele sem vida e com aparência doente — [Medium/Plaid Design, skin tones for brand libraries](https://medium.com/plaid-design/creating-skin-tones-for-brand-libraries-85c05ff0ade2) (citado via resultado de busca; a página da Kelly Leigh no Medium deu 403)
- Em pele escura, manter a sombra saturada e evitar preto/cinza nas áreas mais escuras; blush em bochechas, nariz, orelhas e nós dos dedos — tutorial sobre escala Monk citado em resultados de busca ([Jukebox Print, skin tone palettes](https://www.jukeboxprint.com/tools/color-palettes/skin-tones); [Creative Bloq, 10 tips for painting skin tones](https://www.creativebloq.com/advice/painting-skin-tones))
- Sugestão de limitar a 3-5 tons base de pele por cena para evitar poluição visual — [Jukebox Print](https://www.jukeboxprint.com/tools/color-palettes/skin-tones) (é heurística de uma fonte só; para um bairro brasileiro, isso conflita com a meta de diversidade — ver Inferences)
- Várias páginas que aparecem em buscas de "skin color palette hex" (domínios Siemens, OTOY, NYU, Sotheby's) são texto gerado/spam e não devem ser usadas — observação da própria pesquisa.

### Inferences (propostas para o código)
- **Escala de pele do gerador (12 tons, PT-BR)**, misturando Monk e Turas, com subtom. `base` = cor chapada; `sombra` = base com L −12%, matiz girado 5°-10° para vermelho, saturação +10% (nunca misturar com cinza); `luz` = L +6%, matiz para amarelo; `labio` e `blush` sugeridos:
  | id | nome | base | sombra | blush | lábio |
  |---|---|---|---|---|---|
  | p01 | muito clara rosada | #F6E3D8 | #E8BFAF | #F2A7A0 | #D98C88 |
  | p02 | clara (Monk 1-2) | #F3E7DB | #E2C6AF | #F0A99A | #D4897E |
  | p03 | clara dourada | #F7DAAF | #E5B987 | #EFA27F | #CF8670 |
  | p04 | média clara (Monk 4) | #EADABA | #D4B68D | #E89E80 | #C47E6A |
  | p05 | morena clara (Monk 5) | #D7BD96 | #BE9A6F | #D98C6C | #B9705C |
  | p06 | morena oliva | #C9A27A | #AD8358 | #CC7F5F | #A86450 |
  | p07 | morena (Turas 11) | #CF8655 | #B0683C | #C56A4A | #9E523F |
  | p08 | parda (Monk 6) | #A07E56 | #85633F | #B0654B | #8A4E3C |
  | p09 | marrom (Monk 7) | #825C43 | #69442F | #9C523D | #6F3B2E |
  | p10 | marrom escura (Turas 13) | #733F29 | #5A2E1C | #8E4433 | #5C2C22 |
  | p11 | escura (Monk 8) | #604134 | #4A2E25 | #7E3E33 | #4E2A24 |
  | p12 | muito escura (Monk 9-10) | #3A312A | #2C211C | #6B3A30 | #3E2620 |
  (Valores de sombra/blush/lábio são derivados, não vêm de fonte. Conferir na tela com papel de fundo e luz do mundo 3D.)
- **Regras para pele escura:** sombra com saturação maior que a base; brilho/realce em âmbar ou roxo-claro (ex.: `#8C5A44` sobre p11), nunca branco-cinza; boca com lábio levemente mais escuro ou mais avermelhado que a pele (não rosa-claro, que vira caricatura); evitar contorno preto grosso em volta dos lábios.
- **Blush:** opacidade 25-40%, forma elíptica; em p10-p12 usar blush mais saturado (vinho/terracota) para continuar visível.
- **Distribuição no bairro:** o Brasil é majoritariamente pardo e preto segundo o IBGE (ver Gaps: não busquei o número exato nesta rodada); usar todos os 12 tons e evitar que protagonistas sejam sempre os tons claros. Contrariando a heurística "3-5 tons por cena", num cenário de multidão o ideal é variar mais, mantendo cada personagem com uma cor fixa.
- **Detalhes de pele opcionais:** sardas (pontos `sombra` a 50%), vitiligo (manchas em `p02` sobre tom escuro, formas orgânicas, tratadas com naturalidade), marca de nascença, rugas de idoso (2-3 traços curvos no canto dos olhos e na testa, cor `sombra`).

### Gaps
- Não confirmei os hex da Monk direto no site oficial (skintone.google não retornou conteúdo).
- Não busquei dados do Censo IBGE 2022 sobre cor/raça para justificar a distribuição numérica.
- A página Medium de Kelly Leigh ("Designing an Inclusive Skin Tone Palette") retornou 403.

---

## 3. Penteados e pelos faciais em 2D simples

### Takeaway
Todo penteado começa como **uma forma de volume** sobre o crânio (silhueta) e depois recebe poucas linhas de textura. Cabelo crespo nunca se desenha com linhas retas; tranças, dreads e twists são cilindros; nagô são faixas finas que seguem a curva da cabeça.

### Cited Findings
- **Afro/black power:** começar pelos contornos de volume sobre o crânio (texturas 4A, 4B, 4C), depois linhas orgânicas variadas; evitar linhas retas porque o cabelo crespo não é reto. O volume muda quando o cabelo é preso, então cada penteado é uma forma própria — [Tuts+, How to Draw Natural Textured Afro Hairstyles](https://design.tutsplus.com/tutorials/how-to-draw-natural-textured-afro-hairstyles-afros-locs-braids-twists--cms-31686)
- Desenhar o contorno do volume e preencher com "nuvens" de fios em volta da cabeça — [Easy Drawing Guides, How to Draw Afro Hair](https://easydrawingguides.com/how-to-draw-afro-hair/)
- **Dreads (locs):** cilindros longos com variação natural, em camadas a partir da linha do cabelo, seguindo como envolvem o crânio; linhas curvas para profundidade — [Tuts+](https://design.tutsplus.com/tutorials/how-to-draw-natural-textured-afro-hairstyles-afros-locs-braids-twists--cms-31686)
- **Tranças:** cilindros com contorno mais uniforme; padrão repetido de traços curvos alternando direção; tranças rente ao couro cabeludo: blocar formas e mostrar o couro visível entre elas — [Tuts+](https://design.tutsplus.com/tutorials/how-to-draw-natural-textured-afro-hairstyles-afros-locs-braids-twists--cms-31686)
- **Box braids:** dividir a cabeça em quadrantes, pequeno círculo/oval em cada seção; zigue-zague vertical no meio de cada trança e um segundo zigue-zague no sentido oposto — [Biowars, how to draw braids](https://www.biowars.com/blog/how-to-draw-braids)
- **Nagô/cornrows:** pares de linhas finas e onduladas que seguem a curva da cabeça — [Biowars](https://www.biowars.com/blog/how-to-draw-braids)
- **Twists:** cilindros longos; cada twist de dois fios abre com uma linha e "fecha" com outra; empilhar para volume — [Tuts+](https://design.tutsplus.com/tutorials/how-to-draw-natural-textured-afro-hairstyles-afros-locs-braids-twists--cms-31686)
- Classificação de Andre Walker (tipos 1-4) é ponto de partida, mas "não é um sistema perfeito"; observar pessoas reais e referências bem documentadas — [Tuts+](https://design.tutsplus.com/tutorials/how-to-draw-natural-textured-afro-hairstyles-afros-locs-braids-twists--cms-31686)

### Inferences (propostas para o código)
Cada estilo = `volume` (forma chapada em `corCabelo`) + `textura` (linhas/pontos em `corCabelo` escurecida 15-20%) + `frente` (camada que cobre a testa, desenhada à frente da cabeça) + `tras` (camada atrás da cabeça). Na técnica papel, cada camada é um recorte com sombra de deslocamento.

| estilo | volume (forma) | textura | notas de código |
|---|---|---|---|
| `blackPower` | círculo grande, raio 1,4-1,8× cabeça, centrado acima da cabeça; borda com 14-20 lóbulos (nuvem) | 10-20 "espirais"/vírgulas pequenas espalhadas | atrás da cabeça + franja curta na frente; sem linhas retas |
| `cacheado` | contorno de nuvem até o ombro, lóbulos maiores (8-12) | espirais em "S" nas pontas | aceita `comprimento` |
| `crespoCurto` (TWA) | elipse colada no crânio, 1,1× cabeça | pontinhos | |
| `puff` / `afroPuff` | 1 ou 2 círculos nuvem no alto + faixa de elástico | pontos | 2 puffs = boa silhueta infantil |
| `boxBraids` | N retângulos finos (6-14) com pontas arredondadas, caindo até ombro/cintura; base com quadradinhos de divisão | zigue-zague central em cada trança | cor alternativa nas pontas (anel dourado/miçanga) opcional |
| `nago` | 4-8 faixas paralelas curvas seguindo o crânio de frente para trás | traço em "V" repetido dentro de cada faixa | couro visível (cor da pele escurecida) entre faixas; pode terminar em tranças soltas |
| `dreads` | 8-16 cilindros irregulares, largura variável, pontas redondas | 2-3 linhas curvas transversais em cada | opcional preso em coque alto |
| `twists` | como dreads, mais finos, com "espiral" desenhada | traço diagonal alternado | |
| `coque` | círculo no topo ou nuca + forma lisa na cabeça | 2-3 linhas de penteado | já existe; adicionar `coqueAlto`/`coqueBaixo` |
| `rabo` (rabo de cavalo) | forma lisa + gota alongada atrás, presa com elástico colorido | linhas finas ao longo | anima com mola (balança) |
| `lisoLongo` | retângulo arredondado atrás passando os ombros + franja dividida | 3-5 linhas verticais | `repartido` esquerda/meio/direita |
| `chanel` (bob) | "capacete" até o queixo, borda inferior reta | 2 linhas | franja opcional |
| `franja` | retângulo na testa com borda serrilhada ou reta | | combina com qualquer estilo |
| `moicano` | faixa central alta (triângulos ou nuvem) + laterais na cor da pele escurecida (raspado) | | silhueta forte para adolescente |
| `degrade` (disfarçado) | topo em `corCabelo`; laterais em gradiente em 3 faixas: 100% → 60% → 25% de opacidade sobre a pele | risquinho ("pezinho"/risca no lado) opcional | muito comum em meninos e homens brasileiros |
| `raspado` | elipse fina colada ao crânio em `corCabelo` a 35% | pontilhado leve | |
| `careca` | sem cabelo; brilho (elipse clara) no topo | | já existe |
| `calvicie` (entradas/coroa) | coroa de cabelo em ferradura nas laterais e nuca; testa alta | | idosos e adultos |
| `grisalho` | qualquer estilo com cor Turas `#97ABBC`/`#6B7882` ou mistura 50% com a cor original; branco `#E5EDF5` | mechas brancas nas têmporas | |
| `rolos` (bobs) | 4-7 cilindros coloridos (rosa, azul, amarelo) presos na cabeça + lenço opcional | | marca da vizinha fofoqueira; é estereótipo cômico leve, usar sem ridicularizar |
| `lenco`/`turbante` | forma envolvendo a cabeça com nó/laço no alto ou na nuca; aceita estampa (`floral`, `geometrico`) | dobras em 2-3 curvas | turbante tem significado cultural/religioso (ver item 6) |
| `bone` | meia-elipse + aba (retângulo arredondado), aba para frente/trás/lado | logo/letra estampada | aba para trás muda a silhueta |
| `touca` | meia-elipse com barra dobrada e pompom opcional | listras | |
| **pelos faciais** | | | |
| `barba` | forma em "U" do lado do queixo até as orelhas, cobrindo maxilar; `densidade` (rala = pontilhado, cheia = chapado) | | boca desenhada por cima |
| `cavanhaque` | pequeno trapézio no queixo + bigode | | |
| `bigode` | forma de "telhado"/lua sob o nariz; variações: fino, grosso ("bigodão de tiozão"), ponta virada | | |
| `barbaPorFazer` | pontilhado a 30% na região da barba | | |
| `sobrancelha` | `grossa`, `fina`, `unida`, `grisalha` | | sobrancelha é um dos maiores marcadores de expressão |

- **Cores de cabelo** (usar Turas + extras): preto `#1B1716`, castanho-escuro `#2F1F1E`, castanho `#4A3022`, castanho-claro `#92571A`, loiro `#E6A50A`, loiro-claro `#F3CB61`, ruivo `#D36716`, acaju/vinho `#721821`, grisalho `#97ABBC`, branco `#E5EDF5`; tintas de moda: platinado `#EDE6D6`, azul `#3F6FD8`, rosa `#E86AA6`, roxo `#7A4BC4`, "luzes"/mechas: segunda cor em 20-30% das tranças/fios.
- Em cabelo preto, a "textura" não pode ser preto mais escuro (some); usar linhas um pouco **mais claras** (`#3A302C`) ou um brilho marrom-avermelhado.

### Gaps
- Não encontrei guia específico sobre o degradê/"disfarçado", moicano ou rolos em 2D; as construções propostas são minhas.
- O tutorial da Tuts+ não cobre nagô e bantu knots; a fonte do nagô (Biowars) é um blog simples.

---

## 4. Roupas e acessórios brasileiros do dia a dia

### Takeaway
A moda da periferia brasileira mistura peças acessíveis e confortáveis (camiseta, bermuda, chinelo, camisa de time) com acessórios de aparência mais luxuosa (correntes, boné, óculos); a camisa de time e a da seleção são marcadores de identidade. Isso deve ser mostrado como estilo e autoestima, não como sinal de pobreza ou perigo.

### Cited Findings
- Moda periférica é uma construção que representa a diversidade de vivências de cada criador em sua "quebrada" e pode ser lida como manifestação política — [Mariana Lima, TCC CELACC/USP (PDF)](https://celacc.eca.usp.br/sites/default/files/tcc/moda_periferica_contra_a_subalternidade_mariana_lima.pdf)
- "Moda periférica" é diferente de "moda na periferia": é ferramenta de identidade, resistência e agência — [IFSC, repositório (PDF)](https://repositorio.ifsc.edu.br/bitstreams/dcb65883-7dae-42bf-8258-3ceae817815a/download)
- Camisas de clubes de futebol atraem jovens que se sentem representados pela moda urbana; o estilo combina peças acessíveis e confortáveis com acessórios de aparência mais luxuosa — [Maria Eduarda, "Sportlife: a moda como identidade", Centro Paula Souza (PDF)](https://ric.cps.sp.gov.br/bitstream/123456789/16662/1/marketing_2023_2_mariaeduarda_sportlifeamodacomoidentidade.pdf)
- A camisa da seleção já era tendência nas favelas antes de virar moda ("Brazilcore") na Copa de 2022 — [CNN Brasil, Brazilcore](https://www.cnnbrasil.com.br/lifestyle/brazilcore-estilo-que-sempre-foi-marca-na-periferia-vira-tendencia-de-moda-na-copa/); [Diário do Nordeste, Brasilcore](https://diariodonordeste.verdesmares.com.br/verso/brasilcore-como-a-estetica-brasileira-se-tornou-chique-1.3772446)
- O "estilo de cria" sobe da favela para o asfalto e também chega à periferia pela TV — [TNH1](https://www.tnh1.com.br/noticia/nid/como-o-estilo-de-cria-vindo-da-favela-conquista-o-mundo-da-moda-e-veste-ate-anitta/)
- Para jovens marginalizados, exibir o estilo é forma de reivindicar autoestima diante da pobreza e da discriminação — [Correio Braziliense, moda underground do DF (2026)](https://www.correiobraziliense.com.br/cidades-df/2026/07/7466256-moda-underground-do-df-ganha-forca-e-molda-identidade-urbana.html)
- Moda funk raiz levada a clipes por Anitta e Ludmilla; estilista destaca a criatividade das comunidades — [Purepeople](https://www.purepeople.com.br/noticia/moda-funk-raiz-anitta-e-ludmilla-levam-estilo-das-comunidades-para-clipes-e-shows-estilista-avalia-criatividade_a372422/1)

### Inferences (propostas para o código)
Separar em **camadas** (como o papel): pernas → calçado → calça/bermuda/saia → tronco (camiseta) → sobretudo (jaqueta/avental/jaleco) → acessórios de corpo → cabeça → acessórios de cabeça. Cada peça: `forma`, `cor`, `cor2`, `estampa`, `texto`.

**Tronco**
- `camiseta` (manga curta, gola redonda/V), `regata` (cava funda, braço exposto), `camisaTime` (camiseta + gola polo/V contrastante, faixa ou listras verticais, número nas costas, escudo genérico circular no peito — **não usar escudos reais**: cores inventadas ou listras genéricas, ex. verde-amarelo `#FFD400`/`#009C3B`, preto-branco, rubro-negro, tricolor), `polo`, `camisaSocial` (gola + botões + bolso), `moletom` (capuz atrás da cabeça, bolso canguru, cordões), `cropped`, `blusaAlca`.
- `vestidoFlorido` (trapézio do ombro ao joelho, estampa floral), `saia` (trapézio), `macacao`.
**Pernas**
- `bermuda` (até o joelho; variante `tactel` com listra lateral e cor viva), `calcaJeans` (`#3B5B8C` + costura clara), `calcaSocial`, `legging`, `shortJeans`.
**Calçados**
- `chinelo` (sola fina + tira em "Y"; pé com dedos aparecendo — a sola em 2 cores, tipo "sola branca, tira azul"; **sem marca**), `tenis` (cano baixo, sola branca grossa; `tenisDeMola` para estilo "cria"), `sapatoSocial`, `sandalia`, `botina` (obra), `pantufa` (idosos em casa), `descalco`.
**Uniformes/papéis**
- `uniformeEscolar` (camiseta branca com gola/barra colorida + brasão genérico de escola pública + calça azul-marinho/moletom), `avental` (retângulo do peito ao joelho com alça no pescoço; manchas opcionais) para feirante/padeiro/dona de bar, `jaleco` (branco, comprido, bolso com caneta, crachá) para médico/cientista/farmacêutico, `entregador` (jaqueta com faixa refletiva + mochila cúbica térmica nas costas + capacete), `ternoPolitico` (paletó com ombreiras retas, gravata triangular, broche/bottom de partido inventado, faixa opcional, sorriso grande, mão acenando), `macacaoObra`, `uniformeMercado` (polo + crachá + boné).
**Acessórios**
- `oculos` (redondo, quadrado, gatinho, escuro "juliet"), `brincos` (argola dourada grande, bolinha), `corrente` (linha dourada `#D4A62A` sobre o peito, pingente), `relogio`, `mochila` (vista de lado: retângulo atrás do tronco + alça na frente), `bolsa`/`pochete`/`sacola de feira` (listrada xadrez de nylon), `cracha` (retângulo pendurado em cordão), `fone` (arco + conchas, ou fio saindo do ouvido), `celular` na mão, `tatuagem` (formas simples no braço/pescoço em `sombra` a 60%), `piercing` (ponto/argola no nariz ou sobrancelha), `curativo` (retângulo bege com "X" de pontinhos, no joelho de criança), `terco`/`guia` (ver item 6), `bengala`, `leque`, `chave` no cordão.
**Estampas** (como `pattern` de canvas/textura recortada)
- `listras` (horizontal/vertical, 2 cores, largura 6-12% do tronco), `xadrez` (duas camadas de faixas com 50% opacidade — camisa de festa junina/flanela), `floral` (círculos de 5 pétalas + folhas sobre fundo, 2-4 cores), `poa` (bolinhas), `chita` (floral grande e saturado, fundo vermelho/azul — remete ao Nordeste), `camuflado`, `estampaTexto` (já existe), `gradiente` (camisa de time "degradê").

### Gaps
- Não encontrei fonte específica sobre chinelo, boné ou bermuda tactel como marcadores (a busca só trouxe textos gerais sobre moda periférica).
- Não pesquisei uniformes reais de escolas públicas/entregadores (evitar copiar marcas: iFood, Rappi etc. têm marca registrada).

---

## 5. Paletas, contraste e estética de papel (papel, feltro, papelão, colagem)

### Takeaway
O look cut-out vem de: cores chapadas de "papel de construção" escaneado, poucas cores por personagem, peças separadas com uma pequena camada de espaço que gera sombra entre elas, e textura de papel aplicada por cima. Paper Mario define o estilo como personagens 2D recortados em mundos 3D de papel; Tearaway mostra que o papel colorido tem pouca textura e não pode ser cortado em pedaços muito pequenos.

### Cited Findings
- South Park: só o piloto usou papel de verdade; depois o papel foi escaneado para um banco de dados que os animadores usam no computador — [South Park Studios FAQ](https://southpark.cc.com/news/712d55/faq-do-you-still-use-construction-paper-to-animate-the-show); [Fan question](https://southpark.cc.com/news/78zs1w/fan-question-do-you-hand-draw-every-scene)
- A textura de papel é aplicada no computador e o visual de "sombra" é obtido separando as partes do personagem com uma pequena camada de espaço, como no recorte real; personagens feitos de formas geométricas simples e manchas de cores predominantemente primárias — [AWN, simulating cut-out techniques (South Park e Blue's Clues)](https://www.awn.com/animationworld/dig-using-computers-simulate-cut-out-animation-techniques-south-park-and-blues-clues); [Wikipedia, Cutout animation](https://wikipedia.com/wiki/Cutout_animation); [CU Boulder, South Park's unsung genius (Eric Stough)](https://www.colorado.edu/today/2013/12/13/south-parks-unsung-genius)
- Paper Mario: nome vem do estilo de personagens 2D recortados em ambientes 3D de papel — [Super Mario Wiki, Paper Mario (series)](https://mariowiki.com/wiki/Paper_Mario_(series))
- Na produção de Paper Mario: The Origami King, sentir a textura pelo visual era prioridade; a equipe preparou materiais físicos como referência — [VGC, entrevista Origami King](https://www.videogameschronicle.com/features/interviews/paper-mario-origami-king/)
- Tearaway: papel colorido de construção tem pouca textura e não pode ser cortado em pedaços muito pequenos (limite que guia o design); o mundo inteiro poderia ser montado em papel real — [Pocket Gamer, making of Tearaway](https://www.pocketgamer.com/articles/057875/r/); [PlayStation Blog](https://blog.eu.playstation.com/2013/09/13/building-your-own-papercraft-world-with-tearaway/)
- Paper Cut Mansion: arte desenhada com lápis real em papel real, incluindo as linhas e bordas de dobra, depois transcrita para o motor — [Game Developer, deep dive Paper Cut Mansion](https://gamedeveloper.com/art/deep-dive-how-paper-cut-mansion-was-made)
- Blender Studio (projeto papercraft): sem geometria complexa nem bake, porque tudo é papel dobrado/recortado — [Blender Studio devlog](https://studio.blender.org/blog/devlog-papercraft-woods/)
- "O Menino e o Mundo" (Alê Abreu): feito sobretudo com técnicas tradicionais (lápis de cor, giz, canetinha, aquarela) e colagem, montado em 2D + computação gráfica; traço infantil que parece giz de cera; o papel em branco é usado como matéria-prima de fundo — [Format, entrevista com Alê Abreu](https://www.format.com/pt/magazine/features/illustration/ale-abreu-filmmaker-interview-boy-and-the-world/); [Redalyc, artigo](https://www.redalyc.org/journal/5892/589281929010/589281929010.pdf); [Wikipedia, Boy and the World](https://wikipedia.com/wiki/Boy_and_the_World)

### Inferences (propostas para o código)
- **Limite de cores por personagem:** pele + cabelo + 3 cores de roupa + 1 acento (acessório). Mais que isso polui e, no papel, "pedaço pequeno demais" não se corta (regra Tearaway): detalhes menores que ~2% da altura do boneco devem virar desenho (caneta) em vez de recorte.
- **Contraste com o fundo:** cenários em tons mais dessaturados/claros (papelão `#C8A876`, parede `#E9DCC3`, céu `#BFD9E8`); personagens com saturação maior. Contorno branco de 2-4 px em volta do boneco (borda de "recortado com tesoura") garante leitura sobre qualquer fundo. Sombra projetada: deslocamento (3-6 px, para baixo-direita), cor `#000` a 18-25% com blur leve.
- **Variações de material** (`material` no gerador):
  - `papel`: textura de fibra (ruído fino, opacidade 6-10%), borda branca irregular (offset aleatório 1-2 px), sombra curta.
  - `cartolina/papelCartao`: cores mais saturadas, borda limpa, sombra mais forte.
  - `feltro`: textura de ruído grosso e "fiapos" na borda (borda com 1-3 px de serrilhado), cores levemente dessaturadas, sem borda branca, costura tracejada (`setLineDash`) contornando peças.
  - `papelao`: cor base `#B98E5A`, ondulação (listras finas de 3-4 px em 8% opacidade), borda mais escura.
  - `colagem`: estampas tiradas de "revista/jornal" (texto ilegível, fotos genéricas), recortes tortos, fita adesiva translúcida nas juntas (retângulo `#F5F0D0` a 60%); remete a "O Menino e o Mundo".
  - `gizDeCera`: preenchimento com hachura irregular deixando o branco do papel aparecer.
- **Juntas do boneco:** usar "rebite"/tachinha (círculo pequeno) nos ombros/cotovelos/joelhos como detalhe visual de boneco articulado — reforça o estilo e esconde a junta.
- **Paleta-mãe da série** sugerida (bairro ensolarado): amarelo `#F2C14E`, laranja `#E9724C`, vermelho `#C5283D`, verde-bandeira `#2E8B57`, azul `#3A6EA5`, azul-marinho `#22333B`, rosa `#F4A6C1`, lilás `#9B7EDE`, branco papel `#F8F4EA`, preto suave `#2A2A2A`. Roupas tiram cores daqui para tudo "conversar".

### Gaps
- Não encontrei detalhes técnicos documentados sobre a borda branca ou o pipeline de textura de Tearaway/Paper Mario (seria preciso art book ou palestra GDC).
- Não achei fonte sobre estilo feltro/papelão em animação comercial (ex.: Yoshi's Woolly World) nesta rodada.

---

## 6. Referências brasileiras e representação respeitosa (evitar caricatura)

### Takeaway
A pesquisa brasileira mostra o padrão histórico de personagens negros em posições periféricas e estereotipadas na animação e na TV; o caminho apontado é o "pretagonismo" (protagonismo negro) e o design afirmativo. Para o gerador: diversidade de pele e cabelo distribuída entre todos os papéis (inclusive protagonistas, profissionais, autoridades), traços sem exagero racializado e roupas/cabelos mostrados como estilo.

### Cited Findings
- O coletivo **Nyama Animação Negra** reúne profissionais negros e defende animação comprometida com identidades negras, diante da escassez de representatividade negra na animação nacional — resultado de busca acadêmica ([UFRJ Pantheon, G. Silva (PDF)](https://pantheon.ufrj.br/bitstream/11422/12603/1/GSilva.pdf))
- Personagens negros historicamente ocupam posições periféricas, em estereótipos de inferioridade e subalternidade — [Revistas USP, Extraprensa](https://revistas.usp.br/extraprensa/pt_BR/article/view/223053/217719); [Tu Darmstadt, "O negro na telenovela brasileira" (PDF)](https://tuprints.ulb.tu-darmstadt.de/27534/1/Onegronatelenovelabrasileira_umensaiosobrerepresentaeslimitadasporpodereesteretipos.pdf)
- Tese PUC-Rio sobre **design afirmativo** em contextos afrodiaspóricos na animação seriada brasileira, com foco em personagens negros — [Editora PUC-Rio, Design afirmativo (ebook)](https://www.editora.puc-rio.br/media/Design%20afirmativo-ebook.pdf)
- "Guilhermina e Candelário" (animação colombiana exibida na TV Brasil, elenco majoritariamente negro) foi estudada como exemplo de representação que tensiona a cultura hegemônica sobre raça no público infantil — [UFRGS Intexto](https://www.seer.ufrgs.br/intexto/article/viewFile/91069/55062)
- Pretagonismo no audiovisual como caminho para romper estereótipos e naturalizar a presença negra — [CELACC/USP, artigo (PDF)](https://celacc.eca.usp.br/sites/default/files/tcc/-artigo_cientifico_2020_-_-convertido.pdf)
- "Irmão do Jorel" (Copa Studio + Cartoon Network, 2014): artigo da Revista Quadros-Chave (UFMG, 2025) analisa como forma, silhueta, proporções, cor e poses evocam memória afetiva; a série mistura referências nostálgicas dos anos 80/90 com humor exagerado — [UFMG, Quadros-Chave (PDF)](https://eba.ufmg.br/tccs/index.php/caad/article/download/14/204/346); [Ei Nerd, entrevista Juliano Enrico](https://www.einerd.com/ei-nerd-entrevista-criador-do-irmao-do-joel-parte-1-o-processo-vem-de-todos-os-lugares/); [Wikipedia, Jorel's Brother](https://Www.wikipedia.org/wiki/Jorel%27s_Brother)
- Juliano Enrico disse que no início a equipe ainda definia o design dos personagens e o que funcionaria a longo prazo — [Canaltech](https://canaltech.com.br/series/em-entrevista-exclusiva-juliano-enrico-fala-sobre-os-dez-anos-de-irmao-do-jorel/)
- Artistas brasileiros explicam como são feitos desenhos no Brasil (Irmão do Jorel, Ninjin) — [Legião dos Heróis](https://www.legiaodosherois.com.br/2021/irmao-jorel-artistas-brasileiros-explicam-desenhos-brasil.html)

### Inferences (regras práticas para o gerador e o roteiro)
1. **Nada de traço racializado exagerado:** lábios, nariz e olhos seguem as mesmas regras de forma para todos os tons de pele (variam por personagem, não por "raça"). Nunca lábio rosa/vermelho gigante em pele escura, nem olhos "puxados" como traço para asiáticos (a comunidade nipo-brasileira é grande em SP/PR).
2. **Cabelo crespo é bonito e variado:** ter vários estilos crespos (black, puff, tranças, nagô, dreads, twists, degradê) e usá-los em protagonistas, profissionais (médica, professor, político) e crianças. Evitar piada com cabelo crespo ("cabelo ruim", pente quebrando).
3. **Papéis sem correlação com tom de pele:** sortear ou escolher pele e cabelo independentemente do papel (político, cientista, entregador, dono da loja, fofoqueira). Checar no elenco fixo que nenhum tom ficou só com papéis de serviço ou vilão.
4. **Roupa de periferia = estilo, não ameaça:** corrente, boné, chinelo e camisa de time são identidade (ver item 4), não sinal de bandido.
5. **Itens religiosos/culturais** (turbante/ojá de candomblé, guias de contas, terço, véu, kipá, roupa branca de sexta-feira): usar com respeito, nunca como piada; turbante também é moda e não é exclusivamente religioso.
6. **Corpos diversos sem piada de corpo:** personagens gordos, idosos, com deficiência (cadeira de rodas, bengala, aparelho auditivo, óculos fundo de garrafa), vitiligo, albinismo — presentes no cotidiano do bairro com a mesma dignidade e competência; o humor vem da personalidade e da situação.
7. **Estereótipos cômicos "de papel"** (fofoqueira com rolos, político sorridente de terno) são arquétipos de comportamento, não de grupo étnico/social: aceitável desde que o alvo da piada seja a atitude (fofocar, prometer e não cumprir), não origem, sotaque regional ou classe.
8. **Sotaques/regiões:** chita, chapéu de couro e roupas nordestinas como orgulho regional, nunca como sinal de atraso.
9. Turma da Mônica (Mauricio de Sousa) e Irmão do Jorel mostram que o público brasileiro aceita bem formas simples e grandes cabeças; personagens como Jeremias (Turma da Mônica) passaram por redesign para tirar traços caricatos (ver Gaps: não confirmei a fonte nesta rodada).

### Gaps
- Não encontrei um "guia prático" brasileiro de representação na animação (cartilha); só estudos acadêmicos. O site do Nyama Animação Negra não foi consultado diretamente.
- Não verifiquei fontes sobre a evolução do design do Jeremias (Turma da Mônica) nem sobre o estilo gráfico específico da Turma da Mônica.
- Não li o artigo da Quadros-Chave sobre Irmão do Jorel por inteiro (só o resumo via busca); detalhes de proporção e paleta da série ficam em aberto.
- Livro "Creating Characters with Personality" (Tom Bancroft) e diretrizes de inclusão de estúdios (ex.: Pixar/Disney inclusion guides) não foram consultados nesta rodada.
