import { Composition } from "remotion";
import { HeroDogs } from "./HeroDogs";

export function RemotionRoot() {
  return (
    <Composition
      id="HeroDogs"
      component={HeroDogs}
      durationInFrames={240}
      fps={30}
      width={1920}
      height={1080}
    />
  );
}
