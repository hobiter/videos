# EP001 Remotion prototype

The 60-second composition runs at 1920 × 1080, 30 fps, and 1,800 frames. It has English on-screen text and timed captions. The [narration script](../production/NVDA/prototype_narration.md) follows the caption cues. The Remotion render is silent; an existing scratch WAV and narrated draft in `out/` are separate review artifacts awaiting listening review.

From this directory in PowerShell with Node.js 24:

```powershell
npm.cmd install
npm.cmd run check
npm.cmd run typecheck
npm.cmd run compositions
npm.cmd run still
npm.cmd run render
```

Studio is available through `npm.cmd run studio` after installation. The render target is `out/EP001.mp4` and the still target is `out/EP001-still.png`. The first Remotion run may need to download Chromium. Remotion packages use the same pinned version, following the [official setup documentation](https://www.remotion.dev/docs/brownfield).

Use `src/ep001.json` for episode copy, cited values, and caption timings. Each scene starts its captions at zero seconds relative to that scene. `src/ResearchVideo.ts` renders reusable headline, revenue chart, and card scenes. Source IDs resolve through the research source registry. The Node checks run independently of the Remotion dependencies.

## Offline review cut

Run `npm.cmd run review` from this directory with Node.js 24. This command uses the existing episode JSON and runs without npm dependencies. Open `out/EP001-review.html` to play, scrub, or jump to a scene. It mirrors the episode duration, content, chart values, source footers, and caption timings. The layout is a browser approximation of the Remotion composition.

The same command writes `out/EP001-en.srt` for use as a separate subtitle track. The review has no audio. Use the timed narration script for recording.
