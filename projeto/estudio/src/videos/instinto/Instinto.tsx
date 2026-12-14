// "COMO DESPERTAR O INSTINTO SUPERIOR NA VIDA REAL?" (Caíque, 1920 x 1080 (16:9, YouTube), 60 quadros por segundo, 173,7 s)
// Mundo 3D do Caíque embaixo e os bonecos de papel (2D no dia a dia, 2.5D na luta) desenhados por cima, na mesma câmera.
import React, { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { AbsoluteFill, continueRender, delayRender, getInputProps, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { FundoCaique, Quadro3, TELA_GL, usaKit } from "../../mundos/caique/Fundo";
import { CENAS, cenaDe } from "./cenas";
import { FPS, G, H, QUADROS, W, assinatura, legenda, telaDe } from "./nucleo";

const CAM0 = { pos: [0, 1.5, 8] as [number, number, number], look: [0, 1, 0] as [number, number, number], fov: 40 };
/** tudo o que não é o mundo 3D, no segundo T */
export const desenhar = (g: G, T: number) => { const c = cenaDe(T); g.clearRect(0, 0, W, H); g.save(); c.pinta(g, T, telaDe(c.cam ? c.cam(T) : CAM0)); g.restore(); assinatura(g); legenda(g, T); };
const fundo = (f: number): Quadro3 => { const T = f / FPS, c = cenaDe(T), cam = c.cam ? c.cam(T) : CAM0; return { cam, est: c.est?.(T) ?? { hora: "dia" }, luzes: c.luzes?.(T), desfoque: c.desfoque ?? 3, foco: c.foco?.(T) ?? cam.look, t: T, pula: !c.cam }; };
const Bonecos: React.FC = () => { const ref = useRef<HTMLCanvasElement>(null), f = useCurrentFrame(); useLayoutEffect(() => { desenhar(ref.current!.getContext("2d")!, f / FPS); }, [f]); return <canvas ref={ref} width={W} height={H} style={{ position: "absolute", width: W, height: H }} />; };
export const Instinto: React.FC = () => { const kit = usaKit(); return <AbsoluteFill style={{ background: "#14142a" }}>{kit ? <ThreeCanvas width={W} height={H} shadows camera={{ fov: 50, near: 0.05, far: 3200 }} gl={TELA_GL}><FundoCaique kit={kit} q={fundo} /></ThreeCanvas> : null}<Bonecos /></AbsoluteFill>; };
export const INSTINTO_DUR = QUADROS;

/** REVISÃO sem o mundo 3D: PROPS {"ts":[1.2,3]} ou {"de":0,"n":24,"passo":0.1} ou {"cena":"tendao","n":12} */
export const InstintoFolha: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null), h = useMemo(() => delayRender("folha", { timeoutInMilliseconds: 170000 }), []);
  useEffect(() => {
    const p = getInputProps() as { ts?: number[]; de?: number; n?: number; passo?: number; cena?: string; cenas?: string[]; cols?: number }, n = p.n ?? 12, lista = p.cenas ? p.cenas.flatMap((x) => { const c = CENAS.find((k) => k.n === x)!, m = p.n ?? 6; return Array.from({ length: m }, (_, i) => c.de + ((i + 0.5) / m) * (c.ate - c.de)); }) : p.ts ?? Array.from({ length: n }, (_, i) => (p.de ?? 0) + i * (p.passo ?? 0.1));
    const g = ref.current!.getContext("2d")!, c = document.createElement("canvas"); c.width = W; c.height = H; const q = c.getContext("2d")!, cols = p.cols ?? 6, w = 2160 / cols, al = (w * 9) / 16;
    lista.forEach((T, i) => { desenhar(q, T); const x = (i % cols) * w, y = Math.floor(i / cols) * al; g.fillStyle = i % 2 ? "#7f93b8" : "#8da2c6"; g.fillRect(x, y, w, al); g.drawImage(c, x, y, w, al); g.fillStyle = "#fff"; g.font = "700 22px sans-serif"; g.fillText(T.toFixed(2), x + 6, y + 24); });
    continueRender(h);
  }, [h]);
  return <canvas ref={ref} width={2160} height={2560} />;
};
