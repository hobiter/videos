# EP001 Day 1 handoff | December 5, 2026

## Local continuation | December 5, 2026

- Verified repository write access by creating, reading, and removing a temporary file in the project root. The earlier write-access blocker below is historical and no longer applies.
- Installed the pinned dependencies with `npm.cmd ci` after the sandbox blocked child-process creation. Preserved existing working-tree edits and source IDs.
- Reran the research validator successfully: 45 sources, 22 claims, six fiscal years, 12 consecutive quarters, and 20 supplemental observations. The nine previously documented rounding differences remain.
- All four video tests and TypeScript typecheck pass. Composition discovery confirms EP001 at 1920 × 1080, 30 fps, 1,800 frames, and 60 seconds.
- Rendered `video/out/EP001-still.png` at frame 470 and visually inspected it: chart labels, captions, units, filing date, and source S13 are readable and contained within the frame.
- Completed a fresh H.264 `video/out/EP001.mp4` render: all 1,800 frames rendered and encoded successfully. Rebuilt the browser review and 11-cue English SRT with `npm.cmd run review`.
- Reopened S13 (FY2026 Form 10-K) and S04 (late notice) directly on SEC. The submissions JSON did not yield an inspectable filing listing through the browsing tool; the existing scoped filing-status conclusion remains unchanged. This is a research refresh, not publication clearance.
- Installation reported six high-severity dependency findings; subsequent production-only and full `npm.cmd audit --json` checks both reported zero. The initial and subsequent reports disagree; no automatic dependency upgrades were applied.

The existing narrated draft remains a prior review artifact. Narration listening review, a complete visual pass, rights/disclosure review, and a fresh SEC status check remain required before publication. Valuation and investment rating remain pending.

Updated the existing EP001 project with English titles, timed captions, storyboard, and a matching narration script. The Remotion prototype has four scenes at 1920 × 1080 and 30 fps. It lasts 1,800 frames and has no recorded audio yet.

## Completed

- Rechecked the FY2026 Form 10-K, selected historical 10-Qs, the FY2027 Q3 earnings package, and the late-filing notice. No full Q3 Form 10-Q surfaced in the sources checked through the cutoff.
- Retained six fiscal years and 12 consecutive quarters. Filled 24 historical financial fields, added 20 supplemental observations, and expanded the registry and evidence matrix to 45 sources and 22 claims.
- Rechecked the AMD/NVIDIA training submissions and added two Google-submitted DeepSeek-V3 runs. Their different accelerator counts limit direct comparison. Matched inference economics and peer capex remain open.
- Cross-checked the December 4 regular-session close using secondary historical-price tables and recorded the closing-price return convention in the research note.

## Validation

| Check | Result |
| --- | --- |
| `python research/NVDA/validate.py` | Passed. Validated schemas, source IDs, period continuity, FCF arithmetic, and annual/quarter reconciliation. Logged nine small reconciliation differences within explicit cumulative tolerances. |
| `npm.cmd run check` from `video/` | Passed all four tests for runtime-independent checks, including source links, chart values, exact frame count, mock-data rejection, and English timed captions. |
| Online and offline npm installs | Blocked. DNS resolution failed for the online attempt, and the offline cache lacked `@remotion/cli`. |
| `typecheck`, `compositions`, `still`, `render` | Attempted. TypeScript and Remotion executables were unavailable because dependencies could not be installed. No still image or MP4 was produced. |
| GitHub workspace write and commit | The supplied GitHub project path was readable and denied write access from this session. The updated files are in the packaged copy. No repository commit was made. |

On a Windows environment with access to the npm registry, use the commands in [video/README.md](video/README.md). Once rendered, verify the exact duration, confirm caption readability across all four scenes, and record narration from the timed English script. Refresh the filing status before publishing. The [research update](research/NVDA/day1_update.md) tracks the remaining research gaps.

## English rough-cut review

The offline review cut is playable in a browser with scene navigation and a scrubber. Build it and the 11-cue English SRT with `npm.cmd run review` from `video/`. Both use the same 60-second episode data as Remotion. The Windows session could not access an installed speech voice. The rough cut is silent, and the Remotion MP4 still requires npm access.

## Remotion render completed

The Windows PowerShell render succeeded. Output: [EP001.mp4](video/out/EP001.mp4). The MP4 metadata confirms H.264, 1920 × 1080, 30 fps, 1,800 frames, and 60 seconds. The cut is silent and ready for pacing review and scratch narration.

## Narrated review draft

The Windows English scratch voiceover follows all 11 caption cues. The mono WAV is 60 seconds. The narrated draft combines that track with the original Remotion video. All 1,800 H.264 video packets and their timestamps match the silent render. The output contains mono AAC and is ready for listening review.

- [EP001-narrated-draft.mp4](video/out/EP001-narrated-draft.mp4)
- [EP001-scratch-narration.wav](video/out/EP001-scratch-narration.wav)
