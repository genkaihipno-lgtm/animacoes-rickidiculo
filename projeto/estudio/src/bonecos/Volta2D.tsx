// VOLTA COMPLETA: cada personagem gira 360° com uma pose; em cima, o rosto de perto (antes x agora). 1080x1920, 12 s.
import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Pen } from "../videos/pisa/toon";
import { PaperLook, PaperPose, paperHuman } from "../videos/microondas/paper";
import { IVOU, NARA } from "../videos/ivou5/cast";
import { DAVI_CIBER } from "../videos/davi9/cast";
import { DONA_LU } from "../videos/caique/cast";
import { comAnatomia } from "./corpo2d";
import { NomePose, pose, vida } from "./movimento";

const CENAS: { l: PaperLook; antes: PaperLook; n: NomePose; x: PaperPose }[] = [
  { l: comAnatomia(IVOU), antes: IVOU, n: "parado", x: { armR: [14, -100], handR: "hold", propR: "xicara", expr: "smile" } },
  { l: comAnatomia(DAVI_CIBER), antes: DAVI_CIBER, n: "maosNaCintura", x: { expr: "smug" } },
  { l: comAnatomia(NARA, { fem: true }), antes: NARA, n: "parado", x: { armR: [14, -100], handR: "hold", propR: "livro", expr: "grin" } },
  { l: DONA_LU, antes: { ...DONA_LU, anat: undefined }, n: "acenando", x: { expr: "laugh" } },
];
const CADA = 90, FUNDO = ["#22a695", "#f0b92e", "#e2604a", "#4a7fd0"];
export const VOLTA_FRAMES = CADA * CENAS.length;
export const Volta2D: React.FC = () => {
  const f = useCurrentFrame(), ref = useRef<HTMLCanvasElement>(null), i = Math.min(CENAS.length - 1, Math.floor(f / CADA)), q = f % CADA, c = CENAS[i];
  useLayoutEffect(() => {
    const g = ref.current!.getContext("2d")!, w = Math.min(1, Math.max(0, (q - 10) / 70)), e = w * w * (3 - 2 * w), gr = e * 4, turn = gr > 2 ? gr - 4 : gr;
    g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = FUNDO[i]; g.fillRect(0, 0, 1080, 1920); g.fillStyle = "rgba(0,0,0,.2)"; g.beginPath(); g.ellipse(540, 1752, 230, 30, 0, 0, 7); g.fill();
    const o: PaperPose = { ...pose(c.n, vida(f, { seed: i + 2 })), ...c.x, perfil: true };
    g.setTransform(1.22, 0, 0, 1.22, 540 - 366, 1748 - 975 * 1.22); paperHuman(new Pen(g), c.l, { ...o, turn });
    const t2 = Math.sin(e * Math.PI * 2); // rosto: vai de um lado ao outro
    [c.antes, c.l].forEach((l, k) => {
      g.setTransform(1, 0, 0, 1, 0, 0); g.save(); g.beginPath(); g.roundRect(50 + k * 500, 200, 480, 400, 34); g.fillStyle = "#f7f1e3"; g.fill(); g.clip();
      g.translate(50 + k * 500 + 240 - 300 * 1.75, 200 + 235 - 340 * 1.75); g.scale(1.75, 1.75); paperHuman(new Pen(g), l, { turn: t2, perfil: true, expr: c.x.expr }); g.restore();
    });
    g.textAlign = "center"; g.font = "900 46px Arial Black, Arial"; g.fillStyle = "#fff"; g.fillText("ANTES", 290, 180); g.fillText("AGORA", 790, 180);
    g.globalAlpha = 0.4; g.font = "700 28px Arial"; g.fillText("@Rickidiculo", 540, 1830); g.globalAlpha = 1;
  });
  return <AbsoluteFill><canvas ref={ref} width={1080} height={1920} /></AbsoluteFill>;
};
