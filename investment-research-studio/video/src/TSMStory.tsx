import React from 'react';
import {AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame} from 'remotion';
import story from './tsmStory.json' with {type:'json'};

const lime = '#c5f267', sky = '#62caff', muted = '#a5c4db', white = '#f7fbff';
type Shot = typeof story[number];
const bars: Record<string, [string, number, string][]> = {
  rank: [['台积电',74,'74%'],['三星',5.4,'5.4%'],['中芯国际',5.1,'5.1%']],
  customers: [['2023',70,'70%'],['2024',76,'76%'],['2025',78,'78%']],
  nodes: [['2Q26',3,'3%'],['3Q26',8,'8%']],
  margin: [['营收',100,'100'],['毛利',66.4,'66.4'],['营业利润',58.7,'58.7']],
  bridge: [['经营现金增加',1364,'+1,364'],['少花资本开支',528,'+528']],
  pe: [['15 ×',35.54,'$35.54'],['20 ×',26.65,'$26.65'],['25 ×',21.32,'$21.32']],
};
function label(x:number,y:number,text:string,size:number,fill=white,anchor:'start'|'middle'|'end'='start'){
  return <text x={x} y={y} fill={fill} fontSize={size} fontWeight={700} textAnchor={anchor}>{text}</text>;
}

function Graphic({shot,progress}:{shot:Shot;progress:number}){
  const key = shot.visual;
  if (shot.series) {
    const max = Math.max(...shot.series);
    return <>{shot.series.map((v,i)=>{
      const h = v/max*490*progress;
      const x = 155+i*145;
      return <g key={i}>
        <rect x={x-47} y={850-h} width={94} height={h} fill={i===11?lime:sky} opacity={i===11?1:0.72} rx={9}/>
        {label(x,824-h,v.toLocaleString('en-US',{maximumFractionDigits:1}),31,i===11?lime:white,'middle')}
        {label(x,910,['4Q23','1Q24','2Q24','3Q24','4Q24','1Q25','2Q25','3Q25','4Q25','1Q26','2Q26','3Q26'][i],31,muted,'middle')}
      </g>;
    })}</>;
  }
  if (bars[key]) {
    const rows=bars[key];
    const max = key==='customers'?100:Math.max(...rows.map(row=>row[1]));
    return <>{rows.map(([name,value,display],i)=>{
      const y=rows.length===3?335+i*200:415+i*242;
      const w=value/max*1060*progress;
      return <g key={name}>{label(100,y+69,name,49)}
        <rect x={465} y={y} width={w} height={98} fill={i===rows.length-1 && key!=='rank'?lime:sky} rx={9}/>
        {label(495+w,y+73,display,61)}
      </g>;
    })}</>;
  }
  if(key==='share'||key==='die1'||key==='die2'){
    const total=key==='share'?100:key==='die1'?120:180;
    const good=key==='share'?74:key==='die1'?108:126;
    const cols=total===100?10:total===120?12:15;
    const unit=total===180?52:63;
    return <>{Array.from({length:total},(_,i)=>{
      const pass=key==='share'?i<good:(i*37)%total<good;
      return <rect key={i} x={115+(i%cols)*unit} y={292+Math.floor(i/cols)*unit} width={unit-7} height={unit-7} rx={6}
        opacity={i<progress*total?1:0.08} fill={pass?lime:key==='share'?'#22425b':'#fc7884'}/>;
    })}{label(1030,622,shot.value,166,lime)}
      {label(1040,733,key==='share'?'台积电':key==='die1'?'120 × 90%':'180 × 70%',72)}</>;
  }
  if(key==='avgo'){
    return <><circle cx="565" cy="580" r="265" fill="none" stroke="#264864" strokeWidth="88"/>
      <circle cx="565" cy="580" r="265" fill="none" stroke={lime} strokeWidth="88" pathLength="100"
        strokeDasharray={String(95*progress)+' 100'} transform="rotate(-90 565 580)"/>
      {label(565,609,'TSMC',77,white,'middle')}{label(1000,644,shot.value,172,lime)}</>;
  }
  if(key==='loss'||key==='risk'){
    const loss=key==='loss';
    return <>{label(340,510,loss?'$330.97':'生产',100,white,'middle')}
      <path d="M640 480H865 M1055 480H1280" stroke={sky} strokeWidth="12"/>
      {label(960,520,loss?'→':'×',128,'#ff8790','middle')}
      {label(1550,510,loss?'$300':'交付',100,white,'middle')}
      {label(960,810,shot.value,130,'#ff8790','middle')}</>;
  }
  if(key==='two'){
    return <>{label(960,480,'36%',195,lime,'middle')}
      {[[0,19,'A'],[19,17,'B'],[36,42,'其余八家'],[78,22,'其他客户']].map(([start,pct,name],i)=>{
        const x=100+Number(start)*17.2;
        const labelY = i === 1 ? 824 : 781;
        return <g key={name}><rect x={x} y={590} width={Number(pct)*17.2-4} height={112} fill={[lime,sky,'#4285bf','#325471'][i]}/>
        {label(x,labelY,name+'  '+pct+'%',38)}</g>;
      })}</>;
  }
  if(key==='flow'||key==='close'){
    const names=key==='flow'?['Blackwell','台积电','AMD ≤7nm¹']:['客户分单','毛利率','自由现金流'];
    return <>{names.map((name,i)=><g key={name}>
      <circle cx={345+i*615} cy="582" r={i===1?223:209} fill="#102e49" stroke={i===1?lime:sky} strokeWidth={5}/>
      {label(345+i*615,606,name,58,i===1?lime:white,'middle')}</g>)}
      {label(647,608,'→',85,sky,'middle')}{label(1270,608,key==='flow'?'←':'→',85,sky,'middle')}
      {key==='flow'&&label(1810,916,'¹ 微处理器与 GPU 晶圆',34,muted,'end')}</>;
  }
  const sub:Record<string,string>={price:'TSM   /   USD',brand:'Apple   ·   该厂首家及最大客户',amd:'“all wafers”    /    TSMC',breakeven:'126 ÷ 108 − 1',return:'$330.97  ×  1.10⁵'};
  return <>{label(960,628,shot.value,205,lime,'middle')}{label(960,786,sub[key],65,sky,'middle')}</>;
}

function StoryFrame({shot, index, total}:{shot:Shot; index:number; total:number}){
  const frame=useCurrentFrame();
  const photo=shot.visual.includes('/');
  const full=shot.visual.endsWith('.jpg');
  const progress=1-(1-Math.min(1,frame/32))**3;
  const barProgress = Math.min(1, (index * 180 + frame) / (total * 180));
  const titleSize = shot.title.length > 14 ? 64 : 81;
  return <AbsoluteFill style={{background:'radial-gradient(ellipse at 70% 40%,#163d60,#061421 85%)',fontFamily:'Microsoft YaHei UI, Arial, sans-serif'}}>
    {photo&&<Img src={staticFile(shot.visual)} style={{position:'absolute',width:full?'100%':'61%',height:full?'100%':'82%',top:full?0:'8%',right:full?0:'3%',borderRadius:full?0:16,objectFit:full?'cover':'contain',transform:'scale('+(1+frame/5500)+')'}}/>}
    {photo&&<AbsoluteFill style={{background:'linear-gradient(90deg,#061421 0%,rgba(6,20,33,.92) 32%,rgba(6,20,33,.35) 52%,transparent 72%),linear-gradient(0deg,#061421 0%,transparent 22%)'}}/>}
    <svg width="1920" height="1080" style={{position:'absolute',inset:0}}>
      {label(100,98,'HOBITE   /   TSM',32,sky)}
      {photo?<g opacity={progress}>
        {label(100,463,shot.title,shot.title.length>12?50:62)}
        {label(96,602,shot.value,shot.value.length>8?74:98,lime)}
      </g>:<>{label(98,223,shot.title,titleSize)}<Graphic shot={shot} progress={progress}/></>}
      {label(100,1022,shot.source,29,muted)}
      {label(1820,1022,'hobite',38,white,'end')}
      <rect x="0" y="1073" width={1920 * barProgress} height="7" fill={lime} />
    </svg>
  </AbsoluteFill>;
}

export function TSMStory(){
  return <AbsoluteFill>{story.map((shot,i)=><Sequence key={i} from={i*180} durationInFrames={180} name={shot.title}>
    <StoryFrame shot={shot} index={i} total={story.length}/>
  </Sequence>)}</AbsoluteFill>;
}
