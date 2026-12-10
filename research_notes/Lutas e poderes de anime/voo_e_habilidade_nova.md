# Voo e combate aéreo em estilo anime + como inventar uma habilidade nova (com 10 conceitos de ciência real)

> Notas de pesquisa (10/12/2026). Tudo o que tem link foi lido nas fontes. Os números de quadros de voo **não** apareceram prontos em nenhuma fonte: eles foram derivados das fontes de timing (Dark Souls 3, animação em 1s/2s/3s) e estão marcados como "Inferências". Base: 24 fps (o kit Remotion do projeto pode rodar a 30 fps; para converter, multiplique por 1,25).

## Pergunta 1: Como animar voo (decolagem, poses, curva, explosão de velocidade, rastro, vento) para parecer potente e não "flutuante"?

### Takeaway
Voo potente é voo com **peso**: antecipação clara antes de sair do chão, saída muito rápida (poucos quadros, na hora em 1s), pose que aponta o corpo na direção da força, curvas inclinadas (banking) como um avião, e efeitos que provam a velocidade (cone de vapor, rastro, cabelo e roupa puxados para trás). Voo "flutuante" acontece quando o personagem se move em velocidade constante, sem antecipação, sem inclinação e sem reação do ar.

### Cited Findings
- **Decolagem:** um post sobre o Blender resume a ideia central: para voar como herói, é preciso "decolar como herói", ou seja, a decolagem é o momento que vende o poder — [BlenderNation](https://www.blendernation.com/2016/04/17/take-like-superman-blender/)
- **Pose de voo:** em fórum de Unreal, a recomendação para voo de herói é fazer a animação "com as mãos para a frente e o corpo alinhado na direção da força" — [Unreal Engine Forums](https://forums.unrealengine.com/t/can-anyone-help-me-create-a-superman-flying-effect/310910)
- **Ciclos de voo de pássaro** são montados por poses extremas das asas e intervalos, com o último desenho emendando no primeiro (útil para o "pairar" com capa ou braços oscilando) — [Envato Tuts+](https://design.tutsplus.com/tutorials/animation-for-beginners-how-to-animate-a-flying-bird--cms-25209)
- **Velocidade com fundo:** um projeto de animação de libélula em estilo sakuga usou quadros-chave, intervalos suficientes e motion blur no fundo para mostrar a velocidade — [UTA MavMatrix (tese de honors, 2023)](https://mavmatrix.uta.edu/honors_spring2023/2)
- **Smear vs. impact frame:** o smear enfatiza o caminho do objeto (velocidade); o impact frame enfatiza o instante da colisão — [Know Your Meme, Impact Frames](https://knowyourmeme.com/memes/cultures/impact-frames) (fonte fraca, só como definição)
- **Tipos de smear:** Basset, Bénard e Barla (SIGGRAPH 2024) dividem o smear em três tipos: desenho esticado, desenhos sobrepostos (multiplicados) e linhas de trajetória, e calculam isso em 3D — [WikiDocs (resumo em coreano)](https://wikidocs.net/461486)
- **Ritmo de quadros no anime:** em 2s, cada desenho fica 2 quadros (12 desenhos/s a 24 fps); em 3s, 8 desenhos/s. Ação rápida costuma ir em 1s — [iD Tech](https://www.idtech.com/blog/what-does-animating-on-ones-twos-and-threes-mean); [Anime News Network, lexicon](https://AnimeNewsNetwork.com/encyclopedia/lexicon.php?id=61)
- **Modulação de framerate:** no anime, um mesmo plano alterna livremente entre 1s, 2s, 3s e mais (ex.: correr em modulação livre) — [Wave Motion Cannon](https://wavemotioncannon.com/2016/12/31/an-introduction-to-framerate-modulation/); [Animétudes](https://animetudes.com/2020/05/17/animation-and-subjectivity-towards-a-theory-of-framerate-modulation/)
- **Curva inclinada (banking), física real:** ao inclinar, a sustentação se divide numa parte vertical (segura o peso) e numa parte lateral (faz a curva) — [NASA Glenn, Beginner's Guide](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/aircraft-motion-turns/)
- Fator de carga numa curva nivelada = 1/cos(inclinação): a 60° de inclinação, o piloto sente 2 g; "curva fechada" para a FAA é de 45° a 60° — [Wikipedia, Load factor](https://Www.wikipedia.org/wiki/Load_factor_(aeronautics)); [AVweb, Steep Turns](https://avweb.com/flight-safety/technique/steep-turns/)
- Para não perder altura na curva é preciso puxar mais sustentação, o que gera mais arrasto: curva fechada "custa" velocidade — [HK PolyU, Coordinated Turns](https://www.polyu.edu.hk/aae/AAEVirtualLab/modules/coordinated-turns/)
- **Cone de vapor / estrondo sônico:** a explicação popular (APOD/NASA) liga o cone de vapor à "singularidade de Prandtl-Glauert", mas a própria APOD diz que a origem ainda é debatida; a Wikipedia diz que esse uso é muitas vezes incorreto. A explicação física melhor: na região de fluxo que se expande o ar esfria e cai de pressão, a umidade condensa, e a onda de choque depois esquenta o ar e a nuvem some — [Wikipedia, Prandtl–Glauert singularity](https://en.Wikipedia.com/wiki/Prandtl-Glauert_singularity); [APOD 2007-08-19](https://apod.nasa.gov/apod/ap070819.html)
- O estrondo sônico é outra coisa: é o cone de ondas de som comprimidas atrás do objeto supersônico, ouvido quando a onda de choque passa pelo ouvinte — [APOD 2007-08-19](https://apod.nasa.gov/apod/ap070819.html)

### Inferências
**Tabela prática de quadros para voo (24 fps; derivada das fontes de timing acima, não de uma fonte única):**

| Momento | Quadros | Ritmo | Detalhes de corpo |
|---|---|---|---|
| Decolagem: antecipação (agachar, braços para baixo, olhar para cima) | 6–10 | 2s | Joelhos dobram, ombros sobem, poeira começa a levantar 2–3 quadros antes de sair |
| Decolagem: impulso (sai do chão) | 2–3 | 1s | Smear esticado vertical; chão racha/poeira em anel no quadro 1 |
| Decolagem: subida até a pose | 6–12 | 1s→2s | Ease-out forte: 70% da distância nos 3 primeiros quadros; cabelo e roupa atrasam 2–4 quadros (overlap) |
| Pairar parado (hover, de pé) | ciclo de 24–48 | 2s/3s | Sobe e desce 2–4% da altura do corpo; pés soltos, pontas para baixo; capa/cabelo ondulam com atraso |
| Voo horizontal (pose "super-herói") | ciclo de 16–24 | 2s | Corpo reto na direção da força, um braço à frente; oscilação mínima; o fundo e as linhas de velocidade é que se mexem |
| Voo de investida (dash) | 3–6 | 1s | Corpo encolhido ou ombro na frente; smear multiplicado; câmera tremendo 1–2 px |
| Explosão de aceleração (vapor cone) | 1–2 de flash + 6–10 de anel se abrindo | 1s | Anel branco perpendicular ao movimento, depois se dissolve; som do "bum" atrasado 2–4 quadros em relação à imagem (o som chega depois) |
| Curva inclinada | 8–16 | 2s | Primeiro inclina (roll) 2–4 quadros, depois a trajetória curva; quanto mais fechada, mais inclinação (45–60°) e mais lenta a saída |
| Freada no ar | 4–8 | 1s→2s | Corpo vira de pé, pernas na frente como "paraquedas", cabelo vai para a frente por inércia (2–3 quadros), depois volta |
| Pouso: chegada | 3–6 | 1s | Pés esticados, depois impacto |
| Pouso: impacto e recuperação | 2 de impacto + 8–14 de recuperação | 1s→2s | Dobra fundo (squash), uma mão pode tocar o chão; poeira em anel; segura a pose 6–12 quadros antes de levantar |

- **O que separa voo potente de voo flutuante:** (1) antecipação antes de toda mudança grande; (2) contraste de velocidade (lento-lento-RÁPIDO), nunca velocidade constante; (3) holds curtos (6–12 quadros) após cada movimento forte, como o "End Pose" dos jogos; (4) inclinar antes de curvar; (5) o ar reage: cabelo, roupa, poeira e nuvens atrasam e apontam para trás; (6) a câmera vende a força (tremida, zoom rápido, câmera acompanhando atrás).
- **Rastro:** linha de trajetória (um dos 3 tipos de smear) que some em 6–12 quadros; mais grossa na aceleração, mais fina no voo constante.
- **Cabelo e roupa:** quanto mais rápido, mais retos e esticados para trás; no hover, ondulam devagar; na freada, viram para a frente por 2–3 quadros (inércia).
- **Para a série de ciência:** o cone de vapor é ótimo para explicar ("o ar ficou tão apertado e depois tão solto que a umidade virou nuvem"), mas evite dizer "quebrou a barreira do som e por isso a nuvem apareceu": as fontes mostram que não é tão simples. A curva inclinada também dá uma explicação boa: "para virar, ele inclina o corpo como uma bicicleta, e sente o corpo duas vezes mais pesado".

### Gaps
- Não encontrei nenhuma análise técnica, quadro a quadro, de decolagem/voo de anime (sakugabooru e entrevistas de animadores não apareceram). A tabela é uma inferência.
- Não achei tutoriais confiáveis específicos de "pouso de herói" ou "pose de hover" com números.

## Pergunta 2: Como animar combate aéreo (sem chão para empurrar, golpes com apoio, knockback pelo céu, ser jogado no chão)?

### Takeaway
No ar não há chão para dar força, então o golpe precisa de uma "fonte de apoio" visível: girar o corpo (torção quadril-ombro), empurrar-se contra o próprio poder (jato, explosão atrás) ou agarrar o inimigo. Pela 3ª lei de Newton, quem bate também é empurrado para trás. Ataques seguem o esquema dos jogos: pose de abertura, sinal, golpe ativo (2–4 quadros), pose final, retorno.

### Cited Findings
- **Fases de um ataque legível (Dark Souls 3):** Pose de abertura (telegrafa) → Sinal de ataque → Ataque (hitbox ativa) → Pose final → Retorno — [Game Developer, Anatomy of an Enemy Attack in Dark Souls 3](https://www.gamedeveloper.com/game-platforms/anatomy-of-an-enemy-attack-in-dark-souls-3)
- Sinal + ataque somam pelo menos 340 ms; a parte ativa costuma durar só 2–4 quadros; a pose final dura pelo menos 170–240 ms; o retorno é geralmente a fase mais longa — [mesma fonte](https://www.gamedeveloper.com/game-platforms/anatomy-of-an-enemy-attack-in-dark-souls-3)
- A pose de abertura deve ter silhueta legível e passar peso e inércia; no sinal de ataque, "dobrar a física" para o golpe parecer instantâneo — [mesma fonte](https://www.gamedeveloper.com/game-platforms/anatomy-of-an-enemy-attack-in-dark-souls-3)
- Reação humana: perceber ~100 ms, pensar ~70 ms, agir ~70 ms — [mesma fonte](https://www.gamedeveloper.com/game-platforms/anatomy-of-an-enemy-attack-in-dark-souls-3)
- SFX, VFX e voz ajudam a decorar o ritmo dos golpes — [mesma fonte](https://www.gamedeveloper.com/game-platforms/anatomy-of-an-enemy-attack-in-dark-souls-3)
- Impact frame = ênfase no instante da colisão, por uma fração de segundo — [Know Your Meme](https://knowyourmeme.com/memes/cultures/impact-frames)

### Inferências
**Conversão para 24 fps (340 ms ≈ 8 quadros; 170 ms ≈ 4; 240 ms ≈ 6):**

| Golpe no ar | Quadros |
|---|---|
| Pose de abertura (enrola o corpo, puxa o braço, gira o quadril) | 4–8 |
| Sinal (o movimento começa) | 2–4 |
| Golpe ativo | 2–4 (em 1s), com 1–2 impact frames (preto/branco ou cor invertida) |
| Hit-stop (os dois congelam no contato) | 2–4 |
| Pose final | 4–6 |
| Retorno | 8–16 |

- **Como apoiar o golpe sem chão:** (a) torção do corpo: quadril gira para um lado, ombro para o outro (o corpo empurra contra si mesmo); (b) "chão emprestado": um jato/explosão atrás do pé ou das costas dá o apoio (e é a hora de mostrar o poder); (c) agarrar o inimigo com uma mão e bater com a outra; (d) usar uma parede, prédio ou nuvem de ar comprimido como apoio por 1–2 quadros.
- **Reação de quem bate:** pela 3ª lei de Newton (ação e reação), o atacante recua um pouco também; mostrar 3–6 quadros de recuo ajuda a lógica (regra 11 do dono).
- **Knockback pelo céu:** quem leva o golpe sai em linha reta, rápido (1s, smear), com o corpo "dobrado" no ponto do impacto e cabelo/roupa indo à frente do corpo (a cabeça "fica para trás"); desacelera ao longo de 10–20 quadros; rastro de ar e anel de choque no ponto do golpe; o lançado só recupera o controle com uma "freada" (gira, abre braços/pernas).
- **Ser jogado no chão:** 3–6 quadros de queda em 1s → 1–2 impact frames → cratera e poeira em anel (6–12 quadros) → pedrinhas caindo depois (12–24 quadros) → hold de 12+ quadros antes de levantar. A câmera pode cortar para o alto (o lançador) e para baixo (a cratera).
- **Câmera:** no ar não há horizonte fixo; manter o horizonte ou uma referência (chão, nuvens, prédios) visível ajuda o público a saber quem está em cima.

### Gaps
- Nenhuma fonte encontrada descreve especificamente o combate aéreo em anime com números. A tabela é conversão dos tempos de jogos para 24 fps.

## Pergunta 3: Como se constrói um bom sistema de poderes (regras, custo, fraqueza, escalada, assinatura visual, "aviso" antes do uso, ligação com a física)?

### Takeaway
As leis de Sanderson resumem o essencial: o poder só pode resolver problemas na medida em que o público o entende (1ª lei); as limitações são mais interessantes que os poderes (2ª lei); aprofunde poucos poderes em vez de somar muitos (3ª lei). Do design de jogos vem a parte visual: o mesmo sinal sempre significa o mesmo efeito, e o "aviso" (telegrafia) vem antes, com tempo para o público ler.

### Cited Findings
- **1ª lei de Sanderson:** a capacidade do autor de resolver conflitos com magia é diretamente proporcional ao quanto o leitor entende essa magia; foi o texto que criou os termos "hard magic" e "soft magic" (2007) — [Brandon Sanderson, Sanderson's First Law](https://brandonsanderson.com/sandersons-first-law/); [FAQ Sanderson](https://faq.brandonsanderson.com/knowledge-base/what-are-sandersons-laws-of-magic/)
- **2ª lei, "Limitações > Poderes":** três tipos: limitações (o que o poder não faz), fraquezas (o que pode ser explorado contra ele) e custos (consequências negativas de usar) — [Sanderson, Lecture Notes #7 (2025)](https://www.brandonsanderson.com/blogs/blog/guide-to-sandersons-laws-of-magic-lecture-notes)
- **3ª lei, "Expanda, não acrescente":** poucos poderes bem pensados são melhores que muitos rasos; estratégias: extrapolar (efeito na sociedade, economia, cultura), interligar (ligar ao tema e à história), enxugar — [mesma fonte](https://www.brandonsanderson.com/blogs/blog/guide-to-sandersons-laws-of-magic-lecture-notes)
- Sistemas "hard" costumam se apoiar em ciência real ou numa lógica interna que funciona como ciência; conselhos: definir o núcleo emocional, lógica interna clara, não usar o poder como atalho de roteiro — [mesma fonte](https://www.brandonsanderson.com/blogs/blog/guide-to-sandersons-laws-of-magic-lecture-notes)
- A 1ª lei funciona como regra de "pressentimento" (foreshadowing): não usar o poder como deus ex machina; críticos lembram que magia "soft" sem explicação também funciona (ex.: Gandalf, citado só como exemplo de técnica) — [C. R. Rowenson](https://crrowenson.com/magic-systems/dissecting-sandersons-first-law-of-magic/); [C. R. Rowenson, 1st law broken](https://crrowenson.com/magic-systems/sandersons-1st-law-broken/)
- **Telegrafia nos jogos:** legibilidade tem duas metades: o aviso (antes) e as expectativas (o que o ataque vai causar) — [Game Developer, Readability in ARPGs](https://www.gamedeveloper.com/game-platforms/designing-for-difficulty-readability-in-arpgs)
- Consistência visual: um mesmo sinal (martelo brilhando, porta vermelha) deve sempre significar o mesmo resultado, para o jogador aprender a "língua" — [mesma fonte](https://www.gamedeveloper.com/game-platforms/designing-for-difficulty-readability-in-arpgs)
- O aviso precisa ser reconhecível e dar tempo de reagir — [Bugnet](https://bugnet.io/blog/how-to-design-enemy-attack-telegraphs)
- Sekiro juntou um símbolo visual e um som para avisar que um ataque pedia uma resposta específica (exemplo de técnica) — [Medium](https://medium.com/p/c3d04f642c9a)
- Em combate com muita coisa na tela, o "contrato" de telegrafia quebra (ex. técnico: Path of Exile) — [Game Mechanics, Enemy intent telegraph](https://saschb2b.github.io/game-mechanics/concepts/enemy-intent-telegraph)

### Inferências
**Guia prático de 8 passos para inventar uma habilidade:**
1. **Fenômeno real como raiz:** escolher um fenômeno de física, química ou biologia que tenha um número curioso (ex.: 140 °C, 500 pulsos/s). Isso dá a regra "hard" e o gancho educativo.
2. **Uma regra em uma frase** que uma criança entenda ("ele esquenta a sola e desliza num colchão de vapor").
3. **Limitação** (o que não faz), **custo** (o que gasta: calor, cansaço, água, tempo) e **fraqueza** (o que o vence). Tirar os três da própria ciência: assim o vilão ou o problema pode explorar a fraqueza de forma lógica (regra 7 do dono, roteiro sem furos).
4. **Escalada pela 3ª lei de Sanderson:** em vez de dar poderes novos a cada parte, mostrar um uso novo do mesmo poder (combina com a regra 18: o mundo cresce com a série).
5. **Assinatura visual reconhecível em 1 quadro:** uma cor única, uma forma única (anel, espinhos hexagonais, bolha) e uma silhueta de pose única. Se o quadro congelado não diz qual poder é, a assinatura está fraca.
6. **Aviso ("tell") antes do uso:** 6–12 quadros de sinal visual + som sempre iguais (vapor saindo, chiado, brilho). O público aprende e passa a antecipar.
7. **Interação com o mundo:** o poder deixa marca (chão chamuscado, poça, gelo) que fica nas partes seguintes.
8. **Fácil de animar:** formas simples (círculos, anéis, linhas, partículas), efeitos que o kit já tem (partículas Kenney) e poucos elementos que precisam de simulação.

**O que torna um poder fácil de animar e reconhecível num quadro:** silhueta da pose distinta; uma forma geométrica marcante; uma cor "dona" do poder; efeito com começo/meio/fim curto (aviso → disparo → rastro que some); efeito que interage com algo físico (poeira, água, cabelo), o que ajuda a provar a força.

### Gaps
- Não li textos de designers de anime sobre como criaram sistemas (ex.: entrevistas de mangakás); os exemplos de anime ficam só como técnica, conforme pedido.
- Não encontrei pesquisa formal sobre "antecipação" como conceito de design de habilidades; só textos de blogs de desenvolvedores.

## Pergunta 4: 10 conceitos originais de habilidade com base em ciência real (para série de ciência brasileira no TikTok)

### Takeaway
Cada conceito abaixo nasce de um fenômeno real com fonte, tem regra, custo, fraqueza, aviso e assinatura visual. Os nomes são originais e em português; nenhum copia personagem ou poder existente (verificação feita só pela memória do pesquisador, não há fonte para "não existe igual").

### Cited Findings (a ciência por trás de cada conceito)
1. **Leidenfrost:** uma camada de vapor estável se forma, em média, por volta de 240 °C e se mantém até a superfície cair a 140 °C, quando colapsa (Harvey et al., Phys. Rev. Lett. 2021) — [Emory News](https://news.emory.edu/features/2021/09/new-method-reveals-minimum-heat-levitating-drops); a pressão do vapor sustenta o peso da gota — [Wikipedia, Leidenfrost effect](https://wikipedia.com/wiki/Leidenfrost_point)
2. **Cavitação (camarão-pistola e tamarutaca):** a bolha do camarão-pistola, ao colapsar, emite um flash de luz curto e intenso, com pelo menos 5.000 K dentro da bolha — [PubMed, Nature 2001](https://pubmed.ncbi.nlm.nih.gov/11586346/); a tamarutaca (mantis shrimp) forma e colapsa bolhas de vapor junto à presa — [Nature 2004 (doi)](https://doi.org/10.1038%2F428819a); o 2º pico de força vem do colapso das bolhas, até 504 N — [Patek Lab, Duke](https://pateklab.biology.duke.edu/research/mechanics-of-ultrafast-movement/mechanics-of-movement-mantis-shrimp/). Obs.: o flash na tamarutaca só tem apoio em divulgação, não em medição — [National Geographic](https://www.nationalgeographic.com/science/article/the-mantis-shrimp-has-the-worlds-fastest-punch)
3. **Besouro-bombardeiro:** jato químico a cerca de 100 °C em pulsos; as gravações de áudio deram 368–735 pulsos/s e o raio X do estudo de 2015 (Science) deu 341–976 Hz (mediana 667 Hz); os pulsos deixam a câmara esfriar e são gerados por uma válvula passiva — [MIT News](https://news.mit.edu/2015/how-bombardier-beetles-produce-defensive-spray-0430); [National Geographic](https://www.nationalgeographic.com/science/article/how-this-beetle-creates-500-explosions-per-second-in-its-bum); fontes divergem no número exato (≈500/s é o mais citado)
4. **Fluido que endurece com impacto:** fluido de sílica em polietilenoglicol aplicado em Kevlar endurece sob estresse súbito e volta a ficar flexível; impede pontas de passarem entre os fios (Exército dos EUA + Univ. de Delaware) — [U. Delaware](https://www1.udel.edu/researchmagazine/issue/vol2_no2_security/superhero_technology.html); [DTIC, 2004](https://apps.dtic.mil/sti/pdfs/ADA433286.pdf). O amido de milho com água ("oobleck") é a demonstração caseira clássica, mas a armadura usa sílica
5. **Adesão de lagartixa:** as cerdas grudam por forças de van der Waals, sem cola e sem água; uma seta chega a ~200 μN, uma espátula ~10 nN; um pé teria em teoria 100 N se todas as cerdas grudassem — [PNAS 2002 (PMC)](https://pmc.ncbi.nlm.nih.gov/articles/PMC129431); [Nature 2000 (CMU)](https://www.cs.cmu.edu/~msitti/papers/nature00.pdf)
6. **Levitação diamagnética:** um sapo vivo levitou num campo de 16 T (cerca de 500 mil vezes o campo da Terra) e saiu ileso; levitar um humano assim pediria uns 70,6 T (estimativa de trabalho estudantil) — [Eur. J. Phys., "flying frogs"](https://wase.urz.uni-magdeburg.de/mertens/teaching/seminar/themen/ejp_flying_frogs.pdf); [IFLScience](https://www.iflscience.com/physics/in-1997-scientists-made-a-frog-levitate/); [Leicester PST](https://journals.le.ac.uk/index.php/pst/article/download/2049/1952/3060)
7. **Ferrofluido (instabilidade de Rosensweig):** acima de um campo magnético crítico, a superfície lisa vira espinhos em padrão hexagonal; o gradiente do campo controla o tamanho dos espinhos — [Gollwitzer et al., New J. Phys. 2009](https://epub.uni-bayreuth.de/3966/1/Gollwitzer_2009_New_J._Phys._11_053016.pdf); [Wikipedia, Ferrofluid](https://en.wikipedia.org/wiki/Ferrofluid)
8. **Salto do poraquê (enguia-elétrica, peixe da Amazônia):** o poraquê salta da água encostando no alvo e descarregando; quanto mais alto o salto, mais corrente passa pelo alvo (Catania, PNAS 2016); as fontes falam em até ~600–700 V — [PNAS (PMC)](https://pmc.ncbi.nlm.nih.gov/articles/PMC4922196); [Vanderbilt](https://news.vanderbilt.edu/2016/06/electric-eels-make-leaping-attacks/); [NPR](https://www.npr.org/transcripts/550935136)
9. **Nuvem por expansão do ar:** quando o ar se expande e esfria rapidamente, a umidade condensa (cone de vapor); a compressão seguinte esquenta e a nuvem some — [Wikipedia, Prandtl–Glauert singularity](https://en.Wikipedia.com/wiki/Prandtl-Glauert_singularity); [APOD](https://apod.nasa.gov/apod/ap070819.html)
10. **Tun do tardígrado:** ao secar, o tardígrado encolhe e recolhe as pernas virando um "barrilzinho" (tun); o metabolismo cai para perto de 0,01% do normal; sobreviveu ~70 °C por 1 hora nesse estado; já foi reanimado depois de mais de 30 anos; não é indestrutível — [EBSCO Research Starters](https://ebsco.com/research-starters/zoology/tardigrade); [PLOS ONE 2024 (PMC)](https://pmc.ncbi.nlm.nih.gov/articles/PMC10793892); [MIT Biology](https://biology.mit.edu/unusual-labmates-meet-tardigrades-the-crafters-of-natures-ultimate-survival-kit)

### Inferências (os 10 conceitos de habilidade)

| # | Nome (PT-BR) | Regra em 1 frase | Custo / limite | Fraqueza | Aviso (tell) | Assinatura visual num quadro |
|---|---|---|---|---|---|---|
| 1 | **Sola de Vapor** | Esquenta as solas acima de ~240 °C e desliza sobre um colchão de vapor em qualquer chão molhado | Precisa de água no chão; gasta energia para manter o calor | Se a sola cair abaixo de 140 °C o colchão some e ele cai de cara (número real!) | Gotas "dançando" e chiado nos pés | Pés com halo de vapor branco e rastro de gotinhas quicando |
| 2 | **Estalo Estelar** | Um estalo de dedos debaixo d'água (ou num balde) cria uma bolha que implode com flash e calor | Só funciona dentro de líquido; dói o dedo | Fora d'água não faz nada | Mão vai para trás, dedos tensos, bolhinhas começam | Bolha que encolhe até um ponto de luz azul (o "sol de 5.000 K" do tamanho de uma ervilha) |
| 3 | **Jato Pipoca** | Mistura duas substâncias guardadas nos punhos e dispara um jato a 100 °C em centenas de pulsos por segundo | Tem de recarregar as substâncias; esquenta o próprio braço | Disparo contínuo superaquece: ele precisa parar (por isso os pulsos) | Punhos incham e "tic-tic-tic" acelerando | Jato pontilhado, como pipoca/metralhadora, com vapor amarelado |
| 4 | **Pele de Mingau** | A pele endurece como pedra só contra golpes rápidos | Fica rígida e devagar logo após o golpe | Empurrão lento atravessa normalmente (o "lado B" educativo do fluido) | Pele fica fosca e com textura de rachadura | Golpe batendo e a pele "craquelando" em placas, depois amolecendo |
| 5 | **Mão de Lagartixa** | Mãos e pés com milhões de pelinhos invisíveis grudam em parede, vidro e teto sem cola | Precisa encostar a palma inteira; soltar exige "descascar" a mão em ângulo | Superfície empoeirada ou muito áspera reduz o grude (inferência, não verificada) | Palma brilha com micro-relevo | Lupa mostrando as cerdas se abrindo como pincel (combina com a regra 17 do dono: usar lupa) |
| 6 | **Bolha Antigravidade** | Cria um campo magnético fortíssimo que faz coisas pequenas e cheias de água flutuarem (até um sapo) | Só levanta coisas pequenas; a si mesmo precisaria de um campo absurdo (~70 T) | Metal grande por perto atrapalha o campo (inferência) | Ar "zumbe", objetos tremem antes de subir | Objetos flutuando parados dentro de linhas de campo azuis (sapo flutuando é ótimo para capa) |
| 7 | **Ouriço de Ferro** | Controla um líquido magnético preto que vira espinhos quando o campo passa de um ponto crítico | Precisa carregar o líquido; os espinhos só se formam acima do limite | Sem campo forte, o líquido escorre e vira poça | A poça treme e "arrepia" | Espinhos pretos e brilhantes em padrão hexagonal, como colmeia |
| 8 | **Salto Poraquê** | Choque elétrico que fica mais forte quanto mais alto ele salta encostado no alvo | Só funciona encostando; cansa rápido | No chão seco/isolado o choque não fecha o circuito (inferência baseada na física de circuito) | Corpo listrado acende em ondas do rabo para a cabeça | Arco elétrico subindo em escada ao longo do salto; homenagem a um bicho brasileiro (Amazônia) |
| 9 | **Nuvem de Bolso** | Bate palmas e expande o ar tão rápido que ele esfria e vira nuvem (cortina de névoa) | Precisa de ar úmido | Em dia seco não sai nuvem; a nuvem some assim que o ar se recomprime/esquenta | Mãos abrem devagar, cabelo puxado para elas | Anel de névoa branca se abrindo como o cone de vapor de um avião |
| 10 | **Modo Barrilzinho** | Seca o próprio corpo e vira uma bolinha quase sem metabolismo que aguenta calor, frio e anos de espera | Enquanto está "barrilzinho" não se mexe, não vê e não ajuda ninguém; precisa de água para voltar | Não é indestrutível: dano grande ainda machuca; demora para "acordar" | Pele enrugando e pernas recolhendo | Bolinha enrugada com 8 perninhas recolhidas (ícone muito legível) |

- **Por que servem para a série:** cada um tem um número real para a "ciência para criança de 5 anos" (140 °C, 5.000 K, 500 pulsos/s, 16 T, 0,01%), e um "Mas..." natural já embutido (a fraqueza), o que encaixa na estrutura prós/contras (regra 5 do dono).
- **Mais fáceis de animar com o kit:** 1, 3, 7, 9, 10 (formas simples: vapor, pontos, espinhos, anel, bolinha). Mais difíceis: 2 (água e bolha) e 6 (muitos objetos flutuando).
- **Combinações para escalada (3ª lei de Sanderson):** Sola de Vapor + Nuvem de Bolso (fuga na névoa); Pele de Mingau contra Jato Pipoca (impacto rápido x pulsos); Modo Barrilzinho como "seguro de vida" de um personagem que se arrisca.
- **Brasil:** o Salto Poraquê usa um animal amazônico; o Modo Barrilzinho pode ser achado no musgo do quintal (tardígrados vivem em musgo, verificar fonte antes de usar no roteiro).

### Gaps
- Não foi possível verificar por fonte que nenhum desses poderes já existe em alguma obra; a checagem foi feita pela memória e deve ser revista antes de publicar (buscar o nome e a ideia).
- As fraquezas marcadas como "inferência" (lagartixa com poeira, metal perto do campo, choque em chão seco) não têm fonte lida; checar antes de usar no roteiro.
- O valor de 860 V para o poraquê, que circula por aí, não foi achado nas fontes; usar "até 600–700 V".
- O flash de luz da tamarutaca não tem medição científica encontrada; o flash confirmado é o do camarão-pistola.
- Não pesquisei bioluminescência, piezoeletricidade nem água super-resfriada (seriam boas alternativas, mas ficaram sem fonte).
