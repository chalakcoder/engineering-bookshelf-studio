import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {HEAD} from '../../common';
import {clamp, prog} from '../kit';
import {OUT, SW, squash} from './Toon';

/**
 * Third cartoon world: Mummy's kitchen at night, Arjun's night "war room", and the cloud
 * (sky platforms for Availability Zones, an Auto Scaling group boundary, gauges and meters).
 */

const rnd = (i: number) => {
  const v = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
};

// ------------------------------------------------------------------ clock
/** Analog wall clock; `minutes` since midnight (float ok). Centre (x, y). */
export const Clock3: React.FC<{x: number; y: number; r?: number; minutes: number; pulse?: number; face?: string; svg?: boolean}> = ({x, y, r = 100, minutes, pulse = 0, face = '#FFFDF2', svg}) => {
  const frame = useCurrentFrame();
  const hA = ((minutes / 60) % 12) * 30;
  const mA = (minutes % 60) * 6;
  const sA = (frame * 12) % 360;
  const k = 1 + 0.12 * pulse;
  const hand = (ang: number, len: number, w: number, c: string) => <line x1={0} y1={0} x2={Math.sin((ang * Math.PI) / 180) * len} y2={-Math.cos((ang * Math.PI) / 180) * len} stroke={c} strokeWidth={w} strokeLinecap="round" />;
  const g = (
    <g transform={`translate(${x} ${y}) scale(${k}) rotate(${Math.sin(frame / 3) * 3 * pulse})`}>
      <circle r={r + 12} fill="#E8475F" stroke={OUT} strokeWidth={SW} />
      <circle r={r} fill={face} stroke={OUT} strokeWidth={4} />
      {Array.from({length: 12}).map((_, i) => (
        <line key={i} x1={Math.sin((i * Math.PI) / 6) * r * 0.78} y1={-Math.cos((i * Math.PI) / 6) * r * 0.78} x2={Math.sin((i * Math.PI) / 6) * r * 0.9} y2={-Math.cos((i * Math.PI) / 6) * r * 0.9} stroke={OUT} strokeWidth={i % 3 ? 4 : 8} strokeLinecap="round" />
      ))}
      <text x={0} y={-r * 0.48} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={r * 0.3} fill={OUT}>
        12
      </text>
      {hand(hA, r * 0.48, 11, OUT)}
      {hand(mA, r * 0.72, 8, OUT)}
      {hand(sA, r * 0.78, 4, '#E8475F')}
      <circle r={9} fill={OUT} />
    </g>
  );
  if (svg) return g;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      {g}
    </svg>
  );
};

// ------------------------------------------------------------------ pressure cooker
/** Pressure cooker; bottom-centre (x, y). `whistle` 0..1 lifts the weight and puffs steam. */
export const Cooker: React.FC<{x: number; y: number; s?: number; whistle?: number; svg?: boolean; label?: boolean}> = ({x, y, s = 1, whistle = 0, svg}) => {
  const frame = useCurrentFrame();
  const jig = whistle > 0 ? Math.sin(frame * 2.2) * 6 * whistle : 0;
  const g = (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={96} ry={12} fill="rgba(43,34,51,0.25)" />
      <path d="M-86,-112 L86,-112 L80,-10 Q0,8 -80,-10 Z" fill="#D7DDEA" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M-70,-96 L-66,-24" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.75} />
      <path d="M50,-96 L48,-24" stroke="#AEB7CC" strokeWidth={8} strokeLinecap="round" />
      <ellipse cx={0} cy={-114} rx={92} ry={20} fill="#C3CADB" stroke={OUT} strokeWidth={SW} />
      <ellipse cx={0} cy={-120} rx={60} ry={12} fill="#AEB7CC" stroke={OUT} strokeWidth={4} />
      <rect x={70} y={-130} width={140} height={26} rx={13} fill="#2B2233" stroke={OUT} strokeWidth={4} transform="rotate(-6 70 -118)" />
      <rect x={-150} y={-118} width={70} height={18} rx={9} fill="#2B2233" stroke={OUT} strokeWidth={4} />
      <g transform={`translate(0 ${-136 - 14 * whistle}) rotate(${jig})`}>
        <rect x={-8} y={-30} width={16} height={30} rx={4} fill="#3B3550" stroke={OUT} strokeWidth={4} />
        <circle cx={0} cy={-34} r={12} fill="#3B3550" stroke={OUT} strokeWidth={4} />
      </g>
      {whistle > 0.05
        ? [0, 1, 2, 3].map((i) => {
            const t = ((frame + i * 8) % 32) / 32;
            return <circle key={i} cx={Math.sin(t * 7 + i) * 26} cy={-180 - t * 150} r={(18 + t * 30) * whistle} fill="#fff" stroke={OUT} strokeWidth={4} opacity={(1 - t) * 0.95} />;
          })
        : null}
    </g>
  );
  if (svg) return g;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      {g}
    </svg>
  );
};

// ------------------------------------------------------------------ kitchen
const NightSky: React.FC<{x: number; y: number; w: number; h: number; frame: number}> = ({x, y, w, h, frame}) => (
  <g>
    <defs>
      <linearGradient id="k3sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#141A4D" />
        <stop offset="1" stopColor="#3C3592" />
      </linearGradient>
    </defs>
    <rect x={x} y={y} width={w} height={h} fill="url(#k3sky)" />
    {Array.from({length: 14}).map((_, i) => (
      <circle key={i} cx={x + rnd(i) * w} cy={y + rnd(i + 30) * h * 0.8} r={2.5 + rnd(i + 7) * 3} fill="#FFF4B8" opacity={0.35 + 0.65 * Math.abs(Math.sin(frame / 11 + i))} />
    ))}
    <circle cx={x + w * 0.7} cy={y + h * 0.26} r={42} fill="#FFF1B8" stroke={OUT} strokeWidth={4} />
    <circle cx={x + w * 0.7 + 20} cy={y + h * 0.26 - 10} r={38} fill="url(#k3sky)" />
    {/* rooftops far away (low, simple) */}
    <path d={`M${x},${y + h} L${x},${y + h - 70} L${x + 70},${y + h - 70} L${x + 70},${y + h - 110} L${x + 150},${y + h - 110} L${x + 150},${y + h - 60} L${x + 230},${y + h - 60} L${x + 230},${y + h - 95} L${x + w},${y + h - 95} L${x + w},${y + h} Z`} fill="#241F5C" />
    {[
      [30, 50],
      [100, 85],
      [180, 45],
      [260, 75],
    ].map(([dx, dy], i) => (
      <rect key={i} x={x + dx} y={y + h - dy} width={14} height={16} fill="#FFD84A" opacity={(Math.floor(frame / 40) + i) % 4 ? 0.9 : 0.3} />
    ))}
  </g>
);

export const Kitchen: React.FC<{minutes?: number; clockPulse?: number; whistle?: number; dim?: number; clock?: boolean; morning?: number}> = ({minutes = 719, clockPulse = 0, whistle = 0, dim = 0, clock = true, morning = 0}) => {
  const frame = useCurrentFrame();
  const flick = 0.9 + 0.1 * Math.sin(frame / 5) * Math.sin(frame / 2.7);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{backgroundImage: 'linear-gradient(180deg, #F6DFA8 0%, #F1CF8A 60%, #E9BE73 100%)'}} />
      <AbsoluteFill style={{opacity: flick, backgroundImage: 'radial-gradient(ellipse at 50% 12%, rgba(255,255,255,0.75) 0%, rgba(255,255,240,0.25) 30%, transparent 55%)'}} />
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {/* tube light */}
        <rect x={290} y={258} width={500} height={14} rx={7} fill="#B9B4C4" stroke={OUT} strokeWidth={4} />
        <rect x={300} y={270} width={480} height={26} rx={13} fill="#FFFFFF" stroke={OUT} strokeWidth={5} opacity={0.6 + 0.4 * flick} />
        {/* window */}
        <rect x={80} y={330} width={350} height={420} rx={12} fill="#7FD3C4" stroke={OUT} strokeWidth={SW} />
        <NightSky x={98} y={348} w={314} h={384} frame={frame} />
        {morning > 0 ? (
          <g opacity={morning}>
            <rect x={98} y={348} width={314} height={384} fill="#A8E2FF" />
            <circle cx={330} cy={560} r={46} fill="#FFD84A" stroke={OUT} strokeWidth={4} />
            <path d="M98,732 L98,660 L170,660 L170,620 L250,620 L250,670 L330,670 L330,640 L412,640 L412,732 Z" fill="#7C8BD9" />
          </g>
        ) : null}
        <path d="M255,348 L255,732 M98,540 L412,540" stroke="#7FD3C4" strokeWidth={12} />
        <rect x={98} y={348} width={314} height={384} fill="none" stroke={OUT} strokeWidth={4} />
        <path d={`M86,336 L424,336 L424,420 Q${340 + Math.sin(frame / 18) * 6},450 255,420 Q${170 + Math.sin(frame / 18 + 1) * 6},450 86,420 Z`} fill="#FF8A5B" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
        {Array.from({length: 7}).map((_, i) => (
          <circle key={i} cx={110 + i * 48} cy={360} r={8} fill="#FFE0B0" stroke={OUT} strokeWidth={3} />
        ))}
        <rect x={66} y={744} width={378} height={22} rx={8} fill="#7FD3C4" stroke={OUT} strokeWidth={5} />
        <rect x={120} y={714} width={46} height={34} rx={6} fill="#E8774A" stroke={OUT} strokeWidth={4} />
        <path d="M143,714 q-16,-30 -4,-46 M143,714 q14,-28 24,-36 M143,714 q2,-30 0,-50" stroke="#2FA05A" strokeWidth={8} fill="none" strokeLinecap="round" />
        {/* calendar */}
        <g transform={`translate(470 340) rotate(${Math.sin(frame / 25) * 1.5} 70 0)`}>
          <rect x={0} y={0} width={140} height={170} rx={10} fill="#FFFDF5" stroke={OUT} strokeWidth={5} />
          <rect x={0} y={0} width={140} height={42} rx={10} fill="#3D7BFF" stroke={OUT} strokeWidth={5} />
          <circle cx={36} cy={4} r={7} fill={OUT} />
          <circle cx={104} cy={4} r={7} fill={OUT} />
          {Array.from({length: 15}).map((_, i) => (
            <rect key={i} x={14 + (i % 5) * 24} y={58 + Math.floor(i / 5) * 34} width={16} height={16} rx={3} fill="#E3D9C6" />
          ))}
          <circle cx={70} cy={100} r={17} fill="none" stroke="#E8243C" strokeWidth={5} />
        </g>
        {/* hanging ladles under the window */}
        <rect x={80} y={806} width={380} height={12} rx={6} fill="#AEB7CC" stroke={OUT} strokeWidth={4} />
        {Array.from({length: 5}).map((_, i) => {
          const cx = 116 + i * 76;
          const sw = Math.sin(frame / 14 + i) * 4;
          return (
            <g key={i} transform={`rotate(${sw} ${cx} 812)`}>
              <line x1={cx} y1={812} x2={cx} y2={900 + (i % 2) * 20} stroke={OUT} strokeWidth={12} strokeLinecap="round" />
              <line x1={cx} y1={812} x2={cx} y2={900 + (i % 2) * 20} stroke="#D7DDEA" strokeWidth={5} strokeLinecap="round" />
              {i % 2 ? <ellipse cx={cx} cy={940} rx={24} ry={20} fill="#D7DDEA" stroke={OUT} strokeWidth={5} /> : <rect x={cx - 16} y={900} width={32} height={40} rx={8} fill="#D7DDEA" stroke={OUT} strokeWidth={5} />}
              <path d={`M${cx - 8},${i % 2 ? 932 : 908} l6,0`} stroke="#fff" strokeWidth={5} strokeLinecap="round" />
            </g>
          );
        })}
        {/* steel plate rack */}
        <rect x={560} y={812} width={420} height={170} rx={14} fill="none" stroke={OUT} strokeWidth={6} />
        <line x1={560} y1={940} x2={980} y2={940} stroke={OUT} strokeWidth={6} />
        {Array.from({length: 6}).map((_, i) => (
          <g key={i}>
            <circle cx={610 + i * 46} cy={880} r={44} fill="#E1E6F0" stroke={OUT} strokeWidth={5} />
            <circle cx={610 + i * 46} cy={880} r={30} fill="none" stroke="#AEB7CC" strokeWidth={4} />
          </g>
        ))}
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${878 + i * 30},${872} L${900 + i * 30},${872} L${896 + i * 30},${936} L${882 + i * 30},${936} Z`} fill="#D7DDEA" stroke={OUT} strokeWidth={4} />
        ))}
        {/* backsplash tiles */}
        <rect x={0} y={1000} width={1080} height={270} fill="#DDF1F7" />
        {Array.from({length: 13}).map((_, i) => (
          <line key={`tv${i}`} x1={i * 90} y1={1000} x2={i * 90} y2={1270} stroke="#9FC9D9" strokeWidth={4} />
        ))}
        {Array.from({length: 4}).map((_, i) => (
          <line key={`th${i}`} x1={0} y1={1000 + i * 90} x2={1080} y2={1000 + i * 90} stroke="#9FC9D9" strokeWidth={4} />
        ))}
        {Array.from({length: 12}).map((_, i) => (
          <circle key={`tm${i}`} cx={45 + i * 90} cy={1045 + (i % 3) * 90} r={10} fill="#5FB7D4" opacity={0.5} />
        ))}
        {/* masala jars */}
        {['#E8475F', '#FFB938', '#2FA05A'].map((c, i) => (
          <g key={c}>
            <rect x={520 + i * 56} y={1200} width={46} height={66} rx={10} fill="#E1E6F0" stroke={OUT} strokeWidth={4} />
            <rect x={526 + i * 56} y={1222} width={34} height={38} rx={6} fill={c} />
            <rect x={516 + i * 56} y={1190} width={54} height={16} rx={6} fill="#AEB7CC" stroke={OUT} strokeWidth={4} />
          </g>
        ))}
        {/* stove */}
        <rect x={700} y={1246} width={290} height={26} rx={8} fill="#2B2233" />
        {/* counter */}
        <rect x={0} y={1266} width={1080} height={36} fill="#5E4E6E" stroke={OUT} strokeWidth={5} />
        {Array.from({length: 18}).map((_, i) => (
          <circle key={`g${i}`} cx={rnd(i + 3) * 1080} cy={1276 + rnd(i + 9) * 18} r={3} fill="#8A7AA0" />
        ))}
        <rect x={0} y={1302} width={1080} height={620} fill="#C0743E" />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x={20 + i * 266} y={1330} width={240} height={560} rx={14} fill="#D58B52" stroke={OUT} strokeWidth={5} />
            <rect x={i % 2 ? 40 + i * 266 : 214 + i * 266} y={1420} width={14} height={90} rx={7} fill="#F2C14E" stroke={OUT} strokeWidth={3} />
          </g>
        ))}
      </svg>
      <Cooker x={845} y={1250} s={0.95} whistle={whistle} />
      {clock ? <Clock3 x={800} y={460} r={100} minutes={minutes} pulse={clockPulse} /> : null}
      {dim > 0 ? <AbsoluteFill style={{background: '#1B1030', opacity: dim}} /> : null}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ war room
/** Night office: a big wall screen (live traffic graph + clock), sticky notes, desk, plant. */
export const WarRoom: React.FC<{graph?: number; level?: number; clock?: string; dim?: number}> = ({graph = 1, level = 0.3, clock = '11:42 PM', dim = 0}) => {
  const frame = useCurrentFrame();
  const n = 40;
  const pts = Array.from({length: n}).map((_, i) => {
    const t = i + frame / 6;
    const v = 0.18 + 0.08 * Math.sin(t * 0.7) + 0.05 * Math.sin(t * 1.9) + level * (i / n) ** 2 * 0.9;
    return [100 + (i / (n - 1)) * 880, 760 - Math.min(0.95, v) * 400];
  });
  const d = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{backgroundImage: 'linear-gradient(180deg, #1A1C45 0%, #2B2D6B 55%, #36387E 100%)'}} />
      <AbsoluteFill style={{backgroundImage: 'repeating-linear-gradient(90deg, rgba(255,255,255,0.04) 0 4px, transparent 4px 120px)'}} />
      <AbsoluteFill style={{backgroundImage: `radial-gradient(ellipse at 50% 40%, rgba(110,140,255,${0.28 + 0.05 * Math.sin(frame / 9)}) 0%, transparent 60%)`}} />
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {/* wall screen */}
        <rect x={60} y={272} width={960} height={548} rx={30} fill="#0B0E24" stroke={OUT} strokeWidth={SW} />
        <rect x={82} y={294} width={916} height={504} rx={18} fill="#13204A" />
        {Array.from({length: 9}).map((_, i) => (
          <line key={`v${i}`} x1={100 + i * 110} y1={300} x2={100 + i * 110} y2={790} stroke="#22336A" strokeWidth={3} />
        ))}
        {Array.from({length: 5}).map((_, i) => (
          <line key={`h${i}`} x1={88} y1={360 + i * 100} x2={992} y2={360 + i * 100} stroke="#22336A" strokeWidth={3} />
        ))}
        <g opacity={graph}>
          <path d={`${d} L980,790 L100,790 Z`} fill="rgba(95,211,154,0.18)" />
          <path d={d} stroke="#5FD39A" strokeWidth={8} fill="none" strokeLinejoin="round" strokeLinecap="round" />
          <circle cx={pts[n - 1][0]} cy={pts[n - 1][1]} r={11 + 3 * Math.sin(frame / 3)} fill="#5FD39A" stroke="#fff" strokeWidth={4} />
          <text x={110} y={350} fontFamily={HEAD} fontWeight={700} fontSize={34} fill="#8FD3FF">
            LIVE TRAFFIC
          </text>
          <circle cx={340} cy={338} r={9} fill="#FF4B5C" opacity={Math.floor(frame / 10) % 2 ? 1 : 0.3} />
          <rect x={790} y={312} width={190} height={54} rx={12} fill="#0B0E24" stroke="#3A4A8A" strokeWidth={3} />
          <text x={885} y={350} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={32} fill="#FFD84A">
            {clock}
          </text>
        </g>
        {/* sticky notes */}
        {[
          {x: 90, y: 860, c: '#FFE066', t: 'deploy ✓', r: -5},
          {x: 300, y: 880, c: '#FF9EC4', t: 'on-call', r: 4},
          {x: 640, y: 858, c: '#9EF0B8', t: '☕ x3', r: -3},
          {x: 840, y: 884, c: '#9FD8FF', t: 'SALE 12:00', r: 5},
        ].map((s, i) => (
          <g key={i} transform={`rotate(${s.r + Math.sin(frame / 20 + i) * 1.2} ${s.x + 70} ${s.y})`}>
            <rect x={s.x} y={s.y} width={150} height={110} fill={s.c} stroke={OUT} strokeWidth={4} />
            <rect x={s.x + 50} y={s.y - 8} width={50} height={16} fill="rgba(255,255,255,0.6)" />
            <text x={s.x + 75} y={s.y + 66} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={26} fill={OUT}>
              {s.t}
            </text>
          </g>
        ))}
        {/* desk */}
        <rect x={0} y={1400} width={1080} height={40} fill="#B9774F" stroke={OUT} strokeWidth={5} />
        <rect x={0} y={1440} width={1080} height={480} fill="#8E5A3A" />
        <rect x={40} y={1440} width={300} height={480} fill="#7A4A2A" stroke={OUT} strokeWidth={4} />
        {/* desk lamp */}
        <path d="M110,1400 L130,1300 L200,1250" stroke={OUT} strokeWidth={10} fill="none" strokeLinecap="round" />
        <path d="M180,1230 L250,1240 L230,1290 Z" fill="#FFB938" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
        <ellipse cx={110} cy={1400} rx={40} ry={10} fill={OUT} />
        {/* plant */}
        <g transform={`rotate(${Math.sin(frame / 22) * 1.5} 960 1400)`}>
          {[
            [-40, -120, -30],
            [30, -140, 25],
            [-5, -170, -5],
            [-60, -80, -60],
            [50, -90, 55],
          ].map(([dx, dy, rot], i) => (
            <ellipse key={i} cx={960 + dx} cy={1330 + dy * 0.6} rx={22} ry={56} fill={i % 2 ? '#3DBE6B' : '#2FA05A'} stroke={OUT} strokeWidth={5} transform={`rotate(${rot} ${960 + dx} ${1330 + dy * 0.6})`} />
          ))}
        </g>
        <path d="M915,1310 L1005,1310 L995,1402 L925,1402 Z" fill="#FF7B72" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      </svg>
      {dim > 0 ? <AbsoluteFill style={{background: '#0B0E24', opacity: dim}} /> : null}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ cloud
/** Outlined fluffy cloud made of circles. Centre-bottom (x, y), width w. */
export const Fluff: React.FC<{x: number; y: number; w: number; fill?: string; svg?: boolean}> = ({x, y, w, fill = '#fff', svg}) => {
  const k = w / 300;
  const c: [number, number, number][] = [
    [-110, -40, 46],
    [-50, -78, 62],
    [30, -88, 70],
    [100, -50, 50],
    [0, -40, 60],
  ];
  const g = (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      {c.map(([cx, cy, r], i) => (
        <circle key={`o${i}`} cx={cx} cy={cy} r={r} fill={OUT} stroke={OUT} strokeWidth={SW * 2 / k} />
      ))}
      <rect x={-150} y={-46} width={300} height={46} rx={23} fill={OUT} stroke={OUT} strokeWidth={SW * 2 / k} />
      {c.map(([cx, cy, r], i) => (
        <circle key={`f${i}`} cx={cx} cy={cy} r={r} fill={fill} />
      ))}
      <rect x={-150} y={-46} width={300} height={46} rx={23} fill={fill} />
      <path d="M-60,-108 Q-30,-128 0,-118" stroke="#fff" strokeWidth={10 / k} fill="none" strokeLinecap="round" opacity={0.8} />
    </g>
  );
  if (svg) return g;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      {g}
    </svg>
  );
};

/** Sky inside the cloud: blue→indigo, drifting clouds; `morning` warms it and raises a sun. */
export const CloudSky: React.FC<{morning?: number}> = ({morning = 0}) => {
  const frame = useCurrentFrame();
  const m = morning;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{backgroundImage: 'linear-gradient(180deg, #8FD3FF 0%, #A9B8FF 45%, #7A6FE0 100%)'}} />
      {m > 0 ? <AbsoluteFill style={{opacity: m, backgroundImage: 'linear-gradient(180deg, #FFE7A8 0%, #FFC59A 50%, #FF9FA8 100%)'}} /> : null}
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,0.18) 3px, transparent 3px)', backgroundSize: '70px 70px', backgroundPosition: `${(frame * 0.4) % 70}px ${(frame * 0.2) % 70}px`}} />
      {m > 0 ? (
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
          <g transform={`translate(880 ${700 - 360 * m})`} opacity={m}>
            {Array.from({length: 12}).map((_, i) => (
              <line key={i} x1={0} y1={0} x2={Math.cos((i * Math.PI) / 6 + frame / 60) * 150} y2={Math.sin((i * Math.PI) / 6 + frame / 60) * 150} stroke="#FFD84A" strokeWidth={12} strokeLinecap="round" />
            ))}
            <circle r={86} fill="#FFD84A" stroke={OUT} strokeWidth={SW} />
            <path d="M-30,10 Q0,36 30,10" stroke={OUT} strokeWidth={6} fill="none" strokeLinecap="round" />
            <circle cx={-26} cy={-14} r={7} fill={OUT} />
            <circle cx={26} cy={-14} r={7} fill={OUT} />
          </g>
        </svg>
      ) : null}
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        {[
          [0, 330, 240, 0.5],
          [1, 620, 180, 0.8],
          [2, 1420, 300, 0.35],
          [3, 1650, 220, 0.6],
          [4, 520, 140, 1.1],
        ].map(([i, y, w, sp]) => {
          const x = ((rnd(i) * 1400 + frame * sp) % 1500) - 210;
          return (
            <g key={i} opacity={0.75}>
              <Fluff x={x} y={y} w={w} fill="#F4F6FF" svg />
            </g>
          );
        })}
        {/* fluffy cloud floor */}
        {[
          [80, 1560, 360],
          [400, 1600, 420],
          [760, 1550, 380],
          [1040, 1610, 360],
          [220, 1780, 460],
          [640, 1800, 480],
          [1000, 1820, 420],
        ].map(([x, y, w], i) => (
          <Fluff key={`fl${i}`} x={x + Math.sin(frame / 30 + i) * 10} y={y + 120 + Math.sin(frame / 22 + i * 2) * 6} w={w} fill={i < 4 ? '#E9ECFF' : '#FFFFFF'} svg />
        ))}
      </svg>
    </AbsoluteFill>
  );
};

/** Long fluffy cloud slab = an Availability Zone. Top surface at y, from x to x + w. */
export const ZonePlatform: React.FC<{x: number; y: number; w: number; label: string; enter?: number; grey?: number; size?: number}> = ({x, y, w, label, enter, grey = 0, size = 30}) => {
  const frame = useCurrentFrame();
  const [sx, sy] = enter !== undefined ? squash(frame, enter) : [1, 1];
  if (sx <= 0.01) return null;
  const n = Math.max(3, Math.round(w / 70));
  const fill = grey > 0 ? interpolate(grey, [0, 1], [0, 1], clamp) : 0;
  const col = fill > 0.5 ? '#B8B3C6' : '#FFFFFF';
  const bob = Math.sin(frame / 20 + x) * 4;
  return (
    <div style={{position: 'absolute', left: x, top: y - 30 + bob, width: w, height: 130, transform: `scale(${sx}, ${sy})`, transformOrigin: '50% 30%'}}>
      <svg width={w} height={130} viewBox={`0 0 ${w} 130`} style={{overflow: 'visible'}}>
        {Array.from({length: n}).map((_, i) => (
          <circle key={`o${i}`} cx={30 + (i * (w - 60)) / (n - 1)} cy={66 + (i % 2) * 10} r={34} fill={OUT} stroke={OUT} strokeWidth={SW * 2} />
        ))}
        <rect x={0} y={24} width={w} height={50} rx={25} fill={OUT} stroke={OUT} strokeWidth={SW * 2} />
        {Array.from({length: n}).map((_, i) => (
          <circle key={`f${i}`} cx={30 + (i * (w - 60)) / (n - 1)} cy={66 + (i % 2) * 10} r={34} fill={col} />
        ))}
        <rect x={0} y={24} width={w} height={50} rx={25} fill={col} />
        <rect x={20} y={30} width={w - 40} height={10} rx={5} fill="#DDE6FF" />
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 58, textAlign: 'center'}}>
        <span style={{display: 'inline-block', background: grey > 0.5 ? '#8C8399' : '#3D7BFF', color: '#fff', border: `4px solid ${OUT}`, borderRadius: 999, padding: '3px 16px', fontFamily: HEAD, fontWeight: 700, fontSize: size, whiteSpace: 'nowrap'}}>{label}</span>
      </div>
    </div>
  );
};

/** Dashed rounded "Auto Scaling group" boundary with a tag; draws on from `at`. */
export const AsgBox: React.FC<{x: number; y: number; w: number; h: number; at: number; label?: string; color?: string; size?: number}> = ({x, y, w, h, at: a, label = 'Auto Scaling group', color = '#FF8A3D', size = 34}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const draw = prog(frame, a, 20);
  const [sx, sy] = squash(frame, a + 10);
  const per = 2 * (w + h);
  return (
    <>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <rect x={x} y={y} width={w} height={h} rx={40} fill="rgba(255,255,255,0.16)" stroke={OUT} strokeWidth={14} strokeDasharray={`${per * draw} ${per}`} />
        <rect x={x} y={y} width={w} height={h} rx={40} fill="none" stroke={color} strokeWidth={8} strokeDasharray="26 18" strokeDashoffset={-frame * 1.5} opacity={draw} />
      </svg>
      <div style={{position: 'absolute', left: x + 30, top: y - 30, transform: `scale(${sx}, ${sy}) rotate(-2deg)`, transformOrigin: '0 50%'}}>
        <span style={{display: 'inline-block', background: color, border: `5px solid ${OUT}`, borderRadius: 999, padding: '4px 22px', fontFamily: HEAD, fontWeight: 700, fontSize: size, color: OUT, whiteSpace: 'nowrap', boxShadow: `0 6px 0 ${OUT}`}}>{label}</span>
      </div>
    </>
  );
};

/** Semicircle CPU gauge card; `value` 0..1, red zone above 0.6. Card top-left (x, y), width w. */
export const CpuGauge: React.FC<{x: number; y: number; w?: number; at: number; value: number; until?: number}> = ({x, y, w = 290, at: a, value, until}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a, until);
  if (sx <= 0.01) return null;
  const v = Math.max(0, Math.min(1, value + Math.sin(frame / 3) * 0.012));
  const ang = Math.PI * (1 - v);
  const R = 100;
  const cx = 145;
  const cy = 160;
  const arc = (a0: number, a1: number) => `M${cx + Math.cos(Math.PI * (1 - a0)) * R},${cy - Math.sin(Math.PI * (1 - a0)) * R} A${R},${R} 0 0 1 ${cx + Math.cos(Math.PI * (1 - a1)) * R},${cy - Math.sin(Math.PI * (1 - a1)) * R}`;
  const hot = v > 0.6;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, transform: `scale(${sx}, ${sy}) rotate(${hot ? Math.sin(frame * 1.6) * 1.5 : 0}deg)`}}>
      <div style={{background: '#fff', border: `${SW}px solid ${OUT}`, borderRadius: 30, boxShadow: `0 10px 0 ${OUT}`, padding: '8px 0 10px'}}>
        <svg width={290} height={190} viewBox="0 0 290 190" style={{display: 'block', margin: '0 auto'}}>
          <path d={arc(0, 0.6)} stroke="#5FD39A" strokeWidth={26} fill="none" />
          <path d={arc(0.6, 1)} stroke="#FF5D73" strokeWidth={26} fill="none" />
          <path d={arc(0, 1)} stroke={OUT} strokeWidth={4} fill="none" opacity={0.3} />
          <line x1={cx + Math.cos(Math.PI * 0.4) * (R - 22)} y1={cy - Math.sin(Math.PI * 0.4) * (R - 22)} x2={cx + Math.cos(Math.PI * 0.4) * (R + 22)} y2={cy - Math.sin(Math.PI * 0.4) * (R + 22)} stroke={OUT} strokeWidth={6} />
          <line x1={cx} y1={cy} x2={cx + Math.cos(ang) * (R - 14)} y2={cy - Math.sin(ang) * (R - 14)} stroke={OUT} strokeWidth={10} strokeLinecap="round" />
          <circle cx={cx} cy={cy} r={14} fill={hot ? '#FF5D73' : '#5FD39A'} stroke={OUT} strokeWidth={5} />
          <text x={cx + Math.cos(Math.PI * 0.4) * (R + 40)} y={cy - Math.sin(Math.PI * 0.4) * (R + 30)} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={22} fill={OUT}>
            60%
          </text>
        </svg>
        <div style={{textAlign: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: hot ? '#E8243C' : OUT, marginTop: -6}}>CPU {Math.round(v * 100)}%</div>
      </div>
    </div>
  );
};
