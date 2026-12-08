// PASSEIO PELO MUNDO DO IVOU: um voo só, sem corte, por todos os lugares do mapa (para conferir e escolher ângulos).
// Os bonecos ficam nos LUGARES com nome; a câmera usa as CAMERAS e as PASSAGENS de mapa.ts.
import React, { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { AbsoluteFill, continueRender, delayRender, getInputProps, interpolate, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useFrame, useThree } from "@react-three/fiber";
import { BlendFunction, BloomEffect, EffectComposer, EffectPass, RenderPass, ToneMappingEffect, ToneMappingMode } from "postprocessing";
import { InkPass, noInkFallback } from "../../videos/pisa/ink";
import { LensBlur } from "../../videos/pisa/lensblur";
import { GradeEffect, GRADES } from "../../videos/pisa/grade";
import { IVOU_P, NARA, VEREADOR, DONA, PADEIRO } from "../../videos/ivou5/cast";
import type { PaperLook } from "../../videos/microondas/paper";
import { MundoIvou, loadKit, Kit, CastItem } from "./mundo";
import { CAMERAS, PASSAGENS, LUGARES, LugarId, Ponto, V3, caminho, em, turnPara, FL, OY } from "./mapa";

const FPS = 30;
const P = PASSAGENS;
const p = (pos: V3, look: V3, fov = 50) => ({ pos, look, fov });
/** o voo: [segundo, câmera com nome ou ponto solto] */
const VOO: Ponto[] = [
  em(0, "bairro.aereo"),
  em(4, "rua.geral"),
  em(6.5, "rua.portaLan"),
  em(8, p(P.portaLanFora, [107.0, 1.1, -9], 55)),
  em(9.2, p(P.portaLanDentro, [106.6, 1.0, -10], 60)),
  em(11.5, "lan.prints"),
  em(14, "lan.bancada"),
  em(17, "lan.servidor"),
  em(19.5, p([107.4, 1.45, -8.5], [107.1, 1.3, -2], 55)),
  em(21.5, p(P.portaLanDentro, [107.1, 1.4, 2], 55)),
  em(23, p(P.portaLanFora, [111.5, 4.6, 6], 55)),
  em(25, p([110.5, 3.2, 1.5], [111.75, 4.8, 8], 50)),
  em(27, p(P.janelaSalaFora, [111.9, FL + 1.3, 9], 50)),
  em(28.5, p(P.janelaSalaDentro, [110.7, FL + 1.1, 9.5], 58)),
  em(31, p([112.9, FL + 1.6, 9.3], [111.8, FL + 1.0, 6.4], 58)),
  em(33.5, "rua.daSala"),
  em(35.5, p(P.janelaSalaFora, [111.8, 2, -4], 40)),
  em(38, p([118, 14, 3], [180, 20, 0], 50)),
  em(41, p([190, 30, 9], [247, 31, 0], 50)),
  em(44, p(P.janelaoFora, [250, OY + 1.2, -0.6], 55)),
  em(45.5, p(P.janelaoDentro, [249.8, OY + 1.0, -1.6], 54)),
  em(48, p([248.5, OY + 1.6, 1.9], [249.7, OY + 1.0, -1.3], 56)),
  em(51, p([248.2, OY + 1.6, -0.6], CAMERAS["escritorio.janela"].look, 40)),
  em(55, p([248.15, OY + 1.6, -0.6], CAMERAS["escritorio.janela"].look, 38)),
];
export const PASSEIO_FRAMES = 55 * FPS;

const LEGENDAS: [number, string][] = [
  [0, "O BAIRRO"], [4, "A RUA DA LAN HOUSE"], [8.5, "A LAN HOUSE POR DENTRO"], [13, "A BANCADA DE ROBÓTICA"], [16, "O SERVIDOR E O COFRE"],
  [21, "A RUA"], [27, "A SALA VAZIA DO PRÉDIO DA FRENTE"], [33, "DA JANELA DA SALA, A JANELA DO IVOU"], [37, "A AVENIDA"], [41, "O CENTRO"],
  [45, "O ESCRITÓRIO DO VEREADOR"], [50, "DO JANELÃO, O BAIRRO LÁ LONGE"],
];

/** quem fica onde no passeio (cada um parado no seu lugar com nome) */
const QUEM: [string, PaperLook, LugarId, number][] = [
  ["ivou", IVOU_P, "lan.bancada", 1.03], ["nara", NARA, "rua.calcadaLan", 0.97], ["dona", DONA, "sala.porta", 0.95],
  ["ver", VEREADOR, "escritorio.vereador", 1.05], ["padeiro", PADEIRO, "rua.padaria", 1.0],
];
const elencoAt = (t: number, cam: V3): CastItem[] => QUEM.map(([key, look, id, s], i) => ({
  key, look, s, pos: LUGARES[id].pos,
  pose: { turn: turnPara(id, cam), expr: "neutral", blink: Math.sin(t * 1.3 + i * 2) > 0.985 ? 1 : 0, breathe: Math.sin(t * 2 + i) * 0.5 + 0.5 },
}));

const makeBloom = () => {
  const b = new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.6, luminanceThreshold: 1.0, luminanceSmoothing: 0.2, mipmapBlur: true, levels: 6, radius: 0.6 });
  const mip = b.mipmapBlurPass, setSize = mip.setSize.bind(mip);
  mip.setSize = (w: number, h: number) => setSize(Math.round((1920 * w) / Math.max(h, 1)), 1920);
  return b;
};
const fwd = new THREE.Vector3(), fpt = new THREE.Vector3();

const useKit = () => {
  const [kit, setKit] = useState<Kit | null>(null);
  const [handle] = useState(() => delayRender("mundo ivou kit", { timeoutInMilliseconds: 120000 }));
  useEffect(() => { loadKit().then((k) => { setKit(k); continueRender(handle); }); }, [handle]);
  return kit;
};

const Inner: React.FC<{ kit: Kit }> = ({ kit }) => {
  const f = useCurrentFrame();
  const { camera, scene } = useThree();
  const mundo = useMemo(() => new MundoIvou(kit), [kit]);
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
    const pc = camera as THREE.PerspectiveCamera;
    for (const ps of composer.passes) {
      const u = (ps.fullscreenMaterial as THREE.ShaderMaterial | undefined)?.uniforms;
      if (u?.cameraNear && u?.cameraFar) { u.cameraNear.value = pc.near; u.cameraFar.value = pc.far; }
    }
    composer.render(dt);
  }, 1);
  const cam = camera as THREE.PerspectiveCamera;
  const t = f / FPS;
  const c = caminho(VOO, t);
  const target = mundo.update(cam, c, t, elencoAt(t, c.pos), [], { horario: "dia", portaLan: 1, robo: { pos: [106.75, 0, -9.7], ry: 0.4 } });
  noInkFallback(mundo.root);
  cam.getWorldDirection(fwd);
  fpt.copy(target);
  fx.lens.focus = Math.max(0.05, fpt.sub(cam.position).dot(fwd));
  fx.lens.cInf = 0;
  return <primitive object={mundo.root} dispose={null} />;
};

const Legenda: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS;
  let i = 0; while (i < LEGENDAS.length - 1 && t >= LEGENDAS[i + 1][0]) i++;
  const [t0, txt] = LEGENDAS[i], t1 = i + 1 < LEGENDAS.length ? LEGENDAS[i + 1][0] : 55;
  const o = Math.min(interpolate(t, [t0, t0 + 0.4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), interpolate(t, [t1 - 0.4, t1], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const S: React.CSSProperties = { fontFamily: "Impact, 'Arial Black', sans-serif", color: "#ffd84a", WebkitTextStroke: "3px #0c0c14", paintOrder: "stroke fill", textAlign: "center" };
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div style={{ position: "absolute", top: 180, width: "100%", display: "flex", justifyContent: "center" }}>
        <div style={{ background: "rgba(10,14,34,0.72)", border: "3px solid #2a9d8f", borderRadius: 20, padding: "6px 26px", ...S, color: "#fff", fontSize: 40 }}>MUNDO DO IVOU</div>
      </div>
      <div style={{ position: "absolute", top: 270, width: "100%", opacity: o, ...S, fontSize: 72, lineHeight: 1.05, padding: "0 60px", boxSizing: "border-box" }}>{txt}</div>
      <div style={{ position: "absolute", right: 40, top: 1250, fontFamily: "Impact, sans-serif", fontSize: 34, color: "rgba(255,255,255,0.3)" }}>@Rickidiculo</div>
    </AbsoluteFill>
  );
};

const dprOverride = () => (getInputProps() as { post?: { dpr?: number } }).post?.dpr;

export const PasseioIvou: React.FC = () => {
  const kit = useKit();
  if (!kit) return null;
  return (
    <AbsoluteFill style={{ background: "#11142a" }}>
      <ThreeCanvas width={1080} height={1920} {...(dprOverride() ? { dpr: dprOverride() } : {})} shadows
        gl={{ alpha: false, antialias: false, stencil: false, powerPreference: "high-performance", toneMappingExposure: 1.0 }}
        camera={{ fov: 50, near: 0.03, far: 800 }}>
        <Inner kit={kit} />
      </ThreeCanvas>
      <Legenda />
    </AbsoluteFill>
  );
};
