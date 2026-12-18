"""The Engineering Bookshelf: original theme music, synthesised from scratch (no samples).

v3, modern tech sound. A minor, 120 BPM, so 1 bar = 2.0 s = 60 frames at 30 fps.
Hook (8th-note grid, A A' form so it sticks):
  bar 1  E5 . A5 B5 . C6 . B5      <- the "logo": short rising figure
  bar 2  A5 . . . E5 . G5 ~~
  bar 3  = bar 1
  bar 4  A5 . G5 E5 D5 ~~~ E5      (answer, lands home)
Chords: Am F C G (one per bar).
Arrangement (12 bars, 24 s + tail):
  1-2   intro: 16th arp + supersaw pad with the filter opening, noise riser
  3-6   hook on lead, kick/clap/hats, pumping sub bass
  7-10  hook an octave up + doubled, fuller arp, roll into bar 11
  11-12 logo figure once more, final Am chord rings out
Output: public/audio/eb-theme.wav, then:
  ffmpeg -y -i public/audio/eb-theme.wav -af loudnorm=I=-14:TP=-1.5:LRA=9 -b:a 192k public/audio/eb-theme.mp3
"""
import os
import wave
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve

SR = 44100
BPM = 120
BEAT = 60 / BPM          # 0.5 s
BAR = 4 * BEAT           # 2.0 s
E8 = BEAT / 2            # eighth
S16 = BEAT / 4           # sixteenth
BARS = 12
rng = np.random.default_rng(23)
OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'audio')
NOTE = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}


def hz(n):
    return 440 * 2 ** ((NOTE[n[0]] + 12 * (int(n[1:]) + 1) - 69) / 12)


def t_(d):
    return np.arange(int(d * SR)) / SR


def flt(x, f, kind, order=2):
    return sosfilt(butter(order, f, kind, fs=SR, output='sos'), x)


def put(buf, x, at):
    i = int(max(at, 0) * SR)
    j = min(len(buf), i + len(x))
    if j > i:
        buf[i:j] += x[: j - i]


def saw(f, t, det=0.0):
    ff = f * 2 ** (det / 12)
    ph = rng.uniform()
    return 2 * ((t * ff + ph) % 1) - 1


# ── instruments ────────────────────────────────────────────────────────────
def lead(f, d):
    """Bright square/saw lead with a little vibrato: carries the hook."""
    t = t_(d + 0.15)
    vib = 1 + 0.004 * np.sin(2 * np.pi * 5.5 * t) * np.minimum(t / 0.3, 1)
    ph = np.cumsum(f * vib) / SR
    sq = np.sign(np.sin(2 * np.pi * ph))
    sw = 2 * (ph % 1) - 1
    x = 0.55 * sq + 0.45 * sw
    bright = flt(x, 5000, 'low') * np.exp(-t * 6)
    body = flt(x, 1800, 'low')
    env = np.minimum(t / 0.006, 1) * np.where(t < d, 1.0, np.exp(-(t - d) * 30)) * (0.7 + 0.3 * np.exp(-t * 3))
    return (0.6 * bright + 0.5 * body) * env


def pluck(f, d=0.22):
    """Short filtered-saw pluck for the 16th-note arp."""
    t = t_(d)
    x = saw(f, t) + saw(f, t, 0.1)
    return (flt(x, 4500, 'low') * np.exp(-t * 28) + flt(x, 1200, 'low') * np.exp(-t * 10) * 0.6) * 0.5


def supersaw(freqs, d):
    t = t_(d)
    x = np.zeros_like(t)
    for f in freqs:
        for det in (-0.18, -0.07, 0, 0.07, 0.18):
            x += saw(f, t, det)
    x = flt(x / (len(freqs) * 5), 2600, 'low', 4)
    env = np.minimum(t / 0.05, 1) * np.minimum((d - t) / 0.15, 1).clip(0, 1)
    return x * env


def sub(f, d):
    t = t_(d)
    x = np.tanh(1.8 * np.sin(2 * np.pi * f * t)) + 0.3 * flt(saw(f, t), 500, 'low')
    return x * np.minimum(t / 0.004, 1) * np.minimum((d - t) / 0.02, 1).clip(0, 1)


def kick():
    t = t_(0.42)
    f = 50 + 110 * np.exp(-t * 30)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 8)
    click = flt(rng.uniform(-1, 1, len(t)), 3000, 'high') * np.exp(-t * 300) * 0.4
    return np.tanh(2.2 * x) + click


def clap():
    t = t_(0.3)
    n = rng.uniform(-1, 1, len(t))
    env = np.zeros_like(t)
    for k, o in enumerate((0, 0.011, 0.022)):
        env += (t >= o) * np.exp(-np.clip(t - o, 0, None) * (90 if k < 2 else 18))
    return flt(n * env, [900, 4000], 'band') * 1.6


def hat(open_=False):
    t = t_(0.2 if open_ else 0.05)
    return flt(rng.uniform(-1, 1, len(t)), 8000, 'high') * np.exp(-t * (16 if open_ else 90))


def riser(d):
    t = t_(d)
    n = rng.uniform(-1, 1, len(t))
    lo = flt(n, 600, 'high')
    hi = flt(n, 5000, 'high')
    a = (t / d) ** 2
    return (lo * (1 - a) + hi * a) * a * 0.5


def reverb(x, secs=1.8, wet=0.2, tone=6000):
    t = t_(secs)
    ir = flt(rng.normal(0, 1, len(t)) * np.exp(-t * 3.6), tone, 'low')
    y = fftconvolve(x, ir)[: len(x)]
    y *= (np.std(x) + 1e-9) / (np.std(y) + 1e-9)
    return x * (1 - wet) + y * wet


def pingpong(x, delay, fb=0.38, taps=4):
    L, R = x.copy(), x.copy()
    n = int(delay * SR)
    g = 1.0
    for k in range(1, taps + 1):
        g *= fb
        tap = np.zeros_like(x)
        tap[k * n:] = flt(x, 3500, 'low')[: len(x) - k * n] * g
        (L if k % 2 else R)[:] += tap
    return L, R


# ── music ──────────────────────────────────────────────────────────────────
# (note, eighth position, length in eighths)
HOOK_A = [('E5', 0, 1), ('A5', 2, 1), ('B5', 3, 1), ('C6', 5, 1), ('B5', 7, 1)]
HOOK_B = [('A5', 0, 3), ('E5', 4, 1), ('G5', 6, 2)]
HOOK_C = [('A5', 0, 1), ('G5', 2, 1), ('E5', 3, 1), ('D5', 4, 2.5), ('E5', 7, 1)]
HOOK = [HOOK_A, HOOK_B, HOOK_A, HOOK_C]
LOGO = HOOK_A + [(n, p + 8, l) for n, p, l in [('A5', 0, 6)]]
PROG = ['Am', 'F', 'C', 'G'] * 3
CH = {
    'Am': ['A3', 'C4', 'E4', 'A4'],
    'F': ['F3', 'A3', 'C4', 'F4'],
    'C': ['G3', 'C4', 'E4', 'G4'],
    'G': ['G3', 'B3', 'D4', 'G4'],
}
ROOT = {'Am': 'A1', 'F': 'F1', 'C': 'C2', 'G': 'G1'}
ARP = [0, 1, 2, 3, 2, 1, 2, 3]  # 16ths, half-bar pattern


def up(n, k=1):
    return n[0] + str(int(n[1:]) + k)


def play_hook(buf, phrase, at, gain, octave=0):
    for n, p, ln in phrase:
        put(buf, lead(hz(up(n, octave)), ln * E8 * 0.92) * gain, at + p * E8)


def theme():
    d = BARS * BAR + 2.5
    N = int(d * SR)
    ld, ld2, arp, padb, bassb, drums, fx = (np.zeros(N) for _ in range(7))
    kicks = []
    for b, ch in enumerate(PROG):
        at = b * BAR
        last = b == BARS - 1
        notes = CH[ch]
        if last:  # final chord: louder, rings out
            dd = BAR + 2.4
            put(padb, supersaw([hz(n) for n in notes], dd) * 0.34 * np.exp(-t_(dd) * 0.7), at)
        else:
            put(padb, supersaw([hz(n) for n in notes], BAR + 0.05) * 0.22, at)
        # 16th arp, an octave up
        if b < 10:
            for k in range(16):
                g = 0.16 if b >= 6 else 0.12
                put(arp, pluck(hz(up(notes[ARP[k % 8]], 1))) * g * (1.0 if k % 4 == 0 else 0.7), at + k * S16)
        # hook
        if 2 <= b <= 9:
            ph = HOOK[(b - 2) % 4]
            play_hook(ld, ph, at, 0.32)
            if b >= 6:
                play_hook(ld2, ph, at, 0.16, octave=1)
        # drums + bass
        if 2 <= b <= 10:
            for q in range(4):
                put(drums, kick() * 0.7, at + q * BEAT)
                kicks.append(at + q * BEAT)
                put(drums, hat() * 0.13, at + q * BEAT + E8)
                if b >= 6:
                    put(drums, hat() * 0.05, at + q * BEAT + S16 * 3)
            if b < 10:
                put(drums, clap() * 0.32, at + BEAT)
                put(drums, clap() * 0.32, at + 3 * BEAT)
            if b % 2 == 1:
                put(drums, hat(True) * 0.1, at + 3 * BEAT + E8)
            for q in range(4):  # offbeat pumping sub
                put(bassb, sub(hz(ROOT[ch]), E8 * 0.9) * 0.5, at + q * BEAT + E8)
        if b == 11:
            put(drums, kick() * 0.7, at)
            dd = BAR + 1.5
            put(bassb, sub(hz(ROOT[ch]), dd) * 0.45 * np.exp(-t_(dd) * 1.1), at)
    # intro riser and a clap roll into bar 11
    put(fx, riser(2 * BAR), 0)
    for k in range(8):
        put(drums, clap() * (0.1 + 0.03 * k), 9 * BAR + 2 * BEAT + k * S16)
    put(fx, riser(BAR) * 0.8, 9 * BAR)
    # outro: the logo figure once more
    play_hook(ld, LOGO, 10 * BAR, 0.34)
    play_hook(ld2, LOGO, 10 * BAR, 0.14, octave=1)

    # intro filter opening on pad + arp (bars 1-2)
    t = t_(d)
    ramp = np.clip(t / (2 * BAR), 0, 1) ** 1.5
    for buf in (padb, arp):
        dark = flt(buf, 500, 'low', 2)
        buf[:] = dark * (1 - ramp) + buf * ramp

    # sidechain pump from the kick
    duck = np.ones(N)
    sh = 1 - 0.55 * np.exp(-t_(0.25) * 14)
    for k in kicks:
        i = int(k * SR)
        j = min(N, i + len(sh))
        duck[i:j] = np.minimum(duck[i:j], sh[: j - i])
    padb *= duck
    arp *= 0.5 + 0.5 * duck
    ld2 *= 0.6 + 0.4 * duck

    ldL, ldR = pingpong(reverb(ld + ld2, 1.6, 0.18), 3 * S16)
    arpL, arpR = pingpong(arp, 3 * S16, 0.3, 2)
    padb = reverb(padb, 2.2, 0.3)
    fx = reverb(fx, 2.0, 0.3)
    off = int(0.009 * SR)
    L = ldL + arpL + padb + bassb + drums + fx
    R = ldR + np.roll(arpR, off) + np.roll(padb, off * 2) + bassb + drums + np.roll(fx, off)
    mix = np.stack([L, R], 1)
    mix = np.tanh(mix / (np.max(np.abs(mix)) + 1e-9) * 1.6)
    mix *= np.minimum((d - t[:, None]) / 2.0, 1).clip(0, 1)
    return mix / (np.max(np.abs(mix)) + 1e-9) * 0.89


def write(path, x):
    x16 = (np.clip(x, -1, 1) * 32767).astype('<i2')
    with wave.open(path, 'wb') as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(x16.tobytes())
    print('wrote', os.path.relpath(path))


if __name__ == '__main__':
    write(os.path.join(OUT, 'eb-theme-v3-tech.wav'), theme())
