// Ivou parte 5 "o tapa-olho". Mesmo acabamento da Davi parte 9: contorno -> lente -> bloom + tone map + cor.
import React, { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { AbsoluteFill, continueRender, delayRender, getInputProps, useCurrentFrame } from "remotion";
import { usarAnatomia } from "../microondas/paper";
import { ThreeCanvas } from "@remotion/three";
import { useFrame, useThree } from "@react-three/fiber";
import { BlendFunction, BloomEffect, EffectComposer, EffectPass, RenderPass, ToneMappingEffect, ToneMappingMode } from "postprocessing";
import { World, loadKit, Kit } from "./world";
import { InkPass, noInkFallback } from "../pisa/ink";
import { LensBlur } from "../pisa/lensblur";
import { GradeEffect, GRADES } from "../pisa/grade";
import { TOTAL, shotAt, dofFor } from "./story";
import { Overlay } from "./overlay";

export const IVOU5_FRAMES = TOTAL;

const makeBloom = () => {
  const b = new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.6, luminanceThreshold: 1.0, luminanceSmoothing: 0.2, mipmapBlur: true, levels: 6, radius: 0.6 });
  const mip = b.mipmapBlurPass, setSize = mip.setSize.bind(mip);
  mip.setSize = (w: number, h: number) => setSize(Math.round((1920 * w) / Math.max(h, 1)), 1920);
  return b;
};
const fwd = new THREE.Vector3(), fpt = new THREE.Vector3();

const useKit = () => {
  const [kit, setKit] = useState<Kit | null>(null);
  const [handle] = useState(() => delayRender("ivou5 kit", { timeoutInMilliseconds: 120000 }));
  useEffect(() => { loadKit().then((k) => { setKit(k); continueRender(handle); }); }, [handle]);
  return kit;
};

const Inner: React.FC<{ kit: Kit }> = ({ kit }) => {
  const f = useCurrentFrame();
  const { camera, scene } = useThree();
  const world = useMemo(() => new World(kit), [kit]);
  const fx = useMemo(() => ({
    ink: new InkPass(scene, camera as THREE.PerspectiveCamera),
    lens: new LensBlur({ maxCoC: 24, nearScale: 1.2 }),
    bloom: makeBloom(),
    tone: new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }),
    grade: new GradeEffect(GRADES.golden, 0.3),
  }), [camera, scene]);
  useEffect(() => () => fx.ink.dispose(), [fx]);
  const gl = useThree((st) => st.gl);
  const size = useThree((st) => st.size);
  const nopost = (getInputProps() as { nopost?: boolean }).nopost;
  const composer = useMemo(() => {
    const c = new EffectComposer(gl, { multisampling: 4, frameBufferType: THREE.HalfFloatType });
    c.addPass(new RenderPass(scene, camera));
    c.addPass(fx.ink);
    c.addPass(new EffectPass(camera, fx.lens.pre));
    c.addPass(new EffectPass(camera, fx.lens.main));
    c.addPass(new EffectPass(camera, fx.bloom, fx.tone, fx.grade));
    return c;
  }, [gl, scene, camera, fx]);
  useEffect(() => { composer.setSize(size.width, size.height); }, [composer, size]);
  useEffect(() => () => { composer.removeAllPasses(); }, [composer]);
  useFrame((_, dt) => {
    if (nopost) { gl.render(scene, camera); return; }
    // o EffectPass só copia near/far da câmera quando é criado; o mundo troca near/far por cenário,
    // então o desfoque lia a profundidade errada (rosto desfocado nos closes). Copia todo quadro.
    const pc = camera as THREE.PerspectiveCamera;
    for (const p of composer.passes) {
      const u = (p.fullscreenMaterial as THREE.ShaderMaterial | undefined)?.uniforms;
      if (u?.cameraNear && u?.cameraFar) { u.cameraNear.value = pc.near; u.cameraFar.value = pc.far; }
    }
    composer.render(dt);
  }, 1);
  const cam = camera as THREE.PerspectiveCamera;
  const id = shotAt(f).id;
  const target = world.update(id, f, cam);
  noInkFallback(world.root);
  cam.getWorldDirection(fwd);
  fpt.copy(target);
  fx.lens.focus = Math.max(0.05, fpt.sub(cam.position).dot(fwd));
  fx.lens.cInf = dofFor(id);
  return <primitive object={world.root} dispose={null} />;
};

const dprOverride = () => (getInputProps() as { post?: { dpr?: number } }).post?.dpr;

/** PROPS {"anat":true}: refaz a parte 5 com a anatomia nova (sem isso, sai igual ao vídeo publicado) */
export const Ivou5: React.FC = () => {
  usarAnatomia(!!(getInputProps() as { anat?: boolean }).anat);
  const kit = useKit();
  if (!kit) return null;
  return (
    <AbsoluteFill style={{ background: "#11142a" }}>
      <ThreeCanvas width={1080} height={1920} {...(dprOverride() ? { dpr: dprOverride() } : {})} shadows
        gl={{ alpha: false, antialias: false, stencil: false, powerPreference: "high-performance", toneMappingExposure: 1.0 }}
        camera={{ fov: 40, near: 0.003, far: 220 }}>
        <Inner kit={kit} />
      </ThreeCanvas>
      <Overlay />
    </AbsoluteFill>
  );
};
