import quarterlyRaw from './nvdaQuarterly.json' with {type: 'json'};

export type LongformBeat = {
  id: string;
  chapter: string;
  title: string;
  seconds: number;
  sources: string;
  sourceIds: string[];
};

export const coldOpenSeconds = 19;
export const longformIntroSeconds = 23;
export const bumperSeconds = 2;

export const priceWindow = {
  startDate: '09.04',
  startClose: 230.36,
  endDate: '12.04',
  endClose: 138.81,
  marketCapTrillion: 3.35,
  dailyDropPct: -7.81,
  recentCloses: [
    {date: '11.27', close: 150.49},
    {date: '12.03', close: 150.57},
    {date: '12.04', close: 138.81},
  ],
} as const;

export const windowReturnPct = (priceWindow.endClose / priceWindow.startClose - 1) * 100;

export const quarterlyTrend = [
  ...quarterlyRaw
    .filter((row) => ['26-Q3', '26-Q4', '27-Q1', '27-Q2', '27-Q3'].includes(row.period))
    .map((row) => ({period: row.period, revenueM: row.revenue, isGuidance: false})),
  {period: '27-Q4E', revenueM: 130000, isGuidance: true},
];

export const q3Fy27 = {
  revenueM: 115844,
  priorYearRevenueM: 57006,
  dataCenterM: 107600,
  priorYearDataCenterM: 51215,
  grossProfitM: 86676,
  operatingIncomeM: 77520,
  netIncomeM: 65287,
  fcfM: 43777,
  rdM: 7454,
  sbcM: 2088,
} as const;

export const q3Fy27Derived = {
  revenueYoYPct: (q3Fy27.revenueM / q3Fy27.priorYearRevenueM - 1) * 100,
  dataCenterYoYPct: (q3Fy27.dataCenterM / q3Fy27.priorYearDataCenterM - 1) * 100,
  dataCenterSharePct: (q3Fy27.dataCenterM / q3Fy27.revenueM) * 100,
  otherRevenueM: q3Fy27.revenueM - q3Fy27.dataCenterM,
  otherSharePct: ((q3Fy27.revenueM - q3Fy27.dataCenterM) / q3Fy27.revenueM) * 100,
  grossMarginPct: (q3Fy27.grossProfitM / q3Fy27.revenueM) * 100,
  operatingMarginPct: (q3Fy27.operatingIncomeM / q3Fy27.revenueM) * 100,
  netMarginPct: (q3Fy27.netIncomeM / q3Fy27.revenueM) * 100,
  fcfMarginPct: (q3Fy27.fcfM / q3Fy27.revenueM) * 100,
  sbcPctRevenue: (q3Fy27.sbcM / q3Fy27.revenueM) * 100,
};

// Verified from financial_history.csv (S13, S14, S02)
export const rdHistory = [
  {period: 'FY24', rdB: 8.68, isRunRate: false},
  {period: 'FY25', rdB: 12.91, isRunRate: false},
  {period: 'FY26', rdB: 18.50, isRunRate: false},
  {period: 'FY27Q3 年化', rdB: (7454 * 4) / 1000, isRunRate: true},
] as const;

export const shareCountTrend = [
  {period: 'FY22', sharesB: 25.35},
  {period: 'FY24', sharesB: 24.94},
  {period: 'FY26', sharesB: 24.51},
  {period: '27-Q3', sharesB: 24.19},
] as const;

export const dcShareHistory = [
  {period: 'FY2024', totalM: 60922, dcM: 47525},
  {period: 'FY2025', totalM: 130497, dcM: 115186},
  {period: 'FY2026', totalM: 215938, dcM: 193737},
  {period: 'FY27 Q3', totalM: 115844, dcM: 107600},
].map((row) => ({
  ...row,
  sharePct: (row.dcM / row.totalM) * 100,
}));

export const chapter01Timeline = [
  {
    dateTag: '11.08 启动',
    title: '董事会启动独立调查',
    detail: '围绕管理层与合规事项展开独立核查',
    source: 'S04',
    tone: 'red' as const,
  },
  {
    dateTag: '11.12 公告',
    title: 'CEO 变动 · 临时接任',
    detail: '公布黄仁勋辞任 CEO，Colette Kress 任临时 CEO',
    source: 'S35',
    tone: 'red' as const,
  },
  {
    dateTag: '11.17 公告',
    title: 'FY2027 Q3 业绩翻倍',
    detail: '营收 $115.8B (+103%)，Q4 指引 $130B ± 3%',
    source: 'S02',
    tone: 'sky' as const,
  },
  {
    dateTag: '11.23 公告',
    title: '黄仁勋恢复 CEO 职务',
    detail: 'Form 8-K 公告 11.22 生效复任，但调查未结束',
    source: 'S35',
    tone: 'sky' as const,
  },
  {
    dateTag: '12.03 听证',
    title: '参议院银行委员会听证',
    detail: '提交书面证词，回应 AI 芯片出口管制',
    source: 'S46',
    tone: 'sky' as const,
  },
  {
    dateTag: '12.04 公告',
    title: 'NT 10-Q 延期与内控缺陷',
    detail: '披露内控重大缺陷，声明未导致历史财报错报',
    source: 'S04',
    tone: 'red' as const,
  },
] as const;

export const chapter01Beats: readonly LongformBeat[] = [
  {
    id: 'ch01-price',
    chapter: 'NVDA  /  01 暴跌与财报',
    title: '三个月回撤近四成',
    seconds: 15,
    sources: 'S39 / S40 / S47 · 2026.09.04 至 12.04 收盘价（不含股息）',
    sourceIds: ['S39', 'S40', 'S47'],
  },
  {
    id: 'ch01-earnings',
    chapter: 'NVDA  /  01 暴跌与财报',
    title: '财报仍在翻倍扩张',
    seconds: 15,
    sources: 'S02 / S15 / S16 / S17 / S18 · FY2027 Q3 为 8-K 未审计公告，10-Q 待披露',
    sourceIds: ['S02', 'S15', 'S16', 'S17', 'S18'],
  },
  {
    id: 'ch01-events',
    chapter: 'NVDA  /  01 暴跌与财报',
    title: '事件日与公告日时间线',
    seconds: 33,
    sources: 'S02 / S04 / S35 / S46 · 仅记录已披露事实，不推断单一跌因 · 截至 2026.12.05',
    sourceIds: ['S02', 'S04', 'S35', 'S46'],
  },
];

export const chapter02Beats: readonly LongformBeat[] = [
  {
    id: 'ch02-area',
    chapter: 'NVDA  /  02 龙头地位',
    title: '按收入拆解业务版图',
    seconds: 13,
    sources: 'S02 / S03 / S16 · FY2027 Q3 数据中心精确至 1 亿美元，其他项为差额推算',
    sourceIds: ['S02', 'S03', 'S16'],
  },
  {
    id: 'ch02-margins',
    chapter: 'NVDA  /  02 龙头地位',
    title: '盈利能力转化路径',
    seconds: 17,
    sources: 'S02 / S11 · FY2027 Q3 GAAP 未审计数据与自由现金流 · 十亿美元',
    sourceIds: ['S02', 'S11'],
  },
  {
    id: 'ch02-share-gap',
    chapter: 'NVDA  /  02 龙头地位',
    title: '数据中心占比跃升至 92.9%',
    seconds: 15,
    sources: 'S02 / S03 / S13 / S11 · FY2024–FY2027 Q3 业务结构与内部增速分化',
    sourceIds: ['S02', 'S03', 'S13', 'S11'],
  },
  {
    id: 'ch02-rd-buyback',
    chapter: 'NVDA  /  02 龙头地位',
    title: '年化 $30B 研发碾压 + 持续缩股回购',
    seconds: 18,
    sources: 'S02 / S13 / S14 · 研发支出、SBC 占比（1.8%）与拆股调整后稀释总股本',
    sourceIds: ['S02', 'S13', 'S14'],
  },
];

export function validateLongformBeats(beats: readonly LongformBeat[]): void {
  for (const beat of beats) {
    if (!beat.title.trim() || !Number.isInteger(beat.seconds) || beat.seconds < 1) {
      throw new Error('Invalid longform beat: ' + beat.id);
    }
    if (!beat.sourceIds.length || !beat.sourceIds.every((id) => /^S\d+$/.test(id))) {
      throw new Error('Invalid source IDs in longform beat: ' + beat.id);
    }
  }
}

export const chapter01Seconds = bumperSeconds + chapter01Beats.reduce((sum, b) => sum + b.seconds, 0);
export const chapter02Seconds = bumperSeconds + chapter02Beats.reduce((sum, b) => sum + b.seconds, 0);
export const ch01WithIntroSeconds = coldOpenSeconds + longformIntroSeconds + chapter01Seconds;
export const ch01To02TotalSeconds = ch01WithIntroSeconds + chapter02Seconds;
