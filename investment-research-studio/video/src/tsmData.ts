export const tsmPreviewBoardSeconds = 6;
export const tsmPreviewCount = 4;
export const tsmPreviewTotalSeconds = tsmPreviewBoardSeconds * tsmPreviewCount; // 24s (720 frames)

export const tsmWaterfall3Q26 = {
  q2FcfB: 287.36,
  ocfDeltaB: 136.41,
  ocfSharePct: 72.1,
  capexSavedB: 52.79, // 2Q26 496.00 -> 3Q26 443.21 (-52.79 spend = +52.79 FCF bridge)
  capexSharePct: 27.9,
  q3FcfB: 476.56,
  totalDeltaB: 189.2,
  qoqPct: 65.8,
  q2OcfB: 783.36,
  q3OcfB: 919.77,
  q2CapexB: 496.0,
  q3CapexB: 443.21,
} as const;

export const tsmSnapshot3Q26 = {
  revUsdB: 46.72,
  revTwdB: 1494.24,
  revYoyPct: 41.2,
  revQoqPct: 16.2,
  gmPct: 66.4,
  omPct: 58.7,
  epsTwd: 29.43,
  epsAdrUsd: 4.6,
  q4RevLowUsdB: 52.3,
  q4RevHighUsdB: 54.3,
  q4GmLowPct: 65.0,
  q4GmHighPct: 67.0,
  q4FxAssumed: 31.8,
  nov26RevTwdB: 561.91,
  nov26YoyPct: 63.5,
  ytd11mRevTwdB: 5047.52,
  ytd11mYoyPct: 45.3,
  fy26CapexGuideText: '$60B–$64B',
} as const;

export const tsmNodeMix3Q26 = [
  {node: '2nm (N2)', q2Pct: 3, q3Pct: 8, color: '#c5f267'},
  {node: '3nm (N3)', q2Pct: 30, q3Pct: 33, color: '#53e1cb'},
  {node: '5nm (N5)', q2Pct: 31, q3Pct: 28, color: '#67c8ff'},
  {node: '7nm (N7)', q2Pct: 11, q3Pct: 10, color: '#3b82f6'},
] as const; // Total <=7nm = 79% of wafer revenue

export const tsmDieModelIllustrative = {
  baseline: {grossDies: 120, yieldPct: 90, goodDies: 108, label: '较大晶粒 · 成熟良率'},
  shrunk: {grossDies: 180, yieldPct: 70, goodDies: 126, label: '微缩晶粒 · 爬坡良率'},
  extraGoodDies: 18,
} as const;

export const tsmCowosYieldIllustrative = {
  singleDieYieldPct: 95.0,
  dieCount: 4,
  fourDiePassPct: 81.5, // 0.95^4 = 81.45%
  assemblyPassPct: 98.0,
  finalCompoundPct: 79.8, // 81.45% * 0.98 = 79.82%
} as const;

export const tsmMarketAnchor = {
  asOfDate: '2026-12-11',
  tsmAdsUsd: 330.97,
  tw2330Twd: 2010.0,
  adsRatio: 5,
  fxUsdTwd: 31.8,
  twParityAdsUsd: 316.04,
  adrPremiumPct: 4.7,
  q3CashTwdB: 3621.89,
  q3DivPerShareTwd: 9.0,
} as const;

export const tsmValuationCases = [
  {
    id: 'bear',
    name: '下行 Bear',
    cond: 'AI 放缓 + 双供分流 · CAGR 6% · 15×',
    eps2031: 23.49,
    exitPrice: 352.35,
    div5y: 29.5,
    irrPct: 3.0,
    color: '#ff7f90',
  },
  {
    id: 'base',
    name: '基准 Base',
    cond: '指引兑现 + 先进节点按期 · CAGR 15% · 20×',
    eps2031: 35.3,
    exitPrice: 706.0,
    div5y: 36.8,
    irrPct: 18.1,
    color: '#c5f267',
  },
  {
    id: 'bull',
    name: '上行 Bull',
    cond: 'GPU + ASIC 共振放量 · CAGR 22% · 24×',
    eps2031: 47.43,
    exitPrice: 1138.32,
    div5y: 44.2,
    irrPct: 29.8,
    color: '#53e1cb',
  },
] as const;

export const tsmBaseBuyPrices = [
  {reqReturn: '8% 要求回报', buyUsd: 509.88},
  {reqReturn: '10% 要求回报', buyUsd: 466.27},
  {reqReturn: '12% 要求回报', buyUsd: 427.13},
] as const;

export const tsmRiskPaths = [
  {title: '01 周期利用率风险', detail: '扩产先落地而 AI 订单放缓 → 折旧刚性挤压毛利与 FCF'},
  {title: '02 海外厂与新节点摊销', detail: '美日欧新厂及 2nm 初期折旧偏高（3Q26 毛利已环比 -1.3pp）'},
  {title: '03 大客户扶植双供', detail: '若三星 / Intel 先进制程获头部 AI 量产认证，议价权受限'},
  {title: '04 台海极端中断（单列）', detail: '交付、汇兑或交易受限属尾部风险，不可靠低 PE 覆盖，须靠仓位控制'},
] as const;
