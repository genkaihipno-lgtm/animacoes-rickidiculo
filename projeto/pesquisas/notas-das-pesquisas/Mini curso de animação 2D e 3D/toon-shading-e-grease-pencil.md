# Toon shading, contornos e desenho 2D em 3D (NPR para three.js + Remotion)

Notas de pesquisa de 15/12/2026. Contexto: mundo 3D em three.js com passe de tinta/contorno, bloom, tone mapping e color grade; personagens 2.5D de papel recortado em esqueleto 3D desenhados num canvas por cima. Objetivo: um estilo desenhado único e personagens iluminados de forma convincente.

Observação de método: várias fontes primárias recusaram acesso automático (PDF do Motomura no ggxrd.com, manual do Blender, ArtStation, Medium). Onde isso aconteceu, uso resumos secundários e digo isso. Os trechos de GLSL são **inferências minhas** (implementação sugerida), não citações.

---

## 1. Cel/toon shading: rampa, limiar, sombras limpas, rim, especular, meio-tom, animação em 2s

### Takeaway
O toon shading de produção é "N·L comparado a um limiar", e o limiar é controlado pelo artista (cor de vértice, textura em tons de cinza, normais editadas, mapa SDF do rosto). Não é uma rampa automática. Para o visual de desenho também conta tanto o tempo quanto a luz: animar em 2s, pisar (stepping) brilhos e desenhar os efeitos à mão a 12 fps.

### Cited Findings
- Guilty Gear Xrd (GDC 2015, Junya C. Motomura, "GuiltyGearXrd's Art Style: The X Factor Between 2D and 3D") — [GDC Vault](https://gdcvault.com/play/1022031/GuiltyGearXrd-s-Art-Style-The)
- Xrd: um canal da cor de vértice guarda o **limiar de sombra** de 0 a 1 (0 = sempre na sombra, 1 = sempre iluminado), comparado com o produto escalar normal·luz. A adaptação do Yann Lacour começou com tudo em 0,5 e escureceu à mão as áreas sob os braços e entre as pernas. Outro canal controla a espessura do contorno — [Sketchfab, Art Spotlight "Here, at Last"](https://sketchfab.com/blogs/community/art-spotlight-here-at-last)
- Xrd: os dados ficam no vértice porque a textura depende muito da resolução, o que pesa nos closes. Onde a malha é esparsa demais, cor de vértice e normais não conseguem definir a sombra com precisão, e aí entra textura — [resumo da busca sobre os slides do Motomura / Polycount](https://polycount.com/discussion/comment/2187337/) (não consegui abrir o PDF original, [ggxrd.com](https://www.ggxrd.com/Motomura_Junya_GuiltyGearXrd.pdf), conexão recusada)
- Normais editadas: no rosto, as áreas que devem se iluminar juntas **compartilham uma mesma normal** (copiada ou com média), e o limiar faz o ajuste fino. Uma textura de limiar em cinza com valores chapados resolveu arestas duras, como nas pernas — [Sketchfab](https://sketchfab.com/blogs/community/art-spotlight-here-at-last)
- Genshin (engenharia reversa da comunidade, não é documento da miHoYo): transição luz→sombra suave, com smoothing por volta de **0,1**, mais uma segunda sombra de borda mais dura, deslocada e com cor parecida — [Adrian Mendez, ArtStation](https://adrianmendez.artstation.com/projects/wJZ4Gg) (403 no fetch; conteúdo pelo resumo da busca) e [reprodução em chinês, Juejin](https://juejin.cn/post/7206577654933569596)
- Genshin: o rosto usa uma **textura de sombra em gradiente/SDF** que guarda a cobertura de sombra para ângulos de luz de 0° a 180° no plano xz, em vez de usar as normais — [NoiRC256/URPSimpleGenshinShaders](https://github.com/NoiRC256/URPSimpleGenshinShaders)
- Genshin: o contorno branco das partes de UI/efeito é pós-processo de detecção de borda, não Fresnel — [Mendez via busca](https://adrianmendez.artstation.com/projects/wJZ4Gg)
- Padrão de rampa: amostrar uma textura de rampa usando a atenuação da sombra como coordenada — [Godot Shaders](https://godotshaders.com/shader/toon-shader-inspired-of-genshin-impact/)
- Arcane (Fortiche): sombras e luzes **pintadas à mão direto nas texturas** dos modelos 3D, em vez de calculadas. Fumaça, fogo, poeira e clarões de tiro são 2D desenhado por cima do 3D, animados a **12 fps** — [VFX Voice](https://vfxvoice.com/riot-games-and-fortiche-get-revolutionary-with-arcane-season-2/); [RedShark News](https://redsharknews.com/why-netflixs-arcane-looks-so-good-how-fortiche-ramped-up-the-animation-pipeline) (secundária)
- Arcane: cenários são sets 3D com matte painting projetado sobre os objetos — [80.lv](https://80.lv/articles/arcane-artists-show-how-they-combine-traditional-art-3d-for-backgrounds)
- Spider-Verse: animado principalmente **em 2s** (cada desenho segura 2 quadros); a sequência alterna 1s e 2s conforme a cena e o personagem — [Cartoon Brew](https://www.cartoonbrew.com/feature-film/if-its-not-broke-break-it-sony-imageworks-renegade-approach-to-spider-man-into-the-spider-verse-167321.html); [No Film School](https://nofilmschool.com/how-spider-verse-took-animation-risks)
- Spider-Verse: luz e reflexo em **pontos de meio-tom**, sombras em **hachura**, montados no compositing (ferramentas citadas como "Hatcher" e "Thresher"). Os pontos acompanham o personagem para ele não parecer "nadar" num padrão fixo na tela. Brilhos e luzes em stepping para sugerir velocidade sem motion blur. Kirby dots preenchendo volumes (Houdini) na batalha final — [AWN](https://www.awn.com/animationworld/creating-stylized-universe-sonys-spider-man-spider-verse); [Foundry](https://www.foundry.com/insights/film-tv/graphic-look-in-comp-spiderman); [SideFX](https://www.sidefx.com/community/spider-man-into-the-spider-verse/)
- three.js: `MeshToonMaterial.gradientMap` exige `minFilter` e `magFilter = NearestFilter`; a textura de gradiente fica com `colorSpace = NoColorSpace` — [docs three.js](https://threejs.org/docs/pages/MeshToonMaterial.html)

### Inferences
- **Receita de shader para o mundo (GLSL, via `onBeforeCompile` ou ShaderMaterial):**
  ```glsl
  float ndl = dot(N, L);                       // -1..1
  float lim = vColor.r;                        // limiar pintado (0.5 padrão)
  float luz = smoothstep(lim - 0.5 - w, lim - 0.5 + w, ndl*0.5); // w≈0.01 (duro, Xrd) a 0.05 (suave, Genshin ~0.1 em 0..1)
  float luz2 = step(0.0, ndl - 0.35);          // 2ª banda mais dura (Genshin)
  vec3 cor = mix(corSombra, corBase, luz);     // corSombra = base * tom frio/saturado, nunca preto
  float rim = smoothstep(0.6, 0.62, 1.0 - dot(N, V)) * luz; // rim só no lado iluminado
  float spec = step(0.97, dot(N, normalize(L+V)));          // bolha especular de borda dura
  ```
  Cor de sombra "multiplicada por um tom" (azul-arroxeado) dá mais cara de pintura do que escurecer o valor.
- **Dois tons** (luz/sombra) lê melhor no celular 9:16 do que 3 a 4 faixas. Reserve a 3ª faixa para oclusão (debaixo de móveis, dobras).
- **Sombras limpas no rosto de personagens 2.5D:** o equivalente do mapa SDF do Genshin é um ou dois desenhos de máscara de sombra por vista (frente, 3/4, perfil), com o limiar escolhido pelo ângulo da luz. É mais barato e mais limpo do que calcular.
- **Animar em 2s em código:** quantizar o tempo do personagem, `tAnim = floor(frame/2)*2`, e manter câmera e mundo a 60 fps. Isso conflita com a regra 19 do canal (60 fps, nunca `passo: 2` nas lutas). Se for usar, que seja só em efeitos 2D (fogo, fumaça, clarão a 12 fps como no Arcane) ou em momentos de pose segurada escolhidos, nunca no corpo do lutador.
- **Meio-tom:** fazer os pontos em espaço de objeto ou de tela ancorado no personagem (UV do boneco), não em espaço de tela fixo, para evitar o efeito "nadando no padrão".

### Gaps
- Não consegui abrir os slides originais do Xrd. Não confirmei o mapeamento canal a canal (R/G/B/A) da cor de vértice e da textura ILM, nem a técnica de quadros-chave a 15/12 fps do Xrd.
- Não encontrei número oficial da miHoYo. Todos os parâmetros do Genshin vêm de engenharia reversa.

---

## 2. Contornos: casco invertido, pós-processo, peso da linha, linhas internas, tremulação

### Takeaway
Use dois sistemas: **casco invertido** para a silhueta de objetos importantes e personagens, com espessura por vértice e correção por distância/FOV, e **pós-processo depth+normal(+ID)** para o resto do cenário. Ajuste os multiplicadores para só marcar mudanças fortes; isso controla o crawl.

### Cited Findings
- Casco invertido (Arc System Works): duplicar a malha, empurrar os vértices pela normal e desenhar só as faces de trás. O método é usado desde Jet Set Radio (2000). Shader multipasso para deformar os ossos uma vez só — [ASW Academy, "Guilty Gear Toon Line Control Techniques"](https://docswell.com/s/ASW_Academy/5LVY67-GG-Toonline-Eng)
- Espessura pelo alfa da cor de vértice: 0,0 = sem linha, **0,5 = padrão**, 1,0 = o dobro. Cabelo e detalhes finos ficam com linha fina, músculos e volumes grandes com linha grossa — [ASW](https://docswell.com/s/ASW_Academy/5LVY67-GG-Toonline-Eng)
- Correção por distância e FOV: largura = A × tan(FOV/2), com A = distância; o FOV sai da matriz de projeção (1/Proj[0][0]). Contorno do rosto de 1–3 mm em close e 7–10 mm em plano aberto — [ASW](https://docswell.com/s/ASW_Academy/5LVY67-GG-Toonline-Eng)
- Linhas "flutuando" nos vales (dobras de pano, vale de músculo, ponte do nariz): cor de vértice 0 ali. Empurrar o casco para longe da câmera esconde linhas indesejadas no rosto e nos cílios. Um **segundo conjunto de normais suavizadas** só para o contorno, guardado no slot de tangente, evita quebra nas arestas duras — [ASW](https://docswell.com/s/ASW_Academy/5LVY67-GG-Toonline-Eng); [Sketchfab](https://sketchfab.com/blogs/community/art-spotlight-here-at-last)
- Linhas internas no Xrd: UVs cortadas em retângulos retos sobre uma borda preta assada na textura; mover a aresta da UV para dentro do preto engrossa a linha. Filtro "nearest" para ficar nítido — [Sketchfab](https://sketchfab.com/blogs/community/art-spotlight-here-at-last)
- Pós-processo (Roystan, portado para Godot): limiar de normal, escala do limiar de profundidade pelo ângulo normal-câmera (evita que pisos rasantes virem borda) e o máximo entre borda de profundidade e borda de normal — [Godot Shaders](https://godotshaders.com/shader/post-process-outline-depth-normal/)
- Em perspectiva, superfícies planas rumo ao horizonte viram uma "borda enorme" na detecção só por profundidade. Malhas que se tocam geram artefatos no Sobel — [Godot forum](https://forum.godotengine.org/t/edge-detection-on-overlapping-meshes/135049)
- three.js (Omar Shehata): buffer de normal + profundidade + FXAA, com **multiplicador e viés** para normal e profundidade. Baixar o multiplicador de normal deixa só as mudanças fortes. Contorno por objeto exige um passe extra de profundidade dos objetos sem contorno (3 passes no total). Escalar a largura pela profundidade resolve o "fino demais de perto / grosso demais de longe". Métodos em tela sempre perdem alguma borda sutil — [three.js forum](https://discourse.threejs.org/t/how-to-render-full-outlines-as-a-post-process-tutorial/22674)
- IDs de superfície melhoram o pós-processo: bordas entre peças coplanares que depth/normal não pegam — [Omar Shehata, Medium](https://omar-shehata.medium.com/better-outline-rendering-using-surface-ids-with-webgl-e13cdab1fd94) (403; só o título e o resumo foram vistos)
- `OutlinePass` do three.js é para destacar objetos selecionados (brilho/seleção), não linha de tinta. Há também `OutlineNode` em TSL para WebGPU — [docs OutlinePass](https://threejs.org/docs/pages/OutlinePass.html); [OutlineNode](https://threejs.org/docs/pages/OutlineNode.html)
- Efeito "lápis rabiscado" em pós-processo three.js: Pass customizado com `setSize`, `render` e `dispose` — [Codrops](https://tympanus.net/codrops/2022/11/29/sketchy-pencil-effect-with-three-js-post-processing/)

### Inferences
- **Tremulação/crawl em vídeo reduzido:** renderizar o passe de borda em 1080×1920 com linha de pelo menos 2 px e borda suavizada (`smoothstep` na diferença, em vez de `step`). Uma linha de 1 px pisca quando o objeto anda meio pixel e some no reescalonamento do TikTok.
- **Peso consistente:** espessura em pixels = base × clamp(k / profundidadeLinear, min, max). Assim objetos distantes ficam com linha mais fina, mas nunca abaixo de 1,5 px.
- **Line boil intencional** (tremido de desenho à mão): deslocar as UVs da amostragem de borda com ruído que muda **a cada 2 ou 3 quadros** (ruído quantizado no tempo), amplitude de 0,5 a 1 px. Ruído contínuo a 60 fps parece vibração, não desenho.
- **Cor da linha:** multiplicar a cor da superfície por ~0,3 (linha "colorida escura") une melhor com os bonecos de papel do que preto puro. Isso vale se os bonecos já usam contorno escuro colorido; use a **mesma espessura em pixels** nos dois.
- **ID-buffer barato no three.js:** renderizar a cena com `MeshBasicMaterial` de cor = id do objeto num render target de meia resolução, só quando houver objetos coplanares problemáticos.

### Gaps
- Não achei números publicados (px, limiares) para crawl em vídeo vertical comprimido. Os valores acima são recomendação minha.
- Não consegui ler o código de Roystan nem o de Shehata diretamente para extrair os valores padrão.

---

## 3. Blender Grease Pencil: traço 2D no espaço 3D e o que transferir para código

### Takeaway
O Grease Pencil trata o desenho 2D como um **objeto 3D com posição, camadas e materiais**. Os traços ficam num plano (vista, cursor 3D, superfície ou outro traço), a câmera 3D se move de verdade e o Line Art gera traços a partir da geometria 3D. A lição para o pipeline em código é a mesma: os bonecos devem ser planos no mundo 3D (com profundidade e oclusão), não só um overlay de canvas.

### Cited Findings
- *Hero* (Blender Studio) foi a vitrine do Grease Pencil no 2.8: animação 2D dentro de um pipeline 3D completo. O 3D definiu o layout de cenas complexas e a iluminação avançada — [Blender Studio, Hero](https://studio.blender.org/blog/hero-presenting-hero-blender-grease-pencil-showcase); [Cartoon Brew](https://www.cartoonbrew.com/tech/how-2d-tools-let-you-go-3d-163393.html)
- O problema principal do "3D com cara de anime" é a câmera: transladar a câmera gera paralaxe e entrega o 3D. A recomendação é planejar a câmera pensando em animação 2D — [Blender Studio, Cowboi](https://studio.blender.org/blog/cowboi/)
- *Cat Purkour*: o objeto Grease Pencil segue a **posição** do personagem 3D (Child Of) mas **ignora a rotação**, ficando sempre de frente para a câmera; animação 2D com fundo 3D e câmera em movimento — [Blender Studio](https://studio.blender.org/blog/cat-purkour-combining-2d-animation-in-a-3d-environment)
- Line Art: gera traços só com câmera ativa e só nas partes visíveis dela. Tem níveis de oclusão (0 = visível), espessura inteira, camada e material de destino, e `stroke_depth_offset` (padrão **0,05**) que puxa o traço para a câmera para não ser cortado pela malha — [API Blender, GreasePencilLineartModifier](https://docs.blender.org/api/4.3/bpy.types.GreasePencilLineartModifier.html)
- Fluxo de cenário: colocar o rascunho como imagem de fundo da câmera e redesenhar com Grease Pencil junto de objetos modelados — [80.lv](https://80.lv/articles/mixing-2d-3d-animation-in-blender)

### Inferences
- **Transferir para three.js:** desenhar cada boneco num `CanvasTexture` aplicado a um plano (ou a vários planos, um por parte do corpo) **dentro da cena**. O boneco passa a ser ocluído por móveis, recebe fog, bloom e grade iguais aos do mundo e entra no buffer de profundidade, de modo que o pós-processo de contorno trata tudo junto. Overlay 2D por cima de tudo quebra a oclusão (regra 11 do canal: ninguém atravessando móvel).
- **Billboard parcial (Cat Purkour):** o plano segue a posição do esqueleto, mas gira só em Y (yaw) para a câmera. Assim ele não "deita" quando a câmera sobe.
- **`stroke_depth_offset`** → no three.js, `material.polygonOffset = true; polygonOffsetFactor = -1` nos planos de linha/decalques para não brigarem com a superfície (z-fighting).
- **Câmera:** preferir pan/tilt/zoom e dolly lento. Translações laterais grandes perto de bonecos planos revelam que eles são planos; quando isso for inevitável, gire o yaw do plano e troque o desenho de 3/4 para perfil.

### Gaps
- O manual do Blender (Stroke Placement, Line Art: tipos de aresta, ângulo de vinco padrão) retornou 403. Não confirmei os nomes e padrões das opções por fonte primária nesta sessão.

---

## 4. Iluminar personagens 2D "como se fossem 3D"

### Takeaway
Dá para iluminar bonecos planos com **normal maps por peça** (gerados automaticamente pela forma ou pintados), com rampa toon igual à do mundo, mais **sombra projetada** da silhueta. O cuidado é girar as normais junto com a rotação de cada peça.

### Cited Findings
- Laigter (gratuito, código aberto, uso comercial sem atribuição) gera normal maps de sprites a partir de um mapa de altura calculado por **transformada de distância** da forma, mais o cinza da imagem; as derivadas viram normais — [docs Laigter](https://laigter.readthedocs.io/en/latest/Introduction/intro.html); [gamedev.net](https://gamedev.net/forums/topic/663046-sprite-dlight-instant-normal-maps-for-2d-graphics/5194560/)
- Sprite Lamp: normais pintadas, ou desenhar o sprite mais de uma vez com luzes diferentes, com ajuste dos vetores (girar para a câmera). Sprite DLight gera tudo de um sprite só — [gamedev.net](https://gamedev.net/forums/topic/663046-sprite-dlight-instant-normal-maps-for-2d-graphics/5194111/); [Construct](https://www.construct.net/en/tutorials/enlighten-games-dynamic-1213/page-3)
- Malha de sprite não guarda normais nem tangentes, e geradores não sabem o ângulo do sprite; não aplicar cegamente ao sprite inteiro — [Unity Discussions](https://discussions.unity.com/t/can-normal-maps-be-used-to-create-a-2d-sprites-lighting-system/88808); [Unity URP Secondary Textures](https://docs.unity3d.com/6000.6/Documentation/Manual/urp/SecondaryTextures.html)
- Princípios de luz com normal map 2D — [GDQuest](https://www.gdquest.com/library/lighting_with_normal_maps)

### Inferences
- **Normal "esférica"/estufada barata, sem ferramenta:** para cada peça (braço, tronco, cabeça), calcular no canvas a distância até a borda `d` (transformada de distância) e a altura `h = sqrt(1 - (1 - min(d/R,1))^2)` (perfil de almofada). A normal sai de `normalize(vec3(-dh/dx, -dh/dy, 1/k))`. `R` = 15 a 30% da largura da peça. Fica igual ao "inflado" do Laigter.
- **Rotação:** cada peça gira no esqueleto, então a normal no shader precisa ser girada pelo ângulo da peça (matriz 2×2 em xy) antes de `dot(N, L)`. Sem isso a luz "gira junto" com o braço.
- **Luz igual à do mundo:** passar para o shader do boneco a mesma direção da luz principal, a mesma cor de sombra e o mesmo limiar/rampa do mundo. É o que mais une 2D e 3D.
- **Sombreado por camada:** peças de trás (braço e perna do lado de lá) recebem um multiplicador de 0,8 a 0,85 e um pouco menos de saturação. Isso dá profundidade de recorte de papel sem normal map.
- **AO de papel recortado:** em cada peça que fica sobre outra, desenhar a silhueta da peça de cima deslocada 2 a 4 px na direção oposta à luz, borrada (blur de 3 a 6 px), com 20 a 35% de opacidade. É a "sombra de papel sobre papel".
- **Sombra projetada no chão e na parede:** renderizar a silhueta do boneco (alfa) num plano com `ShadowMaterial` ou usar o próprio plano do boneco com `castShadow` e `customDepthMaterial` com `alphaTest` (o three.js usa `MeshDepthMaterial` com `alphaMap`/`map` + `alphaTest` para sombras recortadas). Na GPU Intel, é mais barato achatar a silhueta numa matriz de projeção planar (shear para o chão) e desenhar com cor de sombra a 30-40%. Nenhuma fonte desta sessão confirmou os números; é prática comum.
- **Contato:** sempre uma sombra de contato elíptica (blur) sob os pés, mesmo sem a sombra projetada; sem ela, o boneco "flutua".

### Gaps
- Não achei documentação primária sobre "spherical normals" do Sprite Lamp nem estudo formal de AO em papel recortado. As receitas acima são inferências técnicas.
- Não verifiquei nesta sessão a API atual do three.js para `customDepthMaterial` com alphaTest em sprites; conferir nos exemplos.

---

## 5. Coerência de direção de arte entre 2D e 3D

### Takeaway
A coerência vem de **regras compartilhadas**: a mesma rampa, a mesma cor de sombra, a mesma espessura e cor de linha em pixels, a mesma textura/grão e paleta limitada, e o 3D "segurado" onde o 2D é segurado. Os estúdios citados escondem o cálculo 3D com pintura à mão (Arcane), resolvem no compositing (Spider-Verse) ou controlam o limiar à mão (Xrd).

### Cited Findings
- Arcane: o 3D foi feito para parecer pintado (luz e sombra pintadas na textura) e os efeitos 2D a 12 fps foram compostos por cima — [VFX Voice](https://vfxvoice.com/riot-games-and-fortiche-get-revolutionary-with-arcane-season-2/); texturização detalhada em [80.lv parte 1](https://80.lv/articles/a-closer-look-at-texturing-in-arcane) e [parte 2](https://80.lv/articles/a-closer-look-at-texturing-in-arcane-part-2)
- Spider-Verse: o look foi construído quase todo no compositing (Nuke), com meio-tom e hachura unificando tudo — [Foundry](https://www.foundry.com/insights/film-tv/graphic-look-in-comp-spiderman); [Creative Bloq](https://creativebloq.com/features/how-into-the-spider-verse-got-its-mind-blowing-look)
- Xrd: o controle à mão do limiar e da linha é o que faz o 3D parecer desenho, e o objetivo do estúdio foi o "fator X entre 2D e 3D" — [GDC Vault](https://gdcvault.com/play/1022031/GuiltyGearXrd-s-Art-Style-The); [ASW](https://docswell.com/s/ASW_Academy/5LVY67-GG-Toonline-Eng)

### Inferences
- **Checklist de coerência para o estúdio:**
  1. Uma paleta de 5 a 8 matizes por mundo; sombras = mesma matiz deslocada para o frio, não preto.
  2. Estrutura de valor: personagens com mais contraste e saturação que o cenário (cenário 10 a 20% menos saturado), para ler no celular.
  3. Linha: mesma cor-regra (escuro da superfície) e mesma largura-base em pixels no boneco e no mundo; a linha do mundo pode afinar com a distância, a do personagem não.
  4. Grão/papel: um único overlay de textura de papel/ruído aplicado **depois** do color grade e por cima de tudo (mundo + bonecos), para os dois compartilharem o mesmo grão. Grão quantizado em 2s (troca a cada 2 quadros) parece filme/papel; a cada quadro parece ruído digital.
  5. Bloom e tone mapping também nos bonecos: se o canvas vem por cima depois do pós-processo, o boneco fica "colado". Colocá-lo como plano na cena resolve (seção 3).
  6. Rampa: Xrd/2 tons duros para personagens; o mundo pode ter 2 tons + AO suave.

### Gaps
- Não achei regras numéricas publicadas pelos estúdios (limites de paleta, saturação). Os números acima são orientação prática, não citação.

---

## 6. three.js na prática e desempenho na Intel UHD

### Takeaway
`MeshToonMaterial` + `gradientMap` com NearestFilter é o caminho mais rápido. Para limiar por vértice, rim e especular duro, use `onBeforeCompile`. Para linhas, prefira **um único passe** de pós-processo depth+normal em resolução cheia, ou casco invertido só nos objetos principais. Evite o `OutlinePass` (é efeito de seleção) e passes extras.

### Cited Findings
- `MeshToonMaterial.gradientMap`: NearestFilter obrigatório em min/mag; `NoColorSpace`; um `DataTexture` de 3×1 (`RedFormat`) basta para 3 faixas — [docs three.js](https://threejs.org/docs/pages/MeshToonMaterial.html); [salivity tutorial](https://salivity.github.io/three.js/article/three-js-cel-shading-with-meshtoonmaterial)
- Problema conhecido: toon com textura colorida pode sombrear de forma estranha — [three.js forum](https://discourse.threejs.org/t/weird-toon-shading-with-textures/68694)
- `OutlinePass` é para contornar objetos selecionados; há `OutlineNode` (TSL) — [OutlinePass](https://threejs.org/docs/pages/OutlinePass.html); [OutlineNode](https://threejs.org/docs/pages/OutlineNode.html)
- O contorno de Shehata usa 3 passes por objeto contornado + FXAA; cada passe extra custa. Para muitos objetos/cores, a abordagem por geometria pode render mais; use proxy low-poly no passe de contorno — [three.js forum](https://discourse.threejs.org/t/how-to-render-full-outlines-as-a-post-process-tutorial/22674)

### Inferences
- **Orçamento na Intel UHD (render offline do Remotion, não tempo real):** o custo aparece como tempo de render por quadro, multiplicado por 60 fps. Prioridades:
  - Normal + profundidade num só render target com MRT (`WebGLRenderTarget` com `count: 2`) em vez de renderizar a cena duas vezes.
  - Bloom em meia ou quarta resolução; o contorno em resolução cheia.
  - Sombras: um único `DirectionalLight` com shadow map de 1024 a 2048 e câmera de sombra justa no enquadramento; sombra de contato falsa (decal) para o resto.
  - Juntar color grade, grão, vinheta e tone mapping num único passe final (por exemplo, o `EffectComposer` da biblioteca pmndrs `postprocessing` funde efeitos num passe só).
  - Casco invertido custa um draw a mais por malha, mas nenhum passe de tela; bom para 2 a 5 objetos-herói.
- **Ordem sugerida dos passes:** cena (toon) → borda depth/normal(/ID) → bloom (meia res) → um passe final (tone map + grade + grão quantizado + assinatura).

### Gaps
- Não medi nesta pesquisa o custo real de cada passe na Intel UHD; precisa de teste no próprio estúdio (renderizar 60 quadros com e sem cada passe e comparar o tempo).
- Não abri a documentação da biblioteca pmndrs `postprocessing` nesta sessão; a fusão de efeitos é conhecimento prévio, confirmar na doc.
