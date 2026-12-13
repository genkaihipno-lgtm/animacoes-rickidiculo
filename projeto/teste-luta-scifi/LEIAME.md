# Luta sci-fi de teste (12/12/2026)

Vídeo de 12 s (360 quadros, 30 fps, 1080×1920) para testar os efeitos estudados em `projeto/referencias/LUTAS-SCIFI-REF5.md`.
**É teste de técnica: não faz parte da história** (o muro quebrado e o buraco NÃO entram no mundo do Ivou).

**História:** Ivou atira, carrega e gasta tudo no escudo do Davi. O Davi boceja e, com um dedo, joga o Ivou dentro do gol. Os dois disputam raio contra raio e o Ivou perde. Aí ele repara que o escudo muda de cor quando cansa (verde-água → lilás → vermelho), joga o que acha no campinho... e o que quebra o escudo é um chinelo.

## Onde está cada coisa (em `projeto/estudio/src/`)
- `bonecos/efeitosScifi.ts`: a biblioteca de efeitos (19 linhas na folha de revisão).
- `bonecos/FolhaScifi.tsx` (composição `BonecosScifi`): folha de revisão, 8 quadros de cada efeito.
- `bonecos/lutaScifiCena.ts`: a cena: planos, câmera, luz, poses e objetos. `enquadrar()` acha a câmera que põe os dois lutadores na área segura.
- `bonecos/LutaScifi.tsx` (composições `LutaScifi` e `LutaScifiRevisao`): mundo 3D do Ivou à noite + bonecos por cima com a mesma câmera.
- `videos/pisa/shade.ts`: `acenderGolpe()` pinta o mundo 3D com a luz dos golpes (até 3 luzes; apagado = igual a antes).

## Renderizar de novo
Em `projeto/estudio`:
1. Revisão: `COMP=LutaScifiRevisao CHROME="C:/Program Files/Google/Chrome/Application/chrome.exe" node scripts/bridge-stills.mjs out/scifi/rev 0 0.7`
2. Vídeo em blocos (uns 5 min): `node scripts/render-blocks.mjs LutaScifi out/scifi/blocos 360 60 1.0` (apague os blocos que mudaram antes).
3. Som: `python ../teste-luta-scifi/som.py` (tudo sintetizado, no quadro exato de cada golpe).
4. Juntar: `ffmpeg -f concat` dos blocos + `mix.wav`.

## O que aprendemos
- **Tela em pé:** de lado, dois lutadores ficam minúsculos. Câmera na **diagonal** (50° a 65° da linha da luta), com quem está perto grande e quem está longe pequeno.
- **A luz é o que mais muda:** o mesmo raio acende o chão, a trave, a parede e o contorno do boneco.
- **O escudo só acende onde é tocado**, e o ponto vem do mundo 3D (na diagonal ele aparece mais para o meio da bola).
- **A cor do escudo conta a regra do poder** sem nenhuma palavra.
- **Pausa antes da pancada:** 8 quadros sem acontecer nada (111 a 118) deixam o voo do Ivou engraçado.
- **Braço de trás caído, de perfil, aparece entre as pernas:** dobre o cotovelo (`fwdR` com 60° ou mais no antebraço).
- **Desenho no chão atrás da câmera vira um borrão gigante:** confira `naFrente()` antes de projetar.

## Versão 2: movimento fluido (12/12/2026)
O dono achou a versão 1 parada: "os personagens muito parados, sem fluidez, apenas tem uma reação". A causa: quase todo plano tinha UMA pose com um balanço menor que 1 grau, o corpo inteiro mudava junto, o tronco era reto e o desenho trocava a cada 2 quadros.

O que mudou:
- `bonecos/fluido.ts`: molas por parte do corpo (tronco → ombro → antebraço → cabeça), respiração e troca de peso sempre ligadas, e `entortar()`, que curva a coluna do desenho pronto. A ação é lida 2 quadros adiantada, para a mola não atrasar o golpe.
- Cada plano ganhou atuação própria, com 4 a 12 poses: **preparar → ação → passar do ponto → acomodar**. Nada de uma pose por plano.
- Boneco em todos os quadros (passo 1) na luta, não mais "em dois".
- Três arremessos diferentes (mão, chute, duas mãos), em vez do mesmo três vezes.

Conferir: composição `LutaScifiMovimento` com `PROPS='{"de":0,"n":90}'` mostra quadros seguidos lado a lado. Se dois vizinhos a 5 quadros de distância parecem iguais, o plano está parado.

## Versão 3: lutadores em 2.5D (13/12/2026)
**Decisão do dono (13/12/2026): o 2.5D é só para cenas de luta.** O resto dos episódios continua com o boneco normal.

Pedido do dono depois do teste do Davi com o Ivou. Mesma história, mesmos tempos e mesmo som; os bonecos agora têm esqueleto 3D. A versão 2 continua renderizando igual (composição `LutaScifi`).
- Composição `Luta25`. Render: `node scripts/render-blocks.mjs Luta25 out/scifi/b25 360 60 1.0`; som: `python som.py 25` (gera `mix25.wav`). Folhas de revisão: as mesmas, com `"v25":true` nas PROPS.
- `bonecos/ponte25.ts`: **ponte** que traduz qualquer ação antiga (ângulos de perfil) para o boneco 2.5D. É assim que a biblioteca de ações passa para o boneco novo. A torção dos ombros sai sozinha da diferença entre as mãos; os pés ficam no chão; as caras têm uma tabela própria.
- Poses que só o 2.5D faz vão em `p25` (por cima da traduzida): o voo de costas, estatelado no muro e o Ivou se virando para a câmera no fim.
- `MODO.v25` e `ou(antes, novo)` em `lutaScifiCena.ts` escolhem a câmera de cada versão; `volta()` e `roda()` são as câmeras que andam em volta.
- Novo na mão: `lAponta`/`rAponta` (só o indicador esticado).
- **Ângulo da câmera:** dois lutadores longe um do outro em 9:16 só ficam grandes entre 56° e 72° da linha da luta. Com menos que isso eles encolhem.
- **Rosto de quem está de costas:** alternar o lado da câmera (o chute é visto por trás do Davi) ou fazer o personagem se virar.
- **Câmera atrás do objeto** (o chinelo): o objeto fica grande e a cara de medo aparece ao lado dele.
- Cabeça jogada muito para trás deixa o cabelo curto parecendo careca: no Ivou o limite é 4° e a câmera fica na altura dos olhos.
