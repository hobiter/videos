import React from 'react';
import {AbsoluteFill, Easing, interpolate, Sequence, useCurrentFrame} from 'remotion';
import {HobiteIntro, RackAisle} from './EP003Chinese.tsx';
import {capex, introSeconds, shortsLength, training} from './seriesShortsData.ts';

const c={ink:'#eef4f8', sky:'#67c8ff', lime:'#c5f267', teal:'#53e1cb', low:'#abc1d2', line:'#36566a', panel:'#14374e'};
const label=(x:number,y:number,copy:string,size=38,fill=c.low,weight=650)=><text x={x} y={y} fontSize={size} fill={fill} fontWeight={weight}>{copy}</text>;
const rule=(x1:number,y1:number,x2:number,y2:number,stroke=c.line,width=2)=><line {...{x1,y1,x2,y2,stroke}} strokeWidth={width}/>;
const pop=(f:number,delay=0,length=46)=>interpolate(f,[delay,delay+length],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.cubic)});
const usd=(v:number)=>(v/1000).toFixed(1);

function Shell({series,title,source,start,children}: {series: string; title: string; source: string; start:number; children:React.ReactNode}) {
  const f=useCurrentFrame();
  return <AbsoluteFill style={{background:'#08141f',fontFamily:'Microsoft YaHei UI, Microsoft YaHei, Arial, sans-serif'}}>
    <svg width="1920" height="1080" viewBox="0 0 1920 1080">
      <defs>
        <radialGradient id="short-blue" cx="77%" cy="21%" r="81%"><stop stopColor="#19384a"/><stop offset="1" stopColor="#08141f"/></radialGradient>
        <pattern id="short-grid" width="56" height="56" patternUnits="userSpaceOnUse"><path d="M56 0H0V56" fill="none" stroke="#67c8ff" strokeOpacity=".08"/></pattern>
        <clipPath id="rackWindow"><rect x="100" y="325" width="715" height="565" rx="16"/></clipPath>
      </defs>
      <rect width="1920" height="1080" fill="url(#short-blue)"/><rect width="1920" height="1080" fill="url(#short-grid)"/>
      {rule(100,84,135,84,c.lime,6)}
      {label(156,96,series,31,c.ink)}
      {label(100,243,title,89,c.ink,850)}
      {children}
      {rule(100,976,1820,976)}
      {label(100,1024,source,25)}
      <text x="1820" y="1024" textAnchor="end" fontSize="35" fontWeight="700" fill={c.ink}>hobite</text>
      <rect y="1073" width={1920*(start+f/30)/shortsLength} height="7" fill={c.lime}/>
    </svg>
  </AbsoluteFill>;
}

function Stream({d,p,stroke=c.sky}: {d:string;p:number;stroke?:string}) {
  return <path d={d} pathLength={1} stroke={stroke} strokeWidth="7" strokeLinecap="round" fill="none" strokeDasharray={1} strokeDashoffset={1-p}/>;
}

function Spending({part,start}: {part:number;start:number}) {
  const f=useCurrentFrame();
  const series='EP004  /  AI 基建';
  if(part===0) return <Shell {...{series,start}} title="谁在为 AI 基建买单？" source="S50 / S51 · 2025、2026 年前九个月 · 公司现金流量表">
    <RackAisle frame={f}/>
    {label(908,414,'Alphabet',79,c.ink)}
    {label(908,577,'Meta',79,c.ink)}
    <Stream d="M903 452H1680M903 615H1680" p={pop(f,10,95)}/>
    <g opacity={pop(f,35)}>{label(909,815,'固定资产采购现金支出',51,c.lime)}</g>
  </Shell>;
  if(part===1) return <Shell {...{series,start}} title="固定资产采购" source="S50 / S51 · 各年前九个月截至 9 月 30 日 · 十亿美元">
    {label(104,320,'前九个月 · 十亿美元',36,c.sky)}
    {[0,35,70,105,140].map(t=><g key={t}>{rule(106,839-t*3.2,1780,839-t*3.2)}{label(106,827-t*3.2,String(t),24)}</g>)}
    {capex.map((row,i)=><g key={row.name}>
      {[row.prior,row.current].map((v,j)=>{
        const x=280+i*830+j*330;
        const h=v/1000*3.2*pop(f,i*25+j*50,88);
        return <g key={v}><rect x={x} y={839-h} width="224" height={h} rx="10" fill={j?c.lime:c.sky}/>
          <g opacity={pop(f,i*25+j*50+34)}>{label(x,815-h,usd(v),66,c.ink,850)}</g>
          {label(x+14,898,j?'2026':'2025',35,c.low)}
        </g>;
      })}
      {label(442+i*830,956,row.name,35,c.ink)}
    </g>)}
  </Shell>;
  if(part===2) return <Shell {...{series,start}} title="采购支出 ÷ 经营现金流" source="S50 / S51 · 2026 年前九个月 · 同期现金流量表推算">
    {rule(1464,340,1464,838,c.sky,3)}
    {label(1401,318,'100%',37,c.sky)}
    {capex.map((item,i)=>{
      const ratio=item.current/item.operating;
      const y=443+i*222;
      return <g key={item.name}>
        {label(104,y+66,item.name,52,c.ink)}
        <rect x="478" y={y} width={1200} height="78" fill={c.panel} rx="12"/>
        <rect x="478" y={y} width={986*ratio*pop(f,15+i*35,83)} height="78" fill={i?c.sky:c.lime} rx="12"/>
        <g opacity={pop(f,62+i*35)}>{label(483,y+143,`${(ratio*100).toFixed(1)}%`,60,c.ink,850)}{label(850,y+137,`${usd(item.current)} ÷ ${usd(item.operating)}`,37,c.low)}</g>
      </g>;
    })}
  </Shell>;
  return <Shell {...{series,start}} title="固定资产采购 · 支出分类示意" source="S50 / S51 · 示意分支，未披露各分支金额">
    {label(106,577,'现金支出',79,c.ink)}
    {['机房设施','服务器','网络设备'].map((value,i)=>{
      const y=374+188*i; const p=pop(f,i*21,70);
      const x=490+780*p;
      return <g key={value}><Stream d={`M490 549H795Q870 549 940 ${y}H1270`} p={p} stroke={i===1?c.lime:c.sky}/>
        <circle cx={x} cy={y} r="9" fill={c.teal} opacity={pop(f,45+i*21)}/>
        <g opacity={pop(f,31+i*21)}>{label(1322,y+18,value,57,c.ink)}</g>
      </g>;
    })}
  </Shell>;
}

function Chips({x,y,f,tint}: {x:number;y:number;f:number;tint:string}) {
  return <g>{Array.from({length:8},(_,i)=>{
    const size=79;
    const cx=x+i*111;
    return <g key={i} opacity={pop(f,i*7)} transform={`translate(${cx} ${y})`}>
      <rect width={size} height={size} rx="10" fill={c.panel} stroke={tint} strokeWidth="3"/>
      <rect x="17" y="17" width="45" height="45" rx="5" fill={tint} opacity={.27+.48*(.5+.5*Math.sin(f/13-i*.6))}/>
      {[24,40,56].map(pin=><g key={pin}>{rule(-9,pin,0,pin,tint)}{rule(79,pin,88,pin,tint)}</g>)}
    </g>;
  })}</g>;
}

function Moat({part,start}: {part:number;start:number}) {
  const f=useCurrentFrame();
  const series='EP005  /  加速器对比';
  if(part===0) return <Shell {...{series,start}} title="同一个训练任务" source="S12 / S33 · MLPerf Training v6.1 · Closed · 2026.11.16">
    {label(102,340,'Llama 3.1 8B',63,c.sky)}
    {label(1425,338,'每套 1 节点 · 8 颗',34,c.low)}
    {training.map((item,i)=><g key={item.name}>
      {label(105,522+i*216,item.name,53,c.ink)}{label(106,578+i*216,item.submitter,33,c.low)}
      <Chips x={742} y={466+i*216} f={Math.max(0,f-i*42)} tint={i?c.lime:c.sky}/>
    </g>)}
  </Shell>;
  if(part===1) return <Shell {...{series,start}} title="达到同一训练目标" source="S12 / S33 · Crusoe 与 Dell 提交结果 · 单节点 · 每套 8 颗">
    {label(106,334,'时间 · 分钟',39,c.sky)}
    {[0,30,60,90].map(t=><g key={t}>{rule(479+t*12.6,385,479+t*12.6,804)}{label(468+t*12.6,857,String(t),28)}</g>)}
    {training.map((row,i)=>{
      const y=461+i*207;
      const clock=interpolate(f,[28,280],[0,90],{extrapolateLeft:'clamp',extrapolateRight:'clamp'});
      const time=Math.min(clock,row.minutes);
      const tint=i?c.lime:c.sky;
      return <g key={row.name}>
        {label(107,y+62,row.name,46,c.ink)}
        <rect x="479" y={y} width={time*12.6} height="75" fill={tint} rx="9"/>
        <circle cx={479+time*12.6} cy={y+38} r="13" fill={c.ink}/>
        {label(502+time*12.6,y+57,time.toFixed(1),46,c.ink,850)}
      </g>;
    })}
    {label(480,927,'训练结果 · Llama 3.1 8B',34,c.low)}
  </Shell>;
  return <Shell {...{series,start}} title="推理成本 · 对比条件" source="对比框架 · 本片未取得可比的推理成本数据">
    {['同一模型','同一质量','同一延迟'].map((item,i)=><g key={item} opacity={pop(f,i*26)}>
      <rect x={102+i*565} y="342" width="508" height="112" rx="14" fill={c.panel} stroke={i===2?c.lime:c.sky} strokeWidth="2"/>
      {label(140+i*565,417,item,49,c.ink)}
    </g>)}
    <g opacity={pop(f,110)}>
      {label(109,612,'设备 ＋ 能耗 ＋ 迁移',57,c.ink)}
      <Stream d="M107 658H1190" p={pop(f,110,82)} stroke={c.lime}/>
      {label(109,760,'交付的有效 token 数',56,c.ink)}
      {label(109,866,'每个有效 token 的成本',42,c.sky)}
    </g>
    <g opacity={pop(f,207)}>{label(1328,704,'实测值',37,c.low)}{label(1323,823,'待核验',72,c.lime)}</g>
  </Shell>;
}

const spendingStarts=[4,12,26,36];
const moatStarts=[4,14,30];

export function EP004Chinese() {
  return <AbsoluteFill>
    <Sequence durationInFrames={introSeconds*30} name="Hobite Capital"><HobiteIntro series="EP004  /  AI 基建" duration={shortsLength}/></Sequence>
    {spendingStarts.map((start,i)=><Sequence key={start} from={start*30} durationInFrames={((spendingStarts[i+1]??shortsLength)-start)*30}>
      <Spending part={i} start={start}/>
    </Sequence>)}
  </AbsoluteFill>;
}

export function EP005Chinese() {
  return <AbsoluteFill>
    <Sequence durationInFrames={introSeconds*30} name="Hobite Capital"><HobiteIntro series="EP005  /  加速器对比" duration={shortsLength}/></Sequence>
    {moatStarts.map((start,i)=><Sequence key={start} from={start*30} durationInFrames={((moatStarts[i+1]??shortsLength)-start)*30}>
      <Moat part={i} start={start}/>
    </Sequence>)}
  </AbsoluteFill>;
}
