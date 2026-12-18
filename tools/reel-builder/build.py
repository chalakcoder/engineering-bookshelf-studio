import sys, re, subprocess, os
import os
P = os.environ.get("STUDIO_ROOT", os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..")))
G = os.path.dirname(os.path.abspath(__file__))
key, Name, KEYU = sys.argv[1], sys.argv[2], sys.argv[3]
src = open(P + '/src/reel/ReelCqShuffleHi.tsx').read().split('\n')
L = lambda a, b: '\n'.join(src[a - 1:b])
assert src[13].startswith('// ---------- Theme') and src[127].startswith('// ---------- Background') and src[246].startswith('/** Opening card')
theme = L(14, 127) + '\n' + open(G + '/page.tsx').read() + '\n' + L(135, 148)
intro = L(247, 262)
part = open(G + f'/{key}.tsx').read()
head = f"""import React from 'react';
import {{AbsoluteFill, interpolate, useCurrentFrame}} from 'remotion';
import {{HEAD, MONO}} from '../common';
import {{CHANNEL, LogoMark}} from '../brand';
import data from '../reel-cq-{key}-hi.json';
import {{Big, Mono, Pop, Stagger, clamp, createReel, prog, springAt, wiggle}} from './kit';

/** Curiosity reel (Hinglish audio, English visuals). Own "Spark notebook" theme: cream graph paper, ink cards with hard offset shadows. */
const R = createReel(data);
const {{segFrom, Segment}} = R;
export const REELCQ_{KEYU}_FRAMES = R.FRAMES;
"""
cover = open(G + '/cover.tsx').read().replace('NAMEX', Name)
out = '\n'.join([head, theme, '', cover, '', intro, '', part])
f = P + f'/src/reel/ReelCq{Name}Hi.tsx'
open(f, 'w').write(out)
for it in range(14):
    r = subprocess.run(['npx', 'tsc', '--noEmit', '-p', '.'], cwd=P, capture_output=True, text=True)
    errs = [l for l in r.stdout.split('\n') if f'ReelCq{Name}Hi.tsx' in l]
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
