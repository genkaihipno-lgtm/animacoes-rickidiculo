# Biblioteca dos bonecos de papel (`src/bonecos/`)

Esta pasta é a base de atuação e aparência dos bonecos de papel recortado (`paperHuman` / `paperHead` em `src/videos/microondas/paper.ts`). Os números vêm da pesquisa `reports/Animação de bonecos de papel.md`, e as notas da pesquisa estão em `research_notes/`.

**Tudo é opcional.** Quem não usa os campos novos continua igual: o Ivou, o Davi e o elenco das partes antigas não mudam.

## Arquivos
| Arquivo | O que tem |
|---|---|
| `papel.ts` | A peça de papel (sombra, degradê, textura, borda) e os 6 materiais: `papel`, `cartolina`, `feltro`, `papelao`, `colagem`, `giz`. A sombra das peles claras puxa para o vermelho. |
| `rosto.ts` | O rosto paramétrico (sobrancelha, pálpebra, pupila, boca, bochecha, símbolos) com **60 expressões** em `EXPRESSOES`. Também tem a intensidade, a assimetria, a mistura e a linha do tempo de expressões na ordem certa (olhar → sobrancelha → pálpebra → boca → símbolos). |
| `aparencia.ts` | 12 tons de pele (`PELES`), cores de cabelo, a paleta e 16 cabelos novos. Também tem barba e bigode, chapéus e lenços, óculos, brincos, fone, detalhes de pele e um sorteio de aparência com semente. |
| `movimento.ts` | Curvas (`E`), molas em fórmula fechada (`mola`, `MOLAS`), 30 poses (`POSES`) e 18 ações com tempos em quadros (`ACOES`). Também tem a linha do tempo de ações com blend, a camada de vida (`vida`), o andar travado na distância (`andar`, `andarAte`), o IK de 2 ossos (`ik2`, `ikBraco`) e o olhar em escada. |
| `fala.ts` | Visemas A-H/X com as regras para PT-BR, a trilha de boca a partir do `words.json` e os gestos automáticos nas palavras fortes. Também tem quem escuta acenando, o flash de sobrancelha e `rostoFalando`. |
| `objetos.ts` | 16 objetos de mão (`OBJETOS`: celular, xicara, copo, garrafa, livro, sacola, chaves, caneta, microfone, folha, pao, moeda, guardaChuva, controle, lupa, vassoura) desenhados por cima da mão, com o polegar por cima. Xícara, copo, garrafa, sacola, chaves, guarda-chuva e vassoura ficam de pé; o resto segue os dedos. Também tem `luzTela` (luz do celular no rosto). |
| `anatomia.ts` | O braço em 3D projetado pelo giro (`bracoAnat`), com IK 3D (`ik3`) para a mão ir a um ponto do corpo (`MARCOS`: rosto, olhos, boca, queixo, testa, cabeca, nuca, orelha, peito, coracao, barriga, quadril, bolso, frente, costas, ombroOposto). Também tem a camada de cada parte do braço (`camadasBraco`), os limites das juntas (`LIMITES`, AAOS), o peso das partes (`MASSA`), `centroDeMassa` e `checarAnatomia`. Pesquisa: `reports/Anatomia de bonecos de papel.md`. |
| `Folha.tsx` | As folhas de teste: `BonecosExpressoes`, `BonecosAparencias`, `BonecosMateriais`, `BonecosObjetos` (objetos, capuz, sentado, rabo), `BonecosAnatomia` (7 poses em 5 giros com a checagem automática embaixo) e `BonecosDemo` (15 s animados, grade 3×3). Também exporta `banco(g, x, chao, k)`, um banco simples para o boneco sentar. |

## Uso rápido
```ts
import { paperHuman } from "../microondas/paper";
import { linhaAcoes, somaPose, vida, linhaRosto, trilhaVisemas, rostoFalando } from "../../bonecos";
import words from "./words.json";

const TRILHA = trilhaVisemas(words);
// dentro do quadro f:
const corpo = linhaAcoes([{ f: 0, pose: "parado" }, { f: 40, acao: "acenar" }, { f: 120, acao: "cruzarBracos", blend: 6 }], f);
const emocao = linhaRosto([{ f: 0, rosto: "feliz", k: 0.8 }, { f: 120, rosto: "desconfiado" }], f);
paperHuman(pen, IVOU, { ...somaPose(corpo, vida(f, { seed: 1 })), face: rostoFalando(emocao, TRILHA, f), fase: f / 30 });
```

### Aparência nova (exemplo)
```ts
const VO: PaperLook = { skin: PELES[10].base, blushCol: PELES[10].blush, hair: CABELOS.grisalho, hairStyle: "curto",
  idade: "idoso", chapeu: "turbante", chapeuCor: "#c5283d", chapeuCor2: "#f2c14e", vestido: true, estampa: "poa",
  shirt: "#3a6ea5", shirt2: "#f8f4ea", pants: "#000", shoes: "#c5283d", sole: "#5a2a2a", brinco: "argola", pele: { rugas: true } };
```

## Campos novos
**`PaperLook`**
- Corpo e idade: `corpo` (magro, robusto, alto, baixo, gordo, musculoso, gestante) e `idade` (crianca, pre, adolescente, adulto, idoso).
- Cabelo: `hairStyle` aceita os novos `blackPower crespoCurto afroPuff cacheado boxBraids nago dreads rabo coqueAlto lisoLongo chanel franja degrade moicano raspado calvicie`. Também há `hair2` (miçangas e elástico) e `mechas`.
- Rosto: `barba` (rala, cheia, cavanhaque, bigode, bigodao, porFazer) com `barbaCor`, `sobrancelha` (grossa, fina, unida, grisalha), `blushCol`, `lip` e `pele` (`{ sardas, vitiligo, rugas, curativo, pinta }`).
- Cabeça: `chapeu` (bone, boneTras, touca, turbante, lenco, rolos, chapeuPalha, capacete, chapeuCouro) com `chapeuCor` e `chapeuCor2`. Também há `oculos` (redondo, quadrado, gatinho, escuro) com `oculosCor`, `brinco` (argola, ponto) e `fone`.
- Roupa: `estampa` (listras, xadrez, floral, poa, chita, camuflado, degrade) com `shirt2`. As peças são `time` (camisa de time com escudo genérico), `moletom`, `vestido`, `avental`, `jaleco`, `colete`, `mochila`, `mochilaTermica`, `pochete`, `corrente`, `cracha`, `relogio`, `tatuagem` e `bengala`.
- Calçado e material: `calcado` (tenis, chinelo, sapato, botina, sandalia, descalco, tenisMola) e `material`.
- `capuz: true`: o capuz do moletom levantado, emoldurando o rosto e aberto no queixo, com cordões. Esconde o chapéu e o cabelo de trás.

**`PaperPose`**
- `face`: um nome do catálogo ou um `Rosto`. Quando existe, vale no lugar de `expr`.
- `faceAmt` (intensidade), `headPitch`, `fase` (segundos, para animar os símbolos) e `hairSwing`.
- `propL` / `propR`: um objeto de `objetos.ts` na mão (use `handL/handR: "hold"`), com `propCorL` / `propCorR` opcionais. Para o guarda-chuva, braço para fora e antebraço para cima (`armR: [42, 118]`).
- `luzTela` (0..1): a luz azul da tela do celular no rosto.
- `sentado` (0..1): de frente as coxas encurtam; de lado (`turn: ±1`) ficam na horizontal. O assento (adulto) fica ~200 px acima do chão do boneco; o banco é da cena. `POSES.sentado` e as ações `sentar` / `levantar` já animam esse campo.
- `hairSwing` (−1..1) balança rabo, liso comprido e tranças. Para ele seguir o corpo sozinho: `hairSwing: cabeloAuto((q) => poseNoQuadro(q), f, deslocX?)` (mola do cabelo, f 2 z 0,3).

## Anatomia (modo `anat`, ligado em todas as poses da biblioteca)
- **O braço vive em 3D:** x para o lado, y para baixo e z para a frente do peito. O giro (`turn`) roda esse espaço: x_tela = x·cos ψ + z·sin ψ, com ψ = turn·90°. Por isso o braço que aponta para a câmera encurta em vez de girar, e braços cruzados viram "braços na frente do peito" no perfil.
- **Camadas por profundidade,** cada parte do braço separada:
  - 0 = atrás do tronco (mão nas costas, braço de trás);
  - 1 = na frente do tronco (cruzar os braços, segurar o celular, mão no peito);
  - 2 = na frente da cabeça (mão no rosto, no queixo).
  - O lado de trás é o físico: virando para a direita, o braço do lado direito da tela vai para trás.
- **Mão no lugar certo:** use `maoR: { em: "queixo" }` com o peso `maoRk` (0..1, que se mistura suave nas ações). O cotovelo vai para o lado natural de cada alvo. Poses com alvo: maosNaCintura e orgulhoso (quadril), pensando (queixo), chorandoRosto (olhos), cocandoCabeca e maosNaCabeca (cabeça), maoNoPeito (coração), celular (frente), rindoBarriga (barriga) e medo (boca).
- **Sem `fwdL` / `fwdR`,** a mão que cairia dentro do tronco é levada sozinha para a frente do peito. O `andar` já manda o balanço dos braços para a frente e para trás.
- **Perfil:** o joelho dobra para a frente (nunca para trás) e a cabeça fica um pouco à frente dos ombros.
- **Proporções do boneco:** é cartoon de ~5,7 cabeças. Os marcos reais valem: cotovelo na cintura, punho perto da virilha, ponta dos dedos no meio da coxa.
- **Checagem:** `paperHuman(..., { ...pose, juntas: (j) => erros = checarAnatomia(j) })`. Ela avisa:
  - cotovelo ou joelho além do limite;
  - mão abaixo do chão;
  - cabeça solta do pescoço;
  - centro de massa fora dos pés.
- Bonecos antigos (sem `anat`) não mudam: o Ivou 5 foi conferido pixel a pixel.

## Regras que a biblioteca já segue
- **Tudo é função do quadro.** Não há estado nem `Math.random`, porque o Remotion renderiza em blocos e fora de ordem.
- **Transições:**
  - entre ações parecidas: 3-4 q;
  - padrão: 6 q;
  - mudança grande de postura: 12-18 q, ou então uma ação (`sentar`, `levantar`).
- **Andar:** a fase vem da distância, então o pé não escorrega. Use `andarAte` para ter a posição e a distância no mundo 3D.
- **Gestos:** o golpe cai 2 q antes da tônica e há no máximo 1 gesto grande a cada ~2,5 s. A boca vem 2 q adiantada e fica pelo menos 2 q em cada forma.
- **Ouvinte:** acena depois de uma pausa de 12 q que vem após 1 s de fala. Numa pergunta, levanta a sobrancelha.
- **Representação:**
  - pele e cabelo são sorteados sem olhar o papel do personagem;
  - lábio, nariz e olhos seguem as mesmas formas em todos os tons;
  - nenhum escudo ou marca real aparece.

## O que ainda precisa de teste no vídeo de verdade
- A boca automática com o áudio real do Mário: conferir "ão", "lh" e o "l" final.
- As amplitudes das ações dentro do mundo 3D, porque os sprites estão em outra escala.
- A cor da pele sob a luz do mundo.
- Sentado de lado com `vestido`: a saia continua caindo reta (não cobre as coxas na horizontal).
