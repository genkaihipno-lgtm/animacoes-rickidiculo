// Folhas de teste da biblioteca dos bonecos: expressões (catálogo inteiro no Ivou), aparências (elenco variado),
// materiais e uma demonstração animada das ações com a camada de vida e a boca falando.
import React, { useEffect, useMemo, useRef } from "react";
import { AbsoluteFill, continueRender, delayRender, useCurrentFrame } from "remotion";
import { Pen } from "../videos/pisa/toon";
import { paperHuman, paperHead, PaperLook, PaperPose } from "../videos/microondas/paper";
import { IVOU } from "../videos/ivou5/cast";
import { EXPRESSOES, NOMES_EXPRESSOES, rosto, linhaRosto, NomeExpressao } from "./rosto";
import { PELES, CABELOS, BRASIL } from "./aparencia";
import { POSES, pose, linhaAcoes, somaPose, vida, andar, NomeAcao, NomePose, FPS, Pose, cabeloAuto } from "./movimento";
import { OBJETOS, Objeto } from "./objetos";
import { checarAnatomia, Juntas } from "./anatomia";
import { trilhaVisemas, rostoFalando, Palavra, gestosDaFala, gestoNoQuadro } from "./fala";
import { Material } from "./papel";

const fundo = (g: CanvasRenderingContext2D, w: number, h: number) => {
  const bg = g.createLinearGradient(0, 0, 0, h); bg.addColorStop(0, "#efe6d2"); bg.addColorStop(1, "#d9ccb0");
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
};
const titulo = (g: CanvasRenderingContext2D, s: string, x: number, y: number, size: number, col = "#2a2433") => {
  g.fillStyle = col; g.font = `bold ${size}px Arial`; g.textAlign = "center"; g.fillText(s, x, y);
};
const useCanvas = (w: number, h: number, draw: (g: CanvasRenderingContext2D) => void, deps: unknown[] = []) => {
  const ref = useRef<HTMLCanvasElement>(null);
  const hd = useMemo(() => delayRender("folha"), deps); // eslint-disable-line
  useEffect(() => { const g = ref.current!.getContext("2d")!; g.clearRect(0, 0, w, h); draw(g); continueRender(hd); }, [hd]); // eslint-disable-line
  return <AbsoluteFill><canvas ref={ref} width={w} height={h} /></AbsoluteFill>;
};
const sombraChao = (g: CanvasRenderingContext2D, x: number, y: number, rx: number) => { g.fillStyle = "rgba(40,30,20,0.22)"; g.beginPath(); g.ellipse(x, y, rx, rx * 0.12, 0, 0, Math.PI * 2); g.fill(); };

// ---- 1. expressões ------------------------------------------------------------------------------------------------------
const NOMES_PT: Partial<Record<NomeExpressao, string>> = {
  sorrisoTriste: "sorriso triste", sorrisoForcado: "sorriso forçado", sorrisoNervoso: "sorriso nervoso", vergonhaProfunda: "vergonha profunda",
  planoMaligno: "plano maligno", quaseChorando: "quase chorando", surpresaFeliz: "surpresa feliz", surpresaAssustada: "surpresa assustada",
  menteExplodida: "mente explodida", timido: "tímido", cetico: "cético", sarcastico: "sarcástico", esforco: "esforço", sorrisao: "sorrisão",
  panico: "pânico", admiracao: "admiração", alivio: "alívio", esperancoso: "esperançoso", serio: "sério", melancia: "sorriso de orelha",
  paisagem: "cara de paisagem", ideia: "ideia!", sono: "com sono",
};
export const EXPR_COLS = 8, EXPR_CW = 300, EXPR_CH = 390;
export const EXPR_W = EXPR_COLS * EXPR_CW, EXPR_H = 150 + Math.ceil(NOMES_EXPRESSOES.length / EXPR_COLS) * EXPR_CH;
export const FolhaExpressoes: React.FC = () => useCanvas(EXPR_W, EXPR_H, (g) => {
  fundo(g, EXPR_W, EXPR_H);
  titulo(g, `Biblioteca de expressões: ${NOMES_EXPRESSOES.length} rostos (src/bonecos/rosto.ts)`, EXPR_W / 2, 90, 56);
  NOMES_EXPRESSOES.forEach((n, i) => {
    const cx = (i % EXPR_COLS) * EXPR_CW + EXPR_CW / 2, cy = 150 + Math.floor(i / EXPR_COLS) * EXPR_CH + 215;
    g.save(); g.translate(cx, cy); g.scale(1.25, 1.25);
    paperHead(new Pen(g), IVOU, { face: n, fase: 0.55 }, [0, 0], 0);
    g.restore();
    titulo(g, NOMES_PT[n] ?? n, cx, cy + 150, 27);
  });
});

// ---- 2. aparências ---------------------------------------------------------------------------------------------------------
const pe = (i: number) => PELES[i];
const ELENCO: [string, PaperLook, Pose & PaperPose][] = [
  ["black power, camisa de time", { skin: pe(10).base, blushCol: pe(10).blush, hair: CABELOS.preto, hairStyle: "blackPower", shirt: BRASIL.amarelo, shirt2: BRASIL.verde, time: true, pants: "#22333b", shorts: true, shoes: "#3a6ea5", sole: "#f8f4ea", calcado: "chinelo" }, { ...pose("maosNaCintura"), face: "feliz" }],
  ["tranças, vestido de chita", { skin: pe(8).base, blushCol: pe(8).blush, hair: CABELOS.preto, hair2: "#f2c14e", hairStyle: "boxBraids", shirt: "#f4efe0", estampa: "chita", vestido: true, pants: "#000", shoes: "#c5283d", sole: "#8a3a2a", calcado: "sandalia", brinco: "argola" }, { ...pose("acenando"), face: "sorrisao", turn: -0.2 }],
  ["idoso de bengala", { skin: pe(2).base, hair: CABELOS.branco, hairStyle: "calvicie", barba: "bigodao", barbaCor: CABELOS.branco, sobrancelha: "grisalha", idade: "idoso", bengala: true, oculos: "redondo", shirt: "#dfe6ee", estampa: "xadrez", shirt2: "#3a6ea5", pants: "#5c4a3a", shoes: "#3a2a22", sole: "#1b1410", calcado: "sapato", pele: { rugas: true } }, { ...pose("parado", { armR: [14, -30], handR: "hold" }), face: "desconfiado", turn: 0.25 }],
  ["criança de afro puffs", { skin: pe(7).base, blushCol: pe(7).blush, hair: CABELOS.castanhoEscuro, hair2: "#f4a6c1", hairStyle: "afroPuff", idade: "crianca", shirt: "#f8f4ea", print: "ESCOLA", pants: "#3a6ea5", skirt: true, shoes: "#f8f4ea", sole: "#3a6ea5", mochila: "#c5283d", blush: true }, { ...pose("comemorando", { lift: 0 }), face: "empolgado" }],
  ["entregador", { skin: pe(5).base, hair: CABELOS.preto, hairStyle: "degrade", shirt: "#3b3f52", colete: "#f2c14e", mochilaTermica: "#c5283d", pants: "#22333b", shoes: "#f8f4ea", sole: "#c9c3b8", chapeu: "boneTras", chapeuCor: "#22333b" }, { ...pose("segurando", { armL: [8, -6], handL: "relaxed" }), face: "determinado", turn: 0.3 }],
  ["feirante", { skin: pe(4).base, hair: CABELOS.castanho, hairStyle: "raspado", barba: "cheia", corpo: "gordo", shirt: "#f8f4ea", estampa: "listras", shirt2: "#3a6ea5", avental: "#2e8b57", pants: "#3b4a66", shoes: "#3a3f4a", sole: "#e9e6de", relogio: "#2a2a2a" }, { ...pose("explicando"), face: "rindo" }],
  ["dona de rolos", { skin: pe(1).base, blushCol: pe(1).blush, hair: CABELOS.castanho, hairStyle: "curto", chapeu: "rolos", chapeuCor: "#f4a6c1", chapeuCor2: "#9b7ede", shirt: "#f4a6c1", vestido: true, estampa: "floral", shirt2: "#f8f4ea", pants: "#000", shoes: "#9b7ede", sole: "#5a4a7a", calcado: "chinelo", oculos: "gatinho", oculosCor: "#c5283d" }, { ...pose("apontando"), face: "sarcastico", turn: 0.35 }],
  ["adolescente de moletom", { skin: pe(6).base, hair: CABELOS.castanhoEscuro, hairStyle: "cacheado", idade: "adolescente", shirt: "#3a6ea5", moletom: true, fone: "#2a2a2a", pants: "#3b5b8c", shoes: "#f8f4ea", sole: "#e9724c", calcado: "tenisMola" }, { ...pose("celular"), face: "entediado", headPitch: -6 }],
  ["médica de jaleco", { skin: pe(9).base, hair: CABELOS.preto, hairStyle: "nago", shirt: "#3a6ea5", jacket: "#f4f4f0", jaleco: true, cracha: "#3a6ea5", pants: "#22333b", shoes: "#2a2a2a", sole: "#111", calcado: "sapato" }, { ...pose("contandoDedos"), face: "curioso", turn: -0.2 }],
  ["gestante", { skin: pe(3).base, blushCol: pe(3).blush, hair: CABELOS.ruivo, hairStyle: "lisoLongo", corpo: "gestante", shirt: "#9b7ede", vestido: true, pants: "#000", shoes: "#f2c14e", sole: "#c9a23a", calcado: "sandalia", pele: { sardas: true } }, { ...pose("maoNoPeito"), face: "alivio", turn: 0.45 }],
  ["musculoso de dreads", { skin: pe(11).base, hair: CABELOS.preto, hairStyle: "dreads", corpo: "musculoso", tank: true, shirt: "#e9724c", pants: "#22333b", shorts: true, shoes: "#f2c14e", sole: "#3a3a3a", calcado: "chinelo", corrente: true, tatuagem: true }, { ...pose("bracosCruzados"), face: "convencido" }],
  ["vó de turbante", { skin: pe(10).base, blushCol: pe(10).blush, hair: CABELOS.grisalho, hairStyle: "curto", idade: "idoso", chapeu: "turbante", chapeuCor: "#c5283d", chapeuCor2: "#f2c14e", shirt: "#3a6ea5", vestido: true, estampa: "poa", shirt2: "#f8f4ea", pants: "#000", shoes: "#c5283d", sole: "#5a2a2a", brinco: "argola", pele: { rugas: true } }, { ...pose("suplicando"), face: "feliz", turn: -0.3 }],
  ["dono do bar", { skin: pe(5).base, hair: CABELOS.castanhoEscuro, hairStyle: "calvicie", barba: "bigodao", corpo: "gordo", tank: true, shirt: "#f8f4ea", avental: "#c5283d", pants: "#3b4a66", shorts: true, shoes: "#3a6ea5", sole: "#f8f4ea", calcado: "chinelo" }, { ...pose("maosNaCintura"), face: "orgulhoso" }],
  ["estudante de franja", { skin: pe(0).base, blushCol: pe(0).blush, hair: CABELOS.preto, hairStyle: "franja", oculos: "quadrado", shirt: "#f4a6c1", jacket: "#2e8b57", estampa: "listras", shirt2: "#f8f4ea", pants: "#3b5b8c", shoes: "#f8f4ea", sole: "#c9c3b8", pele: { sardas: true } }, { ...pose("segurando"), face: "timido" }],
  ["vitiligo e moicano", { skin: pe(9).base, hair: CABELOS.rosa, hairStyle: "moicano", pele: { vitiligo: true }, shirt: "#6b7a46", estampa: "camuflado", shirt2: "#3b4a2a", pants: "#3b5b8c", shoes: "#5c4033", sole: "#2a1a10", calcado: "botina", brinco: "ponto" }, { ...pose("sorrateiro"), face: "sorrateiro", turn: 0.5 }],
  ["sertanejo, chapéu de couro", { skin: pe(6).base, hair: CABELOS.preto, hairStyle: "curto", barba: "cavanhaque", chapeu: "chapeuCouro", chapeuCor: "#8a5a2b", chapeuCor2: "#e9c46a", shirt: "#c5283d", estampa: "xadrez", shirt2: "#f2c14e", pants: "#5c4033", shoes: "#8a5a2b", sole: "#3a2a1a", calcado: "botina" }, { ...pose("orgulhoso"), face: "orgulhoso" }],
  ["menino de boné", { skin: pe(8).base, hair: CABELOS.preto, hairStyle: "crespoCurto", idade: "pre", chapeu: "bone", chapeuCor: "#c5283d", shirt: "#2e8b57", pants: "#22333b", shorts: true, shoes: "#3a6ea5", sole: "#f8f4ea", calcado: "chinelo", pele: { curativo: true } }, { ...pose("deOmbros"), face: "sorrisao" }],
  ["coque alto e argolas", { skin: pe(11).base, blushCol: pe(11).blush, lip: pe(11).labio, hair: CABELOS.preto, hair2: "#f2c14e", hairStyle: "coqueAlto", corpo: "alto", shirt: "#e9724c", vestido: true, estampa: "degrade", shirt2: "#c5283d", pants: "#000", shoes: "#f2c14e", sole: "#8a6a2a", calcado: "sandalia", brinco: "argola" }, { ...pose("parado", { armL: [34, -92], handL: "fist" }), face: "paquerador", turn: -0.35 }],
];
export const AP_COLS = 6, AP_CW = 450, AP_CH = 1130;
export const AP_W = AP_COLS * AP_CW, AP_H = 150 + Math.ceil(ELENCO.length / AP_COLS) * AP_CH;
export const FolhaAparencias: React.FC = () => useCanvas(AP_W, AP_H, (g) => {
  fundo(g, AP_W, AP_H);
  titulo(g, "Biblioteca de aparências: corpos, idades, 12 tons de pele, cabelos, roupas e acessórios", AP_W / 2, 90, 54);
  ELENCO.forEach(([n, look, ps], i) => {
    const x0 = (i % AP_COLS) * AP_CW, y0 = 150 + Math.floor(i / AP_COLS) * AP_CH;
    sombraChao(g, x0 + AP_CW / 2, y0 + 975 * 0.95 + 20, 140);
    g.save(); g.translate(x0 + AP_CW / 2 - 300 * 0.95, y0 + 20); g.scale(0.95, 0.95); paperHuman(new Pen(g), look, { ...ps, fase: 0.4 }); g.restore();
    titulo(g, n, x0 + AP_CW / 2, y0 + AP_CH - 50, 34);
  });
});

// ---- 3. materiais ----------------------------------------------------------------------------------------------------------
const MATS: Material[] = ["papel", "cartolina", "feltro", "papelao", "colagem", "giz"];
export const MAT_W = 2700, MAT_H = 1250;
export const FolhaMateriais: React.FC = () => useCanvas(MAT_W, MAT_H, (g) => {
  fundo(g, MAT_W, MAT_H);
  titulo(g, "O mesmo Ivou em 6 materiais (PaperLook.material)", MAT_W / 2, 90, 54);
  MATS.forEach((m, i) => {
    const x0 = i * 450;
    sombraChao(g, x0 + 225, 150 + 975 * 0.95, 140);
    g.save(); g.translate(x0 + 225 - 300 * 0.95, 150); g.scale(0.95, 0.95); paperHuman(new Pen(g), { ...IVOU, material: m }, { ...pose("acenando"), face: "feliz" }); g.restore();
    titulo(g, m === "papelao" ? "papelão" : m === "giz" ? "giz de cera" : m, x0 + 225, MAT_H - 40, 38);
  });
});

// ---- 4. objetos na mão, capuz, sentado e cabelo -----------------------------------------------------------------------------
/** banco simples onde o boneco senta (coordenadas do boneco: chão em 975, assento ~770 para adulto) */
export const banco = (g: CanvasRenderingContext2D, x: number, chao: number, k: number, larg = 300, cor = "#8a5a2b") => {
  const topo = chao - 200 * k;
  g.fillStyle = "rgba(40,30,20,0.25)"; g.fillRect(x - larg * k / 2 + 6 * k, topo + 10 * k, larg * k, 22 * k);
  g.fillStyle = cor; g.fillRect(x - larg * k / 2, topo, larg * k, 26 * k);
  g.fillStyle = "#5c3a1a"; [-1, 1].forEach((s) => g.fillRect(x + s * (larg / 2 - 24) * k - 10 * k, topo + 26 * k, 20 * k, 174 * k));
};
const POSE_OBJ: Partial<Record<Objeto, Pose & PaperPose>> = {
  celular: { ...pose("celular"), luzTela: 1, face: "curioso", headPitch: -8 },
  xicara: { ...pose("parado", { armR: [14, -84], handR: "hold" }), face: "alivio" },
  copo: { ...pose("parado", { armR: [14, -80], handR: "hold" }), face: "feliz" },
  garrafa: { ...pose("parado", { armR: [10, -40], handR: "hold" }), face: "serio" },
  livro: { ...pose("parado", { armR: [16, -96], handR: "hold" }), face: "pensando", headPitch: -6 },
  sacola: { ...pose("parado", { armR: [6, -4], handR: "hold" }), face: "sono" },
  chaves: { ...pose("parado", { armR: [30, -60], handR: "hold" }), face: "sorrateiro" },
  caneta: { ...pose("parado", { armR: [24, -70], handR: "hold" }), face: "pensando" },
  microfone: { ...pose("parado", { armR: [14, -110], handR: "hold" }), face: "empolgado" },
  folha: { ...pose("parado", { armR: [26, -80], handR: "hold" }), face: "surpresa" },
  pao: { ...pose("parado", { armR: [14, -96], handR: "hold" }), face: "feliz" },
  moeda: { ...pose("parado", { armR: [40, -70], handR: "hold" }), face: "convencido" },
  guardaChuva: { ...pose("parado", { armR: [42, 118], handR: "hold" }), face: "serio" },
  controle: { ...pose("parado", { armR: [18, -84], handR: "hold" }), face: "determinado" },
  lupa: { ...pose("parado", { armR: [30, -100], handR: "hold" }), face: "curioso" },
  vassoura: { ...pose("parado", { armR: [10, -30], handR: "hold" }), face: "entediado" },
};
const EXTRA: [string, PaperLook, Pose & PaperPose, boolean][] = [
  ["capuz de frente", { ...ELENCO[7][1], capuz: true }, { ...pose("bracosCruzados"), face: "emburrado" }, false],
  ["capuz 3/4 + xícara", { ...ELENCO[7][1], capuz: true }, { ...POSE_OBJ.xicara!, propR: "xicara", turn: 0.45, face: "sono" }, false],
  ["capuz de lado", { ...ELENCO[7][1], capuz: true }, { ...pose("parado"), turn: 1, face: "serio" }, false],
  ["sentado de frente", ELENCO[9][1], { ...pose("sentado"), face: "alivio" }, true],
  ["sentado 3/4 + celular", ELENCO[13][1], { ...pose("sentado"), ...pose("celular"), sentado: 1, propR: "celular", luzTela: 1, turn: 0.45, face: "rindo", headPitch: -8 }, true],
  ["sentado de lado", ELENCO[1][1], { ...pose("sentado"), turn: 1, face: "feliz" }, true],
  ["rabo: balanço -1", { ...ELENCO[13][1], hairStyle: "rabo" }, { ...pose("parado"), turn: 0.3, hairSwing: -1, face: "feliz" }, false],
  ["rabo: parado", { ...ELENCO[13][1], hairStyle: "rabo" }, { ...pose("parado"), turn: 0.3, hairSwing: 0, face: "feliz" }, false],
];
export const OBJ_COLS = 8, OBJ_CW = 300, OBJ_CH = 600, OBJ_K = 0.5;
export const OBJ_W = OBJ_COLS * OBJ_CW, OBJ_H = 150 + 3 * OBJ_CH;
export const FolhaObjetos: React.FC = () => useCanvas(OBJ_W, OBJ_H, (g) => {
  fundo(g, OBJ_W, OBJ_H);
  titulo(g, "Objetos na mão (propL/propR), capuz, sentado (sentado 0..1) e cabelo balançando (hairSwing)", OBJ_W / 2, 90, 46);
  const cel = (i: number, nome: string, look: PaperLook, ps: PaperPose, comBanco: boolean) => {
    const cx = (i % OBJ_COLS) * OBJ_CW + OBJ_CW / 2, chao = 150 + Math.floor(i / OBJ_COLS) * OBJ_CH + 520;
    if (comBanco) banco(g, cx + ((ps.turn ?? 0) > 0.7 ? -20 : 0), chao, OBJ_K);
    sombraChao(g, cx, chao, 70);
    g.save(); g.translate(cx - 300 * OBJ_K, chao - 975 * OBJ_K); g.scale(OBJ_K, OBJ_K); paperHuman(new Pen(g), look, { ...ps, fase: 0.4 }); g.restore();
    titulo(g, nome, cx, chao + 50, 26);
  };
  OBJETOS.forEach((o, i) => cel(i, o, ELENCO[i % ELENCO.length][1], { ...(POSE_OBJ[o] ?? pose("parado")), propR: o, turn: 0.2 } as PaperPose, false));
  EXTRA.forEach(([n, look, ps, b], i) => cel(16 + i, n, look, ps, b));
});

// ---- 5. anatomia: as mesmas poses girando (frente -> perfil), para conferir camadas e juntas --------------------------------
const ANAT_POSES: [string, NomePose][] = [["braços cruzados", "bracosCruzados"], ["celular", "celular"], ["pensando", "pensando"], ["mãos no rosto", "chorandoRosto"], ["mão no peito", "maoNoPeito"], ["apontando", "apontando"], ["mãos na cintura", "maosNaCintura"]];
const ANAT_GIROS = [0, 0.35, 0.65, 1, -0.65];
export const ANAT_CW = 300, ANAT_CH = 560, ANAT_K = 0.48;
export const ANAT_W = 220 + ANAT_GIROS.length * ANAT_CW, ANAT_H = 150 + ANAT_POSES.length * ANAT_CH;
export const FolhaAnatomia: React.FC = () => useCanvas(ANAT_W, ANAT_H, (g) => {
  fundo(g, ANAT_W, ANAT_H);
  titulo(g, "Anatomia: cada pose girando (turn 0 / 0,35 / 0,65 / 1 / -0,65)", ANAT_W / 2, 90, 46);
  ANAT_POSES.forEach(([nome, np], r) => {
    const chao = 150 + r * ANAT_CH + 500;
    g.fillStyle = "#2a2433"; g.font = "bold 30px Arial"; g.textAlign = "left"; g.fillText(nome, 16, chao - 220);
    ANAT_GIROS.forEach((t, c) => {
      const cx = 220 + c * ANAT_CW + ANAT_CW / 2;
      sombraChao(g, cx, chao, 70);
      g.save(); g.translate(cx - 300 * ANAT_K, chao - 975 * ANAT_K); g.scale(ANAT_K, ANAT_K);
      let jj: Juntas | null = null;
      paperHuman(new Pen(g), np === "celular" ? ELENCO[13][1] : IVOU, { ...pose(np), turn: t, face: "neutro", fase: 0.3, juntas: (j) => { jj = j; }, ...(np === "celular" ? { propR: "celular" as const } : {}) } as PaperPose); g.restore();
      const erros = jj ? checarAnatomia(jj) : ["sem juntas"];
      erros.forEach((e, i) => titulo(g, e, cx, chao + 34 + i * 22, 18, "#c5283d"));
      if (!erros.length) titulo(g, "ok", cx, chao + 34, 18, "#2e8b57");
    });
  });
});

// ---- 6. demonstração animada das ações ------------------------------------------------------------------------------------
export const DEMO_W = 1080, DEMO_H = 1920, DEMO_FRAMES = 15 * FPS;
const FRASE: Palavra[] = [
  ["Isso", 0.3, 0.6], ["aqui", 0.62, 0.95], ["é", 1.0, 1.12], ["a", 1.14, 1.2], ["biblioteca", 1.22, 1.9], ["NOVA", 2.0, 2.5], ["dos", 2.9, 3.05], ["bonecos.", 3.08, 3.7],
  ["Agora", 4.6, 5.0], ["eles", 5.05, 5.3], ["piscam,", 5.35, 5.9], ["respiram", 6.2, 6.8], ["e", 6.85, 6.95], ["mexem", 7.0, 7.4], ["a", 7.42, 7.5], ["boca", 7.55, 8.0], ["sozinhos!", 8.05, 8.9],
  ["São", 10.2, 10.45], ["mais", 10.5, 10.75], ["de", 10.78, 10.9], ["sessenta", 10.95, 11.6], ["caras", 11.65, 12.1], ["diferentes.", 12.15, 13.0],
].map(([text, start, end]) => ({ text: text as string, start: start as number, end: end as number }));
const TRILHA = trilhaVisemas(FRASE), GESTOS = gestosDaFala(FRASE);
type Celula = { nome: string; look: PaperLook; acoes: [number, NomeAcao][]; rostos: [number, NomeExpressao][]; seed: number; extra?: Partial<PaperPose>; banco?: boolean; cabelo?: boolean };
const CELULAS: Celula[] = [
  { nome: "acenar / apontar", look: ELENCO[1][1], acoes: [[10, "acenar"], [90, "apontar"], [200, "acenar"], [300, "darDeOmbros"]], rostos: [[0, "feliz"], [90, "convencido"], [200, "sorrisao"], [300, "confuso"]], seed: 2 },
  { nome: "susto", look: ELENCO[2][1], acoes: [[40, "susto"], [160, "suspiro"], [280, "nao"]], rostos: [[0, "desconfiado"], [40, "surpresaAssustada"], [90, "medo"], [160, "alivio"], [280, "irritado"]], seed: 3 },
  { nome: "comemorar / pular", look: ELENCO[3][1], acoes: [[20, "comemorar"], [120, "pular"], [220, "comemorar"], [330, "pular"]], rostos: [[0, "empolgado"], [120, "surpresaFeliz"], [220, "rindo"], [330, "empolgado"]], seed: 4 },
  { nome: "coçar a cabeça", look: ELENCO[7][1], acoes: [[20, "cocarCabeca"], [130, "cruzarBracos"], [260, "sim"], [330, "cocarCabeca"]], rostos: [[0, "confuso"], [70, "pensando"], [130, "emburrado"], [260, "ideia"], [330, "confuso"]], seed: 5 },
  { nome: "risada", look: ELENCO[5][1], acoes: [[30, "risada"], [150, "risada"], [270, "darDeOmbros"], [360, "risada"]], rostos: [[0, "feliz"], [30, "rindo"], [100, "sorrisao"], [150, "rindo"], [270, "sarcastico"], [360, "rindo"]], seed: 6 },
  { nome: "celular / digitar", look: ELENCO[13][1], acoes: [[0, "usarCelular"], [150, "sim"], [190, "digitar"], [330, "usarCelular"]], rostos: [[0, "entediado"], [120, "surpresa"], [150, "feliz"], [190, "determinado"], [330, "sono"]], seed: 7, extra: { propR: "celular", luzTela: 1 } },
  { nome: "sentar de lado", look: ELENCO[9][1], acoes: [[30, "sentar"], [200, "levantar"], [300, "sentar"]], rostos: [[0, "sono"], [60, "alivio"], [200, "determinado"], [330, "feliz"]], seed: 8, extra: { turn: 1 }, banco: true },
  { nome: "capuz e xícara", look: { ...ELENCO[7][1], capuz: true }, acoes: [[60, "suspiro"], [200, "sim"], [320, "suspiro"]], rostos: [[0, "sono"], [60, "sono"], [200, "feliz"], [320, "sono"]], seed: 10, extra: { propL: "xicara", armL: [14, -84], handL: "hold" } },
  { nome: "rabo balançando", look: { ...ELENCO[13][1], hairStyle: "rabo", skin: PELES[6].base }, acoes: [[20, "pular"], [100, "nao"], [190, "comemorar"], [300, "pular"]], rostos: [[0, "feliz"], [100, "emburrado"], [190, "rindo"]], seed: 12, extra: { turn: 0.35 }, cabelo: true },
];
const corpoDe = (c: Celula, f: number): Pose => {
  const corpo = linhaAcoes([{ f: 0, pose: "parado" }, ...c.acoes.map(([q, a]) => ({ f: q, acao: a, blend: 6 }))], f);
  return { ...somaPose(corpo, vida(f, { seed: c.seed, calma: 0.8 })), ...(c.extra as Pose) };
};
const vivo = (c: Celula, f: number): PaperPose => {
  const r = linhaRosto(c.rostos.map(([q, n]) => ({ f: q, rosto: n, dur: 9, piscar: true })), f);
  const hairSwing = c.cabelo ? cabeloAuto((q) => corpoDe(c, q), f) : undefined;
  return { ...corpoDe(c, f), face: r, fase: f / FPS, hairSwing } as PaperPose;
};
export const DemoAcoes: React.FC = () => {
  const f = useCurrentFrame();
  return useCanvas(DEMO_W, DEMO_H, (g) => {
    fundo(g, DEMO_W, DEMO_H);
    titulo(g, "Biblioteca de movimento (teste)", DEMO_W / 2, 150, 50);
    // falante grande: rosto + boca pela trilha de visemas, gesto na palavra forte, vida
    const emo = linhaRosto([{ f: 0, rosto: "feliz", k: 0.8 }, { f: 120, rosto: "empolgado", k: 0.9 }, { f: 290, rosto: "orgulhoso" }], f);
    const ges = gestoNoQuadro(GESTOS, f);
    let corpo = somaPose(pose("explicando"), vida(f, { seed: 9 }));
    if (ges) corpo = { ...corpo, armR: [36 + 50 * ges.w, -42 + 30 * ges.w], handR: ges.w > 0.5 ? "point" : "open" };
    sombraChao(g, 300 + 60, 1040, 120);
    g.save(); g.translate(60, 180); g.scale(0.88, 0.88);
    paperHuman(new Pen(g), IVOU, { ...corpo, face: rostoFalando(emo, TRILHA, f), fase: f / FPS } as PaperPose); g.restore();
    // andando em perfil (pé travado: o chão anda na mesma distância)
    const dist = (f / FPS) * 1.35, px = 760;
    g.save(); g.strokeStyle = "rgba(60,50,40,0.35)"; g.lineWidth = 4;
    for (let k = -2; k < 8; k++) { const x = 560 + ((k * 80 - (dist * 0.86 * 0.9 * 150) % 80) + 800) % 480; g.beginPath(); g.moveTo(x, 1043); g.lineTo(x + 30, 1043); g.stroke(); }
    g.restore();
    sombraChao(g, px, 1040, 90);
    g.save(); g.translate(px - 300 * 0.62, 1040 - 975 * 0.62); g.scale(0.62, 0.62);
    paperHuman(new Pen(g), ELENCO[4][1], { ...andar(dist, "normal", 1), anat: true, face: linhaRosto([{ f: 0, rosto: "determinado", k: 0.7 }], f), blink: vida(f, { seed: 11 }).blink, fase: f / FPS } as PaperPose);
    g.restore();
    titulo(g, "fala + gestos  |  andar travado na distância", DEMO_W / 2, 1100, 30, "#5a4a3a");
    // grade de 9 ações
    CELULAS.forEach((c, i) => {
      const cx = (i % 3) * 360 + 180, by = 1150 + Math.floor(i / 3) * 250 + 225, k = 0.22;
      if (c.banco) banco(g, cx + 12, by, k);
      sombraChao(g, cx, by, 46);
      g.save(); g.translate(cx - 300 * k, by - 975 * k); g.scale(k, k); paperHuman(new Pen(g), c.look, vivo(c, f)); g.restore();
      titulo(g, c.nome, cx, by + 24, 20, "#5a4a3a");
    });
    g.globalAlpha = 0.35; titulo(g, "@Rickidiculo", DEMO_W - 140, 210, 26); g.globalAlpha = 1;
  }, [f]);
};
void POSES; void EXPRESSOES; void rosto;
