// COORDENAÇÃO MOTORA dos bonecos 2D (guia e fontes: pesquisas/Coordenação motora e figurantes.md).
// Ninguém mexe o corpo inteiro de uma vez. Em todo movimento daqui, cada parte tem a própria hora:
//   olhos -> cabeça -> preparo do corpo (o peso vai para o outro lado) -> ombro -> cotovelo -> mão -> dedos -> acomodação
// A velocidade é em "sino" (sai devagar, corre no meio, chega devagar), e o outro braço e as pernas ajudam no equilíbrio.
// Uso: const p = coordenar(BASE, [{ f: 10, pose: pose("acenando") }, { f: 60, pose: {} }], quadro);   // {} = volta para a base
import { Pose, Passo, PASSOS, andar, vida, somaPose } from "./movimento";
import type { AlvoMao } from "./anatomia";
import { Rosto, resolveRosto, misturaRosto, DE_PEXPR } from "./rosto";
import { clamp, lerp } from "./papel";

type Par = [number, number];
export type Marca = {
  /** quadro em que a MÃO sai. Os olhos e o corpo começam antes sozinhos */
  f: number;
  /** pose de chegada (o que não for dito volta para a base) */
  pose: Pose;
  /** duração em quadros. Sem isso, sai do tamanho do movimento (8 a 22) */
  dur?: number;
  /** mão que comanda (lado da TELA). Sem isso, a que se mexe mais */
  lado?: 1 | -1;
  /** 0 leve .. 1 pesado: mais preparo do corpo */
  peso?: number;
  /** para onde olha (-1..1 na tela): primeiro os olhos, depois a cabeça, e aí os olhos voltam para o meio */
  olhar?: Par;
  /** esfregar / coçar enquanto a mão está lá: [vezes por segundo, px para o lado, px para cima e para baixo] */
  esfrega?: [number, number, number];
  /** bater o pé / balançar a perna: vezes por segundo e lado */
  pe?: [number, 1 | -1];
  /** o corpo sacode enquanto a pose dura (risada, tremor de medo): [vezes por segundo, px] */
  sacode?: [number, number];
};
/** velocidade em sino (menor tranco possível): é assim que a mão humana anda de um ponto a outro */
export const sino = (x: number) => { x = clamp(x, 0, 1); return x * x * x * (x * (x * 6 - 15) + 10); };
const par = (v: unknown, d: Par): Par => (Array.isArray(v) ? (v as Par) : d);
const num = (v: unknown, d = 0) => (typeof v === "number" ? v : d);
const A0: Par = [8, -6], P0: Par = [3, 0];
const rosto = (p: Pose): Rosto => resolveRosto((p.face ?? DE_PEXPR[p.expr ?? "neutral"] ?? "neutro") as Rosto, p.faceAmt ?? 1);

const alvoDe = (p: Pose, s: 1 | -1) => { const m = (s < 0 ? p.maoL : p.maoR) as AlvoMao | undefined; return { m, k: m ? num(s < 0 ? p.maoLk : p.maoRk, 1) : 0 }; };
const mesmo = (a?: AlvoMao, b?: AlvoMao) => !!a && !!b && a.em === b.em && !!a.ponta === !!b.ponta;
/** tamanho do movimento de um braço, em "graus" */
const tamanho = (a: Pose, b: Pose, s: 1 | -1) => {
  const x = par(s < 0 ? a.armL : a.armR, A0), y = par(s < 0 ? b.armL : b.armR, A0), p = alvoDe(a, s), q = alvoDe(b, s);
  return Math.abs(x[0] - y[0]) + Math.abs(x[1] - y[1]) * 0.6 + (mesmo(p.m, q.m) ? Math.abs(p.k - q.k) * 90 : (p.k + q.k) * 90);
};

export const coordenar = (base: Pose, marcas: Marca[], f: number): Pose => {
  const M = marcas.filter((m) => m.f - 10 <= f).sort((a, b) => a.f - b.f).slice(-9), alvo = (m: Marca): Pose => ({ ...base, ...m.pose });
  if (!M.length) return { ...base, face: rosto(base) };
  const cheia = M.length === 9, ini = cheia ? alvo(M[0]) : base, lista = cheia ? M.slice(1) : M;
  // estado que vai sendo levado de marca em marca (uma pode começar antes de a outra acabar: não dá tranco)
  const S = {
    L: par(ini.armL, A0), R: par(ini.armR, A0), fL: ini.fwdL, fR: ini.fwdR, pL: num(ini.pulsoL), pR: num(ini.pulsoR), pernaL: par(ini.legL, P0), pernaR: par(ini.legR, P0),
    turn: num(ini.turn), cab: num(ini.giroCab), lean: num(ini.lean), lift: num(ini.lift), tilt: num(ini.headTilt), pitch: num(ini.headPitch), sent: num(ini.sentado), look: par(ini.look, [0, 0]),
    mL: alvoDe(ini, -1), mR: alvoDe(ini, 1), face: rosto(ini),
  };
  const solto: Pose = {}; for (const k of ["handL", "handR", "propL", "propR", "propCorL", "propCorR", "perfil"] as const) (solto as any)[k] = (ini as any)[k];
  let antes = ini, extraLean = 0, extraLift = 0;
  lista.forEach((m, i) => {
    const b = alvo(m), tL = tamanho(antes, b, -1), tR = tamanho(antes, b, 1), amp = Math.max(tL, tR), s: 1 | -1 = m.lado ?? (tL > tR ? -1 : 1), w = m.peso ?? 0;
    const D = m.dur ?? clamp(7 + amp / 11 + 4 * w, 8, 22), v = (atraso: number, k: number) => sino((f - m.f - atraso) / Math.max(2, D * k));
    const prox = lista[i + 1]?.f ?? Infinity, q = f - m.f;
    // 1. olhos (salto rápido) e cabeça
    const uo = sino((q + 6) / 3), uc = v(-4, 0.7), o = m.olhar, lk = o ? [o[0] * lerp(1, 0.5, uc), o[1] * lerp(1, 0.6, uc)] as Par : par(b.look, [0, 0]);
    S.look = [lerp(S.look[0], lk[0], uo), lerp(S.look[1], lk[1], uo)];
    S.cab = lerp(S.cab, num(b.giroCab) + (o ? o[0] * 0.42 : 0), uc); S.tilt = lerp(S.tilt, num(b.headTilt) + (o ? o[0] * 2.5 : 0), uc); S.pitch = lerp(S.pitch, num(b.headPitch) - (o ? o[1] * 7 : 0), uc);
    S.face = misturaRosto(S.face, rosto(b), sino((q + 4) / 6));
    // 2. preparo: o tronco vai um pouco para o lado contrário do braço que vai subir, antes de ele sair
    const pre = clamp((q + 4) / 9, 0, 1); extraLean += -s * Math.sin(Math.PI * pre) * clamp(amp / 110, 0, 1) * (1.5 + 3 * w); extraLift += Math.sin(Math.PI * pre) * clamp(amp / 130, 0, 1) * (1.5 + 5 * w);
    S.lean = lerp(S.lean, num(b.lean), v(-3, 0.9)); S.lift = lerp(S.lift, num(b.lift), v(-2, 0.9)); S.turn = lerp(S.turn, num(b.turn), v(-1, 1)); S.sent = lerp(S.sent, num(b.sentado), v(-2, 1));
    for (const [k, u] of [["pernaL", v(-4, 0.85)], ["pernaR", v(-4 + 2, 0.85)]] as ["pernaL" | "pernaR", number][]) { const z = par(k === "pernaL" ? b.legL : b.legR, P0); S[k] = [lerp(S[k][0], z[0], u), lerp(S[k][1], z[1], u)]; }
    // 3. braços: ombro, cotovelo, mão. O que não comanda sai depois
    for (const sd of [-1, 1] as const) {
      const at = sd === s ? 0 : 2.5, k = sd < 0 ? "L" : "R", z = par(sd < 0 ? b.armL : b.armR, A0), uO = v(at, 0.8), uC = v(at + D * 0.12, 0.88), x = S[k];
      const bal = (uu: number, dl: number) => { const t = q - at - D; return uu >= 1 && t > 0 && t < 22 ? dl * 0.05 * Math.exp(-t / 4.5) * Math.sin(t * 0.75) : 0; }; // acomoda: passa um tiquinho e volta
      S[k] = [lerp(x[0], z[0], uO) + bal(uO, z[0] - x[0]), lerp(x[1], z[1], uC) + bal(uC, z[1] - x[1])];
      const fk = sd < 0 ? "fL" : "fR", fz = sd < 0 ? b.fwdL : b.fwdR; if (fz || S[fk]) { const a = S[fk] ?? [0, 0], c = fz ?? [0, 0]; S[fk] = uC >= 1 && !fz ? undefined : [lerp(a[0], c[0], uO), lerp(a[1], c[1], uC)]; }
      const pk = sd < 0 ? "pL" : "pR"; S[pk] = lerp(S[pk], num(sd < 0 ? b.pulsoL : b.pulsoR), v(at + D * 0.22, 0.85));
      const mk = sd < 0 ? "mL" : "mR", de = S[mk], para = alvoDe(b, sd), um = v(at + D * 0.1, 0.95);
      const R1 = (e: number) => { const on = m.esfrega && para.m && q > D + at && sd === s ? clamp((Math.min(q - D - at, prox - f)) / 4, 0, 1) : 0; if (!on || !para.m) return para.m; const T = (q - D) / 30, folga = T % 1.5 < 1.15 ? 1 : 0.15, c = Math.sin(T * Math.PI * 2 * m.esfrega![0]) * on * folga * e; return { ...para.m, dx: (para.m.dx ?? 0) + m.esfrega![1] * c, dy: (para.m.dy ?? 0) + m.esfrega![2] * c }; };
      if (mesmo(de.m, para.m)) { const a = de.m!, c = R1(1)!; S[mk] = { m: { ...c, dx: lerp(a.dx ?? 0, c.dx ?? 0, um), dy: lerp(a.dy ?? 0, c.dy ?? 0, um), dz: lerp(a.dz ?? 0, c.dz ?? 0, um) }, k: lerp(de.k, para.k, um) }; }
      else if (!de.m || de.k < 0.01) S[mk] = { m: R1(1), k: para.k * um }; // sai do braço solto
      else if (!para.m) S[mk] = { m: de.m, k: de.k * (1 - um) }; // volta para o braço solto
      else S[mk] = um < 0.5 ? { m: de.m, k: de.k * (1 - um * 1.4) } : { m: { ...para.m, dx: lerp((marcoDif(de.m, para.m)), para.m.dx ?? 0, sino(um * 2 - 1)) }, k: lerp(de.k * 0.3, para.k, um * 2 - 1) };
      // dedos: a mão já chega na forma certa
      const h = sd < 0 ? "handL" : "handR", pr = sd < 0 ? "propL" : "propR", cr = sd < 0 ? "propCorL" : "propCorR"; if (um > 0.45) (solto as any)[h] = (b as any)[h]; if (um > 0.5) { (solto as any)[pr] = (b as any)[pr]; (solto as any)[cr] = (b as any)[cr]; }
    }
    if (m.pe && q > 4 && f < prox) { const T = (q - 4) / 30, c = Math.max(0, Math.sin(T * Math.PI * 2 * m.pe[0])) * (T % 2.2 < 1.5 ? 1 : 0.1) * clamp((prox - f) / 5, 0, 1), k = m.pe[1] < 0 ? "pernaL" : "pernaR"; S[k] = [S[k][0] + 1.2 * c, S[k][1] + 0.12 * c]; }
    if (m.sacode && q > 3 && f < prox) { const T = (q - 3) / 30, e = clamp((q - 3) / 5, 0, 1) * clamp((prox - f) / 5, 0, 1) * (T % 1.7 < 1.25 ? 1 : 0.3), o2 = Math.sin(T * Math.PI * 2 * m.sacode[0]) * e; extraLift += o2 * m.sacode[1]; extraLean += o2 * m.sacode[1] * 0.12; S.pitch += o2 * m.sacode[1] * 0.5; }
    if (q > -1) solto.perfil = b.perfil;
    antes = b;
  });
  const F = S.face;
  const olho: Par = [clamp(F.look[0] * 0.5 + S.look[0], -1, 1), clamp(F.look[1] * 0.5 + S.look[1], -1, 1)];
  return { ...base, ...antes, ...solto, expr: undefined, face: { ...F, look: olho }, faceAmt: 1, look: olho,
    armL: S.L, armR: S.R, fwdL: S.fL, fwdR: S.fR, pulsoL: S.pL || undefined, pulsoR: S.pR || undefined, legL: S.pernaL, legR: S.pernaR, turn: S.turn, giroCab: S.cab, lean: S.lean + extraLean, lift: S.lift + extraLift, headTilt: S.tilt, headPitch: S.pitch, sentado: S.sent || undefined,
    maoL: S.mL.m, maoR: S.mR.m, maoLk: S.mL.k, maoRk: S.mR.k };
};
const marcoDif = (a: AlvoMao, b: AlvoMao) => (b.dx ?? 0) + ((a.dx ?? 0) - (b.dx ?? 0)) * 0.3;

/** junta a respiração, o balanço e as piscadas (não mexe no olhar que a cena mandou) */
export const comVida = (p: Pose, f: number, seed = 1, calma = 1): Pose => ({ ...somaPose(p, vida(f, { seed, calma, olhos: false })), fase: f / 30 });

/** andar com o corpo ligado: o antebraço atrasa em relação ao braço, a cabeça fica firme, e o tronco inclina quando arranca (+) e quando freia (-).
 *  forca 0..1 = tamanho do passo (suba e desça nas pontas para sair do lugar e parar sem tranco); acel -1..1 */
export const andarSolto = (distM: number, modo: Passo = "normal", dir: -1 | 1 = 1, o: { forca?: number; acel?: number; giro?: number } = {}): Pose => {
  const k = clamp(o.forca ?? 1, 0, 1), a = andar(distM, modo, dir), c = PASSOS[modo], ph = (distM / c.passoM) * Math.PI, s = Math.sin(ph), atr = Math.sin(ph - 0.55), q = (v: Par | undefined, d: Par): Par => [lerp(d[0], v?.[0] ?? 0, k), lerp(d[1], v?.[1] ?? 0, k)];
  const dobra = c.cot * 0.3 + 8;
  return { ...a, perfil: true, turn: dir * (o.giro ?? 0.92), legL: q(a.legL, [3, 0]), legR: q(a.legR, [3, 0]), armL: q(a.armL, A0), armR: q(a.armR, A0), fwdL: [c.braco * s * k, (c.braco * atr + dobra + 6 * Math.max(0, atr)) * k], fwdR: [-c.braco * s * k, (-c.braco * atr + dobra + 6 * Math.max(0, -atr)) * k],
    lean: dir * (c.lean * k + 5 * (o.acel ?? 0)), lift: (a.lift ?? 0) * k, headTilt: -dir * (c.lean * k + 5 * (o.acel ?? 0)) * 0.6 };
};
