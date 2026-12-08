// TEMPO das demonstrações (pesquisa: reports/Demonstrações científicas em animação.md).
// Uma demonstração boa é uma mini-história de 8 a 20 s:
//   aposta (o público prevê) -> montagem -> tensão ("Mas...") -> resultado curto -> replay em câmera lenta com lupa -> explicação de 1 frase.
// Prever antes do resultado faz entender mais (Crouch & Mazur 2004); errar o palpite faz lembrar mais (Kang 2009);
// mostrar o equívoco antes da resposta evita a "falsa sensação de entender" (Muller 2008).
// Tudo é função do quadro: nada de estado nem Math.random (o Remotion renderiza fora de ordem).
import { clamp, lerp } from "../bonecos/papel";
import { E } from "../bonecos/movimento";

export const FPS = 30;
export type FaseDemo = "aposta" | "montagem" | "tensao" | "resultado" | "replay" | "explica";
/** duração sugerida de cada fase em segundos [mínimo, padrão, máximo] */
export const DURACAO: Record<FaseDemo, [number, number, number]> = {
  aposta: [1.5, 2.5, 4], montagem: [1.5, 3, 5], tensao: [0.6, 1.2, 2], resultado: [0.8, 1.5, 2.5], replay: [1.5, 3, 4], explica: [2, 3, 5],
};
export const ORDEM: FaseDemo[] = ["aposta", "montagem", "tensao", "resultado", "replay", "explica"];
export type Trecho = { fase: FaseDemo; a: number; b: number };
/** monta o roteiro da demonstração em quadros a partir de f0 (durações em s; omitidas = padrão; 0 = pula a fase) */
export const roteiroDemo = (f0: number, dur: Partial<Record<FaseDemo, number>> = {}, ordem: FaseDemo[] = ORDEM, fps = FPS): Trecho[] => {
  const out: Trecho[] = []; let f = f0;
  for (const fase of ordem) { const d = dur[fase] ?? DURACAO[fase][1]; if (d <= 0) continue; const n = Math.round(d * fps); out.push({ fase, a: f, b: f + n }); f += n; }
  return out;
};
/** em que fase o quadro f está: fase, progresso k (0..1) e quadros desde o início dela */
export const faseEm = (r: Trecho[], f: number): { fase: FaseDemo | null; k: number; q: number; i: number } => {
  for (let i = 0; i < r.length; i++) { const t = r[i]; if (f >= t.a && f < t.b) return { fase: t.fase, k: (f - t.a) / (t.b - t.a), q: f - t.a, i }; }
  return { fase: null, k: f < (r[0]?.a ?? 0) ? 0 : 1, q: 0, i: -1 };
};
export const trechoDe = (r: Trecho[], fase: FaseDemo) => r.find((t) => t.fase === fase);

/** entra/sai: 0 -> 1 em `entra` quadros a partir de a, 1 -> 0 nos `sai` quadros antes de b */
export const aparece = (f: number, a: number, b: number, entra = 8, sai = 6) => Math.min(E.smooth(clamp((f - a) / entra, 0, 1)), E.smooth(clamp((b - f) / sai, 0, 1)));
/** mola rápida de entrada (passa um pouco e volta), boa para rótulos e selos */
export const pula = (f: number, a: number, dur = 10) => { const x = clamp((f - a) / dur, 0, 1); return x <= 0 ? 0 : 1 + Math.sin(x * Math.PI * 1.5) * 0.18 * (1 - x) - (1 - x) ** 3; };

/** CÂMERA LENTA / CONGELAR / ACELERAR: tempo da cena a partir do quadro do vídeo.
 *  trechos: [{ a, b, vel }] em quadros do vídeo (vel 1 = normal, 0.25 = câmera lenta, 0 = congela, 2 = rápido).
 *  As trocas de velocidade são suaves (rampa de `rampa` quadros), como num "speed ramp". Devolve o quadro da cena (pode ser fracionário). */
export const tempoCena = (f: number, trechos: { a: number; b: number; vel: number }[], rampa = 6): number => {
  const velEm = (q: number) => {
    let v = 1;
    for (const t of trechos) {
      const kIn = E.smooth(clamp((q - t.a) / rampa + 0.5, 0, 1)), kOut = E.smooth(clamp((t.b - q) / rampa + 0.5, 0, 1));
      const w = Math.min(kIn, kOut); v = lerp(v, t.vel, w);
    }
    return v;
  };
  // integra a velocidade (passo de meio quadro: determinístico e barato para vídeos curtos)
  let s = 0; const n = Math.max(0, Math.floor(f * 2));
  for (let i = 0; i < n; i++) s += velEm(i / 2 + 0.25) * 0.5;
  s += velEm(f) * (f * 2 - n) * 0.5;
  return s;
};
/** REPLAY: no trecho [a, b) do vídeo mostra de novo a cena entre [ca, cb) em câmera lenta; fora dele devolve f */
export const replay = (f: number, a: number, b: number, ca: number, cb: number, ease = E.smooth) => (f >= a && f < b ? lerp(ca, cb, ease((f - a) / (b - a))) : f);

/** sorteio com semente (0..1) */
export const rnd = (seed: number, i = 0) => { const v = Math.sin(seed * 127.1 + i * 311.7 + 74.7) * 43758.5453; return v - Math.floor(v); };
/** tremida de câmera no impacto (decai em `dur` quadros), em px ou unidades da cena */
export const tremor = (f: number, f0: number, forca = 12, dur = 10, seed = 1): [number, number] => {
  const q = f - f0; if (q < 0 || q > dur) return [0, 0];
  const k = (1 - q / dur) ** 2 * forca; return [(rnd(seed, q) - 0.5) * 2 * k, (rnd(seed + 9, q) - 0.5) * 2 * k];
};
