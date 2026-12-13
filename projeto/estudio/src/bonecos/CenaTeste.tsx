// CENA DE TESTE (15 s): Ivou e Davi usando as ações plus com objetos presos às mãos e aos pés.
// Roteiro (sem narração): numa garagem, o Ivou empurra uma caixa com uma bola em cima. O Davi aparece e ergue a caixa
// com a mente; a caixa inclina e a bola rola, cai e para no pé do Ivou. O Ivou chuta a bola, o Davi devolve de soco,
// o Ivou se abaixa e a bola passa raspando. No fim, a caixa que o Davi jogou para cima volta caindo entre os dois.
// Tudo é função do quadro; as posições de contato saem de `medirAcao` (nada em posição fixa). A composição
// `CenaTesteRevisao` varre a cena inteira e lista os erros de contato (REVISAO_CENA no console).
import React, { useEffect, useMemo, useRef } from "react";
import { continueRender, delayRender, getInputProps, useCurrentFrame } from "remotion";
import { PaperLook, usarAnatomia } from "../videos/microondas/paper";
import { IVOU } from "../videos/ivou5/cast";
import { DAVI_SEM_LIMITE } from "../videos/davi9/cast";
import { Acao2, InfoDesenho, OpDesenho, ACOES_PLUS, desenharAcao, medirAcao, quadroAcao, levitacao, empurrar, chutar, soco, telecinese, K, PF, P34 } from "./acoesPlus";
import { caixa, bola, Ret, dentro } from "./aderecos";
import { tremorTela, poeira, quadroDeImpacto, linhasVelocidade } from "./efeitos2d";
import { E } from "./movimento";
import { NomeExpressao } from "./rosto";

type G = CanvasRenderingContext2D;
type P2 = [number, number];
export const CENA_W = 1080, CENA_H = 1920, CENA_FRAMES = 450;
const CHAO = 1180, KK = 0.42, R = 62 * KK;
const XI0 = -50, XD = 910;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const rotP = (p: P2, graus: number): P2 => { const a = (graus * Math.PI) / 180; return [p[0] * Math.cos(a) - p[1] * Math.sin(a), p[0] * Math.sin(a) + p[1] * Math.cos(a)]; };

// ---- ações próprias da cena ------------------------------------------------------------------------------------------
const PARADO: Acao2 = { nome: "parado", dur: 1, chaves: [K(0, P34())] };
const GUARDA = PF({ handL: "fist", handR: "fist", fwdL: [30, 110], fwdR: [30, 110] });
/** esquiva de perfil: agacha rápido com os braços protegendo a cabeça, segura e levanta */
const AGACHA = PF({ legL: [-14, 1.05], legR: [16, 1.05], lean: 34, fwdL: [120, 175], fwdR: [112, 168], handL: "open", handR: "open" });
const ESQUIVA: Acao2 = { nome: "esquiva", dur: 32, chaves: [K(0, PF()), K(5, AGACHA, { sy: 0.92 }, undefined, E.outQuad), K(18, AGACHA, { sy: 0.94 }), K(30, PF(), { sy: 1 }, undefined, E.inOut), K(32, PF())] };
/** susto: pulinho saindo da guarda com os braços para cima */
const SUSTO: Acao2 = {
  nome: "susto", dur: 34,
  chaves: [K(0, GUARDA), K(3, PF({ fwdL: [150, 165], fwdR: [140, 160], handL: "open", handR: "open", lean: -8 }), { y: -70, sy: 1.05 }, undefined, E.outQuad),
    K(10, PF({ fwdL: [140, 160], fwdR: [130, 150], handL: "open", handR: "open", lean: -6, legL: [-4, 0.3], legR: [10, 0.3] }), { y: 0, sy: 1 }, undefined, E.inQuad),
    K(13, PF({ fwdL: [60, 70], fwdR: [55, 60], handL: "open", handR: "open", lean: 4, legL: [-6, 0.5], legR: [10, 0.5] }), { sy: 0.93 }), K(34, PF({ fwdL: [20, 40], fwdR: [16, 30] }), { sy: 1 }, undefined, E.inOut)],
};
const PUSH = empurrar(), CHUTE = chutar(), SOCO = soco(), TELE = telecinese({ dur: 96 }), APARECE = ACOES_PLUS.aparecer();

// ---- linha do tempo (quadros) -----------------------------------------------------------------------------------------
const FIM_PUSH = 100, CORTE2 = 214, APAR0 = 100, TELE0 = 130, TILT0 = 174, TILT1 = 184, JOGA0 = 198, KICK0 = 228;
const IMP_K = KICK0 + 9, T1 = 20, F_HIT = IMP_K + T1, SOCO0 = F_HIT - 8, F_BACK = F_HIT + 5, T2 = 16, ESQ0 = F_BACK + T2 - 9, QUEDA0 = 352, G_CAIXA = 2.2;
const XI = XI0 + quadroAcao(PUSH, FIM_PUSH).corpo.x * KK;

type Ator = { look: PaperLook; op: OpDesenho };
const op = (acao: Acao2, f: number, x: number, d: 1 | -1, face: NomeExpressao, cor?: string): OpDesenho => ({ acao, f, x, chao: CHAO, k: KK, d, base: { face } as never, cor, seed: x | 0 });
const ivou = (f: number): Ator => {
  let o: OpDesenho;
  if (f < FIM_PUSH) o = op(PUSH, f, XI0, 1, "esforco");
  else if (f < CORTE2) o = op(PARADO, 0, XI, 1, f < TELE0 + 20 ? "surpresa" : f < TILT0 ? "surpresaFeliz" : "determinado");
  else if (f < ESQ0) o = op(CHUTE, Math.max(0, f - KICK0), XI, 1, f < F_HIT ? "determinado" : "surpresaAssustada");
  else o = op(ESQUIVA, f - ESQ0, XI, 1, f < ESQ0 + 34 ? "surpresaAssustada" : f < QUEDA0 + 30 ? "raiva" : "choque");
  return { look: IVOU, op: o };
};
const QUEDA_LAND = (): number => QUEDA0 + Math.round(Math.sqrt((2 * (CHAO + 200)) / G_CAIXA));
const davi = (f: number): Ator => {
  let o: OpDesenho;
  if (f < TELE0) o = op(APARECE, f - APAR0, XD, -1, "convencido", "#bfe9ff");
  else if (f < CORTE2) o = op(TELE, f - TELE0, XD, -1, f < JOGA0 ? "esforco" : "convencido", "#b06bff");
  else if (f < QUEDA_LAND()) o = op(SOCO, Math.max(0, f - SOCO0), XD, -1, f < F_HIT ? "determinado" : "convencido");
  else o = op(SUSTO, f - QUEDA_LAND(), XD, -1, "surpresaAssustada");
  return { look: DAVI_SEM_LIMITE, op: o };
};

// ---- medidas (cache: a cena é determinística) -------------------------------------------------------------------------
const cache = new Map<string, unknown>();
const memo = <T,>(chave: string, fn: () => T): T => { if (!cache.has(chave)) cache.set(chave, fn()); return cache.get(chave) as T; };
const medir = (g: G, a: Ator, fq: number) => medirAcao(g, a.look, a.op, fq);
/** caixa empurrada: face na ponta dos dedos, mais alta que as mãos (mesma regra de `caixaEmpurrada`) */
const LARG = 520 * KK;
const retPush = (info: InfoDesenho): Ret => { const ponta = Math.max(info.dedos[0][0], info.dedos[1][0]), maoY = Math.min(info.dedos[0][1], info.dedos[1][1]), h = CHAO - maoY + 90 * KK; return { x: ponta, y: CHAO - h, w: LARG, h }; };
const box0 = (g: G) => memo("box0", () => retPush(medir(g, ivou(FIM_PUSH - 1), FIM_PUSH - 1)));

/** estado da caixa no quadro f: centro, giro e se aparece */
const caixaEm = (g: G, f: number, info?: InfoDesenho): { c: P2; rot: number; r: Ret; visivel: boolean } => {
  if (f < FIM_PUSH && info) { const r = retPush(info); return { c: [r.x + r.w / 2, r.y + r.h / 2], rot: 0, r, visivel: true }; }
  const b = box0(g), c0: P2 = [b.x + b.w / 2, b.y + b.h / 2];
  if (f < QUEDA0) {
    const L = f >= TELE0 ? levitacao(f - TELE0, { altura: 330, inicio: 20 }) : { dx: 0, dy: 0, rot: 0 };
    const tilt = -34 * E.inOut(cl((f - TILT0) / (TILT1 - TILT0))) * (1 - cl((f - JOGA0) / 6));
    const joga = f >= JOGA0 ? -9 * (f - JOGA0) ** 2 : 0;
    return { c: [c0[0] + L.dx * KK, c0[1] + L.dy * KK + joga], rot: L.rot * 0.6 + tilt, r: b, visivel: c0[1] + L.dy * KK + joga > -b.h };
  }
  // volta caindo do céu, um pouco mais para a direita (entre os dois)
  const t = f - QUEDA0, y0 = -200 - b.h, y = Math.min(CHAO - b.h / 2, y0 + 0.5 * G_CAIXA * t * t);
  return { c: [XCAI, y], rot: 0, r: b, visivel: true };
};
const XCAI = 600;

/** bola: em cima da caixa -> rola pela tampa inclinada -> cai, quica e para no pé do Ivou -> chute -> soco -> passa por cima */
const G_BOLA = 1.6;
const simula = (p0: P2, vx0: number, t: number): { p: P2; rot: number; parada: boolean } => {
  let [x, y] = p0, vx = vx0, vy = 0, rot = 0;
  for (let i = 0; i < t; i++) {
    vy += G_BOLA; x += vx; y += vy;
    if (y > CHAO - R) { y = CHAO - R; vy = Math.abs(vy) > 4 ? -vy * 0.36 : 0; vx *= vy === 0 ? 0.82 : 0.75; if (vy === 0 && Math.abs(vx) < 0.4) vx = 0; }
    rot += vx / R;
  }
  return { p: [x, y], rot, parada: Math.abs(vx) < 0.15 && y >= CHAO - R - 0.01 };
};
const soltura = (g: G): { p0: P2 } => memo("solt", () => { const s = caixaEm(g, TILT1); return { p0: topoBola(s.c, s.rot, s.r, -0.5) }; });
/** ponto de apoio da bola na tampa: u = -0.5 (canto esquerdo) .. 0 (meio) */
const topoBola = (c: P2, rot: number, r: Ret, u: number): P2 => { const v = rotP([u * r.w, -r.h / 2 - R], rot); return [c[0] + v[0], c[1] + v[1]]; };
/** onde a bola tem que parar: no bico do pé do Ivou no quadro do chute */
const alvoChute = (g: G): P2 => memo("alvo", () => { const m = medir(g, ivou(IMP_K), IMP_K - KICK0), bico = m.pontasPe[m.frentePe]; return [bico[0] + R * 0.8, CHAO - R]; });
const vxQueda = (g: G): number => memo("vx", () => {
  const { p0 } = soltura(g), alvo = alvoChute(g)[0]; let a = -25, b = 0;
  for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (simula(p0, m, KICK0 - TILT1 - 4).p[0] > alvo) b = m; else a = m; }
  return (a + b) / 2;
});
const mao = (g: G): P2 => memo("punho", () => { const m = medir(g, davi(F_HIT), 8); return m.dedos[m.frente]; });
const pontoSoco = (g: G): P2 => { const p = mao(g); return [p[0] - R * 0.9, p[1]]; };
const cabecaEmPe = (g: G): P2 => memo("cabEmPe", () => medir(g, { look: IVOU, op: op(CHUTE, CHUTE.dur, XI, 1, "neutro") }, CHUTE.dur).cabeca).map((v, i) => (i ? v - 14 : v)) as P2;
const G_VOLTA = 0.5;
const bolaEm = (g: G, f: number, caixaInfo?: InfoDesenho): { p: P2; rot: number } | null => {
  if (f < TILT0) { const s = caixaEm(g, f, caixaInfo); return { p: topoBola(s.c, s.rot, s.r, 0), rot: 0 }; }
  if (f < TILT1) { const s = caixaEm(g, f), u = -0.5 * E.inQuad(cl((f - TILT0) / (TILT1 - TILT0))); return { p: topoBola(s.c, s.rot, s.r, u), rot: (u * s.r.w) / R }; }
  if (f < IMP_K) { const s = simula(soltura(g).p0, vxQueda(g), f - TILT1); return { p: s.p, rot: s.rot }; }
  const base = alvoChute(g), hit = pontoSoco(g);
  if (f < F_HIT) { const t = f - IMP_K, vx = (hit[0] - base[0]) / T1, vy = (hit[1] - base[1] - (0.9 / 2) * T1 * T1) / T1; return { p: [base[0] + vx * t, base[1] + vy * t + 0.45 * t * t], rot: t * 0.5 }; }
  if (f < F_BACK) return { p: hit, rot: 0 };
  const alvo = cabecaEmPe(g), t = f - F_BACK, vx = (alvo[0] - hit[0]) / T2, vy = (alvo[1] - hit[1] - (G_VOLTA / 2) * T2 * T2) / T2;
  const p: P2 = [hit[0] + vx * t, hit[1] + vy * t + (G_VOLTA / 2) * t * t];
  return p[0] < -200 ? null : { p, rot: -t * 0.6 };
};

// ---- câmera ------------------------------------------------------------------------------------------------------------
const cam = (f: number): { s: number; x: number; y: number } => {
  if (f < FIM_PUSH) { const t = E.inOut(f / FIM_PUSH); return { s: lerp(1.18, 1.02, t), x: lerp(330, 470, t), y: CHAO - 230 }; }
  if (f < CORTE2) { const t = E.inOut(cl((f - 140) / 40)); return { s: lerp(1.5, 1.0, t), x: lerp(780, 540, t), y: lerp(CHAO - 220, CHAO - 330, t) }; }
  if (f < QUEDA0) { const t = cl((f - CORTE2) / (QUEDA0 - CORTE2)); return { s: lerp(1.24, 1.2, t), x: lerp(565, 575, t), y: CHAO - 250 }; }
  const t = E.inOut(cl((f - QUEDA0) / 40)); return { s: lerp(1.2, 1.12, t), x: 575, y: CHAO - 270 };
};
const IMPACTOS = [{ f: IMP_K, forca: 0.3 }, { f: F_HIT, forca: 0.6 }];

// ---- cenário -------------------------------------------------------------------------------------------------------------
const garagem = (g: G) => {
  g.fillStyle = "#efe0c4"; g.fillRect(-800, -1000, 2700, CHAO + 1000);
  g.fillStyle = "rgba(120,90,60,0.08)"; for (let x = -800; x < 1900; x += 90) g.fillRect(x, -1000, 3, CHAO + 1000); // tábuas
  // porta de garagem (fundo) e prateleira com ferramentas
  g.fillStyle = "#d9c7a5"; g.fillRect(-520, CHAO - 640, 470, 640); g.strokeStyle = "#a88f66"; g.lineWidth = 4;
  for (let y = CHAO - 600; y < CHAO; y += 80) { g.beginPath(); g.moveTo(-520, y); g.lineTo(-50, y); g.stroke(); }
  g.fillStyle = "#8a6440"; g.fillRect(1120, CHAO - 520, 380, 16); g.fillRect(1120, CHAO - 330, 380, 16);
  g.fillStyle = "#c0392b"; g.fillRect(1160, CHAO - 590, 60, 70); g.fillStyle = "#2f6f9f"; g.fillRect(1250, CHAO - 570, 90, 50); g.fillStyle = "#7f8c8d"; g.fillRect(1380, CHAO - 400, 40, 70);
  // rodapé e chão
  g.fillStyle = "#b99a6c"; g.fillRect(-800, CHAO - 26, 2700, 26);
  g.fillStyle = "#c9b089"; g.fillRect(-800, CHAO, 2700, 1400);
  g.fillStyle = "rgba(90,70,45,0.12)"; for (let x = -800; x < 1900; x += 160) g.fillRect(x, CHAO, 4, 1400);
};
const sombra = (g: G, x: number, w: number, a = 0.22) => { g.fillStyle = `rgba(40,28,15,${a})`; g.beginPath(); g.ellipse(x, CHAO + 4, w, w * 0.12, 0, 0, Math.PI * 2); g.fill(); };
const texto = (g: G, s: string, x: number, y: number, t: number, c = "#2a2433", a = 1) => { g.globalAlpha = a; g.fillStyle = c; g.font = `800 ${t}px "Trebuchet MS", sans-serif`; g.textAlign = "center"; g.fillText(s, x, y); g.globalAlpha = 1; };
const ROTULOS: [number, string][] = [[0, "empurrar"], [APAR0, "aparecer"], [TELE0, "telecinese"], [CORTE2, "chutar"], [SOCO0, "soco"], [ESQ0, "abaixar"], [ESQ0 + 40, ""], [QUEDA_LAND(), "caiu do céu!"]];

// ---- desenho de um quadro ---------------------------------------------------------------------------------------------
const desenha = (g: G, f: number) => {
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, CENA_W, CENA_H);
  const c = cam(f), land = QUEDA_LAND(), imp = [...IMPACTOS, { f: land, forca: 0.8 }];
  const [tx, ty, tr] = tremorTela(f, imp, { seed: 3 });
  g.save();
  g.translate(CENA_W / 2 + tx, CENA_H * 0.52 + ty); g.rotate((tr * Math.PI) / 180); g.scale(c.s, c.s); g.translate(-c.x, -c.y);
  garagem(g);
  const I = ivou(f), D = davi(f);
  // caixa: sombra e (no voo) brilho roxo
  const infoI = f < FIM_PUSH ? medir(g, I, I.op.f) : undefined;
  const cx = caixaEm(g, f, infoI);
  if (cx.visivel) sombra(g, cx.c[0], cx.r.w * 0.55, 0.22 * cl(1 - (CHAO - cx.c[1] - cx.r.h / 2) / 900));
  const b = bolaEm(g, f, infoI);
  if (b) sombra(g, b.p[0], R * 0.9, 0.18 * cl(1 - (CHAO - b.p[1]) / 700));
  desenharAcao(g, D.look, D.op);
  desenharAcao(g, I.look, I.op);
  if (cx.visivel) {
    g.save(); const voando = f >= TELE0 + 20 && f < QUEDA0;
    if (voando) { g.shadowColor = "#b06bff"; g.shadowBlur = 40; }
    caixa(g, cx.c[0], cx.c[1], cx.r.w, cx.r.h, KK, { rot: cx.rot }); g.restore();
    if (f >= JOGA0 && f < QUEDA0) linhasVelocidade(g, cx.c[0], cx.c[1] + cx.r.h * 0.6, Math.PI / 2, KK * 2, f, { n: 6, cor: "#b06bff" });
    if (f >= QUEDA0 && f < land) linhasVelocidade(g, cx.c[0], cx.c[1] - cx.r.h * 0.6, -Math.PI / 2, KK * 2, f, { n: 6 });
  }
  if (f >= land) { poeira(g, XCAI - cx.r.w / 2, CHAO, f - land, { forca: 1.2, dir: -1, seed: 4 }); poeira(g, XCAI + cx.r.w / 2, CHAO, f - land, { forca: 1.2, dir: 1, seed: 5 }); }
  if (b) bola(g, b.p[0], b.p[1], R, KK, b.rot);
  g.restore();
  if (f >= F_HIT && f < F_HIT + 2) quadroDeImpacto(g, CENA_W, CENA_H, 1);
  // textos: faixa de cima (10-25% da altura), fora da área de ação
  texto(g, "Teste: ações com objetos", CENA_W / 2, 250, 58);
  const rot = [...ROTULOS].reverse().find(([q]) => f >= q)!;
  texto(g, rot[1], CENA_W / 2, 330, 46, "#7a4aa0", cl((f - rot[0]) / 6));
  g.globalAlpha = 0.3; g.fillStyle = "#2a2433"; g.font = `700 30px "Trebuchet MS", sans-serif`; g.textAlign = "right"; g.fillText("@Rickidiculo", CENA_W - 40, 190); g.globalAlpha = 1;
};

const useCanvas = (draw: (g: G) => void, deps: unknown[]) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const handle = useMemo(() => delayRender("cena"), deps); // eslint-disable-line
  useEffect(() => { usarAnatomia(!!(getInputProps() as { anat?: boolean }).anat); draw(ref.current!.getContext("2d")!); continueRender(handle); }, [handle]); // eslint-disable-line
  return <canvas ref={ref} width={CENA_W} height={CENA_H} />;
};
export const CenaTeste: React.FC = () => { const f = useCurrentFrame(); return useCanvas((g) => desenha(g, f), [f]); };

// ---- revisão automática da cena inteira -----------------------------------------------------------------------------
export const CenaTesteRevisao: React.FC = () => useCanvas((g) => {
  const erros: string[] = [], px = (v: number) => Math.round(v);
  // 1) bola parada exatamente no bico do pé antes do chute
  const alvo = alvoChute(g), parada = simula(soltura(g).p0, vxQueda(g), KICK0 - TILT1);
  if (!parada.parada) erros.push(`bola ainda rolando no início do chute ${JSON.stringify([soltura(g).p0, vxQueda(g), parada, CHAO - R])}`);
  if (Math.abs(parada.p[0] - alvo[0]) > 3) erros.push(`bola longe do pé ${px(parada.p[0] - alvo[0])}`);
  const mk = medir(g, ivou(IMP_K), IMP_K - KICK0), bico = mk.pontasPe[mk.frentePe];
  if (Math.abs(bico[1] - alvo[1]) > R * 1.6) erros.push(`chute alto/baixo ${px(bico[1] - alvo[1])}`);
  // 2) a bola não atravessa ninguém enquanto rola / voa; a caixa não atravessa ninguém
  for (let f = 0; f < CENA_FRAMES; f++) {
    const I = ivou(f), D = davi(f), mi = medir(g, I, I.op.f), md = medir(g, D, D.op.f), b = bolaEm(g, f, f < FIM_PUSH ? mi : undefined);
    const cx = caixaEm(g, f, f < FIM_PUSH ? mi : undefined);
    if (b && f >= TILT1 && f < IMP_K) for (const m of [mi, md]) if (Math.hypot(b.p[0] - m.cabeca[0], b.p[1] - m.cabeca[1]) < R + 70 * KK || Math.hypot(b.p[0] - m.centro[0], b.p[1] - m.centro[1]) < R + 60 * KK) erros.push(`q${f}: bola atravessa ${m === mi ? "Ivou" : "Davi"}`);
    if (b && f >= F_BACK) { const dc = Math.hypot(b.p[0] - mi.cabeca[0], b.p[1] - mi.cabeca[1]); if (dc < R + 75 * KK) erros.push(`q${f}: bola bate na cabeça do Ivou ${px(dc)}`); }
    if (cx.visivel && f < FIM_PUSH) { if (dentro(mi.centro, cx.r) || dentro(mi.cabeca, cx.r)) erros.push(`q${f}: Ivou dentro da caixa`); if (Math.abs(Math.max(mi.dedos[0][0], mi.dedos[1][0]) - cx.r.x) > 3) erros.push(`q${f}: mão longe da caixa`); }
    if (cx.visivel && f >= QUEDA0) { const r = { x: cx.c[0] - cx.r.w / 2, y: cx.c[1] - cx.r.h / 2, w: cx.r.w, h: cx.r.h }; for (const m of [mi, md]) for (const p of [m.cabeca, m.centro, ...m.dedos, ...m.pontasPe]) if (dentro(p, r)) { erros.push(`q${f}: caixa caindo em cima de ${m === mi ? "Ivou" : "Davi"}`); break; } }
    if (f === F_HIT) { const dd = Math.hypot(md.dedos[md.frente][0] - b!.p[0], md.dedos[md.frente][1] - b!.p[1]); if (Math.abs(dd - R * 0.9) > 4) erros.push(`soco não encosta na bola ${px(dd)}`); }
  }
  // 2b) pé de apoio não escorrega no empurrar (o pé mais baixo nos dois quadros fica parado)
  let escorrega = 0, piorQ = 0;
  for (let f = 1; f < FIM_PUSH; f++) { // o pé de apoio é o que menos anda; ele tem que ficar parado
    const a = medir(g, ivou(f - 1), f - 1), b = medir(g, ivou(f), f), dx = Math.min(...[0, 1].map((i) => Math.abs(b.tornozelos[i][0] - a.tornozelos[i][0])));
    if (dx > escorrega) { escorrega = dx; piorQ = f; }
  }
  console.log("ESCORREGA", escorrega.toFixed(2), piorQ);
  if (escorrega > 2.5) erros.push(`pé escorregando no empurrar ${escorrega.toFixed(1)} px (q${piorQ})`);
  // 3) sem a esquiva, a bola acertaria a cabeça (a esquiva tem motivo)
  const ce = cabecaEmPe(g), bv = bolaEm(g, F_BACK + T2)!; if (Math.hypot(bv.p[0] - ce[0], bv.p[1] - ce[1]) > R + 40) erros.push("a bola nem passaria perto da cabeça");
  g.fillStyle = "#fff"; g.fillRect(0, 0, CENA_W, CENA_H); texto(g, erros.length ? `${erros.length} erro(s)` : "revisão da cena: tudo ok", CENA_W / 2, 200, 50, erros.length ? "#d0201a" : "#2a8a3a");
  erros.slice(0, 40).forEach((e, i) => texto(g, e, CENA_W / 2, 280 + i * 38, 28, "#d0201a"));
  console.log("REVISAO_CENA", JSON.stringify(erros));
}, []);
