// GERADOR DE CASAS do bairro: cada casa sai de uma "ficha" (largura, andares, cor, recuo, muro, telhado...) com janelas
// de verdade (moldura, vidro com cortina/persiana, peitoril e grade), porta, laje com platibanda e caixa d'água, telhado
// de telha ou de fibrocimento, varanda, ar-condicionado, antena, varal, padrão de luz, sujeira e pichação.
// Sistema local: a fachada fica no plano z = 0 (a calçada vai de z 0 a 1,8), o corpo da casa vai para -z.
import * as THREE from "three";
import { Obra, MatDef, lam, hh, pick, glowMat } from "./pecas";
import * as TX from "./texturas";
import type { Kit } from "./mundo";

export const CORES = ["#f3d36b", "#8fd3c1", "#f4a7a0", "#b7d97a", "#f6c28b", "#c9b6e4", "#7fc8f8", "#e7d3a8", "#f0e6d2", "#e98c5d", "#d6e4f0", "#9fd69a", "#ffb36b", "#e8e1c9"];
export const CALCS = ["calc|pedras", "calc|ladrilho", "calc|xadrez", "calc|cimento", "calc|concreto", "calc|cimento"];

/** materiais da obra pelo nome (ver Obra em pecas.ts). Os vidros "B" acendem de noite. */
export const NOITE: THREE.MeshBasicMaterial[] = [];
export const LAMPADAS: THREE.MeshBasicMaterial[] = [];
export function materiais(kit: Kit) {
  const cache = new Map<string, MatDef>();
  const T = (n: string) => { const t = kit.tex[n]; if (!t) return undefined; const c = t.clone(); c.wrapS = c.wrapT = THREE.RepeatWrapping; c.repeat.set(1, 1); c.needsUpdate = true; return c; };
  const col = (hex: string, k = 1) => new THREE.Color(hex).multiplyScalar(k);
  const mk = (key: string, p: THREE.MeshLambertMaterialParameters) => () => lam(`mi_${key}`, p);
  return (key: string): MatDef => {
    let d = cache.get(key); if (d) return d;
    const [kind, a = "", b = ""] = key.split("|");
    switch (kind) {
      case "reb": d = { mat: mk(key, { map: T("reboco"), color: col(a, 1.18) }), tile: [2.6, 2.6] }; break;
      case "sujo": d = { mat: mk(key, { map: T("rebocoSujo"), color: col(a || "#ffffff", 1.1) }), tile: [3, 3] }; break;
      case "tijolo": d = { mat: mk(key, { map: T("tijolo"), color: new THREE.Color(1.3, 0.98, 0.78) }), tile: [1.5, 1.5] }; break;
      case "muro": d = { mat: mk(key, { map: T("muro"), color: col(a || "#ffffff", 1.15) }), tile: [2.6, 2.6] }; break;
      case "concreto": d = { mat: mk(key, { map: T("concreto"), color: col(a || "#dcd8ce") }), tile: [3, 3] }; break;
      case "asfalto": d = { mat: mk(key, { map: T("asfalto"), color: col("#a4a6ae") }), tile: [6, 6], shadow: false }; break;
      case "calc": {
        const m: Record<string, [string, number, string]> = { pedras: ["pedras", 1.6, "#d8d0c4"], ladrilho: ["ladrilho", 1.1, "#f0e0d0"], xadrez: ["xadrez", 1.4, "#e8e0d8"], cimento: ["cimento", 3, "#d6d4cc"], concreto: ["Concrete049", 4, "#c4c2bb"], ceramica: ["ceramica", 1.2, "#f0ece4"], quintal: ["ladrilho", 0.9, "#e0b0a0"] };
        const [t, s, c] = m[a] ?? m.cimento; d = { mat: mk(key, { map: T(t), color: col(c) }), tile: [s, s], shadow: false }; break;
      }
      case "grama": d = { mat: mk(key, { map: T("grama"), color: col("#c8e0a0") }), tile: [5, 5], shadow: false }; break;
      case "terra": d = { mat: mk(key, { map: T("terra"), color: col("#f0d8b8") }), tile: [6, 6], shadow: false }; break;
      case "telha": d = { mat: mk(key, { map: TX.telha() }), tile: [1.1, 1.1] }; break;
      case "fibro": d = { mat: mk(key, { map: TX.fibro() }), tile: [1.2, 1.2] }; break;
      case "zinco": d = { mat: mk(key, { map: T("ferrugem"), color: col("#e0e0e0") }), tile: [2, 2] }; break;
      case "azulejo": d = { mat: mk(key, { map: TX.azulejo() }), tile: [0.3, 0.3] }; break;
      case "bloco": d = { mat: mk(key, { map: TX.blocoTex() }), tile: [0.8, 0.8] }; break;
      case "madeira": d = { mat: mk(key, { map: T("madeira"), color: col(a || "#ffffff") }), tile: [1.4, 1.4] }; break;
      case "laminado": d = { mat: mk(key, { map: T("laminado") }), tile: [2, 2], shadow: false }; break;
      case "ceramica": d = { mat: mk(key, { map: T("ceramica"), color: col(a || "#ffffff") }), tile: [1.2, 1.2], shadow: false }; break;
      case "cimento": d = { mat: mk(key, { map: T("cimento"), color: col(a || "#c8c6c0") }), tile: [3, 3], shadow: false }; break;
      case "cor": d = { mat: mk(key, { color: col(a) }) }; break;
      case "porta": d = { mat: mk(key, { map: TX.porta(a, b) }) }; break;
      case "placa": d = { mat: mk(key, { map: TX.placa(a, b, key.split("|")[3] || undefined) }), shadow: false }; break;
      case "placaRua": d = { mat: mk(key, { map: TX.placaRua(a) }), shadow: false }; break;
      case "toldo": d = { mat: mk(key, { map: TX.toldo(a) }) }; break;
      case "interior": d = { mat: mk(key, { map: TX.interiorLoja(a) }), shadow: false }; break;
      case "tex": {
        const f: Record<string, () => THREE.Texture> = { posterCurva: TX.posterCurva, posterPlaneta: TX.posterPlaneta, calendario: TX.calendario, mapaCortica: TX.mapaCortica, quadroBranco: TX.quadroBranco, noBreak: TX.noBreak, anuncio: TX.anuncioCurva, tapete: TX.tapete };
        d = { mat: mk(key, { map: f[a]() }), shadow: false }; break;
      }
      case "vid": { // vidro: A fica escuro de noite, B acende
        const m = new THREE.MeshBasicMaterial({ map: TX.vidroTex(Number(b)), color: col("#ffffff", 0.92) });
        if (a === "B") NOINTE_PUSH(m);
        d = { mat: () => m, glow: true }; break;
      }
      case "tela": { const m = new THREE.MeshBasicMaterial({ map: TX.telaTex(Number(a)), color: col("#ffffff", 1.25) }); d = { mat: () => m, glow: true }; break; }
      case "glow": { const m = glowMat(a, Number(b || 1.5)); d = { mat: () => m, glow: true }; break; }
      case "lamp": { const m = glowMat(a, 1); LAMPADAS.push(m); d = { mat: () => m, glow: true }; break; }
      case "dec": { // adesivo transparente (sujeira, pichação, alambrado)
        const t = a === "sujeira" ? TX.sujeira() : a === "alambrado" ? TX.alambrado() : TX.pichacao(Number(b));
        const m = lam(`mi_${key}`, { map: t, transparent: true, depthWrite: false, alphaTest: a === "alambrado" ? 0.3 : 0, side: a === "alambrado" ? THREE.DoubleSide : THREE.FrontSide, polygonOffset: true, polygonOffsetFactor: -2 });
        d = { mat: () => m, shadow: false, tile: a === "alambrado" ? [0.6, 0.6] : undefined }; break;
      }
      default: d = { mat: mk(key, { color: "#ff00ff" }) };
    }
    cache.set(key, d);
    return d;
  };
}
const NOINTE_PUSH = (m: THREE.MeshBasicMaterial) => NOITE.push(m);

// ---------------- peças ----------------
/** janela na fachada (plano z): moldura de alumínio, vidro, trilho, peitoril e grade (opcional) */
export function janela(o: Obra, cx: number, y0: number, w: number, h: number, z: number, r: number, grade = false, moldura = "cor|#ecebe6") {
  const v = Math.floor(hh(r * 31.7) * 6), lit = hh(r * 7.3) > 0.45 ? "B" : "A", t = 0.05;
  o.plane(`vid|${lit}|${v}`, cx, y0 + h / 2, z + 0.012, w, h);
  o.box(moldura, cx - w / 2 - t, y0 - t, z, cx + w / 2 + t, y0, z + 0.05); o.box(moldura, cx - w / 2 - t, y0 + h, z, cx + w / 2 + t, y0 + h + t, z + 0.05);
  o.box(moldura, cx - w / 2 - t, y0, z, cx - w / 2, y0 + h, z + 0.05); o.box(moldura, cx + w / 2, y0, z, cx + w / 2 + t, y0 + h, z + 0.05);
  o.box(moldura, cx - 0.018, y0, z, cx + 0.018, y0 + h, z + 0.035);
  o.box("concreto", cx - w / 2 - 0.12, y0 - t - 0.05, z, cx + w / 2 + 0.12, y0 - t, z + 0.11);
  if (grade) grades(o, cx - w / 2 - 0.02, cx + w / 2 + 0.02, y0 - 0.03, y0 + h + 0.03, z + 0.11, hh(r * 3) > 0.6 ? "cor|#f4f1ea" : "cor|#23262c");
}
export function grades(o: Obra, x0: number, x1: number, y0: number, y1: number, z: number, cor = "cor|#23262c", passo = 0.12) {
  for (let x = x0 + passo / 2; x < x1; x += passo) o.box(cor, x - 0.008, y0, z, x + 0.008, y1, z + 0.016);
  for (const y of [y0 + 0.02, (y0 + y1) / 2, y1 - 0.02]) o.box(cor, x0, y - 0.012, z - 0.006, x1, y + 0.012, z + 0.022);
}
export function portaCasa(o: Obra, x0: number, w: number, h: number, z: number, kind: "mad" | "aco" | "grade" | "portao", cor: string, y0 = 0.12) {
  o.box(`porta|${kind}|${cor}`, x0, y0, z, x0 + w, y0 + h, z + 0.04);
  const f = "cor|#5a4a3a";
  if (kind !== "portao") { o.box(f, x0 - 0.06, y0, z, x0, y0 + h + 0.06, z + 0.06); o.box(f, x0 + w, y0, z, x0 + w + 0.06, y0 + h + 0.06, z + 0.06); o.box(f, x0 - 0.06, y0 + h, z, x0 + w + 0.06, y0 + h + 0.06, z + 0.06); }
  o.box("concreto", x0 - 0.08, 0.0, z, x0 + w + 0.08, y0 + 0.02, z + 0.2); // soleira
}
export function caixaDagua(o: Obra, x: number, y: number, z: number, r = 0.55) {
  o.cyl("cor|#2b68c8", x, y, z, r * 0.92, r, r * 1.35, 14); o.cyl("cor|#1f56a8", x, y + r * 1.35, z, r * 1.04, r * 0.7, 0.12, 14);
}
export function varal(o: Obra, x0: number, x1: number, y: number, z: number, s: number) {
  o.rod("cor|#7a7a7a", [x0, y, z], [x0, y + 1.6, z], 0.025); o.rod("cor|#7a7a7a", [x1, y, z], [x1, y + 1.6, z], 0.025);
  for (const dz of [-0.15, 0.15]) o.fio("cor|#e8e8e8", [x0, y + 1.55, z + dz], [x1, y + 1.55, z + dz], 0.08, 0.005);
  const cols = ["#c0262e", "#2a6fd1", "#f3d36b", "#f4f1ea", "#5aa36b", "#e89aa8"];
  for (let i = 0; i < 5; i++) { const x = x0 + 0.3 + (x1 - x0 - 0.6) * (i / 4); const w = 0.3 + hh(s + i) * 0.25, h = 0.35 + hh(s * 2 + i) * 0.35; o.box(`cor|${cols[Math.floor(hh(s * 3 + i) * 6)]}`, x - w / 2, y + 1.5 - h, z - 0.15 + (i % 2) * 0.3 - 0.005, x + w / 2, y + 1.5, z - 0.15 + (i % 2) * 0.3 + 0.005); }
}
export function arCondicionado(o: Obra, x: number, y: number, z: number) {
  o.box("cor|#ecebe6", x, y, z, x + 0.8, y + 0.52, z + 0.3); for (let i = 0; i < 6; i++) o.box("cor|#9a9a96", x + 0.08, y + 0.08 + i * 0.065, z + 0.3, x + 0.72, y + 0.1 + i * 0.065, z + 0.31);
  o.box("cor|#5a5a5a", x + 0.1, y - 0.05, z + 0.05, x + 0.14, y, z + 0.25); o.box("cor|#5a5a5a", x + 0.66, y - 0.05, z + 0.05, x + 0.7, y, z + 0.25);
}
export function antena(o: Obra, x: number, y: number, z: number, parab: boolean) {
  if (parab) { o.rod("cor|#9a9a9a", [x, y, z], [x, y + 0.9, z], 0.025); o.geo("cor|#e6e6e2", new THREE.SphereGeometry(0.42, 12, 6, 0, Math.PI * 2, 0, 0.62).rotateX(1.25).translate(x, y + 1.0, z + 0.1)); }
  else { o.rod("cor|#9a9a9a", [x, y, z], [x, y + 2.2, z], 0.015); for (let i = 0; i < 4; i++) o.rod("cor|#9a9a9a", [x - 0.4 + i * 0.05, y + 1.7 + i * 0.12, z], [x + 0.4 - i * 0.05, y + 1.7 + i * 0.12, z], 0.008); }
}
export function padraoLuz(o: Obra, x: number, z: number) {
  o.box("cor|#c9c6bd", x, 0.9, z, x + 0.4, 1.7, z + 0.16); o.box("cor|#8a8a86", x + 0.06, 1.25, z + 0.16, x + 0.34, 1.6, z + 0.17); o.rod("cor|#3a3a3a", [x + 0.2, 1.7, z + 0.08], [x + 0.2, 2.6, z + 0.08], 0.02);
}
export function placaNumero(o: Obra, x: number, y: number, z: number, n: string) { o.box(`placa|${n}|#f4f1ea|#1b1420`, x, y, z, x + 0.24, y + 0.16, z + 0.02); }

// ---------------- a ficha da casa ----------------
export type Casa = {
  w: number; d: number; andares: number; cor: string; seed: number;
  corCima?: string; tijoloCima?: boolean; recuo?: number; frente?: "porta" | "garagem" | "loja" | "nada";
  muro?: "grade" | "cheio"; telhado?: "laje" | "colonial" | "fibro"; varanda?: boolean; det?: number;
  ladoE?: boolean; ladoD?: boolean; h0?: number; numero?: string; calc?: string; semCalcada?: boolean; azulejo?: boolean;
  loja?: { sign: string; col: string; kind: string; toldo?: boolean };
  /** só os andares de cima (o térreo é feito à parte: lan, casa do Ivou) */
  soCima?: boolean;
};
/** ficha sorteada (ruas de casa comum) */
export const sorteia = (w: number, d: number, seed: number, det = 1): Casa => {
  const R = (k: number) => hh(seed * 17.13 + k * 3.7);
  const andares = Math.min(3, 1 + Math.floor(R(1) * 2.5 + (det < 0.6 ? 0 : 0.2)));
  const telhado = andares <= 2 && R(2) > 0.62 ? "colonial" : R(2) < 0.12 ? "fibro" : "laje";
  return {
    w, d, andares, seed, det, cor: pick(CORES, R(3)), corCima: R(4) > 0.7 ? pick(CORES, R(5)) : undefined, tijoloCima: R(6) > 0.55,
    recuo: R(7) > 0.62 ? 1.2 + R(8) * 0.8 : 0, frente: w > 4.0 && R(9) > 0.55 ? "garagem" : "porta", muro: R(10) > 0.45 ? "grade" : "cheio",
    telhado, varanda: andares >= 2 && R(11) > 0.55, numero: String(10 + Math.floor(R(12) * 480)), calc: pick(CALCS, R(13)),
  };
};

/** constrói uma casa no sistema local atual da obra; devolve o ponto (local) onde chega o fio do poste */
export function casa(o: Obra, s: Casa) {
  const R = (k: number) => hh(s.seed * 13.37 + k * 5.1);
  const r = s.recuo ?? 0, h0 = s.h0 ?? 3.0, HA = 2.8, W = s.w, D = s.d, det = s.det ?? 1;
  const paint = `reb|${s.cor}`, top = h0 + (s.andares - 1) * HA;
  const cimaMat = (k: number) => (s.tijoloCima ? "tijolo" : `reb|${s.corCima ?? s.cor}`) + (k > 0 ? "" : "");
  if (!s.semCalcada) o.floor(s.calc ?? "calc|cimento", 0.02, 0.02, W - 0.02, 1.76, 0.124);
  // ---------- térreo ----------
  if (!s.soCima) {
    if (s.frente === "loja" && s.loja) loja(o, s, h0);
    else {
      o.box(paint, 0, 0, -D, W, h0, -r);
      if (s.azulejo) o.box("azulejo", -0.005, 0.12, -r - 0.01, W + 0.005, 1.05, -r + 0.012);
      o.plane("dec|sujeira", W / 2, 0.55, -r + 0.014, W, 0.85);
      const garagem = s.frente === "garagem";
      // fachada do térreo
      if (r <= 0.01 && garagem) { portaCasa(o, 0.3, 2.5, 2.2, 0, "portao", pick(["#2a2e36", "#7a2a2a", "#e8e4da", "#2a5a8a"], R(1))); if (W > 3.9) portaCasa(o, 3.0, 0.85, 2.1, 0, "mad", "#6b4a3a"); }
      else {
        const dx = R(2) > 0.5 ? 0.35 : W - 1.25;
        portaCasa(o, dx, 0.9, 2.1, -r, R(3) > 0.6 ? "aco" : "mad", pick(["#6b4a3a", "#8a5a3a", "#3a5a7a", "#7a7a76"], R(4)));
        const wx0 = dx < 1 ? 1.4 : 0.2, wx1 = dx < 1 ? W - 0.2 : W - 1.45, ww = Math.min(1.5, wx1 - wx0 - 0.3);
        if (ww > 0.7) janela(o, (wx0 + wx1) / 2, 1.0, ww, 1.1, -r, s.seed + 0.1, R(5) > 0.3);
        if (det > 0.5) padraoLuz(o, dx < 1 ? dx + 1.0 : dx - 0.55, r > 0 ? 0 : -r);
        if (s.numero) placaNumero(o, dx + 0.33, 2.32, -r, s.numero);
        if (det > 0.5) { o.box("cor|#f4f1ea", dx + 0.35, 2.32 + 0.22, -r, dx + 0.55, 2.32 + 0.34, -r + 0.12); o.box("lamp|#fff0c8", dx + 0.37, 2.5, -r + 0.06, dx + 0.53, 2.55, -r + 0.11); }
      }
      // recuo: piso, muro, portão
      if (r > 0.01) {
        o.floor("calc|quintal", 0, -r, W, 0, 0.125);
        const hm = s.muro === "cheio" ? 1.9 : 1.0, gates: [number, number][] = garagem ? [[0.3, 2.9], [3.05, 3.95]] : [[R(2) > 0.5 ? 0.35 : W - 1.25, (R(2) > 0.5 ? 0.35 : W - 1.25) + 0.9]];
        let x = 0; const muro = `muro|${s.cor}`;
        for (const [a, b] of gates.filter(([, b]) => b < W)) { if (a > x) o.box(muro, x, 0, -0.15, a, hm, 0); x = b; }
        if (x < W) o.box(muro, x, 0, -0.15, W, hm, 0);
        o.box(muro, 0, 0, -r, 0.15, hm, 0); o.box(muro, W - 0.15, 0, -r, W, hm, 0);
        if (s.muro === "grade") grades(o, 0, W, hm, 2.0, -0.08, "cor|#f4f1ea", 0.14);
        for (const [a, b] of gates.filter(([, b]) => b < W)) portaCasa(o, a, b - a, b - a > 1.5 ? 2.0 : 1.95, -0.1, b - a > 1.5 ? "portao" : "grade", b - a > 1.5 ? "#e8e4da" : "#2a2e36");
        o.plane("dec|sujeira", W / 2, 0.45, 0.004, W, 0.7);
        if (det > 0.5 && R(14) > 0.72) o.plane(`dec|pich|${Math.floor(R(15) * 9)}`, W * 0.55, hm * 0.55, 0.006, Math.min(2.2, W * 0.6), Math.min(1.1, hm * 0.7));
        if (garagem) { o.box("concreto", 0.3, 0.0, -r, 2.9, 0.13, 0.0); }
        // janelas da fachada recuada
        if (garagem) { portaCasa(o, W - 1.25, 0.9, 2.1, -r, "mad", "#6b4a3a"); janela(o, 1.6, 1.0, 1.4, 1.1, -r, s.seed + 0.2, true); }
      } else if (det > 0.5 && R(14) > 0.8) o.plane(`dec|pich|${Math.floor(R(15) * 9)}`, W * 0.5, 0.75, 0.016, Math.min(2.0, W * 0.5), 0.7);
      if (det > 0.5 && r <= 0.01 && R(16) > 0.82) { o.geo(`toldo|${pick(["#c8202a", "#2a6fd1", "#3f8a3a"], R(17))}`, new THREE.BoxGeometry(1.4, 0.04, 0.7).rotateX(0.25).translate(R(2) > 0.5 ? 0.8 : W - 0.8, 2.45, 0.33)); }
    }
  }
  // ---------- andares de cima ----------
  for (let k = 1; k < s.andares; k++) {
    const y0 = h0 + (k - 1) * HA, m = cimaMat(k);
    o.box(m, 0.01, y0, -D, W - 0.01, y0 + HA, -r);
    o.box("concreto", -0.02, y0 - 0.15, -r, W + 0.02, y0 + 0.03, -r + 0.05); // a borda da laje
    if (s.varanda && k === 1) {
      o.box("concreto", 0.1, y0 - 0.15, -r, W - 0.1, y0 + 0.02, -r + 0.95);
      grades(o, 0.1, W - 0.1, y0 + 0.02, y0 + 1.0, -r + 0.92, "cor|#23262c", 0.11);
      for (const x of [0.12, W - 0.14]) for (let z = -r + 0.1; z < -r + 0.9; z += 0.11) o.box("cor|#23262c", x, y0 + 0.02, z, x + 0.016, y0 + 1.0, z + 0.016);
      const pw = Math.min(1.8, W - 1.2); janela(o, W / 2, y0 + 0.05, pw, 2.1, -r, s.seed + k, false);
      if (R(20 + k) > 0.5) o.geo("cor|#4f8a3a", new THREE.IcosahedronGeometry(0.28, 0).translate(0.45, y0 + 0.35, -r + 0.5)); // vaso na varanda
    } else {
      const n = W >= 4.4 ? 2 : 1;
      for (let i = 0; i < n; i++) janela(o, n === 1 ? W / 2 : W * (0.27 + 0.46 * i), y0 + 0.95, n === 1 ? Math.min(1.4, W - 1) : 1.1, 1.15, -r, s.seed + k * 3 + i, R(30 + k + i) > 0.6);
    }
    if (det > 0.5 && R(40 + k) > 0.55) arCondicionado(o, W * 0.75 - 0.4 > W - 1 ? W - 1.0 : W * 0.75 - 0.4, y0 + 2.15, -r);
  }
  // lados à mostra (esquinas): janelas em cada andar
  for (const [lado, on] of [["E", s.ladoE], ["D", s.ladoD]] as const) {
    if (!on) continue;
    const L = D - r;
    const fn = () => { for (let k = 0; k < s.andares; k++) { const y0 = k === 0 ? 1.0 : h0 + (k - 1) * HA + 0.95; const n = Math.max(1, Math.floor(L / 2.6)); for (let i = 0; i < n; i++) janela(o, (L / n) * (i + 0.5), y0, 1.0, 1.1, 0, s.seed + 50 + k * 7 + i, k === 0); } if (!s.soCima) o.plane("dec|sujeira", L / 2, 0.55, 0.014, L, 0.85); };
    if (lado === "E") o.em(0, 0, -D, -Math.PI / 2, fn); else o.em(W, 0, -r, Math.PI / 2, fn);
  }
  // ---------- telhado ----------
  const topMat = s.andares > 1 ? cimaMat(1) : paint;
  if (s.telhado === "colonial") {
    const half = (D - r) / 2 + 0.35, rise = 1.05, L = Math.hypot(half, rise), a = Math.atan2(rise, half), zc = (-r - D) / 2;
    o.geo("telha", new THREE.BoxGeometry(W + 0.6, 0.06, L).rotateX(a).translate(W / 2, top + rise / 2, zc + half / 2));
    o.geo("telha", new THREE.BoxGeometry(W + 0.6, 0.06, L).rotateX(-a).translate(W / 2, top + rise / 2, zc - half / 2));
    const sh = new THREE.Shape([new THREE.Vector2(-(D - r) / 2, 0), new THREE.Vector2((D - r) / 2, 0), new THREE.Vector2(0, rise - 0.05)]);
    for (const x of [0, W - 0.14]) o.geo(topMat, new THREE.ExtrudeGeometry(sh, { depth: 0.14, bevelEnabled: false }).rotateY(Math.PI / 2).translate(x, top, zc));
    o.box("cor|#8a3a1e", -0.3, top + rise - 0.02, zc - 0.08, W + 0.3, top + rise + 0.06, zc + 0.08); // cumeeira
  } else if (s.telhado === "fibro") {
    const L = D - r + 0.5, a = 0.12;
    o.geo("fibro", new THREE.BoxGeometry(W + 0.3, 0.03, L).rotateX(-a).translate(W / 2, top + 0.42, (-r - D) / 2 + 0.1));
    o.box(topMat, 0, top, -r - 0.12, W, top + 0.75, -r);
  } else {
    o.box(topMat, 0, top, -r - 0.12, W, top + 0.45, -r); o.box(topMat, 0, top, -D, W, top + 0.45, -D + 0.12);
    o.box(topMat, 0, top, -D, 0.12, top + 0.45, -r); o.box(topMat, W - 0.12, top, -D, W, top + 0.45, -r);
    o.box("concreto", 0, top + 0.45, -r - 0.14, W, top + 0.5, -r + 0.02);
    caixaDagua(o, 0.9 + R(50) * (W - 1.8), top, -D * 0.6 - r * 0.4, 0.5 + R(51) * 0.15);
    if (det > 0.5 && R(52) > 0.5) varal(o, 0.5, Math.min(W - 0.5, 3.2), top, -D * 0.35 - r * 0.6, s.seed);
    if (det > 0.4 && R(53) > 0.4) antena(o, W - 0.6, top, -D * 0.4, R(54) > 0.5);
  }
  return [W * 0.5, Math.min(top - 0.3, 5.4), -r + 0.05] as [number, number, number];
}

/** frente de loja (térreo): porta de aço enrolada, o fundo da loja, balcão e a placa */
function loja(o: Obra, s: Casa, h0: number) {
  const L = s.loja!, W = s.w, D = s.d, ox0 = 0.35, ox1 = W - 0.35, paint = `reb|${L.col}`;
  o.box(paint, 0, 0, -D, W, h0, -1.6);
  o.box(paint, 0, 0, -1.6, ox0, h0, 0); o.box(paint, ox1, 0, -1.6, W, h0, 0); o.box(paint, ox0, 2.45, -1.6, ox1, h0, 0);
  o.plane(`interior|${L.kind}`, W / 2, 1.225, -1.59, ox1 - ox0, 2.45);
  o.floor("calc|ladrilho", ox0, -1.6, ox1, 0, 0.02);
  o.box("cor|#2a2228", ox0, 2.44, -1.6, ox1, 2.46, 0);
  o.box("cor|#efe6d6", ox0 + 0.1, 0, -0.45, ox1 - 0.1, 1.0, -0.12);
  o.box("cor|#8a9099", ox0, 2.32, -0.25, ox1, 2.45, 0);
  o.plane(`placa|${L.sign}|${L.kind === "lan" ? "#2a6fd1" : "#1f3566"}`, W / 2, 2.82, 0.02, W - 0.4, (W - 0.4) * 0.215);
  o.plane("dec|sujeira", ox0 / 2, 0.55, 0.014, ox0, 0.85); o.plane("dec|sujeira", (ox1 + W) / 2, 0.55, 0.014, W - ox1, 0.85);
  if (L.toldo) o.geo(`toldo|${L.col}`, new THREE.BoxGeometry(W - 0.2, 0.04, 1.0).rotateX(0.28).translate(W / 2, 2.55, 0.45));
}
