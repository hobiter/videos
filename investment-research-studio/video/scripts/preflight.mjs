import {bundle} from '@remotion/bundler';
import {openBrowser, renderMedia, renderStill, selectComposition} from '@remotion/renderer';
import {PNG} from 'pngjs';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {parseArgs} from 'node:util';
import {episodePlan} from './episode-plan.mjs';

const GLYPHS = {
  '#': ['01010', '11111', '01010', '01010', '11111', '01010', '00000'],
  F: ['11111', '10000', '10000', '11110', '10000', '10000', '10000'],
  ' ': ['000', '000', '000', '000', '000', '000', '000'],
  0: ['01110', '10001', '10011', '10101', '11001', '10001', '01110'],
  1: ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
  2: ['01110', '10001', '00001', '00110', '01000', '10000', '11111'],
  3: ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
  4: ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
  5: ['11111', '10000', '10000', '11110', '00001', '00001', '11110'],
  6: ['01110', '10000', '10000', '11110', '10001', '10001', '01110'],
  7: ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
  8: ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
  9: ['01110', '10001', '10001', '01111', '00001', '00001', '01110'],
};

function stampBadge(sheet, tileX, tileY, text) {
  const scale = 2;
  const padX = 6;
  const padY = 4;
  let textW = 0;
  for (const ch of text) textW += ((GLYPHS[ch]?.[0]?.length ?? 3) + 1) * scale;
  const boxW = textW + padX * 2 - scale;
  const boxH = 7 * scale + padY * 2;
  const x0 = tileX + 480 - boxW - 6;
  const y0 = tileY + 6;
  for (let y = y0; y < y0 + boxH; y++) {
    for (let x = x0; x < x0 + boxW; x++) {
      if (x < 0 || x >= sheet.width || y < 0 || y >= sheet.height) continue;
      const idx = (sheet.width * y + x) << 2;
      sheet.data[idx] = Math.round(sheet.data[idx] * 0.18 + 8 * 0.82);
      sheet.data[idx + 1] = Math.round(sheet.data[idx + 1] * 0.18 + 20 * 0.82);
      sheet.data[idx + 2] = Math.round(sheet.data[idx + 2] * 0.18 + 31 * 0.82);
      sheet.data[idx + 3] = 255;
    }
  }
  let cx = x0 + padX;
  for (const ch of text) {
    const rows = GLYPHS[ch];
    if (!rows) continue;
    for (let r = 0; r < rows.length; r++) {
      for (let c = 0; c < rows[r].length; c++) {
        if (rows[r][c] !== '1') continue;
        for (let dy = 0; dy < scale; dy++) {
          for (let dx = 0; dx < scale; dx++) {
            const px = cx + c * scale + dx;
            const py = y0 + padY + r * scale + dy;
            const idx = (sheet.width * py + px) << 2;
            sheet.data[idx] = 197;
            sheet.data[idx + 1] = 242;
            sheet.data[idx + 2] = 103;
            sheet.data[idx + 3] = 255;
          }
        }
      }
    }
    cx += (rows[0].length + 1) * scale;
  }
}

function moveOutput(src, dest) {
  try {
    if (fs.existsSync(dest)) fs.rmSync(dest, {force: true});
    fs.renameSync(src, dest);
  } catch {
    fs.copyFileSync(src, dest);
    fs.rmSync(src, {force: true});
  }
}

const {values: args} = parseArgs({options: {
  clean: {type:'boolean'}, comp: {type:'string'}, output: {type:'string'}, frame: {type:'string'},
  render: {type:'boolean'}, check: {type:'boolean'},
}});
const id = args.comp ?? 'EP001';
if (!/^[A-Za-z0-9-]+$/.test(id)) throw Error('Invalid composition ID');
if ([args.render, args.check, args.frame !== undefined].filter(Boolean).length > 1)
  throw Error('Choose only one of --render, --check or --frame');
const action = args.render ? 'render' : args.check ? 'check' : args.frame !== undefined ? 'still' : 'sheet';
const dir = path.resolve('out',id);
fs.mkdirSync(dir,{recursive:true});
const output = path.resolve(args.output ?? (args.render ? 'out/'+id+'.mp4' :
  path.join(dir, action === 'still' ? 'frame-'+args.frame+'.png' : 'contact.png')));
if (!output.startsWith(path.resolve('out')+path.sep) || !output.endsWith(args.render ? '.mp4' : '.png'))
  throw Error('Use an output under video/out with the matching extension');
fs.mkdirSync(path.dirname(output),{recursive:true});
const temp = fs.mkdtempSync(path.join(dir,'run-'));
const mediaRoot = path.resolve('../sourceMedia');
const log = {id,action,started:new Date().toISOString(),audio:[],output:args.check ? null : output};

function attach(relative) {
  let src = path.join(mediaRoot, relative);
  if (relative === 'NvdaTech/NVDACrushed.jpg' && !fs.existsSync(src)) {
    src = path.join(mediaRoot,'NVDACrushed.jpg');
  }
  const info = fs.lstatSync(src);
  if (info.isDirectory()) {
    for (const file of fs.readdirSync(src)) attach(path.join(relative,file));
    return;
  }
  if (!info.isFile()) throw Error('Expected a regular media file: '+src);
  const dest = path.join(temp,'bundle','public',relative);
  fs.mkdirSync(path.dirname(dest),{recursive:true});
  try { fs.linkSync(src,dest); }
  catch (e) {
    if (!['EXDEV','EPERM','ENOTSUP'].includes(e.code)) throw e;
    fs.copyFileSync(src,dest);
  }
}

function probe({file, seconds}) {
  const local = 'node_modules/@remotion/compositor-win32-x64-msvc/ffprobe.exe';
  const executable = fs.existsSync(local) ? path.resolve(local) : 'ffprobe';
  const target = path.join(mediaRoot, file);
  let duration = Number(execFileSync(executable,['-v','error','-select_streams','a:0',
    '-show_entries','stream=duration','-of','csv=p=0',target],{encoding:'utf8'}).trim());
  if (!(duration > 0)) {
    duration = Number(execFileSync(executable,['-v','error',
      '-show_entries','format=duration','-of','csv=p=0',target],{encoding:'utf8'}).trim());
  }
  log.audio.push({file,seconds,duration});
  if (!(duration > 0) || Math.abs(duration-seconds)>1.5)
    throw Error(file+' audio '+duration+'s vs scheduled '+seconds+'s (limit 1.5s)');
}

async function contactSheet(options,frames) {
  const cols = Math.min(4, frames.length);
  const sheet = new PNG({width:cols*480,height:Math.ceil(frames.length/cols)*270});
  for (const [i,frame] of frames.entries()) {
    const {buffer} = await renderStill({...options,frame,scale:0.25,imageFormat:'png'});
    const image = PNG.sync.read(buffer);
    const tx = (i%cols)*480;
    const ty = Math.floor(i/cols)*270;
    PNG.bitblt(image,sheet,0,0,480,270,tx,ty);
    if (!args.clean) stampBadge(sheet, tx, ty, `#${String(i + 1).padStart(2, '0')} F${frame}`);
  }
  fs.writeFileSync(path.join(temp,'result.png'), PNG.sync.write(sheet));
}

let browser;
try {
  const serveUrl = await bundle({entryPoint:path.resolve('src/index.tsx'),
    outDir:path.join(temp,'bundle'),publicDir:path.join(temp,'empty')});
  browser = await openBrowser('chrome');
  const composition = await selectComposition({serveUrl,id,puppeteerInstance:browser});
  const plan = episodePlan(composition);
  log.frames = plan.frames;
  log.duration = composition.durationInFrames/composition.fps;
  plan.audio.forEach(probe);
  plan.media.forEach(attach);
  const options = {serveUrl,composition,puppeteerInstance:browser};
  const result = path.join(temp, args.render ? 'result.mp4' : 'result.png');
  if (args.render) {
    await renderMedia({...options,codec:'h264',outputLocation:result});
  } else if (action === 'still') {
    const frame = Number(args.frame);
    if (!Number.isInteger(frame) || frame<0 || frame>=composition.durationInFrames) throw Error('Invalid frame');
    await renderStill({...options,frame,output:result,imageFormat:'png'});
  } else if (!args.check) await contactSheet(options,plan.frames);
  if (!args.check) moveOutput(result,output);
  log.status = 'ok';
  console.log(id, log.duration+'s', plan.frames.length+' scenes', log.output ?? 'checked');
} catch (error) {
  log.status = 'failed';
  log.error = error.message;
  throw error;
} finally {
  log.finished = new Date().toISOString();
  fs.appendFileSync('out/production.jsonl',JSON.stringify(log)+'\n');
  await browser?.close({silent:true});
  fs.rmSync(temp,{recursive:true,force:true,maxRetries:3});
}
