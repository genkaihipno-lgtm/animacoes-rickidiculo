# Boneco 2.5D completo (13/12/2026)

O 2.5D continua sendo usado **só em cenas de luta** (decisão do dono). A diferença é que agora ele tem tudo o que o 2D ganhou.
Regra daqui para a frente: **melhoria nova no 2D vem junto para o 2.5D**, e o contrário também.

## O que entrou

| Melhoria | Arquivo | Como usar |
|---|---|---|
| 60 quadros, molas, câmera lenta no golpe, rastro | `luta25.ts` | `lutador25`, `fluido25`, `emTempo`, `tempoGolpe` |
| Golpe que encosta, sem atravessar | `luta25.ts` | `acertar25` devolve o x de A, as `miras` das mãos e o ponto de cada contato |
| Coordenação (olho, cabeça, quadril, peito, mão) | `luta25.ts` | já vem em `estado25` e `fluido25` (tabela `LIDERA`) |
| Queda e voo com o corpo girando | `luta25.ts` | `giraCorpo` (usa o `rot` e o `chao` da ação antiga) |
| 33 roupas, chapéus, capa, estampa, jaqueta, desleixo | `estilos25.ts` | `look25(vestir(IVOU, "quimono"))` |
| Corpos (peso, altura, idade), rostos, narizes, barbas | `estilos25.ts` | `estilo: { peso, nariz, rosto }`, `corpo`, `idade`, `barba` |
| Todos os cabelos e todas as expressões | `estilos25.ts` | `hairStyle`; `face: resolveRosto("furioso")` |
| Objeto com pegada própria | `estilos25.ts` | `segura: { l: "xicara" }` em `boneco25` ou `lutador25` |
| Tiques, reações e jeitos | `figurantes25.ts` | `figurante25({ seed, jeito, eventos }, onde, L.anat, dur)` |
| Poderes novos | `poderesMundo.ts` | os mesmos do 2D, com pontos projetados pela câmera |

Exemplos prontos: `luta25FluidaCena.ts` (Ivou x Davi, 16,7 s) e `Desfile25.tsx` (tudo numa sequência de 37 s).

## Como funciona a roupa

O desenho 2D é feito como se a pessoa estivesse de frente. Uma **caneta colada** (`PenColada`) leva cada ponto para a superfície do tronco
ou da bola da cabeça. O corpo gira e o desenho gira junto. Saia, túnica, poncho e capa são anéis 3D que acompanham as pernas.
Por isso, roupa nova criada em `roupaEstilo` (2D) já aparece no 2.5D. Se ela tiver saia, acrescente uma linha na tabela `SAIAS`.

## Cuidados

- Só liga com `estilo` no look (o `look25` põe). Sem isso o boneco sai idêntico ao de antes, para os vídeos antigos não mudarem.
- Tempo sempre em q (30 por segundo, com casas decimais): `emQ(quadro)`. A câmera anda no tempo do vídeo, a ação no tempo do golpe.
- Em pé (9:16), dois lutadores só ficam grandes com a câmera na diagonal (30 a 55 graus). Use `enquadrar` com média dos quadros vizinhos.
- Criança e adolescente nunca têm busto (`bustoDe` cuida disso).
- Conferir com as composições `Folha25Estilos` (PROPS `{"modo":"roupas"|"corpos"|"objetos","de":0}`) e `Luta25FluidaFolha` (PROPS `{"de":0,"passo":6}`).

## O que ainda é limitado

- Espada e outras armas são desenhadas no plano da tela: bem na diagonal elas não encurtam como um objeto 3D encurtaria.
- Chapéu usa o desenho do 2D, que gira junto, mas não mostra a parte de cima quando a câmera olha de muito alto.
- Pegar um objeto da mesa e colocar de volta (`pegar.ts`) só existe no 2D.
