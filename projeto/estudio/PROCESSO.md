# Processo de um vídeo (06/12/2026, ideias do "O Motor" aplicadas)

Ordem de sempre. Os comandos rodam em `projeto/estudio` (na nuvem: `CHROME=/opt/pw-browsers/chromium GL=swangle`).

1. **Vídeo novo:** `node scripts/novo_video.mjs <nome>`. Copia o **molde limpo** (`src/molde/`), nunca o último vídeo.
2. **Roteiro:** ler `../GUIA-DE-VOZ.md` antes. Salvar o que foi mandado em `projeto/<nome>/ROTEIRO-enviado.md`. Quando o dono aprovar, salvar em `ROTEIRO.md` e rodar `python ../scripts/roteiro_diff.py ../<nome>`.
3. **Montar:** `story.ts` (tempos, planos, câmera), `world.ts` (pose e efeitos), `overlay.tsx` (destaques e lupa), `sonda.ts` (cabeças).
   - **Boneco único:** `src/base/boneco` (corpo, mão, objetos na mão em `objetos.ts`). Nunca redesenhar parte do corpo no vídeo. Faltou algo? Entra na base, e depois roda o **teste da base** (passo 7).
   - **Cenário único:** `src/base/cenarios` (cozinha de dia). Lugar novo que vai voltar em outros vídeos entra lá.
   - **Peças 2D:** `src/base/camada2d.tsx` (legenda, assinatura, flash, lupa).
   - A pose do catálogo é ponto de partida: ajustar em cada cena. Mão simples primeiro.
4. **Travas da cena (segundos, sem render):** `node scripts/travas_cena.mjs <nome>`. Só segue se PASSOU.
5. **Prévia para o dono:** fotos com `scripts/bridge-stills.mjs`, depois `python scripts/folha_de_fotos.py <prefixo> <saida> 12 --risco "quadro:motivo,..."`. As cenas de risco (mão segurando objeto, pose difícil, personagem novo, lugar com profundidade, efeito) vêm primeiro e numeradas. Depois de um conserto: `--antes <rodada anterior>` (só o que mudou).
6. **Travas do vídeo pronto:** `python scripts/travas_video.py <video.mp4> [planejados.json]` (formato, volume, áudio cortado, quadro preto ou corrompido, imagem parada). Só entrega se PODE ENTREGAR. Depois, a revisão de gosto em frases (regra 13).
7. **Teste da base** (sempre que mexer em `src/base`): `node scripts/teste_base.mjs out/base/depois` e `python scripts/compara_fotos.py out/base/antes out/base/depois`. Os vídeos aprovados têm que continuar iguais. Para tirar as fotos "antes", rode o mesmo comando antes da mudança.

**Conserto depois de pronto:** renderize só os quadros que mudaram (`--frames=a-b`) e emende com o vídeo mudo antigo no ffmpeg (trim + concat). Depois passe as duas travas e faça a comparação lado a lado com a versão anterior. Na banana v2, isso levou 3,5 min em vez de ~18.

Quando o dono **elogiar** algo ("isso ficou bom"), virar padrão: entra na base ou numa regra escrita.
Quando ele pedir **a mesma coisa duas vezes**, virar regra (regra, motivo, data) ou, se der para medir, uma trava nova em `src/base/travas.ts` ou em `scripts/travas_video.py`, testada antes nos vídeos aprovados.
