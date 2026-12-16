# Montagem, pós-produção e render/entrega de vídeos animados (9:16 curtos e 16:9 longos)

> Notas de pesquisa de 15/12/2026. Contexto: vídeos feitos por código (three.js + canvas no Remotion), 1080x1920 a 60 fps, render em blocos num notebook com Intel UHD, junção com ffmpeg (`-c:v copy`), hoje em crf 16 a 1440x2560, mixagem com narração ElevenLabs, música e efeitos.
> Atenção: muitas fontes de especificação das redes sociais são blogs de fornecedores, não páginas oficiais. Onde é assim, está marcado.

## 1. Gramática de montagem para animação (180°, 30°, match on action, direção de tela, J/L-cuts, ritmo, transições)

### Takeaway
A hierarquia do Walter Murch (emoção > história > ritmo > olhar > plano 2D > espaço 3D) decide qual regra sacrificar quando não dá para cumprir todas; as regras de continuidade (180°, 30°, corte na ação, direção de tela) servem para o corte ficar "invisível". Em animação por código a câmera é virtual, então essas regras viram regras de posicionamento de câmera no `mapa.ts`.

### Cited Findings
- Regra dos seis de Murch (livro *In the Blink of an Eye*): emoção 51%, história 23%, ritmo 10%, eye-trace (trilha do olhar) 7%, plano 2D da tela 5%, espaço 3D 4%. Quando um corte não satisfaz tudo, sacrifica-se de baixo para cima; cada item ajuda a esconder problemas dos itens abaixo, mas não o contrário — [StudioBinder](https://studiobinder.com/blog/walter-murch-rule-of-six); [UT Austin wiki](https://cloud.wikis.utexas.edu/wiki/spaces/rtf318/pages/80022510/Murch+s+Rule+of+Six). Percentuais vêm de fontes secundárias; não conferi o livro.
- Crítica: em vídeos rápidos, o eye-trace pesa mais do que Murch sugere — [NoFilmSchool](https://nofilmschool.com/2018/08/editing-eye-trace-mind-rule-six-incorrect).
- Regra dos 180°: todas as câmeras ficam de um lado da linha imaginária entre dois personagens, para a direção na tela (quem olha para a esquerda/direita) ficar constante; pode ser quebrada de propósito — [Wikipedia](https://en.wikipedia.org/wiki/180-degree_rule); [Adobe](https://www.adobe.com/creativecloud/video/discover/what-is-the-180-degree-rule).
- Regra dos 30°: entre dois planos do mesmo personagem, a câmera deve girar pelo menos 30° (alguns ensinam 45°), ou mudar bem a lente/tamanho do plano; senão vira jump cut. Wikipedia cita a variante "20 mm/30 graus" e a página está marcada como precisando de fontes — [NoFilmSchool](https://www.nofilmschool.com/30-degree-rule-dps-editors); [Wikipedia](https://en.wikipedia.com/wiki/30-degree_rule).
- Match on action (corte na ação): o movimento continua através do corte; é a base da "montagem invisível" — [StudioBinder continuidade](https://www.studiobinder.com/blog/what-is-continuity-editing/); [StudioBinder direção de tela](https://www.studiobinder.com/blog/what-is-screen-direction-in-film/); [Videomaker](https://www.videomaker.com/article/12986-screen-direction?amp=1).
- Corte "no piscar": Murch associa o ponto de corte ao momento em que a pessoa piscaria (mudança de pensamento) — [PremiumBeat](https://www.premiumbeat.com/blog/cutting-on-the-blink-editing-tips-from-walter-murch).

### Inferences
- Para lutas e perseguições: definir a "linha" de cada cena (ex.: herói sempre entra pela esquerda, vilão pela direita) e só cruzar a linha mostrando a câmera passando por cima dela (movimento contínuo), nunca num corte seco.
- Corte entre dois planos do mesmo boneco: trocar ângulo ≥30° E tamanho do plano (geral → médio → close). Se a câmera virtual só "pula" uns centímetros, prefira um movimento contínuo (o que já casa com a regra 12 do dono).
- Cortar no meio do golpe (match on action): plano A até o punho começar a avançar, plano B com o punho chegando — esconde o corte e dá energia.
- J-cut (o som do próximo plano começa antes da imagem) e L-cut (o som do plano anterior continua por cima do novo) são o jeito padrão de suavizar trocas de cena com narração contínua; ex.: o som do micro-ondas começa 10-15 quadros antes do corte para a cozinha. (Definição de conhecimento geral de montagem; não achei fonte primária nesta pesquisa.)
- Transições (wipe, girar, estrela) tendem a parecer amadoras quando usadas sem motivo; o corte seco é o padrão; dissolve = passagem de tempo; transição "motivada" (objeto passa na frente da câmera, whip pan) esconde a troca de lugar. (Prática geral; sem fonte primária.)
- Plano de ambientação (establishing shot): ao entrar num lugar novo do mundo, um plano curto (1-2 s) mostrando o lugar resolve a regra 11 do dono ("deixar claro onde acontece").
- Plano de reação: cortar para o rosto de quem ouve/vê é o que vende emoção (51% do Murch); em vídeo curto, reação de 0,5-1 s basta.

### Gaps
- Não achei dados confiáveis de duração média de plano (ASL) específica para vídeos verticais curtos; números que circulam (ex.: "troque algo a cada 2-3 s") são de blogs sem método. Não incluí números.
- J/L-cut e regras de transição sem fonte primária citável nesta rodada.

## 2. Enquadramento em 9:16: terços x centro, headroom, look room, zonas da interface, tamanho de texto

### Takeaway
Não existe zona segura oficial publicada pelo TikTok; as guias de terceiros convergem para uma área útil de ~900x1492 px dentro de 1080x1920 (≈108 px em cima, ≈320 px embaixo, ≈60 px à esquerda, ≈120 px à direita). A regra 8 do dono (texto entre 10% e 62% da altura) é mais conservadora que isso e continua boa.

### Cited Findings
- Valores mais citados (orgânico TikTok): área central 900x1492, com ~108 px tapados em cima, ~320 px embaixo, ~60 px à esquerda, ~120 px à direita (botões) — [Postplanify](https://postplanify.com/blog/social-media-safe-zones-2026-complete-guide); [AdaptlyPost](https://adaptlypost.com/blog/social-media-safe-zones-2026-complete-guide).
- Para anúncios: ~900x1442 — mesma fonte acima (blog).
- Versão bem mais rígida: evitar os 240 px de cima, os 660 px de baixo e 120 px de cada lado — [Socialync](https://www.socialync.io/tools/safe-zones/tiktok).
- A interface (botões, legenda, cartões) cobre de 35% a 48% da tela de 1080x1920 — [AI Vid Pipeline checker](https://aividpipeline.com/tools/safe-zone-checker) (ferramenta de terceiros).
- Em iPhone com Dynamic Island a zona de cima encolhe ~40 px a mais — [AdaptlyPost 2027](https://adaptlypost.com/blog/social-media-safe-zones-2027-complete-guide) (blog; não verificado).
- O Remotion tem um elemento pronto de sobreposição de zonas seguras para conferir no Studio — [Remotion Social Safe Zones](https://www.remotion.dev/elements/overlays/social-safe-zones/).

### Inferences
- Em 1080x1920: os 10%-62% do dono = y de 192 a 1190 px. Isso cabe dentro de todas as zonas acima, até a mais rígida (240 px em cima → começar o texto em ~240 px para ser seguro também no Shorts/Reels).
- Margem lateral direita maior que a esquerda (coluna de botões curtir/comentar). Rosto e texto importantes um pouco à esquerda do centro.
- Vertical favorece enquadramento central (o celular é estreito; terços horizontais quase colam no centro), mas os terços verticais servem: olhos do personagem perto da linha de 1/3 de cima (y ≈ 640 px), que fica dentro da zona do dono.
- Look room: se o boneco olha/corre para a direita, deixar mais espaço à direita dele. Headroom: em vertical, deixar pouca sobra acima da cabeça em close (cabeça cortada é pior que espaço demais, mas espaço demais empurra o rosto para a zona do relógio/topo).
- Assinatura @Rickidiculo: canto superior esquerdo abaixo de ~120 px, ou meio-esquerdo; evitar canto inferior direito (botões e nome).
- Tamanho de texto: nenhuma fonte oficial achada; prática comum é legenda com altura de letra ≥ ~50-70 px em 1080 de largura, contorno/sombra e no máximo ~2 linhas. Testar no celular.

### Gaps
- TikTok, Instagram e YouTube não publicam zonas seguras oficiais em pixels (só templates de terceiros). A interface muda com versões do app — conferir no celular.
- Sem fonte primária para tamanho mínimo de legenda.

## 3. Cor e imagem: correção de cor, banding, 10-bit/grão, tags sRGB/Rec.709, diferenças entre telas

### Takeaway
Banding em degradês (céu, aura, luz suave do three.js) é o defeito mais provável neste tipo de vídeo; a solução prática é acrescentar um pouco de ruído/grão ou dither antes do encode de 8 bits (as redes reencodam em 8 bits de qualquer jeito). E o vídeo precisa sair com as tags BT.709 corretas e com a conversão de matriz feita de verdade, não só etiquetada.

### Cited Findings
- Para esconder faixas, o mais fácil é pôr um pouco de ruído/grão depois do degradê; e fazer dither ao converter para 8 bits antes do H.264 — [Adobe Community](https://community.adobe.com/t5/after-effects-discussions/avoid-colour-banding-when-exporting-in-h-264/m-p/12892622); [ffmpeg-user 2011](https://lists.ffmpeg.org/pipermail/ffmpeg-user/2011-March/000192.html).
- Exemplo de cadeia no ffmpeg usada por um usuário: `zscale=...:d=3:...,noise=alls=1:allf=t,format=yuv420p` (d=3 é dither error diffusion) — [lista ffmpeg-user](https://lists.ffmpeg.org/archives/list/ffmpeg-user@ffmpeg.org/thread/EB2U456DV3QIPTKDMPZ4JK32EAC4EU76/).
- 10-bit (`yuv420p10le`) elimina o banding no PC, mas nem todo aparelho toca 10-bit; e a compressão pode "comer" o dither — [VideoHelp](https://forum.videohelp.com/showthread.php?p=2312324); [lista ffmpeg-user](https://lists.ffmpeg.org/archives/list/ffmpeg-user@ffmpeg.org/thread/EB2U456DV3QIPTKDMPZ4JK32EAC4EU76/). O filtro libplacebo tem deband e dither.
- `-tune animation` do x264 ajudou mas não eliminou o banding num teste de usuário — mesma lista.
- Etiquetar com `-colorspace bt709` só marca o arquivo; converter de fato a matriz exige `scale=out_color_matrix=bt709` (ou o filtro `colorspace`). Arquivo sem tags faz o player "adivinhar" a matriz e a cor muda — [FFmpeg trac #8074](https://trac.ffmpeg.org/ticket/8074); [FFmpeg wiki colorspace](https://trac.ffmpeg.org/wiki/colorspace).
- Para Safari/macOS, `-color_trc gamma22` não aparece certo; Academy Software Foundation sugere sRGB (`iec61966-2-1`) para web — [ASWF Encoding Guidelines](https://academysoftwarefoundation.github.io/EncodingGuidelines/WebColorPreservation.html). As fontes divergem entre tag bt709 e sRGB para navegador.
- YouTube pede, para SDR, BT.709 em primárias, transferência e matriz — [YouTube Help](https://support.google.com/youtube/answer/1722171).
- No Remotion, a opção `colorSpace: "bt709"` só converte de fato a partir da v4.0.83 (antes só etiquetava); em v5.0 o padrão mudou para "default" — [Remotion stitchFramesToVideo](https://www.remotion.dev/docs/stitch-frames-to-video).
- Artigo do Canva sobre as armadilhas de espaço de cor com ffmpeg (navegador renderiza em sRGB, vídeo em BT.709) — [Canva Engineering](https://canva.dev/blog/engineering/a-journey-through-colour-space-with-ffmpeg).

### Inferences
- O canvas/WebGL é sRGB; se o vídeo sair como BT.601 sem etiqueta (padrão antigo de muitos encoders em resoluções "SD"), as cores (principalmente vermelhos/verdes de pele e roupas) mudam no celular. Recomendação: renderizar com `--color-space=bt709` no Remotion (v4.0.83+) e, se reencodar no ffmpeg, usar `-colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv` junto com conversão real.
- Banding: no próprio three.js/canvas, acrescentar um grão leve (±1-2 níveis de 255, animado por quadro) em céus, auras e fundos lisos é mais confiável que depender do encoder, porque TikTok/Reels reencodam com bitrate baixo. Grão estático por quadro também ajuda o encoder a não "achatar" o degradê.
- Consistência de cor entre cenas: usar a mesma paleta/iluminação por lugar do mundo (o mundo reaproveitado já ajuda); pele dos bonecos não deve mudar de tom entre planos.
- Por que fica diferente no celular: tela OLED com saturação/brilho próprios, modo escuro/Night Shift, e reencode. Conferir o render no celular antes de postar (regra 13).

### Gaps
- Não achei documentação oficial do TikTok/Instagram sobre tratamento de tags de cor ou 10-bit.

## 4. Encode e entrega: o que as plataformas fazem, melhores configurações, 1440x2560 ajuda?, áudio e loudness

### Takeaway
Todas as plataformas reencodam. Entregue um master H.264 High, yuv420p, BT.709, 60 fps constante, GOP fechado de ~30 quadros, AAC-LC 48 kHz, com bitrate bem acima do que a plataforma vai usar. Subir 1440x2560 provavelmente ajuda no YouTube (faixa de bitrate maior e, segundo a comunidade, VP9/AV1), mas não há prova de que ajude no TikTok/Instagram, que tendem a reduzir para ~1080p.

### Cited Findings
- YouTube (oficial): MP4 com moov no início (faststart), sem edit lists; H.264 High Profile, progressivo, 2 B-frames seguidos, GOP fechado, CABAC, bitrate variável, 4:2:0; GOP = metade da taxa de quadros (30 quadros a 60 fps); quadros na taxa original (24-60); SDR BT.709; bitrate SDR 60 fps: 1080p 12 Mbps, 1440p 24 Mbps; áudio AAC-LC (ou Opus), 48 kHz, estéreo 384 kbps — [YouTube Help](https://support.google.com/youtube/answer/1722171). Para vertical, "o player se adapta" ao formato — mesma página.
- Comunidade: subir ≥1440p faz o YouTube usar VP9 (em vez de AVC) — [OBS forum](https://obsproject.com/forum/threads/youtube-choosing-its-own-encoders-how-to-get-the-best-quality-1080p.154105); ressalva de que o espectador nem sempre recebe a versão VP9 — [VideoHelp](https://forum.videohelp.com/showthread.php?p=2754630). Não oficial; o comportamento pode ter mudado.
- Instagram Reels (oficial): mínimo 30 fps, mínimo 720 px, proporção entre 1.91:1 e 9:16; progressivo, High profile, 4:2:0; sem número de bitrate — [Instagram Help](https://help.instagram.com/1038071743007909).
- Instagram: bitrates recomendados por terceiros conflitam (~3,5 Mbps vs 8-12 Mbps em 1080p) — [ManyChat](https://manychat.com/blog/the-right-instagram-reel-size/); [Adobe Community](https://community.adobe.com/t5/premiere-pro-discussions/what-are-the-actual-best-video-sequence-amp-export-settings-for-instagram/m-p/15200423). Conselho comum: não comprimir duas vezes; exportar um master limpo; converter VFR em CFR para evitar dessincronia — [Visnalize](https://visnalize.com/blog/instagram-media-specs-compression-guide).
- TikTok: não publica bitrate oficial; reencoda tudo; ligar "Permitir uploads em alta qualidade"/"Upload HD" a cada post (afirmação de um blog, não verificada); reduz resoluções maiores para ~1080p; sugestões de 10-15 Mbps a 60 fps — [Submagic 2026](https://www.submagic.co/blog/high-quality-upload-tiktok); [Clipchamp](https://clipchamp.com/en/blog/poor-video-quality-tiktok/); [KineMaster](https://kinemaster.com/blog/save-and-export-for-tiktok). Subir pelo computador (TikTok Studio) é recomendado pela Submagic.
- Loudness: YouTube normaliza para ~-14 LUFS e só abaixa (não sobe) conteúdo mais alto; teto recomendado -1 dBTP — [Production Advice](https://productionadvice.co.uk/youtube-music/); [Sound On Sound](https://www.soundonsound.com/techniques/ian-shepherd-loudness-dynamics). TikTok/Instagram não publicam alvo; estimativas de -14 a -16 LUFS; outlier diz -10 a -12 — [Fora Soft](https://www.forasoft.com/learn/audio-for-video/articles-audio/lufs-targets-per-platform-2026); [OpenClip](https://openclip.app/learn/audio-normalization). Broadcast é -23 LUFS (EBU R128) / -24 (ATSC A/85), não se aplica a redes.
- Remotion: CRF padrão do H.264 é 18 (faixa 1-51); `videoBitrate` não combina com `crf`; ProRes não tem CRF; não reutilizar o mesmo CRF entre codecs — [Remotion Encoding](https://www.remotion.dev/docs/encoding). `x264Preset` padrão é `medium` — [Remotion stitch docs](https://www.remotion.dev/docs/stitch-frames-to-video).

### Inferences
- Configuração final sugerida para o master 9:16 (ffmpeg, depois de juntar os blocos e mixar):
  `-c:v libx264 -profile:v high -pix_fmt yuv420p -preset slow -crf 16 -maxrate 40M -bufsize 80M -g 30 -keyint_min 30 -sc_threshold 0 -bf 2 -flags +cgop -r 60 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv -c:a aac -b:a 320k -ar 48000 -movflags +faststart`.
  (`-g 30` segue o YouTube; `+cgop` = GOP fechado.)
- crf 16 é alto demais para o que as redes usam? Não: o master deve ser melhor que o necessário; a perda está no reencode da plataforma. Mas 1440x2560 crf 16 a 60 fps gera arquivo grande e render lento no Intel UHD. Sugestão: TikTok/Instagram → 1080x1920 (eles reduzem de qualquer jeito; evita uma escala extra feita pela plataforma). YouTube Shorts/16:9 longo → 1440p vale a pena testar (faixa de 24 Mbps e chance de VP9).
- 1440x2560 como master só faz sentido se a cena foi renderizada nessa resolução (nunca ampliar de 1080).
- Taxa de quadros constante (CFR) a 60 fps em todo o arquivo; verificar com `ffprobe -show_entries stream=r_frame_rate,avg_frame_rate`.
- Alvo de áudio: -14 LUFS integrado, -1 dBTP (ou -1,5 por segurança no AAC), medido com `ffmpeg -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=summary` (duas passagens). Esse nível fica perto do alvo de todas as plataformas, então ninguém mexe muito.

### Gaps
- Nenhuma especificação oficial atual (2026) de bitrate/resolução máxima do TikTok foi achada; tudo é de terceiros.
- Não confirmei oficialmente que o TikTok/Instagram mantêm 60 fps em todos os aparelhos/players (o Instagram só fala de mínimo de 30). Testar postando e baixando/observando.
- Sem doc oficial de que HEVC dê melhor resultado no upload; ficar com H.264 (aceito por todas e é o que o YouTube recomenda).

## 5. Motion blur / obturador a 60 fps, judder em panorâmicas, quadros parados ou duplicados

### Takeaway
O padrão de cinema é obturador de 180° (exposição = metade do intervalo entre quadros: 1/120 s a 60 fps); em animação por código não há blur nenhum por padrão, o que deixa movimento rápido "picotado". Panorâmicas lentas demais/rápidas demais geram judder; a regra da RED é não girar mais rápido que uma largura de quadro a cada 7 segundos (pensada para 24 fps; a 60 fps a tolerância é maior).

### Cited Findings
- RED: não fazer pan mais rápido que uma largura de imagem a cada ~7 s, senão o judder atrapalha; vale para qualquer lente/sensor — [RED panning speed](https://red.com/red-101/camera-panning-speed).
- Obturador de 180°: exposição = metade do intervalo do quadro (24 fps → 1/48 s) — [StudioBinder](https://www.studiobinder.com/blog/what-is-the-180-degree-shutter-rule/).
- Menos blur (obturador mais curto) aumenta o judder; truques: seguir um objeto que se move, mais blur, câmera muito lenta, alguém cruzando o quadro — [Shotcut forum](https://forum.shotcut.org/t/help-panning-landscape-video-how-to-fix-motion-blur/36958/4); [Gyroflow docs](https://docs.gyroflow.xyz/app/getting-started/common-filming-tips-and-issues).
- 180° é convenção, não lei; ação rápida às vezes fica melhor com obturador mais curto — [ProVideoCoalition](https://provideocoalition.com/the-180-shutter-angle-rule-is-broken); [NoFilmSchool shutter drag](https://nofilmschool.com/shutter-drag-action).

### Inferences
- No Remotion existe `<CameraMotionBlur>`/`<Trail>` (pacote @remotion/motion-blur) que renderiza subquadros; caro para o Intel UHD. Alternativa barata, que o kit já usa: rastro (smear/trail) só nos golpes e objetos muito rápidos, como nos desenhos animados (smear frames). Equivalente a 180° = juntar o movimento da metade do intervalo do quadro.
- Panorâmicas: a 60 fps o judder é menor que a 24, mas pans lineares longos sobre texturas com linhas verticais (prédios, estantes) ainda "tremem"; usar easing, seguir um personagem e evitar velocidades de câmera constantes muito lentas sobre fundos detalhados.
- Detecção de quadros parados/duplicados: o projeto já tem `projeto/estudio/scripts/medir-fluidez.py` (regra 19). No ffmpeg, `mpdecimate` (com `-loglevel debug`) ou `freezedetect=n=0.001:d=0.05` listam quadros repetidos; `ffprobe -show_frames` mostra timestamps irregulares após a junção.

### Gaps
- Não achei regra de velocidade de pan específica para 60 fps (a da RED é calibrada para cinema/24 fps).

## 6. Pós de áudio: clareza da voz, ducking, EQ, camadas de efeito, room tone, tolerância de sincronia

### Takeaway
Voz sempre em primeiro plano: música cerca de 18-25 dB abaixo da voz enquanto há fala, com ducking de ~12 dB (o padrão do Audacity) e subindo quando a voz para. Sincronia: o público percebe som adiantado a partir de ~45 ms e som atrasado a partir de ~125 ms (ITU-R BT.1359); em boca animada, mire ±1 quadro (±17 ms a 60 fps).

### Cited Findings
- Música sob fala: ~-18 a -25 dB abaixo da voz; ~-10 dB quando ninguém fala — [Mubert docs](https://mubert.com/tools/cast/docs/music-too-loud.md); ducking padrão de 12 dB (Audacity Auto Duck), 18 dB para efeito mais forte — [Boris FX](https://borisfx.com/blog/what-is-audio-ducking-and-how-is-it-used/); [Adobe Premiere auto ducking](https://www.adobe.com/ph_en/learn/premiere-pro/web/automatic-audio-ducking). Não há regra universal; ajustar de ouvido — [Adobe Community](https://community.adobe.com/t5/premiere-pro-discussions/help-with-audio-settings-for-voice-over-and-music/m-p/12039105).
- ITU-R BT.1359-1 (1998): limiar de detecção +45 ms (som adiantado) a -125 ms (som atrasado); aceitabilidade +90/-185 ms (de ponta a ponta); filme: ±meio quadro (~±22 ms a 24 fps) — [ITU-R BT.1359-1](https://www.itu.int/dms_pubrec/itu-r/rec/bt/R-REC-BT.1359-1-199811-I!!PDF-E.pdf); [Fora Soft](https://www.forasoft.com/learn/audio-for-video/articles-audio/lip-sync-itu-r-bt-1359-tolerance-windows). ATSC recomendou ±15 ms — [TV Technology](https://www.tvtechnology.com/opinions/av-synchronization-how-bad-is-bad). O público tolera melhor som atrasado do que adiantado.
- EBU R37: não achei os valores na fonte primária.

### Inferences
- Como não há gravação ao vivo, toda a dessincronia vem do pipeline: concat de AAC com gaps (ver seção 7), resample, ou mixagem com offset. Medir: colocar um "bip + flash" de teste no primeiro quadro de um bloco e conferir.
- Efeito sonoro de impacto deve cair no quadro do contato (o `LISTA.json` com o tempo da batida já serve para isso); 1-2 quadros de antecedência é pior que 1-2 de atraso, pela assimetria do BT.1359.
- Voz ElevenLabs: EQ típico de voz = passa-altas ~80-100 Hz, leve corte em ~200-400 Hz se "embolada", leve realce em 2-5 kHz para inteligibilidade, de-esser se sibilante; compressão leve. (Prática geral de mixagem; sem fonte primária nesta rodada.)
- Room tone: em vídeo 100% sintético, um ambiente de fundo baixinho por lugar (cozinha, rua, laboratório) evita "silêncio digital" entre falas e ajuda a mostrar onde a cena acontece (regra 11). Camadas de efeito: impacto = transiente + corpo grave + cauda/ambiência.
- Ordem recomendada: voz → efeitos → música com ducking → loudnorm final em -14 LUFS / -1,5 dBTP.

### Gaps
- Sem fonte primária para EQ de voz e room tone nesta pesquisa.

## 7. Render eficiente: blocos, codecs intermediários, perda de geração, armadilhas do concat, prévias

### Takeaway
Juntar blocos com `-c:v copy` funciona se todos os blocos tiverem exatamente os mesmos parâmetros e começarem em keyframe; o problema clássico é o áudio AAC de cada bloco (prime/padding de 1024 amostras) gerar estalos ou desvio. Solução: renderizar os blocos SEM áudio (ou com áudio ignorado), juntar só o vídeo e mixar o áudio inteiro numa trilha única no final.

### Cited Findings
- Concat demuxer do ffmpeg: todos os arquivos precisam ter os mesmos streams (mesmos codecs, mesma time base); cada arquivo começa onde o anterior termina; o ajuste é global e "pode causar buracos se os streams não tiverem exatamente a mesma duração"; duração errada causa artefatos — [FFmpeg Formats docs](https://ffmpeg.org/ffmpeg-formats.html).
- inpoint/outpoint funcionam melhor com codecs intra-frame; com H.264 podem aparecer quadros fora do ponto — mesma fonte.
- Remotion: AAC só se emenda sem falha se cada trecho tiver número de amostras múltiplo de 1024; existe a opção `--for-seamless-aac-concatenation` para isso; `combineChunks()` é a API avançada de junção — [Remotion seamless AAC](https://www.remotion.dev/docs/options/for-seamless-aac-concatenation); [Remotion combineChunks](https://remotion.dev/docs/renderer/combine-chunks).
- Codecs intermediários: ProRes no Remotion (arquivos grandes, sem CRF, áudio pcm-16 por padrão) — [Remotion Encoding](https://www.remotion.dev/docs/encoding).
- Conselho de "não comprimir duas vezes" e exportar master limpo — [Visnalize](https://visnalize.com/blog/instagram-media-specs-compression-guide).

### Inferences
- Fluxo recomendado para o notebook:
  1. Blocos em H.264 crf baixo (14-16) **sem áudio** (`--muted` no Remotion), mesma resolução, fps, pix_fmt, preset e `--color-space`; blocos cortados em limites de quadro exatos.
  2. Juntar com concat demuxer `-c copy` (sem perda). Conferir com `ffprobe -count_frames` que o total de quadros = soma dos blocos e que não há timestamp repetido.
  3. Mixar o áudio inteiro (voz+efeitos+música) num WAV 48 kHz único; mux final `-c:v copy -c:a aac -b:a 320k`.
  - Assim há só UMA geração de perda de vídeo (a do bloco) antes da plataforma.
- Se for preciso reencodar o vídeo juntado (ex.: reduzir de 1440 para 1080), fazer a partir dos blocos e não de uma cópia já reduzida; uma geração extra de H.264 em crf ≤16 é quase invisível, mas duas ou três acumulam blocos e banding.
- Intermediário sem perda (ProRes 4444/FFV1/PNG) é o ideal para retoques, mas pesa muito no disco do notebook; H.264 crf 12-14 é um meio-termo razoável.
- Prévias: renderizar em 540x960 e/ou com `--every-nth-frame` (ou só um intervalo de quadros) para revisar ritmo e sincronia antes do render final; render completo só das partes aprovadas.
- Sempre usar `-movflags +faststart` no arquivo final (exigência do YouTube) e conferir duração de áudio = duração de vídeo.

### Gaps
- A página do wiki do ffmpeg sobre concatenação estava bloqueada (proteção anti-bot); usei a documentação oficial de formatos.
- Remotion diz que ainda não documenta bem a junção de áudio em blocos; não testei `combineChunks` nesta pesquisa.
