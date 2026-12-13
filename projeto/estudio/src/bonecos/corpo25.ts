// ANATOMIA DO BONECO 2.5D (estudo do anime: projeto/pesquisas/Anatomia e lutas do anime (ref6).md).
// A regra que muda tudo: o membro é UMA massa só. Ombro, braço, antebraço, pulso e mão dividem o mesmo contorno, que engorda no
// músculo e afina na junta; nada de salsicha com luva colada. Como isso é feito aqui:
//   1. cada osso vira uma corrente de bolas 3D com o raio do músculo naquele ponto (então encurta certo quando aponta para a câmera);
//   2. o contorno das massas do membro é riscado primeiro, junto; depois cada massa é pintada por cima, da mais longe para a mais
//      perto, e o risco dela SOME perto da junta. Sobra uma silhueta só, e o risco aparece onde uma parte passa na frente da outra;
//   3. a sombra é de corte seco (duas cores), do lado contrário da luz, e acompanha o músculo porque sai da mesma corrente.
// Liga com `corpo` no Look25. Sem `corpo`, o boneco antigo sai igual a antes.
import * as THREE from "three";
import { Pen, mix, mul } from "../videos/pisa/toon";
import { P2, clamp, contorno, lerp, line, rad, sombraAnime, weave } from "./papel";
import { M, casca, oval, type Corpo25, type Look25, type Pose25, type Pt } from "./papel25";

/** musculo 0 = criança magrinha, 0.4 = adolescente que treina, 1 = lutador. fem = ombro menor, cintura fina, quadril maior */
/** busto: 0..1, só em mulher adulta (crianças e adolescentes ficam sem) */
export type Corpo = { musculo?: number; fem?: boolean; cabeca?: number; busto?: number;
  /** -1 bem magro .. 1 bem gordo: tronco, quadril e barriga (look25 em estilos25.ts preenche) */ peso?: number; /** grossura dos membros (1 = normal) */ gros?: number; /** altura da pessoa (1 = 1,73 m); quem desenha usa telaEscala */ escala?: number; /** calça larga (bombacha) */ largaCalca?: number; /** ombro mais largo ou mais estreito */ ombro?: number };
type V = THREE.Vector3;
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
/** uma bola da corrente: centro no mundo e raio em unidades de papel */
export type Elo = [V, number];
export type Ctx = { g: CanvasRenderingContext2D; p: Pen; pj: (v: V) => Pt; K: number; luz: number; olho: V; cor: (c: string, d: number, pele?: boolean) => string };
export type Massa = { /** cor do primeiro contorno (o do membro todo), quando ele precisa sumir no ombro */ fio0?: CanvasGradient; d: number; cor: string; pol: P2[][]; claro: P2[][]; brilho: P2[][]; some?: CanvasGradient; fio?: number; enfeite?: () => void; /** desenha logo depois desta massa (a manga em cima do braço) */ depois?: () => void };

export { sombraAnime, contorno };

/** corrente (ou ramos dela) -> polígonos da silhueta, da parte clara e do brilho */
export const pecas = (x: Ctx, ramos: Elo[][]) => {
  const lx = Math.cos(x.luz), ly = Math.sin(x.luz), pol: P2[][] = [], claro: P2[][] = [], brilho: P2[][] = [];
  for (const r of ramos) {
    const q = r.map(([v, n]) => [x.pj(v), n] as [Pt, number]);
    for (let i = 0; i < q.length - 1; i++) {
      const faz = (e: number, d: number) => casca([q[i], q[i + 1]].flatMap(([c, n]) => oval(c.x + lx * d * n * c.k, c.y + ly * d * n * c.k, n * e * c.k, n * e * c.k, 18)));
      pol.push(faz(1, 0)); claro.push(faz(0.9, 0.34)); brilho.push(faz(0.34, 0.52));
    }
  }
  return { pol, claro, brilho };
};
const une = (ps: P2[][]) => { const t = new Path2D(); for (const q of ps) { q.forEach(([a, b], i) => (i ? t.lineTo(a, b) : t.moveTo(a, b))); t.closePath(); } return t; };
/** risco que some perto de um ponto (a junta): de r0 para r1 ele aparece */
export const someEm = (x: Ctx, c: Pt, r0: number, r1: number, col: string) => { const q = x.g.createRadialGradient(c.x, c.y, r0 * c.k, c.x, c.y, r1 * c.k); q.addColorStop(0, col + "00"); q.addColorStop(1, col + "ff"); return q; };

/** pinta um membro: contorno de tudo, depois cada massa da mais longe para a mais perto */
export const membro = (x: Ctx, ms: Massa[], o: { sombra?: boolean; fio?: number; /** só um pedaço do membro: o risco some na junta que ficou sem vizinho */ parte?: boolean } = {}) => {
  const { g, K } = x, w = (o.fio ?? 2.6) * K, tudo = une(ms.flatMap((m) => m.pol));
  g.save(); g.lineJoin = "round"; g.lineCap = "round";
  if (o.sombra !== false) { g.save(); g.shadowColor = "rgba(14,10,30,0.34)"; g.shadowBlur = 11; g.shadowOffsetY = 6; g.fillStyle = contorno(ms[0].cor); g.fill(tudo); g.restore(); }
  for (const m of ms) { g.strokeStyle = m.fio0 ?? ((o.parte ? m.some : undefined) ?? contorno(m.cor)); g.lineWidth = w * 2; g.stroke(une(m.pol)); }
  ms.sort((a, b) => b.d - a.d).forEach((m, i) => {
    const t = une(m.pol);
    if (i) { g.strokeStyle = m.some ?? contorno(m.cor); g.lineWidth = w * 1.7 * (m.fio ?? 1); g.stroke(t); }
    g.fillStyle = sombraAnime(m.cor); g.fill(t);
    g.save(); g.clip(t); g.fillStyle = m.cor; g.fill(une(m.claro)); g.globalAlpha = 0.2; g.fillStyle = mix(m.cor, "#fff3df", 0.75); g.fill(une(m.brilho)); g.globalAlpha = 1; g.fillStyle = weave(g); g.fill(t); m.enfeite?.(); g.restore(); m.depois?.();
  });
  g.restore();
};

/** a luz atravessa a junta: a parte clara de uma massa continua no osso vizinho (senão fica um arco de salsicha no joelho) */
export const emenda = (x: Ctx, a: Elo[], vizinho: [Elo, Elo]) => { const q = pecas(x, [a]), v = pecas(x, [vizinho]); return { pol: q.pol, claro: [...q.claro, ...v.claro], brilho: [...q.brilho, ...v.brilho] }; };
export const ao = (a: V, b: V, t: number, n?: V, d = 0) => { const q = a.clone().lerp(b, t); return n ? q.addScaledVector(n, d * M) : q; };
export const traz = (x: Ctx, v: V): P2 => { const q = x.pj(v); return [q.x, q.y]; };

// ---- braço inteiro, do ombro à ponta dos dedos ---------------------------------------------------------------------------------
const DEDOS = [39, 43, 40, 32];
/** i = 0 esquerda da tela, 1 direita. Devolve o que desenhar e a que distância (o braço é um item só na fila) */
export const bracoAnat = (x: Ctx, L: Look25, P: Pose25, C: Corpo25, i: 0 | 1, pele: string, metal: boolean, manga?: () => void, o: { /** para onde a palma olha */ n?: V; /** ombro nu: o risco some no encontro com o tronco */ solto?: boolean; /** roupa de manga comprida por cima */ roupa?: () => void; /** fechamento de cada dedo (indicador ao mindinho) e do polegar, 0..1 */ dedos?: number[]; polegar?: number; /** cor da manga comprida (até o pulso) */ manga?: string } = {}) => {
  const m = L.anat!.musculo ?? 0.4, s = i ? 1 : -1, fem = (L.anat!.fem ? 0.88 : 1) * (L.anat!.gros ?? 1), S = C.ombro[i], E = C.cotovelo[i], W = C.punho[i], tam = (i ? P.rTam : P.lTam) * (L.anat!.fem ? 1 : 1.06);
  const fora = E.clone().sub(S.clone().lerp(W, 0.5)); if (fora.lengthSq() < 1e-7) fora.copy(C.peito.Z).negate(); fora.normalize(); // lado do tríceps; o bíceps fica do outro
  const e = (tam - 1) * 0.5 + 1, dS = x.pj(S).d, dE = x.pj(E).d, dW = x.pj(W).d;
  const cB = x.cor(pele, (dS + dE) / 2, !metal), cA = x.cor(pele, (dE + dW) / 2, !metal), linhaA = contorno(cA);
  const r = (base: number, mus: number) => (base + mus * m) * fem;
  const braco: Elo[] = [metal ? [ao(S, E, 0), r(22, 8)] : [ao(S, E, 0.1), r(18, 6)], [ao(S, E, 0.2, fora, 1), r(23, 8)], [ao(S, E, 0.48, fora, -3 * m), r(20, 8)], [ao(S, E, 0.78), r(16.5, 4)], [E.clone(), r(16, 2.5)]];
  const ante: Elo[] = [[E.clone(), r(16, 2.5)], [ao(E, W, 0.16, fora, 2.5), r(18.5, 5)], [ao(E, W, 0.34, fora, 2), r(18.5, 5.5)], [ao(E, W, 0.6), r(15.5, 3) * lerp(1, e, 0.5)], [ao(E, W, 0.86), r(12.2, 1.4) * e], [W.clone(), r(11.8, 1) * e]];

  // mão: d = para a ponta, w = para o lado do polegar, n = para onde a palma olha. O pulso dobra com lQuebra/rQuebra (graus)
  const pal = i ? P.rPalma : P.lPalma, fe = clamp(i ? P.rPunho : P.lPunho, 0, 1.1) ** 1.4, ap = i ? P.rAponta : P.lAponta, qb = rad(i ? P.rQuebra : P.lQuebra);
  const d0 = W.clone().sub(E).normalize(), n0 = o.n ? o.n.clone() : V3().addScaledVector(C.peito.X, -s * (1 - pal)).addScaledVector(C.peito.Y, -pal).addScaledVector(C.peito.Z, -0.12 * (1 - pal)); n0.addScaledVector(d0, -n0.dot(d0)).normalize();
  const d = d0.clone().multiplyScalar(Math.cos(qb)).addScaledVector(n0, Math.sin(qb)), n = n0.clone().multiplyScalar(Math.cos(qb)).addScaledVector(d0, -Math.sin(qb)), w = d.clone().cross(n).multiplyScalar(-s);
  const at = (a: number, b: number, c: number) => W.clone().addScaledVector(d, a * tam * M).addScaledVector(w, b * tam * M).addScaledVector(n, c * tam * M), R = (q: number) => q * tam;
  // palma: sai do pulso já na largura dele e abre até os nós; a base do polegar é um calombo
  const pulso: Elo = [W.clone(), r(11.8, 1) * e];
  const palma: Elo[][] = [
    [pulso, [at(13, 7, 0), R(10.5)], [at(38, 13.5, 0), R(8.4)]], [pulso, [at(13, -7, 0), R(10.5)], [at(36, -13.5, 0), R(8)]],
    [[at(13, 7, 0), R(10.5)], [at(13, -7, 0), R(10.5)]], [[at(24, 8, 0), R(9.5)], [at(24, -8, 0), R(9.5)]],
    [[at(38, 13.5, 0), R(8.4)], [at(39, 4, -1), R(8.6)], [at(36, -13.5, 0), R(8)]], [[at(8, 8, 3), R(9)], [at(22, 14, 5), R(9.5)]],
  ];
  const knuckle = x.pj(at(38, 0, 0)), cot = x.pj(E), compr = Math.hypot(knuckle.x - cot.x, knuckle.y - cot.y) / x.K;
  const grad = x.g.createLinearGradient(cot.x, cot.y, knuckle.x + 0.01, knuckle.y + 0.01);
  grad.addColorStop(0, linhaA + "00"); grad.addColorStop(0.24, linhaA + "ff"); grad.addColorStop(0.86, linhaA + "ff");
  grad.addColorStop(1, linhaA + Math.round(255 * clamp(1.5 - compr / 70, 0, 1)).toString(16).padStart(2, "0"));
  const costas = n.dot(x.olho.clone().sub(W).normalize()) < 0; // vejo as costas da mão
  const leve = (al: number, f: () => void) => { x.g.save(); x.g.globalAlpha = al; f(); x.g.restore(); };
  const esti = clamp((S.distanceTo(W) / ((S.distanceTo(E) + E.distanceTo(W)) || 1) - 0.88) * 9, 0, 1), ouro = (l: V[]) => { x.g.save(); x.g.shadowColor = "#ffcf4a"; x.g.shadowBlur = 12 * x.K; line(x.p, l.map((q) => traz(x, q)), 3.5 * x.K, "#ffcf4a"); x.g.restore(); }; // fios do braço biônico
  const ms: Massa[] = [
    { d: (dS + dE) / 2, cor: cB, ...emenda(x, braco, [ante[0], ante[1]]), depois: manga, fio0: o.solto ? (() => { const a = x.pj(S), b = x.pj(ao(S, E, 0.5)), q = x.g.createLinearGradient(a.x, a.y, b.x + 0.01, b.y); q.addColorStop(0, contorno(cB) + "00"); q.addColorStop(0.45, contorno(cB) + "00"); q.addColorStop(0.9, contorno(cB) + "ff"); return q; })() : undefined, some: someEm(x, x.pj(E), 14 + 12 * esti, 30 + 26 * esti, contorno(cB)), enfeite: () => {
      if (metal) ouro([ao(S, E, 0.16), ao(S, E, 0.86)]);
      if (m > 0.3 && !metal) leve(0.5 * m, () => line(x.p, [traz(x, ao(S, E, 0.3, fora, 8)), traz(x, ao(S, E, 0.62, fora, 13))], 2.6 * x.K, contorno(cB)));
    } },
    { d: (dE + Math.min(dW, knuckle.d)) / 2, cor: cA, ...(() => { const q = pecas(x, [ante, ...palma]), v = pecas(x, [[braco[3], braco[4]]]); return { pol: q.pol, claro: [...q.claro, ...v.claro], brilho: [...q.brilho, ...v.brilho] }; })(), some: grad, enfeite: () => {
      if (metal) ouro([ao(E, W, 0.14), ao(E, W, 0.84)]);
      if (m > 0.3 && !metal) leve(0.45 * m, () => line(x.p, [traz(x, ao(E, W, 0.14, fora, -5)), traz(x, ao(E, W, 0.32, fora, -2)), traz(x, ao(E, W, 0.5, fora, 1))], 2.4 * x.K, linhaA));
      if (costas) for (const b of [9.2, 0, -9]) line(x.p, [traz(x, at(40, b, -6)), traz(x, at(33, b * 0.96, -7))], 2 * x.K * tam, sombraAnime(cA));
      else line(x.p, [traz(x, at(34, 6, 8)), traz(x, at(22, 1, 9)), traz(x, at(10, 3, 9))], 2 * x.K * tam, sombraAnime(cA));
    } },
  ];
  for (let k = 0; k < 4; k++) { // dedos: três ossos cada, dobrando para o lado da palma
    const f = o.dedos ? o.dedos[k] : k ? fe : fe * (1 - ap), off = 13.8 - k * 9.2, abre = rad((off / 13.8) * 11 * (1 - f)), L0 = DEDOS[k], dl = d.clone().multiplyScalar(Math.cos(abre)).addScaledVector(w, Math.sin(abre));
    const a1 = rad(lerp(7 + k * 3, 80, f)), a2 = a1 + rad(lerp(12 + k * 3, 106, f)), a3 = a2 + rad(lerp(8, 62, f)), anda = (o: V, a: number, q: number) => o.clone().addScaledVector(dl, Math.cos(a) * q * tam * M).addScaledVector(n, Math.sin(a) * q * tam * M);
    const p0 = at(k === 3 ? 35 : 38.5, off, 0), p1 = anda(p0, a1, L0 * 0.45), p2 = anda(p1, a2, L0 * 0.31), p3 = anda(p2, a3, L0 * 0.2), gr = k === 3 ? 0.88 : 1;
    ms.push({ d: (x.pj(p1).d + x.pj(p2).d) / 2 - 0.003, cor: cA, fio: 0.62, ...pecas(x, [[[p0, R(7.4 * gr)], [p1, R(6.9 * gr)], [p2, R(6.1 * gr)], [p3, R(5 * gr)]]]), some: f > 0.6 ? undefined : someEm(x, x.pj(p0), 5 * tam, 15 * tam, linhaA) });
  }
  const t = (a: [number, number, number], b: [number, number, number]) => { const h = o.polegar ?? fe; return at(lerp(a[0], b[0], h), lerp(a[1], b[1], h), lerp(a[2], b[2], h)); }, q1 = t([23, 22, 8], [21, 21, 14]), q2 = t([37, 29, 10], [33, 11, 24]), q3 = t([48, 31, 10], [35, -3, 25]);
  ms.push({ d: x.pj(q2).d - 0.006, cor: cA, fio: 0.75, ...pecas(x, [[[at(11, 11, 5), R(9.2)], [q1, R(8.2)], [q2, R(7.2)], [q3, R(5.8)]]]), some: someEm(x, x.pj(at(12, 11, 5)), 9 * tam, 19 * tam, linhaA) });
  if (o.manga) { // manga comprida: o pano cobre braço e antebraço; a mão vira uma massa à parte, na cor da pele
    const sB = x.cor(o.manga, (dS + dE) / 2), sA = x.cor(o.manga, (dE + dW) / 2), mais = (l: Elo[], n: number): Elo[] => l.map(([v, q]) => [v, q + n]), cb = mais(braco, 5), ca: Elo[] = [...mais(ante.slice(0, 4), 5), [ao(E, W, 0.84), r(12.2, 1.4) + 7], [ao(E, W, 0.96), r(12.2, 1.4) + 7]];
    const a = x.pj(S), b = x.pj(E), q = x.g.createLinearGradient(a.x, a.y, b.x + 0.01, b.y); for (const [u, al] of [[0, "00"], [0.4, "00"], [0.62, "ff"], [0.8, "ff"], [0.95, "00"], [1, "00"]] as [number, string][]) q.addColorStop(u, contorno(sB) + al);
    ms[0] = { d: ms[0].d, cor: sB, ...emenda(x, cb, [ca[0], ca[1]]), fio0: q, some: q, depois: manga };
    ms[1] = { d: (dW + knuckle.d) / 2, cor: cA, ...pecas(x, [...palma, [[ao(E, W, 0.9), r(12, 1)], [W.clone(), r(11.8, 1) * e]]]), enfeite: ms[1].enfeite };
    ms.push({ d: (dE + dW) / 2, cor: sA, ...emenda(x, ca, [cb[3], cb[4]]), some: someEm(x, x.pj(E), 18 + 12 * esti, 36 + 26 * esti, contorno(sA)), enfeite: () => line(x.p, [traz(x, ao(E, W, 0.88, fora, -18)), traz(x, ao(E, W, 0.86)), traz(x, ao(E, W, 0.88, fora, 18))], 2.2 * x.K, sombraAnime(sA)) });
  }
  return { ms, at, frente: d, lado: w, palma: n, d: Math.min((dS + dE) / 2, (dE + dW) / 2, knuckle.d + 0.02), dBraco: (dS + dE) / 2, pinta: (parte: 0 | 1 | 2 = 0) => membro(x, parte === 1 ? ms.slice(0, 1) : parte === 2 ? ms.slice(1) : ms, { parte: parte > 0 }) };
};
/** manga: mesma massa do tronco. O risco some em cima do ombro e aparece na cava e na barra */
const mangaElos = (L: Look25, C: Corpo25, i: 0 | 1): Elo[] => {
  const m = L.anat!.musculo ?? 0.4, f = (L.anat!.fem ? 0.86 : 1) * (L.anat!.gros ?? 1), S = C.ombro[i], E = C.cotovelo[i], s = i ? 1 : -1;
  return [[S.clone().addScaledVector(C.peito.X, -s * 12 * M).addScaledVector(C.peito.Y, -4 * M), (27 + 6 * m) * f], [ao(S, E, 0.12), (27 + 8 * m) * f], [ao(S, E, 0.3), (26.5 + 8 * m) * f], [ao(S, E, 0.5), (26 + 7 * m) * f]];
};
export const mangaAnat = (x: Ctx, L: Look25, C: Corpo25, i: 0 | 1, /** a manga continua até o pulso: sem barra aqui */ semBarra = false) => {
  const m = L.anat!.musculo ?? 0.4, fem = (L.anat!.fem ? 0.88 : 1) * (L.anat!.gros ?? 1), A = C.ombro[i], E = C.cotovelo[i], el = mangaElos(L, C, i), S = x.pj(A), c = x.cor(L.shirt, (S.d + x.pj(E).d) / 2), eixo = E.clone().sub(A).normalize(), { g, K } = x;
  const dentro = A.clone().addScaledVector(C.peito.X, (i ? -1 : 1) * 34 * M), centro = x.pj(A.clone().addScaledVector(C.peito.X, (i ? -1 : 1) * 26 * M).addScaledVector(C.peito.Y, 10 * M));
  // a barra é um anel 3D: o pano acaba nele, e o braço sai de dentro
  const b = ao(A, E, 0.54), u = eixo.clone().cross(Math.abs(eixo.y) < 0.9 ? V3(0, 1) : V3(1)).normalize(), v = eixo.clone().cross(u), ro = el[3][1] + 1, ver = x.olho.clone().sub(b).normalize(), a0 = Math.atan2(ver.dot(v), ver.dot(u));
  const no = (a: number) => traz(x, b.clone().addScaledVector(u, Math.cos(a) * ro * M).addScaledVector(v, Math.sin(a) * ro * M)), anel = Array.from({ length: 26 }, (_, k) => no((k / 26) * Math.PI * 2)), bocaVista = ver.dot(eixo) > 0.02;
  const t = pecas(x, [el.slice(0, 3)]), luz = pecas(x, [[[dentro, el[0][1]], el[0]], el.slice(2)]), q2 = x.pj(el[2][0]), path = une([...t.pol, casca([...oval(q2.x, q2.y, el[2][1] * q2.k, el[2][1] * q2.k, 18), ...anel])]);
  g.save(); g.lineJoin = "round"; g.strokeStyle = someEm(x, centro, 40, 68, contorno(c)); g.lineWidth = 4.6 * K; g.stroke(path); g.fillStyle = sombraAnime(c); g.fill(path); g.clip(path); g.fillStyle = c; g.fill(une([...t.claro, ...luz.claro]));
  g.fillStyle = weave(g); g.fill(path);
  if (!bocaVista && !semBarra) line(x.p, Array.from({ length: 19 }, (_, k) => no(a0 + (k / 9 - 1) * 1.5)), 2.2 * K, contorno(c));
  g.restore();
  if (bocaVista && !semBarra) { // a boca da manga aparece: escuro por dentro e o braço passando por ela
    const o = une([anel]); g.save(); g.strokeStyle = contorno(c); g.lineWidth = 2.2 * K; g.fillStyle = mul(sombraAnime(c), [0.7, 0.7, 0.76]); g.fill(o); g.stroke(o); g.restore();
    const pl = x.cor(L.skin, (S.d + x.pj(E).d) / 2, true); membro(x, [{ d: 0, cor: pl, ...pecas(x, [[[ao(A, E, 0.52), (19.5 + 7 * m) * fem], [ao(A, E, 0.78), (16.5 + 4 * m) * fem], [E.clone(), (16 + 2.5 * m) * fem]]]) }], { sombra: false });
  }
};

// ---- perna inteira ---------------------------------------------------------------------------------------------------------------
export const pernaAnat = (x: Ctx, L: Look25, P: Pose25, C: Corpo25, i: 0 | 1) => {
  const gz = L.anat!.gros ?? 1, gc = gz * (L.anat!.largaCalca ?? 1), eng = (l: Elo[], k: number): Elo[] => (k === 1 ? l : l.map(([v, q]) => [v, q * k]));
  const m = L.anat!.musculo ?? 0.4, H = C.quadril[i], Kn = C.joelho[i], A = C.torn[i], nua = !!(L.shorts || L.skirt), dH = x.pj(H).d, dK = x.pj(Kn).d, dA = x.pj(A).d;
  const tras = H.clone().lerp(A, 0.5).sub(Kn); if (tras.length() < 0.02) tras.copy(C.bacia.Z).negate(); tras.normalize(); // panturrilha: atrás do joelho
  const cT = nua ? x.cor(L.skin, (dH + dK) / 2, true) : x.cor(L.pants, (dH + dK) / 2), cC = nua ? x.cor(L.skin, (dK + dA) / 2, true) : x.cor(L.pants, (dK + dA) / 2);
  const coxa: Elo[] = eng(nua ? [[H.clone(), 33 + 5 * m], [ao(H, Kn, 0.3), 32 + 6 * m], [ao(H, Kn, 0.72), 24 + 4 * m], [Kn.clone(), 20 + 2 * m]] : [[H.clone(), 38 + 4 * m], [ao(H, Kn, 0.28), 38 + 6 * m], [ao(H, Kn, 0.7), 31 + 4 * m], [Kn.clone(), 27 + 2 * m]], nua ? gz : gc);
  const cane: Elo[] = eng(nua ? [[Kn.clone(), 20 + 2 * m], [ao(Kn, A, 0.26, tras, 5), 20 + 5 * m], [ao(Kn, A, 0.45, tras, 4), 18 + 4 * m], [ao(Kn, A, 0.78), 12.5 + m], [A.clone(), 12]] : [[Kn.clone(), 27 + 2 * m], [ao(Kn, A, 0.28, tras, 5), 27 + 5 * m], [ao(Kn, A, 0.6, tras, 2), 24 + 2 * m], [ao(Kn, A, 0.9), 21 + m]], nua ? gz : gc);
  // dobras de pano: cunhas escuras atrás do joelho e na virilha, do jeito do anime (nada de risquinho)
  const cunha = (a: V, b: V, c: V, col: string) => { x.g.fillStyle = col; x.g.beginPath(); [a, b, c].forEach((q, k) => { const t = traz(x, q); if (k) x.g.lineTo(...t); else x.g.moveTo(...t); }); x.g.fill(); };
  const dob = clamp((1 - H.distanceTo(A) / Math.max(1e-6, H.distanceTo(Kn) + Kn.distanceTo(A))) * 5, 0, 1), ret = 1 - dob, lado = C.bacia.X, sT = sombraAnime(cT), sC = sombraAnime(cC), de = i ? -1 : 1;
  const ms: Massa[] = [
    { d: (dH + dK) / 2, cor: cT, ...emenda(x, coxa, [cane[0], cane[1]]), some: someEm(x, x.pj(Kn), 24 + 14 * ret, 40 + 34 * ret, contorno(cT)), enfeite: () => {
      if (nua) return;
      if (dob > 0.1) { cunha(ao(H, Kn, 1, tras, 30), ao(H, Kn, 0.7 + 0.12 * ret, tras, 34), ao(H, Kn, 0.9, tras, 18 - 26 * dob), sT); cunha(ao(H, Kn, 0.8, tras, 34), ao(H, Kn, 0.6, tras, 38), ao(H, Kn, 0.74, tras, 24 - 18 * dob), sT); }
      cunha(ao(H, Kn, 0.02, lado, de * 36), ao(H, Kn, 0.17, lado, de * 38), ao(H, Kn, 0.05, lado, de * 14), sT);
    } },
    { d: (dK + dA) / 2, cor: cC, ...emenda(x, cane, [coxa[2], coxa[3]]), some: someEm(x, x.pj(Kn), 24 + 14 * ret, 40 + 34 * ret, contorno(cC)), enfeite: () => {
      if (nua) { if (m > 0.3) { x.g.save(); x.g.globalAlpha = 0.4 * m; line(x.p, [traz(x, ao(Kn, A, 0.2, tras, -4)), traz(x, ao(Kn, A, 0.5, tras, 2))], 2.4 * x.K, contorno(cC)); x.g.restore(); } return; }
      if (dob > 0.1) cunha(ao(Kn, A, 0.02, tras, 30), ao(Kn, A, 0.2, tras, 32), ao(Kn, A, 0.08, tras, 16 - 22 * dob), sC);
      cunha(ao(Kn, A, 0.92, lado, de * 26), ao(Kn, A, 0.78, lado, de * 26), ao(Kn, A, 0.87, lado, de * 4), sC); cunha(ao(Kn, A, 0.82, lado, -de * 26), ao(Kn, A, 0.7, lado, -de * 26), ao(Kn, A, 0.77, lado, -de * 8), sC); // pano amontoado no tornozelo
    } },
  ];
  // pé: no chão fica reto; no ar (chute, pulo) a ponta estica na direção da canela
  const gi = rad(i ? P.peR : P.peL), solto = clamp(Math.max(i ? P.rSobe : P.lSobe, P.y - 10) / 90, 0, 1), fz = V3(Math.sin(gi), 0, Math.cos(gi)), can = A.clone().sub(Kn).normalize();
  fz.lerp(can.addScaledVector(fz, 0.75).normalize(), solto * 0.85).normalize();
  const fx = V3(Math.cos(gi), 0, -Math.sin(gi)), fy = fz.clone().cross(fx).normalize(), vePe = x.olho.clone().sub(A).normalize(), noPe = (a: number, b: number, c: number) => A.clone().addScaledVector(fx, a * M).addScaledVector(fy, b * M).addScaledVector(fz, c * M);
  const sola = (y: number): P2[] => Array.from({ length: 24 }, (_, k) => { const a = (k / 24) * Math.PI * 2, c = Math.cos(a); return traz(x, noPe(Math.sin(a) * (c > 0 ? 29 : 23), y - 30, 22 + c * 51)); });
  const cSola = x.cor(L.chinelo ? L.shoes : L.sole, dA), cSap = x.cor(L.shoes, dA), cPe = x.cor(L.skin, dA, true), solaVista = fy.dot(vePe) < -0.1;
  const chapa = (y0: number, y1: number, c: string) => { // sola: a espessura fica na sombra
    const path = une([casca([...sola(y0), ...sola(y1)])]), g = x.g; g.save(); g.lineJoin = "round"; g.strokeStyle = contorno(c); g.lineWidth = 5 * x.K; g.stroke(path); g.fillStyle = solaVista ? c : sombraAnime(c); g.fill(path);
    if (!solaVista) { g.fillStyle = c; g.fill(une([sola(y1)])); } g.restore();
  };
  const q = i ? -1 : 1, dentro = (a: number, b: number, c: number, r: number): Elo => [noPe(a * q, b, c), r]; // a > 0 = lado do dedão
  const peNu = (): Massa => ({ d: 0, cor: cPe, ...pecas(x, [[dentro(0, 4, 0, 13), dentro(0, -13, -12, 15)], [dentro(0, 4, 0, 13), dentro(0, -7, 20, 13.5), dentro(7, -15, 46, 10), dentro(9, -20, 66, 7.5)], [dentro(0, -13, -12, 15), dentro(-8, -19, 42, 9.5), dentro(-11, -22, 56, 6)], [dentro(7, -15, 46, 10), dentro(-8, -19, 42, 9.5)], [dentro(9, -20, 66, 7.5), dentro(-11, -22, 56, 6)]]), enfeite: () => {
    for (const [a, z] of [[3, 62], [-3, 60], [-8, 57]]) line(x.p, [traz(x, noPe(a * q, -12, z - 6)), traz(x, noPe(a * q * 1.1, -20, z + 8))], 2 * x.K, sombraAnime(cPe));
  } });
  const pe = () => {
    if (L.chinelo) {
      const nu = L.descalco === i; if (!nu) chapa(0, 9, cSola); if (solaVista && !nu) return; membro(x, [peNu()], { sombra: false });
      if (nu || fz.clone().addScaledVector(fy, 0.5).dot(vePe) < -0.2) return;
      for (const a of [-25, 25]) line(x.p, [traz(x, noPe(a, -18, 16)), traz(x, noPe(a * 0.5, 2, 34)), traz(x, noPe(4 * q, -8, 55))], 6.5 * x.K, cSap); return;
    }
    chapa(0, 9, cSola); if (solaVista) return;
    membro(x, [{ d: 0, cor: cSap, ...pecas(x, [[dentro(0, 5, -2, 19), dentro(0, -9, -10, 20)], [dentro(0, 5, -2, 19), dentro(0, -7, 26, 17), dentro(0, -13, 48, 16), dentro(0, -16, 59, 13)], [dentro(0, -9, -10, 20), dentro(0, -13, 48, 16)]]), enfeite: () => { if (L.calcado === "sapato" || L.calcado === "botina") { line(x.p, [traz(x, noPe(-14, -6, 30)), traz(x, noPe(0, -3, 34)), traz(x, noPe(14, -6, 30))], 2.6 * x.K, contorno(cSap)); return; } for (const z of [14, 25, 36]) line(x.p, [traz(x, noPe(-9, 15 - z * 0.42, z)), traz(x, noPe(9, 15 - z * 0.42, z))], 3 * x.K, "#f4f1ea"); } }], { sombra: false });
  };
  const peFrente = x.pj(noPe(0, 0, 30)).d < dA - 0.07 && dA < dK - 0.1;
  return { d: Math.min((dH + dK) / 2, (dK + dA) / 2), frente: clamp((dH - Math.min(dK, dA)) / 0.3, 0, 1) * clamp((Kn.y - H.y + 0.24) / 0.2, 0, 1), pinta: () => {
    if (!peFrente) pe(); membro(x, ms); if (peFrente) pe();
    if (L.calcado === "botina") { const bt = x.cor(L.shoes, dA); membro(x, [{ d: 0, cor: bt, ...pecas(x, [[[ao(Kn, A, 0.6, tras, 2), 23 + 3 * m], [ao(Kn, A, 0.8), 20 + 2 * m], [A.clone(), 19]]]), enfeite: () => line(x.p, [traz(x, ao(Kn, A, 0.62, lado, -24)), traz(x, ao(Kn, A, 0.64)), traz(x, ao(Kn, A, 0.62, lado, 24))], 5 * x.K, sombraAnime(bt)) }], { sombra: false }); }
    if (L.shorts && !L.skirt) {
      const bo = pecas(x, [eng([[H.clone(), 38 + 4 * m], [ao(H, Kn, 0.3), 38 + 6 * m]], gz)]), ex = Kn.clone().sub(H).normalize(), u = ex.clone().cross(Math.abs(ex.y) < 0.9 ? V3(0, 1) : V3(1)).normalize(), v = ex.clone().cross(u), b = ao(H, Kn, 0.72), q3 = x.pj(ao(H, Kn, 0.3)), ro = (39 + 4 * m) * gz;
      const anel = Array.from({ length: 26 }, (_, k) => traz(x, b.clone().addScaledVector(u, Math.cos((k / 26) * Math.PI * 2) * ro * M).addScaledVector(v, Math.sin((k / 26) * Math.PI * 2) * ro * M))), fim = casca([...oval(q3.x, q3.y, (38 + 6 * m) * gz * q3.k, (38 + 6 * m) * gz * q3.k, 18), ...anel]), dx = Math.cos(x.luz) * 11 * x.K, dy = Math.sin(x.luz) * 5 * x.K;
      membro(x, [{ d: 0, cor: x.cor(L.pants, (dH + dK) / 2), pol: [...bo.pol, fim], claro: [...bo.claro, fim.map(([a, c]) => [a + dx, c + dy] as P2)], brilho: [] }], { sombra: false });
    }
  } };
};

// ---- tronco ------------------------------------------------------------------------------------------------------------------------
/** fatias [altura, meia largura, meia profundidade, centro para a frente]: trapézio inclinado, peito largo, cintura fina */
export const fatiasAnat = (c: Corpo): [number, number, number, number][] => {
  const m = c.musculo ?? 0.4, F: [number, number, number, number][] = [[14, 74, 50, 0], [40, 68 + 2 * m, 49, 0], [68, 65 + 3 * m, 47, 1], [96, 71 + 7 * m, 49, 3], [126, 82 + 11 * m, 52, 5], [158, 92 + 14 * m, 55 + 3 * m, 6], [190, 97 + 14 * m, 54 + 3 * m, 4], [212, 93 + 11 * m, 48, 0], [230, 74 + 8 * m, 42, -3], [242, 52 + 8 * m, 37, -4], [249, 38 + 4 * m, 31, -4]];
  const pe = c.peso ?? 0, om = c.ombro ?? 1, bu = c.fem && c.peso !== undefined ? c.busto ?? 0 : 0;
  if (pe || om !== 1 || bu) { const gd = Math.max(0, pe), mg = Math.max(0, -pe); F.forEach((f) => { // gordo: barriga para a frente e para os lados; magro: tudo afina; busto: só volume de perfil
    const b = Math.exp(-(((f[0] - 78) / 58) ** 2)), al = clamp((f[0] - 150) / 60, 0, 1), pei = Math.exp(-(((f[0] - 166) / 20) ** 2)), pes = f[0] > 235 ? 0.4 : 1;
    f[1] *= (1 + (0.16 + 0.36 * b) * gd * pes - 0.15 * mg * pes) * lerp(1, om, al * pes); f[2] = f[2] * (1 + (0.16 + 0.42 * b) * gd * pes - 0.14 * mg * pes) + 9 * bu * pei; f[3] += 17 * b * gd + 9 * bu * pei; }); }
  if (c.fem && c.peso !== undefined && !c.busto) return F.map(([h, w, z, q]) => [h, w * 0.93, z * 0.95, q]); // menina e adolescente: tronco reto, sem busto nenhum
  return c.fem ? F.map(([h, w, z, q]) => [h, w * (h < 30 ? 1.06 : h < 110 ? 0.9 : 0.87), z * (h > 140 && h < 195 ? 1.12 : 0.95), q + (h > 140 && h < 195 ? 5 : 0)]) : F;
};
export type NoTronco = (h: number, a: number, z: number) => V;
/** pinta a camisa: contorno junto com as duas mangas, sombra seca e as cunhas do peito e da cintura. frente: 1 = de frente, -1 = costas */
export const troncoAnat = (x: Ctx, L: Look25, P: Pose25, C: Corpo25, t: P2[], em: NoTronco, frente: number, semManga = false) => {
  const { g, K } = x, c = L.shirt, sh = sombraAnime(c), mg = (semManga ? [] : [0, 1] as (0 | 1)[]).map((i) => pecas(x, [mangaElos(L, C, i)])), m = L.anat!.musculo ?? 0.4;
  const ori = (q: P2[]) => { let a = 0; q.forEach((u, i) => { const v = q[(i + 1) % q.length]; a += u[0] * v[1] - v[0] * u[1]; }); return a < 0 ? [...q].reverse() : q; };
  const path = une([ori(t), ...mg.flatMap((q) => q.pol.slice(0, 1).map(ori))]);
  g.save(); g.lineJoin = "round"; g.save(); g.shadowColor = "rgba(14,10,30,0.34)"; g.shadowBlur = 12; g.shadowOffsetY = 6; g.strokeStyle = contorno(c); g.lineWidth = 5.2 * K; g.stroke(path); g.restore();
  g.fillStyle = sh; g.fill(path); g.clip(path);
  g.save(); g.translate(Math.cos(x.luz) * 22 * K, Math.sin(x.luz) * 13 * K); g.fillStyle = c; g.fill(path); g.restore();
  const forma = (qs: [number, number, number][], al: number) => { g.save(); g.globalAlpha = al; g.fillStyle = sh; g.beginPath(); qs.forEach((q, i) => { const a = traz(x, em(...q)); if (i) g.lineTo(...a); else g.moveTo(...a); }); g.closePath(); g.fill(); g.restore(); };
  const risca = (qs: [number, number, number][], w: number, col: string, al: number) => { g.save(); g.globalAlpha = al; line(x.p, qs.map((q) => traz(x, em(...q))), w * K, col); g.restore(); };
  const f = clamp(frente * 1.6, 0, 1), cst = clamp(-frente * 1.6, 0, 1);
  if (f > 0.05) { // sombra embaixo do peitoral e cunhas de pano saindo da axila e da cintura
    const z = 52;
    for (const s of [-1, 1]) {
      if (L.anat!.busto === undefined) forma([[176, s * 10, z + 4], [168, s * 44, z - 2], [178, s * 84, 24], [160, s * 76, 30], [154, s * 46, z - 4], [162, s * 18, z + 2]], f * (0.12 + 0.6 * m * m));
      forma([[78, s * 70, 14], [62, s * 24, z - 4], [54, s * 70, 14]], f * 0.5); forma([[46, s * 72, 14], [36, s * 36, z - 6], [26, s * 76, 12]], f * 0.45);
    }
    const bu = L.anat!.busto ?? 0; if (bu > 0) for (const s of [-1, 1]) { // busto: sombra macia embaixo, pano que cai dali e o repuxado saindo da axila
      forma([[158, s * 12, z + 8], [146, s * 24, z + 6], [142, s * 42, z + 2], [147, s * 60, z - 8], [160, s * 70, 30], [152, s * 56, z - 4], [149, s * 40, z + 4], [152, s * 24, z + 8]], f * (0.35 + 0.4 * bu));
      forma([[144, s * 46, z], [112, s * 44, z - 4], [144, s * 38, z]], f * 0.4 * bu); forma([[186, s * 78, 20], [174, s * 56, z - 6], [180, s * 78, 20]], f * 0.5 * bu);
    }
    if (!bu) risca([[206, 0, z - 6], [170, 0, z + 4]], 2.6, contorno(c), f * 0.5 * m);
  }
  if (cst > 0.05) { // costas: omoplatas, coluna e as dobras da cintura
    const z = -50;
    for (const s of [-1, 1]) { forma([[204, s * 30, z], [172, s * 26, z - 2], [148, s * 56, z + 8], [166, s * 48, z + 2]], cst * 0.75); forma([[78, s * 70, -14], [64, s * 18, z], [50, s * 70, -14]], cst * 0.7); }
    risca([[190, 0, z], [120, 0, z], [50, 0, z]], 3, sh, cst * 0.7);
  }
  const tz = clamp(Math.abs(P.torcao) / 45, 0, 1), sg = Math.sign(P.torcao), q = frente > 0 ? 1 : -1; // tronco torcido: cunhas na diagonal
  if (tz > 0.1) for (const n of [0, 1, 2]) forma([[64 + n * 24, -sg * q * 66, 24 * q], [92 + n * 28, sg * q * 10, 52 * q], [72 + n * 25, -sg * q * 60, 28 * q]], tz * 0.9);
  g.fillStyle = weave(g); g.fill(path); g.restore();
};
/** pescoço: sai do trapézio (largo embaixo) e entra no crânio, com a sombra do queixo e os dois tendões em V */
export const pescocoAnat = (x: Ctx, L: Look25, C: Corpo25, em: NoTronco, frente: number, gola: P2[]) => {
  const m = L.anat!.musculo ?? 0.4, f = (L.anat!.fem ? 0.84 : 1) * (1 + ((L.anat!.gros ?? 1) - 1) * 0.6), cab = (a: number, b: number, c: number) => C.cabeca.o.clone().addScaledVector(C.cabeca.X, a * M).addScaledVector(C.cabeca.Y, b * M).addScaledVector(C.cabeca.Z, c * M), c = L.skin, b0 = em(240, 0, -2), t0 = cab(0, -34, -10);
  const meio: Elo = [b0.clone().lerp(t0, 0.5), (23 + 5 * m) * f], q0 = pecas(x, [[meio, [t0, (22 + 4 * m) * f]]]), mp = x.pj(meio[0]), base = casca([...gola, ...oval(mp.x, mp.y, meio[1] * mp.k, meio[1] * mp.k, 18)]); // a base é a própria gola: o pescoço sai de dentro dela
  membro(x, [{ d: 0, cor: c, pol: [base, ...q0.pol], claro: [base, ...q0.claro], brilho: q0.brilho, enfeite: () => {
    const q = x.pj(cab(0, -36, 16)); x.g.fillStyle = sombraAnime(c); x.g.beginPath(); x.g.ellipse(q.x, q.y, 46 * q.k, 38 * q.k, 0, 0, 7); x.g.fill();
    if (frente > 0.15) for (const s of [-1, 1]) line(x.p, [traz(x, cab(s * 24, -44, 2)), traz(x, em(250, s * 8, 28))], 2.6 * x.K, contorno(c));
  } }], { sombra: false });
};
