# Sons de luta, batalha e ficção científica

240 sons escolhidos em 14/12/2026 a pedido do dono. Todos são de uso livre (CC0): não precisam de crédito.

- Pastas: `1-golpes`, `2-golpe-no-ar`, `3-espada`, `4-energia`, `5-ficcao`, `6-batalha`, `7-perseguicao`.
- `LISTA.json`: duração, quando chega a **batida** (em segundos) e de qual pacote veio cada som. Para o som bater no quadro certo, comece-o em `tempo do golpe - batida`.
- `amostra-dos-sons.mp4`: um de cada tipo, com o nome na tela (não sobe para o GitHub).
- Escolhidos pelo nome, pela duração e pela medição: ninguém ouviu um por um ainda. Ouça antes de usar e anote aqui o que não servir.

## Como usar numa luta
- Um golpe forte = 3 camadas: `vento-golpe` antes, `soco-forte` (grave) + `soco-estalado` (agudo) na batida. Revezar as versões para não repetir.
- Golpe de poder: `carregar` antes, `explosao-grave` junto da batida, `tremor` baixinho depois.
- A voz do narrador continua por cima de tudo (regra 15).

## Refazer
1. `python -I projeto/scripts/baixar_biblioteca.py --so opengameart,kenney` (a biblioteca inteira fica em `projeto/biblioteca/`, fora do GitHub)
2. `python projeto/scripts/separar_sfx.py` refaz esta pasta.
3. `python projeto/scripts/catalogar_sfx.py` mede a biblioteca toda (2.879 sons); com palavras, procura: `catalogar_sfx.py laser`.
