// TRAVAS DA CENA (06/12/2026, lições do "O Motor": o que dá para medir vira trava, não lembrete).
// Conta pura (sem three.js, sem navegador): projeta a cabeça de cada personagem na tela com a mesma câmera do vídeo
// e confere, quadro por quadro, as regras medíveis do CLAUDE.md:
//   - legenda entre 10% e 62% da altura (regra 8)
//   - legenda em cima do rosto (regra 9 e lição do livro) ou da demonstração/lupa (regra 9)
//   - cabeça cortada na borda da tela fora dos closes (regra 12)
//   - assinatura @Rickidiculo em cima do rosto (regra 10: num lugar que não atrapalhe)
// Cada vídeo tem um `sonda.ts` que diz, para o quadro f: a câmera, onde estão as cabeças e onde estão os textos.
// Rodar: node scripts/travas_cena.mjs <pasta do vídeo em src/videos>
export type V3 = [number, number, number];
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
export type Caixa = { x0: number; y0: number; x1: number; y1: number };
export type Rosto = { nome: string; pos: V3; r: number };
export type Sonda = { cam: Cam; rostos: Rosto[]; legenda?: Caixa | null; assinatura?: Caixa | null; demonstracoes?: { nome: string; caixa: Caixa }[] };
export type Problema = { trava: string; msg: string };

export const TELA = { W: 1080, H: 1920 };
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

/** igual ao three.js: cam.position(pos); cam.up(0,1,0); cam.lookAt(look); cam.rotateZ(roll); fov vertical em graus */
export const projeta = (c: Cam, p: V3, W = TELA.W, H = TELA.H) => {
  const fw = norm(sub(c.look, c.pos));
  let rt = norm(cross(fw, [0, 1, 0])), up = cross(rt, fw);
  const cs = Math.cos(c.roll), sn = Math.sin(c.roll);
  [rt, up] = [[rt[0] * cs + up[0] * sn, rt[1] * cs + up[1] * sn, rt[2] * cs + up[2] * sn],
              [up[0] * cs - rt[0] * sn, up[1] * cs - rt[1] * sn, up[2] * cs - rt[2] * sn]];
  const d = sub(p, c.pos), z = dot(d, fw), th = Math.tan((c.fov * Math.PI) / 360);
  const nx = dot(d, rt) / z / (th * (W / H)), ny = dot(d, up) / z / th;
  return { x: ((nx + 1) / 2) * W, y: ((1 - ny) / 2) * H, z, px: (H / 2) / (z * th) };
};

const cruza = (a: Caixa, b: Caixa) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;

export const checa = (s: Sonda, W = TELA.W, H = TELA.H): Problema[] => {
  const out: Problema[] = [];
  const L = s.legenda;
  if (L) {
    const cy = (L.y0 + L.y1) / 2 / H;
    if (cy < 0.1 || cy > 0.62) out.push({ trava: "legenda fora da faixa", msg: `centro em ${(cy * 100).toFixed(0)}% da altura (10% a 62%)` });
    for (const d of s.demonstracoes ?? []) if (cruza(L, d.caixa)) out.push({ trava: "legenda em cima da demonstração", msg: d.nome });
  }
  for (const r of s.rostos) {
    const q = projeta(s.cam, r.pos, W, H);
    if (q.z <= 0.05) continue; // atrás da câmera
    const R = r.r * q.px;
    // quanto da cabeça fica para fora de cada borda
    const fora = Math.max(R - q.x, q.x + R - W, R - q.y, q.y + R - H);
    const dentro = q.x > -R && q.x < W + R && q.y > -R && q.y < H + R;
    // close (cabeça com mais de 35% da largura) corta o cabelo de propósito: é enquadramento, não erro
    if (dentro && 2 * R < 0.35 * W && fora > 0.35 * R && fora < 1.65 * R) out.push({ trava: "cabeça cortada", msg: `${r.nome}: ${Math.round((fora / (2 * R)) * 100)}% da cabeça fora da tela` });
    // o rosto que importa são olhos e boca (de 0,35 R acima do centro até 0,75 R abaixo); o cabelo pode ficar atrás do texto
    const face: Caixa = { x0: q.x - 0.62 * R, x1: q.x + 0.62 * R, y0: q.y - 0.35 * R, y1: q.y + 0.75 * R };
    if (L && dentro && cruza(L, face)) out.push({ trava: "legenda em cima do rosto", msg: `${r.nome} (olhos/boca)` });
    if (s.assinatura && dentro && cruza(s.assinatura, face)) out.push({ trava: "assinatura em cima do rosto", msg: r.nome });
  }
  return out;
};

/** caixa de uma legenda de uma linha centralizada (fonte tipo Impact): largura estimada pelo número de letras */
export const caixaLegenda = (texto: string, centroY: number, fonte = 92, W = TELA.W): Caixa => {
  const w = Math.min(W - 80, texto.length * fonte * 0.52 + 30);
  return { x0: W / 2 - w / 2, x1: W / 2 + w / 2, y0: centroY - fonte * 0.6, y1: centroY + fonte * 0.6 };
};
/** a assinatura padrão: canto direito, 65,5% da altura, fonte 34 */
export const ASSINATURA: Caixa = { x0: TELA.W - 34 - 230, x1: TELA.W - 34, y0: 0.655 * TELA.H, y1: 0.655 * TELA.H + 42 };
/** cabeça do boneco único em pé (escala 1,05), medida nas fotos do vídeo da banana (06/12/2026):
 *  centro a ~1,45 m do chão, raio ~0,17 m contando o cabelo */
export const CABECA = { y: 1.45, r: 0.17 };
