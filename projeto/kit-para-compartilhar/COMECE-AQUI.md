# Kit de animações do @Rickidiculo: COMECE AQUI

> **Atualização de 13/12/2026:** o kit novo é o `kit-animacao-completo.zip`, que substitui os de 06, 08 e 10/12. Comece pelo `INSTRUCOES-PARA-A-IA.txt`. O texto abaixo descreve o kit antigo e continua útil para a parte 9 do Davi e os zips de sons.

Este kit faz vídeos verticais animados (TikTok, Reels, Shorts) no estilo dos vídeos do canal: bonecos de papel recortado (2D) num mundo 3D, com câmera de cinema, legendas animadas, narração, trilha e efeitos. Tudo é feito por código (three.js + Remotion), então qualquer IA que sabe programar consegue continuar daqui.

## Se você é uma IA, leia nesta ordem
1. `REGRAS-DO-CANAL.md`: as regras fixas do dono. Valem para todo vídeo e mandam mais que qualquer outra coisa.
2. `skills/`: as skills (cada pasta tem um `SKILL.md`). Siga a que combina com a tarefa:
   - `roteiro-viral` e `arte-de-contar-historias`: roteiro (gancho, prós e contras, pergunta no fim, orçamento de palavras, emoções do ElevenLabs).
   - `divulgacao-cientifica`: explicar ciência de um jeito que uma criança entenda.
   - `desenho-animado`: o estúdio three.js + Remotion (2D em mundo 3D ou 3D).
   - `principios-animacao`: como fazer os bonecos se mexerem com peso e lógica.
   - `capas-e-retencao`: capa e retenção.
   - `video-animado-tiktok` e `video-mapas-3d`: os outros estilos do canal.
3. `docs/MEMORIA-PROJETOS.md`: as séries (Davi, Ivou...) e o que já aconteceu em cada parte.
4. `APRENDIZADOS-BONECOS-E-ACOES.md`: tudo sobre os bonecos de papel. Traz as 37 ações (vida real e superpoderes) e os objetos presos às mãos e aos pés. Também cobre andar sem o pé escorregar, a revisão automática de contato e as demonstrações científicas. O código fica em `estudio/src/bonecos/` e `estudio/src/demos/`. As pesquisas completas estão em `pesquisas/`.
5. `exemplos/davi-parte9/`: um vídeo completo de 4 min, do roteiro à capa. O `LEIAME.md` dessa pasta explica cada arquivo. Use como modelo.

## O fluxo de um vídeo (resumo)
1. Perguntar o tipo de animação e o tempo de cada um. Escrever o roteiro e esperar o "ok".
2. Perguntar se quer emoções na narração. Gerar a narração no ElevenLabs (voz "Mário - Excited, Constant and Cheerful") e tirar o tempo de cada palavra (`words.json`).
3. Copiar `estudio/src/videos/davi9/` para uma pasta nova e trocar: `story.ts` (tempos, planos, câmeras), `scene.ts` (quem está em cada plano), `world.ts` (cenários), `overlay.tsx` (legendas, lupas, cartões). Registrar a composição em `estudio/src/Root.tsx`.
4. Fotos de teste (3 por plano) com `estudio/scripts/bridge-stills.mjs` e folha com `estudio/scripts/folha_de_fotos.py`. Corrigir enquadramento, foco, objetos fora do lugar.
5. Som: `sfx9.py` (efeitos sintetizados) e `mix9.py` (voz + música + efeitos, -14 LUFS).
6. Render em blocos (`render.ps1`), juntar com o som (`juntar.py`), revisar (`qa9.py`), capa (`capa.py`), descrição com no máximo 5 hashtags.

## Instalar (computador: Windows, Mac ou Linux)
- Node.js 18 ou mais novo, Python 3 com Pillow (`pip install pillow`), ffmpeg e Google Chrome.
- Na pasta `estudio`: `npm install` (baixa o Remotion e o three.js, ~730 MB).
- Ver o vídeo de exemplo no navegador: `npx remotion studio src/index.ts`.
- No Windows/PowerShell use `npx.cmd`. Sem placa de vídeo boa, renderize em blocos (como o `render.ps1`).

## E pelo celular?
O celular não roda o render sozinho (precisa de Node, Chrome e ffmpeg). Dá para fazer de dois jeitos:
- Mandar o zip para uma IA que tem um computador na nuvem para rodar código (por exemplo, o Claude no claude.ai com execução de código, ou o Claude Code na nuvem). Peça: "descompacta, lê o COMECE-AQUI.md e segue". Se a rede dela bloquear o `npm install`, ela precisa liberar instalação de pacotes nas configurações.
- Usar o celular para o roteiro, a aprovação e para assistir as prévias, e deixar o render para o notebook.

## O que vem em cada pacote
- `kit-animacoes-rickidiculo.zip` (este): código do estúdio, skills, regras, memória das séries, exemplo completo da parte 9 (narração, roteiro, scripts, efeitos) e os modelos/texturas que ela usa (`estudio/public/davi9`).
- `exemplos-bonecos-videos.zip`: os vídeos de teste (a cena de 15 s com Ivou e Davi, as 37 ações, a demonstração do efeito Casimir e as ações básicas dos bonecos).
- `kit-lutas-anime.zip`: lutas no estilo anime (só técnica): golpes, armas de ficção científica com a pegada certa, poderes, explosões, voo, a habilidade nova Estalo Estelar, câmera de luta, a pesquisa e um vídeo de teste de 20 s. Leia o `LUTAS-COMECE-AQUI.md` que vem dentro.
- `exemplos-bonecos-folhas.zip`: as folhas em imagem (ações com a revisão de contato, expressões, aparências, objetos e anatomia antes e depois).
- `sons-parte9-1/2/3.zip`: as músicas (Incompetech) e os sons do Freesound que a parte 9 usou. Descompacte todos dentro da pasta `projeto/` (eles criam `projeto/biblioteca/...`).
- `animated-23d-xavier.zip`: o kit original de templates (Torre de Pisa, ponte, Santos Dumont 3D), licença MIT.
- `kenney-particle-pack.zip`: partículas (fogo, fumaça, brilho) do Kenney, CC0.
- A biblioteca completa (2,6 GB de modelos, texturas e sons) não cabe aqui. Para baixar tudo de novo, dos sites gratuitos: `python -I ferramentas/biblioteca/baixar_biblioteca.py` (a lista do que tinha está em `RECURSOS-BIBLIOTECA.md`; os outros scripts da pasta extraem e organizam os pacotes do Kenney, Quaternius e Freesound).
- `ferramentas/referencias/`: os scripts que analisaram as referências quadro a quadro (planos, legendas, rostos, transcrição).
- `docs/CONVERSA-2026-12-06.md`: tudo o que foi combinado e feito na conversa da parte 9. `docs/memorias-do-claude/`: as anotações que o Claude guardava entre conversas.
- Opcional: as skills oficiais do Remotion (plugin "remotion") ajudam, mas não são deste kit.

## Estrutura de pastas esperada
```
projeto/
  estudio/          (deste zip)
  skills/           (deste zip)
  davi-parte9/      (copie de exemplos/davi-parte9: os scripts usam ../estudio e ../biblioteca)
  biblioteca/       (dos zips de sons + o que baixar da lista)
```

## Licenças e créditos
- Código do estúdio: feito para o canal, a partir do kit Animated-23D-Xavier (MIT).
- Modelos e texturas: Kenney, Quaternius, Poly Haven e ambientCG (CC0, uso livre).
- Músicas: Kevin MacLeod (incompetech.com), licença CC BY 4.0. Coloque o crédito na descrição se a plataforma pedir: "Música: Kevin MacLeod (incompetech.com), CC BY 4.0".
- Sons do Freesound: autor e licença de cada um em `creditos/freesound.txt`.
- As referências de estilo são só estudo: nada de copiar vídeos, roteiros, personagens ou nomes de outros canais. Aqui vão só as notas em texto (`referencias-notas/`).
