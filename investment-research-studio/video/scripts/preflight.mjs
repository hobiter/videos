import {bundle} from '@remotion/bundler';
import {openBrowser, renderMedia, renderStill, selectComposition} from '@remotion/renderer';
import {PNG} from 'pngjs';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {parseArgs} from 'node:util';
import {episodePlan} from './episode-plan.mjs';

const {values: args} = parseArgs({options: {
  comp: {type:'string'}, output: {type:'string'}, frame: {type:'string'},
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
  const duration = Number(execFileSync(executable,['-v','error','-select_streams','a:0',
    '-show_entries','stream=duration','-of','csv=p=0',path.join(mediaRoot,file)],{encoding:'utf8'}).trim());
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
    PNG.bitblt(image,sheet,0,0,480,270,(i%cols)*480,Math.floor(i/cols)*270);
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
  if (!args.check) fs.renameSync(result,output);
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
