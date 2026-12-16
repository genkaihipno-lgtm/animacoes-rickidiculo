// LEGENDA DO CANAL (16/12/2026): planeja (tempo de leitura, quebra em linhas, zona segura, intervalos) e desenha no canvas.
// A mesma conta dá as caixas para a ficha por quadro (checagens TXT-ZONA, TXT-TEMPO, TXT-COLISAO).
//   const L = planejarLegendas([{ texto: "Mas a bola caiu!", de: 1.6, destaque: "caiu" }]);  desenharLegenda(g, L, T);
import { CURVA, DESIGN, FPS, Zona, clamp01, zonaSegura } from "./design";

export type Fala = { texto: string; de: number; ate?: number; destaque?: string; /** altura do centro (fração da tela) */ y?: number };
export type Legenda = { texto: string; linhas: string[]; de: number; ate: number; x: number; y: number; w: number; h: number; destaque?: string; avisos: string[] };
const D = DESIGN.legenda;
const largura = (s: string, tam = D.tamanho) => s.length * tam * D.larguraLetra; // estimada (igual no navegador e no Node)

export const planejarLegendas = (falas: Fala[], op: { zona?: "tiktok" | "reels"; W?: number; H?: number } = {}): Legenda[] => {
  const W = op.W ?? 1080, H = op.H ?? 1920, Z: Zona = zonaSegura(op.zona, W, H), maxCar = Math.floor((Z.x1 - Z.x0) / (D.tamanho * D.larguraLetra));
  const L = [...falas].sort((a, b) => a.de - b.de).map((f) => {
    const avisos: string[] = [], linhas: string[] = [];
    for (const p of f.texto.split(/\s+/)) { const u = linhas[linhas.length - 1]; if (u !== undefined && (u + " " + p).length <= maxCar) linhas[linhas.length - 1] = u + " " + p; else linhas.push(p); }
    if (linhas.length > 2) avisos.push(`${linhas.length} linhas: dividir em duas legendas`);
    const ler = Math.max(DESIGN.leitura.minQ, Math.ceil((f.texto.length / DESIGN.leitura.carPorSeg) * FPS)) / FPS;
    let ate = f.ate ?? f.de + ler;
    if (ate - f.de < ler) { avisos.push(`curta: ${(ate - f.de).toFixed(2)} s, precisa de ${ler.toFixed(2)} s (esticada)`); ate = f.de + ler; }
    const w = Math.max(...linhas.map((s) => largura(s))) + D.contorno * 2, h = linhas.length * D.tamanho * D.entrelinha + D.contorno * 2;
    const cy = (f.y ?? D.yCentro) * H, y = Math.min(Math.max(cy - h / 2, Z.y0), Z.y1 - h), x = Math.min(Math.max(W / 2 - w / 2, Z.x0), Z.x1 - w);
    if (w > Z.x1 - Z.x0) avisos.push("mais larga que a zona segura");
    return { texto: f.texto, linhas, de: f.de, ate, x, y, w, h, destaque: f.destaque, avisos };
  });
  // intervalo entre legendas: 0 (emenda) ou >= 30 q; 1 a 29 q pisca. A anterior estica até a próxima. Sobreposição: a anterior sai.
  for (let k = 0; k + 1 < L.length; k++) {
    const gap = (L[k + 1].de - L[k].ate) * FPS;
    if (gap < DESIGN.leitura.intervaloMin) L[k].ate = L[k + 1].de;
    if ((L[k].ate - L[k].de) * FPS < DESIGN.leitura.minQ) L[k].avisos.push("a próxima entra cedo demais: falta tempo de leitura");
  }
  return L;
};

/** caixas visíveis no tempo T (para a ficha por quadro) */
export const caixasLegenda = (L: Legenda[], T: number) => L.filter((l) => T >= l.de && T < l.ate).map((l) => ({ texto: l.texto, x: Math.round(l.x), y: Math.round(l.y), w: Math.round(l.w), h: Math.round(l.h) }));

/** desenha: entra crescendo de 85% com a curva "entra", as palavras chegam escalonadas, a palavra de destaque fica amarela e sai acelerando */
export const desenharLegenda = (g: CanvasRenderingContext2D, L: Legenda[], T: number) => {
  for (const l of L) {
    if (T < l.de || T >= l.ate) continue;
    const q = (T - l.de) * FPS, resta = (l.ate - T) * FPS, sai = l.ate - l.de > 1.5 && resta < DESIGN.tempo.sai ? CURVA.sai(1 - resta / DESIGN.tempo.sai) : 0;
    g.save(); g.font = `${D.tamanho}px ${DESIGN.fonte.texto}`; g.textBaseline = "middle"; g.lineJoin = "round"; g.textAlign = "left";
    let n = 0;
    l.linhas.forEach((linha, li) => {
      const cy = l.y + D.contorno + (li + 0.5) * D.tamanho * D.entrelinha; let x = l.x + l.w / 2 - g.measureText(linha).width / 2;
      for (const p of linha.split(" ")) {
        const e = CURVA.entra(clamp01((q - n * DESIGN.tempo.escalonado) / DESIGN.tempo.entra)), s = (0.85 + 0.15 * e) * (1 - 0.1 * sai), pw = g.measureText(p).width;
        g.save(); g.globalAlpha = e * (1 - sai); g.translate(x + pw / 2, cy); g.scale(s, s);
        g.lineWidth = D.contorno * 2; g.strokeStyle = DESIGN.cor.contorno; g.strokeText(p, -pw / 2, 0);
        const dest = l.destaque && p.toLowerCase().replace(/[^\p{L}\d]/gu, "") === l.destaque.toLowerCase();
        g.fillStyle = dest ? DESIGN.cor.destaque : DESIGN.cor.texto; g.fillText(p, -pw / 2, 0); g.restore();
        x += pw + g.measureText(" ").width; n++;
      }
    });
    g.restore();
  }
};
