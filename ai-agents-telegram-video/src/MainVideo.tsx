import React from "react";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { S1Hook } from "./scenes/S1Hook";
import { S2Network } from "./scenes/S2Network";
import { S3Groups } from "./scenes/S3Groups";
import { S4Collect } from "./scenes/S4Collect";
import { S5Managers } from "./scenes/S5Managers";
import { S6Benefits } from "./scenes/S6Benefits";
import { S7Outro } from "./scenes/S7Outro";
import { SceneId, TRANSITION, sceneFrames } from "./theme";

export const SCENE_COMPONENTS: Record<SceneId, React.FC> = {
  s1: S1Hook,
  s2: S2Network,
  s3: S3Groups,
  s4: S4Collect,
  s5: S5Managers,
  s6: S6Benefits,
  s7: S7Outro,
};

const ORDER: SceneId[] = ["s1", "s2", "s3", "s4", "s5", "s6", "s7"];

export const MainVideo: React.FC = () => (
  <TransitionSeries>
    {ORDER.flatMap((id, i) => {
      const Scene = SCENE_COMPONENTS[id];
      const seq = (
        <TransitionSeries.Sequence key={id} name={id} durationInFrames={sceneFrames(id)}>
          <Scene />
        </TransitionSeries.Sequence>
      );
      return i === 0
        ? [seq]
        : [
            <TransitionSeries.Transition
              key={`t-${id}`}
              presentation={fade()}
              timing={linearTiming({ durationInFrames: TRANSITION })}
            />,
            seq,
          ];
    })}
  </TransitionSeries>
);
