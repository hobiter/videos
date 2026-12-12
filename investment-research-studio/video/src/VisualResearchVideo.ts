import React from 'react';
import {AbsoluteFill, Sequence, interpolate, useCurrentFrame} from 'remotion';
import {visualTimeline, type VisualEpisode, type VisualScene} from './visualEpisode.ts';

const h = React.createElement;
const C = {ink:'#eef4f8', muted:'#93a8bb', green:'#c5f267', blue:'#67c8ff', line:'#304759', panel:'#112536'};
const clamp = (f: number, start: number, end: number) => interpolate(f, [start, end], [0, 1], {extrapolateLeft:'clamp', extrapolateRight:'clamp'});
function box(x: number, y: number, w: number, height: number, text: string, color = C.green, opacity = 1, size = 32) {
  return h('g', {opacity},
    h('rect', {x, y, width:w, height, rx:20, fill:C.panel, stroke:color, strokeWidth:2}),
    h('text', {x:x+w/2, y:y+height/2+size*.35, textAnchor:'middle', fill:C.ink, fontSize:size, fontWeight:600}, text));
}
function line(x1: number, y1: number, x2: number, y2: number, frame: number, delay = 0, color = C.blue) {
  const p = clamp(frame, delay, delay+35);
  const t = ((Math.max(0,frame-delay)%90)/90);
  return h('g', {opacity:p},
    h('line', {x1,y1,x2:x1+(x2-x1)*p,y2:y1+(y2-y1)*p,stroke:color,strokeWidth:3}),
    h('circle', {cx:x1+(x2-x1)*t, cy:y1+(y2-y1)*t, r:6, fill:color}));
}
function label(x: number,y: number,text: string,size = 28,color = C.muted) {
  return h('text',{x,y,fill:color,fontSize:size,textAnchor:'middle'},text);
}
function Diagram({kind}: {kind:VisualScene['kind']}) {
  const f = useCurrentFrame();
  const reveal = (i: number) => clamp(f, i*23, i*23+22);
  const svg = (...children: React.ReactNode[]) => h('svg',{viewBox:'0 0 1680 570',width:1680,height:570,style:{overflow:'visible'}},...children);
  if (kind === 'stack') return svg(
    ...['CUDA / libraries','GPU accelerators','Networking'].map((text,i) =>
      h('g',{key:text,transform:`translate(0,${(1-reveal(i))*30})`,opacity:reveal(i)},
        box(510,45+i*155,660,110,text,i===0?C.green:C.blue),
        i<2 && line(840,155+i*155,840,200+i*155,f,35+i*23))),
    label(260,270,'Code',32),label(1420,270,'AI workload',32),
    line(340,260,510,260,f,90),line(1170,260,1310,260,f,110),
    label(840,555,'Simplified platform diagram · no scale implied',24));
  if (kind === 'routes') return svg(
    box(30,222,290,110,'AI workload'),
    ...['NVIDIA GPU','Google TPU','AWS Trainium','AMD Instinct'].map((text,i) => {
      const y = 25+i*135;
      return h('g',{key:text,opacity:reveal(i)},line(320,277,620,y+48,f,i*23),box(620,y,550,96,text,i===0?C.green:C.blue),line(1170,y+48,1430,277,f,60+i*23));
    }),box(1430,222,220,110,'Output',C.blue),label(840,565,'Alternative paths · compatibility and economics differ',24));
  if (kind === 'gates') return svg(
    ...['Model','Quality','Latency'].map((text,i)=> h('g',{key:text,opacity:reveal(i)},
      box(95+i*540,85,410,175,text,i===2?C.green:C.blue,1,45),
      i<2 && line(505+i*540,173,635+i*540,173,f,40+i*23))),
    ...['Demand','Utilization','Capacity'].map((text,i)=>h('g',{key:text,opacity:clamp(f,100+i*25,130+i*25)},box(95+i*540,365,410,100,text,C.line))),
    label(840,320,'Same workload and service target',30,C.green));
  if (kind === 'economics') return svg(
    ...['Infrastructure','Energy / operations','Migration effort'].map((text,i)=>h('g',{key:text,opacity:reveal(i)},
      box(80+i*550,40,420,125,text,i===2?C.green:C.blue,1,32),i<2 && label(565+i*550,118,'+',48,C.ink))),
    h('line',{x1:80,y1:230,x2:1600,y2:230,stroke:C.green,strokeWidth:3,opacity:clamp(f,80,110)}),
    h('g',{opacity:clamp(f,110,140)},label(840,330,'Useful tokens delivered',56,C.ink),label(840,395,'Same period · same quality · same latency',28)),
    label(840,530,'Cost per useful token · framework, no estimates',27,C.green));
  return svg(
    box(80,190,415,130,'Matched workload',C.blue),
    line(495,255,630,255,f,20),box(630,190,430,130,'Lower total cost?',C.green),
    line(1060,255,1200,135,f,65),line(1060,255,1200,395,f,85),
    box(1200,80,400,110,'Yes → moat weakens',C.green,clamp(f,75,105),29),
    box(1200,340,400,110,'Unknown → keep testing',C.blue,clamp(f,95,125),27),
    label(840,535,'Comparable economics: still open',34,C.green));
}
function VisualSceneView({scene, episode, index, showCaptions}: {scene:VisualScene; episode:VisualEpisode; index:number; showCaptions:boolean}) {
  const f = useCurrentFrame();
  const caption = scene.captions.findLast(cue=>f>=cue.at*30)?.text;
  return h(AbsoluteFill,{style:{background:'radial-gradient(ellipse at 75% 15%, #19384a, #08141f 75%)',color:C.ink,fontFamily:'Segoe UI, Arial, sans-serif',padding:'58px 120px'}},
    h('header',{style:{display:'flex',justifyContent:'space-between',color:C.muted,fontSize:23,letterSpacing:2}},h('span',{},episode.label),h('span',{},episode.date+' · RESEARCH CUT')),
    h('h1',{style:{fontSize:70,margin:'42px 0 15px',fontWeight:600,opacity:clamp(f,0,16)}},scene.title),
    h('div',{style:{marginTop:18}},h(Diagram,{kind:scene.kind})),
    showCaptions && h('div',{style:{position:'absolute',bottom:130,left:160,right:160,textAlign:'center',fontSize:29,background:'#08141fee',padding:14,borderRadius:10}},caption),
    h('footer',{style:{position:'absolute',left:120,right:120,bottom:50,borderTop:'1px solid '+C.line,paddingTop:20,fontSize:22,color:C.muted,display:'flex',justifyContent:'space-between'}},h('span',{},scene.status),h('span',{},'Sources '+scene.sources.join(' / '))),
    h('div',{style:{position:'absolute',bottom:0,left:0,width:((index+f/(scene.seconds*30))/episode.scenes.length*100)+'%',height:5,background:C.green}}));
}
export function VisualResearchVideo({episode, showCaptions = false}: {episode:VisualEpisode; showCaptions?:boolean}) {
  return h(AbsoluteFill,{},visualTimeline(episode).map(({scene,from,durationInFrames},index)=>h(Sequence,{key:from,from,durationInFrames,name:scene.title,children:h(VisualSceneView,{scene,episode,index,showCaptions})})));
}
