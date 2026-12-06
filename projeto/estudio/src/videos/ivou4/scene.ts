// Quem está em cada plano, onde e em que pose (boneco de papel), e os cartões de objeto (notas, moeda, chave, carrinho...).
// Tamanhos reais: Ivou 1,72 m, Nara 1,62 m, vereador 1,75 m. Nota de Curva 15 x 7 cm, moeda de um real 2,7 cm.
import type { PaperLook, PaperPose, PExpr } from "../microondas/paper";
import { Pen, INK } from "../pisa/toon";
import { IVOU, NARA, VEREADOR, PADEIRO, ACAI, BARBEIRO, COSTUREIRA, FORNECEDOR, FILA } from "./cast";
import { FPS, S, T, V3, clamp01, smooth, lerp, lerp3, shotById, IVOU_LAN, NARA_LAN, BOX, TABLE, SAFE, STALL, KEEPER, KZ, cartX, VER, POSTE2 } from "./story";

export type CastItem = { key: string; look: PaperLook; pose: PaperPose; pos: V3; s: number; noBlob?: boolean };
export type FxItem = { key: string; cw: number; ch: number; draw: (p: Pen) => void; pos: V3; w: number; h: number; flat?: boolean; soft?: boolean; rot?: number };

const SC = { ivou: 1.03, nara: 0.97, ver: 1.05, adulto: 1.0 };
const hh = (i: number) => { const v = Math.sin(i * 127.1) * 43758.5453; return v - Math.floor(v); };
const LID = [0.5, 1, 1, 0.5];
/** piscadas a cada 0,5-2,3 s (cada personagem com sua semente) */
const lidAt = (f: number, seed: number) => {
  let s = 5 + Math.round(20 * hh(seed));
  for (let n = 0; s <= f && n < 2000; n++) { const k = f - s; if (k >= 0 && k < 4) return LID[k]; s += Math.round(15 + 54 * hh(n * 7 + seed)); }
  return 0;
};
const q = (x: number, n = 2) => Math.round(x * 10 ** n) / 10 ** n;
/** ciclo de passo de perfil (turn ±1) */
const gait = (f: number, cad: number, seed = 0): PaperPose => {
  const ph = (f / FPS) * cad * Math.PI + seed, s = Math.sin(ph), c = Math.abs(Math.cos(ph));
  return { legL: [q(17 * s, 1), q(0.06 + 0.22 * Math.max(0, -s))], legR: [q(17 * s, 1), q(0.06 + 0.22 * Math.max(0, s))], lift: q(-7 * (1 - c), 1), lean: 4 };
};
/** respiração lenta (o peito sobe e desce) */
const br = (t: number, k = 0.3) => ({ breathe: q((t * k) % 1, 2) });
const mk = (key: string, look: PaperLook, pose: PaperPose, pos: V3, s: number, extra: Partial<CastItem> = {}): CastItem => ({ key, look, pose, pos, s, ...extra });
const SW = 0.12; // calçada da rua

// ---------------- elenco por plano ----------------
export const castAt = (id: number, f: number): CastItem[] => {
  const t = f / FPS, sh = shotById(id), u = (f - sh.a) / FPS;
  const bI = lidAt(f, 1), bN = lidAt(f, 2), bV = lidAt(f, 3), bX = lidAt(f, 4);
  const ivou = (pose: PaperPose, pos: V3) => mk("ivou", IVOU, { blink: bI, ...br(t), ...pose }, pos, SC.ivou);
  const nara = (pose: PaperPose, pos: V3) => mk("nara", NARA, { blink: bN, ...br(t + 0.4), ...pose }, pos, SC.nara);
  const extra = (key: string, look: PaperLook, pose: PaperPose, pos: V3) => mk(key, look, { blink: lidAt(f, key.length * 3 + 7), ...br(t + key.length), ...pose }, pos, SC.adulto);
  const keeperPose = (seed: number): PaperPose => ({ turn: 0.15 * Math.sin(seed), expr: "smile", armL: [10, 15], armR: [10, 15] });
  switch (id) {
    // ---- lan house ----
    case 2: return [ivou({ turn: 0, expr: "neutral", blink: 0, look: [0, 0], armL: [8, 10], armR: [8, 10] }, IVOU_LAN)];
    case 3: return [
      ivou({ turn: -0.55, expr: "neutral", armL: [8, 10], armR: [8, 10], look: [-1, 0] }, IVOU_LAN),
      nara({ turn: -0.65, expr: t < 9 ? "worried" : "surprise", armL: [10, 15], armR: [10, 20], look: [-1, 0] }, NARA_LAN),
    ];
    case 4: return [ivou({ turn: 0, expr: t < T.vou - 0.2 ? "neutral" : "smug", armL: [8, 10], armR: [8, 10], look: t < T.vou - 0.2 ? [0, 0] : [0.5, -0.4] }, IVOU_LAN)];
    case 6: {
      const shrug = smooth((t - 31.9) / 0.3) * (1 - smooth((t - 32.9) / 0.4));
      return [
        ivou({ turn: 0.35, expr: "neutral", armL: [lerp(8, 34, shrug), lerp(10, 95, shrug)], armR: [lerp(8, 34, shrug), lerp(10, 95, shrug)], handL: shrug > 0.3 ? "open" : "relaxed", handR: shrug > 0.3 ? "open" : "relaxed", look: [0.6, 0] }, IVOU_LAN),
        nara({ turn: -0.5, expr: "worried", armL: [10, 15], armR: [10, 15], look: [-1, 0] }, NARA_LAN),
      ];
    }
    case 9: {
      const open = smooth((t - 45.0) / 0.4);
      return [
        nara({ turn: 0.1, expr: t < 46 ? "smile" : "grin", armL: [lerp(10, 40, open), lerp(15, 60, open)], armR: [lerp(10, 40, open), lerp(15, 60, open)], handL: "open", handR: "open", look: [0, 0.7] }, [0.55, 0, -1.95]),
        ivou({ turn: -0.3, expr: t < 47.3 ? "neutral" : "smug", armL: [8, 10], armR: [8, 10], look: [-0.6, 0.6] }, [1.3, 0, -1.95]),
      ];
    }
    case 16: {
      const put = smooth((t - 97.6) / 0.6);
      return [
        nara({ turn: -0.35, expr: "smile", armR: [12, lerp(25, 45, put)], handR: "hold", armL: [10, 15], look: [-0.4, 0] }, [1.95, 0, -2.0]),
        ivou({ turn: 0.3, expr: t < 98 ? "neutral" : "smug", armL: [8, 10], armR: [8, 10], look: [0.8, 0.3] }, [0.95, 0, -1.95]),
      ];
    }
    case 17: {
      const w = Math.sin(t * 9) * 4;
      return [ivou({ turn: 0, expr: "neutral", lean: 14, headTilt: 6, armR: [42 + w, -60], handR: "hold", armL: [30, -40], handL: "open", look: [0, 1] }, [0.95, 0, -1.92])];
    }
    case 24: return [ivou({ turn: -0.2, expr: u < 1.6 ? "neutral" : "smug", armL: [8, 10], armR: [8, 10], look: [0.7, 0] }, [2.3, 0, -1.95])];
    case 25: {
      const up = smooth((t - 147.6) / 0.4);
      return [ivou({ turn: 0, expr: "smug", armR: [lerp(8, 62, up), lerp(10, -100, up)], handR: "hold", armL: [8, 10], look: [0, 0] }, [2.3, 0, -1.95])];
    }
    // ---- rua ----
    case 11: case 21: {
      const give = smooth((t - 57.4) / 0.3) * (1 - smooth((t - 58.2) / 0.3)), back = smooth((t - 58.4) / 0.3);
      const phones = id === 21;
      return [
        nara({ turn: 0.35, expr: "smile", armR: phones ? [40, -90] : [lerp(10, 55, back), lerp(15, 10, back)], handR: "hold", armL: [10, 15], look: phones ? [0.3, 0.8] : [0.8, 0] }, [STALL[0], SW, -3.65]),
        ivou({ turn: 0.2, expr: phones ? "smug" : "neutral", armL: phones ? [40, -90] : [8, 10], handL: "hold", armR: [8, 10], look: phones ? [-0.2, 0.8] : [0.6, 0] }, [STALL[0] - 0.95, SW, -3.55]),
        extra("cliente", FILA[3], phones ? { turn: -0.2, expr: "surprise", armR: [40, -90], handR: "hold", look: [0, 0.8] } : { turn: -0.75, expr: t < T.curva ? "neutral" : "smile", armL: [lerp(10, 55, Math.max(give, back * 0.9)), 10], handL: "hold", armR: [10, 15], look: [-1, 0] }, [STALL[0] + 0.55, SW, -2.55]),
        ...(phones ? [extra("vizinho", FILA[0], { turn: -0.3, expr: "smile", armR: [40, -90], handR: "hold", look: [0, 0.8] }, [STALL[0] + 1.4, SW, -2.65])] : []),
      ];
    }
    case 12: {
      const reach = (t0: number) => smooth((t - t0 + 0.5) / 0.3) * (1 - smooth((t - t0 - 0.4) / 0.4));
      return [
        extra("padeiro", PADEIRO, { ...keeperPose(1), turn: 0.6, armR: [lerp(10, 70, reach(T.acai)), 10], handR: "open" }, [KEEPER.padaria, SW, KZ]),
        extra("acai", ACAI, { ...keeperPose(2), turn: 0.4, armL: [lerp(10, 70, reach(T.acai)), 10], armR: [lerp(10, 70, reach(T.barbeiro)), 10], handL: "open", handR: "open" }, [KEEPER.acai, SW, KZ]),
        extra("barbeiro", BARBEIRO, { ...keeperPose(3), turn: 0.3, armL: [lerp(10, 70, reach(T.barbeiro)), 10], armR: [lerp(10, 70, reach(T.costureira)), 10], handL: "open", handR: "open" }, [KEEPER.barbearia, SW, KZ]),
        extra("costureira", COSTUREIRA, { ...keeperPose(4), turn: -0.3, armL: [lerp(10, 70, reach(T.costureira)), 10], handL: "open" }, [KEEPER.costura, SW, KZ]),
      ];
    }
    case 14: {
      const no = t > 84.0 && t < 86.4 ? Math.sin((t - 84.0) * 12) * 9 : 0;
      return [
        extra("costureira", COSTUREIRA, { turn: 0.6, expr: t < 84 ? "smile" : "worried", armR: [58, 0], handR: "hold", armL: [10, 15], look: [1, 0] }, [KEEPER.costura, SW, KZ]),
        extra("fornecedor", FORNECEDOR, { turn: -0.6, expr: t < 83.5 ? "neutral" : "angry", headTilt: no, armL: [30, -80], armR: [30, -80], handL: "hold", handR: "hold", look: [-1, 0] }, [KEEPER.costura + 1.15, SW, -2.65]),
      ];
    }
    case 19: {
      const x = cartX(f), moving = f / FPS > 112.4 && f / FPS < 119.6;
      const g = moving ? gait(f, 2.2) : {};
      const arrived = t > 119.6;
      return [
        ivou({ ...g, turn: 1, expr: "neutral", armL: [70, 0], armR: [70, 0], handL: "fist", handR: "fist", lean: 9 }, [x - 1.05, 0, -1.05]),
        nara({ ...gait(f, moving ? 2.2 : 0, 1.3), turn: 1, expr: arrived ? "grin" : "smile", armL: [70, 0], armR: [70, 0], handL: "fist", handR: "fist", lean: 9 }, [x - 1.0, 0, -1.6]),
        extra("costureira", COSTUREIRA, { turn: 0.3, expr: arrived ? "grin" : "surprise", armL: [10, 15], armR: [10, 15], look: [-0.6, 0.2] }, [KEEPER.costura, SW, KZ]),
      ];
    }
    case 20: {
      const pay = smooth((t - 123.3) / 0.3);
      return [
        extra("barbeiro", BARBEIRO, { turn: 0.5, expr: t < 123.6 ? "neutral" : "grin", armR: [40, -95], handR: "hold", armL: [10, 15], look: [0.6, 0.6] }, [KEEPER.barbearia, SW, -3.25]),
        extra("cliente2", FILA[2], { turn: -0.5, expr: "smile", armL: [lerp(30, 55, pay), -80], handL: "hold", armR: [10, 15], look: [-0.6, 0.4] }, [99.4, SW, -2.6]),
      ];
    }
    case 22: {
      const line = [92.7, 93.4, 94.1, 94.8].map((x, i) => extra(`fila${i}`, FILA[i], { turn: 0.85, expr: i % 2 ? "smile" : "neutral", armL: [8, 10], armR: [8, 10], look: [1, 0] }, [x, SW, -2.75]));
      const pay = smooth((t - 135.7) / 0.3);
      return [
        ...line,
        extra("padeiro", PADEIRO, { turn: -0.6, expr: "grin", armL: [50, 10], handL: "hold", armR: [10, 15], look: [-1, 0] }, [95.55, SW, -3.35]),
        nara({ turn: 0.35, expr: "smile", armR: [lerp(10, 50, pay), 10], handR: "hold", armL: [10, 15], look: [0.8, 0] }, [STALL[0], SW, -3.65]),
        extra("costureira", COSTUREIRA, { turn: -0.7, expr: "grin", armL: [lerp(10, 55, pay), 10], handL: "hold", armR: [40, -70], handR: "hold", look: [-1, 0] }, [STALL[0] + 0.55, SW, -2.55]),
      ];
    }
    // ---- escritório ----
    case 27: {
      const turn = smooth((t - 161.4) / 0.7), steeple = smooth((t - 162.4) / 0.6);
      return [mk("ver", VEREADOR, {
        blink: bV, ...br(t, 0.25), turn: lerp(-0.95, -0.2, turn), expr: t < 162.6 ? "neutral" : "smug",
        armL: t < 161.4 ? [40, -110] : [lerp(10, 32, steeple), lerp(15, -128, steeple)], handL: t < 161.4 ? "hold" : steeple > 0.5 ? "open" : "relaxed",
        armR: [lerp(10, 32, steeple), lerp(15, -128, steeple)], handR: steeple > 0.5 ? "open" : "relaxed",
        look: t < 161.4 ? [-1, 0.1] : [lerp(-0.6, 0, turn), 0],
      }, VER, SC.ver)];
    }
  }
  void bX; void clamp01; void (0 as unknown as PExpr);
  return [];
};

// ---------------- desenhos dos cartões ----------------
/** nota de Curva (canvas 400 x 190): verde-água, o desenho da curva do muro, "1 CURVA" */
export const curvaDraw = (p: Pen) => {
  const g = p.g;
  g.fillStyle = "#2a9d8f"; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.roundRect(8, 8, 384, 174, 14); g.fill(); g.stroke();
  g.strokeStyle = "rgba(255,255,255,0.55)"; g.lineWidth = 4; g.beginPath(); g.roundRect(22, 22, 356, 146, 10); g.stroke();
  g.strokeStyle = "#ffd400"; g.lineWidth = 12; g.lineCap = "round"; g.beginPath(); g.moveTo(52, 140); g.bezierCurveTo(110, 30, 170, 150, 220, 60); g.stroke();
  g.fillStyle = "#ffffff"; g.font = "bold 62px Impact, Arial Black"; g.textAlign = "right"; g.fillText("1", 360, 92);
  g.font = "bold 40px Impact, Arial Black"; g.fillText("CURVA", 360, 150);
};
/** moeda de um real (canvas 128): miolo prateado e anel dourado */
const realDraw = (p: Pen) => {
  const g = p.g;
  g.fillStyle = "#d9b44a"; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.arc(64, 64, 58, 0, 7); g.fill(); g.stroke();
  g.fillStyle = "#c9ced6"; g.beginPath(); g.arc(64, 64, 38, 0, 7); g.fill();
  g.fillStyle = INK; g.font = "bold 34px Arial Black"; g.textAlign = "center"; g.fillText("1", 64, 76);
};
const keyDraw = (p: Pen) => {
  const g = p.g; g.strokeStyle = INK; g.lineWidth = 6; g.fillStyle = "#e8c33a";
  g.beginPath(); g.arc(40, 64, 28, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#fff6d0"; g.beginPath(); g.arc(40, 64, 10, 0, 7); g.fill();
  g.fillStyle = "#e8c33a"; g.fillRect(66, 56, 54, 16); g.strokeRect(66, 56, 54, 16); g.fillRect(100, 72, 10, 16); g.fillRect(84, 72, 8, 12);
};
const phoneDraw = (p: Pen) => {
  const g = p.g; g.fillStyle = "#1c1f26"; g.strokeStyle = INK; g.lineWidth = 6; g.beginPath(); g.roundRect(6, 6, 116, 220, 18); g.fill(); g.stroke();
  g.fillStyle = "#2a9d8f"; g.beginPath(); g.roundRect(16, 18, 96, 190, 10); g.fill();
  g.fillStyle = "#fff"; g.font = "bold 22px Arial Black"; g.textAlign = "center"; g.fillText("CURVA", 64, 70); g.fillText("✓", 64, 130);
};
const rollDraw = (col: string) => (p: Pen) => {
  const g = p.g; g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 6;
  g.beginPath(); g.roundRect(10, 30, 236, 68, 30); g.fill(); g.stroke();
  g.fillStyle = "rgba(255,255,255,0.3)"; g.fillRect(30, 40, 196, 10);
  g.fillStyle = "#e9e1cf"; g.beginPath(); g.ellipse(232, 64, 14, 30, 0, 0, 7); g.fill(); g.stroke();
};
/** carrinho de mão com rolos de tecido e dois botijões (vista de lado, canvas 512 x 384) */
const cartDraw = (tag: number) => (p: Pen) => {
  const g = p.g; g.strokeStyle = INK; g.lineWidth = 8; g.lineJoin = "round";
  // botijões
  for (const x of [300, 390]) { g.fillStyle = "#3f6fb5"; g.beginPath(); g.roundRect(x - 40, 120, 80, 150, 30); g.fill(); g.stroke(); g.fillStyle = "#2a4f8a"; g.fillRect(x - 18, 96, 36, 26); g.strokeRect(x - 18, 96, 36, 26); }
  // rolos
  for (const [x, y, c] of [[110, 200, "#e89aa8"], [190, 200, "#f3d36b"], [150, 140, "#7fc8f8"]] as [number, number, string][]) {
    g.fillStyle = c; g.beginPath(); g.ellipse(x, y, 42, 42, 0, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#e9e1cf"; g.beginPath(); g.arc(x, y, 12, 0, 7); g.fill(); g.stroke();
  }
  // caçamba, cabo e rodas
  g.fillStyle = "#8a8f99"; g.beginPath(); g.moveTo(40, 250); g.lineTo(470, 250); g.lineTo(450, 290); g.lineTo(60, 290); g.closePath(); g.fill(); g.stroke();
  g.beginPath(); g.moveTo(40, 255); g.lineTo(4, 180); g.stroke();
  for (const x of [110, 400]) { g.fillStyle = "#2a2e36"; g.beginPath(); g.arc(x, 320, 34, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#c9ced6"; g.beginPath(); g.arc(x, 320, 10, 0, 7); g.fill(); }
  if (tag > 0) {
    g.save(); g.globalAlpha = tag; g.fillStyle = "#ffd400"; g.beginPath(); g.roundRect(170, 20, 220, 64, 12); g.fill(); g.stroke();
    g.fillStyle = INK; g.font = "bold 38px Impact, Arial Black"; g.textAlign = "center"; g.fillText("EM CURVA", 280, 66); g.restore();
  }
};
/** folha com as quatro regras (deitada na mesa, canvas 360 x 480) */
export const rulesDraw = (n: number) => (p: Pen) => {
  const g = p.g; g.fillStyle = "#fbf8ef"; g.fillRect(0, 0, 360, 480);
  g.strokeStyle = "rgba(60,110,200,0.35)"; g.lineWidth = 2; for (let y = 60; y < 480; y += 40) { g.beginPath(); g.moveTo(0, y); g.lineTo(360, y); g.stroke(); }
  g.fillStyle = "#1f3566"; g.font = "bold 30px 'Comic Sans MS', Arial"; g.textAlign = "left";
  const lines = ["1. 1 real = 1 Curva", "2. compra junta", "3. Curva no celular", "4. saldo pra todos"];
  lines.slice(0, n).forEach((l, i) => g.fillText(l, 22, 100 + i * 100));
};
const glowDraw = (col: string) => (p: Pen) => {
  const g = p.g, gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, col); gr.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
};
const contactDraw = (p: Pen) => {
  const g = p.g, gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, "rgba(20,16,36,0.55)"); gr.addColorStop(1, "rgba(20,16,36,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
};
export const CONTACT = { key: "blob|contact", cw: 128, ch: 128, draw: contactDraw };

const NOTE = { key: "curva", cw: 400, ch: 190, draw: curvaDraw };
const note = (pos: V3, s = 1, rot = 0): FxItem => ({ ...NOTE, pos, w: 0.15 * s, h: 0.0712 * s, rot });
const coin = (pos: V3): FxItem => ({ key: "real", cw: 128, ch: 128, draw: realDraw, pos, w: 0.04, h: 0.04 });
/** arco de um objeto passando de mão em mão */
const hop = (a: V3, b: V3, k: number, hgt = 0.25): V3 => { const p = lerp3(a, b, k); p[1] += Math.sin(k * Math.PI) * hgt; return p; };

/** cartões de objeto por plano (fora o contato no chão, que o world.ts põe em todo mundo) */
export const fxAt = (id: number, f: number): FxItem[] => {
  const t = f / FPS, out: FxItem[] = [];
  const hand = (x: number, z: number, y = 1.02): V3 => [x, y + SW, z];
  switch (id) {
    case 9: { // notas dentro da caixa aberta
      const k = smooth((t - 45.3) / 0.7);
      if (k > 0.05) for (let i = 0; i < 4; i++) out.push({ ...note([BOX[0] - 0.05 + i * 0.012, BOX[1] + 0.105 + i * 0.004, BOX[2] + 0.01 - i * 0.01], 1, (i - 1.5) * 0.08), flat: true });
      if (t > 46.4) out.push(note([0.55 + 0.25, 1.12, -1.75], 1.3, -0.1)); // a Nara mostra uma
      break;
    }
    case 11: {
      const c = clamp01((t - 57.5) / 0.6), n = clamp01((t - 58.5) / 0.6);
      if (t < 58.1) out.push(coin(hop(hand(STALL[0] + 0.25, -2.6), hand(STALL[0] + 0.05, -3.3, 0.86), c, 0.12)));
      if (t >= 58.1) out.push({ ...coin([STALL[0] + 0.25, SW + 0.8, -3.1]), flat: true }); // a moeda fica na mesa
      if (t >= 58.4) out.push(note(hop(hand(STALL[0] + 0.15, -3.45), hand(STALL[0] + 0.4, -2.6), n, 0.15)));
      break;
    }
    case 12: {
      const seq: [number, number, number][] = [[T.padaria, KEEPER.padaria, KEEPER.padaria + 0.35], [T.acai - 0.6, KEEPER.padaria + 0.35, KEEPER.acai - 0.35], [T.barbeiro - 0.6, KEEPER.acai + 0.35, KEEPER.barbearia - 0.35], [T.costureira - 0.6, KEEPER.barbearia + 0.35, KEEPER.costura - 0.35]];
      let pos: V3 = hand(KEEPER.padaria + 0.35, KZ + 0.25, 1.15);
      for (let i = 1; i < seq.length; i++) { const [t0, a, b] = seq[i]; if (t >= t0) pos = hop(hand(a, KZ + 0.25, 1.15), hand(b, KZ + 0.25, 1.15), clamp01((t - t0) / 0.6), 0.45); }
      out.push(note(pos, 1.4));
      out.push({ key: "glow", cw: 256, ch: 256, draw: glowDraw("rgba(255,230,120,0.75)"), pos: [pos[0], pos[1], pos[2] + 0.02], w: 0.45, h: 0.45, soft: true });
      break;
    }
    case 14: {
      out.push(note(hand(KEEPER.costura + 0.42, KZ + 0.3, 1.18), 1.3));
      out.push({ key: "rolo", cw: 256, ch: 128, draw: rollDraw("#e89aa8"), pos: hand(KEEPER.costura + 1.15, -2.45, 1.08), w: 0.75, h: 0.37 });
      break;
    }
    case 16: { // a chave do cofre vai pro bolso
      const k = smooth((t - 97.6) / 0.6);
      out.push({ key: "chave", cw: 128, ch: 128, draw: keyDraw, pos: lerp3([1.7, 0.88, -1.85], [1.8, 0.8, -1.85], k), w: 0.09, h: 0.09 });
      if (t > 98.3) out.push({ key: "chave", cw: 128, ch: 128, draw: keyDraw, pos: [1.8, 0.8, -1.85], w: 0.001, h: 0.001 });
      break;
    }
    case 17: {
      const n = t < 101.6 ? 0 : t < 102.4 ? 1 : t < 103.2 ? 2 : t < 104.0 ? 3 : 4;
      out.push({ key: `regras${n}`, cw: 360, ch: 480, draw: rulesDraw(n), pos: [1.0, TABLE.h + 0.004, -1.3], w: 0.21, h: 0.28, flat: true, rot: 0 });
      break;
    }
    case 18: { // um real cai no cofre, uma Curva sai da impressora (duas vezes: "um por um")
      const cx = (SAFE.x0 + SAFE.x1) / 2;
      for (const t0 of [T.real1 + 0.2, T.umPorUm + 0.1]) {
        const c = clamp01((t - t0) / 0.5);
        if (c > 0 && c < 1) out.push(coin([cx - 0.12, lerp(1.25, SAFE.h + 0.02, c * c), SAFE.z1 - 0.06]));
        const n = clamp01((t - t0 - 0.5) / 0.7);
        if (n > 0) out.push({ ...note([cx + 0.02, SAFE.h + 0.2 + 0.01, lerp(SAFE.z0 + 0.25, SAFE.z1 + 0.06, n)], 1), flat: true });
      }
      if (t > T.trocar) { // troca de volta: a Curva entra, o real sai
        const k = clamp01((t - T.trocar) / 0.7);
        out.push(note([cx + 0.25, lerp(1.2, SAFE.h + 0.25, k), SAFE.z1 + 0.05], 1));
        if (k >= 1) out.push(coin([cx - 0.12, lerp(SAFE.h + 0.05, 1.1, clamp01((t - T.trocar - 0.7) / 0.4)), SAFE.z1 - 0.06]));
      }
      break;
    }
    case 19: {
      const x = cartX(f), tag = smooth((t - T.emCurva) / 0.3);
      out.push({ key: `cart${q(tag, 1)}`, cw: 512, ch: 384, draw: cartDraw(q(tag, 1)), pos: [x, 0.42, -1.3], w: 1.15, h: 0.86 });
      break;
    }
    case 20: {
      out.push({ key: "fone", cw: 128, ch: 232, draw: phoneDraw, pos: hand(KEEPER.barbearia + 0.28, -3.0, 1.22), w: 0.075, h: 0.135 });
      out.push({ key: "fone", cw: 128, ch: 232, draw: phoneDraw, pos: hand(99.4 - 0.3, -2.4, 1.2), w: 0.075, h: 0.135 });
      if (t > 123.4 && t < 124.6) out.push({ key: "glowv", cw: 256, ch: 256, draw: glowDraw("rgba(120,255,170,0.8)"), pos: hand(KEEPER.barbearia + 0.28, -2.98, 1.22), w: 0.35, h: 0.35, soft: true });
      void POSTE2;
      break;
    }
    case 21: {
      out.push({ key: "fone", cw: 128, ch: 232, draw: phoneDraw, pos: hand(STALL[0] + 0.25, -3.4, 1.22), w: 0.075, h: 0.135 });
      break;
    }
    case 22: {
      out.push({ key: "rolo", cw: 256, ch: 128, draw: rollDraw("#e89aa8"), pos: hand(STALL[0] + 0.15, -2.6, 1.05), w: 0.6, h: 0.3 });
      out.push(note(hand(STALL[0] + 0.32, -2.75, 1.18), 1.2));
      break;
    }
    case 25: out.push(note([2.48, 1.62, -1.85], 1.5, 0.1)); break;
    case 27: {
      if (t < 161.4) out.push({ key: "panfleto", cw: 300, ch: 420, draw: flyerDraw, pos: [VER[0] + 0.28, 1.17, VER[2] + 0.22], w: 0.15, h: 0.21 });
      else out.push({ key: "panfleto", cw: 300, ch: 420, draw: flyerDraw, pos: [VER[0] + 0.95, 0.765, VER[2] + 0.35], w: 0.15, h: 0.21, flat: true, rot: 0.3 });
      break;
    }
  }
  return out;
};

/** panfleto "Baixe a Curva" (canvas 300 x 420): também vai colado nos postes */
export const flyerDraw = (p: Pen) => {
  const g = p.g; g.fillStyle = "#fbf8ef"; g.fillRect(0, 0, 300, 420);
  g.fillStyle = "#2a9d8f"; g.fillRect(0, 0, 300, 120);
  g.fillStyle = "#fff"; g.font = "bold 46px Impact, Arial Black"; g.textAlign = "center"; g.fillText("BAIXE A", 150, 56); g.fillText("CURVA", 150, 106);
  g.strokeStyle = "#ffd400"; g.lineWidth = 12; g.lineCap = "round"; g.beginPath(); g.moveTo(50, 230); g.bezierCurveTo(100, 150, 170, 280, 250, 180); g.stroke();
  g.fillStyle = "#1f3566"; g.font = "bold 28px Arial"; g.fillText("o dinheiro", 150, 320); g.fillText("da nossa rua", 150, 356);
  g.fillStyle = INK; for (let i = 0; i < 6; i++) g.fillRect(60 + i * 30, 384, 18, 18);
};
