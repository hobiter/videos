"""Query generated caption/silence JSON files safely (max 10 items per query to protect LLM context)."""
import argparse
import json
from pathlib import Path

MAX_LIMIT = 10


def fmt_mmss(sec: float) -> str:
    m, s = divmod(max(0.0, float(sec)), 60)
    return f"{int(m):02d}:{s:05.2f}"


def main():
    parser = argparse.ArgumentParser(description="Inspect generated caption JSON without dumping full files.")
    parser.add_argument("file", type=Path, help="Path to captions.json or nvdaBuyCaptions.json")
    parser.add_argument("--at", type=float, help="Center timestamp in seconds")
    parser.add_argument("--range", dest="span", help="Time window START:END in seconds (e.g. 900:960)")
    parser.add_argument("--search", help="Case-insensitive substring search")
    parser.add_argument("--index", type=int, help="Start cue index (0-based)")
    parser.add_argument("--stats", action="store_true", help="Show summary statistics only")
    parser.add_argument("--limit", type=int, default=MAX_LIMIT, help="Max rows to print (hard-capped at 10)")
    args = parser.parse_args()

    limit = max(1, min(MAX_LIMIT, args.limit))
    raw = json.loads(args.file.read_text(encoding="utf-8"))
    rows = raw["segments"] if isinstance(raw, dict) and "segments" in raw else raw
    if not isinstance(rows, list):
        raise SystemExit("Unsupported JSON shape: expected list of caption cues")

    if args.stats:
        first = rows[0]["start"] if rows else 0.0
        last = rows[-1]["end"] if rows else 0.0
        gaps = sum(1 for i in range(1, len(rows)) if rows[i]["start"] - rows[i - 1]["end"] >= 1.5)
        print(f"file={args.file} cues={len(rows)} span={first:.2f}s..{last:.2f}s ({fmt_mmss(last)}) pauses>=1.5s={gaps}")
        return

    indexed = list(enumerate(rows))
    if args.search:
        needle = args.search.lower()
        matched = [(i, r) for i, r in indexed if needle in str(r.get("text", "")).lower()]
    elif args.span:
        lo_s, hi_s = (float(x) for x in args.span.split(":", 1))
        matched = [(i, r) for i, r in indexed if float(r.get("end", r.get("start", 0))) >= lo_s and float(r.get("start", 0)) <= hi_s]
    elif args.at is not None:
        ranked = sorted(indexed, key=lambda pair: abs(((float(pair[1]["start"]) + float(pair[1].get("end", pair[1]["start"]))) / 2) - args.at))
        matched = sorted(ranked[:limit], key=lambda pair: pair[0])
    elif args.index is not None:
        start_idx = max(0, args.index)
        matched = indexed[start_idx : start_idx + limit]
    else:
        matched = indexed[:limit]

    print(f"Matched {len(matched)} / {len(rows)} cues (showing {min(limit, len(matched))}, cap={MAX_LIMIT}):")
    for idx, row in matched[:limit]:
        s = float(row.get("start", 0))
        e = float(row.get("end", s))
        txt = str(row.get("text", row.get("cut", "")))
        print(f"  [{idx:04d}] {s:7.2f}s–{e:7.2f}s ({fmt_mmss(s)}) | {txt}")


if __name__ == "__main__":
    main()
