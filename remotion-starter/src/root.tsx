import React from "react";
import { Composition } from "remotion";
import { CurioPulseShort } from "./CurioPulseShort";
import { Apollo15HammerFeather } from "./Apollo15HammerFeather";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="CurioPulseShort"
      component={CurioPulseShort}
      durationInFrames={1800}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="Apollo15HammerFeather"
      component={Apollo15HammerFeather}
      durationInFrames={1800}
      fps={30}
      width={1080}
      height={1920}
    />
  </>
);
