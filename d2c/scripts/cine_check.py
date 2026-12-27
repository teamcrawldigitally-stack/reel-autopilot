#!/usr/bin/env python3
"""Checks finished reels before they go in the queue:  python3 scripts/cine_check.py out/cine/*.mp4
Size, frame rate, length, loudness, true peak, black or frozen parts, long silence, and how bright the first frame is."""
import json, re, subprocess, sys

def run(*a): return subprocess.run(a, capture_output=True, text=True)

def check(p):
    bad = []
    j = json.loads(run("ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", p).stdout)
    v = next(s for s in j["streams"] if s["codec_type"] == "video"); a = next((s for s in j["streams"] if s["codec_type"] == "audio"), None)
    dur, mb = float(j["format"]["duration"]), int(j["format"]["size"]) / 1e6
    if (v["width"], v["height"]) != (1080, 1920): bad.append(f"size {v['width']}x{v['height']}")
    if v["r_frame_rate"] != "30/1": bad.append("fps " + v["r_frame_rate"])
    if v["codec_name"] != "h264" or v["pix_fmt"] != "yuv420p": bad.append(f"{v['codec_name']} {v['pix_fmt']}")
    if not a or a["codec_name"] != "aac" or a["sample_rate"] != "48000": bad.append("audio format")
    if not 20 < dur < 59: bad.append(f"length {dur:.1f}")
    if mb > 95: bad.append(f"{mb:.0f} MB")
    t = run("ffmpeg", "-hide_banner", "-nostats", "-i", p, "-vf", "scale=270:-1,blackdetect=d=0.25:pic_th=0.985:pix_th=0.06,freezedetect=n=-58dB:d=1.6", "-af", "ebur128=peak=true,silencedetect=n=-42dB:d=0.9", "-f", "null", "-").stderr
    lufs = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", t)[-1]); peak = float(re.findall(r"Peak:\s+(-?[\d.]+) dBFS", t)[-1])
    if not -16 <= lufs <= -12.5: bad.append(f"loudness {lufs}")
    if peak > -0.5: bad.append(f"peak {peak}")
    for m in re.findall(r"black_start:([\d.]+) black_end:([\d.]+)", t): bad.append("black " + "-".join(m))
    for m in re.findall(r"freeze_start: ([\d.]+)", t): bad.append("frozen at " + m)
    for m in re.findall(r"silence_start: (-?[\d.]+)", t):
        if float(m) < dur - 1.2: bad.append("silence at " + m)
    y = run("ffmpeg", "-hide_banner", "-nostats", "-i", p, "-frames:v", "1", "-vf", "signalstats,metadata=print:key=lavfi.signalstats.YAVG:file=-", "-f", "null", "-").stdout
    y0 = float(re.findall(r"YAVG=([\d.]+)", y)[0])
    if y0 < 24: bad.append(f"first frame dark {y0:.0f}")
    print(f"{'OK ' if not bad else 'BAD'} {p.split('/')[-1]:34s} {dur:5.1f}s {mb:5.1f}MB {lufs:6.1f} LUFS peak {peak:5.1f} first {y0:4.0f}", "; ".join(bad))
    return not bad

if __name__ == "__main__":
    r = [check(p) for p in sys.argv[1:]]; sys.exit(0 if r and all(r) else 1)
