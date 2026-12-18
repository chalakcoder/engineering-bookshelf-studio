import sys, re, subprocess, os
import os
P = os.environ.get("STUDIO_ROOT", os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..")))
G = os.path.dirname(os.path.abspath(__file__))
n = sys.argv[1]
src = open(P + '/src/reel/ReelCqEks1Hi.tsx').read().split('\n')
L = lambda a, b: '\n'.join(src[a - 1:b])
theme = L(13, 203)
theme = theme.replace("borderRadius: 32, backgroundColor: NV}} />\n    </AbsoluteFill>",
  "borderRadius: 32, backgroundColor: NV}} />\n      <div style={{position: 'absolute', left: 80, top: 190, fontFamily: MONO, fontSize: 30, fontWeight: 600, color: W, letterSpacing: 2}}>AWS · EKS</div>\n    </AbsoluteFill>")
assert 'color: W, letterSpacing: 2}}>AWS' in theme
gold = "return <div style={{...style, opacity: Math.min(1, s * 1.5) * (0.3 + 0.7 * on), transform: `translateY(${(1 - s) * 30}px) scale(${1 + 0.04 * bounce(frame, at)})`, filter: on < 1 ? `grayscale(${1 - on})` : undefined}}>{children}</div>;"
assert gold in theme
gnew = """const band = ((frame - st) % 54) / 54;
  return (
    <div style={{position: 'relative', ...style, opacity: Math.min(1, s * 1.5) * (0.3 + 0.7 * on), transform: `translateY(${(1 - s) * 30}px) scale(${1 + 0.04 * bounce(frame, at)})`, filter: on < 1 ? `grayscale(${1 - on})` : undefined}}>
      {children}
      {on < 1 ? (
        <div style={{position: 'absolute', inset: 0, overflow: 'hidden', borderRadius: 20, pointerEvents: 'none', zIndex: 10, opacity: 1 - on}}>
          <div style={{position: 'absolute', top: 0, bottom: 0, left: `${-40 + 140 * band}%`, width: '40%', background: 'linear-gradient(90deg, transparent, rgba(20,50,74,0.6), rgba(255,255,255,0.75), transparent)'}} />
        </div>
      ) : null}
    </div>
  );"""
theme = theme.replace(gold, gnew).replace("/** Shown dimmed (a placeholder)", "/** Shown dimmed with a moving shimmer (a placeholder)")
def block(start_pat):
    i = next(k for k, l in enumerate(src) if l.startswith(start_pat))
    if src[i - 1].startswith('/**'): i -= 1
    j = i
    while src[j] != '': j += 1
    return '\n'.join(src[i:j])
extras = [L(205, 205)] + [block('const ' + x + ':') for x in ['Intro', 'Night', 'Loop', 'Room', 'Ledger', 'Pointer', 'SpinIcon', 'Kubelet']]
cover = open(G + '/cover.tsx').read() + '\n\n' + open(G + '/common2.tsx').read()
part = open(G + f'/part{n}.tsx').read()
head = f"""import React from 'react';
import {{AbsoluteFill, interpolate, useCurrentFrame}} from 'remotion';
import {{HEAD, MONO}} from '../common';
import {{CHANNEL, LogoMark}} from '../brand';
import data from '../reel-cq-eks{n}-hi.json';
import {{Big, Mono, Pop, clamp, createReel, prog, springAt, wiggle}} from './kit';

/** Curiosity reel · AWS EKS part {n} (Hinglish audio, English visuals). Harbour theme shared by all 6 parts. */
const R = createReel(data);
const {{segFrom, Segment}} = R;
export const REELCQ_EKS{n}_FRAMES = R.FRAMES;
"""
out = '\n'.join([head, theme, '', '\n\n'.join(extras), '', cover.replace('EKSN', f'Eks{n}'), '', part])
f = P + f'/src/reel/ReelCqEks{n}Hi.tsx'
open(f, 'w').write(out)
# prune unused top-level declarations/imports
for it in range(12):
    r = subprocess.run(['npx', 'tsc', '--noEmit', '-p', '.'], cwd=P, capture_output=True, text=True)
    errs = [l for l in r.stdout.split('\n') if f'ReelCqEks{n}Hi.tsx' in l]
    unused = re.findall(r"TS6133: '(\w+)' is declared", '\n'.join(errs))
    other = [e for e in errs if 'TS6133' not in e]
    if other or not unused:
        print('\n'.join(errs) or 'CLEAN'); break
    s = open(f).read()
    for u in set(unused):
        m1 = re.search(r"(?m)^\s*const " + u + r"\b[^\n]*;[^\n]*\n", s)
        if m1 and m1.group(0).count('(') == m1.group(0).count(')') and m1.group(0).count('{') == m1.group(0).count('}'):
            s = s[:m1.start()] + s[m1.end():]; continue
        m = re.search(r"(?m)^(/\*\*[^\n]*\n)?const " + u + r"\b[\s\S]*?\n\n", s)
        if m: s = s[:m.start()] + s[m.end():]; continue
        s2 = re.sub(r"(import \{[^}]*?)\b" + u + r", ", r"\1", s, count=1)
        if s2 == s: s2 = re.sub(r", " + u + r"\}", "}", s, count=1)
        s = s2
    open(f, 'w').write(s)
    print('pruned', unused)
