# Composição 2D em 3D: como fazer o boneco de papel "pertencer" ao mundo three.js

Contexto: mundo three.js (contorno de tinta, bloom, desfoque de lente, gradação de cor) + camada canvas 2D por cima com bonecos 2.5D, ou bonecos como "cartas de papel" (billboards texturizados) dentro da cena. Problemas: sem oclusão por móveis, camada 2D sem a luz e a gradação da cena, sombra em elipse, bordas "coladas".

Aviso de método: foram ~15 consultas. Fontes primárias de estúdios (Square Enix, Klei, Massive Monster) quase não detalham a técnica; muito do que existe é fórum, documentação de ferramenta e engenharia reversa. Isso está marcado em cada item. Números de parâmetro sem fonte estão em "Inferências" e devem ser tratados como ponto de partida para teste, não como regra.

## 1. Fundamentos de composição: o que faz um elemento parecer "colado" e quais pistas pesam mais

### Takeaway
A lista clássica de integração é: igualar preto/branco e temperatura de cor, luz na mesma direção, borda com a suavidade do resto da imagem (light wrap), granulação/ruído igual, desfoque e motion blur iguais aos da câmera, e sombra de contato com densidade e cor certas. Na percepção, a pista mais forte de "está no chão" é a sombra de contato: sem ela o objeto flutua, e uma sombra simples (até estilizada) já resolve boa parte.

### Cited Findings
- Checklist comum de integração CG-placa: igualar níveis de preto, ponto branco e temperatura de cor; conferir densidade, suavidade e cor da sombra; replicar distorção de lente, profundidade de campo, motion blur e granulação do sensor — [Fiveable, Integration of CG elements](https://fiveable.me/advanced-cinematography/unit-7/integration-cg-elements/study-guide/nramA8uhs2aTcKs9) (guia de estudo, não norma da indústria).
- Para casar pretos/brancos no Nuke: amostrar a sombra mais escura da placa para o blackpoint do CG e usar um Grade com whitepoint/gain da placa — [Blog de aluno UAL, CG process](https://23008828.myblog.arts.ac.uk/?p=681).
- Render CG sai "limpo demais"; acrescentar granulação ajuda a integrar. Prática comum: tirar o ruído da placa, compor e aplicar uma mesma granulação sobre o quadro inteiro — [PremiumBeat, 3D elements in real video part III](https://www.premiumbeat.com/blog/3d-elements-in-real-video-clips-part-iii/); [Vitrina, Advanced compositing techniques](https://vitrina.ai/blog/advanced-compositing-techniques-seamless-vfx-integration/).
- Sem linearizar as imagens aparecem franjas pretas e cores erradas ao juntar CG e placa — [Pixar RenderMan, The Grand Tour: Compositing](https://renderman.pixar.com/the-grand-tour-compositing).
- Light wrap: o nó "cria um reflexo de luz em volta das bordas do primeiro plano misturando o que está no fundo" — [Foundry Nuke LightWrap](https://learn.foundry.com/nuke/14.1/content/reference_guide/draw_nodes/lightwrap.html).
- Receita do light wrap: borrar muito o fundo (só a cor importa, não o detalhe), recortar o miolo do primeiro plano e controlar a espessura da borda com blur; é uma técnica entre várias (correção de cor, mistura de borda) para pôr o primeiro plano "no mesmo espaço de luz" — [LinkedIn Learning/Lynda, VFX Keying: How to apply light wrap](https://www.lynda.com/Nuke-tutorials/How-apply-light-wrap-your-comp/450278/547276-4.html).
- Parâmetros do light wrap: suavidade da borda, penetração no miolo, viés de luminância, saturação; raio do blur "aproximadamente igual à suavidade da borda"; modo Screen é o padrão, Soft Light a 30–60% para algo sutil; borda dura demais = aumentar blur ou reduzir largura — [Vindral Composer, Light wrap](https://composer.docs.vindral.com/docs/light-wrap.md).
- Opção de ponderar por luminância: com ela desligada o wrap fica uniforme, com ela ligado só o fundo claro "vaza" na borda — [Maxon, LightWrap](https://help.maxon.net/ag/en-us/Content/html/Modifier_image_stylize_lightwrap.html.md).
- Percepção: sombras e interreflexões ajudam a julgar se o objeto toca a superfície; as duas juntas deram julgamentos quase perfeitos (Madison et al. 2001, citado em) — [Ni, Braunstein & Andersen 2004, Perception of scene layout from optical contact, shadows and motion](https://wichita.edu/academics/fairmount_las/psychology/documents/Ni_2004_Perception_Shadow.pdf).
- Sombra de contato ancora o objeto no chão; sombra descolada faz flutuar; sombra projetada fez uma caixa parecer apoiada mesmo com chão ambíguo — [The art of the float (PMC, 2023)](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10434713/).
- Em XR, sombra de estilo não fotorrealista melhorou a percepção de contato, e sombra mais realista não melhorou automaticamente — [arXiv 2201.01889](https://ar5iv.arxiv.org/html/2201.01889).

### Inferences
- Ordem de prioridade sugerida para o nosso caso (pelo peso perceptivo acima + facilidade): (1) sombra de contato escura e pequena colada no pé + sombra projetada suave; (2) mesma gradação/LUT nas duas camadas; (3) luz na mesma direção (lado claro do boneco do lado da luz principal); (4) mesma profundidade de campo e névoa de distância; (5) light wrap/borda; (6) granulação comum por cima de tudo; (7) motion blur.
- Como a sombra estilizada funciona bem (estudo XR), uma sombra de "papel" (silhueta achatada) combina com o estilo papel recortado melhor do que tentar sombra fotorrealista.
- Light wrap em canvas: desenhar o boneco, depois, com `globalCompositeOperation='source-atop'`, pintar por cima uma versão muito borrada do quadro 3D (blur ~1–3% da largura da tela) com alpha 0.15–0.35, mascarada só na borda (borda = silhueta − silhueta erodida 2–6 px). Em shader: `wrap = blur(fundo) * (1 - alphaErodido) * alpha * força`.
- Granulação comum: um passe final (ou um canvas por cima) com ruído de 2–4% de amplitude, renovado a cada quadro, aplicado depois de juntar as camadas, para o boneco e o cenário terem o mesmo "grão".
- O contorno de tinta do cenário (pós-processo) e o contorno do boneco devem ter a mesma espessura em pixels e a mesma cor; contorno diferente é um dos sinais mais claros de "colado".

### Gaps
- Não achei estudo que ordene quantitativamente todas as pistas (cor x borda x grão x sombra). A ordem acima é inferência.
- Os livros de Brinkmann e Steve Wright não foram lidos diretamente (só capítulos indexados: [Brinkmann cap. 13](https://www.oreilly.com/library/view/the-art-and/9780080879260/ch13.html)); faltam os números deles.
- Não achei pesquisa específica sobre ambient occlusion como pista perceptiva (só sombra de contato).

## 2. Profundidade e oclusão: como o boneco 2D fica escondido atrás do móvel

### Takeaway
Camada 2D por cima nunca é ocultada sem truque. Os caminhos reais são: (a) pôr o boneco dentro da cena como quad (renderizado numa textura) com teste de profundidade e descarte por alfa; (b) manter a camada por cima mas ler o buffer de profundidade do 3D e apagar os pixels do boneco que estão atrás (máscara de oclusão). Pokémon Black/White (Gen V) fez (a); Gen IV fez camadas 2D sobre 3D com máscara.

### Cited Findings
- Sprites padrão do three.js não fazem oclusão sensível à cena; a sugestão é renderizar a cena, guardar a profundidade numa textura e desenhar as partículas num segundo passe com shader customizado — [three.js forum, Is billboard + depth supported?](https://discourse.threejs.org/t/is-billboard-depth-supported/6504).
- `depthTest=false` faz o sprite ficar sempre por cima (sem interseção real); limpar o buffer de profundidade e desenhar os sprites depois garante que o 3D nunca esconda o sprite — [Khronos forum, Billboard issue](https://community.khronos.org/t/billboard-issue/71141).
- Oclusão por raycast funciona mas não é performática — [three.js forum, Sprite occlusion using raycaster](https://discourse.threejs.org/t/sprite-occlusion-using-raycaster-works-but-not-performant/68585).
- Truque de FPS: calcular a oclusão com a posição não girada e só depois girar para a câmera, para o personagem não "entrar" na parede — [Babylon.js forum, Billboard occlusion](https://forum.babylonjs.com/t/billboard-occlusion/30216) (comentário de fórum).
- Use `THREE.DepthTexture` num `WebGLRenderTarget` com `depthBuffer` ligado; passe `cameraNear`/`cameraFar` como uniforms para converter a profundidade em distância linear; referências: exemplo oficial `webgl_depth_texture` e o código do SAOPass — [three.js forum, Soft particles](https://discourse.threejs.org/t/points-transparent-textures-depth-artifacts-soft-particles/5927); [Soft particles performance](https://discourse.threejs.org/t/soft-particles-rendering-performance/27610).
- Pipeline HD-2D amador: sprites descartam pixels com alfa < 0.9 no passe de sombra, assim a silhueta grava profundidade; pixels de alfa baixo não escrevem no depth buffer — [Gaurav De, HD-2D pipeline on DX12](https://dev.to/gaurav_de/creating-an-hd-2d-rendering-pipeline-on-dx12-205k).
- Pokémon Gen IV: 3D numa camada e sprites 2D em camadas acima, com mascaramento parcial pelo 3D (suspeita de truque de depth); Gen V: sprites são objetos 3D e o teste de profundidade normal faz a oclusão, ao custo da precisão de pixel — [mjakeman, Recreating the 2.5D effect from Pokémon B&W](https://mjakeman.substack.com/p/recreating-the-25d-effect-from-pokemon).

### Inferences
- Comparação para o nosso estúdio:
  - Overlay canvas (atual): nitidez e controle total, contorno perfeito; mas sem oclusão, sem luz, sem DoF e sem gradação a menos que se repita tudo à mão.
  - Quad na cena (boneco desenhado num `CanvasTexture` ou render target e colocado num `Mesh(PlaneGeometry)`): oclusão, névoa, DoF, bloom, tone mapping e gradação vêm de graça, e o contorno de tinta do pós-processo passa a valer para ele. Custos: o plano é chato (membro que "atravessa" o plano em 3/4 pode cortar em móveis próximos), resolução da textura deve ser ≥ ao tamanho na tela (usar 2x para 60 fps sem cintilar), e o pós-processo de contorno pode desenhar linha dupla (desligar o contorno próprio ou o do pós para esse objeto).
- Receita de oclusão mantendo o overlay (menor mudança): renderizar o 3D para um render target com `depthTexture`; para cada boneco conhecer a profundidade linear dele (distância do pé/quadril à câmera, já calculada para projetar o esqueleto); no compositor, por pixel: `if (sceneDepthLinear < bonecoDepth - bias) alpha_boneco = 0`. Bias 0.02–0.1 m evita o chão "comer" o pé. Uma profundidade por boneco basta na maioria das cenas; para braços que avançam, usar a profundidade por parte (cada peça do esqueleto 3D já tem z).
- Alternativa só em canvas: renderizar uma "máscara de oclusão" — só os móveis que estão na frente do boneco, em branco, num segundo render — e usar `destination-out` no canvas do boneco. É a "máscara de oclusão inversa".
- Quad na cena: `material.alphaTest = 0.5` (ou descartar alfa < 0.5–0.9 no shader) para gravar profundidade só na silhueta e não ter "caixa invisível" escondendo o fundo; `depthWrite: true`, `transparent: false` para os corpos (só use transparent em efeitos). Ordenar transparentes por distância (`renderOrder`) se houver mais de um.
- Billboard do personagem: girar só no eixo Y (cilíndrico) para o boneco ficar em pé; esférico só para partículas/brilhos. Calcular a posição de oclusão com o plano não inclinado (truque de FPS) evita cortar em paredes.
- Bordas "moles" de partículas e fumaça: soft particles, `alpha *= clamp((sceneDepth - particleDepth)/fadeDist, 0, 1)` com fadeDist 0.1–0.5 m.

### Gaps
- Não achei exemplo mantido de three.js com oclusão de overlay canvas por depth texture; terá de ser montado a partir do exemplo `webgl_depth_texture`.
- Não confirmei como Gen IV fazia o mascaramento (o autor só suspeita).

## 3. Como os jogos misturam 2D e 3D (HD-2D, Paper Mario, Don't Starve, Cult of the Lamb, Guilty Gear Xrd...), billboard, normal map e sombras

### Takeaway
O padrão comum é: sprite chato dentro de cenário 3D real, iluminação dinâmica e pós-processo forte (DoF/tilt-shift, bloom, gradação) aplicados à imagem toda, sombra feita por geometria invisível ou silhueta com alpha test, e normal map para o sprite receber luz. Guilty Gear Xrd faz o caminho inverso (3D que parece 2D) com animação limitada por poses-chave e sombra de cel controlada à mão.

### Cited Findings
- HD-2D (Octopath Traveler, Unreal Engine 4) usa iluminação dinâmica, profundidade de campo e tilt-shift; pós-processo dá o visual de diorama; um ponto de luz faz personagens e objetos projetarem sombra — [Wikipedia, HD-2D](https://en.wikipedia.org/wiki/HD-2D).
- Engenharia reversa (não confirmada pelos devs): Octopath e Live A Live parecem usar formas 3D invisíveis para projetar as sombras dos sprites — [Gaurav De, HD-2D pipeline](https://dev.to/gaurav_de/creating-an-hd-2d-rendering-pipeline-on-dx12-205k).
- No mesmo pipeline: normal map de sprite feito no Laigter, espaço tangente, canal verde invertido; sombra de contato em espaço de tela (marcha de raio até a luz, parâmetros RayLength, MaxSteps, Thickness, com dithering) para tirar o "Peter Panning"; DoF bokeh com 64 amostras em espiral de ângulo áureo (2.39996 rad), com peso por profundidade para o fundo borrado não vazar no sprite nítido; tone mapping ACES (a=2.51, b=0.03, c=2.43, d=0.59, e=0.14) — [Gaurav De](https://dev.to/gaurav_de/creating-an-hd-2d-rendering-pipeline-on-dx12-205k).
- Guilty Gear Xrd (GDC 2015, Junya C. Motomura): jogo 2D refeito em 3D mantendo o charme 2D; animação limitada escolhida pela clareza — [GDC Vault](https://gdcvault.com/play/1022031/GuiltyGearXrd-s-Art-Style-The); [Game Developer](https://gamedeveloper.com/art/see-i-guilty-gear-xrd-i-s-striking-2d-3d-art-deconstructed-at-gdc-2015).
- Xrd: movimento só em poses-chave (sem interpolação 3D), ~40 mil polígonos por personagem, sem normal map, sombra de cel controlada pelos artistas, rosto iluminado para ficar claro — [Game Watch (japonês)](https://game.watch.impress.co.jp/docs/news/20150307_691725.html); 400–600 ossos por personagem para esticar/achatar como 2D — [Famitsu CEDEC 2015](https://www.famitsu.com/news/201508/27087024.html) (traduções do buscador).
- Don't Starve: sem documentação oficial; comunidade descreve sprites 2D chatos renderizados com câmera em perspectiva não ortogonal — [Klei forums](https://kleiforums.com/forums/topic/56775-is-there-a-name-for-the-games-2d-as-3d-animation-style/). Dica não verificada: FOV estreito e esticar o sprite na vertical para compensar o encurtamento — [Godot forum](https://godotforums.org/d/41420-billboarding-with-sprite-3d-with-a-current-camera).
- Cult of the Lamb (Unity): sprites reposicionados para criar estruturas "falso 3D", ângulos de câmera e personagem escolhidos no editor, câmera quase de cima e fixa; iluminação com soluções próprias por causa do 2.5D (sem detalhe técnico) — [Unity blog](https://unity.com/blog/games/recipe-behind-smash-hit-cult-of-the-lamb).
- Jogo de estratégia com billboards (Lavapotion): chão 3D e sprites compartilham um lightmap em tempo real projetado de cima, com sprites de luz renderizados por outra câmera nesse mapa (sombra de nuvem, luz colorida); bloom, vinheta, gradação e DoF; gradação + luz ambiente fazem o dia/noite — [80.lv, Mixing 2D billboards and 3D environments](https://80.lv/articles/mixing-2d-billboards-and-3d-environments-in-a-game/).
- Pokémon B&W recriado: billboard virado para a câmera a cada quadro; câmera inclinada ~45°, FOV vertical 45° — [mjakeman](https://mjakeman.substack.com/p/recreating-the-25d-effect-from-pokemon).
- Paper Mario: relato secundário de rim light feito com uma cópia deslocada da sombra do sprite (fonte fraca) — [Nintenderos, 2026](https://www.nintenderos.com/2026/05/el-primer-paper-mario-usa-este-simple-truco-para-la-iluminacion-y-las-sombras/).
- Normal maps para sprite: Laigter (grátis, código aberto, gera normal, parallax, especular e oclusão, tem linha de comando) — [Laigter docs](https://laigter.readthedocs.io/en/latest/HowTo/normal-map-generation.html); SpriteIlluminator (pago, bevel/emboss pela transparência ou brilho, gerador por IA local) — [CodeAndWeb](https://www.codeandweb.com/spriteilluminator/documentation/effects); Sprite Lamp (pinta o mesmo desenho iluminado de várias direções) — [AlternativeTo, Sprite Lamp](https://alternativeto.net/software/sprite-lamp); Sprite DLight (2014, status atual desconhecido) — [gamedev.net](https://www.gamedev.net/forums/topic/663046-sprite-dlight-instant-normal-maps-for-2d-graphics/5197642/); Unflattener (Python grátis) — [GitHub](https://GitHub.com/dbohdan/unflattener).
- Iluminar sprite com normais de superfície para luz difusa (GDC 2005) — [Game Developer, Interactive 3D lighting in sprites rendering](https://gamedeveloper.com/programming/gdc-2005-proceeding-interactive-3d-lighting-in-sprites-rendering).

### Inferences
- Para o boneco de papel por código, não precisamos de ferramenta de normal map: cada peça (tronco, braço, cabeça) é uma forma conhecida, então o normal pode ser gerado (ex.: "almofada" — normal inclina para fora perto da borda, via distância à borda da silhueta) ou cada peça recebe um normal plano com leve curvatura cilíndrica (braço = cilindro). Como é papel, o mais coerente é luz difusa de 2–3 faixas (cel) em vez de volume suave, como no Xrd.
- Luz no overlay canvas sem shader: para cada peça, calcular `NdotL` com o normal da peça (já existe esqueleto 3D) e a direção da luz principal do mundo; escurecer a peça com uma camada multiplicativa da cor da sombra do ambiente (não preto) e acrescentar um rim light fino (1–3 px) no lado da luz/contraluz.
- Sombra do boneco, em ordem de qualidade/custo: (1) elipse escura pequena só sob o pé (contato, opacidade 0.5–0.7) — já temos; (2) silhueta do boneco achatada e projetada no chão na direção da luz, borrada 2–8 px, opacidade 0.25–0.45, cor = tom escuro do chão; (3) "carta de sombra": o quad do boneco com `castShadow=true` e `customDepthMaterial` com alphaTest, de modo que o shadow map do three.js projeta a silhueta real nos móveis e no chão; (4) cápsulas invisíveis no esqueleto (como o HD-2D suspeito) com `castShadow` e material com `colorWrite=false`.
- Billboard: personagem cilíndrico (só eixo Y), câmera com FOV moderado (30–45°) para não deformar; se a câmera sobe muito, inclinar o quad para a câmera alguns graus ou esticar na vertical em vez de deixá-lo achatado.
- O DoF deve ser o mesmo para boneco e cenário: se o boneco é overlay, borrar o canvas dele com `filter: blur(Npx)` onde N vem do mesmo CoC do passe de lente (`CoC = A·f·|P−z| / (z·(P−f))`) na profundidade do boneco.

### Gaps
- Não consegui ler as entrevistas da Unreal sobre Octopath (HTTP 403); não há confirmação oficial do método de sombra.
- Não pesquisei Hades, Disgaea, Ragnarok Online, Sea of Stars, Triangle Strategy nem Dragon Ball FighterZ por limite de consultas; nada de fonte sobre eles aqui.
- Não achei fonte oficial sobre Paper Mario nem sobre o método da Klei.

## 4. Gestão de cor: sRGB x linear, tone mapping só no 3D, aplicar a mesma gradação nas duas camadas

### Takeaway
O three.js trabalha em Linear-sRGB e converte para a tela no fim; com pós-processo quem faz tone mapping + conversão é o `OutputPass`. Uma camada canvas por cima nunca passa por isso, então fica com contraste, saturação e brancos diferentes. A solução é fazer o boneco entrar antes do `OutputPass` (como textura na cena ou como passe de composição) ou aplicar ao canvas exatamente a mesma curva/LUT.

### Cited Findings
- Espaço de trabalho do three.js é Linear-sRGB; a conversão para a tela é `renderer.outputColorSpace`, e com pós-processo ela exige o `OutputPass` — [three.js manual, Color management](https://threejs.org/manual/en/color-management).
- O `OutputPass` faz tone mapping e conversão de espaço de cor, lendo as configurações do renderer; passes que precisam de entrada sRGB (ex.: FXAA) vêm depois dele — [three.js docs, OutputPass](https://threejs.org/docs/pages/OutputPass.html).
- Conselho antigo (outputColorSpace linear + GammaCorrectionShader) está desatualizado; a dupla conversão (shader já em sRGB + OutputPass) deixa a imagem clara demais — [three.js forum, Color management and post-processing confusion](https://discourse.threejs.org/t/color-management-and-post-processing-confusion-need-help/76144).
- Juntar imagens sem linearizar gera franjas e cores erradas — [Pixar RenderMan](https://renderman.pixar.com/the-grand-tour-compositing).
- Curva ACES ajustada (a=2.51, b=0.03, c=2.43, d=0.59, e=0.14) depois de um multiplicador de exposição — [Gaurav De](https://dev.to/gaurav_de/creating-an-hd-2d-rendering-pipeline-on-dx12-205k).
- Gradação de cor junto com luz/ambiente faz o ciclo dia/noite de billboards e cenário ao mesmo tempo — [80.lv](https://80.lv/articles/mixing-2d-billboards-and-3d-environments-in-a-game/).

### Inferences
- Melhor arquitetura: transformar o canvas do boneco em `THREE.CanvasTexture` (`colorSpace = SRGBColorSpace`) e (a) colocá-lo num quad da cena, ou (b) compô-lo num `ShaderPass` antes do bloom e do `OutputPass` (usando a depth texture para oclusão). Assim o boneco recebe bloom, tone mapping, gradação, vinheta e grão iguais ao cenário.
- Se continuar overlay: as cores do boneco são sRGB "de tela", mas o cenário passou por tone mapping (ACES dessatura e escurece médios). Para casar: aplicar a mesma LUT ao canvas (exportar uma LUT 3D de 33³ fazendo o three.js renderizar uma textura-identidade de cores por todo o pipeline, e aplicar ao canvas com WebGL) ou, mais simples, ajustar a paleta do boneco já "pós-ACES".
- Cuidado com o tone mapping no próprio boneco quando ele vira textura: tone mapping ACES sobre cores chapadas de cartoon tende a apagar o branco puro e saturar menos; usar `toneMapped=false` no material dele e aplicar só a gradação, OU aceitar e corrigir a paleta. Escolher um e manter em todo o vídeo.
- Medir: pegar o preto mais escuro e o branco mais claro do cenário renderizado e garantir que o contorno e o branco dos olhos do boneco não sejam mais escuros/mais claros que eles (regra de níveis de preto/branco da seção 1).

### Gaps
- Não achei referência específica sobre gerar LUT a partir do pipeline do three.js; a técnica de "renderizar a textura-identidade" é prática geral, não verificada aqui.

## 5. Integração de VFX: partículas, brilhos, blending aditivo sobre fundo claro

### Takeaway
Use alfa pré-multiplicado (One, OneMinusSrcAlpha), que deixa fumaça (alpha blend) e fogo (aditivo, alfa = 0) na mesma textura. Aditivo sobre fundo claro estoura para branco e as bordas suaves ficam claras demais; fade precisa levar cor e alfa juntos. Bloom deve ser feito na imagem já composta, não no alfa de cada camada.

### Cited Findings
- Blending alfa padrão dá cores erradas em vários casos; textura pré-multiplicada usa One / OneMinusSrcAlpha — [NVIDIA, Alpha blending: to pre or not to pre](https://developer.nvidia.com/content/alpha-blending-pre-or-not-pre).
- Em pré-multiplicado, aditivo = alfa zero, e o mesmo modo de mistura serve para os dois — [GitHub dtrebilco/PreMulAlpha](https://github.com/dtrebilco/PreMulAlpha); [Wikipedia, Alpha compositing](https://en.wikipedia.org/wiki/Alpha_compositing).
- Sobre fundo claro, bordas de baixo alfa de VFX pré-multiplicado aparecem mais claras; para sumir, levar RGB e alfa a zero juntos — [realtimevfx forum](https://realtimevfx.com/t/im-having-a-hard-time-understanding-how-premultiplied-blend-mode-is-suppose-to-work-in-unity/17552/2) (fórum).
- Bloom calculado em camadas separadas e somado depois sai fraco ou estourado — [libcinder forum](https://discourse.libcinder.org/t/multi-layer-compositing-and-the-use-of-bloom-or-other-transparent-effects/1638).
- Mesmo arquivo pré-multiplicado aparece diferente em programas diferentes conforme a interpretação do alfa — [Adobe community](https://community.adobe.com/t5/premiere-pro-discussions/same-animation-file-w-premultiplied-alpha-renders-differently-in-premiere-pro-than-in-after-effects/m-p/11143764).
- Partículas com depthTest desligado não respeitam a geometria; precisam de fade por profundidade (soft particles) — [three.js forum](https://discourse.threejs.org/t/points-transparent-textures-depth-artifacts-soft-particles/5927).

### Inferences
- Em three.js: `material.premultipliedAlpha = true` + `blending: CustomBlending` com `blendSrc = OneFactor`, `blendDst = OneMinusSrcAlphaFactor`; para o fogo, alfa 0 no shader. No canvas 2D, `'lighter'` é aditivo puro: usar só em fundos escuros ou limitar a intensidade (multiplicar a cor do brilho por 0.3–0.6 em cenas claras) e preferir `'screen'` sobre fundo claro (não passa de branco tão rápido).
- Em cena clara (dia), poder/aura deve ter núcleo branco + halo saturado escuro o suficiente para contrastar, ou um contorno escuro fino; brilho aditivo puro some no céu claro.
- Bloom só uma vez, depois de juntar boneco + cenário + efeitos (por isso vale levar o boneco para dentro do pipeline). Threshold do bloom acima do branco da roupa (ex.: luminância > 0.85–0.9 em LDR, ou só emissivos > 1.0 em HDR) para o boneco de camisa branca não brilhar sem querer.
- Luz do efeito no boneco: quando há um poder brilhante, acender um `PointLight` da mesma cor no mundo e, no boneco, somar a mesma cor no lado virado para o efeito (rim light colorido); isso amarra o efeito aos dois.

### Gaps
- Não achei parâmetros publicados de jogos específicos para threshold/intensidade de bloom; números acima são inferência para testar.
