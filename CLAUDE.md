# Animações do @Rickidiculo: leia isto primeiro

Esta pasta guarda os projetos de vídeos animados do TikTok (perfil **@Rickidiculo**). O dono fala português do Brasil, de forma informal, e chama o Claude de "claudinho". Responda sempre em português.

## Onde está cada coisa
- `projeto/MEMORIA-PROJETOS.md`: o que se sabe de cada série (Davi, Ivou, novela de frutas).
- `projeto/HISTORICO-ANIMACOES.md`: todos os vídeos já feitos, com os links dos roteiros.
- `projeto/CONVERSA-2026-12-05.md`: o que foi combinado na conversa de 05/12/2026.
- `projeto/COMO-INSTALAR.md`: o que instalar no notebook e como montar o kit.
- `projeto/componentes/`: o kit de animação (templates three.js + Remotion) e as partículas do Kenney, em .zip.
- `projeto/skills/` (e `.claude/skills/`, se existir): as skills de animação, roteiro, capa e ciência. Siga-as.
  - As 3 de 13/12/2026 juntam o que foi aprendido: `producao-video-animado` (comece por ela), `bonecos-lutas-e-poderes` e `demonstracoes-animadas`. Lição nova entra na skill certa, nas duas pastas.
- `projeto/<serie>-parteN/`: **a partir do próximo vídeo**, o código, os personagens, os sons, a narração e um LEIAME de como renderizar de novo cada vídeo ficam aqui.
- `projeto/CONVERSA-2026-12-06.md`: estilo papel recortado, teste do micro-ondas, Davi parte 9 e o kit.
- `projeto/memoria-claude/`: cópia da memória do Claude (a original fica em `~/.claude/projects/.../memory/`).
- `projeto/kit-para-compartilhar/`: `INSTRUCOES-PARA-A-IA.txt` e o guia do kit para outras IAs; `projeto/scripts/kit/` monta os zips.

## GitHub (repositório privado do dono)
- Esta pasta é um repositório Git ligado ao GitHub. O Git fica em `C:\Program Files\Git\cmd` e o GitHub CLI em `C:\Program Files\GitHub CLI` (se não estiverem no PATH, acrescente).
- Ao terminar cada etapa (roteiro aprovado, vídeo entregue, regra nova, memória nova): copiar a memória para `projeto/memoria-claude/`, fazer commit em português e `git push`.
- O que não sobe está no `.gitignore` (node_modules, renders, vídeos .mp4, biblioteca, material das referências). Vídeo pronto para mandar ao dono: anexar num Release do GitHub (`gh release create`), que aceita arquivos grandes.
- Nunca subir senha, chave de API ou `.env`.

## Regras fixas do dono (valem para todo vídeo)
1. Antes de produzir, analisar o que falta (ex.: a narração do ElevenLabs) e perguntar quando for necessário.
2. Antes de cada vídeo animado, perguntar o tipo de animação e dizer quanto tempo cada um leva: estilo simples (o das partes 1-5 do Davi, 5 a 10 min), mapa 3D, 2D em mundo 3D e 3D completo.
3. Mostrar o roteiro primeiro e esperar a aprovação antes de fazer narração, animação ou capa.
4. Antes de gerar a narração no ElevenLabs, perguntar se ele quer emoções no áudio (audio tags entre colchetes). Voz: "Mário - Excited, Constant and Cheerful".
5. Estrutura de cada vídeo: primeiro os prós (lado A), depois os contras (lado B) no mesmo nível, e as consequências, sem dizer qual lado é o certo. Termina com uma pergunta para o público pensar. Os lados são só estrutura interna: nada de rótulos ou placar no vídeo. A virada é um "Mas..." natural.
6. Linguagem simples: explicar a ciência de um jeito que uma criança de 5 anos entenda, e divertido.
7. Roteiro sem furos: cuidar dos pequenos detalhes (ex.: como um personagem descobriu algo).
8. Legendas e textos importantes nunca muito embaixo (ficam entre 10% e 62% da altura). Os 30% de baixo ficam atrás do nome e da descrição do TikTok.
9. Legendas nunca por cima das demonstrações.
10. Assinatura "@Rickidiculo" em todo vídeo, com opacidade baixa, num lugar que não atrapalhe.
11. Lógica: nenhum personagem atravessando móvel, boca no lugar certo, cada objeto na sua posição e cada cena deixando claro onde acontece (casa, faculdade etc.) e onde/como as invenções são feitas.
12. Cena que não cabe na tela: resolver com movimento de câmera, nunca deixar cortado.
13. Antes de enviar, revisar o vídeo em detalhes e descrever a revisão em frases. Achou erro (objeto fora de cena, corte de áudio etc.)? Corrigir antes.
14. Sempre entregar: capa (thumbnail) com selo de tema condizente com o vídeo (não "CIÊNCIA REAL" para tudo), descrição sem spoiler e no máximo 5 hashtags.
15. Voz clara e em destaque, música e efeitos em volumes confortáveis.
16. Ele autorizou baixar VFX, iluminação e outros recursos das referências. Também liberou Poly Haven, Kenney, Quaternius, ambientCG, OpenGameArt, Freesound, Incompetech e Google Drive.
17. Pedido mais recente (05/12/2026): mais realismo e detalhe. Os objetos no tamanho certo (a mosca-robô tem de 2 a 7 mm). Os personagens se mexem mais e com lógica (para alcançar um copo no alto, o professor precisa subir em algo). Abusar do movimento de câmera, principalmente com coisas pequenas, e usar lupa nas demonstrações.
18. Pedido de 09/12/2026: **cada personagem (ou série) tem o próprio mundo**, pronto e reaproveitado em todas as partes. São a casa, o bairro, os lugares onde as coisas acontecem e onde as invenções são feitas, tudo ligado para a câmera ir de um lugar ao outro sem corte. O modelo é o mundo do Ivou (`projeto/estudio/src/mundos/ivou/`, com lugares e câmeras com nome em `mapa.ts`). Personagem novo ganha o mundo dele antes do primeiro vídeo. Série que ainda não tem (ex.: o Davi) ganha quando for produzir a próxima parte.
    - **O mundo cresce com a série** (pedido de 09/12/2026). A cada parte nova, o que apareceu na história entra no mundo para ficar: um lugar, uma invenção, um móvel, um personagem que mora ali, uma placa ou um estrago.
    - **Mudança que a história fez continua nas partes seguintes**, até a história desfazer. Por exemplo: parede quebrada, sala reformada, invenção nova no laboratório, a moeda do bairro nas lojas.
    - **Onde registrar:** no próprio mundo, por um estado ligado ao número da parte (ex.: `estado.parte >= 6`), para as partes antigas continuarem renderizando como eram. Anote no LEIAME do mundo o que entrou em cada parte.
    - **Antes de produzir:** confira se o mundo já tem tudo o que o roteiro usa e acrescente o que faltar. Lugar novo é sempre acrescentado no mundo, nunca montado avulso na cena.
19. Pedido de 13/12/2026: **caprichar nos frames em toda animação, principalmente nas lutas**. Vale para todo vídeo novo:
    - Vídeo a **60 quadros por segundo** (`emQ` de `projeto/estudio/src/bonecos/luta60.ts` mantém os tempos antigos). Nunca usar `passo: 2`.
    - Ações emendadas (`emTempo`), com molas e rastro (`lutador`). A pausa do golpe é câmera lenta (`tempoGolpe`), nunca quadro congelado. Os dois lutadores agem o tempo todo.
    - Golpe encosta de verdade e ninguém atravessa ninguém (`acertar`).
    - Antes de enviar: medir com `projeto/estudio/scripts/medir-fluidez.py` (menos de 5% de quadros parados na luta) e olhar quadros seguidos. Guia: `projeto/pesquisas/Fluidez e quadros.md`.
20. Pedido de 13/12/2026: **todo problema mostrado no vídeo ganha uma solução**. Os contras (lado B) continuam no mesmo nível dos prós, mas cada um recebe uma saída concreta antes do fim (no Instinto Superior: mais treino, um treino certo para cada falha). A solução precisa ter base real e aparecer na história, com o personagem conseguindo. Ela não diz qual lado é o certo: a pergunta final para o público continua.
21. Pedido de 14/12/2026: **perguntar sempre, antes do roteiro, se o vídeo é 9:16 ou 16:9**. 9:16 é vídeo curto, de no máximo 3 minutos (mire uns 2 min 45 s); 16:9 é vídeo longo.
22. Pedido de 14/12/2026: **em vídeo de série, a pergunta final faz o público comentar a teoria dele sobre o próximo episódio**. Ela é objetiva, sai da história (ex.: dois personagens com palpites opostos, "quem chegou mais perto?") e nunca diz "o que você espera do próximo episódio?". Variar a fórmula a cada parte.

## Notebook
Windows, GPU integrada Intel UHD Graphics (o render 3D é lento: prefira renderizar em blocos).
