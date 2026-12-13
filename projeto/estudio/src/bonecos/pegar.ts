// PEGAR E COLOCAR (boneco 2D com a anatomia nova). A ordem vem de estudos do movimento da mão (guia: pesquisas/Como segurar objetos.md):
//   pegar:   olhar -> a mão vai em arco e abre mais do que o objeto (o máximo perto de 70 % do caminho) -> encosta -> fecha -> o corpo levanta o peso
//   colocar: olhar o lugar -> a mão desce freando -> o objeto encosta -> os dedos abrem -> a mão sai
// Uso: const q = pegarColocar(f, { prop: "copo", lado: 1, de: [470, 560], para: [470, 560], inicio: 0, segura: 40 });
//      paperHuman(pen, LOOK, { ...base, ...q.pose });   q.fase diz em que parte está; o objeto fora da mão é desenhado pelo próprio boneco.
import type { PaperPose } from "../videos/microondas/paper";
import type { Objeto } from "./objetos";
import { P2, clamp, lerp } from "./papel";

export type Pegar = {
  prop: Objeto; cor?: string;
  /** mão que pega, lado da TELA: 1 direita, -1 esquerda */
  lado?: 1 | -1;
  /** centro do objeto no desenho do boneco (600 x 1000, sola em y 975) onde ele está e onde vai ficar (sem `para`, só pega).
   *  Alcance: y de 330 a 730 e até uns 230 px do meio do corpo. No chão não alcança: use a ação de abaixar antes */
  de: P2; para?: P2; ang?: number; angPara?: number;
  inicio?: number;
  /** quadros segurando, entre levantar e começar a colocar */
  segura?: number;
  /** 0 leve (moeda) .. 1 pesado (sacola cheia): mais preparo, mais lento, corpo inclina mais */
  peso?: number;
};
export type Fase = "antes" | "olha" | "alcanca" | "fecha" | "levanta" | "segura" | "leva" | "encosta" | "solta" | "volta" | "fim";
const u = (f: number, a: number, b: number) => clamp((f - a) / Math.max(1, b - a), 0, 1), mola = (x: number) => x * x * x * (x * (x * 6 - 15) + 10);
/** abertura da mão no caminho: cresce até 70 %, e fecha só um pouco até encostar */
const abertura = (x: number) => (x < 0.7 ? mola(x / 0.7) : lerp(1, 0.72, mola((x - 0.7) / 0.3)));
export const tempos = (c: Pegar) => {
  const w = c.peso ?? 0.3, a = c.inicio ?? 0, vai = a + 6, toca = vai + Math.round(17 + 5 * w), pega = toca + Math.round(4 + 3 * w), em = pega + Math.round(15 + 9 * w), leva = em + (c.segura ?? 30), poe = leva + Math.round(18 + 8 * w), solta = poe + 5, fim = solta + 17;
  return { olha: a, vai, toca, pega, em, leva, poe, solta, fim };
};
export const pegarColocar = (f: number, c: Pegar): { pose: Partial<PaperPose>; fase: Fase; naMao: boolean } => {
  const T = tempos(c), w = c.peso ?? 0.3, s = c.lado ?? 1, para = c.para, fica = !para;
  const ida = mola(u(f, T.vai, T.toca)), sobe = mola(u(f, T.pega, T.em)), desce = para ? mola(u(f, T.leva, T.poe)) : 0, sai = para ? mola(u(f, T.solta, T.fim)) : 0;
  const naMao = f >= T.pega && (fica || f < T.poe), alvo: P2 = f < T.em + 1 || fica ? c.de : para!;
  // quanto a mão está presa ao alvo: vai, solta ao levantar, volta ao colocar, e sai no fim
  const k = f <= T.em ? ida * (1 - sobe) : desce * (1 - sai);
  const arco = f < T.toca ? Math.sin(Math.PI * ida) * 26 : f < T.leva ? 0 : Math.sin(Math.PI * desce) * 18 - Math.sin(Math.PI * Math.min(1, sai * 1.4)) * -14; // a mão nunca vai em linha reta
  const abre = f < T.toca ? abertura(u(f, T.vai, T.toca)) : f < T.pega ? 0.72 * (1 - mola(u(f, T.toca, T.pega))) : !fica && f >= T.poe ? (f < T.solta ? 0.8 * mola(u(f, T.poe, T.solta)) : 0.8 * (1 - 0.6 * sai)) : 0;
  const olha = para && f >= T.leva - 8 ? mola(u(f, T.leva - 8, T.leva)) * (1 - sai) : mola(u(f, T.olha, T.olha + 7)) * (1 - mola(u(f, T.pega + 6, T.em + 6)));
  const salto = Math.max(olha, f < T.em ? mola(u(f, T.olha - 2, T.olha + 2)) * (1 - mola(u(f, T.pega + 6, T.em + 6))) : para ? mola(u(f, T.leva - 10, T.leva - 6)) * (1 - sai) : 0), preparo = Math.sin(Math.PI * u(f, T.olha + 1, T.vai + 6));
  const dx = Math.sign(alvo[0] - 300) || s, longe = clamp(Math.abs(alvo[0] - 300) / 220, 0, 1), baixo = clamp((alvo[1] - 590) / 140, 0, 1);
  const forca = Math.sin(Math.PI * u(f, T.toca, T.pega + 8)) * w; // sente o peso antes de subir
  const M = s > 0 ? "R" : "L", solto = f < T.pega ? { C: c.de, ang: c.ang ?? 0 } : !fica && f >= T.poe ? { C: para!, ang: c.angPara ?? c.ang ?? 0 } : null, segurando = naMao || (f >= T.vai && f < T.pega) || (!fica && f < T.fim);
  const pose: Partial<PaperPose> = {
    // coordenação: os olhos saltam, a cabeça vem atrás (e aí os olhos voltam um pouco), o corpo se prepara para o lado contrário, e o outro braço abre para equilibrar
    look: [dx * 0.9 * salto * (1 - 0.4 * olha), (0.35 + 0.65 * baixo) * salto], giroCab: dx * 0.3 * olha, headTilt: dx * 4 * olha, lean: dx * k * (3 + 7 * longe + 4 * w) - dx * forca * 5 - dx * preparo * (1.6 + 2.5 * w),
    lift: preparo * (1.5 + 3 * w) + Math.sin(Math.PI * u(f, T.pega, T.pega + 12)) * 5 * w, [`arm${s > 0 ? "L" : "R"}`]: [8 + (6 + 9 * longe) * k + 8 * forca, -6 - 10 * k],
    [`prop${M}`]: naMao ? c.prop : undefined, [`propCor${M}`]: c.cor, [`pega${M}`]: segurando ? c.prop : undefined, [`pega${M}k`]: Math.min(mola(u(f, T.vai, T.vai + 9)), fica ? 1 : 1 - mola(u(f, T.solta + 3, T.fim))), [`hand${M}`]: naMao ? "hold" : "relaxed",
    [`alvo${M}`]: [alvo[0], alvo[1] - arco], [`alvo${M}k`]: k, [`abre${M}`]: abre, solto: solto ? { tipo: c.prop, cor: c.cor, ...solto } : undefined,
  };
  const agacha = baixo * k * 0.95; if (agacha > 0.02) { pose.legL = [6, agacha]; pose.legR = [6, agacha]; }
  const fase: Fase = f < T.olha ? "antes" : f < T.vai ? "olha" : f < T.toca ? "alcanca" : f < T.pega ? "fecha" : f < T.em ? "levanta" : fica || f < T.leva ? "segura" : f < T.poe ? "leva" : f < T.poe + 2 ? "encosta" : f < T.solta ? "solta" : f < T.fim ? "volta" : "fim";
  return { pose, fase, naMao };
};
