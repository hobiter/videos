import story from '../src/tsmStory.json' with {type:'json'};
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {readdirSync, readFileSync} from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import {fileURLToPath} from 'node:url';
import {episodePlan} from '../scripts/episode-plan.mjs';
import {ep003Seconds} from '../src/ep003.ts';
import {episode, fps, getDuration} from '../src/episode.ts';
import {newsIntroFrames} from '../src/newsIntro.ts';
import {bullTotalSeconds} from '../src/nvdaBullData.ts';
import {buySeconds} from '../src/nvdaBuyTimeline.ts';
import {ch01To02TotalSeconds, ch01WithIntroSeconds, chapter02Seconds} from '../src/nvdaLongformData.ts';
import {restTotalSeconds} from '../src/nvdaLongformRestData.ts';
import {shortsLength} from '../src/seriesShortsData.ts';
import {tsmPreviewTotalSeconds} from '../src/tsmData.ts';
import {mwTotalSeconds} from '../src/marketWeekData.ts';
import {visualEpisode, visualTimeline} from '../src/visualEpisode.ts';

const here = path.dirname(fileURLToPath(import.meta.url));
const srcDir = path.resolve(here, '../src');

test('episodePlan covers all 16 registered compositions with exact frame parity', () => {
  const visualFrames = visualTimeline(visualEpisode).reduce((t, s) => t + s.durationInFrames, 0);
  const fullLongformSeconds = ch01To02TotalSeconds + restTotalSeconds;
  const specs = [
    ['EP001', getDuration(episode.scenes, fps)],
    ['EP002', visualFrames],
    ['EP002Intro', newsIntroFrames],
    ['EP002WithIntro', newsIntroFrames + visualFrames],
    ['EP003Chinese', ep003Seconds * fps],
    ['EP004Chinese', shortsLength * fps],
    ['EP005Chinese', shortsLength * fps],
    ['NVDAStudyBoards', 10],
    ['NVDAStudyCh01', ch01WithIntroSeconds * fps],
    ['NVDAStudyCh02', chapter02Seconds * fps],
    ['NVDAStudyCh01To02', ch01To02TotalSeconds * fps],
    ['NVDABullCase', bullTotalSeconds * fps],
    ['NVDAStudyCh03To09', restTotalSeconds * fps],
    ['NVDAStudyFull', fullLongformSeconds * fps],
    ['NVDARubinZoomDemo', 18 * fps],
    ['NVDABuyYouTube', buySeconds * fps],
    ['TSMPreviewBoards', tsmPreviewTotalSeconds * fps],
    ['MarketWeekPreviewBoards', mwTotalSeconds * fps],
    ['TSMStory', story.length * 6 * fps],
  ];

  const indexText = readFileSync(path.join(srcDir, 'index.tsx'), 'utf8');
  const registeredIds = Array.from(indexText.matchAll(/<Composition\s+id="([^"]+)"/g), (m) => m[1]);
  assert.deepEqual(registeredIds, specs.map(([id]) => id));

  for (const [id, durationInFrames] of specs) {
    const plan = episodePlan({id, fps, durationInFrames});
    assert.ok(plan.frames.length >= 1, `${id} should sample at least 1 scene frame`);
    for (const f of plan.frames) {
      assert.ok(Number.isInteger(f) && f >= 0 && f < durationInFrames, `${id} frame ${f} out of range`);
    }
    assert.throws(
      () => episodePlan({id, fps, durationInFrames: durationInFrames + 30}),
      /timeline:/,
      `${id} should reject mismatched durationInFrames`,
    );
  }
});

test('visual TSX/TS sources never render forbidden unverified placeholders ("待核验" / "TBD")', () => {
  for (const name of readdirSync(srcDir)) {
    if (!/\.(ts|tsx)$/.test(name)) continue;
    const content = readFileSync(path.join(srcDir, name), 'utf8');
    assert.ok(!content.includes('待核验'), `${name} contains forbidden placeholder 待核验`);
    assert.ok(!/\bTBD\b/.test(content), `${name} contains forbidden placeholder TBD`);
  }
});

test('query_captions.py enforces <= 10 output items to protect LLM context', () => {
  const captionFile = path.join(srcDir, 'generated', 'nvdaBuyCaptions.json');
  const out = execFileSync(
    'python',
    [path.resolve(here, '../scripts/query_captions.py'), captionFile, '--range=0:2306', '--limit=99'],
    {encoding: 'utf8'},
  );
  const lines = out.trim().split(/\r?\n/);
  assert.match(lines[0], /cap=10/);
  assert.equal(lines.length - 1, 10);
});

test('TSM and MarketWeek boards use factual titles without question marks', () => {
  const story = JSON.parse(readFileSync(path.join(srcDir, 'tsmStory.json'), 'utf8'));
  for (const shot of story) {
    assert.ok(!/[?？]/.test(shot.title), `tsmStory title has question mark: ${shot.title}`);
  }
  for (const file of ['MarketWeekPreviewBoards.tsx', 'TSMPreviewBoards.tsx']) {
    const content = readFileSync(path.join(srcDir, file), 'utf8');
    for (const m of content.matchAll(/title="([^"]+)"/g)) {
      assert.ok(!/[?？]/.test(m[1]), `${file} title has question mark: ${m[1]}`);
    }
  }
});
