// VÍDEO DE TESTE DA LUTA (20 s, 1080×1920): Ivou x Davi num campo ao entardecer, montado como PARTITURA de luta.
// Cada item = quem, ação e quadro de início no "tempo de luta" T. O hit-stop é GLOBAL: um golpe congela os dois
// lutadores (a câmera, o tremor e as partículas continuam no quadro real). Estrutura: abertura (aberto) -> troca
// (investida/bloqueio, direto/bloqueio, chute/esquiva) -> golpe pesado (gancho, quadro de impacto, lançado) ->
// respiro -> power-up -> feixe x escudo -> habilidade nova (Estalo Estelar) -> choque final (finalização) -> silêncio.
// O estrago fica no chão (marca do feixe, cratera do choque). `LutaTesteRevisao` confere a cena inteira.
import React, { useEffect, useMemo, useRef } from "react";
import { continueRender, delayRender, useCurrentFrame } from "remotion";
import { IVOU } from "../videos/ivou5/cast";
import { DAVI_SEM_LIMITE } from "../videos/davi9/cast";
import { PaperLook } from "../videos/microondas/paper";
import { Acao2, METRO, desenharAcao, quadroAcao, InfoDesenho } from "./acoesPlus";
import * as L from "./luta";
import { Arma } from "./armas";
import { celulaLuta } from "./FolhaLuta";
import { explosao, cratera, linhasFoco, quadroImpactoAnime, TipoImpacto, bolhaCavitacao } from "./efeitosLuta";
import { aplicarCam, tremorLuta, camDupla, Cam } from "./cameraLuta";
import { sorteio } from "./efeitos2d";
import { clamp, lerp } from "./papel";
import { E } from "./movimento";
import { NomeExpressao } from "./rosto";

type G = CanvasRenderingContext2D;
export const LUTA_V_W = 1080, LUTA_V_H = 1920, LUTA_V_FRAMES = 600;
const K = 0.4, CHAO = 1500, PX = METRO * K, X0 = 540; // mundo: 1 m = PX px; x = X0 + m·PX
const mx = (m: number) => X0 + m * PX;

// ---- partitura ------------------------------------------------------------------------------------------------------------
type Item = { quem: 0 | 1; a: Acao2; t0: number; arma?: Arma; mao?: 0 | 1; rosto?: NomeExpressao; rotulo?: string; erra?: boolean };
const CORES = ["#ffcf3a", "#5ee6ff"] as const;
const LOOKS: PaperLook[] = [IVOU, DAVI_SEM_LIMITE];
const D: (1 | -1)[] = [1, -1];
const INICIO = [-1.5, 1.6]; // metros
const P = (quem: 0 | 1, a: Acao2, t0: number, x: Partial<Item> = {}): Item => ({ quem, a: x.erra ? L.errando(a) : L.semPausa(a), t0, ...x });
export const PARTITURA: Item[] = [
  P(0, L.investida(), 40, { rosto: "furioso", rotulo: "investida" }), P(1, L.bloqueio({ chega: 6, forca: "pesado" }), 43, { rosto: "esforco" }),
  P(1, L.direto(), 76, { rosto: "raiva", rotulo: "direto e bloqueio" }), P(0, L.bloqueio({ chega: 6, forca: "medio" }), 77, { rosto: "esforco" }),
  P(0, L.chuteGiratorio(), 106, { rosto: "raiva", rotulo: "chute... e esquiva", erra: true }), P(1, L.esquivaBaixo({ segura: 7 }), 110, { rosto: "serio" }),
  P(1, L.uppercut({ avanco: 0.35 }), 128, { rosto: "furioso", rotulo: "gancho de baixo!" }), P(0, L.lancado({ dist: 2.0 }), 138, { rosto: "tonto" }),
  P(0, L.powerUp(), 222, { rosto: "gritando", rotulo: "power-up" }),
  P(1, L.disparoFeixe({ segura: 30 }), 284, { rosto: "gritando", rotulo: "feixe x escudo" }), P(0, L.bloqueioEscudo({ chega: 292 - 284, forca: "pesado" }), 284, { arma: "escudoHex", mao: 0, rosto: "esforco" }),
  P(0, L.estaloEstelar(), 340, { rosto: "convencido", rotulo: "habilidade nova: Estalo Estelar" }),
  P(1, L.reacaoMedia(), 340 + 15 + L.ESTALO.cresce, { rosto: "tonto" }),
  // choque final: as duas investidas param no contato (quadro 9) e viram a reação de empurrão (os punhos se encontram no meio)
  P(0, L.emSequencia("choqueFinal", [{ ...L.investida({ dist: 1.23 }), dur: 10 }, L.reacaoMedia()]), 400, { rosto: "gritando", rotulo: "choque final" }),
  P(1, L.emSequencia("choqueFinal", [{ ...L.investida({ dist: 1.23 }), dur: 10 }, L.reacaoMedia()]), 400, { rosto: "gritando" }),
];
/** golpes que acertam (para hit-stop, tremor e quadro de impacto): [T do contato, força, direção, quem bate] */
type Golpe = { T: number; forca: L.Forca; dir: number; quem: 0 | 1; impacto?: TipoImpacto[] };
const GOLPES: Golpe[] = [
  { T: 49, forca: "pesado", dir: 1, quem: 0 },
  { T: 83, forca: "medio", dir: -1, quem: 1 },
  { T: 138, forca: "pesado", dir: -1, quem: 1, impacto: ["inverter"] },
  { T: 238, forca: "medio", dir: 1, quem: 0 }, // estouro do power-up
  { T: 292, forca: "medio", dir: -1, quem: 1 }, // feixe chega no escudo
  { T: 363, forca: "medio", dir: 1, quem: 0 }, // a bolha colapsa
  { T: 409, forca: "final", dir: 1, quem: 0, impacto: ["inverter", "silhueta", "inverter"] },
];
// quadros reais <-> tempo de luta (cada golpe congela FORCA.hitstop quadros)
const PAUSAS = (() => { let soma = 0; return GOLPES.map((g) => { const r = { f: g.T + soma, dur: L.FORCA[g.forca].hitstop }; soma += r.dur; return r; }); })();
export const tempoLuta = (f: number) => { let t = f; for (const p of PAUSAS) if (f > p.f) t -= Math.min(f - p.f, p.dur); return t; };
const realDe = (T: number) => { let f = T; for (let i = 0; i < GOLPES.length; i++) if (T > GOLPES[i].T) f += PAUSAS[i].dur; return f; };

/** onde está cada lutador no tempo T: ação atual (ou guarda), quadro local e x base (soma dos deslocamentos anteriores) */
const estado = (quem: 0 | 1, T: number) => {
  const itens = PARTITURA.filter((i) => i.quem === quem).sort((a, b) => a.t0 - b.t0);
  let x = INICIO[quem] * METRO, atual: Item | null = null;
  for (const it of itens) {
    if (T < it.t0) break;
    if (T < it.t0 + it.a.dur) { atual = it; break; }
    x += D[quem] * quadroAcao(it.a, it.a.dur).corpo.x;
  }
  return atual ? { it: atual, f: T - atual.t0, x } : { it: { quem, a: L.guarda(), t0: 0, rosto: "determinado" as NomeExpressao }, f: T, x };
};

// ---- cenário (3 camadas de fundo com perspectiva atmosférica; o fundo escurece no clímax) -----------------------------------
const fundo = (g: G, cam: Cam, T: number) => {
  const clima = clamp((T - 395) / 10, 0, 1) * (1 - clamp((T - 470) / 30, 0, 1)); // escurece no choque final
  const ceu = g.createLinearGradient(0, 0, 0, LUTA_V_H);
  ceu.addColorStop(0, `rgb(${lerp(38, 18, clima)},${lerp(40, 14, clima)},${lerp(92, 40, clima)})`); ceu.addColorStop(0.55, `rgb(${lerp(226, 90, clima)},${lerp(120, 50, clima)},${lerp(92, 60, clima)})`); ceu.addColorStop(1, "#f6c98a");
  g.fillStyle = ceu; g.fillRect(0, 0, LUTA_V_W, LUTA_V_H);
  // sol
  g.save(); g.globalAlpha = 0.85 * (1 - clima); g.fillStyle = "#ffe1a0"; g.beginPath(); g.arc(760 - cam.x * 0.03, 760, 120, 0, Math.PI * 2); g.fill(); g.restore();
  // camadas: longe (morros claros e azulados) -> perto (cidade escura); cada uma anda menos que a câmera (parallax)
  const camadas: [number, number, string, number][] = [[0.15, 1040, "#b98ea0", 90], [0.3, 1120, "#7d6283", 150], [0.55, 1210, "#4c3d5e", 230]];
  camadas.forEach(([par, base, cor, alt], i) => {
    g.fillStyle = cor; g.beginPath(); g.moveTo(-20, LUTA_V_H);
    for (let x = -20; x <= LUTA_V_W + 40; x += 40) {
      const wx = x + (cam.x - X0) * par, seed = i * 100;
      const h = i < 2 ? alt * (0.5 + 0.5 * Math.sin(wx * 0.004 + i) * Math.sin(wx * 0.0017 + i * 2)) : alt * (0.4 + 0.6 * sorteio(seed, Math.floor(wx / 60)));
      g.lineTo(x, base - h + (cam.y - 1300) * par * 0.3);
    }
    g.lineTo(LUTA_V_W + 40, LUTA_V_H); g.closePath(); g.fill();
  });
  if (clima > 0) { g.fillStyle = `rgba(20,10,30,${0.35 * clima})`; g.fillRect(0, 0, LUTA_V_W, LUTA_V_H); }
};
const chao = (g: G) => {
  g.fillStyle = "#a27b5c"; g.fillRect(-3000, CHAO, 7000, 1400);
  g.fillStyle = "#8c684c"; g.fillRect(-3000, CHAO, 7000, 14);
  g.strokeStyle = "rgba(60,40,30,0.25)"; g.lineWidth = 4; for (let i = -40; i < 60; i++) { g.beginPath(); g.moveTo(mx(i * 0.5), CHAO + 20); g.lineTo(mx(i * 0.5) + (i - 10) * 30, CHAO + 700); g.stroke(); }
};

// ---- câmera ---------------------------------------------------------------------------------------------------------------
type Foco = { t0: number; t1: number; quem?: 0 | 1 | "meio"; s: number; rot?: number; dy?: number };
const FOCOS: Foco[] = [
  { t0: 0, t1: 38, quem: "meio", s: 0.95 },                     // aberto: mostra os dois e onde estão
  { t0: 131, t1: 139, quem: 1, s: 1.55, rot: 7, dy: -60 },      // crash zoom no gancho, holandês (depois segue o voo)
  { t0: 222, t1: 276, quem: 0, s: 1.45, rot: -5, dy: -120 },    // contra-plongée do power-up
  { t0: 338, t1: 356, quem: 0, s: 1.6, dy: -170 },              // inserto na mão do estalo
  { t0: 470, t1: 560, quem: "meio", s: 0.95 },                  // afasta no silêncio do fim
];
/** close de um lutador só (o outro pode sair do quadro de propósito): peso do plano solo no tempo T */
const soloDe = (T: number): { quem: 0 | 1; w: number } | null => {
  for (const fo of FOCOS) if ((fo.quem === 0 || fo.quem === 1) && T >= fo.t0 - 1 && T <= fo.t1 + 11) return { quem: fo.quem, w: 1 };
  return null;
};
const camera = (T: number, xs: [number, number]): Cam => {
  const base = camDupla([xs[0], CHAO], [xs[1], CHAO], LUTA_V_W, { margem: 640, sMin: 0.7, sMax: 1.25 });
  let cam: Cam = { x: base.x, y: CHAO - 330 / base.s - 120, s: base.s, rot: 0 };
  for (const fo of FOCOS) {
    const ent = fo.t0 === 0 ? 1 : E.outCubic(clamp((T - fo.t0) / 5, 0, 1)), sai = 1 - E.inOut(clamp((T - fo.t1) / 10, 0, 1)), w = T < fo.t0 ? 0 : Math.min(ent, sai);
    if (w <= 0) continue;
    const alvoX = fo.quem === "meio" || fo.quem === undefined ? (xs[0] + xs[1]) / 2 : xs[fo.quem];
    const alvo: Cam = { x: alvoX, y: CHAO - 330 / fo.s - 120 + (fo.dy ?? 0), s: fo.s, rot: fo.rot ?? 0 };
    cam = { x: lerp(cam.x, alvo.x, w), y: lerp(cam.y, alvo.y, w), s: lerp(cam.s, alvo.s, w), rot: lerp(cam.rot ?? 0, alvo.rot ?? 0, w) };
  }
  return cam;
};

// ---- desenho do quadro ------------------------------------------------------------------------------------------------------
const texto = (g: G, s: string, x: number, y: number, t: number, c = "#fff", a: CanvasTextAlign = "center") => { g.font = `800 ${t}px "Trebuchet MS", sans-serif`; g.textAlign = a; g.lineWidth = t * 0.16; g.strokeStyle = "rgba(20,12,30,0.85)"; g.strokeText(s, x, y); g.fillStyle = c; g.fillText(s, x, y); };
const posicoes = (T: number): [number, number] => [0, 1].map((q) => { const e = estado(q as 0 | 1, T); return mx(0) + (e.x + D[q] * quadroAcao(e.it.a, e.f, D[q]).corpo.x * D[q]) * K; }) as [number, number];
export type ErroCena = string;

export const desenharLuta = (g: G, f: number, revisar?: ErroCena[]) => {
  const T = tempoLuta(f), xs = posicoes(T), cam = camera(T, xs);
  const imp = GOLPES.map((gp, i) => ({ f: PAUSAS[i].f, forca: L.FORCA[gp.forca].trauma, dir: gp.dir }));
  const [tx, ty, tr] = tremorLuta(f, imp);
  g.save(); fundo(g, cam, T); g.restore();
  g.save(); aplicarCam(g, LUTA_V_W, LUTA_V_H, cam, { dx: tx, dy: ty, rot: tr });
  chao(g);
  // estrago que fica: marca do feixe no chão (depois de 322) e cratera do choque final
  const xsEm = (TT: number) => posicoes(TT);
  if (T >= 322) { const xe = xsEm(300)[0]; cratera(g, xe + 70, CHAO, 120, 1, 9); }
  const choque = (xsEm(409)[0] + xsEm(409)[1]) / 2;
  if (T >= 410) cratera(g, choque, CHAO, 330, clamp((T - 410) / 4, 0, 1), 4);
  // linhas de foco no power-up e no choque final (atrás dos lutadores)
  if (T > 236 && T < 262) linhasFoco(g, xs[0], CHAO - 420, 1600, 0.6 * (1 - clamp((T - 250) / 12, 0, 1)), f, { cor: "rgba(255,240,200,0.55)", vazio: 300, n: 40 });
  if (T > 403 && T < 410) linhasFoco(g, choque, CHAO - 300, 1700, 0.6, f, { cor: "rgba(255,255,255,0.5)", vazio: 260, n: 40 });
  // lutadores: quem está atacando fica na frente
  const ordem: (0 | 1)[] = [0, 1];
  const est = ordem.map((q) => estado(q, T));
  const infos: (InfoDesenho | null)[] = [null, null];
  const desenha = (q: 0 | 1) => {
    const e = est[q], it = e.it, alvoX = xs[1 - q];
    // feixe: da palma (~0,8 m à frente do corpo) até o escudo (~0,3 m à frente do outro); bolha: no peito do outro
    const dist = Math.abs(alvoX - xs[q]), alcance = it.a.nome === "disparoFeixe" ? dist - 1.1 * PX : it.a.nome === "estaloEstelar" ? (dist - 0.85 * PX) / 0.7 : 600;
    const r = celulaLuta(g, LOOKS[q], { nome: it.a.nome, a: () => it.a, arma: it.arma, mao: it.mao, rosto: it.rosto, cor: CORES[q], golpe: !it.erra }, it.a, e.f, mx(0) + e.x * K, CHAO, K, alcance, D[q]);
    infos[q] = r.info;
  };
  const atacando = (q: 0 | 1) => ["investida", "choqueFinal", "direto", "uppercut", "chuteGiratorio", "disparoFeixe", "estaloEstelar"].includes(est[q].it.a.nome);
  (atacando(1) && !atacando(0) ? [0, 1] : [1, 0]).forEach((q) => desenha(q as 0 | 1));
  // explosões: pequena quando o feixe acaba no escudo, enorme no choque final
  const xe = xsEm(318)[0];
  explosao(g, xe + 0.75 * PX, CHAO - 0.95 * PX, T - 318, 120, { tamanho: "pequena", seed: 3, chao: CHAO }); // no escudo, à frente do rosto
  explosao(g, choque, CHAO - 300, f - PAUSAS[6].f - GOLPES[6].impacto!.length, 360, { tamanho: "enorme", seed: 11, chao: CHAO, cor: "#ff7a2a" });
  // bolha do estalo (desenhada pela célula do Ivou) + clarão já está na bolha; reação do Davi vem pela partitura
  g.restore();
  // quadro de impacto (tela toda, 1-3 q)
  GOLPES.forEach((gp, i) => { if (!gp.impacto) return; const t = f - PAUSAS[i].f; if (t >= 0 && t < gp.impacto.length) quadroImpactoAnime(g, LUTA_V_W, LUTA_V_H, gp.impacto[t], [LUTA_V_W / 2, LUTA_V_H * 0.55], f, i); });
  // rótulos (fora da câmera: não tremem), entre 10% e 62% da altura
  const atual = PARTITURA.filter((it) => it.rotulo && T >= it.t0 && T < it.t0 + Math.max(36, Math.min(it.a.dur, 60))).pop();
  if (atual) texto(g, atual.rotulo!, LUTA_V_W / 2, 300, 62, "#fff8e6");
  if (T < 36) { texto(g, "Teste de luta", LUTA_V_W / 2, 300, 74, "#fff8e6"); texto(g, "Ivou x Davi", LUTA_V_W / 2, 390, 52, "#ffd98a"); }
  if (T >= 480) texto(g, "E aí, quem levou essa?", LUTA_V_W / 2, 320, 64, "#fff8e6");
  g.save(); g.globalAlpha = 0.35; g.font = '700 30px "Trebuchet MS", sans-serif'; g.textAlign = "right"; g.fillStyle = "#fff"; g.fillText("@Rickidiculo", LUTA_V_W - 40, 230); g.restore();
  // ---- revisão do quadro ----
  if (revisar) {
    const tela = (p: [number, number]): [number, number] => { const m = g.getTransform(); void m; const c = Math.cos(((cam.rot ?? 0) * Math.PI) / 180), s = Math.sin(((cam.rot ?? 0) * Math.PI) / 180); const x = (p[0] - cam.x) * cam.s, y = (p[1] - cam.y) * cam.s; return [LUTA_V_W / 2 + x * c - y * s, LUTA_V_H / 2 + x * s + y * c]; };
    const solo = soloDe(T);
    infos.forEach((inf, q) => {
      if (!inf || (solo && solo.quem !== q)) return; // plano solo: o outro sai do quadro de propósito
      for (const p of [inf.cabeca, inf.pes, inf.maos[0], inf.maos[1]]) { const [sx, sy] = tela(p); if (sx < 10 || sx > LUTA_V_W - 10 || sy < 120 || sy > LUTA_V_H - 10) { revisar.push(`T${T} ${q ? "Davi" : "Ivou"} cortado na tela (${sx | 0}, ${sy | 0})`); break; } }
      const [, cy] = tela(inf.cabeca); if (cy < 420 && T >= 0) revisar.push(`T${T} cabeça de ${q ? "Davi" : "Ivou"} embaixo da legenda (${cy | 0})`);
    });
    if (Math.abs(xs[0] - xs[1]) < 0.42 * PX && T < 470) revisar.push(`T${T} lutadores um dentro do outro (${((xs[1] - xs[0]) / PX).toFixed(2)} m)`);
  }
};

// ---- revisão dos golpes: no quadro de contato, o ponto do golpe tem de estar dentro do corpo do outro --------------------------
export const revisarGolpes = (g: G): string[] => {
  const out: string[] = [];
  for (const it of PARTITURA) {
    const c = L.quadroContato(it.a); if (!c || it.erra || it.a.nome === "powerUp" || it.a.nome === "disparoFeixe") continue;
    const T = it.t0 + c, q = it.quem, o = (1 - q) as 0 | 1, xs = posicoes(T), eo = estado(o, T);
    const ea = estado(q, T);
    const ia = desenharAcao(g, LOOKS[q], { acao: it.a, f: ea.f, x: mx(0) + ea.x * K, chao: CHAO, k: K, d: D[q], sombra: false });
    const io = desenharAcao(g, LOOKS[o], { acao: eo.it.a, f: eo.f, x: mx(0) + eo.x * K, chao: CHAO, k: K, d: D[o], sombra: false });
    const pe = (it.a.eventos ?? []).find((e) => e.tipo === "impacto")?.onde === "pe", pt = pe ? ia.pontasPe[ia.frentePe] : ia.dedos[ia.frente];
    if (it.a.nome === "choqueFinal") { // os dois punhos se encontram no meio
      const po = io.dedos[io.frente], dd = Math.hypot(pt[0] - po[0], pt[1] - po[1]) / PX;
      if (q === 0 && dd > 0.2) out.push(`choque final: punhos a ${dd.toFixed(2)} m um do outro`);
      continue;
    }
    const dx = Math.abs(pt[0] - xs[o]) / PX, topo = io.cabeca[1] - 0.12 * PX, joelho = CHAO - 0.5 * PX;
    if (dx > 0.32) out.push(`${it.a.nome} (T${T}): golpe ${((pt[0] - xs[o]) * D[q] / PX).toFixed(2)} m do corpo do outro`);
    if (pt[1] < topo || pt[1] > joelho) out.push(`${it.a.nome} (T${T}): golpe fora da altura do corpo`);
    void eo;
  }
  return out;
};

const useCanvas = (w: number, h: number, draw: (g: G) => void, deps: unknown[]) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const handle = useMemo(() => delayRender("lutaV"), deps); // eslint-disable-line
  useEffect(() => { const g = ref.current!.getContext("2d")!; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h); draw(g); continueRender(handle); }, [handle]); // eslint-disable-line
  return <canvas ref={ref} width={w} height={h} />;
};
export const LutaTeste: React.FC = () => { const f = useCurrentFrame(); return useCanvas(LUTA_V_W, LUTA_V_H, (g) => desenharLuta(g, f), [f]); };
/** revisão: percorre a cena inteira (a cada 2 quadros) e os contatos; escreve REVISAO_LUTA_CENA no console */
export const LutaTesteRevisao: React.FC = () => useCanvas(LUTA_V_W, LUTA_V_H, (g) => {
  const erros: string[] = [];
  for (let f = 0; f < LUTA_V_FRAMES; f += 2) { g.setTransform(1, 0, 0, 1, 0, 0); desenharLuta(g, f, erros); }
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, LUTA_V_W, LUTA_V_H);
  erros.push(...revisarGolpes(g));
  g.fillStyle = "#222"; g.fillRect(0, 0, LUTA_V_W, LUTA_V_H);
  texto(g, erros.length ? `${erros.length} erro(s)` : "cena ok", LUTA_V_W / 2, 400, 60);
  erros.slice(0, 30).forEach((e, i) => { g.font = "24px sans-serif"; g.fillStyle = "#fff"; g.textAlign = "left"; g.fillText(e, 30, 500 + i * 36); });
  console.log("REVISAO_LUTA_CENA", JSON.stringify(erros.slice(0, 60)), erros.length);
  void realDe;
}, []);
