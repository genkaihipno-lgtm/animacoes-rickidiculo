# Biblioteca procedural e determinística de ações para bonecos 2D (TypeScript + Remotion)

Observação de contexto: o projeto já tem parte disso em `projeto/estudio/src/bonecos/movimento.ts`. Ali já existem: `Pose` parcial, `misturaPose` (blend), `somaPose` (camada aditiva), `Acao = {nome, dur, chaves:[{f,pose,e}]}`, `linhaAcoes` (trechos com `blend`), molas de 2ª ordem em forma fechada (modelo t3ssel8r com f, z, r), `hash` com semente, `andar`/`PASSOS` (passo, bob, lean) e IK de 2 ossos (`ik2`, `ikBraco`). As notas abaixo servem para estender o que já existe, não para começar do zero.

## 1. Formatos de pose-chave e mistura (Spine, Rive, Godot AnimationTree e outros): camadas aditivas, máscaras, blend trees, crossfade, root motion

### Takeaway
Todas as ferramentas usam o mesmo modelo: (a) a animação é dado **sem estado**, ou seja, uma função `(tempo) → valores das propriedades`; (b) há **trilhas/camadas** aplicadas em ordem, cada uma com um **alpha**/peso; (c) existe um modo **substituir** ou **somar** (aditivo); (d) há um **filtro/máscara** por osso; (e) o **crossfade** é um alpha que vai de 0 a 1 durante a duração da mistura; (f) os blend spaces 1D/2D escolhem pesos por um parâmetro e sincronizam a **fase** dos ciclos. Para o Remotion, isso tudo vira uma função pura `pose(f) = combinar(camadas, f)`.

### Cited Findings
- No Spine, as trilhas são numeradas a partir de 0 e aplicadas em ordem crescente, então as mais altas ficam por cima das mais baixas. Um `alpha` numa trilha alta mistura com as de baixo (exemplo da documentação: o alpha de uma animação de mancar na trilha 1 sobe conforme o dano aumenta). — [Spine: Applying Animations](http://esotericsoftware.com/spine-applying-animations)
- O crossfade no Spine usa uma duração de mistura padrão (`setDefaultMix`), uma por par (`setMix(from, to, duration)`) e uma por entrada (`TrackEntry.mixDuration`). O `AnimationStateData` não guarda estado. As "empty animations" não têm timelines e servem para misturar de/para a pose de setup; sem elas, limpar uma trilha deixa o esqueleto parado na pose em que estava. — [Spine: Applying Animations](http://esotericsoftware.com/spine-applying-animations)
- No Spine, Animation e Timeline não têm estado. `Timeline.apply(lastTime, time, events, alpha, blend, direction)` mexe numa propriedade só. `update(delta)` avança o estado e `apply(skeleton)` posa sem mudar o estado. — [Spine: Applying Animations](http://esotericsoftware.com/spine-applying-animations)
- Na API do Spine 4.3, `alpha = 0` aplica o valor de setup ou o atual e `alpha = 1` aplica o da timeline, com interpolação no meio. O enum de origem tem `setup` ("antes da primeira chave usa a pose de setup"), `current` e `first`. O parâmetro `add`, quando verdadeiro, soma os valores da timeline aos valores de setup ou atuais. `Timeline.additive` indica se a timeline aceita modo aditivo. — [Spine API Reference](http://esotericsoftware.com/spine-api-reference) (só li os primeiros 100 mil caracteres. Versões anteriores usam o nome `MixBlend` com setup/first/replace/add, que não confirmei nesta página.)
- No Rive, cada camada do state machine é um grafo próprio de estados e transições, e as camadas tocam ao mesmo tempo (exemplo: andar numa camada, piscar em outra). Quando duas camadas animam a mesma propriedade, **vence a que está mais abaixo na lista**. Se mexem em propriedades diferentes, a ordem não importa. Transições têm condições e "Exit Time". — [Rive: Layers](https://rive.app/docs/editor/state-machine/layers)
- Nós do Godot AnimationTree: Blend2/Blend3 (peso dado pelo usuário), OneShot (toca uma vez, com fade-in e fade-out próprios, e pode ser abortado), TimeSeek, TimeScale (escala 0 pausa e negativa toca ao contrário), Transition (state machine simplificado com tempo de crossfade), BlendSpace1D/2D e StateMachine (transições Immediate, Sync e At End, mais `travel()` com A*). — [Godot: Using AnimationTree](https://docs.godotengine.org/en/stable/tutorials/animation/animation_tree.html)
- Godot: "Blending can use filters to control individually which tracks get blended", que serve para pôr ações da parte de cima do corpo por cima da locomoção (é a máscara). "Xfade Time" e "Xfade Curve" trocam o blend linear por uma curva. — [Godot: Using AnimationTree](https://docs.godotengine.org/en/stable/tutorials/animation/animation_tree.html)
- Sync dos BlendSpaces no Godot: "Cyclic Mutable" escala o tempo das animações para manter a fase alinhada, com o comprimento do ciclo tirado dos pesos ativos. "Cyclic Constant" faz todas completarem um ciclo em exatamente `cyclic_length` segundos. "None" congela as inativas. — [Godot: Using AnimationTree](https://docs.godotengine.org/en/stable/tutorials/animation/animation_tree.html)
- Root motion no Godot: o osso raiz vira a trilha de root motion, o deslocamento é cancelado visualmente (a animação fica no lugar) e é lido como delta (`get_root_motion_position()`) ou acumulado, para mover o corpo. — [Godot: Using AnimationTree](https://docs.godotengine.org/en/stable/tutorials/animation/animation_tree.html)
- Overgrowth/Rosen (reimplementação acadêmica): andar e correr com **4 chaves cada** (pass e reach, esquerda e direita), 1 chave de agachar e 1 de parado, "almost entirely interpolated". Em cada transição a pose atual vira o início da interpolação, o que permite interromper um andar com um agachar em qualquer ponto ou passar devagar do andar para o correr. — [TAMU CSC474: implementação do sistema do Overgrowth](https://people.engr.tamu.edu/sueda/courses/CSC474/2016W/demos/ismithgr/index.html)
- A palestra de Rosen (GDC 2014, Animation Bootcamp, "An Indie Approach to Procedural Animation") trata de "simple procedural techniques to achieve interactive and fluid animations using very few key frames", com exemplos de Overgrowth, Receiver e Black Shades. — [GDC Vault 1020049](https://gdcvault.com/play/1020049/Animation-Bootcamp-An-Indie-Approach); [Game Developer](https://www.gamedeveloper.com/design/video-an-indie-approach-to-procedural-animation)
- Um post de fórum diz que o sistema usava ~13 chaves no total. É fonte secundária e não verificada. — [busca, discussão Unity/Polycount](https://discussions.unity.com/t/an-indie-approach-to-procedural-animation-gdc-video-talk/538228)

### Inferences
- Formato de dado sugerido (é uma síntese das fontes, não de uma ferramenta só):
  ```ts
  type Canal = keyof PaperPose;                 // "lean" | "armL" | ...
  type Chave = { t: number; v: Pose; ease?: Ease };   // t normalizado 0..1 dentro da ação
  type Acao = { nome; dur: (p) => number; chaves: (p) => Chave[]; loop?; eventos?: {t, nome}[]; raiz?: (t,p)=>[x,y] };
  type Camada = { acao: Acao; inicio: number; peso: (f)=>number; modo: "substitui"|"soma"; mascara?: Set<Canal> };
  pose(f) = camadas.reduce((acc, c) => c.modo==="soma"
      ? somaPose(acc, escala(filtra(delta(c,f), c.mascara), c.peso(f)))
      : misturaPose(acc, filtra(amostra(c,f), c.mascara), c.peso(f)), base)
  ```
  Aqui `delta = amostra(acao, t) − amostra(acao, 0)`. Uma camada aditiva guarda a diferença em relação à própria pose de referência, como o modo `add` do Spine.
- Crossfade sem estado: o peso da camada B é `w(f) = ease(clamp((f − fTroca)/dMix, 0, 1))` e a pose é `lerp(A(f), B(f), w)`. Como A e B são funções de f, não é preciso "congelar" a pose de saída. Para imitar o "holdPrevious"/a interrupção do Rosen (partir da pose atual), basta avaliar `A(fTroca)` (a pose congelada no instante da troca) e misturar dela para B. Isso continua puro.
- Ângulos: interpolar pelo caminho mais curto (`d = ((b − a + 540) % 360) − 180`) para o braço não dar a volta inteira.
- Blend space 1D (andar ↔ correr): com o parâmetro `s` (velocidade) entre `s_i` e `s_{i+1}`, o peso é `w = (s − s_i)/(s_{i+1} − s_i)`. A fase é compartilhada: `fase(f) = ∫ frequência(s(f)) df`. Se `s` muda por chaves, a integral pode ser fechada por trechos (soma de trapézios entre chaves), o que mantém a função pura sem acumular estado entre quadros.
- Root motion em 2D: a ação devolve o deslocamento da raiz `raiz(t)`. O mundo soma `x0 + raiz(t)` e o desenho fica "no lugar". É isso que evita o pé escorregando (seção 4).

### Gaps
- Não consegui as páginas de DragonBones nem de Lottie (o Lottie não tem camadas aditivas nem state machine. Isso é conhecimento prévio meu, não verificado nesta pesquisa). Também não consegui a seção de `TrackEntry`/`MixBlend` do Spine 4.x (a página é longa demais), nem os detalhes de blend states 1D/aditivos do Rive.
- Unity Animator (Avatar Masks, camadas Override/Additive) não foi pesquisado diretamente.

## 2. Parametrizar ações (altura do pulo → tempo no ar e agachamento; velocidade → ciclo e inclinação; força → antecipação), molas em forma fechada e arcos balísticos

### Takeaway
A melhor parametrização parte de **metas de design** (altura h, tempo até o topo T, velocidade v) e **deriva** a física em forma fechada: `g = 2h/T²`, `v0 = 2h/T`, `y(t) = v0·t − g·t²/2`. Os movimentos secundários usam molas cuja resposta tem fórmula fechada, avaliável em qualquer quadro (t3ssel8r f/ζ/r, ou a mola criticamente amortecida do Daniel Holden com meia-vida).

### Cited Findings
- Pulo a partir de metas de design: com a altura do pico H e o tempo até o ápice T, a gravidade é `2H/T²` e a velocidade inicial é `2H/T`. Ao soltar o botão, aumenta-se a gravidade. — [gist Geokureli (relações padrão)](https://gist.github.com/Geokureli/ad91c450a356ef4b7597641e8bae741a). A abordagem (projétil, v0 e g calculados pela altura desejada, velocidade x pela distância lateral) é a da palestra de Kyle Pittman, "Building a Better Jump", GDC 2016 — [resumo em blog](https://traversingvirtual.blogspot.com/2024/07/designing-platformer-player-controls.html); [GDC Vault 1023148](https://gdcvault.com/play/1023148/contactUs). Não vi os slides originais.
- Segundo um resumo da palestra de Pittman, a gravidade fica mais forte perto do ápice (em Super Mario Bros. ela triplica). — [resumo em blog](https://traversingvirtual.blogspot.com/2024/07/designing-platformer-player-controls.html) (secundária)
- Mola criticamente amortecida, exata para qualquer dt (Daniel Holden, "Spring-It-On"): `d = 4·ln2/meiaVida`, `y = d/2`, `c = g + 2q/y` (g é o alvo e q a velocidade do alvo), `j0 = x − c`, `j1 = v + y·j0`, `e = exp(−y·dt)`, `x' = e·(j0 + j1·dt) + c`, `v' = e·(v − y·j1·dt)`. Como é a solução analítica, dar dois passos dt1 e dt2 dá o mesmo resultado que um passo dt1+dt2, e o valor futuro pode ser avaliado sem simular os passos do meio. — [The Orange Duck: Spring-It-On](https://theorangeduck.com/page/spring-roll-call)
- Sistema de 2ª ordem de t3ssel8r ("Giving Personality to Procedural Animations using Math"): três controles, a frequência f, o amortecimento ζ e a resposta r. Com r < 0 o movimento recua antes de ir (antecipação) e com r > 1 passa do alvo. O autor integra com Euler semi-implícito, e um espectador mostrou que o Euler totalmente implícito é incondicionalmente estável. — [notas no Patreon](https://www.patreon.com/posts/procedural-video-82487305); [docs VRC second-order dynamics](https://chemicalcrux.github.io/vrc-docs/docs/code/best.crux.animator-dynamics/sources/second-order-dynamics); [Hackaday](https://hackaday.com/2022/06/30/a-math-based-personality-for-games)
- Mapeamento usado no projeto (já implementado em forma fechada por resposta ao degrau): `y + k1·y' + k2·y'' = x + k3·x'`, com `k1 = ζ/(πf)`, `k2 = 1/(2πf)²` e `k3 = r·ζ/(2πf)`. — código local `projeto/estudio/src/bonecos/movimento.ts` (as fontes acima não confirmam explicitamente k1, k2 e k3).
- `spring()` do Remotion: depende só de `frame`, `fps` e `config {mass=1, damping=10, stiffness=100, overshootClamping}`, além de `durationInFrames` (estica a curva para durar exatamente N quadros), `delay` e `reverse`. A ordem de aplicação é duration → reverse → delay. — [Remotion: spring()](https://www.remotion.dev/docs/spring)
- Velocidade → passada: em velocidade baixa, o Softimage recomenda passada de cerca de metade do normal, porque um ciclo normal em câmera lenta parece "andar na água". — [Autodesk Softimage: Controlling the Stride](https://download.autodesk.com/global/docs/softimage2013/en_us/userguide/files/GUID-533150CD-B20F-4E36-9351-9FEC0F91C740.htm)

### Inferences (fórmulas para implementar; dedução minha, a partir de física básica e das fontes acima)
- **Pulo parametrizado por h (m) e T (s)**: `g = 2h/T²`, `v0 = 2h/T`, tempo no ar `= 2T` (ou `T + √(2h/g_queda)` se a queda tiver gravidade maior, ex.: `g_queda = 2g`, que dá a sensação de "peso"). Com g real (9,8 m/s²) se fixa a física e se deriva `T = √(2h/g)`: um pulo de 0,5 m leva T ≈ 0,32 s, ou seja, ~19 quadros no ar a 30 fps. A posição é `y(t) = v0·t − ½g·t²`, o x é `x0 + vx·t` e `vx = distância/(tempo no ar)`. Tudo é função de t, sem estado.
- **Agachamento proporcional à altura**: profundidade `= k·h` (limitada pelo joelho), com antecipação `ta ≈ 0,15–0,3 s`. O impulso tem que sair dessa compressão: o centro de massa sobe a distância `dAg` com aceleração `a = v0²/(2·dAg)`. Com dAg pequeno, a aceleração fica irreal. Use isso como validação: `a/g` acima de ~3–4 parece "super-força" (bom para superpoder, ruim para gente comum).
- **Pouso**: compressão espelhada (`k_pouso·v_impacto`) e mola com `ζ ≈ 0,5` no quadril para o "rebote". O impacto aciona as camadas de efeito (poeira, tremor de tela) no quadro exato do toque, `t = 2T`.
- **Velocidade → ciclo**: período `P = passada/velocidade`, com a passada crescendo menos que linearmente (ex.: `passada = L0·(v/v0)^0.5`, limitada). Inclinação `lean = k·v + k2·aceleração` (inclina mais ao arrancar). O bob vertical tem amplitude crescente com v e 2 picos por ciclo (um por passo).
- **Força → antecipação**: profundidade da antecipação `= base + k·força`, duração `= base + k'·força`, e no lugar dos ease-in a mola com `r < 0` (o "antecipa" do projeto, r = −1,5).
- **Molas sem estado em Remotion**: avaliar pela resposta ao degrau somada nas chaves (superposição, válida porque o sistema é linear), ou pela solução de Holden aplicada em trechos entre chaves. Nunca guardar `x` e `v` de um quadro para o outro.

### Gaps
- Não achei transcrição da palestra do Rosen: não sei confirmar como ele trata pulo (trajetória, poses por velocidade vertical), IK de pés nem molas. As ideias "pose do pulo escolhida pela velocidade vertical" e "spring-damper no corpo" aparecem só em comentário de fórum.
- Não confirmei nos slides originais as fórmulas exatas de Pittman.

## 3. Camadas de efeito como funções do tempo (linhas de velocidade, afterimages, poeira, onda de choque, brilho, tremor de tela por trauma, hit-stop)

### Takeaway
Cada efeito é `efeito(f, evento) → desenho`, disparado por eventos com quadro fixo. O tremor de tela de Eiserloh segue `deslocamento = max · trauma^2 · ruído(t·velocidade + semente_do_eixo)`, com o trauma decaindo linearmente. Em vez de "acumular" o trauma, ele é calculado em forma fechada como soma dos impactos passados menos o decaimento. O hit-stop é um remapeamento do tempo (o "relógio da ação" para por N quadros).

### Cited Findings
- A palestra é "Math for Game Programmers: Juicing Your Cameras With Math", de Squirrel Eiserloh (GDC 2016). Trata de enquadramento, movimento suavizado, tremor e split-screen dinâmico. — [GDC Vault 1023146](https://gdcvault.com/play/1023146/Math-for-Game-Programmers-Juicing)
- Implementação de referência (exemplo do Bevy, que diz seguir a palestra): o trauma vai de 0 a 1 e cada impacto soma 0,4. O decaimento é de 0,5/s (do máximo a zero em 2 s). `shake = trauma^2`. Ruído Perlin 1D em [−1, 1] com entrada `tempo × 20`, deslocado +0 (rotação), +100 (x) e +200 (y) por canal. Máximos: 10° de rotação e 20 px de translação. `offset = ruído × shake × max`. A transformação original é restaurada a cada quadro, para o tremor não entrar na lógica. — [Bevy: 2D screen shake](https://bevy.org/examples/camera/2d-screen-shake/)
- Elevar o trauma ao quadrado faz impactos leves quase não tremerem (0,2² = 0,04) e fortes tremerem muito (0,9² = 0,81). O Godot Recipes usa o expoente `trauma_power` entre 2 e 3. — [Godot Recipes: Screen Shake](https://kidscancode.org/godot_recipes/3.x/2d/screen_shake/); [GameJuice: screen shake guide](https://gamejuice.pages.dev/articles/screen-shake-guide)
- Usar ruído suave (Perlin) em vez de aleatório puro é um dos pontos que mais fazem diferença no tremor. — comentário sobre a palestra (secundário), via [busca](https://gdcvault.com/play/1023146/Math-for-Game-Programmers-Juicing)
- Hit-stop (hitlag, freeze frames): o impacto dura 1 quadro (~16 ms a 60 fps), curto demais para o olho entender, e o hit-stop estica esse instante por alguns quadros. Golpes leves levam poucos quadros e pesados levam mais. Acima de ~20 quadros, começa a parecer travamento. Recomenda-se congelar só o atacante e o alvo, mantendo interface e som andando. — [GameJuice: hit-stop](https://gamejuice.pages.dev/articles/hit-stop-frame-trick); [Uhiyama Lab: Godot hitstop](https://uhiyama-lab.com/en/notes/godot/hit-feedback-hitstop/); [SmashWiki: Hitlag](https://ssbwiki.com/Hitlag)
- Um estudo acadêmico aponta hit-stop, coerência do som e controle de câmera como fatores fortes na sensação de impacto. — [arXiv 2208.06155](https://arxiv.org/abs/2208.06155)
- "Juice it or lose it" (Jonasson e Purho, 2012) mostra a adição de camadas de juice uma de cada vez (partículas, tremor, som, animação). "The art of screenshake" é de Jan Willem Nijman (Vlambeer). — [GameJuice: Juice it or lose it](https://gamejuice.pages.dev/articles/juice-it-or-lose-it-lessons); [Wikipedia: Game feel](https://www.wikipedia.org/wiki/Game_feel)

### Inferences (fórmulas para canvas, deduzidas)
- **Trauma sem estado**: com impactos `{f_i, a_i}`, `trauma(f) = clamp(Σ_{f_i ≤ f} a_i − decaimento·(f − f_i)/fps …)`. Forma fechada exata: percorrer os impactos em ordem, `T = max(0, T − dec·Δt) + a_i`, limitado a 1, e no fim `T = max(0, T − dec·(f − f_último)/fps)`. Isso percorre a lista de eventos (curta), não os quadros, e por isso é puro. Tremor: `dx = 20·T²·perlin(seed+100 + t·20)` e `rot = 10°·T²·perlin(seed + t·20)`. Para retrato 1080×1920, usar max ~1–2% da largura.
- **Hit-stop como remapeamento de tempo**: `tAcao(f) = f − Σ_i clamp(f − fHit_i, 0, n_i)`, ou seja, a ação fica parada em `fHit` por `n_i` quadros. Câmera, partículas e tremor continuam no `f` real. Valores sugeridos a 30 fps: leve 2–3, médio 4–6, pesado 8–10 (convertidos da referência de ~20 quadros a 60 fps como limite).
- **Afterimages/rastro**: desenhar a pose em `tAcao(f − k·Δ)`, com k = 1..N (ex.: Δ = 2 quadros, N = 3–4), alpha `= a0·(1 − k/(N+1))` e tinta chapada/aditiva. Como a pose é função pura, o passado é só reavaliar, sem buffer. Só aparece quando a velocidade do quadril passa de um limiar: `|p(f) − p(f−1)|·fps > v_min`.
- **Linhas de velocidade**: N linhas com `hash(i+seed)` para a posição perpendicular, comprimento ∝ velocidade e sentido contrário ao movimento. Cada linha tem vida `(f − f_nasc_i) mod L`, com alpha `sin(π·vida/L)`.
- **Poeira**: no quadro de contato `fc`, M partículas com ângulo `θ_i = π·(0,1 + 0,8·hash(i))` (para cima e para os lados), `v_i`, posição `p0 + v_i·τ·e^(−k·τ)` (atrito em forma fechada: `x(τ) = v/k·(1 − e^(−kτ))`), raio `r0 + g·τ`, alpha `(1 − τ/vida)²`, com `τ = (f − fc)/fps`.
- **Onda de choque**: anel com raio `R(τ) = Rmax·easeOutCubic(τ/dur)`, espessura `w0·(1 − τ/dur)` e alpha `(1 − τ/dur)`. Opcionalmente um segundo anel atrasado 3 quadros.
- **Brilho**: `ctx.shadowBlur = b0·(0,8 + 0,2·sin(2π·t·1,5))` ou `globalCompositeOperation = "lighter"` com gradiente radial. O pulso é função de t.
- **Ordem das camadas no desenho**: fundo → poeira/onda atrás → rastro → boneco → brilho → linhas de velocidade → (câmera com tremor aplicada ao grupo do mundo, nunca às legendas e à assinatura, conforme as regras 8 a 10 do dono).

### Gaps
- Não consegui os slides do Eiserloh. A fórmula trauma² com ruído vem de reimplementações que citam a palestra (Bevy, Godot Recipes), não do material original. Também não achei números verificados de hit-stop do Street Fighter.
- Não achei fonte específica para afterimage/onion-skin em engines. As fórmulas acima são dedução minha.

## 4. Validação: contato do pé (sem escorregar), contato com o chão, limites das juntas, centro de massa sobre o apoio

### Takeaway
A validação pode ser feita por testes automáticos que avaliam a pose em todos os quadros (dá para fazer porque ela é pura): (1) nos quadros de apoio, o pé no mundo fica parado dentro de uma tolerância proporcional ao tamanho do pé; (2) o pé nunca fica abaixo do chão nem flutua no apoio; (3) os ângulos ficam dentro de faixas por junta; (4) a projeção do centro de massa fica entre os pés (ou o boneco está no ar, ou o desequilíbrio é intencional).

### Cited Findings
- O 3ds Max Biped considera o pé plantado quando ele fica dentro de uma tolerância, a "Extraction Tolerance", expressa como **percentual do comprimento do pé**. — [Autodesk 3ds Max: Sliding Footsteps](https://help.autodesk.com/cloudhelp/2015/ENU/3DSMax/files/GUID-E0AE6FF5-F992-45D9-A559-E4B798084986.htm)
- As fases do passo são apoio (stance), saída do calcanhar, balanço (swing) e toque do calcanhar, e a lógica de travar o pé se apoia nelas. — [ETH Zurich: step phases](https://research-collection.ethz.ch/bitstream/handle/20.500.11850/72438/eth-7376-01.pdf?sequence=1)
- O root motion do Godot separa o deslocamento da raiz e o usa para mover o personagem, o que é a base para o pé não escorregar quando a animação já tem deslocamento. — [Godot: Using AnimationTree](https://docs.godotengine.org/en/stable/tutorials/animation/animation_tree.html)
- O comportamento de velocidade × passada é diferente: velocidade e passada afetam as juntas de forma distinta (a velocidade mexe em todas, a passada só em algumas). — [PLOS ONE via PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC6541024)

### Inferences (verificações propostas)
- **Velocidade de deslocamento casada com o ciclo**: durante o apoio, o pé se move para trás em relação ao quadril na velocidade `v_pé = passada/(P·fração_apoio)`. Sem escorregar, `v_corpo = v_pé`. Em vez de escolher v e P separados, derive `P = passada/v` (ou ajuste a velocidade de reprodução `= v_desejada/(passada/P_clip)`, método padrão de engine que não confirmei em fonte).
- **Pé travado por IK**: no apoio, o alvo do pé é um ponto fixo do mundo (`xPlant = x do pé no quadro de toque`) e a IK de 2 ossos (`ik2` já existe) resolve o joelho. A perna é limitada a `L1 + L2 − ε` para não esticar demais. É o mesmo padrão de "Sliding Footsteps".
- **Teste automático (rodar em node, sem render)**: para f de 0 a N, calcular as posições do mundo dos tornozelos; nos quadros marcados como apoio, `|Δx| < 0,05·comprimento_do_pé` e `|y − chão| < 2 px`; fora do apoio, `y ≤ chão` (nunca abaixo); `ombro ∈ [−60°, 190°]`, `cotovelo ∈ [0°, 150°]` de um lado só e `joelho ∈ [0, 1]` sem hiperextensão; CM `= Σ m_i·c_i/Σ m_i` (massas segmentares aproximadas: tronco ~50%, cabeça ~8%, cada braço ~5%, cada perna ~16%; valores de antropometria que não verifiquei nesta pesquisa), com `x_CM ∈ [min(xpés) − margem, max(xpés) + margem]` quando os dois pés estão no chão. Falhas viram um relatório por quadro, que entra na regra 13 do dono (revisar antes de enviar).
- **Atravessar móveis** (regra 11): caixas de colisão (AABB) dos objetos da cena e checagem dos pontos de mão, pé e quadril contra elas em todos os quadros.
- **Física plausível no pulo**: confirmar que a aceleração do impulso `v0²/(2·dAg)` ≤ ~3g para pessoas comuns e que o tempo no ar bate com `2·√(2h/g)` (com g real, se a cena pede realismo, conforme a regra 17).

### Gaps
- Não achei fontes de jogos ou papers específicos de retargeting de movimento para 2D nem de foot-locking em 2D. A tabela de massas segmentares e os limites de ângulo não foram verificados com uma fonte de antropometria (Winter/Dempster) nesta pesquisa.

## 5. Determinismo (ruído com semente, sem estado acumulado, molas em forma fechada)

### Takeaway
O Remotion renderiza em várias threads e abre a página várias vezes, então cada quadro tem de sair igual em qualquer ordem. Por isso: `random(seed)` em vez de `Math.random()`, molas em forma fechada (ou simuladas a partir do quadro 0 de forma idêntica, como o `spring()`), e efeitos/eventos guardados como listas de quadros fixos, nunca como estado mutável.

### Cited Findings
- O `random(seed)` do Remotion é determinístico: "If the seed is the same, the output is always the same". O `Math.random()` gera aviso de ESLint porque o Remotion renderiza em várias threads e abre a página várias vezes, e o valor "will not be the same across multiple threads". `random(null)` dá aleatoriedade real, só quando ela é desejada. — [Remotion: random()](https://www.remotion.dev/docs/random)
- O `spring()` do Remotion recebe o `frame` e o `fps` e devolve um valor só a partir deles e da config. — [Remotion: spring()](https://www.remotion.dev/docs/spring)
- A solução fechada da mola criticamente amortecida é exata e independente da forma como o tempo é dividido, então pode ser avaliada em qualquer instante futuro sem simular os passos intermediários. — [The Orange Duck: Spring-It-On](https://theorangeduck.com/page/spring-roll-call)
- A integração por Euler (como no t3ssel8r original) depende do dt e pode instabilizar. O Euler implícito é estável. — [notas t3ssel8r no Patreon](https://www.patreon.com/posts/procedural-video-82487305)
- No Bevy, a transformação original é restaurada a cada quadro antes de aplicar o tremor, ou seja, o tremor é uma camada pura por cima e não muda o estado. — [Bevy: 2D screen shake](https://bevy.org/examples/camera/2d-screen-shake/)

### Inferences
- **Regras de ouro**: (1) toda função recebe `f` (e parâmetros) e devolve um valor, sem `let` fora da função mudando entre quadros; (2) caches (`Map`) são permitidos só como memoização de uma função pura (como `cabeloAuto` já faz); (3) eventos (impactos, contatos, gatilhos de poderes) ficam numa lista declarativa `[{f, tipo, força, pos}]` e todos os efeitos leem dela; (4) ruído = `hash(i, seed)` mais interpolação suave (value noise ou Perlin com tabela gerada por `random(seed)`), com seeds diferentes por canal (+0, +100, +200, como no Bevy); (5) "seguir um alvo contínuo" com mola: amostrar o alvo numa janela finita antes de f (como `seguir` com passo de 2 quadros e janela de 90 quadros) ou usar a superposição das respostas ao degrau. As duas são puras, e a janela é aceitável porque a mola esquece o passado exponencialmente (com ζ = 0,3 e f = 2 Hz, o envelope `e^(−ζωt)` cai para ~1% em ~1,2 s, cerca de 37 quadros; a janela de 90 quadros sobra).
- O `hash` atual com `Math.sin(n·127,1 + 311,7)·43758,5453` é determinístico no mesmo motor, mas `sin` pode variar no último bit entre plataformas. Para garantir o mesmo resultado entre máquinas, um hash inteiro (ex.: `Math.imul` no estilo PCG/xorshift ou mulberry32) é mais seguro. Isso é conhecimento geral que não verifiquei em fonte nesta pesquisa.
- Os testes de validação da seção 4 só são possíveis porque tudo é puro: dá para avaliar `pose(f)` para f qualquer em node, sem renderizar.

### Gaps
- A documentação do Remotion não usa as palavras "função pura do quadro". A exigência vem da justificativa do `random()` (várias threads e várias aberturas da página). Não li a página de "flickering"/"determinism" do Remotion, caso exista.
