import {mkdirSync, writeFileSync} from 'node:fs';
import {visualEpisode, visualTimeline} from '../src/visualEpisode.ts';

const root = new URL('../../', import.meta.url);
const stamp = seconds => new Date(seconds*1000).toISOString().slice(11,19);
const cues = visualTimeline(visualEpisode).flatMap(({scene,from}) => scene.captions.map((cue,i)=>({
  start:from/30+cue.at, end:from/30+(scene.captions[i+1]?.at??scene.seconds), text:cue.text,
})));
mkdirSync(new URL('out/', new URL('../', import.meta.url)),{recursive:true});
writeFileSync(new URL('../out/EP002-en.srt',import.meta.url),cues.map((c,i)=>`${i+1}\n${stamp(c.start)},000 --> ${stamp(c.end)},000\n${c.text}\n`).join('\n'));
writeFileSync(new URL('production/NVDA/EP002_oral_script.md',root),
  '# EP002 | What keeps buyers on NVIDIA?\n\nEnglish oral script for a later recording pass. The default MP4 is silent; optional captions are delivered separately. Read conversationally, leaving space for each diagram to develop.\n\n| Time | Narration |\n| --- | --- |\n'+cues.map(c=>`| ${stamp(c.start)}–${stamp(c.end)} | ${c.text} |`).join('\n')+'\n\nThis script explains a comparison framework. It does not establish a performance winner, valuation, or investment rating. Source IDs and evidence limits appear in EP002_storyboard.md.\n');
console.log('Wrote EP002-en.srt and EP002_oral_script.md');
