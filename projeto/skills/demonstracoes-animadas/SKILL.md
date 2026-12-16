---
name: "demonstracoes-animadas"
description: "Cria demonstrações científicas animadas que prendem e ensinam (por dentro do corpo, física, máquinas): aposta com replay ou passo a passo com zoom e o porquê. Use sempre que um vídeo mostrar como algo funciona."
---

# Demonstrações animadas

Código de exemplo em `projeto/estudio/src/demos/`: `DemoMola` (curiosidade), `DemoSoco` (explicada), `DemoCasimir` (aposta). As cenas por dentro do corpo do Caíque estão em `src/videos/instinto/dentro.ts` e `palcos.ts`.

## Escolher o tipo
| Pergunta | Tipo | Exemplo |
|---|---|---|
| "O que vai acontecer?" (a pessoa erra o palpite) | **De curiosidade** | a mola que fica parada no ar |
| "O que aconteceu ali dentro?" | **Explicada** | o soco que quebra a mão |

## De curiosidade (uns 25 s)
1. Cena já andando, com a pergunta (0 a 2,5 s).
2. Aposta com 3 opções; um personagem aposta errado com o corpo.
3. Segura: escurece, a câmera chega, o som some.
4. Acontece rápido demais para entender.
5. Volta em câmera lenta, com régua parada e um número.
6. O porquê, com a causa virando personagem. Selo "UM JEITO DE IMAGINAR".
7. Piada que nasce da própria física.
8. Pergunta nova, mudando uma coisa só.

## Explicada (uns 30 s)
1. A ação acontece com a pergunta. Volta ao instante e a câmera **entra por um lugar que a pessoa viu**.
2. Passos: **quem** → **a força** → **o que ela faz** → **por que não aguenta** → resultado.
3. Sai pela mesma porta e repete a ação mudando uma coisa só, lado a lado.
4. Termina com uma pergunta que a pessoa já sabe responder.

## Regras
- Um passo = uma frase de até 8 palavras + um movimento. Teste: ler só as frases com "por isso" entre elas.
- A fala e o movimento acontecem no mesmo instante.
- Mesma cor = mesma coisa, do começo ao fim.
- Compare com algo de casa: tendão = mola, freio de mão = músculos brigando, fio encapado = nervo.
- Nome difícil só se ajudar.
- Rótulo perto da peça. Texto e legenda nunca por cima da demonstração.
- Machucado é raio X de papel: sem sangue, e o personagem aparece tratado depois.
- **Som e texto, um de cada vez:** tirar o som e ver se a história se entende; tirar os textos e ver de novo.

## Ciência honesta
- Fato com fonte no roteiro e o limite anotado ("em camundongos", "efeito pequeno", "em atletas").
- Escolher o verbo pelo tamanho da prova: "guarda" em vez de "melhora", "quase sempre" em vez de "sempre".
- Separar fato, crença e ficção. O que aparelho nenhum mede, diga que não mede.
- Ação perigosa no desenho leva aviso na voz E na tela. Exemplo: "na vida real, não reage ao assalto, liga 190".

## Guias com fontes (references/)
`curiosidade.md` · `explicadas.md`
- **Sinalização e cor (16/12/2026):** rótulo de 2–3 palavras com seta, colado ao objeto, em vez de legenda corrida (destacar ajuda muito mais que repetir a narração); valor antes de matiz, saturação máxima só no foco; nunca vermelho × verde como único código (daltonismo, ~8% dos homens). Detalhes: `producao-video-animado/references/edicao-cor-design.md`.
