// Folha de modelo do boneco de papel recortado (para aprovar antes de pôr no vídeo).
// Linha 1: corpo inteiro (rapaz em várias poses + outros 3 visuais). Linha 2: catálogo de expressões.
import React, { useEffect, useRef, useState } from "react";
import { AbsoluteFill, continueRender, delayRender } from "remotion";
import { Pen } from "../pisa/toon";
import { paperHuman, paperHead, PaperPose, PaperLook, PExpr, RAPAZ_P, MENINA_P, MENINO_P, MOCA_P } from "../../base/boneco";

const BODIES: [string, PaperLook, PaperPose][] = [
  ["frente", RAPAZ_P, { expr: "neutral" }],
  ["3/4 andando", RAPAZ_P, { turn: 0.5, expr: "smile", armL: [14, 12], armR: [-10, 8], legL: [10, 0.2], legR: [-6, 0] }],
  ["perfil", RAPAZ_P, { turn: 1, expr: "neutral", armR: [20, 30] }],
  ["susto", RAPAZ_P, { expr: "shock", armL: [130, 40], armR: [130, 40], handL: "open", handR: "open", legL: [8, 0.3], legR: [8, 0.3], lift: -40 }],
  ["explicando", RAPAZ_P, { turn: -0.3, expr: "grin", armR: [20, 75], handR: "point", armL: [10, 60], handL: "fist" }],
  ["menina", MENINA_P, { turn: 0.25, expr: "laugh", armL: [150, 30], handL: "open" }],
  ["menino", MENINO_P, { turn: -0.5, expr: "angry", armL: [40, 100], armR: [40, 100], handL: "fist", handR: "fist" }],
  ["moça", MOCA_P, { turn: 0.6, expr: "smug", armR: [-12, 20] }],
];
const EXPRS: PExpr[] = ["neutral", "smile", "grin", "laugh", "surprise", "shock", "angry", "sad", "worried", "nervous", "smug", "effort"];
const NAMES: Record<PExpr, string> = { neutral: "neutro", smile: "sorriso", grin: "alegre", laugh: "gargalhada", surprise: "surpresa", shock: "susto", angry: "bravo", sad: "triste", worried: "preocupado", nervous: "nervoso", smug: "convencido", effort: "esforço" };
export const PSHEET_W = 3600, PSHEET_H = 2050;

export const PaperSheet: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  const [h] = useState(() => delayRender("psheet"));
  useEffect(() => {
    const g = ref.current!.getContext("2d")!;
    // fundo de noite índigo (a base de cor das referências) para mostrar o filete de luz
    const bg = g.createLinearGradient(0, 0, 0, PSHEET_H);
    bg.addColorStop(0, "#292c52"); bg.addColorStop(1, "#151438");
    g.fillStyle = bg; g.fillRect(0, 0, PSHEET_W, PSHEET_H);
    BODIES.forEach(([name, look, pose], i) => {
      g.save(); g.translate(i * 450 - 75, 40);
      g.fillStyle = "rgba(0,0,0,0.25)"; g.beginPath(); g.ellipse(300, 975, 150, 18, 0, 0, Math.PI * 2); g.fill();
      paperHuman(new Pen(g), look, pose);
      g.restore();
      g.fillStyle = "#e9e6f5"; g.font = "bold 40px Arial"; g.textAlign = "center"; g.fillText(name, i * 450 + 225, 1100);
    });
    EXPRS.forEach((e, i) => {
      g.save(); g.translate(i * 300 + 150, 1450); g.scale(1.45, 1.45);
      paperHead(new Pen(g), RAPAZ_P, { expr: e, look: e === "smug" ? [1, 0] : [0, 0] }, [0, 0], e === "worried" ? -0.25 : 0);
      g.restore();
      g.fillStyle = "#e9e6f5"; g.font = "bold 34px Arial"; g.textAlign = "center"; g.fillText(NAMES[e], i * 300 + 150, 1640);
    });
    g.fillStyle = "rgba(233,230,245,0.55)"; g.font = "28px Arial"; g.textAlign = "left";
    g.fillText("Boneco de papel recortado 2.5D: peças chapadas nas juntas, filete de luz, trama de canvas, rosto 2D. Estampa @Rickidiculo na camiseta.", 40, 1990);
    continueRender(h);
  }, [h]);
  return <AbsoluteFill><canvas ref={ref} width={PSHEET_W} height={PSHEET_H} /></AbsoluteFill>;
};
