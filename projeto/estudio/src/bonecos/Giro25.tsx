// TESTE DO BONECO 2.5D: o Ivou gira o corpo inteiro e dá um soco para a câmera. Cena em giro25Cena.ts, boneco em papel25.ts.
import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { AbsoluteFill, continueRender, delayRender, getInputProps, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Kit, loadKit } from "../mundos/ivou/mundo";
import { MundoFundo } from "./LutaScifi";
import type { Cam3 } from "./lutaScifiCena";
import { D25_FRAMES, camDupla, desenharDupla } from "./dupla25Cena";
import { G25_FRAMES, G25_H, G25_W, camGiro, desenharGiro } from "./giro25Cena";
import { IVOU } from "../videos/ivou5/cast";
import { DAVI_ANTES, DAVI_CIBER } from "../videos/davi9/cast";
import { POSE0, Pose25, boneco25, esqueleto, sombra25 } from "./papel25";

/** PROPS {"quem":"davi"} troca o personagem.
 *  FOLHA: o boneco em volta toda (linha 1 e 2), a câmera de cima/baixo e poses de luta */
const CW = 270, CH = 400;
export const Folha25: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null), h = useMemo(() => delayRender("folha25"), []);
  useEffect(() => {
    const davi = (getInputProps() as { quem?: string }).quem === "davi", g = ref.current!.getContext("2d")!; g.fillStyle = "#8fb3c9"; g.fillRect(0, 0, CW * 8, CH * 4);
    const guarda: Partial<Pose25> = { lx: -20, ly: -40, lz: 150, rx: -30, ry: -60, rz: 110, lPunho: 1, rPunho: 1, lPalma: 0.2, rPalma: 0.2, sobrDentro: 9, sobrFora: -5, sorriso: -0.2, y: -25, lAbre: 70, rAbre: 70 };
    const casos: [Partial<Pose25>, number, number][] = [];
    for (let i = 0; i < 16; i++) casos.push([{ giro: i * 22.5, peL: i * 22.5, peR: i * 22.5 }, 8, 4.2]);
    for (let i = 0; i < 8; i++) casos.push([{ ...guarda, giro: i * 45, peL: i * 45, peR: i * 45 }, i % 2 ? 25 : 5, 4.2]);
    casos.push([{ ...guarda, torcao: 45, lx: 190, ly: 10, lz: 190, lPalma: 1, boca: 1, frente: 10 }, 4, 1.9], [{ ...guarda, torcao: -50 }, 4, 3.6], [{ torcao: 50, cabGiro: 30 }, 4, 3.6], [{ giro: 180, torcao: 40, cabGiro: 60 }, 4, 3.6],
      [{ lx: 80, ly: 240, lz: 20, rx: 80, ry: 240, rz: 20, lPunho: 0, rPunho: 0, boca: 1, sorriso: 1 }, 4, 4.2], [{ giro: 60, frente: 45, y: -90, peL: 60, peR: 60 }, 4, 4.2], [{ dentes: 1, sobrDentro: 9, cabGiro: 35 }, 4, 1.8], [{ pisca: 1, cabGiro: -50, cabLado: 12 }, 4, 1.8]);
    const c = document.createElement("canvas"); c.width = CW * 2; c.height = CH * 2; const q = c.getContext("2d")!;
    casos.forEach(([a, el, d], i) => {
      const P = { ...POSE0, ...a }, cam = new THREE.PerspectiveCamera(30, CW / CH, 0.03, 50), e = (el * Math.PI) / 180, perto = d < 2.5, yy = perto ? 1.35 : 0.9;
      if (perto && a.torcao) cam.fov = 60; cam.position.set(0, yy + Math.sin(e) * d, Math.cos(e) * d); cam.lookAt(0, yy, 0); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
      q.clearRect(0, 0, CW * 2, CH * 2); const t = { cam, W: CW * 2, H: CH * 2 }, C = esqueleto(P, [0, 0, 0]); sombra25(q, C, t, 0); boneco25(q, davi ? (i % 8 === 7 && i > 16 ? DAVI_ANTES : DAVI_CIBER) : IVOU, P, C, t);
      g.drawImage(c, (i % 8) * CW, Math.floor(i / 8) * CH, CW, CH);
    });
    continueRender(h);
  }, [h]);
  return <canvas ref={ref} width={CW * 8} height={CH * 4} />;
};

type Desenha = (g: CanvasRenderingContext2D, f: number) => void;
const Boneco: React.FC<{ desenha: Desenha }> = ({ desenha }) => {
  const f = useCurrentFrame(), ref = useRef<HTMLCanvasElement>(null), h = useMemo(() => delayRender(`giro ${f}`), [f]);
  useEffect(() => { desenha(ref.current!.getContext("2d")!, f); continueRender(h); }, [f, h, desenha]);
  return <canvas ref={ref} width={G25_W} height={G25_H} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />;
};
const Cena25: React.FC<{ cam: (f: number) => Cam3; desfoque: (f: number) => number; desenha: Desenha }> = ({ cam, desfoque, desenha }) => {
  const [kit, setKit] = useState<Kit | null>(null), [h] = useState(() => delayRender("kit", { timeoutInMilliseconds: 120000 }));
  useEffect(() => { loadKit().then((k) => { setKit(k); continueRender(h); }); }, [h]);
  return (
    <AbsoluteFill style={{ background: "#8fb3c9" }}>
      {kit ? (
        <ThreeCanvas width={G25_W} height={G25_H} shadows camera={{ fov: 50, near: 0.03, far: 800 }} gl={{ alpha: false, antialias: false, stencil: false, powerPreference: "high-performance", toneMappingExposure: 1 }}>
          <MundoFundo kit={kit} cam={cam} desfoque={desfoque} horario="tarde" />
        </ThreeCanvas>
      ) : null}
      <Boneco desenha={desenha} />
      <div style={{ position: "absolute", right: 40, top: 1250, fontFamily: "Impact, sans-serif", fontSize: 34, color: "rgba(255,255,255,0.3)" }}>@Rickidiculo</div>
    </AbsoluteFill>
  );
};

export const Giro25: React.FC = () => <Cena25 cam={camGiro} desfoque={(f) => (f > 112 && f < 190 ? 9 : 5)} desenha={desenharGiro} />;
/** Davi e Ivou juntos: desvio em câmera lenta (dupla25Cena.ts) */
export const Dupla25: React.FC = () => <Cena25 cam={camDupla} desfoque={(f) => (f > 120 && f < 180 ? 8 : 5)} desenha={desenharDupla} />;

/** quadros seguidos, só o boneco ("cena":"dupla" para o teste com os dois). PROPS {"de":0,"n":36,"passo":1} */
export const Giro25Movimento: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null), h = useMemo(() => delayRender("mov25", { timeoutInMilliseconds: 170000 }), []);
  useEffect(() => {
    const { de = 0, n = 48, passo = 1, cena } = getInputProps() as { de?: number; n?: number; passo?: number; cena?: string }, dupla = cena === "dupla", g = ref.current!.getContext("2d")!, c = document.createElement("canvas"); c.width = G25_W; c.height = G25_H; const q = c.getContext("2d")!;
    for (let i = 0; i < n; i++) { const f = de + i * passo; if (f >= (dupla ? D25_FRAMES : G25_FRAMES)) break; (dupla ? desenharDupla : desenharGiro)(q, f); const x = (i % 12) * 180, y = Math.floor(i / 12) * 320; g.fillStyle = i % 2 ? "#8fb3c9" : "#9dbfd3"; g.fillRect(x, y, 180, 320); g.drawImage(c, x, y, 180, 320); g.fillStyle = "#123"; g.font = "700 16px sans-serif"; g.fillText(String(f), x + 4, y + 16); }
    continueRender(h);
  }, [h]);
  return <canvas ref={ref} width={2160} height={1600} />;
};
