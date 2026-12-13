// Vídeo de teste (Coordenacao2D, 1080 x 1920, 30 fps): cabelo que gira com a cabeça, objeto que nunca atravessa o corpo,
// movimento coordenado (andar, parar, olhar, pegar, colocar) e fila de figurantes com jeitos, tiques e reações.
import React, { useLayoutEffect, useRef } from "react";
import { useCurrentFrame } from "remotion";
import { Pen } from "../videos/pisa/toon";
import { PaperLook, PaperPose, paperHuman } from "../videos/microondas/paper";
import { COSTUREIRA, IVOU, NARA } from "../videos/ivou5/cast";
import { DAVI_ANTES } from "../videos/davi9/cast";
import { comAnatomia } from "./corpo2d";
import { andarSolto, comVida, coordenar, sino } from "./coordenacao";
import { Evento, Jeito, agenda, figurante } from "./figurantes";
import { misturaPose, pose } from "./movimento";
import { Pegar, pegarColocar } from "./pegar";
import { clamp, lerp } from "./papel";
import { desenhaObjeto } from "./pegadas";

const [IV, NA, DA, CO] = [IVOU, NARA, DAVI_ANTES, COSTUREIRA].map((l) => comAnatomia(l as PaperLook));
const C1 = 150, C2 = C1 + 150, C3 = C2 + 260, C4 = C3 + 450;
export const COORD2D_DUR = C4;
const NOMES: Record<string, string> = { cocarCabeca: "coça a cabeça", cocarBraco: "coça o braço", cocarPescoco: "coça o pescoço", cocarBarriga: "coça a barriga", cutucarNariz: "cutuca o nariz", cocarNariz: "coça o nariz", cocarOlho: "esfrega o olho", bocejar: "boceja", espirrar: "espirra", olharRelogio: "olha a hora", ajeitarCabelo: "ajeita o cabelo", limparSuor: "limpa o suor", baterPe: "bate o pé", trocarPeso: "troca de perna", maoNaCintura: "mão na cintura", esfregarMaos: "esfrega as mãos", suspirar: "suspira", olharEmVolta: "olha em volta", espreguicar: "se espreguiça", susto: "leva um susto", graca: "cai na risada", parado: "" };
const texto = (g: CanvasRenderingContext2D, a: string, b = "") => { g.textAlign = "center"; g.fillStyle = "#0d3d44"; g.font = "800 62px 'Segoe UI', Arial"; g.fillText(a, 540, 260); g.font = "600 38px 'Segoe UI', Arial"; g.fillText(b, 540, 322); };
const boneco = (g: CanvasRenderingContext2D, L: PaperLook, o: PaperPose, x: number, y: number, k: number) => {
  g.save(); g.translate(x, y); g.fillStyle = "rgba(0,45,50,.25)"; g.beginPath(); g.ellipse(0, 4, 130 * k, 18 * k, 0, 0, 7); g.fill(); g.scale(k, k); g.translate(-300, -975); paperHuman(new Pen(g), L, o); g.restore();
};
const CALMO = { mouthShape: "smile" as const, mouthCorner: [0.5, 0.5] as [number, number] };
const FILA: { L: PaperLook; jeito: Jeito; seed: number; x: number; y: number; k: number; nome: string }[] = [
  { L: CO, jeito: "impaciente", seed: 3, x: 320, y: 985, k: 0.66, nome: "a impaciente" }, { L: DA, jeito: "coceira", seed: 9, x: 720, y: 985, k: 0.66, nome: "o da coceira" },
  { L: IV, jeito: "distraido", seed: 4, x: 195, y: 1650, k: 0.8, nome: "o distraído" }, { L: NA, jeito: "alergico", seed: 2, x: 535, y: 1650, k: 0.8, nome: "a alérgica" }, { L: { ...DA, shirt: "#c25a7a", hair: "#2a201a", hairStyle: "crespoCurto", skin: "#8a5230" }, jeito: "sonolento", seed: 6, x: 875, y: 1650, k: 0.8, nome: "o sonolento" },
];
const EV: Evento[] = [{ f: 200, tipo: "susto", x: 1, y: -0.2, perto: 0.8 }, { f: 320, tipo: "graca", x: 1, y: 0.1, perto: 0.8, dur: 60 }];
export const Coordenacao2D: React.FC = () => {
  const f = useCurrentFrame(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const g = ref.current!.getContext("2d")!; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = "#9fd0d8"; g.fillRect(0, 0, 1080, 1920); g.fillStyle = "#7fb9c2"; g.fillRect(0, f < C3 ? 1330 : 890, 1080, 1100);
    const volta = (q: number, d: number) => { const u = clamp((q - 12) / (d - 24), 0, 1), gi = (u * u * (3 - 2 * u)) * 4; return gi > 2 ? gi - 4 : gi; };
    if (f < C1) {
      texto(g, "O cabelo gira com a cabeça", "cada cacho tem o lugar dele"); const t = volta(f, C1);
      boneco(g, NA, comVida({ ...pose("parado"), turn: t, perfil: true, expr: "smile" }, f, 1), 290, 1440, 1.22); boneco(g, { ...NA, hairStyle: "boxBraids", hair2: "#e9a23c", shirt: "#c5283d" }, comVida({ ...pose("parado"), turn: t, perfil: true, expr: "smile" }, f, 2), 790, 1440, 1.22);
    } else if (f < C2) {
      const q = f - C1, t = volta(q, 150); texto(g, "Nada atravessa o corpo", "de costas, o objeto fica escondido atrás da pessoa");
      boneco(g, IV, comVida({ turn: t, perfil: true, propR: "xicara", handR: "hold", expr: "smile" }, f, 1), 290, 1440, 1.22); boneco(g, CO, comVida({ turn: -t, perfil: true, propR: "livro", handR: "hold", expr: "smile" }, f, 2), 790, 1440, 1.22);
    } else if (f < C3) {
      const q = f - C2; texto(g, "Coordenação", "olho → cabeça → corpo → braço → mão");
      // anda 2,6 m, freia e para na frente da mesa
      const D = 1.15, T = 50, u = clamp(q / T, 0, 1), dist = D * (u < 0.7 ? (u / 0.7) * 0.82 : 0.82 + 0.18 * (1 - (1 - (u - 0.7) / 0.3) ** 2)), forca = 1 - sino((q - 32) / 18), x = 435 - (D - dist) * 600;
      const para = sino((q - 34) / 18), c: Pegar = { prop: "xicara", lado: 1, de: [474, 552], inicio: 64, segura: 50, para: [474, 552] }, pg = pegarColocar(q, c), my = 1440 - (975 - 578) * 0.86 * 1.22;
      const casa: PaperPose = { ...pose("parado"), turn: 0.7, face: CALMO }, anda = { ...pose("parado"), ...andarSolto(dist, "normal", 1, { forca, acel: q < 34 ? 0 : -Math.sin(Math.PI * clamp((q - 34) / 18, 0, 1)) }), face: CALMO } as PaperPose;
      const vira = coordenar({ ...casa }, [{ f: 222, dur: 10, pose: { turn: 0.1, armL: [38, 128], handL: "open", face: "alegria" }, olhar: [0, 0] }, { f: 231, pose: { turn: 0.1, armL: [148, 22], handL: "open", face: "alegria" }, olhar: [0, 0] }, ...[236, 244, 252].map((F, i) => ({ f: F, dur: 8, pose: { turn: 0.1, armL: [i % 2 ? 140 : 156, i % 2 ? 34 : -6] as [number, number], handL: "open" as const, face: "alegria" as const } }))], q);
      const p = q < 54 ? misturaPose(anda, casa, para) : q < 208 ? { ...casa, anat: undefined, ...pg.pose } : vira;
      boneco(g, IV, comVida(p, f, 3), x, 1440, 1.22);
      const solta = q < 54 || q >= 208; if (solta) { g.save(); g.translate(435, 1440); g.scale(1.22 * 0.86, 1.22 * 0.86); g.translate(-300, -975); desenhaObjeto(new Pen(g), "xicara", [474, 552], 0, 1, (-125 * Math.PI) / 180, { fase: f / 30, at: 0.7 }); g.restore(); }
      g.fillStyle = "#7a4f2c"; for (const X of [625, 885]) g.fillRect(X, my, 24, 1440 - my); g.fillStyle = "#a36d3f"; g.fillRect(575, my, 390, 30); g.fillStyle = "#8a5a34"; g.fillRect(575, my + 24, 390, 8);
      const n = ["andando", "freando", "os olhos acham a xícara", "o corpo se prepara e a mão sai", "sente o peso", "os olhos escolhem o lugar", "solta", "tchau"][q < 32 ? 0 : q < 60 ? 1 : q < 72 ? 2 : q < 90 ? 3 : q < 132 ? 4 : q < 180 ? 5 : q < 214 ? 6 : 7]; g.fillStyle = "#0d3d44"; g.font = "700 44px 'Segoe UI', Arial"; g.fillText(n, 540, 1540);
    } else {
      const q = f - C3; texto(g, "Figurantes com vida", q < 200 ? "cada um com o seu jeito e o seu tique" : q < 318 ? "PÁ! Cada um reage na sua hora" : "era só um balão...");
      // o balão: vem da direita, estoura, e sobra o barbante
      const bx = 925 - 40 * Math.sin(q / 40), by = 480 + 14 * Math.sin(q / 17); if (q >= 90 && q < 200) { const e = sino((q - 90) / 40), X = lerp(1260, bx, e); g.strokeStyle = "#5b6b70"; g.lineWidth = 3; g.beginPath(); g.moveTo(X, by + 62); g.quadraticCurveTo(X + 14, by + 130, X - 4, by + 200); g.stroke(); g.fillStyle = "#e2453c"; g.beginPath(); g.ellipse(X, by, 52 + e * (q - 90) * 0.08, 62 + e * (q - 90) * 0.09, 0, 0, 7); g.fill(); g.fillStyle = "rgba(255,255,255,.5)"; g.beginPath(); g.ellipse(X - 18, by - 22, 9, 15, 0.5, 0, 7); g.fill(); }
      if (q >= 200 && q < 209) { const e = (q - 200) / 8; g.strokeStyle = "#e2453c"; g.lineWidth = 12 * (1 - e) + 2; for (let i = 0; i < 11; i++) { const a = (i / 11) * 6.283 + 0.2; g.beginPath(); g.moveTo(bx + Math.cos(a) * (40 + 60 * e), by + Math.sin(a) * (40 + 60 * e)); g.lineTo(bx + Math.cos(a) * (70 + 100 * e), by + Math.sin(a) * (70 + 100 * e)); g.stroke(); } }
      for (const c of FILA) { const fig = { seed: c.seed, jeito: c.jeito, eventos: EV, apertado: true }; boneco(g, c.L, figurante(q, fig), c.x, c.y, c.k); const n = NOMES[agenda(q, fig).fazendo]; g.textAlign = "center"; g.fillStyle = "#0d3d44"; g.font = "700 30px 'Segoe UI', Arial"; g.fillText(n || c.nome, c.x, c.y + 48); }
    }
    g.textAlign = "left"; g.fillStyle = "rgba(13,61,68,.4)"; g.font = "600 30px 'Segoe UI', Arial"; g.fillText("@Rickidiculo", 60, 170);
  }, [f]);
  return <canvas ref={ref} width={1080} height={1920} style={{ width: "100%" }} />;
};
