# Estéticas, culturas, lutas e desenhos (13/12/2026)

Pedido do dono: pesquisar corpos e estéticas (gordo, magro, feio, desarrumado), culturas de vários países, poderes e lutas de outros animes e de desenhos animados, e **pôr tudo nas animações**.

- **O que é fonte:** tem link. **O que é inferência nossa:** está marcado com (inferência).
- **O que a gente copia:** a técnica (ritmo, forma, cor, câmera). **O que não copia:** personagem, roupa-assinatura, símbolo, nome de golpe.
- **No código:** `src/bonecos/estilos.ts` (aparência) e `src/bonecos/poderesMundo.ts` (poderes). Vídeo de teste: composição `EstilosPoderes2D`.

## 1. Como usar

```ts
import { vestir } from "../../bonecos/estilos";
usarAnatomia(true);                       // o estilo só funciona com a anatomia nova
const ze = { ...base, estilo: { peso: 0.8, nariz: "batata", desleixo: { amassado: 1, fios: 0.6 } } };
const ana = vestir(base, "quimono", { cor: "#b5364a", cor2: "#f2c14e" });        // troca a roupa inteira
const dita = vestir(base, "abaya", { chapeu: "hijab", chapeuCor: "#2f7a7a" });
```

| Campo de `estilo` | Opções |
|---|---|
| `peso` | de -1 (bem magro) a 1 (bem gordo); mexe em ombro, cintura, quadril, membros, barriga e papada juntos |
| `forma` | multiplica `sw` ombro, `ww` cintura, `hw` quadril, `lw` grossura, `leg`, `torso`, `arm`, `head` |
| `curvado` | graus para a frente |
| `rosto` | `largo`, `queixo`, `quadrado`, `papada`, `ossudo` |
| `nariz` | batata, largo, fino, adunco, arrebitado, pontudo |
| `orelhas`, `olheiras`, `espinhas`, `verruga`, `dentes` (dentuco, torto, ouro), `palpebra` (lisa, caida, arregalada), `cilios`, `piercing` | detalhes do rosto |
| `pintura` | torcida, urucum, palhaco, gotica |
| `desleixo` | `sujo`, `amassado`, `suor`, `fios` (0 a 1), `remendo`, `rasgado`, `barraTorta`, `moscas` |
| `adorno` | contas, sementes, argolas, flor, medalhao, correntes |
| `ahoge` | fio de cabelo em pé |

**33 roupas:** quimono, hanbok, hanfu, qipao, aodai, sari, kurta, sherwani, thobe, abaya, agbada, dashiki, kente, shuka, poncho, pollera, huipil, charro, gibao, baiana, gaucho, caipira, kilt, terno, punk, gotico, hiphop, grunge, pirata, ninja, samurai, mago, uniforme.

**19 chapéus:** chullo, bombin, sombrero, gaucho, cone, hijab, keffiyeh, gele, kufi, turbanteAlto, coroaFlores, boina, cartola, pirata, mago, faixaTesta, orelhasGato, chifres, gorroFrouxo. Somam-se aos que já existiam (boné, touca, chapéu de couro etc.).

Tudo gira com o corpo (frente, lado e costas). A saia abre para cobrir a perna quando o boneco anda.

## 2. Corpos, rosto e desleixo

- **Corpo = esqueleto × músculo × gordura.** Mexer só na barriga não convence: ombro, pescoço, braço e coxa mudam junto.
- **Forma fala antes do rosto:** círculo parece gentil, quadrado parece firme, triângulo parece perigoso ([Dream Farm](https://dreamfarmstudios.com/blog/shape-language-in-character-design/)).
- **Onde a gordura fica:** na barriga, peito e pescoço ("maçã") ([Wikipedia](https://www.wikipedia.com/wiki/Android_obesity)) ou no quadril e nas coxas ("pera") ([Wikipedia](https://www.wikipedia.org/wiki/Gynoid_fat_distribution)). No código: `peso: 1` ou `peso: 0.5, forma: { hw: 1.2, ww: 0.86 }`.
- **"Feio" que agrada** = assimetria e exagero. Rosto assimétrico fica mais crível e simpático ([NSF](https://par.nsf.gov/servlets/purl/10584344)); exagerar aumenta o apelo ([Springer](https://link.springer.com/chapter/10.1007%2F978-3-030-53294-9_7)). Dê **um** traço forte por pessoa, não cinco.
- **Roupa gasta conta história:** misturar peça velha com nova e envelhecer o tecido ([MovieMaker](https://www.moviemaker.com/an-introduction-to-indie-costume-design/amp/), [Arena Stage](https://blog.arenastage.org/?p=3106)).
- **Escada do desleixo** (inferência): fio solto → amassado → camisa para fora → mancha → rasgo → remendo → moscas. As moscas são piada: use pouco.
- **Cuidado:** gordo, pobre ou feio nunca é a piada. A piada é o que a pessoa faz.

## 3. Culturas

**Regra geral:** roupa tradicional é de festa, trabalho ou ritual. No dia a dia, quase todo mundo veste camiseta e calça. Para dizer de onde alguém é, o lugar, o nome e a fala funcionam melhor do que fantasia (inferência).

### Brasil
- **Cor da pele (Censo 2022):** parda 45,3%, branca 43,5%, preta 10,2%, indígena 0,6%, amarela 0,4% ([IBGE](https://agenciadenoticias.ibge.gov.br/agencia-noticias/2012-agenciade-noticias/noticias/38719-censo-2022-pela-primeira-vez-desde-1991a-maior-parte-da-populacao-do-brasil-se-declara-parda)). Use isso ao sortear figurantes.
- **Povos indígenas:** 391 etnias e 295 línguas, e muita gente mora em cidade ([Agência Gov](https://agenciagov.ebc.com.br/noticias/202510/censo-2022-brasil-tem-391-etnias-e-295-linguas-indigenas)). Não existe "índio genérico".
  - A pintura com jenipapo (preto) e urucum (vermelho) muda de povo para povo e de ocasião para ocasião ([Portal Amazônia](https://portalamazonia.com/cultura/grafismo-indigena-especial/), [Funbio](https://sitehom.funbio.org.br/?p=35418)).
  - No código existe só uma faixa lisa de urucum e um colar de sementes. **Grafismo de verdade só com o povo definido e referência dele.** Cocar não entrou: não é enfeite.
- **Vaqueiro:** o couro é armadura contra a caatinga (gibão, perneira, peitoral, luvas, chapéu) ([UFPA](https://ppgcs.ufpa.br/revistavisagem/edicao_v2_n2/ensaio_fotografico/encourados/02_encourados_texto.pdf)).
- **Baiana:** torço, saia rodada, pano da costa e fios de contas ligados aos orixás ([Revista Calundu](https://periodicos.unb.br/index.php/revistacalundu/article/download/47427/37681/160776), [Iphan](https://www.gov.br/iphan/pt-br/superintendencias/bahia/patrimonio-imaterial)). As cores das contas têm sentido: confira antes de usar num papel importante.
- **Gaúcho:** bombacha, lenço, bota ([Toda Matéria](https://www.todamateria.com.br/cultura-da-regiao-sul/)).

### Ásia e Oriente Médio
- **Quimono:** lado esquerdo sobre o direito. O contrário é só para os mortos ([Wikipedia](https://www.Wikipedia.com/wiki/Kimono)). O código já cruza do jeito certo.
- **Hanbok:** jaqueta curta, saia de cintura alta, gola branca ([Wikipedia](https://Www.Wikipedia.org/wiki/Hanbok)). **Qipao:** justo, gola alta, fecho na diagonal ([Wikipedia](https://www.wikipedia.org/wiki/Qipao)).
- **Sul da Ásia:** sari, salwar kameez, sherwani; o turbante muda de comunidade para comunidade ([WorldAtlas](https://worldatlas.com/society/what-are-examples-of-traditional-indian-clothing.html), [Quartz](https://qz.com/india/331756/memo-to-the-world-not-every-indian-outfit-is-a-sari)).
- **Oriente Médio:** thobe, keffiyeh preso com agal, abaya, hijab ([Illinois](https://csames.illinois.edu/document/28)).
- **Rosto:** varie dentro do mesmo povo. A dobra da pálpebra não é "olho apertado" (no código, `palpebra: "lisa"` mexe só na pálpebra) e a pele não é sempre clara ([Tom Richmond](https://www.tomrichmond.com/sunday-mailbag-caricatures-and-ethnicity/09/10/2016/), [RMCAD](https://www.rmcad.edu/blog/cultural-representation-in-illustration-avoiding-stereotypes-and-celebrating-diversity/)).

### África e Américas
- **África:** agbada, dashiki, kente (Gana), gele (turbante engomado), shuka e contas dos Maasai, que mostram idade e posição ([Wikipedia](https://www.Wikipedia.org/wiki/African_fashion), [Google Arts](https://artsandculture.google.com/story/ggURaG-t_WgykA)). Sempre diga o país: "africano" não é um visual.
- **Povos nativos da América do Norte:** o traje de cerimônia não é fantasia e o cocar é conquistado ([Smithsonian](https://americanindian.si.edu/nk360/informational/cultures-and-clothing)). Não fizemos.
- **Andes:** poncho, chullo, pollera, chapéu-coco ([LLILAS](https://sites.utexas.edu/llilas-benson-magazine/2017/08/28/making-beauty-the-wearing-of-polleras-in-the-andean-altiplano/), [Wikipedia](https://en.wikipedia.org/wiki/Chullo)).

### Tribos e cabelo de anime
- Punk, gótico, emo, streetwear, Y2K ([Sew Guide](https://sewguide.com/fashion-subcultures/), [The Conversation](https://theconversation.com/a-brief-history-of-goth-fashion-from-all-black-to-pastels-214906)).
- **Cabelo como código:** fio em pé = avoado; espetado = esquentado; maria-chiquinha = jovem ([A Little Bit Human](https://alittlebithuman.com/12-anime-hairstyles-and-their-meanings/), [TV Tropes](https://tvtropes.org/pmwiki/pmwiki.php/Main/ShonenHair)).

## 4. Lutas e poderes: o que cada obra ensina e onde está no código

| Obra | Técnica | Nossa versão (`poderesMundo.ts`) |
|---|---|---|
| Demon Slayer | preparo longo → golpe de 1 quadro → pausa longa; uma cor por lutador; faísca dourada ([análise de fã](https://jbsiraudin.github.io/blog/demon-slayer-visual-grammar)); água desenhada à mão ([ANN](https://www.animenewsnetwork.com/feature/2019-08-28/interview-demon-slayer-producer-yuma-takahashi/.149177)) | `corteElemento`: agua, fogo, raio, vento, flor, lua |
| Naruto | corpo deforma no golpe mais forte; poeira dá escala ([SlashFilm](https://www.slashfilm.com/948641/the-naruto-fight-that-changed-animation-history)) | `fumaca` + `gestos` (gestos inventados) |
| Jujutsu Kaisen | cada domínio é um espaço com paleta própria ([SlashFilm](https://slashfilm.com/1038212/some-serious-thought-went-into-animating-jujutsu-kaisens-domain-expansions)) | `dominio`: noite, biblioteca, fundoDoMar, tempo; `faiscaNegra` (atraso de 3 quadros: inferência) |
| One Piece | borracha à moda Tom & Jerry: o mundo estica junto ([SlashFilm](https://www.slashfilm.com/1512473/one-piece-big-power-up-influenced-hanna-barbera-cartoon)) | `bracoBorracha`, `elastico` |
| Bleach | avanços curtíssimos ([Epicstream](https://epicstream.com/article/bleach-tybw-director-kubo-involvement-anime-only-fight-scenes)) | `pressao` (o peso do ar: inferência), `tintaPB` |
| Hunter × Hunter | poder cresce com condição e preço ([CBR](https://www.cbr.com/hunter-x-hunter-nen-questions/)) | `cartaoRegra`: o que faz e quanto custa |
| JoJo | pose de estátua, som escrito, cor que troca ([ANN](https://www.animenewsnetwork.com/feature/2019-07-31/celebrating-the-art-and-fashion-of-jojo-bizarre-adventure/.149560)) | `somEscrito` em português |
| Mob Psycho | quadro de impacto, entulho em cubos ([Sakugablog](https://blog.sakugabooru.com/2016/08/30/mob-psycho-100-episode-8/)) | `cubos`, `tintaPB` |
| Attack on Titan | soco = braço atrás, cabeça vira, corpo inteiro vai ([ANN](https://animenewsnetwork.com/interest/2018-03-06/behind-the-action-animation-of-kabaneri-of-the-iron-fortress-and-attack-on-titan/.128546)) | golpes de `luta.ts` |
| Fire Force | fogo diferente a cada vez ([Full Frontal](https://fullfrontal.moe/fire-force-animation-review-episode-1/)) | `seed` em todos os efeitos |
| Solo Leveling | exército = silhueta escura com poucas linhas ([VFX Voice](https://vfxvoice.com/?p=13145822)) | `sombraViva`, `pocaSombra` |

### Desenhos animados
| Obra | Técnica | No código |
|---|---|---|
| Avatar | água = Tai Chi, terra = Hung Gar (base baixa), fogo = Shaolin do Norte, ar = Baguazhang (círculos) ([ScreenRant](https://screenrant.com/avatar-last-airbender-beding-powers-martial-arts-inspiration/)) | `muroPedra`, `jatoVivo` + uma base de corpo para cada |
| Homem-Aranha no Aranhaverso | pose a cada 2 quadros, pontinhos de impressão, cor fora do lugar ([AWN](https://www.awn.com/animationworld/creating-stylized-universe-sonys-spider-man-spider-verse)) | `reticulaGibi`, `foraDeRegistro` |
| Tex Avery, Tom & Jerry | susto: olho infla, queixo cai ([Cartoon Brew](https://www.cartoonbrew.com/classic/a-thrilling-tour-through-the-history-of-wild-takes-in-animation-243744.html)) | `espanto` |
| Samurai Jack, Primal | silêncio, espera, tela dividida ([Animation Obsessive](https://animationobsessive.substack.com/p/the-visual-world-of-samurai-jack)) | `telaDividida` |
| Ren & Stimpy, Bob Esponja | close feio e detalhado de repente ([Austin Kleon](https://austinkleon.com/2020/12/29/the-art-of-the-gross-up/)) | close + `estilo` com rosto exagerado |
| Arcane | cada lutador tem um jeito só dele ([VFX Voice](https://vfxvoice.com/riot-games-and-fortiche-get-revolutionary-with-arcane-season-2/)) | uma base por personagem |
| Turma da Mônica | um traço forte por personagem (inferência) | `estilo` com um exagero só |

## 5. Receita de uma luta boa
1. **Cada lado tem uma cor, uma base e uma regra.** Sem som, dá para saber quem é quem.
2. **Preparo longo, golpe curto, pausa longa.** 8 a 20 quadros, 1 a 2, 6 a 12.
3. **Poder tem preço.** Mostre o custo antes da virada; luta vira quebra-cabeça.
4. **Um efeito grande por golpe.** Se tudo brilha, nada pesa.
5. **Quadro preto e branco:** 1 a 2 quadros, no golpe mais forte, nunca piscando em sequência (por causa da fotossensibilidade).
6. **Pausa antes do maior golpe:** silêncio, close, tela dividida.

## 6. O que não achei (não inventar)
- Fontes boas sobre a animação de Fullmetal Alchemist, Hajime no Ippo, Chainsaw Man, Black Clover, Invencível e Irmão do Jorel.
- A explicação técnica do "relâmpago negro" de Jujutsu: a página não abriu. O nosso atraso é inferência.
- Detalhe de charro, huipil, ao dai, kilt e sherwani: foram desenhados por conhecimento geral. **Confira com foto antes de usar num papel importante.**
- O sentido de cada cocar. Por isso ele não está no kit.
