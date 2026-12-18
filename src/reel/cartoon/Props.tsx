import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {HEAD} from '../../common';
import {bump, clamp, prog, springAt} from '../kit';
import {OUT, SW, squash} from './Toon';

/** Extra flat-cartoon props (servers with faces, phones, a cricket stream, a map, a stadium). */

const MOUTH = '#8A2E43';
const rnd = (i: number) => {
  const v = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
};
export type Pt = [number, number];

/** Indian digit grouping: 50000000 -> 5,00,00,000 */
export const inr = (n: number) => {
  const s = Math.floor(n).toString();
  if (s.length <= 3) return s;
  return s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + s.slice(-3);
};

// ---------------- Server with a face ----------------
export type SMood = 'happy' | 'shocked' | 'sweat' | 'dead' | 'sleepy' | 'off';

export const ServerBot: React.FC<{
  x: number;
  /** Bottom y. */
  y: number;
  w?: number;
  color?: string;
  mood?: SMood;
  enter?: number;
  until?: number;
  smoke?: boolean;
  wobble?: number;
  sit?: number;
  load?: number;
  seed?: number;
  opacity?: number;
}> = (p) => {
  const frame = useCurrentFrame();
  const w = p.w ?? 200;
  const h = w * 1.4;
  const k = w / 200;
  const [sx, sy] = p.enter !== undefined ? squash(frame, p.enter, p.until) : p.until !== undefined ? squash(frame, -100, p.until) : [1, 1];
  if (sx <= 0.01) return null;
  const seed = p.seed ?? 0;
  const mood = p.mood ?? 'happy';
  const off = mood === 'off';
  const dead = mood === 'dead';
  const sw = Math.min(11, SW / k);
  const blink = (frame + seed * 17) % 90 < 4;
  const wob = p.wobble ? Math.sin(frame * 1.4 + seed) * p.wobble : 0;
  const sit = p.sit ?? 0;
  const bob = off || dead ? 0 : Math.sin(frame / 8 + seed) * 3;
  const col = p.color ?? '#5B6CFF';
  const led = (i: number) => (off ? '#5E5873' : dead ? ((Math.floor(frame / 5) + i) % 2 ? '#FF4B5C' : '#8A2030') : (Math.floor(frame / 4) + i + seed) % 3 === 0 ? '#3BE07A' : '#1E7A45');
  const eyes = () => {
    if (off) return <path d="M54,116 L82,116 M118,116 L146,116" stroke={OUT} strokeWidth={6} strokeLinecap="round" />;
    if (dead)
      return (
        <g stroke={OUT} strokeWidth={7} strokeLinecap="round">
          <path d="M56,102 L80,126 M80,102 L56,126" />
          <path d="M120,102 L144,126 M144,102 L120,126" />
        </g>
      );
    if (mood === 'sleepy' || blink) return <path d="M56,116 Q68,126 80,116 M120,116 Q132,126 144,116" stroke={OUT} strokeWidth={6} fill="none" strokeLinecap="round" />;
    if (mood === 'shocked')
      return (
        <g>
          <circle cx={68} cy={114} r={18} fill="#fff" stroke={OUT} strokeWidth={5} />
          <circle cx={132} cy={114} r={18} fill="#fff" stroke={OUT} strokeWidth={5} />
          <circle cx={68} cy={116} r={7} fill={OUT} />
          <circle cx={132} cy={116} r={7} fill={OUT} />
        </g>
      );
    return (
      <g>
        <ellipse cx={68} cy={116} rx={9} ry={12} fill={OUT} />
        <ellipse cx={132} cy={116} rx={9} ry={12} fill={OUT} />
        <circle cx={71} cy={111} r={3.4} fill="#fff" />
        <circle cx={135} cy={111} r={3.4} fill="#fff" />
      </g>
    );
  };
  const brows = () => {
    if (mood === 'sweat') return <path d="M50,98 L80,88 M150,98 L120,88" stroke={OUT} strokeWidth={6} strokeLinecap="round" />;
    if (mood === 'shocked') return <path d="M52,86 Q66,78 82,86 M118,86 Q134,78 148,86" stroke={OUT} strokeWidth={6} fill="none" strokeLinecap="round" />;
    return null;
  };
  const mouth = () => {
    if (off) return null;
    if (mood === 'shocked') return <ellipse cx={100} cy={160} rx={13} ry={17} fill={MOUTH} stroke={OUT} strokeWidth={5} />;
    if (mood === 'sweat' || dead)
      return (
        <g>
          <path d="M74,160 q7,-9 13,0 q7,9 13,0 q7,-9 13,0 q7,9 13,0" stroke={OUT} strokeWidth={6} fill="none" strokeLinecap="round" />
          {dead ? <path d="M104,162 q6,16 14,2" fill="#FF7A8A" stroke={OUT} strokeWidth={4} /> : null}
        </g>
      );
    if (mood === 'sleepy') return <ellipse cx={100} cy={156} rx={8} ry={6} fill={MOUTH} stroke={OUT} strokeWidth={4} />;
    return <path d="M80,148 Q100,172 120,148 Z" fill={MOUTH} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />;
  };
  const loadCol = (l: number) => (l < 0.6 ? '#3BE07A' : l < 0.85 ? '#FFB938' : '#FF4B5C');
  return (
    <div style={{position: 'absolute', left: p.x - w / 2, top: p.y - h, width: w, height: h, opacity: p.opacity ?? 1}}>
      <svg width={w} height={h} viewBox="0 0 200 280" style={{overflow: 'visible'}}>
        <ellipse cx={100} cy={274} rx={88 * sx} ry={10} fill="rgba(43,34,51,0.25)" />
        <g transform={`translate(100 272) rotate(${wob - sit * 8}) scale(${sx} ${sy * (1 - 0.28 * sit)}) translate(-100 ${-272 + bob})`}>
          <line x1={100} y1={14} x2={100} y2={-14} stroke={OUT} strokeWidth={sw} strokeLinecap="round" />
          <circle cx={100} cy={-20} r={11} fill={led(0)} stroke={OUT} strokeWidth={sw * 0.7} />
          <rect x={12} y={12} width={176} height={256} rx={30} fill={off ? '#8E87A3' : '#EEF2FA'} stroke={OUT} strokeWidth={sw} />
          <path d="M12,66 L12,42 Q12,12 42,12 L158,12 Q188,12 188,42 L188,66 Z" fill={off ? '#6C6585' : col} stroke={OUT} strokeWidth={sw} strokeLinejoin="round" />
          {!off ? <rect x={30} y={24} width={60} height={10} rx={5} fill="#fff" opacity={0.5} /> : null}
          {brows()}
          {eyes()}
          {!off && !dead && mood !== 'sweat' ? (
            <>
              <circle cx={48} cy={146} r={9} fill="#FF8FA3" opacity={0.6} />
              <circle cx={152} cy={146} r={9} fill="#FF8FA3" opacity={0.6} />
            </>
          ) : null}
          {mouth()}
          {[196, 232].map((yy, i) => (
            <g key={yy}>
              <rect x={34} y={yy} width={132} height={26} rx={8} fill={off ? '#77708C' : '#C9D3E8'} stroke={OUT} strokeWidth={sw * 0.7} />
              {i === 1 && p.load !== undefined ? (
                <rect x={38} y={yy + 4} width={Math.max(0, Math.min(1, p.load)) * 124} height={18} rx={5} fill={loadCol(p.load)} />
              ) : (
                <>
                  <line x1={46} y1={yy + 13} x2={110} y2={yy + 13} stroke={OUT} strokeWidth={5} strokeLinecap="round" />
                  <circle cx={150} cy={yy + 13} r={6} fill={led(i + 1)} />
                </>
              )}
            </g>
          ))}
          {mood === 'sweat' || mood === 'shocked'
            ? [0, 1].map((i) => {
                const t = ((frame + i * 15 + seed * 5) % 30) / 30;
                const sxp = i ? 196 : 4;
                return <path key={i} d={`M${sxp},${70 + t * 70} q-11,17 0,24 q11,-7 0,-24 Z`} fill="#7FD3FF" stroke={OUT} strokeWidth={4} opacity={1 - t * 0.6} />;
              })
            : null}
          {mood === 'sleepy'
            ? [0, 1, 2].map((i) => {
                const t = ((frame + i * 18 + seed * 7) % 54) / 54;
                return (
                  <text key={i} x={160 + t * 50} y={10 - t * 90} fontFamily={HEAD} fontWeight={700} fontSize={40 + t * 30} fill="#6A7BFF" stroke="#fff" strokeWidth={6} paintOrder="stroke" opacity={Math.sin(t * Math.PI)}>
                    z
                  </text>
                );
              })
            : null}
        </g>
        {p.smoke
          ? [0, 1, 2, 3].map((i) => {
              const t = ((frame + i * 11 + seed * 3) % 44) / 44;
              return <circle key={i} cx={70 + i * 20 + Math.sin(t * 6 + i) * 14} cy={-10 - t * 95} r={16 + t * 20} fill="#9C93AE" stroke={OUT} strokeWidth={4} opacity={0.85 * (1 - t)} />;
            })
          : null}
      </svg>
    </div>
  );
};

// ---------------- Phones ----------------
/** Small phone (centre x, y) with a mini cricket stream on screen. */
export const MiniPhone: React.FC<{x: number; y: number; s?: number; enter?: number; tilt?: number; seed?: number}> = ({x, y, s = 1, enter, tilt = 0, seed = 0}) => {
  const frame = useCurrentFrame();
  const [sx, sy] = enter !== undefined ? squash(frame, enter) : [1, 1];
  if (sx <= 0.01) return null;
  const w = 84 * s;
  const h = 144 * s;
  return (
    <svg width={w} height={h} viewBox="0 0 84 144" style={{position: 'absolute', left: x - w / 2, top: y - h / 2, overflow: 'visible', transform: `scale(${sx}, ${sy}) rotate(${tilt + Math.sin(frame / 10 + seed) * 3}deg)`}}>
      <rect x={2} y={2} width={80} height={140} rx={16} fill={OUT} />
      <rect x={9} y={16} width={66} height={112} rx={6} fill="#4CB860" />
      <rect x={9} y={16} width={66} height={30} rx={6} fill="#2A1E55" />
      <path d="M36,50 L48,50 L54,128 L30,128 Z" fill="#E8C98A" />
      <circle cx={42} cy={86} r={15} fill="rgba(255,255,255,0.9)" stroke={OUT} strokeWidth={3} />
      <path d="M38,78 L50,86 L38,94 Z" fill="#FF4B5C" />
      <rect x={13} y={20} width={22} height={9} rx={4} fill="#FF4B5C" />
      <rect x={32} y={7} width={20} height={4} rx={2} fill="#4A4560" />
    </svg>
  );
};

// ---------------- Cricket stream screen ----------------
const Flag: React.FC<{c: string[]}> = ({c}) => (
  <div style={{display: 'inline-flex', flexDirection: 'column', width: 40, height: 28, border: `3px solid ${OUT}`, borderRadius: 5, overflow: 'hidden', verticalAlign: 'middle'}}>
    {c.map((cc, i) => (
      <div key={i} style={{flex: 1, background: cc}} />
    ))}
  </div>
);
export const IND_FLAG = ['#FF9933', '#FFFFFF', '#138808'];
export const PAK_FLAG = ['#01411C', '#FFFFFF', '#01411C'];

export const StreamScreen: React.FC<{x: number; y: number; w: number; enter: number; until?: number; scoreAt?: number; lowQ?: number; shake?: number; compact?: boolean}> = ({x, y, w, enter, until, scoreAt = -1, lowQ = 0, shake = 0, compact}) => {
  const frame = useCurrentFrame();
  if (frame < enter) return null;
  const [sx, sy] = squash(frame, enter, until);
  if (sx <= 0.01) return null;
  const h = w * 0.6;
  const k = w / 840;
  const cyc = 54;
  const t = ((frame - enter) % cyc) / cyc;
  // Ball: bowled down the pitch, bounces, hit at t=0.62, flies away.
  let bx = 400;
  let by = 180;
  let br = 6;
  if (t < 0.62) {
    const u = t / 0.62;
    bx = 400 + u * 26;
    by = 180 + u * 170 - (u > 0.7 ? Math.sin(((u - 0.7) / 0.3) * Math.PI) * 30 : 0);
    br = 6 + u * 6;
  } else {
    const u = (t - 0.62) / 0.38;
    bx = 426 + u * 380;
    by = 350 - u * 420 + u * u * 120;
    br = 12 - u * 4;
  }
  const swing = t < 0.55 ? -20 : t < 0.7 ? -20 + ((t - 0.55) / 0.15) * 130 : 110 - ((t - 0.7) / 0.3) * 130;
  const jit = shake ? Math.sin(frame * 2.3) * shake : 0;
  const crowd = Array.from({length: 34});
  const PAL = ['#FF9933', '#4D8DFF', '#FFFFFF', '#3BE07A', '#FF7FB0', '#FFD23F'];
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `translateX(${jit}px) scale(${sx}, ${sy})`}}>
      <div style={{position: 'absolute', inset: 0, background: OUT, borderRadius: 48 * k + 10, boxShadow: `0 ${14 * k + 4}px 0 rgba(0,0,0,0.35)`}} />
      <div style={{position: 'absolute', left: 22 * k + 6, top: 22 * k + 6, right: 22 * k + 6, bottom: 22 * k + 6, borderRadius: 28 * k + 6, overflow: 'hidden', background: '#2A1E55'}}>
        <svg width="100%" height="100%" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" style={{display: 'block', filter: lowQ ? `blur(${lowQ * 2.4}px)` : undefined}}>
          <rect x={0} y={0} width={800} height={150} fill="#2A1E55" />
          {crowd.map((_, i) => (
            <circle key={i} cx={(i * 24) % 816} cy={62 + (i % 3) * 26 + Math.sin(frame / 5 + i) * 3} r={11} fill={PAL[i % PAL.length]} stroke={OUT} strokeWidth={2} />
          ))}
          <rect x={0} y={130} width={800} height={320} fill="#4CB860" />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={0} y={150 + i * 64} width={800} height={30 + i * 4} fill="#5BCB6E" />
          ))}
          <path d="M378,150 L422,150 L476,450 L324,450 Z" fill="#E8C98A" stroke={OUT} strokeWidth={3} />
          <path d="M372,178 L428,178 M346,400 L454,400" stroke="#fff" strokeWidth={4} />
          {[392, 400, 408].map((sx2) => (
            <line key={sx2} x1={sx2} y1={150} x2={sx2} y2={172} stroke="#F7F1E0" strokeWidth={4} />
          ))}
          {/* bowler (far) */}
          <g transform={`translate(${372 - Math.max(0, 0.2 - t) * 60} 136)`}>
            <circle cx={0} cy={0} r={9} fill="#C88B63" stroke={OUT} strokeWidth={2.5} />
            <rect x={-8} y={8} width={16} height={22} rx={5} fill="#2FA060" stroke={OUT} strokeWidth={2.5} />
          </g>
          {/* batter (near) */}
          <g transform="translate(450 300)">
            <path d="M-12,80 L-16,128 M12,80 L16,128" stroke="#F4F1FA" strokeWidth={14} strokeLinecap="round" />
            <path d="M-12,80 L-16,128 M12,80 L16,128" stroke={OUT} strokeWidth={3} fill="none" />
            <rect x={-26} y={20} width={52} height={66} rx={16} fill="#3D6BFF" stroke={OUT} strokeWidth={4} />
            <circle cx={0} cy={0} r={24} fill="#1F2C6B" stroke={OUT} strokeWidth={4} />
            <path d="M-16,6 L16,6 M-14,14 L14,14" stroke="#C9D3E8" strokeWidth={3} />
            <g transform={`rotate(${swing} -14 52)`}>
              <rect x={-20} y={44} width={10} height={24} rx={3} fill={OUT} />
              <rect x={-24} y={64} width={18} height={70} rx={6} fill="#E8B36B" stroke={OUT} strokeWidth={4} />
            </g>
          </g>
          <circle cx={bx} cy={by} r={br} fill="#fff" stroke={OUT} strokeWidth={2.5} />
          {t > 0.62 && t < 0.8 ? <text x={500} y={280} fontFamily={HEAD} fontWeight={700} fontSize={46} fill="#FFD23F" stroke={OUT} strokeWidth={5} paintOrder="stroke" transform={`rotate(-8 500 280)`}>WHACK!</text> : null}
        </svg>
        {lowQ > 0 ? <div style={{position: 'absolute', inset: 0, opacity: lowQ * 0.55, backgroundImage: 'repeating-conic-gradient(rgba(43,34,51,0.35) 0 25%, transparent 0 50%)', backgroundSize: '22px 22px'}} /> : null}
        <div style={{position: 'absolute', left: 14 * k + 4, top: 14 * k + 4, display: 'flex', alignItems: 'center', gap: 10, background: 'rgba(20,12,50,0.82)', border: `3px solid ${OUT}`, borderRadius: 999, padding: compact ? '4px 14px' : '6px 18px', fontFamily: HEAD, fontWeight: 700, fontSize: compact ? 24 : 32, color: '#fff', whiteSpace: 'nowrap'}}>
          {compact ? 'IND vs PAK' : 'IND vs PAK · LAST OVER'}
        </div>
        <div style={{position: 'absolute', right: 14 * k + 4, top: 14 * k + 4, background: '#fff', border: `4px solid ${OUT}`, borderRadius: 999, padding: compact ? '2px 12px' : '4px 16px', fontFamily: HEAD, fontWeight: 700, fontSize: compact ? 24 : 32, color: '#E8243C', whiteSpace: 'nowrap', transform: `scale(${1 + 0.06 * Math.sin(frame / 4)})`}}>
          LIVE <span style={{opacity: Math.floor(frame / 12) % 2 ? 1 : 0.35}}>🔴</span>
        </div>
        {!compact ? (
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 74 * k + 16, background: 'rgba(20,12,50,0.9)', borderTop: `4px solid ${OUT}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 22px', fontFamily: HEAD, fontWeight: 700, fontSize: 36, color: '#fff'}}>
            <span style={{display: 'flex', alignItems: 'center', gap: 10}}>
              <Flag c={IND_FLAG} /> IND
            </span>
            <span style={{color: '#FFD84A', fontSize: 38, transform: `scale(${frame >= scoreAt && scoreAt >= 0 ? 1 + 0.35 * bump(frame, scoreAt, 16) : 1})`, opacity: scoreAt < 0 || frame >= scoreAt ? 1 : 0.0}}>6 needed off 6 🏏</span>
            <span style={{display: 'flex', alignItems: 'center', gap: 10}}>
              PAK <Flag c={PAK_FLAG} />
            </span>
          </div>
        ) : null}
      </div>
    </div>
  );
};

// ---------------- India map ----------------
const INDIA: Pt[] = [
  [230, 10], [300, 22], [330, 70], [300, 120], [292, 160], [350, 195], [420, 225], [490, 240], [530, 230], [572, 212], [598, 245], [576, 288], [540, 300],
  [512, 284], [492, 304], [472, 334], [442, 362], [402, 412], [362, 472], [338, 540], [304, 620], [272, 690], [246, 640], [226, 560], [206, 470], [186, 412],
  [150, 388], [100, 382], [58, 346], [96, 314], [150, 300], [120, 250], [150, 200], [200, 160], [196, 100], [200, 50],
];
const smooth = (pts: Pt[]) => {
  const n = pts.length;
  const mid = (a: Pt, b: Pt) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const m0 = mid(pts[n - 1], pts[0]);
  let d = `M${m0[0]},${m0[1]}`;
  for (let i = 0; i < n; i++) {
    const m = mid(pts[i], pts[(i + 1) % n]);
    d += ` Q${pts[i][0]},${pts[i][1]} ${m[0]},${m[1]}`;
  }
  return d + ' Z';
};
export const INDIA_PATH = smooth(INDIA);
export const CITY: Record<string, Pt> = {
  Delhi: [255, 195],
  Mumbai: [182, 440],
  Patna: [430, 262],
  Kolkata: [452, 336],
  Chennai: [318, 548],
  Bengaluru: [266, 562],
};
export const ORIGIN: Pt = [300, 360];

/** Cartoon India blob in a 600×700 box placed at (x, y) with scale s. */
export const IndiaMap: React.FC<{x: number; y: number; s: number; enter: number}> = ({x, y, s, enter}) => {
  const frame = useCurrentFrame();
  if (frame < enter) return null;
  const [sx, sy] = squash(frame, enter);
  return (
    <svg width={600 * s} height={700 * s} viewBox="0 0 600 700" style={{position: 'absolute', left: x, top: y, overflow: 'visible', transform: `scale(${sx}, ${sy})`}}>
      <path d={INDIA_PATH} fill="rgba(43,34,51,0.25)" transform="translate(8 14)" />
      <path d={INDIA_PATH} fill="#9BE7B0" stroke={OUT} strokeWidth={SW / s} strokeLinejoin="round" />
      <path d={INDIA_PATH} fill="none" stroke="#C8F5D4" strokeWidth={10} transform="translate(300 350) scale(0.9) translate(-300 -350)" opacity={0.7} />
    </svg>
  );
};

/** Tiny edge server icon (centre x, bottom y). */
export const EdgeServer: React.FC<{x: number; y: number; at: number; s?: number; color?: string}> = ({x, y, at: a, s = 1, color = '#FF7B72'}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a);
  const blink = (frame + x) % 80 < 4;
  return (
    <svg width={56 * s} height={62 * s} viewBox="0 0 56 62" style={{position: 'absolute', left: x - 28 * s, top: y - 62 * s, overflow: 'visible', transform: `scale(${sx}, ${sy})`, transformOrigin: '50% 100%'}}>
      <rect x={3} y={3} width={50} height={56} rx={11} fill="#EEF2FA" stroke={OUT} strokeWidth={4.5} />
      <path d="M3,20 L3,14 Q3,3 14,3 L42,3 Q53,3 53,14 L53,20 Z" fill={color} stroke={OUT} strokeWidth={4.5} />
      <ellipse cx={20} cy={32} rx={3.5} ry={blink ? 1 : 5} fill={OUT} />
      <ellipse cx={36} cy={32} rx={3.5} ry={blink ? 1 : 5} fill={OUT} />
      <path d="M21,43 Q28,50 35,43" stroke={OUT} strokeWidth={3.5} fill="none" strokeLinecap="round" />
    </svg>
  );
};

/** Film-copy tile with a ▶ (centre). */
export const CopyTile: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <svg width={56 * s} height={42 * s} viewBox="0 0 56 42" style={{position: 'absolute', left: x - 28 * s, top: y - 21 * s, overflow: 'visible', transform: `rotate(${rot}deg)`}}>
    <rect x={2} y={2} width={52} height={38} rx={8} fill="#FFD84A" stroke={OUT} strokeWidth={4} />
    {[8, 18, 28, 38, 48].map((xx) => (
      <rect key={xx} x={xx - 3} y={5} width={5} height={5} rx={1} fill={OUT} />
    ))}
    {[8, 18, 28, 38, 48].map((xx) => (
      <rect key={xx} x={xx - 3} y={32} width={5} height={5} rx={1} fill={OUT} />
    ))}
    <path d="M22,13 L36,21 L22,29 Z" fill="#FF4B5C" stroke={OUT} strokeWidth={2.5} strokeLinejoin="round" />
  </svg>
);

// ---------------- Quality badge ----------------
export const QualityBadge: React.FC<{x: number; y: number; at: number; drop: number}> = ({x, y, at: a, drop}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a);
  const d = springAt(frame, drop, 8);
  const ang = 55 - d * 105;
  const dropped = frame >= drop;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translateX(-50%) scale(${sx}, ${sy}) rotate(${-2 + 4 * bump(frame, drop, 16)}deg)`}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 16, background: dropped ? '#FFE9A8' : '#fff', border: `${SW}px solid ${OUT}`, borderRadius: 999, padding: '8px 32px 8px 18px', boxShadow: `0 10px 0 ${OUT}`, fontFamily: HEAD, fontWeight: 700, fontSize: 48, color: OUT, whiteSpace: 'nowrap'}}>
        <svg width={92} height={58} viewBox="0 0 100 62">
          <path d="M10,56 A40,40 0 0 1 90,56" stroke={OUT} strokeWidth={16} fill="none" strokeLinecap="round" />
          <path d="M10,56 A40,40 0 0 1 36,19" stroke="#FFB938" strokeWidth={9} fill="none" strokeLinecap="round" />
          <path d="M36,19 A40,40 0 0 1 64,19" stroke="#FFE45C" strokeWidth={9} fill="none" />
          <path d="M64,19 A40,40 0 0 1 90,56" stroke="#3BE07A" strokeWidth={9} fill="none" strokeLinecap="round" />
          <line x1={50} y1={56} x2={50 + Math.sin((ang * Math.PI) / 180) * 36} y2={56 - Math.cos((ang * Math.PI) / 180) * 36} stroke={OUT} strokeWidth={7} strokeLinecap="round" />
          <circle cx={50} cy={56} r={7} fill={OUT} />
        </svg>
        {dropped ? (
          <span>
            <span style={{color: '#8C8399'}}>1080p</span> → <span style={{color: '#E86A1C'}}>480p</span>
          </span>
        ) : (
          <span>1080p HD</span>
        )}
      </div>
    </div>
  );
};

// ---------------- Stadium ----------------
const CROWD_PAL = ['#FF9933', '#4D8DFF', '#FFFFFF', '#3BE07A', '#FF7FB0', '#FFD23F', '#2EC4B6', '#FF8A3D'];
/** Night stadium: floodlights, beams and a bobbing crowd in the stands (behind the characters). */
export const Stadium: React.FC<{opacity?: number; top?: number; cheer?: number}> = ({opacity = 1, top = 960, cheer = 0}) => {
  const frame = useCurrentFrame();
  if (opacity <= 0) return null;
  const rows = 7;
  return (
    <AbsoluteFill style={{opacity}}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
        {[110, 970].map((tx, i) => (
          <g key={tx}>
            <path d={`M${tx - 70},380 L${tx + 70},380 L${i ? 620 : 460},1460 L${i ? 420 : 660},1460 Z`} fill="rgba(255,246,200,0.09)" />
            <rect x={tx - 12} y={380} width={24} height={1100} fill="#4B3F6B" stroke={OUT} strokeWidth={5} />
            <rect x={tx - 78} y={300} width={156} height={92} rx={14} fill="#5A4C7A" stroke={OUT} strokeWidth={SW} />
            {[0, 1, 2].map((c) =>
              [0, 1].map((r) => (
                <circle key={`${c}${r}`} cx={tx - 48 + c * 48} cy={326 + r * 40} r={16} fill="#FFF6C8" stroke={OUT} strokeWidth={3} style={{filter: 'drop-shadow(0 0 10px #FFF4B8)'}} />
              )),
            )}
          </g>
        ))}
        <path d={`M-20,${top + 40} Q540,${top - 90} 1100,${top + 40} L1100,1500 L-20,1500 Z`} fill="#3B2A6E" stroke={OUT} strokeWidth={SW} />
        {Array.from({length: rows}).map((_, r) => {
          const y0 = top + 40 + r * 62;
          return (
            <g key={r} opacity={0.62}>
              <path d={`M-20,${y0 + 34} Q540,${y0 - 96 + r * 6} 1100,${y0 + 34}`} stroke="#2A1E55" strokeWidth={8} fill="none" />
              {Array.from({length: 26}).map((__, c) => {
                const x = c * 44 + (r % 2) * 22 - 10;
                const curve = -Math.sin((x / 1080) * Math.PI) * (110 - r * 8);
                const wave = Math.max(0, Math.sin(frame / 7 - x / 140)) * (6 + 14 * cheer);
                const col = CROWD_PAL[(c * 3 + r * 5) % CROWD_PAL.length];
                const yy = y0 + 20 + curve - wave;
                return (
                  <g key={c}>
                    <rect x={x - 15} y={yy + 10} width={30} height={30} rx={10} fill={col} stroke={OUT} strokeWidth={3} />
                    <circle cx={x} cy={yy} r={13} fill={['#E9B48C', '#C88B63', '#B97E5A', '#D9A07A'][(c + r) % 4]} stroke={OUT} strokeWidth={3} />
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

/** Night stars. */
export const Stars: React.FC<{opacity?: number; n?: number}> = ({opacity = 1, n = 26}) => {
  const frame = useCurrentFrame();
  if (opacity <= 0) return null;
  return (
    <AbsoluteFill style={{opacity}}>
      {Array.from({length: n}).map((_, i) => {
        const x = ((i * 397) % 1040) + 20;
        const y = ((i * 263) % 900) + 60;
        const tw = 0.4 + 0.6 * Math.abs(Math.sin(frame / 12 + i));
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: 10, height: 10, borderRadius: 5, background: '#FFF4B8', opacity: tw, boxShadow: '0 0 10px #FFF4B8'}} />;
      })}
    </AbsoluteFill>
  );
};

// ---------------- Effects ----------------
/** Falling confetti from `at` (loops while shown). */
export const Confetti: React.FC<{at: number; n?: number; until?: number}> = ({at: a, n = 46, until = 1e9}) => {
  const frame = useCurrentFrame();
  if (frame < a || frame > until) return null;
  const COL = ['#FF9933', '#FFFFFF', '#138808', '#FFD84A', '#FF7FB0', '#4D8DFF'];
  return (
    <AbsoluteFill style={{pointerEvents: 'none'}}>
      {Array.from({length: n}).map((_, i) => {
        const sp = 0.6 + rnd(i) * 0.7;
        const t = (frame - a) * sp * 9 + rnd(i + 50) * 1900 - (frame - a < 40 ? 0 : 0);
        const y = (t % 2100) - 120;
        const x = rnd(i + 9) * 1080 + Math.sin((frame + i * 13) / 14) * 30;
        const rot = (frame * (4 + rnd(i) * 8) + i * 40) % 360;
        const born = prog(frame, a + (i % 6) * 2, 6);
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: 18, height: 30, borderRadius: 4, background: COL[i % COL.length], border: `3px solid ${OUT}`, transform: `rotate(${rot}deg) scaleX(${Math.cos((frame + i * 7) / 6)})`, opacity: born}} />;
      })}
    </AbsoluteFill>
  );
};

/** ▶ icons flying from each source to a target, starting at `at`. */
export const PlayBurst: React.FC<{at: number; from: Pt[]; to: Pt; per?: number; len?: number}> = ({at: a, from, to, per = 2, len = 26}) => {
  const frame = useCurrentFrame();
  if (frame < a || frame > a + len + per * 6 + 10) return null;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      {from.flatMap((f, i) =>
        Array.from({length: per}).map((_, k) => {
          const st = a + k * 6 + (i % 3);
          const t = interpolate(frame, [st, st + len], [0, 1], clamp);
          if (frame < st || t >= 1) return null;
          const e = 1 - (1 - t) * (1 - t);
          const side = (rnd(i * 7 + k) - 0.5) * 260;
          const x = f[0] + (to[0] - f[0]) * e + side * Math.sin(t * Math.PI);
          const y = f[1] + (to[1] - f[1]) * e - Math.sin(t * Math.PI) * 120;
          const sc = (0.6 + 0.7 * Math.sin(t * Math.PI)) * 1.2;
          return (
            <g key={`${i}-${k}`} transform={`translate(${x} ${y}) scale(${sc}) rotate(${(rnd(i + k) - 0.5) * 30})`}>
              <circle r={24} fill="#fff" stroke={OUT} strokeWidth={4} />
              <path d="M-8,-12 L13,0 L-8,12 Z" fill="#FF4B5C" stroke={OUT} strokeWidth={3} strokeLinejoin="round" />
            </g>
          );
        }),
      )}
    </svg>
  );
};

/** Request dots streaming from sources to targets in a loop. `pick` chooses the target index for (source, k). */
export const Flow: React.FC<{from: Pt[]; to: Pt[]; start: number; end?: number; per?: number; period?: number; color?: string; r?: number; pick?: (i: number, k: number, frame: number) => number; arc?: number}> = ({from, to, start, end = 1e9, per = 3, period = 36, color = '#FFD84A', r = 11, pick, arc = 60}) => {
  const frame = useCurrentFrame();
  if (frame < start || frame > end + period) return null;
  const fade = prog(frame, start, 8) * (1 - prog(frame, end, 10));
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: fade}}>
      {from.flatMap((f, i) =>
        Array.from({length: per}).map((_, k) => {
          const off = (k * period) / per + rnd(i * 3 + k) * 10;
          const local = frame - start - off;
          if (local < 0) return null;
          const cycle = Math.floor(local / period);
          const t = (local % period) / period;
          const ti = pick ? pick(i, k + cycle * per, frame - t * period) : (i + k + cycle) % to.length;
          const tt = to[((ti % to.length) + to.length) % to.length];
          const x = f[0] + (tt[0] - f[0]) * t;
          const y = f[1] + (tt[1] - f[1]) * t - Math.sin(t * Math.PI) * arc * (rnd(i + k) - 0.3);
          return <circle key={`${i}-${k}`} cx={x} cy={y} r={r * (t > 0.85 ? 1 - (t - 0.85) * 4 : 1)} fill={color} stroke={OUT} strokeWidth={3.5} />;
        }),
      )}
    </svg>
  );
};

/** Card with a traffic graph whose last peak becomes a huge spike. */
export const SpikeGraph: React.FC<{at: number; big: number; x: number; y: number; w: number; h: number}> = ({at: a, big, x, y, w, h}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a);
  const draw = prog(frame, a + 4, 26);
  const grow = springAt(frame, big, 9);
  const gw = w - 60;
  const gh = h - 50;
  const base = [0.1, 0.14, 0.09, 0.16, 0.12, 0.18, 0.13, 0.2, 0.15, 0.62, 0.3, 0.2];
  const pts = base.map((v, i) => {
    const val = i === 9 ? v + 0.33 * grow : v + (i === 10 ? 0.1 * grow : 0);
    return [30 + (i / (base.length - 1)) * gw, 20 + gh - val * gh] as Pt;
  });
  const d = pts.map((p2, i) => `${i ? 'L' : 'M'}${p2[0]},${p2[1]}`).join(' ');
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `scale(${sx}, ${sy})`}}>
      <div style={{position: 'absolute', inset: 0, background: '#fff', border: `${SW}px solid ${OUT}`, borderRadius: 32, boxShadow: `0 12px 0 ${OUT}`}} />
      <svg width={w} height={h} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        {[0.33, 0.66].map((g) => (
          <line key={g} x1={30} x2={w - 30} y1={20 + gh * g} y2={20 + gh * g} stroke="#E4DEEE" strokeWidth={4} strokeDasharray="10 10" />
        ))}
        <path d={`${d} L${pts[pts.length - 1][0]},${20 + gh} L30,${20 + gh} Z`} fill="rgba(255,75,92,0.18)" opacity={draw} />
        <path d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - draw} stroke="#FF4B5C" strokeWidth={10} fill="none" strokeLinejoin="round" strokeLinecap="round" />
        {frame >= big ? <text x={pts[9][0] - 24} y={pts[9][1] + 30} textAnchor="end" fontFamily={HEAD} fontWeight={700} fontSize={40} fill="#FF4B5C" stroke="#fff" strokeWidth={6} paintOrder="stroke" opacity={prog(frame, big, 6)}>🔥 biggest!</text> : null}
      </svg>
    </div>
  );
};

/** Big power lever on a panel; flips up at `flip`. */
export const PowerSwitch: React.FC<{x: number; y: number; at: number; flip: number; until?: number}> = ({x, y, at: a, flip, until}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a, until);
  if (sx <= 0.01) return null;
  const f = springAt(frame, flip, 8);
  const on = frame >= flip;
  return (
    <div style={{position: 'absolute', left: x - 110, top: y, width: 220, height: 220, transform: `scale(${sx}, ${sy})`}}>
      <svg width={220} height={220} viewBox="0 0 220 220" style={{overflow: 'visible'}}>
        <rect x={10} y={10} width={200} height={200} rx={30} fill="#5A4C7A" stroke={OUT} strokeWidth={SW} />
        <rect x={84} y={50} width={52} height={130} rx={26} fill="#2A1E55" stroke={OUT} strokeWidth={5} />
        <g transform={`rotate(${150 - f * 120} 110 115)`}>
          <line x1={110} y1={115} x2={110} y2={42} stroke={OUT} strokeWidth={18} strokeLinecap="round" />
          <line x1={110} y1={115} x2={110} y2={42} stroke="#C9D3E8" strokeWidth={9} strokeLinecap="round" />
          <circle cx={110} cy={36} r={22} fill={on ? '#3BE07A' : '#FF4B5C'} stroke={OUT} strokeWidth={5} />
        </g>
        <text x={110} y={202} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={30} fill={on ? '#3BE07A' : '#FFD84A'}>
          {on ? 'ON ⚡' : 'POWER'}
        </text>
      </svg>
    </div>
  );
};
