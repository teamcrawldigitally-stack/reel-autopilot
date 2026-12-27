#!/usr/bin/env python3
"""Makes the soft sound effects for the clay-cinema reels (public/sfx/c_*.wav). All synthesized, nothing downloaded.
python3 scripts/make_cine_sfx.py"""
import os, wave
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve

SR = 44100
OUT = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "public/sfx")
rng = np.random.default_rng(7)
t_ = lambda d: np.arange(int(d * SR)) / SR
noise = lambda d: rng.standard_normal(int(d * SR))
def filt(x, kind, f, order=2): return sosfilt(butter(order, np.array(f) / (SR / 2), kind, output="sos"), x)
lp = lambda x, f, o=2: filt(x, "low", f, o); hp = lambda x, f, o=2: filt(x, "high", f, o); bp = lambda x, a, b, o=2: filt(x, "band", [a, b], o)
def env(n, a=.004, d=.2): t = np.arange(n) / SR; return np.minimum(1, t / a) * np.exp(-np.maximum(0, t - a) / d)
def add(buf, x, at, g=1.0):
    i = int(at * SR); n = min(len(x), len(buf) - i)
    if n > 0: buf[i:i + n] += x[:n] * g
def room(x, d=.35, wet=.18, seed=1):
    r = np.random.default_rng(seed).standard_normal((int(d * SR), 2)) * np.exp(-np.arange(int(d * SR)) / SR / (d / 5))[:, None]
    r = np.stack([lp(r[:, i], 5200) for i in (0, 1)], 1); r /= np.sqrt((r ** 2).sum(0)); st = np.stack([x, x], 1); w = np.stack([fftconvolve(x, r[:, i])[: len(x)] for i in (0, 1)], 1)
    return st * (1 - wet) + w * wet * 1.6
def loopable(x, f=.25):
    n = int(f * SR); a = x[:n].copy(); y = x[: len(x) - n].copy(); w = np.linspace(0, 1, n); w = w[:, None] if x.ndim == 2 else w
    y[:n] = a * w + x[-n:] * (1 - w); return y
def save(name, x, peak=.8):
    x = x if x.ndim == 2 else np.stack([x, x], 1); m = np.abs(x).max() or 1; x = x / m * peak
    n = min(400, len(x) // 8)
    if not name.startswith("c_loop"): x[-n:] *= np.linspace(1, 0, n)[:, None]
    with wave.open(os.path.join(OUT, name + ".wav"), "wb") as w: w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype("<i2").tobytes())

def ring(fs, d, dec, amps=None):
    t = t_(d); return sum((amps[i] if amps else 1 / (i + 1)) * np.sin(2 * np.pi * f * t + i) * np.exp(-t / (dec / (1 + i * .35))) for i, f in enumerate(fs))
def thump(f0=120, f1=45, d=.35, dec=.09): t = t_(d); return np.sin(2 * np.pi * (f1 * t + (f0 - f1) * .03 * (1 - np.exp(-t / .03)))) * env(len(t), .003, dec)

# hits
x = np.zeros(int(.9 * SR)); add(x, thump(150, 50, .4, .1), 0, 1.0); add(x, ring([523, 1187, 1893, 2741, 3920], .8, .22), .005, .34); add(x, hp(noise(.05), 2500) * env(int(.05 * SR), .001, .012), 0, .5); add(x, ring([610, 1420, 2210], .4, .1), .07, .16); save("c_trap", room(x, .5, .22))
x = np.zeros(int(.5 * SR)); add(x, thump(110, 42, .45, .11), 0); add(x, lp(noise(.12), 700) * env(int(.12 * SR), .002, .03), 0, .5); save("c_thud", room(x, .3, .12))
x = np.zeros(int(.3 * SR)); add(x, thump(260, 150, .2, .035), 0, .9); add(x, bp(noise(.05), 600, 2600) * env(int(.05 * SR), .001, .012), 0, .5); save("c_land", room(x, .22, .12))
def clink(f=2600, d=.45): return ring([f, f * 1.47, f * 2.09, f * 2.71], d, .13, [1, .7, .45, .25])
x = np.zeros(int(.6 * SR)); add(x, clink(2450), 0, .8); add(x, clink(3050), .055, .55); save("c_coin", room(x, .35, .18), .6)
x = np.zeros(int(1.3 * SR))
for i in range(16): add(x, clink(2100 + rng.uniform(0, 1500), .3), .02 + .055 * i + rng.uniform(0, .02), rng.uniform(.25, .6) * (1 - i / 22))
save("c_coins", room(x, .35, .2), .6)
x = np.zeros(int(1.0 * SR)); add(x, bp(noise(.06), 900, 3800) * env(int(.06 * SR), .001, .015), 0, .5); add(x, thump(180, 90, .15, .03), .02, .5); add(x, ring([2093, 2637, 4186, 5274], .85, .28), .09, .6); add(x, ring([2093, 2637, 4186], .7, .25), .17, .5); save("c_cash", room(x, .5, .22), .65)
x = np.zeros(int(1.1 * SR))
for i in range(15): add(x, (thump(420 + rng.uniform(0, 500), 200, .05, .012) + bp(noise(.05), 900, 5200) * env(int(.05 * SR), .0008, .008) * .7), min(1.0, rng.uniform(0, 1) ** 1.2), rng.uniform(.35, 1))
save("c_popcorn", room(x, .25, .15), .65)
x = np.zeros(int(.5 * SR)); n = noise(.32); e = np.sin(np.pi * np.linspace(0, 1, len(n))) ** 1.5; add(x, bp(n, 350, 2200) * e * (1 + .5 * np.sin(2 * np.pi * 34 * t_(.32))), 0, .8); add(x, thump(230, 120, .15, .03), .27, .8); save("c_flip", room(x, .22, .12), .7)
x = np.zeros(int(.6 * SR))
for i in range(9): k = rng.uniform(.03, .09); add(x, hp(noise(k), 2200) * np.sin(np.pi * np.linspace(0, 1, int(k * SR))) ** 2, rng.uniform(0, .42), rng.uniform(.3, 1))
save("c_paper", room(x, .2, .1), .5)
# tonal / funny
t = t_(.62); f = 1500 - 1050 * (t / .62) ** .8 + 26 * np.sin(2 * np.pi * 9 * t); x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * np.clip(t / .62, 0, 1)) ** .5; x = np.concatenate([lp(x, 3000), np.zeros(int(.3 * SR))]); add(x, thump(130, 50, .28, .08), .60, 1.1); save("c_slip", room(x, .3, .15), .5)
t = t_(.5); f = 190 + 120 * np.exp(-t / .12) * np.cos(2 * np.pi * 14 * t); x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .13) + .3 * np.sin(4 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .08); save("c_boing", room(x, .25, .12), .5)
t = t_(.22); f = 320 + 520 * (t / .22) ** .7; save("c_hop", room(np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / .22) ** 1.2, .2, .1), .42)
x = np.zeros(int(.5 * SR)); n = noise(.4); e = (np.linspace(0, 1, len(n)) ** 1.6) * (1 - np.linspace(0, 1, len(n)) ** 9); sw = np.zeros(len(n)); K = 14
for i in range(K): a = int(i / K * len(n)); b = int((i + 1) / K * len(n)); c0 = 500 + 3600 * (i / K) ** 1.5; sw[a:b] = bp(n, c0 * .7, min(18000, c0 * 1.5))[a:b]
add(x, lp(sw * e, 8000), 0); save("c_send", room(x, .25, .15), .5)
x = np.zeros(int(.5 * SR)); add(x, ring([880, 1760], .22, .07), 0, .7); add(x, ring([1318, 2637], .35, .1), .085, .8); save("c_msg", room(x, .3, .18), .45)
x = np.zeros(int(1.2 * SR))
for i, fq in enumerate((1318, 1568, 1976, 2349, 2637, 3136, 3951)): add(x, ring([fq, fq * 2.01], .7, .22), i * .055, .5)
save("c_sparkle", room(x, .6, .32), .42)
x = np.zeros(int(1.3 * SR)); add(x, ring([523, 1046, 1569], 1.2, .4), 0, .6); add(x, ring([659, 1318], 1.1, .4), .09, .55); add(x, ring([784, 1568], 1.0, .4), .18, .55); add(x, ring([1046, 2093], 1.0, .45), .27, .6); save("c_win", room(x, .6, .3), .5)
x = np.zeros(int(1.2 * SR)); add(x, thump(90, 34, 1.1, .32), 0, 1.0); add(x, lp(noise(.5), 260) * env(int(.5 * SR), .004, .14), 0, .8); add(x, ring([98, 147, 196], 1.0, .35), 0, .25); save("c_boom", room(x, .9, .3), .85)
x = np.zeros(int(.5 * SR)); add(x, ring([392, 370, 740], .4, .12), 0, .8); add(x, ring([311, 294, 588], .4, .16), .13, .9); save("c_nope", room(lp(x, 2600), .3, .16), .45)
# machines
t = t_(1.9); dop = 1.12 - .22 / (1 + np.exp(-(t - .95) * 7)); f = 92 * dop; ph = np.cumsum(f) / SR; x = sum(np.sin(2 * np.pi * ph * k + k) / k ** .8 for k in range(1, 9)); x = np.tanh(x * .9) * (1 + .25 * np.sin(2 * np.pi * ph * .5)); x = lp(x, 1500) + .25 * bp(noise(1.9), 300, 1400)
pan = 1 / (1 + np.exp(-(t - .95) * 5)); amp = np.exp(-((t - .95) / .42) ** 2) + .02; save("c_scooter", np.stack([x * amp * (1 - .75 * pan), x * amp * (.25 + .75 * pan)], 1), .55)
x = np.zeros(int(1.5 * SR))
for i in range(22): k = i / 22; add(x, bp(noise(.05), 700, 4200) * env(int(.05 * SR), .001, .014) + .5 * ring([410, 1130], .05, .02), .04 * i * (1 - .28 * k), .28 + .3 * k)
add(x, thump(120, 44, .5, .13), .74, 1.6); add(x, ring([380, 905, 1610, 2320], .6, .17), .74, .42); save("c_shutter", room(x, .5, .22), .75)
x = np.zeros(int(.34 * SR)); t = t_(.13); f = 500 + 1500 * (t / .13) ** 2; add(x, np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / .045) * np.minimum(1, t / .002), .02); save("c_drip", room(x, .3, .28), .45)
x = np.zeros(int(1.1 * SR))
for i in range(11): add(x, bp(noise(.03), 1500, 5200) * env(int(.03 * SR), .0008, .006) + .6 * thump(700, 400, .03, .006), i * .075 + rng.uniform(0, .02), rng.uniform(.5, 1))
save("c_typing", room(x, .15, .08), .4)
x = np.zeros(int(1.6 * SR))
for i in range(130): add(x, bp(noise(.03), 900, 3600) * env(int(.03 * SR), .001, .007), abs(rng.normal(.45, .35)) % 1.5, rng.uniform(.15, .6))
save("c_clap", room(x, .4, .3), .5)
x = np.zeros(int(.8 * SR)); add(x, ring([1568, 3136, 4704], .7, .25), 0); add(x, ring([1567, 3140], .6, .2), .14, .8); save("c_bell", room(x, .5, .25), .42)
# loops (seamless)
def wat(d=4.3):
    n = noise(d); x = bp(n, 380, 1700) * (.8 + .2 * lp(noise(d), 6) / .02 * .02) + .45 * hp(lp(noise(d), 6500), 2200)
    for _ in range(int(d * 26)): f0 = rng.uniform(420, 1500); t = t_(.05); add(x, np.sin(2 * np.pi * (f0 * t + 2600 * t * t)) * np.exp(-t / .014), rng.uniform(0, d - .1), rng.uniform(.15, .6))
    return x
save("c_loop_water", loopable(room(wat(), .3, .2), .3), .5)
d = 6.4; x = np.zeros(int(d * SR))
for k, (fq, sp_, g) in enumerate(((4300, .52, .5), (4950, .71, .32), (3700, .93, .28))):
    n = 0.05 * k
    while n < d - .3:
        for j in range(3): t = t_(.045); add(x, np.sin(2 * np.pi * fq * t) * np.sin(np.pi * t / .045) ** 2, n + j * .058, g)
        n += sp_
x += lp(noise(d), 420) * .10; save("c_loop_night", loopable(room(x, .8, .4), .4), .32)
d = 9.0; t = t_(d); sw = .5 + .5 * np.sin(2 * np.pi * t / 4.3) ** 3; x = lp(noise(d), 900) * (.3 + .7 * sw) + hp(lp(noise(d), 5200), 1500) * .16 * sw ** 2; save("c_loop_sea", loopable(room(x, .5, .3), .8), .5)
d = 7.0; t = t_(d); x = lp(noise(d), 170, 3) * 3 + .12 * np.sin(2 * np.pi * 55 * t) * (1 + .4 * np.sin(2 * np.pi * .25 * t))
for _ in range(26): f0 = rng.uniform(260, 700); tt = t_(.09); add(x, np.sin(2 * np.pi * (f0 * tt + 1800 * tt * tt)) * np.sin(np.pi * tt / .09) ** 2, rng.uniform(0, d - .2), rng.uniform(.05, .22))
save("c_loop_under", loopable(room(x, .8, .4), .6), .5)
d = 3.2; t = t_(d); x = np.zeros(len(t))
for i in range(int(d / .8)):
    for off, fq, g in ((0, 2300, 1), (.4, 1750, .8)): add(x, ring([fq, fq * 1.6], .05, .012) + bp(noise(.05), 1500, 6000) * env(int(.05 * SR), .0005, .004), i * .8 + off, g)
save("c_loop_clock", room(x, .3, .2), .35)
d = 4.0; x = np.zeros(int(d * SR))
for i in range(52): add(x, bp(noise(.05), 500, 2600) * env(int(.05 * SR), .002, .013), i * d / 52 + rng.uniform(0, .02), rng.uniform(.3, .9))
x += lp(noise(d), 300) * .25; save("c_loop_cart", loopable(room(x, .25, .15), .3), .4)
d = 5.2; t = t_(d); x = bp(noise(d), 250, 900) * .5
for _ in range(160): f0 = rng.uniform(160, 420); k = rng.uniform(.09, .2); tt = t_(k); add(x, bp(sum(np.sin(2 * np.pi * f0 * m * tt) / m for m in range(1, 7)), 300, 1800) * np.sin(np.pi * tt / k) ** 2, rng.uniform(0, d - .25), rng.uniform(.05, .3))
save("c_loop_crowd", loopable(room(x, .8, .5), .5), .4)
print("made", len([f for f in os.listdir(OUT) if f.startswith("c_")]), "sounds")
