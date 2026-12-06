// Legendas palavra por palavra (o que a voz diz, não resumo), em blocos de 1 a 3 palavras.
// Conta pura, usada pela camada 2D dos vídeos e pelas travas (sonda.ts): os dois veem exatamente os mesmos blocos.
export type Palavra = { text: string; start: number; end: number };
export type Bloco = { words: Palavra[]; a: number; b: number };

/** junta as palavras em blocos: até 3 palavras e ~15 letras; pontuação fecha o bloco; cada bloco fica até 0,6 s depois */
export const fazBlocos = (ws: Palavra[], maxPal = 3, maxLetras = 15): Bloco[] => {
  const out: Bloco[] = [];
  let cur: Palavra[] = [];
  const flush = () => { if (cur.length) out.push({ words: cur, a: cur[0].start, b: cur[cur.length - 1].end }); cur = []; };
  for (const w of ws) {
    const len = cur.reduce((s, x) => s + x.text.length + 1, 0) + w.text.length;
    if (cur.length >= maxPal || (cur.length && len > maxLetras)) flush();
    cur.push(w);
    if (/[.,:?!…]$/.test(w.text)) flush();
  }
  flush();
  for (let i = 0; i < out.length; i++) out[i].b = i + 1 < out.length ? Math.min(out[i + 1].a, out[i].b + 0.6) : out[i].b + 0.7;
  return out;
};
/** texto limpo de uma palavra (sem reticências e sem pontuação no fim) */
export const limpa = (s: string) => s.replace(/\.\.\.|…/g, "").replace(/[.,!:]$/g, "");
/** bloco visível no tempo t (a legenda entra 2 quadros antes da fala) */
export const blocoEm = (bs: Bloco[], t: number, lead = 2 / 30) => bs.find((k) => t >= k.a - lead && t < k.b - lead);
