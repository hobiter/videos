import story from '../src/tsmStory.json' with {type:'json'};
import {episode} from '../src/episode.ts';
import {visualEpisode} from '../src/visualEpisode.ts';
import {ep003Scenes, ep003Seconds} from '../src/ep003.ts';
import {newsIntro} from '../src/newsIntro.ts';
import {spendingStarts, moatStarts, shortsLength} from '../src/seriesShortsData.ts';
import {buyScenes} from '../src/nvdaBuyTimeline.ts';
import {bullIntroSeconds, bullScenes} from '../src/nvdaBullData.ts';
import {chapter01Beats, chapter02Beats, coldOpenSeconds, longformIntroSeconds, bumperSeconds} from '../src/nvdaLongformData.ts';
import {restChapters} from '../src/nvdaLongformRestData.ts';
import {tsmPreviewBoardSeconds, tsmPreviewCount} from '../src/tsmData.ts';
import {images as weekImages, mwBoardCount, mwBoardSeconds} from '../src/marketWeekData.ts';

export function episodePlan({id, fps, durationInFrames}) {
  const audio = [];
  const media = [];
  const frames = [];
  let cursor = 0;
  const add = seconds => {
    const length = Math.round(seconds * fps);
    if (length < 1 || !Number.isInteger(length)) throw Error('Invalid scene duration');
    frames.push(cursor + Math.floor(length / 2));
    cursor += length;
  };
  const starts = (points, totalSeconds) => points.forEach((start,i) =>
    add((points[i+1] ?? totalSeconds) - start));
  const chapter = (num, lengths) => {
    if (num !== '00') add(bumperSeconds);
    const file = 'NvNarrativeCH_mastered/ch' + num + '.wav';
    audio.push({file, seconds: lengths.reduce((sum, n) => sum+n, 0)});
    media.push(file);
    lengths.forEach(add);
  };
  if (id === 'MarketWeekPreviewBoards') {
    media.push(...Object.values(weekImages));
    for (let i = 0; i < mwBoardCount; i++) add(mwBoardSeconds);
  } else if (id === 'TSMStory') {
    const assets = story.map(s => s.visual).filter(file => file.includes('/'));
    media.push(...new Set(assets));
    story.forEach(() => add(6));
  } else if (id === 'TSMPreviewBoards') {
    media.push('TsmD04/image2.png', 'TsmD07/image2.png');
    for (let i = 0; i < tsmPreviewCount; i++) add(tsmPreviewBoardSeconds);
  } else if (id === 'NVDABuyYouTube') {
    media.push('NvdaBuyPptx', 'NvdaBull', 'NvdaTech');
    audio.push({file:'NvdaBuyPptx/IsNVDAaBuy.m4a', seconds:durationInFrames/fps});
    buyScenes.forEach(scene => add(scene.dur));
  } else if (id === 'NVDAStudyBoards') {
    for (let i=0; i<10; i++) add(1/fps);
  } else if (id.startsWith('NVDAStudy')) {
    media.push('NvdaBull', 'NvdaTech');
    if (['NVDAStudyCh01','NVDAStudyCh01To02','NVDAStudyFull'].includes(id)) {
      chapter('00', [coldOpenSeconds, longformIntroSeconds]);
      chapter('01', chapter01Beats.map(b => b.seconds));
    }
    if (['NVDAStudyCh02','NVDAStudyCh01To02','NVDAStudyFull'].includes(id)) {
      chapter('02', chapter02Beats.map(b => b.seconds));
    }
    if (['NVDAStudyCh03To09','NVDAStudyFull'].includes(id)) {
      for (const [num, beats] of Object.entries(Object.groupBy(restChapters, b => b.chapterNum))) {
        chapter(num, beats.map(b => b.seconds));
      }
    }
  } else if (id === 'NVDABullCase') {
    media.push('NvdaBull');
    add(bullIntroSeconds);
    bullScenes.forEach(scene => add(scene.seconds));
  } else if (id === 'NVDARubinZoomDemo') {
    media.push('models/ocp-rack-v2.glb');
    add(18);
  } else if (id === 'EP003Chinese') starts(ep003Scenes.map(s => s.start), ep003Seconds);
  else if (id === 'EP004Chinese') starts([0,...spendingStarts], shortsLength);
  else if (id === 'EP005Chinese') starts([0,...moatStarts], shortsLength);
  else if (['EP001','EP002','EP002Intro','EP002WithIntro'].includes(id)) {
    if (['EP002Intro','EP002WithIntro'].includes(id)) {
      media.push('jensenOnHerring',newsIntro.selloff.image);
      add(90/fps);
      add((newsIntro.hearing.frames-90)/fps);
      add(newsIntro.selloff.frames/fps);
      add(newsIntro.valuation.frames/fps);
    }
    if (id === 'EP001') episode.scenes.forEach(s => add(s.seconds));
    if (['EP002','EP002WithIntro'].includes(id)) visualEpisode.scenes.forEach(s => add(s.seconds));
  } else {
    throw Error('Unregistered composition in episode-plan.mjs: ' + id);
  }
  if (cursor !== durationInFrames) throw Error(id+' timeline: '+cursor+' vs '+durationInFrames+' frames. Check episode-plan.mjs');
  return {media, audio, frames};
}
