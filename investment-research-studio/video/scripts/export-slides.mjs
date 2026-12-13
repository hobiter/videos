import {bundle} from '@remotion/bundler';
import {openBrowser, renderStill, selectComposition} from '@remotion/renderer';
import fs from 'node:fs';
import path from 'node:path';
import {parseArgs} from 'node:util';
import {episodePlan} from './episode-plan.mjs';

const {values: args} = parseArgs({options: {comp: {type: 'string'}}});
const id = args.comp ?? 'TSMStory';
const outDir = path.resolve('out', id, 'slides');
fs.mkdirSync(outDir, {recursive: true});

const temp = fs.mkdtempSync(path.join(path.resolve('out', id), 'slides-run-'));
const mediaRoot = path.resolve('../sourceMedia');

function attach(relative) {
  let src = path.join(mediaRoot, relative);
  if (!fs.existsSync(src)) return;
  const info = fs.lstatSync(src);
  if (info.isDirectory()) {
    for (const file of fs.readdirSync(src)) attach(path.join(relative, file));
    return;
  }
  const dest = path.join(temp, 'bundle', 'public', relative);
  fs.mkdirSync(path.dirname(dest), {recursive: true});
  try {
    fs.linkSync(src, dest);
  } catch {
    fs.copyFileSync(src, dest);
  }
}

let browser;
try {
  const serveUrl = await bundle({
    entryPoint: path.resolve('src/index.tsx'),
    outDir: path.join(temp, 'bundle'),
    publicDir: path.join(temp, 'empty'),
  });
  browser = await openBrowser('chrome');
  const composition = await selectComposition({serveUrl, id, puppeteerInstance: browser});
  const plan = episodePlan(composition);
  plan.media.forEach(attach);

  for (const [i, frame] of plan.frames.entries()) {
    const dest = path.join(outDir, `slide-${String(i + 1).padStart(2, '0')}.png`);
    await renderStill({
      serveUrl,
      composition,
      puppeteerInstance: browser,
      frame,
      output: dest,
      imageFormat: 'png',
    });
  }
  console.log(`Exported ${plan.frames.length} 1920x1080 slides to ${outDir}`);
} finally {
  await browser?.close({silent: true});
  fs.rmSync(temp, {recursive: true, force: true, maxRetries: 3});
}
