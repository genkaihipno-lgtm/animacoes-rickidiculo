// Mundo da parte 4 do Ivou: LAN HOUSE x=0, RUA x=100, ESCRITÓRIO x=200, PALCO x=300.
// Modelos Kenney (CC0) e texturas ambientCG (CC0) de public/davi9; o resto é feito em código, em metros reais.
// Os personagens são cartões de papel (../microondas/paper.ts) virados para a câmera.
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { staticFile } from "remotion";
import { twoTone, TONE, CHAR } from "../pisa/shade";
import { NOINK } from "../pisa/ink";
import { Pool, Actor, Fx } from "../pisa/cast";
import { Pen } from "../pisa/toon";
import { paperHuman } from "../microondas/paper";
import BBOX from "../davi9/bbox.json";
import {
  FPS, SetId, SET_X, shotAt, camAt, T, smooth, clamp01, lidAt, sunElevAt, curtainAt, flyerOn,
  PHOTO, PHOTO_W, PHOTO_H, TABLE, BOX, SAFE, SERVER, SCREEN, SHOPS, HOUSE, POSTE, POSTE2, SPY, STALL, VAN,
} from "./story";
import { castAt, fxAt, CONTACT, flyerDraw } from "./scene";

type BB = [[number, number, number], [number, number, number]];
const BOXES = BBOX as unknown as Record<string, BB>;
const MODELS = ["furn/computerScreen.glb", "furn/desk.glb", "furn/chairDesk.glb", "furn/computerKeyboard.glb", "car/van.glb", "furn/bookcaseOpen.glb",
  "furn/pottedPlant.glb", "furn/books.glb", "furn/loungeChair.glb", "sub/planter.glb", "roads/dumpster.glb"];
export type Kit = { glb: Record<string, THREE.Object3D>; tex: Record<string, THREE.Texture> };
const TEX = ["Asphalt033", "Bricks105", "Concrete049", "Metal063", "Planks040", "Tiles139"];
let kitP: Promise<Kit> | null = null;
export const loadKit = () => {
  if (!kitP) {
    const loader = new GLTFLoader(), tl = new THREE.TextureLoader();
    kitP = Promise.all([
      Promise.all(MODELS.map((n) => loader.loadAsync(staticFile(`davi9/${n}`)).then((g) => [n, g.scene] as const).catch(() => [n, null] as const))),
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
const LIGHT: Record<SetId | "tarde", Light> = {
  lan: { lit: [1.12, 1.2, 1.3], shade: [0.22, 0.25, 0.4], lift: [0.03, 0.05, 0.1], char: [0.92, 0.97, 1.04], charShade: 0.84, dir: new THREE.Vector3(0.3, 1.0, 0.6).normalize(), col: "#e6f2ff", int: 2.4, sat: 1.0 },
  rua: { lit: [1.45, 1.3, 1.06], shade: [0.34, 0.36, 0.55], lift: [0.05, 0.06, 0.1], char: [1.0, 0.96, 0.9], charShade: 0.86, dir: new THREE.Vector3(-0.55, 1.0, 0.65).normalize(), col: "#fff1d8", int: 2.8, sat: 1.08 },
  tarde: { lit: [1.6, 1.0, 0.62], shade: [0.26, 0.22, 0.42], lift: [0.06, 0.04, 0.08], char: [1.05, 0.84, 0.7], charShade: 0.8, dir: new THREE.Vector3(-1, 0.4, 0.15).normalize(), col: "#ffb070", int: 2.9, sat: 1.1 },
  escritorio: { lit: [1.45, 1.12, 0.86], shade: [0.24, 0.22, 0.38], lift: [0.04, 0.04, 0.09], char: [1.0, 0.9, 0.8], charShade: 0.82, dir: new THREE.Vector3(-1.0, 0.7, 0.3).normalize(), col: "#ffc890", int: 2.6, sat: 1.0 },
  palco: { lit: [1, 1, 1], shade: [0.3, 0.3, 0.45], lift: [0.03, 0.03, 0.06], char: [1, 1, 1], charShade: 0.85, dir: new THREE.Vector3(0, 1, 1).normalize(), col: "#ffffff", int: 1.5, sat: 1.0 },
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
/** plano com textura de canvas (placa, cartaz, tela) virado para +z, depois girado por ry */
const sheet = (parent: THREE.Object3D, tex: THREE.Texture, w: number, h: number, pos: [number, number, number], ry = 0, lit = true, glow = 1) => {
  const m = lit ? lam(`sheet${tex.uuid}`, { map: tex }) : new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color(1, 1, 1).multiplyScalar(glow) });
  const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); o.position.set(...pos); o.rotation.y = ry; o.receiveShadow = lit; parent.add(o);
  if (!lit) noink(o);
  return o;
};
const roomShell = (parent: THREE.Object3D, x0: number, x1: number, z0: number, z1: number, h: number, wall: THREE.Material, floor: THREE.Material, ceil: THREE.Material) => {
  mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0).rotateX(-Math.PI / 2).translate((x0 + x1) / 2, 0, (z0 + z1) / 2), floor, parent, false);
  mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0).rotateX(Math.PI / 2).translate((x0 + x1) / 2, h, (z0 + z1) / 2), ceil, parent, false);
  mesh(box(x0 - 0.1, 0, z0, x0, h, z1), wall, parent); mesh(box(x1, 0, z0, x1 + 0.1, h, z1), wall, parent);
  mesh(box(x0, 0, z0 - 0.1, x1, h, z0), wall, parent); mesh(box(x0, 0, z1, x1, h, z1 + 0.1), wall, parent);
};
const hh = (i: number) => { const v = Math.sin(i * 127.1 + 1.3) * 43758.5453; return v - Math.floor(v); };

// ---------------- texturas pintadas ----------------
/** a foto da janela do Ivou, tirada de fora, do segundo andar do outro lado da rua (fim de tarde, sombra comprida) */
export const photoPaint = (g: CanvasRenderingContext2D, W = 840, H = 1200) => {
  g.fillStyle = "#fbf8ef"; g.fillRect(0, 0, W, H);
  const m = 40, w = W - 2 * m, h = H - 2 * m - 120;
  g.save(); g.beginPath(); g.rect(m, m, w, h); g.clip(); g.translate(m, m);
  const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#f0d9a8"); gr.addColorStop(1, "#e2c48c"); g.fillStyle = gr; g.fillRect(0, 0, w, h); // parede da casa no sol baixo
  g.fillStyle = "rgba(120,70,40,0.25)"; for (let i = 0; i < 14; i++) g.fillRect(0, i * 58, w, 2);
  // calçada e sombra comprida do poste
  g.fillStyle = "#b9b2a6"; g.fillRect(0, h * 0.78, w, h * 0.22);
  g.fillStyle = "#8c867c"; g.fillRect(0, h * 0.78, w, 10);
  g.fillStyle = "#53607a"; g.fillRect(70, 0, 30, h * 0.8); // o poste
  g.fillStyle = "rgba(40,30,60,0.55)"; g.beginPath(); g.moveTo(85, h * 0.8); g.lineTo(w + 40, h * 0.86); g.lineTo(w + 40, h * 0.9); g.lineTo(85, h * 0.83); g.closePath(); g.fill(); // sombra deitada
  // a janela com o Ivou de costas
  const wx = w * 0.34, wy = h * 0.2, ww = w * 0.5, wh = h * 0.42;
  g.fillStyle = "#3b2a22"; g.fillRect(wx - 16, wy - 16, ww + 32, wh + 32);
  g.fillStyle = "#ffe3a8"; g.fillRect(wx, wy, ww, wh);
  g.fillStyle = "#2f6fd1"; g.beginPath(); g.roundRect(wx + ww * 0.3, wy + wh * 0.5, ww * 0.42, wh * 0.55, 30); g.fill(); // costas (camisa azul)
  g.fillStyle = "#6b4226"; g.beginPath(); g.arc(wx + ww * 0.51, wy + wh * 0.4, ww * 0.15, 0, 7); g.fill(); // cabelo marrom
  g.fillStyle = "#3b2a22"; g.fillRect(wx + ww / 2 - 6, wy, 12, wh); g.fillRect(wx, wy + wh / 2 - 6, ww, 12);
  g.restore();
  g.fillStyle = "rgba(0,0,0,0.12)"; g.fillRect(m, m, w, 6);
  g.fillStyle = "#d8463a"; g.beginPath(); g.arc(W / 2, 30, 18, 0, 7); g.fill(); // alfinete
};
const photoTex = () => canvasTex(840, 1200, (g) => photoPaint(g));
const printsTex = () => canvasTex(2048, 1092, (g) => {
  g.fillStyle = "#c4b49a"; g.fillRect(0, 0, 2048, 1092); // cortiça
  g.fillStyle = "rgba(90,60,30,0.18)"; for (let i = 0; i < 1400; i++) g.fillRect(hh(i) * 2048, hh(i + 9) * 1092, 3, 3);
  const pins: [number, number][] = [];
  for (let i = 0; i < 26; i++) {
    const x = 60 + (i % 7) * 285 + hh(i) * 60, y = 50 + Math.floor(i / 7) * 260 + hh(i + 3) * 40;
    if (Math.abs(x + 90 - 1024) < 190 && Math.abs(y + 110 - 546) < 230) continue; // lugar da foto da janela
    g.save(); g.translate(x + 90, y + 110); g.rotate((hh(i + 5) - 0.5) * 0.12); g.translate(-90, -110);
    g.fillStyle = "#fbf8ef"; g.fillRect(0, 0, 180, 220); g.strokeStyle = "rgba(0,0,0,0.25)"; g.lineWidth = 2; g.strokeRect(0, 0, 180, 220);
    const kind = i % 3;
    if (kind === 0) { g.fillStyle = "#2b6cb0"; g.fillRect(10, 10, 160, 30); for (let k = 0; k < 4; k++) { g.fillStyle = k % 2 ? "#dcf8c6" : "#e9eef5"; g.fillRect(k % 2 ? 60 : 14, 52 + k * 40, 104, 28); } }
    if (kind === 1) { g.fillStyle = "#e9eef5"; g.fillRect(12, 12, 156, 110); g.fillStyle = "#1b1420"; for (let k = 0; k < 6; k++) g.fillRect(14, 132 + k * 13, 80 + hh(i + k) * 70, 6); }
    if (kind === 2) { g.fillStyle = "#1b1420"; g.font = "bold 22px Arial"; g.fillText("IP 177.x.x.x", 14, 40); for (let k = 0; k < 7; k++) g.fillRect(14, 60 + k * 20, 60 + hh(i * 3 + k) * 90, 7); }
    g.restore();
    pins.push([x + 90, y + 16]);
  }
  g.strokeStyle = "#c0262e"; g.lineWidth = 4; // barbante vermelho ligando os prints
  for (let i = 0; i + 1 < pins.length; i += 2) { g.beginPath(); g.moveTo(...pins[i]); g.lineTo(...pins[(i + 5) % pins.length]); g.stroke(); }
  for (const [x, y] of pins) { g.fillStyle = "#d8463a"; g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); }
});
const daySky = () => canvasTex(2048, 1024, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 1024); gr.addColorStop(0, "#5fa8e8"); gr.addColorStop(0.5, "#a9d4f5"); gr.addColorStop(1, "#e8f2fa");
  g.fillStyle = gr; g.fillRect(0, 0, 2048, 1024);
  for (let i = 0; i < 14; i++) { const x = hh(i) * 2048, y = 120 + hh(i + 4) * 300; g.fillStyle = "rgba(255,255,255,0.85)"; for (let k = 0; k < 5; k++) { g.beginPath(); g.ellipse(x + k * 40, y + Math.sin(k) * 10, 70, 34, 0, 0, 7); g.fill(); } }
});
const duskSky = () => canvasTex(2048, 1024, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 1024); gr.addColorStop(0, "#3b4a8a"); gr.addColorStop(0.45, "#e98a5a"); gr.addColorStop(0.6, "#ffcf7a"); gr.addColorStop(1, "#ffe7b0");
  g.fillStyle = gr; g.fillRect(0, 0, 2048, 1024);
});
const signTex = (text: string, bg: string) => canvasTex(1024, 220, (g) => {
  g.fillStyle = bg; g.fillRect(0, 0, 1024, 220); g.strokeStyle = "#1b1420"; g.lineWidth = 14; g.strokeRect(7, 7, 1010, 206);
  g.fillStyle = "#fbf8ef"; g.strokeStyle = "#1b1420"; g.lineWidth = 12; g.font = `bold ${text.length > 12 ? 92 : 120}px Impact, Arial Black`; g.textAlign = "center"; g.textBaseline = "middle";
  g.strokeText(text, 512, 116); g.fillText(text, 512, 116);
});
const interiorTex = (kind: string) => canvasTex(512, 320, (g) => {
  g.fillStyle = "#4a3a32"; g.fillRect(0, 0, 512, 320);
  g.fillStyle = "#6b5444"; for (const y of [70, 150, 230]) g.fillRect(20, y, 472, 12);
  const cols = kind === "padaria" ? ["#e8b968", "#d99a4a", "#f3d6a0"] : kind === "acai" ? ["#5a2a6c", "#8a4a9c", "#f4f1ea"] : kind === "barbearia" ? ["#c9ced6", "#3f7fbf", "#f4f1ea"] : kind === "costura" ? ["#e89aa8", "#7fc8f8", "#f3d36b"] : ["#2a2e36", "#5ff0ff", "#3a3f4a"];
  for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { g.fillStyle = cols[(i + r) % 3]; g.beginPath(); g.roundRect(30 + i * 52, 30 + r * 80, 40, 38, 8); g.fill(); }
  if (kind === "barbearia") { g.fillStyle = "#cfe6ff"; g.fillRect(140, 20, 230, 120); }
});
const steelDoorTex = () => canvasTex(256, 512, (g) => {
  g.fillStyle = "#9aa1ab"; g.fillRect(0, 0, 256, 512);
  for (let y = 0; y < 512; y += 16) { g.fillStyle = "rgba(0,0,0,0.25)"; g.fillRect(0, y, 256, 3); g.fillStyle = "rgba(255,255,255,0.18)"; g.fillRect(0, y + 4, 256, 2); }
}, [1, 1]);
const cityTex = () => canvasTex(2400, 1400, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 1400); gr.addColorStop(0, "#41508f"); gr.addColorStop(0.35, "#e98a5a"); gr.addColorStop(0.55, "#ffcf7a"); gr.addColorStop(1, "#f7d9a0");
  g.fillStyle = gr; g.fillRect(0, 0, 2400, 1400);
  // prédios do centro, perto
  for (let i = 0; i < 9; i++) { const x = i * 290 - 60 + hh(i) * 60, w = 170 + hh(i + 2) * 90, top = 260 + hh(i + 7) * 300; g.fillStyle = i % 2 ? "#4a4a68" : "#5b5878"; g.fillRect(x, top, w, 1400 - top);
    g.fillStyle = "rgba(255,214,140,0.65)"; for (let y = top + 30; y < 1400; y += 46) for (let k = 0; k < Math.floor(w / 40); k++) if (hh(i * 31 + y + k) > 0.45) g.fillRect(x + 14 + k * 40, y, 22, 26); }
  // o bairro lá embaixo, pequeno: casinhas coloridas, caixas d'água, o canal
  g.fillStyle = "#c9a37a"; g.fillRect(0, 1060, 2400, 340);
  const cols = ["#f3d36b", "#8a4a9c", "#3f7fbf", "#e89aa8", "#5aa36b", "#e7d3a8", "#c25a3c"];
  for (let i = 0; i < 70; i++) { const x = (i * 37) % 2400, y = 1080 + (i % 6) * 48, w = 30 + hh(i) * 26; g.fillStyle = cols[i % 7]; g.fillRect(x, y, w, 34); g.fillStyle = "#2a6fd1"; if (i % 4 === 0) g.fillRect(x + 6, y - 12, 12, 12); }
  g.fillStyle = "#5a7a8a"; g.fillRect(0, 1360, 2400, 18);
});
const plaqueTex = () => canvasTex(512, 128, (g) => {
  g.fillStyle = "#3a2a1a"; g.fillRect(0, 0, 512, 128); g.fillStyle = "#e8c45a"; g.fillRect(10, 10, 492, 108);
  g.fillStyle = "#2a1c10"; g.font = "bold 70px Georgia, serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("VEREADOR", 256, 68);
});
const appTex = (k: number) => canvasTex(256, 480, (g) => {
  g.fillStyle = "#0f1a1a"; g.fillRect(0, 0, 256, 480); g.fillStyle = "#2a9d8f"; g.fillRect(0, 0, 256, 90);
  g.fillStyle = "#fff"; g.font = "bold 44px Impact"; g.textAlign = "center"; g.fillText("CURVA", 128, 62);
  g.font = "bold 26px Arial"; g.fillText("COFRE", 128, 170); g.font = "bold 48px Impact"; g.fillStyle = "#ffd400"; g.fillText((12430 + k * 7).toLocaleString("pt-BR"), 128, 230);
  g.fillStyle = "#fff"; g.font = "bold 26px Arial"; g.fillText("CURVAS", 128, 320); g.font = "bold 48px Impact"; g.fillStyle = "#ffd400"; g.fillText((12430 + k * 7).toLocaleString("pt-BR"), 128, 380);
});
const loginTex = (n: number) => canvasTex(640, 384, (g) => {
  g.fillStyle = "#0a1220"; g.fillRect(0, 0, 640, 384);
  g.fillStyle = "#2a9d8f"; g.fillRect(0, 0, 640, 60); g.fillStyle = "#fff"; g.font = "bold 34px Impact"; g.fillText("SERVIDOR CURVA", 22, 44);
  g.fillStyle = "#cfe6ff"; g.font = "bold 30px Consolas, monospace"; g.fillText("usuário:", 60, 150); g.fillText("senha:", 60, 240);
  g.fillStyle = "#132238"; g.fillRect(230, 115, 340, 50); g.fillRect(230, 205, 340, 50);
  g.fillStyle = "#ffd400"; g.fillText("IVOU", 246, 150); g.fillText("•".repeat(n), 246, 242);
  g.fillStyle = "#5ff0a0"; g.font = "24px Consolas, monospace"; g.fillText("1 computador · 1 senha", 60, 330);
});
const paperBack = () => canvasTex(1024, 1024, (g) => {
  const gr = g.createRadialGradient(512, 420, 60, 512, 512, 720); gr.addColorStop(0, "#2d3a6e"); gr.addColorStop(1, "#0f1230");
  g.fillStyle = gr; g.fillRect(0, 0, 1024, 1024);
  g.fillStyle = "rgba(255,255,255,0.035)"; for (let i = 0; i < 3000; i++) g.fillRect(hh(i) * 1024, hh(i + 1) * 1024, 2, 2);
});

export class World {
  root = new THREE.Group();
  private sets: Record<SetId, THREE.Group>;
  private pool = new Pool();
  private actors: Actor[] = []; private fxs: Fx[] = [];
  private sun = new THREE.DirectionalLight("#ffffff", 2.4);
  private hemi = new THREE.HemisphereLight("#d8dcff", "#5a5060", 0.5);
  private lid = new THREE.Group(); private van: THREE.Object3D | null = null; private curtain!: THREE.Mesh;
  private skyMat!: THREE.MeshBasicMaterial; private skyDay!: THREE.Texture; private skyDusk!: THREE.Texture;
  private flyers: THREE.Mesh[] = []; private login!: THREE.MeshBasicMaterial; private loginN = -1;
  private app!: THREE.MeshBasicMaterial; private appK = -1; private leds: THREE.MeshBasicMaterial[] = [];
  private screenGlow!: THREE.MeshBasicMaterial; private winGlow!: THREE.MeshBasicMaterial;
  private frustum = new THREE.Frustum(); private m4 = new THREE.Matrix4();

  constructor(private kit: Kit) {
    const R = this.root;
    R.add(this.hemi);
    this.sun.castShadow = true; this.sun.shadow.mapSize.set(2048, 2048); R.add(this.sun, this.sun.target);
    const mk = () => { const g = new THREE.Group(); R.add(g); return g; };
    this.sets = { lan: mk(), rua: mk(), escritorio: mk(), palco: mk() };
    this.buildLan(this.sets.lan);
    this.buildStreet(this.sets.rua);
    this.buildOffice(this.sets.escritorio);
    this.buildStage(this.sets.palco);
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

  // ======================= LAN HOUSE (x = 0), fechada, à noite =======================
  private buildLan(P: THREE.Group) {
    const tx = this.kit.tex;
    const wall = lam("lanWall", { color: "#cfe0d4" }), floor = lam("lanFloor", { map: rep(tx.Tiles139, 5, 4), color: "#cfd3d8" }), ceil = lam("lanCeil", { color: "#e9ecef" });
    roomShell(P, -4.5, 4.5, -3, 3.5, 2.9, wall, floor, ceil);
    mesh(box(-4.5, 0, 3.38, 4.5, 2.9, 3.5), lam("lanDoor", { map: steelDoorTex(), color: "#ffffff" }), P); // porta de aço baixada
    mesh(box(-4.5, 0, -2.99, 4.5, 0.12, -2.95), lam("rodape", { color: "#7a8a80" }), P);
    // parede de prints com a foto da janela
    sheet(P, printsTex(), 3.0, 1.6, [-1.7, 1.72, -2.985]);
    sheet(P, photoTex(), PHOTO_W, PHOTO_H, [PHOTO[0], PHOTO[1], PHOTO[2]]);
    // computadores na parede da direita
    for (const [i, z] of [-1.9, -0.6, 0.7, 2.0].entries()) {
      this.put("furn/desk.glb", P, 3.95, 0, z, [1.6, 2.0, 2.0], -Math.PI / 2);
      this.put("furn/computerScreen.glb", P, 4.1, 0.76, z, 1.4, -Math.PI / 2);
      this.put("furn/computerKeyboard.glb", P, 3.75, 0.76, z, 1.6, -Math.PI / 2);
      this.put("furn/chairDesk.glb", P, 3.2, 0, z + 0.05 * i, 2.0, -Math.PI / 2 + 0.2 * (i - 1.5));
      const scr = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.3), glowMat("#2a3f5a", 1)); scr.position.set(4.02, 1.1, z); scr.rotation.y = -Math.PI / 2; noink(scr); P.add(scr);
    }
    // mesa do meio com a caixa das Curvas
    const wood = lam("mesa", { map: rep(tx.Planks040, 1, 1), color: "#b48a5e" });
    mesh(box(TABLE.x0, TABLE.h - 0.04, TABLE.z0, TABLE.x1, TABLE.h, TABLE.z1), wood, P);
    for (const [x, z] of [[TABLE.x0 + 0.05, TABLE.z0 + 0.05], [TABLE.x1 - 0.05, TABLE.z0 + 0.05], [TABLE.x0 + 0.05, TABLE.z1 - 0.05], [TABLE.x1 - 0.05, TABLE.z1 - 0.05]]) mesh(box(x - 0.03, 0, z - 0.03, x + 0.03, TABLE.h - 0.04, z + 0.03), lam("perna", { color: "#3a3f4a" }), P);
    const card = lam("papelao", { color: "#c9a46c" });
    mesh(box(BOX[0] - 0.16, BOX[1], BOX[2] - 0.11, BOX[0] + 0.16, BOX[1] + 0.1, BOX[2] + 0.11), card, P);
    mesh(box(BOX[0] - 0.15, BOX[1] + 0.098, BOX[2] - 0.1, BOX[0] + 0.15, BOX[1] + 0.1, BOX[2] + 0.1), lam("caixaDentro", { color: "#5a4632" }), P);
    this.lid.position.set(BOX[0], BOX[1] + 0.1, BOX[2] - 0.11);
    mesh(box(-0.165, 0, 0, 0.165, 0.015, 0.225), lam("tampa", { color: "#d8b47c" }), this.lid);
    P.add(this.lid);
    // cofre com a impressora em cima
    const steel = lam("cofre", { map: rep(tx.Metal063, 1, 1), color: "#5b616c" });
    mesh(box(SAFE.x0, 0, SAFE.z0, SAFE.x1, SAFE.h, SAFE.z1), steel, P);
    const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.03, 24).rotateX(Math.PI / 2), lam("dial", { color: "#c9ced6" })); dial.position.set(SAFE.x0 + 0.18, 0.42, SAFE.z1 + 0.015); P.add(dial);
    mesh(box(SAFE.x0 + 0.32, 0.38, SAFE.z1, SAFE.x0 + 0.46, 0.42, SAFE.z1 + 0.04), lam("puxador", { color: "#c9ced6" }), P);
    mesh(box(SAFE.x0 + 0.12, SAFE.h, SAFE.z1 - 0.12, SAFE.x0 + 0.24, SAFE.h + 0.004, SAFE.z1 - 0.06), lam("fenda", { color: "#111" }), P); // fenda da moeda
    const cx = (SAFE.x0 + SAFE.x1) / 2;
    mesh(box(cx - 0.03, SAFE.h, SAFE.z0 + 0.05, SAFE.x1 - 0.02, SAFE.h + 0.2, SAFE.z1 - 0.02), lam("impressora", { color: "#e3e5e8" }), P);
    mesh(box(cx - 0.01, SAFE.h + 0.19, SAFE.z1 - 0.1, SAFE.x1 - 0.04, SAFE.h + 0.205, SAFE.z1 + 0.06), lam("bandeja", { color: "#9aa1ab" }), P);
    // mesa do servidor: monitor com a tela de login e a torre com LEDs
    mesh(box(SERVER.x0, SERVER.h - 0.04, SERVER.z0, SERVER.x1, SERVER.h, SERVER.z1), wood, P);
    mesh(box(SERVER.x0 + 0.05, 0, SERVER.z0 + 0.05, SERVER.x0 + 0.1, SERVER.h, SERVER.z1 - 0.05), lam("perna", { color: "#3a3f4a" }), P);
    mesh(box(SERVER.x1 - 0.1, 0, SERVER.z0 + 0.05, SERVER.x1 - 0.05, SERVER.h, SERVER.z1 - 0.05), lam("perna", { color: "#3a3f4a" }), P);
    mesh(box(SCREEN[0] - 0.3, SCREEN[1] - 0.2, SCREEN[2] - 0.04, SCREEN[0] + 0.3, SCREEN[1] + 0.2, SCREEN[2] - 0.01), lam("moldura", { color: "#1c1f26" }), P);
    mesh(box(SCREEN[0] - 0.03, SERVER.h, SCREEN[2] - 0.06, SCREEN[0] + 0.03, SCREEN[1] - 0.2, SCREEN[2] - 0.02), lam("moldura", { color: "#1c1f26" }), P);
    this.login = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.15, 1.15, 1.15) });
    const lg = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.336), this.login); lg.position.set(SCREEN[0], SCREEN[1], SCREEN[2]); noink(lg); P.add(lg);
    mesh(box(SERVER.x1 - 0.28, SERVER.h, SERVER.z0 + 0.08, SERVER.x1 - 0.06, SERVER.h + 0.46, SERVER.z1 - 0.12), lam("torre", { color: "#22262e" }), P);
    for (let i = 0; i < 4; i++) { const m = glowMat("#5ff0a0", 2); this.leds.push(m); const l = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.02, 0.01), m); l.position.set(SERVER.x1 - 0.17, SERVER.h + 0.36 - i * 0.05, SERVER.z1 - 0.115); noink(l); P.add(l); }
    this.screenGlow = glowMat("#9fd8ff", 0.6);
    // luzes do teto
    for (const z of [-1.6, 1.2]) for (const x of [-2, 1.5]) { const l = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.04, 0.16), glowMat("#f2fbff", 2.2)); l.position.set(x, 2.87, z); P.add(l); }
    const poster = canvasTex(400, 560, (g) => { g.fillStyle = "#ffd400"; g.fillRect(0, 0, 400, 560); g.fillStyle = "#1b1420"; g.font = "bold 70px Impact"; g.textAlign = "center"; g.fillText("LAN", 200, 120); g.fillText("HOUSE", 200, 200); g.font = "bold 60px Impact"; g.fillText("R$ 3", 200, 330); g.font = "bold 40px Arial"; g.fillText("a hora", 200, 390); });
    sheet(P, poster, 0.5, 0.7, [4.39, 1.75, -1.25], -Math.PI / 2);
  }

  // ======================= RUA DO BAIRRO (x = 100) =======================
  private buildStreet(P: THREE.Group) {
    const tx = this.kit.tex;
    this.skyDay = daySky(); this.skyDusk = duskSky();
    this.skyMat = new THREE.MeshBasicMaterial({ map: this.skyDay, side: THREE.BackSide, fog: false });
    const sky = new THREE.Mesh(new THREE.SphereGeometry(95, 48, 24), this.skyMat); sky.position.set(100, -12, 0); noink(sky); P.add(sky);
    mesh(new THREE.PlaneGeometry(160, 120).rotateX(-Math.PI / 2).translate(100, -0.01, 0), lam("terra", { color: "#8a7a62" }), P, false);
    mesh(box(60, 0, -2.2, 140, 0.02, 4.2), lam("asfalto", { map: rep(tx.Asphalt033, 40, 3), color: "#8a8c96" }), P, false);
    const conc = lam("calcada", { map: rep(tx.Concrete049, 40, 1), color: "#c4c2bb" });
    mesh(box(60, 0, -4.0, 140, 0.12, -2.2), conc, P); mesh(box(60, 0, 4.2, 140, 0.12, 6.0), conc, P);
    mesh(box(60, 0, -2.3, 140, 0.14, -2.2), lam("meiofio", { color: "#d8d6cf" }), P); mesh(box(60, 0, 4.2, 140, 0.14, 4.3), lam("meiofio", { color: "#d8d6cf" }), P);
    const brick = lam("tijolo", { map: rep(tx.Bricks105, 3, 2), color: "#d9a07a" });
    const dark = lam("escuro", { color: "#2a2228" });
    // ---- lojas (fileira de trás, fachada em z = -4) ----
    for (const s of SHOPS) {
      const paint = lam(`pint${s.key}`, { color: s.col }), w = s.x1 - s.x0, ox0 = s.x0 + 0.35, ox1 = s.x1 - 0.35;
      mesh(box(s.x0, 0, -10, s.x1, 3.2, -5.6), paint, P); // corpo do térreo
      mesh(box(s.x0, 0, -5.6, ox0, 3.2, -4.0), paint, P); mesh(box(ox1, 0, -5.6, s.x1, 3.2, -4.0), paint, P); mesh(box(ox0, 2.45, -5.6, ox1, 3.2, -4.0), paint, P);
      mesh(box(ox0, 0, -5.62, ox1, 2.45, -5.6), lam(`int${s.key}`, { map: interiorTex(s.key) }), P);
      mesh(box(ox0, 0, -5.6, ox1, 0.02, -4.0), lam("pisoLoja", { color: "#8a7f72" }), P, false);
      mesh(box(ox0, 2.45, -5.6, ox1, 2.46, -4.0), dark, P, false);
      if (s.key !== "lan") mesh(box(ox0 + 0.1, 0, -4.45, ox1 - 0.1, 1.0, -4.12), lam(`balcao${s.key}`, { color: "#efe6d6" }), P); // balcão
      else mesh(box(ox0, 1.6, -4.1, ox1, 2.45, -4.02), lam("lanDoorRua", { map: steelDoorTex(), color: "#ffffff" }), P); // porta de aço meio baixada
      mesh(box(ox0, 2.32, -4.25, ox1, 2.45, -4.0), lam("rolo", { color: "#8a9099" }), P); // porta de aço enrolada
      sheet(P, signTex(s.sign, s.key === "lan" ? "#2a6fd1" : "#1f3566"), w - 0.4, (w - 0.4) * 0.215, [(s.x0 + s.x1) / 2, 2.82, -3.98]);
      const floors = s.key === "acai" || s.key === "lan" ? 2 : 1;
      for (let k = 0; k < floors; k++) {
        mesh(box(s.x0 + 0.05, 3.2 + k * 2.7, -9.5, s.x1 - 0.05, 5.9 + k * 2.7, -4.05), brick, P);
        mesh(box((s.x0 + s.x1) / 2 - 0.5, 4.0 + k * 2.7, -4.07, (s.x0 + s.x1) / 2 + 0.5, 5.0 + k * 2.7, -4.03), lam("janelaEsc", { color: "#3b4a5a" }), P);
      }
      if (s.key === "padaria" || s.key === "lan") { const cx = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.5, 0.9, 20), lam("caixadagua", { color: "#2f6fd1" })); cx.position.set(s.x1 - 1.0, 3.2 + floors * 2.7 + 0.45, -6.5); cx.castShadow = true; P.add(cx); }
    }
    // poste da barbearia (listras)
    const pole = canvasTex(64, 256, (g) => { for (let i = 0; i < 16; i++) { g.fillStyle = ["#d8463a", "#f4f1ea", "#2a6fd1", "#f4f1ea"][i % 4]; g.fillRect(0, i * 16, 64, 16); } });
    const bp = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.6, 16), lam("barberpole", { map: pole })); bp.position.set(99.45, 1.9, -3.92); P.add(bp);
    // banquinha da troca
    mesh(box(STALL[0] - 0.45, 0.82, STALL[2] - 0.3, STALL[0] + 0.45, 0.86, STALL[2] + 0.22), lam("banca", { color: "#f4f1ea" }), P);
    for (const dx of [-0.4, 0.4]) mesh(box(STALL[0] + dx - 0.02, 0.12, STALL[2] - 0.25, STALL[0] + dx + 0.02, 0.82, STALL[2] + 0.18), lam("perna", { color: "#3a3f4a" }), P);
    sheet(P, canvasTex(512, 160, (g) => { g.fillStyle = "#2a9d8f"; g.fillRect(0, 0, 512, 160); g.fillStyle = "#fff"; g.font = "bold 74px Impact"; g.textAlign = "center"; g.fillText("TROCA AQUI", 256, 106); }), 0.8, 0.25, [STALL[0], 0.66, STALL[2] + 0.225]);
    // ---- casa do Ivou ----
    const casa = lam("casaIvou", { color: "#e7d3a8" });
    mesh(box(HOUSE.x0, 0, -10, HOUSE.x1, 3.0, -4.0), casa, P);
    mesh(box(HOUSE.x0 + 0.05, 3.0, -9.5, HOUSE.x1 - 0.05, 5.7, -4.05), brick, P);
    mesh(box(HOUSE.win - 0.68, 0.94, -4.06, HOUSE.win + 0.68, 2.16, -3.96), lam("batente", { color: "#3b2a22" }), P);
    this.winGlow = glowMat("#ffe3a8", 1.2);
    const win = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.08), this.winGlow); win.position.set(HOUSE.win, 1.55, -3.955); noink(win); P.add(win);
    mesh(box(HOUSE.win - 0.03, 1.0, -3.955, HOUSE.win + 0.03, 2.1, -3.94), lam("batente", { color: "#3b2a22" }), P);
    mesh(box(HOUSE.x0 + 0.4, 0, -4.05, HOUSE.x0 + 1.3, 2.1, -3.97), lam("portaCasa", { color: "#7a4b2a" }), P);
    // ---- fileira da frente (fachadas em z = 6, viradas para a rua) ----
    const FRONT: [number, number, number, string][] = [[86, 89.6, 2, "#c25a3c"], [89.6, 93.4, 1, "#f3d36b"], [93.4, 96.8, 3, "#7fc8f8"], [96.8, 100.4, 1, "#5aa36b"],
      [100.4, 103.6, 2, "#e7d3a8"], [103.6, 106.8, 1, "#8a4a9c"], [106.8, SPY.x0, 1, "#e89aa8"], [SPY.x0, SPY.x1, 2, "spy"], [SPY.x1, 117.6, 1, "#f3d36b"], [117.6, 121, 2, "#7fc8f8"]];
    FRONT.forEach(([x, x1, fl, col], i) => {
      const spy = col === "spy";
      mesh(box(x, 0, 6.0, x1, 3.0, 12), lam(`frente${i}`, { color: spy ? "#b9b2a6" : col }), P);
      for (let k = 1; k < fl; k++) mesh(box(x + 0.05, k * 2.7 + 0.3, 6.05, x1 - 0.05, k * 2.7 + 3.0, 12), spy ? lam("reboco", { color: "#9a948a" }) : brick, P);
      if (spy) { mesh(box(x + 0.05, 3.0, 6.05, x1 - 0.05, 3.3, 12), lam("reboco", { color: "#9a948a" }), P); mesh(box(x + 0.3, 0, 5.96, x + 1.2, 2.1, 6.0), lam("portaFr", { color: "#6b4a3a" }), P); return; }
      mesh(box((x + x1) / 2 - 0.5, 0.95, 5.96, (x + x1) / 2 + 0.5, 2.0, 6.0), lam("janelaFr", { color: "#3b4a5a" }), P);
      mesh(box(x + 0.3, 0, 5.96, x + 1.2, 2.1, 6.0), lam("portaFr", { color: "#6b4a3a" }), P);
    });
    // janela do 2º andar do prédio de onde tiraram a foto, com cortina
    mesh(box(SPY.win - 0.68, SPY.y0 - 0.08, 5.97, SPY.win + 0.68, SPY.y1 + 0.08, 6.04), lam("batente", { color: "#3b2a22" }), P);
    const inside = new THREE.Mesh(new THREE.PlaneGeometry(1.2, SPY.y1 - SPY.y0), glowMat("#1a1820", 1)); inside.position.set(SPY.win, (SPY.y0 + SPY.y1) / 2, 5.966); inside.rotation.y = Math.PI; noink(inside); P.add(inside);
    this.curtain = new THREE.Mesh(new THREE.PlaneGeometry(0.62, SPY.y1 - SPY.y0 - 0.05), lam("cortina", { color: "#c9b48a", side: THREE.DoubleSide }));
    this.curtain.position.set(SPY.win + 0.28, (SPY.y0 + SPY.y1) / 2, 5.96); this.curtain.rotation.y = Math.PI; P.add(this.curtain);
    const glass = new THREE.Mesh(new THREE.PlaneGeometry(1.2, SPY.y1 - SPY.y0), new THREE.MeshBasicMaterial({ color: "#9fb8d0", transparent: true, opacity: 0.22 })); glass.position.set(SPY.win, (SPY.y0 + SPY.y1) / 2, 5.954); glass.rotation.y = Math.PI; noink(glass); P.add(glass);
    mesh(box(SPY.win - 0.68, SPY.y0 - 0.14, 5.88, SPY.win + 0.68, SPY.y0 - 0.06, 6.0), lam("peitoril", { color: "#d8d6cf" }), P);
    // postes de concreto com fio e luminária; panfletos "Baixe a Curva"
    const concP = lam("poste", { color: "#a8a49a" });
    for (const p of [POSTE, POSTE2]) {
      const c = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.13, 7.5, 12), concP); c.position.set(p[0], p[1] + 3.75, p[2]); c.castShadow = true; P.add(c);
      mesh(box(p[0] - 0.04, 7.0, p[2], p[0] + 0.04, 7.08, p[2] + 1.4), concP, P);
      mesh(box(p[0] - 0.12, 6.9, p[2] + 1.3, p[0] + 0.12, 7.0, p[2] + 1.55), lam("luminaria", { color: "#3a3f4a" }), P);
      const fl = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.42), lam("panfleto", { map: canvasTex(300, 420, (g) => flyerDraw(new Pen(g))) }));
      fl.position.set(p[0], p[1] + 1.55, p[2] + 0.14); fl.receiveShadow = true; P.add(fl); this.flyers.push(fl);
    }
    for (let i = 0; i < 3; i++) { const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 80, 4).rotateZ(Math.PI / 2), lam("fio", { color: "#1b1b1f" })); wire.position.set(100, 7.3 - i * 0.18, POSTE[2] + 0.05 * i); P.add(wire); }
    this.van = this.put("car/van.glb", P, VAN[0], 0, VAN[2], [1.25, 1.25, 1.85], Math.PI / 2, {});
    this.put("roads/dumpster.glb", P, 90.6, 0.12, -3.3, 1.0, 0);
    this.put("sub/planter.glb", P, 108.6, 0.12, -3.75, 1.6, 0);
  }

  // ======================= ESCRITÓRIO DO VEREADOR (x = 200), no alto do centro =======================
  private buildOffice(P: THREE.Group) {
    const X = SET_X.escritorio, tx = this.kit.tex;
    const wall = lam("offWall", { color: "#e9e1d0" }), floor = lam("offFloor", { map: rep(tx.Planks040, 4, 4), color: "#8a5a3a" }), ceil = lam("offCeil", { color: "#f4efe4" });
    const x0 = X - 3, x1 = X + 3, z0 = -3, z1 = 2.5, h = 3;
    mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0).rotateX(-Math.PI / 2).translate(X, 0, (z0 + z1) / 2), floor, P, false);
    mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0).rotateX(Math.PI / 2).translate(X, h, (z0 + z1) / 2), ceil, P, false);
    mesh(box(x1, 0, z0, x1 + 0.1, h, z1), wall, P); mesh(box(x0, 0, z0 - 0.1, x1, h, z0), wall, P); mesh(box(x0, 0, z1, x1, h, z1 + 0.1), wall, P);
    // parede da esquerda = janelão de vidro com a cidade lá fora
    const frame = lam("caixilho", { color: "#2a2e36" });
    mesh(box(x0 - 0.1, 0, z0, x0, 0.5, z1), wall, P); mesh(box(x0 - 0.1, 2.75, z0, x0, h, z1), wall, P);
    for (const z of [z0, -1.4, 0.2, 1.8, z1]) mesh(box(x0 - 0.08, 0.5, z - 0.04, x0, 2.75, z + 0.04), frame, P);
    mesh(box(x0 - 0.08, 0.46, z0, x0, 0.52, z1), frame, P);
    const city = new THREE.Mesh(new THREE.PlaneGeometry(90, 52), new THREE.MeshBasicMaterial({ map: cityTex(), fog: false }));
    city.position.set(X - 40, -2, -2); city.rotation.y = Math.PI / 2; noink(city); P.add(city);
    // mesa com placa e celular, cadeira, estante, planta
    const desk = lam("mesaVer", { color: "#5a3a24" });
    mesh(box(X - 1.1, 0.72, -1.0, X + 0.4, 0.76, -0.2), desk, P);
    mesh(box(X - 1.05, 0, -0.98, X - 0.95, 0.72, -0.22), desk, P); mesh(box(X + 0.25, 0, -0.98, X + 0.35, 0.72, -0.22), desk, P);
    mesh(box(X - 1.05, 0.3, -0.98, X + 0.35, 0.72, -0.94), desk, P);
    sheet(P, plaqueTex(), 0.34, 0.085, [X - 0.15, 0.81, -0.19], 0);
    mesh(box(X - 0.32, 0.76, -0.27, X + 0.02, 0.77, -0.15), lam("plaqueBase", { color: "#3a2a1a" }), P);
    this.app = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.2, 1.2, 1.2) });
    const phone = new THREE.Mesh(new THREE.PlaneGeometry(0.075, 0.14).rotateX(-Math.PI / 2), this.app); phone.position.set(X - 0.55, 0.765, -0.62); phone.rotation.y = 0.4; noink(phone); P.add(phone);
    this.put("furn/loungeChair.glb", P, X - 0.4, 0, -1.55, 2.0, 0, {});
    this.put("furn/bookcaseOpen.glb", P, X + 1.8, 0, -2.75, 2.2, 0);
    this.put("furn/books.glb", P, X + 1.6, 1.0, -2.75, 2.0, 0);
    this.put("furn/pottedPlant.glb", P, X + 2.6, 0, 2.0, 2.0, 0);
    const frameArt = canvasTex(512, 360, (g) => { g.fillStyle = "#2a2e36"; g.fillRect(0, 0, 512, 360); g.fillStyle = "#c9a37a"; g.fillRect(24, 24, 464, 312); g.fillStyle = "#5a7a8a"; g.fillRect(24, 220, 464, 40); });
    sheet(P, frameArt, 0.9, 0.63, [X + 0.6, 1.8, -2.98]);
  }

  // ======================= PALCO DAS EXPLICAÇÕES (x = 300) =======================
  private buildStage(P: THREE.Group) {
    const X = SET_X.palco;
    const back = new THREE.Mesh(new THREE.PlaneGeometry(14, 10), new THREE.MeshBasicMaterial({ map: paperBack() })); back.position.set(X, 1.5, -1); noink(back); P.add(back);
  }

  private actor(i: number) { while (this.actors.length <= i) this.actors.push(new Actor(this.root)); return this.actors[i]; }
  private fx(i: number) { while (this.fxs.length <= i) this.fxs.push(new Fx(this.root)); return this.fxs[i]; }

  update(id: number, f: number, cam: THREE.PerspectiveCamera) {
    const t = f / FPS, shot = shotAt(f), set = shot.set;
    const c = camAt(id, f);
    cam.position.set(...c.pos); cam.up.set(0, 1, 0); cam.lookAt(...c.look); cam.rotateZ(c.roll);
    cam.fov = c.fov; cam.near = [1, 7].includes(id) ? 0.01 : 0.05; cam.far = set === "rua" ? 220 : set === "escritorio" ? 140 : 40; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    cam.layers.enable(NOINK);
    for (const k of Object.keys(this.sets) as SetId[]) this.sets[k].visible = k === set;
    const focus = new THREE.Vector3(...c.look);

    // ---- luz do cenário ----
    const tarde = id === 26;
    const L = { ...(tarde ? LIGHT.tarde : LIGHT[set]) };
    if (tarde) { const e = (sunElevAt(f) * Math.PI) / 180; L.dir = new THREE.Vector3(-Math.cos(e), Math.sin(e), 0.12).normalize(); }
    this.sun.color.set(L.col); this.sun.intensity = L.int;
    const sc = this.sun.shadow.camera, ext = tarde ? 16 : set === "rua" ? 9 : 5;
    const sf = tarde ? new THREE.Vector3(POSTE[0] + 8, 0, POSTE[2]) : focus;
    this.sun.position.copy(sf).addScaledVector(L.dir, 24); this.sun.target.position.copy(sf);
    sc.left = -ext; sc.right = ext; sc.top = ext; sc.bottom = -ext; sc.near = 0.5; sc.far = 60; sc.updateProjectionMatrix();
    this.sun.shadow.bias = -0.0004; this.sun.shadow.normalBias = 0.02;
    TONE.uLitCol.value.set(L.lit[0], L.lit[1], L.lit[2]); TONE.uShadeCol.value.set(L.shade[0], L.shade[1], L.shade[2]);
    TONE.uShadeLift.value.set(L.lift[0], L.lift[1], L.lift[2]); TONE.uLambert.value = 0.35; TONE.uSideK.value = 0.86; TONE.uTerm.value = 0.2;
    TONE.uBounce.value.set(0.02, 0.01, 0); TONE.uSat.value = L.sat;
    CHAR.uCharTint.value.set(L.char[0], L.char[1], L.char[2]); CHAR.uCharShade.value = L.charShade; CHAR.uGrad.value = 0.08;
    CHAR.uBodyGrad.value = 0.22; CHAR.uSideTint.value.set(0.88, 0.88, 0.98);
    this.hemi.intensity = set === "lan" ? 0.55 : 0.5;

    // ---- peças animadas ----
    this.lid.rotation.x = -1.9 * lidAt(f);
    this.skyMat.map = tarde ? this.skyDusk : this.skyDay;
    this.winGlow.color.setScalar(tarde ? 1.25 : 0.9);
    const cu = curtainAt(f); this.curtain.position.x = SPY.win + 0.28 - 0.12 * Math.abs(cu); this.curtain.scale.x = 1 + 0.25 * cu;
    for (const fl of this.flyers) fl.visible = flyerOn(f);
    if (this.van) this.van.visible = id === 14;
    const n = id === 23 ? Math.min(6, Math.max(0, Math.floor((t - T.senha + 0.4) / 0.12))) : 6;
    if (n !== this.loginN) { this.login.map?.dispose(); this.login.map = loginTex(n); this.login.needsUpdate = true; this.loginN = n; }
    const ak = id === 27 ? Math.floor(Math.max(0, t - 159) * 2) : 0;
    if (ak !== this.appK) { this.app.map?.dispose(); this.app.map = appTex(ak); this.app.needsUpdate = true; this.appK = ak; }
    this.leds.forEach((m, i) => m.color.setRGB(0.37 * 3, (Math.sin(t * (7 + i * 3) + i) > 0 ? 0.94 : 0.2) * 3, 0.63 * 3));
    void this.screenGlow;

    // ---- cartões: elenco + efeitos ----
    this.frustum.setFromProjectionMatrix(this.m4.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse));
    const right = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0);
    const light = Math.round(Math.atan2(-L.dir.y, L.dir.dot(right)) / (Math.PI / 4)) * (Math.PI / 4);
    const cast = castAt(id, f);
    const fxs = fxAt(id, f);
    let ai = 0;
    const used: Fx[] = [], usedA: Actor[] = [];
    for (const ci of cast) {
      const a = this.actor(ai++);
      const dist = cam.position.distanceTo(new THREE.Vector3(ci.pos[0], 1.2, ci.pos[2]));
      const [w, h, k] = dist < 3.2 ? [1800, 3000, 3.0] : dist < 9 ? [1080, 1800, 1.8] : [600, 1000, 1.0];
      const pose = { ...ci.pose, light };
      a.r = this.pool.req(`${ci.key}|${ci.look.skin}${ci.look.shirt}|${JSON.stringify(pose)}`, w, h, k, (p: Pen) => { paperHuman(p, ci.look, pose); });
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
    const main = cast.find((x) => x.key === "ivou") ?? cast.find((x) => x.key === "ver") ?? cast[0];
    if (main && [2, 4, 24, 25, 27].includes(id)) focus.set(main.pos[0], main.pos[1] + 1.55 * main.s, main.pos[2]);
    void clamp01; void smooth;
    return focus;
  }
}
