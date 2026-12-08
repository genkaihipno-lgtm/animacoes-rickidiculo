// PEÇAS DE TELA das demonstrações (SVG por cima do 3D, em px de 1080 x 1920). Pesquisa: reports/Demonstrações científicas em animação.md.
// Regras do canal que estas peças já respeitam:
//  - texto importante entre 10 % e 62 % da altura (ZONA); nada embaixo (os 30 % de baixo ficam atrás do nome e da descrição);
//  - nada de rótulo "lado A / lado B", "prós", "contras" ou placar: as opções da aposta são 1, 2, 3;
//  - sinalização (Mayer/De Koning): o destaque acende NA PALAVRA da narração e o resto escurece; uma coisa de cada vez.
import React from "react";
import { clamp, lerp } from "../bonecos/papel";
import { E } from "../bonecos/movimento";
import { aparece, pula } from "./tempo";

export const W = 1080, H = 1920;
export const ZONA = { topo: 0.1 * H, base: 0.62 * H };
export const naZona = (y: number) => clamp(y, ZONA.topo, ZONA.base);
export const FONTE = "Impact, 'Arial Black', sans-serif";
export const TINTA = "#111";
export const CORES = { quente: "#ff5a3c", frio: "#3ca8ff", positivo: "#ff4d4d", negativo: "#3c7dff", energia: "#ffd400", ok: "#3ddc84", alerta: "#ff3b3b", papel: "#fbf6ea" };

export const Svg: React.FC<{ children: React.ReactNode; o?: number }> = ({ children, o = 1 }) => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", left: 0, top: 0, opacity: o }}>{children}</svg>
);
/** texto com contorno grosso (padrão do canal) */
export const Txt: React.FC<{ x: number; y: number; s: number; c?: string; a?: "start" | "middle" | "end"; o?: number; children: React.ReactNode; peso?: number }> = ({ x, y, s, c = "#ffd400", a = "middle", o = 1, children, peso = 0.16 }) => (
  <text x={x} y={y} textAnchor={a} fontFamily={FONTE} fontSize={s} fill={c} stroke={TINTA} strokeWidth={s * peso} paintOrder="stroke" strokeLinejoin="round" opacity={o}>{children}</text>
);

/** LUPA: aro, cabo e o conteúdo ampliado recortado no círculo (children desenhados com (0,0) no centro) */
export const Lupa: React.FC<{ k: number; x?: number; y?: number; r?: number; id: string; bg?: string; cabo?: number; children: React.ReactNode }> = ({ k, x = 540, y = 760, r = 280, id, bg = "#e9e4da", cabo = 45, children }) => {
  if (k <= 0.02) return null;
  const sc = 0.25 + 0.75 * E.outBack(clamp(k, 0, 1)), a = (cabo * Math.PI) / 180, cx = Math.cos(a), cy = Math.sin(a);
  return (
    <Svg>
      <defs><clipPath id={`lupa_${id}`}><circle cx={x} cy={y} r={r} /></clipPath></defs>
      <g transform={`translate(${x} ${y}) scale(${sc}) translate(${-x} ${-y})`} opacity={Math.min(1, k * 2)}>
        <line x1={x + r * 1.02 * cx} y1={y + r * 1.02 * cy} x2={x + r * 1.5 * cx} y2={y + r * 1.5 * cy} stroke={TINTA} strokeWidth={r * 0.24} strokeLinecap="round" />
        <line x1={x + r * 1.04 * cx} y1={y + r * 1.04 * cy} x2={x + r * 1.48 * cx} y2={y + r * 1.48 * cy} stroke="#7a4b2a" strokeWidth={r * 0.16} strokeLinecap="round" />
        <g clipPath={`url(#lupa_${id})`}><rect x={x - r} y={y - r} width={2 * r} height={2 * r} fill={bg} /><g transform={`translate(${x} ${y})`}>{children}</g></g>
        <circle cx={x} cy={y} r={r} fill="none" stroke={TINTA} strokeWidth={r * 0.15} />
        <circle cx={x} cy={y} r={r} fill="none" stroke="#c9ced6" strokeWidth={r * 0.085} />
        <path d={`M ${x - r * 0.62} ${y - r * 0.45} A ${r * 0.78} ${r * 0.78} 0 0 1 ${x - r * 0.2} ${y - r * 0.74}`} stroke="rgba(255,255,255,0.75)" strokeWidth={r * 0.05} fill="none" strokeLinecap="round" />
      </g>
    </Svg>
  );
};

/** RÓTULO com linha-guia: a linha cresce do objeto (px, py) até o texto (tx, ty), depois o texto pula */
export const Rotulo: React.FC<{ k: number; px: number; py: number; tx: number; ty: number; texto: string; s?: number; c?: string; sub?: string }> = ({ k, px, py, tx, ty, texto, s = 54, c = "#ffd400", sub }) => {
  if (k <= 0.01) return null;
  const kl = clamp(k * 2, 0, 1), kt = clamp(k * 2 - 1, 0, 1), y = naZona(ty);
  const ex = lerp(px, tx, E.outCubic(kl)), ey = lerp(py, y + s * 0.3, E.outCubic(kl));
  return (
    <Svg>
      <circle cx={px} cy={py} r={10 * kl} fill={c} stroke={TINTA} strokeWidth={5} />
      <line x1={px} y1={py} x2={ex} y2={ey} stroke={TINTA} strokeWidth={11} strokeLinecap="round" />
      <line x1={px} y1={py} x2={ex} y2={ey} stroke={c} strokeWidth={5} strokeLinecap="round" />
      {kt > 0 && <g transform={`translate(${tx} ${y}) scale(${pula(kt * 10, 0, 10)}) translate(${-tx} ${-y})`}>
        <Txt x={tx} y={y} s={s} c={c}>{texto}</Txt>
        {sub && <Txt x={tx} y={y + s * 0.9} s={s * 0.55} c="#fff">{sub}</Txt>}
      </g>}
    </Svg>
  );
};

/** SETA que cresce de (x0,y0) até (x1,y1); curva > 0 entorta para um lado */
export const Seta: React.FC<{ k: number; x0: number; y0: number; x1: number; y1: number; c?: string; esp?: number; curva?: number }> = ({ k, x0, y0, x1, y1, c = "#ffd400", esp = 22, curva = 0 }) => {
  if (k <= 0.01) return null;
  const kk = E.outCubic(clamp(k, 0, 1)), mx = (x0 + x1) / 2 - (y1 - y0) * curva, my = (y0 + y1) / 2 + (x1 - x0) * curva;
  const q = (t: number): [number, number] => [(1 - t) ** 2 * x0 + 2 * (1 - t) * t * mx + t * t * x1, (1 - t) ** 2 * y0 + 2 * (1 - t) * t * my + t * t * y1];
  const pts: [number, number][] = []; for (let i = 0; i <= 20; i++) pts.push(q((i / 20) * kk));
  const [ex, ey] = pts[pts.length - 1], [px, py] = pts[pts.length - 2], ang = Math.atan2(ey - py, ex - px), hl = esp * 1.9;
  const d = pts.map((p, i) => `${i ? "L" : "M"} ${p[0]} ${p[1]}`).join(" ");
  const head = `M ${ex + Math.cos(ang) * hl * 0.5} ${ey + Math.sin(ang) * hl * 0.5} L ${ex + Math.cos(ang + 2.4) * hl} ${ey + Math.sin(ang + 2.4) * hl} L ${ex + Math.cos(ang - 2.4) * hl} ${ey + Math.sin(ang - 2.4) * hl} Z`;
  return (
    <Svg>
      <path d={d} stroke={TINTA} strokeWidth={esp + 12} fill="none" strokeLinecap="round" />
      <path d={head} fill={TINTA} stroke={TINTA} strokeWidth={12} strokeLinejoin="round" />
      <path d={d} stroke={c} strokeWidth={esp} fill="none" strokeLinecap="round" />
      <path d={head} fill={c} />
    </Svg>
  );
};

/** CONTADOR: número que corre de `de` até `para` entre os quadros a e b (easing), com rótulo e unidade */
export const Contador: React.FC<{ f: number; a: number; b: number; de: number; para: number; x: number; y: number; rotulo?: string; unidade?: string; casas?: number; s?: number; c?: string; log?: boolean; fica?: number }> = ({ f, a, b, de, para, x, y, rotulo, unidade = "", casas = 0, s = 96, c = "#fff", log = false, fica = 60 }) => {
  const k = aparece(f, a - 8, b + fica, 8, 8); if (k <= 0) return null;
  const t = E.inOut(clamp((f - a) / Math.max(1, b - a), 0, 1));
  const v = log && de > 0 && para > 0 ? Math.exp(lerp(Math.log(de), Math.log(para), t)) : lerp(de, para, t);
  const txt = v.toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas });
  const yy = naZona(y);
  return (
    <Svg o={k}>
      {rotulo && <Txt x={x} y={yy - s * 0.95} s={s * 0.42} c="#ffd400">{rotulo}</Txt>}
      <Txt x={x} y={yy} s={s} c={c}>{txt}{unidade ? ` ${unidade}` : ""}</Txt>
    </Svg>
  );
};

/** MEDIDOR (velocímetro): valor 0..1 com ponteiro de mola; faixa verde -> amarela -> vermelha */
export const Medidor: React.FC<{ k: number; valor: number; x: number; y: number; r?: number; rotulo?: string; texto?: string }> = ({ k, valor, x, y, r = 120, rotulo, texto }) => {
  if (k <= 0.01) return null;
  const a0 = Math.PI * 0.85, a1 = Math.PI * 2.15, ang = lerp(a0, a1, clamp(valor, 0, 1.08));
  const arco = (u0: number, u1: number, c: string) => { const s0 = lerp(a0, a1, u0), s1 = lerp(a0, a1, u1); return <path d={`M ${x + Math.cos(s0) * r} ${y + Math.sin(s0) * r} A ${r} ${r} 0 ${s1 - s0 > Math.PI ? 1 : 0} 1 ${x + Math.cos(s1) * r} ${y + Math.sin(s1) * r}`} stroke={c} strokeWidth={r * 0.2} fill="none" />; };
  return (
    <Svg o={Math.min(1, k * 2)}>
      <g transform={`translate(${x} ${y}) scale(${pula(k * 10, 0, 10)}) translate(${-x} ${-y})`}>
        <circle cx={x} cy={y} r={r * 1.18} fill="#1d2233" stroke={TINTA} strokeWidth={10} />
        {arco(0, 0.5, CORES.ok)}{arco(0.5, 0.8, "#ffd400")}{arco(0.8, 1, CORES.alerta)}
        <line x1={x} y1={y} x2={x + Math.cos(ang) * r * 0.92} y2={y + Math.sin(ang) * r * 0.92} stroke="#fff" strokeWidth={10} strokeLinecap="round" />
        <circle cx={x} cy={y} r={r * 0.13} fill="#fff" stroke={TINTA} strokeWidth={5} />
        {texto && <Txt x={x} y={y + r * 0.72} s={r * 0.34} c="#fff">{texto}</Txt>}
        {rotulo && <Txt x={x} y={y - r * 1.3} s={r * 0.36}>{rotulo}</Txt>}
      </g>
    </Svg>
  );
};

/** TERMÔMETRO: valor 0..1 (azul frio -> vermelho quente) */
export const Termometro: React.FC<{ k: number; valor: number; x: number; y: number; h?: number; texto?: string }> = ({ k, valor, x, y, h = 360, texto }) => {
  if (k <= 0.01) return null;
  const v = clamp(valor, 0, 1), cor = v < 0.5 ? CORES.frio : v < 0.75 ? "#ffb020" : CORES.quente, top = y - h, fill = top + (h - 40) * (1 - v) + 20;
  return (
    <Svg o={Math.min(1, k * 2)}>
      <rect x={x - 26} y={top} width={52} height={h} rx={26} fill="#f4f1ea" stroke={TINTA} strokeWidth={9} />
      <circle cx={x} cy={y + 20} r={48} fill={cor} stroke={TINTA} strokeWidth={9} />
      <rect x={x - 14} y={fill} width={28} height={y + 10 - fill} fill={cor} />
      {texto && <Txt x={x + 70} y={fill + 20} s={58} a="start" c={cor}>{texto}</Txt>}
    </Svg>
  );
};

/** GRÁFICO que se desenha ao vivo: fn(x 0..1) -> y 0..1, traçado até k */
export const Grafico: React.FC<{ k: number; fn: (x: number) => number; x: number; y: number; w?: number; h?: number; eixoX?: string; eixoY?: string; c?: string }> = ({ k, fn, x, y, w = 600, h = 380, eixoX, eixoY, c = "#ffd400" }) => {
  if (k <= 0.01) return null;
  const n = 60, m = Math.max(2, Math.round(n * clamp(k, 0, 1)));
  const pts = Array.from({ length: m }, (_, i) => { const u = i / n; return `${i ? "L" : "M"} ${x + u * w} ${y - clamp(fn(u), -0.1, 1.1) * h}`; }).join(" ");
  return (
    <Svg o={Math.min(1, k * 3)}>
      <rect x={x - 30} y={y - h - 40} width={w + 60} height={h + 90} rx={24} fill="rgba(17,20,42,0.78)" stroke={TINTA} strokeWidth={8} />
      <line x1={x} y1={y} x2={x + w} y2={y} stroke="#fff" strokeWidth={6} /><line x1={x} y1={y} x2={x} y2={y - h} stroke="#fff" strokeWidth={6} />
      <path d={pts} stroke={TINTA} strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d={pts} stroke={c} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {eixoX && <Txt x={x + w} y={y + 42} s={34} a="end" c="#fff">{eixoX}</Txt>}
      {eixoY && <Txt x={x + 12} y={y - h + 8} s={34} a="start" c="#fff">{eixoY}</Txt>}
    </Svg>
  );
};

/** APOSTA: pergunta + opções 1, 2, 3 + contagem de 3 s em anel. Depois de `revela`, a certa acende e as outras apagam */
export const Pergunta: React.FC<{ f: number; a: number; b: number; texto: string; opcoes: string[]; certa?: number; revela?: number; y?: number }> = ({ f, a, b, texto, opcoes, certa, revela, y = 330 }) => {
  const k = aparece(f, a, b, 8, 8); if (k <= 0) return null;
  const yy = naZona(y), conta = 3 - Math.floor(((f - a) / 30) % 4), rev = revela !== undefined && f >= revela;
  const kc = clamp((f - a) / 90, 0, 1);
  return (
    <Svg o={k}>
      <Txt x={540} y={yy} s={64} c="#fff">{texto}</Txt>
      {opcoes.map((op, i) => {
        const oy = yy + 110 + i * 104, eh = rev && i === certa, apaga = rev && i !== certa, kk = clamp((f - a - 6 - i * 5) / 8, 0, 1);
        return (
          <g key={i} opacity={(apaga ? 0.3 : 1) * kk} transform={`translate(540 ${oy}) scale(${eh ? 1 + 0.08 * Math.sin((f - (revela ?? 0)) * 0.4) * Math.exp(-(f - (revela ?? 0)) / 20) + 0.06 : 1}) translate(-540 ${-oy})`}>
            <rect x={150} y={oy - 62} width={780} height={86} rx={43} fill={eh ? CORES.ok : "#1d2233"} stroke={TINTA} strokeWidth={9} />
            <circle cx={205} cy={oy - 19} r={32} fill="#ffd400" stroke={TINTA} strokeWidth={6} />
            <Txt x={205} y={oy - 3} s={44} c={TINTA} peso={0}>{String(i + 1)}</Txt>
            <Txt x={260} y={oy} s={50} a="start" c="#fff">{op}</Txt>
          </g>
        );
      })}
      {!rev && f - a < 90 && conta > 0 && (
        <g transform={`translate(930 ${yy - 20})`}>
          <circle r={52} fill="#1d2233" stroke={TINTA} strokeWidth={8} />
          <circle r={52} fill="none" stroke="#ffd400" strokeWidth={10} strokeDasharray={`${2 * Math.PI * 52 * (1 - ((kc * 3) % 1))} 999`} transform="rotate(-90)" />
          <Txt x={0} y={22} s={64} c="#fff">{String(conta)}</Txt>
        </g>
      )}
    </Svg>
  );
};

/** HOLOFOTE: escurece tudo menos um círculo (sinalização: o olho vai onde a luz está) */
export const Holofote: React.FC<{ k: number; x: number; y: number; r: number; escuro?: number }> = ({ k, x, y, r, escuro = 0.6 }) => {
  if (k <= 0.01) return null;
  return (
    <Svg>
      <defs><radialGradient id={`holo_${Math.round(x)}_${Math.round(y)}`} cx={x} cy={y} r={r * 1.35} gradientUnits="userSpaceOnUse">
        <stop offset="0.74" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={escuro * k} /></radialGradient></defs>
      <rect x={0} y={0} width={W} height={H} fill={`url(#holo_${Math.round(x)}_${Math.round(y)})`} />
    </Svg>
  );
};

/** SELO carimbado ("CIÊNCIA REAL", "FICÇÃO", "UM JEITO DE IMAGINAR", "MEDIDO EM 1997") */
export const Selo: React.FC<{ k: number; texto: string; x: number; y: number; c?: string; rot?: number; s?: number }> = ({ k, texto, x, y, c = CORES.alerta, rot = -8, s = 46 }) => {
  if (k <= 0.01) return null;
  const sc = 1.6 - 0.6 * E.outBack(clamp(k, 0, 1)), w = texto.length * s * 0.62 + 50, yy = naZona(y);
  return (
    <Svg o={Math.min(1, k * 3)}>
      <g transform={`translate(${x} ${yy}) rotate(${rot}) scale(${sc})`}>
        <rect x={-w / 2} y={-s * 0.95} width={w} height={s * 1.5} rx={12} fill="rgba(255,255,255,0.08)" stroke={c} strokeWidth={8} />
        <Txt x={0} y={s * 0.25} s={s} c={c} peso={0.1}>{texto}</Txt>
      </g>
    </Svg>
  );
};

/** CÂMERA LENTA: selo com a velocidade e uma barra de tempo do replay */
export const CameraLenta: React.FC<{ k: number; vel?: string; prog?: number; y?: number }> = ({ k, vel = "0,25×", prog = 0, y = 250 }) => {
  if (k <= 0.01) return null;
  return (
    <Svg o={Math.min(1, k * 3)}>
      <rect x={300} y={y - 56} width={480} height={84} rx={42} fill="rgba(17,20,42,0.85)" stroke={TINTA} strokeWidth={8} />
      <circle cx={350} cy={y - 14} r={16} fill={CORES.alerta} opacity={0.6 + 0.4 * Math.sin(prog * 40)} />
      <Txt x={560} y={y + 4} s={46} c="#fff">{`REPLAY ${vel}`}</Txt>
      <rect x={330} y={y + 40} width={420} height={10} rx={5} fill="#1d2233" /><rect x={330} y={y + 40} width={420 * clamp(prog, 0, 1)} height={10} rx={5} fill="#ffd400" />
    </Svg>
  );
};

/** ESCALA: compara tamanhos com coisas do dia a dia (escala log): itens = [nome, metros] */
export const Escala: React.FC<{ k: number; itens: [string, number][]; destaque?: number; y?: number }> = ({ k, itens, destaque, y = 600 }) => {
  if (k <= 0.01) return null;
  const lg = itens.map(([, m]) => Math.log10(m)), lo = Math.min(...lg) - 0.5, hi = Math.max(...lg) + 0.5, X = (v: number) => 120 + ((v - lo) / (hi - lo)) * 840, yy = naZona(y);
  return (
    <Svg o={Math.min(1, k * 2)}>
      <rect x={70} y={yy - 150} width={940} height={260} rx={28} fill="rgba(17,20,42,0.8)" stroke={TINTA} strokeWidth={8} />
      <line x1={120} y1={yy} x2={960} y2={yy} stroke="#fff" strokeWidth={6} />
      {itens.map(([nome, m], i) => {
        const x = X(Math.log10(m)), kk = clamp(k * itens.length - i, 0, 1), eh = i === destaque;
        return <g key={i} opacity={kk}><circle cx={x} cy={yy} r={eh ? 20 : 13} fill={eh ? "#ffd400" : "#fff"} stroke={TINTA} strokeWidth={5} />
          <Txt x={x} y={yy + (i % 2 ? 70 : -40)} s={eh ? 40 : 32} c={eh ? "#ffd400" : "#fff"}>{nome}</Txt></g>;
      })}
    </Svg>
  );
};

/** IMPACTO: estouro de linhas no quadro f0 (dura ~10 quadros) */
export const Impacto: React.FC<{ f: number; f0: number; x: number; y: number; r?: number; c?: string }> = ({ f, f0, x, y, r = 160, c = "#fff" }) => {
  const q = f - f0; if (q < 0 || q > 12) return null;
  const u = q / 12;
  return (
    <Svg o={1 - u}>
      {Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2 + 0.2, r0 = r * (0.5 + u * 0.8), r1 = r * (0.8 + u * 1.1); return <line key={i} x1={x + Math.cos(a) * r0} y1={y + Math.sin(a) * r0} x2={x + Math.cos(a) * r1} y2={y + Math.sin(a) * r1} stroke={c} strokeWidth={14 * (1 - u) + 3} strokeLinecap="round" />; })}
    </Svg>
  );
};
