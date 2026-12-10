// LUTAS (relatório "Lutas e poderes de anime"): golpes, defesas, reações, armas, voo de combate, poderes e a
// habilidade nova. Usa o mesmo modelo das ações plus (Acao2: chaves + corpo + fx + eventos), escritas olhando para a
// DIREITA (d = -1 espelha). Só técnica: nenhum golpe, pose ou nome copiado de anime.
//
// Regras que os números abaixo seguem (30 fps):
//  - fases de todo golpe: guarda -> antecipação (2-3× o golpe) -> ATIVO 1-2 q -> hold/hit-stop -> recuperação (a mais longa);
//  - a FORÇA decide tudo junto (tabela FORCA): hit-stop, quadro de impacto, trauma do tremor e a reação de quem apanha;
//  - hit-stop congela OS DOIS (acerto e bloqueio igual); projétil congela só a vítima;
//  - a reação começa no quadro de contato (depois do hit-stop), nunca antes; a cabeça não vira antes do punho chegar;
//  - os bonecos posam "em dois" (passo 2) e a câmera, o tremor e os efeitos andam em um (todo quadro);
//  - quadril e ombro giram 1-2 q antes do braço; o pé de trás firma ou desliza no golpe pesado.
import { E } from "./movimento";
import { clamp } from "./papel";
import { sorteio } from "./efeitos2d";
import { Acao2, Chave2, Corpo, Evento, K, PF, P34, METRO, quadroAcao, quadrosNoAr } from "./acoesPlus";

// ---- força: uma tabela liga hit-stop, impacto, tremor e reação ------------------------------------------------------------
export type Forca = "leve" | "medio" | "pesado" | "final";
export const FORCA: Record<Forca, { hitstop: number; impactoQ: number; trauma: number; recuo: number; reacao: "leve" | "media" | "pesada" | "lancado" }> = {
  leve: { hitstop: 3, impactoQ: 0, trauma: 0.2, recuo: 0.06, reacao: "leve" },
  medio: { hitstop: 5, impactoQ: 0, trauma: 0.4, recuo: 0.3, reacao: "media" },
  pesado: { hitstop: 8, impactoQ: 1, trauma: 0.7, recuo: 1.2, reacao: "lancado" },
  final: { hitstop: 12, impactoQ: 3, trauma: 1, recuo: 2.4, reacao: "lancado" },
};
/** eventos padrão de um acerto no quadro f (onde = "mao" ou "pe") */
const acerto = (f: number, forca: Forca, onde: "mao" | "pe" | "maos" | "arma" = "mao"): Evento[] => {
  const F = FORCA[forca], forcaImp = forca === "leve" ? 0.3 : forca === "medio" ? 0.5 : forca === "pesado" ? 0.75 : 1;
  // arma: o contato é na lâmina (a cena desenha a estrela lá); sem faísca na mão
  if (onde === "arma") return [{ f, tipo: "impacto", forca: forcaImp }, { f, tipo: "hitstop", dur: F.hitstop }];
  return [{ f, tipo: "impacto", forca: forcaImp, onde }, { f, tipo: "hitstop", dur: F.hitstop }, { f, tipo: "faiscas", onde }];
};
/** quadro de contato de um golpe (o primeiro evento "impacto") */
export const quadroContato = (a: Acao2) => (a.eventos ?? []).find((e) => e.tipo === "impacto")?.f ?? 0;
/** hit-stop do golpe */
export const pausaGolpe = (a: Acao2) => (a.eventos ?? []).find((e) => e.tipo === "hitstop")?.dur ?? 0;

// ---- poses base de luta (perfil, olhando para a direita; L = braço/perna perto da câmera) -----------------------------------
/** guarda: punhos na altura do queixo, cotovelos fechados, base afastada, joelhos soltos, peso no meio */
export const GUARDA = PF({ lean: 6, fwdL: [38, 148], fwdR: [26, 140], handL: "fist", handR: "fist", legR: [17, 0.28], legL: [15, 0.2], headPitch: 4 });
const BASE_BAIXA = { legR: [24, 0.5] as [number, number], legL: [22, 0.38] as [number, number] };

/** guarda viva (loop de 24 q): quica nos joelhos, os punhos respiram. Base para "respiro" entre as trocas. */
export const guarda = (): Acao2 => ({
  nome: "guarda", dur: 24, loop: true, chaves: [K(0, GUARDA), K(24, GUARDA)],
  extra: (q) => { const u = (q / 24) * Math.PI * 2; return { corpo: { y: Math.abs(Math.sin(u)) * 6, sy: 1 - Math.abs(Math.sin(u)) * 0.008 }, pose: { fwdL: [Math.sin(u) * 3, Math.sin(u) * 4], fwdR: [Math.sin(u + 1) * 3, Math.sin(u + 1) * 4] } }; },
});

// ==== GOLPES ==============================================================================================================
/** jab (mão da frente): 2-3 antecipação / 1-2 ativo / 2 hold / 4-6 recuperação */
export const jab = (): Acao2 => ({
  nome: "jab", dur: 14,
  chaves: [K(0, GUARDA), K(2, PF({ ...GUARDA, lean: 3, fwdL: [28, 132] })), K(4, PF({ ...GUARDA, lean: 12, fwdL: [90, 90], fwdR: [24, 146] }), { sx: 1.03 }, { esticar: 1 }, E.inQuad),
    K(5, undefined, { sx: 1 }, { esticar: 0 }), K(7, undefined), K(14, GUARDA, undefined, undefined, E.inOut)],
  eventos: acerto(4, "leve"),
});
/** direto (mão de trás): o quadril gira 1-2 q antes do braço, o pé de trás pivota, tronco inclina 10-15° */
export const direto = (): Acao2 => ({
  nome: "direto", dur: 24,
  chaves: [K(0, GUARDA), K(4, PF({ ...GUARDA, lean: 0, fwdR: [18, 120], legL: [18, 0.3] })), K(6, PF({ ...GUARDA, lean: 10, fwdR: [55, 100], legL: [20, 0.1] }), undefined, undefined, E.inQuad),
    K(7, PF({ ...GUARDA, lean: 16, fwdR: [92, 92], fwdL: [20, 150], legL: [24, 0], legR: [20, 0.32] }), { sx: 1.05 }, { esticar: 1 }, E.inQuad),
    K(8, undefined, { sx: 1 }, { esticar: 0 }), K(11, undefined), K(24, GUARDA, undefined, undefined, E.inOut)],
  eventos: acerto(7, "medio"),
});
/** gancho de baixo (uppercut): agacha com o punho atrás do quadril e termina com o corpo esticado para cima.
 *  `avanco` (m): entra no golpe dando um passo (para alcançar quem está longe) */
export const uppercut = (o: { avanco?: number } = {}): Acao2 => ({
  nome: "uppercut", dur: 32,
  extra: o.avanco ? (q) => ({ corpo: { x: (o.avanco ?? 0) * METRO * E.inOut(clamp(q / 10, 0, 1)) } }) : undefined,
  chaves: [K(0, GUARDA), K(7, PF({ ...GUARDA, lean: 18, fwdR: [-30, 40], ...BASE_BAIXA }), { sy: 0.95 }, undefined, E.inOut),
    K(10, PF({ ...GUARDA, lean: -6, fwdR: [150, 176], fwdL: [24, 150], legR: [14, 0.05], legL: [16, 0] }), { sy: 1.05, y: -16 }, { esticar: 0.7 }, E.inQuad),
    K(11, undefined, { sy: 1 }, { esticar: 0 }), K(16, undefined, { y: -12 }), K(32, GUARDA, { y: 0 }, undefined, E.inOut)],
  eventos: acerto(10, "pesado"),
});
/** chute giratório (perna da frente sobe engatilhada e estica): 6-10 / 2-3 / 4 / 10-12, 1 q de smear no arco */
export const chuteGiratorio = (): Acao2 => ({
  nome: "chuteGiratorio", dur: 34,
  chaves: [K(0, GUARDA), K(4, PF({ ...GUARDA, lean: 4, legR: [30, 0.6] })), K(8, PF({ ...GUARDA, lean: -14, legR: [74, 1.1], legL: [6, 0.12], fwdL: [50, 120], fwdR: [-20, 30] }), undefined, undefined, E.inOut),
    K(10, PF({ ...GUARDA, lean: -26, legR: [96, 0.04], legL: [4, 0.08], fwdL: [40, 100], fwdR: [-35, 0] }), undefined, undefined, E.inQuad),
    K(15, undefined), K(20, PF({ ...GUARDA, lean: -12, legR: [62, 1.0], legL: [6, 0.12] }), undefined, undefined, E.inOut), K(34, GUARDA, undefined, undefined, E.inOut)],
  eventos: [...acerto(10, "pesado", "pe"), { f: 8, tipo: "poeira", forca: 0.3 }],
});
/** voadora: corre/agacha, sai do chão, segura a pose no ar com a perna esticada e move o boneco inteiro */
export const voadora = (o: { dist?: number } = {}): Acao2 => {
  const dist = o.dist ?? 2.2, T = quadrosNoAr(0.7), s = 9;
  const noAr = PF({ lean: -12, legR: [84, 0.03], legL: [40, 1.15], fwdL: [70, 120], fwdR: [-40, 10], handL: "fist", handR: "fist" });
  return {
    nome: "voadora", dur: s + T + 16,
    chaves: [K(0, GUARDA), K(s - 1, PF({ ...GUARDA, lean: 16, ...BASE_BAIXA }), { sy: 0.92 }, undefined, E.inOut), K(s + 3, noAr, { sy: 1.04 }, { linhas: 0.8, linhasAng: 0 }, E.outQuad),
      K(s + T - 2, noAr, { sy: 1 }, { linhas: 0.5 }), K(s + T, PF({ ...GUARDA, lean: 14, ...BASE_BAIXA }), { sy: 0.9 }, { linhas: 0 }, E.linear), K(s + T + 4, undefined, { sy: 1 }), K(s + T + 16, GUARDA, undefined, undefined, E.inOut)],
    eventos: [{ f: s, tipo: "poeira", forca: 0.7, dir: -1 }, ...acerto(s + Math.round(T * 0.55), "pesado", "pe"), { f: s + T, tipo: "poeira", forca: 0.8 }],
    extra: (q) => { const u = clamp((q - s) / T, 0, 1); return { corpo: { y: q > s && q < s + T ? -4 * u * (1 - u) * 0.7 * METRO : 0, x: dist * METRO * E.outQuad(u) } }; },
  };
};
/** investida com soco: agacha 3-4, avança 3-6 com rastro, acerta, desliza 3-4 e recupera */
export const investida = (o: { dist?: number } = {}): Acao2 => {
  const dist = o.dist ?? 2.5, a = 4, b = 9;
  return {
    nome: "investida", dur: 30,
    chaves: [K(0, GUARDA), K(a, PF({ ...GUARDA, lean: 20, ...BASE_BAIXA, fwdR: [-20, 60] }), { sy: 0.94 }, undefined, E.inOut),
      K(a + 1, PF({ ...GUARDA, lean: 30, fwdR: [-30, 50], legR: [36, 0.2], legL: [40, 0.05] }), { sy: 1 }, { rastro: 1, linhas: 1, linhasAng: 0 }),
      K(b, PF({ ...GUARDA, lean: 22, fwdR: [92, 92], fwdL: [20, 150], legR: [30, 0.3], legL: [30, 0.02] }), { sx: 1.06 }, { esticar: 1, rastro: 0.6, linhas: 0.6 }, E.inQuad),
      K(b + 1, undefined, { sx: 1 }, { esticar: 0, rastro: 0.2, linhas: 0 }), K(b + 6, undefined, undefined, { rastro: 0 }), K(30, GUARDA, undefined, undefined, E.inOut)],
    eventos: [{ f: a, tipo: "poeira", forca: 0.9, dir: -1 }, ...acerto(b, "pesado"), { f: b + 2, tipo: "poeira", forca: 0.5, dir: -1 }],
    extra: (q) => ({ corpo: { x: dist * METRO * (q < a ? 0 : q < b ? E.inQuad((q - a) / (b - a)) * 0.94 : 0.94 + 0.06 * E.outCubic(clamp((q - b) / 6, 0, 1))) } }),
  };
};

// ==== DEFESA ==============================================================================================================
const BLOQUEIO_POSE = PF({ lean: -6, fwdL: [62, 168], fwdR: [52, 172], handL: "fist", handR: "fist", legR: [20, 0.38], legL: [18, 0.32], headPitch: 8 });
/** bloqueio: antebraços cruzados na frente do rosto. Quando o golpe chega (q `chega`), congela junto (hit-stop igual) e
 *  DEPOIS desliza para trás 4-8 q com poeira nos pés, e volta para a guarda. */
export const bloqueio = (o: { chega?: number; forca?: Forca } = {}): Acao2 => {
  const c = o.chega ?? 6, F = FORCA[o.forca ?? "medio"], desl = 0.12 + F.recuo * 0.12;
  return {
    nome: "bloqueio", dur: c + 22,
    chaves: [K(0, GUARDA), K(c - 3, BLOQUEIO_POSE, undefined, undefined, E.outBack), K(c, BLOQUEIO_POSE, { x: 0 }), K(c + 1, PF({ ...BLOQUEIO_POSE, lean: -12 }), { sx: 0.97 }),
      K(c + 7, PF({ ...BLOQUEIO_POSE, lean: -8 }), { x: -desl * METRO, sx: 1 }, undefined, E.outCubic), K(c + 22, GUARDA, { x: -desl * METRO }, undefined, E.inOut)],
    eventos: [{ f: c, tipo: "hitstop", dur: F.hitstop }, { f: c, tipo: "faiscas", onde: "mao" }, { f: c + 1, tipo: "poeira", forca: 0.5, dir: -1 }],
  };
};
/** desvio para trás (pulinho de 0,4-0,6 m): 2 de antecipação, 4 no ar, 2 de squash, recupera */
export const esquivaTras = (o: { dist?: number } = {}): Acao2 => {
  const dist = o.dist ?? 0.5;
  return {
    nome: "esquivaTras", dur: 18,
    chaves: [K(0, GUARDA), K(2, PF({ ...GUARDA, lean: -4, ...BASE_BAIXA }), { sy: 0.95 }), K(4, PF({ ...GUARDA, lean: -16, legR: [30, 0.2], legL: [6, 0.4] }), { sy: 1.03 }, undefined, E.outQuad),
      K(7, PF({ ...GUARDA, lean: 2, ...BASE_BAIXA }), { sy: 0.94 }), K(9, undefined, { sy: 1 }), K(18, GUARDA, undefined, undefined, E.inOut)],
    eventos: [{ f: 7, tipo: "poeira", forca: 0.4, dir: 1 }],
    extra: (q) => { const u = clamp((q - 2) / 5, 0, 1); return { corpo: { x: -dist * METRO * E.outQuad(u), y: q > 2 && q < 7 ? -4 * u * (1 - u) * 40 : 0 } }; },
  };
};
/** abaixar do golpe alto: 2-3 descendo, segura enquanto o golpe passa (`segura` q), 4 subindo */
export const esquivaBaixo = (o: { segura?: number } = {}): Acao2 => {
  const h = o.segura ?? 8;
  const baixo = PF({ ...GUARDA, lean: 24, legR: [34, 0.85], legL: [26, 0.7], headPitch: -6 });
  return { nome: "esquivaBaixo", dur: 3 + h + 8, chaves: [K(0, GUARDA), K(3, baixo, { sy: 0.86 }, undefined, E.outQuad), K(3 + h, baixo, { sy: 0.86 }), K(3 + h + 4, GUARDA, { sy: 1.02 }, undefined, E.inOut), K(3 + h + 8, GUARDA, { sy: 1 })] };
};

// ==== REAÇÕES (proporcionais à força) =======================================================================================
/** reação leve: cabeça/tronco 10-20° para trás em 2 q, volta em 4-6. Desliza quase nada. */
export const reacaoLeve = (): Acao2 => ({
  nome: "reacaoLeve", dur: 12,
  chaves: [K(0, GUARDA), K(2, PF({ ...GUARDA, lean: -12, headPitch: -14, headTilt: -6 }), { x: -0.03 * METRO }, undefined, E.outQuad), K(8, PF({ ...GUARDA, lean: 2 }), { x: -0.05 * METRO }, undefined, E.inOut), K(12, GUARDA, { x: -0.05 * METRO })],
});
/** reação média: tronco dobra 25-40°, um passo para trás, desliza 20-60 px em 6-8 q (ease-out) */
export const reacaoMedia = (): Acao2 => ({
  nome: "reacaoMedia", dur: 22,
  chaves: [K(0, GUARDA), K(2, PF({ lean: 30, fwdL: [20, 60], fwdR: [10, 40], handL: "open", handR: "open", legR: [8, 0.3], legL: [26, 0.2], headPitch: 10 }), { x: -0.05 * METRO }, undefined, E.outQuad),
    K(8, PF({ lean: 22, fwdL: [24, 70], fwdR: [16, 60], handL: "open", handR: "open", legR: [14, 0.35], legL: [22, 0.3] }), { x: -0.3 * METRO }, undefined, E.outCubic), K(22, GUARDA, { x: -0.3 * METRO }, undefined, E.inOut)],
  eventos: [{ f: 3, tipo: "poeira", forca: 0.4, dir: 1 }],
});
/** lançado (golpe pesado/finalização): sai do chão, gira com a cabeça atrasada, parábola de 12-20 q, squash de 1 q,
 *  quique de 10-20%, poeira, fica caído e levanta. `dist` em m (para trás). */
export const lancado = (o: { dist?: number; alt?: number; caido?: number } = {}): Acao2 => {
  const dist = o.dist ?? 2.2, alt = o.alt ?? 0.8, T = quadrosNoAr(alt), Q = Math.round(T * 0.35), caido = o.caido ?? 20, t1 = 2 + T, t2 = t1 + Q, t3 = t2 + caido;
  const voando = PF({ lean: -10, fwdL: [120, 150], fwdR: [140, 170], handL: "open", handR: "open", legR: [40, 0.5], legL: [-10, 0.3], headPitch: 16 });
  const deitado = PF({ fwdL: [150, 160], fwdR: [160, 170], handL: "open", handR: "open", legR: [10, 0.2], legL: [6, 0.1], headPitch: 4 });
  return {
    nome: "lancado", dur: t3 + 26,
    chaves: [K(0, GUARDA), K(2, voando, { rot: -20 }, undefined, E.outQuad), K(t1 - 1, voando, { rot: -78 }), K(t1, deitado, { rot: -90, chao: 1, sy: 0.85 }, undefined, E.linear), K(t1 + 1, undefined, { sy: 1 }),
      K(t2, deitado, { rot: -90, chao: 1 }), K(t3, deitado, { rot: -90, chao: 1 }),
      K(t3 + 12, PF({ lean: 30, legR: [70, 1.1], legL: [40, 1], fwdL: [10, 10], fwdR: [-20, -10], handL: "open", handR: "open" }), { rot: -30, chao: 1 }, undefined, E.inOut),
      K(t3 + 26, GUARDA, { rot: 0, chao: 0 }, undefined, E.inOut)],
    eventos: [{ f: t1, tipo: "poeira", forca: 1.1 }, { f: t1, tipo: "tremor", forca: 0.35 }, { f: t2, tipo: "poeira", forca: 0.5 }],
    extra: (q) => {
      const u = clamp((q - 2) / T, 0, 1), ub = clamp((q - t1) / Q, 0, 1);
      const y = q > 2 && q < t1 ? -4 * u * (1 - u) * alt * METRO : q >= t1 && q < t2 ? -4 * ub * (1 - ub) * alt * 0.15 * METRO : 0;
      const x = -dist * METRO * (q < t1 ? E.outQuad(u) * 0.85 : 0.85 + 0.15 * E.outQuad(ub));
      return { corpo: { x, y } };
    },
  };
};

// ==== ARMAS (o desenho da arma está em armas.ts: desenharArma, presa às mãos) =================================================
/** guarda de duas mãos (lâmina/bastão): a mão da frente perto da guarda, a de trás logo atrás */
export const GUARDA_ARMA = PF({ lean: 4, fwdL: [44, 112], fwdR: [36, 104], handL: "fist", handR: "fist", legR: [18, 0.25], legL: [16, 0.2] });
/** corte de cima para baixo com as duas mãos: ergue (5), desce (2 ativos), segura (2-3), recupera (6-8). Rastro de 4-7 q. */
export const corteDuasMaos = (): Acao2 => ({
  nome: "corteDuasMaos", dur: 30,
  chaves: [K(0, GUARDA_ARMA, undefined, { punho: 0 }), K(6, PF({ ...GUARDA_ARMA, lean: -6, fwdL: [150, 112], fwdR: [140, 106] }), undefined, { punho: -30 }, E.inOut),
    K(8, PF({ ...GUARDA_ARMA, lean: 14, fwdL: [80, 40], fwdR: [80, 45], legR: [26, 0.4], legL: [22, 0.1] }), undefined, { punho: 74 }, E.inQuad),
    K(11, undefined, undefined, { punho: 78 }), K(19, PF({ ...GUARDA_ARMA, fwdL: [62, 76], fwdR: [60, 88] }), undefined, { punho: 40 }, E.inOut), K(30, GUARDA_ARMA, undefined, { punho: 0 }, E.inOut)],
  eventos: acerto(8, "medio", "arma"),
});
/** guarda de lança/bastão: mão da frente esticada guiando, mão de trás perto do quadril (afastadas 0,3-0,6 m) */
export const GUARDA_HASTE = PF({ lean: 4, fwdL: [58, 84], fwdR: [-30, 50], handL: "fist", handR: "fist", legR: [20, 0.28], legL: [18, 0.2] });
/** estocada (lança, lâmina): a mão da frente guia, a de trás empurra; o corpo inteiro avança 0,4 m */
export const estocada = (): Acao2 => ({
  nome: "estocada", dur: 26,
  chaves: [K(0, GUARDA_HASTE), K(5, PF({ ...GUARDA_HASTE, lean: -4, fwdL: [44, 80], fwdR: [-44, 40] }), undefined, undefined, E.inOut),
    K(8, PF({ ...GUARDA_HASTE, lean: 18, fwdL: [88, 90], fwdR: [24, 86], legR: [34, 0.35], legL: [30, 0.02] }), { x: 0.4 * METRO }, undefined, E.inQuad),
    K(12, undefined), K(26, GUARDA_HASTE, { x: 0.25 * METRO }, undefined, E.inOut)],
  eventos: acerto(8, "medio", "arma"),
});
/** tiro de pistola (braço esticado, cano no eixo do antebraço): 0-2 / clarão 1 q / pico 2 / volta 3-4.
 *  O recuo é o braço subindo 10-20° e o pulso dobrando (a cena passa `giro` para a arma: use `recuoTiro`). */
export const tiroPistola = (o: { tiros?: number } = {}): Acao2 => {
  const n = o.tiros ?? 3, mira = PF({ lean: 2, fwdL: [90, 90], fwdR: [-6, 10], handL: "hold", handR: "relaxed", legR: [14, 0.12], legL: [12, 0.08], headPitch: 0 });
  const ch: Chave2[] = [K(0, PF()), K(8, mira, undefined, undefined, E.outBack)];
  const ev: Evento[] = [];
  for (let i = 0; i < n; i++) { const f = 12 + i * 9; ch.push(K(f, mira), K(f + 2, PF({ ...mira, fwdL: [102, 104], lean: -2 }), undefined, undefined, E.outQuad), K(f + 6, mira, undefined, undefined, E.inOut)); ev.push({ f, tipo: "tremor", forca: 0.12 }); }
  ch.push(K(12 + n * 9 + 10, PF(), undefined, undefined, E.inOut));
  return { nome: "tiroPistola", dur: 12 + n * 9 + 10, chaves: ch, eventos: ev };
};
/** quadros de tiro da pistola (para o clarão e o projétil) */
export const quadrosTiro = (a: Acao2) => (a.eventos ?? []).filter((e) => e.tipo === "tremor").map((e) => e.f);
/** rifle: coronha no ombro, mão da frente sob o guarda-mão, cotovelo de apoio para baixo; recuo vai para o ombro */
export const tiroRifle = (): Acao2 => {
  const mira = PF({ lean: 4, fwdL: [74, 86], fwdR: [30, 120], handL: "hold", handR: "hold", legR: [18, 0.2], legL: [16, 0.12], headPitch: 2 });
  return {
    nome: "tiroRifle", dur: 44,
    chaves: [K(0, PF({ fwdL: [40, 120], fwdR: [30, 130], handL: "hold", handR: "hold" })), K(10, mira, undefined, undefined, E.inOut), K(20, mira), K(22, PF({ ...mira, lean: -4 }), { x: -0.06 * METRO }, undefined, E.outQuad), K(30, mira, { x: -0.04 * METRO }, undefined, E.inOut), K(44, mira, { x: -0.04 * METRO })],
    eventos: [{ f: 20, tipo: "tremor", forca: 0.3 }, { f: 21, tipo: "poeira", forca: 0.3, dir: -1 }],
  };
};
/** escudo no antebraço: ergue em 2-4 q, aguenta (hit-stop igual ao golpe) e é empurrado */
export const bloqueioEscudo = (o: { chega?: number; forca?: Forca } = {}): Acao2 => {
  const c = o.chega ?? 8, F = FORCA[o.forca ?? "medio"], alto = PF({ lean: 8, fwdL: [80, 150], fwdR: [20, 130], handL: "fist", handR: "fist", legR: [24, 0.4], legL: [22, 0.3] });
  return {
    nome: "bloqueioEscudo", dur: c + 20,
    chaves: [K(0, GUARDA), K(c - 4, alto, undefined, undefined, E.outBack), K(c, alto), K(c + 6, PF({ ...alto, lean: 2 }), { x: -(0.1 + F.recuo * 0.1) * METRO }, undefined, E.outCubic), K(c + 20, alto, { x: -(0.1 + F.recuo * 0.1) * METRO }, undefined, E.inOut)],
    eventos: [{ f: c, tipo: "hitstop", dur: F.hitstop }, { f: c, tipo: "faiscas", onde: "mao" }, { f: c + 1, tipo: "poeira", forca: 0.5, dir: -1 }],
  };
};
/** arremesso de disco de costas da mão: quadril -> ombro -> cotovelo -> pulso; solta com o braço esticado (evento "solta") */
export const lancarDisco = (): Acao2 => ({
  nome: "lancarDisco", dur: 30,
  chaves: [K(0, PF({ fwdL: [30, 60], handL: "hold" })), K(7, PF({ lean: -10, fwdL: [60, -40], handL: "hold", legR: [20, 0.3], legL: [18, 0.2] }), undefined, undefined, E.inOut),
    K(10, PF({ lean: 12, fwdL: [92, 90], handL: "open", legR: [26, 0.35], legL: [24, 0.05] }), undefined, { esticar: 0.6 }, E.inQuad), K(11, undefined, undefined, { esticar: 0 }), K(18, undefined), K(30, PF(), undefined, undefined, E.inOut)],
  eventos: [{ f: 10, tipo: "solta" }],
});

// ==== VOO DE COMBATE =========================================================================================================
const NO_AR = (y: number) => ({ y: -y * METRO });
/** pairar em guarda (loop de 40 q): sobe e desce 2-4% da altura, pés soltos com as pontas para baixo */
export const guardaAerea = (o: { alt?: number } = {}): Acao2 => ({
  nome: "guardaAerea", dur: 40, loop: true,
  chaves: [K(0, PF({ ...GUARDA, legR: [14, 0.5], legL: [-6, 0.45] }), NO_AR(o.alt ?? 1.2), { aura: 0.25 }), K(40, undefined)],
  extra: (q) => { const u = (q / 40) * Math.PI * 2; return { corpo: { y: Math.sin(u) * 14 }, pose: { legR: [Math.sin(u - 0.9) * 4, 0], legL: [Math.sin(u - 1.3) * 4, 0] } }; },
});
/** investida aérea: ombro na frente, corpo quase horizontal, 4-8 q de avanço com cone de vapor no 1º quadro (evento "pop") */
export const investidaAerea = (o: { dist?: number; alt?: number } = {}): Acao2 => {
  const dist = o.dist ?? 3, alt = o.alt ?? 1.2, a = 5, b = 11;
  const avanco = PF({ fwdL: [150, 160], fwdR: [-10, 0], handL: "fist", handR: "fist", legR: [-6, 0.1], legL: [-2, 0.3] });
  return {
    nome: "investidaAerea", dur: 32,
    chaves: [K(0, PF({ ...GUARDA, legR: [14, 0.5], legL: [-6, 0.45] }), NO_AR(alt)), K(a, PF({ ...GUARDA, lean: -10, legR: [40, 1], legL: [30, 1] }), { ...NO_AR(alt), sy: 0.93 }, undefined, E.inOut),
      K(a + 2, avanco, { ...NO_AR(alt), rot: 70, sy: 1 }, { rastro: 1, linhas: 1, linhasAng: 0 }, E.outQuad), K(b, avanco, { ...NO_AR(alt), rot: 72 }, { rastro: 0.5, linhas: 0.6 }),
      K(b + 6, PF({ ...GUARDA, lean: -18, legR: [40, 0.3], legL: [20, 0.3] }), { ...NO_AR(alt), rot: 0 }, { rastro: 0, linhas: 0 }, E.outCubic), K(32, PF({ ...GUARDA, legR: [14, 0.5], legL: [-6, 0.45] }), NO_AR(alt), undefined, E.inOut)],
    eventos: [{ f: a + 1, tipo: "pop", onde: "corpo" }, { f: a + 1, tipo: "tremor", forca: 0.25 }],
    extra: (q) => ({ corpo: { x: dist * METRO * (q < a ? 0 : q < b ? E.outQuad((q - a) / (b - a)) * 0.92 : 0.92 + 0.08 * E.outCubic(clamp((q - b) / 6, 0, 1))) } }),
  };
};
/** soco aéreo: sem chão para empurrar, a força vem da TORÇÃO do tronco (o corpo gira para trás enquanto o braço vai) */
export const socoAereo = (o: { alt?: number } = {}): Acao2 => {
  const alt = o.alt ?? 1.2;
  return {
    nome: "socoAereo", dur: 26,
    chaves: [K(0, PF({ ...GUARDA, legR: [14, 0.5], legL: [-6, 0.45] }), NO_AR(alt)), K(5, PF({ ...GUARDA, lean: -14, fwdR: [10, 110], legR: [40, 0.9], legL: [-20, 0.4] }), { ...NO_AR(alt), rot: -8 }, undefined, E.inOut),
      K(7, PF({ ...GUARDA, lean: 20, fwdR: [94, 94], fwdL: [10, 150], legR: [-20, 0.3], legL: [30, 0.6] }), { ...NO_AR(alt), rot: 10 }, { esticar: 1 }, E.inQuad),
      K(8, undefined, undefined, { esticar: 0 }), K(12, undefined), K(26, PF({ ...GUARDA, legR: [14, 0.5], legL: [-6, 0.45] }), { ...NO_AR(alt), rot: 0 }, undefined, E.inOut)],
    eventos: acerto(7, "medio"),
  };
};
/** mergulho com soco no chão: de `alt` m, punho para baixo, chega rápido e abre cratera (evento "rachadura" + "choque") */
export const mergulho = (o: { alt?: number } = {}): Acao2 => {
  const alt = o.alt ?? 3, T = 9;
  const desce = PF({ fwdL: [10, -10], fwdR: [-30, -20], handL: "fist", handR: "open", legR: [10, 0.6], legL: [-10, 0.5], lean: 10 });
  const pouso = PF({ legR: [66, 1], legL: [62, 1], lean: 42, fwdL: [4, -4], fwdR: [-70, -40], handL: "fist", handR: "open", headPitch: -8 });
  return {
    nome: "mergulho", dur: 50,
    chaves: [K(0, PF({ ...GUARDA, fwdL: [160, 170] }), NO_AR(alt)), K(4, desce, { ...NO_AR(alt + 0.2), rot: 20 }, undefined, E.inOut), K(4 + T, pouso, { y: 0, rot: 0, chao: 1, sy: 0.88 }, { rastro: 0.8, linhas: 1, linhasAng: Math.PI / 2 }, E.inQuad),
      K(4 + T + 2, undefined, { sy: 1 }, { rastro: 0, linhas: 0 }), K(36, pouso, { chao: 1 }), K(50, GUARDA, { chao: 0 }, undefined, E.inOut)],
    eventos: [{ f: 4 + T, tipo: "impacto", forca: 0.9 }, { f: 4 + T, tipo: "hitstop", dur: 8 }, { f: 4 + T, tipo: "choque", forca: 1 }, { f: 4 + T, tipo: "rachadura" }, { f: 4 + T, tipo: "poeira", forca: 1.6 }],
  };
};

// ==== PODERES ================================================================================================================
/** carregar poder em 6 etapas: base (firma os pés), puxa (energia sugada), cresce (tremor + aura), pico (segura branco),
 *  e a cena dispara com `disparoFeixe`. `dur` = carga total. A cena desenha cargaParticulas e auraChama com fx.aura. */
export const carregarPoder = (o: { dur?: number } = {}): Acao2 => {
  const c = o.dur ?? 50;
  const base = PF({ lean: 4, fwdL: [30, 70], fwdR: [20, 60], handL: "fist", handR: "fist", ...BASE_BAIXA, headPitch: -4 });
  const pico = PF({ lean: -4, fwdL: [24, 20], fwdR: [18, 10], handL: "fist", handR: "fist", legR: [26, 0.55], legL: [24, 0.45], headPitch: -12 });
  return {
    nome: "carregarPoder", dur: c + 10,
    chaves: [K(0, GUARDA), K(8, base, { sy: 0.97 }, { aura: 0 }, E.inOut), K(c - 6, pico, { sy: 1.02 }, { aura: 1, brilhoMao: 0.6 }, E.inQuad), K(c + 10, pico, undefined, { aura: 1, brilhoMao: 1 })],
    eventos: [{ f: 8, tipo: "poeira", forca: 0.5 }, { f: c - 6, tipo: "choque", forca: 0.6 }, { f: c - 6, tipo: "tremor", forca: 0.4 }],
    extra: (q) => { const k = clamp((q - 8) / (c - 14), 0, 1); return { pose: { lean: (sorteio(31, q >> 1) - 0.5) * k * 3, lift: (sorteio(32, q >> 1) - 0.5) * k * 3 } }; },
  };
};
/** disparo de feixe: um braço esticado com a palma aberta, a outra mão segurando o pulso; o recuo empurra o corpo e os pés
 *  deslizam para trás. Durante `segura` q o feixe fica ligado (fx.raio). Cor e alcance vêm da cena (OpDesenho). */
export const disparoFeixe = (o: { segura?: number } = {}): Acao2 => {
  const s = o.segura ?? 30, mira = PF({ lean: 10, fwdL: [90, 90], fwdR: [70, 88], handL: "open", handR: "fist", legR: [34, 0.45], legL: [36, 0.1] });
  return {
    nome: "disparoFeixe", dur: 8 + s + 16,
    chaves: [K(0, PF({ ...mira, fwdL: [40, 60], fwdR: [30, 60], lean: -4 })), K(6, mira, undefined, { raio: 0 }, E.outBack), K(8, mira, { x: 0 }, { raio: 1, aura: 0.7 }, E.linear),
      K(14, PF({ ...mira, lean: 4 }), { x: -0.25 * METRO }, undefined, E.outCubic), K(8 + s, undefined, { x: -0.35 * METRO }, { raio: 1, aura: 0.6 }), K(8 + s + 5, undefined, undefined, { raio: 0, aura: 0 }), K(8 + s + 16, GUARDA, { x: -0.35 * METRO }, undefined, E.inOut)],
    eventos: [{ f: 8, tipo: "impacto", forca: 0.7, onde: "mao" }, { f: 8, tipo: "tremor", forca: 0.5 }, ...[9, 12, 15, 18].map((f) => ({ f, tipo: "poeira" as const, forca: 0.6, dir: -1 }))],
    extra: (q) => (q > 8 && q < 8 + s ? { pose: { lean: (sorteio(33, q >> 1) - 0.5) * 2 } } : {}),
  };
};
/** lançar orbe: arremesso por cima do ombro (quadril -> ombro -> braço), solta no evento "solta" */
export const lancarOrbe = (): Acao2 => ({
  nome: "lancarOrbe", dur: 30,
  chaves: [K(0, GUARDA), K(8, PF({ ...GUARDA, lean: -12, fwdR: [160, 210], handR: "open", legR: [24, 0.35], legL: [20, 0.2] }), undefined, { brilhoMao: 1 }, E.inOut),
    K(11, PF({ ...GUARDA, lean: 18, fwdR: [100, 90], fwdL: [10, 150], handR: "open", legR: [28, 0.35], legL: [26, 0.02] }), undefined, { brilhoMao: 0, esticar: 0.7 }, E.inQuad), K(12, undefined, undefined, { esticar: 0 }), K(30, GUARDA, undefined, undefined, E.inOut)],
  eventos: [{ f: 11, tipo: "solta" }, { f: 11, tipo: "poeira", forca: 0.4, dir: -1 }],
});
/** power-up (transformação): encolhe os punhos, explode para fora com os braços abertos e a cabeça para cima;
 *  a aura dispara com onda de choque. O visual novo (luz, cor do cabelo/olhos) é da cena: troca a LUZ, não a silhueta. */
export const powerUp = (): Acao2 => {
  const fecha = PF({ lean: 14, fwdL: [20, 80], fwdR: [16, 70], handL: "fist", handR: "fist", legR: [26, 0.6], legL: [24, 0.5], headPitch: 14 });
  const abre = P34({ armL: [40, 10], armR: [40, 10], handL: "fist", handR: "fist", legL: [12, 0.3], legR: [12, 0.3], headPitch: -16 });
  return {
    nome: "powerUp", dur: 60,
    chaves: [K(0, GUARDA), K(14, fecha, { sy: 0.93 }, { aura: 0.2 }, E.inOut), K(16, abre, { sy: 1.06 }, { aura: 1 }, E.outBack), K(20, undefined, { sy: 1 }), K(60, abre, undefined, { aura: 0.8 })],
    eventos: [{ f: 16, tipo: "impacto", forca: 0.8, onde: "corpo" }, { f: 16, tipo: "hitstop", dur: 4 }, { f: 16, tipo: "choque", forca: 1 }, { f: 16, tipo: "poeira", forca: 1.4 }, { f: 16, tipo: "rachadura" }],
    extra: (q) => (q < 14 ? { pose: { lean: (sorteio(34, q) - 0.5) * (q / 14) * 3 } } : {}),
  };
};

// ==== HABILIDADE NOVA: "Estalo Estelar" ======================================================================================
// Regra: estalar os dedos com força cria uma bolha que implode a 2-3 m na frente e solta um clarão e um estalo.
// Ciência (relatório): o camarão-pistola fecha a garra tão rápido que forma uma bolha de cavitação; ela colapsa com um
// flash de luz e mais de 5.000 K por dentro. Na série: custo = a mão fica dormente (não estala 2 vezes seguidas);
// fraqueza = longe da água/umidade a bolha sai pequena; aviso sempre igual = os dedos se juntam e brilham 8 q antes.
/** gesto do Estalo Estelar: mão da frente esticada em pinça, brilho nos dedos (aviso de 8 q), estalo (evento "estalo")
 *  e a bolha nasce no alvo (a cena desenha bolhaCavitacao a partir do evento "solta"). */
export const estaloEstelar = (): Acao2 => {
  const mira = PF({ lean: 6, fwdL: [86, 96], fwdR: [20, 140], handL: "point", handR: "fist", legR: [20, 0.25], legL: [16, 0.12], headPitch: 2 });
  return {
    nome: "estaloEstelar", dur: 48,
    chaves: [K(0, GUARDA), K(6, mira, undefined, { brilhoMao: 0 }, E.outBack), K(14, mira, undefined, { brilhoMao: 1 }, E.inQuad), K(15, PF({ ...mira, fwdL: [92, 106], handL: "fist" }), { sx: 1.02 }, { brilhoMao: 0 }), K(18, mira, { sx: 1 }), K(48, GUARDA, undefined, undefined, E.inOut)],
    eventos: [{ f: 15, tipo: "estalo", onde: "mao" }, { f: 15, tipo: "solta" }, { f: 15, tipo: "tremor", forca: 0.2 }],
  };
};
/** quadros da bolha: nasce no "solta", cresce 8 q e colapsa (some 16 q depois) */
export const ESTALO = { cresce: 8, vida: 24 };

// ==== COMBO / SEQUÊNCIA =======================================================================================================
/** junta ações numa só (golpes em sequência, guarda entre eles): desloca chaves e eventos e soma o deslocamento x de
 *  cada parte, para o boneco continuar de onde parou. */
export const emSequencia = (nome: string, partes: Acao2[]): Acao2 => {
  const ch: Chave2[] = [], ev: Evento[] = [], ini: number[] = [];
  let t = 0, off = 0;
  for (const a of partes) {
    ini.push(t);
    // cada parte começa com o corpo "zerado" e cada chave leva o corpo completo (nada vaza de uma parte para a outra)
    let run: Required<Corpo> = { x: 0, y: 0, rot: 0, sx: 1, sy: 1, alpha: 1, chao: 0 };
    for (const k of [...a.chaves].sort((p, q) => p.f - q.f)) { run = { ...run, ...(k.corpo ?? {}) }; ch.push({ ...k, f: k.f + t, corpo: { ...run, x: run.x + off } }); }
    for (const e of a.eventos ?? []) ev.push({ ...e, f: e.f + t });
    off += quadroAcao(a, a.dur).corpo.x; // deslocamento total da parte (chaves + extra)
    t += a.dur;
  }
  return {
    nome, dur: t, chaves: ch, eventos: ev,
    extra: (q) => { let i = ini.length - 1; while (i > 0 && q < ini[i]) i--; const a = partes[i]; return a.extra ? a.extra(q - ini[i], q - ini[i]) : {}; },
  };
};

/** tira o hit-stop dos eventos (numa partitura de luta o congelamento é global: congela OS DOIS lutadores) */
export const semPausa = (a: Acao2): Acao2 => ({ ...a, eventos: (a.eventos ?? []).filter((e) => e.tipo !== "hitstop") });
/** golpe que ERRA (o outro esquivou): sem impacto, sem faísca, sem pausa */
export const errando = (a: Acao2): Acao2 => ({ ...a, eventos: (a.eventos ?? []).filter((e) => e.tipo !== "hitstop" && e.tipo !== "impacto" && e.tipo !== "faiscas") });
