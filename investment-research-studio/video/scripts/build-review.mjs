import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {episode, fps, getTimeline, validateEpisode} from '../src/episode.ts';

validateEpisode(episode);
const timeline = getTimeline(episode.scenes, fps);
const cues = timeline.flatMap(({scene, from}) =>
  scene.captions.map((cue, index) => ({
    start: from / fps + cue.at,
    end: from / fps + (scene.captions[index + 1]?.at ?? scene.seconds),
    text: cue.text,
  }))
);
const srtTime = (seconds) => new Date(seconds * 1000).toISOString().slice(11, 23).replace('.', ',');
function wrapCaption(text) {
  if (text.length <= 42) return text;
  const midpoint = Math.floor(text.length / 2);
  const breaks = [...text.matchAll(/ /g)].map(({index}) => index);
  const candidates = breaks.filter((index) => index <= 42 && text.length - index - 1 <= 42);
  if (candidates.length === 0) return text;
  const split = candidates.reduce((best, index) =>
    Math.abs(index - midpoint) < Math.abs(best - midpoint) ? index : best
  );
  return text.slice(0, split) + '\n' + text.slice(split + 1);
}
const subtitles = cues.map(({start, end, text}, index) =>
  (index + 1) + '\n' + srtTime(start) + ' --> ' + srtTime(end) + '\n' + wrapCaption(text)
).join('\n\n') + '\n';

const template = await readFile(new URL('./review.html', import.meta.url), 'utf8');
const data = JSON.stringify(episode).replaceAll('<', '\\u003c');
const output = new URL('../out/', import.meta.url);
await mkdir(output, {recursive: true});
await Promise.all([
  writeFile(new URL('EP001-review.html', output), template.replace('__EPISODE_JSON__', () => data)),
  writeFile(new URL('EP001-en.srt', output), subtitles),
]);
console.log('Built the interactive review cut and ' + cues.length + ' English subtitle cues.');

