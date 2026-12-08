// Quem está em cada plano, onde e em que pose (boneco de papel), e os cartões de objeto (chaves, recibo, convite, tapa-olho...).
// Tamanhos reais: Ivou 1,72 m, Nara 1,62 m, vereador 1,75 m, dona 1,58 m. Tapa-olho 6 cm, recibo 8 x 12 cm, envelope 22 x 11 cm.
import type { PaperLook, PaperPose } from "../microondas/paper";
import { Pen, INK } from "../pisa/toon";
import { IVOU, IVOU_P, NARA, VEREADOR, DONA, PADEIRO, ACAI, BARBEIRO, COSTUREIRA } from "./cast";
import {
  FPS, T, V3, clamp01, smooth, lerp, lerp3, shotById, glowAt, FL, TRIPOD, BIN, LAN_DOOR, IVOU_BENCH, PATCH_BENCH, TABLE,
  VER, IVOU_OFF, NARA_OFF, IVOU_END, NARA_END, KEEPER, KZ,
} from "./story";

export type CastItem = { key: string; look: PaperLook; pose: PaperPose; pos: V3; s: number; noBlob?: boolean };
export type FxItem = { key: string; cw: number; ch: number; draw: (p: Pen) => void; pos: V3; w: number; h: number; flat?: boolean; soft?: boolean; rot?: number };

const SC = { ivou: 1.03, nara: 0.97, ver: 1.05, dona: 0.95, adulto: 1.0 };
const hh = (i: number) => { const v = Math.sin(i * 127.1) * 43758.5453; return v - Math.floor(v); };
const LID = [0.5, 1, 1, 0.5];
/** piscadas a cada 0,5-2,3 s (cada personagem com sua semente) */
const lidAt = (f: number, seed: number) => {
  let s = 5 + Math.round(20 * hh(seed));
  for (let n = 0; s <= f && n < 2000; n++) { const k = f - s; if (k >= 0 && k < 4) return LID[k]; s += Math.round(15 + 54 * hh(n * 7 + seed)); }
  return 0;
};
const q = (x: number, n = 2) => Math.round(x * 10 ** n) / 10 ** n;
/** respiração lenta (o peito sobe e desce) */
const br = (t: number, k = 0.3) => ({ breathe: q((t * k) % 1, 2) });
/** fala: a boca abre e fecha (sorriso <-> aberta) enquanto t está em [a, b] */
const talk = (t: number, a: number, b: number, base: PaperPose["expr"] = "smile"): PaperPose["expr"] => (t > a && t < b && Math.sin(t * 17) > 0.1 ? "grin" : base);
const mk = (key: string, look: PaperLook, pose: PaperPose, pos: V3, s: number, extra: Partial<CastItem> = {}): CastItem => ({ key, look, pose, pos, s, ...extra });
const SW = 0.12; // calçada da rua
const fl = (x: number, z: number): V3 => [x, FL, z]; // piso da sala do 2º andar

// ---------------- elenco por plano ----------------
export const castAt = (id: number, f: number): CastItem[] => {
  const t = f / FPS, sh = shotById(id), u = (f - sh.a) / FPS;
  const bI = lidAt(f, 1), bN = lidAt(f, 2), bV = lidAt(f, 3), bD = lidAt(f, 5);
  const patchOn = t > 32.95;
  const glow = q(glowAt(f), 1);
  const ivou = (pose: PaperPose, pos: V3) => mk("ivou", patchOn ? IVOU_P : IVOU, { blink: bI, ...br(t), ...(patchOn ? { patchGlow: glow } : {}), ...pose }, pos, SC.ivou);
  const nara = (pose: PaperPose, pos: V3) => mk("nara", NARA, { blink: bN, ...br(t + 0.4), ...pose }, pos, SC.nara);
  const ver = (pose: PaperPose, pos: V3 = VER) => mk("ver", VEREADOR, { blink: bV, ...br(t, 0.25), ...pose }, pos, SC.ver);
  const extra = (key: string, look: PaperLook, pose: PaperPose, pos: V3) => mk(key, look, { blink: lidAt(f, key.length * 3 + 7), ...br(t + key.length), ...pose }, pos, SC.adulto);
  switch (id) {
    // ---- a sala vazia (2º andar do prédio da frente) ----
    case 1: return [
      ivou({ turn: lerp(-0.4, 0.35, smooth((t - 1.2) / 1.4)), expr: "neutral", armL: [8, 10], armR: [8, 10], look: [t < 2 ? -0.8 : 0.8, -0.2] }, fl(112.3, 6.9)),
      nara({ turn: 0.4, expr: "worried", armL: [10, 15], armR: [10, 15], look: [0.8, 0] }, fl(111.55, 7.75)),
      mk("dona", DONA, { blink: bD, ...br(t + 1), turn: -0.45, expr: "smile", armR: [28, 55], handR: "hold", armL: [10, 15], look: [-0.8, 0] }, fl(112.45, 8.45), SC.dona),
    ];
    case 2: return [];
    case 3: {
      const up = smooth((t - 7.75) / 0.5);
      return [nara({ turn: -0.3, expr: t < 8.9 ? "worried" : "surprise", armR: [lerp(10, 62, up), lerp(15, -70, up)], handR: "hold", armL: [10, 15], look: [-0.4, up > 0.5 ? -0.2 : 0.8] }, fl(113.05, 7.05))];
    }
    case 4: return t > 15.0 ? [] : [ivou({ turn: u < 3.6 ? 0.7 : 0.75, expr: "neutral", armL: [8, 10], armR: [8, 10], look: [1, 0.15] }, fl(112.0, 6.55))];
    // ---- rua, de manhã ----
    case 5: {
      const open = smooth((t - 19.3) / 0.5);
      return [
        nara({ turn: 0.15, expr: t < 19.8 ? "smile" : "surprise", armL: [lerp(10, 45, open), lerp(15, -60, open)], armR: [lerp(10, 45, open), lerp(15, -60, open)], handL: "hold", handR: "hold", look: [0, 0.7] }, [LAN_DOOR[0], SW, LAN_DOOR[2]]),
        ivou({ turn: 0.35, expr: "neutral", armL: [8, 10], armR: [8, 10], look: [0.7, 0.4] }, [LAN_DOOR[0] - 0.75, SW, LAN_DOOR[2] - 0.15]),
      ];
    }
    case 6: return [ivou({ turn: 0.1, expr: t < T.pensou + 0.4 ? "neutral" : "smug", armL: [8, 10], armR: [8, 10], look: t < T.pensou ? [0, 0] : [0.5, -0.45] }, [LAN_DOOR[0] - 0.75, SW, LAN_DOOR[2] - 0.15])];
    // ---- o vereador (a cara que treinou pra não ser lida) ----
    case 7: return [ver({ turn: 0, expr: "neutral", armL: [32, -128], armR: [32, -128], handL: "open", handR: "open", look: [0, 0] })];
    // ---- lan house: a bancada ----
    case 8: {
      const solder = Math.sin(t * 8) * 3, lift = smooth((t - 32.4) / 0.5) * (1 - smooth((t - 33.3) / 0.4));
      return [ivou({ turn: 0, expr: t < 33.2 ? "neutral" : "smug", lean: t < 32.3 ? 12 : 0, headTilt: t < 32.3 ? 6 : 0,
        armL: t < 32.3 ? [30, -40] : [8, 10], handL: "hold", armR: t < 32.3 ? [42 + solder, -60] : [lerp(8, 128, lift), lerp(10, -138, lift)], handR: t < 32.3 ? "hold" : "open",
        look: t < 32.3 ? [0.3, 1] : [0, 0] }, IVOU_BENCH)];
    }
    case 11: return [ivou({ turn: -0.1, expr: "smug", armL: [8, 10], armR: [8, 10], look: t < 47.6 ? [0.2, 0.3] : [-0.5, 0.45] }, IVOU_BENCH)];
    case 13: {
      const think = smooth((t - 57.4) / 0.3) * (1 - smooth((t - 60.0) / 0.4));
      return [nara({ turn: -0.15, expr: think > 0.5 ? "worried" : "smile", armL: [10, 15], armR: [lerp(10, 40, think), lerp(15, -120, think)], handR: "point", look: think > 0.5 ? [0.5, -0.7] : [0.2, 0] }, [-0.5, 0, -1.75])];
    }
    case 15: {
      const touch = smooth((t - 69.8) / 0.6), flash = t > T.quebrou;
      void touch;
      return [ivou({ turn: 0, expr: flash ? "shock" : t > 71.6 ? "effort" : "neutral", headTilt: t > 70.4 && !flash ? 4 : 0, armL: [8, 10], armR: [8, 10], look: t < 70.4 ? [0, 0] : [0.4, -0.6] }, IVOU_BENCH)];
    }
    case 16: return [ivou({ turn: 0, expr: t < T.agora ? "surprise" : "smug", armL: [8, 10], armR: [8, 10], look: [Math.sin(t * 5) * 0.6, -0.3] }, IVOU_BENCH)];
    // ---- escritório ----
    case 19: {
      const open = smooth((t - 102.3) / 0.6);
      return [
        ver({ turn: -0.55, expr: talk(t, 102.2, 105.6), armL: [lerp(10, 70, open), lerp(15, -20, open)], armR: [lerp(10, 70, open), lerp(15, -20, open)], handL: "open", handR: "open", look: [-1, 0] }),
        ivou({ turn: 0.55, expr: "neutral", armL: [8, 10], armR: [8, 10], look: [1, 0] }, IVOU_OFF),
        nara({ turn: 0.6, expr: "grin", armL: [10, 15], armR: [10, 15], look: [1, 0] }, NARA_OFF),
      ];
    }
    case 23: {
      const lean = smooth((t - 122.5) / 0.5);
      return [ver({ turn: -0.1, expr: t < 122.7 ? "smile" : talk(t, 122.7, 125.9, "smug"), lean: 6 * lean, armL: [32, -128], armR: [32, -128], handL: "open", handR: "open", look: [-0.5, 0] })];
    }
    case 26: return [];
    case 27: {
      const shake = smooth((t - 142.4) / 0.5), pump = shake > 0.9 ? Math.sin(t * 9) * 5 : 0;
      return [
        ivou({ turn: 0.15, expr: "neutral", blink: 0, armL: [8, 10], armR: [8, 10], look: [0, 0] }, IVOU_END),
        nara({ turn: -0.7, expr: "grin", armL: [lerp(10, 82, shake) + pump, lerp(15, -5, shake)], handL: "open", armR: [10, 15], look: [-1, 0] }, NARA_END),
        ver({ turn: 0.7, expr: "grin", armR: [lerp(10, 82, shake) - pump, lerp(15, -5, shake)], handR: "open", armL: [10, 15], lean: 8 * shake, look: [1, 0] }),
      ];
    }
    case 28: return [ivou({ turn: 0, expr: "neutral", armL: [8, 10], armR: [8, 10], look: [0, 0] }, IVOU_END)];
    case 29: return [ivou({ turn: 0, expr: t < T.apitou + 0.2 ? "neutral" : t < 153.5 ? "surprise" : "worried", armL: [8, 10], armR: [8, 10], look: t < 151 ? [0.6, -0.3] : [0.2, 0.1] }, IVOU_END)];
    case 30: {
      const pocket = smooth((t - 158.0) / 0.6);
      return [
        ...(t < T.seis ? [] : [ivou({ turn: t < T.quemDeu ? 0.15 : 0.45, expr: t < T.entao ? "worried" : "neutral", armL: [8, 10], armR: [8, 10], look: t < T.quemDeu ? [0.4, 0] : [1, 0.15] }, IVOU_END)]),
        nara({ turn: -0.3, expr: "smile", armR: [lerp(40, 14, pocket), lerp(-90, -20, pocket)], handR: "hold", armL: [10, 15], look: [t < 158 ? -0.2 : -0.6, t < 158 ? 0.8 : 0] }, NARA_END),
        ver({ turn: -0.35, expr: "smug", armL: [32, -128], armR: [32, -128], handL: "open", handR: "open", look: [-0.6, 0] }),
      ];
    }
    // ---- rua: o dinheiro novo roda ----
    case 22: {
      const reach = (t0: number) => smooth((t - t0 + 0.3) / 0.2) * (1 - smooth((t - t0 - 0.3) / 0.3));
      const kp = (seed: number): PaperPose => ({ turn: 0.15 * Math.sin(seed), expr: "grin", armL: [10, 15], armR: [10, 15] });
      return [
        extra("padeiro", PADEIRO, { ...kp(1), turn: 0.6, armR: [lerp(10, 70, reach(118.0)), 10], handR: "open" }, [KEEPER.padaria, SW, KZ]),
        extra("acai", ACAI, { ...kp(2), turn: 0.4, armL: [lerp(10, 70, reach(118.0)), 10], armR: [lerp(10, 70, reach(118.5)), 10], handL: "open", handR: "open" }, [KEEPER.acai, SW, KZ]),
        extra("barbeiro", BARBEIRO, { ...kp(3), turn: 0.3, armL: [lerp(10, 70, reach(118.5)), 10], armR: [lerp(10, 70, reach(119.0)), 10], handL: "open", handR: "open" }, [KEEPER.barbearia, SW, KZ]),
        extra("costureira", COSTUREIRA, { ...kp(4), turn: -0.3, armL: [lerp(10, 70, reach(119.0)), 10], handL: "open" }, [KEEPER.costura, SW, KZ]),
      ];
    }
  }
  void clamp01;
  return [];
};

// ---------------- desenhos dos cartões ----------------
/** nota de Curva (canvas 400 x 190) */
export const curvaDraw = (p: Pen) => {
  const g = p.g;
  g.fillStyle = "#2a9d8f"; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.roundRect(8, 8, 384, 174, 14); g.fill(); g.stroke();
  g.strokeStyle = "rgba(255,255,255,0.55)"; g.lineWidth = 4; g.beginPath(); g.roundRect(22, 22, 356, 146, 10); g.stroke();
  g.strokeStyle = "#ffd400"; g.lineWidth = 12; g.lineCap = "round"; g.beginPath(); g.moveTo(52, 140); g.bezierCurveTo(110, 30, 170, 150, 220, 60); g.stroke();
  g.fillStyle = "#ffffff"; g.font = "bold 62px Impact, Arial Black"; g.textAlign = "right"; g.fillText("1", 360, 92);
  g.font = "bold 40px Impact, Arial Black"; g.fillText("CURVA", 360, 150);
};
/** o tapa-olho visto de frente (canvas 256): hexágono, circuito, lente, a curva amarela e os dois fios */
export const patchDraw = (p: Pen) => {
  const g = p.g, X = 128, Y = 120, r = 92;
  g.strokeStyle = "#20263a"; g.lineWidth = 7; g.lineCap = "round";
  for (const dy of [-18, 18]) { g.beginPath(); g.moveTo(X + 70, Y + dy); g.quadraticCurveTo(X + 110, Y + dy * 2, X + 122, Y + 70 + dy); g.stroke(); }
  g.beginPath(); for (let i = 0; i < 6; i++) { const a = (Math.PI / 3) * i + Math.PI / 6; g[i ? "lineTo" : "moveTo"](X + Math.cos(a) * r, Y + Math.sin(a) * r * 0.92); } g.closePath();
  g.fillStyle = "#1d2a4a"; g.fill(); g.strokeStyle = "#0e1424"; g.lineWidth = 10; g.stroke();
  g.strokeStyle = "#4f7fc0"; g.lineWidth = 5; for (let i = 0; i < 6; i += 2) { const a = (Math.PI / 3) * i + Math.PI / 6; g.beginPath(); g.moveTo(X + Math.cos(a) * r * 0.8, Y + Math.sin(a) * r * 0.74); g.lineTo(X + Math.cos(a) * r * 0.5, Y + Math.sin(a) * r * 0.46); g.stroke(); }
  g.fillStyle = "#2a9d8f"; g.beginPath(); g.ellipse(X, Y, 34, 34, 0, 0, 7); g.fill(); g.fillStyle = "#e8fffb"; g.beginPath(); g.arc(X - 11, Y - 11, 8, 0, 7); g.fill();
  g.strokeStyle = "#ffd400"; g.lineWidth = 8; g.beginPath(); g.moveTo(X - 52, Y + 58); g.quadraticCurveTo(X - 26, Y + 24, X + 6, Y + 62); g.stroke();
};
const keysDraw = (p: Pen) => {
  const g = p.g; g.strokeStyle = "#8a8f99"; g.lineWidth = 8; g.beginPath(); g.arc(64, 40, 26, 0, 7); g.stroke();
  const cols = ["#e8c33a", "#c9ced6", "#b87333"];
  cols.forEach((c, i) => { g.save(); g.translate(64, 60); g.rotate(-0.5 + i * 0.5); g.fillStyle = c; g.strokeStyle = INK; g.lineWidth = 4; g.fillRect(-7, 0, 14, 52); g.strokeRect(-7, 0, 14, 52); g.beginPath(); g.arc(0, 0, 12, 0, 7); g.fill(); g.stroke(); g.restore(); });
};
const marksDraw = (p: Pen) => { // três marquinhas de pé de tripé no pó (vista de cima)
  const g = p.g; g.fillStyle = "rgba(160,150,135,0.0)"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 3; i++) { const a = (i * 2 * Math.PI) / 3 - Math.PI / 2, x = 128 + Math.cos(a) * 82, y = 128 + Math.sin(a) * 82;
    const gr = g.createRadialGradient(x, y, 0, x, y, 16); gr.addColorStop(0, "rgba(40,30,25,0.9)"); gr.addColorStop(1, "rgba(40,30,25,0)"); g.fillStyle = gr; g.beginPath(); g.arc(x, y, 16, 0, 7); g.fill(); }
};
const crumpleDraw = (p: Pen) => { const g = p.g; g.fillStyle = "#f4f1e6"; g.strokeStyle = "#8a8478"; g.lineWidth = 4; g.beginPath(); for (let i = 0; i < 12; i++) { const a = (i / 12) * 7, r = 40 + (i % 2 ? -10 : 6); g[i ? "lineTo" : "moveTo"](64 + Math.cos(a) * r, 64 + Math.sin(a) * r); } g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(40, 50); g.lineTo(70, 70); g.lineTo(88, 48); g.stroke(); };
const receiptDraw = (p: Pen) => {
  const g = p.g; g.fillStyle = "#fbf8ef"; g.fillRect(0, 0, 160, 240); g.strokeStyle = "rgba(0,0,0,0.25)"; g.lineWidth = 2; g.strokeRect(1, 1, 158, 238);
  g.fillStyle = "#1f3566"; g.fillRect(14, 16, 132, 34); g.fillStyle = "#555"; for (let i = 0; i < 6; i++) g.fillRect(14, 70 + i * 22, 60 + (i * 37) % 70, 8);
};
const envelopeDraw = (p: Pen) => {
  const g = p.g; g.fillStyle = "#f1e6cf"; g.strokeStyle = INK; g.lineWidth = 6; g.fillRect(4, 4, 312, 152); g.strokeRect(4, 4, 312, 152);
  g.beginPath(); g.moveTo(4, 4); g.lineTo(160, 90); g.lineTo(316, 4); g.stroke();
  g.fillStyle = "#b3262e"; g.beginPath(); g.arc(160, 92, 22, 0, 7); g.fill(); g.fillStyle = "#e8c45a"; g.font = "bold 26px Georgia"; g.textAlign = "center"; g.fillText("★", 160, 101);
};
const phoneDraw = (p: Pen) => {
  const g = p.g; g.fillStyle = "#1c1f26"; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(6, 6, 116, 220, 18); g.fill(); g.stroke();
  g.fillStyle = "#3a4a66"; g.beginPath(); g.roundRect(16, 18, 96, 190, 10); g.fill();
};
const glowDraw = (col: string) => (p: Pen) => {
  const g = p.g, gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, col); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
};
const contactDraw = (p: Pen) => {
  const g = p.g, gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  // o blob multiplica a cor do chão: fundo branco = não muda nada; miolo cinza-azulado = sombrinha de contato
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, 128, 128);
  gr.addColorStop(0, "rgb(120,114,140)"); gr.addColorStop(0.55, "rgb(200,196,212)"); gr.addColorStop(1, "rgb(255,255,255)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
};
export const CONTACT = { key: "blob|contact", cw: 128, ch: 128, draw: contactDraw };

const NOTE = { key: "curva", cw: 400, ch: 190, draw: curvaDraw };
const note = (pos: V3, s = 1, rot = 0): FxItem => ({ ...NOTE, pos, w: 0.15 * s, h: 0.0712 * s, rot });
/** arco de um objeto passando de mão em mão */
const hop = (a: V3, b: V3, k: number, hgt = 0.25): V3 => { const p = lerp3(a, b, k); p[1] += Math.sin(k * Math.PI) * hgt; return p; };

/** cartões de objeto por plano (fora o contato no chão, que o world.ts põe em todo mundo) */
export const fxAt = (id: number, f: number): FxItem[] => {
  const t = f / FPS, out: FxItem[] = [];
  const marks = (): FxItem => ({ key: "marcas", cw: 256, ch: 256, draw: marksDraw, pos: [TRIPOD[0], FL + 0.004, TRIPOD[2]], w: 0.62, h: 0.62, flat: true });
  switch (id) {
    case 1: out.push(marks(), { key: "chaves", cw: 128, ch: 128, draw: keysDraw, pos: [112.45 + 0.2, FL + 0.98, 8.45 + 0.05], w: 0.08, h: 0.08 }); break;
    case 2: out.push(marks()); break;
    case 3: {
      if (t < 7.75) out.push({ key: "bola", cw: 128, ch: 128, draw: crumpleDraw, pos: [BIN[0], FL + 0.34, BIN[2]], w: 0.07, h: 0.07 });
      else { const up = smooth((t - 7.75) / 0.5); out.push({ key: "recibo", cw: 160, ch: 240, draw: receiptDraw, pos: lerp3([BIN[0], FL + 0.36, BIN[2]], [113.05 + 0.28, FL + 1.42, 7.05 + 0.05], up), w: 0.08, h: 0.12, rot: 0.1 }); }
      break;
    }
    case 4: out.push(marks()); break;
    case 5: {
      const open = smooth((t - 19.3) / 0.5);
      out.push({ key: "envelope", cw: 320, ch: 160, draw: envelopeDraw, pos: [LAN_DOOR[0] + 0.05, SW + lerp(0.95, 1.25, open), LAN_DOOR[2] + 0.18], w: 0.22, h: 0.11 });
      break;
    }
    case 8: if (t < 32.6) out.push({ key: "tapaolho", cw: 256, ch: 256, draw: patchDraw, pos: PATCH_BENCH, w: 0.065, h: 0.065, flat: true, rot: 0.4 });
      else if (t < 33.0) { const k = smooth((t - 32.6) / 0.4); out.push({ key: "tapaolho", cw: 256, ch: 256, draw: patchDraw, pos: lerp3(PATCH_BENCH, [IVOU_BENCH[0] + 0.03, 1.7, IVOU_BENCH[2] + 0.1], k), w: 0.065, h: 0.065 }); }
      break;
    case 15: if (t > T.quebrou && t < T.quebrou + 0.8) out.push({ key: "flashOlho", cw: 256, ch: 256, draw: glowDraw("rgba(140,255,240,0.95)"), pos: [IVOU_BENCH[0] + 0.03, 1.66, IVOU_BENCH[2] + 0.1], w: 0.6 * (1 - (t - T.quebrou) / 0.8) + 0.1, h: 0.6 * (1 - (t - T.quebrou) / 0.8) + 0.1, soft: true });
      break;
    case 22: {
      const hand = (x: number): V3 => [x, 1.15 + SW, KZ + 0.25];
      const seq: [number, number, number][] = [[117.75, KEEPER.padaria + 0.35, KEEPER.acai - 0.35], [118.25, KEEPER.acai + 0.35, KEEPER.barbearia - 0.35], [118.75, KEEPER.barbearia + 0.35, KEEPER.costura - 0.35]];
      let pos: V3 = hand(KEEPER.padaria + 0.35);
      for (const [t0, a, b] of seq) if (t >= t0) pos = hop(hand(a), hand(b), clamp01((t - t0) / 0.4), 0.45);
      out.push(note(pos, 1.4));
      out.push({ key: "glow", cw: 256, ch: 256, draw: glowDraw("rgba(255,230,120,0.75)"), pos: [pos[0], pos[1], pos[2] + 0.02], w: 0.45, h: 0.45, soft: true });
      break;
    }
    case 30: { // a Nara guarda o celular no bolso
      const pocket = smooth((t - 158.0) / 0.6);
      if (pocket < 0.97) out.push({ key: "foneNara", cw: 128, ch: 232, draw: phoneDraw, pos: lerp3([NARA_END[0] + 0.1, 1.22, NARA_END[2] + 0.25], [NARA_END[0] + 0.1, 0.88, NARA_END[2] + 0.22], pocket), w: 0.07, h: 0.13 });
      break;
    }
  }
  void TABLE; void VER; void lerp;
  return out;
};

/** panfleto "Baixe a Curva" (canvas 300 x 420): colado nos postes desde a parte 4 */
export const flyerDraw = (p: Pen) => {
  const g = p.g; g.fillStyle = "#fbf8ef"; g.fillRect(0, 0, 300, 420);
  g.fillStyle = "#2a9d8f"; g.fillRect(0, 0, 300, 120);
  g.fillStyle = "#fff"; g.font = "bold 46px Impact, Arial Black"; g.textAlign = "center"; g.fillText("BAIXE A", 150, 56); g.fillText("CURVA", 150, 106);
  g.strokeStyle = "#ffd400"; g.lineWidth = 12; g.lineCap = "round"; g.beginPath(); g.moveTo(50, 230); g.bezierCurveTo(100, 150, 170, 280, 250, 180); g.stroke();
  g.fillStyle = "#1f3566"; g.font = "bold 28px Arial"; g.fillText("o dinheiro", 150, 320); g.fillText("da nossa rua", 150, 356);
  g.fillStyle = INK; for (let i = 0; i < 6; i++) g.fillRect(60 + i * 30, 384, 18, 18);
};
