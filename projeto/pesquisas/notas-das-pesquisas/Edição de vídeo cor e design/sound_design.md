# Design de som e pós-produção de áudio para vídeos animados curtos (TikTok/Shorts 9:16 e YouTube 16:9, narração por IA, lutas, poderes sci-fi e comédia)

Legenda de evidência: **[spec]** = especificação oficial ou documentação primária; **[guia]** = tutorial ou blog do ramo (fonte secundária, números variam); **[ofício]** = regra prática ou "lore" sem medição; **[fraco]** = fonte de fornecedor, autocitada ou sem verificação.

## 1. Camadas da mixagem e níveis relativos (narração, música, SFX, ambiente, foley; ducking; EQ)

### Takeaway
Masterize o arquivo final em **-14 LUFS integrado e true peak ≤ -1 dBTP** (é o alvo mais citado para YouTube; o TikTok não publica alvo). A voz manda: música abaixada **10 a 15 dB** quando há fala (ducking com ataque de 10-50 ms e release de 300 ms a 1 s ou mais), voz com passa-alta em 80-100 Hz e leve presença em 2-5 kHz, música com corte de 2-4 dB em 300-400 Hz.

### Cited Findings
- YouTube: cerca de **-14 LUFS**, só abaixa (nunca sobe) o volume; true peak **-1 dBTP**. O YouTube não publica número oficial, e o valor vem de medição ("Stats for nerds") **[guia]**. — [Fora Soft, LUFS targets 2026](https://www.forasoft.com/learn/audio-for-video/articles-audio/lufs-targets-per-platform-2026)
- TikTok/Instagram/Meta: **sem alvo publicado**; comportamento observado em torno de -14 LUFS, com -1 dBTP recomendado **[fraco]**. — [Fora Soft](https://www.forasoft.com/learn/audio-for-video/articles-audio/lufs-targets-per-platform-2026); outra tabela de 2026 diz -9 a -12 LUFS para TikTok/Reels **[fraco, conflitante]**, citada no resumo de busca de [mixinggpt](https://mixinggpt.com/blog/mixing-mastering-streaming-loudness-2026) e [OpenClip](https://openclip.app/learn/audio-normalization)
- Referências "de cinema/TV" para comparar (não usar como alvo de rede social): Netflix **-27 LKFS ±2 LU com porta de diálogo** (mede só os trechos com fala) e **-2 dBTP**; EBU R128 **-23 LUFS**, -1 dBTP, e o suplemento s4 pede razão loudness/diálogo ≤ 5 LU; ATSC A/85 -24 LKFS **[spec, via resumo]**. — [Fora Soft](https://www.forasoft.com/learn/audio-for-video/articles-audio/lufs-targets-per-platform-2026); [Netflix Sound Mix Specifications](https://backlothelp.netflix.com/hc/en-us/articles/360001794307-Netflix-Sound-Mix-Specifications-Best-Practices-v1-5)
- Netflix: true peak alcançado **com limitador, não abaixando a mixagem**; sugere limitadores a -2,3 dB **[spec]**. Uma página de QC da Netflix cita tolerância de ±3 LU e -1 dB (conflito; conferir a versão atual). — [Netflix Backlot](https://backlothelp.netflix.com/hc/en-us/articles/360001794307-Netflix-Sound-Mix-Specifications-Best-Practices-v1-5); [Netflix QC loudness](https://backlothelp.netflix.com/hc/en-us/articles/360050414014-Loudness-and-True-Peaks-How-to-Measure-and-When-to-Flag)
- Ducking de música sob locução: **10-15 dB de redução, razão 3:1 a 4:1, ataque 10-50 ms, release 300-800 ms** **[guia]**. — [audio.com, sidechain compression](https://audio.com/blog/sidechain-compression)
- Preferir release **longo (1-2 s ou mais)** para a música não "subir entre as palavras" **[guia]**. — [Lynda/LinkedIn Learning, Keying gates/compressors and ducking](https://www.lynda.com/Logic-Pro-tutorials/Keying-gates-compressors-andor-ducking/85998/96060-4.html)
- Padrão de um operador de ducking: limiar -30 dBFS, 4:1, ataque 10 ms, release 200 ms, redução máx. -20 dB; -6 a -12 dB descrito como "mergulho suave" **[spec de produto]**. — [Vindral Composer, Sidechain Ducking](https://composer-docs.vindral.com/operators/operators-sidechain-ducking.html)
- Para locução, automação de volume desenhada à mão é ideal (controle total de cada entrada), em vez de compressor **[guia]**. — [Sound On Sound, Duck Tales](https://www.soundonsound.com/techniques/duck-tales)
- Voz: passa-alta começando em **80 Hz** e subindo até a voz afinar (costuma cair entre 80 e 120 Hz); 80 Hz com inclinação de -12 dB/oitava como ponto de partida **[guia]**. — [audio.com, how to EQ vocals](https://audio.com/blog/how-to-eq-vocals); [Videvo, EQ tips for dialogue](https://www.videvo.net/blog/?p=43181)
- Presença/inteligibilidade em **2-5 kHz**: +2 a +3 dB com Q largo; excesso fica áspero **[guia]**. iZotope situa presença em 3-5 kHz e passa-alta abaixo de 80-100 Hz. — [Hollyland, parametric EQ in Premiere](https://store.hollyland.com/blogs/creator-hub/use-the-parametric-equalizer-in-premiere-pro); [iZotope, how to EQ vocals](https://www.izotope.com/en/learn/how-to-eq-vocals)
- Abrir espaço na música: **-2 a -4 dB em 300-400 Hz** (fundamentais da voz) e rolar suavemente os agudos acima de 10-12 kHz **[guia]**. — [Hollyland](https://store.hollyland.com/blogs/creator-hub/use-the-parametric-equalizer-in-premiere-pro)
- Randy Thom: a "teoria dos 100%" (cada departamento tentando carregar o filme sozinho) gera mixagem entupida; deixar espaço entre as falas para o som entrar **[ofício, ensaio clássico]**. — [Randy Thom, Designing a Movie for Sound](http://filmsound.org/articles/designing_for_sound.htm)

### Inferences
- Receita inicial para o canal (a ajustar no ouvido, **[ofício]**): narração como âncora em torno de -14 a -16 LUFS de curto prazo nos trechos de fala; música sob fala 12-18 dB abaixo da voz (com ducking de 10-15 dB sobre o nível "sozinha"); música sozinha (sem fala) pode subir 6-10 dB; ambiente/room tone 25-35 dB abaixo da voz (presença sentida, não ouvida); impactos de luta podem passar a voz por alguns dB mas nunca sobre uma palavra. O master final passa por normalização de dois passes para -14 LUFS / -1 dBTP.
- Como o YouTube só abaixa, entregar mais baixo que -14 resulta em vídeo mais baixo que os vizinhos; entregar muito acima de -14 só gasta dinâmica (o player abaixa e o impacto fica "achatado"). Para TikTok, -14 LUFS / -1 dBTP é a aposta segura, já que nenhum alvo oficial existe.
- Para ducking por código, envelope desenhado (volume por quadro no Remotion) é mais previsível que compressor: rampa de descida de ~100-200 ms antes da fala e subida de ~500-1000 ms depois da última palavra, ignorando pausas menores que ~600 ms (para não "bombear").

### Gaps
- Não achei página oficial do YouTube nem do TikTok com o número de LUFS; os valores vêm de medição de terceiros.
- Números específicos de nível relativo para ambiente/foley em vídeo curto não apareceram em fonte confiável; os valores acima são de ofício.

## 2. Whooshes, risers, impactos, swells, "braams", stingers: sincronia com corte e movimento

### Takeaway
Alinhe o **transiente** do som (não o início do arquivo) ao quadro de contato; na dúvida, levemente adiantado é melhor que atrasado. Impacto bom = **transiente + corpo + cauda** (+ sub seco), cada camada no seu pedaço do espectro, com variação de pitch/amostra a cada repetição.

### Cited Findings
- Muitos arquivos de SFX têm alguns quadros de quase-silêncio antes do golpe; alinhar o início do arquivo deixa o som atrasado. Corte até o primeiro transiente audível e trabalhe com zoom em nível de quadro **[guia/fornecedor]**. — [SFX Engine, how to sync sound effects](https://sfxengine.com/blog/how-to-sync-sound-effects-with-video)
- Som colocado "um fio adiantado" costuma parecer mais natural que atrasado **[guia/fornecedor]**. — [Morphic, how to sync SFX](https://morphic.com/resources/how-to/how-to-sync-sound-effects-to-video)
- Marcar o pico da ação visual antes de importar o SFX **[guia]**. — [Magic Hour, add SFX and keep them in sync](https://magichour.ai/blog/how-to-add-sound-effects-to-a-video)
- Impacto em três partes: preparação (build-up), golpe e cauda, que podem vir de amostras diferentes **[guia]**. — [Violet Recording, impact sounds](https://violetrecording.com/how-to-make-impact-sounds/)
- Camadas: transiente afiado + corpo tonal (peso) + sub (soco no peito); **sub seco**, EQ separando cada camada; comprimir levemente o corpo para o ataque liderar **[guia]**. — [Native Instruments, trailer impacts](https://blog.native-instruments.com/5-quick-tips-for-epic-movie-trailer-impacts/); [Ableton, high-impact sounds](https://www.ableton.com/fr/blog/learn-how-to-make-high-impact-sounds-for-movies-and-trailers)
- Transiente dura poucos milissegundos; a cauda é a ressonância decaindo **[guia]**. — [Sweetwater inSync](https://www.sweetwater.com/insync/?p=231568)
- Tamanho é percebido como pitch mais grave; queda de pitch (pitch envelope) é ferramenta clássica de impacto e riser **[guia]**. — [Sound On Sound](https://www.soundonsound.com/node/4923344); [Ableton](https://www.ableton.com/fr/blog/learn-how-to-make-high-impact-sounds-for-movies-and-trailers)
- Repetir o mesmo impacto soa mecânico: criar várias versões; som de jogo que dispara dezenas de vezes pede cauda curta, enquanto impacto de trailer usa reverb longo e escuro no corpo **[guia]**. — [Audiokinetic, Impacter](https://audiokinetic.com/impacter-launch-blog); [Native Instruments](https://blog.native-instruments.com/5-quick-tips-for-epic-movie-trailer-impacts/)
- Bibliotecas de luta separam "golpe sem whoosh" de "whoosh do braço" para o editor empilhar os dois **[fornecedor]**. — [A Sound Effect, hand combat](https://www.asoundeffect.com/sound-category/foley/hand-combat-sounds)

### Inferences
- Regras numéricas para o kit (60 fps; **[ofício]**, coerente com as fontes acima):
  - **Golpe/contato:** transiente no quadro de contato ou 1 quadro antes (a 60 fps = 0 a -17 ms). Nunca depois.
  - **Whoosh:** o pico de energia do whoosh no ponto de maior velocidade do movimento (meio do arco), terminando no contato; em geral o arquivo começa 6-15 quadros (60 fps) antes do contato. Corte a cauda do whoosh no contato para o impacto ficar limpo.
  - **Riser:** termina (sobe até o topo) exatamente no corte/revelação; corte o riser seco ou com fade de 5-10 ms no quadro do corte e entre o impacto/braam ali.
  - **Braam/stinger:** transiente no primeiro quadro do plano novo; cauda pode cobrir 1-3 s sob a narração com ducking.
  - **Variação:** a cada repetição, sortear entre 3-5 amostras e variar pitch ±1 a ±2 semitons (no Remotion, `toneFrequency` 0,89-1,12) e volume ±2 dB.
- O projeto já tem `projeto/sons/LISTA.json` com "o tempo da batida" de cada som: usar esse deslocamento para alinhar o transiente, não o início do arquivo.

### Gaps
- Não achei fonte primária (Ben Burtt, Boom Library) com regra numérica de "N quadros antes"; o "levemente adiantado" é ofício. A percepção humana tolera melhor som atrasado que adiantado em fala (lip sync), mas não encontrei fonte para impactos neste ciclo.

## 3. Som para animação e desenho animado: Mickey-mousing, comédia, linguagem sonora de luta de anime

### Takeaway
Mickey-mousing (música e efeitos colados em cada movimento) é a linguagem nativa do cartoon e da comédia, mas usado o tempo todo cansa: reservar para gags e golpes. A luta de anime usa som **não realista, muito processado e sintetizado**, com whoosh e golpe em camadas separadas.

### Cited Findings
- Mickey-mousing: casar a música com a ação na tela, mais comum em animação, ação e comédia (ex.: "boing" quando alguém cai); o nome vem dos primeiros desenhos sonoros da Disney (*Steamboat Willie*, 1928). — [StudioBinder, Mickey Mousing](https://www.studiobinder.com/blog/mickey-mousing/); [Wikipedia](https://en.wikipedia.org/wiki/Mickey_Mousing)
- Nos desenhos da Warner, os efeitos eram marcas rítmicas organizadas pelo andamento da música em folhas de exposição/compasso **[acadêmico]**. — [Cinephile (UBC)](https://ojs.library.ubc.ca/index.php/cinephile/article/download/197955/192368/247296)
- Exemplo de produção: um golpe colocado **fora do tempo** da música para soar como surpresa **[blog de animador]**. — [toonamir.blogspot.com](https://toonamir.blogspot.com/2011/09)
- História do timing musical em animação (bar sheets etc.). — [Shepstone 2022, IADT](https://archive.onshow.iadt.ie/wp-content/uploads/sites/6/2022/04/A-Brief-History-of-Sound-and-Musical-Timing-in-Animation-Production-Research-Paper-David-Shepstone-N00213825.pdf)
- Som de anime "não costuma ser realista": gravações muito alteradas; bibliotecas recriam o som icônico com sintetizadores analógicos/digitais mais gravações de campo **[fornecedor]**. — [Anime Combat Sounds (Unreal Marketplace)](https://docs.unrealengine.com/marketplace/ko/product/anime-combat-sounds); [Anime Epic Combat SFX (itch.io)](https://wowsound.itch.io/anime-epic-combat-sfx-pack)
- Categorias padrão de luta de anime: impactos, "skills" (poderes) e whooshes **[fornecedor]**. — [Construct, Anime Epic Combat SFX Pack](https://construct.net/game-assets/sounds/sound-effects/anime-epic-combat-sfx-pack-2774)
- Randy Thom: as grandes sequências de som são de ponto de vista ("pov") de um personagem; dar momentos para o personagem escutar o ambiente. — [Randy Thom, Designing a Movie for Sound](http://filmsound.org/articles/designing_for_sound.htm)

### Inferences
- Paleta para o canal (**[ofício]**): comédia = boing, apito de deslize, record scratch (antes de "pausa, deixa eu explicar"), grilo no silêncio constrangedor, "ding" de ideia; luta = whoosh + golpe + sub + cauda curta, carregamento de poder com riser tonal subindo de pitch, explosão de aura com braam/sub-drop; nos frames de "câmera lenta" do golpe (`tempoGolpe`), esticar a cauda (reverb/pitch para baixo) em vez de silenciar.
- Usar Mickey-mousing em ações-chave (queda, golpe, revelação) e deixar a narração sem efeitos colados em cada gesto, para a voz não competir.
- Em demonstrações científicas, um som de "foco" (whoosh suave + tom) quando a lupa entra ajuda a guiar o olho.

### Gaps
- Não encontrei fonte primária japonesa (entrevistas de estúdio) sobre convenções de som de luta; o que há é material de bibliotecas comerciais.
- Nenhuma fonte achada trata o "silêncio de comédia" (beat de pausa) com números.

## 4. Silêncio, contraste e escuta no celular (alto-falante de telefone, som desligado, legendas)

### Takeaway
Contraste vende o impacto: tirar o som (ou a música) por um instante antes da revelação faz o golpe parecer maior. Como boa parte vê no alto-falante do celular (fraco abaixo de ~100-300 Hz) e muitos com som desligado, o grave tem de ter harmônicos audíveis e a história tem de funcionar com legenda.

### Cited Findings
- Thom: deixar momentos quietos, segurar o plano após a fala para o som entrar; "privar o olho" leva o ouvido a trabalhar. — [Randy Thom](http://filmsound.org/articles/designing_for_sound.htm)
- Alto-falante de celular: ressonância típica perto de **500 Hz**; conteúdo **abaixo de 100 Hz** pouco reproduzido; alto-falantes portáteis pequenos não geram saída significativa abaixo de ~250 Hz **[patentes]**. — [USPTO patente 12604141](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/12604141); [USPTO 9596530](https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/9596530)
- Medições da DXOMARK: celulares antigos caíam muito abaixo de 300 Hz; topo de linha recentes têm graves melhores; o truque é **adicionar harmônicos** para o grave ser "ouvido" sem a fundamental. — [DXOMARK, evolution of smartphone audio](https://www.dxomark.com/evolution-of-smartphone-audio-playback)
- Medições de loudness/resposta em celulares populares. — [Audiokinetic blog](https://blog.audiokinetic.com/en/loudness-and-frequency-response-on-popular-smart-phones/)
- Fala adulta concentra-se em ~200-3000 Hz, dentro do que o celular reproduz. — citado em resumo de busca ([arXiv 2212.11277](https://arxiv.org/pdf/2212.11277) e fonte forense) **[fraco]**
- Som desligado: 85% dos vídeos do Facebook tocavam sem áudio (dado de **2016**, autocitado); Verizon/Publicis: 80% LinkedIn, 40% Instagram sem som **[datado]**. — [Digiday](https://digiday.com/media/silent-world-facebook-video/); [Storyblocks](https://www.storyblocks.com/resources/blog/video-captioning)
- Kapwing: 92% veem com som desligado no celular, 69% em público e 25% em privado **[fornecedor, sem método claro]**; Meta: legendas aumentam tempo de visualização de anúncios em 12%. — [Kapwing, subtitle statistics](https://kapwing.com/resources/subtitle-statistics)
- TikTok é diferente: **88%** dizem que o som é "vital/essencial" (Nielsen 2020 / Kantar 2021, encomendados pelo TikTok) **[fraco, autointeresse]**; 62% dizem usar com som ligado sempre ou quase sempre. — [TikTok/Kantar](https://ads.tiktok.com/business/en-US/blog/kantar-report-how-brands-are-making-noise-and-driving-impact-with-sound-on-tiktok); [TikTok, Evolution of Sound](https://ads.tiktok.com/business/en-US/blog/evolution-of-sound-volume-1); [Voices.com](https://www.voices.com/?p=21943)

### Inferences
- **Drop-out antes da revelação** (**[ofício]**): cortar música e ambiente 0,3-1,0 s antes (a 60 fps: 18-60 quadros), deixando só um som pequeno (respiração, tique), e então entrar com impacto + música no quadro da revelação. Fazer a música sair com fade curto (50-150 ms), não corte seco, para não soar como erro.
- Sub-drops e booms: sempre com uma camada de 150-800 Hz (corpo) ou saturação para criar harmônicos, senão somem no celular. Conferir a mixagem no próprio celular e num filtro passa-alta em 200 Hz (simulação grosseira).
- No TikTok o som importa mais que no Facebook, mas legendas continuam obrigatórias (regra do canal: entre 10% e 62% da altura).

### Gaps
- Não há dado atual e independente de "% de visualizações com som" para TikTok/Shorts/Reels em 2025-2026.

## 5. Edição de música: corte no tempo, música sob narração, BPM, finais no último quadro, licenças

### Takeaway
Cortes e golpes no tempo da música dão "groove"; o cálculo é direto (quadros por batida = fps × 60 / BPM). Para terminar no último quadro, edite a música de trás para frente (ancore o final da faixa no fim do vídeo e esconda a emenda numa batida forte, sob narração). Incompetech = CC BY 4.0 com crédito obrigatório; reclamações de Content ID podem acontecer mesmo com uso legítimo.

### Cited Findings
- Incompetech: músicas sob **Creative Commons Atribuição 4.0** (faixas antigas podem ser 3.0; conferir a página de cada faixa); uso em vídeo monetizado permitido com crédito. — [Incompetech FAQ](https://incompetech.com/music/royalty-free/faq.html); [Incompetech Twitch FAQ](https://incompetech.com/music/royalty-free/twitchFAQ.html)
- Formato de crédito descrito: título da faixa, Kevin MacLeod (incompetech.com), licença CC BY 4.0 com link **[guia secundário]**. — [licenseorg.com, Incompetech](https://licenseorg.com/guide/music-audio/incompetech)
- Content ID: a própria Incompetech tem páginas explicando reclamações no YouTube; há histórico de terceiros (CD Baby) registrando as faixas no Content ID, gerando reclamações falsas. — [Incompetech, YouTube Content ID](https://incompetech.com/music/royalty-free/youtube-contentid.html); [Incompetech, claims process](https://incompetech.com/music/royalty-free/contentid.html); [Daily Dot](https://dailydot.com/?p=41888)
- Thom: o som deve influenciar a montagem desde o início, e não só reagir à imagem pronta. — [Randy Thom](http://filmsound.org/articles/designing_for_sound.htm)

### Inferences
- **Quadros por batida** (exato): a 60 fps, 120 BPM = 30 quadros; 100 BPM = 36; 128 BPM = 28,125 (arredondar acumulando o erro, ex.: calcular `round(n × 60 × 60 / BPM)` para cada batida n e não somar 28 repetidamente). A 30 fps, metade.
- **Música sob narração** (**[ofício]**): escolher faixas sem voz/melodia principal forte na faixa de 1-4 kHz, ou baixá-las ali; emendas de música em pontos de batida forte (downbeat) com crossfade de 10-50 ms (ou mais longo, 200-500 ms, em pads).
- **Final no último quadro:** posicionar a música de modo que o último acorde/ataque caia no último quadro ou 0,5-1 s antes, com a cauda natural do acorde (não fade) indo até o fim. Para isso, alinhar a partir do final: `início = duraçãoVídeo - duraçãoMúsica` e emendar a parte do meio com corte numa batida.
- **Licença no canal:** CC0 (Freesound CC0, Kenney, OpenGameArt CC0) não exige crédito; CC BY (Incompetech, parte do Freesound) exige crédito na descrição. A regra 14 do canal (descrição sem spoiler, máx. 5 hashtags) tem de deixar espaço para o crédito. Música do catálogo comercial do TikTok não pode ser usada em vídeo fora do app.

### Gaps
- Não verifiquei neste ciclo os termos atuais da biblioteca comercial do TikTok nem a lista do YouTube Audio Library; e não achei confirmação de se as faixas da Incompetech estão em lista branca do Content ID.

## 6. Erros comuns de áudio e detecção automática (estalos, clipping, fase, saltos entre blocos, mono, taxa de amostragem)

### Takeaway
Os erros clássicos de vídeo feito por código são: estalo em início/fim de clipe sem fade, saltos de loudness entre blocos renderizados separadamente, clipping/overs no AAC, e mistura de 44,1 kHz com 48 kHz. Tudo é detectável com ffmpeg (ebur128, loudnorm em dois passes, astats, silencedetect, adeclick).

### Cited Findings
- Normalização em **dois passes** é a recomendada para arquivos: passo 1 mede (I, TP, LRA, limiar), passo 2 aplica com `linear=true` (ganho constante, preserva dinâmica); em um passo o loudnorm age como compressor dinâmico **[guia]**. — [DEV, two-pass loudnorm](https://dev.to/masonwritescode/two-pass-loudness-normalization-with-ffmpeg-loudnorm-the-right-way-1nm3); [DEV, loudnorm guide](https://dev.to/javidjamae/ffmpeg-loudnorm-filter-ebu-r128-loudness-normalization-guide-15d4)
- Teto de true peak (ex.: TP=-1,5) evita clipping em codecs com perda (AAC/MP3) que passam de 0 dB na decodificação **[guia]**. — [DEV loudnorm guide](https://dev.to/javidjamae/ffmpeg-loudnorm-filter-ebu-r128-loudness-normalization-guide-15d4)
- `ebur128` e `loudnorm` usam implementações diferentes e podem diferir (ex.: -22,985 vs -23,14 no mesmo arquivo); também calculam LRA de modo diferente **[bug tracker]**. — [FFmpeg trac #10209](https://trac.ffmpeg.org/ticket/10209)
- `ffmpeg-normalize` faz normalização EBU R128 em dois passes por padrão. — [ffmpeg-normalize (PyPI)](https://pypi.org/project/ffmpeg-normalize/)
- Filtros do ffmpeg (padrões): `afade` curva padrão `tri` (linear), duração por `d`; `acrossfade` com `d`, `curve1/curve2`, overlap ligado; `adeclick` janela 55 ms, limiar 2; `adeclip` janela 55 ms, limiar 10; `acompressor` limiar 0,125, razão 2, ataque 20 ms, release 250 ms **[spec]**. — [FFmpeg Filters Documentation](https://ffmpeg.org/ffmpeg-filters.html)
- Remotion `<Audio>`: `volume` aceita número ou callback `(frame) => number` (callback "não mais recomendado"; preferir `useCurrentFrame()` + `interpolate()` inline, que o Studio desenha como curva); `toneFrequency` de **0,01 a 2** (1 = pitch original); `playbackRate` muda o pitch, a menos que `preservePitch`; `trimBefore` + `durationInFrames`; `loop` com `loopBehavior` `"repeat"`/`"extend"`; `muted` pode variar no tempo **[spec]**. — [Remotion, Audio](https://www.remotion.dev/docs/media/audio); [Remotion, controlling volume](https://www.remotion.dev/docs/audio/volume)
- Remotion: exemplo oficial de fade de 1 s com `interpolate(frame, [0, fps], [0, 1], {extrapolateLeft:'clamp', extrapolateRight:'clamp'})`; faixa documentada de 0 a 1. — [Remotion, volume](https://www.remotion.dev/docs/audio/volume)

### Inferences
Receitas de implementação (testar antes de usar; nomes de opções conferidos na doc do ffmpeg, valores são **[ofício]**):

```bash
# 1) Medir loudness e true peak do master (resumo no fim do log)
ffmpeg -i final.mp4 -af ebur128=peak=true -f null - 2>&1 | tail -n 12

# 2) Normalizar em dois passes para -14 LUFS / -1 dBTP
ffmpeg -i mix.wav -af loudnorm=I=-14:TP=-1:LRA=11:print_format=json -f null -   # passo 1: anotar measured_*
ffmpeg -i mix.wav -af loudnorm=I=-14:TP=-1:LRA=11:measured_I=X:measured_TP=X:measured_LRA=X:measured_thresh=X:offset=X:linear=true -ar 48000 mix_norm.wav

# 3) Clipping/DC/pico por canal (olhar Peak level ~0 dB, Flat factor > 0, DC offset)
ffmpeg -i mix.wav -af astats=metadata=0 -f null - 2>&1 | grep -E "Peak level|Flat factor|Peak count|DC offset"

# 4) Buracos de silêncio inesperados (cortes de áudio entre blocos)
ffmpeg -i final.mp4 -af silencedetect=noise=-50dB:d=0.3 -f null - 2>&1 | grep silence_

# 5) Fades anti-estalo em cada clipe (5-10 ms)
ffmpeg -i sfx.wav -af "afade=t=in:d=0.008,areverse,afade=t=in:d=0.008,areverse" sfx_ok.wav

# 6) Ducking automático (alternativa ao envelope desenhado)
ffmpeg -i musica.wav -i voz.wav -filter_complex "[0][1]sidechaincompress=threshold=0.03:ratio=4:attack=20:release=600[m];[m][1]amix=inputs=2:normalize=0" out.wav

# 7) Tudo na mesma taxa antes de misturar
ffmpeg -i voz_elevenlabs.mp3 -ar 48000 -ac 2 voz48k.wav
```

- **Estalos:** todo clipe que começa ou termina fora de silêncio precisa de fade de **5-10 ms** (a 48 kHz, 240-480 amostras); emendas de música com crossfade de 10-50 ms. No Remotion, um `interpolate` de 0 a 1 nos primeiros 1 quadro (16,7 ms a 60 fps) já serve de fade mínimo.
- **Saltos entre blocos:** como o projeto renderiza em blocos (`render-blocks.mjs`), renderizar/mixar o áudio **uma vez, inteiro**, e só juntar com o vídeo no final; ou medir cada bloco com ebur128 (curto prazo) e checar diferença > 2-3 LU na emenda. Conferir com silencedetect se não surgiu silêncio na junção.
- **Fase/mono:** muitos celulares tocam em mono; somar L+R (`-ac 1`) e comparar loudness com o estéreo: queda > 3 dB indica cancelamento de fase (comum em whooshes "largos" e reverbs estéreo). Manter voz e sub em mono, no centro.
- **Taxa de amostragem:** padronizar tudo em **48 kHz** (padrão de vídeo) antes de mixar; mistura de 44,1 kHz e 48 kHz sem reamostragem correta gera desvio de pitch/tempo e dessincronia progressiva.
- **Volume no Remotion:** como a faixa documentada é 0-1, para "subir" um som baixo normalize o arquivo antes (ffmpeg `volume=+6dB` ou loudnorm por arquivo), não confie em volume > 1. Variação de pitch por repetição: `toneFrequency={0.94 + aleatorio(seed)*0.12}` usando `random()` do Remotion para ser determinístico entre renders.

### Gaps
- A documentação do Remotion lida não diz se `volume` > 1 é aceito nem se o frame do callback é relativo ao início do `<Sequence>` (na prática, `useCurrentFrame()` dentro de um `<Sequence>` é relativo a ele, mas não confirmei neste ciclo).
- As seções de `astats`, `silencedetect`, `sidechaincompress` e `loudnorm` da doc do ffmpeg não couberam na leitura (página truncada); os nomes de opção acima vêm do conhecimento geral e dos guias citados: conferir com `ffmpeg -h filter=astats` etc. antes de usar.
- Não achei fonte sobre a taxa de saída padrão atual do ElevenLabs (o comando 7 assume que possa vir em 44,1 kHz).
