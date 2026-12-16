// TESTE DO KIT DE EDIÇÃO (9 s, 1080 x 1920, 60 q/s): cena aleatória com legenda, tremor, punch-in, whip pan e sons no quadro do contato.
import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { usarAnatomia } from "../microondas/paper";
import { usarCamadaPelaMao, usarIKMacio } from "../../bonecos/papel25";
import { Grao } from "../../bonecos/Grao";
import { desenharLegenda } from "../../edicao/legenda";
import { punch, tremor, whip } from "../../edicao/camera";
import { inicioDoSom } from "../../edicao/som";
import { assinatura, telaDe } from "../ivou6/nucleo";
import { CORTE, ENFASES, FPS, H, IMPACTOS, LEG, QUEDAS, SONS, W, camera, pintaCena } from "./cena";

usarIKMacio(); usarCamadaPelaMao();
const desenhar = (g: CanvasRenderingContext2D, T: number) => {
  usarAnatomia(true);
  const w = whip(T, CORTE, 12), tr = tremor(IMPACTOS, T, W), k = punch(ENFASES, T);
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  const cena = (Tc: number, dx: number) => {
    g.save(); g.translate(W / 2 + tr.dx + dx, H / 2 + tr.dy); g.rotate((tr.giro * Math.PI) / 180); g.scale(k * 1.03, k * 1.03); g.translate(-W / 2, -H / 2); // 3% de sobra: o tremor nunca mostra a borda
    if (w.borrao > 0.5) g.filter = `blur(${w.borrao.toFixed(1)}px)`;
    pintaCena(g, Tc, telaDe(camera(Tc))); g.restore(); g.filter = "none";
  };
  if (w.ativo) { cena(Math.min(T, CORTE - 0.001), w.dxA); cena(Math.max(T, CORTE), w.dxB); } else cena(T, 0); // no whip, as duas cenas coladas
  desenharLegenda(g, LEG, T); assinatura(g); // legenda e assinatura fora do tremor: texto sempre firme
};
export const TesteEdicao: React.FC = () => {
  const f = useCurrentFrame(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { desenhar(ref.current!.getContext("2d")!, f / FPS); }, [f]);
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <canvas ref={ref} width={W} height={H} style={{ width: "100%", height: "100%" }} />
      <Grao />
      {QUEDAS.map((b, i) => (
        <React.Fragment key={i}>
          <Sequence from={inicioDoSom(b.t, SONS.vento)} durationInFrames={30}><Audio src={staticFile(SONS.vento.arq)} volume={0.5} /></Sequence>
          <Sequence from={inicioDoSom(b.t, i ? SONS.explosao : SONS.soco)} durationInFrames={90}><Audio src={staticFile((i ? SONS.explosao : SONS.soco).arq)} volume={i ? 0.9 : 0.8} /></Sequence>
        </React.Fragment>
      ))}
    </AbsoluteFill>
  );
};
export const TESTE_EDICAO_DUR = 540;
