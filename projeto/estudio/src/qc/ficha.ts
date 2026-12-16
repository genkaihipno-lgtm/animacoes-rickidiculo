// FICHA POR QUADRO (mini curso de 15/12/2026, módulo 10): os dados da cena, quadro a quadro, para checar por conta e não por olho.
// Medir os dados é mais barato e mais certeiro que medir pixels: pé deslizando, pé no ar, salto de pose, atravessar móvel,
// objeto que pula da mão, pose que não dá tempo de ler, movimento sem ease, olhar parado e boca fora do tempo viram contas.
// Uso: cada vídeo tem um `ficha.ts` que exporta `gerar(): Ficha`; `node scripts/ficha.mjs <ficha.ts> <saida.json>` grava o JSON;
// `python scripts/checar-ficha.py <saida.json>` lista os achados. Tudo em metros (mundo do three.js) e segundos.
import type { Corpo25 } from "../bonecos/papel25";

export type XYZ = [number, number, number];
export type FichaAtor = {
  nome: string;
  chao: number; // altura do chão onde ele pisa (m)
  ossos: Record<string, XYZ>; // bacia, peito, cabeca, ombroL/R, cotoveloL/R, punhoL/R, maoL/R, quadrilL/R, joelhoL/R, tornL/R
  olhar: XYZ; // para onde a cabeça aponta (vetor unitário)
  boca: number; // abertura da boca 0..1
  segura?: Partial<Record<"l" | "r", string>>; // nome do objeto em cada mão
  noAr?: boolean; // pulo ou voo de propósito (não conta como pé no ar)
};
export type FichaQuadro = { q: number; t: number; cam: { pos: XYZ; look: XYZ; fov: number }; atores: FichaAtor[]; objetos: Record<string, XYZ>; textos?: { texto: string; y: number }[] };
export type Caixa = { nome: string; min: XYZ; max: XYZ; tipo?: "solido" | "parede" };
export type Evento = { t: number; tipo: "pega" | "solta" | "toca"; ator: string; mao: "l" | "r"; objeto: string };
export type Ficha = {
  nome: string; fps: number; W: number; H: number;
  quadros: FichaQuadro[];
  caixas: Caixa[]; // móveis (sólidos) que ninguém atravessa
  eventos: Evento[]; // momentos em que a mão tem de estar NO objeto
  cortes: number[]; // tempos de corte de câmera planejados (s)
  pisoDo: { [ator: string]: [number, number] }; // altura do tornozelo parado no chão (m) e altura total do boneco (m)
  voz?: string; // wav da narração (para a boca)
};

const xyz = (v: { x: number; y: number; z: number }): XYZ => [+v.x.toFixed(4), +v.y.toFixed(4), +v.z.toFixed(4)];
/** os ossos do boneco 2.5D no formato da ficha */
export const ossos25 = (C: Corpo25): Record<string, XYZ> => {
  const o: Record<string, XYZ> = { bacia: xyz(C.bacia.o), peito: xyz(C.peito.o), cabeca: xyz(C.cabeca.o) };
  for (const k of ["ombro", "cotovelo", "punho", "mao", "quadril", "joelho", "torn"] as const) { o[k + "L"] = xyz(C[k][0]); o[k + "R"] = xyz(C[k][1]); }
  return o;
};
export const olhar25 = (C: Corpo25): XYZ => xyz(C.cabeca.Z);
export { xyz };
