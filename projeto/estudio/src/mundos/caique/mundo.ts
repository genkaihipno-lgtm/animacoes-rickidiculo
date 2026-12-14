// MUNDO DO CAÍQUE: casa, quintal da Vó Dita, ladeira, casario e praia, tudo ligado (ver mapa.ts e LEIAME.md).
// Móveis e árvores Kenney (CC0) e texturas CC0 do mundo do Ivou; o resto é feito em código.
import * as THREE from "three";
import { NOINK } from "../../videos/pisa/ink";
import { CHAR, TONE, twoTone } from "../../videos/pisa/shade";
import { Pen } from "../../videos/pisa/toon";
import { paperHuman } from "../../videos/microondas/paper";
import { LAMPADAS, NOITE, grades, materiais, varal } from "../ivou/casas";
import type { Kit } from "../ivou/mundo";
import { Obra, canvasTex, glowMat, hh, lam, mesh, noink, pick, sheet } from "../ivou/pecas";
import { FOTO, Hora, MAR_Z, PRAIA_Y, QUINTAL, Regiao, SALA, TRONCO, V3, VELA, regiao } from "./mapa";

type Luz = { lit: number[]; shade: number[]; lift: number[]; dir: [number, number, number]; sat: number };
const LUZ: Record<Hora, Luz> = {
  dia: { lit: [1.42, 1.3, 1.08], shade: [0.42, 0.44, 0.62], lift: [0.05, 0.06, 0.1], dir: [-0.5, 1.0, 0.75], sat: 1.12 },
  manha: { lit: [1.5, 1.12, 0.82], shade: [0.46, 0.4, 0.56], lift: [0.08, 0.05, 0.07], dir: [0.5, 0.5, 0.4], sat: 1.08 },
  tarde: { lit: [1.55, 1.04, 0.68], shade: [0.34, 0.28, 0.46], lift: [0.06, 0.04, 0.08], dir: [-1, 0.62, 0.55], sat: 1.1 },
  noite: { lit: [0.5, 0.6, 0.98], shade: [0.14, 0.17, 0.36], lift: [0.02, 0.03, 0.07], dir: [0.4, 1.0, 0.6], sat: 0.95 },
};
const LUZ_SALA: Record<Hora, Luz> = {
  dia: { lit: [1.28, 1.19, 1.04], shade: [0.46, 0.44, 0.56], lift: [0.06, 0.05, 0.08], dir: [-0.35, 1.0, 0.75], sat: 1.05 },
  manha: { lit: [1.32, 1.1, 0.9], shade: [0.46, 0.42, 0.54], lift: [0.06, 0.05, 0.08], dir: [-0.35, 1.0, 0.75], sat: 1.05 },
  tarde: { lit: [1.34, 1.06, 0.8], shade: [0.42, 0.36, 0.5], lift: [0.06, 0.05, 0.08], dir: [-0.5, 1.0, 0.75], sat: 1.05 },
  noite: { lit: [1.1, 0.96, 0.8], shade: [0.3, 0.28, 0.44], lift: [0.04, 0.04, 0.07], dir: [-0.2, 1.0, 0.6], sat: 1.0 },
};
const CEU: Record<Hora, [number, string][]> = {
  dia: [[0, "#1d6fd2"], [0.36, "#58aef0"], [0.49, "#c4e8f8"], [0.52, "#e8f4ee"]], manha: [[0, "#4a6fb8"], [0.28, "#d48aa0"], [0.42, "#ffb27a"], [0.5, "#ffe6a8"]],
  tarde: [[0, "#35408c"], [0.3, "#a8587e"], [0.43, "#f08a56"], [0.5, "#ffd485"]], noite: [[0, "#060a1c"], [0.35, "#101a40"], [0.5, "#24346a"]],
};
const MAR: Record<Hora, [string, string]> = { dia: ["#0f78a8", "#5fd0cc"], manha: ["#5a7fa8", "#f2b48a"], tarde: ["#3c5a94", "#f0a070"], noite: ["#0a1638", "#1d3468"] };
const ceu = (h: Hora) => canvasTex(2048, 1024, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 1024); for (const [p, c] of CEU[h]) gr.addColorStop(p, c); g.fillStyle = gr; g.fillRect(0, 0, 2048, 1024);
  if (h === "noite") for (let i = 0; i < 420; i++) { g.fillStyle = `rgba(255,250,230,${0.3 + hh(i * 7) * 0.7})`; g.beginPath(); g.arc(hh(i * 3) * 2048, hh(i * 5) * 490, 0.8 + hh(i * 11) * 1.3, 0, 7); g.fill(); }
  else for (let i = 0; i < 26; i++) { const x = hh(i * 3 + 1) * 2048, y = 250 + hh(i * 5) * 200, s = 0.5 + hh(i * 9) * 0.9; g.fillStyle = h === "dia" ? "rgba(255,255,255,0.85)" : "rgba(255,226,205,0.55)"; for (let k = 0; k < 5; k++) { g.beginPath(); g.ellipse(x + (k - 2) * 34 * s, y - Math.sin((k / 4) * Math.PI) * 15 * s, 38 * s, 17 * s, 0, 0, 7); g.fill(); } }
});
const marTex = (h: Hora) => canvasTex(64, 1024, (g) => { const gr = g.createLinearGradient(0, 0, 0, 1024); gr.addColorStop(0, MAR[h][0]); gr.addColorStop(0.7, MAR[h][0]); gr.addColorStop(1, MAR[h][1]); g.fillStyle = gr; g.fillRect(0, 0, 64, 1024); });
/** a foto antiga: a avó bem mais nova e uma menina de branco na ginga. A menina é a Dona Lu (ninguém comenta) */
const fotoTex = () => canvasTex(620, 800, (g) => {
  g.fillStyle = "#6b3f22"; g.fillRect(0, 0, 620, 800); g.fillStyle = "#f3e6c8"; g.fillRect(34, 34, 552, 732); g.save(); g.beginPath(); g.rect(66, 66, 488, 600); g.clip();
  const gr = g.createLinearGradient(0, 66, 0, 666); gr.addColorStop(0, "#e9d3a0"); gr.addColorStop(1, "#c9a56a"); g.fillStyle = gr; g.fillRect(66, 66, 488, 600); g.fillStyle = "#b98c52"; g.fillRect(66, 560, 488, 110);
  const b = { skin: "#8d5c3a", hair: "#3a2416", hairStyle: "coque", shirt: "#fbf6e6", pants: "#f4ecd6", shoes: "#b98a4a", sole: "#f4f1ea", chinelo: true } as const;
  g.save(); g.translate(220, 640); g.scale(0.56, 0.56); g.translate(-300, -975); paperHuman(new Pen(g), { ...b, mulher: "adulta", skirt: true }, { expr: "smile", armR: [34, -92], handR: "fist" }); g.restore();
  g.save(); g.translate(420, 645); g.scale(0.56, 0.56); g.translate(-300, -975); paperHuman(new Pen(g), { ...b, idade: "crianca", hairStyle: "coque" }, { expr: "grin", armL: [70, 60], armR: [60, -70], handL: "open", handR: "fist", legL: [26, 0.35], legR: [12, 0.2], lean: -6 }); g.restore();
  g.fillStyle = "rgba(150,90,30,0.28)"; g.fillRect(66, 66, 488, 600); g.restore(); g.fillStyle = "#7a5a34"; g.font = "italic 700 40px Georgia, serif"; g.textAlign = "center"; g.fillText("1º batizado", 310, 728);
});
const PALMA = { leafsGreen: "#4fb04e", leafsDark: "#3f8f44", woodBark: "#b07a4c", woodBarkDark: "#8f5f3a" };
const CASARIO = ["#f2b63c", "#e86a5a", "#58b7c4", "#f08fa6", "#8ccb76", "#f6e0a6", "#9a8fd6", "#ee8a3c", "#4f9fd8", "#f7f1e2", "#d94f70", "#63c6a2"];
/** sobrado colorido de Salvador: janelões de moldura branca, platibanda ou telhado de telha. Fachada em z = 0, virada para +z */
const sobrado = (o: Obra, w: number, d: number, h: number, s: number, tras = false) => {
  const c = pick(CASARIO, hh(s * 3.3)), n = w > 4.4 ? 3 : 2, an = Math.max(1, Math.floor(h / 3)), al = h / an, t = hh(s * 7) > 0.35;
  o.box(`reb|${c}`, 0, 0, -d, w, h, 0);
  for (const z of tras ? [0.001, -d - 0.001] : [0.001]) { const k = z > 0 ? 1 : -1, B = (x0: number, y0: number, x1: number, y1: number, e: number, m: string) => o.box(m, x0, y0, z, x1, y1, z + e * k);
    for (let a = 0; a < an; a++) { B(0, (a + 1) * al - 0.16, w, (a + 1) * al, 0.09, "cor|#fbf6ea"); for (let i = 0; i < n; i++) { const cx = (w * (i + 0.5)) / n, y = a * al + (a ? 0.35 : 0.5), ja = a === 0 && i === 0, y0 = ja ? 0 : y, y1 = a * al + al - 0.62; B(cx - 0.58, y0, cx + 0.58, y1 + 0.12, 0.06, "cor|#fbf6ea"); B(cx - 0.45, y0, cx + 0.45, y1, 0.085, hh(s + a * 3 + i) > 0.5 ? "cor|#2f6f8c" : "cor|#7a3b2a"); if (!ja && hh(s * 5 + i + a) > 0.45) o.box(`glow|${"#ffd98a"}|0.55`, cx - 0.36, y0 + 0.1, z + 0.087 * k, cx + 0.36, y1 - 0.1, z + 0.09 * k); if (a) grades(o, cx - 0.62, cx + 0.62, y - 0.02, y + 0.8, z + (k > 0 ? 0.3 : -0.32), "cor|#2a2c34", 0.2); } }
    B(0, 0, w, 0.35, 0.05, "cor|#8a7a68");
  }
  if (t) { const g = new THREE.CylinderGeometry(0.01, 1, 1, 4, 1).rotateY(Math.PI / 4).scale(w * 0.78, 1.25, d * 0.78).translate(w / 2, h + 0.62, -d / 2); o.geo("telha", g); } else { o.box(`reb|${c}`, 0, h, -0.2, w, h + 0.55, 0); o.box("cor|#fbf6ea", -0.05, h + 0.5, -0.25, w + 0.05, h + 0.62, 0.06); }
};
const fitas = (o: Obra, x0: number, x1: number, y: number, z: number, s: number) => { const C = ["#e8343c", "#f7c62f", "#2f9fe0", "#3fae54", "#f2f0e6", "#e86fb0", "#f08a2c", "#7a5ad0"]; for (let x = x0, i = 0; x < x1; x += 0.1, i++) { const h = 0.2 + hh(s + i * 3) * 0.22; o.box(`cor|${C[(i * 5 + Math.floor(hh(i + s) * 3)) % 8]}`, x, y - h, z + (i % 3) * 0.006, x + 0.085, y, z + (i % 3) * 0.006 + 0.004); } };

export type EstadoCaique = { hora?: Hora; /** 0..1 chama da vela no quintal */ vela?: number; /** tv acesa na sala */ tv?: number; /** tom extra do mundo (1 = normal) */ tom?: number; /** móveis fora do caminho da luta */ semMesa?: boolean };
export class MundoCaique {
  root = new THREE.Group(); private sun = new THREE.DirectionalLight("#ffffff", 2.6); private ceus = {} as Record<Hora, THREE.Texture>; private mares = {} as Record<Hora, THREE.Texture>;
  private ceuMat!: THREE.MeshBasicMaterial; private marMat!: THREE.MeshBasicMaterial; private fora = new THREE.Group(); private sol!: THREE.Mesh; private halo!: THREE.Mesh; private rastro: THREE.Mesh[] = []; private ondas: THREE.Mesh[] = []; private chama = new THREE.Group(); private toco = new THREE.Group(); private tv!: THREE.MeshBasicMaterial; private luzSala!: THREE.MeshBasicMaterial; private balanca: THREE.Object3D[] = [];
  constructor(private kit: Kit) {
    const R = this.root; this.sun.castShadow = true; this.sun.shadow.mapSize.set(2048, 2048); R.add(this.sun, this.sun.target, new THREE.HemisphereLight("#ffffff", "#8890b0", 0.5));
    for (const h of ["manha", "dia", "tarde", "noite"] as Hora[]) { this.ceus[h] = ceu(h); this.mares[h] = marTex(h); }
    this.ceuMat = new THREE.MeshBasicMaterial({ map: this.ceus.dia, side: THREE.BackSide }); const s = new THREE.Mesh(new THREE.SphereGeometry(1500, 64, 32), this.ceuMat); s.position.set(0, PRAIA_Y, -60); s.rotation.y = 1.2; R.add(noink(s));
    const o = new Obra(materiais(kit)), f = new Obra(materiais(kit));
    this.fazSala(R, o, f); this.fazQuintal(R, o); this.fazLadeira(o); this.fazPraia(R, o); o.entrega(R); f.entrega(this.fora); R.add(this.fora);
  }
  private poe(nome: string, P: THREE.Object3D, x: number, y: number, z: number, alt: number, ry = 0, cores: Record<string, string> = {}) {
    const o = this.kit.glb[`mi/${nome}.glb`]; if (!o) return null; const bb = new THREE.Box3().setFromObject(o), k = alt / (bb.max.y - bb.min.y), c = o.clone(true);
    c.traverse((n) => { const m = n as THREE.Mesh; if (!m.isMesh) return; const src = (Array.isArray(m.material) ? m.material[0] : m.material) as THREE.MeshStandardMaterial, cor = cores[src.name] ?? cores["*"]; m.material = lam(`cq_${nome}_${src.name}_${cor ?? ""}`, src.map && !cor ? { map: src.map, color: src.color } : { color: cor ?? src.color }); m.castShadow = m.receiveShadow = true; });
    c.position.set(-(bb.min.x + bb.max.x) / 2, -bb.min.y, -(bb.min.z + bb.max.z) / 2); const g = new THREE.Group(), i = new THREE.Group(); i.add(c); i.scale.setScalar(k); g.add(i); g.rotation.y = ry; g.position.set(x, y, z); P.add(g); return g;
  }
  private fazSala(R: THREE.Group, o: Obra, f: Obra) {
    const { x0, x1, z0, z1, h, janela: [jx0, jx1, jy0, jy1], porta: [px0, px1] } = SALA, P = "cor|#9adccb", B = "cor|#fbf6ea";
    o.floor("calc|ladrilho", x0 - 3, z0, x1 + 3, z1, 0.001);
    // parede do fundo com a janela (mar lá fora) e a passagem para a cozinha
    for (const [a, b, c, d] of [[x0 - 3, px0, 0, h], [px0, px1, 2.12, h], [px1, jx0, 0, h], [jx0, jx1, 0, jy0], [jx0, jx1, jy1, h], [jx1, x1 + 3, 0, h]]) o.box(P, a, c, z0 - 0.16, b, d, z0);
    for (const [a, b] of [[x0 - 3, px0], [px1, x1 + 3]]) { o.box("cor|#3f8f86", a, 0.94, z0, b, 1.0, z0 + 0.025); o.box(B, a, 0, z0, b, 0.12, z0 + 0.03); }
    o.box(B, jx0 - 0.09, jy0 - 0.09, z0 - 0.17, jx1 + 0.09, jy0, z0 + 0.1); o.box(B, jx0 - 0.09, jy1, z0 - 0.17, jx1 + 0.09, jy1 + 0.09, z0 + 0.04); for (const x of [jx0 - 0.09, (jx0 + jx1) / 2 - 0.025, jx1]) o.box(B, x, jy0, z0 - 0.1, x + (x === (jx0 + jx1) / 2 - 0.025 ? 0.05 : 0.09), jy1, z0 + 0.04);
    fitas(o, jx0, jx1, jy1 - 0.02, z0 + 0.03, 4); for (const x of [jx0 - 0.4, jx1 + 0.02]) for (let i = 0; i < 5; i++) o.box("cor|#f6d06a", x + i * 0.078, jy0 - 0.3, z0 + 0.05 + (i % 2) * 0.03, x + i * 0.078 + 0.08, jy1 + 0.12, z0 + 0.08 + (i % 2) * 0.03);
    o.rod("madeira|#7a4a2a", [jx0 - 0.5, jy1 + 0.13, z0 + 0.09], [jx1 + 0.5, jy1 + 0.13, z0 + 0.09], 0.02);
    // cozinha que aparece pela passagem
    o.box("azulejo", px0 - 0.6, 0, z0 - 2.1, px1 + 0.6, h, z0 - 2.0); o.box("reb|#f6e6b8", px0 - 0.62, 0, z0 - 2.1, px0 - 0.55, h, z0 - 0.16); o.floor("calc|ceramica", px0 - 0.6, z0 - 2, px1 + 0.6, z0, 0.002); o.box(B, px0 - 0.08, 0, z0 - 0.17, px0, 2.2, z0 + 0.03); o.box(B, px1, 0, z0 - 0.17, px1 + 0.08, 2.2, z0 + 0.03); o.box(B, px0 - 0.08, 2.12, z0 - 0.17, px1 + 0.08, 2.2, z0 + 0.03);
    this.poe("furn/kitchenStove", R, (px0 + px1) / 2, 0, z0 - 1.6, 0.95);
    // paredes dos lados: só de dentro
    for (const s of [-1, 1]) { const g = new THREE.PlaneGeometry(z1 - z0, h).rotateY(s < 0 ? Math.PI / 2 : -Math.PI / 2).translate(s < 0 ? x0 - 1.2 : x1 + 1.2, h / 2, (z0 + z1) / 2); const m = mesh(g, lam("cq_lado", { color: "#86cdbf" }), R, false); m.receiveShadow = true; m.castShadow = false; }
    const teto = mesh(new THREE.PlaneGeometry(x1 - x0 + 6, z1 - z0).rotateX(Math.PI / 2).translate(0, h, (z0 + z1) / 2), lam("cq_teto", { color: "#f4ecd8" }), R, false); teto.receiveShadow = teto.castShadow = false;
    // móveis encostados na parede: o meio da sala fica livre para o chinelo voar
    this.poe("furn/loungeSofa", R, -0.45, 0, z0 + 0.55, 0.82, 0, { "*": "#e2604c" }); this.poe("furn/cabinetTelevision", R, x1 + 0.35, 0, z0 + 0.62, 0.5, -0.5); this.poe("furn/televisionVintage", R, x1 + 0.35, 0.5, z0 + 0.62, 0.62, -0.5); this.poe("furn/bookcaseOpen", R, x0 - 0.3, 0, z0 + 0.3, 1.9, 0);
    this.poe("furn/pottedPlant", R, 0.95, 0, z0 + 0.35, 0.95); this.poe("nat/plant_bushLarge", R, x0 + 0.02, 0, 2.6, 0.7);
    this.tv = new THREE.MeshBasicMaterial({ color: "#9fe6ff", transparent: true, opacity: 0 }); 
    sheet(R, canvasTex(512, 384, (g) => { g.fillStyle = "#8a5a2c"; g.fillRect(0, 0, 512, 384); g.fillStyle = "#8fd0ea"; g.fillRect(26, 26, 460, 332); g.fillStyle = "#2f8fb8"; g.fillRect(26, 220, 460, 140); for (let i = 0; i < 7; i++) { g.fillStyle = CASARIO[i]; g.fillRect(40 + i * 62, 130 + (i % 3) * 18, 56, 130); g.fillStyle = "#fff7e0"; g.fillRect(56 + i * 62, 160 + (i % 3) * 18, 22, 34); } }), 0.95, 0.7, [-0.75, 1.95, z0 + 0.03]);
    for (const [i, x] of [0.12, 0.5].entries()) sheet(R, canvasTex(200, 260, (g) => { g.fillStyle = "#f6efe0"; g.fillRect(0, 0, 200, 260); g.fillStyle = ["#f2b63c", "#58b7c4"][i]; g.fillRect(18, 18, 164, 224); g.fillStyle = "#4a2c1c"; g.beginPath(); g.arc(100, 110, 38, 0, 7); g.fill(); g.fillStyle = ["#c2417a", "#fff"][i]; g.beginPath(); g.ellipse(100, 225, 66, 76, 0, Math.PI, 0); g.fill(); }), 0.28, 0.36, [x, 1.95 + i * 0.1, z0 + 0.03]);
    const tap = mesh(new THREE.CircleGeometry(1.5, 48).rotateX(-Math.PI / 2).scale(1.25, 1, 0.8).translate(0, 0.012, 0.6), lam("cq_tapete", { map: canvasTex(512, 512, (g) => { for (let i = 8; i > 0; i--) { g.fillStyle = ["#e2604c", "#f6d06a", "#2f8f86", "#f4ecd8"][i % 4]; g.beginPath(); g.arc(256, 256, i * 32, 0, 7); g.fill(); } }) }), R, false); tap.receiveShadow = true;
    this.luzSala = new THREE.MeshBasicMaterial({ color: "#fff0c0" }); const lu = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 12), this.luzSala); lu.position.set(0, 2.62, 0.2); R.add(noink(lu)); o.rod("cor|#3a3a3a", [0, 2.7, 0.2], [0, h, 0.2], 0.012);
    // por fora: frente, lados e telhado (só aparece quando a câmera sai da casa)
    f.box("reb|#58b7c4", x0 - 1.3, 0, z0 - 0.17, x0 - 1.2, h, z1); f.box("reb|#58b7c4", x1 + 1.2, 0, z0 - 0.17, x1 + 1.3, h, z1); f.box("reb|#58b7c4", x0 - 1.3, 0, z1, x1 + 1.3, h + 0.5, z1 + 0.1);
    for (const s of [0, 1]) f.geo("telha", new THREE.BoxGeometry(10.2, 0.12, 6.4).rotateX(s ? 0.3 : -0.3).translate(0, h + 1.0, s ? 6.2 : 0.2));
  }
  private fazQuintal(R: THREE.Group, o: Obra) {
    const { x0, x1, z0, z1 } = QUINTAL; o.floor("terra", x0, z0, x1, z1, 0.0); for (let i = 0; i < 26; i++) { const x = x0 + 0.5 + hh(i * 3) * (x1 - x0 - 1), z = z0 + 0.7 + hh(i * 7) * 8; if (Math.abs(x - 16.2) < 2.4 && z > -1.6) continue; o.geo("cor|#b8ab98", new THREE.SphereGeometry(0.1 + hh(i) * 0.12, 8, 5).scale(1, 0.4, 1).translate(x, 0.01, z)); }
    // muro baixo de frente para o mar, caiado, com cacos de azulejo
    o.box("muro|#fbf3e0", 13.6, 0, z0 - 0.2, x1, 0.95, z0); o.box("cor|#2f7fb8", 13.6, 0.95, z0 - 0.24, x1, 1.03, z0 + 0.04); o.box("muro|#fbf3e0", x1, 0, z0 - 0.2, x1 + 0.2, 1.8, z1);
    // a casa da avó: parede rosa, porta azul, rodapé de azulejo, a foto e o berimbau
    const pz = FOTO.z - 0.04; o.box("cor|#ffb9ae", x0 - 0.6, 0, pz - 4, 13.6, 3.3, pz); o.box("azulejo", x0 - 0.6, 0.02, pz, 13.6, 0.9, pz + 0.02); o.box("cor|#fbf6ea", x0 - 0.6, 0.9, pz, 13.6, 0.97, pz + 0.035);
    o.box("cor|#fbf6ea", 10.0, 0, pz, 11.2, 2.3, pz + 0.05); o.box("madeira|#3f8fd0", 10.1, 0, pz + 0.01, 11.1, 2.2, pz + 0.07); for (const y of [0.35, 1.25]) o.box("madeira|#5aa8e6", 10.22, y, pz + 0.07, 10.98, y + 0.72, pz + 0.085);
    o.geo("telha", new THREE.BoxGeometry(5.0, 0.1, 5.4).rotateX(0.2).translate(11.3, 3.62, pz - 2.45)); fitas(o, 10.1, 11.1, 2.2, pz + 0.09, 9);
    sheet(R, fotoTex(), FOTO.w, FOTO.h, [FOTO.x, FOTO.y, FOTO.z]); o.box("cor|#4a2a18", FOTO.x - FOTO.w / 2 - 0.02, FOTO.y - FOTO.h / 2 - 0.02, FOTO.z - 0.035, FOTO.x + FOTO.w / 2 + 0.02, FOTO.y + FOTO.h / 2 + 0.02, FOTO.z - 0.004);
    // berimbau encostado, com a cabaça, e o atabaque
    const be = new THREE.CatmullRomCurve3([new THREE.Vector3(13.15, 0.02, pz + 0.42), new THREE.Vector3(13.34, 0.8, pz + 0.3), new THREE.Vector3(13.3, 1.5, pz + 0.16), new THREE.Vector3(13.08, 2.0, pz + 0.08)]); o.geo("madeira|#c98a4a", new THREE.TubeGeometry(be, 20, 0.018, 6)); o.rod("cor|#e8e4d8", [13.15, 0.04, pz + 0.42], [13.08, 1.98, pz + 0.08], 0.005); o.geo("cor|#d9a24a", new THREE.SphereGeometry(0.12, 14, 10).translate(13.12, 0.45, pz + 0.42));
    o.cyl("madeira|#a8582c", 11.75, 0, pz + 0.4, 0.15, 0.21, 0.95, 16); o.cyl("cor|#f4e8cc", 11.75, 0.95, pz + 0.4, 0.21, 0.21, 0.03, 16); for (const y of [0.25, 0.7]) o.cyl("cor|#2a2c34", 11.75, y, pz + 0.4, 0.2, 0.215, 0.03, 16);
    // tronco do equilíbrio, deitado em dois calços
    const T = TRONCO; o.geo("madeira|#9a6236", new THREE.CylinderGeometry(T.r, T.r, T.comp, 18).rotateZ(Math.PI / 2).translate(T.x, T.h - T.r, T.z)); for (const s of [-1, 1]) { o.geo("cor|#e2b67c", new THREE.CircleGeometry(T.r * 0.92, 18).rotateY((s * Math.PI) / 2).translate(T.x + s * (T.comp / 2 + 0.003), T.h - T.r, T.z)); o.box("madeira|#6b4226", T.x + s * 0.75 - 0.09, 0, T.z - 0.3, T.x + s * 0.75 + 0.09, 0.11, T.z + 0.3); }
    // mangueira com mangas, pneu pendurado, bananeira, vasos e varal
    o.geo("madeira|#7a5030", new THREE.CylinderGeometry(0.2, 0.34, 3.0, 12).translate(21, 1.5, -2.6)); for (const [x, y, z, r] of [[21, 3.9, -2.8, 1.6], [19.9, 3.5, -2.4, 1.1], [22.1, 3.5, -2.2, 1.15], [20.6, 4.8, -3, 1.2], [21.6, 4.6, -3.4, 1.1]]) o.geo(y > 4 ? "cor|#4fa04a" : "cor|#3f8a42", new THREE.IcosahedronGeometry(r, 2).translate(x, y, z)); for (let i = 0; i < 11; i++) o.geo(i % 3 ? "cor|#f6a52c" : "cor|#e8584a", new THREE.SphereGeometry(0.1, 10, 8).scale(0.85, 1.15, 0.85).translate(19.4 + hh(i * 3) * 2.6, 2.6 + hh(i * 5) * 0.5, -1.5 - hh(i) * 0.7));
    const pn = new THREE.Group(); pn.position.set(19.7, 2.95, -1.9); const tm = lam("cq_pneu", { color: "#33363f" }), tr = mesh(new THREE.TorusGeometry(0.34, 0.12, 10, 24).translate(0, -1.95, 0), tm, pn); tr.castShadow = true; mesh(new THREE.CylinderGeometry(0.014, 0.014, 1.5, 6).translate(0, -0.78, 0), lam("cq_corda", { color: "#d9c08a" }), pn); R.add(pn); this.balanca.push(pn);
    this.poe("nat/tree_palmTall", R, 14.6, -2.4, -7.2, 7.6, 0.4, PALMA); this.poe("nat/plant_bushLarge", R, 22.2, 0, -0.6, 1.0); for (const [x, z, c] of [[14.1, -3.95, "#d9603c"], [14.9, -4.0, "#3f8fd0"], [17.9, -4.0, "#e8b23c"], [9.75, -2.5, "#d9603c"]] as [number, number, string][]) { o.cyl(`cor|${c}`, x, 0, z, 0.15, 0.22, 0.34, 14); for (let i = 0; i < 7; i++) o.geo("cor|#4c9c50", new THREE.ConeGeometry(0.05, 0.62, 5).translate(0, 0.31, 0).rotateZ(Math.sin(i * 2.1) * 0.55).rotateX(Math.cos(i * 2.1) * 0.5).translate(x, 0.32, z)); }
    varal(o, 18.2, 22.2, 0, -3.6, 3);
    // a vela no toquinho
    const toco = new Obra(materiais(this.kit)); toco.cyl("madeira|#8a5a34", VELA[0], 0, VELA[2], 0.2, 0.2, VELA[1] - 0.14, 14); toco.cyl("cor|#fbf3dc", VELA[0], VELA[1] - 0.14, VELA[2], 0.035, 0.032, 0.14, 10); toco.entrega(this.toco); R.add(this.toco); // só aparece na noite da vela
    const ch = new THREE.Mesh(new THREE.SphereGeometry(0.03, 12, 10).scale(0.8, 2.1, 0.8), new THREE.MeshBasicMaterial({ color: new THREE.Color("#ffdf8a").multiplyScalar(2.4) })); this.chama.add(noink(ch)); this.chama.position.set(VELA[0], VELA[1] + 0.07, VELA[2]); R.add(this.chama);
  }
  private fazLadeira(o: Obra) {
    // terraço, rua de pedra na frente e o casario descendo até a praia
    o.box("concreto|#cbbfa6", -13, -9, -5, 24, -0.004, 9); o.box("muro|#efe3c8", -13, -9, -5.2, 24, -0.2, -4.6); o.floor("calc|pedras", -60, 9, 70, 16, 0.02); o.box("concreto", -60, 0, 9, 70, 0.09, 9.6);
    for (let x = -58, i = 0; x < 64; i++) { const w = 4 + hh(i * 3.1) * 1.8; o.em(x + w, 0, 16.4, Math.PI, () => sobrado(o, w, 6, 5.6 + Math.floor(hh(i * 5) * 2) * 2.8, i + 200)); x += w + 0.02; }
    for (const [a, b] of [[-58, -13.2], [24.6, 64]]) for (let x = a, i = 0; x < b; i++) { const w = Math.min(4 + hh(i * 4.1 + a) * 1.8, b - x); if (w < 2) break; o.em(x, -0.1, 8.4, 0, () => sobrado(o, w, 9, 5.6, i + 300 + Math.abs(a), true)); x += w + 0.02; }
    for (let r = 0; r < 8; r++) { const y = -8.6 - r * 2.25, z = -10 - r * 9.6; o.box(r % 2 ? "grama" : "muro|#d9cbae", -90, y - 5, z - 9.6, 95, y, z + 0.1); for (let x = -84 + hh(r) * 4, i = 0; x < 88; i++) { const w = 4.2 + hh(i * 3.7 + r * 11) * 2.2, h = 5 + hh(i * 5.3 + r * 7) * 2.8; if (hh(i * 9 + r * 5) < 0.12) { o.geo("cor|#3f8a42", new THREE.IcosahedronGeometry(2, 1).translate(x + 2, y + 3.6, z - 4)); o.cyl("madeira|#7a5030", x + 2, y, z - 4, 0.2, 0.16, 2.5, 8); } else o.em(x, y, z - 1.5, 0, () => sobrado(o, w, 5.5, h, i * 7 + r * 31, true)); x += w + hh(i + r) * 0.5; } }
  }
  private fazPraia(R: THREE.Group, o: Obra) {
    const Y = PRAIA_Y; o.geo("cor|#f3dcae", new THREE.PlaneGeometry(400, 34, 40, 12).rotateX(-Math.PI / 2).translate(0, Y - 0.02, -100)); o.geo("cor|#dcbd86", new THREE.PlaneGeometry(400, 5.5).rotateX(-Math.PI / 2).translate(0, Y - 0.005, MAR_Z + 1.9)); o.box("muro|#efe3c8", -200, Y - 2, -84.5, 200, Y + 1.0, -84);
    this.marMat = new THREE.MeshBasicMaterial({ map: this.mares.dia }); const mar = new THREE.Mesh(new THREE.PlaneGeometry(3600, 1300).rotateX(-Math.PI / 2), this.marMat); mar.position.set(0, Y + 0.01, MAR_Z - 650); R.add(noink(mar));
    for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(420, 1, 160, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.85, depthWrite: false })); m.position.y = Y + 0.02 + i * 0.003; R.add(noink(m)); this.ondas.push(m); }
    for (const [x, z, a, r] of [[-5.2, -97, 7.5, 0.3], [6.2, -99, 8.4, 2], [9.4, -94, 7, 1], [-11, -95, 8, 4], [18, -98, 7.6, 3]] as [number, number, number, number][]) this.poe("nat/tree_palmTall", R, x, Y, z, a, r, PALMA);
    o.geo("madeira|#8a5a34", new THREE.CylinderGeometry(0.21, 0.21, 2.6, 16).rotateZ(Math.PI / 2).translate(-0.3, Y + 0.25, -104.35)); // tronco de sentar
    // jangada puxada na areia
    o.em(4.6, Y, -105.6, -0.5, () => { for (let i = 0; i < 6; i++) o.geo("madeira|#b8793e", new THREE.CylinderGeometry(0.13, 0.13, 4.2, 10).rotateZ(Math.PI / 2).translate(0, 0.16, i * 0.25 - 0.6)); o.rod("madeira|#8a5a34", [0.4, 0.2, 0], [0.2, 4.6, 0], 0.05); const v = new THREE.BufferGeometry(); v.setAttribute("position", new THREE.Float32BufferAttribute([0.3, 0.7, 0.02, 0.22, 4.5, 0.02, -2.0, 1.1, 0.02, 0.3, 0.7, -0.02, -2.0, 1.1, -0.02, 0.22, 4.5, -0.02], 3)); v.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, 0, 1, 1, 0, 0, 0, 1, 0, 0, 1], 2)); v.computeVertexNormals(); o.geo("cor|#fff4dc", v); });
    this.sol = new THREE.Mesh(new THREE.CircleGeometry(46, 48), new THREE.MeshBasicMaterial({ color: new THREE.Color("#fff0b8").multiplyScalar(1.5) })); this.halo = new THREE.Mesh(new THREE.PlaneGeometry(420, 420), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, map: canvasTex(256, 256, (g) => { const r = g.createRadialGradient(128, 128, 8, 128, 128, 128); r.addColorStop(0, "rgba(255,210,120,0.75)"); r.addColorStop(1, "rgba(255,160,80,0)"); g.fillStyle = r; g.fillRect(0, 0, 256, 256); }) })); R.add(noink(this.sol), noink(this.halo));
    for (let i = 0; i < 26; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: "#ffe2a0", transparent: true, opacity: 0.6, depthWrite: false })); m.position.y = Y + 0.05; R.add(noink(m)); this.rastro.push(m); }
  }
  update(cam: THREE.PerspectiveCamera, c: { pos: V3; look: V3; fov: number; roll?: number }, t: number, e: EstadoCaique = {}) {
    cam.position.set(...c.pos); cam.up.set(0, 1, 0); cam.lookAt(...c.look); cam.rotateZ(c.roll ?? 0); cam.fov = c.fov; cam.near = 0.05; cam.far = 3200; cam.updateProjectionMatrix(); cam.updateMatrixWorld(); cam.layers.enable(NOINK);
    const h = e.hora ?? "dia", reg: Regiao = regiao(c.pos), dentro = reg === "sala", L = (dentro ? LUZ_SALA : LUZ)[h], k = e.tom ?? 1, dir = new THREE.Vector3(...L.dir).normalize(), sf = new THREE.Vector3(...c.look), d = cam.position.distanceTo(sf), ext = dentro ? 5.5 : clampN(d * 0.8, 6, 60), dist = dentro ? 20 : 80, sc = this.sun.shadow.camera;
    this.fora.visible = reg === "fora"; this.sun.position.copy(sf).addScaledVector(dir, dist); this.sun.target.position.copy(sf); sc.near = dentro ? dist - (SALA.h - 0.06 - sf.y) / dir.y : 0.5; sc.far = dist + 50; sc.left = sc.bottom = -ext; sc.right = sc.top = ext; sc.updateProjectionMatrix(); this.sun.shadow.bias = -0.0004; this.sun.shadow.normalBias = 0.02;
    TONE.uLitCol.value.set(L.lit[0] * k, L.lit[1] * k, L.lit[2] * k); TONE.uShadeCol.value.set(L.shade[0] * k, L.shade[1] * k, L.shade[2] * k); TONE.uShadeLift.value.set(L.lift[0] * k, L.lift[1] * k, L.lift[2] * k); TONE.uLambert.value = 0.35; TONE.uSideK.value = 0.86; TONE.uTerm.value = 0.2; TONE.uBounce.value.set(0.02, 0.01, 0); TONE.uSat.value = L.sat; CHAR.uCharShade.value = 0.86;
    this.ceuMat.map = this.ceus[h]; this.marMat.map = this.mares[h]; const nt = h === "noite"; this.ceuMat.color.setScalar(k); this.marMat.color.setScalar(k); for (const m of NOITE) m.color.setRGB(nt ? 1.7 : 0.92, nt ? 1.35 : 0.92, nt ? 0.95 : 0.92); for (const m of LAMPADAS) m.color.setScalar(nt ? 2.2 : 1); this.luzSala.color.set("#fff0c0").multiplyScalar(nt ? 2.2 : 1.05);
    const man = h === "manha" || h === "tarde"; this.sol.visible = this.halo.visible = man; const sy = PRAIA_Y + 24 + (h === "manha" ? Math.min(30, t * 1.2) : 8); this.sol.position.set(20, sy, -1290); this.halo.position.set(20, sy, -1280); this.halo.scale.setScalar(1 + 0.03 * Math.sin(t * 1.3));
    this.ondas.forEach((m, i) => { const vai = Math.sin(t * 0.75 - i * 0.9), perto = i < 3, z = perto ? MAR_Z + 2.4 - i * 2.2 + vai * 1.3 : MAR_Z - 9 - (i - 3) * 13 + ((t * 1.2) % 13), pa = m.geometry.getAttribute("position"); for (let n = 0; n < pa.count; n++) { const x = pa.getX(n), b = n >= pa.count / 2 ? 1 : -1; pa.setZ(n, b * (perto ? 0.22 + 0.1 * Math.sin(x * 0.5 + i * 2) : 0.35) + Math.sin(x * 0.16 + i * 1.7 + t * 0.2) * 0.8 + Math.sin(x * 0.45 + i) * 0.28); } pa.needsUpdate = true; m.position.z = z; const mt = m.material as THREE.MeshBasicMaterial; mt.opacity = (perto ? 0.9 - i * 0.2 : 0.35) * (nt ? 0.45 : 1); mt.color.set(nt ? "#9fb8ff" : man ? "#fff0d8" : "#ffffff"); });
    this.rastro.forEach((m, i) => { const u = (i + 0.5) / 26, z = MAR_Z - 8 - u * u * 600, w = (2.5 + u * 34) * (0.6 + 0.4 * Math.sin(t * (1.6 + hh(i) * 2) + i * 2)); m.visible = man || nt; m.position.set(20 * u + Math.sin(i * 5 + t * 0.6) * (0.6 + u * 6), PRAIA_Y + 0.05, z); m.scale.set(w, 1, 0.14 + u * 5); (m.material as THREE.MeshBasicMaterial).color.set(nt ? "#bcd0ff" : "#ffe2a0"); (m.material as THREE.MeshBasicMaterial).opacity = nt ? 0.25 : 0.65; });
    const ve = e.vela ?? 0; this.chama.visible = this.toco.visible = ve > 0.02; this.chama.scale.set(ve * (1 + 0.08 * Math.sin(t * 13)), ve * (1 + 0.14 * Math.sin(t * 9.1) + 0.06 * Math.sin(t * 23)), ve); this.chama.rotation.z = 0.1 * Math.sin(t * 3.7);
    this.balanca.forEach((b) => { b.rotation.z = 0.07 * Math.sin(t * 1.5); b.rotation.x = 0.03 * Math.sin(t * 1.1 + 1); }); void this.tv; void glowMat; void twoTone;
  }
}
const clampN = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
