import React from "react";
import { Composition } from "remotion";
import { PisaShort, PISA_FRAMES } from "./videos/pisa/Pisa";
import { BridgeShort, BRIDGE_FRAMES } from "./videos/bridge/Bridge";
import { DumontShort, DUMONT_FRAMES } from "./videos/dumont3d/Dumont";
import { Microondas, MICRO_FRAMES } from "./videos/microondas/Micro";
import { BananaShort, BANANA_FRAMES } from "./videos/banana/Banana";
import { ModelSheet, SHEET_W, SHEET_H } from "./videos/microondas/ModelSheet";
import { PaperSheet, PSHEET_W, PSHEET_H } from "./videos/microondas/PaperSheet";
import { CastSheet, CAST_W, CAST_H } from "./videos/davi9/CastSheet";
import { Davi9, DAVI9_FRAMES } from "./videos/davi9/Davi9";
import { MoldeShort, MOLDE_FRAMES } from "./molde/Molde";
// Vídeo novo: node scripts/novo_video.mjs <nome> (copia o MOLDE LIMPO src/molde/, nunca o último vídeo, e registra aqui).
export const Root: React.FC = () => (
  <>
    <Composition id="PisaShort" component={PisaShort} durationInFrames={PISA_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="Dumont3D" component={DumontShort} durationInFrames={DUMONT_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="BridgeShort" component={BridgeShort} durationInFrames={BRIDGE_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="ModeloHumano" component={ModelSheet} durationInFrames={1} fps={30} width={SHEET_W} height={SHEET_H} />
    <Composition id="ModeloPapel" component={PaperSheet} durationInFrames={1} fps={30} width={PSHEET_W} height={PSHEET_H} />
    <Composition id="Davi9Elenco" component={CastSheet} durationInFrames={1} fps={30} width={CAST_W} height={CAST_H} />
    <Composition id="Davi9" component={Davi9} durationInFrames={DAVI9_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="Microondas"component={Microondas} durationInFrames={MICRO_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="Banana"component={BananaShort} durationInFrames={BANANA_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="Molde" component={MoldeShort} durationInFrames={MOLDE_FRAMES} fps={30} width={1080} height={1920} />
    {/* novos vídeos */}
  </>
);
