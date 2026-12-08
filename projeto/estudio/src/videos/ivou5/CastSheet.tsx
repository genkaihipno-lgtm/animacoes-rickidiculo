// Folha do elenco da parte 5 do Ivou (para conferir antes de animar).
import React, { useEffect, useRef, useState } from "react";
import { AbsoluteFill, continueRender, delayRender } from "remotion";
import { Pen } from "../pisa/toon";
import { paperHuman, paperHead, PaperLook, PaperPose } from "../microondas/paper";
import { IVOU, IVOU_P, NARA, VEREADOR, DONA } from "./cast";

const ROW: [string, PaperLook, PaperPose][] = [
  ["Ivou", IVOU, { expr: "neutral", armL: [8, 10], armR: [8, 10] }],
  ["Ivou de tapa-olho", IVOU_P, { expr: "smug", armL: [8, 10], armR: [8, 10], patchGlow: 0.6 }],
  ["Nara", NARA, { expr: "smile", turn: -0.3, armL: [22, 70], handL: "hold" }],
  ["vereador", VEREADOR, { expr: "smug", turn: -0.2, armL: [32, -128], armR: [32, -128], handL: "open", handR: "open" }],
  ["dona do prédio", DONA, { expr: "smile", turn: -0.45, armR: [28, 55], handR: "hold" }],
];
export const CAST5_W = 2400, CAST5_H = 1750;

export const CastSheet5: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  const [h] = useState(() => delayRender("cast5"));
  useEffect(() => {
    const g = ref.current!.getContext("2d")!;
    const bg = g.createLinearGradient(0, 0, 0, CAST5_H); bg.addColorStop(0, "#292c52"); bg.addColorStop(1, "#151438");
    g.fillStyle = bg; g.fillRect(0, 0, CAST5_W, CAST5_H);
    ROW.forEach(([name, look, pose], i) => {
      g.save(); g.translate(i * 450 - 75, 40);
      g.fillStyle = "rgba(0,0,0,0.25)"; g.beginPath(); g.ellipse(300, 975, 150, 18, 0, 0, Math.PI * 2); g.fill();
      paperHuman(new Pen(g), look, pose); g.restore();
      g.fillStyle = "#e9e6f5"; g.font = "bold 38px Arial"; g.textAlign = "center"; g.fillText(name, i * 450 + 225, 1100);
    });
    const heads: [string, PaperLook, PaperPose][] = [["tapa-olho desligado", IVOU_P, { expr: "neutral" }], ["tapa-olho aceso", IVOU_P, { expr: "smug", patchGlow: 1, look: [0.5, -0.4] }], ["de lado", IVOU_P, { expr: "neutral", turn: 0.6, patchGlow: 0.5 }], ["dona", DONA, { expr: "smile" }]];
    heads.forEach(([n, look, pose], i) => {
      g.save(); g.translate(i * 600 + 300, 1420); g.scale(2.1, 2.1); paperHead(new Pen(g), look, pose, [0, 0], 0); g.restore();
      g.fillStyle = "#e9e6f5"; g.font = "bold 36px Arial"; g.textAlign = "center"; g.fillText(n, i * 600 + 300, 1720);
    });
    continueRender(h);
  }, [h]);
  return <AbsoluteFill><canvas ref={ref} width={CAST5_W} height={CAST5_H} /></AbsoluteFill>;
};
