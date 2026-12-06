import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {episode, fps, getDuration, size} from './episode.ts';
import {ResearchVideo} from './ResearchVideo.ts';

function Studio() {
  return (
    <Composition
      id="EP001"
      component={ResearchVideo}
      defaultProps={{episode}}
      durationInFrames={getDuration(episode.scenes, fps)}
      fps={fps}
      {...size}
    />
  );
}

registerRoot(Studio);
