// Camada 2D da parte 5 do Ivou: legendas (1-3 palavras, no alto), lupas, cartões de explicação (tela num olho, olhar,
// cirurgia, chip, memória, gavetas, Maricá, servidor, lei eleitoral), a tela do tapa-olho e a assinatura @Rickidiculo.
// Tudo em px de 1080 x 1920. Nada de rótulo de "lado A/B": as etiquetas são áreas do conhecimento (PSICOLOGIA, ECONOMIA...).
// Legendas e textos ficam entre 10 % e 62 % da altura e nunca por cima das demonstrações.
import React from "react";
import { AbsoluteFill, useCurrentFrame, getInputProps } from "remotion";
import { FPS, shotAt, T, clamp01, smooth, lerp, S, Ins, project, ROBOT_END, IVOU_END } from "./story";
import WORDS from "./words.json";

const FONT = "Impact, 'Arial Black', sans-serif";
const W = 1080, H = 1920;
const INK = "#111";
const pop = (f: number, a: number, b: number, inF = 8, outF = 6) => Math.min(smooth((f - a) / inF), smooth((b - f) / outF));
/** texto claro ganha contorno preto; texto escuro fica sem contorno (senão vira borrão) */
const lum = (c: string) => { const h = c.replace("#", ""), v = h.length === 3 ? h.split("").map((x) => x + x).join("") : h; const n = parseInt(v, 16); return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255; };
const Txt: React.FC<{ x: number; y: number; s: number; c?: string; a?: "start" | "middle" | "end"; children: React.ReactNode; o?: number }> = ({ x, y, s, c = "#ffd400", a = "middle", children, o = 1 }) => (
  <text x={x} y={y} textAnchor={a} fontFamily={FONT} fontSize={s} fill={c} stroke={INK} strokeWidth={lum(c) > 0.55 ? s * 0.16 : 0} paintOrder="stroke" opacity={o} strokeLinejoin="round" letterSpacing={1}>{children}</text>
);
const Svg: React.FC<{ children: React.ReactNode; o?: number }> = ({ children, o = 1 }) => <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0, opacity: o }}>{children}</svg>;

// ---------------- legendas ----------------
type Word = { text: string; start: number; end: number };
const RED = ["sombra", "sala", "tripé", "recibo", "gabinete", "vereador", "evil", "morty", "convite", "curva", "boca", "lido", "tapa-olho", "tela", "dados",
  "olhar", "olhos", "distância", "robozinho", "frança", "remoto", "pupila", "esforço", "chip", "cérebro", "nervo", "quebrou", "sei", "cartão", "internet",
  "olho", "tudo", "adotar", "renda", "maricá", "cópia", "bairro", "dobrou", "manda", "voto", "continua", "paisagem", "pensar", "você", "senha", "apitou",
  "administrador", "centro", "deu", "seis"];
const WS = WORDS as Word[];
const chunks = (() => {
  const out: { words: Word[]; a: number; b: number }[] = [];
  let cur: Word[] = [];
  const flush = () => { if (cur.length) out.push({ words: cur, a: cur[0].start, b: cur[cur.length - 1].end }); cur = []; };
  for (const w of WS) {
    const len = cur.reduce((s, x) => s + x.text.length + 1, 0) + w.text.length;
    if (cur.length >= 3 || (cur.length && len > 15)) flush();
    cur.push(w);
    if (/[.,?!…:"]$/.test(w.text)) flush();
  }
  flush();
  for (let i = 0; i < out.length; i++) out[i].b = i + 1 < out.length ? Math.min(out[i + 1].a, out[i].b + 0.6) : out[i].b + 0.9;
  return out;
})();
const clean = (s: string) => s.replace(/\.\.\.|…/g, "").replace(/["“”]/g, "").replace(/[.,!:]$/g, "");
const Captions: React.FC<{ f: number }> = ({ f }) => {
  const t = f / FPS, lead = 2 / FPS, s = shotAt(f);
  if (s.noCap?.some(([a, b]) => t >= a && t < b)) return null;
  const c = chunks.find((k) => t >= k.a - lead && t < k.b - lead);
  if (!c) return null;
  const age = f - Math.round((c.a - lead) * FPS), sc = 0.82 + 0.18 * smooth(age / 4) + 0.04 * Math.sin(clamp01(age / 6) * Math.PI);
  return (
    <div style={{ position: "absolute", left: 40, right: 40, top: s.capY * H - 70, height: 140, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${sc})` }}>
      <div style={{ fontFamily: FONT, fontSize: 90, lineHeight: 1, textAlign: "center", letterSpacing: 1, textTransform: "uppercase", background: "rgba(10,12,24,0.32)", borderRadius: 28, padding: "10px 26px 14px" }}>
        {c.words.map((w, i) => {
          const txt = clean(w.text), red = RED.includes(txt.toLowerCase().replace(/[?]/g, ""));
          return <span key={i} style={{ color: red ? "#ff3b30" : "#ffd400", WebkitTextStroke: "11px #111", paintOrder: "stroke fill", textShadow: "0 6px 0 rgba(0,0,0,0.35)", marginRight: i < c.words.length - 1 ? 22 : 0 }}>{txt}</span>;
        })}
      </div>
    </div>
  );
};

// ---------------- peças reutilizáveis ----------------
const Lupa: React.FC<{ k: number; x?: number; y?: number; r?: number; id: string; children: React.ReactNode; bg?: string }> = ({ k, x = 540, y = 860, r = 290, id, children, bg = "#e9e4da" }) => {
  if (k <= 0.02) return null;
  const sc = 0.25 + 0.75 * k;
  return (
    <Svg>
      <defs><clipPath id={`lens${id}`}><circle cx={x} cy={y} r={r} /></clipPath></defs>
      <g transform={`translate(${x} ${y}) scale(${sc}) translate(${-x} ${-y})`} opacity={Math.min(1, k * 2)}>
        <line x1={x + r * 0.72} y1={y + r * 0.72} x2={x + r * 1.05} y2={y + r * 1.05} stroke={INK} strokeWidth={66} strokeLinecap="round" />
        <line x1={x + r * 0.74} y1={y + r * 0.74} x2={x + r * 1.03} y2={y + r * 1.03} stroke="#7a4b2a" strokeWidth={46} strokeLinecap="round" />
        <g clipPath={`url(#lens${id})`}><rect x={x - r} y={y - r} width={2 * r} height={2 * r} fill={bg} /><g transform={`translate(${x} ${y})`}>{children}</g></g>
        <circle cx={x} cy={y} r={r} fill="none" stroke={INK} strokeWidth={42} />
        <circle cx={x} cy={y} r={r} fill="none" stroke="#c9ced6" strokeWidth={24} />
        <path d={`M ${x - r * 0.62} ${y - r * 0.45} A ${r * 0.78} ${r * 0.78} 0 0 1 ${x - r * 0.2} ${y - r * 0.74}`} stroke="rgba(255,255,255,0.75)" strokeWidth={14} fill="none" strokeLinecap="round" />
      </g>
    </Svg>
  );
};
/** cartão de papel (explicação) no meio da tela, abaixo da legenda */
const Card: React.FC<{ k: number; head?: string; children: React.ReactNode; y?: number; h?: number; src?: string }> = ({ k, head, children, y = 420, h = 760, src }) => {
  if (k <= 0.02) return null;
  return (
    <Svg>
      <g transform={`translate(540 ${y + h / 2}) scale(${0.8 + 0.2 * k}) rotate(${(1 - k) * -4}) translate(-540 ${-(y + h / 2)})`} opacity={Math.min(1, k * 1.5)}>
        <rect x={70} y={y + 12} width={940} height={h} rx={30} fill="rgba(0,0,0,0.35)" />
        <rect x={60} y={y} width={940} height={h} rx={30} fill="#fbf6ea" stroke={INK} strokeWidth={8} />
        {head && <><rect x={60} y={y} width={940} height={96} rx={30} fill="#1f3566" /><rect x={60} y={y + 60} width={940} height={36} fill="#1f3566" />
          <Txt x={540} y={y + 70} s={60} c="#ffffff">{head}</Txt></>}
        <g transform={`translate(60 ${y + (head ? 96 : 0)})`}>{children}</g>
        {src && <text x={540} y={y + h - 22} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={700} fontSize={30} fill="#6b6257">{src}</text>}
      </g>
    </Svg>
  );
};
const Chip: React.FC<{ k: number; text: string; y?: number; c?: string }> = ({ k, text, y = 430, c = "#2a9d8f" }) => {
  if (k <= 0.02) return null;
  const w = text.length * 33 + 80;
  return (
    <Svg o={Math.min(1, k * 1.5)}>
      <g transform={`translate(540 ${y}) scale(${0.7 + 0.3 * k}) translate(-540 ${-y})`}>
        <rect x={540 - w / 2} y={y - 46} width={w} height={92} rx={46} fill={c} stroke={INK} strokeWidth={7} />
        <Txt x={540} y={y + 20} s={56} c="#ffffff">{text}</Txt>
      </g>
    </Svg>
  );
};
/** nota de Curva (centro em 0,0; 380 x 180) */
const Curva: React.FC<{ s?: number; gray?: number }> = ({ s = 1, gray = 0 }) => (
  <g transform={`scale(${s})`} style={{ filter: gray ? `grayscale(${gray})` : undefined }}>
    <rect x={-190} y={-90} width={380} height={180} rx={14} fill="#2a9d8f" stroke={INK} strokeWidth={8} />
    <rect x={-176} y={-76} width={352} height={152} rx={10} fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth={4} />
    <path d="M -150 50 C -90 -60 -30 60 20 -30" stroke="#ffd400" strokeWidth={12} fill="none" strokeLinecap="round" />
    <Txt x={160} y={-8} s={66} c="#ffffff" a="end">1</Txt>
    <Txt x={160} y={60} s={42} c="#ffffff" a="end">CURVA</Txt>
  </g>
);
const Coin: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 26 }) => (
  <g><circle cx={x} cy={y} r={r} fill="#d9b44a" stroke={INK} strokeWidth={5} /><circle cx={x} cy={y} r={r * 0.62} fill="#c9ced6" /><Txt x={x} y={y + r * 0.35} s={r * 0.9} c={INK}>1</Txt></g>
);
const Check: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => k <= 0.02 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * (0.4 + 0.6 * k)})`} opacity={k}><circle r={34} fill="#2fb35a" stroke={INK} strokeWidth={6} /><path d="M -16 2 L -4 14 L 18 -12" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
);
const Sun: React.FC<{ x: number; y: number; r?: number }> = ({ x, y, r = 40 }) => (
  <g>{Array.from({ length: 10 }, (_, i) => <line key={i} x1={x + Math.cos(i * 0.628) * r * 1.25} y1={y + Math.sin(i * 0.628) * r * 1.25} x2={x + Math.cos(i * 0.628) * r * 1.6} y2={y + Math.sin(i * 0.628) * r * 1.6} stroke="#f2a93b" strokeWidth={8} strokeLinecap="round" />)}
    <circle cx={x} cy={y} r={r} fill="#ffd400" stroke={INK} strokeWidth={6} /></g>
);
/** poste com sombra no chão (base em 0,0) */
const Pole: React.FC<{ len: number }> = ({ len }) => (
  <g><polygon points={`0,0 ${len},10 ${len},26 0,16`} fill="rgba(40,30,60,0.55)" /><rect x={-10} y={-210} width={20} height={216} fill="#8a8f99" stroke={INK} strokeWidth={5} />
    <rect x={-10} y={-210} width={70} height={12} fill="#8a8f99" stroke={INK} strokeWidth={4} /></g>
);
const Phone: React.FC<{ k: number; children: React.ReactNode; title: string; x?: number; y?: number }> = ({ k, children, title, x = 540, y = 820 }) => {
  if (k <= 0.02) return null;
  const w = 440, h = 720;
  return (
    <Svg>
      <g transform={`translate(${x} ${y + (1 - k) * 260}) rotate(${(1 - k) * -8}) translate(${-x} ${-y})`} opacity={Math.min(1, k * 1.6)}>
        <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={56} fill="#1c1f26" stroke={INK} strokeWidth={10} />
        <rect x={x - w / 2 + 18} y={y - h / 2 + 18} width={w - 36} height={h - 36} rx={42} fill="#0f1a1a" />
        <rect x={x - w / 2 + 18} y={y - h / 2 + 18} width={w - 36} height={110} rx={42} fill="#2a9d8f" />
        <Txt x={x} y={y - h / 2 + 96} s={54} c="#ffffff">{title}</Txt>
        <g transform={`translate(${x} ${y})`}>{children}</g>
      </g>
    </Svg>
  );
};

// ---------------- peças da parte 5 ----------------
const TEAL = "#5ff0e0";
/** olho de frente (centro 0,0): branco, íris e pupila de raio pr */
const Eye: React.FC<{ r?: number; pr: number; iris?: string; lx?: number }> = ({ r = 150, pr, iris = "#6b4226", lx = 0 }) => (
  <g>
    <path d={`M ${-r * 1.5} 0 Q 0 ${-r * 1.25} ${r * 1.5} 0 Q 0 ${r * 1.25} ${-r * 1.5} 0 Z`} fill="#fff" stroke={INK} strokeWidth={8} />
    <circle cx={lx} cy={0} r={r * 0.62} fill={iris} stroke={INK} strokeWidth={5} />
    <circle cx={lx} cy={0} r={pr} fill="#111" />
    <circle cx={lx - r * 0.2} cy={-r * 0.2} r={r * 0.1} fill="#fff" opacity={0.85} />
  </g>
);
/** o tapa-olho desenhado (centro 0,0) */
const PatchIcon: React.FC<{ s?: number; glow?: number }> = ({ s = 1, glow = 0 }) => {
  const hex = (r: number) => Array.from({ length: 6 }, (_, i) => { const a = (Math.PI / 3) * i + Math.PI / 6; return `${Math.cos(a) * r},${Math.sin(a) * r * 0.92}`; }).join(" ");
  return (
    <g transform={`scale(${s})`}>
      {glow > 0.02 && <polygon points={hex(108)} fill={TEAL} opacity={0.45 * glow} />}
      <path d="M 80 -18 Q 120 -36 132 50 M 80 18 Q 118 34 132 86" stroke="#20263a" strokeWidth={8} fill="none" strokeLinecap="round" />
      <polygon points={hex(92)} fill="#1d2a4a" stroke="#0e1424" strokeWidth={10} />
      {[0, 2, 4].map((i) => { const a = (Math.PI / 3) * i + Math.PI / 6; return <line key={i} x1={Math.cos(a) * 74} y1={Math.sin(a) * 68} x2={Math.cos(a) * 46} y2={Math.sin(a) * 42} stroke="#4f7fc0" strokeWidth={6} />; })}
      <circle r={34} fill={glow > 0.02 ? "#7ff5e8" : "#2a9d8f"} />
      <circle cx={-11} cy={-11} r={8} fill="#e8fffb" />
      <path d="M -52 58 Q -26 24 6 62" stroke="#ffd400" strokeWidth={8} fill="none" strokeLinecap="round" />
    </g>
  );
};
/** etiqueta de área do conhecimento (no alto, abaixo da legenda) */
const Area: React.FC<{ k: number; text: string; y?: number }> = ({ k, text, y = 430 }) => <Chip k={k} text={text} y={y} c="#1f3566" />;
const Bubble: React.FC<{ x: number; y: number; k: number; w?: number; h?: number; tail?: [number, number]; children: React.ReactNode }> = ({ x, y, k, w = 520, h = 170, tail = [-60, 160], children }) => k <= 0.02 ? null : (
  <g transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * k})`} opacity={k}>
    <path d={`M -40 ${h / 2 - 20} L ${tail[0]} ${tail[1]} L 50 ${h / 2 - 20} Z`} fill="#fff" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={60} fill="#fff" stroke={INK} strokeWidth={8} />
    <rect x={-36} y={h / 2 - 34} width={80} height={30} fill="#fff" />
    {children}
  </g>
);
const House: React.FC<{ x: number; y: number; c: string }> = ({ x, y, c }) => (
  <g transform={`translate(${x} ${y})`}><rect x={-55} y={-60} width={110} height={90} fill={c} stroke={INK} strokeWidth={6} /><path d="M -70 -55 L 0 -115 L 70 -55 Z" fill="#c25a3c" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <rect x={-15} y={-10} width={30} height={40} fill="#6b4a3a" /></g>
);

// ---------------- inserts por plano ----------------
const Insert: React.FC<{ ins: Ins; f: number; a: number; b: number }> = ({ ins, f, a, b }) => {
  const t = f / FPS, id = shotAt(f).id;
  switch (ins) {
    case "parte5": { const k = pop(f, S(0.15), S(3.2), 8); return <Chip k={k} text="PARTE 5" y={430} c="#c0262e" />; }
    case "lupaTripe": {
      const k = pop(f, a + 4, b, 10), tri = smooth((t - T.tripe + 0.1) / 0.3);
      const pts = [0, 1, 2].map((i) => { const an = (i * 2 * Math.PI) / 3 - Math.PI / 2; return [Math.cos(an) * 150, Math.sin(an) * 150 + 20]; });
      return <Lupa k={k} id="t" y={880} r={280} bg="#b9a58a">
        {Array.from({ length: 70 }, (_, i) => <rect key={i} x={((i * 97) % 560) - 280} y={((i * 53) % 560) - 280} width={10} height={4} fill="rgba(240,236,226,0.35)" />)}
        {[-140, -40, 60, 160].map((y) => <line key={y} x1={-300} y1={y} x2={300} y2={y} stroke="rgba(90,60,30,0.3)" strokeWidth={4} />)}
        {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={22} fill="rgba(40,30,25,0.85)" />)}
        {tri > 0.02 && <polygon points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke="#ffd400" strokeWidth={8} strokeDasharray="26 18" opacity={tri} />}
      </Lupa>;
    }
    case "recibo": {
      const k = pop(f, S(T.recibo + 0.2), b, 10), unf = smooth((t - T.recibo - 0.2) / 0.6), gab = smooth((t - T.gabinete) / 0.3);
      if (k <= 0.02) return null;
      return <Svg o={Math.min(1, k * 1.5)}><g transform={`translate(540 760) rotate(${-3 + 3 * unf}) scale(${0.55 + 0.45 * k}, ${(0.55 + 0.45 * k) * (0.15 + 0.85 * unf)})`}>
        <rect x={-330} y={-330} width={660} height={660} fill="#fbf8ef" stroke={INK} strokeWidth={6} />
        {[-200, -40, 120].map((y) => <line key={y} x1={-330} y1={y} x2={330} y2={y + 14} stroke="rgba(0,0,0,0.12)" strokeWidth={4} />)}
        <Txt x={0} y={-250} s={70} c={INK}>RECIBO</Txt>
        <Txt x={0} y={-160} s={40} c="#6b6257">RECEBI DO</Txt>
        <g opacity={0.35 + 0.65 * gab}><Txt x={0} y={-70} s={64} c="#c0262e">GABINETE DO</Txt><Txt x={0} y={10} s={64} c="#c0262e">VEREADOR</Txt></g>
        <Txt x={0} y={110} s={44} c={INK}>ALUGUEL DA SALA</Txt><Txt x={0} y={170} s={44} c={INK}>2º ANDAR · 1 MÊS</Txt>
        <path d="M -150 260 C -100 210 -60 300 -10 250 C 30 210 80 290 150 240" stroke="#1f3566" strokeWidth={6} fill="none" />
      </g></Svg>;
    }
    case "convite": {
      const k = pop(f, S(19.5), b, 10), q = smooth((t - T.curva + 0.3) / 0.3);
      return <Card k={k} y={430} h={600}>
        <g transform="translate(470 110)"><circle r={60} fill="#e8c45a" stroke={INK} strokeWidth={6} /><Txt x={0} y={22} s={60} c="#7a5a12">★</Txt></g>
        <Txt x={470} y={230} s={46} c="#6b6257">CÂMARA MUNICIPAL</Txt>
        <Txt x={470} y={330} s={58} c={INK}>O VEREADOR QUER</Txt>
        <g opacity={0.3 + 0.7 * q}><Txt x={470} y={410} s={68} c="#2a9d8f">CONHECER A CURVA.</Txt></g>
        <Txt x={470} y={520} s={56} c="#c0262e">QUINTA, 10H</Txt>
      </Card>;
    }
    case "telaOlho": {
      const k = pop(f, a, b, 10), scr = smooth((t - T.tela + 0.2) / 0.4), e1 = smooth((t - 37.2) / 0.3), e2 = smooth((t - 38.5) / 0.3), helm = smooth((t - 38.0) / 0.4);
      return <Card k={k} head="UMA TELA NUM OLHO SÓ" y={420} h={760}>
        {/* cabeça de lado com o tapa-olho e a telinha por dentro */}
        <g transform="translate(250 300)">
          <path d="M -40 -170 C 90 -190 150 -90 140 0 L 175 40 L 140 60 C 140 120 110 150 60 160 L 40 230 L -120 230 L -110 120 C -190 60 -170 -150 -40 -170 Z" fill="#f1c7a3" stroke={INK} strokeWidth={7} />
          <path d="M -60 -175 C 60 -200 150 -130 140 -60 C 90 -110 0 -110 -100 -90 Z" fill="#6b4226" />
          <circle cx={105} cy={-10} r={14} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={111} cy={-10} r={6} fill="#111" />
          <rect x={128} y={-48} width={30} height={76} rx={8} fill="#1d2a4a" stroke={INK} strokeWidth={5} />
          <rect x={122} y={-38} width={8} height={56} fill={scr > 0.02 ? TEAL : "#2a3f5a"} opacity={0.4 + 0.6 * scr} />
          {scr > 0.02 && <path d="M 122 -10 L 112 -10" stroke={TEAL} strokeWidth={6} opacity={scr} />}
          {scr > 0.02 && <Txt x={20} y={300} s={44} c="#2a6fd1" o={scr}>TELA POR DENTRO</Txt>}
        </g>
        {/* um olho vê a rua, o outro os dados */}
        {e1 > 0.02 && <g transform="translate(700 120)" opacity={e1}><rect x={-150} y={-70} width={300} height={150} rx={16} fill="#a9d4f5" stroke={INK} strokeWidth={6} />
          <rect x={-150} y={30} width={300} height={50} fill="#8a8c96" /><rect x={-120} y={-30} width={70} height={60} fill="#f3d36b" stroke={INK} strokeWidth={4} /><rect x={-20} y={-45} width={80} height={75} fill="#e89aa8" stroke={INK} strokeWidth={4} />
          <Txt x={0} y={135} s={48} c={INK}>A RUA</Txt></g>}
        {e2 > 0.02 && <g transform="translate(700 345)" opacity={e2}><rect x={-150} y={-70} width={300} height={150} rx={16} fill="#0f1a2a" stroke={INK} strokeWidth={6} />
          {["72 BPM", "x: 12,4", "OK ✓"].map((l, i) => <text key={i} x={-125} y={-25 + i * 42} fontFamily="Consolas, monospace" fontWeight={700} fontSize={32} fill={TEAL}>{l}</text>)}
          <Txt x={0} y={135} s={48} c={INK}>OS DADOS</Txt></g>}
        {helm > 0.02 && <g transform="translate(700 585) scale(0.8)" opacity={helm}>
          <path d="M -90 10 C -90 -80 90 -80 90 10 L 90 40 L -90 40 Z" fill="#5e6b4a" stroke={INK} strokeWidth={6} />
          <rect x={10} y={0} width={46} height={36} rx={6} fill="#7fd8ff" stroke={INK} strokeWidth={5} opacity={0.9} />
          <Txt x={0} y={100} s={46} c="#3d5a3d">CAPACETE DE PILOTO</Txt>
        </g>}
      </Card>;
    }
    case "olhar": {
      const k = pop(f, a, b, 10), LET = "ABCDEFGHIJKLMNOPQR".split("");
      const seq: [number, string][] = [[42.6, "O"], [43.4, "L"], [44.2, "A"]];
      const cur = seq.filter(([t0]) => t >= t0 - 0.5);
      const target = cur.length ? cur[cur.length - 1][1] : "J";
      const idx = LET.indexOf(target), cx = 145 + (idx % 6) * 130, cy = 380 + Math.floor(idx / 6) * 110;
      const prev = cur.length > 1 ? cur[cur.length - 2][1] : "J", pi = LET.indexOf(prev), px = 145 + (pi % 6) * 130, py = 380 + Math.floor(pi / 6) * 110;
      const mv = cur.length ? smooth((t - (cur[cur.length - 1][0] - 0.5)) / 0.35) : 1;
      const mx = lerp(px, cx, mv), my = lerp(py, cy, mv);
      const typed = seq.filter(([t0]) => t >= t0).map(([, l]) => (l === "A" ? "Á" : l)).join("");
      return <Card k={k} head="ESCREVER COM OS OLHOS" y={420} h={760}>
        <g transform="translate(470 175)"><Eye r={70} pr={16} lx={((mx - 470) / 470) * 36} /></g>
        {LET.map((l, i) => <g key={l}><rect x={145 + (i % 6) * 130 - 52} y={380 + Math.floor(i / 6) * 110 - 46} width={104} height={92} rx={14} fill={l === target && mv > 0.95 && typed.length ? "#ffd400" : "#e9eef5"} stroke={INK} strokeWidth={4} />
          <Txt x={145 + (i % 6) * 130} y={380 + Math.floor(i / 6) * 110 + 20} s={56} c={INK}>{l}</Txt></g>)}
        <g transform={`translate(${mx} ${my})`}><circle r={56} fill="none" stroke="#ff3b30" strokeWidth={8} /><line x1={-76} y1={0} x2={-40} y2={0} stroke="#ff3b30" strokeWidth={8} /><line x1={40} y1={0} x2={76} y2={0} stroke="#ff3b30" strokeWidth={8} /></g>
        <rect x={250} y={665} width={440} height={0} />
        {typed && <Txt x={470} y={300} s={64} c="#1f3566">{typed}</Txt>}
      </Card>;
    }
    case "mira": {
      const k = smooth((t - 47.6) / 0.3), [x, y] = project(id, f, ROBOT_END), arr = smooth((t - 49.9) / 0.3);
      if (k <= 0.02) return null;
      return <Svg o={k}><g transform={`translate(${x} ${y}) scale(${1.4 - 0.4 * k})`}>
        <circle r={70} fill="none" stroke={TEAL} strokeWidth={8} /><circle r={10} fill={TEAL} />
        {[0, 1, 2, 3].map((i) => <line key={i} x1={0} y1={-92} x2={0} y2={-56} stroke={TEAL} strokeWidth={8} transform={`rotate(${i * 90})`} />)}
        {arr > 0.02 && <circle r={70 + 40 * arr} fill="none" stroke={TEAL} strokeWidth={6} opacity={1 - arr} />}
      </g></Svg>;
    }
    case "cirurgia": {
      const k = pop(f, a, b, 10), sig = clamp01((t - 51.8) / 1.8), fr = smooth((t - T.franca) / 0.3);
      return <Card k={k} head="CIRURGIA A DISTÂNCIA · 2001" y={420} h={760} src="Fonte: Nature (2001)">
        <path d="M 0 360 Q 470 300 940 360 L 940 560 L 0 560 Z" fill="#a9d4f5" opacity={0.6} />
        <g transform="translate(170 330)"><path d="M -110 0 Q -110 -120 0 -130 Q 110 -120 110 0 Q 0 60 -110 0 Z" fill="#cfe3c4" stroke={INK} strokeWidth={6} />
          <circle cx={-10} cy={-150} r={30} fill="#f0c49a" stroke={INK} strokeWidth={5} /><rect x={-40} y={-120} width={60} height={80} rx={14} fill="#f4f1ea" stroke={INK} strokeWidth={5} />
          <rect x={24} y={-90} width={60} height={34} rx={6} fill="#3a3f4a" stroke={INK} strokeWidth={4} /><line x1={54} y1={-90} x2={54} y2={-118} stroke={INK} strokeWidth={6} />
          <Txt x={0} y={110} s={50} c={INK}>NOVA YORK</Txt></g>
        <g transform="translate(770 330)" opacity={0.35 + 0.65 * fr}><path d="M -110 0 Q -110 -120 0 -130 Q 110 -120 110 0 Q 0 60 -110 0 Z" fill="#cfe3c4" stroke={INK} strokeWidth={6} />
          <rect x={-80} y={-70} width={160} height={30} rx={8} fill="#f4f1ea" stroke={INK} strokeWidth={5} />
          <path d="M 60 -200 L 20 -140 L 0 -80" stroke="#8a8f99" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" /><circle cx={60} cy={-200} r={16} fill="#5b616c" />
          <Txt x={0} y={110} s={50} c={INK}>FRANÇA</Txt></g>
        <path d="M 230 190 Q 470 40 710 160" stroke="#2a6fd1" strokeWidth={8} fill="none" strokeDasharray="20 16" />
        {sig > 0 && sig < 1 && <circle cx={lerp(230, 710, sig)} cy={190 - Math.sin(sig * Math.PI) * 120 + (sig > 0.5 ? (sig - 0.5) * 20 : 0)} r={18} fill="#ffd400" stroke={INK} strokeWidth={4} />}
        <Txt x={470} y={555} s={60} c="#1f3566">6 MIL KM DE DISTÂNCIA</Txt>
      </Card>;
    }
    case "pupilaNara": {
      const k = pop(f, S(56.0), b, 10), grow = smooth((t - 58.0) / 1.0) * (1 - smooth((t - 60.6) / 1.2)), q = pop(f, S(57.4), S(60.6), 8), ans = smooth((t - 59.5) / 0.25);
      const lab = smooth((t - 58.4) / 0.4), esf = smooth((t - T.esforco) / 0.3);
      return <>
        <Lupa k={k} id="p" x={600} y={820} r={250} bg="#b07045"><Eye r={120} pr={lerp(24, 50, grow)} iris="#3a2214" /></Lupa>
        <Svg><Bubble x={300} y={470} k={q} w={420} h={150} tail={[60, 170]}><Txt x={0} y={22} s={70} c={INK}>{ans > 0.5 ? "7 × 8 = 56" : "7 × 8 = ?"}</Txt></Bubble>
          {lab > 0.02 && <g opacity={lab}><rect x={330} y={1112} width={540} height={70} rx={20} fill="rgba(10,12,24,0.6)" /><Txt x={600} y={1164} s={44} c="#ffffff">ESTUDADO DESDE 1960</Txt></g>}
        </Svg>
        {esf > 0.02 && <Chip k={esf} text="MOSTRA ESFORÇO" y={1010} c="#c0262e" />}
      </>;
    }
    case "chip": {
      const k = pop(f, a, b, 10), cur = clamp01((t - 65.3) / 1.6), ch = smooth((t - T.chip) / 0.3);
      const cx = lerp(560, 800, cur), cy = 330 - Math.sin(cur * Math.PI) * 120;
      return <Card k={k} head="CHIP NO CÉREBRO · 2024" y={420} h={760} src="Fonte: Reuters (2024)">
        <g transform="translate(230 360)">
          <path d="M -120 160 L -100 40 C -170 -20 -150 -190 0 -190 C 150 -190 160 -40 110 30 L 120 160 Z" fill="#e0ac84" stroke={INK} strokeWidth={7} />
          <path d="M -130 -60 C -140 -200 140 -220 140 -70 C 60 -150 -60 -150 -130 -60 Z" fill="#2a201a" />
          <rect x={-30} y={-215} width={60} height={34} rx={8} fill={ch > 0.5 ? TEAL : "#8a93a8"} stroke={INK} strokeWidth={5} />
          {[0, 1, 2].map((i) => <path key={i} d={`M 60 ${-200 + i * 0} q 30 -20 60 0`} stroke={TEAL} strokeWidth={6} fill="none" transform={`translate(${i * 40} ${-i * 20})`} opacity={0.4 + 0.6 * ((Math.sin(t * 8 - i) + 1) / 2)} />)}
        </g>
        <g transform="translate(680 330)"><rect x={-200} y={-150} width={400} height={260} rx={16} fill="#1c1f26" stroke={INK} strokeWidth={7} /><rect x={-180} y={-130} width={360} height={220} fill="#e9eef5" />
          <rect x={-260} y={110} width={520} height={30} rx={8} fill="#8a8f99" stroke={INK} strokeWidth={5} /></g>
        <g transform={`translate(${cx - 680 + 680} ${cy})`}><path d="M 0 0 L 0 46 L 12 34 L 22 56 L 32 52 L 22 30 L 40 30 Z" fill="#111" stroke="#fff" strokeWidth={3} /></g>
        <Txt x={470} y={585} s={60} c="#2a6fd1">MEXEU O CURSOR SÓ PENSANDO</Txt>
      </Card>;
    }
    case "flash": {
      const fl = t > T.quebrou ? 1 - smooth((t - T.quebrou) / 0.6) : 0, cr = t > T.quebrou ? 1 - smooth((t - T.quebrou - 0.6) / 1.2) : 0;
      const wire = smooth((t - T.nervo) / 0.5) * (t < T.quebrou ? 1 : 0);
      return <Svg>
        {wire > 0.02 && <g opacity={wire * (0.5 + 0.5 * Math.sin(t * 20))}>{[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={540} y1={900} x2={540 + Math.cos(i) * 420} y2={900 + Math.sin(i * 1.7) * 300} stroke={TEAL} strokeWidth={4} />)}</g>}
        {cr > 0.02 && <g opacity={cr}>{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const an = i * 0.785 + 0.3; let x = 560, y = 880, d = `M ${x} ${y}`; for (let j = 1; j < 6; j++) { x += Math.cos(an + ((j * 37) % 5 - 2) * 0.2) * 90; y += Math.sin(an + ((j * 53) % 5 - 2) * 0.2) * 90; d += ` L ${x} ${y}`; } return <path key={i} d={d} stroke="#e8fffb" strokeWidth={7} fill="none" strokeLinejoin="round" />; })}</g>}
        {fl > 0.02 && <rect x={0} y={0} width={W} height={H} fill="#bffff6" opacity={fl} />}
      </Svg>;
    }
    case "hud": {
      const k = pop(f, a, b, 6), ns = smooth((t - T.agora) / 0.3), x = smooth((t - T.naoSei) / 0.2), gone = smooth((t - T.naoSei - 0.5) / 0.4);
      const items = ["🗺", "⚙", "1500", "E = mc²", "DNA", "π", "1822", "H₂O", "☄", "∫"];
      return <Svg o={k}>
        {[[60, 380], [1020, 380], [60, 1180], [1020, 1180]].map(([cx, cy], i) => <path key={i} d={`M ${cx} ${cy + (cy > 600 ? -70 : 70)} L ${cx} ${cy} L ${cx + (cx > 500 ? -70 : 70)} ${cy}`} stroke={TEAL} strokeWidth={8} fill="none" />)}
        {items.map((it, i) => { const on = Math.sin(t * (6 + i) + i * 2) > 0.2; const px = i % 2 ? 860 - (i % 3) * 30 : 200 + (i % 3) * 30, py = 520 + (i * 67) % 560;
          return on ? <text key={i} x={px} y={py} textAnchor="middle" fontFamily={FONT} fontSize={58} fill={TEAL} opacity={0.85}>{it}</text> : null; })}
        {ns > 0.02 && gone < 0.98 && <g transform={`translate(540 470) scale(${1 + gone * 0.4})`} opacity={ns * (1 - gone)}>
          <rect x={-220} y={-62} width={440} height={124} rx={20} fill="rgba(10,12,24,0.7)" stroke="#ff3b30" strokeWidth={6} /><Txt x={0} y={24} s={72} c="#ffffff">NÃO SEI</Txt>
          {x > 0.02 && <g opacity={x}><line x1={-240} y1={-70} x2={240} y2={70} stroke="#ff3b30" strokeWidth={16} strokeLinecap="round" /><line x1={240} y1={-70} x2={-240} y2={70} stroke="#ff3b30" strokeWidth={16} strokeLinecap="round" /></g>}
        </g>}
      </Svg>;
    }
    case "memoria": {
      const k = pop(f, a, b, 10), shrink = smooth((t - 79.6) / 1.6), ph = smooth((t - T.ia + 0.1) / 0.4), net = smooth((t - T.semNet) / 0.3), into = smooth((t - T.dentro + 0.2) / 0.8);
      return <Card k={k} head="CONHECIMENTO NO BOLSO" y={420} h={760} src="Fontes: Kiwix; Wikipédia">
        <g transform={`translate(${lerp(240, 470, into)} ${lerp(270, 320, into)}) scale(${1.5 * (1 - 0.85 * into)})`} opacity={1 - into * 0.6}>
          {shrink < 0.99 && Array.from({ length: 8 }, (_, i) => <rect key={i} x={-120 + (i % 2) * 10} y={-170 + i * 36} width={240} height={32} rx={4} fill={["#c25a3c", "#2a6fd1", "#5aa36b", "#e8c33a"][i % 4]} stroke={INK} strokeWidth={4}
            transform={`translate(${shrink * 40} ${shrink * 40}) scale(${1 - shrink})`} />)}
          <g transform={`translate(40 60) scale(${0.4 + 0.6 * shrink})`} opacity={shrink}>
            <path d="M -80 40 L -80 -60 Q -80 -90 -50 -90 L 60 -90 Q 80 -90 80 -70 L 80 40 Z" fill="#f1c7a3" stroke={INK} strokeWidth={5} />
            <rect x={-46} y={-80} width={92} height={70} rx={14} fill="#ffe2d4" stroke={INK} strokeWidth={4} />
            <rect x={-34} y={-70} width={68} height={50} rx={6} fill="#1c1f26" stroke={INK} strokeWidth={3} /><rect x={-28} y={-64} width={20} height={14} fill="#e8c45a" />
          </g>
          {shrink > 0.5 && <Txt x={20} y={190} s={34} c={INK} o={shrink}>A WIKIPÉDIA TODA</Txt>}
        </g>
        {ph > 0.02 && <g transform={`translate(${lerp(700, 470, into)} ${lerp(270, 320, into)}) scale(${1.25 * (1 - 0.85 * into)})`} opacity={ph * (1 - into * 0.6)}>
          <rect x={-90} y={-160} width={180} height={320} rx={26} fill="#1c1f26" stroke={INK} strokeWidth={7} /><rect x={-76} y={-140} width={152} height={280} rx={14} fill="#2a3f5a" />
          <rect x={-46} y={-46} width={92} height={92} rx={10} fill={TEAL} stroke={INK} strokeWidth={4} /><Txt x={0} y={18} s={52} c={INK}>IA</Txt>
          {net > 0.02 && <g opacity={net} transform="translate(0 100)"><path d="M -30 0 Q 0 -30 30 0 M -18 12 Q 0 -6 18 12" stroke="#fff" strokeWidth={6} fill="none" /><line x1={-34} y1={-26} x2={34} y2={24} stroke="#ff3b30" strokeWidth={8} /></g>}
          <Txt x={0} y={230} s={42} c={INK}>SEM INTERNET</Txt>
        </g>}
        {into > 0.02 && <g transform="translate(470 330)" opacity={into}><PatchIcon s={0.9 + 0.3 * into} glow={into} /></g>}
      </Card>;
    }
    case "gavetas": {
      const k = pop(f, a, b, 10);
      const D: { name: string; open: number; tags: [string, number?][] }[] = [
        { name: "HUMANAS", open: 90.9, tags: [["PSICOLOGIA", 92.68], ["FILOSOFIA"], ["SOCIOLOGIA"], ["ANTROPOLOGIA"], ["DIREITO", 93.54], ["ECONOMIA", 94.18], ["HISTÓRIA", 91.08], ["GEOGRAFIA", 91.78]] },
        { name: "NATUREZA E SAÚDE", open: 94.7, tags: [["BIOLOGIA"], ["GENÉTICA"], ["ASTRONOMIA", 95.76], ["MEDICINA", 95.0], ["BIOMEDICINA"], ["QUÍMICA"], ["FÍSICA"]] },
        { name: "TECNOLOGIA E EXATAS", open: 89.4, tags: [["ROBÓTICA", 89.6], ["TI", 90.46], ["IA"], ["DADOS"], ["ENGENHARIAS", 96.7], ["SEGURANÇA DA INFORMAÇÃO"], ["MATEMÁTICA"], ["ESTATÍSTICA"]] },
        { name: "ARTES E COMUNICAÇÃO", open: 96.0, tags: [["DESIGN"], ["ARQUITETURA"], ["URBANISMO"], ["MARKETING"], ["LITERATURA"], ["LINGUÍSTICA"], ["FICÇÃO CIENTÍFICA"]] },
      ];
      const FS = 30, PH = 46, X0 = 80, X1 = 1000;
      let y = 400, n = 0;
      const blocks = D.map((d, di) => {
        const op = smooth((t - d.open) / 0.4), y0 = y, rows: { x: number; y: number; w: number; tag: string; at: number }[] = [];
        let x = X0 + 16, ry = y0 + 66;
        d.tags.forEach(([tag, at0], i) => {
          const w = tag.length * FS * 0.56 + 34;
          if (x + w > X1 - 10) { x = X0 + 16; ry += PH + 10; }
          const at = at0 ?? Math.min(97.6, Math.max(d.open + 0.3, lerp(d.open + 0.4, 97.5, ((i * 37 + di * 11 + n++) % 10) / 10)));
          rows.push({ x, y: ry, w, tag, at }); x += w + 10;
        });
        const hgt = 58 + (ry - y0 - 66 + PH + 14) * op;
        y += hgt + 14;
        return { d, op, y0, rows, hgt };
      });
      const qs: [string, string, number][] = [["CAPITAL DA AUSTRÁLIA?", "CANBERRA", 98.4], ["7 × 8?", "56", 99.3], ["H₂O?", "ÁGUA", 100.1]];
      const dim = smooth((t - 98.2) / 0.3) * 0.85;
      return <Svg o={Math.min(1, k * 1.5)}>
        <rect x={50} y={380} width={980} height={Math.min(812, y - 380 + 6)} rx={28} fill="rgba(8,24,36,0.88)" stroke={TEAL} strokeWidth={6} />
        <g opacity={1 - dim}>
          {blocks.map(({ d, op, y0, rows }) => <g key={d.name}>
            <rect x={X0} y={y0} width={X1 - X0} height={52} rx={14} fill="#1f3566" stroke={TEAL} strokeWidth={3} />
            <Txt x={540} y={y0 + 40} s={40} c="#ffffff">{d.name}</Txt>
            {op > 0.6 && rows.map((r) => { const on = smooth((t - r.at) / 0.15) || (t >= T.tudo ? 1 : 0), all = t >= T.tudo ? 1 : on;
              return <g key={r.tag} opacity={0.35 + 0.65 * all}><rect x={r.x} y={r.y} width={r.w} height={PH} rx={23} fill={all > 0.5 ? TEAL : "#2a3f5a"} />
                <text x={r.x + r.w / 2} y={r.y + 33} textAnchor="middle" fontFamily={FONT} fontSize={FS} fill={all > 0.5 ? "#0a1a22" : "#cfe6ff"} letterSpacing={1}>{r.tag}</text></g>; })}
          </g>)}
        </g>
        {qs.map(([q, ans, t0], i) => { const kq = pop(f, S(t0), S(101.5), 6), chars = Math.floor(clamp01((t - t0) / 0.9) * q.length), done = t > t0 + 0.45;
          return kq > 0.02 ? <g key={q} transform={`translate(540 ${560 + i * 200})`} opacity={kq}>
            <rect x={-400} y={-60} width={800} height={120} rx={30} fill="#fbf6ea" stroke={INK} strokeWidth={6} />
            <text x={-370} y={20} fontFamily={FONT} fontSize={50} fill={INK}>{q.slice(0, Math.max(1, chars))}</text>
            {done && <g><rect x={150} y={-48} width={236} height={96} rx={22} fill="#2fb35a" stroke={INK} strokeWidth={5} /><Txt x={268} y={18} s={ans.length > 6 ? 40 : 54} c="#ffffff">{ans}</Txt></g>}
          </g> : null; })}
      </Svg>;
    }
    case "renda": {
      const k = pop(f, a, b, 10), drop = (t - 106.3) / 0.8, mar = smooth((t - T.marica + 0.1) / 0.4), mil = smooth((t - T.mil93) / 0.3);
      const cols = ["#f3d36b", "#7fc8f8", "#e89aa8", "#5aa36b", "#e7d3a8"];
      return <>
        <Area k={k} text="ECONOMIA" />
        <Card k={k} y={510} h={670} src="Fonte: UFMG/Cedeplar (2024)">
          <g opacity={1 - mar}>
            {cols.map((c, i) => <House key={i} x={130 + i * 170} y={250} c={c} />)}
            {cols.map((_, i) => { const u = clamp01(drop - i * 0.45); return u > 0 ? <g key={i} transform={`translate(${130 + i * 170} ${lerp(30, 300, u * u)}) rotate(${(1 - u) * 20 - 6}) scale(0.3)`}><Curva /></g> : null; })}
            <Txt x={470} y={420} s={56} c="#1f3566">TODO MÊS, EM CADA CASA</Txt>
          </g>
          {mar > 0.02 && <g opacity={mar}>
            <g transform="translate(250 200)"><path d="M 0 60 C -40 0 -40 -50 0 -60 C 40 -50 40 0 0 60 Z" fill="#ff3b30" stroke={INK} strokeWidth={6} /><circle cx={0} cy={-26} r={14} fill="#fff" /><Txt x={0} y={130} s={52} c={INK}>MARICÁ (RJ)</Txt></g>
            <g transform="translate(660 180) rotate(6) scale(0.7)"><rect x={-190} y={-90} width={380} height={180} rx={14} fill="#3f6fb5" stroke={INK} strokeWidth={8} /><Txt x={0} y={-10} s={60} c="#ffffff">1</Txt><Txt x={0} y={60} s={46} c="#ffffff">MUMBUCA</Txt></g>
            {mil > 0.02 && <g opacity={mil}><Txt x={470} y={480} s={92} c="#2a9d8f">93 MIL PESSOAS</Txt></g>}
          </g>}
        </Card>
      </>;
    }
    case "servidor": {
      const k = pop(f, a, b, 10), mv = smooth((t - 114.6) / 0.8), cp = smooth((t - T.copia) / 0.3);
      return <Card k={k} head="SERVIDOR DE VERDADE" y={420} h={720}>
        <g transform="translate(170 330)" opacity={1 - 0.6 * mv}><rect x={-90} y={-70} width={180} height={120} rx={10} fill="#1c1f26" stroke={INK} strokeWidth={6} /><rect x={-74} y={-56} width={148} height={92} fill="#2a9d8f" />
          <rect x={-20} y={50} width={40} height={30} fill="#3a3f4a" /><Txt x={0} y={150} s={42} c={INK}>LAN HOUSE</Txt></g>
        <path d="M 290 320 L 390 320" stroke="#2a6fd1" strokeWidth={14} strokeLinecap="round" opacity={mv} /><path d="M 370 290 L 400 320 L 370 350" stroke="#2a6fd1" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={mv} />
        {[0, 1].map((j) => { const on = j === 0 ? mv : cp; return on > 0.02 ? <g key={j} transform={`translate(${560 + j * 230} 330)`} opacity={on}>
          <rect x={-90} y={-200} width={180} height={360} rx={12} fill="#2a2e36" stroke={INK} strokeWidth={6} />
          {Array.from({ length: 7 }, (_, i) => <g key={i}><rect x={-72} y={-184 + i * 48} width={144} height={36} rx={6} fill="#3a3f4a" /><circle cx={50} cy={-166 + i * 48} r={7} fill={Math.sin(t * 9 + i + j) > 0 ? "#5ff0a0" : "#1c5a3a"} /></g>)}
          <Txt x={0} y={230} s={44} c={INK}>{j === 0 ? "SERVIDOR" : "CÓPIA"}</Txt></g> : null; })}
        {cp > 0.02 && <path d="M 660 120 Q 675 90 690 120" stroke="#2fb35a" strokeWidth={10} fill="none" opacity={cp} />}
      </Card>;
    }
    case "pupilaVer": {
      const k = pop(f, S(T.via - 0.4), b, 10), dbl = smooth((t - T.pupilaV) / 0.5), tag = smooth((t - T.via) / 0.3);
      const pr = lerp(26, 54, dbl) + Math.sin(t * 3) * 1.5;
      return <>
        <Area k={tag} text="PSICOLOGIA" />
        <Svg o={k}><g transform="translate(540 640) scale(0.82)">
          <rect x={-420} y={-170} width={840} height={340} rx={30} fill="rgba(8,24,36,0.82)" stroke={TEAL} strokeWidth={6} />
          <g transform="translate(-180 0)"><Eye r={110} pr={pr} iris="#5a6a7a" /></g>
          <Txt x={230} y={-80} s={44} c={TEAL}>PUPILA</Txt>
          <rect x={90} y={-40} width={280} height={44} rx={22} fill="#2a3f5a" /><rect x={90} y={-40} width={280 * lerp(0.4, 0.95, dbl)} height={44} rx={22} fill={dbl > 0.5 ? "#ff3b30" : TEAL} />
          {dbl > 0.02 && <Txt x={230} y={110} s={96} c="#ff3b30" o={dbl}>x2</Txt>}
          {dbl <= 0.02 && <Txt x={230} y={90} s={52} c="#ffffff">CALMA</Txt>}
        </g></Svg>
      </>;
    }
    case "urna": {
      const k = pop(f, a, b, 10), ano = smooth((t - T.eleicao) / 0.3), proib = smooth((t - T.proibe) / 0.3), go = smooth((t - T.dinheiro) / 1.2), voto = smooth((t - T.voto + 0.1) / 0.3);
      return <>
        <Area k={k} text="DIREITO" />
        <Card k={k} y={510} h={670} src="Lei 9.504/97, art. 73, § 10">
          <g transform="translate(680 280)"><rect x={-170} y={-140} width={340} height={260} rx={20} fill="#d9cfb8" stroke={INK} strokeWidth={7} />
            <rect x={-140} y={-110} width={150} height={110} fill="#2a3f5a" stroke={INK} strokeWidth={4} />
            {Array.from({ length: 9 }, (_, i) => <rect key={i} x={40 + (i % 3) * 38} y={-110 + Math.floor(i / 3) * 38} width={30} height={30} rx={4} fill="#1c1f26" />)}
            <rect x={40} y={10} width={112} height={34} rx={6} fill="#2fb35a" /><Txt x={0} y={175} s={46} c={INK}>URNA</Txt></g>
          <g transform={`translate(${lerp(240, 600, go)} ${lerp(260, 240, go)}) rotate(${-8 + 8 * go}) scale(${0.55 - 0.25 * go})`}><Curva /></g>
          {ano > 0.02 && <g opacity={ano} transform="translate(200 120)"><rect x={-110} y={-80} width={220} height={150} rx={14} fill="#fff" stroke={INK} strokeWidth={6} /><rect x={-110} y={-80} width={220} height={44} rx={14} fill="#c0262e" />
            <Txt x={0} y={40} s={42} c={INK}>ELEIÇÃO</Txt></g>}
          {proib > 0.02 && <g transform={`translate(470 532) rotate(-4) scale(${0.78 * (1.4 - 0.4 * proib)})`} opacity={proib}><rect x={-400} y={-56} width={800} height={112} rx={16} fill="none" stroke="#c0262e" strokeWidth={10} />
            <Txt x={0} y={22} s={58} c="#c0262e">PROIBIDO BENEFÍCIO NOVO</Txt></g>}
          {voto > 0.02 && <g opacity={voto}><Txt x={680} y={110} s={70} c="#c0262e">VIRA VOTO?</Txt></g>}
        </Card>
      </>;
    }
    case "prefeito": {
      const ph = pop(f, S(139.1), b, 10), gray = smooth((t - 139.7) / 0.6), qm = smooth((t - T.continua) / 0.3);
      return <Phone k={ph} title="CURVA" y={800}>
        <g style={{ filter: `grayscale(${gray})` }} opacity={1 - 0.4 * gray}>
          <g transform="translate(0 -110) scale(0.8)"><Curva /></g>
          <Txt x={0} y={60} s={44} c="#cfe6ff">SALDO</Txt><Txt x={0} y={130} s={64} c="#ffd400">R$ 12.430</Txt>
        </g>
        {qm > 0.02 && <g opacity={qm}><circle cx={0} cy={240} r={56} fill="#c0262e" stroke={INK} strokeWidth={6} /><Txt x={0} y={266} s={80} c="#ffffff">?</Txt></g>}
      </Phone>;
    }
    case "vouPensar": {
      const kb = pop(f, S(T.vouPensar - 0.1), b, 6), [hx, hy] = project(id, f, [IVOU_END[0], 1.95, IVOU_END[2]]);
      return <Svg><Bubble x={Math.min(760, Math.max(320, hx + 120))} y={Math.max(420, hy - 200)} k={kb} w={500} h={150} tail={[-120, 170]}><Txt x={0} y={22} s={68} c={INK}>VOU PENSAR.</Txt></Bubble></Svg>;
    }
    case "alerta": {
      const k = pop(f, S(T.apitou), b, 8), l1 = smooth((t - 152.6) / 0.3), l2 = smooth((t - T.deCelular) / 0.3), l3 = smooth((t - 155.9) / 0.3), tag = smooth((t - 152.9) / 0.3);
      const beep = t > T.apitou && t < T.apitou + 1.2 && Math.sin((t - T.apitou) * 20) > 0;
      return <>
        <Svg o={k}><g transform={`translate(0 ${(1 - k) * 40})`}>
          <rect x={90} y={380} width={900} height={440} rx={24} fill="rgba(8,24,36,0.92)" stroke={beep ? "#ff3b30" : TEAL} strokeWidth={8} />
          <circle cx={140} cy={430} r={14} fill="#ff3b30" opacity={Math.sin(t * 6) > 0 ? 1 : 0.3} />
          <text x={170} y={444} fontFamily={FONT} fontSize={40} fill={TEAL} letterSpacing={1}>CÂMERA DO ROBOZINHO · LAN HOUSE</text>
          <rect x={120} y={470} width={840} height={325} fill="#1a2030" />
          <rect x={300} y={490} width={480} height={290} rx={12} fill="#0a1220" stroke="#3a3f4a" strokeWidth={10} />
          <text x={330} y={550} fontFamily="Consolas, monospace" fontWeight={700} fontSize={30} fill="#5ff0a0">SERVIDOR CURVA</text>
          {l1 > 0.02 && <text x={330} y={630} fontFamily={FONT} fontSize={50} fill="#ff3b30" opacity={l1}>NOVO ACESSO: ADMIN</text>}
          {l2 > 0.02 && <text x={330} y={700} fontFamily={FONT} fontSize={46} fill="#ffd400" opacity={l2}>· DE UM CELULAR</text>}
          {l3 > 0.02 && <text x={330} y={765} fontFamily={FONT} fontSize={46} fill="#ffd400" opacity={l3}>· AQUI NO CENTRO</text>}
        </g></Svg>
        {tag > 0.02 && <Svg o={tag}><g transform="translate(540 875)"><rect x={-420} y={-44} width={840} height={88} rx={44} fill="#1f3566" stroke={INK} strokeWidth={7} /><Txt x={0} y={18} s={50} c="#ffffff">SEGURANÇA DA INFORMAÇÃO</Txt></g></Svg>}
      </>;
    }
    case "parte6": {
      const k = smooth((t - 161.9) / 0.4);
      if (k <= 0.02) return null;
      return <Svg o={k}><g transform={`translate(540 440) scale(${0.8 + 0.2 * k})`}><Txt x={0} y={0} s={120} c="#ffffff">PARTE 6</Txt><Txt x={0} y={90} s={58} c="#ffd400">SEGUE AÍ</Txt></g></Svg>;
    }
  }
  return null;
};

export const Overlay: React.FC = () => {
  const f = useCurrentFrame(), s = shotAt(f);
  if ((getInputProps() as { clean?: boolean }).clean) return null; // capa: só o desenho
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {s.ins && <Insert ins={s.ins} f={f} a={s.a} b={s.b} />}
      <Captions f={f} />
      <div style={{ position: "absolute", right: 34, top: 0.655 * H, fontFamily: "Arial, sans-serif", fontWeight: 700, fontSize: 34, color: "#ffffff", opacity: 0.4, textShadow: "0 2px 4px rgba(0,0,0,0.6)" }}>@Rickidiculo</div>
    </AbsoluteFill>
  );
};
