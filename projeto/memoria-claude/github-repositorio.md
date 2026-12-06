---
name: github-repositorio
description: A pasta Animações é o repositório privado genkaihipno-lgtm/animacoes-rickidiculo no GitHub (criado em 06/12/2026); salvar e enviar a cada etapa
metadata:
  node_type: memory
  type: project
  originSessionId: 8fc68c37-36da-4add-9f1f-f06811d8afb3
  modified: 2026-12-06T17:12:42.362Z
---

Em 06/12/2026 o dono pediu para conectar o Claude ao GitHub "pra coisa ficar mais fácil e você não esquecer de nada" e para poder mandar arquivos por lá.
- Repositório PRIVADO: https://github.com/genkaihipno-lgtm/animacoes-rickidiculo, raiz = `Documentos\Animações` (branch main).
- Git em `C:\Program Files\Git\cmd` e GitHub CLI em `C:\Program Files\GitHub CLI`: não estão no PATH do shell do Claude, acrescentar com `$env:Path += ...` em cada comando.
- Login feito pelo próprio dono (device code no navegador). O `gh auth login` interativo no terminal confundiu ele: melhor rodar o login em segundo plano e abrir a página com `Start-Process`.
- Mensagem de commit com aspas ou acentos: usar `git commit -F arquivo` (arquivo sem BOM).

**Why:** a memória do Claude e o projeto ficam guardados fora do notebook e dá para mandar vídeos grandes (Releases) quando o envio pro celular (máx. 30 MB) não aceita.
**How to apply:** ao fim de cada etapa (roteiro aprovado, vídeo entregue, regra ou memória nova), copiar a memória para `projeto/memoria-claude/`, commit em português e push. Vídeo grande → `gh release create`. Ver [[kit-para-compartilhar]].
