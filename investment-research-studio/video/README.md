# Remotion 60 秒样片

EP001 为 1920 × 1080、30 fps、1800 帧。使用本地文字与图表构件。中文屏幕字幕和来源 ID 由 src/ep001.json 提供，旁白另见 ../production/NVDA/prototype_narration.md。

Windows PowerShell，Node.js 24：

```powershell
npm install
npm run check
npm run typecheck
npm run compositions
npm run still
npm run render
```

渲染目标为 out/EP001.mp4。用 npm run studio 可预览和拖动时间轴。渲染前需能访问 npm，以及 Remotion 首次启动所需的浏览器下载源。配置遵循 [Remotion 安装文档](https://www.remotion.dev/docs/installation) 和 [渲染文档](https://www.remotion.dev/docs/render)。如中文字体显示异常，检查系统是否有 Microsoft YaHei 或 Noto Sans CJK SC。

复用时在 JSON 中替换片名、截止日期、场景、数据、已验证状态和来源。场景秒数按 FPS 转成帧。可用场景类型为标题、横向比例图和两栏卡片。第一个测试验证 EP001 的四段时间轴，第二个测试将图表、最新季度营收和来源 ID 与研究数据核对。创建新一期时同步更新对应测试及来源核查路径。禁止将占位数字标成已核实数据。

本次 Windows 环境的 npm 注册表无法解析，离线缓存也缺少 @remotion/cli。实际通过了无依赖数据和时间轴测试。tsc、Remotion Studio、试帧和 MP4 渲染仍待依赖可用后验证。
