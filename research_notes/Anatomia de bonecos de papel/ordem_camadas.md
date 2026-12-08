# Ordem de desenho dinâmica (z-order) em bonecos de papel recortado 2D

Escopo: regras e algoritmos práticos para decidir, quadro a quadro, se braço ou perna fica na frente ou atrás do tronco num boneco desenhado por código (canvas, three.js com planos 2D), conforme o giro do corpo e a pose.

## 1. Como as ferramentas profissionais resolvem a troca de camada

### Takeaway
Todas as ferramentas grandes tratam a ordem de desenho como um valor **discreto e chaveado** (keys "hold" ou "step"), separado da hierarquia de ossos. Elas não interpolam e não decidem por geometria. A troca é feita pelo animador num quadro escolhido, ligada a um controle (smart bone, parâmetro, slider) ou feita com cópias duplicadas da peça (uma na frente e outra atrás). Ordenar automaticamente por profundidade existe (Moho "Sort by depth"), mas a comunidade considera o recurso pouco confiável para membros.

### Cited Findings
- **Spine:** a ordem de desenho é uma lista de *slots*. O que está mais alto na lista é desenhado por cima. Vários slots no mesmo osso permitem que peças do mesmo osso fiquem acima e abaixo de uma peça de outro osso (exemplo oficial: `belly` abaixo de `pants` e `shirt` acima, com belly e shirt no osso do tronco). — [Spine User Guide: Slots](https://en.esotericsoftware.com/spine-slots.md)
- **Spine:** a ordem pode ser chaveada na timeline, com o botão de key ao lado do nó "Draw Order" no modo animação. — [Esoteric Software: Keyable draw order](https://esotericsoftware.com/blog/keyable-draw-order); [Spine keys](https://esotericsoftware.com/spine-keys)
- **Spine:** uma key de ordem de desenho funciona como uma "foto absoluta" da ordem do esqueleto inteiro, não só dos slots que mudaram. Isso dá conflito quando várias trilhas de animação chaveiam a ordem. — [Fórum Esoteric: draw order with multiple tracks](https://fr.esotericsoftware.com/forum/d/12439-draw-order-when-using-multiple-tracks-unsupported); [Fórum: keyframe for draw order](https://fr.esotericsoftware.com/forum/d/27819--keyframe-for-draw-order)
- **Rive:** as "Draw Order Rules" definem que um grupo ou shape desenha *acima* ou *abaixo* de um alvo. O alvo precisa ser um shape, não um grupo. A regra "Normal" volta à ordem da hierarquia. As keys são do tipo **Hold**, "porque a ordem de desenho não pode ser interpolada". Regras contraditórias geram aviso de "Cyclic dependency". — [Rive Docs: Animating Draw Order](https://rive.app/docs/editor/animate-mode/animating-draw-order.md)
- **Toon Boom Harmony:** mover a camada da mão para cima da camada do braço na Timeline quebra a hierarquia. O recomendado é empurrar a camada no eixo Z ("Z nudge": Alt+Seta para baixo traz para frente, Alt+Seta para cima manda para trás). Definir valores Z cria keyframe, então a profundidade pode ser animada sem mudar a posição da peça nem a hierarquia. — [Harmony: How to Rig a Cut-out Character](https://docs.toonboom.com/help/harmony-22/advanced/getting-started/character-building.html); [Harmony 12.2: Ordering the Layers](https://docs.toonboom.com/help/harmony-12-2/advanced/rigging/order-layers.html)
- **Harmony:** um usuário que queria o braço de cima atrás do tronco e o antebraço na frente descobriu que trazer o antebraço para frente em Z quebrava o *autopatch* (o remendo da articulação), porque as duas peças deixavam de estar no mesmo plano Z. Uma resposta sugere duplicar o antebraço e usar uma camada de overlay para esconder a emenda. Outra resposta, sobre a ordem entre os braços esquerdo e direito, diz que um keyframe de transformação no plano Z resolveu. — [Fórum Toon Boom: upper arm behind body, forearm in front](https://forums.toonboom.com/t/layering-upper-arm-behind-body-so-forearm-is-in-front-of-body/14171) (só o resumo da busca; a página completa deu 403)
- **Harmony (viradas):** para virar o personagem, a Toon Boom usa um rig de várias poses ("multiple transformation chains") e sugere dar aos desenhos nomes de pose, como `front`, `side` e `quarter`. — [Harmony: Creating a Full Character Turnaround Deformation Rig](https://docs.toonboom.com/help/harmony/Content/HAR/Stage/018_Deformation/059b_H1_Creating_a_Full_Character_Turnaround_Deformation_Rig.html); [Harmony 12.2: Deformation poses](https://docs.toonboom.com/help/harmony-12-2/premium/deformation/turnaround-deformation.html)
- **Moho:** "Sort by depth" desenha primeiro a camada cuja *origem* está mais longe da câmera. Usuários relatam que o recurso falha quando há rotação 3D, e a maioria usa "animated layer order" (marcado no grupo ou na pasta de ossos) para trocar membros de frente para trás. Um moderador explica que usar "sort by depth" num layout que não se quer ordenado pela distância da câmera é uso errado. — [Lost Marble forum: Depth sorting needs improvement](https://www.lostmarble.com/forum/viewtopic.php?p=185976) (só o resumo da busca; a página completa não carregou); [Moho manual: Layers Window](https://www.lostmarble.com/moho/manual/layerwnd.html)
- **Moho:** animadores ligam a ordem das camadas a ações de Smart Bone, para a ordem mudar conforme o "dial" gira (por exemplo, braços envolvendo o tronco, ou trocar qual antebraço fica na frente). Depois que um Smart Bone controla a ordem de um grupo, só ele controla. A troca de ordem é discreta, como escolher um desenho numa switch layer. Outro relato: a ordem chaveada para o giro do quadril sobrescrevia a ordem chaveada para o giro do tronco. As sugestões foram separar subgrupos ou deslocar um pouco as peças em Z com depth sort. — [Lost Marble forum p=211921](https://www.lostmarble.com/forum/viewtopic.php?p=211921); [Lost Marble: Animated Layer Ordering](https://www.lostmarble.com/forum/viewtopic.php?p=18643); [Lost Marble: Group layer Depth Sort by Y](https://www.lostmarble.com/forum/viewtopic.php?p=190815)
- **Live2D Cubism:** a ordem de desenho vai de 0 a 1000, e o valor maior fica na frente. Com valores iguais, ganha quem está mais alto na paleta Parts. A ordem pode ser atribuída a um parâmetro e mudar com ele, como um keyform. O manual recomenda os "Draw Order Groups" para controlar a ordem de vários objetos por parâmetro (o grupo dá a mesma ordem aos filhos, temporariamente). — [Live2D: About Draw Order](https://docs.live2d.com/en/cubism-editor-manual/draworder/); [Live2D: Draw order group](https://docs.live2d.com/en/cubism-editor-manual/drawing-order-group/)
- **Adobe Character Animator:** não há troca de ordem por pose. A solução da comunidade é ter **dois conjuntos de braços**, um acima e outro abaixo do corpo, e alternar entre eles com triggers ou Cycle Layers, deixando o conjunto que não está em uso vazio. Separar o braço em camadas independentes, sem um pai comum, faz o programa não tratar mais como um braço só. — [Adobe Community: upper arm behind torso, lower in front](https://community.adobe.com/questions-571/is-it-possible-to-have-the-upper-arm-behind-the-torso-and-lower-in-front-of-the-torso-252630); [Adobe Community: move puppet arms front/behind](https://community.adobe.com/questions-576/ability-to-move-a-puppets-arms-to-the-front-behind-the-body-when-required-314674); [Adobe Help: Behaviors reference](https://helpx.adobe.com/au/adobe-character-animator/using/behaviors-reference.chromeless.html)
- **After Effects/Duik:** sugestão de fórum: um slider de "arm depth" (Slider Control) troca qual braço fica atrás do corpo quando ele gira. — [Creative COW](https://creativecow.net/?p=195063) (só o resumo da busca)
- **Godot (cutout):** no 2D, o filho é desenhado na frente do pai. Mudar o braço de lugar na árvore quebra a hierarquia. As soluções são `RemoteTransform2D` (a peça fica em outro lugar da árvore, mas segue o osso) ou a propriedade **"Behind Parent"**, que pode ser chaveada e serve, por exemplo, para tirar um objeto de trás das costas. O índice Z também pode ser mudado. O guia recomenda planejar desde o início quais peças vão precisar trocar de profundidade. — [Godot Docs: Cutout animation](https://docs.godotengine.org/en/stable/tutorials/animation/cutout_animation.html)
- **Godot:** mudar o z-index dos membros vaza para a cena, e partes do boneco passam a aparecer na frente ou atrás de objetos do mapa. A ordem do boneco precisa ser **local**, dentro de um grupo do personagem. — [Godot forum: Global ordering complications with rigged 2D character](https://forum.godotengine.org/t/global-ordering-complications-with-rigged-2d-character/74397)
- **Vista 3/4:** "o rig da vista 3/4 é parecido com o frontal; a diferença é arrumar as camadas para braços e pernas ficarem na frente e atrás do corpo de forma lógica." — [Adobe Community: side view animation](https://community.adobe.com/questions-571/side-view-animation-and-jaw-based-lip-sync-253599)

### Inferences
- Há consenso entre as ferramentas: (1) a ordem é discreta e não se interpola; (2) a ordem do boneco é local ao boneco; (3) a hierarquia de transformação (quem segue quem) é **separada** da ordem de desenho (Spine slots, Godot RemoteTransform2D, Harmony Z nudge, Rive rules). No canvas, a lista de desenho deve ser uma lista à parte, e o esqueleto só calcula as matrizes.
- "Uma peça com dois slots" (Spine), "dois conjuntos de braços" (Character Animator) e "antebraço duplicado + overlay" (Harmony) são o mesmo truque: **cópias da peça em dois níveis de profundidade, com só uma visível** (ou as duas recortadas por máscara).
- A ordem ligada a um controle (Smart Bone no Moho, parâmetro no Live2D, slider no AE) é o equivalente manual de "calcular z a partir do ângulo de giro". O algoritmo da seção 3 automatiza isso.

### Gaps
- Não consegui confirmar se o Spine guarda a key de ordem como "offsets" por slot ou como a lista inteira (o fórum diz que funciona como foto absoluta). Também não confirmei o comportamento de "Bone flip" no Moho para a ordem.
- As páginas do Harmony sobre "Kinematic Output" e a página completa de Z-depth (404 nesta versão da URL) não foram lidas.

## 2. Como as produções fizeram (viradas e qual membro vai onde)

### Takeaway
Em produção, o caminho é usar **desenhos separados por vista** (frente, 3/4, perfil, costas) e trocar de desenho (substituição) no meio do giro. Cada vista tem uma ordem de camadas fixa e correta. Não encontrei fontes primárias confiáveis sobre South Park, Paper Mario, Tearaway, Hilda ou Gumball com detalhes de ordem de camadas.

### Cited Findings
- A Toon Boom recomenda rigs de virada com uma cadeia por pose e desenhos nomeados por vista (`front`, `side`, `quarter`). — [Harmony: Turnaround Deformation Rig](https://docs.toonboom.com/help/harmony/Content/HAR/Stage/018_Deformation/059b_H1_Creating_a_Full_Character_Turnaround_Deformation_Rig.html)
- Um artista profissional (Toon Boom, rig do personagem Smilez) começa pela vista 3/4 e desenha as outras por cima, girando a partir dela. — [Toon Boom: Nic Parris and Jordan Beatty on rigging Smilez](https://www.toonboom.com/?p=14311)
- O Harmony recomenda deixar cabeça, mãos, pés e feições em camadas separadas do corpo, porque são as peças que mais trocam de desenho. — [Harmony: How to Rig a Cut-out Character](https://docs.toonboom.com/help/harmony-24/premium/getting-started/character-building.html)
- O guia do Godot recomenda animação quadro a quadro (AnimatedSprite2D) só para as partes complexas: mãos, pés e rosto. — [Godot Docs: Cutout animation](https://docs.godotengine.org/en/stable/tutorials/animation/cutout_animation.html)

### Inferences
Tabela prática de ordem por vista (de trás para frente). É síntese minha da lógica 3D e das fontes acima, não uma regra publicada.

| Vista (giro θ) | Ordem padrão, de trás para frente |
|---|---|
| Frente (θ≈0°) | cabelo de trás → pernas → braços (os dois ao lado do tronco, por baixo dos ombros da camisa) → tronco → cabeça → cabelo da frente |
| 3/4 virado para a direita da tela (θ≈+45°) | braço longe → perna longe → tronco → perna perto → cabeça → braço perto (o ombro perto cobre a lateral do tronco) |
| Perfil (θ≈90°) | braço longe (quase todo escondido) → perna longe → tronco → perna perto → cabeça → braço perto |
| Costas (θ≈180°) | cabeça/rosto escondido → braços → tronco → cabelo; a ordem esquerda/direita se inverte em relação à frente |

- "Longe" e "perto" trocam quando o sinal de sin(θ) troca. Por isso a troca deve acontecer **na frente pura (0°) ou nas costas pura (180°)**, onde os dois braços estão ao lado do tronco e quase não se sobrepõem a ele. Isso esconde o "pulo".
- Paper Mario (papel que gira e vira) e o estilo papel recortado do projeto: no "flip" (espelhar em X), a ordem esquerda/direita inverte junto. Ao espelhar o boneco, troque também os papéis de "perto" e "longe".

### Gaps
- Não encontrei fontes primárias (entrevistas ou GDC) sobre a ordem de camadas em South Park, Paper Mario, Tearaway, Hilda, Gumball, Rayman Legends/UbiArt, Darkest Dungeon ou Hollow Knight. Não cito nada sobre essas produções.

## 3. Algoritmo para o canvas: z por peça, ordenação, histerese, peças divididas e máscaras

### Takeaway
Calcule para cada peça uma profundidade `z` (quanto maior, mais perto da câmera). A fórmula é: profundidade base da vista + componente lateral do giro + quanto o membro avança para a frente. Ordene as peças por `z` a cada quadro, **dentro do boneco**. Use histerese, ou quadros-chave "hold" escolhidos onde não há sobreposição, para evitar piscar. Divida braço e perna em pedaços com `z` próprio. Para a mão que passa pela borda do tronco, use cópia dupla com máscara.

### Cited Findings
- As ferramentas não interpolam a ordem (keys Hold no Rive e discretas no Moho). Logo, a troca precisa acontecer num instante em que ela não se nota. — [Rive Docs](https://rive.app/docs/editor/animate-mode/animating-draw-order.md); [Lost Marble forum](https://www.lostmarble.com/forum/viewtopic.php?p=211921)
- Ordenar pela origem da camada (Moho) falha em poses com rotação. Uma peça longa (braço) tem uma única origem, no ombro, e não reflete onde está a mão. — [Lost Marble: Depth sorting needs improvement](https://www.lostmarble.com/forum/viewtopic.php?p=185976)
- Peças de um mesmo membro em planos Z diferentes quebram o remendo da articulação. A solução de produção é duplicar a peça ou cobrir a emenda. — [Fórum Toon Boom](https://forums.toonboom.com/t/layering-upper-arm-behind-body-so-forearm-is-in-front-of-body/14171)
- A ordem do boneco deve ser local, porque um z global vaza para o cenário. — [Godot forum](https://forum.godotengine.org/t/global-ordering-complications-with-rigged-2d-character/74397)
- Regras do tipo "acima ou abaixo de um alvo" podem criar ciclos (A acima de B, B acima de A), e é preciso detectá-los. — [Rive Docs](https://rive.app/docs/editor/animate-mode/animating-draw-order.md)
- Não encontrei nenhuma fonte publicada sobre histerese ou zona morta na troca de ordem de membros durante um giro. — busca sem resultado ([Godot forum, resultado mais próximo](https://forum.godotengine.org/t/global-ordering-complications-with-rigged-2d-character/74397))

### Inferences (algoritmo proposto, projeto meu a partir das fontes)

**a) Modelo de profundidade.** O boneco tem um ângulo de giro `θ` (0 = de frente, +90° = perfil para a direita). Cada peça guarda um "deslocamento lateral 3D" `side` (ombro esquerdo = −1, direito = +1, centro = 0), um `forward` (quanto a peça avança para a câmera, de −1 a +1) e um `bias` fixo (tronco 0; cabeça +0,5; cabelo de trás −2).

```
zFromTurn = sin(θ) * side * W          // W ≈ 1: o lado que gira para a câmera fica perto
zFromPose = cos(θ) * forward * F       // F ≈ 1,5: membro esticado para a frente
z = bias + zFromTurn + zFromPose
```

- O `forward` de um braço vem da pose: braço esticado para a câmera (apontar para o público) = +1; mão no peito, braços cruzados, abraço = +0,6 a +1; mão no quadril = +0,2 (só o antebraço; o cotovelo fica de lado); braço para trás das costas = −1. Em código 2D, o `forward` não sai do ângulo da tela. Ele precisa ser **um parâmetro da pose**, como o Smart Bone do Moho ou o parâmetro do Live2D, ou ser estimado pela sobreposição (ver d).
- Isso corrige o erro típico de "braço longe sempre atrás": no 3/4, o braço longe tem `zFromTurn` negativo, mas se ele avança (`forward` alto), `zFromPose` o traz para a frente do tronco.

**b) Ordenação.** A cada quadro, faça `parts.sort((a,b) => a.z - b.z || a.order - b.order)`. O `order` fixo desempata, como no Live2D, onde valores iguais usam a ordem da paleta. A ordenação acontece dentro do grupo do personagem. A ordem entre personagens e cenário é decidida separadamente.

**c) Histerese (anti-pisca).** Para cada par sensível (braço × tronco), guarde o estado `inFront`. Só troque quando `z_braço − z_tronco` passar de `+h` (para a frente) ou de `−h` (para trás), com `h ≈ 0,1–0,2`. Também exija que o novo estado dure pelo menos 2–3 quadros. Na prática, troque de preferência quando a **área de sobreposição** entre as duas peças na tela estiver perto de zero (o braço ao lado do tronco, em θ≈0° ou θ≈180°, ou com o braço aberto). Se a troca ficar escondida, o "pulo" não aparece. É a mesma lógica das keys Hold: escolher o quadro certo.

**d) Membro dividido.** Separe braço (ombro→cotovelo), antebraço e mão, cada um com o seu `z`. O `forward` cresce ao longo da cadeia: o braço de cima fica de lado (`forward` ≈ 0) e o antebraço vai para a frente nos gestos de peito ou rosto. Para a articulação não "rasgar" quando as peças estão em lados opostos do tronco, desenhe uma **tampa de articulação** (um círculo no cotovelo) junto com a peça que está mais à frente. É a versão em código do "duplicar o antebraço + overlay" do Harmony. Ou use a regra "o filho herda o z do pai + δ" com δ limitado, para nunca pular o tronco por inteiro numa pose em que o cotovelo ainda está atrás.

**e) Parte na frente, parte atrás (a mão passa pela borda do tronco).** Desenhe o membro **duas vezes**: a cópia de trás antes do tronco e a cópia da frente depois dele, recortada por uma máscara (`ctx.save(); ctx.clip(regiãoFrente); draw(arm); ctx.restore()`). A `regiãoFrente` é o semiplano ou silhueta onde o membro está mais perto que o tronco. Por exemplo: tudo depois do cotovelo, ou tudo fora do contorno do tronco. É o "slot duplo" do Spine e os "dois conjuntos de braços" do Character Animator, só que com recorte em vez de alternar a visibilidade.

**f) Casos de pose (regras fixas que valem mais que o z calculado):**
- Mão no rosto, ou mão tocando o queixo ou a boca: a mão e o antebraço vão **na frente da cabeça** (z > cabeça). O braço de cima continua atrás da cabeça se o cotovelo estiver para o lado. Erro clássico: a mão some atrás da cabeça.
- Braços cruzados: os dois antebraços na frente do tronco. Um antebraço fica sobre o outro (escolha fixa, por exemplo o direito por cima). Os braços de cima ficam atrás dos ombros da camisa, se houver.
- Mãos no quadril: o braço fica atrás da silhueta do tronco ou ao lado dele. A mão vai na frente do quadril, pelo seu `forward` pequeno.
- Abraço: os antebraços passam **atrás** do outro personagem (z dele maior), e os braços de cima ficam na frente. É um caso de "parte na frente, parte atrás" entre dois bonecos. Use a máscara (e).
- Apontar para a câmera: `forward` = 1. Encurte o braço (escala em Y de 0,6–0,8) e aumente a mão. O braço inteiro fica na frente do tronco, mesmo sendo o braço longe.
- Pegar algo atrás das costas: chave "behind" (como o "Behind Parent" do Godot): `forward` = −1.

**g) Ciclos.** Se usar regras do tipo "A acima de B" em vez de z numérico, faça uma ordenação topológica e trate os ciclos como o Rive faz: aviso e regra descartada. O z numérico evita ciclos por construção.

**h) Lista de erros comuns a testar (checklist de revisão):**
1. Braço longe sempre atrás, mesmo avançando (falta `forward`).
2. O braço some atrás do tronco no meio do gesto (troca de ordem fora do quadro sem sobreposição, ou sem histerese).
3. A mão fica atrás da cabeça quando devia tocar o rosto (falta a regra fixa da mão sobre a cabeça).
4. Pisca-pisca de ordem quando o z do braço e o do tronco são quase iguais (falta histerese).
5. Cotovelo "rasgado" quando braço e antebraço ficam em lados diferentes do tronco (falta tampa ou máscara).
6. Ao espelhar o boneco (flip), a ordem esquerda/direita não inverte junto.
7. O z do boneco vaza para a cena (o personagem passa por trás de um móvel só com o braço).

### Gaps
- Não há fonte publicada para os valores `W`, `F`, `h` nem para a regra da sobreposição perto de zero. São heurísticas para calibrar no projeto.
- Não li fontes de GDC (UbiArt, Darkest Dungeon, Hollow Knight) sobre como esses jogos resolvem a troca em tempo real.
