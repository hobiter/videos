import {TSMStory} from './TSMStory.tsx';
import story from './tsmStory.json' with {type:'json'};
import React from 'react';
import {AbsoluteFill, Composition, Sequence, registerRoot} from 'remotion';
import {episode, fps, getDuration, size} from './episode.ts';
import {ResearchVideo} from './ResearchVideo.ts';
import {VisualResearchVideo} from './VisualResearchVideo.ts';
import {visualEpisode, visualTimeline} from './visualEpisode.ts';
import {NewsIntro} from './NewsIntro.tsx';
import {newsIntroFrames} from './newsIntro.ts';
import {EP003Chinese} from './EP003Chinese.tsx';
import {ep003Seconds} from './ep003.ts';
import {EP004Chinese, EP005Chinese} from './SeriesShorts.tsx';
import {shortsLength} from './seriesShortsData.ts';
import {NVDAStudyBoards, studyBoardFrames} from './NVDAStudyBoards.tsx';
import {NVDAStudyCh01, NVDAStudyCh01To02, NVDAStudyCh02} from './NVDALongformCh01Ch02.tsx';
import {ch01To02TotalSeconds, ch01WithIntroSeconds, chapter02Seconds} from './nvdaLongformData.ts';
import {NVDABullCase} from './NVDABullCase.tsx';
import {bullTotalSeconds} from './nvdaBullData.ts';
import {fullLongformSeconds, NVDAStudyCh03To09, NVDAStudyFull} from './NVDALongformCh03To09.tsx';
import {restTotalSeconds} from './nvdaLongformRestData.ts';
import {NVDARubinZoomDemo, rubinZoomFrames} from './NVDARubinZoomDemo.tsx';
import {NVDABuyYouTube, nvdaBuyTotalFrames} from './NVDABuyYouTube.tsx';
import {TSMPreviewBoards} from './TSMPreviewBoards.tsx';
import {tsmPreviewTotalSeconds} from './tsmData.ts';
import {MarketWeekPreviewBoards} from './MarketWeekPreviewBoards.tsx';
import {mwTotalSeconds} from './marketWeekData.ts';

const visualFrames = visualTimeline(visualEpisode).reduce((total, scene) => total + scene.durationInFrames, 0);

function EP002WithIntro() {
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={newsIntroFrames} name="News introduction"><NewsIntro /></Sequence>
      <Sequence from={newsIntroFrames} durationInFrames={visualFrames} name="Platform analysis">
        <VisualResearchVideo episode={visualEpisode} />
      </Sequence>
    </AbsoluteFill>
  );
}

function Studio() {
  return (
    <><Composition
      id="EP001"
      component={ResearchVideo}
      defaultProps={{episode}}
      durationInFrames={getDuration(episode.scenes, fps)}
      fps={fps}
      {...size}
    />
    <Composition id="EP002" component={VisualResearchVideo} defaultProps={{episode:visualEpisode, showCaptions:false}} durationInFrames={visualFrames} fps={fps} {...size} />
    <Composition id="EP002Intro" component={NewsIntro} durationInFrames={newsIntroFrames} fps={fps} {...size} />
    <Composition id="EP002WithIntro" component={EP002WithIntro} durationInFrames={newsIntroFrames + visualFrames} fps={fps} {...size} />
    <Composition id="EP003Chinese" component={EP003Chinese} durationInFrames={ep003Seconds * fps} fps={fps} {...size} />
    <Composition id="EP004Chinese" component={EP004Chinese} durationInFrames={shortsLength * fps} fps={fps} {...size} />
    <Composition id="EP005Chinese" component={EP005Chinese} durationInFrames={shortsLength * fps} fps={fps} {...size} />
    <Composition id="NVDAStudyBoards" component={NVDAStudyBoards} durationInFrames={studyBoardFrames} fps={fps} {...size} />
    <Composition id="NVDAStudyCh01" component={NVDAStudyCh01} durationInFrames={ch01WithIntroSeconds * fps} fps={fps} {...size} />
    <Composition id="NVDAStudyCh02" component={NVDAStudyCh02} durationInFrames={chapter02Seconds * fps} fps={fps} {...size} />
    <Composition id="NVDAStudyCh01To02" component={NVDAStudyCh01To02} durationInFrames={ch01To02TotalSeconds * fps} fps={fps} {...size} />
    <Composition id="NVDABullCase" component={NVDABullCase} durationInFrames={bullTotalSeconds * fps} fps={fps} {...size} />
    <Composition id="NVDAStudyCh03To09" component={NVDAStudyCh03To09} durationInFrames={restTotalSeconds * fps} fps={fps} {...size} />
    <Composition id="NVDAStudyFull" component={NVDAStudyFull} durationInFrames={fullLongformSeconds * fps} fps={fps} {...size} />
    <Composition id="NVDARubinZoomDemo" component={NVDARubinZoomDemo} durationInFrames={rubinZoomFrames} fps={fps} {...size} />
    <Composition id="NVDABuyYouTube" component={NVDABuyYouTube} durationInFrames={nvdaBuyTotalFrames} fps={fps} {...size} />
    <Composition id="TSMPreviewBoards" component={TSMPreviewBoards} durationInFrames={tsmPreviewTotalSeconds * fps} fps={fps} {...size} />
    <Composition id="MarketWeekPreviewBoards" component={MarketWeekPreviewBoards} durationInFrames={mwTotalSeconds * fps} fps={fps} {...size} />
    <Composition id="TSMStory" component={TSMStory} durationInFrames={story.length * 6 * fps} fps={fps} {...size} />
    </>
  );
}

registerRoot(Studio);
