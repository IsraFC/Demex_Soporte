import React from "react";
import { Composition } from "remotion";
import "./index.css";
import { PortalDemexComposition } from "./Composition";
import { FPS, TOTAL_DURATION_IN_FRAMES } from "./data/scenes";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="PortalDEMEXDemo"
        component={PortalDemexComposition}
        durationInFrames={TOTAL_DURATION_IN_FRAMES}
        fps={FPS}
        width={1920}
        height={1080}
      />
    </>
  );
};
