// Cena de teste da biblioteca de demonstrações: o efeito Casimir (duas placas de metal no vácuo se puxam).
// Estrutura da pesquisa: aposta (1, 2, 3 + contagem) -> montagem -> tensão (holofote, silêncio) -> resultado (estalo)
// -> replay em câmera lenta com lupa e contador -> explicação em 1 frase com setas. O Davi reage ao lado.
// Física: "um jeito de imaginar" (contar as ondas que cabem). Força real, medida por Lamoreaux em 1997; ~1 atm a 10 nm.
import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { AbsoluteFill, continueRender, delayRender, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useFrame, useThree } from "@react-three/fiber";
import { BlendFunction, BloomEffect, EffectComposer, EffectPass, RenderPass, ToneMappingEffect, ToneMappingMode } from "postprocessing";
import { Pen } from "../videos/pisa/toon";
import { paperHuman, PaperPose } from "../videos/microondas/paper";
import { DAVI_SEM_LIMITE } from "../videos/davi9/cast";
import { linhaAcoes, somaPose, vida, FPS as FPSB } from "../bonecos/movimento";
import { linhaRosto } from "../bonecos/rosto";
import { clamp, lerp } from "../bonecos/papel";
import { E } from "../bonecos/movimento";
import { roteiroDemo, trechoDe, aparece, replay, tremor } from "./tempo";
import { Lupa, Rotulo, Pergunta, Holofote, Selo, CameraLenta, Contador, Medidor, Impacto, Txt, Svg, CORES } from "./Hud";
import { particulas, fita, pontosOndaPresa, pontosOndaLivre, seta3d, halo, paraTela } from "./efeitos3d";

export const CASIMIR_FRAMES = 16 * 30;
const R = roteiroDemo(0, { aposta: 3, montagem: 3, tensao: 1.2, resultado: 1.5, replay: 3, explica: 4.3 });
const AP = trechoDe(R, "aposta")!, MO = trechoDe(R, "montagem")!, TE = trechoDe(R, "tensao")!, RE = trechoDe(R, "resultado")!, RP = trechoDe(R, "replay")!, EX = trechoDe(R, "explica")!;
/** quadro da CENA: no replay volta ao estalo em câmera lenta; depois segue de onde parou */
const cena = (f: number) => (f < RP.a ? f : f < RP.b ? replay(f, RP.a, RP.b, RE.a - 12, RE.a + 18) : RE.b + (f - RP.b));
/** distância entre as placas (unidades da cena) */
const gap = (sf: number) => lerp(0.82, 0.46, E.outBack(clamp((sf - RE.a) / 8, 0, 1)));
/** câmera (função pura do quadro do vídeo, usada no 3D e nos rótulos) */
const cameraEm = (f: number) => {
  const orb = lerp(-28, 14, E.inOut(clamp((f - MO.a) / (MO.b - MO.a), 0, 1))) + (f >= RP.a && f < RP.b ? -6 : 0) * E.smooth(clamp((f - RP.a) / 10, 0, 1));
  let dist = 6.2;
  dist = lerp(dist, 4.6, E.inOut(clamp((f - TE.a) / (TE.b - TE.a), 0, 1)));
  if (f >= RP.a && f < RP.b) dist = 5.0;
  if (f >= EX.a) dist = lerp(4.6, 6.0, E.inOut(clamp((f - EX.a) / 30, 0, 1)));
  const [sx, sy] = tremor(f, RE.a, 0.06, 12, 3);
  const a = (orb * Math.PI) / 180;
    // no replay a câmera olha mais alto: a cena desce na tela e o alto fica livre para a lupa e o contador (texto nunca por cima da demo)
  const ay = lerp(0.55, 1.15, E.smooth(clamp((f - RP.a) / 10, 0, 1)) * (f < RP.b ? 1 : 0));
  return { pos: new THREE.Vector3(Math.sin(a) * dist + sx, ay + sy, Math.cos(a) * dist), alvo: new THREE.Vector3(0, ay, 0), fov: 40 };
};
const camTela = (f: number) => { const c = cameraEm(f), cam = new THREE.PerspectiveCamera(c.fov, 1080 / 1920, 0.05, 100); cam.position.copy(c.pos); cam.lookAt(c.alvo); cam.updateMatrixWorld(); return cam; };

const N_DENTRO = 5, N_FORA = 7, HUES = ["#ff5a5a", "#ffa23c", "#ffe14d", "#5ee08a", "#4dc3ff", "#8f7bff", "#ff6fd8"];
const Cena: React.FC = () => {
  const f = useCurrentFrame();
  const { camera, scene, gl, size } = useThree();
  const obj = useMemo(() => {
    const root = new THREE.Group();
    scene.background = new THREE.Color("#0e1124");
    root.add(new THREE.HemisphereLight("#cfe3ff", "#2a2033", 1.3));
    const sol = new THREE.DirectionalLight("#ffffff", 2.2); sol.position.set(2, 4, 3); root.add(sol);
    const mesa = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.12, 1.6), new THREE.MeshStandardMaterial({ color: "#6b4a2e", roughness: 0.8 })); mesa.position.y = -0.98; root.add(mesa);
    const metal = new THREE.MeshStandardMaterial({ color: "#c9d2de", metalness: 0.55, roughness: 0.28 });
    const placas = [0, 1].map(() => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.07, 1.7, 1.1), metal); root.add(p); return p; });
    const pes = [0, 1].map(() => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.1, 0.5), new THREE.MeshStandardMaterial({ color: "#3b3f52" })); root.add(p); return p; });
    const dentro = Array.from({ length: N_DENTRO }, (_, i) => { const m = fita(48, HUES[(i * 2) % 7], 1.8); root.add(m); return m; });
    const fora = [-1, 1].flatMap((sd) => Array.from({ length: N_FORA }, (_, i) => { const m = fita(64, HUES[i], 1.6); root.add(m); return { m, sd, i }; }));
    const poeira = particulas({ n: 500, modo: "surgir", caixa: [3.2, 1.8, 1.2], cor: "#9fd8ff", brilho: 1.4, tam: 0.05, semente: 4 }); root.add(poeira);
    const brilho = halo("#ffe14d", 0.1, 3); root.add(brilho);
    const setas = [-1, 1].flatMap((sd) => [-0.45, 0, 0.45].map((y) => { const s = seta3d("#ffd400", 0.035, 2); root.add(s); return { s, sd, y }; }));
    scene.add(root);
    return { root, placas, pes, dentro, fora, poeira, brilho, setas };
  }, [scene]);
  const composer = useMemo(() => {
    const c = new EffectComposer(gl, { multisampling: 4, frameBufferType: THREE.HalfFloatType });
    c.addPass(new RenderPass(scene, camera));
    c.addPass(new EffectPass(camera, new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.9, luminanceThreshold: 1.0, luminanceSmoothing: 0.2, mipmapBlur: true, radius: 0.6 }), new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL })));
    return c;
  }, [gl, scene, camera]);
  useEffect(() => { composer.setSize(size.width, size.height); }, [composer, size]);
  useFrame(() => { composer.render(); }, 1);

  const sf = cena(f), t = sf / 30, g = gap(sf);
  const c = cameraEm(f), cam = camera as THREE.PerspectiveCamera;
  cam.position.copy(c.pos); cam.fov = c.fov; cam.lookAt(c.alvo); cam.updateProjectionMatrix();
  obj.placas.forEach((p, i) => p.position.set((i ? 1 : -1) * (g / 2 + 0.035), 0, 0));
  obj.pes.forEach((p, i) => p.position.set((i ? 1 : -1) * (g / 2 + 0.035), -0.87, 0));
  const kOndas = E.smooth(clamp((f - MO.a) / 20, 0, 1));
  // dentro: só os modos que cabem (presos nas duas placas)
  obj.dentro.forEach((m, i) => { const y = -0.62 + i * 0.31; m.pontos(pontosOndaPresa(-g / 2, g / 2, y, 0, 1 + (i % 3), 0.07 * kOndas, t + i * 0.3, 7), 0.028); m.visible = kOndas > 0.01; });
  // fora: ondas de todo tamanho (muitas mais)
  obj.fora.forEach(({ m, sd, i }) => {
    const x0 = sd < 0 ? -1.7 : g / 2 + 0.07, x1 = sd < 0 ? -g / 2 - 0.07 : 1.7, y = -0.72 + i * 0.24;
    m.pontos(pontosOndaLivre(x0, x1, y, 0, 0.12 + i * 0.07, 0.07 * kOndas, t, sd * -0.35, 64, i), 0.026); m.visible = kOndas > 0.01;
  });
  obj.poeira.tempo(t); obj.poeira.opac(0.6 * kOndas);
  const kb = Math.exp(-Math.max(0, sf - RE.a) / 10) * (sf >= RE.a ? 1 : 0);
  obj.brilho.scale.setScalar(0.1 + 0.75 * kb); obj.brilho.visible = kb > 0.02;
  const kS = E.outCubic(clamp((f - EX.a - 20) / 20, 0, 1));
  obj.setas.forEach(({ s, sd, y }) => { const x1 = sd * (g / 2 + 0.1); s.ir(new THREE.Vector3(sd * 1.45, y, 0.2), new THREE.Vector3(x1, y, 0.2), kS); });
  return null;
};

// ---- Davi reagindo (boneco de papel 2D por cima) ------------------------------------------------------------------------
const Davi: React.FC = () => {
  const f = useCurrentFrame(), ref = useRef<HTMLCanvasElement>(null);
  const h = useMemo(() => delayRender("davi"), [f]); // eslint-disable-line
  useEffect(() => {
    const g = ref.current!.getContext("2d")!; g.clearRect(0, 0, 420, 760);
    const corpo = linhaAcoes([{ f: 0, pose: "pensando" }, { f: MO.a + 6, pose: "apontando", blend: 8 }, { f: TE.a, pose: "medo", blend: 6 }, { f: RE.a + 2, acao: "susto", blend: 3 }, { f: RP.a + 10, pose: "maosNaCabeca", blend: 10 }, { f: EX.a + 10, pose: "explicando", blend: 10 }], f);
    const rosto = linhaRosto([{ f: 0, rosto: "pensando" }, { f: MO.a, rosto: "curioso" }, { f: TE.a, rosto: "medo" }, { f: RE.a + 2, rosto: "surpresaAssustada" }, { f: RP.a + 10, rosto: "menteExplodida" }, { f: EX.a + 10, rosto: "empolgado" }], f);
    const ps = { ...somaPose(corpo, vida(f, { seed: 5 })), turn: 0.45, face: rosto, fase: f / FPSB } as PaperPose;
    g.save(); g.translate(40, 20); g.scale(0.62, 0.62); paperHuman(new Pen(g), DAVI_SEM_LIMITE, ps); g.restore();
    continueRender(h);
  }, [h, f]);
  return <canvas ref={ref} width={420} height={760} style={{ position: "absolute", left: -10, top: 1060 }} />;
};

// ---- camada 2D -----------------------------------------------------------------------------------------------------------
const LupaPlacas: React.FC<{ f: number }> = ({ f }) => {
  const g = 150 * (gap(cena(f)) / 0.82), t = cena(f) / 30;
  const onda = (x0: number, x1: number, y: number, n: number, amp: number, cor: string, livre: number, k: number) => {
    const pts = Array.from({ length: 40 }, (_, i) => { const u = i / 39, x = lerp(x0, x1, u); const yy = livre ? y + Math.sin(((x - t * 60) / livre) * Math.PI * 2 + k) * amp * Math.sin(Math.PI * u) ** 0.5 : y + Math.sin(n * Math.PI * u) * amp * Math.cos(t * 7 + k); return `${i ? "L" : "M"} ${x} ${yy}`; }).join(" ");
    return <path key={`${x0}${y}${k}`} d={pts} stroke={cor} strokeWidth={7} fill="none" strokeLinecap="round" />;
  };
  return (
    <g>
      {Array.from({ length: 7 }, (_, i) => onda(-260, -g / 2 - 12, -150 + i * 50, 0, 16, HUES[i], 20 + i * 9, i))}
      {Array.from({ length: 7 }, (_, i) => onda(g / 2 + 12, 260, -150 + i * 50, 0, 16, HUES[i], 20 + i * 9, i + 3))}
      {Array.from({ length: 3 }, (_, i) => onda(-g / 2, g / 2, -90 + i * 90, 1 + i, 18, HUES[i * 2], 0, i))}
      <rect x={-g / 2 - 12} y={-200} width={14} height={400} fill="#c9d2de" stroke="#111" strokeWidth={4} />
      <rect x={g / 2 - 2} y={-200} width={14} height={400} fill="#c9d2de" stroke="#111" strokeWidth={4} />
    </g>
  );
};
const Camada: React.FC = () => {
  const f = useCurrentFrame(), cam = camTela(f), cG = paraTela(new THREE.Vector3(0, 0.2, 0), cam), cF = paraTela(new THREE.Vector3(-1.2, 0.5, 0), cam);
  const kRP = aparece(f, RP.a, RP.b, 8, 8), kEX = aparece(f, EX.a, 9999, 10, 1);
  return (
    <AbsoluteFill>
      <Pergunta f={f} a={AP.a} b={RE.b + 8} texto="O que as placas fazem?" opcoes={["Nada", "Se afastam", "Se aproximam"]} certa={2} revela={RE.a + 4} y={300} />
      <Rotulo k={aparece(f, MO.a + 30, TE.a, 14, 6)} px={cG[0]} py={cG[1]} tx={660} ty={800} texto="DENTRO: POUCAS ONDAS" s={50} c={CORES.frio} />
      <Rotulo k={aparece(f, MO.a + 50, TE.a, 14, 6)} px={cF[0]} py={cF[1]} tx={250} ty={725} texto="FORA: DE TODO TAMANHO" s={50} c={CORES.quente} />
      <Holofote k={aparece(f, TE.a, RE.a + 6, 8, 6)} x={cG[0]} y={cG[1]} r={260} escuro={0.75} />
      <Impacto f={f} f0={RE.a} x={cG[0]} y={cG[1]} r={180} c="#ffe14d" />
      <CameraLenta k={kRP} vel="0,25×" prog={(f - RP.a) / (RP.b - RP.a)} y={230} />
      <Lupa k={kRP} id="casimir" x={330} y={600} r={210} bg="#0e1124"><LupaPlacas f={f} /></Lupa>
      <Contador f={f} a={RP.a + 10} b={RP.b - 10} de={100} para={10} x={790} y={640} s={84} rotulo="DISTÂNCIA" unidade="nm" log fica={12} />
      {kEX > 0 && <Svg o={kEX}>
        <Txt x={540} y={270} s={66} c="#fff">FORA CABEM MAIS ONDAS</Txt>
        <Txt x={540} y={345} s={66} c="#ffd400">E ELAS EMPURRAM AS PLACAS</Txt>
      </Svg>}
      <Medidor k={aparece(f, EX.a + 30, 9999, 12, 1)} valor={E.outBack(clamp((f - EX.a - 34) / 30, 0, 1)) * 0.82} x={810} y={710} r={110} rotulo="PRESSÃO" texto="1 atm" />
      <Selo k={aparece(f, EX.a + 60, 9999, 10, 1)} texto="CIÊNCIA REAL · MEDIDO EM 1997" x={540} y={450} c={CORES.ok} s={38} />
      <Selo k={aparece(f, EX.a + 75, 9999, 10, 1)} texto="UM JEITO DE IMAGINAR" x={290} y={700} c="#9fd8ff" s={30} rot={-5} />
      <Svg o={0.32}><Txt x={1040} y={150} s={30} a="end" c="#fff" peso={0.08}>@Rickidiculo</Txt></Svg>
    </AbsoluteFill>
  );
};

export const DemoCasimir: React.FC = () => (
  <AbsoluteFill style={{ background: "#0e1124" }}>
    <ThreeCanvas width={1080} height={1920} gl={{ alpha: false, antialias: false, stencil: false, depth: true }} camera={{ fov: 40, near: 0.05, far: 100, position: [0, 0.55, 6] }}>
      <Cena />
    </ThreeCanvas>
    <Davi />
    <Camada />
  </AbsoluteFill>
);
