// O BAIRRO INTEIRO (montado uma vez): ruas e calçadas, quadras cheias de casas (gerador em casas.ts), as lojas, a casa do
// Ivou por dentro e o esconderijo no porão, a casa da Dona Cida, o Bar do Zé, a praça, o campinho, postes com fios,
// árvores, carros e o morro com casinhas atrás e na frente. Medidas em metros (ver mapa.ts).
import * as THREE from "three";
import { Obra, hh, pick, lam, noink, glowMat, box } from "./pecas";
import { casa, sorteia, janela, grades, portaCasa, caixaDagua, varal, antena, arCondicionado, materiais, Casa, CORES } from "./casas";
import * as TX from "./texturas";
import type { Kit } from "./mundo";
import { ALT, naVia } from "./terreno";
import { construirArredores, Lotes, retXZ } from "./arredores";
import {
  V3, SHOPS, HOUSE, POSTE, POSTE2, SPY, LAN, LAN_DOOR, WIN_Q, PORTA_CASA, QUARTO, CORREDOR, SALA_CASA, ALCAPAO, ESCONDERIJO,
  CIDA, CADEIRA_CIDA, TRAVESSAS, RUA_TRAS, RUA_CIMA, RUA_NOME, QUADRAS, PRACA, CAMPINHO, PONTO_ONIBUS, VILA, RESERVAS,
} from "./mapa";

/** pôr um modelo com a base no chão, ajustado ao tamanho [x, y, z] (em metros, no mundo, depois do giro ry) */
export type PutFit = (name: string, x: number, y: number, z: number, size: [number, number, number] | number, ry?: number, recolor?: Record<string, string>) => THREE.Object3D | null;

export type Bairro = {
  door: THREE.Mesh; alcapao: THREE.Group; tapete: THREE.Mesh; quartoLuz: THREE.Mesh; telas: THREE.MeshBasicMaterial[]; ledsEsc: THREE.MeshBasicMaterial[];
};

/** árvore feita em código: tronco e copa de vários "blocos" de folha (ou coqueiro) */
export function arvore(o: Obra, x: number, y: number, z: number, h: number, seed: number, coqueiro = false) {
  const R = (k: number) => hh(seed * 9.31 + k * 1.7);
  if (coqueiro) {
    const top: V3 = [x + (R(1) - 0.5) * 0.8, y + h, z + (R(2) - 0.5) * 0.8];
    o.rod("cor|#8a6a48", [x, y, z], top, 0.14, 7);
    for (let i = 0; i < 7; i++) { const a = (i / 7) * Math.PI * 2 + R(3); o.geo(`cor|${i % 2 ? "#4f8a3a" : "#5f9a44"}`, new THREE.BoxGeometry(2.6, 0.04, 0.45).translate(1.3, 0, 0).rotateZ(-0.45 - R(i) * 0.2).rotateY(a).translate(...top)); }
    return;
  }
  const tk = h * 0.42;
  o.rod("cor|#6b4a30", [x, y, z], [x + (R(1) - 0.5) * 0.3, y + tk + 0.4, z + (R(2) - 0.5) * 0.3], 0.07 + h * 0.012, 7);
  const greens = ["#4f8a3a", "#5f9a44", "#3f7a32", "#6aa84c"];
  const n = 4 + Math.floor(R(3) * 3), cr = h * 0.28;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + R(4), d = i === 0 ? 0 : cr * 0.7;
    const rr = cr * (0.75 + R(i + 5) * 0.45);
    o.geo(`cor|${greens[Math.floor(R(i + 9) * 4)]}`, new THREE.IcosahedronGeometry(rr, 1).scale(1, 0.85, 1).translate(x + Math.cos(a) * d, y + tk + cr * (i === 0 ? 1.4 : 0.9 + R(i) * 0.5), z + Math.sin(a) * d));
  }
}

export function construirBairro(P: THREE.Group, kit: Kit, putFit: PutFit): Bairro {
  const o = new Obra(materiais(kit));
  const fios: { pos: V3; anchors: V3[] }[] = [];
  const anchors: V3[] = [];
  const lotes = new Lotes();
  const toWorld = (local: [number, number, number], x: number, z: number, ry: number): V3 => {
    const v = new THREE.Vector3(...local).applyAxisAngle(new THREE.Vector3(0, 1, 0), ry); return [v.x + x, v.y, v.z + z];
  };
  /** uma casa: tras = fachada virada para +z (origem no canto x0), frente = virada para -z (origem no canto x1) */
  const poe = (s: Casa, x0: number, zf: number, viradaPara: 1 | -1) => {
    const x = viradaPara === 1 ? x0 : x0 + s.w, ry = viradaPara === 1 ? 0 : Math.PI;
    let a: [number, number, number] = [0, 0, 0];
    o.em(x, 0, zf, ry, () => { a = casa(o, s); });
    anchors.push(toWorld(a, x, zf, ry));
    lotes.add(viradaPara === 1 ? retXZ(x0, zf - s.d, x0 + s.w, zf) : retXZ(x0, zf, x0 + s.w, zf + s.d));
  };
  /** enche uma fileira de casas sorteadas de xa a xb */
  const fileira = (xa: number, xb: number, zf: number, vira: 1 | -1, d: number, seed: number, det = 1, cantos = true) => {
    let x = xa, i = 0;
    while (x < xb - 2.8) {
      let w = 3.6 + hh(seed + i * 7.1) * 2.6; if (xb - x - w < 3.4) w = xb - x;
      const s = sorteia(w, d, seed * 100 + i, det);
      const first = x <= xa + 0.01, last = x + w >= xb - 0.01;
      if (cantos) { if (vira === 1) { s.ladoE = first; s.ladoD = last; } else { s.ladoD = first; s.ladoE = last; } if ((first || last) && s.recuo) s.recuo = 0; }
      poe(s, x, zf, vira);
      x += w; i++;
    }
  };

  // =============== CHÃO: terra (com o buraco do porão do Ivou), morros, asfalto, calçadas, meio-fio ===============
  const H = { x0: HOUSE.x0, x1: HOUSE.x1, z0: HOUSE.z0, z1: -4.0 };
  for (const [a, b, c, d] of [[36, 780, -36, H.z0], [36, 780, H.z1, 34], [36, H.x0, H.z0, H.z1], [H.x1, 780, H.z0, H.z1]]) o.floor("terra", a, c, b, d, -0.01);
  for (const [x0, x1, z0, z1] of [[-380, 800, -170, -36], [-380, 800, 34, 170], [-380, 36, -36, 34]]) {
    const g = new THREE.PlaneGeometry(x1 - x0, Math.abs(z1 - z0), Math.round((x1 - x0) / 2.5), Math.round((z1 - z0) / 2.5)).rotateX(-Math.PI / 2).translate((x0 + x1) / 2, 0, (z0 + z1) / 2);
    const p = g.getAttribute("position"); for (let i = 0; i < p.count; i++) p.setY(i, ALT(p.getX(i), p.getZ(i)) - 0.02);
    g.computeVertexNormals(); o.geo("grama", g);
  }
  // asfalto: rua principal, travessas, rua de trás e de cima
  o.box("asfalto", 40, 0, -2.2, 320, 0.02, 4.2);
  for (const t of TRAVESSAS) o.box("asfalto", t.x0, 0, -36, t.x1, 0.022, 34);
  for (const r of [RUA_TRAS, RUA_CIMA]) o.box("asfalto", 40, 0, r.z0, 150, 0.021, r.z1);
  // calçadas (base) e meio-fio, em pedaços entre as ruas
  const xs: [number, number][] = [[40, 80.2], [86.2, 124.2], [130.2, 150]];
  const calc = (x0: number, z0: number, x1: number, z1: number) => { o.box("calc|concreto", x0, 0, z0, x1, 0.12, z1); };
  for (const [a, b] of [[40, 80.2], [86.2, 124.2], [130.2, 169], [175, 201], [207, 320]] as [number, number][]) { calc(a, -4, b, -2.2); calc(a, 4.2, b, 6); o.box("cor|#d8d6cf", a, 0, -2.3, b, 0.14, -2.2); o.box("cor|#d8d6cf", a, 0, 4.2, b, 0.14, 4.3); }
  for (const r of [RUA_TRAS, RUA_CIMA]) for (const [a, b] of xs) { calc(a, r.z1, b, r.z1 + 1.8); calc(a, r.z0 - 1.8, b, r.z0); o.box("cor|#d8d6cf", a, 0, r.z1, b, 0.14, r.z1 + 0.1); o.box("cor|#d8d6cf", a, 0, r.z0 - 0.1, b, 0.14, r.z0); }
  for (const t of TRAVESSAS) for (const [z0, z1] of [[-36, RUA_TRAS.z0], [RUA_TRAS.z1, -2.2], [4.2, RUA_CIMA.z0], [RUA_CIMA.z1, 34]] as [number, number][]) {
    calc(t.x0 - 1.8, z0, t.x0, z1); calc(t.x1, z0, t.x1 + 1.8, z1); o.box("cor|#d8d6cf", t.x0 - 0.1, 0, z0, t.x0, 0.14, z1); o.box("cor|#d8d6cf", t.x1, 0, z0, t.x1 + 0.1, 0.14, z1);
  }
  // faixas, faixa de pedestre, lombada, remendos, bueiros
  for (let x = 42; x < 318; x += 4) if (!TRAVESSAS.some((t) => x > t.x0 - 2 && x < t.x1)) o.box("cor|#f4f1ea", x, 0.021, 0.95, x + 2, 0.024, 1.05);
  for (const t of TRAVESSAS) for (let z = -2.0; z < 4.0; z += 0.9) { o.box("cor|#f4f1ea", t.x0 - 3.2, 0.021, z, t.x0 - 0.4, 0.025, z + 0.45); o.box("cor|#f4f1ea", t.x1 + 0.4, 0.021, z, t.x1 + 3.2, 0.025, z + 0.45); }
  o.box("cor|#d9d6cc", 101.0, 0.0, -2.2, 101.9, 0.085, 4.2); for (let z = -2.0; z < 4.0; z += 0.8) o.box("cor|#f2c230", 101.0, 0.0, z, 101.9, 0.087, z + 0.4);
  for (let i = 0; i < 26; i++) { const x = 45 + hh(i) * 260, z = -1.8 + hh(i + 4) * 5.4, w = 0.4 + hh(i + 8) * 0.9; o.box("cor|#7c7e86", x, 0.02, z, x + w, 0.0205, z + 0.3 + hh(i + 2) * 0.5); }
  for (let x = 46; x < 318; x += 22) { o.box("cor|#2a2c30", x, 0.0, -2.2, x + 0.9, 0.025, -1.9); o.box("cor|#2a2c30", x + 9, 0.0, 3.9, x + 9.9, 0.025, 4.2); }
  for (let x = 60; x < 300; x += 37) o.cyl("cor|#3a3c40", x, 0.0, 1.9, 0.35, 0.35, 0.026, 16);

  // =============== LOJAS, LAN, CASA DO IVOU, DONA CIDA, BAR (rua principal, lado de trás: fachada em z = -4) ===============
  poe({ w: 4.4, d: 6, andares: 2, cor: "#c8202a", seed: 901, h0: 3.2, frente: "loja", loja: { sign: "BAR DO ZÉ", col: "#d8463a", kind: "bar", toldo: true }, ladoE: true, telhado: "laje", tijoloCima: true, calc: "calc|cimento" }, 88.0, -4, 1);
  SHOPS.forEach((s, i) => {
    const lan = s.key === "lan", w = s.x1 - s.x0;
    const ficha: Casa = { w, d: 6, andares: s.key === "acai" || lan ? 3 : 2, cor: s.col, corCima: i % 2 ? undefined : CORES[(i * 5) % CORES.length], tijoloCima: i === 1 || lan, seed: 300 + i, h0: 3.2, telhado: "laje", calc: pick(["calc|ladrilho", "calc|pedras", "calc|xadrez", "calc|cimento", "calc|concreto"], i / 5), varanda: i === 2 };
    if (lan) { ficha.frente = "nada"; ficha.soCima = true; ficha.semCalcada = false; }
    else { ficha.frente = "loja"; ficha.loja = { sign: s.sign, col: s.col, kind: s.key, toldo: s.key === "padaria" || s.key === "acai" }; }
    poe(ficha, s.x0, -4, 1);
  });
  // o vão entre a costura e a lan, e entre a lan e a casa do Ivou: muretas
  const lanPaint = "reb|#5aa36b";
  o.box(lanPaint, SHOPS[4].x0, 0, -4.15, LAN_DOOR.x0, 3.2, -4.0); o.box(lanPaint, LAN_DOOR.x1, 0, -4.15, SHOPS[4].x1, 3.2, -4.0);
  o.box(lanPaint, LAN_DOOR.x0, LAN_DOOR.top, -4.15, LAN_DOOR.x1, 3.2, -4.0);
  o.box(lanPaint, LAN.x0 - 0.1, LAN.h, LAN.z0 - 0.1, LAN.x1 + 0.1, 3.2, -4.15);
  o.box(lanPaint, LAN.x0 - 0.12, 0, LAN.z0 - 0.1, LAN.x0 - 0.1, LAN.h, -4.15); o.box(lanPaint, LAN.x1 + 0.1, 0, LAN.z0 - 0.1, LAN.x1 + 0.12, LAN.h, -4.15);
  o.box("cor|#8a9099", LAN_DOOR.x0, 2.32, -4.25, LAN_DOOR.x1, 2.45, -4.0);
  o.plane("placa|LAN HOUSE|#2a6fd1", 107.1, 2.82, -3.98, 3.4, 0.73);
  o.plane("dec|sujeira", 105.37, 0.55, -3.985, 0.34, 0.85); o.plane("dec|sujeira", 108.83, 0.55, -3.985, 0.34, 0.85);
  o.plane("dec|pich|4", 105.38, 1.2, -3.984, 0.3, 0.5);
  const door = new THREE.Mesh(new THREE.BoxGeometry(LAN_DOOR.x1 - LAN_DOOR.x0, 1, 0.06).translate(0, -0.5, 0), lam("lanDoorRua", { map: TX.porta("aco", "#9aa1ab"), color: "#ffffff" }));
  door.position.set((LAN_DOOR.x0 + LAN_DOOR.x1) / 2, LAN_DOOR.top, LAN_DOOR.z - 0.02); door.castShadow = true; door.receiveShadow = true; P.add(door);
  // poste listrado da barbearia
  const pole = new THREE.CanvasTexture((() => { const c = document.createElement("canvas"); c.width = 64; c.height = 256; const g = c.getContext("2d")!; for (let i = 0; i < 16; i++) { g.fillStyle = ["#d8463a", "#f4f1ea", "#2a6fd1", "#f4f1ea"][i % 4]; g.fillRect(0, i * 16, 64, 16); } return c; })());
  const bp = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.6, 16), lam("barberpole", { map: pole })); bp.position.set(99.45, 1.9, -3.92); P.add(bp);

  const casaIvou = construirCasaIvou(o, P, putFit);
  const esc = construirEsconderijo(o, P, putFit);
  construirCida(o, P, putFit);
  poe({ w: 3.1, d: 7, andares: 2, cor: "#7fc8f8", seed: 77, ladoD: true, telhado: "laje", frente: "porta", tijoloCima: false, numero: "35", calc: "calc|pedras" }, 119.3, -4, 1);
  // vizinhos de muro: o quintal entre a casa do Ivou e a da Dona Cida
  o.box("muro|#e7d3a8", HOUSE.x1, 0, -11.2, CIDA.x0, 2.0, -4.0);

  // =============== FILEIRA DA FRENTE (fachada em z = 6, virada para -z) com o prédio da sala vazia ===============
  const FR: [number, number][] = [[88, 91.6], [91.6, 95.4], [95.4, 98.8], [98.8, 102.4], [102.4, 106.2], [106.2, SPY.x0], [SPY.x1, 117.6], [117.6, 122.4]];
  FR.forEach(([a, b], i) => { const s = sorteia(b - a, 6, 500 + i); if (i === 0) { s.ladoD = true; s.recuo = 0; } if (i === FR.length - 1) { s.ladoE = true; s.recuo = 0; } if (b === SPY.x0 || a === SPY.x1) s.andares = 2; poe(s, a, 6, -1); });
  // o prédio da sala vazia: térreo com porta, janela e "tratar aqui"; laje com caixa d'água
  o.em(SPY.x1, 0, 6, Math.PI, () => {
    const W = SPY.x1 - SPY.x0;
    o.box("reb|#c9c3b6", 0, 0, -6, W, 3.0, 0);
    portaCasa(o, W - 1.2, 0.9, 2.1, 0, "aco", "#6b4a3a");
    janela(o, 1.5, 1.0, 1.4, 1.1, 0, 9001, true);
    o.plane("dec|sujeira", W / 2, 0.55, 0.014, W, 0.85);
    o.plane("dec|pich|2", 1.4, 0.55, 0.016, 1.4, 0.6);
    o.floor("calc|cimento", 0.02, 0.02, W - 0.02, 1.76, 0.124);
    o.box("concreto", -0.02, 2.88, 0, W + 0.02, 3.05, 0.05);
    const top = 5.7;
    o.box("reb|#c9c3b6", 0, top, -0.12, W, top + 0.45, 0); o.box("reb|#c9c3b6", 0, top, -6, W, top + 0.45, -5.88); o.box("reb|#c9c3b6", 0, top, -6, 0.12, top + 0.45, 0); o.box("reb|#c9c3b6", W - 0.12, top, -6, W, top + 0.45, 0);
    caixaDagua(o, 2.8, top, -3.4, 0.6); antena(o, 0.8, top, -2.5, true);
    o.plane("placa|TRATAR AQUI/(85) 9 9999-0000|#f4f1ea|#1b1420", 3.2, 1.55, 0.02, 0.7, 0.35);
  });
  anchors.push([112, 5.4, 5.95]);

  // =============== O RESTO DAS QUADRAS ===============
  fileira(40, 78.4, -4, 1, 6, 11); fileira(40, 78.4, 6, -1, 6, 12);
  // rua de trás: lado da quadra (virado para -z) e lado de lá (virado para +z)
  for (const [i, [a, b]] of QUADRAS.entries()) {
    // na última quadra o lado de dentro é o campinho (atrás) e a praça (na frente): ali não tem casa
    if (i < 2) fileira(a, b, RUA_TRAS.z1 + 1.8, -1, 6.2, 20 + i);
    fileira(a, b, RUA_TRAS.z0 - 1.8, 1, 7, 30 + i);
    if (i < 2) fileira(a, b, RUA_CIMA.z0 - 1.8, 1, 5.8, 40 + i);
    fileira(a, b, RUA_CIMA.z1 + 1.8, -1, 7, 50 + i);
  }
  // avenida: até o centro (menos detalhe)
  for (const [k, [a, b]] of ([[150, 167.2], [176.8, 199.2], [208.8, 236]] as [number, number][]).entries()) { fileira(a, b, -4, 1, 6, 60 + k * 3, 0.6); fileira(a, b, 6, -1, 6, 61 + k * 3, 0.6); }
  // muros fechando os quintais nas travessas
  for (const [a, b] of QUADRAS) for (const x of [a, b - 0.15]) { o.box("muro|#d8d0c0", x, 0, -13.6, x + 0.15, 2.2, -10); o.box("muro|#d8d0c0", x, 0, 12, x + 0.15, 2.2, 12.2); }
  o.plane("dec|pich|1", 78.47, 1.1, -11.8, 3.0, 1.0, Math.PI / 2);

  // =============== PRAÇA (frente, depois da Rua São Jorge) e CAMPINHO (atrás) ===============
  o.box("grama", PRACA.x0, 0, PRACA.z0, PRACA.x1, 0.1, PRACA.z1);
  o.box("cor|#d8d6cf", PRACA.x0, 0, PRACA.z0, PRACA.x1, 0.16, PRACA.z0 + 0.15); o.box("cor|#d8d6cf", PRACA.x0, 0, PRACA.z1 - 0.15, PRACA.x1, 0.16, PRACA.z1);
  o.box("calc|pedras", PRACA.x0, 0, 11.3, PRACA.x1, 0.115, 12.7); o.box("calc|pedras", 140.3, 0, PRACA.z0, 141.7, 0.115, PRACA.z1);
  o.cyl("calc|pedras", 141, 0, 12, 2.4, 2.4, 0.12, 24); o.cyl("cor|#c9c3b6", 141, 0.12, 12, 0.9, 0.8, 0.5, 20); o.cyl("glow|#7fc8f8|1.1", 141, 0.6, 12, 0.75, 0.75, 0.02, 20); // chafariz seco... com água
  for (const [x, z, ry] of [[138.5, 10.6, 0], [143.5, 10.6, 0], [138.5, 13.4, Math.PI], [143.5, 13.4, Math.PI]] as [number, number, number][]) putFit("mi/furn/bench.glb", x, 0.12, z, [1.6, 0.85, 0.55], ry, {});
  for (const [x, z, n, h] of [[134.5, 8.5, "tree_oak", 6.5], [134.8, 15.5, "tree_default", 7], [147.5, 8.6, "tree_fat", 5.5], [147, 15.8, "tree_detailed", 6.8], [137.5, 16.5, "tree_palmTall", 8], [145.5, 7.5, "plant_bushLarge", 1.4]] as [number, number, string, number][]) n.startsWith("plant") ? o.geo("cor|#4f8a3a", new THREE.IcosahedronGeometry(h * 0.6, 1).scale(1.3, 0.8, 1).translate(x, 0.1 + h * 0.4, z)) : arvore(o, x, 0.1, z, h, x * 3 + z, n === "tree_palmTall");
  o.box("cor|#2f7a4a", 146.5, 0.1, 15.6, 148.6, 2.6, 17.4); o.plane("placa|BANCA|#2f7a4a", 147.55, 2.25, 15.58, 1.9, 0.42, Math.PI); o.box("cor|#2f7a4a", 146.3, 2.6, 15.4, 148.8, 2.68, 17.6);
  // ponto de ônibus na calçada da praça
  {
    const [x, , z] = PONTO_ONIBUS;
    for (const dx of [-1.3, 1.3]) o.box("cor|#5a5e66", x + dx - 0.04, 0.12, z + 0.45, x + dx + 0.04, 2.5, z + 0.53);
    o.box("cor|#2a6fd1", x - 1.6, 2.5, z - 0.4, x + 1.6, 2.6, z + 0.75); o.plane("tex|anuncio", x - 0.6, 1.4, z + 0.5, 1.0, 1.36, Math.PI);
    o.box("cor|#a0c8e0", x + 0.1, 0.4, z + 0.5, x + 1.3, 2.3, z + 0.52); o.box("madeira", x - 1.1, 0.5, z + 0.1, x + 1.1, 0.56, z + 0.45);
    o.plane("placa|ÔNIBUS/CENTRO|#ffd400|#1b1420", x - 1.45, 2.85, z + 0.5, 0.5, 0.36, Math.PI); o.rod("cor|#5a5e66", [x - 1.45, 0.12, z + 0.52], [x - 1.45, 2.66, z + 0.52], 0.03);
  }
  o.box("terra", CAMPINHO.x0, 0, CAMPINHO.z0, CAMPINHO.x1, 0.05, CAMPINHO.z1);
  for (const x of [CAMPINHO.x0 + 1.2, CAMPINHO.x1 - 1.2]) { const zc = (CAMPINHO.z0 + CAMPINHO.z1) / 2; o.rod("cor|#f4f1ea", [x, 0, zc - 1.5], [x, 2, zc - 1.5], 0.05); o.rod("cor|#f4f1ea", [x, 0, zc + 1.5], [x, 2, zc + 1.5], 0.05); o.rod("cor|#f4f1ea", [x, 2, zc - 1.5], [x, 2, zc + 1.5], 0.05); }
  for (let z = CAMPINHO.z0 + 1; z < CAMPINHO.z1; z += 3) o.box("cor|#f4f1ea", 140.95, 0.05, z, 141.05, 0.053, z + 1.5);
  for (const [a, b, c, d] of [[CAMPINHO.x0, CAMPINHO.x1, -4.2, -4.2], [CAMPINHO.x0, CAMPINHO.x1, CAMPINHO.z0, CAMPINHO.z0]] as [number, number, number, number][]) { o.plane("dec|alambrado", (a + b) / 2, 1.6, c, b - a, 3.2); for (let x = a; x <= b; x += 3) o.rod("cor|#8a8e94", [x, 0, c], [x, 3.2, d], 0.035); }
  for (const x of [CAMPINHO.x0, CAMPINHO.x1]) { o.plane("dec|alambrado", x, 1.6, (CAMPINHO.z0 - 4.2) / 2, Math.abs(CAMPINHO.z0 + 4.2), 3.2, Math.PI / 2); }
  o.plane("dec|pich|6", 150.1, 1.2, -9.5, 3.5, 1.2, Math.PI / 2);

  // =============== POSTES, FIOS, LUZES, PLACAS, ÁRVORES, CARROS, BAR, ORELHÃO ===============
  const postes: V3[] = [POSTE, POSTE2, [90.6, 0.12, -2.55], [121.6, 0.12, -2.55], [66.0, 0.12, -2.55], [77.5, 0.12, -2.55], [133.5, 0.12, -2.55], [146.5, 0.12, -2.55]];
  for (let x = 160; x < 240; x += 16) postes.push([x, 0.12, -2.55]);
  for (const r of [RUA_TRAS, RUA_CIMA]) for (let x = 46; x < 150; x += 13) if (!TRAVESSAS.some((t) => x > t.x0 - 2 && x < t.x1 + 2)) postes.push([x, 0.12, r.z1 + 0.35]);
  for (const t of TRAVESSAS) for (let z = -32; z < 32; z += 13) if (Math.abs(z) > 7 && !(z > RUA_TRAS.z0 - 2 && z < RUA_TRAS.z1 + 2) && !(z > RUA_CIMA.z0 - 2 && z < RUA_CIMA.z1 + 2)) postes.push([t.x1 + 0.35, 0.12, z]);
  postes.forEach((p, i) => {
    o.geo("cor|#a8a49a", new THREE.CylinderGeometry(0.09, 0.15, 9, 10).translate(p[0], p[1] + 4.5, p[2]));
    const along = Math.abs(p[2] - -2.55) < 0.1 || Math.abs(p[2] - (RUA_TRAS.z1 + 0.35)) < 0.1 || Math.abs(p[2] - (RUA_CIMA.z1 + 0.35)) < 0.1;
    if (along) {
      o.box("cor|#8a8680", p[0] - 0.9, 8.4, p[2] - 0.06, p[0] + 0.9, 8.55, p[2] + 0.06); for (const dx of [-0.75, 0, 0.75]) o.cyl("cor|#e8e8e0", p[0] + dx, 8.55, p[2], 0.04, 0.05, 0.14, 8);
      o.box("cor|#a8a49a", p[0] - 0.04, 7.0, p[2], p[0] + 0.04, 7.08, p[2] + 1.4); o.box("cor|#3a3f4a", p[0] - 0.13, 6.88, p[2] + 1.28, p[0] + 0.13, 7.0, p[2] + 1.58); o.box("lamp|#ffe6b0", p[0] - 0.1, 6.87, p[2] + 1.31, p[0] + 0.1, 6.88, p[2] + 1.55);
      if (i % 3 === 1) o.cyl("cor|#7a7e84", p[0] - 0.35, 6.2, p[2] - 0.25, 0.32, 0.32, 0.9, 12); // transformador
      o.box("cor|#d8d8d0", p[0] - 0.16, 1.4, p[2] + 0.12, p[0] + 0.16, 1.85, p[2] + 0.15);
      fios.push({ pos: p, anchors: [] });
    }
  });
  // fios entre postes vizinhos na mesma linha (3 da rede + 1 de telefone/internet, mais caído)
  const linhas = new Map<string, V3[]>();
  for (const f of fios) { const k = f.pos[2].toFixed(2); if (!linhas.has(k)) linhas.set(k, []); linhas.get(k)!.push(f.pos); }
  for (const ps of linhas.values()) {
    ps.sort((a, b) => a[0] - b[0]);
    for (let i = 0; i + 1 < ps.length; i++) {
      const a = ps[i], b = ps[i + 1]; if (b[0] - a[0] > 20 || TRAVESSAS.some((t) => a[0] < t.x0 && b[0] > t.x1) && b[0] - a[0] > 14) { /* atravessa a travessa: fio mesmo assim */ }
      for (const dx of [-0.75, 0, 0.75]) o.fio("cor|#1b1b1f", [a[0] + dx, 8.6, a[2]], [b[0] + dx, 8.6, b[2]], 0.35, 0.01);
      o.fio("cor|#1b1b1f", [a[0], 6.4, a[2] + 0.1], [b[0], 6.4, b[2] + 0.1], 0.6, 0.014);
      o.fio("cor|#2a2a2e", [a[0], 6.1, a[2] + 0.12], [b[0], 6.1, b[2] + 0.12], 0.75, 0.012);
    }
  }
  // ramais: do poste mais perto até cada casa (até 14 m)
  for (const a of anchors) {
    let best: V3 | null = null, bd = 1e9;
    for (const f of fios) { const d = Math.hypot(f.pos[0] - a[0], f.pos[2] - a[2]); if (d < bd) { bd = d; best = f.pos; } }
    if (best && bd < 14) o.fio("cor|#1b1b1f", [best[0], 6.3, best[2]], a, 0.25 + bd * 0.02, 0.007);
  }
  // "gato" emaranhado no poste da frente da casa do Ivou
  for (let i = 0; i < 6; i++) o.fio("cor|#1b1b1f", [POSTE[0] + 0.05, 5.9 + hh(i) * 0.6, POSTE[2] + 0.1], [POSTE[0] - 1.5 + hh(i + 3) * 3, 3.0 + hh(i + 6) * 2.4, -4.0 + hh(i + 9) * 0.1], 0.4 + hh(i) * 0.4, 0.006);
  // panfletos "Baixe a Curva" nos dois postes de sempre
  for (const p of [POSTE, POSTE2]) o.plane("tex|anuncio", p[0], p[1] + 1.55, p[2] + 0.16, 0.3, 0.41);
  // placas de rua nas esquinas
  for (const t of TRAVESSAS) for (const [x, z] of [[t.x0 - 1.4, -2.7], [t.x1 + 1.4, 4.7]] as [number, number][]) {
    o.rod("cor|#5a5e66", [x, 0.12, z], [x, 2.9, z], 0.035);
    o.box(`placaRua|${RUA_NOME}`, x - 0.55, 2.55, z - 0.02, x + 0.55, 2.75, z + 0.02); o.geo(`placaRua|${t.nome}`, box(x - 0.02, 2.8, z - 0.55, x + 0.02, 3.0, z + 0.55));
  }
  // orelhão perto do bar
  { const x = 87.0, z = -2.75; o.rod("cor|#5a5e66", [x, 0.12, z], [x, 2.2, z], 0.04); o.geo("cor|#f08a1c", new THREE.SphereGeometry(0.5, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2.2).scale(1, 1.3, 1).rotateX(-0.25).translate(x, 1.65, z + 0.1)); o.box("cor|#2a6fd1", x - 0.12, 1.25, z + 0.1, x + 0.12, 1.65, z + 0.2); }
  // mesas do bar na calçada
  for (const [x, z] of [[89.3, -3.05], [91.3, -3.05]] as [number, number][]) {
    o.cyl("cor|#c8202a", x, 0.84, z, 0.4, 0.4, 0.04, 16); o.cyl("cor|#c8202a", x, 0.12, z, 0.06, 0.04, 0.72, 8);
    for (const dx of [-0.6, 0.6]) { o.box("cor|#c8202a", x + dx - 0.2, 0.55, z - 0.2, x + dx + 0.2, 0.59, z + 0.2); o.box("cor|#c8202a", x + dx + (dx > 0 ? 0.17 : -0.2), 0.55, z - 0.2, x + dx + (dx > 0 ? 0.2 : -0.17), 0.95, z + 0.2); for (const [ex, ez] of [[-0.17, -0.17], [0.17, -0.17], [-0.17, 0.17], [0.17, 0.17]]) o.box("cor|#c8202a", x + dx + ex - 0.015, 0.12, z + ez - 0.015, x + dx + ex + 0.015, 0.55, z + ez + 0.015); }
    o.cyl("cor|#3f7a2a", x - 0.1, 0.88, z, 0.035, 0.035, 0.25, 8); o.cyl("cor|#3f7a2a", x + 0.12, 0.88, z + 0.1, 0.035, 0.035, 0.25, 8);
  }
  for (let i = 0; i < 3; i++) o.box("cor|#f2c230", 88.3, 0.12 + i * 0.3, -3.9, 88.75, 0.4 + i * 0.3, -3.55); // engradados
  // árvores nas calçadas (com canteiro)
  const arv: [number, number, string, number][] = [[93.4, 5.1, "tree_default", 6.2], [104.4, 5.1, "tree_oak", 5.8], [120.7, 5.1, "tree_fat", 5.2], [64.5, -3.1, "tree_default", 6], [72.5, 5.1, "tree_detailed", 6.4], [56, 5.1, "tree_oak", 5.6], [48, -3.1, "tree_fat", 5],
    [96, RUA_TRAS.z1 + 0.9, "tree_default", 6], [115, RUA_TRAS.z1 + 0.9, "tree_oak", 5.5], [100, RUA_CIMA.z0 - 0.9, "tree_fat", 5.5], [118, RUA_CIMA.z0 - 0.9, "tree_detailed", 6], [60, RUA_CIMA.z0 - 0.9, "tree_default", 6],
    [131.2, -14, "tree_palmTall", 8.5], [85.3, 13, "tree_oak", 6], [131.2, 28, "tree_default", 6.5], [160, 5.1, "tree_oak", 6], [190, -3.1, "tree_default", 6], [212, 5.1, "tree_fat", 5.5]];
  for (const [x, z, n, h] of arv) { o.box("terra", x - 0.45, 0.12, z - 0.45, x + 0.45, 0.13, z + 0.45); o.box("cor|#c9c6bd", x - 0.5, 0.12, z - 0.5, x + 0.5, 0.17, z - 0.45); arvore(o, x, 0.12, z, h, x * 7 + z, n === "tree_palmTall"); }
  // carros parados
  const carros: [string, number, number, number][] = [["taxi", 94.0, -1.3, Math.PI / 2], ["van", 99.3, 3.25, -Math.PI / 2], ["hatchback-sports", 118.6, 3.25, -Math.PI / 2], ["suv", 145.5, 3.25, -Math.PI / 2], ["sedan-sports", 168, -1.3, Math.PI / 2],
    ["sedan", 101, RUA_TRAS.z1 - 1.1, Math.PI / 2], ["delivery", 112, RUA_TRAS.z0 + 1.1, -Math.PI / 2], ["suv", 95, RUA_CIMA.z0 + 1.1, Math.PI / 2], ["hatchback-sports", 114, RUA_CIMA.z1 - 1.1, -Math.PI / 2],
    ["sedan", TRAVESSAS[1].x0 + 1.1, -12, 0], ["van", TRAVESSAS[0].x1 - 1.1, 12, Math.PI], ["truck", 58, -1.3, Math.PI / 2]];
  for (const [n, x, z, ry] of carros) { const len = n === "truck" ? 6.5 : n === "van" || n === "delivery" ? 4.8 : 4.2, hgt = n === "truck" ? 2.8 : n === "van" || n === "delivery" ? 2.1 : 1.45; putFit(`mi/car/${n}.glb`, x, 0.02, z, Math.abs(Math.sin(ry)) > 0.5 ? [len, hgt, 1.8] : [1.8, hgt, len], ry); }
  putFit("roads/dumpster.glb", 98.0, 0.12, RUA_TRAS.z1 + 0.9, [1.8, 1.2, 1.0], 0);
  putFit("sub/planter.glb", 104.85, 0.12, -3.75, [0.9, 0.6, 0.5], 0);
  for (const [x, z] of [[103.2, -2.75], [123.6, 5.3], [131, -2.8], [86.8, 5.2]] as [number, number][]) putFit("furn/trashcan.glb", x, 0.12, z, [0.45, 0.8, 0.45], 0);

  // =============== ARREDORES: estrada até a Vila São Pedro, ladeira, escadaria, ruas da avenida, rodovia ===============
  construirArredores(o, P, putFit, lotes, arvore);

  // =============== MORROS: casinhas (instâncias) e mato ===============
  construirMorro(P, lotes);

  o.entrega(P);
  return { door, ...casaIvou, ...esc };
}

// ======================= CASA DO IVOU (térreo por dentro; em cima, laje de tijolo) =======================
function construirCasaIvou(o: Obra, P: THREE.Group, putFit: PutFit) {
  const { x0, x1, z0, h } = HOUSE, fz = -4.15, paint = "reb|#e7d3a8", inner = "cor|#a9c4d6", innerSala = "cor|#efe2c4";
  // fachada com o vão da porta e da janela
  o.box(paint, x0, 0, fz, PORTA_CASA.x0, h, -4.0); o.box(paint, PORTA_CASA.x1, 0, fz, WIN_Q.x0, h, -4.0); o.box(paint, WIN_Q.x1, 0, fz, x1, h, -4.0);
  o.box(paint, PORTA_CASA.x0, PORTA_CASA.h + 0.12, fz, PORTA_CASA.x1, h, -4.0); o.box(paint, WIN_Q.x0, 0, fz, WIN_Q.x1, WIN_Q.y0, -4.0); o.box(paint, WIN_Q.x0, WIN_Q.y1, fz, WIN_Q.x1, h, -4.0);
  o.plane("dec|sujeira", (x0 + x1) / 2, 0.55, -3.986, x1 - x0, 0.85);
  o.plane("dec|pich|0", 113.4, 0.75, -3.985, 1.2, 0.6);
  // paredes do lado, do fundo, e a laje
  o.box(paint, x0, 0, z0, x0 + 0.15, h, fz); o.box(paint, x1 - 0.15, 0, z0, x1, h, fz); o.box(paint, x0, 0, z0, x1, h, z0 + 0.15);
  o.box("concreto", x0, h, z0, x1, h + 0.15, -4.0); o.box("concreto", x0 - 0.02, h - 0.02, -4.05, x1 + 0.02, h + 0.17, -3.95);
  o.geo("cor|#f2efe8", new THREE.PlaneGeometry(x1 - x0 - 0.3, -fz + z0 - 0.15).rotateX(Math.PI / 2).translate((x0 + x1) / 2, h - 0.001, (z0 + 0.15 + fz) / 2));
  // paredes de dentro: corredor | quarto, e quarto/corredor | sala
  const QDOOR = [-7.2, -6.35];
  o.box(innerSala, CORREDOR.x1, 0, QDOOR[1], QUARTO.x0, h, fz); o.box(innerSala, CORREDOR.x1, 2.1, QDOOR[0], QUARTO.x0, h, QDOOR[1]);
  o.box(innerSala, x0 + 0.15, 0, QUARTO.z0 - 0.1, x0 + 0.15 + 0.01, h, QUARTO.z0); // (borda)
  o.box(innerSala, QUARTO.x0 - 0.1, 0, QUARTO.z0 - 0.1, x1 - 0.15, h, QUARTO.z0);
  // revestimento do quarto (azul claro) e da sala (creme)
  for (const [xa, xb, ya, yb] of [[QUARTO.x0, WIN_Q.x0, 0, h], [WIN_Q.x1, QUARTO.x1, 0, h], [WIN_Q.x0, WIN_Q.x1, 0, WIN_Q.y0], [WIN_Q.x0, WIN_Q.x1, WIN_Q.y1, h]] as [number, number, number, number][]) o.box(inner, xa, ya, fz - 0.005, xb, yb, fz); o.box(inner, QUARTO.x1 - 0.005, 0, QUARTO.z0, QUARTO.x1, h, fz);
  o.box(inner, QUARTO.x0, 0, QUARTO.z0, QUARTO.x1, h, QUARTO.z0 + 0.005); o.box(inner, QUARTO.x0, 0, QDOOR[1], QUARTO.x0 + 0.005, h, fz); o.box(inner, QUARTO.x0, 2.1, QDOOR[0], QUARTO.x0 + 0.005, h, QDOOR[1]);
  // pisos: quarto em volta do alçapão, corredor e sala
  const A = ALCAPAO;
  for (const [a, b, c, d] of [[QUARTO.x0, A.x0, QUARTO.z0, fz], [A.x1, QUARTO.x1, QUARTO.z0, fz], [A.x0, A.x1, QUARTO.z0, A.z0], [A.x0, A.x1, A.z1, fz]] as [number, number, number, number][]) { o.floor("ceramica|#e8dccb", a, c, b, d, 0.003); o.box("concreto", a, -0.12, c, b, 0.0, d); }
  o.floor("ceramica|#e8dccb", CORREDOR.x0, CORREDOR.z0, CORREDOR.x1, fz, 0.003); o.box("concreto", CORREDOR.x0, -0.12, CORREDOR.z0, CORREDOR.x1, 0, fz);
  o.box("concreto", CORREDOR.x1, -0.12, CORREDOR.z0, QUARTO.x0, 0, fz);
  o.floor("ceramica|#d8c8b0", SALA_CASA.x0, SALA_CASA.z0, SALA_CASA.x1, QUARTO.z0, 0.003); o.box("concreto", SALA_CASA.x0, -0.12, SALA_CASA.z0, SALA_CASA.x1, 0, QUARTO.z0);
  for (const [a, b, c, d] of [[x0 + 0.15, x1 - 0.15, z0 + 0.15, z0 + 0.155]] as [number, number, number, number][]) o.box(innerSala, a, 0, c, b, h, d);
  // porta da rua (aberta pra dentro? fica fechada: porta de madeira) e janela do quarto (vão de verdade)
  portaCasa(o, PORTA_CASA.x0, PORTA_CASA.x1 - PORTA_CASA.x0, PORTA_CASA.h, -4.02, "mad", "#7a4b2a");
  const bat = "cor|#3b2a22", W0 = WIN_Q.x0, W1 = WIN_Q.x1;
  o.box(bat, W0 - 0.06, WIN_Q.y0 - 0.06, -4.2, W1 + 0.06, WIN_Q.y0, -3.94); o.box(bat, W0 - 0.06, WIN_Q.y1, -4.2, W1 + 0.06, WIN_Q.y1 + 0.06, -3.94);
  o.box(bat, W0 - 0.06, WIN_Q.y0, -4.2, W0, WIN_Q.y1, -3.94); o.box(bat, W1, WIN_Q.y0, -4.2, W1 + 0.06, WIN_Q.y1, -3.94);
  o.box(bat, HOUSE.win - 0.03, WIN_Q.y0, -4.12, HOUSE.win + 0.03, WIN_Q.y1, -4.08); o.box(bat, W0, (WIN_Q.y0 + WIN_Q.y1) / 2 - 0.03, -4.12, W1, (WIN_Q.y0 + WIN_Q.y1) / 2 + 0.03, -4.08);
  o.box("concreto", W0 - 0.14, WIN_Q.y0 - 0.1, -4.0, W1 + 0.14, WIN_Q.y0 - 0.04, -3.88);
  // cortininha amarrada dos lados (por dentro)
  for (const x of [W0 + 0.12, W1 - 0.12]) o.box("cor|#e8c45a", x - 0.12, WIN_Q.y0 - 0.1, -4.25, x + 0.12, WIN_Q.y1 + 0.15, -4.2);
  o.rod("cor|#5a4a3a", [W0 - 0.1, WIN_Q.y1 + 0.17, -4.23], [W1 + 0.1, WIN_Q.y1 + 0.17, -4.23], 0.012);
  // número, padrão de luz, campainha
  o.box("placa|31|#f4f1ea|#1b1420", PORTA_CASA.x1 + 0.08, 2.3, -3.99, PORTA_CASA.x1 + 0.32, 2.46, -3.97);
  o.box("cor|#c9c6bd", x0 + 0.0, 0.9, -3.99, x0 + 0.28, 1.7, -3.85); o.box("cor|#8a8a86", x0 + 0.04, 1.25, -3.85, x0 + 0.24, 1.6, -3.84);
  o.floor("calc|cimento", x0 + 0.02, -4.0, x1 - 0.02, -2.24, 0.124);

  // ---- em cima: tijolo à mostra, janela, laje com caixa d'água, varal e antena ----
  o.em(x0, 0, -4.0, 0, () => {
    casa(o, { w: x1 - x0, d: 7, andares: 2, cor: "#e7d3a8", tijoloCima: true, seed: 31, h0: 3.05, soCima: true, semCalcada: true, telhado: "laje", frente: "nada" });
  });

  // ---- MÓVEIS do quarto ----
  putFit("mi/furn/bedSingle.glb", 113.55, 0.003, -5.35, [0.95, 0.55, 2.0], 0);
  putFit("mi/furn/desk.glb", 111.9, 0.003, -7.0, [1.3, 0.76, 0.6], 0);
  putFit("mi/furn/computerScreen.glb", 111.75, 0.76, -7.12, [0.5, 0.42, 0.16], 0);
  o.box("cor|#c9ced6", 112.25, 0.76, -7.25, 112.45, 1.18, -6.85); o.box("glow|#5ff0e0|2", 112.34, 1.08, -6.849, 112.37, 1.1, -6.847);
  putFit("mi/furn/computerKeyboard.glb", 111.75, 0.76, -6.88, [0.45, 0.03, 0.15], 0);
  putFit("mi/furn/chairDesk.glb", 111.85, 0.003, -6.35, [0.55, 0.95, 0.55], Math.PI);
  o.plane("tela|1", 111.75, 0.99, -7.035, 0.43, 0.27); // a tela do computador (mapa)
  putFit("mi/furn/bookcaseClosedDoors.glb", 111.15, 0.003, -5.4, [0.55, 2.0, 1.0], Math.PI / 2); // guarda-roupa
  // prateleira com eletrônica em cima da mesa
  o.box("madeira", 111.2, 1.7, -7.3, 112.7, 1.73, -7.05);
  for (let i = 0; i < 6; i++) o.box(`cor|${pick(["#2a2e36", "#2f8a4a", "#c9ced6", "#d8463a", "#e8c33a"], hh(i + 40))}`, 111.25 + i * 0.24, 1.73, -7.28, 111.25 + i * 0.24 + 0.14 + hh(i) * 0.06, 1.8 + hh(i + 3) * 0.12, -7.1);
  o.plane("tex|posterCurva", 113.2, 1.65, -7.29, 0.5, 0.7); o.plane("tex|posterPlaneta", 114.04, 1.6, -6.0, 0.5, 0.7, -Math.PI / 2);
  // tapete por cima do alçapão (anda pro lado quando o alçapão abre)
  const tapete = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.5).rotateX(-Math.PI / 2), lam("mi_tapete", { map: TX.tapete() }));
  tapete.position.set((A.x0 + A.x1) / 2, 0.012, (A.z0 + A.z1) / 2); tapete.receiveShadow = true; P.add(tapete);
  // o alçapão (dobradiça do lado da janela)
  const alcapao = new THREE.Group(); alcapao.position.set((A.x0 + A.x1) / 2, 0.0, A.z1);
  const tampa = new THREE.Mesh(box(-(A.x1 - A.x0) / 2, -0.04, -(A.z1 - A.z0), (A.x1 - A.x0) / 2, 0.0, 0), lam("mi_alcapao", { color: "#b48a5e" }));
  tampa.castShadow = true; tampa.receiveShadow = true; alcapao.add(tampa);
  const argola = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.006, 6, 12).rotateX(Math.PI / 2).translate(0, 0.004, -(A.z1 - A.z0) + 0.08), lam("mi_argola", { color: "#3a3a3a" })); alcapao.add(argola);
  P.add(alcapao);
  // luz do quarto (de fora, de noite: a janela acesa)
  const quartoLuz = new THREE.Mesh(new THREE.PlaneGeometry(W1 - W0, WIN_Q.y1 - WIN_Q.y0), new THREE.MeshBasicMaterial({ color: "#ffd99a", transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false }));
  quartoLuz.position.set(HOUSE.win, (WIN_Q.y0 + WIN_Q.y1) / 2, -4.3); noink(quartoLuz); P.add(quartoLuz);
  o.cyl("cor|#f4f1ea", 112.45, h - 0.08, -5.7, 0.18, 0.18, 0.06, 14); o.cyl("lamp|#fff3d6", 112.45, h - 0.09, -5.7, 0.15, 0.15, 0.012, 14);
  putFit("mi/furn/ceilingFan.glb", 112.45, h - 0.45, -5.7, [1.0, 0.4, 1.0], 0.3);
  putFit("mi/furn/speaker.glb", 113.85, 0.003, -6.9, [0.25, 0.4, 0.25], -Math.PI / 2);

  // ---- corredor e sala/cozinha ----
  o.plane("tex|calendario", 109.6, 1.5, -6.0, 0.3, 0.4, Math.PI / 2);
  putFit("mi/furn/loungeSofa.glb", 112.0, 0.003, -7.9, [1.9, 0.8, 0.85], Math.PI);
  putFit("mi/furn/cabinetTelevision.glb", 112.0, 0.003, -10.55, [1.2, 0.5, 0.4], 0);
  putFit("mi/furn/televisionVintage.glb", 112.0, 0.5, -10.55, [0.6, 0.5, 0.45], 0);
  putFit("mi/furn/kitchenFridge.glb", 113.7, 0.003, -10.45, [0.65, 1.75, 0.65], 0);
  putFit("mi/furn/kitchenStove.glb", 113.7, 0.003, -9.6, [0.6, 0.9, 0.6], -Math.PI / 2);
  putFit("mi/furn/kitchenSink.glb", 113.7, 0.003, -8.95, [0.6, 0.9, 0.7], -Math.PI / 2);
  putFit("mi/furn/table.glb", 110.4, 0.003, -9.4, [0.9, 0.76, 0.9], 0);
  for (const [dz, ry] of [[-0.6, 0], [0.6, Math.PI]] as [number, number][]) putFit("mi/furn/chair.glb", 110.4, 0.003, -9.4 + dz, [0.45, 0.9, 0.45], ry);
  o.cyl("cor|#b8603a", 110.4, 0.76, -9.4, 0.12, 0.1, 0.3, 12); // filtro de barro
  o.cyl("cor|#f4f1ea", 111.8, h - 0.08, -9.1, 0.18, 0.18, 0.06, 14); o.cyl("lamp|#fff3d6", 111.8, h - 0.09, -9.1, 0.15, 0.15, 0.012, 14);
  return { alcapao, tapete, quartoLuz };
}

// ======================= ESCONDERIJO (porão debaixo da casa) =======================
function construirEsconderijo(o: Obra, P: THREE.Group, putFit: PutFit) {
  const E = ESCONDERIJO, A = ALCAPAO;
  o.floor("cimento|#b8b6b0", E.x0, E.z0, E.x1, E.z1, E.y0);
  for (const [a, b, c, d] of [[E.x0, A.x0, E.z0, E.z1], [A.x1, E.x1, E.z0, E.z1], [A.x0, A.x1, E.z0, A.z0], [A.x0, A.x1, A.z1, E.z1]] as [number, number, number, number][])
    o.geo("concreto|#9a968e", new THREE.PlaneGeometry(b - a, d - c).rotateX(Math.PI / 2).translate((a + b) / 2, E.y1 - 0.001, (c + d) / 2));
  for (const [a, b, c, d] of [[A.x0 - 0.02, A.x0, A.z0, A.z1], [A.x1, A.x1 + 0.02, A.z0, A.z1], [A.x0, A.x1, A.z0 - 0.02, A.z0], [A.x0, A.x1, A.z1, A.z1 + 0.02]] as [number, number, number, number][]) o.box("concreto|#9a968e", a, E.y1, c, b, 0.0, d); // bordas do buraco
  o.box("bloco", E.x0 - 0.2, E.y0, E.z0, E.x0, E.y1, E.z1); o.box("bloco", E.x1, E.y0, E.z0, E.x1 + 0.2, E.y1, E.z1);
  o.box("bloco", E.x0, E.y0, E.z0 - 0.2, E.x1, E.y1, E.z0); o.box("bloco", E.x0, E.y0, E.z1, E.x1, E.y1, E.z1 + 0.2);
  // a escada de marinheiro que desce do alçapão
  const cx = (A.x0 + A.x1) / 2, top: V3 = [cx, 0.0, A.z0 + 0.05], bot: V3 = [cx, E.y0, A.z0 - 0.55];
  for (const dx of [-0.22, 0.22]) o.rod("cor|#8a8e94", [top[0] + dx, top[1], top[2]], [bot[0] + dx, bot[1], bot[2]], 0.022);
  for (let i = 1; i < 9; i++) { const k = i / 9; o.rod("cor|#8a8e94", [cx - 0.22, bot[1] + (top[1] - bot[1]) * k, bot[2] + (top[2] - bot[2]) * k], [cx + 0.22, bot[1] + (top[1] - bot[1]) * k, bot[2] + (top[2] - bot[2]) * k], 0.014); }
  // parede de telas (fundo) e a mesa
  const yb = E.y0, wz = E.z0;
  o.box("cor|#2a2e36", 110.55, yb + 0.95, wz, 113.05, yb + 2.15, wz + 0.05);
  const telas: THREE.MeshBasicMaterial[] = [];
  for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) {
    const x = 111.0 + c * 0.8, y = yb + 1.25 + r * 0.55, n = r * 3 + c;
    o.box("cor|#14161a", x - 0.37, y - 0.24, wz + 0.05, x + 0.37, y + 0.24, wz + 0.09);
    o.plane(`tela|${[0, 1, 2, 4, 3, 5][n]}`, x, y, wz + 0.095, 0.68, 0.425);
  }
  o.box("madeira|#9a7a5a", 110.4, yb + 0.72, wz, 113.2, yb + 0.76, wz + 0.7);
  for (const x of [110.45, 113.1]) o.box("cor|#3a3f4a", x, yb, wz + 0.05, x + 0.05, yb + 0.72, wz + 0.65);
  putFit("mi/furn/computerKeyboard.glb", 111.8, yb + 0.76, wz + 0.45, [0.45, 0.03, 0.15], 0);
  putFit("mi/furn/computerMouse.glb", 112.2, yb + 0.76, wz + 0.45, [0.06, 0.03, 0.1], 0);
  putFit("mi/furn/laptop.glb", 110.8, yb + 0.76, wz + 0.4, [0.35, 0.25, 0.25], 0.3);
  putFit("mi/furn/chairDesk.glb", 111.8, yb, wz + 1.1, [0.6, 1.0, 0.6], Math.PI, { "": "" });
  // mapa do bairro na cortiça (parede da esquerda) e o quadro branco (parede da frente)
  o.box("cor|#6b4a2a", E.x0, yb + 0.65, -9.15, E.x0 + 0.04, yb + 2.15, -6.05);
  o.plane("tex|mapaCortica", E.x0 + 0.045, yb + 1.4, -7.6, 2.95, 1.45, Math.PI / 2);
  o.plane("tex|quadroBranco", 110.5, yb + 1.45, E.z1 - 0.01, 1.4, 0.84, Math.PI);
  // servidor, prateleiras, no-break (parede da direita)
  o.box("cor|#1c1f26", E.x1 - 0.75, yb, -9.6, E.x1 - 0.05, yb + 1.9, -8.95);
  const ledsEsc: THREE.MeshBasicMaterial[] = [];
  for (let i = 0; i < 8; i++) for (let k = 0; k < 3; k++) { const m = glowMat(k === 1 ? "#ffd400" : "#5ff0a0", 2.2); ledsEsc.push(m); const l = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.02, 0.03), m); l.position.set(E.x1 - 0.755, yb + 0.25 + i * 0.2, -9.5 + k * 0.08); noink(l); P.add(l); }
  for (let i = 0; i < 8; i++) o.box("cor|#2a2e36", E.x1 - 0.76, yb + 0.15 + i * 0.2, -9.58, E.x1 - 0.755, yb + 0.17 + i * 0.2, -8.97);
  for (const y of [0.4, 0.95, 1.5]) { o.box("cor|#8a8e94", E.x1 - 0.45, yb + y, -8.4, E.x1 - 0.02, yb + y + 0.03, -6.6); for (let i = 0; i < 5; i++) o.box(`cor|${pick(["#c9a87a", "#2f8a4a", "#2a2e36", "#d8463a", "#c9ced6"], hh(y * 10 + i))}`, E.x1 - 0.42, yb + y + 0.03, -8.35 + i * 0.35, E.x1 - 0.1, yb + y + 0.15 + hh(i + y) * 0.2, -8.1 + i * 0.35); }
  for (const z of [-8.4, -6.6]) o.box("cor|#8a8e94", E.x1 - 0.45, yb, z - 0.02, E.x1 - 0.42, yb + 1.9, z + 0.02);
  o.box("cor|#22262e", E.x1 - 0.5, yb, -6.4, E.x1 - 0.05, yb + 0.55, -5.9); o.plane("tex|noBreak", E.x1 - 0.51, yb + 0.4, -6.15, 0.36, 0.19, -Math.PI / 2);
  putFit("furn/cardboardBoxOpen.glb", 110.0, yb, -4.85, [0.6, 0.45, 0.5], 0.3); putFit("furn/cardboardBoxOpen.glb", 110.05, yb + 0.45, -4.9, [0.5, 0.35, 0.45], -0.2);
  o.cyl("cor|#c0262e", 113.75, yb, -4.6, 0.09, 0.09, 0.55, 12); // extintor
  // cabos no teto, lâmpada pendurada e fita de LED
  for (let i = 0; i < 4; i++) o.rod(`cor|${["#1b1b1f", "#2a6fd1", "#d8463a", "#1b1b1f"][i]}`, [110.0 + i * 0.05, E.y1 - 0.06, E.z1 - 0.3], [110.0 + i * 0.05, E.y1 - 0.06, E.z0 + 0.3], 0.012);
  for (let i = 0; i < 3; i++) o.rod("cor|#1b1b1f", [110.2, E.y1 - 0.08 - i * 0.02, E.z0 + 0.4], [113.6, E.y1 - 0.08 - i * 0.02, E.z0 + 0.4], 0.01);
  o.rod("cor|#1b1b1f", [111.8, E.y1, -7.8], [111.8, E.y1 - 0.5, -7.8], 0.006); o.geo("lamp|#fff3d6", new THREE.SphereGeometry(0.06, 10, 8).translate(111.8, E.y1 - 0.56, -7.8));
  o.box("glow|#5ff0e0|1.8", E.x0 + 0.02, E.y1 - 0.06, E.z0 + 0.1, E.x1 - 0.02, E.y1 - 0.04, E.z0 + 0.13);
  o.box("glow|#5ff0e0|1.8", E.x0 + 0.02, E.y1 - 0.06, E.z0 + 0.1, E.x0 + 0.05, E.y1 - 0.04, E.z1 - 0.1);
  // a câmera escondida no poste em frente (a CAM 01)
  o.box("cor|#1c1f26", POSTE[0] - 0.06, 3.3, POSTE[2] - 0.2, POSTE[0] + 0.06, 3.4, POSTE[2] - 0.08); o.box("glow|#ff3b3b|2", POSTE[0] - 0.01, 3.37, POSTE[2] - 0.205, POSTE[0] + 0.01, 3.39, POSTE[2] - 0.2);
  return { telas, ledsEsc };
}

// ======================= CASA DA DONA CIDA =======================
function construirCida(o: Obra, P: THREE.Group, putFit: PutFit) {
  const C = CIDA, W = C.x1 - C.x0, r = -C.fachada - 4.0;
  o.em(C.x0, 0, -4.0, 0, () => {
    casa(o, { w: W, d: 7.2, andares: 1, cor: "#f2a48e", seed: 27, recuo: r, frente: "porta", muro: "grade", telhado: "colonial", azulejo: true, numero: "27", calc: "calc|ladrilho" });
    // alpendre: telhadinho de telha em duas colunas brancas
    const a = Math.atan2(0.4, r), L = Math.hypot(r + 0.3, 0.4);
    o.geo("telha", new THREE.BoxGeometry(W - 0.2, 0.05, L).rotateX(a).translate(W / 2, 2.55, -r / 2 + 0.05));
    for (const x of [0.4, W - 0.4]) o.box("cor|#f4f1ea", x - 0.07, 0.12, -0.45, x + 0.07, 2.4, -0.31);
    o.box("cor|#f4f1ea", 0.2, 2.35, -0.48, W - 0.2, 2.45, -0.28);
    // samambaias penduradas e vasos
    for (const x of [1.3, 2.6, 3.8]) { o.rod("cor|#5a4a3a", [x, 2.35, -0.38], [x, 1.95, -0.38], 0.005); o.cyl("cor|#8a5a3a", x, 1.78, -0.38, 0.1, 0.16, 0.18, 10); o.geo("cor|#4f8a3a", new THREE.IcosahedronGeometry(0.3, 1).scale(1.2, 0.8, 1.2).translate(x, 1.85, -0.38)); }
    for (const x of [0.6, 1.9, 4.3]) { o.cyl("cor|#b8603a", x, 0.125, -r + 0.35, 0.16, 0.2, 0.35, 10); o.geo("cor|#3f7a3a", new THREE.IcosahedronGeometry(0.28, 1).scale(1, 1.4, 1).translate(x, 0.75, -r + 0.35)); }
    o.plane("placa|GELADINHO/R$ 1|#ffe14a|#c0262e", 3.0, 0.62, 0.012, 0.8, 0.45);
    o.plane("placa|DEUS É FIEL|#f4f1ea|#2a5aa8", 1.2, 2.5, -r + 0.02, 0.9, 0.22);
  });
  // a cadeira dela na calçada, com a garrafa de café no banquinho
  o.em(CADEIRA_CIDA[0], 0.12, CADEIRA_CIDA[2], 0.35, () => { // cadeira de plástico branca, virada pra rua
    const w = "cor|#f4f2ec";
    o.box(w, -0.24, 0.42, -0.22, 0.24, 0.46, 0.22);
    o.geo(w, new THREE.BoxGeometry(0.46, 0.42, 0.04).translate(0, 0.21, 0).rotateX(-0.18).translate(0, 0.46, -0.22));
    for (const [x, z] of [[-0.21, -0.19], [0.21, -0.19], [-0.21, 0.19], [0.21, 0.19]]) o.rod(w, [x, 0, z * 1.15], [x * 0.95, 0.43, z], 0.022, 6);
    for (const x of [-0.24, 0.24]) o.box(w, x - 0.02, 0.62, -0.2, x + 0.02, 0.65, 0.16);
  });
  o.box("cor|#f4f1ea", CADEIRA_CIDA[0] + 0.45, 0.12, CADEIRA_CIDA[2] - 0.15, CADEIRA_CIDA[0] + 0.8, 0.5, CADEIRA_CIDA[2] + 0.2);
  o.cyl("cor|#c0262e", CADEIRA_CIDA[0] + 0.62, 0.5, CADEIRA_CIDA[2] + 0.02, 0.06, 0.06, 0.28, 10); o.cyl("cor|#f4f1ea", CADEIRA_CIDA[0] + 0.62, 0.78, CADEIRA_CIDA[2] + 0.02, 0.04, 0.04, 0.05, 10);
  o.box("cor|#f4f1ea", CADEIRA_CIDA[0] + 0.5, 0.5, CADEIRA_CIDA[2] - 0.08, CADEIRA_CIDA[0] + 0.56, 0.58, CADEIRA_CIDA[2] - 0.02);
}

// ======================= MORROS: casinhas instanciadas, caixas d'água e mato =======================
function construirMorro(P: THREE.Group, lotes: Lotes) {
  const cV = Math.cos(VILA.ang), sV = Math.sin(VILA.ang);
  const pode = (x: number, z: number, w: number, d: number) => {
    const u = (x - VILA.cx) * cV + (z - VILA.cz) * sV, v = -(x - VILA.cx) * sV + (z - VILA.cz) * cV;
    if (Math.abs(u) < VILA.u + 10 && Math.abs(v) < VILA.v + 10) return false;
    if (RESERVAS.some(([a, b, c, e]) => x > a - 3 && x < c + 3 && z > b - 3 && z < e + 3)) return false;
    return !naVia(x, z, 3) && lotes.livre(retXZ(x - w / 2 - 0.5, z - d / 2 - 0.5, x + w / 2 + 0.5, z + d / 2 + 0.5));
  };
  const casas: THREE.Matrix4[] = [], cols: THREE.Color[] = [], caixas: THREE.Matrix4[] = [], matos: THREE.Matrix4[] = [];
  let i = 0;
  const add = (x: number, z: number, maxFl: number) => {
    const w = 3.4 + hh(i) * 2.4, d = 4 + hh(i + 1) * 2.5, fl = 1 + Math.floor(hh(i + 2) * maxFl), h = fl * 2.8;
    if (!pode(x, z, w, d)) { i++; return; }
    const y = Math.min(ALT(x - w / 2, z - d / 2), ALT(x + w / 2, z + d / 2), ALT(x, z)) - 0.4;
    casas.push(new THREE.Matrix4().compose(new THREE.Vector3(x, y + h / 2, z), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), (z < 0 ? 0 : Math.PI) + (hh(i + 3) - 0.5) * 0.12), new THREE.Vector3(w, h, d)));
    cols.push(new THREE.Color(pick(CORES.concat(["#c9a27a", "#d8c0a0", "#b9b2a6"]), hh(i + 4))).multiplyScalar(1.05));
    if (hh(i + 5) > 0.35) caixas.push(new THREE.Matrix4().compose(new THREE.Vector3(x + (hh(i + 6) - 0.5) * w * 0.6, y + h + 0.35, z), new THREE.Quaternion(), new THREE.Vector3(1, 1, 1)));
    i++;
  };
  for (let z = -42; z > -150; z -= 5.6) for (let x = -360; x < 520; x += 5.2) { const k = hh(x * 3.1 + z * 7.7); if (k < 0.22) { if (k < 0.12 && pode(x, z, 3, 3)) matos.push(new THREE.Matrix4().compose(new THREE.Vector3(x, ALT(x, z) + 1.2, z), new THREE.Quaternion(), new THREE.Vector3(1.6 + k * 8, 1.6 + k * 6, 1.6 + k * 8))); continue; } add(x + (k - 0.5) * 2, z + (hh(x + z) - 0.5) * 2, z > -60 ? 3 : 2); }
  for (let z = 40; z < 140; z += 6) for (let x = -360; x < 520; x += 5.6) { const k = hh(x * 5.3 + z * 3.1); if (k < 0.35) { if (k < 0.2 && pode(x, z, 3, 3)) matos.push(new THREE.Matrix4().compose(new THREE.Vector3(x, ALT(x, z) + 1.2, z), new THREE.Quaternion(), new THREE.Vector3(1.8 + k * 8, 1.8 + k * 6, 1.8 + k * 8))); continue; } add(x + (k - 0.5) * 2, z, 2); }
  for (let x = 30; x > -160; x -= 5.4) for (let z = -34; z < 34; z += 5.8) { const k = hh(x * 2.3 + z * 5.1); if (k < 0.3) { if (k < 0.15 && pode(x, z, 3, 3)) matos.push(new THREE.Matrix4().compose(new THREE.Vector3(x, ALT(x, z) + 1.2, z), new THREE.Quaternion(), new THREE.Vector3(1.8 + k * 8, 1.8 + k * 6, 1.8 + k * 8))); continue; } if (ALT(x, z) > 0.8) add(x, z, 2); }
  const wall = lam("mi_casinha", { map: TX.casinhaTex() }), roof = lam("mi_casinhaLaje", { color: "#9a968e" });
  const g = new THREE.BoxGeometry(1, 1, 1);
  const im = new THREE.InstancedMesh(g, [wall, wall, roof, roof, wall, wall], casas.length);
  casas.forEach((m, k) => { im.setMatrixAt(k, m); im.setColorAt(k, cols[k]); });
  im.castShadow = true; im.receiveShadow = true; P.add(im);
  const cx = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.5, 0.45, 0.7, 10), lam("mi_caixaMorro", { color: "#2b68c8" }), caixas.length);
  caixas.forEach((m, k) => cx.setMatrixAt(k, m)); P.add(cx);
  const mt = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), lam("mi_mato", { color: "#4f8a3a" }), matos.length);
  matos.forEach((m, k) => mt.setMatrixAt(k, m)); mt.castShadow = true; P.add(mt);
}

export { ALT };
void [grades, varal, arCondicionado, antena, janela, CORES];
