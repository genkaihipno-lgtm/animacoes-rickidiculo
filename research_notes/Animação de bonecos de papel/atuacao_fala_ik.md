# Atuação ligada à fala, lip sync e IK simples para bonecos de papel recortado (2D por código, 30 fps)

Convenção: 1 quadro = 33,3 ms a 30 fps. "Fonte" = citado; "Inferências" = proposta de implementação nossa, derivada das fontes (não é número de pesquisa).

## 1. Tempo do gesto em relação à fala (fases, golpe na sílaba tônica, frequência, geração a partir do texto)

### Takeaway
O golpe (stroke) do gesto deve cair **antes ou junto** da sílaba tônica da palavra-chave, nunca depois (regra de sincronia fonológica de McNeill). Na prática: começar a preparação ~6-10 quadros antes da palavra e fazer o pico do golpe 0-3 quadros antes da sílaba tônica. Gestos de batida (beats) são os mais comuns (~metade dos gestos naturais).

### Cited Findings
- Regra de sincronia fonológica de McNeill: o golpe do gesto precede ou termina no pico silábico da fala, mas não vem depois dele — citado em [Frontiers in Psychology 2024](https://frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2024.1345906/pdf) e em [Fung & Mok, Journal of Phonetics 2018](https://www.cuhk.edu.hk/lin/people/peggy/FungMok_JPhon_2018.pdf).
- Na maioria dos casos os golpes precedem ou coincidem com a sílaba tônica de palavras semanticamente associadas — [Frontiers 2024](https://frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2024.1345906/pdf); em narrativas de crianças, golpes ocorrem com ou logo antes da sílaba tônica — [JSLHR 2022](https://pubs.asha.org/doi/pdf/10.1044/2022_JSLHR-22-00451?download=true).
- Loehr (2012): acentos tonais ficaram em média só +17 ms à frente do ápice do gesto mais próximo (i.e., ápice ≈ acento, menos de 1 quadro) — citado em [Fung & Mok 2018](https://www.cuhk.edu.hk/lin/people/peggy/FungMok_JPhon_2018.pdf) (via resumo de busca; não verifiquei no texto completo).
- Há divergência sobre a âncora: sílaba tônica inteira, pico de F0 dentro dela, ou depende do padrão métrico (ápice no fim da tônica em troqueus, no meio em iambos/monossílabos) — [Fung & Mok 2018](https://www.cuhk.edu.hk/lin/people/peggy/FungMok_JPhon_2018.pdf).
- Estudo com captura de movimento: gestos adiantados ou sincronizados facilitam a lembrança da fala (título: "Early or synchronized gestures facilitate speech recall") — [PMC11002957](https://pmc.ncbi.nlm.nih.gov/articles/PMC11002957/) (não consegui abrir o texto; só o título).
- BEAT (Cassell, Vilhjálmsson, Bickmore, SIGGRAPH 2001): recebe texto digitado e gera comportamento não verbal (mãos, braços, rosto, entonação) a partir de informação linguística e contextual, por regras tiradas da pesquisa sobre comportamento conversacional; extensível com regras novas — [MIT Media Lab, projeto BEAT](https://www.media.mit.edu/projects/beat-the-behavior-expression-animation-toolkit/overview); [PDF](https://www.media.mit.edu/gnl/publications/siggraph2001.pdf).
- Gestos de batida ("formless hand waves") respondem por cerca de 50% dos gestos que ocorrem naturalmente — [CGW 2001 sobre BEAT](https://www.cgw.com/Publications/CGW/2001/Volume-24-Issue-8-August-2001-/Its-Not-What-You-Say-But-How-You-Say-It.aspx).
- Tema/rema (Cassell et al. 1994): tema ≈ do que a frase trata; rema ≈ o que o falante acrescenta sobre o tema; o artigo dá regras de geração de gesto com base nessas duas variáveis — [CogSci 1994](https://www.media.mit.edu/gnl/publications/cogsci94.pdf).

### Inferences
- **Fases (McNeill/Kendon) em quadros a 30 fps** (proposta): preparação 6-10 q (ease-out), golpe 3-6 q (rápido, com overshoot leve), pós-golpe/hold 4-15 q (segura enquanto a palavra-chave ou frase dura), retração 8-15 q (ease-in-out) para a pose de descanso. Se o próximo gesto começa em < ~12 q, **não retrair**: emendar do hold direto na preparação do próximo (coarticulação de gestos).
- **Âncora**: `tStroke = inicioDaPalavraChave + offsetDaTônica - 2 quadros`. Sem alinhamento fonêmico, estimar a tônica do PT-BR pela regra ortográfica: acento gráfico manda; senão palavras terminadas em a/e/o(s), em, ens → paroxítona; terminadas em r, l, z, i, u, im, um, ão(s) etc. → oxítona. Converter a sílaba tônica em tempo dividindo a duração da palavra (words.json) proporcionalmente ao nº de letras por sílaba.
- **Tipos**: dêitico (apontar) para "aqui/isso/ele/lá" e quando um objeto entra em cena; icônico (forma/tamanho: "enorme", "pequeninho", "girando") quando a palavra descreve forma/movimento; metafórico (mãos em concha "a ideia", balança para "por um lado/por outro") nas viradas "Mas..."; batida (pequeno toque de mão/cabeça 2-4 q) nas palavras novas/enfatizadas restantes.
- **Frequência** (proposta, não medida): no máximo 1 gesto "grande" por frase/oração (~2-4 s) e batidas pequenas em 1 a cada 2-3 palavras de conteúdo do rema; nenhuma em artigos/preposições. Pausas > 0,6 s → mãos voltam ao descanso.
- **Anti-repetição/twinning**: escolher variante do gesto com um sorteio com semente (determinístico para Remotion) e proibir a mesma variante 2× seguidas; braço dominante faz 70-80% dos gestos; quando forem os dois braços, defasar o segundo em 2-3 q e com amplitude 60-80% do primeiro; nunca espelhar perfeitamente.

### Gaps
- Não obtive valor em ms medido do **início do golpe** antes da tônica (só a regra "antes ou junto" e o +17 ms de Loehr para ápice). Não li as regras exatas do BEAT (PDF não extraível nesta sessão).
- Não achei taxa medida de gestos por minuto; a frequência acima é proposta.

## 2. Lip sync: conjunto de visemas, mapeamento do português, regras de tempo, Rhubarb

### Takeaway
Use as 6 formas básicas do Rhubarb (A-F) + G, H, X, adiante a forma da boca 1-2 quadros antes do som, segure fechamentos (M/B/P) 2 quadros e não anime toda sílaba. Rhubarb tem reconhecedor "phonetic" independente de língua e aceita o texto do diálogo, então serve para PT-BR; sem ele, dá para aproximar visemas pela ortografia dentro do intervalo de cada palavra do whisper.

### Cited Findings
- Formas do Rhubarb Lip Sync — [GitHub DanielSWolf/rhubarb-lip-sync](https://github.com/DanielSWolf/rhubarb-lip-sync):
  - A: boca fechada com leve pressão — P, B, M.
  - B: levemente aberta, dentes cerrados — maioria das consoantes (K, S, T) e "EE" (i).
  - C: aberta — EH (é), AE; também intermediária de A/B para D.
  - D: bem aberta — AA (a de "pai").
  - E: levemente arredondada — AO (ó), ER; intermediária de C/D para F.
  - F: lábios em bico — UW (u), OW (ô), W.
  - G (estendida): dentes superiores no lábio inferior — F, V.
  - H (estendida): língua atrás dos dentes de cima, abertura entre C e D — L longo.
  - X (estendida): repouso/pausa, lábios fechados e relaxados.
  - A-F são o mínimo; G, H, X são opcionais (`extendedShapes`).
- Rhubarb: reconhecedor padrão PocketSphinx só inglês; `-r phonetic` é independente de língua (reconhece sons/sílabas, menos preciso) e é o indicado para gravações não inglesas; `-d/--dialogFile` com o texto (UTF-8) melhora o reconhecimento e é tolerante a diferenças; saídas TSV/XML/JSON/DAT; DAT usa 24 fps por padrão (`--datFrameRate`) — [GitHub Rhubarb](https://github.com/DanielSWolf/rhubarb-lip-sync).
- Tabela oficial fonema→visema do PT-BR no Amazon Polly — [AWS Polly pt-BR](https://docs.aws.amazon.com/pt_br/polly/latest/dg/ph-table-portuguese-br.html):
  - p (fechada): b, m, p · f: f, v · t: d, l, n, t, ɾ ("r" de pira) · s: s, z · S: ʃ (ch), ʒ (j), t͡ʃ (noi**te**), d͡ʒ (ida**de**) · k: k, g, χ (rr) · J: ʎ (lh), ɲ (nh) · i: i, ĩ, j · u: u, ũ, w · a: a, ã · E: ɛ (é) · o: o, õ · U(ɔ): ó.
  - Vogais nasais usam o **mesmo visema da vogal oral** (ã→a, õ→o, ĩ→i, ũ→u).
  - Atenção: a página traduzida automaticamente mostra "p" para a vogal ê (pega/movem); deve ser erro de tradução (no original em inglês provavelmente "e"). Conferir na versão em inglês.
- Muitos fonemas mapeiam para um visema (sons diferentes com a mesma forma de lábios) — [AWS Polly visemas](https://docs.aws.amazon.com/pt_br/polly/latest/dg/viseme.html).
- Pesquisa brasileira: De Martino (UNICAMP, 2005) derivou visemas do PT-BR dependentes do contexto fonético, com coarticulação antecipatória e perseveratória — [IberDiscap 2004](https://www.dca.fee.unicamp.br/~leopini/private/pubs/artigo_iberdiscap04.pdf); revisão com MoCap em 2018 — [PIBIC UNICAMP](https://econtents.sbu.unicamp.br/eventos/index.php/pibic/article/download/1017/1088/5441).
- Regras de ofício: abrir a mandíbula 1-2 quadros antes do som (se abrir exatamente no quadro do áudio, parece adiantado... a leitura fica melhor com o adiantamento); segurar formas fechadas (B/M/P) ~2 quadros e "estourar" para a próxima (ex.: "but": B por 2 q); não posar toda sílaba, a mandíbula se mexe menos do que se imagina; exagerar nas sílabas acentuadas/altas, sobretudo formas W/O — [Pluralsight](https://www.pluralsight.com/resources/blog/software-development/proven-tips-animating-believable-lip-sync). Não é norma de estúdio, é dica de praticante.
- Espectadores percebem boca alguns quadros fora de sincronia — [Figma, lip sync](https://www.figma.com/resource-library/lip-sync-animation/).

### Inferences
- **Mapeamento PT-BR → Rhubarb (proposta, combinando Polly + Rhubarb)**:
  - X: silêncio/pausa > 4 q.
  - A: m, b, p (incluir "m" final que fecha a boca, ex. "bem" só se seguido de consoante bilabial; nasal final "em/am" em PT-BR normalmente **não** fecha os lábios → tratar como vogal nasal).
  - B: t, d, n, s, z, c(e/i), ç, x/ch, j, g(e/i), lh, nh, k, qu, g, r, rr, e vogal i (e "e" átono final, que soa [i]: "noite", "gente").
  - C: é aberto (é, ê também serve), "e" tônico; "a" átono curto.
  - D: a tônico, á, â, "ão" começa em D e termina em F (ditongo).
  - E: ó, o aberto; "ou".
  - F: u, ô, o átono final (soa [u]: "gato"), w, "ão" (fim), "õe" (o→i: F→B).
  - G: f, v.
  - H: l antes de vogal (lá, leve). "l" final em PT-BR soa [w] ("Brasil", "mel") → F.
  - Nasais (ã, õ, "an/am/en/em/in/on/un" antes de consoante): mesma forma da vogal oral, só abertura 80-90% (nossa escolha estética).
- **Aproximação por texto quando só há tempo de palavra (words.json)**: (1) converter a palavra em sequência de letras→visemas com dígrafos primeiro (ch, lh, nh, rr, ss, qu, gu, ão, õe); (2) colapsar visemas iguais seguidos; (3) dar a cada visema um peso (vogal tônica 2,0; vogal átona 1,0; consoante 0,6; A/G de fechamento 0,8) e dividir a duração da palavra proporcionalmente; (4) arredondar para quadros e aplicar regras de tempo: adiantar tudo 1-2 q (≈ 40-60 ms), mínimo 2 q por forma, descartar formas com < 2 q exceto A (fechamento bilabial, forçar 2 q) e G; entre palavras com gap < 4 q não ir para X (manter B/C relaxado); gap ≥ 4 q → X.
- **Preferir Rhubarb quando possível**: rodar `rhubarb -r phonetic -d texto.txt -f json narracao.wav` e usar o whisper só para gestos/legendas. Converter tempos JSON (s) para quadros com `Math.round(t*30) - 1`.
- **Boca em papel recortado**: 9 desenhos (A-H, X) trocados por "substituição" (estilo cut-out), sem tween; opcionalmente interpolar só a escala vertical da abertura (jaw) entre formas para suavizar a 30 fps.

### Gaps
- Não confirmei o comportamento do reconhecedor "phonetic" do Rhubarb em PT-BR na prática (precisão não documentada).
- Não li o capítulo de visemas da tese de De Martino (conjunto final e tempos).

## 3. Comportamento do ouvinte (acenos, olhar, piscar, atraso de reação, sobrancelha)

### Takeaway
Ouvintes acenam (backchannel) em pausas/finais de oração do falante, depois de queda de tom, e costumam olhar para o falante antes do aceno. Um aceno fora de hora atrapalha. Piscar aumenta em conversa (~26/min) e falar faz piscar mais que ouvir.

### Cited Findings
- Ouvintes costumam dar backchannel depois que o falante baixou o tom por pelo menos 110 ms (Ward & Tsukahara 2000; Cathcart et al. 2003) — [Language and Cognition, "Backchannel behavior is idiosyncratic"](https://www.cambridge.org/core/journals/language-and-cognition/article/backchannel-behavior-is-idiosyncratic/F75D0AEEAF258399166A58E3DDCC7D7E).
- Modelo por regra (Univ. Twente): disparar feedback numa pausa de 400 ms que vem depois de pelo menos 1000 ms de fala — [Truong et al., Interspeech 2010](https://www.isca-archive.org/interspeech_2010/truong10_interspeech.pdf).
- A maioria dos backchannels ocorre no fim de orações que soam mais "finais" (Dittmann & Llewellyn); olhar mútuo frequentemente precede o backchannel — [Language and Cognition 2024](https://www.cambridge.org/core/journals/language-and-cognition/article/backchannel-behavior-is-idiosyncratic/F75D0AEEAF258399166A58E3DDCC7D7E).
- Gratch et al. (2006): aceno do ouvinte no tempo errado pode atrapalhar o falante — mesma fonte acima.
- Comportamento de backchannel é idiossincrático (varia muito por pessoa) — mesma fonte (título).
- Taxa de piscar sobe em conversa para ~26/min; leitura ~4-5/min; repouso ~17/min; falar aumenta mais o piscar que ouvir, e ouvir alguém também sobe acima da linha de base — [Brych, Murali & Händel, PLoS ONE 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8500445) (números de 26/17/4-5 vieram do resumo de busca, citados no contexto desse artigo).
- Piscadas também funcionam como sinal comunicativo entre interlocutores (Hömke, Holler & Levinson) — [MPI 2018](https://pure.mpg.de/pubman/item/item_3008949_7/component/file_3014649/Hoemke_Holler_Levinson_2018_Eye%20blinks.pdf).

### Inferences
- **Regra de aceno do ouvinte** (código): para cada gap entre palavras do words.json ≥ 12 q (400 ms) precedido de ≥ 30 q (1 s) de fala, agendar aceno começando 3-8 q depois do início do gap (sorteio com semente); aceno = cabeça desce 4-6° em 4 q, sobe em 5 q; 1 ou 2 ciclos; no máx. 1 aceno a cada ~3 s por ouvinte. No fim de frase com "?" → sobrancelhas sobem em vez de aceno.
- **Olhar do ouvinte**: 70-90% do tempo no falante (proposta); 4-8 q antes do aceno, garantir olhar no falante (olhar mútuo precede backchannel).
- **Piscar**: falante ~20-26/min, ouvinte ~15-20/min (proposta derivada); intervalo aleatório 1,5-5 s; piscada = 1 q fechando, 1-2 q fechada, 2-3 q abrindo (≈ 4-6 q); piscar também em mudanças de olhar grandes e logo após o fim de uma frase do falante.
- **Reação a surpresa** (evento na narração, ex. "explodiu"): atraso de reação 4-8 q depois da palavra (proposta), antecipação 2 q (encolher) e depois a pose de surpresa; o personagem mais "lento" reage 3-4 q depois do outro para não ficar idêntico (anti-twinning).
- **Flash de sobrancelha**: subir 3 q, segurar 4-8 q, descer 5 q; usar em palavras de ênfase/novidade do falante e em reconhecimento do ouvinte.

### Gaps
- Não achei latência medida (ms) do aceno de cabeça em si nem dados de duração de flash de sobrancelha (Ekman ~1/6 s é conhecimento geral, não verificado nesta pesquisa).

## 4. Olhar e cabeça (olho conduz cabeça conduz corpo, sacadas, look-at)

### Takeaway
Em mudanças de olhar grandes, o olho começa primeiro e a cabeça segue 20-40 ms depois (≈ 1 quadro), continuando a girar após o olho chegar (olho contra-gira). Para animação legível em 30 fps, exagerar a escada: olhos → cabeça +1-3 q → tronco +3-6 q.

### Cited Findings
- Em mudanças horizontais de olhar suficientemente grandes, a sacada do olho começa e o movimento da cabeça vem 20-40 ms depois; a cabeça continua após o olho alcançar o alvo, e os olhos contra-rotacionam; o atraso é atribuído à maior inércia da cabeça — [PMC3191847](https://pmc.ncbi.nlm.nih.gov/articles/PMC3191847); [Goossens & Van Opstal 1997](https://www.mbfys.ru.nl/~goossens/Papers/expbrainres_1997.pdf).
- Quando o tempo do alvo é previsível, a ordem pode inverter: cabeça 150-200 ms antes do olho — [Springer, Exp Brain Res](https://link.springer.com/doi/10.1007/BF00229630).
- Alvos auditivos geram diferenças olho-cabeça menores e movimentos de cabeça maiores que alvos visuais — [Goossens & Van Opstal 1997](https://www.mbfys.ru.nl/~goossens/Papers/expbrainres_1997.pdf).
- Revisões de referência para animação de olhar: Ruhland et al. 2014 (STAR Eurographics, "Look me in the Eyes") cobre fisiologia de olho, pálpebra e cabeça; Ruhland et al. 2015 (CGF 34, p. 299-326) termina com diretrizes para animar olho e cabeça do ponto de vista do animador — [Eurographics DL](https://diglib.eg.org/items/0f9611f6-094f-414e-adbd-f193bdde7895/full); [Wisconsin People & Robots](https://peopleandrobots.wisc.edu/publications/a-review-of-eye-gaze-in-virtual-agents-social-robotics-and-hci-behaviour-generation-user-interaction-and-perception-inproceedings/).

### Inferences
- **Look-at em código (proposta)**: alvo muda em t0 → olhos chegam em 2-3 q (sacada é quase instantânea; ease-out forte); cabeça começa em t0+1 q e chega em t0+6..10 q (ease-in-out) cobrindo 60-80% do ângulo; olhos compensam o resto (pupila volta ao centro conforme a cabeça gira); tronco começa em t0+3..5 q e cobre 10-30% só se ângulo > ~30°. Piscar junto em viradas > 40° (truque clássico de animação).
- **Micro-sacadas no falante**: a cada 0,5-2 s mudar a pupila 1-2 px por 1 q (olhar "vivo"); o falante desvia o olhar no início de frases longas e volta ao ouvinte/câmera no fim da frase (pedido de turno) — regra comum de agentes, não verificada aqui.
- Para TikTok: o narrador-personagem olha para a câmera nas frases-gancho e perguntas finais; para o objeto/demonstração quando ele é citado (dêitico com olhar 3-5 q antes do gesto de apontar).

### Gaps
- Não li o texto completo de Ruhland et al. (valores de sacada/velocidade e diretrizes exatas).

## 5. IK de dois ossos em 2D (lei dos cossenos, cotovelo, alcance, mistura FK/IK, segurar objetos, pé)

### Takeaway
Solução analítica fechada: cotovelo pela lei dos cossenos, ombro por atan2; escolher o sinal do cotovelo para a direção da dobra; prender (clamp) o cosseno em [-1, 1] para alvos fora de alcance (braço todo esticado ou todo dobrado).

### Cited Findings
- Fórmulas (Ryan Juckett) — [Analytic Two-Bone IK in 2D](https://www.ryanjuckett.com/analytic-two-bone-ik-in-2d/):
  - `cosθ2 = (x² + y² − d1² − d2²) / (2·d1·d2)`, `θ2 = acos(cosθ2)` ∈ [0, π] (dobra positiva; negar para a outra direção).
  - `c = d1 + d2·cosθ2`, `s = d2·sinθ2`, `θ1 = atan2(y·c − x·s, x·c + y·s)` — vale para as duas direções de dobra.
  - Alcançável se `|d1 − d2| ≤ h ≤ d1 + d2`; fora disso, clamp do cosseno → braço esticado (θ2 = 0) ou dobrado (θ2 = π), o que dá a melhor aproximação.
  - Casos degenerados: osso de comprimento 0 → θ2 = 0; atan2(0,0) = 0.
- Há 0, 1 ou 2 soluções; formulação equivalente com lei dos senos para o ângulo do ombro — [CMU 16-375 two-link kinematics](https://courses.ideate.cmu.edu/16-375/f2023/text/reference/two-link-kinematics.html); [código exemplo](https://courses.ideate.cmu.edu/16-375/f2024/text/code/lecture-samples/two-link-ik.html).
- Godot `SkeletonModification2DTwoBoneIK`: usa lei dos cossenos e comprimentos dos ossos para fechar o triângulo; alternativa leve ao FABRIK; tem opção de inverter a dobra — [Godot docs](https://docs.godotengine.org/en/4.4/classes/class_skeletonmodification2dtwoboneik.html).
- Artigo de Inigo Quilez sobre IK simples (mesma geometria) — [iquilezles.org/articles/simpleik](https://iquilezles.org/articles/simpleik).

### Inferences
- **TypeScript (proposta)**:
```ts
export function ik2(sx:number, sy:number, tx:number, ty:number, L1:number, L2:number, bendSign: 1|-1){
  const dx = tx - sx, dy = ty - sy;
  const d = Math.min(Math.max(Math.hypot(dx, dy), Math.abs(L1-L2)+1e-4), L1+L2-1e-4);
  const cos2 = (d*d - L1*L1 - L2*L2) / (2*L1*L2);
  const t2 = bendSign * Math.acos(Math.max(-1, Math.min(1, cos2)));     // cotovelo (relativo)
  const c = L1 + L2*Math.cos(t2), s = L2*Math.sin(t2);
  const t1 = Math.atan2(dy*c - dx*s, dx*c + dy*s);                       // ombro (absoluto)
  return { shoulder: t1, elbow: t2 };   // em canvas com y para baixo, conferir o sinal visualmente
}
```
- **Direção do cotovelo**: braço → cotovelo para baixo/para fora (para trás do corpo em vista de perfil); perna → joelho para a frente do personagem. Com sistema de coordenadas y-para-baixo (canvas/SVG), o sinal inverte em relação à matemática; definir `bendSign` por membro e por lado (flip quando o boneco vira).
- **Margem anti-estalo**: limitar `d` a ~0,98·(L1+L2) para o braço nunca ficar 100% reto (evita o "pop" do cotovelo perto do alcance máximo); se o alvo estiver mais longe, o roteiro de atuação deve mover o corpo (inclinar tronco, dar passo, subir num banco — regra 17 do dono: o professor sobe em algo para alcançar o copo).
- **Mistura FK↔IK**: `ang = lerp(angFK, angIK, w)` por articulação (interpolar ângulos com o menor caminho), com `w` indo 0→1 em 6-10 q antes do contato e 1→0 na soltura; a mão segue curva de alcance com ease-in-out e leve overshoot de 1-2 px.
- **Segurar objeto (attach)**: no quadro do contato, guardar a transformada do objeto relativa à mão (`objLocal = inv(handWorld)·objWorld`) e a partir daí `objWorld = handWorld·objLocal`; ao soltar, guardar o mundo atual e voltar ao pai cena. Maçaneta/teclado: alvo da IK é o ponto do objeto (maçaneta gira junto com o pulso; teclado: alvos alternados por tecla, 3-4 q por toque).
- **Pé em escada/rampa**: alvo do pé = altura do degrau/rampa sob o calcanhar (raycast 2D vertical simples na geometria do cenário), quadril abaixa `max(0, alturaNecessária)` para nenhum pé passar do alcance; rotacionar o pé para a inclinação do chão; joelho com bendSign para a frente.

### Gaps
- Nenhuma fonte específica consultada para foot IK em 2D; as regras acima são adaptação padrão.

## 6. Câmera, encenação e silhueta no recorte (perfil, 3/4)

### Takeaway
Fontes específicas não foram consultadas nesta rodada; ficam como regras de prática derivadas das seções acima.

### Cited Findings
- Nenhuma fonte nova consultada sobre encenação/silhueta nesta pesquisa (limite de buscas).

### Inferences
- Em recorte, gestos se leem melhor quando a mão sai da silhueta do corpo (mão por cima do tronco some); preferir gestos laterais/para cima e poses 3/4 com o braço da frente livre.
- Dois personagens: o falante maior/à frente ou com corte de câmera para ele; o ouvinte reage no canto do quadro; legendas (10-62% da altura) nunca sobre mãos/demonstração (regras 8-9 do dono).
- Em demonstração pequena (lupa), a câmera faz o "zoom" e a mão em IK continua em quadro; gesto dêitico + olhar antes do corte para a lupa.

### Gaps
- Faltou pesquisa sobre staging/silhueta em animação cut-out (ex.: guias de Toon Boom/Moho, Richard Williams) e regras de cinema para vertical 9:16.
