# Equilíbrio / centro de massa para posar bonecos 2D e checagens automáticas de anatomia

## 1. Onde fica o centro de massa (COM) e como calculá-lo a partir das peças do boneco

### Takeaway
O COM de um adulto em pé fica por volta de 55% (mulher) a 57% (homem) da altura, medido do chão, na linha média, logo à frente de S2 (mais ou menos na altura do umbigo). Num boneco 2D, calcule o COM como a média ponderada dos COMs das peças, usando as frações de massa de Dempster/Winter ou de Zatsiorsky/de Leva (tabelas abaixo).

### Cited Findings
- O CG em pé fica "na linha média, logo à frente da segunda vértebra sacral", a ~57% da altura no homem e ~55% na mulher. A variação na população vai de 56 a 58%. — [MDPI Appl. Sci. 15(12):6812](https://mdpi.com/2076-3417/15/12/6812)
- Na mulher o CG fica mais baixo (55% contra 57%) porque a pelve é mais larga e os ombros mais estreitos. — [Masaryk Univ., slides de biomecânica](https://is.muni.cz/el/fsps/jaro2013/bp2054/um/40889247/12_Biomechanics_-_Prezentace_aplikace_Microsoft_PowerPoint.pdf?lang=en)
- Curso de biomecânica: o COG fica no promontório sacral, à frente de S2, a 55% da altura. — [OUHSC "Body segments and masses"](https://ouhsc.edu/bserdac/dthompso/web/namics/mass.htm)
- Um preprint de 2024 dá 56% (homem) e 55% (mulher) a partir da sola dos pés, mas contesta que esse ponto estático seja o verdadeiro COM do corpo inteiro. É uma voz minoritária e ainda não revisada por pares. — [Preprints.org 202411.0688](https://www.preprints.org/manuscript/202411.0688)
- Texto de animação: o CG humano fica "mais ou menos na altura do umbigo" e se desloca conforme a pose. — [Animator Island, Principles of Animation Physics pt. 4](https://www.animatorisland.com/?p=3896)
- **Dempster, adaptado por Winter (2009).** Fração da massa corporal e posição do COM medida a partir da extremidade proximal, como fração do comprimento:

  | Segmento | Fração de massa | COM a partir do proximal |
  |---|---|---|
  | mão | 0,006 | 0,506 |
  | antebraço | 0,016 | 0,430 |
  | braço | 0,028 | 0,436 |
  | coxa | 0,100 | 0,433 |
  | perna (canela) | 0,0465 | 0,433 |
  | pé | 0,0145 | 0,500 |
  | cabeça + pescoço | 0,081 | 1,000 |
  | tronco | 0,497 | 0,500 |
  | tórax | 0,216 | 0,820 |
  | abdome | 0,139 | 0,440 |
  | pelve | 0,142 | 0,105 |
  | HAT (cabeça, braços, tronco) | 0,678 | 0,626 |

  — [Duarte/BMClab, notebook BodySegmentParameters](https://raw.githubusercontent.com/demotu/BMC/refs/heads/master/notebooks/BodySegmentParameters.ipynb)
- **Zatsiorsky ajustado por de Leva (1996).** Fração de massa, com o COM entre parênteses como fração do comprimento a partir da primeira extremidade citada:

  | Segmento (extremidades) | Homem | Mulher |
  |---|---|---|
  | Cabeça (vértice até o gônio médio) | 0,0694 (0,5976) | 0,0668 (0,5894) |
  | Tronco (supraesternal até o quadril médio) | 0,4346 (0,4486) | 0,4257 (0,4151) |
  | Braço (centro do ombro até o do cotovelo) | 0,0271 (0,5772) | 0,0255 (0,5754) |
  | Antebraço (cotovelo até o punho) | 0,0162 (0,4574) | 0,0138 (0,4559) |
  | Mão (punho até o 3º metacarpo) | 0,0061 (0,7900) | 0,0056 (0,7474) |
  | Coxa (quadril até o joelho) | 0,1416 (0,4095) | 0,1478 (0,3612) |
  | Canela (joelho até o tornozelo) | 0,0433 (0,4395) | 0,0481 (0,4352) |
  | Pé (calcanhar até a ponta) | 0,0137 (0,4415) | 0,0129 (0,4014) |

  Subdivisão do tronco no homem: superior 0,1596, médio 0,1633, inferior 0,1117. — [Duarte/BMClab, mesmo notebook](https://raw.githubusercontent.com/demotu/BMC/refs/heads/master/notebooks/BodySegmentParameters.ipynb)
- O de Leva ajusta os dados de Zatsiorsky-Seluyanov, obtidos por varredura com raios gama. No modelo de Zatsiorsky, o tronco tem fração de massa cerca de 15% menor que no de Dempster. — [resumo da busca, informahealthcare / CDC stacks](https://informahealthcare.com/doi/abs/10.1080/23335432.2023.2268686)

### Inferences
- Algoritmo para o boneco 2D:
  - Para cada peça i: `p_i = prox_i + r_i * (dist_i - prox_i)`.
  - `COM = Σ m_i p_i / Σ m_i`.
  - Para objeto carregado (mochila, caixa): some `m_obj * p_obj` e acrescente `m_obj` ao denominador. Uma mochila de 10% da massa corporal desloca o COM total em ~0,1 × (distância entre a mochila e o COM) / 1,1.
- Simplificação para personagem de desenho (cabeça grande): as frações reais deixam a cabeça com só ~7-8%. Num boneco estilizado com cabeça de 1/3 da altura, dá para subir a fração da cabeça para ~0,12-0,15 e renormalizar, para que o equilíbrio "pareça" certo. Isso é escolha estética, não dado.
- Teste de sanidade: em pé e neutro, o COM calculado deve cair entre 53% e 58% da altura e na vertical do meio dos pés. Fora disso, as frações ou os pivôs das peças estão errados.

### Gaps
- Não peguei a tabela do de Leva direto do PDF original (o certificado do site falhou). Os números vêm da reprodução do BMClab, que dá a referência do "CM Long" a partir da primeira extremidade listada.
- Não achei frações de massa medidas para crianças nem para proporções de desenho animado.

## 2. Base de apoio, linha de prumo, contrapposto e compensação (alcançar, carregar, inclinar, levantar da cadeira, agachar, pegar do chão, empurrar/puxar)

### Takeaway
Regra única: parado, o boneco está em equilíbrio quando a vertical que passa pelo COM (somando objetos carregados) cai dentro do polígono de apoio (os contatos com o chão, a cadeira, a parede). Cada pose de "compensação" é só o corpo mexendo outras massas para manter essa projeção dentro da base.

### Cited Findings
- Um personagem parado só está em equilíbrio se o CoG estiver sobre a base de apoio. Com os pés juntos a base é pequena; num pé só, é apenas a área de contato daquele pé. O ponto onde a linha de gravidade toca o chão precisa cair dentro da base. — [Animator Island pt. 4](https://www.animatorisland.com/?p=3896)
- Para carregar algo pesado, o personagem se inclina para manter o CoG combinado sobre os pés e segura o objeto perto do corpo. Acelerar a carga para cima a deixa efetivamente mais pesada. Se a carga for pesada demais, o CoG combinado sai da base e o personagem tomba. — [Animator Island pt. 4](https://www.animatorisland.com/?p=3896)
- Deslocar o CoG alguns centímetros para o lado já muda muito o peso entre os pés. A troca de peso costuma levantar o quadril e baixar o ombro do lado de apoio (contrapposto). — [Animator Island pt. 4](https://www.animatorisland.com/?p=3896)
- Regra clássica de desenho: a figura está em equilíbrio quando uma linha baixada da fúrcula esternal (o "pit of the neck") passa pelo centro da base. Para figuras mais ou menos eretas, é essa a linha de gravidade. — [Oehler 1927, Heidelberg](https://digi.ub.uni-heidelberg.de/diglit/oehler1927/0040); [Scribd, Balance tutorial](https://www.scribd.com/document/554908092/BalanceTutorial)
- Proko discorda e prefere baixar a linha do centro das massas grandes (quadril + caixa torácica), não do pescoço. A linha deve cair entre os pés ou sobre o pé de apoio. A perna de apoio empurra um lado da pelve para cima e a caixa torácica gira para o outro lado ("blocos empilhados que se equilibram"). Outras bases também valem: pé + joelho, mãos + joelhos, quadril + cotovelo, parede, sentado. A pose de corrida real NÃO está em equilíbrio estático (o CG vai à frente do pé). — [Proko, How to Draw Balanced Poses](https://www.proko.com/how-to-draw-balanced-poses)
- Levantar da cadeira: há uma fase de flexão do tronco seguida da extensão do tronco e das pernas depois que o assento é descarregado. Se o tronco dobra menos, o COM vai para trás e cresce a exigência sobre o quadril. Avançar o COM de forma suave e gradual dá um COM mais anterior no momento de sair do assento. — [Frontiers Hum. Neurosci. 2021](https://www.frontiersin.org/articles/10.3389/fnhum.2021.678302/pdf); [PMC4514829](https://pmc.ncbi.nlm.nih.gov/articles/PMC4514829); [PMC4122698](https://pmc.ncbi.nlm.nih.gov/articles/PMC4122698)
- Agachar versus "stoop" (curvar com o joelho quase reto) para pegar do chão:
  - O Stoop-Squat-Index vai de 0 (agachamento puro) a 100 (curvar puro) e mede quanto do gesto vem da inclinação do tronco e quanto da flexão de quadril e joelho.
  - Agachar com o tronco mais ereto aumenta o momento no joelho e reduz o no quadril.
  - — [Stoop-Squat-Index, arXiv 2108.05795](https://arxiv.org/pdf/2108.05795); [PMC10987311](https://pmc.ncbi.nlm.nih.gov/articles/PMC10987311/figure/attachment-198462); [PubMed 17103232](https://pubmed.ncbi.nlm.nih.gov/17103232/)
- Lista de armadilhas de Cantor (2002): um objeto estático precisa ter o CG sobre o apoio, e o bípede leva o centro para cima do pé de apoio ANTES de levantar a outra perna. — [Cantor, 19 common CG animation pitfalls](https://aabid21.blogspot.com/2008/06/19-common-cg-animation-pitfalls-and.html)

### Inferences (regras de pose para implementar)
- **Em pé, neutro.** `COM.x` na metade da distância entre os tornozelos; pés separados ~ a largura do quadril. Prumo da fúrcula (ou do centro quadril+tórax) caindo entre os pés.
- **Contrapposto.**
  - `COM.x` sobre o pé de apoio, com margem de ±10% do comprimento do pé.
  - O quadril do lado de apoio fica mais alto: inclinação da pelve de ~5-10°.
  - A linha dos ombros inclina para o lado oposto (ombro do lado de apoio mais baixo), ~3-8°.
  - A cabeça volta a ficar sobre o pé de apoio.
  - A perna livre fica com o joelho um pouco dobrado e o pé à frente ou ao lado.
  - Os ângulos são heurística de desenho; não achei número medido.
- **Inclinar ou alcançar para a frente.** Para cada massa que vai à frente (tronco, braços), outra massa vai para trás: o quadril recua e/ou uma perna vai para trás como contrapeso. Restrição: `COM.x` continua dentro de `[calcanhar, ponta]`.
- **Carregar uma sacola de um lado.** O tronco se inclina para o lado oposto e o braço livre se abre até o COM combinado voltar ao meio da base. Carga na frente (caixa): tronco para trás e caixa encostada no peito.
- **Levantar da cadeira.** Fase 1: o tronco dobra para a frente até o nariz/cabeça passar sobre os dedos dos pés e o COM entrar na base dos pés. Só então o quadril sai do assento (fase 2: as pernas estendem). Checagem: no quadro em que o contato "assento" some, `COM.x` precisa estar dentro do polígono dos pés.
- **Agachar.** Joelhos à frente dos pés, quadril para trás e para baixo, tronco inclinado para a frente; `COM.x` sobre o meio do pé. Calcanhar no chão exige dorsiflexão (veja a seção 4).
- **Pegar algo do chão.**
  - Agachando: quadril para trás e para baixo, tronco moderadamente inclinado.
  - Curvando ("golfer's lift" ou stoop): tronco quase horizontal, quadril para trás e, às vezes, uma perna para trás como contrapeso.
  - Nos dois casos, a mão chega ao objeto na frente dos pés e o quadril compensa atrás.
- **Empurrar/puxar.** Fora do equilíbrio estático, porque a força das mãos entra no balanço. Empurrando, o COM fica À FRENTE dos pés (corpo inclinado, pé de trás estendido). Puxando, fica ATRÁS dos calcanhares. A inclinação cresce com a força. A checagem estática deve ser desligada ou trocada por "COM projetado + força das mãos".
- **Sentado.** O polígono de apoio passa a incluir a superfície do assento sob os ísquios (mais os pés). Encostado na parede ou apoiado na mão: o ponto de contato entra no polígono.

### Gaps
- Não encontrei números medidos para o ângulo do tronco no momento de sair do assento, para a inclinação de pelve e ombros no contrapposto, nem para o ângulo de inclinação ao empurrar com dada força. Os valores acima são heurísticas.
- Não confirmei o conteúdo exato sobre peso e equilíbrio no Animator's Survival Kit (Williams), em Preston Blair ou em Eric Goldberg: as fontes acessíveis não traziam o texto.

## 3. Ensino de animação sobre peso, equilíbrio e erros comuns (twinning, peso, flutuar, interpenetração)

### Takeaway
A literatura de animação trata desequilíbrio, twinning, falta de peso, interpenetração e movimento linear de punho/tornozelo como os erros clássicos. Quase todos podem ser transformados em métricas.

### Cited Findings
- As 19 armadilhas de Cantor (Sony Imageworks, 2002) incluem: falta de peso, personagem fora de equilíbrio, twinning (membros opostos espelhados que começam e param no mesmo quadro), movimento repetitivo, volume que muda no squash/stretch, punho/tornozelo em linha reta (o "jeito de marionete": membros naturais fazem arcos), holds congelados, interpenetração de geometria e excesso de automação (constraints deixam tudo "perfeito demais"). — [Cantor via blog](https://aabid21.blogspot.com/2008/06/19-common-cg-animation-pitfalls-and.html)
- Shawn Kelly (Animation Mentor) divide o twinning em pose gêmea e timing gêmeo, sendo o timing gêmeo o mais comum. Evitar twinning leva a contraste, peso e poses dinâmicas. — [Animation Mentor blog](https://animationmentor.com/?p=4836)
- Personagem "boiando", desconectado, aparece entre os erros de iniciante: falta conexão com o ambiente. — [School of Motion](https://www.schoolofmotion.com/blog/new-to-2d-character-animation-here-are-the-most-common-mistakes-and-how-to-avoid-them); [Animation Apprentice](https://www.animationapprentice.org/blog/five-common-mistakes-made-by-junior-animators-and-how-to-fix-them-5-nov-2025.html)
- Num salto, o CoG segue uma parábola, qualquer que seja a rotação do tronco ou dos membros. — [Animator Island pt. 4](https://www.animatorisland.com/?p=3896)
- David Rosen (GDC 2014, "An Indie Approach to Procedural Animation", Overgrowth): poucas poses-chave mais procedimentos simples para obter animação interativa e fluida. — [Game Developer](https://gamedeveloper.com/design/video-an-indie-approach-to-procedural-animation); [Unity discussions](https://discussions.unity.com/t/an-indie-approach-to-procedural-animation-gdc-video-talk/538228)
- Gibbon: Beyond the Trees modelou o gibão como um rig de dois pontos (mão + COM) e partiu da física para o visual. — [Game Developer deep dive](https://www.gamedeveloper.com/programming/deep-dive-physics-based-animation-in-gibbon-beyond-the-trees)

### Inferences
- Para um pipeline por código: escrever poses-chave poucas e fortes, e deixar procedimentos (IK de pés, compensação de quadril pelo COM, molas) resolverem o resto. É coerente com Rosen e com Gibbon.

### Gaps
- Não achei, nas fontes acessadas, nada sobre "tangentes" de composição nem sobre o tratamento de "solid drawing" com números. Ficam só como conceito geral.

## 4. Checagens automáticas por quadro (validação) e como motores implementam restrições

### Takeaway
Com poucos testes geométricos por quadro dá para pegar quase todos os erros: comprimento dos ossos, sinal do ângulo de dobra (cotovelo/joelho), limites de amplitude, contato com o chão (penetração, flutuação, patinação), COM dentro da base, colisão de cápsulas, twinning e ordem de profundidade (z-order). Os motores resolvem a direção da dobra com "hint/pole" (Unity) ou com a flag de direção de dobra (Spine).

### Cited Findings
- **Amplitude articular típica (graus).** Ponto zero = posição anatômica neutra.
  - Cotovelo: flexão 140, extensão 0.
  - Antebraço: pronação 80, supinação 80.
  - Punho: flexão 60, extensão 60, desvio radial 20, desvio ulnar 30.
  - Ombro: flexão 180, extensão 50, abdução 180, adução 50, rotação interna e externa 90.
  - Quadril: flexão 100, extensão 30, abdução 40, adução 20.
  - Joelho: flexão 150.
  - Cervical: flexão 60, extensão 75, inclinação lateral 45, rotação 80.
  - Tóraco-lombar: flexão 45-50, extensão 25, inclinação lateral 25, rotação 30.
  - — [WikEM Joint ROM table](https://wikem.org/wiki/Joint_ROM_(Table))
  - ATENÇÃO: essa tabela dá tornozelo "plantar 20 / dorsi 30", o que parece invertido em relação aos valores clínicos usuais (plantar ~50, dorsi ~20). Não verifiquei.
- Estudo de ROM do CDC (adultos de 20 a 44 anos): flexão do quadril ~130-134° e flexão do joelho ~138-142°. A flexão do quadril aparece maior que os 100° da WikEM porque a medição é feita com o joelho dobrado. — [CDC Joint ROM Study](https://archive.cdc.gov/www_cdc_gov/ncbddd/jointrom/index.html)
- **Métricas de contato com o pé** (pesquisa de geração de movimento):
  - Contato = pé a ≤5 cm do chão e velocidade vertical ≤20 cm/s.
  - Patinação: velocidade do dedo acima de 0,2 m/s durante o contato.
  - Penetração: profundidade abaixo do plano, contada acima de uma tolerância de 1 cm.
  - Flutuação: distância positiva entre o chão e as cápsulas do pé quando o pé deveria estar apoiado.
  - Recomendação: tirar o contato de uma referência (o roteiro), não do próprio movimento, para que "perder contato" não melhore a nota.
  - Os limiares variam entre artigos; um deles usa contato de 2,5 mm e tolerância de 0,30 m/s.
  - — [NVIDIA Kimodo, benchmark metrics](https://research.nvidia.com/labs/sil/projects/kimodo/docs/benchmark/metrics.html); [Survey arXiv 2307.10894](https://arxiv.org/pdf/2307.10894); [HumanScore arXiv 2604.20157](https://arxiv.org/pdf/2604.20157); [Human2Humanoid arXiv 2606.03476](https://arxiv.org/pdf/2606.03476)
- Não existe ainda uma métrica padronizada de plausibilidade física. — [Survey arXiv 2307.10894](https://arxiv.org/pdf/2307.10894)
- **Spine (IK em 2D).**
  - O IK de 2 ossos tem a flag "bend positive" (dobra anti-horária ou horária), que pode ser chaveada.
  - O mix FK/IK entre 0 e 100 pode inverter a dobra de repente, porque interpola pelo caminho mais curto.
  - "Softness" desacelera os ossos perto da extensão total e evita o estalo.
  - "Stretch" alonga os ossos quando o alvo está além do alcance. É justamente o que gera a deriva de comprimento se for deixado ligado.
  - — [Spine IK constraints](https://esotericsoftware.com/spine-ik-constraints)
- **Unity Animation Rigging, Two Bone IK.** Cadeia Root/Mid/Tip com Target e um Hint (pole) opcional que define para onde o membro dobra, com pesos separados para posição, rotação e hint. — [Unity docs](https://docs.unity3d.com/Packages/com.unity.animation.rigging@1.3/manual/constraints/TwoBoneIKConstraint.html)

### Inferences: checagens implementáveis (pseudocódigo e limiares sugeridos)
1. **Comprimento de osso.** Para cada osso, `|L_t - L_rest| / L_rest > 0,02` gera alerta. Em 2D com peças em escala, verifique também a escala de cada sprite (> ±3% sem squash intencional). Variação de área > 5% no squash/stretch indica que o volume não se conservou (Cantor #10).
2. **Direção da dobra.** Use o produto vetorial 2D `s = cross(mid - root, tip - mid)`. Joelho de perfil virado para a direita: `s` precisa ter o sinal "joelho para a frente"; cotovelo, o oposto. Sinal trocado, ou troca de sinal entre quadros com o membro dobrado > 10°, é erro (pega o "flip" do mix do Spine).
3. **Limites de amplitude.** Ângulo relativo de cada junta contra a tabela acima, com tolerância de +10° para cartoon:
   - cotovelo e joelho em [0, 145/150];
   - punho em [-60, 60];
   - pescoço: flexão até 60 e extensão até 75;
   - tronco: flexão até ~50 entre pelve e tórax (o resto da inclinação vem do quadril).
   - Hiperextensão (ângulo < 0 em cotovelo ou joelho) gera alerta, salvo se for marcada como intencional.
4. **Chão.**
   - Penetração: `y_pé < y_chão - 1% da altura` (ou 1 cm em escala).
   - Flutuação: pé marcado como "apoiado" no roteiro com folga > 1-2% da altura.
   - Patinação: pé apoiado com `|Δx|/Δt` acima de ~0,2 m/s convertido para px/s (ou mais de 2 px por quadro numa tela de 1080 px).
5. **Equilíbrio.**
   - Monte o polígono de apoio com os contatos ativos (pés, joelho, mão, assento) e projete o COM (seção 1, incluindo os objetos).
   - Erro se ficar fora do intervalo `[min x, max x]` dos contatos menos uma margem de 5% do comprimento do pé, durante mais de N quadros (N ≈ 3).
   - Pule a checagem em quadros marcados como "dinâmico" (andar, correr, pular, empurrar). No salto, verifique se a trajetória do COM é uma parábola (segunda diferença constante em y).
6. **Autointerseção.**
   - Cada osso vira uma cápsula (segmento + raio ≈ metade da largura da peça). Teste a distância segmento-segmento < r1 + r2 entre pares não adjacentes: mão contra tronco, mão contra cabeça, perna contra perna.
   - Com objetos de cena (mesa, cadeira), teste cápsula contra retângulo.
   - Permita contatos que o roteiro declarar (mão no quadril, por exemplo).
7. **Cabeça solta.** Distância entre a base da cabeça e o topo do pescoço > 1-2 px, ou ângulo da cabeça em relação ao tronco fora da faixa da cervical.
8. **Ombro acima de 90°.** Braço com abdução ou flexão > 90° exige que a clavícula/escápula suba: rotacionar ou subir a peça do ombro ~1/3 do ângulo excedente (heurística do ritmo escapuloumeral, sem fonte aqui). Ombro parado com braço > 120° gera alerta.
9. **Quadril sem inclinação.** Se um pé está sem carga (levantado ou com o COM sobre o outro pé), mas a pelve está a 0° e os ombros a 0° durante mais de 0,5 s, alerta de "pose dura": pede contrapposto.
10. **Twinning.**
    - Pose: compare o ângulo do membro esquerdo com o do direito espelhado; se `|θL - θR_espelhado| < 5°` em todas as juntas, é pose gêmea.
    - Timing: os quadros-chave (picos de velocidade angular) dos dois lados caem no mesmo quadro mais de X% das vezes; peça um desvio de 2-4 quadros.
11. **Punho quebrado.** Ângulo do punho fora de [-60, 60], ou mão com escala/orientação descontínua entre quadros.
12. **Braço atrás do corpo sem motivo.** Ombro em extensão > 50°, ou mão atrás do plano do tronco na z-order sem estar marcada no roteiro.
13. **Z-order.** Os membros do lado longe da câmera ficam atrás do tronco e os do lado perto, na frente. Detecte trocas de z-order de um quadro para o outro sem um "giro" declarado.
14. **Arcos.** Trajetória do punho e do tornozelo com curvatura ~0 por mais de N quadros gera alerta de "marionete" (Cantor #11).

### Gaps
- Não achei documentação pública detalhada de checagens de sanidade internas do Unreal Control Rig nem de pipelines de motion matching. Só as constraints do Unity e do Spine foram confirmadas.
- Os limiares de pixel e de porcentagem acima são propostas derivadas, não valores publicados para 2D.
- Não verifiquei a palestra do Rain World nem o conteúdo específico da palestra de Rosen sobre equilíbrio.
