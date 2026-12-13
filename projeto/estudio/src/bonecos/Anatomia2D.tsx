// FOLHA DE ANATOMIA DO 2D: em cima o boneco de papel de antes, embaixo o mesmo com `anat`. PROPS {"quem":"ivou","tela":"corpo|maos|roupas|anda"}
import React, { useEffect, useMemo, useRef } from "react";
import { continueRender, delayRender, getInputProps } from "remotion";
import { Pen } from "../videos/pisa/toon";
import { MENINA_P, MENINO_P, MOCA_P, PaperLook, PaperPose, RAPAZ_P, paperHuman } from "../videos/microondas/paper";
import * as I from "../videos/ivou5/cast";
import { DAVI_CIBER } from "../videos/davi9/cast";
import { CAIQUE, DONA_LU, VO_DITA } from "../videos/caique/cast";
import { comAnatomia } from "./corpo2d";

const CW = 270, CH = 450, cq: PaperLook = { ...CAIQUE, anat: undefined };
const QUEM: Record<string, PaperLook> = { ivou: I.IVOU, davi: DAVI_CIBER, caique: cq, lu: { ...DONA_LU, anat: undefined }, dita: { ...VO_DITA, anat: undefined }, rapaz: RAPAZ_P, menina: MENINA_P };
const CORPO: PaperPose[] = [
  {}, { turn: 0.45 }, { turn: 1 }, { armL: [150, 20], handL: "open", armR: [40, -110], handR: "fist", expr: "grin" }, { turn: 0.5, armL: [60, 30], handL: "open", armR: [50, 40], handR: "open", anat: true, expr: "laugh" },
  { anat: true, maoR: { em: "queixo" }, armL: [20, -80], handR: "relaxed", turn: 0.2 }, { turn: 0.9, anat: true, legL: [16, 0.3], legR: [-18, 0.5], armL: [30, -40], armR: [-30, -30], handL: "fist", handR: "fist", lean: 8 }, { sentado: 1, turn: 0.6, anat: true, armL: [30, -60], armR: [30, -60] },
];
const MAOS: PaperPose[] = (["relaxed", "open", "fist", "hold", "point"] as const).map((k): PaperPose => ({ armL: [150, 20], handL: k, armR: [75, 60], handR: k, propR: k === "hold" ? "celular" : undefined }));
MAOS.push({ anat: true, maoL: { em: "boca" }, maoR: { em: "cabeca" }, handL: "open", handR: "open" }, { anat: true, maoL: { em: "peito" }, maoR: { em: "quadril" }, handL: "open", handR: "fist" }, { turn: -0.6, anat: true, armL: [80, 10], handL: "point", armR: [30, -100], handR: "hold", propR: "xicara" });
const GIROS = [0, 0.25, 0.5, 0.75, 1, 1.4, 1.7, 2];
const ROSTOS: PaperPose[] = GIROS.map((turn, i) => ({ turn, perfil: true, expr: (["neutral", "grin", "surprise", "smile", "angry", "shock", "smug", "sad"] as const)[i] }));
/** gestos de conversa e de pegar coisas, do jeito que as cenas pedem (só ângulos, sem `anat`) */
const GESTOS: PaperPose[] = [
  { turn: 0.5, armL: [30, -60], armR: [40, -70], handL: "open", handR: "open" }, { turn: 0.9, armL: [30, 30], armR: [60, 20], handR: "open" }, { turn: 0.9, armL: [20, -70], armR: [40, -80], handR: "hold", propR: "xicara" },
  { turn: 0.5, armR: [30, -100], handR: "hold", propR: "celular" }, { turn: 0.3, armR: [30, -110], handR: "hold", propR: "microfone", armL: [60, -30], handL: "open" }, { armR: [40, -90], handR: "hold", propR: "garrafa", armL: [40, -90], handL: "hold", propL: "livro" },
  { turn: -0.8, armL: [70, 10], handL: "point", armR: [20, -30] }, { turn: 0.7, armL: [8, 0], handL: "hold", propL: "sacola", armR: [100, -70], handR: "hold", propR: "lupa" },
];
/** volta completa: 0 = frente, 1 = de lado, 2 = de costas */
const VOLTA: PaperPose[] = [0, 0.5, 1, 1.5, 2, -1.5, -1, -0.5].map((turn) => ({ turn, perfil: true, armL: [12, -14], armR: [30, -70], handR: "hold", propR: "xicara" }));
const ROUPAS: PaperLook[] = [RAPAZ_P, MENINA_P, MENINO_P, MOCA_P, { ...RAPAZ_P, corpo: "gordo", jacket: undefined }, { ...MOCA_P, idade: "crianca", vestido: true }, { ...MENINO_P, corpo: "musculoso", tank: true, chinelo: true }, { ...RAPAZ_P, idade: "idoso", moletom: true, calcado: "sapato" }];
export const Anatomia2D: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null), h = useMemo(() => delayRender("anat2d", { timeoutInMilliseconds: 120000 }), []);
  useEffect(() => {
    const { quem = "ivou", tela = "corpo", zoom = 1 } = getInputProps() as { quem?: string; tela?: string; zoom?: number }, L0 = QUEM[quem], g = ref.current!.getContext("2d")!, c = document.createElement("canvas"); c.width = CW * 2; c.height = CH * 2;
    g.fillStyle = "#8fc3cf"; g.fillRect(0, 0, 2160, 900); const q = c.getContext("2d")!;
    for (const novo of [0, 1]) for (let i = 0; i < 8; i++) {
      const w = i / 8, wv = Math.sin(w * Math.PI * 2), cs = Math.cos(w * Math.PI * 2);
      const L1 = tela === "roupas" ? ROUPAS[i] : L0, o: PaperPose = tela === "roupas" ? { turn: i % 2 ? 0.35 : 0, armR: [35, -60] } : tela === "rosto" ? ROSTOS[i] : tela === "volta" ? VOLTA[i] : tela === "gestos" ? GESTOS[i] : tela === "maos" ? MAOS[i] : tela === "anda" ? { turn: 0.9, anat: true, legL: [24 * wv, Math.max(0, cs) * 0.7], legR: [-24 * wv, Math.max(0, -cs) * 0.7], armL: [-26 * wv, -22], armR: [26 * wv, -22], lean: 4 } : CORPO[i];
      q.setTransform(1, 0, 0, 1, 0, 0); q.clearRect(0, 0, CW * 2, CH * 2); const k = (CW * 2) / 600 * zoom; q.setTransform(k, 0, 0, k, CW - 300 * k, tela === "rosto" ? -150 * k : zoom > 1 ? -170 * k : 0); paperHuman(new Pen(q), novo ? comAnatomia(L1, { fem: quem === "lu" || quem === "dita" || quem === "menina" || (tela === "roupas" && [1, 3, 5].includes(i)) }) : L1, { breathe: 0, ...o }); g.drawImage(c, i * CW, novo * CH, CW, CH);
    }
    continueRender(h);
  }, [h]);
  return <canvas ref={ref} width={2160} height={900} />;
};
