// BONECO 2.5D: continua papel recortado, mas o esqueleto é 3D e cada peça é recortada de novo para o ângulo da câmera.
// Assim o boneco gira 360°, a câmera anda em volta dele e o soco que vem para a câmera cresce de verdade (perspectiva).
//   medidas em "unidades de papel" (as mesmas do paper.ts); M = metros por unidade. Eixos do corpo: x = lado direito da tela
//   quando ele está de frente, y = para cima, z = para a frente do peito. s = -1 (esquerda da tela) ou +1.
// Regras do recorte:
//   membro = contorno que envolve dois círculos projetados (encurta sozinho quando aponta para a câmera);
//   tronco = fatias elípticas empilhadas numa coluna que torce e curva, e o contorno são as pontas de cada fatia;
//   cabeça = bola; olhos, boca, cabelo e orelhas são desenhados planos e "colados" na bola, por isso escorregam no giro;
//   ordem = cada peça entra pela distância até a câmera (a mais longe primeiro).
// O paper.ts antigo não muda: este arquivo é só para quem quiser o boneco novo. Cabelos que existem aqui: "curto" e "cachos".
// Roupas: calça ou bermuda, tênis ou chinelo, estampa no peito, braço biônico e emissor (o Davi).
import * as THREE from "three";
import { Pen, mix, mul } from "../videos/pisa/toon";
import type { PaperLook } from "../videos/microondas/paper";
import { P2, clamp, escureceQuente, lerp, line, piece, rad } from "./papel";
import { PonteCabeca, bracoForaPoncho, cabeca25Estilo, capa25, mangaLarga25, naMao25, poncho25, roupa25, saia25 } from "./estilos25";
import type { Objeto } from "./objetos";
import type { Rosto } from "./rosto";
import { REG } from "../qc/registro";
import { Corpo, bracoAnat, contorno, fatiasAnat, mangaAnat, pernaAnat, pescocoAnat, sombraAnime, troncoAnat } from "./corpo25";

/** peças que só o 2.5D tem: faixa na testa, corda de capoeira na cintura, argola na orelha, rugas e pé sem chinelo
 *  (0 = esquerdo da tela, 1 = direito). Saia = `skirt`; coque = `hairStyle: "coque"` */
export type Look25 = PaperLook & { faixa?: string; corda?: string; argola?: string; rugas?: boolean; descalco?: 0 | 1;
  /** anatomia de anime (corpo25.ts): ombro, braço e mão viram uma massa só, com músculo. Passe também em esqueleto(P, chao, look.anat) */
  anat?: Corpo };
export const M = 0.00205; // metros por unidade: boneco de 1,73 m
const COXA = 190, CANELA = 185, TORN = 30, BRACO = 150, ANTE = 136, R = 74;
export const RAIO = R;
export const QUADRIL = 412;
type V = THREE.Vector3;
const METAL = "#8e98a8", GOLD = "#ffcf4a"; // braço biônico
const V3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

// ---- pose: só números (para poder passar pelas molas) ----------------------------------------------------------------------
export const POSE0 = {
  x: 0, y: 0, z: 0,                       // bacia: deslocamento (y negativo = agacha)
  giro: 0, torcao: 0, frente: 0, lado: 0, // bacia em graus; torção, curva para a frente e para o lado do peito
  cabGiro: 0, cabFrente: 0, cabLado: 0,   // cabeça em relação ao peito (cabFrente + = olha para baixo)
  // mãos em relação ao ombro, no espaço do peito: para fora, para cima, para a frente
  lx: 24, ly: -274, lz: 18, rx: 24, ry: -274, rz: 18,
  lPunho: 0.3, rPunho: 0.3,               // 0 = aberta, 1 = fechada
  lPalma: 0, rPalma: 0,                   // 0 = palma para o corpo, 1 = palma para baixo (soco)
  lAponta: 0, rAponta: 0,                 // 1 = só o indicador esticado
  lTam: 1, rTam: 1,                       // exagero do tamanho da mão
  lQuebra: 0, rQuebra: 0,                 // dobra do pulso em graus, para o lado da palma (só com `corpo`)
  // pés: giro próprio (graus), distância para fora, para a frente e altura
  peL: 0, peR: 0, lAbre: 46, rAbre: 46, lFrente: 0, rFrente: 0, lSobe: 0, rSobe: 0,
  // rosto
  pisca: 0, olho: 1, olhaX: 0, olhaY: 0, sobrDentro: 0, sobrFora: 0, sobrSobe: -3, sorriso: 0.6, boca: 0, dentes: 0,
};
export type Pose25 = typeof POSE0;
export type Canal = keyof Pose25;

// ---- movimento: trechos [de, até, valores, curva] + molas (tudo calculado do quadro 0, então qualquer quadro dá igual) -----
export type Trecho = [number, number, Partial<Pose25>, ((x: number) => number)?];
const inOut = (x: number) => x * x * (3 - 2 * x);
/** [rapidez em Hz, amortecimento]: bacia chega primeiro, peito depois, mãos e cabeça por último e passam do ponto */
export const MOLA: Partial<Record<Canal, [number, number]>> = {
  x: [4.5, 0.8], y: [5, 0.62], z: [4.5, 0.8], giro: [6, 0.85], torcao: [4.6, 0.6], frente: [4.2, 0.6], lado: [3.4, 0.55],
  cabGiro: [4.2, 0.65], cabFrente: [3.6, 0.5], cabLado: [3.2, 0.5], peL: [8, 1], peR: [8, 1], lSobe: [12, 1], rSobe: [12, 1],
  pisca: [14, 1], lx: [7, 0.6], rx: [7, 0.6], boca: [9, 0.7], olho: [9, 0.8], lTam: [12, 0.8], rTam: [12, 0.8],
};
/** devolve uma função quadro -> pose já com molas. `adianta` = quadros que a ação é lida antes (compensa o atraso da mola) */
export const animar25 = (trechos: Trecho[], frames: number, adianta = 2): ((f: number) => Pose25) => {
  const canais = Object.keys(POSE0) as Canal[], SUB = 6, ordem = [...trechos].sort((a, b) => a[0] - b[0]);
  const alvo = {} as Record<Canal, (f: number) => number>;
  for (const c of canais) {
    const t = ordem.filter((k) => k[2][c] !== undefined);
    alvo[c] = (f) => {
      let v = POSE0[c];
      for (const [a, b, p, e] of t) { if (f < a) break; v = lerp(v, p[c]!, (e ?? inOut)(clamp((f - a) / Math.max(1e-6, b - a), 0, 1))); }
      return v;
    };
  }
  const x = { ...POSE0 }, v = { ...POSE0 }, out: Pose25[] = [];
  for (const c of canais) { x[c] = alvo[c](0); v[c] = 0; }
  for (let f = 0; f < frames; f++) {
    out.push({ ...x });
    for (let i = 0; i < SUB; i++) for (const c of canais) {
      const [hz, z] = MOLA[c] ?? [5.2, 0.62], w = 2 * Math.PI * hz, dt = 1 / 30 / SUB, a = alvo[c](f + i / SUB + adianta);
      v[c] += (w * w * (a - x[c]) - 2 * z * w * v[c]) * dt; x[c] += v[c] * dt;
    }
  }
  return (f) => out[clamp(Math.round(f), 0, frames - 1)];
};

// ---- câmera ------------------------------------------------------------------------------------------------------------------
export type Tela = { cam: THREE.PerspectiveCamera; W: number; H: number };
export type Pt = { x: number; y: number; k: number; d: number }; // tela, px por unidade de papel, distância (m)
const projetor = (t: Tela) => {
  const foco = t.H / 2 / Math.tan((t.cam.fov * Math.PI) / 360), q = V3();
  return (p: V): Pt => {
    q.copy(p).applyMatrix4(t.cam.matrixWorldInverse);
    const d = Math.max(0.04, -q.z);
    return { x: t.W / 2 + (q.x * foco) / d, y: t.H / 2 - (q.y * foco) / d, k: (foco * M) / d, d };
  };
};
export const naTela = (t: Tela, p: V) => projetor(t)(p);

// ---- contornos ----------------------------------------------------------------------------------------------------------------
/** contorno convexo (cadeia monótona) */
export const casca = (pts: P2[]): P2[] => {
  const p = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o: P2, a: P2, b: P2) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const meia = (l: P2[]) => { const h: P2[] = []; for (const q of l) { while (h.length > 1 && cr(h[h.length - 2], h[h.length - 1], q) <= 0) h.pop(); h.push(q); } h.pop(); return h; };
  return [...meia(p), ...meia(p.reverse())];
};
export const oval = (x: number, y: number, a: number, b: number, n = 28): P2[] => Array.from({ length: n }, (_, i) => [x + Math.cos((i / n) * 2 * Math.PI) * a, y + Math.sin((i / n) * 2 * Math.PI) * b] as P2);
const roda = (c: Pt, r: number): P2[] => oval(c.x, c.y, r * c.k, r * c.k, 22);
/** peça que envolve vários círculos (membro, dedo, palma) */
const envolve = (cs: [Pt, number][]) => casca(cs.flatMap(([c, r]) => roda(c, r)));

// ---- esqueleto -----------------------------------------------------------------------------------------------------------------
type Base = { o: V; X: V; Y: V; Z: V };
const euler = (g: number, fr: number, la: number) => {
  const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(rad(fr), rad(g), rad(-la), "YXZ"));
  return { X: V3(1).applyQuaternion(q), Y: V3(0, 1).applyQuaternion(q), Z: V3(0, 0, 1).applyQuaternion(q) };
};
const em = (b: Base, x: number, y: number, z: number) => b.o.clone().addScaledVector(b.X, x * M).addScaledVector(b.Y, y * M).addScaledVector(b.Z, z * M);
/** dois ossos: ponta T, cotovelo/joelho puxado para `polo` */
/** IK MACIO (16/12/2026, a ficha por quadro achou o joelho estalando com a perna a 99,8% esticada): perto de esticar,
 *  a distância encolhe numa curva suave e a junta nunca trava reta. `folga` = fração do membro onde a curva começa (0,03 = 3%).
 *  Desligado por padrão para os vídeos antigos renderizarem igual; vídeo novo chama usarIKMacio(). */
/** liga para vídeo novo: braço com a mão atrás do peito vai para trás do tronco na fila de desenho (16/12/2026) */
let CAMADA_MAO = false; export const usarCamadaPelaMao = (sim = true) => { CAMADA_MAO = sim; };
let IK_MACIO = 0;
export const usarIKMacio = (folga = 0.03) => { IK_MACIO = folga; };
const ik = (S: V, T: V, a: number, b: number, polo: V): { E: V; W: V } => {
  const n = T.clone().sub(S); let d0 = n.length();
  if (IK_MACIO > 0) { const L = a + b, sf = IK_MACIO * L, ds = L - sf; if (d0 > ds) d0 = ds + sf * (1 - Math.exp(-(d0 - ds) / sf)); }
  const d = clamp(d0, Math.abs(a - b) + 1e-4, (a + b) * 0.998); n.normalize();
  const x = (a * a - b * b + d * d) / (2 * d), h = Math.sqrt(Math.max(0, a * a - x * x));
  const m = polo.clone().addScaledVector(n, -polo.dot(n)); if (m.lengthSq() < 1e-8) m.set(0, 0, 1); m.normalize();
  return { E: S.clone().addScaledVector(n, x).addScaledVector(m, h), W: S.clone().addScaledVector(n, d) };
};
type Par = [V, V];
export type Corpo25 = { bacia: Base; peito: Base; cabeca: Base; ombro: Par; cotovelo: Par; punho: Par; mao: Par; quadril: Par; joelho: Par; torn: Par; espinha: (h: number) => Base };
/** monta os ossos. `chao` = ponto do mundo (m) onde ele pisa */
export const esqueleto = (P: Pose25, chao: [number, number, number], an?: Corpo): Corpo25 => {
  const o = V3(chao[0] + P.x * M, chao[1] + (QUADRIL + P.y) * M, chao[2] + P.z * M);
  const bacia: Base = { o, ...euler(P.giro, 0, P.lado * -0.25) };
  const N = 12, TOPO = 300, vert: Base[] = []; // a coluna: cada vértebra gira um pouco mais que a de baixo
  let c = o.clone();
  for (let i = 0; i <= N; i++) {
    const u = inOut(clamp((i / N) * 1.25, 0, 1)), b = { o: c.clone(), ...euler(P.giro + P.torcao * u, P.frente * (0.25 + 0.75 * u), P.lado * u) };
    vert.push(b); c = c.clone().addScaledVector(b.Y, (TOPO / N) * M);
  }
  const espinha = (h: number): Base => {
    const i = clamp(Math.floor((h / TOPO) * N), 0, N), b = vert[i];
    return { ...b, o: b.o.clone().addScaledVector(b.Y, (h - (i * TOPO) / N) * M) };
  };
  const peito = espinha(222), pesc = espinha(268);
  const cb = euler(P.giro + P.torcao + P.cabGiro, P.frente * 0.45 + P.cabFrente, P.lado * 0.4 + P.cabLado);
  const cabeca: Base = { o: pesc.o.clone().addScaledVector(cb.Y, (an ? R * (an.cabeca ?? 0.9) + 15 : R + 12) * M).addScaledVector(cb.Z, 8 * M), ...cb };
  const par = (): Par => [V3(), V3()];
  const C: Corpo25 = { bacia, peito, cabeca, espinha, ombro: par(), cotovelo: par(), punho: par(), mao: par(), quadril: par(), joelho: par(), torn: par() };
  for (const i of [0, 1]) {
    const s = i ? 1 : -1, [mx, my, mz] = i ? [P.rx, P.ry, P.rz] : [P.lx, P.ly, P.lz];
    const noPeito = (x: number, y: number, z: number) => V3().addScaledVector(peito.X, x).addScaledVector(peito.Y, y).addScaledVector(peito.Z, z);
    // com `corpo` a clavícula anda junto: braço para cima sobe o ombro, soco leva o ombro para a frente
    const ergue = clamp((my + 60) / 260, 0, 1), av = clamp(mz / 240, -0.5, 1), lg = (an?.fem ? 76 : 84 + 10 * (an?.musculo ?? 0.4)) * (an?.ombro ?? 1) + 8 * Math.max(0, an?.peso ?? 0), folga = 30 * Math.max(0, an?.peso ?? 0) * clamp((-my - 60) / 200, 0, 1); // barriga grande: o braço solto fica mais aberto
    const S = an ? em(peito, s * (lg - 12 * ergue - 10 * Math.max(0, av)), -6 + 26 * ergue, -4 + 26 * av) : em(peito, s * 86, 0, -4), b = ik(S, S.clone().addScaledVector(noPeito(s * (mx + folga), my, mz), M), BRACO * M, ANTE * M, noPeito(s * 0.6, -1, -0.6));
    C.ombro[i] = S; C.cotovelo[i] = b.E; C.punho[i] = b.W; C.mao[i] = b.W.clone().addScaledVector(b.W.clone().sub(b.E).normalize(), 26 * M);
    const H = em(bacia, s * (42 + 9 * Math.max(0, an?.peso ?? 0)), -10, 0), g = rad(i ? P.peR : P.peL), fora = s * (i ? P.rAbre : P.lAbre), fr = i ? P.rFrente : P.lFrente, so = Math.max(0, i ? P.rSobe : P.lSobe);
    const ar = P.y > 0 ? 1 : 0; // no ar, os pés acompanham o corpo
    const A = V3(chao[0] + (Math.cos(g) * fora + Math.sin(g) * fr + P.x * ar) * M, chao[1] + (TORN + so + Math.max(0, P.y)) * M, chao[2] + (-Math.sin(g) * fora + Math.cos(g) * fr + P.z * ar) * M);
    const l = ik(H, A, COXA * M, CANELA * M, V3(Math.sin(g), 0, Math.cos(g)).add(bacia.Z));
    C.quadril[i] = H; C.joelho[i] = l.E; C.torn[i] = l.W;
  }
  return C;
};

// ---- desenho -------------------------------------------------------------------------------------------------------------------
/** fatias do tronco: [altura, meia largura, meia profundidade, centro para a frente] */
const FATIAS: [number, number, number, number][] = [[20, 80, 54, 0], [44, 75, 53, 0], [68, 71, 50, 1], [94, 79, 51, 3], [124, 92, 54, 4], [160, 106, 56, 4], [196, 113, 55, 2], [218, 108, 50, 0], [234, 90, 44, -2], [245, 62, 38, -4], [250, 38, 32, -4]];
export type Extra25 = { /** ângulo (canvas) de onde vem a luz */ luz?: number; /** câmera nos olhos de quem bate: desenha só os braços */ soBracos?: boolean; /** não desenha este braço (o poder desenha outro no lugar) */ semBraco?: 0 | 1;
  // ---- só com `estilo` no look (estilos25.ts) ----
  /** rosto inteiro da biblioteca 2D (rosto.ts), colado na bola da cabeça. Sem ele, valem os canais olho/boca/sobr da pose */ face?: Rosto;
  /** tempo em segundos (suor, estrelas, moscas) */ fase?: number; /** -1..1: cabelo comprido, saia e capa balançando */ balanco?: number; pisca?: number;
  /** objeto em cada mão: pegada própria de cada um (pegadas.ts) */ segura?: { l?: Objeto; r?: Objeto; corL?: string; corR?: string; /** altura do objeto na mão (unidades), no lugar da do NA_MAO: baixa ao pegar e soltar na mesa */ sobeL?: number; sobeR?: number } };

export const boneco25 = (g: CanvasRenderingContext2D, L: Look25, P: Pose25, C: Corpo25, tela: Tela, ex: Extra25 = {}) => {
  const p = new Pen(g), pj = projetor(tela), light = ex.luz ?? rad(-125), olho = tela.cam.position;
  const meio = pj(C.peito.o), K = meio.k; // px por unidade no meio do corpo (grossura dos filetes)
  const filete = { rim: 4.5 * K };
  /** peça mais longe que o corpo escurece aos poucos (no boneco antigo era liga/desliga) */
  const cor = (c: string, d: number, pele = false) => { const u = clamp((d - meio.d - 0.04) / 0.22, 0, 1); return u < 0.02 ? c : mix(c, pele ? escureceQuente(c) : mul(c, [0.8, 0.82, 0.9]), u); };
  const fila: { d: number; f: () => void; nome?: string; dReal?: number }[] = [], poe = (d: number, f: () => void, nome?: string, dReal?: number) => fila.push({ d, f, nome, dReal });
  const viradoPara = (o: V, n: V) => n.dot(olho.clone().sub(o).normalize()); // 1 = de frente para a câmera, -1 = de costas

  // pernas e pés (um pouco para trás na fila: a camisa cobre o começo da coxa)
  const ES = L.estilo && L.anat ? L.estilo : undefined, ATRAS = 0.16, an = L.anat, cx = { g, p, pj, K, luz: light, olho, cor };
  if (an) for (const i of [0, 1] as const) { const q = pernaAnat(cx, L, P, C, i); poe(q.d + ATRAS * (1 - 1.4 * q.frente), q.pinta, i ? "pernaR" : "pernaL", q.d); } // chute: a perna passa para a frente da camisa
  else for (const i of [0, 1]) {
    const T = C.torn[i], H = pj(C.quadril[i]), Kn = pj(C.joelho[i]), A = pj(T), gi = rad(i ? P.peR : P.peL);
    const fz = V3(Math.sin(gi), 0, Math.cos(gi)), fx = V3(Math.cos(gi), 0, -Math.sin(gi));
    const noPe = (x: number, y: number, z: number) => pj(T.clone().addScaledVector(fz, z * M).addScaledVector(fx, x * M).add(V3(0, y * M, 0)));
    const sola = (y: number, inf = 0): P2[] => Array.from({ length: 26 }, (_, n) => { const a = (n / 26) * Math.PI * 2, c = Math.cos(a), q = noPe(Math.sin(a) * ((c > 0 ? 31 : 26) + inf), y - TORN, 22 + c * (52 + inf)); return [q.x, q.y] as P2; });
    const dPerna = (A.d + Kn.d) / 2 + ATRAS, calca = cor(L.pants, (H.d + A.d) / 2), nua = L.shorts || L.skirt ? cor(L.skin, (H.d + A.d) / 2, true) : null;
    poe(noPe(0, 0, 22).d + ATRAS + 0.02, () => {
      if (L.chinelo) { // sola reta, pé de fora e a tira em V
        const sc = cor(L.shoes, A.d), pe = nua ?? cor(L.skin, A.d, true);
        const nu = L.descalco === i; if (!nu) piece(p, casca([...sola(0), ...sola(8)]), sc, light, { rim: 2.5 * K });
        piece(p, casca([...sola(9, -7), ...roda(noPe(0, 2, 0), 21), ...roda(noPe(0, -13, 36), 15)]), pe, light, { shadow: false, rim: 3 * K });
        if (viradoPara(T, fz.clone().add(V3(0, 0.4, 0))) < -0.2) return; // por trás só se vê o calcanhar
        const q = (x: number, y: number, z: number): P2 => { const a = noPe(x, y, z); return [a.x, a.y]; };
        for (const x of [-11, -3, 5, 12]) line(p, [q(x, -15, 64 - Math.abs(x) * 0.4), q(x, -18, 70 - Math.abs(x) * 0.6)], 2 * K, mul(pe, [0.72, 0.6, 0.58])); // dedos
        if (nu) return;
        line(p, [q(-25, -17, 16), q(-13, 1, 34), q(i ? -5 : 5, -10, 56)], 7 * K, sc); line(p, [q(25, -17, 16), q(13, 1, 34), q(i ? -5 : 5, -10, 56)], 7 * K, sc);
        return;
      }
      piece(p, casca([...sola(0), ...sola(9)]), cor(L.sole, A.d), light, { rim: 2.5 * K });
      piece(p, casca([...sola(9, -1), ...roda(noPe(0, 4, 0), 25), ...roda(noPe(0, -8, 34), 20)]), cor(L.shoes, A.d), light, { shadow: false, rim: 3.5 * K });
      if (viradoPara(T, fz) > -0.15) [14, 25, 36].forEach((z, n) => { const a = noPe(-9, 13 - n * 5, z), b = noPe(9, 13 - n * 5, z); line(p, [[a.x, a.y], [b.x, b.y]], 3 * K, cor("#f4f1ea", A.d)); }); // cadarço
    });
    poe(dPerna, () => piece(p, envolve([[Kn, nua ? 21 : 27], [A, nua ? 17 : 22]]), nua ?? calca, light, filete));
    poe(Math.min(dPerna - 0.001, (H.d + Kn.d) / 2 + ATRAS), () => {
      piece(p, envolve([[H, nua ? 29 : 35], [Kn, nua ? 22 : 29]]), nua ?? calca, light, filete);
      if (nua && !L.skirt) piece(p, envolve([[H, 36], [pj(C.quadril[i].clone().lerp(C.joelho[i], 0.56)), 34]]), calca, light, filete); // bermuda
    });
  }
  const fatia = (h: number, w: number, z: number, zc: number): P2[] => { const b = C.espinha(h); return Array.from({ length: 28 }, (_, n) => { const a = (n / 28) * Math.PI * 2, q = pj(em(b, Math.sin(a) * w, 0, zc + Math.cos(a) * z)); return [q.x, q.y] as P2; }); };
  const dB = pj(C.bacia.o).d;
  poe(dB + 0.4, () => {
    const kb = an?.peso === undefined ? 1 : fatiasAnat(an)[0][1] / 84, t = casca([...fatia(34, 72 * kb, 48 * kb, 0), ...fatia(0, 78 * kb, 52 * kb, 0), ...fatia(-22, 66 * kb, 46 * kb, 0)]), c = cor(L.pants, dB);
    if (an) { p.path(t, true); g.save(); g.lineJoin = "round"; g.strokeStyle = contorno(c); g.lineWidth = 5.2 * K; g.stroke(); g.fillStyle = sombraAnime(c); g.fill(); g.restore(); } else piece(p, t, c, light, filete);
  });

  // tronco: as pontas de cada fatia na direção atravessada à coluna
  const contornoTronco = (): P2[] => {
    const fs = (an ? fatiasAnat(an) : FATIAS).map((q) => fatia(...q)), cs = fs.map((q) => q.reduce<P2>((a, b) => [a[0] + b[0] / q.length, a[1] + b[1] / q.length], [0, 0])), E: P2[] = [], D: P2[] = [];
    const alto = Math.hypot(cs[10][0] - cs[0][0], cs[10][1] - cs[0][1]) / (230 * K);
    if (alto < 0.66) return casca(fs.flat()); // tronco apontando para a câmera: as fatias se empilham, vale o contorno de todas
    fs.forEach((q, i) => {
      const a = cs[Math.max(0, i - 1)], b = cs[Math.min(cs.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / l, ny = (b[0] - a[0]) / l;
      const o = [...q].sort((u, v) => u[0] * nx + u[1] * ny - v[0] * nx - v[1] * ny); E.push(o[0]); D.push(o[o.length - 1]);
    });
    return [...E, ...D.reverse()];
  };
  poe(meio.d, () => {
    if (REG?.atual) REG.atual.nome = "tronco";
    const t = contornoTronco(), bp = C.espinha(150), vz = viradoPara(bp.o, bp.Z), dobra = mul(L.shirt, [0.76, 0.76, 0.86]);
    if (an) { troncoAnat(cx, L, P, C, t, (h, a, z) => em(C.espinha(h), a, 0, z), vz, !!L.tank); if (ES) roupa25(cx, L, P, C, tela, t, ex); } else piece(p, t, L.shirt, light, { ...filete, flat: 0.45 });
    const l3 = (pts: [number, number, number][], w: number) => line(p, pts.map(([h, x, z]) => { const q = pj(em(C.espinha(h), x, 0, z)); return [q.x, q.y] as P2; }), w * K, dobra);
    if (!an) p.clip(t, () => {
      if (vz < 0.25) { // costas: omoplatas e o meio das costas
        g.save(); g.globalAlpha = clamp((0.25 - vz) * 1.6, 0, 1);
        for (const s of [-1, 1]) l3([[196, s * 46, -54], [176, s * 38, -56], [152, s * 36, -55]], 4);
        l3([[90, -2, -52], [66, 0, -52], [40, 0, -54]], 4); g.restore();
      }
      const tz = clamp(Math.abs(P.torcao) / 45, 0, 1);
      if (tz > 0.1) { // pano torcido: dobras na diagonal
        const sg = Math.sign(P.torcao), f = vz > 0 ? 1 : -1; g.save(); g.globalAlpha = tz * 0.8;
        for (const n of [0, 1, 2]) l3([[70 + n * 22, -sg * f * 60, 30 * f], [92 + n * 26, 0, 55 * f], [124 + n * 28, sg * f * 62, 30 * f]], 3.2);
        g.restore();
      }
    });
    const nF = viradoPara(C.espinha(150).o, C.espinha(150).Z);
    if (L.print && nF > 0.3 && !ES?.roupa) { // estampa presa no peito: acompanha o giro e a torção
      const o = pj(em(C.espinha(128), 0, 0, 58)), a = pj(em(C.espinha(128), 50, 0, 52)), b = pj(em(C.espinha(108), 0, 0, 58)); g.save();
      p.path(t, true); g.clip(); g.transform((a.x - o.x) / 50, (a.y - o.y) / 50, (b.x - o.x) / 20, (b.y - o.y) / 20, o.x, o.y);
      g.font = "bold 22px Arial"; g.textAlign = "center"; g.textBaseline = "middle"; const w = g.measureText(L.print).width, e = Math.min(1, 118 / w); g.scale(e, e);
      const lum = [1, 3, 5].reduce((q, n) => q + parseInt(L.shirt.slice(n, n + 2), 16), 0);
      g.globalAlpha = 0.55 * clamp((nF - 0.3) / 0.25, 0, 1); g.fillStyle = lum > 450 ? "#2b2f45" : "#fdf8ee"; g.fillText(L.print, 0, 0); g.restore();
    }
    if (L.core && nF > 0.12) { // emissor do campo de força, do lado do coração
      const bc = C.espinha(168), disco = (q: number): P2[] => Array.from({ length: 30 }, (_, n) => { const a = (n / 30) * Math.PI * 2, u = pj(em(bc, -30 + Math.cos(a) * q, Math.sin(a) * q, 57)); return [u.x, u.y] as P2; });
      p.clip(t, () => {
        g.save(); g.shadowColor = "#ffd35a"; g.shadowBlur = 26 * K; p.poly(disco(20), "#3a3f4a", 0); g.restore();
        p.poly(disco(12), "#ffe28a", 0); p.poly(disco(6), "#fffbe8", 0); const u = disco(20); line(p, [...u, u[0]], 3 * K, "#9aa3b2");
      });
    }
    // o pescoço sai de dentro da gola (a gola é um anel 3D, mais baixo na frente; só a metade virada para a câmera aparece)
    const b = C.espinha(240), N = 48, anel = Array.from({ length: N }, (_, n) => {
      const a = (n / N) * Math.PI * 2, sn = Math.sin(a), cs = Math.cos(a);
      return { q: pj(em(b, sn * 35, 6 - 15 * Math.max(0, cs) ** 1.5, -2 + cs * 33)), v: viradoPara(b.o, V3().addScaledVector(b.X, sn).addScaledVector(b.Z, cs)) };
    });
    const i0 = Math.max(0, anel.findIndex((q, n) => q.v > 0 && anel[(n + N - 1) % N].v <= 0)), vis: P2[] = [];
    for (let n = 0; n < N; n++) { const q = anel[(i0 + n) % N]; if (q.v <= 0) break; vis.push([q.q.x, q.q.y]); }
    if (an) pescocoAnat(cx, L, C, (h, a, z) => em(C.espinha(h), a, 0, z), vz, vis); else piece(p, casca([...vis, ...roda(pj(em(C.cabeca, 0, -R * 0.55, -10)), 24)]), mul(L.skin, [0.9, 0.86, 0.88]), light, { shadow: false, rim: 0 });
    line(p, vis, 6 * K, mul(L.shirt, [0.7, 0.7, 0.8]));
  });

  if (ES) { saia25(cx, L, P, C, tela, meio.d, poe, ex); capa25(cx, L, P, C, tela, meio.d, poe, ex); }
  if (L.skirt && !ES?.roupa) { // saia: do quadril até logo abaixo dos joelhos, acompanhando as pernas
    const jm = C.joelho[0].clone().lerp(C.joelho[1], 0.5).add(V3(0, -34 * M, 0)), barra = Array.from({ length: 30 }, (_, n) => { const a = (n / 30) * Math.PI * 2, q = pj(jm.clone().addScaledVector(C.bacia.X, Math.sin(a) * 104 * M).addScaledVector(C.bacia.Z, Math.cos(a) * 78 * M)); return [q.x, q.y] as P2; });
    poe(meio.d + 0.012, () => {
      const t = casca([...fatia(30, 72, 48, 0), ...barra, ...C.joelho.flatMap((q) => roda(pj(q), 36))]); piece(p, t, cor(L.pants, dB), light, filete);
      p.clip(t, () => { for (const x of [-62, -22, 22, 62]) { const a = pj(em(C.espinha(4), x * 0.7, 0, 46)), b = pj(jm.clone().addScaledVector(C.bacia.X, x * M).addScaledVector(C.bacia.Z, 66 * M)); if (viradoPara(C.bacia.o, C.bacia.Z) > 0) line(p, [[a.x, a.y], [b.x, b.y]], 3.5 * K, mul(L.pants, [0.8, 0.8, 0.88])); } });
    });
  }
  if (L.corda) poe(meio.d - 0.004, () => { // corda: só a metade da cintura virada para a câmera, com as duas pontas soltas do lado
    const b = C.espinha(16), N = 40, an = Array.from({ length: N }, (_, n) => { const a = (n / N) * Math.PI * 2, sn = Math.sin(a), cs = Math.cos(a); return { q: pj(em(b, sn * 80, 0, cs * 55)), v: viradoPara(b.o, V3().addScaledVector(b.X, sn).addScaledVector(b.Z, cs)) }; });
    const i0 = Math.max(0, an.findIndex((q, n) => q.v > -0.05 && an[(n + N - 1) % N].v <= -0.05)), vis: P2[] = []; for (let n = 0; n < N; n++) { const q = an[(i0 + n) % N]; if (q.v <= -0.05) break; vis.push([q.q.x, q.q.y]); }
    line(p, vis, 15 * K, mul(L.corda!, [0.6, 0.58, 0.6])); line(p, vis, 10 * K, L.corda!);
    if (viradoPara(b.o, b.Z.clone().addScaledVector(b.X, 0.6)) > 0.1) for (const [dx, h] of [[-5, 92], [9, 74]]) { const a = pj(em(b, 40, 0, 50)), e = pj(em(b, 40 + dx, 0, 56).add(V3(0, -h * M, 0))); line(p, [[a.x, a.y], [e.x, e.y]], 11 * K, mul(L.corda!, [0.6, 0.58, 0.6])); line(p, [[a.x, a.y], [e.x, e.y]], 7 * K, L.corda!); }
  });

  // braços e mãos (com usarCamadaPelaMao, a mão atrás do peito manda o braço para trás do tronco)
  const filaBraco = (d: number, i: 0 | 1) => CAMADA_MAO && pj(C.mao[i]).d > meio.d + 0.04 ? Math.max(d - 0.15, meio.d + 0.005) : d - 0.15;
  if (an) for (const i of [0, 1] as const) {
    if (ex.semBraco === i) continue;
    const metal = L.bionic === (i ? 1 : -1), prop = ES ? (i ? ex.segura?.r : ex.segura?.l) : undefined, longa = ES && !metal ? ES.manga ?? L.jacket : undefined, peg = prop ? naMao25(prop) : undefined;
    if (ES) { // manga comprida ou larga, regata, objeto na mão
      const Lm = longa ? { ...L, shirt: longa } : L, nu = !!L.tank && !longa, b = bracoAnat(cx, L, P, C, i, metal ? METAL : L.skin, metal, metal || longa || nu ? undefined : () => mangaAnat(cx, L, C, i), { manga: longa, solto: nu || !!longa, dedos: peg?.dedos, polegar: peg?.polegar });
      if (peg) peg.poe(cx, L, C, i, b, ex); if (ES.mangaLarga && !metal) b.ms.push(mangaLarga25(cx, L, C, i));
      const largo = ES.roupa === "poncho"; poe(filaBraco(b.d, i), () => { if (longa) mangaAnat(cx, Lm, C, i, true); if (largo) b.pinta(1); else b.pinta(); }, i ? "bracoR" : "bracoL", b.d); if (largo) poe(b.d - 0.36, () => { if (bracoForaPoncho(C, i)) b.pinta(2); });
      continue;
    }
    const b = bracoAnat(cx, L, P, C, i, metal ? METAL : L.skin, metal, metal ? undefined : () => mangaAnat(cx, L, C, i));
    poe(filaBraco(b.d, i), b.pinta, i ? "bracoR" : "bracoL", b.d);
  } else for (const i of [0, 1]) {
    const s = i ? 1 : -1, S = pj(C.ombro[i]), E = pj(C.cotovelo[i]), W = pj(C.punho[i]), MA = pj(C.mao[i]), PERTO = -0.15; // o braço solto ao lado do corpo fica na frente da camisa
    const dU = (S.d + E.d) / 2 + PERTO, dF = (E.d + W.d) / 2 + PERTO;
    const metal = L.bionic === s, pt = (a: V, b: V, u: number): P2 => { const q = pj(a.clone().lerp(b, u)); return [q.x, q.y]; };
    const luz = (f: () => void) => { g.save(); g.shadowColor = GOLD; g.shadowBlur = 12 * K; f(); g.restore(); };
    poe(dF + 0.004, () => {
      piece(p, envolve([[E, metal ? 22 : 20], [W, metal ? 20 : 17]]), metal ? cor(METAL, dF) : cor(L.skin, dF, true), light, filete);
      if (metal) luz(() => line(p, [pt(C.cotovelo[i], C.punho[i], 0.14), pt(C.cotovelo[i], C.punho[i], 0.84)], 3.5 * K, GOLD));
    });
    poe(Math.abs(dF - dU) > 0.05 ? dU : dF + 0.002, () => {
      piece(p, envolve([[S, metal ? 26 : 23], [E, metal ? 23 : 21]]), metal ? cor(mul(METAL, [0.92, 0.94, 1]), dU) : cor(L.skin, dU, true), light, filete);
      if (metal) luz(() => { line(p, [pt(C.ombro[i], C.cotovelo[i], 0.2), pt(C.ombro[i], C.cotovelo[i], 0.86)], 3.5 * K, GOLD); p.poly(oval(E.x, E.y, 9 * E.k, 9 * E.k), GOLD, 0); });
      if (metal) return; // o braço de metal fica de fora inteiro, sem manga
      const manga = (u: number) => pj(C.ombro[i].clone().lerp(C.cotovelo[i], u));
      piece(p, envolve([[manga(-0.02), 30], [manga(0.47), 28]]), cor(L.shirt, dU), light, filete);
    });
    // mão 3D: palma, quatro dedos que abrem e fecham, polegar. Eixos: d = para a ponta, w = para o lado do polegar, n = palma
    const d = C.punho[i].clone().sub(C.cotovelo[i]).normalize(), pal = i ? P.rPalma : P.lPalma, fe = clamp(i ? P.rPunho : P.lPunho, 0, 1.1), tam = i ? P.rTam : P.lTam;
    const n = V3().addScaledVector(C.peito.X, -s * (1 - pal)).addScaledVector(C.peito.Y, -pal).addScaledVector(C.peito.Z, -0.12 * (1 - pal)); n.addScaledVector(d, -n.dot(d)).normalize();
    const w = d.clone().cross(n).multiplyScalar(-s), at = (a: number, b: number, c: number) => pj(C.punho[i].clone().addScaledVector(d, a * tam * M).addScaledVector(w, b * tam * M).addScaledVector(n, c * tam * M));
    const pele = metal ? cor(METAL, W.d) : cor(L.skin, W.d, true), kt = MA.k * tam, partes: { d: number; pts: P2[]; r: number }[] = [];
    const DEDOS = [32, 37, 34, 26], ap = i ? P.rAponta : P.lAponta;
    const fimP = lerp(34, 25, fe), rP = lerp(17, 20, fe) * tam;
    partes.push({ d: at(18, 0, 0).d, pts: envolve([[at(4, 0, 0), 18 * tam], [at(fimP, 5, 0), rP], [at(fimP, -6, 0), rP]]), r: 3.2 });
    for (let k = 0; k < 4; k++) {
      const fk = k ? fe : fe * (1 - ap), m2 = (a: P2, b: P2): P2 => [lerp(a[0], b[0], fk), lerp(a[1], b[1], fk)];
      const off = 15.5 - k * 10.6, A0 = m2([42, 0], [31, -11]), A1 = m2([42 + DEDOS[k] * 0.55, 3], [43, -3]), A2 = m2([42 + DEDOS[k], 9], [34, 13]), rr = lerp(6, 8.2, fk) * tam;
      partes.push({ d: at(A1[0], off, A1[1]).d - 0.004, pts: envolve([[at(A0[0], off, A0[1]), rr], [at(A1[0], off * lerp(1.12, 1, fk), A1[1]), rr * 0.97], [at(A2[0], off * lerp(1.25, 1, fk), A2[1]), rr * 0.9]]), r: 2.8 });
    }
    const t1 = at(lerp(30, 24, fe), lerp(30, 15, fe), lerp(8, 18, fe));
    partes.push({ d: t1.d - 0.008, pts: envolve([[at(12, 15, 6), 8.5 * tam], [t1, 7.6 * tam], [at(lerp(46, 38, fe), lerp(34, -2, fe), lerp(8, 21, fe)), 6.8 * tam]]), r: 2.8 });
    partes.sort((a, b) => b.d - a.d);
    poe(Math.min(W.d, MA.d) + PERTO + (MA.d < E.d - 0.12 ? -0.02 : 0.008), () => {
      g.save(); g.shadowColor = "rgba(14,10,30,0.32)"; g.shadowBlur = 9; g.shadowOffsetY = 5;
      for (const q of partes) { p.path(q.pts, true); g.fillStyle = pele; g.fill(); } g.restore();
      for (const q of partes) piece(p, q.pts, pele, light, { shadow: false, rim: q.r * kt, flat: 0.5 });
    });
  }
  if (ES?.roupa === "poncho") poe(meio.d - 0.3, () => poncho25(cx, L, P, C, tela, ex));
  const cab0 = pj(C.cabeca.o), cab = an ? { ...cab0, k: cab0.k * (an.cabeca ?? 0.9) } : cab0;
  poe(Math.min(cab.d, meio.d) - 0.03, () => cabeca25(p, L, P, C.cabeca, cab, light, tela, ex), "cabeca", cab.d);
  const E0 = ES ? cabeca25Estilo(p, L, P, C.cabeca, cab, light, tela, ex) : null; if (E0) poe(meio.d + 0.05, E0.cabeloAtras, "cabeloAtras", meio.d + 0.05);
  if (ex.soBracos && an) { for (const i of [0, 1] as const) { const b = bracoAnat(cx, L, P, C, i, L.skin, false, () => mangaAnat(cx, L, C, i)); b.pinta(); } return; }
  fila.sort((a, b) => b.d - a.d).forEach((i, ordem) => {
    if (REG) { REG.atual = { nome: i.nome ?? "?", ordem, d: i.d, dReal: i.dReal ?? i.d, caixa: null }; REG.pecas.push(REG.atual); }
    i.f(); if (REG) REG.atual = null;
  });
};

/** linha do cabelo: até que latitude (graus) o cabelo desce em cada lado da cabeça (lon 0 = de frente, 180 = nuca) */
const linhaCabelo = (lon: number, estilo?: string) => {
  const a = Math.abs(lon), zig = (n: number, h: number) => h * (1 - Math.abs(((((lon / n) % 2) + 2) % 2) - 1));
  if (estilo === "cachos") return a < 52 ? 30 : a < 78 ? lerp(30, -6, inOut((a - 52) / 26)) : a < 112 ? lerp(-6, -36, inOut((a - 92) / 20 < 0 ? 0 : (a - 92) / 20)) : -40;
  if (estilo === "coque") return a < 60 ? lerp(40, 26, (a / 60) ** 2) : a < 84 ? lerp(26, -6, inOut((a - 60) / 24)) : a < 104 ? -4 : a < 124 ? lerp(-4, -34, inOut((a - 104) / 20)) : -36; // puxado para trás, liso
  if (a < 58) return 27 + zig(17, 11);
  if (a < 70) return lerp(27, -4, inOut((a - 58) / 12));
  if (a < 84) return lerp(-4, -22, (a - 70) / 14);
  if (a < 100) return lerp(-22, -6, inOut((a - 84) / 16)); // contorna a orelha
  if (a < 116) return lerp(-6, -44, inOut((a - 100) / 16));
  return -46 - zig(13, 8);
};
/** cachos: bolinhas espalhadas na bola da cabeça (espiral de Fibonacci), presas nela, então giram junto */
const CACHOS = (() => {
  const N = 135, out: { la: number; lo: number; r: number; v: number }[] = [];
  for (let i = 0; i < N; i++) {
    const y = 1 - ((i + 0.5) / N) * 2, lo = ((i * 137.508) % 360) - 180, la = (Math.asin(y) * 180) / Math.PI, h = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
    if (la >= linhaCabelo(lo, "cachos") + (Math.abs(lo) < 60 ? 13 : 5)) out.push({ la, lo, r: 15.5 + 4.5 * h, v: h * 360 });
  }
  return out;
})();
const arco = (a: P2, b: P2, d: P2, n = 10): P2[] => Array.from({ length: n + 1 }, (_, i) => { const u = i / n, v = 1 - u; return [v * v * a[0] + 2 * u * v * b[0] + u * u * d[0], v * v * a[1] + 2 * u * v * b[1] + u * u * d[1]] as P2; });

/** a cabeça é uma bola: tudo o que é do rosto é desenhado plano (x, y como no boneco antigo) e colado nela */
const cabeca25 = (p: Pen, L: Look25, P: Pose25, B: Base, c: Pt, light: number, tela: Tela, ex: Extra25 = {}) => {
  const E: PonteCabeca | null = L.estilo && L.anat ? cabeca25Estilo(p, L, P, B, c, light, tela, ex) : null, nativo = !E || E.nativo;
  const g = p.g, r = R * c.k, k = c.k, z = tela.cam.position.clone().sub(B.o).normalize();
  const dx = V3().setFromMatrixColumn(tela.cam.matrixWorld, 1).cross(z).normalize(), dy = z.clone().cross(dx); // direita e cima da tela
  const loc = (x: number, y: number, w: number) => V3().addScaledVector(B.X, x).addScaledVector(B.Y, y).addScaledVector(B.Z, w);
  /** direção na bola -> tela; o que passou para trás encosta no contorno */
  const dirT = (n: V, h = 1) => { const a = n.dot(dx), b = n.dot(dy), q = n.dot(z), m = q < 0 ? h / (Math.hypot(a, b) || 1) : h; return { p: [c.x + a * m * r, c.y - b * m * r] as P2, z: q }; };
  const cola = (x: number, y: number) => { const a = x / R, b = -y / R, l = Math.hypot(a, b), m = l > 0.98 ? 0.98 / l : 1; return dirT(loc(a * m, b * m, Math.sqrt(1 - (a * a + b * b) * m * m))); };
  const forma = (pts: P2[]): P2[] | null => { const q = pts.map(([x, y]) => cola(x, y)); return q.some((i) => i.z > 0.02) ? q.map((i) => i.p) : null; };
  const pinta = (pts: P2[], col: string) => { const q = forma(pts); if (q) p.poly(q, col, 0); };
  const risco = (pts: P2[], w: number, col: string) => { // só a parte virada para a câmera
    let cur: P2[] = []; const solta = () => { if (cur.length > 1) line(p, cur, w * k, col); cur = []; };
    for (const [x, y] of pts) { const q = cola(x, y); if (q.z > 0.14) cur.push(q.p); else solta(); } solta();
  };
  const claro = parseInt(L.hair.slice(3, 5), 16) > 150; // cabelo claro: a sobrancelha escurece mais, senão some na franja
  const FACE = "#1b1420", frenteX = loc(0, 0, 1).dot(dx); // para que lado da tela o rosto aponta

  // orelhas: a do contorno sai de trás da cabeça; a do lado virado para a câmera fica por cima do cabelo
  const orelha = (s: number, naFrente: boolean) => {
    const oz = E?.orelha ?? 1, q = dirT(loc(s * 0.985, -0.13, -0.1).normalize(), 1 + (oz - 1) * 0.2); if (q.z > 0.12 !== naFrente || q.z < -0.75) return;
    const [ex, ey] = q.p, lado = naFrente ? -(Math.sign(frenteX) || 1) : Math.sign(ex - c.x);
    piece(p, oval(ex, ey, 18 * oz * k * lerp(0.72, 1, clamp(q.z, 0, 1)), 22 * oz * k), L.skin, light, { rim: 3 * k, shadow: naFrente });
    line(p, arco([ex + lado * 3 * k, ey - 9 * k], [ex + lado * 12 * k, ey], [ex + lado * 3 * k, ey + 10 * k], 6), 3 * k, mul(L.skin, [0.72, 0.6, 0.58]));
  };
  const bolas = L.hairStyle !== "cachos" || !nativo ? [] : CACHOS.map((b) => { const la = rad(b.la), lo = rad(b.lo), n = loc(Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)); return { ...b, z: n.dot(z), x: c.x + n.dot(dx) * r * 1.06, y: c.y - n.dot(dy) * r * 1.06, q: b.r * k }; });
  /** um grupo de cachos como UMA peça de papel: sombra, borda de luz só por fora, degradê e os risquinhos de dentro */
  const cachos = (grupo: typeof bolas, sombra: boolean) => {
    if (!grupo.length) return;
    const faz = (mais: number) => { g.beginPath(); for (const b of grupo) { g.moveTo(b.x + b.q + mais, b.y); g.arc(b.x, b.y, b.q + mais, 0, 7); } };
    const R2 = r * 1.3, gr = g.createLinearGradient(c.x + Math.cos(light) * R2, c.y + Math.sin(light) * R2, c.x - Math.cos(light) * R2, c.y - Math.sin(light) * R2);
    gr.addColorStop(0, L.hair); gr.addColorStop(0.5, L.hair); gr.addColorStop(1, mul(L.hair, [0.66, 0.68, 0.84]));
    g.save(); if (sombra) { g.shadowColor = "rgba(14,10,30,0.34)"; g.shadowBlur = 10; g.shadowOffsetY = 6; } g.fillStyle = mix(L.hair, "#fff4dc", claro ? 0.5 : 0.26); faz(0); g.fill(); g.restore();
    g.fillStyle = gr; faz(-3 * k); g.fill();
    for (const b of grupo) if (b.z > -0.1) { g.save(); g.globalAlpha = clamp((b.z + 0.1) * 3, 0, 1) * 0.8; line(p, Array.from({ length: 9 }, (_, i) => { const a = rad(b.v + i * 27), q = b.q * 0.56; return [b.x + Math.cos(a) * q, b.y + Math.sin(a) * q] as P2; }), 3 * k, mul(L.hair, [0.76, 0.77, 0.84])); g.restore(); }
  };
  const cq = loc(0, 0.72, -0.7).normalize(), coque = () => { const x = c.x + cq.dot(dx) * r * 1.3, y = c.y - cq.dot(dy) * r * 1.3; piece(p, oval(x, y, 33 * k, 31 * k), L.hair, light, { rim: 4 * k }); line(p, arco([x - 15 * k, y + 4 * k], [x, y - 22 * k], [x + 15 * k, y + 6 * k]), 3.5 * k, mul(L.hair, [0.76, 0.76, 0.82])); };
  E?.atras(); if (nativo && L.hairStyle === "coque" && cq.dot(z) <= 0.1) coque();
  cachos(bolas.filter((b) => b.z <= 0.02), true);
  orelha(-1, false); orelha(1, false);
  // nariz: um calombo atrás do disco; no giro ele aparece sozinho no contorno
  const nz = loc(0, -0.16, 0.987);
  if (E) E.nariz(); else if (nz.dot(z) > -0.35) piece(p, oval(c.x + nz.dot(dx) * r, c.y - nz.dot(dy) * r, 14 * k, 11 * k), L.skin, light, { shadow: false, rim: 3 * k });
  if (E) E.rosto(); else if (L.anat) { // crânio, maçãs do rosto, mandíbula e queixo: o rosto afina para baixo em vez de ser uma bola
    const bo = (a: number, b: number, w: number, q: number) => { const n = loc(a, b, w); return oval(c.x + n.dot(dx) * r, c.y - n.dot(dy) * r, q * r, q * r, 40); }, qx = L.anat.fem ? 0.2 : 0.24;
    piece(p, casca([...bo(0, 0.1, 0, 0.92), ...bo(-0.34, -0.24, 0.2, 0.54), ...bo(0.34, -0.24, 0.2, 0.54), ...bo(-0.34, -0.6, 0.22, 0.28), ...bo(0.34, -0.6, 0.22, 0.28), ...bo(-0.1, -0.82, 0.42, qx), ...bo(0.1, -0.82, 0.42, qx)]), L.skin, light, { flat: 0.5, rim: 5 * k });
  } else piece(p, oval(c.x, c.y, r, r, 64), L.skin, light, { flat: 0.5, rim: 5 * k });

  // cabelo: raios saindo do alto da cabeça até a linha do cabelo ou até a borda
  const eCabelo = (sx: number, sy: number) => { // sx, sy em raios de cabeça
    const l = Math.hypot(sx, sy), m = l > 0.999 ? 0.999 / l : 1, a = sx * m, b = sy * m, n = dx.clone().multiplyScalar(a).addScaledVector(dy, b).addScaledVector(z, Math.sqrt(1 - a * a - b * b));
    return (Math.asin(clamp(n.dot(B.Y), -1, 1)) * 180) / Math.PI >= linhaCabelo((Math.atan2(n.dot(B.X), n.dot(B.Z)) * 180) / Math.PI, L.hairStyle);
  };
  // o ponto de partida dos raios tem de estar DENTRO do cabelo: vista de baixo, ele encosta na borda de cima
  const VOL = 1.11, topo = B.Y.clone().addScaledVector(z, 0.45).normalize(), tr = Math.max(0.01, Math.hypot(topo.dot(dx), topo.dot(dy)));
  const raio0 = [Math.min(tr, 0.8), 0.86, 0.92, 0.96, 0.985, 1.02].find((q) => eCabelo((topo.dot(dx) / tr) * q, (topo.dot(dy) / tr) * q)) ?? 1.02, ox = (topo.dot(dx) / tr) * raio0, oy = (topo.dot(dy) / tr) * raio0, cabelo: P2[] = [];
  for (let i = 0; i < 180; i++) {
    const a = (i / 180) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a), b = ox * ca + oy * sa, fim = -b + Math.sqrt(b * b + VOL * VOL - ox * ox - oy * oy);
    let ok = fim;
    for (let t = 0; t < fim; t += 0.03) if (!eCabelo(ox + ca * t, oy + sa * t)) {
      let lo = t - 0.03, hi = t; for (let n = 0; n < 6; n++) { const m = (lo + hi) / 2; if (eCabelo(ox + ca * m, oy + sa * m)) lo = m; else hi = m; }
      ok = Math.max(0, lo); break;
    }
    cabelo.push([c.x + (ox + ca * ok) * r, c.y - (oy + sa * ok) * r]);
  }
  if (!nativo) E!.cabelo(); else if (bolas.length) { p.poly(cabelo, mul(L.hair, [0.86, 0.87, 0.92]), 0); cachos(bolas.filter((b) => b.z > 0.02), true); }
  else piece(p, cabelo, L.hair, light, { flat: 0.5, rim: 4 * k });
  if (!bolas.length && nativo) for (const lon of [128, 152, 180, 208, 232]) { // fios da nuca: mostram que é a parte de trás
    const fio: P2[] = [];
    for (let n = 0; n <= 10; n++) { const la = rad(lerp(20, -34, n / 10)), lo = rad(lon + (n / 10) * (lon - 180) * 0.1), q = dirT(loc(Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)), 1.02); if (q.z > 0.12) fio.push(q.p); }
    if (fio.length > 2) line(p, fio, 3.6 * k, mul(L.hair, [0.78, 0.76, 0.78]));
  }
  if (nativo && L.hairStyle === "coque" && cq.dot(z) > 0.1) coque();
  if (L.faixa) { // faixa: anel em volta da cabeça, por cima do cabelo, com as pontas do nó na nuca
    const fx = L.faixa, ho = bolas.length ? 1.15 : 1.05, N = 72, an = Array.from({ length: N }, (_, n) => { const lo = (n / N) * Math.PI * 2, q = (la: number) => dirT(loc(Math.cos(la) * Math.sin(lo), Math.sin(la), Math.cos(la) * Math.cos(lo)), lerp(1.03, ho, clamp(1.3 - Math.cos(lo) * 1.3, 0, 1))); return { a: q(rad(39)), b: q(rad(24)) }; });
    const no = dirT(loc(0, 0.42, -0.9).normalize(), 1.14); if (no.z > -0.5) for (const s of [-1, 1]) piece(p, envolve([[{ x: no.p[0], y: no.p[1], k, d: 0 } as Pt, 7], [{ x: no.p[0] + s * 17 * k - frenteX * 22 * k, y: no.p[1] + 52 * k, k, d: 0 } as Pt, 9]]), mul(fx, [0.88, 0.86, 0.88]), light, { rim: 2.5 * k });
    const vi = (n: number) => an[n % N].b.z > 0, i0 = an.findIndex((_, n) => vi(n) && !vi(n + N - 1)), A: P2[] = [], Bx: P2[] = [];
    if (i0 >= 0) { for (let n = i0; n < i0 + N && vi(n); n++) { A.push(an[n % N].a.p); Bx.push(an[n % N].b.p); } if (A.length > 2) piece(p, [...A, ...Bx.reverse()], fx, light, { rim: 3 * k }); }
  }
  orelha(-1, true); orelha(1, true);
  if (L.argola) for (const s of [-1, 1]) { const q = dirT(loc(s * 0.98, -0.42, -0.06).normalize(), 1.03); if (q.z > -0.3) line(p, oval(q.p[0], q.p[1] + 8 * k, 8 * k * lerp(0.6, 1, Math.abs(q.z)), 10 * k).concat([oval(q.p[0], q.p[1] + 8 * k, 8 * k * lerp(0.6, 1, Math.abs(q.z)), 10 * k)[0]]), 3.6 * k, L.argola); }
  if (L.rugas) { const c2 = mul(L.skin, [0.74, 0.66, 0.66]); for (const s of [-1, 1]) { risco(arco([s * 20, 18], [s * 34, 26], [s * 36, 42], 6), 3, c2); risco([[s * 45, -8], [s * 52, -12]], 2.6, c2); risco([[s * 45, -1], [s * 53, 1]], 2.6, c2); } risco(arco([-20, -45], [0, -49], [20, -45], 8), 2.6, c2); }

  if (E?.cara()) { E.depois(); return; } // rosto da biblioteca 2D colado na bola
  // nariz de frente: um "c" pequeno que some quando o calombo do perfil aparece
  const dn = frenteX >= 0 ? 1 : -1, some = clamp((0.86 - Math.abs(frenteX)) / 0.2, 0, 1);
  if (some > 0 && !E) { g.save(); g.globalAlpha = some; risco(arco([dn * 2, 2], [dn * 13, 15], [0, 20]), 4.5, mul(L.skin, [0.62, 0.48, 0.44])); g.restore(); }
  for (const s of [-1, 1]) {
    const X = s * 27, Y = -4, ab = clamp(P.olho * (1 - P.pisca), 0, 1.3), rr = 14 * Math.max(1, P.olho);
    if (ab < 0.22) risco(arco([X - 14, Y + 2], [X, Y + (P.sorriso > 0.8 ? -14 : 8)], [X + 14, Y + 2]), 4.5, FACE);
    else {
      const e = forma(oval(X, Y, rr, rr * Math.min(1, ab)));
      if (e) {
        p.poly(e, "#ffffff", 0);
        p.clip(e, () => { const px = X + P.olhaX * 6, py = Y + P.olhaY * 5; g.save(); if (L.irisGlow && L.iris) { g.shadowColor = L.iris; g.shadowBlur = 14 * k; } pinta(oval(px, py, 10.5, 10.5), L.iris ?? "#5a3a22"); g.restore(); pinta(oval(px, py, 5.6, 5.6), FACE); pinta(oval(px - 3.5, py - 4, 2.4, 2.4), "#ffffff"); });
        line(p, [...e, e[0]], 3.2 * k, FACE);
      }
    }
    const y0 = -30 + P.sobrSobe;
    risco(arco([X - s * 8, y0 + P.sobrDentro], [X + s * 5, y0 + (P.sobrDentro + P.sobrFora) / 2 - 2], [X + s * 17, y0 + P.sobrFora], 6), 9, mul(L.hair, claro ? [0.56, 0.56, 0.62] : [0.8, 0.8, 0.8]));
  }
  // boca: linha que sorri, abre ou mostra os dentes
  const bw = lerp(22, 25, clamp(P.boca, 0, 1)), by = 36, cu = P.sorriso * 12, ab = clamp(P.boca, 0, 1.2) * 26, canto = by - cu * 0.3;
  if (ab < 3 && P.dentes < 0.3) { risco(arco([-bw, canto], [0, by + cu], [bw, canto], 12), 4.8, "#3a1620"); E?.depois(); return; }
  const h = Math.max(ab, P.dentes * 13), cima = arco([-bw, canto], [0, by - 4 + cu * 0.35], [bw, canto], 12), b = forma([...cima, ...arco([bw, canto], [0, by + h * 2], [-bw, canto], 14)]);
  if (!b) { E?.depois(); return; }
  p.poly(b, P.dentes > 0.5 ? "#fbf7ef" : "#4a1420", 0);
  p.clip(b, () => {
    if (P.dentes > 0.5) { risco([[-bw, by + h * 0.42], [0, by + h * 0.6], [bw, by + h * 0.42]], 2.6, "#8a7f86"); for (const x of [-12, -4, 4, 12]) risco([[x, by - 8], [x, by + h + 4]], 2, "#b9aeb4"); }
    else { pinta(oval(0, by + h * 1.05, bw * 0.62, h * 0.4), "#e0626e"); pinta([...cima, [bw, by + 6], [0, by + 9], [-bw, by + 6]], "#fbf7ef"); }
  });
  line(p, [...b, b[0]], 3.6 * k, "#3a1620"); E?.depois();
};

/** sombra no chão (mancha macia embaixo do corpo e de cada pé) */
/** Sombra no chão. Sem `op`, igual aos vídeos antigos (só a mancha de contato roxa-escura).
 *  Com `op` (mini curso de 15/12/2026, a pista mais forte de "está no chão"): `cor` = cor escura do chão (nunca preto),
 *  `luz` = direção [x, z] para onde a luz empurra a sombra, e a sombra projetada achatada sai do pé nesse sentido. */
export type SombraOp = { cor?: string; luz?: [number, number]; comprimento?: number; forca?: number };
export const sombra25 = (g: CanvasRenderingContext2D, C: Corpo25, tela: Tela, chaoY: number, op?: SombraOp) => {
  const cor = op?.cor ?? "#1b1430", f = op?.forca ?? 1;
  const pj = projetor(tela), mancha = (x: number, z: number, r: number, al: number, rz = r, ang = 0, borra = 10) => {
    g.save(); g.globalAlpha = clamp(al * f, 0, 1); g.filter = `blur(${(borra * pj(V3(x, chaoY, z)).k).toFixed(1)}px)`; g.fillStyle = cor; g.beginPath();
    const ca = Math.cos(ang), sa = Math.sin(ang);
    for (let i = 0; i < 40; i++) { const a = (i / 40) * Math.PI * 2, u = Math.cos(a) * r, v = Math.sin(a) * rz, q = pj(V3(x + u * ca - v * sa, chaoY, z + u * sa + v * ca)); if (i) g.lineTo(q.x, q.y); else g.moveTo(q.x, q.y); }
    g.fill(); g.restore();
  };
  const alto = clamp((Math.min(C.torn[0].y, C.torn[1].y) - chaoY - TORN * M) / 0.5, 0, 1);
  if (op?.luz) { // sombra projetada: elipse comprida saindo dos pés para longe da luz, mais fraca e mais borrada quanto mais alto o corpo
    const [lx, lz] = op.luz, n = Math.hypot(lx, lz) || 1, dx = lx / n, dz = lz / n, L = (op.comprimento ?? 0.55) * (C.bacia.o.y - chaoY + 0.2) / 1.1;
    const px = (C.torn[0].x + C.torn[1].x) / 2, pz = (C.torn[0].z + C.torn[1].z) / 2;
    mancha(px + dx * L, pz + dz * L, L, 0.38 * (1 - 0.7 * alto), 0.15, Math.atan2(dz, dx), 5 + 10 * alto);
  }
  if (op) { // contato firme: mancha pequena e escura sob cada pé (some quando o pé sobe), mais um véu leve sob o corpo
    mancha(C.bacia.o.x, C.bacia.o.z, 0.26, 0.28 * (1 - 0.6 * alto), 0.2, 0, 8);
    for (const t of C.torn) { const h = clamp((t.y - chaoY - TORN * M) / 0.25, 0, 1); mancha(t.x, t.z, 0.11 * (1 + 0.5 * h), 0.75 * (1 - 0.85 * h), 0.07 * (1 + 0.5 * h), 0, 3 + 6 * h); }
    return;
  }
  mancha(C.bacia.o.x, C.bacia.o.z, 0.3, 0.32 * (1 - 0.6 * alto));
  for (const t of C.torn) mancha(t.x, t.z, 0.13, 0.42 * (1 - clamp((t.y - chaoY - TORN * M) / 0.3, 0, 0.9)));
};
