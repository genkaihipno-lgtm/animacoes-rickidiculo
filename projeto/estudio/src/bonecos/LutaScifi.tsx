// LUTA SCI-FI DE TESTE (12 s): mundo 3D do Ivou à noite + bonecos e poderes numa tela 2D por cima, com a MESMA câmera.
// Os golpes acendem o mundo de verdade (acenderGolpe em pisa/shade.ts) e os bonecos (luzGolpe). Roteiro: lutaScifiCena.ts.
import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { AbsoluteFill, continueRender, delayRender, getInputProps, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useFrame, useThree } from "@react-three/fiber";
import { BlendFunction, BloomEffect, EffectComposer, EffectPass, RenderPass, ToneMappingEffect, ToneMappingMode } from "postprocessing";
import { InkPass, noInkFallback } from "../videos/pisa/ink";
import { LensBlur } from "../videos/pisa/lensblur";
import { acenderGolpe } from "../videos/pisa/shade";
import { MundoIvou, loadKit, Kit } from "../mundos/ivou/mundo";
import { Cam3, Luz3, MODO, PERTO, REVISAO_SCIFI, SC_FRAMES, SC_H, SC_W, camDe, desenharCena, luzesDe, planoEm } from "./lutaScifiCena";

/** o mundo do Ivou com contorno, desfoque e brilho. Reaproveitado por outros testes (Giro25) */
export type Cenario = { cam: (f: number) => Cam3; luzes?: (f: number) => Luz3[]; desfoque?: (f: number) => number; horario: "dia" | "tarde" | "noite"; /** quadro -> segundos (vídeo a 60 quadros: f / 60) */ tempo?: (f: number) => number };
export const MundoFundo: React.FC<{ kit: Kit } & Cenario> = ({ kit, cam: camera25, luzes, desfoque, horario, tempo }) => {
  const f = useCurrentFrame(), { camera, scene } = useThree(), gl = useThree((s) => s.gl), size = useThree((s) => s.size);
  const mundo = useMemo(() => new MundoIvou(kit), [kit]);
  const fx = useMemo(() => ({
    ink: new InkPass(scene, camera as THREE.PerspectiveCamera),
    lens: new LensBlur({ maxCoC: 24, nearScale: 1.2 }),
    bloom: new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.6, luminanceThreshold: 1.0, luminanceSmoothing: 0.2, mipmapBlur: true, levels: 6, radius: 0.6 }),
    tone: new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }),
  }), [camera, scene]);
  useEffect(() => () => fx.ink.dispose(), [fx]);
  const composer = useMemo(() => {
    const c = new EffectComposer(gl, { multisampling: 4, frameBufferType: THREE.HalfFloatType });
    c.addPass(new RenderPass(scene, camera)); c.addPass(fx.ink);
    c.addPass(new EffectPass(camera, fx.lens.pre)); c.addPass(new EffectPass(camera, fx.lens.main)); c.addPass(new EffectPass(camera, fx.bloom, fx.tone));
    return c;
  }, [gl, scene, camera, fx]);
  useEffect(() => { composer.setSize(size.width, size.height); }, [composer, size]);
  useEffect(() => () => { composer.removeAllPasses(); }, [composer]);
  useFrame((_, dt) => {
    const pc = camera as THREE.PerspectiveCamera;
    for (const ps of composer.passes) {
      const u = (ps.fullscreenMaterial as THREE.ShaderMaterial | undefined)?.uniforms;
      if (u?.cameraNear && u?.cameraFar) { u.cameraNear.value = pc.near; u.cameraFar.value = pc.far; }
    }
    composer.render(dt);
  }, 1);
  const cam = camera as THREE.PerspectiveCamera, c = camera25(f), dir = new THREE.Vector3();
  mundo.update(cam, c, tempo ? tempo(f) : f / 30, [], [], { horario, portaLan: 0 });
  noInkFallback(mundo.root);
  acenderGolpe(cam, luzes?.(f) ?? []);
  cam.getWorldDirection(dir);
  fx.lens.focus = Math.max(0.05, new THREE.Vector3(...c.look).sub(cam.position).dot(dir));
  fx.lens.cInf = desfoque?.(f) ?? 0;
  return <primitive object={mundo.root} dispose={null} />;
};

const Bonecos: React.FC = () => {
  const f = useCurrentFrame(), ref = useRef<HTMLCanvasElement>(null);
  const h = useMemo(() => delayRender(`cena ${f}`), [f]);
  useEffect(() => { desenharCena(ref.current!.getContext("2d")!, f); continueRender(h); }, [f, h]);
  return <canvas ref={ref} width={SC_W} height={SC_H} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />;
};
const Assinatura: React.FC = () => <div style={{ position: "absolute", right: 40, top: 1250, fontFamily: "Impact, sans-serif", fontSize: 34, color: "rgba(255,255,255,0.3)" }}>@Rickidiculo</div>;

/** PROPS {"so2d":true} desenha só os bonecos (rápido, para conferir poses) */
export const LutaScifi: React.FC = () => {
  const so2d = (getInputProps() as { so2d?: boolean }).so2d;
  const [kit, setKit] = useState<Kit | null>(null), [h] = useState(() => delayRender("kit", { timeoutInMilliseconds: 120000 }));
  useEffect(() => { if (so2d) { continueRender(h); return; } loadKit().then((k) => { setKit(k); continueRender(h); }); }, [h, so2d]);
  return (
    <AbsoluteFill style={{ background: "#1c2350" }}>
      {kit ? (
        <ThreeCanvas width={SC_W} height={SC_H} shadows camera={{ fov: 50, near: 0.03, far: 800 }}
          gl={{ alpha: false, antialias: false, stencil: false, powerPreference: "high-performance", toneMappingExposure: 1 }}>
          <MundoFundo kit={kit} cam={camDe} luzes={luzesDe} desfoque={(q) => (PERTO.has(planoEm(q).nome) ? 9 : 0)} horario="noite" />
        </ThreeCanvas>
      ) : null}
      <Bonecos />
      <Assinatura />
    </AbsoluteFill>
  );
};

/** a mesma luta com os bonecos 2.5D. Nas folhas de revisão: PROPS {"v25":true} */
export const Luta25: React.FC = () => { MODO.v25 = true; return <LutaScifi />; };
if ((getInputProps() as { v25?: boolean }).v25) MODO.v25 = true;

/** REVISÃO: a cena inteira em miniaturas (um quadro a cada 4) e a lista de avisos */
const N = 15, TW = 180, TH = 320;
export const SCR_W = N * TW, SCR_H = Math.ceil(SC_FRAMES / 4 / N) * TH + 400;
export const LutaScifiRevisao: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null), h = useMemo(() => delayRender("rev", { timeoutInMilliseconds: 170000 }), []);
  useEffect(() => {
    const g = ref.current!.getContext("2d")!, c = document.createElement("canvas"); c.width = SC_W; c.height = SC_H; const q = c.getContext("2d")!;
    g.fillStyle = "#1c2350"; g.fillRect(0, 0, SCR_W, SCR_H); REVISAO_SCIFI.length = 0;
    for (let f = 0, i = 0; f < SC_FRAMES; f += 4, i++) {
      desenharCena(q, f, true); const x = (i % N) * TW, y = Math.floor(i / N) * TH; g.fillStyle = i % 2 ? "#2a3268" : "#232a5c"; g.fillRect(x, y, TW, TH); g.drawImage(c, x, y, TW, TH);
      g.fillStyle = "#fff"; g.font = "700 15px sans-serif"; g.fillText(`${f} ${planoEm(f).nome}`, x + 4, y + 16);
    }
    g.font = "15px sans-serif"; REVISAO_SCIFI.slice(0, 60).forEach((t, i) => g.fillText(t, 10 + Math.floor(i / 20) * 900, SCR_H - 385 + (i % 20) * 19)); if (!REVISAO_SCIFI.length) g.fillText("sem avisos", 10, SCR_H - 385);
    continueRender(h);
  }, [h]);
  return <canvas ref={ref} width={SCR_W} height={SCR_H} />;
};

/** MOVIMENTO quadro a quadro: os quadros seguidos de um trecho, lado a lado. PROPS {"de":0,"n":40} */
export const LutaScifiMovimento: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null), h = useMemo(() => delayRender("mov", { timeoutInMilliseconds: 170000 }), []);
  useEffect(() => {
    const { de = 0, n = 45, passo = 1 } = getInputProps() as { de?: number; n?: number; passo?: number }, g = ref.current!.getContext("2d")!, c = document.createElement("canvas"); c.width = SC_W; c.height = SC_H; const q = c.getContext("2d")!;
    for (let i = 0; i < n; i++) { const f = de + i * passo; if (f >= SC_FRAMES) break; desenharCena(q, f); const x = (i % 15) * 180, y = Math.floor(i / 15) * 250; g.fillStyle = i % 2 ? "#2a3268" : "#232a5c"; g.fillRect(x, y, 180, 250); g.drawImage(c, 0, 250, 1080, 1500, x, y, 180, 250); g.fillStyle = "#fff"; g.font = "700 15px sans-serif"; g.fillText(`${f}`, x + 4, y + 16); }
    continueRender(h);
  }, [h]);
  return <canvas ref={ref} width={SCR_W} height={1500} />;
};
