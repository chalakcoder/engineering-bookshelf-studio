import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {HEAD} from '../common';
import data from '../reel-cq-sale-hi.json';
import {bump, createReel, prog, springAt} from './kit';
import {Bubble, OUT, Pill, SW, Poof, Sparkles, Stopwatch, Title, squash} from './cartoon/Toon';
import {Confetti, Flow, Pt, ServerBot, SMood, Stars, inr} from './cartoon/Props';
import {Arjun, Guard, Mummy, Shopper} from './cartoon/Cast3';
import {AsgBox, Clock3, CloudSky, Cooker, CpuGauge, Kitchen, WarRoom, ZonePlatform} from './cartoon/World3';

/** Curiosity reel · AWS SAA · Midnight mega sale: Load Balancer + Auto Scaling. Cartoon style, new cast (Mummy + Arjun). */
const R = createReel(data);
const {at, segFrom, Segment} = R;
export const REELCQ_SALE_FRAMES = R.FRAMES;

const YELLOW = '#FFD84A';
const MINT = '#7CE0A3';
const SKYB = '#8FD3FF';
const LILAC = '#C9B5FF';
const CORAL = '#FF7B72';
const ORANGE = '#FF8A3D';

const txt = (size: number, color = OUT): React.CSSProperties => ({fontFamily: HEAD, fontWeight: 700, fontSize: size, color, lineHeight: 1.12});
const ease = (v: number) => v * v * (3 - 2 * v);
const rnd = (i: number) => {
  const v = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
};

const Card: React.FC<{at: number; until?: number; x: number; y: number; w: number; bg?: string; children: React.ReactNode; style?: React.CSSProperties}> = ({at: a, until, x, y, w, bg = '#fff', children, style}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a, until);
  if (sx <= 0.01) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width: w,
        boxSizing: 'border-box',
        background: bg,
        border: `${SW}px solid ${OUT}`,
        borderRadius: 36,
        boxShadow: `0 12px 0 ${OUT}`,
        transform: `scale(${sx}, ${sy}) rotate(${Math.sin(frame / 18) * 0.6}deg)`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

// ------------------------------------------------------------------ shared pieces
/** "MEGA SALE" burst banner centred at (x, y). */
const MegaBanner: React.FC<{at: number; until?: number; x: number; y: number; s?: number; rot?: number}> = ({at: a, until, x, y, s = 1, rot = -4}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a, until);
  if (sx <= 0.01) return null;
  const spin = frame * 0.8;
  return (
    <div style={{position: 'absolute', left: x - 320 * s, top: y - 130 * s, width: 640 * s, height: 260 * s, transform: `scale(${sx}, ${sy}) rotate(${rot + Math.sin(frame / 9) * 1.5}deg)`}}>
      <svg width={640 * s} height={260 * s} viewBox="0 0 640 260" style={{overflow: 'visible'}}>
        <g transform={`translate(320 130) rotate(${spin})`}>
          {Array.from({length: 16}).map((_, i) => {
            const a0 = (i / 16) * Math.PI * 2;
            const a1 = a0 + Math.PI / 16;
            return <path key={i} d={`M0,0 L${Math.cos(a0) * 290},${Math.sin(a0) * 170} L${Math.cos(a1) * 290},${Math.sin(a1) * 170} Z`} fill={i % 2 ? '#FFE48A' : '#FFC93C'} opacity={0.9} />;
          })}
        </g>
        <path d="M40,70 L600,50 L580,210 L60,200 Z" fill="#E8243C" stroke={OUT} strokeWidth={SW + 2} strokeLinejoin="round" />
        <path d="M40,70 L4,100 L30,140 L60,200 Z M600,50 L636,80 L610,120 L580,210 Z" fill="#B0122C" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
        <text x={320} y={160} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={110} fill="#fff" stroke={OUT} strokeWidth={12} paintOrder="stroke" transform="rotate(-2 320 140)">
          MEGA SALE
        </text>
        <rect x={200} y={208} width={240} height={56} rx={28} fill="#fff" stroke={OUT} strokeWidth={5} />
        <text x={320} y={248} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={34} fill={OUT}>
          starts now! 🛍️
        </text>
      </svg>
    </div>
  );
};

/** Shopping-app phone (design box 400×660) at top-left (x, y). */
const ShopPhone: React.FC<{x: number; y: number; s?: number; at: number; until?: number; cookerAt?: number; offAt?: number; pressAt?: number; confirmAt?: number; style?: React.CSSProperties}> = ({x, y, s = 1, at: a, until, cookerAt = -1e9, offAt = -1e9, pressAt = 1e9, confirmAt = 1e9, style}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a, until);
  if (sx <= 0.01) return null;
  const pressed = frame >= pressAt;
  const pr = bump(frame, pressAt, 10);
  const breathe = pressed ? 1 - 0.08 * pr : 1 + 0.035 * Math.sin(frame / 4);
  const off = frame >= offAt;
  const conf = frame >= confirmAt;
  const [cx, cy] = squash(frame, confirmAt);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 400 * s, height: 660 * s, transform: `scale(${sx}, ${sy}) rotate(${Math.sin(frame / 16) * 1}deg)`, ...style}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 400, height: 660, transform: `scale(${s})`, transformOrigin: '0 0'}}>
        <div style={{position: 'absolute', inset: 0, background: OUT, borderRadius: 54, boxShadow: '0 16px 0 rgba(43,34,51,0.35)'}} />
        <div style={{position: 'absolute', left: 20, top: 42, width: 360, height: 598, borderRadius: 32, background: '#FFF8EE', overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 360, height: 72, background: '#FF7A2F', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px', boxSizing: 'border-box', ...txt(30, '#fff')}}>
            <span>🛍️ shopping app</span>
            <span style={{position: 'relative'}}>
              🛒
              <span style={{position: 'absolute', right: -12, top: -8, background: '#FFD84A', color: OUT, borderRadius: 20, border: `3px solid ${OUT}`, fontSize: 18, padding: '0 7px'}}>1</span>
            </span>
          </div>
          <div style={{position: 'absolute', left: 0, top: 72, width: 360, height: 44, background: '#E8243C', overflow: 'hidden', whiteSpace: 'nowrap'}}>
            <div style={{...txt(28, '#fff'), lineHeight: '44px', transform: `translateX(${-((frame * 3) % 300)}px)`}}>MEGA SALE ★ MEGA SALE ★ MEGA SALE ★ MEGA SALE ★</div>
          </div>
          {frame >= cookerAt ? (
            <svg width={360} height={300} style={{position: 'absolute', left: 0, top: 120, overflow: 'visible'}}>
              <g transform={`translate(180 250) scale(${squash(frame, cookerAt)[0]})`}>
                <Cooker x={0} y={0} s={0.95} whistle={0} svg />
              </g>
            </svg>
          ) : null}
          {off ? (
            <div style={{position: 'absolute', left: 230, top: 130, width: 120, height: 120, transform: `scale(${squash(frame, offAt)[0]}) rotate(${12 + Math.sin(frame / 5) * 5}deg)`}}>
              <svg width={120} height={120} viewBox="-60 -60 120 120" style={{position: 'absolute', left: 0, top: 0}}>
                <path d={Array.from({length: 24}).map((_, i) => `${i ? 'L' : 'M'}${Math.cos((i * Math.PI) / 12) * (i % 2 ? 46 : 58)},${Math.sin((i * Math.PI) / 12) * (i % 2 ? 46 : 58)}`).join(' ') + ' Z'} fill="#FFD84A" stroke={OUT} strokeWidth={5} />
              </svg>
              <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', ...txt(30, '#E8243C'), lineHeight: 0.95}}>
                <span>50%</span>
                <span>OFF</span>
              </div>
            </div>
          ) : null}
          <div style={{position: 'absolute', left: 0, right: 0, top: 404, textAlign: 'center', ...txt(32)}}>Pressure cooker</div>
          <div style={{position: 'absolute', left: 0, right: 0, top: 446, textAlign: 'center'}}>
            <span style={{...txt(off ? 26 : 38, off ? '#8C8399' : OUT), textDecoration: off ? 'line-through' : 'none', marginRight: 12}}>₹2,400</span>
            {off ? <span style={{...txt(46, '#E8243C'), display: 'inline-block', transform: `scale(${squash(frame, offAt)[0]})`}}>₹1,200</span> : null}
          </div>
          <div
            style={{
              position: 'absolute',
              left: 40,
              top: 506,
              width: 280,
              height: 72,
              borderRadius: 36,
              background: pressed ? '#FF8A3D' : '#FFB938',
              border: `${SW}px solid ${OUT}`,
              boxShadow: pressed ? `0 3px 0 ${OUT}` : `0 9px 0 ${OUT}`,
              transform: `scale(${breathe}) translateY(${pressed ? 5 : 0}px)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              ...txt(44),
            }}
          >
            Buy now
          </div>
          {pressed && frame < pressAt + 20 ? <div style={{position: 'absolute', left: 180 - 20 - (frame - pressAt) * 6, top: 542 - 20 - (frame - pressAt) * 6, width: 40 + (frame - pressAt) * 12, height: 40 + (frame - pressAt) * 12, borderRadius: '50%', border: `6px solid #fff`, opacity: 1 - (frame - pressAt) / 20}} /> : null}
          {conf ? (
            <div style={{position: 'absolute', left: 0, top: 116, width: 360, height: 482, background: '#EFFFF4', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 30, boxSizing: 'border-box', opacity: Math.min(1, (frame - confirmAt) / 5)}}>
              <svg width={170} height={170} viewBox="-85 -85 170 170" style={{transform: `scale(${cx}, ${cy})`}}>
                <circle r={74} fill="#3BC47A" stroke={OUT} strokeWidth={8} />
                <path d="M-36,2 L-10,28 L40,-26" stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - prog(frame, confirmAt + 4, 10)} />
              </svg>
              <div style={{...txt(42, '#1E9E58'), marginTop: 18, textAlign: 'center'}}>
                Order
                <br />
                confirmed ✓
              </div>
              <div style={{...txt(28), marginTop: 18}}>Pressure cooker · ₹1,200</div>
              <div style={{...txt(28, '#6A6380'), marginTop: 10}}>Arriving soon 🚚</div>
            </div>
          ) : null}
        </div>
        <div style={{position: 'absolute', left: 160, top: 16, width: 80, height: 12, borderRadius: 6, background: '#4A4560'}} />
      </div>
    </div>
  );
};

/** Big close-up finger (cardigan sleeve, bangles) whose tip hovers over (tx, ty), pressing at `pressAt`. */
const Finger: React.FC<{tx: number; ty: number; at: number; until?: number; pressAt: number}> = ({tx, ty, at: a, until, pressAt}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const inP = ease(prog(frame, a, 14));
  const out = until !== undefined ? prog(frame, until, 8) : 0;
  if (out >= 1) return null;
  const hover = frame < pressAt ? 40 + Math.sin(frame / 3.2) * 14 : 70 * (1 - springAt(frame, pressAt, 7)) + 8 * bump(frame, pressAt + 6, 10);
  const jx = frame < pressAt ? Math.sin(frame * 1.7) * 4 : 0;
  const dx = (1 - inP + out) * 300;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <g transform={`translate(${tx + jx + dx} ${ty - hover + dx * 0.8}) rotate(-52)`}>
        <rect x={-58} y={190} width={130} height={420} rx={40} fill="#E3A93A" stroke={OUT} strokeWidth={SW} />
        <ellipse cx={6} cy={186} rx={52} ry={16} fill="#F2C14E" stroke={OUT} strokeWidth={5} />
        <ellipse cx={6} cy={170} rx={50} ry={15} fill="#E8475F" stroke={OUT} strokeWidth={5} />
        <ellipse cx={8} cy={118} rx={50} ry={56} fill="#B9774F" stroke={OUT} strokeWidth={SW} />
        <rect x={-15} y={-4} width={30} height={96} rx={15} fill="#B9774F" stroke={OUT} strokeWidth={SW} />
        <path d="M-6,8 Q0,2 6,8" stroke="#E8B8A0" strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d="M30,96 Q52,92 56,112" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d="M-30,120 Q-6,134 30,124" stroke={OUT} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.6} />
      </g>
    </svg>
  );
};

/** Shoppers walking along a lane from x0 to x1 at ground y (loops). `count` limits how many are shown. */
const Lane: React.FC<{y: number; x0: number; x1: number; n: number; start: number; end?: number; speed?: number; s?: number; count?: number; seed?: number}> = ({y, x0, x1, n, start, end = 1e9, speed = 3, s = 0.8, count, seed = 0}) => {
  const frame = useCurrentFrame();
  if (frame < start || frame > end + 10) return null;
  const len = Math.abs(x1 - x0);
  const dir = x1 > x0 ? 1 : -1;
  const fadeAll = prog(frame, start, 10) * (1 - prog(frame, end, 10));
  const show = count ?? n;
  return (
    <>
      {Array.from({length: n}).map((_, i) => {
        if (i >= show) return null;
        const d = ((frame - start) * speed + (i * len) / n + rnd(i + seed) * 20) % len;
        const x = x0 + dir * d;
        const o = Math.min(1, d / 50, (len - d) / 50) * fadeAll;
        return <Shopper key={i} x={x} y={y + Math.sin(i * 2.1) * 8} s={s} seed={i + seed} mirror={dir < 0} opacity={o} />;
      })}
    </>
  );
};

/** Round-robin target for token k spawned at frame `spawn`, among alive targets. */
const pickTarget = (k: number, spawn: number, n: number, alive: (i: number, f: number) => boolean) => {
  const list = Array.from({length: n}, (_, i) => i).filter((i) => alive(i, spawn));
  return list.length ? list[k % list.length] : -1;
};

/** Shopper tokens travelling from a gate to targets, chosen round-robin among alive targets. */
const Dispatch: React.FC<{src: Pt; targets: Pt[]; start: number; end?: number; period: number | ((f: number) => number); travel?: number; alive?: (i: number, f: number) => boolean}> = ({src, targets, start, end = 1e9, period, travel = 22, alive = () => true}) => {
  const frame = useCurrentFrame();
  if (frame < start || frame > end + travel) return null;
  const per = typeof period === 'number' ? () => period : period;
  // spawn frames accumulate with a possibly varying period
  const spawns: number[] = [];
  for (let f = start; f <= Math.min(frame, end); f += per(f)) spawns.push(f);
  const toks: React.ReactNode[] = [];
  for (let k = Math.max(0, spawns.length - 12); k < spawns.length; k++) {
    const sp = spawns[k];
    const t = (frame - sp) / travel;
    if (t < 0 || t >= 1) continue;
    const ti = pickTarget(k, sp, targets.length, alive);
    if (ti < 0) continue;
    const [tx, ty] = targets[ti];
    const e = ease(t);
    const x = src[0] + (tx - src[0]) * e;
    const y = src[1] + (ty - src[1]) * e - Math.sin(t * Math.PI) * 60;
    const col = ['#FF7B72', '#FFB938', '#7CE0A3', '#8FD3FF', '#C9B5FF', '#FF8FB8'][k % 6];
    const sc = t > 0.85 ? 1 - (t - 0.85) * 5 : 1;
    toks.push(
      <g key={k} transform={`translate(${x} ${y}) scale(${sc})`}>
        <circle r={17} fill={col} stroke={OUT} strokeWidth={4} />
        <circle cx={-5} cy={-3} r={2.6} fill={OUT} />
        <circle cx={5} cy={-3} r={2.6} fill={OUT} />
        <path d="M-5,5 Q0,9 5,5" stroke={OUT} strokeWidth={2.4} fill="none" strokeLinecap="round" />
        <text x={14} y={20} fontSize={18}>
          🛒
        </text>
      </g>,
    );
  }
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      {toks}
    </svg>
  );
};
/** Index of the target most recently picked (for pointing). */
const lastTarget = (frame: number, start: number, period: number, n: number, alive: (i: number, f: number) => boolean) => {
  if (frame < start) return -1;
  const k = Math.floor((frame - start) / period);
  return pickTarget(k, start + k * period, n, alive);
};

/** Compact rack of tiny server icons; modes: 'idle' (most fall asleep in a sweep) or 'wake' (switch on in a sweep). */
const MiniRack: React.FC<{x: number; y: number; cols: number; rows: number; cw: number; ch: number; at: number; mode: 'idle' | 'wake'; sweep: number; keep?: (i: number) => boolean; until?: number; count?: number}> = ({x, y, cols, rows, cw, ch, at: a, mode, sweep, keep = () => false, until, count}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const out = until !== undefined ? 1 - prog(frame, until, 8) : 1;
  if (out <= 0) return null;
  const items: React.ReactNode[] = [];
  const n = Math.min(count ?? 1e9, cols * rows);
  for (let i = 0; i < n; i++) {
    const c = i % cols;
    const r = Math.floor(i / cols);
    const pop = a + i * 0.3;
    if (frame < pop) continue;
    const [sx] = squash(frame, pop);
    const sweepAt = sweep + (mode === 'idle' ? (cols - 1 - c) * 1.2 + r : c * 1.0 + r * 0.6);
    let state: 'on' | 'idle' | 'off' = 'on';
    if (mode === 'idle') state = !keep(i) && frame >= sweepAt ? 'idle' : 'on';
    else state = frame >= sweepAt ? 'on' : 'off';
    const px = x + c * cw + cw / 2;
    const py = y + r * ch + ch / 2;
    const top = state === 'on' ? (keep(i) && mode === 'idle' ? '#3BC47A' : '#5B6CFF') : state === 'idle' ? '#8C8399' : '#4A4560';
    const body = state === 'off' ? '#6C6585' : state === 'idle' ? '#C9C3D3' : '#EEF2FA';
    const flash = mode === 'wake' ? bump(frame, sweepAt, 10) : 0;
    const bob = state === 'on' ? Math.sin(frame / 6 + i) * 1.5 : 0;
    items.push(
      <g key={i} transform={`translate(${px} ${py + bob}) scale(${sx * (1 + 0.25 * flash)})`}>
        <rect x={-15} y={-24} width={30} height={48} rx={7} fill={body} stroke={OUT} strokeWidth={3.5} />
        <rect x={-15} y={-24} width={30} height={12} rx={6} fill={top} stroke={OUT} strokeWidth={3} />
        {state === 'on' ? (
          <>
            <circle cx={-6} cy={0} r={2.6} fill={OUT} />
            <circle cx={6} cy={0} r={2.6} fill={OUT} />
            <path d="M-5,7 Q0,11 5,7" stroke={OUT} strokeWidth={2.2} fill="none" />
            <circle cx={0} cy={16} r={3} fill={(Math.floor(frame / 5) + i) % 3 ? '#3BE07A' : '#1E7A45'} />
          </>
        ) : (
          <path d="M-9,1 Q-6,4 -3,1 M3,1 Q6,4 9,1" stroke={OUT} strokeWidth={2.2} fill="none" />
        )}
        {state === 'idle' && i % 7 === 0 ? (
          <text x={10 + ((frame + i * 5) % 40) * 0.6} y={-26 - ((frame + i * 5) % 40) * 0.8} fontFamily={HEAD} fontWeight={700} fontSize={20} fill="#C9B5FF" stroke={OUT} strokeWidth={3} paintOrder="stroke" opacity={Math.sin((((frame + i * 5) % 40) / 40) * Math.PI)}>
            z
          </text>
        ) : null}
      </g>,
    );
  }
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: out}}>
      {items}
    </svg>
  );
};

/** Thermometer + red glow to mark a sick server at (x, y). */
const SickMark: React.FC<{x: number; y: number; at: number}> = ({x, y, at: a}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a);
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <circle cx={x} cy={y} r={120 + 10 * Math.sin(frame / 4)} fill="#FF4B5C" opacity={0.18} />
      <g transform={`translate(${x + 70} ${y - 60}) scale(${sx} ${sy}) rotate(${20 + Math.sin(frame / 5) * 8})`}>
        <rect x={-10} y={-60} width={20} height={80} rx={10} fill="#fff" stroke={OUT} strokeWidth={4} />
        <rect x={-4} y={-30 - 20 * Math.abs(Math.sin(frame / 8))} width={8} height={50 + 20 * Math.abs(Math.sin(frame / 8))} fill="#FF4B5C" />
        <circle cx={0} cy={24} r={16} fill="#FF4B5C" stroke={OUT} strokeWidth={4} />
      </g>
    </svg>
  );
};

/** Red-white barrier tape across (x, y). */
const Barrier: React.FC<{x: number; y: number; at: number; w?: number}> = ({x, y, at: a, w = 220}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a);
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y - 26, width: w, height: 52, transform: `scale(${sx}, ${sy}) rotate(-12deg)`, border: `5px solid ${OUT}`, borderRadius: 10, backgroundImage: 'repeating-linear-gradient(45deg, #FF4B5C 0 22px, #fff 22px 44px)', boxShadow: `0 6px 0 ${OUT}`}} />
  );
};

const Arch: React.FC<{at: number; x0: number; x1: number; top: number; bottom: number}> = ({at: a, x0, x1, top, bottom}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a);
  return (
    <div style={{position: 'absolute', left: x0, top, width: x1 - x0, height: bottom - top, transform: `scale(${sx}, ${sy})`, transformOrigin: '50% 100%'}}>
      <svg width={x1 - x0} height={bottom - top} style={{overflow: 'visible'}}>
        <rect x={0} y={40} width={44} height={bottom - top - 40} rx={10} fill="#F4F1FA" stroke={OUT} strokeWidth={SW} />
        <rect x={x1 - x0 - 44} y={40} width={44} height={bottom - top - 40} rx={10} fill="#F4F1FA" stroke={OUT} strokeWidth={SW} />
        <rect x={-20} y={0} width={x1 - x0 + 40} height={64} rx={18} fill="#3D7BFF" stroke={OUT} strokeWidth={SW} />
        <text x={(x1 - x0) / 2} y={44} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={36} fill="#fff">
          LOAD BALANCER
        </text>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <circle key={i} cx={20 + i * ((x1 - x0 - 40) / 5)} cy={70} r={7} fill={(Math.floor(frame / 6) + i) % 2 ? '#FFD84A' : '#FF8A3D'} stroke={OUT} strokeWidth={3} />
        ))}
      </svg>
    </div>
  );
};

// ------------------------------------------------------------------ 1. Hook
const CROWD_C = 540;
const CROWD_Y = 900;
const PHONES: {x: number; y: number; i: number}[] = (() => {
  const out: {x: number; y: number; i: number}[] = [];
  let i = 0;
  for (let r = -6; r <= 6; r++) for (let c = -5; c <= 5; c++) out.push({x: CROWD_C + c * 120 + (r % 2 ? 30 : 0), y: CROWD_Y + r * 180, i: i++});
  return out;
})();

const PhoneCrowd: React.FC<{at: number; pressAt: number}> = ({at: a, pressAt}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const z = ease(prog(frame, a, 28));
  const sc = 3.6 - 2.6 * z;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: prog(frame, a, 8)}}>
      <g transform={`translate(${CROWD_C} ${CROWD_Y}) scale(${sc}) translate(${-CROWD_C} ${-CROWD_Y})`}>
        {PHONES.map((p) => {
          const first = pressAt + Math.floor(rnd(p.i) * 7);
          const perd = 34 + Math.floor(rnd(p.i + 9) * 26);
          const local = frame - first;
          const pressing = local >= 0 && local % perd < 7;
          const rip = local >= 0 ? (local % perd) / 18 : -1;
          const bob = Math.sin(frame / 7 + p.i) * 3;
          return (
            <g key={p.i} transform={`translate(${p.x} ${p.y + bob}) rotate(${(rnd(p.i + 3) - 0.5) * 14})`}>
              <rect x={-44} y={-74} width={88} height={148} rx={16} fill={OUT} />
              <rect x={-37} y={-62} width={74} height={124} rx={8} fill="#FFF8EE" />
              <rect x={-37} y={-62} width={74} height={20} rx={8} fill="#FF7A2F" />
              <rect x={-37} y={-44} width={74} height={9} fill="#E8243C" />
              <ellipse cx={0} cy={-8} rx={20} ry={16} fill="#D7DDEA" stroke={OUT} strokeWidth={3} />
              <rect x={-26} y={24} width={52} height={24} rx={12} fill={pressing ? '#FF8A3D' : '#FFB938'} stroke={OUT} strokeWidth={3} transform={pressing ? 'translate(0 2) scale(0.92)' : undefined} />
              <text x={0} y={42} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={15} fill={OUT}>
                Buy
              </text>
              {rip >= 0 && rip < 1 ? <circle cx={0} cy={36} r={10 + rip * 40} fill="none" stroke="#FFD84A" strokeWidth={5} opacity={1 - rip} /> : null}
            </g>
          );
        })}
      </g>
    </svg>
  );
};

const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const raat = at('रात');
  const twelve = at('बारह');
  const mega = at('mega');
  const mummy = at('Mummy');
  const cart = at('cart');
  const cooker = at('pressure');
  const half = at('आधे');
  const hover = at('और');
  const same = at('second');
  const lakh = at('लाखों');
  const buy = at('Buy');
  const crash = at('App');
  const after = at('ख़त्म');
  const extra = at('extra');
  const zoom = lakh;
  const zp = ease(prog(frame, zoom, 26));
  const kitchenOn = frame < zoom + 26;
  // phone card flies into the crowd centre
  const cardS = 1 - 0.77 * zp;
  const cardX = 540 + (CROWD_C - 46 - 540) * zp;
  const cardY = 600 + (CROWD_Y - 76 - 600) * zp;
  const mood = frame >= buy ? 'excited' : frame >= hover ? 'anxious' : frame >= mega ? 'excited' : 'smile';
  return (
    <Segment n={1}>
      {kitchenOn ? (
        <>
          <Mummy x={270} y={1790} s={1.1} enter={2} phone specs={frame >= cart} mood={mood} tap={frame >= hover ? 0.4 + 0.3 * Math.sin(frame / 3) : 0} opacity={1 - zp} />
          <Pill at={raat} until={twelve} x={800} y={610} bg={LILAC} size={52} rot={-3}>
            11:59 PM 🌙
          </Pill>
          <Pill at={twelve + 2} until={cart - 4} x={800} y={610} bg={YELLOW} size={56} rot={3}>
            12:00 AM 🕛
          </Pill>
          <Sparkles at={twelve + 2} x={800} y={460} r={150} n={9} />
          <MegaBanner at={mega} until={hover - 4} x={360} y={450} s={0.85} />
          <Sparkles at={mega + 4} x={360} y={450} r={230} n={10} />
          <Bubble at={mummy + 4} until={hover - 2} x={70} y={930} tail={0.4} size={46}>
            Cart ready! 🛒
          </Bubble>
          <Bubble at={hover + 2} until={zoom} x={70} y={930} tail={0.4} size={46} kind="thought">
            Buy… now? 😬
          </Bubble>
          <Pill at={same} until={zoom} x={340} y={320} bg="#fff" size={46} rot={-2}>
            Same second ⏱️
          </Pill>
          <ShopPhone
            x={cardX}
            y={cardY}
            s={cardS}
            at={cart}
            cookerAt={cooker}
            offAt={half}
            style={{opacity: 1 - prog(frame, zoom + 22, 6), transformOrigin: '0 0'}}
          />
          <Finger tx={800} ty={1120} at={hover} until={zoom} pressAt={1e9} />
        </>
      ) : null}
      <PhoneCrowd at={zoom} pressAt={buy} />
      {frame >= crash - 4 ? <AbsoluteFill style={{background: '#1B1236', opacity: 0.55 * prog(frame, crash - 4, 10)}} /> : null}
      <Pill at={at('लोग')} until={crash - 4} y={300} bg={YELLOW} size={56} rot={-2}>
        Lakhs press Buy at once 👆
      </Pill>
      <Card at={buy + 2} until={crash - 4} x={240} y={1160} w={600} bg="#fff" style={{padding: '12px 20px', textAlign: 'center'}}>
        <div style={txt(70, '#E8243C')}>{inr(Math.round(100000 + 900000 * ease(prog(frame, buy + 4, 36))))}+</div>
        <div style={txt(36)}>taps on Buy 👆</div>
      </Card>
      <Flow
        from={[
          [200, 760],
          [420, 700],
          [660, 700],
          [880, 760],
          [540, 640],
        ]}
        to={[[540, 1040]]}
        start={crash}
        per={4}
        period={22}
        color={YELLOW}
        r={12}
      />
      <ServerBot x={540} y={1290} w={210} enter={crash} mood={frame >= crash + 20 ? 'sweat' : 'shocked'} wobble={2.5} load={0.9 + 0.08 * Math.sin(frame / 3)} />
      <Title
        y={320}
        size={80}
        lines={[
          {text: 'Why doesn’t the', at: crash},
          {text: 'app crash? 🤔', at: crash + 6, color: YELLOW},
        ]}
      />
      <Card at={after} x={110} y={560} w={860} bg={LILAC} style={{padding: '16px 24px', textAlign: 'center'}}>
        <div style={txt(46)}>
          …and after the sale, where
          <br />
          do the extra servers go? 🤷
        </div>
      </Card>
      <ServerBot x={230} y={1290} w={140} enter={extra} mood="sleepy" seed={2} />
      <ServerBot x={850} y={1290} w={140} enter={extra + 5} mood="sleepy" seed={4} />
      <Bubble at={extra + 10} x={150} y={930} tail={0.5} size={56} kind="thought">
        ?
      </Bubble>
      <Bubble at={extra + 14} x={780} y={930} tail={0.5} size={56} kind="thought">
        ?
      </Bubble>
    </Segment>
  );
};

// ------------------------------------------------------------------ 2. Fixed servers
const A_X = [220, 380, 540, 700, 860];
const A_ROWS = [545, 760];

const MummyFrame: React.FC<{at: number; until: number; x: number; y: number}> = ({at: a, until, x, y}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a, until);
  if (sx <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: 240, height: 290, transform: `scale(${sx}, ${sy}) rotate(${-4 + Math.sin(frame / 15) * 1.5}deg)`}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 240, height: 240, borderRadius: '50%', overflow: 'hidden', border: `${SW}px solid ${OUT}`, background: '#FFE7A8', boxSizing: 'border-box', boxShadow: `0 10px 0 ${OUT}`}}>
        <Mummy x={118} y={470} s={0.75} mood="smile" />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 216, textAlign: 'center'}}>
        <span style={{display: 'inline-block', background: '#FF8FB8', border: `5px solid ${OUT}`, borderRadius: 999, padding: '4px 20px', ...txt(34)}}>Mummy 💗</span>
      </div>
    </div>
  );
};

const FixedServers: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(2);
  const arjun = at('Arjun', 2);
  const cloud = at('cloud', 2);
  const shop = at('shopping', 2);
  const only = at('सिर्फ़', 2);
  const ten = at('दस', 2);
  const normal = at('आम', 2);
  const sale = at('sale', 2);
  const sit = at('बैठ', 2);
  const year = at('पूरे', 2);
  const hundred = at('सौ', 2);
  const ninety = at('नब्बे', 2);
  const bill = at('bill', 2);
  const panelAOut = year - 4;
  const load = frame < sale ? 0.25 + 0.05 * Math.sin(frame / 7) : Math.min(1, 0.3 + 0.7 * prog(frame, sale, sit - sale));
  const amood: SMood = frame >= sit ? 'dead' : frame >= sale + 8 ? 'sweat' : 'happy';
  const amood2 = frame >= sit ? 'nervous' : frame >= year ? 'focused' : 'calm';
  const keep = (i: number) => i % 20 < 2;
  return (
    <Segment n={2}>
      <MummyFrame at={a + 2} until={only - 6} x={80} y={980} />
      <Pill at={at('बेटा')} until={only - 6} x={480} y={1150} bg="#fff" size={40} rot={3}>
        her son →
      </Pill>
      <Pill at={shop} until={only - 4} y={420} bg={ORANGE} size={46} rot={-2}>
        the shopping app 🛍️
      </Pill>
      <Pill at={cloud} until={only - 4} x={560} y={1010} bg={SKYB} size={44} rot={-2}>
        Arjun · cloud engineer ☁️
      </Pill>
      {/* Panel A: 10 servers */}
      <Pill at={only} until={panelAOut} y={300} bg={YELLOW} size={46} rot={-1}>
        Only 10 servers
      </Pill>
      {A_ROWS.flatMap((yy, r) =>
        A_X.map((xx, c) => {
          const i = r * 5 + c;
          return <ServerBot key={i} x={xx} y={yy} w={110} enter={ten + i * 2} until={panelAOut} mood={amood} seed={i} load={Math.min(1, load + 0.04 * Math.sin(frame / 5 + i))} smoke={frame >= sit} sit={springAt(frame, sit + (i % 4), 10)} wobble={frame >= sale + 8 && frame < sit ? 1.5 : 0} />;
        }),
      )}
      <Flow
        from={[
          [70, 420],
          [70, 640],
          [1010, 420],
          [1010, 640],
        ]}
        to={A_ROWS.flatMap((yy) => A_X.map((xx) => [xx, yy - 120] as Pt))}
        start={normal}
        end={sit + 10}
        per={frame >= sale ? 5 : 1}
        period={frame >= sale ? 20 : 40}
        color={YELLOW}
        r={10}
      />
      {frame >= sit && frame < panelAOut ? <AbsoluteFill style={{background: '#FF4B5C', opacity: 0.25 * bump(frame, sit, 16)}} /> : null}
      <Pill at={normal} until={sale - 2} y={860} bg={MINT} size={52} rot={-2}>
        Normal day ✓
      </Pill>
      <Pill at={sale} until={sit - 2} y={860} bg="#FFB938" size={52} rot={2}>
        Sale night… 😰
      </Pill>
      <Pill at={sit} until={panelAOut} y={860} bg={CORAL} size={56} rot={-2}>
        Sale night: crash 💥
      </Pill>
      {/* Panel B: 100 servers */}
      <Pill at={year + 2} y={300} bg={YELLOW} size={46} rot={-1}>
        100 servers, all year
      </Pill>
      <MiniRack x={110} y={380} cols={20} rows={5} cw={43} ch={80} at={hundred} mode="idle" sweep={ninety} keep={keep} />
      <Pill at={ninety + 10} y={860} bg={LILAC} size={46} rot={2}>
        10 busy · 90 idle 😴
      </Pill>
      <Card at={bill} x={90} y={990} w={540} bg="#fff" style={{padding: '14px 22px'}}>
        <div style={txt(38)}>Cloud bill 🧾</div>
        <div style={{...txt(64, '#E8243C'), marginTop: 4}}>₹{inr(Math.round(240000 + (frame - bill) * 14000))}</div>
      </Card>
      <Pill at={bill + 14} x={760} y={1010} bg="#FF4B5C" color="#fff" size={40} rot={-8}>
        ₹₹₹ wasted
      </Pill>
      {frame >= bill + 6
        ? Array.from({length: 6}).map((_, i) => {
            const t = ((frame - bill - 6 + i * 7) % 42) / 42;
            return (
              <div key={i} style={{position: 'absolute', left: 520 + i * 14 + t * 60, top: 1080 - t * 160 + t * t * 260, width: 50, height: 50, borderRadius: '50%', background: YELLOW, border: `4px solid ${OUT}`, ...txt(30), textAlign: 'center', lineHeight: '42px', opacity: 1 - t, transform: `rotate(${t * 300}deg)`}}>
                ₹
              </div>
            );
          })
        : null}
      <Arjun x={830} y={1770} s={0.95} enter={a + 6} laptop typing={frame < sale || frame >= year} mood={frame >= bill ? 'nervous' : amood2} talk={[[arjun + 4, arjun + 16]]} />
    </Segment>
  );
};

// ------------------------------------------------------------------ 3. Load balancer
const S3X = [190, 385, 695, 890];
const S3Y = 1235;
const S3W = 150;

const LoadBalancer: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(3);
  const lb = at('load', 3);
  const door = at('दरवाज़े');
  const guard = at('guard');
  const cust = at('customer', 3);
  const first = at('पहले', 3);
  const send = at('भेजता');
  const free = at('free');
  const sick = at('बीमार');
  const health = at('health');
  const traffic = at('traffic');
  const stopAt = at('बंद');
  const SICK = 2;
  const disp = at('वो', 3);
  const period = 9;
  const alive = (i: number, f: number) => !(i === SICK && f >= health);
  const tops: Pt[] = S3X.map((x) => [x, S3Y - S3W * 1.4 + 20]);
  const lt = lastTarget(frame, disp, period, 4, alive);
  const hand: Pt = [577, 713];
  const point = lt >= 0 ? (Math.atan2(tops[lt][1] - hand[1], tops[lt][0] - hand[0]) * 180) / Math.PI : 70;
  const whistle = Math.max(bump(frame, guard, 22), bump(frame, send, 18), bump(frame, traffic, 18));
  return (
    <Segment n={3}>
      <Pill at={a + 3} until={lb - 3} y={300} bg="#fff" size={56} rot={-2}>
        Inside AWS ☁️
      </Pill>
      <Pill at={lb} y={285} bg={YELLOW} size={52} rot={-2}>
        Part 1 · Load Balancer
      </Pill>
      <ZonePlatform x={80} y={S3Y} w={420} label="Availability Zone A" enter={a + 4} />
      <ZonePlatform x={580} y={S3Y} w={420} label="Availability Zone B" enter={a + 8} />
      {S3X.map((x, i) => {
        const isSick = i === SICK && frame >= sick;
        const l = frame < disp ? 0.15 : 0.42 + 0.07 * Math.sin(frame / 9 + i * 1.7);
        return <ServerBot key={i} x={x} y={S3Y + 10} w={S3W} enter={a + 6 + i * 3} seed={i} color={isSick ? '#FF5D73' : i < 2 ? '#5B6CFF' : '#2DB3A6'} mood={isSick ? 'sweat' : 'happy'} load={isSick && frame >= health ? 0.05 : l} wobble={isSick ? 1.2 : 0} />;
      })}
      {S3X.map((x, i) => (
        <Pill key={i} at={a + 14 + i * 3} x={x} y={S3Y - S3W * 1.4 - 62} bg="#fff" size={28} rot={0}>
          EC2
        </Pill>
      ))}
      <Arch at={door} x0={300} x1={780} top={500} bottom={890} />
      <Guard x={540} y={890} s={0.85} enter={lb} point={point} whistle={whistle} stop={i3stop(frame, traffic)} mood={frame >= health ? 'stern' : 'happy'} />
      <Lane y={890} x0={-60} x1={310} n={5} start={cust} s={0.85} speed={2.6} />
      <Lane y={890} x0={1140} x1={770} n={5} start={cust + 6} s={0.85} speed={2.6} seed={3} />
      <Dispatch src={[540, 780]} targets={tops} start={disp} period={period} alive={alive} />
      <Pill at={first} until={free - 2} y={398} bg="#fff" size={42} rot={-1}>
        Every shopper → guard first
      </Pill>
      <Pill at={free} until={sick - 2} y={398} bg={MINT} size={46} rot={1}>
        → to a free server ✓
      </Pill>
      <SickMark x={S3X[SICK]} y={S3Y - 110} at={sick} />
      <Pill at={sick + 4} until={health - 2} y={398} bg={CORAL} size={46} rot={-1}>
        Server sick 🤒
      </Pill>
      <Pill at={health} y={398} bg={CORAL} size={50} rot={-1}>
        health check ✗
      </Pill>
      <Barrier x={S3X[SICK]} y={S3Y - 110} at={traffic} w={230} />
      <Pill at={traffic + 6} x={S3X[SICK]} y={S3Y - 330} bg="#fff" size={36} rot={3}>
        no traffic ⛔
      </Pill>
      <Sparkles at={stopAt} x={540} y={640} r={130} n={7} />
    </Segment>
  );
};
const i3stop = (frame: number, traffic: number) => springAt(frame, traffic, 9);

// ------------------------------------------------------------------ 4 + 5. Auto Scaling group (shared layout)
const G_COLS = [160, 260, 360, 460, 620, 720, 820, 920];
const G_ROWS = [1262, 1132, 1002];
const G_W = 84;
const G_TOP = (r: number) => G_ROWS[r] - G_W * 1.4 + 16;
const GRID: {x: number; y: number; r: number; c: number}[] = G_ROWS.flatMap((y, r) => G_COLS.map((x, c) => ({x, y, r, c})));

const ControlPanel: React.FC<{at: number; lines: {t: string; at: number}[]; until?: number}> = ({at: a, lines, until}) => {
  const frame = useCurrentFrame();
  return (
    <Card at={a} until={until} x={80} y={285} w={570} bg="#2B2D6B" style={{padding: '14px 24px 18px', height: 270}}>
      <div style={txt(36, YELLOW)}>⚙️ Scaling rules</div>
      {lines.map((l, i) => {
        if (frame < l.at) return null;
        const n = Math.min(l.t.length, Math.floor((frame - l.at) / 1.3) + 1);
        const typing = n < l.t.length;
        return (
          <div key={i} style={{...txt(46, '#fff'), marginTop: 10, whiteSpace: 'nowrap'}}>
            <span style={{color: MINT}}>›</span> {l.t.slice(0, n)}
            {typing || (i === lines.length - 1 && Math.floor(frame / 8) % 2) ? <span style={{display: 'inline-block', width: 4, height: 44, background: YELLOW, marginLeft: 4, verticalAlign: 'middle'}} /> : null}
          </div>
        );
      })}
    </Card>
  );
};

const CountTag: React.FC<{at: number; until?: number; x: number; y: number; n: number; bump0?: number}> = ({at: a, until, x, y, n, bump0 = -100}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a, until);
  if (sx <= 0.01) return null;
  const b = bump(frame, bump0, 14);
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translateX(-50%) scale(${sx * (1 + 0.2 * b)}, ${sy * (1 + 0.2 * b)}) rotate(2deg)`, background: '#fff', border: `5px solid ${OUT}`, borderRadius: 999, padding: '4px 20px', boxShadow: `0 6px 0 ${OUT}`, ...txt(34), whiteSpace: 'nowrap'}}>
      EC2 × {n}
    </div>
  );
};

const AutoScaling: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(4);
  const asg = at('Auto', 4);
  const arjun = at('Arjun', 4);
  const rules = at('rules');
  const min = at('कम', 4);
  const max = at('ज़्यादा');
  const cpu = at('CPU', 4);
  const sale = at('Sale', 4);
  const climb = at('चढ़ा');
  const mins = at('minutes');
  const w1 = at('EC2') - 10;
  const w2 = at('EC2') + 19;
  const lb = at('Load', 4);
  const cust = at('customers');
  const popAt = (r: number, c: number) => (r === 0 ? a + 2 + c * 2 : r === 1 ? w1 + c * 2 : w2 + c * 2);
  const alive = (i: number, f: number) => f >= popAt(GRID[i].r, GRID[i].c) + 6 && (GRID[i].r === 0 || f >= lb);
  // load model
  const rise = prog(frame, climb - 10, 30);
  const relief1 = prog(frame, w1 + 6, 20);
  const relief2 = prog(frame, w2 + 6, 20);
  const base = 0.35 + 0.55 * rise - 0.2 * relief1 - 0.18 * relief2 - (frame >= lb ? 0.0 : 0);
  const gauge = Math.max(0.2, base + (frame < climb - 10 ? 0 : 0.04 * Math.sin(frame / 6)));
  const period = (f: number) => (f >= sale ? 4 : 10);
  const n = frame >= w2 + 8 ? 40 : frame >= w1 + 8 ? 20 : 10;
  return (
    <Segment n={4}>
      <Pill at={a + 3} until={rules - 4} y={300} bg={YELLOW} size={58} rot={-2}>
        Part 2 · Auto Scaling group
      </Pill>
      <ZonePlatform x={100} y={G_ROWS[0]} w={420} label="Availability Zone A" size={26} />
      <ZonePlatform x={560} y={G_ROWS[0]} w={420} label="Availability Zone B" size={26} />
      {GRID.map((g, i) => {
        const p = popAt(g.r, g.c);
        const hot = gauge > 0.75 && frame < w2 + 20;
        return <ServerBot key={i} x={g.x} y={g.y + 10} w={G_W} enter={p} seed={i} color={g.r === 0 ? '#5B6CFF' : '#2DB3A6'} mood={hot ? 'sweat' : 'happy'} load={Math.min(1, gauge + 0.05 * Math.sin(frame / 7 + i))} />;
      })}
      <AsgBox x={88} y={850} w={904} h={500} at={asg} />
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {GRID.filter((g) => g.r > 0).map((g, i) => {
          const p = popAt(g.r, g.c);
          if (frame < asg + 14 + i || frame >= p + 4) return null;
          return <rect key={i} x={g.x - 34} y={G_TOP(g.r) + 6} width={68} height={96} rx={14} fill="rgba(255,255,255,0.25)" stroke="#fff" strokeWidth={4} strokeDasharray="10 8" strokeDashoffset={-frame} opacity={prog(frame, asg + 14 + i, 8)} />;
        })}
      </svg>
      <CountTag at={asg + 10} x={860} y={826} n={n} bump0={n === 20 ? w1 + 8 : n === 40 ? w2 + 8 : -100} />
      <Guard x={540} y={830} s={0.6} enter={a + 4} point={60 + 50 * Math.sin(frame / 6)} whistle={bump(frame, lb, 22)} sign={false} />
      <Lane y={800} x0={-60} x1={430} n={frame >= sale ? 7 : 4} start={a + 6} s={0.6} speed={frame >= sale ? 4 : 2.4} />
      <Dispatch src={[540, 740]} targets={GRID.map((g) => [g.x, G_TOP(g.r) + 20] as Pt)} start={a + 10} period={period} alive={alive} travel={20} />
      <ControlPanel
        at={rules}
        lines={[
          {t: 'min 10 servers', at: min},
          {t: 'max 200 servers', at: max},
          {t: 'CPU > 60% → add', at: cpu},
        ]}
      />
      <CpuGauge x={672} y={285} at={cpu - 6} value={gauge} />
      <Pill at={sale} until={w2 + 30} x={830} y={575} bg="#E8243C" color="#fff" size={34} rot={6}>
        12:00 · SALE! 🛍️
      </Pill>
      {frame < w1 + 4 ? <Stopwatch at={mins} x={540} y={900} size={130} /> : null}
      <Pill at={w1} until={w1 + 60} x={300} y={960} bg={MINT} size={54} rot={-4}>
        +10
      </Pill>
      <Pill at={w2} until={w2 + 60} x={780} y={960} bg={MINT} size={54} rot={4}>
        +20
      </Pill>
      <Sparkles at={w1 + 4} x={310} y={1080} r={160} n={8} />
      <Sparkles at={w2 + 4} x={770} y={950} r={160} n={8} />
      <Pill at={cust} x={760} y={680} bg="#fff" size={30} rot={-2}>
        sends to new ones too ✓
      </Pill>
      <Arjun x={175} y={1840} s={0.72} enter={arjun} laptop typing={frame < cpu + 40} mood={frame >= climb && frame < w2 + 10 ? 'nervous' : frame >= w2 + 10 ? 'relieved' : 'focused'} />
    </Segment>
  );
};

// ------------------------------------------------------------------ 5. Scheduled + scale in + order confirmed
const HoursChart: React.FC<{at: number}> = ({at: a}) => {
  const frame = useCurrentFrame();
  const H = [1, 1, 1, 1, 1, 1, 10, 10, 9, 7, 4, 2, 1, 1, 1, 1];
  return (
    <Card at={a} x={120} y={880} w={840} bg="#fff" style={{padding: '14px 26px 16px'}}>
      <div style={txt(40)}>Bill 🧾 only for hours used ✓</div>
      <svg width={780} height={190} style={{display: 'block', marginTop: 6}}>
        <line x1={0} y1={170} x2={780} y2={170} stroke={OUT} strokeWidth={5} />
        {H.map((h, i) => {
          const g = prog(frame, a + 6 + i * 1.5, 10);
          const hh = h * 15 * g;
          const big = h > 3;
          return <rect key={i} x={10 + i * 48} y={170 - hh} width={34} height={hh} rx={6} fill={big ? '#FF8A3D' : MINT} stroke={OUT} strokeWidth={3.5} />;
        })}
        <text x={640} y={70} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={26} fill="#E8243C" opacity={prog(frame, a + 20, 8)}>
          ← sale hours
        </text>
      </svg>
    </Card>
  );
};

const ReadyMorning: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(5);
  const time = at('time');
  const arjun = at('Arjun', 5);
  const sched = at('scheduled');
  const half = at('साढ़े');
  const hundred = at('सौ', 5);
  const ready = at('तैयार', 5);
  const morning = at('सुबह');
  const fewer = at('घटी');
  const down = at('नीचे');
  const scaling = at('Scaling', 5);
  const remove = at('हटा');
  const bill = at('Bill');
  const mummy = at('Mummy', 5);
  const cooker = at('pressure', 5);
  const order = at('Order');
  const inWar = frame < morning;
  const inCloud = frame >= morning - 2 && frame < mummy + 2;
  const inKitchen = frame >= mummy - 2;
  const gauge = 0.62 - 0.42 * ease(prog(frame, down - 6, 22)) + 0.18 * prog(frame, remove + 18, 16) + 0.03 * Math.sin(frame / 6);
  const leaveAt = (r: number, c: number) => remove - 8 + (r === 2 ? 0 : 16) + c * 2.5;
  const alive = (i: number, f: number) => GRID[i].r === 0 || f < leaveAt(GRID[i].r, GRID[i].c) - 10;
  return (
    <Segment n={5}>
      {inWar ? (
        <>
          <Card at={a + 2} until={sched - 4} x={250} y={330} w={580} bg="#fff" style={{padding: '18px 24px', textAlign: 'center'}}>
            <div style={txt(44)}>📅 Sale time is known</div>
            <div style={{...txt(64, '#E8243C'), marginTop: 8}}>12:00 AM</div>
          </Card>
          <Pill at={time + 4} until={sched - 4} y={640} bg={YELLOW} size={44} rot={-2}>
            plan ahead 💡
          </Pill>
          <Pill at={sched} y={300} bg={YELLOW} size={54} rot={-2}>
            Scheduled scaling ⏰
          </Pill>
          {frame >= sched ? <Clock3 x={200} y={530} r={80} minutes={23 * 60 + 30 * prog(frame, half - 20, 20)} pulse={bump(frame, half, 18) + (1 - springAt(frame, sched, 9))} /> : null}
          <Pill at={half} x={200} y={630} bg="#fff" size={40} rot={3}>
            11:30 PM
          </Pill>
          <MiniRack x={330} y={400} cols={17} rows={6} cw={37} ch={63} at={sched + 6} mode="wake" sweep={hundred} count={100} />
          <Pill at={ready} y={860} bg={MINT} size={50} rot={-2}>
            100 ready before 12 ✓
          </Pill>
          <Arjun x={830} y={1770} s={0.95} enter={a + 4} laptop={frame < half} typing={frame < half} mug={frame >= half} mood={frame >= ready ? 'relieved' : 'calm'} talk={[[arjun + 2, arjun + 14]]} />
        </>
      ) : null}
      {inCloud ? (
        <>
          <ZonePlatform x={100} y={G_ROWS[0]} w={420} label="Availability Zone A" size={26} />
          <ZonePlatform x={560} y={G_ROWS[0]} w={420} label="Availability Zone B" size={26} />
          {GRID.map((g, i) => {
            const lv = g.r === 0 ? 1e9 : leaveAt(g.r, g.c);
            return (
              <React.Fragment key={i}>
                <ServerBot x={g.x} y={g.y + 10} w={G_W} until={lv} seed={i} color={g.r === 0 ? '#5B6CFF' : '#2DB3A6'} mood={frame >= down && g.r > 0 ? 'sleepy' : 'happy'} load={Math.min(1, gauge + 0.05 * Math.sin(frame / 7 + i))} wobble={frame >= scaling && frame < lv && g.r > 0 ? 2 : 0} />
                {g.r > 0 && frame >= scaling && frame < lv ? <div style={{position: 'absolute', left: g.x - 6, top: G_TOP(g.r) - 52 + Math.sin(frame / 3 + i) * 4, fontSize: 38, transform: `rotate(${Math.sin(frame / 2.5 + i) * 20}deg)`}}>👋</div> : null}
                {g.r > 0 && (g.c + g.r) % 3 === 0 ? <Poof at={lv} x={g.x} y={g.y - 60} /> : null}
              </React.Fragment>
            );
          })}
          <AsgBox x={88} y={850} w={904} h={500} at={morning - 30} />
          <CountTag at={morning - 20} x={860} y={826} n={frame >= remove + 14 ? 10 : 40} bump0={remove + 14} />
          <Guard x={540} y={830} s={0.6} point={60 + 50 * Math.sin(frame / 8)} sign={false} />
          <Lane y={800} x0={-60} x1={430} n={6} count={frame >= fewer ? 2 : 6} start={morning - 30} s={0.6} speed={2} />
          <Dispatch src={[540, 740]} targets={GRID.map((g) => [g.x, G_TOP(g.r) + 20] as Pt)} start={morning - 40} period={(f) => (f >= fewer ? 16 : 7)} alive={alive} travel={20} />
          <CpuGauge x={80} y={285} at={morning + 4} value={gauge} />
          <Pill at={morning} x={570} y={300} bg="#FFE7A8" size={48} rot={-2}>
            Morning ☀️
          </Pill>
          <Pill at={fewer} x={570} y={400} bg="#fff" size={42} rot={2}>
            crowd ⬇️ CPU ⬇️
          </Pill>
          <Pill at={remove} x={570} y={500} bg={SKYB} size={50} rot={-2}>
            Scale in ⬇️
          </Pill>
          <HoursChart at={bill} />
        </>
      ) : null}
      {inKitchen ? (
        <>
          <Mummy x={270} y={1790} s={1.1} enter={mummy} phone specs mood={frame >= order ? 'delighted' : 'excited'} tap={frame >= order ? 0 : 0.3} cheer={0} />
          <ShopPhone x={560} y={290} s={0.95} at={mummy + 4} cookerAt={-100} offAt={-100} pressAt={-100} confirmAt={order} />
          <Bubble at={cooker} until={order - 2} x={70} y={930} tail={0.4} size={46}>
            My cooker? 🤞
          </Bubble>
          <Bubble at={order + 8} x={70} y={930} tail={0.4} size={58}>
            Yay! 🎉
          </Bubble>
          <Confetti at={order + 4} n={40} />
          <Sparkles at={order + 6} x={750} y={640} r={240} n={10} />
        </>
      ) : null}
    </Segment>
  );
};

// ------------------------------------------------------------------ 6. Takeaway
const T_COLS = [245, 540, 835];
const T_FLOOR = 985;

const Takeaway: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(6);
  const exam = at('exam');
  const app = at('Application');
  const asg = at('Auto', 6);
  const servers = at('servers', 6);
  const az = at('Availability');
  const busy = at('बढ़े');
  const out = at('out', 6);
  const quiet = at('घटे');
  const zone = at('zone', 6);
  const run = at('चलता');
  const inAt = quiet + 18;
  const zoneDown = zone + 6;
  const ALB: Pt = [540, 560];
  const tops: Pt[] = [];
  const aliveCols = (c: number) => !(c === 2 && frame >= zoneDown);
  T_COLS.forEach((cx, c) => {
    if (aliveCols(c)) [cx - 92, cx + 92].forEach((x) => tops.push([x, T_FLOOR - 120]));
  });
  return (
    <Segment n={6}>
      <Pill at={a + 2} y={285} bg={YELLOW} size={60} rot={-2}>
        SAA-C03 pattern 📝
      </Pill>
      <Pill at={exam} until={app - 2} y={395} bg="#fff" size={38} rot={1}>
        AWS Solutions Architect exam
      </Pill>
      <Card at={app} x={200} y={460} w={680} bg={SKYB} style={{padding: '10px 18px', textAlign: 'center'}}>
        <div style={txt(42)}>🚦 Application Load Balancer</div>
      </Card>
      <AsgBox x={88} y={630} w={904} h={445} at={asg} size={30} />
      {T_COLS.map((cx, c) => {
        const down = c === 2 && frame >= zoneDown;
        return (
          <React.Fragment key={c}>
            <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
              {frame >= servers ? <path d={`M${ALB[0]},${ALB[1]} Q${(ALB[0] + cx) / 2},${ALB[1] + 40} ${cx},${700}`} stroke={down ? '#8C8399' : OUT} strokeWidth={6} fill="none" strokeDasharray={down ? '10 12' : '16 10'} strokeDashoffset={-frame * 2} opacity={prog(frame, servers + c * 4, 8)} /> : null}
            </svg>
            <ZonePlatform x={cx - 145} y={T_FLOOR} w={290} label={`Availability Zone ${'ABC'[c]}`} size={24} enter={az + c * 5} grey={down ? 1 : 0} />
            {[cx - 92, cx + 92].map((x, k) => (
              <ServerBot key={k} x={x} y={T_FLOOR + 10} w={92} enter={servers + c * 4 + k * 2} seed={c * 3 + k} mood={down ? 'off' : 'happy'} load={down ? 0 : 0.45 + 0.08 * Math.sin(frame / 7 + c + k)} />
            ))}
            <ServerBot x={cx} y={T_FLOOR + 10} w={92} enter={busy + 4 + c * 4} until={inAt + c * 3} seed={c + 7} color="#2DB3A6" mood="happy" load={0.6} />
            <Poof at={inAt + c * 3} x={cx} y={T_FLOOR - 60} />
            {down ? (
              <div style={{position: 'absolute', left: cx - 70, top: 690, width: 140, height: 140, transform: `scale(${squash(frame, zoneDown)[0]}) rotate(-6deg)`}}>
                <svg width={140} height={140} viewBox="0 0 140 140">
                  <path d="M25,25 L115,115 M115,25 L25,115" stroke={OUT} strokeWidth={30} strokeLinecap="round" />
                  <path d="M25,25 L115,115 M115,25 L25,115" stroke="#FF4B5C" strokeWidth={18} strokeLinecap="round" />
                </svg>
              </div>
            ) : null}
          </React.Fragment>
        );
      })}
      <Flow from={[ALB]} to={tops} start={servers + 10} per={4} period={30} color={YELLOW} r={10} />
      <Pill at={zoneDown + 4} x={825} y={640} bg={CORAL} size={34} rot={4}>
        Zone down
      </Pill>
      <Pill at={out} y={1095} bg={MINT} size={46} rot={-2}>
        Scale out ↑ when busy
      </Pill>
      <Pill at={quiet} y={1175} bg={SKYB} size={46} rot={2}>
        Scale in ↓ when quiet
      </Pill>
      <Pill at={run} y={1255} bg="#3BC47A" size={54} rot={-2}>
        App still up ✓
      </Pill>
      <Sparkles at={run + 4} x={540} y={1290} r={200} n={9} />
      <Arjun x={860} y={1880} s={0.72} enter={a + 8} mug mood={frame >= run ? 'relieved' : 'calm'} />
      <Mummy x={210} y={1880} s={0.72} enter={a + 14} mood={frame >= run ? 'delighted' : 'smile'} cheer={springAt(frame, run + 4, 9)} />
    </Segment>
  );
};

// ------------------------------------------------------------------ 7. CTA
const Outro: React.FC = () => {
  const a = segFrom(7);
  return (
    <Segment n={7}>
      <Mummy x={380} y={1790} s={0.5} enter={a + 8} wave mood="delighted" />
      <Arjun x={700} y={1790} s={0.5} enter={a + 14} wave mood="calm" />
    </Segment>
  );
};

// ------------------------------------------------------------------ backdrop
const Backdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const lakh = at('लाखों');
  const s2 = segFrom(2);
  const s3 = segFrom(3);
  const s5 = segFrom(5);
  const s6 = segFrom(6);
  const s7 = segFrom(7);
  const morning = at('सुबह');
  const mummy5 = at('Mummy', 5);
  const twelve = at('बारह');
  const cooker5 = at('pressure', 5);
  const layers: {from: number; to: number; el: React.ReactNode}[] = [
    {from: -100, to: lakh + 30, el: <Kitchen minutes={719 + springAt(frame, twelve, 10)} clockPulse={bump(frame, twelve, 24)} whistle={bump(frame, at('pressure'), 40) * 0.8} />},
    {from: lakh, to: s2 + 12, el: <AbsoluteFill style={{backgroundImage: 'radial-gradient(circle at 50% 45%, #4A2F8F 0%, #22183F 70%)'}} />},
    {from: s2, to: s3 + 12, el: <WarRoom graph={1 - prog(frame, at('सिर्फ़', 2) - 6, 10)} level={0.3} clock="11:45 PM" />},
    {from: s3, to: s5 + 12, el: <CloudSky />},
    {from: s5, to: morning + 12, el: <WarRoom graph={0.25} level={0.1} clock="11:30 PM" />},
    {from: morning, to: mummy5 + 12, el: <CloudSky morning={prog(frame, morning, 24)} />},
    {from: mummy5, to: s6 + 12, el: <Kitchen minutes={9 * 60 + 5} morning={1} clock={false} whistle={frame >= cooker5 ? 1 : 0} />},
    {from: s6, to: s7 + 12, el: <CloudSky />},
    {
      from: s7,
      to: 1e9,
      el: (
        <AbsoluteFill style={{backgroundImage: 'linear-gradient(180deg, #160F2E 0%, #24174D 55%, #3A2670 100%)'}}>
          <Stars n={30} />
        </AbsoluteFill>
      ),
    },
  ];
  return (
    <>
      {layers.map((l, i) => {
        if (frame < l.from || frame >= l.to) return null;
        const o = i === 0 ? 1 : prog(frame, l.from, 10);
        return (
          <AbsoluteFill key={i} style={{opacity: o}}>
            {l.el}
          </AbsoluteFill>
        );
      })}
    </>
  );
};

export const ReelCqSaleHi: React.FC = () => (
  <R.Shell series="AWS SAA · AUTO SCALING" glow={[]} noHook>
    <Backdrop />
    <Hook />
    <FixedServers />
    <LoadBalancer />
    <AutoScaling />
    <ReadyMorning />
    <Takeaway />
    <Outro />
    <div style={{position: 'absolute', left: 58, top: 180, width: 470, height: 54, borderRadius: 27, background: 'rgba(43,34,51,0.8)'}} />
    <R.Cta n={7} ask="What did you buy in the last sale?" sub="AWS Solutions Architect, explained" subAt="Solutions" />
  </R.Shell>
);

// ------------------------------------------------------------------ cover
const outlined = (size: number, color = '#fff'): React.CSSProperties => ({...txt(size, color), WebkitTextStroke: `${Math.round(size / 9)}px ${OUT}`, paintOrder: 'stroke fill', textShadow: `0 ${size / 11}px 0 ${OUT}`});

export const ReelCqSaleCover: React.FC = () => (
  <AbsoluteFill>
    <Kitchen minutes={720} clock={false} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(43,34,51,0.45) 0%, rgba(43,34,51,0.2) 40%, transparent 55%)'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 300, textAlign: 'center'}}>
      <div style={outlined(124)}>Lakhs press Buy</div>
      <div style={outlined(124, YELLOW)}>at 12:00</div>
      <div style={{display: 'inline-block', marginTop: 26, transform: 'rotate(-3deg)', background: YELLOW, border: `${SW}px solid ${OUT}`, borderRadius: 999, padding: '12px 54px', boxShadow: `0 12px 0 ${OUT}`, ...txt(84), fontStyle: 'italic'}}>Why no crash? 🤔</div>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 770, textAlign: 'center'}}>
      <div style={{display: 'inline-block', background: '#fff', border: `${SW}px solid ${OUT}`, borderRadius: 999, padding: '8px 34px', ...txt(42), boxShadow: `0 8px 0 ${OUT}`}}>AWS Auto Scaling · SAA-C03</div>
    </div>
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      <Clock3 x={150} y={1010} r={74} minutes={720} svg />
    </svg>
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920}}>
      <MegaBannerStatic x={420} y={930} />
    </div>
    {/* war-room inset */}
    <div style={{position: 'absolute', left: 650, top: 880, width: 370, height: 360, borderRadius: 36, overflow: 'hidden', border: `${SW}px solid ${OUT}`, boxShadow: `0 12px 0 ${OUT}`, transform: 'rotate(3deg)', background: '#2B2D6B'}}>
      <div style={{position: 'absolute', left: -60, top: -330, width: 1080, height: 1920, transform: 'scale(0.42)', transformOrigin: '0 0'}}>
        <WarRoom level={0.9} clock="12:00 AM" />
        <Arjun x={560} y={1760} s={1.05} laptop mood="nervous" />
      </div>
      <div style={{position: 'absolute', left: 12, bottom: 12, background: SKYB, border: `4px solid ${OUT}`, borderRadius: 999, padding: '2px 14px', ...txt(28)}}>Arjun ☁️</div>
    </div>
    <ShopPhone x={680} y={1270} s={0.5} at={-100} cookerAt={-100} offAt={-100} />
    <Mummy x={330} y={1830} s={1.15} phone specs mood="excited" tap={0.8} />
  </AbsoluteFill>
);

const MegaBannerStatic: React.FC<{x: number; y: number}> = ({x, y}) => (
  <div style={{position: 'absolute', left: 0, top: 0}}>
    <MegaBanner at={-100} x={x} y={y} s={0.6} rot={-6} />
  </div>
);
