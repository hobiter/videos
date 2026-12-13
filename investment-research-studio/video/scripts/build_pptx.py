"""Build a 16:9 PowerPoint (.pptx) voiceover deck from exported slide PNGs + optional JSON cues."""
import argparse
import json
from pathlib import Path
from pptx import Presentation
from pptx.util import Inches


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("slides_dir", type=Path, help="Directory with slide-01.png, ...")
    parser.add_argument("--output", type=Path, required=True, help="Output .pptx file path")
    parser.add_argument("--story-json", type=Path, help="Optional JSON array with title/source/cue per slide")
    args = parser.parse_args()

    pngs = sorted(args.slides_dir.glob("slide-*.png"))
    if not pngs:
        raise SystemExit(f"No slide-*.png found in {args.slides_dir}")

    meta = []
    if args.story_json and args.story_json.is_file():
        meta = json.loads(args.story_json.read_text(encoding="utf-8"))

    prs = Presentation()
    prs.slide_width = Inches(13.333)
    prs.slide_height = Inches(7.5)
    blank = prs.slide_layouts[6]

    for idx, png in enumerate(pngs):
        slide = prs.slides.add_slide(blank)
        slide.shapes.add_picture(str(png), Inches(0), Inches(0), width=prs.slide_width, height=prs.slide_height)
        if idx < len(meta):
            item = meta[idx]
            notes = slide.notes_slide.notes_text_frame
            notes.text = (
                f"[{idx + 1:02d}] {item.get('title', '')} | {item.get('value', '')}\n\n"
                f"{item.get('cue', '')}\n\n"
                f"来源: {item.get('source', '')}"
            ).strip()

    args.output.parent.mkdir(parents=True, exist_ok=True)
    prs.save(str(args.output))
    print(f"Built {len(pngs)}-slide PPTX deck: {args.output}")


if __name__ == "__main__":
    main()
