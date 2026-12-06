// Camada 2D da parte 4 do Ivou: legendas (1-3 palavras, no alto), balões, lupa, cartões de explicação (sombra, balde,
// Maricá, Banco Palmas, regras), celular e a assinatura @Rickidiculo. Tudo em px de 1080 x 1920. Nada de rótulo de "lado A/B".
// Legendas e textos ficam entre 10 % e 62 % da altura e nunca por cima das demonstrações.
import React from "react";
import { AbsoluteFill, useCurrentFrame, getInputProps } from "remotion";
import { FPS, shotAt, T, clamp01, smooth, S, Ins } from "./story";
import { photoPaint } from "./world";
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
const RED = ["foto", "janela", "piscou", "evil", "morty", "reação", "informação", "nada", "sombra", "poste", "enorme", "moeda", "curva", "volta", "quatro",
  "mumbuca", "zero", "palmas", "cartão", "imprime", "manda", "cofre", "celular", "todo", "dobro", "senha", "dono", "você", "segundo", "andar", "centro", "conta", "cinco"];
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
let PHOTO_URL = "";
const photoUrl = () => {
  if (!PHOTO_URL) { const c = document.createElement("canvas"); c.width = 840; c.height = 1200; photoPaint(c.getContext("2d")!); PHOTO_URL = c.toDataURL("image/png"); }
  return PHOTO_URL;
};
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

// ---------------- inserts por plano ----------------
const Insert: React.FC<{ ins: Ins; f: number; a: number; b: number }> = ({ ins, f, a, b }) => {
  const t = f / FPS;
  switch (ins) {
    case "baloes": { // fala e pensamento do Ivou
      const k1 = pop(f, S(T.nao - 0.1), S(15.4), 6), k2 = pop(f, S(T.vou - 0.15), b, 6);
      return (
        <Svg>
          {k1 > 0.02 && <g transform={`translate(330 380) scale(${0.6 + 0.4 * k1})`} opacity={k1}>
            <path d="M -40 70 L 60 210 L 60 70 Z" fill="#fff" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
            <rect x={-260} y={-90} width={520} height={170} rx={60} fill="#fff" stroke={INK} strokeWidth={8} />
            <rect x={-40} y={60} width={110} height={30} fill="#fff" />
            <Txt x={0} y={-12} s={58} c={INK}>NÃO TEM</Txt><Txt x={0} y={54} s={58} c={INK}>PROBLEMA.</Txt>
          </g>}
          {k2 > 0.02 && <g transform={`translate(700 360) scale(${0.6 + 0.4 * k2})`} opacity={k2}>
            {[[-120, 150, 18], [-160, 205, 12], [-190, 245, 8]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#eef3ff" stroke={INK} strokeWidth={6} />)}
            {[[-200, -20], [-110, -90], [20, -110], [150, -80], [220, 0], [150, 80], [20, 100], [-110, 80]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={92} fill="#eef3ff" stroke={INK} strokeWidth={8} />)}
            {[[-200, -20], [-110, -90], [20, -110], [150, -80], [220, 0], [150, 80], [20, 100], [-110, 80]].map(([x, y], i) => <circle key={`i${i}`} cx={x} cy={y} r={84} fill="#eef3ff" />)}
            <rect x={-230} y={-110} width={460} height={210} fill="#eef3ff" />
            <Txt x={10} y={-34} s={50} c="#1f3566">VOU CALCULAR</Txt><Txt x={10} y={26} s={50} c="#1f3566">MAIS SOBRE</Txt><Txt x={10} y={86} s={50} c="#1f3566">ISSO.</Txt>
          </g>}
        </Svg>
      );
    }
    case "reacao": { // quem fotografa quer ver a reação: cada reação vira um "visto" no celular de quem vigia
      const k = pop(f, a, b, 10);
      const acts: [number, string][] = [[T.apaga, "luz"], [T.muda, "caminho"], [T.fecha, "cortina"]];
      const info = smooth((t - T.reacao) / 0.4);
      return (
        <Svg o={k}>
          {/* quem vigia: silhueta com celular */}
          <g transform="translate(250 830)">
            <circle cx={0} cy={-200} r={70} fill="#15151c" />
            <path d="M -110 160 Q -120 -100 0 -120 Q 120 -100 110 160 Z" fill="#15151c" />
            <rect x={50} y={-110} width={110} height={190} rx={16} fill="#2a2e36" stroke="#000" strokeWidth={5} />
            <rect x={60} y={-98} width={90} height={166} rx={8} fill="#cfe6ff" />
            {acts.map(([t0], i) => <Check key={i} x={105} y={-60 + i * 52} k={smooth((t - t0 - 0.3) / 0.25)} s={0.55} />)}
            <Txt x={0} y={280} s={58} c="#ffffff">QUEM VIGIA</Txt>
          </g>
          {/* as três reações */}
          {acts.map(([t0, kind], i) => {
            const on = smooth((t - t0) / 0.3), y = 520 + i * 250, x = 760;
            return <g key={kind} transform={`translate(${x} ${y})`} opacity={0.35 + 0.65 * smooth((t - t0 + 0.6) / 0.3)}>
              <rect x={-210} y={-105} width={420} height={215} rx={24} fill="#fbf6ea" stroke={INK} strokeWidth={6} />
              {kind === "luz" && <g><circle cx={0} cy={-20} r={46} fill={on > 0.5 ? "#4a4a58" : "#ffe27a"} stroke={INK} strokeWidth={6} /><rect x={-20} y={22} width={40} height={30} fill="#8a8f99" stroke={INK} strokeWidth={5} /><Txt x={0} y={96} s={44} c={INK}>APAGA A LUZ</Txt></g>}
              {kind === "caminho" && <g><path d="M -120 40 L 0 -40 L 120 40" stroke="#8a8f99" strokeWidth={18} fill="none" /><path d={on > 0.5 ? "M 0 -40 L 120 40" : "M 0 -40 L -120 40"} stroke="#ff3b30" strokeWidth={10} fill="none" markerEnd="" /><Txt x={0} y={96} s={44} c={INK}>MUDA O CAMINHO</Txt></g>}
              {kind === "cortina" && <g><rect x={-70} y={-75} width={140} height={120} fill="#ffe3a8" stroke={INK} strokeWidth={6} /><rect x={-70} y={-75} width={70 * on} height={120} fill="#c25a7a" /><rect x={70 - 70 * on} y={-75} width={70 * on} height={120} fill="#c25a7a" /><Txt x={0} y={96} s={44} c={INK}>FECHA A CORTINA</Txt></g>}
            </g>;
          })}
          {info > 0.02 && <g opacity={info}><rect x={150} y={1130} width={780} height={0} /></g>}
        </Svg>
      );
    }
    case "lupaSombra": {
      const k = pop(f, S(T.poste - 2.2), b, 10);
      return <Lupa k={k} id="s" y={900} r={300} bg="#fbf8ef">
        <image href={photoUrl()} x={-120 - 40} y={-1200 * 0.66 - 20} width={840 * 1.6} height={1200 * 1.6} transform="scale(0.62)" />
        <ellipse cx={180} cy={70} rx={250} ry={40} fill="none" stroke="#ffd400" strokeWidth={10} opacity={smooth((t - T.poste) / 0.3)} />
      </Lupa>;
    }
    case "sombra": {
      const k = pop(f, a, b, 10), low = smooth((t - T.baixo + 0.2) / 0.4), big = smooth((t - T.enorme + 0.3) / 0.4);
      return (
        <Card k={k} head="O SOL E A SOMBRA" y={420} h={760}>
          <g transform="translate(240 470)"><Sun x={10} y={-330} /><Pole len={70} /><Txt x={30} y={115} s={56} c={INK}>SOL ALTO</Txt><Txt x={30} y={175} s={48} c="#2a6fd1">SOMBRA CURTA</Txt></g>
          {low > 0.02 && <g transform="translate(560 470)" opacity={low}><Sun x={-130} y={-120} /><Pole len={330} /><Txt x={150} y={115} s={56} c={INK}>SOL BAIXO</Txt><Txt x={150} y={175} s={48} c="#c0262e">SOMBRA COMPRIDA</Txt></g>}
          {big > 0.02 && <g opacity={big}><rect x={700} y={10} width={180} height={250} fill="#fff" stroke={INK} strokeWidth={6} transform="rotate(4 790 135)" /><image href={photoUrl()} x={712} y={22} width={156} height={223} transform="rotate(4 790 135)" />
            <Txt x={790} y={305} s={48} c="#c0262e">A DA FOTO</Txt></g>}
        </Card>
      );
    }
    case "nota": {
      const k = pop(f, S(T.moeda), S(49.6), 8);
      return k > 0.02 ? <Svg o={Math.min(1, k * 1.5)}><g transform={`translate(540 560) rotate(${-4 + 4 * k}) scale(${0.6 + 0.6 * k})`}><Curva /></g></Svg> : null;
    }
    case "balde": { // o dinheiro do bairro vaza pro centro
      const k = pop(f, a, b, 10), drip = smooth((t - T.sai + 0.6) / 0.4), no = smooth((t - T.volta) / 0.3);
      return (
        <Card k={k} head="O BALDE FURADO" y={420} h={760}>
          <g transform="translate(250 360)">
            <path d="M -150 -150 L 150 -150 L 115 160 L -115 160 Z" fill="#9aa3b2" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
            <ellipse cx={0} cy={-150} rx={150} ry={30} fill="#7a8290" stroke={INK} strokeWidth={8} />
            {[[-40, -150], [10, -156], [55, -146], [-70, -140]].map(([x, y], i) => <Coin key={i} x={x} y={y} r={24} />)}
            <Txt x={0} y={20} s={46} c="#ffffff">BAIRRO</Txt>
            {[[-60, 100], [20, 120], [80, 80]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={14} fill="#2a2e36" />)}
            {Array.from({ length: 6 }, (_, i) => { const u = ((t * 0.9 + i / 6) % 1); return drip > 0 ? <g key={i} opacity={drip * (1 - u)}><Coin x={40 + u * 330} y={110 + u * u * 140} r={20} /></g> : null; })}
          </g>
          <g transform="translate(740 470)">
            <rect x={-90} y={-230} width={70} height={230} fill="#5b5878" stroke={INK} strokeWidth={6} /><rect x={-10} y={-300} width={90} height={300} fill="#4a4a68" stroke={INK} strokeWidth={6} /><rect x={90} y={-180} width={70} height={180} fill="#5b5878" stroke={INK} strokeWidth={6} />
            <Txt x={30} y={75} s={56} c={INK}>CENTRO</Txt>
          </g>
          {no > 0.02 && <g opacity={no}><path d="M 700 230 Q 520 120 360 210" stroke="#8a8f99" strokeWidth={12} fill="none" strokeDasharray="22 16" />
            <line x1={490} y1={110} x2={590} y2={230} stroke="#ff3b30" strokeWidth={18} strokeLinecap="round" /><line x1={590} y1={110} x2={490} y2={230} stroke="#ff3b30" strokeWidth={18} strokeLinecap="round" /></g>}
        </Card>
      );
    }
    case "contador": {
      const n = t < T.padaria - 0.1 ? 0 : t < T.acai ? 1 : t < T.barbeiro ? 2 : t < T.costureira ? 3 : 4;
      if (!n) return null;
      const arr = [T.padaria - 0.1, T.acai, T.barbeiro, T.costureira][n - 1], bump = 1 + 0.25 * (1 - smooth((t - arr) / 0.25)), four = smooth((t - 67.2) / 0.3);
      return <Svg><g transform={`translate(540 470) scale(${bump})`}><circle r={86} fill="#ffd400" stroke={INK} strokeWidth={9} /><Txt x={0} y={36} s={110} c={INK}>{n}</Txt></g>
        {four > 0.02 && <g opacity={four}><rect x={170} y={570} width={740} height={165} rx={28} fill="rgba(10,12,24,0.6)" /><Txt x={540} y={640} s={64} c="#ffffff">PESSOAS PAGAS</Txt><Txt x={540} y={710} s={52} c="#ffd400">COM A MESMA NOTA</Txt></g>}</Svg>;
    }
    case "marica": {
      const k = pop(f, a, b, 10), since = smooth((t - T.dois) / 0.3), inside = smooth((t - 78.3) / 0.4), note = smooth((t - T.mumbuca) / 0.3);
      return (
        <Card k={k} head="MARICÁ (RJ)" y={420} h={770} src="Fontes: Ipea; UFMG/Cedeplar; Prefeitura de Maricá">
          <g transform="translate(300 330)">
            <path d="M -210 -60 Q -150 -150 -20 -120 Q 80 -170 180 -100 Q 240 -20 160 60 Q 40 120 -80 90 Q -200 60 -210 -60 Z" fill="#cfe3c4" stroke={INK} strokeWidth={7} />
            <Txt x={-40} y={-10} s={48} c="#3d5a3d">RIO DE JANEIRO</Txt>
            <g transform="translate(110 30)"><path d="M 0 0 C -30 -40 -30 -80 0 -90 C 30 -80 30 -40 0 0 Z" fill="#ff3b30" stroke={INK} strokeWidth={5} /><circle cx={0} cy={-62} r={10} fill="#fff" /></g>
            {inside > 0.02 && <ellipse cx={110} cy={20} rx={90} ry={50} fill="none" stroke="#2a9d8f" strokeWidth={8} strokeDasharray="18 12" opacity={inside} />}
          </g>
          {note > 0.02 && <g transform={`translate(720 300) rotate(6) scale(${0.5 + 0.3 * note})`} opacity={note}>
            <rect x={-190} y={-90} width={380} height={180} rx={14} fill="#3f6fb5" stroke={INK} strokeWidth={8} /><Txt x={0} y={-10} s={60} c="#ffffff">1</Txt><Txt x={0} y={60} s={46} c="#ffffff">MUMBUCA</Txt>
          </g>}
          {since > 0.02 && <g opacity={since}><Txt x={470} y={540} s={72} c="#1f3566">DESDE 2013</Txt></g>}
          {inside > 0.02 && <g opacity={inside}><Txt x={470} y={620} s={50} c="#2a9d8f">SÓ VALE NA CIDADE</Txt></g>}
        </Card>
      );
    }
    case "palmas": {
      const k = pop(f, a, b, 10), fade = smooth((t - T.sumindo) / 1.4), card = smooth((t - T.cartao + 0.1) / 0.35);
      return (
        <Card k={k} head="BANCO PALMAS · FORTALEZA (CE)" y={420} h={770} src="Fontes: FGV; Redalyc (2017)">
          <Txt x={470} y={110} s={52} c="#1f3566">O 1º BANCO DE BAIRRO (1998)</Txt>
          {[0, 1, 2].map((i) => <g key={i} transform={`translate(${250 + i * 50} ${300 + i * 40}) rotate(${-8 + i * 7})`} opacity={1 - 0.75 * fade} style={{ filter: `grayscale(${fade})` }}>
            <rect x={-170} y={-80} width={340} height={160} rx={14} fill="#e8833a" stroke={INK} strokeWidth={7} /><Txt x={0} y={-6} s={52} c="#ffffff">1</Txt><Txt x={0} y={56} s={40} c="#ffffff">PALMA</Txt></g>)}
          {card > 0.02 && <g transform={`translate(700 380) rotate(-6) scale(${0.6 + 0.4 * card})`} opacity={card}>
            <rect x={-170} y={-105} width={340} height={210} rx={22} fill="#1f3566" stroke={INK} strokeWidth={7} /><rect x={-130} y={-50} width={60} height={44} rx={8} fill="#e8c45a" />
            <rect x={-130} y={30} width={260} height={18} rx={6} fill="#c9ced6" /><Txt x={0} y={160} s={44} c="#1f3566">CARTÃO</Txt></g>}
          {fade > 0.3 && <Txt x={290} y={580} s={58} c="#c0262e" o={fade}>AS NOTAS SUMIRAM</Txt>}
        </Card>
      );
    }
    case "regras": {
      const n = t < 101.6 ? 0 : t < 102.4 ? 1 : t < 103.2 ? 2 : t < 104.0 ? 3 : 4, k = pop(f, a + 6, b, 8);
      const lines = ["1 REAL = 1 CURVA", "COMPRA JUNTA", "CURVA NO CELULAR", "SALDO PRA TODOS"];
      return (
        <Card k={k} y={430} h={620}>
          <rect x={0} y={0} width={940} height={620} rx={30} fill="#fbf8ef" />
          {[110, 230, 350, 470].map((y) => <line key={y} x1={40} y1={y + 30} x2={900} y2={y + 30} stroke="rgba(60,110,200,0.35)" strokeWidth={3} />)}
          {lines.slice(0, n).map((l, i) => <text key={i} x={70} y={130 + i * 120} fontFamily="'Comic Sans MS', 'Segoe Print', Arial" fontWeight={700} fontSize={64} fill="#1f3566">{`${i + 1}. ${l}`}</text>)}
        </Card>
      );
    }
    case "regra1": {
      const k = pop(f, a, b, 8), eq = smooth((t - T.cofre) / 0.3), back = smooth((t - T.trocar) / 0.3);
      return <>
        <Chip k={k} text="REGRA 1" y={420} />
        {eq > 0.02 && <Svg o={eq * k}><g transform="translate(540 560)"><Coin x={-200} y={0} r={44} /><Txt x={-60} y={22} s={64} c="#ffffff">=</Txt><g transform="translate(150 0) scale(0.45)"><Curva /></g></g>
          {back > 0.02 && <g opacity={back}><Txt x={540} y={700} s={52} c="#ffd400">E DÁ PRA DESTROCAR</Txt></g>}</Svg>}
      </>;
    }
    case "regra2": {
      const k = pop(f, a, b, 8), cheap = smooth((t - 117.1) / 0.3);
      return <>
        <Chip k={k} text="REGRA 2" y={420} />
        {cheap > 0.02 && <Svg o={cheap * k}><g transform="translate(540 570)">{[0, 1, 2].map((i) => <rect key={i} x={-180 + i * 60} y={-60 - i * 30} width={110} height={110} fill="#c9a46c" stroke={INK} strokeWidth={6} />)}
          <path d="M 160 -70 L 160 40 M 120 0 L 160 40 L 200 0" stroke="#2fb35a" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" /><Txt x={0} y={120} s={50} c="#ffffff">MAIS BARATO</Txt></g></Svg>}
      </>;
    }
    case "regra3": return <Chip k={pop(f, a, b, 8)} text="REGRA 3" y={420} />;
    case "regra4": {
      const k = pop(f, a, b, 8), ph = pop(f, S(T.saldo - 0.3), b, 10), n = 12430 + Math.floor(Math.max(0, t - 129.5) * 3) * 10;
      return <>
        <Chip k={k} text="REGRA 4" y={420} />
        <Phone k={ph} title="CURVA" y={880}>
          <Txt x={0} y={-120} s={40} c="#cfe6ff">NO COFRE</Txt><Txt x={0} y={-50} s={70} c="#ffd400">R$ {n.toLocaleString("pt-BR")}</Txt>
          <Txt x={0} y={60} s={40} c="#cfe6ff">CURVAS NA RUA</Txt><Txt x={0} y={130} s={70} c="#ffd400">{n.toLocaleString("pt-BR")}</Txt>
          <Check x={0} y={230} k={smooth((t - 131) / 0.3)} />
        </Phone>
      </>;
    }
    case "dobro": {
      const k = pop(f, S(T.dobro - 0.1), S(135.6), 6);
      return k > 0.02 ? <Svg o={k}><g transform={`translate(330 560) scale(${0.6 + 0.5 * k}) rotate(-8)`}><circle r={90} fill="#ff3b30" stroke={INK} strokeWidth={9} /><Txt x={0} y={30} s={92} c="#ffffff">x2</Txt></g></Svg> : null;
    }
    case "parte5": {
      const k = smooth((t - T.cinco) / 0.4);
      if (k <= 0.02 || t < 164.6) return null;
      return <Svg o={smooth((t - 164.6) / 0.4)}><g transform={`translate(540 300) scale(${0.8 + 0.2 * k})`}><Txt x={0} y={0} s={120} c="#ffffff">PARTE 5</Txt><Txt x={0} y={90} s={58} c="#ffd400">SEGUE AÍ</Txt></g></Svg>;
    }
    case "voce": return null;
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
