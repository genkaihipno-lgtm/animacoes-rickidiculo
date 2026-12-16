// REGISTRO DO DESENHO (16/12/2026): quando ligado, o boneco25 anota cada peça que pinta (nome, ordem, profundidade usada na fila,
// profundidade real e a caixa na tela) e o ponto onde cada objeto foi desenhado na mão. Desligado (o normal), não custa nada.
// A ficha por quadro liga o registro e roda o desenho com um contexto de canvas falso (src/qc/ctxFalso.ts), sem tela.
export type Caixa2 = [number, number, number, number]; // x0, y0, x1, y1 (px)
export type Peca = { nome: string; ordem: number; d: number; dReal: number; caixa: Caixa2 | null };
export type ObjetoDesenhado = { nome: string; mao: 0 | 1; x: number; y: number; d: number; /** ponto 3D da pegada (m) */ p3: [number, number, number] };
export type Registro = { pecas: Peca[]; objetos: ObjetoDesenhado[]; atual: Peca | null };

export let REG: Registro | null = null;
export const ligarRegistro = () => { REG = { pecas: [], objetos: [], atual: null }; };
export const desligarRegistro = (): Registro | null => { const r = REG; REG = null; return r; };
/** um ponto (já na tela) pintado pela peça atual */
export const marcaPonto = (x: number, y: number) => {
  const a = REG?.atual; if (!a || !Number.isFinite(x) || !Number.isFinite(y)) return;
  if (!a.caixa) a.caixa = [x, y, x, y]; else { a.caixa[0] = Math.min(a.caixa[0], x); a.caixa[1] = Math.min(a.caixa[1], y); a.caixa[2] = Math.max(a.caixa[2], x); a.caixa[3] = Math.max(a.caixa[3], y); }
};
