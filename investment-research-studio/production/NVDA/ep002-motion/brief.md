# EP002 | Motion revision

The target is the existing 82-second episode at 1920 × 1080 and 30 fps. The cut stays silent, with English graphics and separate English and Mandarin voiceover scripts. A handmade barefoot print stamps the decision scene and returns at the close.

| Direction | Visual treatment |
| --- | --- |
| A · Market collage | Warm newsprint, plum panels, and coral market data. The close-to-close line draws across the page and lands on the decision. Recommended for the news beats. |
| B · Blueprint | Indigo drafting paper, cyan guides, and chart bars that extend from a common zero. Recommended for the revenue and platform analysis. |
| C · Print poster | Mango paper, red overprint, and large staggered type. The footprint reads as an ink stamp. |

The user chose the original blue theme. The preview uses the preceding cut’s navy and slate background, cyan and lime marks, and a coral selloff cue. It borrows the blueprint’s chart construction and the market study’s moving price line and footprint stamp. The sequence preserves the hearing as the first beat and moves from price to company scale to comparable evidence.

| Time | Planned motion | Evidence |
| --- | --- | --- |
| 00–08 | Hearing photos slide into place as brief headline fragments. Keep original photo credits visible. | S46, December 3, 2026 Senate Banking Committee testimony. |
| 08–19 | The supplied Liquid graphic appears, then the verified U.S. closes connect across two dates. Keep both labels visible when the graphic is shown. | S39/S40 dated history rows, USD per share. December 3 and 4 closes are $150.57 and $138.81. Dividing the latter by the former and subtracting one gives −7.81% rounded. The S39 quote header disagrees with its dated row, which S40 corroborates. The Liquid graphic uses its own 24-hour window. |
| 19–29 | The price panel slides aside. Market cap and the decision question take its place, with a footprint stamp. | S47, approximately USD $3.35 trillion on December 4, 2026. Secondary market cap estimate. |
| 29–44 | Three growing bars retain the same zero and scale. The FY26 bar becomes a 100% strip to show the Data Center share of total revenue. | S13, FY2026 10-K filed February 25, 2026. FY24–FY26 Data Center end-market revenue was USD $47.525B, $115.186B, and $193.737B. FY26 total revenue was USD $215.938B, giving a derived 89.7% share. |
| 44–56 | Software, GPUs and networking assemble. Alternative accelerator routes fan out from the same workload. | S06/S13/S30/S31/S32, platform and vendor disclosures. |
| 56–70 | Two training lanes reach the same target. Use a zero-based time scale and keep the workload visible. | B01/B02, S12/S33/S42/S45. MLPerf Training v6.1 Closed, published November 16, 2026. The Llama 3.1 8B target took 78.339 minutes on Crusoe MI355X and 80.907 minutes on Dell B200. One node and eight accelerators per submitted system. The results apply to these training configurations. |
| 70–82 | The training lanes give way to three serving constraints. Costs and delivered tokens form a fraction. The decision and footprint return. | Analyst framework. Comparable serving economics and the investment conclusion remain open. |

The full 82-second browser preview is ready for review. The scripts map to scene timing for a future recording pass. The existing hearing photos and Liquid graphic require rights clearance before publication. Open `index.html` locally for playback. If the preview images need to be restored, run `prepare-media.ps1` to copy them from the project’s existing source media.

## Mandarin edition

`zh.html` opens the separate Mandarin edition with simplified Chinese graphics. The user’s recording `sourceMedia/NVDAChNera88Sec.m4a` is 83.841646 seconds. A stereo PCM preview track preserves the recording at its original speed and pads the tail at the 30 fps frame boundary. The edition runs 2,516 frames, or approximately 83.87 seconds.

Scene cuts use the locally transcribed recording to locate the hearing and spoken topic changes. The hearing follows Hobbit’s introduction at about 00:05.4. The selloff, market cap, revenue, platform, training, and serving sections begin at about 00:15.5, 00:23.2, 00:31.7, 00:44.5, 00:59.1, and 01:11.1. The transcript was used for timing rather than burned into the picture. Verify the spoken figures against the on-screen values near 00:36 and 01:09 before export, where the recognizer was uncertain.

The recorded valuation section refers to the earlier approach to USD $6 trillion. The final graphic shows the December 4 estimate, approximately USD $3.35 trillion (S47). [Yahoo Finance reporting on October 6](https://finance.yahoo.com/technology/article/nvidia-stock-rises-to-new-highs-as-market-cap-closes-in-on-6-trillion-141332917.html).

The skill rendered 11 review stills and matched six frames across render orders. The editor loaded the localized scene, showed a full-length stereo audio track, and advanced its playback clock. The full MP4 is pending preview approval.
