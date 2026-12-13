# Fluidez e quadros (13/12/2026)

Pedido do dono, sobre o vídeo de técnicas: "faltou mais fluidez, coloque mais frames, capriche nos frames, isso serve para toda animação, principalmente as lutas". **Vale para todo vídeo novo.**

## O que estava errado
Medido no vídeo anterior (`EstilosPoderes2D`, 30 quadros por segundo): nas cenas de luta e poder, entre 11% e 41% dos quadros eram praticamente iguais ao anterior. Causas:
1. As lutas estavam em "pose a cada 2 quadros" (`passo: 2`), ou seja, 15 desenhos por segundo.
2. Elas não usavam `acaoViva` (as molas que fazem o braço e a cabeça chegarem depois).
3. Cada cena tinha um golpe só, com espera antes e depois.
4. A pausa do golpe congelava tudo.

## O que a pesquisa diz
- **Golpe rápido pede quadro a quadro.** Nas lutas elogiadas, a parte veloz é feita com um desenho por quadro e os golpes pesados seguram mais ([Fiction Horizon](https://fictionhorizon.com/25-anime-fights-with-perfect-animation-timing/), análise de fã).
- **Os desenhos precisam se encostar.** Se a mão pula de um lugar para outro sem sobrepor, o olho perde o caminho. O rastro ("smear") liga os dois, e tem que ser breve ([canmom](https://canmom.art/animation/smears)).
- **A 24 quadros por segundo falta quadro para movimento rápido**, por isso existem o rastro e as cópias ([AnimSchool](https://blog.animschool.edu/tag/fps/)).
- **Preparar, passar do ponto e voltar.** Até um quadro de preparação ajuda a ler o golpe; passar do ponto e voltar dá força; cabelo e roupa continuam depois ([80.lv, sobre Skullgirls](https://80.lv/articles/tips-on-making-fluid-and-powerful-animations)).
- **Mola em vez de "vai e para".** A mola guarda a velocidade na troca de um movimento para o outro e funciona igual em qualquer taxa de quadros ([Orange Duck](https://theorangeduck.com/page/spring-roll-call)).
- **TikTok:** guias de terceiros dizem que aceita de 23 a 60 quadros por segundo, com 30 como padrão ([Ayrshare](https://www.ayrshare.com/docs/media-guidelines/tiktok), [HeyOrca](https://www.heyorca.com/blog/tiktok-media-specs-best-practices-2026)). O celular de quem vê pode receber menos. Não confirmei na página oficial.

## Receita (código em `src/bonecos/luta60.ts`)
1. **Vídeo a 60 quadros por segundo.** A cena continua contando em `q` (30 por segundo): `const q = emQ(useCurrentFrame())`. Os tempos dos golpes não mudam, só ganham quadros no meio.
2. **Uma linha só de ação:** `emTempo("nome", [[0, guarda()], [10, jab(), 40], [20, direto(), 60]])`. O golpe seguinte corta o anterior e a mola emenda. O terceiro número é o passo à frente.
3. **`lutador(g, look, {...})`** desenha com molas, coluna que curva, respiração, rastro na mão e no pé rápidos e arma presa.
4. **`tempoGolpe`** no lugar de congelar: o tempo cai para 8% a 40% e volta em curva, igual para os dois.
5. **Efeito preso no corpo:** `caminho` + `fitaElemento` fazem a água ou o fogo seguir a ponta da lâmina, o punho ou o pé de verdade.
6. **`curva`** para câmera e distância: passa pelos pontos sem parar em nenhum. A câmera segue a média dos lutadores.
7. **`vivo`** no lugar de sorteio novo a cada quadro: o efeito ferve sem pular.
8. **`acertar`** acha o quadro em que cada golpe está mais esticado e ajusta o passo para a mão ou o pé encostar mesmo. Também impede um corpo de atravessar o outro. `r` grande (cerca de 200) = o golpe passa perto e erra.
9. **Chute para a esquerda:** `lutador` troca as pernas quando o boneco olha para a esquerda. O `desenharAcao` antigo não troca (o chute saía para trás); ficou assim para os vídeos velhos não mudarem.

## Regras de coreografia
- Os dois lutadores agem o tempo todo: quem não ataca esquiva, defende, recua ou prepara.
- Um golpe nasce de onde o outro terminou. Não volta para a guarda entre um e outro.
- Em 5 segundos, de 5 a 8 ações.
- Continuam secos de propósito: o quadro preto e branco, o raio e a entrada do som escrito. O contraste é o que dá pancada.

## Como conferir
`python scripts/medir-fluidez.py video.mp4 cena:inicio:fim` mostra a porcentagem de quadros parados. Meta para luta: menos de 5%. Depois, folha com quadros **seguidos** dos golpes.
