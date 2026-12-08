# Mundo do Ivou (pronto para todas as partes)

Montado em 08/12/2026, a pedido do dono: o mundo do Ivou fica pronto e ligado, para a câmera andar de um lugar
ao outro sem corte e as cenas saírem mais rápido.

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
- `Passeio.tsx`: composição **IvouMundo** (55 s), um voo sem corte por todos os lugares, com o nome de cada um.

## Como usar numa parte nova
1. No `story.ts` da parte, monte cada plano com `em(t, "lan.bancada")` ou com um ponto solto, e use `caminho(pontos, t)`.
2. Na `scene.ts`, ponha cada boneco em `LUGARES["lan.bancada"].pos` e vire-o com `turnPara("lan.bancada", posDaCamera)`.
3. No componente, troque `new World(kit)` por `new MundoIvou(kit)` e chame `mundo.update(...)` com o `estado` do quadro.
4. Coisas novas (a casa da Nara, uma praça, o ponto de ônibus) entram no `mundo.ts`, com o nome delas no `mapa.ts`.

## Regras que valem aqui
- Ao mudar o caminho da câmera, confira nas fotos de teste se ela não passa por dentro de boneco ou móvel. Foi o que aconteceu no passeio com a Nara na porta da lan.
- Dentro de um cômodo, a sombra do sol só começa abaixo do teto (`TETO` em `mundo.ts`). Por isso o prédio de cima não escurece a sala.
- A distância de visão é sempre 800 m. Com menos, o céu some e vira faixa preta (aconteceu olhando a rua de dentro da lan).

## Fotos e prévia
- Fotos: em `projeto/estudio`, rodar `COMP=IvouMundo node scripts/bridge-stills.mjs out/mundo/<nome> <quadros> 0.35` (com `CHROME` apontando pro Chrome).
- Prévia 810x1440 (a escala precisa dar pixel inteiro: 0,75 ou 0,5):
  ```
  npx remotion render src/index.ts IvouMundo out/mundo/passeio_mundo_ivou.mp4 --scale 0.75 --gl=angle --concurrency=1
  ```
