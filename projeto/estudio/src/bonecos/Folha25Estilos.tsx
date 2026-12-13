// FOLHA DE REVISÃO do 2.5D com estilos: uma pessoa por linha, girando 360 graus. PROPS {"de":0,"n":5,"modo":"roupas"|"corpos"|"objetos"}
import React, { useLayoutEffect, useRef } from "react";
import * as THREE from "three";
import { getInputProps } from "remotion";
import { IVOU, NARA } from "../videos/ivou5/cast";
import type { PaperLook } from "../videos/microondas/paper";
import { ChapeuEstilo, Roupa, vestir } from "./estilos";
import { look25, telaEscala } from "./estilos25";
import { OBJETOS } from "./objetos";
import { Look25, POSE0, Pose25, Tela, boneco25, esqueleto, sombra25 } from "./papel25";
import { resolveRosto } from "./rosto";

type L = PaperLook; const H = IVOU as L, M = NARA as L, v = (b: L, r: Roupa, o: Record<string, string> = {}, e: Record<string, unknown> = {}, m: Partial<L> = {}): L => { const x = vestir({ ...b, ...m } as L, r, o); return { ...x, estilo: { ...x.estilo, ...e } } as L; };
const ch = (c: ChapeuEstilo) => ({ chapeu: c });
export const ROUPAS25: [string, L][] = [
  ["ivou", { ...H, estilo: {} } as L], ["quimono", v(M, "quimono", {}, {}, { hairStyle: "coque" })], ["hanbok", v(M, "hanbok")], ["hanfu", v(H, "hanfu")], ["qipao", v(M, "qipao", {}, {}, { hairStyle: "coque" })], ["aodai", v(M, "aodai", ch("cone"))], ["sari", v(M, "sari", {}, {}, { hairStyle: "comprido" as never })],
  ["kurta", v(H, "kurta")], ["sherwani", v(H, "sherwani", ch("turbanteAlto"))], ["thobe", v(H, "thobe", ch("keffiyeh"))], ["abaya", v(M, "abaya", ch("hijab"))], ["agbada", v(H, "agbada", ch("kufi"))], ["dashiki", v(H, "dashiki")], ["kente", v(M, "kente", ch("gele"))], ["shuka", v(H, "shuka")],
  ["poncho", v(H, "poncho", ch("chullo"))], ["pollera", v(M, "pollera", ch("bombin"))], ["huipil", v(M, "huipil", ch("coroaFlores"))], ["charro", v(H, "charro", ch("sombrero"))], ["gibao", v(H, "gibao")], ["baiana", v(M, "baiana", ch("gele"))], ["gaucho", v(H, "gaucho", ch("gaucho"))], ["caipira", v(H, "caipira")], ["kilt", v(H, "kilt")],
  ["terno", v(H, "terno", ch("cartola"))], ["punk", v(H, "punk")], ["gotico", v(M, "gotico")], ["hiphop", v(H, "hiphop")], ["grunge", v(H, "grunge", ch("gorroFrouxo"))], ["pirata", v(H, "pirata", ch("pirata"))], ["ninja", v(H, "ninja", ch("faixaTesta"))], ["samurai", v(H, "samurai")], ["mago", v(H, "mago", ch("mago"))], ["uniforme", v(H, "uniforme")],
];
const E = (b: L, m: Record<string, unknown>, e: Record<string, unknown> = {}): L => ({ ...b, ...m, estilo: e }) as L;
export const CORPOS25: [string, L][] = [
  ["gordo batata", E(H, { hairStyle: "raspado", barba: "cheia" }, { peso: 0.9, nariz: "batata", rosto: { largo: 1.1 } })], ["magro adunco", E(H, { hairStyle: "curto", oculos: "redondo" }, { peso: -0.9, nariz: "adunco", rosto: { queixo: 0.15, ossudo: 0.6 } })], ["idosa", E(M, { idade: "idoso", hair: "#e4e0d8", hairStyle: "coque", glasses: true }, { peso: 0.35 })], ["criança", E(H, { idade: "crianca", hairStyle: "espetado" })], ["menina jovem", E(M, { mulher: "jovem", hairStyle: "rabo" })],
  ["forte quadrado", E(H, { corpo: "musculoso", hairStyle: "raspado", tank: true }, { rosto: { quadrado: 1 }, nariz: "largo" })], ["comprido", E(M, { hairStyle: "comprido" }, { nariz: "arrebitado" })], ["desleixado", E(H, { barba: "porFazer", hairStyle: "baguncado" }, { desleixo: { sujo: 1, amassado: 1, suor: 1, remendo: true, rasgado: true, fios: 0.8, moscas: true }, olheiras: 1 })], ["narigudo palhaço", E(H, { hairStyle: "cachos", hair: "#d2452c" }, { pintura: "palhaco" })], ["pontudo capa", E(H, { capa: "#8a1f2d", barba: "cavanhaque" }, { nariz: "pontudo", orelhas: 1.4 })],
];
const BR: Partial<Pose25> = { lx: 30, ly: -90, lz: 170, rx: 34, ry: -230, rz: 40, lPunho: 0.4, rPunho: 0.4 };
const LISTAS: Record<string, [string, L][]> = { roupas: ROUPAS25, corpos: CORPOS25, objetos: OBJETOS.map((o) => [o, { ...H, estilo: {} } as L]) };
export const CW = 260, CHH = 480, ANGS = [0, 40, 90, 140, 180, -50];
export const telaCel = (w: number, h: number, dist = 6.2, alto = 1, fov = 20): Tela => { const cam = new THREE.PerspectiveCamera(fov, w / h, 0.05, 100); cam.position.set(0, alto + 0.25, dist); cam.lookAt(0, alto - 0.02, 0); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); cam.matrixWorldInverse.copy(cam.matrixWorld).invert(); return { cam, W: w, H: h }; };
export const Folha25Estilos: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null), { de = 0, modo = "roupas", z = 0 } = getInputProps() as { de?: number; modo?: string; z?: number };
  useLayoutEffect(() => {
    const g = ref.current!.getContext("2d")!; g.fillStyle = "#cfd8e6"; g.fillRect(0, 0, 3120, 1920);
    LISTAS[modo].slice(de, de + 8).forEach(([nome, l], i) => ANGS.forEach((a, j) => {
      const c = document.createElement("canvas"); c.width = CW; c.height = CHH; const h = c.getContext("2d")!, L: Look25 = look25(l), P: Pose25 = { ...POSE0, giro: a, peL: a, peR: a, ...(modo === "corpos" ? {} : BR) }, C = esqueleto(P, [0, 0, 0], L.anat), t = telaEscala(z ? telaCel(CW, CHH, 2.6, 1.45) : telaCel(CW, CHH), [0, 0, 0], L.anat!.escala), ob = modo === "objetos" ? (nome as never) : undefined;
      h.fillStyle = (i + j) % 2 ? "#dfe6f0" : "#d3dbe8"; h.fillRect(0, 0, CW, CHH); sombra25(h, C, t, 0); boneco25(h, L, P, C, t, { face: resolveRosto(i % 2 ? "sorrisao" : "curioso"), fase: 1.2, segura: ob ? { l: ob } : undefined });
      h.fillStyle = "#222"; h.font = "18px sans-serif"; if (!j) h.fillText(`${de + i} ${nome}`, 6, 20); g.drawImage(c, (i % 2) * 1560 + j * CW, Math.floor(i / 2) * CHH);
    }));
  }, [de, modo, z]);
  return <canvas ref={ref} width={3120} height={1920} style={{ width: "100%" }} />;
};
