// Ficha por quadro do teste do kit de edição: node scripts/ficha.mjs src/videos/teste_edicao/ficha.ts out/te/ficha.json
import { M } from "../../bonecos/papel25";
import { Ficha, FichaQuadro, olhar25, ossos25 } from "../../qc/ficha";
import { caixasLegenda } from "../../edicao/legenda";
import { IV } from "../ivou6/elenco";
import { telaDe } from "../ivou6/nucleo";
import { CORTE, FPS, LEG, ONDE, QUADROS, camera, corpo, zonasBolas } from "./cena";

export const gerar = (): Ficha => {
  const quadros: FichaQuadro[] = [];
  for (let q = 0; q < QUADROS; q++) {
    const T = q / FPS, c = camera(T), C = corpo(T);
    quadros.push({ q, t: +T.toFixed(4), cam: { pos: c.pos, look: c.look, fov: c.fov }, objetos: {}, textos: caixasLegenda(LEG, T), zonas: zonasBolas(T, telaDe(c)),
      atores: [{ nome: "Ivou", chao: ONDE[1], ossos: ossos25(C), olhar: olhar25(C), boca: 0 }] });
  }
  return { nome: "teste_edicao", fps: FPS, W: 1080, H: 1920, quadros, caixas: [], eventos: [], cortes: [CORTE], pisoDo: { Ivou: [30 * M, 1.73 * (IV.anat?.escala ?? 1)] } };
};
