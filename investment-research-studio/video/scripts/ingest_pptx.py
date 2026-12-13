"""Extract embedded media, slide text, and speaker notes from a PPTX deck for Mode B video production."""
import argparse
import re
import struct
import zipfile
import xml.etree.ElementTree as ET
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MEDIA_ROOT = ROOT.parent / "sourceMedia"
A_NS = "{http://schemas.openxmlformats.org/drawingml/2006/main}t"


def image_dims(data: bytes) -> str:
    if data[:8] == b"\x89PNG\r\n\x1a\n" and len(data) >= 24:
        w, h = struct.unpack(">II", data[16:24])
        return f"{w}x{h}"
    if data[:2] == b"\xff\xd8":
        i = 2
        while i + 9 < len(data):
            if data[i] != 0xFF:
                i += 1
                continue
            marker = data[i + 1]
            if marker in (0xC0, 0xC1, 0xC2):
                h, w = struct.unpack(">HH", data[i + 5 : i + 9])
                return f"{w}x{h}"
            if marker in (0xD8, 0xD9):
                i += 2
            else:
                seg_len = struct.unpack(">H", data[i + 2 : i + 4])[0]
                i += 2 + seg_len
    return "unknown"


def main():
    parser = argparse.ArgumentParser(description="Unpack PPTX media and build a Markdown slide manifest.")
    parser.add_argument("pptx", type=Path, help="Path to local .pptx file")
    parser.add_argument("--id", required=True, help="Target subfolder under sourceMedia/ (e.g. Ep02Cloud)")
    parser.add_argument("--manifest", type=Path, help="Optional Markdown manifest path (defaults to out/<id>/slides.md)")
    parser.add_argument("--overwrite", action="store_true", help="Allow overwriting existing media folder")
    args = parser.parse_args()

    if not re.fullmatch(r"[A-Za-z0-9_-]+", args.id):
        parser.error("Use letters, numbers, underscores or hyphens for --id")
    if not args.pptx.is_file():
        parser.error(f"PPTX not found: {args.pptx}")

    media_dest = MEDIA_ROOT / args.id
    if media_dest.exists() and not args.overwrite:
        parser.error(f"{media_dest} already exists. Pass --overwrite or choose a new --id.")
    media_dest.mkdir(parents=True, exist_ok=True)

    manifest_path = args.manifest or (ROOT / "out" / args.id / "slides.md")
    manifest_path.parent.mkdir(parents=True, exist_ok=True)

    dims_map = {}
    slides_out = []

    with zipfile.ZipFile(args.pptx) as zf:
        names = set(zf.namelist())
        for entry in sorted(n for n in names if n.startswith("ppt/media/")):
            fn = Path(entry).name
            if not fn:
                continue
            blob = zf.read(entry)
            (media_dest / fn).write_bytes(blob)
            dims_map[fn] = image_dims(blob)

        slide_files = sorted(
            (n for n in names if re.fullmatch(r"ppt/slides/slide\d+\.xml", n)),
            key=lambda s: int(re.search(r"(\d+)", s).group(1)),
        )
        for s_file in slide_files:
            num = int(re.search(r"(\d+)", s_file).group(1))
            s_root = ET.fromstring(zf.read(s_file))
            texts = [el.text.strip() for el in s_root.iter(A_NS) if el.text and el.text.strip()]

            rel_file = f"ppt/slides/_rels/slide{num}.xml.rels"
            imgs = []
            if rel_file in names:
                r_root = ET.fromstring(zf.read(rel_file))
                for rel in r_root:
                    target = rel.attrib.get("Target", "")
                    if "media/" in target:
                        fn = Path(target).name
                        imgs.append(f"`{fn}` ({dims_map.get(fn, 'unknown')})")

            note_file = f"ppt/notesSlides/notesSlide{num}.xml"
            notes = []
            if note_file in names:
                n_root = ET.fromstring(zf.read(note_file))
                notes = [el.text.strip() for el in n_root.iter(A_NS) if el.text and el.text.strip()]

            slides_out.append((num, imgs, texts, notes))

    lines = [
        f"# Slide Manifest — `{args.pptx.name}`",
        "",
        f"- Media extracted to: `sourceMedia/{args.id}/` ({len(dims_map)} files)",
        f"- Total slides: {len(slides_out)}",
        "",
        "| Slide | Media (Dimensions) | On-Slide Text Preview |",
        "|---|---|---|",
    ]
    for num, imgs, texts, _ in slides_out:
        media_col = ", ".join(imgs) if imgs else "—"
        preview = " · ".join(texts)[:140].replace("|", "\\|") if texts else "*(image-only slide)*"
        lines.append(f"| {num:02d} | {media_col} | {preview} |")

    for num, imgs, texts, notes in slides_out:
        if notes:
            lines.extend([
                "",
                f"### Slide {num:02d} Notes",
                " ".join(notes),
            ])

    manifest_path.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"Extracted {len(dims_map)} media files to {media_dest} and wrote {len(slides_out)}-slide manifest to {manifest_path}")


if __name__ == "__main__":
    main()
