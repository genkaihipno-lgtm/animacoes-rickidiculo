// TESTE DO KIT DE EDIÇÃO (16/12/2026): cena aleatória de 9 s para provar design.ts, legenda.ts, camera.ts e som.ts juntos.
// Quarto roxo (frio) -> whip pan -> rua laranja (quente): a paleta muda na virada. Duas bolas caem; cada queda = tremor + punch-in +
// som com o transiente no quadro do contato. Tudo sorteado com semente (sorteio/ruido), nunca Math.random.
import * as THREE from "three";
import { POSE0, Pose25, Tela, boneco25, esqueleto, naTela, sombra25 } from "../../bonecos/papel25";
import { DESIGN, FPS, sorteio } from "../../edicao/design";
import { planejarLegendas } from "../../edicao/legenda";
import { Enfase, Impacto } from "../../edicao/camera";
import { IV } from "../ivou6/elenco";
import { Cam, comRosto, face, semSuor } from "../ivou6/nucleo";

export const QUADROS = 540, CORTE = 4.8, W = 1080, H = 1920;
export const CAM_A: Cam = { pos: [0, 1.05, 3.2], look: [0, 0.95, 0], fov: 45 };
export const CAM_B: Cam = { pos: [-1.35, 1.15, 2.3], look: [0.1, 0.95, 0], fov: 42 }; // outro ângulo (>= 30°) e mais perto: não é pulo de imagem
export const camera = (T: number) => (T < CORTE ? CAM_A : CAM_B);
export const ONDE: [number, number, number] = [0.45, 0, 0]; // Ivou à direita: a legenda fica livre no meio
export const QUEDAS = [{ de: 1.2, t: 2.0, x: -0.45, r: 0.16, cor: "#ff7a3d" }, { de: 6.2, t: 7.0, x: -0.2, r: 0.3, cor: "#3dd6ff" }];
export const IMPACTOS: Impacto[] = [{ t: 2.0, forca: 0.65, dir: [0, 1] }, { t: 7.0, forca: 1, dir: [0.6, 1] }];
export const ENFASES: Enfase[] = [{ t: 2.0 }, { t: 7.0, escala: 1.22 }];
export const LEG = planejarLegendas([
  { texto: "Um teste aleatório", de: 0.3, ate: 1.15, y: 0.36 }, // sai antes da bola entrar na tela
  { texto: "Mas a bola caiu!", de: 2.05, destaque: "caiu", y: 0.36 }, // depois que ela pousa (o texto conta o que já aconteceu)
  { texto: "Agora na rua", de: 5.0, ate: 6.05, y: 0.36 }, // sai antes da bola grande cair (regra 9)
  { texto: "E veio uma MAIOR", de: 7.1, destaque: "maior", y: 0.36 }, // entra depois que ela pousa
]);
export const SONS = { soco: { arq: "teste-edicao/soco-forte-01.ogg", batida: 0.032 }, explosao: { arq: "teste-edicao/explosao-01.ogg", batida: 0.005 }, vento: { arq: "teste-edicao/vento-golpe-01.ogg", batida: 0.26 } };

/** altura da bola: cai em aceleração (gravidade) e quica uma vez, pequeno */
export const bola = (T: number, k: 0 | 1) => {
  const b = QUEDAS[k]; if (T < b.de) return null;
  const u = Math.min(1, (T - b.de) / (b.t - b.de)), h0 = 2.6, y = T < b.t ? h0 * (1 - u * u) : Math.max(0, 0.35 * Math.sin(Math.min(Math.PI, (T - b.t) * 6))) * Math.exp(-(T - b.t) * 2);
  return new THREE.Vector3(b.x, y + b.r, 0.25);
};
export const pose = (T: number): Pose25 => {
  const susto = (k: number) => { const d = T - QUEDAS[k].t, u = Math.min(1, Math.max(0, d / 0.12)); return d < 0 ? 0 : u * u * (3 - 2 * u) * Math.exp(-Math.max(0, d - 0.12) * 3); }; // encolhe em ~7 q com ease (sem tranco)
  const s = Math.max(susto(0), susto(1)), r = Math.sin(T * 2.2) * 0.5 + 0.5;
  return { ...POSE0, y: -14 * s + r * 1.2 - 1.2, giro: 12 * s } as unknown as Pose25; // abaixa com o susto; a respiração nunca passa y > 0
};
export const rosto = (T: number) => (T < 2.0 ? face("determinado") : T < 3.6 ? face("curioso") : T < 7.0 ? face("determinado") : face("curioso"));
export const corpo = (T: number) => esqueleto(pose(T), ONDE, IV.anat);

const fundo = (g: CanvasRenderingContext2D, tela: Tela, rua: boolean) => {
  const gr = g.createLinearGradient(0, 0, 0, H);
  if (rua) { gr.addColorStop(0, "#ffb36b"); gr.addColorStop(0.6, "#e0684a"); gr.addColorStop(1, "#6b2f3a"); } else { gr.addColorStop(0, "#1d1640"); gr.addColorStop(0.6, "#3b2a78"); gr.addColorStop(1, "#1a1433"); }
  g.fillStyle = gr; g.fillRect(0, 0, W, H);
  for (let k = 0; k < (rua ? 9 : 40); k++) { // rua: prédios; quarto: estrelinhas no papel de parede
    const a = sorteio(k + (rua ? 500 : 0)), b = sorteio(k + 900);
    if (rua) { g.fillStyle = `rgba(70,30,50,${0.35 + 0.3 * b})`; const w = 120 + 160 * b, x = (k / 9) * W * 1.1 - 60, h = 400 + 700 * a; g.fillRect(x, 1250 - h, w, h); }
    else { g.fillStyle = `rgba(255,220,255,${0.15 + 0.25 * b})`; g.beginPath(); g.arc(a * W, b * 1300, 3 + 5 * sorteio(k + 40), 0, 7); g.fill(); }
  }
  const chao = [[-4, -3], [4, -3], [4, 3], [-4, 3]].map(([x, z]) => naTela(tela, new THREE.Vector3(x, 0, z))); // o chão do lugar
  g.fillStyle = rua ? "#5a3340" : "#2a2350"; g.beginPath(); chao.forEach((p, i) => (i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y))); g.closePath(); g.fill();
};
/** a cena inteira (sem a câmera de edição: tremor, punch e whip vêm por fora) */
export const pintaCena = (g: CanvasRenderingContext2D, T: number, tela: Tela) => {
  fundo(g, tela, T >= CORTE);
  const C = corpo(T), dIvou = naTela(tela, C.peito.o).d, fila: { d: number; f: () => void }[] = [];
  for (const k of bolasDo(T)) {
    const p = bola(T, k)!, b = QUEDAS[k], c = naTela(tela, p), s = naTela(tela, new THREE.Vector3(p.x, 0.002, p.z)), rpx = raioNaTela(tela, b.r, c.d);
    fila.push({ d: c.d, f: () => {
      g.fillStyle = "rgba(0,0,0,0.3)"; g.beginPath(); g.ellipse(s.x, s.y, rpx * (1.2 - Math.min(0.6, p.y / 4)), rpx * 0.25, 0, 0, 7); g.fill(); // sombra encolhe com a altura
      g.fillStyle = b.cor; g.strokeStyle = DESIGN.cor.contorno; g.lineWidth = 7; g.beginPath(); g.arc(c.x, c.y, rpx, 0, 7); g.fill(); g.stroke();
    } });
  }
  fila.push({ d: dIvou, f: () => { sombra25(g, C, tela, 0); boneco25(g, comRosto(IV), pose(T), C, tela, { face: semSuor(rosto(T)), fase: T }); } });
  fila.sort((a, b) => b.d - a.d).forEach((x) => x.f()); // o mais longe primeiro: a bola na frente do Ivou é pintada por cima dele
};
const raioNaTela = (tela: Tela, r: number, d: number) => (r / Math.max(0.1, d)) * (tela.H / 2) / Math.tan(THREE.MathUtils.degToRad(tela.cam.fov) / 2);
/** cada bola só existe no lugar onde caiu (a do quarto não aparece na rua) */
const bolasDo = (T: number) => ([0, 1] as const).filter((k) => bola(T, k) && (k === 0) === (T < CORTE));
/** caixas das bolas na tela (para a ficha: nenhum texto por cima delas) */
export const zonasBolas = (T: number, tela: Tela) => bolasDo(T).map((k) => { const c = naTela(tela, bola(T, k)!), r = raioNaTela(tela, QUEDAS[k].r, c.d); return { nome: `bola ${k + 1}`, x: Math.round(c.x - r), y: Math.round(c.y - r), w: Math.round(2 * r), h: Math.round(2 * r) }; });
export { FPS };
