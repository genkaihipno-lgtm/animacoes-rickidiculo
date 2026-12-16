# Motion design 2.5D: paralaxe, projeção de câmera e multiplano (aplicado ao three.js + Remotion, 9:16, 60 fps)

> Notas de pesquisa de 15/12/2026. Cada fato tem fonte. As fórmulas da seção "Inferências" vêm da geometria da câmera em perspectiva, não de uma fonte, e estão marcadas assim. Onde nenhuma fonte deu número, isso está em "Lacunas".

## 1. Animação com paralaxe: cortar camadas, preencher o que fica escondido, distância em Z, compensação de escala, quanto mover a câmera

### Resumo
A paralaxe funciona porque o que está perto anda mais rápido na tela que o que está longe. No AE se faz assim: empurra a frente para perto da câmera e reduz a escala, empurra o fundo para longe e aumenta a escala. As fontes práticas não dão uma "distância segura". Elas mandam começar com movimento pequeno e aumentar até aparecer um defeito (buraco, fundo esticado, recorte de papelão), depois voltar um pouco. Com a geometria dá para calcular tudo isso no código (veja as Inferências).

### Fontes e o que dizem
- O tutorial oficial da Adobe ("Animate a picture") diz que a paralaxe depende de uma distância adequada entre as camadas 3D no eixo Z. Os passos: empurrar a camada da frente para perto da câmera e voltar a escala ao tamanho normal; mandar o fundo para longe e aumentar a escala; usar uma camada de câmera para refazer a tomada original. — [Adobe HelpX, animate picture](https://helpx.adobe.com/si/after-effects/how-to/animate-picture.html) (resumo da busca; a página deu 403 quando tentei abrir)
- Número aproximado de um tutorial: aumentar a escala da frente em uns 20% ao longo da animação e a do fundo só uns 5 a 10%. — [Envato Tuts+, Instagram story com paralaxe](https://photography.tutsplus.com/tutorials/how-to-make-a-parallax-motion-instagram-story-using-a-photo-in-after-effects--cms-40572)
- Se for preciso escalar muito, faça a composição 3D maior que a 2D para não perder qualidade. — [Creative COW](https://creativecow.net/?p=246481)
- Use só os planos que a tomada precisa (frente, herói, fundo e camadas extras exatas, se for o caso). Mais camadas não dão mais profundidade sozinhas. — [Cliprise, fluxo de paralaxe com uma foto](https://www.cliprise.app/learn/guides/best-practices/single-photo-parallax-video-workflow)
- Não comece de uma distância "segura" já decidida em números. Comece com pouco movimento, aumente aos poucos, pare quando aparecer buraco, fundo repetido, textura esticada, perspectiva falsa ou mudança de silhueta, e volte até o defeito sumir no tamanho final. Compare o começo, o meio e o fim com a imagem original. — [Cliprise](https://www.cliprise.app/learn/guides/best-practices/single-photo-parallax-video-workflow)
- Para preencher o que fica escondido, faça uma lista de cada área revelada: o que a revela, o que se sabe dela e que tratamento é permitido. Parede lisa se reconstrói esticando a textura além da borda visível, o bastante para o movimento e o enquadramento planejados. Reconstrua o fundo antes de mexer no herói e confira os padrões repetidos em resolução cheia. Não invente rótulos, rostos escondidos ou lados de objetos. — [Cliprise](https://www.cliprise.app/learn/guides/best-practices/single-photo-parallax-video-workflow)
- Ordem de conserto: 1) fundo faltando e geometria quebrada; 2) sombras de contato e sobreposições; 3) bordas da máscara, granulação e suavidade. — [Cliprise](https://www.cliprise.app/learn/guides/best-practices/single-photo-parallax-video-workflow)
- Na animação japonesa, a paralaxe dentro de uma camada é pequena perto da diferença entre camadas. Em "Stink Bomb", a tomada do tanque usa três velocidades: frente (cerca, estrada, árvores próximas) em cels com perspectiva correta, árvores do meio pintadas deslizando e o vale ao fundo mais devagar. A paralaxe é uma pista do movimento da câmera, não uma simulação exata. — [canmom, Backgrounds](https://canmom.art/animation/backgrounds)

### Inferências (geometria da câmera, conta minha)
- **Altura visível a uma distância d** numa `PerspectiveCamera` com fov vertical φ: `H(d) = 2·d·tan(φ/2)`. Para uma camada encher a tela 9:16 a uma distância d: altura do plano = `H(d)·overscan` e largura = altura·9/16.
- **Compensação de escala (equivalente ao "empurra e reduz" do AE):** uma arte feita para ocupar a tela a uma distância D₀, se for para a distância d, recebe escala `s = d / D₀`. Assim ela fica do mesmo tamanho aparente no quadro inicial. No three.js: `plano.scale.setScalar(d / D0)`.
- **Quanto cada camada anda na tela** quando a câmera anda de lado (truck) uma distância t: `Δpx = t / d · (alturaPx / (2·tan(φ/2)))`. A diferença entre duas camadas é proporcional a `t·(1/d_frente − 1/d_fundo)`. Ela é o que dá a sensação de profundidade e também é **a largura de área escondida que aparece atrás da borda da camada da frente**. Pinte o fundo limpo (clean plate) pelo menos essa largura além da borda, mais uns 10% de folga.
- **Espaçamento em Z:** como a paralaxe depende de 1/d, espaçar as camadas em progressão geométrica (ex.: 4, 6, 10, 20 unidades da câmera) dá passos de profundidade parecidos à vista. Espaço linear (4, 8, 12, 16) junta tudo no fundo. Fundo "infinito" (céu, montanhas) pode ficar muito longe ou preso à câmera, com movimento mínimo.
- **Overscan:** cada camada precisa de margem igual ao maior deslocamento dela na tela durante o movimento (fórmula acima) mais a folga. Para a frente, calcule; para um push-in (dolly para frente), a margem extra é menor porque a imagem cresce.
- **Movimentos que mantêm a ilusão:** truck lateral pequeno, push-in lento (dolly para frente), pedestal (subir ou descer) pequeno. **Os que revelam o truque:** órbita grande (as camadas viram cartões finos de perfil, o efeito "teatro de papel"), dolly lateral grande (aparecem as bordas e os buracos), e zoom puro de lente (muda o FOV sem paralaxe nenhuma, parece só ampliar a foto). Uma regra prática: o ângulo entre a câmera e a normal de cada cartão deve ficar pequeno. Nenhuma fonte deu o número; veja as Lacunas.

### Lacunas
- Não achei fonte com número de "quantos graus de órbita" ou "quantos % de truck" antes de quebrar a ilusão; a fonte mais prática (Cliprise) recusa dar número de propósito. Medir no próprio render.
- Os números de escala (20% / 5–10%) são de um tutorial só, para um caso de Instagram.

## 2. Projeção de câmera (camera mapping): técnica, quanto a câmera pode andar, áreas escondidas e como fazer no three.js

### Resumo
Projeta-se uma pintura a partir de uma "câmera projetora" sobre uma geometria simples (cubos, planos, um terreno grosseiro). Enquanto a câmera de cena estiver perto da projetora, tudo parece a pintura. Quando ela se afasta, aparecem esticamentos (faces quase paralelas aos raios da projeção) e buracos (o que estava atrás de algo). As soluções conhecidas são: modelar só o que está perto, pintar o que fica escondido (à mão ou com inpainting) e projetar de novo com uma segunda câmera para remendar, usando máscaras com borda suave. No three.js se faz com um shader que usa as matrizes da câmera projetora (ou com a biblioteca `three-projected-material`).

### Fontes e o que dizem
- O limite é a paralaxe. "Não dá para mover muito antes de a ilusão quebrar"; se a câmera andar demais, muitos elementos mudam de perspectiva. Elementos distantes têm só problemas pequenos de perspectiva, então só a geometria próxima precisa ser modelada de verdade. — [resumo da busca: VFX Voice / Shoot First / Creative Bloq](https://www.shootfirst.art/matte-painting); [Creative Bloq, extend a set with 3D matte painting](https://www.creativebloq.com/audiovisual/extend-set-matte-painting-41411297)
- O "Digital Matte Painting Handbook" recomenda achar um único quadro que cubra toda a geometria e todo o movimento da câmera (a pintura é feita para esse quadro). — [O'Reilly, The Digital Matte Painting Handbook, cap. 8](https://www.oreilly.com/library/view/the-digital-matte/9781118078044/c08-anchor-1.xhtml) (só a prévia)
- Faces que não ficam de frente para a câmera podem esticar a textura por causa do encurtamento da perspectiva. Todo pedaço da imagem que aparece no quadro precisa de geometria embaixo, senão sai uma área preta. — [yelzkizi, Camera Mapping in Blender](https://yelzkizi.org/camera-mapping-blender-powerful-3d-projection-guide/)
- No Maya se remendam as áreas esticadas projetando com outra câmera, com máscaras alfa nas bordas. No Blender, a sugestão é usar mais modificadores de projeção sobre as partes esticadas da malha. — [lista bf-committers do Blender, 2009](https://lists.blender.org/pipermail/bf-committers/2009-November/025099.html)
- Quando a câmera se move, a frente revela áreas que a foto nunca mostrou e é preciso "inventar pixels" ali; o autor usa inpainting de IA generativa. — [BlenderNation, 2023](https://www.blendernation.com/2023/06/12/using-ai-to-fill-in-the-holes-behind-objects-for-camera-projection/)
- **three.js (Codrops):** um ShaderMaterial em que o vertex shader multiplica a posição pela `projectionMatrix` e pela `viewMatrix` da câmera projetora (uniforms) e passa `vTexCoords`. No fragment: `uv = (vTexCoords.xy / vTexCoords.w) * 0.5 + 0.5`. Para não projetar no verso, compara-se a normal com a direção até a projetora (produto escalar). Uma função `project(mesh)` guarda `savedModelMatrix = mesh.matrixWorld` como um "instantâneo", e a textura fica grudada mesmo se o objeto se mover. Limitações: não trata a luz (precisa somar no fragment) e fica lento com muitos objetos. — [Codrops, Playing with Texture Projection in Three.js](https://tympanus.net/codrops/2020/01/07/playing-with-texture-projection-in-three-js/)
- A biblioteca pronta `three-projected-material` cria `new ProjectedMaterial({ camera, texture, textureScale })` e depois `material.project(mesh)`. — [GitHub marcofugaro/three-projected-material](https://github.com/marcofugaro/three-projected-material); [npm @lume/three-projected-material](https://www.npmjs.com/package/%40lume%2Fthree-projected-material)
- A projeção de textura é a base do shadow mapping. — [Wikipedia, Projective texture mapping](https://en.wikipedia.org/wiki/Projective_texture_mapping); tutorial em WebGL puro: [WebGL Fundamentals, planar and perspective projection mapping](https://webglfundamentals.org/webgl/lessons/webgl-planar-projection-mapping.html)

### Inferências (conta minha)
- **Medida prática do esticamento:** para cada ponto, o ângulo entre o raio da câmera projetora e o raio da câmera de cena. Com ângulo 0 não há erro. Quanto maior, mais a geometria errada aparece. Uma regra possível no código: medir o ângulo no centro do assunto principal e limitar o caminho da câmera para não passar de uns 10 a 15°. **Este número é palpite, não tem fonte**; validar no render.
- **Fazer no fragment shader:** (a) descartar ou trocar de projetora quando `uv` sai de [0,1] ou `w < 0` (atrás da projetora); (b) quando `dot(normal, dirProjetora)` for pequeno (face rasante), misturar com uma segunda projeção ou com uma textura de preenchimento; (c) para áreas escondidas, usar um **shadow map da projetora**: se o ponto não é visível dela, usar a pintura de remendo (segunda câmera ou clean plate).
- **Fluxo no projeto:** pintar a arte no quadro da câmera projetora, montar caixas e planos grosseiros no mundo, projetar, animar a câmera de cena perto do caminho da projetora (push-in e pequeno truck) e criar uma segunda pintura só para as áreas reveladas.

### Lacunas
- Nenhuma fonte deu um número de quanto a câmera pode se afastar da projetora; o artigo do VFX Voice que prometia "uma boa regra" saiu cortado na busca.
- Não confirmei se o código da Codrops (2020) roda sem mudanças no three.js atual.

## 3. Multiplano da Disney, "harmony" do anime e o deslize de fundo; limites do efeito Ken Burns

### Resumo
O multiplano da Disney punha até 7 camadas de vidro pintado a distâncias diferentes de uma câmera vertical. Assim a frente andava mais rápido que o fundo e a lua ficava do mesmo tamanho num travelling, coisa que o desenho em um plano só não conseguia. No anime, o fundo é muitas vezes uma imagem longa que desliza (o que está longe distorce pouco), dividida em poucas camadas de velocidades diferentes. O "harmony" (cel harmony / "postcard memory") é um quadro parado pintado como fundo, usado para dar peso a um momento. O Ken Burns não tem número de velocidade nas fontes: é lento e a duração da imagem define o ritmo.

### Fontes e o que dizem
- O multiplano da Disney de 1937 usava até sete camadas de arte pintadas a óleo em vidro, com uma câmera vertical móvel. Às vezes se usava uma câmera horizontal sobre trilhos para movimentos mais largos. Operá-lo podia exigir até uma dúzia de técnicos. — [Wikipedia, Multiplane camera](https://en.wikipedia.org/wiki/Multiplane_camera)
- Problema que ele resolveu: o desenho tradicional não conseguia um travelling convincente que mantivesse a perspectiva, como uma lua de tamanho constante ao fundo. — [Wikipedia](https://en.wikipedia.org/wiki/Multiplane_camera)
- Ub Iwerks fez uma versão em 1933, com peças de um Chevrolet velho. A "câmera multiplano digital" do sistema CAPS tornou a física obsoleta; "A Pequena Sereia" (1989) foi o último filme da Disney com a câmera física. — [Wikipedia](https://en.wikipedia.org/wiki/Multiplane_camera)
- O cel comum punha tudo num plano só, e quando a câmera se mexia tudo andava na mesma velocidade. O multiplano se inspirou no teatro (recortes em camadas diante de um pano de fundo). — [PetaPixel, 2025](https://petapixel.com/2025/04/04/how-disneys-multiplane-camera-achieved-the-illusion-of-depth); [No Film School](https://nofilmschool.com/disney-multiplane-camera)
- Os educadores do Walt Disney Family Museum têm um guia do multiplano. — [WDFM Educator Guide (PDF)](https://www.waltdisney.org/sites/default/files/WDFMMultiplaneEducatorGuide.pdf) (não abri)
- No anime, o fundo é muitas vezes uma imagem 2D só, recortada no quadro e movida, sem refazer a perspectiva a cada quadro. Objetos distantes distorcem pouco, então "uma caixa pintada que desliza" convence. Árvores redondas mudam pouco de perfil e podem deslizar em fila. A sombra é a principal pista do ângulo de visão, e o fundo pode deixá-la de fora. O público tolera imperfeição em tomadas curtas quando a atenção está na frente. Num pan, se o começo e o fim estiverem em perspectiva correta, o olho aceita a emenda; um pan rápido esconde a junção de duas perspectivas. — [canmom, Backgrounds](https://canmom.art/animation/backgrounds)
- Para uma órbita de 360° várias vezes, servem fundos esféricos tipo environment map. — [canmom](https://canmom.art/animation/backgrounds)
- O manual de layout da Disney descrevia cels de pan de 2, 3 ou mais "fields" (uma arte num papel ou cel comprido). Deslizar cels virou técnica padrão de economia na TV dos anos 1950 e 60. — [resumo da busca: Cartoon Research](https://cartoonresearch.com/?p=57731)
- **Harmony:** o termo técnico desse tipo de quadro é "Harmony Cel"; o diretor Osamu Dezaki chamava de "Postcard Memory". O cel inteiro é pintado pelo departamento de arte (normalmente em guache, como um fundo), e não pelo de cor. Serve para economizar e para destacar momentos dramáticos. Só era possível na era da fotografia de cel; as tentativas digitais deram resultados mistos. — [TV Tropes, Pastel-Chalked Freeze Frame](https://TVTropes.org/pmwiki/pmwiki.php/Main/PastelChalkedFreezeFrame); [Scarecrow Video](https://scarecrowvideo.org/posts/anime-spotlight-distinctive-art-direction)
- **Ken Burns:** empurrões lentos ou deslizes pela imagem. Quanto mais tempo a imagem fica na tela, mais lento o zoom; encurtar o tempo deixa o zoom mais forte. O padrão do Premiere para imagem parada é 5 s. A Adobe sugere conferir os movimentos em velocidade dobrada. Zoom-in serve para examinar um detalhe, pan para seguir uma relação no espaço e zoom-out para devolver o contexto; deixe a imagem parada quando o movimento atrapalhar a leitura. Um zoom simples só empurra a imagem inteira e não separa frente de fundo. — [Descript](https://help.descript.com/effects-animations-transitions/ken-burns-animation); [Animoto](https://animoto.com/blog/how-to-news/ken-burns-effect-zoom-video); [Adobe Premiere, Ken Burns](https://www.adobe.com/learn/premiere-pro/web/ken-burns-effect); [CapCut](https://www.capcut.com/create/ken-burns-effect-educational-images); [Cliprise](https://www.cliprise.app/learn/guides/best-practices/single-photo-parallax-video-workflow)

### Inferências
- O multiplano é exatamente o que o three.js faz de graça: planos em Z diferentes diante de uma `PerspectiveCamera`. A "lua de tamanho constante" se faz prendendo o plano do céu à câmera (filho da câmera, ou `position` copiada da câmera a cada quadro) ou pondo-o muito longe.
- O "harmony" pode virar um efeito de código: congelar os bonecos num quadro-chave, aplicar sobre eles um shader de pintura (textura de guache, hachura, contorno pintado) e segurar 1 a 2 s com um push-in lento. Isso conversa com a regra 19 do canal: a pausa deve ter câmera andando, nunca quadro morto.
- Deslize de fundo em luta ou corrida: 3 camadas (frente rápida com motion blur, meio, fundo quase parado), como a tomada do tanque de "Stink Bomb".

### Lacunas
- Não achei as distâncias físicas entre os vidros do multiplano nem as velocidades relativas usadas.
- Não achei números de velocidade para o Ken Burns nem para os pans de anime (ex.: px por quadro).

## 4. Câmera 3D no After Effects (profundidade de campo, rig com null, easing e graph editor, motion blur e ângulo do obturador) e o equivalente em código

### Resumo
O rig padrão do AE é a câmera filha de um null (ou dois nulls: um para órbita, outro para altura), e se anima o null, não a câmera. A profundidade de campo vem de abertura e distância de foco. O motion blur padrão é obturador de 180° com fase de −90° (centrado no quadro). No código isso vira: grupos (`THREE.Group`) como nulls, curvas de easing por propriedade, DOF por pós-processo (BokehPass) e o `<CameraMotionBlur>` do Remotion ou o acúmulo de subquadros.

### Fontes e o que dizem
- Adobe: criar a câmera (Layer > New > Camera) de um nó, com Enable Depth of Field desligado de início; escolher o null como pai no menu Parent & Link. — [Adobe, Camera animation](https://www.adobe.com/learn/after-effects/web/camera-animation)
- Para orbitar, anime a rotação do null: ela gira a câmera "na ponta de um bastão", sempre à mesma distância. Rig mais flexível: câmera → null 1 → null 2; o null 2 faz a órbita e o null 1 a altura. Alinhe antes o null com o Point of Interest da câmera. — [resumo da busca: ProVideo Coalition](https://www.provideocoalition.com/camera-control-1/amp/); [LinkedIn Learning, orbit null](https://www.lynda.com/After-Effects-tutorials/Creating-orbit-null-scripts/774919/5025428-4.html)
- Profundidade de campo no AE: Enable Depth of Field, depois Aperture, F-Stop e Blur Level. Quanto maior a abertura, mais rasa a área em foco. O desfoque padrão é fraco; aumente o Blur Level se precisar. — [School of Motion, Cameras in After Effects](https://www.schoolofmotion.com/blog/cameras-after-effects)
- Motion blur: o padrão é obturador de 180° e fase de −90°. A fase é sempre −50% do ângulo, então o obturador abre 90° antes do momento do quadro e fecha 90° depois, e o rastro fica centrado no objeto. Se aumentar o ângulo, mantenha a fase em −metade. — [Adobe Community](https://community.adobe.com/t5/after-effects-discussions/why-is-it-blur/m-p/15402674); [Manual do After Effects](https://www.manualsdir.com/manuals/753844/adobe-after-effects.html?page=231)
- Remotion `<CameraMotionBlur>`: `shutterAngle` padrão 180 (mais fps = menos rastro com o mesmo ângulo) e `samples` padrão 10 (recomendado 5 a 10). Renderiza o conteúdo em vários tempos e faz a média. Os filhos precisam de posição absoluta (`<AbsoluteFill>`). É "destrutivo para as cores": use poucos samples e confira. Mais samples = render mais lento. — [Remotion docs, CameraMotionBlur](https://www.remotion.dev/docs/motion-blur/camera-motion-blur)
- Curvas de easing de referência (design de interface): Material antigo "standard" `cubic-bezier(0.4, 0, 0.2, 1)`, desacelerar `(0, 0, 0.2, 1)`, acelerar `(0.4, 0, 1, 1)`. Material 3 "emphasized decelerate" `(0.05, 0.7, 0.1, 1)` e "emphasized accelerate" `(0.3, 0, 0.8, 0.15)`. O `(0.2, 0, 0, 1)` aparece com nomes trocados entre as fontes. Exemplos de duração: 300 ms (standard) e 650 ms (emphasized). — [gist com a especificação Material antiga](https://gist.github.com/lucasdidthis/7380cc63968554fd79a010a789d69f09); [Material customization](https://material.io/design/motion/customization.html); [Material 1, Duration & easing](https://m1.material.io/motion/duration-easing.html)

### Inferências (equivalente em código)
- **Rig com nulls no three.js:** `alvo (Group) → braçoOrbita (Group, rotation.y = órbita) → braçoAltura (Group, rotation.x = inclinação) → camera (position.z = distância)`. Animar cada nível com a sua curva. Para tremor de mão, somar um ruído baixo (1 a 3 cm de amplitude) num grupo à parte, para não estragar as curvas principais.
- **DOF:** `BokehPass` (three/examples) com `focus` = distância até o personagem e `aperture` pequena; ou fazer um desfoque por camada (cada cartão com blur pré-calculado conforme a distância do foco), que é barato e combina com a GPU Intel. Mantenha em foco o personagem e o texto; desfoque leve só na frente e no fundo distante.
- **Ângulo do obturador a 60 fps:** exposição = `(ângulo/360)/fps`. 180° a 60 fps = 1/120 s. Isso dá **metade do rastro** de 180° a 30 fps. Para o "peso" de cinema (24 fps a 180° = 1/48 s), dá para usar ~360° a 60 fps no movimento rápido, mas o normal é 180°. Fazendo à mão: renderizar N subquadros em `t ± (ângulo/720)/fps` e tirar a média, que é o que o CameraMotionBlur faz.
- **Graph editor no código:** escrever a câmera como curvas (`interpolate` do Remotion com `Easing.bezier(...)`) e nunca linear; para movimento de câmera longo, `bezier(0.45, 0, 0.55, 1)` ou `(0.65, 0, 0.35, 1)` (ease in-out). Antecipação: recuo pequeno (2 a 5% do trajeto) antes de um push-in rápido. Chegada: overshoot leve com mola amortecida (`spring` do Remotion com damping alto) ou ease-out longo. Estes valores são escolha minha, não vêm de fonte.

### Lacunas
- Não achei valores de f-stop "recomendados" para 2.5D nas fontes abertas; a School of Motion só diz que o padrão é fraco.
- O School of Motion e o Ben Marriott ensinam o graph editor em vídeo; não achei os números em texto.

## 5. Princípios de motion design para vídeo de internet: easing, antecipação, hierarquia, tipografia e zonas seguras do 9:16

### Resumo
As zonas seguras variam com o app, o aparelho e o tamanho da legenda; as fontes discordam nos pixels. O consenso conservador é uma área central de uns 900×1400 px em 1080×1920, com a margem de baixo maior (25 a 35%) e os botões à direita. Texto em 1 a 2 linhas curtas, quebradas pelo sentido, com placa, sombra ou contorno.

### Fontes e o que dizem
- O TikTok tem botões à direita e legenda, som e navegação embaixo; Shop e anúncios podem pedir mais espaço embaixo. Margens de trabalho: topo ~15% (~288 px), base 25–35% (~480–672 px), laterais 10–15% (~108–162 px). Não são especificação oficial. Legendas em 1 a 2 linhas curtas, quebradas pelo sentido. Teste a palavra mais larga e a legenda mais comprida no estado mais esticado da animação. Proteja com placa, sombra, contorno ou caixa opaca. Reescreva em vez de diminuir a letra até ficar ilegível. — [Reap, short-form safe zones](https://reap.video/blog/short-form-video-safe-zones)
- As fontes não batem: uma dá 900×1492 central no TikTok (topo de 108 px bloqueado); outra 240 px no topo, 660 px embaixo e 120 px de cada lado, com os botões ocupando 300 px à direita a partir de 840 px de altura; outra 880×1220. Reels: 900×1400 central, ou topo 210, base 310, direita 84. Shorts: horizontal entre 0 e 984 e vertical entre 120 e 1620. A margem de baixo é a mais inconsistente. Os guias oficiais da Meta, Google e TikTok são para anúncios e não são regra permanente; nomes longos de áudio aumentam a interface de baixo. — [resumo da busca: AdaptlyPost](https://adaptlypost.com/blog/social-media-safe-zones-2026-complete-guide); [PostPlanify](https://postplanify.com/blog/social-media-safe-zones-2026-complete-guide)
- O Remotion tem um elemento pronto de sobreposição das zonas seguras para conferir no estúdio. — [Remotion, social safe zones](https://www.remotion.dev/elements/overlays/social-safe-zones/)
- Duração e curva de referência (interface): 300 ms standard e 650 ms emphasized; curvas na seção 4. — [Material customization](https://material.io/design/motion/customization.html)

### Inferências
- A regra 8 do canal (texto entre 10% e 62% da altura, ou seja 192 a 1190 px) é **mais rígida** que todas as fontes, então continua valendo. Acrescente: nada importante nos ~120–160 px da direita a partir de ~840 px de altura (botões).
- **Hierarquia de movimento:** uma coisa principal anda por vez (câmera OU texto OU personagem em destaque); o resto chega antes ou depois (escalonar de 3 a 6 quadros a 60 fps entre elementos). A câmera não faz um movimento forte enquanto um texto novo está entrando.
- **Texto cinético legível:** entrada de 200 a 400 ms com ease-out, e ficar parado o tempo de leitura (cerca de 3 palavras por segundo, mais 0,5 s). Nunca girar ou zoomar o texto enquanto ele precisa ser lido. A legenda é uma camada 2D por cima, presa à tela, nunca no mundo 3D com paralaxe. Isso cumpre a regra 9 (não ficar em cima da demonstração).

### Lacunas
- Não achei fonte com tamanho mínimo de letra em px para 9:16; a Reap só diz para conferir no celular.
- O tempo de leitura (3 palavras/s) é um valor comum de legendagem, mas não procurei fonte nesta rodada.

## 6. Erros que deixam o 2.5D com cara de barato

### Resumo
Os principais são: recorte de papelão (camadas longe demais ou movimento que contradiz a perspectiva da arte), auréola na borda da máscara, buraco atrás da frente, fundo esticado, camadas na velocidade errada (ou todas iguais), desfoque demais como "remédio", zoom em vez de dolly e câmera em velocidade constante.

### Fontes e o que dizem
- Personagem com cara de papelão: reduzir a separação, suavizar só as bordas certas da máscara e conferir se o movimento combina com a perspectiva da imagem. Mais desfoque não resolve. — [Cliprise](https://www.cliprise.app/learn/guides/best-practices/single-photo-parallax-video-workflow)
- Máscara que parece limpa no quadro parado mostra auréola, cabelo cortado ou um fio do fundo antigo quando as camadas se mexem: conferir em movimento, sobre fundo claro e escuro. — [Cliprise](https://www.cliprise.app/learn/guides/best-practices/single-photo-parallax-video-workflow)
- Fundo que estica: refazer o plate ou mover menos. Texto que entorta: manter o texto fora da cena gerada. Superfícies transparentes ou que refletem: mover menos ou aceitar um tratamento plano. — [Cliprise](https://www.cliprise.app/learn/guides/best-practices/single-photo-parallax-video-workflow)
- Um zoom simples só empurra a imagem toda e não separa frente de fundo. — [Cliprise](https://www.cliprise.app/learn/guides/best-practices/single-photo-parallax-video-workflow)
- No desenho em um plano só, tudo anda na mesma velocidade quando a câmera se mexe (o problema que o multiplano resolveu). — [PetaPixel](https://petapixel.com/2025/04/04/how-disneys-multiplane-camera-achieved-the-illusion-of-depth)
- Sombras são a principal pista do ângulo; uma sombra pintada na camada denuncia o ângulo errado quando a câmera gira. — [canmom](https://canmom.art/animation/backgrounds)
- Projeção sem geometria embaixo dá área preta; face rasante estica. — [yelzkizi](https://yelzkizi.org/camera-mapping-blender-powerful-3d-projection-guide/)

### Inferências (checklist para o código)
- **Auréola:** usar alfa pré-multiplicado (`premultipliedAlpha`) ou `alphaTest` com borda de 1 a 2 px "dilatada" (as cores da borda estendidas para fora); sem isso, a filtragem bilinear puxa o preto ou o branco do fundo transparente.
- **Contato:** pôr uma sombra de contato (plano escuro com gradiente) embaixo de cada cartão que toca o chão; sem ela o boneco flutua.
- **Cartão visto de lado:** limitar a órbita ou girar o cartão para olhar a câmera (billboard só no eixo Y). O boneco 2.5D do canal já tem esqueleto 3D; manter o mesmo cuidado nos cenários 2D.
- **Velocidade constante:** toda câmera com ease-in-out e, nos movimentos longos, um "assentar" no fim; nada linear, a não ser um drift bem lento de fundo.
- **Conferência:** medir no render o deslocamento máximo entre camadas e verificar o começo, o meio e o fim (Cliprise) e os quadros seguidos, como já pede a regra 19.

### Lacunas
- Não achei texto do School of Motion, Video Copilot, Ben Marriott ou Jake in Motion com listas de erros e números; eles ensinam isso principalmente em vídeo.
