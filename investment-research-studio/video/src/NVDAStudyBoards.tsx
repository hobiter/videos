import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {HobiteIntro} from './EP003Chinese.tsx';
import {cashFlow, forwardPE, market, quarter} from './ep003.ts';
import {capex, training} from './seriesShortsData.ts';

const ink='#eef4f8', dim='#a9bfd0', blue='#67c8ff', green='#c5f267', red='#ff8391', edge='#35536b', panel='#12324a';
const chapters=[
  ['暴跌与财报','S02 / S04 / S35 / S39 / S40 / S46'],
  ['龙头地位','S02 / S03 · FY2027 Q3 业绩公告'],
  ['产品与技术架构','S05 / S06 / S13 / S36 · 代表性产品，示意'],
  ['六层护城河','S03 / S06–S09 / S13 / S30–S33 · 研究框架'],
  ['竞争与推理成本','S12 / S33 / S42 / S44 / S45 · MLPerf Training v6.1 Closed'],
  ['未来五年的增长','S02 / S03 / S48 / S50 / S51 · 业务分类为研究框架'],
  ['已披露风险与待查事项','S03 / S04 / S11 / S13 / S35 · 截至 2026.12.05'],
  ['估值与前瞻倍数','S39 / S40 / S48 / S49 · 2026.12.04 收盘价与 FY2028E 共识'],
  ['投资判断与跟踪条件','S04 / S11 / S13 / S33 / S48–S51 · 跟踪框架'],
] as const;
export const studyBoardFrames=chapters.length+1;

const tx=(x:number,y:number,text:string,size=33,fill=dim,weight=600)=>
  <text x={x} y={y} fill={fill} fontSize={size} fontWeight={weight}>{text}</text>;
const box=(x:number,y:number,w:number,h:number,tint=edge)=>
  <rect {...{x,y,width:w,height:h}} fill={panel} stroke={tint} strokeWidth="2" rx="14"/>;
const line=(x1:number,y1:number,x2:number,y2:number,stroke=edge,width=2,dash?:string)=>
  <line {...{x1,y1,x2,y2,stroke}} strokeWidth={width} strokeDasharray={dash}/>;
const tag=(x:number,y:number,title:string,value:string,fill=blue)=>
  <>{tx(x,y,title,32)}{tx(x,y+100,value,82,fill,850)}</>;

function Paradox(){
  const start=230.36;
  const end=market.close;
  const change=(end/start-1)*100;
  const financeNews=['11.17  发布季报','11.23  公布 CEO 复任','12.03  参议院听证','12.04  披露延期'];
  return <>
    {box(100,310,810,442)}{box(950,310,870,442)}
    {tx(143,377,'NVDA 收盘 · 美元/股',36,blue)}
    {line(174,473,754,629,red,8,'15 9')}<circle cx="174" cy="473" r="11" fill={blue}/><circle cx="754" cy="629" r="11" fill={red}/>
    {tx(141,446,`$${start.toFixed(2)}`,52,ink,800)}{tx(648,690,`$${end.toFixed(2)}`,55,red,800)}
    {tx(142,706,'09.04 → 12.04 · 两个收盘点',28)}{tx(430,499,`${change.toFixed(2)}%`,66,red,850)}
    {tag(1000,390,'FY2027 Q3 营收 · 十亿美元',quarter.revenueBillions.toFixed(1))}
    {tx(1000,656,`+${quarter.revenueGrowth}%`,115,green,850)}{tx(1425,650,'同比',42)}
    {line(131,843,1772,843,edge,4)}
    {financeNews.map((label,i)=><g key={label}><circle cx={131+i*471} cy="843" r="10" fill={i===3?red:blue}/>{tx(108+i*436,910,label,31,ink)}</g>)}
  </>;
}

function Leadership(){
  const share=quarter.dataCenterBillions/quarter.revenueBillions;
  return <>
    {tx(100,345,'FY2027 Q3 · 业务构成',36,blue)}
    <rect x="101" y="412" width="1697" height="124" fill={panel} rx="12"/>
    <rect x="101" y="412" width={1697*share} height="124" fill={blue} rx="12"/>
    {tx(137,491,`数据中心  ${(share*100).toFixed(1)}%`,57,'#08141f',850)}
    {tx(108,596,`${quarter.dataCenterBillions.toFixed(1)} / ${quarter.revenueBillions.toFixed(1)} 十亿美元`,40,ink)}
    {tag(105,731,'GAAP 毛利率',`${quarter.grossMargin}%`)}
    {tag(686,731,'GAAP 营业利润率',`${(77520/115844*100).toFixed(1)}%`,green)}
    {tag(1269,731,'GAAP 净利率',`${(65287/115844*100).toFixed(1)}%`,ink)}
    {tx(1269,899,'FY2027 Q3 自由现金流 $43.8B',28)}
  </>;
}

function Stack(){
  const tiers=[['应用','Agent / Physical AI'],['部署','NIM / TensorRT-LLM'],['软件','CUDA / NCCL'],['计算','Blackwell / Rubin · Grace / Vera'],['互联','NVLink / Spectrum-X / InfiniBand']];
  return <>
    {tiers.map(([tier,product],i)=>{
      const y=334+i*114;
      return <g key={tier}>
        <path d={`M125 ${y}H970L1100 ${y+41}L970 ${y+83}H125Z`} fill={i%2?'#183c57':'#15324f'} stroke={i===2?green:edge} strokeWidth="2"/>
        {tx(166,y+54,tier,40,i===2?green:blue)}{tx(381,y+54,product,37,ink)}
        <circle cx="1130" cy={y+42} r="7" fill={blue}/>{line(1140,y+42,1212,650)}
      </g>;
    })}
    {box(1230,441,526,385)}
    {[0,1,2,3,4,5].map(i=><g key={i}>{box(1279,481+i*48,427,34)}<circle cx="1678" cy={498+i*48} r="6" fill={i%2?green:blue}/></g>)}
    {tx(1240,889,'DGX / HGX / NVL72',42,ink)}
  </>;
}

function Moats(){
  const table=[
    ['CUDA','库与工程经验','ROCm / 可移植性'],['芯片','算力与内存','AMD / 定制 ASIC'],['整机','计算与互联协同','开放互联'],['客户生态','部署与迁移成本','工作负载标准化'],['供应链','产能与供应协调','封装与 HBM 约束'],['规模','研发与迭代','增速与毛利率'],
  ];
  return <>
    {tx(103,328,'壁垒',31,blue)}{tx(600,328,'形成机制',31,blue)}{tx(1190,328,'验证与反例',31,red)}
    {table.map(([name,why,counter],i)=>{
      const y=353+92*i;
      return <g key={name}>{box(102,y,1706,73,i===0?green:edge)}
        {tx(129,y+49,name,37,ink)}{tx(600,y+48,why,34)}{tx(1190,y+48,counter,35,red)}
      </g>;
    })}
  </>;
}

function Competitors(){
  return <>
    {tx(102,323,'Llama 3.1 8B · 单节点 · 各 8 颗 · 分钟',36,blue)}
    {[0,30,60,90].map(t=><g key={t}>{line(570+t*12,375,570+t*12,779)}{tx(560+t*12,830,String(t),27)}</g>)}
    {training.map(({name,submitter,minutes},i)=><g key={name}>
      {tx(110,488+i*201,name,50,ink)}{tx(111,543+i*201,submitter,31)}
      <rect x="570" y={436+i*201} width={minutes*12} height="79" fill={i?green:blue} rx="10"/>
      {tx(590+minutes*12,493+i*201,minutes.toFixed(1),51,ink,800)}
    </g>)}
    {tx(103,925,'推理 TCO：同模型 / 同质量 / 同延迟 · 实测待补',40,blue)}
  </>;
}

function Growth(){
  const lanes=[['已形成收入','训练 · 推理 · 网络'],['扩张观察','Agent · 企业 · 主权 AI · CPU'],['早期期权','Physical AI · 机器人']];
  return <>
    {lanes.map(([name,items],i)=><g key={name}>
      {box(100,325+i*153,1715,119)}
      <rect x="100" y={325+i*153} height="119" width="10" fill={[blue,green,'#b798ff'][i]}/>
      {tx(143,399+i*153,name,42,ink)}{tx(654,399+i*153,items,43,blue)}
    </g>)}
    {tx(104,851,'两家公司固定资产采购 · 2026 年前九个月 · 十亿美元',36)}
    {tx(107,930,`${capex[0].name}  ${(capex[0].current/1000).toFixed(1)}     /     ${capex[1].name}  ${(capex[1].current/1000).toFixed(1)}`,56,ink,800)}
  </>;
}

function Risks(){
  return <>
    {box(101,331,849,558)}{box(982,331,836,558)}
    {tx(143,414,'已披露',47,red)}{tx(1022,414,'待确认',47,blue)}
    {['10-Q 延期通知','财务报告内控重大缺陷','供货及产能承诺 3900 亿美元','云服务及数据中心租赁承诺 1020 亿美元'].map((t,i)=>tx(144,516+i*95,t,34,ink))}
    {['调查结论与整改时间','出货合规审查结果','承诺的期限与实际现金支出','客户融资、回款与需求承接'].map((t,i)=>tx(1023,516+i*95,t,36,ink))}
    {tx(104,943,'承诺金额 · 截至 2026.10.25',27)}
  </>;
}

function Valuation(){
  const annualReturn=.12;
  const target=market.close*(1+annualReturn)**3;
  return <>
    {tx(106,329,'演示假设 · 3 年 · 年化价格回报 12%',35,blue)}
    {tx(102,496,`$${market.close.toFixed(2)}`,125,ink,850)}
    {line(640,460,1155,460,blue,6)}<path d="M1134 447L1160 460L1134 473Z" fill={blue}/>
    {tx(1230,490,`约 $${target.toFixed(0)}`,115,green,850)}
    {[15,20,25].map((multiple,i)=>{
      const x=104+i*570;
      return <g key={multiple}>{box(x,593,529,211)}
        {tx(x+29,661,`期末 PE ${multiple}×`,36)}
        {tx(x+27,758,`EPS $${(target/multiple).toFixed(2)}`,62,ink,800)}
      </g>;
    })}
    {tx(105,927,`参考快照  ${forwardPE.toFixed(1)}× FY2028E 共识 EPS   /   五年模型与 DCF 待完成`,33)}
  </>;
}

function Decision(){
  const rows=[['经营','数据中心增速 · 毛利率 · 现金回收'],['技术','匹配工作负载的推理总成本'],['合规','正式 10-Q · 调查结论 · 内控整改'],['估值','FY2028–FY2032 盈利与现金流模型']];
  return <>
    {rows.map(([head,body],i)=><g key={head}>
      {box(105,332+i*129,1707,101)}
      {tx(143,400+i*129,head,41,i===2?red:blue)}
      {tx(457,398+i*129,body,40,ink)}
    </g>)}
    {tx(108,932,`已披露 FY2026 自由现金流  ${(cashFlow[2].free/1000).toFixed(1)} 十亿美元   /   正式投资评级待完成`,33)}
  </>;
}

const artwork=[Paradox,Leadership,Stack,Moats,Competitors,Growth,Risks,Valuation,Decision];
export function NVDAStudyBoards(){
  const frame=useCurrentFrame();
  if(frame===0) return <HobiteIntro series="NVDA  /  长期投资研究" duration={23*60} stillFrame={100}/>;
  const [title,sources]=chapters[frame-1];
  const Art=artwork[frame-1];
  return <AbsoluteFill style={{background:'#08141f',fontFamily:'Microsoft YaHei UI, Microsoft YaHei, Arial, sans-serif'}}>
    <svg viewBox="0 0 1920 1080" width="1920" height="1080">
      <defs>
        <radialGradient id="long-blue" cx="82%" cy="23%" r="86%"><stop stopColor="#1a3b53"/><stop offset="1" stopColor="#08141f"/></radialGradient>
        <pattern id="long-grid" width="56" height="56" patternUnits="userSpaceOnUse"><path d="M56 0H0V56" fill="none" stroke={blue} strokeOpacity=".085"/></pattern>
      </defs>
      <rect width="1920" height="1080" fill="url(#long-blue)"/><rect width="1920" height="1080" fill="url(#long-grid)"/>
      {line(102,84,141,84,green,7)}
      {tx(160,98,`NVDA  /  ${String(frame).padStart(2,'0')}`,32,ink)}
      {tx(101,243,title,88,ink,850)}
      <Art/>
      {line(101,973,1818,973)}
      {tx(102,1027,sources,25)}
      <text x="1819" y="1027" textAnchor="end" fontSize="35" fill={ink} fontWeight="800">hobite</text>
    </svg>
  </AbsoluteFill>;
}
