// Quem está em cada plano, onde e em que pose (boneco de papel), e os cartões de efeito.
// Tamanhos reais: Davi 1,75 m, amigo 1,78 m, garota 1,62 m, professor 1,72 m; mosca-robô 5 mm.
import type { PaperLook, PaperPose, PExpr } from "../microondas/paper";
import { Pen, INK, fxBurst } from "../pisa/toon";
import { DAVI_ANTES, DAVI_SEM_LIMITE, DAVI_CIBER, ANDROIDE, PROFESSOR, AMIGO, GAROTA } from "./cast";
import { FPS, S, T, V3, clamp01, smooth, lerp, lerp3, DAVI_RUN, DAVI_RUN3, SEAT, POD, shotById } from "./story";

export type CastItem = { key: string; look: PaperLook; pose: PaperPose; pos: V3; s: number; dark?: number; bag?: boolean; noBlob?: boolean };
export type FxItem = { key: string; cw: number; ch: number; draw: (p: Pen) => void; pos: V3; w: number; h: number; flat?: boolean; soft?: boolean; rot?: number };

const SC = { davi: 1.05, amigo: 1.07, garota: 0.97, prof: 1.03 };
const hh = (i: number) => { const v = Math.sin(i * 127.1) * 43758.5453; return v - Math.floor(v); };
const LID = [0.5, 1, 1, 0.5];
/** piscadas a cada 0,5-2,3 s (cada personagem com sua semente) */
const lidAt = (f: number, seed: number) => {
  let s = 5 + Math.round(20 * hh(seed));
  for (let n = 0; s <= f && n < 2000; n++) { const k = f - s; if (k >= 0 && k < 4) return LID[k]; s += Math.round(15 + 54 * hh(n * 7 + seed)); }
  return 0;
};
const q = (x: number, n = 2) => Math.round(x * 10 ** n) / 10 ** n;

/** ciclo de passo: corrida ou caminhada, de perfil (turn ±1) ou de frente */
const gait = (f: number, cad: number, run: boolean, front = false, seed = 0): PaperPose => {
  const ph = (f / FPS) * cad * Math.PI + seed, s = Math.sin(ph), c = Math.abs(Math.cos(ph));
  if (front) return { legL: [4, q(0.32 * Math.max(0, s))], legR: [4, q(0.32 * Math.max(0, -s))], armL: [q(8 + 8 * s, 1), 8], armR: [q(8 - 8 * s, 1), 8], lift: q(-8 * c, 1) };
  const L = run ? 30 : 17, fl = run ? 0.55 : 0.22;
  return {
    legL: [q(L * s, 1), q(0.06 + fl * Math.max(0, -s))], legR: [q(L * s, 1), q(0.06 + fl * Math.max(0, s))],
    armL: [q(-(run ? 38 : 18) * s, 1), run ? 80 : 18], armR: [q(-(run ? 38 : 18) * s, 1), run ? 80 : 18],
    lift: q((run ? -26 : -7) * (1 - c), 1), lean: run ? 9 : 3,
  };
};

/** o visual do Davi muda com a história */
export const daviLook = (f: number): PaperLook => {
  const t = f / FPS;
  if (t < T.olhos) return DAVI_ANTES;
  if (t < T.cabelo) return { ...DAVI_ANTES, iris: "#ffc62e", irisGlow: true };
  if (t < 76.5) return DAVI_SEM_LIMITE;
  if (t < 82.0) return { ...DAVI_CIBER, core: false };
  return DAVI_CIBER;
};
/** esqueleto de metal do androide (antes da pele) */
const ESQUELETO: PaperLook = { skin: "#a7b0bf", hair: "#a7b0bf", hairStyle: "careca", iris: "#5ff0ff", irisGlow: true, shirt: "#8790a0", pants: "#737c8c", shoes: "#5d6575", sole: "#4a5260" };

const mk = (who: string, look: PaperLook, pose: PaperPose, pos: V3, s: number, extra: Partial<CastItem> = {}): CastItem =>
  ({ key: who, look, pose, pos, s, ...extra });

// ---------------- elenco por plano ----------------
export const castAt = (id: number, f: number): CastItem[] => {
  const t = f / FPS, sh = shotById(id), u = (f - sh.a) / FPS;
  const L = daviLook(f), bD = lidAt(f, 1), bA = lidAt(f, 2), bG = lidAt(f, 3), bP = lidAt(f, 4), bN = lidAt(f, 5);
  const davi = (pose: PaperPose, pos: V3, extra: Partial<CastItem> = {}) => mk("davi", L, { blink: bD, ...pose }, pos, SC.davi, extra);
  const andr = (pose: PaperPose, pos: V3, look: PaperLook = ANDROIDE) => mk("andr", look, { blink: bN, ...pose }, pos, SC.davi);
  const amigo = (pose: PaperPose, pos: V3, extra: Partial<CastItem> = {}) => mk("amigo", AMIGO, { blink: bA, ...pose }, pos, SC.amigo, extra);
  const garota = (pose: PaperPose, pos: V3, extra: Partial<CastItem> = {}) => mk("garota", GAROTA, { blink: bG, ...pose }, pos, SC.garota, extra);
  const prof = (pose: PaperPose, pos: V3, extra: Partial<CastItem> = {}) => mk("prof", PROFESSOR, { blink: bP, ...pose }, pos, SC.prof, extra);
  const pant = (k = 2.4) => ({ breathe: q(((t * k) % 1), 2) });
  switch (id) {
    case 1: return [davi({ ...gait(f, 3.2, true), turn: 1, expr: "shock", sweat: true }, [DAVI_RUN(f), 0, 1.9], { bag: f < 57 })];
    case 2: {
      const walk = (who: "a" | "g" | "p", x0: number, v: number, z: number, tn: number) => {
        const x = x0 + v * u, dark = 1 - smooth((t - tn) / 0.35);
        const pose = { ...gait(f, 2.3, false, true, x0), turn: 0.1, expr: (who === "p" ? "smug" : "neutral") as PExpr, look: [0.3, 0] as [number, number] };
        const pos: V3 = [x, 0, z];
        return who === "a" ? amigo(pose, pos, { dark }) : who === "g" ? garota(pose, pos, { dark }) : prof(pose, pos, { dark });
      };
      return [
        walk("a", -21, 2.0, 2.8, T.amigo), walk("g", -23.2, 2.0, 2.3, T.garota), walk("p", -29, 1.8, 3.5, T.professor),
        davi({ turn: -0.7, expr: "shock", sweat: true, armL: [20, 40], armR: [18, 45], ...pant(2.6), look: [-1, 0] }, [-2.95, 0, 2.15]),
      ];
    }
    case 3: return [davi({ ...gait(f, 3.0, true), turn: 1, expr: u < 1.3 ? "shock" : "nervous", sweat: true }, [DAVI_RUN3(f), 0, 1.9])];
    case 4: return [prof({ turn: -0.3, expr: "smug", armR: [72, -100], handR: "hold", armL: [6, 10], look: [0.7, -0.5] }, [-22.6, 0, 3.4])];
    case 5: {
      const z = f < S(12.0) ? lerp(-3.8, -2.62, smooth((f - S(11.8)) / 6)) : -2.62;
      return [davi({ turn: 0, expr: "shock", sweat: true, armL: [38, 18], armR: [38, 18], handL: "open", handR: "open", ...pant(2.8) }, [100, 0, z])];
    }
    case 6: return [davi({ turn: 0, expr: t < T.quebrou ? "nervous" : t < T.quebrou + 0.8 ? "shock" : "worried", sweat: true, armL: [30, 15], armR: [30, 15], ...pant(1.8), look: t < 16.6 ? [-0.6, 0] : [0, 0] }, [100, 0, -2.62])];
    case 7: {
      const punch = smooth((t - 26.3) / 0.25);
      return [davi({ turn: 0, expr: t < 24.5 ? "worried" : "angry", armL: [10, 20], armR: [lerp(10, 82, punch), lerp(20, -6, punch)], handR: punch > 0.3 ? "fist" : "relaxed", look: [0, -0.2] }, [100, 0, -0.6])];
    }
    case 8: return [davi({ turn: 0, expr: t < 28.0 ? "worried" : t < 29.8 ? "surprise" : "smug", armL: [14, 25], armR: [14, 25], handL: "fist", handR: "fist", look: [0, 0] }, [100, 0, -0.6])];
    case 9: return [davi({ turn: 0.1, expr: "neutral", armL: [12, 20], armR: [12, 20], look: [0.5, 0] }, [100, 0, -0.6])];
    case 10: return [davi({ turn: -0.3, expr: t < 44.5 ? "surprise" : "smug", armR: [34, -122], handR: "hold", armL: [8, 12], look: [0.4, 0.6] }, [101.1, 0, -1.0])];
    case 11: {
      const press = smooth((t - 48.9) / 0.25) * (1 - smooth((t - 49.8) / 0.3));
      return [davi({ turn: t < 51.9 ? -0.35 : -0.1, expr: t < 52.4 ? "grin" : "laugh", armL: [lerp(10, 62, press), lerp(15, 18, press)], handL: press > 0.4 ? "point" : "relaxed", armR: [10, 15], look: t < 50 ? [-0.8, 0.4] : [0, -0.3] }, [199.78, 0, 1.6])];
    }
    case 12: return [davi({ turn: 0.7, expr: "smug", armR: [68, -62], handR: "hold", armL: [20, 40], look: [1, 0.3] }, [302.15, 0, -1.65])];
    case 14: return [davi({ turn: 0.2, expr: u < 1.1 ? "neutral" : "smug", armR: [55, -96], handR: "open", armL: [8, 10], look: [0.4, 0.6] }, SEAT)];
    case 15: return [davi({ turn: 0.2, expr: "neutral", armR: [55, -96], handR: Math.floor(u / 0.9) % 2 ? "fist" : "open", armL: [8, 10], look: [0.4, 0.6] }, SEAT)];
    case 16: return [davi({ turn: 0.2, expr: t < T.mao ? "smug" : "effort", armR: [95, -84], handR: t < T.mao ? "open" : "fist", armL: [10, 12], look: [0.5, 0] }, SEAT)];
    case 17: return [davi({ turn: 0.25, expr: "effort", armR: [70, -16], handR: "fist", armL: [12, 30], blades: smooth((t - T.laminas) / 0.15) }, SEAT)];
    case 18: return [davi({ turn: 0, expr: "smug", armL: [26, 12], armR: [26, 12], handL: "open", handR: "open", field: smooth((t - T.campo) / 0.5) }, SEAT)];
    case 19: return [davi({ turn: 0, expr: "neutral", armL: [26, 12], armR: [26, 12], field: 0.9 }, SEAT)];
    case 22: return [davi({ turn: 0.3, expr: t < 92.3 ? "smug" : "grin", armL: [20, 15], armR: [20, 15], handR: "fist", field: 1, fieldHit: t >= 92.3 ? 1 - smooth((t - 92.3) / 0.5) : 0, look: [0.8, 0] }, [199.6, 0, -0.4])];
    case 23: return [davi({ turn: 0.6, expr: "grin", armR: [60, -60], handR: "hold", armL: [30, 50], look: [0.8, 0.6] }, SEAT)];
    case 24: case 25: return [davi({ turn: 0.35, expr: "sad", lean: 7, headTilt: 9, blink: Math.max(0.5, bD), armL: [4, 4], armR: [4, 4] }, SEAT)];
    case 26: {
      const k = smooth((t - 101.0) / 0.5);
      return [davi({ turn: 1, expr: "effort", armR: [lerp(40, 168, k), -25], handR: "fist", armL: [15, 30], legL: [12, 0.35], legR: [12, 0.25], lean: -4 }, [202.4, 0, -1.05])];
    }
    case 27: return [davi({ turn: 0.6, expr: "sad", armR: [52, -104], handR: "open", armL: [6, 10], look: [0.6, 0.6] }, [202.3, 0, -1.0])];
    case 28: return [
      amigo({ turn: -0.5, expr: "worried", armR: [62, 8], handR: "point", look: [-1, -0.2] }, [1.45, 0, 1.5]),
      garota({ turn: -0.6, expr: "worried", armL: [26, 70], armR: [26, -70], look: [-1, -0.2] }, [2.25, 0, 1.8]),
    ];
    case 29: {
      const out: CastItem[] = [davi({ turn: -0.2, expr: u < 2.8 ? "grin" : "smug", armR: u < 2.8 ? [70, -128] : [12, 15], handR: u < 2.8 ? "point" : "relaxed", armL: [10, 12], look: u < 2.8 ? [0.3, -0.4] : [-1, 0] }, u < 2.8 ? SEAT : [298.5, 0, -1.45])];
      if (t >= T.outroDavi - 0.2) out.push(andr({ turn: 0, expr: "neutral", blink: 1 }, POD, ESQUELETO));
      return out;
    }
    case 30: case 31: {
      const st = t < T.colou ? 1 : 2;
      return [
        andr({ turn: 0, expr: "neutral", blink: 1 }, POD, st === 1 ? ESQUELETO : ANDROIDE),
        davi({ turn: -0.75, expr: "effort", armL: [72, -42], handL: "hold", armR: [20, 30], look: [-1, -0.3] }, [298.55, 0, -1.45]),
      ];
    }
    case 32: return [
      andr({ turn: 0.3, expr: t < 128.6 ? "neutral" : "smile", blink: t < T.castanho ? 1 : bN, look: [0.6, 0] }, POD),
      davi({ turn: -0.8, expr: t < 128.6 ? "surprise" : "smug", armL: [10, 15], armR: [10, 15], look: [-1, 0] }, [298.6, 0, -1.35]),
    ];
    case 33: case 34: return [
      amigo({ turn: 0.5, expr: "laugh", armL: [10, 20], armR: [40, -70], handR: "open", look: [1, 0] }, [399.6, 0, 0.1]),
      andr(id === 34 ? { turn: 0, expr: "smile", armR: [40, -112], handR: "hold", look: [0.3, 0.6] } : { turn: 0, expr: "smile", look: [-0.6, 0] }, [400.2, 0, 0.3]),
      garota({ turn: -0.5, expr: "smile", armL: [24, 70], armR: [24, -70], look: [-1, 0] }, [400.85, 0, 0.15]),
    ];
    case 35: return [davi({ turn: 0.75, expr: "smug", armL: [10, 15], armR: [36, -60], handR: "hold", look: [1, -0.3] }, SEAT)];
    case 36: return [andr({ turn: -0.2, expr: t < T.alarme1 ? "neutral" : "surprise", look: t < T.alarme1 ? [0, 0] : [-0.9, 0] }, [101.0, 0, -1.1])];
    case 37: {
      const k = smooth((t - 141.6) / 1.4), z0 = lerp(1.4, -0.9, k), z1 = lerp(1.5, -0.95, k), walking = k < 1;
      const ring = smooth((t - 142.8) / 0.2) * (1 - smooth((t - 143.6) / 0.3));
      return [
        amigo({ ...(walking ? gait(f, 2.1, false) : {}), turn: 0.6, expr: "neutral", armR: walking ? [10, 15] : [lerp(10, 72, ring), lerp(15, -28, ring)], handR: ring > 0.4 ? "point" : "relaxed", look: [1, 0] }, [-0.45, 0, z0]),
        garota({ ...(walking ? gait(f, 2.1, false, false, 1.5) : {}), turn: 0.55, expr: "worried", armL: [8, 8], look: [1, 0] }, [0.55, 0, z1], { bag: false }),
      ];
    }
    case 38: case 50: {
      const tt = id === 50 ? t - 205.7 + 148.2 : t; // replay usa os mesmos tempos
      const out: CastItem[] = [
        amigo({ turn: 0.75, expr: tt < T.fechou ? "smile" : "neutral", armL: [8, 10], armR: [8, 10], look: [1, 0] }, [-0.45, 0, -0.6]),
        garota({ turn: -0.75, expr: "smile", armL: [8, 10], armR: tt < 150.0 ? [30, -40] : [8, 10], look: [-1, 0] }, [0.5, 0, -0.65]),
      ];
      if (tt < 153 && (id === 38 ? f >= S(T.abriu) : f >= S(205.8))) {
        const take = smooth((tt - 150.0) / 0.5);
        out.push(andr({ turn: 0, expr: tt < T.sorriu ? "neutral" : "smile", armR: [lerp(8, 42, take), lerp(10, -50, take)], handR: take > 0.5 ? "hold" : "relaxed", look: [0.3, 0] }, [0, 0, -2.45]));
      }
      return out;
    }
    case 39: return [davi({ turn: 0.8, expr: "worried", armL: [10, 15], armR: [10, 15], look: [1, -0.2] }, SEAT)];
    case 40: return [davi({ turn: t < T.alarme2 ? 0.8 : 0.4, expr: t < T.alarme2 ? "worried" : "surprise", armL: [16, 25], armR: [16, 25], look: t < T.alarme2 ? [1, -0.2] : [0, 0] }, SEAT)];
    case 41: return [davi({ turn: 0.6, expr: "neutral", armL: [10, 15], armR: [10, 15], look: [1, 0] }, SEAT)];
    case 42: return [andr({ turn: 0.3, expr: "neutral", armR: [40, -52], handR: "hold", look: [0.6, 0.6] }, [99.6, 0, -2.1])];
    case 43: return [davi({ turn: 0.8, expr: t < 176.2 ? "surprise" : "angry", armL: [10, 15], armR: [10, 15], look: [1, -0.2] }, SEAT)];
    case 44: return [prof({ turn: 0, expr: "smug", armL: [44, 70], armR: [44, -70], handL: "hold", handR: "hold", look: [0, 0.8] }, [400, 0, -1.75])];
    case 45: {
      const xa = -1.0 - 1.1 * u, xg = -0.2 - 1.1 * u;
      return [
        amigo({ ...gait(f, 2.0, false), turn: -1, expr: "neutral" }, [xa, 0, 1.75]),
        garota({ ...gait(f, 2.0, false, false, 1.2), turn: -1, expr: "smug", armL: [22, 150], handL: "hold" }, [xg, 0, 2.05]),
      ];
    }
    case 46: {
      const kp = smooth((t - 190.0) / 0.9), ka = clamp01((t - 191.4) / 3.0), walking = ka > 0 && ka < 1;
      return [
        prof({ ...(kp > 0 && kp < 1 ? gait(f, 2.0, false) : {}), turn: kp < 1 ? 1 : 0.35, expr: "smug", look: [1, 0], armL: [8, 10] }, [lerp(-16.9, -15.1, kp), 0, 3.2]),
        amigo({ ...(walking ? gait(f, 2.0, false) : {}), turn: -1, expr: "neutral" }, [lerp(-9.2, -13.7, ka), 0, 2.35]),
        garota({ ...(walking ? gait(f, 2.0, false, false, 1.1) : {}), turn: -1, expr: "smug" }, [lerp(-9.8, -14.45, ka), 0, 3.6]),
      ];
    }
    case 47: return [davi({ turn: 0.8, expr: "angry", armL: [10, 15], armR: [12, 20], handR: "fist", look: [1, -0.2] }, SEAT)];
    case 48: return [davi({ turn: 0.55, expr: "angry", armL: [10, 15], armR: [10, 15], look: [0.8, 0] }, SEAT)];
    case 49: return [prof({ ...gait(f, 2.0, false), turn: -1, expr: "smug" }, [-19 - 1.1 * u, 0, 3.0])];
    case 51: return [davi({ turn: 0.8, expr: t < T.vazia ? "worried" : "shock", armL: [10, 15], armR: [10, 15], look: [1, -0.2] }, SEAT)];
    case 52: return [
      prof({ ...gait(f, 2.0, false), turn: -1, expr: "smug" }, [-20.4 - 1.1 * u, 0, 3.2]),
      amigo({ ...gait(f, 2.0, false, false, 0.7), turn: -1, expr: "neutral" }, [-19.5 - 1.1 * u, 0, 2.9]),
      garota({ ...gait(f, 2.0, false, false, 1.4), turn: -1, expr: "neutral" }, [-18.7 - 1.1 * u, 0, 3.6]),
    ];
    case 55: return [davi({ turn: t < T.voce ? 0.6 : 0.05, expr: t < T.voce ? "worried" : t < T.segue ? "neutral" : "smug", armL: [10, 15], armR: [10, 15], look: t < T.voce ? [1, 0] : [0, 0] }, SEAT)];
    default: return [];
  }
};

// ---------------- desenhos dos cartões de efeito ----------------
/** a mochila anti-rastreio do Davi (canvas 300 x 400) */
export const bagDraw = (p: Pen) => {
  const g = p.g;
  g.lineJoin = "round";
  p.stroke([[110, 70], [150, 22], [190, 70]], 16, INK); p.stroke([[110, 70], [150, 22], [190, 70]], 8, "#2b3140");
  g.fillStyle = "#3b4352"; g.strokeStyle = INK; g.lineWidth = 9;
  g.beginPath(); g.roundRect(46, 62, 208, 316, 46); g.fill(); g.stroke();
  g.fillStyle = "#4a5466"; g.beginPath(); g.roundRect(78, 210, 144, 140, 26); g.fill(); g.stroke();
  g.strokeStyle = "#c9ced6"; g.lineWidth = 5; g.beginPath(); g.moveTo(90, 232); g.lineTo(210, 232); g.stroke();
  g.fillStyle = "rgba(255,255,255,0.12)"; g.beginPath(); g.roundRect(64, 80, 40, 260, 20); g.fill();
};
/** mochila nas costas do Davi, desenhada atrás do corpo (perfil olhando para a direita) */
export const bagBehind = (p: Pen) => {
  const g = p.g;
  g.save(); g.translate(300, 975); g.scale(0.86, 0.86); g.translate(-300, -975);
  g.fillStyle = "#3b4352"; g.strokeStyle = INK; g.lineWidth = 8;
  g.beginPath(); g.roundRect(168, 330, 108, 250, 34); g.fill(); g.stroke();
  g.fillStyle = "#4a5466"; g.beginPath(); g.roundRect(150, 440, 60, 110, 18); g.fill(); g.stroke();
  g.restore();
};
const droneDraw = (p: Pen, ph: number) => {
  const g = p.g;
  g.strokeStyle = INK; g.lineWidth = 8; g.fillStyle = "#2c3038";
  g.beginPath(); g.moveTo(70, 100); g.lineTo(330, 100); g.stroke();
  for (const x of [70, 330]) {
    g.fillStyle = "#3a3f4a"; g.fillRect(x - 10, 80, 20, 26);
    g.fillStyle = "rgba(220,230,255,0.45)"; g.beginPath(); g.ellipse(x, 76, 62, 9 + 4 * Math.sin(ph * 9 + x), 0, 0, 7); g.fill();
  }
  g.fillStyle = "#2c3038"; g.beginPath(); g.roundRect(140, 88, 120, 52, 16); g.fill(); g.stroke();
  g.fillStyle = "#111"; g.beginPath(); g.arc(200, 150, 18, 0, 7); g.fill(); g.stroke();
  g.fillStyle = Math.sin(ph * 6) > 0 ? "#ff3b30" : "#5a1b18"; g.beginPath(); g.arc(250, 102, 7, 0, 7); g.fill();
};
const glowDraw = (col: string) => (p: Pen) => {
  const g = p.g, gr = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, col); gr.addColorStop(1, "rgba(0,0,0,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
};
const sparkleDraw = (u: number, col: string) => (p: Pen) => {
  const g = p.g, r = 40 + 200 * Math.sin(u * Math.PI);
  g.save(); g.translate(256, 256); g.rotate(u * 1.2); g.fillStyle = col;
  for (let i = 0; i < 4; i++) { g.rotate(Math.PI / 2); g.beginPath(); g.moveTo(0, -r); g.lineTo(r * 0.12, -r * 0.12); g.lineTo(-r * 0.12, -r * 0.12); g.fill(); }
  g.beginPath(); g.arc(0, 0, r * 0.18, 0, 7); g.fill(); g.restore();
};
const ringDraw = (u: number, col: string, n = 3) => (p: Pen) => {
  const g = p.g;
  for (let i = 0; i < n; i++) {
    const k = (u + i / n) % 1, r = 30 + 220 * k;
    g.strokeStyle = col; g.globalAlpha = 1 - k; g.lineWidth = 14 * (1 - k) + 3;
    g.beginPath(); g.arc(256, 256, r, 0, 7); g.stroke();
  }
  g.globalAlpha = 1;
};
const sparksDraw = (ph: number) => (p: Pen) => {
  const g = p.g;
  for (let i = 0; i < 18; i++) {
    const a = -Math.PI / 2 + (hh(i + ph * 31) - 0.5) * 2.6, l = 60 + 170 * hh(i * 3 + ph * 17);
    g.strokeStyle = i % 3 ? "#ffd56a" : "#fff6d0"; g.lineWidth = 6;
    g.beginPath(); g.moveTo(256 + Math.cos(a) * 20, 300 + Math.sin(a) * 20); g.lineTo(256 + Math.cos(a) * l, 300 + Math.sin(a) * l); g.stroke();
  }
  const gr = g.createRadialGradient(256, 300, 0, 256, 300, 70); gr.addColorStop(0, "#ffffff"); gr.addColorStop(1, "rgba(255,200,90,0)");
  g.fillStyle = gr; g.fillRect(150, 200, 220, 220);
};
const fumeDraw = (ph: number) => (p: Pen) => {
  const g = p.g;
  for (let i = 0; i < 6; i++) {
    const k = (ph + i / 6) % 1, y = 480 - k * 440, x = 128 + Math.sin(k * 5 + i) * 34 + k * 60, r = 26 + 36 * k, a = 0.36 * Math.sin(k * Math.PI);
    const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(170,255,150,${a.toFixed(3)})`); gr.addColorStop(1, "rgba(170,255,150,0)");
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
  }
};
const ballDraw = (p: Pen) => {
  const g = p.g;
  const gr = g.createLinearGradient(0, 128, 400, 128); gr.addColorStop(0, "rgba(255,120,60,0)"); gr.addColorStop(1, "rgba(255,160,80,0.9)");
  g.fillStyle = gr; g.fillRect(0, 108, 360, 40);
  g.fillStyle = "#ffdf9a"; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.arc(400, 128, 44, 0, 7); g.fill(); g.stroke();
};
const contactDraw = (p: Pen) => {
  const g = p.g, gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, "rgba(20,16,36,0.55)"); gr.addColorStop(1, "rgba(20,16,36,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
};

/** cartões de efeito por plano (fora o contato no chão, que o world.ts põe em todo mundo) */
export const fxAt = (id: number, f: number): FxItem[] => {
  const t = f / FPS, out: FxItem[] = [];
  const qf = (x: number, n = 24) => Math.round((((x % 1) + 1) % 1) * n) / n;
  // mochila caindo (plano 1) e no chão da calçada (1-2)
  if ((id === 1 && f >= 57) || id === 2) {
    const x = DAVI_RUN(57) - 0.3, k = clamp01((f - 57) / 9);
    const y = id === 1 && k < 1 ? lerp(1.05, 0.3, k * k) : 0.25, rot = id === 1 && k < 1 ? k * 1.4 : 1.45;
    out.push({ key: "bag", cw: 300, ch: 400, draw: bagDraw, pos: [x, y, 1.75], w: 0.32, h: 0.42, rot });
  }
  // mochila na mão da garota (visita) e do androide
  if (id === 37) out.push({ key: "bag", cw: 300, ch: 400, draw: bagDraw, pos: [0.74, 0.62, lerp(1.45, -1.0, smooth((t - 141.6) / 1.4))], w: 0.3, h: 0.4 });
  if (id === 38 || id === 50) {
    const tt = id === 50 ? t - 205.7 + 148.2 : t, k = smooth((tt - 150.2) / 0.5); // da mão da garota para a do androide
    if (tt < 152.6) out.push({ key: "bag", cw: 300, ch: 400, draw: bagDraw, pos: lerp3([0.36, 0.95, -0.8], [0.18, 0.95, -2.3], k), w: 0.3, h: 0.4 });
  }
  if (id === 42) {
    out.push({ key: "bag", cw: 300, ch: 400, draw: bagDraw, pos: [99.84, 0.98, -2.0], w: 0.3, h: 0.4 });
    out.push({ key: `ring${qf(t * 0.9)}`, cw: 512, ch: 512, draw: ringDraw(qf(t * 0.9), "#ff4b3a"), pos: [99.84, 0.98, -1.98], w: 0.9, h: 0.9, soft: true });
  }
  // drone no céu (casa some)
  if (id === 13 && t > 63.5) {
    const k = clamp01((t - 63.5) / 4.8), ph = qf(t * 2);
    out.push({ key: `drone${ph}`, cw: 400, ch: 200, draw: (p) => droneDraw(p, ph * 6), pos: [lerp(-9, 4, k), 6.2 + 0.2 * Math.sin(t * 2), lerp(3, -1, k)], w: 0.9, h: 0.45 });
  }
  // brilho dos olhos e do cabelo na quebra
  if (id === 8) {
    for (const [t0, y, col] of [[T.olhos, 1.6, "#ffd34a"], [T.cabelo, 1.76, "#eaf2ff"]] as [number, number, string][]) {
      const u = (t - t0 + 0.1) / 0.6;
      if (u > 0 && u < 1) { const qu = Math.round(u * 20) / 20; out.push({ key: `spk${col}${qu}`, cw: 512, ch: 512, draw: sparkleDraw(qu, col), pos: [100, y, -0.55], w: 0.7, h: 0.7, soft: true }); }
    }
  }
  // vapores puxados pelo exaustor
  if (id === 12 && t > T.exaustor - 0.6) {
    for (let i = 0; i < 3; i++) { const ph = qf(t * 0.5 + i / 3); out.push({ key: `fume${ph}`, cw: 256, ch: 512, draw: fumeDraw(ph), pos: [302.95 + 0.25 * i, 1.45, -2.0 - 0.3 * i], w: 0.4, h: 0.8, soft: true }); }
  }
  // faíscas da solda
  if (id === 23) { const ph = Math.floor(t * 15) % 6; out.push({ key: `sparks${ph}`, cw: 512, ch: 512, draw: sparksDraw(ph), pos: [300.78, 1.02, -2.45], w: 0.5, h: 0.5, soft: true }); }
  // projétil da torreta batendo no campo
  if (id === 22 && t >= 91.9 && t < 92.3) {
    const k = (t - 91.9) / 0.4;
    out.push({ key: "ball", cw: 512, ch: 256, draw: ballDraw, pos: lerp3([201.0, 1.05, -2.2], [200.15, 1.15, -0.55], k), w: 0.5, h: 0.25, rot: Math.PI });
  }
  if (id === 22 && t >= 92.3 && t < 92.65) { const u = Math.round(((t - 92.3) / 0.35) * 20) / 20; out.push({ key: `burst${u}`, cw: 500, ch: 500, draw: (p) => fxBurst(p, u, "#bff6ff", 12), pos: [200.15, 1.15, -0.5], w: 0.8, h: 0.8 }); }
  // cérebro do androide acendendo e pele colada
  if (id === 31 && t >= T.colou - 0.1 && t < T.colou + 0.5) { const u = Math.round(((t - T.colou + 0.1) / 0.6) * 20) / 20; out.push({ key: `spkpele${u}`, cw: 512, ch: 512, draw: sparkleDraw(u, "#ffe9d0"), pos: [POD[0], 1.2, POD[2] + 0.1], w: 1.4, h: 1.4, soft: true }); }
  if (id === 31 && t >= T.cerebro) out.push({ key: "brain", cw: 256, ch: 256, draw: glowDraw("rgba(120,235,255,0.95)"), pos: [POD[0], 1.72, POD[2] + 0.05], w: 0.42 + 0.06 * Math.sin(t * 6), h: 0.42 + 0.06 * Math.sin(t * 6), soft: true });
  // ouvido do androide (detector) no alarme
  if ((id === 36 && t >= T.alarme1) || id === 42) {
    const p: V3 = id === 36 ? [100.92, 1.66, -1.05] : [99.52, 1.66, -2.05];
    out.push({ key: `ear${qf(t * 1.5, 8)}`, cw: 512, ch: 512, draw: ringDraw(qf(t * 1.5, 8), "#ff4b3a", 2), pos: p, w: 0.35, h: 0.35, soft: true });
  }
  return out;
};
export const CONTACT = { key: "blob|contact", cw: 128, ch: 128, draw: contactDraw };
