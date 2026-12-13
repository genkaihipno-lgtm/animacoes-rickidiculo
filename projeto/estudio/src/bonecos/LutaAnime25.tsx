// LUTA DE TESTE NO JEITO DO ANIME: componente. A cena está em lutaAnimeCena.ts, a anatomia em corpo25.ts, a energia em kiAnime.ts.
import React, { useEffect, useMemo, useRef, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, getInputProps, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Kit, loadKit } from "../mundos/ivou/mundo";
import { MundoFundo } from "./LutaScifi";
import { CORTES, LA_FRAMES, camAnime, desenharAnime, luzesAnime } from "./lutaAnimeCena";

const W = 1080, H = 1920;
const Bonecos: React.FC = () => {
  const f = useCurrentFrame(), ref = useRef<HTMLCanvasElement>(null), h = useMemo(() => delayRender(`anime ${f}`), [f]);
  useEffect(() => { desenharAnime(ref.current!.getContext("2d")!, f); continueRender(h); }, [f, h]);
  return <canvas ref={ref} width={W} height={H} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />;
};
export const LutaAnime25: React.FC = () => {
  const [kit, setKit] = useState<Kit | null>(null), [h] = useState(() => delayRender("kit", { timeoutInMilliseconds: 120000 }));
  useEffect(() => { loadKit().then((k) => { setKit(k); continueRender(h); }); }, [h]);
  return (
    <AbsoluteFill style={{ background: "#8fb3c9" }}>
      {kit ? (
        <ThreeCanvas width={W} height={H} shadows camera={{ fov: 50, near: 0.03, far: 800 }} gl={{ alpha: false, antialias: false, stencil: false, powerPreference: "high-performance", toneMappingExposure: 1 }}>
          <MundoFundo kit={kit} cam={camAnime} luzes={luzesAnime} desfoque={(q) => (q >= CORTES[5] || (q >= CORTES[2] && q < CORTES[3]) ? 10 : 5)} horario="tarde" />
        </ThreeCanvas>
      ) : null}
      <Bonecos />
      <div style={{ position: "absolute", right: 40, top: 1250, fontFamily: "Impact, sans-serif", fontSize: 34, color: "rgba(255,255,255,0.3)" }}>@Rickidiculo</div>
    </AbsoluteFill>
  );
};
/** quadros seguidos, sem o mundo. PROPS {"de":0,"n":72,"passo":1} */
export const LutaAnimeMovimento: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null), h = useMemo(() => delayRender("mov", { timeoutInMilliseconds: 170000 }), []);
  useEffect(() => {
    const { de = 0, n = 72, passo = 4 } = getInputProps() as { de?: number; n?: number; passo?: number }, g = ref.current!.getContext("2d")!, c = document.createElement("canvas"); c.width = W; c.height = H; const q = c.getContext("2d")!;
    for (let i = 0; i < n; i++) { const f = de + i * passo; if (f >= LA_FRAMES) break; desenharAnime(q, f); const x = (i % 12) * 180, y = Math.floor(i / 12) * 320; g.fillStyle = i % 2 ? "#7f93b8" : "#8da2c6"; g.fillRect(x, y, 180, 320); g.drawImage(c, x, y, 180, 320); g.fillStyle = "#fff"; g.font = "700 18px sans-serif"; g.fillText(String(f), x + 4, y + 18); }
    continueRender(h);
  }, [h]);
  return <canvas ref={ref} width={2160} height={1920} />;
};
