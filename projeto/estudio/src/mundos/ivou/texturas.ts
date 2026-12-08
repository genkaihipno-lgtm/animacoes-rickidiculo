// TEXTURAS PINTADAS EM CÓDIGO para o bairro (janelas, portas, telha, azulejo, placas, pichação, telas do esconderijo...)
import * as THREE from "three";
import { canvasTex, hh } from "./pecas";

const cache = new Map<string, THREE.Texture>();
const memo = (k: string, f: () => THREE.Texture) => { let t = cache.get(k); if (!t) { t = f(); cache.set(k, t); } return t; };

/** vidro de janela visto de fora: 0 reflexo do céu, 1 cortina rosa, 2 persiana, 3 escuro, 4 cortina azul, 5 renda */
export const vidroTex = (v: number) => memo(`vidro${v}`, () => canvasTex(128, 192, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 192); gr.addColorStop(0, "#9cc4e4"); gr.addColorStop(0.55, "#4b6a8a"); gr.addColorStop(1, "#28384c");
  g.fillStyle = gr; g.fillRect(0, 0, 128, 192);
  if (v === 3) { g.fillStyle = "rgba(10,14,24,0.65)"; g.fillRect(0, 0, 128, 192); }
  if (v === 1 || v === 4) {
    g.fillStyle = v === 1 ? "#e9a0b0" : "#7fa6d8";
    g.beginPath(); g.moveTo(0, 0); g.lineTo(46, 0); g.quadraticCurveTo(30, 100, 40, 192); g.lineTo(0, 192); g.fill();
    g.beginPath(); g.moveTo(128, 0); g.lineTo(84, 0); g.quadraticCurveTo(100, 100, 90, 192); g.lineTo(128, 192); g.fill();
    g.strokeStyle = "rgba(0,0,0,0.18)"; g.lineWidth = 2; for (let x = 6; x < 44; x += 9) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x - 4, 192); g.stroke(); g.beginPath(); g.moveTo(128 - x, 0); g.lineTo(132 - x, 192); g.stroke(); }
  }
  if (v === 2) { for (let y = 4; y < 192; y += 9) { g.fillStyle = "#e8dcc0"; g.fillRect(0, y, 128, 6); g.fillStyle = "rgba(0,0,0,0.2)"; g.fillRect(0, y + 6, 128, 1); } }
  if (v === 5) { g.fillStyle = "rgba(250,248,240,0.82)"; g.fillRect(0, 0, 128, 192); g.strokeStyle = "rgba(200,190,170,0.9)"; g.lineWidth = 1.5; for (let i = 0; i < 40; i++) { g.beginPath(); g.arc((i % 5) * 28 + 8, Math.floor(i / 5) * 26 + 10, 9, 0, 7); g.stroke(); } }
  g.fillStyle = "rgba(255,255,255,0.35)"; g.beginPath(); g.moveTo(10, 192); g.lineTo(40, 192); g.lineTo(118, 40); g.lineTo(98, 30); g.fill(); // reflexo
}));
export const porta = (kind: string, cor: string) => memo(`porta${kind}${cor}`, () => canvasTex(128, 256, (g) => {
  g.fillStyle = cor; g.fillRect(0, 0, 128, 256);
  if (kind === "mad") {
    g.strokeStyle = "rgba(0,0,0,0.35)"; g.lineWidth = 4; g.strokeRect(16, 16, 96, 100); g.strokeRect(16, 136, 96, 104);
    g.fillStyle = "rgba(255,255,255,0.08)"; for (let y = 0; y < 256; y += 6) g.fillRect(0, y, 128, 1);
  } else if (kind === "aco") {
    for (let y = 0; y < 256; y += 14) { g.fillStyle = "rgba(0,0,0,0.28)"; g.fillRect(0, y, 128, 3); g.fillStyle = "rgba(255,255,255,0.2)"; g.fillRect(0, y + 4, 128, 2); }
  } else if (kind === "portao") {
    for (let x = 0; x < 128; x += 10) { g.fillStyle = "rgba(0,0,0,0.25)"; g.fillRect(x, 0, 3, 256); g.fillStyle = "rgba(255,255,255,0.18)"; g.fillRect(x + 4, 0, 2, 256); }
    g.fillStyle = "rgba(0,0,0,0.3)"; g.fillRect(0, 120, 128, 6);
  } else if (kind === "grade") {
    g.clearRect(0, 0, 128, 256); g.fillStyle = "#2a2e36"; g.fillRect(0, 0, 128, 256); g.fillStyle = "#c9a87a"; g.fillRect(12, 12, 104, 232);
    g.fillStyle = cor; for (let x = 16; x < 116; x += 12) g.fillRect(x, 12, 4, 232); g.fillRect(12, 120, 104, 6);
  }
  g.fillStyle = "#d9c07a"; g.fillRect(100, 128, 14, 6); // maçaneta
}));
export const telha = () => memo("telha", () => canvasTex(256, 256, (g) => {
  g.fillStyle = "#b8542e"; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 32) for (let x = 0; x < 256; x += 32) {
    const gr = g.createLinearGradient(x, 0, x + 32, 0); gr.addColorStop(0, "#8a3a1e"); gr.addColorStop(0.5, "#d9774a"); gr.addColorStop(1, "#8a3a1e");
    g.fillStyle = gr; g.fillRect(x + 1, y, 30, 30); g.fillStyle = "rgba(0,0,0,0.35)"; g.fillRect(x, y + 28, 32, 4);
    g.fillStyle = `rgba(60,40,20,${hh(x * 7 + y) * 0.35})`; g.fillRect(x + 2, y + 2, 28, 26);
  }
}, [1, 1]));
export const fibro = () => memo("fibro", () => canvasTex(256, 256, (g) => {
  g.fillStyle = "#a9aaa4"; g.fillRect(0, 0, 256, 256);
  for (let x = 0; x < 256; x += 32) { const gr = g.createLinearGradient(x, 0, x + 32, 0); gr.addColorStop(0, "#7d7f7a"); gr.addColorStop(0.5, "#c6c7c0"); gr.addColorStop(1, "#7d7f7a"); g.fillStyle = gr; g.fillRect(x, 0, 32, 256); }
  g.fillStyle = "rgba(60,70,40,0.25)"; for (let i = 0; i < 60; i++) g.fillRect(hh(i) * 256, hh(i + 3) * 256, 12, 8);
}, [1, 1]));
export const azulejo = () => memo("azulejo", () => canvasTex(128, 128, (g) => {
  g.fillStyle = "#f4f1ea"; g.fillRect(0, 0, 128, 128);
  g.strokeStyle = "#2a5aa8"; g.fillStyle = "#2a5aa8"; g.lineWidth = 5;
  g.beginPath(); g.arc(64, 64, 26, 0, 7); g.stroke(); for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(i % 2 ? 128 : 0, i < 2 ? 0 : 128, 26, 0, 7); g.stroke(); }
  g.beginPath(); g.moveTo(64, 46); g.lineTo(82, 64); g.lineTo(64, 82); g.lineTo(46, 64); g.fill();
  g.fillStyle = "rgba(0,0,0,0.25)"; g.fillRect(0, 0, 128, 2); g.fillRect(0, 0, 2, 128);
}, [1, 1]));
export const blocoTex = () => memo("bloco", () => canvasTex(256, 256, (g) => {
  g.fillStyle = "#7d7f80"; g.fillRect(0, 0, 256, 256);
  for (let r = 0; r < 4; r++) for (let c = -1; c < 3; c++) {
    const x = c * 128 + (r % 2) * 64, y = r * 64; g.fillStyle = `rgb(${150 + hh(r * 9 + c) * 25},${150 + hh(r * 9 + c) * 25},${148 + hh(r * 9 + c) * 22})`; g.fillRect(x + 3, y + 3, 122, 58);
    g.fillStyle = "rgba(0,0,0,0.1)"; for (let i = 0; i < 40; i++) g.fillRect(x + 3 + hh(i + r * 50 + c) * 120, y + 3 + hh(i * 3 + r + c) * 56, 3, 3);
  }
}, [1, 1]));
export const sujeira = () => memo("sujeira", () => canvasTex(256, 128, (g) => {
  const gr = g.createLinearGradient(0, 128, 0, 0); gr.addColorStop(0, "rgba(60,45,30,0.55)"); gr.addColorStop(0.45, "rgba(60,45,30,0.18)"); gr.addColorStop(1, "rgba(60,45,30,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 128);
  for (let i = 0; i < 26; i++) { g.fillStyle = `rgba(50,40,30,${0.08 + hh(i) * 0.15})`; const x = hh(i + 2) * 256; g.fillRect(x, 128 - hh(i + 5) * 90, 2 + hh(i) * 5, 128); }
}));
const TAGS = ["RK", "ZN 13", "LOKO", "PAZ", "TMJ", "VILA", "FÉ", "KAOS", "JP"];
export const pichacao = (n: number) => memo(`pich${n}`, () => canvasTex(512, 256, (g) => {
  for (let k = 0; k < 2; k++) {
    const t = TAGS[(n * 3 + k * 5) % TAGS.length], col = ["#141414", "#1d3fa8", "#a81d2a", "#141414"][(n + k) % 4];
    g.save(); g.translate(40 + k * 210 + hh(n + k) * 40, 150 + k * 30); g.rotate(-0.12 + hh(n * 5 + k) * 0.2); g.transform(1, 0, -0.25, 1, 0, 0);
    g.font = `bold ${k ? 70 : 110}px Impact, Arial Black`; g.lineWidth = 7; g.strokeStyle = col; g.lineJoin = "round"; g.strokeText(t, 0, 0);
    if (n % 2 === 0 && k === 0) { g.fillStyle = ["#f2c230", "#5ff0a0", "#ff7aa8"][n % 3]; g.fillText(t, 0, 0); }
    g.fillStyle = col; for (let i = 0; i < 6; i++) g.fillRect(hh(n + i) * 200, 4, 3, 10 + hh(i + n) * 40);
    g.restore();
  }
}));
export const placa = (text: string, bg: string, fg = "#fbf8ef", font = "Impact, Arial Black", w = 1024, h = 220) => memo(`placa${text}${bg}${fg}${w}`, () => canvasTex(w, h, (g) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = "rgba(0,0,0,0.6)"; g.lineWidth = 12; g.strokeRect(6, 6, w - 12, h - 12);
  const lines = text.split("/"); const fs = Math.min(h * 0.72 / lines.length, (w * 1.6) / Math.max(...lines.map((l) => l.length)));
  g.fillStyle = fg; g.strokeStyle = "#1b1420"; g.lineWidth = fs * 0.1; g.font = `bold ${fs}px ${font}`; g.textAlign = "center"; g.textBaseline = "middle";
  lines.forEach((l, i) => { const y = h / 2 + (i - (lines.length - 1) / 2) * fs * 1.05; if (fg !== "#1b1420") g.strokeText(l, w / 2, y); g.fillText(l, w / 2, y); });
}));
/** placa de rua azul (dos dois lados) */
export const placaRua = (nome: string) => placa(nome, "#1f4fa0", "#ffffff", "Arial", 1024, 200);
export const toldo = (cor: string) => memo(`toldo${cor}`, () => canvasTex(256, 64, (g) => { for (let x = 0; x < 256; x += 32) { g.fillStyle = (x / 32) % 2 ? "#f4f1ea" : cor; g.fillRect(x, 0, 32, 64); } }));
export const interiorLoja = (kind: string) => memo(`int${kind}`, () => canvasTex(512, 320, (g) => {
  g.fillStyle = "#4a3a32"; g.fillRect(0, 0, 512, 320);
  g.fillStyle = "#6b5444"; for (const y of [70, 150, 230]) g.fillRect(20, y, 472, 12);
  const cols = kind === "padaria" ? ["#e8b968", "#d99a4a", "#f3d6a0"] : kind === "acai" ? ["#5a2a6c", "#8a4a9c", "#f4f1ea"] : kind === "barbearia" ? ["#c9ced6", "#3f7fbf", "#f4f1ea"] : kind === "costura" ? ["#e89aa8", "#7fc8f8", "#f3d36b"] : kind === "bar" ? ["#3f8a3a", "#c8902a", "#7a2a1a"] : ["#2a2e36", "#5ff0ff", "#3a3f4a"];
  for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { g.fillStyle = cols[(i + r) % 3]; g.beginPath(); if (kind === "bar") g.roundRect(34 + i * 52, 22 + r * 80, 22, 46, 6); else g.roundRect(30 + i * 52, 30 + r * 80, 40, 38, 8); g.fill(); }
  if (kind === "barbearia") { g.fillStyle = "#cfe6ff"; g.fillRect(140, 20, 230, 120); }
  if (kind === "bar") { g.fillStyle = "#c8202a"; g.fillRect(320, 200, 150, 110); g.fillStyle = "#fff"; g.font = "bold 30px Arial"; g.fillText("GELADA", 335, 265); }
}));
export const alambrado = () => memo("alambrado", () => canvasTex(128, 128, (g) => {
  g.strokeStyle = "rgba(170,175,180,0.95)"; g.lineWidth = 3;
  for (let i = -128; i < 256; i += 16) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 128, 128); g.stroke(); g.beginPath(); g.moveTo(i + 128, 0); g.lineTo(i, 128); g.stroke(); }
}, [1, 1]));
export const tapete = () => memo("tapete", () => canvasTex(256, 384, (g) => {
  g.fillStyle = "#8a2a3a"; g.fillRect(0, 0, 256, 384);
  for (let y = 0; y < 384; y += 48) { g.fillStyle = "#e8c45a"; g.fillRect(0, y, 256, 10); g.fillStyle = "#2a4a8a"; g.fillRect(0, y + 18, 256, 14); }
  g.fillStyle = "rgba(255,255,255,0.08)"; for (let i = 0; i < 900; i++) g.fillRect(hh(i) * 256, hh(i + 1) * 384, 2, 2);
}));
/** casinha do morro (vista de longe): parede clara com duas janelas e porta; a cor vem de cada instância */
export const casinhaTex = () => memo("casinha", () => canvasTex(128, 128, (g) => {
  g.fillStyle = "#f2f0ea"; g.fillRect(0, 0, 128, 128);
  g.fillStyle = "rgba(0,0,0,0.12)"; g.fillRect(0, 110, 128, 18);
  g.fillStyle = "#33465c"; g.fillRect(14, 38, 30, 28); g.fillRect(84, 38, 30, 28); g.fillStyle = "#6b4a3a"; g.fillRect(54, 64, 22, 52);
  g.fillStyle = "#eae8e0"; g.fillRect(12, 66, 34, 4); g.fillRect(82, 66, 34, 4);
}));

// ---------------- o quarto e o esconderijo do Ivou ----------------
export const posterCurva = () => memo("posterCurva", () => canvasTex(400, 560, (g) => {
  g.fillStyle = "#0f1a2a"; g.fillRect(0, 0, 400, 560);
  g.strokeStyle = "#ffd400"; g.lineWidth = 18; g.lineCap = "round"; g.beginPath(); g.moveTo(50, 420); g.bezierCurveTo(150, 420, 180, 140, 350, 120); g.stroke();
  g.fillStyle = "#5ff0e0"; g.font = "bold 54px Impact"; g.textAlign = "center"; g.fillText("VOCÊ VÊ", 200, 490); g.fillText("A CURVA?", 200, 545);
}));
export const posterPlaneta = () => memo("posterPlaneta", () => canvasTex(400, 560, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 560); gr.addColorStop(0, "#1a1040"); gr.addColorStop(1, "#3a1a5a"); g.fillStyle = gr; g.fillRect(0, 0, 400, 560);
  g.fillStyle = "rgba(255,255,255,0.8)"; for (let i = 0; i < 80; i++) g.fillRect(hh(i) * 400, hh(i + 2) * 560, 2, 2);
  g.fillStyle = "#e98a5a"; g.beginPath(); g.arc(200, 250, 120, 0, 7); g.fill(); g.strokeStyle = "#f3d36b"; g.lineWidth = 10; g.beginPath(); g.ellipse(200, 250, 190, 40, -0.3, 0, 7); g.stroke();
  g.fillStyle = "#fff"; g.font = "bold 44px Impact"; g.textAlign = "center"; g.fillText("O UNIVERSO", 200, 470); g.fillText("É GRANDE", 200, 520);
}));
export const calendario = () => memo("calendario", () => canvasTex(300, 400, (g) => {
  g.fillStyle = "#fbf8ef"; g.fillRect(0, 0, 300, 400); g.fillStyle = "#c0262e"; g.fillRect(0, 0, 300, 160);
  g.fillStyle = "#fff"; g.font = "bold 40px Arial"; g.textAlign = "center"; g.fillText("DEZEMBRO", 150, 70); g.font = "24px Arial"; g.fillText("Mercadinho Bom Preço", 150, 120);
  g.fillStyle = "#1b1420"; g.font = "20px Arial"; for (let i = 0; i < 31; i++) g.fillText(String(i + 1), 30 + (i % 7) * 40, 200 + Math.floor(i / 7) * 40);
}));
/** as 6 telas do esconderijo */
export const telaTex = (n: number) => memo(`tela${n}`, () => canvasTex(512, 320, (g) => {
  g.fillStyle = "#06101a"; g.fillRect(0, 0, 512, 320);
  const head = (t: string, c = "#5ff0e0") => { g.fillStyle = c; g.font = "bold 26px Consolas, monospace"; g.fillText(t, 14, 30); };
  if (n === 0 || n === 4) { // câmeras escondidas
    const gr = g.createLinearGradient(0, 0, 0, 320); gr.addColorStop(0, "#5a6a7a"); gr.addColorStop(1, "#2a3038"); g.fillStyle = gr; g.fillRect(0, 0, 512, 320);
    if (n === 0) { // a rua vista do poste: casas, a lan, a calçada
      const cols = ["#f3d36b", "#8a4a9c", "#3f7fbf", "#e89aa8", "#5aa36b", "#e7d3a8", "#f2a48e"];
      cols.forEach((c, i) => { g.fillStyle = c; g.fillRect(i * 74, 90 + (i % 2) * 20, 72, 150); g.fillStyle = "#2a3448"; g.fillRect(i * 74 + 20, 140, 30, 40); });
      g.fillStyle = "#3a3c42"; g.fillRect(0, 250, 512, 70); g.fillStyle = "#9a978e"; g.fillRect(0, 236, 512, 16);
    } else { // a janela da sala vazia, lá em cima
      g.fillStyle = "#b9b2a6"; g.fillRect(60, 30, 400, 290); g.fillStyle = "#33465c"; g.fillRect(170, 90, 170, 130); g.fillStyle = "#ffd400"; g.fillRect(185, 170, 70, 40);
    }
    g.filter = "none"; g.fillStyle = "rgba(255,255,255,0.05)"; for (let y = 0; y < 320; y += 4) g.fillRect(0, y, 512, 1);
    g.fillStyle = "#ff3b3b"; g.beginPath(); g.arc(470, 26, 9, 0, 7); g.fill(); g.fillStyle = "#fff"; g.font = "bold 20px Consolas, monospace"; g.fillText(n === 0 ? "CAM 01  RUA" : "CAM 02  PRÉDIO", 14, 30); g.fillText("REC 23:14:07", 330, 306);
  } else if (n === 1) { // mapa do bairro
    head("MAPA  BAIRRO"); g.strokeStyle = "#2a4a6a"; g.lineWidth = 10; for (const y of [110, 200, 280]) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); } for (const x of [120, 400]) { g.beginPath(); g.moveTo(x, 40); g.lineTo(x, 320); g.stroke(); }
    [[250, 180, "#ffd400", "CASA"], [215, 180, "#5ff0e0", "LAN"], [255, 220, "#ff5a5a", "SALA"], [470, 60, "#ff5a5a", "CENTRO"]].forEach(([x, y, c, t]) => { g.fillStyle = c as string; g.beginPath(); g.arc(x as number, y as number, 8, 0, 7); g.fill(); g.font = "bold 16px Consolas"; g.fillText(t as string, (x as number) - 20, (y as number) - 14); });
  } else if (n === 2) { // código
    head("> curva_srv  --admin"); g.font = "17px Consolas, monospace";
    for (let i = 0; i < 13; i++) { g.fillStyle = hh(i) > 0.7 ? "#ffd400" : "#5ff0a0"; g.fillText(["if (acesso.novo) alerta();", "cofre.saldo = 12430;", "for (c of celulares) sync(c);", "log: login IVOU ok", "senha: ••••••", "ip 177.43.x.x  centro", "rota: lan -> casa -> ?", "hash 9f2c..e1", "ok"][i % 9], 14, 60 + i * 20); }
  } else if (n === 3) { // gráfico da Curva
    head("CURVA  COFRE", "#ffd400"); g.strokeStyle = "#1c3a4a"; g.lineWidth = 1; for (let y = 60; y < 320; y += 40) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); }
    g.strokeStyle = "#ffd400"; g.lineWidth = 6; g.beginPath(); g.moveTo(20, 290); for (let x = 20; x < 500; x += 20) g.lineTo(x, 290 - Math.pow((x - 20) / 480, 2.2) * 210 - hh(x) * 14); g.stroke();
    g.fillStyle = "#fff"; g.font = "bold 40px Impact"; g.fillText("12.430", 330, 90);
  } else { // a torre do centro
    head("CENTRO  ACESSOS", "#ff7a6a"); g.fillStyle = "#2a3a5a"; g.fillRect(200, 60, 110, 260); g.fillStyle = "#ff7a6a"; g.fillRect(200, 140, 110, 22);
    g.fillStyle = "#fff"; g.font = "bold 22px Consolas"; g.fillText("ADMIN: 2 acessos", 14, 300); g.font = "bold 90px Impact"; g.fillStyle = "#ff7a6a"; g.fillText("?", 380, 200);
  }
}));
/** mapa do bairro na cortiça do esconderijo: ruas, casas, alfinetes e barbante */
export const mapaCortica = () => memo("mapaCortica", () => canvasTex(1600, 860, (g) => {
  g.fillStyle = "#c4b49a"; g.fillRect(0, 0, 1600, 860);
  g.fillStyle = "rgba(90,60,30,0.18)"; for (let i = 0; i < 1500; i++) g.fillRect(hh(i) * 1600, hh(i + 9) * 860, 3, 3);
  g.save(); g.translate(60, 60); g.fillStyle = "#f4f0e4"; g.fillRect(0, 0, 900, 740); g.strokeStyle = "rgba(0,0,0,0.3)"; g.strokeRect(0, 0, 900, 740);
  g.fillStyle = "#9aa0a8"; g.fillRect(0, 350, 900, 50); g.fillRect(0, 120, 900, 34); g.fillRect(0, 600, 900, 34); g.fillRect(170, 0, 40, 740); g.fillRect(720, 0, 40, 740);
  g.fillStyle = "#1b1420"; g.font = "bold 22px Arial"; g.fillText("RUA DA ESPERANÇA", 330, 383); g.fillText("RUA DE TRÁS", 380, 143); g.fillText("RUA DE CIMA", 380, 623);
  const cols = ["#f3d36b", "#8a4a9c", "#3f7fbf", "#e89aa8", "#5aa36b", "#e7d3a8", "#f2a48e"];
  for (let i = 0; i < 14; i++) { g.fillStyle = cols[i % 7]; g.fillRect(220 + i * 35, 300, 32, 48); g.fillRect(220 + i * 35, 402, 32, 48); }
  g.restore();
  const pin = (x: number, y: number, c: string, t: string) => { g.fillStyle = "#fbf8ef"; g.fillRect(x - 70, y - 90, 140, 50); g.fillStyle = "#1b1420"; g.font = "bold 24px Arial"; g.textAlign = "center"; g.fillText(t, x, y - 56); g.textAlign = "left"; g.fillStyle = c; g.beginPath(); g.arc(x, y, 12, 0, 7); g.fill(); };
  const P: [number, number, string, string][] = [[560, 390, "#5ff0e0", "LAN"], [640, 390, "#ffd400", "CASA"], [660, 490, "#ff4040", "SALA"], [700, 360, "#ff9a2a", "D. CIDA"]];
  g.strokeStyle = "#c0262e"; g.lineWidth = 4; g.beginPath(); g.moveTo(640, 390); g.lineTo(660, 490); g.lineTo(1300, 180); g.moveTo(700, 360); g.lineTo(1300, 560); g.stroke();
  P.forEach((p) => pin(...p));
  // fotos à direita: a janela, a Nara, a torre do vereador
  ([[1300, 180, "TORRE"], [1300, 560, "NARA?"], [1120, 360, "ESPIÃO"]] as [number, number, string][]).forEach(([x, y, t], i) => {
    g.save(); g.translate(x, y); g.rotate((hh(i) - 0.5) * 0.15); g.fillStyle = "#fbf8ef"; g.fillRect(-110, -130, 220, 260);
    g.fillStyle = ["#3a4a6a", "#2a9d8f", "#5a5a6a"][i]; g.fillRect(-95, -115, 190, 190);
    g.fillStyle = "#fff"; if (i === 0) { g.fillStyle = "#9ab0c8"; g.fillRect(-35, -100, 70, 170); } else { g.beginPath(); g.arc(0, -40, 40, 0, 7); g.fill(); g.fillRect(-55, 5, 110, 70); }
    g.fillStyle = "#1b1420"; g.font = "bold 30px Arial"; g.textAlign = "center"; g.fillText(t, 0, 115); g.restore();
    g.fillStyle = "#d8463a"; g.beginPath(); g.arc(x, y - 120, 11, 0, 7); g.fill();
  });
  g.fillStyle = "#fff59a"; for (let i = 0; i < 5; i++) { g.save(); g.translate(1050 + i * 100, 760); g.rotate((hh(i + 4) - 0.5) * 0.2); g.fillRect(-40, -40, 80, 80); g.fillStyle = "#1b1420"; g.font = "18px Arial"; g.fillText(["senha?", "quem?", "2 admin", "cofre", "ano de"][i], -32, 0); g.fillStyle = "#fff59a"; g.restore(); }
}));
export const quadroBranco = () => memo("quadroBranco", () => canvasTex(800, 480, (g) => {
  g.fillStyle = "#f6f7f4"; g.fillRect(0, 0, 800, 480); g.strokeStyle = "#9aa0a8"; g.lineWidth = 16; g.strokeRect(0, 0, 800, 480);
  g.strokeStyle = "#e0a400"; g.lineWidth = 9; g.lineCap = "round"; g.beginPath(); g.moveTo(60, 380); g.bezierCurveTo(200, 380, 260, 120, 420, 100); g.stroke();
  g.fillStyle = "#1b3a8a"; g.font = "bold 40px Comic Sans MS, Arial"; g.fillText("1 REAL = 1 CURVA", 360, 220); g.fillText("COFRE → CELULAR", 360, 290);
  g.fillStyle = "#c0262e"; g.fillText("QUEM É O 2º ADMIN?", 300, 400);
  g.strokeStyle = "#c0262e"; g.lineWidth = 5; g.beginPath(); g.moveTo(560, 330); g.lineTo(600, 360); g.stroke();
}));
export const noBreak = () => placa("NO-BREAK/2 kVA", "#22262e", "#5ff0a0", "Consolas, monospace", 300, 160);
export const anuncioCurva = () => memo("anuncioCurva", () => canvasTex(512, 700, (g) => {
  g.fillStyle = "#2a9d8f"; g.fillRect(0, 0, 512, 700); g.strokeStyle = "#ffd400"; g.lineWidth = 26; g.lineCap = "round";
  g.beginPath(); g.moveTo(70, 420); g.bezierCurveTo(200, 420, 240, 160, 440, 140); g.stroke();
  g.fillStyle = "#fff"; g.font = "bold 92px Impact"; g.textAlign = "center"; g.fillText("BAIXE A", 256, 540); g.fillText("CURVA", 256, 640);
}));
/** fachada de torre do centro: 4 janelas de 1,5 m por 4 andares de 3 m (6 x 12 m por volta), algumas acesas ou com persiana */
export const torreTex = (seed: number) => memo(`torre${seed}`, () => canvasTex(512, 1024, (g) => {
  const base = ["#5b6070", "#4a4f63", "#6a6a74", "#3f4a5c"][seed % 4];
  g.fillStyle = base; g.fillRect(0, 0, 512, 1024);
  for (let f = 0; f < 4; f++) for (let c = 0; c < 4; c++) {
    const x = c * 128, y = f * 256, k = hh(seed * 131 + f * 7 + c);
    g.fillStyle = "#b9bdc6"; g.fillRect(x, y + 186, 128, 70); // faixa de concreto entre andares
    const gr = g.createLinearGradient(x, y, x + 128, y + 186); gr.addColorStop(0, k > 0.7 ? "#e8d8a8" : "#8fb6d8"); gr.addColorStop(1, k > 0.7 ? "#c8a868" : "#3a5878");
    g.fillStyle = gr; g.fillRect(x + 8, y + 10, 112, 172);
    if (k < 0.25) { g.fillStyle = "rgba(230,225,210,0.85)"; for (let yy = y + 14; yy < y + 176; yy += 10) g.fillRect(x + 8, yy, 112, 6); }
    g.fillStyle = "rgba(255,255,255,0.25)"; g.beginPath(); g.moveTo(x + 14, y + 180); g.lineTo(x + 40, y + 180); g.lineTo(x + 118, y + 40); g.lineTo(x + 100, y + 20); g.fill();
    g.fillStyle = "#2a2e36"; g.fillRect(x + 62, y + 10, 4, 172); g.fillRect(x, y, 8, 256); g.fillRect(x + 120, y, 8, 256);
  }
}, [1, 1]));
