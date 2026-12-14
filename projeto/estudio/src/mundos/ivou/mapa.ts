// MAPA DO MUNDO DO IVOU: um lugar só, ligado, em metros reais (y = altura). Vale para todas as partes a partir da 6.
// O BAIRRO fica em x 60..140: a rua corre ao longo de x (asfalto de z -2,2 a 4,2).
//   - fileira de trás (fachadas em z = -4): padaria, açaí, barbearia, costura, LAN HOUSE e a casa do Ivou;
//   - fileira da frente (fachadas em z = 6): o prédio com a SALA vazia no 2º andar (de onde tiraram a foto da janela).
// Atrás e na frente há mais ruas (a Rua de Trás em z -24,8 e a Rua de Cima em z 22,8), cortadas por duas travessas
// (x 83,2 e x 127,2); depois delas, o morro com casinhas dos dois lados. Na esquina leste: a praça e o campinho.
// A CASA DO IVOU tem quarto, corredor e sala/cozinha por dentro, e o ESCONDERIJO no porão (alçapão debaixo do tapete do quarto).
// Ao lado, a casa da DONA CIDA (a fofoqueira do bairro), com a cadeira dela na calçada.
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
export const HOUSE = { x0: 109.3, x1: 114.2, win: 111.8, z0: -11.0, h: 2.9 };   // casa do Ivou (janela do quarto no térreo)
/** a janela do quarto (vão de verdade, a câmera passa por ela) e a porta da rua */
export const WIN_Q = { x0: 111.12, x1: 112.48, y0: 0.94, y1: 2.16 };
export const PORTA_CASA = { x0: 109.6, x1: 110.5, h: 2.1 };
/** cômodos por dentro: o quarto (frente, à direita), o corredor (frente, à esquerda) e a sala/cozinha (fundo) */
export const QUARTO = { x0: 110.85, x1: 114.05, z0: -7.3, z1: -4.15, h: 2.9 };
export const CORREDOR = { x0: 109.45, x1: 110.75, z0: -7.3, z1: -4.15 };
export const SALA_CASA = { x0: 109.45, x1: 114.05, z0: -10.85, z1: -7.4 };
/** alçapão no chão do quarto (debaixo do tapete) e o esconderijo no porão */
export const ALCAPAO = { x0: 111.55, x1: 112.25, z0: -5.95, z1: -5.25 };
export const ESCONDERIJO = { x0: 109.45, x1: 114.05, z0: -10.85, z1: -4.3, y0: -2.6, y1: -0.12 };
/** casa da Dona Cida: recuo com muro e grade, alpendre, a cadeira dela na calçada */
export const CIDA = { x0: 114.4, x1: 119.2, fachada: -5.6, portao: [115.0, 116.0] as [number, number], win: 117.8 };
export const CADEIRA_CIDA: V3 = [116.75, 0.12, -3.35];
/** as outras ruas do bairro (asfalto) */
export const TRAVESSAS = [{ x0: 80.2, x1: 86.2, nome: "TRAVESSA DO MORRO" }, { x0: 124.2, x1: 130.2, nome: "RUA SÃO JORGE" }];
export const RUA_TRAS = { z0: -27.8, z1: -21.8, nome: "RUA DE TRÁS" };
export const RUA_CIMA = { z0: 19.8, z1: 25.8, nome: "RUA DE CIMA" };
export const RUA_NOME = "RUA DA ESPERANÇA";
/** quadras: [x0, x1] entre as travessas (as casas preenchem cada uma) */
export const QUADRAS: [number, number][] = [[40, 78.4], [88, 122.4], [132, 150]];
export const PRACA = { x0: 132, x1: 150, z0: 6, z1: 18 };
export const CAMPINHO = { x0: 132, x1: 150, z0: -20, z1: -4 };
export const PONTO_ONIBUS: V3 = [141, 0.12, 5.0];

// ---------------- ARREDORES: as vias que saem do bairro (cada uma é uma linha [x, z] no chão) ----------------
// A Rua da Esperança não acaba no bairro: a oeste vira a ESTRADA DA SERRA, que passa no vão entre os morros e chega na
// VILA SÃO PEDRO (o bairro vizinho, com a igreja); a leste passa pela avenida e pelo centro e segue para a RODOVIA.
// A Travessa do Morro sobe o morro de trás como LADEIRA (com casas dos dois lados); a Rua São Jorge vira ESCADARIA no
// morro da frente. Na avenida, a Rua do Comércio e a Rua das Flores cortam as quadras, e a Rua de Trás e a de Cima continuam.
/** tipo: como a via é feita; pronta: já existe no bairro (feita à mão), só conta para não pôr casa em cima;
 *  meia: meia largura da pista; calc: largura da calçada; plano/queda: quanto o morro é aplainado em volta (m);
 *  zero: a via fica no nível 0 (a estrada corta o morro); casas: pôr casas dos dois lados (seed) */
export type Via = {
  nome: string; pts: [number, number][]; meia: number; tipo: "asfalto" | "concreto" | "escada";
  calc?: number; plano?: number; queda?: number; zero?: boolean; pronta?: boolean; casas?: number; det?: number; suave?: boolean;
};
/** a Vila São Pedro (bairro vizinho): grade girada, centro em (cx, cz), eixo principal no ângulo ang */
export const VILA = { cx: -245, cz: 0, ang: 0.25, u: 92, ruas: [-26, 0, 26], cruzes: [-66, -22, 22, 66], v: 40, nome: "VILA SÃO PEDRO" };
export const vilaPt = (u: number, v: number): [number, number] => {
  const c = Math.cos(VILA.ang), s = Math.sin(VILA.ang);
  return [VILA.cx + u * c - v * s, VILA.cz + u * s + v * c];
};
/** a igreja e a praça da vila ocupam a quadra entre as cruzes -22 e 22, acima da rua principal */
export const IGREJA = { u0: -18, u1: 18, v0: 4.5, v1: 21.5 };
const viasVila = (): Via[] => {
  const out: Via[] = [];
  VILA.ruas.forEach((v, i) => out.push({ nome: i === 1 ? "RUA PRINCIPAL" : i === 0 ? "RUA DO CRUZEIRO" : "RUA DA MATRIZ", pts: [vilaPt(-VILA.u, v), vilaPt(VILA.u, v)], meia: i === 1 ? 3.4 : 3, tipo: "asfalto", plano: 9, queda: 16, casas: 700 + i, det: 0.6 }));
  VILA.cruzes.forEach((u, i) => out.push({ nome: ["RUA SÃO JOÃO", "RUA DAS PALMEIRAS", "RUA DA ESCOLA", "RUA DO SOL"][i], pts: [vilaPt(u, -VILA.v), vilaPt(u, VILA.v)], meia: 2.8, tipo: "asfalto", plano: 9, queda: 16, casas: 720 + i, det: 0.6 }));
  return out;
};
const E0 = vilaPt(VILA.u, 0);
export const ESTRADA: Via = { nome: "ESTRADA DA SERRA", pts: [[41, 1], [12, 1], [-25, 1.5], [-62, 4], [-100, 8], [-130, 13], [E0[0] + 4, E0[1] + 1]], meia: 3.4, tipo: "asfalto", calc: 0.8, plano: 12, queda: 38, zero: true, suave: true };
export const LADEIRA: Via = { nome: "LADEIRA DO MORRO", pts: [[83.2, -35], [83.2, -45], [91, -54], [110, -59], [132, -63], [147, -71], [141, -80], [118, -85], [95, -89], [80, -97], [87, -107], [110, -112], [136, -115]], meia: 2.7, tipo: "concreto", calc: 1.0, plano: 4.5, queda: 8, casas: 600, det: 0.7, suave: true };
export const ESCADARIA: Via = { nome: "ESCADARIA SÃO JORGE", pts: [[127.2, 33.6], [127.2, 50], [125.4, 62], [127.6, 76], [127.6, 86]], meia: 1.25, tipo: "escada", calc: 0.25, plano: 2.2, queda: 6, casas: 640, det: 0.7, suave: true };
export const RODOVIA: Via = { nome: "RODOVIA", pts: [[318, 1], [560, 1]], meia: 3.2, tipo: "asfalto", calc: 1.8 };
export const VIAS: Via[] = [
  // as que já existem (feitas à mão em bairro.ts)
  { nome: "RUA DA ESPERANÇA", pts: [[40, 1], [320, 1]], meia: 3.2, tipo: "asfalto", calc: 1.8, pronta: true },
  ...TRAVESSAS.map((t): Via => ({ nome: t.nome, pts: [[(t.x0 + t.x1) / 2, -36], [(t.x0 + t.x1) / 2, 34]], meia: 3, tipo: "asfalto", calc: 1.8, pronta: true })),
  { nome: RUA_TRAS.nome, pts: [[40, -24.8], [150, -24.8]], meia: 3, tipo: "asfalto", calc: 1.8, pronta: true },
  { nome: RUA_CIMA.nome, pts: [[40, 22.8], [150, 22.8]], meia: 3, tipo: "asfalto", calc: 1.8, pronta: true },
  // as novas
  ESTRADA, LADEIRA, ESCADARIA, RODOVIA,
  { nome: RUA_TRAS.nome, pts: [[150, -24.8], [237, -24.8]], meia: 3, tipo: "asfalto", calc: 1.8, casas: 660 },
  { nome: RUA_CIMA.nome, pts: [[150, 22.8], [237, 22.8]], meia: 3, tipo: "asfalto", calc: 1.8, casas: 670 },
  { nome: "RUA DO COMÉRCIO", pts: [[172, -34], [172, 34]], meia: 3, tipo: "asfalto", calc: 1.8, casas: 680 },
  { nome: "RUA DAS FLORES", pts: [[204, -34], [204, 34]], meia: 3, tipo: "asfalto", calc: 1.8, casas: 690 },
  ...viasVila(),
];
/** onde não se põe casa sorteada: praça, campinho, centro, posto, igreja ([x0, z0, x1, z1] no mundo) */
export const RESERVAS: [number, number, number, number][] = [[132, -20, 150, -4], [132, 6, 150, 18], [236, -40, 312, 40], [4, -18, 30, -4.2]];
/** o posto de gasolina na saída para a serra (lado de trás da estrada) */
export const POSTO = { x0: 6, x1: 28, z0: -14, z1: -4.6 };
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
  "posto.galpao": lg([12.6, 0.02, -12.6], [12.6, 1.6, -9], "na frente da parede empoeirada do galpão do posto (parte 6 em diante)"),
  "nara.porta": lg([107.2, 0.12, -20.9], [107.0, 1.5, -24], "na porta da casa da Nara (parte 6 em diante)"),
  "rua.padaria": lg([95.2, 0.12, -3.05], [95.2, 1.5, 4], "balcão da padaria"),
  "rua.acai": lg([97.6, 0.12, -3.05], [97.6, 1.5, 4], "balcão do açaí"),
  "rua.barbearia": lg([100.2, 0.12, -3.05], [100.2, 1.5, 4], "porta da barbearia"),
  "rua.costura": lg([103.4, 0.12, -3.05], [103.4, 1.5, 4], "balcão da costura"),
  "rua.bar": lg([90.6, 0.12, -3.0], [90.6, 1.5, 4], "calçada, na porta do Bar do Zé"),
  "rua.esquina": lg([123.2, 0.12, -3.3], [110, 1.5, -3.3], "esquina da Rua São Jorge"),
  "rua.ruaDeTras": lg([107.0, 0.12, -20.9], [107.0, 1.5, -30], "calçada da Rua de Trás"),
  "rua.pontoOnibus": lg([141.0, 0.12, 5.0], [141.0, 1.5, -4], "no ponto de ônibus"),
  "praca.banco": lg([140.5, 0.1, 12.0], [140.5, 1.5, 6], "praça, no banco"),
  "campinho.meio": lg([141.0, 0.05, -12.0], [146, 1.5, -12.0], "no campinho de terra"),
  // casa do Ivou
  "casa.porta": lg([110.05, 0.12, -3.4], [110.05, 1.5, 4], "calçada, na porta da casa do Ivou"),
  "casa.quarto": lg([112.6, 0.003, -5.0], [112.6, 1.5, -7.3], "quarto do Ivou, no meio"),
  "casa.mesa": lg([111.9, 0.003, -6.35], [111.9, 1.1, -7.3], "quarto do Ivou, no computador"),
  "casa.janela": lg([111.8, 0.003, -4.6], [111.8, 1.5, 4], "quarto do Ivou, na janela olhando a rua"),
  "casa.alcapao": lg([112.75, 0.003, -5.6], [111.9, 0.2, -5.6], "quarto do Ivou, ao lado do alçapão"),
  "casa.corredor": lg([110.1, 0.003, -5.5], [110.1, 1.5, -4], "corredor da casa do Ivou"),
  "casa.sala": lg([111.8, 0.003, -8.6], [111.8, 1.5, -10.8], "sala da casa do Ivou"),
  "casa.cozinha": lg([113.0, 0.003, -10.0], [113.0, 1.5, -10.85], "cozinha da casa do Ivou, no fogão"),
  // esconderijo (porão)
  "esconderijo.telas": lg([111.8, -2.6, -9.75], [111.8, -1.3, -10.85], "esconderijo, na parede de telas"),
  "esconderijo.mapa": lg([110.35, -2.6, -7.6], [109.45, -1.3, -7.6], "esconderijo, no mapa do bairro"),
  "esconderijo.servidor": lg([113.2, -2.6, -9.0], [114.05, -1.5, -9.0], "esconderijo, no servidor"),
  "esconderijo.escada": lg([111.9, -2.6, -7.0], [111.9, -1.5, -10.8], "esconderijo, no pé da escada"),
  "esconderijo.quadro": lg([110.5, -2.6, -5.3], [110.5, -1.4, -4.3], "esconderijo, no quadro branco"),
  // casa da Dona Cida
  "cida.cadeira": lg(CADEIRA_CIDA, [116.75, 1.2, 4], "na cadeira da Dona Cida, na calçada"),
  "cida.portao": lg([115.5, 0.14, -4.6], [115.5, 1.5, 4], "no portão da Dona Cida"),
  "cida.janela": lg([117.8, 0.14, -5.05], [117.8, 1.5, 4], "na janela da Dona Cida (do lado de fora, no quintal)"),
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
/** ponto no sistema da vila (u ao longo da rua principal, v para o lado da igreja) */
const vp = (u: number, y: number, v: number): V3 => { const [x, z] = vilaPt(u, v); return [x, y, z]; };
export const CAMERAS = {
  "bairro.aereo": cm([103, 34, 16], [107, 0, -3], 50, "o bairro visto do alto"),
  "rua.geral": cm([103.5, 1.6, 4.0], [108.5, 1.4, -3.6], 50, "a rua, da calçada da frente: lan e casa do Ivou"),
  "rua.portaLan": cm([107.1, 1.5, 0.8], [107.1, 1.25, -4.0], 45, "a porta da lan house"),
  "rua.daSala": cm([111.75, FL + 1.55, 6.5], [111.8, 1.55, -4.0], 34, "da janela da sala, a janela do Ivou (o ponto de vista do espião)"),
  "rua.lojas": cm([101.5, 1.6, 3.2], [97.5, 1.4, -3.8], 48, "as lojas do bairro"),
  "bairro.aereoAlto": cm([92, 62, 52], [108, 0, -12], 50, "o bairro inteiro, bem do alto, com o morro atrás"),
  "bairro.esquina": cm([128.4, 1.7, 8.5], [113, 2.2, -3.5], 55, "da esquina leste: a casa da Dona Cida, a do Ivou e a lan"),
  "bairro.ruaDeTras": cm([100, 1.7, -24.5], [116, 2.0, -21], 55, "a Rua de Trás"),
  "bairro.morro": cm([107, 14, -24.8], [110, 19, -90], 55, "o morro atrás do bairro"),
  "bairro.praca": cm([137.6, 1.8, 3.6], [142, 1.0, 14], 62, "a praça e o ponto de ônibus"),
  "casa.fachada": cm([113.4, 1.6, 3.6], [113.2, 2.7, -4.5], 64, "a casa do Ivou e a da Dona Cida, da calçada da frente"),
  "casa.quarto": cm([113.75, 1.65, -4.45], [111.3, 0.85, -6.9], 70, "o quarto do Ivou inteiro"),
  "casa.mesa": cm([112.9, 1.45, -5.3], [111.8, 0.95, -7.2], 52, "a mesa do computador do Ivou"),
  "casa.daJanela": cm([111.8, 1.5, -6.7], [111.8, 1.3, 2], 56, "de dentro do quarto, a janela e a rua"),
  "casa.sala": cm([113.75, 1.6, -7.7], [110.6, 0.9, -10.5], 66, "a sala e a cozinha da casa do Ivou"),
  "esconderijo.geral": cm([113.75, -0.75, -4.7], [111.3, -1.9, -10.2], 70, "o esconderijo inteiro, do pé da escada"),
  "esconderijo.telas": cm([111.8, -1.15, -8.0], [111.8, -1.35, -10.85], 56, "a parede de telas do esconderijo"),
  "esconderijo.mapa": cm([112.7, -1.15, -7.4], [109.45, -1.35, -7.7], 56, "o mapa do bairro no esconderijo"),
  "cida.fachada": cm([116.6, 1.6, 3.4], [116.8, 2.0, -5.2], 60, "a casa da Dona Cida"),
  "cida.daCadeira": cm([116.6, 1.15, -2.45], [111.8, 1.5, -4.2], 45, "da cadeira da Dona Cida, a janela do Ivou (a fofoca)"),
  "lan.geral": cm([108.0, 1.8, -4.7], [106.4, 0.9, -10.6], 62, "a lan inteira, vista da porta"),
  "lan.bancada": cm([106.3, 1.45, -8.9], [106.3, 1.1, -11.0], 45, "a bancada de robótica"),
  "lan.servidor": cm([107.4, 1.45, -10.5], [108.3, 1.05, -12.8], 45, "o servidor e o cofre"),
  "lan.prints": cm([107.6, 1.6, -6.2], [105.3, 1.6, -7.2], 50, "a parede de prints"),
  "sala.geral": cm([113.4, FL + 1.6, 10.1], [111.6, FL + 0.9, 6.6], 58, "a sala vazia, vista da porta do fundo"),
  "sala.janela": cm([113.2, FL + 1.5, 8.2], [112.0, FL + 1.2, 6.2], 46, "a janela da sala"),
  "centro.aereo": cm([215, 45, 30], [250, 30, 0], 50, "o centro e a torre do vereador"),
  // arredores
  "bairro.estrada": cm([62, 24, 20], [-60, 4, 2], 55, "do alto: a Rua da Esperança vira a Estrada da Serra e passa no vão do morro"),
  "estrada.posto": cm([42, 9, 18], [16, 0.5, -9], 55, "a saída para a serra: o posto e a borracharia"),
  "estrada.corte": cm([-20, 2.2, -1.2], [-110, 4, 8], 50, "a estrada no corte do morro, indo para a Vila São Pedro"),
  "bairro.ladeira": cm([150, 42, -36], [106, 12, -86], 55, "a Ladeira do Morro, com casas dos dois lados, vista do alto"),
  "bairro.escadaria": cm([127.2, 1.9, 29.5], [126.8, 9, 72], 60, "a Escadaria São Jorge, vista de baixo"),
  "avenida.ruaComercio": cm([172.2, 1.7, -31], [172, 3, 10], 55, "a Rua do Comércio, cortando a avenida"),
  "rodovia": cm([328, 3.5, 7], [520, 2, -4], 55, "a rodovia saindo da cidade, com os galpões"),
  "vila.aereo": cm([-150, 62, 80], [-245, 0, 0], 55, "a Vila São Pedro, o bairro vizinho, do alto"),
  "vila.igreja": cm(vp(26, 5.5, -2.5), vp(0, 7, 13), 62, "a igreja matriz da Vila São Pedro, da rua principal"),
  "vila.rua": cm(vp(70, 1.7, -1.8), vp(-20, 2.5, 1.5), 55, "a rua principal da Vila São Pedro"),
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
  portaCasaFora: [110.05, 1.4, -3.0] as V3,
  portaCasaDentro: [110.1, 1.4, -4.9] as V3,
  janelaQuartoFora: [111.8, 1.55, -3.0] as V3,
  janelaQuartoDentro: [111.8, 1.55, -4.9] as V3,
  alcapaoCima: [111.9, 1.1, -5.6] as V3,
  alcapaoBaixo: [111.9, -1.2, -5.6] as V3,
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
export type Regiao = "rua" | "lan" | "sala" | "escritorio" | "palco" | "casa" | "esconderijo";
export const regiao = (p: V3): Regiao => {
  if (p[0] > PALCO_X - 50) return "palco";
  if (p[0] > HOUSE.x0 + 0.15 && p[0] < HOUSE.x1 - 0.15 && p[2] > HOUSE.z0 + 0.15 && p[2] < -4.12) {
    if (p[1] < -0.05) return "esconderijo";
    if (p[1] < HOUSE.h) return "casa";
  }
  if (p[0] > LAN.x0 && p[0] < LAN.x1 && p[2] > LAN.z0 && p[2] < LAN.z1 + 0.05 && p[1] < LAN.h) return "lan";
  if (p[0] > SALA.x0 && p[0] < SALA.x1 && p[2] > SALA.z0 - 0.1 && p[2] < SALA.z1 && p[1] > FL && p[1] < SALA.ceil) return "sala";
  if (p[0] > OFFICE.x0 && p[0] < OFFICE.x1 && p[2] > OFFICE.z0 && p[2] < OFFICE.z1 && p[1] > OY && p[1] < OY + OFFICE.h) return "escritorio";
  return "rua";
};
