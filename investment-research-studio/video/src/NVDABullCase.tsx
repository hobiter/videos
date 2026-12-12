import React from 'react';
import {AbsoluteFill, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {HobiteIntro} from './EP003Chinese.tsx';
import {
  bullIntroSeconds,
  bullMedia,
  bullProjections,
  bullScenes,
  bullTotalSeconds,
  industryQuotes,
  quarterlySeries,
  techComparison,
  type BullSceneMeta,
} from './nvdaBullData.ts';

const C = {
  bg: '#08141f',
  ink: '#eef4f8',
  dim: '#a9bfd0',
  sky: '#67c8ff',
  lime: '#c5f267',
  teal: '#53e1cb',
  amber: '#ffca64',
  red: '#ff7f90',
  panel: '#123047',
  panelDeep: '#0d2234',
  line: '#35556c',
};

function ease(frame: number, delay = 0, duration = 32) {
  return interpolate(frame, [delay, delay + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
}

function tx(
  x: number,
  y: number,
  text: string,
  size = 30,
  fill = C.dim,
  weight = 600,
  anchor: 'start' | 'middle' | 'end' = 'start',
) {
  return (
    <text x={x} y={y} fill={fill} fontSize={size} fontWeight={weight} textAnchor={anchor}>
      {text}
    </text>
  );
}

function BullShell({
  scene,
  startSec,
  mediaLayer,
  overlayLayer,
  children,
}: {
  scene: BullSceneMeta;
  startSec: number;
  mediaLayer?: React.ReactNode;
  overlayLayer?: React.ReactNode;
  children: React.ReactNode;
}) {
  const frame = useCurrentFrame();
  const titleIn = ease(frame, 0, 22);
  const progress = Math.min(1, (startSec + frame / 30) / bullTotalSeconds);

  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: 'Microsoft YaHei UI, Microsoft YaHei, Arial, sans-serif'}}>
      <svg viewBox="0 0 1920 1080" width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        <defs>
          <radialGradient id="bull-bg" cx="80%" cy="20%" r="86%">
            <stop stopColor="#193b52" />
            <stop offset="1" stopColor="#08141f" />
          </radialGradient>
          <pattern id="bull-grid" width="56" height="56" patternUnits="userSpaceOnUse">
            <path d="M56 0H0V56" fill="none" stroke={C.sky} strokeOpacity=".08" />
          </pattern>
        </defs>
        <rect width="1920" height="1080" fill="url(#bull-bg)" />
        <rect width="1920" height="1080" fill="url(#bull-grid)" />
      </svg>

      {mediaLayer}

      <svg viewBox="0 0 1920 1080" width="1920" height="1080" style={{position: 'relative'}}>
        <rect x="100" y="78" width="38" height="7" fill={C.lime} />
        {tx(158, 95, scene.series, 30, C.ink, 750)}
        <g opacity={titleIn} transform={`translate(0 ${16 * (1 - titleIn)})`}>
          {tx(100, 214, scene.title, 78, C.ink, 850)}
        </g>
        {children}
        <line x1="100" y1="974" x2="1820" y2="974" stroke={C.line} strokeWidth="2" />
        {tx(100, 1025, scene.sources, 24, C.dim, 600)}
        {tx(1820, 1025, 'hobite', 35, C.ink, 800, 'end')}
        <rect x="0" y="1073" width={1920 * progress} height="7" fill={C.lime} />
      </svg>
      {overlayLayer}
    </AbsoluteFill>
  );
}

export function WindowScene({scene, startSec}: {scene: BullSceneMeta; startSec: number}) {
  const f = useCurrentFrame();
  const zoom = interpolate(f, [0, 450], [1.0, 1.04], {extrapolateRight: 'clamp'});
  const drawdown = ((bullProjections.closePrice / bullProjections.peakClose - 1) * 100).toFixed(1);

  const cards = [
    {label: '2026.09.04 → 12.04 回调', value: `${drawdown}%`, sub: `$${bullProjections.peakClose} → $${bullProjections.closePrice}`, color: C.red},
    {label: 'FY2028E 前瞻市盈率', value: `${bullProjections.forwardPE.toFixed(1)}×`, sub: `共识 EPS $${bullProjections.fy28ConsensusEps} · 隐含 PEG ≈ ${bullProjections.impliedPeg.toFixed(2)}`, color: C.lime},
    {label: '12.04 市值快照', value: `$${bullProjections.marketCapT.toFixed(2)}T`, sub: 'FY27 Q3 单季营收 $115.8B (+103%)', color: C.sky},
  ];

  const media = (
    <div
      style={{
        position: 'absolute',
        left: 100,
        top: 274,
        width: 1120,
        height: 644,
        borderRadius: 16,
        overflow: 'hidden',
        border: `2px solid ${C.line}`,
        background: '#0c1622',
        opacity: ease(f, 6, 26),
      }}
    >
      <Img
        src={staticFile(bullMedia.priceChart)}
        style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${zoom})`}}
      />
    </div>
  );

  return (
    <BullShell scene={scene} startSec={startSec} overlayLayer={media}>
      {cards.map((card, i) => {
        const y = 274 + i * 222;
        const p = ease(f, 36 + i * 40, 32);
        return (
          <g key={card.label} opacity={p} transform={`translate(${24 * (1 - p)} 0)`}>
            <rect x="1256" y={y} width="564" height="196" rx="16" fill={C.panelDeep} stroke={card.color} strokeWidth="2" />
            {tx(1290, y + 48, card.label, 27, C.dim, 700)}
            {tx(1290, y + 126, card.value, 76, card.color, 850)}
            {tx(1290, y + 170, card.sub, 23, C.ink, 600)}
          </g>
        );
      })}
    </BullShell>
  );
}

export function FinancialsScene({scene, startSec}: {scene: BullSceneMeta; startSec: number}) {
  const f = useCurrentFrame();
  const baseY = 826;
  const maxVal = 125;
  const maxH = 420;
  const startX = 180;
  const stepX = 88;
  const barW = 54;

  const ocfPoints = quarterlySeries.map((q, i) => [startX + i * stepX + barW / 2, baseY - (q.ocfB / maxVal) * maxH] as const);
  const fcfPoints = quarterlySeries.map((q, i) => [startX + i * stepX + barW / 2, baseY - (q.fcfB / maxVal) * maxH] as const);
  const toPath = (pts: readonly (readonly [number, number])[]) =>
    pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');

  const ocfP = ease(f, 110, 76);
  const fcfP = ease(f, 150, 76);

  return (
    <BullShell scene={scene} startSec={startSec}>
      <rect x="100" y="268" width="1166" height="656" rx="16" fill={C.panelDeep} stroke={C.line} strokeWidth="2" />
      <rect x="1296" y="268" width="524" height="656" rx="16" fill={C.panelDeep} stroke={C.lime} strokeWidth="2" />

      {/* Legend */}
      <rect x="140" y="302" width="22" height="22" rx="4" fill={C.sky} fillOpacity=".82" />
      {tx(172, 322, '单季营收 Revenue', 25, C.ink, 700)}
      <line x1="420" y1="313" x2="462" y2="313" stroke={C.lime} strokeWidth="5" />
      {tx(474, 322, '经营现金流 OCF', 25, C.lime, 700)}
      <line x1="704" y1="313" x2="746" y2="313" stroke={C.amber} strokeWidth="5" />
      {tx(758, 322, '自由现金流 FCF', 25, C.amber, 700)}
      {tx(1230, 322, '单位：十亿美元', 23, C.dim, 600, 'end')}

      {[0, 30, 60, 90, 120].map((tick) => {
        const y = baseY - (tick / maxVal) * maxH;
        return (
          <g key={tick}>
            <line x1="162" y1={y} x2="1234" y2={y} stroke={C.line} strokeOpacity=".5" />
            {tx(152, y + 7, String(tick), 21, C.dim, 600, 'end')}
          </g>
        );
      })}

      {/* 12 Quarterly Revenue Bars */}
      {quarterlySeries.map((q, i) => {
        const p = ease(f, 8 + i * 8, 36);
        const h = (q.revB / maxVal) * maxH * p;
        const x = startX + i * stepX;
        const isLast = i === quarterlySeries.length - 1;
        return (
          <g key={q.period}>
            <rect
              x={x}
              y={baseY - h}
              width={barW}
              height={h}
              rx="6"
              fill={isLast ? C.teal : C.sky}
              fillOpacity={isLast ? 0.92 : 0.65}
            />
            {(i === 0 || i === 4 || i === 8 || isLast) && (
              <g opacity={ease(f, 34 + i * 8, 18)}>
                {tx(x + barW / 2, baseY - h - 10, q.revB.toFixed(1), isLast ? 26 : 21, isLast ? C.lime : C.ink, 800, 'middle')}
              </g>
            )}
            {tx(x + barW / 2, 862, q.period, 19, isLast ? C.ink : C.dim, isLast ? 750 : 600, 'middle')}
          </g>
        );
      })}

      {/* OCF & FCF Lines */}
      <path
        d={toPath(ocfPoints)}
        pathLength={1}
        stroke={C.lime}
        strokeWidth="5"
        fill="none"
        strokeDasharray="1"
        strokeDashoffset={1 - ocfP}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d={toPath(fcfPoints)}
        pathLength={1}
        stroke={C.amber}
        strokeWidth="5"
        fill="none"
        strokeDasharray="1"
        strokeDashoffset={1 - fcfP}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g opacity={ease(f, 182, 20)}>
        <circle cx={ocfPoints[11][0]} cy={ocfPoints[11][1]} r="7" fill={C.lime} />
        {tx(ocfPoints[11][0] - 12, ocfPoints[11][1] - 16, 'OCF $48.3B', 22, C.lime, 800, 'end')}
      </g>
      <g opacity={ease(f, 215, 20)}>
        <circle cx={fcfPoints[11][0]} cy={fcfPoints[11][1]} r="7" fill={C.amber} />
        {tx(fcfPoints[11][0] - 16, fcfPoints[11][1] + 44, 'FCF $43.8B', 22, C.amber, 800, 'end')}
      </g>

      {/* Right panel: Projections + Q3 FY24 Sankey Contrast */}
      {tx(1326, 322, 'FY2028 预期（Projections）', 30, C.lime, 800)}
      {[
        {k: '管理层营收增速预期', v: `约 +${bullProjections.fy28RevenueGrowthPct}%`, c: C.lime},
        {k: '管理层全年毛利率预期', v: bullProjections.fy28GrossMarginRange, c: C.sky},
        {k: 'FY2028 分析师共识 EPS', v: `$${bullProjections.fy28ConsensusEps.toFixed(2)}`, c: C.ink},
      ].map((row, i) => {
        const y = 352 + i * 94;
        const p = ease(f, 180 + i * 24, 28);
        return (
          <g key={row.k} opacity={p}>
            <rect x="1324" y={y} width="468" height="78" rx="12" fill={C.panel} stroke={C.line} />
            {tx(1346, y + 48, row.k, 23, C.dim, 700)}
            {tx(1772, y + 52, row.v, 36, row.c, 850, 'end')}
          </g>
        );
      })}
      <g opacity={ease(f, 230, 28)}>
        <rect x="1324" y="652" width="468" height="242" rx="14" fill={C.panel} stroke={C.sky} strokeWidth="2" />
        {tx(1348, 696, '3 年单季营收跃升（6.4×）', 24, C.sky, 750)}
        {tx(1348, 746, 'FY24 Q3', 22, C.dim, 700)}
        <rect x="1450" y="724" width={310 * (18.1 / 115.8) * ease(f, 240, 36)} height="30" rx="6" fill={C.sky} />
        {tx(1512, 747, '$18.1B', 24, C.ink, 800)}
        {tx(1348, 818, 'FY27 Q3', 22, C.ink, 750)}
        <rect x="1450" y="792" width={310 * ease(f, 255, 42)} height="38" rx="6" fill={C.lime} />
        {tx(1464, 820, '$115.8B (+540%)', 24, '#08141f', 850)}
        {tx(1348, 872, '单季营收与现金流三年实现量级跨越', 20, C.dim, 650)}
      </g>
    </BullShell>
  );
}

export function DemandScene({scene, startSec}: {scene: BullSceneMeta; startSec: number}) {
  const f = useCurrentFrame();
  const zoom = interpolate(f, [0, 420], [1.0, 1.035], {extrapolateRight: 'clamp'});

  const media = (
    <div
      style={{
        position: 'absolute',
        left: 100,
        top: 274,
        width: 1120,
        height: 644,
        borderRadius: 16,
        overflow: 'hidden',
        border: `2px solid ${C.line}`,
        background: '#0b0e14',
        opacity: ease(f, 6, 26),
      }}
    >
      <Img
        src={staticFile(bullMedia.commitments)}
        style={{width: '100%', height: '100%', objectFit: 'contain', transform: `scale(${zoom})`}}
      />
    </div>
  );

  const metrics = [
    {title: '供应承诺 2 年扩张', val: '21×', sub: 'FY25 Q1 $18.8B → FY27 Q3 $390B', color: C.amber},
    {title: '云巨头 2026 前九个月 Capex', val: '$215B', sub: 'Alphabet $132.0B + Meta $83.1B (S50/S51)', color: C.lime},
    {title: '每 GW 算力营收机会跃升', val: '$40B', sub: 'Hopper $18B → Blackwell $25B → Rubin $40B', color: C.sky},
  ];

  return (
    <BullShell scene={scene} startSec={startSec} overlayLayer={media}>
      {metrics.map((m, i) => {
        const y = 274 + i * 222;
        const p = ease(f, 34 + i * 44, 32);
        return (
          <g key={m.title} opacity={p} transform={`translate(${24 * (1 - p)} 0)`}>
            <rect x="1256" y={y} width="564" height="196" rx="16" fill={C.panelDeep} stroke={m.color} strokeWidth="2" />
            {tx(1290, y + 48, m.title, 26, C.dim, 700)}
            {tx(1290, y + 126, m.val, 78, m.color, 850)}
            {tx(1290, y + 170, m.sub, 22, C.ink, 600)}
          </g>
        );
      })}
    </BullShell>
  );
}

export function TechScene({scene, startSec}: {scene: BullSceneMeta; startSec: number}) {
  const f = useCurrentFrame();

  const media = (
    <div
      style={{
        position: 'absolute',
        left: 1296,
        top: 274,
        width: 524,
        height: 312,
        borderRadius: 16,
        overflow: 'hidden',
        border: `2px solid ${C.line}`,
        opacity: ease(f, 10, 26),
      }}
    >
      <Img src={staticFile(bullMedia.pcbPhoto)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(8,20,31,0.12) 0%, rgba(8,20,31,0.82) 100%)',
        }}
      />
    </div>
  );

  return (
    <BullShell scene={scene} startSec={startSec} mediaLayer={media}>
      <rect x="100" y="274" width="1164" height="646" rx="16" fill={C.panelDeep} stroke={C.line} strokeWidth="2" />
      <rect x="140" y="308" width="22" height="22" rx="4" fill={C.sky} />
      {tx(174, 328, 'GB200 NVL72 (Blackwell)', 26, C.sky, 750)}
      <rect x="556" y="308" width="22" height="22" rx="4" fill={C.lime} />
      {tx(590, 328, 'Vera Rubin NVL72 (2026)', 26, C.lime, 750)}

      {techComparison.map((row, i) => {
        const y = 368 + i * 134;
        const p1 = ease(f, 16 + i * 36, 46);
        const p2 = ease(f, 36 + i * 36, 52);
        const maxBar = 590;
        const w1 = (row.gb200Val / row.rubinVal) * maxBar * p1;
        const w2 = maxBar * p2;
        return (
          <g key={row.metric}>
            {tx(140, y + 36, row.metric, 29, C.ink, 800)}
            {tx(1224, y + 66, row.gain, 42, C.lime, 850, 'end')}

            <rect x="430" y={y + 8} width={w1} height="34" rx="7" fill={C.sky} fillOpacity=".85" />
            <g opacity={ease(f, 44 + i * 36, 18)}>{tx(430 + w1 + 14, y + 33, row.gb200Label, 22, C.dim, 700)}</g>

            <rect x="430" y={y + 54} width={w2} height="40" rx="7" fill={C.lime} fillOpacity=".92" />
            <g opacity={ease(f, 68 + i * 36, 18)}>{tx(446, y + 83, row.rubinLabel, 24, '#08141f', 850)}</g>
          </g>
        );
      })}

      {/* Right bottom cards below PCB photo */}
      <g opacity={ease(f, 20, 26)}>
        {tx(1322, 558, '72 GPUs + 36 CPUs · 单一液冷计算域', 25, C.lime, 800)}
      </g>

      {[
        {k: 'MLPerf Training v6.1 (S56)', v: '高达 2× 提速', sub: '1024-GPU DeepSeek-V3 · Rubin vs Blackwell Ultra', c: C.lime},
        {k: '全栈护城河闭环', v: 'CUDA + NVLink + 机柜', sub: '芯片、互联、网络与软件协同设计，代际迭代 1 年一更', c: C.sky},
      ].map((card, i) => {
        const y = 612 + i * 158;
        const p = ease(f, 150 + i * 44, 30);
        return (
          <g key={card.k} opacity={p}>
            <rect x="1296" y={y} width="524" height="142" rx="14" fill={C.panelDeep} stroke={card.c} strokeWidth="2" />
            {tx(1324, y + 40, card.k, 23, C.dim, 700)}
            {tx(1324, y + 88, card.v, 38, card.c, 850)}
            {tx(1324, y + 124, card.sub, 19, C.ink, 600)}
          </g>
        );
      })}
    </BullShell>
  );
}

export function QuotesScene({scene, startSec}: {scene: BullSceneMeta; startSec: number}) {
  const f = useCurrentFrame();
  const zoom = interpolate(f, [0, 390], [1.0, 1.05], {extrapolateRight: 'clamp'});

  const media = (
    <div
      style={{
        position: 'absolute',
        left: 100,
        top: 274,
        width: 680,
        height: 644,
        borderRadius: 16,
        overflow: 'hidden',
        border: `2px solid ${C.lime}`,
        opacity: ease(f, 6, 26),
      }}
    >
      <Img
        src={staticFile(bullMedia.jensenStage)}
        style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', transform: `scale(${zoom})`}}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(8,20,31,0) 65%, rgba(8,20,31,0.9) 100%)',
        }}
      />
    </div>
  );

  return (
    <BullShell scene={scene} startSec={startSec} mediaLayer={media}>
      <g opacity={ease(f, 16, 24)}>
        {tx(132, 852, 'Jensen Huang · NVIDIA', 34, C.ink, 800)}
        {tx(132, 892, 'AI Infrastructure & Agentic Computing', 23, C.lime, 700)}
      </g>

      {industryQuotes.map((item, i) => {
        const y = 274 + i * 222;
        const p = ease(f, 24 + i * 52, 34);
        const tint = item.accent === 'lime' ? C.lime : item.accent === 'sky' ? C.sky : C.teal;
        return (
          <g key={item.speaker} opacity={p} transform={`translate(${26 * (1 - p)} 0)`}>
            <rect x="816" y={y} width="1004" height="198" rx="16" fill={C.panelDeep} stroke={tint} strokeWidth="2" />
            <rect x="816" y={y} width="10" height="198" rx="5" fill={tint} />
            {tx(852, y + 44, item.speaker, 27, tint, 800)}
            {tx(1790, y + 44, item.source, 21, C.dim, 600, 'end')}
            <foreignObject x="852" y={y + 58} width="940" height="84">
              <div style={{color: C.ink, fontSize: 23, lineHeight: 1.38, fontWeight: 600}}>{item.quote}</div>
            </foreignObject>
            {tx(852, y + 174, item.zhSummary, 25, tint, 750)}
          </g>
        );
      })}
    </BullShell>
  );
}

export function ValuationScene({scene, startSec}: {scene: BullSceneMeta; startSec: number}) {
  const f = useCurrentFrame();
  const baseY = 826;
  const maxFcf = 105;
  const maxH = 360;

  return (
    <BullShell scene={scene} startSec={startSec}>
      <rect x="100" y="274" width="900" height="644" rx="16" fill={C.panelDeep} stroke={C.lime} strokeWidth="2" />
      <rect x="1036" y="274" width="784" height="644" rx="16" fill={C.panelDeep} stroke={C.line} strokeWidth="2" />

      {tx(144, 336, '核心估值锚点（2026.12.04 收盘 $138.81）', 31, C.sky, 750)}
      {[
        {label: 'FY2028E 前瞻市盈率', val: `${bullProjections.forwardPE.toFixed(1)}×`, note: '基于分析师共识 EPS $16.61 (S49)', color: C.lime},
        {label: 'FY2028 管理层增速预期', val: `约 +${bullProjections.fy28RevenueGrowthPct}%`, note: '全年毛利率预期 72–73% (S48)', color: C.sky},
        {label: '隐含前瞻 PEG', val: `≈ ${bullProjections.impliedPeg.toFixed(2)}`, note: '高成长 + 超高毛利 + 8.4× 低倍数', color: C.teal},
      ].map((m, i) => {
        const y = 374 + i * 172;
        const p = ease(f, 16 + i * 38, 32);
        return (
          <g key={m.label} opacity={p} transform={`translate(0 ${16 * (1 - p)})`}>
            <rect x="142" y={y} width="816" height="148" rx="14" fill={C.panel} stroke={C.line} />
            {tx(174, y + 54, m.label, 30, C.ink, 750)}
            {tx(174, y + 104, m.note, 24, C.dim, 600)}
            {tx(926, y + 92, m.val, 68, m.color, 850, 'end')}
          </g>
        );
      })}

      {tx(1080, 336, '年度自由现金流（FCF · 十亿美元）', 31, C.lime, 750)}
      {[0, 35, 70, 105].map((tick) => {
        const y = baseY - (tick / maxFcf) * maxH;
        return (
          <g key={tick}>
            <line x1="1126" y1={y} x2="1776" y2={y} stroke={C.line} strokeOpacity=".5" />
            {tx(1114, y + 7, String(tick), 22, C.dim, 600, 'end')}
          </g>
        );
      })}
      {bullProjections.annualFcfB.map((row, i) => {
        const p = ease(f, 40 + i * 36, 52);
        const h = (row.fcfB / maxFcf) * maxH * p;
        const x = 1178 + i * 204;
        const isLast = i === 2;
        return (
          <g key={row.year}>
            <rect x={x} y={baseY - h} width="132" height={h} rx="10" fill={isLast ? C.lime : C.sky} />
            <g opacity={ease(f, 68 + i * 36, 20)}>
              {tx(x + 66, baseY - h - 18, `$${row.fcfB.toFixed(1)}B`, 36, isLast ? C.lime : C.ink, 850, 'middle')}
            </g>
            {tx(x + 66, 876, row.year, 30, C.ink, 750, 'middle')}
          </g>
        );
      })}
    </BullShell>
  );
}

const renderers: Record<string, React.FC<{scene: BullSceneMeta; startSec: number}>> = {
  'bull-window': WindowScene,
  'bull-financials': FinancialsScene,
  'bull-demand': DemandScene,
  'bull-tech': TechScene,
  'bull-quotes': QuotesScene,
  'bull-valuation': ValuationScene,
};

export function NVDABullCase() {
  let cursor = bullIntroSeconds;
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={bullIntroSeconds * 30} name="00 Hobite Capital">
        <HobiteIntro series="NVDA  /  BUY THESIS" duration={bullTotalSeconds} />
      </Sequence>
      {bullScenes.map((scene) => {
        const startSec = cursor;
        cursor += scene.seconds;
        const View = renderers[scene.id];
        return (
          <Sequence key={scene.id} name={scene.title} from={startSec * 30} durationInFrames={scene.seconds * 30}>
            <View scene={scene} startSec={startSec} />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
}
