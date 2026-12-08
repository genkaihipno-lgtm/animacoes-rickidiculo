# Implementação de efeitos de demonstração científica em three.js + Remotion (notebook Intel UHD)

Observação geral: o projeto local já usa `ThreeCanvas`, `random()`, `EffectComposer`/Bloom, `InstancedMesh` e `delayRender` em 24 arquivos de `projeto/estudio/src` (ex.: `videos/microondas/Micro.tsx`, `videos/davi10/Davi10.tsx`, `videos/pisa/lensblur.ts`), além de `projeto/estudio/scripts/render-blocks.mjs`. Os componentes novos devem seguir o mesmo padrão (verificado por busca local, não por fonte externa).

## 1. Remotion + three.js: determinismo (tudo é função do frame)

### Takeaway
No Remotion cada frame é renderizado em abas separadas, fora de ordem e sem estado compartilhado; por isso toda animação precisa ser `f(frame)`: nada de `useFrame` do R3F, `Math.random`, relógio ou simulação que carregue estado entre frames. Usar `random(seed)` do Remotion, ruído com semente, fórmulas fechadas ou simulações pré-calculadas ("bake") em arrays.

### Cited Findings
- `<ThreeCanvas>` envolve o Canvas do React Three Fiber para permitir `useCurrentFrame()` dentro dele; as animações são escritas no markup, não em `useFrame()` — [Remotion: @remotion/three](https://www.remotion.dev/docs/three)
- Docs: "Instead of using React Three Fiber's useFrame API, you can (and must) write your animations fully declaratively using Remotion's useCurrentFrame" — [Remotion: ThreeCanvas](https://www.remotion.dev/docs/three-canvas)
- Durante o render, `<ThreeCanvas>` força `frameloop` para `'never'`; a cena só é redesenhada sob demanda — [Remotion: ThreeCanvas](https://www.remotion.dev/docs/three-canvas); um guia de terceiros diz que o wrapper chama `advance()` quando o frame muda (não oficial) — [instagit](https://instagit.com/remotion-dev/remotion/remotion-threejs-integration/)
- `<ThreeCanvas>` precisa das props `width` e `height` — [Remotion: ThreeCanvas](https://www.remotion.dev/docs/three-canvas)
- `<Sequence>` dentro do ThreeCanvas precisa de `layout="none"` (senão tenta renderizar uma `<div>`) — [Remotion: @remotion/three](https://www.remotion.dev/docs/three)
- Pacotes: `three`, `@react-three/fiber`, `@remotion/three`, `@types/three`. Existe também `ThreeWebGPUCanvas` (WebGPURenderer + TSL) — [Remotion: @remotion/three](https://www.remotion.dev/docs/three)
- `useVideoTexture()`/`useOffthreadVideoTexture()` estão deprecados; recomendam `@remotion/media` para vídeo como textura — [Remotion: @remotion/three](https://www.remotion.dev/docs/three)
- Regras anti-flicker: o componente deve dar a mesma saída para o mesmo frame, não depender de ordem, não animar com o vídeo pausado; evitar CSS animations; usar `delayRender()` ao carregar dados, esperar fontes antes de medir texto; `--concurrency=1` só mascara o problema (mais lento e sem garantia) — [Remotion: Flickering](https://www.remotion.dev/docs/flickering)
- `random(seed)` aceita número ou string e sempre devolve o mesmo valor 0–1 para a mesma semente; `random(null)` é aleatório de verdade; padrão por elemento: ``random(`x-${i}`)`` — [Remotion: random()](https://www.remotion.dev/docs/random)
- Simulações GPU clássicas (ping-pong FBO com curl noise) são **com estado**: cada frame lê a posição do frame anterior — [Qiita (ukonpower)](https://qiita.com/ukonpower/items/d0fee51bf3c181d4f71f); [Discourse: GPGPU Particles](https://discourse.threejs.org/t/gpgpu-particles/90558)

### Inferences
- Padrão recomendado (código de referência, não citado):
```tsx
const frame = useCurrentFrame();
const { fps } = useVideoConfig();
const t = sceneTime(frame, fps);           // ver seção 9 (time remap)
// tudo derivado de t: posição, cor, opacidade, uniforms
<mesh position={[Math.sin(t*2), 0, 0]} />
<shaderMaterial uniforms={{ uTime: { value: t } }} />  // atualizar a cada render
```
- Ping-pong FBO e física incremental (cannon, rapier) são incompatíveis com render fora de ordem. Saídas: (a) fórmula fechada `pos = f(seed, t)`; (b) "bake": rodar a simulação uma vez num script Node (ou em `useMemo` determinístico na carga do bundle, do frame 0 até o último) e guardar `Float32Array[frames][n*3]`, indexando por frame; (c) re-simular do 0 até `frame` a cada frame (só para N pequeno).
- Ruído com semente: `simplex-noise` v4 aceita um PRNG — `createNoise3D(alea('demo1'))` — mantém determinismo; em GLSL, ruído é puramente função das entradas, então já é determinístico (confirmar API da versão instalada).
- Texturas: carregar com `useTexture`/`TextureLoader` dentro de `delayRender()`/`continueRender()` ou `Suspense`; com `staticFile()` para assets locais.

### Gaps
- Não encontrei issue oficial que documente exatamente como `advance()` é chamado internamente; a afirmação vem de guia de terceiros.

## 2. Partículas (InstancedMesh vs Points, GPU determinística, contagens no Intel UHD)

### Takeaway
Para Remotion, a melhor abordagem é `THREE.Points` (ou InstancedMesh para partículas com forma 3D) com posição calculada no vertex shader a partir de `(semente, uTime)` — sem estado. Não achei benchmark confiável para Intel UHD; overdraw (muitas partículas grandes e sobrepostas, especialmente aditivas) é o principal custo.

### Cited Findings
- O padrão comum de partículas GPU com curl noise é ping-pong FBO: o fragment shader lê a textura de posições, calcula a nova e grava numa segunda; depois troca — [besthub.dev GPGPU](https://besthub.dev/articles/implementing-a-particle-effect-with-gpgpu-in-three-js-d00554ab7ae6); curl noise gera fluxo sem divergência (partículas giram sem se amontoar) — [kbladin/Curl_Noise](https://github.com/kbladin/Curl_Noise)
- Render com `THREE.Points` lendo a textura de posição no vertex shader e desenhando pontos aditivos — [Discourse: GPGPU Particles](https://discourse.threejs.org/t/gpgpu-particles/90558)
- Usuário relata que no Intel UHD 620 o exemplo de instancing do three.js rodava mal no Chrome e bem em outros navegadores; outro relata Chrome com o menor fps no Intel HD 530 — [Discourse: UHD 620](https://discourse.threejs.org/t/three-js-performance-on-intel-uhd-620-graphics/24676); [Discourse: merge/instance no integrado](https://discourse.threejs.org/t/merge-or-use-instance-and-native-render-make-no-difference-with-chrome-plus-integrated-graphics-card/12257)
- Teste de rasterização de pontos: com pontos pequenos e muito sobrepostos há grande queda em algumas GPUs (inclui linha UHD 730, unidades não confirmadas) — [aras-p WebGPU point raster](https://aras-p.info/files/temp/webgpu/20250823_webgpu-point-raster.html)
- Relato anedótico: ~500k partículas com fps decente em máquina não especificada, caindo nos milhões — [Discourse: 20-30 million particles](https://discourse.threejs.org/t/viewing-20-30-million-particles/18622)

### Inferences
- Partícula sem estado no vertex shader (exemplo de referência):
```glsl
attribute float aSeed;            // 0..1 por partícula (gerado com random(`p${i}`))
uniform float uTime; uniform float uLife;
void main(){
  float age = mod(uTime + aSeed*uLife, uLife);        // reinicia ciclicamente, determinístico
  float k = age/uLife;
  vec3 p = aStart + aVel*age + vec3(0.,-4.9,0.)*age*age; // balística fechada
  p += 0.15*vec3(snoise(vec3(aSeed*10., age, 0.)), ...); // "curl-like" sem estado: ruído da (seed, age)
  vec4 mv = modelViewMatrix*vec4(p,1.);
  gl_PointSize = uSize*(1.-k) * (300./-mv.z);
  gl_Position = projectionMatrix*mv;
}
```
  Curl noise verdadeiro exige integrar o campo (estado); a aproximação sem estado é deslocar por ruído avaliado em `(seed, age)` ou fazer bake das trajetórias.
- Material: `ShaderMaterial` com `transparent: true, depthWrite: false, blending: THREE.AdditiveBlending`; textura de sprite do Kenney Particle Pack (CC0, já no kit em `projeto/componentes/`), carregada com `delayRender`.
- Ponto de partida prudente para o notebook (estimativa, não medida): 5k–30k Points pequenos; 500–3.000 instâncias de malha low-poly em InstancedMesh. Medir com `npx remotion still` / bloco curto antes de escalar.
- InstancedMesh: atualizar `setMatrixAt` para cada i a partir de `f(frame)` e `instanceMatrix.needsUpdate = true`; reutilizar um `Object3D` dummy (sem alocar por frame).

### Gaps
- Nenhum benchmark confiável de contagem de partículas em three.js no Intel UHD foi encontrado; precisa medir no notebook.

## 3. Glow / bloom (custo e alternativas baratas)

### Takeaway
Bloom do pmndrs/postprocessing com `mipmapBlur` e limiar de luminância (material com `toneMapped={false}` e cor/emissive > 1) é a forma mais simples e eficiente de brilho seletivo; layers/composer duplo é mais caro. Alternativas mais baratas: sprites aditivos e shader fresnel.

### Cited Findings
- `mipmapBlur` é o padrão no BloomEffect; o número de níveis quase não afeta o custo porque o buffer encolhe rápido — [pmndrs BloomEffect docs](https://pmndrs.github.io/postprocessing/public/docs/class/src/effects/BloomEffect.js~BloomEffect.html)
- Recomendação da lib: `WebGLRenderer` com `powerPreference: "high-performance", antialias: false, stencil: false, depth: false` — [postprocessing README](https://cdn.jsdelivr.net/npm/postprocessing@6.39.6/README.md)
- Se não precisar limitar o bloom a objetos específicos, `BloomEffect` é mais performático que `SelectiveBloomEffect` — [pmndrs postprocessing GitHub](https://github.com/pmndrs/postprocessing)
- Brilho seletivo por limiar: `<meshStandardMaterial emissive="red" emissiveIntensity={2} toneMapped={false} />` ou `<meshBasicMaterial color={[2,0,0]} toneMapped={false} />`; tone mapping limita a 0–1 e impede passar do `luminanceThreshold` — [react-postprocessing Bloom](https://react-postprocessing.docs.pmnd.rs/effects/bloom)
- Moderadores do fórum preferem emissive acima de 1 + limiar em vez de layers — [Discourse: selective bloom](https://discourse.threejs.org/t/how-really-selectiveblooming-works-in-both-r3f-or-three/49478)
- UnrealBloomPass relatado com desempenho ruim em Intel (Safari/macOS) — [Discourse](https://discourse.threejs.org/t/unrealbloompass-poor-performance-on-macos-safari-with-intel/42606.md)

### Inferences
- Para o notebook: um único `EffectComposer` com `Bloom mipmapBlur luminanceThreshold={1} intensity≈1` e nada mais; evitar SSAO/DOF; se o render ficar lento, trocar por "glow falso": sprite/plano com textura radial em `AdditiveBlending` atrás do objeto, escala/opacity animadas por frame; ou shader fresnel (`pow(1.-dot(N,V), 3.)`) aditivo numa casca levemente maior.
- Atenção: com `depth: false` no renderer, verificar se a cena ainda precisa de depth buffer (o composer cria o seu).

### Gaps
- Sem benchmark medido de bloom mipmap em GPU integrada desktop.

## 4. Linhas de campo, ondas, setas e placas de Casimir

### Takeaway
Para linhas grossas usar `Line2`/`LineMaterial` (ou drei `<Line>`), que tem `dashed` + `dashOffset` animável por frame; `LineBasicMaterial.linewidth` > 1 é ignorado na maioria das plataformas. Ondas: deslocamento no vertex shader com fórmula fechada.

### Cited Findings
- `LineMaterial` tem `dashed`, `dashOffset`, `dashScale`, `dashSize`, `gapSize`, `linewidth` (px CSS, ou mundo com `worldUnits`), `alphaToCoverage`, `opacity`, `resolution` (precisa estar atualizado; `LineSegments2.onBeforeRender` faz isso) — [three.js LineMaterial.js](https://raw.githubusercontent.com/mrdoob/three.js/dev/examples/jsm/lines/LineMaterial.js)
- Linhas tracejadas exigem `computeLineDistances()`; `linewidth` >1 geralmente ignorado em WebGL; usar Line2/LineSegments2 para espessura — [three.js docs: LineDashedMaterial](https://threejs.org/docs/#api/en/materials/LineDashedMaterial) (resumo da ferramenta; verificar na versão instalada)

### Inferences
- Fluxo "andando" na linha: `material.dashOffset = -t * velocidade` (função do frame). Revelação progressiva: `geometry.instanceCount` ou desenhar a linha com dash de tamanho igual ao comprimento e animar offset.
- Linhas de campo (ímã, carga): calcular pontos uma vez em `useMemo` integrando o campo analítico (RK4 a partir de sementes fixas) — é determinístico porque não depende do frame.
- Campo vetorial: `InstancedMesh` de cone+cilindro, matriz por instância = orientação de `E(x)`; animar só a cor/escala.
- Onda estacionária: `y = A·sin(kx)·cos(ωt)`; onda viajante: `A·sin(kx-ωt)` — no vertex shader de um `PlaneGeometry` subdividido ou numa linha.
- **Casimir**: entre as placas desenhar só os modos que cabem (`k_n = nπ/L`, n=1..N, nós nas placas), fora das placas desenhar muitas ondas de comprimentos variados (ruído "cheio"); cada modo `sin(nπx/L)·cos(ω_n t)` com cor/opacidade por n; setas de pressão maiores do lado de fora empurrando as placas. Use lupa (seção 6) porque a distância real é micrométrica.
- `TubeGeometry` serve para linhas grossas 3D iluminadas, mas recriar a geometria por frame é caro: criar uma vez e revelar via `drawRange`.

### Gaps
- Não achei referência específica de visualização de Casimir em three.js; a proposta acima é inferência física/didática.

## 5. Arcos elétricos, heat shimmer, raio X / corte

### Takeaway
Arcos: deslocamento de ponto médio (midpoint displacement) com semente = `floor(frame/k)` (troca de forma a cada k frames), ou `LightningStrike` (agora em three-stdlib) que tem semente. Corte: clipping planes com `localClippingEnabled` + tampa por stencil (exemplo `webgl_clipping_stencil`). Shimmer: passe de distorção em tela com ruído.

### Cited Findings
- `LightningStrike` saiu do three.js após r152 e está no pacote `three-stdlib` (afirmação de fórum) — [Discourse](https://discourse.threejs.org/t/how-to-import-lightningstrike-geometry-in-threejs/52877.md)
- O gerador do LightningStrike usa 2053 sementes fixas; semente 0–1 mapeada para um slot, mesma semente = mesmo raio; uso: criar geometria, Mesh, chamar `update(time)` — [LightningStrike.js r126](https://app.unpkg.com/three@0.126.1/files/examples/js/geometries/LightningStrike.js); [r115 header](https://app.unpkg.com/three@0.115.0/files/examples/jsm/geometries/LightningStrike.js)
- `RayParameters` mal documentados, difíceis de acertar — [Discourse: R3F Plasma Ball](https://discourse.threejs.org/t/r3f-plasma-ball/80083)
- Cortes: `renderer.localClippingEnabled = true` é necessário; ponto de partida é o exemplo oficial `webgl_clipping_stencil`; as passadas de stencil precisam rodar juntas e a tampa por último — [Discourse: stencil capping](https://discourse.threejs.org/t/capping-clipped-planes-using-stencil-on-a-buffergeometry/18407/25)
- Relato: stencil capping quebrou entre v160 e v170; ver guia de migração r163 — [Discourse](https://discourse.threejs.org/t/clipping-plane-stencil-capping/74018.md)

### Inferences
- Arco simples próprio (mais controlável que LightningStrike):
```ts
function bolt(a: V3, b: V3, seed: string, depth=5, rough=0.3): V3[] {
  let pts=[a,b];
  for(let d=0; d<depth; d++){ const out=[pts[0]];
    for(let i=0;i<pts.length-1;i++){ const m=mid(pts[i],pts[i+1]);
      const len=dist(pts[i],pts[i+1]);
      m.x += (random(`${seed}-${d}-${i}-x`)-.5)*len*rough; /* y,z idem */
      out.push(m, pts[i+1]); }
    pts=out; }
  return pts;
}
// semente muda a cada 2 frames: bolt(a,b,`arc-${Math.floor(frame/2)}`)
```
  Desenhar com Line2 (núcleo branco fino + halo colorido grosso aditivo) + flash de luz pontual.
- Heat shimmer: passe de pós-processamento (Effect customizado do pmndrs) que desloca UV com `snoise(vec3(uv*20., uTime))*0.003` mascarado por uma região (gradiente vertical acima da fonte de calor); barato. No estilo 2D, pode ser feito com filtro SVG `feTurbulence`+`feDisplacementMap` com `seed`/`baseFrequency` função do frame (verificar custo).
- Raio X: material com `transparent`, `depthWrite:false`, `side: DoubleSide`, alpha = fresnel (bordas claras, centro transparente) em azul-ciano aditivo; órgãos/peças internas opacos por dentro. Alternativa mais barata que stencil: `clippingPlanes` animando `plane.constant` com o frame (o corte "varre" o objeto) sem tampa, mostrando o interior com `side: DoubleSide`.

### Gaps
- Não verifiquei a API atual de LightningStrike no three-stdlib nem a correção do stencil pós-r163.

## 6. Lupa / inset / picture-in-picture

### Takeaway
Duas opções: (a) segunda câmera renderizada com `setViewport`+`setScissor`+`setScissorTest` (retangular) após limpar o depth; (b) render target (FBO) da câmera de zoom usado como textura num disco/círculo (formato redondo de lupa, com aro e reflexo). No R3F, drei tem `<RenderTexture>`/`<Hud>`/`<View>` (confirmar).

### Cited Findings
- O manual de câmeras do three.js usa scissor para renderizar duas vistas no mesmo canvas — [three.js manual: Cameras](https://threejs.org/manual/en/cameras)
- Para inset: desligar `autoClear`, `clearDepth()`, definir viewport/scissor e renderizar com a segunda câmera — [salivity: mini-map](https://salivity.github.io/three.js/article/how-to-create-a-three-js-mini-map-using-viewports)
- Erro comum: o inset mostrar a vista principal se o fundo não for limpo; solução: viewport+scissor da câmera secundária e limpar buffers — [Discourse](https://discourse.threejs.org/t/rendering-two-cameras-on-top-of-each-other/66739)

### Inferences
- Lupa redonda (recomendada pelo visual): `WebGLRenderTarget` 512×512 → `MeshBasicMaterial({map: rt.texture})` num `CircleGeometry` dentro de um grupo-HUD preso à câmera; aro de "vidro" com fresnel; linha de ligação (Line2) do aro até o ponto ampliado (ver seção 7 para projeção). Câmera de zoom: mesma direção, FOV pequeno (5–10°) ou mais próxima. Custo: uma segunda renderização da cena — no Intel UHD, usar RT pequeno e esconder partículas pesadas no layer da lupa se não forem necessárias.
- No Remotion, outra opção sem custo 3D extra: renderizar a cena "ampliada" como composição separada e encaixar com `<Sequence>`/máscara `border-radius:50%` em HTML; mas a regra anti-flicker desaconselha `mask-image` — use `overflow:hidden; border-radius:50%`.

### Gaps
- Não confirmei a API atual de drei `<RenderTexture>`/`<View>` dentro do ThreeCanvas do Remotion.

## 7. Texto, HUD e rótulos sobre 3D

### Takeaway
Preferir overlay HTML do Remotion (fontes via `@remotion/google-fonts`/`loadFont`, nítido, fácil de animar) com posição calculada por `Vector3.project(camera)`; usar texto 3D (drei `<Text>`/troika) só quando o texto precisa ficar "no mundo", com pré-carregamento da fonte para evitar flicker.

### Cited Findings
- drei `<Text>` é baseado em troika-three-text; aceita `font` e `characters` (limita os glifos) — [drei: Text](https://drei.docs.pmnd.rs/abstractions/text)
- Troika pode pausar na primeira exibição; recomenda `preloadFont` para pré-gerar as texturas SDF dos glifos — [troika README](https://cdn.jsdelivr.net/npm/troika-three-text@0.52.4/README.md)
- Remotion: esperar fontes carregarem; erros de carregamento de fonte documentados — [Remotion: font loading errors](https://www.remotion.dev/docs/troubleshooting/font-loading-errors); [Flickering](https://www.remotion.dev/docs/flickering)

### Inferences
- Rótulo ancorado (fora do Canvas, mesma câmera calculada em função do frame):
```ts
const v = new THREE.Vector3(...worldPos).project(camera); // NDC -1..1
const x = (v.x*0.5+0.5)*width, y = (-v.y*0.5+0.5)*height;
// desenhar <div style={{left:x, top:y}}> + linha SVG até a caixa de legenda
```
  Como a câmera é f(frame), recriar uma `PerspectiveCamera` com os mesmos parâmetros fora do Canvas (função pura `cameraAt(frame)`) para fazer a projeção no HTML — não ler do estado do R3F. Respeitar a regra 8 (legendas entre 10% e 62% da altura): clamp de `y`.
- Contadores: `Math.round(interpolate(frame,[a,b],[0,N],{extrapolateRight:'clamp', easing: Easing.out(Easing.cubic)}))`, formatado com `toLocaleString('pt-BR')`, fonte tabular (`font-variant-numeric: tabular-nums`) para não "tremer".
- Se usar drei `<Text>`: envolver com `delayRender` e liberar no `onSync` (sugestão; não verificado).

### Gaps
- Não confirmei que `onSync` do drei Text é o gancho certo para `continueRender`.

## 8. Câmera lenta, congelamento e rampas de velocidade

### Takeaway
Não há API de time remap pronta para 3D; faz-se mapeando o frame para "tempo da cena" com uma função monotônica (integral da velocidade). `<Freeze>`/`<Sequence freeze>` congela filhos num frame.

### Cited Findings
- `<Freeze frame={30}>` faz `useCurrentFrame()` dos filhos devolver 30; `active` pode ser função do frame (`active={(f)=>f<30}` congela a partir do 30); vídeos pausam e áudios ficam mudos; para código novo recomendam `<Sequence freeze>` — [Remotion: Freeze](https://www.remotion.dev/docs/freeze)

### Inferences
- Time remap por velocidade por trechos (pura e com rampas suaves):
```ts
// segmentos: [inicioFrame, velocidade]; tempo = soma da área sob a curva de velocidade
const SEG = [[0,1],[90,0.15],[150,0],[170,1]]; // normal → câmera lenta → freeze → normal
function sceneTime(f:number, fps:number){ let t=0;
  for(let i=0;i<SEG.length;i++){ const [a,v]=SEG[i]; const b=SEG[i+1]?.[0]??Infinity;
    if(f<=a) break; t += (Math.min(f,b)-a)*v; }
  return t/fps; }
```
  Para rampa com easing, integrar numericamente uma `speed(f)` suave (loop 0..f — barato) ou usar `interpolate` na própria curva de tempo (monotônica). Áudio de efeitos deve seguir o tempo de cena (ou trocar por um "whoosh" de câmera lenta).

### Gaps
- Nenhuma fonte oficial sobre time remap em Remotion encontrada.

## 9. Equivalentes 2D (estilo papel recortado)

### Takeaway
Em canvas 2D, partículas com `globalCompositeOperation = 'lighter'` dão brilho aditivo; `shadowBlur` dá glow mas é caro por chamada. Mesmo determinismo: desenhar tudo a partir do frame.

### Cited Findings
- (Sem fonte buscada nesta rodada — ver Gaps.)

### Inferences
- Em Remotion, um `<canvas>` desenhado num `useEffect` dependente do `frame` (com `delayRender` se carregar sprites) funciona; para glow barato, pré-renderizar um sprite radial uma vez em canvas offscreen e desenhar com `drawImage` em modo `'lighter'` em vez de `shadowBlur` por partícula. Para o look de papel, as partículas podem ser recortes (confete de papel com sombra deslocada fixa).

### Gaps
- Não busquei benchmarks de `shadowBlur` vs sprite; recomendação baseada em conhecimento geral.

## 10. Performance de render no notebook (Intel UHD)

### Takeaway
Usar `--gl=angle` (recomendado para three.js no desktop), concorrência moderada medida com `npx remotion benchmark`, render em blocos com `--frames`, sem sombras e com DPR/escala 1.

### Cited Findings
- Three.js não renderiza com o OpenGL padrão; recomendam `Config.setChromiumOpenGlRenderer('angle')` (ou `chromiumOptions: { gl: 'angle' }` em SSR) — [Remotion: @remotion/three](https://www.remotion.dev/docs/three)
- Opções `--gl`: `null` (padrão local no 4.0), `angle` (GPU se disponível, fallback SwiftShader; padrão local no 5.0; tem vazamento de memória conhecido), `egl`, `swiftshader`, `vulkan` (v4.0.41+), `angle-egl` (Linux), `swangle` (software, lento; padrão no Lambda) — [Remotion: GL options](https://www.remotion.dev/docs/gl-options); [Remotion: config](https://www.remotion.dev/docs/config)
- `setConcurrency`: nº de abas em paralelo, máximo = threads da CPU, aceita porcentagem (`50%`) — [Remotion: config](https://www.remotion.dev/docs/config)
- `--frames=0-20` ou `[100, null]` (v4.0.421+), múltiplas faixas concatenadas (v4.0.502+) — [Remotion: config](https://www.remotion.dev/docs/config)
- `npx remotion benchmark` com `--runs` (padrão 3) e `--concurrencies=1,2,4` para achar a melhor concorrência — [Remotion: config](https://www.remotion.dev/docs/config)
- `setDisallowParallelEncoding(true)` reduz memória (render e encode não simultâneos); desde v4.0.533 não é ativado automaticamente — [Remotion: config](https://www.remotion.dev/docs/config)
- `setScale` (padrão 1) multiplica a resolução de saída — [Remotion: config](https://www.remotion.dev/docs/config)

### Inferences
- Numa GPU integrada, cada aba com WebGL compete pela mesma GPU: concorrência alta tende a não ajudar (testar 1,2,3 com o benchmark). O vazamento do `angle` favorece blocos curtos (ex.: 150–300 frames) — o projeto já tem `render-blocks.mjs`.
- `<ThreeCanvas gl={{ antialias:false, powerPreference:'high-performance' }} dpr={1}>`; sem `castShadow` (usar sombra de contato falsa: plano com textura radial escura); compartilhar geometrias/materiais via `useMemo` fora do componente de frame; não criar `new Vector3`/geometria por frame; poucas luzes (1 direcional + ambiente/hemisfério); texturas ≤1024.
- Testar frames isolados com `npx remotion still --frame=N` para validar determinismo (o mesmo frame deve sair idêntico em duas execuções) e medir tempo por frame.

### Gaps
- Sem medições reais de tempo por frame no Intel UHD; devem ser feitas com o benchmark local.
