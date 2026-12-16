---
name: kit-para-compartilhar
description: Em 06/12/2026 o dono pediu um pacote com tudo para outras IAs (e o celular) fazerem as animações; onde fica e como remontar
metadata:
  node_type: memory
  type: project
  originSessionId: 8fc68c37-36da-4add-9f1f-f06811d8afb3
  modified: 2026-12-06T16:50:37.899Z
---

O dono quer que outras IAs também façam as animações e quer trabalhar pelo celular (06/12/2026). Em `projeto/kit-para-compartilhar/` ficam:
- `kit-animacoes-rickidiculo.zip`: estúdio sem node_modules, skills, regras, memórias, conversa, exemplos e ferramentas;
- `sons-parte9-1/2/3.zip` e os dois zips de componentes;
- `INSTRUCOES-PARA-A-IA.txt`: o que mandar junto para a outra IA.

A pasta-fonte do kit foi montada no scratchpad, que pode sumir. Para refazer, use `ferramentas/montar_zips_do_kit.py` e `ferramentas/sons_usados_para_mp3.py`, que estão dentro do próprio kit.

**Why:** o envio para o celular aceita no máximo 30 MB por arquivo; por isso o kit é dividido e a biblioteca (2,6 GB) vai só como script de download.
**How to apply:** depois de cada vídeo novo ou mudança de regra/skill, oferecer atualizar o kit (cada zip < 30 MB) e reenviar. Nada de vídeos ou quadros das referências dentro dele. Ver [[estilo-papel-recortado]].

**Atualização 08/12/2026:** o kit foi refeito a partir do HEAD do GitHub (`git archive`, nada de arquivo solto de outras sessões). Agora inclui `APRENDIZADOS-BONECOS-E-ACOES.md`, `pesquisas/` (os 4 relatórios e as notas) e o código novo de bonecos e demos. Os exemplos vão em dois zips: `exemplos-bonecos-videos.zip` e `exemplos-bonecos-folhas.zip`, porque um só passava de 30 MB. Tudo foi para o release `kit-2026-12-08`; os sons continuam no `kit-2026-12-06`.

**Atualização 10/12/2026:** pacote de lutas à parte, `kit-lutas-anime.zip` (9,5 MB), com a pasta bonecos inteira do HEAD, as skills de animação, a pesquisa de lutas, o vídeo e a folha de teste e o `LUTAS-COMECE-AQUI.md`. Instala por cima do kit principal. Está no release `kit-2026-12-10`. O zip principal não foi refeito porque já tem 24,8 MB e o limite é 30 MB.

**Atualização 13/12/2026:** tudo o que foi aprendido virou 3 skills novas (`bonecos-lutas-e-poderes`, `demonstracoes-animadas`, `producao-video-animado`), em `projeto/skills/` e instaladas em `.claude/skills/`. O kit agora é um zip só, `kit-animacao-completo.zip`, montado por `projeto/scripts/kit/montar_kit.py` (sai do HEAD, sem memória pessoal nem referências), mais `exemplos-videos.zip` e `skills-para-instalar.zip`. Regra nova ou lição nova: atualizar a skill certa nas duas pastas.

**Atualização 16/12/2026:** o `montar_kit.py` agora leva também `projeto/sons` (240 CC0), os resumos dos dois cursos (`pesquisas/RESUMO-*.md`) e TODAS as 11 skills no `skills-para-instalar.zip`; o kit de edição (`src/edicao`), a ficha (`src/qc`, `checar-ficha.py`) e o `TesteEdicao` entram pelo estúdio. Kit principal: 24,2 MB, 740 arquivos. Release `kit-2026-12-16`. Testado descompactado numa pasta limpa (ficha + checagem rodam). O estúdio não tem `tsconfig.json`: `npx tsc --noEmit` sem argumentos só mostra a ajuda, não checa nada; checar tipos com os arquivos e as opções na linha de comando (--strict --jsx react-jsx --moduleResolution bundler ...).
