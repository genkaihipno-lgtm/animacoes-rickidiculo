---
name: "producao-video-animado"
description: "Conduz um vídeo animado do canal do roteiro à entrega: aprovações, regras fixas, mundo do personagem, voz com emoção, som, formato 9:16 ou 16:9, prévia, render em blocos, revisão e economia de tokens. Use ao começar, retomar ou guardar qualquer vídeo."
---

# Produção de vídeo animado

As regras do dono (`CLAUDE.md` ou `REGRAS-DO-CANAL.md`) mandam mais do que esta skill.

## 1. Ordem do trabalho
1. **Formato:** vertical 1080x1920 (TikTok) ou 16:9 1920x1080 (YouTube, vídeo longo). **Perguntar ao dono em todo vídeo, antes do roteiro** (pedido de 14/12/2026): 9:16 é vídeo curto, de até 3 minutos; 16:9 é vídeo longo.
2. **Roteiro** com história, tabela problema → solução e fontes. Esperar o "sim".
3. **Voz:** perguntar sobre emoções. Crédito só com o "sim". Senha e chave quem digita é o dono.
4. **Mundo e elenco**, depois as cenas em blocos, mostrando fotos.
5. **Som**, prévia de trechos, "sim" para o render longo.
6. Render, revisão, capa, descrição sem spoiler, até 5 hashtags.

**Aprovar o roteiro não aprova gastar crédito, renderizar nem publicar.** Cada um tem o seu "sim".

## 2. Roteiro
- Frase-guia: "X quer Y, MAS Z, PORTANTO W".
- Primeiro os ganhos, depois os problemas no mesmo nível, sem rótulo e sem dizer o lado certo. Termina com pergunta.
- **Todo problema mostrado ganha uma saída concreta**, com base real, e o personagem consegue usá-la. Faça a tabela e procure linha vazia.
- **Tema de luta ou cultura: pesquisar os conceitos da própria arte antes de fechar.** Exemplos: mushin, enzan no metsuke (montanha distante) e zanshin. Quem conhece cobra.
- **Coadjuvante ensina algo ou erra algo.** Se sai da história sem fazer falta, corte.
- **Placar ou objeto que volta** conta a história sozinho (o chinelo, 214 x 0 até 400 x 4).
- **Plantar antes:** o vilão "do nada" aparece no canto de uma cena anterior.
- **Poder em dois níveis:** mostrar o incompleto no meio e guardar o completo para o fim.
- O clímax prova o treino: usa sinais e falhas já mostrados.
- Duração: palavras ÷ 2,67 = segundos de fala. Some as pausas e as cenas mudas.

## 3. Mundo do personagem
- Cada série tem um mundo só, ligado: `src/mundos/<nome>/` com `mapa.ts` (lugares com nome), `mundo.ts`, `Fundo.tsx` e `LEIAME.md`.
- O que a história muda fica no mundo, ligado ao número da parte (`estado.parte >= 6`).
- Antes de animar, confira se o mundo tem tudo. Lugar novo entra nele, nunca solto na cena.

## 4. Formato e enquadramento
| | 9:16 TikTok | 16:9 YouTube |
|---|---|---|
| Tamanho | 1080x1920 | 1920x1080 |
| Textos | entre 10% e 62% da altura | legenda embaixo, perto de y 1000 |
| Câmera | diagonal para caber dois | mais perto, com o mundo aparecendo dos lados |
| Cena | um assunto por vez | **expandida:** vizinhos, bichos, ações ao fundo |

- **16:9 não é esticar.** O `fov` do three.js é vertical: estreite (cerca de 0,7 da tangente) para o boneco não encolher, e encha os lados com vida.
- Cena feita para 1080x1920: desenhe numa folha local no centro e refaça o fundo na largura toda. Canvas auxiliar e recorte também precisam do tamanho novo.
- Nada cortado: mover a câmera. `@Rickidiculo` com opacidade baixa.
- *(A base 16:9 do Instinto passou na checagem de código, mas as imagens ainda não foram conferidas.)*

## 5. Voz, tempo e som
- Narração inteira de uma vez por voz. Tags de emoção em inglês entre colchetes, só onde a emoção muda. Números por extenso.
- Extrair o tempo de cada palavra (`words.json`) e prender cenas e efeitos nas palavras. `cronograma.py` encaixa pausas e falas de outras vozes.
- Mixagem: voz na frente, música que abaixa quando alguém fala, **-14 LUFS**, pico abaixo de -1 dB. Silêncio é efeito: use antes do maior golpe.
- **Sons prontos de luta, batalha, energia, ficção científica e perseguição em `projeto/sons/`** (240, CC0; `LISTA.json` diz quando chega a batida; camadas no LEIAME). Olhe ali antes de sintetizar.
- Efeitos sintetizados em `sfx.py` evitam problema de licença. Música do Incompetech leva crédito.
- ffmpeg novo: `-filter_complex_script` saiu; use `-/filter_complex arquivo.txt`. `afade` quer `0.04`, não `.04`.

## 6. Render
1. Checar tipos, montar o bundle uma vez (`npx remotion bundle`) e reaproveitar.
2. Fotos: de 2 a 3 por cena, em escala baixa, numa folha só.
3. Trecho curto com movimento. Medir a fluidez.
4. Dizer o tempo estimado e esperar o "sim".
5. Render em blocos, com `--gl=angle` no Windows, em segundo plano. `--scale` tem que dar medida inteira.
- Referência: notebook com Intel UHD fez cerca de 5 quadros por segundo a 720p.
- Lições do Ivou parte 6 (14/12/2026): 9.630 quadros em 1440x2560 levaram cerca de 1 h 20 min.
  - **Placas, portas e bonecos que somem no meio do render** (nas fotos soltas não aparece): o navegador perde os canvas 2D da placa de vídeo. Use `canvasSeguro()` de `videos/ivou6/Ivou6.tsx` (`willReadFrequently`) e reaproveite os canvas auxiliares.
  - **Boneco trocando de corpo entre blocos:** opção global como `usarAnatomia(true)` tem que ser ligada em todo quadro, não só em uma cena.
  - Mudou o código, apague o bundle antigo. Para corrigir um trecho, apague só o bloco dele e rode o render de novo.
  - Junte os blocos com `-c:v copy`: segundos, sem perda. Recomprimir levou 22 minutos.
  - Prévia em vídeo inteira, com folha de um quadro por segundo, pega defeito que foto solta não pega.

## 7. Revisão antes de mostrar
- [ ] Cada cena diz onde acontece. Nada cortado, nada atravessando, objeto na mão.
- [ ] Legenda legível e fora da demonstração.
- [ ] Menos de 5% de quadros parados na luta. Placar e cartaz também têm câmera viva.
- [ ] Rosto nunca tampado pelo objeto na hora importante.
- [ ] Som ouvido, não só medido.
- [ ] Descrever a revisão em frases e dizer **o que NÃO foi conferido**.

## 8. Salvar, guardar e gastar menos
- A cada etapa: commit em português e push. Várias sessões na mesma pasta: só os próprios arquivos, nunca stash, reset ou `git add .`.
- **Guardar um projeto:** `COMO-RETOMAR.md` de uma página com onde parou, o que não foi conferido e a ordem do que falta.
- Vídeo longo: um bloco por conversa nova, começando por esse arquivo. Ler só o trecho necessário de arquivo grande. Fotos pequenas antes de vídeo.

## 9. Falar com o dono
Português simples, direto e curto. Mande o arquivo, não só o caminho. Termine com uma pergunta só. Se ele cobrar algo, transforme em regra escrita para não repetir o erro.

## 10. Montagem, render e checagem (mini curso de 15/12/2026)
Guia: `references/render-montagem-e-qc.md` (curso com fontes em `projeto/pesquisas/Mini curso de animação 2D, 2.5D e 3D.md`).
- Antes de animar: color script (8 a 12 miniaturas, primeiro em cinza), animatic e a linha de 180° de cada cena.
- Corte só com giro ≥ 30° e outro tamanho de plano; corte na ação; som do lugar novo 10 a 15 q antes do corte.
- **Blocos sem áudio + uma trilha mixada no fim** (−14 LUFS, −1,5 dBTP); cor convertida de verdade para BT.709; GOP 30; faststart; 1080x1920 para TikTok e Reels.
- Grão leve contra faixas em céu e aura. Som do impacto nunca antes do contato.
- **Clarões:** no máximo 3 grandes por segundo, espaçados ≥ 10 quadros, nunca vermelho piscando.
- Checar medindo: JSON por quadro para pé, pose, mão e boca; ffmpeg para quadro preto, parado, duplicado, corte a mais e emenda de bloco; tiras de 12 quadros **seguidos** em cada impacto e emenda.
- **Ferramentas:** render com `--color-space=bt709 --muted`; juntar com `estudio/scripts/montar-master.py`; checar com `estudio/scripts/checar-video.py` (e `tiras.py` nos pontos suspeitos) antes de toda entrega.
- **Ficha por quadro:** toda animação nova tem `ficha.ts`; rodar `scripts/ficha.mjs` + `scripts/checar-ficha.py` a cada mudança, antes de renderizar (seção 6 do guia de render).
- **Edição, cor, design e câmera (16/12/2026):** dinâmico é contraste, não velocidade. Ritmo com planos de duração desigual; todo corte com motivo; J/L nas trocas de lugar; no máximo 1 punch-in a cada 5–10 s, com som no mesmo quadro; transição só quando muda lugar, tempo ou assunto; silêncio de 18–60 q antes da revelação; ducking de -10 a -15 dB; color script de 8–15 miniaturas com a paleta mudando no "Mas..."; legenda ≤ 17 car/s, ≥ 50 q, uma palavra-chave destacada, sem parágrafo narrado; texto em x 65–888, y 290–1190 se for também para Reels/Shorts; no máximo 2 fontes e 1 cor de destaque; pan com pico ≤ 4–5 px/q e cada movimento de câmera com motivo. Regras, números e as checagens novas em `references/edicao-cor-design.md`. **Peças prontas em `src/edicao/`** (design.ts, legenda, tremor/punch/whip, som no contato): usar em todo vídeo novo.
