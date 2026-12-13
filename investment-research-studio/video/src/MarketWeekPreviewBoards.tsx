import React from 'react';
import {AbsoluteFill, Img, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {HobiteShell} from './components/HobiteShell.tsx';
import {
  closes,
  images,
  lending,
  mwBoardCount,
  mwBoardSeconds,
  mwTotalSeconds,
  total,
} from './marketWeekData.ts';

const C = {
  panel: '#10283c',
  panelDeep: '#0b1d2c',
  ink: '#eef4f8',
  dim: '#a9bfd0',
  sky: '#67c8ff',
  teal: '#53e1cb',
  lime: '#c5f267',
  red: '#ff7f90',
  amber: '#ffca64',
  line: '#2e4e66',
};

const dates = ['12/04', '12/07', '12/08', '12/09', '12/10', '12/11'] as const;

function tx(
  x: number,
  y: number,
  text: string,
  size = 28,
  fill = C.ink,
  weight = 800,
  anchor: 'start' | 'middle' | 'end' = 'start',
) {
  return (
    <text x={x} y={y} fontSize={size} fill={fill} fontWeight={weight} textAnchor={anchor}>
      {text}
    </text>
  );
}

function PhotoFrame({
  src,
  objectPosition = '50% 50%',
  highlightTop,
  highlightHeight,
}: {
  src: string;
  objectPosition?: string;
  highlightTop?: number;
  highlightHeight?: number;
}) {
  const f = useCurrentFrame();
  const zoom = interpolate(f, [0, 180], [1.0, 1.05], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <Img
        src={staticFile(src)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition,
          transform: `scale(${zoom})`,
        }}
      />
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(90deg, rgba(8,20,31,0.92) 0%, rgba(8,20,31,0.72) 40%, rgba(8,20,31,0.18) 100%), linear-gradient(0deg, rgba(8,20,31,0.88) 0%, transparent 26%)',
        }}
      />
      {highlightTop !== undefined && highlightHeight !== undefined && (
        <div
          style={{
            position: 'absolute',
            left: '52%',
            right: '6%',
            top: highlightTop,
            height: highlightHeight,
            border: `5px solid ${C.red}`,
            borderRadius: 12,
            background: 'rgba(255, 127, 144, 0.14)',
          }}
        />
      )}
    </AbsoluteFill>
  );
}

function LineChartPanel({
  values,
  color,
  unit = '$',
}: {
  values: readonly number[];
  color: string;
  unit?: string;
}) {
  const f = useCurrentFrame();
  const reveal = interpolate(f, [0, 36], [0, 1], {extrapolateRight: 'clamp'});
  const min = Math.min(...values);
  const max = Math.max(...values);
  const pad = Math.max(0.01, (max - min) * 0.22);
  const lo = min - pad;
  const hi = max + pad;
  const pts = values.map((v, i) => {
    const x = 180 + i * 310;
    const y = 780 - ((v - lo) / (hi - lo)) * 430;
    return [x, y, v] as const;
  });
  const d = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x} ${y.toFixed(1)}`).join(' ');

  return (
    <g>
      <rect x="96" y="210" width="1728" height="690" rx="20" fill={C.panelDeep} stroke={C.line} strokeWidth="2" />
      <path d={d} fill="none" stroke={color} strokeWidth="8" pathLength="100" strokeDasharray={`${100 * reveal} 100`} />
      {pts.map(([x, y, v], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={i === 5 ? 14 : 9} fill={i === 5 ? color : C.ink} />
          {tx(x, y - 26, unit === '%' ? `${v.toFixed(3)}%` : `$${v.toFixed(2)}`, 32, i === 5 ? color : C.ink, 850, 'middle')}
          {tx(x, 852, dates[i], 28, C.dim, 700, 'middle')}
        </g>
      ))}
    </g>
  );
}

function S01KRE({startSec}: {startSec: number}) {
  return (
    <HobiteShell tag="MARKET WEEK  /  01" title="KRE 地区银行 ETF：12-10 至 12-11 下跌 1.90%" source="Yahoo Finance · 12-11 收盘" startSec={startSec} totalSec={mwTotalSeconds} compact>
      <rect x="96" y="210" width="660" height="690" rx="20" fill={C.panel} stroke={C.red} strokeWidth="3" />
      {tx(144, 340, 'KRE', 48, C.dim, 800)}
      {tx(144, 510, '−1.90%', 124, C.red, 900)}
      {tx(144, 640, '$63.75 → $62.54', 46, C.ink, 800)}
      <rect x="792" y="210" width="1032" height="690" rx="20" fill={C.panelDeep} stroke={C.line} strokeWidth="2" />
      {tx(844, 290, '12/04 → 12/11 连续收盘', 28, C.dim, 700)}
      {closes.KRE.map((v, i) => {
        const x = 864 + i * 158;
        const h = ((v - 60) / 8) * 440;
        return (
          <g key={i}>
            <rect x={x} y={790 - h} width="100" height={h} rx="8" fill={i === 5 ? C.red : C.sky} />
            {tx(x + 50, 770 - h, v.toFixed(2), 26, C.ink, 800, 'middle')}
            {tx(x + 50, 845, dates[i], 24, C.dim, 700, 'middle')}
          </g>
        );
      })}
    </HobiteShell>
  );
}

function S02SOXX({startSec}: {startSec: number}) {
  return (
    <HobiteShell tag="MARKET WEEK  /  02" title="SOXX 半导体 ETF：12-10 至 12-11 上涨 3.89%" source="Yahoo Finance · 12-11 收盘" startSec={startSec} totalSec={mwTotalSeconds} compact>
      <rect x="96" y="210" width="660" height="690" rx="20" fill={C.panel} stroke={C.lime} strokeWidth="3" />
      {tx(144, 340, 'SOXX', 48, C.dim, 800)}
      {tx(144, 510, '+3.89%', 124, C.lime, 900)}
      {tx(144, 640, '$128.74 → $133.75', 46, C.ink, 800)}
      <rect x="792" y="210" width="1032" height="690" rx="20" fill={C.panelDeep} stroke={C.line} strokeWidth="2" />
      {tx(844, 290, '12/04 → 12/11 连续收盘', 28, C.dim, 700)}
      {closes.SOXX.map((v, i) => {
        const x = 864 + i * 158;
        const h = ((v - 124) / 16) * 440;
        return (
          <g key={i}>
            <rect x={x} y={790 - h} width="100" height={h} rx="8" fill={i === 5 ? C.lime : C.sky} />
            {tx(x + 50, 770 - h, v.toFixed(2), 26, C.ink, 800, 'middle')}
            {tx(x + 50, 845, dates[i], 24, C.dim, 700, 'middle')}
          </g>
        );
      })}
    </HobiteShell>
  );
}

function S03Etf1D({startSec}: {startSec: number}) {
  const rows = [
    {t: 'SOXX', chg: ((133.75 / 128.74 - 1) * 100), close: '$133.75', c: C.lime},
    {t: 'SPY', chg: ((705.29 / 703.50 - 1) * 100), close: '$705.29', c: C.sky},
    {t: 'IWM', chg: ((263.25 / 264.13 - 1) * 100), close: '$263.25', c: C.amber},
    {t: 'KRE', chg: ((62.54 / 63.75 - 1) * 100), close: '$62.54', c: C.red},
  ];
  return (
    <HobiteShell tag="MARKET WEEK  /  03" title="2026-12-11 四只 ETF 单日涨跌幅" source="Yahoo Finance / StockAnalysis · 12-11 收盘对 12-10" startSec={startSec} totalSec={mwTotalSeconds} compact>
      {rows.map((r, i) => {
        const y = 216 + i * 176;
        const barW = Math.abs(r.chg) * 140;
        return (
          <g key={r.t}>
            <rect x="96" y={y} width="1728" height="148" rx="16" fill={C.panelDeep} stroke={r.c} strokeWidth="2" />
            {tx(148, y + 92, r.t, 48, C.ink, 900)}
            {tx(360, y + 92, r.close, 42, C.dim, 750)}
            <rect x="640" y={y + 40} width={barW} height="68" rx="10" fill={r.c} />
            {tx(1760, y + 94, `${r.chg >= 0 ? '+' : ''}${r.chg.toFixed(2)}%`, 54, r.c, 900, 'end')}
          </g>
        );
      })}
    </HobiteShell>
  );
}

function S04Fed882({startSec}: {startSec: number}) {
  return (
    <HobiteShell
      tag="MARKET WEEK  /  04"
      title="美联储风险资本终规第 882 页：潜在新增贷款上限 $1.17T"
      source="Federal Reserve Final Rule (2026-12-10) Page 882"
      startSec={startSec}
      totalSec={mwTotalSeconds}
      compact
      media={<PhotoFrame src={images.page} objectPosition="50% 42%" highlightTop={320} highlightHeight={140} />}
    >
      {tx(96, 480, 'UPPER-BOUND', 34, C.sky, 800)}
      {tx(96, 620, '$1.17T', 148, C.lime, 900)}
      {tx(96, 700, '占 2025-06-30 贷款与租赁余额 9%', 30, C.ink, 700)}
    </HobiteShell>
  );
}

function S05Fed880({startSec}: {startSec: number}) {
  return (
    <HobiteShell
      tag="MARKET WEEK  /  05"
      title="终规第 880 页前提：假设新增缓冲全部用于放贷"
      source="Federal Reserve Final Rule (2026-12-10) Page 880"
      startSec={startSec}
      totalSec={mwTotalSeconds}
      compact
      media={<PhotoFrame src={images.caveat} objectPosition="50% 35%" highlightTop={260} highlightHeight={150} />}
    >
      {tx(96, 510, '理论极值假设', 48, C.amber, 850)}
      {tx(96, 620, '未指定兑现年度', 68, C.ink, 900)}
    </HobiteShell>
  );
}

function S06HouseShare({startSec}: {startSec: number}) {
  return (
    <HobiteShell
      tag="MARKET WEEK  /  06"
      title="五类分项合计 $1,174B：住宅贷款 $654B，占比 55.7%"
      source="Federal Reserve Final Rule Page 879–882 · 背景图：Unsplash"
      startSec={startSec}
      totalSec={mwTotalSeconds}
      compact
      media={<PhotoFrame src={images.house} />}
    >
      {tx(96, 460, '住宅贷款占比', 40, C.sky, 800)}
      {tx(96, 620, '55.7%', 168, C.lime, 900)}
      {tx(96, 710, '$654B / $1,174B', 42, C.ink, 750)}
    </HobiteShell>
  );
}

function S07LendingCats({startSec}: {startSec: number}) {
  const colors = [C.sky, C.lime, C.teal, C.amber, C.dim];
  return (
    <HobiteShell tag="MARKET WEEK  /  07" title="五类贷款上限分布（十亿美元，合计 $1,174B）" source="Federal Reserve Final Rule Page 879–882" startSec={startSec} totalSec={mwTotalSeconds} compact>
      {lending.map(([name, val], i) => {
        const y = 216 + i * 144;
        const w = (val / 700) * 1120;
        const pct = ((val / total) * 100).toFixed(1);
        return (
          <g key={name}>
            {tx(110, y + 66, name, 40, C.ink, 800)}
            <rect x="340" y={y + 14} width={w} height="74" rx="10" fill={colors[i]} />
            {tx(366 + w, y + 66, `$${val}B (${pct}%)`, 38, colors[i], 850)}
          </g>
        );
      })}
    </HobiteShell>
  );
}

function S08Coffee({startSec}: {startSec: number}) {
  return (
    <HobiteShell
      tag="MARKET WEEK  /  08"
      title="企业贷款 $226B（占比 19.3%）涵盖全部行业"
      source="Federal Reserve Final Rule Page 881 · 实景图：Unsplash"
      startSec={startSec}
      totalSec={mwTotalSeconds}
      compact
      media={<PhotoFrame src={images.business} />}
    >
      {tx(96, 470, '企业贷款上限', 42, C.sky, 800)}
      {tx(96, 625, '$226B', 164, C.lime, 900)}
      {tx(96, 715, '占比 19.3%', 44, C.ink, 800)}
    </HobiteShell>
  );
}

function S09Example({startSec}: {startSec: number}) {
  return (
    <HobiteShell tag="MARKET WEEK  /  09" title="企业贷款示例：$100 贷款风险权重 100% → 95%" source="标准法资本示例：假设资本比率 10%" startSec={startSec} totalSec={mwTotalSeconds} compact>
      <rect x="96" y="250" width="520" height="580" rx="20" fill={C.panel} stroke={C.sky} strokeWidth="2.5" />
      {tx(356, 420, '原风险权重', 34, C.dim, 750, 'middle')}
      {tx(356, 560, '100%', 116, C.sky, 900, 'middle')}
      {tx(356, 680, 'RWA $100', 42, C.ink, 800, 'middle')}

      {tx(668, 550, '→', 88, C.lime, 900, 'middle')}

      <rect x="720" y="250" width="520" height="580" rx="20" fill={C.panel} stroke={C.lime} strokeWidth="2.5" />
      {tx(980, 420, '新风险权重', 34, C.dim, 750, 'middle')}
      {tx(980, 560, '95%', 116, C.lime, 900, 'middle')}
      {tx(980, 680, 'RWA $95', 42, C.ink, 800, 'middle')}

      <rect x="1292" y="250" width="532" height="580" rx="20" fill={C.panelDeep} stroke={C.amber} strokeWidth="2.5" />
      {tx(1558, 420, '10% 资本比下', 34, C.dim, 750, 'middle')}
      {tx(1558, 560, '−$0.50', 116, C.amber, 900, 'middle')}
      {tx(1558, 680, '每 $100 贷款少占资本', 32, C.ink, 750, 'middle')}
    </HobiteShell>
  );
}

function S10Timeline({startSec}: {startSec: number}) {
  const pts = [
    ['2026-03', '初始提案', C.dim],
    ['2026-12-10', '终规公布', C.sky],
    ['2028-01-01', '正式生效', C.lime],
    ['2028–2033', '过渡期实施', C.amber],
  ] as const;
  return (
    <HobiteShell tag="MARKET WEEK  /  10" title="资本新规时间轴：2026-12-10 公布，2028-01-01 生效" source="Federal Reserve Press Release (2026-12-10)" startSec={startSec} totalSec={mwTotalSeconds} compact>
      <line x1="160" y1="540" x2="1760" y2="540" stroke={C.line} strokeWidth="6" />
      {pts.map(([d, label, c], i) => {
        const cx = 260 + i * 465;
        return (
          <g key={d}>
            <circle cx={cx} cy="540" r="24" fill={c} stroke="#08141f" strokeWidth="6" />
            <rect x={cx - 180} y="270" width="360" height="200" rx="16" fill={C.panel} stroke={c} strokeWidth="2.5" />
            {tx(cx, 355, d, 38, c, 900, 'middle')}
            {tx(cx, 420, label, 34, C.ink, 800, 'middle')}
          </g>
        );
      })}
    </HobiteShell>
  );
}

function S11Rubin({startSec}: {startSec: number}) {
  return (
    <HobiteShell
      tag="MARKET WEEK  /  11"
      title="NVIDIA Vera Rubin 机柜平台产品图"
      source="NVIDIA Official Render (sourceMedia/NvdaTech)"
      startSec={startSec}
      totalSec={mwTotalSeconds}
      compact
      media={<PhotoFrame src={images.rack} />}
    >
      {tx(96, 490, 'AI 基础设施硬件端', 38, C.sky, 800)}
      {tx(96, 610, 'Rubin NVL72', 112, C.lime, 900)}
    </HobiteShell>
  );
}

function S12SoxxWeek({startSec}: {startSec: number}) {
  return (
    <HobiteShell tag="MARKET WEEK  /  12" title="SOXX 半导体 ETF 周走势（12-04 至 12-11）：−2.80%" source="Yahoo Finance · $137.60 → $133.75" startSec={startSec} totalSec={mwTotalSeconds} compact>
      <LineChartPanel values={closes.SOXX} color={C.lime} />
    </HobiteShell>
  );
}

function S13TnxWeek({startSec}: {startSec: number}) {
  return (
    <HobiteShell tag="MARKET WEEK  /  13" title="美国十年期国债收益率 ^TNX（12-04 至 12-11）：5.022% → 4.883%" source="Yahoo Finance ^TNX 历史序列" startSec={startSec} totalSec={mwTotalSeconds} compact>
      <LineChartPanel values={closes.TNX} color={C.amber} unit="%" />
    </HobiteShell>
  );
}

function S14Ppi({startSec}: {startSec: number}) {
  return (
    <HobiteShell tag="MARKET WEEK  /  14" title="下周关键通胀日程：美国 11 月 PPI（12 月 15 日公布）" source="BLS 2026 年 12 月发布日历" startSec={startSec} totalSec={mwTotalSeconds} compact>
      <rect x="96" y="240" width="840" height="620" rx="20" fill={C.panel} stroke={C.amber} strokeWidth="3" />
      {tx(516, 400, '美东时间 ET', 40, C.dim, 750, 'middle')}
      {tx(516, 560, '12/15 08:30', 110, C.amber, 900, 'middle')}
      {tx(516, 700, '美国 11 月 PPI', 44, C.ink, 800, 'middle')}

      <rect x="984" y="240" width="840" height="620" rx="20" fill={C.panelDeep} stroke={C.sky} strokeWidth="3" />
      {tx(1404, 400, '美西时间 PT', 40, C.dim, 750, 'middle')}
      {tx(1404, 560, '12/15 05:30', 110, C.sky, 900, 'middle')}
      {tx(1404, 700, '12/17 同时间：进出口价格', 38, C.ink, 750, 'middle')}
    </HobiteShell>
  );
}

function S15IwmSpy({startSec}: {startSec: number}) {
  const iwmPct = ((closes.IWM[5] / closes.IWM[0] - 1) * 100).toFixed(2);
  const spyPct = ((closes.SPY[5] / closes.SPY[0] - 1) * 100).toFixed(2);
  return (
    <HobiteShell tag="MARKET WEEK  /  15" title="IWM 与 SPY 12-04 至 12-11 周涨跌幅：−4.55% 与 −3.13%" source="Yahoo Finance · 12-04 对 12-11 收盘" startSec={startSec} totalSec={mwTotalSeconds} compact>
      <rect x="96" y="240" width="840" height="620" rx="20" fill={C.panel} stroke={C.red} strokeWidth="3" />
      {tx(516, 380, 'IWM · 罗素 2000 小盘', 40, C.dim, 800, 'middle')}
      {tx(516, 560, `${iwmPct}%`, 140, C.red, 900, 'middle')}
      {tx(516, 700, `$${closes.IWM[0].toFixed(2)} → $${closes.IWM[5].toFixed(2)}`, 40, C.ink, 750, 'middle')}

      <rect x="984" y="240" width="840" height="620" rx="20" fill={C.panelDeep} stroke={C.sky} strokeWidth="3" />
      {tx(1404, 380, 'SPY · 标普 500', 40, C.dim, 800, 'middle')}
      {tx(1404, 560, `${spyPct}%`, 140, C.sky, 900, 'middle')}
      {tx(1404, 700, `$${closes.SPY[0].toFixed(2)} → $${closes.SPY[5].toFixed(2)}`, 40, C.ink, 750, 'middle')}
    </HobiteShell>
  );
}

function S16NewYork({startSec}: {startSec: number}) {
  return (
    <HobiteShell
      tag="MARKET WEEK  /  16"
      title="观察周：2026 年 12 月 14 日至 12 月 18 日"
      source="hobite · 2026-12-11 收盘基线对比"
      startSec={startSec}
      totalSec={mwTotalSeconds}
      compact
      media={<PhotoFrame src={images.ny} />}
    >
      {tx(96, 480, '下周观察区间', 44, C.sky, 800)}
      {tx(96, 625, '12/14 – 12/18', 130, C.lime, 900)}
    </HobiteShell>
  );
}

const scenes = [
  S01KRE, S02SOXX, S03Etf1D, S04Fed882,
  S05Fed880, S06HouseShare, S07LendingCats, S08Coffee,
  S09Example, S10Timeline, S11Rubin, S12SoxxWeek,
  S13TnxWeek, S14Ppi, S15IwmSpy, S16NewYork,
];

export function MarketWeekPreviewBoards() {
  const dur = mwBoardSeconds * 30;
  return (
    <AbsoluteFill>
      {scenes.map((Scene, idx) => (
        <Sequence key={idx} from={idx * dur} durationInFrames={dur} name={`MW-${String(idx + 1).padStart(2, '0')}`}>
          <Scene startSec={idx * mwBoardSeconds} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
}
