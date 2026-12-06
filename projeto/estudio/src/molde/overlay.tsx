// Camada 2D do molde: legenda, lupa (se o plano tiver lupa), assinatura e flash. As peças vêm de src/base/camada2d.
import React from "react";
import { AbsoluteFill, useCurrentFrame, getInputProps } from "remotion";
import { FPS, shotAt, FLASH_AT } from "./story";
import WORDS from "./words.json";
import { fazBlocos, Palavra } from "../base/legendas";
import { Legenda, Assinatura, Flash, Lupa } from "../base/camada2d";

export const BLOCOS = fazBlocos(WORDS as Palavra[]);
/** TROQUE: palavras que ficam em vermelho na legenda (sem acento de pontuação, minúsculas) */
const DESTAQUE = ["molde", "certo"];

export const Overlay: React.FC = () => {
  const f = useCurrentFrame(), s = shotAt(f);
  if ((getInputProps() as { clean?: boolean }).clean) return null; // capa: só o desenho
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {s.lupa && <Lupa f={f} a={s.a} b={s.b}>{/* TROQUE: o desenho da demonstração, em SVG */}</Lupa>}
      <Legenda f={f} fps={FPS} blocos={BLOCOS} capY={s.capY} destaque={DESTAQUE} />
      <Assinatura />
      <Flash f={f} at={FLASH_AT} />
    </AbsoluteFill>
  );
};
