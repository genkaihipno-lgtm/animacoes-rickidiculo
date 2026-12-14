// O mundo do Caíque com contorno, desfoque e brilho (para pôr os bonecos por cima, na MESMA câmera). E a folha de fotos do mundo.
import React, { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { AbsoluteFill, continueRender, delayRender, getInputProps, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useFrame, useThree } from "@react-three/fiber";
import { BlendFunction, BloomEffect, EffectComposer, EffectPass, RenderPass, ToneMappingEffect, ToneMappingMode } from "postprocessing";
import { InkPass, noInkFallback } from "../../videos/pisa/ink";
import { LensBlur } from "../../videos/pisa/lensblur";
import { acenderGolpe } from "../../videos/pisa/shade";
import { Kit, loadKit } from "../ivou/mundo";
import type { V3 } from "./mapa";
import { EstadoCaique, MundoCaique } from "./mundo";

export type Cam = { pos: V3; look: V3; fov: number; roll?: number };
export type LuzG = { pos: V3; cor: string; raio: number; k: number };
export type Quadro3 = { cam: Cam; est: EstadoCaique; luzes?: LuzG[]; desfoque?: number; foco?: V3; t: number; /** cena desenhada por cima de tudo: não gasta tempo com o mundo */ pula?: boolean };
export const FundoCaique: React.FC<{ kit: Kit; q: (f: number) => Quadro3 }> = ({ kit, q }) => {
  const f = useCurrentFrame(), { camera, scene } = useThree(), gl = useThree((s) => s.gl), size = useThree((s) => s.size), mundo = useMemo(() => new MundoCaique(kit), [kit]);
  const fx = useMemo(() => ({ ink: new InkPass(scene, camera as THREE.PerspectiveCamera), lens: new LensBlur({ maxCoC: 24, nearScale: 1.2 }), bloom: new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.6, luminanceThreshold: 1.0, luminanceSmoothing: 0.2, mipmapBlur: true, levels: 6, radius: 0.6 }), tone: new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }) }), [camera, scene]);
  useEffect(() => () => fx.ink.dispose(), [fx]);
  const composer = useMemo(() => { const c = new EffectComposer(gl, { multisampling: 4, frameBufferType: THREE.HalfFloatType }); c.addPass(new RenderPass(scene, camera)); c.addPass(fx.ink); c.addPass(new EffectPass(camera, fx.lens.pre)); c.addPass(new EffectPass(camera, fx.lens.main)); c.addPass(new EffectPass(camera, fx.bloom, fx.tone)); return c; }, [gl, scene, camera, fx]);
  useEffect(() => { composer.setSize(size.width, size.height); }, [composer, size]); useEffect(() => () => { composer.removeAllPasses(); }, [composer]);
  const pulaRef = useRef(false); useFrame((_, dt) => { if (pulaRef.current) return; const pc = camera as THREE.PerspectiveCamera; for (const ps of composer.passes) { const u = (ps.fullscreenMaterial as THREE.ShaderMaterial | undefined)?.uniforms; if (u?.cameraNear && u?.cameraFar) { u.cameraNear.value = pc.near; u.cameraFar.value = pc.far; } } composer.render(dt); }, 1);
  const cam = camera as THREE.PerspectiveCamera, c = q(f), dir = new THREE.Vector3(); pulaRef.current = !!c.pula; if (!c.pula) mundo.update(cam, c.cam, c.t, c.est); noInkFallback(mundo.root); acenderGolpe(cam, c.luzes ?? []); cam.getWorldDirection(dir);
  fx.lens.focus = Math.max(0.05, new THREE.Vector3(...(c.foco ?? c.cam.look)).sub(cam.position).dot(dir)); fx.lens.cInf = c.desfoque ?? 0;
  return <primitive object={mundo.root} dispose={null} />;
};
export const usaKit = () => { const [kit, setKit] = useState<Kit | null>(null), [h] = useState(() => delayRender("kit", { timeoutInMilliseconds: 120000 })); useEffect(() => { loadKit().then((k) => { setKit(k); continueRender(h); }); }, [h]); return kit; };
export const TELA_GL = { alpha: false, antialias: false, stencil: false, powerPreference: "high-performance", toneMappingExposure: 1 } as const;
const FOTOS: Quadro3[] = [
  { cam: { pos: [0.4, 1.5, 7.4], look: [0, 1.15, 0], fov: 42 }, est: { hora: "dia" }, t: 1 }, { cam: { pos: [4.6, 1.5, 6.2], look: [0, 1.0, 0], fov: 42 }, est: { hora: "tarde" }, t: 1 },
  { cam: { pos: [16.4, 1.7, 8], look: [16.2, 1.2, 0], fov: 42 }, est: { hora: "dia" }, t: 1 }, { cam: { pos: [13.2, 1.6, 2.2], look: [12.2, 1.5, -2.9], fov: 42 }, est: { hora: "dia" }, t: 1 }, { cam: { pos: [17.5, 1.6, 7], look: [16, 1.2, 0], fov: 42 }, est: { hora: "noite", vela: 1 }, t: 1 },
  { cam: { pos: [0.4, -25.4, -96], look: [0.5, -25.6, -104], fov: 46 }, est: { hora: "manha" }, t: 2 }, { cam: { pos: [30, 14, -70], look: [12, -2, 0], fov: 46 }, est: { hora: "dia" }, t: 2 }, { cam: { pos: [17, 6, 10], look: [14, -8, -50], fov: 50 }, est: { hora: "tarde" }, t: 2 },
];
export const FotosCaique: React.FC = () => { const kit = usaKit(); return <AbsoluteFill>{kit ? <ThreeCanvas width={1080} height={1920} shadows camera={{ fov: 50, near: 0.05, far: 3200 }} gl={TELA_GL}><FundoCaique kit={kit} q={(f) => (getInputProps() as { q?: Quadro3 }).q ?? FOTOS[f]} /></ThreeCanvas> : null}</AbsoluteFill>; };
