// Boneco de PAPEL RECORTADO 2.5D (estilo estudado em projeto/referencias/BIBLIOTECA-ESTILO.md):
// - cada parte do corpo é uma peça chapada com pontas redondas, montada nas juntas (ombro, cotovelo, joelho) como boneco
//   articulado de papel; a peça de cima cobre a ponta da de baixo e a curva aparece;
// - sem contorno preto: borda com filete de luz (forte do lado da luz), degradê suave, textura de canvas e uma
//   sombrinha de "papel sobre papel" embaixo de cada peça;
// - cabeça-círculo grande com rosto 2D (olhos brancos com contorno fino e pupila pequena, sobrancelha grossa que faz a
//   expressão, nariz em "c", boca simples com língua rosa), orelhas em semicírculo e cabelo como peça por cima;
// - anatomia completa: pescoço, ombros, cotovelos, mãos com dedos, joelhos, pés.
// Mesmo esqueleto e mesma tela (600 x 1000, sola em y = 975) do human.ts, então troca um pelo outro no mundo.
import { Pen, mul, mix } from "../pisa/toon";
import { capsule, bend, ellP, HandK } from "./human";

type P2 = [number, number];
const rad = (d: number) => (d * Math.PI) / 180;
const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
const add = (a: P2, d: number, ang: number): P2 => [a[0] + Math.sin(ang) * d, a[1] + Math.cos(ang) * d]; // ang 0 = para baixo

export type PExpr = "neutral" | "smile" | "grin" | "laugh" | "surprise" | "shock" | "angry" | "sad" | "worried" | "nervous" | "smug" | "effort";
export type HairStyle = "curto" | "cachos" | "coque" | "espetado" | "careca";
export type PaperLook = {
  skin: string; hair: string; hairStyle: HairStyle; shirt: string; pants: string; shoes: string; sole: string;
  /** jaqueta aberta por cima da camiseta (mangas compridas da cor da jaqueta) */
  jacket?: string;
  /** bermuda (joelho e canela na cor da pele) */
  shorts?: boolean;
  /** estampa no peito (a assinatura do canal dentro do mundo) */
  print?: string;
  blush?: boolean;
  /** cor da íris (sem: olho de ponto preto, como nas referências) */
  iris?: string;
  /** íris brilhando (olhos dourados do Davi depois da quebra) */
  irisGlow?: boolean;
  glasses?: boolean;
  /** gravata (cor) */
  tie?: string;
  /** braço biônico: lado da TELA (-1 esquerda, 1 direita) */
  bionic?: -1 | 1;
  /** emissor do campo de força no peito */
  core?: boolean;
  /** regata (sem mangas: ombros e braços de fora) */
  tank?: boolean;
  /** saia (a cor é `pants`; pernas na cor da pele) */
  skirt?: boolean;
  /** chinelo em vez de tênis */
  chinelo?: boolean;
  /** brilho metálico no cabelo (prateado) */
  hairShine?: boolean;
  /** tapa-olho tecnológico (Ivou parte 5): lado da TELA do olho tapado (-1 esquerda, 1 direita) */
  patch?: -1 | 1;
};
export const RAPAZ_P: PaperLook = { skin: "#e8a878", hair: "#2a201a", hairStyle: "curto", shirt: "#f4f1ea", jacket: "#3f6fb5", pants: "#3b4a66", shoes: "#f4f1ea", sole: "#c9c3b8", print: "@Rickidiculo" };
export const MENINA_P: PaperLook = { skin: "#a8673f", hair: "#2b1a12", hairStyle: "cachos", shirt: "#e9c46a", pants: "#3b4a66", shorts: true, shoes: "#e2453c", sole: "#f4f1ea", print: "@Rickidiculo", blush: true };
export const MENINO_P: PaperLook = { skin: "#f0c49a", hair: "#c98b3a", hairStyle: "espetado", shirt: "#5e9c5a", pants: "#2f3542", shoes: "#3a3f4a", sole: "#e9e6de" };
export const MOCA_P: PaperLook = { skin: "#cb925e", hair: "#4a2a1c", hairStyle: "coque", shirt: "#c25a7a", pants: "#ece6d8", shoes: "#f4f1ea", sole: "#c9c3b8", blush: true };

export type PaperPose = {
  /** -1 perfil p/ esquerda da tela .. 0 frente .. 1 perfil p/ direita */
  turn?: number;
  /** [ombro, cotovelo] em graus (0 = braço pendurado; 180 = para cima). L = lado esquerdo da TELA. */
  armL?: [number, number]; armR?: [number, number];
  handL?: HandK; handR?: HandK;
  /** pernas: [abertura em graus, flexão do joelho 0..1] */
  legL?: [number, number]; legR?: [number, number];
  lean?: number; headTilt?: number; lift?: number;
  expr?: PExpr; look?: [number, number]; blink?: number; breathe?: number; sweat?: boolean;
  /** ângulo de tela de onde vem a luz principal (padrão: de cima à esquerda) */
  light?: number;
  /** lâminas saindo do antebraço biônico (0 recolhidas .. 1 para fora) */
  blades?: number;
  /** anel do tapa-olho aceso (0 .. 1) */
  patchGlow?: number;
  /** bolha do campo de força (0 .. 1) e flash de impacto (0 .. 1) */
  field?: number; fieldHit?: number;
};

const FACE = "#1b1420"; // traços do rosto (o único lugar com linha escura)
const TONGUE = "#e9808a";

// ---- material de papel ------------------------------------------------------------------------------------------------
const WEAVE = new WeakMap<CanvasRenderingContext2D, CanvasPattern>();
/** trama fina de canvas (fios cruzados claros e escuros, bem fraca) */
const weave = (g: CanvasRenderingContext2D) => {
  let pt = WEAVE.get(g);
  if (!pt) {
    const c = document.createElement("canvas"); c.width = c.height = 6;
    const x = c.getContext("2d")!;
    for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) {
      const thread = i % 3 === 0 || j % 3 === 0, cross = i % 3 === 0 && j % 3 === 0;
      const v = cross ? 0 : thread ? 255 : 0, a = cross ? 0.08 : thread ? 0.06 : 0.03;
      x.fillStyle = `rgba(${v},${v},${v},${a})`; x.fillRect(i, j, 1, 1);
    }
    pt = g.createPattern(c, "repeat")!; WEAVE.set(g, pt);
  }
  return pt;
};
const centre = (pts: P2[]) => {
  let cx = 0, cy = 0; for (const [x, y] of pts) { cx += x / pts.length; cy += y / pts.length; }
  let R = 1; for (const [x, y] of pts) R = Math.max(R, Math.hypot(x - cx, y - cy));
  return { cx, cy, R };
};
/** filete de luz na borda: claro do lado da luz, quase some do outro lado */
const rim = (p: Pen, pts: P2[], col: string, light: number, w: number) => {
  const g = p.g, { cx, cy, R } = centre(pts), dx = Math.cos(light), dy = Math.sin(light);
  const [ax, ay] = p.P(cx + dx * R, cy + dy * R), [bx, by] = p.P(cx - dx * R, cy - dy * R);
  const gr = g.createLinearGradient(ax, ay, bx, by);
  gr.addColorStop(0, mix(col, "#fff4dc", 0.72)); gr.addColorStop(0.45, mix(col, "#ffffff", 0.28)); gr.addColorStop(1, mul(col, [0.62, 0.62, 0.74]));
  g.save(); p.path(pts, true); g.strokeStyle = gr; g.lineWidth = w; g.lineJoin = "round"; g.stroke(); g.restore();
};
type PieceOpt = { shadow?: boolean; rim?: number; flat?: number; tex?: boolean };
/** uma peça de papel: sombrinha embaixo + degradê + trama + filete de luz */
const piece = (p: Pen, pts: P2[], col: string, light: number, o: PieceOpt = {}) => {
  const g = p.g;
  if (o.shadow !== false) {
    g.save(); g.shadowColor = "rgba(14,10,30,0.34)"; g.shadowBlur = 10; g.shadowOffsetX = 2; g.shadowOffsetY = 6;
    p.path(pts, true); g.fillStyle = col; g.fill(); g.restore();
  }
  p.gradFill(pts, col, mul(col, [0.66, 0.68, 0.84]), light, o.flat ?? 0.35);
  if (o.tex !== false) p.clip(pts, () => { g.fillStyle = weave(g); g.fillRect(-1000, -1000, 3000, 3000); });
  if ((o.rim ?? 4.5) > 0) rim(p, pts, col, light, o.rim ?? 4.5);
};
const line = (p: Pen, pts: P2[], w: number, col: string) => p.stroke(pts, w, col);

// ---- mão de papel -----------------------------------------------------------------------------------------------------
const hand = (p: Pen, w: P2, ang: number, kind: HandK, side: number, skin: string, light: number) => {
  const inward = -side, perp = ang + (Math.PI / 2) * inward;
  const crease = mul(skin, [0.72, 0.62, 0.6]);
  if (kind === "fist" || kind === "hold") {
    const fist = capsule([add(w, 8, ang), add(w, 40, ang)], [44, 48]);
    piece(p, fist, skin, light, { rim: 3.5 });
    for (let i = 1; i < 4; i++) { // separação dos dedos dobrados
      const b = add(add(w, 30, ang), (-19 + i * 10) * inward, perp);
      line(p, [b, add(b, 12, ang)], 2.6, crease);
    }
    const th = add(add(w, 14, ang), 18, perp);
    piece(p, capsule([th, add(th, 18, ang + 0.9 * inward)], [15, 13]), skin, light, { shadow: false, rim: 3 });
    return;
  }
  // mão aberta/relaxada/apontando: uma peça só (palma + dedos), dedos separados por vincos, polegar como peça à parte
  const spread = kind === "open" ? 0.17 : 0.06, curl = kind === "relaxed" ? 0.3 * inward : 0;
  const palmEnd = add(w, 42, ang), lens = [32, 36, 33, 26];
  const parts: P2[][] = [capsule([add(w, 6, ang), palmEnd], [38, 42])];
  for (let i = 0; i < 4; i++) {
    const off = (-13 + i * 9) * -inward, b0 = add(palmEnd, off, perp - Math.PI), fa = ang + (i - 1.5) * spread * -inward;
    const ext = kind === "point" && i > 0 ? 0.42 : 1;
    const m = add(b0, lens[i] * 0.55 * ext, fa), tip = add(m, lens[i] * 0.45 * ext, fa + curl * (kind === "point" && i === 0 ? 0 : 1));
    parts.push(capsule([b0, m, tip], [12, 11, 10]));
  }
  const g = p.g;
  g.save(); g.shadowColor = "rgba(14,10,30,0.3)"; g.shadowBlur = 8; g.shadowOffsetY = 4;
  for (const q of parts) { p.path(q, true); g.fillStyle = skin; g.fill(); }
  g.restore();
  for (const q of parts) p.gradFill(q, skin, mul(skin, [0.7, 0.68, 0.8]), light, 0.4);
  for (const q of parts.slice(1)) rim(p, q, skin, light, 2.6);
  rim(p, parts[0], skin, light, 3);
  const t0 = add(add(w, 14, ang), 16, perp), t1 = add(t0, 20, ang + 0.7 * inward), t2 = add(t1, 15, ang + 0.25 * inward);
  piece(p, capsule([t0, t1, t2], [16, 13, 11]), skin, light, { shadow: false, rim: 2.8 });
};

/** desenha o personagem inteiro (mesma escala do human.ts: 86 % da tela, a partir da sola) */
export const paperHuman = (p: Pen, L: PaperLook, o: PaperPose = {}) => {
  p.g.save(); p.g.translate(300, 975); p.g.scale(PAPER_K, PAPER_K); p.g.translate(-300, -975);
  try { drawBody(p, L, o); } finally { p.g.restore(); }
};
export const PAPER_K = 0.86;
const HEAD_R = 74;

const drawBody = (p: Pen, L: PaperLook, o: PaperPose) => {
  const t = clamp(o.turn ?? 0, -1, 1), at = Math.abs(t), light = o.light ?? rad(-125);
  const armL = o.armL ?? [8, -6], armR = o.armR ?? [8, -6];
  const legL = o.legL ?? [3, 0], legR = o.legR ?? [3, 0];
  const breath = Math.sin((o.breathe ?? 0) * Math.PI * 2);
  const cx = 300, sole = 975 + (o.lift ?? 0);
  const THIGH = 190, SHIN = 185, ANK = 30;
  const legLen = (lg: [number, number]) => (THIGH + SHIN) * (1 - 0.22 * lg[1]) * Math.cos(rad(lg[0])) + ANK;
  const hipY = sole - Math.max(legLen(legL), legLen(legR)) - 12;
  const narrow = 1 - 0.5 * at, lean = rad(o.lean ?? 0);
  const waistY = hipY - 66, shY = hipY - 240 + breath * 2, neckY = shY - 34;
  const tx = (y: number) => cx + Math.sin(lean) * (hipY - y) + t * 10;
  const SW = 108 * (1 - 0.42 * at), WW = 64 * (1 - 0.25 * at), HW = 80 * (1 - 0.3 * at);
  const sh = (s: number): P2 => [tx(shY) + s * (SW - 22) * (1 - 0.75 * at) + t * 8, shY + 16];
  const hipJ = (s: number): P2 => [tx(hipY) + s * 44 * narrow, hipY + 12];
  const far = t > 0.15 ? -1 : t < -0.15 ? 1 : 0;
  const dim = (c: string, back: boolean) => (back ? mul(c, [0.8, 0.82, 0.9]) : c);
  const sleeveCol = L.jacket ?? L.shirt;

  const drawArm = (s: number, a: [number, number], hk: HandK) => {
    const S0 = sh(s), ua = s * rad(a[0]) * (1 - 0.25 * at), E = add(S0, 150, ua), fa = ua + s * rad(a[1]), W = add(E, 136, fa);
    const back = s === far, sk = dim(L.skin, back), sl = dim(sleeveCol, back);
    if (L.bionic === s) { bionicArm(p, S0, E, W, ua, fa, hk, s, back, light, o.blades ?? 0); return; }
    hand(p, W, fa, hk, s, sk, light);
    if (L.jacket) {
      // manga comprida em 2 peças: antebraço embaixo, braço por cima (a junta do cotovelo aparece redonda)
      piece(p, capsule([E, add(W, -8, fa)], [46, 40]), sl, light);
      piece(p, capsule([S0, E], [54, 48]), sl, light);
      line(p, [add(add(W, -10, fa), 20, fa + Math.PI / 2), add(add(W, -10, fa), 20, fa - Math.PI / 2)], 5, mul(sl, [0.72, 0.72, 0.82])); // punho
    } else {
      piece(p, capsule([E, add(W, -4, fa)], [40, 34]), sk, light);
      piece(p, capsule([S0, E], [46, 42]), sk, light);
      // manga curta: peça por cima do ombro, cobrindo ~45 % do braço
      if (!L.tank) piece(p, capsule([add(S0, -6, ua), add(S0, 70, ua)], [60, 56]), sl, light);
    }
  };
  const drawLeg = (s: number, lg: [number, number]) => {
    const H0 = hipJ(s), spread = s * rad(lg[0]), fl = lg[1];
    const K: P2 = [H0[0] + Math.sin(spread) * THIGH * (1 - 0.22 * fl) + s * 10 * fl, H0[1] + Math.cos(spread) * THIGH * (1 - 0.22 * fl)];
    const A: P2 = [K[0] + Math.sin(spread * 0.4) * SHIN * (1 - 0.22 * fl) - s * 6 * fl, sole - ANK];
    const back = s === far, pc = dim(L.pants, back), sk = dim(L.skin, back);
    // pé
    const dir = at > 0.2 ? Math.sign(t) : s * 0.35, len = 50 + 30 * at;
    if (L.chinelo) {
      const sx = A[0] + (at < 0.3 ? s * 8 : dir * 14), fw = at < 0.3 ? 30 : 46;
      piece(p, capsule([[sx - fw, sole - 5], [sx + fw, sole - 5]], [10, 10]), dim(L.shoes, back), light, { rim: 2.5 });
      piece(p, at < 0.3 ? ellP(sx, sole - 20, 24, 16) : capsule([[A[0] - dir * 8, sole - 22], [A[0] + dir * 34, sole - 16]], [28, 22]), sk, light, { rim: 3 });
      line(p, at < 0.3 ? bend([sx - 22, sole - 12], [sx, sole - 30], [sx + 22, sole - 12], 6) : [[A[0] + dir * 12, sole - 30], [A[0] + dir * 22, sole - 10]], 7, dim(L.shoes, back));
    } else if (at < 0.3) {
      const sx = A[0] + s * 8;
      const top: P2[] = [...ellP(sx, sole - 14, 34, 26, 0, 24, 180, 360), [sx + 34, sole - 2], [sx - 34, sole - 2]];
      piece(p, top, dim(L.shoes, back), light, { rim: 3.5 });
      line(p, [[sx - 32, sole - 6], [sx + 32, sole - 6]], 8, L.sole);
    } else {
      const toe: P2 = [A[0] + dir * len, sole - 8], heel: P2 = [A[0] - dir * (14 + 10 * at), sole - 6];
      const shoe: P2[] = [[heel[0], sole - 34], ...bend([A[0] + dir * 10, sole - 40], [A[0] + dir * len * 0.7, sole - 30], [toe[0], sole - 14], 6), [toe[0] + dir * 4, sole - 2], [heel[0], sole - 2]];
      piece(p, shoe, dim(L.shoes, back), light, { rim: 3.5 });
      line(p, [[heel[0] + dir * 2, sole - 7], [toe[0] + dir * 2, sole - 7]], 7, L.sole);
    }
    // canela embaixo, coxa por cima (o joelho fica redondo)
    const bare = L.shorts || L.skirt;
    piece(p, capsule([K, [A[0], A[1] - 2]], [bare ? 42 : 54, bare ? 34 : 46]), bare ? sk : pc, light);
    piece(p, capsule([H0, K], [bare ? 54 : 68, bare ? 44 : 58]), bare ? sk : pc, light);
    if (L.shorts) piece(p, capsule([add(H0, -10, spread), add(H0, THIGH * 0.5, spread)], [74, 66]), pc, light);
  };

  // ordem: membros de trás -> quadril -> pernas da frente -> pescoço -> tronco -> braços da frente -> cabeça
  if (far) { drawLeg(far, far < 0 ? legL : legR); drawArm(far, far < 0 ? armL : armR, (far < 0 ? o.handL : o.handR) ?? "relaxed"); }
  for (const s of [-1, 1]) if (s !== far) drawLeg(s, s < 0 ? legL : legR);
  const pelvis: P2[] = [[tx(waistY + 26) - HW * 0.96, waistY + 26], [tx(waistY + 26) + HW * 0.96, waistY + 26], [hipJ(1)[0] + 34 * narrow, hipY + 26], [tx(hipY), hipY + 34], [hipJ(-1)[0] - 34 * narrow, hipY + 26]];
  if (L.skirt) { // saia: trapézio do quadril até acima do joelho, com pregas
    const kY = hipY + THIGH * 0.62, sw = (HW + 34) * (1 - 0.2 * at);
    const sk: P2[] = [[tx(waistY + 26) - HW * 0.92, waistY + 24], [tx(waistY + 26) + HW * 0.92, waistY + 24], [tx(kY) + sw + 10, kY], ...bend([tx(kY) + sw, kY + 4], [tx(kY), kY + 16], [tx(kY) - sw, kY + 4], 8), [tx(kY) - sw - 10, kY]];
    piece(p, sk, L.pants, light);
    for (const k of [-0.5, 0, 0.5]) line(p, [[tx(waistY) + k * HW * 0.8, waistY + 40], [tx(kY) + k * sw * 1.1, kY + 8]], 3, mul(L.pants, [0.7, 0.7, 0.78]));
  } else piece(p, pelvis, L.pants, light);
  const nx = tx(neckY) + t * 8;
  piece(p, capsule([[nx, neckY - 34], [nx, neckY + 26]], [50, 54]), mul(L.skin, [0.9, 0.86, 0.88]), light, { shadow: false, rim: 0 });
  const torso: P2[] = [
    [tx(neckY + 28) - 34 * narrow, neckY + 26], ...bend([tx(shY) - SW + 20, shY + 2], [tx(shY) - SW - 6, shY + 40], [tx(shY + 110) - SW + 18, shY + 150], 6),
    [tx(waistY) - WW - 6, waistY], [tx(waistY + 40) - HW, waistY + 40], [tx(waistY + 40) + HW, waistY + 40], [tx(waistY) + WW + 6, waistY],
    ...bend([tx(shY + 110) + SW - 18, shY + 150], [tx(shY) + SW + 6, shY + 40], [tx(shY) + SW - 20, shY + 2], 6), [tx(neckY + 28) + 34 * narrow, neckY + 26],
  ];
  const sx = tx(shY) + t * 26;
  if (L.jacket) {
    piece(p, torso, L.jacket, light, { flat: 0.45 });
    // camiseta aparecendo no meio: peça própria por cima da jaqueta (o giro mostra mais do lado para onde ele olha)
    const w0 = 44 * (1 - 0.3 * at);
    const shirt: P2[] = [[sx - w0, neckY + 22], ...bend([sx - 22, neckY + 24], [sx, neckY + 40], [sx + 22, neckY + 24], 5), [sx + w0, neckY + 22], [sx + w0 * 0.82, waistY + 40], [sx - w0 * 0.82, waistY + 40]];
    p.clip(torso, () => piece(p, shirt, L.shirt, light, { rim: 3 }));
    // lapelas da jaqueta (peças) e barra
    for (const s of [-1, 1]) {
      if (s * t > 0.6) continue;
      const k = 1 - 0.45 * at;
      piece(p, [[sx + s * 36 * k, neckY + 14], [sx + s * 70 * k, neckY + 24], [sx + s * 50 * k, neckY + 76]], mul(L.jacket, [0.86, 0.88, 0.96]), light, { rim: 3 });
    }
    if (L.print && at < 0.6) printOn(p, L.print, sx, neckY + 92, w0 * 1.6, L.shirt);
  } else {
    piece(p, torso, L.shirt, light, { flat: 0.45 });
    if (L.tank) { // regata: ombros de fora e cava funda, alcinhas finas
      p.clip(torso, () => {
        for (const sd of [-1, 1]) {
          const o0 = tx(shY) + sd * (SW + 10), i0 = sx + sd * 30;
          piece(p, [[i0 + sd * 8, neckY + 10], [o0, shY - 10], [o0, shY + 110], ...bend([tx(shY) + sd * (SW - 6), shY + 100], [tx(shY) + sd * (SW - 34), shY + 50], [i0 + sd * 18, neckY + 40], 6)], L.skin, light, { rim: 0, shadow: false });
        }
        piece(p, bend([sx - 34, neckY + 20], [sx, neckY + 80], [sx + 34, neckY + 20], 10), L.skin, light, { rim: 0, shadow: false });
      });
    }
    // gola redonda
    line(p, bend([sx - 30, neckY + 26], [sx, neckY + 48], [sx + 30, neckY + 26], 6), 5, mul(L.shirt, [0.7, 0.7, 0.8]));
    if (L.print && at < 0.6) printOn(p, L.print, sx, neckY + 110, 118 * (1 - 0.4 * at), L.shirt);
  }
  if (L.tie && at < 0.75) {
    const tie: P2[] = [[sx - 9, neckY + 30], [sx + 9, neckY + 30], [sx + 6, neckY + 46], [sx + 15, waistY + 10], [sx, waistY + 26], [sx - 15, waistY + 10], [sx - 6, neckY + 46]];
    piece(p, tie, L.tie, light, { rim: 2.5 });
  }
  if (L.core && at < 0.7) { // emissor do campo de força no peito
    const [qx, qy] = [sx - 26 * (1 - at), shY + 70], g = p.g;
    g.save(); g.shadowColor = "#ffd35a"; g.shadowBlur = 26; p.poly(ellP(qx, qy, 20, 20), "#3a3f4a", 0); g.restore();
    p.poly(ellP(qx, qy, 12, 12), "#ffe28a", 0); p.poly(ellP(qx, qy, 6, 6), "#fffbe8", 0);
    line(p, ellP(qx, qy, 20, 20), 3, "#9aa3b2");
  }
  if (far) { const s = -far; drawArm(s, s < 0 ? armL : armR, (s < 0 ? o.handL : o.handR) ?? "relaxed"); }
  else for (const s of [-1, 1]) drawArm(s, s < 0 ? armL : armR, (s < 0 ? o.handL : o.handR) ?? "relaxed");
  paperHead(p, L, o, [tx(neckY) + t * 6, neckY - HEAD_R - 6], t, light);
  if (o.field) forceField(p, cx, (sole + neckY - HEAD_R * 2) / 2, o.field, o.fieldHit ?? 0);
};

const METAL = "#8e98a8", GOLD = "#ffcf4a";
/** braço biônico de papel-metal com linhas de luz dourada; lâminas saem do antebraço */
const bionicArm = (p: Pen, S0: P2, E: P2, W: P2, ua: number, fa: number, hk: HandK, s: number, back: boolean, light: number, blades: number) => {
  const m = back ? mul(METAL, [0.8, 0.8, 0.86]) : METAL;
  hand(p, W, fa, hk, s, m, light);
  piece(p, capsule([E, add(W, -6, fa)], [44, 40]), m, light);
  piece(p, capsule([S0, E], [52, 46]), mul(m, [0.92, 0.94, 1]), light);
  const g = p.g; g.save(); g.shadowColor = GOLD; g.shadowBlur = 12;
  line(p, [add(E, 14, fa), add(W, -24, fa)], 3.5, GOLD); // linha de luz no antebraço
  line(p, [add(S0, 26, ua), add(E, -16, ua)], 3.5, GOLD);
  p.poly(ellP(E[0], E[1], 9, 9), GOLD, 0); // junta do cotovelo acesa
  g.restore();
  line(p, [add(add(E, 34, fa), 18, fa + Math.PI / 2), add(add(E, 34, fa), 18, fa - Math.PI / 2)], 3, mul(m, [0.6, 0.6, 0.66]));
  if (blades > 0.02) for (const k of [-1, 0, 1]) { // 3 lâminas saindo de cima do antebraço, por cima da mão
    const b0 = add(add(W, -46, fa), k * 10, fa + Math.PI / 2), b1 = add(b0, 50 + 150 * blades - Math.abs(k) * 24, fa);
    piece(p, [add(b0, 5, fa + Math.PI / 2), b1, add(b0, 5, fa - Math.PI / 2)], "#e8eef6", light, { rim: 2.5 });
  }
};
/** bolha do campo de força: casca translúcida com borda brilhante e hexágonos que acendem no impacto */
const forceField = (p: Pen, x: number, y: number, a: number, hit: number) => {
  const g = p.g, rx = 290, ry = 470, bub = ellP(x, y, rx, ry, 0, 72);
  g.save(); g.globalAlpha = 0.18 * a; p.poly(bub, "#9fe8ff", 0); g.globalAlpha = (0.55 + 0.45 * hit) * a;
  g.shadowColor = "#7fe0ff"; g.shadowBlur = 24; g.beginPath(); p.path(bub, true); g.strokeStyle = "#c8f6ff"; g.lineWidth = 6; g.stroke();
  if (hit > 0) { g.globalAlpha = hit * a; for (let i = -3; i <= 3; i++) for (let j = -5; j <= 5; j++) {
    const hx = x + i * 70 + (j % 2) * 35, hy = y + j * 60; if (((hx - x) / rx) ** 2 + ((hy - y) / ry) ** 2 > 0.95) continue;
    line(p, ellP(hx, hy, 32, 32, 0, 6), 2.5, "#d8fbff"); } }
  g.restore();
};

/** estampa da camiseta: a assinatura do canal vira parte do mundo (semitransparente, como tinta no tecido) */
const printOn = (p: Pen, text: string, x: number, y: number, maxW: number, shirt: string) => {
  const g = p.g, [X, Y] = p.P(x, y);
  g.save(); g.font = "bold 22px Arial"; g.textAlign = "center"; g.textBaseline = "middle";
  const w = g.measureText(text).width, k = Math.min(1, maxW / w);
  g.translate(X, Y); g.scale(k, k); g.globalAlpha = 0.55;
  const lum = parseInt(shirt.slice(1, 3), 16) + parseInt(shirt.slice(3, 5), 16) + parseInt(shirt.slice(5, 7), 16);
  g.fillStyle = lum > 450 ? "#2b2f45" : "#fdf8ee"; g.fillText(text, 0, 0); g.restore();
};

/** cabeça de papel (também usada sozinha na folha de expressões) */
export const paperHead = (p: Pen, L: PaperLook, o: PaperPose, c: P2, t: number, light = rad(-125)) => {
  const at = Math.abs(t), R = HEAD_R, [hx, hy] = c, tilt = rad(o.headTilt ?? 0);
  const prevRot = p.rot;
  p.rot = tilt ? [tilt, hx, hy + R] : null;
  const expr = o.expr ?? "neutral";
  const fx = hx + t * R * 0.5;
  // coque atrás da cabeça
  if (L.hairStyle === "coque") piece(p, ellP(hx - t * 30, hy - R - 8, 34, 30), L.hair, light);
  // orelhas: semicírculo da cor da pele saindo do lado (a do lado do rosto some no perfil)
  for (const s of [-1, 1]) {
    if (t * s > 0.55) continue;
    const ex = hx + s * R * 0.94 * (1 - 0.5 * Math.max(0, t * s)) - t * R * 0.4 * (s * t < 0 ? 1 : 0.2);
    piece(p, ellP(ex, hy + 10, 18, 22), L.skin, light, { rim: 3 });
    line(p, bend([ex + s * 4, hy + 2], [ex + s * 9, hy + 10], [ex + s * 4, hy + 19], 4), 3, mul(L.skin, [0.72, 0.6, 0.58]));
  }
  piece(p, ellP(hx, hy, R, R, 0, 56), L.skin, light, { flat: 0.5, rim: 5 });
  // bochechas
  if (L.blush) for (const s of [-1, 1]) { if (t * s < -0.6) continue; p.g.save(); p.g.globalAlpha = 0.32; p.poly(ellP(fx + s * 36 * (1 - 0.4 * at), hy + 22, 13, 8), "#ff6f7d", 0); p.g.restore(); }
  // nariz: "c" pequeno; no perfil vira um calombo de papel saindo da cabeça
  const dir = t >= 0 ? 1 : -1;
  if (at > 0.6) piece(p, ellP(hx + dir * (R - 3), hy + 12, 13, 11), L.skin, light, { shadow: false, rim: 3 });
  else line(p, bend([fx + 2 * dir, hy + 2], [fx + 8 * dir + t * 6, hy + 14], [fx + 1 * dir, hy + 20], 5), 4.5, mul(L.skin, [0.62, 0.48, 0.44]));
  hair(p, L, hx, hy, R, t, light);
  eyesBrows(p, L, o, expr, fx, hy, t);
  mouth(p, expr, fx + t * 6, hy + 40, 22 * (1 - 0.35 * at));
  if (o.sweat || expr === "nervous") {
    const sx = hx + (t > 0 ? -1 : 1) * (R - 8), sy = hy - 28;
    piece(p, [[sx, sy - 16], ...bend([sx + 9, sy + 2], [sx, sy + 12], [sx - 9, sy + 2], 6)], "#bfe6ff", light, { shadow: false, rim: 2.5 });
  }
  p.rot = prevRot;
};

const hair = (p: Pen, L: PaperLook, hx: number, hy: number, R: number, t: number, light: number) => {
  const sh = -t * 8; // a massa vai para a nuca no giro
  const pts: P2[] = [];
  const arc = (a0: number, a1: number, rr: (a: number) => number, cx = hx + sh, cy = hy, n = 40) => {
    for (let i = 0; i <= n; i++) { const a = rad(a0 + ((a1 - a0) * i) / n); pts.push([cx + Math.cos(a) * rr(a), cy + Math.sin(a) * rr(a)]); }
  };
  const fringe = (yTop: number, yBot: number, n: number, pointy: boolean) => { // da direita para a esquerda, por cima da testa
    const x0 = hx + R * 0.86 + sh * 0.5, x1 = hx - R * 0.86 + sh * 0.5;
    for (let i = 0; i <= n; i++) {
      const x = x0 + ((x1 - x0) * i) / n, up = i % 2 === 0;
      pts.push([x + t * 10, (up ? yTop : yBot) + (pointy ? 0 : 0)]);
    }
  };
  if (L.hairStyle === "cachos") {
    arc(150, 390, (a) => R + 14 + 8 * Math.abs(Math.sin(a * 7)), hx + sh, hy - 6, 84);
    for (let i = 0; i <= 8; i++) { // borda de cachos sobre a testa
      const x = hx + R * 0.95 - (R * 1.9 * i) / 8 + t * 10, y = hy - 30 - (i % 2 ? 12 : 0);
      pts.push([x, y]);
    }
  } else if (L.hairStyle === "espetado") {
    arc(160, 380, (a) => R + 8 + (Math.sin(a) < -0.2 ? 22 * Math.max(0, Math.sin(a * 9)) : 0), hx + sh, hy, 90);
    fringe(hy - 30, hy - 46, 7, true);
  } else if (L.hairStyle === "coque") {
    arc(165, 375, () => R + 5);
    pts.push([hx + R * 0.7 + sh, hy - 22], [hx + R * 0.1 + sh + t * 20, hy - 58], [hx - R * 0.75 + sh, hy - 20]); // risca e franja lisa
  } else if (L.hairStyle === "careca") { // só as laterais e a nuca
    for (const sd of [-1, 1]) { const q: P2[] = []; for (let i = 0; i <= 12; i++) { const a = rad(sd < 0 ? 150 + i * 4 : 30 - i * 4); q.push([hx + sh + Math.cos(a) * (R + 6), hy + Math.sin(a) * (R + 6)]); }
      q.push([hx + sh + sd * R * 0.82, hy - 30], [hx + sh + sd * R * 0.7, hy - 8]); piece(p, q, L.hair, light, { rim: 3 }); }
    return;
  } else { // curto
    arc(162, 378, () => R + 8);
    fringe(hy - 34, hy - 46, 6, false);
  }
  piece(p, pts, L.hair, light, { flat: 0.5, rim: 4 });
  if (L.hairShine) { const g = p.g; g.save(); g.globalAlpha = 0.55; line(p, bend([hx - R * 0.5 + sh, hy - R * 0.72], [hx + sh, hy - R - 4], [hx + R * 0.45 + sh, hy - R * 0.78], 8), 7, "#ffffff"); g.restore(); }
  if (L.hairStyle === "cachos") for (let i = 0; i < 6; i++) { // miolo dos cachos
    const a = rad(200 + i * 28), r = R * 0.7;
    line(p, ellP(hx + sh + Math.cos(a) * r, hy - 6 + Math.sin(a) * r, 9, 8, 0, 10, 20, 250), 3, mix(L.hair, "#ffffff", 0.22));
  }
};

const eyesBrows = (p: Pen, L: PaperLook, o: PaperPose, expr: PExpr, fx: number, hy: number, t: number) => {
  const at = Math.abs(t), blink = clamp(o.blink ?? 0, 0, 1), [lx, ly] = o.look ?? [0, 0];
  const size = expr === "shock" ? 1.3 : expr === "surprise" ? 1.15 : 1;
  for (const s of [-1, 1]) {
    const farEye = t * s < -0.3;
    if (farEye && at > 0.7) continue;
    const k = farEye ? 1 - 0.45 * at : 1, X = fx + s * 27 * (1 - 0.35 * at), Y = hy - 4;
    const r = 14 * size, rx = r * k;
    // olhos fechados (piscada, risada) e olhos de esforço
    if (blink > 0.6 || expr === "laugh") { line(p, bend([X - rx, Y + 2], [X, Y - 10], [X + rx, Y + 2], 6), 4.5, FACE); continue; }
    if (expr === "effort") { line(p, [[X - s * rx, Y - 8], [X + s * rx * 0.6, Y], [X - s * rx, Y + 8]], 4.5, FACE); continue; }
    const eye = ellP(X, Y, rx, r * (1 - blink * 0.8));
    p.poly(eye, "#ffffff", 0);
    const pr = expr === "shock" ? 4 : 5.5;
    const px = X + clamp(lx * 6 + t * 5, -rx + pr + 2, rx - pr - 2), py = Y + ly * 5;
    p.clip(eye, () => {
      if (L.iris) {
        if (L.irisGlow) { p.g.save(); p.g.shadowColor = L.iris; p.g.shadowBlur = 14; p.dot(px, py, pr * 2, L.iris); p.g.restore(); }
        else p.dot(px, py, pr * 2, L.iris);
      }
      p.dot(px, py, pr, FACE);
      // pálpebras: triste/convencido (meia pálpebra), bravo (pálpebra inclinada)
      const lid = expr === "sad" || expr === "smug" ? 0.45 : expr === "angry" ? 0.3 : 0;
      if (lid) {
        const yl = Y - r + 2 * r * lid, tiltL = expr === "angry" ? s * -6 : expr === "sad" ? s * 5 : 0;
        p.poly([[X - rx - 2, Y - r - 2], [X + rx + 2, Y - r - 2], [X + rx + 2, yl - tiltL], [X - rx - 2, yl + tiltL]], L.skin, 0);
        line(p, [[X - rx - 2, yl + tiltL], [X + rx + 2, yl - tiltL]], 3.5, FACE);
      }
    });
    p.g.save(); p.path(eye, true); p.g.strokeStyle = FACE; p.g.lineWidth = 3.2; p.g.stroke(); p.g.restore();
  }
  if (L.glasses) for (const s of [-1, 1]) {
    if (t * s < -0.3 && at > 0.7) continue;
    const X = fx + s * 27 * (1 - 0.35 * at), k = t * s < -0.3 ? 1 - 0.45 * at : 1;
    line(p, ellP(X, hy - 4, 21 * k, 19, 0, 28), 4, "#2b2733");
    if (s < 0 && at < 0.7) line(p, [[X + 21 * k, hy - 6], [fx + 27 * (1 - 0.35 * at) - 21, hy - 6]], 4, "#2b2733");
  }
  // sobrancelhas grossas: são elas que fazem a expressão
  for (const s of [-1, 1]) {
    if (t * s < -0.3 && at > 0.7) continue;
    const k = t * s < -0.3 ? 1 - 0.45 * at : 1, X = fx + s * 27 * (1 - 0.35 * at);
    let inner = 0, outer = 0, lift = 0;
    if (expr === "shock") lift = -12; else if (expr === "surprise") lift = -8;
    else if (expr === "angry" || expr === "effort") { inner = 9; outer = -5; }
    else if (expr === "sad" || expr === "worried" || expr === "nervous") { inner = -9; outer = 4; }
    else if (expr === "smug") { inner = s > 0 ? -6 : 3; outer = s > 0 ? -2 : 3; }
    else if (expr === "grin" || expr === "smile" || expr === "laugh") lift = -4;
    const y0 = hy - 30 + lift;
    line(p, [[X - s * 4 * k, y0 + inner], [X + s * 16 * k, y0 + outer]], 9, mul(L.hair, [0.8, 0.8, 0.8]));
  }
  if (L.patch) eyePatch(p, L.patch, o.patchGlow ?? 0, fx, hy, t);
};

/** tapa-olho: hexágono azul-escuro com borda de circuito, lente verde-água, a curva amarela gravada num canto e dois
 *  fios finos até a têmpora; aceso, ganha um anel verde-água brilhando */
const eyePatch = (p: Pen, s: -1 | 1, glow: number, fx: number, hy: number, t: number) => {
  const at = Math.abs(t), far = t * s < -0.3;
  if (far && at > 0.7) return;
  const k = far ? 1 - 0.45 * at : 1, X = fx + s * 27 * (1 - 0.35 * at), Y = hy - 4, g = p.g;
  const hex = (r: number): P2[] => Array.from({ length: 6 }, (_, i) => { const a = rad(30 + i * 60); return [X + Math.cos(a) * r * k, Y + Math.sin(a) * r * 0.92] as P2; });
  // fios até a têmpora (por baixo)
  const tx = X + s * 44 * k * (1 - 0.3 * at);
  for (const dy of [-6, 6]) line(p, bend([X + s * 18 * k, Y + dy], [X + s * 32 * k, Y + dy * 1.6 - 4], [tx, Y - 14 + dy * 0.6], 8), 2.6, "#20263a");
  p.dot(tx, Y - 14, 4, "#8a93a8");
  if (glow > 0.01) { g.save(); g.globalAlpha = 0.55 * glow; g.shadowColor = "#5ff0e0"; g.shadowBlur = 26 * glow; p.poly(hex(27), "#5ff0e0", 0); g.restore(); }
  p.poly(hex(24), "#1d2a4a", 0);
  g.save(); p.path(hex(24), true); g.strokeStyle = "#0e1424"; g.lineWidth = 3.4; g.lineJoin = "round"; g.stroke(); g.restore();
  // trilhas de circuito na borda
  const h = hex(19);
  for (let i = 0; i < 6; i += 2) line(p, [h[i], [(h[i][0] * 2 + X) / 3, (h[i][1] * 2 + Y) / 3]], 2, "#4f7fc0");
  for (const q of [h[1], h[3], h[5]]) p.dot(q[0], q[1], 2.4, "#7fb0f0");
  // lente
  const lr = 9 * k;
  if (glow > 0.01) { g.save(); g.shadowColor = "#5ff0e0"; g.shadowBlur = 18 * glow; p.poly(ellP(X, Y, lr + 3 * glow, 9 + 3 * glow), "#5ff0e0", 0); g.restore(); }
  p.poly(ellP(X, Y, lr, 9), glow > 0.01 ? mix("#2a9d8f", "#bffff6", glow * 0.6) : "#2a9d8f", 0);
  p.dot(X - 3 * k, Y - 3, 2.4, "#e8fffb");
  // a curva amarela gravada no canto de baixo
  line(p, bend([X - 14 * k, Y + 15], [X - 6 * k, Y + 8], [X + 2 * k, Y + 17], 6), 2.4, "#ffd400");
};

const mouth = (p: Pen, expr: PExpr, mx: number, my: number, mw: number) => {
  const dark = "#3a1620";
  switch (expr) {
    case "neutral": line(p, [[mx - mw * 0.55, my], [mx + mw * 0.55, my]], 4.5, FACE); break;
    case "smile": line(p, bend([mx - mw, my - 4], [mx, my + 8], [mx + mw, my - 4], 6), 4.5, FACE); break;
    case "smug": line(p, bend([mx - mw * 0.7, my + 2], [mx + mw * 0.2, my + 4], [mx + mw, my - 7], 6), 4.5, FACE); break;
    case "sad": case "worried": line(p, bend([mx - mw * 0.8, my + 6], [mx, my - 4], [mx + mw * 0.8, my + 6], 6), 4.5, FACE); break;
    case "angry": line(p, [[mx - mw * 0.75, my + 3], [mx + mw * 0.75, my - 1]], 5, FACE); break;
    case "surprise": p.poly(ellP(mx, my + 3, 7, 9), dark, 0); break;
    case "nervous": { // boca tremida
      const pts: P2[] = []; for (let i = 0; i <= 8; i++) pts.push([mx - mw + (2 * mw * i) / 8, my + (i % 2 ? -3 : 3)]);
      line(p, pts, 4, FACE); break;
    }
    case "effort": { // dentes cerrados
      const box: P2[] = [[mx - mw, my - 6], [mx + mw, my - 6], [mx + mw * 0.85, my + 8], [mx - mw * 0.85, my + 8]];
      p.poly(box, "#ffffff", 0); line(p, [[mx - mw, my + 1], [mx + mw, my + 1]], 2.5, "#8a8a96");
      p.g.save(); p.path(box, true); p.g.strokeStyle = FACE; p.g.lineWidth = 3.5; p.g.lineJoin = "round"; p.g.stroke(); p.g.restore(); break;
    }
    case "grin": case "laugh": { // boca aberta em "D" com dentes em cima e língua
      const h = expr === "laugh" ? 30 : 18;
      const m: P2[] = [[mx - mw - 2, my - 6], ...bend([mx - mw, my - 4], [mx, my + h], [mx + mw, my - 4], 10), [mx + mw + 2, my - 6]];
      p.poly(m, dark, 0);
      p.clip(m, () => { p.poly([[mx - mw - 4, my - 9], [mx + mw + 4, my - 9], [mx + mw + 4, my], [mx - mw - 4, my]], "#ffffff", 0); p.poly(ellP(mx + 2, my + h * 0.85, mw * 0.55, h * 0.42), TONGUE, 0); });
      break;
    }
    case "shock": {
      const m = ellP(mx, my + 6, 13, 20);
      p.poly(m, dark, 0); p.clip(m, () => p.poly(ellP(mx + 2, my + 22, 10, 9), TONGUE, 0));
      break;
    }
  }
};
