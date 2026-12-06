// Folha do elenco da parte 4 do Ivou (para conferir antes de animar).
import React, { useEffect, useRef, useState } from "react";
import { AbsoluteFill, continueRender, delayRender } from "remotion";
import { Pen } from "../pisa/toon";
import { paperHuman, paperHead, PaperLook, PaperPose } from "../microondas/paper";
import { IVOU, NARA, VEREADOR, PADEIRO, ACAI, BARBEIRO, COSTUREIRA, FORNECEDOR } from "./cast";

const ROW: [string, PaperLook, PaperPose][] = [
  ["Ivou", IVOU, { expr: "neutral", armL: [8, 10], armR: [8, 10] }],
  ["Nara", NARA, { expr: "smile", turn: -0.3, armL: [22, 70], handL: "hold" }],
  ["vereador", VEREADOR, { expr: "smug", turn: -0.2, armL: [32, -128], armR: [32, -128], handL: "open", handR: "open" }],
  ["padeiro", PADEIRO, { expr: "smile", turn: 0.3 }],
  ["açaí", ACAI, { expr: "smile", turn: 0.3 }],
  ["barbeiro", BARBEIRO, { expr: "grin", turn: 0.4, armR: [40, -95], handR: "hold" }],
  ["costureira", COSTUREIRA, { expr: "worried", turn: 0.5, armR: [58, 0], handR: "hold" }],
  ["fornecedor", FORNECEDOR, { expr: "angry", turn: -0.5, armL: [30, -80], armR: [30, -80], handL: "hold", handR: "hold" }],
];
export const CAST4_W = 3600, CAST4_H = 1750;

export const CastSheet4: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  const [h] = useState(() => delayRender("cast4"));
  useEffect(() => {
    const g = ref.current!.getContext("2d")!;
    const bg = g.createLinearGradient(0, 0, 0, CAST4_H); bg.addColorStop(0, "#292c52"); bg.addColorStop(1, "#151438");
    g.fillStyle = bg; g.fillRect(0, 0, CAST4_W, CAST4_H);
    ROW.forEach(([name, look, pose], i) => {
      g.save(); g.translate(i * 450 - 75, 40);
      g.fillStyle = "rgba(0,0,0,0.25)"; g.beginPath(); g.ellipse(300, 975, 150, 18, 0, 0, Math.PI * 2); g.fill();
      paperHuman(new Pen(g), look, pose); g.restore();
      g.fillStyle = "#e9e6f5"; g.font = "bold 38px Arial"; g.textAlign = "center"; g.fillText(name, i * 450 + 225, 1100);
    });
    const heads: [string, PaperLook, PaperPose][] = [["Ivou (cara de paisagem)", IVOU, { expr: "neutral" }], ["Ivou (calculando)", IVOU, { expr: "smug", look: [0.5, -0.4] }], ["Nara", NARA, { expr: "grin" }], ["vereador", VEREADOR, { expr: "smug", look: [0, 0] }]];
    heads.forEach(([n, look, pose], i) => {
      g.save(); g.translate(i * 900 + 450, 1420); g.scale(2.1, 2.1); paperHead(new Pen(g), look, pose, [0, 0], 0); g.restore();
      g.fillStyle = "#e9e6f5"; g.font = "bold 36px Arial"; g.textAlign = "center"; g.fillText(n, i * 900 + 450, 1720);
    });
    continueRender(h);
  }, [h]);
  return <AbsoluteFill><canvas ref={ref} width={CAST4_W} height={CAST4_H} /></AbsoluteFill>;
};
