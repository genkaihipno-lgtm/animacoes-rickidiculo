// CENÁRIO ÚNICO: cozinha de casa de dia (aprovada no micro-ondas e na banana). Construída uma vez, todo vídeo usa a
// mesma (decisão de 06/12/2026, lições do "O Motor": lugar que aparece em mais de um vídeo não se redesenha).
// Tamanhos reais em metros: parede do fundo em z = -0,62, pia em x = -0,85, geladeira à esquerda, fogão à direita.
// Móveis Kenney CC0 (public/microondas/kenney), recoloridos.
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { staticFile } from "remotion";
import { twoTone, TONE, CHAR } from "../../videos/pisa/shade";
import { NOINK } from "../../videos/pisa/ink";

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
export const DAY = {
  lit: [1.38, 1.3, 1.12], shade: [0.5, 0.52, 0.66], lift: [0.08, 0.09, 0.13], lambert: 0.35, sideK: 0.88, term: 0.18,
  charTint: [1.0, 0.98, 0.94], charShade: 0.88, charGrad: 0.06, bodyGrad: 0.18, sideTint: [0.9, 0.92, 1.0],
};
export const SUN_DIR = new THREE.Vector3(-0.55, 1.0, 0.75).normalize();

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


/** monta a cozinha inteira dentro de R (sem luz do sol: o vídeo cria o sol e chama luzDoDia a cada quadro) */
export const montaCozinha = (R: THREE.Group, kit: Kit, fruteira = true) => {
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
    if (fruteira) { // fruteira na bancada, feita por código
    const bowl = lam("bowl", { color: "#d9483b" });
    mesh(new THREE.SphereGeometry(0.13, 32, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2).scale(1, 0.55, 1).translate(0.2, 0.99, -0.32), bowl, R);
    const yel = lam("ban3d", { color: "#f6d23c" });
    for (let i = 0; i < 4; i++) {
      const g = new THREE.TorusGeometry(0.09, 0.018, 8, 16, Math.PI * 0.75).rotateZ(Math.PI * 1.12 + i * 0.12).rotateY(i * 0.5).translate(0.2 + (i - 1.5) * 0.025, 1.06, -0.32);
      mesh(g, yel, R);
    }
    }
};

/** aplica a luz do dia nos materiais (chamar a cada quadro, depois de posicionar a câmera) */
export const luzDoDia = () => {
    const L = DAY;
    TONE.uLitCol.value.set(L.lit[0], L.lit[1], L.lit[2]); TONE.uShadeCol.value.set(L.shade[0], L.shade[1], L.shade[2]); TONE.uShadeLift.value.set(L.lift[0], L.lift[1], L.lift[2]);
    TONE.uLambert.value = L.lambert; TONE.uSideK.value = L.sideK; TONE.uTerm.value = L.term; TONE.uBounce.value.set(0.02, 0.01, 0); TONE.uSat.value = 1.08;
    CHAR.uCharTint.value.set(L.charTint[0], L.charTint[1], L.charTint[2]); CHAR.uCharShade.value = L.charShade; CHAR.uGrad.value = L.charGrad;
    CHAR.uBodyGrad.value = L.bodyGrad; CHAR.uSideTint.value.set(L.sideTint[0], L.sideTint[1], L.sideTint[2]);

};
