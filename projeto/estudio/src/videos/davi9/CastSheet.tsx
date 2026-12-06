// Folha do elenco da parte 9 (para aprovar antes de animar).
import React, { useEffect, useRef, useState } from "react";
import { AbsoluteFill, continueRender, delayRender } from "remotion";
import { Pen } from "../pisa/toon";
import { paperHuman, paperHead, PaperLook, PaperPose } from "../microondas/paper";
import { DAVI_ANTES, DAVI_SEM_LIMITE, DAVI_CIBER, ANDROIDE, PROFESSOR, AMIGO, GAROTA } from "./cast";

const ROW: [string, PaperLook, PaperPose][] = [
  ["Davi (fugindo)", DAVI_ANTES, { turn: 0.5, expr: "shock", armL: [40, 60], armR: [-30, 40], legL: [14, 0.35], legR: [-10, 0.1], lean: 6, sweat: true }],
  ["Davi sem limite", DAVI_SEM_LIMITE, { expr: "angry", look: [0, 0] }],
  ["braço biônico", DAVI_CIBER, { turn: -0.2, expr: "effort", armR: [70, -20], handR: "fist", blades: 1 }],
  ["campo de força", DAVI_CIBER, { expr: "smug", field: 1, fieldHit: 0.8, armL: [20, 30] }],
  ["androide", ANDROIDE, { expr: "smile", turn: 0.3, armR: [12, -40], handR: "open" }],
  ["professor", PROFESSOR, { expr: "smug", turn: -0.35, armL: [30, 95], handL: "relaxed" }],
  ["melhor amigo", AMIGO, { expr: "neutral", turn: 0.4, armL: [10, 70], handL: "hold" }],
  ["a garota", GAROTA, { expr: "worried", turn: -0.4 }],
];
export const CAST_W = 3600, CAST_H = 1750;

export const CastSheet: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  const [h] = useState(() => delayRender("cast9"));
  useEffect(() => {
    const g = ref.current!.getContext("2d")!;
    const bg = g.createLinearGradient(0, 0, 0, CAST_H); bg.addColorStop(0, "#292c52"); bg.addColorStop(1, "#151438");
    g.fillStyle = bg; g.fillRect(0, 0, CAST_W, CAST_H);
    ROW.forEach(([name, look, pose], i) => {
      g.save(); g.translate(i * 450 - 75, 40);
      g.fillStyle = "rgba(0,0,0,0.25)"; g.beginPath(); g.ellipse(300, 975, 150, 18, 0, 0, Math.PI * 2); g.fill();
      paperHuman(new Pen(g), look, pose); g.restore();
      g.fillStyle = "#e9e6f5"; g.font = "bold 38px Arial"; g.textAlign = "center"; g.fillText(name, i * 450 + 225, 1100);
    });
    // closes: antes x depois (olhos), androide x Davi, professor
    const heads: [string, PaperLook, PaperPose][] = [["antes", DAVI_ANTES, { expr: "nervous" }], ["depois", DAVI_SEM_LIMITE, { expr: "angry" }], ["androide", ANDROIDE, { expr: "smile" }], ["professor", PROFESSOR, { expr: "smug", look: [1, 0] }]];
    heads.forEach(([n, look, pose], i) => {
      g.save(); g.translate(i * 900 + 450, 1420); g.scale(2.1, 2.1); paperHead(new Pen(g), look, pose, [0, 0], 0); g.restore();
      g.fillStyle = "#e9e6f5"; g.font = "bold 36px Arial"; g.textAlign = "center"; g.fillText(n, i * 900 + 450, 1720);
    });
    continueRender(h);
  }, [h]);
  return <AbsoluteFill><canvas ref={ref} width={CAST_W} height={CAST_H} /></AbsoluteFill>;
};
