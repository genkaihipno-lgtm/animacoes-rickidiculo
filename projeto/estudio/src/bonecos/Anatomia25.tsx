// FOLHA DE ANATOMIA: em cima o boneco 2.5D de antes, embaixo o mesmo com a anatomia de anime (corpo25.ts). PROPS {"quem":"ivou","mao":true}
import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { continueRender, delayRender, getInputProps } from "remotion";
import { IVOU } from "../videos/ivou5/cast";
import { DAVI_CIBER } from "../videos/davi9/cast";
import { CAIQUE_CORDA, DONA_LU } from "../videos/caique/cast";
import { Look25, POSE0, Pose25, boneco25, esqueleto, sombra25 } from "./papel25";

const CW = 360, CH = 600, vira = (a: number): Partial<Pose25> => ({ giro: a, peL: a, peR: a });
const G: Partial<Pose25> = { lx: -20, ly: -40, lz: 150, rx: -30, ry: -60, rz: 110, lPunho: 1, rPunho: 1, lPalma: 0.2, rPalma: 0.2, sobrDentro: 9, sobrFora: -5, sorriso: -0.2, y: -40, lAbre: 80, rAbre: 80, frente: 10 };
const CASOS: [Partial<Pose25>, number][] = [
  [{}, 4.2], [vira(50), 4.2], [vira(160), 4.2], [{ ...G, ...vira(40) }, 4.2],
  [{ ...G, ...vira(-28), torcao: 44, lx: 170, ly: 20, lz: 215, lPalma: 1, frente: 14, boca: 0.9, lFrente: 70, rFrente: -90 }, 4.2],
  [{ ...vira(70), y: 6, lado: -22, lSobe: 330, lFrente: 230, lAbre: 10, rAbre: 20, rx: 80, ry: -90, rz: -40, lx: 40, ly: -60, lz: 80, rPunho: 0.8, lPunho: 0.8 }, 4.4],
];
const MAOS: [Partial<Pose25>, number][] = [
  [{ lx: 10, ly: 30, lz: 150, lPunho: 0, lPalma: -0.6 }, 1.6], [{ lx: 10, ly: 30, lz: 150, lPunho: 1, lPalma: 0.9 }, 1.6], [{ lx: -30, ly: 10, lz: 235, lPunho: 1, lPalma: 1 }, 1.6],
  [{ lx: 60, ly: 20, lz: 140, lPunho: 0.35, lPalma: 0.5, lQuebra: 35 }, 1.6], [{ lx: 20, ly: 60, lz: 130, lPunho: 0.9, lAponta: 1, lPalma: 0.2 }, 1.6], [{ lx: -30, ly: 20, lz: 235, lPunho: 0, lPalma: -0.3, lQuebra: -60 }, 1.6],
];
export const Anatomia25: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null), h = useMemo(() => delayRender("anat", { timeoutInMilliseconds: 120000 }), []);
  useEffect(() => {
    const { quem = "caique", mao } = getInputProps() as { quem?: string; mao?: boolean }, L0: Look25 = quem === "ivou" ? IVOU : quem === "davi" ? DAVI_CIBER : quem === "lu" ? DONA_LU : CAIQUE_CORDA, g = ref.current!.getContext("2d")!;
    g.fillStyle = "#8fc3cf"; g.fillRect(0, 0, 2160, 1200); const c = document.createElement("canvas"); c.width = CW * 2; c.height = CH * 2; const q = c.getContext("2d")!;
    for (const novo of [0, 1]) (mao ? MAOS : CASOS).forEach(([a, d], i) => {
      const L: Look25 = { ...L0, anat: novo ? L0.anat ?? { musculo: quem === "ivou" ? 0.45 : 0.4, fem: quem === "lu" } : undefined }, P = { ...POSE0, ...a }, cam = new THREE.PerspectiveCamera(mao ? 40 : 30, CW / CH, 0.03, 50), yy = mao ? 1.3 : 0.88;
      cam.position.set(mao ? -0.25 : 0, yy + 0.12, d); cam.lookAt(mao ? -0.15 : 0, yy, 0); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
      q.clearRect(0, 0, CW * 2, CH * 2); const t = { cam, W: CW * 2, H: CH * 2 }, C = esqueleto(P, [0, 0, 0], L.anat); if (!mao) sombra25(q, C, t, 0); boneco25(q, L, P, C, t); g.drawImage(c, i * CW, novo * CH, CW, CH);
    });
    continueRender(h);
  }, [h]);
  return <canvas ref={ref} width={2160} height={1200} />;
};
