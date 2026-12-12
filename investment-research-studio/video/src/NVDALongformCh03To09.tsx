import React from 'react';
import {AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {HobiteIntro} from './EP003Chinese.tsx';
import {ChapterBumper, NVDAStudyCh01To02} from './NVDALongformCh01Ch02.tsx';
import {bumperSeconds, ch01To02TotalSeconds} from './nvdaLongformData.ts';
import {
  big4Capex9M,
  buySummaryPillars,
  disclosedRisks,
  grossMarginTrend,
  heatmapEps,
  heatmapPe,
  hobiteScorecard,
  hobiteTotalScore,
  restBumperInfo,
  restChapters,
  restMedia,
  restQuotes,
  restTechSpecs,
  restTotalSeconds,
  restTraining,
  restValuation,
  roadmapGenerations,
  s11Audit,
  sixMoats,
  stackLayers,
  valuationScenarios,
  type RestChapterMeta,
} from './nvdaLongformRestData.ts';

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

const tintMap = {
  lime: C.lime,
  sky: C.sky,
  teal: C.teal,
  amber: C.amber,
  red: C.red,
} as const;

function ease(frame: number, delay = 0, duration = 30) {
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

function RestShell({
  meta,
  startSec,
  totalSec,
  mediaLayer,
  overlayLayer,
  children,
}: {
  meta: RestChapterMeta;
  startSec: number;
  totalSec: number;
  mediaLayer?: React.ReactNode;
  overlayLayer?: React.ReactNode;
  children: React.ReactNode;
}) {
  const frame = useCurrentFrame();
  const titleIn = ease(frame, 0, 22);
  const progress = Math.min(1, (startSec + frame / 30) / totalSec);

  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: 'Microsoft YaHei UI, Microsoft YaHei, Arial, sans-serif'}}>
      <svg viewBox="0 0 1920 1080" width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        <defs>
          <radialGradient id="lf-rest-bg" cx="79%" cy="22%" r="85%">
            <stop stopColor="#1a3b53" />
            <stop offset="1" stopColor="#08141f" />
          </radialGradient>
          <pattern id="lf-rest-grid" width="56" height="56" patternUnits="userSpaceOnUse">
            <path d="M56 0H0V56" fill="none" stroke={C.sky} strokeOpacity=".08" />
          </pattern>
        </defs>
        <rect width="1920" height="1080" fill="url(#lf-rest-bg)" />
        <rect width="1920" height="1080" fill="url(#lf-rest-grid)" />
      </svg>

      {mediaLayer}

      <svg viewBox="0 0 1920 1080" width="1920" height="1080" style={{position: 'relative'}}>
        <rect x="100" y="78" width="38" height="7" fill={C.lime} />
        {tx(158, 95, meta.chapter, 30, C.ink, 750)}
        <g opacity={titleIn} transform={`translate(0 ${16 * (1 - titleIn)})`}>
          {tx(100, 214, meta.title, 74, C.ink, 850)}
        </g>
        {children}
        <line x1="100" y1="974" x2="1820" y2="974" stroke={C.line} strokeWidth="2" />
        {tx(100, 1025, meta.sources, 24, C.dim, 600)}
        {tx(1820, 1025, 'hobite', 35, C.ink, 800, 'end')}
        <rect x="0" y="1073" width={1920 * progress} height="7" fill={C.lime} />
      </svg>
      {overlayLayer}
    </AbsoluteFill>
  );
}

// 03A: Full-bleed Official Vera Rubin Supercomputer Showcase
export function Ch03RackShowcase({meta, startSec, totalSec}: {meta: RestChapterMeta; startSec: number; totalSec: number}) {
  const f = useCurrentFrame();
  const zoom = interpolate(f, [0, 360], [1.02, 1.09], {extrapolateRight: 'clamp'});
  const scanX = 100 + ((f * 10) % 1720);

  const rackMedia = (
    <div
      style={{
        position: 'absolute',
        left: 100,
        top: 266,
        width: 1720,
        height: 668,
        borderRadius: 18,
        overflow: 'hidden',
        border: `2px solid ${C.lime}`,
        background: '#000000',
        opacity: ease(f, 4, 24),
      }}
    >
      <Img
        src={staticFile(restMedia.rubinRackRow)}
        style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 52%', transform: `scale(${zoom})`}}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(8,20,31,0.55) 0%, rgba(8,20,31,0.0) 26%, rgba(8,20,31,0.0) 68%, rgba(8,20,31,0.88) 100%)',
        }}
      />
    </div>
  );

  const callouts = [
    {label: '单柜计算域', val: '72 GPUs + 36 CPUs', tint: C.sky},
    {label: 'HBM4 显存', val: '20.7 TB', tint: C.lime},
    {label: 'NVLink 6 带宽', val: '260 TB/s', tint: C.teal},
    {label: 'NVFP4 推理', val: '3.60 Exaflops', tint: C.amber},
  ];

  return (
    <RestShell meta={meta} startSec={startSec} totalSec={totalSec} mediaLayer={rackMedia}>
      <line x1={scanX} y1="268" x2={scanX} y2="932" stroke={C.lime} strokeOpacity=".26" strokeWidth="3" />
      <g opacity={ease(f, 16, 22)}>
        <rect x="132" y="294" width="600" height="50" rx="10" fill="#08141fcc" stroke={C.sky} />
        {tx(156, 328, 'NVIDIA OFFICIAL · VERA RUBIN NVL72 RACK CLUSTER', 20, C.sky, 800)}
      </g>
      {callouts.map((c, i) => {
        const x = 132 + i * 422;
        const p = ease(f, 36 + i * 24, 28);
        return (
          <g key={c.label} opacity={p} transform={`translate(0 ${16 * (1 - p)})`}>
            <rect x={x} y="794" width="394" height="112" rx="14" fill="#08141fe0" stroke={c.tint} strokeWidth="2" />
            {tx(x + 24, 836, c.label, 23, C.dim, 700)}
            {tx(x + 24, 886, c.val, i === 0 ? 33 : 38, c.tint, 850)}
          </g>
        );
      })}
    </RestShell>
  );
}

// 03B: 5-Tier Pulse Bus + GB200 vs Vera Rubin Spec Bars
export function Ch03Tech({meta, startSec, totalSec}: {meta: RestChapterMeta; startSec: number; totalSec: number}) {
  const f = useCurrentFrame();

  return (
    <RestShell meta={meta} startSec={startSec} totalSec={totalSec}>
      <rect x="100" y="272" width="780" height="652" rx="16" fill={C.panelDeep} stroke={C.line} strokeWidth="2" />
      {tx(138, 326, '五层全栈协同总线（实时算力流）', 29, C.sky, 750)}

      <line x1="168" y1="364" x2="168" y2="876" stroke={C.sky} strokeWidth="4" strokeOpacity=".45" />
      {[0, 1, 2, 3].map((k) => {
        const cy = 364 + ((f * 5.2 + k * 130) % 512);
        return <circle key={k} cx="168" cy={cy} r="7" fill={k % 2 ? C.lime : C.sky} />;
      })}

      {stackLayers.map((layer, i) => {
        const y = 356 + i * 108;
        const p = ease(f, 8 + i * 18, 28);
        const col = tintMap[layer.accent];
        return (
          <g key={layer.tier} opacity={p} transform={`translate(${24 * (1 - p)} 0)`}>
            <circle cx="168" cy={y + 44} r="10" fill={col} />
            <line x1="178" y1={y + 44} x2="212" y2={y + 44} stroke={col} strokeWidth="3" />
            <rect x="212" y={y} width="632" height="88" rx="12" fill={C.panel} stroke={col} strokeWidth={layer.accent === 'lime' ? 2.5 : 1.5} />
            {tx(238, y + 38, layer.tier, 24, col, 800)}
            {tx(238, y + 72, layer.spec, 23, C.ink, 650)}
          </g>
        );
      })}

      <rect x="916" y="272" width="904" height="652" rx="16" fill={C.panelDeep} stroke={C.line} strokeWidth="2" />
      <rect x="954" y="306" width="20" height="20" rx="4" fill={C.sky} />
      {tx(986, 325, 'GB200 NVL72 (Blackwell)', 25, C.sky, 750)}
      <rect x="1310" y="306" width="20" height="20" rx="4" fill={C.lime} />
      {tx(1342, 325, 'Vera Rubin NVL72 (2026)', 25, C.lime, 750)}

      {restTechSpecs.map((row, i) => {
        const y = 368 + i * 134;
        const p1 = ease(f, 24 + i * 30, 42);
        const p2 = ease(f, 44 + i * 30, 48);
        const maxBar = 425;
        const w1 = (row.gb200Val / row.rubinVal) * maxBar * p1;
        const w2 = maxBar * p2;
        const pulseX = 1210 + ((f * 7 + i * 95) % Math.max(40, w2));
        return (
          <g key={row.metric}>
            {tx(954, y + 34, row.metric, 26, C.ink, 800)}
            {tx(1784, y + 66, row.gain, 38, C.lime, 850, 'end')}
            <rect x="1210" y={y + 8} width={w1} height="32" rx="6" fill={C.sky} fillOpacity=".85" />
            <g opacity={ease(f, 52 + i * 30, 18)}>{tx(1210 + w1 + 10, y + 31, row.gb200Label, 20, C.dim, 700)}</g>
            <rect x="1210" y={y + 50} width={w2} height="38" rx="6" fill={C.lime} fillOpacity=".92" />
            {w2 > 60 && <rect x={pulseX} y={y + 50} width="26" height="38" rx="4" fill="#ffffff" fillOpacity=".28" />}
            <g opacity={ease(f, 76 + i * 30, 18)}>{tx(1224, y + 77, row.rubinLabel, 22, '#08141f', 850)}</g>
          </g>
        );
      })}
    </RestShell>
  );
}

// NEW 03C: Architecture Roadmap + Per-GW Profit Pool Expansion ($18B -> $25B -> $40B)
export function Ch03Roadmap({meta, startSec, totalSec}: {meta: RestChapterMeta; startSec: number; totalSec: number}) {
  const f = useCurrentFrame();
  const railW = 1520 * ease(f, 10, 64);

  return (
    <RestShell meta={meta} startSec={startSec} totalSec={totalSec}>
      {tx(100, 314, '从卖单卡到吞并整座机房利润池（每 1 GW 数据中心英伟达可获营收空间）', 30, C.sky, 750)}

      {/* Horizontal roadmap spine */}
      <line x1="200" y1="382" x2={200 + railW} y2="382" stroke={C.lime} strokeWidth="5" />

      {roadmapGenerations.map((g, i) => {
        const x = 100 + i * 442;
        const cx = x + 198;
        const p = ease(f, 16 + i * 30, 32);
        const col = tintMap[g.tint];
        const barH = g.gwRevB > 0 ? (g.gwRevB / 42) * 210 * ease(f, 44 + i * 30, 44) : 0;

        return (
          <g key={g.gen} opacity={p} transform={`translate(0 ${18 * (1 - p)})`}>
            <circle cx={cx} cy="382" r="14" fill={col} stroke={C.bg} strokeWidth="4" />
            <rect x={x} y="422" width="396" height="496" rx="16" fill={C.panelDeep} stroke={col} strokeWidth="2" />
            <rect x={x} y="422" width="396" height="8" rx="4" fill={col} />
            {tx(x + 26, 474, g.gen, 33, C.ink, 850)}
            {tx(x + 370, 470, g.status, 18, col, 750, 'end')}
            {tx(x + 26, 514, g.scope, 22, C.dim, 650)}

            {g.gwRevB > 0 ? (
              <>
                <rect x={x + 26} y={770 - barH} width="150" height={barH} rx="8" fill={col} fillOpacity=".9" />
                {tx(x + 200, 720, `~$${g.gwRevB}B`, 54, col, 900)}
                {tx(x + 204, 758, '每 GW 营收空间', 20, C.dim, 650)}
              </>
            ) : (
              <>
                <rect x={x + 26} y="600" width="344" height="162" rx="12" fill={C.panel} stroke={col} strokeDasharray="8 6" strokeWidth="2" />
                {tx(x + 198, 676, '下一代路线图', 30, col, 850, 'middle')}
                {tx(x + 198, 720, '持续拉开系统代差', 22, C.dim, 650, 'middle')}
              </>
            )}

            <foreignObject x={x + 26} y="802" width="344" height="96">
              <div style={{color: C.ink, fontSize: 21, lineHeight: 1.4, fontWeight: 650}}>{g.pool}</div>
            </foreignObject>
          </g>
        );
      })}
    </RestShell>
  );
}

// 04: Six Moats Radial Network
export function Ch04Moats({meta, startSec, totalSec}: {meta: RestChapterMeta; startSec: number; totalSec: number}) {
  const f = useCurrentFrame();
  const hubX = 960;
  const hubY = 598;
  const orbitAngle = f * 0.018;

  const positions = [
    {x: 100, y: 274, anchorX: 620, anchorY: 368},
    {x: 100, y: 504, anchorX: 620, anchorY: 598},
    {x: 100, y: 734, anchorX: 620, anchorY: 828},
    {x: 1300, y: 274, anchorX: 1300, anchorY: 368},
    {x: 1300, y: 504, anchorX: 1300, anchorY: 598},
    {x: 1300, y: 734, anchorX: 1300, anchorY: 828},
  ];

  return (
    <RestShell meta={meta} startSec={startSec} totalSec={totalSec}>
      {sixMoats.map((m, i) => {
        const pos = positions[i];
        const accent = tintMap[m.tint];
        const lineP = ease(f, 12 + i * 18, 34);
        const t = (f * 0.016 + i * 0.17) % 1;
        const px = pos.anchorX + (hubX - pos.anchorX) * t;
        const py = pos.anchorY + (hubY - pos.anchorY) * t;
        return (
          <g key={`link-${m.num}`} opacity={lineP}>
            <line x1={pos.anchorX} y1={pos.anchorY} x2={hubX} y2={hubY} stroke={accent} strokeWidth="2.5" strokeOpacity=".5" />
            <circle cx={px} cy={py} r="6" fill={accent} />
          </g>
        );
      })}

      <g>
        <circle
          cx={hubX}
          cy={hubY}
          r="142"
          fill="none"
          stroke={C.sky}
          strokeOpacity=".35"
          strokeWidth="2"
          strokeDasharray="10 8"
          transform={`rotate(${(orbitAngle * 180) / Math.PI} ${hubX} ${hubY})`}
        />
        <circle cx={hubX} cy={hubY} r="112" fill={C.panelDeep} stroke={C.lime} strokeWidth="3" />
        {tx(hubX, hubY - 12, 'NVIDIA', 36, C.lime, 850, 'middle')}
        {tx(hubX, hubY + 26, 'FULL-STACK', 25, C.ink, 800, 'middle')}
        {tx(hubX, hubY + 56, '6-LAYER MOAT', 19, C.dim, 700, 'middle')}
      </g>

      {sixMoats.map((m, i) => {
        const pos = positions[i];
        const p = ease(f, 10 + i * 20, 30);
        const accent = tintMap[m.tint];
        const shiftX = i < 3 ? -24 * (1 - p) : 24 * (1 - p);
        return (
          <g key={m.num} opacity={p} transform={`translate(${shiftX} 0)`}>
            <rect x={pos.x} y={pos.y} width="520" height="190" rx="16" fill={C.panelDeep} stroke={accent} strokeWidth="2" />
            <rect x={pos.x} y={pos.y} width="9" height="190" rx="4" fill={accent} />
            {tx(pos.x + 28, pos.y + 44, `${m.num} · ${m.name}`, 27, C.dim, 750)}
            {tx(pos.x + 28, pos.y + 108, m.metric, 42, accent, 850)}
            {tx(pos.x + 28, pos.y + 156, m.sub, 23, C.ink, 600)}
          </g>
        );
      })}
    </RestShell>
  );
}

// 05A: Competition MLPerf Race
export function Ch05Competition({meta, startSec, totalSec}: {meta: RestChapterMeta; startSec: number; totalSec: number}) {
  const f = useCurrentFrame();
  const maxMin = 95;
  const barX = 420;
  const maxW = 540;

  return (
    <RestShell meta={meta} startSec={startSec} totalSec={totalSec}>
      <rect x="100" y="274" width="990" height="646" rx="16" fill={C.panelDeep} stroke={C.line} strokeWidth="2" />
      {tx(140, 336, '单节点 8 卡实测：MLPerf Training v6.1 (Llama 3.1 8B)', 29, C.sky, 750)}
      {[0, 30, 60, 90].map((t) => {
        const x = barX + (t / maxMin) * maxW;
        return (
          <g key={t}>
            <line x1={x} y1="382" x2={x} y2="740" stroke={C.line} strokeOpacity=".55" />
            {tx(x, 782, `${t}m`, 23, C.dim, 600, 'middle')}
          </g>
        );
      })}
      {restTraining.map((row, i) => {
        const y = 432 + i * 168;
        const clock = interpolate(f, [24, 170], [0, 90], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
        const cur = Math.min(clock, row.minutes);
        const w = (cur / maxMin) * maxW;
        const tint = i === 1 ? C.lime : C.sky;
        return (
          <g key={row.name}>
            {tx(140, y + 42, row.name, 34, C.ink, 800)}
            {tx(140, y + 80, `${row.submitter} · 8 颗`, 24, C.dim, 600)}
            <rect x={barX} y={y + 8} width={w} height="64" rx="10" fill={tint} />
            <circle cx={barX + w} cy={y + 40} r="10" fill={C.ink} />
            {tx(barX + w + 20, y + 52, `${cur.toFixed(1)}m`, 34, tint, 850)}
          </g>
        );
      })}
      <g opacity={ease(f, 165, 26)}>
        <rect x="140" y="814" width="910" height="72" rx="12" fill={C.panel} stroke={C.line} />
        {tx(168, 860, '单节点上一代 B200 已与对手胶着 — 胜负手在于整柜集群与下一代速度', 24, C.ink, 700)}
      </g>

      <rect x="1126" y="274" width="694" height="646" rx="16" fill={C.panelDeep} stroke={C.lime} strokeWidth="2" />
      {tx(1166, 336, '整柜与代际反超：Vera Rubin 拉开新代差', 30, C.lime, 800)}

      {[
        {tag: 'MLPerf Training v6.1 · S56', val: '高达 2×', sub: '1024-GPU DeepSeek-V3 · Rubin vs Blackwell Ultra', tint: C.lime},
        {tag: 'AWS EC2 P7 上线 · S55', val: '2026.12.01', sub: '云巨头率先规模上线 Vera Rubin 实例集群', tint: C.sky},
        {tag: '替代方案边界 · S44', val: '生态迁移成本', sub: 'TPU / Trainium 绑定单一云栈，CUDA 跨全云通用', tint: C.teal},
      ].map((card, i) => {
        const y = 374 + i * 176;
        const p = ease(f, 80 + i * 44, 30);
        return (
          <g key={card.tag} opacity={p} transform={`translate(${20 * (1 - p)} 0)`}>
            <rect x="1164" y={y} width="618" height="152" rx="14" fill={C.panel} stroke={card.tint} strokeWidth="2" />
            {tx(1194, y + 42, card.tag, 23, C.dim, 700)}
            {tx(1194, y + 96, card.val, 44, card.tint, 850)}
            {tx(1194, y + 132, card.sub, 21, C.ink, 600)}
          </g>
        );
      })}
    </RestShell>
  );
}

// NEW 05B: Software Engineer Lens — Switching Cost Iceberg & Cluster MFU Economics
export function Ch05Iceberg({meta, startSec, totalSec}: {meta: RestChapterMeta; startSec: number; totalSec: number}) {
  const f = useCurrentFrame();
  const waveOffset = Math.sin(f / 14) * 6;

  const submergedCosts = [
    '01 · 算子与编译器重调优（cuDNN / 自定义 Kernel 重写）',
    '02 · 千卡级 NCCL 集合通信与 P99 尾延迟排障',
    '03 · 节点故障中断重启（Checkpointing 空转损耗）',
    '04 · 顶尖 AI 算法团队工程经验与上市时间（Time-to-Market）',
  ];

  return (
    <RestShell meta={meta} startSec={startSec} totalSec={totalSec}>
      {/* Left: Iceberg Diagram */}
      <rect x="100" y="274" width="900" height="646" rx="16" fill={C.panelDeep} stroke={C.line} strokeWidth="2" />
      {tx(140, 334, '切换芯片 ≠ 换显卡：AI 基础设施冰山成本', 30, C.sky, 800)}

      {/* Tip above waterline */}
      <g opacity={ease(f, 10, 28)}>
        <polygon points="350,366 750,366 810,468 290,468" fill="#235b7e" stroke={C.sky} strokeWidth="2.5" />
        {tx(550, 414, '水上 20%：芯片采购单价折扣', 23, C.ink, 800, 'middle')}
        {tx(550, 450, '纸面 FLOPS / 标称硬件报价', 19, C.sky, 700, 'middle')}
      </g>

      {/* Waterline */}
      <line x1="130" y1={476 + waveOffset} x2="970" y2={476 - waveOffset} stroke={C.teal} strokeWidth="4" strokeDasharray="14 8" />
      {tx(146, 464, '海平面', 20, C.teal, 750)}

      {/* Submerged 80% mass */}
      <g opacity={ease(f, 42, 34)}>
        <polygon points="240,486 860,486 945,884 155,884" fill="#132e44" stroke={C.red} strokeWidth="2.5" />
        {tx(550, 536, '水下 80%：隐性工程与运维总成本', 26, C.red, 850, 'middle')}
        {submergedCosts.map((item, i) => (
          <g key={item} opacity={ease(f, 64 + i * 22, 24)}>
            {tx(272, 598 + i * 68, item, 21, C.ink, 650)}
          </g>
        ))}
      </g>

      {/* Right: Cluster MFU (Model FLOPs Utilization) Simulation */}
      <rect x="1036" y="274" width="784" height="646" rx="16" fill={C.panelDeep} stroke={C.lime} strokeWidth="2" />
      {tx(1076, 334, '万卡集群有效利用率（MFU）经济账', 30, C.lime, 800)}
      {tx(1076, 372, '演示情景：硬件便宜 20%，但软件栈不稳导致 MFU 偏低', 22, C.dim, 650)}

      {[
        {name: '成熟 CUDA + NVLink 集群', mfu: 46, costTag: '基准总成本 1.00×', barCol: C.lime, note: '高通信效率 · 低故障率 · 模型最快上线'},
        {name: '替代芯片（假设硬件打 8 折）', mfu: 31, costTag: '有效单 Token 成本 1.19×（反贵 19%）', barCol: C.red, note: '利用率掉 15 个点 → 彻底吞噬买卡省下的钱'},
      ].map((row, i) => {
        const y = 418 + i * 214;
        const p = ease(f, 60 + i * 44, 42);
        const w = (row.mfu / 55) * 620 * p;
        return (
          <g key={row.name}>
            <rect x="1074" y={y} width="708" height="186" rx="14" fill={C.panel} stroke={row.barCol} strokeWidth="2" />
            {tx(1104, y + 44, row.name, 26, C.ink, 800)}
            {tx(1752, y + 44, `MFU ${row.mfu}%`, 30, row.barCol, 850, 'end')}
            <rect x="1104" y={y + 68} width={w} height="42" rx="8" fill={row.barCol} />
            {tx(1104, y + 144, row.costTag, 25, row.barCol, 800)}
            {tx(1104, y + 172, row.note, 20, C.dim, 600)}
          </g>
        );
      })}
    </RestShell>
  );
}

// NEW 06A: Agentic AI 50x-100x Token Multiplier Animation
export function Ch06AgentTokens({meta, startSec, totalSec}: {meta: RestChapterMeta; startSec: number; totalSec: number}) {
  const f = useCurrentFrame();
  const steps = ['任务拆解规划', '检索向量/数据库', '生成与调用工具代码', '报错反思与自我修正', '多 Agent 交叉验证输出'];

  return (
    <RestShell meta={meta} startSec={startSec} totalSec={totalSec}>
      {/* Left: Traditional Chatbot vs Agentic AI */}
      <rect x="100" y="274" width="760" height="646" rx="16" fill={C.panelDeep} stroke={C.line} strokeWidth="2" />
      {tx(140, 336, '一次用户提问背后的算力消耗量级跃迁', 29, C.sky, 800)}

      <g opacity={ease(f, 12, 28)}>
        <rect x="140" y="382" width="680" height="184" rx="14" fill={C.panel} stroke={C.sky} strokeWidth="2" />
        {tx(172, 434, '传统问答 Chatbot（单轮直出）', 27, C.sky, 800)}
        <rect x="172" y="464" width="42" height="36" rx="6" fill={C.sky} />
        {tx(232, 492, '~500 Tokens / 次', 34, C.ink, 850)}
        {tx(172, 540, '一问一答，GPU 仅做一次短序列前向推理', 22, C.dim, 600)}
      </g>

      <g opacity={ease(f, 64, 36)}>
        <rect x="140" y="606" width="680" height="272" rx="14" fill="#13384a" stroke={C.lime} strokeWidth="2.5" />
        {tx(172, 658, 'Reasoning + Multi-Agent 智能体工作流', 28, C.lime, 850)}
        <rect x="172" y="688" width={610 * ease(f, 78, 54)} height="46" rx="8" fill={C.lime} />
        {tx(172, 786, '25,000 – 100,000+ Tokens / 次', 38, C.lime, 900)}
        {tx(172, 842, '单任务算力放大 50–100× · 依赖超大 HBM 与高速 CPU 协同', 20, C.ink, 700)}
      </g>

      {/* Right: 5-step Agent loop feeding Vera Rubin */}
      <rect x="896" y="274" width="924" height="646" rx="16" fill={C.panelDeep} stroke={C.lime} strokeWidth="2" />
      {tx(936, 336, '为什么 Vera Rubin 专为 Agentic AI 而生？', 30, C.lime, 800)}

      {steps.map((st, i) => {
        const y = 374 + i * 76;
        const p = ease(f, 30 + i * 22, 26);
        const activePulse = Math.floor(f / 20) % steps.length === i;
        return (
          <g key={st} opacity={p} transform={`translate(${20 * (1 - p)} 0)`}>
            <rect
              x="936"
              y={y}
              width="844"
              height="60"
              rx="10"
              fill={activePulse ? '#1c4961' : C.panel}
              stroke={activePulse ? C.lime : C.line}
              strokeWidth={activePulse ? 2.5 : 1.5}
            />
            {tx(968, y + 39, `Step 0${i + 1}  ·  ${st}`, 25, activePulse ? C.lime : C.ink, 750)}
            {tx(1750, y + 39, '持续生成 Token', 21, C.sky, 700, 'end')}
          </g>
        );
      })}

      <g opacity={ease(f, 165, 30)}>
        <rect x="936" y="772" width="844" height="114" rx="14" fill={C.panel} stroke={C.teal} strokeWidth="2" />
        {tx(964, 818, 'Vera Rubin 响应：36 颗 Vera CPU + 20.7 TB HBM4 + 260 TB/s NVLink 6', 21, C.teal, 800)}
        {tx(964, 862, '“在 AI 工厂里，如果 CPU 或显存跟不上导致 GPU 空转，每一秒都在亏钱。”', 20, C.ink, 650)}
      </g>
    </RestShell>
  );
}

// 06B: Dedicated Full-Stage Slide for $390B Supply Commitments
function Ch06CommitmentsShowcase({meta, startSec, totalSec}: {meta: RestChapterMeta; startSec: number; totalSec: number}) {
  const f = useCurrentFrame();
  const zoom = interpolate(f, [0, 360], [1.0, 1.04], {extrapolateRight: 'clamp'});
  const img = (
    <div
      style={{
        position: 'absolute',
        left: 100,
        top: 266,
        width: 1720,
        height: 672,
        borderRadius: 18,
        overflow: 'hidden',
        border: `2px solid ${C.amber}`,
        background: '#0b0e14',
        opacity: ease(f, 6, 24),
      }}
    >
      <Img
        src={staticFile(restMedia.commitments)}
        style={{width: '100%', height: '100%', objectFit: 'contain', transform: `scale(${zoom})`}}
      />
    </div>
  );

  return <RestShell meta={meta} startSec={startSec} totalSec={totalSec} overlayLayer={img}>{null}</RestShell>;
}

// UPGRADED 06C: Big-4 Hyperscaler CapEx (AMZN, GOOG, META, MSFT) + CapEx * A * B * C Funnel
export function Ch06Big4Capex({meta, startSec, totalSec}: {meta: RestChapterMeta; startSec: number; totalSec: number}) {
  const f = useCurrentFrame();

  const funnelStages = [
    {w: 668, label: '云巨头总资本开支 CapEx', sub: '含土地、机房建筑、变电站与通用服务器', col: C.sky},
    {w: 590, label: '× A：AI 基础设施投入占比', sub: '剔除传统云计算与办公固定资产', col: C.teal},
    {w: 516, label: '× B：可服务加速计算与高速网络池', sub: 'GPU / CPU / NVLink / InfiniBand / Spectrum-X', col: C.lime},
    {w: 446, label: '× C：转化为英伟达实际确认收入', sub: '扣除自研 ASIC 分流及交付确认时间差', col: C.amber},
  ];

  return (
    <RestShell meta={meta} startSec={startSec} totalSec={totalSec}>
      {/* Left: Big 4 Verified SEC 10-Q CapEx */}
      <rect x="100" y="274" width="940" height="646" rx="16" fill={C.panelDeep} stroke={C.line} strokeWidth="2" />
      {tx(140, 334, '四大云巨头 SEC 10-Q 资本开支（截至 2026.09.30）', 28, C.sky, 800)}

      {big4Capex9M.map((row, i) => {
        const y = 374 + i * 132;
        const p = ease(f, 14 + i * 24, 42);
        const maxW = 460;
        const wPrior = (row.priorB / 185) * maxW * p;
        const wCur = (row.currentB / 185) * maxW * p;
        const col = tintMap[row.tint];
        return (
          <g key={row.name}>
            {tx(140, y + 32, row.name, 25, C.ink, 800)}
            {tx(140, y + 66, `${row.source} · 同比 ${row.yoy}`, 21, col, 750)}

            <rect x="396" y={y + 8} width={wPrior} height="26" rx="5" fill={C.sky} fillOpacity=".45" />
            <g opacity={ease(f, 40 + i * 24, 18)}>{tx(396 + wPrior + 10, y + 29, `$${row.priorB.toFixed(1)}B`, 20, C.dim, 700)}</g>

            <rect x="396" y={y + 42} width={wCur} height="34" rx="6" fill={col} />
            <g opacity={ease(f, 52 + i * 24, 18)}>{tx(396 + wCur + 12, y + 68, `$${row.currentB.toFixed(1)}B`, 27, col, 850)}</g>
          </g>
        );
      })}

      {/* Right: CapEx * A * B * C Funnel */}
      <rect x="1076" y="274" width="744" height="646" rx="16" fill={C.panelDeep} stroke={C.lime} strokeWidth="2" />
      {tx(1448, 334, '严谨传导模型：Revenue = CapEx × A × B × C', 26, C.lime, 800, 'middle')}

      {funnelStages.map((st, i) => {
        const y = 376 + i * 130;
        const p = ease(f, 48 + i * 32, 30);
        const x = 1448 - st.w / 2;
        return (
          <g key={st.label} opacity={p} transform={`translate(0 ${16 * (1 - p)})`}>
            <rect x={x} y={y} width={st.w} height="102" rx="14" fill={C.panel} stroke={st.col} strokeWidth="2" />
            {tx(1448, y + 44, st.label, 23, st.col, 850, 'middle')}
            {tx(1448, y + 80, st.sub, 18, C.ink, 600, 'middle')}
          </g>
        );
      })}
    </RestShell>
  );
}

// 06D: Jevons Paradox & 5-Factor Demand
function Ch06Jevons({meta, startSec, totalSec}: {meta: RestChapterMeta; startSec: number; totalSec: number}) {
  const f = useCurrentFrame();
  const baseBar = 220 * ease(f, 24, 42);
  const nextBar = 440 * ease(f, 84, 54);

  const factors = [
    {k: 'AI 用户数', v: '+50%', c: C.sky},
    {k: '使用频率', v: '+40%', c: C.sky},
    {k: '单任务算力', v: '2.0×', c: C.teal},
    {k: '硬件效率', v: '÷ 2.0×', c: C.amber},
    {k: '份额留存', v: '90%', c: C.lime},
  ];

  return (
    <RestShell meta={meta} startSec={startSec} totalSec={totalSec}>
      <rect x="100" y="274" width="840" height="644" rx="16" fill={C.panelDeep} stroke={C.lime} strokeWidth="2" />
      {tx(140, 336, '杰文斯悖论模拟（推理成本 vs 总支出）', 30, C.lime, 800)}

      <g opacity={ease(f, 12, 24)}>
        <rect x="140" y="366" width="365" height="122" rx="14" fill={C.panel} stroke={C.sky} />
        {tx(168, 412, '单位推理成本下降', 24, C.dim, 700)}
        {tx(168, 468, '−80%', 52, C.sky, 850)}
        <rect x="535" y="366" width="365" height="122" rx="14" fill={C.panel} stroke={C.lime} />
        {tx(563, 412, '推理调用量扩张', 24, C.dim, 700)}
        {tx(563, 468, '10×', 52, C.lime, 850)}
      </g>

      {tx(140, 560, '原始推理支出（假设基准）', 25, C.dim, 700)}
      <rect x="140" y="580" width={baseBar} height="56" rx="10" fill={C.sky} fillOpacity=".82" />
      <g opacity={ease(f, 52, 20)}>{tx(140 + baseBar + 16, 618, '$100B', 34, C.ink, 850)}</g>

      {tx(140, 704, '成本下降 80% + 用量 10× 后总支出', 25, C.lime, 750)}
      <rect x="140" y="724" width={nextBar} height="64" rx="10" fill={C.lime} />
      <g opacity={ease(f, 120, 22)}>{tx(140 + nextBar + 16, 767, '$200B (+100%)', 36, C.lime, 850)}</g>

      {tx(140, 864, '关键结论：只要 Agent 用量弹性大于降本速度，总算力开支仍将翻倍', 23, C.dim, 650)}

      <rect x="976" y="274" width="844" height="644" rx="16" fill={C.panelDeep} stroke={C.line} strokeWidth="2" />
      {tx(1016, 336, 'AI 算力需求公式（简化情景模拟）', 30, C.sky, 800)}

      {factors.map((item, i) => {
        const y = 374 + i * 74;
        const p = ease(f, 36 + i * 24, 28);
        return (
          <g key={item.k} opacity={p} transform={`translate(${18 * (1 - p)} 0)`}>
            <rect x="1016" y={y} width="764" height="60" rx="10" fill={C.panel} stroke={C.line} />
            {tx(1046, y + 39, item.k, 26, C.ink, 750)}
            {tx(1750, y + 40, item.v, 32, item.c, 850, 'end')}
          </g>
        );
      })}

      <g opacity={ease(f, 178, 30)} transform={`translate(0 ${14 * (1 - ease(f, 178, 30))})`}>
        <rect x="1016" y="766" width="764" height="118" rx="14" fill="#133a47" stroke={C.lime} strokeWidth="2.5" />
        {tx(1046, 814, 'NVDA 潜在需求指数', 26, C.dim, 750)}
        {tx(1046, 858, '行业需求 2.10× · 90% 份额留存', 21, C.sky, 650)}
        {tx(1750, 842, '1.89× (+89%)', 44, C.lime, 850, 'end')}
      </g>
    </RestShell>
  );
}

// 07A: 4 Disclosed SEC Risks
function Ch07Risks({meta, startSec, totalSec}: {meta: RestChapterMeta; startSec: number; totalSec: number}) {
  const f = useCurrentFrame();

  return (
    <RestShell meta={meta} startSec={startSec} totalSec={totalSec}>
      {disclosedRisks.map((risk, i) => {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const x = 100 + col * 880;
        const y = 282 + row * 322;
        const p = ease(f, 12 + i * 34, 32);
        const accent = tintMap[risk.tone];
        return (
          <g key={risk.title} opacity={p} transform={`translate(0 ${18 * (1 - p)})`}>
            <rect x={x} y={y} width="840" height="288" rx="16" fill={C.panelDeep} stroke={accent} strokeWidth="2" />
            <rect x={x} y={y} width="10" height="288" rx="5" fill={accent} />
            {tx(x + 36, y + 50, risk.tag, 24, accent, 750)}
            {tx(x + 804, y + 58, risk.metric, 42, accent, 850, 'end')}
            {tx(x + 36, y + 124, risk.title, 38, C.ink, 850)}
            <line x1={x + 36} y1={y + 158} x2={x + 804} y2={y + 158} stroke={C.line} strokeOpacity=".7" />
            <foreignObject x={x + 36} y={y + 178} width="768" height="90">
              <div style={{color: C.dim, fontSize: 25, lineHeight: 1.45, fontWeight: 600}}>{risk.detail}</div>
            </foreignObject>
          </g>
        );
      })}
    </RestShell>
  );
}

// NEW 07B: S11 Deep Balance-Sheet Audit — $81B AR DSO Stress Test + $109.7B AI Equity Portfolio
function Ch07S11Audit({meta, startSec, totalSec}: {meta: RestChapterMeta; startSec: number; totalSec: number}) {
  const f = useCurrentFrame();
  const arBar1 = 174 * ease(f, 16, 36);
  const arBar2 = 365 * ease(f, 40, 44);
  const eqBar1 = 190 * ease(f, 60, 36);
  const eqBar2 = 580 * ease(f, 88, 48);

  return (
    <RestShell meta={meta} startSec={startSec} totalSec={totalSec}>
      {/* Left: $81B Accounts Receivable Myth-Busting via DSO */}
      <rect x="100" y="274" width="840" height="646" rx="16" fill={C.panelDeep} stroke={C.teal} strokeWidth="2" />
      {tx(140, 334, '空头质疑排雷：810 亿应收账款是塞渠道吗？', 29, C.teal, 800)}

      {tx(140, 398, 'FY26 末应收', 23, C.dim, 700)}
      <rect x="306" y="372" width={arBar1} height="36" rx="7" fill={C.sky} fillOpacity=".7" />
      {tx(306 + arBar1 + 12, 398, `$${s11Audit.arFy26B.toFixed(1)}B`, 25, C.ink, 800)}

      {tx(140, 462, '27-Q3 应收', 23, C.ink, 750)}
      <rect x="306" y="434" width={arBar2} height="42" rx="7" fill={C.amber} />
      {tx(306 + arBar2 + 12, 464, `$${s11Audit.arQ327B.toFixed(1)}B (+111%)`, 26, C.amber, 850)}

      <g opacity={ease(f, 96, 32)} transform={`translate(0 ${16 * (1 - ease(f, 96, 32))})`}>
        <rect x="140" y="518" width="760" height="236" rx="14" fill={C.panel} stroke={C.lime} strokeWidth="2.5" />
        {tx(172, 568, '机构验真：计算应收账款周转天数（DSO）', 26, C.lime, 800)}
        {tx(172, 646, `≈ ${s11Audit.dsoDays.toFixed(1)} 天`, 74, C.lime, 900)}
        {tx(536, 622, '$81.0B 应收 ÷ $115.8B 单季营收', 23, C.ink, 700)}
        {tx(536, 660, '× 91 天 = 约两个月正常商业账期', 23, C.sky, 700)}
        {tx(172, 722, '结论：营收同比翻倍 (+103%)，应收翻倍完全匹配业务体量，账期健康', 21, C.dim, 650)}
      </g>

      {tx(140, 842, '持续跟踪点：后续季度回款节奏与大客户账龄集中度 (S11)', 22, C.dim, 600)}

      {/* Right: $109.7B AI Ecosystem Equity Empire & $25.5B Unrealized Gain Adjustment */}
      <rect x="976" y="274" width="844" height="646" rx="16" fill={C.panelDeep} stroke={C.sky} strokeWidth="2" />
      {tx(1016, 334, '千亿 AI 生态股权版图与盈利含金量（S11）', 29, C.sky, 800)}

      {tx(1016, 404, 'FY26 末股权持仓合计：$35.1B', 23, C.dim, 700)}
      <rect x="1016" y="422" width={eqBar1} height="34" rx="7" fill={C.sky} fillOpacity=".65" />

      {tx(1016, 504, `FY27 Q3 股权持仓跃升至：$${s11Audit.totalEquityPortfolioB.toFixed(1)}B（9 个月翻 3.1×）`, 24, C.lime, 800)}
      <rect x="1016" y="524" width={eqBar2 * (65.5 / 109.7)} height="44" rx="7" fill={C.lime} />
      <rect x={1016 + eqBar2 * (65.5 / 109.7) + 6} y="524" width={eqBar2 * (44.2 / 109.7)} height="44" rx="7" fill={C.sky} />
      {tx(1016, 602, `非上市 AI 独角兽股权 $${s11Audit.nonMarketableQ327B.toFixed(1)}B   +   上市股权 $${s11Audit.marketableEqQ327B.toFixed(1)}B`, 22, C.ink, 700)}

      <g opacity={ease(f, 132, 32)}>
        <rect x="1016" y="646" width="764" height="232" rx="14" fill={C.panel} stroke={C.amber} strokeWidth="2" />
        {tx(1048, 696, '专业穿透：剔除账面浮盈看真实经营现金流', 25, C.amber, 800)}
        {tx(1048, 768, `−$${s11Audit.equityGain9MB.toFixed(1)}B`, 64, C.amber, 900)}
        {tx(1366, 744, 'FY27 前九个月股权净收益调减项', 23, C.ink, 750)}
        {tx(1366, 782, '已在经营现金流（OCF）中全额扣减', 22, C.sky, 700)}
        {tx(1048, 844, '双重意义：千亿资本深度绑定下游生态，且 $48.3B 单季 OCF 纯度极高', 21, C.dim, 650)}
      </g>
    </RestShell>
  );
}

// 07C: Gross Margin Trend
export function Ch07MarginTrend({meta, startSec, totalSec}: {meta: RestChapterMeta; startSec: number; totalSec: number}) {
  const f = useCurrentFrame();
  const pts = grossMarginTrend.map((row, i) => {
    const x = 220 + i * 212;
    const y = 800 - ((row.gm - 65) / 15) * 410;
    return {x, y, ...row};
  });
  const pathD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x} ${p.y}`).join(' ');
  const lineP = ease(f, 14, 72);

  return (
    <RestShell meta={meta} startSec={startSec} totalSec={totalSec}>
      <rect x="100" y="274" width="1140" height="644" rx="16" fill={C.panelDeep} stroke={C.line} strokeWidth="2" />
      {tx(144, 336, 'GAAP 毛利率趋势 vs FY27 Q4 指引中值（%）', 30, C.sky, 750)}

      {[65, 70, 75, 80].map((tick) => {
        const y = 800 - ((tick - 65) / 15) * 410;
        return (
          <g key={tick}>
            <line x1="176" y1={y} x2="1190" y2={y} stroke={C.line} strokeOpacity=".55" />
            {tx(164, y + 7, `${tick}%`, 22, C.dim, 600, 'end')}
          </g>
        );
      })}

      <path
        d={pathD}
        pathLength={1}
        stroke={C.lime}
        strokeWidth="7"
        fill="none"
        strokeDasharray="1"
        strokeDashoffset={1 - lineP}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {pts.map((pt, i) => (
        <g key={pt.period} opacity={ease(f, 24 + i * 20, 20)}>
          <circle cx={pt.x} cy={pt.y} r="11" fill={pt.isGuide ? C.amber : C.lime} stroke={C.bg} strokeWidth="3" />
          {tx(pt.x, pt.y - 24, `${pt.gm.toFixed(1)}%`, 30, pt.isGuide ? C.amber : C.ink, 850, 'middle')}
          {tx(pt.x, 858, pt.isGuide ? '27-Q4 指引' : pt.period, 24, pt.isGuide ? C.amber : C.dim, 700, 'middle')}
        </g>
      ))}

      {[
        {tag: 'FY27 Q3 实际 · S02', val: '74.8%', note: '维持半导体行业顶尖定价权与毛利水平', tint: C.lime},
        {tag: 'FY27 Q4 指引 · S03', val: '71–72%', note: '新架构切换与整机爬坡短期拉低约 3 个百分点', tint: C.amber},
        {tag: 'FY28 管理层预期 · S48', val: '72–73%', note: '若未来连续跌破 70% 且伴随增速放缓则需重估护城河', tint: C.sky},
      ].map((card, i) => {
        const y = 274 + i * 222;
        const p = ease(f, 50 + i * 40, 30);
        return (
          <g key={card.tag} opacity={p} transform={`translate(${20 * (1 - p)} 0)`}>
            <rect x="1276" y={y} width="544" height="198" rx="16" fill={C.panelDeep} stroke={card.tint} strokeWidth="2" />
            {tx(1308, y + 46, card.tag, 24, C.dim, 700)}
            {tx(1308, y + 116, card.val, 58, card.tint, 850)}
            {tx(1308, y + 168, card.note, 21, C.ink, 600)}
          </g>
        );
      })}
    </RestShell>
  );
}

// 08A: Forward Valuation & Annual FCF
export function Ch08Valuation({meta, startSec, totalSec}: {meta: RestChapterMeta; startSec: number; totalSec: number}) {
  const f = useCurrentFrame();
  const baseY = 826;
  const maxFcf = 105;
  const maxH = 360;

  return (
    <RestShell meta={meta} startSec={startSec} totalSec={totalSec}>
      <rect x="100" y="274" width="900" height="644" rx="16" fill={C.panelDeep} stroke={C.lime} strokeWidth="2" />
      <rect x="1036" y="274" width="784" height="644" rx="16" fill={C.panelDeep} stroke={C.line} strokeWidth="2" />

      {tx(144, 336, '核心估值锚点（2026.12.04 收盘 $138.81）', 31, C.sky, 750)}
      {[
        {label: 'FY2028E 前瞻市盈率', val: `${restValuation.forwardPE.toFixed(1)}×`, note: '基于分析师共识 EPS $16.61 (S49)', color: C.lime},
        {label: 'FY2028 管理层增速预期', val: `约 +${restValuation.fy28RevenueGrowthPct}%`, note: '全年毛利率预期 72–73% (S48)', color: C.sky},
        {label: '隐含前瞻 PEG', val: `≈ ${restValuation.impliedPeg.toFixed(2)}`, note: '高成长 + 超高毛利 + 8.4× 低倍数', color: C.teal},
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
      {restValuation.annualFcfB.map((row, i) => {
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
    </RestShell>
  );
}

// 08B: Bear/Base/Bull + EPS x PE Sensitivity Heatmap
export function Ch08Scenarios({meta, startSec, totalSec}: {meta: RestChapterMeta; startSec: number; totalSec: number}) {
  const f = useCurrentFrame();
  const refPrice = restValuation.closePrice;

  return (
    <RestShell meta={meta} startSec={startSec} totalSec={totalSec}>
      <rect x="100" y="274" width="760" height="644" rx="16" fill={C.panelDeep} stroke={C.line} strokeWidth="2" />
      {tx(138, 336, 'FY2030 三情景理论股价（演示假设）', 29, C.sky, 800)}
      {tx(138, 374, `参考当前收盘价：$${refPrice.toFixed(2)}`, 24, C.dim, 650)}

      {valuationScenarios.map((sc, i) => {
        const y = 424 + i * 158;
        const p = ease(f, 18 + i * 32, 46);
        const w = (sc.price / 500) * 510 * p;
        const col = tintMap[sc.tone];
        return (
          <g key={sc.name}>
            {tx(138, y + 32, `${sc.name}  ·  营收 ${sc.rev} / EPS ${sc.eps} / ${sc.pe}`, 24, C.ink, 750)}
            <rect x="138" y={y + 50} width="684" height="58" rx="10" fill={C.panel} />
            <rect x="138" y={y + 50} width={w} height="58" rx="10" fill={col} />
            <g opacity={ease(f, 52 + i * 32, 20)}>
              {tx(138 + w + 16, y + 90, `$${sc.price}`, 38, col, 850)}
            </g>
          </g>
        );
      })}

      <rect x="896" y="274" width="924" height="644" rx="16" fill={C.panelDeep} stroke={C.lime} strokeWidth="2" />
      {tx(934, 334, 'EPS × 退出 PE 估值敏感性热力图', 29, C.lime, 800)}

      {tx(980, 392, 'EPS \\ PE', 22, C.dim, 750, 'middle')}
      {heatmapPe.map((pe, c) => tx(1110 + c * 144, 392, `${pe}×`, 25, C.sky, 800, 'middle'))}

      {heatmapEps.map((eps, r) => {
        const y = 414 + r * 74;
        const rowP = ease(f, 24 + r * 18, 28);
        return (
          <g key={eps} opacity={rowP}>
            {tx(980, y + 44, `$${eps}`, 26, C.ink, 800, 'middle')}
            {heatmapPe.map((pe, c) => {
              const val = eps * pe;
              const isDown = val < refPrice;
              const isHigh = val >= refPrice * 1.3;
              const bg = isDown ? '#3b1e29' : isHigh ? '#194534' : '#153954';
              const stroke = isDown ? C.red : isHigh ? C.lime : C.sky;
              const fg = isDown ? C.red : isHigh ? C.lime : C.ink;
              const x = 1044 + c * 144;
              return (
                <g key={`${eps}-${pe}`}>
                  <rect x={x} y={y} width="132" height="62" rx="8" fill={bg} stroke={stroke} strokeOpacity=".75" strokeWidth="1.5" />
                  {tx(x + 66, y + 40, `$${val}`, 27, fg, 850, 'middle')}
                </g>
              );
            })}
          </g>
        );
      })}

      <rect x="934" y="874" width="18" height="18" rx="4" fill="#3b1e29" stroke={C.red} />
      {tx(962, 890, '低于当前价', 21, C.dim)}
      <rect x="1110" y="874" width="18" height="18" rx="4" fill="#153954" stroke={C.sky} />
      {tx(1138, 890, '0–30% 上涨', 21, C.dim)}
      <rect x="1296" y="874" width="18" height="18" rx="4" fill="#194534" stroke={C.lime} />
      {tx(1324, 890, '30% 以上上涨空间', 21, C.lime, 750)}
    </RestShell>
  );
}

// NEW 09A: Signature Hobite 7-Dimension Scorecard + Risk Override Mechanism
function Ch09Scorecard({meta, startSec, totalSec}: {meta: RestChapterMeta; startSec: number; totalSec: number}) {
  const f = useCurrentFrame();

  const overrides = [
    '01 · 正式 10-Q 出现重大历史财务重述或审计非标意见',
    '02 · 出口合规审查演变为结构性禁售或重大处罚',
    '03 · 四大云巨头同步下调 AI CapEx 且毛利率连续跌破 70%',
    '04 · 主流前沿训练/推理框架实现零损耗跨芯片迁移',
  ];

  return (
    <RestShell meta={meta} startSec={startSec} totalSec={totalSec}>
      {/* Left: Multi-factor Scorecard */}
      <rect x="100" y="274" width="1020" height="646" rx="16" fill={C.panelDeep} stroke={C.lime} strokeWidth="2" />
      {tx(140, 336, 'Hobite 72 股池断层第 1 名（内部研究模型）', 29, C.sky, 800)}
      {tx(1080, 342, `${hobiteTotalScore.toFixed(1)} / 100`, 46, C.lime, 900, 'end')}

      {hobiteScorecard.map((item, i) => {
        const y = 378 + i * 74;
        const p = ease(f, 12 + i * 18, 36);
        const col = tintMap[item.tint];
        const w = (item.score / 100) * 480 * p;
        return (
          <g key={item.dim}>
            {tx(140, y + 36, item.dim, 24, C.ink, 750)}
            <rect x="510" y={y + 8} width="480" height="36" rx="8" fill={C.panel} />
            <rect x="510" y={y + 8} width={w} height="36" rx="8" fill={col} />
            <g opacity={ease(f, 34 + i * 18, 16)}>
              {tx(1080, y + 36, String(item.score), 28, col, 850, 'end')}
            </g>
          </g>
        );
      })}

      {/* Right: Risk Override Box */}
      <rect x="1156" y="274" width="664" height="646" rx="16" fill="#211726" stroke={C.red} strokeWidth="2.5" />
      <rect x="1156" y="274" width="664" height="9" rx="4" fill={C.red} />
      {tx(1194, 340, 'RISK OVERRIDE · 一票否决红线', 30, C.red, 850)}
      {tx(1194, 382, '以下任一条件触发时，无视加权高分立即重估逻辑：', 22, C.dim, 650)}

      {overrides.map((rule, i) => {
        const y = 424 + i * 112;
        const p = ease(f, 70 + i * 28, 28);
        return (
          <g key={rule} opacity={p} transform={`translate(${20 * (1 - p)} 0)`}>
            <rect x="1194" y={y} width="588" height="92" rx="12" fill="#2c1d31" stroke={C.red} strokeOpacity=".65" />
            <foreignObject x="1218" y={y + 16} width="542" height="64">
              <div style={{color: C.ink, fontSize: 21, lineHeight: 1.38, fontWeight: 650}}>{rule}</div>
            </foreignObject>
          </g>
        );
      })}
    </RestShell>
  );
}

// 09B: Final Bull Verdict with Jensen Stage Photo
function Ch09Verdict({meta, startSec, totalSec}: {meta: RestChapterMeta; startSec: number; totalSec: number}) {
  const f = useCurrentFrame();
  const zoom = interpolate(f, [0, 420], [1.0, 1.05], {extrapolateRight: 'clamp'});
  const stage = (
    <div
      style={{
        position: 'absolute',
        left: 100,
        top: 274,
        width: 620,
        height: 644,
        borderRadius: 16,
        overflow: 'hidden',
        border: `2px solid ${C.lime}`,
        opacity: ease(f, 6, 26),
      }}
    >
      <Img
        src={staticFile(restMedia.jensenStage)}
        style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', transform: `scale(${zoom})`}}
      />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(8,20,31,0.05) 55%, rgba(8,20,31,0.92) 100%)',
        }}
      />
    </div>
  );

  return (
    <RestShell meta={meta} startSec={startSec} totalSec={totalSec} mediaLayer={stage}>
      <g opacity={ease(f, 18, 26)}>
        <foreignObject x="128" y="718" width="564" height="175">
          <div style={{color: C.ink, fontSize: 22, lineHeight: 1.4, fontWeight: 700}}>
            {restQuotes[0].quote}
            <div style={{color: C.lime, fontSize: 20, marginTop: 10}}>— Jensen Huang · NVIDIA CEO</div>
          </div>
        </foreignObject>
      </g>

      {buySummaryPillars.map((pillar, i) => {
        const col = i % 2;
        const row = Math.floor(i / 2);
        const x = 756 + col * 542;
        const y = 274 + row * 332;
        const p = ease(f, 24 + i * 32, 30);
        const accent = tintMap[pillar.tint];
        return (
          <g key={pillar.num} opacity={p} transform={`translate(0 ${18 * (1 - p)})`}>
            <rect x={x} y={y} width="522" height="312" rx="16" fill={C.panelDeep} stroke={accent} strokeWidth="2" />
            <rect x={x} y={y} width="522" height="8" rx="4" fill={accent} />
            {tx(x + 30, y + 60, `${pillar.num}  ·  ${pillar.title}`, 30, C.dim, 750)}
            {tx(x + 30, y + 168, pillar.val, 52, accent, 850)}
            {tx(x + 30, y + 252, pillar.sub, 25, C.ink, 650)}
          </g>
        );
      })}
    </RestShell>
  );
}

const chapterRenderers: Record<string, React.FC<{meta: RestChapterMeta; startSec: number; totalSec: number}>> = {
  'ch03-rack': Ch03RackShowcase,
  'ch03-tech': Ch03Tech,
  'ch03-roadmap': Ch03Roadmap,
  'ch04-moats': Ch04Moats,
  'ch05-competition': Ch05Competition,
  'ch05-iceberg': Ch05Iceberg,
  'ch06-agent-tokens': Ch06AgentTokens,
  'ch06-commitments': Ch06CommitmentsShowcase,
  'ch06-big4-capex': Ch06Big4Capex,
  'ch06-jevons': Ch06Jevons,
  'ch07-risks': Ch07Risks,
  'ch07-s11-audit': Ch07S11Audit,
  'ch07-margin': Ch07MarginTrend,
  'ch08-valuation': Ch08Valuation,
  'ch08-scenarios': Ch08Scenarios,
  'ch09-scorecard': Ch09Scorecard,
  'ch09-verdict': Ch09Verdict,
};

function renderRestSequences(offsetSec: number, totalSec: number) {
  let cursor = offsetSec;
  let seenChapter = '';
  const elements: React.ReactNode[] = [];

  for (const meta of restChapters) {
    if (meta.chapterNum !== seenChapter) {
      seenChapter = meta.chapterNum;
      const bumperStart = cursor;
      cursor += bumperSeconds;
      const info = restBumperInfo[meta.chapterNum];
      const chBodySec = restChapters
        .filter((m) => m.chapterNum === meta.chapterNum)
        .reduce((sum, m) => sum + m.seconds, 0);

      elements.push(
        <Sequence
          key={`bumper-${meta.chapterNum}`}
          name={`Chapter ${meta.chapterNum} Bumper`}
          from={bumperStart * 30}
          durationInFrames={bumperSeconds * 30}
        >
          <ChapterBumper
            num={meta.chapterNum}
            title={info.title}
            question={info.question}
            startSec={bumperStart}
            totalSec={totalSec}
          />
        </Sequence>,
      );

      elements.push(
        <Sequence
          key={`audio-${meta.chapterNum}`}
          name={`Audio · Ch${meta.chapterNum}`}
          from={cursor * 30}
          durationInFrames={chBodySec * 30}
        >
          <Audio src={staticFile(`NvNarrativeCH_mastered/ch${meta.chapterNum}.wav`)} />
        </Sequence>,
      );
    }

    const startSec = cursor;
    cursor += meta.seconds;
    const View = chapterRenderers[meta.id];
    elements.push(
      <Sequence key={meta.id} name={`${meta.chapter} · ${meta.title}`} from={startSec * 30} durationInFrames={meta.seconds * 30}>
        <View meta={meta} startSec={startSec} totalSec={totalSec} />
      </Sequence>,
    );
  }

  return elements;
}

export function NVDAStudyCh03To09() {
  return <AbsoluteFill>{renderRestSequences(0, restTotalSeconds)}</AbsoluteFill>;
}

export const fullLongformSeconds = ch01To02TotalSeconds + restTotalSeconds;

export function NVDAStudyFull() {
  return (
    <AbsoluteFill>
      <Sequence durationInFrames={ch01To02TotalSeconds * 30} name="00–02 悬念开场 + 片头 + 暴跌与龙头">
        <NVDAStudyCh01To02 />
      </Sequence>
      {renderRestSequences(ch01To02TotalSeconds, fullLongformSeconds)}
    </AbsoluteFill>
  );
}

export {HobiteIntro};
