---
name: estilo-papel-recortado
description: Estilo boneco de papel recortado (2.5D num mundo 3D) aprovado em 06/12/2026; usado no teste do micro-ondas e na parte 9 do Davi
metadata:
  node_type: memory
  type: project
  originSessionId: 8fc68c37-36da-4add-9f1f-f06811d8afb3
  modified: 2026-12-07T23:30:00.000Z
---

O dono mandou 4 vídeos de referência e pediu análise quadro a quadro + "se inspire nesse mesmo estilo" (06/12/2026).
- Biblioteca: `projeto/referencias/BIBLIOTECA-ESTILO.md` (números, bonecos, expressões, câmera, cor, efeitos, receitas). Medições por quadro/plano em `referencias/refN/`.
- Boneco: `estudio/src/videos/microondas/paper.ts` (folha `ModeloPapel`). APROVADO: "Ficou Perfeito!" no teste do micro-ondas e "tá perfeito!" na parte 9 do Davi (06/12/2026), ambos neste estilo. Virou o padrão do tipo "2D em mundo 3D".
- Ele mesmo disse que ainda há coisas a melhorar, sem dizer quais: perguntar no próximo vídeo.

**Why:** ele quer anatomia humana normal, mas chapada/2.5D, no visual das referências.
**How to apply:** só técnicas das referências (nunca personagens, nomes ou o @ delas); legendas continuam em 10–62 % (as referências usam 74 %). Modelos de vídeo completo: `projeto/davi-parte9/` e `projeto/ivou-parte4/` (06/12/2026). Lições do Ivou 4: nas fotos de teste, rosto em close fica com o centro acima de ~55 % da altura (abaixo disso some atrás da descrição do TikTok); texto escuro nos quadros vai sem contorno e com 44 px ou mais; legenda ganha um fundo escuro translúcido quando passa por cima de placas de loja; modelo .glb (a van) pode ser bem maior do que parece: conferir no quadro. O aviso "npm notice" no log do render é inofensivo. Lições do Ivou 5 (07/12/2026): a sombra de contato usa mistura multiply, então o canvas dela precisa de fundo BRANCO (transparente vira quadrado escuro); pra subir um rosto na tela, BAIXAR o y do ponto que a câmera olha; HUD preso num objeto 3D usa `project()` do story.ts; uma sala dentro de outro cenário (o 2º andar do prédio) pode ser montada no mesmo grupo da rua; transição de câmera que passa pela cabeça de alguém vira corte seco (`cut: true`). Acessório tecnológico no rosto: o dono quer a tecnologia escondida (tapa-olho de pirata, sem fio nem botão à mostra). Ver [[usuario-criador-de-videos]] e [[kit-para-compartilhar]].

Mundo do Ivou v2 (08/12/2026): o dono pediu "mais mundo" (prédios com janela, casas detalhadas, casa e esconderijo do Ivou, frente da Dona Cida). Feito com o construtor `Obra` (`src/mundos/ivou/pecas.ts`, um mesh por material) + texturas CC0 em `public/mundo-ivou/tex`. Lições: árvores .glb do Kenney saem como cristal azul nesse estilo (usar `arvore()` própria); textura de fachada precisa de RepeatWrapping; câmera olhando reto para cima dá lookAt degenerado; revestimento interno de parede tem que ser dividido em volta da janela/porta.

Biblioteca dos bonecos (08/12/2026): o dono pediu "mais ações, mais fluidez, mais expressões, mais aparências e estéticas". Fiz deep research (`reports/Animação de bonecos de papel.md`) e a pasta `estudio/src/bonecos/` (LEIAME lá): rosto paramétrico com 60 expressões (`PaperPose.face`), 16 cabelos novos, corpos/idades, 12 tons de pele, roupas/acessórios brasileiros, 6 materiais, poses/ações/molas/vida/andar/IK, boca automática pelo words.json. Tudo opcional no paper.ts (bonecos antigos iguais). Lições: um símbolo de mangá pode virar coisa ofensiva sem querer (a "veia de raiva" com 4 ganchos parecia suástica: conferir todo símbolo novo na folha); pele clara precisa de sombra quente (`sombraDe`/`escureceQuente` em papel.ts), senão fica cinza. Depois (mesmo dia) entraram: 16 objetos na mão (`objetos.ts`, `propL/propR`, `luzTela`), capuz levantado (`capuz`), sentar de frente e de lado (`sentado` 0..1) e rabo balançando com mola (`cabeloAuto`). Lição: objeto desenhado antes da mão some embaixo dela; desenhar depois, ~1,45× e com o polegar por cima. Próximo passo combinado: teste de ~15 s com o Ivou usando a biblioteca.
