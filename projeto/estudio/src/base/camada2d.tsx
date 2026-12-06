// Peças 2D aprovadas (por cima do 3D), iguais em todo vídeo: legenda palavra por palavra, assinatura, flash e lupa.
// Tudo em px de 1080 x 1920 (o Remotion escala no render final). Estrutura padronizada; o brilho de cada vídeo vai
// DENTRO da lupa (o desenho da demonstração) e nas cores das palavras de destaque.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Bloco, blocoEm, limpa } from "./legendas";

export const FONT = "Impact, 'Arial Black', sans-serif";
const W = 1080, H = 1920;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };

/** legenda: 1 a 3 palavras, amarela com contorno; palavras de destaque em vermelho; centro em capY (entre .10 e .62) */
export const Legenda: React.FC<{ f: number; fps: number; blocos: Bloco[]; capY: number; destaque?: string[] }> = ({ f, fps, blocos, capY, destaque = [] }) => {
  const t = f / fps, lead = 2 / fps;
  const c = blocoEm(blocos, t, lead);
  if (!c) return null;
  const age = f - Math.round((c.a - lead) * fps), pop = 0.82 + 0.18 * smooth(age / 4) + 0.04 * Math.sin(clamp01(age / 6) * Math.PI);
  return (
    <div style={{ position: "absolute", left: 40, right: 40, top: capY * H - 70, height: 140, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${pop})` }}>
      <div style={{ fontFamily: FONT, fontSize: 92, lineHeight: 1, textAlign: "center", letterSpacing: 1, textTransform: "uppercase" }}>
        {c.words.map((w, i) => {
          const txt = limpa(w.text), red = destaque.includes(txt.toLowerCase().replace(/[?]/g, ""));
          return <span key={i} style={{ color: red ? "#ff3b30" : "#ffd400", WebkitTextStroke: "11px #111", paintOrder: "stroke fill", textShadow: "0 6px 0 rgba(0,0,0,0.35)", marginRight: i < c.words.length - 1 ? 22 : 0 }}>{txt}</span>;
        })}
      </div>
    </div>
  );
};

/** assinatura com opacidade baixa (regra 10), no canto direito a 65,5% da altura (a caixa ASSINATURA das travas) */
export const Assinatura: React.FC = () => (
  <div style={{ position: "absolute", right: 34, top: 0.655 * H, fontFamily: "Arial, sans-serif", fontWeight: 700, fontSize: 34, color: "#ffffff", opacity: 0.4, textShadow: "0 2px 4px rgba(0,0,0,0.6)" }}>@Rickidiculo</div>
);

/** flash branco de 4 quadros num corte */
export const Flash: React.FC<{ f: number; at: number }> = ({ f, at }) => {
  const k = at >= 0 && f >= at && f < at + 4 ? [0.9, 0.6, 0.35, 0.15][f - at] : 0;
  return k > 0 ? <AbsoluteFill style={{ background: "#ffffff", opacity: k }} /> : null;
};

/** lupa da demonstração (regra 17): abre e fecha com mola; o desenho de dentro vem em `children` (SVG em px da tela).
 *  As travas usam a caixa { x0: cx-R, y0: cy-R, x1: cx+1.14R, y1: cy+1.14R } para a legenda não ficar em cima dela. */
export const Lupa: React.FC<{ f: number; a: number; b: number; cx?: number; cy?: number; R?: number; fundo?: string; children?: React.ReactNode }> =
  ({ f, a, b, cx = 540, cy = 640, R = 315, fundo = "#fbf0c6", children }) => {
  const sc = 0.2 + 0.8 * Math.min(smooth((f - a) / 8), smooth((b - f) / 6));
  if (sc <= 0.21) return null;
  const id = `lente${a}`;
  return (
    <svg width={W} height={H} style={{ position: "absolute", left: 0, top: 0 }}>
      <defs><clipPath id={id}><circle cx={cx} cy={cy} r={R} /></clipPath></defs>
      <g transform={`translate(${cx} ${cy}) scale(${sc}) translate(${-cx} ${-cy})`}>
        <line x1={cx + R * 0.72} y1={cy + R * 0.72} x2={cx + R * 1.12} y2={cy + R * 1.12} stroke="#111" strokeWidth={70} strokeLinecap="round" />
        <line x1={cx + R * 0.74} y1={cy + R * 0.74} x2={cx + R * 1.1} y2={cy + R * 1.1} stroke="#7a4b2a" strokeWidth={50} strokeLinecap="round" />
        <g clipPath={`url(#${id})`}><rect x={cx - R} y={cy - R} width={2 * R} height={2 * R} fill={fundo} />{children}</g>
        <circle cx={cx} cy={cy} r={R} fill="none" stroke="#111" strokeWidth={44} />
        <circle cx={cx} cy={cy} r={R} fill="none" stroke="#c9ced6" strokeWidth={26} />
        <path d={`M ${cx - R * 0.62} ${cy - R * 0.45} A ${R * 0.78} ${R * 0.78} 0 0 1 ${cx - R * 0.2} ${cy - R * 0.74}`} stroke="rgba(255,255,255,0.75)" strokeWidth={16} fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
};
export const caixaLupa = (cx = 540, cy = 640, R = 315) => ({ x0: cx - R, y0: cy - R, x1: cx + 1.14 * R, y1: cy + 1.14 * R });
