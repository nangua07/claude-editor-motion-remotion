import { Composition } from "remotion";
import { EditorFilm } from "./EditorFilm";
export const RemotionRoot = () => (
  <Composition
    id="ClaudeEditor"
    component={EditorFilm}
    width={1280}
    height={720}
    fps={30}
    durationInFrames={902}
  />
);
