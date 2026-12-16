// CÂMERA DE EDIÇÃO (16/12/2026): tremor por trauma (Eiserloh, GDC), empurrão na direção do golpe, punch-in com orçamento e whip pan.
// Tudo determinístico (ruído com semente). Resultado em px e graus, para aplicar como transform no quadro inteiro.
import { CURVA, DESIGN, FPS, clamp01, ruido } from "./design";

export type Impacto = { t: number; forca: number; /** direção do golpe na tela (empurra a câmera para lá) */ dir?: [number, number] };
/** tremor no tempo T: trauma cai em linha reta (decai/s), o tremor é trauma², em 3 canais de ruído (x, y, giro) */
export const tremor = (imp: Impacto[], T: number, W = 1080) => {
  const D = DESIGN.tremor; let tr = 0, px = 0, py = 0;
  for (const i of imp) {
    if (T < i.t) continue; const dt = T - i.t;
    tr = Math.max(tr, i.forca - D.decai * dt);
    if (i.dir) { // empurrão: chega em 3 q e volta em ~15 q
      const q = dt * FPS, e = q < 3 ? CURVA.entra(q / 3) : 1 - CURVA.padrao(clamp01((q - 3) / 15)), a = i.forca * D.amp * W * 0.8;
      const n = Math.hypot(i.dir[0], i.dir[1]) || 1; px += (i.dir[0] / n) * a * e; py += (i.dir[1] / n) * a * e;
    }
  }
  const s = clamp01(tr) ** 2, f = T * D.freq;
  return { dx: px + s * D.amp * W * ruido(f, 1), dy: py + s * D.amp * W * ruido(f, 2), giro: s * D.giro * ruido(f, 3) };
};

export type Enfase = { t: number; escala?: number; segura?: number };
/** punch-in: sobe em 12 q, segura, volta em 24 q */
export const punch = (ev: Enfase[], T: number) => {
  let k = 1;
  for (const e of ev) {
    const q = (T - e.t) * FPS, hold = (e.segura ?? 0.5) * FPS, alvo = e.escala ?? DESIGN.enfase.punch, D = DESIGN.enfase; if (q < 0) continue;
    const u = q < D.sobe ? CURVA.entra(q / D.sobe) : q < D.sobe + hold ? 1 : 1 - CURVA.padrao(clamp01((q - D.sobe - hold) / D.desce));
    k = Math.max(k, 1 + (alvo - 1) * u);
  }
  return k;
};
/** orçamento de ênfase: no máximo 1 punch-in a cada 5 s (dinâmico é contraste) */
export const conferirEnfases = (ev: Enfase[]) => {
  const t = ev.map((e) => e.t).sort((a, b) => a - b), av: string[] = [];
  for (let k = 1; k < t.length; k++) if (t[k] - t[k - 1] < DESIGN.enfase.porSegundos) av.push(`punch-in em ${t[k - 1].toFixed(2)} s e ${t[k].toFixed(2)} s: menos de ${DESIGN.enfase.porSegundos} s`);
  return av;
};

/** whip pan entre dois lugares: as duas cenas andam COLADAS (A sai, B entra junto, sem buraco preto), com borrão no pico.
 *  dur em quadros, centrado no corte. Desenhe A com dxA e B com dxB enquanto ativo. */
export const whip = (T: number, tCorte: number, dur = 10, dir = 1, W = 1080) => {
  const q = (T - tCorte) * FPS + dur / 2;
  if (q < 0 || q >= dur) return { ativo: false, lado: T < tCorte ? "A" : "B", dxA: 0, dxB: 0, borrao: 0 } as const;
  const u = CURVA.suave(q / dur), o = u * W * dir;
  return { ativo: true, lado: T < tCorte ? "A" : "B", dxA: -o, dxB: W * dir - o, borrao: 40 * Math.sin(Math.PI * (q / dur)) } as const;
};
