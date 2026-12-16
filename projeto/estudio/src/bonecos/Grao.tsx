// GRÃO de filme por cima de TUDO (mundo 3D + bonecos), mini curso de 15/12/2026:
// une as camadas (um grão só para boneco e cenário) e evita faixas no degradê (céu, aura, luz) depois da compressão.
// Troca a cada `troca` quadros (2 = papel vivo sem chiar). Força ~0.05 = ±1 a 2 níveis (a calibrar).
// Uso: <Grao /> como último filho da composição (depois do <canvas> do overlay).
import React, { useMemo } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";

const LADO = 256;
const ruido = () => {
  const c = document.createElement("canvas"); c.width = c.height = LADO;
  const g = c.getContext("2d")!, im = g.createImageData(LADO, LADO);
  let s = 12345; const rnd = () => ((s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
  for (let i = 0; i < LADO * LADO; i++) { const v = 128 + (rnd() + rnd() + rnd() - 1.5) * 90; im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = v; im.data[i * 4 + 3] = 255; }
  g.putImageData(im, 0, 0); return c.toDataURL();
};

export const Grao: React.FC<{ forca?: number; troca?: number }> = ({ forca = 0.05, troca = 2 }) => {
  const f = useCurrentFrame(), { width, height } = useVideoConfig();
  const url = useMemo(ruido, []);
  const k = Math.floor(f / troca), ox = (k * 97) % LADO, oy = (k * 61) % LADO; // posição pseudoaleatória por troca
  return <div style={{ position: "absolute", inset: 0, width, height, pointerEvents: "none", mixBlendMode: "overlay", opacity: forca,
    backgroundImage: `url(${url})`, backgroundSize: `${LADO * 2}px ${LADO * 2}px`, backgroundPosition: `${-ox * 2}px ${-oy * 2}px`, imageRendering: "pixelated" }} />;
};
