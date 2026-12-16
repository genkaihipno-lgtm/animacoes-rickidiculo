# Câmera real e virtual para vídeos animados (mundo 3D + bonecos 2.5D, three.js, 60 fps, 9:16 e 16:9)

Legenda de força da evidência: **[F]** fonte primária/oficial ou código de referência; **[M]** guia de produção/blog sério, regra de ofício; **[C]** conta minha (derivada das fontes ou da matemática, conferir); **[GK]** conhecimento geral sem fonte verificada nesta pesquisa (tratar como sugestão).

---

## 1. Tamanhos de plano, ângulos, composição, regras de 180°/30°, cobertura, e o que muda no 9:16

### Takeaway
As regras clássicas valem por código: câmera de um lado só da linha de ação (180°), troca de plano só com ≥30° de ângulo **e** ≥20% de mudança de tamanho (senão vira jump cut), lead room na direção do olhar/movimento, headroom pequeno. No 9:16, a ação fica no centro horizontal e na faixa do meio vertical; empurrar (push-in) funciona melhor que travelling lateral; dois personagens lado a lado não cabem bem.

### Cited Findings
- 180°: a câmera fica de um lado da linha imaginária criada pelos personagens; quebrar a regra desorienta e sinaliza desconforto. [M] — [StudioBinder, 180 degree rule](https://www.studiobinder.com/blog/what-is-the-180-degree-rule/)
- 30°: mover a câmera pelo menos 30° no semicírculo antes de enquadrar um novo plano da mesma ação. [M] — [Grammar of the Shot (Bowen), O'Reilly](https://www.oreilly.com/library/view/grammar-of-the/9780240521213/Chapter04g.html)
- Layout de CG: ao cortar entre câmeras, pelo menos 20% de mudança no tamanho do sujeito **e** 30° de mudança de ângulo (para evitar jump cut). [M] (snippet do artigo; página bloqueada para leitura completa) — [CG Channel, 10 essential tips CG layout (Arem Kim, 2018)](https://www.cgchannel.com/2018/10/10-essential-tips-to-improve-your-cg-layout-work/)
- Lead room: deixar mais espaço à frente do movimento do que atrás. Pouco headroom corta a cabeça se o sujeito se mexer ou deixa o plano apertado. [M] — [LibreTexts, Video Composition](https://human.libretexts.org/Courses/City_College_of_San_Francisco/Video_Production_Handbook_I/08%3A_Video_Aesthetics/8.05%3A_Video_Composition)
- Headroom de partida ≈ o tamanho da testa do sujeito. [M, fonte fraca] — [Fiveable, composition rules](https://fiveable.me/tv-studio-production/unit-4/composition-rules/study-guide/ZE2HKDn2qBZntFeG)
- 9:16 tem lógica própria: reaproveitar posições do horizontal costuma desequilibrar o quadro porque o olho percorre o quadro vertical de outro jeito. [M] — [StudioBinder, vertical video](https://www.studiobinder.com/blog/vertical-video/)
- Canon: no vertical, manter o sujeito centralizado. [M] — [Canon AU, vertical video tips](https://www.canon.com.au/get-inspired/essential-vertical-video-shooting-tips-inyourfayes)
- Guia de drama vertical (fonte única, não padrão): dividir em faixas superior/meio/inferior e manter o sujeito na do meio; push-in funciona melhor que dolly lateral; não pôr duas pessoas lado a lado; espaço negativo vertical como narrativa. [M, fraca] — [DEV, Vertical video composition for drama 2026](https://dev.to/cartney/vertical-video-composition-for-drama-the-2026-guide-567l)
- Zonas seguras TikTok (1080×1920): 108 px em cima, 320 px embaixo, 60 px à esquerda, 120 px à direita. Specs mudam: conferir com o arquivo oficial. [M] — [Ignite Social Media, safe zones](https://www.ignitesocialmedia.com/content-creation/what-are-the-safe-zones-for-tiktoks-and-instagram-reels/)
- Reels: área 1010×1280 px, 220 px do topo e 420 px do fundo. [M] — mesma fonte acima.
- Ação de luta mantida perto do centro do quadro para o olho não viajar longe (decidido no storyboard), em Demon Slayer. [M] — [Siraudin, Demon Slayer visual grammar](https://jbsiraudin.github.io/blog/demon-slayer-visual-grammar)

### Inferences
- [C] Para o projeto (regra 8 do dono: texto entre 10% e 62% da altura): em 1920 px de altura, texto entre y=192 e y=1190. A zona de rosto/olhos do personagem em plano médio pode ficar perto de 1/3 superior (y≈640), deixando legenda entre 0,45 e 0,62 sem cobrir a demonstração (regra 9).
- [C] Checagem automática de corte: entre dois planos consecutivos do mesmo sujeito, calcular `Δângulo = ângulo entre (cam1−alvo) e (cam2−alvo)` e `Δtamanho = |h1/h2 − 1|` (h = altura do personagem projetada na tela). Reprovar se `Δângulo < 30°` **e** `Δtamanho < 0,20`.
- [C] Checagem de 180°: linha de ação = segmento entre os dois personagens (A→B). Para cada câmera, `lado = sign(cross2D(B−A, cam−A))` no plano do chão. Se o sinal muda entre cortes sem um plano de transição (câmera atravessando a linha em movimento contínuo ou plano neutro sobre a linha), marcar erro.
- [C] Direção de tela: personagem que sai pela direita do quadro entra pela esquerda no plano seguinte; checar o sinal de `velocidade.x` em espaço de tela entre os planos.
- [GK] Tamanhos de plano (padrão de ofício): plano geral (corpo inteiro + muito cenário), conjunto, americano (joelhos), médio (cintura), médio-próximo (peito), close (ombros/rosto), primeiríssimo plano (olhos), detalhe/insert (objeto). Cobertura mínima de uma conversa: master + plano de cada um (single) + over-the-shoulder (OTS) + inserts dos objetos. No 9:16 o OTS funciona com o ombro em primeiro plano ocupando uma lateral baixa e o rosto do outro no terço superior; "two-shot" lado a lado funciona mal (um em cima/um atrás em profundidade é melhor).
- [GK] Ângulo: plongée (de cima) diminui o personagem, contra-plongée (de baixo) dá poder; holandês (câmera inclinada) = desequilíbrio, usar só com motivo e por poucos segundos.

### Gaps
- Não consegui ler a página completa da CG Channel (403) nem o guia de tamanhos de plano da StudioBinder; as definições de tamanhos de plano acima são de conhecimento geral.
- O paper acadêmico sobre teoria de filmagem vertical (IAFOR) só apareceu como trecho.

---

## 2. Movimentos de câmera: motivação, velocidades e durações; pan sem judder (regra dos 7 s) convertida para 60 fps

### Takeaway
A RED dá a regra de ofício: pan de no máximo **uma largura de quadro a cada 7 s** a 24 fps com obturador de 180°; é uma regra empírica, não um limite rígido, e mais quadros por segundo reduzem o judder. A 60 fps sem motion blur (render CG puro), a conta de deslocamento por quadro dá margem de ~2,5× (≈1 largura a cada 2,8 s), mas render sem blur é mais "estroboscópico", então usar margem.

### Cited Findings
- "Pan no faster than a full image width every seven seconds"; vale para 24 fps e obturador 180°; não fica inassistível logo acima disso nem perfeito abaixo. Exemplo da página: pan de 3 s treme, de 7 s fica suave. [F] — [RED 101, camera panning speed](https://www.reddigitalcinema.com/red-101/camera-panning-speed); [RED support, panning speed best practices](https://support.red.com/hc/en-us/articles/360019775433-Panning-Speed-Best-Practices)
- Lente mais longa (ou sensor menor) exige girar fisicamente mais devagar para o mesmo efeito na tela (a regra é em larguras de quadro, não em graus). [F] — [RED 101](https://www.reddigitalcinema.com/red-101/camera-panning-speed)
- Taxa de quadros maior (48/60 fps) reduz judder sem precisar desacelerar o pan; obturador maior = mais liso e borrado, menor = mais nítido e picotado. A RED não dá multiplicador. [F] — mesma fonte.
- Um guia coreano converte a regra da RED para "pixels por quadro" e diz que é regra de experiência, não limiar experimental. [M] (só snippet; página 403) — [wikidocs 06-1](https://wikidocs.net/461600)
- O manual antigo da ASC tinha tabelas de "Critical Panning Speed" por distância focal, obturador e velocidade (não encontrei a tabela). [M, fórum] — [Creative COW](https://creativecow.net/forums/thread/pan-speedsae/)
- Pan = câmera fixa no lugar, a cabeça gira; revela o ambiente. [M] — [CG Wire, Camera work in animation 2026](https://blog.cg-wire.com/camera-work-in-animation/)

### Inferences
- [C] Conta do pan: 1 largura/7 s a 24 fps = 1/168 da largura por quadro ≈ **0,6% da largura por quadro** (6,4 px/quadro em 1080 px de largura). A 60 fps, o mesmo deslocamento por quadro dá 6,4 × 60 = **≈386 px/s**, ou seja 1 largura a cada **≈2,8 s**. Recomendo, para render sem motion blur, alvo conservador de **≤4–5 px/quadro em 1080 px (≈240–300 px/s, 1 largura em 3,6–4,5 s)**; acima disso, pôr motion blur ou transformar em whip pan (rápido o bastante para ser borrão intencional).
- [C] Em graus: largura do quadro = FOV horizontal. Exemplo 16:9 com `setFocalLength(35)` em three.js → FOV horizontal ≈ 53°; 7 s/largura = 7,6°/s a 24 fps; equivalente a 60 fps ≈ 19°/s (≈0,32°/quadro). Exemplo 9:16 com `setFocalLength(35)` → FOV horizontal ≈ 31,4° → 60 fps ≈ 11°/s. **Lente longa ou quadro vertical estreito = pan mais lento em graus.** Fórmula: `graus_por_s_max = hFOV / T_largura`, com `T_largura` ≈ 2,8 s (limite) a 4,5 s (confortável) a 60 fps.
- [C] O pior caso de judder é a parte rápida do meio de um pan com easing: checar a velocidade **de pico**, não a média (com easeInOutCubic o pico é 1,5× a média; com easeInOutSine ≈1,57×).
- [GK] Motivação de cada movimento (regra de ofício: todo movimento tem motivo — seguir alguém, revelar algo, mudar emoção):
  - Pan/tilt: seguir olhar ou ação, revelar. Tilt para cima = grandeza/revelação de altura.
  - Dolly/push-in: aproximar emocionalmente (descoberta, tensão). Pull-out: isolamento, revelar contexto, final de cena.
  - Truck (lateral): acompanhar quem anda; gera paralaxe (fundo e frente em velocidades diferentes) — ótimo para mostrar que o mundo 3D é 3D.
  - Pedestal/crane: mudar de nível (de um objeto na mesa até o rosto; abertura e fechamento de cena).
  - Arco/orbit: momento heroico, transformação, "giro em volta" na luta. Cuidado: num arco de 180° você cruza a linha.
  - Tracking/follow: perseguição, corrida.
  - Handheld: urgência, documentário, caos; ruído baixo.
  - Whip pan: transição rápida/comédia; 6–12 quadros a 60 fps com borrão.
- [GK] Durações típicas a 60 fps (sugestão de partida, sem fonte numérica nesta pesquisa): push-in lento emocional 2–4 s (120–240 quadros) com pequena variação de distância (5–15%); push-in rápido de susto 0,3–0,5 s (18–30 quadros); travelling acompanhando = velocidade do personagem; whip pan 0,1–0,2 s; abertura de cena com crane 3–5 s. Segurar o quadro parado ≥0,5 s (30 quadros) no começo e no fim do movimento para o olho "assentar".

### Gaps
- Não achei uma fonte primária com limite de judder em °/s nem a tabela da ASC; os números a 60 fps são conta minha a partir da regra da RED.
- Não achei estudo com durações "típicas" de cada movimento em segundos; os números da lista de movimentos são sugestão de ofício.

---

## 3. Zoom vs dolly, dolly zoom (Vertigo) e conversão distância focal ↔ FOV vertical do three.js (9:16 e 16:9)

### Takeaway
Dolly move a câmera (muda a perspectiva, gera paralaxe); zoom só muda o FOV (amplia a imagem, sem paralaxe). Dolly zoom: manter `largura_visível = 2·d·tan(FOV/2)` constante. No three.js o `fov` é **vertical**, então em 9:16 a mesma focal dá um FOV vertical bem maior do que em 16:9.

### Cited Findings
- Distância = largura da cena / (2·tan(FOV/2)); largura = 2·d·tan(FOV/2). Ex.: FOV 90° a 2 m → largura 4 m. [F] — [Wikipedia, Dolly zoom](https://en.wikipedia.org/wiki/Dolly_zoom)
- Efeito: o sujeito mantém o tamanho e o fundo estica ou comprime. Dolly-in + zoom-out empurra o fundo para longe (Poltergeist); dolly-out + zoom-in aproxima o fundo. Lente longa achata a profundidade, curta exagera. Criado por Irmin Roberts para Vertigo; usado em Jaws (1975) na percepção de Brody. [F] — mesma fonte.
- three.js `PerspectiveCamera`: `fov` vertical em graus (padrão 50), `filmGauge` padrão 35 mm, `zoom` padrão 1, `setFocalLength()`, `getFocalLength()`, `getEffectiveFOV()` (considera `zoom`), `setViewOffset()`; chamar `updateProjectionMatrix()` depois de mudar. [F, mas a página buscada veio só como índice; dados confirmados pelo conhecimento da API — conferir em threejs.org/docs/pages/PerspectiveCamera.html] — [three.js docs](https://threejs.org/docs/#api/en/cameras/PerspectiveCamera)

### Inferences
- [C, a partir do código-fonte do three.js que conheço: `getFilmHeight() = filmGauge / max(aspect, 1)`, `getFilmWidth() = filmGauge * min(aspect, 1)`; `fov = 2·atan(filmHeight / (2·f))` — conferir na versão instalada]:
  - **16:9 (aspect 1,778)**: altura do filme = 35/1,778 ≈ 19,7 mm; largura 35 mm.
  - **9:16 (aspect 0,5625)**: altura do filme = 35 mm; largura ≈ 19,7 mm. Ou seja, `setFocalLength(f)` no 9:16 dá **horizontal** igual ao **vertical** do 16:9.

  | focal (setFocalLength) | FOV vertical 16:9 | FOV vertical 9:16 | FOV horizontal 9:16 | uso |
  |---|---|---|---|---|
  | 18 mm | 57,3° | 88,4° | 57,3° | ultra-angular, comédia exagerada, cenário apertado |
  | 24 mm | 44,6° | 72,2° | 44,6° | ação, plano geral, ambientes |
  | 35 mm | 31,4° | 53,1° | 31,4° | "neutro" de conversa/andar |
  | 50 mm | 22,3° | 38,6° | 22,3° | médio/close natural |
  | 85 mm | 13,2° | 23,3° | 13,2° | close de tensão, retrato, fundo comprimido |
  | 135 mm | 8,3° | 14,8° | 8,3° | tele forte: perseguição comprimida, espionagem |

  - O padrão `fov: 50` do three.js equivale a ~21 mm no 16:9 e ~37,5 mm no 9:16 (porque a altura do filme muda).
  - **Regra prática:** escrever as câmeras em mm via `setFocalLength` e deixar o three.js calcular o fov; assim o mesmo plano em 9:16 e 16:9 mantém a **largura** (16:9 vertical ↔ 9:16 horizontal) em vez de a altura. Se quiser manter a altura do personagem igual entre os formatos, fixe o `fov` vertical direto.
- [C] Dolly zoom em three.js (fov é vertical, então use a **altura** visível H no plano do sujeito):
  ```ts
  // H = altura visível no plano do alvo, mantida constante
  const H = 2 * d0 * Math.tan(THREE.MathUtils.degToRad(fov0) / 2);
  // para cada quadro, escolha o fov (ou a distância) e derive o outro:
  const fov = lerp(fov0, fov1, ease(t));
  const d   = H / (2 * Math.tan(THREE.MathUtils.degToRad(fov) / 2));
  camera.position.copy(alvo).addScaledVector(direcaoParaTras, d);
  camera.fov = fov; camera.updateProjectionMatrix();
  ```
  Exemplo: personagem de 1,7 m ocupando 60% da altura → H ≈ 2,83 m. FOV de 50° → d ≈ 3,04 m; FOV de 20° → d ≈ 8,03 m. Durações [GK]: 1–3 s (60–180 quadros), easeInOut, só uma vez por vídeo e com motivo (revelação, choque).
- [C] Push-in por zoom (só fov) não mexe a paralaxe → parece "foto ampliada"; no mundo 3D com bonecos 2.5D (planos de papel) o dolly real revela as camadas e é o que vende a profundidade. Zoom puro serve para imitar câmera de documentário/reality (comédia) ou "snap zoom".
- [C] Bonecos de papel são planos: lente muito angular perto deles e câmera muito de lado entregam a espessura zero. Manter o ângulo entre o eixo da câmera e a normal do papel < ~60° (ou usar o billboard/esqueleto 3D do `boneco25`) — sugestão a validar no estúdio.

### Gaps
- Não li a página do PerspectiveCamera diretamente (veio o índice); conferir `getFilmHeight` no código instalado (`node_modules/three/src/cameras/PerspectiveCamera.js`).

---

## 4. Lentes e profundidade de campo: angular para ação/comédia, tele para tensão, bokeh, rack focus e DOF falso em 3D/2.5D

### Takeaway
Angular exagera distâncias e movimento (ação, comédia, espaços pequenos); tele comprime e isola (tensão, intimidade). Em three.js, DOF real custa caro numa GPU integrada; o barato é DOF falso por camadas (fundo desfocado pré-borrado, primeiro plano borrado) e rack focus animando qual camada está nítida.

### Cited Findings
- Lente longa achata a profundidade (distâncias no eixo parecem menores); lente curta exagera. [F] — [Wikipedia, Dolly zoom](https://en.wikipedia.org/wiki/Dolly_zoom)
- Anime feito com ferramentas 3D é invariavelmente processado para parecer 2D e manter a estética chapada. [M, acadêmico] — [Cardiff (Chung)](https://orca.cardiff.ac.uk/id/eprint/188094/)

### Inferences
- [GK] Escolha de lente por emoção (regra de ofício, Blain Brown/ASC — não li as fontes nesta pesquisa): 18–24 mm (16:9) para ação, comédia, quartos pequenos e "cara na câmera"; 35 mm neutro; 50 mm natural; 85–135 mm para tensão, isolamento, olhar à distância. Em 9:16 usar as mesmas focais (com o cálculo do three.js acima a largura fica equivalente).
- [GK] Close com angular muito perto (≤24 mm a <1 m) deforma rosto: bom para comédia, ruim para emoção.
- [C] DOF falso barato para o projeto: (1) fundo do mundo renderizado e borrado em camada separada (ou `BokehPass` do three.js só em planos parados, se a GPU aguentar); (2) objeto em primeiro plano com blur e escurecido (sensação de profundidade); (3) rack focus = cross-fade de 0,5–1 s (30–60 quadros) entre "frente nítida/fundo borrado" e o contrário, com easeInOut; (4) personagem 2.5D sempre nítido (plano focal nele). Raio de blur sugerido [GK]: 4–12 px em 1080 p para fundo, proporcional à distância do plano focal.
- [C] Lupa (regra 17 do dono) é, em linguagem de câmera, um insert com tele/macro: cortar ou fazer push-in para o objeto pequeno com DOF raso, fundo bem borrado — vende a escala minúscula (miniatura).

### Gaps
- Não consegui fontes primárias (Blain Brown, ASC Manual) com números de lente por gênero; ficaram como conhecimento geral.
- Não medi o custo do `BokehPass` na Intel UHD.

---

## 5. Câmera virtual em animação e jogos: rigs, look-ahead, molas/damping, zona morta, shake (trauma + Perlin), shake de impacto, câmera de anime, layout/previs

### Takeaway
O padrão consolidado é o do GDC 2016 (Squirrel Eiserloh): **trauma** 0–1 que decai, **shake = trauma²** (ou ³), deslocamento e rotação = máximo × shake × ruído suave (Perlin) com canais desencontrados. Números de referência: Bevy usa 20 px e 10° no máximo, decaimento 0,5/s; o recipe do Godot usa 100×75 px, 0,1 rad, decaimento 0,8/s. No anime (Demon Slayer), o shake é animado a 24 fps sobre animação a 12 fps, a câmera é "empurrada" na direção do golpe e há um quadro de impacto de alto contraste.

### Cited Findings
- Talk do GDC 2016 de Squirrel Eiserloh (SMU Guildhall) sobre matemática de câmera (screen shake, split screen), grátis no YouTube do GDC. [F] — [Game Developer, Sprucing up cameras with math](https://gamedeveloper.com/programming/video-sprucing-up-cameras-with-math)
- O conceito de "trauma" como float 0–1 e o uso de ruído Perlin vêm desse talk (crédito dado em implementação Unity). [M] — [Unity3D-PerlinCameraShake](https://github.com/baratgabor/Unity3D-PerlinCameraShake)
- Bevy (exemplo oficial): `TRAUMA_DECAY_PER_SECOND = 0.5` (zera em 2 s a partir de 1), `TRAUMA_EXPONENT = 2`, `MAX_ANGLE = 10°`, `MAX_TRANSLATION = 20 px`, `NOISE_SPEED = 20` (t = segundos × 20), `TRAUMA_PER_PRESS = 0.4` (limitado a 1). Ruído Perlin 1D em t, t+100, t+200 para rolagem, x, y. Reset do transform antes da lógica e shake aplicado depois (a lógica nunca "vê" o shake). [F] — [Bevy 2d_screen_shake.rs](https://docs.rs/bevy/0.17.3/src/2d_screen_shake/2d_screen_shake.rs.html); [Bevy example](https://bevy.org/examples/camera/2d-screen-shake/)
- Godot recipe: `decay = 0.8`, `max_offset = (100, 75) px`, `max_roll = 0.1 rad` (usar com moderação), `trauma_power = 2` (sugere 2 ou 3), ruído OpenSimplex `period = 4`, `octaves = 2`, sementes diferentes por eixo. [M] — [KidsCanCode, Screen shake](https://kidscancode.org/godot_recipes/3.x/2d/screen_shake/)
- Cinemachine (Unity): ruído "Basic Multi-Channel Perlin" com Amplitude Gain (0 = mudo, 1 = perfil) e Frequency Gain (maior = treme mais rápido); recomenda animar os ganhos para subir/descer o ruído; Pivot Offset dá deslocamento coerente com a rotação. [F] — [Unity Cinemachine docs](https://docs.unity3d.com/Packages/com.unity.cinemachine@3.1/manual/CinemachineBasicMultiChannelPerlin.html)
- Demon Slayer (ufotable): ação a 12 fps ("em dois"), câmera lenta "em um"; shake animado a 24 fps para suavizar; câmera empurrada na direção de cada golpe (borrão artificial); golpe muitas vezes em 1 quadro com troca brusca de pose; ritmo preparo (longo) → golpe (curto) → relaxa (longo); quadro de impacto = quadro bem contrastado no contato; brilho antes do golpe de espada; 5 ataques em 8 s no trecho analisado. [M] — [Siraudin, Demon Slayer visual grammar](https://jbsiraudin.github.io/blog/demon-slayer-visual-grammar)
- Camera shake simula câmera na mão, de tremor sutil a balanço forte; Satoshi Kon usava tremidas curtas de impacto (Paranoia Agent, Paprika). [M] — [Brush Ninja glossary](https://brush.ninja/glossary/animation/camera-shake)
- John Nesky (câmera de Journey), GDC 2014, "50 Camera Mistakes": "Cameras are most noticeable when they fail". [F] — [GDC Vault](https://gdcvault.com/play/1020460/50-Camera); [Game Developer](https://gamedeveloper.com/design/video-50-common-game-camera-mistakes----and-how-to-fix-them)
- Fãs criticam movimentos 3D falsos de 360° em anime quando a animação vira CG óbvio. [M, fórum, fraco] — [ANN Answerman forum](https://www.animenewsnetwork.com/bbs/phpBB2/viewtopic.php?p=5001081)

### Inferences
- [C] Shake por trauma pronto para o estúdio (determinístico por quadro, essencial no Remotion — nunca `Math.random()` solto):
  ```ts
  // trauma(f): soma de impactos { f0, amount } com decaimento linear (ou exponencial)
  const trauma = (f: number) => Math.min(1, impactos.reduce((s, i) =>
      f < i.f0 ? s : s + Math.max(0, i.amount - DECAY_POR_S * (f - i.f0) / 60), 0));
  const shake = Math.pow(trauma(f), 2);           // 2 (padrão) ou 3 (mais seco)
  const t = (f / 60) * FREQ;                       // FREQ ~ 8–20 "unidades de ruído"/s
  camera.position.x += MAX_POS * shake * noise1D(t);
  camera.position.y += MAX_POS * shake * noise1D(t + 100);
  camera.rotation.z += MAX_ROLL * shake * noise1D(t + 200);
  // aplicar DEPOIS do rig e restaurar antes do próximo cálculo
  ```
- [C] Conversão dos números de referência para 1080×1920: Bevy 20 px ≈ 1,9% da largura; Godot 100 px ≈ 9% da largura (muito forte para vídeo). Sugestão de partida: soco leve trauma 0,3 (pico ≈ 0,09 × máx), soco forte 0,6, explosão/golpe final 1,0; `MAX_POS` ≈ 2–3% da largura (22–32 px em 1080), `MAX_ROLL` 1–3° (bem menor que os 10° do Bevy, que é demonstração), decaimento 1,5–3/s (golpe some em 0,3–0,6 s). Em câmera 3D, converter px para metros no plano do alvo: `m_por_px = H_visivel / 1920`; ou girar a câmera (yaw/pitch) em vez de transladar: `Δθ ≈ px / 1920 × fov_vertical`.
- [C] Handheld ambiente (não impacto): trauma fixo baixo (0,15–0,25) com FREQ menor (≈1–3) → balanço lento; o impacto soma por cima.
- [C] "Empurrão" de câmera do anime: além do ruído, deslocar a câmera 1–3% da largura na direção do golpe em 2–4 quadros (a 60 fps) e voltar com mola em ~10–20 quadros. Combina com a regra 19 do dono (pausa do golpe em câmera lenta, nunca quadro congelado).
- [C] Quadro de impacto: 1–3 quadros a 60 fps (≈ 1 quadro "em dois" a 24 fps é 2,5 quadros a 60) com cores invertidas/silhueta alto contraste. **Atenção a clarão**: a checagem automática do projeto já procura clarões; manter quadro de impacto ≤ 3 por segundo e evitar branco cheio piscando (fotossensibilidade) [GK].
- [GK] Rig de câmera virtual: separar em camadas (alvo → rig de seguir com mola → offset de enquadramento → ruído/shake → lente). Look-ahead: apontar para `alvo + velocidade × 0,3–0,6 s` para dar lead room automático. Zona morta: a câmera só se mexe quando o alvo sai de um retângulo central (ex.: 10–20% da tela), evita câmera "nervosa". Mola criticamente amortecida (sem overshoot) para seguir; tempo de meia-vida 0,1–0,3 s para seguir rápido, 0,5–1 s para cinemático.
  ```ts
  // mola criticamente amortecida (determinística se integrada quadro a quadro desde o início do plano)
  // omega = 2 / tempoSuavizacao
  const x = omega * dt, exp = 1 / (1 + x + 0.48*x*x + 0.235*x*x*x);
  const change = cur - target, temp = (vel + omega * change) * dt;
  vel = (vel - omega * temp) * exp;  cur = target + (change + temp) * exp;
  ```
  (fórmula do SmoothDamp de Game Programming Gems 4 — [GK], conferir). No Remotion cada quadro é renderizado isolado: integrar a mola desde o quadro 0 do plano (ou usar `spring()` do Remotion) para dar o mesmo resultado em qualquer bloco de render.
- [GK] Layout/previs em estúdio: o layout define câmera, lente e posição antes da animação; câmeras com nome (como o `mapa.ts` do mundo do Ivou) são o equivalente.

### Gaps
- Não assisti ao talk do Eiserloh nem ao do Nesky; os números de shake vêm de implementações que citam o talk, não do talk. A lista completa dos 50 erros não foi encontrada em texto.
- Não encontrei fonte com amplitude de shake "padrão de cinema/anime" em px; os números do projeto são sugestão.
- Speed lines, smears e ângulo holandês em anime: sem fonte numérica encontrada.

---

## 6. Curvas de animação de câmera: keyframes, ease in/out, bézier, overshoot, evitar movimento robótico

### Takeaway
Câmera quase nunca anda linear: começa e termina devagar (slow in / slow out), com o meio mais rápido; overshoot só em movimento de impacto/cômico. A velocidade de pico do easing é a que precisa respeitar o limite de judder.

### Cited Findings
- Animar os ganhos de ruído para subir e descer o efeito (em vez de ligar/desligar) é a recomendação da Cinemachine. [F] — [Unity Cinemachine docs](https://docs.unity3d.com/Packages/com.unity.cinemachine@3.1/manual/CinemachineBasicMultiChannelPerlin.html)
- Na luta de anime, ritmo longo-curto-longo (preparo longo, golpe curto, relaxa longo). [M] — [Siraudin](https://jbsiraudin.github.io/blog/demon-slayer-visual-grammar)
- Perlin usa a curva de fade `6t⁵ − 15t⁴ + 10t³` (smootherstep) para interpolar sem quinas. [F] — [Bevy 2d_screen_shake.rs](https://docs.rs/bevy/0.17.3/src/2d_screen_shake/2d_screen_shake.rs.html)

### Inferences
- [GK/C] Quando usar cada curva (sugestão de partida):
  | movimento | curva | pico de velocidade ÷ média |
  |---|---|---|
  | push-in/pull-out emocional, crane, arco | easeInOutSine ou cubic-bezier(0.45,0,0.55,1) | ≈1,57 / ≈1,5 |
  | travelling que acompanha personagem já andando | linear no meio + ease curto (0,3–0,5 s) nas pontas | ≈1,1–1,2 |
  | chegada rápida (susto, snap zoom) | easeOutExpo / easeOutCubic | alto no começo |
  | partida para fora (sair de cena) | easeInCubic | alto no fim |
  | "câmera de impacto"/comédia | easeOutBack (overshoot 5–10%) ou mola subamortecida | — |
  | rack focus, fade de DOF | easeInOutQuad | — |
  - smootherstep `6t⁵−15t⁴+10t³` é ótima para câmera: aceleração começa e termina em zero (sem tranco).
- [C] Evitar "robô": (1) não mover posição e alvo com a mesma curva e o mesmo tempo — deixar o alvo (lookAt) liderar 3–6 quadros ou usar mola mais rápida no alvo; (2) acrescentar handheld muito leve (trauma 0,05–0,1) em planos "parados"; (3) segurar 0,5–1 s parado antes e depois; (4) não emendar dois movimentos com velocidade zero no meio sem motivo (usar curvas contínuas tipo Catmull-Rom / `CatmullRomCurve3` para trajetórias com vários pontos).
- [C] Checagem automática de curva: derivar a posição da câmera quadro a quadro; marcar (a) tranco (variação de aceleração acima de um limiar entre quadros), (b) pico de velocidade em tela acima do limite de pan da seção 2, (c) quadros com velocidade exatamente constante por mais de X s em movimento longo (linear "robótico").

### Gaps
- Não busquei fontes primárias de curvas (ex.: livro de Richard Williams, docs de graph editor); a tabela é ofício geral.

---

## 7. Erros comuns de câmera e checagens automáticas

### Takeaway
Os erros clássicos são: movimento sem motivo, câmera mexendo o tempo todo, cruzar a linha, cortar entre enquadramentos parecidos (jump cut), câmera dentro da geometria, horizonte torto sem querer, pan rápido demais (judder) e câmera que "aparece" quando falha. Quase todos dá para checar por código antes do render.

### Cited Findings
- "Cameras are most noticeable when they fail" — Nesky. [F] — [Game Developer, 50 common game camera mistakes](https://gamedeveloper.com/design/video-50-common-game-camera-mistakes----and-how-to-fix-them)
- Cruzar a linha de 180° desorienta. [M] — [StudioBinder](https://www.studiobinder.com/blog/what-is-the-180-degree-rule/)
- Jump cut: corte sem 30° de ângulo e 20% de tamanho. [M] — [Grammar of the Shot](https://www.oreilly.com/library/view/grammar-of-the/9780240521213/Chapter04g.html); [CG Channel](https://www.cgchannel.com/2018/10/10-essential-tips-to-improve-your-cg-layout-work/)
- Pan rápido gera judder (3 s por largura treme a 24 fps). [F] — [RED 101](https://www.reddigitalcinema.com/red-101/camera-panning-speed)
- Fazer crop de master 16:9 para 9:16 perde contexto; preferir enquadrar nativo em 9:16. [M] — [Adobe, vertical videos](https://www.adobe.com/creativecloud/video/discover/vertical-videos)
- Rotação de shake deve ser usada com moderação. [M] — [KidsCanCode](https://kidscancode.org/godot_recipes/3.x/2d/screen_shake/)

### Inferences
- [C] Lista de checagens automáticas para o projeto (rodar nos dados da cena, como a "ficha por quadro" que já existe):
  1. **Câmera dentro da geometria**: raycast/AABB da posição da câmera contra o mundo (paredes, móveis) e `near` plane; erro se dentro. Também raycast câmera→rosto do personagem: se bater em móvel/parede, o personagem está oculto.
  2. **Corte com jump cut**: Δângulo < 30° e Δtamanho < 20% (seção 1).
  3. **Linha de 180°**: troca de sinal do lado sem plano neutro (seção 1).
  4. **Horizonte torto**: `|roll|` > 0,5° fora de planos marcados como "holandês" ou shake.
  5. **Judder**: velocidade de pico em tela > ~5 px/quadro em 1080 sem motion blur e sem marca de whip pan (seção 2).
  6. **Movimento constante**: % do tempo com câmera em movimento; se > ~80% num trecho calmo, sinalizar (sugestão [GK]: alternar planos parados e movimentos; luta pode ser mais).
  7. **Movimento sem motivo**: cada movimento no código precisa de um campo `motivo` (seguir, revelar, emoção, impacto); sem motivo = aviso.
  8. **Enquadramento cortado** (regra 12 do dono): projetar a caixa do personagem/demonstração na tela; se sair do quadro, exigir movimento de câmera em vez de corte.
  9. **Zona segura/legenda**: personagem principal e texto dentro de 10–62% da altura (regra 8) e margens do TikTok (108/320/60/120 px).
  10. **Lead room**: se o personagem olha/anda para a direita, o centro dele deve estar à esquerda do meio (ex.: x de tela entre 0,33 e 0,45 em 16:9; no 9:16, deslocamento menor, 0,40–0,48).
  11. **Shake determinístico**: nenhum `Math.random()` na câmera; mesmo quadro renderizado em blocos diferentes tem que dar a mesma pose.

### Gaps
- A lista completa do Nesky não foi lida; os limiares 80% e as faixas de lead room em tela são sugestões minhas, não de fonte.
