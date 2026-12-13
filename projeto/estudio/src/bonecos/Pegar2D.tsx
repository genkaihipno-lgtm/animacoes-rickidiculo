// Vídeo de teste (Pegar2D, 1080 x 1920, 30 fps): pescoço reto, os dois braços de lado, rosto feminino, pegada de cada objeto, pegar e colocar.
import React, { useLayoutEffect, useRef } from "react";
import { useCurrentFrame } from "remotion";
import { Pen } from "../videos/pisa/toon";
import { PaperLook, PaperPose, paperHuman } from "../videos/microondas/paper";
import { COSTUREIRA, IVOU, NARA } from "../videos/ivou5/cast";
import { DAVI_ANTES } from "../videos/davi9/cast";
import { comAnatomia } from "./corpo2d";
import { PEGADAS } from "./pegadas";
import { Pegar, pegarColocar } from "./pegar";
import type { Objeto } from "./objetos";

const A = [comAnatomia(IVOU), comAnatomia(NARA), comAnatomia(DAVI_ANTES), comAnatomia(COSTUREIRA)];
const OBJ: [Objeto, string, string][] = [["xicara", "Xícara", "dedos na alça, polegar em cima"], ["copo", "Copo", "dedos de um lado, polegar do outro"], ["celular", "Celular", "apoiado na palma"], ["livro", "Livro", "uma mão embaixo da lombada, a outra ajuda"], ["microfone", "Microfone", "no cabo, apontado para a boca"], ["sacola", "Sacola", "gancho, com o braço esticado"], ["guardaChuva", "Guarda-chuva", "cabo na altura do peito"], ["vassoura", "Vassoura", "duas mãos separadas no cabo"], ["lupa", "Lupa", "indicador guiando o cabo"], ["controle", "Controle", "duas mãos, polegares em cima"]];
const C1 = 150, N = 24, C2 = C1 + OBJ.length * N;
export const PEGAR2D_DUR = C2 + 190;
const suave = (x: number) => { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); };
const texto = (g: CanvasRenderingContext2D, a: string, b = "") => {
  g.textAlign = "center"; g.fillStyle = "#0d3d44"; g.font = "800 62px 'Segoe UI', Arial"; g.fillText(a, 540, 250); g.font = "600 38px 'Segoe UI', Arial"; g.fillText(b, 540, 312);
};
const boneco = (g: CanvasRenderingContext2D, L: PaperLook, o: PaperPose, x: number, y: number, k: number) => {
  g.save(); g.translate(x, y); g.fillStyle = "rgba(0,45,50,.25)"; g.beginPath(); g.ellipse(0, 4, 130 * k, 18 * k, 0, 0, 7); g.fill(); g.scale(k, k); g.translate(-300, -975); paperHuman(new Pen(g), L, o); g.restore();
};
/** piscada e respiração, para ninguém ficar parado */
const vivo = (f: number, s: number): PaperPose => { const b = (f + s * 37) % 96; return { breathe: (f + s * 20) / 84, fase: f / 30, blink: b < 6 ? Math.sin((b / 6) * Math.PI) : 0 }; };
export const Pegar2D: React.FC = () => {
  const f = useCurrentFrame(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext("2d")!; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = "#9fd0d8"; g.fillRect(0, 0, 1080, 1920); g.fillStyle = "#7fb9c2"; g.fillRect(0, 1330, 1080, 590);
    if (f < C1) {
      const gi = (f < 20 ? 0 : suave((f - 20) / 110) * 4), t = gi > 2 ? gi - 4 : gi; texto(g, "Pescoço reto", "e os dois braços aparecem de lado");
      [0, 1].forEach((i) => boneco(g, A[i], { ...vivo(f, i), turn: t, perfil: true, expr: i ? "smile" : "neutral" }, 290 + i * 500, 1440, 1.22));
    } else if (f < C2) {
      const q = f - C1, i = Math.floor(q / N), [b, n, d] = OBJ[i]; texto(g, n, d);
      const e = suave((q % N) / 5), o: PaperPose = { propR: b, handR: "hold", expr: "smile" }; g.globalAlpha = 1;
      boneco(g, A[(i * 2 + 1) % 4], { ...vivo(f, 1), ...o, turn: 0, look: [0.3, 0.6] }, 290, 1440 + (1 - e) * 14, 1.22); boneco(g, A[(i * 2) % 4], { ...vivo(f, 2), ...o, turn: 0.9, perfil: true }, 780, 1440 + (1 - e) * 14, 1.22);
    } else {
      const q = f - C2; texto(g, "Pegar e colocar", "olha, abre a mão, encosta, fecha e só então levanta");
      const copo: Pegar = { prop: "xicara", lado: 1, de: [466, 552], para: [488, 552], inicio: 14, segura: 46 }, sac: Pegar = { prop: "livro", cor: "#e9a23b", lado: -1, de: [136, 535], para: [122, 535], inicio: 34, segura: 40 };
      const a = pegarColocar(q, copo), b = pegarColocar(q, sac);
      const K = 1.22, my = 1440 - (975 - (975 - (975 - 578) * 0.86)) * K; g.fillStyle = "#7a4f2c"; for (const x of [400, 660]) g.fillRect(x, my, 24, 1440 - my); g.fillStyle = "#a36d3f"; g.fillRect(345, my, 390, 30); g.fillStyle = "#8a5a34"; g.fillRect(345, my + 24, 390, 8);
      boneco(g, A[0], { ...vivo(f, 0), expr: "smile", turn: 0.7, ...a.pose }, 235, 1440, K); boneco(g, A[1], { ...vivo(f, 1), expr: "smile", turn: -0.7, ...b.pose }, 845, 1440, K);
    }
    g.textAlign = "left"; g.fillStyle = "rgba(13,61,68,.4)"; g.font = "600 30px 'Segoe UI', Arial"; g.fillText("@Rickidiculo", 60, 160);
  }, [f]);
  return <canvas ref={ref} width={1080} height={1920} style={{ width: "100%" }} />;
};
