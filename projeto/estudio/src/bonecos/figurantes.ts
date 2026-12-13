// FIGURANTES COM VIDA (guia: pesquisas/Coordenação motora e figurantes.md). Cada um tem um JEITO, faz os próprios tiques na própria hora
// e reage ao que acontece: olha -> entende (muda a cara) -> faz o gesto -> volta. Dois figurantes nunca reagem no mesmo quadro.
// Uso: paperHuman(pen, LOOK, figurante(quadro, { seed: 3, jeito: "nervoso", eventos: [{ f: 90, tipo: "susto", x: 1 }] }));
// É tudo função do quadro e da semente: o mesmo número dá sempre a mesma pessoa.
import { Pose, hash, pose } from "./movimento";
import { Marca, comVida, coordenar } from "./coordenacao";
import type { NomeExpressao } from "./rosto";

type L = 1 | -1;
/** mão do lado s encosta a ponta do dedo num lugar do corpo */
const mao = (s: L, em: NonNullable<Pose["maoR"]>["em"], ponta: number, h: Pose["handR"] = "relaxed", x: { dx?: number; dy?: number; dz?: number } = {}, arm: [number, number] = [30, -110]): Pose =>
  (s > 0 ? { armR: arm, maoR: { em, ponta, ...x }, maoRk: 1, handR: h } : { armL: arm, maoL: { em, ponta, ...x }, maoLk: 1, handL: h });
const cara = (face: NomeExpressao): Pose => ({ face });
export type Feito = { dur: number; marcas: Marca[] };
type Faz = (s: L, r: (n: number) => number) => Feito;

/** um tique = várias marcas (quadro 0 = a mão sai). Todos acabam voltando para a pose de base */
export const TIQUES = {
  cocarCabeca: (s, r) => { const d = 34 + r(1) * 26; return { dur: d + 18, marcas: [{ f: 0, pose: { ...mao(s, "cabeca", 62, "relaxed", {}, [120, 90]), headTilt: -s * 7, ...cara("confuso"), faceAmt: 0.6 }, olhar: [s * 0.3, -0.5], esfrega: [3.4, 4, 8], lado: s }, { f: d, pose: {} }] }; },
  cocarBraco: (s, r) => { const d = 36 + r(1) * 30; return { dur: d + 16, marcas: [{ f: 0, pose: { ...mao(s, "bracoOposto", 62), headTilt: -s * 4 }, olhar: [-s * 0.6, 0.8], esfrega: [3.8, 2, 13], lado: s }, { f: d, pose: {} }] }; },
  cocarPescoco: (s, r) => { const d = 32 + r(1) * 22; return { dur: d + 16, marcas: [{ f: 0, pose: { ...mao(s, "pescoco", 60), headTilt: s * 8 }, olhar: [-s * 0.5, -0.1], esfrega: [3.2, 5, 6], lado: s }, { f: d, pose: {} }] }; },
  cocarBarriga: (s, r) => { const d = 34 + r(1) * 24; return { dur: d + 16, marcas: [{ f: 0, pose: { ...mao(s, "barriga", 58, "relaxed", { dx: -34, dy: -18 }), ...cara("paisagem") }, esfrega: [2.6, 13, 4], lado: s }, { f: d, pose: {} }] }; },
  /** olha para os lados, cutuca, confere o dedo, e limpa na calça como se nada tivesse acontecido */
  cutucarNariz: (s, r) => { const d = 66 + r(1) * 26; return { dur: d + 78, marcas: [{ f: 0, pose: cara("sorrateiro"), olhar: [s * 0.9, 0] }, { f: 13, pose: cara("sorrateiro"), olhar: [-s * 0.9, 0] },
    { f: 26, pose: { ...mao(s, "nariz", 78, "point"), headTilt: s * 4, headPitch: 4, ...cara("paisagem") }, olhar: [0, -0.5], esfrega: [2.1, 3, 4], lado: s }, { f: d, pose: { ...mao(s, "frente", 40, "point", { dx: 34, dy: -6 }), ...cara("curioso") }, olhar: [s * 0.35, 0.5], lado: s },
    { f: d + 24, pose: { ...mao(s, "bolso", 40, "relaxed", { dy: -4 }), ...cara("assobiando") }, olhar: [-s * 0.6, -0.5], esfrega: [2.2, 2, 12], lado: s }, { f: d + 56, pose: {} }] }; },
  cocarNariz: (s) => ({ dur: 44, marcas: [{ f: 0, pose: { ...mao(s, "nariz", 72, "point"), face: "nojo", faceAmt: 0.3 }, esfrega: [4, 6, 2], lado: s }, { f: 28, pose: {} }] }),
  cocarOlho: (s) => ({ dur: 52, marcas: [{ f: 0, pose: { ...mao(s, "olhos", 48, "fist"), face: "sono", faceAmt: 0.7, headTilt: s * 4 }, esfrega: [2.4, 6, 3], lado: s }, { f: 36, pose: {} }] }),
  bocejar: (s) => ({ dur: 84, marcas: [{ f: 0, pose: { headPitch: 8, lift: -3, ...cara("bocejo") }, dur: 18 }, { f: 12, pose: { ...mao(s, "boca", 52, "open"), headPitch: 12, lean: -2, ...cara("bocejo") }, dur: 16, lado: s }, { f: 54, pose: { face: "sono", faceAmt: 0.6, headPitch: -5 }, dur: 18 }, { f: 72, pose: {} }] }),
  /** a cabeça vai para trás puxando o ar, e desce de uma vez no braço */
  espirrar: (s) => ({ dur: 74, marcas: [{ f: 0, pose: { face: "nojo", faceAmt: 0.5, headPitch: 14, lean: -2 }, olhar: [0, -0.7], dur: 14 }, { f: 13, pose: { ...mao(s, "boca", 30, "fist"), headPitch: 18, lean: -3, lift: -4, ...cara("esforco") }, dur: 13, lado: s },
    { f: 29, pose: { ...mao(s, "boca", 30, "fist"), headPitch: -18, lean: s * 4, lift: 10, legL: [5, 0.22], legR: [5, 0.22], ...cara("gritando") }, dur: 5, lado: s }, { f: 42, pose: { ...mao(s, "nariz", 74, "point"), face: "tonto", faceAmt: 0.5 }, esfrega: [3.5, 5, 1], lado: s }, { f: 62, pose: {} }] }),
  olharRelogio: (s, r) => { const d = 28 + r(1) * 16; return { dur: d + 16, marcas: [{ f: 0, pose: { ...mao(s, "frente", 30, "fist", { dx: -14, dy: 12 }), ...cara("irritado"), faceAmt: 0.6 }, olhar: [s * 0.15, 0.85], lado: s }, { f: d, pose: {}, olhar: [-s * 0.7, -0.2] }, { f: d + 22, pose: {} }] }; },
  ajeitarCabelo: (s) => ({ dur: 48, marcas: [{ f: 0, pose: { ...mao(s, "testa", 64, "open", { dx: -10, dy: 4 }), headTilt: s * 5 }, lado: s }, { f: 13, pose: { ...mao(s, "testa", 64, "open", { dx: 30, dy: -34 }), headTilt: -s * 5, headPitch: 6 }, lado: s, dur: 12 }, { f: 30, pose: {} }] }),
  limparSuor: (s) => ({ dur: 56, marcas: [{ f: 0, pose: { ...mao(s, "testa", 40, "relaxed", { dx: -34 }), face: "alivio" }, lado: s }, { f: 14, pose: { ...mao(s, "testa", 40, "relaxed", { dx: 26 }), face: "alivio", headTilt: -s * 4 }, lado: s, dur: 13 }, { f: 32, pose: { [s > 0 ? "armR" : "armL"]: [34, -10], [s > 0 ? "handR" : "handL"]: "open" } as Pose, lado: s, dur: 11 }, { f: 44, pose: {} }] }),
  baterPe: (s, r) => { const d = 60 + r(1) * 50; return { dur: d + 12, marcas: [{ f: 0, pose: { ...pose("bracosCruzados"), ...cara("irritado"), faceAmt: 0.7 }, pe: [3, s], lado: s }, { f: d, pose: {} }] }; },
  trocarPeso: (s) => ({ dur: 70, marcas: [{ f: 0, pose: { lean: s * 3.5, headTilt: -s * 3, legL: s > 0 ? [7, 0.16] : [1, 0], legR: s > 0 ? [1, 0] : [7, 0.16] }, dur: 18 }] }),
  maoNaCintura: (s, r) => { const d = 60 + r(1) * 50; return { dur: d + 16, marcas: [{ f: 0, pose: { ...(s > 0 ? { armR: [34, -92], maoR: { em: "quadril" }, maoRk: 1, handR: "fist" } : { armL: [34, -92], maoL: { em: "quadril" }, maoLk: 1, handL: "fist" }), lean: -s * 2.5, legL: s > 0 ? [2, 0] : [8, 0.12], legR: s > 0 ? [8, 0.12] : [2, 0] } as Pose, lado: s }, { f: d, pose: {} }] }; },
  esfregarMaos: (s, r) => { const d = 40 + r(1) * 24; return { dur: d + 16, marcas: [{ f: 0, pose: { ...mao(1, "peito", 30, "relaxed", { dx: -2, dy: 62, dz: 34 }), ...mao(-1, "peito", 30, "relaxed", { dx: -2, dy: 70, dz: 30 }), ...cara("preocupado"), faceAmt: 0.6 }, olhar: [s * 0.4, 0.7], esfrega: [2.6, 4, 12], lado: s }, { f: d, pose: {} }] }; },
  suspirar: (s) => ({ dur: 60, marcas: [{ f: 0, pose: { lift: -5, headPitch: 6, armL: [13, -8], armR: [13, -8] }, dur: 16 }, { f: 18, pose: { lift: 6, lean: s * 1.5, headPitch: -9, face: "entediado", legL: [3, 0.08], legR: [3, 0.08] }, dur: 20 }, { f: 46, pose: {} }] }),
  olharEmVolta: (s, r) => { const a = 22 + r(1) * 14, b = a + 24 + r(2) * 14; return { dur: b + 16, marcas: [{ f: 0, pose: { turn: s * 0.18 }, olhar: [s, -0.1] }, { f: a, pose: { turn: -s * 0.2, face: "curioso" }, olhar: [-s, 0], dur: 16 }, { f: b, pose: {} }] }; },
  espreguicar: (s) => ({ dur: 92, marcas: [{ f: 0, pose: { armL: [158, 18], armR: [164, 12], handL: "fist", handR: "fist", lift: -7, lean: -s * 3, headPitch: 10, ...cara("bocejo") }, dur: 27, lado: s }, { f: 34, pose: { armL: [150, 34], armR: [168, 8], handL: "fist", handR: "open", lift: -8, lean: s * 4, headPitch: 10, ...cara("bocejo") }, dur: 14, lado: s }, { f: 54, pose: { ...cara("alivio"), lift: 4 }, dur: 25 }, { f: 82, pose: {} }] }),
} satisfies Record<string, Faz>;
export type Tique = keyof typeof TIQUES;
export const NOMES_TIQUES = Object.keys(TIQUES) as Tique[];

/** o jeito da pessoa: cara de base, de quanto em quanto tempo faz algo (segundos) e o que costuma fazer (peso do sorteio) */
export const JEITOS = {
  comum: { face: "neutro", pausa: [1.6, 4], calma: 1, faz: { trocarPeso: 4, olharEmVolta: 3, cocarNariz: 1, cocarBraco: 1, maoNaCintura: 2, ajeitarCabelo: 1, cocarCabeca: 1 } },
  nervoso: { face: "preocupado", pausa: [0.5, 1.6], calma: 1.5, faz: { esfregarMaos: 4, limparSuor: 2, cocarPescoco: 3, olharEmVolta: 3, baterPe: 1, cocarBraco: 2 } },
  entediado: { face: "entediado", pausa: [1, 3], calma: 0.8, faz: { suspirar: 4, cutucarNariz: 2, bocejar: 2, trocarPeso: 3, maoNaCintura: 2, cocarBarriga: 1 } },
  impaciente: { face: "irritado", pausa: [0.6, 1.8], calma: 1.2, faz: { baterPe: 5, olharRelogio: 4, suspirar: 2, maoNaCintura: 2 } },
  coceira: { face: "neutro", pausa: [0.2, 0.9], calma: 1.2, faz: { cocarBraco: 4, cocarCabeca: 4, cocarPescoco: 3, cocarBarriga: 3 } },
  distraido: { face: "paisagem", pausa: [1, 2.6], calma: 0.9, faz: { cutucarNariz: 4, olharEmVolta: 2, cocarCabeca: 2, cocarBarriga: 2 } },
  sonolento: { face: "sono", pausa: [0.8, 2.4], calma: 0.7, faz: { bocejar: 4, cocarOlho: 3, espreguicar: 2, suspirar: 1 } },
  alergico: { face: "neutro", pausa: [0.8, 2.2], calma: 1, faz: { espirrar: 4, cocarNariz: 4, cocarOlho: 2, cocarBraco: 1 } },
  vaidoso: { face: "convencido", pausa: [1, 2.8], calma: 1, faz: { ajeitarCabelo: 5, maoNaCintura: 3, trocarPeso: 2, olharEmVolta: 1 } },
} satisfies Record<string, { face: NomeExpressao; pausa: [number, number]; calma: number; faz: Partial<Record<Tique, number>> }>;
export type Jeito = keyof typeof JEITOS;

export type TipoEvento = "susto" | "graca" | "nojo" | "medo" | "comemora" | "curiosidade" | "pena" | "duvida";
/** x = de que lado aconteceu (-1 esquerda .. 1 direita da tela), y = altura (-1 alto .. 1 chão), perto = 0 longe .. 1 do lado */
export type Evento = { f: number; tipo: TipoEvento; x?: number; y?: number; perto?: number; dur?: number };
const os2 = (em: NonNullable<Pose["maoR"]>["em"], ponta: number, h: Pose["handR"], x: { dx?: number; dy?: number; dz?: number } = {}): Pose => ({ ...mao(1, em, ponta, h, x), ...mao(-1, em, ponta, h, x) });
/** gestos possíveis de cada reação: cada pessoa escolhe um */
const GESTOS: Record<TipoEvento, ((s: L) => Pose)[]> = {
  susto: [() => ({ ...pose("susto"), lift: -14, face: "surpresaAssustada" }), (s) => ({ ...mao(s, "boca", 50, "open"), lean: -s * 4, face: "choque" }), () => ({ ...os2("bochecha", 60, "open"), face: "panico" }), (s) => ({ ...mao(s, "coracao", 30, "open"), lean: -s * 5, face: "surpresa" })],
  graca: [(s) => ({ ...mao(s, "coracao", 30, "open"), face: "rindo", headPitch: 12, lean: -s * 4 }), () => ({ ...pose("rindoBarriga"), face: "rindo" }), (s) => ({ ...mao(s, "boca", 50, "open"), face: "rindo", headTilt: s * 6 }), (s) => ({ [s > 0 ? "armR" : "armL"]: [78, 8], [s > 0 ? "handR" : "handL"]: "point", face: "rindo", lean: -s * 3 }) as Pose],
  nojo: [(s) => ({ ...mao(s, "nariz", 46, "fist"), lean: -s * 5, face: "nojo" }), (s) => ({ [s > 0 ? "armR" : "armL"]: [52, 70], [s > 0 ? "handR" : "handL"]: "open", lean: -s * 6, face: "nojo" }) as Pose],
  medo: [() => ({ ...os2("boca", 46, "fist", { dx: 10 }), legL: [4, 0.22], legR: [4, 0.22], face: "medo" }), () => ({ ...pose("maosNaCabeca"), face: "panico" }), (s) => ({ ...mao(s, "olhos", 56, "open", { dx: -10 }), lean: -s * 6, face: "medo" })],
  comemora: [() => ({ ...pose("comemorando"), face: "empolgado" }), (s) => ({ [s > 0 ? "armR" : "armL"]: [160, 6], [s > 0 ? "handR" : "handL"]: "fist", lift: -8, face: "sorrisao" }) as Pose, () => ({ ...os2("peito", 34, "open", { dx: -6, dy: 20, dz: 40 }), face: "admiracao" })],
  curiosidade: [(s) => ({ lean: s * 7, headTilt: s * 5, face: "curioso" }), (s) => ({ ...mao(s, "queixo", 44, "fist"), lean: s * 3, face: "curioso" }), (s) => ({ ...mao(s, "testa", 52, "relaxed", { dx: 8, dy: -14 }), lean: s * 4, face: "curioso" })],
  pena: [(s) => ({ ...mao(s, "coracao", 30, "open"), headTilt: s * 8, face: "tristeza" }), () => ({ lean: 2, headTilt: 6, headPitch: -5, face: "preocupado" })],
  duvida: [() => ({ ...pose("deOmbros"), face: "confuso" }), (s) => ({ ...mao(s, "cabeca", 62, "relaxed", {}, [120, 90]), headTilt: -s * 8, face: "confuso" }), (s) => ({ ...mao(s, "queixo", 44, "fist"), face: "cetico" })],
};

export type Figurante = { seed: number; jeito?: Jeito; /** pose de base (sentado, segurando algo, virado) */ base?: Pose; eventos?: Evento[]; /** quadro em que a vida começa (cada um já entra no meio de algo) */ inicio?: number; /** 0..1: quanto mais longe ou menos importante, mais calmo */ presenca?: number; /** gente dos dois lados (fila, plateia): só gestos perto do corpo, para o braço não atravessar o vizinho */ apertado?: boolean; /** faz só isto, nesta ordem (para cena marcada) */ roteiro?: [number, Tique, (1 | -1)?][] };
/** as marcas (tiques e reações) dessa pessoa até o quadro f, com o nome do que está fazendo */
export const agenda = (f: number, c: Figurante): { marcas: Marca[]; fazendo: string } => {
  const J = JEITOS[c.jeito ?? "comum"], r = (n: number) => hash(c.seed * 17.3 + n * 3.71), ocupada = (c.base?.propL ? -1 : 0) + (c.base?.propR ? 1 : 0), largo: Tique[] = ["espreguicar", "limparSuor"], lista = (Object.entries(J.faz) as [Tique, number][]).filter(([n]) => !c.apertado || !largo.includes(n)), total = lista.reduce((a, [, w]) => a + w, 0);
  const B: { f: number; fim: number; nome: string; marcas: Marca[] }[] = [];
  const poe = (t: number, nome: Tique, s: L, i: number) => { const q = (TIQUES[nome] as Faz)(s, (n) => r(i * 11 + n)); B.push({ f: t, fim: t + q.dur, nome, marcas: q.marcas.map((m) => ({ ...m, f: m.f + t })) }); return t + q.dur; };
  const quando = (e: Evento, i: number) => { const t = e.f + 4 + Math.round(r(900 + i) * 13 + (1 - (e.perto ?? 0.5)) * 8); return [t, t + 9 + (e.dur ?? 46) * (0.75 + 0.6 * r(920 + i))] as const; }, janelas = (c.eventos ?? []).map(quando);
  if (c.roteiro) c.roteiro.forEach(([t, n, s], i) => poe(t, n, s ?? 1, i));
  else {
    let t = (c.inicio ?? -90) + r(1) * 70, ult = ""; const folga = 1 + (1 - (c.presenca ?? 1)) * 1.5;
    for (let i = 0; i < 400 && t < f + 12; i++) {
      for (const [a, b] of janelas) if (t > a - 14 && t < b + 22) t = b + 22 + r(i + 700) * 22; // depois do susto, a vida volta
      let v = r(i * 5 + 2) * total, nome: Tique = lista[0][0]; for (const [n, w] of lista) { v -= w; if (v <= 0) { nome = n; break; } }
      if (nome === ult && lista.length > 1) nome = lista[(lista.findIndex(([n]) => n === nome) + 1) % lista.length][0]; // nunca o mesmo tique duas vezes seguidas
      const s: L = ocupada === 1 ? -1 : ocupada === -1 ? 1 : r(i * 5 + 3) < 0.62 ? 1 : -1; ult = nome; t = poe(t, nome, s, i) + (J.pausa[0] + (J.pausa[1] - J.pausa[0]) * r(i * 5 + 4)) * 18 * folga;
    }
  }
  // reações: cortam o tique no meio e seguram até passar
  (c.eventos ?? []).forEach((e, i) => {
    const [t, fim] = janelas[i], x = e.x ?? 0, s: L = ocupada === 1 ? -1 : ocupada === -1 ? 1 : x ? (x > 0 ? 1 : -1) : r(910 + i) < 0.5 ? 1 : -1, perto1 = (p: Pose) => Math.max(...[p.armL, p.armR].map((a) => (a && a[0] > 45 && a[0] < 130 ? 1 : 0))) === 0, todos = GESTOS[e.tipo], g = c.apertado ? todos.filter((q) => perto1(q(1))) : todos, o: [number, number] = [x * 0.95, e.y ?? 0];
    const pronta = g[(Math.floor(Math.abs(c.seed)) + i + (e.tipo.length % 3)) % g.length](s);
    for (const b of B) if (b.fim > t && b.f < fim + 10) { b.marcas = b.f >= t - 2 ? [] : b.marcas.filter((m) => m.f < t - 2); if (b.f >= t - 2) b.nome = ""; else b.fim = t; }
    B.push({ f: t - 4, fim: fim + 18, nome: e.tipo, marcas: [{ f: t, pose: { turn: (c.base?.turn ?? 0) * 0.5 + x * 0.22, face: e.tipo === "graca" || e.tipo === "comemora" ? "curioso" : "surpresa", faceAmt: 0.7 }, olhar: o, dur: 9 }, { f: t + 9, pose: { turn: (c.base?.turn ?? 0) * 0.6 + x * 0.2, ...pronta }, olhar: o, lado: s, dur: e.tipo === "susto" || e.tipo === "medo" ? 8 : 12, sacode: e.tipo === "graca" ? [3.6, 5] : e.tipo === "medo" ? [9, 1.6] : e.tipo === "susto" ? [8, 1] : undefined }, { f: fim, pose: { turn: c.base?.turn ?? 0 }, olhar: [x * 0.5, o[1] * 0.5], dur: 16 }, { f: fim + 26, pose: {} }] });
  });
  const marcas = B.flatMap((b) => b.marcas), agora = B.filter((b) => b.nome && f >= b.f - 2 && f < b.fim).pop();
  return { marcas, fazendo: agora?.nome ?? "parado" };
};
export const figurante = (f: number, c: Figurante): Pose => {
  const J = JEITOS[c.jeito ?? "comum"], base: Pose = { ...pose("parado"), face: J.face, ...c.base };
  return comVida(coordenar(base, agenda(f, c).marcas, f), f, c.seed, J.calma * (c.presenca ?? 1));
};
