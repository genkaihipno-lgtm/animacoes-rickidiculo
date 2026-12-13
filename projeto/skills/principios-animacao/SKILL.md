---
name: "principios-animacao"
description: "Regras e números para animar bonecos por código (PIL, three.js, Remotion): 12 princípios, peso, contato, silhueta, curvas, molas, rosto, lip sync. Use em toda cena animada."
---

# Princípios de animação aplicados em código

Base: pesquisa de 2026 (Lemay/Williams, Animation Mentor, AnimSchool, Bloop, AWN, Cursa, Juckett, Allen Chou, t3ssel8r, Rhubarb, Remotion). [F] = com fonte; [I] = valor inicial para ajustar no olho. Valores @30 fps (TikTok); de 24 para 30 multiplique por 1,25 e arredonde holds para cima.

Ideia central: princípio vira parâmetro. Poucas poses-chave fortes por ação (antecipação → extremo → overshoot → assentamento), easing em todo canal, uma mola (f, ζ, r), atraso de 1-4 q entre partes, IK com pé/mão travados, cadeias de Verlet para cabelo/roupa, olhos antes da cabeça. Cada personagem tem uma "ficha de física" e cada plano passa por asserts antes do render.

## 0. Biblioteca pronta (bonecos de papel do estúdio): use antes de escrever código novo
No projeto do estúdio, `projeto/estudio/src/bonecos/` (LEIAME lá; pesquisa em `reports/Animação de bonecos de papel.md`) já implementa esta skill para o boneco de papel (`paperHuman`). Não reescreva: importe de `src/bonecos`.
- Curvas `E` (smooth, outBack, inBack, outQuart...), `curva(chaves, f)`, `janela(f, a, b)`.
- **Molas em fórmula fechada** `mola([[q, alvo]...], f, MOLAS.x)` (sem estado: funciona no render em blocos). Presets: cabeca f3 z.7, mao f4 z.5 r1.5, cabelo f2 z.3, camera f1 z1, estalo f5 z.4 r2, antecipa f3.5 z.5 r−1.5.
- **Poses** `POSES` (30) e **ações** `ACOES` (18: acenar, apontar, cruzarBracos, cocarCabeca, darDeOmbros, susto, risada, suspiro, sim, nao, sentar, levantar, pegarDoChao, abrirPorta, digitar, usarCelular, comemorar, pular) com tempos A/Aç/S do relatório e overlap por parte do corpo; `linhaAcoes([{f, acao|pose, blend}], f)` (blend 3-4 parecidas, 6 padrão, 12-18 postura grande).
- **Vida** `somaPose(pose, vida(f, {seed}))`: respiração ~105 q, troca de peso 5,3 s + 7,9 s, piscadas com semente, sacadas.
- **Andar** `andar(distM, modo, dir)` com fase pela distância (pé não escorrega) e `andarAte(caminho, vel, f)` com rampa de 0,4 s.
- **IK** `ik2` / `ikBraco` (margem 0,98). **Olhar em escada** `olharEscada`.
- **Anatomia** (`anatomia.ts`, modo `anat`): braço em 3D projetado pelo giro, camadas por profundidade (atrás do tronco / na frente / na frente do rosto), mão a um ponto do corpo com IK 3D (`maoR: { em: "queixo" }`, `maoRk` 0..1), joelho para a frente no perfil, `checarAnatomia` (limites AAOS, chão, cabeça, centro de massa). Nunca deixar braço atrás do corpo sem motivo: conferir na folha `BonecosAnatomia`.
- **Objetos, sentar e cabelo**: `propL/propR` (16 objetos de `objetos.ts`, mão "hold", polegar por cima), `luzTela`, `sentado` 0..1 (ações `sentar`/`levantar` já animam; de lado `turn: ±1` + banco da cena), `hairSwing: cabeloAuto((q) => pose(q), f)` para rabo/tranças seguirem o corpo com mola.
- **Ações plus** (`acoesPlus.ts`): ação = pose + CORPO (x, y, giro no quadril, esticar/achatar nos pés, chao) + FX + EVENTOS. Pulo: voo = 2·√(2h/g) (0,3 m ≈ 15 q; 1 m ≈ 27). Corrida real 9-11 q/passo, de desenho 4-6. Dança: 1800/BPM q por batida. Superpoder em 5 tempos: antecipar, carregar, disparar, segurar, recuperar. Smear 1-2 q; hit-stop 2-3/4-6/7-10 q; tremor = trauma² × ruído; quadro de impacto 1-2 q. Escrever de perfil para a direita e espelhar com d = -1. Contato: o objeto segue a palma ou a ponta dos dedos medidas em cada quadro; a caixa é rígida (largura do quadro em que pega), as mãos ficam nas bordas e o saco só balança depois do hit-stop.
- **Demonstrações** (`src/demos/`): `roteiroDemo` dá as 6 fases; `tempoCena`/`replay` para câmera lenta e congelar sem física acumulada; `tremor` com semente; partículas por fórmula no shader; bloom seletivo (cor > 1, `toneMapped: false`, limiar 1). Resultado parado 1,5-2,5 s; reação 0,7-1,5 s; silêncio 0,3-0,8 s antes do estalo.
- **Rosto**: `PaperPose.face` = um dos 60 nomes de `EXPRESSOES` ou um `Rosto`; `rosto(nome, intensidade, assimetria)`, `misturaRosto`, `linhaRosto` (ordem olhar → sobrancelha → pálpebra → boca → símbolos).
- **Fala**: `trilhaVisemas(words)` (regras PT-BR da seção 4, boca 2 q adiantada, mínimo 2 q), `rostoFalando(emocao, trilha, f)`, `gestosDaFala` (golpe 2 q antes da tônica, 1 gesto grande a cada ~2,5 s), `ouvinte` (aceno na pausa), `flashSobrancelha`.
- Folhas para conferir: composições `BonecosExpressoes`, `BonecosAparencias`, `BonecosMateriais`, `BonecosDemo`.
- Todo símbolo novo (efeito de mangá, ícone) é conferido na folha antes de usar: a "veia de raiva" com 4 ganchos saiu parecida com uma suástica e foi trocada.

## 1. Os 12 princípios como regra de código
- **Squash/stretch**: área constante (`sx = 1/sy` em 2D; `1/√s` nos outros eixos em 3D), esticar na direção da velocidade (`atan2(vy,vx)`), pivô na base de contato. Ar: `s = 1 + k·|v|`, teto 1,3; impacto: s ≈ 0,75 por 2-3 q [I]. Se o deslocamento por quadro passar do tamanho do objeto → esticar ou smear (anti-strobing) [F].
- **Antecipação**: pose oposta antes da ação; 1/3 a 1× a duração da ação [I]; em pulo/golpe pesado ≥ 1× [F]; hold curto de 2-6 q antes de soltar. Teste: rodar ao contrário; se o reverso parecer duro, falta antecipação [F].
- **Staging**: uma ideia por plano, pose legível pela silhueta; no 9:16 ação e texto no meio/terço superior; se não cabe, mover a câmera, nunca cortar.
- **Pose a pose x direta**: corpo = poses-chave (dicionários de ângulos interpolados); apêndices (cabelo, roupa, fogo, fumaça) = simulação quadro a quadro.
- **Follow-through/overlap**: nada para tudo no mesmo quadro (máx. 3 canais assentando juntos); atraso 1-3 q @24 por elo tronco → cabeça → cabelo → acessório [I].
- **Slow in/out**: nenhum trecho linear em personagem; easeInOutCubic; "favor" cubic-bezier(0.3,0,0.2,1) [I].
- **Arcos**: trajetórias em Bézier/arco; virada de cabeça com pequena descida (3-5% da cabeça) [F/I].
- **Ação secundária**: nasce da intenção (enxugar a testa, ajeitar o cabelo), não compete com a principal.
- **Timing**: contar quadros separado do espaçamento. Hold mínimo 8 q @30 (6 @24) [F]; NUNCA holds de 3-6 q @30 (parecem erro) [F]; expressão 15-23 q @30 para registrar [F].
- **Exagero**: nível fixo na série inteira (documentar s máx., overshoot máx., ângulo máx. por personagem) [F].
- **Desenho sólido**: vertical do centro de massa (baixo abdômen) dentro da base de apoio; nada de twinning [F].
- **Apelo**: silhueta única por personagem, pouco detalhe, linguagem de formas (círculo amigável, quadrado estável, triângulo perigoso). Cabeça grande não é parâmetro livre (crianças não preferiram cabeças aumentadas, Disney Research) [F].
- **Moving hold**: todo trecho parado tem deriva de 1-2% + respiração (escala Y 1,5%, período 3-4 s) [I]. Congelado = morto.

## 2. Mecânica corporal
- Ordem: **quadril inicia, coluna segue, cabeça por último**; em esforço o corpo se compromete antes do objeto se mexer [F]. Teste "pelve primeiro": sem braços e cabeça, a pelve sozinha explica a transferência de peso? [F]
- **Levantar**: tronco inclina e quadril vai para cima dos pés ANTES de subir; depois joelhos estendem e o tronco faz pequeno overshoot. Erro clássico = subir sem levar o quadril sobre os pés [F]. Sentar/levantar @30: antecipação 8-13, ação 10-15, assentamento 5-8 q; compressão 1-3 q no contato [F].
- **Levantar da cama** (5 tempos [I]): virar e levar joelhos à borda (15-22 q) → mãos plantam e o colchão afunda 2-4% → braços empurram e o tronco sobe até sentar, mãos travadas (15-22 q) → pés no chão e tronco à frente até o quadril ficar sobre os pés (8-13 q, pose obrigatória) → quadril sobe com overshoot de 2-4° (10-15 q + 5-8 de assentamento). Cansado: tudo 1,3-1,5× e hold sentado de 15-23 q.
- **Contato é restrição**: pé plantado fixo no mundo até o peso sair; mão que segura acompanha o objeto; compressão no contato; trava de IK quando a velocidade do pé cai abaixo de um limiar (Unreal) [F]. Anti-clipping 2D [I]: clamp de chão/assento depois da IK, teste ponto-em-forma entre mãos/pés/adereços, z-order explícito, revisar só os quadros de contato.
- **NUNCA personagem atravessando móvel** (erro real apontado pelo usuário: Jimmy "em pé atrás da cama" com as pernas e os pés aparecendo por baixo do colchão). Personagem na cama = **deitado ou sentado com as pernas escondidas por máscara/cobertor** (camada recortada), ou **em pé AO LADO da cama**, com os pés no chão à frente do móvel. Regra geral: se o pé está em y maior que a base do móvel, o personagem tem que estar na frente dele (desenhado depois); se está atrás, os pés ficam escondidos pelo móvel. O mesmo vale para mesa, sofá, balcão, carro. Conferir isso em toda folha de contato antes de renderizar.
- **"Floaty"** = falta compressão no contato, falta assentamento, espaçamento uniforme no impacto, pé deslizando, quadril que não vai sobre o apoio [F]. Queda/pulo = gravidade constante `y = y0 + v0·t − ½·g·t²`, nunca easeInOut [F/I].
- **Locomoção @30** [F, convertido]: caminhada 15 q por passo (ciclo 30; contato, down, passagem, push), passeio 20, cansado/idoso 25-30; corrida 5-15 q por passo com 1-2 q no ar, braço oposto à perna. Pulo: aproximação → compressão → decolagem → ar (perna da frente desce, a de trás sobe) → aterrissagem com compressão → overshoot → assentamento. Empurrar: mãos posicionadas, quadril baixa e avança, pé planta, objeto só mexe depois.
- **Pose legível**: teste da silhueta preta em miniatura (90×160); espaços negativos de tamanhos variados; uma linha de ação (C/S relaxado, reto tenso) + contraponto; sem tangentes; contrapposto (quadril e ombros opostos); assimetria por padrão (diferença > ~8° entre braços e entre pernas) [F/I].

## 3. Curvas e molas
- Leitura da curva: quina = estalo, reta = robótico, ondulação = tremor, rampa no hold = deriva [F]. Fluxo: stepped → spline → limpar → polir; ajustar tangentes em vez de adicionar chaves [F].
- Em código: tabela de poses por ação + easing por segmento. Remotion `interpolate` aceita array de easings; sempre `extrapolateLeft/Right: 'clamp'` [F].
- **easeOutBack** (overshoot ~10%): C1 = 1,70158, C3 = C1+1, `1 + C3(t−1)³ + C1(t−1)²`; easeInBack = antecipação embutida [F].
- **Mola**: ω = 2πf, ζ = amortecimento (1 = sem quique; <1 passa e oscila) [F]; ζ = ln(p_d)/(−ω·t_d) [F Chou]. Segunda ordem (f, ζ, r): r > 1 overshoot, **r < 0 antecipação automática** [F t3ssel8r]. Presets [I]: câmera f 1,5-2, ζ 1; pop f 2-3, ζ 0,35-0,5, r 1,5-2; olhar/cabeça f 2,5, ζ 0,6, r 0; antecipação f 2, ζ 0,7, r −1 a −1,5; apêndice elástico f 3-4, ζ 0,2-0,25; overlap filho f 3-4, ζ 0,4-0,6.
- Remotion `spring()`: ω = √(k/m), ζ = c/(2√(k·m)); padrão (m1, c10, k100) ≈ 1,6 Hz e ζ 0,5 (quica). Sem quique a 2 Hz: k ≈ 158, c ≈ 25.

## 4. Rosto e lip sync
- **Olhos conduzem a cabeça**: olhos pulam para o alvo (2-3 q), a cabeça arranca 2-4 q depois [I] com piscada junto (reabre já no alvo), assenta com ease-out e pequena descida; sobrancelhas 1-2 q atrás da cabeça; tronco por último. Eye dart 4 q @30 [F]. Emoção: olhos → boca → ombros [F]. Surpresa: sobrancelhas descem 2-3 q antes de subir [I].
- **Piscada nunca aleatória**: em virada de cabeça e troca de pensamento [F]. @30: normal 3/1/4 q (fechar/segurar/abrir), rápida 2/0/4, longa 4/3/5; dupla = incredulidade; intervalo 2-5 s com seed (ponto de partida ~1 a cada 30 q @24) [F/I].
- **Bocas (Rhubarb, 9 formas)**: A fechada (M/B/P), B dentes (maioria das consoantes, "i"), C aberta ("é"), D bem aberta ("a"), E arredondada ("ó"), F bico ("u"/"w"), G F/V, H L longo, X repouso [F].
- **Tempo** [F]: forma chega 2-3 q ANTES do som; mandíbula 1-2 q antes; M/B/P e F/V seguram ≥ 2-3 q; nunca aberto→fechado→aberto em < 4 q @30; nunca de bem aberto a fechado em 1 q; pular sílabas fracas; exagerar O e W; mandíbula gira, dentes de cima presos ao crânio; acertar mandíbula antes dos lábios.
- **PT-BR** [I, não validado]: m/b/p → A; f/v → G; l inicial → H, -l final ("Brasil") → F; a/ã → D; é/ê → C, e final átono → B; i/s/z/t/d/k/g/r/ch/j/lh/nh → B; ó/ô → E, o final átono → F; u/"ão" final → F ("ão" longo: D → F); pausa → X.
- **Pipeline** [I]: mp3 → wav → `rhubarb -r phonetic -d roteiro.txt -f json narr.wav` (o reconhecedor padrão é só inglês) → adiantar cada cue 2 q → fundir cues < 2 q na vizinha, exceto A → conferir com os tempos de palavra do whisper. Alternativa mais precisa: Montreal Forced Aligner, modelo português (viés BR, CC-BY-4.0).

## 5. Implementação procedural
Camadas avaliadas em ordem a cada quadro [I]: (1) poses-chave `{osso: ângulo}` com easing por segmento e menor diferença angular; (2) overlap (atraso ou mola por filho); (3) IK de pés/mãos em contato sobre a FK; (4) apêndices por Verlet; (5) vida (respiração, sway, piscadas motivadas, micro-sacadas) com seed por personagem; (6) twos no fim, se o estilo pedir (`tq = floor(t·fps/2)·2/fps`; câmera e efeitos sempre em ones).

- **Rig 2D**: ossos com ângulo local, comprimento e pivô na junta real (cap circular na junta); draw order separada da hierarquia e trocável por pose (braço aberto atrás do tronco, braço que cruza na frente); membros de trás 10-15% mais escuros; 2-3 ossos de coluna com parâmetro de curvatura (linha de ação); render 2-4× e reduzir com LANCZOS.
- **IK de dois ossos** (Juckett [F], com clamp anti-estalo [I]):
```python
import math
def two_bone_ik(root, target, d1, d2, bend=+1, reach=0.98):
    x, y = target[0]-root[0], target[1]-root[1]
    h = math.hypot(x, y); hmax = reach*(d1+d2)
    if h > hmax: x, y = x*hmax/h, y*hmax/h
    c2 = max(-1.0, min(1.0, (x*x + y*y - d1*d1 - d2*d2)/(2*d1*d2)))
    t2 = bend*math.acos(c2)
    adj, opp = d1 + d2*math.cos(t2), d2*math.sin(t2)
    return math.atan2(y*adj - x*opp, x*adj + y*opp), t2   # θ1 absoluto, θ2 relativo
```
Nunca trocar o sinal de `bend` no meio da ação; baixar o quadril em vez de deixar o pé de apoio sair do chão.
- **Mola de segunda ordem** (t3ssel8r [F]):
```python
class SecondOrder:
    def __init__(s, f, z, r, x0):
        w = 2*math.pi*f; s.k1, s.k2, s.k3 = z/(math.pi*f), 1/(w*w), r*z/w
        s.xp, s.y, s.yd = x0, x0, 0.0
    def update(s, dt, x):
        xd = (x - s.xp)/dt; s.xp = x
        k2 = max(s.k2, dt*dt/2 + dt*s.k1/2, dt*s.k1)
        s.y += dt*s.yd; s.yd += dt*(x + s.k3*xd - s.y - s.k1*s.yd)/k2
        return s.y
```
Simular sempre a dt fixo, com pré-roll de 1-2 s; render determinístico (Remotion: relógio = `useCurrentFrame()`, nunca tempo real).
- **Caminhada com pé travado** [I, testado]: fase φ por ciclo; cada pé ~60% em apoio fixo no mundo; plantios do mesmo pé separados por velocidade × ciclo; plantio atual `a = x0 + speed·cycle·(n − off) + stride/2` (com `n = floor(t/cycle + off)`, off 0 e 0,5); balanço em arco com easeInOut e lift de 10-15% da perna; quique do quadril 2-3% da altura (2 por passada, mais baixo logo após o contato); braço oposto ±25°, 1-2 q atrás; tronco inclinado 2-8° pela velocidade; `fy = min(fy, chão)`.
- **Cabelo/roupa/antenas**: Verlet `próx = 2·atual − anterior + a·dt²` + relaxação de distância 3-5 iterações (mais = rígido) [F]; damping 0,95-0,98; puxar para a forma de repouso k 0,05-0,15 por quadro; roupa larga = 2-3 cadeias paralelas com polígono entre elas [I].
- **Smear** (1-2 q) quando o deslocamento por quadro passar do tamanho da parte: polígono ligando posição anterior e atual, ou 2-3 cópias com alpha 0,6 → 0,3 → 0,15 [F/I].

## 6. Checklist por plano (antes do render)
1. Uma ideia por plano; ação/texto fora da interface do TikTok (10-62% da altura) — script.
2. Nada cortado em nenhum quadro; se não cabe, câmera — script (caixas registradas).
3. Silhueta preta em miniatura lê; braços fora do tronco; sem tangentes — script.
4. Linha de ação, contrapposto, sem twinning (> ~8°) — script.
5. Centro de massa dentro da base de apoio — script.
6. Quadril sobre os pés antes de levantar; mãos apoiam antes do quadril subir.
7. Antecipação proporcional (assistir ao contrário).
8. Easing em todo canal; nada linear — script.
9. Sem holds de 3-6 q @30; expressões ≥ 15 q — script.
10. Nada para tudo no mesmo quadro (máx. 3 canais) — script.
11. Overshoot/assentamento e compressão nos contatos.
12. Queda/pulo com gravidade constante — script.
13. Pé em apoio com deslocamento zero no mundo; mão presa ao objeto — script.
14. Sem clipping (clamp de chão/assento, ponto-em-forma, z-order) — script.
14b. **Lógica da cena** (pedido do usuário; erro real: Jimmy "em pé" atrás da cama com os pés aparecendo por baixo do colchão). Em toda folha de contato, conferir plano a plano:
   - **Rosto montado certo:** boca, olhos, sobrancelhas, nariz e orelhas no lugar e presos à cabeça em toda pose e virada; boca só mexe quando o personagem fala; expressão coerente com a fala e o momento.
   - **Corpo inteiro coerente:** cabeça no pescoço, braços no ombro, mão que segura um objeto encostada nele, pés no chão (nada flutuando nem afundando), proporção igual em todos os planos.
   - **Profundidade e móveis:** quem está atrás de um móvel tem a parte de baixo escondida por ele; quem está na frente é desenhado depois. Na cama: deitado ou sentado sob o cobertor, ou em pé ao lado. Vale para mesa, sofá, balcão, carro, porta.
   - **Cada objeto no seu lugar:** relógio na parede ou no móvel, TV apoiada, quadro preso, placa na parede; nada flutuando sem motivo (balão de pensamento e HUD são exceção declarada).
   - **Escala e física:** carro maior que pessoa, porta da altura certa, objeto pesado no chão; causa antes do efeito (o carro está perto quando buzina; o susto vem depois do som).
   - **Continuidade entre planos:** mesma roupa, mesmo cenário, mesmo lado da tela, objeto que estava na mão continua nela.
   - Se algo falhar, corrigir e gerar a folha de novo antes de renderizar; descrever na revisão o que foi checado.
15. Trajetórias em arco (plotar rastro; quina = falha) — script.
16. Squash com `|sx·sy − 1| < 0,05` e eixo na velocidade; sem strobing — script.
17. Cabelo/roupa com follow-through e pré-roll.
18. Olhos antes da cabeça; piscadas motivadas — log de eventos.
19. Lip sync: forma 2-3 q antes; M/B/P ≥ 2 q; sem abre-fecha-abre < 4 q — script.
20. Moving hold em todo trecho parado (deriva 1-2%).
21. Exagero igual à ficha do personagem.
22. Revisão final quadro a quadro (contatos, cortes de áudio, fora de cena), descrita em frases; corrigir antes de enviar.

## 6b. Lutas (pesquisa `reports/Lutas e poderes de anime.md`; código em `src/bonecos/luta.ts`)
- **Fases de todo golpe**: guarda -> antecipação (2-3× o golpe) -> ativo 1-2 q -> hold/hit-stop -> recuperação (a mais longa). O peso está na preparação e na volta, não no golpe.
- **Tempos a 30 fps** (antecipação / ativo / hold / recuperação): jab 2-3/1-2/2/4-6; direto 5-8/2/3-4/8-10 (quadril e ombro giram 1-2 q antes do braço); gancho de baixo 6-8/2/4-6/8-12; chute giratório 6-10/2-3/4/10-12 com 1 q de smear no arco; bloqueio = hit-stop e DEPOIS desliza 4-8 q; esquiva para baixo 2-3 descendo, hold enquanto o golpe passa, 4 subindo.
- **Força** (leve / médio / pesado / final): hit-stop 2-3 / 4-6 / 7-8 / 10-15 q; quadro de impacto 0 / 0-1 / 1-2 / 2-4 q; trauma +0,2 / 0,4 / 0,7 / 1,0. Reação proporcional: leve = cabeça 10-20° em 2 q; médio = tronco dobra 25-40° e desliza; pesado = sai do chão, parábola de 12-20 q, squash de 1 q, quique de 10-20%, fica caído 10-30 q.
- **Legibilidade**: eixo de 180° (cada lutador sempre do mesmo lado da tela), cor própria de cada lutador, golpes de perfil, a cabeça de quem apanha nunca vira antes do punho chegar, ação perto do centro do quadro, insertos de 3-8 q alternados com planos legíveis de 12-24 q.
- **Voo**: decolagem 8-12 q de antecipação + impulso 2-4 + subida com ease-out forte; inclinar ANTES de curvar (45-60° nas curvas fechadas); freada com as pernas à frente; no ar o golpe precisa de apoio emprestado (torção do tronco, jato, agarrar o rival, parede).
- **Poder**: carga em etapas (firma os pés -> energia sugada -> tremor e aura crescendo -> pico segurado) -> disparo com recuo (os pés deslizam) -> sustenta -> dissipa. Explosão: clarão, onda de choque antes do fogo, máximo em 4-5 q, o miolo não encolhe de repente.
- **Pegada de arma**: lâmina de duas mãos = a da frente guia junto à guarda, a de trás no pomo dá força; bastão em terços; lança: a da frente guia, a de trás empurra; pistola com o cano no eixo do antebraço; rifle com a coronha no ombro; escudo no antebraço. A arma é desenhada a partir das mãos (`desenharArma`), nunca solta.
- **Habilidade nova**: parte de um número real, tem regra de uma frase, custo e fraqueza tirados da própria ciência, um aviso visual sempre igual (6-12 q) e deixa marca no mundo. Exemplo pronto: Estalo Estelar (camarão-pistola).
- **Luta sci-fi (medido na ref5, `projeto/referencias/LUTAS-SCIFI-REF5.md`)**: mediana de 1,25 s por plano, 0,5-0,9 s nas rajadas; câmera quase parada em ~6 de cada 10 planos; pisada de gigante só treme a câmera 5 q depois do contato; risco de corte aparece e a peça só se separa 4-5 q depois; o lutador mais forte se mexe menos.

## 7. Lacunas (calibrar na prática)
Sem fonte: porcentagem de squash/exagero, atraso exato olhos→cabeça, respiração em idle, quadros de pulo/empurrar/levantar da cama, visemas PT-BR e precisão do Rhubarb `phonetic` em narração brasileira. Calibrar cada preset num plano de teste e anotar o que passa no olho. Relatório completo: /home/claude/reports/Princípios e mecânica da animação.md.