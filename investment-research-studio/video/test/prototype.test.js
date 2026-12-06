import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import {episode, fps, getDuration, getTimeline, size, validateEpisode} from '../src/episode.ts';

const readResearch = (name) => readFileSync(new URL('../../research/NVDA/' + name, import.meta.url), 'utf8').trim().split(/\r?\n/);

test('EP001 fills 60 seconds exactly, with no frame gap', () => {
  assert.equal(getDuration(episode.scenes, fps), 1800);
  assert.deepEqual(size, {width: 1920, height: 1080});
  assert.deepEqual(getTimeline(episode.scenes, fps).map(({from, durationInFrames}) =>
    [from, durationInFrames]), [[0, 270], [270, 510], [780, 540], [1320, 480]]);
});

test('each scene points to primary sources and chart values match the historical database', () => {
  validateEpisode(episode);
  const sourceIds = new Set(readResearch('sources.csv').slice(1).map((row) => row.split(',')[0]));
  const history = new Map(readResearch('financial_history.csv').slice(1).map((row) => {
    const [period, , , total, , , , dataCenter] = row.split(',');
    return [period, {total: Number(total), dataCenter: Number(dataCenter)}];
  }));
  for (const scene of episode.scenes) {
    assert.ok(scene.sources.length > 0);
    for (const id of scene.sources) assert.ok(sourceIds.has(id), id);
    for (const {label, ...values} of scene.rows ?? []) assert.deepEqual(values, history.get(label));
  }
  const latest = history.get('FY2027-Q3');
  assert.equal(episode.scenes.at(-1).cards[0].title, '$' + (latest.total / 1000).toFixed(3) + 'B');
});

test('placeholder chart data cannot enter a render', () => {
  const mock = structuredClone(episode);
  mock.scenes[1].dataRole = 'mock';
  assert.throws(() => validateEpisode(mock), /unverified data/);
});
test('English captions have ordered cues and reject missing captions', () => {
  for (const scene of episode.scenes) {
    assert.equal(scene.captions[0].at, 0);
    assert.ok(scene.captions.every(({at}) => at < scene.seconds));
    assert.doesNotMatch(JSON.stringify(scene), /\p{Script=Han}/u);
  }
  const invalid = structuredClone(episode);
  delete invalid.scenes[0].captions;
  assert.throws(() => validateEpisode(invalid), /Invalid scene/);
  invalid.scenes[0].captions = [{at: 0, text: 'Caption'}, {at: 0, text: 'Duplicate'}];
  assert.throws(() => validateEpisode(invalid), /Invalid scene/);
});
