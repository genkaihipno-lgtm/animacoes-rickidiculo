# Guia de voz do @Rickidiculo

Como o dono fala nos vídeos. O Claude lê isto **antes de escrever qualquer roteiro**.
Não é um manual escrito de uma vez: cada vez que o dono troca uma frase do roteiro, a troca entra aqui com a data.

## Como o guia cresce
1. O roteiro que o Claude manda fica salvo como `ROTEIRO-enviado.md` na pasta do vídeo (`projeto/<serie>-parteN/`).
2. O roteiro aprovado (com as mudanças do dono) fica em `ROTEIRO.md`.
3. Rodar `python projeto/scripts/roteiro_diff.py projeto/<serie>-parteN` mostra linha por linha o que mudou e acrescenta um bloco no fim deste guia.
4. O Claude preenche o "o que isso diz" de cada troca e, quando uma troca se repete, sobe ela para "Regras do jeito de falar".
5. Se o dono aprovar sem mexer em nada, anotar também ("passou inteiro"): é sinal de que o guia está funcionando.

## Regras do jeito de falar (já combinadas)
- Linguagem simples: uma criança de 5 anos entende, e é divertido (regra 6 do CLAUDE.md).
- A virada é um "Mas..." natural, sem rótulo de lado A/lado B (regra 5).
- Termina com uma pergunta para o público pensar (regra 5). Nas séries: "Segue aí pra parte N".
- Sem lição de moral (série do Ivou).
- Referência (filme, anime, meme) é gosto do dono: o roteiro vem limpo e ele encaixa as dele. Na dúvida, não colocar.
- Gíria ou expressão regional só se for do dia a dia dele, nunca de enfeite.
- O humor vem da narração e da situação, não de piada colada por cima.
- Número grande vira contagem ou comparação que dá para imaginar ("o potássio de umas trezentas bananas").

## Registro das trocas
(Cada bloco abaixo foi gerado pelo `roteiro_diff.py`: data, vídeo, antes → depois, e o que isso diz sobre o gosto do dono.)

### 06/12/2026 · teste-banana
- Passou inteiro (aprovado sem trocas).
