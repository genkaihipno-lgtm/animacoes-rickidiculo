// ESTILOS NO BONECO 2.5D: tudo o que o boneco 2D ganhou (estilos.ts, rosto.ts, cabelo3d.ts, aparencia.ts, pegadas.ts) vestido no esqueleto 3D.
// A ideia que evita refazer desenho por desenho: uma CANETA COLADA. O desenho 2D (gola, bordado, faixa, óculos, barba, rosto) é feito como
// se a pessoa estivesse de frente, e cada ponto dele é levado para a superfície do tronco ou da bola da cabeça. Girou o corpo, a roupa gira.
// Assim, roupa ou rosto novo que entrar no 2D já aparece aqui. Saia, capa e poncho são anéis 3D que acompanham as pernas.
// Uso: const L = look25(vestir(IVOU, "quimono")); esqueleto(P, chao, L.anat); boneco25(g, L, P, C, tela, { face, fase, segura: { r: "xicara" } });
// Sem `estilo` no look, nada daqui roda e o boneco sai idêntico ao de antes.
import * as THREE from "three";
import { Pen, mix, mul } from "../videos/pisa/toon";
import type { PaperLook } from "../videos/microondas/paper";
import { barbaAtras, bigode, cabeloFrente, cabeloNuca, cabeloVolume, chapeu, detalhesPele, fone, oculos } from "./aparencia";
import { cabelo3d, cabeloPreso } from "./cabelo3d";
import { Corpo, Ctx, Massa, contorno, fatiasAnat, membro, sombraAnime, traz } from "./corpo25";
import { bustoDe } from "./corpo2d";
import { GeoEstilo, Roupa, ajustaFace, chapeuEstilo, fiosEstilo, mangaEstilo, narizEstilo, rostoEstilo, roupaEstilo } from "./estilos";
import type { Objeto } from "./objetos";
import { PEGADAS, desenhaObjeto } from "./pegadas";
import { P2, clamp, lerp, line, piece, rad, usarMaterial } from "./papel";
import { Corpo25, Extra25, Look25, M, Pose25, Pt, RAIO as R, Tela, casca, oval } from "./papel25";
import { desenhaRosto } from "./rosto";
import { REG } from "../qc/registro";

type V = THREE.Vector3; type Base = Corpo25["peito"]; type G = CanvasRenderingContext2D;
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const anime = (f: () => void) => { const m = usarMaterial("anime"); f(); usarMaterial(m); };

/** a capa entra no look do 2D por fora (aparencia.ts) */
type ComCapa = { capa?: string; capaForro?: string };
/** look do 2D -> look do 2.5D com a anatomia certa (idade, peso, mulher, músculo). Criança e adolescente nunca têm busto */
export const look25 = (L0: PaperLook, o: Corpo = {}): Look25 => {
  const e = L0.estilo ?? {}, c = L0.corpo as string | undefined, id = L0.idade as string | undefined, a0 = L0.anat as Corpo | undefined, fem = o.fem ?? (!!L0.mulher || !!a0?.fem);
  const peso = o.peso ?? e.peso ?? ({ gordo: 0.8, robusto: 0.4, magro: -0.7, gestante: 0.25 } as Record<string, number>)[c ?? ""] ?? 0;
  const mus = o.musculo ?? a0?.musculo ?? (c === "musculoso" ? 1 : id === "crianca" ? 0 : id === "pre" ? 0.1 : id === "idoso" ? 0.2 : fem ? 0.3 : 0.5);
  const anat: Corpo = {
    musculo: mus, fem, peso, gros: (1 + 0.24 * Math.max(0, peso) - 0.2 * Math.max(0, -peso)) * (e.forma?.lw ?? 1) * (id === "crianca" ? 0.9 : 1), ombro: (e.forma?.sw ?? 1) * (id === "crianca" ? 0.84 : id === "pre" ? 0.9 : 1),
    escala: o.escala ?? (c === "alto" ? 1.08 : c === "baixo" ? 0.88 : id === "crianca" ? 0.68 : id === "pre" ? 0.8 : id === "idoso" ? 0.95 : fem ? 0.95 : 1),
    cabeca: (o.cabeca ?? (id === "crianca" ? 1.2 : id === "pre" ? 1.06 : 0.9)) * (e.forma?.head ?? 1), largaCalca: e.roupa === "gaucho" ? 1.4 : o.largaCalca,
  };
  const L = { ...L0, estilo: e, anat } as Look25; anat.busto = fem ? bustoDe({ ...L, anat: { ...anat } } as unknown as PaperLook) : 0;
  if (fem) Object.assign(L, { cilios: true, sobrancelha: "fina", blush: true, lip: L0.labio ?? mix(L0.skin, anat.busto ? "#c2455a" : "#d9707c", anat.busto ? 0.5 : 0.28) });
  if (L0.calcado === "sandalia") L.chinelo = true;
  if (e.roupa === "gaucho") { L.calcado = "botina"; L.shoes = "#3a2418"; }
  return L;
};
/** pessoa mais alta ou mais baixa: em vez de encolher o boneco, chega a câmera (o ponto do chão fica no lugar) */
export const telaEscala = (t: Tela, chao: [number, number, number], s = 1): Tela => {
  if (s === 1) return t;
  const c = V3(...chao), cam = t.cam.clone(); cam.position.copy(t.cam.position).sub(c).divideScalar(s).add(c); cam.near = t.cam.near / s;
  cam.updateMatrixWorld(true); cam.matrixWorldInverse.copy(cam.matrixWorld).invert(); return { ...t, cam };
};

// ---- caneta colada numa superfície -----------------------------------------------------------------------------------------------------
type Onde = (x: number, y: number) => { p: P2; v: boolean };
class PenColada extends Pen {
  onde: Onde; bruto?: { marca: P2[]; pts: P2[] };
  constructor(g: G, onde: Onde) { super(g); this.onde = onde; }
  P(x: number, y: number): P2 { return this.onde(x, y).p; }
  private fino(pts: P2[], fecha: boolean): P2[] {
    const o: P2[] = [], n = pts.length;
    for (let i = 0; i < (fecha ? n : n - 1); i++) { const a = pts[i], b = pts[(i + 1) % n], k = clamp(Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 13), 1, 24); for (let j = 0; j < k; j++) o.push([lerp(a[0], b[0], j / k), lerp(a[1], b[1], j / k)]); }
    if (!fecha && n) o.push(pts[n - 1]); return o;
  }
  path(pts: P2[], close: boolean) {
    const g = this.g; g.beginPath();
    if (this.bruto && pts === this.bruto.marca) { this.bruto.pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); return; }
    const q = this.fino(pts, close).map(([x, y]) => this.onde(x, y)); if (!q.some((u) => u.v)) return;
    q.forEach((u, i) => (i ? g.lineTo(...u.p) : g.moveTo(...u.p))); if (close) g.closePath();
  }
  stroke(pts: P2[], w: number, fill = "#1b1420") { // só o pedaço virado para a câmera
    const g = this.g; g.lineCap = "round"; g.lineJoin = "round"; g.strokeStyle = fill; g.lineWidth = w; g.beginPath(); let on = false;
    for (const [x, y] of this.fino(pts, false)) { const u = this.onde(x, y); if (!u.v) { on = false; continue; } if (on) g.lineTo(...u.p); else g.moveTo(...u.p); on = true; }
    g.stroke();
  }
  dot(cx: number, cy: number, r: number, fill = "#1b1420") { if (!this.onde(cx, cy).v) return; this.path(oval(cx, cy, r, r, 14), true); this.g.fillStyle = fill; this.g.fill(); }
}

// ---- tronco ----------------------------------------------------------------------------------------------------------------------------
type Fatia = { w: number; z: number; c: number };
const fatiaEm = (an: Corpo, h: number): Fatia => {
  const F = fatiasAnat(an), q = clamp(h, F[0][0], F[F.length - 1][0]); let i = 1; while (i < F.length - 1 && F[i][0] < q) i++;
  const a = F[i - 1], b = F[i], u = (q - a[0]) / (b[0] - a[0] || 1); return { w: lerp(a[1], b[1], u), z: lerp(a[2], b[2], u), c: lerp(a[3], b[3], u) };
};
const ponto = (b: Base, x: number, y: number, z: number) => b.o.clone().addScaledVector(b.X, x * M).addScaledVector(b.Y, y * M).addScaledVector(b.Z, z * M);
const NECK = -258, OMBRO = -232, CINT = -92, QUAD = -16; // alturas do desenho 2D na medida do tronco 3D
/** leva (x, y) do desenho de frente (ou de costas) para a pele do tronco */
const noTronco = (x: Ctx, L: Look25, C: Corpo25, costas: boolean, folga = 2): Onde => {
  const an = L.anat!, K = x.K, mem = new Map<number, { b: Base; f: Fatia; vx: number; vz: number; t0: number }>();
  const nivel = (h: number) => {
    const k = Math.round(h * 2); let m = mem.get(k);
    if (!m) { const b = C.espinha(h), f = fatiaEm(an, h), v = x.olho.clone().sub(b.o).normalize(), vx = v.dot(b.X), vz = v.dot(b.Z); m = { b, f, vx, vz, t0: Math.atan2(-vz / f.z, vx / f.w) }; mem.set(k, m); }
    return m;
  };
  return (X, Y) => {
    const h = clamp(-Y, 16, 249), { b, f, vx, vz, t0 } = nivel(h), bx = costas ? -X : X, a = Math.asin(clamp(bx / f.w, -1, 1)), fora = Math.max(0, Math.abs(bx) - f.w) * Math.sign(bx);
    let t = costas ? Math.PI - a : a; const v = (Math.sin(t) * vx) / f.w + (Math.cos(t) * vz) / f.z > -1e-4;
    if (!v) { const d = (q: number) => Math.abs(Math.atan2(Math.sin(t - q), Math.cos(t - q))), q0 = t0, q1 = t0 + Math.PI; t = d(q0) < d(q1) ? q0 : q1; } // ponto escondido: encosta na silhueta
    const p = ponto(b, Math.sin(t) * (f.w + folga) + fora, 0, f.c + Math.cos(t) * (f.z + folga));
    if (-Y < 16) p.y -= (16 + Y) * M; else if (-Y > 249) p.addScaledVector(b.Y, (-Y - 249) * M);
    const s = x.pj(p); return { p: [s.x / K, s.y / K], v };
  };
};
const estampa25 = (p: Pen, tipo: string, c: string) => {
  if (tipo === "listras") for (let y = -236; y < 10; y += 34) p.poly([[-130, y], [130, y], [130, y + 14], [-130, y + 14]], c, 0);
  else if (tipo === "xadrez") { for (let y = -240; y < 10; y += 30) line(p, [[-130, y], [130, y]], 7, c); for (let u = -120; u <= 120; u += 26) line(p, [[u, -250], [u, 10]], 6, c); }
  else for (let j = 0; j < 8; j++) for (let i = -4; i <= 4; i++) { const a = i * 26 + (j % 2) * 13, b = -232 + j * 32; if (tipo === "poa") p.dot(a, b, 6, c); else { for (let k = 0; k < 5; k++) p.dot(a + Math.cos(k * 1.257) * 6, b + Math.sin(k * 1.257) * 6, 4.4, c); p.dot(a, b, 3.4, "#f2c14e"); } }
};
/** roupa por cima do tronco: o mesmo desenho do 2D, na frente e nas costas */
export const roupa25 = (x: Ctx, L: Look25, _P: Pose25, C: Corpo25, _t: Tela, silhueta: P2[], ex: Extra25) => {
  const an = L.anat!, g = x.g, b = C.espinha(150), vz = x.olho.clone().sub(b.o).normalize().dot(b.Z), F = fatiasAnat(an), gp = (y: number) => fatiaEm(an, -y).w;
  const marca: P2[] = [...F.map((f) => [-f[1], -f[0]] as P2), ...[...F].reverse().map((f) => [f[1], -f[0]] as P2)];
  anime(() => {
    for (const costas of vz > 0 ? [true, false] : [false, true]) {
      if ((costas ? -vz : vz) < -0.9) continue;
      g.save(); g.scale(x.K, x.K); const p = new PenColada(g, noTronco(x, L, C, costas)); p.bruto = { marca, pts: silhueta.map(([a, c]) => [a / x.K, c / x.K]) };
      if (L.estampa) p.clip(marca, () => estampa25(p, L.estampa!, L.shirt2 ?? "#f8f4ea"));
      if (L.jacket && !costas && !L.estilo!.roupa) p.clip(marca, () => { // jaqueta aberta: a camiseta aparece no meio
        const dentro = (L as { camisa?: string }).camisa; // terno fechado: o tronco é da cor do paletó e a camisa só aparece num V
        if (dentro) { p.poly([[-26, NECK + 4], [26, NECK + 4], [15, CINT - 6], [-15, CINT - 6]], dentro, 0); for (const s of [-1, 1]) piece(p, [[s * 26, NECK + 4], [s * 42, NECK + 20], [s * 30, NECK + 46], [s * 13, CINT - 4]], L.jacket!, x.luz, { rim: 2 }); return; }
        p.poly([[-32, NECK + 8], [32, NECK + 8], [34, 10], [-34, 10]], L.shirt, 0);
        for (const s of [-1, 1]) { line(p, [[s * 33, NECK + 8], [s * 35, 10]], 5, contorno(L.jacket!)); line(p, [[s * 44, NECK + 12], [s * 47, 8]], 3, sombraAnime(L.jacket!)); }
      });
      if (L.tie && !costas) piece(p, [[-9, NECK + 18], [9, NECK + 18], [6, NECK + 32], [15, CINT + 6], [0, CINT + 24], [-15, CINT + 6], [-6, NECK + 32]], L.tie, x.luz, { rim: 2.5 });
      const GE: GeoEstilo = { p, L: L as PaperLook, light: x.luz, t: 0, at: 0, cst: costas, lw: 1, sx: 0, tx: () => 0, neckY: NECK, shY: OMBRO, waistY: CINT, hipY: QUAD, SW: gp(OMBRO + 20), WW: gp(CINT), HW: gp(QUAD), coxa: 190, sole: 400, torso: marca, pernas: [], fase: ex.fase ?? 0, swing: ex.balanco ?? 0, barriga: null } as unknown as GeoEstilo;
      roupaEstilo(GE); g.restore();
    }
  });
};

// ---- panos soltos: saia, túnica, poncho e capa ---------------------------------------------------------------------------------------------
type Anel = { o: V; X: V; Z: V; w: number; z: number; mais: [V, number][] };
const noAnel = (a: Anel, t: number) => a.o.clone().addScaledVector(a.X, Math.sin(t) * a.w * M).addScaledVector(a.Z, Math.cos(t) * a.z * M);
const voltaAnel = (x: Ctx, a: Anel, n = 26): P2[] => [...Array.from({ length: n }, (_, i) => traz(x, noAnel(a, (i / n) * Math.PI * 2))), ...a.mais.flatMap(([v, r]) => { const q = x.pj(v); return oval(q.x, q.y, r * q.k, r * q.k, 14); })];
/** o arco do anel que está virado para a câmera */
const arcoVisto = (x: Ctx, a: Anel, folga = 0, n = 30): P2[] => { const v = x.olho.clone().sub(a.o), c = Math.atan2(v.dot(a.X) / a.w, v.dot(a.Z) / a.z); return Array.from({ length: n + 1 }, (_, i) => traz(x, noAnel({ ...a, w: a.w + folga, z: a.z + folga }, c + (i / n - 0.5) * Math.PI * 1.06))); };
const visto = (x: Ctx, a: Anel, t: number) => { const v = x.olho.clone().sub(a.o); return (Math.sin(t) * v.dot(a.X)) / a.w + (Math.cos(t) * v.dot(a.Z)) / a.z > 0; };
const pano3d = (x: Ctx, aneis: Anel[], cor: string, dec: () => void) => {
  const dx = Math.cos(x.luz) * 9 * x.K, dy = Math.sin(x.luz) * 6 * x.K, pol = aneis.slice(1).map((a, i) => casca([...voltaAnel(x, aneis[i]), ...voltaAnel(x, a)]));
  membro(x, [{ d: 0, cor, pol, claro: pol.map((q) => q.map(([a, b]) => [a + dx, b + dy] as P2)), brilho: [], enfeite: dec }]);
};
type Saia = { cor: string; ate: number; abre: number; pregas?: number; barra?: string; faixas?: string[]; xadrez?: string; h0?: number; fenda?: boolean };
const SAIAS = (L: Look25): Partial<Record<Roupa, Saia>> => {
  const e = L.estilo!, c = L.shirt, c2 = e.cor2 ?? "#c5283d", c3 = e.cor3 ?? "#d9a832";
  return {
    quimono: { cor: c, ate: 0.93, abre: 4, pregas: 1, barra: mul(c, [0.86, 0.84, 0.9]) }, hanfu: { cor: c2, ate: 0.96, abre: 44, pregas: 6 }, hanbok: { cor: c2, ate: 0.95, abre: 78, pregas: 8, barra: c3, h0: 136 },
    qipao: { cor: c, ate: 0.72, abre: 2, barra: c3, fenda: true }, aodai: { cor: c, ate: 0.66, abre: 10, fenda: true }, sari: { cor: c2, ate: 0.96, abre: 22, pregas: 6, barra: c3 },
    kurta: { cor: c, ate: 0.46, abre: 14, pregas: 2 }, sherwani: { cor: c, ate: 0.48, abre: 10, pregas: 1, barra: c3 }, thobe: { cor: c, ate: 0.94, abre: 18, pregas: 3 }, abaya: { cor: c, ate: 0.97, abre: 40, pregas: 4, barra: c2 },
    agbada: { cor: c, ate: 0.55, abre: 64, pregas: 5 }, dashiki: { cor: c, ate: 0.2, abre: 14, barra: c2 }, kente: { cor: c, ate: 0.8, abre: 22, xadrez: c2, barra: c3 }, shuka: { cor: c, ate: 0.55, abre: 20, xadrez: c2 },
    pollera: { cor: c2, ate: 0.62, abre: 92, pregas: 9, faixas: [c3, mix(c2, "#ffffff", 0.4)] }, huipil: { cor: c2, ate: 0.86, abre: 26, pregas: 5, barra: c3 }, baiana: { cor: "#fbf8f0", ate: 0.94, abre: 104, pregas: 9, faixas: ["#e9e2d2", "#e9e2d2"], barra: "#efe8d8" },
    kilt: { cor: c2, h0: 88, ate: 0.44, abre: 24, xadrez: c3 }, mago: { cor: c, ate: 0.95, abre: 42, pregas: 5, barra: c3 }, gotico: L.mulher ? { cor: "#1d1822", ate: 0.5, abre: 50, pregas: 7, barra: c2 } : undefined, samurai: { cor: c2, ate: 0.86, abre: 34, pregas: 7 },
  } as Partial<Record<Roupa, Saia>>;
};
export const saia25 = (x: Ctx, L: Look25, _P: Pose25, C: Corpo25, _t: Tela, dMeio: number, poe: (d: number, f: () => void) => void, ex: Extra25) => {
  const r = L.estilo!.roupa, s = r ? SAIAS(L)[r] : undefined; if (!s) return;
  const an = L.anat!, h0 = s.h0 ?? 70, N = 7, f0 = fatiaEm(an, h0), f1 = fatiaEm(an, 16), bal = (ex.balanco ?? 0) * 30;
  const naPerna = (i: 0 | 1, u: number): V => (u < 0.5 ? C.quadril[i].clone().lerp(C.joelho[i], u * 2) : C.joelho[i].clone().lerp(C.torn[i], u * 2 - 1));
  const aneis: Anel[] = [
    { o: ponto(C.espinha(h0), 0, 0, f0.c), X: C.espinha(h0).X, Z: C.espinha(h0).Z, w: f0.w + 3, z: f0.z + 3, mais: [] },
    { o: ponto(C.espinha(16), 0, 0, f1.c), X: C.bacia.X, Z: C.bacia.Z, w: f1.w + 6, z: f1.z + 6, mais: [] },
  ];
  for (let i = 1; i <= N; i++) { // cada anel fica no meio das duas pernas e abraça as duas (o pano acompanha o chute)
    const u = (i / N) * s.ate, a = naPerna(0, u), b = naPerna(1, u), k = (i / N) ** 0.8, o = a.clone().lerp(b, 0.5).addScaledVector(C.bacia.X, bal * k * k * M), gr = (an.gros ?? 1) * lerp(44, 34, u);
    aneis.push({ o, X: C.bacia.X, Z: C.bacia.Z, w: f1.w * 0.92 + s.abre * k, z: f1.z * 0.95 + s.abre * 0.8 * k, mais: [[a, gr], [b, gr]] });
  }
  const fim = aneis.length - 1, parte = (u: number) => { const q = clamp(u, 0, 1) * fim, i = clamp(Math.floor(q), 0, fim - 1); return [i, q - i] as const; };
  const em = (u: number, t: number) => { const [i, w] = parte(u); return traz(x, noAnel(aneis[i], t).lerp(noAnel(aneis[i + 1], t), w)); };
  const anel = (u: number): Anel => { const [i, w] = parte(u), a = aneis[i], b = aneis[i + 1]; return { o: a.o.clone().lerp(b.o, w), X: b.X, Z: b.Z, w: lerp(a.w, b.w, w), z: lerp(a.z, b.z, w), mais: [] }; };
  const perna = Math.min(...C.torn.map((t) => x.pj(t).d), ...C.joelho.map((t) => x.pj(t).d)), cor = x.cor(s.cor, x.pj(C.bacia.o).d), esc = sombraAnime(cor);
  // túnica da mesma cor da camisa (ou cintura alta): o pano passa por cima do tronco e a costura da cintura some
  const inteira = s.cor === L.shirt && !s.xadrez && r !== "quimono" && r !== "mago";
  poe(inteira || s.h0 ? dMeio - 0.004 : Math.min(dMeio + 0.012, perna + 0.15), () => { pano3d(x, aneis, cor, () => {
    const risca = (u: number, w: number, c: string) => line(x.p, arcoVisto(x, anel(u), 6), w * x.K, c);
    const reta = (t: number, w: number, c: string, u0 = 0.18) => { if (visto(x, aneis[fim], t)) line(x.p, Array.from({ length: 9 }, (_, i) => em(lerp(u0, 1, i / 8), t)), w * x.K, c); };
    if (s.xadrez) { for (let u = 0.1; u < 1; u += 0.13) risca(u, 8, s.xadrez); for (let i = 0; i < 18; i++) reta((i / 18) * Math.PI * 2, 5.5, s.xadrez, 0); }
    (s.faixas ?? []).forEach((c, i) => risca(0.9 - i * 0.1, 14, c)); if (s.barra) risca(0.97, 24, s.barra);
    const n = (s.pregas ?? 0) * 2; for (let i = 0; i < n; i++) reta(((i + 0.5) / n) * Math.PI * 2, 3, esc);
    if (s.fenda) for (const q of [-1, 1]) reta(q * 1.35, 4.5, contorno(cor), 0.35);
  }); if (inteira) { const A = { ...aneis[0], w: aneis[0].w - 5, z: aneis[0].z - 5 }, b0 = C.espinha(h0 + 16), B = { ...A, o: ponto(b0, 0, 0, f0.c) }; x.p.poly(casca([...voltaAnel(x, B), ...voltaAnel(x, { ...A, o: ponto(C.espinha(h0 - 16), 0, 0, f0.c) })]), cor, 0); } });
  if (r === "samurai") poe(dMeio + 0.004, () => anime(() => { // abas da armadura
    for (const t of [-1.25, -0.45, 0.45, 1.25, 2.2, 3.14, 4.08]) if (visto(x, aneis[2], t)) for (let i = 0; i < 3; i++) {
      const q = (u: number, dt: number) => em(u, t + dt), a = 0.2 + i * 0.1;
      piece(x.p, [q(a, -0.3), q(a, 0.3), q(a + 0.12, 0.33), q(a + 0.12, -0.33)], L.shirt, x.luz, { rim: 2.4 * x.K, shadow: false }); line(x.p, [q(a + 0.08, -0.22), q(a + 0.08, 0.22)], 2.4 * x.K, L.estilo!.cor3 ?? "#d9a832");
    }
  }));
};
/** poncho: cone que cobre os ombros e os braços de cima */
export const poncho25 = (x: Ctx, L: Look25, _P: Pose25, C: Corpo25, _t: Tela, ex: Extra25) => {
  const bal = (ex.balanco ?? 0) * 18, e = L.estilo!, cs = [e.cor2 ?? "#c5283d", e.cor3 ?? "#f2c14e", e.cor2 ?? "#c5283d", "#f8f4ea", e.cor3 ?? "#f2c14e"];
  const A = (h: number, w: number, z: number, dx = 0): Anel => { const b = C.espinha(Math.max(6, h)); return { o: ponto(b, dx, Math.min(0, h - 6), 0), X: b.X, Z: b.Z, w, z, mais: [] }; };
  const an = [A(250, 40, 34), A(226, 118, 58), A(190, 138, 76), A(120, 152, 92, bal * 0.4), A(34, 160, 100, bal)], f = an[4];
  pano3d(x, an, x.cor(L.shirt, x.pj(C.peito.o).d), () => cs.forEach((c, i) => line(x.p, arcoVisto(x, A(168 - i * 26, lerp(141, 160, i / 5), lerp(80, 99, i / 5), bal * i * 0.16), 2), (i % 2 ? 7 : 13) * x.K, c)));
  for (let i = 0; i < 34; i++) { const t = (i / 34) * Math.PI * 2; if (!visto(x, f, t)) continue; const q = noAnel(f, t), r = q.clone(); r.y -= 17 * M; line(x.p, [traz(x, q), traz(x, r)], 3.6 * x.K, cs[1]); }
};
/** o antebraço sai do poncho quando a mão vai para longe do corpo */
export const bracoForaPoncho = (C: Corpo25, i: 0 | 1) => { const v = C.punho[i].clone().sub(C.peito.o); v.y = 0; return v.length() > 0.28 || C.punho[i].y > C.peito.o.y; };
/** capa presa nos ombros */
export const capa25 = (x: Ctx, L: Look25, _P: Pose25, C: Corpo25, _t: Tela, dMeio: number, poe: (d: number, f: () => void) => void, ex: Extra25) => {
  if (!(L as ComCapa).capa) return;
  const b = C.espinha(226), tras = x.olho.clone().sub(b.o).normalize().dot(b.Z) < 0, bal = (ex.balanco ?? 0) * 70, N = 8, on = ex.fase ?? 0;
  const p = (u: number, s: number) => { const o = ponto(b, s * lerp(84, 128, u), 0, -lerp(44, 92, u ** 0.7) - Math.abs(bal) * u * u + 9 * Math.sin(on * 5 + u * 5 + s * 2.6) * u); o.y -= u * 470 * M; return traz(x, o); };
  poe(dMeio + (tras ? -0.32 : 0.34), () => {
    const cor = tras ? (L as ComCapa).capa! : (L as ComCapa).capaForro ?? mul((L as ComCapa).capa!, [0.6, 0.56, 0.64]), lado = (s: number) => Array.from({ length: N + 1 }, (_, i) => p(i / N, s));
    anime(() => piece(x.p, [...lado(-1), ...Array.from({ length: 9 }, (_, i) => p(1, -1 + i / 4)), ...lado(1).reverse()], cor, x.luz, { rim: 4 * x.K }));
    for (const s of [-0.5, 0, 0.5]) line(x.p, Array.from({ length: 7 }, (_, i) => p(0.15 + (0.85 * i) / 6, s)), 3 * x.K, sombraAnime(cor));
  });
};
/** manga larga pendurada (quimono, beca): o desenho do 2D preso no cotovelo e no pulso projetados */
export const mangaLarga25 = (x: Ctx, L: Look25, C: Corpo25, i: 0 | 1): Massa => {
  const E = x.pj(C.cotovelo[i]), W = x.pj(C.punho[i]), k = (E.k + W.k) / 2, cor = x.cor(L.estilo!.manga ?? L.shirt, (E.d + W.d) / 2);
  return { d: (E.d + W.d) / 2 - 0.004, cor, pol: [], claro: [], brilho: [], depois: () => { const g = x.g; g.save(); g.scale(k, k); anime(() => mangaEstilo(new Pen(g), L as PaperLook, [E.x / k, E.y / k], [W.x / k, W.y / k], cor, x.luz, L.anat!.gros ?? 1)); g.restore(); } };
};

// ---- objeto na mão --------------------------------------------------------------------------------------------------------------------------
type Braco = { ms: Massa[]; at: (a: number, b: number, c: number) => V; frente: V };
/** quanto o objeto fica à frente (a), fora da palma (n), mais alto (sobe) e tombado na linha da mão */
const NA_MAO: Partial<Record<Objeto, { a?: number; n?: number; sobe?: number; tomba?: number }>> = {
  sacola: { a: 34, sobe: -8 }, celular: { a: 36, n: 12, sobe: 22 }, livro: { a: 26, n: 14, sobe: 34 }, folha: { a: 36, n: 12, sobe: 42 }, microfone: { tomba: -0.25 }, caneta: { a: 46, sobe: 14, tomba: 0.6 }, lupa: { sobe: -8, tomba: -0.25 },
  controle: { a: 34 }, xicara: { a: 30, n: 22, sobe: -2 }, copo: { a: 26, n: 18 }, garrafa: { a: 26, n: 16, sobe: -16 }, pao: { a: 40, n: 10 }, moeda: { a: 54, sobe: 12 }, chaves: { a: 44, sobe: 6 },
} as Partial<Record<Objeto, { a?: number; n?: number; sobe?: number; tomba?: number }>>;
export const naMao25 = (t: Objeto) => {
  const g = PEGADAS[t], n = NA_MAO[t] ?? {};
  return {
    dedos: g?.dedos ? [...g.dedos] : [0.9, 0.92, 0.95, 0.97], polegar: g?.polegar ?? 0.85,
    poe: (x: Ctx, L: Look25, C: Corpo25, i: 0 | 1, b: Braco, ex: Extra25) => {
      const c3 = b.at(n.a ?? 24, 0, n.n ?? 13); c3.y += ((i ? ex.segura?.sobeR : ex.segura?.sobeL) ?? n.sobe ?? 0) * M;
      const q = x.pj(c3); if (REG) REG.objetos.push({ nome: t, mao: i, x: q.x, y: q.y, d: q.d, p3: [c3.x, c3.y, c3.z] });
      const at = Math.abs(x.olho.clone().sub(C.bacia.o).normalize().dot(C.bacia.X)), W = x.pj(C.punho[i]), l = q.x >= W.x ? 1 : -1, eixo = V3(0, 1).addScaledVector(b.frente, n.tomba ?? 0.12).normalize(), top = x.pj(c3.clone().addScaledVector(eixo, 60 * M)), ang = Math.atan2(-(top.x - q.x), -(top.y - q.y));
      const ch = x.pj(V3(c3.x, Math.min(C.torn[0].y, C.torn[1].y) - 30 * M, c3.z)), cor = i ? ex.segura?.corR : ex.segura?.corL;
      b.ms.push({ d: Math.min(x.pj(b.at(20, 0, 9)).d, W.d + 0.05), cor: L.skin, pol: [], claro: [], brilho: [], depois: () => { const g2 = x.g, k = q.k; g2.save(); g2.scale(k, k); anime(() => desenhaObjeto(new Pen(g2), t, [q.x / k, q.y / k], ang, l, x.luz, { cor, fase: ex.fase ?? 0, at, chao: ch.y / k } as never)); g2.restore(); } });
    },
  };
};

// ---- cabeça ---------------------------------------------------------------------------------------------------------------------------------
export type PonteCabeca = { nativo: boolean; orelha: number; atras: () => void; nariz: () => void; rosto: () => void; cabelo: () => void; cara: () => boolean; depois: () => void; cabeloAtras: () => void };
/** perfil do nariz em bolas: [lado, altura, para a frente, raio], em raios de cabeça */
const NARIZES: Record<string, [number, number, number, number][]> = {
  padrao: [[0, -0.16, 0.987, 0.17]], mulher: [[0, -0.2, 1, 0.12]], batata: [[0, -0.18, 1.03, 0.24]], largo: [[0, -0.2, 1.0, 0.17]], fino: [[0, 0.12, 0.97, 0.07], [0, -0.2, 1.13, 0.085]],
  adunco: [[0, 0.2, 0.99, 0.09], [0, -0.03, 1.17, 0.11], [0, -0.26, 1.16, 0.08]], arrebitado: [[0, 0.02, 0.99, 0.07], [0, -0.13, 1.16, 0.1]], pontudo: [[0, 0.02, 1.0, 0.11], [0, -0.2, 1.38, 0.045]], palhaco: [[0, -0.16, 1.08, 0.22]],
};
export const cabeca25Estilo = (p: Pen, L: Look25, P: Pose25, B: Base, c: Pt, light: number, tela: Tela, ex: Extra25): PonteCabeca => {
  const g = p.g, e = L.estilo!, r = R * c.k, k = c.k, z = tela.cam.position.clone().sub(B.o).normalize(), dx = V3().setFromMatrixColumn(tela.cam.matrixWorld, 1).cross(z).normalize(), dy = z.clone().cross(dx), an = L.anat!;
  const roll = Math.atan2(B.Y.dot(dx), B.Y.dot(dy)), ux = dx.clone().multiplyScalar(Math.cos(roll)).addScaledVector(dy, -Math.sin(roll)), psi = (Math.atan2(B.Z.dot(ux), B.Z.dot(z)) * 180) / Math.PI, incl = B.Y.dot(z), bz = B.Z.dot(z);
  const costas = Math.abs(psi) > 96, t = costas ? (psi > 0 ? 180 - psi : -180 - psi) / 62 : psi / 62, tc = clamp(t, -1, 1), fx = tc * R * 0.37, st = L.hairStyle as never, nativo = ["curto", "cachos", "coque"].includes(L.hairStyle as string) && !L.cabeloCheio;
  const preso = cabeloPreso(st, costas), lk = L as PaperLook, bal = ex.balanco ?? 0, fase = ex.fase ?? 0, cobre = !!e.chapeu && ["hijab", "keffiyeh", "turbanteAlto", "gele"].includes(e.chapeu as string);
  /** desenho plano no lugar da cabeça (chapéus e cabelos já sabem girar sozinhos) */
  const plano = (f: (q: Pen) => void, desce = 0) => { g.save(); g.translate(c.x, c.y); g.rotate(roll); g.scale(k, k); g.translate(0, R * desce * incl); anime(() => f(new Pen(g))); g.restore(); };
  const dir = (n: V, h = 1): { p: P2; z: number } => { const a = n.dot(dx), b = n.dot(dy), q = n.dot(z), m = q < 0 ? h / (Math.hypot(a, b) || 1) : h; return { p: [c.x + a * m * r, c.y - b * m * r], z: q }; };
  const mist = (a: number, b: number, w: number) => V3().addScaledVector(B.X, a).addScaledVector(B.Y, b).addScaledVector(B.Z, w);
  /** desenho do rosto (centro 0,0 e raio R) -> bola da cabeça */
  const colada = new PenColada(g, (X, Y) => {
    const a = X / R, b = -Y / R, l = Math.hypot(a, b);
    if (l < 0.999) { const q = dir(mist(a, b, Math.sqrt(1 - l * l))); return { p: [q.p[0] / k, q.p[1] / k], v: q.z > 0.05 }; }
    const n = mist(a, b, 0); return { p: [(c.x + n.dot(dx) * r) / k, (c.y - n.dot(dy) * r) / k], v: bz > -0.1 };
  });
  const naBola = (f: (q: Pen) => void) => { if (bz < -0.75) return; g.save(); g.scale(k, k); anime(() => f(colada)); g.restore(); };
  const bo = (a: number, b: number, w: number, q: number) => { const n = mist(a, b, w); return oval(c.x + n.dot(dx) * r, c.y - n.dot(dy) * r, q * r, q * r, 36); };
  const ro = e.rosto ?? {}, pz = e.peso ?? an.peso ?? 0, gd = Math.max(0, pz), la = (ro.largo ?? 1) + 0.17 * gd, qx = ro.queixo ?? 0, qd = ro.quadrado ?? 0, os = (ro.ossudo ?? 0) + 0.5 * Math.max(0, -pz), q0 = an.fem ? 0.2 : 0.24, qy = -0.82 - qx * 0.9 + 0.05 * qd;
  const cabelo = (q: "corpo" | "tras" | "frente") => plano((u) => cabelo3d(u, lk, 0, 0, R, t, costas, light, bal, q), 0.3);
  const nz = (): P2[] => casca(NARIZES[e.pintura === "palhaco" ? "palhaco" : (e.nariz as string) ?? (an.fem ? "mulher" : "padrao")].flatMap((q) => bo(...q)));
  const semCabelo = nativo || cobre;
  return {
    nativo: semCabelo, orelha: e.orelhas ?? 1,
    cabeloAtras: () => { if (semCabelo) return; if (preso) cabelo("corpo"); else plano((u) => cabeloNuca(u, lk, 0, 0, R, tc, light, bal), 0.3); },
    atras: () => { if (semCabelo || L.capuz) return; if (preso) cabelo("tras"); else plano((u) => cabeloVolume(u, lk, 0, 0, R, tc, light), 0.3); },
    nariz: () => { if (bz > -0.35) anime(() => piece(p, nz(), L.skin, light, { shadow: false, rim: 2.6 * k })); },
    rosto: () => anime(() => {
      const deLado = !!L.barba && !["bigode", "bigodao", "porFazer", "rala"].includes(L.barba as string) && Math.abs(psi) > 46, sBarba = clamp((Math.abs(psi) - 46) / 14, 0, 1);
      const pap = Math.max(ro.papada ?? 0, (gd - 0.5) * 1.5); if (pap > 0.02) piece(p, casca([...bo(0, -0.86 - 0.1 * pap, 0.2, 0.42 + 0.2 * pap), ...bo(0, -0.7, 0, 0.5)]), L.skin, light, { rim: 3 * k });
      const mb = 0.34 * la, jw = (0.34 + 0.1 * qd) * la * (1 - 0.12 * os), jr = 0.28 + 0.06 * qd - 0.05 * os + 0.06 * gd, bq = 0.54 - 0.04 * os, cq = 0.1 + 0.1 * qd;
      piece(p, casca([...bo(0, 0.1, 0, 0.92), ...bo(-mb, -0.24, 0.2, bq), ...bo(mb, -0.24, 0.2, bq), ...bo(-jw, -0.6, 0.22, jr), ...bo(jw, -0.6, 0.22, jr), ...bo(-cq, qy, 0.42, q0), ...bo(cq, qy, 0.42, q0)]), L.skin, light, { flat: 0.5, rim: 4 * k });
      naBola((u) => { if (L.pele) detalhesPele(u, L.pele, L.skin, 0, 0, R, 0, 0, light); if (deLado) { u.g.save(); u.g.globalAlpha *= 1 - sBarba; } barbaAtras(u, L.barba, L.barbaCor ?? L.hair, 0, 0, R, 0, 0, light); if (deLado) u.g.restore(); });
      if (deLado && bz > -0.5) { // de perfil a barba é uma casca em volta do queixo, recortada da orelha até a boca
        const cv = L.barba === "cavanhaque", a0 = cv ? 0.6 : -0.12, q = (b: number, w: number): P2 => { const n = mist(0, b, w); return [c.x + n.dot(dx) * r, c.y - n.dot(dy) * r]; };
        g.save(); g.globalAlpha *= sBarba; p.clip([q(cv ? -0.5 : 0.02, a0), q(cv ? -0.5 : -0.2, 0.2), q(-0.5, 0.62), q(-0.36, 0.86), q(-0.3, 1.5), q(-2, 1.5), q(-2, a0)], () => piece(p, casca([...bo(-jw, -0.58, 0.2, jr + 0.05), ...bo(jw, -0.58, 0.2, jr + 0.05), ...bo(0, qy - 0.03, 0.46, q0 + 0.07), ...bo(0, qy - 0.06, 0.3, q0 + 0.08), ...bo(0, -0.4, 0.62, 0.3)]), L.barbaCor ?? L.hair, light, { shadow: false, rim: 3 * k })); g.restore();
      }
    }),
    cabelo: () => { if (semCabelo || L.capuz) return; if (preso) cabelo("frente"); else if (!costas) plano((u) => cabeloFrente(u, lk, 0, 0, R, tc, light), 0.3); },
    cara: () => {
      const s = clamp((62 - Math.abs(psi)) / 24, 0, 1);
      if (s > 0 && e.pintura !== "palhaco") { g.save(); g.globalAlpha *= s; naBola((u) => { if (!narizEstilo(u, lk, 0, 0, 0, light)) line(u, an.fem ? [[2, 10], [7, 14], [1, 19]] : [[2, 2], [9, 9], [8, 16], [1, 20]], an.fem ? 3.8 : 4.4, mul(L.skin, [0.62, 0.48, 0.44])); }); g.restore(); }
      if (!costas && s < 1 && e.nariz && bz > 0.12) { g.save(); g.globalAlpha *= 1 - s; anime(() => piece(p, nz(), mix(L.skin, "#ffffff", 0.05), light, { shadow: false, rim: 2 * k })); g.restore(); }
      if (!ex.face) return false;
      const F = ajustaFace({ ...ex.face, look: [clamp(ex.face.look[0] + P.olhaX, -1, 1), clamp(ex.face.look[1] + P.olhaY, -1, 1)], blush: L.blush ? Math.max(ex.face.blush, 0.6) : ex.face.blush }, e);
      naBola((u) => desenhaRosto(u, L as never, F, 0, 0, R, 0, 0, light, fase, Math.max(ex.pisca ?? 0, P.pisca))); return true;
    },
    depois: () => {
      naBola((u) => {
        rostoEstilo(u, lk, 0, 0, R, 0, 0, light, 0, ex.face?.mouthOpen ?? P.boca); bigode(u, L.barba, L.barbaCor ?? L.hair, 0, 0, 0, light);
        if (L.patch) { const s = L.patch; u.poly(oval(s * 27, -4, 20, 18), "#1c1820", 0); if ((L as { patchLuz?: boolean }).patchLuz) { line(u, [...oval(s * 27, -4, 14, 12.5, 20), [s * 27 + 14, -4]], 3, "#5ff0e0"); line(u, [[s * 27 - 7, 0], [s * 27, -8], [s * 27 + 7, 0]], 3.4, "#ffd84a"); } line(u, [[s * 12, -16], [-s * 60, -34]], 5, "#1c1820"); line(u, [[s * 44, -12], [s * 68, -20]], 5, "#1c1820"); }
      });
      const oc = L.oculos ?? (L.glasses ? "redondo" : undefined), oc2 = L.oculosCor ?? "#2b2733";
      if (oc) {
        for (const s of [-1, 1]) { const h = Array.from({ length: 8 }, (_, i) => { const a = rad(lerp(40, 88, i / 7)); return dir(mist(s * Math.sin(a), 0.05, Math.cos(a)).normalize(), 1.03); }).filter((q) => q.z > 0.08).map((q) => q.p); if (h.length > 1) line(p, h, 4 * k, oc2); }
        naBola((u) => oculos(u, oc as never, oc2, 0, 0, 0));
      }
      plano((u) => { fiosEstilo(u, lk, 0, 0, R, t, costas, fase, bal); if (!L.capuz) chapeu(u, L.chapeu, L.chapeuCor ?? "#3a6ea5", L.chapeuCor2 ?? "#f2c14e", 0, 0, R, tc, light); chapeuEstilo(u, lk, 0, 0, R, t, costas, light, fx); if (L.fone) fone(u, L.fone as never, 0, 0, R, tc, light); }, 0.22);
    },
  };
};
