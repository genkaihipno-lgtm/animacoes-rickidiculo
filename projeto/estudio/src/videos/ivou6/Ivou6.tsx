// IVOU PARTE 6 (1080 x 1920, 60 quadros por segundo, 160,5 s). Mundo 3D do Ivou embaixo (com a gente de papel em cartão) e o desenho por cima, na mesma câmera.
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
import { CENAS } from "./cenas";
import { Cam, Cena, FPS, G, H, QUADROS, W, assinatura, legenda, telaDe } from "./nucleo";

const CAM0: Cam = { pos: [0, 1.5, 8], look: [0, 1, 0], fov: 40 };
export const cenaDe = (T: number): Cena => { let c = CENAS[0]; for (const x of CENAS) if (T >= x.de) c = x; return c; };
/** tudo o que não é o mundo 3D, no segundo T */
export const desenhar = (g: G, T: number) => { usarAnatomia(true); const c = cenaDe(T); g.clearRect(0, 0, W, H); g.save(); c.pinta?.(g, T, telaDe(c.cam ? c.cam(T) : CAM0)); g.restore(); if ((getInputProps() as { capa?: boolean }).capa) return; assinatura(g); if (!c.semLegenda) legenda(g, T); };

const makeBloom = () => { const b = new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.6, luminanceThreshold: 1.0, luminanceSmoothing: 0.2, mipmapBlur: true, levels: 6, radius: 0.6 }), mip = b.mipmapBlurPass, setSize = mip.setSize.bind(mip); mip.setSize = (w: number, h: number) => setSize(Math.round((1920 * w) / Math.max(h, 1)), 1920); return b; };
const fwd = new THREE.Vector3(), fpt = new THREE.Vector3();
const Mundo: React.FC<{ kit: Kit }> = ({ kit }) => {
  const f = useT() * FPS, { camera, scene } = useThree(), gl = useThree((s) => s.gl), size = useThree((s) => s.size), mundo = useMemo(() => new MundoIvou(kit), [kit]);
  const fx = useMemo(() => ({ ink: new InkPass(scene, camera as THREE.PerspectiveCamera), lens: new LensBlur({ maxCoC: 24, nearScale: 1.2 }), bloom: makeBloom(), tone: new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }), grade: new GradeEffect(GRADES.golden, 0.3) }), [camera, scene]);
  useEffect(() => () => fx.ink.dispose(), [fx]);
  const composer = useMemo(() => { const c = new EffectComposer(gl, { multisampling: 4, frameBufferType: THREE.HalfFloatType }); c.addPass(new RenderPass(scene, camera)); c.addPass(fx.ink); c.addPass(new EffectPass(camera, fx.lens.pre)); c.addPass(new EffectPass(camera, fx.lens.main)); c.addPass(new EffectPass(camera, fx.bloom, fx.tone, fx.grade)); return c; }, [gl, scene, camera, fx]);
  useEffect(() => { composer.setSize(size.width, size.height); }, [composer, size]); useEffect(() => () => { composer.removeAllPasses(); }, [composer]);
  const T = f / FPS, c = cenaDe(T), pula = !c.cam;
  useFrame((_, dt) => {
    if (pula) { gl.setClearColor("#14142a"); gl.clear(); return; } const pc = camera as THREE.PerspectiveCamera;
    for (const ps of composer.passes) { const u = (ps.fullscreenMaterial as THREE.ShaderMaterial | undefined)?.uniforms; if (u?.cameraNear && u?.cameraFar) { u.cameraNear.value = pc.near; u.cameraFar.value = pc.far; } } composer.render(dt);
  }, 1);
  const cam = camera as THREE.PerspectiveCamera;
  usarAnatomia(true); // em TODO quadro: se depender da cena anterior, cada bloco do render sai com um boneco diferente
  if (!pula) {
    const k = c.cam!(T), est = { horario: "dia", portaLan: 1, robo: { pos: [106.75, 0, -9.7], ry: 0.4 }, parte: 6, ...(c.est?.(T) ?? {}) } as Parameters<MundoIvou["update"]>[5];
    const alvo = mundo.update(cam, k, T, c.gente?.(T) ?? [], [], est); noInkFallback(mundo.root); if (k.roll) { cam.rotateZ(0); } cam.getWorldDirection(fwd); fpt.set(...(c.foco?.(T) ?? (alvo.toArray() as [number, number, number]))); fx.lens.focus = Math.max(0.05, fpt.sub(cam.position).dot(fwd)); fx.lens.cInf = 0;
  }
  return <primitive object={mundo.root} dispose={null} />;
};
/** modo FOTOS: PROPS {"ts":[1.2,3]} faz o quadro N mostrar o segundo ts[N] */
const useT = () => { const f = useCurrentFrame(), ts = (getInputProps() as { ts?: number[] }).ts; return ts ? ts[Math.min(ts.length - 1, f)] : f / FPS; };
const Desenho: React.FC = () => { const ref = useRef<HTMLCanvasElement>(null), T = useT(); useLayoutEffect(() => { desenhar(ref.current!.getContext("2d")!, T); }, [T]); return <canvas ref={ref} width={W} height={H} style={{ position: "absolute", width: W, height: H }} />; };
export const Ivou6: React.FC = () => {
  canvasSeguro();
  const [kit, setKit] = useState<Kit | null>(null), [h] = useState(() => delayRender("mundo ivou", { timeoutInMilliseconds: 170000 })); useEffect(() => { loadKit().then((k) => { setKit(k); continueRender(h); }); }, [h]);
  return <AbsoluteFill style={{ background: "#14142a" }}>{kit ? <ThreeCanvas width={W} height={H} shadows gl={{ alpha: false, antialias: false, stencil: false, powerPreference: "high-performance", toneMappingExposure: 1.0 }} camera={{ fov: 50, near: 0.03, far: 800 }}><Mundo kit={kit} /></ThreeCanvas> : null}<Desenho /></AbsoluteFill>;
};
/** todo canvas 2D na memória comum: na placa de vídeo do notebook ele pode ser perdido no meio do render (placas, portas e bonecos somem) */
let seguro = false;
const canvasSeguro = () => { if (seguro) return; seguro = true; const P = HTMLCanvasElement.prototype, o = P.getContext as (...a: unknown[]) => unknown; (P as { getContext: unknown }).getContext = function (this: HTMLCanvasElement, t: string, a?: object) { return o.call(this, t, t === "2d" ? { ...a, willReadFrequently: true } : a); }; };
export const IVOU6_DUR = QUADROS;

/** REVISÃO sem o mundo 3D: PROPS {"ts":[1.2,3]} ou {"de":0,"n":24,"passo":0.1} ou {"cenas":["tenis"],"n":6} */
export const Ivou6Folha: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null), h = useMemo(() => delayRender("folha", { timeoutInMilliseconds: 170000 }), []);
  useEffect(() => {
    const p = getInputProps() as { ts?: number[]; de?: number; n?: number; passo?: number; cenas?: string[]; cols?: number }, n = p.n ?? 12;
    const lista = p.cenas ? p.cenas.flatMap((x) => { const c = CENAS.find((k) => k.n === x)!; return Array.from({ length: n }, (_, i) => c.de + ((i + 0.6) / n) * (c.ate - c.de)); }) : p.ts ?? Array.from({ length: n }, (_, i) => (p.de ?? 0) + i * (p.passo ?? 0.1));
    const g = ref.current!.getContext("2d")!, c = document.createElement("canvas"); c.width = W; c.height = H; const q = c.getContext("2d")!, cols = p.cols ?? 6, w = 2160 / cols, al = w * 1.28; // mostra os 72% de cima da tela
    lista.forEach((T, i) => { desenhar(q, T); const x = (i % cols) * w, y = Math.floor(i / cols) * al; g.fillStyle = i % 2 ? "#7f93b8" : "#8da2c6"; g.fillRect(x, y, w, al); g.drawImage(c, 0, 0, W, W * 1.28, x, y, w, al); g.fillStyle = "#fff"; g.strokeStyle = "#000"; g.lineWidth = 4; g.font = "700 24px sans-serif"; g.strokeText(T.toFixed(2), x + 6, y + 26); g.fillText(T.toFixed(2), x + 6, y + 26); });
    continueRender(h);
  }, [h]);
  return <canvas ref={ref} width={2160} height={2560} />;
};
