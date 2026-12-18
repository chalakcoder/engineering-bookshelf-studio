import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {HEAD} from '../../common';
import {INDIA_PATH, Pt} from './Props';
import {OUT, SW} from './Toon';

/** Second cartoon world: a cosy Indian living room at night, a top-down city map, an India board. */

const rnd = (i: number) => {
  const v = Math.sin(i * 91.7 + 47.3) * 24634.6345;
  return v - Math.floor(v);
};

// ------------------------------------------------------------------ Living room
const WallClock: React.FC<{x: number; y: number; r?: number; pulse?: number}> = ({x, y, r = 92, pulse = 0}) => {
  const frame = useCurrentFrame();
  const sec = (frame / 30) * 6;
  const k = 1 + 0.12 * pulse;
  return (
    <svg width={r * 2.6} height={r * 2.6} viewBox="-130 -130 260 260" style={{position: 'absolute', left: x - r * 1.3, top: y - r * 1.3, overflow: 'visible', transform: `scale(${k}) rotate(${pulse * Math.sin(frame * 1.3) * 6}deg)`}}>
      <g transform={`scale(${r / 92})`}>
        <circle cx={0} cy={6} r={96} fill="rgba(43,34,51,0.2)" />
        <circle cx={0} cy={0} r={92} fill="#2A9D8F" stroke={OUT} strokeWidth={SW} />
        <circle cx={0} cy={0} r={74} fill="#FFF8E7" stroke={OUT} strokeWidth={4} />
        {Array.from({length: 12}).map((_, i) => {
          const a = (i * Math.PI) / 6;
          const big = i % 3 === 0;
          return <line key={i} x1={Math.sin(a) * (big ? 54 : 60)} y1={-Math.cos(a) * (big ? 54 : 60)} x2={Math.sin(a) * 68} y2={-Math.cos(a) * 68} stroke={OUT} strokeWidth={big ? 6 : 3.5} strokeLinecap="round" />;
        })}
        {/* 10:00 */}
        <line x1={0} y1={0} x2={Math.sin((-60 * Math.PI) / 180) * 36} y2={-Math.cos((-60 * Math.PI) / 180) * 36} stroke={OUT} strokeWidth={9} strokeLinecap="round" />
        <line x1={0} y1={0} x2={0} y2={-56} stroke={OUT} strokeWidth={6} strokeLinecap="round" />
        <line x1={0} y1={8} x2={Math.sin((sec * Math.PI) / 180) * 58} y2={-Math.cos((sec * Math.PI) / 180) * 58} stroke="#FF5D73" strokeWidth={3} strokeLinecap="round" />
        <circle cx={0} cy={0} r={7} fill={OUT} />
      </g>
    </svg>
  );
};

const NightPane: React.FC<{w: number; h: number; frame: number; low?: boolean}> = ({w, h, frame, low}) => (
  <>
    <defs>
      <linearGradient id="np" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#141B4D" />
        <stop offset="1" stopColor="#2E3F8F" />
      </linearGradient>
    </defs>
    <rect x={0} y={0} width={w} height={h} fill="url(#np)" />
    {Array.from({length: 14}).map((_, i) => (
      <circle key={i} cx={20 + rnd(i) * (w - 40)} cy={14 + rnd(i + 40) * h * 0.45} r={2 + rnd(i + 7) * 2.5} fill="#FFF4B8" opacity={0.35 + 0.65 * Math.abs(Math.sin(frame / 14 + i))} />
    ))}
    <circle cx={w * 0.76} cy={h * 0.2} r={Math.min(w, h) * 0.11} fill="#FFF1A8" />
    <circle cx={w * 0.76 + Math.min(w, h) * 0.06} cy={h * 0.2 - Math.min(w, h) * 0.03} r={Math.min(w, h) * 0.1} fill="#1A2560" />
    {Array.from({length: 7}).map((_, i) => {
      const bw = w / 6.2;
      const bx = i * bw * 0.95 - 10;
      const bh = low ? h * (0.13 + rnd(i + 3) * 0.08) : h * (0.28 + rnd(i + 3) * 0.3);
      return (
        <g key={i}>
          <rect x={bx} y={h - bh} width={bw * 0.9} height={bh} fill={i % 2 ? '#0E1440' : '#121A4E'} />
          {Array.from({length: 6}).map((__, k) => {
            const on = rnd(i * 13 + k) > 0.45 && !(k === 2 && Math.floor(frame / 40 + i) % 3 === 0);
            return on ? <rect key={k} x={bx + 8 + (k % 2) * (bw * 0.42)} y={h - bh + 14 + Math.floor(k / 2) * 30} width={bw * 0.26} height={14} rx={2} fill="#FFD66B" /> : null;
          })}
        </g>
      );
    })}
  </>
);

/** Cosy living room at night. `door` 0..1 opens the door on the right. `clockPulse` 0..1 wobbles the clock. */
export const Room: React.FC<{door?: number; clockPulse?: number; dim?: number}> = ({door = 0, clockPulse = 0, dim = 0}) => {
  const frame = useCurrentFrame();
  const flick = 0.92 + 0.08 * Math.sin(frame / 7) * Math.sin(frame / 3.3);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{backgroundImage: 'linear-gradient(180deg, #D98C4E 0%, #EDB273 45%, #F4C88E 76%)'}} />
      <AbsoluteFill style={{backgroundImage: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.07) 0 26px, transparent 26px 70px)'}} />
      <AbsoluteFill style={{opacity: flick, backgroundImage: 'radial-gradient(circle at 14% 46%, rgba(255,236,170,0.85) 0%, rgba(255,214,130,0.35) 22%, transparent 44%)'}} />
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {/* window with curtains */}
        <rect x={72} y={292} width={406} height={496} rx={14} fill="#FFF1D6" stroke={OUT} strokeWidth={SW} />
        <svg x={92} y={312} width={366} height={456}>
          <NightPane w={366} h={456} frame={frame} />
        </svg>
        <rect x={92} y={312} width={366} height={456} fill="none" stroke={OUT} strokeWidth={4} />
        <path d="M275,312 L275,768 M92,540 L458,540" stroke="#FFF1D6" strokeWidth={14} />
        <path d="M275,312 L275,768 M92,540 L458,540" stroke={OUT} strokeWidth={3} opacity={0.4} />
        <rect x={60} y={782} width={430} height={26} rx={8} fill="#FFF1D6" stroke={OUT} strokeWidth={5} />
        <path d={`M52,270 Q${120 + Math.sin(frame / 20) * 4},520 92,820 L52,820 Z`} fill="#1F8A80" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
        <path d={`M498,270 Q${430 + Math.sin(frame / 20 + 1) * 4},520 458,820 L498,820 Z`} fill="#1F8A80" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
        <rect x={40} y={258} width={470} height={20} rx={10} fill="#7A4A2A" stroke={OUT} strokeWidth={5} />
        {/* calendar */}
        <g transform={`translate(842 318) rotate(${Math.sin(frame / 25) * 1.5} 75 0)`}>
          <rect x={0} y={0} width={150} height={176} rx={10} fill="#FFFDF5" stroke={OUT} strokeWidth={5} />
          <rect x={0} y={0} width={150} height={44} rx={10} fill="#FF5D73" stroke={OUT} strokeWidth={5} />
          <circle cx={40} cy={4} r={7} fill={OUT} />
          <circle cx={110} cy={4} r={7} fill={OUT} />
          {Array.from({length: 15}).map((_, i) => (
            <rect key={i} x={16 + (i % 5) * 25} y={62 + Math.floor(i / 5) * 34} width={16} height={16} rx={3} fill={i === 8 ? '#FFB938' : '#E3D9C6'} stroke={i === 8 ? OUT : 'none'} strokeWidth={3} />
          ))}
        </g>
        {/* door */}
        <rect x={812} y={852} width={226} height={632} rx={8} fill="#5E3620" stroke={OUT} strokeWidth={SW} />
        <svg x={826} y={866} width={198} height={612}>
          <NightPane w={198} h={612} frame={frame} />
        </svg>
        <g transform={`translate(826 866) scale(${1 - 0.82 * door} 1)`}>
          <rect x={0} y={0} width={198} height={612} fill="#B36B3C" stroke={OUT} strokeWidth={5} />
          <rect x={26} y={30} width={146} height={230} rx={8} fill="#A25E32" stroke={OUT} strokeWidth={4} />
          <rect x={26} y={300} width={146} height={270} rx={8} fill="#A25E32" stroke={OUT} strokeWidth={4} />
          <circle cx={172} cy={320} r={11} fill="#F2C14E" stroke={OUT} strokeWidth={4} />
        </g>
        {/* framed art */}
        <rect x={560} y={640} width={190} height={150} rx={8} fill="#FFF8E7" stroke={OUT} strokeWidth={SW} />
        <circle cx={655} cy={715} r={42} fill="#FFB938" stroke={OUT} strokeWidth={4} />
        {Array.from({length: 8}).map((_, i) => (
          <circle key={i} cx={655 + Math.cos((i * Math.PI) / 4) * 42} cy={715 + Math.sin((i * Math.PI) / 4) * 42} r={11} fill="#2A9D8F" stroke={OUT} strokeWidth={3} />
        ))}
        <circle cx={655} cy={715} r={14} fill="#FF5D73" stroke={OUT} strokeWidth={3} />
        {/* skirting + floor */}
        <rect x={0} y={1470} width={1080} height={22} fill="#7A4A2A" />
        <rect x={0} y={1490} width={1080} height={430} fill="#A0623A" />
        {Array.from({length: 6}).map((_, i) => (
          <line key={i} x1={0} y1={1540 + i * 70} x2={1080} y2={1540 + i * 70} stroke="#8A5130" strokeWidth={4} />
        ))}
        {Array.from({length: 14}).map((_, i) => (
          <line key={`v${i}`} x1={(i * 173 + (i % 2) * 90) % 1080} y1={1490 + (i % 6) * 70} x2={(i * 173 + (i % 2) * 90) % 1080} y2={1540 + (i % 6) * 70} stroke="#8A5130" strokeWidth={4} />
        ))}
        <ellipse cx={540} cy={1710} rx={490} ry={140} fill="#C9553A" stroke={OUT} strokeWidth={SW} />
        <ellipse cx={540} cy={1710} rx={430} ry={104} fill="none" stroke="#FFE3B0" strokeWidth={8} strokeDasharray="22 16" />
        <ellipse cx={540} cy={1710} rx={300} ry={62} fill="#2A9D8F" stroke={OUT} strokeWidth={4} />
        {/* floor lamp */}
        <rect x={142} y={900} width={14} height={580} fill="#3A2F45" />
        <ellipse cx={149} cy={1480} rx={60} ry={14} fill="#3A2F45" />
        <path d="M70,900 L228,900 L196,800 L102,800 Z" fill="#FFD66B" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M80,890 L218,890" stroke="#FFF3B8" strokeWidth={8} opacity={flick} />
        {/* sofa */}
        <rect x={240} y={1150} width={540} height={200} rx={50} fill="#23807A" stroke={OUT} strokeWidth={SW} />
        <path d="M510,1170 L510,1330" stroke="#1A6964" strokeWidth={6} />
        <rect x={286} y={1206} width={130} height={110} rx={30} fill="#FFB938" stroke={OUT} strokeWidth={5} transform="rotate(-10 350 1260)" />
        <rect x={610} y={1206} width={130} height={110} rx={30} fill="#FF8A80" stroke={OUT} strokeWidth={5} transform="rotate(9 676 1260)" />
        <rect x={250} y={1316} width={520} height={98} rx={30} fill="#2A9D8F" stroke={OUT} strokeWidth={SW} />
        <rect x={204} y={1236} width={84} height={200} rx={36} fill="#23807A" stroke={OUT} strokeWidth={SW} />
        <rect x={732} y={1236} width={84} height={200} rx={36} fill="#23807A" stroke={OUT} strokeWidth={SW} />
        <rect x={250} y={1430} width={22} height={50} rx={6} fill="#5E3620" stroke={OUT} strokeWidth={4} />
        <rect x={748} y={1430} width={22} height={50} rx={6} fill="#5E3620" stroke={OUT} strokeWidth={4} />
        {/* plant */}
        <g transform={`rotate(${Math.sin(frame / 22) * 1.5} 80 1480)`}>
          {[
            [-50, -150, -30],
            [30, -170, 25],
            [-10, -200, -5],
            [-70, -100, -60],
            [50, -110, 55],
          ].map(([dx, dy, rot], i) => (
            <ellipse key={i} cx={80 + dx} cy={1400 + dy * 0.6} rx={26} ry={62} fill={i % 2 ? '#3DBE6B' : '#2FA05A'} stroke={OUT} strokeWidth={5} transform={`rotate(${rot} ${80 + dx} ${1400 + dy * 0.6})`} />
          ))}
        </g>
        <path d="M30,1370 L130,1370 L118,1484 L42,1484 Z" fill="#D9653B" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
        <rect x={24} y={1360} width={112} height={24} rx={8} fill="#E8774A" stroke={OUT} strokeWidth={5} />
      </svg>
      <WallClock x={660} y={430} pulse={clockPulse} />
      {dim > 0 ? <AbsoluteFill style={{background: '#1B1030', opacity: dim}} /> : null}
    </AbsoluteFill>
  );
};

/** Dark night-window backdrop (for the CTA): sky, moon, skyline, window bars, curtains. */
export const NightWindow: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <NightPane w={1080} h={1920} frame={frame} low />
        <rect x={0} y={0} width={1080} height={1920} fill="#0B0F30" opacity={0.3} />
        <path d="M0,1450 L1080,1450" stroke="#2B2246" strokeWidth={26} opacity={0.8} />
        <path d={`M0,0 L150,0 Q${100 + Math.sin(frame / 20) * 6},900 160,1920 L0,1920 Z`} fill="#155E58" stroke={OUT} strokeWidth={SW} />
        <path d={`M1080,0 L930,0 Q${980 + Math.sin(frame / 20 + 1) * 6},900 920,1920 L1080,1920 Z`} fill="#155E58" stroke={OUT} strokeWidth={SW} />
        <rect x={0} y={1790} width={1080} height={130} fill="#3B2440" />
        <rect x={0} y={1780} width={1080} height={20} fill="#5E3620" />
      </svg>
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ Top-down city map
const RIVER: Pt[] = [
  [1160, 620],
  [980, 740],
  [900, 960],
  [780, 1150],
  [580, 1320],
  [340, 1490],
  [130, 1630],
  [-80, 1760],
];
const smoothOpen = (pts: Pt[]) => {
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const m = [(pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2];
    d += ` Q${pts[i][0]},${pts[i][1]} ${m[0]},${m[1]}`;
  }
  const l = pts[pts.length - 1];
  return d + ` L${l[0]},${l[1]}`;
};
const RIVER_D = smoothOpen(RIVER);
const H_ROADS = [440, 790, 1180, 1590];
const V_ROADS = [250, 650, 930];
const PARKS: [number, number, number][] = [
  [150, 590, 105],
  [830, 420, 95],
  [880, 1430, 120],
  [560, 1040, 62],
];
const nearRiver = (x: number, y: number) => {
  for (let i = 0; i < RIVER.length - 1; i++) {
    for (let t = 0; t <= 1; t += 0.1) {
      const px = RIVER[i][0] + (RIVER[i + 1][0] - RIVER[i][0]) * t;
      const py = RIVER[i][1] + (RIVER[i + 1][1] - RIVER[i][1]) * t;
      if (Math.hypot(px - x, py - y) < 110) return true;
    }
  }
  return false;
};
const BUILDINGS = (() => {
  const out: {x: number; y: number; w: number; h: number; c: string}[] = [];
  const cols = ['#FFD6A5', '#FDB6C2', '#BDE0FE', '#CDEAC0', '#E7D3FF', '#FFF1A8'];
  let k = 0;
  for (let gy = 140; gy < 1900; gy += 96) {
    for (let gx = 20; gx < 1080; gx += 96) {
      k++;
      const x = gx + rnd(k) * 30;
      const y = gy + rnd(k + 500) * 30;
      const w = 44 + rnd(k + 900) * 26;
      const h = 40 + rnd(k + 1300) * 26;
      if (H_ROADS.some((r) => y + h > r - 36 && y < r + 36)) continue;
      if (V_ROADS.some((r) => x + w > r - 36 && x < r + 36)) continue;
      if (PARKS.some(([px, py, pr]) => Math.hypot(px - (x + w / 2), py - (y + h / 2)) < pr + 30)) continue;
      if (nearRiver(x + w / 2, y + h / 2)) continue;
      if (rnd(k + 77) < 0.22) continue;
      out.push({x, y, w, h, c: cols[k % cols.length]});
    }
  }
  return out;
})();

/** Full-frame cartoon city map, seen from above (1080×1920). */
export const CityMap: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
      <rect x={0} y={0} width={1080} height={1920} fill="#F3EDD6" />
      {PARKS.map(([x, y, r], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={r} fill="#A9DC8F" stroke="#7FBF6A" strokeWidth={6} />
          {Array.from({length: 5}).map((_, k) => (
            <circle key={k} cx={x + Math.cos(k * 1.3 + i) * r * 0.55} cy={y + Math.sin(k * 1.3 + i) * r * 0.55} r={14} fill="#5DB86A" stroke={OUT} strokeWidth={3} />
          ))}
        </g>
      ))}
      <path d={RIVER_D} stroke="#6FC3E8" strokeWidth={128} fill="none" strokeLinecap="round" />
      <path d={RIVER_D} stroke="#9ED8F2" strokeWidth={100} fill="none" strokeLinecap="round" />
      <path d={RIVER_D} stroke="#D3F0FB" strokeWidth={6} fill="none" strokeDasharray="30 50" strokeDashoffset={-frame * 1.2} />
      {H_ROADS.map((y, i) => (
        <g key={`h${i}`}>
          <path d={`M-20,${y} Q540,${y + (i % 2 ? 26 : -26)} 1100,${y}`} stroke="#D8CDAA" strokeWidth={60} fill="none" />
          <path d={`M-20,${y} Q540,${y + (i % 2 ? 26 : -26)} 1100,${y}`} stroke="#fff" strokeWidth={46} fill="none" />
          <path d={`M-20,${y} Q540,${y + (i % 2 ? 26 : -26)} 1100,${y}`} stroke="#FFD66B" strokeWidth={4} fill="none" strokeDasharray="24 22" />
        </g>
      ))}
      {V_ROADS.map((x, i) => (
        <g key={`v${i}`}>
          <path d={`M${x},-20 Q${x + (i % 2 ? 24 : -24)},960 ${x},1940`} stroke="#D8CDAA" strokeWidth={60} fill="none" />
          <path d={`M${x},-20 Q${x + (i % 2 ? 24 : -24)},960 ${x},1940`} stroke="#fff" strokeWidth={46} fill="none" />
          <path d={`M${x},-20 Q${x + (i % 2 ? 24 : -24)},960 ${x},1940`} stroke="#FFD66B" strokeWidth={4} fill="none" strokeDasharray="24 22" />
        </g>
      ))}
      {BUILDINGS.map((b, i) => (
        <g key={i}>
          <rect x={b.x + 5} y={b.y + 7} width={b.w} height={b.h} rx={8} fill="rgba(43,34,51,0.18)" />
          <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={8} fill={b.c} stroke={OUT} strokeWidth={3.5} />
          <rect x={b.x + 8} y={b.y + 8} width={b.w - 16} height={b.h * 0.3} rx={4} fill="#fff" opacity={0.45} />
        </g>
      ))}
    </svg>
  );
};

/** Pulsing blue "you are here" dot (centre x, y). */
export const BlueDot: React.FC<{x: number; y: number; s?: number; big?: number}> = ({x, y, s = 1, big = 0}) => {
  const frame = useCurrentFrame();
  const k = s * (1 + 0.5 * big);
  return (
    <svg width={240 * k} height={240 * k} viewBox="-120 -120 240 240" style={{position: 'absolute', left: x - 120 * k, top: y - 120 * k, overflow: 'visible'}}>
      {[0, 1].map((i) => {
        const t = ((frame + i * 22) % 44) / 44;
        return <circle key={i} cx={0} cy={0} r={22 + t * 70} fill="#3D7BFF" opacity={(1 - t) * 0.35} />;
      })}
      <circle cx={0} cy={0} r={34} fill="rgba(61,123,255,0.25)" />
      <circle cx={0} cy={0} r={22} fill="#3D7BFF" stroke="#fff" strokeWidth={7} />
      <circle cx={0} cy={0} r={29} fill="none" stroke={OUT} strokeWidth={3} />
    </svg>
  );
};

// ------------------------------------------------------------------ India board
const INDIA_PTS: Pt[] = [
  [230, 10],
  [300, 22],
  [330, 70],
  [300, 120],
  [292, 160],
  [350, 195],
  [420, 225],
  [490, 240],
  [530, 230],
  [572, 212],
  [598, 245],
  [576, 288],
  [540, 300],
  [512, 284],
  [492, 304],
  [472, 334],
  [442, 362],
  [402, 412],
  [362, 472],
  [338, 540],
  [304, 620],
  [272, 690],
  [246, 640],
  [226, 560],
  [206, 470],
  [186, 412],
  [150, 388],
  [100, 382],
  [58, 346],
  [96, 314],
  [150, 300],
  [120, 250],
  [150, 200],
  [200, 160],
  [196, 100],
  [200, 50],
];
export const inIndia = (x: number, y: number) => {
  let inside = false;
  for (let i = 0, j = INDIA_PTS.length - 1; i < INDIA_PTS.length; j = i++) {
    const [xi, yi] = INDIA_PTS[i];
    const [xj, yj] = INDIA_PTS[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
};
/** Tiny restaurant dots inside India (600×700 coordinates). */
export const INDIA_DOTS: Pt[] = (() => {
  const out: Pt[] = [];
  let seed = 12345;
  const lcg = () => {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    return seed / 2147483648;
  };
  let k = 0;
  while (out.length < 230 && k < 6000) {
    k++;
    const x = 40 + lcg() * 560;
    const y = 10 + lcg() * 680;
    if (!inIndia(x, y)) continue;
    // keep a little margin from the coast line
    if (!inIndia(x + 10, y) || !inIndia(x - 10, y) || !inIndia(x, y + 10) || !inIndia(x, y - 10)) continue;
    out.push([x, y]);
  }
  return out;
})();
const DOT_COLORS = ['#FF5D73', '#FF8A3D', '#FFB938', '#B04BFF', '#2EC4B6'];

/** Sea + India shape in a 600×700 box placed at (x, y) with scale s; tiny dots pop from `dotsAt`. */
export const IndiaBoard: React.FC<{x: number; y: number; s: number; dotsAt?: number; dotOpacity?: number; children?: React.ReactNode}> = ({x, y, s, dotsAt, dotOpacity = 1, children}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #8FD3F0, #B9E6F7 60%, #A6DDF4)'}} />
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {Array.from({length: 18}).map((_, i) => {
          const wx = ((i * 233 + frame * 0.6) % 1180) - 60;
          const wy = 240 + ((i * 397) % 1600);
          return <path key={i} d={`M${wx},${wy} q15,-12 30,0 q15,12 30,0`} stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6} />;
        })}
        <g transform={`translate(${x} ${y}) scale(${s})`}>
          <path d={INDIA_PATH} fill="rgba(43,34,51,0.22)" transform="translate(8 14)" />
          <path d={INDIA_PATH} fill="#D8EFB8" stroke={OUT} strokeWidth={SW / s} strokeLinejoin="round" />
          <path d={INDIA_PATH} fill="none" stroke="#F4FBE6" strokeWidth={9} transform="translate(300 350) scale(0.92) translate(-300 -350)" opacity={0.8} />
          {dotsAt !== undefined
            ? INDIA_DOTS.map(([dx, dy], i) => {
                const a = dotsAt + (i % 60) * 0.9 + Math.floor(i / 60) * 2;
                if (frame < a) return null;
                const sc = Math.min(1, (frame - a) / 5) * (1 + 0.4 * Math.max(0, 1 - (frame - a) / 8));
                return <circle key={i} cx={dx} cy={dy} r={5.5 * sc} fill={DOT_COLORS[i % DOT_COLORS.length]} stroke={OUT} strokeWidth={2} opacity={dotOpacity} />;
              })
            : null}
          {children}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/** Small helper label (HTML) used on maps. */
export const MapTag: React.FC<{x: number; y: number; bg?: string; size?: number; children: React.ReactNode; scale?: number}> = ({x, y, bg = '#fff', size = 34, children, scale = 1}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      transform: `translate(-50%, -50%) scale(${scale})`,
      background: bg,
      border: `5px solid ${OUT}`,
      borderRadius: 18,
      padding: '4px 16px',
      fontFamily: HEAD,
      fontWeight: 700,
      fontSize: size,
      color: OUT,
      whiteSpace: 'nowrap',
      boxShadow: `0 6px 0 rgba(43,34,51,0.3)`,
    }}
  >
    {children}
  </div>
);
