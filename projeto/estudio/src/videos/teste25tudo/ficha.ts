// Ficha por quadro do teste "tudo em 2.5D" (lan house do Ivou). Gerar: node scripts/ficha.mjs src/videos/teste25tudo/ficha.ts out/t25/ficha.json
// Roda também o desenho de cada boneco (contexto falso, sem tela) para gravar a ordem das peças e onde o celular é desenhado.
import * as THREE from "three";
import { M, boneco25, esqueleto, naTela } from "../../bonecos/papel25";
import { instalarNavegadorFalso, ctxFalso } from "../../qc/ctxFalso";
import { Ficha, FichaQuadro, XYZ, desenhoDe, olhar25, ossos25, xyz } from "../../qc/ficha";
import { desligarRegistro, ligarRegistro } from "../../qc/registro";
import { IV, NA } from "../ivou6/elenco";
import { comRosto, semSuor, telaDe } from "../ivou6/nucleo";
import { CEL1, CEL2, FPS, QUADROS, T_PEGA as PEGA, T_SOLTA as SOLTA, camera, ivou, nara, seguraIvou } from "./cena";
export const gerar = (): Ficha => {
  instalarNavegadorFalso();
  const g = ctxFalso(1080, 1920), quadros: FichaQuadro[] = [];
  for (let q = 0; q < QUADROS; q++) {
    const T = q / FPS, c = camera(T), tela = telaDe(c), atores = [], objetos: Record<string, XYZ> = {}, tela2: Record<string, [number, number]> = {};
    for (const [nome, a, L] of [["Ivou", ivou(T), IV], ["Nara", nara(T), NA]] as const) {
      const C = esqueleto(a.P, a.onde, L.anat);
      ligarRegistro();
      boneco25(g, comRosto(L), a.P, C, tela, { face: semSuor(a.rosto), fase: T, segura: L === IV ? seguraIvou(T) : undefined }); // o mesmo Extra25 da cena
      const desenho = desenhoDe(desligarRegistro());
      atores.push({ nome, chao: a.onde[1], ossos: ossos25(C), olhar: olhar25(C), boca: a.rosto.mouthOpen ?? 0, segura: a.celular ? { r: "celular" } : undefined, desenho });
      if (a.celular) { const o = desenho?.objetos.find((x) => x.nome === "celular"); objetos.celular = o ? o.p3 : xyz(C.mao[1]); if (o) tela2.celular = [o.x, o.y]; } // onde o desenho pôs o celular, não o osso da mão
    }
    if (!objetos.celular) { const p = T < PEGA ? CEL1 : CEL2; objetos.celular = p; const s = naTela(tela, new THREE.Vector3(...p)); tela2.celular = [Math.round(s.x * 10) / 10, Math.round(s.y * 10) / 10]; }
    // (a mesma conta de celularNaMesa na cena)
    quadros.push({ q, t: +T.toFixed(4), cam: { pos: c.pos, look: c.look, fov: c.fov }, atores, objetos, naTela: tela2 });
  }
  return {
    nome: "teste25tudo", fps: FPS, W: 1080, H: 1920, quadros,
    // a bancada (tampo) e as paredes da lan (ninguém sai por elas, só pela porta em z -4,05)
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
