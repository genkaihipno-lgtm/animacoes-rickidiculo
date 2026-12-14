// CADERNO DO IVOU e as outras partes em 2D puro (parte 6). Folha de 1080 x 1920; a demonstração fica entre y 190 e 1010, a legenda embaixo dela.
import { pose } from "../../bonecos/movimento";
import { BARBEIRO, COSTUREIRA, DONA, IVOU, IVOU_P, NARA, PADEIRO } from "../ivou5/cast";
import { G, H, P2, TAU, V, W, aviso, bola, bon2, clamp, curva, degrade, face, hash, lerp, luz, pulo, sm, texto, trilha, u01 } from "./nucleo";

export const TEAL = "#0f8f80", TINTA = "#1b1830", VERM = "#d8432f", OURO = "#e8a615";
const NS = "http://www.w3.org/2000/svg", comp = new Map<string, number>();
const tam = (d: string) => { let L = comp.get(d); if (L === undefined) { const p = document.createElementNS(NS, "path"); p.setAttribute("d", d); L = p.getTotalLength(); comp.set(d, L); } return L; };
/** o traço se desenha sozinho: u 0..1 */
export const risca = (g: G, d: string, u: number, w = 9, c = TEAL, cheio?: string) => {
  if (u <= 0) return; const P = new Path2D(d), L = tam(d);
  if (cheio && u > 0.75) { g.save(); g.globalAlpha *= (u - 0.75) * 4; g.fillStyle = cheio; g.fill(P); g.restore(); }
  g.save(); g.lineCap = g.lineJoin = "round"; g.strokeStyle = c; g.lineWidth = w; if (u < 1) g.setLineDash([Math.max(0.01, L * u), L + 60]); g.stroke(P); g.restore();
};
const no = (g: G, x: number, y: number, s: number, f: () => void, r = 0) => { g.save(); g.translate(x, y); g.rotate(r); g.scale(s, s); f(); g.restore(); };
const nota = (g: G, s: string, x: number, y: number, u: number, t = 52, c = TINTA, ali: CanvasTextAlign = "center") => {
  if (u <= 0) return; g.save(); g.font = `${t}px Impact, sans-serif`; g.textAlign = "left"; g.fillStyle = c;
  const w = g.measureText(s).width, n = Math.ceil(s.length * clamp(u, 0, 1)); g.fillText(s.slice(0, n), ali === "center" ? x - w / 2 : ali === "right" ? x - w : x, y); g.restore();
};
const seta = (g: G, a: P2, b: P2, u: number, c = VERM, w = 9) => {
  if (u <= 0) return; const x = lerp(a[0], b[0], u), y = lerp(a[1], b[1], u), an = Math.atan2(b[1] - a[1], b[0] - a[0]);
  trilha(g, [a, [x, y]], w, c); trilha(g, [[x - 28 * Math.cos(an - 0.5), y - 28 * Math.sin(an - 0.5)], [x, y], [x - 28 * Math.cos(an + 0.5), y - 28 * Math.sin(an + 0.5)]], w, c);
};
const engrenagem = (g: G, x: number, y: number, r: number, a: number, c: string) => {
  g.save(); g.translate(x, y); g.rotate(a); g.strokeStyle = c; g.lineWidth = 7; g.beginPath();
  for (let i = 0; i <= 60; i++) { const k = (i / 60) * TAU, R = r * (Math.floor((i / 60) * 20) % 2 ? 1 : 0.8); g.lineTo(Math.cos(k) * R, Math.sin(k) * R); }
  g.stroke(); g.beginPath(); g.arc(0, 0, r * 0.32, 0, 7); g.stroke(); g.restore();
};
/** a folha quadriculada abre com uma virada de página */
export const folha = (g: G, t: number, tit: string, pinta: () => void) => {
  g.save(); g.fillStyle = "#3b2a22"; g.fillRect(0, 0, W, H);
  const e = pulo(u01(0, 0.4, t)), z = (1.015 + 0.006 * t) * lerp(0.86, 1, e);
  g.translate(W / 2, H * 0.42); g.rotate(-0.012 + (1 - e) * 0.16 + Math.sin(t * 0.8) * 0.003); g.scale(z, z); g.translate(-W / 2, -H * 0.42);
  g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 40; g.fillStyle = "#fbf6e6"; g.fillRect(26, 60, 1028, 1950); g.shadowColor = "transparent";
  g.strokeStyle = "rgba(60,130,170,0.17)"; g.lineWidth = 2; g.beginPath(); for (let x = 73; x < 1054; x += 47) { g.moveTo(x, 60); g.lineTo(x, 2010); } for (let y = 107; y < 2010; y += 47) { g.moveTo(26, y); g.lineTo(1054, y); } g.stroke();
  for (let i = 0; i < 17; i++) { const x = 70 + i * 59; bola(g, x, 96, 13, "#3b2a22"); g.strokeStyle = "#b9c0cc"; g.lineWidth = 9; g.beginPath(); g.ellipse(x, 66, 11, 38, 0, 0.5, 5.7); g.stroke(); }
  engrenagem(g, 946, 210, 48, t * 0.9, "rgba(15,143,128,0.4)"); engrenagem(g, 1006, 278, 32, -t * 1.35 + 0.2, "rgba(15,143,128,0.4)");
  nota(g, tit, 84, 206, u01(0.15, 0.7, t), 50, "rgba(15,143,128,0.95)", "left"); pinta(); g.restore();
};

// ---- 54% ------------------------------------------------------------------------------------------------------------------------------
export const cemPessoas = (g: G, T: number, de: number) => {
  const t = T - de, n = Math.round(54 * sm(V(18.9), V(20.2), T));
  folha(g, t, "QUEM ACERTA A MENTIRA?", () => {
    for (let i = 0; i < 100; i++) {
      const c = i % 10, l = Math.floor(i / 10), x = 198 + c * 76, y = 318 + l * 58, e = pulo(u01(0.1 + i * 0.006, 0.4 + i * 0.006, t)), on = i < n, b = on ? 1 + 0.25 * Math.exp(-(n - i) * 0.5) : 1; if (e <= 0) continue;
      no(g, x, y, e * b * 0.94, () => { bola(g, 0, 0, 25, on ? "#ffd24a" : "#cfd3da", TINTA, 4); bola(g, -8, -5, 3.4, TINTA); bola(g, 8, -5, 3.4, TINTA); g.strokeStyle = TINTA; g.lineWidth = 4; g.beginPath(); if (on) g.arc(0, 4, 10, 0.3, 2.84); else g.arc(0, 17, 9, 3.9, 5.5); g.stroke(); });
    }
    if (T > V(18.7)) { texto(g, `${n}%`, 366, 1000, 112, "#ffd24a", { esc: 1 + 0.12 * Math.exp(-Math.max(0, T - V(20.2)) * 6) * (T > V(20.2) ? 1 : 0) }); nota(g, "ACERTAM", 366, 1044, u01(V(20.2), V(20.5), T), 36); }
    const m = u01(V(20.2), V(20.6), T); if (m > 0) no(g, 760, 950, pulo(m), () => { g.save(); g.scale(Math.cos(T * 7) || 0.01, 1); bola(g, 0, 0, 56, "#aab2c0", TINTA, 7); texto(g, "50%", 0, 17, 44, "#ffffff"); g.restore(); nota(g, "CARA OU COROA", 0, 94, 1, 36); });
  });
};

// ---- 1. tênis lagartixa ---------------------------------------------------------------------------------------------------------------------
const LAG = "M 0 -210 C -46 -206 -58 -150 -40 -118 C -56 -70 -58 20 -36 70 C -26 130 30 190 -26 262 C 40 214 42 140 30 72 C 56 20 54 -70 40 -118 C 58 -150 46 -206 0 -210 Z";
const PATA = (s: number, y: number, r: number) => `M ${s * 40} ${y} C ${s * 90} ${y - 24} ${s * 120} ${y - 10} ${s * 150} ${y + r}`;
const dedos = (g: G, x: number, y: number, u: number, R = 42) => { for (let i = 0; i < 5; i++) { const a = -1.57 + (i - 2) * 0.62, p: P2 = [x + Math.cos(a) * R * u, y + Math.sin(a) * R * u]; trilha(g, [[x, y], p], 8, TEAL); bola(g, ...p, 10 * u, "#bfe9df", TEAL, 5); } };
const lupaPata = (g: G, T: number, a: number) => { // o dedo da lagartixa por perto: pelinhos que se abrem em pelinhos menores e encostam no vidro
  const e = pulo(u01(a - 0.05, a + 0.4, T)); g.save(); g.translate(500, 640); g.scale(e, e); bola(g, 0, 0, 345, "#e6f6f1"); g.save(); g.beginPath(); g.arc(0, 0, 345, 0, 7); g.clip();
  g.fillStyle = "#8fd3c1"; g.beginPath(); g.ellipse(0, -330, 480, 250, 0, 0, 7); g.fill(); g.strokeStyle = TEAL; g.lineWidth = 10; g.stroke(); g.fillStyle = "#b9dcea"; g.fillRect(-400, 226, 800, 200); trilha(g, [[-400, 226], [400, 226]], 8, "#5d93ac");
  const des = sm(a + 0.25, a + 0.6, T); for (let i = 0; i < 27; i++) { const x = -325 + i * 25, y0 = -88 - 0.0012 * x * x, ba = Math.sin(T * 4 + i) * 5; trilha(g, [[x, y0], [x + ba, lerp(y0 + 40, 130, des)]], 9, TEAL); for (const s of [-1, 0, 1]) trilha(g, [[x + ba, lerp(y0 + 38, 128, des)], [x + ba + s * 8, lerp(y0 + 60, 222, des)]], 3.4, TEAL); }
  g.restore(); g.strokeStyle = TINTA; g.lineWidth = 18; g.beginPath(); g.arc(0, 0, 345, 0, 7); g.stroke(); trilha(g, [[252, 252], [390, 390]], 44, TINTA);
  nota(g, "PELINHOS", 0, -190, u01(a + 0.3, a + 0.65, T), 70, "#0b5a50"); nota(g, "VIDRO", 0, 296, u01(a + 0.5, a + 0.75, T), 46, "#2f5d73"); g.restore();
};
const ESCALADOR = { ...IVOU, shirt: "#8f97a6", pants: "#4a5468", hair: "#3a2c22", shoes: "#2b2f3a" };
const escalada = (g: G, T: number, b: number, k: number) => { // a pessoa sobe o vidro com uma placa de pelinhos em cada mão
  const fase = (T - b) * 2.6, pe = Math.floor(fase), q = sm(0.25, 0.9, fase - pe), m = pe % 2 ? 1 : -1, so = (pe + q) * 34, y = 830 - so; g.save(); g.globalAlpha = k;
  g.fillStyle = "rgba(150,205,228,0.55)"; g.fillRect(300, 250, 480, 780); g.strokeStyle = "#5d93ac"; g.lineWidth = 9; g.strokeRect(300, 250, 480, 780); for (const v of [450, 650, 850]) trilha(g, [[300, v], [780, v]], 5, "#5d93ac"); for (let i = 0; i < 3; i++) trilha(g, [[340 + i * 30, 400 + i * 190], [430 + i * 30, 350 + i * 190]], 7, "rgba(255,255,255,0.9)");
  const alto = (s: number) => (s === m ? lerp(40, -40, q) : lerp(-40, 40, q)), my = (s: number) => y - 190 + alto(s);
  for (const s of [-1, 1]) { const x = 540 + s * 96; g.fillStyle = "#f4f1ea"; g.strokeStyle = TINTA; g.lineWidth = 6; g.beginPath(); g.roundRect(x - 42, my(s) - 40, 84, 72, 12); g.fill(); g.stroke(); for (let i = 0; i < 7; i++) trilha(g, [[x - 30 + i * 10, my(s) - 30], [x - 30 + i * 10, my(s) + 22]], 4, TEAL); }
  bon2(g, ESCALADOR, pose("parado", { turn: 2, legL: [16, m < 0 ? 0.5 * q : 0.5 * (1 - q)], legR: [16, m > 0 ? 0.5 * q : 0.5 * (1 - q)], armL: [148 - alto(1) * 0.28, 10], armR: [148 - alto(-1) * 0.28, 10], handL: "open", handR: "open" }), 540, y + 160, 0.5, false);
  g.restore(); seta(g, [232, 800], [232, 520], u01(b + 0.5, b + 0.95, T) * k, VERM, 12); nota(g, "STANFORD, 2014", 540, 316, k > 0.6 ? u01(b + 0.25, b + 0.7, T) : 0, 50, TINTA);
};
export const tenis = (g: G, T: number, de: number) => {
  const t = T - de, a = V(50.9), b = V(52.05), c = V(53.95);
  folha(g, t, T < b ? "A PATA DA LAGARTIXA" : T < c ? "ISSO JÁ FOI FEITO" : "TÊNIS LAGARTIXA", () => {
    if (T < b + 0.1) {
      const z = sm(a - 0.25, a + 0.35, T); g.save(); g.globalAlpha = 1 - sm(b - 0.1, b + 0.1, T);
      no(g, lerp(540, 1120, z), lerp(640, 900, z), lerp(1.35, 2.7, z), () => { risca(g, LAG, u01(0.1, 0.75, t), 8, TEAL, "rgba(120,210,180,0.35)"); for (const [s, y, r] of [[-1, -84, -70], [1, -84, -30], [-1, 46, 70], [1, 46, 40]] as const) { risca(g, PATA(s, y, r), u01(0.45, 0.9, t), 14, TEAL); dedos(g, s * 150, y + r, pulo(u01(0.75, 1.05, t))); } bola(g, -22, -170, 9, TINTA); bola(g, 22, -170, 9, TINTA); }, 0.22 + Math.sin(t * 5) * 0.03);
      if (z > 0) lupaPata(g, T, a); g.restore();
    }
    if (T > b && T < c + 0.1) escalada(g, T, b, sm(b, b + 0.2, T) * (1 - sm(c - 0.1, c + 0.1, T)));
    if (T > c) {
      const m = T - c; g.save(); g.globalAlpha = sm(0, 0.2, m);
      no(g, 520, 590, 1.6, () => {
        const sola = curva(m, [[0, 130], [0.75, 130], [1.15, 0]]); risca(g, "M -250 -118 C -240 -60 -262 20 -250 78 L 244 78 C 268 30 214 0 150 -8 C 86 -18 40 -66 2 -120 C -70 -100 -180 -96 -250 -118 Z", u01(0.05, 0.75, m), 10, TINTA, "#2a4fa8"); if (m > 0.45) risca(g, "M -20 -72 L 44 -104 M 10 -42 L 78 -70 M 46 -18 L 116 -42", u01(0.45, 0.8, m), 9, "#f4f1ea");
        g.save(); g.translate(0, sola); g.globalAlpha *= u01(0.5, 0.7, m); g.fillStyle = "#bfe9df"; g.strokeStyle = TEAL; g.lineWidth = 8; g.beginPath(); g.roundRect(-256, 80, 506, 34, 14); g.fill(); g.stroke(); for (let i = 0; i < 40; i++) trilha(g, [[-244 + i * 12.4, 116], [-250 + i * 12.4 + Math.sin(T * 9 + i) * 3, 150]], 4, TEAL); g.restore();
        if (m > 1.15) luz(g, 0, 120, 320, "#5ff0e0", 0.5 * Math.exp(-(m - 1.15) * 3));
      }, Math.sin(m * 3) * 0.02); nota(g, "SOLA DE PELINHOS", 520, 950, u01(1.1, 1.6, m), 62, TEAL); g.restore();
    }
  });
};

/** por dentro da sola: a poeira gruda no pelinho e ele solta da parede (câmera lenta) */
export const poeiraSola = (g: G, T: number, de: number, ate: number) => {
  const t = T - de, u = t / (ate - de); degrade(g, ["#4b3626", "#8a6a48"]); g.save(); g.translate(W / 2, 620); g.scale(1.06 + u * 0.16, 1.06 + u * 0.16); g.rotate(-0.05); g.translate(-W / 2, -620);
  g.fillStyle = "#1e3c7e"; g.fillRect(-100, 60, 1300, 260); g.fillStyle = "#bfe9df"; g.strokeStyle = TINTA; g.lineWidth = 12; g.beginPath(); g.roundRect(-60, 290, 1200, 76, 30); g.fill(); g.stroke(); g.fillStyle = "#b9946a"; g.fillRect(-100, 905, 1300, 1300); trilha(g, [[-100, 905], [1180, 905]], 14, TINTA);
  for (let i = 0; i < 90; i++) bola(g, hash(i) * 1200 - 40, 930 + hash(i + 70) * 700, 10 + hash(i + 9) * 22, i % 2 ? "#a37c52" : "#cbab80");
  for (let i = 0; i < 19; i++) {
    const x = 24 + i * 58, q = 0.16 + 0.62 * hash(i * 3 + 1), so = sm(q, q + 0.14, u), y1 = lerp(892, 700, so), tre = (1 - so) * Math.sin(T * 40 + i) * 4 * sm(q - 0.16, q, u), b = so * 46 * Math.sin(i * 2.1 + T * 5), chega = sm(q - 0.22, q - 0.02, u);
    g.lineCap = "round"; for (const [c, w] of [[TINTA, 27], [so > 0.5 ? "#8aa39b" : "#39b8a6", 16]] as [string, number][]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(x, 366); g.quadraticCurveTo(x + tre, 620, x + b + tre, y1); g.stroke(); }
    for (let k = 0; k < 4; k++) { const a = k * 1.7 + i, R = lerp(190, 17, chega); bola(g, x + b + tre + Math.cos(a) * R, y1 - 10 + Math.sin(a) * R * 0.7, 13 + 5 * hash(i + k), ["#d9b483", "#c49a68", "#e4c79c"][k % 3], TINTA, 4); }
  }
  g.restore(); g.save(); g.globalAlpha = 0.6; for (let i = 0; i < 40; i++) bola(g, (hash(i + 3) * W + t * 50 * (hash(i) - 0.5) + W) % W, 380 + ((hash(i + 50) * 560 + t * 90) % 560), 4 + hash(i) * 8, "#e8cfa4"); g.restore();
};

// ---- 2. lanterna do ontem ----------------------------------------------------------------------------------------------------------------------
const CRISTAL = "M -150 -60 L -70 -170 L 80 -170 L 160 -50 L 90 170 L -80 170 Z";
const feixeLuz = (g: G, x0: number, x1: number, y: number) => { if (x1 - x0 < 2) return; g.save(); g.shadowColor = "#ffb300"; g.shadowBlur = 26; trilha(g, [[x0, y], [x1, y]], 24, OURO); g.restore(); trilha(g, [[x0, y], [x1, y]], 9, "#fff6c8"); };
const cristal = (g: G, T: number, t: number, b: number) => { // o feixe entra, fica preso um minuto e sai
  const e0 = V(63.7), pr = sm(e0, e0 + 0.55, T), sai = sm(b - 0.62, b - 0.1, T), g0 = sm(e0 + 0.4, e0 + 0.6, T) * (1 - sai);
  no(g, 540, 600, 1.5, () => { risca(g, CRISTAL, u01(0.05, 0.6, t), 9, TEAL, "rgba(190,235,245,0.6)"); risca(g, "M -70 -170 L -30 -40 L -150 -60 M -30 -40 L 80 -170 M -30 -40 L 160 -50 M -30 -40 L -80 170 M -30 -40 L 90 170", u01(0.3, 0.8, t), 4, "rgba(15,143,128,0.55)"); });
  if (pr < 1) feixeLuz(g, lerp(60, 520, sm(0.3, 1, pr)), lerp(60, 540, sm(0, 0.8, pr)), 600); if (sai > 0) feixeLuz(g, lerp(540, 800, sm(0.45, 1, sai)), lerp(540, 1010, sai), 600);
  if (g0 > 0) { luz(g, 530, 600, 300, "#ffb300", 0.55 * g0); for (let i = 0; i < 9; i++) { const a = T * (1.4 + i * 0.13) + i * 2.2, R = 34 + 74 * hash(i + 2); no(g, 530 + Math.cos(a) * R, 600 + Math.sin(a * 1.3) * R, 1, () => { trilha(g, [[-22, 0], [22, 0]], 13, OURO); trilha(g, [[-18, 0], [18, 0]], 5, "#fff6c8"); }, a); } }
  const r = u01(V(64.6), b - 0.55, T); if (r > 0) no(g, 830, 380, pulo(u01(V(64.6), V(65), T)), () => { bola(g, 0, 0, 80, "#ffffff", TINTA, 10); g.fillStyle = "rgba(232,166,21,0.65)"; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, 70, -1.57, -1.57 + TAU * r); g.fill(); trilha(g, [[0, 0], [Math.sin(TAU * r) * 58, -Math.cos(TAU * r) * 58]], 9, VERM); bola(g, 0, 0, 9, TINTA); g.fillStyle = TINTA; g.fillRect(-14, -108, 28, 22); });
  nota(g, "1 MINUTO", 830, 520, u01(V(65.2), V(65.6), T), 46, VERM); nota(g, "DARMSTADT, 2013", 540, 960, u01(0.6, 1.1, t), 48, TINTA);
};
const vidroMel = (g: G, T: number, b: number, c: number) => { // janela -> o vidro por dentro, com a luz presa feito inseto no mel; a lanterna solta
  const m = T - b, z = sm(0.5, 1.1, m), k = sm(0, 0.2, m);
  if (z < 1) { g.save(); g.globalAlpha = k * (1 - z); no(g, 540, 600, lerp(1, 2.4, z), () => { g.fillStyle = "#a8d4e6"; g.fillRect(-210, -260, 420, 520); risca(g, "M -220 -270 H 220 V 270 H -220 Z M 0 -270 V 270 M -220 0 H 220", u01(0, 0.5, m), 26, "#9a6a3c"); trilha(g, [[-170, -120], [-90, -210]], 10, "#ffffff"); trilha(g, [[50, 170], [150, 60]], 10, "#ffffff"); }); g.restore(); }
  if (z <= 0) return; g.save(); g.globalAlpha = k * z; g.beginPath(); g.roundRect(110, 270, 860, 640, 34); const q = g.createLinearGradient(110, 270, 970, 910); q.addColorStop(0, "#f3c45c"); q.addColorStop(0.5, "#f0b23e"); q.addColorStop(1, "#d98f24"); g.fillStyle = q; g.fill(); g.save(); g.clip(); const le = sm(c + 0.1, c + 0.9, T);
  for (let i = 0; i < 17; i++) { const d = i % 3, x = 175 + hash(i + 11) * 730, y = 335 + (i / 17) * 510, w = T * (0.8 + hash(i)) + i, h = hash(i + 4), sol = le > 0 ? sm(0.1 + 0.5 * h, 0.4 + 0.6 * h, le) : 0, tr = (1 - sol) * 7; no(g, x + Math.sin(w * 2) * tr - sol * 900, y + Math.cos(w * 1.7) * tr, 1, () => { if (sol < 0.1) { g.strokeStyle = "rgba(255,255,255,0.35)"; g.lineWidth = 5; g.beginPath(); g.ellipse(0, 0, 56, 30, 0, 0, 7); g.stroke(); } trilha(g, [[-36, 0], [36, 0]], 19, ["#fff3b0", "#9fe8ff", "#ffd0e6"][d]); trilha(g, [[-32, 0], [32, 0]], 7, "#ffffff"); }, (1 - sol) * 0.5 * Math.sin(i * 3)); }
  g.restore(); g.strokeStyle = TINTA; g.lineWidth = 14; g.beginPath(); g.roundRect(110, 270, 860, 640, 34); g.stroke(); nota(g, "A LUZ DE ONTEM, PRESA", 540, 976, u01(1.0, 1.6, m), 54, TINTA);
  const L = sm(c - 0.1, c + 0.25, T); if (L > 0) no(g, lerp(-260, 90, L), 590, 1.15, () => { const x = g.createLinearGradient(60, 0, 780, 0); x.addColorStop(0, "rgba(95,240,224,0.75)"); x.addColorStop(1, "rgba(95,240,224,0)"); g.fillStyle = x; g.beginPath(); g.moveTo(60, -70); g.lineTo(780, -270); g.lineTo(780, 270); g.lineTo(60, 70); g.fill(); g.fillStyle = "#2c3a6e"; g.strokeStyle = TINTA; g.lineWidth = 10; g.beginPath(); g.roundRect(-190, -34, 180, 68, 14); g.fill(); g.stroke(); g.fillStyle = "#5ff0e0"; g.beginPath(); g.moveTo(-10, -44); g.lineTo(56, -78); g.lineTo(56, 78); g.lineTo(-10, 44); g.closePath(); g.fill(); g.stroke(); });
  g.restore();
};
export const lanterna = (g: G, T: number, de: number) => {
  const t = T - de, b = V(66.42), c = V(68.9);
  folha(g, t, T < b ? "LUZ PRESA NUM CRISTAL" : "LANTERNA DO ONTEM", () => { if (T < b + 0.1) { g.save(); g.globalAlpha = 1 - sm(b - 0.1, b + 0.1, T); cristal(g, T, t, b); g.restore(); } if (T > b) vidroMel(g, T, b, c); });
};

/** a pedra que caiu do céu (ilustração de época): riem, e ela cai do lado */
const ANTIGOS = [{ ...IVOU, skin: "#efc19a", hair: "#e9e6de", shirt: "#f4f1ea", jacket: "#6a3b4e", pants: "#4b4030", shoes: "#2a201a" }, { ...IVOU, skin: "#e0ac84", hair: "#cfc7b4", hairStyle: "cachos" as const, shirt: "#f4f1ea", jacket: "#37597a", pants: "#4b4030", shoes: "#2a201a" }];
export const pedraCeu = (g: G, T: number, de: number) => {
  const t = T - de, bate = V(73.2) - de, u = u01(bate - 0.55, bate, t), d = t - bate, tr = d > 0 ? 26 * Math.exp(-d * 6) : 0, ri = d < 0; g.save(); g.translate(Math.sin(t * 80) * tr, Math.cos(t * 71) * tr); degrade(g, ["#f0dcae", "#e0b97a"]);
  for (let i = 0; i < 7; i++) { g.strokeStyle = "rgba(120,80,40,0.16)"; g.lineWidth = 5; g.beginPath(); g.ellipse(160 + i * 150 + t * 8, 340 + (i % 3) * 70, 130, 26, 0, 0, 7); g.stroke(); }
  g.fillStyle = "#b98d54"; g.beginPath(); g.moveTo(-60, 800); g.quadraticCurveTo(300, 690, 640, 790); g.quadraticCurveTo(900, 840, 1140, 750); g.lineTo(1140, 2000); g.lineTo(-60, 2000); g.fill(); no(g, 900, 742, 1, () => { g.fillStyle = "#9c7442"; g.fillRect(-70, -110, 140, 140); g.beginPath(); g.moveTo(-90, -110); g.lineTo(0, -190); g.lineTo(90, -110); g.fill(); }); g.fillStyle = "#a67b45"; g.fillRect(-60, 960, 1200, 1100);
  const s = Math.abs(Math.sin(t * 11)) * 10; ANTIGOS.forEach((L, i) => bon2(g, L, ri ? pose(i ? "rindoBarriga" : "apontando", { turn: i ? -0.2 : 0.3, lift: -s, headTilt: Math.sin(t * 11 + i) * 5, face: face("rindo"), ...(i ? {} : { armR: [132, 8] as [number, number] }) }) : pose("susto", { turn: i ? 0.5 : 0.75, lift: -34 * Math.exp(-d * 4), face: face("choque") }), 250 + i * 270, 1010 + i * 20, 0.64));
  const px = lerp(1240, 830, u), py = lerp(60, 985, u * u * 0.4 + u * 0.6);
  if (u > 0 && u < 1) { g.save(); for (let i = 7; i >= 0; i--) { g.globalAlpha = 0.6 * (1 - i / 8); bola(g, px + i * 24, py - i * 50, 60 - i * 6, i % 2 ? "#ff9a2e" : "#ffd24a"); } g.restore(); }
  if (u > 0) no(g, px, py, 1, () => { g.fillStyle = "#54485a"; g.strokeStyle = TINTA; g.lineWidth = 10; g.beginPath(); for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU, r = 62 + 16 * hash(i + 4); g.lineTo(Math.cos(a) * r, Math.sin(a) * r * 0.85); } g.closePath(); g.fill(); g.stroke(); bola(g, -18, -12, 12, "#3a3140"); bola(g, 22, 12, 9, "#3a3140"); }, u * 3);
  if (d > 0) { g.save(); g.globalAlpha = Math.max(0, 0.8 - d); for (let i = 0; i < 12; i++) { const a = Math.PI + (i / 11) * Math.PI, r = 80 + 260 * (1 - Math.exp(-d * 5)); bola(g, 830 + Math.cos(a) * r, 1000 + Math.sin(a) * r * 0.45, 34 * (1 - Math.min(d, 0.8) * 0.4), "#d9b27a"); } g.restore(); texto(g, "POF!", 800, 760, 130, "#ffd24a", { esc: pulo(d / 0.3), rot: -0.1, alfa: 1 - sm(0.6, 0.8, d) }); }
  g.restore(); g.strokeStyle = "rgba(90,56,24,0.5)"; g.lineWidth = 22; g.strokeRect(11, 11, W - 22, H - 22); aviso(g, T, de + 0.15, de + 3.25, ["ANTES DE 1803"], 215);
};

// ---- a câmera com a senha de fábrica ----------------------------------------------------------------------------------------------------------------
const webcam = (g: G, x: number, y: number, s: number, verm: number, et = 1) => no(g, x, y, s, () => {
  g.strokeStyle = TINTA; g.lineWidth = 14; g.fillStyle = "#3a4152"; g.beginPath(); g.roundRect(-34, 120, 68, 90, 14); g.fill(); g.stroke(); g.beginPath(); g.ellipse(0, 220, 130, 30, 0, 0, 7); g.fill(); g.stroke(); bola(g, 0, 0, 150, "#2b3040", TINTA, 14); bola(g, 0, 0, 96, "#11141f", "#5a6378", 10); bola(g, 0, 0, 58, verm > 0.5 ? "#e2312a" : "#2f9f96"); bola(g, -20, -22, 17, "rgba(255,255,255,0.75)"); if (verm > 0) bola(g, 0, 0, 150, `rgba(255,58,42,${0.16 * verm})`);
  if (et > 0) no(g, 130, 110, pulo(et), () => { g.fillStyle = "#fff6d8"; g.lineWidth = 9; g.beginPath(); g.roundRect(-30, -20, 250, 130, 14); g.fill(); g.stroke(); bola(g, -4, 8, 9, TINTA); g.fillStyle = TINTA; g.textAlign = "center"; g.font = "38px Impact"; g.fillText("SENHA", 100, 28); g.font = "66px Impact"; g.fillStyle = VERM; g.fillText("1234", 100, 92); }, 0.12);
});
export const camera1234 = (g: G, T: number) => {
  const b = V(82.0), z = sm(b - 0.05, b + 1.3, T), s = lerp(1.5, 0.22, z), cx = 480, cy = 560; degrade(g, ["#17203f", "#2b1f4c"]);
  if (z < 0.5) { g.save(); g.globalAlpha = 1 - z * 2; for (let i = 0; i < 34; i++) { const x = hash(i + 2) * 1180 - 50, y = 900 + hash(i + 31) * 620; no(g, x, y, 1.1, () => { g.fillStyle = ["#5a6378", "#7b6a52", "#3f5c57", "#8a5a4a"][i % 4]; g.strokeStyle = TINTA; g.lineWidth = 8; g.beginPath(); if (i % 3) g.roundRect(-90, -50, 180, 110, 12); else g.arc(0, 0, 66, 0, 7); g.fill(); g.stroke(); }, hash(i) * 3); } g.restore(); }
  const n = z > 0 ? 11 : 0; for (let j = -6; j <= n; j++) for (let i = -n; i <= n; i++) { if (!n && (i || j)) continue; const x = cx + i * 520 * s, y = cy + j * 470 * s; if (x < -240 * s - 60 || x > 1180 || y < -150 || y > 2000) continue; const eu = !i && !j; webcam(g, x, y, s, eu ? 0 : sm(V(82.9), V(83.5), T - Math.hypot(i, j) * 0.06 + 0.2), eu ? u01(V(80.4), V(80.75), T) : 1); }
  if (z > 0) { g.save(); g.globalAlpha = 0.88 * z; g.fillStyle = "#1b1c45"; g.fillRect(0, 1040, W, 190); g.restore(); }
};

// ---- a vaquinha ----------------------------------------------------------------------------------------------------------------------------------------
const VIZ = [NARA, DONA, PADEIRO, COSTUREIRA, BARBEIRO];
export const presente = (g: G, x: number, y: number, s: number, r = 0) => no(g, x, y, s, () => { g.fillStyle = "#2c5f86"; g.strokeStyle = TINTA; g.lineWidth = 10; g.beginPath(); g.roundRect(-74, -80, 148, 190, 14); g.fill(); g.stroke(); g.fillStyle = "#e2453c"; g.fillRect(-18, -75, 36, 180); g.fillRect(-69, 0, 138, 32); for (const q of [-1, 1]) { g.beginPath(); g.ellipse(q * 38, -104, 40, 22, q * 0.5, 0, 7); g.fill(); g.stroke(); } }, r);
export const vaquinha = (g: G, T: number, de: number) => {
  const t = T - de, e = pulo(u01(0, 0.45, t)), v = sm(0.7, V(90.2) - de, t); g.save(); g.translate(540, lerp(1700, 575, e)); g.rotate(-0.03 + Math.sin(T * 1.3) * 0.01); g.fillStyle = "#1c2030"; g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 40; g.beginPath(); g.roundRect(-300, -440, 600, 900, 60); g.fill(); g.shadowColor = "transparent"; g.fillStyle = "#fdf8ec"; g.beginPath(); g.roundRect(-272, -408, 544, 836, 40); g.fill(); g.save(); g.clip();
  g.fillStyle = "#2a9d8f"; g.fillRect(-272, -408, 544, 130); g.textAlign = "center"; g.fillStyle = "#fff"; g.font = "66px Impact"; g.fillText("VAQUINHA", 0, -318); g.fillStyle = TINTA; g.font = "56px Impact"; g.fillText("SERVIDOR NOVO", 0, -210); g.fillText("PRO IVOU", 0, -146); g.fillStyle = "#d9d3c2"; g.beginPath(); g.roundRect(-220, -100, 440, 54, 27); g.fill(); g.fillStyle = OURO; g.beginPath(); g.roundRect(-220, -100, Math.max(54, 440 * v), 54, 27); g.fill();
  VIZ.forEach((l, i) => { const a = u01(0.5 + i * 0.27, 0.8 + i * 0.27, t); if (a <= 0) return; no(g, lerp(560, 0, pulo(a)), 20 + i * 78, 1, () => { g.fillStyle = i % 2 ? "#f1ead6" : "#e6f3ee"; g.fillRect(-250, -36, 500, 70); g.save(); g.beginPath(); g.arc(-200, -2, 32, 0, 7); g.fillStyle = "#b9dcea"; g.fill(); g.clip(); bon2(g, l, pose("parado", { face: face("alegria") }), -200, 186, 0.27, false); g.restore(); g.fillStyle = TINTA; g.textAlign = "left"; g.font = "42px Impact"; g.fillText(["Nara", "Dona Cida", "Padeiro", "Costura", "Barbeiro"][i], -150, 14); g.fillStyle = TEAL; g.textAlign = "right"; g.fillText(["R$ 80", "R$ 25", "R$ 60", "R$ 35", "R$ 50"][i], 236, 14); }); });
  g.restore(); g.restore();
  for (let i = 0; i < 14; i++) { const q = t - 0.6 - i * 0.16; if (q < 0 || q > 1.1) continue; no(g, 160 + hash(i + 3) * 760, -60 + 1300 * q * q, 1, () => { g.scale(Math.cos(q * 12 + i) || 0.01, 1); bola(g, 0, 0, 36, "#ffd24a", "#8a5a10", 8); }); }
  const f = u01(V(90.05), V(90.4), T); if (f > 0) presente(g, 850, 300, pulo(f) * 1.15, 0.1 + Math.sin(T * 6) * 0.05);
};

// ---- 3. capa do sumiço --------------------------------------------------------------------------------------------------------------------------------------
/** linha de corrente em volta de um círculo de raio R: y0 = altura dela lá longe, x = distância do centro */
const contorna = (y0: number, R: number, x: number) => { const s = Math.sign(y0) || 1, a = Math.abs(y0); let lo = Math.max(a, Math.abs(x) < R ? Math.sqrt(R * R - x * x) : 0), hi = a + R + 2; for (let i = 0; i < 18; i++) { const y = (lo + hi) / 2, psi = y * (1 - (R * R) / (x * x + y * y)); if (psi < a) lo = y; else hi = y; } return s * ((lo + hi) / 2 + 4); };
const correnteza = (g: G, cx: number, cy: number, R: number, T: number, c1: string, c2: string, n = 15, passo = 46, reto = 0) => {
  const larg = 480; for (let i = 0; i < n; i++) { const y0 = (i - (n - 1) / 2) * passo + (i === (n - 1) / 2 ? 4 : 0), p = (x: number): P2 => [cx + x, cy + lerp(contorna(y0, R, x), y0, reto)]; trilha(g, Array.from({ length: 49 }, (_, k) => p(-larg + (k / 48) * larg * 2)), 11, c1); for (let k = 0; k < 4; k++) { const u = (T * 0.55 + k / 4 + hash(i) * 0.9) % 1, a = -larg + u * larg * 2; trilha(g, Array.from({ length: 9 }, (_, m) => p(clamp(a + m * 11, -larg, larg))), 11, c2); } }
};
const contornoPessoa = (g: G, x: number, y: number) => { g.strokeStyle = TEAL; g.lineWidth = 7; g.beginPath(); g.ellipse(x, y - 92, 40, 46, 0, 0, 7); g.stroke(); g.beginPath(); g.moveTo(x - 60, y + 130); g.quadraticCurveTo(x - 74, y - 30, x - 30, y - 44); g.lineTo(x + 30, y - 44); g.quadraticCurveTo(x + 74, y - 30, x + 60, y + 130); g.closePath(); g.stroke(); };
export const capa = (g: G, T: number, de: number) => {
  const t = T - de, b = V(101.15), c = V(102.75);
  folha(g, t, T < b ? "A ÁGUA DÁ A VOLTA" : T < c ? "COM MICRO-ONDAS" : "CAPA DO SUMIÇO", () => {
    g.save(); g.beginPath(); g.rect(60, 250, 960, 780); g.clip();
    if (T < b) { correnteza(g, 540, 640, 140, T, "rgba(80,170,215,0.45)", "#2f9fd6"); no(g, 540, 640, 1, () => { bola(g, 0, 0, 134, "#8b8794", TINTA, 12); bola(g, -44, -50, 22, "#a5a1ae"); bola(g, 46, 34, 16, "#77727f"); }); }
    else if (T < c) {
      const m = T - b; for (let i = 0; i < 15; i++) { const y0 = (i - 7) * 50 + (i === 7 ? 4 : 0), pts = Array.from({ length: 121 }, (_, k) => { const x = -480 + k * 8; return [540 + x, 640 + contorna(y0, 176, x) + Math.sin(x * 0.085 - T * 16) * 9] as P2; }); trilha(g, pts.slice(0, Math.max(2, Math.ceil(121 * u01(0, 0.4, m)))), 7, "#d0742a"); }
      for (let k = 0; k < 4; k++) { g.strokeStyle = k % 2 ? "#b7893e" : TINTA; g.lineWidth = 10; g.beginPath(); g.arc(540, 640, 84 + k * 25, 0, 7); g.stroke(); } bola(g, 540, 640, 52, "#c98a4a", TINTA, 8); g.fillStyle = "rgba(251,246,230,0.92)"; g.fillRect(250, 925, 580, 90); nota(g, "DUKE, 2006", 540, 992, u01(0.1, 0.5, m), 60, TINTA);
    } else {
      const m = T - c, on = sm(0.1, 0.6, m), som = sm(V(103.8), V(104.3), T); correnteza(g, 540, 640, 205, T * 1.5, "rgba(232,166,21,0.3)", OURO, 17, 46, 1 - on);
      g.save(); g.globalAlpha = 1 - som; bon2(g, IVOU_P, pose("parado", { armL: [40, -20], armR: [40, -20], turn: 0.1, face: face("orgulhoso") }), 540, 820, 0.39, false); g.restore();
      if (som > 0) { g.save(); g.globalAlpha = som; g.setLineDash([18, 16]); g.lineDashOffset = -T * 40; contornoPessoa(g, 540, 660); g.restore(); } g.strokeStyle = "#128a7c"; g.lineWidth = 12; g.globalAlpha = on; g.beginPath(); g.arc(540, 640, 197, 0, 7); g.stroke();
    } g.restore();
  });
};

// ---- a chave em cinco pedaços ----------------------------------------------------------------------------------------------------------------------------------
const CORP = ["#2a9d8f", "#e2553c", "#e9b93a", "#e89aa8", "#4a6fb0"];
export const pedaco = (g: G, i: number, x: number, y: number, s: number, r = 0) => no(g, x, y, s, () => { g.fillStyle = CORP[i]; g.strokeStyle = TINTA; g.lineWidth = 9; g.lineJoin = "round"; g.beginPath(); g.moveTo(-46, -62); g.lineTo(46, -62); g.lineTo(46, -20); g.arc(50, 0, 20, -1.7, 1.7); g.lineTo(46, 62); g.lineTo(-46, 62); g.lineTo(-46, 20); g.arc(-42, 0, 20, 1.7, -1.7, true); g.closePath(); g.fill(); g.stroke(); g.fillStyle = "#fff"; g.font = "62px Impact"; g.textAlign = "center"; g.fillText(String(i + 1), 6, 23); }, r);
const cofre = (g: G, T: number, k: number, ab: number, tre: number) => no(g, 540 + Math.sin(T * 50) * 7 * tre, 610, pulo(k), () => {
  g.fillStyle = "#5b616c"; g.strokeStyle = TINTA; g.lineWidth = 14; g.beginPath(); g.roundRect(-210, -190, 420, 380, 26); g.fill(); g.stroke(); g.fillStyle = "#1b1f2b"; g.beginPath(); g.roundRect(-176, -156, 352, 312, 16); g.fill();
  if (ab > 0) { luz(g, 0, 0, 330, "#ffd24a", ab); for (let i = 0; i < 5; i++) bola(g, -90 + i * 45, 110 - (i % 2) * 26, 30, "#ffd24a", "#8a5a10", 6); }
  g.save(); g.translate(-176, 0); g.scale(Math.max(0.12, Math.cos(ab * 1.45)), 1); g.fillStyle = "#79808e"; g.beginPath(); g.roundRect(0, -156, 352, 312, 16); g.fill(); g.stroke(); bola(g, 176, 0, 66, "#c9ced6", TINTA, 10); for (let i = 0; i < 3; i++) { const a = T + ab * 5 + (i * TAU) / 3; trilha(g, [[176, 0], [176 + Math.cos(a) * 58, Math.sin(a) * 58]], 13, TINTA); } g.restore();
});
export const cincoChaves = (g: G, T: number, de: number) => {
  const t = T - de, cor = V(115.5), vai = V(116.5), tres = V(118.3), so = V(119.7); degrade(g, ["#dff1ee", "#f6dfb4"]); g.save(); g.globalAlpha = 0.35; for (let i = 0; i < 12; i++) { g.fillStyle = i % 2 ? "#bfe3dc" : "#fbe9c8"; g.beginPath(); g.moveTo(540, 560); g.arc(540, 560, 1600, (i / 12) * TAU + T * 0.05, ((i + 1) / 12) * TAU + T * 0.05); g.fill(); } g.restore();
  const par = sm(cor, cor + 0.35, T), k = sm(tres - 0.15, tres + 0.2, T), ab = sm(tres + 0.8, tres + 1.2, T) * (1 - sm(so - 0.12, so + 0.1, T)), nega = T > so + 0.35 && T < so + 0.9 ? 1 : 0; if (k > 0) cofre(g, T, k, ab, nega);
  if (T < so) {
    VIZ.forEach((L, i) => { const x0 = 124 + i * 208, e = pulo(u01(vai - 0.35 + i * 0.08, vai + i * 0.08, T)), on = i < 3 ? k : 0; if (e <= 0 || T < vai - 0.35) return; no(g, x0, 985, e, () => { bola(g, 0, -62, 96, CORP[i]); g.save(); g.beginPath(); g.arc(0, -62, 96, 0, 7); g.clip(); bon2(g, L, pose("parado", { turn: (540 - x0) / 900, lift: -Math.abs(Math.sin(T * 5 + i)) * 12 * on, face: face(on > 0.5 ? "empolgado" : "alegria") }), 0, 376, 0.62, false); g.restore(); g.strokeStyle = TINTA; g.lineWidth = 9; g.beginPath(); g.arc(0, -62, 96, 0, 7); g.stroke(); }); });
    // a chave inteira se parte em cinco, cada pedaço vai para um vizinho; três voltam e encaixam
    for (let i = 0; i < 5; i++) { const u = sm(vai + i * 0.09, vai + 0.5 + i * 0.09, T), en = i < 3 ? sm(tres + 0.05 + i * 0.2, tres + 0.32 + i * 0.2, T) : 0; pedaco(g, i, lerp(lerp(540 + (i - 2) * lerp(92, 150, par), 124 + i * 208, u), 540 + (i - 1) * 92, en), lerp(lerp(560, 790, u) - Math.sin(u * 3.14) * 120, 344, en), pulo(u01(0, 0.4, t)) * lerp(1.15, 0.86, u), (1 - en) * Math.sin(T * 3 + i) * 0.06 * par); }
  } else { const x = lerp(-300, 190, pulo(u01(so, so + 0.35, T))); bon2(g, IVOU_P, pose("parado", { turn: 0.5, armR: [74, 24], handR: "fist", face: face(T > so + 0.7 ? "surpresa" : "convencido") }), x, 990, 0.62, false); pedaco(g, 0, x + 152, 640, 0.8, Math.sin(T * 50) * 0.04 * nega); if (T > so + 0.6) texto(g, "NÃO ABRE", 560, 360, 100, "#ff6a56", { esc: pulo((T - so - 0.6) / 0.3), rot: -0.06 }); }
  aviso(g, T, V(115.2), V(118.2), ["A CHAVE RESERVA DA INTERNET", "TAMBÉM É DIVIDIDA: 7 PESSOAS"], 232);
};

/** cofre pequeno (balão do segredo) e retrato redondo de um vizinho */
export const cofreMini = (g: G, x: number, y: number, s: number) => no(g, x, y, s, () => { g.fillStyle = "#79808e"; g.strokeStyle = TINTA; g.lineWidth = 14; g.beginPath(); g.roundRect(-120, -110, 240, 220, 20); g.fill(); g.stroke(); bola(g, 0, 0, 56, "#c9ced6", TINTA, 10); for (let i = 0; i < 3; i++) trilha(g, [[0, 0], [Math.cos(i * 2.1) * 50, Math.sin(i * 2.1) * 50]], 11, TINTA); });
export const retrato = (g: G, L: typeof NARA, x: number, y: number, r: number, cor: string, f: Parameters<typeof face>[0] = "alegria") => no(g, x, y, r / 96, () => { bola(g, 0, 0, 96, cor); g.save(); g.beginPath(); g.arc(0, 0, 96, 0, 7); g.clip(); bon2(g, L, pose("parado", { turn: 0.2, face: face(f) }), 0, 436, 0.62, false); g.restore(); g.strokeStyle = "#ffffff"; g.lineWidth = 9; g.beginPath(); g.arc(0, 0, 96, 0, 7); g.stroke(); });
