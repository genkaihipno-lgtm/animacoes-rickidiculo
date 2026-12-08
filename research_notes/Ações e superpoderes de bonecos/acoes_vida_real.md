# Ações da vida real para bonecos 2D recortados (poses-chave e tempos em quadros, 30 fps)

Convenções destas notas:
- Conversão 24 fps → 30 fps: multiplicar os quadros por 1,25 (12 q @24 = 15 q @30). Arredondar para o inteiro mais próximo.
- **[MEDIDO]** = dado de biomecânica/física com fonte. **[OFÍCIO]** = regra de animação (escola, tutorial, livro). **[DERIVADO]** = conta minha a partir de dado com fonte (fica em "Inferences").
- Limitação importante: não consegui ler o texto do *Animator's Survival Kit* (o PDF do archive.org veio só como binário comprimido e não havia leitor de PDF instalado), nem a palestra do GDC "Building a Better Jump", nem a página de pulo da Toon Boom (403). Os números atribuídos a Williams abaixo vêm de páginas secundárias, e marquei onde isso acontece.

## 1. Agachar/levantar, pulo parado, pulo correndo, queda de altura e aterrissagem (tempo de voo × altura)

### Takeaway
O tempo no ar é pura física e pode ser calculado (subida = sqrt(2h/g); voo total = 2·sqrt(2h/g)). Um pulo parado real de ~30 cm fica ~0,5 s no ar (≈15 q @30). O resto (antecipação, impacto, recuperação) é regra de ofício: a antecipação e a recuperação crescem com o peso e a altura, e a aterrissagem "bate" em 1–2 quadros e depois absorve.

### Cited Findings
- Altura do pulo pode ser derivada do tempo de voo (método do "flight time"); exige aterrissar com as pernas estendidas para a medida ser correta. Tempo de contato com o chão = do toque até a decolagem. [MEDIDO] — [Sensors/PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10224001/table/sensors-23-04820-t001); [PMC12733763](https://pmc.ncbi.nlm.nih.gov/articles/PMC12733763/)
- Pulo com contramovimento = descida preliminar (agachar) seguida de subida explosiva; o "tempo até decolar" é métrica separada e menor tempo está ligado a pulo melhor. [MEDIDO] — [PMC11561012](https://pmc.ncbi.nlm.nih.gov/articles/PMC11561012)
- Exemplo de planejamento de um salto em distância parado (24 fps, 100 q): 30 q preparação/antecipação, 15 q impulso, 27 q no ar, 28 q aterrissagem+recuperação; poses-chave em F1 (parado), F60 (topo), F72 (preparando aterrissagem), F80 (contato), F100 (assentar). [OFÍCIO, projeto de aluno] — [UAL blog](https://25013834.myblog.arts.ac.uk/?p=33)
- Tutorial da Univ. Washington: o tempo de recuperação depende de quão longe/alto o personagem pulou (mais energia para absorver = mais tempo); a transição aterrissagem→recuperação é a parte mais importante. [OFÍCIO] — resumo da busca sobre [UW CSE 459 symJump](https://courses.cs.washington.edu/courses/cse459/03wi/Projects/Adam/symJump/symJump.html) (a página em si pediu login quando tentei abrir)
- Em jogos, designers pedem o mínimo de quadros de antecipação; em aterrissagens recomenda-se "bater" no chão em um par de quadros para dar peso e impacto. [OFÍCIO] — resumo de busca sobre [Game Developer: 12 princípios em games](https://www.gamedeveloper.com/production/the-12-principles-of-animation-in-video-games)
- Dados de jogo de luta (Rivals of Aether): aterrissagem leve = 12 q; estados de queda/recuperação travada = 10 q; a janela de interrupção abre na metade da animação (jogo roda a 60 fps). [OFÍCIO/game] — [Rivals 2 workshop](https://rivals2.com/workshop/?p=389)
- Aterrissagens, apoios e impulsos precisam de absorção visível (joelhos, quadril, ombros, sola), senão a pose "flutua". [OFÍCIO] — [Cursa: Weight, Force and Contact](https://cursa.app/en/page/weight-force-and-contact-making-3d-movement-feel-grounded)
- A palestra do GDC 2016 "Math for Game Programmers: Building a Better Jump" (Kyle Pittman) parametriza o pulo por altura do pulo e distância horizontal até o topo, e daí deriva velocidade inicial, gravidade com botão apertado, sem botão e na queda (gravidade maior na descida). [OFÍCIO/game, resumo secundário] — [devlog Character Controller Tech Talk](https://serfofcinder.itch.io/archetype-portal-to-hell/devlog/714077/character-controller-tech-talk); [GDC Vault](https://gdcvault.com/play/1023148/contactUs)
- "Coyote time", tempo no ar, pulo de altura variável e controle no ar são listados como fatores do "feel" do pulo, sem números. [OFÍCIO/game] — [Game Developer: ghost jump](https://gamedeveloper.com/design/game-feel-tips-i-the-ghost-jump)
- Gag clássico de desenho: personagem fica parado no ar até perceber o vazio; recomenda-se um esticão (stretch) que começa pelos pés antes de cair. [OFÍCIO] — [LinkedIn Learning: Cartoon physics](https://origin-www.lynda.com/3D-Animation-tutorials/Cartoon-physics/2811343/2925403-4.html)

### Inferences
- **[DERIVADO] Tabela de física (g = 9,81 m/s², 30 fps).** Subida = descida = sqrt(2h/g).
  | altura h | subida (s) | voo total (s) | voo total @30 | queda simples de h @30 |
  |---|---|---|---|---|
  | 0,10 m | 0,143 | 0,286 | 9 q | 4 q |
  | 0,30 m (pulo parado comum) | 0,247 | 0,495 | 15 q | 7 q |
  | 0,45 m (cadeira) | 0,303 | 0,606 | 18 q | 9 q |
  | 0,50 m (pulo bom) | 0,319 | 0,639 | 19 q | 10 q |
  | 0,75 m (mesa) | 0,391 | 0,782 | 23 q | 12 q |
  | 1,0 m | 0,452 | 0,903 | 27 q | 14 q |
  | 2,0 m | 0,639 | 1,277 | 38 q | 19 q |
  | 3,0 m | 0,782 | 1,564 | 47 q | 23 q |
  Fórmula para código: altura no quadro f (decolagem em f=0, topo em fa): y(f) = h·(1 − ((f − fa)/fa)²). Na queda livre a distância cresce com o quadrado (1,4,9,16…): os espaçamentos aumentam quadro a quadro; perto do topo os desenhos ficam "juntinhos" (slow-in/out natural da parábola).
- **[DERIVADO] Escala do boneco:** se o boneco mede H px e representa ~1,7 m, 1 m = H/1,7 px; g em px/quadro² = 9,81·(H/1,7)/900. Para manter realismo, não "acelerar" o voo; para estilo cartoon, pode-se usar gravidade maior na descida (como no GDC acima), ex.: descida em ~70–80% do tempo da subida.
- **[DERIVADO a partir do exemplo do aluno, convertido a 30 fps]** Proporções para um pulo pesado: antecipação ≈ 30%, impulso ≈ 15%, ar ≈ 27%, aterrissagem+assentar ≈ 28% do total. Esqueleto sugerido para pulo parado de 30 cm @30 fps (≈ 45 q): 0–8 descer (agacha, joelho ~90°, braços vão para trás, tronco inclina ~30° à frente); 8–12 segura a antecipação (2–4 q); 12–16 impulso (braços sobem, corpo estica: stretch ~+10% na vertical); 16–31 ar (15 q da tabela; pernas encolhem no topo); 31 contato (pernas quase retas); 32–34 impacto (squash ~−10%, joelho dobra rápido, 2 q); 34–45 recupera e assenta com pequeno overshoot. Números de squash/stretch não têm fonte direta (ver Gaps).
- **Agachar/levantar** (sem fonte numérica): manter o quadril descendo sobre os pés (centro de massa sobre a base); levantar mais devagar que descer quando cansado/pesado — coerente com a regra "lento no levantar, rápido no soltar" da seção 3.

### Gaps
- Não achei os números de Williams/Preston Blair para pulos (quantos quadros de antecipação/hold); o livro não pôde ser lido.
- Valores de coyote time (normalmente citados como ~0,1 s / ~6 q a 60 fps em blogs de jogos) e "jump buffer" não foram confirmados por fonte nesta pesquisa.
- Não encontrei medidas publicadas de duração da fase de agachamento do salto (countermovement) nem de quantos ms leva a absorção da aterrissagem; as fontes de biomecânica achadas só definem as métricas.
- Porcentagens de squash/stretch (ex.: 10–20%) são folclore de ofício; nenhuma fonte consultada dá números.

## 2. Corrida em quadros (8/12/16), trote × sprint, arrancar do repouso, derrapar e parar; diferenças andar × correr

### Takeaway
Ciclos de corrida padrão em animação usam 8 q por ciclo (4 por passo) a 24 fps; trote fica em 10–12 q por passo e sprint em 4–6. A cadência real (160–190 passos/min) cai em 9–11 q por passo a 30 fps; a caminhada (~117 passos/min, ~12 q por passo a 24 fps segundo o método de Williams) fica em ~15 q por passo a 30 fps.

### Cited Findings
- Corrida de 8 q (Adobe): Contato (q1 e q5: calcanhar da frente toca, braço oposto atrás, perna de trás dobrada) → Descida (q2, q6: corpo e cabeça descem, pernas e braços vão para o centro) → "Break"/passagem (q3, q7: corpo sobe e vai à frente, perna de apoio estica, outro joelho dobra à frente) → Subida (q4, q8: os dois pés fora do chão, pernas estendidas, cabeça mais alta). Corpo inclinado à frente (andar é quase reto). Braços em oposição às pernas, dobrados no cotovelo (estendidos parece marcha); próximos do corpo na descida, mais estendidos no empurrão. [OFÍCIO] — [Adobe: animation run cycle](https://www.adobe.com/uk/creativecloud/animation/discover/animation-run-cycle.html)
- Miyazaki: passo a cada 4 q (de um em um) ≈ 6 passos/s com 1 desenho com os dois pés no ar; passo de 6 q (3 desenhos em dois) ≈ 4 passos/s sem quadro no ar; passo de 8 q em dois ≈ 3 passos/s, pode ter quadro no ar, mas serve para corrida leve de adulto ou corrida longa e constante. Colocar quadro no ar no passo de 6 q tira poses essenciais e perde força; serve para corrida de criança. Mais quadros por passo = mais lento e pesado. [OFÍCIO] — [Animation Obsessive: Hayao Miyazaki on running](https://animationobsessive.substack.com/p/hayao-miyazaki-on-running)
- Guia (resumo de busca): ~8 q por passo (16 por ciclo) a 24 fps para corrida padrão, ~6 por passo para sprint, 10–12 por passo para trote; outra fonte da mesma busca fala em sprint de 12 q por ciclo e trote de 20–24 por ciclo (conflito de "passo" × "ciclo"). [OFÍCIO] — resumo da busca com [anim.works](https://anim.works/?p=32499) e [Lynda: run cycle on eights](https://origin-www.lynda.com/Animation-tutorials/Animating-run-cycle-eights/434465/485703-4.html)
- Trote "em dez": pé da frente toca a cada 10 q. [OFÍCIO] — [Lynda: jog cycle on tens](https://origin-www.lynda.com/Animation-tutorials/Animating-jog-cycle-tens/434465/485702-4.html)
- Caminhada pelo método de Williams: contatos nos quadros 1, 13 e 25 (24 fps) → 12 q por passo, ciclo de 24 q. [OFÍCIO, secundário] — [Monmouth University: Movement: Walk Cycle](https://animation.monmouth.edu/instruct/?p=351)
- Caminhada em 4 poses, 8 desenhos em dois, já forma um ciclo básico. [OFÍCIO] — resumo de busca sobre [Skillshare: Walk Cycle](https://www.skillshare.com/en/classes/walk-cycle-animate-a-loop-step-by-step/41422601?via=similar-classes)
- Cadência real de corrida: trote fácil ~150–165 passos/min; moderado ~160–180; rápido/prova ~170–190; sprint é maior que trote. O "180" vem de Jack Daniels observando fundistas de elite em 1984 — não é regra universal. [MEDIDO/consenso de treinadores] — [Nike: what is cadence running](https://www.nike.com/a/what-is-cadence-running); [ASICS: guide to running cadence](https://www.asics.com/de/en-de/asics-advice/guide-to-running-cadence/)
- Fundistas: cadência de ~2,75 a 3,25 Hz (165–195 passos/min); velocidade = comprimento do passo × cadência (ex.: 1,50 m × 3,00 Hz = 4,5 m/s). [MEDIDO] — [Hanley, The Biomechanics of Distance Running (Leeds Beckett)](https://eprints.leedsbeckett.ac.uk/id/eprint/7491/6/TheBiomechanicsOfDistanceRunningAM-HANLEY.pdf)
- Caminhada: ~117 passos/min (faixa 60–132) em velocidade livre (Murray et al., 1964); passada (mesmo pé a mesmo pé) ~1,0–1,7 m conforme velocidade; o centro de massa sobe e desce ~5 cm (outra medida: média 2,1 cm ±1,1), mais baixo no apoio duplo (contato) e mais alto no meio do apoio/balanço (passagem). [MEDIDO] — [OUHSC: Stride analysis](https://ouhsc.edu/bserdac/dthompso/web/gait/KNMATICS/stride.htm); [Physio-pedia: Gait Definitions](https://Www.physio-Pedia.com/Gait_Definitions); [PMC2816028](https://pmc.ncbi.nlm.nih.gov/articles/PMC2816028)

### Inferences
- **[DERIVADO] Quadros por passo a 30 fps a partir da cadência real:** caminhada 117/min → 15,4 q (usar 15; ciclo 30 q). Williams 12 q @24 = 15 q @30 = 120 passos/min, bate com o medido. Trote 160/min → 11 q; corrida 180/min → 10 q (ciclo 20 q); corrida rápida 190/min → 9–10 q.
- **[DERIVADO] Conversões dos números de ofício para 30 fps:** run de 8 q/ciclo @24 (4 q/passo) → 5 q/passo; Miyazaki 4/6/8 q por passo → 5/7–8/10 q; trote em 10 → 12–13 q/passo. Ou seja, a "corrida padrão de cartoon" (4 q/passo @24 = 6 passos/s) é mais rápida que a cadência humana real (~3 passos/s) — é estilização; para realismo usar 9–11 q/passo @30.
- **[DERIVADO] Diferenças andar × correr para código:** andar = sempre um pé no chão, corpo mais baixo no contato e mais alto na passagem (amplitude ~2–5 cm, ou seja ~1,5–3% da altura do boneco), tronco quase reto, braços quase retos balançando; correr = há fase no ar, corpo mais baixo na "descida" logo após o contato e mais alto na "subida" (no ar), tronco inclinado à frente, cotovelos dobrados (~90°).
- **Arrancar e derrapar** (sem números nas fontes): arrancada = inclinar o tronco bem à frente e os primeiros 2–3 passos mais curtos e mais rápidos, e a inclinação diminui à medida que a velocidade sobe; derrapagem = inclinar o tronco para trás, pé da frente esticado à frente como freio, pés deslizando alguns quadros com poeira, e overshoot do tronco à frente ao parar. Isto é dedução dos princípios de peso/centro de massa, não número medido.

### Gaps
- Cadência e tempo de contato do sprint (velocistas) não foram encontrados nesta pesquisa (a busca não trouxe dados de sprint; a página Running Biomechanics da Physio-pedia deu 403).
- As porcentagens apoio/voo da corrida e o ângulo de inclinação do tronco não foram confirmados por fonte.
- Os gráficos de passo de Williams (passo de 4, 6, 8, 12, 16 q e os "tipos" de caminhada) não puderam ser verificados no texto original.

## 3. Escalar (escada, subir em cadeira/mesa), empurrar/puxar objeto pesado, carregar peso, arremessar, chutar

### Takeaway
As fontes concordam que o peso vem de pose + tempo: objetos pesados pedem mais antecipação, base mais larga, mais tempo nas poses de transição, centro de massa inclinado contra o objeto, partes do corpo com tempos desencontrados; "lento para levantar, rápido para soltar/jogar". Não achei números de quadros publicados para essas ações.

### Cited Findings
- Objetos mais pesados exigem mais antecipação, bases mais largas e mais tempo nas poses de transição; cabeça, braços e tronco se movem com tempos escalonados mostrando o esforço; arrasto, follow-through e recuperação são tão importantes quanto o levantamento. [OFÍCIO] — [Animation Mentor blog](https://www.animationmentor.com/?p=89314); [Animation Mentor blog](https://www.animationmentor.com/?p=91370)
- Empurrar caixa: se o personagem fica reto, com o centro de gravidade em cima do corpo, a caixa não parece pesada; a pose precisa aplicar força em direção à caixa (corpo inclinado). [OFÍCIO] — [AnimSchool blog: animating force](https://blog.animschool.edu/tag/animating-force/)
- Ritmo do levantamento: lento ao levantar, peso trazido para baixo do quadril, rápido ao soltar ou arremessar. [OFÍCIO, aluno] — [Ulster blog: Weight Lift](https://blogs.ulster.ac.uk/christineweng/?p=927)
- Objeto leve: espaçamento largo e tempo curto; o espaçamento e o tempo criam a ilusão de peso. Exercício: mesma sequência de poses, mudando só tempo, espaçamento, compressão no contato e "assentar" para diferenciar caixa pesada × leve. [OFÍCIO] — [Cave Academy](https://caveacademy.com/?p=10305); [Cursa](https://cursa.app/en/page/weight-force-and-contact-making-3d-movement-feel-grounded)
- Exercício de empurrar (UW): poses-chave, tempo e espaçamento, ação sobreposta e follow-through; observar como ombros, mãos e quadril respondem à força. [OFÍCIO] — [UW CSE 459 Assignment #6: Push](https://courses.cs.washington.edu/courses/cse459/13au/assignments/assignment_6/index.html)

### Inferences
- **Para código (regras de ofício transformadas em parâmetros, sem medida):** fator de peso w (0 = leve, 1 = muito pesado) multiplica a duração da antecipação e das transições (ex.: 1× → 2–3×), a largura da base (pés) e a inclinação do tronco contra a carga. Carregar peso = centro de massa do conjunto (boneco + objeto) sobre os pés: objeto à frente → tronco/quadril para trás; objeto num lado → tronco inclina para o lado oposto; passos mais curtos e lentos (ex.: caminhada de 15 q/passo @30 vira 18–20 q).
- **Subir em cadeira/mesa (lógica da regra 17 do dono):** mão de apoio no assento/tampo → pé de cima no móvel → transferir o peso (tronco à frente sobre o pé de cima) → empurrar e estender a perna → trazer a outra perna. A elevação do quadril de ~0,45 m (cadeira) ou ~0,75 m (mesa) precisa vir de uma extensão de perna visível; sem fonte para a duração (sugestão: 0,8–1,5 s, 24–45 q @30, mais para mesa).
- **Escada de mão:** alternância mão-pé contralateral (mão direita + pé esquerdo) é como a escalada costuma ser animada; sem fonte nesta pesquisa.
- **Arremesso/chute:** padrão antecipação longa (braço/perna para trás, tronco gira para trás) → ação muito rápida (1–3 q) → follow-through que passa do alvo e assenta; isso segue "lento no preparo, rápido na soltura" acima, mas os números são sugestão minha.

### Gaps
- Nenhuma fonte consultada deu durações em quadros para escalar, empurrar, carregar, arremessar ou chutar.
- Não achei medidas biomecânicas (ex.: inclinação do tronco ao carregar X kg) nesta pesquisa.

## 4. Tropeçar e cair, levantar do chão, escorregar na casca de banana, sequência de queda cartoon

### Takeaway
As fontes de ofício falam em clareza de pose e "pausa no caos, volta rápida à estabilidade"; não há números publicados achados. A queda em si pode usar a tabela de física da seção 1 (cair de pé ~0,9 m de altura do quadril ≈ 13 q @30).

### Cited Findings
- Escorregão e recuperação: priorizar a clareza das poses; timing cômico com uma pausa no caos e depois um "snap" rápido de volta à estabilidade. [OFÍCIO] — [Animation Mentor (slip tutorial)](https://www.animationmentor.com/?p=86786)
- Queda: começar pelo porquê de o personagem cair (causa) e não por um tombo genérico; depois refinar o tempo nas curvas. [OFÍCIO] — [Animation Mentor (fall tutorial)](https://www.animationmentor.com/?p=88639)
- Física cartoon: o personagem fica no ar até perceber; esticão começando pelos pés antes de cair. [OFÍCIO] — [LinkedIn Learning: Cartoon physics](https://origin-www.lynda.com/3D-Animation-tutorials/Cartoon-physics/2811343/2925403-4.html)
- Levantar do chão (deitado de bruços/de costas) é estudado em animação baseada em física (artigo Eurographics), útil mais para rig do que para cartoon. [MEDIDO/pesquisa] — [Eurographics CGF 2022](https://diglib.eg.org/bitstream/handle/10.1111/cgf14636/v41i8pp207-218.pdf)

### Inferences
- **[DERIVADO] Tempo de tombar:** um corpo que cai do quadril (~0,9–1,0 m) até o chão leva ~0,43–0,45 s ≈ 13–14 q @30 em queda livre; tombar "como tábua" a partir de pé é mais lento no início (rotação) e rápido no fim. 
- **Sequência de banana sugerida (estrutura de ofício, números meus):** pé pisa (contato) → pé dispara à frente (2–3 q, smear/borrão) → corpo no ar horizontal, pausa/hold no ar 4–8 q (a "pausa no caos" do AM) → queda rápida (física: ~0,4–0,5 m do corpo horizontal até o chão ≈ 9–10 q, ou cortar para 3–5 q no estilo cartoon) → impacto com squash e poeira 2 q → hold 6–15 q → reação.
- **Levantar do chão (lógica):** de costas → rola de lado → apoia mão e joelho → um pé à frente → empurra no joelho → fica de pé; cada transferência de peso precisa de apoio visível (mão/pé). Sem fonte para tempos.

### Gaps
- Não encontrei números de Williams/Blair/Goldberg para "takes", tropeços ou quedas; a página sobre Tom & Jerry achada tinha números sem fonte e foi descartada.

## 5. Dança (loops), nadar, dormir/acordar/espreguiçar, comer/beber, abraçar, briga cômica (nuvem de poeira), andar na ponta dos pés

### Takeaway
Não encontrei fontes com números de quadros para essas ações nesta rodada (limite de buscas). O que dá para codar com segurança é derivado: dança presa ao BPM da música (quadros por batida = 1800/BPM a 30 fps) e respiração/sono por ciclos lentos.

### Cited Findings
- Nenhuma fonte específica foi consultada com sucesso para estas ações. O único princípio geral confirmado: antecipação prepara o público para a ação e a torna crível (ex.: bailarino dobra os joelhos antes de pular). [OFÍCIO] — [Wikipedia: Twelve basic principles of animation](https://en.wikipedia.com/wiki/Timing_(animation))

### Inferences
- **[DERIVADO] Dança:** quadros por batida @30 fps = 1800 / BPM (120 BPM → 15 q; 100 BPM → 18 q; 128 BPM → ~14 q). Loop de dança = 4 ou 8 batidas; o "down" (joelho dobrado, corpo mais baixo) cai na batida e o "up" no contratempo.
- **Andar na ponta dos pés (sneak):** pela lógica do centro de massa e da regra de Williams de que caminhadas variam por tempo de passo, um sneak é mais lento que a caminhada normal (15 q/passo @30) — sugestão 20–30 q por passo, com holds no meio do passo; números sem fonte.
- **Dormir:** respiração lenta (adulto em repouso ~12–20 respirações/min é número clínico comum, não verificado aqui) → ciclo de 90–150 q @30, peito sobe e desce 1–2% da altura do tronco.
- **Briga de nuvem de poeira:** nuvem em loop curto (6–12 q) com braços/pernas/estrelas aparecendo 2–4 q cada em posições aleatórias determinísticas (semente fixa); sem fonte.

### Gaps
- Faltam fontes com timing para dança, nado, espreguiçar, comer/beber, abraço, briga cômica e sneak (inclusive o "sneak" de Williams, que eu sei existir no livro mas não pude verificar).
- Frequência respiratória e tempos de mastigação não foram verificados nesta pesquisa.

## 6. Números de referência das fontes clássicas e de jogos (Williams, Blair, Goldberg, 11 Second Club, Animation Mentor, GDC, biomecânica)

### Takeaway
Os números mais sólidos encontrados: caminhada de 12 q por passo @24 (contatos em 1, 13, 25 — método de Williams via Monmouth), corrida de 8 q por ciclo @24 (Adobe), passos de 4/6/8 q de Miyazaki, cadência real de 117 (andar) e 160–190 (correr) passos/min, oscilação vertical do andar 2–5 cm. Williams, Blair e Goldberg não puderam ser consultados diretamente.

### Cited Findings
- Caminhada de Williams: contatos em 1, 13, 25 a 24 fps. — [Monmouth](https://animation.monmouth.edu/instruct/?p=351)
- Corrida de 8 q com contato/descida/passagem/subida. — [Adobe](https://www.adobe.com/uk/creativecloud/animation/discover/animation-run-cycle.html)
- Passos de 4/6/8 q (Miyazaki). — [Animation Obsessive](https://animationobsessive.substack.com/p/hayao-miyazaki-on-running)
- Cadências e passada. — [Nike](https://www.nike.com/a/what-is-cadence-running); [Hanley/Leeds Beckett](https://eprints.leedsbeckett.ac.uk/id/eprint/7491/6/TheBiomechanicsOfDistanceRunningAM-HANLEY.pdf); [OUHSC](https://ouhsc.edu/bserdac/dthompso/web/gait/KNMATICS/stride.htm)
- Oscilação do centro de massa no andar ~5 cm (outra medida 2,1 cm) e reduzir artificialmente essa oscilação dobra ou mais o gasto de energia. — [Physio-pedia Gait Definitions](https://Www.physio-Pedia.com/Gait_Definitions); [PMC2816028](https://pmc.ncbi.nlm.nih.gov/articles/PMC2816028)
- GDC "Building a Better Jump": parâmetros altura + distância até o topo; gravidades diferentes para subir/cair. — [devlog](https://serfofcinder.itch.io/archetype-portal-to-hell/devlog/714077/character-controller-tech-talk)

### Inferences
- Para uma biblioteca determinística, o mais seguro é: tempos de locomoção derivados da cadência real (seção 2), tempos de ar derivados da física (seção 1), e multiplicadores de "peso"/"cartoon" aplicados por cima (antecipação e recuperação mais longas para pesado; holds no ar e quedas encurtadas para cartoon).

### Gaps
- Preston Blair (Cartoon Animation), Eric Goldberg (Character Animation Crash Course) e os fóruns do 11 Second Club não foram acessados nesta pesquisa.
- Valores de squash/stretch, overshoot e duração de holds continuam sem fonte numérica: tratar como parâmetros de ajuste visual.
