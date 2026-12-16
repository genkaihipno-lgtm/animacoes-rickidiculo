# Design gráfico e motion design para vídeo (9:16 TikTok/Shorts/Reels 1080x1920 e 16:9 YouTube), feito por código (Remotion/React + canvas)

Notas de pesquisa de 16/12/2026. Força da evidência marcada assim: **[forte]** = norma oficial ou estudo revisado; **[média]** = documentação técnica de empresa ou várias fontes secundárias que concordam; **[fraca]** = blog de fornecedor ou número sem método publicado. Contas de conversão para 60 fps e para 1080 px são minhas e estão marcadas como inferência.

## 1. Legendas: velocidade de leitura, linhas, duração e posição (Netflix, BBC)

### Takeaway
A referência mais citável é a Netflix: no máximo 2 linhas e 42 caracteres por linha, 20 caracteres/s para adultos e 17 car/s para conteúdo infantil, duração de 5/6 s a 7 s por legenda e 2 quadros de intervalo entre legendas. Para um público infantil/familiar (como o do canal), o teto prático é 17 car/s.

### Cited Findings
- Netflix (regras gerais): duração mínima de 5/6 de segundo por legenda (20 quadros a 24 fps) e máxima de 7 s; no máximo 2 linhas, ficando em 1 linha a não ser que passe do limite de caracteres; centralizada, no alto ou embaixo da tela; evitar sobrepor texto que já está na imagem e, se não der, pôr a legenda onde for mais fácil de ler. **[forte]** — [Netflix Timed Text Style Guide: General Requirements](https://partnerhelp.netflixstudios.com/hc/en-us/articles/215758617-Timed-Text-Style-Guide-General-Requirements)
- Netflix (inglês EUA): 42 caracteres por linha; até 20 car/s em programas adultos e até 17 car/s em infantis; quebra preferida em "pirâmide" com a base mais pesada, sem deixar só 1 ou 2 palavras na linha de cima; quebrar depois da pontuação e antes de conjunção e preposição; nunca separar artigo do substantivo, nome do sobrenome ou verbo do auxiliar/negação; fonte sans proporcional (Arial é a referência), branca. **[forte]** — [Netflix English (USA) Timed Text Style Guide](https://partnerhelp.netflixstudios.com/hc/en-us/articles/217350977-English-USA-Timed-Text-Style-Guide)
- Netflix (tempo): 2 quadros de intervalo mínimo entre legendas em qualquer taxa de quadros; intervalos de 3 a 11 quadros (a 24 fps) devem ser fechados para 2, ou seja, o intervalo é de 2 quadros ou de pelo menos meio segundo; a legenda entra no primeiro quadro do áudio (ou a 1-2 quadros dele); sem legenda em seguida, sai pelo menos meio segundo depois do fim da fala; se a fala começa até 12 quadros depois de um corte, a legenda entra no corte; uma legenda que atravessa um corte entra pelo menos 12 quadros antes dele. **[forte]** — [Netflix Subtitle Timing Guidelines](https://partnerhelp.netflixstudios.com/hc/en-us/articles/360051554394-Timed-Text-Style-Guide-Subtitle-Timing-Guidelines)
- BBC: velocidade-alvo de 160 a 180 palavras por minuto (cerca de 15 a 17 car/s). Fontes secundárias divergem sobre o limite de caracteres: dizem que a BBC não fixa um número e usa porcentagem da largura (cerca de 68% da largura em 16:9 online); "37 caracteres" vem do teletexto antigo. **[média; não acessei o original, o site da BBC bloqueou a leitura]** — [Clevercast: BBC Subtitling Guidelines](https://clevercast.com/bbc-subtitling-guidelines); [Subtitle reading speed (CPS/WPM)](https://subtitle-toolset.pages.dev/guides/subtitle-reading-speed/)
- DCMP (EUA, legenda educativa) recomenda de 130 a 160 palavras por minuto. **[média]** — [Clevercast](https://clevercast.com/bbc-subtitling-guidelines)

### Inferences
- Convertendo para o padrão do canal (60 fps): duração mínima de 5/6 s = **50 quadros**; máxima de 7 s = 420 quadros; intervalo de 2 quadros a 24 fps = 83 ms, que a 60 fps dá **5 quadros** (ou 0 quadros, emendando quando a fala é contínua). Meio segundo = 30 quadros.
- Fórmula de tempo mínimo na tela: `quadrosMin = max(50, ceil(nCaracteres / 17 * 60))`. Exemplo: legenda de 34 caracteres a 17 car/s precisa de 2 s (120 quadros). Em português, uma palavra tem em média uns 5 a 6 caracteres mais o espaço, então 17 car/s ≈ 2,5 a 3 palavras/s ≈ 150 a 170 palavras/min, o que bate com a faixa da BBC.
- A narração do ElevenLabs costuma ser mais rápida que 3 palavras/s. Legenda que acompanha a fala palavra por palavra não segue a regra de car/s (o texto aparece no ritmo da voz); a regra vale para frases inteiras e textos de tela sem narração.
- No 9:16 a linha de 42 caracteres não cabe em letra grande: com área útil de cerca de 820 px e fonte em negrito de 72 px (largura média de uns 0,55 em ≈ 40 px por caractere), cabem uns **18 a 22 caracteres por linha**. Por isso, nos vídeos curtos, use 1 linha de 2 a 4 palavras ou no máximo 2 linhas curtas.

### Gaps
- Não consegui ler o documento original da BBC (bbc.co.uk bloqueou; o endereço no GitHub deu 404). Os números dela vêm de fontes secundárias.
- A Netflix não tem guia específico para vídeo vertical curto.

## 2. Legendas ajudam? Palavra por palavra (estilo Hormozi/MrBeast) contra frase inteira; redundância

### Takeaway
Legendas melhoram compreensão, atenção e memória (mais de 100 estudos, revisão de Gernsbacher 2015). Mas, em vídeo didático **narrado**, repetir na tela o mesmo texto falado tem efeito pequeno ou negativo (redundância), enquanto destacar o essencial (sinalização) tem efeito grande. O ganho de retenção do estilo palavra por palavra só tem números de fornecedores, sem método publicado.

### Cited Findings
- Gernsbacher (2015), "Video Captions Benefit Everyone" (*Policy Insights from the Behavioral and Brain Sciences* 2(1), 195-202): revisão que afirma que mais de 100 estudos mostram que legendas melhoram compreensão, atenção e memória do vídeo, sobretudo para quem assiste em língua não nativa. É revisão narrativa, não meta-análise. **[forte para "legenda ajuda"]** — [PDF do artigo](https://successforkidswithhearingloss.com/wp-content/uploads/2020/04/Video-Captions-Benefit-Everyone_2015.pdf)
- Princípios de Mayer (resumo de meta-análise de 2021): "redundância", isto é, não pôr legenda na tela num gráfico já narrado, deu efeito positivo em 8 de 12 testes, com efeito mediano d = 0,10 (pequeno). "Sinalização" (destacar o essencial) deu 26 de 28 testes, d = 0,70. Modalidade (narração em vez de texto na tela junto da animação) deu 17 de 17 testes, d = 1,02. O mesmo material considera d > 0,40 educacionalmente importante. **[forte]** — [Mayer, Research-based principles for designing multimedia instruction (UNH)](https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-research-based-principles-for-designing-multimedia-instruction-mayer.pdf)
- Revisão de 2023: a redundância de **conteúdo** pode ajudar, dependendo do conhecimento prévio; a redundância de **canal** (o mesmo texto lido e ouvido) tende a atrapalhar. Adultos mais velhos se beneficiaram de texto redundante em um estudo. **[média]** — [Frontiers in Psychology 2023](https://frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2023.1148035/pdf)
- Sinalização pode ser cor, destaque, setas, zoom e piscadas; as meta-análises acham diferença conforme o tipo de sinal (texto ou gráfico). **[forte]** — [Springer, Cognitive Processing 2020](https://link.springer.com/article/10.1007/s10339-020-01002-5)
- Pesquisa Verizon Media/Publicis (2019, cerca de 5.600 adultos dos EUA): cerca de 80% disseram que legendas os deixam mais propensos a terminar o vídeo; 70 a 85% de visualização sem som é número muito repetido, mas vem de blogs e da era do Facebook. Só achei citações secundárias. **[média/fraca]** — [blitzcutai](https://blitzcutai.com/blog/animated-captions-vs-static-captions); [3Play Media](https://3playmedia.com/blog/studies-find-captions-improve-engagement); [Ai-Media whitepaper](https://ai-media.tv/wp-content/uploads/Whitepaper_Engagement_and_Retention-Final.pdf)
- Palavra por palavra com destaque de cor: "+34% de tempo assistido em 80 vídeos" e "+15 a 25% de conclusão" contra legenda por frase são números de fornecedores **sem método publicado**. **[fraca]** — [fluxnote](https://fluxnote.io/blog/ai-captions-that-improve-watch-time); [dev.to/clamper](https://dev.to/clamper_ai/why-burned-in-captions-double-your-short-video-watch-time-402j)

### Inferences
- Para o canal: legenda curta, sincronizada com a fala e com **uma palavra-chave destacada** (cor ou escala) junta o que tem evidência (sinalização, d = 0,70) com o hábito da plataforma (muita gente assiste sem som). Evite colocar parágrafos inteiros da narração na tela ao lado de uma demonstração: isso é redundância de canal e disputa o olho com a demonstração.
- Na hora de uma demonstração importante, prefira rótulo curto colado ao objeto (2 ou 3 palavras, com seta) em vez de legenda corrida. Isso aplica sinalização e contiguidade e cumpre a regra 9 do dono (legenda nunca por cima da demonstração).

### Gaps
- Não achei estudo revisado comparando palavra por palavra e frase inteira em vídeo curto vertical.

## 3. Zonas seguras da interface (TikTok, Reels, Shorts; 16:9)

### Takeaway
Nenhuma plataforma publica números para vídeo orgânico; os números oficiais são de **anúncios**. O mais conservador que serve para as três ao mesmo tempo em 1080x1920: deixar livre o topo de uns **270 a 290 px**, a base de **672 px (35%)**, uns **65 px à esquerda** e uns **192 px à direita**. No 16:9 de TV, área de título = 90% central e de ação = 93%.

### Cited Findings
- Meta (Reels, anúncios): topo de 14% (269 px) e base de 35% (672 px) livres de texto e logo, e 6% (65 px) de cada lado, segundo ferramentas que citam o Meta Ads Guide. A página oficial da Meta não carregou o conteúdo. **[média]** — [Busca: ferramentas de zona segura citando a Meta](https://www.upload-post.com/tools/safe-zone-checker/); [página da Meta (só título)](https://www.facebook.com/business/help/980593475366490)
- YouTube Shorts (números do Google para anúncios verticais, que rodam no Shorts): topo de 288 px, base de 672 px, 48 px à esquerda e 192 px à direita, o que deixa uma área de 840x960 px começando em (48, 288). Outros sites dão 984x1500, mas são contas próprias. **[média]** — [reap.video](https://reap.video/blog/short-form-video-safe-zones); [socialync Shorts](https://www.socialync.io/tools/safe-zones/youtube-shorts)
- Estimativas não oficiais (Adaptly, "o menor caso entre os aparelhos"): TikTok orgânico com topo de 108, base de 320, esquerda de 60 e direita de 120 px (área de 900x1492); TikTok anúncio com base de 370 px; Reels com topo de 210, base de 310 e direita de 84 px; Shorts com topo de 120, base de 300 (360 com descrição aberta) e direita de 96 px; Facebook Reels com topo de 100 e base de 300 px. O próprio artigo diz que são contas dele, sem documento oficial. **[fraca]** — [Adaptly 2026](https://adaptlypost.com/en/blog/social-media-safe-zones-2026-complete-guide)
- O Remotion tem um "Element" de sobreposição com a interface do TikTok e do Reels em 1080x1920, para conferir a cena (sem números publicados). **[média]** — [Remotion Social Safe Zones](https://www.remotion.dev/elements/overlays/social-safe-zones/)
- TV 16:9 (EBU R95 / ITU-R BT.1848): margem de ação de 3,5% e de gráficos de 5% em cada lado, ou seja, ação segura = 93% e título seguro = 90% da imagem. **[forte]** — [ITU-R BT.1848-1](https://www.itu.int/dms_pubrec/itu-r/rec/bt/R-REC-BT.1848-1-201510-I!!PDF-E.pdf); [EBU R95](https://tech.ebu.ch/docs/r/r095.pdf); [Wikipedia: Safe area](https://Www.Wikipedia.org/wiki/Title_safe)
- Um sistema de marca para 1080x1920 usa 48 px de margem lateral e área de texto de 896x1264 px. É um padrão de uma empresa, não regra de plataforma. **[fraca]** — [Canadian Tire Brand Design System](https://brand-qa2.canadiantire.ca/en/ctr/design-system/omni-channel/motion/margins-and-safe-space.html)

### Inferences
- Regra 8 do dono (texto entre 10% e 62% da altura = y de 192 a 1190 px) bate com a base de 35% (a base livre começa em y = 1248). O topo de 10% (192 px) serve para o TikTok, mas **não** para Reels/Shorts (269 a 288 px). Se o vídeo for postado também no Shorts/Reels, comece títulos em y ≥ 290.
- Caixa de texto recomendada para publicar nas três: `x 65..888, y 290..1190` (cerca de 823x900 px). Para só TikTok: `x 60..960, y 192..1190`.
- Coluna da direita (botões de curtir/comentar): nada importante em x > 888 entre y ≈ 700 e 1700.
- Assinatura "@Rickidiculo" (regra 10): canto superior esquerdo dentro de y 120..260 funciona no TikTok, mas em Reels/Shorts pode ficar sob o cabeçalho. A opção mais segura entre as plataformas é a lateral esquerda na altura média (x ≈ 70, y ≈ 1150), fora da área de ação.
- 16:9 a 1920x1080: título seguro = margem de 96 px na horizontal e 54 px na vertical; ação segura = 67 px e 38 px. No YouTube, reserve também os últimos 5 a 20 s para a tela final (dado de conhecimento geral, não verificado nesta pesquisa).

### Gaps
- Não há documento oficial do TikTok com números de zona segura (nem para anúncios) entre os achados; a interface muda por versão e aparelho. Conferir com captura de tela do app no celular do dono.

## 4. Tipografia para vídeo: tamanho, peso, contorno, contraste

### Takeaway
Em 1080x1920, a legenda principal fica em **60 a 80 px, negrito/semi-negrito, sans**, sempre com contorno ou sombra (ou caixa) para ler sobre qualquer fundo; o mínimo legível citado fica em 48 a 55 px. O contraste mínimo de referência é WCAG 4,5:1 (3:1 para texto grande).

### Cited Findings
- Tamanho de legenda em 1080x1920: mínimo legível de 48 a 55 px, faixa ideal de 60 a 75 px; outro guia fala em 60 a 80 px; outro dá mínimo de 36 px e 48 a 72 px nos anúncios com bom resultado. **[fraca/média: blogs que concordam]** — [blitzcutai: tamanho de legenda TikTok 2026](https://blitzcutai.com/blog/best-caption-size-tiktok-2026); [Opus: design e posição de legenda](https://www.opus.pro/blog/video-caption-design-placement); [Rev: tamanhos de legenda aberta](https://www.rev.com/blog/best-open-caption-font-sizes-for-videos-on-social-media)
  - Contradição: um guia diz "7 a 9% da altura do quadro, o que dá 60 a 80 px", mas 7% de 1920 são 134 px; 60 a 80 px são 3,1 a 4,2% da altura. Use os px, não a porcentagem.
- Peso importa tanto quanto tamanho: um texto de 60 px em peso Regular pode ler pior que um de 48 px em Bold, porque a espessura do traço pesa na leitura rápida. **[fraca]** — [blitzcutai](https://blitzcutai.com/blog/best-caption-size-tiktok-2026)
- Sempre usar contorno ou sombra na legenda para garantir leitura sobre qualquer fundo; uma ferramenta usa contorno de 2 a 3 px (sem dizer a resolução). **[fraca]** — [Opus](https://www.opus.pro/blog/video-caption-design-placement); [Minvo](https://intercom.help/minvo/en/articles/11056313-how-to-customize-captions-in-minvo-style-stroke-background-more)
- WCAG 2.2 (1.4.3, AA): contraste de pelo menos 4,5:1 para texto normal e 3:1 para texto grande (≥ 18 pt = 24 px, ou ≥ 14 pt ≈ 18,5 px em negrito); 4,499 reprova. Fórmula: `(L1+0,05)/(L2+0,05)`, com `L = 0,2126R + 0,7152G + 0,0722B` e cada canal `c = v/255; c ≤ 0,04045 ? c/12,92 : ((c+0,055)/1,055)^2,4`. **[forte]** — [W3C: Understanding Contrast Minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- Netflix: sans proporcional, branca, no tamanho que faça caber 42 caracteres na largura. **[forte]** — [Netflix English Guide](https://partnerhelp.netflixstudios.com/hc/en-us/articles/217350977-English-USA-Timed-Text-Style-Guide)

### Inferences
- Escala tipográfica sugerida para 1080 de largura (o 16:9 a 1920x1080 usa os mesmos px, porque a altura da letra em relação à tela do celular é parecida): título/gancho de 110 a 140 px (fonte display, 1 a 3 palavras); legenda de 64 a 76 px (sans negrito: Montserrat ExtraBold, Poppins Bold, Inter Black, Nunito Black combinam com tom infantil); rótulo de demonstração de 44 a 56 px; assinatura de 28 a 34 px com opacidade de 0,25 a 0,35. Usar no máximo **2 famílias** (1 display + 1 sans).
- Contorno em 1080 px: 2 a 3 px é fino demais para 70 px de letra. Comece com **contorno ≈ 8 a 12% do corpo** (6 a 8 px numa letra de 70 px), em `paint-order: stroke fill` (ou `strokeText` antes do `fillText` no canvas) para não comer o miolo da letra, mais sombra de 0 a 4 px de deslocamento e 8 a 12 px de desfoque com 50 a 60% de opacidade. Isto é heurística de produção, não norma.
- Como o contorno preto dá contraste de cerca de 21:1 com o branco no próprio limite da letra, o teste de WCAG deve ser feito entre o preenchimento e a cor real do fundo **só quando não houver contorno nem caixa**.
- Altura de linha de 1,05 a 1,15 para legenda em caixa-alta; espaçamento entre letras de 0 a +1%. Caixa-alta só em 1 a 4 palavras (frase longa em caixa-alta lê mais devagar; conhecimento tipográfico geral, não verificado nesta pesquisa).

### Gaps
- Não achei estudo revisado com espessura de contorno ideal em px para vídeo vertical; os números acima são heurística.

## 5. Fundamentos de layout: CRAP, Gestalt, grade, foco, espaço negativo

### Takeaway
Os princípios clássicos (Robin Williams: contraste, repetição, alinhamento e proximidade; Gestalt; grades de Müller-Brockmann) entram no vídeo como: **um foco por quadro**, texto e ação em zonas separadas da grade, margens fixas e estilo repetido em todo o vídeo. Não busquei fontes primárias desses livros nesta pesquisa; o que segue é conhecimento consolidado de design, marcado como inferência.

### Cited Findings
- Sinalização (cor, destaque, seta, zoom) direciona a atenção ao que importa e reduz carga cognitiva irrelevante; d mediano de 0,70. **[forte]** — [Mayer (UNH)](https://www.unh.edu/teaching-learning-resource-hub/sites/default/files/media/2023-06/itow-research-based-principles-for-designing-multimedia-instruction-mayer.pdf); [Springer 2020](https://link.springer.com/article/10.1007/s10339-020-01002-5)
- Netflix: legenda não pode sobrepor texto que já está na imagem. **[forte]** — [Netflix General Requirements](https://partnerhelp.netflixstudios.com/hc/en-us/articles/215758617-Timed-Text-Style-Guide-General-Requirements)

### Inferences (conhecimento de design, sem fonte buscada aqui)
- **CRAP no vídeo:** *Contraste* (um elemento domina pelo tamanho, pela cor ou pelo movimento; se tudo é grande, nada é); *Repetição* (mesma fonte, cor de destaque, cantos, sombra e animação de entrada no vídeo todo e na série); *Alinhamento* (tudo encostado a eixos da grade: centro em x = 540 ou margem de 65 px); *Proximidade* (rótulo colado ao objeto que ele nomeia, a no máximo cerca de 40 a 60 px; elementos que não têm relação, afastados).
- **Gestalt:** figura e fundo (texto sobre área calma ou caixa); proximidade e semelhança (mesma cor = mesmo conceito, por exemplo "prós" numa cor de destaque sem rotular os lados, regra 5); destino comum (elementos que se movem juntos são lidos como grupo, use isso no escalonamento).
- **Grade 9:16 sugerida:** 6 colunas em 823 px úteis (calha de 24 px) e linhas-base de 8 px; três faixas verticais: y 290 a 560 = título/gancho; y 560 a 1190 = ação, demonstração e personagem; y 1190 a 1248 = folga; abaixo de 1248 só cenário. A legenda fica na faixa de cima ou logo acima da ação, nunca sobre ela (regras 8 e 9).
- **Grade 16:9:** 12 colunas com margens de título seguro (96/54 px); terço inferior (lower third) em y ≈ 760 a 970, x a partir de 96.
- **Ponto focal:** um único elemento ativo por vez (o olho vai para o que se mexe, para o maior contraste e para rostos); posicionar o foco nos terços (x ≈ 360/720, y ≈ 640/1280) ou no centro em vertical; espaço negativo de pelo menos 30 a 40% do quadro em cenas com texto.
- **Peso visual:** saturação, tamanho, contraste e movimento somam peso; equilibrar texto pesado de um lado com personagem do outro.

### Gaps
- Não busquei os textos de Robin Williams nem de Müller-Brockmann; as aplicações acima não têm citação direta.

## 6. Princípios de motion design: easing, duração, escalonamento, overshoot, hierarquia de movimento

### Takeaway
Os números do Material Design 3 dão uma tabela confiável: entrada de elementos de 200 a 500 ms com curva "emphasized" `cubic-bezier(0.2, 0, 0, 1)`, saída mais curta com aceleração. Escalonamento de cerca de 3 a 5 quadros (a 24/30 fps) entre linhas e overshoot pequeno que se acomoda são a prática do After Effects (School of Motion), com evidência de ofício e não de estudo.

### Cited Findings
- Material Design 3, tokens de duração: short1-4 = 50/100/150/200 ms; medium1-4 = 250/300/350/400 ms; long1-4 = 450/500/550/600 ms; extra-long1-4 = 700/800/900/1000 ms. **[forte]** — [material-web tokens _md-sys-motion.scss](https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-sys-motion.scss)
- Material Design 3, curvas: emphasized/standard `cubic-bezier(0.2, 0, 0, 1)`; emphasized-decelerate `(0.05, 0.7, 0.1, 1)`; emphasized-accelerate `(0.3, 0, 0.8, 0.15)`; standard-decelerate `(0, 0, 0, 1)`; standard-accelerate `(0.3, 0, 1, 1)`; legada `(0.4, 0, 0.2, 1)`. **[forte]** — [material-web tokens](https://github.com/material-components/material-web/blob/main/tokens/versions/v0_192/_md-sys-motion.scss)
- School of Motion ("truque Predki"): copiar os keyframes, deslocar uns 6 quadros adiante e passar um pouco do alvo, para o elemento ultrapassar e se acomodar; usar o editor de curvas. **[média]** — [School of Motion: The Predki Animation Trick](https://www.schoolofmotion.com/blog/after-effects-animation-trick)
- Escalonamento: cada caractere ou palavra começa um pouco depois do anterior (fila, ou abrindo do centro). Um guia sugere defasar cada linha de texto de 3 a 5 quadros (fonte de fornecedor). **[média/fraca]** — [Motion: text animation](https://motion.dev/docs/text-animation); [Alight Motion blog](https://alightcreative.com/blog/top-animation-techniques)
- Manter a mesma curva nas animações que se sobrepõem, para a sequência parecer coesa. **[média]** — [Webflow University: sequencing & timing](https://university.webflow.com/course-lesson/interactions-animations-sequencing-timing)
- Defasar 1 a 2 quadros entre largura e altura sugere comprimir e esticar (squash and stretch), com overshoot que decai. **[fraca]** — [invideo FAQ](https://invideo.io/faq/why-does-staggering-width-and-height-keyframes-by-12/)

### Inferences (tabela pronta para 60 fps)
| Uso | ms | quadros a 60 fps | curva |
|---|---|---|---|
| pop de palavra na legenda | 100 a 150 | 6 a 9 | emphasized-decelerate ou mola com overshoot de 5 a 10% |
| entrada de legenda ou rótulo | 200 a 300 | 12 a 18 | emphasized-decelerate `(0.05,0.7,0.1,1)` |
| saída de legenda ou rótulo | 150 a 200 | 9 a 12 | emphasized-accelerate `(0.3,0,0.8,0.15)` |
| título grande ou cartão | 400 a 500 | 24 a 30 | emphasized `(0.2,0,0,1)` |
| seta ou traço sendo desenhado | 300 a 500 | 18 a 30 | standard |
| transição de cena com texto | 500 a 800 | 30 a 48 | emphasized |
| escalonamento entre palavras/linhas | 50 a 80 (3 a 5 quadros a 24-30 fps) | **3 a 5** por palavra, 6 a 10 por linha | — |
- Saída mais curta que entrada (cerca de 60 a 75% da entrada). O texto fica **parado e legível** pelo tempo da regra 1 (mínimo de 50 quadros e 17 car/s) sem contar entrada e saída.
- **Hierarquia de movimento:** um movimento principal por vez; enquanto o personagem faz a ação grande, o texto já está parado (entra antes da ação ou depois dela, com 6 a 12 quadros de folga). Câmera mexendo e texto entrando ao mesmo tempo só se o texto estiver preso à tela (não ao mundo).
- **Antecipação em texto:** recuo de 3 a 5% de escala por 3 a 4 quadros antes de um "pop" de impacto; reservar para palavras-chave (não em todas as palavras).
- Molas do Remotion: `spring({frame, fps: 60, config: {damping: 12 a 15, stiffness: 150 a 200, mass: 0.6 a 1}})` dão de 5 a 10% de overshoot; `damping ≥ 20` quase sem overshoot, para textos calmos. Valores de partida por experiência, conferir no estúdio.
- Lower third (16:9): entra em 18 a 24 quadros, fica de 3 a 5 s e sai em 12 a 15 quadros; barra entra primeiro e o texto vem 4 a 6 quadros depois.
- Callout/seta: a seta se desenha (18 a 30 quadros), o rótulo entra 4 a 6 quadros depois do fim da seta, e a ponta da seta para a 10 a 20 px do objeto, sem cobri-lo.
- Infográfico: barra ou número cresce em 30 a 60 quadros com easing de desaceleração; contador de número termina junto com a barra; destaque o número final com um pop de 6 a 9 quadros.

### Gaps
- Apple HIG (movimento) e as páginas completas da School of Motion não foram lidas; não achei números oficiais de escalonamento em quadros para vídeo.

## 7. Consistência visual e marca d'água; erros comuns e checagens automáticas

### Takeaway
Um sistema de design do canal (paleta fixa, 2 fontes, um estilo de figurinha e uma animação de entrada padrão) evita a maioria dos erros. Os erros mais comuns (texto pequeno, fontes demais, texto sobre rosto e ação, poluição) podem ser checados por código: caixas de colisão contra as zonas seguras e contra as caixas dos personagens, contraste WCAG por amostragem de pixels e OCR no quadro renderizado.

### Cited Findings
- Fontes de produção recomendam conferir o vídeo num celular real, a um braço de distância; colocar a legenda sem cobrir rostos ou o visual principal. **[fraca/média]** — [blitzcutai](https://blitzcutai.com/blog/best-caption-size-tiktok-2026); [CapCut: posição da legenda em vertical](https://www.capcut.com/create/vertical-video-subtitles-placement-tips)
- Ao usar sobreposição de zona segura no editor, esconder a camada antes de exportar para ela não sair gravada no vídeo. **[média]** — [busca: Kapwing/Socialync](https://www.kapwing.com/video-editor/tiktok/safe-zone)
- Contraste mínimo WCAG 4,5:1 / 3:1, com a fórmula para calcular. **[forte]** — [W3C](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)

### Inferences (checagens prontas para código)
- **Tokens do canal** num único `design.ts`: `cores {fundo, texto:'#FFFFFF', contorno:'#111', destaque1, destaque2}`, `fontes {display, texto}`, `tamanhos {titulo:120, legenda:70, rotulo:50, assinatura:30}`, `entrada {quadros:15, curva:[0.05,0.7,0.1,1]}`, `escalonamento:4`. Mudou o estilo, muda só ali.
- **Assinatura:** 28 a 34 px, opacidade de 0,25 a 0,35, sempre no mesmo canto, fora da coluna de botões e da base de 35%.
- **Checagem 1, zonas:** para cada texto, `bbox` dentro de `x 65..888, y 290..1190` (ou da caixa só do TikTok). Reprovar se passar.
- **Checagem 2, colisão:** interseção entre a `bbox` do texto e as caixas de rostos, mãos e objetos de demonstração (os bonecos e o mundo já sabem suas posições na cena) = 0 px²; folga mínima de 24 px.
- **Checagem 3, contraste:** amostrar os pixels do fundo sob a `bbox` no quadro renderizado; calcular o pior contraste entre o preenchimento e o fundo; se ficar abaixo de 4,5:1 (texto < 24 px) ou 3:1 (texto grande) e não houver contorno nem caixa, reprovar.
- **Checagem 4, tempo:** `quadrosNaTela ≥ max(50, ceil(chars/17*60))`; intervalo entre legendas de 0 ou ≥ 5 quadros a 60 fps (nunca 1 a 4 quadros, que dá "piscada").
- **Checagem 5, OCR:** rodar Tesseract/EasyOCR num quadro por legenda, reduzido para 360x640 (simula tela de celular); se o OCR não ler a palavra, o texto está pequeno ou com pouco contraste.
- **Checagem 6, poluição:** no máximo 2 famílias de fonte, 3 cores de texto e cerca de 12 palavras visíveis por quadro (fora o cenário).
- **Erros comuns a evitar:** letra abaixo de 48 px; parágrafo da narração inteiro na tela; legenda na base (fica sob a descrição); texto atravessando rosto ou demonstração; cada cena com uma fonte e animação diferentes; texto entrando junto com o movimento de câmera e a ação; overshoot exagerado em todas as palavras (cansa); assinatura grande ou opaca demais.

### Gaps
- Não achei estudo que meça o efeito de "fontes demais" ou "poluição" na retenção; são regras de ofício.
