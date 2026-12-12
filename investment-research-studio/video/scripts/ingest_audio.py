"""Build simplified Chinese captions and silence markers from a local narration."""
import argparse
import json
import re
import shutil
import subprocess
import tempfile
import wave
from pathlib import Path

import numpy as np

from faster_whisper import WhisperModel
from zhconv import convert

ROOT = Path(__file__).resolve().parents[1]
TERMS = {
    r"vera[ -]*rubin|维拉鲁宾": "Vera Rubin",
    r"(?<![a-z])cuda(?![a-z])|酷达": "CUDA",
    r"(?<![a-z])f\s*s\s*d(?![a-z])": "FSD",
    r"way[ -]*mo": "Waymo",
    r"star[ -]*ship": "Starship",
    r"core[ -]*weave": "CoreWeave",
    r"hobite": "hobite",
    r"前瞻适应率": "前瞻市盈率",
    r"英伟达苦价": "英伟达股价",
    r"接近摇展": "接近腰斩",
}


def normalize(text):
    text = convert(text.strip(), "zh-cn")
    for pattern, term in TERMS.items():
        text = re.sub(pattern, term, text, flags=re.I)
    return text


def timestamp(seconds):
    minutes, ms = divmod(round(seconds * 1000), 60000)
    hours, minutes = divmod(minutes, 60)
    return f"{hours:02}:{minutes:02}:{ms // 1000:02},{ms % 1000:03}"


def captions(segments):
    result = []
    for segment in segments:
        words = []
        for word in segment.words or []:
            words.append(word)
            raw = "".join(w.word for w in words)
            if len(raw) < 28 and word.end - words[0].start < 5 and not raw.endswith(tuple("。！？；")):
                continue
            result.append((words[0].start, word.end, raw))
            words = []
        if words:
            result.append((words[0].start, words[-1].end, "".join(w.word for w in words)))
        elif not segment.words:
            result.append((segment.start, segment.end, segment.text))
    rows = []
    for start, end, raw in result:
        start = max(round(start, 3), rows[-1]["end"] if rows else 0)
        text = normalize(raw)
        if text and round(end, 3) > start:
            rows.append(dict(start=start, end=round(end, 3), text=text))
    if not rows:
        raise ValueError("No speech detected")
    return rows


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("audio", type=Path)
    parser.add_argument("--id", required=True)
    parser.add_argument("--model", default="small")
    parser.add_argument("--download", action="store_true", help="Allow model download")
    args = parser.parse_args()
    if not re.fullmatch(r"[a-zA-Z0-9_-]+", args.id):
        parser.error("Use letters, numbers, underscores or hyphens for --id")
    dest = ROOT / "src" / "generated" / args.id
    if dest.exists():
        parser.error("Output exists. Choose a new version ID to protect previous edits.")
    dest.parent.mkdir(parents=True, exist_ok=True)
    ffmpeg = shutil.which("ffmpeg") or ROOT / "node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe"
    with tempfile.TemporaryDirectory(dir=dest.parent) as temp:
        wav = Path(temp) / "speech.wav"
        run = subprocess.run([ffmpeg, "-hide_banner", "-nostats", "-i", args.audio,
                              "-vn", "-ar", "16000", "-ac", "1", "-af",
                              "silencedetect=noise=-35dB:d=0.4", wav],
                             stderr=subprocess.PIPE, encoding="utf8", errors="replace")
        if run.returncode:
            raise RuntimeError(run.stderr[-1000:])
        pauses = [dict(start=float(a), end=float(b), cut=round((float(a)+float(b))/2, 3))
                  for a, b in re.findall(r"silence_start: ([.\d]+).*?silence_end: ([.\d]+)", run.stderr, re.S)]
        model = WhisperModel(args.model, device="cpu", compute_type="int8",
                             local_files_only=not args.download)
        with wave.open(str(wav), "rb") as stream:
            samples = np.frombuffer(stream.readframes(stream.getnframes()), dtype="<i2")
        segments, _ = model.transcribe(samples.astype(np.float32) / 32768, language="zh", word_timestamps=True,
                                       vad_filter=True, initial_prompt="hobite 英伟达 Vera Rubin CUDA FSD Waymo Starship CoreWeave")
        rows = captions(segments)
        stage = Path(temp) / "ready"
        stage.mkdir()
        for name, data in [("captions", rows), ("silence", pauses)]:
            (stage / (name+".json")).write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf8")
        srt = "".join(f"{i}\n{timestamp(r['start'])} --> {timestamp(r['end'])}\n{r['text']}\n\n"
                      for i, r in enumerate(rows, 1))
        (stage / "captions.srt").write_text(srt, encoding="utf8")
        stage.rename(dest)
        print(dest, len(rows), "captions,", len(pauses), "pauses")


if __name__ == "__main__":
    main()
