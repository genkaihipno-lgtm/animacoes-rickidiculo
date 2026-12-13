---
name: "desenho-animado"
description: "Faz shorts verticais animados em 2D (bonecos chapados num mundo 3D) ou 3D (bonecos 3D com volume), com three.js + Remotion. Use para 'desenho animado', 'short animado nesse estilo' ou 'usa a skill de desenho animado'."
---

# Desenho animado 2D/3D (three.js + Remotion)

Fonte: https://github.com/davixavier-coder/Animated-23D-Xavier (licença MIT). Os templates, scripts e referências citados abaixo moram nesse repositório, não neste arquivo.

## Antes de tudo: pegar os arquivos
1. Clone o repositório (o proxy de git da sessão serve leitura anônima de repositórios públicos):
   `GIT_LFS_SKIP_SMUDGE=1 git clone --depth 1 https://github.com/davixavier-coder/animated-23d-xavier <pasta>`
2. O projeto precisa de `npm install` (Remotion, three.js). Se o npm estiver bloqueado pela rede da sessão, avise o usuário que ele pode liberar instalação de pacotes nas configurações de rede (vale para um chat novo) ou rodar a skill no Claude Code no computador dele. Não finja que renderizou.
3. Confira Node, ffmpeg e Google Chrome.

## Preferências do usuário (valem por cima das regras padrão da skill)
- Legendas animadas SÃO usadas (1-3 palavras, amarelo/vermelho), sempre entre 10% e 62% da altura da tela, fora da área do nome/descrição e dos ícones do TikTok.
- Mixagem: voz clara e em destaque (~10 dB acima do fundo), música com ducking, final em -14 LUFS / -1,5 dBTP.
- Assinatura "@Rickidiculo" discreta (~40% de opacidade) em todo vídeo.
- Sempre entregar capa, descrição sem spoiler e no máximo 5 hashtags.
- Narração: ElevenLabs, voz "Mário - Excited, Constant and Cheerful". Antes de produzir, ver o que falta e perguntar.
- Antes de todo vídeo, perguntar o tipo de animação com o tempo de cada um: estilo simples das partes 1-5 (5-10 min),
  mapa 3D (~1-2 h), 2D em mundo 3D (~2-3 h), 3D completo (~4-6 h). Isso substitui a pergunta só "2D ou 3D" abaixo.
- Desfoque de fundo só em close e over-the-shoulder; planos abertos nítidos (ele reclamou de desfoque em tudo).

## Bonecos de papel recortado (padrão do "2D em mundo 3D" deste canal)
O boneco é o `paperHuman` (`projeto/estudio/src/videos/microondas/paper.ts`) e a biblioteca é `projeto/estudio/src/bonecos/` (ver LEIAME). Tudo nela é opcional: personagens antigos não mudam.
- **Atuação**: poses, ações, vida, andar, IK, molas e boca automática (ver a skill principios-animacao, seção 0).
- **Expressões**: 60 no catálogo (`PaperPose.face`), com intensidade 0,6-0,8 em fala calma e 1,3-1,5 na piada; símbolos de mangá (suor, veia, lâmpada, "?", corações, estrelas, rosto vermelho/pálido).
- **Aparências** (`PaperLook`): `corpo` (magro, robusto, alto, baixo, gordo, musculoso, gestante), `idade` (crianca, pre, adolescente, idoso), 12 tons `PELES` (use `blushCol`/`lip` do mesmo tom), 16 cabelos novos (blackPower, crespoCurto, afroPuff, cacheado, boxBraids, nago, dreads, rabo, coqueAlto, lisoLongo, chanel, franja, degrade, moicano, raspado, calvicie), `barba`, `sobrancelha`, `pele` (sardas, vitiligo, rugas, curativo, pinta), `chapeu` (bone, boneTras, touca, turbante, lenco, rolos, chapeuPalha, capacete, chapeuCouro), `oculos`, `brinco`, `fone`, `estampa` (listras, xadrez, floral, poa, chita, camuflado, degrade), `time` (escudo genérico, nunca de time real), `moletom`, `vestido`, `avental`, `jaleco`, `colete`, `mochila`, `mochilaTermica`, `pochete`, `corrente`, `cracha`, `relogio`, `tatuagem`, `bengala`, `capuz` (capuz levantado), `calcado` e `material` (papel, cartolina, feltro, papelao, colagem, giz).
- **Anatomia**: as poses da biblioteca já usam o braço 3D (`anat`); mão no rosto, queixo, quadril, cabeça etc. por `maoL/maoR: { em }`. Rodar `checarAnatomia` nas poses novas.
- **Objetos na mão**: `PaperPose.propR = "celular"` (com `luzTela: 1`), xicara, copo, garrafa, livro, sacola, chaves, caneta, microfone, folha, pao, moeda, guardaChuva, controle, lupa, vassoura. Sentar: `sentado: 1` (banco da cena embaixo do quadril). Rabo balançando: `cabeloAuto`.
- **Ações plus** (`src/bonecos/acoesPlus.ts`, 37 ações): pular/cair pela física, correr de desenho, derrapar, subir, empurrar, carregar, arremessar, chutar, tropeçar e levantar, banana, dançar no BPM, nadar, dormir, comer, abraçar, briga de nuvem; voar, decolar, pairar, pouso de herói, supervelocidade, telecinese, soco com hit-stop, teleporte, invisível, raio, crescer/encolher, congelar o tempo. `desenharAcao` desenha boneco + efeitos; aplique `tremorDaAcao` na câmera e legendas fora do tremor. Objeto na mão, no pé ou na caixa: prenda nos pontos medidos (`info.palmas`/`dedos`/`pontasPe`) com os adereços de `aderecos.ts`, e use `medirAcao` para pôr o objeto onde a mão ou o pé VAI estar. Nunca em posição fixa; confira a folha de revisão de contato.
- **Lutas, armas e poderes** (`src/bonecos/luta.ts`, `armas.ts`, `efeitosLuta.ts`, `cameraLuta.ts`; pesquisa `reports/Lutas e poderes de anime.md`): monte a luta como PARTITURA (quem, ação, início) com hit-stop global que congela os dois; a força (`FORCA`) decide hit-stop, quadro de impacto, tremor e reação. Estrutura: batida (15-30 q) -> troca de 2-4 batidas -> respiro -> escalada -> finalização (45-90 q, a maior antecipação, 1-2 s de silêncio depois). Armas só com `desenharArma` (presa às mãos; revisão de pegada). Golpe que erra usa `errando`. Bonecos em dois, câmera em um; tranco na direção do golpe; a câmera segue quem voa (nunca cortar). O estrago fica no mundo (cratera, marca). Modelo: `LutaTeste` + `LutaTesteRevisao` (rodar e zerar os erros). Só técnica: nunca nome, personagem ou visual copiado de anime; o público é geral (golpe estilizado, sem sangue).
- **Lutas de ficção científica** (`projeto/referencias/LUTAS-SCIFI-REF5.md`, estudo quadro a quadro com receitas a 30 fps): leia antes de qualquer luta sci-fi. Essencial: rajadas de planos de 0,5-0,9 s separadas por calma; raio sai na largura total depois de 1 q de estrela; cenário vazio e parado por ~8 q antes do impacto; explosão abre por dentro; escudo nasce no ponto do acerto; luz do golpe pinta boneco e cenário; estrago fica em todos os planos; cada troca muda a regra e a luta se vence entendendo a regra. A seção 9 lista o que ainda falta na biblioteca. **Já construído:** `src/bonecos/efeitosScifi.ts` (luz do golpe, disparo, explosão por dentro, escudo com bateria, raio contra raio, atravessar, teleporte, portal, corte atrasado e outros) e a cena-modelo `src/bonecos/lutaScifiCena.ts` + `LutaScifi.tsx` (mundo 3D + bonecos com a mesma câmera; use `enquadrar()` com a câmera a 50-65° da linha da luta e `acenderGolpe()` para o golpe pintar o mundo).
- **Boneco nunca parado** (`src/bonecos/fluido.ts`, regra do dono de 12/12/2026): nada de uma pose por plano. Cada plano tem atuação de corpo inteiro com 4 a 12 poses (preparar → ação → passar do ponto → acomodar) e passa por `acaoViva` (molas por parte do corpo, respiração, troca de peso) e `entortar` (coluna em curva). Na luta, boneco em todos os quadros (passo 1). Confira com quadros SEGUIDOS lado a lado (modelo: composição `LutaScifiMovimento`).
- **Boneco 2.5D: SÓ em cena de luta** (decisão do dono, 13/12/2026; não perguntar de novo). No resto do episódio, o boneco normal de papel recortado. Boneco em `src/bonecos/papel25.ts` (papel com esqueleto 3D: gira 360°, câmera em volta, golpe cresce na direção da lente); prontos só o Ivou e o Davi. Ações antigas passam pela ponte `src/bonecos/ponte25.ts` (`traduz`), e as poses que só o 2.5D faz vão em `p25`. Modelo: composição `Luta25` (`lutaScifiCena.ts`, `MODO.v25`). Câmera: dois lutadores em 9:16 entre 56° e 72° da linha da luta; nos giros, passar por trás de quem desvia; conferir se ninguém tapa ninguém. Ivou não joga a cabeça para trás (parece careca). Receitas completas: `projeto/teste-boneco-25d/LEIAME.md` e `projeto/teste-luta-scifi/LEIAME.md`.
- **Demonstrações** (`src/demos/`, ver LEIAME): aposta 1/2/3 com contagem → montagem → tensão (holofote, silêncio) → resultado (estalo, opção certa verde, reação) → replay em câmera lenta com lupa e contador → explicação em 1 frase com setas 3D. Texto nunca por cima da demo; analogia ganha selo "UM JEITO DE IMAGINAR". Modelo: composição `DemoCasimir`.
- **Representação**: sortear pele e cabelo sem olhar o papel do personagem (`sortearAparencia(seed)`); mesmas formas de lábio, nariz e olho em todos os tons; corrente, boné, chinelo e camisa de time são estilo, não sinal de ameaça; turbante, guias e terço com respeito; arquétipos cômicos zombam da atitude, não de origem ou classe.
- **Cor**: pele clara precisa de sombra quente (já feito em `sombraDe` no `papel.ts`); conferir a pele sob a luz do mundo 3D.

## PRIMEIRA COISA: pergunte se é 2D ou 3D
Antes de qualquer outra coisa (instalação, roteiro, cena), pergunte ao usuário, numa pergunta só:

> Você quer o desenho em **2D** (bonecos chapados, tipo figurinha, num mundo 3D, como a Torre de Pisa) ou em **3D**
> (bonecos 3D de verdade, com volume, luz, sombra e a câmera girando em volta deles, como o Santos Dumont)?

- **2D** → siga o passo a passo abaixo partindo de `templates/pisa/` (ou `templates/bridge/`).
- **3D** → siga o mesmo passo a passo, mas parta de `templates/dumont3d/` e leia a seção **"Modo 3D"** no fim deste
  arquivo antes de mexer nos bonecos e na câmera.
- Se a pessoa já disse no pedido ("com bonecos em 3D", "em 2D"), não pergunte de novo: use o que ela pediu.

Exemplos prontos:
- **A Torre de Pisa** (`templates/pisa/`, composição `PisaShort`, 1080x1920, 30 fps): 12,6 s na voz do narrador, 6 cenas.
- **A ponte** (`templates/bridge/`, composição `BridgeShort`): 67 s, o primeiro exemplo do estilo.
- **O Santos Dumont em 3D** (`templates/dumont3d/`, composição `Dumont3D`): ~20 s, bonecos 3D, aeroporto de Guarulhos →
  Paris 1906 → de volta ao balcão. Fotos em `references/3d/`.
- Estudo do estilo: `references/` (STYLE_BIBLE.md, reports/*.md, frames/, sheets/).

As referências são material de estudo.
- Nunca publique nem envie os vídeos de referência.
- Nunca copie roteiro, bonecos ou cenas deles. História, bonecos e voz são sempre do usuário.
- Nunca diga o nome do canal de referência na narração ou na descrição.

Regras padrão da skill (as preferências do usuário acima mandam quando divergirem):
- Sem legenda nem etiqueta dentro do desenho.
- Português do Brasil.
- Voz num tom só, firme e rápida.
- Piadas são fatos reais pesquisados.
- Mixagem: música +3 dB, efeitos -6 dB, voz intocada.
- Final vertical 2K: 1440x2560 (`--scale 1.3333`).
- Salvar depois de cada etapa.

## Instalação do projeto
1. Crie o projeto: copie `templates/projeto/` para uma pasta nova, depois `templates/pisa/`, `templates/bridge/` e
   `templates/dumont3d/` para `src/videos/pisa/`, `src/videos/bridge/` e `src/videos/dumont3d/` dela, e rode
   `npm install`. (O 3D usa o contorno, a lente e a cor de `src/videos/pisa/`, então a pasta da Pisa precisa existir.)
2. Confira que o Node, o ffmpeg e o Google Chrome estão instalados.

## Passo a passo
1. **Tema e fatos.** Uma história verdadeira e surpreendente, com causa e efeito físicos (precisa ser visual), e uma
   comparação do dia a dia que explique.
   - Escreva os fatos com a fonte no topo de `SCRIPT.md`. Confira cada data e número antes de escrever.
   - Se o usuário ainda não tem tema (e não é continuação da série), ofereça exatamente 10 ideias numeradas numa resposta
     só e peça o número (ou "mais"). Cada ideia: título curioso (5-8 palavras); frase-gancho (um paradoxo dito como
     fato); a virada final numa linha; os 2-3 grandes momentos visuais; e se é história documentada, versão disputada ou
     lenda. Misture épocas e temas (antiguidade, medieval, 1800, moderno, ciência, animais, invenções, desastres, leis
     estranhas, acidentes de sorte). Confira na web antes de oferecer algo como verdade; lenda viral é "diz a lenda".
     Sem gente viva real como alvo da piada, nada gráfico, nada político.
2. **Roteiro** (~3,7 palavras/s). Fórmula das batidas:
   - **Gancho:** o fato absurdo numa frase.
   - **Cenário:** ano, lugar, orgulho.
   - **Ação:** a coisa vai subindo em três ou quatro batidas, cada uma um pouco maior.
   - **O estalo:** o momento em que dá errado.
   - **Linha dupla seca:** "Por sorte… / Por azar…".
   - **Explicação:** uma ideia física através de uma comparação do dia a dia, começando com "Sabe por quê?".
   - **Consequência** e **virada final**.
   - Nunca descreva o que a pessoa já está vendo.
   - Curto também funciona: a Torre de Pisa tem 5 frases e 12,6 s.
3. **Voz.** Grave ou gere `voice.wav` e tire o tempo de cada palavra (`words.json`, qualquer transcrição com tempo por
   palavra). Corrija os tempos à mão. Tudo é sincronizado no words.json.
4. **Plano das cenas** em `story.ts`: copie `templates/pisa/` (ou `templates/bridge/`) para `src/videos/<nome>/`,
   registre a composição nova em `src/Root.tsx` e renomeie.
   - `TOTAL`: duração em quadros. Os tempos das palavras (`T_SINK`, `T_WAR`… na Pisa) ficam no topo.
   - `SHOTS`: id, quadros a/b, luz day/golden, modo da multidão.
   - `XFADE`: fusões nas trocas de lugar/tempo. `FLASH_AT`: um flash branco depois do gancho.
   - `CAMS`: chaves por cena `{f, dur?, cut?, s: f => {pos, look, fov, roll}}`.
   - `KICKS`: tremidas de impacto. `DOF`/`dofAt`: desfoque por batida. `FOREGROUND`: objetos em primeiro plano.
   - Toda reação visual cai 0-3 quadros antes da palavra dela.
   - Virada final: a música para, entra um impacto grave e a câmera avança com uma rolagem leve. O efeito físico da
     última cena cai em cima da última palavra. Salto de tempo: flash branco de ~6 quadros.
5. **Mundo.**
   - `lights.ts`: luzes e paleta do céu/rio/nuvens por luz.
   - `shade.ts`: sombreado em dois tons e `untone()`.
   - `build.ts`: cidade, casas e objetos (kit Kenney CC0 opcional, recolorido), tirando tudo que bloqueia uma câmera.
   - `paint.ts`: texturas pintadas em Canvas2D, com as emendas pintadas como tons escuros.
   - `world.ts`: céu em shader, névoa = cor do horizonte, rio, pose por quadro, sol fixo por cena e relativo à câmera.
     Na Pisa, a torre é feita andar por andar (`FLOOR_H`, `poseTower`): ela afunda, inclina e fica curva (`CURVE`).
6. **Bonecos.**
   - `toon.ts`: a API de desenho `Pen` em Canvas2D, tela 600x1000, sola em y = 975, cabeça de feijão, braços de palito,
     contorno ameixa de espessura variável, biblioteca de rostos.
   - `cast.ts`: cartões virados pra câmera, multidões, cartões de efeito, piscadas, caminhada. Todos na camada `NOINK`.
   - `cardshade.ts`: os cartões recebem a luz da cena, sem emissão.
7. **Acabamento** (`Pisa.tsx`/`Bridge.tsx` + `ink.ts` + `lensblur.ts` + `grade.ts`).
   - Ordem: contorno → lente pré → lente principal → bloom → tone map NEUTRAL → cor (MSAA 4).
   - Todo parâmetro em pixel escala com a altura de saída / 1920.
   - Use o `EffectComposer` do próprio `postprocessing` montado à mão (veja "Consertos"), nunca o `<EffectComposer>` do
     `@react-three/postprocessing`.
8. **Som** (`templates/audio/`: timeline.py, sfx_gen.py, sfx.py, music.py, instruments.py, dsp.py, mix.py).
   - Tabela de eventos → efeitos sintetizados + trilha original abaixando sob a voz.
   - Saída: mix.wav (48 kHz, duração exata), stems e cues.md.
   - Trave os tempos da imagem antes de fazer o som. Mudou o tempo depois, refaça o som.
9. **Conferência do visual.** `node scripts/bridge-stills.mjs out/<nome>/x_ 100,400 0.5` (use `COMP=<Composição>`).
   - Compare lado a lado com os quadros de referência: `python scripts/sbs_sheet.py out.jpg --ours ... --ref ...`.
   - Confira foto por foto: câmera dentro de parede, boneco cortado na borda, boneco sumido, cor errada.
10. **Render final.**
    - `npx remotion render src/index.ts <Comp> out/<nome>/video.mp4 --codec h264 --crf 16 --scale 1.3333 --gl=angle`
    - Junte o som com `-map 0:v:0 -map 1:a:0` (o Remotion grava uma faixa de áudio muda).
    - QA: `python scripts/short_qa.py final.mp4 out/<nome>/qa shots.json` procura quadro preto, branco, congelado e pulo,
      além do volume e das folhas.
11. **Entrega.** Mande o mp4 final e anote o que foi feito.

## Consertos (o que deu errado no vídeo da Torre de Pisa e como resolver)
- **Vídeo todo em branco, só o céu.** Com React 19 + @react-three/fiber 9, o `<EffectComposer>` do
  `@react-three/postprocessing` 3.x não desenha nada. Diagnóstico: um cubo vermelho sem efeitos aparece, e a cidade
  aparece com `--props='{"nopost":true}'`. Conserto (já em `templates/pisa/Pisa.tsx` e `templates/bridge/Bridge.tsx`):
  montar o composer à mão com `new EffectComposer(gl, { multisampling: 4, frameBufferType: HalfFloatType })`,
  `RenderPass` + passes de contorno/lente/bloom/cor, e renderizar em `useFrame(..., 1)`. Também `alpha: false` no `gl`
  do ThreeCanvas.
- **Os bonecos sumiram.** Andar com a câmera em direção a um ponto distante faz ela passar dos bonecos da frente. Nas
  esperas, use zoom de lente (mexer no fov) em vez de andar com a câmera (`dolly()` em story.ts da Pisa) e deixe a câmera
  e a multidão mais para trás.
- **A torre não parecia torta.** A inclinação real (~4°) some no vídeo. Exagere de propósito, como desenho animado faz.
- **Pé cortado embaixo.** Abaixe o ponto que a câmera olha (`look` y) até os pés entrarem no quadro.
- **Downloads bloqueados do kit Kenney.** O carregamento é opcional: sem ele, faça árvores simples em código.
- **Mac:** renderize com `TMPDIR=<pasta com espaço>`, o Chrome do sistema (`--browser-executable`) e `--gl=angle`.

## Valores do visual (todos em `templates/`)
Comece todo desenho novo de `templates/pisa/` ou `templates/bridge/`: o visual mora nestes valores e a história mora em
story.ts, no layout do build.ts/world.ts e nos papéis do cast.ts.
- **Luzes** (`lights.ts`, sol relativo à câmera e fixo por cena):
  - dia: az 75 / el 48, luz [1.58,1.5,1.33], sombra [.30,.29,.36], lift [.05,.06,.11] (tom frio SÓ na sombra), céu
    #3e7fd2 no alto → #b8d0ec no horizonte, névoa = horizonte, 25→300 m, uSat 1.08, ~15 % de névoa azul depois de 60 m.
  - golden: az 6 / el 7 (sol baixo de contraluz), luz pra #FFB36B ×1.5, sombra azul-violeta (fachada ≈ #444380), céu
    #ffc47c → #8a6f8a, névoa pêssego só depois de 50 m, disco do sol #ffcf9e + bloom.
- **Cores dos materiais** (`paint.ts`/`build.ts`): casas tijolo/creme/ocre/terracota apagados com rodapé, cornija,
  peitoris, chaminé; alturas 7 / 8,4 / 9,8 m; pedra cinza/bege quente (saturação −35 %); madeira ocre com emendas quase
  pretas; ferro escuro e dessaturado. Nunca amarelo-limão, nunca rosto lilás.
- **Contorno** (`ink.ts`): #030303, 5,1 px perto (6 m) → 3,3 px longe (90 m) em 1080x1920, dobras ×0,8 a partir de 35°,
  saltos de profundidade a partir de 1 %; os bonecos ficam na camada `NOINK` (têm o próprio contorno ameixa).
- **Lente** (`lensblur.ts` + `dofAt`): cInf em px a 1080: closes 12-16, planos médios 10-12, parque 7, golden 5,
  abertos/aéreos 0. Foco nos olhos da fileira da frente.
- **Acabamento:** bloom (thr 1.0, int .5, 6 níveis, raio .6) → tone map NEUTRAL → cor; MSAA 4. Granulação desligada.
- **Bonecos:** cabeça h/w .94, contorno ameixa #241726, olhos .26 W de distância, sem blush, 14 expressões; adultos com
  3,5 cabeças de altura; balanço da caminhada 5 %, inclinação 1-7°, passo de 0,8 m; piscadas a cada 0,5-2,3 s; sombra de
  contato ~.5 sob os pés.
- **Câmera:** corta nos saltos grandes, desliza 18-40 quadros (smootherstep), toda espera avança devagar (nenhuma parada
  ≥ 4 quadros), tremida que troca de lado a cada quadro e some em 7 quadros nos impactos, rolagens de 4-4,6°.

## Metas medidas na referência (detalhes em references/reports/)
- **Contorno:** ~3 px a 1080 de largura, quase preto #0b0a0c, quase constante com a distância. Só silhuetas, saltos de
  profundidade e dobras. Bonecos nunca recebem o contorno do mundo; o deles é ameixa #201628-#2f1d28.
- **Cor:** luminância mediana de dia ~.57, sem pretos esmagados (p5 ~.23), croma C* p90 ~55, céu #5e93d9.
  Golden: horizonte pêssego #ffd08a, sombras azul-violeta (nunca marrom), sol de contraluz.
- **Profundidade:** desfoque em ~1/3 do tempo (closes e planos médios), névoa = cor do horizonte, bloom só em emissivos.
- **Câmera:** cortes secos só nos saltos grandes; toda espera avança 0,15-0,35 %/quadro; sem câmera na mão.
- **Bonecos:** ~3,5 cabeças de altura, pernas 1,4 cabeça, braços finos, cabeça de feijão, rostos com brilho ~.93.

## Igualar o visual a uma referência
1. **Meça a referência primeiro.** Um relatório por tema (movimento, profundidade, textura, bonecos, luz, contorno, cor),
   com números e não adjetivos, em `references/reports/<tema>.md`.
2. **Uma cópia por dono.** Cada agente cuida dos próprios arquivos numa cópia do projeto (câmera: story.ts; mundo:
   world.ts/lights.ts/shade.ts/grade.ts; materiais: paint.ts/build.ts; bonecos: toon.ts/cast.ts/cardshade.ts; acabamento:
   ink.ts/Pisa.tsx/lensblur.ts). Quando usar vários agentes, divida os arquivos, não só as tarefas.
3. **Junte** com `python scripts/bridge_merge.py`, rode `npx tsc --noEmit` e sincronize todas as cópias.
4. **Confira** com um agente novo: folhas lado a lado, nota de 0 a 10 por área e uma lista numerada de correções.

## Série do Davi (parte 6 feita assim; projeto em src/videos/davi6/)
- Davi no toon.ts: `curly` (cachos sobre o cabelo), `shorts` (bermuda; pernas na cor da pele), `gold` (olhos dourados),
  chinelo verde em `boots`. Professor: `glasses`, `tie`. Props novos: `magnifier`, `badge`, `type` (digitando).
  Cachos já corrigidos (corte do cabelo 0.3 e cachos acima de hc - 0.62·H.b): não cobrem mais as sobrancelhas.
- Vários cenários num mundo só (quarto x=0, "modo quântico" x=1000, mapa x=2000, laboratório x=3000), com névoa e
  fundo trocados por cenário em `update()`; legendas, etiquetas e @Rickidiculo num overlay React (fonte Anton em public/).
- Tempos e legendas vêm do timing.json gerado a partir da narração já corrigida (corte de pausas só onde há silêncio real).

## Linguagem de edição de referência (série viral 3D low-poly cartoon, analisada quadro a quadro)
O estilo: corpo e mundo 3D low-poly com sombreado suave de 2 tons e cores chapadas, rosto 2D desenhado na cabeça,
efeitos 2D por cima (estilhaço, impact frame, linhas de velocidade, rótulos). Detalhes em /home/claude/ref/ANALISE.md.
- **Montagem:** um plano a cada 1,3-1,6 s (55-87 planos em 90-116 s). Nunca 2 planos iguais seguidos: aberto → médio →
  close → insert (pé, objeto) → macro de textura. Corte na ação (o golpe começa num plano e termina no outro).
- **Câmera:** sempre em movimento (só ~2 % dos quadros parados): push-in lento nas esperas, travelling lateral em quem
  corre/voa, órbita na transformação, contra-plongée em gigante, plongée em grupo, POV, close extremo no olho.
- **Receita do impacto:** 15-25 qd de aproximação em câmera lenta com rastro → 1-5 qd de estilhaço branco radial →
  2-4 qd chapados em 2 cores (fundo ciano/lilás, silhuetas pretas, linhas radiais, estrela no ponto do golpe) → corte
  para a consequência com detritos e tremida.
- **Cor:** noite azul-índigo (~75-85 % dos pixels) + práticos laranja (postes, janelas); pretos levantados (p5 ~0,11,
  mediana ~0,22); cada poder tem uma cor própria (cor nova = ameaça nova); tempo parado = mundo dessaturado e só o
  poder colorido; pôr do sol quente no fim da rua e interior quente como respiro; flashback em teal suave.
- **Profundidade:** desfoque forte só em close e over-the-shoulder (ombro borrado em 1º plano); gigante desfocado
  atrás do personagem dá escala; planos abertos legíveis.
- **Explicação visual:** toda regra física vira imagem dentro da cena (raio-x, radar, caixas de wireframe "1 t" vs "8 t",
  "35 mil N" com elefante translúcido) e analogias em mini-cenas de 3-4 s fora do mundo com rótulos pequenos amarelos.
- **Relógio visual recorrente:** um plano-medidor (ex.: barra esvaziando) que volta 2-3 vezes e paga no clímax.
- **Som:** narração desde o quadro 1, sem pausa > 1 s; whoosh/impacto em quase todo corte (~0,8/s); trilha com grave
  forte, ~90 BPM sob a voz e 130-150 BPM na ação; corta a trilha um instante antes da batida grande; drone grave em
  momento suspenso. Pode haver blocos de ação só com música e SFX entre blocos narrados.
- Legendas: a referência põe muitas a 75 % da altura; o usuário NÃO quer: manter 10-62 %.
- Nunca copiar personagens, nomes, marca ou entidades estilo anime da referência; só as técnicas.

## Render longo (sem GPU)
- Com desfoque em quase todo plano: ~3,5-4 s por quadro (89 s ≈ 3 h). Sem desfoque (só nos closes): ~1,6-2 s por
  quadro (89 s ≈ 1h30). Avise o usuário antes.
- Para revisar enquadramento, gere fotos em 0,3 de escala de 3 momentos por plano (`scripts/st.mjs` com o bundle) e
  monte uma folha; corrija e refaça só essas fotos antes do render completo.
- Faça um bundle só (`scripts/chunk.mjs bundle`) e renderize em blocos de ~130 quadros (`chunk.mjs render a b`), cada
  bloco num mp4; junte com concat. Um comando em segundo plano morre em 2 h: o script pula blocos já prontos, então é só
  relançar. Confira o número de quadros de cada bloco com ffprobe antes de juntar.
- Para corrigir um plano depois, renderize só os quadros dele e emende com trim/concat no ffmpeg (reencode crf 16).

## Armadilhas
- Cenário pensado em largura: objetos saem pelas bordas no 9:16. Antes do render, confira cada plano pela meia largura
  visível (d·tan(vfov/2)·0,5625) e afaste a câmera ou aproxime os objetos do centro.
- Câmera olhando para +z: a direita da tela é -x. Medidores, setas e textos 3D ficam espelhados se você pensar em x.
- O Pool guarda o desenho pela `key`: um cartão de texto que muda (contador, porcentagem) precisa do valor dentro da
  key, senão fica parado no primeiro valor.
- Uma câmera de pan entre dois objetos pode mostrar o vazio no meio: aproxime os objetos ou recue a câmera.
- Legenda em cima do rosto num close: mova a legenda daquele plano para ~30 % da altura.
- Materiais do kit Kenney vêm verde-azulados: recolora pelo nome do material.
- Câmera dentro de casa: o filtro de linha de visão remove o que bloqueia a câmera.
- Contorno na mesma passada do desfoque é apagado: o contorno é uma passada própria, antes do desfoque.
- Parâmetros em pixel escalam com a resolução (fotos a 0,5, final a 1,333).
- **Disco:** cada render copia `public/` para a pasta temporária e não apaga. Use `TMPDIR`/`REMOTION_TMP` numa pasta com
  espaço e apague as pastas `remotion-webpack-bundle-*` antigas quando nada estiver renderizando.
- O Remotion grava áudio mudo: junte com `-map 0:v:0 -map 1:a:0`.
- Arquivos `.ts` de rascunho dentro de `out/` quebram o `tsc`: use `.txt`.
- Granulação deixa o arquivo 4x maior e vira borrão no YouTube. Deixe desligada.
- Balanço desenhado com uma corda só parece enforcamento: sempre duas cordas.
- Objeto a menos de ~2 m da lente vira mancha gigante cortada na borda.
- Placa pintada com sol de lado fica cinza e ilegível: use material sem luz na face da placa.
- Espera parada lê como congelada: toda espera precisa de um zoom lento.
- Quadro vertical é estreito: meia largura visível = d·tan(hfov/2), com hfov = 2·atan(tan(vfov/2)·0,5625). A 4 m com
  fov 40 cabem só ±0,8 m: escalone os bonecos em profundidade em vez de enfileirar lado a lado.
- Grade, corrimão ou poste cortando o rosto (câmera atrás da grade ou a ~2,5 m de altura): mude a câmera.
- Texto dentro da cena (placa, letreiro, inscrição) precisa ler certo: confira que não ficou espelhado nas fotos.

## Modo 3D (bonecos 3D de verdade)
Parta de `templates/dumont3d/` (composição `Dumont3D`). O mundo, a luz, o contorno, a lente e a cor são os mesmos do 2D
(ele importa `../pisa/ink`, `../pisa/lensblur` e `../pisa/grade`); o que muda são os bonecos e a câmera.

**Arquivos**
- `chars.ts`: os bonecos 3D.
  - `new Char(look)`: `shirt`, `skin`, `hat` (`panama`, `top`, `bowler`, `cap`, `bun`, `curly`, `hair`, `none`), `hatCol`,
    `hair`, `mustache`, `collar`, `tie`, `skirt`, `scale`.
  - Corpo de feijão inteiro na cor da roupa (sem pescoço), cabeça cor de pele com cabelo, braços e pernas de dois pedaços
    com **cotovelo e joelho que dobram**, mãozinha e sapato redondos. Rosto desenhado em canvas na frente da cabeça
    (camada `NOINK`): `smile`, `grin`, `laugh`, `shock`, `proud`, `neutral`, `cheer`, `talk` (boca mexendo com `mouth`).
  - `pose({...})` todo quadro: `walk` (fase da caminhada, com joelho dobrando e ginga), `armL/armR` (abrir pro lado),
    `fwdL/fwdR` (levantar pra frente), `elbowL/elbowR`, `lean`, `hop`, `squash`, `tilt`, `nod`, `face`, `blink`.
    Respiração e chapéu balançando já vêm prontos.
  - `hold`: grupo preso na mão direita (a mala do Santos Dumont é `suitcase()`); `roller(cor)` é mala de rodinha.
  - Sombreado em degraus pela textura `GRAD` (3 tons). Se o rosto ficar sujo/escuro, suba o tom mais escuro.
- `scene.ts`: o mundo e a história.
  - `T`: o instante de cada palavra-chave (s). `SHOTS`: cenas com quadros a/b e luz `day`/`golden`. `FLASHES`: flash
    branco nas trocas de lugar/tempo.
  - `DumontWorld.update(f)`: pose de tudo no quadro `f`. Cada cena é um `if (s.id === …)`.
  - Gestos com impulso: `gest(t0, d)` recua um pouco antes e passa do ponto depois (nada de braço de robô); `flap()`
    mexe a boca enquanto fala.
  - `KEYS`: câmera por cena `{t, pos, look, fov, roll}`, com `CUTS` para cortes secos; `camAt` desliza com smootherstep e
    treme nos impactos (`kick`).
  - `ANCH` + `warpF`: estica a coreografia pro tempo da SUA narração. Grave a voz, tire o tempo das palavras e ponha
    `[tempo na voz, tempo na coreografia]` de cada palavra-chave.
  - Dois lugares num mundo só: o aeroporto fica na origem e Paris em `x + 1000` (`PX`). Use o mesmo truque pra mudar de
    lugar sem recarregar nada.
- `Dumont.tsx`: a composição (mesma cadeia de acabamento da Torre de Pisa).

**Conferência**: `COMP=Dumont3D node scripts/bridge-stills.mjs out/<nome>/x_ 30,120,200,290,375,520 0.4`.
**Render**: `npx remotion render src/index.ts Dumont3D out/<nome>/video.mp4 --codec h264 --crf 16 --gl=angle`.

**Consertos do 3D**
- **Bonecos de manequim** (cabeça branca, braço duro): cabeça cor de pele com cabelo, corpo de feijão na cor da roupa,
  braços e pernas com cotovelo e joelho, ginga na caminhada, respiração e gestos com impulso (`gest`). Fotos em
  `references/3d/erro_manequim.jpg` e `references/3d/consertado.jpg`.
- **Câmera dentro da cabeça do personagem**: nos diálogos, faça um plano de cada um (câmera atrás e ao lado de quem
  escuta, olhando pra quem fala), nunca a câmera entre os dois. Confira a distância da câmera até cada cabeça (> 0,8 m).
- **Cenário pálido e vazio**: gente andando no fundo, cartazes coloridos, plantas; cores mais quentes.
- **Objeto antigo parecendo um monte de caixas**: construa com peças finas e pano translúcido (veja `bis14()`).
- **Figurante cruzando na frente da câmera** ou **planta tapando o plano**: tire do caminho da linha de visão.

**Personagem do canal**: crie um `Char` com o cabelo, a roupa e o jeito da pessoa (cachos = várias esferas de cabelo
sobrepostas na cabeça) e mostre de frente, de lado e de costas antes de usar na história.