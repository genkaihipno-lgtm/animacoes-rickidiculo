# Proporções do corpo, do rosto e das mãos para bonecos de papel 2D (frente, 3/4 e perfil)

Notas para um programador transformar em constantes de um boneco 2D em canvas.
Convenção: H = altura total (do chão ao topo do crânio); "cabeça" (hd) = altura da cabeça, do topo do crânio ao queixo. y = 0 no topo da cabeça, y = 1 no chão, salvo indicação.

Observação de método: ~15 chamadas de busca e leitura. Várias fontes primárias (o livro de Loomis, a tabela original de Drillis & Contini e o PDF do Winter) não puderam ser lidas na íntegra (páginas 404 ou PDFs ilegíveis). Por isso alguns números aparecem nas Inferências, marcados como "conhecimento de treino, não verificado nesta sessão".

---

## 1. Cânones da figura (adulto, heroico, criança, idoso, cartoon)

### Takeaway
Adulto real ≈ 7,5 cabeças, ideal artístico 8, heroico 8,5 a 9. A criança vai de ~4 cabeças (bebê ou criança pequena) até ~7 (12 a 14 anos). As fontes discordam em ±0,5 cabeça, porque medem a cabeça de jeitos diferentes (com ou sem cabelo) e porque umas são anatômicas e outras estilizadas.

### Cited Findings
- Adulto médio ≈ 7,5 cabeças; arte grega e renascentista usa 8 (Lisipo); Policleto usava 7; figuras heroicas (deuses, super-heróis) 8,5 — [Wikipedia: Body proportions](https://en.wikipedia.org/wiki/Body_proportions)
- Loomis: corpo idealizado = 8 cabeças (tronco 3 + pernas 4); corpo realista ≈ 7,5, e a diferença está quase toda no comprimento da perna; heroico = 9 cabeças — [Wikipedia: Artistic canons of body proportions](https://en.wikipedia.org/wiki/Aesthetic_canon)
- Proko: figuras idealizadas costumam ter "8 ou mais" cabeças; 7,5 é a média — [Proko: Idealistic Figures (notas)](https://www.proko.com/course-lesson/human-proportions-idealistic-figures/notes)
- Um comentário no Proko lembra que a mulher também deve ser desenhada com 8 cabeças (não 7): ela é mais baixa, mas o crânio também é menor. É opinião de leitor, não do curso — [Proko](https://www.proko.com/course-lesson/human-proportions-idealistic-figures/notes)
- Vitruvius/Leonardo, em fração de H: envergadura dos braços = 1 H; da linha do cabelo ao queixo = 1/10; do queixo ao topo da cabeça = 1/8 (ou seja, 8 cabeças); do topo do peito ao topo da cabeça = 1/6; largura máxima dos ombros = 1/4; dos mamilos ao topo da cabeça = 1/4; do cotovelo à ponta dos dedos = 1/4; do cotovelo à axila = 1/8; mão = 1/10; raiz dos genitais = 1/2; pé = 1/7; do pé ao joelho = 1/4; do joelho à raiz dos genitais = 1/4 — [Wikipedia: Aesthetic canon](https://en.wikipedia.org/wiki/Aesthetic_canon)
- No Homem Vitruviano, o umbigo divide a figura em ≈0,604 (e não em 0,618, a "proporção áurea" que muita gente cita) — [Wikipedia: Body proportions](https://en.wikipedia.org/wiki/Body_proportions)
- Idade × cabeças (Envato Tuts+): recém-nascido 2,5 (só o corpo, sem as pernas); bebê de ~3 meses ~3; bebê de ~10 meses, em pé, 4 a 5; 4 anos = 5; início da infância 5,5; 7 a 9 anos = 6; adolescente de 12 a 17 anos = 6,5 a 7 (meninos mais altos); jovem adulto 7,5 (o artigo sugere desenhar com 8) — [Tuts+: Drawing different ages](https://design.tutsplus.com/tutorials/human-anatomy-fundamentals-drawing-different-ages--cms-21905)
- Outras fontes reunidas na busca: criança pequena (toddler) ~4 cabeças; bebê com a cabeça ≈ 1/4 da altura; 2 a 5 anos = 5 a 6 cabeças; 4 a 6 anos = 5; 6 a 9 anos = 6 a 6,5; 10 a 14 anos = 7; um manual dá ~7 cabeças aos 12 anos; o desenho de moda usa 11 cabeças para o adulto e ~5 para a criança — [O'Reilly: Child Body Proportions](https://www.oreilly.com/library/view/drawing-people-with/9781560101567/xhtml/ch16.html); [TPub: measuring the child figure](https://draftingmanuals.tpub.com/14262/css/Measuring-The-Child-Figure-With-The-Head-149.htm); [Dummies: fashion proportions](https://www.dummies.com/article/academics-the-arts/art-architecture/drawing/fashion-drawing/proportions-in-fashion-drawing-171535)
- Idoso: a perda de massa óssea (sobretudo depois da menopausa) encurta o corpo; o corpo curvado faz o pescoço parecer mais curto e os braços penderem mais baixo; o peitoral masculino cai — [Tuts+: different ages](https://design.tutsplus.com/tutorials/human-anatomy-fundamentals-drawing-different-ages--cms-21905)
- O ângulo de cifose (corcunda torácica) aumenta depois dos 40 anos; a média é de 35° a 38° em pessoas com 65 anos ou mais; cada fratura vertebral por compressão soma ~3,8°; as mulheres do décimo com a cifose mais forte perderam 2,4 cm a mais de altura; um estudo de coorte mediu 3,8 cm de perda em 34 anos (≈1,1 cm por década, cálculo meu); também se cita uma perda média relatada de 4 cm — [PMC6993454 e resultados relacionados](https://pmc.ncbi.nlm.nih.gov/articles/PMC6993454); [Frontiers Endocrinol. 2020](https://www.frontiersin.org/articles/10.3389/fendo.2020.00005/full); [PubMed 8148573](https://pubmed.ncbi.nlm.nih.gov/8148573/)
- Um estudo com crianças mostrou que as razões de Drillis & Contini, tiradas de adultos, erram para mais ou para menos de forma sistemática: as proporções da criança são diferentes. Não use constantes de adulto escaladas para crianças — [Resumo CNB2025 (Drillis & Contini)](https://cnb2025.tecnico.ulisboa.pt/prog_cnb2025_web/abstracts_cnb225/ID_387_794_Resumo%20CNB2025%20-%20Drillis%20%20Contini_Final.pdf); [sponet: upper body segment lengths in children](https://sponet.de/sponet/Record/3040184)

### Inferences
- Tabela sugerida de `HEADS_TALL` por idade (média das fontes acima): 1 ano = 4; 3 anos = 4,5 a 5; 5 anos = 5,5; 8 anos = 6; 12 anos = 6,75 a 7; 15 anos = 7 a 7,5; adulto realista = 7,5; adulto idealizado = 8; heroico = 8,5 a 9; idoso = 7 a 7,25 (a mesma cabeça, com o corpo 2 a 5 cm mais curto e curvado).
- Idoso no código: inclinar o tronco superior 10° a 20° para a frente (cifose de 35° a 40° no total), deslocar a cabeça para a frente dos ombros, flexionar o joelho 5° a 10°, abaixar o ponto dos ombros em ~0,02 H e deixar as mãos penderem mais à frente da coxa.
- Cartoon de 3 a 6 cabeças: na prática a cabeça cresce e as pernas encurtam; o tronco encolhe menos. Regras que costumam se manter ao estilizar: (a) os pulsos ficam perto do gancho ou da virilha; (b) o cotovelo fica perto da cintura; (c) o gancho fica perto da metade da altura do corpo sem contar a cabeça grande; (d) o olho fica na metade da cabeça ou abaixo (mais baixo quanto mais infantil). Isso é uma síntese, não uma regra tirada de uma fonte (Bancroft e Preston Blair não foram lidos nesta sessão).

### Gaps
- Não consegui ler diretamente Loomis ("Figure Drawing for All It's Worth"), Bridgman, Hogarth, Preston Blair nem Bancroft; os números de Loomis vêm de fontes secundárias (Wikipedia, Proko).
- Não encontrei uma fonte em cabeças por idade exata (1, 3, 5, 8 e 12 anos) com o mesmo critério de medida; a tabela acima é uma interpolação.
- Não li os dados de crescimento do CDC (as curvas de estatura não dão o tamanho da cabeça em relação ao corpo).

---

## 2. Posição dos marcos do corpo e comprimento dos segmentos

### Takeaway
Ideal de 8 cabeças: queixo em 1 hd, mamilos em 2, umbigo em 3, gancho em 4 (metade), joelho perto de 6, sola em 8. Ombro = 2⅓ hd de largura (Loomis, homem), quadril = 1,5 hd. A mão é do tamanho do rosto, ~1/10 da altura.

### Cited Findings
- Loomis (via Proko): os mamilos ficam uma cabeça abaixo do queixo, o umbigo outra cabeça abaixo e o gancho uma terceira cabeça abaixo (no esquema de Richer). Ombros ≈ 2⅓ cabeças de largura; quadril ≈ 1,5 cabeça — [Proko notes](https://www.proko.com/course-lesson/human-proportions-idealistic-figures/notes)
- A metade da altura fica nos trocânteres maiores, logo acima do arco púbico; pernas (do chão ao gancho) ≈ 3,5 a 4 cabeças; braço inteiro ≈ 3 cabeças; mão ≈ comprimento do rosto — [Wikipedia: Body proportions](https://en.wikipedia.org/wiki/Body_proportions)
- Vitruvius: ombros = H/4 (= 2 cabeças em 8 hd); do cotovelo à ponta do dedo = H/4; do cotovelo à axila = H/8; mão = H/10; pé = H/7; do joelho ao chão = H/4; do gancho ao joelho = H/4 — [Wikipedia: Aesthetic canon](https://en.wikipedia.org/wiki/Aesthetic_canon)
- Largura do quadril ÷ largura dos ombros (larguras laterais): mulheres 1:1,03, homens 1:1,18 — [Wikipedia: Body proportions](https://en.wikipedia.org/wiki/Body_proportions)
- Cintura ÷ altura (circunferência): adultos saudáveis dos EUA, homens 0,46 a 0,53 e mulheres 0,45 a 0,49; nadadores universitários ~0,42; acima de 0,63 indica obesidade mórbida. Cintura ÷ quadril em mulheres: 0,67 a 0,80 (Vênus de Milo 0,76) — [Wikipedia: Body proportions](https://en.wikipedia.org/wiki/Body_proportions)
- Drillis & Contini (1966) é o conjunto de constantes "segmento ÷ estatura" mais usado; a população de origem nunca foi validada e as medidas não foram bem definidas; o método da Penn State (boundary ratios) dá constantes para os percentis 5, 50 e 95; usando o melhor método para cada segmento, o erro médio fica em ~2,5% — [Penn State OpenLab](https://www.openlab.psu.edu/?p=641); [SAE 2020-01-0523](https://saemobilus.sae.org/papers/accuracy-anthropometric-scaling-using-stature-estimate-body-segment-lengths-2020-01-0523); [Penn State pure](https://pure.psu.edu/en/publications/predicting-5th-and-95th-percentile-anthropometric-segment-lengths/)

### Inferences
- **Constantes de Drillis & Contini / Winter (conhecimento de treino, NÃO verificadas nesta sessão; a busca não achou a tabela)**, em fração de H, com y medido a partir do chão: olho 0,936; queixo 0,870; ombro (acrômio) 0,818; peito/mamilo 0,720; cotovelo 0,630; pulso 0,485; trocânter/quadril 0,530; ponta dos dedos 0,377; joelho 0,285; tornozelo 0,039. Comprimentos: braço 0,186; antebraço 0,146; mão 0,108; coxa 0,245; canela 0,246; largura dos ombros 0,259; largura do quadril 0,191; pé 0,152 (largura 0,055). Conferem bem com Vitruvius (mão 1/10, antebraço + mão ≈ 1/4) e servem como valores padrão realistas.
- Mapa para um boneco de 8 hd (y a partir do topo, em hd): queixo 1,0; ombro 1,33 a 1,5; mamilo 2,0; cotovelo ≈ umbigo/cintura 2,8 a 3,0; gancho 4,0; pulso ≈ trocânter 3,9 a 4,1; ponta dos dedos (meio da coxa) 4,8 a 5,0; joelho 5,7 a 6,0; tornozelo 7,7; sola 8,0. Para 7,5 hd: tirar ~0,5 hd das pernas (o tronco não muda, segundo Loomis).
- Larguras padrão (em hd): homem com ombros de 2,0 (Vitruvius) a 2,33 (Loomis) e quadril de 1,5; mulher com ombros de ~1,9 a 2,0 e quadril de ~1,8 a 1,9 (pela razão 1:1,03). Musculoso: ombros de 2,5 a 2,75. Magro: cintura de ~0,42 H na circunferência, ou seja, uma largura frontal ≈ 0,42H/π·1,3. Pesado: cintura ÷ altura de 0,6 a 0,7 e quadril e cintura mais largos que os ombros. Grávida: barriga projetada no perfil, com o centro de massa jogado para trás (hiperlordose). Esses números de tipo de corpo são extrapolações minhas.
- Braço: braço:antebraço:mão ≈ 1,0 : 0,79 : 0,58 (das constantes de Winter). Perna: coxa ≈ canela (0,245 vs 0,246).

### Gaps
- Não achei a tabela de Drillis & Contini nem dados da NASA-STD-3000 acessíveis (as páginas da Penn State davam 404). Os valores acima precisam ser conferidos.
- Não achei números de fonte para o tipo de corpo (magro, musculoso, pesado, grávida) em larguras de cabeça.

---

## 3. Vistas 3/4 e de perfil (escorço, linha central, coluna)

### Takeaway
Na vista 3/4, a linha central se curva e se desloca para o lado da virada, e o lado de trás encolhe; no perfil, as laterais da cabeça são planas. As fontes encontradas são qualitativas: os números abaixo são inferências geométricas.

### Cited Findings
- No 3/4, desloque a linha central da frente na direção da virada; o lado de trás do rosto vai para o fundo, com feições menos marcadas, e o olho do lado de trás quase some — [Dummies: choose the right view](https://www.dummies.com/article/academics-the-arts/art-architecture/drawing/fashion-drawing/choose-the-right-view-for-your-fashion-figure-faces-171489)
- Método de Loomis: círculo mais um eixo vertical e a linha da sobrancelha perpendicular ao eixo; as laterais da cabeça são planas (fatiar a esfera) — [RapidFireArt: 3/4 Loomis](https://rapidfireart.com/2024/05/)
- No perfil, o olho fica um pouco acima da linha horizontal central e o nariz um pouco abaixo — (resultado de busca agregado) [Tuts+: basics of the face](https://design.tutsplus.com/tutorials/human-anatomy-fundamentals-basics-of-the-face--cms-20417)
- Cifose torácica normal no idoso: 35° a 38° — [PMC6993454](https://pmc.ncbi.nlm.nih.gov/articles/PMC6993454)

### Inferences (geometria, não tiradas de uma fonte)
- Escorço de uma largura W para o yaw θ (0° = frente, 90° = perfil): largura aparente = W·|cos θ| + D·|sin θ|, em que D é a profundidade. Ombros: W = 2,0 a 2,33 hd e D ≈ 1,0 hd, então no 3/4 (45°) ≈ 2,1 hd e no perfil ≈ 1,0 hd. Quadril: W = 1,5 hd e D ≈ 1,0 hd, então no perfil ≈ 1,0 hd.
- Linha central do rosto/tronco: x_central = x_eixo + R·sin θ (R = meia largura da cabeça). No 3/4, a feição do lado de trás encolhe por cos(θ + α), em que α é o ângulo da feição na esfera (~30° para os olhos). Com θ = 45°: olho da frente ≈ 0,97 da largura, olho de trás ≈ 0,26 a 0,5.
- Ombro e braço do lado de trás: ficam atrás do tronco, deslocados ~0,15 a 0,3 hd para dentro e, num boneco de papel, desenhados antes (z-order atrás) com cor 5% a 10% mais escura. Perna de trás: deslocada ~0,1 a 0,2 hd.
- Perfil: pescoço inclinado ~15° a 20° para a frente da vertical; a cabeça fica à frente da linha dos ombros (a orelha mais ou menos sobre o ombro na postura boa, e à frente dele no idoso). Coluna em S: lordose cervical, cifose torácica (20° a 40° no adulto), lordose lombar e pelve inclinada para a frente. Peito convexo na frente, costas convexas no alto e lombar côncava.

### Gaps
- Não encontrei uma fonte numérica para escorço, ângulo do pescoço ou curvas da coluna em desenho; Bridgman e Hogarth não foram lidos.

---

## 4. Rosto

### Takeaway
Olho na metade da cabeça; a cabeça tem 5 olhos de largura, com um olho entre os dois; terços iguais (cabelo → sobrancelha → base do nariz → queixo); orelha da sobrancelha até a base do nariz; os cantos da boca alinham com o centro dos olhos. As fontes discordam sobre a posição da boca.

### Cited Findings
- Olhos na metade da altura da cabeça; base do nariz na metade entre os olhos e o queixo; boca na metade entre o nariz e o queixo; cantos da boca alinhados com o centro dos olhos; topo da orelha na altura da sobrancelha e base da orelha na base do nariz — [Univ. Evansville Drawing Lab](https://drawinglab.evansville.edu/face.html)
- Terços do rosto (cabelo-sobrancelha, sobrancelha-base do nariz, base do nariz-queixo); a cabeça tem ~5 olhos de largura; entre os olhos cabe ~1 olho; principiantes põem os olhos alto demais — [Tuts+: basics of the face](https://design.tutsplus.com/tutorials/human-anatomy-fundamentals-basics-of-the-face--cms-20417); [My Modern Met](https://mymodernmet.com/how-to-draw-a-face)
- Discordância: algumas fontes põem a boca a 1/3 da distância entre o nariz e o queixo (e não na metade); a Adobe põe a orelha entre o topo do olho e a base do nariz — [Adobe: how to draw a face](https://www.adobe.com/au/creativecloud/illustration/discover/how-to-draw-a-face.html); resultados de busca agregados
- Vitruvius: rosto (do cabelo ao queixo) = H/10; cabeça = H/8 — [Wikipedia: Aesthetic canon](https://en.wikipedia.org/wiki/Aesthetic_canon)
- Criança: olhos mais separados, e o rosto ocupa uma parte menor da cabeça do que no adulto — [Tuts+: different ages](https://design.tutsplus.com/tutorials/human-anatomy-fundamentals-drawing-different-ages--cms-21905)

### Inferences
- Constantes do adulto (y de 0 no topo do crânio a 1 no queixo): cabelo 0,25 a 0,28; sobrancelha 0,42 a 0,45; olho 0,50; base do nariz 0,70 a 0,72; boca 0,79 a 0,81 (na metade) ou 0,77 (a 1/3); queixo 1,0; orelha de 0,44 a 0,72. Largura da cabeça na frente ≈ 0,7 a 0,75 da altura; no perfil, a profundidade ≈ altura (crânio mais mandíbula). Olho com 0,2 da largura da cabeça; distância entre os olhos = 1 olho.
- Criança: olho em 0,55 a 0,65 da altura da cabeça (bebê ~0,6 a 0,65); o crânio enorme comparado ao rosto; olhos maiores (0,22 a 0,25 da largura); nariz e boca pequenos e próximos. Cartoon: abaixar o olho e aumentá-lo deixa o personagem mais jovem e "fofo".
- Perfil: a orelha fica um pouco atrás do centro da cabeça (~0,55 da profundidade a partir da frente); o olho fica recuado ~1 largura de olho atrás da ponta do nariz.

### Gaps
- Não li Bancroft nem Preston Blair; não há números de fonte para o olho de criança nem para variações de cartoon.

---

## 5. Mãos

### Takeaway
Palma ≈ dedo médio (os dedos são ~metade da mão); ordem de tamanho: médio > indicador ≈ anelar > mínimo; a mão ≈ o rosto (~H/10). O polegar nasce baixo, perto do pulso, e abre até ~90° em relação ao mínimo.

### Cited Findings
- Palma ≈ comprimento do dedo médio; o dedo médio ≈ metade da mão; ordem médio > indicador > anelar (às vezes anelar ≥ indicador) > mínimo; a mão ≈ 3/4 da cabeça (Dummies, moda estilizada); a ponta do polegar chega mais ou menos à metade da última falange do indicador; a base do polegar fica na metade da palma; o mínimo e o polegar têm comprimentos parecidos — [O'Reilly: Hands & Feet](https://www.oreilly.com/library/view/drawing-people-with/9781560101567/xhtml/ch18.html); [anatomy4sculptors](https://anatomy4sculptors.com/?p=38936); [Clip Studio tips](https://tips.clip-studio.com/en-us/articles/6936); [Dummies: hands on fashion figures](https://dummies.com/article/academics-the-arts/art-architecture/drawing/fashion-drawing/how-to-draw-hands-on-fashion-figures-171512)
- Mão ≈ comprimento do rosto — [Wikipedia: Body proportions](https://en.wikipedia.org/wiki/Body_proportions); mão = H/10 — [Wikipedia: Aesthetic canon](https://en.wikipedia.org/wiki/Aesthetic_canon)
- Tuts+: 8 carpos, 5 metacarpos e 14 falanges; as articulações ficam em arcos concêntricos (não numa reta); o nó verdadeiro fica mais baixo que a base visível da pele; aberturas máximas (unidade = indicador): polegar-indicador 1,5, indicador-anelar 1, anelar-mínimo 1; ângulo máximo polegar-mínimo de 90°; em repouso o polegar fica separado da mão. Poses: em repouso (indicador mais reto, mínimo mais dobrado), segurando um copo, segurando uma caneta, mão aberta e soco (dedos paralelos) — [Tuts+: how to draw hands](https://design.tutsplus.com/tutorials/human-anatomy-fundamentals-how-to-draw-hands--cms-21440)
- Os autores avisam que as proporções variam de pessoa para pessoa — [Tuts+](https://design.tutsplus.com/tutorials/human-anatomy-fundamentals-how-to-draw-hands--cms-21440)

### Inferences
- Constantes (comprimento da mão = 1): palma 0,5 a 0,55; dedo médio 0,45 a 0,5; indicador ≈ 0,92 do médio; anelar ≈ 0,95; mínimo ≈ 0,75; polegar livre ≈ 0,75 do médio, com a base em ~0,15 a 0,25 da mão a partir do pulso. Largura da palma ≈ 0,45 do comprimento da mão. Falanges de cada dedo de ~1,0 : 0,7 : 0,5 (proximal:média:distal, aproximação de Fibonacci comum na literatura; não verificada aqui).
- O polegar fica girado ~45° a 90° em relação ao plano da palma: na vista da palma ele aparece de lado, e na vista do dorso aparece a unha de 3/4.
- Conjunto mínimo de sprites de mão para um boneco de papel: aberta/relaxada, apontando, punho, segurando (C/copo), pinça (caneta), acenando, polegar para cima, palma para a frente ("pare"), cada uma em vista de palma, de dorso e de perfil.
- Cartoon: 4 dedos (mínimo eliminado), dedos mais grossos e curtos (~0,4 da mão) e a mão um pouco maior (≈ o rosto ou mais), para ficar legível.

### Gaps
- Não achei razões verificadas das falanges nem graus de rotação do polegar numa fonte confiável.
