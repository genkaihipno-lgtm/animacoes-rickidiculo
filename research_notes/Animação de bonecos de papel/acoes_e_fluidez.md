# Ações do corpo, ciclos e fluidez para bonecos de papel recortado animados por código (30 fps)

> Escopo: biblioteca de ações reutilizável para um rig 2.5D de papel (turn -1..1, ombro/cotovelo por braço, abertura de pernas + joelho, lean, head tilt, lift, hip bob, expressão, olhar, piscar, respirar), poses calculadas por frame em TypeScript (canvas/three.js + Remotion a 30 fps).
> Conversão usada nestas notas: Richard Williams conta "frame" como 1/24 s; para 30 fps, multiplicar por 1,25 (12 → 15, 16 → 20, 8 → 10, 6 → 7,5, 4 → 5).
> Itens em "Cited Findings" têm fonte. Valores de prática que eu deduzi (sem fonte direta) estão em "Inferences" e são marcados como tal.

## 1. Locomoção (andar, correr, andar na ponta dos pés, escada, trote): frames por passo, poses-chave, bob, braços, passada e pé travado no chão

### Takeaway
A tabela de Williams (frames por passo a 24 fps) é a régua: 12 = andar natural (2 passos/s), 16 = passeio, 8 = corrida lenta/andar "cartoon", 6 = corrida, 4 = corrida muito rápida. A 30 fps isso vira 15 / 20 / 10 / 7-8 / 5 frames por passo. Cada passo = contato → baixo (down) → passagem → alto (up) → contato; braços opostos às pernas, com o balanço maior no "down". O pé travado se resolve guiando a fase do ciclo pela distância percorrida (não pelo tempo).

### Cited Findings
- Tabela de Williams (The Animator's Survival Kit, p. 109, a 24 fps): 4 frames = corrida muito rápida (6 passos/s); 6 = corrida ou andar muito rápido (4/s); 8 = corrida lenta ou andar "cartoon" (3/s); 12 = andar enérgico, "de negócios", natural (2/s); 16 = passeio, mais tranquilo (~2/3 s por passo); 20 = idoso ou cansado (quase 1 s por passo); 24 = passo lento (1/s). Williams diz que as pessoas andam "em 12" ("tempo de marcha", meio segundo por passo), e que 16 ou 8 são mais fáceis de dividir em terços. — [Resumo do Survival Kit (blog)](https://s184753.blogspot.com/2019/01/more-research-animators-survival-kit.html); [Week 8 – Walk and Run (UAL)](https://advancedandexperimentalanimationunit.myblog.arts.ac.uk/2022/03/14/week-8-walk-and-run-animation-cycle/)
- Ordem das poses no passo: contato, passagem, baixo, alto, contato (Williams), com alturas da cabeça/quadril: mais baixa no "down", mais alta no "up"; a passagem fica um pouco acima do contato. O balanço dos braços é máximo no "down", e os braços vão opostos às pernas. — [Resumo do Survival Kit](https://s184753.blogspot.com/2019/01/more-research-animators-survival-kit.html)
- O "contact method" de Williams: cada passo começa e termina no contato, 8 poses por ciclo (2 passos). Layout típico de um passo de 12 frames: contato/down nos frames 4 e 16, passagem 7 e 19, up 10 e 22; o contato oposto é feito no frame 13 espelhando a pose. — [Pluralsight: Walk Cycle in Blender](https://www.pluralsight.com/blog/tutorials/walk-cycle-animation-in-blender); [UW CSE 459 Walk Cycle](https://courses.cs.washington.edu/courses/cse459/19au/assignments/assignment_5/index.html)
- Pé plantado: a posição do pé no mundo deve ficar constante do contato até a passagem (fase de apoio). — [cursa.app: contacts, passing, extremes](https://cursa.app/en/page/character-animation-starter-kit-building-a-walk-cycle-with-contacts-passing-and-extremes)
- Humor pelo timing: alongar contato e down e encurtar passagem e up deixa o andar triste. — [cursa.app](https://cursa.app/en/page/character-animation-starter-kit-building-a-walk-cycle-with-contacts-passing-and-extremes)
- Biomecânica real: velocidade = comprimento do passo × cadência. Cadência auto-escolhida ≈ 100 passos/min; um estudo deu 96 / 112 / 126 passos/min com passos de 0,59 / 0,71 / 0,84 m para lento / preferido / rápido (ou seja, para andar mais rápido a pessoa aumenta as duas coisas, principalmente a cadência). Passada (stride) = 2 passos. — [Ardestani 2016, UCL](https://discovery.ucl.ac.uk/id/eprint/1519837/1/Ardestani%202016%20From%20normal%20to%20fast%20walking.pdf); [Springer IJBNPA 2019](https://link.springer.com/article/10.1186/s12966-019-0769-6)
- 112 passos/min ≈ 16 frames por passo a 30 fps; 100 passos/min = 18 frames; 126 passos/min ≈ 14 frames (cálculo: 1800 / cadência). — derivado de [Ardestani 2016](https://discovery.ucl.ac.uk/id/eprint/1519837/1/Ardestani%202016%20From%20normal%20to%20fast%20walking.pdf)

### Inferences
- **Tabela prática a 30 fps (dedução, converte Williams × 1,25):**
  | Ação | frames/passo | ciclo (2 passos) | bob vertical (fração da altura do boneco) | balanço do ombro | joelho máx. |
  |---|---|---|---|---|---|
  | Andar normal | 15-16 | 30-32 | 1,5-2,5% | ±20-30° | 25-35° |
  | Passeio/cansado | 20-25 | 40-50 | 1-1,5% | ±10-15° | 20° |
  | Andar "cartoon"/apressado | 10 | 20 | 3-4% | ±35-45° | 40° |
  | Trote (jog) | 8-10 | 16-20 | 3-5% (fase aérea) | ±40-60°, cotovelo ~80-90° fixo | 60-80° |
  | Corrida | 6-8 | 12-16 | 4-6% | ±50-70°, cotovelo 90° | 90°+ |
  | Ponta dos pés (sneak) | 20-30 | 40-60 | 0,5-1% + agachado (lift -5%) | braços altos, mãos à frente do peito, pouca oscilação | 40-50° permanente |
  Os números de bob/ângulo/joelho são estimativas de prática, não vieram de fonte com número.
- **Fórmulas de pose (dedução)** com fase φ ∈ [0,1) por ciclo de 2 passos (φ=0 contato do pé esquerdo à frente):
  - `legSpread = A·cos(2πφ)` (máximo no contato, zero na passagem).
  - `lift = -B·cos(4πφ - deslocamento)`: duas oscilações por ciclo; o mínimo cai no "down" (~1/4 do passo depois do contato) e o máximo no "up" (~3/4). Use `deslocamento ≈ 2π·0,25` para atrasar o mínimo do contato para o down.
  - `shoulderL = -C·cos(2πφ)`, `shoulderR = +C·cos(2πφ)` (contralateral: braço esquerdo para frente quando a perna direita está à frente). Cotovelo com atraso de 2-3 frames (follow-through) e dobra maior no balanço para frente.
  - `hipBob` e `lean` pequenos em fase com o lift; no trote/corrida, lean para frente de 5-15°.
- **Pé travado (sem patinar):** guie a fase pela distância, não pelo frame: `φ = (distânciaPercorrida / (2·comprimentoDoPasso)) mod 1`. Assim, se o boneco desacelera, as pernas desaceleram juntas. Para um corte de papel visto de lado, o comprimento do passo na tela = (deslocamento do pé da frente até o de trás no contato) ≈ 2·A·comprimentoDaPerna·sin(ângulo). Calibre `comprimentoDoPasso` de forma que, na fase de apoio, `posiçãoDoPéNoMundo = x_corpo + offsetDoPé(φ)` fique constante (testável: derivada ≈ 0 na fase de apoio).
- **Escada (dedução):** subindo, mesmo ciclo do andar porém mais lento (18-22 frames/passo), lift sobe em degraus de altura do espelho por passo com ease-in-out entre contatos; joelho da perna que sobe 60-80°, lean para frente 5-10°, uma mão pode seguir o corrimão (braço sem balanço). Descendo: 15-18 frames/passo, corpo cai no "down" (pouso amortecido com 2-3 frames de joelho dobrando), lean levemente para trás.
- **Viradas de corpo (turn -1..1):** girar o turn em 6-10 frames com ease-in-out e a cabeça liderando 2-3 frames antes (ver seção 3).

### Gaps
- Não encontrei a tabela de corrida de Williams com números de bob ou ângulo de braço; os valores de amplitude acima são deduções de prática.
- Não encontrei fontes com números para sneak/tiptoe e escada (frames por degrau, altura de bob). Precisa de teste visual.
- Detalhes do "stride wheel" do Overgrowth (fase guiada por distância) não foram confirmados em fonte primária: a técnica de fase por distância acima é dedução.

## 2. Ações do dia a dia: tempos (frames), poses-chave, antecipação e acomodação

### Takeaway
Não achei fontes confiáveis com números de frames para cada ação cotidiana (sentar, pegar objeto, abrir porta, digitar etc.). A estrutura que vale para todas é: antecipação → ação → overshoot → acomodação (settle), com a ação principal curta e as pontas mais longas. As durações abaixo são deduções de prática para 30 fps, ancoradas nos poucos números com fonte (piscar, olhar).

### Cited Findings
- Piscar: 100-150 ms (UCL) ou 100-400 ms (Harvard BioNumbers); estudo de câmera rápida mediu ~1/3 s num adulto; outro artigo cita 150-500 ms com ~50 ms de olho totalmente fechado. — [Wikipedia: Blink](https://en.wikipedia.org/wiki/Blink); [Kwon et al. 2013, J. R. Soc. Interface](https://discovery-pp.ucl.ac.uk/1396599/1/J._R._Soc._Interface-2013-Kwon-.pdf)
- Frequência de piscar: ~10/min no laboratório, 3-4/min lendo, 16-20/min em adultos em outras medições; um estudo de 2008 achou 19/min (mulheres) vs 11/min (homens). — [Wikipedia: Blink](https://en.wikipedia.org/wiki/Blink); [PubMed 18565090](https://pubmed.ncbi.nlm.nih.gov/18565090/)
- Olhar: 2-3 fixações por segundo ao examinar o ambiente, ou 3-4 sacadas/s na maioria das tarefas; fixação média de ~240 ms em visualização livre (quartis ~100-300 ms). Microsacadas: 1-2/s. — [Scientific Reports 2022](https://www.nature.com/articles/s41598-022-10605-1.pdf); [PMC9033846](https://pmc.ncbi.nlm.nih.gov/articles/PMC9033846)

### Inferences
- **Conversão para o rig (dedução):** piscar = 4-6 frames (fecha em 2, 1 frame fechado, abre em 2-3: a abertura é mais lenta que o fechamento); intervalo aleatório de 60-150 frames (2-5 s) em diálogo, até 300 frames quando o personagem lê/concentra; 10-15% das vezes piscar duplo. Piscar junto com cada virada grande de cabeça/olhar.
- **Olhar (dedução):** num personagem de desenho, 2-4 sacadas/s fica nervoso demais; use uma troca de alvo a cada 0,5-2 s (15-60 frames), cada sacada em 1-2 frames (salto quase instantâneo) e, se quiser vida, micro-movimento de ±1-2 px a cada 10-20 frames. Olhos lideram, cabeça segue 2-4 frames depois (seção 3).
- **Tabela de ações (todas dedução de prática, 30 fps; A = antecipação, Aç = ação, S = acomodação):**
  | Ação | Poses-chave | A | Aç | S | Observações |
  |---|---|---|---|---|---|
  | Sentar | em pé → olha p/ trás/abaixa a cabeça → quadril vai p/ trás com lean à frente 20-30° → toca o assento → endireita | 4-6 | 12-18 | 6-10 | lift desce com ease-in-out; quique de 1-2% no contato |
  | Levantar | sentado → lean à frente 25-35° (nariz sobre os pés) → empurra → em pé → endireita | 6-10 | 10-15 | 6-8 | sem o lean prévio parece "puxado por fio" |
  | Agachar e pegar objeto | olha o objeto → dobra joelhos/lean → mão desce → segura (hold 3-4) → sobe | 4-6 | 10-14 desce + 10-14 sobe | 4-6 | objeto pesado: subida 1,5-2× mais lenta e lean maior |
  | Abrir porta | mão no trinco (6-8) → gira trinco (4-6) → puxa/empurra porta (10-20) → passa | 3-4 | 20-30 total | 4 | porta com ease-out; corpo recua ao puxar |
  | Digitar | mãos baixas, cotovelos ~90°; dedos/mãos alternando | — | ciclo de 3-6 frames por "batida", com ruído | — | papel: alterne 2-3 poses de mão "em dois" (a cada 2 frames); cabeça quase parada, olhar na tela |
  | Usar celular | traz o celular ao peito (8-12) → cabeça inclina 15-25° p/ baixo → polegar em batidas de 4-6 frames | 3 | 8-12 | 4-6 | luz da tela no rosto ajuda a ler a ação |
  | Apontar | recolhe o braço (antecipação) → estica rápido → overshoot 5-10° → volta | 3-5 | 3-5 | 6-10 | o rápido-depois-segura é o que dá ênfase |
  | Cruzar braços | ombros sobem levemente → braços cruzam | 2-4 | 8-12 | 4-6 | terminar com um "assentar" do peito (respiração) |
  | Coçar a cabeça | mão sobe (8-10) → 3-5 coçadas de 3-4 frames → desce | 2 | 20-30 | 6 | cabeça inclina 10° para o lado da mão |
  | Dar de ombros (shrug) | ombros sobem + cotovelos abrem + mãos viram p/ cima + sobrancelhas sobem | 2-3 (leve descida) | 5-8 subida | hold 8-15, desce 8-10 | cabeça inclina 5-10° |
  | Acenar | braço sobe (6-8) → 2-4 vaivéns de 6-8 frames (±20-30° no antebraço) → desce | 2-3 | 6-8 por vaivém | 6-8 | mão atrasa 1-2 frames do antebraço |
  | Susto (startle) | hold neutro → antecipação mínima (0-2) → pulo/recuo em 2-4 frames (lift +5-10%, braços abertos, olhos arregalados) → hold 6-12 → acomodação lenta 10-20 | 0-2 | 2-4 | 15-30 | rapidez é o que vende o susto; pode ter 1 frame de "stretch" |
  | Risada | ciclo de "ha" a cada 5-8 frames (ombros/cabeça sacodem ±3-5°), corpo dobra à frente/para trás | 3-4 | 30-60 | 8-12 | amplitude decai no final |
  | Suspiro | inspira (peito/ombros sobem, 10-15) → hold 3-6 → expira (ombros caem abaixo do neutro, 15-25) → acomoda | — | 30-45 total | 6-10 | olhar desce/fecha meio olho |
  | Sim com a cabeça (nod) | cabeça desce primeiro (rápido) e volta (mais lento); 2-3 repetições de 8-10 frames, amplitude 8-15° caindo | 1-2 | 8-10 cada | 4-6 | |
  | Não com a cabeça (shake) | turn/rotação lateral ±10-20°; 2-4 repetições de 8-12 frames, amplitude caindo | 1-2 | 8-12 cada | 4-6 | no papel, use o parâmetro turn em ±0,15-0,3 |
- Regra geral (dedução): antecipação ≈ 1/3 a 1/2 da duração da ação principal em ações "pensadas" (levantar, pegar); quase zero em reações (susto). A acomodação ≈ 1 a 2× a ação em finais calmos.

### Gaps
- Nenhuma fonte confiável encontrada com frames por ação cotidiana (Survival Kit tem seções de "takes", peso e diálogo, mas não consegui acessar os números diretamente). Toda a tabela acima é dedução e deve ser testada no render.

## 3. Os 12 princípios em números: antecipação, easing, overlap/follow-through, arcos, peso, squash/stretch, holds, "em dois"

### Takeaway
Não achei fonte primária com razões numéricas para os 12 princípios; os números úteis vêm das ferramentas (mix de 0,1-0,6 s no Spine, transição 0,2 s no Rive) e da matemática de molas (meia-vida, frequência/amortecimento). Para código, o que funciona: easing cúbico/sine para ida e volta, atrasos em cascata de 1-4 frames para cabeça/mãos/cabelo, molas de 2ª ordem para overshoot e "pose congelada viva" (moving hold) com respiração somada.

### Cited Findings
- A versão "contact method" de Williams e a ordem de alturas (contato > down < passagem < up) mostram que o peso aparece no "down": o corpo afunda logo depois do pé tocar o chão. — [Resumo do Survival Kit](https://s184753.blogspot.com/2019/01/more-research-animators-survival-kit.html)
- Mudar só o timing (manter contato/down mais longos) muda a emoção (andar triste), ou seja, o espaçamento é parte da atuação. — [cursa.app](https://cursa.app/en/page/character-animation-starter-kit-building-a-walk-cycle-with-contacts-passing-and-extremes)
- Second-order dynamics (t3ssel8r, "Giving Personality to Procedural Animations using Math"): sistema `y + k1·y' + k2·y'' = x + k3·x'` com `k1 = z/(π f)`, `k2 = 1/(2π f)²`, `k3 = r·z/(2π f)`. f = frequência natural (rapidez da resposta, Hz), z (ζ) = amortecimento (0 = vibra para sempre, 0<z<1 oscila e assenta, ≥1 sem overshoot), r = resposta inicial (0 = começa devagar, 1 = imediato, >1 = passa do ponto/overshoot, <0 = antecipação, "vai para trás antes"). Atualização: `y += dt·yd; yd += dt·(x + k3·xd − y − k1·yd)/k2_stable` com `k2_stable = max(k2, dt²/2 + dt·k1/2, dt·k1)` para não explodir com dt grande. — [Gist Andicraft (port do código do vídeo)](https://gist.github.com/Andicraft/ab605dda924a0321e755abf8f573ebd7); [docs chemicalcrux (descrição F/Z/R)](https://chemicalcrux.github.io/vrc-docs/docs/code/best.crux.animator-dynamics/sources/second-order-dynamics); [Hackaday 2022](https://hackaday.com/2022/06/30/a-math-based-personality-for-games)
- r negativo produz antecipação automática (o sistema anda para trás antes de ir), e r > 1 produz overshoot. — [chemicalcrux docs](https://chemicalcrux.github.io/vrc-docs/docs/code/best.crux.animator-dynamics/sources/second-order-dynamics)
- Euler semi-implícito é o usado no vídeo; Euler totalmente implícito é incondicionalmente estável para essa equação. — [recapio (resumo do vídeo)](https://recapio.com/digest/giving-personality-to-procedural-animations-using-math-by-t3ssel8r)
- Nada confirmado sobre South Park animar "em dois"; não achei fonte. — ver Gaps.

### Inferences
- **Easing (dedução, padrão da indústria):** poses-chave com `easeInOutSine` ou `easeInOutCubic`; saídas de antecipação com `easeInQuad`/`Cubic` (acelera), chegadas com `easeOutCubic`/`easeOutBack` (overshoot de 5-10%). Movimentos mecânicos (porta, celular) com `easeOutQuart`. Evitar linear exceto em ciclos guiados por seno.
- **Overlap/follow-through em cascata (dedução):** quadril/tronco lidera → ombro +1 frame → cotovelo +1-2 → mão +2-3; cabeça +2-3 frames depois do tronco nas ações de corpo, mas **olhos → cabeça → corpo** nas mudanças de atenção (olhos 0, cabeça +2-4, tronco +4-8). Cabelo/acessórios: mola com f≈2-3 Hz, z≈0,3-0,5. Implementação simples: `param_mão(t) = param_cotovelo(t − atraso)`, ou cada parte como mola 2ª ordem seguindo a anterior.
- **Valores de partida (dedução) para a mola f, z, r:**
  - Cabeça seguindo o tronco: f=3, z=0,7, r=0.
  - Mão/antebraço: f=4, z=0,5, r=1,5 (pequeno overshoot).
  - Cabelo, rabo, antena, papel solto: f=2, z=0,3, r=0.
  - Câmera seguindo personagem: f=1, z=1, r=0 (sem overshoot).
  - "Snappy" cartum (aceno, apontar): f=5, z=0,4, r=2.
  - Reação com antecipação automática: r = −0,5 a −1.
- **Squash/stretch em papel (dedução):** papel recortado não deforma; limitar a 3-8% de escala não-uniforme (preservando área: sx = 1/sy) no corpo inteiro e só em 1-2 frames de impacto/susto. Fora isso, usar a troca de pose/peça (ex.: boca/olhos) como "squash" visual.
- **Arcos (dedução):** como o rig é por ângulos (FK), mãos e cabeça já andam em arcos; evitar interpolar posições x/y diretamente de pontos — interpolar ângulos.
- **Moving hold (dedução):** nunca congelar totalmente: em holds > 12 frames, manter respiração + 1-2% de deriva da pose (ex.: lean 0→1° ao longo do hold) + piscar.
- **"Em dois" para visual de recorte (dedução):** calcular a pose em `floor(frame/2)*2` (ou "em três" para stop-motion) **só no corpo**, mantendo câmera, partículas e movimento de deslocamento em "uns" (senão a câmera trepida). Ações rápidas (susto, impacto) podem ir em uns por 2-4 frames para não perder o pico.

### Gaps
- Não encontrei fonte com razões numéricas oficiais de antecipação (ex.: "1/3 da ação"), limites de squash para papel ou atrasos de overlap em frames. Tudo acima marcado como dedução.
- Não encontrei os valores exatos de f/z/r usados nos exemplos do vídeo do t3ssel8r (precisa assistir ao vídeo).

## 4. Transições entre ações e camadas aditivas: crossfade, inertialization, molas críticas, respiração, peso, piscar

### Takeaway
Duas boas opções em código: (1) crossfade de parâmetros com peso easeado em 3-18 frames (Spine usa 0,1 s como exemplo de padrão e 0,6 s em casos específicos; Rive, 0,2 s); (2) inertialization (Holden): no instante da troca guarda o offset (posição e velocidade) entre a pose antiga e a nova e o faz decair a zero com uma mola criticamente amortecida de meia-vida curta, somando à nova ação. Camadas aditivas (respiração, peso, piscar, olhar) se somam por cima com peso (alpha).

### Cited Findings
- Mola criticamente amortecida (Daniel Holden, "Spring-It-On"): `d = 4·ln2/(halflife+eps)`, `y = d/2`, `j0 = x − c`, `j1 = v + j0·y`, `eydt = e^(−y·dt)`; `x = eydt·(j0 + j1·dt) + c`; `v = eydt·(v − j1·y·dt)`, com `c = g + (d·q)/(d²/4)` (g = alvo, q = velocidade alvo). Aproximação rápida: `e^(−x) ≈ 1/(1 + x + 0,48x² + 0,235x³)`. — [theorangeduck: Spring-It-On](https://theorangeduck.com/page/spring-roll-call)
- Mola com frequência e meia-vida: `stiffness = (2π·frequency)²`, damping pela meia-vida; casos sub/crítico/super-amortecido conforme sinal de `s − d²/4`. — [theorangeduck](https://theorangeduck.com/page/spring-roll-call)
- Inertialization: na troca, `off_x = (src_x + off_x) − dst_x`, `off_v = (src_v + off_v) − dst_v`; a cada frame, decai o offset com mola crítica (`x = eydt·(x + j1·dt)`, `j1 = v + x·y`) e a saída é `out = in + off`. Não tem duração fixa e pode passar do ponto, mas costuma ficar suave e é barata. — [theorangeduck](https://theorangeduck.com/page/spring-roll-call)
- Spine: AnimationState faz crossfade automático pelo mix duration (`setMix(de, para, duração)`, `setDefaultMix`); o exemplo usa padrão 0,1 s, 0,6 s em uma transição específica e 0 para troca instantânea (andar → atirar). Faixas (tracks) mais altas se sobrepõem às mais baixas e podem chavear só alguns ossos (ex.: braço atirando por cima do andar); `TrackEntry.alpha` controla o peso da camada (ex.: aumentar a camada de mancar conforme dano). — [Spine: Applying Animations](http://esotericsoftware.com/spine-applying-animations)
- Rive State Machine: duração da transição padrão 0 (instantânea); exemplo de 0,2 s para suavizar; interpolação linear por padrão com opção cúbica; "Exit Time" define quanto do estado atual toca antes de trocar (ex.: 100% = termina o ciclo antes). — [Rive docs: Transitions](https://rive.app/docs/editor/state-machine/transitions)
- Piscar e olhar: ver seção 2 (100-400 ms; 10-20/min; fixações ~240 ms). — [Wikipedia: Blink](https://en.wikipedia.org/wiki/Blink); [Sci. Reports 2022](https://www.nature.com/articles/s41598-022-10605-1.pdf)
- Uma apresentação sobre animação procedural lembra que 15 animações exigem 105 transições se cada par for feito à mão, motivo para blend/camadas procedurais. — [Slides "Procedural Animation" (A. Sepp, 2017)](https://docs.google.com/presentation/d/1U5Xw_2D-boFwxLuuJ-jJ-VqfaYhtesBJoYS93VnicC0/htmlpresent)

### Inferences
- **Durações de transição a 30 fps (dedução, ancorada em Spine/Rive):** 3-4 frames (≈0,1 s) entre ações parecidas; 6 frames (0,2 s) padrão; 12-18 frames (0,4-0,6 s) para mudanças grandes de postura (em pé → sentado é uma ação, não um blend). Peso do blend com `smoothstep` (3t² − 2t³), não linear.
- **Inertialization no rig (dedução):** guardar por parâmetro (ângulos, lift, lean, turn) o valor e a velocidade (diferença do frame anterior) da pose antiga; meia-vida 0,05-0,1 s (1,5-3 frames) para trocas rápidas, 0,15-0,25 s (4-8 frames) para trocas calmas. Vantagem em Remotion: a nova ação começa a "rodar" já no frame da troca, sem esperar o fim do crossfade. Como o Remotion renderiza frames fora de ordem, calcule o estado da mola de forma determinística (simulando do início da cena até o frame pedido, ou usando a solução fechada da mola crítica, que só depende de dt desde a troca).
- **Pose-matching (dedução):** ao entrar num ciclo (andar), começar na fase cuja pose mais se parece com a atual (ex.: menor soma de |Δângulo| entre pernas), em vez de sempre começar em φ=0.
- **Camadas aditivas recomendadas (dedução, valores de partida):**
  - Respiração: período 3-4 s em repouso (90-120 frames), 1,5-2 s após esforço; amplitude: tronco escala Y +1-2% / ombros +1-2 px / lift do peito; braços seguem com atraso de 4-6 frames.
  - Troca de peso (weight shift): período 4-8 s (120-240 frames), hipBob/lean ±1-2°, com ruído suave (soma de 2 senos de períodos não múltiplos, ex.: 5,3 s e 7,9 s) para não parecer loop.
  - Piscar: 4-6 frames, a cada 60-150 frames aleatórios com semente fixa (determinístico para o Remotion).
  - Olhar: troca de alvo a cada 15-60 frames, sacada em 1-2 frames, cabeça segue com mola f≈3, z≈0,8.
  - Peso da camada aditiva reduzido (alpha 0,3-0,5) durante ações grandes, para a respiração não brigar com o movimento.

### Gaps
- Não achei documentação de blend states aditivos 1D do Rive nem do `MixBlend.add` do Spine nesta pesquisa (a página consultada não detalha).
- Não achei os slides/vídeo da palestra de inertialization original (David Bollo, GDC 2018) com números de duração; usei o artigo do Holden.

## 5. Como produções e ferramentas de recorte fazem (South Park, Tearaway, Paper Mario, Duik, Moho, Spine, Rive, Overgrowth) e o que levar para um rig em código

### Takeaway
O que se confirmou: South Park começou com papel de verdade (episódio piloto levou ~3 meses) e passou para PowerAnimator e depois Maya, com peças pré-feitas e movimento por tweens entre keyframes, sem ciclos de andar tradicionais; a textura de cartolina e a pequena separação entre camadas (sombrinha) são simuladas. Spine e Rive mostram o modelo de estados + crossfade + camadas. Overgrowth (David Rosen, GDC 2014) mostra que poucos keyframes (~13-14) + interpolação procedural + física/molas cobrem um personagem inteiro.

### Cited Findings
- South Park: piloto feito com recortes de papel animados quadro a quadro (~3 meses); depois PowerAnimator e Maya; animadores dizem que é "quase o mesmo processo do stop motion, só que digital". — [Wikipedia: Cutout animation](https://wikipedia.com/wiki/Cutout_animation); [cs4fn: Back to basics](https://www.cs4fn.org/graphics/backtobasics.php); [Adobe Community](https://community.adobe.com/questions-91/south-park-done-with-maya-1501205)
- South Park simula a textura da cartolina no computador e cria o visual de "sombra" separando as partes do personagem por uma pequena camada de espaço. — [AWN: Using computers to simulate cut-out animation (South Park e Blue's Clues)](https://www.awn.com/animationworld/dig-using-computers-simulate-cut-out-animation-techniques-south-park-and-blues-clues)
- South Park não usa ciclos de andar tradicionais: os personagens se movem por tweens com peças pré-feitas montadas no Maya; o animador define keyframes (ex.: Cartman da esquerda para a direita). (fonte secundária, com aviso de "citation needed") — [Wikipedia: Cutout animation](https://wikipedia.com/wiki/Cutout_animation); [cs4fn](https://www.cs4fn.org/graphics/backtobasics.php)
- Overgrowth/David Rosen ("Animation Bootcamp: An Indie Approach to Procedural Animation", GDC 2014, ~30 min): técnicas procedurais simples para animação interativa e fluida com pouquíssimos keyframes (Overgrowth, Receiver, Black Shades). Relatos citam 13 ou 14 keyframes no total (divergem). — [GDC Vault](https://gdcvault.com/play/1020049/Animation-Bootcamp-An-Indie-Approach); [Unity Discussions](https://discussions.unity.com/t/an-indie-approach-to-procedural-animation-gdc-video-talk/538228)
- Comentários sobre o Overgrowth: muito da animação é controlada por poses chaveadas, com sistema de mola-amortecedor no agachar; abordagem "física/responsividade primeiro, animação por cima" (interpretação de fórum, não fala do Rosen). — [Polycount](https://polycount.com/discussion/comment/2093086)
- Em Gibbon (prototipado com Rosen): modela-se o centro de massa, mapeia-se para um rig de 5 pontos, depois 14 pontos com IK, e por fim o rig visual. — [Game Developer: Physics-based animation in Gibbon](https://www.gamedeveloper.com/programming/deep-dive-physics-based-animation-in-gibbon-beyond-the-trees)
- Spine: camadas por track + alpha + mix por par de animações (ver seção 4). — [Spine docs](http://esotericsoftware.com/spine-applying-animations)
- Rive: state machine com transições de duração configurável, easing e exit time. — [Rive docs](https://rive.app/docs/editor/state-machine/transitions)

### Inferences
- **O que levar para o rig em código (dedução):**
  1. **Biblioteca de poses-chave nomeadas** (estilo Overgrowth/South Park): `neutro, contato, down, passagem, up, sentado, agachado, apontar, shrug, susto…` como objetos de parâmetros; ações = sequências de (pose, duração em frames, easing). Poucas poses bem escolhidas + interpolação dão quase tudo.
  2. **Ciclos procedurais por fase** (andar/correr/trote/sneak = mesma função com parâmetros da tabela da seção 1), fase guiada pela distância.
  3. **Máquina de estados estilo Rive/Spine**: estado atual, próximo, duração de transição, "exit time" (ex.: só sair do andar no próximo contato, para o pé não flutuar).
  4. **Camadas por cima** (tracks do Spine): corpo base → ação de braço (ex.: segurar celular por cima do andar, só nos ombros/cotovelos) → aditivos (respiração, peso, piscar, olhar) com alpha.
  5. **Molas 2ª ordem/críticas** para seguir alvos (cabeça, mãos, cabelo, câmera) e **inertialization** nas trocas.
  6. **Visual de recorte**: pose "em dois", pequena separação/sombra entre camadas (como South Park), textura de papel; virar o corpo pela troca de peças (turn) em vez de deformar.
- **Paper Mario / Tearaway (sem fonte encontrada):** a virada de Paper Mario é uma rotação no eixo Y do recorte (o "flip" em ~6-10 frames) — dedução de observação, não confirmada.

### Gaps
- Não encontrei fontes sobre Tearaway, Paper Mario (flip/virada), Moho (Smart Bones) nem a documentação do Duik (Walk Cycle: parâmetros de passada, bounce e balanço de braço) — as buscas não retornaram documentação. Vale buscar direto em rxlaboratory.org (Duik) e no manual do Moho.
- Não confirmei se South Park anima "em dois" nem a taxa de quadros da produção.
- Não tive acesso ao vídeo/slides da palestra do Rosen para detalhes (interpolação, fase por distância, quantidade exata de keyframes).
