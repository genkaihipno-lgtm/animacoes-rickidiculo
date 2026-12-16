// Ficha por quadro do teste "tudo em 2.5D" (lan house do Ivou). Gerar: node scripts/ficha.mjs src/videos/teste25tudo/ficha.ts out/t25/ficha.json
import { esqueleto, M } from "../../bonecos/papel25";
import { Ficha, FichaQuadro, XYZ, olhar25, ossos25, xyz } from "../../qc/ficha";
import { IV, NA } from "../ivou6/elenco";
import { CEL1, CEL2, FPS, QUADROS, camera, ivou, nara } from "./cena";

const PEGA = 6.02, SOLTA = 13.15; // os mesmos tempos de SEGURA() na cena
export const gerar = (): Ficha => {
  const quadros: FichaQuadro[] = [];
  for (let q = 0; q < QUADROS; q++) {
    const T = q / FPS, c = camera(T), atores = [], objetos: Record<string, XYZ> = {};
    for (const [nome, a, L] of [["Ivou", ivou(T), IV], ["Nara", nara(T), NA]] as const) {
      const C = esqueleto(a.P, a.onde, L.anat);
      atores.push({ nome, chao: a.onde[1], ossos: ossos25(C), olhar: olhar25(C), boca: a.rosto.mouthOpen ?? 0, segura: a.celular ? { r: "celular" } : undefined });
      if (a.celular) objetos.celular = xyz(C.mao[1]);
    }
    if (!objetos.celular) objetos.celular = T < 6 ? CEL1 : CEL2;
    quadros.push({ q, t: +T.toFixed(4), cam: { pos: c.pos, look: c.look, fov: c.fov }, atores, objetos });
  }
  return {
    nome: "teste25tudo", fps: FPS, W: 1080, H: 1920, quadros,
    // a bancada (tampo e pés na frente) e as paredes da lan (ninguém sai por elas, só pela porta em z -4,05)
    caixas: [
      { nome: "tampo da bancada", min: [105.6, 0.74, -10.8], max: [107.0, 0.78, -10.15] },
      { nome: "parede do fundo", min: [105.32, 0, -13.2], max: [108.88, 3, -13.0], tipo: "parede" },
      { nome: "parede dos PCs", min: [108.88, 0, -13], max: [109.1, 3, -4.1], tipo: "parede" },
      { nome: "parede da esquerda", min: [105.1, 0, -13], max: [105.32, 3, -4.1], tipo: "parede" },
    ],
    eventos: [
      { t: PEGA, tipo: "pega", ator: "Ivou", mao: "r", objeto: "celular" },
      { t: SOLTA, tipo: "solta", ator: "Ivou", mao: "r", objeto: "celular" },
    ],
    cortes: [],
    pisoDo: { Ivou: [30 * M, 1.73 * (IV.anat?.escala ?? 1)], Nara: [30 * M, 1.73 * (NA.anat?.escala ?? 1)] },
  };
};
