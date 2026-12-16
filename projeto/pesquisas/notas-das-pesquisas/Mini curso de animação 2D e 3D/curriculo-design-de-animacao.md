# Currículo de Design de Animação: o que separa animação profissional de amadora (timing, atuação, encenação, cor, design)

> Notas de pesquisa (15/12/2026). Fora do escopo: rig (Live2D/Spine/Moho), que outro pesquisador cobriu.
> Conversão usada: 1 quadro a 24 fps = 2,5 quadros a 60 fps (1 s = 24 q = 60 q). "Em 2s" a 24 fps = 12 desenhos/s; a 60 fps, segurar cada pose por 5 quadros dá o mesmo ritmo.
> Legenda: **[F]** = com fonte citada; **[I]** = inferência minha; **[P]** = conhecimento prévio dos livros, NÃO verificado nesta pesquisa (conferir antes de virar regra).

## 1. Richard Williams (Animator's Survival Kit): timing, espaçamento, holds, caminhadas

### Takeaway
O "kit de sobrevivência" se resume a: definir o compasso (beat) da ação em quadros, segurar a pose-chave tempo bastante para ser lida (6 a 12 quadros a 24 fps = 15 a 30 a 60 fps) e variar o espaçamento (não o tempo) para dar peso. As tabelas de caminhada por quadros/passo vêm de anotações de alunos sobre o livro (pp. 102-115), não do texto original.

### Cited Findings
- O sumário do livro tem seções "Timing a Fast Action" (p. 52), "Getting Into and Out of Holds", "Ones or Twos?" (p. 56), "How Long to Hold?" (p. 58), "Timing a Walk" (p. 102) e "Types of Walk" (p. 104) — [Scribd, índice do livro](https://www.scribd.com/doc/47396295/The-Animator-s-Survival-Kit) **[F]**
- Williams usa "frame" = 1/24 s — [Wikipedia, The Animator's Survival Kit](https://en.wikipedia.org/wiki/The_Animator%27s_Survival_Kit) **[F]**
- Regra de Williams relatada: 2s para ações normais, 1s para ações muito rápidas — [fullfrontal.moe, timing and spacing](https://fullfrontal.moe/animation-fundamentals-timing-and-spacing/) **[F, secundária]**
- Caminhada começa definindo o "beat". Gente comum anda "em 12" (meio segundo por passo, 2 passos/s, "tempo de marcha"). Tabela de passos (quadros por passo a 24 fps → equivalente a 60 fps):
  - 4 q → corrida muito rápida → **10 q a 60 fps**
  - 6 q → corrida ou caminhada muito rápida → **15 q**
  - 8 q → corrida lenta ou caminhada "cartoon" → **20 q**
  - 12 q → caminhada firme, de negócios, "natural" → **30 q**
  - 16 q → passeio (stroll) → **40 q**
  - 20 q → idoso/cansado → **50 q**
  - 24 q → passo lento → **60 q**
  — [anotações de aluno sobre o livro, pp. 102-115](https://s184753.blogspot.com/2019/01/more-research-animators-survival-kit.html) **[F, secundária]**. Conflito: Adobe diz que "8 é o padrão" e que andar mais rápido precisa de *mais* quadros, o que contradiz Williams (mais rápido = menos quadros por passo) — [Adobe, walk cycle](https://www.adobe.com/uk/creativecloud/animation/discover/animation-walk-cycle.html). Fico com Williams.
- Tutorial que segue Williams coloca os contatos da caminhada nos quadros 1, 13 e 25 (passo de 12 q, ciclo de 24 q) → a 60 fps: contatos em 0, 30, 60 — [Monmouth University, Walk Cycle](https://animation.monmouth.edu/instruct/?p=351) **[F, secundária]**
- Hold de pose-chave: 6 a 12 quadros a 24 fps (¼ a ½ s) para a atitude ser lida → **15 a 30 q a 60 fps**. Breakdowns de slow-in/slow-out recebem 4 a 8 q; intermediários retos 1 ou 2 q. Ações lentas em 6/8/10/12, rápidas em 1/2/4 — [Animation Mentor blog](https://www.animationmentor.com/?p=39145) **[F]**
- "Quando achar que já é hora de sair da pose, acrescente mais 8 a 10 quadros" (24 fps → +20 a 25 q a 60 fps) — [Animation Apprentice](https://animationapprentice.blogspot.com/2025/08/why-animators-should-hold-their-poses.html) **[F]**
- Moving hold = segurar a pose muito tempo sem parecer morta: olhos vivos, pequeno overshoot ou ease lento para uma segunda pose levemente modificada — [Animation Mentor (Shawn Kelly)](https://www.animationmentor.com/?p=5052); [Blender 2.5 Character Animation Cookbook, "Hold, but not still"](https://www.oreilly.com/library/view/blender-25-character/9781849513203/ch09s03.html) **[F]**
- Se mexe demais = "floaty"; se para totalmente = morre — [busca Animation Mentor, resumo](https://www.animationmentor.com/?p=5648) **[F, trecho]**

### Inferences
- **[P]** Williams: "o intermediário não é a metade" — favorecer (favor) a pose de onde sai ou para onde vai; a curva de espaçamento é que dá peso. Em código: nunca interpolar linear entre poses; usar ease com espaçamento explícito (ex.: chart de 5 posições 1-2-4-7-10 em vez de 1-3-5-7-9). **[I]** Checagem: deslocamento por quadro entre duas chaves não pode ser constante (variação < 10% em todo o trecho = "linear demais").
- **[P]** Antecipação: na tradição Williams/Disney, antecipação é mais lenta que a ação e a ação é rápida; exemplo comum de take: antecipação ~6-8 q, a "batida" 2-4 q, settle 8-12 q (24 fps) → a 60 fps: 15-20 / 5-10 / 20-30. Valores não confirmados com fonte nesta pesquisa.
- **[P]** Corrida: pelo menos um quadro sem contato (os dois pés no ar); caminhada nunca tem os dois pés no ar.
- **[P]** Sucessão/quebra de articulações ("breaking joints"): o movimento passa da raiz para a ponta (ombro → cotovelo → punho → dedos), cada elo atrasado 1-2 q (24 fps) → **2-5 q a 60 fps**; articulações podem "quebrar" para o lado contrário por um quadro para dar flexibilidade (estilo Milt Kahl).
- **[I]** Para o kit (60 fps com molas): o equivalente a "2s" é segurar ou suavizar; o risco a 60 fps é o oposto do amador em 2s: tudo deslizando o tempo todo (floaty). A mola precisa chegar e *assentar* (settle) em 15-30 q e ficar em moving hold, não oscilar indefinidamente.
- **[I]** Checagem automática: em cada pose-chave do roteiro de poses, medir quadros com velocidade média do esqueleto < limiar; se < 15 q a 60 fps, a pose provavelmente não é lida.

### Gaps
- Não foi possível ler o livro original (o PDF achado é cópia em archive.org, não usado). Números de antecipação, takes, piscadas e tabelas de corrida de Williams ficaram sem fonte primária.
- O número exato de quadros por passo na corrida "on ones" do livro não foi confirmado.

## 2. Os 12 princípios (Thomas & Johnston) com teste checável

### Takeaway
Os 12 princípios vieram do livro *The Illusion of Life* (1981), destilados do trabalho dos animadores da Disney desde os anos 1930. Cada um vira um teste em dados de pose ou em quadros renderizados. Os testes abaixo são inferência minha, baseada nas definições citadas.

### Cited Findings
- Autores Frank Thomas e Ollie Johnston, livro de 1981 (Creative Bloq diz 1982, provável erro), destilado do trabalho dos animadores da Disney a partir dos anos 1930 — [StudioBinder](https://www.studiobinder.com/blog/what-are-the-12-principles-of-animation/); [Creative Bloq](https://www.creativebloq.com/advice/understand-the-12-principles-of-animation) **[F]**
- Encenação (staging) = dirigir a atenção do público no quadro; equivale a mise-en-scène (posição de objetos, luz, cor, câmera) — [StudioBinder](https://www.studiobinder.com/blog/what-are-the-12-principles-of-animation/) **[F]**
- Ação secundária complementa a principal sem distrair dela — [Creative Bloq](https://www.creativebloq.com/advice/understand-the-12-principles-of-animation); [NYFA](https://www.nyfa.edu/student-resources/12-principles-of-animation/) **[F]**
- Apelo é o 12º princípio; Thomas & Johnston alertam contra "twins" (lados esquerdo e direito iguais = personagem sem vida) — [Creative Bloq](https://www.creativebloq.com/advice/understand-the-12-principles-of-animation) **[F]**
- Ação secundária ≠ sobreposição (overlap) — confusão comum entre alunos — [Cartoon Brew, Six animation mix-ups](https://www.cartoonbrew.com/educational/six-animation-mix-ups-toniko-pantoja-215186.html) **[F]**

### Inferences (testes checáveis, todos [I])
1. **Comprimir e esticar:** volume (área da silhueta em 2.5D) constante ±10% durante o squash/stretch; deformação só em impactos e acelerações altas. Teste: área do sprite no quadro de impacto / área em repouso entre 0,9 e 1,1.
2. **Antecipação:** antes de toda ação com velocidade de pico alta, existe um movimento no sentido oposto com amplitude ≥ 10-20% da ação e duração ≥ a da própria ação rápida. Teste: o sinal da velocidade da raiz/membro inverte nos 10-25 q (60 fps) antes do pico.
3. **Encenação:** uma ideia por vez. Teste: em cada quadro, só um personagem (ou um objeto) tem velocidade acima do limiar; os outros estão em moving hold. Silhueta legível (ver item 5).
4. **Pose a pose vs. direto:** no código, poses-chave explícitas + breakdowns; nada de keyframes iguais espaçados uniformemente. Teste: intervalos entre chaves variam (desvio padrão > 0).
5. **Continuidade e sobreposição:** partes soltas (cabelo, roupa, mãos) param 2-8 q (60 fps) depois do corpo. Teste: quadro de velocidade zero do membro filho > quadro de zero do pai.
6. **Aceleração e desaceleração (slow in/out):** perfil de velocidade em sino entre chaves; mas nem toda chave precisa de ease nos dois lados (impacto entra rápido). Teste: em ≥ 80% dos segmentos a velocidade no meio > 1,5× a das pontas.
7. **Arcos:** trajetória da mão, da cabeça e do pé desenha curva, não linha reta nem zigue-zague. Teste: plotar posição do punho por quadro; desvio da curva suave (spline ajustada) < 2% da altura do boneco.
8. **Ação secundária:** existe, mas tem amplitude menor que a principal e não começa no mesmo quadro (atraso ≥ 5 q).
9. **Timing:** número de quadros por ação condiz com peso/humor (tabela da seção 1). Teste: objeto pesado leva mais quadros para acelerar que objeto leve.
10. **Exagero:** a pose-chave é 20-50% mais extrema que a referência real; nos breakdowns, não. Teste visual: a pose-chave lê em miniatura (thumbnail de 64 px).
11. **Desenho sólido:** volumes e proporções iguais à ficha de modelo em todo quadro; sem "twinning" (braços simétricos). Teste: ângulo do braço esquerdo ≠ direito em > 5° na maioria das poses.
12. **Apelo:** silhueta clara, forma básica legível, assimetria. Teste: silhueta preenchida de preto ainda identifica personagem e ação.

### Gaps
- Não achei fonte com testes quantitativos oficiais; Thomas & Johnston não dão números. Todos os limiares acima são propostas para calibrar.

## 3. Atuação e linguagem corporal (Ed Hooks e prática de diálogo)

### Takeaway
Hooks: pensamento leva a conclusões, emoção leva à ação; todo personagem persegue um objetivo até algo o fazer mudar; cena é negociação. Na prática de diálogo: não posar cada sílaba, acentuar só a sílaba tônica, a boca adiantada 1-2 q (24 fps) em relação ao áudio, olhos e pausas revelam o pensamento.

### Cited Findings
- Os 7 princípios de Hooks (paráfrase): (1) pensar leva a conclusões, emoção leva à ação; (2) o público se liga ao personagem pela emoção; (3) a realidade teatral não é a do dia a dia; (4) atuar é agir e reagir; (5) o personagem persegue uma ação até um evento forçar mudança; (6) a cena começa no meio dos acontecimentos; (7) a cena é uma negociação — [blog com resumo do livro](https://adweaver.blogspot.com/2012/12/7-acting-principle-ed-hooks.html) **[F, secundária]**
- Hooks ensina teoria de atuação a animadores (não treino de palco); o livro está na 5ª edição (Routledge) — [ArtStation Magazine](https://magazine.artstation.com/2020/01/acting-for-animators-with-ed-hooks/); [Routledge](https://www.routledge.com/Acting-for-Animators/Hooks/p/book/9781003289753) **[F]**
- Lip sync: não fazer uma boca por sílaba ouvida (fica mecânico); focar sons tônicos e a mandíbula — [Pluralsight](https://www.pluralsight.com/resources/blog/software-development/proven-tips-animating-believable-lip-sync); [Figma](https://www.figma.com/resource-library/lip-sync-animation/) **[F]**
- Abrir a mandíbula 1-2 quadros antes do som melhora a leitura → **3-5 q a 60 fps**; manual do Softimage: boca adiantada ~1/8 s pode parecer melhor que sincronia exata → **~7 q a 60 fps** — [Pluralsight](https://www.pluralsight.com/resources/blog/software-development/proven-tips-animating-believable-lip-sync); [Autodesk Softimage docs](https://download.autodesk.com/global/docs/softimage2014/en_us/files/face_lipsync_BlendingtheLipSyncAnimation.htm) **[F]**
- Sobrancelhas, inclinações de cabeça e respiração entram por último; a boca sozinha raramente faz a atuação — [Figma](https://www.figma.com/resource-library/lip-sync-animation/) **[F]**
- Direção do olhar, tempo de piscada e microexpressões revelam pensamento, hesitação e mudança de emoção — [RMCAD](https://www.rmcad.edu/blog/lip-sync-like-a-pro-dialogue-animation-performance/) **[F]**
- Acento = pico de movimento na palavra tônica (aceno, inclinação, sobrancelha, mandíbula); quase-parada antes deixa o acento legível — [demo acadêmico, proposta não consolidada](https://floweralicee.github.io/lipsync-ai-demo/paper.html) **[F, fraca]**
- Erro de iniciante: mexer só um membro e o resto parado como estátua; planejar ajustes pequenos no corpo inteiro — [Animator Island, 25 fastest ways to fail](https://www.animatorisland.com/the-25-fastest-ways-to-fail-at-animation/) (via resumo de busca) **[F, trecho]**

### Inferences
- **[I]** Regra de código "o pensamento vem antes": em toda mudança de ideia, a ordem é olhos → (piscada) → cabeça → tronco → mãos, com 3-8 q a 60 fps entre cada um (casa com a regra de coordenação já usada no projeto).
- **[P]** Piscada na mudança de pensamento ou de direção do olhar; piscada comum ~4-6 q a 24 fps (fechar rápido, abrir mais devagar) → ~10-15 q a 60 fps. Não verificado.
- **[I]** Personagem com narração em off (caso do canal): evitar "mãos falantes/pantomima" que ilustram cada palavra. Gesto só nos 1-2 acentos por frase; no resto, moving hold com respiração. Teste: ≤ 1 gesto de mão por frase da narração.
- **[I]** Personagem que escuta: reage depois da frase (atraso 10-20 q), com piscada e mudança de olhar, nunca congelado nem espelhando o falante.
- **[I]** Objetivo por plano: anotar em cada cena do roteiro de poses "o que o personagem quer aqui" (Hooks, princípio 5); se não houver, o plano não tem atuação.

### Gaps
- Sem acesso ao texto completo de Hooks; não achei números de tempo de piscada com fonte primária.

## 4. Encenação e composição (silhueta, linha de ação, plano, vertical)

### Takeaway
Encenação = levar o olho a uma ideia por vez. Ferramentas: silhueta preta legível, linha de ação clara, contraste de valor e escala, posição no quadro. Para 9:16, falta fonte específica; as regras do canal (texto entre 10% e 62% da altura) já cobrem a zona útil.

### Cited Findings
- Teste de silhueta: preencher o personagem de preto, sem detalhe interno, e ver se ainda é reconhecível — [cg-wire, Character Shape Language](https://blog.cg-wire.com/character-shape-language/) **[F]**
- Linha de ação = linha imaginária pelo impulso principal da pose (cabeça, coluna, membros); curva caída = derrota; diagonal para a frente = confiança — [cg-wire](https://blog.cg-wire.com/character-shape-language/) **[F]**
- Valor separa primeiro plano, plano médio e fundo, focando o sujeito — [tese UMN (Indonésia), cap. II](https://kc.umn.ac.id/id/eprint/43164/5/BAB_II.pdf) **[F, secundária]**
- Na Pixar, luz de recorte (rim light) é usada para o personagem "saltar" do fundo e ser lido no quadro — [RenderMan, Stylization at Pixar](https://renderman.pixar.com/stories/stylization-at-pixar) **[F]**

### Inferences
- **[I]** Teste "uma ideia por vez": no quadro, o maior contraste de valor e a maior velocidade estão no mesmo lugar (o sujeito).
- **[I]** Silhueta em ação: braço que faz o gesto não pode estar na frente do tronco; deve sair do contorno. Teste: o punho fica fora do polígono do tronco no quadro-chave.
- **[I]** Tamanhos de plano: plano geral para dizer onde estamos (1 vez por lugar novo, 1-2 s), médio para ação, close para emoção/decisão, detalhe (com lupa) para objetos pequenos. Em 9:16, o rosto do personagem que fala fica no terço superior/médio (entre 20% e 55% da altura), nunca atrás da descrição do TikTok.
- **[I]** Dois personagens em 9:16: escalonar em profundidade (um mais perto, outro mais longe) em vez de lado a lado, para caber sem cortar.

### Gaps
- Não encontrei fonte de escola sobre composição específica para vídeo vertical.

## 5. Color script, cores-chave e direção de arte

### Takeaway
O color script é uma sequência de pequenas imagens que mapeia a paleta de cada cena do filme; luz, cenário e personagens seguem o mesmo plano. Começa por estudos de valor em preto e branco. Emoção muda saturação e valor (feliz = saturado e claro; triste = dessaturado e escuro).

### Cited Findings
- Color script = sequência de miniaturas de pré-produção com a paleta de cada cena; guia de luz, cenário e personagens para servir à emoção da cena — [Baianat, power of color in animation](https://baianat.com/articles/the-power-of-color-in-animation) **[F, secundária]**
- Exemplo de color script da Pixar: o de Lou Romano para *Up* — [SlashFilm](https://www.slashfilm.com/cool-stuff-lou-romanos-color-script-for-pixars-up) **[F]**
- Estudos de valor (preto, cinza, branco) antes da cor, porque a estrutura de valor sustenta a cor — [CreativeLive, Mary Jane Begin](https://phoenix.creativelive.com/class/developing-characters-environments-and-story-boards-mary-jane-begin/lessons/color-scripts) **[F]**
- Personagem feliz em cores claras e saturadas; quando fica triste, a cena dessatura e escurece; paleta do personagem reflete personalidade (Alegria em *Divertida Mente* é amarela) — [Baianat](https://baianat.com/articles/the-power-of-color-in-animation) **[F, secundária]**
- TED sobre como a cor conta a história de um filme — [TED Ideas](https://www.ted.com/ideas/how-color-helps-a-movie-tell-its-story/) **[F]**

### Inferences
- **[I]** Hierarquia de saturação: personagem e objeto da demonstração mais saturados que o fundo (fundo com saturação ~60-70% da do personagem). Teste: média de saturação HSV da máscara do personagem > média do fundo.
- **[I]** Teste de valor: converter o quadro para cinza; o personagem deve ter diferença de luminância ≥ 20-30% em relação ao fundo atrás dele.
- **[I]** Color script do canal: para cada vídeo, uma faixa de 8-12 miniaturas (uma por cena) antes de animar, com a cor do "Mas..." (virada) claramente diferente da parte A e a solução final mais clara/quente.
- **[I]** Paleta limitada: 3-5 cores principais por cena + 1 cor de destaque reservada ao foco.

### Gaps
- Não achei documentação primária de como Disney ou estúdios de anime fazem color script (páginas de Blender Studio retornaram 403). Números de saturação/valor acima são propostas.

## 6. Design: linguagem de formas, apelo, proporção, escala

### Takeaway
Círculo = amigável; quadrado = firme/teimoso; triângulo = ameaça ou esperteza; misturar formas é comum (corpo quadrado + rosto redondo = forte mas acessível). A silhueta comprova o design.

### Cited Findings
- Linguagem de formas: círculo = amigável ("círculos e ovais servem para rostos amigáveis", guia do Walt Disney Family Museum); quadrado = solidez, teimosia; triângulo = ameaça, astúcia; combinações são comuns — [cg-wire](https://blog.cg-wire.com/character-shape-language/); [3DSense](https://3dsense.net/blogs/shape-language-in-character-design-communicating-through-geometry) **[F, blogs]**
- Twinning (simetria) deixa o personagem sem vida — [Creative Bloq](https://www.creativebloq.com/advice/understand-the-12-principles-of-animation); post da Animation Mentor sobre evitar twinning (na maioria das vezes) — [Animation Mentor blog](https://www.animationmentor.com/blog/2018/01/) **[F]**

### Inferences
- **[I]** Ficha de modelo em código: altura em "cabeças" fixa por personagem (ex.: criança 4-5 cabeças, adulto 6-7), conferida em todo quadro (tolerância ±3%, exceto squash/stretch de impacto).
- **[I]** Relação de tamanho: objetos com tamanho real em relação à altura do boneco (já é a regra 17 do canal); conferir uma tabela de escala por personagem/objeto.
- **[I]** Tamanhos contrastantes entre personagens da mesma cena (alto/baixo, largo/fino) ajudam a ler quem é quem na silhueta.

### Gaps
- Sem fonte primária de estúdio (ex.: model sheets oficiais) nesta rodada.

## 7. Currículos: Brasil e exterior

### Takeaway
Todos os currículos começam com desenho (de observação/modelo vivo), fundamentos da animação, design/composição e roteiro/storyboard antes de técnica 3D; personagem e atuação vêm no 2º ano; filme de conclusão em equipe no fim.

### Cited Findings
- **UFPel, Bacharelado em Cinema de Animação** (4 anos, 2.730 h). Obrigatórias por semestre: 1º Direção de Arte, Fundamentos da Animação, Fundamentos do Desenho, História do Cinema, Imagem Digital, Introdução ao 3D, Roteiro I; 2º Animação 2D, Áudio I, Composição, Desenho para Animação, História da Animação, Roteiro II, Storyboard e Animatic; 3º Arte Aplicada, Áudio II, Design de Personagens, Modelagem 3D; 4º Animação 3D, Práticas de Set, Produção Executiva; 5º Cinema de Animação Brasileiro, Finalização, Montagem, Stop Motion; 6º Áudio III, Design para Audiovisual, Inserção no Mercado, TCCP I; 7º Áudio IV, Distribuição e Exibição, TCCP II; 8º Estágio, TCCP III — [UFPel Cinema de Animação](https://wp.ufpel.edu.br/cinema/cinema-de-animacao/); [UFPel cursos](https://wp.ufpel.edu.br/cinema/cursos/) **[F]**
- **UFMG, Cinema de Animação e Artes Digitais** (noturno, 4 anos, Escola de Belas Artes); percursos (Cinema de Animação, Artes Digitais, CAAD); obrigatórias citadas em ata de 2024: Fundamentos, Panorama do Cinema, Animação de Personagem — [UFMG Diversa](https://www.ufmg.br/diversa/15/paginas/view-article-id-83-cinema-de-animacao-e-artes-digitais-catid-20-linguisticas-letras-e-artes-itemid-35.html); [Ata CAAD 2024](https://eba.ufmg.br/wp-content/uploads/2024/08/CAAD_SEI_3403576_Ata.pdf) **[F]**
- **Méliès (SP)**: Design de Animação com 2D e 3D, personagens, cenários e narrativa; história, fundamentos, técnicas e ferramentas (duração e modalidade divergem entre fontes) — [Quero Bolsa](https://querobolsa.com.br/faculdade-melies-de-tecnologia/cursos/design-de-animacao); [Pravaler](https://www.pravaler.com.br/faculdades/faculdade-melies/graduacao/design-de-animacao/) **[F, agregadores]**
- **CalArts, BFA Character Animation**: 1º ano = desenho de modelo vivo, cor e design, story e animação de personagem (2D e CG). BFA1 outono: 2D Character Animation I, Life Drawing I, Design I, Story I, Digital Methods I, CG Foundation I; primavera acrescenta Perspective I; Animation Layout no 2º ano — [CalArts BFA](https://filmvideo.calarts.edu/programs/character-animation/bfa); [catálogo CalArts](https://catalog.calarts.edu/programs/UvzOg8mt3npdQQJrTCkI) **[F]**
- **Sheridan, Honours Bachelor of Animation** (4 anos): primeiro bloco com Story Development 1, Principles of Layout 1, Animation Principles 1, Character Design 1 — [Sheridan](https://sheridancollege.ca/programs/bachelor-of-animation) **[F]**
- **Gobelins**: Bachelor de animador/realizador em 3 anos; Mastère "Concepteur et réalisateur de films d'animation" (Bac+3 → Bac+5, 2 anos): ano 1 = direção e narrativa (roteiro, storyboard, animação); ano 2 = filme de fim de curso em equipe, padrão profissional — [CCI Paris / Gobelins Mastère](https://www.cci-paris-idf.fr/fr/education/formations/gobelins-paris/concepteur-realisateur-films-animation); [Gobelins Bachelor](https://www.cci-paris-idf.fr/fr/education/formations/gobelins-paris/bachelor-animateur-realisateur-films-animation); [Gobelins FAQ Master](https://www.gobelins.fr/faq/master-arts-character-animation-and-animated-filmmaking) **[F]**

### Inferences
- **[I]** Núcleo comum que importa para o canal: (1) Fundamentos da animação/princípios; (2) Desenho e composição; (3) Design de personagens; (4) Storyboard/animatic e layout; (5) Animação de personagem/atuação; (6) Direção de arte/cor; (7) Som e montagem. O kit já cobre técnica e rig; o que falta treinar é 2, 4, 5 e 6 (aprovação por animatic antes do render).
- **[I]** Ordem pedagógica de todos: pose e desenho antes do movimento; movimento simples (bola, pêndulo) antes da caminhada; caminhada antes de atuação; atuação antes de diálogo.

### Gaps
- PPC da Anhembi Morumbi (Design de Animação) deu 404; grade completa da UFMG, Méliès e anos 2-4 de Sheridan não obtidas.

## 8. Erros comuns de iniciante / animação automática e como os mentores criticam

### Takeaway
Os erros clássicos que os mentores apontam: movimento "floaty" (tudo deslizando, sem aceleração), holds mortos ou curtos demais, twinning, só um membro se mexendo, uma boca por sílaba, ação secundária confundida com overlap. Todos são especialmente prováveis em animação por código com interpolação e molas.

### Cited Findings
- Floaty = falta de peso, sem aceleração/desaceleração; ou tudo deslizando o tempo todo para as poses — [resumo de busca Animation Mentor/Cartoon Brew](https://www.cartoonbrew.com/educational/six-animation-mix-ups-toniko-pantoja-215186.html) **[F, trecho]**
- Hold morto: se parece morto, geralmente está longo demais para a informação na tela — [Cursa, Beginner mistakes in 3D timing](https://cursa.app/en/page/beginner-mistakes-in-3d-timing-and-motion-diagnosis-and-corrections) **[F]**
- Iniciantes não seguram as poses o bastante (acrescentar 8-10 q a 24 fps) — [Animation Apprentice](https://animationapprentice.blogspot.com/2025/08/why-animators-should-hold-their-poses.html); [Escape Studios blog](https://escapestudiosanimation.blogspot.com/2025/09/why-animators-need-to-hold-poses-longer.html) **[F]**
- Estátua com um membro mexendo — [Animator Island](https://www.animatorisland.com/the-25-fastest-ways-to-fail-at-animation/) **[F, trecho]**
- Lista "6 erros comuns de animadores iniciantes" (Jane Cassidy, Animation Mentor) existe mas o conteúdo não foi lido — [Animation Mentor blog](https://www.animationmentor.com/blog/2017/09/) **[F, só título]**
- Erros comuns em 2D de personagem (School of Motion) — [School of Motion](https://www.schoolofmotion.com/blog/new-to-2d-character-animation-here-are-the-most-common-mistakes-and-how-to-avoid-them) **[F, não lido]**

### Inferences (checklist de revisão para o kit, [I])
- Floaty: medir se cada pose-chave tem ≥ 15 q a 60 fps com velocidade baixa (moving hold) — combina com `medir-fluidez.py` (que mede o oposto: quadros parados). Meta: nem parado (< 5% de quadros idênticos) nem deslizando (toda pose lida ≥ 15 q).
- Interpolação linear: variação de velocidade quase zero entre chaves → erro.
- Twinning: braços/pernas com ângulos espelhados → erro.
- Membro isolado: se a mão se move > X e o tronco/cabeça não se movem nada → erro (falta sucessão).
- Lip sync: boca muda em todo fonema → reduzir para tônicas e adiantar 3-5 q.
- Mãos falantes sobre narração: gesto em toda frase → reduzir.
- Olhar morto: olhos sem mudança por > 2-3 s em plano com personagem → acrescentar mudança de olhar/piscada.
- Encenação: duas ações importantes simultâneas → escalonar.

### Gaps
- Críticas detalhadas de iAnimate, 11 Second Club e escolas brasileiras não foram obtidas (páginas sem texto acessível ou fora do limite de buscas).
