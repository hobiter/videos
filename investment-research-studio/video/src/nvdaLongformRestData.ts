import {bullMedia, bullProjections, industryQuotes, techComparison} from './nvdaBullData.ts';
import {bumperSeconds} from './nvdaLongformData.ts';
import {training} from './seriesShortsData.ts';

export type RestChapterMeta = {
  id: string;
  chapterNum: string;
  chapter: string;
  title: string;
  seconds: number;
  sources: string;
  sourceIds: string[];
};

export const restBumperInfo: Record<string, {title: string; question: string}> = {
  '03': {
    title: '产品线全景与整柜架构',
    question: '为什么英伟达能把单吉瓦数据中心的收入空间从 $18B 推升至 $40B？',
  },
  '04': {
    title: '六层相互强化的护城河',
    question: 'CUDA、芯片、互联、生态、供应链与规模如何构成闭环壁垒？',
  },
  '05': {
    title: '竞争格局与工程迁移壁垒',
    question: '即使替代芯片纸面更便宜，为什么大厂依然不敢轻易迁出 CUDA？',
  },
  '06': {
    title: '未来五年的增长引擎',
    question: 'Agent 算力放大、四巨头千亿 CapEx 与杰文斯悖论能否接力训练需求？',
  },
  '07': {
    title: '风险排雷与财报暗线压力测试',
    question: '810 亿应收账款、千亿生态股权与 10-Q 延期背后，哪些是真风险？',
  },
  '08': {
    title: '估值与前瞻倍数情景分析',
    question: '8.4× 前瞻市盈率隐含了怎样的预期？三种情景下空间几何？',
  },
  '09': {
    title: 'Hobite 投资评分与跟踪红线',
    question: '综合基本面与治理折价，如何建立可验证的持仓与一票否决纪律？',
  },
};

export const restMedia = {
  ...bullMedia,
  rubinRackRow: 'NvdaTech/nvidia-rubin-platform.jpg',
  rubinCluster3d: 'NvdaTech/vera-rubin-arch.webp',
  gb200Rack: 'NvdaTech/gb200-nvl72-og.jpg',
} as const;

export const restTechSpecs = techComparison;
export const restQuotes = industryQuotes;
export const restValuation = bullProjections;
export const restTraining = training;

export const stackLayers = [
  {tier: '01 应用层', spec: 'Agentic AI · Physical AI · Robotics', accent: 'sky' as const},
  {tier: '02 推理部署', spec: 'NIM · TensorRT-LLM · Dynamo', accent: 'sky' as const},
  {tier: '03 软件生态', spec: 'CUDA · NCCL · cuDNN（核心锁定层）', accent: 'lime' as const},
  {tier: '04 计算芯片', spec: 'Blackwell / Vera Rubin GPU + Grace / Vera CPU', accent: 'sky' as const},
  {tier: '05 整柜互联', spec: 'NVLink 6 (260 TB/s) · Spectrum-X · InfiniBand', accent: 'teal' as const},
] as const;

export const roadmapGenerations = [
  {
    gen: 'Hopper',
    status: '规模服役',
    scope: 'HGX 8-GPU 模组为主',
    gwRevB: 18,
    pool: '核心吃下 GPU 加速卡预算',
    tint: 'sky' as const,
  },
  {
    gen: 'Blackwell',
    status: '主力出货',
    scope: 'GB200 NVL72 液冷整柜',
    gwRevB: 25,
    pool: '+ 吃进 Grace CPU 与 NVLink 5 交换层',
    tint: 'teal' as const,
  },
  {
    gen: 'Vera Rubin',
    status: '2026 发布 / 云端上线',
    scope: 'Vera Rubin NVL72 · HBM4',
    gwRevB: 40,
    pool: '+ 吞并数据中心母机、Spectrum-X 与推理引擎',
    tint: 'lime' as const,
  },
  {
    gen: 'Feynman',
    status: '未来架构规划',
    scope: 'AI Factory 全域超算系统',
    gwRevB: 0,
    pool: '持续保持“一年一代”高密度代际压制',
    tint: 'amber' as const,
  },
] as const;

export const sixMoats = [
  {num: '01', name: 'CUDA 软件栈', metric: '20 年生态沉淀', sub: '库、编译器与框架原生优化', tint: 'lime' as const},
  {num: '02', name: '一年一代芯片', metric: '2.5× FP4 跃迁', sub: 'Hopper → Blackwell → Vera Rubin', tint: 'sky' as const},
  {num: '03', name: '整柜级协同', metric: '260 TB/s NVLink 6', sub: '72 GPU 单一液冷计算域', tint: 'teal' as const},
  {num: '04', name: '客户部署生态', metric: 'AWS P7 首批上线', sub: '云巨头与企业全栈深度绑定', tint: 'sky' as const},
  {num: '05', name: '供应链锁单', metric: '$390B 供应承诺', sub: '台积电先进封装 + HBM4 产能优先', tint: 'amber' as const},
  {num: '06', name: '规模与现金流', metric: '74.8% 毛利率', sub: 'FY26 FCF $96.6B 支撑高强度研发', tint: 'lime' as const},
] as const;

// Verified SEC 10-Q CapEx (period ended 2026-09-30): S50, S51, S57, S58
export const big4Capex9M = [
  {name: 'Amazon (9M)', priorB: 92.3, currentB: 175.7, yoy: '+90%', source: 'S58', tint: 'lime' as const},
  {name: 'Alphabet (9M)', priorB: 63.6, currentB: 132.0, yoy: '+107%', source: 'S50', tint: 'sky' as const},
  {name: 'Meta (9M)', priorB: 48.3, currentB: 83.1, yoy: '+72%', source: 'S51', tint: 'teal' as const},
  {name: 'Microsoft (单季 3M)', priorB: 19.4, currentB: 39.4, yoy: '+103%', source: 'S57', tint: 'amber' as const},
] as const;

// Verified from supplemental_financials.csv (S11)
export const s11Audit = {
  arFy26B: 38.5,
  arQ327B: 81.0,
  q3RevB: 115.844,
  dsoDays: (81.033 / 115.844) * 91, // ~63.6 days
  nonMarketableFy26B: 22.3,
  nonMarketableQ327B: 65.5,
  marketableEqFy26B: 12.9,
  marketableEqQ327B: 44.2,
  totalEquityPortfolioB: 65.528 + 44.219, // $109.7B
  equityGain9MB: 25.5,
} as const;

export const disclosedRisks = [
  {
    tag: '财报与治理 · S04',
    title: 'NT 10-Q 延期与内控缺陷',
    metric: '2026.12.04',
    detail: '披露财务报告内控重大缺陷，公司声明未导致历史合并财报错报',
    tone: 'red' as const,
  },
  {
    tag: '合同承诺 · S03',
    title: '供货承诺 $390B + 云租赁 $102B',
    metric: '$492B 合计',
    detail: '截至 2026.10.25；锁定产能的同时放大需求波动下的履约杠杆',
    tone: 'amber' as const,
  },
  {
    tag: '客户集中度 · S13',
    title: '前两大直接客户占比 36%',
    metric: '22% / 14%',
    detail: 'FY2026 Form 10-K 披露，大客户自研芯片（TPU/Trainium）持续演进',
    tone: 'sky' as const,
  },
  {
    tag: '出口管制 · S13 / S46',
    title: '地缘与出口限制冲击',
    metric: '$4.5B 减值',
    detail: 'FY2026 Q1 因 H20 出口限制计提 45 亿美元存货与采购义务费用',
    tone: 'red' as const,
  },
] as const;

export const grossMarginTrend = [
  {period: 'FY26 Q3', gm: 73.4, isGuide: false},
  {period: 'FY27 Q1', gm: 74.9, isGuide: false},
  {period: 'FY27 Q2', gm: 74.9, isGuide: false},
  {period: 'FY27 Q3', gm: 74.8, isGuide: false},
  {period: 'FY27 Q4E', gm: 71.5, isGuide: true},
] as const;

export const valuationScenarios = [
  {name: '悲观情景', rev: '$450B', eps: '$6.56', pe: '16×', price: 105, tone: 'red' as const},
  {name: '基准情景', rev: '$600B', eps: '$10.75', pe: '23×', price: 247, tone: 'sky' as const},
  {name: '乐观情景', rev: '$800B', eps: '$16.00', pe: '30×', price: 480, tone: 'lime' as const},
] as const;

export const heatmapEps = [9, 12, 15, 18, 21, 24] as const;
export const heatmapPe = [10, 15, 20, 25, 30] as const;

// Illustrative Research Scorecard (explicitly labeled as research framework)
export const hobiteScorecard = [
  {dim: '行业龙头与规模 (15%)', score: 95, tint: 'lime' as const},
  {dim: '全栈技术与代际节奏 (15%)', score: 95, tint: 'lime' as const},
  {dim: 'CUDA 与迁移壁垒 (15%)', score: 92, tint: 'sky' as const},
  {dim: '盈利与现金流质量 (15%)', score: 90, tint: 'sky' as const},
  {dim: '未来五年成长空间 (15%)', score: 88, tint: 'teal' as const},
  {dim: '8.4× 前瞻估值吸引力 (15%)', score: 86, tint: 'lime' as const},
  {dim: '公司治理与内控折价 (10%)', score: 45, tint: 'red' as const},
] as const;

export const hobiteTotalScore = hobiteScorecard.reduce(
  (sum, r, idx) => sum + r.score * (idx === 6 ? 0.1 : 0.15),
  0,
);

export const buySummaryPillars = [
  {num: '01', title: '估值错杀', val: '8.4× FY28E PE', sub: 'PEG ≈ 0.11 · 回调 −39.7%', tint: 'lime' as const},
  {num: '02', title: '业绩兑现', val: '$115.8B / 季', sub: '同比 +103% · FCF $43.8B / 季', tint: 'sky' as const},
  {num: '03', title: '技术代差', val: '3.6 EF NVFP4', sub: 'HBM4 20.7 TB · NVLink 6 260 TB/s', tint: 'teal' as const},
  {num: '04', title: '需求锁单', val: '$390B 承诺', sub: '四巨头真金白银 CapEx 翻倍扩张', tint: 'amber' as const},
] as const;

export const restChapters: readonly RestChapterMeta[] = [
  {
    id: 'ch03-rack',
    chapterNum: '03',
    chapter: 'NVDA  /  03 产品与技术架构',
    title: 'Vera Rubin AI 超级计算机整柜实景',
    seconds: 18,
    sources: 'S05 / S36 / S53 · NVIDIA 官方 Vera Rubin Platform 整柜渲染图',
    sourceIds: ['S05', 'S36', 'S53'],
  },
  {
    id: 'ch03-tech',
    chapterNum: '03',
    chapter: 'NVDA  /  03 产品与技术架构',
    title: '全栈数据流与整柜代际碾压',
    seconds: 19,
    sources: 'S05 / S06 / S52 / S53 / S56 · GB200 NVL72 vs Vera Rubin NVL72 官方规格',
    sourceIds: ['S05', 'S06', 'S52', 'S53', 'S56'],
  },
  {
    id: 'ch03-roadmap',
    chapterNum: '03',
    chapter: 'NVDA  /  03 产品与技术架构',
    title: '一年一代：吃掉整座机房的利润池',
    seconds: 20,
    sources: 'S05 / S36 / S48 / S52 / S53 · 单吉瓦数据中心营收机会与产品路线图（Feynman 为未来规划）',
    sourceIds: ['S05', 'S36', 'S48', 'S52', 'S53'],
  },
  {
    id: 'ch04-moats',
    chapterNum: '04',
    chapter: 'NVDA  /  04 六层护城河',
    title: '围绕全栈核心的六重护城河网络',
    seconds: 31,
    sources: 'S03 / S06 / S13 / S52 / S53 / S55 · 六大壁垒与核心数据锚点',
    sourceIds: ['S03', 'S06', 'S13', 'S52', 'S53', 'S55'],
  },
  {
    id: 'ch05-competition',
    chapterNum: '05',
    chapter: 'NVDA  /  05 竞争格局与实测',
    title: '对手追近单卡，英伟达赢在整柜迭代',
    seconds: 27,
    sources: 'S12 / S33 / S44 / S55 / S56 · MLPerf Training v6.1 Closed & AWS EC2 P7',
    sourceIds: ['S12', 'S33', 'S44', 'S55', 'S56'],
  },
  {
    id: 'ch05-iceberg',
    chapterNum: '05',
    chapter: 'NVDA  /  05 竞争格局与实测',
    title: '工程师视角：冰山迁移成本与集群有效利用率',
    seconds: 24,
    sources: 'S06 / S07 / S08 / S09 · 全栈 TCO 工程框架（MFU 模拟参数为演示假设）',
    sourceIds: ['S06', 'S07', 'S08', 'S09'],
  },
  {
    id: 'ch06-agent-tokens',
    chapterNum: '06',
    chapter: 'NVDA  /  06 未来五年增长',
    title: 'Agent 时代：单次任务 Token 消耗放大 50–100×',
    seconds: 20,
    sources: 'S05 / S10 / S36 · Agentic AI 推理架构演进与算力特征（倍数为工作负载示意）',
    sourceIds: ['S05', 'S10', 'S36'],
  },
  {
    id: 'ch06-commitments',
    chapterNum: '06',
    chapter: 'NVDA  /  06 未来五年增长',
    title: '供应承诺飙升至 $390B（两年 21×）',
    seconds: 20,
    sources: 'S03 · I/O Fund 供应承诺走势图（FY25 Q1 $18.8B → FY27 Q3 $390B）',
    sourceIds: ['S03'],
  },
  {
    id: 'ch06-big4-capex',
    chapterNum: '06',
    chapter: 'NVDA  /  06 未来五年增长',
    title: '四大云巨头真金白银 CapEx + 订单转化漏斗',
    seconds: 20,
    sources: 'S50 / S51 / S57 / S58 · SEC 10-Q 截至 2026.09.30 现金流量表（MSFT 为单季 3M 口径）',
    sourceIds: ['S50', 'S51', 'S57', 'S58'],
  },
  {
    id: 'ch06-jevons',
    chapterNum: '06',
    chapter: 'NVDA  /  06 未来五年增长',
    title: '杰文斯悖论：推理越便宜，总算力需求越大',
    seconds: 16,
    sources: 'S05 / S10 / S36 · 简化经济学情景模拟（假设参数，非实际营收预测）',
    sourceIds: ['S05', 'S10', 'S36'],
  },
  {
    id: 'ch07-risks',
    chapterNum: '07',
    chapter: 'NVDA  /  07 核心风险与排雷',
    title: '看多必须正视的四项已披露风险',
    seconds: 25,
    sources: 'S03 / S04 / S13 / S46 · 截至 2026.12.05 SEC 已披露数据',
    sourceIds: ['S03', 'S04', 'S13', 'S46'],
  },
  {
    id: 'ch07-s11-audit',
    chapterNum: '07',
    chapter: 'NVDA  /  07 核心风险与排雷',
    title: 'S11 财报排雷：810 亿应收账期健康 + 千亿生态持仓',
    seconds: 31,
    sources: 'S02 / S11 · 2026.11.17 补充财务数据：应收周转天数（DSO）与股权证券组合',
    sourceIds: ['S02', 'S11'],
  },
  {
    id: 'ch07-margin',
    chapterNum: '07',
    chapter: 'NVDA  /  07 核心风险与排雷',
    title: '毛利率趋势：护城河的财务温度计',
    seconds: 19,
    sources: 'S02 / S03 / S16 / S17 / S18 · GAAP 毛利率与 FY27 Q4 指引（71–72%）',
    sourceIds: ['S02', 'S03', 'S16', 'S17', 'S18'],
  },
  {
    id: 'ch08-valuation',
    chapterNum: '08',
    chapter: 'NVDA  /  08 估值与前瞻倍数',
    title: '估值与前瞻倍数',
    seconds: 23,
    sources: 'S13 / S15 / S39 / S40 / S48 / S49 · 2026.12.04 收盘价与 FY2028E 共识预期',
    sourceIds: ['S13', 'S15', 'S39', 'S40', 'S48', 'S49'],
  },
  {
    id: 'ch08-scenarios',
    chapterNum: '08',
    chapter: 'NVDA  /  08 估值与前瞻倍数',
    title: 'FY2030 三情景与 EPS × PE 敏感性热力图',
    seconds: 23,
    sources: 'S39 / S40 · 参考收盘价 $138.81 · 演示情景假设，非官方目标价',
    sourceIds: ['S39', 'S40'],
  },
  {
    id: 'ch09-scorecard',
    chapterNum: '09',
    chapter: 'NVDA  /  09 核心结论',
    title: 'Hobite 投研评分榜与一票否决红线',
    seconds: 42,
    sources: 'S02 / S04 / S13 / S48 / S49 · Hobite 72 只股票覆盖池第 1 名（研究模型，非投资建议）',
    sourceIds: ['S02', 'S04', 'S13', 'S48', 'S49'],
  },
  {
    id: 'ch09-verdict',
    chapterNum: '09',
    chapter: 'NVDA  /  09 核心结论',
    title: '为什么在回调中坚定看多 NVDA',
    seconds: 42,
    sources: 'S02 / S03 / S39 / S48 / S49 / S53 · 个人持仓分享，不构成投资建议',
    sourceIds: ['S02', 'S03', 'S39', 'S48', 'S49', 'S53'],
  },
];

const distinctChapterCount = new Set(restChapters.map((c) => c.chapterNum)).size;
export const restTotalSeconds =
  distinctChapterCount * bumperSeconds + restChapters.reduce((sum, c) => sum + c.seconds, 0);
