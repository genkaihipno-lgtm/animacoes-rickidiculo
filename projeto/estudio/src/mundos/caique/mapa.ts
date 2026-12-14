// MAPA DO MUNDO DO CAÍQUE (Salvador, BA): tudo em metros, num lugar só. x = para o lado, y = altura, z = para a rua (+) ou para o mar (-).
// No alto da ladeira: a casa dele (sala) e, do lado, o quintal da Vó Dita. Para trás descem as casas coloridas até a praia e o mar.
export type V3 = [number, number, number];
export type Hora = "manha" | "dia" | "tarde" | "noite";
/** sala: a parede do fundo fica em z0; a frente é aberta para a câmera (as paredes dos lados só existem para quem olha de dentro) */
export const SALA = { x0: -3.3, x1: 3.3, z0: -2.6, z1: 9, h: 3.0, janela: [1.15, 2.55, 1.0, 2.2] as [number, number, number, number], porta: [-2.75, -1.85] as [number, number] };
/** onde eles ficam na sala: o Caíque à direita, a mãe à esquerda (perto da porta da cozinha) */
export const CHAO_SALA: V3 = [0, 0, 0.4];
export const QUINTAL = { x0: 9.5, x1: 23, z0: -4.4, z1: 7 };
export const CHAO_QUINTAL: V3 = [16.2, 0, 0];
/** tronco do treino de equilíbrio: deitado, o topo na altura h */
export const TRONCO = { x: 16.2, z: -0.6, h: 0.46, r: 0.23, comp: 2.2 };
/** a foto da menina de branco (é a Dona Lu pequena) na parede do fundo da casa da avó */
export const FOTO = { x: 12.35, y: 1.62, z: -2.94, w: 0.62, h: 0.8 };
export const VELA: V3 = [15.1, 0.5, 0.5];
export const PRAIA_Y = -27;
export const CHAO_PRAIA: V3 = [0, PRAIA_Y, -104];
/** tronco na areia, onde eles sentam para meditar (topo a 0,46 m) */
export const TRONCO_PRAIA: V3 = [-0.3, PRAIA_Y, -104.1];
export const MAR_Z = -110;
export type Regiao = "sala" | "quintal" | "praia" | "fora";
export const regiao = (p: V3): Regiao => (p[1] < PRAIA_Y + 9 && p[2] < -70 ? "praia" : p[0] > 8 && p[2] > -5 && p[1] < 6 && p[1] > -1 ? "quintal" : p[0] > -11 && p[0] < 8 && p[1] < 5 && p[1] > -1 && p[2] > SALA.z0 ? "sala" : "fora");
