// Camada 2D da parte 9: legendas (1-3 palavras, entre 10 % e 62 % da altura), lupa, celular, explicações de ciência,
// HUD, impactos e a assinatura @Rickidiculo. Tudo em px de 1080 x 1920. Nada de rótulo de "lado A/B".
import React from "react";
import { AbsoluteFill, useCurrentFrame, getInputProps } from "remotion";
import { FPS, shotAt, T, clamp01, smooth, S, Ins } from "./story";
import WORDS from "./words.json";

const FONT = "Impact, 'Arial Black', sans-serif";
const W = 1080, H = 1920;
const INK = "#111";
const hh = (i: number) => { const v = Math.sin(i * 127.1 + 3.7) * 43758.5453; return v - Math.floor(v); };
const pop = (f: number, a: number, b: number, inF = 8, outF = 6) => Math.min(smooth((f - a) / inF), smooth((b - f) / outF));
const Txt: React.FC<{ x: number; y: number; s: number; c?: string; a?: "start" | "middle" | "end"; children: React.ReactNode; o?: number }> = ({ x, y, s, c = "#ffd400", a = "middle", children, o = 1 }) => (
  <text x={x} y={y} textAnchor={a} fontFamily={FONT} fontSize={s} fill={c} stroke={INK} strokeWidth={s * 0.16} paintOrder="stroke" opacity={o} strokeLinejoin="round">{children}</text>
);

// ---------------- legendas ----------------
type Word = { text: string; start: number; end: number };
const RED = ["corrido", "professor", "mosca", "180", "quebrou", "ainda", "dá", "dourados", "prateado", "medo", "branco", "milhões", "garagem", "invenções",
  "subsolo", "cheiro", "cofre", "aço", "drones", "mesmo", "eletricidade", "lâminas", "campo", "força", "magnético", "mas", "dormiu", "carro", "calor", "davi",
  "pele", "sorriu", "alarme", "mochila", "zoom", "robô", "vilão", "traição", "vazia", "gravando", "milímetros", "você", "10"];
const WS = (WORDS as Word[]).filter((w, i, all) => !(w.text === "a" && i > 0 && all[i - 1].text === "pra")); // "pra a" lido como "pra"
const chunks = (() => {
  const out: { words: Word[]; a: number; b: number }[] = [];
  let cur: Word[] = [];
  const flush = () => { if (cur.length) out.push({ words: cur, a: cur[0].start, b: cur[cur.length - 1].end }); cur = []; };
  for (const w of WS) {
    const len = cur.reduce((s, x) => s + x.text.length + 1, 0) + w.text.length;
    if (cur.length >= 3 || (cur.length && len > 15)) flush();
    cur.push(w);
    if (/[.,?!…]$/.test(w.text)) flush();
  }
  flush();
  for (let i = 0; i < out.length; i++) out[i].b = i + 1 < out.length ? Math.min(out[i + 1].a, out[i].b + 0.6) : out[i].b + 0.9;
  return out;
})();
const clean = (s: string) => s.replace(/\.\.\.|…/g, "").replace(/[.,!]$/g, "");
const Captions: React.FC<{ f: number }> = ({ f }) => {
  const t = f / FPS, lead = 2 / FPS;
  if (t >= 187.8 && t < 189.8) return null; // a fala da garota vira balão
  const c = chunks.find((k) => t >= k.a - lead && t < k.b - lead);
  if (!c) return null;
  const s = shotAt(f), age = f - Math.round((c.a - lead) * FPS), sc = 0.82 + 0.18 * smooth(age / 4) + 0.04 * Math.sin(clamp01(age / 6) * Math.PI);
  return (
    <div style={{ position: "absolute", left: 40, right: 40, top: s.capY * H - 70, height: 140, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${sc})` }}>
      <div style={{ fontFamily: FONT, fontSize: 90, lineHeight: 1, textAlign: "center", letterSpacing: 1, textTransform: "uppercase" }}>
        {c.words.map((w, i) => {
          const txt = clean(w.text), red = RED.includes(txt.toLowerCase().replace(/[?]/g, ""));
          return <span key={i} style={{ color: red ? "#ff3b30" : "#ffd400", WebkitTextStroke: "11px #111", paintOrder: "stroke fill", textShadow: "0 6px 0 rgba(0,0,0,0.35)", marginRight: i < c.words.length - 1 ? 22 : 0 }}>{txt}</span>;
        })}
      </div>
    </div>
  );
};

// ---------------- peças reutilizáveis ----------------
/** lupa: aro, cabo e o conteúdo ampliado recortado no círculo */
const Lupa: React.FC<{ k: number; x?: number; y?: number; r?: number; id: string; children: React.ReactNode; bg?: string }> = ({ k, x = 540, y = 820, r = 300, id, children, bg = "#e9e4da" }) => {
  if (k <= 0.02) return null;
  const sc = 0.25 + 0.75 * k;
  return (
    <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
      <defs><clipPath id={`lens${id}`}><circle cx={x} cy={y} r={r} /></clipPath></defs>
      <g transform={`translate(${x} ${y}) scale(${sc}) translate(${-x} ${-y})`} opacity={Math.min(1, k * 2)}>
        <line x1={x + r * 0.72} y1={y + r * 0.72} x2={x + r * 1.1} y2={y + r * 1.1} stroke={INK} strokeWidth={66} strokeLinecap="round" />
        <line x1={x + r * 0.74} y1={y + r * 0.74} x2={x + r * 1.08} y2={y + r * 1.08} stroke="#7a4b2a" strokeWidth={46} strokeLinecap="round" />
        <g clipPath={`url(#lens${id})`}><rect x={x - r} y={y - r} width={2 * r} height={2 * r} fill={bg} /><g transform={`translate(${x} ${y})`}>{children}</g></g>
        <circle cx={x} cy={y} r={r} fill="none" stroke={INK} strokeWidth={42} />
        <circle cx={x} cy={y} r={r} fill="none" stroke="#c9ced6" strokeWidth={24} />
        <path d={`M ${x - r * 0.62} ${y - r * 0.45} A ${r * 0.78} ${r * 0.78} 0 0 1 ${x - r * 0.2} ${y - r * 0.74}`} stroke="rgba(255,255,255,0.75)" strokeWidth={14} fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
};
/** a mosca-robô desenhada grande (centro em 0,0). eyes: dourado = a do Davi, vermelho = a cópia */
const Fly: React.FC<{ s?: number; eyes?: string; rot?: number; wing?: number; open?: number }> = ({ s = 1, eyes = "#ff3b30", rot = 0, wing = 0, open = 0 }) => (
  <g transform={`rotate(${rot}) scale(${s})`}>
    {[-1, 1].map((sd) => <ellipse key={sd} cx={-10} cy={sd * (34 + 6 * wing)} rx={58} ry={22} transform={`rotate(${sd * (18 + 10 * wing)})`} fill="rgba(200,232,255,0.65)" stroke={INK} strokeWidth={5} />)}
    {[-1, 1].map((sd) => [0, 1, 2].map((i) => <path key={`${sd}${i}`} d={`M ${-16 + i * 16} ${sd * 14} l ${-6 + i * 6} ${sd * 30} l ${-8} ${sd * 10}`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />))}
    <g transform={`translate(${-open * 40} 0)`}><ellipse cx={-22} cy={0} rx={38} ry={20} fill="#3a3f4a" stroke={INK} strokeWidth={6} />
      {[0, 1, 2].map((i) => <line key={i} x1={-44 + i * 16} y1={-16} x2={-44 + i * 16} y2={16} stroke="#5d6575" strokeWidth={4} />)}</g>
    <ellipse cx={14} cy={0} rx={22} ry={18} fill="#4a5060" stroke={INK} strokeWidth={6} />
    <g transform={`translate(${open * 40} 0)`}><circle cx={36} cy={0} r={18} fill="#2c3038" stroke={INK} strokeWidth={6} />
      {[-1, 1].map((sd) => <circle key={sd} cx={44} cy={sd * 10} r={8} fill={eyes} stroke={INK} strokeWidth={3} />)}</g>
  </g>
);
/** celular com mensagens (centro em 540 x 800) */
const Phone: React.FC<{ k: number; children: React.ReactNode; title: string; sub?: string; px?: number }> = ({ k, children, title, sub, px = 540 }) => {
  if (k <= 0.02) return null;
  const x = px, y = 800, w = 470, h = 800;
  return (
    <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
      <g transform={`translate(${x} ${y + (1 - k) * 260}) rotate(${(1 - k) * -8}) translate(${-x} ${-y})`} opacity={Math.min(1, k * 1.6)}>
        <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={56} fill="#1c1f26" stroke={INK} strokeWidth={10} />
        <rect x={x - w / 2 + 18} y={y - h / 2 + 18} width={w - 36} height={h - 36} rx={42} fill="#f4f2ee" />
        <rect x={x - w / 2 + 18} y={y - h / 2 + 18} width={w - 36} height={110} rx={42} fill="#2b6cb0" />
        <rect x={x - w / 2 + 18} y={y - h / 2 + 80} width={w - 36} height={48} fill="#2b6cb0" />
        <circle cx={x - w / 2 + 80} cy={y - h / 2 + 76} r={30} fill="#e9eef5" />
        <text x={x - w / 2 + 128} y={y - h / 2 + 74} fontFamily="Arial, sans-serif" fontWeight={700} fontSize={34} fill="#fff">{title}</text>
        {sub && <text x={x - w / 2 + 128} y={y - h / 2 + 108} fontFamily="Arial, sans-serif" fontSize={22} fill="#cfe0f5">{sub}</text>}
        <g transform={`translate(${x - w / 2 + 40} ${y - h / 2 + 160})`}>{children}</g>
      </g>
    </svg>
  );
};
const Bubble: React.FC<{ y: number; text: string[]; me?: boolean; k: number; w?: number }> = ({ y, text, me, k, w = 330 }) => {
  if (k <= 0.02) return null;
  const h = 26 + text.length * 40, x = me ? 390 - w : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * k})`} opacity={k}>
      <rect width={w} height={h} rx={22} fill={me ? "#cdeccd" : "#ffffff"} stroke="#c9c4bb" strokeWidth={3} />
      {text.map((l, i) => <text key={i} x={20} y={44 + i * 40} fontFamily="Arial, sans-serif" fontSize={30} fill="#222">{l}</text>)}
    </g>
  );
};
/** cartão de ciência (painel claro com cabeçalho de ano e lugar) */
const Card: React.FC<{ k: number; head: string; children: React.ReactNode; y?: number; h?: number }> = ({ k, head, children, y = 430, h = 760 }) => {
  if (k <= 0.02) return null;
  return (
    <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
      <g transform={`translate(540 ${y + h / 2}) scale(${0.7 + 0.3 * k}) translate(-540 ${-(y + h / 2)})`} opacity={k}>
        <rect x={70} y={y} width={940} height={h} rx={40} fill="#f7f3ea" stroke={INK} strokeWidth={10} />
        <rect x={70} y={y} width={940} height={96} rx={40} fill="#ffd400" stroke={INK} strokeWidth={10} />
        <rect x={75} y={y + 60} width={930} height={34} fill="#ffd400" />
        <text x={540} y={y + 66} textAnchor="middle" fontFamily={FONT} fontSize={56} fill={INK}>{head}</text>
        <g transform={`translate(540 ${y + 96 + (h - 96) / 2})`}>{children}</g>
      </g>
    </svg>
  );
};

// ---------------- inserts por plano ----------------
const Insert: React.FC<{ ins: Ins; f: number; a: number; b: number }> = ({ ins, f, a, b }) => {
  const t = f / FPS;
  switch (ins) {
    case "recap": { // lembranças: micro-ondas explodindo, drone com bilhete, mensagem das 3:17
      const items = [
        { t0: 6.75, x: 250, y: 700, r: -8, draw: <g><rect x={-90} y={-70} width={180} height={130} rx={14} fill="#e9e6df" stroke={INK} strokeWidth={7} /><rect x={-70} y={-50} width={100} height={90} fill="#3a3f4a" />
          {Array.from({ length: 8 }, (_, i) => <line key={i} x1={-20} y1={-5} x2={-20 + Math.cos(i * 0.8) * 120} y2={-5 + Math.sin(i * 0.8) * 120} stroke="#ff8a3d" strokeWidth={10} strokeLinecap="round" />)}<circle cx={-20} cy={-5} r={34} fill="#fff3b0" /></g> },
        { t0: 7.45, x: 820, y: 640, r: 7, draw: <g><line x1={-90} y1={-30} x2={90} y2={-30} stroke={INK} strokeWidth={10} /><rect x={-40} y={-44} width={80} height={36} rx={10} fill="#2c3038" />
          {[-90, 90].map((x) => <ellipse key={x} cx={x} cy={-40} rx={46} ry={8} fill="rgba(200,220,255,0.7)" />)}<rect x={-50} y={10} width={100} height={70} fill="#fffbe8" stroke={INK} strokeWidth={5} transform="rotate(-6)" /><line x1={-35} y1={35} x2={35} y2={30} stroke="#888" strokeWidth={5} /></g> },
        { t0: 8.15, x: 540, y: 930, r: -3, draw: <g><rect x={-120} y={-60} width={240} height={120} rx={12} fill="#0b0f14" stroke={INK} strokeWidth={7} /><text x={0} y={22} textAnchor="middle" fontFamily="monospace" fontWeight={700} fontSize={64} fill="#7dffb0">3:17</text></g> },
      ];
      return (
        <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
          {items.map((it, i) => {
            const k = smooth((t - it.t0) / 0.25) * smooth((b - f) / 5);
            if (k <= 0) return null;
            return <g key={i} transform={`translate(${it.x} ${it.y + (1 - k) * 80}) rotate(${it.r}) scale(${0.6 + 0.4 * k})`} opacity={k}>
              <rect x={-160} y={-150} width={320} height={330} fill="#fffdf6" stroke={INK} strokeWidth={8} /><rect x={-138} y={-128} width={276} height={240} fill="#c6d3e6" />
              {it.draw}</g>;
          })}
        </svg>
      );
    }
    case "lupaMosca": {
      const k = pop(f, a + 8, b);
      return <Lupa k={k} id="m" y={820} bg="#3a3550">
        <ellipse cx={-120} cy={170} rx={170} ry={110} fill="#e9b48c" stroke={INK} strokeWidth={8} transform="rotate(-30)" />
        <ellipse cx={130} cy={160} rx={150} ry={100} fill="#e9b48c" stroke={INK} strokeWidth={8} transform="rotate(25)" />
        <g transform="translate(0 -20)"><Fly s={1.9} eyes="#ffc62e" wing={Math.sin(t * 40) * 0.5} /></g>
      </Lupa>;
    }
    case "heart": {
      const k = pop(f, S(T.coracao) - 6, b), beat = 1 + 0.12 * Math.max(0, Math.sin(t * Math.PI * 6)) ** 4;
      const bpm = Math.round(90 + 90 * smooth((t - 12.9) / 0.9));
      if (k <= 0) return null;
      let d = "M 0 0"; for (let x = 0; x <= 520; x += 8) { const ph = ((x / 520) * 3 + t * 3) % 1; d += ` L ${x} ${ph > 0.42 && ph < 0.5 ? -110 * Math.sin((ph - 0.42) / 0.08 * Math.PI) : ph > 0.5 && ph < 0.55 ? 40 : 0}`; }
      return (
        <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, opacity: k }}>
          <g transform="translate(860 470) scale(0.62)">
            <rect x={-260} y={-190} width={520} height={560} rx={40} fill="rgba(10,12,24,0.72)" stroke={INK} strokeWidth={10} />
            <g transform={`translate(0 -60) scale(${beat})`}><path d="M 0 60 C -150 -40 -90 -150 0 -80 C 90 -150 150 -40 0 60 Z" fill="#ff3b30" stroke={INK} strokeWidth={12} strokeLinejoin="round" /></g>
            <Txt x={0} y={150} s={130}>{bpm}</Txt><Txt x={0} y={220} s={48} c="#fff">BPM</Txt>
            <g transform="translate(-230 300) scale(0.885)"><path d={d} fill="none" stroke="#7dffb0" strokeWidth={8} strokeLinejoin="round" /></g>
          </g>
        </svg>
      );
    }
    case "crack": {
      const n = f - S(T.quebrou);
      if (n < 0) return null;
      const impact = n >= 0 && n < 3, k = 1 - smooth((n - 10) / 30);
      return (
        <AbsoluteFill>
          {impact && <AbsoluteFill style={{ background: n === 0 ? "#ffffff" : "#59e3ff" }} />}
          <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, opacity: impact ? 1 : k }}>
            {Array.from({ length: 14 }, (_, i) => {
              const ang = (i / 14) * Math.PI * 2 + hh(i) * 0.3, r1 = 260 + 500 * hh(i + 4);
              let d = `M 540 800`; for (let s = 1; s <= 5; s++) { const r = (r1 * s) / 5, j = (hh(i * 9 + s) - 0.5) * 60; d += ` L ${540 + Math.cos(ang) * r + j} ${800 + Math.sin(ang) * r + j}`; }
              return <path key={i} d={d} stroke={impact ? INK : "#ffffff"} strokeWidth={impact ? 12 : 6} fill="none" strokeLinejoin="round" />;
            })}
          </svg>
        </AbsoluteFill>
      );
    }
    case "vidro": { // a placa "AINDA NÃO DÁ" e as leis da física que continuam de pé
      const kSign = smooth((t - 19.4) / 0.4), br = t - T.da;
      const laws = smooth((t - 22.1) / 0.4);
      return (
        <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
          {["F = m·a", "E = mc²", "LUZ: 300 MIL KM/S"].map((l, i) => (
            <g key={i} transform={`translate(${[230, 540, 850][i]} ${430 + (i % 2) * 70})`} opacity={laws}>
              <rect x={i === 2 ? -175 : -120} y={-46} width={i === 2 ? 350 : 240} height={72} rx={14} fill="rgba(20,30,60,0.8)" stroke="#9fd8ff" strokeWidth={5} />
              <text x={0} y={6} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={800} fontSize={i === 2 ? 30 : 38} fill="#e6f6ff">{l}</text>
            </g>
          ))}
          {br < 0 ? (
            <g opacity={kSign} transform={`translate(540 860) scale(${0.85 + 0.15 * kSign})`}>
              <rect x={-420} y={-150} width={840} height={300} rx={18} fill="rgba(190,230,255,0.35)" stroke="#e9f6ff" strokeWidth={10} />
              <line x1={-380} y1={-120} x2={-250} y2={120} stroke="rgba(255,255,255,0.5)" strokeWidth={12} />
              <Txt x={0} y={42} s={120} c="#ffffff" o={smooth((t - 20.2) / 0.3)}>AINDA NÃO DÁ</Txt>
              {t > 26.2 && <path d="M -60 -150 L -10 -40 L -80 30 L 0 150" stroke="#fff" strokeWidth={6} fill="none" />}
            </g>
          ) : br < 1.2 ? (
            <g>{Array.from({ length: 18 }, (_, i) => {
              const sx = -420 + (i % 6) * 140 + 70, sy = -150 + Math.floor(i / 6) * 100 + 50, vx = (sx / 420) * 900 + (hh(i) - 0.5) * 300, vy = (sy / 150) * 400 - 300 + 1400 * br;
              return <polygon key={i} points="-60,-40 70,-30 40,50 -50,40" transform={`translate(${540 + sx + vx * br} ${860 + sy + vy * br}) rotate(${(hh(i + 3) - 0.5) * 900 * br})`} fill="rgba(200,236,255,0.6)" stroke="#fff" strokeWidth={6} opacity={1 - br / 1.2} />;
            })}</g>
          ) : null}
          {br >= 0 && br < 0.1 && <rect width={W} height={H} fill="#fff" opacity={0.85} />}
        </svg>
      );
    }
    case "harvard": {
      const k = pop(f, a + 6, b);
      const white = smooth((t - 34.9) / 1.4), drain = smooth((t - 37.5) / 1.6), gone = t > 39.5;
      const fur = `rgb(${Math.round(70 + 170 * white)},${Math.round(58 + 182 * white)},${Math.round(52 + 188 * white)})`;
      return (
        <Card k={k} head="2020 · HARVARD">
          <g transform="translate(-200 40)">
            <ellipse cx={0} cy={40} rx={170} ry={110} fill={fur} stroke={INK} strokeWidth={9} />
            <circle cx={150} cy={-20} r={80} fill={fur} stroke={INK} strokeWidth={9} />
            {[-1, 1].map((s) => <circle key={s} cx={150 + s * 50} cy={-90} r={36} fill={fur} stroke={INK} strokeWidth={8} />)}
            <circle cx={185} cy={-30} r={10} fill={INK} /><circle cx={226} cy={-4} r={10} fill="#ff8fa3" stroke={INK} strokeWidth={4} />
            <path d="M -165 60 C -260 80 -280 -20 -230 -60" stroke="#ff8fa3" strokeWidth={14} fill="none" strokeLinecap="round" />
            {t > 33.8 && t < 35.5 && <path d="M 240 -110 l 20 -40 M 270 -90 l 40 -20 M 255 -60 l 45 0" stroke={INK} strokeWidth={9} strokeLinecap="round" />}
          </g>
          <g transform="translate(250 20)" opacity={smooth((t - 36.9) / 0.4)}>
            <path d="M -60 220 L -40 -200 L 40 -200 L 60 220 Z" fill="#f2f2f0" stroke={INK} strokeWidth={8} />
            <path d="M -40 -200 L 40 -200 L 30 220 L -30 220 Z" fill={`rgba(70,50,40,${(1 - drain).toFixed(2)})`} />
            <ellipse cx={0} cy={240} rx={100} ry={50} fill="#f1c7a8" stroke={INK} strokeWidth={8} />
            {Array.from({ length: 6 }, (_, i) => <circle key={i} cx={-60 + i * 24} cy={250 + (i % 2) * 14} r={10} fill="#5a3a28" opacity={1 - smooth((t - 37.6 - i * 0.2) / 0.3)} />)}
            {gone && <g transform="translate(0 250)"><line x1={-50} y1={-40} x2={50} y2={40} stroke="#ff3b30" strokeWidth={16} strokeLinecap="round" /><line x1={50} y1={-40} x2={-50} y2={40} stroke="#ff3b30" strokeWidth={16} strokeLinecap="round" /></g>}
          </g>
        </Card>
      );
    }
    case "celMae": {
      const k = pop(f, a + 4, b), bank = t >= 44.5;
      return <Phone k={k} px={655} title={bank ? "Banco" : "Mãe"} sub={bank ? "conta corrente" : "online"}>
        {!bank ? <>
          <Bubble y={10} k={smooth((t - 40.9) / 0.3)} text={["Fui visitar sua vó", "no interior."]} />
          <Bubble y={130} k={smooth((t - 42.8) / 0.3)} text={["Volto em 3 dias.", "JUÍZO!"]} />
          <Bubble y={250} me k={smooth((t - 43.7) / 0.3)} w={160} text={["ok mãe"]} />
        </> : <g opacity={smooth((t - 44.5) / 0.3)}>
          <text x={195} y={110} textAnchor="middle" fontFamily="Arial, sans-serif" fontSize={32} fill="#555">saldo disponível</text>
          <text x={195} y={200} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={800} fontSize={54} fill="#1f7a3a">R$ 20.000.000</text>
          <text x={195} y={260} textAnchor="middle" fontFamily="Arial, sans-serif" fontSize={28} fill="#888">venda de patente</text>
        </g>}
      </Phone>;
    }
    case "drone": { // visão térmica do drone: a casa sumiu do mapa
      const k = pop(f, S(66.95), b, 6);
      if (k <= 0) return null;
      const gone = smooth((t - 67.2) / 0.5);
      return (
        <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, opacity: k }}>
          <rect x={190} y={560} width={700} height={460} rx={20} fill="#120a2a" stroke={INK} strokeWidth={10} />
          {[0, 1, 2, 3, 4].map((i) => i === 2 ? null : <rect key={i} x={225 + i * 130} y={720} width={110} height={130} rx={10} fill={`hsl(${20 + i * 12},90%,55%)`} />)}
          <rect x={485} y={720} width={110} height={130} rx={10} fill="hsl(40,95%,58%)" opacity={1 - gone} />
          <rect x={485} y={720} width={110} height={130} rx={10} fill="none" stroke="#5ff0ff" strokeWidth={5} strokeDasharray="12 10" opacity={gone} />
          <line x1={540} y1={600} x2={540} y2={990} stroke="rgba(255,255,255,0.4)" strokeWidth={3} /><line x1={230} y1={785} x2={850} y2={785} stroke="rgba(255,255,255,0.4)" strokeWidth={3} />
          <text x={215} y={610} fontFamily="monospace" fontWeight={700} fontSize={30} fill="#ffd400">CÂMERA DO DRONE</text>
        </svg>
      );
    }
    case "emg": {
      const k = pop(f, a + 6, b), u = (f - a) / FPS, tight = Math.floor(u / 0.9) % 2 === 1, bion = t >= 73.6;
      let d = "M 0 0"; for (let x = 0; x <= 360; x += 6) d += ` L ${x} ${tight ? (hh(x + Math.floor(t * 15)) - 0.5) * 90 : (hh(x) - 0.5) * 8}`;
      return (
        <Card k={k} head="ELETRICIDADE DO MÚSCULO">
          <g transform="translate(-60 -70)">
            <path d="M -360 -40 C -200 -90 100 -90 260 -50 L 260 70 C 100 100 -200 100 -360 50 Z" fill="#e8a878" stroke={INK} strokeWidth={9} />
            <ellipse cx={-60} cy={6} rx={tight ? 190 : 210} ry={tight ? 52 : 40} fill="#e0566a" stroke={INK} strokeWidth={7} />
            {tight && Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${-180 + i * 70} ${-10 + (i % 2) * 14} l 14 -26 l 6 18 l 16 -30`} stroke="#ffd400" strokeWidth={8} fill="none" strokeLinejoin="round" />)}
            {[-130, 30].map((x) => <rect key={x} x={x - 26} y={-82} width={52} height={22} rx={6} fill="#3f8fd8" stroke={INK} strokeWidth={5} />)}
          </g>
          <g transform="translate(-300 190)"><rect x={-20} y={-80} width={400} height={160} rx={18} fill="#0b0f14" stroke={INK} strokeWidth={7} />
            <path d={d} transform="translate(0 0)" fill="none" stroke="#7dffb0" strokeWidth={5} /></g>
          <g transform="translate(290 190)" opacity={smooth((t - 73.6) / 0.4)}>
            <path d="M -110 0 L -60 0" stroke={INK} strokeWidth={10} /><path d="M -70 -16 L -50 0 L -70 16" stroke={INK} strokeWidth={10} fill="none" />
            <rect x={-40} y={-50} width={120} height={100} rx={20} fill="#8e98a8" stroke={INK} strokeWidth={7} />
            {[0, 1, 2, 3].map((i) => <rect key={i} x={-34 + i * 30} y={bion && tight ? -66 : -96} width={22} height={bion && tight ? 30 : 56} rx={8} fill="#8e98a8" stroke={INK} strokeWidth={5} />)}
            <line x1={-30} y1={20} x2={70} y2={20} stroke="#ffcf4a" strokeWidth={6} />
          </g>
        </Card>
      );
    }
    case "terra": {
      const k = pop(f, a + 6, b);
      return (
        <Card k={k} head="O ESCUDO DA TERRA" y={420} h={780}>
          <g transform="translate(120 20)">
            {[1, 1.5, 2.1, 2.8].map((s, i) => [-1, 1].map((sd) => <ellipse key={`${i}${sd}`} cx={sd * 90 * s} cy={0} rx={90 * s} ry={70 * s} fill="none" stroke="#5ff0ff" strokeWidth={5} opacity={0.75 - i * 0.12} />))}
            <circle r={100} fill="#2f7fd8" stroke={INK} strokeWidth={9} />
            <path d="M -60 -50 C -20 -80 30 -40 10 0 C -10 40 30 60 60 40 M -80 20 C -60 50 -30 60 -20 80" stroke="#3fa34d" strokeWidth={26} fill="none" strokeLinecap="round" />
          </g>
          <g transform="translate(-380 20)"><circle r={90} fill="#ffcf4a" stroke={INK} strokeWidth={9} />{Array.from({ length: 10 }, (_, i) => <line key={i} x1={Math.cos(i * 0.63) * 105} y1={Math.sin(i * 0.63) * 105} x2={Math.cos(i * 0.63) * 135} y2={Math.sin(i * 0.63) * 135} stroke={INK} strokeWidth={9} strokeLinecap="round" />)}</g>
          {Array.from({ length: 14 }, (_, i) => {
            const ph = ((t * 0.55 + i / 14) % 1), y0 = (hh(i) - 0.5) * 420, x = -270 + ph * 560, bend = Math.max(0, x - 0) / 260;
            const y = y0 + Math.sign(y0 || 1) * bend * bend * 260;
            return <circle key={i} cx={x} cy={y} r={11} fill="#ffd400" stroke={INK} strokeWidth={4} opacity={ph < 0.92 ? 1 : 0} />;
          })}
        </Card>
      );
    }
    case "celAmigo": {
      const k = pop(f, a + 3, b);
      return <Phone k={k} title="Amigo" sub="visto por último há 3 dias">
        <Bubble y={10} k={smooth((t - 99.1) / 0.2)} w={200} text={["Davi??"]} />
        <Bubble y={110} k={smooth((t - 99.4) / 0.2)} w={260} text={["cadê você"]} />
        <Bubble y={210} k={smooth((t - 99.7) / 0.2)} w={330} text={["3 dias sumido...", "responde aí"]} />
      </Phone>;
    }
    case "maos": {
      const k = pop(f, a + 4, b);
      if (k <= 0) return null;
      return (
        <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, opacity: k }}>
          <g transform="translate(540 820)">
            <circle r={330} fill="rgba(20,24,40,0.75)" stroke={INK} strokeWidth={10} />
            {[1, 2, 3].map((i) => <path key={i} d={`M ${-250 + i * 26} ${-60 - i * 40} q 40 -40 0 -80`} stroke="#ff8a3d" strokeWidth={10} fill="none" opacity={0.8 - i * 0.15} strokeLinecap="round" />)}
            <path d="M -330 60 L -60 30 C -20 26 10 50 0 80 L -330 140 Z" fill="#e8a878" stroke={INK} strokeWidth={9} />
            {[0, 1, 2, 3].map((i) => <rect key={i} x={-40 + i * 6} y={20 + i * 24} width={70} height={22} rx={11} fill="#e8a878" stroke={INK} strokeWidth={6} />)}
            <path d="M 330 40 L 60 20 L 40 110 L 330 140 Z" fill="#8e98a8" stroke={INK} strokeWidth={9} />
            {[0, 1, 2, 3].map((i) => <rect key={i} x={20 - i * 4} y={14 + i * 26} width={70} height={22} rx={6} fill="#8e98a8" stroke={INK} strokeWidth={6} />)}
            <line x1={120} y1={60} x2={300} y2={70} stroke="#ffcf4a" strokeWidth={8} />
            <g transform="translate(150 -150)" opacity={smooth((t - 102.8) / 0.3)}><circle r={56} fill="#fff" stroke={INK} strokeWidth={8} /><Txt x={0} y={30} s={80} c="#ff3b30">?</Txt></g>
          </g>
        </svg>
      );
    }
    case "japao": {
      const k = pop(f, a + 6, b), skin = smooth((t - 113.8) / 1.2), smile = smooth((t - 118.1) / 0.3);
      return (
        <Card k={k} head="2024 · JAPÃO">
          <g transform="translate(0 10)">
            <ellipse cx={0} cy={0} rx={190} ry={230} fill="#9aa3b2" stroke={INK} strokeWidth={9} />
            {[-1, 1].map((s) => <circle key={s} cx={s * 70} cy={-40} r={34} fill="#2c3038" stroke={INK} strokeWidth={6} />)}
            <clipPath id="skinClip"><rect x={-200} y={-240 + 480 * (1 - skin)} width={400} height={480} /></clipPath>
            <g clipPath="url(#skinClip)">
              <ellipse cx={0} cy={0} rx={190} ry={230} fill="#f1b8a0" stroke={INK} strokeWidth={9} />
              {[-1, 1].map((s) => <g key={s}><ellipse cx={s * 70} cy={-40} rx={34} ry={26} fill="#fff" stroke={INK} strokeWidth={6} /><circle cx={s * 70} cy={-40} r={12} fill="#2c3038" /></g>)}
            </g>
            <path d={`M -80 90 Q 0 ${90 + 60 * smile} 80 90`} stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" />
            <path d={`M ${-240} ${-120 + 480 * (1 - skin) - 240 + 240} l 40 0`} stroke="#ff8fa3" strokeWidth={0} />
          </g>
          <text x={0} y={300} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={800} fontSize={34} fill="#555">pele crescida em laboratório</text>
        </Card>
      );
    }
    case "celAndroide": {
      const k = pop(f, a + 3, b), call = t >= 132.5;
      return <Phone k={k} title={call ? "Mãe" : "Amigo"} sub={call ? "chamada em andamento" : "online"}>
        {!call ? <>
          <Bubble y={10} k={1} w={330} text={["3 dias sumido...", "responde aí"]} />
          <Bubble y={150} me k={smooth((t - 131.6) / 0.3)} w={340} text={["foi mal! tava", "gripado. amanhã", "eu vou :)"]} />
        </> : <g opacity={smooth((t - 132.5) / 0.2)}><circle cx={195} cy={200} r={90} fill="#e9eef5" stroke="#c9c4bb" strokeWidth={4} />
          <text x={195} y={360} textAnchor="middle" fontFamily="Arial, sans-serif" fontSize={34} fill="#333">00:0{Math.floor(t - 132.5)}</text>
          <circle cx={195} cy={480} r={46} fill="#e53935" /></g>}
      </Phone>;
    }
    case "alarme": {
      const t0 = shotAt(f).id === 36 ? T.alarme1 : T.alarme2, u = t - t0;
      if (u < 0) return null;
      const pulse = 0.5 + 0.5 * Math.sin(u * 14);
      return (
        <AbsoluteFill>
          <AbsoluteFill style={{ boxShadow: `inset 0 0 ${180 + 120 * pulse}px rgba(255,30,20,${(0.55 + 0.3 * pulse).toFixed(2)})` }} />
          <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
            <g transform={`translate(540 520) scale(${0.8 + 0.2 * smooth(u / 0.15) + 0.06 * pulse})`}>
              <path d="M 0 -110 L 120 100 L -120 100 Z" fill="#ffd400" stroke={INK} strokeWidth={14} strokeLinejoin="round" />
              <Txt x={0} y={80} s={150} c={INK}>!</Txt>
            </g>
          </svg>
        </AbsoluteFill>
      );
    }
    case "radio": {
      const k = pop(f, a + 6, b), ear = smooth((t - 167.6) / 0.4);
      const waves = (x: number, y: number, col: string, n = 3) => Array.from({ length: n }, (_, i) => {
        const ph = ((t * 0.9 + i / n) % 1);
        return <path key={i} d={`M ${x + 30 + ph * 90} ${y - 50 - ph * 40} A ${60 + ph * 120} ${60 + ph * 120} 0 0 1 ${x + 30 + ph * 90} ${y + 50 + ph * 40}`} stroke={col} strokeWidth={8} fill="none" strokeDasharray="14 10" opacity={1 - ph} />;
      });
      return (
        <Card k={k} head="O ZUMBIDO INVISÍVEL">
          <g opacity={1 - ear}>
            <g transform="translate(-300 -150)"><rect x={-50} y={-90} width={100} height={180} rx={18} fill="#2c3038" stroke={INK} strokeWidth={7} /><rect x={-38} y={-70} width={76} height={120} fill="#5fa8ff" />{waves(0, 0, "#ff6ad5")}</g>
            <g transform="translate(-300 130)"><rect x={-36} y={-90} width={72} height={160} rx={10} fill="#ffcf4a" stroke={INK} strokeWidth={7} /><line x1={0} y1={-90} x2={0} y2={-160} stroke={INK} strokeWidth={10} />{waves(0, 0, "#ff6ad5")}</g>
            <g transform="translate(160 20)"><rect x={-90} y={-150} width={180} height={300} rx={26} fill="#3a3f4a" stroke={INK} strokeWidth={8} />
              <circle cx={0} cy={-80} r={40} fill="#0b0f14" stroke="#7dffb0" strokeWidth={5} />
              {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-60 + i * 26} y={110 - i * 26 - 20} width={18} height={i * 26 + 20} fill={i < 1 + Math.floor((0.5 + 0.5 * Math.sin(t * 5)) * 5) ? "#7dffb0" : "#2a2e36"} />)}
              <line x1={0} y1={-150} x2={0} y2={-230} stroke={INK} strokeWidth={10} /></g>
          </g>
          <g opacity={ear} transform="translate(0 20)">
            <circle cx={0} cy={0} r={200} fill="#c98a5c" stroke={INK} strokeWidth={9} />
            <path d="M -200 -40 C -180 -200 120 -230 190 -60 C 120 -150 -80 -170 -200 -40 Z" fill="#3a2418" stroke={INK} strokeWidth={8} />
            <ellipse cx={20} cy={20} rx={46} ry={66} fill="#b97a50" stroke={INK} strokeWidth={8} />
            <circle cx={24} cy={24} r={18} fill="#ff3b30" stroke={INK} strokeWidth={5} />
            {waves(30, 24, "#ff3b30", 2)}
          </g>
        </Card>
      );
    }
    case "lupaAlca": { // a alça da mochila com a mosca costurada; depois a comparação com a do Davi
      const k = pop(f, S(T.zoom) + 2, b), cmp = smooth((t - 176.1) / 0.4);
      return <>
        <Lupa k={k * (1 - cmp)} id="a" y={800} bg="#3b4352">
          <rect x={-320} y={-70} width={640} height={140} fill="#2b3140" stroke={INK} strokeWidth={6} transform="rotate(-18)" />
          {Array.from({ length: 12 }, (_, i) => <line key={i} x1={-300 + i * 52} y1={-50} x2={-280 + i * 52} y2={-50} stroke="#c9ced6" strokeWidth={5} transform="rotate(-18)" />)}
          <Fly s={1.5} rot={-18} />
          {[[-60, -30], [60, 30]].map(([x, y], i) => <path key={i} d={`M ${x - 20} ${y - 20} l 40 40 M ${x + 20} ${y - 20} l -40 40`} stroke="#d8d2c4" strokeWidth={6} />)}
        </Lupa>
        {cmp > 0.02 && <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, opacity: cmp * smooth((b - f) / 6) }}>
          <g transform={`translate(285 760) scale(${0.7 + 0.3 * cmp})`}><circle r={210} fill="#e9e4da" stroke={INK} strokeWidth={14} /><Fly s={1.6} eyes="#ffc62e" /></g>
          <Txt x={285} y={1050} s={60} c="#ffd400">A DO DAVI</Txt>
          <g transform={`translate(795 760) scale(${0.7 + 0.3 * cmp})`}><circle r={210} fill="#e9e4da" stroke={INK} strokeWidth={14} /><Fly s={1.6} eyes="#ff3b30" /></g>
          <Txt x={795} y={1050} s={60} c="#ff3b30">ESSA</Txt>
          <Txt x={540} y={790} s={90} c="#ffffff">≠</Txt>
        </svg>}
      </>;
    }
    case "lupaCopia": { // o professor abre a mosca do Davi, faz uma igual e manda de volta
      const k = pop(f, a + 6, b), open = smooth((t - 180.2) / 0.6) * (1 - smooth((t - 181.9) / 0.4)), copy = smooth((t - 182.1) / 0.4), fly = smooth((t - 182.9) / 0.9);
      return <Lupa k={k} id="c" y={760} bg="#d9e3e6">
        <g transform={`translate(${-130 * copy} 0)`}><Fly s={1.3} eyes="#ffc62e" open={open} /></g>
        {copy > 0 && <g transform={`translate(${130 + fly * 260} ${-fly * 320}) rotate(${-30 * fly})`} opacity={copy}><Fly s={1.3} eyes="#ff3b30" wing={Math.sin(t * 40) * 0.5 * fly} /></g>}
        <path d="M 260 220 L 120 60 M 230 240 L 100 80" stroke="#9aa3b2" strokeWidth={12} strokeLinecap="round" opacity={1 - copy} />
      </Lupa>;
    }
    case "fala": {
      const k = pop(f, S(187.85), S(189.8), 5, 5);
      if (k <= 0) return null;
      return (
        <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform={`translate(540 540) scale(${0.7 + 0.3 * k})`} opacity={k}>
            <rect x={-420} y={-120} width={840} height={240} rx={60} fill="#fff" stroke={INK} strokeWidth={10} />
            <path d="M 180 115 L 240 230 L 260 110 Z" fill="#fff" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
            <rect x={175} y={98} width={95} height={20} fill="#fff" />
            <text x={0} y={-12} textAnchor="middle" fontFamily={FONT} fontSize={74} fill={INK}>"PRONTO, PROFESSOR.</text>
            <text x={0} y={72} textAnchor="middle" fontFamily={FONT} fontSize={74} fill="#ff3b30" opacity={smooth((t - 189.0) / 0.15)}>TÁ LÁ DENTRO."</text>
          </g>
        </svg>
      );
    }
    case "lupaVazia": {
      const k = pop(f, a + 8, b), empty = t >= T.vazia - 0.3;
      return <Lupa k={k} id="v" y={800} bg="#3b4352">
        <rect x={-320} y={-70} width={640} height={140} fill="#2b3140" stroke={INK} strokeWidth={6} transform="rotate(-18)" />
        {Array.from({ length: 12 }, (_, i) => <line key={i} x1={-300 + i * 52} y1={-50} x2={-280 + i * 52} y2={-50} stroke="#c9ced6" strokeWidth={5} transform="rotate(-18)" />)}
        {!empty ? <Fly s={1.5} rot={-18} /> : <g>{[[-60, -30], [60, 30], [0, 0]].map(([x, y], i) => <path key={i} d={`M ${x - 16} ${y} q 8 -20 16 0 q 8 20 16 0`} stroke="#d8d2c4" strokeWidth={5} fill="none" />)}</g>}
      </Lupa>;
    }
    case "rec": {
      const k = pop(f, S(221.8), b), u = t - 224;
      if (k <= 0) return null;
      const blocked = smooth((t - 219.7) / 0.4);
      return (
        <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
          <g opacity={blocked * (1 - smooth((t - 222) / 0.3))} transform="translate(540 760)">
            {[0, 1, 2].map((i) => <path key={i} d={`M ${-60 - i * 45} ${-20 - i * 30} A ${70 + i * 55} ${70 + i * 55} 0 0 1 ${60 + i * 45} ${-20 - i * 30}`} stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" />)}
            <circle r={18} fill="#fff" /><line x1={-170} y1={-170} x2={170} y2={60} stroke="#ff3b30" strokeWidth={22} strokeLinecap="round" />
          </g>
          <g opacity={k} transform="translate(540 760)">
            <rect x={-230} y={-80} width={460} height={160} rx={30} fill="rgba(10,10,16,0.82)" stroke={INK} strokeWidth={8} />
            <circle cx={-140} cy={0} r={36} fill={Math.floor(t * 2) % 2 ? "#ff3b30" : "#5a1b18"} />
            <text x={-80} y={26} fontFamily={FONT} fontSize={86} fill="#fff">REC</text>
            {u > 0 && <text x={130} y={22} fontFamily="monospace" fontWeight={700} fontSize={40} fill="#ffd400">{`0${Math.floor(u / 60)}:${String(Math.floor(u % 60)).padStart(2, "0")}`}</text>}
          </g>
        </svg>
      );
    }
    case "lupaFinal": {
      const k = pop(f, S(229.6), b + 30, 10);
      return <>
        <Lupa k={k} id="f" y={620} r={250} bg="#e9d6b8">
          <Fly s={2.0} rot={90} wing={Math.sin(t * 50) * 0.4} />
        </Lupa>
        {k > 0.5 && <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, opacity: smooth((t - 230.4) / 0.3) }}>
          <line x1={430} y1={1010} x2={650} y2={1010} stroke={INK} strokeWidth={16} /><line x1={430} y1={1010} x2={650} y2={1010} stroke="#ffd400" strokeWidth={8} />
          <Txt x={540} y={1090} s={64}>5 mm</Txt>
        </svg>}
      </>;
    }
    case "pergunta": {
      const k = smooth((t - T.segue) / 0.3);
      if (k <= 0) return null;
      return (
        <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
          <g transform={`translate(540 760) scale(${0.7 + 0.3 * k})`} opacity={k}>
            <Txt x={0} y={0} s={120} c="#ffffff">PARTE 10</Txt>
            <Txt x={0} y={110} s={60} c="#ffd400">SEGUE AÍ</Txt>
          </g>
        </svg>
      );
    }
  }
  return null;
};

export const Overlay: React.FC = () => {
  const f = useCurrentFrame(), s = shotAt(f);
  if ((getInputProps() as { clean?: boolean }).clean) return null; // capa: só o desenho
  // flash branco nas trocas de tempo (lembrança do professor) e na quebra
  const flashes = [S(T.cabelo) - 1, s.id === 44 ? s.a : -99, S(184.5)];
  let flash = 0; for (const a of flashes) { const n = f - a; if (n >= 0 && n < 4) flash = Math.max(flash, [0.9, 0.6, 0.35, 0.15][n]); }
  // cartões de lembrança da Lupa da cena 54 continuam até o fim do plano (lupaFinal usa b+30)
  const ins = s.ins;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {s.teal && <AbsoluteFill style={{ background: "#2aa6a0", mixBlendMode: "color", opacity: 0.38 }} />}
      {s.gray && <AbsoluteFill style={{ background: "#808080", mixBlendMode: "saturation", opacity: 0.85 }} />}
      {(s.teal || s.gray) && <AbsoluteFill style={{ boxShadow: "inset 0 0 220px rgba(0,0,0,0.6)" }} />}
      {ins && <Insert ins={ins} f={f} a={s.a} b={s.b} />}
      <Captions f={f} />
      <div style={{ position: "absolute", right: 34, top: 0.655 * H, fontFamily: "Arial, sans-serif", fontWeight: 700, fontSize: 34, color: "#ffffff", opacity: 0.4, textShadow: "0 2px 4px rgba(0,0,0,0.6)" }}>@Rickidiculo</div>
      {flash > 0 && <AbsoluteFill style={{ background: "#ffffff", opacity: flash }} />}
    </AbsoluteFill>
  );
};
