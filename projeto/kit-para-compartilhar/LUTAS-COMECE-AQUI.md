# Pacote de lutas (estilo anime, só técnica): COMECE AQUI

Atualizado em 10/12/2026. Este pacote ensina uma IA a animar **lutas** com os bonecos de papel do canal @Rickidiculo.
Cobre golpes, defesa, reações, armas de ficção científica com a pegada certa, poderes, explosões, voo de combate,
uma habilidade nova (Estalo Estelar) e a câmera de luta. Tudo é feito por código (canvas 2D + Remotion, 30 fps).

**Regra do dono:** só técnica de animação de anime. Nunca usar nome, personagem, golpe famoso ou visual copiado de
anime. Os lutadores são sempre os personagens do canal (Ivou, Davi...). Golpe estilizado e sem sangue (público geral).

## O que vem no zip
| Pasta | O que tem |
|---|---|
| `estudio/src/bonecos/` | A biblioteca inteira dos bonecos, já com as lutas. Substitui a pasta do kit principal. |
| `estudio/src/videos/ivou5/cast.ts`, `davi9/cast.ts`, `microondas/paper.ts` | A aparência do Ivou e do Davi e o boneco de papel (o vídeo de teste usa). |
| `skills/desenho-animado/`, `skills/principios-animacao/` | As skills atualizadas. A seção "6b. Lutas" da principios-animacao traz os números. |
| `pesquisas/Lutas e poderes de anime.md` + `pesquisas/notas-lutas/` | A pesquisa completa (tempos de golpe, câmera, voo, poder, explosões, armas, cenários, acessórios). |
| `exemplos/luta-teste.mp4` | O vídeo de teste de 20 s (Ivou x Davi). |
| `exemplos/folha-luta.png` | A folha com as 32 ações de luta, 7 quadros cada (✦ = quadro do contato). |

## Instalar
Precisa do kit principal (`kit-animacoes-rickidiculo.zip`, ver `COMECE-AQUI.md`) já montado em `projeto/`.
1. Descompacte este zip e copie `estudio/` por cima de `projeto/estudio/` e `skills/` por cima de `projeto/skills/`.
2. Em `projeto/estudio/src/Root.tsx`, acrescente os imports e as 3 composições:
```tsx
import { FolhaLuta, LUTA_W, LUTA_H } from "./bonecos/FolhaLuta";
import { LutaTeste, LutaTesteRevisao, LUTA_V_W, LUTA_V_H, LUTA_V_FRAMES } from "./bonecos/LutaTeste";
// dentro do <>...</>:
<Composition id="BonecosLuta" component={FolhaLuta} durationInFrames={1} fps={30} width={LUTA_W} height={LUTA_H} />
<Composition id="LutaTeste" component={LutaTeste} durationInFrames={LUTA_V_FRAMES} fps={30} width={LUTA_V_W} height={LUTA_V_H} />
<Composition id="LutaTesteRevisao" component={LutaTesteRevisao} durationInFrames={1} fps={30} width={LUTA_V_W} height={LUTA_V_H} />
```
3. Teste (na pasta `estudio`):
   - folha: `npx remotion still src/index.ts BonecosLuta folha.png --log=verbose`. O log deve mostrar `REVISAO_LUTA []`.
   - revisão da cena: `npx remotion still src/index.ts LutaTesteRevisao rev.png --log=verbose --timeout=500000`. Deve dar `REVISAO_LUTA_CENA [] 0`.
   - vídeo: `npx remotion render src/index.ts LutaTeste luta.mp4 --concurrency=2`.

## Ordem de leitura (para a IA)
1. `estudio/src/bonecos/LEIAME.md`, seção "Lutas, armas e poderes": a lista de ações, armas, efeitos e câmera.
2. `skills/principios-animacao/SKILL.md`, seção "6b. Lutas": tempos em quadros, força, legibilidade, voo, poder e pegada.
3. `pesquisas/Lutas e poderes de anime.md`: o porquê de cada número e as 10 habilidades novas inventadas.
4. `estudio/src/bonecos/LutaTeste.tsx`: a cena modelo. Copie-a para começar uma luta nova.

## Como montar uma luta (o essencial)
- **Partitura:** a luta é uma lista `PARTITURA` de itens {quem, ação, início} mais a lista `GOLPES` {contato, força, direção, quadros de impacto}. `semPausa` tira a pausa interna das ações porque o **hit-stop é global** e congela os dois lutadores. `errando` marca o golpe que erra (sem faísca nem pausa).
- **Força decide tudo junto** (`FORCA`): leve = pausa 3 q, tremor 0,2; médio = 5 q, 0,4; pesado = 8 q, 1 quadro de impacto, 0,7, o outro é lançado; final = 12 q, 3 quadros de impacto, 1,0.
- **Golpe = antecipação (2-3× o golpe) → ativo 1-2 q → pausa → recuperação (a mais longa).** O peso está na preparação e na volta.
- **Estrutura de uma luta:** abertura (plano aberto) → troca rápida (2-4 golpes) → golpe pesado → respiro → escalada (power-up, poder) → finalização (a maior antecipação, choque, silêncio).
- **Armas:** sempre com `desenharArma` (desenhada a partir das mãos). Lâmina gira com o pulso (`fx.punho`), lança e bastão passam pelas duas palmas, rifle com a coronha no ombro, escudo no antebraço.
- **Câmera:** cada lutador sempre do mesmo lado da tela; o tranco vai na direção do golpe; a câmera segue quem é lançado; insertos curtos (3-8 q) alternados com planos legíveis (12-24 q). Legendas fora do tremor, entre 10% e 62% da altura.
- **Estrago fica no mundo:** cratera, marca do feixe no chão.
- **Revisar sempre:** a folha e a `LutaTesteRevisao` medem se o golpe chega ao corpo do outro, se alguém sai da tela, se alguém entra no outro e se a mão sai do cabo da arma. Depois, olhar os quadros: a explosão não pode tapar o rosto nem o quadro de impacto (o choque mostra os punhos e só depois explode).

## Erros que já aconteceram (não repita)
- Lâmina de pé no fim do corte: faltava o giro do pulso (`fx.punho`).
- Lança de pé ou mão de trás fora do cabo: o cabo tem de passar pelas duas palmas.
- Coronha do rifle longe do ombro: o comprimento da coronha vai até o "bolso" do ombro.
- Cortar uma ação no quadro exato do contato faz o contato cair na ação seguinte: corte 1 quadro depois.
- Close de um lutador pode deixar o outro fora do quadro de propósito, mas quem é lançado tem de ser seguido.
- Destroços da explosão nascendo todos no meio viravam um quadrado parado: só aparecem depois do 1º quadro.
- No fundo claro, os efeitos com mistura "lighter" ficam brancos: use cor por cima e "lighter" só no miolo.
