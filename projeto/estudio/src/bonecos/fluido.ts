// MOVIMENTO FLUIDO: tira a cara de "boneco parado que só reage". Três camadas por cima de qualquer ação:
//  1) molas por parte do corpo: o tronco puxa, o braço vem depois, o antebraço e a cabeça por último, e todos passam um
//     pouco do ponto e voltam (follow-through). Cada parte tem a própria rapidez, então nada chega junto.
//  2) vida de luta: respirar com o corpo todo e trocar o peso de perna, sempre (parado nunca é congelado).
//  3) coluna que curva (`entortar`): o tronco do boneco é uma peça dura; aqui o desenho pronto é curvado em C, com o
//     alto do corpo ficando para trás quando o movimento é rápido.
// Tudo é função do número do quadro (o Remotion renderiza fora de ordem).
import { Acao2, Corpo, quadroAcao } from "./acoesPlus";
import { Mola, Pose, hash, mola } from "./movimento";
import { clamp } from "./papel";

type Canal = { m: Mola; atr: number };
const TRONCO: Canal = { m: { f: 6.5, z: 0.5, r: 0 }, atr: 0 }, PERNA: Canal = { m: { f: 8, z: 0.75, r: 0 }, atr: 0 };
const OMBRO: Canal = { m: { f: 7, z: 0.52, r: 0.5 }, atr: 0 }, ANTEBRACO: Canal = { m: { f: 6, z: 0.42, r: 0.3 }, atr: 1 };
const CABECA: Canal = { m: { f: 4.2, z: 0.42, r: 0 }, atr: 1 }, LUGAR: Canal = { m: { f: 7, z: 0.85, r: 0 }, atr: 0 }, BORRACHA: Canal = { m: { f: 6, z: 0.3, r: 1 }, atr: 0 };
const NUM: Partial<Record<keyof Pose, Canal>> = { lean: TRONCO, lift: TRONCO, turn: TRONCO, headTilt: CABECA, headPitch: CABECA };
const PAR: Partial<Record<keyof Pose, [Canal, Canal]>> = { fwdL: [OMBRO, ANTEBRACO], fwdR: [OMBRO, ANTEBRACO], armL: [OMBRO, ANTEBRACO], armR: [OMBRO, ANTEBRACO], legL: [PERNA, PERNA], legR: [PERNA, PERNA] };
const CORPO: [keyof Corpo, Canal][] = [["x", LUGAR], ["y", LUGAR], ["rot", LUGAR], ["sx", BORRACHA], ["sy", BORRACHA]];
const JANELA = 45;
/** a mola atrasa uns 2 quadros: lê a ação adiantada para o golpe bater na hora marcada */
const ADIANTA = 2;

export type OpVivo = {
  /** quanto ele respira e troca o peso: 0 nada, 1 normal, 2 ofegante */
  vida?: number; seed?: number;
  /** quadro absoluto (a respiração não recomeça quando o plano corta) */
  f?: number;
};
/** ação viva no quadro q: devolve uma ação de uma chave só (pose já pronta) e a curva da coluna (px do boneco, + = para a frente) */
export const acaoViva = (a: Acao2, q: number, o: OpVivo = {}): { acao: Acao2; barriga: number; topo: number } => {
  const q0 = Math.max(0, Math.ceil(q) - JANELA), hist = new Map<number, ReturnType<typeof quadroAcao>>();
  const em = (n: number) => { const k = Math.max(0, n); let v = hist.get(k); if (!v) { v = quadroAcao(a, k + ADIANTA, 1, 1); hist.set(k, v); } return v; };
  const segue = (le: (s: ReturnType<typeof quadroAcao>) => number, c: Canal, ate = q) => {
    const ch: [number, number][] = []; for (let n = q0; n <= ate - c.atr; n++) ch.push([n + c.atr, le(em(n))]);
    return ch.length ? mola(ch, ate, c.m) : le(em(q0));
  };
  const s = em(q), po = { ...s.pose } as Record<string, unknown>, co = { ...s.corpo };
  for (const k of Object.keys(NUM) as (keyof Pose)[]) if (typeof s.pose[k] === "number") po[k] = segue((x) => (x.pose[k] as number | undefined) ?? 0, NUM[k]!);
  for (const k of Object.keys(PAR) as (keyof Pose)[]) if (Array.isArray(s.pose[k])) po[k] = [0, 1].map((i) => segue((x) => (x.pose[k] as [number, number] | undefined)?.[i] ?? (s.pose[k] as [number, number])[i], PAR[k]![i]));
  for (const [k, c] of CORPO) co[k] = segue((x) => x.corpo[k], c);
  // joelho nunca dobra ao contrário
  for (const k of ["legL", "legR"]) if (Array.isArray(po[k])) { const l = po[k] as [number, number]; po[k] = [l[0], clamp(l[1], 0, 1)]; }
  // vida: respiração (sobe o peito, abre os braços) + troca de peso (joelhos e quadril)
  const V = o.vida ?? 1, t = (o.f ?? q) / 30, sd = hash((o.seed ?? 1) * 3.7) * 6.28, resp = Math.sin(t * 6.28 * (0.55 + 0.45 * V) + sd), peso = Math.sin(t * 3.3 + sd * 2) * 0.65 + Math.sin(t * 5.1 + sd) * 0.35;
  const soma = (k: keyof Pose, v: number | [number, number]) => { const b = po[k]; if (typeof v === "number") po[k] = ((b as number | undefined) ?? 0) + v; else if (Array.isArray(b)) po[k] = [(b as [number, number])[0] + v[0], (b as [number, number])[1] + v[1]]; };
  if (V > 0) {
    soma("lean", (1.6 * peso - 1.3 * resp) * V); soma("lift", -3.2 * resp * V); soma("headTilt", 1.5 * peso * V); soma("headPitch", 2 * resp * V);
    soma("fwdL", [3.5 * resp * V, 6 * Math.sin(t * 6.28 * (0.55 + 0.45 * V) + sd - 0.8) * V]); soma("fwdR", [-3 * resp * V, 5 * Math.sin(t * 6.28 * (0.55 + 0.45 * V) + sd - 1.1) * V]);
    soma("legR", [0, 0.03 * V * (1 + peso)]); soma("legL", [0, 0.03 * V * (1 - peso)]);
  }
  // coluna: acompanha a inclinação (linha de ação em C) e o alto fica para trás no movimento rápido
  const le = (x: ReturnType<typeof quadroAcao>) => x.pose.lean ?? 0, vel = segue(le, TRONCO) - segue(le, TRONCO, Math.max(q0, q - 2));
  return { acao: { nome: a.nome, dur: 1, chaves: [{ f: 0, pose: po as Pose, corpo: co, fx: s.fx }] }, barriga: clamp(-1.1 * (po.lean as number) - 1.2 * vel, -46, 46), topo: clamp(-2.6 * vel, -60, 60) };
};

/** curva da coluna: quantos px o desenho anda para o lado na altura `u` (0 = pés, 1 = topo da cabeça) */
export const curvaColuna = (u: number, barriga: number, topo: number) => { const v = clamp(u, 0, 1.15); return barriga * Math.sin(Math.PI * Math.min(v, 1)) + topo * v * v; };
/** curva o boneco já desenhado (tela `de`) para a tela limpa `para`. `desvio(y)` = px para o lado na linha y da tela */
export const entortar = (de: HTMLCanvasElement, para: CanvasRenderingContext2D, y0: number, y1: number, desvio: (y: number) => number) => {
  const W = de.width, H = de.height, a = clamp(Math.floor(y0), 0, H), b = clamp(Math.ceil(y1), 0, H), P = 3;
  if (a > 0) { const d = Math.round(desvio(a)); para.drawImage(de, 0, 0, W, a, d, 0, W, a); }
  for (let y = a; y < b; y += P) { const n = Math.min(P, b - y); para.drawImage(de, 0, y, W, n, desvio(y + n / 2), y, W, n); }
  if (b < H) para.drawImage(de, 0, b, W, H - b, 0, b, W, H - b);
};
