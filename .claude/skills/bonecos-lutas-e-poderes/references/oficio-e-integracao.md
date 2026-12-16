# Ofício de animador e boneco dentro do mundo (mini curso de 15/12/2026)

Curso inteiro, com fontes: `projeto/pesquisas/Mini curso de animação 2D, 2.5D e 3D.md` (módulos 1 a 7). Números marcados "(a calibrar)" são ponto de partida: ajuste nos vídeos já aprovados antes de reprovar um vídeo novo por eles.
Conversão: 1 quadro a 24 fps = 2,5 quadros a 60 fps.

## 1. Tempo (Williams, Thomas e Johnston)
- **A 60 fps com molas o risco é deslizar o tempo todo, não travar.** Pose-chave lida por **15 a 30 quadros** em moving hold (respira, olho vivo, deriva lenta para uma pose quase igual). Achou que já podia sair da pose? Segure mais 20 a 25 q.
- Nada linear entre chaves (o meio mais rápido que as pontas); só o impacto entra sem ease.
- Antecipação no sentido oposto, de 10 a 20% da ação, nos 10 a 25 q antes do pico. Take: 15 a 20 q de antecipação, 5 a 10 de batida, 20 a 30 de acomodação (a calibrar).
- Sucessão: ombro → cotovelo → punho → dedos, 2 a 5 q cada; cabelo, roupa e mão param 2 a 8 q depois do corpo.
- "Em 2" de Williams vira espaçamento, nunca `passo: 2`: golpe muito rápido = 2 a 4 q com smear ou rastro no pico.
- Passada (quadros por passo a 60 fps): corrida muito rápida 10 · corrida 15 · cartoon 20 · **natural 30** · passeio 40 · cansado 50 · lento 60. Corrida tem quadro com os dois pés no ar; caminhada nunca.
- Twinning: os dois lados com ângulos diferentes (> 5°) e começando em quadros diferentes (≥ 2 q).

## 2. Atuação (Ed Hooks) e rosto
- Cada plano tem anotado **o que o personagem quer**. Sem isso é só movimento.
- Mudança de pensamento: olhos → (piscada) → cabeça → tronco → mãos, 3 a 8 q entre cada um (`coordenar` já faz).
- **Piscada pelo olhar, nunca por relógio**: ~20 q a 60 fps (5 fechando, 5 fechada, 8 a 10 abrindo); rápida 12 a 15 q.
- Lip sync: bocas A–F (+ G, H, X), passando por C ou E nas trocas, só nas sílabas tônicas, **boca 3 a 5 q adiantada** (nunca atrasada). PT-BR: a→D, é/e→C, i→B, ó/o→E, u→F, m/b/p→A, f/v→G, l→H, pausa→X (inferência).
- Narração em off: no máximo um gesto de mão por frase, no acento. Quem escuta reage 10 a 20 q depois, sem espelhar quem fala.
- Olhar parado mais de 2 a 3 s num plano com personagem = olhar morto.

## 3. Encenação e cor
- Uma ideia por vez: só um personagem ou objeto em ação forte por quadro.
- Silhueta: em preto sólido, reduzida a 64 px de altura, a ação ainda se entende. O braço do gesto sai do contorno do tronco.
- Personagem 20 a 30% mais claro ou escuro que o fundo atrás dele em cinza; fundo a 60-70% da saturação do personagem; 3 a 5 cores por cena + 1 de destaque (a calibrar).
- Dois personagens no 9:16: escalonados em profundidade, não lado a lado. Olhos de quem fala perto de y 640 px.
- Altura em cabeças fixa por personagem (±3% fora do squash).

## 4. Rig 2.5D (lições de Live2D, Moho, Harmony e Spine)
- Feições projetadas da bola da cabeça com **deslocamento pela profundidade de cada uma**: nariz anda mais que os olhos, olhos mais que sobrancelhas, orelha e cabelo de trás andam ao contrário; o olho longe estreita por ~cos(ângulo).
- Cabeça fingida até ±30° (máx. ±45°), tronco até ±10°; além disso, troca de vista (3/4, perfil, costas).
- Junta: ponta de cada peça = meio círculo com raio da meia largura, **centrado no pivô**. Acima de ~90° de dobra, cunha de pele, manga ou desenho de braço dobrado.
- Manga cobre o cotovelo, gola e queixo cobrem o pescoço (pescoço desenhado mais comprido por baixo).
- Encurtar em perspectiva: a largura fica, só o comprimento muda.
- **Ordem de desenho por quadro pela profundidade 3D de cada junta**, nunca fixa.
- Pivô errado é a causa número 1 de "gira estranho".

## 5. O boneco dentro do mundo (composição)
Ordem do que mais pesa para não parecer "colado":
1. **Sombra de contato** escura e pequena no pé (elipse, opacidade 0,5 a 0,7) + sombra projetada achatada na direção da luz (blur 2 a 8 px, opacidade 0,25 a 0,45, **na cor escura do chão, não preta**).
2. A mesma gradação nas duas camadas. O canvas por cima pula o tone mapping e o grade do `OutputPass`: branco e preto do boneco nunca além dos extremos do cenário.
3. Luz do mesmo lado: N·L por peça com a normal girada pela peça, mesma cor de sombra e mesmo limiar do mundo; peças de trás a 0,80-0,85 de brilho.
4. Mesmo DoF e mesma névoa (blur do boneco pelo CoC na profundidade dele).
5. Light wrap fino na borda (alfa 0,15 a 0,35, anel de 2 a 6 px).
6. Um grão só por cima de tudo, trocado a cada 2 quadros.
- **Oclusão:** o overlay nunca fica atrás do móvel. Hoje: encenar para não haver móvel entre câmera e boneco. Próximo passo: máscara pela textura de profundidade do 3D (`profundidadeCena < profundidadeBoneco − 0,02 a 0,1 m` apaga o pixel). Depois: boneco como `CanvasTexture` composto antes do bloom e do `OutputPass`, ou num plano da cena com `alphaTest` 0,5 e billboard só em Y.
- Bloom uma vez só, na imagem composta, com limiar acima do branco da roupa. Efeitos com alfa pré-multiplicado; em cena clara, `screen` no lugar de `lighter`.
- Poder brilhante acende uma luz da mesma cor no mundo e rim light no lado do boneco virado para ele.

## 6. Toon e linha
- Dois tons duros no boneco; sombra = cor-base × tom frio, nunca preto.
- **Mesma espessura de linha em px e mesma cor de linha** (~0,3× a cor da superfície) no boneco e no mundo; linha ≥ 2 px com borda suave (`smoothstep`), para não tremer no TikTok.
- Tremido intencional (line boil) e grão de papel: ruído trocado a cada 2 ou 3 quadros, nunca a cada quadro.
- Animar em 2 (12 fps) só fogo, fumaça e clarão 2D, como em Arcane. Corpo sempre a 60.
- Meio-tom e hachura presos no boneco, nunca fixos na tela.

## 7. Câmera 2.5D
- Câmera sempre com ease (bezier 0.45,0,0.55,1 ou 0.65,0,0.35,1), recuo de 2 a 5% antes de push-in rápido. Nada de velocidade constante.
- Uma coisa principal anda por vez; câmera não faz movimento forte enquanto entra texto.
- Translação lateral grande perto de boneco plano entrega o truque: gire o boneco ou troque a vista.
- Camadas de fundo em progressão geométrica de Z (4, 6, 10, 20).
