// TESTE "TUDO EM 2.5D" x 2D (15 s, 1080 x 1920, 60 quadros). Mundo 3D do Ivou embaixo e o desenho por cima, na mesma câmera (igual ao Ivou6).
// Teste25Tudo = 2.5D · Teste25Tudo2D = 2D (cartões). PROPS {"ts":[1,2]} mostram só estes segundos (fotos).
import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { AbsoluteFill, continueRender, delayRender, getInputProps, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useFrame, useThree } from "@react-three/fiber";
import { BlendFunction, BloomEffect, EffectComposer, EffectPass, RenderPass, ToneMappingEffect, ToneMappingMode } from "postprocessing";
import { InkPass, noInkFallback } from "../pisa/ink";
import { LensBlur } from "../pisa/lensblur";
import { GradeEffect, GRADES } from "../pisa/grade";
import { Kit, MundoIvou, loadKit } from "../../mundos/ivou/mundo";
import { usarAnatomia } from "../microondas/paper";
import { Grao } from "../../bonecos/Grao";
import { G, H, W, assinatura, telaDe, texto } from "../ivou6/nucleo";
import { EST, FPS, QUADROS, camera, gente2d, pinta25, pinta2d } from "./cena";

type Modo = "25" | "2d";
const useT = () => { const f = useCurrentFrame(), ts = (getInputProps() as { ts?: number[] }).ts; return ts ? ts[Math.min(ts.length - 1, f)] : f / FPS; };
const desenhar = (g: G, T: number, modo: Modo) => { usarAnatomia(true); g.clearRect(0, 0, W, H); const tela = telaDe(camera(T)); g.save(); (modo === "25" ? pinta25 : pinta2d)(g, T, tela); g.restore(); texto(g, modo === "25" ? "2.5D" : "2D", 120, 250, 70, modo === "25" ? "#5ff0e0" : "#ffd84a", { alfa: 0.9 }); assinatura(g); };
const makeBloom = () => { const b = new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.6, luminanceThreshold: 1.0, luminanceSmoothing: 0.2, mipmapBlur: true, levels: 6, radius: 0.6 }), mip = b.mipmapBlurPass, setSize = mip.setSize.bind(mip); mip.setSize = (w: number, h: number) => setSize(Math.round((1920 * w) / Math.max(h, 1)), 1920); return b; };
const fwd = new THREE.Vector3(), fpt = new THREE.Vector3();
const Mundo: React.FC<{ kit: Kit; modo: Modo }> = ({ kit, modo }) => {
  const T = useT(), { camera: cam0, scene } = useThree(), gl = useThree((s) => s.gl), size = useThree((s) => s.size), mundo = useMemo(() => new MundoIvou(kit), [kit]);
  const fx = useMemo(() => ({ ink: new InkPass(scene, cam0 as THREE.PerspectiveCamera), lens: new LensBlur({ maxCoC: 24, nearScale: 1.2 }), bloom: makeBloom(), tone: new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }), grade: new GradeEffect(GRADES.golden, 0.3) }), [cam0, scene]);
  useEffect(() => () => fx.ink.dispose(), [fx]);
  const composer = useMemo(() => { const c = new EffectComposer(gl, { multisampling: 4, frameBufferType: THREE.HalfFloatType }); c.addPass(new RenderPass(scene, cam0)); c.addPass(fx.ink); c.addPass(new EffectPass(cam0, fx.lens.pre)); c.addPass(new EffectPass(cam0, fx.lens.main)); c.addPass(new EffectPass(cam0, fx.bloom, fx.tone, fx.grade)); return c; }, [gl, scene, cam0, fx]);
  useEffect(() => { composer.setSize(size.width, size.height); }, [composer, size]); useEffect(() => () => { composer.removeAllPasses(); }, [composer]);
  useFrame((_, dt) => { const pc = cam0 as THREE.PerspectiveCamera; for (const ps of composer.passes) { const u = (ps.fullscreenMaterial as THREE.ShaderMaterial | undefined)?.uniforms; if (u?.cameraNear && u?.cameraFar) { u.cameraNear.value = pc.near; u.cameraFar.value = pc.far; } } composer.render(dt); }, 1);
  usarAnatomia(true);
  const cam = cam0 as THREE.PerspectiveCamera, k = camera(T), gente = modo === "2d" ? gente2d(T, telaDe(k)) : [];
  mundo.update(cam, k, T, gente, [], { ...EST, robo: { pos: [105.95, 0.785, -10.45], ry: 0.3 } } as Parameters<MundoIvou["update"]>[5]); noInkFallback(mundo.root);
  cam.getWorldDirection(fwd); fpt.set(106.6, 1.2, -9.7); fx.lens.focus = Math.max(0.05, fpt.sub(cam.position).dot(fwd)); fx.lens.cInf = 0;
  return <primitive object={mundo.root} dispose={null} />;
};
const Desenho: React.FC<{ modo: Modo }> = ({ modo }) => { const ref = useRef<HTMLCanvasElement>(null), T = useT(); useLayoutEffect(() => { desenhar(ref.current!.getContext("2d")!, T, modo); }, [T, modo]); return <canvas ref={ref} width={W} height={H} style={{ position: "absolute", width: W, height: H }} />; };
let seguro = false;
const canvasSeguro = () => { if (seguro) return; seguro = true; const P = HTMLCanvasElement.prototype, o = P.getContext as (...a: unknown[]) => unknown; (P as { getContext: unknown }).getContext = function (this: HTMLCanvasElement, t: string, a?: object) { return o.call(this, t, t === "2d" ? { ...a, willReadFrequently: true } : a); }; };
const Teste: React.FC<{ modo: Modo }> = ({ modo }) => {
  canvasSeguro();
  const [kit, setKit] = useState<Kit | null>(null), [h] = useState(() => delayRender("mundo ivou", { timeoutInMilliseconds: 170000 })); useEffect(() => { loadKit().then((k) => { setKit(k); continueRender(h); }); }, [h]);
  return <AbsoluteFill style={{ background: "#14142a" }}>{kit ? <ThreeCanvas width={W} height={H} shadows gl={{ alpha: false, antialias: false, stencil: false, powerPreference: "high-performance", toneMappingExposure: 1.0 }} camera={{ fov: 50, near: 0.03, far: 800 }}><Mundo kit={kit} modo={modo} /></ThreeCanvas> : null}<Desenho modo={modo} /><Grao /></AbsoluteFill>;
};
export const Teste25Tudo: React.FC = () => <Teste modo="25" />;
export const Teste25Tudo2D: React.FC = () => <Teste modo="2d" />;
export const TESTE25_DUR = QUADROS;
