// DEMONSTRAÇÃO EXPLICADA (30 s): por que a mão quebra e a parede não. Cena e ciência em socoCena.ts.
// Regra: cada passo tem UMA frase curta, que diz o que está se mexendo naquele instante.
import React, { useEffect, useMemo, useRef, useState } from "react";
import { AbsoluteFill, continueRender, delayRender, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { Kit, loadKit } from "../mundos/ivou/mundo";
import { MundoFundo } from "../bonecos/LutaScifi";
import { E } from "../bonecos/movimento";
import { clamp } from "../bonecos/papel";
import { aparece, pula } from "./tempo";
import { Rotulo, Svg, TINTA, Txt } from "./Hud";
import { H, W } from "./molaCena";
import { QUADROS, S, SOCO_FRAMES, camSoco, desenharSoco, estado, ossoNaTela, tempoComp } from "./socoCena";

export { SOCO_FRAMES };
type Linha = [string, string?];
/** frase do passo: até 2 linhas, sempre no mesmo lugar; com número quando é um passo da explicação */
const Frase: React.FC<{ f: number; a: number; b: number; l: Linha[]; n?: number; s?: number }> = ({ f, a, b, l, n, s = 78 }) => {
  const k = aparece(f, a, b, 6, 5); if (k <= 0) return null; const p = pula(f, a, 10);
  return <Svg o={k}><g transform={`translate(540 300) scale(${0.9 + 0.1 * p})`}>
    {n && <g transform="translate(0 -92)"><circle r={42} fill="#ffd400" stroke={TINTA} strokeWidth={8} /><Txt x={0} y={19} s={54} c={TINTA} peso={0}>{String(n)}</Txt></g>}
    {l.map(([t, c], i) => <Txt key={i} x={0} y={36 + i * 90} s={s} c={c ?? "#fff"}>{t}</Txt>)}
  </g></Svg>;
};
const AM = "#ffd400", VM = "#ff6a55", AZ = "#6cc7ff", VD = "#3ddc84";

const Graveto: React.FC<{ f: number }> = ({ f }) => { // a mesma dobra do osso, num graveto
  const k = aparece(f, S.entorta + 14, S.lados - 8, 10, 6); if (k <= 0) return null; const d = estado(f).dobra * 46;
  return <Svg o={Math.min(1, k * 2)}><g transform={`translate(250 1120) scale(${0.3 + 0.7 * E.outBack(k)})`}>
    <circle r={176} fill="#fff1cf" stroke={TINTA} strokeWidth={26} /><circle r={176} fill="none" stroke="#c9ced6" strokeWidth={13} />
    <path d={`M -120 ${d * 0.7} Q 0 ${-d * 1.5} 120 ${d * 0.7}`} fill="none" stroke={TINTA} strokeWidth={34} strokeLinecap="round" /><path d={`M -120 ${d * 0.7} Q 0 ${-d * 1.5} 120 ${d * 0.7}`} fill="none" stroke="#9a6234" strokeWidth={22} strokeLinecap="round" />
    <path d={`M -100 ${d * 0.6 - 4} Q 0 ${-d * 1.5 - 5} 100 ${d * 0.6 - 4}`} fill="none" stroke="#c98a4b" strokeWidth={5} strokeLinecap="round" />
    {[-1, 1].map((s) => <g key={s} transform={`translate(${s * 124} ${d * 0.7 + 2})`}><ellipse rx={30} ry={25} fill="#f1c7a3" stroke={TINTA} strokeWidth={6} /></g>)}
    <Txt x={0} y={118} s={38} c="#fff">GRAVETO</Txt>
  </g></Svg>;
};
const Camada: React.FC = () => {
  const f = useCurrentFrame(), o = ossoNaTela(f, 0.45), t = tempoComp(f), crec = aparece(f, S.crec, S.crec + 44, 2, 6), q = f - S.crec;
  return (
    <AbsoluteFill>
      <Frase f={f} a={-12} b={S.bate + 4} s={84} l={[["POR QUE A MÃO QUEBRA", "#fff"], ["E A PAREDE NÃO?", AM]]} />
      <Frase f={f} a={S.bate + 12} b={S.dentro - 4} s={120} l={[["AAAI!", VM]]} />
      <Frase f={f} a={S.dentro} b={S.osso - 4} l={[["VAMOS OLHAR"], ["POR DENTRO", AM]]} />
      <Frase f={f} a={S.osso} b={S.empurra - 4} n={1} l={[["ESTE OSSO DA MÃO"], ["LEVOU A PANCADA", AM]]} />
      <Rotulo k={aparece(f, S.osso + 14, S.empurra - 6, 12, 6)} px={o[0]} py={o[1] - 14} tx={330} ty={560} texto="FICA ATRÁS DO MINDINHO" s={50} c={AM} />
      <Frase f={f} a={S.empurra} b={S.volta + 2} n={2} l={[["A MÃO EMPURRA"], ["A PAREDE", AM]]} />
      <Frase f={f} a={S.volta + 4} b={S.entorta - 2} n={2} l={[["A PAREDE EMPURRA"], ["DE VOLTA, IGUALZINHO", VM]]} />
      <Frase f={f} a={S.entorta} b={S.lados - 2} n={3} l={[["ESPREMIDO, O OSSO"], ["ENTORTA", AM]]} />
      <Graveto f={f} />
      <Frase f={f} a={S.lados + 4} b={S.lados + 62} n={4} l={[["EM CIMA ELE ESTICA", VM], ["EMBAIXO ELE APERTA", AZ]]} />
      <Frase f={f} a={S.lados + 64} b={S.crec - 1} n={4} l={[["OSSO AGUENTA BEM APERTO,"], ["MAS SOFRE COM ESTICÃO!", VM]]} />
      {crec > 0 && <Svg o={crec}><g transform={`translate(540 330) rotate(-6) scale(${1 + 0.7 * Math.exp(-q / 3)})`}><Txt x={0} y={40} s={190} c={VM}>CREC!</Txt></g></Svg>}
      <Rotulo k={aparece(f, S.crec + 20, S.parede - 2, 10, 4)} px={ossoNaTela(f, 0.78)[0]} py={ossoNaTela(f, 0.78)[1] - 12} tx={330} ty={590} texto="QUEBROU AQUI" s={54} c={VM} />
      <Frase f={f} a={S.parede + 2} b={S.compara - 2} l={[["E A PAREDE?"], ["NEM SENTIU.", AM]]} />
      {/* o mesmo soco, parando rápido e parando devagar */}
      {f >= S.compara && f < S.fim && <Svg o={aparece(f, S.compara + 4, S.fim, 8, 5)}>
        <Txt x={540} y={268} s={74} c="#fff">MESMO SOCO. O QUE MUDA?</Txt>
        {QUADROS.map((z, i) => <g key={i}><Txt x={70} y={z.y + 66} s={40} a="start" c={i ? VD : VM}>{i ? "ALMOFADA: PARA DEVAGAR" : "TIJOLO: PARA DE UMA VEZ"}</Txt><Txt x={860} y={z.y + 104} s={38} c="#fff">FORÇA</Txt>
          {t > (i ? 0.92 : 0.22) && <g transform={`translate(230 ${z.y + 350}) scale(${pula(f, S.compara + 22 + (i ? 74 : 18), 9)})`}><Txt x={0} y={0} s={62} c={i ? VD : VM}>{i ? "INTEIRO ✓" : "QUEBROU ✗"}</Txt></g>}</g>)}
        {t > 0.02 && <Txt x={964} y={QUADROS[0].y + 206} s={27} a="end" c={AM} peso={0.1}>LIMITE DO OSSO</Txt>}
        {t > 0.02 && <Txt x={964} y={QUADROS[1].y + 206} s={27} a="end" c={AM} peso={0.1}>LIMITE DO OSSO</Txt>}
      </Svg>}
      <Frase f={f} a={S.fim + 4} b={9999} l={[["ENTÃO PRA QUE SERVE"], ["A LUVA DO BOXEADOR?", AM]]} />
      <Svg o={0.32}><Txt x={1040} y={150} s={30} a="end" c="#fff" peso={0.08}>@Rickidiculo</Txt></Svg>
      {[S.bate, S.crec].map((a) => f >= a && f < a + 3 && <AbsoluteFill key={a} style={{ background: "#fff", opacity: 0.75 - 0.25 * (f - a) }} />)}
      {f >= S.fim && f < S.fim + 5 && <AbsoluteFill style={{ background: "#fff", opacity: 1 - clamp((f - S.fim) / 5, 0, 1) }} />}
    </AbsoluteFill>
  );
};
const Desenho: React.FC = () => {
  const f = useCurrentFrame(), ref = useRef<HTMLCanvasElement>(null), h = useMemo(() => delayRender(`soco ${f}`), [f]);
  useEffect(() => { desenharSoco(ref.current!.getContext("2d")!, f); continueRender(h); }, [f, h]);
  return <canvas ref={ref} width={W} height={H} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />;
};
export const DemoSoco: React.FC<{ semMundo?: boolean }> = ({ semMundo }) => {
  const [kit, setKit] = useState<Kit | null>(null), [h] = useState(() => delayRender("kit", { timeoutInMilliseconds: 120000 }));
  useEffect(() => { if (semMundo) { continueRender(h); return; } loadKit().then((k) => { setKit(k); continueRender(h); }); }, [h, semMundo]);
  return <AbsoluteFill style={{ background: "#8fb3c9" }}>
    {kit && !semMundo ? <ThreeCanvas width={W} height={H} shadows camera={{ fov: 50, near: 0.03, far: 800 }} gl={{ alpha: false, antialias: false, stencil: false, powerPreference: "high-performance", toneMappingExposure: 1 }}><MundoFundo kit={kit} cam={camSoco} desfoque={() => 12} horario="dia" /></ThreeCanvas> : null}
    <Desenho /><Camada />
  </AbsoluteFill>;
};
export const DemoSocoRascunho: React.FC = () => <DemoSoco semMundo />;
