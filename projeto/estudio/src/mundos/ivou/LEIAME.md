# Mundo do Ivou (pronto para todas as partes)

Montado em 08/12/2026, a pedido do dono: o mundo do Ivou fica pronto e ligado, para a câmera andar de um lugar
ao outro sem corte e as cenas saírem mais rápido.

## Versão 2 (08/12/2026): o bairro de verdade
O dono pediu mais detalhe: "nunca vi prédios sem janelas", casas simples demais, faltava a casa do Ivou, um esconderijo,
a frente da casa da Dona Cida e mais casas em volta ("não limite como se fosse um velho oeste"). Entrou:
- **Gerador de casas** (`casas.ts`): cada casa sai de uma ficha (largura, andares, cor, recuo, muro com grade, portão de
  garagem, laje com platibanda e caixa d'água, telhado de telha ou de fibrocimento, varanda) e ganha janelas de verdade
  (moldura, vidro com cortina/persiana/renda, peitoril, grade), porta, número, padrão de luz, ar-condicionado, antena,
  varal, sujeira na base e pichação. Casa de esquina tem janela no lado. Tudo vira poucas malhas (`Obra`, em `pecas.ts`).
- **Bairro** (`bairro.ts`): Rua da Esperança (a da lan), Rua de Trás, Rua de Cima e as travessas (Travessa do Morro e
  Rua São Jorge), cada quadra cheia de casas; calçada diferente em frente a cada casa; meio-fio, faixa de pedestre,
  lombada, remendos, bueiros; postes com cruzeta, transformador, fios caídos e os ramais até cada casa (e um "gato" no
  poste da frente do Ivou); árvores, carros, orelhão, Bar do Zé com mesas na calçada; praça com chafariz, bancos e banca;
  ponto de ônibus; campinho de terra com alambrado; morro com casinhas atrás, na frente e no fim da rua (oeste).
- **Casa do Ivou** por dentro: quarto (cama, mesa com computador, guarda-roupa, prateleira de eletrônica, pôsteres,
  ventilador, tapete), corredor, sala e cozinha. A janela do quarto é um vão de verdade (a câmera passa).
- **Esconderijo** no porão: alçapão debaixo do tapete do quarto (`estado.alcapao` 0..1: o tapete sai, a tampa abre),
  escada de marinheiro, parede com 6 telas (câmera escondida no poste, mapa, código, cofre da Curva, prédio, centro),
  mapa do bairro na cortiça com barbante, quadro branco, servidor com LEDs, no-break, prateleiras e fita de LED.
- **Casa da Dona Cida** (a fofoqueira): recuo com muro e grade, azulejo, alpendre de telha, samambaias, "GELADINHO R$ 1",
  e a cadeira de plástico dela na calçada, com a garrafa de café (`cida.cadeira`; a câmera `cida.daCadeira` é a fofoca).
- **Centro**: torres com janelas de verdade por andar (algumas acesas, outras com persiana), portaria, casa de máquinas.
- **Noite**: parte das janelas acende e as luzes dos postes e das casas ficam fortes (`estado.horario = "noite"`).
- **Fotos rápidas**: `PROPS='{"fotos":["casa.quarto","esconderijo.telas",{"pos":[..],"look":[..],"fov":50,"horario":"noite","alcapao":1}]}'`
  com `COMP=IvouMundo`: o quadro N mostra a foto N.

## Arquivos
- `mapa.ts`: o mapa em metros e tudo o que tem nome.
  - **LUGARES**: onde os bonecos ficam, com os pés no chão. Exemplos: `lan.bancada`, `rua.portaLan`, `sala.janela`, `escritorio.vereador`.
  - **CAMERAS**: pontos de vista prontos. Exemplos: `rua.geral`, `lan.bancada`, `rua.daSala` (o ponto de vista do espião), `escritorio.janela`.
  - **PASSAGENS**: por onde a câmera atravessa a porta da lan, a janela da sala e o janelão.
  - `caminho()`: voo suave por vários pontos. O olhar é interpolado como direção, e o embalo de cada trecho é limitado, então a câmera não passa do ponto.
  - `turnPara()`: vira o boneco pro lado certo.
  - `regiao()`: diz em que pedaço do mundo a câmera está.
- `mundo.ts`: a classe `MundoIvou`.
  - Constrói tudo de uma vez:
    - o bairro;
    - a lan house por dentro, atrás da fachada verde: sala comprida até z = -13, com 4 PCs, parede de prints, bancada de robótica, robozinho, cofre e servidor;
    - a sala vazia do 2º andar do prédio da frente;
    - a avenida;
    - o centro;
    - o escritório no 10º andar da torre (piso em y = 30), com o janelão virado pro bairro;
    - o palco das explicações.
  - `update(câmera, {pos, look, fov}, t, elenco, efeitos, estado)`:
    - acende a luz da região onde a câmera está;
    - aplica o `estado`: hora (dia, tarde, noite), porta da lan, carro, robô, usuário do servidor, app da Curva, retrato e janela do Ivou;
    - devolve o ponto de foco.
- `pecas.ts` (materiais, `Obra`), `texturas.ts` (texturas pintadas), `casas.ts` (gerador de casas), `bairro.ts` (o bairro inteiro, a casa do Ivou, o esconderijo, a Dona Cida, o morro).
- Texturas e modelos novos em `public/mundo-ivou/` (ambientCG, Poly Haven e Kenney, todos CC0).
- `Passeio.tsx`: composição **IvouMundo** (91 s), um voo sem corte por todos os lugares, com o nome de cada um.

## Como usar numa parte nova
1. No `story.ts` da parte, monte cada plano com `em(t, "lan.bancada")` ou com um ponto solto, e use `caminho(pontos, t)`.
2. Na `scene.ts`, ponha cada boneco em `LUGARES["lan.bancada"].pos` e vire-o com `turnPara("lan.bancada", posDaCamera)`.
3. No componente, troque `new World(kit)` por `new MundoIvou(kit)` e chame `mundo.update(...)` com o `estado` do quadro.
4. Coisas novas (a casa da Nara, por exemplo) entram no `bairro.ts` (use `casa()` com uma ficha), com o nome delas no `mapa.ts`.

## Regras que valem aqui
- Ao mudar o caminho da câmera, confira nas fotos de teste se ela não passa por dentro de boneco ou móvel. Foi o que aconteceu no passeio com a Nara na porta da lan.
- Dentro de um cômodo, a sombra do sol só começa abaixo do teto (`TETO` em `mundo.ts`). Por isso o prédio de cima não escurece a sala.
- Câmera nunca olhando reto pra cima ou pra baixo (o "olhar" trava): incline um pouco pro lado.
- Árvores do Kenney saem como cristais azuis neste estilo: use `arvore()` do `bairro.ts`.
- A distância de visão é sempre 800 m. Com menos, o céu some e vira faixa preta (aconteceu olhando a rua de dentro da lan).

## Fotos e prévia
- Fotos: em `projeto/estudio`, rodar `COMP=IvouMundo node scripts/bridge-stills.mjs out/mundo/<nome> <quadros> 0.35` (com `CHROME` apontando pro Chrome).
- Prévia 810x1440 (a escala precisa dar pixel inteiro: 0,75 ou 0,5):
  ```
  npx remotion render src/index.ts IvouMundo out/mundo/passeio_mundo_ivou.mp4 --scale 0.75 --gl=angle --concurrency=1
  ```
