# Multi-Agent Session Handoff (Gemini <-> ChatGPT Plus)

> **Handoff Protocol**: This repository is co-worked across **Gemini** and **ChatGPT Plus**. At the start of any session, read this file alongside `AGENTS.md` and `DAY1_HANDOFF.md`. Before switching models or ending a work block, update the **Current Status**, **Open Items**, and **Session Log** sections below.

---

## 1. Current Snapshot (2026-12-12)

标题、封面、章节和分镜只陈述可核实的事实，禁用问句、反问、情绪词和模型观点。投资判断与个人口播由 hobite 本人提供。能用图表表达就省去文案，画面只保留必要的数据、标注、单位、日期、来源和 hobite 署名。纯实景可无标题。

- **Market week 12/14–18** — [16-shot review](video/out/MarketWeekPreviewBoards/contact.png) and [recording cues](production/MarketWeek-2026-12-14/CUE_CARDS.md). Use MarketWeekPreviewBoards with --clean. Preview timing only.
- **Current TSM cut** — Codex, [36 visual cues](production/TSM/CUE_CARDS_V2.md), Remotion `TSMStory`. [Contact sheet](video/out/TSMStory/contact.png). Six seconds per board is preview timing only. Original TSMPreviewBoards remains for comparison. Align to the owner's next recording before export.
- **Current inventory** — 19 registrations. Gemini can use video/src/tsmStory.json and video/src/TSMStory.tsx. Customer evidence TS11–TS16 lives in research/TSM/sources.csv.
- **Latest local NVDA export by modification date** — Dec 10, `NVDABuyYouTube`, 38:26 in source, `video/out/NVDA-is-a-buy-youtube.mp4`. Inputs include `sourceMedia/NvdaBuyPptx/IsNVDAaBuy.m4a` and `video/src/generated/nvdaBuyCaptions.json`. Separate 10:06 narrated cut in `video/out/NVDA-study-full-narrated.mp4`. Publication status unknown.

- **Workspace root**: `c:\Users\sunyo\Documents\GitHub\videos`
- **Project root**: `investment-research-studio/`
- **Remotion project**: `investment-research-studio/video/` (`publicDir` set to `../sourceMedia` via `video/remotion.config.ts`)
- **Research cutoff**: December 5, 2026 (preserve all existing `S##` source IDs; label any post-cutoff updates separately).
- **Git status**:
  - V1 baseline on p1-video at e1d416e. Check git status before taking ownership. Local media and video/out remain outside Git.
  - Read generated JSON through a script, at most 10 relevant entries per query. Never load entire caption files into chat.

---

## 2. Historical composition inventory (see §1 for newer cuts)

Default format is **1920 × 1080, 30 fps**. Later narrated cuts include audio.

| Composition ID | Duration | Lang | Source Files | Scenes / Scope | Rendered Outputs (`video/out/`) |
| --- | --- | --- | --- | --- | --- |
| `EP001` | 60s (1800f) | EN | `ResearchVideo.ts`, `episode.ts`, `ep001.json` | 4 scenes: `headline` (research question), `chart` (FY24–FY26 Data Center vs total revenue), `cards` (platform vs competitors), `cards` (FY27 Q3 revenue & NT 10-Q / internal control weaknesses). Burned-in timed captions. | `EP001.mp4`, `EP001-still.png`, `EP001-review.html`, `EP001-en.srt`, `EP001-narrated-draft.mp4`, `EP001-scratch-narration.wav` |
| `EP002` | 60s (1800f) | EN | `VisualResearchVideo.ts`, `visualEpisode.ts`, `ep002.json` | 5 animated SVG diagrams (12s each): `stack`, `routes`, `gates`, `economics`, `verdict`. Default `showCaptions: false`. Rejects quantitative/mock series by schema. | `EP002.mp4`, `EP002-still.png`, `EP002-{stack,gates,cost,verdict}.png`, `EP002-en.srt` |
| `EP002Intro` | 22s (660f) | EN | `NewsIntro.tsx`, `newsIntro.ts` | 3 news-hook scenes: Senate hearing (7s, Getty photos), Dec 4 selloff −7.81% / $138.81 (7s, Liquid chart), ≈$3.35T market cap & "Sell, hold, or buy?" (8s). | `EP002-intro.mp4`, `EP002-intro-review-*.png` |
| `EP002WithIntro` | 82s (2460f) | EN | `index.tsx` | Sequences `EP002Intro` + `EP002`. | `EP002-with-intro.mp4`, `EP002-intro-transition.png` |
| `EP003Chinese` | 72s (2160f) | ZH | `EP003Chinese.tsx`, `ep003.ts` | 8 full-SVG Hobite Capital scenes: `brand` (Hobite intro), `value` (close price line), `quarter` (`RackAisle` 3D perspective + FY27 Q3 revenue/GM), `history` (FY24–FY26 FCF), `bridge` (FY26 OCF→FCF + Groq payment), `multiple` (FY28E forward PE ≈8.4×), `guidance` (FY28 growth & GM), `close` (3-metric summary). | `EP003-zh-hobite.mp4`, `EP003-zh.mp4`, `EP003-zh-data.mp4`, `EP003-hobite-*.png` |
| `EP004Chinese` | 46s (1380f) | ZH | `SeriesShorts.tsx`, `seriesShortsData.ts` | 4s `HobiteIntro` + 4 AI capex scenes: Who pays (`RackAisle`), Alphabet & Meta 9M capex bars, Capex ÷ OCF ratio, illustrative capex breakdown branches. | `EP004-zh-hobite.mp4`, `EP004-zh-check.png` |
| `EP005Chinese` | 46s (1380f) | ZH | `SeriesShorts.tsx`, `seriesShortsData.ts` | 4s `HobiteIntro` + 3 accelerator comparison scenes: Llama 3.1 8B 8-chip array (`Chips`), MLPerf Training v6.1 race (AMD MI355X vs NVIDIA B200), inference TCO comparison framework (marked `待核验`). | `EP005-zh-hobite.mp4`, `EP005-zh-check.png` |
| `NVDAStudyBoards` | 10 frames | ZH | `NVDAStudyBoards.tsx` | 10 static chapter boards for long-form study: Brand cover + 9 chapters (暴跌与财报, 龙头地位, 产品与技术架构, 六层护城河, 竞争与推理成本, 未来五年的增长, 已披露风险与待查事项, 估值反推, 投资判断与跟踪条件). | `NVDA-study-contact-sheet.png`, `NVDA-study-keyframes.zip`, `NVDA-study-keyframes/` |
| `NVDAStudyCh01` | 107s (3210f) | ZH + Audio | `NVDALongformCh01Ch02.tsx`, `nvdaLongformData.ts` | Synced to `ch00.wav` (41.4s: 19s `ColdOpenHook` + 23s `HobiteIntro`) + 2s `ChapterBumper 01` + `ch01.wav` (62.7s: 15s price + 15s earnings + 33s events). | Included in `NVDA-study-full-narrated.mp4` |
| `NVDAStudyCh02` | 65s (1950f) | ZH + Audio | `NVDALongformCh01Ch02.tsx`, `nvdaLongformData.ts` | 2s `ChapterBumper 02` + synced to `ch02.wav` (62.5s: 13s area + 17s margins + 15s DC split + 18s R&D/buyback). | Included in `NVDA-study-full-narrated.mp4` |
| `NVDAStudyCh01To02` | 172s (5160f) | ZH + Audio | `NVDALongformCh01Ch02.tsx`, `nvdaLongformData.ts` | Narrated Chapters 00–02 combined. | Included in `NVDA-study-full-narrated.mp4` |
| `NVDABullCase` | 95s (2850f) | ZH | `NVDABullCase.tsx`, `nvdaBullData.ts` | Data-heavy Buy-NVDA cut: unified `HobiteIntro` (5s) + TradingView long-term pullback + 12-quarter Revenue/OCF/FCF & FY28 projections + `$390B` commitments & hyperscaler capex + GB200 vs Vera Rubin NVL72 specs + Jensen Huang / AWS quotes + Valuation (`估值与前瞻倍数`). | `NVDA-bull-case.mp4` (17.6 MB), `NVDA-bull-stills/frame-*.png` |
| `NVDAStudyCh03To09` | 434s (13020f) | ZH + Audio | `NVDALongformCh03To09.tsx`, `nvdaLongformRestData.ts` | Narrated Chapters 03–09 synced to `ch03.wav`–`ch09.wav` natural breath pauses + 2s `ChapterBumper` transitions. | Included in `NVDA-study-full-narrated.mp4` |
| `NVDAStudyFull` | 606s (18180f) | ZH + Audio | `NVDALongformCh03To09.tsx` + `NVDALongformCh01Ch02.tsx` | Complete 10m 06s flagship narrated master cut (`ch00.wav`–`ch09.wav` loudness-matched from `sourceMedia/NvNarrativeCH/*.m4a`, 9 bumpers + 26 synced scenes). | `NVDA-study-full-narrated.mp4` |

---

## 3. Code, Data & Visual Conventions

- **Tech stack**: Node >= 24 (ESM), Remotion `4.0.548`, React `19.2.0`, TypeScript `5.9.3` (`strict: true`, `moduleResolution: "NodeNext"`, `allowImportingTsExtensions: true`).
- **Evidence discipline** (`AGENTS.md`):
  - Every quantitative claim and screen footer must cite valid `S##` source IDs and state data status (reported vs derived vs framework vs pending).
  - No mock data in renders. `episode.ts` (`validateEpisode`) and `visualEpisode.ts` (`validateVisualEpisode`) enforce runtime validation.
- **Component patterns**:
  - `ResearchVideo.ts` & `VisualResearchVideo.ts` use `React.createElement` in `.ts` files so `node --check` and `node --test` can run without transpilation.
  - Newer compositions (`NewsIntro.tsx`, `EP003Chinese.tsx`, `SeriesShorts.tsx`, `NVDAStudyBoards.tsx`) use `.tsx` JSX and full-canvas `1920×1080` `<svg>` motion graphics.
  - Reusable Chinese brand modules exported from `EP003Chinese.tsx`: `HobiteIntro`, `RackAisle` (reused in `SeriesShorts.tsx` and `NVDAStudyBoards.tsx`).
  - Deterministic animations only (`useCurrentFrame()` + `interpolate()`, optionally `Easing.out(Easing.cubic)`).
- **Owner Editorial Rules (CRITICAL — apply to all future videos)**:
  - **NEVER display "待核验" / "TBD" / unverified placeholders on screen.** Either verify and present the number, or omit the metric.
  - **Data, charts, and real imagery first; minimize prose/literature on screen** (the owner will narrate commentary).
  - **NO question titles and NO AI opinions on screen**: Titles must state facts only (never use `?` / `？` in slide/scene titles). Do not render AI commentary, jokes, or prose explanations—keep only data, charts, and primary visuals.
  - **Buy-NVDA focus**: emphasize 12-quarter Revenue/OCF/FCF + FY2028 projections, concrete hardware/rack technical superiority (GB200 NVL72 -> Vera Rubin NVL72), and authoritative internet/industry quotes.
  - **Hobite branding**: `hobite.vecel.app` uses the exact same pill-badge theme as YouTube, Xiaohongshu, X, and Email in `HobiteIntro`.
  - **Valuation page title**: Do NOT use "反推需要多少盈利"; use clean forward valuation framing (`估值与前瞻倍数`).
  - **Local visual assets**: Leverage owner-provided images in `sourceMedia/NvdaBull/` and official NVIDIA renders in `sourceMedia/NvdaTech/` via `staticFile(...)`. **NEVER shrink shared images into tiny corner thumbnails** — either give them a dedicated full-stage slide (`~1720×670`) or omit them.
  - **Rich motion**: Prefer live SVG motion (data-bus pulses, rotating hub-and-spoke networks, laser scan lines, bar shimmer, animated clocks) over static card grids.
- **Visual design system (Hobite / Research dark theme)**:
  - Background: radial gradient `#19384a` → `#08141f` with `56×56` `#67c8ff` low-opacity grid.
  - Palette: Lime `#c5f267` (primary accent / progress bar), Sky `#67c8ff` (secondary accent), Red `#ff7387` / `#ff889b` (selloff / risk / deduction), Ink `#eef4f8`, Muted `#a9bfd0`.
  - Layout: Top-left lime bar + series label, large title, main SVG visual, bottom divider + left source footer + right `hobite` mark + 7px lime bottom progress bar.
  - Fonts: `Inter, Segoe UI, Arial, sans-serif` (EN); `Microsoft YaHei UI, Microsoft YaHei, Arial, sans-serif` (ZH).

---

## 4. Quick Verification Commands (PowerShell)

From `investment-research-studio/`:
```powershell
python research/NVDA/validate.py
```

From `investment-research-studio/video/`:
```powershell
npm.cmd run check
npm.cmd run typecheck
npm.cmd run compositions
```

---

## 5. Open Items & Pending Decisions

1. **`TSMStudy` (Investment Research 02 — Mode B)** — Round 1 ready (`research/TSM/validate.py` PASS, `video/out/TSMPreviewBoards/contact.png` + `board-01..04.png`, `production/TSM/brief.md`, `production/TSM/CUE_CARDS.md`). Next: owner reviews the 4 direction boards (or adjusts scenario parameters), records one continuous `.m4a` using `CUE_CARDS.md`, then AI expands the remaining 8 boards and aligns to voice.
2. **Automation backlog** — Scheduled research, automatic slide matching and folder watchers remain proposals. See HOBITE_WORKFLOW.md §6.
3. **Research and release** — Check current filings, rights, disclosures and the exact cut before publication. Revisit inference TCO and DCF if used. Existing Chinese recordings are available.
4. **Next workflow pilot** — Use the episode brief for one new research question. Log owner minutes, revisions and full renders. For NVDA follow-ups identify the intended cut first. Chapters 03–09 already exist.

---

## 6. Session Log

### 2026-12-12 · MarketWeek 编辑规则

16 镜使用事实标题与数据提示，按作者录音定时。旧文案和其他项目早期示例均以顶部最新规则为准。

### 2026-12-12 (Codex — MarketWeek revision)
- Rebuilt the 16 shots around the Friday KRE / SOXX divergence, corrected lending categories and KRE close. Verified the clean sheet, typecheck and nine checks. Awaiting narration.


### 2026-12-12 (Codex — TSM storyboard V2)
- Created 36 preview shots. Keep the 19% / 17% customers anonymous. Use the V2 cues for recording. No full render.


### 2026-12-12 (Gemini — Started `TSMStudy` Round 1 from `production/TSM/PLAN.md` on `p2-tsm`)
- Built primary TSM research dataset under `research/TSM/` (`sources.csv` `TS01`–`TS10`, `financial_history.csv` covering 2021–2025 annuals & 4Q23–3Q26 12 quarters in NT$B, `valuation_scenarios.csv` with 1:5 ADS parity `$316.04` vs `$330.97` and 5-year dividend-inclusive IRR, verified by `python research/TSM/validate.py`).
- Extracted Drive semiconductor decks `D00`, `D01`, `D04`, `D06`, `D07` via `ingest_pptx.py` into `sourceMedia/TsmD00..TsmD07/` (104 media files + slide manifests).
- Created `production/TSM/brief.md`, `production/TSM/CUE_CARDS.md` (12-scene Mode B speaking prompts), and `TSMPreviewBoards` (4 core direction boards: 3Q26 FCF waterfall, 2nm GAA & good-die economics, CoWoS compound-yield bottleneck, 5-year IRR & 4 risk paths). `npm.cmd run check` 9/9 and `typecheck` passed.

### 2026-12-12 (Gemini — V1.2 Vision QA fixes, Mode B PPTX/Caption CLIs & Workflow Tests)
- Multimodal contact-sheet QA caught and fixed two visual bugs: (1) reused `NVDABullCase` scenes inside `NVDABuyYouTube` had pinned 100% progress bars because `BullShell` hardcoded `bullTotalSeconds` (`95s`) instead of accepting `totalSec`; (2) `EP005Chinese` (`SeriesShorts.tsx`) still rendered a forbidden `"待核验"` placeholder on screen (replaced with `"TCO ÷ 有效输出"`). Also improved mixed uppercase/symbol/CJK width estimation in `HobiteShell.tsx`.
- Stamped `#NN F####` scene/frame badges onto `preflight.mjs` contact-sheet tiles, added container-duration fallback in `probe()`, and tightened `episode-plan.mjs` so `EP003`–`EP005`, `NVDAStudyBoards`, and `NVDARubinZoomDemo` enforce exact source durations rather than silently stretching to `durationInFrames`.
- Completed Mode B local CLI tooling: expanded `ingest_audio.py` with multi-thread CPU execution and 30+ domain/ASR homophone corrections, added `scripts/query_captions.py` (`npm.cmd run captions`, hard-capped at ≤10 rows), added `scripts/ingest_pptx.py` (`npm.cmd run ingest:pptx`, extracts PPTX media + dimensions + speaker notes to `slides.md`), and added `video/test/workflow.test.js` (`npm.cmd run check` now passes 9/9).

### 2026-12-12 (Codex — Gemini review of PR #3, V1.1)
- Added a shared HobiteShell, moved the existing captions intact to src/generated, and shared the 54-scene timeline with preflight. Use the commands in HOBITE_WORKFLOW.md §5 from video/.
- npm check passed 6/6 and typecheck passed. Reviewed NVDABuyYouTube (54 frames) and NVDAStudyFull (35 frames) contact sheets. EP002WithIntro also generated 9 previews. Local Nv00.m4a smoke run produced 12 draft cues and 17 pauses. Verify recognition against voice before using any draft.
- Output logs are in video/out/production.jsonl. Earlier MP4s predate these edits. Full export, scheduling and publication were outside this review.

### 2026-12-12 (Codex — channel operations)
- Added the shared workflow and reusable episode brief, updated the entry point and reconciled the snapshot against local source and export names. The proposed automation queue is design only. No scheduled jobs, API purchases or uploads were initiated.

### 2026-12-06 (Gemini — Integrated Owner's 10 Recorded Voice Tracks into 10m 06s Master Cut)
- Audited all 10 owner recordings in `sourceMedia/NvNarrativeCH/` (`Nv00.m4a`, `Nv00001.m4a`, `NVDA02.m4a`, `nv03.m4a`–`Nv09.m4a`, total raw voice ~581.8s).
- Decoded and loudness-matched all 10 tracks with soft-knee limiting into `sourceMedia/NvNarrativeCH_mastered/ch00.wav`–`ch09.wav` (preserving raw `.m4a` files untouched).
- Mapped every sub-scene transition in `nvdaLongformData.ts` and `nvdaLongformRestData.ts` to the exact natural breath pauses in the owner's recordings, and mounted Remotion `<Audio>` tracks per chapter (each starting cleanly right after its 2s `ChapterBumper`).
- Rendered full 10m 06s (`606s` / `18,180` frames) H.264 + AAC narrated master video: `video/out/NVDA-study-full-narrated.mp4`.

### 2026-12-06 (Gemini — Final Polish of Owner-Edited Voiceover Script & SRT)
- Lightly polished owner's hand-edited `production/NVDA/NVDA_study_full_zh_narration.md` (fixed minor typos `英伟->英伟达` / `他->它`, aligned `240` back to on-screen `$230+` and `同时产生` to single-trigger `RISK OVERRIDE`, and trimmed 3 dense lines so every cue reads comfortably within its exact window).
- Synced `production/NVDA/NVDA_study_full_zh.srt` to match the final narration word-for-word.
- **Next**: Ready for audio generation / recording and muxing with `NVDA-study-full.mp4`.

### 2026-12-06 (Gemini — Chinese Voiceover Script & SRT Subtitles for `NVDAStudyFull`)
- Wrote frame-accurate 06:00 (360s) Chinese voiceover script aligned to all 35 sequences of `NVDAStudyFull`: `production/NVDA/NVDA_study_full_zh_narration.md`.
- Generated matching 51-cue timestamped Chinese subtitle track: `production/NVDA/NVDA_study_full_zh.srt`.
- **Next**: Owner records narration in Audacity (or requests any timing/wording adjustments so scene `seconds` can be synced to final audio).

### 2026-12-06 (Gemini — v2 Flagship Upgrade: Cold Open, S11 Audit, Engineering Moat, Big-4 CapEx & Scorecard)
- Registered `S57` (Microsoft Q1 FY27 10-Q CapEx `$39,367M` 3M) and `S58` (Amazon Q3 2026 10-Q CapEx `$175,670M` 9M) in `research/NVDA/sources.csv`; `python research/NVDA/validate.py` passed (`58 sources`).
- Upgraded `NVDAStudyFull` (now `366s` / `10,980` frames, 35 sequences):
  1. Added 14s `ColdOpenHook` before `HobiteIntro` + 2s `ChapterBumper` transitions before all 9 chapters.
  2. Added `ch02-rd-buyback` (`$29.8B` annualized R&D, `1.8%` SBC/revenue, shrinking diluted share count `25.35B → 24.19B`).
  3. Added `ch03-roadmap` (`Hopper $18B/GW → Blackwell $25B/GW → Vera Rubin $40B/GW → Feynman`).
  4. Added `ch05-iceberg` (Software-engineer switching-cost iceberg + cluster MFU `46% vs 31%` TCO simulation).
  5. Added `ch06-agent-tokens` (50–100× Agentic AI token multiplier) and upgraded `ch06-big4-capex` (AMZN/GOOG/META/MSFT SEC CapEx + `CapEx × A × B × C` funnel).
  6. Added `ch07-s11-audit` (`$81.0B` AR DSO `~63.7 days` myth-busting + `$109.7B` equity portfolio & `-$25.5B` OCF gain adjustment).
  7. Added `ch09-scorecard` (Hobite 7-dimension scorecard `86.4/100` + 4-rule `RISK OVERRIDE` redline panel).
- Visually QA'd all 9 new scenes (`video/out/NVDA-v2-qa/*.png`), fixed 6 minor text spacings, and rendered full H.264 `video/out/NVDA-study-full.mp4`.

### 2026-12-06 (Gemini — Master Plan Saved + Complete 00–09 `NVDAStudyFull` Built & Rendered)
- Saved optimized ChatGPT + owner editorial blueprint to `MASTER_PLAN_NVDA.md` and linked it in `START_HERE.md`.
- Upgraded Chapter 01–02 (`nvdaLongformData.ts`, `NVDALongformCh01Ch02.tsx`): added FY27 Q4 `$130B ± 3%` guidance bar, full 6-item Nov 8–Dec 4 governance/earnings timeline, and Hyperscale (+71%) vs AI Clouds/Enterprise (+195%) growth split.
- Added 3 major animated scenes to Chapters 03–09 (`nvdaLongformRestData.ts`, `NVDALongformCh03To09.tsx`): `ch06-jevons` (Jevons paradox & 5-factor AI compute demand), `ch07-margin` (GAAP gross margin trend 73.4% → 74.8% → Q4 71.5% guidance), and `ch08-scenarios` (FY2030 Bear/Base/Bull + 30-cell EPS × PE sensitivity heatmap).
- Visually QA'd all new frames (`video/out/NVDA-full-qa/*.png`), polished Jevons bar spacing, added `npm.cmd run longform:full:render`, and rendered full 260s / 7,800-frame `video/out/NVDA-study-full.mp4`.
- **Next**: Owner review of `NVDA-study-full.mp4`, then apply any pacing/content edits and record Chinese narration.

### 2026-12-06 (Gemini — Full-Stage Visual Upgrade + Official NVIDIA Hardware Renders)
- Downloaded official NVIDIA hardware renders into `sourceMedia/NvdaTech/` (`nvidia-rubin-platform.jpg`, `gb200-nvl72-og.jpg`, `vera-rubin-arch.webp` from S05/S36/S52).
- Enforced owner's new visual rule: never shrink shared images into small thumbnails.
  - Removed the tiny Sankey box from `NVDABullCase.tsx` (replaced with a clean 3-year `$18.1B -> $115.8B` bar comparison).
  - Upgraded `NVDALongformCh03To09.tsx` to 9 scenes (`124s` total; `NVDAStudyFull` `219s`): added full-bleed `ch03-rack` (official Vera Rubin rack cluster + scan line + floating spec pills), animated 5-tier pulse bus in `ch03-tech`, rotating hub-and-spoke 6-moat network in `ch04-moats`, and dedicated full-stage `ch06-commitments` slide for the `$390B` chart.
- Re-rendered updated preview stills in `video/out/NVDA-longform-ch03-09-preview/` (no MP4 rendered yet, awaiting owner preview).

### 2026-12-06 (Gemini — Long-form Chapters 03–09 Preview Ready)
- Built `video/src/nvdaLongformRestData.ts` and `video/src/NVDALongformCh03To09.tsx` completing Chapters 03 through 09 (`ch03-tech`, `ch04-moats`, `ch05-competition`, `ch06-growth`, `ch07-risks`, `ch08-valuation`, `ch09-verdict`) under all owner editorial rules (zero "待核验", heavy data/charts/specs, `sourceMedia/NvdaBull/` imagery, quotes, clean valuation title).
- Registered `NVDAStudyCh03To09` (112s / 3,360f) and `NVDAStudyFull` (207s / 6,210f) in `video/src/index.tsx`.
- Passed `npm.cmd run check` (6/6) and `npm.cmd run typecheck` (0 errors).
- Rendered preview stills only (no MP4 yet, per owner instruction) in `video/out/NVDA-longform-ch03-09-preview/*.png`, visually inspected all 7 chapters, and tightened bar spacing on `ch03-tech.png`.
- **Next**: Owner preview in Remotion Studio (`npm.cmd run studio`) or via the 7 PNG stills; adjust any chapter timing/content before rendering final MP4.

### 2026-12-05 (Gemini — `NVDABullCase` & Editorial Rules Update)
- Implemented all 7 owner editorial directives:
  1. Removed "待核验" from `NVDAStudyBoards.tsx` and `NVDALongformCh01Ch02.tsx` (replaced with verified GAAP net margin / FCF / `$390B` commitments).
  2. Unified `HobiteIntro` (`EP003Chinese.tsx`) so `hobite.vecel.app` (`WEB`) shares the exact same pill-badge and lime/sky theme as `YT`, `XHS`, `X`, and `MAIL`.
  3. Removed "反推需要多少盈利" from `NVDAStudyBoards.tsx` (renamed to `估值与前瞻倍数`).
  4. Built `video/src/nvdaBullData.ts` and `video/src/NVDABullCase.tsx` (registered as `NVDABullCase`, 95s / 2,850f, `npm.cmd run bull:render`) featuring 12-quarter Revenue/OCF/FCF + FY2028 projections, GB200 vs Vera Rubin NVL72 official specs (HBM4, NVLink 6, 3.6 Exaflops NVFP4, MLPerf v6.1 up to 2×), Jensen Huang & AWS quotes, and all 5 `sourceMedia/NvdaBull/` images (`NVDA_2026-11-20_10-52-32.png`, `nvda_sankey_q32024.png`, `nvidia-supply-related-commitments-fy2025-fy2027.webp`, `nvidia-1201077_1280.jpg`, `IMG_6589-1920x1440.webp`).
- Visually inspected all 7 settled stills (`video/out/NVDA-bull-stills/frame-*.png`), fixed Sankey z-order overlay & 2 text widths, re-verified stills, and rendered `video/out/NVDA-bull-case.mp4` (17.6 MB, 2,850 frames, 95s, H.264).
- **Next**: Owner review of `NVDA-bull-case.mp4`; optionally re-render `NVDA-longform-ch01-02.mp4` with the updated intro/Ch02 or continue animating remaining long-form chapters.

### 2026-12-05 (Gemini — Long-form Chapters 01–02 Animated Cut)
- Built `video/src/nvdaLongformData.ts` and `video/src/NVDALongformCh01Ch02.tsx` using only verified figures from `research/NVDA/financial_history.csv`, `evidence_matrix.csv`, `sources.csv`, and `video/src/nvdaQuarterly.json`.
- Fixed two pre-existing JSX syntax errors in `video/src/EP003Chinese.tsx` (lines 27 and 76) so `npm.cmd run typecheck` passes cleanly across the whole repo.
- Registered `NVDAStudyCh01` (50s), `NVDAStudyCh02` (45s), and `NVDAStudyCh01To02` (95s) in `video/src/index.tsx` and added `longform:ch01-02:render` to `video/package.json`.
- Verified `npm.cmd run check` (6/6 passed), `npm.cmd run typecheck` (0 errors), and `npm.cmd run compositions` (11 compositions discovered).
- Rendered and visually inspected 6 settled keyframes (`video/out/NVDA-longform-ch01-02-stills/frame-{450,900,1350,1800,2250,2700}.png`), fixed 3 minor label overlaps, re-verified stills, and rendered `video/out/NVDA-longform-ch01-02.mp4` (2,850 frames, 95s, 1920×1080 @ 30fps, H.264, 5.2 MB).
- **Next**: Animate Chapters 03–04 (`产品与技术架构` + `六层护城河`) or adjust pacing/narration for Ch01–02 per user feedback.

### 2026-12-05 (Gemini)
- Audited full repository structure, `git log` / `git status`, `video/package.json`, `video/remotion.config.ts`, `video/tsconfig.json`, `AGENTS.md`, `DAY1_HANDOFF.md`, `video/out/` outputs, and all Remotion compositions/data files under `video/src/`.
- Made no code changes to Remotion components or research data.
- Created this `SESSION_HANDOFF.md` and linked it from `START_HERE.md` to support seamless switching between Gemini and ChatGPT Plus.
- **Next**: Waiting for user's next instruction.
