# Edição, cor, design, som e câmera (curso de 16/12/2026)

Base: `projeto/pesquisas/Edição de vídeo cor e design.md` (7 módulos, números a 60 fps, força da evidência em cada regra) e as notas em `projeto/pesquisas/notas-das-pesquisas/Edição de vídeo cor e design/`. Complementa o mini curso de 15/12 (render-montagem-e-qc.md).

**Ideia central: dinâmico é CONTRASTE, não velocidade.** Corte rápido, punch-in, cor saturada e impacto alto só funcionam com o contrário perto (plano longo, quadro calmo, silêncio). O erro do canal não é ser lento: é pôr zoom e whoosh em toda frase. O QC mede também o excesso.

- Evidência forte: duração de plano no cinema ~4 s (mediana 3,1 s, moda 1,5 s) e variação 1/f, não ritmo fixo (Cutting 2018); o som esconde o corte (Smith); destacar o essencial ajuda muito (Mayer d = 0,70), repetir na tela o que a voz já diz quase nada (d = 0,10); legenda Netflix (17 car/s para crianças, 2 linhas, 42 car/linha).
- Fraco (não virar reprovação): "corte a cada 3 s", "% de retenção", J/L em quadros, zoom punch, pausa de comédia, alvo de LUFS do TikTok, zona segura do TikTok.
- O `@remotion/transitions`, `motion-blur` e `noise` NÃO estão instalados no estúdio (o `captions` está). Conferir nomes das APIs de cor do three.js na versão instalada antes de usar.

## (a) Regras que devem entrar nas skills de produção

As regras abaixo têm o melhor custo-benefício e cabem em `producao-video-animado` (montagem, som, legendas, entrega), `bonecos-lutas-e-poderes` (câmera de luta, impacto) e `demonstracoes-animadas` (sinalização e rótulos). Lição nova vai nas duas pastas de skills.

| # | Regra | Skill |
|---|---|---|
| 1 | Ritmo é variação: planos de duração assimétrica, nunca fixa; rampa de tensão (90 → 60 → 36 → 24 q) seguida de um plano longo de alívio | producao |
| 2 | Todo corte tem motivo; corte em ação no meio do movimento; corte na pausa da narração | producao |
| 3 | J/L nas trocas de lugar (J de 10–15 q, L de 12–30 q); nunca áudio e vídeo terminando juntos | producao |
| 4 | Câmera lenta = tempo da cena remapeado (1 → 0,2× em 8–12 q); quase-freeze em vez de congelar | lutas |
| 5 | Orçamento de ênfase: no máximo 1 punch-in (1,15–1,20× em 12–20 q) a cada 5–10 s, sempre com som no mesmo quadro | producao |
| 6 | Transição só quando muda o lugar, o tempo ou o assunto; whip pan de 6–12 q para ligar lugares do mundo | producao |
| 7 | Efeito sonoro alinhado pelo transiente, de -1 a +2 q do contato; whoosh termina no contato; riser termina no corte | lutas |
| 8 | Ducking de -10 a -15 dB, com envelope desenhado a partir dos timestamps da voz; voz com passa-alta em 80 Hz | producao |
| 9 | Silêncio de 18–60 q antes da revelação; grave sempre com harmônicos em 150–800 Hz | producao |
| 10 | Variar as repetições de golpe (3–5 amostras, pitch ±1–2 semitons) | lutas |
| 11 | Color script de 8–15 miniaturas por vídeo; a paleta muda na virada "Mas..."; cor-assinatura por personagem | producao |
| 12 | Valor antes de matiz; saturação máxima só no foco; nunca vermelho × verde como único código | demonstracoes |
| 13 | three.js com `NeutralToneMapping`; os bonecos com o mesmo `toneMapped` do cenário | producao |
| 14 | Legenda: ≤ 17 car/s, mínimo 50 q, intervalo de 0, 5 ou ≥ 30 q; 1 palavra-chave destacada; sem parágrafo narrado na tela | producao |
| 15 | Texto em x 65–888, y 290–1190 se o vídeo também vai para o Reels ou o Shorts (a regra 8 continua valendo para o TikTok) | producao |
| 16 | Tokens de design num `design.ts`; no máximo 2 fontes e 1 cor de destaque; curvas Material para entrada e saída de texto | producao |
| 17 | Na demonstração, rótulo de 2–3 palavras com seta, colado ao objeto, em vez de legenda corrida | demonstracoes |
| 18 | Corte do mesmo sujeito com Δângulo ≥ 30° e Δtamanho ≥ 20%; linha de 180° registrada no `mapa.ts` | lutas + producao |
| 19 | Pico de pan ≤ 4–5 px/q sem motion blur; câmera em mm via `setFocalLength`; cada movimento com um `motivo` | producao |
| 20 | Tremor por trauma² determinístico (2–3% da largura, 1–3° de giro); empurrão na direção do golpe em 2–4 q | lutas |

## (b) Checagens automáticas para somar ao QC

O `checar-video.py` já tem TEC-VFR, TEC-COR, TEC-PRETO, TEC-CONGELA, TEC-DUPLICADO, TEC-EMENDA, TEC-SALTO, AUD-CLIQUE, AUD-DURACAO, AUD-FALTA, AUD-PICO, AUD-SALTO, AUD-VOLUME, PSE-FLASH e PSE-VERMELHO. A ficha (`src/qc/ficha.ts`) já grava `cam {pos, look, fov}`, `textos {texto, y}` e `cortes`. As checagens novas abaixo usam esses campos. Para as de texto, a ficha precisa ganhar `x`, `largura`, `altura`, `tamanhoFonte`, `contorno` e os quadros de entrada e saída de cada texto. Para as de som, precisa ganhar a lista de efeitos (arquivo, quadro, deslocamento do transiente) e de ênfases. Todos os limiares são **a calibrar** nos vídeos já aprovados, como o mini curso já pede.

| Código | Onde | O que mede | Limiar inicial |
|---|---|---|---|
| MONT-FLASH | ficha (cortes) | plano curto demais | < 6 q sem marca de efeito |
| MONT-RITMO | ficha | duração dos planos | trecho > 480 q sem evento fora de demonstração; desvio-padrão / média < 0,3 (ritmo monótono) |
| MONT-JUMP | ficha (cam + atores) | corte do mesmo sujeito | Δângulo < 30° e Δaltura projetada < 20% |
| MONT-180 | ficha | lado da câmera em relação à linha A→B | troca de sinal num corte seco |
| MONT-DIRECAO | ficha | sentido do movimento na tela entre planos | `velocidade.x` na tela inverte no corte |
| MONT-ENFASE | ficha (ênfases) | orçamento de punch-in | > 1 a cada 300 q; punch sem som no mesmo quadro |
| CAM-JUDDER | ficha (cam) | velocidade de pico na tela | > 5 px/q (em 1080) sem motion blur nem marca de whip |
| CAM-HORIZONTE | ficha | giro da câmera | \|roll\| > 0,5° fora de tremor ou holandês marcado |
| CAM-TRANCO | ficha | derivada da aceleração da câmera | pico isolado > 5× a mediana do plano |
| CAM-ROBO | ficha | velocidade exatamente constante | > 2 s em movimento longo |
| CAM-SEMPRE | ficha | % do tempo com a câmera em movimento | > 80% num trecho calmo |
| CAM-DENTRO | ficha + mundo | câmera dentro da geometria ou rosto oculto | AABB/raycast acusa |
| CAM-RANDOM | código-fonte | `Math.random()` na câmera ou no tremor | qualquer ocorrência (grep) |
| TXT-ZONA | ficha (bbox) | texto fora da caixa segura | fora de x 65–888, y 290–1190 (ou da caixa só do TikTok) |
| TXT-TEMPO | ficha | tempo de leitura e intervalos | < `max(50, ceil(car/17·60))` q; intervalo de 1–4 q; > 420 q |
| TXT-COLISAO | ficha | texto sobre rosto, mão ou demonstração | interseção > 0 px², ou folga < 24 px |
| TXT-CONTRASTE | MP4 + ficha | razão WCAG entre o preenchimento e o fundo real | < 4,5:1 (3:1 para texto ≥ 24 px) sem contorno nem caixa |
| TXT-OCR | MP4 | quadro reduzido a 360×640, OCR da legenda | palavra não lida |
| TXT-POLUICAO | ficha | fontes, cores e palavras visíveis | > 2 famílias, > 3 cores, > ~12 palavras |
| COR-FAIXA | MP4 (`signalstats`) | pixels fora da faixa legal | BRNG > 1% do quadro |
| COR-LAVADO | MP4 | contraste do quadro | YHIGH − YLOW < ~60 |
| COR-ESTOURO | MP4 | saturação máxima | SATMAX perto de 181 em área grande |
| COR-CASAR | MP4 + cortes | salto de YAVG e SATAVG entre planos da mesma cena | acima do salto típico dentro do plano |
| COR-VALOR / COR-DALTON | MP4 (1 quadro por cena) | cinza e simulação de deuteranopia e protanopia | elementos que precisam diferir viram o mesmo cinza |
| AUD-TP | WAV/MP4 (`ebur128=peak=true`) | true peak | > -1 dBTP |
| AUD-MONO | WAV | soma L+R contra estéreo | queda > 3 dB |
| AUD-TAXA | entradas | taxa de amostragem | qualquer arquivo ≠ 48 kHz antes da mixagem |
| AUD-DUCK | stems | música sob a voz | menos de ~12 dB abaixo da voz durante a fala |
| AUD-SFX-SINC | ficha (eventos de contato) + lista de efeitos | transiente contra quadro de contato | fora de -1 a +2 q |
| AUD-BURACO | MP4 (`silencedetect=noise=-50dB:d=0.3`) | silêncio inesperado | fora dos silêncios marcados no roteiro |

## Já em código (16/12/2026)
No `checar-ficha.py`: **CAM-JUDDER, CAM-TRANCO, CAM-ROBO, CAM-SEMPRE, CAM-HORIZONTE, CAM-RANDOM, MONT-FLASH, MONT-RITMO, MONT-JUMP, MONT-180, TXT-ZONA, TXT-TEMPO, TXT-COLISAO** (`--reels` troca o topo seguro de 192 para 290 px). Prova: `python scripts/testar-checar-ficha.py out/t25/ficha.json` monta uma ficha limpa e outras com um erro plantado de cada tipo e confere que cada código aparece no tempo certo (e nenhum na limpa). Para as de texto, a ficha grava `textos: [{texto, x, y, w, h}]` (px, canto de cima à esquerda); para as de montagem, `cortes` (s); `cam.roll` (rad) se houver; o `ficha.mjs` põe `fonte` (pasta do vídeo, onde se procura `Math.random`).
- O movimento da tela é medido pelo ponto que a câmera olhava no quadro anterior: quanto ele andou na tela (px/q). No teste da lan, a câmera dá meia-volta aos 4 s a 90 px/q (limite 5): vira AVISO, porque sem motion blur engasga.
- Ainda NÃO em código: MONT-DIRECAO, MONT-ENFASE, CAM-DENTRO, TXT-CONTRASTE/OCR/POLUICAO, COR-* e AUD-* novas (precisam do MP4 ou de listas de efeitos e ênfases na ficha).

## Kit de edição pronto (`src/edicao/`, 16/12/2026)
Vídeo novo usa estas peças em vez de fazer na mão (modelo completo: `src/videos/teste_edicao/`, composição `TesteEdicao`, 9 s):
- `design.ts`: `DESIGN` (2 fontes, 1 cor de destaque, tamanhos, leitura 17 car/s e >= 50 q, tempos de entrada/saída, orçamento de punch-in, tremor), `zonaSegura("tiktok" | "reels")`, `CURVA` (curvas do Material 3), `ruido`/`sorteio` com semente (nunca `Math.random`).
- `legenda.ts`: `planejarLegendas(falas)` quebra em linhas, garante o tempo de leitura (estica e avisa), põe na zona segura e emenda intervalos de 1 a 29 q; `desenharLegenda(g, L, T)` entra palavra por palavra e pinta o `destaque` de amarelo; `caixasLegenda(L, T)` dá as caixas para a ficha.
- `camera.ts`: `tremor(impactos, T)` (trauma², empurrão na direção do golpe), `punch(enfases, T)` + `conferirEnfases` (no máximo 1 a cada 5 s), `whip(T, tCorte)` (as duas cenas andam coladas, com borrão no pico).
- `som.ts`: `inicioDoSom(tContato, {arq, batida})` põe o TRANSIENTE no quadro do contato (a `batida` vem do LISTA.json); `variar(lista, k)` troca a amostra e o tom.
- A ficha agora aceita `zonas` por quadro (caixas em px das demonstrações): TXT-COLISAO também acusa texto em cima delas.
- Achados no teste: o whip deixava a tela preta (A saía antes de B entrar); a bola na frente do boneco era pintada atrás (ordenar por profundidade); a bola do lugar A aparecia no B; a legenda cobria a bola caindo (a ficha pegou depois de ganhar `zonas`). Regra: **legenda que conta uma ação entra depois dela** e sai antes da próxima.
- O tone mapping do mundo 3D já é Neutral (postprocessing `ToneMappingMode.NEUTRAL`, Ivou6 e teste da lan).
