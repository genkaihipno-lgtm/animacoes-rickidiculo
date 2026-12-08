# Poses, molas e visemas dão vida ao papel

O jeito mais barato de deixar os bonecos de papel do Ivou e do Davi mais vivos não é desenhar mais: é **trocar curvas soltas por um sistema de quatro peças**. A primeira é uma biblioteca de poses-chave nomeadas, com ciclos guiados pela distância. A segunda são molas de 2ª ordem e atrasos em cascata de 1 a 4 quadros entre as partes do corpo. A terceira é uma camada de atuação que lê o `words.json` e o áudio, para pôr o golpe do gesto **antes ou junto** da sílaba tônica e a boca **1 a 2 quadros adiantada**. A quarta é um rosto de cerca de 20 parâmetros contínuos (sobrancelha, pálpebra, canto da boca), mais peças trocáveis no estilo South Park. As fontes dão as réguas mais firmes. A tabela de passos de Richard Williams vira **15-16 quadros por passo a 30 fps no andar normal**. A matemática das molas (t3ssel8r e Daniel Holden) traz antecipação e overshoot de graça. As 9 formas de boca do Rhubarb, junto com a tabela oficial de visemas do português do Amazon Polly, cobrem o lip sync em PT-BR. A IK de dois ossos sai em fórmula fechada pela lei dos cossenos. Muito do resto **não tem número publicado**: durações de ações do dia a dia, valores de expressão de cartum, hex de sombra de pele. Nesses casos, este relatório traz propostas de design calibradas pelas fontes. Elas aparecem marcadas como **[P]** e precisam ser testadas no render. O que tem fonte aparece como **[F]**, com link. O ganho esperado é qualitativo: menos bonecos "duros", transições sem estalo, diálogo legível no celular e um elenco brasileiro diverso sem caricatura.

> **Como ler.** **[F]** = fato com fonte (link na frase). **[P]** = proposta de design para o código (`paper.ts` / rig em TypeScript), deduzida das fontes e ainda não testada. Conversão usada em tudo: Williams conta quadros a 24 fps, e a 30 fps se multiplica por 1,25. Um quadro a 30 fps dura 33,3 ms.

## Williams a 30 fps: 15 quadros por passo e ciclos guiados pela distância

**[F]** A régua de locomoção vem do *Animator's Survival Kit*. A 24 fps, 4 quadros por passo = corrida muito rápida, 6 = corrida, 8 = corrida lenta ou andar "cartoon", 12 = andar natural (o "tempo de marcha", meio segundo por passo), 16 = passeio, 20 = idoso ou cansado e 24 = passo lento ([resumo do Survival Kit](https://s184753.blogspot.com/2019/01/more-research-animators-survival-kit.html); [UAL, Walk and Run](https://advancedandexperimentalanimationunit.myblog.arts.ac.uk/2022/03/14/week-8-walk-and-run-animation-cycle/)). Cada passo segue a ordem contato → baixo (down) → passagem → alto (up) → contato. O corpo fica mais baixo no "down" e mais alto no "up", e **o balanço do braço é máximo no down**, sempre oposto à perna ([resumo do Survival Kit](https://s184753.blogspot.com/2019/01/more-research-animators-survival-kit.html)). A biomecânica confirma a ordem de grandeza. Pessoas medidas andaram a **96 / 112 / 126 passos por minuto** (lento / preferido / rápido), com passos de 0,59 / 0,71 / 0,84 m ([Ardestani 2016, UCL](https://discovery.ucl.ac.uk/id/eprint/1519837/1/Ardestani%202016%20From%20normal%20to%20fast%20walking.pdf)). Como quadros por passo = 1800 ÷ cadência, isso dá **16 quadros por passo no ritmo preferido**, praticamente o 12 × 1,25 de Williams. Só o timing já muda a emoção: alongar contato e down e encurtar passagem e up deixa o andar triste ([cursa.app](https://cursa.app/en/page/character-animation-starter-kit-building-a-walk-cycle-with-contacts-passing-and-extremes)). E o pé de apoio precisa ficar parado no mundo do contato até a passagem ([cursa.app](https://cursa.app/en/page/character-animation-starter-kit-building-a-walk-cycle-with-contacts-passing-and-extremes)).

A tabela abaixo junta a coluna de tempo, que tem fonte, com amplitudes, que são proposta. Nenhuma fonte deu números de bob, ângulo de braço ou joelho para cut-out.

| Ação | Quadros/passo a 30 fps **[F→conversão]** | Ciclo (2 passos) | Bob vertical (% da altura) **[P]** | Balanço do ombro **[P]** | Joelho máx. **[P]** |
|---|---|---|---|---|---|
| Andar normal | 15-16 | 30-32 | 1,5-2,5% | ±20-30° | 25-35° |
| Passeio / cansado | 20-25 | 40-50 | 1-1,5% | ±10-15° | 20° |
| Andar "cartoon" / apressado | 10 | 20 | 3-4% | ±35-45° | 40° |
| Trote | 8-10 | 16-20 | 3-5% | ±40-60°, cotovelo fixo 80-90° | 60-80° |
| Corrida | 6-8 | 12-16 | 4-6% | ±50-70°, cotovelo 90° | 90°+ |
| Ponta dos pés (sorrateiro) | 20-30 **[P]** | 40-60 | 0,5-1% + agachado (lift −5%) | braços altos, mãos à frente do peito | 40-50° fixo |
| Subir escada | 18-22 **[P]** | — | sobe um degrau por passo, com ease-in-out | mão no corrimão, sem balanço | 60-80°, lean à frente 5-10° |
| Descer escada | 15-18 **[P]** | — | cai no down, com 2-3 quadros de joelho amortecendo | — | lean levemente para trás |

**[P] Fórmulas do ciclo.** A fase φ ∈ [0,1) cobre 2 passos, e φ = 0 é o contato do pé esquerdo à frente. A abertura das pernas é `legSpread = A·cos(2πφ)`. A altura usa duas oscilações por ciclo, `lift = −B·cos(4πφ − 2π·0,25)`, que joga o mínimo para o down e o máximo para o up. Os ombros vão em contrafase (`shoulderL = −C·cos(2πφ)`, `shoulderR = +C·cos(2πφ)`), e o cotovelo atrasa 2-3 quadros. Para o pé não patinar, **a fase sai da distância, não do quadro**: `φ = (distânciaPercorrida / (2·comprimentoDoPasso)) mod 1`. Assim, quando o boneco desacelera, as pernas desaceleram juntas. Calibre `comprimentoDoPasso` até que `x_corpo + offsetDoPé(φ)` fique constante na fase de apoio, o que dá um teste automático (derivada ≈ 0). Ao entrar no ciclo, comece na fase cuja pose mais se parece com a atual (menor soma de |Δângulo|), e não sempre em φ = 0.

**[P] Ações do dia a dia.** Nenhuma fonte confiável trouxe quadros por ação cotidiana. A tabela é uma proposta montada sobre a estrutura antecipação (A) → ação (Aç) → acomodação (S). A regra de partida: a antecipação mede ⅓ a ½ da ação em gestos "pensados" (levantar, pegar) e quase zero em reações (susto), e a acomodação vale 1 a 2× a ação em finais calmos.

| Ação | Poses-chave | A | Aç | S | Detalhe que vende |
|---|---|---|---|---|---|
| Sentar | olha para trás → quadril recua com lean à frente de 20-30° → toca → endireita | 4-6 | 12-18 | 6-10 | quique de 1-2% no contato |
| Levantar | lean à frente de 25-35° (nariz sobre os pés) → empurra → em pé | 6-10 | 10-15 | 6-8 | sem o lean parece "puxado por fio" |
| Pegar objeto no chão | olha → dobra → mão desce → segura (hold 3-4) → sobe | 4-6 | 10-14 + 10-14 | 4-6 | objeto pesado: subida 1,5-2× mais lenta |
| Abrir porta | mão no trinco (6-8) → gira (4-6) → puxa/empurra (10-20) | 3-4 | 20-30 | 4 | porta com easeOutQuart; o corpo recua ao puxar |
| Digitar | cotovelos ~90°, 2-3 poses de mão alternadas | — | 3-6 por toque | — | cabeça quase parada, olhar na tela |
| Usar celular | celular ao peito → cabeça 15-25° para baixo → polegar | 3 | 8-12 | 4-6 | toques de 4-6 q; luz da tela no rosto |
| Apontar | recolhe → estica rápido → overshoot de 5-10° → volta | 3-5 | 3-5 | 6-10 | o "rápido e segura" dá a ênfase |
| Cruzar os braços | ombros sobem → cruzam | 2-4 | 8-12 | 4-6 | peito "assenta" com a respiração |
| Coçar a cabeça | mão sobe (8-10) → 3-5 coçadas de 3-4 q | 2 | 20-30 | 6 | cabeça inclina 10° para o lado da mão |
| Dar de ombros | ombros sobem, mãos viram, sobrancelhas sobem | 2-3 | 5-8 | hold 8-15, desce em 8-10 | cabeça inclina 5-10° |
| Acenar | braço sobe (6-8) → 2-4 vaivéns de ±20-30° | 2-3 | 6-8 por vaivém | 6-8 | mão atrasa 1-2 q em relação ao antebraço |
| Susto | antecipação mínima → pulo em 2-4 q (lift +5-10%) → hold 6-12 | 0-2 | 2-4 | 15-30 | 1 quadro de "stretch" |
| Risada | um "ha" a cada 5-8 q, ombros e cabeça ±3-5° | 3-4 | 30-60 | 8-12 | a amplitude decai no fim |
| Suspiro | inspira (10-15) → hold 3-6 → expira (15-25) | — | 30-45 | 6-10 | ombros caem abaixo do neutro |
| "Sim" com a cabeça | desce rápido, sobe devagar, 2-3 vezes, 8-15° caindo | 1-2 | 8-10 cada | 4-6 | — |
| "Não" com a cabeça | turn ±0,15-0,3, 2-4 vezes, amplitude caindo | 1-2 | 8-12 cada | 4-6 | — |

A regra 17 do dono (alcançar o copo no alto subindo em algo) se encaixa aqui como **ação composta**: andar até o banco → subir (ciclo de escada de 1 degrau) → IK do braço até o copo (veja a seção da IK). Não é um blend.

## Fluidez vem de molas de 2ª ordem, atrasos de 1-4 quadros e transições de 6 quadros

**[F] Molas com personalidade.** O sistema de t3ssel8r ("Giving Personality to Procedural Animations using Math") resolve `y + k1·y' + k2·y'' = x + k3·x'` com `k1 = z/(πf)`, `k2 = 1/(2πf)²` e `k3 = r·z/(2πf)`. Nele, **f** é a frequência natural (a rapidez), **z** é o amortecimento (0 vibra para sempre, entre 0 e 1 oscila e assenta, ≥ 1 não passa do ponto) e **r** é a resposta inicial: **r < 0 gera antecipação automática** (vai para trás antes de ir) e **r > 1 gera overshoot** ([gist Andicraft](https://gist.github.com/Andicraft/ab605dda924a0321e755abf8f573ebd7); [docs chemicalcrux](https://chemicalcrux.github.io/vrc-docs/docs/code/best.crux.animator-dynamics/sources/second-order-dynamics)). A atualização estável é `y += dt·yd; yd += dt·(x + k3·xd − y − k1·yd)/k2s`, com `k2s = max(k2, dt²/2 + dt·k1/2, dt·k1)` para não explodir ([gist Andicraft](https://gist.github.com/Andicraft/ab605dda924a0321e755abf8f573ebd7)). Ou seja, dois dos 12 princípios (antecipação e follow-through) viram **dois números por parte do corpo**. Os valores de f/z/r do vídeo original não foram localizados, então os presets abaixo são proposta.

| Parte que segue um alvo **[P]** | f (Hz) | z | r | Efeito |
|---|---|---|---|---|
| Cabeça seguindo o tronco | 3 | 0,7 | 0 | chega macio |
| Mão / antebraço | 4 | 0,5 | 1,5 | pequeno overshoot |
| Cabelo, rabo de cavalo, antena, papel solto | 2 | 0,3 | 0 | balança e assenta |
| Câmera seguindo o personagem | 1 | 1 | 0 | sem overshoot (não enjoa) |
| Gesto "snappy" (aceno, apontar) | 5 | 0,4 | 2 | estalo de cartum |
| Reação com antecipação embutida | 3-4 | 0,5 | −0,5 a −1 | recua antes de ir |

**[F] Mola crítica e inertialization.** Daniel Holden dá a mola criticamente amortecida em forma fechada, a partir de uma meia-vida: `d = 4·ln2/halflife`, `y = d/2`, `j0 = x − c`, `j1 = v + j0·y`, `x = e^(−y·dt)·(j0 + j1·dt) + c`. A aproximação barata é `e^(−x) ≈ 1/(1 + x + 0,48x² + 0,235x³)`. Na troca de ação, a inertialization guarda o offset entre a pose antiga e a nova (`off_x = (src_x + off_x) − dst_x`, e o mesmo para a velocidade), faz esse offset decair a zero com a mola crítica e soma o resultado à nova ação. Não tem duração fixa e é barata ([theorangeduck, Spring-It-On](https://theorangeduck.com/page/spring-roll-call)). **[P]** No rig, use meia-vida de **0,05-0,1 s (1,5-3 quadros) em trocas rápidas e 0,15-0,25 s (4-8 quadros) em trocas calmas**. Um detalhe pesa no Remotion: ele renderiza quadros fora de ordem e em blocos. Por isso o estado da mola precisa ser determinístico. Use a solução fechada, que só depende do tempo desde a troca, ou ressimule do início da cena até o quadro pedido. Nunca guarde estado entre chamadas.

**[F] Durações de transição das ferramentas.** O Spine faz crossfade por par de animações (`setMix`), com exemplo de padrão de **0,1 s**, 0,6 s numa troca específica e 0 para troca instantânea. As faixas (tracks) de cima podem mexer só em alguns ossos, e `alpha` controla o peso da camada ([Spine, Applying Animations](http://esotericsoftware.com/spine-applying-animations)). O Rive usa transição padrão 0, sugere **0,2 s** para suavizar e tem "exit time" (deixar o ciclo terminar antes de trocar) ([Rive, Transitions](https://rive.app/docs/editor/state-machine/transitions)). Com 15 animações, ligar cada par à mão exigiria 105 transições, e é por isso que se usa blend e camadas ([slides Procedural Animation, Sepp 2017](https://docs.google.com/presentation/d/1U5Xw_2D-boFwxLuuJ-jJ-VqfaYhtesBJoYS93VnicC0/htmlpresent)).

| Transição a 30 fps **[P, ancorada em Spine/Rive]** | Quadros | Curva |
|---|---|---|
| Entre ações parecidas | 3-4 (≈0,1 s) | smoothstep `3t²−2t³` |
| Padrão | 6 (0,2 s) | smoothstep |
| Mudança grande de postura | 12-18 (0,4-0,6 s) | em pé → sentado é **ação**, não blend |
| Sair de um ciclo de andar | só no próximo contato ("exit time") | evita o pé flutuando |

**[P] Easing, overlap e arcos.** Poses-chave usam `easeInOutSine` ou `easeInOutCubic`. A saída de uma antecipação usa `easeInCubic`, e a chegada usa `easeOutCubic` ou `easeOutBack` (overshoot de 5-10%). Objetos mecânicos (porta, celular) usam `easeOutQuart`. Linear só em ciclos de seno. As ações de corpo seguem uma **cascata**: tronco 0 → ombro +1 → cotovelo +1-2 → mão +2-3 → cabeça +2-3 quadros. Nas mudanças de atenção a ordem se inverte, **olhos 0 → cabeça +2-4 → tronco +4-8**. Como o rig é FK por ângulos, mãos e cabeça já andam em arcos. Basta interpolar ângulos, nunca x/y de pontos.

**[P] Squash e "em dois" no papel.** Papel recortado não estica. Limite a deformação a 3-8% de escala não uniforme preservando a área (`sx = 1/sy`), só em 1-2 quadros de impacto ou susto. Fora isso, o "squash" vem da troca de peça (boca, olhos). Para o visual de stop-motion, calcule a pose em `floor(frame/2)*2` **só no corpo**. Câmera, partículas e deslocamento ficam "em uns", senão a câmera trepida. Ações rápidas (susto, impacto) voltam para uns por 2-4 quadros para não perder o pico. Não foi possível confirmar se South Park anima em dois.

**[P] Camadas aditivas (idle que nunca congela).** Em qualquer hold acima de 12 quadros, some as camadas abaixo por cima da pose. Durante ações grandes, abaixe o `alpha` delas para 0,3-0,5, para a respiração não brigar com o movimento. Todo sorteio usa semente fixa, para o Remotion ser determinístico.

| Camada **[P]** | Período / frequência | Amplitude | Observação |
|---|---|---|---|
| Respiração | 90-120 q em repouso; 45-60 q depois de esforço | tronco scaleY +1-2%, ombros +1-2 px | braços atrasam 4-6 q |
| Troca de peso | soma de 2 senos (5,3 s e 7,9 s) | hipBob/lean ±1-2° | períodos não múltiplos = não parece loop |
| Deriva da pose | ao longo do hold | +1-2% (ex.: lean 0→1°) | "moving hold" |
| Piscar | veja a seção da fala | — | — |
| Olhar | troca de alvo a cada 15-60 q | sacada em 1-2 q | cabeça segue com mola f≈3, z≈0,8 |

**[F→P] O que as produções ensinam.** South Park só usou papel de verdade no piloto (cerca de 3 meses de trabalho). Depois passou para PowerAnimator e Maya, com textura de cartolina escaneada e uma **pequena camada de espaço entre as peças, que gera a sombra** ([AWN](https://www.awn.com/animationworld/dig-using-computers-simulate-cut-out-animation-techniques-south-park-and-blues-clues); [Wikipedia, Cutout animation](https://wikipedia.com/wiki/Cutout_animation)). Segundo fonte secundária, a série também move os personagens por tweens entre keyframes, sem ciclos de andar tradicionais ([cs4fn](https://www.cs4fn.org/graphics/backtobasics.php)). David Rosen mostrou no GDC 2014 que poucos keyframes (relatos falam em 13 a 14) mais interpolação procedural e molas cobrem um personagem inteiro do Overgrowth ([GDC Vault](https://gdcvault.com/play/1020049/Animation-Bootcamp-An-Indie-Approach)). **[P]** A arquitetura que sai disso tem cinco camadas: (a) um dicionário de **poses nomeadas** (`neutro, contato, down, passagem, up, sentado, agachado, apontar, shrug, susto…`), com ações como listas de (pose, quadros, easing); (b) **ciclos procedurais por fase** guiados pela distância; (c) uma **máquina de estados** com transição e exit time; (d) **tracks** (corpo base → braço por cima, como segurar o celular andando → aditivos); (e) **molas e inertialization** em tudo que segue um alvo.

## Fala dirige o corpo: golpe antes da tônica, boca 1-2 quadros adiantada, ouvinte acena na pausa

**[F] Gesto.** A regra de sincronia fonológica de McNeill diz que o golpe (stroke) do gesto **precede ou termina no pico silábico, nunca vem depois** ([Frontiers in Psychology 2024](https://frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2024.1345906/pdf); [Fung & Mok 2018](https://www.cuhk.edu.hk/lin/people/peggy/FungMok_JPhon_2018.pdf)). Loehr (2012) mediu os acentos tonais só **+17 ms** à frente do ápice do gesto, menos de 1 quadro ([Fung & Mok 2018](https://www.cuhk.edu.hk/lin/people/peggy/FungMok_JPhon_2018.pdf)). Gestos de batida ("beats") somam **cerca de 50%** dos gestos naturais ([CGW 2001, sobre o BEAT](https://www.cgw.com/Publications/CGW/2001/Volume-24-Issue-8-August-2001-/Its-Not-What-You-Say-But-How-You-Say-It.aspx)). O BEAT (MIT, SIGGRAPH 2001) já mostrava que dá para **gerar gestos a partir do texto** com regras linguísticas ([MIT Media Lab](https://www.media.mit.edu/projects/beat-the-behavior-expression-animation-toolkit/overview)), usando, entre outras coisas, a divisão tema/rema: o assunto da frase versus a informação nova ([Cassell et al. 1994](https://www.media.mit.edu/gnl/publications/cogsci94.pdf)).

| Fase do gesto **[P]** | Quadros | Curva / regra |
|---|---|---|
| Preparação | 6-10 | ease-out |
| Golpe | 3-6 | rápido, overshoot leve; pico em `tônica − 0..3 q` |
| Hold pós-golpe | 4-15 | enquanto a palavra-chave dura |
| Retração | 8-15 | ease-in-out até o descanso; **pular** se o próximo gesto começa em < 12 q (emendar) |

**[P] Quando e qual gesto.** Âncora: `tStroke = início da palavra + offset da tônica − 2 q`. Sem alinhamento fonético, estime a tônica pela regra ortográfica: acento gráfico manda; terminação em a/e/o(s)/em/ens indica paroxítona; terminação em r/l/z/i/u/im/um/ão indica oxítona. Depois reparta a duração da palavra entre as sílabas na proporção das letras. A escolha do gesto segue a palavra. "Aqui", "isso", "ele" e "lá", ou um objeto entrando em cena, pedem gesto dêitico (apontar). Palavras de forma ou tamanho ("enorme", "girando") pedem gesto icônico. O "Mas..." da virada (regra 5 do dono) pede gesto metafórico (balança "por um lado/por outro"). O resto do rema leva batidas de 2-4 q. A frequência é proposta, não medida: **no máximo 1 gesto grande a cada 2-4 s**, batidas em 1 a cada 2-3 palavras de conteúdo, nada em artigos e preposições, e mãos de volta ao descanso em pausas acima de 0,6 s. Contra o efeito robô: sorteio de variante com semente, proibido repetir a mesma variante seguida, braço dominante em 70-80% dos gestos e, quando forem os dois braços, o segundo atrasa 2-3 q com 60-80% da amplitude.

**[F] Formas de boca.** O Rhubarb Lip Sync usa 6 formas básicas mais 3 estendidas. O reconhecedor `-r phonetic` é **independente de língua** e indicado para gravações que não são em inglês, e o texto do diálogo (`-d`) melhora o resultado ([GitHub Rhubarb](https://github.com/DanielSWolf/rhubarb-lip-sync)). A precisão em PT-BR não está documentada. A tabela oficial de visemas do Amazon Polly para pt-BR agrupa os fonemas assim: p (b, m, p); f (f, v); t (d, l, n, t, r fraco); s (s, z); S (ch, j, "te/de" chiados); k (k, g, rr); J (lh, nh). Lá, **vogais nasais usam o visema da vogal oral** ([AWS Polly pt-BR](https://docs.aws.amazon.com/pt_br/polly/latest/dg/ph-table-portuguese-br.html)). Duas dicas de praticante: abrir a boca 1-2 quadros antes do som e segurar M/B/P por cerca de 2 quadros. E não animar toda sílaba ([Pluralsight](https://www.pluralsight.com/resources/blog/software-development/proven-tips-animating-believable-lip-sync)).

| Forma Rhubarb **[F]** | Desenho **[F]** | Letras/sons PT-BR **[P, Polly + Rhubarb]** |
|---|---|---|
| A | fechada com pressão | m, b, p (não usar em "em/am" finais, que são vogal nasal) |
| B | entreaberta, dentes cerrados | t, d, n, s, z, ç, c(e/i), ch, x, j, g(e/i), lh, nh, k, qu, g, r, rr; vogal i; "e" átono final ("noite") |
| C | aberta | é, ê, "e" tônico, "a" átono curto |
| D | bem aberta | a tônico, á, â; início de "ão" |
| E | levemente arredondada | ó, o aberto, "ou" |
| F | bico | u, ô, "o" átono final ("gato"), w, fim de "ão", "l" final ("Brasil") |
| G | dentes no lábio de baixo | f, v |
| H | língua atrás dos dentes | l antes de vogal ("lá") |
| X | repouso | pausa ≥ 4 q |

**[P] Algoritmo quando só há `words.json`.** O primeiro passo converte a palavra em visemas, com os dígrafos antes (ch, lh, nh, rr, ss, qu, gu, ão, õe). Depois junta visemas iguais seguidos. Em seguida reparte a duração com pesos: vogal tônica 2,0, átona 1,0, consoante 0,6, fechamento A/G 0,8. Por fim arredonda para quadros, **adianta tudo 1-2 q**, impõe mínimo de 2 q por forma (A e G são forçados a 2 q, nunca descartados) e só vai para X em pausas de 4 q ou mais. As nasais ficam com 80-90% da abertura da vogal oral. Quando der, prefira `rhubarb -r phonetic -d texto.txt -f json narracao.wav` e converta com `Math.round(t*30) − 1`. As 9 bocas são trocadas por substituição, como no cut-out. Opcionalmente, interpole só a escala vertical da abertura entre elas.

**[F] Quem escuta.** Ouvintes costumam acenar (backchannel) depois que o falante baixa o tom por pelo menos **110 ms**, no fim de orações que soam finais, e o olhar mútuo costuma vir antes do aceno. Um aceno fora de hora atrapalha ([Language and Cognition 2024](https://www.cambridge.org/core/journals/language-and-cognition/article/backchannel-behavior-is-idiosyncratic/F75D0AEEAF258399166A58E3DDCC7D7E)). O modelo por regra da Univ. Twente dispara feedback numa **pausa de 400 ms depois de pelo menos 1000 ms de fala** ([Truong et al. 2010](https://www.isca-archive.org/interspeech_2010/truong10_interspeech.pdf)). O piscar sobe em conversa para **~26/min**, contra ~17/min em repouso e 4-5/min lendo, e falar faz piscar mais que ouvir ([Brych et al., PLoS ONE 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8500445)). Uma piscada dura cerca de 100-400 ms ([Wikipedia, Blink](https://en.wikipedia.org/wiki/Blink)).

| Comportamento **[P, derivado das fontes acima]** | Gatilho | Execução |
|---|---|---|
| Aceno do ouvinte | gap ≥ 12 q precedido de ≥ 30 q de fala | começa 3-8 q depois do início do gap; cabeça desce 4-6° em 4 q e sobe em 5 q; 1-2 ciclos; no máx. 1 a cada ~3 s |
| Olhar do ouvinte | sempre | 70-90% do tempo no falante; garantido no falante 4-8 q antes do aceno |
| Pergunta ("?") | fim de frase | sobrancelhas sobem em vez do aceno |
| Piscar | aleatório com semente | falante ~20-26/min, ouvinte ~15-20/min; 1 q fechando, 1-2 fechado, 2-3 abrindo; também em viradas grandes e no fim de frase |
| Reação a evento ("explodiu") | palavra do evento | 4-8 q de atraso, 2 q encolhendo, depois a pose; o segundo personagem reage 3-4 q depois |
| Flash de sobrancelha | ênfase do falante ou reconhecimento | sobe 3 q, segura 4-8, desce 5 |

**[F] Olhar.** Em mudanças grandes de olhar, o olho sai primeiro, e a cabeça vem **20-40 ms depois** e continua girando enquanto o olho contra-gira ([PMC3191847](https://pmc.ncbi.nlm.nih.gov/articles/PMC3191847)). Quando o tempo do alvo é previsível, a ordem pode se inverter, com a cabeça indo 150-200 ms antes ([Exp Brain Res](https://link.springer.com/doi/10.1007/BF00229630)). **[P]** Para o boneco ler bem a 30 fps, exagere a escada: olhos chegam em 2-3 q (ease-out forte); a cabeça começa em +1 q, chega em +6..10 q e cobre 60-80% do ângulo, enquanto a pupila volta ao centro; o tronco começa em +3..5 q e cobre 10-30%, só em ângulos acima de 30°. Pisque junto em viradas acima de 40°. O narrador-personagem olha para a câmera no gancho e na pergunta final. Quando uma demonstração é citada, ele olha para ela 3-5 q **antes** de apontar.

## IK de dois ossos em fórmula fechada, com cotovelo que nunca estala

**[F]** Com ombro na origem, alvo (x, y) e ossos d1 e d2, o cotovelo sai da lei dos cossenos: `cosθ2 = (x² + y² − d1² − d2²)/(2·d1·d2)`. O ombro sai de `θ1 = atan2(y·c − x·s, x·c + y·s)`, com `c = d1 + d2·cosθ2` e `s = d2·sinθ2`, e a fórmula vale para as duas direções de dobra (basta negar θ2). O alvo é alcançável se `|d1 − d2| ≤ h ≤ d1 + d2`. Fora disso, prender o cosseno em [−1, 1] dá o braço todo esticado ou todo dobrado, que é a melhor aproximação ([Ryan Juckett](https://www.ryanjuckett.com/analytic-two-bone-ik-in-2d/); [CMU 16-375](https://courses.ideate.cmu.edu/16-375/f2023/text/reference/two-link-kinematics.html); [Godot TwoBoneIK](https://docs.godotengine.org/en/4.4/classes/class_skeletonmodification2dtwoboneik.html)).

```ts
// [P] versão para o rig (canvas tem y para baixo: confira o sinal visualmente)
export function ik2(sx:number, sy:number, tx:number, ty:number,
                    L1:number, L2:number, bendSign: 1|-1) {
  const dx = tx - sx, dy = ty - sy;
  const maxR = 0.98 * (L1 + L2);                       // margem anti-estalo
  const d = Math.min(Math.max(Math.hypot(dx, dy), Math.abs(L1 - L2) + 1e-4), maxR);
  const k = d / (Math.hypot(dx, dy) || 1);             // alvo puxado para dentro do alcance
  const ex = dx * k, ey = dy * k;
  const cos2 = (d*d - L1*L1 - L2*L2) / (2*L1*L2);
  const t2 = bendSign * Math.acos(Math.max(-1, Math.min(1, cos2)));   // cotovelo (relativo)
  const c = L1 + L2*Math.cos(t2), s = L2*Math.sin(t2);
  const t1 = Math.atan2(ey*c - ex*s, ex*c + ey*s);                    // ombro (absoluto)
  return { shoulder: t1, elbow: t2 };
}
```

**[P] Regras de uso.** O `bendSign` é definido por membro e por lado: cotovelo para baixo e para fora (para trás em perfil), joelho para a frente do personagem, e o sinal inverte quando o turn passa de −1 para 1. O limite de **0,98·(L1+L2)** evita o "pop" do cotovelo perto do alcance máximo. Se o alvo estiver além disso, a atuação tem de mover o corpo (inclinar, dar um passo, subir num banco), e não esticar o braço. É a regra 17 do dono traduzida em código. Na mistura FK↔IK, `ang = lerp(angFK, angIK, w)` pelo menor caminho angular, com w indo de 0 a 1 nos **6-10 q antes do contato** e de 1 a 0 na soltura, e a mão chegando com ease-in-out e 1-2 px de overshoot. Para segurar objetos, no quadro do contato guarde `objLocal = inv(mãoMundo)·objMundo` e, dali em diante, use `objMundo = mãoMundo·objLocal`. Na soltura, grave a posição no mundo e devolva o objeto ao pai da cena. A maçaneta gira com o pulso. No teclado, a IK pula entre alvos de tecla a cada 3-4 q. Para os pés em escada ou rampa, o alvo é a altura do chão sob o calcanhar (raio vertical simples na geometria). O quadril abaixa `max(0, alturaNecessária)` para nenhum pé passar do alcance, e o pé gira com a inclinação. Nenhuma fonte específica de foot IK 2D foi consultada, então esse bloco é adaptação padrão.

## Rostos legíveis no celular: 4 controles, 47 presets e uma ordem fixa de transição

**[F] Base científica.** Pelo FACS, as emoções básicas têm assinaturas: alegria = AU6+12, tristeza = AU1+4+15, surpresa = AU1+2+5B+26, medo = AU1+2+4+5+7+20+26, raiva = AU4+5+7+23, nojo = AU9+15+17, e desprezo = **R12A+R14A, a única unilateral** ([Wikipedia, FACS](https://en.wikipedia.org/wiki/Facial_Action_Coding_System)). O sorriso verdadeiro envolve o olho (AU6 sobe a bochecha). O sorriso só de boca é o social ou forçado ([iMotions, Duchenne](https://imotions.com/blog/learning/research-fundamentals/duchenne-smile/)). Vale a ressalva de que os perfis de tristeza só batem em parte com dados reais ([Frontiers 2018](https://www.frontiersin.org/articles/10.3389/fpsyg.2018.02678/full)). Para a API, o modelo pronto é o Live2D: ângulos de cabeça de −30 a 30, `EyeOpen` de 0 a 1 (pode passar do limite para arregalar), `BrowY/X/Angle/Form` de −1 a 1, `MouthForm` de −1 a 1, `MouthOpenY` de 0 a 1 (extensível a 1,5) e `Cheek` de 0 a 1, todos com lado L e R separados ([Live2D, Standard Parameter List](https://docs.live2d.com/en/cubism-editor-manual/standard-parameter-list/)). Rostos mais "cartunizados", simples e de alto contraste, foram identificados melhor em exposições curtas ([Cognitive Research 2016](https://link.springer.com/article/10.1186/s41235-016-0021-8)). Isso favorece o estilo papel no feed.

**[P] Esquema `Face`.** Os parâmetros de olho, sobrancelha e canto da boca são todos pares L/R.

| Parâmetro | Faixa | Neutro | Desenha | AU |
|---|---|---|---|---|
| `browIn` | −1..1 | 0 | ponta interna da sobrancelha | +AU1 / −AU4 |
| `browOut` | −1..1 | 0 | ponta externa | AU2 |
| `browCurve` | −1..1 | 0,2 | reta/"V" ↔ arco alto | AU1+2 |
| `browX` | −1..0,5 | 0 | aproxima do centro (franze) | AU4 |
| `lidUp` | 0..1,4 | 1 | pálpebra de cima (>1 mostra branco) | AU5 / AU43 |
| `lidLow` | 0..1 | 0 | pálpebra de baixo sobe ("olho sorrindo") | AU6/7 |
| `lidTilt` | −1..1 | 0 | − bravo (canto interno baixo), + triste | AU4+7 / AU1 |
| `pupil` | 0,4..1,5 | 1 | medo = pequena; fofura = grande | — |
| `lookX`, `lookY` | −1..1 | 0 | olhar | — |
| `mouthW` / `mouthOpen` | 0,4..1,6 / 0..1,5 | 1 / 0 | largura / abertura | AU12/20, AU25-27 |
| `mouthCorner` | −1..1 | 0 | canto sobe/desce | AU12 / AU15 |
| `mouthShape` | enum | `line` | `line, smile, frown, O, wavy, rect, D, smirk, triangle, cat` | — |
| `teeth`, `tongue`, `upperLip` | 0..1 | 0 | dentes, língua, lábio de cima (nojo) | AU10/25 |
| `cheek`, `blush`, `noseWrinkle` | 0..1 | 0 | bochecha sobe, rubor, franzir nariz | AU6, AU9 |
| `headTilt` / `headPitch` | ±20° / ±15° | 0 | inclinar / queixo | — |
| `fx` | lista | [] | `sweat, tears, stream, vein, stars, spiral, hearts, gloom, blushLines, zzz, bulb, question, sparkle` | mangá |

**[P] As 7 básicas** (valores a calibrar no `paper.ts`):

| Emoção | browIn/Out | lidUp/Low/Tilt | pupil | boca (W, open, corner, shape) | extras |
|---|---|---|---|---|---|
| Alegria | .2/.2 | .8/.6/0 | 1.1 | 1.3, .3, +.9, `smile`/`D` | cheek .7, blush .3 |
| Tristeza | .7/−.3 | .7/.1/+.6 | 1.1, lookY −.4 | .8, 0, −.7, `frown` | headPitch −8 |
| Surpresa | .9/.9 | 1.3/0/0 | .8 | .6, .9, 0, `O` | headPitch +5 |
| Medo | .8/.3 | 1.35/.2/+.3 | .5 | 1.4, .6, −.4, `rect`/`wavy` | sweat |
| Raiva | −1/.3 | .75/.4/−.8 | .8 | .9, 0, −.4, `line`/`rect` | vein, headPitch −6 |
| Nojo | −.5/−.2 | .6/.6/0 | 1 | .8, .1, −.5, `wavy`, upperLip .7 | noseWrinkle 1 |
| Desprezo | um lado −.2 | .75 | olhar lateral | canto de UM lado +.5, `smirk` | headPitch +6 |

**[F→P] Compostas e símbolos.** As expressões narrativas, as que mais aparecem nas séries, nascem da **assimetria** e do **olhar**. Faigin observa que um ar saudoso vem de sorriso leve assimétrico mais uma leve dobra interna das sobrancelhas, e que só mexer nos cantos da boca subiu em cerca de 30% as notas de "feliz" nos testes dele ([resumo em blog](https://jeffsearle.blogspot.com/2016/06/?m=0)). O mangá tem um vocabulário pronto de símbolos. A gota de suor indica constrangimento ou exasperação, e o número de gotas dá a intensidade ([Japanese With Anime](https://www.japanesewithanime.com/2020/03/small-sweat-drop.html)). A veia em cruz são 3-4 arcos vermelhos que não se tocam ([Japanese With Anime](https://www.japanesewithanime.com/2020/03/anger-mark.html)). Linhas verticais sombreadas indicam mortificação, olhos em espiral indicam tontura e olhos de estrela, deslumbramento ([Wikipedia, Manga iconography](https://en.wikipedia.org/wiki/Manga_iconography)). Rubor vermelho é vergonha romântica, e ovais rosa indicam fofura ([Japan Powered](https://japanpowered.com/japan-culture/animes-visual-language)). Os valores do catálogo abaixo são convenção de desenho (proposta). Não existe fonte acadêmica em AUs para "convencido" ou "sorrateiro". Abreviações: bI/bO = browIn/browOut; lU/lL = lidUp/lidLow; C = corner; O = open; W = width.

| # | Expressão | Sobrancelhas | Pálpebras / olhar | Boca | Extras |
|---|---|---|---|---|---|
| 1 | Neutro | 0/0 | lU 1 | `line` W1 | — |
| 2 | Feliz de verdade | bI .2 bO .2, arco | lU .8 lL .6 | `smile` C+.9 O.2 | cheek .7, blush .3 |
| 3 | Rindo muito | bI .5 bO .3 | "^ ^" (lU 0, lL 1) | `D` O1.2 W1.4, dentes, língua .5 | headPitch +12, sacode 4-6 Hz, lágrimas |
| 4 | Sorriso tímido | bI .4 | lU .7, olhar baixo e de lado | `smile` C+.5 W.8 | blush .7, blushLines, headTilt 8 |
| 5 | Sorriso triste | bI .7 bO −.2 | lU .7 lTilt +.4 | `smile` C+.3 assimétrico | headTilt 6 |
| 6 | Sorriso forçado | 0/0 | lU 1 lL 0 (olho não sorri) | `rect` W1.4 C+.6, dentes | sweat 1, tremor 1 px |
| 7 | Sorriso nervoso | bI .6 bO −.1 | lU 1.1, pupila .8 | `wavy` W1.3 C+.4 | sweat 2, olhar foge |
| 8 | Convencido | bI −.1 bO .2 | lU .55 lL .3, olhar de lado | `smirk` C R+.7 L+.1 | headPitch +8 |
| 9 | Sarcástico | L .7 / R −.2 | lU .6, revira o olho | `smirk` C L+.4 R−.1 | headTilt −5 |
| 10 | Desconfiado | bI −.5, uma mais baixa | lU .5 lL .4, olhar de lado | `line` W.7 C−.2 | inclina para a frente |
| 11 | Cético | R +.9, L reta | lU 1 / .7 | `line` puxada para um lado | headTilt 5 |
| 12 | Culpado | bI .6 bO −.3 | lU .7, olhar baixo e desviando | `wavy` W.6 C−.2 | sweat, headPitch −10 |
| 13 | Envergonhado | bI .6 | lU .6, olhar baixo | `wavy` W.6 | blush 1, blushLines, sweat |
| 14 | Vergonha profunda | bI .8 bO −.4 | olhos apertados | `frown` C−.6 | gloom, headPitch −15, cobre o rosto |
| 15 | Determinado | bI −.6 bO .2 | lU .85 lL .3 lTilt −.4 | `line` firme | sparkle no olho |
| 16 | Orgulhoso | bI .1 bO .3 | lU .7 | `smile` fechado C+.6 | headPitch +12, peito estufado |
| 17 | Entediado | reta, 0/−.2 | lU .45 | `line` W.8 deslocada | cabeça apoiada na mão, suspiro |
| 18 | Com sono | bI .3 bO −.3 | lU .3 lTilt +.5, piscadas lentas | `line` / bocejo | zzz, cabeça "cai" |
| 19 | Confuso | L .8 / R −.4 | olha para cima e de lado | `wavy` W.7 deslocada | "?", headTilt 15 |
| 20 | Pensando | bI .3 ou uma sobe | lookY +.7 lookX .6 | `line` para o lado ou bico | dedo no queixo, "..." |
| 21 | Ideia! | bI .9 bO .9 | lU 1.3, pupila 1.2 | `O` → `D` | lâmpada; abaixa 2 q e sobe |
| 22 | Plano maligno | bI −1 bO +.5 | lU .55 lL .4 | `D` W1.6 C+1, dentes | sombra na testa, esfrega as mãos |
| 23 | Paquerador | R .5 | piscadela ou lU .6 | `smirk` C+.6 | blush .4, headTilt 10 |
| 24 | Nojo | bI −.5 | lU .6 lL .6 | `wavy` C−.5, upperLip .7 | noseWrinkle 1, cabeça recua |
| 25 | Desprezo | uma −.2 | lU .7, olha de cima | canto R+.5 só | headPitch +8 |
| 26 | Alívio | bI .5 bO −.1 | lU .3 | `smile` C+.4, sopro | ombros caem, suor some |
| 27 | Admiração | bI .7 bO .7 | lU 1.2, pupila 1.4 | `O` O.6 W.6 | stars, olha para cima |
| 28 | Pânico | bI 1 bO .2 | lU 1.4, pupila .35, tremendo | `triangle`/`rect` O1.2 W1.5 | sweat 3+, gloom, tremor 2 px |
| 29 | Chorando | bI 1 bO −.5 | lU .3 | `wavy` O.8 W1.3 C−.8 | stream, queixo treme |
| 30 | Quase chorando | bI .8 bO −.3 | lU .9, pupila 1.3 brilhante | `wavy` fechado C−.5 | tremor no lábio |
| 31 | Cara de paisagem | 0/0 | lU .8 | `line` W.7 | segurar 45-90 q |
| 32 | Deadpan | reta | lU .6, olha a câmera | `line` W.6 | sem movimento, corte seco |
| 33 | Irritado | bI −.6 | lU .7 lTilt −.4 | `line` apertada C−.3 | vein, tique na pálpebra |
| 34 | Furioso | bI −1 bO .4 | lU .7 lL .5, pupila .5 | `rect` W1.4 O.3 | vein pulsando, vapor, rosto vermelho |
| 35 | Preocupado | bI .7 bO −.1 | lU 1, olhar vai e vem | `wavy` W.7 C−.3 | sweat 1, mãos juntas |
| 36 | Esperançoso | bI .6 bO .3 | lU 1.1, pupila 1.3 | `smile` C+.3 | sparkle, headPitch +5 |
| 37 | Surpresa feliz | bI .9 bO .9 | lU 1.3, pupila 1.2 | `D` O1 C+.8 | stars, pulinho |
| 38 | Surpresa assustada | bI .9 bO .4 | lU 1.4, pupila .4 | `O`/`rect` C−.4 | sweat, recua |
| 39 | Empolgado | bI .6 bO .6 | lU 1.2, pupila 1.3 | `D` O1 W1.4 C+1 | pulinhos, sparkle |
| 40 | Sorrateiro | bI −.4 bO .3 | lU .5, olha de lado | `smirk` fechado | agachado, na ponta dos pés |
| 41 | Tonto | L .5 / R −.3 | spiral ou X X | `wavy` O.3, língua de lado | estrelinhas girando |
| 42 | Apaixonado | bI .5 bO .2 | hearts ou lU .5 | `smile`/`cat` C+.6 | blush 1, corações |
| 43 | Mente explodida | bI 1 bO 1 | lU 1.4, pupila .3 | `O` O1.4 | confete, linhas de impacto |
| 44 | Choque | bI 1 bO 1 | olhos brancos, sem pupila | `O`/`rect` O1.3 | gloom, congela 10-20 q |
| 45 | Bocejo | bI .3 bO −.2 | lU 0 apertado | `O` O1.5 W.9 | lágrima, braços para cima |
| 46 | Piscadela | lado fechado −.3 | um olho lU 0 lL .6 | `smile` C+.6, mais alto do lado da piscadela | sparkle |
| 47 | Emburrado | bI −.6 | lU .8, olhar de lado | bico, bochecha inflada | braços cruzados |

**[F] Tempo das expressões.** Microexpressões duram de 1/25 a 1/5 s. As macroexpressões, de 0,5 a 4 s, com fases de início, ápice e saída ([PMC3296074](https://pmc.ncbi.nlm.nih.gov/articles/PMC3296074/); [SAMM, arXiv](https://ar5iv.labs.arxiv.org/html/1911.01519)). Sorrisos espontâneos sobem em 0,5-0,75 s, e o sorriso falso tem **início abrupto** ([Krumhuber 2005](https://www.ffri.hr/~ibrdar/komunikacija/seminari/Krumhuber,%202005%20-%20Genuineness%20of%20smiles.pdf)). Sorrisos deliberados também têm início e saída mais rápidos e maiores ([Schmidt et al.](https://dx.doi.org/10.1007/s10919-008-0059-5)). Uma piscada no meio de uma virada rápida de cabeça esconde a troca de expressão, e piscadas lentas indicam cansaço ou tristeza ([Animation Mentor](https://newsletters.animationmentor.com/newsletter/1105/feature_tiptricks.html)). Personagens costumam levantar as sobrancelhas antes de falar ([AnimSchool](https://blog.animschool.edu/tag/facial-animation/)). Pelo FACS, o desprezo é unilateral. Sorrisos falsos tendem a ser mais assimétricos, embora o apoio da pesquisa seja misto ([Krumhuber 2005](https://www.ffri.hr/~ibrdar/komunikacija/seminari/Krumhuber,%202005%20-%20Genuineness%20of%20smiles.pdf)). E expressões espontâneas começam antes na metade esquerda do rosto ([Atten Percept Psychophys 2020](https://link.springer.com/10.3758/s13414-020-02080-5)).

| Evento **[P, derivado]** | Quadros |
|---|---|
| Microexpressão (escape) | 2-6 |
| Início natural | 8-15 (cartum); 15-23 (sorriso realista) |
| Início de sorriso falso | 3-5, abrupto de propósito, sem atraso entre os lados |
| Hold mínimo para leitura no celular | 15-24; normal 30-60; reação-piada 45-90 |
| Saída | 6-15 |
| Piscada lenta (sono/triste) | 10-16 |

| Ordem da transição **[P]** | Quadro de início |
|---|---|
| Olhar muda (o "pensamento") | 0 |
| Piscada opcional; troca de pálpebra-base com o olho fechado | 1-6 |
| Sobrancelhas (chegam primeiro) | 2-4 |
| Pálpebras | sobrancelha + 2 |
| Boca; o enum de forma troca quando `mouthOpen` passa pelo mínimo | sobrancelha + 3..6 |
| Cabeça/corpo (antecipação de 2-4 q no sentido contrário, overshoot no fim) | junto com a sobrancelha |
| Símbolos (gota, veia) | 4-8 q depois do ápice; saem antes da saída da expressão |

**[P] Mistura e assimetria.** Interpole os parâmetros contínuos com easing ou mola (z ≈ 0,7). Formas de boca e olhos especiais (estrela, coração, espiral) são **swaps** escondidos por piscada, squash da cabeça ou 1 quadro de pose intermediária. Ao misturar duas expressões, faça `lerp` por parâmetro e troque o enum quando o peso passar de 0,5. Um `asym` (−1..1) faz `R = base·(1+asym·0,5)` e `L = base·(1−asym·0,5)`. Para dar vida, toda expressão leva 5-10% de diferença entre os lados e 1-2 q de atraso de um lado. Desprezo, smirk, sarcástico, cético, piscadela, confuso, sorriso triste, tonto e sorriso forçado são fortemente assimétricos. Surpresa, medo, pânico, alegria verdadeira, choro forte e choque ficam simétricos. Na troca de peça, um "pop" de escala 1,08 → 1 em 1 quadro mantém o ar de recorte.

**[P] Legibilidade no 1080×1920.** Nas reações, o rosto ocupa pelo menos 8-10% da largura da tela; se não ocupar, a câmera aproxima (regra 12). O traço de sobrancelha e boca tem pelo menos 1/25 da largura do rosto (rosto de 200 px → 8 px), e a pupila pelo menos 1/10. Use **1,3-1,5×** os valores do catálogo nas piadas e 0,6-0,8× em falas calmas, com 1 símbolo por vez. O teste rápido: exportar um quadro, reduzir a ~360 px de largura e conferir se a emoção ainda se lê. Legendas ficam fora do rosto e das demonstrações (regras 8-9).

## Aparências: silhueta primeiro, 12 tons de pele, cabelo crespo variado e periferia como estilo

**[F] Forma, idade e corpo.** Círculo = amigável, quadrado = firme ou forte, triângulo = afiado ou antagonista, e uma silhueta clara faz o personagem ser reconhecido sem cor nem detalhe ([BINUS DKV](https://binus.ac.id/bandung/dkv/2025/11/04/character-design-101-turning-simple-shapes-into-personality/); [Dream Farm Studios](https://dreamfarmstudios.com/shape-language-in-character-design/)). A idade se lê pela contagem de cabeças: cerca de 4 aos 1 ano, 5-6 entre 2 e 5 anos, 6-6,5 entre 6 e 12, 7-7,5 na adolescência e 7,5-8 no adulto ([O'Reilly, Cartooning](https://www.oreilly.com/library/view/cartooning-character-design/9781560109679/xhtml/ch09.html); [Tuts+](https://design.tutsplus.com/tutorials/cartoon-fundamentals-how-to-draw-children--cms-21954)). A cabeça quase não cresce; o que cresce são pernas, peito e pescoço. No cartum, a criança pode ter cabeça ainda maior ([Tuts+, lifespan](https://design.tutsplus.com/tutorials/designing-a-characters-lifespan--vector-3976)). O idoso tem a coluna comprimida e a postura para a frente, com uma corcunda melhor desenhada como um "3 invertido" ([Clip Studio Tips](https://tips.clip-studio.com/ja-jp/articles/7059?org=1)).

| `idade` **[P, escala comprimida "chibi"]** | `cabecas` | `cabecaEscala` | Extras |
|---|---|---|---|
| Criança 4-7 | 3,0-3,5 | 1,15 | olhos mais baixos no rosto, bochecha redonda |
| Criança 8-12 | 3,5-4,0 | 1,05 | mochila, curativo no joelho |
| Adolescente | 4,5-5,0 | 1,0 | membros finos e longos, curvado para o celular |
| Adulto | 5,0-5,5 | 1,0 | ombro largo, pescoço grosso |
| Idoso | 4,8-5,2 | 1,0 | tronco inclinado 8-15°, cabeça à frente, joelho dobrado, bengala opcional |

**[P] `corpo`.** São multiplicadores sobre o tronco base. Magro: largura ×0,8. Robusto: largura ×1,2, altura ×0,9, pescoço quase some. Alto: pernas ×1,25. Baixo: pernas ×0,8. Gordo: tronco oval ×1,4, com a barriga em elipse passando da calça. Musculoso: ombro ×1,4, cintura ×0,9. Gestante: elipse na frente e centro de gravidade para trás, o que muda o andar (lean para trás). Os arquétipos da série falam pela forma. A fofoqueira é feita de círculos (rolos, óculos redondos) com um acento triangular no dedo apontando. O político é triângulo invertido (ombreiras, gravata-seta). O dono do bar é quadrado com barriga redonda e avental. Adolescentes são retângulos finos com acessório grande (boné, capuz, black). Um teste automático ajuda a separar o elenco: renderizar cada personagem em preto chapado e comparar as máscaras. Acima de ~0,85 de sobreposição (IoU), mude o cabelo, o corpo ou o acessório.

**[F] Pele.** A Monk Skin Tone Scale (Google, 10 tons, CC BY 4.0) é `#F6EDE4 #F3E7DB #F7EAD0 #EADABA #D7BD96 #A07E56 #825C43 #604134 #3A312A #292420` ([Wikiwand](https://www.wikiwand.com/en/articles/Monk_Skin_Tone_Scale)). Esses hex não foram conferidos no site oficial. A paleta do NHS Turas tem 16 tons de pele e 16 de cabelo, incluindo grisalhos `#E5EDF5 #97ABBC #6B7882` ([NHS Turas](https://www.turasdesignsystem.nhs.scot/design/illustrations/skin-and-hair-tones/)). A escala serve de ponto de partida e não deve ser atrelada a identidades étnicas ([Made Good Designs](https://madegooddesigns.com/?p=134640)). A sombra nunca é preta nem cinza: escureça puxando para vermelho ou roxo ([Tuts+](https://design.tutsplus.com/articles/a-quick-lesson-on-using-different-skin-tones-in-portrait-illustration--vector-9075)). Em pele escura, a saturação se mantém ([Creative Bloq](https://www.creativebloq.com/advice/painting-skin-tones)).

| id **[P; base de Monk/Turas, demais colunas derivadas]** | Nome | Base | Sombra | Blush | Lábio |
|---|---|---|---|---|---|
| p01 | muito clara rosada | #F6E3D8 | #E8BFAF | #F2A7A0 | #D98C88 |
| p02 | clara | #F3E7DB | #E2C6AF | #F0A99A | #D4897E |
| p03 | clara dourada | #F7DAAF | #E5B987 | #EFA27F | #CF8670 |
| p04 | média clara | #EADABA | #D4B68D | #E89E80 | #C47E6A |
| p05 | morena clara | #D7BD96 | #BE9A6F | #D98C6C | #B9705C |
| p06 | morena oliva | #C9A27A | #AD8358 | #CC7F5F | #A86450 |
| p07 | morena | #CF8655 | #B0683C | #C56A4A | #9E523F |
| p08 | parda | #A07E56 | #85633F | #B0654B | #8A4E3C |
| p09 | marrom | #825C43 | #69442F | #9C523D | #6F3B2E |
| p10 | marrom escura | #733F29 | #5A2E1C | #8E4433 | #5C2C22 |
| p11 | escura | #604134 | #4A2E25 | #7E3E33 | #4E2A24 |
| p12 | muito escura | #3A312A | #2C211C | #6B3A30 | #3E2620 |

**[P]** A sombra tem L −12%, matiz 5-10° para o vermelho e saturação +10%. A luz tem L +6%, puxando para o amarelo. O blush fica com 25-40% de opacidade, mais saturado (vinho, terracota) de p10 a p12. Em pele escura, o realce é âmbar ou roxo-claro, nunca branco-cinza, e o lábio é só um pouco mais escuro ou avermelhado que a pele, sem contorno grosso. Detalhes opcionais tratados com naturalidade: sardas, vitiligo, marca de nascença, rugas (2-3 traços na cor de sombra). Use os 12 tons em todos os papéis. A heurística de "3-5 tons por cena" ([Jukebox Print](https://www.jukeboxprint.com/tools/color-palettes/skin-tones)) não serve para multidão de bairro. A distribuição racial do Censo não foi verificada nesta pesquisa.

**[F] Cabelo.** Cabelo crespo começa por uma forma de volume sobre o crânio, depois recebe linhas orgânicas, **nunca retas**. Dreads e twists são cilindros, as tranças têm contorno mais uniforme e o nagô são pares de linhas finas seguindo a curva da cabeça ([Tuts+, afro hairstyles](https://design.tutsplus.com/tutorials/how-to-draw-natural-textured-afro-hairstyles-afros-locs-braids-twists--cms-31686); [Biowars](https://www.biowars.com/blog/how-to-draw-braids)). **[P]** Cada estilo é desenhado em quatro camadas recortadas, cada uma com sombra de deslocamento: `volume` (forma chapada), `textura` (cor escurecida 15-20%; em cabelo preto, linhas **mais claras**, `#3A302C`), `frente` e `tras`.

| Estilo **[P]** | Volume | Textura / nota |
|---|---|---|
| `blackPower` | círculo 1,4-1,8× a cabeça, borda de 14-20 lóbulos | 10-20 espirais pequenas |
| `cacheado` | nuvem até o ombro, 8-12 lóbulos | "S" nas pontas |
| `crespoCurto` | elipse 1,1× o crânio | pontinhos |
| `afroPuff` | 1-2 nuvens no alto + elástico | ótima silhueta infantil |
| `boxBraids` | 6-14 retângulos finos de pontas redondas | zigue-zague; miçanga opcional |
| `nago` | 4-8 faixas curvas, com o couro aparecendo entre elas | "V" repetido |
| `dreads` / `twists` | 8-16 cilindros irregulares | linhas transversais / diagonais |
| `rabo`, `coqueAlto/Baixo`, `lisoLongo`, `chanel`, `franja` | — | o rabo balança com mola f=2, z=0,3 |
| `degrade` | topo cheio; laterais em 3 faixas a 100/60/25% sobre a pele | risca opcional; muito comum no Brasil |
| `moicano`, `raspado`, `careca`, `calvicie` | — | brilho no topo da careca |
| `rolos`, `lenco/turbante`, `bone` (aba virável), `touca` | — | o turbante tem peso cultural (veja abaixo) |
| Pelos faciais | `barba` (rala = pontilhado), `cavanhaque`, `bigode` (fino ou "de tiozão"), `barbaPorFazer` a 30% | a sobrancelha (`grossa, fina, unida, grisalha`) também é marcador |

As cores de cabelo vêm da Turas mais extras: preto `#1B1716`, castanhos `#2F1F1E`/`#4A3022`/`#92571A`, loiros `#E6A50A`/`#F3CB61`, ruivo `#D36716`, vinho `#721821`, grisalho `#97ABBC`, branco `#E5EDF5`, além de tintas de moda (platinado, azul, rosa, roxo) e mechas em 20-30% dos fios.

**[F] Roupa como identidade.** A moda periférica é ferramenta de identidade, resistência e agência, diferente de "moda na periferia" ([IFSC](https://repositorio.ifsc.edu.br/bitstreams/dcb65883-7dae-42bf-8258-3ceae817815a/download); [CELACC/USP](https://celacc.eca.usp.br/sites/default/files/tcc/moda_periferica_contra_a_subalternidade_mariana_lima.pdf)). Ela mistura peças acessíveis e confortáveis, como a camisa de time, com acessórios de aparência mais luxuosa ([Centro Paula Souza](https://ric.cps.sp.gov.br/bitstream/123456789/16662/1/marketing_2023_2_mariaeduarda_sportlifeamodacomoidentidade.pdf)). A camisa da seleção já era tendência nas favelas antes do "Brazilcore" da Copa de 2022 ([CNN Brasil](https://www.cnnbrasil.com.br/lifestyle/brazilcore-estilo-que-sempre-foi-marca-na-periferia-vira-tendencia-de-moda-na-copa/)). Exibir o estilo é uma forma de reivindicar autoestima ([Correio Braziliense](https://www.correiobraziliense.com.br/cidades-df/2026/07/7466256-moda-underground-do-df-ganha-forca-e-molda-identidade-urbana.html)). **[P]** As camadas de desenho vão de trás para a frente: pernas → calçado → calça/bermuda/saia → camiseta → sobretudo → acessórios do corpo → cabeça → acessórios da cabeça, cada peça com `forma, cor, cor2, estampa, texto`. O guarda-roupa base:

| Grupo | Peças |
|---|---|
| Tronco | camiseta, regata, `camisaTime` (escudo genérico circular, cores inventadas ou verde-amarelo `#FFD400`/`#009C3B`; **sem escudos reais**), polo, camisa social, moletom com capuz, cropped, vestido florido, macacão |
| Pernas | bermuda (`tactel` com listra lateral), jeans `#3B5B8C`, calça social, legging, short jeans |
| Calçados | chinelo de tira "Y" com sola em 2 cores (**sem marca**), tênis de sola branca grossa / `tenisDeMola`, sapato social, sandália, botina, pantufa, descalço |
| Papéis | uniforme escolar público genérico, avental (feirante, padeiro, dona do bar), jaleco com crachá, entregador (faixa refletiva, mochila térmica, capacete, **sem marca de app**), terno de político (ombreiras, broche de partido inventado), macacão de obra |
| Acessórios | óculos (redondo, quadrado, gatinho, escuro), argola dourada, corrente `#D4A62A`, relógio, mochila, pochete, sacola de feira listrada, crachá, fone, celular, tatuagem simples, piercing, curativo, terço/guia, bengala, leque |
| Estampas | listras (6-12% do tronco), xadrez de festa junina, floral, poá, chita (Nordeste), camuflado, texto, degradê |

**[F] Estética de papel.** A textura de South Park é aplicada no computador sobre papel escaneado, com sombra gerada pelo espaço entre as camadas e formas geométricas simples em cores chapadas ([AWN](https://www.awn.com/animationworld/dig-using-computers-simulate-cut-out-animation-techniques-south-park-and-blues-clues); [South Park Studios FAQ](https://southpark.cc.com/news/712d55/faq-do-you-still-use-construction-paper-to-animate-the-show)). Paper Mario define o estilo como recortes 2D em mundos 3D de papel ([Super Mario Wiki](https://mariowiki.com/wiki/Paper_Mario_(series))). A equipe de Tearaway percebeu que papel de construção tem pouca textura e **não pode ser cortado em pedaços muito pequenos**, um limite que guiou o design ([Pocket Gamer](https://www.pocketgamer.com/articles/057875/r/)). "O Menino e o Mundo" combinou lápis de cor, giz, canetinha e colagem, usando o branco do papel como matéria ([Format](https://www.format.com/pt/magazine/features/illustration/ale-abreu-filmmaker-interview-boy-and-the-world/)). **[P]** Por personagem, no máximo pele + cabelo + 3 cores de roupa + 1 acento. Detalhes menores que ~2% da altura do boneco viram traço de caneta, e não recorte (a regra de Tearaway). Os cenários ficam mais dessaturados (papelão `#C8A876`, parede `#E9DCC3`, céu `#BFD9E8`) que os personagens. Cada boneco leva contorno branco de 2-4 px e sombra projetada de 3-6 px para baixo e para a direita, em preto a 18-25% com blur leve. Tachinhas nas juntas reforçam o ar de boneco articulado. O parâmetro `material` alterna entre `papel` (ruído de fibra a 6-10%, borda irregular de 1-2 px), `cartolina` (saturada, borda limpa), `feltro` (borda com fiapos, costura tracejada, sem borda branca), `papelao` (`#B98E5A` com ondulação a 8%), `colagem` (recortes de "revista", fita translúcida `#F5F0D0` a 60%) e `gizDeCera` (hachura que deixa o papel aparecer). A paleta-mãe sugerida: `#F2C14E #E9724C #C5283D #2E8B57 #3A6EA5 #22333B #F4A6C1 #9B7EDE #F8F4EA #2A2A2A`.

**[F] Representação.** Estudos brasileiros documentam o padrão histórico de personagens negros em posições periféricas e estereotipadas na TV ([Revistas USP, Extraprensa](https://revistas.usp.br/extraprensa/pt_BR/article/view/223053/217719)). Defendem o "pretagonismo" ([CELACC/USP](https://celacc.eca.usp.br/sites/default/files/tcc/-artigo_cientifico_2020_-_-convertido.pdf)) e o design afirmativo na animação seriada ([Editora PUC-Rio](https://www.editora.puc-rio.br/media/Design%20afirmativo-ebook.pdf)). O coletivo Nyama Animação Negra existe por causa da escassez de representatividade negra na animação nacional ([UFRJ Pantheon](https://pantheon.ufrj.br/bitstream/11422/12603/1/GSilva.pdf)). **[P] Regras para o gerador e o roteiro.** Lábios, nariz e olhos seguem as mesmas regras de forma em todos os tons de pele: sem lábio gigante em pele escura e sem olho "puxado" como marca de asiático. Pele e cabelo são sorteados **independentemente do papel**, e o elenco fixo é auditado para que nenhum tom fique só com serviço ou vilão. Cabelo crespo aparece em protagonistas, profissionais e crianças, sem piada de "cabelo ruim". Corrente, boné, chinelo e camisa de time são estilo, não sinal de ameaça. Turbante, ojá, guias, terço, véu e kipá entram com respeito, nunca como piada. Corpos gordos, idosos, com deficiência, vitiligo e albinismo aparecem com a mesma competência que os outros. Os arquétipos cômicos (fofoqueira de rolos, político sorridente) zombam da **atitude**, não de origem, sotaque ou classe. Roupas nordestinas, como chita e chapéu de couro, aparecem como orgulho regional.

## Onde as fontes param e o render precisa decidir

As lacunas são concretas e mudam a prioridade dos testes. Não há fonte com quadros por ação cotidiana, nem com amplitudes de bob ou braço para cut-out, nem com valores de f/z/r do vídeo de t3ssel8r. A tabela de ações e os presets de mola devem ser validados num **render de teste por ação** (um short de calibração). O reconhecedor fonético do Rhubarb nunca foi medido em PT-BR, então o primeiro teste da trilha de fala é comparar Rhubarb com o algoritmo por texto numa frase do Ivou com muitos "ão", "lh" e "l" final. Os valores do catálogo facial não vêm de estudo; o critério é o teste de 360 px. Os hex de sombra, blush e lábio são derivados, não medidos, e precisam ser conferidos sob a luz do mundo 3D. Não houve fonte sobre Moho, Duik, a virada de Paper Mario, a técnica de rosto de Tearaway, nem sobre o redesign de personagens brasileiros como o Jeremias. E a frequência de gestos por minuto é proposta, não medição.

## Conclusão

O padrão comum às fontes é que **a fluidez vem de estrutura, não de quantidade de keyframes**. Overgrowth anima um personagem com cerca de 13 poses. South Park troca peças em vez de deformar. O Spine resolve combinações com tracks e alpha. A mola de t3ssel8r transforma antecipação e overshoot em dois números. Para um rig por código renderizado em blocos no Remotion, a consequência prática é investir primeiro nas peças determinísticas e reutilizáveis: fase por distância, molas em forma fechada, inertialization e sorteios com semente. Só depois vale aumentar o catálogo de poses e rostos, porque cada pose nova herda toda a fluidez sem custo extra.

A segunda conclusão é que **a fala pode dirigir quase toda a atuação de forma automática**. Com o `words.json` e o áudio, as regras de McNeill (golpe antes da tônica), do Rhubarb/Polly (visemas adiantados 1-2 q) e do backchannel (aceno na pausa de 400 ms depois de 1 s de fala) geram gesto, boca, piscar e reação do ouvinte sem keyframe manual. Sobra para a mão do animador só o que exige intenção: a pose de piada, a expressão-chave e a direção de câmera. Na aparência, a regra que mais protege a série é separar sorteio de papel e sorteio de aparência e auditar o elenco por silhueta (IoU) e por distribuição de tons. Assim a diversidade vira propriedade do sistema, e não algo que depende de lembrar em cada vídeo.
