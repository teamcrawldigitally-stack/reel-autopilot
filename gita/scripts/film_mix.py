#!/usr/bin/env python3
"""Sound mix for the "film" reels (Story 45+).
usage: film_mix.py <src/film/reels/storyNN.json> <folder with voice lines + music> <out.wav>
Layers: each clip's own sound (Arjuna/Krishna speaking, wind, horses), the Girish narrator lines, a quiet Indian
music bed that ducks under every voice, and very soft drum hits on the numbered signs. Mastered to -14 LUFS."""
import json, subprocess, sys, os
import numpy as np

SR = 48000
reel, folder, out = sys.argv[1:4]
R = json.load(open(reel))
PUB = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "public")
N = int(R["total"] * SR)

def dec(path, ss=0.0, t=None, tempo=1.0):
    a = ["ffmpeg", "-v", "error", "-ss", f"{ss:.3f}"] + (["-t", f"{t:.3f}"] if t else []) + ["-i", path]
    if abs(tempo - 1) > 1e-3: a += ["-af", f"atempo={tempo}"]
    raw = subprocess.run(a + ["-ac", "2", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).reshape(-1, 2).astype(np.float64)

def lufs(x):
    p = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-af", "ebur128", "-f", "null", "-"], input=x.astype(np.float32).tobytes(), capture_output=True).stderr.decode()
    return float([l for l in p.splitlines() if l.strip().startswith("I:")][-1].split()[1])

db = lambda d: 10 ** (d / 20)

def put(bus, x, at):
    i = int(round(at * SR)); s = max(0, -i); i = max(0, i)
    n = min(len(x) - s, len(bus) - i)
    if n > 0: bus[i:i + n] += x[s:s + n]

def smooth(env, ms):
    k = max(1, int(SR * ms / 1000)); c = np.cumsum(np.insert(env, 0, 0.0))
    pad = np.concatenate([np.full(k // 2, env[0]), env, np.full(k - k // 2, env[-1])])
    c = np.cumsum(np.insert(pad, 0, 0.0)); return ((c[k:] - c[:-k]) / k)[: len(env)]

def hall(x, secs=1.3):
    """soft stone-hall echo for a voice"""
    n = int(secs * SR); rng = np.random.default_rng(11); tt = np.arange(n) / SR
    out = np.zeros((len(x) + n - 1, 2)); m = x.mean(1)
    size = 1 << int(np.ceil(np.log2(len(m) + n)))
    for c in range(2):
        ir = rng.standard_normal(n) * np.exp(-tt * 5.2); ir[: int(0.018 * SR)] = 0
        F = np.fft.rfft(ir); fr = np.fft.rfftfreq(n, 1 / SR); ir = np.fft.irfft(F / (1 + (fr / 2600) ** 2) * (fr > 160), n)
        ir /= np.sqrt((ir ** 2).sum())
        out[:, c] = np.fft.irfft(np.fft.rfft(m, size) * np.fft.rfft(ir, size), size)[: len(out)]
    return out

clips, voice, music, hits = (np.zeros((N, 2)) for _ in range(4))
speak = np.zeros(N)            # 1 where the narrator or a character is talking
narr = np.zeros(N)             # 1 where the narrator is talking

# narrator lines, all brought to the same loudness
for v in R["voice"]:
    x = dec(os.path.join(folder, "vo", v["id"] + ".wav"))
    x *= db(-16.0 - lufs(x) + v.get("db", 0))
    if "room" in v: put(voice, hall(x) * db(v["room"]), v["at"])
    put(voice, x, v["at"])
    a, b = int(v["at"] * SR), int(v["at"] * SR) + len(x)
    speak[a:b] = 1; narr[a:b] = 1
    print(f"voice {v['id']:8s} {v['at']:6.2f} -> {b / SR:6.2f}")

# characters who speak inside the clips
for a, b in R.get("dialogue", []):
    speak[int(a * SR):int(b * SR)] = 1

# sound of the clips
for i, s in enumerate(R["shots"]):
    X = s.get("x", 0.14); frm = s.get("audioFrom", s.get("from", 0))
    r = s.get("rate", 1.0); pre = min(X, frm / r) if i else 0
    x = dec(os.path.join(PUB, s.get("audio", s["src"])), max(0, frm - pre * r), (s["dur"] + pre + X) * r, r)
    g = np.full(len(x), s.get("vol", 1.0))
    if "volAfter" in s:
        t0, g1 = s["volAfter"]; k0 = int((t0 + pre) * SR); k1 = k0 + int(0.4 * SR)
        g[k0:k1] = np.linspace(g[0], g1, max(0, min(len(g), k1) - k0)); g[k1:] = g1
    n = int(X * SR); fi = np.sin(np.linspace(0, np.pi / 2, n))
    if i: g[:n] *= fi
    g[-n:] *= fi[::-1]
    put(clips, x * g[:, None], s["at"] - pre)

nd = smooth((smooth(narr, 260) > 0.02).astype(float), 240)
clips *= (1 - nd * (1 - db(-6)))[:, None]

# music: one bed, or several pieces (so it can stop dead for a twist and come back)
M = R["music"] if isinstance(R["music"], list) else [dict(R["music"], at=0.0, to=R["total"], fin=0.8, fout=1.6)]
sd = smooth((smooth(speak, 320) > 0.02).astype(float), 420)
duck = 1 - sd * (1 - db(-5.5))
for m in M:
    i0, i1 = int(m["at"] * SR), min(N, int(m["to"] * SR))
    x = dec(os.path.join(folder, m["file"]), m["offset"], (i1 - i0) / SR + 0.05)[: i1 - i0] * db(m["db"])
    fade = np.ones(len(x)); a, z = max(1, int(m.get("fin", 0.5) * SR)), max(1, int(m.get("fout", 0.5) * SR))
    fade[:a] = np.linspace(0, 1, a); fade[-z:] = np.minimum(fade[-z:], np.linspace(1, 0, z) ** 1.4)
    music[i0:i0 + len(x)] += x * (duck[i0:i0 + len(x)] * fade)[:, None]

# soft low drum on each numbered sign
t = np.arange(int(0.5 * SR)) / SR
f = 62 + 70 * np.exp(-t * 28); drum = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9)
rng = np.random.default_rng(3); drum += 0.12 * rng.standard_normal(len(t)) * np.exp(-t * 120)
for h in R.get("hits", []): put(hits, np.repeat((drum * db(-17))[:, None], 2, 1), h)

# one small shell put down on wood (the king counts the signs)
tc = np.arange(int(0.16 * SR)) / SR
tick = sum(a * np.sin(2 * np.pi * f0 * tc + p) * np.exp(-tc * d) for f0, a, d, p in ((1870, 0.55, 95, 0.3), (2950, 0.35, 130, 1.1), (640, 0.6, 60, 0.0), (4300, 0.14, 190, 0.7)))
tick += 0.35 * rng.standard_normal(len(tc)) * np.exp(-tc * 420)
tick = np.repeat(tick[:, None], 2, 1); tick /= np.abs(tick).max()
for k, c in enumerate(R.get("clicks", [])):
    v = db(-15.5) * (1 + 0.12 * np.sin(k * 2.1)); put(hits, tick * v, c); put(hits, hall(tick, 0.7) * v * db(-13), c)

# one deep soft boom for the turning points
tb = np.arange(int(1.8 * SR)) / SR
boom = np.sin(2 * np.pi * np.cumsum(38 + 34 * np.exp(-tb * 9)) / SR) * np.exp(-tb * 2.6) * np.minimum(1, tb / 0.006)
for h in R.get("booms", []): put(hits, np.repeat((boom * db(-11))[:, None], 2, 1), h)

mix = clips + voice + music + hits
for name, b in (("clips", clips), ("voice", voice), ("music", music), ("hits", hits)):
    print(f"{name:6s} rms {20 * np.log10(np.sqrt(np.mean(b ** 2)) + 1e-9):6.1f} dB")
mix = np.tanh(mix * 0.95) / 0.95
tmp = out.replace(".wav", ".raw.wav")
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "2", "-i", "-", "-c:a", "pcm_s24le", tmp], input=mix.astype(np.float32).tobytes(), check=True)
j = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", tmp, "-af", "highpass=f=35,loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True).stderr.decode()
k = json.loads(j[j.rindex("{"):])
af = f"highpass=f=35,loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={k['input_i']}:measured_TP={k['input_tp']}:measured_LRA={k['input_lra']}:measured_thresh={k['input_thresh']}:offset={k['target_offset']}:linear=true"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", tmp, "-af", af, "-ar", str(SR), "-c:a", "pcm_s16le", out], check=True)
os.remove(tmp); print("wrote", out, "from", k["input_i"], "LUFS")
