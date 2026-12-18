# Create a placeholder curiosity reel and register it in Root.tsx.
#   python3 scripts/cq-register.py <key> <chapter>
import sys, os
k, ch = sys.argv[1], int(sys.argv[2]); C = k.capitalize(); U = k.upper()
f = f'src/reel/ReelCq{C}Hi.tsx'
if not os.path.exists(f):
    open(f, 'w').write(f"""import React from 'react';
import data from '../reel-cq-{k}-hi.json';
import {{AMBER, BLUE, GREEN, RED, createReel}} from './kit';

/** Curiosity reel · DDIA Ch{ch} · PLACEHOLDER: to be built. */
const R = createReel(data);
export const REELCQ_{U}_FRAMES = R.FRAMES;

export const ReelCq{C}Hi: React.FC = () => (
  <R.Shell series="DDIA · CHAPTER {ch}" cq="{k}" glow={{[AMBER, BLUE, RED, GREEN, GREEN, AMBER, AMBER]}}>
    <R.Cta n={{7}} />
  </R.Shell>
);
""")
p = 'src/Root.tsx'; s = open(p).read()
imp = f"import {{ReelCq{C}Hi, REELCQ_{U}_FRAMES}} from './reel/ReelCq{C}Hi';"
if imp not in s:
    s = s.replace("import {ReelCover} from './reel/hooks';", "import {ReelCover} from './reel/hooks';\n" + imp, 1)
    a = '      <Composition id="Reel-Cq-Gdoc-Hi"'; i = s.index(a); j = s.index('\n', i)
    s = s[:j+1] + f'      <Composition id="Reel-Cq-{C}-Hi" component={{ReelCq{C}Hi}} width={{1080}} height={{1920}} fps={{REEL_FPS}} durationInFrames={{REELCQ_{U}_FRAMES}} />\n' + s[j+1:]
    open(p, 'w').write(s)
print('registered', k)
