// Cozinha de casa à noite, com o micro-ondas feito por código (porta que abre, luz de dentro, prato que gira, visor),
// a xícara (8 cm), a água, a colher, a erupção e o rapaz (cartão 2D com o desenho do toon.ts da Torre de Pisa).
// Móveis: Kenney Furniture Kit (CC0), recoloridos. Tamanhos reais em metros.
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { staticFile } from "remotion";
import { twoTone, TONE, CHAR } from "../pisa/shade";
import { NOINK } from "../pisa/ink";
import { Pool, Actor, Fx } from "../pisa/cast";
import { getInputProps } from "remotion";
import { paperHuman, PaperPose, RAPAZ_P } from "../../base/boneco";
/** boneco de papel recortado (padrão) ou o antigo do toon.ts com --props='{"boneco":"antigo"}' */
const PAPEL = (getInputProps() as { boneco?: string }).boneco !== "antigo";
import { Pen, bodyFront, fxSplash, fxBurst, fxContact, Outfit, Expr, INK } from "../pisa/toon";
import { FPS, SHOTS, T, camAt, ovenAt, spoonAt, waterY, ERUPT, clamp01, smooth } from "./story";

export type Kit = Record<string, THREE.Object3D>;
const NAMES = ["kitchenCabinet", "kitchenCabinetUpper", "kitchenFridge", "kitchenSink", "kitchenStove", "kitchenCoffeeMachine", "kitchenBlender", "plantSmall1"];
let kitP: Promise<Kit> | null = null;
export const loadKit = () => {
  if (!kitP) {
    const loader = new GLTFLoader();
    kitP = Promise.all(NAMES.map((n) => loader.loadAsync(staticFile(`microondas/kenney/${n}.glb`)).then((g) => [n, g.scene] as const).catch(() => [n, null] as const)))
      .then((list) => Object.fromEntries(list.filter((e) => e[1]).map(([n, s]) => [n, s!])) as Kit);
  }
  return kitP;
};

// ---------------- luz da noite (lâmpada quente do teto, sombra azulada) ----------------
const NIGHT = {
  lit: [1.42, 1.2, 0.92], shade: [0.24, 0.24, 0.4], lift: [0.04, 0.05, 0.12], lambert: 0.35, sideK: 0.86, term: 0.2,
  charTint: [1.0, 0.93, 0.84], charShade: 0.86, charGrad: 0.08, bodyGrad: 0.22, sideTint: [0.86, 0.86, 0.98],
};
const LAMP_DIR = new THREE.Vector3(-0.5, 1.0, 0.8).normalize(); // de onde vem a luz (cima, frente, esquerda)

// ---------------- materiais ----------------
const mats = new Map<string, THREE.MeshLambertMaterial>();
const lam = (key: string, p: THREE.MeshLambertMaterialParameters) => {
  let m = mats.get(key);
  if (!m) { m = twoTone(new THREE.MeshLambertMaterial(p)); mats.set(key, m); }
  return m;
};
const canvasTex = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void, repeat?: [number, number]) => {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  draw(c.getContext("2d")!);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); }
  return t;
};
const RECOLOR: Record<string, string> = {
  wood: "#d9b48a", woodDark: "#9c6c46", metal: "#d6d9de", metalLight: "#f1f0ec", metalDark: "#4a4d55", metalMedium: "#80858f",
  glass: "#a9c9d8", carpetWhite: "#f3f1ec", plant: "#5aa04a", carpet: "#c9473f", _defaultMat: "#e9e6df",
};

const box = (x0: number, y0: number, z0: number, x1: number, y1: number, z1: number) =>
  new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0).translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
const mesh = (g: THREE.BufferGeometry, m: THREE.Material, parent: THREE.Object3D, shadow = true) => {
  const o = new THREE.Mesh(g, m); o.castShadow = shadow; o.receiveShadow = true; parent.add(o); return o;
};

// ---------------- texturas pintadas ----------------
const floorTex = () => canvasTex(512, 512, (g) => {
  for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { g.fillStyle = (x + y) % 2 ? "#cfc4ae" : "#e7dfcc"; g.fillRect(x * 128, y * 128, 128, 128); }
  g.strokeStyle = "rgba(90,70,50,0.35)"; g.lineWidth = 3;
  for (let i = 0; i <= 4; i++) { g.beginPath(); g.moveTo(i * 128, 0); g.lineTo(i * 128, 512); g.stroke(); g.beginPath(); g.moveTo(0, i * 128); g.lineTo(512, i * 128); g.stroke(); }
}, [5, 5]);
const tileTex = () => canvasTex(512, 256, (g) => {
  g.fillStyle = "#f4f1ea"; g.fillRect(0, 0, 512, 256);
  g.strokeStyle = "#c9c1b2"; g.lineWidth = 4;
  for (let y = 0; y <= 256; y += 64) { g.beginPath(); g.moveTo(0, y); g.lineTo(512, y); g.stroke(); }
  for (let y = 0; y < 4; y++) for (let x = (y % 2) * 32; x <= 512; x += 64) { g.beginPath(); g.moveTo(x, y * 64); g.lineTo(x, y * 64 + 64); g.stroke(); }
}, [8, 1]);
const skyTex = () => canvasTex(1024, 512, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, "#141b3d"); gr.addColorStop(0.7, "#2a3770"); gr.addColorStop(1, "#47548f");
  g.fillStyle = gr; g.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 70; i++) { const x = (i * 397) % 1024, y = (i * 211) % 330, r = 1 + (i % 3); g.fillStyle = `rgba(255,250,230,${0.5 + 0.5 * ((i * 7) % 5) / 5})`; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
  g.fillStyle = "#fff6d8"; g.beginPath(); g.arc(560, 140, 42, 0, 7); g.fill();
  g.fillStyle = "#2a3770"; g.beginPath(); g.arc(578, 128, 38, 0, 7); g.fill(); // lua crescente
  g.fillStyle = "#1b2240"; // telhados do vizinho
  g.beginPath(); g.moveTo(0, 512); g.lineTo(0, 420); g.lineTo(160, 360); g.lineTo(330, 420); g.lineTo(330, 512); g.fill();
  g.fillRect(380, 400, 260, 112); g.fillStyle = "#e8b45a"; g.fillRect(430, 430, 40, 34); g.fillRect(540, 430, 40, 34);
});
const meshTex = () => canvasTex(256, 256, (g) => { // tela de metal da janela do micro-ondas
  g.clearRect(0, 0, 256, 256); g.fillStyle = "rgba(15,16,20,0.78)";
  for (let y = 0; y < 256; y += 8) for (let x = 0; x < 256; x += 8) { g.beginPath(); g.arc(x + 4 + ((y / 8) % 2) * 4, y + 4, 2.1, 0, 7); g.fill(); }
}, [6, 5]);
const panelCache = new Map<string, THREE.CanvasTexture>();
const panelTex = (txt: string, on: boolean) => {
  const key = txt + on;
  let t = panelCache.get(key);
  if (!t) {
    t = canvasTex(260, 500, (g) => {
      g.fillStyle = "#2c2f36"; g.fillRect(0, 0, 260, 500);
      g.fillStyle = "#0c1410"; g.fillRect(22, 26, 216, 84);
      g.fillStyle = on ? "#7dffb0" : "#5fe39a"; g.font = "bold 64px monospace"; g.textAlign = "center"; g.textBaseline = "middle";
      g.fillText(txt, 130, 70);
      for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
        g.fillStyle = "#454a55"; g.beginPath(); g.roundRect(30 + c * 70, 150 + r * 62, 58, 44, 8); g.fill();
        g.fillStyle = "#9aa1ad"; g.beginPath(); g.arc(59 + c * 70, 172 + r * 62, 5, 0, 7); g.fill();
      }
      g.fillStyle = "#3f8f5a"; g.beginPath(); g.roundRect(30, 410, 200, 58, 10); g.fill(); // botão de iniciar
    });
    panelCache.set(key, t);
  }
  return t;
};

// ---------------- o rapaz ----------------
const RAPAZ: Outfit = { jacket: "#3f6fb5", pants: "#3b3f52", boots: "#f4f1ea", hat: "hair", hair: "#2a201a", skin: "#f5c9a0" };
const LID = [0.5, 1, 1, 0.5];
const hh = (i: number) => { const v = Math.sin(i * 127.1) * 43758.5453; return v - Math.floor(v); };
/** piscadas a cada 0,5-2,3 s e uma piscada em cada troca de expressão */
const lidAt = (f: number, swaps: number[]) => {
  for (const s of swaps) { const k = f - s + 1; if (k >= 0 && k < 4) return LID[k]; }
  let s = 7;
  for (let n = 0; s <= f && n < 400; n++) { const k = f - s; if (k >= 0 && k < 4) return LID[k]; s += Math.round(15 + 54 * hh(n + 3)); }
  return 0;
};
/** pose do rapaz por quadro (null = fora de cena) */
const rapazAt = (id: number, f: number): null | { x: number; y: number; z: number; expr: Expr; look: number; wave?: number; facing: -1 | 0 | 1; swaps: number[] } => {
  const t = f / FPS;
  if (id === 3) return { x: 0.82, y: 0, z: 0.3, expr: "grin", look: -1, facing: -1, swaps: [] };
  if (id === 7) {
    const u = clamp01((f - 578) / 9), hop = Math.sin(Math.min(1, (f - 578) / 12) * Math.PI) * 0.09;
    return { x: 0.64 + 0.04 * u, y: hop, z: 0.34 + 0.26 * smooth(u), expr: "shock", look: -1, wave: 1, facing: -1, swaps: [] };
  }
  if (id === 8) {
    const q = t >= T.voce - 0.07;
    return { x: 0.68, y: 0, z: 0.6, expr: q ? "smile" : "nervous", look: q ? 0 : -1, facing: q ? 0 : -1, swaps: [Math.round((T.voce - 0.07) * FPS)] };
  }
  return null;
};

// ---------------- efeitos desenhados ----------------
const steamDraw = (p: Pen, ph: number) => { // vapor macio num canvas 256 x 512
  const g = p.g;
  for (let i = 0; i < 6; i++) {
    const u = ((ph + i / 6) % 1), y = 470 - u * 420, x = 128 + Math.sin(u * 6 + i) * 40, r = 30 + 40 * u, a = 0.32 * Math.sin(u * Math.PI);
    const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, `rgba(255,255,255,${a.toFixed(3)})`); gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
  }
};
const handDraw = (p: Pen) => { // manga azul + mão segurando o cabo (canvas 400 x 400, cabo entra pela esquerda-baixo)
  p.poly([[400, 250], [400, 400], [300, 400], [235, 290]], RAPAZ.jacket, 10);
  p.ell(205, 220, 62, 52, RAPAZ.skin!, 9, 0, 360, -25);
  p.ell(165, 248, 26, 18, RAPAZ.skin!, 8, 0, 360, -40); // polegar
  p.stroke([[188, 190], [226, 206]], 6, INK); p.stroke([[184, 214], [222, 230]], 6, INK);
};
const puddleDraw = (p: Pen) => {
  const g = p.g;
  g.fillStyle = "rgba(150,205,240,0.75)";
  g.beginPath(); g.ellipse(256, 256, 200, 150, 0.3, 0, 7); g.fill();
  g.beginPath(); g.ellipse(420, 150, 50, 36, 0, 0, 7); g.fill();
  g.beginPath(); g.ellipse(110, 380, 40, 30, 0, 0, 7); g.fill();
  g.fillStyle = "rgba(255,255,255,0.7)"; g.beginPath(); g.ellipse(210, 210, 60, 18, 0.3, 0, 7); g.fill();
};

export class World {
  root = new THREE.Group();
  private pool = new Pool();
  private actor: Actor; private fxs: Fx[] = [];
  private lamp = new THREE.DirectionalLight("#fff0d6", 2.6);
  private door = new THREE.Group(); private plate = new THREE.Group();
  private liner: THREE.MeshBasicMaterial; private panel: THREE.MeshBasicMaterial;
  private water: THREE.Mesh; private spoon = new THREE.Group();
  private drops: THREE.Mesh[] = [];
  private frustum = new THREE.Frustum(); private m4 = new THREE.Matrix4();

  constructor(kit: Kit) {
    const R = this.root;
    const amb = new THREE.HemisphereLight("#d8dcff", "#6a5a50", 0.6); R.add(amb);
    this.lamp.castShadow = true; this.lamp.shadow.mapSize.set(4096, 4096);
    R.add(this.lamp, this.lamp.target);

    // ---- sala ----
    const M = {
      wall: lam("wall", { color: "#e8d7bb" }), side: lam("side", { color: "#dcc9aa" }), ceil: lam("ceil", { color: "#efe6d6" }),
      floor: lam("floor", { map: floorTex() }), tile: lam("tile", { map: tileTex() }), top: lam("top", { color: "#7a7f88" }),
      frame: lam("frame", { color: "#f6f3ec" }),
    };
    mesh(new THREE.PlaneGeometry(10, 8).rotateX(-Math.PI / 2).translate(-0.2, 0, 3), M.floor, R, false);
    mesh(new THREE.PlaneGeometry(10, 8).rotateX(Math.PI / 2).translate(-0.2, 2.6, 3), M.ceil, R, false);
    const W0 = -0.67, W1 = -0.62; // parede do fundo (com o buraco da janela em cima da pia)
    for (const g of [box(-2.8, 0, W0, -1.15, 2.6, W1), box(-0.55, 0, W0, 2.3, 2.6, W1), box(-1.15, 0, W0, -0.55, 1.2, W1), box(-1.15, 1.85, W0, -0.55, 2.6, W1)]) mesh(g, M.wall, R);
    mesh(box(-2.85, 0, -0.67, -2.8, 2.6, 6), M.side, R); mesh(box(2.3, 0, -0.67, 2.35, 2.6, 6), M.side, R);
    mesh(box(-2.0, 0.92, -0.621, 2.1, 1.2, -0.62), M.tile, R, false); // azulejo atrás da bancada
    for (const g of [box(-1.17, 1.18, -0.62, -0.53, 1.22, -0.55), box(-1.17, 1.83, -0.62, -0.53, 1.87, -0.6), box(-1.17, 1.2, -0.62, -1.13, 1.85, -0.6), box(-0.57, 1.2, -0.62, -0.53, 1.85, -0.6), box(-0.87, 1.2, -0.63, -0.83, 1.85, -0.62)]) mesh(g, M.frame, R);
    const sky = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 2.1), new THREE.MeshBasicMaterial({ map: skyTex(), fog: false }));
    sky.position.set(-0.85, 1.6, -2.2); sky.layers.set(NOINK); R.add(sky);

    // ---- móveis Kenney ----
    const put = (name: string, x0: number, y0: number, sx: number, sy: number, sz: number, back = W1) => {
      const o = kit[name]; if (!o) return;
      const c = o.clone(true);
      c.traverse((n) => {
        const m = n as THREE.Mesh;
        if (!m.isMesh) return;
        const src = (Array.isArray(m.material) ? m.material[0] : m.material) as THREE.MeshStandardMaterial;
        m.material = lam("k_" + src.name, { color: RECOLOR[src.name] ?? src.color });
        m.castShadow = true; m.receiveShadow = true;
      });
      const bb = new THREE.Box3().setFromObject(o);
      c.scale.set(sx, sy, sz);
      c.position.set(x0 - bb.min.x * sx, y0, back - bb.min.z * sz);
      R.add(c);
    };
    const CAB = [1.4, 1.96, 1.3] as const;
    put("kitchenCabinet", -1.75, 0, ...CAB); put("kitchenSink", -1.15, 0, ...CAB); put("kitchenCabinet", -0.55, 0, ...CAB);
    put("kitchenCabinet", 0.05, 0, ...CAB); put("kitchenStove", 0.65, 0, ...CAB); put("kitchenCabinet", 1.25, 0, ...CAB);
    put("kitchenFridge", -2.65, 0, 1.75, 1.98, 2.1);
    put("kitchenCabinetUpper", -1.75, 1.5, 1.4, 1.75, 1.5); put("kitchenCabinetUpper", -0.55, 1.5, 1.4, 1.75, 1.5);
    put("kitchenCabinetUpper", 1.25, 1.5, 1.4, 1.75, 1.5);
    put("kitchenCoffeeMachine", -0.5, 0.92, 1.2, 1.2, 1.2, -0.6); put("kitchenBlender", 1.45, 0.92, 2.0, 2.2, 2.0, -0.55);
    put("plantSmall1", -1.95, 0.92, 1.2, 1.2, 1.2, -0.58);
    // tampo contínuo da bancada (pula a pia e o fogão, que têm o próprio tampo)
    for (const [a, b] of [[-1.77, -1.15], [-0.55, 0.65], [1.25, 1.87]]) mesh(box(a, 0.88, -0.62, b, 0.92, 0.03), M.top, R);

    // ---- micro-ondas (50 x 29 x 38 cm) em cima da bancada ----
    const MW = { body: lam("mwBody", { color: "#ece8df" }), dark: lam("mwDark", { color: "#30333a" }), handle: lam("mwHandle", { color: "#b9bec7" }) };
    const ov = new THREE.Group(); R.add(ov);
    for (const g of [box(0, 1.18, -0.55, 0.5, 1.21, -0.17), box(0, 0.92, -0.55, 0.5, 0.95, -0.17), box(0, 0.95, -0.55, 0.03, 1.18, -0.17),
      box(0.34, 0.95, -0.55, 0.5, 1.18, -0.17), box(0.03, 0.95, -0.55, 0.34, 1.18, -0.52)]) mesh(g, MW.body, ov);
    for (const [x, z] of [[0.04, -0.2], [0.46, -0.2], [0.04, -0.52], [0.46, -0.52]]) mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.01, 12).translate(x, 0.915, z), MW.dark, ov);
    this.liner = new THREE.MeshBasicMaterial({ color: "#5b564d", side: THREE.BackSide });
    const lin = new THREE.Mesh(box(0.031, 0.951, -0.519, 0.339, 1.179, -0.171), this.liner); ov.add(lin);
    this.panel = new THREE.MeshBasicMaterial({ map: panelTex("0:00", false) });
    const pan = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 0.25), this.panel); pan.position.set(0.42, 1.065, -0.168); ov.add(pan);
    // porta: dobradiça na esquerda (x = 0), janela com tela de metal
    this.door.position.set(0, 0, -0.17); ov.add(this.door);
    for (const g of [box(0, 0.93, 0, 0.36, 0.965, 0.02), box(0, 1.17, 0, 0.36, 1.205, 0.02), box(0, 0.965, 0, 0.035, 1.17, 0.02), box(0.315, 0.965, 0, 0.36, 1.17, 0.02)]) mesh(g, MW.dark, this.door);
    mesh(box(0.33, 0.99, 0.02, 0.345, 1.145, 0.04), MW.handle, this.door);
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.205), new THREE.MeshBasicMaterial({ map: meshTex(), transparent: true, depthWrite: false, color: "#ffffff" }));
    glass.position.set(0.175, 1.0675, 0.012); glass.layers.set(NOINK); this.door.add(glass);
    const tint = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.205), new THREE.MeshBasicMaterial({ color: "#20242c", transparent: true, opacity: 0.22, depthWrite: false }));
    tint.position.set(0.175, 1.0675, 0.011); tint.layers.set(NOINK); this.door.add(tint);
    // prato de vidro que gira, com a xícara em cima
    this.plate.position.set(0.185, 0.951, -0.345); ov.add(this.plate);
    mesh(new THREE.CylinderGeometry(0.135, 0.135, 0.006, 48).translate(0, 0.003, 0), lam("plate", { color: "#cfe4ea" }), this.plate, false);
    const mug = new THREE.Group(); this.plate.add(mug);
    const red = lam("mug", { color: "#d9483b" }), inner = lam("mugIn", { color: "#f3efe7" });
    const outer = mesh(new THREE.CylinderGeometry(0.04, 0.038, 0.095, 40, 1, true).translate(0, 0.0535, 0), red, mug);
    const inn = mesh(new THREE.CylinderGeometry(0.036, 0.034, 0.092, 40, 1, true).translate(0, 0.055, 0), new THREE.MeshLambertMaterial({ color: "#f3efe7", side: THREE.BackSide }), mug);
    twoTone(inn.material as THREE.MeshLambertMaterial);
    mesh(new THREE.TorusGeometry(0.04, 0.004, 8, 40).rotateX(Math.PI / 2).translate(0, 0.101, 0), red, mug); // borda
    mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.006, 40).translate(0, 0.009, 0), red, mug);
    mesh(new THREE.TorusGeometry(0.024, 0.007, 10, 24, Math.PI).rotateZ(-Math.PI / 2).translate(0.04, 0.055, 0), red, mug); // asa
    for (const o of [outer, inn]) o.receiveShadow = false;
    void inner;
    this.water = mesh(new THREE.CircleGeometry(0.035, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: "#8ccdf0" }), mug, false);
    // colher
    const steel = lam("steel", { color: "#cfd4dc" });
    mesh(new THREE.BoxGeometry(0.008, 0.17, 0.003).translate(0, 0.095, 0), steel, this.spoon);
    mesh(new THREE.SphereGeometry(0.011, 16, 10).scale(1, 1.5, 0.45), steel, this.spoon);
    R.add(this.spoon);
    // gotas da erupção
    const dropM = new THREE.MeshBasicMaterial({ color: "#bfe6ff" });
    for (let i = 0; i < 26; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.006 + 0.004 * hh(i + 50), 10, 8), dropM); d.layers.set(NOINK); d.visible = false; this.drops.push(d); R.add(d); }

    this.actor = new Actor(R);
  }

  private fx(i: number) { while (this.fxs.length <= i) this.fxs.push(new Fx(this.root)); return this.fxs[i]; }

  update(id: number, f: number, cam: THREE.PerspectiveCamera) {
    const t = f / FPS;
    const c = camAt(id, f);
    cam.position.set(...c.pos); cam.up.set(0, 1, 0); cam.lookAt(...c.look); cam.rotateZ(c.roll);
    cam.fov = c.fov; cam.near = 0.03; cam.far = 40; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    cam.layers.enable(NOINK);
    const focus = new THREE.Vector3(...c.look);
    // luz
    this.lamp.color.set("#ffeacc"); this.lamp.intensity = 2.6;
    this.lamp.position.copy(focus).addScaledVector(LAMP_DIR, 6); this.lamp.target.position.copy(focus);
    const sc = this.lamp.shadow.camera; sc.left = -2.6; sc.right = 2.6; sc.top = 2.6; sc.bottom = -2.6; sc.near = 0.5; sc.far = 14; sc.updateProjectionMatrix();
    this.lamp.shadow.bias = -0.0004; this.lamp.shadow.normalBias = 0.01;
    const L = NIGHT;
    TONE.uLitCol.value.set(L.lit[0], L.lit[1], L.lit[2]); TONE.uShadeCol.value.set(L.shade[0], L.shade[1], L.shade[2]); TONE.uShadeLift.value.set(L.lift[0], L.lift[1], L.lift[2]);
    TONE.uLambert.value = L.lambert; TONE.uSideK.value = L.sideK; TONE.uTerm.value = L.term; TONE.uBounce.value.set(0.02, 0.01, 0); TONE.uSat.value = 1.05;
    CHAR.uCharTint.value.set(L.charTint[0], L.charTint[1], L.charTint[2]); CHAR.uCharShade.value = L.charShade; CHAR.uGrad.value = L.charGrad;
    CHAR.uBodyGrad.value = L.bodyGrad; CHAR.uSideTint.value.set(L.sideTint[0], L.sideTint[1], L.sideTint[2]);

    // micro-ondas
    const o = ovenAt(f);
    this.liner.color.set(o.on ? "#ffe0a6" : f >= 522 ? "#fff1d4" : "#6b655a").multiplyScalar(o.on ? 1.12 : 1); // porta aberta acende a luz
    this.panel.map = panelTex(o.display, o.on);
    this.door.rotation.y = -THREE.MathUtils.degToRad(105) * o.door;
    this.plate.rotation.y = o.spin;
    const wy = waterY(f);
    this.water.position.y = wy - 0.951;
    this.water.visible = true;
    // colher
    const sp = spoonAt(f);
    this.spoon.visible = sp.show;
    const dir = new THREE.Vector3(0.45, 0.75, 0.5).normalize();
    if (sp.show) {
      this.spoon.position.set(...sp.tip);
      this.spoon.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    }
    // gotas: saem da xícara em leque, para cima e para fora da porta, e caem
    const te = (f - ERUPT) / FPS;
    this.drops.forEach((d, i) => {
      const live = te >= 0 && te < 0.9 && id >= 6;
      d.visible = live;
      if (!live) return;
      const a = hh(i) * Math.PI * 2, sp2 = 0.5 + 0.9 * hh(i + 9), up = 1.4 + 1.2 * hh(i + 19);
      const vx = Math.cos(a) * sp2 * 0.5, vz = Math.abs(Math.sin(a)) * sp2 * 0.9 + 0.2;
      const y = 1.04 + up * te - 4.9 * te * te;
      d.position.set(0.185 + vx * te, Math.max(0.93, Math.min(1.17, y)), -0.345 + vz * te);
    });

    // ---- cartões: rapaz, mão, vapor, efeitos ----
    this.frustum.setFromProjectionMatrix(this.m4.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
    const right = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0);
    const sx = LAMP_DIR.dot(right), sy = -LAMP_DIR.y;
    const light = Math.round(Math.atan2(sy, sx) / (Math.PI / 4)) * (Math.PI / 4);
    const rp = rapazAt(id, f);
    const a = this.actor;
    a.mesh.visible = !!rp;
    if (rp) {
      const d = cam.position.distanceTo(new THREE.Vector3(rp.x, 1.2, rp.z));
      const [w, h, k] = d < 3.2 ? [1800, 3000, 3.0] : [1080, 1800, 1.8];
      const blink = lidAt(f, rp.swaps);
      const fo = { mode: "stand" as const, expr: rp.expr, look: rp.look, facing: rp.facing, blink, light, seed: 3, ...(rp.wave !== undefined ? { wave: rp.wave } : {}) };
      if (PAPEL) {
        // pose de papel por plano: aponta o micro-ondas (3), susto com braços para cima (7), mão na nuca e depois a pergunta (8)
        const pp: PaperPose = { expr: rp.expr === "grin" ? "grin" : rp.expr === "shock" ? "shock" : rp.expr === "smile" ? "smile" : "nervous", look: [rp.look, 0], blink, light, turn: rp.facing * 0.45 };
        if (id === 3) Object.assign(pp, { armL: [70, 25], handL: "point", armR: [8, 70], handR: "relaxed" });
        if (id === 7) Object.assign(pp, { armL: [105, 75], armR: [30, -115], handL: "open", handR: "open", turn: -0.3 });
        if (id === 8 && rp.expr === "nervous") Object.assign(pp, { armR: [160, 95], sweat: true });
        if (id === 8 && rp.expr === "smile") Object.assign(pp, { armR: [15, -80], handR: "open", turn: 0 });
        a.r = this.pool.req(`papel|${JSON.stringify(pp)}`, w, h, k, (p) => paperHuman(p, RAPAZ_P, pp));
      } else a.r = this.pool.req(`rapaz|${JSON.stringify(fo)}`, w, h, k, (p) => bodyFront(p, RAPAZ, fo));
      a.mesh.position.set(rp.x, rp.y, rp.z);
      a.mesh.rotation.set(0, Math.atan2(cam.position.x - rp.x, cam.position.z - rp.z), 0);
      const sc = PAPEL ? 1.05 : 0.82; // papel: 770 unidades x 2,16 mm x 1,05 = ~1,75 m a.mesh.scale.set(sc, sc, sc); // cartão tem ~2,1 m: 0,82 deixa o rapaz com ~1,73 m (bancada na cintura)
    }
    type FP = { key: string; cw: number; ch: number; draw: (p: Pen) => void; pos: [number, number, number]; w: number; h: number; flat?: boolean; soft?: boolean; rot?: number };
    const fx: FP[] = [];
    if (rp) fx.push({ key: "blob|contact|#5a5470", cw: 128, ch: 128, draw: (p) => fxContact(p, "#5a5470"), pos: [rp.x, 0.012, rp.z], w: 0.55, h: 0.4, flat: true });
    if (sp.show) {
      const hp = new THREE.Vector3(...sp.tip).addScaledVector(dir, 0.18);
      fx.push({ key: "hand", cw: 400, ch: 400, draw: handDraw, pos: [hp.x + 0.03, hp.y + 0.005, hp.z], w: 0.16, h: 0.16 });
    }
    // vapor: gancho (acabou de esquentar, porta fechada) e depois da erupção
    const steamOn = (id === 1) || (f >= ERUPT && (id === 6 || id === 8));
    if (steamOn) {
      const ph = ((t * 0.45) % 1 + 1) % 1, qph = Math.round(ph * 24) / 24;
      const big = f >= ERUPT ? 1.6 : 1;
      fx.push({ key: `steam${qph}`, cw: 256, ch: 512, draw: (p) => steamDraw(p, qph), pos: [0.185, 1.05 + 0.065 * big, -0.345], w: 0.07 * big, h: 0.14 * big, soft: true });
    }
    // erupção: estrela branca + coroa de água
    if (f >= ERUPT && f < ERUPT + 10 && id >= 6) {
      const u = Math.round(((f - ERUPT) / 10) * 30) / 30;
      fx.push({ key: `burst${u}`, cw: 500, ch: 500, draw: (p) => fxBurst(p, u, "#e8f7ff", 12), pos: [0.185, 1.08, -0.3], w: 0.22, h: 0.22 });
    }
    if (f >= ERUPT && f < ERUPT + 22 && id >= 6) {
      const u = Math.round(((f - ERUPT) / 22) * 30) / 30;
      fx.push({ key: `splash${u}`, cw: 800, ch: 800, draw: (p) => fxSplash(p, u), pos: [0.185, 1.05 + 0.1 - 0.0225, -0.33], w: 0.2, h: 0.2 });
    }
    // respingos que ficam: no prato e na bancada em frente
    if (f >= ERUPT + 6) {
      fx.push({ key: "blob|puddleA", cw: 512, ch: 512, draw: puddleDraw, pos: [0.2, 0.958, -0.3], w: 0.22, h: 0.16, flat: true });
      fx.push({ key: "puddleB", cw: 512, ch: 512, draw: puddleDraw, pos: [0.25, 0.922, -0.07], w: 0.18, h: 0.12, flat: true, soft: true, rot: 0.6 });
    }
    let fi = 0;
    const used: Fx[] = [];
    for (const p of fx) {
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
    if (rp) a.bind();
    for (const e of used) e.bind();
    void SHOTS;
    return focus;
  }
}
