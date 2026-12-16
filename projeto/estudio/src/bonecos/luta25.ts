// LUTA FLUIDA NO BONECO 2.5D (pedido do dono, 13/12: "molas nos movimentos... tudo isso no 2.5D"). É o luta60.ts com esqueleto 3D:
//  1) vídeo a 60 quadros por segundo, tempo em q (30 por segundo, com casas decimais): use emQ(quadro).
//  2) ações emendadas com emTempo() e molas. O quadril sai antes, depois o peito, a cabeça, e a mão por último (coordenação).
//  3) golpe encosta de verdade: acertar25 anda com o lutador E leva a mão até a pele do outro, em metros. Ninguém atravessa ninguém.
//  4) pausa do golpe = câmera lenta (tempoGolpe), nunca quadro parado. Membro rápido deixa rastro no espaço 3D.
// Guia: projeto/pesquisas/Boneco 2.5D completo.md
import * as THREE from "three";
import type { Acao2, InfoDesenho } from "./acoesPlus";
import { METRO } from "./acoesPlus";
import { Arma, InfoArma, OpArma, desenharArma } from "./armas";
import { Luz2, RGB, colar, luzGolpe, marcarCentro, mistura, telaLimpa } from "./efeitosScifi";
import { acaoViva } from "./fluido";
import { curva } from "./luta60";
import { piscar } from "./movimento";
import type { Objeto } from "./objetos";
import { clamp, lerp } from "./papel";
import { telaEscala } from "./estilos25";
import { Canal, Corpo25, Extra25, Look25, M, MOLA, POSE0, Pose25, RAIO, Tela, Trecho, boneco25, esqueleto, naTela, sombra25, type SombraOp } from "./papel25";
import { infoDe, traduz } from "./ponte25";
import { NomeExpressao, Rosto, misturaRosto, resolveRosto } from "./rosto";

type G = CanvasRenderingContext2D; type P2 = [number, number]; type V = THREE.Vector3; export type Ponto3 = [number, number, number];
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const sino = (x: number) => { const t = clamp(x, 0, 1); return t * t * t * (t * (6 * t - 15) + 10); };
const inOut = (x: number) => x * x * (3 - 2 * x);

// ---- molas em qualquer fração de quadro --------------------------------------------------------------------------------------------------
/** quantos q cada canal sai ANTES: olhos, cabeça, quadril, peito; mãos e dedos por último */
const LIDERA: Partial<Record<Canal, number>> = { olhaX: 5.5, olhaY: 5.5, olho: 5, sobrSobe: 4.5, sobrDentro: 4.5, pisca: 2, cabGiro: 4, cabFrente: 3.6, cabLado: 3.6, giro: 3.6, x: 3.4, y: 3.2, z: 3.4, torcao: 3, frente: 2.8, lado: 2.8, lPunho: 1, rPunho: 1, lPalma: 1.4, rPalma: 1.4 };
/** trechos [de, até, valores, curva] -> pose com molas em qualquer q (60 quadros e câmera lenta continuam lisos) */
export const fluido25 = (trechos: Trecho[], dur: number, base: Partial<Pose25> = {}): ((q: number) => Pose25) => {
  const canais = Object.keys(POSE0) as Canal[], ordem = [...trechos].sort((a, b) => a[0] - b[0]), B = { ...POSE0, ...base }, N = Math.ceil(dur * 2) + 2, SUB = 4, x = { ...B }, v = { ...POSE0 }, out: Pose25[] = [];
  const alvo = {} as Record<Canal, (f: number) => number>;
  for (const c of canais) { const t = ordem.filter((k) => k[2][c] !== undefined); alvo[c] = (f) => { let r = B[c]; for (const [a, b, p, e] of t) { if (f < a) break; r = lerp(r, p[c]!, (e ?? inOut)(clamp((f - a) / Math.max(1e-6, b - a), 0, 1))); } return r; }; x[c] = alvo[c](0); v[c] = 0; }
  for (let n = 0; n < N; n++) {
    out.push({ ...x });
    for (let i = 0; i < SUB; i++) for (const c of canais) { const [hz, z] = MOLA[c] ?? [5.2, 0.62], w = 2 * Math.PI * hz, dt = 1 / 60 / SUB, a = alvo[c](n / 2 + i / SUB / 2 + (LIDERA[c] ?? 2)); v[c] += (w * w * (a - x[c]) - 2 * z * w * v[c]) * dt; x[c] += v[c] * dt; }
  }
  return (q) => { const u = clamp(q * 2, 0, N - 1.001), i = Math.floor(u), w = u - i, a = out[Math.max(0, i - 1)], b = out[i], c = out[i + 1], d = out[Math.min(N - 1, i + 2)], r = { ...b }; for (const k of canais) r[k] = b[k] + 0.5 * w * (c[k] - a[k] + w * (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k] + w * (3 * (b[k] - c[k]) + d[k] - a[k]))); return r; };
};
/** rosto que muda sem pulo: [[q, "determinado"], [q, "furioso", 1.1], ...] */
export const rostos = (lista: [number, NomeExpressao, number?][], passa = 5) => (q: number): Rosto => { let r = resolveRosto(lista[0][1], lista[0][2] ?? 1); for (const [t, n, k] of lista.slice(1)) { if (q <= t) break; r = misturaRosto(r, resolveRosto(n, k ?? 1), sino((q - t) / passa)); } return r; };

// ---- mãos em pontos do mundo ---------------------------------------------------------------------------------------------------------------
/** leva a mão i até o ponto `alvo` do mundo, com peso u. folga = quanto o pulso para antes (30 = punho encostado) */
export const maoEm25 = (P: Pose25, onde: Ponto3, an: Look25["anat"], i: 0 | 1, alvo: V, u: number, folga = 30): Pose25 => {
  if (u <= 0.001) return P; let Q = P; const s = i ? 1 : -1, ks = i ? (["rx", "ry", "rz"] as const) : (["lx", "ly", "lz"] as const);
  for (let n = 0; n < 3; n++) { const C = esqueleto(Q, onde, an), v = alvo.clone().sub(C.ombro[i]); v.setLength(Math.max(0.05, v.length() - folga * M)); Q = { ...Q, [ks[0]]: (v.dot(C.peito.X) * s) / M, [ks[1]]: v.dot(C.peito.Y) / M, [ks[2]]: v.dot(C.peito.Z) / M }; }
  const R = { ...P }; for (const k of ks) R[k] = lerp(P[k], Q[k], u); return R;
};
/** gira e desloca o esqueleto inteiro (queda, voo, cambalhota) */
export const giraCorpo = (C: Corpo25, ang: number, eixo: V, pivo: V, soma: V): Corpo25 => {
  if (!ang && !soma.lengthSq()) return C; const q = new THREE.Quaternion().setFromAxisAngle(eixo, ang), p = (v: V) => v.clone().sub(pivo).applyQuaternion(q).add(pivo).add(soma), B = (b: Corpo25["peito"]) => ({ o: p(b.o), X: b.X.clone().applyQuaternion(q), Y: b.Y.clone().applyQuaternion(q), Z: b.Z.clone().applyQuaternion(q) }), par = (a: [V, V]): [V, V] => [p(a[0]), p(a[1])];
  return { bacia: B(C.bacia), peito: B(C.peito), cabeca: B(C.cabeca), espinha: (h) => B(C.espinha(h)), ombro: par(C.ombro), cotovelo: par(C.cotovelo), punho: par(C.punho), mao: par(C.mao), quadril: par(C.quadril), joelho: par(C.joelho), torn: par(C.torn) };
};

// ---- o lutador ------------------------------------------------------------------------------------------------------------------------------
export type Mira = { i: 0 | 1; alvo: (q: number) => V; u: (q: number) => number; folga?: number };
export type Op25 = {
  id: string; look: Look25; acao: Acao2; q: number; /** metros no mundo (ou função do tempo: veja acertar25) */ x: number | ((q: number) => number); z?: number; chao: number; d: 1 | -1; seed?: number; vida?: number;
  /** graus a mais no giro (ficar meio de frente para a câmera) */ gira?: (q: number) => number; rosto?: (q: number) => Rosto; /** último ajuste da pose */ ajuste?: (P: Pose25, q: number) => Pose25;
  miras?: Mira[]; segura?: { l?: Objeto; r?: Objeto; corL?: string; corR?: string }; arma?: Arma; opArma?: OpArma; rastro?: number; corRastro?: string; /** altura extra em metros (voo) */ sobe?: (q: number) => number;
};
export type Estado25 = { P: Pose25; C: Corpo25; onde: Ponto3; punho: number; rot: number };
const mem = new Map<string, unknown>();
const lembra = <T,>(k: string, faz: () => T): T => { if (mem.has(k)) return mem.get(k) as T; const v = faz(); if (mem.size > 9000) mem.clear(); mem.set(k, v); return v; };
const xDe = (o: Op25, q: number) => (typeof o.x === "number" ? o.x : o.x(q));
const MAIS_ALTO: [keyof Corpo25, number][] = [["mao", 0.03], ["cotovelo", 0.05], ["joelho", 0.06], ["quadril", 0.12], ["ombro", 0.08], ["torn", 30 * M]];

/** pose, esqueleto e lugar do lutador em qualquer tempo (sem desenhar) */
export const estado25 = (o: Op25, q0 = o.q, semMira = false): Estado25 => {
  const q = Math.max(0, q0), viva = (t: number) => acaoViva(o.acao, t, { vida: o.vida ?? 1, seed: o.seed ?? 1, f: t }).acao.chaves[0], c = viva(q), tr = (k: typeof c) => traduz(k.pose!, k.corpo ?? {}, o.d, undefined, 20, 0), a = tr(c), b = tr(viva(q + 1.5)), h = tr(viva(q + 2.6));
  let P: Pose25 = { ...a.P, torcao: b.P.torcao, frente: b.P.frente, cabGiro: h.P.cabGiro, cabFrente: h.P.cabFrente, cabLado: h.P.cabLado, pisca: 0 };
  const g = o.gira?.(q) ?? 0; P.giro += g; P.peL += g; P.peR += g; P.cabGiro -= g * 0.6; if (o.ajuste) P = o.ajuste(P, q);
  const onde: Ponto3 = [xDe(o, q) + a.anda * o.d, o.chao + Math.max(0, a.sobeChao) + (o.sobe?.(q) ?? 0), o.z ?? 0], an = o.look.anat;
  if (!semMira) for (const m of o.miras ?? []) { const u = m.u(q); if (u > 0) P = maoEm25(P, onde, an, m.i, m.alvo(q), u, m.folga); }
  let C = esqueleto(P, onde, an); const co = c.corpo ?? {}, rot = co.rot ?? 0, deita = co.chao ?? 0;
  if (Math.abs(rot) > 0.5) C = giraCorpo(C, (-rot * o.d * Math.PI) / 180, V3(0, 0, 1), C.bacia.o.clone(), V3());
  let baixo = Math.min(C.cabeca.o.y - 0.9 * RAIO * M, C.peito.o.y - 0.13, C.bacia.o.y - 0.12); for (const [n, r] of MAIS_ALTO) for (const v of C[n] as [V, V]) baixo = Math.min(baixo, v.y - r);
  const sobe = lerp(Math.max(0, o.chao - baixo), o.chao - baixo, clamp(deita, 0, 1)); if (Math.abs(sobe) > 1e-4) C = giraCorpo(C, 0, V3(0, 0, 1), V3(), V3(0, sobe, 0));
  return { P, C, onde, punho: c.fx?.punho ?? 0, rot };
};
export type Qual = "mao0" | "mao1" | "pe0" | "pe1" | "centro" | "cabeca" | "peito";
/** ponto do corpo em outro momento, em metros. mao0/pe0 = os da pose antiga "L" (o luta.ts bate de jab com mao0 e de direto com mao1) */
export const pontoEm25 = (o: Op25, q: number, qual: Qual, semMira = false): V => {
  const C = lembra(`${o.id}|${semMira}|${q.toFixed(3)}`, () => estado25(o, q, semMira).C), i = (n: string) => ((n.endsWith("0") ? 0 : 1) ^ (o.d > 0 ? 0 : 1)) as 0 | 1;
  return qual === "centro" ? C.bacia.o : qual === "cabeca" ? C.cabeca.o : qual === "peito" ? C.peito.o : qual.startsWith("mao") ? C.mao[i(qual)] : C.torn[i(qual)];
};
/** a pele do corpo na altura y, do lado de onde vem o golpe (d = direção de quem bate) */
export const pele25 = (o: Op25, q: number, y: number, d: 1 | -1): V => {
  const C = lembra(`${o.id}|true|${q.toFixed(3)}`, () => estado25(o, q, true).C), cab = C.cabeca.o; if (y > cab.y - 0.12) return V3(cab.x - d * 0.135, clamp(y, cab.y - 0.1, cab.y + 0.06), cab.z);
  let m = C.espinha(20).o, e = 9; for (let h = 20; h <= 235; h += 12) { const v = C.espinha(h).o, k = Math.abs(v.y - y); if (k < e) { e = k; m = v; } } return V3(m.x - d * 0.1, m.y, m.z);
};
export type Acerto25 = { f: number; com: "mao0" | "mao1" | "pe0" | "pe1"; de?: "a" | "b"; fixo?: boolean; /** altura do alvo em metros acima do chão (senão, a altura do golpe) */ alto?: number };
/** DISTÂNCIA CERTA em metros: A anda até a mão ou o pé encostar, e a mão gruda na pele do outro no instante do golpe.
 *  Devolve o x de A, as miras das mãos dos dois e o ponto e o tempo de cada contato */
export const acertar25 = (a: Op25, b: Op25, golpes: Acerto25[]): { x: (q: number) => number; hits: { f: number; p: V }[]; mirasA: Mira[]; mirasB: Mira[] } => lembra(`${a.id}|acertar25`, () => {
  const A = { ...a, id: a.id + "~m", miras: [] }, B = { ...b, id: b.id + "~m", miras: [] }, x0 = xDe(a, 0), ds: [number, number][] = [[0, 0]], hits: { f: number; p: V }[] = [], bruto: { h: Acerto25; f: number; y: number }[] = [], dA = a.d;
  for (const h of golpes) {
    const [Q, v] = h.de === "b" ? [B, A] : [A, B]; let f = h.f, m = -1e9; if (!h.fixo) for (let t = h.f - 2; t <= h.f + 4; t += 0.5) { const e = Q.d * (pontoEm25(Q, t, h.com).x - pontoEm25(Q, t, "centro").x); if (e > m) { m = e; f = t; } }
    const p = pontoEm25(Q, f, h.com), y = h.alto !== undefined ? a.chao + h.alto : p.y, s = pele25(v, f, y, Q.d), folga = h.com.startsWith("pe") ? 0.07 : 0.05, falta = s.x - Q.d * folga - p.x;
    ds.push([f, h.de === "b" ? -falta : falta]); bruto.push({ h, f, y: s.y });
  }
  const fim = Math.max(...golpes.map((h) => h.f)) + 40, falta: number[] = []; for (let t = 0; t <= fim; t++) { const e = Math.min(...(["centro", "peito"] as const).map((n) => dA * (pontoEm25(B, t, n).x - pontoEm25(A, t, n).x - curva(t, ds)))); falta.push(Math.max(0, 0.44 - e)); }
  const larga = falta.map((_, i) => Math.max(...falta.slice(Math.max(0, i - 4), i + 5))), lisa = larga.map((_, i) => { let s = 0, w = 0; for (let j = -4; j <= 4; j++) { const v = larga[clamp(i + j, 0, larga.length - 1)], p = 5 - Math.abs(j); s += v * p; w += p; } return s / w; });
  const recuo = (q: number) => { const i = clamp(Math.floor(q), 0, lisa.length - 2), u = clamp(q - i, 0, 1); return lerp(lisa[i], lisa[i + 1], u); }, x = (q: number) => x0 + curva(q, ds) - dA * recuo(q);
  // a mão gruda na pele do outro perto do contato (chega com o golpe, fica um instante e solta)
  const A2: Op25 = { ...A, id: a.id + "~n", x }, mirasA: Mira[] = [], mirasB: Mira[] = [];
  for (const { h, f, y } of bruto) { const deB = h.de === "b", v = deB ? A2 : B, Q = deB ? B : A2, alvo = (q: number) => { const s = pele25(v, f, y, Q.d), k = pele25(v, q, y, Q.d); return q < f ? s : k.x * Q.d > s.x * Q.d + 0.16 ? s.setX(s.x + Q.d * 0.16) : k; }; hits.push({ f, p: pele25(v, f, y, Q.d) });
    if (h.com.startsWith("mao")) (deB ? mirasB : mirasA).push({ i: ((h.com === "mao0" ? 0 : 1) ^ (Q.d > 0 ? 0 : 1)) as 0 | 1, alvo, u: (q) => (q < f ? sino((q - f + 3) / 3) : 1 - sino((q - f - 1) / 5)), folga: 46 }); }
  return { x, hits, mirasA, mirasB };
});

/** posições dos últimos n q de um ponto do corpo, para rastro e para prender poder */
export const caminho25 = (o: Op25, q: number, n: number, qual: Qual, passo = 0.5): V[] => { const r: V[] = []; for (let i = Math.max(0, Math.ceil((q - n) / passo)); i * passo < q - 0.01; i++) r.push(pontoEm25(o, i * passo, qual)); r.push(pontoEm25(o, q, qual)); return r; };
export const fita = (g: G, pts: P2[], larg: (u: number) => number) => { const A: P2[] = [], B: P2[] = []; pts.forEach((p, j) => { const a = pts[Math.max(0, j - 1)], b = pts[Math.min(pts.length - 1, j + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, e = larg(j / (pts.length - 1)) / 2, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l; A.push([p[0] + nx * e, p[1] + ny * e]); B.push([p[0] - nx * e, p[1] - ny * e]); }); g.beginPath(); [...A, ...B.reverse()].forEach((p, j) => (j ? g.lineTo(...p) : g.moveTo(...p))); g.closePath(); g.fill(); };

export type Info25 = InfoDesenho & { C: Corpo25; P: Pose25; tela: Tela; /** px por metro */ pm: number; /** escala do boneco 2D equivalente (para efeitos da biblioteca) */ k: number; lamina?: InfoArma; camada?: HTMLCanvasElement };
/** desenha o lutador vivo: sombra, rastro dos membros rápidos, corpo com roupa, objeto ou arma, e a luz do cenário e dos golpes */
export const lutador25 = (g: G, o: Op25, tela0: Tela, ex: Extra25 & { amb?: RGB; luzes?: Luz2[]; soCamada?: boolean; semSombra?: boolean; sombra?: SombraOp } = {}): Info25 => {
  const { P, C, onde, punho, rot } = estado25(o), tela = telaEscala(tela0, [onde[0], o.chao, onde[2]], o.look.anat?.escala ?? 1), c = naTela(tela, C.bacia.o), pm = c.k / M, k = pm / METRO, lado = V3().setFromMatrixColumn(tela.cam.matrixWorld, 0).x >= 0 ? 1 : -1, chao = naTela(tela, V3(onde[0], o.chao, onde[2]));
  const i0 = infoDe(C, tela, o.d, [chao.x, chao.y]), info: Info25 = { ...i0, d: (o.d * lado) as 1 | -1, fx: { punho }, q: o.q, C, P, tela, pm, k } as Info25;
  if (!ex.semSombra) sombra25(g, C, tela, o.chao, ex.sombra);
  if ((o.rastro ?? 1) > 0 && !ex.soCamada) for (const [n, cor, larg] of [["mao0", o.look.skin, 62], ["mao1", o.look.skin, 62], ["pe0", o.look.shoes, 66], ["pe1", o.look.shoes, 66]] as [Qual, string, number][]) { // rastro no espaço: some sozinho quando o membro anda devagar
    if (o.arma && n.startsWith("mao")) continue; const v = caminho25(o, o.q, 3, n, 0.25), L = v.reduce((s, p, j) => (j ? s + p.distanceTo(v[j - 1]) : 0), 0), f = clamp((L - 0.28) / 0.55, 0, 1) * (o.rastro ?? 1); if (f <= 0 || v.length < 4) continue;
    const pts = v.map((p): P2 => { const q = naTela(tela, p); return [q.x, q.y]; }); g.save(); for (const [w, co, al] of [[1, o.corRastro ?? mistura(cor, "#ffffff", 0.35), 0.5], [0.45, "#ffffff", 0.55]] as [number, string, number][]) { g.globalAlpha = al * f; g.fillStyle = co; fita(g, pts, (u) => larg * c.k * w * u ** 0.7); } g.restore();
  }
  const h = telaLimpa(g.canvas.width, g.canvas.height, "l25-" + o.id); h.setTransform(g.getTransform());
  const vel = (pontoEm25(o, o.q, "cabeca").x - pontoEm25(o, Math.max(0, o.q - 1.5), "cabeca").x) * o.d;
  boneco25(h, o.look, P, C, tela, { fase: o.q / 30, pisca: piscar(o.q, (o.seed ?? 1) * 7), balanco: clamp(-vel * 9 * o.d * lado + 0.1 * Math.sin(o.q * 0.13 + (o.seed ?? 1)), -1, 1), face: o.rosto?.(o.q), segura: o.segura, ...ex });
  if (o.arma) info.lamina = desenharArma(h, o.arma, info, k, { f: o.q, pele: o.look.skin, ...o.opArma });
  const T = g.getTransform(), m = T.transformPoint(new DOMPoint(c.x, c.y)); marcarCentro(h.canvas, [m.x, m.y]); void rot;
  const pronto = ex.amb || ex.luzes?.length ? luzGolpe(h.canvas, ex.amb ?? [1, 1, 1], ex.luzes ?? [], { fio: clamp(9 * k, 3, 12) }) : h.canvas;
  if (ex.soCamada) info.camada = pronto; else colar(g, pronto); return info;
};
/** vários no mesmo quadro: quem está mais longe da câmera é desenhado antes */
export const emOrdem25 = <T extends { o: Op25 }>(tela: Tela, l: T[]) => [...l].sort((a, b) => naTela(tela, pontoEm25(b.o, b.o.q, "centro")).d - naTela(tela, pontoEm25(a.o, a.o.q, "centro")).d);
