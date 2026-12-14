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

## Versão 3 (08/12/2026): os arredores (o bairro não acaba mais)
O dono pediu casas também em volta, não só em linha reta, e que a rua não terminasse no bairro do Ivou: "a estrada tem
que seguir reto até outro bairro", com lógica da vida real. Entrou (`arredores.ts` + `terreno.ts`, vias em `mapa.ts`):
- **Vias com nome** (`VIAS` em `mapa.ts`, cada uma uma linha [x, z]): viram pista, calçada com meio-fio, faixa, postes
  com luz e fios, e casas dos dois lados, viradas para a rua, seguindo as curvas (com fundação de bloco onde o chão cai).
  Uma casa nunca cruza outra nem fica em cima de rua (`Lotes`).
- **Estrada da Serra**: a Rua da Esperança segue a oeste, passa num vão cortado na serra (com defensa) e chega à
  **Vila São Pedro**, o bairro vizinho (grade girada, 7 ruas, igreja matriz com praça, banca e pipoqueiro). Na saída do
  bairro: posto de gasolina com conveniência, borracharia e placas.
- **Ladeira do Morro** (continua a Travessa do Morro, em zigue-zague no morro de trás) e **Escadaria São Jorge**
  (continua a Rua São Jorge no morro da frente), as duas com casas dos lados.
- **Avenida**: Rua do Comércio e Rua das Flores cortam as quadras; a Rua de Trás e a de Cima continuam até o centro.
- **Rodovia**: depois do centro a avenida vira rodovia, com galpões (material de construção, oficina, transportadora).
- **Terreno** (`ALT` em `terreno.ts`): cada via aplaina o morro em volta dela; use sempre `ALT(x, z)` para pôr algo no chão.
- Câmeras novas: `bairro.estrada`, `estrada.posto`, `estrada.corte`, `bairro.ladeira`, `bairro.escadaria`,
  `avenida.ruaComercio`, `rodovia`, `vila.aereo`, `vila.igreja`, `vila.rua`.
- Corrigido: as casas da Rua de Trás e da de Cima ficavam por cima do campinho e da praça.
- Uma foto agora leva uns 20 s (o mundo ficou maior). A distância de visão passou para 1700 m e o céu para 800 m.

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
- `pecas.ts` (materiais, `Obra`), `texturas.ts` (texturas pintadas), `casas.ts` (gerador de casas), `bairro.ts` (o bairro inteiro, a casa do Ivou, o esconderijo, a Dona Cida, o morro), `terreno.ts` (altura do chão e vias amostradas), `arredores.ts` (estrada, vila vizinha, ladeira, escadaria, ruas da avenida, rodovia).
- Texturas e modelos novos em `public/mundo-ivou/` (ambientCG, Poly Haven e Kenney, todos CC0).
- `Passeio.tsx`: composição **IvouMundo** (110 s), um voo sem corte por todos os lugares, com o nome de cada um: começa na Vila São Pedro, vem pela Estrada da Serra, passa pela ladeira e pela escadaria e entra no bairro.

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
- A distância de visão é 1700 m (céu de raio 800). Com menos, o céu some e vira faixa preta (aconteceu olhando a rua de dentro da lan).

## Fotos e prévia
- Fotos: em `projeto/estudio`, rodar `COMP=IvouMundo node scripts/bridge-stills.mjs out/mundo/<nome> <quadros> 0.35` (com `CHROME` apontando pro Chrome).
- Prévia 810x1440 (a escala precisa dar pixel inteiro: 0,75 ou 0,5):
  ```
  npx remotion render src/index.ts IvouMundo out/mundo/passeio_mundo_ivou.mp4 --scale 0.75 --gl=angle --concurrency=1
  ```

## O que entrou na parte 6 (`parte6.ts`, ligado com `parte: 6` ou mais)
- **Galpão velho do posto** (parede empoeirada onde o Ivou corre), com as placas OFICINA DO SERRA e PNEU USADO.
- **Casa da Nara**, na rua da lan: porta de madeira e a placa com o nome dela.
- **Moto da Nara** (`moto: { pos, ry, roll, gira, farol }`).
- **Tampinha vermelha** na câmera do robozinho e o **cartão amarelo** em cima dele (`tampa`, `cartao`); `corLente` muda a cor da luz da câmera.
- Depois da luta (`depois6: true`, e sempre na parte 7 em diante): o **servidor novo** com laço, o **quadro das cinco chaves** no esconderijo e as **invenções na parede** (tênis, lanterna e capa).
