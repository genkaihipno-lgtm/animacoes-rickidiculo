// Camada 2D por cima do 3D: lupa das demonstrações, termômetro, texto do gancho, legendas (1-3 palavras, entre 10 % e
// 62 % da altura), assinatura @Rickidiculo e flash. Tudo em px de 1080 x 1920 (o Remotion escala no render final).
import React from "react";
import { AbsoluteFill, useCurrentFrame, staticFile, getInputProps } from "remotion";
import { FPS, SHOTS, shotAt, T, clamp01, smooth, FLASH_AT } from "./story";
import WORDS from "./words.json";

const FONT = "Impact, 'Arial Black', sans-serif";
const W = 1080, H = 1920;
const hh = (i: number) => { const v = Math.sin(i * 127.1 + 3.7) * 43758.5453; return v - Math.floor(v); };
void staticFile;

// ---------------- legendas ----------------
type Word = { text: string; start: number; end: number };
const RED = ["fervendo", "bolha", "dois", "minutos", "fogo", "mas", "arranhãozinho", "lisinho", "cem", "graus", "mexer", "ferve", "susto"];
const chunks = (() => {
  const ws = WORDS as Word[], out: { words: Word[]; a: number; b: number }[] = [];
  let cur: Word[] = [];
  const flush = () => { if (cur.length) out.push({ words: cur, a: cur[0].start, b: cur[cur.length - 1].end }); cur = []; };
  for (const w of ws) {
    const len = cur.reduce((s, x) => s + x.text.length + 1, 0) + w.text.length;
    if (cur.length >= 3 || (cur.length && len > 15)) flush();
    cur.push(w);
    if (/[.,?!…]$/.test(w.text)) flush();
  }
  flush();
  for (let i = 0; i < out.length; i++) out[i].b = i + 1 < out.length ? Math.min(out[i + 1].a, out[i].b + 0.6) : out[i].b + 0.7;
  return out;
})();
const clean = (s: string) => s.replace(/\.\.\.|…/g, "").replace(/[.,!]$/g, "");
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

// ---------------- termômetro ----------------
const Thermo: React.FC<{ temp: number; x: number; y: number; alpha: number }> = ({ temp, x, y, alpha }) => {
  const h = 430, lo = 20, hi = 110, k = clamp01((temp - lo) / (hi - lo)), y100 = y + h - ((100 - lo) / (hi - lo)) * h;
  return (
    <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, opacity: alpha }}>
      <rect x={x - 26} y={y - 20} width={52} height={h + 40} rx={26} fill="#f7f4ee" stroke="#111" strokeWidth={8} />
      <rect x={x - 11} y={y + h - k * h} width={22} height={k * h + 10} fill={temp >= 100 ? "#ff3b30" : "#ff8a3d"} />
      <circle cx={x} cy={y + h + 42} r={44} fill={temp >= 100 ? "#ff3b30" : "#ff8a3d"} stroke="#111" strokeWidth={8} />
      <line x1={x - 40} x2={x + 40} y1={y100} y2={y100} stroke="#111" strokeWidth={6} strokeDasharray="10 8" />
      <text x={x - 52} y={y100 + 12} textAnchor="end" fontFamily={FONT} fontSize={40} fill="#ffd400" stroke="#111" strokeWidth={9} paintOrder="stroke">100°</text>
      <text x={x} y={y - 40} textAnchor="middle" fontFamily={FONT} fontSize={64} fill={temp >= 100 ? "#ff3b30" : "#ffd400"} stroke="#111" strokeWidth={11} paintOrder="stroke">{Math.round(temp)}°C</text>
    </svg>
  );
};

// ---------------- lupa ----------------
const LX = 540, LY = 640, LR = 315;
const Molecule: React.FC<{ x: number; y: number; a: number; s: number; hot: number }> = ({ x, y, a, s, hot }) => {
  const o = `hsl(${8 + 0 * hot}, ${70 + 15 * hot}%, ${52 - 6 * hot}%)`;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
      <circle cx={-26} cy={-20} r={17} fill="#f4f4f4" stroke="#111" strokeWidth={6} />
      <circle cx={26} cy={-20} r={17} fill="#f4f4f4" stroke="#111" strokeWidth={6} />
      <circle cx={0} cy={4} r={30} fill={o} stroke="#111" strokeWidth={6} />
      <circle cx={-9} cy={-6} r={7} fill="rgba(255,255,255,0.6)" />
    </g>
  );
};
const MOLS = Array.from({ length: 16 }, (_, i) => ({ x: LX - 250 + (i % 4) * 165 + (hh(i) - 0.5) * 60, y: LY - 245 + Math.floor(i / 4) * 160 + (hh(i + 7) - 0.5) * 50, a: hh(i + 3) * 360 }));
const Lupa: React.FC<{ f: number; kind: "agua" | "arranhao" | "liso"; a: number; b: number }> = ({ f, kind, a, b }) => {
  const t = f / FPS, inK = smooth((f - a) / 8), outK = smooth((b - f) / 6), sc = 0.2 + 0.8 * Math.min(inK, outK);
  if (sc <= 0.21) return null;
  // agitação das moléculas: cresce na explicação do micro-ondas; no copo liso já está fervendo por dentro
  const agit = kind === "agua" ? 4 + 22 * smooth((t - T.chacoalha) / 2.6) : kind === "liso" ? 26 : 12;
  const hot = kind === "agua" ? smooth((t - T.chacoalha) / 3.2) : kind === "liso" ? 1 : 0.7;
  const water = kind === "agua" ? `hsl(${200 - 20 * hot}, 70%, ${80 - 8 * hot}%)` : "hsl(195, 65%, 78%)";
  const wallX = LX - 150; // parede do copo (lado esquerdo da lupa) nas cenas de bolha
  const nb = 7;
  const bubbles = kind === "arranhao" ? Array.from({ length: nb }, (_, i) => {
    const born = (a + 14) / FPS + i * 0.42, age = t - born;
    if (age < 0) return null;
    const grow = clamp01(age / 0.35), rise = Math.max(0, age - 0.35);
    const r = 10 + 26 * grow, y = LY + 70 - rise * 300, x = wallX + 22 + r + Math.sin(rise * 7 + i) * 12 * clamp01(rise * 3);
    if (y < LY - LR - 40) return null;
    return <circle key={i} cx={x} cy={y} r={r} fill="rgba(255,255,255,0.55)" stroke="#111" strokeWidth={5} />;
  }) : null;
  return (
    <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
      <defs><clipPath id="lens"><circle cx={LX} cy={LY} r={LR} /></clipPath></defs>
      <g transform={`translate(${LX} ${LY}) scale(${sc}) translate(${-LX} ${-LY})`}>
        {/* cabo */}
        <line x1={LX + LR * 0.72} y1={LY + LR * 0.72} x2={LX + LR * 1.12} y2={LY + LR * 1.12} stroke="#111" strokeWidth={70} strokeLinecap="round" />
        <line x1={LX + LR * 0.74} y1={LY + LR * 0.74} x2={LX + LR * 1.1} y2={LY + LR * 1.1} stroke="#7a4b2a" strokeWidth={50} strokeLinecap="round" />
        <g clipPath="url(#lens)">
          <rect x={LX - LR} y={LY - LR} width={2 * LR} height={2 * LR} fill={water} />
          {kind === "agua" && [0, 1, 2].map((k) => { // ondas do micro-ondas entrando
            const y0 = LY - 200 + k * 200, ph = t * 9 + k;
            let d = `M ${LX - LR - 20} ${y0}`;
            for (let x = -LR - 20; x <= LR + 20; x += 12) d += ` L ${LX + x} ${y0 + Math.sin(x / 38 - ph) * 22}`;
            return <path key={k} d={d} fill="none" stroke="rgba(255,240,120,0.85)" strokeWidth={9} strokeLinecap="round" opacity={smooth((t - T.chacoalha + 0.2) / 0.5)} />;
          })}
          {kind !== "agua" && (
            <g>
              <path d={kind === "arranhao"
                ? `M ${LX - LR} ${LY - LR} L ${wallX} ${LY - LR} L ${wallX} ${LY + 40} L ${wallX + 34} ${LY + 62} L ${wallX + 6} ${LY + 74} L ${wallX + 30} ${LY + 92} L ${wallX} ${LY + 108} L ${wallX} ${LY + LR} L ${LX - LR} ${LY + LR} Z`
                : `M ${LX - LR} ${LY - LR} L ${wallX} ${LY - LR} L ${wallX} ${LY + LR} L ${LX - LR} ${LY + LR} Z`}
                fill="#f3efe7" stroke="#111" strokeWidth={8} strokeLinejoin="round" />
              <rect x={wallX - 120} y={LY - LR} width={40} height={2 * LR} fill="#e4ddd0" />
            </g>
          )}
          {MOLS.map((m, i) => {
            const skip = kind !== "agua" && m.x < wallX + 60;
            if (skip) return null;
            const jx = Math.sin(t * 31 + i * 2.1) * agit, jy = Math.cos(t * 27 + i * 1.3) * agit, ja = Math.sin(t * 23 + i) * agit * 1.4;
            return <Molecule key={i} x={m.x + jx} y={m.y + jy} a={m.a + ja} s={0.95} hot={hot} />;
          })}
          {bubbles}
          {kind === "arranhao" && t >= T.arranhao - 0.1 && ( // seta para o arranhão
            <g opacity={smooth((t - T.arranhao + 0.1) / 0.2)}>
              <path d={`M ${wallX + 190} ${LY + 190} L ${wallX + 60} ${LY + 95}`} stroke="#111" strokeWidth={26} strokeLinecap="round" />
              <path d={`M ${wallX + 190} ${LY + 190} L ${wallX + 60} ${LY + 95}`} stroke="#ffd400" strokeWidth={14} strokeLinecap="round" />
              <path d={`M ${wallX + 44} ${LY + 82} l 60 8 l -30 46 z`} fill="#ffd400" stroke="#111" strokeWidth={7} strokeLinejoin="round" />
            </g>
          )}
        </g>
        {/* aro */}
        <circle cx={LX} cy={LY} r={LR} fill="none" stroke="#111" strokeWidth={44} />
        <circle cx={LX} cy={LY} r={LR} fill="none" stroke="#c9ced6" strokeWidth={26} />
        <path d={`M ${LX - LR * 0.62} ${LY - LR * 0.45} A ${LR * 0.78} ${LR * 0.78} 0 0 1 ${LX - LR * 0.2} ${LY - LR * 0.74}`} stroke="rgba(255,255,255,0.75)" strokeWidth={16} fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
};

export const Overlay: React.FC = () => {
  const f = useCurrentFrame(), t = f / FPS, s = shotAt(f);
  if ((getInputProps() as { clean?: boolean }).clean) return null; // capa: só o desenho
  const flash = f >= FLASH_AT && f < FLASH_AT + 4 ? [0.9, 0.6, 0.35, 0.15][f - FLASH_AT] : 0;
  // termômetro: gancho (102 °C parado) e copo liso (sobe de 96 a 102 passando do 100)
  let thermo: { temp: number; alpha: number } | null = null;
  if (s.id === 1) thermo = { temp: 102, alpha: smooth((f - 8) / 8) };
  if (s.id === 5) thermo = { temp: 95 + 7 * smooth((t - T.num) / (T.cem + 0.6 - T.num)), alpha: smooth((f - s.a - 4) / 8) * smooth((s.b - f) / 6) };
  const hook = s.id === 1 && f >= 4;
  const hookK = smooth((f - 4) / 6);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {s.lupa && <Lupa f={f} kind={s.lupa} a={s.a} b={s.b} />}
      {thermo && <Thermo temp={thermo.temp} x={s.id === 1 ? 960 : 985} y={s.id === 1 ? 600 : 420} alpha={thermo.alpha} />}
      {hook && (
        <div style={{ position: "absolute", left: 50, right: 50, top: 0.2 * H - 80, textAlign: "center", fontFamily: FONT, fontSize: 96, lineHeight: 1.05, color: "#ffffff",
          WebkitTextStroke: "12px #111", paintOrder: "stroke fill", transform: `scale(${0.7 + 0.3 * hookK})`, opacity: hookK }}>
          POR QUE ELA <span style={{ color: "#ff3b30" }}>NÃO BORBULHA?</span>
        </div>
      )}
      <Captions f={f} />
      <div style={{ position: "absolute", right: 34, top: 0.655 * H, fontFamily: "Arial, sans-serif", fontWeight: 700, fontSize: 34, color: "#ffffff", opacity: 0.4, textShadow: "0 2px 4px rgba(0,0,0,0.6)" }}>@Rickidiculo</div>
      {flash > 0 && <AbsoluteFill style={{ background: "#ffffff", opacity: flash }} />}
    </AbsoluteFill>
  );
};
void SHOTS;
