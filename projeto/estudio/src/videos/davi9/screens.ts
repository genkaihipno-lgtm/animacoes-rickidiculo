// O que aparece nas telas do subsolo: câmeras de segurança da casa (desenhadas com os mesmos bonecos de papel).
import { Pen } from "../pisa/toon";
import { paperHuman, PaperLook, PaperPose } from "../microondas/paper";
import { ANDROIDE, AMIGO, GAROTA, PROFESSOR } from "./cast";
import { bagDraw } from "./scene";

export type ScreenKind = "planta" | "androide" | "faculdade" | "porta" | "portaVazia" | "trio" | "alerta" | "camRua" | "camGaragem" | "camSala" | "camTubo";

const fig = (g: CanvasRenderingContext2D, look: PaperLook, pose: PaperPose, x: number, sole: number, hgt: number) => {
  const s = hgt / 680; // o boneco tem ~680 px de altura no canvas 600 x 1000
  g.save(); g.translate(x - 300 * s, sole - 975 * s); g.scale(s, s); paperHuman(new Pen(g), look, pose); g.restore();
};
const hud = (g: CanvasRenderingContext2D, w: number, h: number, label: string, sec: number, col = "#7dffb0") => {
  g.fillStyle = "rgba(0,0,0,0.0)";
  for (let y = 0; y < h; y += 4) { g.fillStyle = "rgba(0,0,0,0.12)"; g.fillRect(0, y, w, 2); } // linhas de varredura
  const k = h / 290;
  g.font = `bold ${Math.round(18 * k)}px monospace`; g.fillStyle = col; g.textBaseline = "top";
  g.fillText(label, 12 * k, 10 * k);
  const hh = 3, mm = 17 + Math.floor(sec / 60), ss = sec % 60;
  g.textAlign = "right"; g.fillText(`0${hh}:${String(mm).padStart(2, "0")}:${String(ss).padStart(2, "0")}`, w - 12 * k, 10 * k); g.textAlign = "left";
  if (sec % 2 === 0) { g.fillStyle = "#ff3b30"; g.beginPath(); g.arc(18 * k, h - 20 * k, 7 * k, 0, 7); g.fill(); g.fillStyle = "#fff"; g.fillText("REC", 30 * k, h - 29 * k); }
  g.strokeStyle = "rgba(255,255,255,0.35)"; g.lineWidth = 2;
  const c = 22 * k; for (const [x, y, sx, sy] of [[8, 8, 1, 1], [w - 8, 8, -1, 1], [8, h - 8, 1, -1], [w - 8, h - 8, -1, -1]]) { g.beginPath(); g.moveTo(x, y + sy * c); g.lineTo(x, y); g.lineTo(x + sx * c, y); g.stroke(); }
};
/** frente da casa à noite vista da câmera da quina (porta no meio) */
const doorstep = (g: CanvasRenderingContext2D, w: number, h: number) => {
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#1a2140"); gr.addColorStop(1, "#2a2f45"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.fillStyle = "#8a6a58"; g.fillRect(0, 0, w, h * 0.78); // parede de tijolo
  g.strokeStyle = "rgba(60,30,20,0.35)"; g.lineWidth = 2; for (let y = 10; y < h * 0.78; y += 18) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  g.fillStyle = "#6b6f7c"; g.fillRect(0, h * 0.78, w, h * 0.22);
  g.fillStyle = "#3b2416"; g.fillRect(w * 0.42, h * 0.2, w * 0.16, h * 0.58); g.fillStyle = "#5a3620"; g.fillRect(w * 0.43, h * 0.22, w * 0.14, h * 0.56);
  const pg = g.createRadialGradient(w * 0.6, h * 0.25, 0, w * 0.6, h * 0.25, w * 0.4); pg.addColorStop(0, "rgba(255,210,140,0.5)"); pg.addColorStop(1, "rgba(255,210,140,0)"); g.fillStyle = pg; g.fillRect(0, 0, w, h);
};

export const drawScreen = (g: CanvasRenderingContext2D, k: ScreenKind, w: number, h: number, sec: number) => {
  g.fillStyle = "#0b0f14"; g.fillRect(0, 0, w, h);
  const H = h;
  switch (k) {
    case "planta": { // projeto do braço biônico
      g.fillStyle = "#0e2a4a"; g.fillRect(0, 0, w, h); g.strokeStyle = "rgba(120,200,255,0.25)"; g.lineWidth = 1;
      for (let x = 0; x < w; x += 24) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
      for (let y = 0; y < h; y += 24) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
      g.strokeStyle = "#9fd8ff"; g.lineWidth = 4; g.lineJoin = "round";
      g.strokeRect(w * 0.2, h * 0.4, w * 0.35, h * 0.16); g.strokeRect(w * 0.55, h * 0.36, w * 0.22, h * 0.24);
      for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(w * 0.77, h * (0.39 + i * 0.06)); g.lineTo(w * 0.86, h * (0.39 + i * 0.06)); g.stroke(); }
      g.fillStyle = "#ffcf4a"; g.font = `bold ${Math.round(h * 0.07)}px monospace`; g.fillText("MK-1", w * 0.06, h * 0.14);
      return;
    }
    case "androide": { // corpo do androide em camadas
      g.fillStyle = "#0e2a4a"; g.fillRect(0, 0, w, h);
      fig(g, { ...ANDROIDE, skin: "#a7b0bf", hair: "#a7b0bf", hairStyle: "careca", shirt: "#8790a0", pants: "#737c8c" }, { expr: "neutral", blink: 1 }, w * 0.3, h * 0.95, h * 0.85);
      fig(g, ANDROIDE, { expr: "neutral", blink: 1 }, w * 0.7, h * 0.95, h * 0.85);
      g.strokeStyle = "#9fd8ff"; g.lineWidth = 3; g.setLineDash([10, 8]); g.beginPath(); g.moveTo(w * 0.42, h * 0.5); g.lineTo(w * 0.58, h * 0.5); g.stroke(); g.setLineDash([]);
      return;
    }
    case "faculdade": {
      const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#dfe6ee"); gr.addColorStop(1, "#c9d2dc"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.fillStyle = "#2f343e"; g.fillRect(0, h * 0.72, w, h * 0.06);
      fig(g, AMIGO, { expr: "laugh", turn: 0.4 }, w * 0.3, h * 0.98, h * 0.82);
      fig(g, ANDROIDE, { expr: "smile" }, w * 0.5, h * 0.98, h * 0.8);
      fig(g, GAROTA, { expr: "smile", turn: -0.4 }, w * 0.7, h * 0.98, h * 0.74);
      hud(g, w, h, "CAM ANDROIDE", sec, "#ffd400");
      return;
    }
    case "porta": case "portaVazia": {
      doorstep(g, w, h);
      fig(g, AMIGO, { expr: "smile", turn: 0.6 }, w * 0.25, h * 0.98, h * 0.75);
      fig(g, GAROTA, { expr: "smile", turn: -0.1, armL: [30, 40] }, w * 0.75, h * 0.98, h * 0.68);
      fig(g, ANDROIDE, { expr: "smile", armR: [40, -50], handR: "hold" }, w * 0.5, h * 0.96, h * 0.74);
      g.save(); g.translate(w * 0.56, h * 0.5); const s = h * 0.18 / 400; g.scale(s, s); bagDraw(new Pen(g)); g.restore();
      if (k === "portaVazia") { g.fillStyle = "rgba(255,59,48,0.9)"; g.beginPath(); g.arc(w * 0.56 + 60 * h * 0.18 / 400 * 2.2, h * 0.5 + 40, 6, 0, 7); g.fill(); }
      hud(g, w, h, "CAM PORTA", sec);
      return;
    }
    case "trio": {
      const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#141a38"); gr.addColorStop(1, "#2a2f45"); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.fillStyle = "#3a3f4c"; g.fillRect(0, h * 0.8, w, h * 0.2);
      g.fillStyle = "#d9dde4"; g.beginPath(); g.roundRect(w * 0.05, h * 0.42, w * 0.34, h * 0.4, 20); g.fill(); // van
      const pg = g.createRadialGradient(w * 0.55, h * 0.1, 0, w * 0.55, h * 0.4, w * 0.4); pg.addColorStop(0, "rgba(255,210,140,0.45)"); pg.addColorStop(1, "rgba(255,210,140,0)"); g.fillStyle = pg; g.fillRect(0, 0, w, h);
      fig(g, PROFESSOR, { expr: "smug", turn: 0.3 }, w * 0.46, h * 0.98, h * 0.62);
      fig(g, AMIGO, { expr: "neutral", turn: -0.8 }, w * 0.62, h * 0.98, h * 0.64);
      fig(g, GAROTA, { expr: "smug", turn: -0.8 }, w * 0.75, h * 0.98, h * 0.58);
      hud(g, w, h, "CAM RUA", sec);
      return;
    }
    case "alerta": {
      g.fillStyle = sec % 2 ? "#5a0f0c" : "#7a1510"; g.fillRect(0, 0, w, h);
      g.strokeStyle = "#ffd400"; g.lineWidth = h * 0.04; g.lineJoin = "round";
      g.beginPath(); g.moveTo(w / 2, h * 0.16); g.lineTo(w / 2 + h * 0.36, h * 0.8); g.lineTo(w / 2 - h * 0.36, h * 0.8); g.closePath(); g.stroke();
      g.fillStyle = "#ffd400"; g.font = `bold ${Math.round(h * 0.38)}px Impact, sans-serif`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("!", w / 2, h * 0.58); g.textAlign = "left";
      return;
    }
    case "camRua": doorstep(g, w, h); hud(g, w, h, "CAM 1", sec); return;
    case "camGaragem": {
      g.fillStyle = "#8f939c"; g.fillRect(0, 0, w, h); g.fillStyle = "#c9a87c"; g.fillRect(w * 0.1, h * 0.15, w * 0.8, h * 0.5);
      g.fillStyle = "#d9dde4"; g.beginPath(); g.roundRect(w * 0.55, h * 0.5, w * 0.4, h * 0.36, 16); g.fill();
      hud(g, w, h, "CAM 2", sec); return;
    }
    case "camSala": {
      g.fillStyle = "#e9d6b8"; g.fillRect(0, 0, w, h); g.fillStyle = "#d6a877"; g.fillRect(0, h * 0.7, w, h * 0.3);
      g.fillStyle = "#b5473c"; g.fillRect(w * 0.05, h * 0.5, w * 0.35, h * 0.25); g.fillStyle = "#7a4a2c"; g.fillRect(w * 0.6, h * 0.2, w * 0.14, h * 0.5);
      hud(g, w, h, "CAM 3", sec); return;
    }
    case "camTubo": {
      g.fillStyle = "#1a2230"; g.fillRect(0, 0, w, h);
      const pg = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, h * 0.6); pg.addColorStop(0, "rgba(95,240,255,0.5)"); pg.addColorStop(1, "rgba(95,240,255,0)"); g.fillStyle = pg; g.fillRect(0, 0, w, h);
      g.strokeStyle = "#5ff0ff"; g.lineWidth = 4; g.strokeRect(w * 0.38, h * 0.12, w * 0.24, h * 0.8);
      hud(g, w, h, "CAM 4", sec); return;
    }
  }
  void H;
};
