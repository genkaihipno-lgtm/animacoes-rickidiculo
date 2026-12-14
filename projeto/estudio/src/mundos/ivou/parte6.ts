// O QUE A PARTE 6 TROUXE PARA O MUNDO (regra 18: entra para ficar). Aparece com estado.parte >= 6.
//   galpão empoeirado atrás do posto, casa da Nara (Rua de Trás) e a moto dela.
//   Só DEPOIS da história (estado.depois6, e sempre da parte 7 em diante): servidor "presente da rua", quadro dos cinco pedaços,
//   parede das invenções com o Caderno do Ivou no esconderijo e a tampinha na lente do robozinho.
import * as THREE from "three";
import { Obra, box, canvasTex, glowMat, lam, mesh, noink, sheet } from "./pecas";
import { materiais } from "./casas";
import type { Kit } from "./mundo";
import type { V3 } from "./mapa";

/** parede do galpão: o Ivou corre nela (face virada para +z) */
export const GALPAO = { x0: 4.5, x1: 20.7, z0: -17.4, z1: -14.3, h: 6.4 };
/** casa da Nara, na Rua de Trás (fachada virada para -z) */
export const CASA_NARA = { x0: 104.4, x1: 109.4, z: -20.3, porta: 107.2, janela: 105.6 };
/** onde ficam as coisas novas da lan e do esconderijo */
export const SERVIDOR2: V3 = [106.55, 0, -12.6];
export const QUADRO5: V3 = [106.75, 1.72, -12.975];
export const PAREDE_INV: V3 = [109.475, -1.3, -9.55];

export type EstadoMoto = { pos: V3; ry: number; roll?: number; gira?: number; farol?: number } | null;

const letreiro = (w: number, h: number, bg: string, linhas: [string, number, string][]) => canvasTex(w, h, (g) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h); g.strokeStyle = "rgba(20,16,40,0.5)"; g.lineWidth = 14; g.strokeRect(7, 7, w - 14, h - 14);
  const t = linhas.reduce((s, l) => s + l[1] * 1.12, 0); let y = (h - t) / 2; g.textAlign = "center"; g.textBaseline = "middle";
  for (const [s, k, c] of linhas) { g.font = `${k}px Impact`; g.fillStyle = c; g.fillText(s, w / 2, y + k * 0.56, w * 0.92); y += k * 1.12; }
});
const poeiraTex = () => canvasTex(2048, 820, (g) => { // parede suja: manchas de poeira, escorridos e tijolo aparecendo
  g.fillStyle = "#c2a988"; g.fillRect(0, 0, 2048, 820); const r = (i: number) => { const v = Math.sin(i * 91.7) * 43758.5; return v - Math.floor(v); };
  for (let i = 0; i < 260; i++) { const x = r(i) * 2048, y = r(i + 500) * 820, R = 20 + r(i + 900) * 110, q = g.createRadialGradient(x, y, 0, x, y, R), c = i % 3 ? "122,94,62" : "226,208,176"; q.addColorStop(0, `rgba(${c},0.26)`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - R, y - R, R * 2, R * 2); }
  for (let i = 0; i < 46; i++) { g.fillStyle = "rgba(84,60,40,0.16)"; g.fillRect(r(i + 40) * 2048, 0, 4 + r(i) * 12, 120 + r(i + 7) * 420); }
  for (let k = 0; k < 5; k++) { const X = 160 + k * 400 + r(k) * 90, Y = 480 + r(k + 3) * 210; for (let j = 0; j < 4; j++) for (let i = 0; i < 5 - (j % 2); i++) { g.fillStyle = r(k * 30 + j * 5 + i) > 0.25 ? "#b4603e" : "#c2a988"; g.fillRect(X + i * 44 + (j % 2) * 22, Y + j * 24, 40, 20); } }
  g.fillStyle = "rgba(90,66,44,0.4)"; g.fillRect(0, 760, 2048, 60);
});

export class Parte6 {
  fixo = new THREE.Group(); depois = new THREE.Group(); moto = new THREE.Group(); private inclina = new THREE.Group(); private rodas: THREE.Object3D[] = []; private farol = glowMat("#fff3c8", 2.4); tampa: THREE.Object3D; cartao: THREE.Object3D;
  constructor(R: THREE.Group, kit: Kit, robo: THREE.Group) {
    R.add(this.fixo, this.depois, this.moto); const o = new Obra(materiais(kit)), G = GALPAO, N = CASA_NARA;
    // ---- galpão do posto ----
    o.box("sujo|#cbb08a", G.x0, 0, G.z0, G.x1, G.h, G.z1 - 0.02); o.box("zinco", G.x0 - 0.25, G.h, G.z0 - 0.2, G.x1 + 0.25, G.h + 0.14, G.z1 + 0.25);
    for (let x = G.x0; x <= G.x1 + 0.1; x += (G.x1 - G.x0) / 4) o.box("concreto|#b8a284", x - 0.14, 0, G.z1 - 0.02, x + 0.14, G.h, G.z1 + 0.05);
    for (let i = 0; i < 4; i++) o.geo("cor|#1b1b1f", new THREE.TorusGeometry(0.3, 0.12, 8, 14).rotateX(Math.PI / 2).translate(6.2, 0.18 + i * 0.24, -13.6));
    o.box("cor|#3f6f9c", 19.2, 0.06, -14.1, 19.8, 0.95, -13.5); o.box("cor|#8a4a30", 18.4, 0.06, -14.1, 19.0, 0.95, -13.5);
    // ---- casa da Nara ----
    o.box("reb|#2a9d8f", N.x0, 0.1, N.z, N.x1, 3.5, N.z + 1.4); o.box("cor|#f4f1ea", N.x0 - 0.1, 3.5, N.z - 0.25, N.x1 + 0.1, 3.66, N.z + 1.4); o.box("cor|#f4f1ea", N.x0, 0.1, N.z - 0.02, N.x1, 0.55, N.z);
    o.plane("porta|mad|#c98a2c", N.porta, 1.2, N.z - 0.03, 0.98, 2.16, Math.PI); for (const s of [-1, 1]) o.box("cor|#f4f1ea", N.porta + s * 0.5, 0.12, N.z - 0.07, N.porta + s * 0.58, 2.34, N.z); o.box("cor|#f4f1ea", N.porta - 0.58, 2.28, N.z - 0.07, N.porta + 0.58, 2.36, N.z);
    o.box("cor|#8fb6c9", N.janela - 0.55, 1.05, N.z - 0.03, N.janela + 0.55, 2.1, N.z); o.box("cor|#f7d9c4", N.janela - 0.5, 1.1, N.z - 0.035, N.janela - 0.12, 2.05, N.z); for (const x of [-0.58, 0, 0.58]) o.box("cor|#f4f1ea", N.janela + x - 0.035, 1.0, N.z - 0.06, N.janela + x + 0.035, 2.15, N.z); o.box("cor|#f4f1ea", N.janela - 0.66, 0.98, N.z - 0.14, N.janela + 0.66, 1.05, N.z);
    for (const x of [-0.4, 0, 0.4]) { o.cyl("cor|#c2663c", N.janela + x, 1.05, N.z - 0.1, 0.06, 0.08, 0.13); o.geo("cor|#4f9a46", new THREE.SphereGeometry(0.11, 10, 8).translate(N.janela + x, 1.27, N.z - 0.1)); }
    o.box("concreto", N.porta - 0.7, 0.1, N.z - 0.4, N.porta + 0.7, 0.2, N.z); o.entrega(this.fixo);
    mesh(new THREE.PlaneGeometry(G.x1 - G.x0, G.h - 0.06).translate((G.x0 + G.x1) / 2, G.h / 2, G.z1), lam("galpaoPoeira", { map: poeiraTex() }), this.fixo, false);
    sheet(this.fixo, letreiro(640, 300, "#d8a13a", [["OFICINA DO SERRA", 90, "#2a1a10"], ["troca de óleo", 60, "#5a3414"]]), 2.5, 1.15, [8.2, 3.9, G.z1 + 0.09]);
    sheet(this.fixo, letreiro(512, 300, "#b5432f", [["PNEU USADO", 96, "#fbe9c4"], ["BOM E BARATO", 60, "#ffd400"]]), 2.0, 1.15, [17.6, 4.3, G.z1 + 0.09]);
    sheet(this.fixo, letreiro(300, 120, "#f4f1ea", [["Nara · 41", 76, "#2a6f66"]]), 0.5, 0.2, [N.porta - 0.95, 1.75, N.z - 0.03], Math.PI);
    // ---- a moto da Nara (frente para +x, rodas no chão) ----
    const M = this.inclina, cor = lam("motoCor", { color: "#e2553c" }), pr = lam("motoPreto", { color: "#23242c" }), al = lam("motoAl", { color: "#c4cad4" }), roda = lam("motoPneu", { color: "#1a1a20" }); this.moto.add(M);
    for (const x of [-0.6, 0.62]) { const r = new THREE.Group(); r.position.set(x, 0.3, 0); mesh(new THREE.TorusGeometry(0.245, 0.06, 10, 26), roda, r); for (let i = 0; i < 5; i++) mesh(new THREE.BoxGeometry(0.44, 0.025, 0.03).rotateZ((i / 5) * Math.PI), al, r); M.add(r); this.rodas.push(r); }
    mesh(new THREE.CapsuleGeometry(0.15, 0.3, 6, 14).rotateZ(1.35).translate(0.14, 0.78, 0), cor, M); mesh(box(-0.62, 0.74, -0.13, 0.0, 0.84, 0.13), pr, M); mesh(box(-0.78, 0.7, -0.09, -0.56, 0.8, 0.09), cor, M);
    mesh(box(-0.14, 0.3, -0.13, 0.28, 0.6, 0.13), al, M); mesh(new THREE.CylinderGeometry(0.035, 0.05, 0.62, 10).rotateZ(1.5).translate(-0.46, 0.34, 0.16), al, M);
    for (const z of [-0.1, 0.1]) { mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.72, 8).rotateZ(0.36).translate(0.5, 0.63, z), al, M); mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.62, 8).rotateZ(1.2).translate(-0.34, 0.45, z), pr, M); }
    mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.62, 8).rotateX(Math.PI / 2).translate(0.34, 1.02, 0), pr, M); mesh(new THREE.SphereGeometry(0.1, 14, 10).scale(0.8, 1, 1).translate(0.49, 0.93, 0), cor, M);
    const f = new THREE.Mesh(new THREE.CircleGeometry(0.072, 20).rotateY(Math.PI / 2).translate(0.575, 0.93, 0), this.farol); noink(f); M.add(f); mesh(box(0.42, 0.56, -0.08, 0.86, 0.6, 0.08), cor, M);
    // ---- depois da história: lan ----
    const D = this.depois, S = SERVIDOR2, tor = lam("serv2", { color: "#2c5f86" }), fita = lam("fitaPresente", { color: "#e2453c" });
    mesh(box(S[0] - 0.17, 0, S[2] - 0.24, S[0] + 0.17, 0.74, S[2] + 0.24), tor, D); mesh(box(S[0] - 0.175, 0.34, S[2] - 0.245, S[0] + 0.175, 0.41, S[2] + 0.245), fita, D); mesh(box(S[0] - 0.035, 0, S[2] - 0.245, S[0] + 0.035, 0.745, S[2] + 0.245), fita, D);
    for (const s of [-1, 1]) mesh(new THREE.TorusGeometry(0.075, 0.024, 8, 16).scale(1, 0.7, 1).rotateZ(s * 0.5).translate(S[0] + s * 0.08, 0.8, S[2]), fita, D);
    for (let i = 0; i < 4; i++) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.022, 0.01).translate(S[0] - 0.11, 0.66 - i * 0.05, S[2] + 0.245), glowMat(["#5ff0a0", "#ffd35a", "#5ff0e0", "#5ff0a0"][i], 2)); noink(l); D.add(l); }
    sheet(D, letreiro(360, 130, "#fbf3e0", [["PRESENTE DA RUA", 46, "#b3261e"]]), 0.3, 0.11, [S[0] + 0.0, 0.2, S[2] + 0.252]);
    sheet(D, canvasTex(760, 520, (g) => { g.fillStyle = "#8a5f3a"; g.fillRect(0, 0, 760, 520); g.fillStyle = "#f3e6c6"; g.fillRect(24, 24, 712, 472); g.fillStyle = "#1b1420"; g.font = "54px Impact"; g.textAlign = "center"; g.fillText("A CHAVE: 3 DE 5", 380, 88); ["NARA", "CIDA", "PADEIRO", "COSTURA", "BARBEIRO"].forEach((n, i) => { const x = 96 + i * 142, y = 250; g.save(); g.translate(x, y); g.rotate((i % 2 ? 1 : -1) * 0.06); g.fillStyle = ["#2a9d8f", "#e2553c", "#e9b93a", "#e89aa8", "#4a6fb0"][i]; g.beginPath(); g.moveTo(-54, -90); g.lineTo(20, -90); g.arc(20, -60, 26, -1.5, 1.5); g.lineTo(54, -34); g.lineTo(54, 90); g.lineTo(-54, 90); g.closePath(); g.fill(); g.strokeStyle = "#1b1420"; g.lineWidth = 6; g.stroke(); g.restore(); g.font = "30px Impact"; g.fillStyle = "#1b1420"; g.fillText(n, x, 410); }); }), 0.76, 0.52, QUADRO5);
    // ---- depois da história: parede das invenções no esconderijo ----
    sheet(D, canvasTex(1180, 820, (g) => { g.fillStyle = "#6b4a30"; g.fillRect(0, 0, 1180, 820); g.fillStyle = "#e9dcc0"; g.fillRect(22, 22, 1136, 776); g.fillStyle = "#1b1420"; g.font = "64px Impact"; g.textAlign = "center"; g.fillText("INVENÇÕES DO IVOU", 590, 96); const L = ["TAPA-OLHO", "TÊNIS LAGARTIXA", "LANTERNA DO ONTEM", "CAPA DO SUMIÇO"]; L.forEach((n, i) => { const x = 300 + (i % 2) * 580, y = 270 + Math.floor(i / 2) * 350; g.save(); g.translate(x, y); g.fillStyle = "#fbf7ea"; g.fillRect(-250, -130, 500, 300); g.strokeStyle = "#128a7c"; g.lineWidth = 12; g.lineCap = "round"; g.lineJoin = "round"; g.beginPath(); if (i === 0) { g.ellipse(0, 10, 80, 64, 0, 0, 7); g.moveTo(-200, -60); g.lineTo(-74, -8); g.moveTo(200, -60); g.lineTo(74, -8); g.moveTo(30, 10); g.arc(0, 10, 30, 0, 7); } if (i === 1) { g.moveTo(-150, -50); g.lineTo(-60, -60); g.lineTo(20, 10); g.quadraticCurveTo(150, 20, 160, 66); g.lineTo(-150, 66); g.closePath(); for (let k = 0; k < 12; k++) { g.moveTo(-140 + k * 26, 72); g.lineTo(-146 + k * 26, 96); } } if (i === 2) { g.rect(-150, -24, 150, 54); g.moveTo(0, -24); g.lineTo(56, -54); g.lineTo(56, 60); g.lineTo(0, 30); for (const a of [-60, 0, 60]) { g.moveTo(84, a * 0.6); g.lineTo(190, a * 1.5); } } if (i === 3) { g.moveTo(0, -90); g.quadraticCurveTo(-90, -20, -110, 80); g.quadraticCurveTo(0, 50, 110, 80); g.quadraticCurveTo(90, -20, 0, -90); } g.stroke(); g.fillStyle = "#1b1420"; g.font = "44px Impact"; g.fillText(n, 0, 152); g.restore(); }); }), 1.25, 0.87, PAREDE_INV, Math.PI / 2);
    // ---- robozinho: a tampinha da lente e o cartão da chave ----
    this.tampa = new THREE.Group(); const t = mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.012, 18).rotateX(Math.PI / 2).translate(0, 0.2575, 0.036), lam("tampinha", { color: "#e2453c" }), this.tampa); void t; robo.add(this.tampa);
    this.cartao = mesh(box(-0.052, 0.192, -0.11, 0.052, 0.262, -0.1), lam("cartaoChave", { color: "#ffd400" }), robo);
  }
  atualiza(e: { parte?: number; depois6?: boolean; moto?: EstadoMoto; tampa?: boolean; cartao?: boolean }, t: number) {
    const p = e.parte ?? 5, d = p >= 7 || (p >= 6 && !!e.depois6); this.fixo.visible = p >= 6; this.depois.visible = d; this.tampa.visible = e.tampa ?? d; this.cartao.visible = !!e.cartao; this.moto.visible = !!e.moto;
    if (e.moto) { this.moto.position.set(...e.moto.pos); this.moto.rotation.set(0, e.moto.ry, 0); this.inclina.rotation.set(e.moto.roll ?? 0, 0, 0); const g = e.moto.gira ?? t * 14; for (const r of this.rodas) r.rotation.z = -g; this.farol.color.setRGB(1, 0.95, 0.78).multiplyScalar(e.moto.farol ?? 1.2); }
  }
}
