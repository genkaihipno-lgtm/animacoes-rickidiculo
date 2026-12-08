// MAPA DO MUNDO DO IVOU: um lugar só, ligado, em metros reais (y = altura). Vale para todas as partes a partir da 6.
// O BAIRRO fica em x 60..140: a rua corre ao longo de x (asfalto de z -2,2 a 4,2).
//   - fileira de trás (fachadas em z = -4): padaria, açaí, barbearia, costura, LAN HOUSE e a casa do Ivou;
//   - fileira da frente (fachadas em z = 6): o prédio com a SALA vazia no 2º andar (de onde tiraram a foto da janela).
// A LAN HOUSE é de verdade: a porta de aço dá na rua e a sala comprida vai até z = -13, atrás da fachada.
// A avenida segue pelo mesmo asfalto até o CENTRO (x 230..300). O ESCRITÓRIO do vereador fica no 10º andar
// (piso em y = 30) da torre em x 247..259; o janelão dele olha para o bairro, lá longe.
// Use os LUGARES (onde os bonecos ficam) e as CAMERAS (pontos de vista prontos) pelo nome; `caminho()` faz a câmera
// voar de um ponto ao outro sem atravessar parede, se os pontos do meio forem escolhidos com as PASSAGENS abaixo.

export type V3 = [number, number, number];

// ---------------- bairro ----------------
export const SHOPS = [
  { key: "padaria", x0: 92.4, x1: 96.0, col: "#f3d36b", sign: "PADARIA PÃO QUENTE" },
  { key: "acai", x0: 96.2, x1: 99.0, col: "#8a4a9c", sign: "AÇAÍ DA RUA" },
  { key: "barbearia", x0: 99.2, x1: 102.0, col: "#3f7fbf", sign: "BARBEARIA" },
  { key: "costura", x0: 102.2, x1: 105.0, col: "#e89aa8", sign: "COSTURA" },
  { key: "lan", x0: 105.2, x1: 109.0, col: "#5aa36b", sign: "LAN HOUSE" },
] as const;
export const HOUSE = { x0: 109.3, x1: 114.2, win: 111.8 };   // casa do Ivou (janela do quarto no térreo)
export const POSTE: V3 = [110.6, 0.12, -2.55];
export const POSTE2: V3 = [100.9, 0.12, -2.55];
/** prédio da frente: a sala vazia do 2º andar (piso em y = 3,3), janela virada para a rua */
export const SPY = { x0: 110.0, x1: 114.0, win: 112.0, y0: 4.2, y1: 5.35 };
export const FL = 3.3;
export const SALA = { x0: 110.12, x1: 113.88, z0: 6.1, z1: 10.4, ceil: 5.6 };
export const TRIPOD: V3 = [112.35, FL, 6.75];
export const BIN: V3 = [113.45, FL, 6.55];
/** quem atende cada loja fica na calçada em frente */
export const KEEPER: Record<string, number> = { padaria: 95.2, acai: 97.6, barbearia: 100.2, costura: 103.4 };
export const KZ = -3.05;

// ---------------- lan house (atrás da fachada verde) ----------------
export const LAN = { x0: 105.32, x1: 108.88, z0: -13.0, z1: -4.1, h: 2.9 };
/** porta de aço (enrolada no alto, em z = -4,05): a abertura vai de 105,55 a 108,65 */
export const LAN_DOOR = { x0: 105.55, x1: 108.65, z: -4.05, top: 2.45 };
/** bancada de robótica (era a mesa da Curva) */
export const TABLE = { x0: 105.6, x1: 107.0, z0: -10.8, z1: -10.15, h: 0.78 };
export const SAFE = { x0: 107.02, x1: 107.62, z0: -12.9, z1: -12.38, h: 0.72 };   // cofre, com a impressora em cima
export const SERVER = { x0: 107.85, x1: 108.75, z0: -12.95, z1: -12.35, h: 0.75 }; // mesa do servidor
export const SCREEN: V3 = [108.3, 1.08, -12.8];
export const PCS_Z = [-5.3, -6.5, -7.7, -8.9];   // os 4 computadores na parede da direita (x = 108,88)
export const PRINTS: V3 = [105.335, 1.72, -7.0];  // parede de prints (parede da esquerda), com a foto da janela
export const PHOTO: V3 = [105.34, 1.66, -7.0];
export const PHOTO_W = 0.21, PHOTO_H = 0.30;

// ---------------- centro ----------------
export const TOWER = { x0: 246.9, x1: 259, z0: -6, z1: 6, top: 42 };
export const OY = 30; // piso do escritório
export const OFFICE = { x0: 247, x1: 253, z0: -3, z1: 2.5, h: 3, X: 250 };
export const DESK = { x0: 248.9, x1: 250.4, z0: -1.0, z1: -0.2, h: 0.76 };
export const PHONE_OFF: V3 = [249.45, OY + 0.765, -0.62];
export const PORTRAIT: V3 = [250.6, OY + 1.8, -2.98];
export const OFFICE_DOOR = { x0: 251.5, x1: 252.4 }; // porta na parede do fundo-direito (z = 2,5)

// ---------------- palco das explicações (longe de tudo) ----------------
export const PALCO_X = 1000;

// ---------------- LUGARES: onde cada boneco pode ficar (pés no chão) ----------------
/** `olha`: para onde o boneco fica virado (um ponto). Os nomes são o que se escreve no roteiro da cena. */
export type Lugar = { pos: V3; olha: V3; onde: string };
const lg = (pos: V3, olha: V3, onde: string): Lugar => ({ pos, olha, onde });
export const LUGARES = {
  // rua
  "rua.portaLan": lg([107.1, 0.12, -3.35], [107.1, 1.5, 4], "calçada, na porta da lan house"),
  "rua.calcadaLan": lg([106.0, 0.12, -2.75], [106.0, 1.5, 4], "calçada, ao lado da porta da lan"),
  "rua.janelaIvou": lg([111.8, 0.12, -3.25], [111.8, 1.5, 4], "calçada, em frente à janela do quarto do Ivou"),
  "rua.poste": lg([110.95, 0.12, -2.55], [110.95, 1.5, 4], "encostado no poste"),
  "rua.meioDaRua": lg([109.5, 0.02, 1.0], [109.5, 1.5, 6], "no meio da rua"),
  "rua.portaPredio": lg([110.75, 0.12, 5.45], [110.75, 1.5, -4], "calçada da frente, na porta do prédio da sala"),
  "rua.padaria": lg([95.2, 0.12, -3.05], [95.2, 1.5, 4], "balcão da padaria"),
  "rua.acai": lg([97.6, 0.12, -3.05], [97.6, 1.5, 4], "balcão do açaí"),
  "rua.barbearia": lg([100.2, 0.12, -3.05], [100.2, 1.5, 4], "porta da barbearia"),
  "rua.costura": lg([103.4, 0.12, -3.05], [103.4, 1.5, 4], "balcão da costura"),
  // lan house
  "lan.porta": lg([107.1, 0, -4.9], [107.1, 1.5, -12], "lan, logo depois da porta"),
  "lan.bancada": lg([106.3, 0, -11.15], [106.3, 1.5, -4], "lan, atrás da bancada de robótica"),
  "lan.frenteBancada": lg([106.3, 0, -9.55], [106.3, 1.5, -12], "lan, de frente para a bancada"),
  "lan.pc1": lg([107.0, 0, -5.3], [108.9, 1.1, -5.3], "lan, no 1º computador"),
  "lan.pc2": lg([107.0, 0, -6.5], [108.9, 1.1, -6.5], "lan, no 2º computador"),
  "lan.pc3": lg([107.0, 0, -7.7], [108.9, 1.1, -7.7], "lan, no 3º computador"),
  "lan.pc4": lg([107.0, 0, -8.9], [108.9, 1.1, -8.9], "lan, no 4º computador"),
  "lan.prints": lg([105.95, 0, -7.0], [105.3, 1.6, -7.0], "lan, olhando a parede de prints"),
  "lan.servidor": lg([108.3, 0, -11.8], [108.3, 1.1, -13], "lan, no servidor"),
  "lan.cofre": lg([107.32, 0, -11.85], [107.32, 0.6, -13], "lan, no cofre"),
  // sala vazia (2º andar do prédio da frente)
  "sala.janela": lg([111.6, FL, 6.7], [111.6, FL + 1.5, -4], "sala, na janela olhando a rua"),
  "sala.porta": lg([110.6, FL, 9.55], [113, FL + 1.5, 9.55], "sala, na porta"),
  "sala.meio": lg([112.0, FL, 8.4], [112.0, FL + 1.5, 10.4], "sala, no meio"),
  "sala.lixeira": lg([113.15, FL, 7.0], [113.45, FL + 0.3, 6.55], "sala, perto da lixeira"),
  // centro
  "centro.calcada": lg([250.0, 0.12, 7.6], [250, 1.5, 0], "calçada da torre do vereador"),
  "escritorio.vereador": lg([249.6, OY, -1.25], [249.6, OY + 1.5, 2.5], "escritório, atrás da mesa"),
  "escritorio.chegada": lg([249.2, OY, 0.2], [249.6, OY + 1.5, -1.25], "escritório, de frente para a mesa"),
  "escritorio.chegada2": lg([248.7, OY, 0.45], [249.6, OY + 1.5, -1.25], "escritório, ao lado de quem chega"),
  "escritorio.pontaMesa": lg([250.6, OY, -0.35], [249.6, OY + 1.5, -1.25], "escritório, na ponta da mesa"),
  "escritorio.janela": lg([247.6, OY, 0.6], [100, OY, 0.6], "escritório, no janelão olhando o bairro"),
  "escritorio.porta": lg([251.95, OY, 1.95], [249.6, OY + 1.5, -1.25], "escritório, na porta"),
} satisfies Record<string, Lugar>;
export type LugarId = keyof typeof LUGARES;
export const lugar = (id: LugarId) => LUGARES[id];
/** giro do cartão de papel (turn do PaperPose, -1..1) para o boneco no lugar olhar para `olha`, visto da câmera */
export const turnPara = (id: LugarId, cam: V3) => {
  const L = LUGARES[id];
  const toCam = Math.atan2(cam[0] - L.pos[0], cam[2] - L.pos[2]);
  const toLook = Math.atan2(L.olha[0] - L.pos[0], L.olha[2] - L.pos[2]);
  let d = toLook - toCam; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
  return Math.max(-1, Math.min(1, d / (Math.PI / 2)));
};

// ---------------- CAMERAS: pontos de vista prontos ----------------
export type Cam = { pos: V3; look: V3; fov: number; onde: string };
const cm = (pos: V3, look: V3, fov: number, onde: string): Cam => ({ pos, look, fov, onde });
export const CAMERAS = {
  "bairro.aereo": cm([103, 34, 16], [107, 0, -3], 50, "o bairro visto do alto"),
  "rua.geral": cm([103.5, 1.6, 4.0], [108.5, 1.4, -3.6], 50, "a rua, da calçada da frente: lan e casa do Ivou"),
  "rua.portaLan": cm([107.1, 1.5, 0.8], [107.1, 1.25, -4.0], 45, "a porta da lan house"),
  "rua.daSala": cm([111.75, FL + 1.55, 6.5], [111.8, 1.55, -4.0], 34, "da janela da sala, a janela do Ivou (o ponto de vista do espião)"),
  "rua.lojas": cm([101.5, 1.6, 3.2], [97.5, 1.4, -3.8], 48, "as lojas do bairro"),
  "lan.geral": cm([108.0, 1.8, -4.7], [106.4, 0.9, -10.6], 62, "a lan inteira, vista da porta"),
  "lan.bancada": cm([106.3, 1.45, -8.9], [106.3, 1.1, -11.0], 45, "a bancada de robótica"),
  "lan.servidor": cm([107.4, 1.45, -10.5], [108.3, 1.05, -12.8], 45, "o servidor e o cofre"),
  "lan.prints": cm([107.6, 1.6, -6.2], [105.3, 1.6, -7.2], 50, "a parede de prints"),
  "sala.geral": cm([113.4, FL + 1.6, 10.1], [111.6, FL + 0.9, 6.6], 58, "a sala vazia, vista da porta do fundo"),
  "sala.janela": cm([113.2, FL + 1.5, 8.2], [112.0, FL + 1.2, 6.2], 46, "a janela da sala"),
  "centro.aereo": cm([215, 45, 30], [250, 30, 0], 50, "o centro e a torre do vereador"),
  "escritorio.geral": cm([252.7, OY + 1.6, 1.9], [249.2, OY + 0.9, -1.0], 64, "o escritório inteiro"),
  "escritorio.mesa": cm([250.9, OY + 1.55, 1.3], [249.6, OY + 1.2, -1.0], 48, "a mesa do vereador"),
  "escritorio.janela": cm([248.0, OY + 1.6, -0.6], [100, 2, 0], 40, "do janelão, o bairro lá longe"),
} satisfies Record<string, Cam>;
export type CamId = keyof typeof CAMERAS;

/** passagens: pontos por onde a câmera atravessa portas e janelas sem bater em nada */
export const PASSAGENS = {
  portaLanFora: [107.7, 1.3, -3.0] as V3,
  portaLanDentro: [107.7, 1.3, -4.8] as V3,
  janelaSalaFora: [111.75, FL + 1.55, 5.2] as V3,
  janelaSalaDentro: [111.75, FL + 1.55, 6.8] as V3,
  janelaoFora: [244.0, OY + 1.6, -0.6] as V3,
  janelaoDentro: [248.0, OY + 1.6, -0.6] as V3,
};

// ---------------- câmera em movimento ----------------
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
export const glide = (k: number) => { const c = Math.max(0, Math.min(1, k)); return c * c * (3 - 2 * c); };
const cr = (p0: number, p1: number, p2: number, p3: number, t: number) =>
  0.5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t * t + (-p0 + 3 * p1 - 3 * p2 + p3) * t * t * t);
/** curva por 4 pontos com o "embalo" limitado ao tamanho do trecho: um trecho longo antes de um curto não faz a câmera passar do ponto */
const cr3 = (a: V3, b: V3, c: V3, d: V3, t: number): V3 => {
  const len = Math.hypot(c[0] - b[0], c[1] - b[1], c[2] - b[2]);
  const tan = (p: V3, q: V3): V3 => { const v: V3 = [(q[0] - p[0]) / 2, (q[1] - p[1]) / 2, (q[2] - p[2]) / 2]; const n = Math.hypot(...v); const k = n > len ? len / n : 1; return [v[0] * k, v[1] * k, v[2] * k]; };
  const m1 = tan(a, c), m2 = tan(b, d), t2 = t * t, t3 = t2 * t;
  const h00 = 2 * t3 - 3 * t2 + 1, h10 = t3 - 2 * t2 + t, h01 = -2 * t3 + 3 * t2, h11 = t3 - t2;
  return [0, 1, 2].map((i) => h00 * b[i] + h10 * m1[i] + h01 * c[i] + h11 * m2[i]) as V3;
};
void cr;
export type Ponto = { t: number; pos: V3; look: V3; fov?: number };
/** de uma câmera com nome (ou um ponto solto) a um Ponto no tempo t (segundos) */
export const em = (t: number, c: CamId | Omit<Ponto, "t">): Ponto => typeof c === "string" ? { t, ...CAMERAS[c] } : { t, ...c };
/** caminho suave (Catmull-Rom) por vários pontos: a câmera passa por todos, sem parar, e acelera/freia nas pontas */
export const caminho = (pts: Ponto[], t: number) => {
  let i = 0;
  while (i < pts.length - 2 && t > pts[i + 1].t) i++;
  const a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[Math.min(pts.length - 1, i + 1)], d = pts[Math.min(pts.length - 1, i + 2)];
  const raw = c.t > b.t ? Math.max(0, Math.min(1, (t - b.t) / (c.t - b.t))) : 1;
  const k = i === 0 ? glide(raw) * 0.5 + raw * 0.5 : i === pts.length - 2 ? glide(raw) * 0.5 + raw * 0.5 : raw;
  // o olhar vira DIREÇÃO (10 m à frente) antes da curva: um ponto de olhar muito longe não entorta o voo dos vizinhos
  const dir = (q: Ponto): V3 => { const v: V3 = [q.look[0] - q.pos[0], q.look[1] - q.pos[1], q.look[2] - q.pos[2]]; const n = Math.hypot(...v) || 1; return [v[0] / n * 10, v[1] / n * 10, v[2] / n * 10]; };
  const pos = cr3(a.pos, b.pos, c.pos, d.pos, k), dv = cr3(dir(a), dir(b), dir(c), dir(d), k);
  return { pos, look: [pos[0] + dv[0], pos[1] + dv[1], pos[2] + dv[2]] as V3, fov: lerp(b.fov ?? 50, c.fov ?? 50, k) };
};

/** em que pedaço do mundo um ponto está (para escolher a luz) */
export type Regiao = "rua" | "lan" | "sala" | "escritorio" | "palco";
export const regiao = (p: V3): Regiao => {
  if (p[0] > PALCO_X - 50) return "palco";
  if (p[0] > LAN.x0 && p[0] < LAN.x1 && p[2] > LAN.z0 && p[2] < LAN.z1 + 0.05 && p[1] < LAN.h) return "lan";
  if (p[0] > SALA.x0 && p[0] < SALA.x1 && p[2] > SALA.z0 - 0.1 && p[2] < SALA.z1 && p[1] > FL && p[1] < SALA.ceil) return "sala";
  if (p[0] > OFFICE.x0 && p[0] < OFFICE.x1 && p[2] > OFFICE.z0 && p[2] < OFFICE.z1 && p[1] > OY && p[1] < OY + OFFICE.h) return "escritorio";
  return "rua";
};
