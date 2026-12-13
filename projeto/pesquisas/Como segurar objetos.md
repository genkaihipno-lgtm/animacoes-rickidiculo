# Como segurar objetos (e pescoço, mulheres e o outro braço)

Pesquisa de 13/12/2026, pedida pelo dono. Vale para o boneco 2D com a anatomia ligada (`usarAnatomia(true)`). Vídeos antigos continuam iguais.

## 1. Cada objeto tem a sua pegada

A mão humana usa poucos tipos de pegada, que os estudos organizam em uma tabela de 33 ([Feix](https://ieeexplore.ieee.org/document/7243327)). Para animar, bastam estes grupos:

| Pegada | Como é | Objetos |
|---|---|---|
| Cilindro | Dedos de um lado, polegar do outro | copo, garrafa, guarda-chuva, vassoura, microfone |
| Gancho | Dedos dobrados, o peso pendura | sacola, alça da xícara |
| Pinça de ponta | Só polegar e indicador | moeda |
| Pinça lateral | Polegar contra o lado do indicador | chaves |
| Tripé | Polegar, indicador e médio | caneta |
| Apoio na palma | O objeto descansa, os dedos só seguram a borda | celular, livro, pão |
| Duas mãos | Uma de cada lado, ou uma acima da outra | controle, livro, folha, vassoura |

### Postura de cada um

| Objeto | Mão | Braço |
|---|---|---|
| Xícara | Dois dedos na alça, polegar em cima | Cotovelo a 90°, perto do corpo |
| Copo | Em volta, no meio | Cotovelo a 90° |
| Garrafa | Em volta, perto do ombro da garrafa | Cotovelo a 90° |
| Celular | Base na palma, polegar livre na tela | Na altura do peito, tela para o rosto |
| Livro aberto | Lombada apoiada por baixo, polegar na dobra | As duas mãos, na altura do peito |
| Sacola | Dedos em gancho na alça | Braço reto para baixo, sem dobrar |
| Chaves | Entre o polegar e o lado do indicador | Cotovelo a 90° |
| Caneta | Três dedos, perto da ponta | Cotovelo a 90° |
| Microfone | Meio do cabo, longe da tela | Antebraço para cima, tela perto da boca |
| Folha | Borda entre o polegar e os dedos esticados | As duas mãos, à frente |
| Pão | Por baixo e em volta | Perto da boca |
| Moeda | Só polegar e indicador, mostrando a face | Antebraço levantado |
| Guarda-chuva | Cabo na altura do peito | Cabo de pé, pano em cima da cabeça |
| Controle | Uma mão em cada ponta, polegares em cima | As duas mãos, na altura da barriga |
| Lupa | Cabo na mão, indicador esticado | Lente na altura do olho |
| Vassoura | Uma mão perto da ponta, a outra uns 40 cm abaixo | Corpo reto, vassoura inclinada |

A tabela vive em `projeto/estudio/src/bonecos/pegadas.ts`. Objeto novo entra lá antes de aparecer num vídeo.

## 2. Pegar e colocar

1. **Olhar** para o objeto. A cabeça sai antes da mão.
2. **Alcançar** em arco, nunca em linha reta. A mão abre mais do que o objeto, e o máximo fica entre 60% e 80% do caminho.
3. **Encostar e fechar** os dedos. O objeto só se move depois disso.
4. **Levantar.** O corpo compensa o peso: coisa pesada sai mais devagar e inclina o corpo.
5. **Colocar:** olhar o lugar, descer freando, encostar o objeto, abrir os dedos e só então tirar a mão.

A pessoa já pega pensando em como vai largar: ela escolhe a pegada que termina confortável.

No código: `pegarColocar(f, { prop, de, para, segura, peso })`, em `pegar.ts`. O alcance vai de y 330 a 730. Para pegar algo do chão, primeiro use a ação de abaixar.

## 3. Pescoço reto

- O pescoço nasce dentro da gola e entra por trás do queixo. Ele nunca é uma peça solta entre os dois.
- De frente: reto, centrado e mais estreito que a cabeça.
- De lado: uma inclinação leve para a frente, e a cabeça fica em cima do tronco, não adiante dele.

## 4. Mulheres

- **Rosto:** olhos um pouco maiores, cílios, sobrancelha mais fina e arqueada, lábios com cor e queixo mais suave.
- **Corpo:** ombro mais estreito, cintura marcada, quadril mais largo e seios.
- **Roupa sobre os seios:** o tecido sai do ombro, passa pela parte mais cheia e cai. De frente aparece só por sombra e dobras. De lado, pela curva da silhueta.
- **Regra fixa:** seios só em personagem adulta, sempre vestida e com proporção comum. Menina e adolescente usam só o rosto (`mulher: "jovem"`).
- **Ligar:** `mulher: "adulta"` ou `mulher: "jovem"` na aparência do personagem.

## 5. O outro braço, de lado

- Sem transparência e sem o braço atravessar o corpo.
- Os ombros giram junto com o corpo. O braço de longe sai da frente do peito, e o de perto cai ao lado do corpo.
- Os dois braços em descanso ficam em ângulos diferentes, para a silhueta mostrar duas mãos.
- O braço de longe é um pouco mais escuro e mais curto, e o tronco cobre o começo dele.
- **Conferência:** pintar o boneco de preto na cabeça. Se as duas mãos aparecem no contorno, está certo.

## 6. Limites que sabemos

- Armas usam o desenho de mão antigo.
- O rosto dos homens não mudou.
- A mesa, o balcão e o carro precisam estar na altura certa. O boneco não dobra o joelho sozinho para alcançar.
- A pegada da moeda foi deduzida da pinça de ponta. Não achei fonte só sobre moeda.

## Fontes

- Pegadas: [Feix e outros](https://www.eng.yale.edu/grablab/pubs/Feix_THMS2016.pdf), [OT Toolbox](https://www.theottoolbox.com/grasp-patterns/), [Alberta Health](https://myhealth.alberta.ca/Topic/Pediatric-Rehabilitation/Pages/grasp-patterns.aspx)
- Xícara: [Ceramic Arts Network](https://ceramicartsnetwork.org/ceramics-monthly/ceramics-monthly-article/handle-dynamics). Microfone: [Shure](https://shure.com/en-us/insights/audio-techniques-even-three-year-olds-can-perfect-part-one). Celular: [UXmatters](https://uxmatters.com/mt/archives/2013/02/how-do-users-really-hold-mobile-devices.php). Vassoura: [Hunker](https://www.hunker.com/12001866/how-to-sweep-with-a-broom). Livro: [NCSU](https://www.lib.ncsu.edu/news/special-collections/how-open-book)
- Movimento da mão: [PMC3566380](https://pmc.ncbi.nlm.nih.gov/articles/PMC3566380), [Springer](https://link.springer.com/article/10.1007/s00221-022-06359-x), [conforto no fim, PMC4265983](https://pmc.ncbi.nlm.nih.gov/articles/PMC4265983). Peso: [Animation Mentor](https://www.animationmentor.com/?p=89314)
- Pescoço: [Proko](https://www.proko.com/course-lesson/how-to-draw-neck-muscles-form/notes), [Dessindigo](https://dessindigo.com/en/blog/drawing-tutorial/how-draw-neck)
- Mulheres: [PMC10480910](https://pmc.ncbi.nlm.nih.gov/articles/PMC10480910), [Tuts+](https://design.tutsplus.com/articles/the-differences-between-male-and-female-portraits--vector-14954), [Dummies](https://www.dummies.com/article/how-to-draw-a-basic-shirt-on-your-fashion-figures-171454)
- Braço de longe: [Tuts+](https://design.tutsplus.com/tutorials/animation-for-beginners-how-to-animate-a-character-walking--cms-25536)
