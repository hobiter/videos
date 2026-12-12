import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {visualEpisode, validateVisualEpisode, visualTimeline} from '../src/visualEpisode.ts';

test('EP002 keeps a continuous 60-second timeline and registered source references',()=>{
  const timeline=visualTimeline(visualEpisode);
  assert.deepEqual(timeline.map(s=>[s.from,s.durationInFrames]),[[0,360],[360,360],[720,360],[1080,360],[1440,360]]);
  const ids=new Set(readFileSync(new URL('../../research/NVDA/sources.csv',import.meta.url),'utf8').split(/\r?\n/).slice(1).map(row=>row.split(',')[0]));
  for(const {scene} of timeline) for(const id of scene.sources) assert.ok(ids.has(id),id);
});
test('EP002 rejects mock or unsupported measurements and out-of-scene captions',()=>{
  for(const mutate of [s=>s.dataRole='mock',s=>s.values=[1,2],s=>s.captions[1].at=12,s=>s.kind='unknown']) {
    const invalid=structuredClone(visualEpisode); mutate(invalid.scenes[0]);
    assert.throws(()=>validateVisualEpisode(invalid));
  }
});
