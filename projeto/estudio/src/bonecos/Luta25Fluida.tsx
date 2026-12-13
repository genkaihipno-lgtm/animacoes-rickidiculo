// LUTA 2.5D FLUIDA (1080 x 1920, 60 quadros por segundo): mundo 3D do Ivou atrás, bonecos e poderes na frente. Cena: luta25FluidaCena.ts.
import React, { useEffect, useMemo, useRef, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, getInputProps, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Kit, loadKit } from "../mundos/ivou/mundo";
import { MundoFundo } from "./LutaScifi";
import { emQ } from "./luta60";
import { L25F_DUR, cam25f, desenhar25f, luzes25f } from "./luta25FluidaCena";

const W = 1080, H = 1920;
const Bonecos: React.FC = () => { const f = useCurrentFrame(), ref = useRef<HTMLCanvasElement>(null), h = useMemo(() => delayRender(`l25f ${f}`), [f]); useEffect(() => { desenhar25f(ref.current!.getContext("2d")!, emQ(f)); continueRender(h); }, [f, h]); return <canvas ref={ref} width={W} height={H} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />; };
export const Luta25Fluida: React.FC = () => {
  const so2d = (getInputProps() as { so2d?: boolean }).so2d, [kit, setKit] = useState<Kit | null>(null), [h] = useState(() => delayRender("kit", { timeoutInMilliseconds: 120000 }));
  useEffect(() => { if (so2d) { continueRender(h); return; } loadKit().then((k) => { setKit(k); continueRender(h); }); }, [h, so2d]);
  return (
    <AbsoluteFill style={{ background: "#8fb3c9" }}>
      {kit ? (
        <ThreeCanvas width={W} height={H} shadows camera={{ fov: 50, near: 0.03, far: 800 }} gl={{ alpha: false, antialias: false, stencil: false, powerPreference: "high-performance", toneMappingExposure: 1 }}>
          <MundoFundo kit={kit} cam={(f) => cam25f(emQ(f))} luzes={(f) => luzes25f(emQ(f))} desfoque={() => 4} horario="tarde" tempo={(f) => f / 60} />
        </ThreeCanvas>
      ) : null}
      <Bonecos />
      <div style={{ position: "absolute", right: 40, top: 1250, fontFamily: "Impact, sans-serif", fontSize: 34, color: "rgba(255,255,255,0.3)" }}>@Rickidiculo</div>
    </AbsoluteFill>
  );
};
/** REVISÃO: quadros seguidos sem o mundo. PROPS {"de":0,"n":72,"passo":3} (quadros de 60 por segundo) */
export const Luta25FluidaFolha: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null), h = useMemo(() => delayRender("mov", { timeoutInMilliseconds: 170000 }), []);
  useEffect(() => {
    const { de = 0, n = 48, passo = 6 } = getInputProps() as { de?: number; n?: number; passo?: number }, g = ref.current!.getContext("2d")!, c = document.createElement("canvas"); c.width = W; c.height = H; const q = c.getContext("2d")!;
    for (let i = 0; i < n; i++) { const f = de + i * passo; if (f >= L25F_DUR) break; desenhar25f(q, emQ(f)); const x = (i % 12) * 220, y = Math.floor(i / 12) * 391; g.fillStyle = i % 2 ? "#7f93b8" : "#8da2c6"; g.fillRect(x, y, 220, 391); g.drawImage(c, x, y, 220, 391); g.fillStyle = "#fff"; g.font = "700 15px sans-serif"; g.fillText(`${f} (${emQ(f)})`, x + 4, y + 16); }
    continueRender(h);
  }, [h]);
  return <canvas ref={ref} width={2640} height={1564} />;
};
