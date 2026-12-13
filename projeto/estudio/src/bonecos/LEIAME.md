# Biblioteca dos bonecos de papel (`src/bonecos/`)

Esta pasta é a base de atuação e aparência dos bonecos de papel recortado (`paperHuman` / `paperHead` em `src/videos/microondas/paper.ts`). Os números vêm da pesquisa `reports/Animação de bonecos de papel.md`, e as notas da pesquisa estão em `research_notes/`.

**Tudo é opcional.** Quem não usa os campos novos continua igual: o Ivou, o Davi e o elenco das partes antigas não mudam.

## Arquivos
- `luta.ts`, `armas.ts`, `efeitosLuta.ts`, `cameraLuta.ts`: lutas, armas de ficção científica com a pegada certa, poderes, explosões e câmera de luta (seção "Lutas" abaixo). `FolhaLuta.tsx` (`BonecosLuta`) e `LutaTeste.tsx` (`LutaTeste`, `LutaTesteRevisao`): folha e vídeo de teste.
- `acoesPlus.ts`: ações da vida real e superpoderes (corpo inteiro + efeitos + eventos); `efeitos2d.ts`: poeira, choque, rachadura, aura, brilho, raio, faíscas, nuvem de briga, Zzz, tremor por trauma, hit-stop e quadro de impacto. `FolhaPlus.tsx`: folha e vídeo de teste.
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

## Corpo de anime no 2D (`corpo2d.ts`): usar em todo vídeo novo

Chame `usarAnatomia(true)` (de `videos/microondas/paper.ts`) uma vez no componente do vídeo. Membros contínuos, mãos com dedos, pescoço, músculo e sombra seca. Ajuste por personagem: `anat: { musculo: 0.5, fem: true, cabeca: 0.94 }`. Sem ligar, o boneco sai como antes. Conferência: composição `Anatomia2D`. Detalhes: seção 6 de `projeto/pesquisas/Anatomia e lutas do anime (ref6).md`.

## Ações plus: vida real e superpoderes (`acoesPlus.ts` + `efeitos2d.ts`)
Base: `reports/Ações e superpoderes de bonecos.md`. São 37 ações. Cada uma junta:
- **pose** por chaves, como as ações antigas;
- **CORPO** do boneco inteiro: `x`, `y`, `rot` (giro no quadril), `sx`/`sy` (esticar e achatar a partir dos pés), `alpha` e `chao` (encosta o ponto mais baixo no chão, para deitar e ajoelhar);
- **FX**: rastro, linhas de velocidade, aura, brilho na mão, raio, invisível, branco, smear, Zzz, nuvem de briga e cinza;
- **EVENTOS** num quadro: poeira, choque, rachadura, faíscas, impacto, hit-stop, tremor, pop, solta, pega, estalo.

```ts
import { ACOES_PLUS, pulo, desenharAcao, tremorDaAcao, impactoDaAcao, levitacao } from "../bonecos/acoesPlus";
import { quadroDeImpacto } from "../bonecos/efeitos2d";
const a = pulo({ h: 0.8, dist: 0.5 });           // tempo no ar pela física: 2·√(2h/g)
const [tx, ty, rot] = tremorDaAcao(a, f - f0);   // aplique na câmera ANTES de desenhar a cena
const info = desenharAcao(g, IVOU, { acao: a, f: f - f0, x: 540, chao: 1500, k: 0.6, d: 1, base: { face: "empolgado" }, cor: "#3cc8ff" });
if (impactoDaAcao(a, f - f0)) quadroDeImpacto(g, 1080, 1920, 1);   // 1-2 q de tela invertida
// info.maos / info.cabeca / info.centro: onde pôr objeto, caixa, raio, balão
```

**Vida real:**
- abaixar, pulo({h, dist}), pulao, queda({h});
- arrancada (de desenho), derrapar, subir({h, dx}), empurrar (loop), carregar({peso});
- arremessar (evento "solta"), chutar, tropecar, levantarDoChao, escorregar (casca de banana);
- dancar({bpm}), nadar, cochilar, dormir, espreguicar, comer, abracar, brigaComica.

**Superpoderes:**
- decolar, voar, pairar, pousoHeroi (três apoios, choque, rachadura, hit-stop, quadro de impacto);
- superVelocidade({dist}), telecinese (o objeto vai com `levitacao(q)`), soco, superForca;
- teleporte({dist}), ficarInvisivel/aparecer, raio (carga + disparo + recuo), crescer/encolher e congelarTempo (`fx.cinza` acinzenta a cena).

**Objetos na mão e no pé (`aderecos.ts`): nunca em posição fixa**
- `desenharAcao` devolve os pontos medidos do quadro:
  - mão: `maos` (pulsos), `palmas`, `dedos` (pontas) e `frente` (qual mão está na frente);
  - pé: `tornozelos`, `pontasPe` e `frentePe`;
  - corpo: `cotovelos`, `cabeca` e `centro`.
- **Objeto vai onde a mão está.** Use os adereços que já medem:
  - `caixaEmpurrada`: a face fica nas pontas dos dedos e a altura alcança a mão;
  - `caixaSegurada` modo "lados": as palmas nas bordas, com a largura rígida medida no quadro em que pega;
  - `caixaSegurada` modo "emcima": a caixa sobre as mãos, acima da cabeça;
  - `bola`, `banana`, `pedra`, `sacoPancada`, `degrau`, `colchao`.
- **Objeto que vai ser pego ou chutado** espera onde a mão ou o pé VAI estar. `medirAcao(g, look, op, quadro)` mede outro quadro sem desenhar. Exemplos:
  - a caixa espera no chão sob as palmas do quadro "pega";
  - a bola espera no bico do pé do quadro do chute;
  - o degrau fica sob os pés do fim da subida;
  - o saco de pancada fica na ponta do punho no impacto.
- **Objeto solto segue a física.** `lancado(p0, v, t, gr, chao, r)` faz a parábola com quiques a partir da palma no quadro "solta". O saco só balança depois do hit-stop.
- **Efeitos nascem no ponto certo.** Brilho e impacto "mao" saem dos dedos da mão da frente. O impacto "pe" sai do bico do pé.
- **Revisão automática.** A folha `BonecosAcoesPlus` confere cada quadro e escreve "revisão de contato: tudo ok" ou os erros em vermelho (`REVISAO_CONTATO` no console). Ela aponta:
  - mão longe da caixa e mão fora da borda;
  - caixa flutuando, ou corpo e cabeça dentro da caixa;
  - pé dentro do degrau;
  - punho fora do saco.
  Toda cena nova com objeto passa por essa conferência antes do render.
- **Andar empurrando sem escorregar:** `passadaTravada(dist)` calcula o ângulo de cada perna para o pé de apoio ficar parado no chão enquanto o corpo anda (a outra perna volta para a frente com o joelho dobrado). O `empurrar` usa isso, e a revisão da cena mede quanto o pé escorrega (máx. 2,5 px por quadro).
- **Cena modelo:** `CenaTeste.tsx` (15 s, Ivou e Davi) junta empurrar, aparecer, telecinese, chutar, soco, esquiva e uma caixa que cai do céu. A bola rola da tampa inclinada e para no bico do pé, porque a velocidade é calculada para isso. O chute leva a bola até o punho do Davi no quadro do soco, e a devolução mira a cabeça do Ivou, por isso ele precisa se abaixar. A composição `CenaTesteRevisao` varre os 450 quadros (`REVISAO_CENA`).

**Regras e números:**
- **Quadros:** antecipação de 2 a 3 vezes o golpe, smear de 1-2 q e hold de 6 a 12 q.
- **Hit-stop a 30 fps:** leve 2-3 q, médio 4-6 e forte 7-10. O relógio da AÇÃO para, mas partículas e câmera seguem.
- **Tremor:** `tremorTela` usa trauma² com ruído (Eiserloh). As legendas ficam fora da camada que treme.
- **Squash grande** (0,7/1,3) só por 1-2 q de pico ou em superpoder. No resto, o papel não deforma mais que 3-8%.
- **Escrever de perfil:** as ações são escritas de perfil para a direita e `d: -1` espelha. Pelas convenções conferidas na folha `Sonda`:
  - `fwd*[0]` é o braço para a frente (90 = horizontal);
  - `legR > 0` é a perna para a frente e `legL > 0` a perna para trás;
  - `lean > 0` inclina para a direita da tela.
- **Animar em dois** (estilo Spider-Verse): `passo: 2` no `desenharAcao`. Só o boneco anda em 2s; os efeitos seguem em 1s.
- **Determinismo:** tudo é função do quadro, com sorteio `mulberry32` (`sorteio`) e molas e parábolas em forma fechada.
- **Conferência:** folha `BonecosAcoesPlus` (7 quadros de cada ação) e vídeo `BonecosAcoesPlusDemo`.

## Lutas, armas e poderes (`luta.ts`, `armas.ts`, `efeitosLuta.ts`, `cameraLuta.ts`)
Pesquisa: `reports/Lutas e poderes de anime.md` (notas em `research_notes/Lutas e poderes de anime/`). Só técnica: nada de
nome, personagem ou visual de anime. Os lutadores são os personagens do canal.

**Força decide tudo junto** (`FORCA`): leve = hit-stop 3 q, trauma 0,2, recuo 6 cm, reação leve; médio = 5 q, 0,4, 30 cm,
reação média; pesado = 8 q, 1 quadro de impacto, 0,7, lançado; final = 12 q, 3 quadros de impacto, 1,0, lançado.
O hit-stop congela OS DOIS (acerto e bloqueio igual); projétil congela só a vítima. A reação começa no contato.

| Grupo | Ações (todas olhando para a direita; `d = -1` espelha) |
|---|---|
| Golpes | `guarda` (loop), `jab`, `direto`, `uppercut({ avanco })`, `chuteGiratorio`, `voadora({ dist })`, `investida({ dist })` |
| Defesa | `bloqueio({ chega, forca })` (congela e DEPOIS desliza), `esquivaTras`, `esquivaBaixo({ segura })` |
| Reações | `reacaoLeve`, `reacaoMedia`, `lancado({ dist, alt, caido })` (parábola, squash, quique, fica caído, levanta) |
| Armas | `corteDuasMaos` (com giro do pulso `fx.punho`), `estocada`, `tiroPistola` (+ `quadrosTiro`), `tiroRifle`, `bloqueioEscudo`, `lancarDisco` |
| Voo de combate | `guardaAerea`, `investidaAerea` (cone de vapor), `socoAereo` (força vem da torção, sem chão), `mergulho` (cratera) |
| Poderes | `carregarPoder` (6 etapas), `disparoFeixe` (um braço esticado, a outra mão no pulso, pés deslizam no recuo), `lancarOrbe`, `powerUp` |
| Habilidade nova | `estaloEstelar` + `bolhaCavitacao`: o estalo cria uma bolha que implode com clarão (ciência: camarão-pistola). Aviso igual sempre: dedos brilham 8 q antes |
| Partitura | `emSequencia(nome, [ações])` (combo), `semPausa` (hit-stop global), `errando` (golpe que erra: sem impacto) |

**Armas** (`armas.ts`, todas inventadas): `laminaLuz`, `laminaCurva`, `bastaoPulso`, `lancaIons`, `pistolaRaio`, `rifleFeixe`,
`escudoHex`, `manoplaPulso`, `discoVolta` (+ `discoNoAr`). `desenharArma(g, tipo, info, k, { mao, pele, cor, f, tiro, giro })`
desenha A PARTIR DAS MÃOS do boneco, então a pegada sai certa por construção:
- lâmina: a mão da frente junto à guarda, a de trás perto do pomo, lâmina para o lado do polegar e girando com `fx.punho`
  (0 na guarda, ~75 no fim do corte: a lâmina segue o antebraço);
- bastão e lança: o cabo passa PELAS DUAS PALMAS (mãos afastadas 0,18-0,85 m; a da frente guia, a de trás empurra);
- pistola: cano no eixo do antebraço, no tiro a ponta sobe 10-20°; rifle: a coronha vai sempre até o bolso do ombro;
- escudo: placa comprida ao longo do antebraço, do lado de fora; manopla: o punho inteiro dentro.
A função devolve `erros` (mão de trás fora do cabo, mãos juntas/afastadas demais, braço encolhido para o rifle).

**Efeitos** (`efeitosLuta.ts`, tudo função do quadro e com "boil" em dois): `smearArco`, `rastroCorte` (4-7 q), `estrelaAcerto`,
`quadroImpactoAnime` (inverter, silhueta, preto, branco; 1-3 q e no máximo 1-3 golpes por vídeo), `linhasFoco`, `explosao`
(clarão 1-2 q, onda de choque ANTES do fogo, tamanho máximo em 4-5 q, o miolo se desfaz por buracos e não encolhe,
fumaça em 2 ondas, destroços em cubos), `cratera` (fica), `raioEletrico` (ciclo 2-1-3 q), `feixe` (halo, cor, miolo branco,
espiral, tampa na mão, anel na ponta), `cargaParticulas` (sugadas para a mão), `auraChama` (labaredas + anel sólido no chão),
`orbeEnergia`, `coneVapor`, `bolhaCavitacao`. Em `desenharAcao`, `semAura` / `semRaio` desligam a aura e o raio antigos.

**Câmera** (`cameraLuta.ts`): `PLANOS` (aberto, encarada, contra-plongée, holandês, whip pan, crash zoom, follow, inserto),
`camChaves`, `camDupla` (segue os dois e afasta quando se separam), `tranco` (vai NA DIREÇÃO do golpe), `tremorLuta`
(trauma + tranco), `crashZoom`, `borraoPan`, `emDois` (boneco em dois, câmera em um), `aplicarCam`.

**Modelo de cena: `LutaTeste.tsx`** (20 s). A luta é uma PARTITURA (`PARTITURA`: quem, ação, início no tempo de luta)
mais a lista `GOLPES` (contato, força, direção, quadros de impacto). `tempoLuta(f)` tira os hit-stops do relógio. O x de
cada lutador soma o deslocamento das ações anteriores. Estrutura: aberto -> troca (investida x bloqueio, direto x bloqueio,
chute x esquiva) -> golpe pesado (gancho, impacto, lançado, câmera segue o voo) -> respiro -> power-up (contra-plongée) ->
feixe x escudo -> habilidade nova (inserto na mão) -> choque final (punhos se encontram no meio, 3 quadros de impacto,
fundo escurece, explosão enorme, cratera que fica) -> silêncio e pergunta. `LutaTesteRevisao` confere: golpe dentro do
corpo do outro (ou punhos se encontrando), ninguém cortado na tela (fora dos planos solo), ninguém dentro do outro.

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

### Girar, pegar objeto e ver de todos os lados (anatomia ligada)
`turn` de -2 a 2 (0 frente, ±1 de lado, ±2 de costas). Pose comum de lado sai em 3/4; para perfil de verdade, `perfil: true`. Os olhos têm sempre o mesmo tamanho. Objetos da lista `SEGURA` ficam dentro da mão. Página para conferir: `projeto/estudio-de-poses/index.html`, montada com `estudioDePoses.ts` (o comando está no topo do arquivo).

### Segurar, pegar e colocar (anatomia ligada)
- Só pôr `propR: "xicara"` já dá a pegada e a postura certas (tabela `PEGADAS`, 16 objetos, em `pegadas.ts`). Objeto novo entra lá primeiro.
- `pegarColocar(f, { prop, de, para, segura, peso })` (`pegar.ts`) devolve a pose de cada quadro. Não alcança o chão: abaixar antes.
- Personagem mulher: `mulher: "adulta"` ou `"jovem"` (só o rosto, para menina e adolescente).
- Teste: `Pegar2D`. Guia: `projeto/pesquisas/Como segurar objetos.md`.

### Coordenação, figurantes e cabelo que gira (anatomia ligada)
- `coordenar(base, marcas, f)` (`coordenacao.ts`): poses em sequência com olho, cabeça, corpo, ombro, cotovelo e mão em tempos diferentes. Preferir a `misturaPose` em cena nova.
- `figurante(f, { seed, jeito, eventos, apertado })` (`figurantes.ts`): tiques e reações sozinhos. `apertado` quando há gente dos lados.
- `giroCab`: a cabeça gira separada do corpo. `maoR: { em: "nariz", ponta: 74 }`: a ponta do dedo encosta.
- `cabelo3d.ts`: cabelo preso à cabeça em qualquer giro. Corte novo entra lá.
- Teste: `Coordenacao2D`. Guia: `projeto/pesquisas/Coordenação motora e figurantes.md`.
