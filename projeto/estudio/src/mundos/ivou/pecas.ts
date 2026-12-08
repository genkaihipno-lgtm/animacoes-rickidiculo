// PEÇAS COMUNS do mundo do Ivou: materiais, texturas de canvas e a OBRA (junta milhares de caixas em poucas malhas).
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { twoTone } from "../../videos/pisa/shade";
import { NOINK } from "../../videos/pisa/ink";

export const mats = new Map<string, THREE.Material>();
export const lam = (key: string, p: THREE.MeshLambertMaterialParameters) => {
  let m = mats.get(key) as THREE.MeshLambertMaterial | undefined;
  if (!m) { m = twoTone(new THREE.MeshLambertMaterial(p)); mats.set(key, m); }
  return m;
};
export const glowMat = (col: string, k = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(col).multiplyScalar(k) });
export const canvasTex = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void, repeat?: [number, number]) => {
  const c = document.createElement("canvas"); c.width = w; c.height = h;
  draw(c.getContext("2d")!);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); }
  return t;
};
export const rep = (t: THREE.Texture | undefined, x: number, y: number) => { if (!t) return undefined; const c = t.clone(); c.repeat.set(x, y); c.needsUpdate = true; return c; };
export const box = (x0: number, y0: number, z0: number, x1: number, y1: number, z1: number) =>
  new THREE.BoxGeometry(Math.max(1e-4, x1 - x0), Math.max(1e-4, y1 - y0), Math.max(1e-4, z1 - z0)).translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
export const mesh = (g: THREE.BufferGeometry, m: THREE.Material | THREE.Material[], parent: THREE.Object3D, shadow = true) => {
  const o = new THREE.Mesh(g, m); o.castShadow = shadow; o.receiveShadow = true; parent.add(o); return o;
};
export const noink = <O extends THREE.Object3D>(o: O) => { o.traverse((n) => n.layers.set(NOINK)); return o; };
/** plano com textura de canvas (placa, cartaz, tela) virado para +z, depois girado por ry */
export const sheet = (parent: THREE.Object3D, tex: THREE.Texture, w: number, h: number, pos: [number, number, number], ry = 0, lit = true, glow = 1) => {
  const m = lit ? lam(`sheet${tex.uuid}`, { map: tex }) : new THREE.MeshBasicMaterial({ map: tex, color: new THREE.Color(1, 1, 1).multiplyScalar(glow) });
  const o = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); o.position.set(...pos); o.rotation.y = ry; o.receiveShadow = lit; parent.add(o);
  if (!lit) noink(o);
  return o;
};
export const hh = (i: number) => { const v = Math.sin(i * 127.1 + 1.3) * 43758.5453; return v - Math.floor(v); };
export const pick = <T,>(arr: readonly T[], r: number) => arr[Math.min(arr.length - 1, Math.floor(r * arr.length))];

/** UV em metros do mundo (cada face pega os dois eixos do plano dela): a textura fica do mesmo tamanho em qualquer parede */
export const worldUV = (g: THREE.BufferGeometry, tu: number, tv: number) => {
  const p = g.getAttribute("position"), n = g.getAttribute("normal"), uv = g.getAttribute("uv");
  for (let i = 0; i < p.count; i++) {
    const ax = Math.abs(n.getX(i)), ay = Math.abs(n.getY(i)), az = Math.abs(n.getZ(i));
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    if (ay >= ax && ay >= az) uv.setXY(i, x / tu, z / tv);
    else if (ax >= az) uv.setXY(i, z / tu, y / tv);
    else uv.setXY(i, x / tu, y / tv);
  }
  uv.needsUpdate = true;
  return g;
};

/** um material da obra: `tile` = tamanho em metros de uma volta da textura (sem tile: UV da própria peça) */
export type MatDef = { mat: () => THREE.Material; tile?: [number, number]; shadow?: boolean; glow?: boolean };

/**
 * OBRA: cada peça entra numa "caçamba" pelo nome do material; no fim (`entrega`) cada caçamba vira UMA malha só.
 * `em(x, z, ry, fn)` monta peças num sistema local (fachada no plano z = 0, rua para +z) e leva para o mundo.
 */
export class Obra {
  private bins = new Map<string, THREE.BufferGeometry[]>();
  private m = new THREE.Matrix4();
  constructor(private defs: (key: string) => MatDef) {}
  em(x: number, y: number, z: number, ry: number, fn: () => void) {
    const old = this.m.clone();
    this.m = old.clone().multiply(new THREE.Matrix4().makeRotationY(ry).setPosition(x, y, z));
    fn();
    this.m = old;
  }
  geo(mat: string, g: THREE.BufferGeometry) {
    g = g.index ? g.toNonIndexed() : g;
    g.applyMatrix4(this.m);
    for (const k of Object.keys(g.attributes)) if (!["position", "normal", "uv"].includes(k)) g.deleteAttribute(k);
    const d = this.defs(mat);
    if (d.tile) worldUV(g, d.tile[0], d.tile[1]);
    let b = this.bins.get(mat); if (!b) { b = []; this.bins.set(mat, b); }
    b.push(g);
    return g;
  }
  box(mat: string, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number) { return this.geo(mat, box(Math.min(x0, x1), Math.min(y0, y1), Math.min(z0, z1), Math.max(x0, x1), Math.max(y0, y1), Math.max(z0, z1))); }
  /** plano virado para +z (local), centro em (cx, cy, z), girado por ry */
  plane(mat: string, cx: number, cy: number, z: number, w: number, h: number, ry = 0) {
    return this.geo(mat, new THREE.PlaneGeometry(w, h).rotateY(ry).translate(cx, cy, z));
  }
  /** plano deitado (virado para cima) */
  floor(mat: string, x0: number, z0: number, x1: number, z1: number, y: number) {
    return this.geo(mat, new THREE.PlaneGeometry(x1 - x0, z1 - z0).rotateX(-Math.PI / 2).translate((x0 + x1) / 2, y, (z0 + z1) / 2));
  }
  cyl(mat: string, x: number, y0: number, z: number, r0: number, r1: number, h: number, seg = 12) {
    return this.geo(mat, new THREE.CylinderGeometry(r1, r0, h, seg).translate(x, y0 + h / 2, z));
  }
  /** tubo fino de a até b (fio, cano, barra) */
  rod(mat: string, a: [number, number, number], b: [number, number, number], r = 0.01, seg = 5) {
    const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b), d = vb.clone().sub(va), L = d.length();
    const g = new THREE.CylinderGeometry(r, r, L, seg);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()));
    g.translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
    return this.geo(mat, g);
  }
  /** fio pendurado (catenária) de a até b, caindo `sag` metros no meio */
  fio(mat: string, a: [number, number, number], b: [number, number, number], sag: number, r = 0.008) {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 10; i++) { const k = i / 10; pts.push(new THREE.Vector3(a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k - sag * 4 * k * (1 - k), a[2] + (b[2] - a[2]) * k)); }
    return this.geo(mat, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 10, r, 3, false));
  }
  entrega(parent: THREE.Object3D) {
    const out: Record<string, THREE.Mesh> = {};
    for (const [k, gs] of this.bins) {
      const d = this.defs(k);
      const g = mergeGeometries(gs, false); if (!g) continue;
      const o = new THREE.Mesh(g, d.mat()); o.castShadow = d.shadow !== false && !d.glow; o.receiveShadow = !d.glow;
      if (d.glow) noink(o);
      parent.add(o); out[k] = o;
    }
    this.bins.clear();
    return out;
  }
}
