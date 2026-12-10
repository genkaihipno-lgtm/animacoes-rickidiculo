# Armas e objetos de luta de ficção científica: como segurar e como animar (boneco de papel 2D, 30 fps)

Escopo: só ergonomia e animação. Nada de franquias específicas e nada de como fabricar algo. As conversões para 30 fps são contas minhas a partir das fontes e estão marcadas como inferência.

## 1. Catálogo de objetos de luta sci-fi/anime: tamanho em relação ao corpo, centro de massa e como isso muda o movimento

### Takeaway
Nenhuma fonte confiável dá medidas para armas inventadas. O que dá para usar são duas regras com fonte: arma pesada ou de arco largo é lenta e forte, arma de arco curto é rápida e fraca; e arma pesada pede antecipação e recuperação mais lentas, mais quadros segurados e "pouco e rápido" no smear. A tabela abaixo aplica essas regras e é **inferência de design**, não dado medido.

### Cited Findings
- Arma de arco largo é lenta e forte; arma de arco curto é rápida, com força fraca a moderada. Golpes retos ou horizontais puros exigem mais precisão para acertar — [Slynyrd Pixelblog 9](https://www.slynyrd.com/blog/2018/9/8/pixelblog-9-melee-attacks)
- Arma pesada (maça, machado de duas mãos) leva antecipação e recuperação mais lentas, e o peso aparece com quadros a mais ou quadros segurados — [Slynyrd Pixelblog 9](https://www.slynyrd.com/blog/2018/9/8/pixelblog-9-melee-attacks)
- Golpe pesado: preparação inteira, com a arma alta ou bem puxada para trás. Golpe leve: só uma pequena "mola" de 0,1 a 0,2 s — [mocaponline, guia de animação de espada](https://mocaponline.com/blogs/mocap-news/sword-melee-animation-guide)
- Golpe horizontal passa do centro antes de frear. Golpe para baixo chega até o chão antes de a arma ser alavancada de volta. A força vem da rotação do tronco, não só dos braços — [mocaponline](https://mocaponline.com/blogs/mocap-news/sword-melee-animation-guide)
- Dica: animar o martelo em si e deixar as mãos seguirem (IK) ajuda a manter um caminho suave e com peso — resumo de busca sobre armas pesadas, fóruns da comunidade (fonte fraca) [Roblox devforum](https://devforum.roblox.com/t/feedback-for-my-new-test-animation/955150)
- No martelo pesado, o corpo inteiro entra no golpe, não só os braços — comentário de fórum (fonte fraca) [Roblox devforum](https://devforum.roblox.com/t/feedback-on-think-simple-combo-animation/286192)
- O bō (bastão longo) costuma ser segurado em terços, com as palmas viradas para lados opostos: o bastão vira uma alavanca equilibrada — [Wikipedia: Bō](https://en.wikipedia.org/wiki/B%C5%8D); [brainbound bo staff guide](https://brainbound.blog/bo-staff-guide)
- Escudos tradicionais usam duas montagens: empunhadura central (a mão segura atrás do umbo) ou alças no antebraço (enarmes), às vezes com uma correia de ombro (guige) — [Wikipedia: Strapped shield](https://en.wikipedia.org/wiki/Strapped_shield)
- Escudos de treino modernos têm uma empunhadura central ou duas peças (alça + correia no antebraço) — [armor-os, escudos de mão x afastados](https://armor-os.com/articles/handheld-vs-standoff-shields); [Century forearm shield](https://centurykickboxing.com/products/brave-forearm-shield)
- Disco arremessado: o giro transforma o disco num giroscópio, que resiste a mudar de direção, então o jeito como ele sai da mão define o voo — [WHYY, ciência do frisbee](https://whyy.org/articles/the-art-and-science-of-a-good-frisbee-throw/)

### Inferences
Tamanhos sugeridos para um boneco de cerca de 7,5 cabeças. São inferências de design, ajuste ao estilo. CM = centro de massa.

| Objeto | Tamanho sugerido | Onde fica o CM | O que isso muda no movimento |
|---|---|---|---|
| Espada de energia (lâmina de luz sem peso) | cabo de 1 a 1,5 punho; lâmina do quadril ao chão (~3 cabeças) | no cabo (a lâmina não pesa) | quase sem inércia: viradas rápidas, pouco overshoot. O "peso" vem do zumbido/brilho e do corpo, não da lâmina. É a exceção à regra do peso, e escolher isso é decisão de estilo |
| Katana / lâmina metálica | lâmina ~2,5 cabeças, cabo ~0,7 cabeça (mãos juntas, um punho de folga) | uns 10–15 cm à frente da guarda | ponta com um pouco de atraso (drag), overshoot pequeno no fim do corte |
| Lâminas duplas (curtas) | antebraço + meia cabeça cada | perto da mão | arcos curtos e alternados, ritmo rápido de 2 em 2 golpes |
| Bastão / bō | ~altura do personagem (bō real ≈ 1,8 m) | no meio | pega em terços; gira em volta do meio; as pontas fazem arcos grandes |
| Lança / arma de haste | 1,2 a 1,5× a altura | perto do meio, um pouco para trás se a ponta for leve | estocada em linha reta, mão de trás empurra; virar é lento por causa do comprimento |
| Martelo / marreta sci-fi | cabo de 3 a 4 cabeças, cabeça do martelo ~1 cabeça | quase todo na cabeça do martelo | preparação longa, golpe rápido, impacto que segue até o chão, recuperação lenta, corpo inteiro rodando |
| Arma de corrente (corrente com peso na ponta) | corrente de 2 a 4 cabeças | no peso da ponta | movimento de pêndulo/órbita; a corrente atrasa e faz curva (follow-through puro) |
| Manopla / punho energizado | punho ~1,5× o normal, cobre até meio antebraço | na mão | o soco fica mais pesado: preparação maior, ombro avança mais, recuo do braço no impacto |
| Escudo físico | redondo ~2 cabeças de diâmetro, ou do ombro ao joelho | no centro do escudo, à frente do antebraço | bloqueio com o corpo atrás. A pancada com o escudo é um empurrão do corpo inteiro, não do braço |
| Escudo de energia | sai de um aparelho no pulso | no pulso (o escudo não pesa) | aparece e some com escala rápida (2 a 4 quadros); o corpo ainda firma os pés no impacto |
| Gancho / cabo de reboque | aparelho no pulso ou numa pistola | no aparelho | disparo, cabo esticado, depois o corpo é puxado (antecipação no corpo, não no braço) |
| Pistola de raios | 1,5 a 2 palmos | na empunhadura/mão | recuo curto que sobe pelo pulso |
| Fuzil / rifle | do ombro até passar da mão da frente (~3 cabeças) | entre as duas mãos | recuo vai para o ombro; o tronco absorve |
| Canhão de braço | antebraço inteiro + meia cabeça | no antebraço | o ombro e o tronco recuam; firmar os pés antes do disparo |
| Discos / chakram | 0,7 a 1 cabeça de diâmetro | no centro | arremesso com giro; voo reto e estável |
| Drones | do tamanho de uma mão a uma cabeça | — (flutuam) | pequeno balanço de "hover" (ondinha), inclinam para o lado para onde vão |
| Peças de exotraje / botas a jato | traje ~1,1 a 1,2× o volume do corpo | mais baixo e pesado (pés/quadril) | passos com mais peso. Bota a jato: agachar antes de subir, pernas pendem no voo |

- A lupa e a regra 17 do projeto (objetos no tamanho certo) também valem aqui: arma pequena (disco, drone de mão) pede close ou movimento de câmera para ler.

### Gaps
- Não achei fonte confiável sobre centro de massa ou tamanho de armas inventadas (espada de energia, canhão de braço, exotraje). A tabela é inferência a partir dos princípios de peso acima.
- Não achei fonte específica sobre armas de corrente ou gancho; o comportamento de pêndulo descrito é inferência física.

## 2. Pegadas corretas e posição das mãos (espada, bastão, pistola, rifle, escudo, arremesso; dedos, pulso, canhoto/espelhado)

### Takeaway
Em quase toda arma de duas mãos, a mão da frente guia e serve de apoio (fulcro), e a mão de trás dá força. Os dedos mínimo e anelar apertam; indicador e polegar ficam soltos. O pulso fica alinhado com o antebraço, e a pegada só aperta no impacto. Arma de fogo: o polegar e o indicador apontam para o alvo, os cotovelos dizem que postura é (isósceles ou Weaver). Rifle: coronha no "bolso" do ombro, bochecha encostada na coronha, cotovelo de apoio para baixo.

### Cited Findings
**Espada de duas mãos (espada longa europeia)**
- A mão da frente fica logo abaixo da guarda, com o polegar encostando de leve na base da lâmina ou na guarda. A mão de trás vai no pomo (mais alavanca, para "enroscar" a lâmina) ou logo acima dele (cortes maiores mais rápidos e retos) — [swordfight.uk](https://swordfight.uk/gripping-the-sword/)
- Apertar firme com os três últimos dedos de cada mão, indicador e polegar relaxados. Pegada maleável até o impacto, firme no impacto — [swordfight.uk](https://swordfight.uk/gripping-the-sword/)
- Pulsos alinhados com o antebraço, sem dobras fortes (dobras enfraquecem e facilitam desarme). Nos cortes, os pulsos giram para dentro para empurrar por trás e controlar o fio — [swordfight.uk](https://swordfight.uk/gripping-the-sword/)
- Nos cortes grandes, a mão da frente é o fulcro e a mão de trás puxa o pomo para somar força — [swordfight.uk](https://swordfight.uk/gripping-the-sword/)
- Pegadas alternativas: "do polegar" (polegar na parte chata da lâmina, para cortes invertidos), "bola e soquete" (a mão de trás segura o pomo solto), mãos cruzadas — [swordfight.uk](https://swordfight.uk/gripping-the-sword/)
- Os mestres antigos discordavam sobre a mão de trás ir perto do pomo ou em cima dele — [myArmoury](https://myarmoury.com/feature_arms_gls.html)
- Não estender o pulso no lugar de estender a espada; há três posições da mão em relação ao antebraço — [Guy Windsor](https://guywindsor.net/2022/02/youre-holding-the-sword-wrong-heres-why/)
- Tipos de pegada: de martelo, de aperto de mão e com o polegar — [Chirlesan, guia em PDF via Google Docs](https://docs.google.com/document/d/1hKTJhYnfgCwQ3o3FCpClOb9M9pROabNHYuNVAQFVI3A/export?format=pdf)

**Kendo / katana**
- A mão esquerda fica atrás, com a borda de baixo da mão envolvendo o pomo (tsukagashira). As duas saliências do pé da palma ficam em cima do cabo, não com o pomo entre elas — [kendoclub, partes do shinai](https://main--kendoclub.netlify.app/resources/parts-of-a-shinai-and-how-to-hold-it); [shugo-nanseikan](https://shugo-nanseikan.blogspot.com/2009/02/tenouchi-grip.html)
- Mínimo e anelar da esquerda firmes; médio e indicador mais leves. A mão não fica fechada com força — [kendojidai](https://kendojidai.com/2022/09/05/tenouchi-and-sae-higashi-yoshimi); [kendoclub](https://main--kendoclub.netlify.app/resources/parts-of-a-shinai-and-how-to-hold-it)
- A mão direita fica leve, "como segurando um ovo cru". Aperta só no instante do acerto e relaxa logo depois (zanshin) — [kendo-guide tenouchi](https://www.kendo-guide.com/terminology_tenouchi.html)
- Como o mínimo esquerdo nunca solta, a flexibilidade do corte vem do pulso — [shugo-nanseikan](https://shugo-nanseikan.blogspot.com/2009/02/tenouchi-grip.html)

**Bastão (bō)**
- Pega em terços, com as palmas para lados opostos, para girar e firmar no bloqueio — [Wikipedia: Bō](https://en.wikipedia.org/wiki/B%C5%8D)
- Uma mão serve de fulcro e a outra gera força. A mão de trás puxa e dá força, a da frente guia — [brainbound](https://brainbound.blog/bo-staff-guide); [karatemart, técnicas básicas](https://www.karatemart.com/blog/bo-staff-techniques-for-beginners)
- As fontes não concordam em qual palma fica para cima. Iniciantes começam pela pegada do meio e depois aprendem a deslizar as mãos — [martialtalk](https://www.martialtalk.com/threads/the-best-way-to-hold-a-staff.124012/) (fórum, fonte fraca)

**Lança**
- A mão da frente dirige e mira sem prender; a mão de trás segura firme e dá força ("mão da frente solta, mão de trás trava") — [fightencyclopedia](https://fightencyclopedia.com/videos/284920/weapon/polearm/sojutsu-spear/spear-thrust)
- No "tiro" de lança, a mão da frente é o pivô e a mão de trás desliza a haste para frente. Na estocada, as duas mãos empurram juntas — [shaolin.org](https://shaolin.org/video-clips-3/weapons/spear-2/spear13.html)
- Golpe longo: a mão de base empurra a lança através da mão da frente até as mãos se encontrarem — [Academie Duello](https://www.academieduello.com/blog/attacks-of-the-spear)

**Pistola (só postura e pegada)**
- Isósceles: a mão forte segura e a mão de apoio envolve a mão forte, braços esticados. Weaver: forças opostas (a mão forte empurra, a de apoio puxa) e o cotovelo de apoio aponta para baixo — [Wikipedia: Isosceles](https://en.wikipedia.org/wiki/Isosceles_Stance); [Wikipedia: Weaver](https://en.wikipedia.org/wiki/Weaver_stance)
- Pegada de polegares para frente: os dois polegares apontam para o alvo — [Gun Digest, posturas](https://gundigest.com/more/how-to/firearm-training/shooting-stances)
- Nas outras variações, o polegar de apoio passa por cima do polegar da mão forte e trava as duas mãos — [Gun Digest](https://gundigest.com/more/how-to/firearm-training/shooting-stances)

**Rifle (só postura)**
- A coronha fica bem encostada no "bolso" do ombro — [American Hunter](https://www.americanhunter.org/content/practical-riflecraft/)
- O apoio da bochecha (cheek weld) é onde o rosto toca a coronha, sempre no mesmo lugar — [Everyday Marksman](https://www.everydaymarksman.co/?p=647)
- A mão de apoio segura a parte de baixo da frente da arma com o cotovelo para baixo, sem apertar (a arma descansa entre o polegar e o indicador) — [TPWD, posições de rifle](https://tpwd.texas.gov/education/hunter-education/online-course/shooting-skills/rifle-positions)
- Quem carrega o peso é o esqueleto, não o músculo. A altura do cotovelo da mão do gatilho varia por estilo (alto ou recolhido) — [American Rifleman](https://www.americanrifleman.org/articles/2016/8/26/adapting-shooting-positions-for-real-world-use)

**Escudo**
- Alças (enarmes) no antebraço ou empunhadura central atrás do umbo. A empunhadura central tem corte em "gota", com o lado mais chato virado para o umbo — [Wikipedia: Strapped shield](https://en.wikipedia.org/wiki/Strapped_shield); [Patreon, desenho de empunhaduras históricas](https://www.patreon.com/posts/historical-17826635)

**Arremesso de disco**
- Backhand: o braço estica para a frente e o pulso estala. O pulso dobra para trás sozinho enquanto o braço estica — [Ultiworld](https://ultiworld.com/feature/how-to-throw-a-backhand-in-ultimate-frisbee/); [U. Arizona, PDF](https://www.fcm.arizona.edu/sites/default/files/frisbeethrowing1120.pdf)

### Inferences
- **Desenho da mão no boneco de papel:** faça uma peça "mão fechada em volta do cabo" (os dedos passam por cima do cabo, o polegar por baixo/ao lado). A arma fica em camada entre a palma e os dedos: a palma atrás do cabo, os dedos na frente. Assim a pegada parece real sem articular dedos.
- **Fio da lâmina:** o fio fica do lado dos nós dos dedos da mão da frente (é o que o "pulso girando para dentro" mantém). No desenho, a parte de trás da lâmina aponta para o lado do polegar.
- **Ponto de pegada:** prenda (parent) a arma na mão da frente nas armas de uma mão e nas de duas mãos "guiadas". Nas de duas mãos, a mão de trás é um segundo pino que segue o cabo (IK). Se as duas mãos se afastarem do cabo no meio do golpe, é erro de contato (vale a revisão de contato que o kit já tem).
- **Canhoto / espelhado:** espelhar o boneco inteiro troca as mãos. Na espada isso é certo (a mão forte continua perto da guarda), mas confira três coisas que não devem espelhar sem querer: o texto ou marcas na arma, o lado da ejeção ou do brilho de recarga, e, num personagem já definido, a mão dominante, que tem de ser a mesma em todas as partes da série (regra de continuidade 18). Em vez de espelhar a cena, prefira virar a câmera.
- **Pulso:** use no máximo uns 20–30° de dobra entre a mão e o antebraço nas poses fortes. Dobras maiores leem como "fraco", e é o mesmo erro que as fontes de esgrima apontam.

### Gaps
- Não achei fonte confiável sobre a pegada de uma mão só na espada (o swordfight.uk não trata disso).
- Não achei fonte que compare em detalhe a pegada central e as alças no uso (bloqueio e pancada).
- Não há fonte de "pegada" para objetos inventados (manopla, canhão de braço). Use a lógica do punho fechado e do antebraço.

## 3. Mecânica de uso: cortes, estocadas, giros, recuo, recarga, bloqueio e pancada com escudo, arremesso, soco com energia (com quadros a 30 fps)

### Takeaway
Todo ataque tem as mesmas fases: postura, antecipação, golpe (ativo), follow-through e recuperação. O peso aparece em quanto tempo cada fase dura e em quantos quadros ficam segurados. O golpe em si é curtíssimo, de 1 a 3 quadros; a preparação e a recuperação é que "vendem" a arma.

### Cited Findings
- Fases: postura, antecipação, ataque, follow-through (segurado um pouco para mostrar o peso da espada) e recuperação. Exemplo de arco de espada de 90°, de cima da cabeça até a frente — [Slynyrd Pixelblog 9](https://www.slynyrd.com/blog/2018/9/8/pixelblog-9-melee-attacks)
- Overshoot: 1 pixel de movimento por 1 quadro depois do quadro de recuperação. Quanto mais rápido o objeto, maior o overshoot (ilustrado com um pêndulo) — [Slynyrd Pixelblog 9](https://www.slynyrd.com/blog/2018/9/8/pixelblog-9-melee-attacks)
- Freeze (pausa) de alguns quadros na antecipação ou em impactos fortes, de forma sutil — [Slynyrd Pixelblog 9](https://www.slynyrd.com/blog/2018/9/8/pixelblog-9-melee-attacks)
- Inimigo em Dark Souls 3: antecipação, ataque e recuperação — [Game Developer](https://www.gamedeveloper.com/game-platforms/anatomy-of-an-enemy-attack-in-dark-souls-3)
- Skullgirls: um soco que tem só 6 quadros para acertar, com ênfase em keyframes fortes, antecipação e timing — [GDC Vault, Animation Bootcamp](https://gdcvault.com/play/1020575/Animation-Bootcamp-Fluid-and-Powerful)
- Antecipação demais dá sensação de atraso (em jogos) — [Game Developer, peso parte 2](https://gamedeveloper.com/design/adding-weight-to-your-game-design-part-2-anticipation)
- Na Naughty Dog (GDC 2021), a linha do tempo da animação tem marcas de "quadro de acerto" — [Game Developer](https://gamedeveloper.com/design/how-naughty-dog-defined-melee-attacks-and-behaviors-in-i-the-last-of-us-part-ii-i-)
- Um golpe de espada deve durar de 300 a 400 ms no total. A lâmina "salta" para o fim do arco em 1 quadro, o que dá sensação de força — [Wesnoth, Advanced Animation Tutorial](https://wiki.wesnoth.org/Advanced_Animation_Tutorial)
- GDQuest: a espada vai para trás 1 quadro antes do golpe, o golpe leva "só uns dois quadros", e o freeze no acerto recomendado é de "um a vários quadros" (a demo de 0,3 s é exagerada de propósito) — [GDQuest, juicy attack](https://www.gdquest.com/library/juicy_attack)
- Recuo de pistola a 30 fps: subida em ~4 quadros, pausa de 2 quadros no pico, depois volta. Conferir com vídeo em câmera lenta — [Roblox devforum](https://devforum.roblox.com/t/help-making-firing-animation-more-natural/1089166) (fórum, fonte fraca)
- A 12 fps, recuo de 1 quadro para cima na arma, com o braço e o tronco recuando um pouco — [sticknodes](https://sticknodes.com/activity/p/1717001/) (fórum)
- Animação de tiro dividida em pose de descanso, gatilho, recuo e recuo da peça móvel — [Wikibooks, armas no CS:S](https://en.wikibooks.org/wiki/Animating_Weapons_for_Counter-Strike_Source/Shoot_Animation)
- Golpe leve: "mola" de 0,1 a 0,2 s. Golpe pesado: preparação inteira e recuperação longa (o autor fala em 0,8 a 1,5 s; é sugestão de um autor só) — [mocaponline](https://mocaponline.com/blogs/mocap-news/sword-melee-animation-guide)
- Estocada de lança: a mão de trás empurra a haste através da mão da frente; na estocada as duas empurram juntas; a força vem do centro do corpo — [Academie Duello](https://www.academieduello.com/blog/attacks-of-the-spear); [shaolin.org](https://shaolin.org/video-clips-3/weapons/spear-2/spear13.html); [historyrise](https://historyrise.com/article/a-comparative-analysis-of-traditional-and-modern-spear-fighting-techniques/)
- Bastão: a mão de trás puxa e dá força, a da frente guia (base do giro em volta do meio) — [brainbound](https://brainbound.blog/bo-staff-guide)
- Arremesso de disco: a rotação começa no quadril e no tronco e sobe pela cadeia até o pulso. O braço estica, o pulso estala, e um bom estalo dá mais giro e um voo mais fiel ao ângulo de saída — [Ultiworld](https://ultiworld.com/feature/how-to-throw-a-backhand-in-ultimate-frisbee/)
- Num estudo pequeno, só os atletas de elite soltavam o disco no pico da velocidade do cotovelo (o resultado não é conclusivo) — [Konstanz/ISBS](https://ojs.ub.uni-konstanz.de/cpa/article/view/6903/6198)
- Dica da School of Motion: o martelo vai para trás antes do golpe — [School of Motion](https://www.schoolofmotion.com/tutorials/anticipation-principle-quick-tip)

### Inferences
Tabela de tempos a 30 fps. São conversões e propostas minhas a partir das fontes acima (ex.: 300–400 ms ≈ 9–12 quadros; 0,1–0,2 s ≈ 3–6 quadros). Ajuste no olho.

| Ação | Antecipação | Golpe/ativo | Hold/freeze | Follow-through + recuperação | Total aprox. |
|---|---|---|---|---|---|
| Corte leve (katana, lâmina de energia) | 3–5 q (lâmina vai para trás, tronco gira ao contrário) | 1–2 q (1 quadro de smear) | 1–2 q | 4–6 q (overshoot de 1 q) | 10–15 q |
| Corte pesado / martelo | 10–18 q, com 3–6 q segurados no topo | 2–3 q | 3–4 q no impacto | 12–20 q (a arma bate no chão e é alavancada de volta) | 30–45 q |
| Lâminas duplas (combo) | 2–3 q | 1–2 q cada | 0–1 q | o fim de um golpe é a preparação do próximo | 6–8 q por golpe |
| Estocada (lança, espada) | 4–6 q (corpo recua, pé de trás carrega) | 2 q (pé da frente avança, mão de trás empurra) | 2 q esticado | 6–8 q (puxa de volta) | 14–18 q |
| Giro de bastão | — | 1 volta em 6–10 q (rápido) ou 12–16 q (de exibição) | — | o último giro freia em 2–3 q com overshoot | — |
| Tiro de pistola | 0–2 q (mira firme) | quadro 1: clarão + arma sobe | pico segurado 2 q | volta em 3–4 q (subida de ~4 q segundo o fórum citado) | 6–10 q |
| Tiro de rifle / canhão de braço | 2–4 q (pés firmam, ombro avança) | 1 q de clarão | 1–2 q | ombro e tronco recuam 2–3 q e voltam em 4–6 q | 10–15 q |
| Recarga (gadget sci-fi) | 2–3 q (inclina a arma) | troca da célula 6–10 q | encaixe com "clique" de 1–2 q (pequeno tranco) | volta à mira 4–6 q | 15–25 q |
| Bloqueio com escudo | 2–4 q (escudo sobe, pés firmam) | impacto 1 q | 2–3 q (corpo empurrado para trás 1 passo curto) | 4–6 q | 10–15 q |
| Pancada com escudo | 4–6 q (recolhe atrás do escudo) | 2–3 q (passo + empurrão do corpo inteiro) | 2 q | 6–8 q | 14–19 q |
| Arremesso de disco / chakram | 5–8 q (braço cruza o peito, tronco gira para trás) | 2–3 q (quadril → ombro → cotovelo → pulso estala) | solta no quadro em que o braço estica na frente | 4–6 q de follow-through (braço passa da linha) | 12–17 q |
| Soco de manopla com energia | 4–8 q (punho recua, brilho carrega e cresce) | 2 q de soco + 1 q de "flash" na soltura | 2–3 q | o braço recua um pouco pela descarga (1–2 q) e volta em 4–6 q | 14–20 q |

- **Peso:** a arma pesada leva mais quadros segurados no topo da preparação e um overshoot maior. A arma leve ou de energia quase não tem overshoot. O peso vira tempo de preparação, não velocidade do golpe: o golpe é sempre rápido.
- **Recuo no braço (proposta):** pistola, a ponta sobe uns 10–20°, o pulso dobra, o cotovelo flexiona um pouco. Rifle, o ombro recua cerca de meia cabeça. Canhão, o tronco inteiro recua e o pé de trás desliza ou firma.
- **Corpo antes do braço:** no corte, na estocada e no arremesso, o quadril começa 1–2 quadros antes do ombro e o ombro 1–2 quadros antes da mão (cadeia cinética, como no disco). No boneco de papel, isso é um offset de keyframes entre as peças.
- **Pés:** em golpes pesados e na pancada com escudo, o pé de apoio trava no chão (o kit já tem checagem de pé escorregando).

### Gaps
- Não achei transcrições de palestras da GDC com números de quadros. As contagens daqui vêm de tutoriais e blogs e da minha conversão para 30 fps.
- Os números de recuo de pistola vêm de fórum de jogos; não há fonte autorizada.
- Não achei fonte sobre o timing de giro de bastão nem de recarga; esses valores são propostas.

## 4. Desenho e encenação em 2D: smear, rastro de corte (forma e duração em quadros) e brilho/rastro de armas de energia

### Takeaway
O smear dura quase sempre 1 quadro, raramente 2 ou 3, e segue o caminho natural do arco, da postura ao follow-through. Arma pesada pede smears "poucos e rápidos". Armas de energia se desenham em camadas: núcleo branco ou quase branco, brilho interno saturado e brilho externo largo e mais transparente.

### Cited Findings
- O smear é um quadro borrado entre keyframes que reforça o movimento. Quase sempre basta 1 quadro; ele segue o caminho natural da postura ao follow-through; com arma pesada, "poucos e rápidos"; um degradê de cor suaviza sem quadros a mais — [Slynyrd Pixelblog 9](https://www.slynyrd.com/blog/2018/9/8/pixelblog-9-melee-attacks)
- O smear liga A a B "no menor número de quadros possível, muitas vezes só um". É comum em golpes de espada nos jogos. Tipos: esticar a forma, duplicar partes (cópias múltiplas), linhas de ação e pinceladas secas — [Bloop Animation](https://www.bloopanimation.com/the-art-of-smear-frames/)
- Os smears ficam entre keyframes e mostram de forma estilizada o movimento rápido ao longo do caminho — [Wikipedia: Smear frame](https://en.wikipedia.org/wiki/Smear_frame)
- A lâmina "saltar" ao fim do arco em 1 quadro dá sensação de força — [Wesnoth](https://wiki.wesnoth.org/Advanced_Animation_Tutorial)
- Um rastro curto que some, ou alguns quadros de smear, deixa o golpe rápido mais legível — [mocaponline](https://mocaponline.com/blogs/mocap-news/sword-melee-animation-guide)
- Partículas, squash and stretch e lampejos podem anunciar o ataque sem muitos quadros de antecipação — resultado de busca sobre GDC/80.lv [80.lv](https://80.lv/articles/tips-on-making-fluid-and-powerful-animations)
- Brilho de energia: núcleo branco opaco envolto por chamas transparentes na cor do brilho — [soft8soft](https://soft8soft.com/?p=64184)
- Brilho interno claro e bem saturado; o externo da mesma cor (visual clássico) ou contrastando (degradê). Larguras diferentes deixam a queda natural; várias camadas de brilho empilhadas — [HitFilm, Lightsword](https://www.manula.com/manuals/fxhome/hitfilm/14/en/topic/lightsword-ultra-glow-only)
- O rastro precisa de detalhe suficiente para o núcleo não ficar "em degraus" — [Light the Trail (Blender)](https://superhivemarket.com/products/light-the-trail/docs)
- Laser 2D com degradê dentro do brilho (ex.: vermelho → amarelo) — [GDQuest, laser 2D](https://www.gdquest.com/library/laser_2d)

### Inferences
- **Forma do rastro de corte:** uma meia-lua (crescente) que segue o arco da ponta. É grossa no meio do caminho, onde o golpe é mais rápido, e afina nas duas pontas. A borda de fora (o caminho da ponta) é nítida e a de dentro (perto da mão) se desfaz. Arco curto = crescente fina; corte pesado = crescente larga e grossa.
- **Duração do rastro (30 fps, proposta):** aparece inteiro no quadro do golpe (1 q), fica 1–2 q e some em 2–4 q (encolhe da cauda para a ponta + perde opacidade). Total de 4–7 quadros. Mais que isso vira "fita" e tapa a ação (regra 9: nada por cima das demonstrações).
- **Estocada:** em vez de crescente, use linhas retas paralelas (speed lines) atrás da ponta mais um pequeno "flash" em forma de estrela/losango na ponta, de 1–2 q.
- **Giro de bastão:** um disco ou anel semitransparente no lugar do bastão enquanto gira rápido (é o smear de "cópias múltiplas"). Volta a ser um bastão nítido no quadro em que freia.
- **Arma de energia no papel recortado:** três peças sobrepostas — núcleo branco, contorno colorido saturado e um halo grande com blur e opacidade de 30–50%, em modo aditivo. Um piscar de ±5–10% de escala/opacidade a cada 2–3 quadros dá vida ("zumbido" visual). No golpe, o rastro herda a cor do halo.
- **Disparo de raio:** quadro 1, clarão grande na boca; quadros 2–3, o feixe estica até o alvo; depois o feixe afina e some em 3–5 q. Projétil: núcleo branco + cauda colorida que encolhe.
- **Hit-stop / freeze:** 2–4 q de pausa no impacto (o GDQuest recomenda "um a vários"), com um tremor de câmera curto. É o que dá força sem mostrar machucado.
- **Encenação:** arcos e trajetos legíveis em silhueta: o golpe atravessa a tela de lado, não vem para a câmera. Na tela vertical, deixe os rastros entre 10% e 62% da altura (regra 8). Arma longa que não cabe no quadro pede movimento de câmera (regra 12).

### Gaps
- Não achei fonte com a duração de rastros de corte em quadros. A proposta de 4–7 quadros é inferência.
- Não achei guia de brilho específico para recortes de papel 2D; adaptei guias de After Effects/HitFilm e de motores de jogo.

## 5. Como manter seguro e adequado a todos os públicos (sem sangue, acertos estilizados)

### Takeaway
O combate cênico mostra o caminho: o "acerto" é uma ilusão feita de distância, ângulo de câmera e reação de quem recebe. No desenho, isso vira acertos estilizados (clarão, estrela, faíscas, empurrão, freeze) e reações exageradas mas sem dano, sem mostrar ferimento. As fontes são unânimes: rosto não se acerta.

### Cited Findings
- Golpes "fora de distância" para que não haja chance de acertar o parceiro de verdade — [Wikipedia: Stage combat](https://wikipedia.com/wiki/Fight_scene)
- Distâncias de segurança diferentes conforme a fonte: no mínimo um palmo de mão esticada; 3 a 4 pés de afastamento; o soco sem contato erra o alvo por 6–8 polegadas ou mais — [Liles, Segurança em combate cênico (UIL Texas)](https://uiltexas.org/files/academics/Liles__Stage_Combat_Safety.pdf); [Liles, Terminologia](https://uiltexas.org/files/academics/Liles_Stage_Combat_Terminology.pdf)
- A ilusão depende da linha de visão da plateia: a cabeça de quem recebe esconde o "contato". A "palma" (knap) é o som do golpe feito à parte — [BU Today, Angie Jepson](https://www.bu.edu/articles/2015/pulling-punches-with-angie-jepson/)
- "Nunca socamos um rosto de verdade no palco"; começar em câmera lenta; quem recebe controla o movimento — [BU Today](https://www.bu.edu/articles/2015/pulling-punches-with-angie-jepson/); [Backstage, básico de combate cênico](https://www.backstage.com/magazine/article/stage-combat-basics-16768/)

### Inferences
- **Impacto estilizado:** quadro de acerto = clarão branco ou estrela + hit-stop de 2–4 q + o alvo empurrado para trás (com squash/stretch) + poeira ou faíscas da cor da arma. Nunca corte em carne, sangue ou ferida.
- **O que as lâminas acertam:** de preferência objetos, robôs, escudos e armas do rival (choque de lâminas com faíscas), ou um acerto que só desarma ou empurra. Ex.: o corte parte um drone, um cano, uma fruta; com pessoas, empurra ou derruba.
- **Armas de raio:** atordoar (brilho em volta do alvo, ele fica tonto e congela), empurrar ou paralisar, não queimar nem perfurar. Disparos contra robôs, alvos e obstáculos.
- **Truque do palco para a câmera:** posicione a câmera para que a arma passe "na frente" do alvo e o contato fique escondido, como no palco. É menos explícito e mais seguro de ler.
- **Sem ensinar a fazer:** os objetos são inventados e as pegadas são só desenho. O vídeo não mostra montagem, peças reais nem instruções.
- **Reação:** o personagem atingido fica tonto, cômico (olhos em espiral, quique), e em 1–2 segundos se recupera ou sai de cena. Isso combina com o tom divertido do perfil (regra 6) e mantém a história sem violência gráfica.

### Gaps
- Não pesquisei as regras de classificação indicativa nem as políticas atuais (2026) do TikTok sobre violência em animação. Vale checar antes de publicar cenas de luta.
