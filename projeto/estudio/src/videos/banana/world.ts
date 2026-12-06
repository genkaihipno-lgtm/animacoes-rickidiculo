// Cozinha de casa DE DIA (mesma cozinha do teste do micro-ondas, móveis Kenney CC0 recoloridos), o rapaz de papel
// recortado com a banana na mão (paper.ts) e o monte de 300 bananas em tamanho real. Tamanhos reais em metros.
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { staticFile } from "remotion";
import { twoTone, TONE, CHAR } from "../pisa/shade";
import { NOINK } from "../pisa/ink";
import { Pool, Actor, Fx } from "../pisa/cast";
import { Pen, fxContact, INK } from "../pisa/toon";
import { paperHuman, PaperPose, RAPAZ_P } from "../../base/boneco";
import { FPS, T, BOY, PILE, PILE_H, PILE_W, camAt, pileAt, clamp01, smooth } from "./story";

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

// ---------------- luz do dia (sol entrando pela janela, sombra azulada clara) ----------------
const DAY = {
  lit: [1.38, 1.3, 1.12], shade: [0.5, 0.52, 0.66], lift: [0.08, 0.09, 0.13], lambert: 0.35, sideK: 0.88, term: 0.18,
  charTint: [1.0, 0.98, 0.94], charShade: 0.88, charGrad: 0.06, bodyGrad: 0.18, sideTint: [0.9, 0.92, 1.0],
};
const SUN_DIR = new THREE.Vector3(-0.55, 1.0, 0.75).normalize();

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
const hh = (i: number) => { const v = Math.sin(i * 127.1) * 43758.5453; return v - Math.floor(v); };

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
const skyTex = () => canvasTex(1024, 512, (g) => { // céu de tarde pela janela, nuvens e o telhado do vizinho
  const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, "#4aa3e8"); gr.addColorStop(0.75, "#9fd3f5"); gr.addColorStop(1, "#d9f0fb");
  g.fillStyle = gr; g.fillRect(0, 0, 1024, 512);
  g.fillStyle = "#ffffff";
  for (const [x, y, s] of [[180, 120, 1], [620, 90, 1.3], [880, 170, 0.8]]) for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(x + (i - 2) * 38 * s, y + (i % 2) * 14 * s, (34 + 10 * (i % 3)) * s, 0, 7); g.fill(); }
  g.fillStyle = "#c96f4a"; g.beginPath(); g.moveTo(0, 512); g.lineTo(0, 420); g.lineTo(170, 350); g.lineTo(340, 420); g.lineTo(340, 512); g.fill();
  g.fillStyle = "#f1e3c6"; g.fillRect(390, 400, 260, 112); g.fillStyle = "#7fb7d6"; g.fillRect(440, 430, 40, 34); g.fillRect(550, 430, 40, 34);
  g.fillStyle = "#5aa04a"; for (let i = 0; i < 6; i++) { g.beginPath(); g.arc(700 + i * 60, 470 - (i % 2) * 20, 50, 0, 7); g.fill(); }
});

// ---------------- banana e monte ----------------
/** uma banana de 190 px (1 px = 1 mm) desenhada num canvas em (x, y), ângulo a */
const banana = (p: Pen, x: number, y: number, a: number, seed: number, len = 190) => {
  const g = p.g; g.save(); g.translate(x, y); g.rotate(a);
  const L = len, T = len * 0.2, bow = len * 0.17 * (hh(seed) > 0.5 ? 1 : -1);
  const pt = (u: number, s: number): [number, number] => [u * L / 2, -bow * (1 - u * u) + s * T / 2 * (1 - 0.55 * u * u)];
  const up: [number, number][] = [], dn: [number, number][] = [];
  for (let i = 0; i <= 16; i++) { const u = -1 + 2 * i / 16; up.push(pt(u, -1)); dn.push(pt(u, 1)); }
  const ripe = hh(seed + 3);
  p.poly([...up, ...dn.reverse()], ripe > 0.85 ? "#e9c43a" : ripe > 0.15 ? "#f6d23c" : "#e3d84a", 7);
  p.stroke([pt(-0.85, 0.15), pt(0.85, 0.15)], 3, "#d9a61f");
  p.poly([pt(-1, -0.6), pt(-1.12, -0.4), pt(-1.12, 0.4), pt(-1, 0.6)], "#6b4a2a", 5);
  p.ell(...pt(1, 0), 5, 5, "#4a3420", 4);
  if (ripe > 0.6) for (let k = 0; k < 3; k++) p.ell(...pt(-0.4 + k * 0.35, (hh(seed + k) - 0.5)), 4, 3, "#8a6a2a", 0);
  g.restore();
};
/** posições das 300 bananas dentro do monte (de baixo para cima: as primeiras são a base) */
const PILE_PX = { w: Math.round(PILE_W * 1000) + 120, h: Math.round(PILE_H * 1000) + 80 };
const SLOTS = (() => {
  const out: { x: number; y: number; a: number }[] = [];
  const cx = PILE_PX.w / 2, base = PILE_PX.h - 30, half = (PILE_W * 1000) / 2, top = PILE_H * 1000;
  let i = 0;
  while (out.length < 300 && i < 6000) {
    const u = hh(i * 3 + 1) * 2 - 1, v = hh(i * 3 + 2);
    i++;
    const hAt = top * (1 - Math.pow(Math.abs(u), 1.8)); // perfil do monte
    const y = base - v * hAt;
    out.push({ x: cx + u * half * 0.92, y, a: (hh(i * 5) - 0.5) * 1.6 });
  }
  return out.sort((p, q) => q.y - p.y);
})();
/** monte com n bananas: só a frente aparece no cartão, mas cada banana conta */
const pileDraw = (n: number) => (p: Pen) => {
  const g = p.g, cx = PILE_PX.w / 2, base = PILE_PX.h - 30, half = (PILE_W * 1000) / 2;
  const k = n / 300, top = PILE_H * 1000 * Math.cbrt(k); // o monte cresce em altura e largura juntos
  const sc = Math.cbrt(k);
  for (let i = 0; i < n; i++) {
    const s = SLOTS[i], x = cx + (s.x - cx) * (0.35 + 0.65 * sc), y = base - (base - s.y) * sc;
    banana(p, x, y, s.a, i);
  }
};

// ---------------- o rapaz ----------------
const LID = [0.5, 1, 1, 0.5];
const lidAt = (f: number, swaps: number[]) => {
  for (const s of swaps) { const k = f - s + 1; if (k >= 0 && k < 4) return LID[k]; }
  let s = 9;
  for (let n = 0; s <= f && n < 400; n++) { const k = f - s; if (k >= 0 && k < 4) return LID[k]; s += Math.round(18 + 50 * hh(n + 3)); }
  return 0;
};
const F = (s: number) => Math.round(s * FPS);
/** pose do rapaz por quadro: a banana fica sempre na mão do lado direito da tela */
const rapazAt = (id: number, f: number): { pose: PaperPose; swaps: number[]; hop: number } => {
  const B = (mordido = false) => ({ side: 1 as const, item: "banana" as const, mordido });
  if (id === 1 || id === 2) {
    // banana na boca, e congela de boca aberta em "radioativa"; olhos arregalados em "Sério"
    const shock = f >= F(T.serio);
    return { pose: { armR: [15, -155], handR: "fist", segura: B(), armL: [10, -8], expr: shock ? "shock" : f >= F(T.radio) ? "surprise" : "grin", look: [0.35, -0.1], turn: 0.12 }, swaps: [F(T.radio), F(T.serio)], hop: 0 };
  }
  if (id === 3) {
    // "dentro do seu corpo": olha o próprio corpo de braços abertos; quando as bananas caem, vira para o monte
    const pile = f >= 238;
    if (!pile) return { pose: { armR: [38, -24], handR: "fist", segura: B(), armL: [38, -24], handL: "open", expr: "surprise", look: [0, 1], headTilt: -6 }, swaps: [F(T.corpo)], hop: 0 };
    return { pose: { armR: [14, 10], handR: "fist", segura: B(), armL: [12, 0], handL: "open", expr: "shock", look: [-1, 0.2], turn: -0.25 }, swaps: [238], hop: 0 };
  }
  // 4: olha a banana ("medo da banana"), olha a câmera ("ou de você?"), dá de ombros e morde
  const ou = F(T.ou), shrug = F(T.voce) + 4, bite = F(T.fim) + 4;
  if (f < ou) return { pose: { armR: [15, -150], handR: "fist", segura: B(), armL: [8, -6], expr: "worried", look: [0.4, 0.7], turn: 0.15 }, swaps: [318], hop: 0 };
  if (f < shrug) return { pose: { armR: [15, -150], handR: "fist", segura: B(), armL: [8, -6], expr: "smug", look: [0, 0], turn: 0 }, swaps: [ou], hop: 0 };
  if (f < bite) {
    const u = smooth((f - shrug) / 5);
    return { pose: { armR: [15 - 5 * u, -150 + 305 * u], handR: "fist", segura: B(), armL: [8 + 2 * u, -6 + 161 * u], handL: "open", expr: "smug", look: [0, 0], headTilt: 6 * u }, swaps: [], hop: 0.012 * Math.sin(clamp01((f - shrug) / 8) * Math.PI) };
  }
  return { pose: { armR: [15, -155], handR: "fist", segura: B(true), armL: [8, -6], expr: "laugh", look: [0, 0], headTilt: -5 }, swaps: [bite], hop: 0 };
};

export class World {
  root = new THREE.Group();
  private pool = new Pool();
  private actor: Actor; private fxs: Fx[] = [];
  private sun = new THREE.DirectionalLight("#fff6e6", 2.9);

  constructor(kit: Kit) {
    const R = this.root;
    R.add(new THREE.HemisphereLight("#e6f0ff", "#8a7a66", 0.85));
    this.sun.castShadow = true; this.sun.shadow.mapSize.set(4096, 4096);
    R.add(this.sun, this.sun.target);

    // ---- sala ----
    const M = {
      wall: lam("wall", { color: "#f0dfc2" }), side: lam("side", { color: "#e4d1b2" }), ceil: lam("ceil", { color: "#f6efe2" }),
      floor: lam("floor", { map: floorTex() }), tile: lam("tile", { map: tileTex() }), top: lam("top", { color: "#7a7f88" }),
      frame: lam("frame", { color: "#f6f3ec" }),
    };
    mesh(new THREE.PlaneGeometry(10, 8).rotateX(-Math.PI / 2).translate(-0.2, 0, 3), M.floor, R, false);
    mesh(new THREE.PlaneGeometry(10, 8).rotateX(Math.PI / 2).translate(-0.2, 2.6, 3), M.ceil, R, false);
    const W0 = -0.67, W1 = -0.62; // parede do fundo, com o buraco da janela em cima da pia
    for (const g of [box(-2.8, 0, W0, -1.15, 2.6, W1), box(-0.55, 0, W0, 2.3, 2.6, W1), box(-1.15, 0, W0, -0.55, 1.2, W1), box(-1.15, 1.85, W0, -0.55, 2.6, W1)]) mesh(g, M.wall, R);
    mesh(box(-2.85, 0, -0.67, -2.8, 2.6, 6), M.side, R); mesh(box(2.3, 0, -0.67, 2.35, 2.6, 6), M.side, R);
    mesh(box(-2.0, 0.92, -0.621, 2.1, 1.2, -0.62), M.tile, R, false);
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
    for (const [a, b] of [[-1.77, -1.15], [-0.55, 0.65], [1.25, 1.87]]) mesh(box(a, 0.88, -0.62, b, 0.92, 0.03), M.top, R);
    // fruteira na bancada (de onde a banana saiu), feita por código
    const bowl = lam("bowl", { color: "#d9483b" });
    mesh(new THREE.SphereGeometry(0.13, 32, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2).scale(1, 0.55, 1).translate(0.2, 0.99, -0.32), bowl, R);
    const yel = lam("ban3d", { color: "#f6d23c" });
    for (let i = 0; i < 4; i++) {
      const g = new THREE.TorusGeometry(0.09, 0.018, 8, 16, Math.PI * 0.75).rotateZ(Math.PI * 1.12 + i * 0.12).rotateY(i * 0.5).translate(0.2 + (i - 1.5) * 0.025, 1.06, -0.32);
      mesh(g, yel, R);
    }
    this.actor = new Actor(R);
  }

  private fx(i: number) { while (this.fxs.length <= i) this.fxs.push(new Fx(this.root)); return this.fxs[i]; }

  update(id: number, f: number, cam: THREE.PerspectiveCamera) {
    const c = camAt(id, f);
    cam.position.set(...c.pos); cam.up.set(0, 1, 0); cam.lookAt(...c.look); cam.rotateZ(c.roll);
    cam.fov = c.fov; cam.near = 0.03; cam.far = 40; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
    cam.layers.enable(NOINK);
    const focus = new THREE.Vector3(...c.look);
    this.sun.position.copy(focus).addScaledVector(SUN_DIR, 6); this.sun.target.position.copy(focus);
    const sc = this.sun.shadow.camera; sc.left = -2.8; sc.right = 2.8; sc.top = 2.8; sc.bottom = -2.8; sc.near = 0.5; sc.far = 14; sc.updateProjectionMatrix();
    this.sun.shadow.bias = -0.0004; this.sun.shadow.normalBias = 0.01;
    const L = DAY;
    TONE.uLitCol.value.set(L.lit[0], L.lit[1], L.lit[2]); TONE.uShadeCol.value.set(L.shade[0], L.shade[1], L.shade[2]); TONE.uShadeLift.value.set(L.lift[0], L.lift[1], L.lift[2]);
    TONE.uLambert.value = L.lambert; TONE.uSideK.value = L.sideK; TONE.uTerm.value = L.term; TONE.uBounce.value.set(0.02, 0.01, 0); TONE.uSat.value = 1.08;
    CHAR.uCharTint.value.set(L.charTint[0], L.charTint[1], L.charTint[2]); CHAR.uCharShade.value = L.charShade; CHAR.uGrad.value = L.charGrad;
    CHAR.uBodyGrad.value = L.bodyGrad; CHAR.uSideTint.value.set(L.sideTint[0], L.sideTint[1], L.sideTint[2]);

    // ---- rapaz (cartão de papel) ----
    const right = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0);
    const light = Math.round(Math.atan2(-SUN_DIR.y, SUN_DIR.dot(right)) / (Math.PI / 4)) * (Math.PI / 4);
    const rp = rapazAt(id, f), a = this.actor;
    a.mesh.visible = true;
    const d = cam.position.distanceTo(new THREE.Vector3(BOY[0], 1.2, BOY[2]));
    const [w, h, k] = d < 3.2 ? [1800, 3000, 3.0] : [1080, 1800, 1.8];
    const pp: PaperPose = { ...rp.pose, blink: lidAt(f, rp.swaps), light };
    a.r = this.pool.req(`papel|${JSON.stringify(pp)}`, w, h, k, (p) => paperHuman(p, RAPAZ_P, pp));
    a.mesh.position.set(BOY[0], BOY[1] + rp.hop, BOY[2]);
    a.mesh.rotation.set(0, Math.atan2(cam.position.x - BOY[0], cam.position.z - BOY[2]), 0);
    a.mesh.scale.set(1.05, 1.05, 1.05); // 770 unidades x 2,16 mm x 1,05 = ~1,75 m

    // ---- cartões: sombra de contato, monte de bananas, bananas caindo ----
    type FP = { key: string; cw: number; ch: number; draw: (p: Pen) => void; pos: [number, number, number]; w: number; h: number; flat?: boolean; soft?: boolean; rot?: number };
    const fx: FP[] = [];
    fx.push({ key: "blob|contact|#6a6478", cw: 128, ch: 128, draw: (p) => fxContact(p, "#6a6478"), pos: [BOY[0], 0.012, BOY[2]], w: 0.55, h: 0.4, flat: true });
    const n = pileAt(f);
    if (n > 0) {
      const pw = PILE_PX.w / 1000, ph = PILE_PX.h / 1000, sk = Math.cbrt(n / 300);
      fx.push({ key: "blob|contact|#7a6a50", cw: 128, ch: 128, draw: (p) => fxContact(p, "#7a6a50"), pos: [PILE[0], 0.011, PILE[2]], w: PILE_W * 1.25 * (0.35 + 0.65 * sk), h: 0.5 * (0.35 + 0.65 * sk), flat: true });
      fx.push({ key: `pile${n}`, cw: PILE_PX.w, ch: PILE_PX.h, draw: pileDraw(n), pos: [PILE[0], ph / 2 - 0.03, PILE[2]], w: pw, h: ph });
      // bananas caindo do alto em cima do monte enquanto ele enche
      if (n < 300) for (let i = 0; i < 4; i++) {
        const u = ((f * 0.09 + i / 4) % 1), x = PILE[0] + (hh(i + Math.floor(f * 0.09 + i / 4) * 7) - 0.5) * PILE_W * 0.6;
        fx.push({ key: `fall${i}`, cw: 240, ch: 120, draw: (p) => banana(p, 120, 60, hh(i) * 2 - 1, i + 40), pos: [x, 2.2 - u * (2.2 - PILE_H * sk), PILE[2] + 0.05], w: 0.24, h: 0.12, rot: u * 4 + i });
      }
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
    a.bind();
    for (const e of used) e.bind();
    void INK;
    return focus;
  }
}
