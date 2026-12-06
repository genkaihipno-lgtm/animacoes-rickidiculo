---
name: estilo-papel-recortado
description: Estilo boneco de papel recortado (2.5D num mundo 3D) aprovado em 06/12/2026; usado no teste do micro-ondas e na parte 9 do Davi
metadata:
  node_type: memory
  type: project
  originSessionId: 8fc68c37-36da-4add-9f1f-f06811d8afb3
  modified: 2026-12-06T16:50:32.300Z
---

O dono mandou 4 vídeos de referência e pediu análise quadro a quadro + "se inspire nesse mesmo estilo" (06/12/2026).
- Biblioteca: `projeto/referencias/BIBLIOTECA-ESTILO.md` (números, bonecos, expressões, câmera, cor, efeitos, receitas). Medições por quadro/plano em `referencias/refN/`.
- Boneco: `estudio/src/videos/microondas/paper.ts` (folha `ModeloPapel`). APROVADO: "Ficou Perfeito!" no teste do micro-ondas e "tá perfeito!" na parte 9 do Davi (06/12/2026), ambos neste estilo. Virou o padrão do tipo "2D em mundo 3D".
- Ele mesmo disse que ainda há coisas a melhorar, sem dizer quais: perguntar no próximo vídeo.

**Why:** ele quer anatomia humana normal, mas chapada/2.5D, no visual das referências.
**How to apply:** só técnicas das referências (nunca personagens, nomes ou o @ delas); legendas continuam em 10–62 % (as referências usam 74 %). Modelos de vídeo completo: `projeto/davi-parte9/` e `projeto/ivou-parte4/` (06/12/2026). Lições do Ivou 4: nas fotos de teste, rosto em close fica com o centro acima de ~55 % da altura (abaixo disso some atrás da descrição do TikTok); texto escuro nos quadros vai sem contorno e com 44 px ou mais; legenda ganha um fundo escuro translúcido quando passa por cima de placas de loja; modelo .glb (a van) pode ser bem maior do que parece: conferir no quadro. O aviso "npm notice" no log do render é inofensivo. Ver [[usuario-criador-de-videos]] e [[kit-para-compartilhar]].
