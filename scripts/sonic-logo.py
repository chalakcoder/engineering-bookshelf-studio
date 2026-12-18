"""The Engineering Bookshelf: original theme music, synthesised from scratch (no samples).

v4, Indian fusion. Raag Bhupali (Sa Re Ga Pa Dha) with Sa = D, 120 BPM, 1 bar = 2.0 s = 60 frames at 30 fps.
Instruments: bansuri lead (with meend glides and kan grace notes), santoor arpeggio,
tanpura drone, tabla (keherwa), ghungroo, light modern kick + sub bass, soft string pad.
Hook (8th-note grid, A A' form):
  bar 1  Pa . Sa' Re' . Ga' . Re'        <- the "logo": rising figure
  bar 2  Sa' ~~~  . Dha . (meend) Pa ~~
  bar 3  = bar 1
  bar 4  Ga' . Re' Sa' Dha ~~~ . Sa'      (answer, lands home)
Chords under it: D  Bm  G  A (one per bar).
Arrangement (12 bars, 24 s + tail):
  1-2   tanpura + santoor, filter opening, tabla roll into bar 3
  3-6   tabla groove + kick + sub, bansuri hook
  7-10  hook again, santoor doubles it, ghungroo; bar 10 ends in a tabla tihai
  11-12 bansuri logo once more, final D chord and tanpura ring out
Older versions: scripts/sonic-logo-v3-tech.py (public/audio/eb-theme-v3-tech.mp3), eb-theme-v2-lofi.mp3.
Run:
  python3 scripts/sonic-logo.py
  ffmpeg -y -i public/audio/eb-theme.wav -af loudnorm=I=-14:TP=-1.5:LRA=9 -b:a 192k public/audio/eb-theme.mp3
"""
import os
import wave
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve, lfilter

SR = 44100
BPM = 120
BEAT = 60 / BPM
BAR = 4 * BEAT
E8 = BEAT / 2
S16 = BEAT / 4
BARS = 12
rng = np.random.default_rng(31)
OUT = os.path.join(os.path.dirname(__file__), '..', 'public', 'audio')
NOTE = {'C': 0, 'D': 2, 'E': 4, 'F': 5, 'G': 7, 'A': 9, 'B': 11}


def hz(n):  # 'D5', 'F#4', 'C#3'
    pc = NOTE[n[0]] + (1 if '#' in n else 0)
    return 440 * 2 ** ((pc + 12 * (int(n[-1]) + 1) - 69) / 12)


def t_(d):
    return np.arange(int(d * SR)) / SR


def flt(x, f, kind, order=2):
    return sosfilt(butter(order, f, kind, fs=SR, output='sos'), x)


def put(buf, x, at):
    i = int(max(at, 0) * SR)
    j = min(len(buf), i + len(x))
    if j > i:
        buf[i:j] += x[: j - i]


# Bhupali swaras, Sa = D
SW = {"P.": 'A3', "D.": 'B3', 'S': 'D4', 'R': 'E4', 'G': 'F#4', 'P': 'A4', 'D': 'B4',
      "S'": 'D5', "R'": 'E5', "G'": 'F#5', "P'": 'A5', "D'": 'B5', "S''": 'D6'}
ORDER = ["P.", "D.", 'S', 'R', 'G', 'P', 'D', "S'", "R'", "G'", "P'", "D'", "S''"]


def above(sw):
    return ORDER[min(ORDER.index(sw) + 1, len(ORDER) - 1)]


# ── instruments ────────────────────────────────────────────────────────────
def ks(f, d, g=0.996, bright=6000, excite=None):
    """Karplus-Strong string via an IIR comb (vectorised)."""
    N = max(int(SR / f), 2)
    n = int(d * SR)
    x = np.zeros(n)
    exc = excite if excite is not None else rng.uniform(-1, 1, N)
    x[: len(exc)] = exc[: n]
    a = np.zeros(N + 2)
    a[0] = 1
    a[N] = a[N + 1] = -g / 2
    y = lfilter([1.0], a, x)
    return flt(y, bright, 'low')


def santoor(f, d=0.9, vel=1.0):
    """Hammered strings: two slightly detuned courses, bright metallic attack."""
    N = int(SR / f)
    exc = flt(rng.uniform(-1, 1, N), [400, 9000], 'band') * 2
    y = ks(f, d, 0.997, 8000, exc) + ks(f * 1.0035, d, 0.997, 8000, exc) * 0.8
    env = np.minimum((d - t_(d)) / 0.08, 1).clip(0, 1)
    return y[: len(env)] * env * vel * 0.5


def tanpura(f, d=3.0):
    """Long buzzing string (jawari): Karplus-Strong + soft clipping for the buzz."""
    y = ks(f, d, 0.9993, 7000)
    buzz = np.tanh(4 * y) - np.tanh(y)
    y = y * 0.6 + flt(buzz, [800, 5000], 'band') * 0.8
    return y * np.minimum(t_(d) / 0.01, 1) * np.minimum((d - t_(d)) / 0.4, 1).clip(0, 1)


def bansuri(notes, d):
    """Flute phrase with continuous pitch: glides (meend), grace notes (kan), delayed vibrato, breath.
    notes: list of (swara, start_s, len_s, opts) with opts in {'', 'k' (kan from above), 'm' (meend into it)}."""
    n = int(d * SR)
    lf = np.full(n, np.nan)
    amp = np.zeros(n)
    vib_on = np.zeros(n)
    for sw, st, ln, opt in notes:
        i, j = int(st * SR), min(n, int((st + ln) * SR))
        f = np.log2(hz(SW[sw]))
        lf[i:j] = f
        if 'k' in opt:  # 45 ms grace note from the swara above
            g = int(0.045 * SR)
            lf[i:i + g] = np.log2(hz(SW[above(sw)]))
        if 'm' in opt and i > 0:  # 160 ms slide from the previous pitch
            g = int(0.16 * SR)
            prev = lf[max(i - 1, 0)]
            if not np.isnan(prev):
                lf[i:i + g] = np.linspace(prev, f, g)
        tt = np.arange(j - i) / SR
        e = np.minimum(tt / 0.035, 1) * (0.85 + 0.15 * np.minimum(tt / 0.4, 1))
        e *= np.minimum((ln - tt) / 0.06, 1).clip(0, 1)
        amp[i:j] = np.maximum(amp[i:j], e)
        vib_on[i:j] = np.clip((tt - 0.22) / 0.3, 0, 1)
    # hold pitch through rests, smooth tiny steps (30 ms)
    last = np.log2(hz('D5'))
    for k in range(n):
        if np.isnan(lf[k]):
            lf[k] = last
        else:
            last = lf[k]
    a = np.exp(-1 / (0.012 * SR))
    lf = lfilter([1 - a], [1, -a], lf, zi=[lf[0] * a])[0]
    t = t_(d)
    freq = 2 ** lf * (1 + 0.007 * vib_on * np.sin(2 * np.pi * 5.3 * t))
    ph = 2 * np.pi * np.cumsum(freq) / SR
    tone = np.sin(ph) + 0.22 * np.sin(2 * ph) + 0.07 * np.sin(3 * ph)
    breath = flt(rng.normal(0, 1, n), [1200, 5000], 'band') * 0.14
    chiff = np.zeros(n)
    for sw, st, ln, opt in notes:
        put(chiff, flt(rng.normal(0, 1, int(0.04 * SR)), [2000, 7000], 'band') * np.exp(-t_(0.04) * 80) * 0.35, st)
    return (tone + breath) * amp + chiff * amp.clip(0.3, 1)


def strings(freqs, d):
    t = t_(d)
    x = np.zeros_like(t)
    for f in freqs:
        for det in (-0.1, 0.1):
            x += 2 * ((t * f * 2 ** (det / 12) + rng.uniform()) % 1) - 1
    x = flt(x / (len(freqs) * 2), 1600, 'low', 4)
    return x * np.minimum(t / 0.5, 1) * np.minimum((d - t) / 0.4, 1).clip(0, 1)


def sub(f, d):
    t = t_(d)
    x = np.tanh(1.6 * np.sin(2 * np.pi * f * t))
    return x * np.minimum(t / 0.005, 1) * np.exp(-t * 1.5) * np.minimum((d - t) / 0.03, 1).clip(0, 1)


def kick():
    t = t_(0.4)
    f = 48 + 90 * np.exp(-t * 30)
    return np.tanh(1.8 * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 9))


# tabla: dayan tuned to Sa (D4), bayan low with pitch bend
SA = hz('D4')


def _dayan(decay, vel):
    t = t_(0.7)
    x = sum(a * np.sin(2 * np.pi * SA * r * t) * np.exp(-t * decay * (1 + 0.6 * k))
            for k, (r, a) in enumerate([(1, 1), (2, 0.5), (3, 0.3), (4.1, 0.15)]))
    click = flt(rng.uniform(-1, 1, len(t)), 2500, 'high') * np.exp(-t * 220) * 0.5
    return (x + click) * vel


def _bayan(vel, bend=True):
    t = t_(0.7)
    f = 78 + (28 * (1 - np.exp(-t * 8)) if bend else 0)
    x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 6)
    return np.tanh(1.4 * x) * vel


def bol(name, vel=1.0):
    if name == 'na':
        return _dayan(7, 0.5 * vel)
    if name in ('ti', 'tin'):
        return _dayan(22, 0.4 * vel)
    if name in ('ta', 'ra', 'ki'):
        return _dayan(40, 0.32 * vel)
    if name == 'ka':
        t = t_(0.12)
        return flt(rng.uniform(-1, 1, len(t)), [150, 700], 'band') * np.exp(-t * 45) * 0.8 * vel
    if name == 'ge':
        return _bayan(0.7 * vel)
    if name == 'dha':
        return _dayan(7, 0.5 * vel) + _bayan(0.7 * vel)
    if name == 'dhi':
        return _dayan(20, 0.4 * vel) + _bayan(0.65 * vel)
    raise ValueError(name)


def ghungroo(vel=1.0):
    t = t_(0.14)
    x = sum(np.sin(2 * np.pi * f * t + rng.uniform(0, 6)) for f in rng.uniform(4500, 9500, 7))
    x = x / 7 + flt(rng.uniform(-1, 1, len(t)), 6000, 'high') * 0.6
    return x * np.exp(-t * 35) * vel


def reverb(x, secs=2.0, wet=0.22, tone=6000):
    t = t_(secs)
    ir = flt(rng.normal(0, 1, len(t)) * np.exp(-t * 3.3), tone, 'low')
    y = fftconvolve(x, ir)[: len(x)]
    y *= (np.std(x) + 1e-9) / (np.std(y) + 1e-9)
    return x * (1 - wet) + y * wet


# ── music ──────────────────────────────────────────────────────────────────
# (swara, eighth position, length in eighths, opts)
HOOK_A = [('P', 0, 1, ''), ("S'", 2, 1, 'k'), ("R'", 3, 1.5, ''), ("G'", 5, 1.5, 'k'), ("R'", 7, 1, '')]
HOOK_B = [("S'", 0, 3, 'm'), ('D', 4, 1.5, 'k'), ('P', 6, 2, 'm')]
HOOK_C = [("G'", 0, 1, 'k'), ("R'", 2, 1, ''), ("S'", 3, 1, ''), ('D', 4, 2.5, 'm'), ("S'", 7, 1, 'm')]
HOOK = [HOOK_A, HOOK_B, HOOK_A, HOOK_C]
LOGO = HOOK_A + [("S'", 8, 7, 'm')]
PROG = ['D', 'Bm', 'G', 'A'] * 3
CH = {'D': ['D3', 'F#3', 'A3', 'D4'], 'Bm': ['B2', 'D3', 'F#3', 'B3'],
      'G': ['G2', 'B2', 'D3', 'G3'], 'A': ['A2', 'C#3', 'E3', 'A3']}
ROOT = {'D': 'D2', 'Bm': 'B1', 'G': 'G1', 'A': 'A1'}
# santoor arp over Bhupali notes, picked to fit each chord
ARPN = {'D': ['D5', 'A4', 'F#5', 'A4', 'E5', 'A4', 'F#5', 'A5'],
        'Bm': ['B4', 'F#4', 'D5', 'F#4', 'B4', 'F#4', 'D5', 'F#5'],
        'G': ['B4', 'D5', 'G4', 'D5', 'B4', 'D5', 'E5', 'D5'],
        'A': ['A4', 'E5', 'C#5', 'E5', 'A4', 'E5', 'B4', 'E5']}
KEHERWA = ['dha', 'ge', 'na', 'ti', 'na', 'ka', 'dhi', 'na']


def to_notes(phrase, at):
    return [(sw, at + p * E8, ln * E8, o) for sw, p, ln, o in phrase]


def theme():
    d = BARS * BAR + 3.0
    N = int(d * SR)
    fl, san, tan, pad, bass, tab, drum, gh = (np.zeros(N) for _ in range(8))
    kicks = []

    # tanpura: Pa Sa' Sa' Sa, one pluck per beat, whole piece
    cyc = ['A2', 'D3', 'D3', 'D2']
    for q in range(BARS * 4 + 2):
        put(tan, tanpura(hz(cyc[q % 4]), 3.0) * 0.22, q * BEAT)

    flute_notes = []
    for b, ch in enumerate(PROG):
        at = b * BAR
        last = b == BARS - 1
        put(pad, strings([hz(n) for n in CH[ch]], BAR + (2.5 if last else 0.1)) * 0.16, at)
        # santoor 8ths (16ths from bar 7), not under the outro
        if b < 10:
            arp = ARPN[ch]
            if b >= 6:
                for k in range(16):
                    put(san, santoor(hz(arp[k % 8]), 0.7, 0.9 if k % 4 == 0 else 0.6) * 0.22, at + k * S16)
            else:
                for k in range(8):
                    put(san, santoor(hz(arp[k]), 0.9, 0.9 if k % 2 == 0 else 0.7) * 0.26, at + k * E8)
        # bansuri hook
        if 2 <= b <= 9:
            flute_notes += to_notes(HOOK[(b - 2) % 4], at)
            if b >= 6:  # santoor doubles the hook an octave up
                for sw, p, ln, o in HOOK[(b - 2) % 4]:
                    nn = SW[sw]
                    put(san, santoor(hz(nn) * 2, 0.9, 1.0) * 0.16, at + p * E8)
        # rhythm section
        if 2 <= b <= 9:
            for k, bl in enumerate(KEHERWA):
                put(tab, bol(bl, 1.0 if k % 4 == 0 else 0.8), at + k * E8 + rng.normal(0, 0.004))
            if b % 2 == 1:  # little 16th fill: na-ka-na-ka on the last beat
                for k, bl in enumerate(['ti', 'ra', 'ki', 'ta']):
                    put(tab, bol(bl, 0.7), at + 3 * BEAT + k * S16)
            for q in (0, 2):
                put(drum, kick() * 0.4, at + q * BEAT)
                kicks.append(at + q * BEAT)
            for q in range(4):
                put(bass, sub(hz(ROOT[ch]), BEAT * 0.95) * 0.28, at + q * BEAT)
            if b >= 6:
                for q in range(4):
                    put(gh, ghungroo(0.8 if q % 2 else 0.5) * 0.1, at + q * BEAT + E8)
        if b == 11:
            put(tab, bol('dha', 1.0), at)
            put(drum, kick() * 0.6, at)
            dd = BAR + 2.0
            put(bass, sub(hz('D2'), dd) * 0.3, at)

    # intro: tabla roll into bar 3 (tirakita x2 + dha ge)
    roll = ['ti', 'ra', 'ki', 'ta', 'ti', 'ra', 'ki', 'ta']
    for k, bl in enumerate(roll):
        put(tab, bol(bl, 0.5 + 0.06 * k), BAR + 2 * BEAT + k * S16)
    # bar 11: tihai (dha ti ra ki ta) x3, its 16th stroke lands on sam of bar 12
    tihai = (['dha', 'ti', 'ra', 'ki', 'ta']) * 3
    t0 = 10 * BAR + S16
    for k, bl in enumerate(tihai):
        put(tab, bol(bl, 1.0 if bl == 'dha' else 0.7), t0 + k * S16)
    for q in (0, 2):  # keep a pulse under the tihai
        put(drum, kick() * 0.5, 10 * BAR + q * BEAT)
    # outro: logo on bansuri, starting with the tihai's landing (bar 12 = index 11)
    flute_notes += to_notes(LOGO, 10 * BAR)  # rising figure over the tihai, long Sa' lands on sam

    fl = bansuri(flute_notes, d) * 0.34

    # intro filter opening on santoor + pad
    t = t_(d)
    ramp = np.clip(t / (2 * BAR), 0, 1) ** 1.4
    for buf in (san, pad):
        buf[:] = flt(buf, 700, 'low') * (1 - ramp) + buf * ramp

    duck = np.ones(N)
    sh = 1 - 0.3 * np.exp(-t_(0.3) * 12)
    for k in kicks:
        i = int(k * SR)
        j = min(N, i + len(sh))
        duck[i:j] = np.minimum(duck[i:j], sh[: j - i])
    pad *= duck
    tan *= 0.7 + 0.3 * duck

    fl = reverb(fl, 2.4, 0.28)
    san = reverb(san, 1.8, 0.22)
    tan = reverb(tan, 2.5, 0.3)
    pad = reverb(pad, 2.5, 0.35)
    tab = reverb(tab, 0.9, 0.12, 5000)
    gh = reverb(gh, 1.2, 0.2)

    off = int(0.010 * SR)
    L = fl + san * 1.0 + tan * 0.9 + pad + bass + tab + drum + gh
    R = np.roll(fl, off // 2) * 0.95 + np.roll(san, off) * 0.9 + np.roll(tan, 2 * off) + np.roll(pad, off * 2) + bass + tab + drum + np.roll(gh, off)
    mix = np.stack([L, R], 1)
    mix = flt(mix.T, 35, 'high').T  # clear rumble that phone speakers can't play anyway
    mix = np.tanh(mix / (np.max(np.abs(mix)) + 1e-9) * 1.4)
    mix *= np.minimum((d - t[:, None]) / 2.5, 1).clip(0, 1)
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
    write(os.path.join(OUT, 'eb-theme.wav'), theme())
