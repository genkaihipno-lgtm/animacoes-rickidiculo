// Boneco humano "chapado 2.5D": anatomia normal (pescoço, ombros, cotovelos, mãos com 5 dedos, joelhos, pés, rosto com
// nariz, orelhas, lábios, íris), desenhado em Canvas2D por um esqueleto (FK) e com GIRO: turn -1 .. 0 .. 1
// (perfil olhando para a esquerda da tela .. de frente .. perfil para a direita). No mundo 3D o giro vem do ângulo entre
// a câmera e a direção em que o personagem está virado, então a câmera andando em volta faz ele virar de 3/4 / perfil.
// Tela de 600 x 1000 unidades (igual ao cartão do kit), sola em y = 975, altura ~7 cabeças.
import { Pen, INK, mul } from "../../videos/pisa/toon";

type P2 = [number, number];
const rad = (d: number) => (d * Math.PI) / 180;
const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const add = (a: P2, d: number, ang: number): P2 => [a[0] + Math.sin(ang) * d, a[1] + Math.cos(ang) * d]; // ang 0 = para baixo

export type HumanLook = { skin: string; hair: string; eye: string; shirt: string; jacket: string; pants: string; shoes: string; sole: string };
export const RAPAZ_H: HumanLook = { skin: "#f2c6a0", hair: "#2a201a", eye: "#5b3a24", shirt: "#f4f1ea", jacket: "#3f6fb5", pants: "#3b4a66", shoes: "#f4f1ea", sole: "#c9c3b8" };

export type HandK = "relaxed" | "open" | "fist" | "hold" | "point";
export type HExpr = "neutral" | "smile" | "grin" | "shock" | "nervous" | "worried" | "laugh";
export type HumanPose = {
  /** -1 perfil p/ esquerda da tela .. 0 frente .. 1 perfil p/ direita */
  turn?: number;
  /** [ombro, cotovelo] em graus. Ombro: 0 = braço pendurado, + abre para fora / levanta (180 = para cima).
   *  Cotovelo: + dobra o antebraço para dentro (em direção à cabeça/peito). L = lado esquerdo da TELA. */
  armL?: [number, number]; armR?: [number, number];
  handL?: HandK; handR?: HandK;
  /** pernas: [abertura em graus, flexão do joelho 0..1] */
  legL?: [number, number]; legR?: [number, number];
  lean?: number; headTilt?: number; lift?: number;
  expr?: HExpr; look?: [number, number]; blink?: number; breathe?: number; sweat?: boolean;
  /** ângulo de tela de onde vem a luz principal */
  light?: number;
};

const OL = 6.5; // contorno (unidades da tela de 600)

/** contorno de um membro: polilinha com larguras por ponto e pontas arredondadas */
export const capsule = (pts: P2[], ws: number[]): P2[] => {
  const n = pts.length, L: P2[] = [], R: P2[] = [];
  const nor = (i: number): P2 => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
    return [-dy / l, dx / l];
  };
  for (let i = 0; i < n; i++) { const [nx, ny] = nor(i), h = ws[i] / 2; L.push([pts[i][0] + nx * h, pts[i][1] + ny * h]); R.push([pts[i][0] - nx * h, pts[i][1] - ny * h]); }
  const cap = (c: P2, from: P2, h: number, dirA: number): P2[] => {
    const out: P2[] = [], a0 = Math.atan2(from[1] - c[1], from[0] - c[0]);
    for (let k = 1; k < 8; k++) { const a = a0 + dirA * (Math.PI * k) / 8; out.push([c[0] + Math.cos(a) * h, c[1] + Math.sin(a) * h]); }
    return out;
  };
  const end = cap(pts[n - 1], L[n - 1], ws[n - 1] / 2, -1), start = cap(pts[0], R[0], ws[0] / 2, -1);
  return [...L, ...end, ...R.reverse(), ...start];
};
/** curva suave por 3 pontos (Bezier quadrática passando pelo meio) */
export const bend = (a: P2, k: P2, b: P2, n = 8): P2[] => {
  const c: P2 = [2 * k[0] - (a[0] + b[0]) / 2, 2 * k[1] - (a[1] + b[1]) / 2], out: P2[] = [];
  for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t; out.push([u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]]); }
  return out;
};
export const ellP = (cx: number, cy: number, rx: number, ry: number, rot = 0, n = 40, a0 = 0, a1 = 360): P2[] => {
  const out: P2[] = [], c = Math.cos(rot), s = Math.sin(rot);
  for (let i = 0; i <= n; i++) { const a = rad(a0 + ((a1 - a0) * i) / n), x = Math.cos(a) * rx, y = Math.sin(a) * ry; out.push([cx + x * c - y * s, cy + x * s + y * c]); }
  return out;
};
const shaded = (p: Pen, pts: P2[], col: string, light: number, ol = OL, flat = 0.4) => {
  p.gradFill(pts, col, mul(col, [0.72, 0.74, 0.86]), light, flat);
  if (ol) p.poly(pts, null, ol);
};

/** mão: punho em w, direção do antebraço ang (0 = para baixo); side = lado da tela (-1/1) p/ o polegar ficar para dentro */
const hand = (p: Pen, w: P2, ang: number, kind: HandK, side: number, skin: string, light: number, S = 1) => {
  const d = (q: P2, dist: number, a: number) => add(q, dist * S, a);
  const inward = -side; // polegar para o lado do corpo
  const perp = ang + (Math.PI / 2) * inward; // direção "para dentro" no plano da tela
  const palmEnd = d(w, 44, ang);
  const palm = capsule([d(w, 6, ang), palmEnd], [36 * S, 40 * S]);
  if (kind === "fist" || kind === "hold") {
    const fist = capsule([d(w, 8, ang), d(w, 40, ang)], [42 * S, 46 * S]);
    shaded(p, fist, skin, light);
    for (let i = 0; i < 4; i++) { // dedos dobrados: 4 gomos na frente
      const base = add(d(w, 34, ang), (-15 + i * 10) * S, perp);
      p.poly(ellP(base[0], base[1], 6 * S, 9 * S, -ang), skin, OL * 0.6);
    }
    const th = add(d(w, 16, ang), 16 * S, perp); // polegar por cima
    p.poly(capsule([th, add(th, 16 * S, ang + 0.9 * inward)], [13 * S, 11 * S]), skin, OL * 0.7);
    return;
  }
  // dedos: indicador..mínimo abrindo em leque; "relaxed" curva um pouco para dentro
  const spread = kind === "open" ? 0.16 : 0.07, curl = kind === "relaxed" ? 0.35 * inward : 0;
  const lens = [34, 38, 35, 28];
  const fingers: P2[][] = [];
  for (let i = 0; i < 4; i++) {
    const off = (-13 + i * 9) * S * -inward; // indicador do lado do polegar
    const b0 = add(palmEnd, off, perp - Math.PI); // sobre a linha dos nós
    const fa = ang + (i - 1.5) * spread * -inward;
    const ext = kind === "point" && i > 0 ? 0.4 : 1;
    const m = add(b0, lens[i] * 0.55 * S * ext, fa), tip = add(m, lens[i] * 0.45 * S * ext, fa + curl * (kind === "point" && i === 0 ? 0 : 1));
    fingers.push(capsule([b0, m, tip], [11 * S, 10 * S, 9 * S]));
  }
  for (const f of fingers) p.poly(f, skin, OL * 0.6);
  shaded(p, palm, skin, light, OL * 0.8);
  // polegar: sai da base da palma, para dentro e para frente
  const t0 = add(d(w, 14, ang), 15 * S, perp), t1 = add(t0, 20 * S, ang + 0.7 * inward), t2 = add(t1, 16 * S, ang + 0.25 * inward);
  p.poly(capsule([t0, t1, t2], [15 * S, 12 * S, 10 * S]), skin, OL * 0.7);
};

/** desenha o personagem inteiro */
export const human = (p: Pen, L: HumanLook, o: HumanPose = {}) => {
  // o desenho ocupa 86 % da tela, a partir da sola: sobra espaço em cima para mãos levantadas e pulos
  p.g.save(); p.g.translate(300, 975); p.g.scale(HUMAN_K, HUMAN_K); p.g.translate(-300, -975);
  try { drawHuman(p, L, o); } finally { p.g.restore(); }
};
/** fração da tela de 1000 ocupada pelo desenho (altura do boneco em unidades = 875 * HUMAN_K) */
export const HUMAN_K = 0.86;
const drawHuman = (p: Pen, L: HumanLook, o: HumanPose) => {
  const t = clamp(o.turn ?? 0, -1, 1), at = Math.abs(t), light = o.light ?? rad(-120);
  const armL = o.armL ?? [8, -6], armR = o.armR ?? [8, -6];
  const legL = o.legL ?? [3, 0], legR = o.legR ?? [3, 0];
  const breath = Math.sin((o.breathe ?? 0) * Math.PI * 2);
  const cx = 300, sole = 975 + (o.lift ?? 0);
  // ---- pernas (de baixo para cima: a altura do quadril sai das pernas) ----
  const THIGH = 205, SHIN = 200, ANK = 30;
  const legLen = (lg: [number, number]) => (THIGH + SHIN) * (1 - 0.22 * lg[1]) * Math.cos(rad(lg[0])) + ANK;
  const hipY = sole - Math.max(legLen(legL), legLen(legR)) - 12;
  const narrow = 1 - 0.5 * at; // larguras laterais encolhem no perfil
  const lean = rad(o.lean ?? 0);
  // ---- tronco (pontos-chave) ----
  const waistY = hipY - 70, shY = hipY - 255 + breath * 2, neckY = shY - 40;
  const tx = (y: number) => cx + Math.sin(lean) * (hipY - y) + t * 10; // eixo do corpo inclinado
  const SW = 112 * (1 - 0.42 * at), WW = 66 * (1 - 0.25 * at), HW = 84 * (1 - 0.3 * at);
  const sh = (s: number): P2 => [tx(shY) + s * (SW - 20) * (1 - 0.75 * at) + t * 8, shY + 14];
  const hipJ = (s: number): P2 => [tx(hipY) + s * 46 * narrow, hipY + 14];
  // ---- quem está atrás: no giro, o lado oposto ao rosto fica atrás do corpo ----
  const far = t > 0.15 ? -1 : t < -0.15 ? 1 : 0;
  // braço: ombro -> cotovelo -> punho
  const armPts = (s: number, a: [number, number]) => {
    const S0 = sh(s), ua = s * rad(a[0]) * (1 - 0.25 * at), E = add(S0, 158, ua), fa = ua + s * rad(a[1]), W = add(E, 142, fa);
    return { S0, E, W, fa };
  };
  const drawArm = (s: number, a: [number, number], hk: HandK) => {
    const { S0, E, W, fa } = armPts(s, a);
    const back = s === far;
    const sleeve = back ? mul(L.jacket, [0.82, 0.84, 0.9]) : L.jacket;
    const sk = back ? mul(L.skin, [0.9, 0.9, 0.94]) : L.skin;
    hand(p, W, fa, hk, s, sk, light);
    const cuff = add(W, -10, fa);
    shaded(p, capsule([S0, E, cuff], [54, 44, 38]), sleeve, light);
    // punho da manga
    const c1 = add(cuff, 19, fa + Math.PI / 2), c2 = add(cuff, 19, fa - Math.PI / 2);
    p.stroke([c1, c2], OL * 0.8, INK);
    // dobra do cotovelo
    p.stroke(bend(add(E, 10, fa + Math.PI / 2 * s), add(E, 2, fa), add(E, 10, fa - Math.PI / 2 * s), 4), OL * 0.55, mul(sleeve, [0.55, 0.55, 0.6]));
  };
  const drawLeg = (s: number, lg: [number, number]) => {
    const H0 = hipJ(s), spread = s * rad(lg[0]), fl = lg[1];
    const K: P2 = [H0[0] + Math.sin(spread) * THIGH * (1 - 0.22 * fl) + s * 10 * fl, H0[1] + Math.cos(spread) * THIGH * (1 - 0.22 * fl)];
    const A: P2 = [K[0] + Math.sin(spread * 0.4) * SHIN * (1 - 0.22 * fl) - s * 6 * fl, sole - ANK];
    const back = s === far;
    const col = back ? mul(L.pants, [0.82, 0.84, 0.9]) : L.pants;
    // tênis: aponta levemente para fora; no giro aponta para onde o rosto olha
    const dir = at > 0.2 ? Math.sign(t) : s * 0.35, len = 52 + 30 * at;
    const toe: P2 = [A[0] + dir * len, sole - 8], heel: P2 = [A[0] - dir * (14 + 10 * at), sole - 6];
    const shoe: P2[] = [[heel[0], sole - 34], ...bend([A[0] + dir * 10, sole - 40], [A[0] + dir * len * 0.7, sole - 30], [toe[0], sole - 14], 6), [toe[0] + dir * 4, sole - 2], [heel[0], sole - 2]];
    shaded(p, capsule([H0, K, [A[0], A[1] - 4]], [74, 58, 46]), col, light);
    p.stroke(bend(add(K, 12, Math.PI / 2), add(K, -3, 0), add(K, 12, -Math.PI / 2), 4), OL * 0.5, mul(col, [0.6, 0.6, 0.66])); // joelho
    if (at < 0.3) { // tênis de frente: bico arredondado visto de cima/frente
      const sx = A[0] + s * 8, top: P2[] = [...ellP(sx, sole - 14, 34, 26, 0, 24, 180, 360), [sx + 34, sole - 2], [sx - 34, sole - 2]];
      p.poly(top, L.shoes, OL);
      p.stroke([[sx - 34, sole - 7], [sx + 34, sole - 7]], 9, L.sole);
      p.stroke([[sx - 12, sole - 30], [sx + 12, sole - 30]], OL * 0.5, "#9aa3b2");
      p.stroke([[sx - 10, sole - 22], [sx + 10, sole - 22]], OL * 0.5, "#9aa3b2");
    } else {
      p.poly(shoe, L.shoes, OL);
      p.stroke([[heel[0] + dir * 2, sole - 9], [toe[0] + dir * 2, sole - 9]], 8, L.sole);
      p.stroke([[A[0] + dir * 6, sole - 34], [A[0] + dir * 26, sole - 26]], OL * 0.5, "#9aa3b2"); // cadarço
    }
  };
  // ordem: membros de trás -> tronco -> membros da frente
  if (far) { drawLeg(far, far < 0 ? legL : legR); drawArm(far, far < 0 ? armL : armR, (far < 0 ? o.handL : o.handR) ?? "relaxed"); }
  // calça: quadril (as pernas entram por cima e escondem a virilha)
  const pelvis: P2[] = [[tx(waistY + 30) - HW * 0.95, waistY + 30], [tx(waistY + 30) + HW * 0.95, waistY + 30], [hipJ(1)[0] + 36 * narrow, hipY + 30], [tx(hipY), hipY + 40], [hipJ(-1)[0] - 36 * narrow, hipY + 30]];
  for (const s of [-1, 1]) if (s !== far) drawLeg(s, s < 0 ? legL : legR);
  // quadril por cima do topo das pernas, só com contorno nas laterais (a virilha fica com as linhas internas das pernas)
  shaded(p, pelvis, L.pants, light, 0);
  p.stroke([pelvis[1], pelvis[2]], OL, INK); p.stroke([pelvis[0], pelvis[4]], OL, INK);
  p.stroke([[tx(hipY), hipY + 4], [tx(hipY), hipY + 40]], OL * 0.6, mul(L.pants, [0.55, 0.55, 0.62])); // costura
  // tronco: camiseta + jaqueta aberta
  const torso: P2[] = [
    [tx(neckY + 30) - 34 * narrow, neckY + 28], ...bend([tx(shY) - SW + 18, shY + 4], [tx(shY) - SW - 4, shY + 40], [tx(shY + 110) - SW + 20, shY + 150], 6),
    [tx(waistY) - WW - 6, waistY], [tx(waistY + 40) - HW, waistY + 42], [tx(waistY + 40) + HW, waistY + 42], [tx(waistY) + WW + 6, waistY],
    ...bend([tx(shY + 110) + SW - 20, shY + 150], [tx(shY) + SW + 4, shY + 40], [tx(shY) + SW - 18, shY + 4], 6), [tx(neckY + 30) + 34 * narrow, neckY + 28],
  ];
  // pescoço (atrás da gola)
  const nx = tx(neckY) + t * 8;
  shaded(p, [[nx - 26, neckY - 30], [nx + 26, neckY - 30], [nx + 30, neckY + 40], [nx - 30, neckY + 40]], L.skin, light);
  shaded(p, torso, L.jacket, light, OL, 0.45);
  p.clip(torso, () => {
    // camiseta no meio (some um pouco no giro: aparece do lado para onde ele olha)
    const sx = tx(shY) + t * 26, w0 = 46 * (1 - 0.3 * at);
    p.gradFill([[sx - w0, neckY + 20], [sx + w0, neckY + 20], [sx + w0 * 0.8, waistY + 50], [sx - w0 * 0.8, waistY + 50]], L.shirt, mul(L.shirt, [0.85, 0.86, 0.92]), light, 0.5);
    p.stroke([[sx - w0, neckY + 20], [sx - w0 * 0.8, waistY + 50]], OL * 0.9, INK);
    p.stroke([[sx + w0, neckY + 20], [sx + w0 * 0.8, waistY + 50]], OL * 0.9, INK);
    // bolsos da jaqueta e zíper
    for (const s of [-1, 1]) p.stroke([[sx + s * (w0 + 22), waistY - 18], [sx + s * (w0 + 58), waistY - 30]], OL * 0.7, mul(L.jacket, [0.5, 0.5, 0.58]));
    p.stroke([[sx - w0 - 4, neckY + 30], [sx - w0 * 0.8 - 4, waistY + 46]], 4, "#c9ced6");
    // barra da jaqueta
    p.stroke([[tx(waistY + 30) - HW, waistY + 30], [tx(waistY + 30) + HW, waistY + 30]], 10, mul(L.jacket, [0.78, 0.8, 0.88]));
    // gola da camiseta
    p.stroke(bend([sx - 26, neckY + 22], [sx, neckY + 40], [sx + 26, neckY + 22], 6), OL * 0.8, INK);
  });
  // gola da jaqueta (lapelas)
  for (const s of [-1, 1]) {
    if (s * t > 0.6) continue; // no perfil a lapela do lado do rosto fica escondida
    const sx = tx(shY) + t * 26, k = 1 - 0.45 * at;
    p.poly([[sx + s * 34 * k, neckY + 16], [sx + s * 66 * k, neckY + 26], [sx + s * 48 * k, neckY + 70]], mul(L.jacket, [0.86, 0.88, 0.94]), OL * 0.8);
  }
  // braços da frente
  if (far) { const s = -far; drawArm(s, s < 0 ? armL : armR, (s < 0 ? o.handL : o.handR) ?? "relaxed"); }
  else for (const s of [-1, 1]) drawArm(s, s < 0 ? armL : armR, (s < 0 ? o.handL : o.handR) ?? "relaxed");
  // ---- cabeça ----
  head(p, L, o, [tx(neckY) + t * 6, neckY - 92], t, light);
};

const head = (p: Pen, L: HumanLook, o: HumanPose, c: P2, t: number, light: number) => {
  const at = Math.abs(t), hw = 54, hh = 68, [hx, hy] = c;
  const tilt = rad(o.headTilt ?? 0);
  const prevRot = p.rot;
  p.rot = tilt ? [tilt, hx, hy + hh] : null;
  // crânio + mandíbula (o queixo vai para o lado do giro)
  const skull: P2[] = [];
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2, x = Math.cos(a), y = Math.sin(a);
    const jaw = y > 0 ? 1 - 0.3 * y * y : 1; // queixo mais estreito
    skull.push([hx + x * hw * jaw + (y > 0 ? t * 10 * y : -t * 4), hy + y * hh]);
  }
  // orelhas (a do lado de trás aparece mais no giro; a do lado do rosto some)
  for (const s of [-1, 1]) {
    if (t * s > 0.55) continue;
    const ex = hx + s * hw * (1 - 0.5 * Math.max(0, t * s)) - t * hw * 0.38 * (s * t < 0 ? 1 : 0.2);
    p.poly(ellP(ex, hy + 6, 11, 18), L.skin, OL * 0.8);
    p.stroke(bend([ex - s * 2, hy - 4], [ex + s * 4, hy + 6], [ex, hy + 16], 4), OL * 0.45, mul(L.skin, [0.7, 0.62, 0.62]));
  }
  shaded(p, skull, L.skin, light, OL, 0.55);
  // nariz: de frente só a ponta e as narinas; no giro o perfil sai para o lado
  const fx = hx + t * hw * 0.5; // centro do rosto
  const ny = hy + 22;
  if (at < 0.25) {
    p.stroke(bend([fx - 3, hy - 2], [fx - 6, ny - 4], [fx - 2, ny + 4], 5), OL * 0.5, mul(L.skin, [0.62, 0.52, 0.5]));
    p.stroke(bend([fx - 9, ny + 4], [fx, ny + 9], [fx + 9, ny + 4], 5), OL * 0.55, mul(L.skin, [0.55, 0.45, 0.45]));
  } else {
    const dir = Math.sign(t), tip = fx + dir * (8 + 10 * at);
    p.stroke(bend([fx + dir * 1, hy - 6], [tip - dir * 2, ny - 2], [tip, ny + 3], 6), OL * 0.6, mul(L.skin, [0.55, 0.45, 0.45]));
    p.stroke(bend([tip, ny + 3], [tip - dir * 6, ny + 9], [fx - dir * 2, ny + 6], 5), OL * 0.6, mul(L.skin, [0.55, 0.45, 0.45]));
  }
  // olhos
  const ex = (s: number) => fx + s * 22 * (1 - 0.35 * at) + (s * t < 0 ? 0 : 0);
  const expr = o.expr ?? "neutral";
  const blink = clamp(o.blink ?? 0, 0, 1);
  const wide = expr === "shock" ? 1.35 : expr === "laugh" ? 0.35 : expr === "smile" || expr === "grin" ? 0.8 : 1;
  const [lx, ly] = o.look ?? [0, 0];
  for (const s of [-1, 1]) {
    const far = t * s < -0.3; // olho do lado de trás: menor e espremido; no perfil some
    if (far && at > 0.75) continue;
    const k = far ? 1 - 0.45 * at : 1, X = ex(s), Y = hy - 2;
    const rx = 13 * k, ry = 9 * wide * (1 - blink);
    if (ry < 1.5 || expr === "laugh") {
      p.stroke(bend([X - rx, Y], [X, Y + (expr === "laugh" ? -8 : 2)], [X + rx, Y], 5), OL * 0.8, INK);
      continue;
    }
    p.poly(ellP(X, Y, rx, ry), "#ffffff", OL * 0.55);
    const ir = Math.min(ry, 7.5 * (expr === "shock" ? 0.75 : 1)) * (far ? 0.9 : 1);
    const ix = X + clamp(lx * 5 + t * 4, -rx + ir, rx - ir), iy = Y + ly * 3;
    p.clip(ellP(X, Y, rx, ry), () => { p.dot(ix, iy, ir, L.eye); p.dot(ix, iy, ir * 0.5, "#140c08"); p.dot(ix - ir * 0.35, iy - ir * 0.4, ir * 0.3, "#ffffff"); });
    p.stroke(ellP(X, Y, rx + 1, ry + 1, 0, 16, 190, 350), OL * 0.9, INK); // pálpebra de cima mais grossa
  }
  // sobrancelhas
  for (const s of [-1, 1]) {
    const X = ex(s), k = t * s < -0.3 ? 1 - 0.45 * at : 1;
    let inner = 0, outer = 0, lift = 0;
    if (expr === "shock") lift = -10;
    if (expr === "worried" || expr === "nervous") { inner = -9; outer = 3; }
    if (expr === "grin" || expr === "smile" || expr === "laugh") lift = -3;
    const y0 = hy - 24 + lift;
    p.stroke([[X - s * 13 * k, y0 + inner], [X, y0 - 3 + (inner + outer) / 2], [X + s * 14 * k, y0 + outer]], 7, L.hair);
  }
  // boca
  const mx = fx + t * 4, my = hy + 44, mw = 20 * (1 - 0.3 * at);
  const lip = "#b85a5a", dark = "#4a1620";
  if (expr === "neutral") p.stroke(bend([mx - mw * 0.8, my], [mx, my + 2], [mx + mw * 0.8, my], 5), OL * 0.7, mul(L.skin, [0.45, 0.32, 0.32]));
  else if (expr === "smile") p.stroke(bend([mx - mw, my - 4], [mx, my + 7], [mx + mw, my - 4], 6), OL * 0.8, mul(L.skin, [0.45, 0.32, 0.32]));
  else if (expr === "grin" || expr === "laugh") {
    const h = expr === "laugh" ? 22 : 13;
    const m: P2[] = [[mx - mw - 2, my - 5], ...bend([mx - mw, my - 3], [mx, my + h], [mx + mw, my - 3], 8), [mx + mw + 2, my - 5], [mx, my - 1]];
    p.poly(m, dark, OL * 0.7);
    p.clip(m, () => { p.poly([[mx - mw, my - 8], [mx + mw, my - 8], [mx + mw, my + 2], [mx - mw, my + 2]], "#ffffff", 0); if (expr === "laugh") p.dot(mx, my + h, 10, "#e07a80"); });
  } else if (expr === "shock") {
    p.poly(ellP(mx, my + 4, 11 * (1 - 0.3 * at), 16), dark, OL * 0.7);
    p.clip(ellP(mx, my + 4, 11, 16), () => p.dot(mx, my + 18, 9, "#e07a80"));
  } else if (expr === "nervous" || expr === "worried") {
    const m: P2[] = [[mx - mw, my + 2], [mx - mw * 0.5, my - 2], [mx, my + 2], [mx + mw * 0.5, my - 2], [mx + mw, my + 2], [mx + mw * 0.5, my + 8], [mx, my + 5], [mx - mw * 0.5, my + 8]];
    if (expr === "nervous") { p.poly(m, "#ffffff", OL * 0.6); p.stroke([[mx - mw + 3, my + 3], [mx + mw - 3, my + 3]], 2, "#9a9a9a"); }
    else p.stroke(bend([mx - mw * 0.8, my + 4], [mx, my - 3], [mx + mw * 0.8, my + 4], 6), OL * 0.7, mul(L.skin, [0.45, 0.32, 0.32]));
  }
  void lip;
  // cabelo curto: massa por cima, franja, costeleta; no giro a massa vai para a nuca
  const hairPts: P2[] = [
    [hx - hw - 4 - t * 6, hy + 6], ...bend([hx - hw - 6 - t * 8, hy - 30], [hx - t * 14, hy - hh - 16], [hx + hw + 6 - t * 8, hy - 30], 14), [hx + hw + 4 - t * 6, hy + 6],
    [hx + hw - 4 - t * 4, hy - 16], [fx + 30, hy - 34], [fx + 10, hy - 40], [fx - 6, hy - 32], [fx - 22, hy - 42], [fx - 40, hy - 30], [hx - hw + 4 - t * 4, hy - 16],
  ];
  shaded(p, hairPts, L.hair, light, OL, 0.6);
  p.stroke(bend([hx - 10 - t * 10, hy - hh + 2], [hx + 8 - t * 10, hy - hh + 18], [hx + 26 - t * 10, hy - hh + 10], 5), 3, mul(L.hair, [1.8, 1.8, 1.8])); // brilho
  if (o.sweat) {
    const sx = hx + (t > 0 ? -1 : 1) * (hw - 4), sy = hy - 30;
    p.poly([[sx, sy - 14], [sx + 8, sy + 2], [sx, sy + 8], [sx - 8, sy + 2]], "#bfe6ff", OL * 0.5);
  }
  p.rot = prevRot;
};
