// DESFILE DO 2.5D (1080 x 1920, 60 quadros por segundo): roupas, corpos e rostos, objetos na mão, figurantes com tiques e os poderes novos.
import React, { useLayoutEffect, useRef } from "react";
import * as THREE from "three";
import { useCurrentFrame } from "remotion";
import { IVOU, NARA } from "../videos/ivou5/cast";
import type { PaperLook } from "../videos/microondas/paper";
import { titulo } from "./EstilosPoderes2D";
import { CORPOS25, ROUPAS25, telaCel } from "./Folha25Estilos";
import { C1, CARGA, E1, E2, E3, E4, KATA } from "./TecnicasFluidas";
import { K, METRO, PF } from "./acoesPlus";
import { anelChoque, faiscas, poeira } from "./efeitos2d";
import { estrelaAcerto } from "./efeitosLuta";
import { vestir } from "./estilos";
import { look25, telaEscala } from "./estilos25";
import { Evento25, Pessoa25, figurante25 } from "./figurantes25";
import { GUARDA, guarda, lancado, reacaoLeve, reacaoMedia } from "./luta";
import { Op25, fluido25, lutador25, pontoEm25, rostos as rostos0, sino } from "./luta25";
import { Marca, curva, emQ, emTempo, tempoGolpe } from "./luta60";
import { piscar } from "./movimento";
import type { Objeto } from "./objetos";
import { clamp, lerp } from "./papel";
import { Look25, M, POSE0, Pose25, Tela, boneco25, esqueleto, naTela, sombra25 } from "./papel25";
import { bracoBorracha, cubos, fumaca, jatoVivo, muroPedra, pocaSombra, sombraViva, somEscrito } from "./poderesMundo";
import type { NomeExpressao } from "./rosto";

type G = CanvasRenderingContext2D; type P2 = [number, number]; type V3 = [number, number, number];
const W = 1080, H = 1920, sm = (a: number, b: number, x: number) => sino((x - a) / (b - a || 1)), FN = "Segoe UI, sans-serif";
const I0 = { ...IVOU, patch: undefined } as PaperLook, N0 = NARA as PaperLook;
const NOMES: Record<string, string> = { quimono: "quimono (Japão)", hanbok: "hanbok (Coreia)", hanfu: "hanfu (China)", qipao: "qipao (China)", aodai: "ao dai (Vietnã)", sari: "sári (Índia)", kurta: "kurta (Índia)", sherwani: "sherwani (Índia)", thobe: "thobe (Arábia)", abaya: "abaya (Golfo)", agbada: "agbada (Nigéria)", dashiki: "dashiki (África Oc.)", kente: "kente (Gana)", shuka: "shuka (Quênia)", poncho: "poncho (Andes)", pollera: "pollera (Bolívia)", huipil: "huipil (Guatemala)", charro: "charro (México)", gibao: "gibão (Nordeste)", baiana: "baiana (Bahia)", gaucho: "gaúcho (Sul)", caipira: "caipira", kilt: "kilt (Escócia)", terno: "terno", punk: "punk", gotico: "gótico", hiphop: "hip-hop", grunge: "grunge", pirata: "pirata", ninja: "ninja", samurai: "samurai", mago: "mago", uniforme: "uniforme" };
const ROUP = ROUPAS25.slice(1).map(([n, l]) => [NOMES[n] ?? n, look25(l)] as [string, Look25]), CORP = ([["gordo, nariz de batata", 0], ["magro, nariz adunco", 1], ["idosa de coque", 2], ["criança", 3], ["adolescente", 4], ["forte, queixo quadrado", 5], ["nariz arrebitado", 6], ["desleixado", 7], ["palhaço", 8], ["narigudo de capa", 9]] as [string, number][]).map(([n, i]) => [n, look25(i === 6 ? ({ ...CORPOS25[i][1], hairStyle: "lisoLongo" } as PaperLook) : CORPOS25[i][1])] as [string, Look25]);
const OBJ: [Objeto, string][] = [["celular", "celular"], ["xicara", "xícara"], ["livro", "livro"], ["sacola", "sacola"], ["guardaChuva", "guarda-chuva"], ["microfone", "microfone"], ["vassoura", "vassoura"], ["garrafa", "garrafa"], ["lupa", "lupa"], ["pao", "pão"], ["caneta", "caneta"], ["controle", "controle"]];
const GENTE = [1, 10, 15, 20, 6, 23, 28, 13, 24, 21, 32, 4].map((i) => ROUP[i][1]);

const rostos: typeof rostos0 = (...a) => { const f = rostos0(...a); return (q) => { const r = f(q); return { ...r, fx: { ...r.fx, exclaim: 0 } }; }; };
const SEG = [{ n: "roupas", dur: 56 * 6 }, { n: "corpos", dur: 112 }, { n: "objetos", dur: 112 }, { n: "gente", dur: 170 }, { n: "borracha", dur: 100 }, { n: "elementos", dur: 112 }, { n: "copias", dur: 92 }, { n: "sombras", dur: 80 }] as const;
const INI = SEG.map((_, i) => SEG.slice(0, i).reduce((s, p) => s + p.dur, 0));
export const DESF25_DUR = SEG.reduce((s, p) => s + p.dur, 0) * 2;

const CORES = [["#8fd0c8", "#f2c879"], ["#f0a98a", "#7fb8d8"], ["#a9c4f0", "#f2dc9a"], ["#c9b2e8", "#9ad0a0"], ["#f2c2cf", "#8fb0d8"], ["#a8dca8", "#f0c08a"]];
const ROS: NomeExpressao[] = ["sorrisao", "curioso", "determinado", "planoMaligno", "entediado", "empolgado" as NomeExpressao];
/** seis pessoas em duas fileiras, cada uma girando com mola */
const giros = fluido25([[2, 40, { giro: 360 }], [40, 60, { giro: 385 }]], 70);
const grade = (g: G, l: number, itens: [string, Look25, Objeto?][], a: string, b: string, cor: string[], modo: "gira" | "segura") => {
  g.fillStyle = cor[0]; g.fillRect(0, 0, W, H); g.fillStyle = cor[1]; for (const y of itens.length < 4 ? [1240] : [930, 1640]) g.fillRect(0, y, W, y < 1000 ? 110 : 300);
  itens.forEach(([nome, L, ob], i) => {
    const t = l - i * 1.6, col = Math.min(3, itens.length - (i < 3 ? 0 : 3)), x = (i % 3) * 352 + 12 + (3 - col) * 176, y = itens.length < 4 ? 640 : i < 3 ? 330 : 1040, e = sm(-6, 8, t), w = 352, h = 690, s = i % 2 ? -1 : 1, gi = modo === "gira" ? giros(Math.max(0, t)).giro * s : 38 * Math.sin((t - 8) * 0.075 * 1.3) * s, vel = modo === "gira" ? (giros(Math.max(0, t)).giro - giros(Math.max(0, t - 2)).giro) * s : Math.cos((t - 8) * 0.0975) * 6 * s, res = Math.sin(l * 0.13 + i);
    const mexe = modo === "segura" ? 0.5 + 0.5 * Math.sin(t * 0.11 + i) : 0, onde: V3 = [0, 0, 0], baixo = ob === "sacola" || ob === "vassoura";
    const P: Pose25 = { ...POSE0, giro: gi, peL: gi, peR: gi, y: res * 1.2, frente: res, cabGiro: clamp(-vel * 2.2, -30, 30), lado: clamp(vel * 0.4, -6, 6), lx: 34 + Math.abs(vel) * 2.4, rx: 34 + Math.abs(vel) * 2.4, ly: -262 + Math.abs(vel) * 2, ry: -262 + Math.abs(vel) * 2, ...(modo === "segura" ? { lx: 22 + 14 * mexe, ly: baixo ? -170 + 20 * mexe : lerp(-120, -20, mexe), lz: baixo ? 70 : 150, cabFrente: baixo ? 6 : 8 - 10 * mexe, olhaX: -0.4 } : {}) };
    g.save(); g.translate(x, y + (1 - e) * 120); g.globalAlpha = e; const tela0 = telaCel(w, h, 6.1, 1.02, 22), tela = telaEscala(tela0, onde, L.anat!.escala), C = esqueleto(P, onde, L.anat); sombra25(g, C, tela, 0);
    boneco25(g, L, P, C, tela, { face: rostos([[0, ROS[i % 6]], [26, ROS[(i + 2) % 6]]])(t), fase: l / 30, pisca: piscar(l, i * 3 + 1), balanco: clamp(vel * 0.09, -1, 1), segura: ob ? { l: ob } : undefined });
    g.textAlign = "center"; g.fillStyle = "#123a40"; g.font = `700 29px ${FN}`; g.fillText(nome, w / 2, h + 8); g.restore();
  });
  titulo(g, a, b);
};

// ---- cenas com câmera ----------------------------------------------------------------------------------------------------------------------
const camera = (az: number, d: number, alt: number, olha: V3, fov = 34): Tela => { const cam = new THREE.PerspectiveCamera(fov, W / H, 0.05, 200), a = (az * Math.PI) / 180; cam.position.set(olha[0] + Math.sin(a) * d, alt, olha[2] + Math.cos(a) * d); cam.lookAt(...olha); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); cam.matrixWorldInverse.copy(cam.matrixWorld).invert(); return { cam, W, H }; };
const pj = (t: Tela, x: number, y: number, z = 0): P2 => { const q = naTela(t, new THREE.Vector3(x, y, z)); return [q.x, q.y]; }, esc = (t: Tela, x: number, y = 1, z = 0) => naTela(t, new THREE.Vector3(x, y, z)).k / M / METRO;
const fundo = (g: G, t: Tela, ceu: [string, string], chao: string) => { const y = naTela(t, t.cam.position.clone().add(new THREE.Vector3(0, 0, -1).applyQuaternion(t.cam.quaternion).setY(0).normalize().multiplyScalar(60)).setY(0)).y, gr = g.createLinearGradient(0, 0, 0, y); gr.addColorStop(0, ceu[0]); gr.addColorStop(1, ceu[1]); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.fillStyle = chao; g.fillRect(0, y, W, H - y); g.save(); g.globalAlpha = 0.2; g.strokeStyle = "#ffffff"; g.lineWidth = 3; for (let i = -14; i <= 14; i++) for (const [a, b] of [[[i, -14], [i, 6]], [[-14, i], [14, i]]]) { const p = naTela(t, new THREE.Vector3(a[0], 0, a[1])), q = naTela(t, new THREE.Vector3(b[0], 0, b[1])); if (p.d < 0.5 || q.d < 0.5) continue; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(q.x, q.y); g.stroke(); } g.restore(); };
const op = (id: string, look: Look25, acao: Op25["acao"], q: number, x: number, d: 1 | -1, m: Partial<Op25> = {}): Op25 => ({ id, look, acao, q, x, z: 0, chao: 0, d, seed: id.length + 2, ...m });
const no = (g: G, t: Tela, x: number, f: () => void, y = 0, z = 0) => { const [a, b] = pj(t, x, y, z), k = esc(t, x, 1, z); g.save(); g.translate(a, b); g.scale(k, k); f(); g.restore(); };
const bate = (g: G, p: P2, t: number, r: number) => { if (t < 0 || t > 24) return; estrelaAcerto(g, p[0], p[1], t, r, { cor: "#ffb04a" }); faiscas(g, p[0], p[1], t, "#ffb04a", { raio: r * 2.4, n: 12 }); anelChoque(g, p[0], p[1], t, { raio: r * 2, achatado: 1, vida: 12 }); };

const LIVOU = look25(I0, { musculo: 0.6 }), CAP = look25({ ...I0, skin: "#d9a77c", hair: "#231815", hairStyle: "raspado", shirt: "#5a6a4a", pants: "#3a3f4a", shoes: "#2a2622", barba: "cheia", estilo: { peso: 0.7, rosto: { quadrado: 0.9 }, nariz: "batata" } } as PaperLook), NINJA = look25(vestir({ ...I0, skin: "#8a5230", hair: "#c5283d", hairStyle: "espetado" } as PaperLook, "ninja", { cor: "#7a1f24", cor2: "#f2a93b", chapeu: "faixaTesta", chapeuCor: "#f2a93b", chapeuCor2: "#7a1f24" }));
const pegaR = (n: string) => ROUP.find(([k]) => k.startsWith(n))![1];
const VIVA: { L: Look25; x: number; z: number; p: Pessoa25; segura?: { l?: Objeto; r?: Objeto } }[] = [
  { L: pegaR("baiana"), x: -0.88, z: 0.1, p: { seed: 4, base: { giro: 18, peL: 18, peR: 18 }, roteiro: [[6, "pensar"], [132, "maosNaCintura"]], eventos: [{ f: 92, tipo: "susto", x: 0.5 }] } },
  { L: CORP[0][1], x: 0, z: -0.5, p: { seed: 9, roteiro: [[10, "cocarBarriga"], [62, "bocejar"]], eventos: [{ f: 93, tipo: "comemora" }] } },
  { L: CORP[3][1], x: 0.42, z: 0.55, p: { seed: 2, base: { giro: -10, peL: -10, peR: -10 }, roteiro: [[4, "cocarCabeca"], [54, "esfregarMaos"]], eventos: [{ f: 91, tipo: "medo", x: 0.6 }] } },
  { L: pegaR("terno"), x: 0.92, z: -0.3, p: { seed: 6, base: { giro: -22, peL: -22, peR: -22 }, roteiro: [[8, "olharRelogio"], [58, "baterPe"], [138, "cocarNuca"]], eventos: [{ f: 94, tipo: "graca", x: 0.3 } as Evento25] } },
];
const vivos = new Map<number, ReturnType<typeof figurante25>>();
const HITS = [26, 50, 57, 64, 71], FIM = 84, BOR = { nome: "bor", dur: 400, chaves: [K(0, GUARDA), K(16, PF({ ...GUARDA, lean: -14, legL: [28, 0.4] })), K(25, PF({ ...GUARDA, lean: 16, legR: [32, 0.45], legL: [28, 0.05] })), K(42, GUARDA), ...HITS.slice(1).flatMap((h) => [K(h - 3, PF({ ...GUARDA, lean: -4 })), K(h, PF({ ...GUARDA, lean: 14, legR: [30, 0.4] }))]), K(78, PF({ ...GUARDA, lean: -18, legL: [32, 0.5] })), K(FIM, PF({ ...GUARDA, lean: 20, legR: [34, 0.5], legL: [30, 0.02] })), K(120, GUARDA)] };

export const desenharDesfile25 = (g: G, f: number) => {
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, W, H); let i = 0; while (i < SEG.length - 1 && f >= INI[i + 1]) i++; const n = SEG[i].n, l = f - INI[i];
  if (n === "roupas") { const b = Math.min(5, Math.floor(l / 56)); grade(g, l - b * 56, ROUP.slice(b * 6, b * 6 + 6), "Roupas do mundo no 2.5D", "o desenho fica colado no corpo quando gira", CORES[b], "gira"); }
  else if (n === "corpos") { const b = Math.min(1, Math.floor(l / 56)); grade(g, l - b * 56, CORP.slice(b * 5, b * 5 + 5), "Corpos, rostos e idades", "nariz, barba e barriga têm volume de verdade", CORES[b + 2], "gira"); }
  else if (n === "objetos") { const b = Math.min(1, Math.floor(l / 56)); grade(g, l - b * 56, OBJ.slice(b * 6, b * 6 + 6).map(([o, nome], j) => [nome, GENTE[b * 6 + j], o]), "Cada objeto tem a sua pegada", "os dedos fecham em volta dele", CORES[b + 4], "segura"); }
  else if (n === "gente") {
    const t = camera(lerp(-20, 20, l / 170), 8.6, 1.6, [0, 1.0, 0], 36); fundo(g, t, ["#7fc4e8", "#d8f0f4"], "#c9b48a"); const est = l - 90; if (est > 0 && est < 40) { const [x, y] = pj(t, 1.5, 1.5, -2.6); anelChoque(g, x, y, est, { raio: 420, achatado: 1, vida: 22 }); faiscas(g, x, y, est, "#ffd23c", { raio: 420, n: 18 }); }
    VIVA.map((p, j) => ({ p, j, d: naTela(t, new THREE.Vector3(p.x, 1, p.z)).d })).sort((a, b) => b.d - a.d).forEach(({ p, j }) => { const onde: V3 = [p.x, 0, p.z]; if (!vivos.has(j)) vivos.set(j, figurante25(p.p, onde, p.L.anat, 190)); const e = vivos.get(j)!(l), C = esqueleto(e.P, onde, p.L.anat), te = telaEscala(t, onde, p.L.anat!.escala); sombra25(g, C, te, 0); boneco25(g, p.L, e.P, C, te, { face: e.rosto, fase: l / 30, segura: p.segura, balanco: 0.15 * Math.sin(l * 0.09 + j) }); });
    somEscrito(g, "BUM!", 820, 440, est, 150, { cor: "#ff8a3c" }); titulo(g, "Figurantes vivos", "olho, cabeça, corpo e só depois a mão"); }
  else if (n === "borracha") {
    const q = tempoGolpe(l, [{ f: 26, dur: 8, vel: 0.2 }, { f: FIM, dur: 10, vel: 0.15 }]), b = op("cbb", CAP, emTempo("cbb", [[0, guarda()], [26, reacaoMedia()], [46, guarda()], ...HITS.slice(1).map((h) => [h, reacaoLeve()] as Marca), [FIM, lancado({ dist: 0.55, alt: 0.7, caido: 80 })]] as Marca[]), q, 1.0, -1, { rosto: rostos([[0, "furioso"], [26, "choque"], [40, "determinado"], [50, "esforco"], [FIM, "tonto"]], 3) }), a = op("ibb", LIVOU, BOR, q, -1.0, 1, { rosto: rostos([[0, "determinado"], [20, "gritando"], [40, "sorrisao"], [50, "gritando"]]) });
    const t = camera(lerp(-40, 30, l / 100), lerp(9.4, 11.6, sm(74, 92, l)), 1.5, [lerp(0.05, 0.45, sm(70, 96, l)), 0.98, 0], 34); fundo(g, t, ["#ffcf8a", "#ffe9c4"], "#d09a68"); lutador25(g, b, t); const inf = lutador25(g, a, t, { semBraco: 1 }); const S3 = naTela(t, inf.C.ombro[1]), S: P2 = [S3.x, S3.y], peito = (s: number): P2 => { const p = pontoEm25(b, s, "peito"); return pj(t, p.x - 0.12, p.y - 0.08, p.z); }, A = peito(q < FIM ? q : FIM), k = inf.k;
    const ex = curva(q, [[0, 0.14], [18, -0.22], [21, -0.24], [26, 1], [32, 0.95], [40, 0.16], [46, 0.04], ...HITS.slice(1).flatMap((h) => [[h, 0.98], [h + 3.5, 0.2]] as P2[]), [78, -0.3], [FIM, 1.02], [90, 0.96], [100, 0.2], [120, 0.1]]), pu = curva(q, [[0, 0.8], [20, 1.2], [26, 2.4], [32, 2.2], [42, 0.9], [72, 1.3], [78, 1.5], [FIM, 3.2], [90, 3], [102, 0.9]]), T: P2 = [lerp(S[0] + 50 * k, A[0] - 50 * k, ex), lerp(S[1] + 60 * k, A[1], Math.max(0, ex)) + (ex < 0 ? -ex * 200 * k : 0)];
    bracoBorracha(g, S, T, 50 * k, LIVOU.skin, LIVOU.shirt, q, { mole: curva(q, [[0, 0.3], [20, 0.8], [26, 0.12], [32, 0.8], [46, 0.4], [78, 0.9], [FIM, 0.1], [92, 0.8]]), punho: pu }); for (const h of [...HITS, FIM]) bate(g, peito(h), q - h, (h === FIM ? 190 : h === 26 ? 140 : 80) * k); if (q > 100) no(g, t, pontoEm25(b, q, "centro").x, () => poeira(g, 0, 0, q - 100, { forca: 1.4 }));
    titulo(g, "Corpo de borracha", "estica em 3D, do ombro até o outro"); somEscrito(g, "BOING!", 540, 480, q - 26, 150, { cor: "#ff8a3c", vida: 16 }); somEscrito(g, "PLOFT!", 540, 480, q - FIM, 170, { cor: "#ff5a3c" }); }
  else if (n === "elementos") {
    const j = Math.min(3, Math.floor(l / 28)), q = l - j * 28, L = [pegaR("shuka"), pegaR("quimono"), pegaR("agbada"), pegaR("ao dai")][j], t = camera([lerp(40, 12, q / 28), lerp(-40, -8, q / 28), lerp(34, -10, q / 28), lerp(-16, 34, q / 28)][j], 8.6, 1.45, [0.3, 1.0, 0], 36); fundo(g, t, ([["#d9a86a", "#f2d8a8"], ["#4a8fc4", "#bfe6f2"], ["#5a1f2a", "#e8844a"], ["#8fd0c8", "#eafaf0"]] as [string, string][])[j], ["#a87a4a", "#5a86a0", "#5a3030", "#8fb08a"][j]);
    const o = op("el" + j, L, [E1, E2, E3, E4][j], q, -0.75, 1, { rosto: rostos([[0, "determinado"], [9, "gritando"], [22, "determinado"]]) }); if (j === 0) { const [x, y] = pj(t, 1.1, 0), k = esc(t, 1.1); muroPedra(g, x, y, 400 * k, 520 * k, q - 11); if (q > 11) cubos(g, x, y, q - 11, 420 * k, { cor: "#8f8a94", n: 10 }); } const inf = lutador25(g, o, t); if (j) { const m = inf.dedos[inf.frente], alvo = pj(t, 3.2, j === 1 ? 1.6 : 1.1, 0); jatoVivo(g, m, alvo, sm(7, 19, q), [0, 80, 120, 190][j] * inf.k, l, (["agua", "agua", "fogo", "ar"] as const)[j]); } if (j === 0 && q > 12) no(g, t, -0.4, () => poeira(g, 0, 0, q - 12, { forca: 1.3 }));
    titulo(g, "Quatro elementos", ["pedra", "água", "fogo", "ar"][j], j === 2); }
  else if (n === "copias") {
    const s = 34, t = camera(lerp(-26, 24, l / 92), lerp(5.8, 10.6, sm(s - 4, s + 12, l)), lerp(1.2, 1.9, sm(s - 4, s + 12, l)), [0, 0.95, -0.2], 36); fundo(g, t, ["#3a4a7a", "#b8a0d0"], "#5a5a80"); const pos: [number, number, 1 | -1][] = [[0, 0.5, 1], [-0.95, -0.4, 1], [0.95, -0.4, -1], [-1.25, -1.7, 1], [1.25, -1.7, -1]];
    pos.map((p, j) => ({ p, j, d: naTela(t, new THREE.Vector3(p[0], 1, p[1])).d })).sort((a, b) => b.d - a.d).forEach(({ p, j }) => { const q = l - s - 2 - j * 3; if (j === 0 && l < s + 3) lutador25(g, op("selo", NINJA, C1, l * 1.1, -0.3, 1, { z: 0.5, gira: () => -58, rosto: rostos([[0, "determinado"], [26, "esforco"]]) }), t); else if (q > 2) lutador25(g, op("cp" + j, NINJA, KATA, q, p[0], p[2], { z: p[1], rosto: rostos([[0, "determinado"], [6, "gritando"]]) }), t); const [x, y] = pj(t, p[0], 0.9, p[1]), k = esc(t, p[0], 1, p[1]); fumaca(g, x, y, l - s - j * 3, 330 * k, { seed: j + 2, vida: 26 }); });
    titulo(g, "Cópias de fumaça", "cada uma no seu lugar do espaço", true); somEscrito(g, "PUF!", 540, 470, l - s - 1, 140, { cor: "#8fb0ff", borda: "#22304e" }); }
  else {
    const t = camera(lerp(20, -18, l / 80), 10, 1.6, [0, 1.02, -0.2], 36); fundo(g, t, ["#0c0a22", "#3a2060"], "#1c1436"); ([[-1.15, -1.5, LIVOU], [1.15, -1.5, CAP], [-0.95, -0.1, NINJA], [0.98, -0.1, pegaR("samurai")]] as [number, number, Look25][]).map((p, j) => ({ p, j, d: naTela(t, new THREE.Vector3(p[0], 1, p[1])).d })).sort((a, b) => b.d - a.d).forEach(({ p, j }) => { const [x, y] = pj(t, p[0], 0, p[1]), k = esc(t, p[0], 1, p[1]), u = sm(14 + j * 4, 36 + j * 4, l); pocaSombra(g, x, y, 190 * k * sm(6 + j * 4, 18 + j * 4, l), l); if (u <= 0) return; const o = op("sb" + j, p[2], guarda(), l + j * 7, p[0], p[0] < 0 ? 1 : -1, { z: p[1], rastro: 0, gira: () => (p[0] < 0 ? -40 : 40) }), inf = lutador25(g, o, t, { soCamada: true, semSombra: true }); sombraViva(g, inf.camada!, y, u, l); if (u > 0.985) { g.save(); g.fillStyle = "#d8c0ff"; g.shadowColor = "#8a5cff"; g.shadowBlur = 18; for (const s of [-1, 1]) { const c = inf.C.cabeca, v = c.o.clone().addScaledVector(c.X, s * 27 * M).addScaledVector(c.Y, 4 * M).addScaledVector(c.Z, 70 * M); if (c.Z.dot(inf.tela.cam.position.clone().sub(c.o).normalize()) < 0.15) continue; const e = naTela(inf.tela, v); g.beginPath(); g.ellipse(e.x, e.y, 10 * e.k, 5 * e.k, s * 0.25, 0, 7); g.fill(); } g.restore(); } });
    lutador25(g, op("dono", LIVOU, emTempo("dono", [[0, CARGA(30)], [30, guarda()]] as Marca[]), l, 0, 1, { z: 0.7, gira: () => -62, rosto: rostos([[0, "esforco"], [30, "planoMaligno"]]) }), t, { amb: [0.72, 0.66, 0.95] }); titulo(g, "Exército de sombras", "sobem do chão com o corpo de cada um", true); }
};
export const Desfile25: React.FC = () => {
  const f = useCurrentFrame(), ref = useRef<HTMLCanvasElement>(null); useLayoutEffect(() => desenharDesfile25(ref.current!.getContext("2d")!, emQ(f)), [f]);
  return <div style={{ position: "absolute", inset: 0 }}><canvas ref={ref} width={W} height={H} style={{ width: "100%", height: "100%" }} /><div style={{ position: "absolute", right: 40, top: 130, fontFamily: "Impact, sans-serif", fontSize: 34, color: "rgba(255,255,255,0.35)" }}>@Rickidiculo</div></div>;
};
void N0; void W;
