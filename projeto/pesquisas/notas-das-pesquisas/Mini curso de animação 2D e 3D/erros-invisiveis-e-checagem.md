# Erros "invisíveis" em animação 2D, 2.5D e 3D e como achá-los sem assistir ao vídeo

Pesquisa de 15/12/2026 para o estúdio (three.js + bonecos 2.5D em canvas + Remotion, 60 fps, 9:16).
Regra de leitura: tudo que está em "Cited Findings" tem fonte. Os métodos de detecção que eu mesmo
proponho (scripts, limiares sugeridos) estão em "Inferences" e precisam ser calibrados nos nossos vídeos.

Observação de método: os valores padrão dos filtros do ffmpeg foram lidos direto do ffmpeg instalado no
notebook (`ffmpeg -h filter=<nome>`), que é o mesmo conteúdo da [documentação oficial de filtros](https://ffmpeg.org/ffmpeg-filters.html).

---

## 1. Erros de ofício da animação (o que o público sente e não sabe nomear)

### Takeaway
Os erros mais citados em críticas de animação são: pé deslizando, movimento "flutuante" (sem aceleração/desaceleração), *twinning* (os dois lados do corpo iguais, em pose ou em tempo), *pop* (salto de pose de um quadro), interpenetração e falta de contato com o chão. Quase todos podem ser medidos se o código exportar as posições dos ossos/objetos por quadro (melhor que analisar pixels), e o que sobra se pega com folhas de contato de quadros seguidos.

### Cited Findings
- Netflix tem um código de erro de QC chamado "Animation Error": qualquer artefato ligado ao conteúdo animado, incluindo inconsistências; a gravidade sobe para "Issue" quando afeta um personagem ou objeto em cena. Prevenção indicada: revisar todos os quadros-chave e máscaras antes de renderizar. Correção: erro pequeno ou na borda é resolvido com recomposição ou pintura; erro grande volta ao estúdio para re-render do plano — [Netflix Partner Help Center, Animation Error (via busca; página agora redireciona para studiopartner.netflix.net)](https://backlothelp.netflix.com/hc/en-us/articles/115006231887-Animation-Error)
- O glossário de QC de conteúdo de marca da Netflix inclui códigos específicos: "Animation/VFX Intersection Error" (interpenetração), "Animation Incomplete Outline" (contorno faltando) e "Animation/VFX Lighting/Shading Error", ao lado de "Pixel Error" e "Frame Edge Error" — [Netflix Branded Content QC Error Code Glossary (snippet de busca; a página deu 404 ao abrir)](https://backlothelp.netflix.com/hc/en-us/articles/360050414074-Netflix-Branded-Content-QC-Error-Code-Glossary)
- Severidades da Netflix: "Issue" precisa ser corrigido salvo acordo; "FYI" é só aviso — [Introduction to Netflix QC](https://backlothelp.netflix.com/hc/en-us/articles/115000353211-Introduction-to-Netflix-Quality-Control-QC)
- **Twinning**: a Animation Mentor descreve como falta de *overlap* e contraste, e separa pose gêmea de *timing* gêmeo — o de timing é o mais comum (os dois braços começando e parando no mesmo quadro) — [Animation Mentor blog (snippet; página bloqueou o acesso)](https://animationmentor.com/?p=4527)
- Checklist de polimento da Univ. of Washington (CSE 459) manda evitar twinning e movimento robótico — [polish checklist](https://courses.cs.washington.edu/courses/cse459/19au/assignments/assignment_5/polish_checklist.pdf)
- Ficha de crítica da Willamette lista: deslizamento (*sliding*), suavidade/fluidez, "movimento fora de sincronia — timing entre partes da ação", ritmo, peso e equilíbrio — [Willamette critique sheet](https://people.willamette.edu/~gorr/classes/ids352/resources/critique.pdf)
- Checklist de Keith Lango cobre arcos, linha de ação, *offsets*, *overlap*, silhueta, timing e "patologias de movimento" — [Scribd, Animation Checklist](https://www.scribd.com/document/370809455/Animation-Checklist)
- **Flutuante (floaty)**: ligado à falta de aceleração e desaceleração ("como se estivesse sempre devagar") e à falta de ligação do personagem com o ambiente — [Source Filmmaker forum](https://steamcommunity.com/app/1840/discussions/0/2959418287733257106); [School of Motion, erros comuns em 2D](https://schoolofmotion.com/blog/new-to-2d-character-animation-here-are-the-most-common-mistakes-and-how-to-avoid-them)
- **Pop**: salto de posição/rotação num único quadro, geralmente por interpolação, tangente ou troca de controle; quando há pé/mão plantado, tratar primeiro como problema de restrição, não de curva — [Cursa (conteúdo de agregador, conferir)](https://cursa.app/en/page/beginner-mistakes-in-3d-timing-and-motion-diagnosis-and-corrections)
- **Pé deslizando** visto pela câmera pode parecer plantado e estar deslizando no mundo (e vice-versa); deslizamento às vezes "se disfarça" de timing ruim — [Cursa](https://cursa.app/en/page/polish-workflow-evaluation-playblasts-and-targeted-fixes)
- Em jogos, pé deslizando aparece quando se espalha deslocamento extra de forma uniforme por todos os quadros: os trechos parados ganham movimento. Correção: escalar a curva de velocidade proporcionalmente, para que os trechos de velocidade zero continuem zero. O mesmo artigo recomenda scripts de verificação automática que checam regras e marcam arquivos para revisão — [Game Developer, Common mistakes in game animation](https://www.gamedeveloper.com/programming/common-mistakes-in-game-animation)
- **Métrica de pé deslizando (pesquisa em síntese de movimento)**: o benchmark Kimodo (NVIDIA) mede a velocidade média dos dedos do pé nos quadros em que a altura do dedo está abaixo de 0,05 m, e um *foot_skate_ratio* = fração dos quadros de contato em que a velocidade passa de 0,2 m/s; o detector de contato usa 0,15 m/s e 0,10 m — [Kimodo metrics](https://research.nvidia.com/labs/sil/projects/kimodo/docs/benchmark/metrics.html); [código feet.py](https://research.nvidia.com/labs/sil/projects/kimodo/docs/_modules/kimodo/motion_rep/feet.html)
- Outra definição usada: deslizamento quando os dois marcadores do pé passam de 10 cm/s com altura abaixo de 10 cm; NeMF usa peso contínuo s = v·(2 − 2^(h/H)) em vez de corte seco — [NeMF](https://arxiv.org/pdf/2206.03287); [Human Motion Generation survey](https://arxiv.org/pdf/2307.10894)
- Os limiares de contato são heurísticos e não há métrica padronizada de plausibilidade física — [Human Motion Generation survey](https://arxiv.org/pdf/2307.10894)
- **Lip sync**: SyncNet estima o deslocamento do áudio em quadros (busca típica de −10 a +10 quadros, ou janela de ±1 s) e dá LSE-D (distância, menor é melhor) e LSE-C (confiança, maior é melhor). Limitações: correlação limitada com julgamento humano e sensibilidade à compressão — [Wav2Lip](https://arxiv.org/pdf/2008.10010); [Interpretable Convolutional SyncNet](https://arxiv.org/html/2409.00971v1); [THEval](https://arxiv.org/pdf/2511.04520)

### Inferences
Checklist com método de detecção (proposto por mim para o nosso pipeline; calibrar):

| Erro | Por que importa | Como detectar no nosso estúdio |
|---|---|---|
| **Pé deslizando** | o corpo "patina", perde peso | Exportar do Remotion um JSON por quadro com a posição em mundo do pé (osso do esqueleto 3D). Em quadro de contato (altura < ~2% da altura do boneco) a velocidade horizontal deve ser ~0. Alarme: > 0,5% da altura do boneco por quadro a 60 fps por 3+ quadros seguidos. Adaptação direta da métrica Kimodo. |
| **Pé no ar / afundado** | "flutua" ou atravessa o chão | Mesmo JSON: altura mínima da sola vs. altura do chão no ponto (raycast no mundo). Tolerância ±1 px na tela. |
| **Flutuante (sem ease)** | tudo com a mesma velocidade = "mole" | Para cada ação, calcular a curva de velocidade do quadril/mão. Se a razão pico/média < ~1,5 e não há quadros de desaceleração, é linear. Também: histograma das velocidades do vídeo inteiro muito estreito = *mushy timing*. |
| **Twinning** | robótico | Correlação entre o ângulo do braço esquerdo e o espelho do direito; quadro de início/fim de movimento dos dois lados no mesmo quadro (diferença < 2 quadros a 60 fps) → alerta. Pose: comparar ângulos esquerda/direita com tolerância de ~5°. |
| **Pop (salto de pose)** | o olho "tropeça" | Segunda derivada (aceleração) de cada osso: pico isolado > ~5× a mediana do plano. Em pixels: diferença entre quadros com pico isolado (quadro t muito diferente de t−1 e t+1, mas t−1 ≈ t+1 interpolado). |
| **Interpenetração** | quebra a lógica (regra 11) | Em código: caixas/cápsulas por membro e por móvel; testar sobreposição por quadro. É o "Animation/VFX Intersection Error" da Netflix. |
| **Objeto solto da mão** | adereço "nada" | Distância entre a pega do objeto e a mão em coordenadas de tela por quadro; deve ser constante (± 1–2 px). |
| **Linha do olhar** | personagens não se olham | Vetor olho→alvo: ângulo entre direção do olhar e direção ao rosto do outro < ~10°. |
| **Lip sync adiantado/atrasado** | estranho mesmo sem saber por quê | Correlacionar a abertura da boca (que o código já conhece) com o envelope RMS da voz; pegar o deslocamento de máxima correlação cruzada. Meta: 0 ± 2 quadros a 60 fps (o atraso do som é mais tolerado que o adiantamento — ver Gaps). SyncNet só serve para rostos realistas; para boneco de papel, a correlação boca×RMS é mais confiável. |
| **Quadro congelado (dead hold)** | "travou" | Ver seção 3 (diferença entre quadros); a regra 19 já pede < 5% de quadros parados na luta. Em fala, manter respiração/piscar ("moving hold"). |
| **Escala errada** | mosca do tamanho de uma mão | Tabela de alturas reais por objeto no mundo + checagem em código (altura do boneco ÷ altura do objeto). |
| **Continuidade entre planos** | adereço some, luz muda | Guardar estado (posições, adereços, hora do dia) por cena e comparar no corte; em pixels, histograma de cor do último quadro do plano A vs. primeiro do plano B quando é o mesmo lugar. |

### Gaps
- Não consegui abrir o texto completo do post de twinning da Animation Mentor (403) nem o glossário Netflix (404/redirect para página que exige login); só os trechos de busca.
- Não achei fonte primária confiável com o limite exato de tolerância de lip sync para animação (a norma de broadcast mais citada é a ITU-R BT.1359, que não verifiquei nesta pesquisa).
- Não há métrica padronizada de "floaty" ou "twinning": os limiares da tabela são propostos, não publicados.

---

## 2. Erros técnicos de renderização e vídeo

### Takeaway
Os erros técnicos caem em quatro grupos: profundidade (z-fighting, acne de sombra, *peter panning*, corte no plano próximo), amostragem (serrilhado, linhas "andando", moiré, banding), integridade de quadros (preto, duplicado, perdido, elemento faltando, cor diferente entre blocos de render) e áudio (estalos em cortes, saltos de volume). Os de profundidade se previnem no código; os de integridade e áudio se detectam bem com filtros do ffmpeg.

### Cited Findings
- **Acne de sombra** é auto-sombreamento incorreto, corrigido com *depth bias*; bias demais causa **peter panning** (a sombra descola do objeto). O bias também resolve z-fighting de geometria coplanar — [KDAB KDGpu, depth bias](https://docs.kdab.com/kdgpu/unstable/depth_bias.html)
- Precisão insuficiente do depth buffer piora acne e peter panning; recomenda-se calcular planos near/far apertados; bias por inclinação (*slope-scale*) é melhor que valor fixo — [Microsoft, Common Techniques to Improve Shadow Depth Maps](https://learn.microsoft.com/en-us/windows/win32/dxtecharts/common-techniques-to-improve-shadow-depth-maps)
- A acne vem da quantização da profundidade num texel inteiro; aparece mais em superfícies vistas pela luz em ângulo rasante — [Masaryk Univ., PV227 shadows](https://is.muni.cz/el/fi/podzim2013/PV227/um/08_shadows.pdf?lang=en); [EPFL, bias shadow mapping](https://wiki.epfl.ch/bachelorshadows/week2)
- Cortar faces da frente (*front-face culling*) no passe de sombra reduz peter panning, mas só funciona em sólidos fechados — [resumo do LearnOpenGL (CSDN)](https://blog.csdn.net/aa20274270/article/details/86711735); original: [LearnOpenGL Shadow Mapping](https://learnopengl.com/Advanced-Lighting/Shadows/Shadow-Mapping)
- Netflix lista "Pixel Error" e "Frame Edge Error" entre os problemas comuns; animação, VFX e cortes rápidos são os lugares mais comuns de padrões fotossensíveis — [Netflix Partner Help Center (snippets)](https://backlothelp.netflix.com/hc/en-us/articles/360057622133-Photosensitive-Epilepsy-Guidelines-What-Can-I-Do-If-My-Content-Fails)
- `signalstats` do ffmpeg tem análises de *temporal outliers* (`tout`), repetição vertical de linhas (`vrep`) e pixels fora da faixa de broadcast (`brng`), e pode pintar esses pixels (`out=tout|vrep|brng`) — [ffmpeg filters](https://ffmpeg.org/ffmpeg-filters.html) (confirmado com `ffmpeg -h filter=signalstats`)

### Inferences
| Erro | Por que importa | Detecção / prevenção |
|---|---|---|
| **Z-fighting** (duas superfícies no mesmo plano piscando) | tremor em cartaz, chão, decalque | Prevenção: `polygonOffset` no material de cima, separar 1–2 mm, `near` o maior possível (ex.: 0,1 em vez de 0,001) ou `logarithmicDepthBuffer` no three.js. Detecção: `signalstats=stat=tout` ou diferença entre quadros só dentro de uma região estática (câmera parada): pixels que alternam A/B/A/B. |
| **Acne de sombra / peter panning** | listras escuras / objeto "voando" | three.js: ajustar `light.shadow.bias` (negativo pequeno, ~-0,0005) e `light.shadow.normalBias` (~0,02); frustum de sombra apertado no lugar da cena. Checar visualmente com zoom 4× no contato pé–chão. |
| **Corte pelo plano near** | objeto "fatiado" perto da câmera | Em código: distância de cada objeto à câmera > near + raio. |
| **Pop-in / pop-out** (frustum, LOD) | coisas aparecendo do nada | Diferença entre quadros por máscara de objeto; mudança de área de um objeto > 30% em 1 quadro sem corte = alerta. Em three.js, conferir `frustumCulled` de objetos com bounding box errada (bonecos de canvas deformados). |
| **Serrilhado / linhas andando (crawl)** | contornos "fervendo" em câmera lenta | Render em resolução maior e reduzir (supersampling 1,5–2×) ou MSAA. Detecção: densidade de bordas (Canny) em quadros seguidos de um plano parado; variação quadro a quadro alta só nas bordas = crawl. |
| **Moiré ao reduzir** | listras falsas em grades, tijolos, tecido | Reduzir com filtro com antialias (`scale=...:flags=lanczos`), evitar texturas de listras finas; o próprio TikTok recomprime. |
| **Banding** (degraus em degradê) | céu "em escada" | Adicionar *dither*/grão leve antes de codificar; codificar com `-pix_fmt yuv420p` + CRF baixo. Detecção: em região de degradê, contar degraus de luma iguais com largura > ~8 px. |
| **Quadro preto/vazio** | piscada preta | `blackdetect`, `blackframe` (comandos na seção 3). |
| **Quadro duplicado / perdido** | engasgo (*judder*) | `mpdecimate` ou diferença absoluta média ≈ 0 entre t e t−1 em plano com movimento; quadro perdido = salto de movimento 2× maior que a média dos vizinhos. |
| **Cor diferente entre blocos de render** | "piscada" de cor na emenda | SSIM e diferença de média/histograma de cor entre o último quadro do bloco N e o primeiro do bloco N+1 (devem ser quase iguais ao par de quadros vizinhos dentro do bloco). |
| **Elemento faltando em alguns quadros** (contexto WebGL/canvas perdido) | boneco some 1 quadro | Contar pixels da máscara/cor do personagem por quadro; queda > 50% num quadro isolado = alerta. Também: pico isolado na diferença entre quadros. |
| **Erro de ordem de transparência** | objeto translúcido "na frente" errado | Prevenção: `renderOrder`, `depthWrite:false` em transparentes, bonecos 2.5D com ordem definida; checagem visual nas cenas com fumaça/vidro. |
| **Estalo de áudio em corte** | clique | ver seção 3 (astats, derivada da forma de onda). |
| **Salto de volume** | um bloco mais alto que outro | `ebur128` momentâneo/curto; diferença > ~3 LU entre cenas vizinhas sem intenção. |

### Gaps
- Não encontrei fonte primária com limiar numérico publicado para "crawl" ou banding; os números da tabela são propostas.
- Não verifiquei a página do LearnOpenGL diretamente (só o resumo); as dicas de valores de bias do three.js são práticas comuns, não citadas.

---

## 3. Métodos de detecção automáticos (ffmpeg, Python/OpenCV)

### Takeaway
O ffmpeg já tem quase todos os detectores de integridade (preto, congelado, duplicado, corte, faixa de sinal, loudness, silêncio, picos). Para erros de animação, o melhor é medir os dados da cena (posições de ossos exportadas do código) e, em pixels, usar estatísticas de diferença entre quadros, fluxo óptico e SSIM. Os padrões do ffmpeg foram feitos para TV (ex.: congelamento de 2 s), então precisam ser apertados para 60 fps.

### Cited Findings (valores padrão lidos do ffmpeg local = documentação oficial)
- `blackdetect`: `d` (duração mínima, padrão 2 s), `pic_th` (fração de pixels pretos, 0,98), `pix_th` (limiar do pixel, 0,1) — [ffmpeg filters](https://ffmpeg.org/ffmpeg-filters.html)
- `blackframe`: `amount` (% de pixels abaixo do limiar, 98), `threshold` (32 de 255) — [ffmpeg filters](https://ffmpeg.org/ffmpeg-filters.html)
- `freezedetect`: `n` (tolerância de ruído, 0,001), `d` (duração mínima, 2 s) — [ffmpeg filters](https://ffmpeg.org/ffmpeg-filters.html)
- `mpdecimate`: `hi` 768, `lo` 320, `frac` 0,33 (limiares de diferença por bloco 8×8 para considerar quadro repetido) — [ffmpeg filters](https://ffmpeg.org/ffmpeg-filters.html)
- `scdet`: `threshold` padrão 10 (0–100), detecta mudança de cena — [ffmpeg filters](https://ffmpeg.org/ffmpeg-filters.html)
- `signalstats`: `stat=tout+vrep+brng`, saída com destaque `out` — [ffmpeg filters](https://ffmpeg.org/ffmpeg-filters.html)
- `ebur128`: `peak=true` liga true peak; `framelog`, `metadata` — [ffmpeg filters](https://ffmpeg.org/ffmpeg-filters.html)
- `silencedetect`: `n` 0,001 (≈ −60 dB), `d` 2 s — [ffmpeg filters](https://ffmpeg.org/ffmpeg-filters.html)
- `astats`: janela `length` 0,05 s; mede Peak_level, RMS, DC_offset, Flat_factor, Peak_count etc. — [ffmpeg filters](https://ffmpeg.org/ffmpeg-filters.html)
- `idet`: detecta entrelaçamento (`intl_thres` 1,04, `prog_thres` 1,5) — irrelevante para render progressivo do Remotion, só para conferir material de fora — [ffmpeg filters](https://ffmpeg.org/ffmpeg-filters.html)
- Loudness para redes: −14 LUFS integrado com true peak ≤ −1 dBTP é a referência mais citada para YouTube; TikTok/Reels não publicam número oficial e normalizam por conta própria (fontes secundárias sugerem −14 a −16 LUFS) — [Sage Audio](https://www.sageaudio.com/articles/mastering-for-streaming-platform-loudness-and-normalization-explained); [OpenClip](https://openclip.app/learn/audio-normalization); [Production Advice](https://productionadvice.co.uk/youtube-loudness/). Fontes secundárias, não spec oficial.

### Inferences — comandos prontos (ajustados para 60 fps)
```bash
# 1) Quadros pretos (qualquer duração, mesmo 1 quadro = 0,0167 s)
ffmpeg -i video.mp4 -vf "blackdetect=d=0.01:pic_th=0.95:pix_th=0.08" -an -f null - 2>&1 | grep black_start
ffmpeg -i video.mp4 -vf "blackframe=amount=95:threshold=20" -an -f null - 2>&1 | grep blackframe

# 2) Congelamentos curtos (holds mortos): 0,25 s já é suspeito numa luta
ffmpeg -i video.mp4 -vf "freezedetect=n=0.003:d=0.25" -map 0:v -f null - 2>&1 | grep freeze_

# 3) Quadros duplicados (lista os que mpdecimate jogaria fora)
ffmpeg -i video.mp4 -vf "mpdecimate=hi=64*6:lo=64*2:frac=0.33,showinfo" -an -f null - 2>&1 | grep -c showinfo

# 4) Cortes de cena (para conferir se cada corte é intencional)
ffmpeg -i video.mp4 -vf "scdet=threshold=12" -an -f null - 2>&1 | grep scdet

# 5) Estatística por quadro: YAVG (brilho), YDIF (diferença p/ quadro anterior), TOUT, BRNG
ffmpeg -i video.mp4 -vf "signalstats=stat=tout+brng,metadata=print:file=stats.txt" -an -f null -
#   YDIF ~0 em plano com ação = quadro repetido; YDIF isolado alto = pop/quadro estranho;
#   salto de YAVG/UAVG/VAVG numa emenda de bloco sem corte = cor diferente entre blocos.

# 6) Loudness (integrado, faixa, true peak) + curva curta para ver saltos entre cenas
ffmpeg -i video.mp4 -af "ebur128=peak=true:framelog=verbose" -f null - 2>&1 | tail -20

# 7) Silêncios inesperados (buracos na narração/música)
ffmpeg -i video.mp4 -af "silencedetect=n=-50dB:d=0.3" -f null - 2>&1 | grep silence_

# 8) Picos e clipping por janela de 50 ms
ffmpeg -i video.mp4 -af "astats=metadata=1:reset=3,ametadata=print:key=lavfi.astats.Overall.Peak_level:file=picos.txt" -f null -

# 9) SSIM entre o fim de um bloco e o começo do próximo (emenda)
ffmpeg -i blocoA.mp4 -i blocoB.mp4 -filter_complex "[0:v]trim=start_frame=N-1:end_frame=N,setpts=PTS-STARTPTS[a];[1:v]trim=end_frame=1,setpts=PTS-STARTPTS[b];[a][b]ssim" -f null -
```

Python/OpenCV (esboço do detector geral, um passe só):
- Ler quadro a quadro em cinza reduzido (ex.: 270×480). Calcular `d[t] = mean(|f[t]-f[t-1]|)`.
  - **Duplicado**: `d[t] < 0.3` (em 0–255) num trecho onde a mediana local de `d` > 2.
  - **Pop / quadro intruso**: `d[t]` > 4× mediana dos 10 vizinhos **e** `mean(|f[t+1]-f[t-1]|)` pequeno (o quadro t é o estranho).
  - **Quadro perdido**: `d[t]` ≈ 2× a mediana local num movimento de velocidade constante.
  - **Elemento sumindo**: máscara por cor do personagem (HSV) → contagem de pixels com queda isolada > 50%.
- **Fluxo óptico** (`cv2.calcOpticalFlowFarneback`): magnitude mediana por plano. *Judder*: variância alta da magnitude em pan de câmera constante. **Pé deslizando em pixels**: fluxo na região do pé ≠ fluxo do chão sob ele durante o contato.
- **Crawl/serrilhado**: `cv2.Canny` + diferença de mapas de borda entre quadros seguidos em plano parado; fração de pixels de borda que mudam > ~5% sem movimento = alerta.
- **Deriva de cor**: média e histograma em Lab por plano (dividir com `scdet`); mesma locação com ΔE médio > ~3 entre planos = conferir.
- **Clique de áudio**: carregar o WAV (numpy), derivada `|x[n]-x[n-1]|`; amostras acima de ~10× o desvio padrão local numa janela de 5 ms, especialmente a ±10 ms de cada corte. Prevenção: *fade* de 5–10 ms em toda emenda de áudio (`afade`).
- **Flashes (ver seção 4)**: luminância linear por quadro (sRGB → linear, gama 2,2) na tela toda e em grade de blocos; contar pares de transições opostas ≥ 20 cd/m² (≈ 10% de 200 cd/m²) em qualquer janela de 1 s.

Fazer isso **com dados da cena** é mais barato e certeiro que pixels: o Remotion pode gravar, por quadro, `{t, ossos:{pe_esq:[x,y,z],...}, objetos:{...}, boca:abertura}` num JSON; os testes de pé deslizando, interpenetração, mão–objeto, olhar e lip sync viram contas simples.

### Gaps
- Os limiares sugeridos (0,3; 4×; 5%; ΔE 3; 10× desvio) são pontos de partida meus, não publicados; calibrar no `medir-fluidez.py` com vídeos já aprovados.
- Não verifiquei especificação oficial do TikTok para loudness.

---

## 4. Práticas de QC de estúdio e broadcast (incluindo epilepsia fotossensível)

### Takeaway
QC profissional classifica cada problema por código e gravidade e corrige antes da entrega; animação, VFX e cortes rápidos são onde mais aparecem flashes perigosos. A regra internacional (ITU-R BT.1702) proíbe sequências com mais de 3 flashes por segundo cobrindo mais de 1/4 da tela, e qualquer piscada de vermelho saturado é tratada como perigosa — isso importa para nossas lutas com clarões e auras.

### Cited Findings
- ITU-R BT.1702: um flash potencialmente perigoso é um par de mudanças opostas de luminância de **20 cd/m² ou mais**, quando a imagem mais escura está abaixo de **160 cd/m²**; independentemente da luminância, uma transição de/para **vermelho saturado** também é perigosa — [ITU-R BT.1702-0, Apêndice 1 (texto do .docx oficial)](https://www.itu.int/dms_pubrec/itu-r/rec/bt/R-REC-BT.1702-0-200502-S!!MSW-E.docx)
- Flashes isolados (1, 2 ou 3) são aceitáveis; a sequência é proibida quando **ao mesmo tempo** a área somada dos flashes simultâneos passa de **1/4 da tela** e há **mais de 3 flashes em qualquer 1 s**. Flashes com bordas de subida separadas por **10 quadros ou mais em 60 Hz** (9 em 50 Hz) são aceitáveis em qualquer brilho/área — [ITU-R BT.1702-0](https://www.itu.int/dms_pubrec/itu-r/rec/bt/R-REC-BT.1702-0-200502-S!!MSW-E.docx)
- Cortes rápidos contam como flash se fizerem áreas da tela piscarem; sequência de flashes com mais de **5 s** pode ser risco mesmo dentro das regras; a medição supõe gama 2,2 e branco de pico = **200 cd/m²** (ambiente doméstico da BT.500); recomenda-se usar analisadores automáticos — [ITU-R BT.1702-0](https://www.itu.int/dms_pubrec/itu-r/rec/bt/R-REC-BT.1702-0-200502-S!!MSW-E.docx)
- A versão BT.1702-3 (2023) acrescenta um ramo para HDR: com a imagem escura ≥ 160 cd/m², o critério é contraste de Michelson > 1/17 — [ITU-R BT.1702-3](https://www.itu.int/dms_pubrec/itu-r/rec/bt/R-REC-BT.1702-3-202311-I!!PDF-E.pdf) (via snippet de busca)
- WCAG 2.2 (equivalente para sRGB): flash geral = par de mudanças opostas de luminância relativa ≥ 10% do máximo com a imagem mais escura < 0,80; vermelho saturado = R/(R+G+B) ≥ 0,8; área limite = 25% de um campo visual de 10° (referência 341×256 px numa tela de 1024×768); cita Harding FPA e PEAT como ferramentas — [W3C, Understanding 2.3.1](https://www.w3.org/WAI/WCAG22/Understanding/three-flashes-or-below-threshold.html)
- A regra britânica (Ofcom) aplica o mesmo: mais de 3 flashes por segundo acima dos limites de intensidade pode ser prejudicial; a guia antiga da ITC traz os 20 cd/m² — [IRIS Merlin sobre Ofcom](https://merlin.obs.coe.int/article/7418); [ITC/Ofcom gn_flash.pdf](https://www.ofcom.org.uk/__data/assets/pdf_file/0021/16248/gn_flash.pdf) (PDF bloqueou o acesso, conteúdo via snippet)
- Na Clearcast (comerciais do Reino Unido), todo filme passa por teste automático de flash (Vidchecker) que aponta os quadros problemáticos; há um teste online quadro a quadro para cortes preliminares — [Clearcast Flash Checklist](https://help.clearcast.co.uk/en/article/flash-checklist-pse)
- A Netflix exige teste de epilepsia fotossensível e indica o que fazer se falhar; animação, VFX e edição rápida são as origens mais comuns — [Netflix PSE: What can I do if my content fails](https://backlothelp.netflix.com/hc/en-us/articles/360057622133-Photosensitive-Epilepsy-Guidelines-What-Can-I-Do-If-My-Content-Fails); [Submission instructions](https://backlothelp.netflix.com/hc/en-us/articles/360048850953-Photosensitive-Epilepsy-Test-Results-Submission-Instructions)

### Inferences
- Para nossas lutas a 60 fps: **clarões de impacto e auras piscando** são o maior risco. Regra prática segura: nunca mais de 3 clarões grandes (> 1/4 da tela) por segundo; espaçar clarões grandes em ≥ 10 quadros (60 fps); nunca piscar vermelho saturado em área grande; reduzir a amplitude do clarão (de preto a branco puro é o pior caso).
- Detector simples (Python): por quadro, luminância linear em cd/m² ≈ 200 × Y_linear; dividir a tela em blocos; marcar bloco que sobe/desce ≥ 20 cd/m² com o mais escuro < 160; somar área dos blocos que mudam juntos; contar flashes em janela deslizante de 60 quadros. Também testar a razão R/(R+G+B) ≥ 0,8 para o vermelho. Não substitui Harding/PEAT, mas pega os casos óbvios.
- O "QC" do nosso canal pode copiar o modelo Netflix: cada achado com **código** (ex.: ANIM-PE-DESLIZA, TEC-QUADRO-PRETO, AUD-CLIQUE, PSE-FLASH), **tempo**, **gravidade** (Issue/FYI) e **correção feita** — isso também atende à regra 13 (descrever a revisão em frases).

### Gaps
- Não confirmei a regra de padrões regulares (listras) da BT.1702/Ofcom (número de pares de listras, área); o PDF da Ofcom bloqueou o acesso. Listras finas em movimento devem ser evitadas por cautela até verificar.
- Não consegui ler o texto completo do teste de PSE da Netflix nem os limites internos dela (só o que os títulos e snippets dizem).

---

## 5. Revisão eficiente a partir de quadros parados

### Takeaway
Sem assistir em tempo real, o caminho é: (1) detectores automáticos para achar **onde** olhar; (2) folhas de contato de quadros **seguidos** nesses pontos (não só quadros espaçados); (3) checagens de desenho com espelhamento, silhueta e cinza. Quadros espaçados escondem os erros de movimento (pop, deslizamento, duplicado); quadros seguidos mostram.

### Cited Findings
- Revisores profissionais conferem contatos no espaço do mundo, não só pela câmera (o pé pode parecer plantado na câmera e deslizar no mundo), e trabalham com *playblasts* e correções direcionadas — [Cursa, polish workflow (agregador)](https://cursa.app/en/page/polish-workflow-evaluation-playblasts-and-targeted-fixes)
- Checklists de crítica incluem silhueta, arcos, linha de ação e *offsets* como itens fixos — [Keith Lango checklist](https://www.scribd.com/document/370809455/Animation-Checklist); [Willamette](https://people.willamette.edu/~gorr/classes/ids352/resources/critique.pdf)
- Netflix: revisar quadros-chave e máscaras antes do render é a prevenção indicada para "Animation Error" — [Netflix Animation Error (snippet)](https://backlothelp.netflix.com/hc/en-us/articles/115006231887-Animation-Error)

### Inferences — roteiro de revisão por quadros (proposto)
1. **Rodar os detectores** (seção 3) e gerar uma lista de tempos suspeitos + todos os cortes (`scdet`).
2. **Folha de contato espaçada** para o vídeo todo (continuidade, enquadramento, legendas entre 10% e 62% da altura):
   `ffmpeg -i video.mp4 -vf "fps=1,scale=270:-1,tile=6x5" -frames:v 1 folha_%02d.png`
3. **Quadros seguidos** em cada ponto suspeito, em cada impacto de luta, cada contato pé–chão e cada emenda de bloco: 12 quadros (0,2 s a 60 fps) numa tira:
   `ffmpeg -ss 12.30 -i video.mp4 -vf "scale=360:-1,tile=6x2" -frames:v 1 seq.png` (sem `fps=` para não pular quadros).
4. **Onion skin** (casca de cebola) para arcos e deslizamento: sobrepor 8–10 quadros com transparência em Python/PIL (`Image.blend` ou máximo/mínimo por pixel) ou `ffmpeg -vf "tmix=frames=8"`; o rastro mostra arcos quebrados, pés que andam durante o contato e pops.
5. **Diferença entre quadros visível**: `ffmpeg -vf "tblend=all_mode=difference,eq=brightness=0.2"` — quadro preto = parado/duplicado; manchas fora do personagem = tremor de fundo, z-fighting, crawl.
6. **Espelho** (`hflip`) de poses-chave e do rosto: assimetria e desenho torto saltam aos olhos com a imagem invertida.
7. **Silhueta**: limiarizar o personagem para preto sólido (máscara por cor/alpha); se a ação não se entende pela silhueta (braço na frente do corpo), a pose não lê no celular.
8. **Cinza / valores**: `-vf format=gray` em quadros-chave: o personagem precisa se separar do fundo por valor, não só por cor; também ajuda a ver flashes.
9. **Tamanho real do celular**: ver quadros reduzidos a ~360 px de largura; detalhe que some nesse tamanho não conta, e texto ilegível ali é erro.
10. **Áudio**: forma de onda (`showwavespic`) e espectrograma (`showspectrumpic`) de cada emenda; cliques aparecem como linhas verticais finas no espectrograma.
11. **Registrar** cada achado com código, tempo, gravidade e correção, e reconferir só os pontos corrigidos.

### Gaps
- Não achei fonte primária (ex.: livro ou blog de supervisor) descrevendo explicitamente o truque do espelho e a checagem em cinza; são práticas tradicionais de desenho, citadas aqui como inferência.
- Não encontrei estudos sobre quantos quadros amostrar para cobrir erros de movimento; a sugestão "12 quadros seguidos em cada ponto suspeito" é proposta.
