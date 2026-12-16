import { Volta2D, VOLTA_FRAMES } from "./bonecos/Volta2D";
import { Pegar2D, PEGAR2D_DUR } from "./bonecos/Pegar2D";
import { Coordenacao2D, COORD2D_DUR } from "./bonecos/Coordenacao2D";
import { EstilosPoderes2D, ESTILOS2D_DUR } from "./bonecos/EstilosPoderes2D";
import { TecnicasFluidas, FLUIDAS_DUR } from "./bonecos/TecnicasFluidas";
import { Folha25Estilos } from "./bonecos/Folha25Estilos";
import { Luta25Fluida, Luta25FluidaFolha } from "./bonecos/Luta25Fluida";
import { L25F_DUR } from "./bonecos/luta25FluidaCena";
import { Desfile25, DESF25_DUR } from "./bonecos/Desfile25";
import { CenaTeste, CenaTesteRevisao, CENA_W, CENA_H, CENA_FRAMES } from "./bonecos/CenaTeste";
import { FolhaLuta, LUTA_W, LUTA_H } from "./bonecos/FolhaLuta";
import { LutaTeste, LutaTesteRevisao, LUTA_V_W, LUTA_V_H, LUTA_V_FRAMES } from "./bonecos/LutaTeste";
import React from "react";
import { Composition } from "remotion";
import { PisaShort, PISA_FRAMES } from "./videos/pisa/Pisa";
import { BridgeShort, BRIDGE_FRAMES } from "./videos/bridge/Bridge";
import { DumontShort, DUMONT_FRAMES } from "./videos/dumont3d/Dumont";
import { Microondas, MICRO_FRAMES } from "./videos/microondas/Micro";
import { ModelSheet, SHEET_W, SHEET_H } from "./videos/microondas/ModelSheet";
import { PaperSheet, PSHEET_W, PSHEET_H } from "./videos/microondas/PaperSheet";
import { CastSheet, CAST_W, CAST_H } from "./videos/davi9/CastSheet";
import { Davi9, DAVI9_FRAMES } from "./videos/davi9/Davi9";
import { CastSheet4, CAST4_W, CAST4_H } from "./videos/ivou4/CastSheet";
import { Ivou4, IVOU4_FRAMES } from "./videos/ivou4/Ivou4";
import { CastSheet5, CAST5_W, CAST5_H } from "./videos/ivou5/CastSheet";
import { Ivou5, IVOU5_FRAMES } from "./videos/ivou5/Ivou5";
import { PasseioIvou, PASSEIO_FRAMES } from "./mundos/ivou/Passeio";
import { FolhaExpressoes, EXPR_W, EXPR_H, FolhaAparencias, AP_W, AP_H, FolhaMateriais, MAT_W, MAT_H, FolhaObjetos, OBJ_W, OBJ_H, FolhaAnatomia, ANAT_W, ANAT_H, DemoAcoes, DEMO_W, DEMO_H, DEMO_FRAMES } from "./bonecos/Folha";
import { DemoCasimir, CASIMIR_FRAMES } from "./demos/DemoCasimir";
import { DemoMola, DemoMolaRascunho, MOLA_FRAMES } from "./demos/DemoMola";
import { DemoSoco, DemoSocoRascunho, SOCO_FRAMES } from "./demos/DemoSoco";
import { LutaAnime25, LutaAnimeMovimento } from "./bonecos/LutaAnime25";
import { Anatomia2D } from "./bonecos/Anatomia2D";
import { Anatomia25 } from "./bonecos/Anatomia25";
import { ElencoCaique } from "./videos/caique/Elenco";
import { INSTINTO_DUR, Instinto, InstintoFolha } from "./videos/instinto/Instinto";
import { FotosCaique } from "./mundos/caique/Fundo";
import { PorDentroCaique } from "./videos/caique/PorDentro";
import { Sonda } from "./bonecos/Sonda";
import { FolhaAcoesPlus, PLUS_W, PLUS_H, DemoAcoesPlus, PLUSV_W, PLUSV_H, PLUSV_FRAMES } from "./bonecos/FolhaPlus";
import { FolhaScifi, SCIFI_W, SCIFI_H } from "./bonecos/FolhaScifi";
import { Dupla25, Folha25, Giro25, Giro25Movimento } from "./bonecos/Giro25";
import { Luta25, LutaScifi, LutaScifiRevisao, LutaScifiMovimento, SCR_W, SCR_H } from "./bonecos/LutaScifi";
import { SC_FRAMES } from "./bonecos/lutaScifiCena";
import { IVOU6_DUR, Ivou6, Ivou6Folha } from "./videos/ivou6/Ivou6";
import { TESTE_EDICAO_DUR, TesteEdicao } from "./videos/teste_edicao/TesteEdicao";
// Cada desenho novo: copie templates/pisa/ (2D) ou templates/dumont3d/ (3D) para src/videos/<nome>/, renomeie e registre aqui.
export const Root: React.FC = () => (
  <>
    <Composition id="PisaShort" component={PisaShort} durationInFrames={PISA_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="Dumont3D" component={DumontShort} durationInFrames={DUMONT_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="BridgeShort" component={BridgeShort} durationInFrames={BRIDGE_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="ModeloHumano" component={ModelSheet} durationInFrames={1} fps={30} width={SHEET_W} height={SHEET_H} />
    <Composition id="ModeloPapel" component={PaperSheet} durationInFrames={1} fps={30} width={PSHEET_W} height={PSHEET_H} />
    <Composition id="Davi9Elenco" component={CastSheet} durationInFrames={1} fps={30} width={CAST_W} height={CAST_H} />
    <Composition id="Davi9" component={Davi9} durationInFrames={DAVI9_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="Ivou4Elenco" component={CastSheet4} durationInFrames={1} fps={30} width={CAST4_W} height={CAST4_H} />
    <Composition id="Ivou4" component={Ivou4} durationInFrames={IVOU4_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="Ivou5Elenco" component={CastSheet5} durationInFrames={1} fps={30} width={CAST5_W} height={CAST5_H} />
    <Composition id="Ivou5" component={Ivou5} durationInFrames={IVOU5_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="IvouMundo" component={PasseioIvou} durationInFrames={PASSEIO_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="BonecosExpressoes" component={FolhaExpressoes} durationInFrames={1} fps={30} width={EXPR_W} height={EXPR_H} />
    <Composition id="BonecosAparencias" component={FolhaAparencias} durationInFrames={1} fps={30} width={AP_W} height={AP_H} />
    <Composition id="BonecosMateriais" component={FolhaMateriais} durationInFrames={1} fps={30} width={MAT_W} height={MAT_H} />
    <Composition id="BonecosObjetos" component={FolhaObjetos} durationInFrames={1} fps={30} width={OBJ_W} height={OBJ_H} />
    <Composition id="BonecosAnatomia" component={FolhaAnatomia} durationInFrames={1} fps={30} width={ANAT_W} height={ANAT_H} />
    <Composition id="Sonda" component={Sonda} durationInFrames={1} fps={30} width={2400} height={1200} />
    <Composition id="BonecosAcoesPlus" component={FolhaAcoesPlus} durationInFrames={1} fps={30} width={PLUS_W} height={PLUS_H} />
    <Composition id="BonecosAcoesPlusDemo" component={DemoAcoesPlus} durationInFrames={PLUSV_FRAMES} fps={30} width={PLUSV_W} height={PLUSV_H} />
    <Composition id="CenaTeste" component={CenaTeste} durationInFrames={CENA_FRAMES} fps={30} width={CENA_W} height={CENA_H} />
    <Composition id="CenaTesteRevisao" component={CenaTesteRevisao} durationInFrames={1} fps={30} width={CENA_W} height={CENA_H} />
    <Composition id="BonecosLuta" component={FolhaLuta} durationInFrames={1} fps={30} width={LUTA_W} height={LUTA_H} />
    <Composition id="LutaTeste" component={LutaTeste} durationInFrames={LUTA_V_FRAMES} fps={30} width={LUTA_V_W} height={LUTA_V_H} />
    <Composition id="LutaTesteRevisao" component={LutaTesteRevisao} durationInFrames={1} fps={30} width={LUTA_V_W} height={LUTA_V_H} />
    <Composition id="DemoCasimir" component={DemoCasimir} durationInFrames={CASIMIR_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="DemoMola" component={DemoMola} durationInFrames={MOLA_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="DemoMolaRascunho" component={DemoMolaRascunho} durationInFrames={MOLA_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="DemoSoco" component={DemoSoco} durationInFrames={SOCO_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="DemoSocoRascunho" component={DemoSocoRascunho} durationInFrames={SOCO_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="Coordenacao2D" component={Coordenacao2D} durationInFrames={COORD2D_DUR} fps={30} width={1080} height={1920} />
    <Composition id="EstilosPoderes2D" component={EstilosPoderes2D} durationInFrames={ESTILOS2D_DUR} fps={30} width={1080} height={1920} />
    <Composition id="TecnicasFluidas" component={TecnicasFluidas} durationInFrames={FLUIDAS_DUR} fps={60} width={1080} height={1920} />
    <Composition id="Folha25Estilos" component={Folha25Estilos} durationInFrames={1} fps={30} width={3120} height={1920} />
    <Composition id="Luta25Fluida" component={Luta25Fluida} durationInFrames={L25F_DUR} fps={60} width={1080} height={1920} />
    <Composition id="Luta25FluidaFolha" component={Luta25FluidaFolha} durationInFrames={1} fps={30} width={2640} height={1564} />
    <Composition id="Desfile25" component={Desfile25} durationInFrames={DESF25_DUR} fps={60} width={1080} height={1920} />
    <Composition id="Pegar2D" component={Pegar2D} durationInFrames={PEGAR2D_DUR} fps={30} width={1080} height={1920} />
    <Composition id="Volta2D" component={Volta2D} durationInFrames={VOLTA_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="Anatomia2D" component={Anatomia2D} durationInFrames={1} fps={30} width={2160} height={900} />
    <Composition id="Anatomia25" component={Anatomia25} durationInFrames={1} fps={30} width={2160} height={1200} />
    <Composition id="LutaAnime25" component={LutaAnime25} durationInFrames={246} fps={30} width={1080} height={1920} />
    <Composition id="LutaAnimeMovimento" component={LutaAnimeMovimento} durationInFrames={1} fps={30} width={2160} height={1920} />
    <Composition id="ElencoCaique" component={ElencoCaique} durationInFrames={1} fps={30} width={2160} height={1500} />
    <Composition id="Instinto" component={Instinto} durationInFrames={INSTINTO_DUR} fps={60} width={1920} height={1080} />
    <Composition id="InstintoFolha" component={InstintoFolha} durationInFrames={1} fps={30} width={2160} height={2560} />
    <Composition id="FotosCaique" component={FotosCaique} durationInFrames={8} fps={60} width={1080} height={1920} />
    <Composition id="PorDentroCaique" component={PorDentroCaique} durationInFrames={1} fps={30} width={2160} height={1280} />
    <Composition id="BonecosDemo" component={DemoAcoes} durationInFrames={DEMO_FRAMES} fps={30} width={DEMO_W} height={DEMO_H} />
    <Composition id="Microondas" component={Microondas} durationInFrames={MICRO_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="BonecosScifi" component={FolhaScifi} durationInFrames={1} fps={30} width={SCIFI_W} height={SCIFI_H} />
    <Composition id="LutaScifi" component={LutaScifi} durationInFrames={SC_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="Luta25" component={Luta25} durationInFrames={SC_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="LutaScifiRevisao" component={LutaScifiRevisao} durationInFrames={1} fps={30} width={SCR_W} height={SCR_H} />
    <Composition id="LutaScifiMovimento" component={LutaScifiMovimento} durationInFrames={1} fps={30} width={SCR_W} height={1500} />
    <Composition id="Folha25" component={Folha25} durationInFrames={1} fps={30} width={2160} height={1600} />
    <Composition id="Giro25" component={Giro25} durationInFrames={225} fps={30} width={1080} height={1920} />
    <Composition id="Dupla25" component={Dupla25} durationInFrames={240} fps={30} width={1080} height={1920} />
    <Composition id="Giro25Movimento" component={Giro25Movimento} durationInFrames={1} fps={30} width={2160} height={1600} />
    <Composition id="Ivou6" component={Ivou6} durationInFrames={IVOU6_DUR} fps={60} width={1080} height={1920} />
    <Composition id="Ivou6Folha" component={Ivou6Folha} durationInFrames={1} fps={30} width={2160} height={2560} />
    <Composition id="TesteEdicao" component={TesteEdicao} durationInFrames={TESTE_EDICAO_DUR} fps={60} width={1080} height={1920} />
  </>
);
