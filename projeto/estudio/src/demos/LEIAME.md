# Biblioteca de demonstrações (`src/demos/`)

Serve para as cenas em que um personagem mostra a ciência (ex.: o Davi e as duas placas de metal do efeito Casimir).
A base é a pesquisa em `reports/Demonstrações científicas em animação.md`.

## O molde de toda demonstração (15 a 25 s)
1. **Aposta** (1,5-4 s): pergunta na tela com as opções 1, 2 e 3 e um anel de contagem (`<Pergunta>`). Fazer o público prever antes é o que mais ensina (Crouch e Mazur, 2004).
   O ideal é um personagem dizer em voz alta o palpite errado que a maioria tem.
2. **Montagem** (1,5-5 s): a câmera orbita o aparelho. Rótulos curtos com linha (`<Rotulo>`) acendem na palavra da narração.
3. **Tensão** (0,6-2 s): holofote escurecendo o resto (`<Holofote>`), câmera se aproximando e um silêncio de 0,3-0,8 s.
4. **Resultado** (0,8-2,5 s): estalo, tremor (`tremor`), clarão (`<Impacto>`), a opção certa fica verde e o personagem reage (0,7-1,5 s).
   O resultado fica 1,5-2,5 s na tela, sem corte.
5. **Replay** (1,5-4 s): câmera lenta com selo `<CameraLenta>`, lupa (`<Lupa>`) mostrando o que é pequeno e um contador (`<Contador>`, com `log` para nm, µm e km).
6. **Explicação** (2-5 s): uma frase só, com setas 3D (`seta3d`) e um medidor ou gráfico (`<Medidor>`, `<Grafico>`, `<Termometro>`, `<Escala>`).
   Use o selo "UM JEITO DE IMAGINAR" quando a imagem for uma analogia.

`roteiroDemo(f0, { aposta: 3, ... })` gera os quadros de cada fase, e `trechoDe(R, "replay")` devolve `{a, b}`.

## Arquivos
- `tempo.ts`: fases (`DURACAO`, `roteiroDemo`) e, para entrar e sair, `aparece` e `pula`.
  O tempo da cena vem de `tempoCena` (câmera lenta, congelar, rampa) e `replay` (volta um trecho em câmera lenta). `tremor` e `rnd` têm semente fixa.
- `Hud.tsx`: camada 2D em SVG para 1080×1920 com `Lupa`, `Rotulo`, `Seta`, `Contador`, `Medidor`, `Termometro`, `Grafico`, `Pergunta`, `Holofote`, `Selo`, `CameraLenta`, `Escala` e `Impacto`.
  Os textos ficam presos na zona segura (`ZONA`, de 10% a 62% da altura).
- `efeitos3d.ts`: efeitos three.js. Tem material que brilha com o bloom (`materialBrilho`, cor acima de 1 e `toneMapped: false`) e `halo`.
  Também tem `particulas` (nuvem, fluxo, explosão, surgir, calor; a posição vem da fórmula no shader, então cada quadro só depende do número dele) e fitas para ondas e raios.
  Completam o arquivo os geradores `pontosOndaPresa`, `pontosOndaLivre` e `pontosRaio`, mais `seta3d` e `paraTela` (ponto 3D para pixel, para prender rótulos 2D no 3D).
- `DemoSoco.tsx` + `socoCena.ts`: **modelo da demonstração explicada** (13/12/2026), com a receita de `projeto/pesquisas/Demonstrações explicadas passo a passo.md`.
  Soco na parede, raio X da mão, osso entortando e quebrando (composição `DemoSoco`, 30 s; `DemoSocoRascunho` é sem o fundo). Os tempos de cada passo ficam em `S`; `maoRaioX(g, { dobra, quebra, forca, raio, foco }, f)` pode ser reaproveitada.
- `DemoMola.tsx` + `molaCena.ts`: **modelo da demonstração de curiosidade** (13/12/2026), com as receitas de `projeto/pesquisas/Demonstrações que despertam curiosidade.md`.
  A mola que fica parada no ar, no campinho do Ivou, com física, câmera, bonecos e lupa saindo da mesma conta (composição `DemoMola`, 26 s; `DemoMolaRascunho` é sem o fundo, ~2 min).
  Para prender objeto na mão: as juntas do `paperHuman` vêm antes da redução `PAPER_K`; a função `boneco` de `molaCena.ts` já corrige.
- `DemoCasimir.tsx`: cena de teste com tudo junto (composição `DemoCasimir`, 16 s).

## Regras
- Nada de `Math.random` nem física que acumula quadro a quadro: tudo é função do quadro (o Remotion renderiza fora de ordem).
- Texto nunca por cima da demonstração. No replay, a câmera olha mais alto para a cena descer e o alto ficar livre para a lupa e o contador.
- Os rótulos das opções são 1, 2 e 3, nunca "lado A/B".
- Bloom só no que deve brilhar: `luminanceThreshold: 1` e os materiais de `materialBrilho`.
- Física honesta: se a imagem é uma analogia (as ondas do vácuo no Casimir), use o selo "UM JEITO DE IMAGINAR". Número real e datado ganha selo próprio ("MEDIDO EM 1997").
- Som (na mixagem): subida → silêncio → "ding" (acertou) ou trombone (falhou). Um efeito por batida, nunca por cima da fala.

## Renderizar
```
npx remotion still src/index.ts DemoCasimir out/demos/c.png --frame=230
npx remotion render src/index.ts DemoCasimir out/demos/demo_casimir.mp4 --crf=20
```
