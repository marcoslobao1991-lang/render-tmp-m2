import React from "react";
import { Composition, registerRoot } from "remotion";
import { FriendsLatam, FL_DUR, FL_FPS, FL_DEFAULTS } from "./friends-manuela2/FriendsLatam";

const Root: React.FC = () => (
  <Composition id="FriendsManuela2" component={FriendsLatam} durationInFrames={FL_DUR} fps={FL_FPS} width={1080} height={1920} defaultProps={FL_DEFAULTS} />
);
registerRoot(Root);
