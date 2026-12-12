import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {HobiteIntro} from './EP003Chinese.tsx';
import {
  bumperSeconds,
  chapter01Beats,
  chapter01Timeline,
  chapter02Beats,
  ch01To02TotalSeconds,
  ch01WithIntroSeconds,
  chapter02Seconds,
  coldOpenSeconds,
  dcShareHistory,
  longformIntroSeconds,
  priceWindow,
  q3Fy27,
  q3Fy27Derived,
  quarterlyTrend,
  rdHistory,
  shareCountTrend,
  validateLongformBeats,
  windowReturnPct,
  type LongformBeat,
} from './nvdaLongformData.ts';

const C = {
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

const toB = (millions: number) => (millions / 1000).toFixed(1);

function ease(frame: number, delay = 0, duration = 30) {
  return interpolate(frame, [delay, delay + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
}

function tx(x: number, y: number, text: string, size = 32, fill = C.dim, weight = 600, anchor: 'start' | 'middle' | 'end' = 'start') {
  return (
    <text x={x} y={y} fill={fill} fontSize={size} fontWeight={weight} textAnchor={anchor}>
      {text}
    </text>
  );
}

// Reusable 2-second documentary Chapter Bumper for visual breathing room
export function ChapterBumper({
  num,
  title,
  question,
  startSec,
  totalSec,
}: {
  num: string;
  title: string;
  question: string;
  startSec: number;
  totalSec: number;
}) {
  const f = useCurrentFrame();
  const p = ease(f, 0, 20);
  const lineW = 1480 * ease(f, 6, 32);
  const progress = Math.min(1, (startSec + f / 30) / totalSec);

  return (
    <AbsoluteFill style={{background: '#08141f', fontFamily: 'Microsoft YaHei UI, Microsoft YaHei, Arial, sans-serif'}}>
      <svg viewBox="0 0 1920 1080" width="1920" height="1080">
        <defs>
          <radialGradient id="bumper-bg" cx="50%" cy="45%" r="75%">
            <stop stopColor="#1b3f59" />
            <stop offset="1" stopColor="#07111b" />
          </radialGradient>
          <pattern id="bumper-grid" width="56" height="56" patternUnits="userSpaceOnUse">
            <path d="M56 0H0V56" fill="none" stroke={C.sky} strokeOpacity=".08" />
          </pattern>
        </defs>
        <rect width="1920" height="1080" fill="url(#bumper-bg)" />
        <rect width="1920" height="1080" fill="url(#bumper-grid)" />

        {/* Giant watermark chapter index */}
        <text x="1680" y="760" fontSize="420" fontWeight="900" fill={C.sky} fillOpacity={0.07 * p} textAnchor="end">
          {num}
        </text>

        <g opacity={p} transform={`translate(0 ${22 * (1 - p)})`}>
          <rect x="220" y="348" width="160" height="48" rx="10" fill={C.panel} stroke={C.lime} strokeWidth="2" />
          {tx(300, 381, `CHAPTER ${num}`, 22, C.lime, 850, 'middle')}
          {tx(220, 526, title, 104, C.ink, 900)}
          <rect x="220" y="576" width={lineW} height="5" rx="2.5" fill={C.lime} />
          {tx(220, 656, question, 38, C.sky, 700)}
        </g>

        {tx(1820, 1025, 'hobite', 35, C.ink, 800, 'end')}
        <rect x="0" y="1073" width={1920 * progress} height="7" fill={C.lime} />
      </svg>
    </AbsoluteFill>
  );
}

// 14-second Cold Open Hook before HobiteIntro
export function ColdOpenHook({totalSec}: {totalSec: number}) {
  const f = useCurrentFrame();
  const zoom = interpolate(f, [0, 420], [1.0, 1.07], {extrapolateRight: 'clamp'});
  const progress = Math.min(1, f / 30 / totalSec);

  const cards = [
    {
      tag: '基本面爆发 · S02',
      big: '$115.8B',
      sub: 'FY27 Q3 单季营收 · 同比 +103%',
      col: C.lime,
      delay: 10,
    },
    {
      tag: '估值跌至冰点 · S49',
      big: '8.4× PE',
      sub: 'FY28E 共识市盈率 · 隐含 PEG ≈ 0.11',
      col: C.sky,
      delay: 42,
    },
    {
      tag: '股价与治理风暴 · S04/S39',
      big: '−39.7%',
      sub: '90 天深跌 · CEO 11 天复任 · 10-Q 延期',
      col: C.red,
      delay: 76,
    },
  ];

  return (
    <AbsoluteFill style={{background: '#08141f', fontFamily: 'Microsoft YaHei UI, Microsoft YaHei, Arial, sans-serif'}}>
      {/* Subtle darkened TradingView chart backdrop */}
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden', opacity: 0.22}}>
        <Img
          src={staticFile('NvdaBull/NVDA_2026-11-20_10-52-32.png')}
          style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${zoom})`}}
        />
      </div>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at 50% 35%, rgba(16,44,66,0.72) 0%, rgba(8,20,31,0.95) 78%)',
        }}
      />

      <svg viewBox="0 0 1920 1080" width="1920" height="1080" style={{position: 'relative'}}>
        <rect x="100" y="78" width="38" height="7" fill={C.lime} />
        {tx(158, 95, 'NVDA  /  DEEP RESEARCH 2026', 30, C.ink, 800)}
        <g opacity={ease(f, 0, 22)}>
          {tx(100, 212, '英伟达的护城河到底有多深？', 86, C.ink, 900)}
        </g>

        {cards.map((c, i) => {
          const x = 100 + i * 586;
          const p = ease(f, c.delay, 30);
          return (
            <g key={c.tag} opacity={p} transform={`translate(0 ${26 * (1 - p)})`}>
              <rect x={x} y="290" width="548" height="390" rx="18" fill="#0d2234e8" stroke={c.col} strokeWidth="2.5" />
              <rect x={x} y="290" width="548" height="9" rx="4" fill={c.col} />
              {tx(x + 36, 358, c.tag, 27, c.col, 800)}
              {tx(x + 36, 516, c.big, 102, C.ink, 900)}
              <line x1={x + 36} y1="566" x2={x + 512} y2="566" stroke={C.line} />
              {tx(x + 36, 626, c.sub, 26, C.dim, 700)}
            </g>
          );
        })}

        <g opacity={ease(f, 128, 32)} transform={`translate(0 ${16 * (1 - ease(f, 128, 32))})`}>
          <rect x="100" y="742" width="1720" height="164" rx="18" fill="#13334be8" stroke={C.lime} strokeWidth="2.5" />
          {tx(960, 814, '核心悬念：这是 AI 周期见顶的前兆，还是十年一遇的错杀黄金坑？', 40, C.lime, 850, 'middle')}
          {tx(960, 870, '全栈架构 · 六层护城河 · 四巨头 CapEx · S11 财报排雷 · 三情景估值', 26, C.ink, 650, 'middle')}
        </g>

        <line x1="100" y1="974" x2="1820" y2="974" stroke={C.line} strokeWidth="2" />
        {tx(100, 1025, 'S02 / S04 / S39 / S40 / S49 · 数据截至 2026.12.05 · 非投资建议', 24, C.dim, 600)}
        {tx(1820, 1025, 'hobite', 35, C.ink, 800, 'end')}
        <rect x="0" y="1073" width={1920 * progress} height="7" fill={C.lime} />
      </svg>
    </AbsoluteFill>
  );
}

export function BlueprintShell({
  beat,
  startSec,
  totalSec,
  children,
}: {
  beat: LongformBeat;
  startSec: number;
  totalSec: number;
  children: React.ReactNode;
}) {
  const frame = useCurrentFrame();
  const titleIn = ease(frame, 0, 22);
  const progress = Math.min(1, (startSec + frame / 30) / totalSec);

  return (
    <AbsoluteFill style={{background: '#08141f', fontFamily: 'Microsoft YaHei UI, Microsoft YaHei, Arial, sans-serif'}}>
      <svg viewBox="0 0 1920 1080" width="1920" height="1080">
        <defs>
          <radialGradient id="lf-bg" cx="79%" cy="22%" r="84%">
            <stop stopColor="#1a3b53" />
            <stop offset="1" stopColor="#08141f" />
          </radialGradient>
          <pattern id="lf-grid" width="56" height="56" patternUnits="userSpaceOnUse">
            <path d="M56 0H0V56" fill="none" stroke={C.sky} strokeOpacity=".08" />
          </pattern>
        </defs>
        <rect width="1920" height="1080" fill="url(#lf-bg)" />
        <rect width="1920" height="1080" fill="url(#lf-grid)" />
        <rect x="100" y="80" width="38" height="7" fill={C.lime} />
        {tx(158, 97, beat.chapter, 31, C.ink, 700)}
        <g opacity={titleIn} transform={`translate(0 ${18 * (1 - titleIn)})`}>
          {tx(100, 226, beat.title, 82, C.ink, 850)}
        </g>
        {children}
        <line x1="100" y1="974" x2="1820" y2="974" stroke={C.line} strokeWidth="2" />
        {tx(100, 1025, beat.sources, 25, C.dim, 600)}
        {tx(1820, 1025, 'hobite', 35, C.ink, 800, 'end')}
        <rect x="0" y="1073" width={1920 * progress} height="7" fill={C.lime} />
      </svg>
    </AbsoluteFill>
  );
}

export function Ch01PriceBeat() {
  const f = useCurrentFrame();
  const dropPathP = ease(f, 16, 56);
  const recentP = ease(f, 95, 45);
  const capP = ease(f, 165, 36);

  const x1 = 185;
  const y1 = 448;
  const x2 = 975;
  const y2 = 720;

  const zoomPts = [
    {x: 1210, y: 472, ...priceWindow.recentCloses[0]},
    {x: 1470, y: 468, ...priceWindow.recentCloses[1]},
    {x: 1715, y: 695, ...priceWindow.recentCloses[2]},
  ];

  return (
    <>
      <rect x="100" y="294" width="1010" height="624" rx="16" fill={C.panelDeep} stroke={C.line} strokeWidth="2" />
      <rect x="1146" y="294" width="674" height="624" rx="16" fill={C.panelDeep} stroke={C.line} strokeWidth="2" />

      {tx(144, 354, '2026.09.04 → 12.04 · 两个收盘点', 32, C.sky, 700)}
      {[448, 584, 720].map((y) => (
        <line key={y} x1="144" y1={y} x2="1066" y2={y} stroke={C.line} strokeOpacity=".55" strokeDasharray="6 8" />
      ))}

      <path
        d={`M${x1} ${y1} L${x2} ${y2}`}
        pathLength={1}
        stroke={C.red}
        strokeWidth="9"
        strokeDasharray="1"
        strokeDashoffset={1 - dropPathP}
        strokeLinecap="round"
        fill="none"
      />
      <circle cx={x1} cy={y1} r="12" fill={C.sky} opacity={ease(f, 8, 18)} />
      <circle cx={x2} cy={y2} r="12" fill={C.red} opacity={ease(f, 64, 18)} />

      <g opacity={ease(f, 10, 20)}>
        {tx(148, 418, `$${priceWindow.startClose.toFixed(2)}`, 54, C.ink, 800)}
        {tx(148, 868, priceWindow.startDate, 30, C.dim)}
      </g>
      <g opacity={ease(f, 68, 22)}>
        {tx(808, 782, `$${priceWindow.endClose.toFixed(2)}`, 58, C.red, 850)}
        {tx(925, 868, priceWindow.endDate, 30, C.dim)}
      </g>
      <g opacity={ease(f, 76, 28)} transform={`translate(0 ${16 * (1 - ease(f, 76, 28))})`}>
        {tx(740, 446, `${windowReturnPct.toFixed(2)}%`, 86, C.red, 850, 'middle')}
        {tx(740, 492, '区间价格回报 · 不含股息', 27, C.dim, 600, 'middle')}
      </g>

      {tx(1190, 354, '12 月初收盘骤降 · 局部放大', 31, C.sky, 700)}
      <path
        d={`M${zoomPts[0].x} ${zoomPts[0].y} L${zoomPts[1].x} ${zoomPts[1].y}`}
        pathLength={1}
        stroke={C.sky}
        strokeWidth="7"
        strokeDasharray="1"
        strokeDashoffset={1 - recentP}
        fill="none"
      />
      <path
        d={`M${zoomPts[1].x} ${zoomPts[1].y} L${zoomPts[2].x} ${zoomPts[2].y}`}
        pathLength={1}
        stroke={C.red}
        strokeWidth="8"
        strokeDasharray="1"
        strokeDashoffset={1 - ease(f, 132, 34)}
        fill="none"
      />
      {zoomPts.map((pt, i) => (
        <g key={pt.date} opacity={ease(f, 95 + i * 26, 20)}>
          <circle cx={pt.x} cy={pt.y} r="10" fill={i === 2 ? C.red : C.sky} />
          {tx(i === 2 ? pt.x - 24 : pt.x, i === 2 ? pt.y + 12 : pt.y - 24, `$${pt.close.toFixed(2)}`, 34, i === 2 ? C.red : C.ink, 800, i === 2 ? 'end' : 'middle')}
          {tx(pt.x, 764, pt.date, 28, C.dim, 600, 'middle')}
        </g>
      ))}
      <g opacity={capP} transform={`translate(0 ${14 * (1 - capP)})`}>
        <rect x="1188" y="794" width="590" height="92" rx="12" fill={C.panel} stroke={C.lime} strokeWidth="2" />
        {tx(1216, 851, `12.04 单日 ${priceWindow.dailyDropPct}%  ·  市值约 $${priceWindow.marketCapTrillion.toFixed(2)}T`, 30, C.lime, 750)}
      </g>
    </>
  );
}

export function Ch01EarningsBeat() {
  const f = useCurrentFrame();
  const maxRev = 140000;
  const baseY = 824;
  const maxH = 380;

  return (
    <>
      <rect x="100" y="294" width="1100" height="624" rx="16" fill={C.panelDeep} stroke={C.line} strokeWidth="2" />
      <rect x="1236" y="294" width="584" height="624" rx="16" fill={C.panelDeep} stroke={C.line} strokeWidth="2" />

      {tx(144, 354, '连续 5 季实际营收 + Q4 管理层指引 · 十亿美元', 31, C.sky, 700)}
      {[0, 35, 70, 105, 140].map((tick) => {
        const y = baseY - (tick * 1000 / maxRev) * maxH;
        return (
          <g key={tick}>
            <line x1="156" y1={y} x2="1158" y2={y} stroke={C.line} strokeOpacity=".55" />
            {tx(144, y + 8, String(tick), 23, C.dim, 600, 'end')}
          </g>
        );
      })}

      {quarterlyTrend.map((q, i) => {
        const p = ease(f, 10 + i * 20, 44);
        const h = (q.revenueM / maxRev) * maxH * p;
        const x = 184 + i * 162;
        const isActualLatest = q.period === '27-Q3';
        return (
          <g key={q.period}>
            <rect
              x={x}
              y={baseY - h}
              width="112"
              height={h}
              rx="10"
              fill={q.isGuidance ? '#1b3d4a' : isActualLatest ? C.lime : C.sky}
              fillOpacity={q.isGuidance ? 0.9 : isActualLatest ? 0.95 : 0.78}
              stroke={q.isGuidance ? C.lime : 'none'}
              strokeWidth={q.isGuidance ? 3 : 0}
              strokeDasharray={q.isGuidance ? '8 6' : undefined}
            />
            <g opacity={ease(f, 32 + i * 20, 20)}>
              {tx(x + 56, baseY - h - 16, toB(q.revenueM), isActualLatest || q.isGuidance ? 34 : 30, q.isGuidance || isActualLatest ? C.lime : C.ink, 850, 'middle')}
            </g>
            {tx(x + 56, 874, q.isGuidance ? '27-Q4 指引' : q.period, 24, isActualLatest || q.isGuidance ? C.ink : C.dim, isActualLatest || q.isGuidance ? 750 : 600, 'middle')}
          </g>
        );
      })}

      <g opacity={ease(f, 128, 28)} transform={`translate(0 ${18 * (1 - ease(f, 128, 28))})`}>
        {tx(1284, 366, 'FY2027 Q3 单季营收', 33, C.sky, 700)}
        {tx(1284, 490, `$${toB(q3Fy27.revenueM)}B`, 108, C.ink, 850)}
        {tx(1284, 610, `+${q3Fy27Derived.revenueYoYPct.toFixed(1)}%`, 90, C.lime, 850)}
        {tx(1284, 666, 'FY27 Q4 指引 $130B ± 3%（含额外一周）', 25, C.sky, 700)}
      </g>

      <g opacity={ease(f, 190, 30)}>
        <rect x="1280" y="742" width="496" height="132" rx="12" fill={C.panel} stroke={C.red} strokeWidth="2" />
        {tx(1308, 796, '口径提示', 29, C.red, 750)}
        {tx(1308, 842, '8-K 未审计公告，正式 10-Q 待披露', 24, C.ink, 600)}
      </g>
    </>
  );
}

export function Ch01EventsBeat() {
  const f = useCurrentFrame();
  const railP = ease(f, 10, 72);

  return (
    <>
      <line x1="156" y1="300" x2="156" y2={300 + 570 * railP} stroke={C.sky} strokeWidth="4" />
      {chapter01Timeline.map((item, i) => {
        const y = 286 + i * 102;
        const p = ease(f, 16 + i * 36, 28);
        const accent = item.tone === 'red' ? C.red : C.sky;
        return (
          <g key={item.title} opacity={p} transform={`translate(${24 * (1 - p)} 0)`}>
            <circle cx="156" cy={y + 42} r="11" fill={accent} />
            <line x1="167" y1={y + 42} x2="216" y2={y + 42} stroke={accent} strokeWidth="3" />
            <rect
              x="216"
              y={y}
              width="1604"
              height="86"
              rx="12"
              fill={item.tone === 'red' ? '#241a29' : C.panel}
              stroke={accent}
              strokeWidth="2"
            />
            {tx(248, y + 54, item.dateTag, 26, accent, 800)}
            {tx(458, y + 54, item.title, 30, C.ink, 800)}
            {tx(924, y + 54, item.detail, 26, C.dim, 600)}
            {tx(1790, y + 54, item.source, 25, accent, 750, 'end')}
          </g>
        );
      })}
      <g opacity={ease(f, 255, 28)}>
        <rect x="216" y="902" width="1604" height="46" rx="10" fill={C.panelDeep} stroke={C.line} />
        {tx(1018, 933, '研究纪律：严格区分事件发生/生效日与公告披露日，不把多项事件简单归结为单一跌因', 25, C.lime, 650, 'middle')}
      </g>
    </>
  );
}

export function Ch02AreaBeat() {
  const f = useCurrentFrame();
  const totalW = 1720;
  const dcW = totalW * (q3Fy27Derived.dataCenterSharePct / 100);
  const otherW = totalW - dcW;
  const pDc = ease(f, 16, 62);
  const pOther = ease(f, 84, 42);
  const pStats = ease(f, 140, 34);

  return (
    <>
      {tx(100, 314, `FY2027 Q3 总营收 $${toB(q3Fy27.revenueM)}B · 几何面积按收入比例切分`, 34, C.sky, 700)}

      <rect x="100" y="352" width={totalW} height="316" rx="16" fill={C.panelDeep} stroke={C.line} strokeWidth="2" />
      <rect x="100" y="352" width={dcW * pDc} height="316" rx="16" fill={C.sky} fillOpacity=".9" />
      <rect
        x={100 + dcW + 6}
        y="352"
        width={Math.max(0, (otherW - 6) * pOther)}
        height="316"
        rx="12"
        fill="#2e4d63"
        stroke={C.lime}
        strokeWidth="2"
      />

      <g opacity={ease(f, 52, 24)}>
        {tx(146, 444, '数据中心（Data Center）', 46, '#08141f', 850)}
        {tx(146, 562, `$${toB(q3Fy27.dataCenterM)}B`, 112, '#08141f', 850)}
        {tx(146, 628, `占公司总营收 ${q3Fy27Derived.dataCenterSharePct.toFixed(1)}%   ·   同比 +${q3Fy27Derived.dataCenterYoYPct.toFixed(0)}%`, 34, '#08141f', 750)}
      </g>

      <g opacity={ease(f, 108, 22)}>
        <line x1={100 + dcW + otherW / 2} y1="668" x2={100 + dcW + otherW / 2} y2="736" stroke={C.lime} strokeWidth="3" />
        <circle cx={100 + dcW + otherW / 2} cy="668" r="7" fill={C.lime} />
        {tx(1820, 778, `其余平台合集  约 $${toB(q3Fy27Derived.otherRevenueM)}B（${q3Fy27Derived.otherSharePct.toFixed(1)}%）`, 32, C.lime, 750, 'end')}
        {tx(1820, 818, '由总营收减去数据中心推算', 24, C.dim, 600, 'end')}
      </g>

      <g opacity={pStats} transform={`translate(0 ${14 * (1 - pStats)})`}>
        <rect x="100" y="732" width="1020" height="174" rx="14" fill={C.panel} stroke={C.line} strokeWidth="2" />
        {tx(138, 792, '同比扩张', 30, C.sky, 700)}
        {tx(138, 862, `FY26 Q3 $${toB(q3Fy27.priorYearDataCenterM)}B  →  FY27 Q3 $${toB(q3Fy27.dataCenterM)}B`, 44, C.ink, 800)}
      </g>
    </>
  );
}

export function Ch02MarginsBeat() {
  const f = useCurrentFrame();
  const rows = [
    {label: '总营收', valueM: q3Fy27.revenueM, pct: 100, color: C.sky},
    {label: 'GAAP 毛利', valueM: q3Fy27.grossProfitM, pct: q3Fy27Derived.grossMarginPct, color: C.sky},
    {label: 'GAAP 营业利润', valueM: q3Fy27.operatingIncomeM, pct: q3Fy27Derived.operatingMarginPct, color: C.lime},
    {label: 'GAAP 净利润', valueM: q3Fy27.netIncomeM, pct: q3Fy27Derived.netMarginPct, color: C.lime},
    {label: '自由现金流 FCF', valueM: q3Fy27.fcfM, pct: q3Fy27Derived.fcfMarginPct, color: '#53e1cb'},
  ];

  const barX = 430;
  const maxBarW = 1040;

  return (
    <>
      {tx(100, 314, 'FY2027 Q3 每 1 美元营收的盈利留存（十亿美元 / 占营收比例）', 32, C.sky, 700)}
      {rows.map((row, i) => {
        const y = 362 + i * 114;
        const p = ease(f, 12 + i * 32, 54);
        const w = (row.pct / 100) * maxBarW * p;
        return (
          <g key={row.label}>
            {tx(100, y + 54, row.label, 34, C.ink, 750)}
            <rect x={barX} y={y} width={maxBarW} height="76" rx="12" fill={C.panelDeep} stroke={C.line} />
            <rect x={barX} y={y} width={w} height="76" rx="12" fill={row.color} fillOpacity={i === 0 ? 0.55 : 0.9} />
            <g opacity={ease(f, 40 + i * 32, 22)}>
              {tx(barX + maxBarW + 30, y + 48, `$${toB(row.valueM)}B`, 42, C.ink, 850)}
              {tx(barX + maxBarW + 225, y + 48, `${row.pct.toFixed(1)}%`, 42, row.color, 850)}
            </g>
          </g>
        );
      })}
    </>
  );
}

export function Ch02ShareGapBeat() {
  const f = useCurrentFrame();
  const baseY = 826;
  const maxH = 380;

  return (
    <>
      <rect x="100" y="294" width="960" height="624" rx="16" fill={C.panelDeep} stroke={C.line} strokeWidth="2" />
      <rect x="1096" y="294" width="724" height="624" rx="16" fill={C.panelDeep} stroke={C.lime} strokeWidth="2" />

      {tx(144, 354, '数据中心占总营收比例跃迁', 32, C.sky, 700)}
      {[0, 50, 100].map((tick) => {
        const y = baseY - (tick / 100) * maxH;
        return (
          <g key={tick}>
            <line x1="202" y1={y} x2="1024" y2={y} stroke={C.line} strokeOpacity=".55" />
            {tx(188, y + 8, `${tick}%`, 23, C.dim, 600, 'end')}
          </g>
        );
      })}

      {dcShareHistory.map((row, i) => {
        const p = ease(f, 16 + i * 28, 48);
        const h = (row.sharePct / 100) * maxH * p;
        const x = 238 + i * 194;
        const isLast = i === dcShareHistory.length - 1;
        return (
          <g key={row.period}>
            <rect x={x} y={baseY - h} width="122" height={h} rx="10" fill={isLast ? C.lime : C.sky} />
            <g opacity={ease(f, 40 + i * 28, 22)}>
              {tx(x + 61, baseY - h - 16, `${row.sharePct.toFixed(1)}%`, 36, isLast ? C.lime : C.ink, 850, 'middle')}
            </g>
            {tx(x + 61, 876, row.period, 28, isLast ? C.ink : C.dim, 700, 'middle')}
          </g>
        );
      })}

      {tx(1142, 358, '数据中心内部增速分化（S03）', 34, C.lime, 800)}
      {[
        {label: 'AI Clouds / 工业与企业', value: '+195%', note: 'FY27 Q3 同比暴增，成为最快增长引擎'},
        {label: '大型云厂商 Hyperscale', value: '+71%', note: 'FY27 Q3 同比高增 · 供应承诺达 $390B'},
      ].map((metric, i) => {
        const y = 414 + i * 192;
        const p = ease(f, 110 + i * 48, 32);
        return (
          <g key={metric.label} opacity={p} transform={`translate(0 ${16 * (1 - p)})`}>
            <rect x="1142" y={y} width="632" height="156" rx="14" fill={C.panel} stroke={C.line} strokeWidth="2" />
            {tx(1174, y + 54, metric.label, 32, C.ink, 800)}
            {tx(1742, y + 58, metric.value, 44, C.lime, 850, 'end')}
            {tx(1174, y + 108, metric.note, 25, C.dim, 600)}
          </g>
        );
      })}

      <g opacity={ease(f, 215, 28)}>
        {tx(1142, 858, 'FY2027 Q3 单季自由现金流 $43.8B · 现金流与营收同步扩张', 24, C.sky, 700)}
      </g>
    </>
  );
}

// NEW 02D: $30B Annualized R&D Moat + Low SBC (1.8%) + Consistent Share Count Reduction
export function Ch02RdBuybackBeat() {
  const f = useCurrentFrame();
  const baseY = 824;
  const maxRd = 32;
  const maxH = 380;

  return (
    <>
      <rect x="100" y="294" width="900" height="624" rx="16" fill={C.panelDeep} stroke={C.line} strokeWidth="2" />
      <rect x="1036" y="294" width="784" height="624" rx="16" fill={C.panelDeep} stroke={C.lime} strokeWidth="2" />

      {tx(144, 354, '研发投入阶梯扩张 · 十亿美元', 31, C.sky, 750)}
      {[0, 10, 20, 30].map((tick) => {
        const y = baseY - (tick / maxRd) * maxH;
        return (
          <g key={tick}>
            <line x1="184" y1={y} x2="956" y2={y} stroke={C.line} strokeOpacity=".55" />
            {tx(170, y + 8, String(tick), 23, C.dim, 600, 'end')}
          </g>
        );
      })}

      {rdHistory.map((row, i) => {
        const p = ease(f, 14 + i * 24, 46);
        const h = (row.rdB / maxRd) * maxH * p;
        const x = 220 + i * 184;
        return (
          <g key={row.period}>
            <rect
              x={x}
              y={baseY - h}
              width="120"
              height={h}
              rx="10"
              fill={row.isRunRate ? C.lime : C.sky}
              stroke={row.isRunRate ? C.lime : 'none'}
            />
            <g opacity={ease(f, 38 + i * 24, 20)}>
              {tx(x + 60, baseY - h - 16, `$${row.rdB.toFixed(1)}B`, 30, row.isRunRate ? C.lime : C.ink, 850, 'middle')}
            </g>
            {tx(x + 60, 874, row.period, 23, row.isRunRate ? C.ink : C.dim, 700, 'middle')}
          </g>
        );
      })}

      {/* Right: Low SBC + Shrinking Diluted Share Count */}
      {tx(1080, 354, '股东回报质量：低稀释 + 持续回购缩股', 31, C.lime, 800)}

      <g opacity={ease(f, 36, 30)}>
        <rect x="1080" y="388" width="696" height="148" rx="14" fill={C.panel} stroke={C.teal} strokeWidth="2" />
        {tx(1114, 438, 'FY27 Q3 股权激励（SBC）占比', 25, C.ink, 750)}
        {tx(1114, 496, `单季 SBC $${toB(q3Fy27.sbcM)}B  ÷  营收 $${toB(q3Fy27.revenueM)}B`, 22, C.dim, 600)}
        {tx(1744, 488, `仅 ${q3Fy27Derived.sbcPctRevenue.toFixed(1)}%`, 48, C.teal, 850, 'end')}
      </g>

      {tx(1080, 594, '拆股调整后稀释总股本持续下降（十亿股）', 26, C.sky, 750)}
      {shareCountTrend.map((s, i) => {
        const y = 626 + i * 66;
        const p = ease(f, 90 + i * 24, 38);
        const w = ((s.sharesB - 23.0) / 2.6) * 430 * p;
        const isLatest = i === shareCountTrend.length - 1;
        return (
          <g key={s.period}>
            {tx(1080, y + 34, s.period, 25, isLatest ? C.lime : C.dim, 750)}
            <rect x="1192" y={y + 6} width={w} height="38" rx="8" fill={isLatest ? C.lime : C.sky} fillOpacity={isLatest ? 0.95 : 0.65} />
            <g opacity={ease(f, 114 + i * 24, 18)}>
              {tx(1192 + w + 16, y + 34, `${s.sharesB.toFixed(2)}B 股`, 26, isLatest ? C.lime : C.ink, 850)}
            </g>
          </g>
        );
      })}
    </>
  );
}

const beatRenderers: Record<string, React.FC> = {
  'ch01-price': Ch01PriceBeat,
  'ch01-earnings': Ch01EarningsBeat,
  'ch01-events': Ch01EventsBeat,
  'ch02-area': Ch02AreaBeat,
  'ch02-margins': Ch02MarginsBeat,
  'ch02-share-gap': Ch02ShareGapBeat,
  'ch02-rd-buyback': Ch02RdBuybackBeat,
};

function renderBeatSequences(beats: readonly LongformBeat[], initialStartSec: number, totalSec: number) {
  validateLongformBeats(beats);
  let cursorSec = initialStartSec;
  return beats.map((beat) => {
    const startSec = cursorSec;
    cursorSec += beat.seconds;
    const BeatView = beatRenderers[beat.id];
    return (
      <Sequence key={beat.id} name={`${beat.chapter} · ${beat.title}`} from={startSec * 30} durationInFrames={beat.seconds * 30}>
        <BlueprintShell beat={beat} startSec={startSec} totalSec={totalSec}>
          <BeatView />
        </BlueprintShell>
      </Sequence>
    );
  });
}

export function NVDAStudyCh01() {
  const introStart = coldOpenSeconds;
  const bumper01Start = coldOpenSeconds + longformIntroSeconds;
  const ch01Start = bumper01Start + bumperSeconds;
  const ch01BodySec = chapter01Beats.reduce((s, b) => s + b.seconds, 0);

  return (
    <AbsoluteFill>
      <Sequence durationInFrames={(coldOpenSeconds + longformIntroSeconds) * 30} name="Audio · Ch00">
        <Audio src={staticFile('NvNarrativeCH_mastered/ch00.wav')} />
      </Sequence>
      <Sequence durationInFrames={coldOpenSeconds * 30} name="00A 悬念开场 · Cold Open">
        <ColdOpenHook totalSec={ch01WithIntroSeconds} />
      </Sequence>
      <Sequence from={introStart * 30} durationInFrames={longformIntroSeconds * 30} name="00B 品牌片头 · Hobite Capital">
        <HobiteIntro series="NVDA  /  长期投资研究" duration={ch01WithIntroSeconds} />
      </Sequence>
      <Sequence from={bumper01Start * 30} durationInFrames={bumperSeconds * 30} name="Chapter 01 Bumper">
        <ChapterBumper
          num="01"
          title="近期暴跌与财报背离"
          question="单季营收翻倍至 $115.8B，为什么股价却在 90 天内回撤近 40%？"
          startSec={bumper01Start}
          totalSec={ch01WithIntroSeconds}
        />
      </Sequence>
      <Sequence from={ch01Start * 30} durationInFrames={ch01BodySec * 30} name="Audio · Ch01">
        <Audio src={staticFile('NvNarrativeCH_mastered/ch01.wav')} />
      </Sequence>
      {renderBeatSequences(chapter01Beats, ch01Start, ch01WithIntroSeconds)}
    </AbsoluteFill>
  );
}

export function NVDAStudyCh02() {
  const ch02BodySec = chapter02Beats.reduce((s, b) => s + b.seconds, 0);
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={bumperSeconds * 30} name="Chapter 02 Bumper">
        <ChapterBumper
          num="02"
          title="AI 时代的绝对龙头地位"
          question="92.9% 数据中心占比、74.8% 毛利率与年化 $30B 研发构筑了怎样的壁垒？"
          startSec={0}
          totalSec={chapter02Seconds}
        />
      </Sequence>
      <Sequence from={bumperSeconds * 30} durationInFrames={ch02BodySec * 30} name="Audio · Ch02">
        <Audio src={staticFile('NvNarrativeCH_mastered/ch02.wav')} />
      </Sequence>
      {renderBeatSequences(chapter02Beats, bumperSeconds, chapter02Seconds)}
    </AbsoluteFill>
  );
}

export function NVDAStudyCh01To02() {
  const introStart = coldOpenSeconds;
  const bumper01Start = introStart + longformIntroSeconds;
  const ch01Start = bumper01Start + bumperSeconds;
  const ch01BodySec = chapter01Beats.reduce((s, b) => s + b.seconds, 0);
  const bumper02Start = ch01WithIntroSeconds;
  const ch02Start = bumper02Start + bumperSeconds;
  const ch02BodySec = chapter02Beats.reduce((s, b) => s + b.seconds, 0);

  return (
    <AbsoluteFill>
      <Sequence durationInFrames={(coldOpenSeconds + longformIntroSeconds) * 30} name="Audio · Ch00">
        <Audio src={staticFile('NvNarrativeCH_mastered/ch00.wav')} />
      </Sequence>
      <Sequence durationInFrames={coldOpenSeconds * 30} name="00A 悬念开场 · Cold Open">
        <ColdOpenHook totalSec={ch01To02TotalSeconds} />
      </Sequence>
      <Sequence from={introStart * 30} durationInFrames={longformIntroSeconds * 30} name="00B 品牌片头 · Hobite Capital">
        <HobiteIntro series="NVDA  /  长期投资研究" duration={ch01To02TotalSeconds} />
      </Sequence>
      <Sequence from={bumper01Start * 30} durationInFrames={bumperSeconds * 30} name="Chapter 01 Bumper">
        <ChapterBumper
          num="01"
          title="近期暴跌与财报背离"
          question="单季营收翻倍至 $115.8B，为什么股价却在 90 天内回撤近 40%？"
          startSec={bumper01Start}
          totalSec={ch01To02TotalSeconds}
        />
      </Sequence>
      <Sequence from={ch01Start * 30} durationInFrames={ch01BodySec * 30} name="Audio · Ch01">
        <Audio src={staticFile('NvNarrativeCH_mastered/ch01.wav')} />
      </Sequence>
      {renderBeatSequences(chapter01Beats, ch01Start, ch01To02TotalSeconds)}
      <Sequence from={bumper02Start * 30} durationInFrames={bumperSeconds * 30} name="Chapter 02 Bumper">
        <ChapterBumper
          num="02"
          title="AI 时代的绝对龙头地位"
          question="92.9% 数据中心占比、74.8% 毛利率与年化 $30B 研发构筑了怎样的壁垒？"
          startSec={bumper02Start}
          totalSec={ch01To02TotalSeconds}
        />
      </Sequence>
      <Sequence from={ch02Start * 30} durationInFrames={ch02BodySec * 30} name="Audio · Ch02">
        <Audio src={staticFile('NvNarrativeCH_mastered/ch02.wav')} />
      </Sequence>
      {renderBeatSequences(chapter02Beats, ch02Start, ch01To02TotalSeconds)}
    </AbsoluteFill>
  );
}
