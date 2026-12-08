// OS ARREDORES DO BAIRRO (montados uma vez, depois do bairro): as vias de mapa.ts (VIAS) viram pista, calçada, postes
// e fios, e cada uma ganha casas dos dois lados, viradas para ela, seguindo as curvas e subindo o morro (com fundação de
// bloco onde o chão cai). Também: o posto e a borracharia na saída para a serra, a defensa no corte do morro, a placa da
// Vila São Pedro, a igreja matriz com a praça, os galpões da rodovia e alguns carros.
import * as THREE from "three";
import { Obra, hh, pick } from "./pecas";
import { casa, sorteia, Casa, caixaDagua } from "./casas";
import { ALT, ALT0, AMOSTRAS, Amostra, perto } from "./terreno";
import { V3, VILA, vilaPt, IGREJA, RESERVAS, POSTO } from "./mapa";
import type { PutFit } from "./bairro";

export type ArvoreFn = (o: Obra, x: number, y: number, z: number, h: number, seed: number, coqueiro?: boolean) => void;

// ---------------- lotes: retângulos girados que não podem se cruzar ----------------
/** c: centro; ax: direção do lado hw (o lado hd é perpendicular) */
export type Ret = { c: [number, number]; ax: [number, number]; hw: number; hd: number };
const cruza = (a: Ret, b: Ret) => {
  const ns: [number, number][] = [a.ax, [-a.ax[1], a.ax[0]], b.ax, [-b.ax[1], b.ax[0]]];
  const dx = b.c[0] - a.c[0], dz = b.c[1] - a.c[1];
  const raio = (r: Ret, n: [number, number]) => r.hw * Math.abs(r.ax[0] * n[0] + r.ax[1] * n[1]) + r.hd * Math.abs(-r.ax[1] * n[0] + r.ax[0] * n[1]);
  for (const n of ns) if (Math.abs(dx * n[0] + dz * n[1]) > raio(a, n) + raio(b, n)) return false;
  return true;
};
export class Lotes {
  r: Ret[] = [];
  add(r: Ret) { this.r.push(r); }
  livre(r: Ret) { return !this.r.some((q) => cruza(q, r)); }
}
export const retXZ = (x0: number, z0: number, x1: number, z1: number): Ret => ({ c: [(x0 + x1) / 2, (z0 + z1) / 2], ax: [1, 0], hw: Math.abs(x1 - x0) / 2, hd: Math.abs(z1 - z0) / 2 });

/** ponto, direção e altura da via a `s` metros do começo */
const naPos = (a: Amostra, s: number) => {
  let i = 0; while (i < a.s.length - 2 && a.s[i + 1] < s) i++;
  const L = a.s[i + 1] - a.s[i] || 1, k = Math.max(0, Math.min(1, (s - a.s[i]) / L));
  const x = a.p[i][0] + (a.p[i + 1][0] - a.p[i][0]) * k, z = a.p[i][1] + (a.p[i + 1][1] - a.p[i][1]) * k;
  let tx = a.t[i][0] + (a.t[i + 1][0] - a.t[i][0]) * k, tz = a.t[i][1] + (a.t[i + 1][1] - a.t[i][1]) * k; const n = Math.hypot(tx, tz) || 1; tx /= n; tz /= n;
  return { x, z, tx, tz, h: a.h[i] + (a.h[i + 1] - a.h[i]) * k };
};
/** o ponto está na pista (ou calçada, com `extra`) de outra via? */
const emOutra = (a: Amostra | null, x: number, z: number, extra = 0) => {
  for (const b of AMOSTRAS) {
    if (b === a) continue;
    if (x < b.bb[0] || x > b.bb[2] || z < b.bb[1] || z > b.bb[3]) continue;
    if (perto(b, x, z).d < b.via.meia + extra) return true;
  }
  return false;
};

/** faixa de triângulos entre duas linhas de pontos; `quer` diz para onde a face deve olhar */
const tira = (o: Obra, mat: string, A: V3[], B: V3[], quer: (i: number) => V3) => {
  if (A.length < 2) return;
  const pos: number[] = [];
  for (let i = 0; i + 1 < A.length; i++) {
    const a0 = A[i], a1 = A[i + 1], b0 = B[i], b1 = B[i + 1];
    const u = [a1[0] - a0[0], a1[1] - a0[1], a1[2] - a0[2]], v = [b0[0] - a0[0], b0[1] - a0[1], b0[2] - a0[2]];
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], q = quer(i);
    if (n[0] * q[0] + n[1] * q[1] + n[2] * q[2] >= 0) pos.push(...a0, ...a1, ...b0, ...b0, ...a1, ...b1);
    else pos.push(...a0, ...b0, ...a1, ...a1, ...b0, ...b1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(new Float32Array((pos.length / 3) * 2), 2));
  g.computeVertexNormals(); o.geo(mat, g);
};

export function construirArredores(o: Obra, P: THREE.Group, putFit: PutFit, lotes: Lotes, arvore: ArvoreFn) {
  for (const [x0, z0, x1, z1] of RESERVAS) lotes.add(retXZ(x0, z0, x1, z1));
  // a igreja e a praça da vila
  { const [cx, cz] = vilaPt((IGREJA.u0 + IGREJA.u1) / 2, (IGREJA.v0 + IGREJA.v1) / 2); lotes.add({ c: [cx, cz], ax: [Math.cos(VILA.ang), Math.sin(VILA.ang)], hw: (IGREJA.u1 - IGREJA.u0) / 2 + 1, hd: (IGREJA.v1 - IGREJA.v0) / 2 + 1 }); }

  const novas = AMOSTRAS.filter((a) => !a.via.pronta);
  const postesDe = new Map<Amostra, V3[]>();
  const anchors: { a: Amostra; p: V3 }[] = [];

  // =============== PISTAS, CALÇADAS E MEIO-FIO ===============
  novas.forEach((a, vi) => {
    const v = a.via, m = v.meia, c = v.calc ?? 1.8, n = a.p.length;
    const L = (i: number): [number, number] => [-a.t[i][1], a.t[i][0]];   // normal "esquerda"
    const at = (i: number, off: number, dy: number): V3 => { const l = L(i); return [a.p[i][0] + l[0] * off, a.h[i] + dy, a.p[i][1] + l[1] * off]; };
    const up = (): V3 => [0, 1, 0];
    if (v.tipo === "escada") { escadaria(o, a); }
    else {
      const dy = 0.03 + vi * 0.0015;
      tira(o, v.tipo === "concreto" ? "concreto" : "asfalto", a.p.map((_, i) => at(i, -m, dy)), a.p.map((_, i) => at(i, m, dy)), up);
      // faixa do meio (amarela dupla na estrada, branca tracejada nas ruas)
      if (v.tipo === "asfalto" && m >= 2.8) {
        const total = a.s[n - 1], estrada = v.nome.startsWith("ESTRADA") || v.nome === "RODOVIA";
        for (let s = 3; s < total - 3; s += estrada ? 2.2 : 4) {
          const q = naPos(a, s); if (emOutra(a, q.x, q.z, 0.5)) continue;
          const ry = Math.atan2(q.tx, q.tz);
          o.em(q.x, q.h + dy, q.z, ry, () => {
            if (estrada) { for (const dx of [-0.12, 0.12]) o.box("cor|#f2c230", dx - 0.05, 0.004, -1.15, dx + 0.05, 0.008, 1.15); }
            else o.box("cor|#f4f1ea", -0.05, 0.004, -1, 0.05, 0.008, 1);
          });
        }
      }
    }
    // calçadas (cortadas onde cruzam outra pista) com meio-fio e a "saia" de fora
    const hc = v.tipo === "escada" ? 0.45 : 0.13;
    for (const lado of [1, -1]) {
      let A: V3[] = [], B: V3[] = [], C: V3[] = [], E: V3[] = [], NN: V3[] = [];
      const flush = () => {
        if (A.length > 1) {
          tira(o, v.tipo === "escada" ? "reb|#d8d0c0" : "calc|cimento", A, B, up);
          if (v.tipo !== "escada") tira(o, "cor|#d8d6cf", C, A, (i) => [-NN[i][0], 0, -NN[i][2]]);
          tira(o, "cimento", B, E, (i) => NN[i]);
        }
        A = []; B = []; C = []; E = []; NN = [];
      };
      for (let i = 0; i < n; i++) {
        const mid = at(i, lado * (m + c / 2), 0);
        if (emOutra(a, mid[0], mid[2], 0.6)) { flush(); continue; }
        const l = L(i);
        A.push(at(i, lado * m, hc)); B.push(at(i, lado * (m + c), hc)); C.push(at(i, lado * m, 0.0)); E.push(at(i, lado * (m + c), -0.7)); NN.push([l[0] * lado, 0, l[1] * lado]);
      }
      flush();
    }
    // postes com luz e fios (escadaria: postinhos)
    if (v.tipo !== "escada") {
      const ps: V3[] = [], total = a.s[n - 1], passo = v.nome.startsWith("ESTRADA") ? 34 : 26;
      for (let s = 6; s < total - 2; s += passo) {
        const q = naPos(a, s), l: [number, number] = [-q.tz, q.tx], off = m + 0.35;
        const x = q.x + l[0] * off, z = q.z + l[1] * off;
        if (emOutra(a, x, z, 0.4)) continue;
        const y = q.h + 0.13; ps.push([x, y, z]);
        o.geo("cor|#a8a49a", new THREE.CylinderGeometry(0.09, 0.15, 9, 10).translate(x, y + 4.5, z));
        o.box("cor|#8a8680", x - 0.06, y + 8.4, z - 0.06, x + 0.06, y + 8.55, z + 0.06);
        const ax = x - l[0] * 1.4, az = z - l[1] * 1.4;
        o.rod("cor|#a8a49a", [x, y + 7.05, z], [ax, y + 7.05, az], 0.04);
        o.box("cor|#3a3f4a", ax - 0.14, y + 6.9, az - 0.14, ax + 0.14, y + 7.0, az + 0.14); o.box("lamp|#ffe6b0", ax - 0.1, y + 6.88, az - 0.1, ax + 0.1, y + 6.9, az + 0.1);
      }
      for (let i = 0; i + 1 < ps.length; i++) {
        const [p, q] = [ps[i], ps[i + 1]]; if (Math.hypot(q[0] - p[0], q[2] - p[2]) > passo * 1.6) continue;
        o.fio("cor|#1b1b1f", [p[0], p[1] + 8.6, p[2]], [q[0], q[1] + 8.6, q[2]], 0.4, 0.01);
        o.fio("cor|#1b1b1f", [p[0], p[1] + 6.4, p[2]], [q[0], q[1] + 6.4, q[2]], 0.65, 0.013);
      }
      postesDe.set(a, ps);
    } else {
      const ps: V3[] = [];
      for (let s = 4; s < a.s[n - 1]; s += 11) { const q = naPos(a, s), l = [-q.tz, q.tx], x = q.x + l[0] * (m - 0.15), z = q.z + l[1] * (m - 0.15); o.rod("cor|#5a5e66", [x, q.h + 0.4, z], [x, q.h + 3.6, z], 0.05); o.box("lamp|#ffe6b0", x - 0.13, q.h + 3.6, z - 0.13, x + 0.13, q.h + 3.75, z + 0.13); ps.push([x, q.h + 0.4, z]); }
      postesDe.set(a, ps);
    }
  });

  // =============== CASAS DOS DOIS LADOS DE CADA VIA ===============
  const poeCasa = (s: Casa, F: [number, number], f: [number, number], y: number) => {
    const ry = Math.atan2(f[0], f[1]), X: [number, number] = [Math.cos(ry), -Math.sin(ry)];
    const O: [number, number] = [F[0] - X[0] * s.w / 2, F[1] - X[1] * s.w / 2];
    let mn = y;
    for (const [t, dd] of [[0, 0], [s.w, 0], [0, s.d], [s.w, s.d], [s.w / 2, s.d / 2]]) mn = Math.min(mn, ALT(O[0] + X[0] * t - f[0] * dd, O[1] + X[1] * t - f[1] * dd));
    let anc: V3 = [0, 0, 0];
    o.em(O[0], y, O[1], ry, () => {
      if (mn < y - 0.08) o.box("bloco", 0.03, mn - y - 0.4, -s.d + 0.03, s.w - 0.03, 0.02, -0.03);
      anc = casa(o, s) as V3;
    });
    const c = Math.cos(ry), sn = Math.sin(ry);
    return [O[0] + anc[0] * c + anc[2] * sn, y + anc[1], O[1] - anc[0] * sn + anc[2] * c] as V3;
  };
  for (const a of novas) {
    const v = a.via; if (v.casas === undefined) continue;
    const off = v.meia + (v.calc ?? 1.8) + (v.tipo === "escada" ? 0.2 : 0), total = a.s[a.s.length - 1];
    for (const lado of [1, -1] as const) {
      let s = 2, i = 0;
      const seed = v.casas * 10 + (lado > 0 ? 0 : 5);
      while (s < total - 2 && i < 400) {
        i++;
        const R = (k: number) => hh(seed * 31.7 + i * 7.13 + k * 1.91);
        const w = 3.6 + R(1) * 2.8, d = 5.6 + R(2) * 2.4;
        if (s + w > total - 1) break;
        const q = naPos(a, s + w / 2), N: [number, number] = [-q.tz * lado, q.tx * lado];
        const F: [number, number] = [q.x + N[0] * off, q.z + N[1] * off], f: [number, number] = [-N[0], -N[1]];
        const ret: Ret = { c: [F[0] + N[0] * d / 2, F[1] + N[1] * d / 2], ax: [q.tx, q.tz], hw: w / 2 - 0.05, hd: d / 2 - 0.05 };
        // não pode: cruzar outra casa, ficar em cima de outra via, nem enterrar/flutuar demais
        const cantos: [number, number][] = [[-1, 0.15], [1, 0.15], [-1, 1], [1, 1], [0, 0.5]].map(([kx, kd]) => [F[0] - ret.ax[0] * kx * (w / 2) + N[0] * d * kd, F[1] - ret.ax[1] * kx * (w / 2) + N[1] * d * kd]);
        const y = q.h + (v.tipo === "escada" ? 0.05 : 0);
        const alts = cantos.map(([x, z]) => ALT(x, z));
        const proprio = cantos.slice(2).some(([x, z]) => perto(a, x, z).d < off - 0.3);
        const ok = lotes.livre(ret) && !proprio && !cantos.some(([x, z]) => emOutra(a, x, z, 1.9))
          && Math.max(...alts) - y < 3.2 && y - Math.min(...alts) < 4.5;
        if (!ok) { s += 1.3; continue; }
        const ficha = sorteia(w, d, seed * 100 + i, v.det ?? 0.8);
        ficha.ladoE = true; ficha.ladoD = true;
        if (v.tipo === "escada" || (v.calc ?? 1.8) < 1.5) { ficha.semCalcada = true; ficha.recuo = 0; }
        if (v.tipo === "escada" || v.tipo === "concreto") { ficha.andares = Math.min(ficha.andares, 1 + Math.floor(R(3) * 2.6)); if (R(4) > 0.6) ficha.tijoloCima = true; if (R(5) > 0.7) ficha.cor = "#b9b2a6"; }
        anchors.push({ a, p: poeCasa(ficha, F, f, y) });
        lotes.add(ret);
        s += w + (R(6) < 0.12 ? 1.2 + R(7) * 2.5 : 0.04);   // às vezes um beco ou um terreno vazio
      }
    }
  }
  // ramais: do poste mais perto (da mesma via) até cada casa
  for (const { a, p } of anchors) {
    const ps = postesDe.get(a) ?? []; let best: V3 | null = null, bd = 1e9;
    for (const q of ps) { const d = Math.hypot(q[0] - p[0], q[2] - p[2]); if (d < bd) { bd = d; best = q; } }
    if (best && bd < 16) o.fio("cor|#1b1b1f", [best[0], best[1] + (a.via.tipo === "escada" ? 3.2 : 6.3), best[2]], p, 0.25 + bd * 0.02, 0.007);
  }

  // =============== ÁRVORES NAS CALÇADAS E CARROS ===============
  for (const a of novas) {
    if (a.via.tipo === "escada" || a.via.nome.startsWith("ESTRADA") || a.via.nome === "RODOVIA") continue;
    const total = a.s[a.s.length - 1], m = a.via.meia + (a.via.calc ?? 1.8) - 0.55;
    for (let s = 9, k = 0; s < total - 4; s += 17 + hh(k * 3.3 + a.s.length) * 16, k++) {
      const q = naPos(a, s), lado = k % 2 ? 1 : -1, x = q.x - q.tz * lado * m, z = q.z + q.tx * lado * m;
      if (emOutra(a, x, z, 2.5)) continue;
      o.box("terra", x - 0.4, q.h + 0.13, z - 0.4, x + 0.4, q.h + 0.14, z + 0.4);
      arvore(o, x, q.h + 0.13, z, 5 + hh(k + s) * 2, x * 7 + z);
    }
  }
  const carros: [string, Amostra | undefined, number, number][] = [];
  const pelaVia = (nome: string) => AMOSTRAS.find((a) => a.via.nome === nome && !a.via.pronta);
  for (const [nome, ss] of [["RUA PRINCIPAL", [30, 70, 118, 150]], ["ESTRADA DA SERRA", [60, 150]], ["RODOVIA", [40, 120, 200]], ["RUA DO COMÉRCIO", [12, 50]], ["RUA DA MATRIZ", [40, 110]]] as [string, number[]][])
    ss.forEach((s, k) => carros.push([pick(["sedan", "hatchback-sports", "suv", "taxi", "van", "delivery", "truck"], hh(s * 1.7 + k + nome.length)), pelaVia(nome), s, k % 2 ? 1 : -1]));
  for (const [n, a, s, lado] of carros) {
    if (!a) continue; const q = naPos(a, s), off = a.via.meia - 1.15, x = q.x - q.tz * lado * off, z = q.z + q.tx * lado * off;
    if (emOutra(a, x, z, 2)) continue;
    const ry = Math.atan2(q.tx, q.tz) + (lado > 0 ? Math.PI : 0);
    putFit(`mi/car/${n}.glb`, x, q.h + 0.02, z, n === "truck" ? 2.8 : n === "van" || n === "delivery" ? 2.1 : 1.45, ry);
  }

  // =============== SAÍDA PARA A SERRA: posto, borracharia, placas, defensa no corte do morro ===============
  {
    const { x0, x1, z0, z1 } = POSTO;
    o.box("concreto", x0, 0, z0, x1, 0.06, z1);
    for (const [x, z] of [[x0 + 3, z0 + 3], [x1 - 9, z0 + 3], [x0 + 3, z1 - 1.5], [x1 - 9, z1 - 1.5]]) o.box("cor|#f4f1ea", x - 0.2, 0.06, z - 0.2, x + 0.2, 5, z + 0.2);
    o.box("cor|#f4f1ea", x0 + 1.5, 5, z0 + 1.5, x1 - 7.5, 5.5, z1); o.box("cor|#d8463a", x0 + 1.45, 5.2, z1 - 0.05, x1 - 7.45, 5.55, z1 + 0.02);
    o.box("lamp|#ffffff", x0 + 2.5, 4.98, z0 + 2.5, x1 - 8.5, 5.0, z1 - 1);
    o.plane("placa|POSTO SERRA|#d8463a", (x0 + x1 - 6) / 2, 5.3, z1 + 0.03, 7, 0.3);
    for (const x of [x0 + 6, x0 + 11]) for (const z of [z0 + 5.2, z0 + 8.6]) { o.box("concreto", x - 0.9, 0.06, z - 0.4, x + 0.9, 0.22, z + 0.4); o.box("cor|#f4f1ea", x - 0.35, 0.22, z - 0.25, x + 0.35, 1.75, z + 0.25); o.box("cor|#d8463a", x - 0.36, 1.45, z - 0.26, x + 0.36, 1.75, z + 0.26); o.box("cor|#1b1420", x - 0.25, 0.9, z + 0.26, x + 0.25, 1.3, z + 0.27); }
    // lojinha de conveniência
    o.box("reb|#f4f1ea", x1 - 7, 0, z0, x1, 3.4, z0 + 7); o.plane("interior|padaria", x1 - 3.5, 1.3, z0 + 7.01, 5.2, 2.2); o.plane("placa|CONVENIÊNCIA 24H|#2a6fd1", x1 - 3.5, 2.95, z0 + 7.02, 6, 0.55);
    caixaDagua(o, x1 - 2, 3.4, z0 + 2.5, 0.6);
    // totem de preço
    o.box("cor|#5a5e66", x0 + 0.8, 0, z1 - 1, x0 + 1.1, 5.4, z1 - 0.8); o.box("cor|#d8463a", x0 - 0.3, 3.2, z1 - 1.05, x0 + 2.2, 6.4, z1 - 0.75);
    o.plane("placa|GASOLINA/6,19|#1b1420|#ffd400", x0 + 0.95, 4.2, z1 - 0.73, 2.3, 1.5);
  }
  // borracharia do outro lado da estrada
  o.box("concreto", 12, 0, 4.6, 24, 0.05, 13);
  o.box("reb|#e7d3a8", 15, 0, 9, 23, 3.0, 13); o.box("zinco", 14.6, 3.0, 8.4, 23.4, 3.12, 13.2); o.plane("placa|BORRACHARIA 24H|#ffd400|#1b1420", 19, 2.55, 8.98, 6, 0.6, Math.PI);
  for (let k = 0; k < 6; k++) { const x = 13.2 + (k % 3) * 0.75, z = 6 + Math.floor(k / 3) * 0.9; for (let j = 0; j < 3 - (k % 2); j++) o.geo("cor|#1b1b1f", new THREE.TorusGeometry(0.3, 0.12, 6, 12).rotateX(Math.PI / 2).translate(x, 0.12 + j * 0.24, z)); }
  // placas: saindo do bairro e chegando na vila
  const placaGrande = (x: number, z: number, faceX: number, faceZ: number, texto: string, bg: string, fg = "#fbf8ef") => {
    const ry = Math.atan2(faceX, faceZ), y = ALT(x, z), sx = Math.cos(ry), sz = -Math.sin(ry);
    for (const k of [-1.6, 1.6]) o.rod("cor|#5a5e66", [x + sx * k, y, z + sz * k], [x + sx * k, y + 4.6, z + sz * k], 0.08);
    o.plane(`placa|${texto}|${bg}|${fg}`, x, y + 3.6, z, 4.4, 1.6, ry);
    o.plane("cor|#5a5e66", x - faceX * 0.02, y + 3.6, z - faceZ * 0.02, 4.4, 1.6, ry + Math.PI);
  };
  placaGrande(34, -5.6, 1, 0, "ESTRADA DA SERRA/VILA SÃO PEDRO", "#2f7a4a");
  placaGrande(-6, 8.2, -1, 0, "RUA DA ESPERANÇA/CENTRO", "#2f7a4a");
  { const est = AMOSTRAS.find((b) => b.via.nome === "ESTRADA DA SERRA")!, q = naPos(est, est.s[est.s.length - 1] - 28); placaGrande(q.x + q.tz * 7, q.z - q.tx * 7, -q.tx, -q.tz, "BEM-VINDO À/VILA SÃO PEDRO", "#c8a040", "#1b1420"); }
  placaGrande(330, -5.8, -1, 0, "RODOVIA →/SAÍDA DA CIDADE", "#2f7a4a");
  // defensa metálica onde a estrada corta o morro
  {
    const a = AMOSTRAS.find((b) => b.via.nome === "ESTRADA DA SERRA")!, m = a.via.meia + (a.via.calc ?? 1) + 0.25;
    for (const lado of [1, -1]) {
      let prev: V3 | null = null;
      for (let s = 0; s < a.s[a.s.length - 1]; s += 4) {
        const q = naPos(a, s), x = q.x - q.tz * lado * m, z = q.z + q.tx * lado * m;
        if (ALT0(x, z) < 2.5 || emOutra(a, x, z, 2)) { prev = null; continue; }
        o.box("cor|#8a8e94", x - 0.06, 0, z - 0.06, x + 0.06, 0.75, z + 0.06);
        const p: V3 = [x, 0.6, z]; if (prev) { o.rod("cor|#c9ccd2", prev, p, 0.07, 6); } prev = p;
      }
    }
  }

  // =============== VILA SÃO PEDRO: igreja matriz e praça ===============
  igrejaEPraca(o, putFit, arvore);

  // =============== RODOVIA: galpões e oficinas ===============
  const galpoes: [number, number, number, number, string, string][] = [[340, -8, 368, -26, "MATERIAL DE CONSTRUÇÃO", "#d8463a"], [380, -8, 404, -22, "OFICINA DO BETO", "#2a6fd1"], [350, 10, 380, 30, "TRANSPORTADORA", "#3f8a3a"], [420, -8, 452, -28, "DISTRIBUIDORA", "#8a4a9c"], [400, 10, 430, 26, "GALPÃO", "#5a5e66"], [470, 10, 500, 30, "RECICLAGEM", "#b07a2a"]];
  for (const [x0, za, x1, zb, nome, cor] of galpoes) {
    const z0 = Math.min(za, zb), z1 = Math.max(za, zb), front = za < 0 ? z1 : z0, h = 6 + hh(x0) * 2;
    o.box("concreto", x0 - 1, 0, z0 - 1, x1 + 1, 0.06, z1 + 1);
    o.box(`reb|${pick(["#e7d3a8", "#d6e4f0", "#f0e6d2", "#c9c3b6"], hh(x0 + 1))}`, x0, 0, z0, x1, h, z1);
    o.box("fibro", x0 - 0.3, h, z0 - 0.3, x1 + 0.3, h + 0.15, z1 + 0.3);
    const ry = za < 0 ? 0 : Math.PI, fz = front + (za < 0 ? 0.02 : -0.02);
    o.plane("porta|aco|#9aa1ab", (x0 + x1) / 2, 2.2, fz, Math.min(8, (x1 - x0) * 0.4), 4.4, ry);
    o.plane(`placa|${nome}|${cor}`, (x0 + x1) / 2, h - 1, fz + (za < 0 ? 0.01 : -0.01), Math.min(14, x1 - x0 - 2), 1.2, ry);
    o.plane("dec|sujeira", (x0 + x1) / 2, 0.8, fz + (za < 0 ? 0.015 : -0.015), x1 - x0, 1.4, ry);
  }
  void P;
}

// ---------------- escadaria: degraus de concreto, mureta dos dois lados e corrimão no meio ----------------
function escadaria(o: Obra, a: Amostra) {
  const m = a.via.meia;
  for (let i = 0; i + 1 < a.p.length; i++) {
    const [x0, z0] = a.p[i], [x1, z1] = a.p[i + 1], L = Math.hypot(x1 - x0, z1 - z0), h0 = a.h[i], h1 = a.h[i + 1], dh = h1 - h0;
    const k = Math.max(1, Math.round(Math.abs(dh) / 0.17)), ry = Math.atan2(x1 - x0, z1 - z0), base = Math.min(h0, h1) - 0.8;
    o.em(x0, 0, z0, ry, () => {
      for (let j = 0; j < k; j++) { const top = h0 + (dh * (j + (dh > 0 ? 1 : 0))) / k; o.box("concreto", -m, base, (L * j) / k - 0.01, m, top, (L * (j + 1)) / k + 0.01); }
      for (const sx of [-1, 1]) o.box("reb|#d8d0c0", sx > 0 ? m : -m - 0.16, base, -0.02, sx > 0 ? m + 0.16 : -m, Math.max(h0, h1) + 0.55, L + 0.02);
    });
    o.rod("cor|#5a5e66", [x0, h0 + 0.95, z0], [x1, h1 + 0.95, z1], 0.035);
    if (i % 2 === 0) o.rod("cor|#5a5e66", [x0, h0, z0], [x0, h0 + 0.95, z0], 0.03);
  }
  // placa na boca da escadaria
  const [x, z] = a.p[0]; o.rod("cor|#5a5e66", [x + 1.6, 0.12, z], [x + 1.6, 2.9, z], 0.035);
  o.geo(`placaRua|${a.via.nome}`, new THREE.BoxGeometry(0.04, 0.2, 1.3).translate(x + 1.6, 2.9, z));
}

// ---------------- a igreja matriz de São Pedro e a praça na frente (sistema da vila: x = u, z = v) ----------------
function igrejaEPraca(o: Obra, putFit: PutFit, arvore: ArvoreFn) {
  const { u0, u1, v0, v1 } = IGREJA;
  const W = (u: number, v: number) => vilaPt(u, v);
  o.em(VILA.cx, 0, VILA.cz, -VILA.ang, () => {
    // praça: piso de pedra portuguesa, canteiros de grama, caminhos
    o.box("calc|pedras", u0, 0, v0, u1, 0.1, v1);
    for (const [a, b, c, d] of [[u0 + 1, v0 + 1, -6, v0 + 5.5], [6, v0 + 1, u1 - 1, v0 + 5.5], [u0 + 1, v0 + 7, -6, v1 - 1], [6, v0 + 7, u1 - 1, v1 - 1]]) { o.box("cor|#c9c6bd", a, 0, b, c, 0.22, d); o.box("grama", a + 0.12, 0, b + 0.12, c - 0.12, 0.24, d - 0.12); }
    // a igreja (fachada virada para a rua principal)
    const fz = 10.2, bz = v1 - 0.6, H = 8.5;
    o.box("reb|#f4f1ea", -5, 0.1, fz, 5, H, bz);
    o.box("cor|#c8a040", -5.05, 0.1, fz - 0.02, 5.05, 0.6, bz + 0.02);
    // telhado de duas águas
    for (const s of [-1, 1]) o.geo("telha", new THREE.BoxGeometry(5.9, 0.18, bz - fz + 0.6).rotateZ(-s * 0.5).translate(s * 2.6, H + 1.35, (fz + bz) / 2));
    // frontão triangular
    const tri = new THREE.Shape(); tri.moveTo(-5.2, 0); tri.lineTo(5.2, 0); tri.lineTo(0, 3.0); tri.lineTo(-5.2, 0);
    o.geo("reb|#f4f1ea", new THREE.ExtrudeGeometry(tri, { depth: 0.4, bevelEnabled: false }).translate(0, H, fz - 0.4));
    for (const s of [-1, 1]) o.geo("cor|#c8a040", new THREE.BoxGeometry(5.9, 0.22, 0.5).rotateZ(s * -0.52).translate(s * 2.55, H + 1.45, fz - 0.3));
    // torre do sino no meio da fachada, com a cruz
    o.box("reb|#f4f1ea", -1.7, 0.1, fz - 3.2, 1.7, 15, fz + 0.2);
    o.box("cor|#c8a040", -1.8, 11.2, fz - 3.3, 1.8, 11.45, fz + 0.3); o.box("cor|#c8a040", -1.8, 15, fz - 3.3, 1.8, 15.3, fz + 0.3);
    for (const [x, z, ry] of [[0, fz - 3.22, Math.PI], [-1.72, fz - 1.5, -Math.PI / 2], [1.72, fz - 1.5, Math.PI / 2]] as [number, number, number][]) o.plane("cor|#1b1420", x, 13.1, z, 1.3, 2.4, ry);
    o.geo("cor|#3a3f4a", new THREE.SphereGeometry(0.45, 10, 8).translate(0, 12.6, fz - 1.5));
    o.geo("telha", new THREE.ConeGeometry(2.4, 3.2, 4).rotateY(Math.PI / 4).translate(0, 16.9, fz - 1.5));
    o.box("cor|#c8a040", -0.07, 18.4, fz - 1.57, 0.07, 20.2, fz - 1.43); o.box("cor|#c8a040", -0.55, 19.4, fz - 1.57, 0.55, 19.55, fz - 1.43);
    o.plane("cor|#c8a040", 0, 9.7, fz - 3.23, 1.1, 1.1, Math.PI); o.plane("cor|#f4f1ea", 0, 9.7, fz - 3.24, 0.9, 0.9, Math.PI); // relógio
    // porta grande, janelas e vitrais
    o.plane("porta|mad|#6b4a3a", 0, 1.55, fz - 3.23, 1.9, 2.9, Math.PI); o.box("cor|#c8a040", -1.15, 0.1, fz - 3.3, 1.15, 3.15, fz - 3.22);
    for (const x of [-3.6, 3.6]) { o.plane("cor|#3f6fb0", x, 4.5, fz - 0.02, 0.9, 2.2, Math.PI); o.box("cor|#c8a040", x - 0.55, 3.3, fz - 0.06, x + 0.55, 3.38, fz); }
    for (const z of [13, 16, 19]) for (const s of [-1, 1]) o.plane(pick(["cor|#3f6fb0", "cor|#c8463a", "cor|#e0b040"], hh(z + s)), s * 5.02, 4.8, z, 0.9, 2.4, s * Math.PI / 2);
    o.plane("placa|IGREJA MATRIZ/SÃO PEDRO|#f4f1ea|#1b1420", 0, 7.4, fz - 3.24, 2.6, 0.7, Math.PI);
    // escadaria da igreja
    for (let k = 0; k < 4; k++) o.box("concreto", -2.4 - k * 0.3, 0.1, fz - 3.3 - (4 - k) * 0.38, 2.4 + k * 0.3, 0.1 + (k + 1) * 0.15, fz - 3.2);
    // postes da praça
    for (const [x, z] of [[-12, 7], [12, 7], [-12, 19], [12, 19]]) { o.rod("cor|#2a2c30", [x, 0.1, z], [x, 3.6, z], 0.06); o.geo("lamp|#ffe6b0", new THREE.SphereGeometry(0.25, 10, 8).translate(x, 3.8, z)); }
    // banca e o pipoqueiro
    o.box("cor|#2f7a4a", 13, 0.1, 13, 15.4, 2.5, 15); o.box("cor|#2f7a4a", 12.8, 2.5, 12.8, 15.6, 2.58, 15.2); o.plane("placa|REVISTAS|#2f7a4a", 14.2, 2.2, 12.98, 2.1, 0.4, Math.PI);
    o.box("cor|#d8463a", -14.8, 0.1, 13.2, -13.6, 1.0, 13.9); o.box("cor|#f4f1ea", -14.8, 1.0, 13.2, -13.6, 1.7, 13.9); o.box("cor|#d8463a", -15, 1.7, 13.0, -13.4, 1.8, 14.1); o.plane("placa|PIPOCA|#d8463a", -14.2, 1.35, 13.18, 1.1, 0.4, Math.PI);
  });
  for (const [u, v, ry] of [[-9, 6.4, 0], [9, 6.4, 0], [-9, 20.4, Math.PI], [9, 20.4, Math.PI]] as [number, number, number][]) { const [x, z] = W(u, v); putFit("mi/furn/bench.glb", x, 0.1, z, [1.6, 0.85, 0.55], ry - VILA.ang, {}); }
  for (const [u, v, h] of [[-15, 8.5, 6.5], [15, 8.5, 6], [-15.5, 18.5, 7], [16, 18.5, 6.4], [-8, 18.6, 5.5], [8, 18.6, 5.8]] as [number, number, number][]) { const [x, z] = W(u, v); arvore(o, x, 0.24, z, h, x * 5 + z, Math.abs(u) < 10 && v > 18); }
}
