---
name: "bonecos-lutas-e-poderes"
description: "Anima bonecos de papel 2D e 2.5D por código (canvas + three.js + Remotion): anatomia, mãos que seguram objetos, coordenação, figurantes, roupas e corpos, lutas a 60 quadros, poderes, aura e câmera de luta. Use em toda cena com personagem, luta, poder ou gente de fundo."
---

# Bonecos, lutas e poderes

O código pronto fica em `projeto/estudio/src/bonecos/` (leia o `LEIAME.md` de lá). Procure ali antes de escrever código novo. Guias com fontes: `references/` desta skill.

## 1. Qual boneco usar
| Cena | Boneco | Funções |
|---|---|---|
| Dia a dia, conversa, demonstração | **2D** (papel recortado) | `paperHuman`, `coordenar`, `figurante` |
| Luta, golpe, objeto vindo para a câmera | **2.5D** (esqueleto 3D desenhado como papel) | `boneco25`, `lutador25`, `fluido25`, `figurante25` |

Os dois ficam no mesmo mundo 3D, desenhados com a **mesma câmera** do three.js. O mesmo personagem usa o 2D no dia a dia e `look25(look)` na luta.

## 2. Ligar em todo vídeo novo
1. `usarAnatomia(true)` (de `videos/microondas/paper.ts`), uma vez. Dá corpo contínuo, mãos com dedos, pescoço no lugar e olhos iguais. Vídeo antigo fica sem, para não mudar.
2. Composição a **60 quadros por segundo**. A ação conta em `q` (30 por segundo, com casas decimais): `const q = emQ(frame)`.
3. Tudo é função do quadro. Nunca `Math.random`, nunca estado guardado entre quadros: o render sai em blocos e fora de ordem. Sorteio sempre com semente.

## 3. Corpo e mãos
- `turn`: 0 frente, ±1 de lado (sai em 3/4), ±2 de costas. Perfil de verdade: `perfil: true`. Os dois olhos têm sempre o mesmo tamanho.
- **Objeto na mão:** `propR: "xicara"` já dá pegada e postura certas (`pegadas.ts`, 16 objetos). Objeto novo entra nessa tabela primeiro.
- **Pegar e largar:** `pegarColocar(f, { prop, de, para, segura, peso })`. Ordem: olha, alcança em arco, fecha os dedos, levanta, solta. Do chão não alcança: abaixar antes.
- **Objeto nunca em posição fixa.** Ele vai no ponto medido da mão ou do pé (`aderecos.ts`, `medirAcao`). O que vai ser pego espera onde a mão VAI estar.
- **Mão num ponto do corpo:** `maoR: { em: "queixo" }` com `maoRk: 1`. Com a ponta do dedo: `ponta: 74`.
- **Pose:** `lift` positivo desce o corpo. Sentado no chão de pernas cruzadas: `sentado: 1` com `cruzado` e `lift` negativo até a sola encostar; confira na foto, porque o sinal engana.
- **Personagem mulher:** `mulher: "adulta"` ou `"jovem"`. Criança e adolescente usam só o rosto, nunca corpo adulto.

## 4. Movimento que parece vivo
- **Ordem do corpo:** olho → cabeça → tronco → ombro → cotovelo → mão. `coordenar(base, [{ f, pose, olhar }], q)` faz isso sozinho.
- **Preparar, agir, passar do ponto, acomodar.** Uma pose por plano deixa o boneco morto: de 4 a 12 poses por plano.
- **Perna acompanha o tronco.** Quem empurra, anda. `andarSolto` e `passadaTravada` não deixam o pé escorregar.
- **Figurantes:** `figurante(q, { seed, jeito, eventos, apertado })`. Cada um com `seed` e jeito próprios. Evento (susto, graça...) atinge todos com atraso diferente. `apertado: true` em fila e plateia.

## 5. Corpos, roupas e culturas
- `estilo: { peso, nariz, rosto, desleixo }` e `vestir(look, "quimono")`: 33 roupas. Um traço forte por pessoa.
- A piada é o que a pessoa faz, nunca ser gorda, pobre ou feia. Símbolo sagrado não é enfeite. Diga o país, não "africano" ou "asiático". Confira com foto a roupa que tiver papel importante.

## 6. Receita de luta
1. **Cada lado tem cor, base e regra própria.** Sem som, dá para saber quem é quem.
2. **Partitura única:** `emTempo("nome", [[0, guarda()], [10, jab(), 40], [20, direto(), 60]])`. Um golpe nasce de onde o outro terminou. Em 5 s, de 5 a 8 ações.
3. **Os dois agem o tempo todo.** Quem não ataca esquiva, defende ou prepara.
4. **Desenho:** `lutador` (2D) ou `lutador25` (2.5D): molas, respiração, rastro e arma presa.
5. **Encostar de verdade:** `acertar` / `acertar25` acha o quadro mais esticado, ajusta a distância e devolve o ponto do contato. Estrela, tremor e reação nascem nesse ponto.
6. **Peso = câmera lenta, não congelar:** `tempoGolpe(q, [{ f, dur, vel }])` derruba o tempo para 7% a 40% e volta em curva.
7. **Ritmo:** preparo de 8 a 20 q, golpe de 1 a 2 q, pausa de 6 a 12 q. Silêncio antes do maior golpe.
8. **Câmera:** curva que não para (`curva`), tranco na direção do golpe, diagonal de 30 a 55 graus em tela vertical. Quem é lançado é seguido.
9. **Impacto, em ordem:** clarão (2 q) → raios em zigue-zague (2 q) → arcos que saem da tela (4 a 6 q) → poeira (20 q).
10. Nunca `passo: 2` nem quadro parado. Meta medida: **menos de 5% de quadros parados**.

## 7. Poderes
- **Aura** (`kiAnime.ts`), de trás para a frente: halo, línguas de chama, fio branco na silhueta, gotas subindo (`aura`, `banho`, `gotas`). O cenário escurece junto.
- **Elementos** (`poderesMundo.ts`): `fitaElemento` + `caminho` fazem água ou fogo seguir a ponta real da arma ou do punho. Há também `dominio`, `cubos`, `muroPedra`, `jatoVivo`, `somEscrito`, `telaDividida`, `cartaoRegra`.
- **Ficção científica** (`efeitosScifi.ts`): escudo com bateria, raio contra raio, explosão por dentro, portal.
- **Poder tem regra e preço**, mostrados antes da virada. Um efeito grande por golpe.

### Cena "o corpo foi antes da consciência" (planejada, ainda não animada)
1. Tudo para: som, objeto no ar, plateia no meio do gesto. Só a câmera anda, subindo do pé ao rosto.
2. Duas batidas de coração. O olho muda de cor, a aura sobe do chão, o cabelo tinge da raiz à ponta.
3. O tempo volta em câmera lenta. O corpo já saiu; ficam de 5 a 6 ilusões, cada uma numa fase do desvio, e uma "consciência" transparente de olho fechado no lugar de origem.
4. As ilusões se juntam no corpo. A consciência encaixa por último e o personagem pisca, surpreso.
5. Um segundo de silêncio, e o som volta inteiro.

Para as ilusões, desenhe o mesmo boneco em tempos anteriores (`q - n`), cada um numa camada com menos opacidade.

## 8. Limites fixos
- Da referência de anime sai **só a técnica**: nunca personagem, golpe com nome, símbolo, música ou desenho. Quadros de referência ficam fora do repositório e do kit.
- Sem sangue. Criança não leva golpe que machuca. Arma de fogo realista não aponta para ninguém.
- No máximo 3 clarões por segundo e nunca vermelho saturado piscando (epilepsia fotossensível).
- Símbolo novo: olhar de longe, porque um desenho inocente pode lembrar símbolo ofensivo.

## 9. Conferir antes de entregar
1. Folha com quadros **seguidos** de cada golpe. Foto solta não mostra tranco.
2. `python scripts/medir-fluidez.py video.mp4 cena:inicio:fim`.
3. Zoom em toda mão com objeto. A revisão automática já errou por medir com a régua errada.
4. Pose nova: girar o boneco e olhar de todos os lados.
5. Nada atravessa nada: a biblioteca não conhece a mesa, o tronco nem o vizinho. Boneco desenhado por cima do 3D só fica atrás do móvel se a cena cuidar disso.

## 10. Erros que já aconteceram
| Sintoma | Causa e conserto |
|---|---|
| Empurra a caixa com as pernas paradas | Faltou passada ligada à distância: `passadaTravada` |
| Objeto flutua longe da mão | Posição fixa, ou junta fora da escala `PAPER_K` |
| Luta "parada", sem fluidez | `passo: 2`, uma pose por plano, pausa congelada |
| Braço cruzado vira braço para trás | Ângulo só no plano da tela: usar braço em 3D com camadas |
| Chute sai para trás olhando para a esquerda | `desenharAcao` antigo: usar `lutador` |
| Aura branca estourada em fundo claro | Cor translúcida por cima, "lighter" só no miolo |
| Render travando com brilho | Halo feito em 1/6 do tamanho |
| Quadrado escuro no chão | Sombra multiply precisa de canvas com fundo branco |

## Guias (references/)
`fluidez-e-quadros.md` · `boneco-25d.md` · `segurar-objetos.md` · `coordenacao-e-figurantes.md` · `anatomia-e-lutas.md` · `esteticas-culturas-poderes.md`

## 11. Ofício de animador e boneco dentro do mundo (mini curso de 15/12/2026)
Guia: `references/oficio-e-integracao.md` (curso com fontes em `projeto/pesquisas/Mini curso de animação 2D, 2.5D e 3D.md`).
- **A 60 fps com molas o risco é deslizar sempre:** pose-chave lida por 15 a 30 quadros em moving hold; nada linear; antecipação antes de todo pico; sucessão de 2 a 5 q por junta.
- Passada natural = 30 quadros por passo a 60 fps (corrida 15, cartoon 20, passeio 40).
- Piscada pelo olhar, nunca por relógio. Boca com as formas A–F, só nas tônicas, 3 a 5 q **antes** do som.
- Rig 2.5D: feições deslocadas pela profundidade de cada uma; cabeça até ±30°, tronco até ±10°, além disso troca de vista; junta = meio círculo no pivô; ordem de desenho pela profundidade 3D a cada quadro.
- Não parecer colado: **sombra de contato no pé** + sombra achatada na cor do chão; mesma gradação, mesma linha em px, mesma luz e um grão só para boneco e mundo; bloom uma vez, na imagem pronta.
- **O boneco por cima do 3D nunca fica atrás do móvel:** encenar sem móvel entre câmera e boneco, ou mascarar pela profundidade do 3D.
- **Ferramentas:** `sombra25(..., { cor: cor escura do chão, luz: [x, z] })` (ou `ex.sombra` no `lutador25`) e `<Grao />` por cima de tudo em todo vídeo novo.
- **Ficha por quadro e IK macio (16/12/2026):** vídeo novo chama `usarIKMacio()` (joelho e cotovelo nunca travam retos; desligado por padrão para os antigos). A respiração nunca soma `y` positivo (com `y > 0` o esqueleto acha que está no ar e os pés seguem o corpo). Toda animação nova passa pela ficha (`producao-video-animado/references/render-montagem-e-qc.md`, seção 6). `passos25` agora sai e chega com meio passo e o pé sobe rápido e pousa devagar. Vídeo novo liga também `usarCamadaPelaMao()` (mão atrás do peito põe o braço atrás do tronco). Para pegar ou soltar objeto na mesa: palma para baixo (`rPalma: 1`), `segura.sobeR` baixo (~2) no pega/solta e subindo para o do NA_MAO em 0,35 s, e a mão mirada para que a PEGADA desenhada caia no objeto (a ficha mede).
- **Câmera e som de luta (16/12/2026):** câmera lenta = tempo da cena remapeado (1 → 0,2× em 8–12 q), nunca congelar; efeito sonoro alinhado pelo transiente, de -1 a +2 q do contato (whoosh termina no contato); 3–5 amostras por golpe com pitch ±1–2 semitons; tremor por trauma² determinístico (2–3% da largura, 1–3° de giro, nunca `Math.random`) e empurrão na direção do golpe em 2–4 q; corte do mesmo sujeito com Δângulo ≥ 30° e Δtamanho ≥ 20%, sem cruzar a linha dos 180°. Detalhes: `producao-video-animado/references/edicao-cor-design.md`.
