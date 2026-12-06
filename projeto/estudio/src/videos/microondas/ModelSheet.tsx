// Folha de modelo do boneco humano 2.5D (para aprovar antes de pôr no vídeo).
import React, { useEffect, useRef, useState } from "react";
import { AbsoluteFill, continueRender, delayRender } from "remotion";
import { Pen } from "../pisa/toon";
import { human, HumanPose, RAPAZ_H } from "../../base/boneco";

const POSES: [string, HumanPose][] = [
  ["frente", { expr: "neutral" }],
  ["3/4", { turn: 0.5, expr: "smile", armL: [10, 10], armR: [6, 4] }],
  ["perfil", { turn: 1, expr: "neutral" }],
  ["sorrindo", { expr: "grin", armR: [150, 30], handR: "open", headTilt: -4 }],
  ["susto", { expr: "shock", armL: [130, 40], armR: [130, 40], handL: "open", handR: "open", legL: [8, 0.3], legR: [8, 0.3], lift: -40 }],
  ["nervoso", { turn: -0.3, expr: "nervous", armR: [160, 95], handR: "relaxed", sweat: true, look: [-1, 0] }],
  ["pergunta", { expr: "smile", armR: [20, 75], handR: "open", look: [0, 0] }],
];
export const SHEET_W = 3600, SHEET_H = 1200;

export const ModelSheet: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  const [h] = useState(() => delayRender("sheet"));
  useEffect(() => {
    const g = ref.current!.getContext("2d")!;
    g.fillStyle = "#f3efe6"; g.fillRect(0, 0, SHEET_W, SHEET_H);
    POSES.forEach(([name, pose], i) => {
      g.save(); g.translate(i * 500 - 50, 60); g.scale(1, 1);
      g.strokeStyle = "#d9d2c3"; g.lineWidth = 2; g.beginPath(); g.moveTo(0, 975); g.lineTo(600, 975); g.stroke();
      human(new Pen(g), RAPAZ_H, pose);
      g.restore();
      g.fillStyle = "#333"; g.font = "bold 40px Arial"; g.textAlign = "center"; g.fillText(name, i * 500 + 250, 1130);
    });
    continueRender(h);
  }, [h]);
  return <AbsoluteFill><canvas ref={ref} width={SHEET_W} height={SHEET_H} /></AbsoluteFill>;
};
