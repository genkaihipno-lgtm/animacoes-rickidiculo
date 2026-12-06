# Lições de processo (ideias tiradas do ebook "O Motor")

Fonte: ebook "O Motor", de Rodolpho Kaiser (@rmhkaiser), lido em 06/12/2026. O dono pediu para salvar **as ideias**, não o livro.
O texto do livro não está aqui (é de uso pessoal). Abaixo estão as ideias, com as nossas palavras, e como valem para o @Rickidiculo.

## As ideias
1. **Dar nome ao defeito e medir.** "Tá fraco" não ajuda. Diga onde, o quê e quanto (ex.: "12 dos 40 segundos estão parados").
2. **Aprender o gosto pela diferença.** Guardar o roteiro que o Claude mandou e a versão que o dono publicou. O que ele sempre muda é o estilo dele: anotar em um guia de voz.
3. **Pedido repetido é regra faltando.** Quando o dono pede a mesma coisa duas vezes, vira regra escrita com três partes: a regra, o motivo e a data.
4. **Começar do molde, não do último vídeo.** O último vídeo carrega remendos. Vídeo novo parte de uma base limpa, que só tem o que foi aprovado em todos.
5. **Ler o público.** Ler os comentários de vários vídeos juntos e anotar o que se repete (pergunta, brecha, piada). E ver onde as pessoas saem: se saem no começo, o gancho é a cena mais caprichada.
6. **Medir antes de cortar custo.** O caro quase sempre é refazer, não a ferramenta. Descobrir o motivo que mais faz voltar e acabar com ele.
7. **Biblioteca só com o que foi aprovado.** Peça ruim guardada volta com cara de oficial.
8. **Elogio vira padrão.** Quando o dono diz "isso ficou bom", perguntar por que não é sempre assim e virar regra.
9. **O que dá para medir vira trava, não lembrete.** Regra de gosto fica no texto. Regra medível vira checagem automática que barra o vídeo. Lista de lembrete grande ninguém lembra.
10. **Padronizar a base, deixar o brilho livre.** Boneco, enquadramento, legenda, áudio e assinatura: resolve uma vez. A ideia, o efeito do poder e a virada: feitos sob medida em cada vídeo.
11. **Mudar uma coisa de cada vez** e comparar lado a lado com o último vídeo aprovado. Comparação com mais de uma diferença engana.
12. **Refazer um vídeo aprovado para testar o processo** e contar as diferenças pela causa (faltou peça? direção? desenho? checagem?).
13. **Cortar a etapa que não muda a decisão.** A revisão final do dono sempre vai existir: chegar nela sem nada quebrado e deixar o ajuste fino para ela.

Ideias menores que também valem:
- **Escala real:** o objeto não cresce para aparecer. Quem chega perto é a câmera (já é a regra 17 do CLAUDE.md).
- **Nenhum efeito sem motivo**, e toda mudança de lugar ou objeto novo tem causa mostrada antes (já é a regra 7/11).
- **Mão simples primeiro.** Mão detalhada só no close em que a mão é o assunto. Uma mão que funcionou vira a mão de todas as cenas.
- **Catálogo de poses é atalho, não gaiola.** A pose pronta é ponto de partida e é ajustada em cada cena, senão o boneco fica certo e sem vida.
- **Rascunho com blocos cinza não serve** para quem não é animador. Mostrar cena com cara de pronta.
- **Prévia de risco numerada.** Mostrar antes só o que costuma dar erro (mão segurando objeto, pose difícil, personagem novo, lugar com profundidade, efeito), com números para o dono apontar. Depois de um conserto, mandar só o que mudou.
- **Revisão automática só confere lista.** Ela não sabe se a cena está sem graça. Não confiar em relatório de "tudo resolvido": o que vale é o vídeo.
- **Texto demais custa caro.** Cada regra é relida o tempo todo: manter CLAUDE.md e skills enxutos.
- **Arroba dentro do mundo** (camiseta, cartaz, placa), para quem repostar levar o crédito junto.

## Como foi aplicado no @Rickidiculo (06/12/2026, o dono aprovou tudo)
- [x] **Boneco único:** `estudio/src/base/boneco` (com o catálogo de objetos na mão). Os vídeos antigos só repassam para ele. Teste da base: 15 quadros de Banana, Microondas, Davi 9 e das fichas saíram com diferença zero.
- [x] **Travas automáticas:** `scripts/travas_cena.mjs` (legenda na faixa, fora do rosto e da lupa, cabeça cortada) e `scripts/travas_video.py` (formato, volume, áudio cortado, quadro preto ou corrompido, imagem parada). Calibradas no vídeo aprovado da banana e testadas num vídeo estragado de propósito. Achado real: na banana, a legenda fica em cima dos olhos de 1,4 a 2,4 s.
- [x] **Guia de voz:** `projeto/GUIA-DE-VOZ.md` + `projeto/scripts/roteiro_diff.py`.
- [x] **Folha de fotos numerada**, com risco primeiro e "só o que mudou": `scripts/folha_de_fotos.py`.
- [x] **Molde limpo** `estudio/src/molde` + `scripts/novo_video.mjs`, e o **cenário único** da cozinha em `src/base/cenarios`.
- [x] **Arroba no cenário:** a estampa @Rickidiculo na camiseta (`print`) já vem no molde, além da assinatura com opacidade baixa.
- Como usar tudo junto: `estudio/PROCESSO.md`.
