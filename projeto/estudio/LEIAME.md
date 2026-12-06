# Estúdio de animação (three.js + Remotion) no notebook

Montado em 06/12/2026 a partir de `componentes/animated-23d-xavier.zip` (cópia completa do kit em `../kit-xavier/`, com as referências de estilo). Segue a skill `desenho-animado`.

## O que tem
- `src/videos/pisa`, `bridge`, `dumont3d`: os três exemplos do kit (composições `PisaShort`, `BridgeShort`, `Dumont3D`).
- `audio/`: sons e trilha feitos por código (`timeline.py`, `sfx.py`, `music.py`, `mix.py`).
- `scripts/`: fotos de conferência, comparação lado a lado e conferência quadro a quadro.
- Recursos livres em `../biblioteca/` (~1,2 GB, baixados por `../scripts/baixar_biblioteca.py`):
  - `kenney/`: 27 pacotes CC0. São 17 kits 3D (móveis, cidade, carros, natureza, espaço, comida, personagens etc.), 9 de sons e as partículas. Os zips ficam em `kenney/_zips/`. O Kenney não baixa por script: pacote novo tem que vir pelo navegador.
  - `quaternius/`: 8 pacotes CC0 do itch.io (~540 MB): 6 personagens base com 20 cabelos, as duas bibliotecas de animação (mais de 120 movimentos), Downtown City, Stylized Nature, Sci-Fi modular (laboratório), robô animado e animais de fazenda. O robô e os animais vêm só em FBX/.blend; o resto também tem glTF. Os zips ficam em `quaternius/_zips/`.
  - `freesound/`: 27 sons CC0 em pastas por tema (micro-ondas, ambientes de quarto à noite, sala de aula e laboratório, porta, passos, água, risadas, "aah" de plateia, whoosh, pop, mágica). `freesound/CREDITOS.txt` lista os autores, mas o crédito é opcional. O Freesound pede login (a conta é do dono), e só os sons CC0 foram baixados.
  - `polyhaven/`: 16 HDRIs e 32 texturas (CC0).
  - `ambientcg/`: 34 materiais (CC0).
  - `opengameart/`: efeitos sonoros CC0.
  - `musica/incompetech/`: 26 músicas. **Pedem crédito na descrição**, e o texto está em `musica/CREDITOS.txt`.

## Comandos (rodar dentro desta pasta, no PowerShell)
Fotos de conferência (o Chrome do Windows precisa ser indicado):
```
$env:CHROME="C:\Program Files\Google\Chrome\Application\chrome.exe"; $env:COMP="PisaShort"; node scripts/bridge-stills.mjs out/teste/x_ 60,200 0.5
```
Render de um trecho (para render longo, faça blocos de ~130 quadros e junte com ffmpeg concat):
```
npx remotion render src/index.ts PisaShort out/teste/trecho.mp4 --codec h264 --crf 16 --gl=angle --frames=150-209 --concurrency=1 --browser-executable="C:\Program Files\Google\Chrome\Application\chrome.exe"
```
Final em 2K: acrescente `--scale 1.3333`. O Remotion grava áudio mudo: junte o som com `ffmpeg ... -map 0:v:0 -map 1:a:0`.

## Velocidade medida neste notebook (Intel UHD, 06/12/2026)
- 60 quadros da Torre de Pisa em 1080×1920: 137 s no total, contando ~30-40 s para montar o projeto. Dá **~1,6 s por quadro**.
- Estimativa: 8 s de vídeo (240 quadros) ≈ 7 min; 60 s (1.800 quadros) ≈ 50 min; em 2K (1440×2560), conte ~1,8× isso.
- Foto solta: 20-30 s cada (cada uma abre o navegador de novo).

## Detalhes de instalação
- npm 11 bloqueia scripts de instalação: o `esbuild` foi liberado com `npm install-scripts approve esbuild`. Se reinstalar e o render falhar com erro do esbuild, rode isso de novo e `npm rebuild esbuild`.
- Avisos `THREE.Clock deprecated` e `PCFSoftShadowMap removed` no log são normais (three 0.187).
