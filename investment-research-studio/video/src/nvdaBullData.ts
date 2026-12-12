import quarterlyRaw from './nvdaQuarterly.json' with {type: 'json'};

export type BullSceneMeta = {
  id: string;
  series: string;
  title: string;
  seconds: number;
  sources: string;
};

export const bullIntroSeconds = 5;

export const bullMedia = {
  priceChart: 'NvdaBull/NVDA_2026-11-20_10-52-32.png',
  sankeyQ324: 'NvdaBull/nvda_sankey_q32024.png',
  commitments: 'NvdaBull/nvidia-supply-related-commitments-fy2025-fy2027.webp',
  pcbPhoto: 'NvdaBull/nvidia-1201077_1280.jpg',
  jensenStage: 'NvdaBull/IMG_6589-1920x1440.webp',
} as const;

// Full 12 consecutive quarters: 24-Q4 -> 27-Q3 (USD millions)
export const quarterlySeries = quarterlyRaw.map((row) => ({
  period: row.period,
  revB: row.revenue / 1000,
  ocfB: row.ocf / 1000,
  fcfB: row.fcf / 1000,
}));

export const bullProjections = {
  fy28RevenueGrowthPct: 75, // S48 management outlook
  fy28GrossMarginRange: '72–73%', // S48 management outlook
  fy28ConsensusEps: 16.61, // S49 analyst consensus
  closePrice: 138.81, // S39 / S40 (2026-12-04)
  peakClose: 230.36, // S39 (2026-09-04)
  marketCapT: 3.35, // S47
  forwardPE: 138.81 / 16.61, // ≈ 8.36x
  impliedPeg: (138.81 / 16.61) / 75, // ≈ 0.11
  annualFcfB: [
    {year: 'FY24', fcfB: 26.9},
    {year: 'FY25', fcfB: 60.7},
    {year: 'FY26', fcfB: 96.6},
  ],
} as const;

// Official rack-scale specifications: GB200 NVL72 (S52) vs Vera Rubin NVL72 (S53 / S56)
export const techComparison = [
  {
    metric: '整柜显存容量',
    gb200Label: '13.8 TB HBM3e',
    rubinLabel: '20.7 TB HBM4',
    gb200Val: 13.8,
    rubinVal: 20.7,
    gain: '+50%',
  },
  {
    metric: '单卡显存带宽',
    gb200Label: '8.0 TB/s',
    rubinLabel: '19.2 TB/s (整柜 1.4 PB/s)',
    gb200Val: 8.0,
    rubinVal: 19.2,
    gain: '2.4×',
  },
  {
    metric: 'NVLink 聚合带宽',
    gb200Label: '130 TB/s (NVLink 5)',
    rubinLabel: '260 TB/s (NVLink 6)',
    gb200Val: 130,
    rubinVal: 260,
    gain: '2.0×',
  },
  {
    metric: '整柜 FP4 推理算力',
    gb200Label: '1.44 Exaflops',
    rubinLabel: '3.60 Exaflops (NVFP4)',
    gb200Val: 1.44,
    rubinVal: 3.6,
    gain: '2.5×',
  },
] as const;

export const industryQuotes = [
  {
    speaker: 'Jensen Huang · NVIDIA CEO',
    source: 'AI Factory Economics · Earnings Commentary',
    quote: '“Customers are not buying servers — they are building AI factories to generate tokens at the lowest cost and highest revenue.”',
    zhSummary: '客户买的不是服务器，而是能直接产出收益的 AI 工厂。',
    accent: 'lime' as const,
  },
  {
    speaker: 'Jensen Huang · 代际算力价值',
    source: 'Hopper → Blackwell → Vera Rubin',
    quote: '“Per-GW revenue opportunity expanded from ~$18B (Hopper) to $25B (Blackwell) to $40B (Vera Rubin).”',
    zhSummary: '每吉瓦数据中心的英伟达营收空间：180 亿 → 250 亿 → 400 亿美元。',
    accent: 'sky' as const,
  },
  {
    speaker: 'AWS EC2 P7 · 2026.12.01 上线',
    source: 'S55 · Vera Rubin Cloud Deployment',
    quote: 'AWS 首批上线 EC2 P7 Vera Rubin 集群；Alphabet ($132B) 与 Meta ($83B) 前九个月资本开支同步翻倍。',
    zhSummary: '云巨头真金白银下单，全栈生态锁定核心算力预算。',
    accent: 'teal' as const,
  },
] as const;

export const bullScenes: readonly BullSceneMeta[] = [
  {
    id: 'bull-window',
    series: 'NVDA  /  BUY THESIS',
    title: '长期主升浪中的深度折价窗口',
    seconds: 15,
    sources: 'S39 / S40 / S47 / S49 · TradingView 周线图（2026.11.20）· 收盘价截至 2026.12.04',
  },
  {
    id: 'bull-financials',
    series: 'NVDA  /  REVENUE · OCF · FCF',
    title: '12 季度业绩与现金流爆发 + FY28 预期',
    seconds: 18,
    sources: 'S02 / S11 / S13–S29 / S48 / S49 · 单季 Revenue / OCF / FCF（十亿美元）与管理层预期',
  },
  {
    id: 'bull-demand',
    series: 'NVDA  /  DEMAND VISIBILITY',
    title: '$390B 供应承诺：真实需求锁单',
    seconds: 14,
    sources: 'S03 / S50 / S51 · I/O Fund 供应承诺图表 · Alphabet / Meta 2026 前九个月现金流量表',
  },
  {
    id: 'bull-tech',
    series: 'NVDA  /  FULL-STACK TECH',
    title: '为什么地表最强：整柜代际碾压',
    seconds: 18,
    sources: 'S05 / S06 / S52 / S53 / S56 · GB200 NVL72 vs Vera Rubin NVL72 官方规格与 MLPerf v6.1',
  },
  {
    id: 'bull-quotes',
    series: 'NVDA  /  MARKET VOICES',
    title: '行业共识：AI 工厂经济学',
    seconds: 13,
    sources: 'S48 / S50 / S51 / S55 · 公开财报电话会与云厂商发布',
  },
  {
    id: 'bull-valuation',
    series: 'NVDA  /  VALUATION',
    title: '估值与前瞻倍数',
    seconds: 12,
    sources: 'S13 / S15 / S39 / S40 / S48 / S49 · 2026.12.04 收盘价与 FY2028E 共识预期',
  },
];

export const bullTotalSeconds = bullIntroSeconds + bullScenes.reduce((sum, s) => sum + s.seconds, 0);
