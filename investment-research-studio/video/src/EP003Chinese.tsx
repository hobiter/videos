import React from 'react';
import {AbsoluteFill, Easing, interpolate, Sequence, useCurrentFrame} from 'remotion';
import {cashFlow, ep003Scenes, ep003Seconds, forwardPE, groqPayment, guidance, market, quarter} from './ep003.ts';

const color = {sky:'#67c8ff', lime:'#c5f267', white:'#eef4f8', dim:'#a9bfd0', line:'#34556a', red:'#ff889b'};
type Scene = typeof ep003Scenes[number];
const billions = (millions: number) => (millions / 1000).toFixed(1);
const [latest] = cashFlow.slice(-1);

const pathPoints = market.closes.map(({offset,price}) => [150 + offset * 163, 380 + (152-price)*30] as const);

export function RackAisle({frame}: {frame:number}) {
  const vanishing = [435,555] as const;
  const racks = Array.from({length:7},(_,i)=> 0.11 + ((i/7 + frame/253)%1)*.88).sort((a,b)=>a-b);
  return <g clipPath="url(#rackWindow)">
    <rect x="100" y="325" width="715" height="565" fill="#06131f"/>
    {[115,240,365,510,640,800].map(x=><path key={x} d={`M${vanishing[0]} ${vanishing[1]}L${x} 890`} stroke="#286680" strokeOpacity=".48"/>)}
    {racks.map(p=>[-1,1].map(side=>{
      const x=435+side*p*318;
      const w=p*144;
      const h=p*363;
      return <g key={`${p}-${side}`} transform={`translate(${x} ${555+p*45-h/2})`}>
        <rect x={-w/2} width={w} height={h} fill="#102c41" stroke={color.sky} strokeWidth={1+p*2} rx={p*8}/>
        {Array.from({length:7},(_,slot)=>(<g key={slot}>
          <rect x={-w*.39} y={h*(.1+slot*.12)} width={w*.78} height={h*.075} fill="#1a5165" />
          <circle cx={w*.29} cy={h*(.137+slot*.12)} r={p*3.4} fill={color.lime} opacity={.35+.65*(.5+.5*Math.sin(frame/9+slot+side))}/>
        </g>))}
      </g>;
    }))}
    <path d="M103 830H814" stroke={color.sky} strokeOpacity=".28" strokeWidth="3"/>
  </g>;
}

function Slide({scene, series = 'EP003  /  英伟达', duration = ep003Seconds, stillFrame}: {scene:Scene; series?: string; duration?:number;stillFrame?:number}) {
  const currentFrame = useCurrentFrame();
  const frame = stillFrame ?? currentFrame;
  const reveal = (delay = 0, length = 32) => interpolate(frame,[delay,delay+length],[0,1],{
    extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.out(Easing.cubic),
  });
  const label = (x:number,y:number,content:string,fill=color.dim,size=31) =>
    <text x={x} y={y} fill={fill} fontSize={size} fontWeight={600}>{content}</text>;
  const number = (x:number,y:number,content:string,fill=color.white,size=130) =>
    <text x={x} y={y} fill={fill} fontSize={size} fontWeight={850} letterSpacing={-3}>{content}</text>;
  const line = (x1:number,y1:number,x2:number,y2:number,stroke=color.line,width=2) =>
    <line {...{x1,y1,x2,y2,stroke}} strokeWidth={width}/>;
  const shifts = (delay:number) => `translate(0 ${26*(1-reveal(delay))})`;
  const pulse = (phase:number) => (frame/86 + phase)%1;
  const trace = (d:string,p:number,stroke=color.sky,width=5) =>
    <path d={d} pathLength={1} stroke={stroke} strokeWidth={width} fill="none" strokeDasharray="1" strokeDashoffset={1-p} strokeLinecap="round"/>;

  let visual: React.ReactNode;
  switch(scene.id) {
    case 'brand':
      visual = <>
        {[0,1,2,3,4].map(i=>{
          const angle=frame*.013+i*Math.PI*2/5;
          return <g key={i} opacity={reveal(i*5)}>
            <ellipse cx="1500" cy="584" rx={135+i*30} ry={47+i*27} transform={`rotate(${-34+i*22} 1500 584)`} stroke={i===0?color.lime:color.sky} strokeOpacity=".45" strokeWidth="3" fill="none"/>
            <circle cx={1500+Math.cos(angle)*(135+i*30)} cy={584+Math.sin(angle)*(47+i*27)} r="6" fill={i%2?color.sky:color.lime}/>
          </g>;
        })}
        <circle cx="1500" cy="584" r="90" fill="#14374a" stroke={color.sky} strokeWidth="3"/>
        <text x="1500" y="614" textAnchor="middle" fontSize="83" fontWeight="800" fill={color.white}>HC</text>
        {[
          {badge:'WEB', label:'网站', handle:'hobite.vecel.app'},
          {badge:'YT', label:'YouTube', handle:'@hobite'},
          {badge:'XHS', label:'小红书', handle:'@hobite'},
          {badge:'X', label:'X', handle:'@hobiterr'},
          {badge:'MAIL', label:'邮件', handle:'hobiter6@gmail.com'},
        ].map(({badge,label:channel,handle},i)=>{
          const y=374+i*98;
          return <g key={channel} opacity={reveal(6+i*6)} transform={shifts(6+i*6)}>
            <rect x="101" y={y} width="1050" height="78" rx="14" fill="#133148" stroke={color.sky} strokeOpacity=".55" strokeWidth="2"/>
            <rect x="101" y={y} width="10" height="78" rx="5" fill={color.lime}/>
            <rect x="128" y={y+16} width="110" height="46" rx="10" fill="#0c2233" stroke={color.lime} strokeOpacity=".75" strokeWidth="1.5"/>
            <text x="183" y={y+48} textAnchor="middle" fill={color.lime} fontSize="24" fontWeight="800" letterSpacing="1.5">{badge}</text>
            {label(260,y+52,channel,color.sky,34)}{label(455,y+52,handle,color.white,42)}
        </g>;})}
      </>;
      break;
    case 'value':
      visual = <>
        {[0,1,2,3].map(i=><g key={i}>{line(146,380+i*122,1670,380+i*122)}</g>)}
        {trace(`M${pathPoints[0]} L${pathPoints[1]}`,reveal(10,45),color.sky,9)}
        {trace(`M${pathPoints[1]} L${pathPoints[2]}`,reveal(62,30),color.red,10)}
        {pathPoints.map(([x,y],i)=><g key={market.closes[i].day} opacity={reveal([11,50,86][i])}>
          <circle {...{cx:x,cy:y}} r="12" fill={i===2?color.red:color.sky}/>
          {number(x-24,y-40,`$${market.closes[i].price.toFixed(2)}`,i===2?color.red:color.white,60)}
          {label(x,862,market.closes[i].day,color.dim,34)}
        </g>)}
        <g opacity={reveal(92)}>{number(1420,327,'−7.81%',color.red,102)}{label(1500,386,'12.04 单日',color.dim,32)}</g>
        <g opacity={reveal(114)}>{label(151,755,`12.04 市值  约 ${market.marketCapTrillion.toFixed(2)} 万亿美元`,color.lime,48)}</g>
      </>;
      break;
    case 'quarter': {
      const p=reveal(36,89);
      const dataWidth=790*quarter.dataCenterBillions/quarter.revenueBillions*p;
      visual = <>
        <RackAisle frame={frame}/>
        {label(114,937,'数据中心示意',color.dim,24)}
        {label(899,377,'营收 · 十亿美元',color.sky,35)}
        {number(886,507,quarter.revenueBillions.toFixed(1),color.white,122)}
        {number(1450,490,`+${quarter.revenueGrowth}%`,color.lime,82)}
        {label(1460,545,'同比',color.dim,30)}
        <rect x="895" y="589" width={790*p} height="88" rx="12" fill="#233f57"/>
        <rect x="895" y="589" width={dataWidth} height="88" rx="12" fill={color.sky}/>
        <g opacity={reveal(78)}>{label(899,744,`数据中心  ${quarter.dataCenterBillions.toFixed(1)}`,color.white,46)}</g>
        <g opacity={reveal(124)}>{label(899,859,`GAAP 毛利率  ${quarter.grossMargin.toFixed(1)}%`,color.lime,45)}</g>
      </>;
      break;
    }
    case 'history':
      visual = <>
        {[0,25,50,75,100].map(tick=><g key={tick}>{line(106,826-tick*4.25,1768,826-tick*4.25)}{label(113,816-tick*4.25,String(tick),color.dim,24)}</g>)}
        {cashFlow.map((row,i)=>{
          const capacity=row.free/1000*4.25;
          const height=capacity*reveal(i*35,90);
          const x=295+i*500;
          return <g key={row.year}>
            {label(x,904,`${row.year} 财年`,color.white,40)}
            <rect x={x} y={826-height} width="265" height={height} rx="8" fill={i===2?color.lime:color.sky} fillOpacity=".86"/>
            {Array.from({length:9},(_,n)=>n).filter(n=>n*43<height-9).map(n=><g key={n}>
              {line(x+10,815-n*43,x+255,815-n*43,'#0e3247',2)}
              <circle cx={x+229+18*pulse(n*.11)} cy={803-n*43} r="3.8" fill="#193e4f"/>
            </g>)}
            <g opacity={reveal(i*35+57)}>{number(x,805-height,billions(row.free),color.white,78)}</g>
          </g>;
        })}
      </>;
      break;
    case 'bridge':
      visual = <>
        {label(111,383,`经营现金流  ${billions(latest.operating)}`,color.sky,47)}
        <rect x="110" y="423" width={1590*reveal(10,78)} height="106" fill={color.sky} rx="12"/>
        <rect x="110" y="654" width={1590*latest.free/latest.operating*reveal(86,98)} height="106" fill={color.lime} rx="12"/>
        <rect x={110+1590*latest.free/latest.operating} y={423+101*reveal(82,68)} width={1590*(latest.purchases+latest.principal)/latest.operating} height="106" fill={color.red} opacity={reveal(78)} rx="8"/>
        <g opacity={reveal(97)}>{label(1190,598,`−${billions(latest.purchases+latest.principal)}  采购及本金`,color.red,36)}</g>
        <g opacity={reveal(116)}>{label(111,819,`自由现金流  ${billions(latest.free)}`,color.lime,52)}</g>
        <g opacity={reveal(174)}>{trace('M110 857H510',reveal(174,53),color.line,3)}
          {label(111,926,`Groq 付款  ${billions(groqPayment)}  ·  投资现金流`,color.dim,34)}
        </g>
      </>;
      break;
    case 'multiple':
      visual = <>
        <g opacity={reveal()}>{number(108,474,`$${market.close.toFixed(2)}`,color.white,111)}{label(111,550,`${market.date}收盘价`,color.sky,39)}</g>
        {trace('M110 593H815L900 626H990',reveal(21,65),color.sky,5)}
        {[0,1,2].map(i=><circle key={i} cx={112+684*pulse(i/3)} cy="593" r="7" fill={color.lime} opacity={reveal(29)}/>)}
        <g opacity={reveal(24)}>{number(108,747,`$${market.consensusFY2028.toFixed(2)}`,color.white,111)}{label(111,824,'2028 财年分析师共识 EPS',color.sky,39)}</g>
        <g opacity={reveal(59,46)} transform={shifts(59)}>{number(940,664,`≈ ${forwardPE.toFixed(1)}×`,color.lime,189)}</g>
      </>;
      break;
    case 'guidance':
      visual = <>
        <g opacity={reveal()} transform={shifts(0)}>
          {number(104,637,`约 ${guidance.growthFY2028}%`,color.lime,142)}{label(111,726,'营收同比增长',color.white,45)}
        </g>
        {line(862,390,862,819)}
        <g opacity={reveal(35)} transform={shifts(35)}>
          {number(932,637,`${guidance.grossMarginFY2028.join('–')}%`,color.sky,142)}{label(941,726,'全年毛利率',color.white,45)}
        </g>
        <rect x="112" y="796" width="681" height="23" fill={color.line} rx="8"/>
        <rect x="112" y="796" width={681*guidance.growthFY2028/100*reveal(20,100)} height="23" fill={color.lime} rx="8"/>
        <rect x="944" y="796" width="728" height="23" fill={color.line} rx="8"/>
        <rect x="944" y="796" width={728*guidance.grossMarginFY2028[0]/100*reveal(50,100)} height="23" fill={color.sky} rx="8"/>
        <rect x={944+728*guidance.grossMarginFY2028[0]/100} y="791" width={728*(guidance.grossMarginFY2028[1]-guidance.grossMarginFY2028[0])/100} height="33" fill={color.white} opacity={reveal(140)} rx="3"/>
        {label(112,872,'0',color.dim,24)}{label(741,872,'100%',color.dim,24)}
        {label(944,872,'0',color.dim,24)}{label(1619,872,'100%',color.dim,24)}
      </>;
      break;
    case 'close':
      visual = <>
        {[
          {x:100, value:`≈ ${forwardPE.toFixed(1)}×`, label:'前瞻市盈率 · 共识 EPS', tint:color.lime},
          {x:672, value:`约 ${guidance.growthFY2028}%`, label:'营收增长 · 管理层预期', tint:color.sky},
          {x:1235, value:`${guidance.grossMarginFY2028.join('–')}%`, label:'毛利率 · 管理层预期', tint:color.sky},
        ].map(({x,value,label:copy,tint},i)=><g key={copy} opacity={reveal(i*11)} transform={shifts(i*11)}>
          {number(x,564,value,tint,101)}{label(x+4,641,copy,color.dim,33)}
          {line(x,684,x+465,684)}
        </g>)}
      </>;
  }

  return <AbsoluteFill style={{fontFamily:'Microsoft YaHei UI, Microsoft YaHei, Arial, sans-serif',background:'#08141f'}}>
    <svg viewBox="0 0 1920 1080" width="1920" height="1080">
      <defs>
        <radialGradient id="ep003-blue" cx="77%" cy="21%" r="81%"><stop stopColor="#19384a"/><stop offset="1" stopColor="#08141f"/></radialGradient>
        <pattern id="ep003-grid" width="56" height="56" patternUnits="userSpaceOnUse"><path d="M56 0H0V56" fill="none" stroke="#67c8ff" strokeOpacity=".08"/></pattern>
        <clipPath id="rackWindow"><rect x="100" y="325" width="715" height="565" rx="16"/></clipPath>
      </defs>
      <rect width="1920" height="1080" fill="url(#ep003-blue)"/><rect width="1920" height="1080" fill="url(#ep003-grid)"/>
      <rect x="100" y="81" width="35" height="6" fill={color.lime}/>
      {label(157,98,series,color.white)}
      {number(97,243,scene.title,color.white,89)}
      {visual}
      {line(100,976,1820,976)}
      {label(100,1024,scene.sources,color.dim,25)}
      <text x="1820" y="1024" textAnchor="end" fill={color.white} fontSize="35" fontWeight="700">hobite</text>
      <rect y="1073" width={1920*(scene.start+frame/30)/duration} height="7" fill={color.lime}/>
    </svg>
  </AbsoluteFill>;
}

export function HobiteIntro({series,duration,stillFrame}: {series:string;duration:number;stillFrame?:number}) {
  return <Slide scene={ep003Scenes[0]} series={series} duration={duration} stillFrame={stillFrame}/>;
}

export function EP003Chinese() {
  return <AbsoluteFill>{ep003Scenes.map((scene,i)=>
    <Sequence key={scene.id} name={scene.title} from={scene.start*30} durationInFrames={((ep003Scenes[i+1]?.start ?? ep003Seconds)-scene.start)*30}>
      <Slide scene={scene} />
    </Sequence>)}</AbsoluteFill>;
}
