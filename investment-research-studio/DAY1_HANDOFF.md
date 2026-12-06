# EP001 Day 1 交付记录

## 已完成

- 从本机已有的 AI Investment Research Studio 项目副本接续工作。已阅读 AGENTS.md、README.md、START_HERE.md、brief.md 和原 Day 1 记录。原压缩包在本次会话中下载失败，因此没有做字节级对比。工作副本保留原 12 个来源 ID、7 条证据矩阵记录、46 条初版财务记录及 15 分钟分镜。
- 核对 2026-12-05 截止的 SEC 财报状态、治理公告、旧财务文件和报告口径。维护了 36 个来源、18 条证据矩阵记录，覆盖 FY2021–FY2026 与连续 12 季，其中 FY2027 Q3 标为业绩披露、10-Q 延期。对基准记录注明厂商、系统、质量目标、分组、版本、节点数、卡数和适用边界。
- 新建 Remotion + React + TypeScript 源项目。60 秒、1080p、30 fps，包含中文屏幕字幕、引用页脚和可复用的标题、图表与双栏场景。另保存四段中文旁白草稿。

## 验证结果

| 检查 | 执行结果 |
|---|---|
| `python research/NVDA/validate.py` | 通过。检查 CSV 结构、ID 引用、期间连续性、现金流关系、年度勾稽和原精度对比。已知差额打印在结果中 |
| 在 video 下执行 `npm run check` | 通过。检查 TS 场景组件语法和 1,800 帧时间轴，校验脚注 ID、关键财务数字、字幕及数据状态 |
| 在 video 下执行 `npm install` | npm 官方注册表 DNS 解析失败。离线安装同样失败，缓存缺少 @remotion/cli |
| 在 video 下执行 `npm run typecheck` 和 `npm run render` | 缺少 tsc 和 remotion 命令。尚无合成截图或 MP4，完整类型、浏览器画面、中文字体和解码验收待跑 |

## 接续顺序

1. 继续跟踪正式 10-Q、整改与调查更新。核对最新文件后逐列比较 11 月 17 日 8-K 披露，单独记录快照日之后的变化。
2. 补投资者研究所需的可比推理 TCO、市场份额分母、云厂商资本开支与融资、历史价格和承诺到期表。具体检查项见 research/NVDA/day1_update.md。
3. 在可联网的 Windows 环境装好依赖，依次运行 typecheck、compositions、still、render。检查 MP4 为 1920 × 1080、30 fps、60 秒，逐场检查字幕和来源页脚。制作完整版本时再录旁白、校对字幕时序及做音画质检。当前未出投资评级，未发布视频。

项目入口为 README.md。开发命令在 video/README.md。
