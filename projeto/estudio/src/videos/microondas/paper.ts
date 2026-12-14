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
import { P2, rad, clamp, lerp, add, piece, rim, line, usarMaterial, Material, ehQuente, escureceQuente } from "../../bonecos/papel";
import { Rosto, NomeExpressao, resolveRosto, desenhaRosto } from "../../bonecos/rosto";
import {
  CabeloNovo, cabeloNuca, cabeloVolume, cabeloFrente, brilhoCareca, Barba, barbaAtras, bigode, DetalhesPele, detalhesPele,
  Chapeu, chapeu, Oculos, oculos, Brinco, brinco, fone, OURO,
} from "../../bonecos/aparencia";
import { Objeto, objetoNaMao, luzTela } from "../../bonecos/objetos";
import type { Corpo as Anatomia } from "../../bonecos/corpo25";
import { Corpo2D, SEGURA, Tronco2D, braco2d, bracoNatural, camadaNatural, comAnatomia, bustoDe, corpinho, punhoPara, repouso, perna2d, pescoco2d, pontaMao2d, silhueta2d, tronco2d } from "../../bonecos/corpo2d";
import { cabelo3d, cabeloPreso, giroCabeca } from "../../bonecos/cabelo3d";
import { casca } from "../../bonecos/papel25";
import { Estilo, GeoEstilo, ajustaCorpo, ajustaFace, chapeuEstilo, fiosEstilo, mangaEstilo, moldaRosto, narizEstilo, orelha, papada, rostoEstilo, roupaEstilo, saiaEstilo, sobreBracos } from "../../bonecos/estilos";
import { testeira } from "../../bonecos/testeira";
import { PEGADAS, desenhaObjeto, ladoMao, noObjeto, ondeFica } from "../../bonecos/pegadas";
import { AlvoMao, Braco3, CorpoGeo, Juntas, bracoAnat, camadasBraco } from "../../bonecos/anatomia";

export type PExpr = "neutral" | "smile" | "grin" | "laugh" | "surprise" | "shock" | "angry" | "sad" | "worried" | "nervous" | "smug" | "effort";
export type HairStyle = "curto" | "cachos" | "coque" | "espetado" | "careca" | CabeloNovo;
export type Corpo = "padrao" | "magro" | "robusto" | "alto" | "baixo" | "gordo" | "musculoso" | "gestante";
export type Idade = "crianca" | "pre" | "adolescente" | "adulto" | "idoso";
export type Estampa = "listras" | "xadrez" | "floral" | "poa" | "chita" | "camuflado" | "degrade";
export type Calcado = "tenis" | "chinelo" | "sapato" | "botina" | "sandalia" | "descalco" | "tenisMola";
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
  // ---- biblioteca de aparências (src/bonecos): tudo opcional ----
  /** tipo de corpo e idade (proporções pela contagem de cabeças, relatório) */
  corpo?: Corpo; idade?: Idade;
  /** segunda cor do cabelo (miçangas, elástico) e mechas pintadas */
  hair2?: string; mechas?: string;
  barba?: Barba; barbaCor?: string;
  sobrancelha?: "grossa" | "fina" | "unida" | "grisalha";
  /** cor do rubor e do lábio (use os da paleta PELES) */
  blushCol?: string; lip?: string;
  pele?: DetalhesPele;
  chapeu?: Chapeu; chapeuCor?: string; chapeuCor2?: string;
  oculos?: Oculos; oculosCor?: string;
  brinco?: Brinco; fone?: string;
  /** estampa da camiseta (cor2 = segunda cor) e camisa de time (escudo genérico, sem marca) */
  estampa?: Estampa; shirt2?: string; time?: boolean;
  moletom?: boolean; vestido?: boolean; avental?: string; jaleco?: boolean; colete?: string;
  mochila?: string; mochilaTermica?: string; pochete?: string; corrente?: boolean; cracha?: string;
  relogio?: string; tatuagem?: boolean; bengala?: boolean;
  /** capuz do moletom levantado na cabeça (cor: jacket ou shirt) */
  capuz?: boolean;
  calcado?: Calcado;
  /** tronco nu */
  semCamisa?: boolean;
  material?: Material;
  /** anatomia de anime (bonecos/corpo2d.ts): membros numa forma só, mãos com dedos, músculo e sombra seca. Sem ela, o boneco de antes */
  anat?: Anatomia;
  /** mulher (só na anatomia nova): rosto com cílios, sobrancelha fina e lábio; "adulta" também tem busto. Adolescente = "jovem" */
  mulher?: "adulta" | "jovem"; labio?: string;
  /** corpo, rosto, desleixo, roupa do mundo, chapéu e adornos (bonecos/estilos.ts; só na anatomia nova) */
  estilo?: Estilo;
  /** faixa na testa (bonecos/testeira.ts) e comprimento da saia em coxas (0,62 = acima do joelho; 1,25 = no meio da canela) */
  faixa?: string; saiaLonga?: number;
  /** cachos cheios até o ombro (só na anatomia nova) */
  cabeloCheio?: boolean;
};
export const RAPAZ_P: PaperLook = { skin: "#e8a878", hair: "#2a201a", hairStyle: "curto", shirt: "#f4f1ea", jacket: "#3f6fb5", pants: "#3b4a66", shoes: "#f4f1ea", sole: "#c9c3b8", print: "@Rickidiculo" };
export const MENINA_P: PaperLook = { mulher: "jovem", skin: "#a8673f", hair: "#2b1a12", hairStyle: "cachos", shirt: "#e9c46a", pants: "#3b4a66", shorts: true, shoes: "#e2453c", sole: "#f4f1ea", print: "@Rickidiculo", blush: true };
export const MENINO_P: PaperLook = { skin: "#f0c49a", hair: "#c98b3a", hairStyle: "espetado", shirt: "#5e9c5a", pants: "#2f3542", shoes: "#3a3f4a", sole: "#e9e6de" };
export const MOCA_P: PaperLook = { mulher: "adulta", skin: "#cb925e", hair: "#4a2a1c", hairStyle: "coque", shirt: "#c25a7a", pants: "#ece6d8", shoes: "#f4f1ea", sole: "#c9c3b8", blush: true };

export type PaperPose = {
  /** -1 perfil p/ esquerda da tela .. 0 frente .. 1 perfil p/ direita */
  turn?: number;
  /** [ombro, cotovelo] em graus (0 = braço pendurado; 180 = para cima). L = lado esquerdo da TELA. */
  armL?: [number, number]; armR?: [number, number];
  handL?: HandK; handR?: HandK;
  /** só na anatomia nova: não desenha este braço (a cena desenha outro no lugar, ex.: braço de borracha) */
  semBracoL?: boolean; semBracoR?: boolean;
  /** só na anatomia nova: dobra do pulso em graus (-75 = mão em pé com a palma para a frente, de quem empurra) */
  pulsoL?: number; pulsoR?: number;
  /** só na anatomia nova: giro completo. Sem isso, quem está de lado numa conversa fica em 3/4 (dá para ver o corpo e os dois olhos) */
  perfil?: boolean;
  /** só na anatomia nova: a cabeça gira sozinha, somando ao giro do corpo (-0,8 .. 0,8). Os olhos e a cabeça chegam antes do corpo */
  giroCab?: number;
  /** interno: o boneco está de costas (|turn| entre 1 e 2) */
  costas?: boolean;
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
  /** rosto da biblioteca: nome do catálogo (EXPRESSOES) ou parâmetros. Se existir, vale no lugar de `expr`. */
  face?: NomeExpressao | Rosto | Partial<Rosto>;
  faceAmt?: number;
  /** cabeça para cima (+) ou para baixo (-), em graus: mexe o rosto (aceno de "sim") */
  headPitch?: number;
  /** tempo em segundos (anima estrelas, corações, suor, tremor) */
  fase?: number;
  /** balanço do cabelo comprido / rabo (-1..1, use a mola f=2 z=0,3) */
  hairSwing?: number;
  /** objeto em cada mão (use a mão "hold") e a cor dele */
  propL?: Objeto; propR?: Objeto; propCorL?: string; propCorR?: string;
  /** anatomia nova, pegar e colocar (bonecos/pegar.ts monta tudo): a mão leva o centro do objeto até este ponto do desenho (600 x 1000),
   *  com peso Lk/Rk; pega = forma da mão de quem ainda vai pegar; abre = 1 mão aberta .. 0 fechada; solto = objeto fora da mão */
  alvoL?: [number, number]; alvoR?: [number, number]; alvoLk?: number; alvoRk?: number; pegaL?: Objeto; pegaR?: Objeto; abreL?: number; abreR?: number; /** 0..1: quanto a mão já está na forma da pegada */ pegaLk?: number; pegaRk?: number;
  solto?: { tipo: Objeto; C: [number, number]; ang?: number; l?: number; cor?: string };
  /** luz da tela do celular no rosto (0..1) */
  luzTela?: number;
  /** sentado (0 em pé .. 1 sentado): de frente as coxas encurtam; de lado ficam na horizontal. O assento é da cena. */
  sentado?: number;
  /** com sentado: pernas cruzadas (meditação), de frente. Baixe o boneco com `lift` negativo até as pernas tocarem o chão */
  cruzado?: number;
  /** anatomia (src/bonecos/anatomia.ts): braço em 3D projetado pelo giro, camadas por profundidade, joelho para a frente no perfil */
  anat?: boolean;
  /** inclinação para a frente (graus) de [braço, antebraço]; sem ela a biblioteca inclina sozinha o braço que cruzaria o tronco */
  fwdL?: [number, number]; fwdR?: [number, number];
  /** mão vai até um ponto do corpo (IK 3D): { em: "rosto" | "queixo" | "quadril" | ... }, com peso maoLk / maoRk (0..1) */
  maoL?: AlvoMao; maoR?: AlvoMao; maoLk?: number; maoRk?: number;
  /** recebe as juntas do quadro desenhado (para checarAnatomia / centroDeMassa) */
  juntas?: (j: Juntas) => void;
};

const FACE = "#1b1420"; // traços do rosto (o único lugar com linha escura)
const TONGUE = "#e9808a";

// ---- material de papel: agora em src/bonecos/papel.ts (com variantes de material) ----------------------------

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

let AUTO = false;
/** liga a anatomia nova em TODOS os bonecos 2D do vídeo (chame uma vez no componente). Vídeo antigo não chama, e fica como era */
export const usarAnatomia = (v: boolean) => { AUTO = v; };
/** desenha o personagem inteiro (mesma escala do human.ts: 86 % da tela, a partir da sola) */
export const paperHuman = (p: Pen, L0: PaperLook, o: PaperPose = {}) => {
  const L = AUTO && !L0.anat ? comAnatomia(L0) : L0;
  p.g.save(); p.g.translate(300, 975); p.g.scale(PAPER_K, PAPER_K); p.g.translate(-300, -975);
  const pm = usarMaterial(L.material);
  try { if (L.anat && !L.material) drawBody(p, ...vista(L, o)); else drawBody(p, L, o); } finally { p.g.restore(); usarMaterial(pm); }
};

/** anatomia nova: giro do corpo. turn 0 = frente, ±1 = de lado, ±2 = de costas. De costas, os braços trocam de lado na tela */
const troca = <T,>(v: [T, T]): [T, T] => [v[1], v[0]];
const vista = (L: PaperLook, o: PaperPose): [PaperLook, PaperPose] => {
  const t0 = clamp(o.turn ?? 0, -2, 2), cs = Math.abs(t0) > 1, solto = !o.perfil && !o.anat && !o.sentado, t1 = (cs ? Math.sign(t0) * (2 - Math.abs(t0)) : t0) * (solto ? 0.62 : 1);
  if (!cs) return [L, { ...o, turn: t1, costas: false }];
  const j = o.juntas;
  return [{ ...L, shirt: L.jacket ?? L.shirt, print: undefined, tie: undefined, core: undefined, cracha: undefined, corrente: undefined, time: undefined, moletom: undefined, avental: undefined, pochete: undefined, bionic: L.bionic ? (-L.bionic as 1 | -1) : undefined } as PaperLook, {
    ...o, turn: t1, costas: true, armL: o.armR, armR: o.armL, handL: o.handR, handR: o.handL, legL: o.legR, legR: o.legL, fwdL: o.fwdR, fwdR: o.fwdL, maoL: o.maoR, maoR: o.maoL, maoLk: o.maoRk, maoRk: o.maoLk, pulsoL: o.pulsoR, pulsoR: o.pulsoL, alvoL: o.alvoR, alvoR: o.alvoL, alvoLk: o.alvoRk, alvoRk: o.alvoLk, pegaL: o.pegaR, pegaR: o.pegaL, pegaLk: o.pegaRk, pegaRk: o.pegaLk, abreL: o.abreR, abreR: o.abreL, propL: o.propR, propR: o.propL, propCorL: o.propCorR, propCorR: o.propCorL,
    juntas: j && ((q) => j({ ...q, ombro: troca(q.ombro), cotovelo: troca(q.cotovelo), punho: troca(q.punho), quadril: troca(q.quadril), joelho: troca(q.joelho), tornozelo: troca(q.tornozelo), ponta: q.ponta && troca(q.ponta), braco3: q.braco3 && troca(q.braco3) })),
  }];
};

/** proporções por tipo de corpo e idade (multiplicadores sobre o adulto padrão) */
type Prop = { leg: number; torso: number; arm: number; sw: number; ww: number; hw: number; head: number; lw: number; belly: number; preg: boolean; lean: number; knee: number };
export const proporcoes = (L: PaperLook): Prop => {
  const B: Prop = { leg: 1, torso: 1, arm: 1, sw: 1, ww: 1, hw: 1, head: 1, lw: 1, belly: 0, preg: false, lean: 0, knee: 0 };
  const m = (o: Partial<Prop>) => { for (const k of Object.keys(o) as (keyof Prop)[]) { const v = o[k]; if (typeof v === "number") (B[k] as number) = k === "belly" || k === "lean" || k === "knee" ? (B[k] as number) + v : (B[k] as number) * v; else if (typeof v === "boolean") (B[k] as boolean) = v; } };
  switch (L.corpo) {
    case "magro": m({ sw: 0.82, ww: 0.8, hw: 0.85, lw: 0.84 }); break;
    case "robusto": m({ sw: 1.2, ww: 1.25, hw: 1.15, torso: 0.93, lw: 1.18 }); break;
    case "alto": m({ leg: 1.2, torso: 1.06, arm: 1.1 }); break;
    case "baixo": m({ leg: 0.8, torso: 0.95, arm: 0.92 }); break;
    case "gordo": m({ sw: 1.12, ww: 1.45, hw: 1.3, lw: 1.25, belly: 1 }); break;
    case "musculoso": m({ sw: 1.35, ww: 0.95, lw: 1.3 }); break;
    case "gestante": m({ belly: 1, preg: true, lean: -3 }); break;
  }
  switch (L.idade) {
    case "crianca": m({ leg: 0.52, torso: 0.62, arm: 0.62, sw: 0.72, ww: 0.82, hw: 0.8, head: 1.12, lw: 0.78 }); break;
    case "pre": m({ leg: 0.68, torso: 0.74, arm: 0.74, sw: 0.8, ww: 0.86, hw: 0.86, head: 1.05, lw: 0.85 }); break;
    case "adolescente": m({ leg: 0.92, torso: 0.9, arm: 0.93, sw: 0.86, ww: 0.9, lw: 0.86 }); break;
    case "idoso": m({ leg: 0.96, torso: 0.96, lean: 9, knee: 0.12 }); break;
  }
  if (L.estilo && L.anat && !L.material) ajustaCorpo(B, L.estilo);
  return B;
};
export const PAPER_K = 0.86;
const HEAD_R = 74;

const drawBody = (p: Pen, L: PaperLook, o: PaperPose) => {
  const t = clamp(o.turn ?? 0, -1, 1), at = Math.abs(t), light = o.light ?? rad(-125);
  const B = proporcoes(L), lw = B.lw, AN = L.anat && !L.material ? L.anat : null;
  if (AN) { usarMaterial("anime"); B.head *= AN.cabeca ?? 0.94; if (AN.fem) B.sw *= 0.9; }
  const giroO = Math.cos(Math.min(at, 0.84) * Math.PI / 2); // os ombros giram com o corpo; de lado sobra um restinho, para ver que são dois
  // giro da cabeça (corpo + giroCab)
  const cruT = o.costas ? Math.sign(t || 1) * (2 - at) : t, cruC = clamp(cruT + clamp(o.giroCab ?? 0, -0.8, 0.8), -2, 2), cabC = AN && o.giroCab ? Math.abs(cruC) > 1 : !!o.costas, cabT = AN && o.giroCab ? (cabC ? Math.sign(cruC) * (2 - Math.abs(cruC)) : cruC) : t;
  const armL = o.armL ?? [8, -6], armR = o.armR ?? [8, -6];
  const kn = (lg: [number, number]): [number, number] => (B.knee ? [lg[0], clamp(lg[1] + B.knee, 0, 1)] : lg);
  const legL = kn(o.legL ?? [3, 0]), legR = kn(o.legR ?? [3, 0]);
  const breath = Math.sin((o.breathe ?? 0) * Math.PI * 2);
  const cx = 300, sole = 975 + (o.lift ?? 0);
  const THIGH = 190 * B.leg, SHIN = 185 * B.leg, ANK = 30;
  const legLen = (lg: [number, number]) => (THIGH + SHIN) * (1 - 0.22 * lg[1]) * Math.cos(rad(lg[0])) + ANK;
  const sent = clamp(o.sentado ?? 0, 0, 1), frente = t >= 0 ? 1 : -1;
  const coxaY = THIGH * (1 - at) * 0.25 + 4, joelhoSent = sole - ANK - SHIN * 0.96;
  const hipY = lerp(sole - Math.max(legLen(legL), legLen(legR)) - 12, joelhoSent - coxaY - 12, sent);
  const narrow = 1 - 0.5 * at, lean = rad((o.lean ?? 0) + B.lean * (AN ? clamp(t * 1.5, -1, 1) : 1)); // a postura curvada cai para onde a pessoa olha; de frente não entorta para o lado
  const waistY = hipY - 66 * B.torso, shY = hipY - 240 * B.torso + breath * 2, neckY = shY - 34;
  const tx = (y: number) => cx + Math.sin(lean) * (hipY - y) + t * 10;
  const SW = 108 * B.sw * (1 - 0.42 * at), WW = 64 * B.ww * (1 - 0.25 * at), HW = 80 * B.hw * (1 - 0.3 * at);
  const sh = (s: number): P2 => AN ? [tx(shY) + s * (108 * B.sw - 22) * giroO + t * 8, shY + 16] : [tx(shY) + s * (SW - 22) * (1 - 0.75 * at) + t * 8, shY + 16];
  const hipJ = (s: number): P2 => [tx(hipY) + s * 44 * B.hw * narrow, hipY + 12];
  const anat = !!o.anat, frenteA = t >= 0 ? 1 : -1;
  // lado de trás: no modo anat é o físico (virando para a direita, o lado direito da tela vai para trás)
  const cst = !!(AN && o.costas), vira = cst ? -1 : 1, psiR = ((cst ? (t >= 0 ? 2 - t : -2 - t) : t) * Math.PI) / 2, psiB = AN && anat ? (cst ? Math.sign(psiR) * Math.max(Math.abs(psiR), (1.16 * Math.PI) / 2) : clamp(psiR, (-0.84 * Math.PI) / 2, (0.84 * Math.PI) / 2)) : psiR;
  const far = vira * (anat || AN ? (t > 0.15 ? 1 : t < -0.15 ? -1 : 0) : t > 0.15 ? -1 : t < -0.15 ? 1 : 0);
  let CG: CorpoGeo | null = null;
  type GeoB = { S0: P2; E: P2; W: P2; ua: number; fa: number; b3: Braco3 | null };
  const ang2 = (a: P2, b: P2, fb: number) => (Math.hypot(b[0] - a[0], b[1] - a[1]) < 5 ? fb : Math.atan2(b[0] - a[0], b[1] - a[1]));
  const natural = (s: number, S: P2, W: P2, a: [number, number]) => ({
    S, W, s, prop: s < 0 ? o.propL : o.propR, t, costas: cst, longe: far, a: 150 * B.arm, b: 136 * B.arm, cx: tx(W[1]) + t * 8, meia: lerp(WW, SW, clamp((waistY - W[1]) / (waistY - shY), 0, 1)), shY, hipY, cab: [tx(neckY) + t * 8, neckY - 6 - HEAD_R * B.head] as P2, R: HEAD_R * B.head, chao: sole,
    solto: clamp((46 - Math.abs(a[0])) / 24, 0, 1) * clamp((72 - Math.abs(a[1])) / 34, 0, 1),
  });
  const segurando = (n: ReturnType<typeof natural>, s: number): GeoB => {
    const alvo = s < 0 ? o.alvoL : o.alvoR, tipo = n.prop ?? (s < 0 ? o.pegaL : o.pegaR), k = clamp((s < 0 ? o.alvoLk : o.alvoRk) ?? (alvo ? 1 : 0), 0, 1), W0 = repouso(n);
    if (alvo && tipo && k > 0) { const q = punhoPara(tipo, alvo, n); return bracoNatural({ ...n, W: [lerp(W0[0], q[0], k), lerp(W0[1], q[1], k)] }); }
    return bracoNatural({ ...n, W: W0 });
  };
  /** braços que seguram algo do jeito natural dentro de uma pose da biblioteca (modo anat) */
  const solta = [false, false];
  const geoBraco = (s: number, a: [number, number]): GeoB => {
    if (!anat || !CG) {
      const S0 = sh(s), ua = s * rad(a[0]) * (1 - 0.25 * at), E = add(S0, 150 * B.arm, ua), fa = ua + s * rad(a[1]), W = add(E, 136 * B.arm, fa);
      if (AN) {
        return segurando(natural(s, S0, W, a), s);
      }
      return { S0, E, W, ua, fa, b3: null };
    }
    const alvo = s < 0 ? o.maoL : o.maoR, k = (s < 0 ? o.maoLk : o.maoRk) ?? (alvo ? 1 : 0);
    let fwd = s < 0 ? o.fwdL : o.fwdR;
    if (AN && !cst && far && a[1] > -30) { const q = natural(s, [0, 0], [0, 0], a).solto * clamp((at - 0.3) / 0.6, 0, 1) * clamp(1 - Math.abs(fwd?.[0] ?? 0) / 14, 0, 1); if (q > 0) fwd = [(fwd?.[0] ?? 0) + (s === far ? 7 : -6) * q, (fwd?.[1] ?? 0) + (s === far ? 20 : 0) * q]; } // parado de lado: os dois braços se separam
    const b3 = bracoAnat(s * vira, a, fwd, alvo, k, CG);
    const pN = s < 0 ? o.propL : o.propR, aN = s < 0 ? o.alvoL : o.alvoR;
    if (AN && !alvo && (aN || (pN && PEGADAS[pN]?.postura))) { const n = natural(s, b3.S, b3.W, a); if (aN || n.solto > 0.5) { solta[s < 0 ? 0 : 1] = true; return segurando(aN ? n : { ...n, solto: 1 }, s); } }
    const ua = ang2(b3.S, b3.E, s * rad(a[0])), fa = ang2(b3.E, b3.W, ua + s * rad(a[1]));
    return { S0: b3.S, E: b3.E, W: b3.W, ua, fa, b3 };
  };
  const pernas: { H: P2; K: P2; A: P2 }[] = [];
  const dim = (c: string, back: boolean) => (back ? AN && c === L.skin ? mul(c, [0.91, 0.85, 0.83]) : (ehQuente(c) ? escureceQuente(c) : mul(c, [0.8, 0.82, 0.9])) : c);
  const sleeveCol = L.jacket ?? L.shirt;

  /** parte: 0 = braço inteiro, 1 = só braço de cima (+ manga), 2 = só antebraço e mão */
  const drawArm = (s: number, a: [number, number], hk: HandK, G0?: GeoB, parte: 0 | 1 | 2 = 0) => {
    const G = G0 ?? geoBraco(s, a), { S0, E, W, ua, fa } = G;
    const back = s === far, sk = dim(L.skin, back), sl = dim(sleeveCol, back);
    if (AN && (s < 0 ? o.semBracoL : o.semBracoR)) return;
    if (AN) return bracoAn(s, hk, G, back, parte);
    if (L.bionic === s) { if (parte !== 1) bionicArm(p, S0, E, W, ua, fa, hk, s, back, light, o.blades ?? 0); return; }
    const noBraco = (d: number): P2 => (G.b3 ? [S0[0] + ((E[0] - S0[0]) * d) / (150 * B.arm), S0[1] + ((E[1] - S0[1]) * d) / (150 * B.arm)] : add(S0, d, ua));
    if (parte !== 1) {
      if (L.bengala && s === 1) { line(p, [add(W, 20, fa), [W[0] + 14, sole - 4]], 11, "#6b4a2e"); line(p, [add(W, 20, fa), [W[0] + 14, sole - 4]], 3, "#8a6442"); }
      const prop = s < 0 ? o.propL : o.propR;
      hand(p, W, fa, hk, s, sk, light);
      if (prop) objetoNaMao(p, prop, W, fa, s, light, s < 0 ? o.propCorL : o.propCorR, o.fase ?? 0, sk);
      if (L.relogio && s === 1) line(p, [add(add(W, -14, fa), 19 * lw, fa + Math.PI / 2), add(add(W, -14, fa), 19 * lw, fa - Math.PI / 2)], 11, L.relogio);
      if (L.jacket) {
        piece(p, capsule([E, add(W, -8, fa)], [46 * lw, 40 * lw]), sl, light);
        line(p, [add(add(W, -10, fa), 20, fa + Math.PI / 2), add(add(W, -10, fa), 20, fa - Math.PI / 2)], 5, mul(sl, [0.72, 0.72, 0.82])); // punho
      } else {
        piece(p, capsule([E, add(W, -4, fa)], [40 * lw, 34 * lw]), sk, light);
        if (L.tatuagem && s === -1) { const m0 = add(E, 60 * B.arm, fa); line(p, ellP(m0[0], m0[1], 9, 9, 0, 5), 2.2, "#2b3a5e"); line(p, [add(m0, -16, fa), add(m0, 16, fa)], 1.6, "#2b3a5e"); }
      }
    }
    if (parte !== 2) {
      // braço de cima por cima do antebraço (a junta do cotovelo aparece redonda)
      if (L.jacket) piece(p, capsule([S0, E], [54 * lw, 48 * lw]), sl, light);
      else {
        piece(p, capsule([S0, E], [46 * lw, 42 * lw]), sk, light);
        if (!L.tank) { // manga curta: peça por cima do ombro, cobrindo ~45 % do braço
          const manga = capsule([noBraco(-6), noBraco(70 * B.arm)], [60 * lw, 56 * lw]);
          piece(p, manga, sl, light);
          if (L.estampa) p.clip(manga, () => estampa(p, L.estampa!, L.shirt, L.shirt2 ?? "#f8f4ea", S0[1] - 60, S0[1] + 110));
          if (L.time) { const q = noBraco(62 * B.arm); line(p, [add(q, 28 * lw, ua + Math.PI / 2), add(q, 28 * lw, ua - Math.PI / 2)], 6, L.shirt2 ?? "#ffd400"); }
        }
      }
    }
  };
  // ---- anatomia nova (bonecos/corpo2d.ts) ----
  const c2d = (back = false): Corpo2D => ({ p, L, light, lw, psi: psiB, lean, cor: (c) => dim(c, back) });
  const T2: Tronco2D = { hipY, kT: B.torso * 1.037, eixo: (y) => tx(y) + t * 8, sw: B.sw, ww: B.ww, hw: B.hw };
  /** objetos que ficam DENTRO da mão fechada (as armas seguem o desenho próprio) */
  const bracoAn = (s: number, hk: HandK, G: GeoB, back: boolean, parte: 0 | 1 | 2) => {
    const { E, W, ua, fa } = G, ergue = clamp((Math.abs(s < 0 ? armL[0] : armR[0]) - 40) / 110, 0, 1), S: P2 = [G.S0[0] - s * 8 * ergue * (1 - at), G.S0[1] - 14 * ergue], metal = L.bionic === s, sk = metal ? METAL : dim(L.skin, back);
    if (parte !== 1 && L.bengala && s === 1) { line(p, [add(W, 20, fa), [W[0] + 14, sole - 4]], 11, "#6b4a2e"); line(p, [add(W, 20, fa), [W[0] + 14, sole - 4]], 3, "#8a6442"); }
    const prop = s < 0 ? o.propL : o.propR, corP = s < 0 ? o.propCorL : o.propCorR, dentro = prop && SEGURA.includes(prop), fis = s * vira, tipo = (dentro ? prop : undefined) ?? (s < 0 ? o.pegaL : o.pegaR) ?? (segunda && segunda.s === s ? segunda.prop : undefined);
    if (prop && dentro && parte !== 1) { // o objeto vai primeiro e os dedos fecham por cima dele
      const cp = corpinho(natural(s, G.S0, W, s < 0 ? armL : armR)), q = ondeFica(prop, W, fa, cp), x = Math.sin(fa);
      desenhaObjeto(p, prop, q.C, q.ang * (1 - clamp((s < 0 ? o.alvoLk : o.alvoRk) ?? 0, 0, 1)), ladoMao(x, cp), light, { cor: corP, fase: o.fase, at, chao: sole });
    }
    if (L.estilo?.mangaLarga && parte !== 1 && !metal) mangaEstilo(p, L, E, W, dim(L.estilo.manga ?? L.shirt, back), light, lw);
    braco2d(c2d(back), { s: fis, S, E, W, z: G.b3 ? [G.b3.dS, G.b3.dE, G.b3.dW] : undefined, mao: hk, pega: tipo ? PEGADAS[tipo] : undefined, abre: s < 0 ? o.abreL : o.abreR, forca: prop ? 1 : s < 0 ? o.pegaLk : o.pegaRk, metal, parte, quebra: s < 0 ? o.pulsoL : o.pulsoR, jaqueta: metal ? undefined : L.estilo?.manga ?? L.jacket });
    if (parte !== 2 && !L.tank && !L.jacket && !metal && !L.semCamisa && !L.estilo?.manga) {
      const no = (d: number): P2 => [lerp(S[0], E[0], d / (150 * B.arm)), lerp(S[1], E[1], d / (150 * B.arm))];
      if (L.estampa) p.clip(capsule([no(2), no(70 * B.arm)], [50 * lw, 50 * lw]), () => estampa(p, L.estampa!, L.shirt, L.shirt2 ?? "#f8f4ea", S[1] - 60, S[1] + 110));
      if (L.time) { const q = no(70 * B.arm); line(p, [add(q, 25 * lw, ua + Math.PI / 2), add(q, 25 * lw, ua - Math.PI / 2)], 6, L.shirt2 ?? "#ffd400"); }
    }
    if (parte === 1) return;
    if (prop && !dentro) objetoNaMao(p, prop, W, fa, s, light, corP, o.fase ?? 0, sk);
    if (L.relogio && s === 1) line(p, [add(add(W, -10, fa), 13 * lw, fa + Math.PI / 2), add(add(W, -10, fa), 13 * lw, fa - Math.PI / 2)], 10, L.relogio);
    if (L.tatuagem && s === -1 && !L.jacket) { const m0 = add(E, 60 * B.arm, fa); line(p, ellP(m0[0], m0[1], 9, 9, 0, 5), 2.2, "#2b3a5e"); line(p, [add(m0, -16, fa), add(m0, 16, fa)], 1.6, "#2b3a5e"); }
    if (metal && (o.blades ?? 0) > 0.02) for (const k of [-1, 0, 1]) { const b0 = add(add(W, -46, fa), k * 10, fa + Math.PI / 2), b1 = add(b0, 50 + 150 * o.blades! - Math.abs(k) * 24, fa); piece(p, [add(b0, 5, fa + Math.PI / 2), b1, add(b0, 5, fa - Math.PI / 2)], "#e8eef6", light, { rim: 2.5 }); }
  };
  const drawLeg = (s: number, lg: [number, number]) => {
    const H0 = hipJ(s), spread = s * rad(lg[0]), fl = lg[1];
    const K: P2 = [H0[0] + Math.sin(spread) * THIGH * (1 - 0.22 * fl) + s * 10 * fl, H0[1] + Math.cos(spread) * THIGH * (1 - 0.22 * fl)];
    const A: P2 = [K[0] + Math.sin(spread * 0.4) * SHIN * (1 - 0.22 * fl) - s * 6 * fl, sole - ANK];
    if (sent > 0) { // sentado: coxa para a frente (horizontal no perfil, curta de frente) e canela em pé
      const Ks: P2 = [H0[0] + frente * THIGH * 0.95 * at + s * 16 * (1 - at), H0[1] + coxaY], As: P2 = [Ks[0] + frente * 8 * at + s * 4 * (1 - at), sole - ANK];
      const cz = (o.cruzado ?? 0) * (1 - at); if (cz) { Ks[0] = lerp(Ks[0], H0[0] + s * 92, cz); Ks[1] = lerp(Ks[1], H0[1] + 44, cz); As[0] = lerp(As[0], H0[0] - s * 74, cz); A[1] = lerp(A[1], H0[1] + 74, cz * sent); }
      K[0] = lerp(K[0], Ks[0], sent); K[1] = lerp(K[1], Ks[1], sent); A[0] = lerp(A[0], As[0], sent);
    }
    if (anat && fl > 0 && sent < 1) { // de lado o joelho dobra para a frente (nunca para trás) e o tornozelo fica embaixo do quadril
      const q = (1 - sent) * at * fl;
      K[0] += frenteA * THIGH * 0.42 * q - s * 10 * fl * at; A[0] -= frenteA * SHIN * 0.1 * q;
    }
    pernas[s < 0 ? 0 : 1] = { H: H0, K: [K[0], K[1]], A: [A[0], A[1]] };
    const back = s === far, pc = dim(L.pants, back), sk = dim(L.skin, back);
    if (AN) { // frente: o joelho dobrado e a coxa de quem está sentado vêm para a câmera
      const zk = (1 - at) * (60 * fl * (1 - sent) + 150 * sent), v = clamp(at / 0.6, 0, 1), vv = v * v * (3 - 2 * v);
      perna2d(c2d(back), { s: s * vira, H: H0, K: [K[0], K[1]], A: [A[0], A[1]], chao: sole, z: [0, zk * vira, sent * 150 * (1 - at) * vira], pe: lerp(cst ? 180 - s * 22 : s * 22, frenteA * 90, vv), ar: Math.max(0, 975 - sole) });
      return;
    }
    // pé
    const dir = at > 0.2 ? Math.sign(t) : s * 0.35, len = 50 + 30 * at;
    const calc = L.calcado ?? (L.chinelo ? "chinelo" : "tenis");
    if (calc === "chinelo" || calc === "sandalia") {
      const sx = A[0] + (at < 0.3 ? s * 8 : dir * 14), fw = at < 0.3 ? 30 : 46;
      piece(p, capsule([[sx - fw, sole - 5], [sx + fw, sole - 5]], [10, 10]), dim(L.shoes, back), light, { rim: 2.5 });
      piece(p, at < 0.3 ? ellP(sx, sole - 20, 24, 16) : capsule([[A[0] - dir * 8, sole - 22], [A[0] + dir * 34, sole - 16]], [28, 22]), sk, light, { rim: 3 });
      line(p, at < 0.3 ? bend([sx - 22, sole - 12], [sx, sole - 30], [sx + 22, sole - 12], 6) : [[A[0] + dir * 12, sole - 30], [A[0] + dir * 22, sole - 10]], 7, dim(L.shoes, back));
      if (calc === "sandalia") line(p, at < 0.3 ? [[sx - 20, sole - 34], [sx + 20, sole - 34]] : [[A[0] - dir * 8, sole - 34], [A[0] - dir * 4, sole - 12]], 6, dim(L.shoes, back));
    } else if (calc === "descalco") {
      piece(p, at < 0.3 ? ellP(A[0] + s * 8, sole - 14, 30, 15) : capsule([[A[0] - dir * 12, sole - 18], [A[0] + dir * 40, sole - 10]], [30, 18]), sk, light, { rim: 3 });
      if (at < 0.3) for (let i = 0; i < 4; i++) line(p, [[A[0] + s * 8 - 16 + i * 10, sole - 6], [A[0] + s * 8 - 16 + i * 10, sole - 13]], 2, mul(sk, [0.72, 0.6, 0.58]));
    } else {
      const alto = calc === "botina" ? 1.5 : 1, solaW = calc === "sapato" ? 4 : calc === "tenisMola" ? 14 : 8;
      const solaC = calc === "sapato" ? mul(L.shoes, [0.55, 0.55, 0.6]) : L.sole;
      if (at < 0.3) {
        const sx = A[0] + s * 8;
        const top: P2[] = [...ellP(sx, sole - 14 * alto, 34, 26 * alto, 0, 24, 180, 360), [sx + 34, sole - 2], [sx - 34, sole - 2]];
        piece(p, top, dim(L.shoes, back), light, { rim: 3.5 });
        if (calc === "botina") for (let i = 0; i < 3; i++) line(p, [[sx - 8, sole - 46 + i * 10], [sx + 8, sole - 46 + i * 10]], 2.5, mul(L.shoes, [0.6, 0.6, 0.6]));
        line(p, [[sx - 32, sole - 2 - solaW * 0.5], [sx + 32, sole - 2 - solaW * 0.5]], solaW, solaC);
      } else {
        const toe: P2 = [A[0] + dir * len, sole - 8], heel: P2 = [A[0] - dir * (14 + 10 * at), sole - 6];
        const shoe: P2[] = [[heel[0], sole - 34 * alto], ...bend([A[0] + dir * 10, sole - 40 * alto], [A[0] + dir * len * 0.7, sole - 30], [toe[0], sole - 14], 6), [toe[0] + dir * 4, sole - 2], [heel[0], sole - 2]];
        piece(p, shoe, dim(L.shoes, back), light, { rim: 3.5 });
        line(p, [[heel[0] + dir * 2, sole - 3 - solaW * 0.5], [toe[0] + dir * 2, sole - 3 - solaW * 0.5]], solaW, solaC);
      }
    }
    // canela embaixo, coxa por cima (o joelho fica redondo)
    const bare = L.shorts || L.skirt || L.vestido;
    piece(p, capsule([K, [A[0], A[1] - 2]], [(bare ? 42 : 54) * lw, (bare ? 34 : 46) * lw]), bare ? sk : pc, light);
    piece(p, capsule([H0, K], [(bare ? 54 : 68) * lw, (bare ? 44 : 58) * lw]), bare ? sk : pc, light);
    if (L.shorts) piece(p, capsule([add(H0, -10, spread), add(H0, THIGH * 0.5, spread)], [74 * lw, 66 * lw]), pc, light);
  };

  // ordem: mochila e cabelo comprido -> membros de trás -> quadril -> pernas da frente -> pescoço -> tronco -> braços da frente -> cabeça
  const HR = HEAD_R * B.head, N: P2 = [tx(neckY) + (AN ? t * 10 : t * 6 + (anat ? frenteA * at * 8 : 0)), neckY - 6 + (AN ? 3 : 0)];
  if (anat) CG = { ombroX: 108 * B.sw - 22, ombroY: shY + 16, ombroZ: -6, braco: 150 * B.arm, antebraco: 136 * B.arm, shY, waistY, hipY, HW: 80 * B.hw, hy: N[1] - HR, R: HR, eixo: (y) => tx(y) + t * 8, psi: psiB, cabT: AN && !cst && !cabC ? cabT : undefined, cabRot: rad(o.headTilt ?? 0) };
  const GB: [GeoB, GeoB] = [geoBraco(-1, armL), geoBraco(1, armR)];
  // segunda mão (vassoura, livro, folha, controle): o braço solto vai para o lugar dele no objeto
  let segunda: { s: number; prop: Objeto } | null = null;
  if (AN) for (const s of [1, -1]) {
    const pr = s < 0 ? o.propL : o.propR, out = pr ? PEGADAS[pr]?.outra : undefined, aO = s < 0 ? armR : armL; if (!pr || !out || (s < 0 ? o.propR ?? o.maoR ?? o.alvoR : o.propL ?? o.maoL ?? o.alvoL)) continue;
    const i = s < 0 ? 0 : 1, g = GB[i], cp = corpinho(natural(s, g.S0, g.W, s < 0 ? armL : armR)), q = ondeFica(pr, g.W, g.fa, cp), S = GB[1 - i].S0, n = natural(-s, S, GB[1 - i].W, aO); n.solto *= 1 - clamp((s < 0 ? o.alvoLk : o.alvoRk) ?? ((s < 0 ? o.alvoL : o.alvoR) ? 1 : 0), 0, 1); if (n.solto < 0.02 || (anat && (Math.abs(aO[1]) > 50))) continue;
    const X = noObjeto(q.C, q.ang, out(cp)); let W: P2 = X; for (let j = 0; j < 8; j++) { const h = bracoNatural({ ...n, prop: undefined, W }), e = add(W, 32, h.fa); W = [W[0] + (X[0] - e[0]) * 0.7, W[1] + (X[1] - e[1]) * 0.7]; }
    const W0 = GB[1 - i].W; GB[1 - i] = bracoNatural({ ...n, prop: undefined, W: [lerp(W0[0], W[0], n.solto), lerp(W0[1], W[1], n.solto)] }); if (n.solto > 0.5) segunda = { s: -s, prop: pr }; break;
  }
  const hkDe = (s: number) => ((s < 0 ? o.handL : o.handR) ?? "relaxed") as HandK;
  const CAM = GB.map((g, i) => (anat && g.b3 && CG && !solta[i] ? camadasBraco(g.b3, i ? 1 : -1, far, CG, [N[0], N[1] - HR]) : AN ? camadaNatural(g, i ? 1 : -1, far, cst, [N[0], N[1] - HR], HR) : null));
  const ladoSolto = () => { // a alça já espera virada para a mão que vai pegar
    const sd = o.pegaL ? -1 : 1, i = sd < 0 ? 0 : 1, n = natural(sd, GB[i].S0, GB[i].W, sd < 0 ? armL : armR), x = Math.sin(bracoNatural({ ...n, W: punhoPara(o.solto!.tipo, o.solto!.C, n) }).fa);
    return ladoMao(x, corpinho(n));
  };
  if (AN && !cst) CAM.forEach((c, i) => { const q = i ? o.propR : o.propL; if (c && q && (i ? 1 : -1) === far && at < 0.37 && PEGADAS[q]?.postura && (!anat || solta[i])) { c.cima = 1; c.baixo = Math.max(1, c.baixo) as 1 | 2; } if (c && (q === "microfone" || q === "pao") && GB[i].W[1] < shY + 120) c.baixo = 2; }); // perto da boca: na frente do queixo
  // de costas, o que está na frente da barriga fica escondido pelo tronco: a mão e o objeto nunca atravessam as costas
  if (AN && cst) CAM.forEach((c, i) => { const g = GB[i], sd = i ? 1 : -1, q = i ? o.propR : o.propL, usa = (q && PEGADAS[q]?.postura) || segunda?.s === sd || (i ? o.alvoR ?? o.pegaR : o.alvoL ?? o.pegaL);
    if (!c || !usa || (anat && !solta[i] && segunda?.s !== sd && !(i ? o.alvoR : o.alvoL))) return; const m = lerp(WW, SW, clamp((waistY - g.W[1]) / (waistY - shY), 0, 1));
    if (g.W[1] > shY - 20 && Math.abs(g.W[0] - tx(g.W[1])) < m + 34 && Math.abs(g.E[0] - tx(g.E[1])) > m - 6) c.baixo = 0; });
  if (AN && anat && !cst) CAM.forEach((c, i) => { const m = i ? o.maoR : o.maoL, k = (i ? o.maoRk : o.maoLk) ?? (m ? 1 : 0); if (!c || !m?.ponta || k < 0.45) return; // dedo que encosta no rosto ou na roupa: sempre por cima
    if (["nariz", "boca", "olhos", "testa", "queixo", "bochecha", "rosto", "cabeca", "orelha", "pescoco"].includes(m.em)) c.baixo = 2; else if (m.em === "bracoOposto" || m.em === "pulsoOposto") { c.baixo = 1; } });
  // de lado, o braço de trás balança por trás do tronco (antes o antebraço aparecia por cima da roupa)
  if (AN && anat && !cst && far && at > 0.7) { const i = far < 0 ? 0 : 1, c = CAM[i]; if (c && c.cima === 0 && c.baixo === 1 && !solta[i] && segunda?.s !== far && !(i ? o.maoR ?? o.alvoR : o.maoL ?? o.alvoL)) { const g = GB[i]; if ((g.W[0] - g.S0[0]) * t < 40) c.baixo = 0; } }
  const passe = (n: 0 | 1 | 2) => { // desenha as partes dos braços que estão na camada n (o de trás primeiro)
    if (AN && o.solto && n === (o.pegaL ? CAM[0]!.baixo : o.pegaR ? CAM[1]!.baixo : 1)) desenhaObjeto(p, o.solto.tipo, o.solto.C, o.solto.ang ?? 0, o.solto.l ?? ladoSolto(), light, { cor: o.solto.cor, fase: o.fase, at, chao: sole }); // na mesma camada da mão que vai pegar
    for (const s of segunda ? [-segunda.s, segunda.s] : far ? [far, -far] : [-1, 1]) {
      const i = s < 0 ? 0 : 1, c = CAM[i]!, a = s < 0 ? armL : armR;
      if (AN && anat && !cst && s !== far && c.cima === 1 && c.baixo === 0 && (s < 0 ? o.maoL : o.maoR)?.em !== "costas") c.baixo = 1; // braço da frente nunca fica cortado pelo tronco
      if (c.baixo === n && c.cima === n) drawArm(s, a, hkDe(s), GB[i], 0);
      else { if (c.baixo === n) drawArm(s, a, hkDe(s), GB[i], 2); if (c.cima === n) drawArm(s, a, hkDe(s), GB[i], 1); }
    }
  };
  const mochilas = () => { for (const [cor, extra] of [[L.mochila, 0], [L.mochilaTermica, 34]] as [string | undefined, number][]) {
    if (!cor) continue;
    const bx = tx(shY + 90) - t * (60 + extra), hw0 = (SW + 16 + extra) * (1 - 0.45 * at) + extra * at, y0 = shY - 6 - extra * 1.4, y1 = waistY + 16;
    piece(p, [[bx - hw0, y0 + 14], [bx - hw0 + 14, y0], [bx + hw0 - 14, y0], [bx + hw0, y0 + 14], [bx + hw0, y1], [bx - hw0, y1]], cor, light);
    line(p, [[bx - hw0 + 8, y0 + 40], [bx + hw0 - 8, y0 + 40]], 3, mul(cor, [0.7, 0.7, 0.78]));
  } };
  if (!cst) mochilas();
  if (AN && cabeloPreso(L.hairStyle, cabC)) { if (!L.capuz) cabelo3d(p, L, N[0], N[1] - HR, HR, cabT, cabC, light, o.hairSwing ?? 0, "corpo"); }
  else if (!cst) cabeloNuca(p, L, N[0], N[1] - HR, HR, t, light, o.hairSwing ?? 0);
  if (anat || AN) { if (far) drawLeg(far, far < 0 ? legL : legR); passe(0); }
  else if (far) { drawLeg(far, far < 0 ? legL : legR); drawArm(far, far < 0 ? armL : armR, (far < 0 ? o.handL : o.handR) ?? "relaxed"); }
  for (const s of [-1, 1]) if (s !== far) drawLeg(s, s < 0 ? legL : legR);
  const pelvis: P2[] = [[tx(waistY + 26) - HW * 0.96, waistY + 26], [tx(waistY + 26) + HW * 0.96, waistY + 26], [hipJ(1)[0] + 34 * narrow, hipY + 26], [tx(hipY), hipY + 34], [hipJ(-1)[0] - 34 * narrow, hipY + 26]];
  if (L.skirt || L.vestido) { // saia: trapézio do quadril até acima do joelho, com pregas (vestido: mais comprido, cor da blusa)
    const kY = hipY + THIGH * (L.saiaLonga ?? (L.vestido ? 0.85 : 0.62)), sw = (HW + (L.vestido ? 44 : 34)) * (1 - 0.2 * at);
    const saiaCol = L.vestido ? L.shirt : L.pants;
    const sk: P2[] = [[tx(waistY + 26) - HW * 0.92, waistY + 24], [tx(waistY + 26) + HW * 0.92, waistY + 24], [tx(kY) + sw + 10, kY], ...bend([tx(kY) + sw, kY + 4], [tx(kY), kY + 16], [tx(kY) - sw, kY + 4], 8), [tx(kY) - sw - 10, kY]];
    if (AN && L.skirt && !L.vestido) { const y0 = hipY - 26, w0 = HW * 0.84; sk[0] = [tx(y0) + t * 6 - w0, y0]; sk[1] = [tx(y0) + t * 6 + w0, y0]; }
    const colo = AN && sent > 0.02 ? casca([...sk.slice(0, 2), ...pernas.flatMap((q) => [...ellP(q.H[0], q.H[1], 40 * lw, 40 * lw, 0, 16), ...ellP(lerp(q.H[0], q.K[0], 0.86 * sent), lerp(q.H[1] + 70 * (1 - sent), q.K[1] + 6, sent), 37 * lw, 37 * lw, 0, 16)])]) : null; // sentado: o pano cobre as coxas
    piece(p, colo ?? sk, saiaCol, light);
    if (L.vestido && L.estampa) p.clip(sk, () => estampa(p, L.estampa!, saiaCol, L.shirt2 ?? "#f8f4ea", waistY, kY + 30));
    if (!colo) for (const k of [-0.5, 0, 0.5]) line(p, [[tx(waistY) + k * HW * 0.8, waistY + 40], [tx(kY) + k * sw * 1.1, kY + 8]], 3, mul(saiaCol, [0.7, 0.7, 0.78]));
  } else if (AN) { // o quadril é a continuação das duas coxas: só preenche o vão, sem contorno próprio
    const k = B.hw * narrow, hx = (y: number) => tx(y) + t * 4;
    p.poly([[hx(hipY - 26) - 66 * k, hipY - 30], [hx(hipY - 26) + 66 * k, hipY - 30], [hx(hipY) + 58 * k, hipY + 16], [hx(hipY) + 12 * k, hipY + 40], [hx(hipY) - 12 * k, hipY + 40], [hx(hipY) - 58 * k, hipY + 16]], L.pants, 0);
    if (at < 0.7) line(p, bend([hx(hipY) + 3, hipY - 10], [hx(hipY) + 4, hipY + 14], [hx(hipY), hipY + 40], 6), 2.6, mul(L.pants, [0.62, 0.54, 0.6]));
  } else piece(p, pelvis, L.pants, light);
  const GE: GeoEstilo | null = AN && L.estilo ? { p, L, light, t, at, cst, lw, sx: tx(shY) + t * 26, tx, neckY, shY, waistY, hipY, SW, WW, HW, coxa: THIGH, sole, torso: [], pernas, fase: o.fase ?? 0, swing: o.hairSwing ?? 0, barriga: null } : null;
  if (GE) saiaEstilo(GE);
  const nx = tx(neckY) + t * 8;
  if (L.moletom && !L.capuz) piece(p, ellP(nx - t * 20, neckY + 6, 74 * (1 - 0.3 * at), 34), mul(L.jacket ?? L.shirt, [0.82, 0.82, 0.9]), light); // capuz caído atrás do pescoço
  if (!AN) piece(p, capsule([[nx, neckY - 34], [nx, neckY + 26]], [50 * lw, 54 * lw]), mul(L.skin, [0.9, 0.86, 0.88]), light, { shadow: false, rim: 0 });
  const torso: P2[] = AN ? silhueta2d(c2d(), T2) : [
    [tx(neckY + 28) - 34 * narrow, neckY + 26], ...bend([tx(shY) - SW + 20, shY + 2], [tx(shY) - SW - 6, shY + 40], [tx(shY + 110) - SW + 18, shY + 150], 6),
    [tx(waistY) - WW - 6, waistY], [tx(waistY + 40) - HW, waistY + 40], [tx(waistY + 40) + HW, waistY + 40], [tx(waistY) + WW + 6, waistY],
    ...bend([tx(shY + 110) + SW - 18, shY + 150], [tx(shY) + SW + 6, shY + 40], [tx(shY) + SW - 20, shY + 2], 6), [tx(neckY + 28) + 34 * narrow, neckY + 26],
  ];
  /** barriga (gordo / gestante) */
  const barriga = (): P2[] | null => {
    if (!(B.belly > 0)) return null;
    const fr = t >= 0 ? 1 : -1, bx = tx(waistY - 20) + fr * at * (B.preg ? 110 : 40), by = B.preg ? waistY - 16 : waistY - 12;
    return ellP(bx, by, (B.preg ? HW * 0.9 : HW * 1.02 + 10) * (1 - 0.3 * at) + at * (B.preg ? 70 : 40), B.preg ? 88 : 74, 0, 40);
  };
  if (AN && B.belly > 0) piece(p, barriga()!, L.shirt, light); // com anatomia: o contorno vai por baixo e a barriga se funde com a camisa
  const sx = tx(shY) + t * 26;
  if (L.jacket && !cst) {
    if (AN) tronco2d(c2d(), T2, torso, cst ? [GB[1].S0, GB[0].S0] : [GB[0].S0, GB[1].S0], cst ? [GB[1].E, GB[0].E] : [GB[0].E, GB[1].E], L.jacket); else piece(p, torso, L.jacket, light, { flat: 0.45 });
    // camiseta aparecendo no meio: peça própria por cima da jaqueta (o giro mostra mais do lado para onde ele olha)
    const w0 = 44 * (1 - 0.3 * at);
    const shirt: P2[] = [[sx - w0, neckY + 22], ...bend([sx - 22, neckY + 24], [sx, neckY + 40], [sx + 22, neckY + 24], 5), [sx + w0, neckY + 22], [sx + w0 * 0.82, waistY + 40], [sx - w0 * 0.82, waistY + 40]];
    p.clip(torso, () => { piece(p, shirt, L.shirt, light, { rim: 3 }); if (L.estampa) p.clip(shirt, () => estampa(p, L.estampa!, L.shirt, L.shirt2 ?? "#f8f4ea", neckY, waistY + 50)); });
    // lapelas da jaqueta (peças) e barra
    for (const s of [-1, 1]) {
      if (s * t > 0.6) continue;
      const k = 1 - 0.45 * at;
      piece(p, [[sx + s * 36 * k, neckY + 14], [sx + s * 70 * k, neckY + 24], [sx + s * 50 * k, neckY + 76]], mul(L.jacket, [0.86, 0.88, 0.96]), light, { rim: 3 });
    }
    if (L.print && at < 0.6) printOn(p, L.print, sx, neckY + 92, w0 * 1.6, L.shirt);
  } else {
    if (AN) tronco2d(c2d(), T2, torso, cst ? [GB[1].S0, GB[0].S0] : [GB[0].S0, GB[1].S0], cst ? [GB[1].E, GB[0].E] : [GB[0].E, GB[1].E], L.shirt); else piece(p, torso, L.shirt, light, { flat: 0.45 });
    if (L.estampa) p.clip(torso, () => estampa(p, L.estampa!, L.shirt, L.shirt2 ?? "#f8f4ea", neckY, waistY + 50));
    if (L.tank) { // regata: ombros de fora e cava funda, alcinhas finas
      p.clip(torso, () => {
        for (const sd of [-1, 1]) {
          const o0 = tx(shY) + sd * (SW + 10), i0 = sx + sd * 30;
          piece(p, [[i0 + sd * 8, neckY + 10], [o0, shY - 10], [o0, shY + 110], ...bend([tx(shY) + sd * (SW - 6), shY + 100], [tx(shY) + sd * (SW - 34), shY + 50], [i0 + sd * 18, neckY + 40], 6)], L.skin, light, { rim: 0, shadow: false });
        }
        piece(p, bend([sx - 34, neckY + 20], [sx, neckY + 80], [sx + 34, neckY + 20], 10), L.skin, light, { rim: 0, shadow: false });
      });
    }
    // gola redonda (camisa de time: gola em V na segunda cor)
    if (L.time) { line(p, [[sx - 30, neckY + 24], [sx, neckY + 62], [sx + 30, neckY + 24]], 8, L.shirt2 ?? "#ffd400"); }
    else if (!AN) line(p, bend([sx - 30, neckY + 26], [sx, neckY + 48], [sx + 30, neckY + 26], 6), 5, mul(L.shirt, [0.7, 0.7, 0.8]));
    if (L.print && at < 0.6 && !B.belly) printOn(p, L.print, sx, neckY + 110, 118 * (1 - 0.4 * at), L.shirt);
  }
  if (AN) { // pescoço sai de dentro da gola
    const gola = pescoco2d(c2d(), T2, [N[0], N[1] - HR], HR);
    if (cst && !L.semCamisa) { const m = Math.floor(gola.length / 2), y = gola[0][1], arco = [...gola.slice(m), gola[0]].map(([x, v]) => [x, y + (v - y) * 0.5] as P2); p.poly([...arco, ...gola.slice(0, m + 1).map(([x, v]) => [x, v + 5] as P2)], L.shirt, 0); line(p, arco, 5, mul(L.shirt, [0.7, 0.7, 0.8])); }
    else if (!L.semCamisa && !L.time) line(p, gola.slice(0, Math.floor(gola.length / 2) + 1), 5, mul(L.shirt, [0.7, 0.7, 0.8]));
  }
  // barriga (gordo / gestante): peça redonda por cima do tronco, maior no perfil
  if (B.belly > 0) {
    const bel = barriga()!;
    const bc = L.vestido || !L.jacket ? L.shirt : L.shirt;
    piece(p, bel, bc, light, AN ? { rim: 0, shadow: false } : { flat: 0.4 });
    if (L.estampa) p.clip(bel, () => estampa(p, L.estampa!, bc, L.shirt2 ?? "#f8f4ea", waistY - 96, waistY + 70));
    if (L.print && at < 0.6) printOn(p, L.print, sx, (B.preg ? waistY - 16 : waistY - 12) - 10, 110, L.shirt);
  }
  if (L.time && at < 0.75) { // escudo genérico (redondo, sem time real)
    const ex = sx - 34 * (1 - at), ey = shY + 62;
    piece(p, ellP(ex, ey, 17, 17), L.shirt2 ?? "#ffd400", light, { shadow: false, rim: 2.5 });
    p.poly(ellP(ex, ey, 10, 10), L.shirt, 0); p.dot(ex, ey, 4, L.shirt2 ?? "#ffd400");
  }
  if (L.moletom && at < 0.8) { // bolso canguru e cordões
    const c = L.jacket ?? L.shirt, k = 1 - 0.4 * at;
    piece(p, [[sx - 50 * k, waistY - 30], [sx + 50 * k, waistY - 30], [sx + 64 * k, waistY + 30], [sx - 64 * k, waistY + 30]], mul(c, [0.92, 0.92, 0.97]), light, { rim: 2.5 });
    for (const sd of [-1, 1]) line(p, [[sx + sd * 14 * k, neckY + 32], [sx + sd * 16 * k, neckY + 96]], 4, "#f4f1ea");
  }
  if (L.colete) { // colete de entregador: por cima da camiseta, faixas refletivas
    const k = 1 - 0.4 * at;
    p.clip(torso, () => {
      for (const sd of [-1, 1]) {
        if (sd * t > 0.6) continue;
        const v: P2[] = [[sx + sd * 26 * k, neckY + 26], [tx(shY) + sd * (SW + 20), shY + 10], [tx(shY) + sd * (SW + 20), waistY + 44], [sx + sd * 22 * k, waistY + 44]];
        piece(p, v, L.colete!, light, { rim: 3 });
        for (const y of [shY + 70, waistY - 6]) line(p, [[sx + sd * 26 * k, y], [tx(y) + sd * (SW + 12), y]], 10, "#e9edf2");
      }
    });
  }
  if (L.avental && at < 0.85) { // avental (feirante, padeiro, dona do bar)
    const k = 1 - 0.35 * at, ay = neckY + 64, by = hipY + THIGH * 0.55;
    piece(p, [[sx - 40 * k, ay], [sx + 40 * k, ay], [sx + (WW + 4) * k, waistY], [sx + (HW + 6) * k, by], [sx - (HW + 6) * k, by], [sx - (WW + 4) * k, waistY]], L.avental, light);
    line(p, [[sx - 36 * k, ay], [sx - 22 * k, neckY + 18]], 5, L.avental); line(p, [[sx + 36 * k, ay], [sx + 22 * k, neckY + 18]], 5, L.avental);
    line(p, [[tx(waistY) - WW - 8, waistY + 4], [tx(waistY) + WW + 8, waistY + 4]], 5, mul(L.avental, [0.75, 0.75, 0.82]));
    piece(p, [[sx - 26 * k, waistY + 30], [sx + 26 * k, waistY + 30], [sx + 26 * k, waistY + 64], [sx - 26 * k, waistY + 64]], mul(L.avental, [0.9, 0.9, 0.96]), light, { shadow: false, rim: 2 });
  }
  if (L.jaleco && at < 0.9) { // jaleco: abas compridas até o meio da coxa
    const c = L.jacket ?? "#f4f4f0", by = hipY + THIGH * 0.6, k = 1 - 0.4 * at;
    for (const sd of [-1, 1]) piece(p, [[sx + sd * 8 * k, waistY + 30], [tx(waistY) + sd * (HW + 10), waistY + 30], [tx(by) + sd * (HW + 22), by], [sx + sd * 14 * k, by]], c, light, { rim: 3 });
  }
  if (cst) mochilas(); else if ((L.mochila || L.mochilaTermica) && at < 0.6) for (const sd of [-1, 1]) line(p, bend([tx(shY) + sd * (SW - 34), shY - 2], [tx(shY + 60) + sd * (SW - 24), shY + 70], [tx(waistY) + sd * (WW - 6), waistY + 6], 6), 12, mul(L.mochila ?? L.mochilaTermica!, [0.78, 0.78, 0.86]));
  if (L.pochete && at < 0.8) {
    line(p, [[tx(shY) + SW - 30, shY + 8], [tx(waistY) - WW + 10, waistY + 10]], 9, mul(L.pochete, [0.6, 0.6, 0.66]));
    piece(p, capsule([[sx - 34, shY + 110], [sx + 20, shY + 96]], [44, 40]), L.pochete, light, { rim: 3 });
  }
  if (L.corrente && at < 0.8) { line(p, bend([sx - 26, neckY + 26], [sx, neckY + 74], [sx + 26, neckY + 26], 10), 4, OURO); p.dot(sx, neckY + 76, 6, OURO); }
  if (L.cracha && at < 0.8) {
    line(p, [[sx - 22, neckY + 26], [sx - 4, neckY + 112], [sx + 22, neckY + 26]], 3.5, L.cracha);
    piece(p, [[sx - 20, neckY + 108], [sx + 14, neckY + 108], [sx + 14, neckY + 150], [sx - 20, neckY + 150]], "#f8f4ea", light, { shadow: false, rim: 2 });
    p.poly([[sx - 16, neckY + 114], [sx + 10, neckY + 114], [sx + 10, neckY + 122], [sx - 16, neckY + 122]], L.cracha, 0);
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
  if (GE) { GE.torso = torso; GE.barriga = barriga(); roupaEstilo(GE); }
  if (anat || AN) passe(1);
  else if (far) { const s = -far; drawArm(s, s < 0 ? armL : armR, (s < 0 ? o.handL : o.handR) ?? "relaxed"); }
  else for (const s of [-1, 1]) drawArm(s, s < 0 ? armL : armR, (s < 0 ? o.handL : o.handR) ?? "relaxed");
  if (GE) sobreBracos(GE);
  if (B.head !== 1) { p.g.save(); p.g.translate(N[0], N[1]); p.g.scale(B.head, B.head); p.g.translate(-N[0], -N[1]); }
  try { paperHead(p, L, AN ? { ...o, costas: cabC } : o, [N[0], N[1] - HEAD_R], cabT, light, true); } finally { if (B.head !== 1) p.g.restore(); }
  if (anat || AN) passe(2); // mão no rosto: na frente da cara
  if (o.juntas && pernas[0] && pernas[1]) o.juntas({
    ombro: [GB[0].S0, GB[1].S0], cotovelo: [GB[0].E, GB[1].E], punho: [GB[0].W, GB[1].W], quadril: [pernas[0].H, pernas[1].H], joelho: [pernas[0].K, pernas[1].K],
    tornozelo: [pernas[0].A, pernas[1].A], pescoco: [tx(neckY), neckY], cabeca: [N[0], N[1] - HR], R: HR, chao: sole, braco3: [GB[0].b3, GB[1].b3],
    ...(AN ? { ponta: [-1, 1].map((s, i) => pontaMao2d(GB[i], s < 0 ? o.handL : o.handR, s < 0 ? o.pulsoL : o.pulsoR, lw)) as [P2, P2] } : {}),
  });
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
const mistura = (a: string, b: string, k: number) => { const n = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), x = n(a), y = n(b); return "#" + x.map((v, i) => Math.round(lerp(v, y[i], k)).toString(16).padStart(2, "0")).join(""); };
/** o rosto nunca fica de pedra: o canto da boca, a sobrancelha e a pálpebra respiram devagar, e o olhar segue o da pose */
const rostoVivo = (F: Rosto, o: PaperPose): Rosto => {
  const f = o.fase ?? (o.breathe ?? 0) * 3, a = Math.sin(f * 1.3), b = Math.sin(f * 0.83 + 1.7);
  if (o.expr === "smile") F = { ...F, lidUp: [0.95, 0.95], lidLow: [0.2, 0.2], mouthOpen: 0, mouthCorner: [0.75, 0.75], mouthW: 1, cheek: 0.35 }; // sorriso de boca fechada
  return { ...F, look: o.look ?? F.look, mouthCorner: [F.mouthCorner[0] + 0.1 + 0.1 * a, F.mouthCorner[1] + 0.1 + 0.14 * b], browOut: [F.browOut[0] + 0.12 * b, F.browOut[1] + 0.12 * a], browIn: [F.browIn[0] + 0.08 * a, F.browIn[1] + 0.08 * a] };
};

export const paperHead = (p: Pen, L00: PaperLook, o: PaperPose, c: P2, t: number, light = rad(-125), noCorpo = false) => {
  const fem = !!L00.anat?.fem && !L00.material, adulta = fem && bustoDe(L00) > 0;
  const L = (fem ? { ...L00, cilios: true, sobrancelha: "fina", blush: true, lip: L00.labio ?? (adulta ? mistura(L00.skin, "#c2455a", 0.5) : mistura(L00.skin, "#d9707c", 0.28)) } : L00) as PaperLook;
  const pm = noCorpo ? null : usarMaterial(L.material);
  const F0 = fem && o.face === undefined ? rostoVivo(resolveRosto(o.expr ?? "neutral"), o) : o.face !== undefined ? resolveRosto(o.face as Rosto, o.faceAmt ?? 1) : o.headPitch ? resolveRosto(o.expr ?? "neutral") : null;
  const F1 = F0 && o.headPitch ? { ...F0, headPitch: F0.headPitch + o.headPitch } : F0, F = F1 && L00.anat && !L00.material && o.look ? { ...F1, look: o.look } : F1, ES = L00.anat && !L00.material ? L00.estilo : undefined; // anatomia nova: o olhar da cena manda, com qualquer expressão
  const at = Math.abs(t), R = HEAD_R, [hx, hy] = c, tilt = rad((o.headTilt ?? 0) + (F ? F.headTilt : 0));
  const prevRot = p.rot;
  p.rot = tilt ? [tilt, hx, hy + R] : null;
  const expr = o.expr ?? "neutral";
  const AN = !!L.anat && !L.material, fx = hx + t * R * (AN ? 0.37 : 0.5), tF = AN ? t * 0.29 : t; // anatomia nova: rosto em 3/4 mesmo de lado, com os dois olhos do mesmo tamanho
  // cabelo comprido (só quando a cabeça é desenhada sozinha; no corpo, vem antes do tronco) e volume atrás da cabeça
  const corCapuz = L.jacket ?? L.shirt;
  const preso = AN && cabeloPreso(L.hairStyle, o.costas), cab3 = (q: "corpo" | "tras" | "frente") => cabelo3d(p, L, hx, hy, R, t, !!o.costas, light, o.hairSwing ?? 0, q); // cabelo que gira junto com a cabeça
  if (preso && !L.capuz) { if (!noCorpo) cab3("corpo"); cab3("tras"); }
  if (!preso && !noCorpo && !L.capuz) cabeloNuca(p, L, hx, hy, R, t, light, o.hairSwing ?? 0);
  if (L.capuz) piece(p, ellP(hx - t * 10, hy - 12, R + 24, R + 8, 0, 48), mul(corCapuz, [0.82, 0.82, 0.9]), light);
  else if (!preso) cabeloVolume(p, L, hx, hy, R, t, light);
  // coque atrás da cabeça
  if (L.hairStyle === "coque" && !o.costas && !preso) piece(p, ellP(hx - t * 30, hy - R - 8, 34, 30), L.hair, light);
  // orelhas: semicírculo da cor da pele saindo do lado (a do lado do rosto some no perfil)
  const orelhaPerto = () => { // a orelha do lado da câmera anda para o meio da cabeça
    const s = t > 0 ? -1 : 1, ex = hx + s * R * 0.94 * Math.cos(rad(giroCabeca(at))); if (!ORELHA_A_MOSTRA.includes(L.hairStyle)) return;
    piece(p, ellP(ex, hy + 10, 17, 22), L.skin, light, { rim: 3, shadow: false }); line(p, bend([ex + s * 3, hy - 1], [ex + s * -8, hy + 8], [ex + s * 2, hy + 20], 5), 3, mul(L.skin, [0.72, 0.6, 0.58])); brinco(p, L.brinco, ex, hy + 10, light);
  };
  if (AN) for (const s of [-1, 1]) { if (at > 0.12 && !o.costas && s * t < 0) continue; const ex = hx + s * R * (0.94 - (s * t > 0 ? 0.5 * at : 0.3 * at)); piece(p, ellP(ex + (ES ? s * 9 * (orelha(L) - 1) : 0), hy + 10, 18 * (ES ? orelha(L) : 1), 22 * (ES ? orelha(L) : 1)), L.skin, light, { rim: 3 }); if (!o.costas) line(p, bend([ex + s * 4, hy + 2], [ex + s * 9, hy + 10], [ex + s * 4, hy + 19], 4), 3, mul(L.skin, [0.72, 0.6, 0.58])); brinco(p, L.brinco, ex, hy + 10, light); }
  else for (const s of [-1, 1]) {
    if (t * s > 0.55) continue;
    const ex = hx + s * R * 0.94 * (1 - 0.5 * Math.max(0, t * s)) - t * R * 0.4 * (s * t < 0 ? 1 : 0.2);
    piece(p, ellP(ex, hy + 10, 18, 22), L.skin, light, { rim: 3 });
    line(p, bend([ex + s * 4, hy + 2], [ex + s * 9, hy + 10], [ex + s * 4, hy + 19], 4), 3, mul(L.skin, [0.72, 0.6, 0.58]));
    brinco(p, L.brinco, ex, hy + 10, light);
  }
  // com anatomia, o rosto afina para o queixo
  if (ES) papada(p, L, hx, hy, R, t, light);
  const molde = (q: P2[]) => (ES ? moldaRosto(ES, q, hx, hy, R) : q);
  piece(p, L.anat && !L.material ? molde(ellP(hx, hy, R, R, 0, 56).map(([x, y]) => { const v = clamp((y - hy) / R, 0, 1); return [hx + t * 5 * v + (x - hx) * (1 - (fem ? 0.2 : 0.13) * v * v), y + (fem ? 3 : 5) * v * v] as P2; })) : ellP(hx, hy, R, R, 0, 56), L.skin, light, { flat: 0.5, rim: 5 });
  if (o.costas) { // nuca
    if (preso) cab3("frente"); else nuca(p, L, hx, hy, R, t, light); if (!preso && ehLongo(L.hairStyle)) cabeloNuca(p, L, hx, hy, R, t, light, o.hairSwing ?? 0);
    if (!L.capuz) chapeu(p, L.chapeu, L.chapeuCor ?? "#3a6ea5", L.chapeuCor2 ?? "#f2c14e", hx, hy, R, t, light);
    if (L.faixa) testeira(p, L.faixa, hx, hy, R, t, true, light, L.hairStyle === "cachos");
    if (ES) { fiosEstilo(p, L, hx, hy, R, t, true, o.fase ?? 0, o.hairSwing ?? 0); chapeuEstilo(p, L, hx, hy, R, t, true, light, fx); }
    if (L.fone) fone(p, L.fone, hx, hy, R, t, light);
    p.rot = prevRot; if (pm !== null) usarMaterial(pm); return;
  }
  if (L.pele) detalhesPele(p, L.pele, L.skin, hx, hy, R, fx, tF, light);
  barbaAtras(p, L.barba, L.barbaCor ?? L.hair, hx, hy, R, fx, tF, light);
  // bochechas
  if (L.blush && !F) for (const s of [-1, 1]) { if (tF * s < -0.6) continue; p.g.save(); p.g.globalAlpha = 0.32; p.poly(ellP(fx + s * 36 * (1 - 0.4 * at), hy + 22, 13, 8), "#ff6f7d", 0); p.g.restore(); }
  // nariz: "c" pequeno; no perfil vira um calombo de papel saindo da cabeça
  const dir = t >= 0 ? 1 : -1;
  if (ES && narizEstilo(p, L, fx, hy, t, light)) { /* nariz próprio */ }
  else if (fem) line(p, bend([fx + 2 * dir + t * 5, hy + 10], [fx + 7 * dir + t * 8, hy + 15], [fx + 1 * dir + t * 4, hy + 19], 6), 3.8, mul(L.skin, [0.62, 0.48, 0.44]));
  else if (AN) line(p, bend([fx + 2 * dir + t * 5, hy + 1], [fx + 9 * dir + t * 9, hy + 14], [fx + 1 * dir + t * 4, hy + 20], 6), 4.5, mul(L.skin, [0.62, 0.48, 0.44]));
  else if (at > 0.6) piece(p, ellP(hx + dir * (R - 3), hy + 12, 13, 11), L.skin, light, { shadow: false, rim: 3 });
  else line(p, bend([fx + 2 * dir, hy + 2], [fx + 8 * dir + t * 6, hy + 14], [fx + 1 * dir, hy + 20], 5), 4.5, mul(L.skin, [0.62, 0.48, 0.44]));
  if (preso) cab3("frente"); else if (!cabeloFrente(p, L, hx, hy, R, t, light)) hair(p, L, hx, hy, R, t, light);
  if (AN && at > 0.12 && !L.capuz) orelhaPerto();
  if (L.capuz) { // capuz levantado: anel de tecido em volta do rosto (furo no meio), cordões caindo
    const g = p.g, fora = ellP(hx - t * 8, hy - 6, R + 24, R + 22, 0, 48), furo = ellP(fx + t * 6, hy + 24, R * 0.82 * (1 - 0.25 * at), R * 0.98, 0, 48);
    // o furo passa da borda de baixo: o capuz emoldura testa e bochechas e fica aberto no queixo
    g.save(); p.path(fora, true); g.clip(); g.shadowColor = "rgba(14,10,30,0.3)"; g.shadowBlur = 8; g.shadowOffsetY = 4;
    g.beginPath(); g.rect(-5000, -5000, 10000, 10000); furo.forEach(([x0, y0], i) => { const [x, y] = p.P(x0, y0); if (i) g.lineTo(x, y); else g.moveTo(x, y); }); g.closePath();
    g.fillStyle = corCapuz; g.fill("evenodd");
    g.shadowColor = "transparent"; rim(p, furo, corCapuz, light, 4); line(p, furo, 2, mul(corCapuz, [0.6, 0.6, 0.7])); g.restore();
    for (const sd of [-1, 1]) if (t * sd > -0.5) line(p, [[fx + t * 6 + sd * R * 0.5, hy + R * 0.78], [fx + t * 6 + sd * R * 0.46, hy + R * 1.25]], 4, "#f4f1ea");
  }
  if (L.hairStyle === "calvicie") brilhoCareca(p, hx, hy, R);
  if (F) { // rosto paramétrico da biblioteca (src/bonecos/rosto.ts)
    const F2: Rosto = { ...(ES ? ajustaFace(F, ES) : F), blush: L.blush ? Math.max(F.blush, 0.65) : F.blush, fx: o.sweat ? { ...F.fx, sweat: Math.max(F.fx.sweat ?? 0, 1) } : F.fx };
    desenhaRosto(p, L, F2, hx, hy, R, fx, tF, light, o.fase ?? 0, o.blink ?? 0);
    if (L.glasses && !L.oculos) oculos(p, "redondo", "#2b2733", fx, hy, tF);
    if (L.patch) eyePatch(p, L.patch, o.patchGlow ?? 0, fx, hy, tF, hx);
  } else {
    eyesBrows(p, L, o, expr, fx, hy, tF, hx);
    mouth(p, expr, fx + t * 6, hy + 40, 22 * (1 - 0.35 * Math.abs(tF)));
    if (o.sweat || expr === "nervous") {
      const sx = hx + (t > 0 ? -1 : 1) * (R - 8), sy = hy - 28;
      piece(p, [[sx, sy - 16], ...bend([sx + 9, sy + 2], [sx, sy + 12], [sx - 9, sy + 2], 6)], "#bfe6ff", light, { shadow: false, rim: 2.5 });
    }
  }
  if (ES) { rostoEstilo(p, L, hx, hy, R, fx, tF, light, t, F?.mouthOpen ?? (["laugh", "grin", "shock", "surprise"].includes(expr) ? 1 : 0)); fiosEstilo(p, L, hx, hy, R, t, false, o.fase ?? 0, o.hairSwing ?? 0); }
  bigode(p, L.barba, L.barbaCor ?? L.hair, fx, hy, tF, light);
  oculos(p, L.oculos, L.oculosCor ?? "#2b2733", fx, hy, tF);
  if (!L.capuz) chapeu(p, L.chapeu, L.chapeuCor ?? "#3a6ea5", L.chapeuCor2 ?? "#f2c14e", hx, hy, R, t, light);
  if (L.faixa) testeira(p, L.faixa, hx, hy, R, t, false, light, L.hairStyle === "cachos");
  if (ES) chapeuEstilo(p, L, hx, hy, R, t, false, light, fx);
  if (o.luzTela) luzTela(p, hx, hy, R, o.luzTela);
  if (L.fone) fone(p, L.fone, hx, hy, R, t, light);
  p.rot = prevRot;
  if (pm !== null) usarMaterial(pm);
};

/** estampas de tecido (desenhe dentro de um clip da peça): listras, xadrez de festa junina, floral, poá, chita, camuflado, degradê */
const estampa = (p: Pen, kind: Estampa, c1: string, c2: string, y0: number, y1: number) => {
  const g = p.g, x0 = -200, x1 = 800;
  switch (kind) {
    case "listras": for (let y = y0; y < y1; y += 28) p.poly([[x0, y], [x1, y], [x1, y + 12], [x0, y + 12]], c2, 0); break;
    case "xadrez":
      g.save(); g.globalAlpha = 0.5;
      for (let y = y0; y < y1; y += 40) p.poly([[x0, y], [x1, y], [x1, y + 16], [x0, y + 16]], c2, 0);
      for (let x = x0; x < x1; x += 40) p.poly([[x, y0], [x + 16, y0], [x + 16, y1], [x, y1]], c2, 0);
      g.restore(); break;
    case "poa": for (let y = y0, r = 0; y < y1; y += 30, r++) for (let x = x0 + (r % 2) * 15; x < x1; x += 30) p.dot(x, y, 5, c2); break;
    case "floral": case "chita": {
      const big = kind === "chita", step = big ? 74 : 50, pr = big ? 13 : 6;
      const cores = big ? ["#c5283d", "#f2c14e", "#3a6ea5"] : [c2];
      for (let y = y0, r = 0; y < y1 + step; y += step, r++) for (let x = x0 + (r % 2) * step * 0.5, i = 0; x < x1; x += step, i++) {
        const col = cores[(i + r) % cores.length];
        if (big) { p.poly(ellP(x + 18, y + 14, 14, 7, 30), "#2e8b57", 0); }
        for (let k = 0; k < 5; k++) { const a = (k / 5) * Math.PI * 2; p.dot(x + Math.cos(a) * pr, y + Math.sin(a) * pr, pr * 0.75, col); }
        p.dot(x, y, pr * 0.55, big ? "#fff3c4" : "#f2c14e");
      }
      break;
    }
    case "camuflado": {
      const rnd = (n: number) => { const v = Math.sin(n * 12.9898) * 43758.5453; return v - Math.floor(v); };
      const cs = [c2, mul(c1, [0.7, 0.72, 0.68]), mix(c1, c2, 0.5)];
      for (let i = 0; i < 70; i++) { const x = x0 + rnd(i) * (x1 - x0), y = y0 + rnd(i + 99) * (y1 - y0); p.poly(ellP(x, y, 18 + rnd(i + 7) * 22, 10 + rnd(i + 3) * 14, rnd(i + 5) * 180, 14), cs[i % 3], 0); }
      break;
    }
    case "degrade": {
      const [, a] = p.P(0, y0), [, b] = p.P(0, y1), gr = g.createLinearGradient(0, a, 0, b);
      gr.addColorStop(0, "rgba(0,0,0,0)"); gr.addColorStop(1, c2); g.save(); g.fillStyle = gr; g.fillRect(-2000, Math.min(a, b) - 10, 5000, Math.abs(b - a) + 20); g.restore(); break;
    }
  }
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

/** cortes em que a orelha aparece */
const ORELHA_A_MOSTRA = ["curto", "espetado", "coque", "careca", "calvicie", "degrade", "raspado", "moicano", "rabo", "coqueAlto", "nago", "crespoCurto", "animeEspetado", "animeGoku"] as string[];
const ehLongo = (h: string) => ["lisoLongo", "franja", "boxBraids", "dreads", "chanel", "cacheado"].includes(h);
/** cabeça vista de trás: o cabelo cobre tudo; girando um pouco, aparece a bochecha */
const nuca = (p: Pen, L: PaperLook, hx: number, hy: number, R: number, t: number, light: number) => {
  const st = L.hairStyle as string, at = Math.abs(t), f = t >= 0 ? 1 : -1, pts: P2[] = [], volta = ["cachos", "blackPower", "afroPuff", "crespoCurto", "cacheado"].includes(st) ? 8 : 0; if (st === "raspado" || st === "careca") return;
  const topo = st === "careca" || st === "calvicie" ? -8 : 0, a0 = 180 - 40, a1 = 360 + lerp(40, -38, at);
  for (let i = 0; i <= 80; i++) { const a = rad(a0 + ((a1 - a0) * i) / 80), q = R + 7 + volta * Math.abs(Math.sin(a * 7)) + (st.includes("spetado") && Math.sin(a) < -0.2 ? 20 * Math.max(0, Math.sin(a * 9)) : 0); pts.push([Math.cos(a) * q, topo ? Math.max(lerp(14, -16, Math.min(1, Math.abs(Math.cos(a)) ** 2.4)), Math.sin(a) * q) : Math.sin(a) * q]); }
  pts.push(...bend([R * lerp(0.78, 0.5, at), lerp(50, 4, at)], [R * 0.1, R * lerp(0.86, 0.7, at)], [-R * 0.78, 50], 8));
  piece(p, pts.map(([x, y]) => [hx + f * x, hy + y] as P2), L.hair, light, { flat: 0.5, rim: 4 });
  for (const k of [-0.4, 0, 0.4]) line(p, bend([hx + k * R * 0.7, hy - R * 0.5], [hx + k * R * 1.1, hy], [hx + k * R, hy + R * 0.4], 6), 2.4, mix(L.hair, "#ffffff", 0.16));
  if (st === "coque") piece(p, ellP(hx - t * 30, hy - R * 0.75, 34, 30), L.hair, light, { rim: 4 });
};

const eyesBrows = (p: Pen, L: PaperLook, o: PaperPose, expr: PExpr, fx: number, hy: number, t: number, cxCab?: number) => {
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
  if (L.patch) eyePatch(p, L.patch, o.patchGlow ?? 0, fx, hy, t, cxCab);
};

/** tapa-olho no estilo pirata: um tapa-olho escuro e liso, preso por duas faixas que passam pela cabeça (uma pela
 *  testa, outra até a orelha). Nada de fio, botão ou lente à mostra: a tecnologia fica escondida. Só a curva amarela
 *  gravada aparece, e aceso ganha uma costura verde-água brilhando na borda */
const eyePatch = (p: Pen, s: -1 | 1, glow: number, fx: number, hy: number, t: number, cxCab?: number) => {
  const at = Math.abs(t), far = t * s < -0.3;
  if (far && at > 0.7) return;
  const k = far ? 1 - 0.45 * at : 1, X = fx + s * 27 * (1 - 0.35 * at), Y = hy - 3, g = p.g;
  const hx = cxCab ?? fx - t * HEAD_R * 0.5, R = HEAD_R, band = "#151b2c";
  // faixas: da borda de cima do tapa-olho, pela testa, até o outro lado da cabeça; e da borda de fora até a orelha
  line(p, bend([X - s * 12 * k, Y - 15], [hx - s * R * 0.2, hy - R * 0.5], [hx - s * R * 0.78, hy - R * 0.62], 8), 6, band);
  line(p, bend([X + s * 17 * k, Y - 8], [X + s * 30 * k, Y - 13], [hx + s * R * 0.88, hy - R * 0.3], 8), 6, band);
  // tapa-olho
  if (glow > 0.01) { g.save(); g.globalAlpha = 0.5 * glow; g.shadowColor = "#5ff0e0"; g.shadowBlur = 24 * glow; p.poly(ellP(X, Y, 24 * k, 22), "#5ff0e0", 0); g.restore(); }
  p.poly(ellP(X, Y, 22 * k, 20), "#1a2238", 0);
  line(p, ellP(X, Y, 22 * k, 20, 0, 32), 3.4, "#0b101c");
  // costura por dentro da borda (escura; acesa, verde-água)
  if (glow > 0.01) { g.save(); g.shadowColor = "#5ff0e0"; g.shadowBlur = 14 * glow; line(p, ellP(X, Y, 16 * k, 14.5, 0, 32), 2, mix("#2b3a5e", "#7ffcef", glow)); g.restore(); }
  else line(p, ellP(X, Y, 16 * k, 14.5, 0, 32), 1.8, "#2b3a5e");
  // a curva amarela gravada
  line(p, bend([X - 8 * k, Y + 5], [X - 1 * k, Y - 4], [X + 7 * k, Y + 5], 6), 2.6, "#ffd400");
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
