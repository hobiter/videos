import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  OffthreadVideo,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';
import {HobiteIntro} from './EP003Chinese.tsx';
import {
  DemandScene,
  FinancialsScene,
  TechScene,
  ValuationScene,
  WindowScene,
} from './NVDABullCase.tsx';
import {bullScenes} from './nvdaBullData.ts';
import {
  BlueprintShell,
  Ch01EventsBeat,
  Ch01PriceBeat,
  Ch02MarginsBeat,
} from './NVDALongformCh01Ch02.tsx';
import {chapter01Beats, chapter02Beats} from './nvdaLongformData.ts';
import {
  Ch03RackShowcase,
  Ch04Moats,
  Ch05Competition,
  Ch06AgentTokens,
} from './NVDALongformCh03To09.tsx';
import {restChapters} from './nvdaLongformRestData.ts';
import captionsData from './nvdaBuyCaptions.json' with {type: 'json'};

export const nvdaBuyTotalSeconds = 2306;
export const nvdaBuyTotalFrames = nvdaBuyTotalSeconds * 30; // 69,180 frames

interface CaptionSeg {
  start: number;
  end: number;
  text: string;
}

const CAPTIONS = captionsData as CaptionSeg[];

const C = {
  bg: '#08141f',
  panel: '#10283c',
  panelDeep: '#0c1e2e',
  ink: '#eef4f8',
  dim: '#a9bfd0',
  lime: '#c5f267',
  sky: '#67c8ff',
  teal: '#53e1cb',
  amber: '#ffca64',
  red: '#ff7f90',
  line: '#2e4e66',
};

function ease(frame: number, delay = 0, duration = 28) {
  return interpolate(frame, [delay, delay + duration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
}

function findCaptionAt(sec: number): string {
  // Binary search for active caption segment
  let lo = 0;
  let hi = CAPTIONS.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    const seg = CAPTIONS[mid];
    if (sec < seg.start) {
      hi = mid - 1;
    } else if (sec > seg.end) {
      lo = mid + 1;
    } else {
      return seg.text;
    }
  }
  return '';
}

function SubtitleOverlay() {
  const frame = useCurrentFrame();
  const sec = frame / 30;
  const text = findCaptionAt(sec);
  if (!text) return null;

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 104,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        paddingLeft: 120,
        paddingRight: 120,
      }}
    >
      <div
        style={{
          background: 'rgba(6, 15, 24, 0.84)',
          border: '1px solid rgba(103, 200, 255, 0.28)',
          borderRadius: 12,
          padding: '10px 26px',
          color: '#f8fafc',
          fontSize: 32,
          fontWeight: 650,
          fontFamily: 'Microsoft YaHei UI, Microsoft YaHei, Arial, sans-serif',
          letterSpacing: 0.5,
          textAlign: 'center',
          textShadow: '0 2px 6px rgba(0,0,0,0.8)',
          maxWidth: 1580,
          lineHeight: 1.35,
        }}
      >
        {text}
      </div>
    </div>
  );
}

function StageShell({
  tag,
  title,
  source,
  globalStartSec,
  children,
}: {
  tag: string;
  title: string;
  source: string;
  globalStartSec: number;
  children: React.ReactNode;
}) {
  const f = useCurrentFrame();
  const tIn = ease(f, 0, 22);
  const progress = Math.min(1, (globalStartSec + f / 30) / nvdaBuyTotalSeconds);

  return (
    <AbsoluteFill style={{background: C.bg, fontFamily: 'Microsoft YaHei UI, Microsoft YaHei, Arial, sans-serif'}}>
      <svg viewBox="0 0 1920 1080" width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        <defs>
          <radialGradient id="yt-bg" cx="78%" cy="18%" r="86%">
            <stop stopColor="#193b52" />
            <stop offset="1" stopColor="#08141f" />
          </radialGradient>
          <pattern id="yt-grid" width="56" height="56" patternUnits="userSpaceOnUse">
            <path d="M56 0H0V56" fill="none" stroke={C.sky} strokeOpacity=".08" />
          </pattern>
        </defs>
        <rect width="1920" height="1080" fill="url(#yt-bg)" />
        <rect width="1920" height="1080" fill="url(#yt-grid)" />
      </svg>

      {children}

      <svg viewBox="0 0 1920 1080" width="1920" height="1080" style={{position: 'relative', pointerEvents: 'none'}}>
        <rect x="96" y="64" width="38" height="7" fill={C.lime} />
        <text x="152" y="80" fill={C.lime} fontSize="26" fontWeight="750">
          {tag}
        </text>
        <g opacity={tIn} transform={`translate(0 ${14 * (1 - tIn)})`}>
          <text x="96" y="148" fill={C.ink} fontSize={title.length > 28 ? 42 : 50} fontWeight="850">
            {title}
          </text>
        </g>
        <line x1="96" y1="984" x2="1824" y2="984" stroke={C.line} strokeWidth="2" />
        <text x="96" y="1028" fill={C.dim} fontSize="22" fontWeight="600">
          {source}
        </text>
        <text x="1824" y="1028" fill={C.ink} fontSize="30" fontWeight="800" textAnchor="end">
          hobite
        </text>
        <rect x="0" y="1073" width={1920 * progress} height="7" fill={C.lime} />
      </svg>
    </AbsoluteFill>
  );
}

function SlideShowcase({
  tag,
  title,
  source,
  imgFile,
  globalStartSec,
  durationSec,
  kpis,
  callout,
}: {
  tag: string;
  title: string;
  source: string;
  imgFile: string;
  globalStartSec: number;
  durationSec: number;
  kpis?: Array<{label: string; value: string; sub: string; color?: string}>;
  callout?: string;
}) {
  const f = useCurrentFrame();
  const totalF = durationSec * 30;
  const imgIn = ease(f, 4, 24);
  const zoom = interpolate(f, [0, totalF], [0.98, 1.015], {extrapolateRight: 'clamp'});
  const hasSidebar = Boolean(kpis && kpis.length > 0);

  return (
    <StageShell tag={tag} title={title} source={source} globalStartSec={globalStartSec}>
      <div
        style={{
          position: 'absolute',
          left: 96,
          top: 186,
          width: hasSidebar ? 1230 : 1728,
          height: 760,
          borderRadius: 18,
          overflow: 'hidden',
          border: '1px solid rgba(103, 200, 255, 0.28)',
          background: '#050d15',
          boxShadow: '0 24px 60px rgba(0,0,0,0.55)',
          opacity: imgIn,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Img
          src={staticFile(`NvdaBuyPptx/${imgFile}`)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            transform: `scale(${zoom})`,
          }}
        />
      </div>

      {hasSidebar && (
        <div
          style={{
            position: 'absolute',
            left: 1356,
            top: 186,
            width: 468,
            height: 760,
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
          }}
        >
          {kpis!.map((k, idx) => {
            const cIn = ease(f, 12 + idx * 10, 24);
            return (
              <div
                key={idx}
                style={{
                  background: 'rgba(16, 40, 60, 0.88)',
                  border: `1px solid ${k.color ?? C.sky}55`,
                  borderLeft: `6px solid ${k.color ?? C.lime}`,
                  borderRadius: 14,
                  padding: '22px 24px',
                  opacity: cIn,
                  transform: `translateY(${16 * (1 - cIn)}px)`,
                }}
              >
                <div style={{color: C.dim, fontSize: 22, fontWeight: 600, marginBottom: 8}}>{k.label}</div>
                <div style={{color: k.color ?? C.lime, fontSize: 44, fontWeight: 850, lineHeight: 1.1}}>{k.value}</div>
                <div style={{color: C.ink, fontSize: 21, fontWeight: 500, marginTop: 8, lineHeight: 1.35}}>{k.sub}</div>
              </div>
            );
          })}
          {callout && (
            <div
              style={{
                marginTop: 'auto',
                background: 'rgba(197, 242, 103, 0.1)',
                border: '1px solid rgba(197, 242, 103, 0.35)',
                borderRadius: 14,
                padding: '18px 22px',
                color: C.ink,
                fontSize: 23,
                fontWeight: 650,
                lineHeight: 1.45,
              }}
            >
              {callout}
            </div>
          )}
        </div>
      )}
    </StageShell>
  );
}

function BulletBoardScene({
  tag,
  title,
  source,
  globalStartSec,
  cards,
  banner,
}: {
  tag: string;
  title: string;
  source: string;
  globalStartSec: number;
  cards: Array<{badge: string; heading: string; metric: string; body: string; color: string}>;
  banner?: string;
}) {
  const f = useCurrentFrame();
  const cols = cards.length <= 2 ? cards.length : 2;
  const cardW = cols === 1 ? 1728 : 848;
  const cardH = cards.length <= 2 ? 490 : 300;

  return (
    <StageShell tag={tag} title={title} source={source} globalStartSec={globalStartSec}>
      <div
        style={{
          position: 'absolute',
          left: 96,
          top: 192,
          width: 1728,
          display: 'flex',
          flexWrap: 'wrap',
          gap: 32,
        }}
      >
        {cards.map((c, idx) => {
          const p = ease(f, 8 + idx * 12, 24);
          return (
            <div
              key={idx}
              style={{
                width: cardW,
                height: cardH,
                background: C.panel,
                border: `1px solid ${c.color}66`,
                borderTop: `6px solid ${c.color}`,
                borderRadius: 16,
                padding: '28px 32px',
                boxSizing: 'border-box',
                opacity: p,
                transform: `translateY(${20 * (1 - p)}px)`,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <span style={{color: c.color, fontSize: 22, fontWeight: 800, letterSpacing: 1}}>{c.badge}</span>
                <span style={{color: c.color, fontSize: 38, fontWeight: 850}}>{c.metric}</span>
              </div>
              <div style={{color: C.ink, fontSize: 34, fontWeight: 800, marginTop: 8}}>{c.heading}</div>
              <div style={{color: C.dim, fontSize: 24, fontWeight: 550, lineHeight: 1.45}}>{c.body}</div>
            </div>
          );
        })}
      </div>
      {banner && (
        <div
          style={{
            position: 'absolute',
            left: 96,
            top: 846,
            width: 1728,
            padding: '20px 30px',
            borderRadius: 14,
            background: 'rgba(197, 242, 103, 0.12)',
            border: '1px solid rgba(197, 242, 103, 0.4)',
            color: C.lime,
            fontSize: 28,
            fontWeight: 750,
            boxSizing: 'border-box',
          }}
        >
          {banner}
        </div>
      )}
    </StageShell>
  );
}

function SpringMetaphorScene({globalStartSec}: {globalStartSec: number}) {
  const f = useCurrentFrame();
  const compress = Math.sin(f / 26) * 0.5 + 0.5; // 0..1 oscillation
  const springTopY = 390 + compress * 180;
  const coils = 8;
  const springLeft = 420;
  const springRight = 560;
  const bottomY = 790;
  const stepY = (bottomY - springTopY) / coils;
  let path = `M 490 ${springTopY}`;
  for (let i = 0; i < coils; i++) {
    const y1 = springTopY + (i + 0.5) * stepY;
    const y2 = springTopY + (i + 1) * stepY;
    const x = i % 2 === 0 ? springLeft : springRight;
    path += ` L ${x} ${y1} L 490 ${y2}`;
  }

  return (
    <StageShell
      tag="市场结构与均值回归"
      title="美股就像一根弹簧：短期情绪压得越低，反弹张力越大"
      source="核心框架：企业盈利 + 美国 GDP + 人口增长 + 500 强自由现金流"
      globalStartSec={globalStartSec}
    >
      <svg viewBox="0 0 1920 1080" width="1920" height="1080" style={{position: 'absolute', inset: 0}}>
        <rect x="200" y="230" width="600" height="620" rx="20" fill={C.panelDeep} stroke={C.line} strokeWidth="2" />
        <line x1="250" y1="360" x2="750" y2="360" stroke={C.lime} strokeDasharray="10 8" strokeWidth="3" />
        <text x="260" y="340" fill={C.lime} fontSize="24" fontWeight="750">
          基本面中轴（盈利 / GDP / 现金流）
        </text>
        <path d={path} fill="none" stroke={C.sky} strokeWidth="8" strokeLinejoin="round" />
        <rect x="330" y={springTopY - 68} width="320" height="68" rx="14" fill={compress > 0.55 ? C.red : C.teal} />
        <text x="490" y={springTopY - 25} fill="#061019" fontSize="26" fontWeight="850" textAnchor="middle">
          {compress > 0.55 ? '恐慌与机器交易下压' : '向基本面中轴弹回'}
        </text>
        <rect x="320" y={bottomY} width="340" height="18" rx="6" fill={C.dim} />

        <g transform="translate(860, 230)">
          {[
            {t: '支撑中轴 1：美国经济与 GDP 增长', d: 'Q3 实际 GDP +4.3%，企业盈利延续两位数增长', c: C.lime},
            {t: '支撑中轴 2：世界 500 强现金创造力', d: '巨头资本开支与回购持续为股东创造内在价值', c: C.sky},
            {t: '短期扰动：机器交易放大抛压', d: '算法量化在低流动性窗口制造 -5% 恐慌抛售，并不改变基本面', c: C.red},
          ].map((item, idx) => (
            <g key={idx} transform={`translate(0, ${idx * 212})`}>
              <rect width="940" height="184" rx="16" fill={C.panel} stroke={`${item.c}66`} strokeWidth="2" />
              <rect width="8" height="184" rx="4" fill={item.c} />
              <text x="36" y="64" fill={item.c} fontSize="30" fontWeight="800">
                {item.t}
              </text>
              <text x="36" y="122" fill={C.ink} fontSize="25" fontWeight="550">
                {item.d}
              </text>
            </g>
          ))}
        </g>
      </svg>
    </StageShell>
  );
}

function Rubin3DShowcaseScene({globalStartSec}: {globalStartSec: number}) {
  const f = useCurrentFrame();
  const cardIn = ease(f, 12, 24);
  return (
    <StageShell
      tag="3D 硬件拆解｜Vera Rubin NVL72"
      title="B300 与 Vera Rubin：领先 AMD 一代，领先华为三年以上"
      source="来源：3D 机柜/芯片拆解演示 (NVDA-rubin-zoom-demo) · NVIDIA 官方架构资料"
      globalStartSec={globalStartSec}
    >
      <div
        style={{
          position: 'absolute',
          left: 96,
          top: 186,
          width: 1280,
          height: 720,
          borderRadius: 18,
          overflow: 'hidden',
          border: '2px solid rgba(197, 242, 103, 0.45)',
          boxShadow: '0 24px 60px rgba(0,0,0,0.6)',
        }}
      >
        <OffthreadVideo
          src={staticFile('NvdaBuyPptx/NVDA-rubin-zoom-demo.mp4')}
          style={{width: '100%', height: '100%', objectFit: 'cover'}}
        />
      </div>
      <div
        style={{
          position: 'absolute',
          left: 1408,
          top: 186,
          width: 416,
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
          opacity: cardIn,
        }}
      >
        {[
          {l: 'vs AMD 机柜', v: '领先 1 代以上', s: 'AMD 72-GPU 机柜性能仅勉强追平英伟达上一代', c: C.lime},
          {l: 'vs 国产 / 华为', v: '领先 3 年+', s: '多机柜堆叠下，每瓦电力产生的 Token 数差距巨大', c: C.sky},
          {l: '2026–2029 产能', v: '供不应求', s: '云厂商疯抢整机柜，订单与产能排期已延伸至 2029 年', c: C.teal},
        ].map((item, i) => (
          <div
            key={i}
            style={{
              background: C.panel,
              border: `1px solid ${item.c}55`,
              borderLeft: `6px solid ${item.c}`,
              borderRadius: 14,
              padding: '22px 24px',
            }}
          >
            <div style={{color: C.dim, fontSize: 21, fontWeight: 600}}>{item.l}</div>
            <div style={{color: item.c, fontSize: 38, fontWeight: 850, marginTop: 6}}>{item.v}</div>
            <div style={{color: C.ink, fontSize: 21, marginTop: 8, lineHeight: 1.35}}>{item.s}</div>
          </div>
        ))}
      </div>
    </StageShell>
  );
}

export function NVDABuyYouTube() {
  const sec = (s: number) => s * 30;
  let cur = 0;
  const add = (dur: number) => {
    const start = cur;
    cur += dur;
    return {start, dur};
  };

  const s01Intro = add(8);
  const s02Window = add(28);
  const s03Cover = add(28);
  const s04Position = add(44);
  const s05Events = add(44);
  const s06TechPE = add(46);
  const s07PrimeFlow = add(47);
  const s08Vix = add(40);
  const s09Oil = add(75);
  const s10Fed = add(35);
  const s11SpEarn = add(30);
  const s12FactSet = add(30);
  const s13CapexChart = add(24);
  const s14Demand = add(26);
  const s15Gdp = add(27);
  const s16Qqq1 = add(33);
  const s17Qqq2 = add(33);
  const s18Spring = add(62);
  const s19Targets = add(85);
  const s20Buyback = add(65);
  const s21Hold240 = add(45);
  const s22Moats = add(25);
  const s23Comp = add(20);
  const s24Rubin3D = add(22);
  const s25Tech = add(28);
  const s26Rack = add(25);
  const s27SpaceX = add(55);
  const s28Memphis = add(45);
  const s29Payback = add(50);
  const s30Margins = add(42);
  const s31Buffer = add(43);
  const s32CashCow = add(80);
  const s33Google = add(75);
  const s34Panic = add(85);
  const s35Contrarian = add(75);
  const s36History = add(65);
  const s37Cost80 = add(60);
  const s38HoldCalm = add(65);
  const s39PriceBeat = add(50);
  const s40Decade = add(35);
  const s41Fin = add(35);
  const s42NotMemory = add(75);
  const s43Tokens = add(35);
  const s44MoatsEnd = add(30);
  const s45BearBase = add(45);
  const s46BaseBull = add(45);
  const s47ValTable = add(45);
  const s48BullVal = add(45);
  const s49Trades1 = add(30);
  const s50Trades2 = add(20);
  const s51Trades3 = add(20);
  const s52Trades4 = add(20);
  const s53Closing = add(46);
  const s54Outro = add(15);

  return (
    <AbsoluteFill style={{background: C.bg}}>
      <Audio src={staticFile('NvdaBuyPptx/IsNVDAaBuy.m4a')} />

      <Sequence from={sec(s01Intro.start)} durationInFrames={sec(s01Intro.dur)} name="01 开场片头">
        <HobiteIntro series="HOBITE 投资笔记 · NVDA 深度分析" duration={s01Intro.dur} />
      </Sequence>

      <Sequence from={sec(s02Window.start)} durationInFrames={sec(s02Window.dur)} name="02 股价回撤与前瞻估值">
        <WindowScene scene={bullScenes[0]} startSec={s02Window.start} />
      </Sequence>

      <Sequence from={sec(s03Cover.start)} durationInFrames={sec(s03Cover.dur)} name="03 PPT 标题页：Is NVDA Still a Buy">
        <SlideShowcase
          tag="HOBITE 投资笔记｜2026.12.10"
          title="10-Q 利好后反而回调 5%：$133 → $125，是恐慌还是买点？"
          source="来源：Hobite-US-Equities-2026-12-10.pptx Slide 01"
          imgFile="image4.jpg"
          globalStartSec={s03Cover.start}
          durationSec={s03Cover.dur}
          kpis={[
            {label: '盘中回撤', value: '$133 → $125', sub: '盘后一度触及 ~$123，因北美以外客户生效模式调整引发短期抛压', color: C.red},
            {label: '核心判断', value: '长期极佳买点', sub: '基本面与产品需求依然强劲，短期波动属于超卖窗口', color: C.lime},
          ]}
        />
      </Sequence>

      <Sequence from={sec(s04Position.start)} durationInFrames={sec(s04Position.dur)} name="04 免责声明与仓位控制">
        <BulletBoardScene
          tag="投资纪律｜风险控制"
          title="投资之前先守底线：单一个股仓位严控 15% 以内"
          source="个人公开研究观点，不构成个性化投资建议"
          globalStartSec={s04Position.start}
          cards={[
            {badge: 'DISCIPLINE 01', heading: '单只个股仓位上限', metric: '≤ 15%', body: '哪怕极度看好英伟达，也必须严格控制单一持仓比例，确保极端波动下拿得住。', color: C.lime},
            {badge: 'DISCIPLINE 02', heading: '不要被情绪消息左右', metric: '重基本面', body: '华尔街在打压股价时往往配合放出利空叙事，核心只看三件事：领导层、研发积累、产品是否供不应求。', color: C.sky},
          ]}
          banner="结论前置：对领导层、研究团队技术积累与产品需求的回答全部是 YES。"
        />
      </Sequence>

      <Sequence from={sec(s05Events.start)} durationInFrames={sec(s05Events.dur)} name="05 近期事件与消息面噪音">
        <BlueprintShell beat={chapter01Beats[2]} startSec={s05Events.start} totalSec={nvdaBuyTotalSeconds}>
          <Ch01EventsBeat />
        </BlueprintShell>
      </Sequence>

      <Sequence from={sec(s06TechPE.start)} durationInFrames={sec(s06TechPE.dur)} name="06 华尔街的阴谋：科技股估值新低">
        <SlideShowcase
          tag="PPT Slide 02｜估值对比"
          title="美股科技板块前瞻市盈率已跌至疫情以来最低区间"
          source="原图：The Kobeissi Letter / Bloomberg（S&P 500 Info Tech Forward P/E）"
          imgFile="image8.jpg"
          globalStartSec={s06TechPE.start}
          durationSec={s06TechPE.dur}
          kpis={[
            {label: '估值位置', value: '十年低位附近', sub: 'S&P 500 信息技术指数远期 P/E 回落至 2017–2020 疫情低点线', color: C.lime},
            {label: '关键推论', value: '并非泡沫破裂', sub: '美国经济依旧强劲，当前市场不存在系统性高估值泡沫', color: C.sky},
          ]}
        />
      </Sequence>

      <Sequence from={sec(s07PrimeFlow.start)} durationInFrames={sec(s07PrimeFlow.dur)} name="07 机构净流向与杀期权逻辑">
        <SlideShowcase
          tag="PPT Slide 03｜机构行为"
          title="低位横盘消耗时间：机构如何收割短期杠杆与期权"
          source="原图：The Kobeissi Letter / Koyfin（Prime Book Global Info Tech Net Flow）"
          imgFile="image12.jpg"
          globalStartSec={s07PrimeFlow.start}
          durationSec={s07PrimeFlow.dur}
          kpis={[
            {label: '杠杆风险', value: 'TQQQ / NVDL', sub: '低位买三倍杠杆或短期 Call，时间磨损会把期权权利金杀干净', color: C.red},
            {label: '应对策略', value: '拿住正股', sub: '不要在低位轻易交出正股筹码，用时间对抗恶意做空与杀期权', color: C.lime},
          ]}
        />
      </Sequence>

      <Sequence from={sec(s08Vix.start)} durationInFrames={sec(s08Vix.dur)} name="08 恐慌指数 VIX 升破 25">
        <SlideShowcase
          tag="PPT Slide 04｜市场情绪"
          title="VIX 恐慌指数升破 25（读数 26.23）：五年屈指可数的布局窗口"
          source="原图：Yahoo Finance / TradingView（CBOE Volatility Index ^VIX）"
          imgFile="image1.png"
          globalStartSec={s08Vix.start}
          durationSec={s08Vix.dur}
          kpis={[
            {label: 'VIX 最新读数', value: '26.23', sub: '单日大涨 +26.53%，突破 25 关键恐慌阈值', color: C.red},
            {label: '历史经验', value: 'VIX > 25', sub: '未必是绝对最低点，但过去一年至五年里极少出现的优质买点', color: C.lime},
          ]}
        />
      </Sequence>

      <Sequence from={sec(s09Oil.start)} durationInFrames={sec(s09Oil.dur)} name="09 油价回落与通胀水分">
        <SlideShowcase
          tag="PPT Slide 05｜大宗商品与通胀"
          title="WTI 原油从 $105 高位回落至 $82.51：战争推动的通胀正在退潮"
          source="原图：The Kobeissi Letter / TradingView（WTI Crude Oil）"
          imgFile="image2.jpg"
          globalStartSec={s09Oil.start}
          durationSec={s09Oil.dur}
          kpis={[
            {label: 'WTI 原油', value: '$82.51 / 桶', sub: '自约 $105 高位回落，减轻能源端通胀压力', color: C.teal},
            {label: 'Bill Ackman 观点', value: '2% vs 3%', sub: '纳指已回调约 20%，是否有必要机械死守 2% 通胀目标值得商榷', color: C.amber},
          ]}
        />
      </Sequence>

      <Sequence from={sec(s10Fed.start)} durationInFrames={sec(s10Fed.dur)} name="10 美联储利率定价分析">
        <BulletBoardScene
          tag="宏观利率｜市场定价"
          title="美联储加息预期已被充分定价，无需过度恐慌"
          source="市场利率定价与宏观情景推演"
          globalStartSec={s10Fed.start}
          cards={[
            {badge: 'FED PATH', heading: '明年再加息两次概率极低', metric: '4.1% → 4.4%', body: '股价已被大幅打压，美国民众与全球经济都难以承受在当前位置继续激进紧缩。', color: C.sky},
            {badge: 'PRICED IN', heading: '1–2 次 25bp 已被市场计价', metric: '已消化', body: '即便小幅上调至 4.25%–4.4%，市场早已提前反映这一利空，边际冲击有限。', color: C.lime},
          ]}
        />
      </Sequence>

      <Sequence from={sec(s11SpEarn.start)} durationInFrames={sec(s11SpEarn.dur)} name="11 标普盈利延续高增长">
        <SlideShowcase
          tag="PPT Slide 06｜企业盈利"
          title="标普 500 盈利同比延续 +31.9% 高增长，基本面并未恶化"
          source="原图：The Kobeissi Letter / FactSet"
          imgFile="image3.jpg"
          globalStartSec={s11SpEarn.start}
          durationSec={s11SpEarn.dur}
          kpis={[
            {label: 'Q3 盈利同比', value: '+31.9%', sub: '实际披露业绩显著跑赢季末悲观预期', color: C.lime},
            {label: '核心背离', value: '估值 ↓ 盈利 ↑', sub: '股价下跌与公司利润增长形成明显错配', color: C.sky},
          ]}
        />
      </Sequence>

      <Sequence from={sec(s12FactSet.start)} durationInFrames={sec(s12FactSet.dur)} name="12 FactSet 盈利与估值对照">
        <BulletBoardScene
          tag="PPT Slide 07｜FactSet 11 月 20 日快照"
          title="标普 500 预期市盈率 17.1×：低于 5 年均值 (19.8×) 与 10 年均值 (19.1×)"
          source="数据：FactSet Earnings Insight（93% 成分股已披露）"
          globalStartSec={s12FactSet.start}
          cards={[
            {badge: 'S&P 500 盈利', heading: '混合盈利同比增速', metric: '+32.9%', body: '营收混合同比 +14.6%，企业盈利能力仍处于强劲扩张通道。', color: C.lime},
            {badge: 'MAGNIFICENT 7', heading: '七巨头盈利同比增长', metric: '+27.0%', body: '7 家中有 4 家 EPS 超预期；大盘 17.1× 前瞻 P/E 低于历史均值。', color: C.sky},
          ]}
        />
      </Sequence>

      <Sequence from={sec(s13CapexChart.start)} durationInFrames={sec(s13CapexChart.dur)} name="13 四大巨头 CapEx vs FCF">
        <SlideShowcase
          tag="PPT Slide 08｜AI 资本开支"
          title="Meta / Google / Microsoft / Amazon 即使自由现金流转负仍全力投入 AI"
          source="原图：The Kobeissi Letter / Koyfin（Q1 2024 – Q3 2026）"
          imgFile="image14.png"
          globalStartSec={s13CapexChart.start}
          durationSec={s13CapexChart.dur}
          kpis={[
            {label: 'Q3 2026 合计 CapEx', value: '$201.9B', sub: '四大 Hyperscaler + Oracle + Nebius / CoreWeave / IREN 持续抢购算力', color: C.lime},
            {label: '最大获益方', value: 'NVIDIA', sub: '在芯片、电力、云厂商整条产业链中，英伟达是盈利能力最强的核心赢家', color: C.teal},
          ]}
        />
      </Sequence>

      <Sequence from={sec(s14Demand.start)} durationInFrames={sec(s14Demand.dur)} name="14 资本开支与采购承诺动画">
        <DemandScene scene={bullScenes[2]} startSec={s14Demand.start} />
      </Sequence>

      <Sequence from={sec(s15Gdp.start)} durationInFrames={sec(s15Gdp.dur)} name="15 美国 Q3 GDP 增长支撑">
        <SlideShowcase
          tag="PPT Slide 09｜宏观韧性"
          title="美国三季度实际 GDP 增速 4.3%，私人国内最终销售 +5.8%"
          source="图：@smirkley（BEA 数据，11 月 25 日发布）；就业：BLS"
          imgFile="image6.png"
          globalStartSec={s15Gdp.start}
          durationSec={s15Gdp.dur}
          kpis={[
            {label: 'Q3 实际 GDP', value: '+4.3%', sub: '较初值 3.4% 大幅上修，消费支出贡献 +2.8 个百分点', color: C.lime},
            {label: '10 月新增非农', value: '+16.5 万', sub: '月度虽有波动，但美国年度经济基本盘依旧强劲', color: C.sky},
          ]}
        />
      </Sequence>

      <Sequence from={sec(s16Qqq1.start)} durationInFrames={sec(s16Qqq1.dur)} name="16 QQQ 反弹观察位 (1)">
        <SlideShowcase
          tag="PPT Slide 10｜技术面对照"
          title="QQQ 自 600 强支撑位如期反弹至 677 均线观察区"
          source="来源：Hobite-US-Equities-2026-12-10.pptx Slide 10"
          imgFile="image5.png"
          globalStartSec={s16Qqq1.start}
          durationSec={s16Qqq1.dur}
          kpis={[
            {label: '支撑与反弹', value: '600 → 677', sub: '两周前预判 600 强支撑必反弹至 667–677 区间，现已兑现', color: C.lime},
          ]}
        />
      </Sequence>

      <Sequence from={sec(s17Qqq2.start)} durationInFrames={sec(s17Qqq2.dur)} name="17 QQQ 反弹观察位 (2)">
        <SlideShowcase
          tag="PPT Slide 11｜阻力与回测"
          title="遇阻 677 后的回踩蓄势：短线可能震荡或破底翻，不改长期趋势"
          source="来源：Hobite-US-Equities-2026-12-10.pptx Slide 11"
          imgFile="image7.png"
          globalStartSec={s17Qqq2.start}
          durationSec={s17Qqq2.dur}
          kpis={[
            {label: '关键支撑参考', value: '600 / 500 日线', sub: '即便二次回踩 600，也是长期资金分批布局的区间', color: C.sky},
          ]}
        />
      </Sequence>

      <Sequence from={sec(s18Spring.start)} durationInFrames={sec(s18Spring.dur)} name="18 弹簧模型动画">
        <SpringMetaphorScene globalStartSec={s18Spring.start} />
      </Sequence>

      <Sequence from={sec(s19Targets.start)} durationInFrames={sec(s19Targets.dur)} name="19 五年长期目标与盈亏比">
        <BulletBoardScene
          tag="五年视角｜非对称赔率"
          title="用 10%–20% 的短期下行风险，换取未来 5 年 3–4 倍的潜在回报"
          source="基于作者研究情景假设，非投资建议"
          globalStartSec={s19Targets.start}
          cards={[
            {badge: 'GOOGLE 示例', heading: '谷歌长期空间参考', metric: '$270 → $500–$1000', body: '优质科技龙头在未来 5–10 年仍具备 2–4 倍的长期复利潜力。', color: C.sky},
            {badge: 'NVDA BEAR', heading: '偏熊情景（5 年后）', metric: '$300', body: '即便增长显著放缓、估值压缩，5 年维度的底线情景依然远高于当前 $125。', color: C.amber},
            {badge: 'NVDA BASE', heading: '基准情景（5 年后）', metric: '$400', body: '英伟达不是 $200 或 $250 的公司，而是具备 $300–$400+ 盈利体量的公司。', color: C.lime},
            {badge: 'NVDA BULL', heading: '偏牛情景（5 年后）', metric: '$500+', body: '若算力与软件生态持续扩张，股价对应 3–4 倍回报空间。', color: C.teal},
          ]}
        />
      </Sequence>

      <Sequence from={sec(s20Buyback.start)} durationInFrames={sec(s20Buyback.dur)} name="20 回购算账：为什么不必担心 10 万亿市值">
        <BulletBoardScene
          tag="资本回报｜股票回购数学"
          title="每年 ~7% 回购注销：市值只翻 2 倍，股价就能翻 3–4 倍"
          source="按授权回购 $260B+ 对比当前 $3.3T+ 市值测算"
          globalStartSec={s20Buyback.start}
          cards={[
            {badge: 'BUYBACK MATH', heading: '巨额现金流支撑回购', metric: '~7% / 年', body: '在低估值倍数窗口批准 $260B+ 回购，相对 $3.3T+ 市值每年可注销约 7% 股本。', color: C.lime},
            {badge: 'EPS ACCRETION', heading: '股本缩减放大单股涨幅', metric: '股价 > 市值涨幅', body: '未来市值若升至 $6T–$9T（翻 2–3 倍），叠加连续多年回购，单股价格涨幅可达 3–4 倍。', color: C.sky},
          ]}
          banner="算清回购账之后再看 $125 的英伟达：站在 5 年 $300–$400 的视角下，并不贵。"
        />
      </Sequence>

      <Sequence from={sec(s21Hold240.start)} durationInFrames={sec(s21Hold240.dur)} name="21 240 都没卖，为什么 125 要卖？">
        <WindowScene scene={bullScenes[0]} startSec={s21Hold240.start} />
      </Sequence>

      <Sequence from={sec(s22Moats.start)} durationInFrames={sec(s22Moats.dur)} name="22 六层护城河：行业绝对龙头">
        <Ch04Moats meta={restChapters[3]} startSec={s22Moats.start} totalSec={nvdaBuyTotalSeconds} />
      </Sequence>

      <Sequence from={sec(s23Comp.start)} durationInFrames={sec(s23Comp.dur)} name="23 断层领先：英伟达 vs 其他公司">
        <Ch05Competition meta={restChapters[4]} startSec={s23Comp.start} totalSec={nvdaBuyTotalSeconds} />
      </Sequence>

      <Sequence from={sec(s24Rubin3D.start)} durationInFrames={sec(s24Rubin3D.dur)} name="24 3D 拆解：Vera Rubin 机柜与芯片内部">
        <Rubin3DShowcaseScene globalStartSec={s24Rubin3D.start} />
      </Sequence>

      <Sequence from={sec(s25Tech.start)} durationInFrames={sec(s25Tech.dur)} name="25 GB200 vs Vera Rubin 参数对比">
        <TechScene scene={bullScenes[3]} startSec={s25Tech.start} />
      </Sequence>

      <Sequence from={sec(s26Rack.start)} durationInFrames={sec(s26Rack.dur)} name="26 机柜级系统护城河">
        <Ch03RackShowcase meta={restChapters[0]} startSec={s26Rack.start} totalSec={nvdaBuyTotalSeconds} />
      </Sequence>

      <Sequence from={sec(s27SpaceX.start)} durationInFrames={sec(s27SpaceX.dur)} name="27 案例：SpaceX / xAI 财报印证算力租金暴利">
        <SlideShowcase
          tag="PPT Slide 12｜需求真伪检验"
          title="SpaceX Q3 FY26 财报印证：租出英伟达 GPU 直接扛起 $4.4B 净利润"
          source="来源：App Economy Insights（SpaceX Q3 FY26 Income Statement）"
          imgFile="image15.png"
          globalStartSec={s27SpaceX.start}
          durationSec={s27SpaceX.dur}
          kpis={[
            {label: 'Super Intelligence', value: '$7.6B (+830%)', sub: '营收暴增 830% YoY，成为 SpaceX 增长最快的板块', color: C.lime},
            {label: '单季净利润', value: '$4.4B', sub: '若没有黄仁勋交付的最新 GPU 支撑算力出租，单季业绩或将承压', color: C.sky},
          ]}
        />
      </Sequence>

      <Sequence from={sec(s28Memphis.start)} durationInFrames={sec(s28Memphis.dur)} name="28 孟菲斯数据中心租金拆解">
        <SlideShowcase
          tag="PPT Slide 12｜作者十月实盘笔记"
          title="孟菲斯数据中心出租：每月租金 $1.25B，单季贡献利润 $4.5B"
          source="来源：作者小红书置顶评论（10-20）"
          imgFile="image10.png"
          globalStartSec={s28Memphis.start}
          durationSec={s28Memphis.dur}
          kpis={[
            {label: '月度算力租金', value: '$1.25B / 月', sub: '马斯克把采购到的最新 NVDA GPU 对外出租，快速兑现现金流', color: C.lime},
            {label: '回本速度', value: '约 9 个月', sub: '约 9 个月即可收回硬件采购成本，此后进入纯利润期', color: C.teal},
          ]}
        />
      </Sequence>

      <Sequence from={sec(s29Payback.start)} durationInFrames={sec(s29Payback.dur)} name="29 5090 溢价与 9 个月回本">
        <BulletBoardScene
          tag="供不应求｜价格信号"
          title="从消费级 5090 到 B300 / Vera Rubin：全线算力硬通货"
          source="市场二手价格与云厂商租赁经济性对比"
          globalStartSec={s29Payback.start}
          cards={[
            {badge: 'GEFORCE RTX 5090', heading: '二手市场溢价 5–10 倍', metric: '$10,000+ / 7万 RMB', body: '部分海外/国内团队买不到 B300 与 Vera Rubin，只能用 5090 替代训练，把原价一千多美金的卡炒到 5–10 倍。', color: C.amber},
            {badge: 'RACK ECONOMICS', heading: 'B300 / Vera Rubin 云厂商疯抢', metric: '9 个月回本', body: '参考孟菲斯集群租赁模型，9 个月收回买卡成本，剩下全是净赚，产能与订单已排至 2029 年。', color: C.lime},
          ]}
        />
      </Sequence>

      <Sequence from={sec(s30Margins.start)} durationInFrames={sec(s30Margins.dur)} name="30 利润率与现金流护城河">
        <BlueprintShell beat={chapter02Beats[1]} startSec={s30Margins.start} totalSec={nvdaBuyTotalSeconds}>
          <Ch02MarginsBeat />
        </BlueprintShell>
      </Sequence>

      <Sequence from={sec(s31Buffer.start)} durationInFrames={sec(s31Buffer.dur)} name="31 超高利润率带来的容错率">
        <BulletBoardScene
          tag="财务护城河｜容错率对比"
          title="高利润率 = 极高的商业容错率：即便利润率腰斩依然大幅盈利"
          source="商业模式对比：NVIDIA / Meta / Microsoft vs Costco / Walmart"
          globalStartSec={s31Buffer.start}
          cards={[
            {badge: 'LOW MARGIN RETAIL', heading: '传统零售（Costco / Walmart）', metric: '~10% 区间', body: '薄利多销模式下，一旦经营或成本出现波动，利润率极易转负，容错空间很窄。', color: C.red},
            {badge: 'HIGH MARGIN TECH', heading: '英伟达 / Meta / 微软', metric: '极高容错率', body: '英伟达即便利润率腰斩跌破 50%，依然是一家暴利盈利的公司，市场也因此愿给高估值。', color: C.lime},
          ]}
        />
      </Sequence>

      <Sequence from={sec(s32CashCow.start)} durationInFrames={sec(s32CashCow.dur)} name="32 现金牛战略期权：开源模型与自动驾驶">
        <BulletBoardScene
          tag="未来故事｜Cash Cow 期权"
          title="买股票买的是未来：强大现金流支撑英伟达拓展新增长曲线"
          source="近期动向：开源模型（Hugging Face 生态）、自动驾驶与行业并购"
          globalStartSec={s32CashCow.start}
          cards={[
            {badge: 'OPEN SOURCE AI', heading: '加码开源模型生态', metric: 'Hugging Face', body: '把底层算力优势延伸至开源模型与开发者工具链，进一步锁死生态黏性。', color: C.sky},
            {badge: 'AUTONOMOUS & MORE', heading: '自动驾驶与新业务线', metric: '多曲线扩张', body: '在回购和分红之外，用每季度源源不断的 Cash Cow 投入新赛道，打开第二、第三增长曲线。', color: C.lime},
          ]}
        />
      </Sequence>

      <Sequence from={sec(s33Google.start)} durationInFrames={sec(s33Google.dur)} name="33 谷歌类比：用现金牛买未来">
        <BulletBoardScene
          tag="历史镜鉴｜谷歌如何用搜索现金牛扩张"
          title="参考谷歌轨迹：从单一搜索巨头进化为全生态科技帝国"
          source="案例：Google → YouTube / Android / Waymo / 投资 SpaceX & Anthropic"
          globalStartSec={s33Google.start}
          cards={[
            {badge: 'M&A & NEW BETS', heading: 'YouTube · Android · Waymo', metric: '现金牛孵化', body: '谷歌靠搜索赚取巨额现金流，才能收购 YouTube、安卓并长期孵化 Waymo 自动驾驶。', color: C.teal},
            {badge: 'STRATEGIC INVESTING', heading: '投资 SpaceX 与 Anthropic', metric: '10×+ 回报', body: '英伟达作为全球最会赚钱的公司之一，未来同样可以用账上现金战略投资 OpenAI / SpaceX 等独角兽或并购低估资产。', color: C.lime},
          ]}
        />
      </Sequence>

      <Sequence from={sec(s34Panic.start)} durationInFrames={sec(s34Panic.dur)} name="34 PPT Slide 13：在恐慌中保持信心">
        <SlideShowcase
          tag="PPT Slide 13｜心理博弈"
          title="在恐慌中保持信心：不要被一波波配合打压的利空消息洗下车"
          source="来源：Hobite-US-Equities-2026-12-10.pptx Slide 13"
          imgFile="image13.png"
          globalStartSec={s34Panic.start}
          durationSec={s34Panic.dur}
          kpis={[
            {label: '生存法则', value: '比多数人能扛', sub: '不需要做最抗压的人，只要比大多数散户（甚至比 Cathie Wood）多撑过这两个月', color: C.lime},
            {label: '调节心态', value: '远离盘面噪音', sub: '听音乐、看电影、陪家人朋友、运动旅游，不要每天盯盘放大焦虑', color: C.sky},
          ]}
        />
      </Sequence>

      <Sequence from={sec(s35Contrarian.start)} durationInFrames={sec(s35Contrarian.dur)} name="35 20 年美股经验：逆人性操作">
        <BulletBoardScene
          tag="20 年美股实战心法"
          title="压力最大的时候，正确操作往往与你最想做的操作完全相反"
          source="个人 20 年美股交易经验总结"
          globalStartSec={s35Contrarian.start}
          cards={[
            {badge: 'HUMAN NATURE', heading: '人性本能：想在 $125 割肉', metric: '情绪陷阱', body: '$200 买的跌到 $125，每天早起看到又跌 10%，绝大多数人本能都想止损离场。', color: C.red},
            {badge: 'CONTRARIAN', heading: '逆人性：不要割肉，分批加仓', metric: '严控仓位', body: '既然华尔街想逼你交出筹码，就做相反动作；但务必严控总仓位上限，避免失误。', color: C.lime},
          ]}
        />
      </Sequence>

      <Sequence from={sec(s36History.start)} durationInFrames={sec(s36History.dur)} name="36 去年四次与今年一次抄底复盘">
        <BulletBoardScene
          tag="历史实战底气｜近两年 5 次压力测试"
          title="为什么今天敢在 $125 买入？因为过去两年的逆势操作全部验证"
          source="作者近两年公开回撤期操作复盘"
          globalStartSec={s36History.start}
          cards={[
            {badge: '2025.04', heading: '去年 4 月 7 日大跌切换', metric: 'TLT → QQQ', body: '在 $130 附近果断卖出避险美债 TLT，抄底买入纳指 QQQ。', color: C.sky},
            {badge: '2025 PULLBACKS', heading: '苹果 & 联合健康', metric: 'AAPL $169 / UNH $240', body: '在市场极度恐慌窗口分批接回优质龙头与医疗防御资产。', color: C.teal},
            {badge: '2026', heading: '今年微软回调抄底', metric: 'MSFT $350', body: '今年再次在市场大跌压力位果断介入微软，验证了逆势纪律。', color: C.lime},
            {badge: 'CONFIDENCE', heading: '底气来源', metric: '5 次压力测试', body: '过去每一次扛住恐慌都带来了后续丰厚回报，成为今天买入 NVDA 的底层信心。', color: C.amber},
          ]}
        />
      </Sequence>

      <Sequence from={sec(s37Cost80.start)} durationInFrames={sec(s37Cost80.dur)} name="37 $125 → $170 降杠杆再接回，成本压至 $80">
        <BulletBoardScene
          tag="仓位腾挪实战｜降低持仓成本"
          title="11 月底 $125 杠杆买入 → $170 换 VGT → 今日接回，成本降至 ~$80"
          source="作者 11 月–12 月 NVDA 账户实操路径"
          globalStartSec={s37Cost80.start}
          cards={[
            {badge: 'STEP 1 · NOV 20', heading: '老黄回归前 $125 抄底', metric: '$125 → $170', body: '周五大跌买入后，周一老黄回归暴涨至 $170，单账户盈利约 +75%。', color: C.lime},
            {badge: 'STEP 2 · DE-LEVERAGE', heading: '高位卖出期权换入 VGT', metric: '锁定利润', body: '冲高后平掉全部高杠杆 Call，转入科技 ETF VGT 保留敞口并降低波动。', color: C.sky},
            {badge: 'STEP 3 · DEC 10', heading: '卖 VGT 接回正股与 Call', metric: '综合成本 ~$80', body: '一轮加杠杆—去杠杆—再接回下来，如今即便跌到 $125 依然毫无心理压力。', color: C.teal},
          ]}
        />
      </Sequence>

      <Sequence from={sec(s38HoldCalm.start)} durationInFrames={sec(s38HoldCalm.dur)} name="38 格局放大：80 vs 125 买 400 的公司">
        <BulletBoardScene
          tag="长期视角｜忽略短期噪点"
          title="对于一家未来 $400 的公司，$80、$100 还是 $125 买入差别不大"
          source="5–10 年长期复利视角"
          globalStartSec={s38HoldCalm.start}
          cards={[
            {badge: 'LONG HORIZON', heading: '$150–$170 以下皆可长期持有', metric: '看 5–10 年', body: '只要不是在情绪最高点盲目追高，在 $125–$150 区间买入并长期拿住，无需纠结几点波动。', color: C.lime},
            {badge: 'DETOX', heading: '少看 K 线、少刷账户、少听噪音', metric: '撑过 2–3 个月', body: '别被华尔街打压止损单的震荡洗出去，熬过寒冬两三个月，明年圣诞回头看春天就不远了。', color: C.sky},
          ]}
        />
      </Sequence>

      <Sequence from={sec(s39PriceBeat.start)} durationInFrames={sec(s39PriceBeat.dur)} name="39 股价回调与基本面背离曲线">
        <BlueprintShell beat={chapter01Beats[0]} startSec={s39PriceBeat.start} totalSec={nvdaBuyTotalSeconds}>
          <Ch01PriceBeat />
        </BlueprintShell>
      </Sequence>

      <Sequence from={sec(s40Decade.start)} durationInFrames={sec(s40Decade.dur)} name="40 PPT Slide 14：2016–2026 十年指数级增长">
        <SlideShowcase
          tag="PPT Slide 14｜十年业绩曲线"
          title="2016–2026 十年 CAGR：营收 +45.7%，自由现金流 +56.6%，EPS +68.2%"
          source="来源：Hobite-US-Equities-2026-12-10.pptx Slide 14（FY2016–FY2026）"
          imgFile="image9.png"
          globalStartSec={s40Decade.start}
          durationSec={s40Decade.dur}
          kpis={[
            {label: '2023 → 2026 营收', value: '翻近 10 倍', sub: '$26.97B → $215.94B；明年预测将迈向 $400B+（~75% 增速）', color: C.lime},
            {label: '自由现金流 (FY26)', value: '$96.68B', sub: 'EPS 从 $0.17 飙升至 $4.90，当前市值仅 $3.3T+', color: C.teal},
          ]}
        />
      </Sequence>

      <Sequence from={sec(s41Fin.start)} durationInFrames={sec(s41Fin.dur)} name="41 12 季度营收、OCF 与 FCF">
        <FinancialsScene scene={bullScenes[1]} startSec={s41Fin.start} />
      </Sequence>

      <Sequence from={sec(s42NotMemory.start)} durationInFrames={sec(s42NotMemory.dur)} name="42 为什么英伟达不是美光 / SanDisk">
        <BulletBoardScene
          tag="商业模式辨析｜拒绝周期股误判"
          title="英伟达 ≠ 美光 / SanDisk：不是赚两年就见顶的存储周期股"
          source="半导体产业链壁垒对比"
          globalStartSec={s42NotMemory.start}
          cards={[
            {badge: 'MEMORY CYCLE', heading: '存储芯片（Micron / SanDisk）', metric: '1–2 年周期', body: '存储护城河较浅，竞争对手扩产速度快；一旦产能开出，股价峰值往往就在那一两年。', color: C.red},
            {badge: '30-YEAR COMPOUNDER', heading: '英伟达：已成长 30 年的平台', metric: '下一个 30 年', body: '拥有 CUDA 软件壁垒、每瓦 Token 效率领先与 30 年 GPU 工程积累，未来仍能持续赚 5 年、10 年、30 年。', color: C.lime},
          ]}
        />
      </Sequence>

      <Sequence from={sec(s43Tokens.start)} durationInFrames={sec(s43Tokens.dur)} name="43 推理与每瓦 Token 算力需求">
        <Ch06AgentTokens meta={restChapters[6]} startSec={s43Tokens.start} totalSec={nvdaBuyTotalSeconds} />
      </Sequence>

      <Sequence from={sec(s44MoatsEnd.start)} durationInFrames={sec(s44MoatsEnd.dur)} name="44 CUDA 与全栈壁垒再确认">
        <Ch04Moats meta={restChapters[3]} startSec={s44MoatsEnd.start} totalSec={nvdaBuyTotalSeconds} />
      </Sequence>

      <Sequence from={sec(s45BearBase.start)} durationInFrames={sec(s45BearBase.dur)} name="45 PPT Slide 15：Bear & Base 2027–2037 测算">
        <SlideShowcase
          tag="PPT Slide 15｜十年财务模型（Bear / Base）"
          title="悲观情景 vs 基准情景：FY2032 营收 $468B–$763B，FY2037 最高 $1.38T"
          source="来源：Hobite-US-Equities-2026-12-10.pptx Slide 15"
          imgFile="image11.png"
          globalStartSec={s45BearBase.start}
          durationSec={s45BearBase.dur}
          kpis={[
            {label: 'Bear 2032', value: '$468B / $6.77', sub: '净利润率 35%、FCF ~$184B，几乎零增长下的保守底线', color: C.amber},
            {label: 'Base 2032 / 2037', value: '$763B / $1.38T', sub: '5 年营收翻倍、10 年 EPS 达 $29，年均复合增速仅按 12.5% 保守估算', color: C.lime},
          ]}
        />
      </Sequence>

      <Sequence from={sec(s46BaseBull.start)} durationInFrames={sec(s46BaseBull.dur)} name="46 PPT Slide 16：Base & Bull 2027–2037 测算">
        <SlideShowcase
          tag="PPT Slide 16｜十年财务模型（Base / Bull）"
          title="乐观情景：FY2030 营收 $741B，FY2032 突破 $1.08T（EPS $25.27）"
          source="来源：Hobite-US-Equities-2026-12-10.pptx Slide 16"
          imgFile="image17.png"
          globalStartSec={s46BaseBull.start}
          durationSec={s46BaseBull.dur}
          kpis={[
            {label: 'Bull 2032', value: '$1.08T 营收', sub: '净利润率 54%、FCF $552B；按当前市值计算远期 P/E 仅 ~5–6 倍', color: C.lime},
            {label: '帝国复利', value: '6 年赚回市值', sub: '叠加回购、分红与生态投资，成为全球最庞大的科技帝国之一', color: C.teal},
          ]}
        />
      </Sequence>

      <Sequence from={sec(s47ValTable.start)} durationInFrames={sec(s47ValTable.dur)} name="47 PPT Slide 17：5 年与 10 年退出估值表">
        <SlideShowcase
          tag="PPT Slide 17｜情景估值汇总"
          title="5 年 / 10 年估值对照：Base 年化 17.9%，Bull 前 5 年年化 38.2%"
          source="来源：Hobite-US-Equities-2026-12-10.pptx Slide 17"
          imgFile="image25.png"
          globalStartSec={s47ValTable.start}
          durationSec={s47ValTable.dur}
          kpis={[
            {label: 'Base 2032 (22×)', value: '$343.53', sub: '5 年年化价格回报 +17.9%（反向估值：仅需 4.9% 增速即可年化 10%）', color: C.lime},
            {label: 'Bull 2032 (30×)', value: '$758.14', sub: '5 年年化价格回报 +38.2%（10 年 2037 年化 +29.7%）', color: C.teal},
          ]}
        />
      </Sequence>

      <Sequence from={sec(s48BullVal.start)} durationInFrames={sec(s48BullVal.dur)} name="48 估值与前瞻倍数动态图">
        <ValuationScene scene={bullScenes[5]} startSec={s48BullVal.start} />
      </Sequence>

      <Sequence from={sec(s49Trades1.start)} durationInFrames={sec(s49Trades1.dur)} name="49 实盘展示：11 月底波段总账户 +73%">
        <SlideShowcase
          tag="PPT Slide 19｜实盘验证"
          title="11 月底波段实盘：账户单日暴涨 +73.33%，期权最高 +670%"
          source="来源：作者实盘账户截图（仅供记录，不作为投资建议）"
          imgFile="image21.jpg"
          globalStartSec={s49Trades1.start}
          durationSec={s49Trades1.dur}
          kpis={[
            {label: '11/23 125 Call', value: '+670.64%', sub: '自 ~$6 飙升至 $42，单日兑现超额收益', color: C.lime},
            {label: '03/27 110–130 Call', value: '+117% ~ +169%', sub: '在 $125 恐慌底部果断布局后的真实回报', color: C.teal},
          ]}
        />
      </Sequence>

      <Sequence from={sec(s50Trades2.start)} durationInFrames={sec(s50Trades2.dur)} name="50 实盘明细：低位买入 Call 记录">
        <SlideShowcase
          tag="PPT Slide 19｜买入明细"
          title="11 月 20 日低位分批买入：110 / 120 / 130 Call 建仓记录"
          source="来源：作者交易记录截图"
          imgFile="image22.png"
          globalStartSec={s50Trades2.start}
          durationSec={s50Trades2.dur}
          kpis={[
            {label: '建仓成本', value: '$20.80 – $28.00', sub: '在市场恐慌抛售时分批吸筹长期 Call', color: C.sky},
          ]}
        />
      </Sequence>

      <Sequence from={sec(s51Trades3.start)} durationInFrames={sec(s51Trades3.dur)} name="51 实盘明细：冲高止盈换 VGT">
        <SlideShowcase
          tag="PPT Slide 19｜止盈降杠杆"
          title="冲高至 $170 全部止盈 Call 兑现利润，转入 VGT 降杠杆"
          source="来源：作者交易记录截图"
          imgFile="image23.png"
          globalStartSec={s51Trades3.start}
          durationSec={s51Trades3.dur}
          kpis={[
            {label: '止盈价格', value: '$42.00 – $60.50', sub: '110 Call 从 $27.80 涨到 $60.50 止盈，随后转买 VGT', color: C.lime},
          ]}
        />
      </Sequence>

      <Sequence from={sec(s52Trades4.start)} durationInFrames={sec(s52Trades4.dur)} name="52 实盘明细：Dec 10 今日买回正股与 Call">
        <SlideShowcase
          tag="PPT Slide 20｜12 月 10 日今日操作"
          title="今日（Dec 10）再度出手：卖 VGT 接回 $125.65 正股与 $110 Call"
          source="来源：作者 2026 年 12 月 10 日成交记录"
          imgFile="image24.png"
          globalStartSec={s52Trades4.start}
          durationSec={s52Trades4.dur}
          kpis={[
            {label: '今日成交', value: '$125.65 正股', sub: '同时以 $25.50 买回 03/19/2027 $110 Call（此前 $60 卖出）', color: C.lime},
          ]}
        />
      </Sequence>

      <Sequence from={sec(s53Closing.start)} durationInFrames={sec(s53Closing.dur)} name="53 总结：买正股不上杠杆，3 个月窗口">
        <BulletBoardScene
          tag="总结与建议｜HOBITE 投资笔记"
          title="普通投资者买正股就好，不要上杠杆；12 月不涨，未来 3 个月概率很大"
          source="2026 年 12 月 10 日 · 个人研究观点，不构成投资建议"
          globalStartSec={s53Closing.start}
          cards={[
            {badge: 'FOR INVESTORS', heading: '只买正股，严控 15% 单一仓位', metric: '远离高杠杆', body: '即便我有过波段操作，也同样建议普通朋友只买正股、不上杠杆，避免被时间与波动洗出局。', color: C.lime},
            {badge: 'OUTLOOK', heading: '未来 3 个月修复预期', metric: '保持耐心', body: '如果今年 12 月未能立刻涨回，未来三个月内随着业绩与基本面兑现，涨回来的可能性依然非常大。', color: C.sky},
          ]}
          banner="谢谢观看｜欢迎点赞订阅 @hobite，我们下期深度研究见。"
        />
      </Sequence>

      <Sequence from={sec(s54Outro.start)} durationInFrames={sec(s54Outro.dur)} name="54 结尾品牌页">
        <HobiteIntro series="HOBITE 投资笔记 · @hobite" duration={s54Outro.dur} />
      </Sequence>

      <SubtitleOverlay />
    </AbsoluteFill>
  );
}
