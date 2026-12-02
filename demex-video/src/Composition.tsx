import React from "react";
import { AbsoluteFill, Sequence, staticFile } from "remotion";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";

import { SCENE_MANIFEST, TRANSITION_FRAMES } from "./data/scenes";
import { SceneHudOverlay } from "./components/DemexChrome";

import { Scene01AccesoInicio } from "./scenes/Scene01AccesoInicio";
import { Scene02FlujoIntegral } from "./scenes/Scene02FlujoIntegral";
import { Scene03AlmacenLotes } from "./scenes/Scene03AlmacenLotes";
import { Scene04LaboratorioEntrega } from "./scenes/Scene04LaboratorioEntrega";
import { Scene05SoporteSeguimiento } from "./scenes/Scene05SoporteSeguimiento";
import { Scene06SoporteDirectorios } from "./scenes/Scene06SoporteDirectorios";
import { Scene07SoporteEstadisticas } from "./scenes/Scene07SoporteEstadisticas";
import { Scene08VentasProspectos } from "./scenes/Scene08VentasProspectos";
import { Scene09VentasCotizador } from "./scenes/Scene09VentasCotizador";
import { Scene10VentasCierreRecompras } from "./scenes/Scene10VentasCierreRecompras";
import { Scene11VentasCatalogoMetricas } from "./scenes/Scene11VentasCatalogoMetricas";
import { Scene12AdminGlobalCierre } from "./scenes/Scene12AdminGlobalCierre";

const SCENE_COMPONENTS: React.FC[] = [
  Scene01AccesoInicio,
  Scene02FlujoIntegral,
  Scene03AlmacenLotes,
  Scene04LaboratorioEntrega,
  Scene05SoporteSeguimiento,
  Scene06SoporteDirectorios,
  Scene07SoporteEstadisticas,
  Scene08VentasProspectos,
  Scene09VentasCotizador,
  Scene10VentasCierreRecompras,
  Scene11VentasCatalogoMetricas,
  Scene12AdminGlobalCierre,
];

export const PortalDemexComposition: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0F172A" }}>
      <TransitionSeries>
        {SCENE_MANIFEST.map((scene, idx) => {
          const SceneComp = SCENE_COMPONENTS[idx];
          const useSlide = idx % 3 === 1;
          return (
            <React.Fragment key={scene.id}>
              <TransitionSeries.Sequence
                durationInFrames={scene.durationInFrames}
              >
                <AbsoluteFill>
                  <SceneComp />
                  <SceneHudOverlay
                    moduleTag={scene.moduleTag}
                    stepLabel={scene.stepLabel}
                    subtitle={scene.subtitle}
                    accent={scene.accent}
                    sceneIndex={idx}
                    totalScenes={SCENE_MANIFEST.length}
                  />
                  <Sequence from={10}>
                    <Audio src={staticFile(scene.audioFile)} volume={1} />
                  </Sequence>
                </AbsoluteFill>
              </TransitionSeries.Sequence>

              {idx < SCENE_MANIFEST.length - 1 && (
                <TransitionSeries.Transition
                  presentation={
                    useSlide ? slide({ direction: "from-right" }) : fade()
                  }
                  timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
                />
              )}
            </React.Fragment>
          );
        })}
      </TransitionSeries>
    </AbsoluteFill>
  );
};
