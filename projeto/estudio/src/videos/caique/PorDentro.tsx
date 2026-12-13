// AMOSTRA (1 quadro, 3 telas): como fica o mergulho no corpo do Caíque. Pernas, meditação e mushin. Só desenho, sem mundo 3D.
import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { continueRender, delayRender } from "remotion";
import { Corpo25, Look25, M, POSE0, Pose25, Tela, boneco25, esqueleto, naTela, sombra25 } from "../../bonecos/papel25";
import { CAIQUE, CAIQUE_DESPERTO } from "./cast";

const W = 720, H = 1280;
type G = CanvasRenderingContext2D; type P2 = [number, number];
const camera = (pos: P2 | [number, number, number], alvo: number, fov = 30) => { const c = new THREE.PerspectiveCamera(fov, W / H, 0.03, 50); c.position.set(pos[0], pos[1], pos[2] ?? 4); c.lookAt(0, alvo, 0); c.updateProjectionMatrix(); c.updateMatrixWorld(); return c; };
const fundo = (g: G, a: string, b: string) => { const r = g.createLinearGradient(0, 0, 0, H); r.addColorStop(0, a); r.addColorStop(1, b); g.fillStyle = r; g.fillRect(0, 0, W, H); };
const luz = (g: G, x: number, y: number, r: number, c: string, a = 1) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, c); q.addColorStop(1, "rgba(0,0,0,0)"); g.save(); g.globalAlpha = a; g.globalCompositeOperation = "lighter"; g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); g.restore(); };
const texto = (g: G, s: string, x: number, y: number, t = 46, c = "#ffd400") => { g.save(); g.font = `${t}px Impact, sans-serif`; g.textAlign = "center"; g.lineJoin = "round"; g.lineWidth = t / 4.5; g.strokeStyle = "#14142a"; g.strokeText(s, x, y); g.fillStyle = c; g.fillText(s, x, y); g.restore(); };
const trilha = (g: G, p: P2[], w: number, c: string) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = "round"; g.beginPath(); p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); };
/** ponto do tronco (h = altura na coluna) na tela */
const noTronco = (t: Tela, C: Corpo25) => (h: number, x: number, z = 40) => { const b = C.espinha(h); return naTela(t, b.o.clone().addScaledVector(b.X, x * M).addScaledVector(b.Z, z * M)); };
const boneco = (g: G, L: Look25, pose: Partial<Pose25>, cam: THREE.PerspectiveCamera) => { const P = { ...POSE0, ...pose }, t = { cam, W, H }, C = esqueleto(P, [0, 0, 0], L.anat); sombra25(g, C, t, 0); boneco25(g, L, P, C, t); return { t, C }; };

/** perna por dentro: osso, panturrilha e o tendão-mola */
const pernas = (g: G) => {
  fundo(g, "#8fd0d8", "#f2c98a"); g.fillStyle = "#e9d3a6"; g.fillRect(0, 800, W, H);
  const { t, C } = boneco(g, CAIQUE, { giro: 62, peL: 62, peR: 62, y: 70, lSobe: 10, rSobe: 46, lx: 60, ly: -110, lz: 130, rx: 70, ry: -90, rz: -90, lPunho: 0.6, rPunho: 0.6, boca: 0.7, sorriso: 0.8, frente: 10, rFrente: -40, lFrente: 30 }, camera([0, 1.35, 6.2], 0.86));
  const pe = naTela(t, C.torn[0]), cx = 400, cy = 890, r = 285;
  trilha(g, [[pe.x - 20, pe.y], [cx - r * 0.8, cy - r * 0.6]], 7, "#ffffff"); trilha(g, [[pe.x + 20, pe.y], [cx + r * 0.8, cy - r * 0.6]], 7, "#ffffff");
  g.save(); g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fillStyle = "#12304a"; g.fill(); g.clip();
  g.translate(cx, cy); g.fillStyle = "rgba(143,86,53,0.55)"; g.beginPath(); g.moveTo(-95, -300); g.bezierCurveTo(-180, -120, -110, 40, -105, 110); g.bezierCurveTo(-130, 170, -110, 205, -40, 205); g.lineTo(250, 205); g.bezierCurveTo(270, 150, 130, 120, 75, 70); g.lineTo(95, -300); g.fill();
  const osso = "#f6efdd"; g.lineCap = "round"; trilha(g, [[42, -300], [34, 70]], 44, "#b7a98c"); trilha(g, [[42, -300], [34, 70]], 36, osso);
  for (const [x, y, a, b] of [[38, 92, 46, 28], [-30, 140, 72, 40], [88, 128, 58, 24], [170, 165, 50, 17], [232, 186, 24, 12]]) { g.fillStyle = osso; g.strokeStyle = "#b7a98c"; g.lineWidth = 4; g.beginPath(); g.ellipse(x, y, a, b, 0.22, 0, 7); g.fill(); g.stroke(); }
  const m = g.createLinearGradient(-130, 0, -20, 0); m.addColorStop(0, "#e8675c"); m.addColorStop(1, "#a93440"); g.fillStyle = m; g.beginPath(); g.moveTo(-40, -310); g.bezierCurveTo(-150, -200, -130, -110, -84, -70); g.bezierCurveTo(-40, -100, -14, -200, -10, -310); g.fill();
  g.save(); g.shadowColor = "#ffd400"; g.shadowBlur = 26; const mola: P2[] = []; for (let i = 0; i <= 120; i++) { const u = i / 120; mola.push([-84 + u * 4 + Math.sin(u * Math.PI * 14) * 22, -72 + u * 200]); } trilha(g, mola, 11, "#ffd86a"); g.restore();
  g.restore(); g.strokeStyle = "#ffffff"; g.lineWidth = 12; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.stroke();
  texto(g, "TREINO 1: AS PERNAS", W / 2, 150, 58); texto(g, "TENDÃO = MOLA", 195, 1235, 44, "#ffffff"); trilha(g, [[200, 1185], [300, 950]], 6, "#ffffff");
};

/** peito por dentro: ar entrando devagar, pulmão, coração calmo, pensamentos passando como barcos */
const meditacao = (g: G) => {
  fundo(g, "#f4a77b", "#3f6f9c"); luz(g, W / 2, 470, 620, "rgba(255,214,140,0.8)"); g.fillStyle = "#2f6288"; g.fillRect(0, 760, W, H);
  for (let i = 0; i < 9; i++) trilha(g, Array.from({ length: 40 }, (_, n) => [n * 19, 790 + i * 52 + Math.sin(n * 0.5 + i) * 6] as P2), 4, "rgba(255,240,210,0.28)");
  const { t, C } = boneco(g, CAIQUE, { pisca: 1, sorriso: 0.4, lx: -8, ly: -232, lz: 70, rx: -8, ry: -232, rz: 70, lPunho: 0.2, rPunho: 0.2 }, camera([0, 1.34, 2.2], 1.26, 38)), q = noTronco(t, C);
  const k = q(120, 1).k, c = q(140, 0), topo = q(238, 0), meio = q(176, 0);
  g.save(); g.beginPath(); g.ellipse(c.x, c.y, 80 * k, 112 * k, 0, 0, 7); g.fillStyle = "rgba(10,34,58,0.94)"; g.fill(); g.lineWidth = 9; g.strokeStyle = "#ffffff"; g.stroke(); g.clip();
  for (const s of [-1, 1]) { const x = c.x + s * 37 * k, y = c.y + 2 * k, r = g.createRadialGradient(x - 8 * k, y - 20 * k, 4, x, y, 80 * k); r.addColorStop(0, "#ffd3cf"); r.addColorStop(1, "#d8727c"); g.fillStyle = r; g.beginPath(); g.moveTo(x - s * 20 * k, y - 66 * k); g.bezierCurveTo(x + s * 14 * k, y - 90 * k, x + s * 42 * k, y - 10 * k, x + s * 34 * k, y + 58 * k); g.bezierCurveTo(x + s * 6 * k, y + 74 * k, x - s * 30 * k, y + 62 * k, x - s * 24 * k, y + 30 * k); g.closePath(); g.fill(); }
  g.save(); g.shadowColor = "#9ff0ff"; g.shadowBlur = 20; trilha(g, [[topo.x, topo.y - 8 * k], [meio.x, meio.y]], 12 * k, "#bdf3ff"); for (const s of [-1, 1]) { trilha(g, [[meio.x, meio.y], [c.x + s * 34 * k, c.y - 6 * k], [c.x + s * 46 * k, c.y + 34 * k]], 7 * k, "#bdf3ff"); trilha(g, [[c.x + s * 34 * k, c.y - 6 * k], [c.x + s * 58 * k, c.y - 2 * k]], 4 * k, "#bdf3ff"); } g.restore();
  const hx = c.x + 11 * k, hy = c.y + 26 * k; luz(g, hx, hy, 60 * k, "rgba(255,190,90,0.7)"); g.fillStyle = "#e23b4e"; g.strokeStyle = "#7d1626"; g.lineWidth = 2.4 * k; g.beginPath(); g.moveTo(hx, hy + 30 * k); g.bezierCurveTo(hx - 42 * k, hy, hx - 24 * k, hy - 32 * k, hx, hy - 12 * k); g.bezierCurveTo(hx + 24 * k, hy - 32 * k, hx + 42 * k, hy, hx, hy + 30 * k); g.fill(); g.stroke(); g.restore();
  // batimento espaçando
  const yb = 1090, bat: P2[] = [[60, yb]]; for (const x of [110, 190, 310, 480]) bat.push([x, yb], [x + 14, yb - 66], [x + 30, yb + 34], [x + 44, yb]); bat.push([660, yb]); trilha(g, bat, 16, "#14142a"); trilha(g, bat, 8, "#ff6b7a");
  for (const [x, y, e] of [[110, 400, 1], [600, 330, 0.8], [640, 540, 0.6]]) { g.save(); g.translate(x, y); g.scale(e, e); g.fillStyle = "#fdf8ee"; g.beginPath(); g.moveTo(-50, 0); g.lineTo(50, 0); g.lineTo(30, 26); g.lineTo(-30, 26); g.fill(); g.beginPath(); g.moveTo(-2, -6); g.lineTo(-2, -70); g.lineTo(38, -6); g.fill(); g.restore(); }
  texto(g, "TREINO 6: A MEDITAÇÃO", W / 2, 150, 58); texto(g, "O CORAÇÃO ACALMA", W / 2, 1190, 48, "#ffffff");
};

/** mushin: a atenção é uma luz que não gruda em nada e enche o corpo todo */
const mushin = (g: G) => {
  fundo(g, "#0a1030", "#1c1740"); for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(255,255,255,${0.2 + ((i * 37) % 60) / 100})`; g.beginPath(); g.arc((i * 197) % W, (i * 131) % 620, 1 + (i % 3), 0, 7); g.fill(); }
  luz(g, W / 2, 640, 620, "rgba(110,190,255,0.5)");
  const c = document.createElement("canvas"); c.width = W; c.height = H; const q = c.getContext("2d")!, cam = camera([0, 1.15, 4.8], 0.96), pose: Partial<Pose25> = { pisca: 0.35, lx: 46, ly: -225, lz: 40, rx: 46, ry: -225, rz: 40, lPunho: 0, rPunho: 0, sorriso: 0.3, lAbre: 60, rAbre: 60 };
  const { t, C } = boneco(q, CAIQUE_DESPERTO, pose, cam); q.globalCompositeOperation = "source-atop"; q.fillStyle = "rgba(20,40,110,0.5)"; q.fillRect(0, 0, W, H);
  g.save(); g.shadowColor = "#9fe6ff"; g.shadowBlur = 40; g.drawImage(c, 0, 0); g.restore();
  const n = (v: THREE.Vector3): P2 => { const a = naTela(t, v); return [a.x, a.y]; }, cab = n(C.cabeca.o), pei = n(C.peito.o), bac = n(C.bacia.o);
  const fios: P2[][] = [[cab, pei, bac], ...[0, 1].flatMap((i) => [[pei, n(C.ombro[i]), n(C.cotovelo[i]), n(C.punho[i]), n(C.mao[i])], [bac, n(C.quadril[i]), n(C.joelho[i]), n(C.torn[i])]])];
  g.save(); g.globalCompositeOperation = "lighter"; g.shadowColor = "#8fe8ff"; g.shadowBlur = 24; for (const f of fios) { trilha(g, f, 13, "rgba(120,210,255,0.55)"); trilha(g, f, 4, "#ffffff"); } g.restore();
  const kc = naTela(t, C.cabeca.o).k, pts: [P2, string, number][] = [[[cab[0] - 27 * kc, cab[1] + 4 * kc], "OLHAR", -1], [[cab[0] + 74 * kc, cab[1] + 12 * kc], "EQUILÍBRIO", 1], [pei, "CALMA", -1], [n(C.cotovelo[1]), "SOLTO", 1], [n(C.cotovelo[0]), "REPETIÇÃO", -1], [n(C.torn[1]), "MOLA", 1]];
  for (const [[x, y], s, d] of pts) { luz(g, x, y, 70, "rgba(255,220,120,0.95)"); g.fillStyle = "#fff6d8"; g.beginPath(); g.arc(x, y, 10, 0, 7); g.fill(); const tx = W / 2 + d * 262; trilha(g, [[x, y], [tx - d * 78, y]], 3, "rgba(255,246,216,0.7)"); texto(g, s, tx, y + 12, 34, "#fff6d8"); }
  texto(g, "MUSHIN", W / 2, 130, 96, "#bff2ff"); texto(g, "A MENTE QUE NÃO GRUDA EM NADA", W / 2, 1200, 44, "#ffffff");
};

export const PorDentroCaique: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null), h = useMemo(() => delayRender("por dentro"), []);
  useEffect(() => {
    const g = ref.current!.getContext("2d")!;
    [pernas, meditacao, mushin].forEach((f, i) => { const c = document.createElement("canvas"); c.width = W; c.height = H; f(c.getContext("2d")!); g.drawImage(c, i * W, 0); });
    g.fillStyle = "#14142a"; g.fillRect(W - 5, 0, 10, H); g.fillRect(W * 2 - 5, 0, 10, H); continueRender(h);
  }, [h]);
  return <canvas ref={ref} width={W * 3} height={H} />;
};
