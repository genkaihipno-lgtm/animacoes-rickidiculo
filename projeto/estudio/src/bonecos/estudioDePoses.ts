// ESTÚDIO DE POSES: página para girar qualquer personagem, trocar pose, ação, objeto e rosto, e conferir o corpo inteiro de todos os lados.
// Montar: node_modules/.bin/esbuild src/bonecos/estudioDePoses.ts --bundle --minify --outfile=../estudio-de-poses/boneco.js
import { Pen } from "../videos/pisa/toon";
import { PExpr, PaperLook, PaperPose, paperHuman } from "../videos/microondas/paper";
import * as I from "../videos/ivou5/cast";
import { AMIGO, DAVI_ANTES, DAVI_CIBER, GAROTA, PROFESSOR } from "../videos/davi9/cast";
import { CAIQUE, DONA_LU, VO_DITA } from "../videos/caique/cast";
import { comAnatomia } from "./corpo2d";
import { andar, pose, vida, NomePose } from "./movimento";
import { ACOES_PLUS, Acao2, NomeAcaoPlus, quadroAcao } from "./acoesPlus";
import type { Objeto } from "./objetos";
import { pegarColocar, tempos } from "./pegar";
import { Jeito, NOMES_TIQUES, TIQUES, Tique, TipoEvento, figurante } from "./figurantes";

const sem = (l: PaperLook): PaperLook => ({ ...l, anat: undefined });
const QUEM: Record<string, PaperLook> = { Ivou: I.IVOU, "Ivou (tapa-olho)": I.IVOU_P, Davi: DAVI_ANTES, "Davi ciborgue": DAVI_CIBER, Caíque: sem(CAIQUE), "Dona Lu": comAnatomia(sem(DONA_LU), { fem: true }), "Vó Dita": comAnatomia(sem(VO_DITA), { fem: true }), Nara: comAnatomia(I.NARA, { fem: true }), Vereador: I.VEREADOR, Professor: PROFESSOR, Amigo: AMIGO, Garota: comAnatomia(GAROTA, { fem: true }) };
const PARADAS: [string, NomePose][] = [["Parado", "parado"], ["Mãos na cintura", "maosNaCintura"], ["Braços cruzados", "bracosCruzados"], ["Apontando", "apontando"], ["Acenando", "acenando"], ["Pensando", "pensando"], ["Dando de ombros", "deOmbros"], ["Comemorando", "comemorando"], ["Mãos na cabeça", "maosNaCabeca"], ["Mão no peito", "maoNoPeito"], ["Explicando", "explicando"], ["Mexendo no celular", "celular"], ["Agachado", "agachado"], ["Susto", "susto"], ["Medo", "medo"]];
const ACOES: [string, NomeAcaoPlus][] = [["Pulo", "pulo"], ["Empurrar", "empurrar"], ["Carregar peso", "carregar"], ["Arremessar", "arremessar"], ["Chutar", "chutar"], ["Dançar", "dancar"], ["Comer", "comer"], ["Espreguiçar", "espreguicar"], ["Soco", "soco"], ["Voar", "voar"], ["Pouso de herói", "pousoHeroi"], ["Telecinese", "telecinese"]];
const OBJ: [string, Objeto | ""][] = [["Nada", ""], ["Xícara", "xicara"], ["Copo", "copo"], ["Garrafa", "garrafa"], ["Celular", "celular"], ["Livro", "livro"], ["Sacola", "sacola"], ["Chaves", "chaves"], ["Caneta", "caneta"], ["Microfone", "microfone"], ["Folha", "folha"], ["Pão", "pao"], ["Moeda", "moeda"], ["Guarda-chuva", "guardaChuva"], ["Controle", "controle"], ["Lupa", "lupa"], ["Vassoura", "vassoura"]];
const ROSTO: [string, PExpr][] = [["Neutro", "neutral"], ["Sorriso", "smile"], ["Rindo", "laugh"], ["Surpreso", "surprise"], ["Bravo", "angry"], ["Triste", "sad"], ["Preocupado", "worried"], ["Convencido", "smug"]];
const VISTAS: [string, number][] = [["Frente", 0], ["3/4", 45], ["De lado", 90], ["3/4 de costas", 135], ["De costas", 180], ["3/4 de costas", 225], ["De lado", 270], ["3/4", 315]];

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T, q = $<HTMLSelectElement>("quem"), p = $<HTMLSelectElement>("pose"), ob = $<HTMLSelectElement>("objeto"), ro = $<HTMLSelectElement>("rosto"), gi = $<HTMLInputElement>("giro"), bt = $<HTMLButtonElement>("tocar"), gr = $<HTMLButtonElement>("girar"), palco = $<HTMLCanvasElement>("palco"), fila = $("vistas");
const opt = (s: HTMLElement, l: [string, string][]) => l.forEach(([n, v]) => { const o = document.createElement("option"); o.textContent = n; o.value = v; s.append(o); });
const grupo = (n: string, l: [string, string][]) => { const g = document.createElement("optgroup"); g.label = n; opt(g, l); p.append(g); };
opt(q, Object.keys(QUEM).map((k) => [k, k])); opt(ob, OBJ); opt(ro, ROSTO);
grupo("Poses", PARADAS.map(([n, v]) => [n, "p:" + v])); grupo("Movimentos", [["Pegar e colocar", "pegar:0"], ["Andando", "andar:normal"], ["Correndo", "andar:correr"], ...ACOES.map(([n, v]) => [n, "a:" + v] as [string, string])]);

const NT: Record<Tique, string> = { cocarCabeca: "Coçar a cabeça", cocarBraco: "Coçar o braço", cocarPescoco: "Coçar o pescoço", cocarBarriga: "Coçar a barriga", cutucarNariz: "Cutucar o nariz", cocarNariz: "Coçar o nariz", cocarOlho: "Esfregar o olho", bocejar: "Bocejar", espirrar: "Espirrar", olharRelogio: "Olhar a hora", ajeitarCabelo: "Ajeitar o cabelo", limparSuor: "Limpar o suor", baterPe: "Bater o pé", trocarPeso: "Trocar de perna", maoNaCintura: "Mão na cintura", esfregarMaos: "Esfregar as mãos", suspirar: "Suspirar", olharEmVolta: "Olhar em volta", espreguicar: "Se espreguiçar" };
grupo("Figurante (jeito)", ([["Comum", "comum"], ["Nervoso", "nervoso"], ["Entediado", "entediado"], ["Impaciente", "impaciente"], ["Com coceira", "coceira"], ["Distraído", "distraido"], ["Sonolento", "sonolento"], ["Alérgico", "alergico"], ["Vaidoso", "vaidoso"]] as [string, Jeito][]).map(([n, v]) => [n, "j:" + v]));
grupo("Tiques", NOMES_TIQUES.map((n) => [NT[n], "t:" + n])); grupo("Reações", ([["Susto", "susto"], ["Achar graça", "graca"], ["Nojo", "nojo"], ["Medo", "medo"], ["Comemorar", "comemora"], ["Curiosidade", "curiosidade"], ["Pena", "pena"], ["Dúvida", "duvida"]] as [string, TipoEvento][]).map(([n, v]) => [n, "r:" + v]));

let f = 0, tocando = !matchMedia("(prefers-reduced-motion: reduce)").matches, rodando = false;
const acoes = new Map<string, Acao2>();
/** meia altura de cada objeto pousado na mesinha do "Pegar e colocar" (o que não para em pé sozinho fica só na mão) */
const MEIA: Partial<Record<Objeto, number>> = { xicara: 26, copo: 32, garrafa: 54, livro: 43, pao: 18, controle: 18 };
const desenhar = (c: HTMLCanvasElement, graus: number, quadro: number, zoom: number, fundo = false) => {
  const g = c.getContext("2d")!, [tipo, nome] = p.value.split(":"), W = c.width, H = c.height; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, H);
  let o: PaperPose, x = 0, y = 0, rot = 0, sx = 1, sy = 1;
  if (tipo === "a") {
    let a = acoes.get(nome); if (!a) acoes.set(nome, (a = ACOES_PLUS[nome as NomeAcaoPlus]() as Acao2));
    const r = quadroAcao(a, a.loop ? quadro : quadro % (a.dur + 20)); o = r.pose; y = r.corpo.y; rot = r.corpo.rot; sx = r.corpo.sx; sy = r.corpo.sy;
  } else if (tipo === "andar") o = { ...pose("parado"), ...andar((quadro / 30) * (nome === "correr" ? 3 : 1.3), nome as "normal" | "correr", 1) };
  else if (tipo === "j") o = figurante(quadro, { seed: 5, jeito: nome as Jeito });
  else if (tipo === "t") { const d = TIQUES[nome as Tique](1, () => 0.4).dur + 26; o = figurante(quadro % d, { seed: 3, roteiro: [[10, nome as Tique, 1]] }); }
  else if (tipo === "r") { const v = Math.floor(quadro / 110); o = figurante(quadro % 110, { seed: 1 + v, roteiro: [], eventos: [{ f: 8, tipo: nome as TipoEvento, x: v % 2 ? -0.8 : 0.8 }] }); }
  else o = pose(nome as NomePose, vida(quadro, { seed: 3 }));
  const turn = (graus > 180 ? graus - 360 : graus) / 90;
  const vivo = tipo === "j" || tipo === "t" || tipo === "r"; o = { ...o, turn: vivo ? turn + (o.turn ?? 0) * (Math.abs(turn) > 1 ? 0 : 1) : turn, perfil: true, expr: ro.value as PExpr }; if (!vivo || ro.value !== "neutral") delete o.face;
  const alvoX = turn < 0 ? 400 : 470, item = (ob.value || "copo") as Objeto, meia = MEIA[item], mesa = tipo === "pegar" && meia !== undefined;
  if (mesa) { const de: [number, number] = [alvoX, 585 - meia], c = { prop: item, de, para: de, segura: 34 }, T = tempos(c); o = { ...o, anat: undefined, ...pegarColocar(quadro % (T.fim + 24), c).pose }; }
  else if (ob.value) { o.propR = ob.value as Objeto; o.handR = "hold"; }
  const k = Math.min(H / 1060, W / 560) * zoom; g.setTransform(k, 0, 0, k, W / 2 - 300 * k + x, H - 1040 * k);
  if (fundo) { g.fillStyle = "rgba(0,40,44,.28)"; g.beginPath(); g.ellipse(300, 978, 150 * Math.max(0.55, 1 + y / 900), 20, 0, 0, 7); g.fill(); }
  g.translate(300, 975 + y); g.scale(sx, sy); g.translate(0, -415); g.rotate((rot * (graus > 180 ? -1 : 1) * Math.PI) / 180); g.translate(-300, -560);
  if (mesa) { const mx = 300 + (alvoX - 300) * 0.86, my = 975 - (975 - 585) * 0.86; g.fillStyle = "#7a4f2c"; g.fillRect(mx - 7, my, 14, 975 - my); g.fillRect(mx - 34, 965, 68, 10); g.fillStyle = "#b57a48"; g.fillRect(mx - 48, my, 96, 14); }
  paperHuman(new Pen(g), QUEM[q.value].anat ? QUEM[q.value] : comAnatomia(QUEM[q.value]), o);
};
const mini = VISTAS.map(([n, a]) => {
  const b = document.createElement("button"), c = document.createElement("canvas"), s = document.createElement("span"); c.width = 200; c.height = 340; s.textContent = n; b.type = "button"; b.append(c, s);
  b.onclick = () => { gi.value = String(a); rodando = false; tudo(); }; fila.append(b); return { b, c, a };
});
const rotulos = () => { bt.textContent = tocando ? "Pausar" : "Tocar"; gr.textContent = rodando ? "Parar de girar" : "Girar sozinho"; $("graus").textContent = gi.value + "°"; const g = +gi.value; mini.forEach((m) => m.b.setAttribute("aria-pressed", String(Math.abs(((g - m.a + 540) % 360) - 180) < 23))); };
const tela = () => { const r = palco.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1), w = Math.round(r.width * d), h = Math.round(r.height * d); if (palco.width !== w || palco.height !== h) { palco.width = w; palco.height = h; } desenhar(palco, +gi.value, f, 1.04, true); };
const tudo = () => { mini.forEach((m) => desenhar(m.c, m.a, p.value[0] === "a" ? Math.round((acoes.get(p.value.slice(2)) ?? ACOES_PLUS[p.value.slice(2) as NomeAcaoPlus]()).dur * 0.45) : p.value[0] === "p" && p.value.startsWith("pegar") ? 27 : "jtr".includes(p.value[0]) ? 40 : 8, 1)); rotulos(); tela(); };
[q, p, ob, ro].forEach((s) => (s.onchange = () => { f = 0; tudo(); }));
gi.oninput = () => { rodando = false; rotulos(); tela(); };
bt.onclick = () => { tocando = !tocando; rotulos(); }; gr.onclick = () => { rodando = !rodando; rotulos(); };
let px: number | null = null; palco.onpointerdown = (e) => { px = e.clientX; palco.setPointerCapture(e.pointerId); rodando = false; };
palco.onpointermove = (e) => { if (px === null) return; gi.value = String((Math.round(+gi.value + (e.clientX - px) * 0.7) + 360) % 360); px = e.clientX; rotulos(); tela(); }; palco.onpointerup = palco.onpointercancel = () => { px = null; };
(window as unknown as { desenhar: typeof desenhar }).desenhar = desenhar;
let ant = 0; const passo = (t: number) => { if (t - ant > 32) { ant = t; if (tocando) f++; if (rodando) { gi.value = String((+gi.value + 3) % 360); rotulos(); } if (tocando || rodando) tela(); } requestAnimationFrame(passo); };
gi.value = "45"; ob.value = "xicara"; ro.value = "smile"; const ro2 = new ResizeObserver(tela); ro2.observe(palco); tudo(); requestAnimationFrame(passo);
