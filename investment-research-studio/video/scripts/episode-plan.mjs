import {episode} from '../src/episode.ts';
import {visualEpisode} from '../src/visualEpisode.ts';
import {ep003Scenes} from '../src/ep003.ts';
import {newsIntro} from '../src/newsIntro.ts';
import {spendingStarts, moatStarts} from '../src/seriesShortsData.ts';
import {buyScenes} from '../src/nvdaBuyTimeline.ts';
import {bullIntroSeconds, bullScenes} from '../src/nvdaBullData.ts';
import {chapter01Beats, chapter02Beats, coldOpenSeconds, longformIntroSeconds, bumperSeconds} from '../src/nvdaLongformData.ts';
import {restChapters} from '../src/nvdaLongformRestData.ts';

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
  const starts = points => points.forEach((start,i) =>
    add((points[i+1] ?? durationInFrames/fps) - start));
  const chapter = (num, lengths) => {
    if (num !== '00') add(bumperSeconds);
    const file = 'NvNarrativeCH_mastered/ch' + num + '.wav';
    audio.push({file, seconds: lengths.reduce((sum, n) => sum+n, 0)});
    media.push(file);
    lengths.forEach(add);
  };
  if (id === 'NVDABuyYouTube') {
    media.push('NvdaBuyPptx', 'NvdaBull', 'NvdaTech');
    audio.push({file:'NvdaBuyPptx/IsNVDAaBuy.m4a', seconds:durationInFrames/fps});
    buyScenes.forEach(scene => add(scene.dur));
  } else if (id === 'NVDAStudyBoards') {
    for (let i=0; i<durationInFrames; i++) add(1/fps);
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
    add(durationInFrames/fps);
  } else if (id === 'EP003Chinese') starts(ep003Scenes.map(s => s.start));
  else if (id === 'EP004Chinese') starts([0,...spendingStarts]);
  else if (id === 'EP005Chinese') starts([0,...moatStarts]);
  else {
    if (['EP002Intro','EP002WithIntro'].includes(id)) {
      media.push('jensenOnHerring',newsIntro.selloff.image);
      add(90/fps);
      add((newsIntro.hearing.frames-90)/fps);
      add(newsIntro.selloff.frames/fps);
      add(newsIntro.valuation.frames/fps);
    }
    if (id === 'EP001') episode.scenes.forEach(s => add(s.seconds));
    if (['EP002','EP002WithIntro'].includes(id)) visualEpisode.scenes.forEach(s => add(s.seconds));
  }
  if (cursor !== durationInFrames) throw Error(id+' timeline: '+cursor+' vs '+durationInFrames+' frames. Check episode-plan.mjs');
  return {media, audio, frames};
}
