import React from "react";
import { Composition, Folder } from "remotion";
import { MainVideo, SCENE_COMPONENTS } from "./MainVideo";
import { FPS, SCENES, TOTAL_FRAMES, sceneFrames } from "./theme";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="AIAgentsTelegram"
      component={MainVideo}
      width={1920}
      height={1080}
      fps={FPS}
      durationInFrames={TOTAL_FRAMES}
    />
    <Folder name="Scenes">
      {SCENES.map((id) => (
        <Composition
          key={id}
          id={`Scene-${id}`}
          component={SCENE_COMPONENTS[id]}
          width={1920}
          height={1080}
          fps={FPS}
          durationInFrames={sceneFrames(id)}
        />
      ))}
    </Folder>
  </>
);
