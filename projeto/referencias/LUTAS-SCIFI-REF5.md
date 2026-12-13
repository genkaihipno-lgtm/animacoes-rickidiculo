# Lutas de ficção científica: o que a ref5 ensina (e como fazer no nosso 2D em mundo 3D)

Estudo do vídeo de referência de 7min18s (episódio 1 da temporada 9 de *Rick and Morty*), pedido pelo dono em 12/12/2026. **Só técnica:** nossos lutadores, armas, criaturas e mundos são próprios. Nada de nome, rosto, frase ou visual do desenho.

**Como foi visto.** Os 10.508 quadros foram medidos um por um por script (luz, movimento, câmera, cortes). O vídeo inteiro foi visto em folhas, 1 quadro a cada 12. As 32 folhas de quadros seguidos (cerca de 2.000 quadros, os golpes e poderes principais) foram vistas sem pular nenhum. Números por plano em `ref5/PLANOS.md`.

**Limites.** Câmera e cortes são estimativa (cortes corrigidos à mão, erro de ±1 em plano tomado por explosão). A transcrição automática falhou depois de 5min02s, por causa do barulho. O "desenhado em dois" foi observado no olho, não medido.

**Unidade.** `q24` = quadros do original (24 fps). **`q30` = quadros nossos (30 fps), já convertidos.** Arredonde para número par quando o desenho for em dois.

---

## 1. Os 12 segredos (se ler só uma parte, leia esta)

1. **Ação em rajadas, com calma no meio.** Nos trechos de choque o plano dura 0,5 a 0,9 s. Nas conversas, 1,3 a 2,5 s. A luta de 7 min tem mais de 2 min de papo e silêncio, e é isso que faz a próxima rajada parecer rápida.
2. **Poder sai de estalo.** A carga é longa (8-15 q30), mas o braço vai de dobrado a esticado **com o raio já na largura total**. Não existe quadro do raio "crescendo da mão".
3. **O raio tem um quadro de estrela antes.** Fio fino → clarão em estrela (1 q) → anel ou riscos (1 q) → cone completo.
4. **Vazio antes do impacto.** Depois do raio na tela toda, corta para a parede **vazia e parada por 6 q24 (8 q30)**. Só então a ponta do raio entra. O olho espera, e o golpe pesa mais.
5. **A explosão abre por dentro.** Ela não encolhe: um buraco nasce no meio, o anel que sobra fica laranja, desfoca e se rasga.
6. **O escudo só aparece onde bate.** Fica invisível até o toque. A mancha nasce no ponto do acerto, espalha e some.
7. **Corpo em dois, câmera em um.** O boneco segura a pose por 2 quadros enquanto a câmera desliza em todos.
8. **Quem tem poder demais se mexe pouco.** O mais forte anda devagar, entediado, e resolve com um dedo. O mais fraco corre, grita e troca de arma. Dá medo e dá piada ao mesmo tempo.
9. **O estrago fica.** O buraco nas casas continua lá em todos os planos seguintes, com a borda em brasa.
10. **Cada lutador tem a cor dele.** Com três raios na tela, ainda se sabe de quem é cada um.
11. **A luz do golpe pinta o mundo.** Raio verde: rosto, jaleco e chão ficam verdes. Sem isso, o efeito parece um adesivo.
12. **Cada troca muda a regra.** Tiro → escudo → arma nova → corpo novo → armadilha. Ninguém repete o mesmo golpe mais forte.

---

## 2. A estrutura das duas batalhas

| | Luta 1: contra a criatura-colmeia | Luta 2: um contra um no bairro-bunker |
|---|---|---|
| Duração | 4min01s, 126 planos | 3min17s, 127 planos |
| Lugar | caverna viva, roxa | bairro de subúrbio dentro de um abrigo, marrom e oliva |
| Desequilíbrio | 3 contra milhares | o corajoso com mil armas contra o calmo com um escudo |
| Como acaba | **pela ideia**: a criatura engole um algoritmo de compressão e passa a comprimir a si mesma | pela armadilha: cada um achava que tinha planejado antes |

**Curva da luta 1 (modelo para copiar a estrutura, não a história):**
entrada barulhenta → conversa curta → chefe aparece → fuga → voo e tiroteio (rajada maior, 43 s) → chefes gigantes → o plano secreto (gás que disfarça) → **70 s quase parados, infiltração** → chefe percebe → ele se transforma → a própria força dele o destrói → silêncio.

**Curva da luta 2:** pouso → torretas → fumaça e espera → chegada calma no meio dos tiros → encarada → humilhação (o robô perde fácil) → a luta de verdade, uma forma nova a cada 7-12 s → corpo destruído por partes → grito → explosão geral → confusão de gêmeos → rede → o escudo acaba.

**Versão para o nosso vídeo de 60 a 90 s:** 1 rajada (6-8 s) → calma com a regra do poder (5 s) → rajada com 3 formas diferentes (12-15 s) → ideia de ciência que vira o jogo (6 s) → consequência em silêncio (3 s).

---

## 3. Movimento do corpo

### Correr e investir
- A corrida quase nunca é de lado. Ela vem **para a câmera ou foge dela**, com o corpo crescendo muito.
- Investida com golpe gigante: 12 q24 correndo enquanto o punho cresce → **para na frente do rival e segura 4 q24** → o rival responde com um peteleco de 1 quadro. A pausa é a piada. (q30: 15 / 5 / 1-2)
- Andar calmo no meio dos tiros: passo lento, braços soltos, câmera baixa com as pernas em primeiro plano.

### Voar
- **Decolar (q30):** corpo mole caindo → faísca no pé 2 → estrela no pé 5-6 → o corpo avança na câmera, **4× maior em 2-3 q** → fica um anel que abre e afina por 8.
- **O jato do pé também é arma:** ele levanta o joelho, segura 6 q30 e o jato vira raio. Depois vira o tronco e atira com o braço para o outro lado.
- **Pouso:** desliza em três apoios, segura 10 q30, levanta. Pouso duro: cai de pé em 4 q30 com respingo de luz embaixo.
- **Subida reta:** nuvem cresce no chão, some para cima em 5 q30 e ficam dois riscos paralelos no ar.
- A roupa solta (jaleco, capa) vai sempre **contra** o movimento. É ela que mostra a velocidade quando o fundo é liso.

### Ser atingido
- Voa em 3-4 q30 com **cópias-fantasma** do corpo no caminho.
- Bate em algo que **amassa em volta dele** (portão, parede). Fica 12 q30 parado, encravado.
- Variação de comédia: corta para um jardim **vazio por 5 q30**, e só então o corpo atravessa a tela.

### Boneco que muda de corpo
- **Elástico:** o tronco vira uma fita longa, cabeça e mãos ficam do tamanho normal. Enrola a bolha inteira em uns 20 q30.
- **Esqueleto de cabos:** os braços viram cabos com garras. O corpo é arrastado e atravessa três cômodos seguidos, cada um com uma cor de fundo: 3-5 q30 por parede. Foi o trecho com mais movimento do vídeo.
- **Casa que vira robô:** a casa treme 20 q30 → ergue devagar → o plano corta para a cara do rival, parado → volta com a casa já de pé e a cara se montando com janelas e portas.

---

## 4. Poderes: receitas quadro a quadro (q30)

### 4.1 Raio grande
| q30 | o que aparece |
|---|---|
| 0-12 | luz cresce na mão; câmera aproxima em dois |
| 13-14 | braços cruzam, borrados |
| 15 | braço esticado, **estrela** do tamanho do corpo |
| 16 | anel e riscos quebrados |
| 17+ | cone completo: miolo branco **serrilhado**, faixa clara, faixa na cor do dono. Mais largo perto da câmera |
| fim | afina até virar fio em 7-8 q; nunca desliga de uma vez |

Variação "com um dedo": segura parado → faísca mínima 4 → disco 1 → anel 2 → cone gigante 11 → afina 8 → corta para a cara de tédio.

### 4.2 Raio contra raio
- Preparação de 12 q. Os dois atiram, e no encontro nasce uma **estrela que é o ponto de disputa**.
- O ponto **anda** até o perdedor em uns 25 q. Ele treme e recua um pouco antes de ceder.
- A luz da cena mistura as duas cores conforme o ponto anda.
- Alternar: plano aberto → rosto de um → rosto do outro → aberto. Nunca ficar só no aberto.

### 4.3 Explosão (substitui a ordem antiga nas grandes)
| q30 | desenho |
|---|---|
| 0-1 | miolo **preto** com espinhos brancos e amarelos |
| 2-4 | estrela irregular amarela |
| 5-12 | bola cheia, amarela com células brancas |
| 13-16 | o **buraco abre no meio**; o anel fica laranja |
| 17-24 | desfoca |
| 25-31 | farrapos borrados, some |

- Pequena: 2 de faísca, 2 de bola, 2 de bola com borda, e sobram só **meias-luas**.
- Em cadeia: do fundo para a frente em 6 q, até cobrir a tela. Serve de **passagem de cena**.
- Geral: amarelo → ocre → cinza em uns 20 q, e o cinza fica segurando o suspense.

### 4.4 Escudo
- Mancha branca no toque 2 → veias se espalham 3 → esfera completa 2-3 → some do lado do golpe para o outro, em pedaços, 12.
- Sob pressão contínua: fica aceso, solta raios finos e é **arrastado** para trás.
- **O escudo também ataca:** crescem punhos da própria bolha.
- Fim de bateria: azul → lilás → vermelho, pisca cada vez mais rápido, vira cacos. O público entende sem texto.

### 4.5 Atravessar e teleportar
- **Intangível:** o corpo fica azul translúcido com linhas horizontais **só no instante em que o tiro passa**. Depois volta à cor normal.
- **Teleporte:** brilho azul e quadradinhos 4 → encolhe até virar linha vertical 2-3 → some. Chega ao contrário.
- **Portal:** ponto → mancha serrilhada → oval em 10. **O rosto sai primeiro**, depois o corpo. Fecha atrás em 4.

### 4.6 Tiro comum
Fio 1 → traço grosso 1 → estrela 1 → cacos em zigue-zague 2-3. Um tiro a cada 5-8 q, de direções e cores diferentes. Tiro de pistola perto da câmera: disco 2 → cone 2 → disco achatado 1 → 5-8 parado → repete.

### 4.7 Lâmina girando
Acende em 1, pose cruzada, 2-3 de borrão. No giro a lâmina vira um **disco elíptico cheio** com cunhas brancas por 8-9 q. Termina em pose parada.

### 4.8 Esfera carregada
Elipses finas girando como desenho de átomo, 12 q de carga. Close com **metade do rosto na cor do poder e metade na cor do lugar**. Segura a pose 8. A bola **encolhe por 1 q** e dispara.

### 4.9 Pulso em ondas
Faíscas no peito 8 → brilho interno 2-3 → cúpulas de espinhos, uma a cada 5-8 q. A cada onda o alvo perde uma camada. No nosso caso: perde **papel** (casaco, luva, adesivo, arma), nunca pele nem sangue.

### 4.10 Grade de corte
Linhas vermelhas aparecem **no corpo de quem ataca** e saem dele como gaiola. No alvo: risco fino 2-3 → clarão serrilhado 2 → só então as partes se separam, com a borda em brasa. O atraso entre risco e queda é o que convence. No nosso caso: robô, casa, pedra ou escudo, nunca gente.

### 4.11 Lava
Rastro derretido no chão, corre pelo rastro. Uma explosão **ao contrário** (respingos voltando para dentro) vira esfera em 20-25 q. Esfria: amarelo → vermelho → crosta preta com rachaduras acesas.

### 4.12 Eletrocutado
Alternar a cada 2 q: desenho normal com raios → **silhueta preta em fundo branco espinhoso** → silhueta de cor chapada. Três desenhos dão conta.

### 4.13 Chicote líquido
Fio branco 3-5 → fita grossa brilhante com riscos de luz paralelos à curva. A ponta chega atrasada em relação ao meio.

### 4.14 Golpe no chão de gigante
Pé entra por cima 6 → contato → **5 de atraso** → a câmera inclina e treme, e todos sobem **devagar** com as pedras. O atraso dá o tamanho do gigante.

---

## 5. Câmera e cortes

- **253 planos, mediana de 1,25 s.** 40% duram até 1 s, 75% até 2 s, 6% passam de 4 s. O maior tem 9,5 s, e é conversa.
- Em cerca de 4 de cada 10 planos a câmera mexe de forma clara. **Nos outros ela está quase parada**: quem dá energia é o corpo, o efeito e o corte.

| Movimento | Quando usar | q30 |
|---|---|---|
| Aproximação em dois | carga de poder | 15 |
| Do olho ao plano aberto, recuando | poder que sai do rosto | 15 |
| Seguir a arma jogada girando até a mão do parceiro | troca de arma sem corte | 15-20 |
| Girar em volta de dois lutadores de costas | cercados | contínuo; colunas passando na frente |
| **Entrar na boca** de quem grita → corpo minúsculo longe | passagem de cena cômica | 5 + corte |
| Entrar no cano ou no funil até ficar preto → outro lugar | passagem de cena | 8 |
| Tela tomada por explosão → outro lugar | passagem de cena | 10-12 |
| Fundo riscado na horizontal, objeto parado | míssil, perseguição | 10 |
| Inclinar e tremer **depois** do contato | peso de gigante | atraso de 5 |

**Regras de corte**
- Corta no disparo ou no impacto, quase nunca no meio da preparação.
- Depois do golpe mais forte vem a **cara de alguém**.
- Para plano muito curto (menos de meio segundo): uma forma grande, no centro, com contraste alto.
- Os corpos e as casas em primeiro plano, cortados e escuros, dão a profundidade.

**Na vertical (1080×1920):** o original é deitado. Rival longe fica no **alto**, não do lado. Raio na diagonal. Corrida para a câmera funciona ainda melhor que no original.

---

## 6. Luz, cor e estilo

- **Um lugar, uma cor.** Caverna: roxo saturado (saturação média 171 de 255). Bunker: marrom e oliva (118). Assim o efeito é a única coisa "limpa" da tela.
- Boneco no lugar colorido: a cor própria é puxada para a do ambiente, mas ainda se reconhece. Um contorno de luz fino o separa do fundo.
- Dentro da bolha, tudo fica azulado, até a pele. Quando a bolha some, a cor volta de uma vez. Ótimo para mostrar "protegido / desprotegido".
- **Contorno do efeito é colorido, não preto.** O do boneco é escuro e fino, sempre da mesma grossura.
- Nenhum clarão cobre a tela toda de branco puro. Os mais fortes são amarelo-claro, verde-claro ou rosa. **É melhor para o olho.** Continuar evitando pisca-pisca rápido na tela toda.
- Fogo em 3-4 cores chapadas com formas de folha. Nada de degradê realista.
- Teto com painéis de luz em perspectiva: barato e dá profundidade e velocidade a todo plano.
- Desfoque só em efeito que está morrendo e em coisa muito perto da câmera.

**Programas (contexto):** a série é animada no Toon Boom Harmony, com bonecos montados em peças. É o mesmo princípio do nosso boneco de papel, e por isso quase tudo aqui é possível.

---

## 7. A ficção científica por trás

O que torna a luta inteligente é que **todo poder tem regra, e a regra decide quem ganha**.

| Ideia do vídeo | Regra dentro da história | Ciência de verdade perto disso (checar antes do roteiro) | Ideia nossa |
|---|---|---|---|
| Criatura que absorve tudo | quanto mais a entendem, mais fácil ela absorve | fungos e colônias que crescem como um corpo só; máquinas que se copiam | um mofo de laboratório que aprende com quem o estuda |
| Derrotar com compressão de dados | ela engole o algoritmo e se aplica a si mesma sem parar | arquivo tem limite de compressão (entropia): isso **não** poderia ser infinito | vencer o monstro com um arquivo .zip |
| Roupa que não sofre dano | ninguém o machuca, mas ele continua sendo arremessado | airbag: o que protege é parar devagar | roupa do Davi que infla |
| Escudo de energia | gasta bateria e muda de cor | janela de plasma segura vácuo em laboratório | escudo que dura 8 segundos |
| Atravessar matéria | só liga no instante do tiro | tunelamento quântico, que só vale para partículas | "por que você não atravessa a parede?" |
| Disfarce por gás | o inimigo só reconhece o próprio cheiro | formigas se reconhecem pelo cheiro | o Ivou passa cheiro de formiga |
| Rede com outro espaço dentro | pequena por fora, enorme por dentro | curvatura do espaço, só teoria | mochila infinita |
| Projeto roubado que era armadilha | a invenção funciona, mas avisa o dono | programa com porta dos fundos | o rival do Ivou deixa a planta "esquecida" |

**Fórmula:** `poder + o que ele gasta + o que ele não protege + quem descobre isso primeiro`.

---

## 8. Móveis, ferramentas, acessórios e cabelo

- **Nave:** cabine de vidro, dois bancos, retrovisor, braço com garra, canhão embaixo, lataria com faixa amarela e amassados. Parece carro velho, e isso a deixa crível.
- **Ferramentas:** frasco com tampa de latão e líquido brilhante; o mesmo frasco encaixa no pulso e vira míssil (**uma peça, dois usos**). Pistola com painel lateral aceso. Arma que se junta com outra e abre. Rede de mão com aro de metal. Pulseira com mira. Visor com alvo em losango.
- **Bunker:** sacos de areia, arame farpado, torretas que sobem do chão, armários de armas, portas com volante, casas comuns com jardim. A graça está em misturar **vida normal com guerra**.
- **Colmeia:** lâmpadas que são olhos, flor gigante como trono, colunas orgânicas. **Uma forma repetida** (gota ou olho) constrói o lugar inteiro.
- **Chefe:** cabeça de cubo com um rosto em cada lado. Gira e troca de emoção sem animar o rosto. Muito barato no nosso sistema.
- **Cabelo:** silhueta única que se reconhece até como sombra. Quase não balança; o que balança é a roupa. Num golpe forte, deforma inteiro e volta.
- **Acessório que conta história:** tapa-olho com a tira marcando a inclinação da cabeça; roupa inflada e redonda no mais frágil; poeira e arranhões que se acumulam.
- **Atuação:** o calmo tem pálpebra baixa e boca reta; o desesperado mostra os dentes. Pupila pequena = raiva ou susto.

---

## 9. O que já temos e o que falta construir

**Atualização de 12/12/2026 (mesmo dia):** quase tudo foi construído em `projeto/estudio/src/bonecos/efeitosScifi.ts` e testado numa luta de 12 s (`projeto/teste-luta-scifi/LEIAME.md`).

| Técnica | Na nossa biblioteca | Situação |
|---|---|---|
| Raio com carga, partículas, tremor, golpe, hit-stop, cratera | `feixe`, `cargaParticulas`, `tremorLuta`, `luta.ts`, `cratera` | **pronto** |
| Silhueta de impacto, linhas de foco, zoom rápido | `quadroImpactoAnime`, `linhasFoco`, `crashZoom` | **pronto** |
| Teleporte, invisível, pouso de herói | `acoesPlus.ts` | **pronto** (versão em tiras: `tiras`) |
| Raio com estrela antes, miolo serrilhado e cone em perspectiva | antes não tinha | **pronto** (`disparo`, `raioCone`) |
| Explosão que abre por dentro | antes não tinha | **pronto** (`explosaoDentro`) |
| Escudo que nasce no ponto do acerto, com bateria | antes não tinha | **pronto** (`escudoPapel`, `cacosEscudo`) |
| Raio contra raio com ponto móvel | antes não tinha | **pronto** (`raiosContra`, `pontoDisputa`) |
| Intangível com linhas | antes não tinha | **pronto** (`vegetal`) |
| Portal oval | não tinha | **pronto** (`rasgoPortal`) |
| Lâmina em disco, esfera de átomo, pulso em ondas | antes não tinha | **pronto** (`discoLamina`, `esferaAtomo`, `pulsoOndas`) |
| Corte com queda atrasada | um corte por vez; a grade é repetir | **pronto** (`corteAtrasado`) |
| Luz do golpe pintando boneco e cenário | antes não tinha | **pronto** (`luzGolpe`, `acenderGolpe`) |
| Estrago que fica em todos os planos | `cratera` e regra 18 do mundo | chão e muro prontos na cena de teste; falta casa |
| Arma que passa de mão em mão com a câmera seguindo | armas presas à mão | **falta** |
| Boneco de costas, ou vindo para a câmera com perspectiva forte | limitado no papel | testar: escala por parte do corpo |

**O que ainda falta:** passar a arma de mão em mão com a câmera seguindo e o boneco de costas ou vindo para a câmera.

---

## 10. Modelo de cena pronto (12 s, 360 quadros, 30 fps)

| q30 | plano | o que acontece |
|---|---|---|
| 0-35 | aberto, rival pequeno no alto | silêncio; o rival anda calmo entre tiros e fica translúcido a cada um |
| 36-60 | close do herói | aperta os olhos, luz cresce na mão, câmera aproxima |
| 61-66 | médio | braço estica; estrela; cone |
| 67-82 | aberto na diagonal | escudo nasce no ponto do toque; o rival é arrastado |
| 83-95 | rosto do rival | pálpebra baixa, tédio |
| 96-110 | detalhe da mão | levanta **um dedo**; faísca |
| 111-118 | jardim | **vazio e parado** |
| 119-135 | jardim | o herói atravessa com cópias-fantasma; o portão amassa |
| 136-150 | portão | encravado, parado; cai um parafuso |
| 151-215 | aberto | raio contra raio; o ponto anda contra o herói |
| 216-250 | close | o herói percebe: a cada golpe o escudo muda de cor. **É a bateria** |
| 251-300 | rajada de 5 planos de 10 q | ele para de atacar forte e joga coisas bobas: pedra, chinelo, lixeira |
| 301-318 | médio | escudo lilás, vermelho, cacos |
| 319-360 | os dois, parados | silêncio, poeira, o buraco em brasa atrás |

Ele vence por **entender a regra**, não por força. É a lição que mais combina com o canal.

---

## 11. Cuidados

- Nada de sangue, órgão ou gente cortada. O original é para adultos. O nosso perde papel, parafuso e tinta.
- Não usar cabeça-cubo roxa, portal verde, tapa-olho com camiseta amarela, jaleco com cabelo azul espetado, nem frases do desenho. Mudar forma, cor e motivo.
- Legenda entre 10% e 62% da altura e fora do caminho do raio.
- Conferir a ciência na web antes de virar roteiro: a coluna "ciência de verdade" da seção 7 é ponto de partida.

## Fontes
- História do episódio: [The Cinemaholic](https://thecinemaholic.com/rick-and-morty-season-9-episode-1-recap/) e [Esports.gg](https://esports.gg/news/entertainment/rick-and-morty-season-9-episode-1-review-recap-thoughts/). FandomWire e Soap Central não abriram.
- Produção: [Toon Boom](https://www.toonboom.com/?p=13360) e [Animation Magazine](https://animationmagazine.net/2015/08/no-holding-back).
- O resto é observação direta e medição do vídeo.
