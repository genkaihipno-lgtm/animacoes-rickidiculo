# Anatomia e lutas do anime (ref6)

Estudo de 13/12/2026 sobre o vídeo que o dono mandou (a luta final de Dragon Ball Super, 27 min, 24 quadros por segundo, 38.998 quadros).

**Como foi estudado:**
- O computador mediu todos os 38.998 quadros: quanto a imagem muda, para onde a câmera anda e quanto a luz pisca.
- No olho: 541 quadros espalhados pelo vídeo (um a cada 3 s), 24 quadros grandes de mãos e corpos, e 6 trechos de 2,5 s vistos quadro a quadro (360 quadros).
- Ou seja, nem todos os quadros foram vistos no olho.

**Regra de uso:** levamos a técnica (tempo, câmera, anatomia, camadas de luz). Nunca copiar personagem, golpe com nome, símbolo ou desenho da série. Os quadros do vídeo não vão para o GitHub.

## 1. Anatomia: por que não parece boneco

| O que o anime faz | Como ficou no nosso código (`corpo25.ts`) |
|---|---|
| Braço, punho e mão são **uma forma só**, com um contorno só | Cada membro é uma massa contínua (corrente de bolas com a grossura do músculo); o contorno do membro inteiro é desenhado primeiro |
| A grossura muda: ombro largo, antebraço mais grosso logo abaixo do cotovelo, punho fino, mão larga | Cada ponto do braço e da perna tem o próprio raio |
| A linha some na junta e só aparece na dobra | O traço da emenda desaparece aos poucos; dobra só com a junta bem fechada |
| O ombro sobe e avança junto com o braço | A clavícula acompanha a mão (`esqueleto(P, chao, look.anat)`) |
| O punho fechado é um bloco, com o polegar atravessado | Mão com palma, dedos de 3 partes e polegar; o pulso dobra (`lQuebra` / `rQuebra`, em graus) |
| Sombra chapada de borda dura, só do lado contrário da luz | Dois tons (`sombraAnime`), e a luz continua de um lado da junta para o outro |
| Pescoço nasce do trapézio; peito, cintura e barriga aparecem por baixo do pano | `pescocoAnat` e `troncoAnat`, com dobras em forma de cunha |

**Ligar num personagem:** `anat: { musculo: 0.5 }` no visual dele (`fem: true` para corpo feminino). Sem `anat`, o boneco sai como era antes.

## 2. Ritmo da luta (medido)

| | Luta | Conversa |
|---|---|---|
| Duração típica do plano | 0,58 a 0,90 s | 2,04 s |
| Câmera andando | 23 a 35% dos quadros | 8% |
| Clarões a cada 10 s | 5 a 17 | 0,7 |

- A câmera anda de 1,4 a 2,5% da largura por quadro, com picos de 4 a 11%.
- Na luta quase não existe quadro morto: quando o corpo para, a aura, a poeira ou a câmera continuam.

## 3. Receitas

**Chuva de socos:** cada pose dura 1 ou 2 quadros, sem passagem entre elas. São poucas poses, repetidas fora de ordem. A câmera fica parada nos olhos de quem bate, com o braço enorme na frente. Termina com uma parada de uns 16 quadros quando o soco é segurado.

**Impacto, em ordem:**
1. contato: clarão e lanças finas (2 quadros)
2. raios em zigue-zague (2 quadros)
3. arcos gigantes que abrem para fora da tela (4 a 6 quadros)
4. poeira em lâminas, que cresce por uns 20 quadros

Durante tudo isso os dois corpos ficam **parados na pose do golpe** por 14 a 20 quadros. É essa parada que dá peso.

**Câmera do golpe:** recua devagar enquanto o corpo enrola (uns 25 quadros); o ataque dura 1 ou 2 quadros; no contato a câmera é jogada para trás em uns 6 quadros e treme.

**Investida:** o personagem cresce até a câmera em uns 18 quadros, primeiro o punho; corte seco para o olho por 5 quadros; corte para o plano aberto no impacto.

**Aura, de trás para a frente:** halo largo e macio, línguas de chama que nascem no corpo e sobem, fio branco colado na silhueta, gotinhas subindo na frente. Tudo é redesenhado a cada 2 quadros. O corpo clareia e o cenário escurece e puxa para a cor da aura. Cor fria para um lutador e quente para o outro deixa claro quem é quem.

## 4. Onde está no kit

- `src/bonecos/corpo25.ts`: anatomia.
- `src/bonecos/kiAnime.ts`: `aura`, `banho`, `gotas`, `impactoRaios`, `laminasPoeira`, `tunel`, com as cores `AURA_PRATA` e `AURA_FOGO`.
- `src/bonecos/lutaAnimeCena.ts`: exemplo completo de 8 s. Tem `maoEm`, que encosta a mão num ponto do mundo (palma no punho, punho na barriga).
- Opção `soBracos` do `boneco25`: câmera nos olhos de quem bate.
- Composições: `LutaAnime25` (vídeo), `LutaAnimeMovimento` (quadros seguidos, para revisar) e `Anatomia25` (antes e depois).

## 5. Cuidados

- O boneco 2.5D continua sendo só para cenas de luta e para o vídeo do Caíque, que foi pedido assim.
- Borrar a tela inteira em cada quadro trava o render: o halo é feito em 1/6 do tamanho.
- Clarões fortes: no máximo 3 por segundo e nunca vermelho saturado, por causa de quem tem epilepsia fotossensível.
- Sem sangue.

## 6. A mesma anatomia no boneco 2D (13/12/2026)

Pedido do dono: "Faça o mesmo nos personagens 2D também, principalmente em questão de ANATOMIA!"

- **Onde:** `src/bonecos/corpo2d.ts`. Reaproveita os músculos, as mãos e os pés do `corpo25.ts`, então o personagem tem o mesmo corpo na conversa (2D) e na luta (2.5D).
- **Como ligar:** `usarAnatomia(true)` (de `paper.ts`) uma vez no componente do vídeo. Todos os bonecos ganham o corpo novo, com o músculo certo para idade e tipo físico. Para ajustar um só: `anat: { musculo: 0.5, fem: true }` ou `comAnatomia(look)`.
- **Vídeo novo usa sempre.** Vídeo antigo não liga e continua idêntico (conferido pixel por pixel). Para refazer a parte 5 do Ivou com ela: `--props` com `{"anat":true}`.
- **O que muda:** braço, pulso, mão e dedos numa forma só; palma e costas da mão conforme o gesto; ombro dentro da manga; pescoço saindo da gola; cintura e peito; joelho, panturrilha e tornozelo; barriga que se funde com a camisa; saia que cobre as coxas quando a pessoa senta; contorno da cor da peça e sombra de corte seco.
- **Pulso:** `pulsoL`/`pulsoR` na pose dobram a mão (-86 = palma em pé, de quem empurra).
- **Conferir:** composição `Anatomia2D` (antes em cima, depois embaixo), com `{"quem":"ivou","tela":"corpo"}`. Telas: `corpo`, `maos`, `roupas`, `anda`.

**Erro antigo corrigido:** o boneco é desenhado 14% menor (`PAPER_K`), mas `acoesPlus.ts` informava as juntas no tamanho cheio. A caixa ficava longe da mão. Agora as juntas saem no tamanho certo e a ponta da mão (`juntas.ponta`) muda com a mão aberta, fechada ou em pé. A revisão automática não pegava porque media com a mesma régua errada: **conferir contato também no olho, com zoom**.

## 7. Olhos, braços, mãos com objeto e visão de todos os lados no 2D (13/12/2026)

Pedido do dono: braços que não se moviam certo, mãos que não pegavam os objetos, personagens sempre de lado e "um olho maior que o outro". Vale com a anatomia ligada (`usarAnatomia(true)`); vídeo antigo continua idêntico.

- **Rosto:** nunca vira perfil completo. O corpo gira, mas o rosto fica em 3/4, com os dois olhos do mesmo tamanho. A orelha de perto anda para o meio da cabeça, a de longe some, e a franja nunca cai por cima do olho.
- **Corpo inteiro:** em pose comum (só ângulos), `turn: 1` vira 3/4 sozinho. Quer de lado de verdade? `perfil: true`.
- **De costas:** `turn` agora vai até ±2. 0 = frente, ±1 = de lado, ±2 = de costas (nuca, gola, mochila, pés e braços trocados).
- **Braço:** a mão vai ao ponto que a pose pede, e o cotovelo é achado em 3D (para baixo, para fora e um pouco para trás). Não dobra mais ao contrário (`bracoNatural` em `corpo2d.ts`).
- **Objeto:** primeiro o objeto, depois a mão por cima, com os dedos em volta (hoje em `pegadas.ts`; ver a seção 8). Copo, celular, livro etc. ficam da altura do cotovelo para cima, nunca com o braço caído. Armas seguem o desenho próprio.
- **Conferir:** `projeto/estudio-de-poses/` (página para girar qualquer personagem, com 15 poses, 14 movimentos e 10 objetos), composição `Volta2D` e telas `rosto`, `gestos` e `volta` da `Anatomia2D`. **Antes de usar uma pose nova num vídeo, girar o boneco e olhar de todos os lados.**

## 8. Pescoço reto, pegadas, mulheres e o outro braço (13/12/2026)

Guia completo em `Como segurar objetos.md`. Cada objeto tem pegada e postura próprias (`pegadas.ts`), pegar e colocar seguem uma ordem (`pegar.ts`), personagem mulher usa `mulher: "adulta"` ou `"jovem"`, e de lado os dois braços aparecem. Teste: composição `Pegar2D`.
