import React from "react";
import { Composition } from "remotion";
import { CurioPulseShort } from "./CurioPulseShort";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="CurioPulseShort"
    component={CurioPulseShort}
    durationInFrames={1800}
    fps={30}
    width={1080}
    height={1920}
  />
);
