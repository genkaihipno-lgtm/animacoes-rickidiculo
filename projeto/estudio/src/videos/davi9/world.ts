// Mundo da parte 9: cinco cenários num mundo só (RUA x=0, SALA x=100, GARAGEM x=200, SUBSOLO x=300, LAB x=400).
// Modelos Kenney (CC0) e texturas ambientCG (CC0) em public/davi9; o resto é feito em código, em metros reais.
// Os personagens são cartões de papel (../microondas/paper.ts) virados para a câmera.
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { staticFile } from "remotion";
import { twoTone, TONE, CHAR } from "../pisa/shade";
import { NOINK } from "../pisa/ink";
import { Pool, Actor, Fx } from "../pisa/cast";
import { Pen } from "../pisa/toon";
import { paperHuman } from "../microondas/paper";
import BBOX from "./bbox.json";
import { FPS, SetId, SET_X, shotAt, camAt, doorAt, shutterAt, cloakAt, panelAt, podAt, T, POD, smooth, clamp01 } from "./story";
import { castAt, fxAt, bagBehind, CONTACT } from "./scene";
import { drawScreen, ScreenKind } from "./screens";

type BB = [[number, number, number], [number, number, number]];
const BOXES = BBOX as unknown as Record<string, BB>;
export type Kit = { glb: Record<string, THREE.Object3D>; tex: Record<string, THREE.Texture> };
const TEX = ["Asphalt033", "Bricks105", "Concrete049", "Metal063", "PavingStones151", "Planks040", "Tiles139"];
let kitP: Promise<Kit> | null = null;
export const loadKit = () => {
  if (!kitP) {
    const loader = new GLTFLoader(), tl = new THREE.TextureLoader();
    const names = Object.keys(BOXES);
    kitP = Promise.all([
      Promise.all(names.map((n) => loader.loadAsync(staticFile(`davi9/${n}`)).then((g) => [n, g.scene] as const).catch(() => [n, null] as const))),
      Promise.all(TEX.map((n) => tl.loadAsync(staticFile(`davi9/tex/${n}.jpg`)).then((t) => [n, t] as const).catch(() => [n, null] as const))),
    ]).then(([g, t]) => ({
      glb: Object.fromEntries(g.filter((e) => e[1]).map(([n, s]) => [n, s!])),
      tex: Object.fromEntries(t.filter((e) => e[1]).map(([n, s]) => { s!.colorSpace = THREE.SRGBColorSpace; s!.wrapS = s!.wrapT = THREE.RepeatWrapping; s!.anisotropy = 8; return [n, s!]; })),
    }));
  }
  return kitP;
};

// ---------------- luz por cenário ----------------
type Light = { lit: number[]; shade: number[]; lift: number[]; char: number[]; charShade: number; dir: THREE.Vector3; col: string; int: number; sat: number };
const LIGHT: Record<SetId, Light> = {
  rua: { lit: [0.78, 0.84, 1.18], shade: [0.2, 0.22, 0.42], lift: [0.03, 0.04, 0.1], char: [0.84, 0.86, 1.0], charShade: 0.8, dir: new THREE.Vector3(-0.6, 1.0, 0.5).normalize(), col: "#cfdcff", int: 2.2, sat: 0.95 },
  sala: { lit: [1.42, 1.2, 0.92], shade: [0.26, 0.25, 0.4], lift: [0.04, 0.05, 0.12], char: [1.0, 0.93, 0.84], charShade: 0.86, dir: new THREE.Vector3(-0.5, 1.0, 0.8).normalize(), col: "#ffeacc", int: 2.6, sat: 1.05 },
  garagem: { lit: [1.3, 1.32, 1.28], shade: [0.3, 0.32, 0.46], lift: [0.04, 0.05, 0.1], char: [0.98, 0.98, 0.98], charShade: 0.86, dir: new THREE.Vector3(0.3, 1.0, 0.6).normalize(), col: "#f4f8ff", int: 2.6, sat: 1.0 },
  subsolo: { lit: [1.0, 1.08, 1.26], shade: [0.18, 0.2, 0.36], lift: [0.03, 0.05, 0.1], char: [0.92, 0.96, 1.04], charShade: 0.84, dir: new THREE.Vector3(0.4, 1.0, 0.7).normalize(), col: "#dff4ff", int: 2.4, sat: 1.0 },
  lab: { lit: [1.5, 1.45, 1.35], shade: [0.5, 0.5, 0.7], lift: [0.05, 0.06, 0.1], char: [1.0, 0.98, 0.95], charShade: 0.9, dir: new THREE.Vector3(-0.4, 1.0, 0.7).normalize(), col: "#fff6e6", int: 2.8, sat: 1.05 },
};

// ---------------- materiais e peças ----------------
const mats = new Map<string, THREE.MeshLambertMaterial>();
const lam = (key: string, p: THREE.MeshLambertMaterialParameters) => {
  let m = mats.get(key);
  if (!m) { m = twoTone(new THREE.MeshLambertMaterial(p)); mats.set(key, m); }
  return m;
};
const glowMat = (col: string, k = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(k) });
const canvasTex = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void, repeat?: [number, number]) => {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  draw(c.getContext("2d")!);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); }
  return t;
};
const rep = (t: THREE.Texture | undefined, x: number, y: number) => { if (!t) return undefined; const c = t.clone(); c.repeat.set(x, y); c.needsUpdate = true; return c; };
const box = (x0: number, y0: number, z0: number, x1: number, y1: number, z1: number) =>
  new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0).translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
const mesh = (g: THREE.BufferGeometry, m: THREE.Material | THREE.Material[], parent: THREE.Object3D, shadow = true) => {
  const o = new THREE.Mesh(g, m); o.castShadow = shadow; o.receiveShadow = true; parent.add(o); return o;
};
const noink = <O extends THREE.Object3D>(o: O) => { o.traverse((n) => n.layers.set(NOINK)); return o; };
/** caixa de sala vista por dentro (paredes, chão e teto), com recortes feitos por caixas separadas */
const roomShell = (parent: THREE.Object3D, x0: number, x1: number, z0: number, z1: number, h: number, wall: THREE.Material, floor: THREE.Material, ceil: THREE.Material) => {
  mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0).rotateX(-Math.PI / 2).translate((x0 + x1) / 2, 0, (z0 + z1) / 2), floor, parent, false);
  mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0).rotateX(Math.PI / 2).translate((x0 + x1) / 2, h, (z0 + z1) / 2), ceil, parent, false);
  mesh(box(x0 - 0.1, 0, z0, x0, h, z1), wall, parent); mesh(box(x1, 0, z0, x1 + 0.1, h, z1), wall, parent);
};

// ---------------- texturas pintadas ----------------
const skyTex = () => canvasTex(2048, 1024, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 1024); gr.addColorStop(0, "#0c1030"); gr.addColorStop(0.42, "#1b2458"); gr.addColorStop(0.5, "#33407e"); gr.addColorStop(1, "#141a3a");
  g.fillStyle = gr; g.fillRect(0, 0, 2048, 1024);
  for (let i = 0; i < 260; i++) { const x = (i * 397.3) % 2048, y = (i * 211.7) % 470, r = 0.8 + (i % 3) * 0.7; g.fillStyle = `rgba(255,250,230,${0.4 + 0.6 * ((i * 7) % 5) / 5})`; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  g.fillStyle = "#fff6d8"; g.beginPath(); g.arc(1500, 200, 46, 0, 7); g.fill();
  g.fillStyle = "#1b2458"; g.beginPath(); g.arc(1520, 186, 42, 0, 7); g.fill();
});
const pegTex = () => canvasTex(1024, 1280, (g) => { // lado A: ferramentas na parede perfurada
  g.fillStyle = "#c9a87c"; g.fillRect(0, 0, 1024, 1280);
  g.fillStyle = "rgba(60,40,25,0.55)";
  for (let y = 30; y < 1280; y += 44) for (let x = 30; x < 1024; x += 44) { g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); }
  const tool = (x: number, y: number, kind: number) => {
    g.save(); g.translate(x, y); g.lineCap = "round"; g.lineJoin = "round"; g.strokeStyle = "#1b1420"; g.lineWidth = 10;
    if (kind === 0) { g.fillStyle = "#d8463a"; g.fillRect(-18, 0, 36, 150); g.strokeRect(-18, 0, 36, 150); g.fillStyle = "#9aa3b2"; g.fillRect(-60, -40, 120, 44); g.strokeRect(-60, -40, 120, 44); } // martelo
    if (kind === 1) { g.fillStyle = "#f2c230"; g.fillRect(-16, 70, 32, 110); g.strokeRect(-16, 70, 32, 110); g.fillStyle = "#b9c0cc"; g.fillRect(-6, -60, 12, 130); g.strokeRect(-6, -60, 12, 130); } // chave de fenda
    if (kind === 2) { g.fillStyle = "#b9c0cc"; g.beginPath(); g.moveTo(-14, -90); g.lineTo(14, -90); g.lineTo(14, 120); g.lineTo(-14, 120); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.arc(0, -110, 36, 0.6, Math.PI * 2 - 0.6 + Math.PI); g.stroke(); } // chave inglesa
    if (kind === 3) { g.fillStyle = "#3f8fd8"; g.beginPath(); g.roundRect(-70, -50, 140, 90, 18); g.fill(); g.stroke(); g.fillStyle = "#2a2e36"; g.fillRect(-20, 40, 40, 110); g.strokeRect(-20, 40, 40, 110); } // furadeira
    if (kind === 4) { g.fillStyle = "#e0e3e8"; g.beginPath(); g.moveTo(-90, 0); g.lineTo(90, 0); g.lineTo(90, 40); g.lineTo(-90, 40); g.closePath(); g.fill(); g.stroke(); for (let i = -80; i < 90; i += 16) { g.beginPath(); g.moveTo(i, 40); g.lineTo(i + 8, 56); g.stroke(); } } // serrote
    g.restore();
  };
  [[200, 220, 0], [520, 200, 1], [820, 230, 2], [260, 640, 3], [720, 620, 4], [200, 1000, 2], [520, 980, 0], [820, 1010, 1]].forEach(([x, y, k]) => tool(x, y, k));
});
const invTex = () => canvasTex(1024, 1280, (g) => { // lado B: invenções que ninguém nunca viu
  const gr = g.createLinearGradient(0, 0, 0, 1280); gr.addColorStop(0, "#151a2e"); gr.addColorStop(1, "#0c0f1c"); g.fillStyle = gr; g.fillRect(0, 0, 1024, 1280);
  g.strokeStyle = "rgba(90,220,255,0.25)"; g.lineWidth = 3;
  for (let y = 0; y < 1280; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(1024, y); g.stroke(); }
  const glow = (col: string, fn: () => void) => { g.save(); g.shadowColor = col; g.shadowBlur = 40; g.strokeStyle = col; g.lineWidth = 12; g.lineCap = "round"; g.lineJoin = "round"; fn(); g.restore(); };
  glow("#5ff0ff", () => { g.fillStyle = "#2c3446"; g.beginPath(); g.roundRect(140, 160, 300, 110, 30); g.fill(); g.stroke(); g.beginPath(); g.moveTo(440, 215); g.lineTo(560, 215); g.stroke(); g.beginPath(); g.arc(590, 215, 30, 0, 7); g.stroke(); }); // raio
  glow("#ffcf4a", () => { g.fillStyle = "#2c3446"; g.beginPath(); g.roundRect(660, 110, 210, 330, 60); g.fill(); g.stroke(); for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(700, 180 + i * 64); g.lineTo(830, 180 + i * 64); g.stroke(); } }); // luva
  glow("#7dffb0", () => { g.beginPath(); g.ellipse(300, 640, 200, 60, 0, 0, 7); g.stroke(); g.fillStyle = "#2c3446"; g.beginPath(); g.ellipse(300, 640, 200, 60, 0, 0, 7); g.fill(); g.beginPath(); g.arc(160, 720, 26, 0, 7); g.stroke(); g.beginPath(); g.arc(440, 720, 26, 0, 7); g.stroke(); }); // skate flutuante
  glow("#ff6ad5", () => { g.beginPath(); g.arc(760, 640, 120, Math.PI, 0); g.lineTo(880, 720); g.lineTo(640, 720); g.closePath(); g.fillStyle = "#2c3446"; g.fill(); g.stroke(); g.beginPath(); g.moveTo(680, 620); g.lineTo(840, 620); g.stroke(); }); // capacete
  glow("#5ff0ff", () => { for (let i = 0; i < 4; i++) { g.beginPath(); g.arc(240 + i * 180, 1040, 46, 0, 7); g.stroke(); } g.beginPath(); g.moveTo(240, 1040); g.lineTo(780, 1040); g.stroke(); }); // drones
});
const metalPanel = () => canvasTex(512, 512, (g) => {
  g.fillStyle = "#6f7784"; g.fillRect(0, 0, 512, 512);
  g.strokeStyle = "rgba(20,24,30,0.55)"; g.lineWidth = 6;
  for (let y = 0; y <= 512; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); }
  g.fillStyle = "rgba(255,255,255,0.08)"; for (let y = 8; y < 512; y += 64) g.fillRect(0, y, 512, 10);
}, [1, 1]);
const hexTex = () => canvasTex(512, 512, (g) => {
  g.clearRect(0, 0, 512, 512); g.strokeStyle = "rgba(140,235,255,0.9)"; g.lineWidth = 3;
  const r = 32, w = r * Math.sqrt(3);
  for (let row = -1; row < 12; row++) for (let col = -1; col < 10; col++) {
    const cx = col * w + (row % 2) * w / 2, cy = row * r * 1.5;
    g.beginPath(); for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + (i * Math.PI) / 3; g.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a)); } g.closePath(); g.stroke();
  }
}, [6, 3]);
const windowGlowTex = () => canvasTex(256, 256, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, "#ffd88a"); gr.addColorStop(1, "#f3a957"); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "rgba(120,60,30,0.35)"; g.fillRect(0, 0, 60, 256); g.fillRect(196, 0, 60, 256); // cortinas
  g.fillStyle = "#3b2a2a"; g.fillRect(124, 0, 8, 256); g.fillRect(0, 124, 256, 8);
});
const poolTex = () => canvasTex(256, 256, (g) => {
  const gr = g.createRadialGradient(128, 128, 0, 128, 128, 128); gr.addColorStop(0, "rgba(255,196,110,0.55)"); gr.addColorStop(1, "rgba(255,196,110,0)");
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
});

type Screen = { mat: THREE.MeshBasicMaterial; key: string; w: number; h: number; tex: Map<string, THREE.CanvasTexture> };

export class World {
  root = new THREE.Group();
  private sets: Record<SetId, THREE.Group>;
  private pool = new Pool();
  private actors: Actor[] = []; private fxs: Fx[] = [];
  private sun = new THREE.DirectionalLight("#ffffff", 2.4);
  private hemi = new THREE.HemisphereLight("#d8dcff", "#5a5060", 0.5);
  // peças animadas
  private doorSt = new THREE.Group(); private doorIn = new THREE.Group();
  private shutters: THREE.Mesh[] = []; private houseMats: THREE.Material[] = []; private dome!: THREE.Mesh;
  private panels: THREE.Group[] = []; private turret: THREE.Object3D | null = null; private car = new THREE.Group();
  private fan = new THREE.Group(); private podGlow!: THREE.MeshBasicMaterial; private alarmLights: THREE.MeshBasicMaterial[] = [];
  private screens: Screen[] = []; private fly = new THREE.Group(); private secLed!: THREE.MeshBasicMaterial;
  private porch!: THREE.MeshBasicMaterial; private winMats: THREE.MeshBasicMaterial[] = [];
  private frustum = new THREE.Frustum(); private m4 = new THREE.Matrix4();

  constructor(private kit: Kit) {
    const R = this.root;
    R.add(this.hemi);
    this.sun.castShadow = true; this.sun.shadow.mapSize.set(2048, 2048); R.add(this.sun, this.sun.target);
    const mk = () => { const g = new THREE.Group(); R.add(g); return g; };
    this.sets = { rua: mk(), sala: mk(), garagem: mk(), subsolo: mk(), lab: mk() };
    this.buildStreet(this.sets.rua);
    this.buildSala(this.sets.sala);
    this.buildGarage(this.sets.garagem);
    this.buildBasement(this.sets.subsolo);
    this.buildLab(this.sets.lab);
  }

  /** coloca um modelo Kenney com a base no chão e o centro em (x, z) */
  private put(name: string, parent: THREE.Object3D, x: number, y: number, z: number, s: number | [number, number, number], ry = 0, recolor: Record<string, string> = {}) {
    const o = this.kit.glb[name]; if (!o) return null;
    const c = o.clone(true);
    c.traverse((n) => {
      const m = n as THREE.Mesh;
      if (!m.isMesh) return;
      const src = (Array.isArray(m.material) ? m.material[0] : m.material) as THREE.MeshStandardMaterial;
      const col = recolor[src.name];
      m.material = lam(`k_${name}_${src.name}_${col ?? ""}`, src.map && !col ? { map: src.map, color: src.color } : { color: col ?? src.color });
      m.castShadow = true; m.receiveShadow = true;
    });
    const bb = BOXES[name];
    const inner = new THREE.Group(); inner.add(c);
    c.position.set(-(bb[0][0] + bb[1][0]) / 2, -bb[0][1], -(bb[0][2] + bb[1][2]) / 2);
    const g = new THREE.Group(); g.add(inner);
    const sc = typeof s === "number" ? [s, s, s] : s; g.scale.set(sc[0], sc[1], sc[2]);
    g.rotation.y = ry; g.position.set(x, y, z); parent.add(g);
    return g;
  }

  // ======================= RUA =======================
  private buildStreet(P: THREE.Group) {
    const tx = this.kit.tex;
    const sky = new THREE.Mesh(new THREE.SphereGeometry(95, 48, 24), new THREE.MeshBasicMaterial({ map: skyTex(), side: THREE.BackSide, fog: false }));
    sky.position.set(0, -12, 0); noink(sky); P.add(sky);
    mesh(new THREE.PlaneGeometry(160, 120).rotateX(-Math.PI / 2), lam("grass", { color: "#2c4330" }), P, false);
    mesh(box(-70, 0, 3, 70, 0.02, 10), lam("asphalt", { map: rep(tx.Asphalt033, 35, 2), color: "#7d8090" }), P, false);
    for (let x = -68; x < 68; x += 4) mesh(box(x, 0.02, 6.42, x + 2, 0.026, 6.58), lam("dash", { color: "#e8d27a" }), P, false);
    const conc = lam("sidewalk", { map: rep(tx.Concrete049, 30, 1), color: "#b9bccb" });
    mesh(box(-70, 0, 0.6, 70, 0.12, 3), conc, P); mesh(box(-70, 0, 10, 70, 0.12, 12.4), conc, P);
    mesh(box(-70, 0, 2.9, 70, 0.14, 3.0), lam("curb", { color: "#cfd1da" }), P);
    // quintal e caminho
    mesh(box(-4.6, 0, -2, 4.6, 0.03, 0.6), lam("lawn", { color: "#355238" }), P, false);
    mesh(box(-0.6, 0, -2, 0.6, 0.05, 0.6), lam("path", { map: rep(tx.PavingStones151, 1, 2), color: "#c7b8a6" }), P, false);
    // cerquinha baixa com portão aberto
    const fence = lam("fence", { color: "#ece7dc" });
    for (const [a, b] of [[-4.5, -0.75], [0.75, 4.5]]) {
      mesh(box(a, 0.45, 0.42, b, 0.52, 0.48), fence, P); mesh(box(a, 0.2, 0.42, b, 0.26, 0.48), fence, P);
      for (let x = a; x <= b + 0.01; x += 0.25) mesh(box(x - 0.03, 0, 0.41, x + 0.03, 0.7, 0.49), fence, P);
    }
    // ---- casa do Davi (térrea, parede da frente em z = -2) ----
    const wallM = lam("houseWall", { map: rep(tx.Bricks105, 3, 1.2), color: "#e8d6c4" }), trim = lam("trim", { color: "#f3efe6" });
    const roofM = lam("roof", { color: "#7a3b32" });
    this.houseMats.push(wallM, trim, roofM);
    const H = 3.0, Z = -2;
    // parede da frente com buraco da porta (x -0.5..0.5) e das janelas (x ±2.0..3.2, y 1.0..2.2)
    for (const g of [box(-4.5, 0, Z - 0.2, -3.2, H, Z), box(-2.0, 0, Z - 0.2, -0.5, H, Z), box(0.5, 0, Z - 0.2, 2.0, H, Z), box(3.2, 0, Z - 0.2, 4.5, H, Z),
      box(-3.2, 0, Z - 0.2, -2.0, 1.0, Z), box(-3.2, 2.2, Z - 0.2, -2.0, H, Z), box(2.0, 0, Z - 0.2, 3.2, 1.0, Z), box(2.0, 2.2, Z - 0.2, 3.2, H, Z), box(-0.5, 2.1, Z - 0.2, 0.5, H, Z)]) mesh(g, wallM, P);
    mesh(box(-4.5, 0, -9, -4.3, H, Z), wallM, P); mesh(box(4.3, 0, -9, 4.5, H, Z), wallM, P); mesh(box(-4.5, 0, -9.2, 4.5, H, -9), wallM, P);
    const roofShape = new THREE.Shape([new THREE.Vector2(-9.6 / 2 - 0.1, 0), new THREE.Vector2(0, 1.7), new THREE.Vector2(9.6 / 2 + 0.1, 0)].map((v) => new THREE.Vector2(v.y, v.x)));
    void roofShape;
    const roofG = new THREE.BufferGeometry();
    const rv = [-4.9, H, -1.6, 4.9, H, -1.6, 0, H + 1.7, -1.6, -4.9, H, -9.6, 4.9, H, -9.6, 0, H + 1.7, -9.6];
    roofG.setAttribute("position", new THREE.Float32BufferAttribute(rv, 3));
    roofG.setIndex([0, 1, 2, 5, 4, 3, 0, 2, 5, 0, 5, 3, 1, 4, 5, 1, 5, 2]); roofG.computeVertexNormals();
    mesh(roofG, roofM, P);
    mesh(box(-4.6, H - 0.05, -9.4, 4.6, H + 0.06, -1.8), trim, P);
    // janelas acesas (some quando as de aço descem) e moldura
    for (const sx of [-1, 1]) {
      const wm = new THREE.MeshBasicMaterial({ map: windowGlowTex(), color: new THREE.Color(1.25, 1.2, 1.1) }); this.winMats.push(wm);
      const w = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.2), wm); w.position.set(sx * 2.6, 1.6, Z - 0.15); P.add(w);
      for (const g of [box(sx * 2.6 - 0.66, 0.94, Z - 0.05, sx * 2.6 + 0.66, 1.02, Z + 0.06), box(sx * 2.6 - 0.66, 2.18, Z - 0.05, sx * 2.6 + 0.66, 2.26, Z + 0.04)]) mesh(g, trim, P);
      // janela de aço: caixa em cima e chapa que desce
      mesh(box(sx * 2.6 - 0.7, 2.26, Z, sx * 2.6 + 0.7, 2.5, Z + 0.2), lam("shBox", { color: "#4f5662" }), P);
      const sh = mesh(new THREE.BoxGeometry(1.36, 1.26, 0.04).translate(0, -0.63, 0), lam("shutter", { map: metalPanel(), color: "#c3c9d3" }), P);
      sh.position.set(sx * 2.6, 2.27, Z + 0.1); sh.scale.y = 0.001; this.shutters.push(sh);
    }
    // porta (dobradiça na esquerda, abre para dentro) + corredor aceso atrás
    this.doorSt.position.set(-0.5, 0, Z - 0.1); P.add(this.doorSt);
    mesh(box(0, 0, -0.03, 1.0, 2.1, 0.03), lam("doorWood", { color: "#7a4a2c" }), this.doorSt);
    mesh(box(0.1, 0.25, 0.03, 0.9, 1.0, 0.05), lam("doorPanel", { color: "#8e5a36" }), this.doorSt); mesh(box(0.1, 1.15, 0.03, 0.9, 1.95, 0.05), lam("doorPanel", { color: "#8e5a36" }), this.doorSt);
    mesh(new THREE.SphereGeometry(0.035, 12, 8).translate(0.85, 1.05, 0.06), lam("knob", { color: "#d9b44a" }), this.doorSt);
    const hall = lam("hall", { color: "#f0c890" });
    mesh(box(-0.9, 0, -4.6, 0.9, 0.02, Z - 0.2), lam("hallFloor", { map: rep(tx.Planks040, 1, 2), color: "#c79a6a" }), P, false);
    mesh(box(-0.95, 0, -4.6, -0.9, 2.6, Z - 0.2), hall, P); mesh(box(0.9, 0, -4.6, 0.95, 2.6, Z - 0.2), hall, P);
    mesh(box(-0.9, 0, -4.65, 0.9, 2.6, -4.6), hall, P); mesh(box(-0.9, 2.55, -4.6, 0.9, 2.6, Z - 0.2), hall, P);
    for (const g of [box(-0.62, 0, Z - 0.02, -0.5, 2.22, Z + 0.06), box(0.5, 0, Z - 0.02, 0.62, 2.22, Z + 0.06), box(-0.62, 2.1, Z - 0.02, 0.62, 2.22, Z + 0.06)]) mesh(g, trim, P);
    mesh(box(-0.8, 0, Z, 0.8, 0.12, Z + 0.6), lam("step", { color: "#a9a4a0" }), P);
    this.porch = glowMat("#ffd88a", 2.2); const pl = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 8), this.porch); pl.position.set(0.85, 2.3, Z + 0.1); P.add(pl);
    const pool = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.2).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: poolTex(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    pool.position.set(0.3, 0.07, Z + 1.0); noink(pool); P.add(pool);
    // câmera de segurança na quina
    mesh(box(4.05, 2.55, Z + 0.0, 4.35, 2.7, Z + 0.35), lam("secCam", { color: "#e9ecf2" }), P);
    this.secLed = glowMat("#ff3b30", 3); const led = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 6), this.secLed); led.position.set(4.2, 2.62, Z + 0.37); P.add(led);
    // garagem anexa
    mesh(box(4.5, 0, -9, 8.2, 2.8, -3), wallM, P); mesh(box(4.4, 2.8, -9.2, 8.3, 2.95, -2.9), trim, P);
    mesh(box(4.9, 0, -3.02, 7.8, 2.3, -2.96), lam("garDoor", { map: metalPanel(), color: "#d9dde4" }), P);
    mesh(box(4.9, 0, -3, 7.8, 0.03, 0.6), lam("drive", { color: "#8f8f96" }), P, false);
    // cúpula do cofre (camuflagem e bloqueio de sinal)
    this.dome = new THREE.Mesh(new THREE.SphereGeometry(7.5, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ map: hexTex(), color: new THREE.Color(0.6, 1.4, 1.8), transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
    this.dome.position.set(1.6, 0, -5.6); this.dome.scale.set(1.05, 0.72, 0.72); noink(this.dome); P.add(this.dome);
    // vizinhos (Kenney Suburban) dos dois lados e do outro lado da rua
    const S = 5.6;
    this.put("sub/building-type-b.glb", P, -14, 0, -5.5, S); this.put("sub/building-type-d.glb", P, -25, 0, -5.5, S);
    this.put("sub/building-type-c.glb", P, 15, 0, -5.5, S); this.put("sub/building-type-e.glb", P, 25, 0, -5.5, S);
    this.put("sub/building-type-k.glb", P, -22, 0, 17.5, S, Math.PI); this.put("sub/building-type-a.glb", P, -11, 0, 17.5, S, Math.PI);
    this.put("sub/building-type-n.glb", P, 1, 0, 17.5, S, Math.PI); this.put("sub/building-type-f.glb", P, 13, 0, 17.5, S, Math.PI); this.put("sub/building-type-l.glb", P, 24, 0, 17.5, S, Math.PI);
    for (const [x, z, s] of [[-8, -1, 5.5], [9.5, -1.2, 6.5], [-19, 0, 6], [20, 0, 5.5], [-6, 14.5, 6], [7, 14.5, 5], [-31, -1, 6]]) this.put("sub/tree-large.glb", P, x, 0, z, s);
    // postes com poça de luz
    for (const x of [-31, -26, -21, -16, -11, -6, 6, 16]) {
      this.put("roads/light-square.glb", P, x, 0.12, 2.85, 7.6, Math.PI);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8), glowMat("#ffd79a", 3)); head.position.set(x, 4.45, 4.3); P.add(head);
      const pl2 = new THREE.Mesh(new THREE.PlaneGeometry(6.5, 6.5).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: poolTex(), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
      pl2.position.set(x, 0.15, 3.9); noink(pl2); P.add(pl2);
    }
    // carros: a van do professor e um sedã do outro lado
    this.put("car/van.glb", P, -15.6, 0, 4.7, [1.25, 1.25, 1.85], Math.PI / 2, {});
    this.put("car/sedan.glb", P, 9, 0, 8.6, [1.2, 1.1, 1.7], -Math.PI / 2);
  }

  // ======================= SALA (x = 100) =======================
  private buildSala(P: THREE.Group) {
    const X = SET_X.sala, tx = this.kit.tex;
    const wall = lam("salaWall", { color: "#e9d6b8" }), floor = lam("salaFloor", { map: rep(tx.Planks040, 4, 3), color: "#d6a877" }), ceil = lam("salaCeil", { color: "#f1e8da" });
    roomShell(P, X - 4, X + 4, -3, 3.5, 2.7, wall, floor, ceil);
    // parede do fundo com a porta da rua (x -0.5..0.5)
    for (const g of [box(X - 4, 0, -3.1, X - 0.5, 2.7, -3), box(X + 0.5, 0, -3.1, X + 4, 2.7, -3), box(X - 0.5, 2.1, -3.1, X + 0.5, 2.7, -3)]) mesh(g, wall, P);
    const out = new THREE.Mesh(new THREE.PlaneGeometry(3, 3), new THREE.MeshBasicMaterial({ color: "#151b3a" })); out.position.set(X, 1.3, -3.6); P.add(out);
    this.doorIn.position.set(X - 0.5, 0, -3.02); P.add(this.doorIn);
    mesh(box(0, 0, -0.03, 1.0, 2.1, 0.03), lam("doorWood", { color: "#7a4a2c" }), this.doorIn);
    mesh(box(0.1, 0.25, 0.03, 0.9, 1.0, 0.05), lam("doorPanel", { color: "#8e5a36" }), this.doorIn); mesh(box(0.1, 1.15, 0.03, 0.9, 1.95, 0.05), lam("doorPanel", { color: "#8e5a36" }), this.doorIn);
    mesh(new THREE.SphereGeometry(0.035, 12, 8).translate(0.85, 1.05, 0.06), lam("knob", { color: "#d9b44a" }), this.doorIn);
    const trim = lam("trim", { color: "#f3efe6" });
    for (const g of [box(X - 0.62, 0, -3.0, X - 0.5, 2.22, -2.92), box(X + 0.5, 0, -3.0, X + 0.62, 2.22, -2.92), box(X - 0.62, 2.1, -3.0, X + 0.62, 2.22, -2.92)]) mesh(g, trim, P);
    mesh(box(X - 4, 0, -2.99, X + 4, 0.1, -2.95), trim, P);
    // janela na parede direita
    const win = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.2), new THREE.MeshBasicMaterial({ color: "#1d2754" })); win.rotation.y = -Math.PI / 2; win.position.set(X + 3.99, 1.55, 0.6); P.add(win);
    for (const g of [box(X + 3.9, 0.9, -0.15, X + 4, 0.96, 1.35), box(X + 3.9, 2.14, -0.15, X + 4, 2.2, 1.35)]) mesh(g, trim, P);
    mesh(box(X + 3.85, 0.85, -0.35, X + 3.95, 2.3, -0.05), lam("curtain", { color: "#b5473c" }), P); mesh(box(X + 3.85, 0.85, 1.25, X + 3.95, 2.3, 1.55), lam("curtain", { color: "#b5473c" }), P);
    // móveis
    this.put("furn/loungeSofa.glb", P, X - 3.35, 0, 0.6, 2.0, Math.PI / 2);
    this.put("furn/rugRectangle.glb", P, X - 0.5, 0.005, 0.6, 1.8, Math.PI / 2, { carpet: "#a8463c" });
    this.put("furn/tableCoffee.glb", P, X - 1.9, 0, 0.6, 2.0, Math.PI / 2);
    this.put("furn/cabinetTelevision.glb", P, X + 3.6, 0, 2.3, 2.0, -Math.PI / 2);
    this.put("furn/televisionModern.glb", P, X + 3.65, 0.62, 2.3, 2.0, -Math.PI / 2);
    this.put("furn/bookcaseOpen.glb", P, X + 2.6, 0, -2.75, 2.2);
    this.put("furn/coatRackStanding.glb", P, X - 1.3, 0, -2.6, 2.2);
    this.put("furn/pottedPlant.glb", P, X + 1.1, 0, -2.7, 2.0);
    this.put("furn/lampRoundFloor.glb", P, X - 3.45, 0, -2.25, 1.9);
    this.put("furn/sideTable.glb", P, X - 3.4, 0, -1.2, 1.7, Math.PI / 2);
    // quadro na parede
    mesh(box(X + 1.5, 1.3, -2.99, X + 2.3, 1.9, -2.95), lam("frame", { color: "#3a3f52" }), P); mesh(box(X + 1.56, 1.36, -2.95, X + 2.24, 1.84, -2.94), lam("pic", { color: "#e0b25a" }), P);
    // a mosca-robô de 5 mm na parede ao lado do abajur (final)
    const flyM = lam("fly", { color: "#2c3038" }), wing = new THREE.MeshBasicMaterial({ color: "#cfe8ff", transparent: true, opacity: 0.55, side: THREE.DoubleSide });
    mesh(new THREE.SphereGeometry(0.0025, 12, 8).scale(1, 0.6, 0.45), flyM, this.fly, false);
    mesh(new THREE.SphereGeometry(0.0013, 10, 8).translate(0.0026, 0, 0), flyM, this.fly, false);
    for (const s of [-1, 1]) { const wg = new THREE.Mesh(new THREE.PlaneGeometry(0.004, 0.0016), wing); wg.position.set(-0.001, 0.0012, s * 0.0016); wg.rotation.set(Math.PI / 2, 0, s * 0.4); this.fly.add(wg); }
    const eye = glowMat("#ff3b30", 4); for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.0006, 6, 4), eye); e.position.set(0.0034, 0.0004, s * 0.0008); this.fly.add(e); }
    this.fly.position.set(X - 4 + 0.0012, 1.575, -2.1); this.fly.rotation.set(0, 0, -Math.PI / 2); // pousada na parede, cabeça para baixo
    noink(this.fly); P.add(this.fly);
  }

  // ======================= GARAGEM (x = 200) =======================
  private buildGarage(P: THREE.Group) {
    const X = SET_X.garagem, tx = this.kit.tex;
    const wall = lam("garWall", { map: rep(tx.Concrete049, 3, 1), color: "#c4c7cf" }), floor = lam("garFloor", { map: rep(tx.Concrete049, 3, 4), color: "#9a9ca6" }), ceil = lam("garCeil", { color: "#d7d9de" });
    roomShell(P, X - 3.5, X + 3.5, -3.5, 6.0, 3.0, wall, floor, ceil);
    mesh(box(X - 3.5, 2.7, -3.55, X + 3.5, 3.0, -3.3), wall, P);
    mesh(box(X - 3.5, 0, -3.62, X + 3.5, 3.0, -3.55), wall, P);
    mesh(box(X - 3.5, 0, 6.0, X + 3.5, 3.0, 6.1), lam("garDoorIn", { map: metalPanel(), color: "#d9dde4" }), P);
    // três paredes giratórias: A (ferramentas) pra frente, B (invenções) atrás
    const pegM = new THREE.MeshLambertMaterial({ map: pegTex() }); twoTone(pegM);
    const invM = new THREE.MeshBasicMaterial({ map: invTex(), color: new THREE.Color(1.15, 1.15, 1.15) });
    const edge = lam("panelEdge", { color: "#5a5f6a" });
    for (const cx of [-2.2, 0, 2.2]) {
      const g = new THREE.Group(); g.position.set(X + cx, 0, -3.42); P.add(g);
      mesh(new THREE.BoxGeometry(2.14, 2.6, 0.12).translate(0, 1.35, 0), [edge, edge, edge, edge, pegM, invM], g);
      this.panels.push(g);
    }
    // botão no pedestal
    mesh(box(X - 0.78, 0, 1.25, X - 0.53, 1.0, 1.5), lam("ped", { color: "#3a3f4a" }), P);
    const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.05, 20), glowMat("#ff3b30", 2.2)); btn.position.set(X - 0.655, 1.03, 1.375); P.add(btn);
    // carro (frente virada para as paredes, gira pelo eixo de trás quando o Davi levanta)
    this.car.position.set(X + 2.4, 0, 3.1); P.add(this.car);
    this.put("car/sedan.glb", this.car, 0, 0, -1.5, [1.2, 1.12, 1.68], Math.PI, { });
    // bancada lateral e luzes no teto
    mesh(box(X - 3.45, 0.85, 1.4, X - 2.75, 0.92, 4.4), lam("bench", { color: "#8a5a3a" }), P);
    for (const z of [1.5, 4.3]) mesh(box(X - 3.4, 0, z - 0.04, X - 2.8, 0.85, z + 0.04), lam("bench", { color: "#8a5a3a" }), P);
    this.put("furn/cardboardBoxClosed.glb", P, X - 3.1, 0.92, 2.2, 1.6); this.put("furn/cardboardBoxOpen.glb", P, X - 3.1, 0, 4.9, 2.0);
    for (const z of [-1.5, 1.5, 4.0]) { const l = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.05, 0.12), glowMat("#f4f8ff", 2.5)); l.position.set(X, 2.97, z); P.add(l); }
    this.turret = this.put("space/turret_single.glb", P, X + 1.0, 0, -2.4, 1.4, -Math.PI * 0.75);
  }

  // ======================= SUBSOLO (x = 300) =======================
  private buildBasement(P: THREE.Group) {
    const X = SET_X.subsolo, tx = this.kit.tex;
    const wall = lam("subWall", { map: rep(tx.Concrete049, 3, 1), color: "#a7adbb" }), floor = lam("subFloor", { map: rep(tx.Tiles139, 4, 4), color: "#8e94a2" }), ceil = lam("subCeil", { color: "#7f8592" });
    roomShell(P, X - 4, X + 4, -3.5, 3.5, 2.6, wall, floor, ceil);
    mesh(box(X - 4, 0, -3.6, X + 4, 2.6, -3.5), wall, P);
    this.put("furn/stairs.glb", P, X - 3.2, 0, 2.3, [1.9, 1.95, 1.9], Math.PI / 2);
    // telas na parede do fundo
    const scr = (cx: number, cy: number, w: number, h: number, pw: number, ph: number) => {
      mesh(box(cx - w / 2 - 0.04, cy - h / 2 - 0.04, -3.5, cx + w / 2 + 0.04, cy + h / 2 + 0.04, -3.44), lam("bezel", { color: "#1c1f26" }), P);
      const m = new THREE.MeshBasicMaterial({ color: "#ffffff" }), s = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m);
      s.position.set(cx, cy, -3.435); noink(s); P.add(s);
      this.screens.push({ mat: m, key: "", w: pw, h: ph, tex: new Map() });
    };
    scr(X + 0.2, 1.75, 1.5, 0.85, 1024, 580);
    scr(X - 1.3, 2.13, 0.92, 0.52, 512, 290); scr(X + 1.7, 2.13, 0.92, 0.52, 512, 290);
    scr(X - 1.3, 1.37, 0.92, 0.52, 512, 290); scr(X + 1.7, 1.37, 0.92, 0.52, 512, 290);
    // bancada de trabalho embaixo das telas
    const top = lam("wb", { color: "#4a4f5c" });
    mesh(box(X - 0.75, 0.88, -3.42, X + 1.15, 0.93, -2.6), top, P);
    for (const x of [X - 0.7, X + 1.1]) mesh(box(x - 0.03, 0, -3.4, x + 0.03, 0.88, -2.62), top, P);
    this.put("furn/computerKeyboard.glb", P, X + 0.2, 0.93, -2.8, 2.0); this.put("space/weapon_gun.glb", P, X + 0.8, 0.93, -3.05, 1.5, 0.6);
    // química: bancada, frascos, coifa e exaustor
    mesh(box(X + 2.6, 0.88, -3.45, X + 3.95, 0.94, -0.8), lam("chemTop", { color: "#e9ecef" }), P);
    mesh(box(X + 2.6, 0, -3.45, X + 3.95, 0.88, -0.8), lam("chemCab", { color: "#5e6676" }), P);
    const glass = new THREE.MeshBasicMaterial({ color: "#cfe8ff", transparent: true, opacity: 0.35, depthWrite: false });
    [["#7dffb0", -3.0], ["#ff6ad5", -2.55], ["#5ff0ff", -2.1], ["#ffcf4a", -1.6], ["#7dffb0", -1.2]].forEach(([c, z], i) => {
      const x = X + 3.05 + (i % 2) * 0.35, hgt = 0.18 + 0.08 * (i % 3);
      const liq = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.065, hgt * 0.55, 16), glowMat(c as string, 1.6)); liq.position.set(x, 0.94 + hgt * 0.275, z as number); noink(liq); P.add(liq);
      const gl = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.07, hgt, 16, 1, true), glass); gl.position.set(x, 0.94 + hgt / 2, z as number); noink(gl); P.add(gl);
    });
    const hood = lam("hood", { color: "#b8bec9" });
    mesh(box(X + 2.5, 1.95, -3.45, X + 3.98, 2.05, -0.75), hood, P); mesh(box(X + 2.75, 2.05, -3.4, X + 3.95, 2.6, -1.0), hood, P);
    mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.08, 28).rotateZ(Math.PI / 2).translate(X + 3.97, 2.28, -2.1), lam("fanRing", { color: "#3a3f4a" }), P);
    this.fan.position.set(X + 3.92, 2.28, -2.1); P.add(this.fan);
    for (let i = 0; i < 5; i++) { const b = mesh(new THREE.BoxGeometry(0.02, 0.26, 0.09).translate(0, 0.13, 0), lam("blade", { color: "#d4d9e2" }), this.fan); b.rotation.x = (i * Math.PI * 2) / 5; }
    // tubo do androide
    const [px, , pz] = POD;
    const metal = lam("podMetal", { map: rep(tx.Metal063, 2, 1), color: "#c9ced8" });
    mesh(new THREE.CylinderGeometry(0.6, 0.66, 0.2, 40).translate(px, 0.1, pz), metal, P);
    mesh(new THREE.CylinderGeometry(0.62, 0.6, 0.28, 40).translate(px, 2.28, pz), metal, P);
    this.podGlow = glowMat("#5ff0ff", 2.2);
    for (const y of [0.21, 2.13]) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.02, 8, 48).rotateX(Math.PI / 2), this.podGlow); r.position.set(px, y, pz); noink(r); P.add(r); }
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 1.92, 40, 1, true), new THREE.MeshBasicMaterial({ color: "#a6f2ff", transparent: true, opacity: 0.13, depthWrite: false, side: THREE.DoubleSide }));
    tube.position.set(px, 1.17, pz); noink(tube); P.add(tube);
    // máquinas e luzes de alarme
    this.put("space/machine_generatorLarge.glb", P, X - 3.3, 0, -0.4, 1.4, Math.PI / 2);
    this.put("space/machine_wireless.glb", P, X - 3.3, 0, -3.0, 1.3, Math.PI / 2);
    this.put("space/barrels.glb", P, X + 3.4, 0, 1.6, 1.5);
    this.put("space/machine_barrel.glb", P, X + 2.2, 0, 2.8, 1.3);
    for (const [x, z] of [[X - 3.9, -1.8], [X + 3.9, 0.4]]) { const m = glowMat("#5a1b18", 1); this.alarmLights.push(m); const l = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 8), m); l.position.set(x, 2.35, z); P.add(l); }
    for (const z of [-2.0, 1.0]) { const l = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.04, 0.1), glowMat("#e6f6ff", 2.2)); l.position.set(X, 2.57, z); P.add(l); }
  }

  // ======================= LABORATÓRIO DA FACULDADE (x = 400) =======================
  private buildLab(P: THREE.Group) {
    const X = SET_X.lab, tx = this.kit.tex;
    const wall = lam("labWall", { color: "#e6ebef" }), floor = lam("labFloor", { map: rep(tx.Tiles139, 4, 4), color: "#d9dde2" }), ceil = lam("labCeil", { color: "#f4f6f8" });
    roomShell(P, X - 4, X + 4, -3, 4, 3, wall, floor, ceil);
    mesh(box(X - 4, 0, -3.1, X + 4, 3, -3), wall, P);
    const win = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.3), glowMat("#cfe6ff", 1.3)); win.position.set(X - 1.6, 1.8, -2.99); P.add(win);
    for (const g of [box(X - 2.95, 1.12, -3.0, X - 0.25, 1.18, -2.9), box(X - 1.63, 1.15, -3.0, X - 1.57, 2.45, -2.92)]) mesh(g, lam("labTrim", { color: "#9aa3b2" }), P);
    mesh(box(X - 1.2, 0.88, -1.4, X + 1.2, 0.94, -0.6), lam("labTop", { color: "#2f343e" }), P);
    mesh(box(X - 1.2, 0, -1.4, X + 1.2, 0.88, -0.62), lam("labCab", { color: "#f2f4f6" }), P);
    // microscópio
    const mic = lam("mic", { color: "#e9ecf2" }), dark = lam("micDark", { color: "#2a2e36" });
    mesh(box(X + 0.45, 0.94, -1.15, X + 0.75, 0.98, -0.9), mic, P); mesh(box(X + 0.66, 0.98, -1.12, X + 0.72, 1.3, -1.06), mic, P);
    mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.2, 12).rotateZ(0.5).translate(X + 0.62, 1.32, -1.05), dark, P);
    // estante com frascos
    mesh(box(X + 1.6, 0, -2.95, X + 3.4, 2.2, -2.6), lam("shelf", { color: "#c9b08a" }), P);
    for (let i = 0; i < 6; i++) { const c = ["#7dffb0", "#5ff0ff", "#ffcf4a", "#ff6ad5"][i % 4]; const b = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.22, 12), lam(`jar${c}`, { color: c })); b.position.set(X + 1.8 + i * 0.28, 1.25 + (i % 2) * 0.6, -2.55); P.add(b); }
    for (const z of [-1, 2]) { const l = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.05, 0.14), glowMat("#ffffff", 2)); l.position.set(X, 2.97, z); P.add(l); }
    mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.45, 8).translate(X - 0.8, 1.16, -1.2), dark, P);
    const lampHead = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), glowMat("#fff1c8", 2.5)); lampHead.rotation.x = Math.PI; lampHead.position.set(X - 0.8, 1.4, -1.05); P.add(lampHead);
  }

  private actor(i: number) { while (this.actors.length <= i) this.actors.push(new Actor(this.root)); return this.actors[i]; }
  private fx(i: number) { while (this.fxs.length <= i) this.fxs.push(new Fx(this.root)); return this.fxs[i]; }

  /** escolhe a textura de cada tela do subsolo pelo plano */
  private updateScreens(id: number, f: number) {
    const t = f / FPS;
    const big: ScreenKind = id === 35 ? "faculdade" : id === 40 ? "alerta" : id === 47 ? "trio" : [39, 43, 51].includes(id) ? (id === 51 && t >= T.vazia - 0.3 ? "portaVazia" : "porta")
      : id < 29 ? "planta" : id <= 32 ? "androide" : "porta";
    const kinds: ScreenKind[] = [big, "camRua", "camGaragem", "camSala", "camTubo"];
    this.screens.forEach((s, i) => {
      const k = kinds[i], sec = Math.floor(t), key = `${k}|${sec}`;
      if (s.key === key) return;
      let tex = s.tex.get(key);
      if (!tex) {
        tex = canvasTex(s.w, s.h, (g) => drawScreen(g, k, s.w, s.h, sec));
        if (s.tex.size > 6) { const first = s.tex.keys().next().value as string; s.tex.get(first)!.dispose(); s.tex.delete(first); }
        s.tex.set(key, tex);
      }
      s.mat.map = tex; s.mat.needsUpdate = true; s.key = key;
    });
  }

  update(id: number, f: number, cam: THREE.PerspectiveCamera) {
    const t = f / FPS, shot = shotAt(f), set = shot.set;
    const c = camAt(id, f);
    cam.position.set(...c.pos); cam.up.set(0, 1, 0); cam.lookAt(...c.look); cam.rotateZ(c.roll);
    cam.fov = c.fov; cam.near = id === 54 ? 0.005 : 0.05; cam.far = set === "rua" ? 220 : 40; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    cam.layers.enable(NOINK);
    for (const k of Object.keys(this.sets) as SetId[]) this.sets[k].visible = k === set;
    const focus = new THREE.Vector3(...c.look);

    // ---- luz do cenário ----
    const L = LIGHT[set];
    let dim = 1;
    if (id === 6) dim = t < T.quebrou ? 0.55 + 0.25 * Math.abs(Math.sin(t * 23)) * (Math.sin(t * 3.1) > 0.4 ? 1 : 0.3) : 0.42; // luz piscando
    if (id === 7) dim = 0.5 + 0.5 * smooth((t - T.da) / 0.4);
    if ([24, 25].includes(id)) dim = 0.62;
    if (id === 54) dim = 0.45;
    const alarm = (id === 40 || id === 41 && t < 162) ? 0.5 + 0.5 * Math.sin(t * 14) : 0;
    this.sun.color.set(L.col); this.sun.intensity = L.int * dim;
    this.sun.position.copy(focus).addScaledVector(L.dir, 12); this.sun.target.position.copy(focus);
    const sc = this.sun.shadow.camera, ext = set === "rua" ? 9 : 5;
    sc.left = -ext; sc.right = ext; sc.top = ext; sc.bottom = -ext; sc.near = 0.5; sc.far = 30; sc.updateProjectionMatrix();
    this.sun.shadow.bias = -0.0004; this.sun.shadow.normalBias = 0.02;
    TONE.uLitCol.value.set(L.lit[0] * dim + alarm * 0.5, L.lit[1] * dim, L.lit[2] * dim); TONE.uShadeCol.value.set(L.shade[0] * dim + alarm * 0.25, L.shade[1] * dim, L.shade[2] * dim);
    TONE.uShadeLift.value.set(L.lift[0], L.lift[1], L.lift[2]); TONE.uLambert.value = 0.35; TONE.uSideK.value = 0.86; TONE.uTerm.value = 0.2;
    TONE.uBounce.value.set(0.02, 0.01, 0); TONE.uSat.value = shot.gray ? 0.25 : L.sat;
    const cd = Math.max(0.55, dim);
    CHAR.uCharTint.value.set(L.char[0] * cd + alarm * 0.35, L.char[1] * cd, L.char[2] * cd); CHAR.uCharShade.value = L.charShade; CHAR.uGrad.value = 0.08;
    CHAR.uBodyGrad.value = 0.22; CHAR.uSideTint.value.set(0.88, 0.88, 0.98);
    this.hemi.intensity = 0.5 * dim;

    // ---- peças animadas ----
    const d = doorAt(f);
    this.doorSt.rotation.y = 1.55 * d;
    this.doorIn.rotation.y = -1.55 * (id === 5 ? d : 0);
    const shut = id === 13 || id >= 20 ? shutterAt(f) : 0;
    this.shutters.forEach((s) => { s.scale.y = Math.max(0.001, shut); });
    this.winMats.forEach((m) => m.color.setScalar(1.2 * (1 - shut)));
    this.porch.color.setScalar(id >= 37 && id <= 38 || id === 50 ? 2.6 : 1.2);
    const ck = id === 13 ? cloakAt(f) : 0;
    for (const m of this.houseMats) { m.transparent = ck > 0; m.opacity = 1 - ck; m.depthWrite = ck < 0.5; }
    const domeOp = id === 13 ? 0.55 * smooth((t - T.some) / 0.5) * (1 - 0.6 * smooth((t - 67.6) / 0.6)) : id === 21 || id === 53 ? 0.35 + 0.1 * Math.sin(t * 4) : 0;
    (this.dome.material as THREE.MeshBasicMaterial).opacity = domeOp; this.dome.visible = domeOp > 0.01;
    this.secLed.color.setRGB(Math.sin(t * 5) > 0 ? 4 : 0.6, 0.2, 0.15);
    const pa = panelAt(f);
    this.panels.forEach((p, i) => { p.rotation.y = pa + (pa > 0 && pa < Math.PI * 2 - 0.01 && t < T.ferramenta + 0.2 ? i * 0.0 : 0); });
    if (this.turret) this.turret.visible = t >= T.outro + 0.6;
    const lift = id === 26 ? smooth((t - 101.0) / 0.5) : 0;
    this.car.rotation.x = 0.3 * lift;
    this.fan.rotation.x = t * (id === 12 && t > T.exaustor - 0.5 ? 14 : 3);
    const pod = podAt(f);
    this.podGlow.color.setRGB(0.37 * (1 + pod), 0.94 * (1 + pod * 0.6), 1.0 * (1 + pod * 0.6));
    this.alarmLights.forEach((m) => m.color.setRGB(alarm > 0 ? 3 * alarm + 0.3 : 0.35, alarm > 0 ? 0.25 : 0.1, 0.1));
    this.fly.visible = id === 54;
    if (set === "subsolo") this.updateScreens(id, f);

    // ---- cartões: elenco + efeitos ----
    this.frustum.setFromProjectionMatrix(this.m4.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
    const right = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0);
    const light = Math.round(Math.atan2(-L.dir.y, L.dir.dot(right)) / (Math.PI / 4)) * (Math.PI / 4);
    // calçadas têm 12 cm: quem pisa nelas sobe junto (pés nunca afundam)
    const ground = (x: number, z: number) => set === "rua" && ((z >= 0.6 && z <= 3.0) || (z >= 10 && z <= 12.4)) && !(x > -0.8 && x < 0.8 && z < 0.7) ? 0.12 : 0;
    const cast = castAt(id, f).map((c) => ({ ...c, pos: [c.pos[0], c.pos[1] + ground(c.pos[0], c.pos[2]), c.pos[2]] as [number, number, number] }));
    const fxs = fxAt(id, f);
    let ai = 0;
    const used: Fx[] = [], usedA: Actor[] = [];
    for (const ci of cast) {
      const a = this.actor(ai++);
      const dist = cam.position.distanceTo(new THREE.Vector3(ci.pos[0], 1.2, ci.pos[2]));
      const [w, h, k] = dist < 3.2 ? [1800, 3000, 3.0] : dist < 9 ? [1080, 1800, 1.8] : [600, 1000, 1.0];
      const pose = { ...ci.pose, light };
      const dark = ci.dark ?? 0;
      a.r = this.pool.req(`${ci.key}|${JSON.stringify(ci.look.hair + ci.look.iris + (ci.look.bionic ?? "") + (ci.look.core ?? "") + ci.look.skin)}|${JSON.stringify(pose)}|${dark.toFixed(2)}|${ci.bag ? 1 : 0}`, w, h, k, (p: Pen) => {
        if (dark > 0.01) p.g.filter = `brightness(${(1 - 0.78 * dark).toFixed(2)}) saturate(${(1 - 0.6 * dark).toFixed(2)})`;
        if (ci.bag) bagBehind(p);
        paperHuman(p, ci.look, pose);
        p.g.filter = "none";
      });
      a.mesh.visible = true;
      a.mesh.position.set(ci.pos[0], ci.pos[1], ci.pos[2]);
      a.mesh.rotation.set(0, Math.atan2(cam.position.x - ci.pos[0], cam.position.z - ci.pos[2]), 0);
      a.mesh.scale.setScalar(ci.s);
      usedA.push(a);
      if (!ci.noBlob) fxs.push({ ...CONTACT, pos: [ci.pos[0], ci.pos[1] + 0.015, ci.pos[2]], w: 0.62 * ci.s, h: 0.42 * ci.s, flat: true });
    }
    for (let i = ai; i < this.actors.length; i++) this.actors[i].mesh.visible = false;
    let fi = 0;
    for (const p of fxs) {
      const e = this.fx(fi++);
      e.r = this.pool.req(p.key, p.cw, p.ch, 1, p.draw);
      e.use(!!p.soft);
      e.mesh.visible = true;
      e.mesh.position.set(...p.pos);
      if (p.flat) e.mesh.rotation.set(-Math.PI / 2, 0, p.rot ?? 0);
      else { e.mesh.quaternion.copy(cam.quaternion); e.mesh.rotateZ(p.rot ?? 0); }
      e.mesh.scale.set(p.w, p.h, 1);
      used.push(e);
    }
    for (let i = fi; i < this.fxs.length; i++) this.fxs[i].mesh.visible = false;
    this.pool.flush();
    for (const a of usedA) a.bind();
    for (const e of used) e.bind();

    // foco do desfoque: o personagem principal do plano (ou o ponto que a câmera olha)
    const main = cast.find((x) => x.key === "davi") ?? cast[0];
    if (main && id !== 2) focus.set(main.pos[0], main.pos[1] + 1.55 * main.s / 1.05, main.pos[2]);
    if (id === 2) focus.set(-21, 1.4, 3.6);
    if (id === 38 || id === 50) focus.set(0, 1.5, -2.45);
    void clamp01;
    return focus;
  }
}
