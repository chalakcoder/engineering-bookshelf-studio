import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {HEAD} from '../common';
import data from '../reel-cq-nearby-hi.json';
import {bump, clamp, createReel, prog, springAt} from './kit';
import {Bubble, OUT, Pill, SW, Sparkles, Stopwatch, squash} from './cartoon/Toon';
import {INDIA_PATH, inr} from './cartoon/Props';
import {Dadaji, FoodPin, Meera, PIN_COLORS, PinBuddy, Rider} from './cartoon/Cast2';
import {BlueDot, CityMap, INDIA_DOTS, IndiaBoard, MapTag, NightWindow, Room} from './cartoon/World2';

/** Curiosity reel · DDIA Ch4 · "Restaurants near me": geospatial indexes. Cartoon style, new cast (Meera + Dadaji). */
const R = createReel(data);
const {at, segFrom, Segment} = R;
export const REELCQ_NEARBY_FRAMES = R.FRAMES;

const YELLOW = '#FFD84A';
const MINT = '#7CE0A3';
const SKYB = '#8FD3FF';
const LILAC = '#C9B5FF';
const CORAL = '#FF7B72';
const PINK = '#FF8FB8';

const txt = (size: number, color = OUT): React.CSSProperties => ({
  fontFamily: HEAD,
  fontWeight: 700,
  fontSize: size,
  color,
  lineHeight: 1.12,
});
const ease = (v: number) => v * v * (3 - 2 * v);

const Card: React.FC<{
  at: number;
  until?: number;
  x: number;
  y: number;
  w: number;
  bg?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({at: a, until, x, y, w, bg = '#fff', children, style}) => {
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

// ------------------------------------------------------------------ map data
const DOT: [number, number] = [420, 900]; // Meera on the city map
const IX = 150;
const IY = 400;
const IS = 1.3; // India board placement
const IMEERA: [number, number] = [300, 315]; // Meera on the India board (board coords)
const iScr = (p: [number, number]): [number, number] => [IX + p[0] * IS, IY + p[1] * IS];

type CPin = {x: number; y: number; e: string};
const PINS: CPin[] = [
  {x: 485, y: 815, e: '🍕'},
  {x: 330, y: 1000, e: '🍛'},
  {x: 600, y: 1010, e: '🥘'},
  {x: 200, y: 770, e: '🍜'},
  {x: 560, y: 660, e: '☕'},
  {x: 320, y: 650, e: '🍩'},
  {x: 720, y: 880, e: '🍔'},
  {x: 150, y: 990, e: '🥟'},
  {x: 450, y: 1150, e: '🍦'},
  {x: 710, y: 720, e: '🍱'},
  {x: 900, y: 370, e: '🍕'},
  {x: 140, y: 400, e: '🍛'},
  {x: 450, y: 390, e: '☕'},
  {x: 960, y: 640, e: '🍜'},
  {x: 950, y: 1000, e: '🥘'},
  {x: 900, y: 1250, e: '🍔'},
  {x: 150, y: 1300, e: '🍩'},
  {x: 520, y: 1430, e: '🍱'},
  {x: 300, y: 1400, e: '🍕'},
  {x: 720, y: 1320, e: '🥟'},
  {x: 960, y: 1460, e: '☕'},
  {x: 640, y: 450, e: '🍦'},
];
const pinColor = (i: number) => PIN_COLORS[i % PIN_COLORS.length];

const GX = 60;
const GY = 300;
const CELL = 240;
const COLS = 4;
const ROWS = 5;
const CODES = ['tdpz', 'tdqb', 'tdqc', 'tdqf', 'tdr0', 'tdr1', 'tdr2', 'tdr3', 'tdr5', 'tdr4', 'tdr6', 'tdr7', 'tdrh', 'tdrj', 'tdrk', 'tdrm', 'tdrn', 'tdrp', 'tdrq', 'tdrr'];
const MR = 2;
const MC = 1;
const RING: [number, number][] = [
  [1, 0],
  [1, 1],
  [1, 2],
  [2, 2],
  [3, 2],
  [3, 1],
  [3, 0],
  [2, 0],
];
const cellOf = (x: number, y: number): [number, number] => [Math.floor((y - GY) / CELL), Math.floor((x - GX) / CELL)];
const in3x3 = (r: number, c: number) => Math.abs(r - MR) <= 1 && Math.abs(c - MC) <= 1;
const NEAR_TAGS = ['0.4 km', '0.7 km', '1.1 km'];

type GridCfg = {
  drop?: number;
  checker?: number;
  codes?: number;
  pinsIn?: number;
  hop?: number;
  hl?: number;
  ring?: number;
  fade?: number;
  nearest?: number;
  dotBig?: number;
};

/** City-map overlay: grid, codes, pins, Meera's dot, highlights (map coordinates). */
const GridScene: React.FC<{cfg: GridCfg}> = ({cfg}) => {
  const frame = useCurrentFrame();
  const on = (a?: number) => a !== undefined && frame >= a;
  const dropP = cfg.drop !== undefined ? ease(prog(frame, cfg.drop, 10)) : 0;
  const cells: React.ReactNode[] = [];
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const i = r * COLS + c;
      const x = GX + c * CELL;
      const y = GY + r * CELL;
      const me = r === MR && c === MC;
      const ringIdx = RING.findIndex(([rr, cc]) => rr === r && cc === c);
      let fill = 'transparent';
      let op = 0;
      if (on(cfg.checker) && (r + c) % 2 === 0) {
        fill = 'rgba(43,34,51,1)';
        op = 0.13 * prog(frame, cfg.checker! + (r + c) * 2, 8);
      }
      const layers: React.ReactNode[] = [<rect key="b" x={x} y={y} width={CELL} height={CELL} fill={fill} opacity={op} />];
      // pin landing flash
      if (cfg.hop !== undefined) {
        PINS.forEach((p, k) => {
          const [pr, pc] = cellOf(p.x, p.y);
          if (pr === r && pc === c) {
            const f = bump(frame, cfg.hop! + k * 1.5 + 13, 12);
            if (f > 0) layers.push(<rect key={`f${k}`} x={x} y={y} width={CELL} height={CELL} fill="#fff" opacity={0.7 * f} />);
          }
        });
      }
      if (ringIdx >= 0 && on(cfg.ring)) {
        const a = cfg.ring! + ringIdx * 3;
        layers.push(<rect key="ring" x={x + 6} y={y + 6} width={CELL - 12} height={CELL - 12} rx={10} fill="#FFF3A0" opacity={0.6 * prog(frame, a, 6)} stroke="#FFB938" strokeWidth={8 * prog(frame, a, 6)} />);
      }
      if (me && on(cfg.hl)) {
        const pulse = 0.08 * Math.sin(frame / 5);
        layers.push(<rect key="me" x={x + 6} y={y + 6} width={CELL - 12} height={CELL - 12} rx={10} fill="#FFD84A" opacity={(0.62 + pulse) * prog(frame, cfg.hl!, 6)} stroke="#FF8A3D" strokeWidth={12} />);
      }
      if (on(cfg.fade) && !in3x3(r, c)) layers.push(<rect key="fade" x={x} y={y} width={CELL} height={CELL} fill="#2B2233" opacity={0.55 * prog(frame, cfg.fade!, 10)} />);
      cells.push(<g key={i}>{layers}</g>);
    }
  }
  const gridScale = 1 + 0.4 * (1 - dropP);
  return (
    <AbsoluteFill>
      {cfg.drop !== undefined && frame >= cfg.drop ? (
        <svg
          width={1080}
          height={1920}
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            overflow: 'visible',
            opacity: prog(frame, cfg.drop, 5),
            transform: `scale(${gridScale})`,
            transformOrigin: '540px 900px',
          }}
        >
          {cells}
          {Array.from({length: COLS + 1}).map((_, c) => (
            <line key={`c${c}`} x1={GX + c * CELL} y1={GY} x2={GX + c * CELL} y2={GY + ROWS * CELL} stroke={OUT} strokeWidth={7} strokeLinecap="round" />
          ))}
          {Array.from({length: ROWS + 1}).map((_, r) => (
            <line key={`r${r}`} x1={GX} y1={GY + r * CELL} x2={GX + COLS * CELL} y2={GY + r * CELL} stroke={OUT} strokeWidth={7} strokeLinecap="round" />
          ))}
        </svg>
      ) : null}
      {cfg.nearest !== undefined && frame >= cfg.nearest ? (
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
          {[0, 1, 2].map((k) => {
            const p = PINS[k];
            const t = prog(frame, cfg.nearest! + k * 5, 8);
            return <line key={k} x1={DOT[0]} y1={DOT[1]} x2={DOT[0] + (p.x - DOT[0]) * t} y2={DOT[1] + (p.y - 40 - DOT[1]) * t} stroke="#3D7BFF" strokeWidth={8} strokeDasharray="14 12" strokeLinecap="round" strokeDashoffset={-frame * 2} />;
          })}
        </svg>
      ) : null}
      {cfg.codes !== undefined
        ? CODES.map((code, i) => {
            const r = Math.floor(i / COLS);
            const c = i % COLS;
            const a = cfg.codes! + i * 1.2;
            if (frame < a) return null;
            const me = r === MR && c === MC;
            const [sx] = squash(frame, a);
            const big = me && on(cfg.hl) ? 1 + 0.3 * springAt(frame, cfg.hl!, 9) + 0.06 * bump(frame, (cfg.hl ?? 0) + 34, 14) : 1;
            const faded = on(cfg.fade) && !in3x3(r, c) ? 1 - 0.6 * prog(frame, cfg.fade!, 10) : 1;
            return (
              <div key={code} style={{opacity: faded}}>
                <MapTag x={GX + c * CELL + 66 * big} y={GY + r * CELL + 34 * big} size={28} bg={me && on(cfg.hl) ? YELLOW : '#fff'} scale={sx * big}>
                  {code}
                </MapTag>
              </div>
            );
          })
        : null}
      {PINS.map((p, i) => {
        const [r, c] = cellOf(p.x, p.y);
        const faded = on(cfg.fade) && !in3x3(r, c) ? 1 - 0.8 * prog(frame, cfg.fade!, 10) : 1;
        const near = cfg.nearest !== undefined && i < 3;
        return (
          <FoodPin
            key={i}
            x={p.x}
            y={p.y}
            emoji={p.e}
            color={pinColor(i)}
            s={near && frame >= cfg.nearest! ? 1.15 : 0.9}
            enter={cfg.pinsIn !== undefined ? cfg.pinsIn + i * 1.5 : undefined}
            hop={cfg.hop !== undefined ? cfg.hop + i * 1.5 : undefined}
            bounce={near ? cfg.nearest! + i * 5 : undefined}
            face={near && frame >= cfg.nearest!}
            glow={near && frame >= cfg.nearest!}
            opacity={faded}
          />
        );
      })}
      {cfg.nearest !== undefined
        ? [0, 1, 2].map((k) => {
            const a = cfg.nearest! + k * 5 + 4;
            if (frame < a) return null;
            const p = PINS[k];
            const [sx] = squash(frame, a);
            const off: [number, number][] = [
              [110, -150],
              [-120, -40],
              [130, -40],
            ];
            return (
              <MapTag key={k} x={p.x + off[k][0]} y={p.y + off[k][1]} size={36} bg={k === 0 ? MINT : '#fff'} scale={sx}>
                {NEAR_TAGS[k]}
              </MapTag>
            );
          })
        : null}
      <BlueDot x={DOT[0]} y={DOT[1]} big={cfg.dotBig !== undefined ? bump(frame, cfg.dotBig, 20) : 0} />
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ 1. Hook
const SEARCH = 'restaurants near me';
const SearchBar: React.FC<{at: number; type: number; until: number}> = ({at: a, type, until}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a);
  const n = Math.max(0, Math.min(SEARCH.length, Math.floor((frame - type) / 1.6)));
  const o = 1 - prog(frame, until, 8);
  if (o <= 0) return null;
  const caret = Math.floor(frame / 8) % 2 === 0;
  return (
    <div
      style={{
        position: 'absolute',
        left: 110,
        top: 280,
        width: 860,
        height: 104,
        opacity: o,
        transform: `scale(${sx}, ${sy})`,
        background: '#fff',
        border: `${SW}px solid ${OUT}`,
        borderRadius: 52,
        boxShadow: `0 10px 0 ${OUT}`,
        display: 'flex',
        alignItems: 'center',
        padding: '0 34px',
        boxSizing: 'border-box',
        gap: 18,
      }}
    >
      <span style={{fontSize: 50}}>🔍</span>
      <span style={txt(54)}>
        {SEARCH.slice(0, n)}
        <span
          style={{
            display: 'inline-block',
            width: 5,
            height: 56,
            background: caret ? '#3D7BFF' : 'transparent',
            verticalAlign: 'middle',
            marginLeft: 4,
          }}
        />
      </span>
      {n === 0 ? <span style={{...txt(50, '#B7AECB'), position: 'absolute', left: 120}}>Search…</span> : null}
    </div>
  );
};

/** Phone callout whose screen zooms to full frame (z 0→1) and later shrinks into India (out). */
const PhoneZoom: React.FC<{show: number; z0: number; out: number}> = ({show, z0, out}) => {
  const frame = useCurrentFrame();
  if (frame < show) return null;
  const [sx, sy] = squash(frame, show);
  const z = ease(prog(frame, z0, 22));
  const o = 1 - prog(frame, out + 10, 8);
  if (o <= 0) return null;
  const sh = ease(prog(frame, out, 18));
  const L = 330 * (1 - z);
  const T = 430 * (1 - z);
  const W = 420 + (1080 - 420) * z;
  const H = 746 + (1920 - 746) * z;
  const rad = 34 * (1 - z);
  const k = W / 1080;
  const pinsAt = at('आसपास');
  return (
    <AbsoluteFill
      style={{
        opacity: o,
        transform: `translate(${120 * sh}px, ${-90 * sh}px) scale(${1 - 0.97 * sh})`,
        transformOrigin: `${DOT[0]}px ${DOT[1]}px`,
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: 1080,
          height: 1920,
          transform: z < 0.02 ? `scale(${sx}, ${sy})` : undefined,
          transformOrigin: '540px 800px',
        }}
      >
        {/* bezel */}
        <div
          style={{
            position: 'absolute',
            left: L - 22 - 40 * z,
            top: T - 22 - 40 * z,
            width: W + 44 + 80 * z,
            height: H + 44 + 80 * z,
            borderRadius: rad + 26,
            background: '#2B2233',
            opacity: 1 - prog(frame, z0 + 8, 12),
            boxShadow: '0 16px 0 rgba(43,34,51,0.35)',
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: 8,
              width: 90,
              height: 10,
              marginLeft: -45,
              borderRadius: 5,
              background: '#4A4560',
            }}
          />
        </div>
        <div
          style={{
            position: 'absolute',
            left: L,
            top: T,
            width: W,
            height: H,
            borderRadius: rad,
            overflow: 'hidden',
            background: '#F3EDD6',
          }}
        >
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: 1080,
              height: 1920,
              transform: `scale(${k})`,
              transformOrigin: '0 0',
            }}
          >
            <CityMap />
            {PINS.slice(0, 10).map((p, i) => (
              <FoodPin key={i} x={p.x} y={p.y} emoji={p.e} color={pinColor(i)} s={1} enter={pinsAt + i * 4} face={i < 3} />
            ))}
            <BlueDot x={DOT[0]} y={DOT[1]} s={1.2} />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const dada = at('Dadaji');
  const bhookh = at('भूख');
  const meera = at('Meera');
  const phone = at('phone');
  const zoom = at('एक');
  const india = at('India');
  const lakh = at('लाखों');
  const kya = at('क्या');
  const room = frame < zoom + 24;
  return (
    <Segment n={1}>
      {room ? (
        <>
          <Dadaji x={240} y={1650} enter={2} mood={frame >= dada ? 'hungry' : 'smile'} belly={frame >= bhookh} growl={[[dada + 6, phone]]} talk={[[bhookh + 9, phone - 4]]} look={frame >= meera ? 'right' : undefined} />
          <Meera x={850} y={1650} enter={9} phone={frame >= meera} mood={frame >= meera ? 'focus' : 'smile'} look={frame < meera && frame >= dada ? 'left' : undefined} />
        </>
      ) : null}
      <Pill at={at('रात')} until={phone} y={600} x={300} bg={YELLOW} size={58} rot={-3}>
        10:00 PM 🌙
      </Pill>
      <Bubble at={bhookh + 9} until={phone} x={80} y={880} tail={0.25} size={48}>
        Anything to eat nearby? 🍽️
      </Bubble>
      <PhoneZoom show={phone} z0={zoom} out={india} />
      <SearchBar at={phone} type={at('restaurants')} until={india} />
      <Pill at={at('second')} until={india} x={800} y={430} bg={YELLOW} size={60} rot={3}>
        0.5 s ⚡
      </Pill>
      <Pill at={at('map')} until={india} y={1230} bg={MINT} size={56} rot={-2}>
        10 places nearby 📍
      </Pill>
      {/* India part */}
      <Card at={lakh} x={70} y={1010} w={340} style={{padding: '14px 18px', textAlign: 'center'}}>
        <div style={txt(36)}>Lakhs of restaurants in India</div>
        <div style={{...txt(56, '#E8475F'), marginTop: 6}}>{inr(Math.round(500000 * ease(prog(frame, lakh + 4, 40))))}+</div>
      </Card>
      <PinBuddy x={870} y={1300} s={0.75} enter={kya - 6} mood="think" />
      <Bubble at={kya} x={560} y={860} tail={0.8} kind="thought" size={46}>
        Did it check
        <br />
        them all? 🤔
      </Bubble>
    </Segment>
  );
};

// ------------------------------------------------------------------ 2. Slow way
const MiniSearchPhone: React.FC<{
  x: number;
  y: number;
  enter: number;
  seed: number;
}> = ({x, y, enter, seed}) => {
  const frame = useCurrentFrame();
  if (frame < enter) return null;
  const [sx, sy] = squash(frame, enter);
  const spin = (frame * 14 + seed * 40) % 360;
  return (
    <svg
      width={96}
      height={160}
      viewBox="0 0 84 140"
      style={{
        position: 'absolute',
        left: x - 48,
        top: y - 80,
        overflow: 'visible',
        transform: `scale(${sx}, ${sy}) rotate(${Math.sin(frame / 6 + seed) * 6}deg)`,
      }}
    >
      <rect x={2} y={2} width={80} height={136} rx={16} fill={OUT} />
      <rect x={9} y={16} width={66} height={108} rx={6} fill="#DDF3FF" />
      <rect x={14} y={22} width={56} height={14} rx={7} fill="#fff" stroke={OUT} strokeWidth={2} />
      <circle cx={42} cy={80} r={20} fill="none" stroke="#C9D3E8" strokeWidth={7} />
      <path d="M42,60 A20,20 0 0 1 62,80" fill="none" stroke="#FF5D73" strokeWidth={7} strokeLinecap="round" transform={`rotate(${spin} 42 80)`} />
      <text x={42} y={88} textAnchor="middle" fontSize={20}>
        🔍
      </text>
    </svg>
  );
};

const Snail: React.FC<{at: number; y: number}> = ({at: a, y}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a);
  const x = 1000 - (frame - a) * 2.2;
  const st = Math.sin(frame / 6) * 4;
  return (
    <svg
      width={240}
      height={170}
      viewBox="0 0 240 170"
      style={{
        position: 'absolute',
        left: x - 120,
        top: y - 160,
        overflow: 'visible',
        transform: `scale(${sx}, ${sy})`,
      }}
    >
      <path d="M20,150 Q10,120 50,118 L200,118 Q236,122 226,152 Z" fill="#B9E37A" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
      <path d={`M48,120 L30,${66 + st} M70,120 L66,${62 - st}`} stroke={OUT} strokeWidth={6} strokeLinecap="round" />
      <circle cx={30} cy={60 + st} r={12} fill="#fff" stroke={OUT} strokeWidth={4} />
      <circle cx={66} cy={56 - st} r={12} fill="#fff" stroke={OUT} strokeWidth={4} />
      <circle cx={28} cy={62 + st} r={5} fill={OUT} />
      <circle cx={64} cy={58 - st} r={5} fill={OUT} />
      <circle cx={150} cy={82} r={58} fill="#FF9E5E" stroke={OUT} strokeWidth={SW} />
      <path d="M150,82 m-8,0 a8,8 0 1 1 16,0 a20,20 0 1 1 -36,4 a32,32 0 1 1 62,-6" fill="none" stroke={OUT} strokeWidth={5} strokeLinecap="round" />
      <path d={`M86,${40 + (frame % 24)} q-8,13 0,18 q8,-5 0,-18 Z`} fill="#7FD3FF" stroke={OUT} strokeWidth={3} />
    </svg>
  );
};

const RULER_START = () => at('restaurant', 2);
/** Measuring line from Meera's dot to dot after dot on the India board (board coords; drawn as board children). */
const RulerLines: React.FC = () => {
  const frame = useCurrentFrame();
  const a = RULER_START();
  const stop = at('बहुत', 2);
  if (frame < a || frame >= stop) return null;
  const k = Math.floor((frame - a) / 2) % INDIA_DOTS.length;
  const idx = (k * 37) % INDIA_DOTS.length;
  const [tx, ty] = INDIA_DOTS[idx];
  const trail = [1, 2, 3, 4, 5].map((j) => INDIA_DOTS[((((k - j) * 37) % INDIA_DOTS.length) + INDIA_DOTS.length) % INDIA_DOTS.length]);
  return (
    <g>
      {trail.map(([x, y], j) => (
        <line key={j} x1={IMEERA[0]} y1={IMEERA[1]} x2={x} y2={y} stroke="#FF8A3D" strokeWidth={3} opacity={0.5 - j * 0.09} />
      ))}
      <line x1={IMEERA[0]} y1={IMEERA[1]} x2={tx} y2={ty} stroke={OUT} strokeWidth={11} strokeLinecap="round" />
      <line x1={IMEERA[0]} y1={IMEERA[1]} x2={tx} y2={ty} stroke="#FFD84A" strokeWidth={6} strokeDasharray="6 6" strokeLinecap="round" />
      <circle cx={tx} cy={ty} r={13} fill="none" stroke="#FF5D73" strokeWidth={5} />
    </g>
  );
};

const PHONES: [number, number][] = [
  [220, 560],
  [400, 480],
  [700, 520],
  [880, 650],
  [260, 780],
  [800, 840],
  [700, 990],
  [500, 1110],
  [600, 660],
  [120, 880],
  [430, 640],
];

const SlowWay: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(2);
  const r0 = RULER_START();
  const calc = at('calculations', 2);
  const crore = at('करोड़ों', 2);
  const slow = at('बहुत', 2);
  const n = Math.min(500000, Math.round(Math.pow(10, 5.7 * ease(prog(frame, r0, calc - r0 + 6)))));
  return (
    <Segment n={2}>
      <Pill at={a + 3} until={crore} y={290} bg={YELLOW} size={56} rot={-2}>
        Measure every distance? 📏
      </Pill>
      <Card at={r0} x={70} y={1000} w={340} style={{padding: '14px 16px', textAlign: 'center'}}>
        <div style={txt(32)}>📏 distances measured</div>
        <div
          style={{
            ...txt(64, '#E8475F'),
            marginTop: 4,
            transform: `scale(${1 + 0.04 * Math.sin(frame * 1.7)})`,
          }}
        >
          {frame >= r0 ? inr(Math.max(1, n)) : '0'}
        </div>
        <div style={{...txt(28, '#7A6E8F'), opacity: prog(frame, calc, 8)}}>for ONE search 😵</div>
      </Card>
      <Pill at={crore} y={290} bg={CORAL} size={54} rot={2}>
        Crores searching at once 📱
      </Pill>
      {PHONES.map(([x, y], i) => (
        <MiniSearchPhone key={i} x={x} y={y} enter={crore + 2 + i * 2} seed={i} />
      ))}
      <Pill at={slow} x={790} y={1080} bg="#fff" size={58} rot={-3}>
        Too slow 🐢
      </Pill>
      <Snail at={slow - 4} y={1360} />
    </Segment>
  );
};

// ------------------------------------------------------------------ 3. Normal index
const ROWS_L: {e: string; lat: number}[] = [
  {e: '🍛', lat: 28.6},
  {e: '🍕', lat: 12.9},
  {e: '🥘', lat: 22.7},
  {e: '☕', lat: 19.0},
  {e: '🍜', lat: 23.0},
  {e: '🍩', lat: 8.5},
  {e: '🍔', lat: 22.6},
  {e: '🥟', lat: 34.1},
];
const SORTED = [...ROWS_L].map((r, i) => ({...r, i})).sort((p, q) => p.lat - q.lat);

const LatList: React.FC<{
  at: number;
  sort: number;
  line: number;
  until: number;
}> = ({at: a, sort, line, until}) => {
  const frame = useCurrentFrame();
  const t = ease(prog(frame, sort, 22));
  return (
    <>
      <Card at={a} until={until} x={590} y={390} w={370} bg="#FFF8E7" style={{padding: '16px 20px', height: 730}}>
        <div style={{...txt(38), textAlign: 'center'}}>Sorted by</div>
        <div style={{...txt(38, '#3D7BFF'), textAlign: 'center'}}>latitude ↕</div>
        <div style={{position: 'relative', marginTop: 14, height: 600}}>
          {ROWS_L.map((r, i) => {
            const si = SORTED.findIndex((s) => s.i === i);
            const yy = (i + (si - i) * t) * 74;
            const appear = a + 8 + i * 3;
            if (frame < appear) return null;
            const [sx, sy] = squash(frame, appear);
            const band = r.lat > 22 && r.lat < 24;
            const hi = band && frame >= line;
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: 0,
                  right: 0,
                  top: yy,
                  height: 62,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: '0 16px',
                  boxSizing: 'border-box',
                  background: hi ? YELLOW : '#fff',
                  border: `4px solid ${OUT}`,
                  borderRadius: 18,
                  transform: `scale(${sx}, ${sy}) translateX(${hi ? Math.sin(frame / 4) * 3 : 0}px)`,
                }}
              >
                <span style={{fontSize: 38}}>{r.e}</span>
                <span style={txt(38)}>{r.lat.toFixed(1)}°</span>
              </div>
            );
          })}
        </div>
      </Card>
      {frame >= line && frame < until ? (
        <MapTag x={470} y={390 + 16 + 90 + 14 + 3 * 74 + 110} bg={YELLOW} size={36} scale={squash(frame, line)[0]}>
          same line →
        </MapTag>
      ) : null}
    </>
  );
};

const BAND_PINS: {x: number; e: string}[] = [
  {x: 112, e: '🍕'},
  {x: 172, e: '🍛'},
  {x: 232, e: '☕'},
  {x: 372, e: '🍜'},
  {x: 425, e: '🥘'},
  {x: 470, e: '🍩'},
];
const BAND_Y0 = 292;
const BAND_Y1 = 338;

const Dial: React.FC<{
  at: number;
  x: number;
  label: string;
  value: string;
  vertical?: boolean;
  link: number;
}> = ({at: a, x, label, value, vertical, link}) => {
  const frame = useCurrentFrame();
  const v = Math.sin(frame / 9 + (vertical ? 0 : 2)) * 0.5 + 0.5;
  return (
    <Card
      at={a}
      x={x}
      y={560}
      w={370}
      style={{
        padding: '18px 20px',
        textAlign: 'center',
        transform: undefined,
      }}
    >
      <div style={{...txt(46), transform: `rotate(${wig(frame, link)}deg)`}}>{label}</div>
      <svg width={320} height={200} viewBox="0 0 320 200" style={{display: 'block', margin: '8px auto 0'}}>
        {vertical ? (
          <g>
            <rect x={140} y={10} width={40} height={180} rx={12} fill="#FFE7A8" stroke={OUT} strokeWidth={5} />
            {Array.from({length: 9}).map((_, i) => (
              <line key={i} x1={140} y1={24 + i * 19} x2={i % 2 ? 156 : 164} y2={24 + i * 19} stroke={OUT} strokeWidth={4} />
            ))}
            <path d={`M196,${30 + v * 140} l26,-14 l0,28 Z`} fill="#FF5D73" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
          </g>
        ) : (
          <g>
            <rect x={10} y={80} width={300} height={40} rx={12} fill="#BDE0FE" stroke={OUT} strokeWidth={5} />
            {Array.from({length: 13}).map((_, i) => (
              <line key={i} x1={24 + i * 23} y1={80} x2={24 + i * 23} y2={i % 2 ? 96 : 104} stroke={OUT} strokeWidth={4} />
            ))}
            <path d={`M${30 + v * 260},136 l-14,26 l28,0 Z`} fill="#FF5D73" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
          </g>
        )}
      </svg>
      <div style={txt(44, '#3D7BFF')}>{value}</div>
    </Card>
  );
};
const wig = (frame: number, a: number) => (frame >= a && frame < a + 24 ? Math.sin((frame - a) * 0.9) * 6 * (1 - (frame - a) / 24) : 0);

const NormalIndex: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(3);
  const idx = at('index', 3);
  const sort = at('sort', 3);
  const line = at('line', 3);
  const guj = at('Gujarat', 3);
  const ben = at('Bengal', 3);
  const paas = at('पास', 3);
  const loc = at('Location', 3);
  const nums = at('numbers', 3);
  const both = at('दोनों', 3);
  const sweep = ease(prog(frame, guj, 34));
  const dimMap = prog(frame, loc, 10);
  return (
    <Segment n={3}>
      {/* band over the India board (board coords → screen) */}
      {frame >= guj ? (
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: 1 - dimMap}}>
          <defs>
            <clipPath id="nearby-band">
              <rect x={IX + 40 * IS} y={IY + BAND_Y0 * IS} width={560 * IS * sweep} height={(BAND_Y1 - BAND_Y0) * IS} />
            </clipPath>
            <clipPath id="nearby-india">
              <path d={INDIA_PATH} transform={`translate(${IX} ${IY}) scale(${IS})`} />
            </clipPath>
          </defs>
          <g clipPath="url(#nearby-india)">
            <g clipPath="url(#nearby-band)">
              <rect x={0} y={IY + BAND_Y0 * IS} width={1080} height={(BAND_Y1 - BAND_Y0) * IS} fill="#FFE45C" opacity={0.85} />
              {Array.from({length: 40}).map((_, i) => (
                <path key={i} d={`M${i * 30 - 60 + ((frame * 2) % 30)},${IY + BAND_Y1 * IS} l40,${-(BAND_Y1 - BAND_Y0) * IS}`} stroke="#FFB938" strokeWidth={9} />
              ))}
              <rect x={0} y={IY + BAND_Y0 * IS} width={1080} height={(BAND_Y1 - BAND_Y0) * IS} fill="none" stroke={OUT} strokeWidth={5} />
            </g>
          </g>
          <path d={INDIA_PATH} transform={`translate(${IX} ${IY}) scale(${IS})`} fill="none" stroke={OUT} strokeWidth={SW / IS} />
        </svg>
      ) : null}
      <div style={{opacity: 1 - dimMap}}>
        {BAND_PINS.map((p, i) => {
          const [sx, sy] = iScr([p.x, 322]);
          return <FoodPin key={i} x={sx} y={sy} emoji={p.e} color={pinColor(i + 2)} s={0.62} enter={guj + ((p.x - 40) / 560) * 34} glow={frame >= paas} />;
        })}
        {frame >= guj ? <BlueDot x={540} y={810} s={0.8} /> : null}
        {frame >= guj ? (
          <MapTag x={iScr([112, 0])[0]} y={700} bg="#fff" size={34} scale={squash(frame, guj)[0]}>
            Gujarat
          </MapTag>
        ) : null}
        {frame >= ben ? (
          <MapTag x={iScr([470, 0])[0]} y={700} bg="#fff" size={34} scale={squash(frame, ben)[0]}>
            Bengal
          </MapTag>
        ) : null}
        {frame >= paas ? (
          <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
            {[0, 5].map((k) => {
              const [x2, y2] = iScr([BAND_PINS[k].x, 322]);
              return <line key={k} x1={540} y1={810} x2={540 + (x2 - 540) * prog(frame, paas, 10)} y2={810 + (y2 - 810) * prog(frame, paas, 10)} stroke="#E8475F" strokeWidth={7} strokeDasharray="12 10" />;
            })}
          </svg>
        ) : null}
        {frame >= paas + 8 ? (
          <>
            <MapTag x={iScr([112, 0])[0]} y={900} bg={PINK} size={32} scale={squash(frame, paas + 8)[0]}>
              ~900 km
            </MapTag>
            <MapTag x={iScr([470, 0])[0]} y={900} bg={PINK} size={32} scale={squash(frame, paas + 12)[0]}>
              ~800 km
            </MapTag>
          </>
        ) : null}
      </div>
      <Pill at={a + 3} until={loc} y={290} bg={YELLOW} size={58} rot={-2}>
        Normal index? 📇
      </Pill>
      <LatList at={idx} sort={sort} line={line} until={guj} />
      <Pill at={paas} until={loc} y={1110} bg={CORAL} size={58} rot={2}>
        ✗ Same line ≠ nearby
      </Pill>
      {dimMap > 0 ? <AbsoluteFill style={{background: '#FFF8E7', opacity: 0.72 * dimMap}} /> : null}
      <Pill at={loc} y={290} bg={SKYB} size={56} rot={-2}>
        Location = 2 numbers 📍
      </Pill>
      <Dial at={loc + 4} x={110} label="Latitude" value="↕ 23.2°" vertical link={both} />
      <Dial at={nums} x={590} label="Longitude" value="↔ 77.4°" link={both + 4} />
      {frame >= both ? (
        <div
          style={{
            position: 'absolute',
            left: 540 - 50,
            top: 700,
            width: 100,
            height: 100,
            borderRadius: 50,
            background: YELLOW,
            border: `${SW}px solid ${OUT}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            ...txt(70),
            transform: `scale(${squash(frame, both)[0]}) rotate(${frame * 3}deg)`,
            boxShadow: `0 8px 0 ${OUT}`,
          }}
        >
          +
        </div>
      ) : null}
      <Pill at={both + 6} y={1000} bg={MINT} size={60} rot={2}>
        Need both together 🤝
      </Pill>
    </Segment>
  );
};

// ------------------------------------------------------------------ 4. Grid
const Grid: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(4);
  const sq = at('squares', 4);
  const land = sq + 10;
  const shake = frame >= land && frame < land + 12 ? Math.sin((frame - land) * 2.6) * 14 * (1 - (frame - land) / 12) : 0;
  const code = at('code', 4);
  const codes = at('हर', 4) + 8;
  const hop = at('restaurant', 4);
  return (
    <Segment n={4}>
      <AbsoluteFill style={{transform: `translate(${shake * 0.4}px, ${shake}px)`}}>
        <GridScene
          cfg={{
            drop: sq,
            checker: at('chessboard', 4),
            codes,
            pinsIn: at('पूरे', 4),
            hop,
          }}
        />
      </AbsoluteFill>
      {frame >= land && frame < land + 24 ? (
        <div
          style={{
            position: 'absolute',
            left: 540,
            top: 1150,
            transform: `translateX(-50%) scale(${0.6 + 0.6 * springAt(frame, land, 8)}) rotate(-8deg)`,
            opacity: 1 - prog(frame, land + 16, 8),
            ...txt(110, '#FFD84A'),
            WebkitTextStroke: `5px ${OUT}`,
            paintOrder: 'stroke fill',
            textShadow: `0 8px 0 ${OUT}`,
          }}
        >
          THUNK!
        </div>
      ) : null}
      <Pill at={Math.min(a + 3, at('trick', 4))} until={land + 6} y={280} bg={YELLOW} size={64} rot={-2}>
        The trick 💡
      </Pill>
      <Pill at={land + 8} until={code} y={280} bg={YELLOW} size={60} rot={2}>
        Map → squares ♟️
      </Pill>
      <Pill at={code} y={280} bg={YELLOW} size={46} rot={-1}>
        Map → squares, each with a code
      </Pill>
      <Pill at={at('रखा', 4)} y={1190} bg="#fff" size={48} rot={2}>
        Every pin → its square 📍
      </Pill>
    </Segment>
  );
};

// ------------------------------------------------------------------ 5. Search
const CheckList: React.FC<{at: number; count: number}> = ({at: a, count}) => {
  const frame = useCurrentFrame();
  const n = Math.round(30 * ease(prog(frame, count, 26)));
  const items = ['🍕', '🍛', '🥘', '🍜', '☕', '🍩'];
  return (
    <Card at={a} x={792} y={560} w={176} bg="#FFF8E7" style={{padding: '12px 10px', textAlign: 'center'}}>
      <div style={txt(28)}>checked</div>
      <div style={txt(64, '#1E9E58')}>~{n}</div>
      {items.map((e, i) => (
        <div
          key={i}
          style={{
            ...txt(32),
            opacity: prog(frame, a + 6 + i * 3, 5),
            transform: `scale(${0.6 + 0.4 * springAt(frame, a + 6 + i * 3, 8)})`,
          }}
        >
          {e} <span style={{color: '#1E9E58'}}>✓</span>
        </div>
      ))}
      <div style={{...txt(26, '#E8475F'), marginTop: 6}}>not lakhs</div>
    </Card>
  );
};

const Search: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(5);
  const kis = at('किस', 5);
  const phir = at('फिर', 5);
  const ring = at('आसपास', 5);
  const fade = at('उठाता', 5);
  const lakh = at('लाखों', 5);
  const near = at('सबसे', 5);
  const iris = at('वाले', 5) + 4;
  const dosa = at('dosa', 5);
  const bees = at('बीस', 5);
  const r = interpolate(frame, [iris, iris + 16], [0, 2100], {
    ...clamp,
    easing: ease,
  });
  const arrive = iris + 2;
  const riderX = interpolate(frame, [arrive, arrive + 16], [1400, 860], {
    ...clamp,
    easing: (v) => 1 - (1 - v) * (1 - v),
  });
  return (
    <Segment n={5}>
      <GridScene
        cfg={{
          drop: -100,
          codes: -100,
          hl: kis,
          ring,
          fade,
          nearest: near,
          dotBig: at('Meera', 5),
        }}
      />
      <Pill at={a + 2} until={kis} y={280} bg={SKYB} size={58} rot={-2}>
        Meera searches 🔍
      </Pill>
      <Pill at={kis} until={phir} y={280} bg={YELLOW} size={56} rot={2}>
        Which square? tdr4 📍
      </Pill>
      <Pill at={phir} until={lakh} y={280} bg={YELLOW} size={52} rot={-2}>
        + the 8 squares around it
      </Pill>
      <Pill at={lakh} until={near} y={280} bg={MINT} size={48} rot={2}>
        ~30 places checked, not lakhs ✓
      </Pill>
      <Pill at={near} y={280} bg={MINT} size={60} rot={-2}>
        Nearest first 🏁
      </Pill>
      <CheckList at={lakh} count={lakh + 6} />
      {frame >= iris ? (
        <AbsoluteFill style={{clipPath: `circle(${r}px at ${DOT[0]}px ${DOT[1]}px)`}}>
          <Room door={prog(frame, arrive + 10, 10)} />
          <Rider x={riderX} y={1640} s={0.78} moving={frame < arrive + 16} wave={frame >= arrive + 18 && frame < dosa} />
          <Dadaji x={250} y={1660} s={0.98} mood={frame >= dosa ? 'delighted' : 'curious'} dosa={frame >= dosa} look="right" talk={[[dosa, dosa + 20]]} />
          <Meera x={590} y={1660} s={0.9} mood={frame >= dosa ? 'proud' : 'smile'} phone={frame < dosa} look="left" />
          <Bubble at={arrive + 14} until={dosa} x={560} y={900} tail={0.7} size={50}>
            Ding dong! 🔔
          </Bubble>
          <Bubble at={dosa} x={90} y={880} tail={0.35} size={60}>
            Dosa! 😋
          </Bubble>
          <Sparkles at={dosa + 2} x={250} y={1250} r={150} n={8} />
          <Stopwatch at={bees} x={300} y={420} size={180} />
          <Pill at={bees + 2} x={600} y={300} bg={YELLOW} size={72} rot={-3}>
            20 min ⏱️
          </Pill>
        </AbsoluteFill>
      ) : null}
    </Segment>
  );
};

// ------------------------------------------------------------------ 6. Takeaway
const MapInset: React.FC<{at: number}> = ({at: a}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a);
  const k = 0.62;
  const W = 840;
  const H = 420;
  return (
    <div
      style={{
        position: 'absolute',
        left: 120,
        top: 280,
        width: W,
        height: H,
        borderRadius: 36,
        overflow: 'hidden',
        border: `${SW}px solid ${OUT}`,
        boxShadow: `0 12px 0 ${OUT}`,
        transform: `scale(${sx}, ${sy})`,
        background: '#F3EDD6',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: W / 2 - (DOT[0] + 120) * k,
          top: H / 2 - DOT[1] * k,
          width: 1080,
          height: 1920,
          transform: `scale(${k})`,
          transformOrigin: '0 0',
        }}
      >
        <CityMap />
        <GridScene cfg={{drop: -100, codes: -100, hl: -100, ring: -100, fade: -100}} />
      </div>
    </div>
  );
};

const Takeaway: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(6);
  const thumbs = at('भी', 6);
  return (
    <Segment n={6}>
      <MapInset at={a + 2} />
      <Pill at={at('geospatial', 6)} y={740} bg={YELLOW} size={74} rot={-2}>
        Geospatial index 🗺️
      </Pill>
      <Pill at={at('geohash', 6)} y={880} bg="#fff" size={50} rot={1}>
        geohash · R-tree
      </Pill>
      <Pill at={at('DDIA', 6)} y={975} bg={LILAC} size={36} rot={-1}>
        📘 DDIA · Chapter 4
      </Pill>
      <Pill at={at('dimensions', 6)} y={1060} bg={MINT} size={58} rot={2}>
        2D data → 2D index
      </Pill>
      <Dadaji x={230} y={1700} s={0.9} enter={a + 4} mood={frame >= thumbs ? 'delighted' : 'smile'} thumbs={springAt(frame, thumbs, 9)} look="right" />
      <Meera x={850} y={1700} s={0.9} enter={a + 8} mood={frame >= thumbs ? 'proud' : 'smile'} cheer={springAt(frame, thumbs + 6, 9)} look="left" />
      <Sparkles at={thumbs + 4} x={230} y={1300} r={140} n={8} />
    </Segment>
  );
};

// ------------------------------------------------------------------ 7. CTA
const Outro: React.FC = () => {
  const a = segFrom(7);
  return (
    <Segment n={7}>
      <Meera x={380} y={1790} s={0.5} enter={a + 8} wave mood="smile" />
      <Dadaji x={700} y={1790} s={0.5} enter={a + 14} wave mood="delighted" />
    </Segment>
  );
};

// ------------------------------------------------------------------ backdrop
const Backdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const india = at('India');
  const s4 = segFrom(4);
  const s6 = segFrom(6);
  const s7 = segFrom(7);
  const zin = ease(prog(frame, s4, 22));
  const night = prog(frame, s7 - 6, 12);
  return (
    <>
      {frame < india + 2 || (frame >= s6 - 2 && night < 1) ? <Room clockPulse={bump(frame, at('दस'), 24)} /> : null}
      {frame >= india && frame < s4 + 24 ? (
        <AbsoluteFill
          style={{
            opacity: 1 - zin,
            transform: `scale(${1 + 5 * zin})`,
            transformOrigin: '540px 810px',
          }}
        >
          <IndiaBoard x={IX} y={IY} s={IS} dotsAt={india + 4} dotOpacity={1}>
            <RulerLines />
          </IndiaBoard>
          <BlueDot x={540} y={810} s={0.8} />
        </AbsoluteFill>
      ) : null}
      {frame >= s4 && frame < s6 + 2 ? (
        <AbsoluteFill
          style={{
            opacity: zin,
            transform: `scale(${0.7 + 0.3 * zin})`,
            transformOrigin: `${DOT[0]}px ${DOT[1]}px`,
          }}
        >
          <CityMap />
        </AbsoluteFill>
      ) : null}
      {night > 0 ? (
        <AbsoluteFill style={{opacity: night}}>
          <NightWindow />
        </AbsoluteFill>
      ) : null}
    </>
  );
};

export const ReelCqNearbyHi: React.FC = () => (
  <R.Shell series="DDIA · CHAPTER 4" glow={[]} noHook>
    <Backdrop />
    <Hook />
    <SlowWay />
    <NormalIndex />
    <Grid />
    <Search />
    <Takeaway />
    <Outro />
    <div
      style={{
        position: 'absolute',
        left: 58,
        top: 180,
        width: 380,
        height: 54,
        borderRadius: 27,
        background: 'rgba(43,34,51,0.8)',
      }}
    />
    <R.Cta n={7} ask="What do you order most late at night?" />
  </R.Shell>
);

// ------------------------------------------------------------------ cover
export const ReelCqNearbyCover: React.FC = () => (
  <AbsoluteFill>
    <Room />
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(43,34,51,0.35) 0%, rgba(43,34,51,0.15) 45%, transparent 60%)'}} />
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: 300,
        textAlign: 'center',
      }}
    >
      <div
        style={{
          ...txt(128, '#fff'),
          WebkitTextStroke: `14px ${OUT}`,
          paintOrder: 'stroke fill',
          textShadow: `0 12px 0 ${OUT}`,
        }}
      >
        Restaurants
      </div>
      <div
        style={{
          ...txt(128, '#fff'),
          WebkitTextStroke: `14px ${OUT}`,
          paintOrder: 'stroke fill',
          textShadow: `0 12px 0 ${OUT}`,
        }}
      >
        near me
      </div>
      <div
        style={{
          display: 'inline-block',
          marginTop: 26,
          transform: 'rotate(-3deg)',
          background: YELLOW,
          border: `${SW}px solid ${OUT}`,
          borderRadius: 999,
          padding: '12px 54px',
          boxShadow: `0 12px 0 ${OUT}`,
          ...txt(88),
          fontStyle: 'italic',
        }}
      >
        in 1 second? 🤔
      </div>
    </div>
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        top: 760,
        textAlign: 'center',
      }}
    >
      <div
        style={{
          display: 'inline-block',
          background: '#fff',
          border: `${SW}px solid ${OUT}`,
          borderRadius: 999,
          padding: '10px 36px',
          ...txt(44),
          boxShadow: `0 8px 0 ${OUT}`,
        }}
      >
        How map search works · DDIA Ch 4
      </div>
    </div>
    {/* phone inset */}
    <div
      style={{
        position: 'absolute',
        left: 540 - 175,
        top: 880,
        width: 350,
        height: 560,
        borderRadius: 48,
        background: OUT,
        transform: 'rotate(4deg)',
        boxShadow: '0 16px 0 rgba(43,34,51,0.35)',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 16,
          top: 16,
          width: 318,
          height: 528,
          borderRadius: 34,
          overflow: 'hidden',
          background: '#F3EDD6',
        }}
      >
        <div
          style={{
            position: 'absolute',
            left: 159 - DOT[0] * 0.5,
            top: 290 - DOT[1] * 0.5,
            width: 1080,
            height: 1920,
            transform: 'scale(0.5)',
            transformOrigin: '0 0',
          }}
        >
          <CityMap />
          {PINS.slice(0, 10).map((p, i) => (
            <FoodPin key={i} x={p.x} y={p.y} emoji={p.e} color={pinColor(i)} s={1.3} face={i < 3} />
          ))}
          <BlueDot x={DOT[0]} y={DOT[1]} s={1.6} />
        </div>
        <div
          style={{
            position: 'absolute',
            left: 14,
            top: 14,
            right: 14,
            height: 54,
            background: '#fff',
            border: `4px solid ${OUT}`,
            borderRadius: 27,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '0 14px',
            ...txt(22),
          }}
        >
          🔍 restaurants near me
        </div>
      </div>
    </div>
    <Dadaji x={190} y={1720} s={1.05} mood="hungry" belly growl={[[-100, 100]]} look="right" />
    <Meera x={890} y={1720} s={1.05} phone mood="focus" />
    <Bubble at={-40} x={60} y={1010} tail={0.3} size={54}>
      Hungry! 🍽️
    </Bubble>
  </AbsoluteFill>
);
