// Mundo do MOLDE: o cenário único (cozinha de dia, src/base/cenarios) + o boneco único (src/base/boneco).
// TROQUE: o visual do personagem (LOOK), a pose por quadro (poseAt) e os cartões de efeito (fx).
// Nunca redesenhe mão, braço ou cabeça aqui: se faltar algo no boneco, acrescente em src/base/boneco e rode o teste da base.
import * as THREE from "three";
import { NOINK } from "../videos/pisa/ink";
import { Pool, Actor, Fx } from "../videos/pisa/cast";
import { Pen, fxContact } from "../videos/pisa/toon";
import { paperHuman, PaperPose, PaperLook, RAPAZ_P } from "../base/boneco";
import { Kit, montaCozinha, luzDoDia, SUN_DIR } from "../base/cenarios/cozinha";
import { FPS, T, BOY, camAt } from "./story";
export { loadKit } from "../base/cenarios/cozinha";
export type { Kit };

/** TROQUE: o visual. A estampa @Rickidiculo na camiseta (print) fica: quem repostar leva o crédito junto */
export const LOOK: PaperLook = { ...RAPAZ_P, print: "@Rickidiculo" };

const hh = (i: number) => { const v = Math.sin(i * 127.1) * 43758.5453; return v - Math.floor(v); };
const LID = [0.5, 1, 1, 0.5];
/** piscadas: nas trocas de pose (swaps) e soltas a cada ~1-2 s */
const lidAt = (f: number, swaps: number[]) => {
  for (const s of swaps) { const k = f - s + 1; if (k >= 0 && k < 4) return LID[k]; }
  let s = 9;
  for (let n = 0; s <= f && n < 400; n++) { const k = f - s; if (k >= 0 && k < 4) return LID[k]; s += Math.round(18 + 50 * hh(n + 3)); }
  return 0;
};
const F = (s: number) => Math.round(s * FPS);
/** TROQUE: pose por quadro. A pose é ponto de partida: ajuste em cada cena (catálogo é atalho, não gaiola).
 *  Objeto na mão: segura: { side: 1, item: "banana" } (itens em src/base/boneco/objetos.ts) */
const poseAt = (id: number, f: number): { pose: PaperPose; swaps: number[]; hop: number } => {
  if (id === 1) return { pose: { armR: [12, -20], armL: [10, -8], expr: f >= F(T.molde) ? "surprise" : "smile", look: [0, 0] }, swaps: [F(T.molde)], hop: 0 };
  if (id === 2) return { pose: { armR: [22, -35], handR: "open", armL: [10, -8], expr: "grin", look: [0.4, 0], turn: 0.15 }, swaps: [60], hop: 0 };
  return { pose: { armR: [15, -10], armL: [15, -10], handL: "open", handR: "open", expr: f >= F(T.resto) ? "smug" : "smile", look: [0, 0] }, swaps: [150, F(T.resto)], hop: 0 };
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
    montaCozinha(R, kit);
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
    luzDoDia();

    // ---- personagem (cartão de papel, sempre de frente para a câmera; luz do lado certo) ----
    const right = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0);
    const light = Math.round(Math.atan2(-SUN_DIR.y, SUN_DIR.dot(right)) / (Math.PI / 4)) * (Math.PI / 4);
    const rp = poseAt(id, f), a = this.actor;
    a.mesh.visible = true;
    const d = cam.position.distanceTo(new THREE.Vector3(BOY[0], 1.2, BOY[2]));
    const [w, h, k] = d < 3.2 ? [1800, 3000, 3.0] : [1080, 1800, 1.8];
    const pp: PaperPose = { ...rp.pose, blink: lidAt(f, rp.swaps), light };
    a.r = this.pool.req(`papel|${JSON.stringify(pp)}`, w, h, k, (p) => paperHuman(p, LOOK, pp));
    a.mesh.position.set(BOY[0], BOY[1] + rp.hop, BOY[2]);
    a.mesh.rotation.set(0, Math.atan2(cam.position.x - BOY[0], cam.position.z - BOY[2]), 0);
    a.mesh.scale.set(1.05, 1.05, 1.05); // boneco único: ~1,75 m

    // ---- cartões de efeito (TROQUE: acrescente aqui; nenhum efeito sem motivo) ----
    type FP = { key: string; cw: number; ch: number; draw: (p: Pen) => void; pos: [number, number, number]; w: number; h: number; flat?: boolean; soft?: boolean; rot?: number };
    const fx: FP[] = [];
    fx.push({ key: "blob|contact|#6a6478", cw: 128, ch: 128, draw: (p) => fxContact(p, "#6a6478"), pos: [BOY[0], 0.012, BOY[2]], w: 0.55, h: 0.4, flat: true });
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
    return focus;
  }
}
