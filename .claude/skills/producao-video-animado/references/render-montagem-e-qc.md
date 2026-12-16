# Montagem, render, áudio e controle de qualidade (mini curso de 15/12/2026)

Curso inteiro, com fontes: `projeto/pesquisas/Mini curso de animação 2D, 2.5D e 3D.md` (módulos 8 a 10). "(a calibrar)" = ajustar nos vídeos já aprovados antes de valer como reprovação.

## 1. Montagem (Murch e continuidade)
- Ordem do que sacrificar num corte: emoção 51% > história 23% > ritmo 10% > olhar 7% > plano da tela 5% > espaço 3D 4%.
- **180°:** cada cena tem a linha anotada (ex.: herói pela esquerda). Cruzar só com a câmera passando em movimento contínuo.
- **30°:** corte entre planos do mesmo boneco = giro ≥ 30° E outro tamanho de plano. Senão, movimento contínuo.
- Corte na ação: o plano A vai até o golpe começar, o B mostra o golpe chegando.
- Trilha do olhar: onde o olho estava no fim do plano A é onde a coisa importante está no começo do B (< ~20% da largura).
- Som do lugar novo começa 10 a 15 q antes do corte (J-cut). Corte seco é o padrão; dissolve = tempo passando.
- Plano geral de 1 a 2 s ao entrar num lugar novo; reação de 0,5 a 1 s para vender a emoção.
- **Antes de animar:** color script de 8 a 12 miniaturas (primeiro em cinza) e animatic com o ritmo.

## 2. Render e entrega
1. **Blocos sem áudio** (`--muted`), parâmetros idênticos, emenda com concat `-c copy`. Conferir: total de quadros = soma dos blocos, `r_frame_rate` = `avg_frame_rate` = 60/1.
2. **Áudio numa trilha única** (WAV 48 kHz): voz → efeitos → música com ducking de ~12 dB (música 18 a 25 dB abaixo da voz) → `loudnorm=I=-14:TP=-1.5:LRA=11` em duas passagens. Mux final `-c:v copy -c:a aac -b:a 320k -movflags +faststart`.
3. **Cor:** conversão real para BT.709 (`--color-space=bt709` no Remotion ≥ 4.0.83, ou `scale=out_color_matrix=bt709`), não só etiqueta. Conferir no `ffprobe` color_space/primaries/transfer = bt709.
4. Master: `libx264 -profile:v high -pix_fmt yuv420p -g 30 -keyint_min 30 -sc_threshold 0 -bf 2 -flags +cgop -r 60`.
5. TikTok e Reels: 1080x1920 (eles reduzem de qualquer jeito). 1440x2560 só para o YouTube e só se renderizado assim, nunca ampliado.
6. **Banding** (céu, aura, luz suave): grão de ±1 a 2 níveis (de 255) trocado a cada 1 ou 2 quadros antes do encode.
7. Fade de 5 a 10 ms em toda emenda de áudio. O som do impacto cai no quadro do contato; se errar, 1 a 2 q depois, nunca antes (som adiantado se percebe a partir de 45 ms, atrasado só a partir de 125 ms).
8. Room tone baixo por lugar (nunca silêncio digital). Impacto em três camadas: estalo + corpo grave + cauda.
9. Prévia em 540x960 para ritmo e sincronia; render cheio só do que foi aprovado.

## 3. Controle de qualidade: medir em vez de olhar
- **Princípio:** medir os dados da cena é mais certeiro que medir pixels. Toda composição nova deve exportar um JSON por quadro (ossos no mundo, objetos, abertura da boca, câmera, textos, cortes).
- Testes no JSON: pé deslizando (velocidade do pé com altura < 2% da altura do boneco), pé no ar (±1 px), salto de pose (pico > 5× a mediana), atravessar móvel (cápsulas × caixas), objeto solto da mão (> 1 a 2 px), pose não lida (< 15 q), segmento linear, twinning, olhar morto, boca × RMS da voz.
- Testes no MP4 (ffmpeg): `blackdetect=d=0.01:pic_th=0.95:pix_th=0.08` · `freezedetect=n=0.003:d=0.25` · `mpdecimate` (duplicados) · `scdet` (corte que não está no roteiro = bug) · SSIM e média Lab na emenda de cada bloco · contagem de pixels do boneco (sumiu 1 quadro?) · `ebur128` (salto > 3 LU entre cenas) · derivada do WAV perto dos cortes (estalos).
- **Clarões (ITU-R BT.1702):** nunca mais de 3 clarões grandes (> 1/4 da tela) por segundo; clarões grandes espaçados por ≥ 10 quadros; nunca vermelho saturado piscando (R/(R+G+B) ≥ 0,8) em área grande; evitar preto ↔ branco puro. Vale para lutas, auras e cortes rápidos.
- **Revisão por quadros seguidos:** em cada ponto suspeito, impacto, contato pé-chão e emenda de bloco, uma tira de 12 quadros seguidos (`-ss T -vf "scale=360:-1,tile=6x2" -frames:v 1`). A folha de 1 quadro por segundo serve só para continuidade, enquadramento e legenda.
- Ferramentas de olho: onion skin `tmix=frames=8` (arcos, deslizamento), `tblend=all_mode=difference` (parado, z-fighting, tremor de linha), `hflip` (assimetria), `format=gray` (valor), tudo reduzido a ~360 px (tamanho real do celular).
- Cada achado vira **código, tempo, gravidade (precisa corrigir / só aviso) e correção**. Essa lista é a "revisão descrita em frases" da regra 13.

## 4. O que ainda é palpite
Não há métrica padronizada de "flutuando" ou twinning; não há zona segura nem volume oficial do TikTok; o detector caseiro de clarões não substitui um analisador profissional (Harding/PEAT).
