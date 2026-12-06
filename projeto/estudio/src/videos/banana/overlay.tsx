// Camada 2D por cima do 3D: lupa do potássio, texto do gancho, legendas (1-3 palavras, entre 10 % e 62 % da altura),
// assinatura @Rickidiculo e flash. Tudo em px de 1080 x 1920 (o Remotion escala no render final).
import React from "react";
import { AbsoluteFill, useCurrentFrame, getInputProps } from "remotion";
import { FPS, shotAt, T, clamp01, smooth, FLASH_AT } from "./story";
import WORDS from "./words.json";

const FONT = "Impact, 'Arial Black', sans-serif";
const W = 1080, H = 1920;
const hh = (i: number) => { const v = Math.sin(i * 127.1 + 3.7) * 43758.5453; return v - Math.floor(v); };

// ---------------- legendas ----------------
type Word = { text: string; start: number; end: number };
const RED = ["radioativa", "sério", "potássio", "radiação", "mas", "corpo", "trezentas", "medo", "você"];
const chunks = (() => {
  const ws = WORDS as Word[], out: { words: Word[]; a: number; b: number }[] = [];
  let cur: Word[] = [];
  const flush = () => { if (cur.length) out.push({ words: cur, a: cur[0].start, b: cur[cur.length - 1].end }); cur = []; };
  for (const w of ws) {
    const len = cur.reduce((s, x) => s + x.text.length + 1, 0) + w.text.length;
    if (cur.length >= 3 || (cur.length && len > 15)) flush();
    cur.push(w);
    if (/[.,:?!…]$/.test(w.text)) flush();
  }
  flush();
  for (let i = 0; i < out.length; i++) out[i].b = i + 1 < out.length ? Math.min(out[i + 1].a, out[i].b + 0.6) : out[i].b + 0.7;
  return out;
})();
const clean = (s: string) => s.replace(/\.\.\.|…/g, "").replace(/[.,!:]$/g, "");
const Captions: React.FC<{ f: number }> = ({ f }) => {
  const t = f / FPS, lead = 2 / FPS;
  const c = chunks.find((k) => t >= k.a - lead && t < k.b - lead);
  if (!c) return null;
  const s = shotAt(f), age = f - Math.round((c.a - lead) * FPS), pop = 0.82 + 0.18 * smooth(age / 4) + 0.04 * Math.sin(clamp01(age / 6) * Math.PI);
  return (
    <div style={{ position: "absolute", left: 40, right: 40, top: s.capY * H - 70, height: 140, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${pop})` }}>
      <div style={{ fontFamily: FONT, fontSize: 92, lineHeight: 1, textAlign: "center", letterSpacing: 1, textTransform: "uppercase" }}>
        {c.words.map((w, i) => {
          const txt = clean(w.text), red = RED.includes(txt.toLowerCase().replace(/[?]/g, ""));
          return <span key={i} style={{ color: red ? "#ff3b30" : "#ffd400", WebkitTextStroke: "11px #111", paintOrder: "stroke fill", textShadow: "0 6px 0 rgba(0,0,0,0.35)", marginRight: i < c.words.length - 1 ? 22 : 0 }}>{txt}</span>;
        })}
      </div>
    </div>
  );
};

// ---------------- lupa: dentro da banana ----------------
const LX = 540, LY = 640, LR = 315;
/** potássio (K) espalhado na polpa; quase todos quietos, um ou outro (o potássio-40) solta um raio verde */
const ATOMS = Array.from({ length: 15 }, (_, i) => ({ x: LX - 240 + (i % 4) * 160 + (hh(i) - 0.5) * 70, y: LY - 230 + Math.floor(i / 4) * 150 + (hh(i + 7) - 0.5) * 60 }));
const HOT = [5, 10]; // só esses piscam (1 em cada ~8 mil de verdade; aqui 2 para dar para ver)
const Lupa: React.FC<{ f: number; a: number; b: number }> = ({ f, a, b }) => {
  const t = f / FPS, inK = smooth((f - a) / 8), outK = smooth((b - f) / 6), sc = 0.2 + 0.8 * Math.min(inK, outK);
  if (sc <= 0.21) return null;
  const showK = smooth((t - T.potassio) / 0.4);       // os "K" aparecem em "potássio"
  const radOn = t >= T.tiquinho;                       // o tiquinho que solta radiação
  return (
    <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
      <defs><clipPath id="lens"><circle cx={LX} cy={LY} r={LR} /></clipPath></defs>
      <g transform={`translate(${LX} ${LY}) scale(${sc}) translate(${-LX} ${-LY})`}>
        <line x1={LX + LR * 0.72} y1={LY + LR * 0.72} x2={LX + LR * 1.12} y2={LY + LR * 1.12} stroke="#111" strokeWidth={70} strokeLinecap="round" />
        <line x1={LX + LR * 0.74} y1={LY + LR * 0.74} x2={LX + LR * 1.1} y2={LY + LR * 1.1} stroke="#7a4b2a" strokeWidth={50} strokeLinecap="round" />
        <g clipPath="url(#lens)">
          {/* casca amarela em cima, polpa clarinha com as fibras e as sementinhas */}
          <rect x={LX - LR} y={LY - LR} width={2 * LR} height={2 * LR} fill="#fbf0c6" />
          {[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M ${LX - LR} ${LY - 200 + k * 110} Q ${LX} ${LY - 240 + k * 110} ${LX + LR} ${LY - 200 + k * 110}`} stroke="#efdc9a" strokeWidth={10} fill="none" />)}
          {Array.from({ length: 9 }, (_, i) => <ellipse key={i} cx={LX - 230 + (i % 3) * 230 + hh(i + 30) * 40} cy={LY - 120 + Math.floor(i / 3) * 170} rx={9} ry={5} fill="#6b4a2a" />)}
          <path d={`M ${LX - LR} ${LY - LR} L ${LX + LR} ${LY - LR} L ${LX + LR} ${LY - 250} Q ${LX} ${LY - 290} ${LX - LR} ${LY - 250} Z`} fill="#f6d23c" stroke="#111" strokeWidth={8} />
          {ATOMS.map((m, i) => {
            const jx = Math.sin(t * 5 + i * 2.1) * 4, jy = Math.cos(t * 4 + i * 1.3) * 4;
            const hot = radOn && HOT.includes(i);
            const ph = hot ? ((t - T.tiquinho) * 1.3 + (i === 10 ? 0.5 : 0)) % 1 : 0, zap = hot ? clamp01(1 - ph / 0.35) : 0;
            const s = showK * (0.9 + 0.1 * Math.sin(t * 3 + i));
            return (
              <g key={i} transform={`translate(${m.x + jx} ${m.y + jy}) scale(${s})`}>
                {zap > 0 && Array.from({ length: 8 }, (_, r) => {
                  const ang = (r / 8) * Math.PI * 2 + i, r0 = 46, r1 = 46 + 120 * (1 - zap) + 30;
                  return <line key={r} x1={Math.cos(ang) * r0} y1={Math.sin(ang) * r0} x2={Math.cos(ang) * r1} y2={Math.sin(ang) * r1} stroke="#39ff6a" strokeWidth={12 * zap + 3} strokeLinecap="round" opacity={zap} />;
                })}
                <circle r={40} fill={zap > 0 ? "#7dffa0" : "#9b6ad8"} stroke="#111" strokeWidth={7} />
                <circle cx={-12} cy={-13} r={9} fill="rgba(255,255,255,0.55)" />
                <text y={15} textAnchor="middle" fontFamily={FONT} fontSize={44} fill="#ffffff" stroke="#111" strokeWidth={6} paintOrder="stroke">K</text>
              </g>
            );
          })}
        </g>
        <circle cx={LX} cy={LY} r={LR} fill="none" stroke="#111" strokeWidth={44} />
        <circle cx={LX} cy={LY} r={LR} fill="none" stroke="#c9ced6" strokeWidth={26} />
        <path d={`M ${LX - LR * 0.62} ${LY - LR * 0.45} A ${LR * 0.78} ${LR * 0.78} 0 0 1 ${LX - LR * 0.2} ${LY - LR * 0.74}`} stroke="rgba(255,255,255,0.75)" strokeWidth={16} fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
};

export const Overlay: React.FC = () => {
  const f = useCurrentFrame(), s = shotAt(f);
  if ((getInputProps() as { clean?: boolean }).clean) return null; // capa: só o desenho
  const flash = f >= FLASH_AT && f < FLASH_AT + 4 ? [0.9, 0.6, 0.35, 0.15][f - FLASH_AT] : 0;
  const hook = false, hookK = 0; // o gancho já está na legenda ("ESSA BANANA É RADIOATIVA")
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {s.lupa && <Lupa f={f} a={s.a} b={s.b} />}
      {hook && (
        <div style={{ position: "absolute", left: 50, right: 50, top: 0.17 * H - 80, textAlign: "center", fontFamily: FONT, fontSize: 104, lineHeight: 1.05, color: "#ffffff",
          WebkitTextStroke: "12px #111", paintOrder: "stroke fill", transform: `scale(${0.7 + 0.3 * hookK})`, opacity: hookK }}>
          BANANA <span style={{ color: "#39ff6a" }}>RADIOATIVA?</span>
        </div>
      )}
      <Captions f={f} />
      <div style={{ position: "absolute", right: 34, top: 0.655 * H, fontFamily: "Arial, sans-serif", fontWeight: 700, fontSize: 34, color: "#ffffff", opacity: 0.4, textShadow: "0 2px 4px rgba(0,0,0,0.6)" }}>@Rickidiculo</div>
      {flash > 0 && <AbsoluteFill style={{ background: "#ffffff", opacity: flash }} />}
    </AbsoluteFill>
  );
};
