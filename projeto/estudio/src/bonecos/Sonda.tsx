import React, { useEffect, useMemo, useRef } from "react";
import { continueRender, delayRender } from "remotion";
import { Pen } from "../videos/pisa/toon";
import { paperHuman, PaperPose } from "../videos/microondas/paper";
import { IVOU } from "../videos/ivou5/cast";
import { pose } from "./movimento";
const C: [string, Partial<PaperPose>][] = [
  ["fwdR 90,90", { fwdR: [90, 90] }], ["fwdL 90,90", { fwdL: [90, 90] }], ["fwdR 170", { fwdR: [170, 170] }], ["fwdR -40", { fwdR: [-40, -40] }],
  ["legR 30", { legR: [30, 0] }], ["legL 30", { legL: [30, 0] }], ["legR -30 .5", { legR: [-30, 0.5] }], ["lean 20", { lean: 20 }],
  ["armR 90,0", { armR: [90, 0] }], ["fwdR 90,0", { fwdR: [90, 0] }], ["L: fwdR 90", { turn: -1, fwdR: [90, 90] }], ["L: legR 30 lean20", { turn: -1, legR: [30, 0], lean: 20 }],
];
export const Sonda: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null); const h = useMemo(() => delayRender("s"), []);
  useEffect(() => { const g = ref.current!.getContext("2d")!; g.fillStyle = "#f3ead8"; g.fillRect(0, 0, 2400, 1200);
    C.forEach(([n, o], i) => { const x = (i % 6) * 400, y = Math.floor(i / 6) * 600; g.save(); g.translate(x + 20, y + 40); g.scale(0.5, 0.5); paperHuman(new Pen(g), IVOU, { ...pose("parado"), turn: 1, ...o } as PaperPose); g.restore(); g.fillStyle = "#000"; g.font = "30px sans-serif"; g.fillText(n, x + 20, y + 40); });
    continueRender(h); }, [h]);
  return <canvas ref={ref} width={2400} height={1200} />;
};
