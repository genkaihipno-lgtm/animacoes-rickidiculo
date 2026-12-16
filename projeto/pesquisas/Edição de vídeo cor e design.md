# Edite com contraste, não com velocidade

O que deixa um vídeo animado "dinâmico e divertido" não é cortar mais rápido. É **variar**: planos curtos ao lado de planos que respiram, barulho ao lado de silêncio, um destaque de cor num cenário calmo, um movimento de câmera por vez. A pesquisa mais sólida sobre ritmo mostra que o plano médio do cinema caiu de uns 10 s (1950) para uns 4 s (2010), com a **mediana em 3,1 s e a moda em 1,5 s**, e que as durações variam num padrão 1/f, e não num metrônomo ([Cutting et al. 2018](https://pmc.ncbi.nlm.nih.gov/articles/PMC5849648)). Nenhum estudo sério prova um "número ideal de cortes por minuto" para TikTok ou Shorts. Os famosos "corte a cada 3 s" e "+40% de retenção" são números de fornecedor sem método. O que tem base forte é mais específico. O som é o que esconde o corte: sem trilha, a "cegueira ao corte" quase some ([Smith, UAL](https://ualresearchonline.arts.ac.uk/id/eprint/21152/2/4592cb6f-bad6-4ef9-a488-be3cb33fee43.pdf)). Destacar o essencial na tela ajuda muito (d = 0,70), e repetir na tela o texto que já está sendo narrado ajuda pouco (d = 0,10) ([Mayer, UNH](https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-research-based-principles-for-designing-multimedia-instruction-mayer.pdf)). Normas oficiais dão os números de legenda (Netflix), contraste (WCAG), zonas seguras de TV (ITU) e tempo de movimento de interface (Material 3). Para nós, que fazemos tudo em código, a vantagem é enorme: quase toda regra deste curso vira uma conta sobre os dados da cena (câmera, cortes, textos, sons) e pode ser checada antes do render. Este curso não repete o mini curso de 15/12 (`projeto/pesquisas/Mini curso de animação 2D, 2.5D e 3D.md`), que já cobriu a composição 2D+3D, o toon, o master BT.709, os -14 LUFS, os blocos sem áudio, os clarões (BT.1702) e a ficha por quadro. Aqui entra o que é novo: montagem, retenção, som de pós, cor, design gráfico, câmera, curvas e o que as escolas ensinam.

**Como ler.** Cada regra traz a força da evidência: **pesquisa** (estudo empírico), **spec oficial** (norma ou documentação primária), **ofício** (prática consagrada de editor, colorista ou animador, sem teste controlado) e **fraco** (blog de fornecedor, número sem método, ou conta minha marcada "a calibrar"). Todos os quadros estão a **60 fps**: 1 s = 60 quadros, 0,1 s = 6 quadros. Número de 24 fps vezes 2,5; número de 30 fps vezes 2.

---

## Módulo 1. Montagem e ritmo: o corte vale pela emoção, e o ritmo é variação

Os editores consagrados concordam numa hierarquia. Walter Murch dá pesos aos critérios de um corte: emoção 51%, história 23%, ritmo 10%, trilha do olhar 7%, plano 2D da tela 5% e espaço 3D 4%. Nunca se sacrifica um de cima para salvar um de baixo ([UT Austin](https://wikis.utexas.edu/display/rtf318/Murch%27s+Rule+of+Six); [StudioBinder](https://www.studiobinder.com/blog/walter-murch-rule-of-six/)). Edward Dmytryk completa: **nunca corte sem um motivo positivo**, na dúvida prefira o corte mais longo e, sempre que puder, corte no movimento. Ele também rejeitava limites como "nenhum plano acima de X s" ([NYFA](https://www.nyfa.edu/student-resources/what-you-can-learn-from-edward-dmytryks-7-rules-of-cutting/)). Karen Pearlman separa três ferramentas: *timing* (o quadro exato do corte), *pacing* (a taxa de cortes e de mudança) e *trajectory phrasing* (como uma série de cortes se funde ou colide). O objetivo das três é criar **ciclos de tensão e alívio** ([O'Reilly, Cutting Rhythms](https://www.oreilly.com/library/view/cutting-rhythms/9780240810140/10_ch03.xhtml)). Os métodos de Eisenstein (métrico, rítmico, tonal, atonal e intelectual) explicam por que duração fixa vira "montagem métrica" sem querer ([New School](https://portfolio.newschool.edu/lune/2016/11/03/montage-methods-in-sergei-eisensteins-article)).

Os dados confirmam a intuição. Os planos encurtaram e o movimento dentro do plano aumentou. Duração de plano, duração de cena, movimento e volume flutuam num padrão 1/f, que os autores ligam à atenção, sem provar a causa ([Cutting et al. 2018](https://pmc.ncbi.nlm.nih.gov/articles/PMC5849648)). Cutting também diz que o encurtamento **não tem relação** com o quanto o público gostou dos filmes ([Cornell](https://news.cornell.edu/node/271563)). Há uma crítica que vale guardar: em diálogo, é o tamanho da fala que manda na duração do plano ([Cinemetrics](https://cinemetrics.uchicago.edu/article/7026830d-73a7-4b27-b8fe-41ebe823589b)). No nosso caso, é a narração.

O corte "invisível" funciona por atenção. Cerca de **1/3 dos cortes em ação passam despercebidos**, contra 1/10 dos cortes entre cenas ([Smith, UAL](https://ualresearchonline.arts.ac.uk/id/eprint/21182/2/cf891501-bc1c-4904-bcee-5170766e6e53.pdf)). Cortes que seguem as regras de continuidade são menos notados que os que as quebram ([Smith & Henderson 2008](https://doi.org/10.16910%2Fjemr.2.2.6)). Por isso, quebrar a continuidade sem intenção é um "erro visível".

### Regras com números

| Regra | Número a 60 fps | Força |
|---|---|---|
| Plano médio do cinema atual como referência, não como meta | ~4 s = 240 q; mediana 3,1 s = 186 q; moda 1,5 s = 90 q | pesquisa ([Cutting 2018](https://pmc.ncbi.nlm.nih.gov/articles/PMC5849648)) |
| Distribuição assimétrica: muitos planos curtos e alguns longos que respiram; nunca duração fixa | desvio-padrão das durações alto | pesquisa (padrão 1/f) + ofício |
| No 9:16, planos de ação | 2–3 s = 120–180 q | fraco (inferência) |
| Demonstração com lupa | 4–6 s = 240–360 q (tempo de leitura) | fraco (inferência) |
| Trecho sem nenhum "evento" (corte, zoom, texto, inserto, movimento de câmera) fora de demonstração | alerta acima de ~8 s = 480 q | fraco (inferência) |
| Rampa de tensão rumo ao clímax e plano longo de alívio depois | planos de 90 → 60 → 36 → 24 q, depois 120+ q | ofício (Pearlman) + números meus |
| Corte em ação: o plano A vai até o meio do movimento, o B mostra o fim | a ação é a mesma função do tempo nos dois planos | ofício ([Wikipedia](https://en.wikipedia.org/wiki/Cutting_on_action)) |
| J-cut e L-cut (o som entra antes ou sai depois da imagem) | 6–24 q (3–12 q a 30 fps); partida: J de 10–15 q, L de 12–30 q | fraco ([CapCut](https://www.capcut.com/create/j-cuts-and-l-cuts-dialogue-edits)) |
| Micro J-cut de efeito sonoro antes do corte, para o som "puxar" o corte | 1–3 q | fraco (inferência sobre [Smith 2016](https://ualresearchonline.arts.ac.uk/id/eprint/21152/2/4592cb6f-bad6-4ef9-a488-be3cb33fee43.pdf)) |
| Flash frame (plano curto demais, sem querer) | plano < 6 q é erro, salvo efeito marcado | fraco (inferência) |
| Smash cut: de barulho alto para silêncio, ou o contrário, sem transição | contraste de áudio no mesmo quadro | ofício |
| Comédia: corte para a reação e saia logo depois da punchline | pausa antes da punchline 8–20 q; reação 30–60 q; sair antes de a cara voltar ao neutro | ofício ([Slashfilm](https://www.slashfilm.com/1190458/edgar-wrights-meticulous-cinematic-timing-can-include-when-actors-are-allowed-to-blink); [PremiumBeat](https://www.premiumbeat.com/blog/how-to-edit-comedy-scenes-for-maximum-laughs)); números são inferência |
| Regra de três: padrão, padrão, quebra | ex.: 45 q, 45 q e o terceiro com duração ou som diferente | ofício |
| Câmera lenta = remapear o tempo da cena, nunca interpolar quadros | 1,0× → 0,2× em 8–12 q, segurar 30–60 q, voltar em 12–20 q | fraco (inferência); optical flow só é melhor que frame blending abaixo de 50% de velocidade ([Boris FX](https://borisfx.com/blog/optical-flow-vs-frame-blending-main-difference/)) |

### Erros comuns

O erro mais frequente do iniciante é o **corte seco**, com áudio e vídeo terminando no mesmo quadro. Editores chamam isso do maior sinal de amador ([No Film School](https://nofilmschool.com/why-your-edit-feels-off)). Em seguida vêm a **transição chamativa em todo corte**, que impede o público de entrar na história ([SlashGear](https://www.slashgear.com/1661306/beginner-editing-mistakes-how-to-avoid-them)), e o ritmo mecânico, com todo plano do mesmo tamanho. No nosso pipeline, os erros típicos são o flash frame que nasce de um `from` mal calculado, o buraco preto entre duas `<Sequence>` e o "congelamento" para a piada, que viola a regra 19. O certo é um quase-freeze, com o tempo da cena a ~0,02× e um leve drift de câmera.

### Como aplicar no código

A timeline do Remotion já é a lista de cortes. Basta exportar os `from` das `<Sequence>` para a ficha e calcular a duração média, a mediana, o desvio-padrão e o maior trecho sem evento. O corte entra nas pausas da narração (o "corte na piscada" de Murch). Os timestamps por palavra do ElevenLabs geram os candidatos a corte automaticamente. Para a câmera lenta, nada de interpolar: `tCena = rampa(frame)`, com uma rampa monotônica e suave (smoothstep ou spring), e cada quadro renderizado num tempo de cena exato. O efeito sonoro fica no tempo do vídeo, não no da cena. Com `<TransitionSeries>`, a composição **encurta** o tamanho de cada transição. O `springTiming` sem duração explícita depende do fps (damping 200 dá 23 q a 30 fps, então ~46 q a 60). Some sempre com `getDurationInFrames({fps: 60})` ([Remotion timings](https://www.remotion.dev/docs/transitions/timings); [TransitionSeries](https://remotion.dev/docs/transitions/transitionseries)). Antes do render 3D, faça um **animatic por código**: bonecos parados, câmera certa, voz final e efeitos, em baixa resolução, para ajustar os cortes sem gastar a Intel UHD.

---

## Módulo 2. Edição dinâmica e retenção: o destaque precisa de silêncio em volta

A edição "de retenção" tem pouca ciência e muito folclore. O único documento de produção com peso é o guia interno da MrBeast Productions, vazado em 2024 e confirmado por ex-funcionários ao Business Insider. Para ele, o **primeiro minuto** é o mais importante: é ali que mais gente sai, e é ali que o vídeo prova que vai cumprir a promessa da thumbnail. Perder 21 milhões de 60 milhões de cliques no primeiro minuto conta como resultado razoável. Os minutos 1–3, 3–6 e 6–fim têm funções próprias, e o "wow" visual chega por volta dos 30 s, não no quadro 1 ([Tubefilter](https://www.tubefilter.com/2024/09/17/mrbeast-internal-production-guide-leaked-key-points/); [Fortune](https://fortune.com/2024/09/26/youtube-mrbeast-jimmy-donaldson-leaked-business-handbook-advice/)). Segundo o OMR, o guia pede um novo "re-engajamento" a cada ~3 minutos ([OMR](https://omr.com/de/daily/mrbeast-doc-pdf-leak)). O próprio Donaldson pediu que o documento fosse lido "com um pé atrás".

A pesquisa acadêmica é magra. Num estudo de 2026 com 68 universitários, quatro vídeos de 1 min deram mais engajamento e satisfação que um de 8 min com o mesmo conteúdo, mas **a retenção não mudou de forma significativa** ([IATED 2026](https://library.iated.org/view/MCKEOWN2026DES)). Um artigo de 2026 testa a hipótese de que cada jump cut consome recursos cognitivos e de que cortar demais sobrecarrega, mas não li os resultados ([Dost & Huang](https://archives.marketing-trends-congress.com/2026/pages/PDF/paper_professor_DOST_HUANG.pdf)). Há um sinal contra o excesso: uma agência relata retenção pior no público acima de 35 anos quando havia zoom e whoosh em toda frase ([AIR Media-Tech](https://air.io/en/youtube-hacks/advanced-retention-editing-cutting-patterns-that-keep-viewers-past-minute-8)). É fraco, mas coerente com o padrão 1/f: o destaque só funciona se houver calma em volta.

### Regras com números

| Regra | Número a 60 fps | Força |
|---|---|---|
| A promessa da capa aparece logo; o "wow" visual cedo, mas não no quadro 1 | curto: promessa em 1–3 s; wow em 5–10 s. 16:9: wow por volta de 30 s | fraco (doc vazado + inferência) |
| Re-engajamento (mini-clímax) no 16:9 longo | a cada ~3 min | fraco ([OMR](https://omr.com/de/daily/mrbeast-doc-pdf-leak)) |
| Punch-in de ênfase | escala 1,00 → 1,15–1,20 em 12–20 q (6–10 q, provavelmente a 30 fps) | fraco ([Pixflow](https://pixflow.net/blog/?p=93140)) |
| Punch-in curto com som vence um push longo sem som | ~8 q com whoosh contra ~24 q mudo (supondo fonte a 30 fps) | fraco ([Pixflow](https://pixflow.net/blog/?p=93140)) |
| Zoom de quebra de padrão rápido, nunca de 1 s ou mais | 0,3–0,5 s = 18–30 q | fraco ([Edición Video Pro](https://edicionvideopro.com/?p=2185)) |
| O som do destaque entra no quadro exato do corte ou do zoom | 0 q de diferença | fraco + pesquisa sobre som e corte |
| Orçamento de ênfase | no máximo 1 punch-in a cada 5–10 s, guardado para as frases-chave | fraco (inferência) |
| Mudança visual "a cada 3–7 s" | use só como checagem, não como lei | fraco (vendor, sem dataset) |
| Transição só quando muda o lugar, o tempo ou o assunto; no resto, corte seco | — | ofício ([Tasty Edits](https://www.tastyedits.com/red-flags-of-amateur-video-editors/)) |
| Uma grade de cor para a cena toda (camada de ajuste), não um filtro por clipe | — | ofício ([Editors Keys](https://www.editorskeys.com/blogs/news/5-editing-mistakes-that-make-your-videos-look-amateur-and-how-to-avoid-them)) |
| Texturas por cima (papel, grão) unificam material misto | grão leve, animado | ofício ([aescripts](https://aescripts.com/learn/how-johnny-harris-makes-maps)) |
| A narração define o tempo da animação | voz final antes da animação | ofício ([Kurzgesagt](https://kurzgesagt.org/youtube/)) |

### Erros comuns

Segundo os editores, o que mais entrega o amador é **o som** (nível irregular, distorção, mixagem deixada para o fim). Depois vêm a cor irregular ou com filtro pesado, a transição em todo corte, o tempo morto e o corte seco ([Fstoppers](https://fstoppers.com/education/7-premiere-pro-habits-are-making-your-edits-look-amateur-902662); [Editors Keys](https://www.editorskeys.com/blogs/news/5-editing-mistakes-that-make-your-videos-look-amateur-and-how-to-avoid-them)). O erro oposto também existe e é o nosso maior risco: zoom, tremor e whoosh em tudo. Aí nada se destaca, e o público cansa antes de o assunto acabar.

### Como aplicar no código

Crie um componente `<Enfase tipo="punch|zoom|tremor" quadro={q}>` que sempre dispara junto um efeito sonoro do `projeto/sons/LISTA.json`, alinhado pelo transiente. Registre cada ênfase na ficha para o QC contar o orçamento. Use `@remotion/noise` para o tremor e `@remotion/transitions` para as transições motivadas. **Atenção:** a instalação local (`projeto/estudio/node_modules/@remotion`) tem `captions`, `effects`, `media`, `three`, `openai-whisper`, `elevenlabs` e `paths`, mas **não** tem `transitions`, `motion-blur` nem `noise` (verificado em 16/12/2026). É preciso `npx remotion add @remotion/transitions` ([Remotion Transitions](https://www.remotion.dev/docs/transitions)). O `CameraMotionBlur` multiplica o render pelo número de `samples` ([Remotion motion blur](https://www.remotion.dev/docs/motion-blur/)). Na Intel UHD, prefira `<Trail>` com poucas camadas, ou o rastro próprio do `lutador`.

---

## Módulo 3. Som: a voz manda, e o grave precisa sobreviver ao celular

O mini curso já fixou o master em -14 LUFS, os blocos sem áudio e o fade anti-estalo. O que é novo aqui é a mixagem em camadas, a sincronia dos efeitos e a escuta no celular. **Nenhuma plataforma social publica um alvo de loudness.** Os -14 LUFS do YouTube vêm de medição ("Stats for nerds"), e o YouTube só abaixa, nunca sobe. Para o TikTok, uma tabela de 2026 fala em -9 a -12 LUFS, o que conflita com outras ([Fora Soft](https://www.forasoft.com/learn/audio-for-video/articles-audio/lufs-targets-per-platform-2026)). As specs de cinema e TV servem só para comparar: Netflix -27 LKFS medidos só nos trechos de fala e -2 dBTP, com o pico controlado **por limitador, não abaixando a mixagem**; EBU R128 -23 LUFS ([Netflix](https://backlothelp.netflix.com/hc/en-us/articles/360001794307-Netflix-Sound-Mix-Specifications-Best-Practices-v1-5)).

Randy Thom dá o princípio que organiza tudo. Se cada departamento tenta carregar o filme sozinho (a "teoria dos 100%"), a mixagem entope. É preciso deixar espaço entre as falas para o som entrar, e momentos quietos para o ouvido trabalhar ([Randy Thom](http://filmsound.org/articles/designing_for_sound.htm)). O som de anime **não é realista**: é muito processado e sintetizado, com o whoosh e o golpe em camadas separadas ([Anime Combat Sounds](https://docs.unrealengine.com/marketplace/ko/product/anime-combat-sounds)). O Mickey-mousing (música colada em cada movimento) é a linguagem nativa do cartoon, mas cansa se usado o tempo todo ([StudioBinder](https://www.studiobinder.com/blog/mickey-mousing/)).

O celular é o gargalo. Alto-falantes de telefone ressoam perto de 500 Hz, quase não reproduzem nada abaixo de 100 Hz, e os pequenos não têm saída útil abaixo de ~250 Hz ([USPTO 12604141](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/12604141); [USPTO 9596530](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/9596530)). O truque é **acrescentar harmônicos**, para o grave ser "ouvido" sem a fundamental ([DXOMARK](https://www.dxomark.com/evolution-of-smartphone-audio-playback)).

### Regras com números

| Regra | Número | Força |
|---|---|---|
| Master final | -14 LUFS integrado, true peak ≤ -1 dBTP (-1,5 para folga no AAC) | fraco/guia ([Fora Soft](https://www.forasoft.com/learn/audio-for-video/articles-audio/lufs-targets-per-platform-2026)) |
| Ducking da música sob a voz | -10 a -15 dB; razão 3:1–4:1; ataque 10–50 ms; release 300–800 ms, ou 1–2 s para não "bombear" | guia ([audio.com](https://audio.com/blog/sidechain-compression); [Lynda](https://www.lynda.com/Logic-Pro-tutorials/Keying-gates-compressors-andor-ducking/85998/96060-4.html)) |
| Automação de volume desenhada é melhor que compressor para locução | descer 100–200 ms antes da fala, subir 0,5–1 s depois; ignorar pausas < 600 ms | guia ([Sound On Sound](https://www.soundonsound.com/techniques/duck-tales)) + números meus |
| EQ da voz | passa-alta em 80 Hz (até 120), -12 dB/oitava; presença +2–3 dB em 2–5 kHz, Q largo | guia ([audio.com](https://audio.com/blog/how-to-eq-vocals); [iZotope](https://www.izotope.com/en/learn/how-to-eq-vocals)) |
| Abrir espaço na música | -2 a -4 dB em 300–400 Hz; rolar acima de 10–12 kHz | guia ([Hollyland](https://store.hollyland.com/blogs/creator-hub/use-the-parametric-equalizer-in-premiere-pro)) |
| Ambiente (room tone) | 25–35 dB abaixo da voz (sentido, não ouvido) | ofício |
| Golpe: alinhar o **transiente**, não o início do arquivo | transiente no quadro de contato ou 1 q antes | guia ([SFX Engine](https://sfxengine.com/blog/how-to-sync-sound-effects-with-video); [Morphic](https://morphic.com/resources/how-to/how-to-sync-sound-effects-to-video)) |
| Tolerância de sincronia (do mini curso) | adiantado detectável a partir de +45 ms (~3 q); atrasado a partir de -125 ms (~7 q) | spec ([ITU-R BT.1359](https://www.itu.int/dms_pubrec/itu-r/rec/bt/R-REC-BT.1359-1-199811-I!!PDF-E.pdf)) |
| Whoosh: o pico no meio do arco, terminando no contato | o arquivo começa 6–15 q antes do contato; corte a cauda no contato | ofício |
| Riser sobe até o corte; braam ou stinger no primeiro quadro do plano novo | riser cortado com fade de 5–10 ms; cauda do braam de 1–3 s sob ducking | ofício |
| Impacto em camadas | transiente + corpo + cauda + sub seco, cada um na sua faixa de frequência | guia ([Native Instruments](https://blog.native-instruments.com/5-quick-tips-for-epic-movie-trailer-impacts/)) |
| Variar repetições | sortear entre 3–5 amostras; pitch ±1–2 semitons (`toneFrequency` 0,89–1,12); volume ±2 dB | guia ([Audiokinetic](https://audiokinetic.com/impacter-launch-blog)) + números meus |
| Silêncio antes da revelação | cortar música e ambiente 0,3–1 s antes (18–60 q), com fade de 50–150 ms | ofício (Randy Thom) + números meus |
| Grave no celular | todo sub-drop ou boom com uma camada em 150–800 Hz ou com saturação | medição ([DXOMARK](https://www.dxomark.com/evolution-of-smartphone-audio-playback)) + ofício |
| Música no tempo | quadros por batida = 3600 / BPM (120 BPM = 30 q; 100 = 36); calcule `round(n·3600/BPM)` por batida, sem somar arredondado | matemática |
| Final da música no último quadro | ancorar pelo fim: `início = duraçãoVídeo − duraçãoMúsica`; emenda numa batida forte, com crossfade de 10–50 ms | ofício |
| Licença | Incompetech é CC BY 4.0 e exige crédito na descrição; CC0 não exige | spec ([Incompetech](https://incompetech.com/music/royalty-free/faq.html)) |

Há uma tensão entre as fontes. Os guias de efeitos dizem que o som "um fio adiantado" parece mais natural. O mini curso, apoiado na BT.1359, dizia que, se errar, é melhor errar para depois. As duas coisas cabem juntas: **1 quadro adiantado (17 ms) fica bem abaixo do limite de +45 ms**. A regra final é transiente no contato, com tolerância de -1 a +2 q.

### Erros comuns

Os erros mais comuns são estes. Alinhar o arquivo e não o transiente (muitos efeitos têm alguns quadros de quase-silêncio no começo). Repetir o mesmo impacto até soar mecânico. Colocar um efeito em cada gesto do narrador, o que disputa com a voz. Usar sub-drop sem harmônicos, que some no celular. Usar whoosh estéreo "largo" que se cancela em mono. Misturar 44,1 kHz com 48 kHz. Esquecer o crédito da Incompetech; e mesmo com crédito pode vir reclamação de Content ID, porque terceiros já registraram faixas dela ([Incompetech](https://incompetech.com/music/royalty-free/youtube-contentid.html)).

### Como aplicar no código

O volume do `<Audio>` do Remotion vai de 0 a 1. Prefira `interpolate()` com `useCurrentFrame()` inline em vez do callback. `toneFrequency` vai de 0,01 a 2 ([Remotion Audio](https://www.remotion.dev/docs/media/audio); [volume](https://www.remotion.dev/docs/audio/volume)). Para "subir" um som, normalize o arquivo antes, sem passar de 1. Para variar o pitch de forma determinística, use `random(seed)` do Remotion. O ducking vira um envelope calculado a partir dos timestamps da narração. Na pós, normalize em **dois passes**, com `loudnorm ... linear=true` (em um passe só, o loudnorm age como compressor) ([DEV](https://dev.to/masonwritescode/two-pass-loudness-normalization-with-ffmpeg-loudnorm-the-right-way-1nm3)). Lembre que `ebur128` e `loudnorm` podem discordar em ~0,15 LU no mesmo arquivo ([FFmpeg trac #10209](https://trac.ffmpeg.org/ticket/10209)). Converta tudo para 48 kHz (`-ar 48000`). Para conferir o mono, faça `-ac 1` e compare o loudness: uma queda acima de 3 dB indica cancelamento de fase. Simule o alto-falante do celular com um passa-alta em 200 Hz.

---

## Módulo 4. Cor: valor primeiro, um foco saturado, e o boneco na mesma luz do mundo

A teoria de cor com base é menor do que parece. Em laboratório, preferência e harmonia **sobem quando os matizes são parecidos**, e o contraste de luminosidade pesa na preferência ([Schloss & Palmer 2011](https://link.springer.com/article/10.3758/s13414-010-0027-0)). As cores sozinhas explicam só ~20% da variância da preferência ([Palmer Lab](https://palmerlab.berkeley.edu/Harmony.html)), e estudos antigos discordam entre si ([PMC3037488](https://pmc.ncbi.nlm.nih.gov/articles/PMC3037488)). A regra 60-30-10 não tem origem nem estudo: é folclore de decoração ([Livingetc](https://www.livingetc.com/us/advice/is-the-60-30-10-rule-outdated)). A psicologia da cor é um campo "incipiente", nas palavras dos próprios autores ([Elliot & Maier 2014](https://pubmed.ncbi.nlm.nih.gov/23808916/)). Efeitos famosos falharam em replicação, como vermelho = romance ([PMC10480976](https://pmc.ncbi.nlm.nih.gov/articles/PMC10480976)) e vermelho piorando o desempenho ([Psychonomic 2020](https://link.springer.com/article/10.3758/s13423-020-01772-1)). Conclusão prática: **use a cor por contraste dentro do vídeo** (a paleta muda na virada do "Mas..."), e não por tabelas do tipo "azul = confiança".

O ofício da animação dá ferramentas fortes. O color script nasceu com Ralph Eggleston em Toy Story: pequenos pastéis de cada cena que mapeiam o arco emocional e guiam a iluminação ([MoMA](https://www.moma.org/audio/playlist/192/2575); [Ceros](https://www.ceros.com/inspire/originals/lessons-story-design-pixars-creative-team)). Em Up, o mundo de Carl perde a cor depois da morte da esposa, e os balões devolvem a cor ([/Film](https://www.slashfilm.com/503975/cool-stuff-lou-romanos-color-script-for-pixars-up/)). No anime, a color designer faz a tabela de cores de cada personagem com variações por hora do dia e lugar ([Mantan Web](https://en.mantan-web.jp/article/20251108dog00m200063000c.html); [ANN](https://www.animenewsnetwork.com/interview/2024-11-15/the-complicated-process-of-color-design-in-anime-an-with-nokotan-arisa-komatsu/.216975)). Na luz natural, a sombra puxa para o complementar da luz, porque o céu é azul: luz quente, sombra fria ([Gurney](https://gurneyjourney.blogspot.com/2008/01/golden-hour.html)). Luz fria com sombra quente tende a parecer artificial ([Gurney](https://gurneyjourney.blogspot.com/2008/05/induced-color.html)).

### Regras com números

| Regra | Número | Força |
|---|---|---|
| Valor antes de matiz: o personagem se separa do fundo em cinza | teste com a cena dessaturada; 2–3 massas de valor por quadro | pesquisa (luminosidade pesa) + ofício |
| Saturação máxima só no foco (personagem ou objeto da demo) | cenário com saturação mais baixa | ofício |
| Sombra com matiz deslocado, não "base + preto" | valor -15 a -30%; matiz 10°–30° para azul/violeta em externa de dia | fraco (números sem fonte; direção com base em Gurney) |
| Color script por vídeo | 8–15 miniaturas, uma por bloco (gancho, prós, "Mas...", contras, soluções, pergunta) | ofício (Pixar) + adaptação |
| Cor-assinatura por personagem, com tabela dia/dourado/noite/interior | 1 cor que não se repete em outro principal nem no cenário dominante | ofício (anime) |
| Daltonismo: nunca codificar só por vermelho × verde | ~8% dos homens de origem europeia e ~0,4% das mulheres | pesquisa ([PubMed 22472762](https://pubmed.ncbi.nlm.nih.gov/22472762/)) |
| Pares seguros e codificação dupla | azul × laranja/amarelo; cor + forma + ícone + posição | ofício |
| Contraste de texto | ≥ 4,5:1; texto grande ≥ 3:1 (4,499 reprova) | spec ([W3C 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)) |
| Teal & orange: lift para teal, gain para laranja; o gamma é a roda perigosa (pele) | lift perto do centro | ofício ([Qazi & Co](https://thepostvillage.squarespace.com/blog/common-mistake-beginners-make-when-creating-the-teal-and-orange-look?format=amp)) |
| Ordem do grade | neutro → exposição e contraste → saturação → secundárias → look → scopes | ofício |
| Tone mapping de desenho animado | Neutral (Khronos PBR Neutral) preserva matiz e saturação; ACES desloca matiz nos brilhos | spec ([Khronos via GameDev.net](https://gamedev.net/news/khronos-pbr-neutral-tone-mapper-released-for-true-to-life-color-rendering-of-3d-objects-r2733)); fraco para ACES ([fórum](https://discourse.threejs.org/t/tone-mapping-overview/75204)) |
| Vermelho saturado sofre na subamostragem 4:2:0 | engrossar contorno vermelho ou dar borda escura; evitar #FF0000 em área grande | spec/pesquisa ([SMPTE](https://journal.smpte.org/periodicals/SMPTE%20Motion%20Imaging%20Journal/117/4/17/07269636.pdf)) |
| Faixa legal 8 bits | Y 16–235, U/V 16–240 | spec ([ffmpeg-user](https://ffmpeg.org/pipermail/ffmpeg-user/2015-February/025360.html)) |
| Preto do cenário no OLED | um pouco acima de 0 (8–16 de 255); detalhe importante acima de ~20% | fraco (heurística) |

### Erros comuns

Os erros comuns de iniciante formam uma lista curta:

- tudo saturado no máximo, sem foco;
- personagem e fundo com o mesmo valor, que somem no teste em cinza;
- sombra suja, feita com preto por cima da cor base;
- vermelho × verde como único código;
- legenda colorida e fina;
- degradê escuro sem grão, que vira banding no TikTok;
- tone mapping aplicado duas vezes;
- paleta mudando sem motivo entre partes da série.

O nosso problema central, o boneco 2.5D que parece "adesivo", já foi tratado no módulo 5 do mini curso. A regra resumida: mesmo ponto de preto, a mesma cor de luz multiplicando o boneco, a mesma névoa e o mesmo grão.

### Como aplicar no código

No three.js, use `renderer.outputColorSpace = THREE.SRGBColorSpace`, `renderer.toneMapping = THREE.NeutralToneMapping` e texturas de cor com `SRGBColorSpace`. Os planos de papel dos bonecos ficam **todos** com `toneMapped` igual ao cenário. Misturar faz o boneco ficar mais saturado que o mundo. A página oficial de Color Management não carregou na pesquisa, então confira os nomes na versão instalada ([three.js docs](https://threejs.org/docs/#manual/en/introduction/Color-management)). No canvas 2D, a mistura em sRGB suja os meios-tons. Para tingir o boneco com a cor da luz, converta para linear (a fórmula WCAG abaixo), multiplique e volte para sRGB. Guarde a paleta num objeto `paleta[personagem][luz]` no mundo da série, nunca em cores soltas na cena. O grade final vai num único wrapper `<AbsoluteFill style={{filter}}>` (a camada de ajuste) ou num passe de shader. Para medir, o `signalstats` do ffmpeg dá por quadro SATMAX (0 a ~181), YMIN/YMAX, YLOW/YHIGH (percentis 10% e 90%) e BRNG (fração fora da faixa legal) ([FFmpeg signalstats](https://ayosec.github.io/ffmpeg-filters-docs/4.3/Filters/Video/signalstats.html)). O `gradfun` suaviza degradês, mas a compressão tende a apagar o dither. Grão animado é mais robusto ([FFmpeg gradfun](https://ayosec.github.io/ffmpeg-filters-docs/4.1/Filters/Video/gradfun.html)).

---

## Módulo 5. Design gráfico e legendas: 17 caracteres por segundo, e destaque em vez de repetição

A Netflix publica a norma de legenda mais citável. São no máximo **2 linhas de 42 caracteres**, **20 caracteres/s para adultos e 17 para crianças**, duração de 5/6 s a 7 s, quebra em "pirâmide" e sans branca ([Netflix English](https://partnerhelp.netflixstudios.com/hc/en-us/articles/217350977-English-USA-Timed-Text-Style-Guide); [Netflix General](https://partnerhelp.netflixstudios.com/hc/en-us/articles/215758617-Timed-Text-Style-Guide-General-Requirements)). O tempo é preciso: **2 quadros de intervalo** entre legendas, ou pelo menos meio segundo, nunca algo no meio. A legenda entra no primeiro quadro do áudio. Se a fala começa até 12 quadros (a 24 fps) depois de um corte, a legenda entra no corte ([Netflix Timing](https://partnerhelp.netflixstudios.com/hc/en-us/articles/360051554394-Timed-Text-Style-Guide-Subtitle-Timing-Guidelines)). A BBC mira 160–180 palavras/min, segundo fontes secundárias ([Clevercast](https://clevercast.com/bbc-subtitling-guidelines)). Para o canal, de público familiar, o teto é 17 car/s.

A pesquisa sobre legenda tem dois lados. Mais de 100 estudos mostram que legenda melhora compreensão, atenção e memória ([Gernsbacher 2015](https://successforkidswithhearingloss.com/wp-content/uploads/2020/04/Video-Captions-Benefit-Everyone_2015.pdf)). Mas, em vídeo didático narrado, os princípios de Mayer mostram efeitos bem diferentes:

| Princípio de Mayer | Testes com efeito positivo | Efeito mediano |
|---|---|---|
| Redundância (tirar da tela o texto que já é narrado) | 8 de 12 | d = 0,10 |
| Sinalização (destacar o essencial) | 26 de 28 | d = 0,70 |
| Modalidade (narração em vez de texto junto da animação) | 17 de 17 | d = 1,02 |

([Mayer, UNH](https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-research-based-principles-for-designing-multimedia-instruction-mayer.pdf)). Repetir o mesmo texto lido e ouvido tende a atrapalhar ([Frontiers 2023](https://frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2023.1148035/pdf)). O ganho do estilo palavra por palavra (+34% de tempo assistido) é número de fornecedor sem método ([fluxnote](https://fluxnote.io/blog/ai-captions-that-improve-watch-time)). A síntese: **legenda curta, no ritmo da voz, com uma palavra-chave destacada**, e rótulo de 2–3 palavras colado ao objeto na hora da demonstração, em vez de legenda corrida (isso também cumpre a regra 9).

Nenhuma plataforma publica zona segura para vídeo orgânico. Os números oficiais são de anúncio. No Reels, ficam livres o topo de 14% (269 px), a base de 35% (672 px) e 6% (65 px) de cada lado ([upload-post, citando a Meta](https://www.upload-post.com/tools/safe-zone-checker/)). No Shorts, ficam livres o topo de 288 px, a base de 672 px, 48 px à esquerda e 192 px à direita ([reap.video](https://reap.video/blog/short-form-video-safe-zones)). Na TV 16:9, o título fica em 90% e a ação em 93% da imagem ([ITU-R BT.1848](https://www.itu.int/dms_pubrec/itu-r/rec/bt/R-REC-BT.1848-1-201510-I!!PDF-E.pdf)). A regra 8 do dono (texto entre 10% e 62%, y 192–1190) está certa para o TikTok, mas **o topo de 192 px fica sob o cabeçalho do Reels e do Shorts**.

### Regras com números

| Regra | Número a 60 fps / 1080×1920 | Força |
|---|---|---|
| Tempo mínimo de legenda | `max(50, ceil(caracteres / 17 × 60))` quadros; máximo 420 q (7 s) | spec (Netflix) + conversão |
| Intervalo entre legendas | 0 q (emendada), 5 q (2 q a 24 fps) ou ≥ 30 q; **nunca 1–4 q** | spec (Netflix) + conversão |
| Legenda que acompanha um corte | fala até 30 q depois do corte → a legenda entra no corte; legenda que atravessa um corte entra ≥ 30 q antes dele | spec (Netflix) + conversão |
| Caracteres por linha no 9:16 | 18–22 com letra de ~72 px; 1 linha de 2–4 palavras ou 2 linhas curtas | fraco (conta) |
| Caixa de texto que serve para TikTok, Reels e Shorts | x 65–888, y 290–1190 | médio + conta |
| Caixa de texto só para o TikTok | x 60–960, y 192–1190 | fraco |
| Coluna de botões | nada importante em x > 888 entre y ≈ 700–1700 | médio |
| 16:9 1920×1080 | título seguro: margem de 96 px na horizontal e 54 px na vertical; ação segura: 67 × 38 px | spec (ITU) + conta |
| Tamanho de letra | legenda de 64–76 px negrito (mínimo 48); título de 110–140 px; rótulo de demo de 44–56 px; assinatura de 28–34 px com opacidade 0,25–0,35 | fraco ([blitzcutai](https://blitzcutai.com/blog/best-caption-size-tiktok-2026); [Rev](https://www.rev.com/blog/best-open-caption-font-sizes-for-videos-on-social-media)) |
| Contorno da legenda | ~8–12% do corpo (6–8 px numa letra de 70 px), `paint-order: stroke fill`, mais sombra suave | fraco (heurística) |
| Famílias e cores | no máximo 2 fontes, 1 cor base + 1 de destaque, ~12 palavras visíveis por quadro | ofício ([Blitzcut](https://blitzcutai.com/blog/tiktok-caption-trends-2026)) |
| Pop de palavra | 6–9 q (100–150 ms), mola com overshoot de 5–10% | spec (Material 3) + conversão |
| Entrada de legenda ou rótulo | 12–18 q, `cubic-bezier(0.05, 0.7, 0.1, 1)` | spec ([Material 3](https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-sys-motion.scss)) |
| Saída | 9–12 q, `cubic-bezier(0.3, 0, 0.8, 0.15)`; ~60–75% da entrada | spec (Material 3) |
| Título ou cartão grande | 24–30 q, `cubic-bezier(0.2, 0, 0, 1)` | spec (Material 3) |
| Seta sendo desenhada; rótulo entra depois | seta em 18–30 q; rótulo 4–6 q depois; ponta a 10–20 px do objeto | fraco |
| Escalonamento | por linha: 6–12 q (3–5 q a 24/30 fps); por palavra: 3–5 q | fraco ([Alight Motion](https://alightcreative.com/blog/top-animation-techniques)) |
| Overshoot "Predki": copiar as keys, deslocar ~6 q (a 24/30, ~12–15 q a 60) e passar do alvo | — | ofício ([School of Motion](https://www.schoolofmotion.com/blog/after-effects-animation-trick)) |
| Hierarquia de movimento | um movimento principal por vez; o texto entra 6–12 q antes ou depois da ação grande | ofício |

Uma correção às notas de pesquisa: lá, o escalonamento aparece como "50–80 ms (3–5 quadros a 24–30 fps)". Mas 3–5 quadros a 24–30 fps são 100–200 ms. A 60 fps isso dá 6–12 q, que é o valor por linha usado acima.

### Erros comuns

Os erros comuns são estes. Letra abaixo de 48 px. Parágrafo da narração inteiro na tela. Legenda na base, sob a descrição. Texto atravessando rosto ou demonstração. Fonte e animação diferentes a cada cena. Texto entrando junto com o movimento de câmera e a ação. Overshoot em todas as palavras. Assinatura grande ou opaca demais. Assinatura no canto de cima, que no Reels e no Shorts fica sob o cabeçalho: a opção mais segura entre as plataformas é a lateral esquerda na altura média (x ≈ 70, y ≈ 1150). A Netflix proíbe legenda por cima de texto que já está na imagem.

### Como aplicar no código

Crie um `design.ts` único com os tokens: cores, fontes, tamanhos {título 120, legenda 70, rótulo 50, assinatura 30}, entrada {15 q, curva Material} e escalonamento. A legenda sai de `createTikTokStyleCaptions()` do `@remotion/captions` (já instalado). Teste o `combineTokensWithinMilliseconds` entre 800 e 1200 ms com a voz do Mário ([Remotion captions](https://www.remotion.dev/elements/text/timed-captions/)). Para mola, `spring({fps: 60, config: {damping: 12–15, stiffness: 150–200, mass: 0.6–1}})` dá ~5–10% de overshoot, e `damping ≥ 20` quase não passa do alvo (valores de partida, a conferir no estúdio). Rótulo preso a objeto 3D: use o `project()` do three.js (o "tracking" sai de graça). Para conferir, use o Element de zonas seguras do Remotion ([Remotion Social Safe Zones](https://www.remotion.dev/elements/overlays/social-safe-zones/)). Esconda a camada antes de exportar. O contraste usa a fórmula WCAG: `(L1 + 0,05) / (L2 + 0,05)`, com `L = 0,2126R + 0,7152G + 0,0722B` e cada canal linearizado (`c ≤ 0,04045 ? c/12,92 : ((c+0,055)/1,055)^2,4`) ([W3C](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)).

---

## Módulo 6. Câmera real e virtual: cada movimento tem motivo, e o pico de velocidade tem limite

As regras clássicas de câmera valem igualmente no three.js. A câmera fica de um lado só da linha de ação (180°) ([StudioBinder](https://www.studiobinder.com/blog/what-is-the-180-degree-rule/)). Para trocar de plano do mesmo sujeito, a câmera gira pelo menos **30°** ([Grammar of the Shot](https://www.oreilly.com/library/view/grammar-of-the/9780240521213/Chapter04g.html)), e o layout de CG exige também **≥ 20% de mudança no tamanho** do sujeito ([CG Channel](https://www.cgchannel.com/2018/10/10-essential-tips-to-improve-your-cg-layout-work/)). O enquadramento deixa espaço à frente do movimento (lead room) e pouco espaço acima da cabeça ([LibreTexts](https://human.libretexts.org/Courses/City_College_of_San_Francisco/Video_Production_Handbook_I/08%3A_Video_Aesthetics/8.05%3A_Video_Composition)). No 9:16, o sujeito vai ao centro ([Canon](https://www.canon.com.au/get-inspired/essential-vertical-video-shooting-tips-inyourfayes)). O push-in funciona melhor que o travelling lateral, e dois personagens lado a lado cabem mal: melhor pôr um à frente do outro, em profundidade ([DEV](https://dev.to/cartney/vertical-video-composition-for-drama-the-2026-guide-567l), fonte única). Cortar um master 16:9 para 9:16 perde contexto, então enquadre nativo ([Adobe](https://www.adobe.com/creativecloud/video/discover/vertical-videos)).

A velocidade de pan tem uma regra de fabricante: **no máximo uma largura de quadro a cada 7 s**, a 24 fps com obturador de 180°. É empírica, não é um limite rígido, e mais fps reduz o judder ([RED 101](https://www.reddigitalcinema.com/red-101/camera-panning-speed)). Convertendo: 1/168 da largura por quadro ≈ 6,4 px/quadro em 1080 px. A 60 fps, o mesmo deslocamento por quadro dá ~386 px/s (uma largura a cada ~2,8 s). Mas o nosso render não tem motion blur, o que o deixa mais "estroboscópico". Por isso o alvo conservador é **≤ 4–5 px/quadro** (uma largura em 3,6–4,5 s), e o que deve respeitar o limite é a **velocidade de pico**, não a média. Com easeInOutCubic, o pico é 1,5× a média; com easeInOutSine, ~1,57×.

O padrão de tremor de tela vem do GDC 2016 (Squirrel Eiserloh). Um valor de **trauma** entre 0 e 1 decai com o tempo. O tremor é trauma² e se aplica como máximo × tremor × ruído Perlin, com canais desencontrados ([Game Developer](https://gamedeveloper.com/programming/video-sprucing-up-cameras-with-math)). O exemplo oficial do Bevy usa 20 px e 10°, decaimento de 0,5/s e expoente 2, e aplica o tremor depois da lógica, para ela nunca "ver" o tremor ([Bevy](https://docs.rs/bevy/0.17.3/src/2d_screen_shake/2d_screen_shake.rs.html)). O Godot usa 100×75 px e 0,1 rad ([KidsCanCode](https://kidscancode.org/godot_recipes/3.x/2d/screen_shake/)). A Cinemachine recomenda animar a intensidade do ruído em vez de ligar e desligar ([Unity](https://docs.unity3d.com/Packages/com.unity.cinemachine@3.1/manual/CinemachineBasicMultiChannelPerlin.html)). Demon Slayer anima a ação em 12 fps e o tremor em 24 fps, empurra a câmera na direção do golpe, usa um quadro de impacto de alto contraste e segue o ritmo preparo longo → golpe curto → relaxa longo ([Siraudin](https://jbsiraudin.github.io/blog/demon-slayer-visual-grammar)). John Nesky resume a lição: câmeras são mais notadas quando falham ([GDC Vault](https://gdcvault.com/play/1020460/50-Camera)).

### Regras com números

| Regra | Número a 60 fps | Força |
|---|---|---|
| Corte entre planos do mesmo sujeito | Δângulo ≥ 30° **e** Δtamanho ≥ 20% | ofício |
| Linha de 180° | o lado da câmera em relação à linha A→B não troca num corte seco | ofício |
| Pan ou travelling sem motion blur | pico ≤ 4–5 px/q em 1080 de largura; graus/s máx = FOV horizontal / 2,8–4,5 s | spec do fabricante + conta |
| Whip pan | 6–12 q com borrão; corte no meio do borrão | ofício |
| Segurar parado antes e depois de um movimento | 30–60 q | ofício |
| Push-in emocional | 2–4 s (120–240 q), variação de distância de 5–15% | fraco |
| Push-in de susto | 18–30 q | fraco |
| Dolly zoom (Vertigo) | uma vez por vídeo, 60–180 q, mantendo `H = 2·d·tan(fov/2)` | spec (matemática, [Wikipedia](https://en.wikipedia.org/wiki/Dolly_zoom)) + ofício |
| O `fov` do three.js é **vertical** | o padrão `fov 50` ≈ 21 mm no 16:9 e ≈ 37,5 mm no 9:16; `setFocalLength(35)` dá vertical de 31,4° no 16:9 e de 53,1° no 9:16 | conta (a conferir no código instalado) |
| Lente por emoção | 18–24 mm ação e comédia; 35 mm neutra; 50 mm natural; 85–135 mm tensão | ofício |
| Tremor por trauma | trauma² × ruído; posição máx. 2–3% da largura (22–32 px); giro de 1–3°; decaimento 1,5–3/s; soco leve 0,3, forte 0,6, golpe final 1,0 | spec de engine (Bevy/Godot) + adaptação minha |
| Balanço de câmera na mão (ambiente) | trauma fixo de 0,05–0,25 com frequência baixa | fraco |
| Empurrão de câmera do anime | 1–3% da largura na direção do golpe em 2–4 q; volta com mola em 10–20 q | ofício + conversão |
| Quadro de impacto | 1–3 q (1 quadro a 24 fps = 2,5 q); ≤ 3 clarões grandes por segundo (BT.1702) | ofício + spec |
| DOF falso / rack focus | fundo com blur de 4–12 px; rack de 30–60 q, easeInOutQuad | fraco |
| Curva padrão de câmera | smootherstep `6t⁵ − 15t⁴ + 10t³` (aceleração zero nas pontas) | spec (fade do Perlin) |
| Evitar câmera "robô" | o alvo (lookAt) lidera a posição em 3–6 q; trajetórias com vários pontos em Catmull-Rom | ofício |
| Seguir personagem | mola criticamente amortecida, meia-vida de 0,1–0,3 s (rápida) ou 0,5–1 s (cinemática); look-ahead de 0,3–0,6 s; zona morta de 10–20% da tela | ofício (jogos) |
| Boneco de papel | ângulo entre o eixo da câmera e a normal do papel < ~60° | fraco (a validar) |

### Erros comuns

Os erros comuns são estes:

- movimento sem motivo;
- câmera mexendo o tempo todo;
- cruzar a linha num corte seco;
- jump cut entre enquadramentos parecidos;
- câmera dentro da parede;
- horizonte torto sem querer;
- pan rápido demais no meio da curva de easing;
- zoom puro (só `fov`) quando se queria profundidade: sem paralaxe, parece foto ampliada, e o dolly real é o que vende as camadas de papel;
- `Math.random()` no tremor, o que dá poses diferentes em blocos de render diferentes;
- giro de 10° herdado da demo do Bevy (é forte demais para vídeo).

### Como aplicar no código

Escreva as câmeras em milímetros com `setFocalLength` e deixe o three.js calcular o `fov`. Se o plano precisa manter a altura do personagem entre 9:16 e 16:9, fixe o `fov` vertical direto. O rig de câmera fica em camadas: alvo → mola de seguir → offset de enquadramento → tremor → lente. O tremor é somado no fim e não realimenta nada. Cada movimento no `mapa.ts` ganha um campo `motivo` (seguir, revelar, emoção, impacto). O tremor determinístico fica assim:

```ts
const trauma = (f: number) => Math.min(1, impactos.reduce((s, i) =>
  f < i.f0 ? s : s + Math.max(0, i.amount - DECAY_POR_S * (f - i.f0) / 60), 0));
const k = trauma(f) ** 2, t = (f / 60) * FREQ;           // FREQ ~8–20
cam.position.x += MAX_POS * k * noise2D("x", t, 0);       // @remotion/noise, semente fixa
cam.position.y += MAX_POS * k * noise2D("y", t, 0);
cam.rotation.z += MAX_ROLL * k * noise2D("r", t, 0);
```

Molas de câmera integradas quadro a quadro precisam começar do quadro 0 do plano (ou usar `spring()` do Remotion), para dar o mesmo resultado em qualquer bloco de render.

---

## Módulo 7. O que as escolas ensinam: montagem, som e cor são três ofícios separados

Todos os cursos sérios repetem o mesmo núcleo. Na USP, há três montagens: **Montagem I, obrigatória, com 120 h**, mais Montagem II e III ([Projeto Acadêmico CTR](https://www.eca.usp.br/sites/default/files/inline-files/Projeto%20Acad%C3%AAmico%20CTR.pdf)). Na UFSC, a Montagem Cinematográfica II cobre finalização, efeitos visuais e edição e mixagem de som, ao lado de Som I e II ([CAGR UFSC](https://cagr.sistemas.ufsc.br/relatorios/curriculoCurso?curso=450)). A Feevale tem Edição e Montagem e Motion Design, com 80 h cada ([Feevale 2024/1](https://www.feevale.br/s/conteudo/35bfd496-4bc6-4fc2-a2a0-0ac7752de835/PRODU%c3%87%c3%83O_AUDIOVISUAL_-_TECNOL%c3%93GICO_-_202401_-_NOTURNO.pdf)). A Uninter tem Montagem, Edição e Finalização (45 h) e Design de Som ([Uninter](https://www.uninter.com/graduacao/a-distancia/tecnologia-em-producao-audiovisual/)). A NFTS britânica tem mestrados **separados** de Editing (2 anos), Colour Grading e Sound Design ([NFTS Editing](https://nfts.co.uk/sites/default/files/Editing_MA_Course_Outline_2025.pdf); [Colour Grading](https://nfts.co.uk/sites/default/files/Colour_Grading_MA_Course_Outline_2026.pdf); [Sound Design](https://nfts.co.uk/sites/default/files/sound_design_ma_course_outline_2024.pdf)). Isso confirma que são três ofícios, e não um passe único de "pós". A Gobelins, referência em animação, não tem montagem como matéria separada: o ritmo é ensinado no **animatic e no layout**, que o diretor supervisiona ([Gobelins, referencial](https://www.GOBELINS.fr/sites/default/files/2022-11/animation-concepteur-realisateur-de-films-animation-referentiel-de-competences-2022.pdf)). A pós-produção ensina correção de cor com **scopes e matching de cenas** ([UTU](https://planeamientoeducativo.utu.edu.uy/sites/planeamientoeducativo.utu.edu.uy/files/2026-08/Post_producci%C3%B3n_de_Imagen.pdf); [Católica Porto](https://artes.porto.ucp.pt/en/node/24581)). Os guias oficiais do DaVinci Resolve seguem as páginas Edit, Color, Fairlight, Fusion e Deliver ([Blackmagic Training](https://www.blackmagicdesign.com/products/davinciresolve/training)).

Para quem anima por código, a ordem de estudo é: (1) **montagem**: onde cortar, J/L, continuidade, elipse; (2) **som**: diálogo, efeitos, mixagem; (3) **cor**: primária, matching, scopes; (4) **layout e animatic**: câmera e encenação, e o animatic com a narração é a nossa "ilha de edição"; (5) **motion design**. Os conceitos de ferramenta viram código direto, como mostra a tabela.

| Conceito do editor | Equivalente no código |
|---|---|
| Nesting | componentes e `<Sequence>` |
| Camada de ajuste | um `<AbsoluteFill style={{filter}}>` ou um shader em volta da cena |
| Keyframes | `interpolate(frame, [a, b], [x, y], {easing})` e `spring()` |
| Máscara | `clipPath` ou SVG mask |
| Template | componente com props e schema zod |
| LUT | filtro CSS ou passe de pós no three.js |
| Tracking | o `project()` do three.js |
| Scopes | `signalstats`, `waveform` e `vectorscope` do ffmpeg |

Como na NFTS, cada etapa ganha uma checklist própria.

---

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

## (c) O que continua sem confirmação

Vários números deste curso ainda não têm prova:

- **Nenhum dado confiável liga a frequência de corte à retenção em vídeo curto.** Os "3–7 s por mudança visual" e as porcentagens de ganho são de fornecedor. Também não há duração média de plano medida em Shorts, Reels, TikTok ou desenho infantil.
- O guia da MrBeast foi lido só por resumos, e as páginas da fórmula por minuto não apareceram.
- Os números de J/L, da sobreposição do corte em ação, da pausa de comédia, do zoom punch e da rampa de câmera lenta são de oficina ou dedução minha.
- O limite de 6 q para flash frame é inferência.
- No som, **nenhuma plataforma publica alvo de LUFS**. Faltam números confiáveis para o nível de ambiente e de foley e dado atual e independente de "% com som desligado" no TikTok e no Shorts. Não confirmei se `volume > 1` funciona no Remotion, qual taxa de amostragem o ElevenLabs entrega, nem os termos atuais da biblioteca do TikTok e do Content ID da Incompetech.
- Na cor, a página de Color Management do three.js não carregou, então os nomes das APIs (`NeutralToneMapping`, `outputColorSpace`) precisam ser conferidos na versão instalada. Ainda não comparei ACES, AgX e Neutral numa roda de cores. Os números de deslocamento de matiz na sombra, o preto do OLED e os limiares de SATMAX e BRNG não têm fonte. Falta a fórmula exata do ASC CDL e os coeficientes de simulação de daltonismo (Machado ou Brettel).
- Nas legendas, não há **documento oficial do TikTok com zonas seguras**, e as da Meta e do Google são de anúncio. O documento original da BBC não foi lido. Também não há estudo de palavra por palavra contra frase inteira em vídeo vertical, nem de espessura de contorno.
- Na câmera, a conversão da regra da RED para 60 fps sem motion blur é conta minha. As amplitudes de tremor "de anime", a fórmula do SmoothDamp, a lista completa de Nesky e o custo do `BokehPass` na Intel UHD não foram verificados. A tabela de focais depende de `getFilmHeight` do three.js instalado.
- As apresentações exatas do `@remotion/transitions` (íris, clockWipe) não foram conferidas, e o pacote não está instalado.
- Nos currículos, faltam a grade da UFF, as da FAAP e da PUC, e a trilha de edição da USC.

## Conclusão

A mudança de entendimento é esta: "dinâmico" não é uma velocidade, é uma **relação**. Cada destaque (corte rápido, punch-in, cor saturada, impacto alto) só funciona se houver o contrário perto dele (plano longo, quadro parado, cenário calmo, silêncio). Isso aparece com a mesma forma na pesquisa de ritmo (padrão 1/f), no design de som (Thom), na cor (um foco saturado) e no movimento de interface (um movimento principal por vez). O risco real do canal não é ser lento. É virar o editor que põe zoom e whoosh em toda frase. Por isso o QC deve medir também **o excesso** (orçamento de ênfase, câmera sempre em movimento, ritmo monótono), e não só a falta.

A segunda lição é que, para quem anima por código, quase todo o "olho de editor" vira dado. Linha de 180°, jump cut, judder, zona segura, tempo de leitura, contraste, sincronia de efeito e ducking são contas sobre a ficha que já existe, feitas antes do render, onde a correção é barata. O que só o pixel mostra (cor que não casa, banding, legenda ilegível no celular) fica para o `checar-video.py`. Os números fracos deste curso não devem virar reprovação automática logo de cara. Devem virar **avisos calibrados** nos vídeos já aprovados do Davi e do Ivou, e só depois limites.
