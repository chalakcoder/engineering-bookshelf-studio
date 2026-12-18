import React from 'react';
import {AbsoluteFill, Sequence, interpolate, spring, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {HEAD, MONO, ease, prog} from '../common';
import {CHANNEL, LogoMark} from '../brand';
import data from '../reel-ch4-hi.json';
import {HOOKS, HookIntro} from './hooks';

/**
 * Vertical (1080×1920) reel for DDIA Chapter 4: LSM-tree vs B-tree.
 * Narration is Hinglish; everything on screen is English. No subtitles: short designed callouts instead.
 * Safe area for Reels/Shorts UI: keep content within x 70–960, y 220–1480.
 * Every moving part stays inside its own clipped frame.
 */

export const REEL_FPS = 30;
const TAIL = 1.4; // seconds after the last word
export const REEL_FRAMES = Math.ceil((data.duration + TAIL) * REEL_FPS);

const INK = '#0F121A';
const BLUE = '#7F9BFF';
const AMBER = '#FFB938';
const GREEN = '#5FD39A';
const RED = '#FF8A80';
const PALE = '#E9ECF5';
const DIM = '#8C93A8';

type Word = {t: string; s: number; e: number; seg: number};
const WORDS = data.words as Word[];
const SEGS = data.segments;

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const f = (sec: number) => Math.round(sec * REEL_FPS);
/** Frame (absolute) at which the first word containing `needle` starts, at or after segment `seg`. */
const at = (needle: string, seg = 1) => {
  const w = WORDS.find((x) => x.seg >= seg && x.t.includes(needle));
  if (!w) throw new Error(`word "${needle}" not found`);
  return f(w.s);
};
const segFrom = (n: number) => f(SEGS[n - 1].start);
const segTo = (n: number) => (n < SEGS.length ? f(SEGS[n].start) : REEL_FRAMES);

/** Springy 0→1 (with a little overshoot) starting at absolute frame `a`. */
const springAt = (frame: number, a: number, damping = 11) => (frame < a ? 0 : spring({frame: frame - a, fps: REEL_FPS, config: {damping, stiffness: 150, mass: 0.8}}));
/** A short 0→1→0 bump starting at `a`. */
const bump = (frame: number, a: number, len = 14) => interpolate(frame, [a, a + len / 2, a + len], [0, 1, 0], clamp);
/** Decaying wiggle starting at `a` (degrees). */
const wiggle = (frame: number, a: number, amp = 6, len = 24) => (frame < a || frame > a + len ? 0 : Math.sin((frame - a) * 0.9) * amp * (1 - (frame - a) / len));

type From = 'up' | 'left' | 'right';
/** Pop-in with a spring: scale + fade, sliding from a direction. */
const Pop: React.FC<{at: number; from?: From; style?: React.CSSProperties; children: React.ReactNode}> = ({at: a, from = 'up', style, children}) => {
  const frame = useCurrentFrame();
  const s = springAt(frame, a);
  const o = Math.min(1, prog(frame, a, 8));
  const d = 1 - s;
  const move = from === 'left' ? `translateX(${d * -120}px)` : from === 'right' ? `translateX(${d * 120}px)` : `translateY(${d * 40}px)`;
  return <div style={{...style, opacity: o, transform: `${move} scale(${0.82 + 0.18 * s})`}}>{children}</div>;
};

/** Each segment fades and settles in around its own time window; children use absolute frames. */
const Segment: React.FC<{n: number; children: React.ReactNode}> = ({n, children}) => {
  const frame = useCurrentFrame();
  const a = segFrom(n);
  const b = segTo(n);
  const o = interpolate(frame, [a, a + 8, b - 6, b], [0, 1, 1, 0], clamp);
  const settle = prog(frame, a, 14);
  if (frame < a - 1 || frame > b + 1) return null;
  return <AbsoluteFill style={{opacity: n === SEGS.length ? Math.min(1, (frame - a) / 8) : o, transform: `translateY(${(1 - settle) * 24}px)`}}>{children}</AbsoluteFill>;
};

const Big: React.FC<{size?: number; color?: string; font?: string; style?: React.CSSProperties; children: React.ReactNode}> = ({size = 96, color = '#fff', font = HEAD, style, children}) => (
  <div style={{fontFamily: font, fontWeight: 800, fontSize: size, lineHeight: 1.08, color, ...style}}>{children}</div>
);

/** Words that spring in one after another. */
const Stagger: React.FC<{text: string; at: number; gap?: number; color?: (w: string) => string | undefined}> = ({text, at: a, gap = 3, color}) => {
  const frame = useCurrentFrame();
  return (
    <>
      {text.split(' ').map((w, i) => {
        const s = springAt(frame, a + i * gap, 10);
        return (
          <span key={i} style={{display: 'inline-block', marginRight: '0.25em', opacity: Math.min(1, s * 1.5), transform: `translateY(${(1 - s) * 50}px)`, color: color?.(w)}}>
            {w}
          </span>
        );
      })}
    </>
  );
};

// ---------- 1. Hook ----------
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const start = at('हज़ारों');
  const n = Math.floor(interpolate(frame, [start, start + 40], [0, 48210], {...clamp, easing: ease}));
  const pulse = 1 + 0.08 * bump(frame, start + 38, 12);
  // A small live "write" ticker under the number while it climbs
  const ticking = frame >= start && frame < start + 46;
  const two = at('दो');
  return (
    <Segment n={1}>
      <div style={{position: 'absolute', left: 80, top: 300, width: 880}}>
        <Pop at={at('database')}>
          <div style={{fontFamily: MONO, fontSize: 40, color: BLUE, fontWeight: 600, letterSpacing: 2, display: 'flex', alignItems: 'center', gap: 16}}>
            <span style={{display: 'inline-block', width: 22, height: 22, borderRadius: 11, backgroundColor: ticking || frame % 30 < 15 ? RED : '#4A2E31'}} />
            WRITES / SECOND
          </div>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 190, color: AMBER, letterSpacing: -6, lineHeight: 1, transform: `scale(${pulse})`, transformOrigin: 'left center'}}>{n.toLocaleString('en-IN')}</div>
        </Pop>
        <div style={{marginTop: 70}}>
          <Big size={104}>
            <Stagger text="How does it get stored on disk?" at={at('सवाल')} color={(w) => (w.startsWith('disk') ? AMBER : undefined)} />
          </Big>
        </div>
        <Pop at={two} style={{marginTop: 70}}>
          <div style={{display: 'inline-block', backgroundColor: GREEN, color: INK, borderRadius: 24, padding: '14px 36px', transform: `rotate(${wiggle(frame, two + 6, 5)}deg)`}}>
            <Big size={80} color={INK}>
              Just 2 ways
            </Big>
          </div>
        </Pop>
      </div>
    </Segment>
  );
};

// ---------- 2. Two ways ----------
const TwoWays: React.FC = () => {
  const frame = useCurrentFrame();
  const one = at('पहला', 2);
  const two = at('दूसरा', 2);
  const vs = springAt(frame, two, 9);
  const float = (phase: number) => `translateY(${Math.sin(frame / 18 + phase) * 6}px)`;
  const card = (color: string, num: string, name: string, phase: number, lit: number) => (
    <div style={{border: `8px solid ${color}`, borderRadius: 36, padding: '40px 44px', transform: float(phase), boxShadow: `0 0 ${40 * lit}px ${color}55`}}>
      <div style={{fontFamily: MONO, fontSize: 36, color, fontWeight: 600}}>{num}</div>
      <Big font={HEAD} size={130} color={color}>
        {name}
      </Big>
    </div>
  );
  return (
    <Segment n={2}>
      <div style={{position: 'absolute', left: 80, top: 320, width: 880, display: 'flex', flexDirection: 'column', gap: 40, alignItems: 'stretch'}}>
        <Pop at={one} from="left">
          {card(BLUE, '#1', 'LSM-tree', 0, bump(frame, one + 4, 24))}
        </Pop>
        <div style={{textAlign: 'center', opacity: Math.min(1, vs * 1.5), transform: `rotate(${(1 - vs) * -200}deg) scale(${0.4 + 0.6 * vs})`}}>
          <Big font={HEAD} size={70} color={DIM}>
            vs
          </Big>
        </div>
        <Pop at={two + 6} from="right">
          {card(AMBER, '#2', 'B-tree', 2, bump(frame, two + 10, 24))}
        </Pop>
      </div>
    </Segment>
  );
};

// ---------- Shared pieces for the diagram parts ----------
/** A framed box; content is clipped to the frame, so nothing can leave it. */
const Frame: React.FC<{label: string; color: string; height: number; opacity?: number; glow?: number; children: React.ReactNode}> = ({label, color, height, opacity = 1, glow = 0, children}) => (
  <div style={{border: `5px solid ${color}`, borderRadius: 28, padding: '22px 26px', height, boxSizing: 'border-box', overflow: 'hidden', opacity, boxShadow: `0 0 ${36 * glow}px ${color}66`}}>
    <div style={{fontFamily: MONO, fontSize: 32, color, fontWeight: 600, marginBottom: 14}}>{label}</div>
    {children}
  </div>
);

const ROW = 66; // row height incl. gap
const Row: React.FC<{bg: string; color: string; top: number; opacity?: number; x?: number; scale?: number; children: React.ReactNode}> = ({bg, color, top, opacity = 1, x = 0, scale = 1, children}) => (
  <div
    style={{
      position: 'absolute',
      left: 0,
      right: 0,
      top,
      fontFamily: MONO,
      fontSize: 34,
      lineHeight: 1.3,
      color,
      backgroundColor: bg,
      borderRadius: 12,
      padding: '6px 18px',
      opacity,
      transform: `translateX(${x}px) scale(${scale})`,
    }}
  >
    {children}
  </div>
);

/** Short English cue that lands on the spoken word (sound-off support, not a subtitle). */
const Step: React.FC<{from: number; until: number; tag: string; text: string; color: string}> = ({from, until, tag, text, color}) => {
  const frame = useCurrentFrame();
  if (frame < from || frame >= until) return null;
  const p = prog(frame, from, 12);
  const bar = prog(frame, from, 10);
  const out = interpolate(frame, [until - 6, until], [1, 0], clamp);
  return (
    <div style={{position: 'absolute', left: 0, top: 0, right: 0, opacity: out, display: 'flex', alignItems: 'center', gap: 22}}>
      <div style={{width: 14, height: 110 * bar, borderRadius: 7, backgroundColor: color, flexShrink: 0}} />
      <div style={{opacity: p, transform: `translateX(${(1 - p) * -40}px)`}}>
        <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 600, color, letterSpacing: 3}}>{tag}</div>
        <div style={{fontFamily: HEAD, fontSize: 56, fontWeight: 700, color: '#fff', lineHeight: 1.1}}>{text}</div>
      </div>
    </div>
  );
};

/** Fixed-height area below a diagram where cues and badges take turns. */
const Slot: React.FC<{height: number; children: React.ReactNode}> = ({height, children}) => <div style={{position: 'relative', height, marginTop: 24}}>{children}</div>;

// ---------- 3. LSM-tree ----------
const KEYS = ['kiwi', 'apple', 'mango', 'fig'];
const SORTED = ['apple', 'fig', 'kiwi', 'mango'];
const OLD = ['bean kiwi plum', 'cherry fig lime'];
const Lsm: React.FC = () => {
  const frame = useCurrentFrame();
  const inAt = at('memory', 3);
  const sortAt = at('sorted', 3);
  const flushAt = at('disk', 3);
  const sstAt = at('SSTable', 3);
  const mergeAt = at('merge', 3);
  const fastAt = at('तेज़', 3);
  const sortP = prog(frame, sortAt, 20);
  const flushed = prog(frame, flushAt, 16);
  const diskIn = prog(frame, flushAt, 12);
  const newFile = springAt(frame, flushAt + 10, 12);
  const conv = prog(frame, mergeAt, 18); // rows converge to the middle
  const mergedIn = springAt(frame, mergeAt + 16, 12);
  // Flush: three dots run down the arrow while the data moves
  const flowing = frame >= flushAt && frame < flushAt + 40;
  return (
    <Segment n={3}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Big size={96} color={BLUE}>
          LSM-tree
        </Big>
        <div style={{marginTop: 24}}>
          <Frame label="RAM · memtable (sorted)" color={BLUE} height={370} glow={bump(frame, sortAt, 24)}>
            <div style={{position: 'relative', height: 4 * ROW - 10}}>
              {KEYS.map((k, i) => {
                const s = springAt(frame, inAt + i * 7, 12);
                const pos = interpolate(sortP, [0, 1], [i, SORTED.indexOf(k)]);
                // While sorting, rows that move sideways a touch so they visibly pass each other
                const side = Math.sin(sortP * Math.PI) * (SORTED.indexOf(k) > i ? 20 : SORTED.indexOf(k) < i ? -20 : 0);
                return (
                  <Row key={k} bg="rgba(127,155,255,0.18)" color={PALE} top={pos * ROW + flushed * 320} opacity={Math.min(1, s * 1.5)} x={(1 - s) * 500 + side}>
                    {k}
                  </Row>
                );
              })}
            </div>
          </Frame>
        </div>
        <div style={{position: 'relative', height: 70, overflow: 'hidden', opacity: diskIn}}>
          <div style={{textAlign: 'center', fontSize: 52, lineHeight: '70px', color: DIM}}>↓ flush</div>
          {flowing
            ? [0, 1, 2].map((i) => {
                const y = ((frame - flushAt) * 5 + i * 24) % 70;
                return <div key={i} style={{position: 'absolute', left: 300, top: y - 8, width: 16, height: 16, borderRadius: 8, backgroundColor: AMBER}} />;
              })
            : null}
        </div>
        <Frame label="DISK · SSTables" color={AMBER} height={300} opacity={diskIn} glow={bump(frame, flushAt + 10, 24)}>
          <div style={{position: 'relative', height: 3 * ROW - 10, overflow: 'hidden'}}>
            {['apple fig kiwi mango', ...OLD].map((t, i) => {
              const base = i === 0 ? (1 - newFile) * -ROW : i * ROW;
              const top = interpolate(conv, [0, 1], [base, ROW]);
              const o = (i === 0 ? Math.min(1, newFile * 1.5) : 1) * (1 - conv);
              return (
                <Row key={t} bg={AMBER} color={INK} top={top} opacity={o}>
                  {t}
                </Row>
              );
            })}
            {frame >= mergeAt + 16 ? (
              <Row bg={GREEN} color={INK} top={30} opacity={Math.min(1, mergedIn * 1.5)} scale={0.7 + 0.3 * mergedIn}>
                merged: apple bean cherry fig kiwi lime mango plum
              </Row>
            ) : null}
          </div>
        </Frame>
        <Slot height={150}>
          <Step from={inAt} until={flushAt} tag="STEP 1" text="Write lands in memory" color={BLUE} />
          <Step from={flushAt} until={mergeAt} tag="STEP 2" text={frame >= sstAt ? 'Flushed as a sorted file (SSTable)' : 'Flushed as a sorted file'} color={AMBER} />
          <Step from={mergeAt} until={fastAt - 2} tag="STEP 3" text="Files merge in the background" color={GREEN} />
          <Pop at={fastAt} style={{position: 'absolute', left: 0, top: 10}}>
            <div style={{display: 'inline-block', backgroundColor: GREEN, borderRadius: 22, padding: '10px 30px', transform: `rotate(${wiggle(frame, fastAt + 4, 4)}deg)`}}>
              <Big size={70} color={INK}>
                ⚡ Super-fast writes
              </Big>
            </div>
          </Pop>
        </Slot>
      </div>
    </Segment>
  );
};

// ---------- 4. B-tree ----------
const NODES = {root: [440, 80], l: [220, 300], r: [660, 300], ll: [110, 520], lr: [330, 520], rl: [550, 520], rr: [770, 520]} as const;
type NodeKey = keyof typeof NODES;
const LEVEL: Record<NodeKey, number> = {root: 0, l: 1, r: 1, ll: 2, lr: 2, rl: 2, rr: 2};
const EDGES: [NodeKey, NodeKey][] = [
  ['root', 'l'],
  ['root', 'r'],
  ['l', 'll'],
  ['l', 'lr'],
  ['r', 'rl'],
  ['r', 'rr'],
];
const PATH: NodeKey[] = ['root', 'r', 'rl'];
const HOP = 14; // frames per level on the lookup
const BTree: React.FC = () => {
  const frame = useCurrentFrame();
  const pages = at('pages', 4);
  const walk = at('root', 4);
  const reads = at('reads', 4);
  const hot = (k: NodeKey) => {
    const i = PATH.indexOf(k);
    return i >= 0 && frame >= walk + i * HOP;
  };
  const grow = (k: NodeKey) => springAt(frame, pages + LEVEL[k] * 8, 11);
  const nRead = PATH.filter(hot).length;
  // Search dot travelling root → r → rl
  const t = (frame - walk) / HOP;
  let dot: [number, number] | null = null;
  if (t >= 0 && t < PATH.length - 1) {
    const i = Math.floor(t);
    const u = ease(t - i);
    const [ax, ay] = NODES[PATH[i]];
    const [bx, by] = NODES[PATH[i + 1]];
    dot = [ax + (bx - ax) * u, ay + 40 + (by - 40 - (ay + 40)) * u];
  }
  const found = walk + (PATH.length - 1) * HOP;
  const keyPulse = frame >= found ? 1 + 0.06 * Math.abs(Math.sin((frame - found) / 6)) : 1;
  const readsAt = at('reads', 4);
  return (
    <Segment n={4}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Big font={HEAD} size={96} color={AMBER}>
          B-tree
        </Big>
        <div style={{fontFamily: MONO, fontSize: 34, color: DIM, marginTop: 10, opacity: prog(frame, pages)}}>fixed-size pages · balanced tree</div>
        <svg width={760} height={535} viewBox="0 0 880 620" style={{display: 'block', margin: '10px auto 0', overflow: 'hidden'}}>
          {EDGES.map(([a, b]) => {
            const lit = hot(a) && hot(b);
            const draw = prog(frame, pages + LEVEL[b] * 8 - 4, 12);
            return (
              <line
                key={a + b}
                x1={NODES[a][0]}
                y1={NODES[a][1] + 40}
                x2={NODES[b][0]}
                y2={NODES[b][1] - 40}
                stroke={lit ? AMBER : '#3A4156'}
                strokeWidth={lit ? 10 : 6}
                pathLength={1}
                strokeDasharray="1"
                strokeDashoffset={1 - draw}
              />
            );
          })}
          {(Object.keys(NODES) as NodeKey[]).map((k) => {
            const [x, y] = NODES[k];
            const s = grow(k) * (k === 'rl' ? keyPulse : 1) * (1 + 0.1 * bump(frame, walk + PATH.indexOf(k) * HOP, 10) * (PATH.includes(k) ? 1 : 0));
            return (
              <g key={k} transform={`translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`} opacity={Math.min(1, grow(k) * 1.5)}>
                <rect x={x - 95} y={y - 40} width={190} height={80} rx={14} fill={hot(k) ? AMBER : '#1C2130'} stroke={hot(k) ? AMBER : '#3A4156'} strokeWidth={5} />
                <text x={x} y={y + 12} textAnchor="middle" fontFamily={MONO} fontSize={32} fontWeight={600} fill={hot(k) ? INK : PALE}>
                  {k === 'root' ? 'root' : k === 'rl' ? 'key ✓' : 'page'}
                </text>
              </g>
            );
          })}
          {dot ? <circle cx={dot[0]} cy={dot[1]} r={16} fill="#fff" stroke={AMBER} strokeWidth={6} /> : null}
          {frame >= walk ? (
            <text x={20} y={70} fontFamily={MONO} fontSize={36} fontWeight={600} fill={AMBER}>
              reads: {nRead}
            </text>
          ) : null}
        </svg>
        <Slot height={240}>
          <Step from={walk} until={readsAt - 2} tag="LOOKUP" text="Root → leaf, one page per level" color={AMBER} />
          <div style={{position: 'absolute', left: 0, top: 0, right: 0}}>
            <Pop at={reads}>
              <Big size={84}>
                Just <span style={{color: AMBER}}>3–4 page reads</span>
              </Big>
            </Pop>
            <Pop at={at('predictable', 4)} style={{marginTop: 26}}>
              <div style={{display: 'inline-block', backgroundColor: AMBER, borderRadius: 22, padding: '10px 30px', transform: `rotate(${wiggle(frame, at('predictable', 4) + 4, 4)}deg)`}}>
                <Big size={66} color={INK}>
                  📖 Predictable reads
                </Big>
              </div>
            </Pop>
          </div>
        </Slot>
      </div>
    </Segment>
  );
};

// ---------- 5. Rule of thumb ----------
const Rule: React.FC = () => {
  const frame = useCurrentFrame();
  const nudge = (a: number) => (frame >= a + 10 ? Math.max(0, Math.sin((frame - a) / 5)) * 14 : 0);
  const row = (a: number, label: string, pick: string, col: string, who: string, from: From) => (
    <Pop at={a} from={from}>
      <div style={{borderLeft: `14px solid ${col}`, backgroundColor: '#1A1F2D', borderRadius: 24, padding: '30px 36px', boxShadow: `0 0 ${36 * bump(frame, a + 6, 26)}px ${col}55`}}>
        <Big size={70}>{label}</Big>
        <Big font={HEAD} size={96} color={col} style={{marginTop: 6}}>
          <span style={{display: 'inline-block', transform: `translateX(${nudge(a)}px)`, marginRight: 22}}>→</span>{pick}
        </Big>
        <div style={{fontFamily: MONO, fontSize: 36, color: DIM, marginTop: 10, opacity: prog(frame, a + 14)}}>{who}</div>
      </div>
    </Pop>
  );
  const warn = at('workload', 5);
  return (
    <Segment n={5}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880, display: 'flex', flexDirection: 'column', gap: 36}}>
        <Pop at={segFrom(5)}>
          <div style={{fontFamily: MONO, fontSize: 40, color: GREEN, fontWeight: 600, letterSpacing: 2}}>RULE OF THUMB</div>
          <div style={{height: 6, width: 320 * prog(frame, segFrom(5) + 4, 18), backgroundColor: GREEN, borderRadius: 3, marginTop: 10}} />
        </Pop>
        {row(at('Writes', 5), 'Write-heavy?', 'LSM-tree', BLUE, 'Cassandra · RocksDB', 'left')}
        {row(at('Reads', 5), 'Read-heavy?', 'B-tree', AMBER, 'Postgres · MySQL', 'right')}
        <Pop at={warn}>
          <Big size={64} color={RED}>
            <span style={{display: 'inline-block', transform: `rotate(${wiggle(frame, warn + 4, 14, 30)}deg)`}}>⚠</span> Benchmark your own workload
          </Big>
        </Pop>
      </div>
    </Segment>
  );
};

// ---------- 6. Call to action ----------
const Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(6);
  const follow = at('Follow', 6);
  const breathe = frame >= follow + 12 ? 1 + 0.04 * Math.sin((frame - follow) / 5) : 1;
  return (
    <Segment n={6}>
      <div style={{position: 'absolute', left: 80, top: 300, width: 880, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center'}}>
        <Pop at={a}>
          <LogoMark size={260} grow={prog(frame, a + 2, 45)} />
        </Pop>
        <Pop at={at('YouTube', 6)} style={{marginTop: 50}}>
          <Big font={HEAD} size={76}>
            {CHANNEL}
          </Big>
          <Big size={60} color={DIM} style={{marginTop: 20}}>
            Full chapter on YouTube
          </Big>
        </Pop>
        <Pop at={follow} style={{marginTop: 60}}>
          <div style={{backgroundColor: AMBER, borderRadius: 999, padding: '18px 56px', transform: `scale(${breathe})`, boxShadow: `0 0 ${20 + 20 * (breathe - 1) * 25}px ${AMBER}66`}}>
            <Big size={72} color={INK}>
              Follow for more →
            </Big>
          </div>
        </Pop>
      </div>
    </Segment>
  );
};

/** Slowly drifting dot grid plus a soft glow tinted per part. */
const GLOW = [AMBER, BLUE, BLUE, AMBER, GREEN, AMBER];
const Background: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <>
      {GLOW.map((c, i) => {
        const a = segFrom(i + 1);
        const b = segTo(i + 1);
        const o = interpolate(frame, [a - 10, a + 10, b - 10, b + 10], [0, 1, 1, 0], clamp);
        if (o <= 0) return null;
        const x = 50 + 18 * Math.sin(frame / 70 + i);
        const y = 38 + 8 * Math.cos(frame / 90 + i);
        return <AbsoluteFill key={i} style={{opacity: o * 0.22, backgroundImage: `radial-gradient(circle at ${x}% ${y}%, ${c} 0%, transparent 55%)`}} />;
      })}
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,0.07) 2px, transparent 2px)', backgroundSize: '54px 54px', backgroundPosition: `${(frame * 0.3) % 54}px ${(frame * 0.6) % 54}px`}} />
    </>
  );
};

export const ReelCh4Hi: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{backgroundColor: INK, fontFamily: HEAD, color: '#fff'}}>
      <Audio src={staticFile(data.audio)} />
      <Background />
      <Sequence>
        <Hook />
        <TwoWays />
        <Lsm />
        <BTree />
        <Rule />
        <Cta />
      </Sequence>
      {/* Series tag, inside the top safe area */}
      <div style={{position: 'absolute', left: 80, top: 190, fontFamily: MONO, fontSize: 30, fontWeight: 600, color: DIM, letterSpacing: 2}}>DDIA · CHAPTER 4</div>
      <div style={{position: 'absolute', left: 0, top: 0, height: 10, width: `${(frame / REEL_FRAMES) * 100}%`, backgroundColor: AMBER}} />
      <HookIntro hook={HOOKS[4]} chapter={4} />
    </AbsoluteFill>
  );
};
