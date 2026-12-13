// TESTE DAS RECEITAS DE CURIOSIDADE (26 s, sem narração): a mola que fica parada no ar. Cena e física em molaCena.ts.
// Guia: projeto/pesquisas/Demonstrações que despertam curiosidade.md
import React, { useEffect, useMemo, useRef, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Kit, loadKit } from "../mundos/ivou/mundo";
import { MundoFundo } from "../bonecos/LutaScifi";
import { E } from "../bonecos/movimento";
import { clamp, lerp } from "../bonecos/papel";
import { aparece, pula } from "./tempo";
import { CORES, Holofote, Lupa, Pergunta, Rotulo, Selo, Svg, TINTA, Txt } from "./Hud";
import { H, LENTIDAO, MOLA_FRAMES, PONTA, T, TC, W, alturaMola, camMola, desenharMola, naTelaMola, noticia, segundos } from "./molaCena";

export { MOLA_FRAMES };
const Pulo: React.FC<{ f: number; a: number; b: number; y: number; s?: number; c?: string; x?: number; children: React.ReactNode }> = ({ f, a, b, y, s = 78, c = "#fff", x = 540, children }) => {
  const k = aparece(f, a, b, 5, 5); if (k <= 0) return null; const e = pula(f, a, 9);
  return <Svg o={k}><g transform={`translate(${x} ${y}) scale(${e})`}><Txt x={0} y={0} s={s} c={c}>{children}</Txt></g></Svg>;
};

// ---- dentro da lupa: cinco argolas com cara, na MESMA física da mola ------------------------------------------------------------
const ARGOLAS = 5;
const Argolas: React.FC<{ f: number }> = ({ f }) => {
  const t = segundos(f), n = noticia(t), topo = alturaMola(0, -1), Y = (m: number) => -132 + ((topo - m) / (topo - PONTA)) * 246;
  const us = Array.from({ length: ARGOLAS }, (_, i) => 1 - Math.sqrt(1 - i / (ARGOLAS - 1))); // igualmente espaçadas na mola esticada
  const ultima = us.filter((u) => t > 0 && u <= n).length - 1;
  return (
    <g>
      {us.map((u, i) => { const sabe = t > 0 && u <= n, junta = us.filter((v) => v > u && v <= n).length; return { u, i, sabe, y: Y(alturaMola(u, t)) - (sabe ? junta * 30 : 0) }; }).reverse().map(({ i, sabe, y }) => {
        const cor = sabe ? "#ff4b3e" : "#3ca8ff", treme = sabe ? Math.sin(f * 2.2 + i) * 2 : Math.sin(f * 0.09 + i) * 1.5;
        return (
          <g key={i} transform={`translate(${treme - 52} ${y})`}>
            <ellipse rx={82} ry={25} fill="none" stroke={TINTA} strokeWidth={27} /><ellipse rx={82} ry={25} fill="none" stroke={cor} strokeWidth={19} />
            {[-19, 19].map((x) => <g key={x}><circle cx={x} cy={19} r={sabe ? 15 : 11} fill="#fff" stroke={TINTA} strokeWidth={4} />{sabe ? <circle cx={x} cy={21} r={5} fill={TINTA} /> : <path d={`M ${x - 10} 19 a 10 10 0 0 0 20 0`} fill="#3ca8ff" stroke={TINTA} strokeWidth={4} />}</g>)}
            {sabe ? <ellipse cx={0} cy={38} rx={8} ry={9} fill="#7a1020" stroke={TINTA} strokeWidth={3} /> : <path d="M -6 35 q 6 6 12 0" fill="none" stroke={TINTA} strokeWidth={4} strokeLinecap="round" />}
          </g>
        );
      })}
      {ultima >= 0 && ultima < ARGOLAS - 1 && (
        <g transform={`translate(66 ${Y(alturaMola(us[ultima], t)) - 4})`}>
          <rect x={-28} y={-28} width={116} height={46} rx={15} fill="#fff" stroke={TINTA} strokeWidth={5} /><Txt x={30} y={6} s={29} c="#ff4b3e" peso={0}>SOLTOU!</Txt>
        </g>
      )}
    </g>
  );
};

const Camada: React.FC = () => {
  const f = useCurrentFrame(), t = segundos(f), [hx, hy] = naTelaMola(f, 0, PONTA), [, ny] = naTelaMola(f, 0, alturaMola(noticia(t), t));
  const kL = aparece(f, T.lento + 6, T.noticia - 12, 8, 8), kN = aparece(f, T.noticia + 8, T.chegou + 4, 10, 6), tempo = clamp(t, 0, TC);
  const linha = aparece(f, T.lento + 34, T.noticia - 10, 12, 6), bx = 242, by = 790, ang = Math.atan2(ny - by, hx - 40 - bx), lx = bx + 214 * Math.cos(ang), ly = by + 214 * Math.sin(ang);
  return (
    <AbsoluteFill>
      {/* gancho: a pergunta nasce junto com o movimento da câmera */}
      {["SE EU", "SOLTAR", "LÁ EM", "CIMA..."].map((s, i) => <Pulo key={s} f={f} a={-12} b={32} x={290} y={330 + i * 112} s={104}>{s}</Pulo>)}
      <Pulo f={f} a={31} b={T.aposta + 2} y={300} s={84} c="#ffd400">O QUE A PONTA</Pulo>
      <Pulo f={f} a={34} b={T.aposta + 2} y={392} s={84} c="#ffd400">DE BAIXO FAZ?</Pulo>
      {/* aposta */}
      <Pergunta f={f} a={T.aposta + 4} b={T.tensao} texto="E A PONTA DE BAIXO?" opcoes={["Cai junto", "Sobe", "Fica parada no ar"]} y={270} />
      <Rotulo k={aparece(f, T.aposta + 50, T.tensao - 4, 12, 6)} px={naTelaMola(f, -0.12, 1.55)[0]} py={naTelaMola(f, -0.12, 1.55)[1]} tx={240} ty={1010} texto="VAI CAIR EM MIM!" s={46} c="#fff" />
      <Holofote k={aparece(f, T.tensao + 6, T.solta + 2, 14, 2)} x={naTelaMola(f, 0.02, 2.35)[0]} y={naTelaMola(f, 0.02, 2.35)[1]} r={560} escuro={0.72} />
      {/* rápido demais: a resposta passou e ninguém viu */}
      <Pulo f={f} a={T.solta + 24} b={T.volta + 4} y={330} s={104}>VIU?</Pulo>
      <Pulo f={f} a={T.solta + 40} b={T.volta + 4} y={430} s={72} c="#ffd400">RÁPIDO DEMAIS!</Pulo>
      {f >= T.volta && f < T.lento && <Svg o={0.9}>{Array.from({ length: 9 }, (_, i) => <rect key={i} x={0} y={(i * 227 + f * 61) % H} width={W} height={10 + (i % 3) * 9} fill="rgba(255,255,255,0.28)" />)}<Txt x={540} y={340} s={110} c="#fff">◄◄ VOLTA</Txt></Svg>}
      {/* câmera lenta: um número e uma linha, nada mais */}
      {kL > 0 && <Svg o={kL}>
        <rect x={250} y={196} width={580} height={172} rx={34} fill="rgba(17,20,42,0.86)" stroke={TINTA} strokeWidth={8} />
        <Txt x={540} y={252} s={42} c="#fff">{`${LENTIDAO}× MAIS LENTO`}</Txt>
        <Txt x={540} y={342} s={84} c="#ffd400">{`${tempo.toFixed(2).replace(".", ",")} s`}</Txt>
      </Svg>}
      {linha > 0 && <Svg o={linha}>
        <line x1={hx - 70} y1={hy + 8} x2={lerp(hx - 70, 60, linha)} y2={hy + 8} stroke={TINTA} strokeWidth={18} strokeDasharray="30 20" /><line x1={hx - 70} y1={hy + 8} x2={lerp(hx - 70, 60, linha)} y2={hy + 8} stroke="#ffffff" strokeWidth={9} strokeDasharray="30 20" />
        <line x1={hx + 70} y1={hy + 8} x2={lerp(hx + 70, W - 60, linha)} y2={hy + 8} stroke={TINTA} strokeWidth={18} strokeDasharray="30 20" /><line x1={hx + 70} y1={hy + 8} x2={lerp(hx + 70, W - 60, linha)} y2={hy + 8} stroke="#ffffff" strokeWidth={9} strokeDasharray="30 20" />
      </Svg>}
      {f > T.lento + 60 && <Svg o={aparece(f, T.lento + 60, T.noticia - 8, 4, 6)}><g transform={`translate(540 480) scale(${pula(f, T.lento + 60, 10)})`}>
        <rect x={-350} y={-62} width={700} height={92} rx={46} fill={CORES.ok} stroke={TINTA} strokeWidth={9} /><circle cx={-296} cy={-16} r={34} fill="#ffd400" stroke={TINTA} strokeWidth={6} /><Txt x={-296} y={1} s={46} c={TINTA} peso={0}>3</Txt><Txt x={30} y={5} s={58} c="#fff">FICA PARADA NO AR</Txt>
      </g></Svg>}
      {/* explicação: a notícia desce de argola em argola */}
      <Pulo f={f} a={T.noticia + 6} b={T.noticia + 76} y={300} s={76}>A PONTA AINDA NÃO SABE</Pulo>
      <Pulo f={f} a={T.noticia + 12} b={T.noticia + 76} y={392} s={76}>QUE VOCÊ SOLTOU</Pulo>
      <Pulo f={f} a={T.noticia + 82} b={T.chegou} y={300} s={76} c="#ffd400">A NOTÍCIA DESCE</Pulo>
      <Pulo f={f} a={T.noticia + 88} b={T.chegou} y={392} s={76} c="#ffd400">DE VOLTA EM VOLTA</Pulo>
      {kN > 0 && <Svg o={kN}><line x1={lx} y1={ly} x2={hx - 40} y2={ny} stroke={TINTA} strokeWidth={14} strokeLinecap="round" /><line x1={lx} y1={ly} x2={hx - 40} y2={ny} stroke="#fff" strokeWidth={6} strokeLinecap="round" /></Svg>}
      <Lupa k={kN} id="argolas" x={bx} y={by} r={206} bg="#fff1cf" cabo={118}><Argolas f={f} /></Lupa>
      <Selo k={aparece(f, T.noticia + 30, T.chegou, 10, 5)} texto="UM JEITO DE IMAGINAR" x={215} y={1120} c="#ffffff" s={26} rot={-4} />
      {/* chegou */}
      <Pulo f={f} a={T.chegou + 2} b={T.nova - 2} y={330} s={118} c="#ff5a4f">CHEGOU!</Pulo>
      <Pulo f={f} a={T.chegou + 30} b={T.nova - 2} y={430} s={62}>AÍ SIM ELA CAI</Pulo>
      {/* pergunta nova, sem resposta: termina quase igual ao primeiro quadro */}
      {["E COM", "UMA", "BOLINHA", "NA PONTA?"].map((s, i) => <Pulo key={s} f={f} a={T.nova + 5 + i * 3} b={9999} x={270} y={330 + i * 112} s={104} c={i > 1 ? "#ffd400" : "#fff"}>{s}</Pulo>)}
      <Svg o={0.32}><Txt x={1040} y={150} s={30} a="end" c="#fff" peso={0.08}>@Rickidiculo</Txt></Svg>
      {f >= T.nova && f < T.nova + 5 && <AbsoluteFill style={{ background: "#fff", opacity: 1 - E.smooth((f - T.nova) / 5) }} />}
    </AbsoluteFill>
  );
};

const Bonecos: React.FC = () => {
  const f = useCurrentFrame(), ref = useRef<HTMLCanvasElement>(null), h = useMemo(() => delayRender(`mola ${f}`), [f]);
  useEffect(() => { desenharMola(ref.current!.getContext("2d")!, f); continueRender(h); }, [f, h]);
  return <canvas ref={ref} width={W} height={H} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />;
};
/** `semMundo`: só bonecos e textos (folha de revisão, bem mais rápida) */
export const DemoMola: React.FC<{ semMundo?: boolean }> = ({ semMundo }) => {
  const [kit, setKit] = useState<Kit | null>(null), [h] = useState(() => delayRender("kit", { timeoutInMilliseconds: 120000 }));
  useEffect(() => { if (semMundo) { continueRender(h); return; } loadKit().then((k) => { setKit(k); continueRender(h); }); }, [h, semMundo]);
  return (
    <AbsoluteFill style={{ background: "#8fb3c9" }}>
      {kit && !semMundo ? (
        <ThreeCanvas width={W} height={H} shadows camera={{ fov: 50, near: 0.03, far: 800 }} gl={{ alpha: false, antialias: false, stencil: false, powerPreference: "high-performance", toneMappingExposure: 1 }}>
          <MundoFundo kit={kit} cam={camMola} desfoque={(f) => (f < 60 || (f > 380 && f < 430) ? 14 : 11)} horario="dia" />
        </ThreeCanvas>
      ) : null}
      <Bonecos />
      <Camada />
    </AbsoluteFill>
  );
};
/** rascunho sem o mundo: `remotion render ... DemoMolaRascunho --scale=0.25` */
export const DemoMolaRascunho: React.FC = () => <DemoMola semMundo />;
