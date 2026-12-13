import React from 'react';
import {AbsoluteFill, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {HobiteShell} from './components/HobiteShell.tsx';
import {
  tsmBaseBuyPrices,
  tsmCowosYieldIllustrative,
  tsmDieModelIllustrative,
  tsmMarketAnchor,
  tsmNodeMix3Q26,
  tsmPreviewBoardSeconds,
  tsmPreviewTotalSeconds,
  tsmRiskPaths,
  tsmSnapshot3Q26,
  tsmValuationCases,
  tsmWaterfall3Q26,
} from './tsmData.ts';

const C = {
  panel: '#10283c',
  panelDeep: '#0b1d2c',
  ink: '#eef4f8',
  dim: '#a9bfd0',
  sky: '#67c8ff', // 实绩
  teal: '#53e1cb', // 实绩辅色
  lime: '#c5f267', // 增量
  red: '#ff7f90', // 风险 / 损耗
  amber: '#ffca64',
  line: '#2e4e66',
};

function ease(f: number, delay = 0, dur = 26) {
  return interpolate(f, [delay, delay + dur], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
}

function tx(
  x: number,
  y: number,
  text: string,
  size = 26,
  fill = C.ink,
  weight = 700,
  anchor: 'start' | 'middle' | 'end' = 'start',
) {
  return (
    <text x={x} y={y} fontSize={size} fill={fill} fontWeight={weight} textAnchor={anchor}>
      {text}
    </text>
  );
}

/** 构图 01：3Q26 自由现金流四步瀑布图 */
function Board01CashWaterfall({startSec}: {startSec: number}) {
  const f = useCurrentFrame();
  const w = tsmWaterfall3Q26;
  const s = tsmSnapshot3Q26;
  const baseY = 825;
  const scale = 0.96; // 500 NT$B -> 480 px

  const hQ2 = w.q2FcfB * scale * ease(f, 4, 24);
  const hOcf = w.ocfDeltaB * scale * ease(f, 18, 24);
  const hCap = w.capexSavedB * scale * ease(f, 32, 24);
  const hQ3 = w.q3FcfB * scale * ease(f, 46, 26);

  const yQ2Top = baseY - w.q2FcfB * scale;
  const yOcfTop = yQ2Top - w.ocfDeltaB * scale;
  const yCapTop = yOcfTop - w.capexSavedB * scale;

  return (
    <HobiteShell
      tag="TSM 投资研究 02  /  构图 01 · 开场现金流拆解"
      title="单季多留 1,892 亿台币自由现金流：其中 27.9% 来自少花设备钱"
      source="TS01 (3Q26 管理报告 p.5, 十亿新台币) · TS02 (4Q26 指引) · TS03 (11 月合并营收，未经审计)"
      startSec={startSec}
      totalSec={tsmPreviewTotalSeconds}
      compact
    >
      <rect x="96" y="184" width="1140" height="760" rx="16" fill={C.panelDeep} stroke={C.line} strokeWidth="2" />
      {tx(134, 234, '2Q26 → 3Q26 自由现金流桥接（单位：十亿新台币 NT$B）', 27, C.sky, 800)}
      {tx(1198, 234, '环比 +65.8%', 30, C.lime, 850, 'end')}

      {[0, 150, 300, 450].map((v) => {
        const y = baseY - v * scale;
        return (
          <g key={v}>
            <line x1="150" y1={y} x2="1186" y2={y} stroke={C.line} strokeOpacity="0.45" strokeDasharray="4 6" />
            {tx(136, y + 8, String(v), 20, C.dim, 600, 'end')}
          </g>
        );
      })}

      {/* Step 1: 2Q26 FCF */}
      <rect x="200" y={baseY - hQ2} width="168" height={hQ2} rx="10" fill={C.sky} fillOpacity="0.88" />
      {tx(284, baseY - hQ2 - 16, '287.36', 32, C.sky, 850, 'middle')}
      {tx(284, 868, '2Q26 FCF', 24, C.ink, 750, 'middle')}
      {tx(284, 898, 'OCF 783 − CapEx 496', 18, C.dim, 600, 'middle')}

      {/* Connector 1 */}
      <line x1="368" y1={yQ2Top} x2="452" y2={yQ2Top} stroke={C.dim} strokeDasharray="6 5" strokeWidth="2" />

      {/* Step 2: OCF Increase */}
      <rect x="452" y={yQ2Top - hOcf} width="168" height={hOcf} rx="10" fill={C.lime} />
      {tx(536, yQ2Top - hOcf - 16, '+136.41', 32, C.lime, 850, 'middle')}
      {tx(536, yQ2Top - hOcf / 2 + 8, '贡献 72.1%', 22, '#08141f', 850, 'middle')}
      {tx(536, 868, '经营现金流增量', 24, C.lime, 750, 'middle')}
      {tx(536, 898, '783.36 → 919.77', 18, C.dim, 600, 'middle')}

      {/* Connector 2 */}
      <line x1="620" y1={yOcfTop} x2="704" y2={yOcfTop} stroke={C.dim} strokeDasharray="6 5" strokeWidth="2" />

      {/* Step 3: Lower CapEx */}
      <rect x="704" y={yOcfTop - hCap} width="168" height={hCap} rx="10" fill={C.amber} />
      {tx(788, yOcfTop - hCap - 16, '+52.79', 32, C.amber, 850, 'middle')}
      {tx(788, 868, '当季少花 CapEx', 24, C.amber, 800, 'middle')}
      {tx(788, 898, '496.00 → 443.21 (27.9%)', 18, C.amber, 700, 'middle')}

      {/* Connector 3 */}
      <line x1="872" y1={yCapTop} x2="956" y2={yCapTop} stroke={C.dim} strokeDasharray="6 5" strokeWidth="2" />

      {/* Step 4: 3Q26 FCF */}
      <rect x="956" y={baseY - hQ3} width="176" height={hQ3} rx="10" fill={C.teal} />
      {tx(1044, baseY - hQ3 - 16, '476.56', 36, C.teal, 900, 'middle')}
      {tx(1044, baseY - hQ3 / 2 + 10, '+189.20', 26, '#08141f', 850, 'middle')}
      {tx(1044, 868, '3Q26 FCF', 24, C.ink, 800, 'middle')}
      {tx(1044, 898, '单季历史高位', 18, C.teal, 700, 'middle')}

      {/* Right Sidebar Cards */}
      {[
        {
          k: '3Q26 已披露实绩 (TS02)',
          v: `$${s.revUsdB}B 营收`,
          s1: `同比 +${s.revYoyPct}% · 毛利率 ${s.gmPct}% · 营业利润率 ${s.omPct}%`,
          s2: `单季每 ADR 盈利 $${s.epsAdrUsd.toFixed(2)}（NT$${s.epsTwd} / 股）`,
          c: C.sky,
          dashed: false,
        },
        {
          k: '4Q26 管理层指引 & 11 月实绩 (TS02 / TS03)',
          v: `$${s.q4RevLowUsdB}–${s.q4RevHighUsdB}B`,
          s1: `指引毛利率 ${s.q4GmLowPct}%–${s.q4GmHighPct}%（假设汇率 ${s.q4FxAssumed}）`,
          s2: `11 月营收 NT$${s.nov26RevTwdB}B（同比 +${s.nov26YoyPct}%）`,
          c: C.lime,
          dashed: false,
        },
        {
          k: '2026 全年资本开支指引 (TS02)',
          v: `全年 CapEx ${s.fy26CapexGuideText}`,
          s1: '528 亿台币来自单季付款节奏放缓，并非停止扩产',
          s2: '需用 12 季滚动 FCF 与五年 IRR 判断 $331 值不值',
          c: C.red,
          dashed: true,
        },
      ].map((card, i) => {
        const y = 184 + i * 260;
        const p = ease(f, 14 + i * 14, 24);
        return (
          <g key={card.k} opacity={p}>
            <rect
              x="1264"
              y={y}
              width="560"
              height="240"
              rx="16"
              fill={C.panel}
              stroke={card.c}
              strokeWidth="2"
              strokeDasharray={card.dashed ? '8 6' : undefined}
            />
            {tx(1296, y + 46, card.k, 22, C.dim, 700)}
            {tx(1296, y + 112, card.v, 42, card.c, 850)}
            {tx(1296, y + 166, card.s1, 20, C.ink, 650)}
            {tx(1296, y + 204, card.s2, 20, C.dim, 600)}
          </g>
        );
      })}
    </HobiteShell>
  );
}

/** 构图 02：GAA 纳米片与单晶圆合格晶粒经济学 */
function Board02WaferEconomics({startSec}: {startSec: number}) {
  const f = useCurrentFrame();
  const d = tsmDieModelIllustrative;

  const media = (
    <div
      style={{
        position: 'absolute',
        left: 96,
        top: 184,
        width: 520,
        height: 410,
        borderRadius: 16,
        overflow: 'hidden',
        border: `2px solid ${C.sky}`,
        background: '#050e1a',
        opacity: ease(f, 4, 24),
      }}
    >
      <Img src={staticFile('TsmD04/image2.png')} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
    </div>
  );

  return (
    <HobiteShell
      tag="TSM 投资研究 02  /  构图 02 · 2nm 溢价与合格晶粒"
      title="2nm 晶圆更贵客户仍买单：看每片合格晶粒数与先进节点收入爬坡"
      source="TS01 (3Q26 晶圆收入按制程占比 p.2) · TS09 (D04 教学算例，保留 Intel 18A brief 纳米片截面原图归属)"
      startSec={startSec}
      totalSec={tsmPreviewTotalSeconds}
      compact
      media={media}
    >
      {/* Left bottom note under GAA photo */}
      <rect x="96" y="616" width="520" height="328" rx="16" fill={C.panel} stroke={C.line} strokeWidth="2" />
      {tx(126, 664, 'GAA 环绕栅物理红利 (D04)', 26, C.sky, 800)}
      {tx(126, 712, '· 栅极四面包裹纳米片沟道，显著抑制漏电', 21, C.ink, 600)}
      {tx(126, 752, '· 同功耗提频或同性能降耗，机房电费也是 TCO', 21, C.ink, 600)}
      {tx(126, 792, '· 区分初代 2nm (N2) 与后续背面供电 (A16)', 21, C.amber, 700)}
      {tx(126, 854, '客户算账公式：', 22, C.dim, 700)}
      {tx(126, 898, '单颗晶圆成本 = 晶圆报价 ÷ (理论数 × 良率)', 22, C.lime, 800)}

      {/* Middle Panel: Illustrative Good Die Math (dashed = assumption) */}
      <rect
        x="644"
        y="184"
        width="576"
        height="760"
        rx="16"
        fill={C.panelDeep}
        stroke={C.amber}
        strokeWidth="2"
        strokeDasharray="9 6"
      />
      {tx(676, 234, '同面积晶圆合格晶粒推演（虚线框＝教学假设）', 25, C.amber, 800)}

      {[
        {
          title: d.baseline.label,
          eq: `${d.baseline.grossDies} 颗 × ${d.baseline.yieldPct}% 良率`,
          good: `${d.baseline.goodDies} 颗`,
          barPct: d.baseline.goodDies / 140,
          c: C.sky,
          y: 286,
        },
        {
          title: d.shrunk.label,
          eq: `${d.shrunk.grossDies} 颗 × ${d.shrunk.yieldPct}% 良率`,
          good: `${d.shrunk.goodDies} 颗`,
          barPct: d.shrunk.goodDies / 140,
          c: C.lime,
          y: 506,
        },
      ].map((row, idx) => {
        const p = ease(f, 16 + idx * 18, 26);
        return (
          <g key={row.title} opacity={p}>
            <rect x="676" y={row.y} width="512" height="186" rx="14" fill={C.panel} stroke={row.c} strokeWidth="2" />
            {tx(704, row.y + 44, row.title, 25, C.ink, 800)}
            {tx(1160, row.y + 44, row.eq, 22, C.dim, 700, 'end')}
            <rect x="704" y={row.y + 78} width={456 * row.barPct * p} height="42" rx="8" fill={row.c} />
            {tx(704, row.y + 158, `合格晶粒产出：${row.good}`, 30, row.c, 850)}
          </g>
        );
      })}

      <rect x="676" y="728" width="512" height="184" rx="14" fill="rgba(197,242,103,0.1)" stroke={C.lime} strokeDasharray="6 5" />
      {tx(700, 776, `每片净增 +${d.extraGoodDies} 颗合格晶粒 (+16.7%)`, 26, C.lime, 850)}
      {tx(700, 824, '良率虽处爬坡期，只要面积微缩与能效溢价足够，', 19, C.ink, 600)}
      {tx(700, 860, '客户单颗有效算力成本仍可下降（非等价芯片对比）', 18, C.dim, 600)}

      {/* Right Panel: Reported 3Q26 Node Revenue Share */}
      <rect x="1248" y="184" width="576" height="760" rx="16" fill={C.panelDeep} stroke={C.teal} strokeWidth="2" />
      {tx(1280, 234, '3Q26 已披露晶圆收入占比 (TS01 实绩)', 26, C.teal, 800)}
      {tx(1280, 274, '7nm 及以下先进制程合计达 79%（分母为晶圆收入）', 20, C.dim, 600)}

      {tsmNodeMix3Q26.map((n, i) => {
        const y = 322 + i * 116;
        const p = ease(f, 18 + i * 12, 26);
        return (
          <g key={n.node}>
            {tx(1280, y + 28, n.node, 26, C.ink, 800)}
            {tx(1792, y + 28, `2Q ${n.q2Pct}% → 3Q ${n.q3Pct}%`, 24, n.color, 850, 'end')}
            <rect x="1280" y={y + 46} width="512" height="30" rx="7" fill={C.panel} />
            <rect x="1280" y={y + 46} width={512 * (n.q3Pct / 40) * p} height="30" rx="7" fill={n.color} />
          </g>
        );
      })}

      <rect x="1280" y="796" width="512" height="116" rx="12" fill={C.panel} stroke={C.red} strokeWidth="2" />
      {tx(1302, 840, '口径红线：8% 收入占比 ≠ 良率或出货片数占比', 20, C.red, 800)}
      {tx(1302, 878, '3Q26 毛利率 66.4%（环比 -1.3pp 反映 2nm 初期稀释）', 18, C.ink, 600)}
    </HobiteShell>
  );
}

/** 构图 03：CoWoS 合封瓶颈与双线订单汇流 */
function Board03CowosPackaging({startSec}: {startSec: number}) {
  const f = useCurrentFrame();
  const yld = tsmCowosYieldIllustrative;

  const media = (
    <div
      style={{
        position: 'absolute',
        left: 96,
        top: 344,
        width: 1030,
        height: 590,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: ease(f, 8, 28),
      }}
    >
      <Img src={staticFile('TsmD07/image2.png')} style={{width: '100%', height: '100%', objectFit: 'contain'}} />
    </div>
  );

  return (
    <HobiteShell
      tag="TSM 投资研究 02  /  构图 03 · CoWoS 合封与订单汇流"
      title="无论 GPU 还是自研 ASIC 胜出，出货瓶颈都卡在先进封装与合封良率"
      source="TS08 (D00 产业链订单流) · TS10 (D07 合封良率教学模型，保留 AMD CDNA 3 3D 爆炸图归属)"
      startSec={startSec}
      totalSec={tsmPreviewTotalSeconds}
      compact
      media={media}
    >
      {/* Top Dual-Funnel Banner: GPU + Custom ASIC -> TSMC */}
      <rect x="96" y="184" width="1030" height="150" rx="16" fill={C.panel} stroke={C.sky} strokeWidth="2" />
      <rect x="118" y="210" width="304" height="44" rx="8" fill={C.panelDeep} stroke={C.lime} strokeWidth="2" />
      {tx(270, 239, '通用 GPU (NVDA / AMD)', 20, C.lime, 800, 'middle')}
      <rect x="118" y="268" width="304" height="44" rx="8" fill={C.panelDeep} stroke={C.sky} strokeWidth="2" />
      {tx(270, 297, '自研 ASIC (TPU / Trainium)', 20, C.sky, 800, 'middle')}

      <path d="M 422 232 L 516 259 M 422 290 L 516 259" stroke={C.lime} strokeWidth="4" />
      <rect x="516" y="214" width="586" height="92" rx="12" fill={C.panelDeep} stroke={C.teal} strokeWidth="2.5" />
      {tx(809, 253, '汇入同一制造底座：TSMC 先进晶圆 + CoWoS 合封', 22, C.teal, 850, 'middle')}
      {tx(809, 287, '前端芯片份额此消彼长，后端合格封装产能始终满载', 19, C.ink, 600, 'middle')}

      {/* Callouts over 3D Exploded Package */}
      <rect x="116" y="366" width="424" height="84" rx="10" fill="rgba(11,29,44,0.88)" stroke={C.line} />
      {tx(138, 402, '4 层精密合封：逻辑芯粒 + HBM 堆叠', 20, C.sky, 750)}
      {tx(138, 434, '+ 大面积硅中介层 (Interposer) + 基板', 20, C.ink, 650)}

      {/* Right Panel: Compound Yield Funnel (dashed = illustrative) */}
      <rect
        x="1156"
        y="184"
        width="668"
        height="760"
        rx="16"
        fill={C.panelDeep}
        stroke={C.amber}
        strokeWidth="2"
        strokeDasharray="9 6"
      />
      {tx(1190, 234, '合封良率乘法漏斗（虚线＝D07 教学假设）', 26, C.amber, 800)}
      {tx(1190, 272, '假设 4 颗芯粒各自独立通过率均为 95%：', 21, C.dim, 600)}

      {[
        {step: '单颗已知合格晶粒 (KGD)', val: `${yld.singleDieYieldPct.toFixed(1)}%`, pct: 0.95, c: C.sky},
        {step: '4 颗芯粒同时无缺陷 (0.95⁴)', val: `${yld.fourDiePassPct.toFixed(1)}%`, pct: 0.815, c: C.amber},
        {step: '再乘 98% CoWoS 装配通过率', val: `${yld.finalCompoundPct.toFixed(1)}%`, pct: 0.798, c: C.red},
      ].map((s, i) => {
        const y = 314 + i * 134;
        const p = ease(f, 14 + i * 16, 24);
        return (
          <g key={s.step} opacity={p}>
            <rect x="1190" y={y} width="600" height="110" rx="12" fill={C.panel} stroke={s.c} strokeWidth="2" />
            {tx(1216, y + 40, s.step, 23, C.ink, 750)}
            {tx(1764, y + 44, s.val, 34, s.c, 900, 'end')}
            <rect x="1216" y={y + 66} width={548 * s.pct * p} height="22" rx="6" fill={s.c} />
          </g>
        );
      })}

      <rect x="1190" y="730" width="600" height="184" rx="14" fill="rgba(255,127,144,0.1)" stroke={C.red} strokeWidth="2" />
      {tx(1216, 776, '封装后良率与 HBM 报废传导', 26, C.red, 850)}
      {tx(1216, 822, '· 封装完成才测出坏片 → 同封好晶粒与昂贵 HBM 连带报废', 21, C.ink, 650)}
      {tx(1216, 860, '· 省下的少量晶圆代工折扣，远不够赔 HBM 报废与延期损失', 21, C.ink, 650)}
      {tx(1216, 896, '· CoWoS 量产经验与测试筛选顺序构成隐形高墙', 20, C.lime, 750)}
    </HobiteShell>
  );
}

/** 构图 04：五年含息回报（IRR）与四大失效风险同屏 */
function Board04ValuationAndRisk({startSec}: {startSec: number}) {
  const f = useCurrentFrame();
  const m = tsmMarketAnchor;

  return (
    <HobiteShell
      tag="TSM 投资研究 02  /  构图 04 · 估值与风险同屏"
      title="$330.97 估值对照：ADS 交叉核价、五年三情景 IRR 与风险路径"
      source="TS04 (20-F: 1 ADS = 5 股 2330) · TS06 (季度股息) · TS07 (2026.12.11 收盘价；五年情景为作者模型假设，非目标价建议)"
      startSec={startSec}
      totalSec={tsmPreviewTotalSeconds}
      compact
    >
      {/* Left Top: Market Price & ADS Parity Cross-Check (Solid = Reported) */}
      <rect x="96" y="184" width="840" height="210" rx="16" fill={C.panel} stroke={C.sky} strokeWidth="2" />
      {tx(128, 230, `美股 TSM vs 台股 2330 同日交叉核价（${m.asOfDate} 收盘）`, 25, C.sky, 800)}
      {tx(128, 304, `$${m.tsmAdsUsd}`, 64, C.ink, 900)}
      {tx(128, 348, 'NYSE: TSM 收盘价 (美元/ADS)', 21, C.dim, 650)}

      {tx(422, 294, `2330.TW 收 NT$${m.tw2330Twd.toFixed(0)} × 5 股 ÷ ${m.fxUsdTwd}`, 21, C.ink, 700)}
      {tx(422, 338, `折合 $${m.twParityAdsUsd} / ADS（ADR 溢价 +${m.adrPremiumPct}%）`, 22, C.teal, 800)}
      {tx(422, 374, `3Q26 账上现金 NT$${m.q3CashTwdB.toFixed(0)}B · 季息升至 NT$${m.q3DivPerShareTwd}/股`, 18, C.dim, 600)}

      {/* Left Bottom: 5-Year IRR Scenarios (Dashed = Model Assumptions) */}
      <rect
        x="96"
        y="416"
        width="840"
        height="528"
        rx="16"
        fill={C.panelDeep}
        stroke={C.lime}
        strokeWidth="2"
        strokeDasharray="9 6"
      />
      {tx(128, 464, '2027–2031 五年含税前股息年化 IRR（虚线＝情景假设）', 25, C.lime, 800)}

      {tsmValuationCases.map((c, i) => {
        const y = 494 + i * 144;
        const p = ease(f, 12 + i * 14, 26);
        const barW = Math.max(36, (c.irrPct / 34) * 500 * p);
        return (
          <g key={c.id} opacity={p}>
            <rect x="128" y={y} width="776" height="124" rx="12" fill={C.panel} stroke={c.color} strokeWidth="1.8" />
            {tx(154, y + 38, c.name, 25, c.color, 850)}
            {tx(296, y + 38, c.cond, 17, C.dim, 650)}
            {tx(878, y + 42, `${c.irrPct.toFixed(1)}% 年化`, 29, c.color, 900, 'end')}
            <rect x="154" y={y + 62} width={barW} height="24" rx="6" fill={c.color} />
            {tx(
              154,
              y + 110,
              `2031E $${c.eps2031}/ADS → 退出价 $${c.exitPrice.toFixed(0)} + 五年累计股息 $${c.div5y.toFixed(1)}`,
              19,
              C.ink,
              600,
            )}
          </g>
        );
      })}

      {/* Right Top: Required Return Buy Prices */}
      <rect
        x="964"
        y="184"
        width="860"
        height="210"
        rx="16"
        fill={C.panel}
        stroke={C.teal}
        strokeWidth="2"
        strokeDasharray="8 6"
      />
      {tx(996, 230, '基准情景下：不同要求年化回报对应的合理买价上限', 25, C.teal, 800)}
      {tsmBaseBuyPrices.map((b, i) => {
        const x = 996 + i * 272;
        return (
          <g key={b.reqReturn}>
            <rect x={x} y="252" width="252" height="118" rx="12" fill={C.panelDeep} stroke={C.line} />
            {tx(x + 22, 290, b.reqReturn, 21, C.dim, 700)}
            {tx(x + 22, 346, `$${b.buyUsd.toFixed(0)}`, 44, C.lime, 900)}
          </g>
        );
      })}

      {/* Right Bottom: 4 Thesis Invalidation & Risk Paths */}
      <rect x="964" y="416" width="860" height="528" rx="16" fill={C.panelDeep} stroke={C.red} strokeWidth="2" />
      {tx(996, 464, '四条压力传导与逻辑失效信号（看多前先看风险）', 25, C.red, 800)}
      {tsmRiskPaths.map((r, i) => {
        const y = 492 + i * 108;
        const p = ease(f, 18 + i * 12, 24);
        return (
          <g key={r.title} opacity={p}>
            <rect x="996" y={y} width="796" height="92" rx="12" fill={C.panel} stroke={i === 3 ? C.red : C.line} strokeWidth="1.8" />
            {tx(1022, y + 36, r.title, 23, i === 3 ? C.red : C.amber, 800)}
            {tx(1022, y + 72, r.detail, 20, C.ink, 600)}
          </g>
        );
      })}
    </HobiteShell>
  );
}

export function TSMPreviewBoards() {
  const dur = tsmPreviewBoardSeconds * 30;
  return (
    <AbsoluteFill>
      <Sequence from={0} durationInFrames={dur} name="01 3Q26 现金流瀑布拆解">
        <Board01CashWaterfall startSec={0} />
      </Sequence>
      <Sequence from={dur} durationInFrames={dur} name="02 2nm GAA 与合格晶粒经济学">
        <Board02WaferEconomics startSec={tsmPreviewBoardSeconds} />
      </Sequence>
      <Sequence from={dur * 2} durationInFrames={dur} name="03 CoWoS 合封瓶颈与双线汇流">
        <Board03CowosPackaging startSec={tsmPreviewBoardSeconds * 2} />
      </Sequence>
      <Sequence from={dur * 3} durationInFrames={dur} name="04 五年含息 IRR 与四大风险同屏">
        <Board04ValuationAndRisk startSec={tsmPreviewBoardSeconds * 3} />
      </Sequence>
    </AbsoluteFill>
  );
}
