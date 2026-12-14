# Coordenação motora e figurantes

Pesquisa de 13/12/2026, pedida pelo dono. Vale para o boneco 2D com a anatomia ligada (`usarAnatomia(true)`). Vídeos antigos continuam iguais.

## 1. Como o corpo de verdade se mexe

| O que os estudos mostram | Como está no boneco |
|---|---|
| A mão vai quase reta e a velocidade é um "sino": sai devagar, corre no meio e chega devagar ([estudo](https://pmc.ncbi.nlm.nih.gov/articles/PMC6758108), [Todorov](https://homes.cs.washington.edu/%7Etodorov/papers/TodorovJNeurophys98.pdf)) | Curva `sino` em todo movimento |
| O olho chega ao objeto cerca de 0,5 a 1 segundo antes da mão agir ([Land](https://www.cis.rit.edu/pelz/scanpaths/papers/eye-movements-every-day-life-land-2006.pdf)) | Olhos saltam primeiro. No desenho a antecedência é menor (cerca de 0,2 s), porque o vídeo é curto |
| A ordem é olho, cabeça e braço ([estudo](https://pmc.ncbi.nlm.nih.gov/articles/PMC2744857)) | A cabeça gira sozinha (`giroCab`), antes do corpo |
| Tronco e pernas se preparam antes do braço, e mais ainda com peso ([estudo](https://pmc.ncbi.nlm.nih.gov/articles/PMC4626333), [outro](https://pmc.ncbi.nlm.nih.gov/articles/PMC3377909)) | O tronco vai um tiquinho para o lado contrário antes de a mão sair |
| O ombro chega ao máximo antes do cotovelo, e o cotovelo antes do punho ([capítulo](https://www.taylorfrancis.com/books/9780080519272/chapters/10.4324/9780080519272-35)) | Cada junta começa um pouco depois da anterior |

No fim, o braço passa um pouquinho do ponto e volta. O outro braço abre para equilibrar.

## 2. Figurantes

- Quem está parado mexe o tempo todo: respira, troca o peso de perna e volta de um incômodo rápido ([estudo do CDC](https://stacks.cdc.gov/view/cdc/224976/cdc_224976_DS1.pdf)).
- Encostar no rosto é muito comum: cerca de 23 vezes por hora em estudantes ([estudo](https://pubmed.ncbi.nlm.nih.gov/25637115/)) e 50 por hora na média de vários estudos ([revisão](https://pmc.ncbi.nlm.nih.gov/articles/PMC7350942)). No vídeo é bem mais frequente, de propósito: é exagero de desenho.
- Figurante faz ação pequena, não rouba a cena, e nunca dois fazem a mesma coisa no mesmo quadro ([CG-Wire](https://blog.cg-wire.com/background-characters-animation), [Animation Mentor](https://animationmentor.com/?p=39159)).

Não achei estudo sobre o jeito de coçar, de cutucar o nariz, nem sobre o atraso de reação numa plateia. Esses tempos são escolha minha, ajustada no olho.

### Receita de uma reação
Olha para o lado do barulho, muda a cara, faz o gesto, segura, volta a olhar e relaxa. Cada pessoa começa de 4 a 25 quadros depois do acontecimento.

## 3. Como usar

```ts
// personagem principal: poses em sequência, com tudo coordenado
coordenar(BASE, [{ f: 10, pose: pose("acenando"), olhar: [0.5, 0] }, { f: 60, pose: {} }], quadro);
// andar sem parecer robô, com freada
andarSolto(distancia, "normal", 1, { forca, acel });
// figurante que se vira sozinho
figurante(quadro, { seed: 3, jeito: "nervoso", apertado: true, eventos: [{ f: 90, tipo: "susto", x: 1 }] });
```

- **9 jeitos:** comum, nervoso, entediado, impaciente, coceira, distraido, sonolento, alergico, vaidoso.
- **19 tiques:** em `TIQUES` (coçar cabeça, braço, pescoço, barriga, nariz e olho, cutucar o nariz, bocejar, espirrar, olhar a hora...).
- **8 reações:** susto, graca, nojo, medo, comemora, curiosidade, pena, duvida.
- `apertado: true` quando há gente dos lados: tira os gestos de braço aberto, para ninguém atravessar o vizinho.
- `roteiro: [[30, "espirrar"]]` manda fazer um tique na hora certa.
- Cada figurante precisa de uma `seed` diferente, em número inteiro.
- `{ em: "nariz", ponta: 74 }` em `maoR`/`maoL`: quem encosta é a ponta do dedo, não o punho.

## 4. Nada atravessa
- **Cabelo** (`cabelo3d.ts`): cada cacho tem um lugar na cabeça, e gira com ela. As frentes "anime" ainda são o desenho antigo.
- **Objeto:** de costas, some atrás do tronco. O braço de trás balança por trás da roupa. O guarda-chuva passa por cima do cabelo.
- **Cena:** a biblioteca não conhece a mesa nem o móvel. Ao levantar o braço perto de um, usar o outro braço. Sempre conferir quadro a quadro.

Teste: composição `Coordenacao2D`. Para olhar tique por tique: estúdio de poses, menu "Pose ou movimento".
