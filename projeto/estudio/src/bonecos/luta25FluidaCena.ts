// CENA: Ivou x Davi no campinho (2.5D, 60 quadros por segundo). Três planos: luta de mão, espadas com água e fogo, e o domínio com a faísca.
// O tempo `t` é o do vídeo em q (30 por segundo); `q` é o da ação, que desacelera nos golpes. A câmera anda em `t`, então nunca para.
import * as THREE from "three";
import { IVOU } from "../videos/ivou5/cast";
import { DAVI_CIBER } from "../videos/davi9/cast";
import type { PaperLook } from "../videos/microondas/paper";
import { Acao2, K, METRO, PF } from "./acoesPlus";
import { desenharArma } from "./armas";
import { tremorLuta } from "./cameraLuta";
import { anelChoque, faiscas, poeira } from "./efeitos2d";
import { estrelaAcerto } from "./efeitosLuta";
import { Luz2, RGB, telaLimpa } from "./efeitosScifi";
import { vestir } from "./estilos";
import { look25, telaEscala } from "./estilos25";
import { Evento25, Pessoa25, figurante25 } from "./figurantes25";
import { CHAO, telaCom } from "./giro25Cena";
import { GUARDA, GUARDA_ARMA, bloqueio, carregarPoder, chuteGiratorio, direto, esquivaBaixo, esquivaTras, guarda, investida, jab, lancado, reacaoLeve, reacaoMedia, uppercut, voadora } from "./luta";
import { Acerto25, Estado25, Op25, acertar25, emOrdem25, estado25, fluido25, lutador25, pontoEm25, rostos as rostos0, sino } from "./luta25";
import { Marca, curva, emTempo, tempoGolpe } from "./luta60";
import { Cam3, Luz3, enquadrar } from "./lutaScifiCena";
import type { Pose } from "./movimento";
import { clamp, lerp } from "./papel";
import { Corpo25, Look25, M, Tela, boneco25, esqueleto, naTela, sombra25 } from "./papel25";
import { infoDe } from "./ponte25";
import { DOMINIOS, Elemento, cubos, dominio, faiscaNegra, fitaElemento, fumaca, pressao, somEscrito, tintaPB } from "./poderesMundo";
import { NARA } from "../videos/ivou5/cast";

type G = CanvasRenderingContext2D; type P2 = [number, number]; type V = THREE.Vector3;
const W = 1080, H = 1920, [CX, CY, CZ] = CHAO, sm = (a: number, b: number, x: number) => sino((x - a) / (b - a || 1)), A = (nome: string, chaves: Acao2["chaves"], dur = 400): Acao2 => ({ nome, dur, chaves });
export const L_IVOU = look25({ ...IVOU, patch: undefined } as PaperLook, { musculo: 0.6 }), L_DAVI = look25(DAVI_CIBER as PaperLook, { musculo: 0.55 });

/** lutador gritando não precisa do "!" em cima da cabeça o tempo todo */
const rostos: typeof rostos0 = (...a) => { const f = rostos0(...a); return (q) => { const r = f(q); return { ...r, fx: { ...r.fx, exclaim: 0 } }; }; };
// ---- planos -----------------------------------------------------------------------------------------------------------------------------
export const PLANOS = [{ n: "mao", dur: 222 }, { n: "espadas", dur: 152 }, { n: "final", dur: 128 }] as const;
const INI = PLANOS.map((_, i) => PLANOS.slice(0, i).reduce((s, p) => s + p.dur, 0));
export const L25F_Q = PLANOS.reduce((s, p) => s + p.dur, 0), L25F_DUR = L25F_Q * 2;
const planoDe = (t: number) => { let i = 0; while (i < PLANOS.length - 1 && t >= INI[i + 1]) i++; return i; };

// ---- atuação -----------------------------------------------------------------------------------------------------------------------------
const espada = (x: Pose) => PF({ ...GUARDA_ARMA, ...x }), ALTO = espada({ lean: -10, fwdL: [152, 112], fwdR: [142, 106] }), CORTA = espada({ lean: 16, fwdL: [80, 40], fwdR: [80, 45], legR: [30, 0.42], legL: [26, 0.08] }), BAIXO = espada({ lean: 22, fwdL: [48, 30], fwdR: [48, 34], legR: [32, 0.5], legL: [28, 0.1] }), SOBE = espada({ lean: -8, fwdL: [126, 92], fwdR: [122, 90], legR: [20, 0.1], legL: [22, 0.05] }), APARA = espada({ lean: -12, fwdL: [92, 122], fwdR: [84, 116], legR: [22, 0.4], legL: [24, 0.3] });
const S1 = A("s1", [K(0, GUARDA_ARMA, { x: 0 }, { punho: 0 }), K(11, ALTO, { x: -14 }, { punho: -34 }), K(14, CORTA, { x: 84 }, { punho: 74 }), K(18, BAIXO, { x: 100 }, { punho: 90 }), K(25, { ...BAIXO, lean: 26 }, { x: 104 }, { punho: 96 }), K(28, SOBE, { x: 176 }, { punho: -6 }), K(34, ALTO, { x: 186 }, { punho: -30 }), K(41, { ...ALTO, lean: -14 }, { x: 190 }, { punho: -40 }), K(44, CORTA, { x: 270 }, { punho: 76 }), K(49, BAIXO, { x: 280 }, { punho: 90 }),
  K(59, APARA, { x: 262 }, { punho: 4 }), K(64, { ...APARA, lean: -18 }, { x: 170 }, { punho: 0 }), K(75, { ...APARA, lean: -10 }, { x: 130 }, { punho: -6 }), K(90, ALTO, { x: 100 }, { punho: -30 }), K(106, { ...ALTO, lean: -20, legR: [10, 0.5], legL: [30, 0.4] }, { x: 84 }, { punho: -50 }), K(110, CORTA, { x: 225 }, { punho: 76 }), K(116, BAIXO, { x: 242 }, { punho: 92 }), K(136, { ...BAIXO, lean: 14 }, { x: 246 }, { punho: 86 }), K(154, GUARDA_ARMA, { x: 225 }, { punho: 10 })]);
const S2 = A("s2", [K(0, GUARDA_ARMA, { x: 0 }, { punho: 0 }), K(10, GUARDA_ARMA, { x: 0 }), K(14, espada({ lean: -22, legR: [30, 0.2], legL: [4, 0.4], fwdL: [60, 120], fwdR: [50, 110] }), { x: -96 }, { punho: -10 }), K(22, GUARDA_ARMA, { x: -120 }), K(28, espada({ lean: 28, legR: [36, 0.95], legL: [28, 0.85], fwdL: [50, 120], fwdR: [44, 110] }), { x: -120 }, { punho: 10 }), K(36, espada({ lean: 18, legR: [30, 0.6], legL: [26, 0.5] }), { x: -130 }), K(42, APARA, { x: -134 }, { punho: 0 }), K(47, { ...APARA, lean: -18 }, { x: -196 }, { punho: 4 }),
  K(54, ALTO, { x: -190 }, { punho: -36 }), K(58, CORTA, { x: -96 }, { punho: 76 }), K(63, BAIXO, { x: -70 }, { punho: 92 }), K(72, SOBE, { x: -60 }, { punho: -8 }), K(84, ALTO, { x: -90 }, { punho: -30 }), K(106, { ...ALTO, lean: -20, legR: [10, 0.5], legL: [30, 0.4] }, { x: -110 }, { punho: -50 }), K(110, CORTA, { x: -50 }, { punho: 76 }), K(116, BAIXO, { x: -34 }, { punho: 92 }), K(136, { ...BAIXO, lean: 14 }, { x: -30 }, { punho: 86 }), K(154, GUARDA_ARMA, { x: -50 }, { punho: 10 })]);
const CARGA = (d = 14): Acao2 => A("carga", [K(0, GUARDA), K(d * 0.6, PF({ ...GUARDA, lean: -12, fwdR: [-46, 70], fwdL: [60, 110], legL: [30, 0.45], legR: [14, 0.4] })), K(d, PF({ ...GUARDA, lean: -16, fwdR: [-58, 60], fwdL: [66, 104], legL: [32, 0.5], legR: [16, 0.45] }))], d);
const L1 = emTempo("l25a", [[0, guarda()], [12, investida({ dist: 0.75 })], [34, direto(), 50], [52, esquivaTras({ dist: 0.55 })], [72, voadora({ dist: 1.25 })], [112, jab(), 40], [121, jab(), 40], [130, chuteGiratorio(), 60], [157, bloqueio({ chega: 6 })], [176, uppercut({ avanco: 0.45 })], [204, guarda()]] as Marca[]);
const L2 = emTempo("l25b", [[0, guarda()], [15, bloqueio({ chega: 6, forca: "leve" })], [34, bloqueio({ chega: 7, forca: "leve" })], [48, chuteGiratorio(), 40], [86, reacaoMedia()], [104, guarda()], [116, reacaoLeve()], [125, reacaoLeve()], [140, reacaoMedia()], [156, direto(), 150], [186, lancado({ dist: 1, alt: 0.6, caido: 90 })]] as Marca[]);
const F1 = emTempo("f25a", [[0, guarda()], [14, esquivaBaixo({ segura: 4 })], [34, CARGA(26)], [60, investida({ dist: 1.1 })], [92, guarda()]] as Marca[]);
const F2 = emTempo("f25b", [[0, carregarPoder({ dur: 40 })], [44, guarda()], [69, lancado({ dist: 0.6, alt: 0.75, caido: 90 })]] as Marca[]);

type Cena = { q: number; a: Op25; b: Op25; hits: { f: number; p: V; z: number }[]; gs: { f: number; dur: number; vel?: number }[] };
const base = (id: string, look: Look25, acao: Acao2, q: number, x: number, d: 1 | -1, m: Partial<Op25> = {}): Op25 => ({ id, look, acao, q, x: CX + x, z: CZ, chao: CY, d, seed: d > 0 ? 1 : 2, ...m });
const BRAVO = rostos([[0, "determinado"], [14, "esforco"], [30, "determinado"], [50, "surpresa"], [66, "gritando"], [104, "determinado"], [128, "furioso"], [158, "esforco"], [178, "gritando"], [210, "determinado"]]), DELE = rostos([[0, "serio"], [20, "esforco"], [48, "furioso"], [84, "choque"], [104, "furioso"], [116, "esforco"], [138, "choque"], [154, "gritando"], [184, "tonto"]]);
export const cena = (t: number): Cena => {
  const i = planoDe(t), l = t - INI[i];
  if (PLANOS[i].n === "mao") {
    const G1: Acerto25[] = [{ f: 21, com: "mao1" }, { f: 41, com: "mao1" }, { f: 58, com: "pe1", de: "b" }, { f: 85, com: "pe1" }, { f: 116, com: "mao0" }, { f: 125, com: "mao0" }, { f: 140, com: "pe1" }, { f: 163, com: "mao1", de: "b" }, { f: 186, com: "mao1", alto: 1.45 }], gs = [{ f: 21, dur: 6, vel: 0.35 }, { f: 85, dur: 9, vel: 0.2 }, { f: 141, dur: 8, vel: 0.28 }, { f: 187, dur: 16, vel: 0.08 }], q = tempoGolpe(l, gs);
    const b0 = base("dm", L_DAVI, L2, q, 0.75, -1, { rosto: DELE }), a0 = base("im", L_IVOU, L1, q, -0.75, 1, { rosto: BRAVO }), R = acertar25(a0, b0, G1), z = [110, 80, 0, 150, 70, 70, 150, 90, 210];
    return { q, a: { ...a0, x: R.x, miras: R.mirasA }, b: { ...b0, miras: R.mirasB }, hits: R.hits.map((h, j) => ({ ...h, z: z[j] })), gs };
  }
  if (PLANOS[i].n === "espadas") {
    const gs = [{ f: 44, dur: 6, vel: 0.3 }, { f: 59, dur: 6, vel: 0.3 }, { f: 121, dur: 14, vel: 0.1 }], q = tempoGolpe(l, gs), a = base("ie", L_IVOU, S1, q, -1.25, 1, { arma: "laminaCurva", opArma: { cor: "#8fd6f2" }, rosto: rostos([[0, "determinado"], [38, "gritando"], [56, "esforco"], [80, "serio"], [106, "gritando"]]) }), b = base("de", L_DAVI, S2, q, 0.62, -1, { arma: "laminaCurva", opArma: { cor: "#ffb04a" }, rosto: rostos([[0, "serio"], [12, "surpresa"], [34, "esforco"], [54, "gritando"], [80, "furioso"], [106, "gritando"]]) });
    const meio = (f: number) => pontoEm25(a, f, "peito").clone().lerp(pontoEm25(b, f, "peito"), 0.5).add(new THREE.Vector3(0, 0.12, 0)); return { q, a, b, hits: [44, 59, 111].map((f, j) => ({ f, p: meio(f), z: [90, 100, 190][j] })), gs };
  }
  const gs = [{ f: 70, dur: 16, vel: 0.07 }], q = tempoGolpe(l, gs), b0 = base("df", L_DAVI, F2, q, 0.95, -1, { rosto: rostos([[0, "serio"], [16, "gritando"], [44, "sorrisoNervoso"], [62, "panico"], [72, "tonto"]]) }), a0 = base("if", L_IVOU, F1, q, -1.0, 1, { rosto: rostos([[0, "surpresaAssustada"], [20, "esforco"], [36, "determinado"], [54, "furioso"], [60, "gritando"], [92, "determinado"]]) }), R = acertar25(a0, b0, [{ f: 69, com: "mao1", alto: 1.12 }]);
  return { q, a: { ...a0, x: R.x, miras: R.mirasA }, b: b0, hits: [{ ...R.hits[0], z: 0 }], gs };
};

// ---- câmera: gira em volta da luta no tempo do vídeo e nunca perde ninguém -----------------------------------------------------------------
const memCam = new Map<string, Cam3>();
export const cam25f = (t: number): Cam3 => {
  const ch = t.toFixed(2); if (memCam.has(ch)) return memCam.get(ch)!; const i = planoDe(t), l = t - INI[i], fim = INI[i] + PLANOS[i].dur - 0.01; let x0 = 0, x1 = 0, y1 = 0, p = 0;
  for (let k = -6; k <= 6; k++) { const s = clamp(t + k * 2, INI[i], fim), w = 1 + Math.cos((k / 7) * Math.PI), c = cena(s), X = [c.a, c.b].flatMap((o) => (["cabeca", "centro", "pe0", "pe1"] as const).map((n) => pontoEm25(o, c.q, n))); x0 += w * Math.min(...X.map((v) => v.x)); x1 += w * Math.max(...X.map((v) => v.x)); y1 += w * Math.max(...X.map((v) => v.y)); p += w; } x0 /= p; x1 /= p; y1 = y1 / p + 0.25;
  const az = [curva(l, [[0, 58], [40, 34], [90, -24], [140, -52], [185, -40], [222, -16]]), curva(l, [[0, -56], [60, -20], [100, 30], [152, 48]]), curva(l, [[0, 44], [50, 56], [72, 22], [128, -34]])][i], el = [curva(l, [[0, 7], [60, 3], [130, 12], [186, 3], [222, 7]]), curva(l, [[0, 4], [70, 14], [152, 3]]), curva(l, [[0, 4], [60, 2], [128, 9]])][i], pts: [number, number, number][] = [];
  for (const x of [x0 - 0.16, x1 + (i === 2 ? 0.16 + 0.34 * sm(66, 92, l) : 0.16)]) for (const z of [CZ - 0.25, CZ + 0.25]) pts.push([x, CY, z], [x, y1, z]);
  const c = cena(t), b = enquadrar(pts.map((v) => v.map((n) => Math.round(n * 2000) / 2000) as [number, number, number]), Math.round(az * 50) / 50, Math.round(el * 50) / 50, 40, 0, i === 2 ? [40, 340, 1040, 1420] : [60, 360, 1020, 1400]), [dx, dy] = tremorLuta(c.q, [...c.hits.map((h) => ({ f: h.f, forca: i === 2 ? 1 : h.z / 230 })), ...(i === 2 ? [{ f: 20, forca: 0.7 }, { f: 72, forca: 1 }] : [])], { px: 22 }), m = new THREE.Vector3(...b.pos).distanceTo(new THREE.Vector3(...b.look)) / 2600;
  const r: Cam3 = { ...b, pos: [b.pos[0] + dx * m, b.pos[1] + dy * m, b.pos[2]], look: [b.look[0] + dx * m, b.look[1] + dy * m, b.look[2]] }; if (memCam.size > 900) memCam.clear(); memCam.set(ch, r); return r;
};
export const luzes25f = (t: number): Luz3[] => { const c = cena(t), r: Luz3[] = []; for (const h of c.hits) if (c.q >= h.f && c.q < h.f + 9) r.push({ pos: [h.p.x, h.p.y, h.p.z + 0.2], cor: planoDe(t) === 2 ? "#ff5a6a" : "#ffe2a0", raio: 5, k: 1.1 * Math.exp(-(c.q - h.f) / 3) }); return r; };

// ---- plateia: gente com a roupa de cada lugar, tiques próprios e reação a cada golpe forte -----------------------------------------------------
const v = (b: PaperLook, r: Parameters<typeof vestir>[1], o: Record<string, unknown> = {}, m: Record<string, unknown> = {}, e: Record<string, unknown> = {}) => { const x = vestir({ ...b, ...m } as PaperLook, r, o); return look25({ ...x, estilo: { ...x.estilo, ...e } } as PaperLook); }, I0 = { ...IVOU, patch: undefined } as PaperLook, N0 = NARA as PaperLook;
const GOLPES_FORTES = [[21, "susto"], [86, "comemora"], [142, "susto"], [190, "comemora"], [INI[1] + 46, "susto"], [INI[1] + 113, "susto"], [INI[2] + 20, "medo"], [INI[2] + 76, "comemora"]] as [number, Evento25["tipo"]][];
const PLATEIA: { L: Look25; x: number; z: number; p: Pessoa25; segura?: { l?: never; r?: never } }[] = ([
  [v(N0, "baiana", { chapeu: "gele", chapeuCor: "#e8c33a" }), -2.6, "curioso", undefined], [v(I0, "gaucho", { chapeu: "gaucho", chapeuCor: "#3a2a20" }, { hair: "#4a3a30", barba: "bigodao" }, { peso: 0.5 }), -1.55, "tranquilo", { l: "xicara" }], [v({ ...I0, idade: "crianca", hairStyle: "espetado", hair: "#2a201a", skin: "#a8673f" } as PaperLook, "hiphop"), -0.6, "nervoso", undefined],
  [v(N0, "quimono", {}, { hairStyle: "coque", skin: "#f0cfae", hair: "#1c1414" }), 0.45, "comum", undefined], [v(I0, "dashiki", { chapeu: "kufi" }, { skin: "#5c3a24", hair: "#141010" }, { nariz: "largo" }), 1.5, "impaciente", undefined], [v(N0, "pollera", { chapeu: "bombin", chapeuCor: "#4a3424" }, { hairStyle: "rabo", skin: "#b97a50", idade: "idoso", hair: "#8d8a86" }, { peso: 0.4 }), 2.6, "comum", { r: "sacola" }],
] as [Look25, number, string, never][]).map(([L, x, jeito, segura], i) => ({ L, x, z: -2.5 - 0.35 * (i % 2), segura, p: { seed: 3 + i * 2, jeito, base: { giro: -x * 12, peL: -x * 12, peR: -x * 12, ...(segura ? (("l" in (segura as object)) ? { lx: 10, ly: -70, lz: 130 } : { rx: 40, ry: -240, rz: 40 }) : {}) }, eventos: GOLPES_FORTES.filter((_, j) => (j + i) % 3 !== 1 && !segura).map(([f, tipo]) => ({ f, tipo, x: 0 })) } as Pessoa25 }));
const vivos = new Map<number, ReturnType<typeof figurante25>>();
const desenhaPlateia = (g: G, t: number, tela0: Tela) => {
  const l = PLATEIA.map((p, i) => { const onde: [number, number, number] = [CX + p.x, CY, CZ + p.z]; if (!vivos.has(i)) vivos.set(i, figurante25(p.p, onde, p.L.anat, L25F_Q)); return { p, i, onde, d: naTela(tela0, new THREE.Vector3(...onde)).d }; }).sort((a, b) => b.d - a.d);
  for (const { p, i, onde, d } of l) { if (d < 0.6) continue; const tela = telaEscala(tela0, onde, p.L.anat?.escala ?? 1), e = vivos.get(i)!(t), C = esqueleto(e.P, onde, p.L.anat); sombra25(g, C, tela, CY); boneco25(g, p.L, e.P, C, tela, { face: e.rosto, fase: t / 30, balanco: 0.15 * Math.sin(t * 0.06 + i), segura: p.segura }); }
};

// ---- desenho -------------------------------------------------------------------------------------------------------------------------------
const bate = (g: G, p: P2, t: number, r: number, cor = "#ffd23c") => { estrelaAcerto(g, p[0], p[1], t, r, { cor }); faiscas(g, p[0], p[1], t, cor, { raio: r * 2.4, n: 12 }); anelChoque(g, p[0], p[1], t, { raio: r * 2, achatado: 1, vida: 12 }); };
const AMB: RGB = [0.97, 0.9, 0.84];
/** ponta da lâmina em outro momento, vista pela câmera de agora */
const ponta = (g: G, o: Op25, t: number, tela: Tela): P2 => { const E: Estado25 = estado25(o, t), c = naTela(tela, E.C.bacia.o), i = infoDe(E.C, tela, o.d, [c.x, c.y]); return desenharArma(g, o.arma!, { ...i, fx: { punho: E.punho } }, c.k / M / METRO, { ...o.opArma, soMedir: true }).ponta as P2; };
export const desenhar25f = (g: G, t: number, semPlateia = false) => {
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, W, H); const i = planoDe(t), l = t - INI[i], c = cena(t), { q, a, b } = c, tela = telaCom(cam25f(t)), pj = (p: V): P2 & { k?: number } => { const s = naTela(tela, p); return [s.x, s.y]; }, pmEm = (p: V) => naTela(tela, p).k / M, ch = (x: number) => new THREE.Vector3(x, CY, CZ);
  const dom = i === 2 ? sm(20, 44, l) * (1 - sm(84, 104, l)) : 0;
  if (dom < 0.97 && !semPlateia) desenhaPlateia(g, t, tela);
  if (i === 2) { const B = pontoEm25(b, q, "centro"), pb = pj(B), px = pj(ch(B.x)); if (q > 14 && l < 50) { pressao(g, W, H, px[0], px[1], q - 14, { cor: "#8fe6ff" }); cubos(g, px[0], px[1], q - 14, 420 * (pmEm(B) / METRO), { n: 9 }); } if (dom > 0) { const hor = pj(new THREE.Vector3(CX, CY, CZ - 3))[1]; dominio(g, W, H, pb[0], pb[1], hor, dom, t, DOMINIOS.noite); } }
  const luz2: Luz2[] = luzes25f(t).map((z) => { const p = new THREE.Vector3(...z.pos), s = pj(p); return { x: s[0], y: s[1], raio: z.raio * pmEm(p) * 0.4, cor: z.cor, k: z.k * 0.8 }; }), amb: RGB = dom > 0.5 ? [0.82, 0.74, 0.96] : AMB;
  // poeira no chão (arranque, freada e queda)
  const pos: [number, Op25, number][] = i === 0 ? [[17, a, 0.9], [27, b, 0.5], [54, a, 0.5], [82, a, 0.6], [93, b, 0.7], [145, b, 0.6], [180, a, 0.6], [211, b, 1.5]] : i === 1 ? [[13, a, 0.8], [27, a, 0.7], [57, b, 0.8], [109, a, 0.9], [109, b, 0.9]] : [[16, b, 1], [64, a, 1.2], [98, b, 1.6]];
  for (const { o } of emOrdem25(tela, [{ o: a }, { o: b }])) lutador25(g, o, tela, { amb, luzes: luz2 });
  for (const [f, o, forca] of pos) if (q >= f && q < f + 30) { const p = ch(pontoEm25(o, f, "centro").x), s = pj(p), k = pmEm(p) / METRO; g.save(); g.translate(s[0], s[1]); g.scale(k, k); poeira(g, 0, 0, q - f, { forca, dir: -o.d }); g.restore(); }
  if (i === 1) { for (const [o, cs, tipo, larg] of [[a, [15, 29, 45, 111], "agua", 120], [b, [59, 73, 111], "fogo", 125]] as [Op25, number[], Elemento, number][]) { const am = Math.max(...cs.map((k) => sm(k - 5, k - 1, q) * (1 - sm(k + 8, k + 17, q)))); if (am > 0.01) { const pts: P2[] = []; for (let n = 20; n >= 0; n--) { const u = q - n * 0.5; if (u >= 0) pts.push(ponta(g, o, u, tela)); } fitaElemento(g, pts, larg * (0.4 + 0.6 * am) * (pmEm(pontoEm25(o, q, "peito")) / METRO), q, tipo, { some: 1 - am }); } } if (q > 111) { const p = ch(c.hits[2].p.x), s = pj(p); fumaca(g, s[0], s[1] - 60, q - 112, 190, { cor: "#dfeaf2", vida: 26 }); } }
  for (const h of c.hits) if (h.z && q >= h.f && q < h.f + 24) bate(g, pj(h.p), q - h.f, h.z * (pmEm(h.p) / METRO) * 1.05, i === 1 ? "#fff0b0" : "#ffd23c");
  if (i === 0) { somEscrito(g, "PÁ!", 540, 330, q - 85, 170, { cor: "#ffd23c" }); somEscrito(g, "TUM!", 400, 330, q - 187, 200, { cor: "#ff5a3c" }); }
  if (i === 1) somEscrito(g, "CLANG!", 540, 310, q - 111, 170, { cor: "#bfe8ff", borda: "#22304e" });
  if (i === 2) { const p = pj(c.hits[0].p); faiscaNegra(g, p[0], p[1], q - 68, 430 * (pmEm(c.hits[0].p) / METRO)); if (q >= 71 && q < 71.6) tintaPB(g); somEscrito(g, "KRAK!", 420, 340, q - 72, 200, { cor: "#ff2a3c" }); }
};
export type { Corpo25 }; void lerp; void fluido25; void telaLimpa;
