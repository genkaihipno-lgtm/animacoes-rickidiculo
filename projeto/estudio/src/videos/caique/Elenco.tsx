// Folha do elenco (1 quadro): o Caíque por todos os lados, desperto, a mãe e a avó, em pose.
import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { continueRender, delayRender } from "remotion";
import { Look25, POSE0, Pose25, boneco25, esqueleto, naTela, sombra25 } from "../../bonecos/papel25";
import { CAIQUE, CAIQUE_CORDA, CAIQUE_DESPERTO, DONA_LU, DONA_LU_ARMADA, VO_DITA } from "./cast";

const CW = 360, CH = 660;
type Caso = { L: Look25; P: Partial<Pose25>; n: string; chin?: 0 | 1; brilho?: boolean };
const vira = (a: number): Partial<Pose25> => ({ giro: a, peL: a, peR: a });
const GINGA: Partial<Pose25> = { giro: -28, peL: -10, peR: -40, frente: 22, y: -78, lFrente: 70, rFrente: -120, lAbre: 70, rAbre: 60, lx: -40, ly: 10, lz: 150, rx: 110, ry: -120, rz: -50, lPunho: 0.2, rPunho: 0.2, cabGiro: 22, sobrDentro: 6, sorriso: 0.4 };
const ARMA: Partial<Pose25> = { ...vira(30), torcao: -34, cabGiro: 14, rx: 70, ry: 150, rz: -70, rPunho: 1, lx: 40, ly: -130, lz: 120, lPunho: 0, sobrDentro: 10, sobrFora: -6, sorriso: -0.5, dentes: 1, frente: -4, rFrente: -40, lFrente: 30 };
const CASOS: Caso[] = [
  { L: CAIQUE, P: {}, n: "CAÍQUE, 17" }, { L: CAIQUE, P: vira(60), n: "" }, { L: CAIQUE, P: vira(150), n: "" }, { L: CAIQUE_CORDA, P: GINGA, n: "GINGA" },
  { L: CAIQUE_CORDA, P: { ...vira(-20), frente: -34, lado: 16, y: -50, x: 20, lFrente: 30, rFrente: -30, lAbre: 75, rAbre: 75, lx: 100, ly: -140, lz: -40, rx: 110, ry: -120, rz: 20, lPunho: 0, rPunho: 0, sobrSobe: -8, boca: 0.5, olho: 1.1 }, n: "ESQUIVA" },
  { L: CAIQUE_DESPERTO, P: { ...vira(18), lx: 50, ly: -230, lz: 30, rx: 50, ry: -230, rz: 30, olho: 0.78, sorriso: 0.25, sobrDentro: 4 }, n: "DESPERTO", brilho: true },
  { L: DONA_LU, P: { lx: -10, ly: -170, lz: 40, rx: -10, ry: -170, rz: 40, lPunho: 0.6, rPunho: 0.6, sobrDentro: 7, sobrFora: -4, sorriso: -0.4 }, n: "DONA LU, A MÃE" }, { L: DONA_LU_ARMADA, P: ARMA, n: "O GOLPE", chin: 1 }, { L: DONA_LU, P: vira(150), n: "" },
  { L: VO_DITA, P: { sorriso: 0.9, olho: 0.8 }, n: "VÓ DITA, 70" }, { L: VO_DITA, P: { ...GINGA, sorriso: 1 }, n: "A MESTRA" }, { L: VO_DITA, P: { ...vira(-40), pisca: 1, lx: -48, ly: -120, lz: 130, rx: -48, ry: -120, rz: 130, lPunho: 0, rPunho: 0, sorriso: 0.5 }, n: "SILÊNCIO" },
];
export const ElencoCaique: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null), h = useMemo(() => delayRender("elenco"), []);
  useEffect(() => {
    const g = ref.current!.getContext("2d")!; g.fillStyle = "#8fc3cf"; g.fillRect(0, 0, 2160, 1500); g.fillStyle = "#e9d3a6"; g.fillRect(0, 560, 2160, 130); g.fillRect(0, 1280, 2160, 220);
    const c = document.createElement("canvas"); c.width = CW * 2; c.height = CH * 2; const q = c.getContext("2d")!;
    CASOS.forEach((k, i) => {
      const P = { ...POSE0, ...k.P }, cam = new THREE.PerspectiveCamera(30, CW / CH, 0.03, 50); cam.position.set(0, 1.25, 4.15); cam.lookAt(0, 0.9, 0); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
      q.clearRect(0, 0, CW * 2, CH * 2); const t = { cam, W: CW * 2, H: CH * 2 }, C = esqueleto(P, [0, 0, 0], k.L.anat);
      if (k.brilho) { const m = naTela(t, C.peito.o), gr = q.createRadialGradient(m.x, m.y, 40, m.x, m.y, 350); gr.addColorStop(0, "rgba(235,250,255,0.95)"); gr.addColorStop(0.5, "rgba(190,235,255,0.4)"); gr.addColorStop(1, "rgba(190,235,255,0)"); q.fillStyle = gr; q.fillRect(0, 0, CW * 2, CH * 2); }
      sombra25(q, C, t, 0); boneco25(q, k.L, P, C, t);
      if (k.chin !== undefined) { const m = naTela(t, C.mao[k.chin]); q.save(); q.translate(m.x, m.y); q.rotate(-0.5); q.fillStyle = k.L.shoes; q.strokeStyle = "#bfe0ff"; q.lineWidth = 5; q.beginPath(); q.ellipse(0, -62, 33, 88, 0, 0, 7); q.fill(); q.stroke(); q.strokeStyle = "#f4f1ea"; q.lineWidth = 11; q.lineCap = "round"; q.beginPath(); q.moveTo(-24, -44); q.lineTo(0, -104); q.lineTo(24, -44); q.stroke(); q.restore(); }
      const x = (i % 6) * CW, y = Math.floor(i / 6) * 730; g.drawImage(c, x, y, CW, CH);
      g.font = "40px Impact, sans-serif"; g.textAlign = "center"; g.lineWidth = 9; g.lineJoin = "round"; g.strokeStyle = "#14142a"; g.strokeText(k.n, x + CW / 2, y + 700); g.fillStyle = k.brilho ? "#bff2ff" : "#ffd400"; g.fillText(k.n, x + CW / 2, y + 700);
    });
    continueRender(h);
  }, [h]);
  return <canvas ref={ref} width={2160} height={1500} />;
};
