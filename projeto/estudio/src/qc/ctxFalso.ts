// CONTEXTO DE CANVAS FALSO (16/12/2026): deixa o desenho do boneco rodar no Node, sem tela, só para medir.
// Cada ponto de caminho, retângulo, texto ou imagem vai para marcaPonto() (src/qc/registro.ts) já com a transformação aplicada,
// e assim cada peça ganha a caixa que ocupa na tela. Comando desconhecido vira "não faz nada".
import { marcaPonto } from "./registro";

type Mat = [number, number, number, number, number, number]; // a b c d e f
const mul = (m: Mat, n: Mat): Mat => [m[0] * n[0] + m[2] * n[1], m[1] * n[0] + m[3] * n[1], m[0] * n[2] + m[2] * n[3], m[1] * n[2] + m[3] * n[3], m[0] * n[4] + m[2] * n[5] + m[4], m[1] * n[4] + m[3] * n[5] + m[5]];
const grad = () => ({ addColorStop() {} });

export const ctxFalso = (W = 1080, H = 1920, grava = true): CanvasRenderingContext2D => {
  let m: Mat = [1, 0, 0, 1, 0, 0]; const pilha: Mat[] = [];
  const pt = (x: number, y: number) => { if (grava) marcaPonto(m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]); };
  // retângulo maior que a tela (fundo, máscara de recorte) não diz onde a peça está
  const caixa = (x: number, y: number, w: number, h: number) => { if (Math.abs(w) > W * 1.2 || Math.abs(h) > H * 1.2) return; pt(x, y); pt(x + w, y); pt(x, y + h); pt(x + w, y + h); };
  const alvo: Record<string, unknown> = {
    canvas: { width: W, height: H }, globalAlpha: 1, lineWidth: 1, globalCompositeOperation: "source-over", filter: "none", font: "10px sans-serif",
    fillStyle: "#000", strokeStyle: "#000", shadowBlur: 0, shadowColor: "transparent", shadowOffsetX: 0, shadowOffsetY: 0, lineCap: "butt", lineJoin: "miter", textAlign: "start", textBaseline: "alphabetic", imageSmoothingEnabled: true, lineDashOffset: 0, miterLimit: 10,
    save() { pilha.push([...m] as Mat); }, restore() { m = pilha.pop() ?? m; },
    translate(x: number, y: number) { m = mul(m, [1, 0, 0, 1, x, y]); }, scale(x: number, y: number) { m = mul(m, [x, 0, 0, y, 0, 0]); },
    rotate(a: number) { const c = Math.cos(a), s = Math.sin(a); m = mul(m, [c, s, -s, c, 0, 0]); },
    transform(a: number, b: number, c: number, d: number, e: number, f: number) { m = mul(m, [a, b, c, d, e, f]); },
    setTransform(a: number | { a: number; b: number; c: number; d: number; e: number; f: number } = 1, b = 0, c = 0, d = 1, e = 0, f = 0) { m = typeof a === "object" ? [a.a, a.b, a.c, a.d, a.e, a.f] : [a, b, c, d, e, f]; },
    resetTransform() { m = [1, 0, 0, 1, 0, 0]; }, getTransform() { const [a, b, c, d, e, f] = m; return { a, b, c, d, e, f, inverse: () => ({ a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 }) }; },
    moveTo: pt, lineTo: pt, bezierCurveTo(_a: number, _b: number, _c: number, _d: number, x: number, y: number) { pt(_a, _b); pt(_c, _d); pt(x, y); },
    quadraticCurveTo(a: number, b: number, x: number, y: number) { pt(a, b); pt(x, y); },
    arc(x: number, y: number, r: number) { caixa(x - r, y - r, 2 * r, 2 * r); }, arcTo(a: number, b: number, x: number, y: number) { pt(a, b); pt(x, y); },
    ellipse(x: number, y: number, rx: number, ry: number) { caixa(x - rx, y - ry, 2 * rx, 2 * ry); },
    rect: caixa, roundRect: caixa, fillRect: caixa, strokeRect: caixa, clearRect() {},
    fillText(_t: string, x: number, y: number) { pt(x, y); }, strokeText(_t: string, x: number, y: number) { pt(x, y); },
    drawImage(_img: unknown, ...a: number[]) { if (a.length === 2) caixa(a[0], a[1], (_img as { width?: number }).width ?? 0, (_img as { height?: number }).height ?? 0); else if (a.length === 4) caixa(a[0], a[1], a[2], a[3]); else if (a.length === 8) caixa(a[4], a[5], a[6], a[7]); },
    measureText(t: string) { return { width: t.length * 10, actualBoundingBoxAscent: 8, actualBoundingBoxDescent: 2 }; },
    createLinearGradient: grad, createRadialGradient: grad, createConicGradient: grad, createPattern: () => ({ setTransform() {} }),
    getImageData: (_x: number, _y: number, w: number, h: number) => ({ width: w, height: h, data: new Uint8ClampedArray(Math.max(0, w * h * 4)) }),
    createImageData: (w: number, h: number) => ({ width: w, height: h, data: new Uint8ClampedArray(Math.max(0, w * h * 4)) }),
    putImageData() {}, isPointInPath: () => false, isPointInStroke: () => false, setLineDash() {}, getLineDash: () => [],
    beginPath() {}, closePath() {}, fill() {}, stroke() {}, clip() {},
  };
  return new Proxy(alvo, { get: (t, k: string) => (k in t ? t[k] : () => undefined), set: (t, k: string, v) => { t[k] = v; return true; } }) as unknown as CanvasRenderingContext2D;
};

/** document/Path2D/Image falsos para o Node: canvas de trabalho (fora da tela) não marca pontos */
export const instalarNavegadorFalso = () => {
  const g = globalThis as Record<string, unknown>;
  if (!g.document) g.document = { createElement: () => { const c: Record<string, unknown> = { width: 300, height: 150, style: {} }; c.getContext = () => ctxFalso(c.width as number, c.height as number, false); c.toDataURL = () => ""; return c; } };
  if (!g.Path2D) g.Path2D = class { moveTo() {} lineTo() {} bezierCurveTo() {} quadraticCurveTo() {} arc() {} ellipse() {} rect() {} closePath() {} addPath() {} };
  if (!g.Image) g.Image = class { width = 0; height = 0; src = ""; };
};
