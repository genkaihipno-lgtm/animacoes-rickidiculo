# Como montar o kit de animação no notebook (Windows)

## 1. Programas
- **Node.js 22 LTS:** https://nodejs.org (para Remotion e three.js)
- **Python 3.11 ou mais novo:** https://python.org (marque "Add to PATH")
- **ffmpeg:** no terminal, `winget install Gyan.FFmpeg`
- **Google Chrome** (o Remotion usa para renderizar)
- **Git:** `winget install Git.Git`

## 2. Pacotes do Python (estilo simples, som e sincronia da narração)
```
pip install pillow numpy scipy faster-whisper
```

## 3. Kit 2D em mundo 3D / 3D completo
1. Descompacte `componentes/animated-23d-xavier.zip`.
2. Siga a seção "Instalação do projeto" da skill `skills/desenho-animado/SKILL.md`: copie `templates/projeto/` para uma pasta nova, depois `templates/pisa`, `templates/bridge` e `templates/dumont3d` para `src/videos/`, e rode `npm install`.
3. Render: `npx remotion render src/index.ts <Composição> out/video.mp4 --codec h264 --crf 16 --gl=angle`.
   A GPU Intel UHD é fraca: renderize em blocos (veja "Render longo" na skill).

## 4. Partículas (faíscas, fumaça, brilho)
Descompacte `componentes/kenney-particle-pack.zip` (licença CC0, uso livre).

## 5. Skills no Claude Code
Abra o Claude Code na pasta **Animações**. Ele lê o `CLAUDE.md` sozinho. Se as skills não aparecerem, copie as pastas de `projeto/skills/` para `.claude/skills/` dentro de Animações (ou para `%USERPROFILE%\.claude\skills\`).
