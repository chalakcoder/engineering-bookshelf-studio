import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {HEAD} from '../common';
import data from '../reel-cq-stream-hi.json';
import {bump, clamp, createReel, prog, springAt} from './kit';
import {Clouds, Ground, Sky} from './cartoon/Scenery';
import {Bubble, FRIENDS, Friend, FriendProps, OUT, Pill, Poof, SW, Sparkles, Who, squash} from './cartoon/Toon';
import {CITY, Confetti, CopyTile, EdgeServer, Flow, IndiaMap, MiniPhone, ORIGIN, PlayBurst, PowerSwitch, Pt, QualityBadge, ServerBot, SpikeGraph, Stadium, Stars, StreamScreen, inr} from './cartoon/Props';

/** Curiosity reel · DDIA Ch2 · IND vs PAK last over: why the live stream doesn't crash. Cartoon style (Hinglish audio, English visuals). */
const R = createReel(data);
const {at, segFrom, segTo, Segment} = R;
export const REELCQ_STREAM_FRAMES = R.FRAMES;

const S = 0.8;
const X: Record<Who, number> = {rahul: 200, priya: 370, neha: 540, aman: 710, kabir: 880};
const ORDER: Who[] = ['rahul', 'priya', 'neha', 'aman', 'kabir'];
const YELLOW = '#FFD84A';
const PINK = '#FF8FB8';
const MINT = '#7CE0A3';
const SKYB = '#8FD3FF';
const LILAC = '#C9B5FF';
const CORAL = '#FF7B72';

const txt = (size: number, color = OUT): React.CSSProperties => ({fontFamily: HEAD, fontWeight: 700, fontSize: size, color, lineHeight: 1.12});
/** Phone screen position for a Friend holding a phone. */
const phonePt = (x: number, feet: number, s: number): Pt => [x - 8 * s, feet - 158 * s];

/** White cartoon card (thick outline, hard shadow) that pops in. */
const Card: React.FC<{at: number; until?: number; x: number; y: number; w: number; bg?: string; children: React.ReactNode; style?: React.CSSProperties}> = ({at: a, until, x, y, w, bg = '#fff', children, style}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a, until);
  if (sx <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, boxSizing: 'border-box', background: bg, border: `${SW}px solid ${OUT}`, borderRadius: 40, boxShadow: `0 12px 0 ${OUT}`, transform: `scale(${sx}, ${sy}) rotate(${Math.sin(frame / 18) * 0.6}deg)`, ...style}}>
      {children}
    </div>
  );
};

/** Small label tag centred on x. */
const Tag: React.FC<{at: number; until?: number; x: number; y: number; bg?: string; size?: number; children: React.ReactNode}> = ({at: a, until, x, y, bg = '#fff', size = 32, children}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a, until);
  if (sx <= 0.01) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translateX(-50%) scale(${sx}, ${sy}) rotate(${Math.sin(frame / 13 + x) * 2}deg)`}}>
      <div style={{background: bg, border: `5px solid ${OUT}`, borderRadius: 999, padding: '6px 20px', boxShadow: `0 6px 0 ${OUT}`, ...txt(size), whiteSpace: 'nowrap'}}>{children}</div>
    </div>
  );
};

/** Emoji/text burst that pops and fades. */
const Burst: React.FC<{at: number; x: number; y: number; size?: number; len?: number; children: React.ReactNode}> = ({at: a, x, y, size = 160, len = 40, children}) => {
  const frame = useCurrentFrame();
  if (frame < a || frame > a + len) return null;
  const s = springAt(frame, a, 7);
  const o = 1 - prog(frame, a + len - 10, 10);
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${s}) rotate(${Math.sin((frame - a) * 0.8) * 8}deg)`, fontSize: size, opacity: o, lineHeight: 1}}>{children}</div>;
};

// ---------- 1. Hook ----------
const FANS: {who: Who; x: number; colors: FriendProps['colors']; label: string; word: string}[] = [
  {who: 'priya', x: 285, colors: {shirt: '#2EC4B6', shirt2: '#1FA396', pants: '#3A4D6B'}, label: 'Neighbour', word: 'पड़ोसी'},
  {who: 'kabir', x: 540, colors: {shirt: '#9B6BFF', shirt2: '#7A4FE0', pants: '#4A4560'}, label: 'Office pal', word: 'office'},
  {who: 'rahul', x: 795, colors: {hair: '#E4E0EA', shirt: '#FFF4D6', shirt2: '#E9DDBA', pants: '#7A5A3A', skin: '#C9946C'}, label: 'Chacha 👴', word: 'चाचा'},
];
const FAN_FEET = 1250;
const FAN_S = 0.55;
const FEET1 = 1500;

const PlayButton: React.FC<{at: number; press: number; until: number}> = ({at: a, press, until}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a, until);
  if (sx <= 0.01) return null;
  const p = bump(frame, press - 4, 12);
  const finger = interpolate(frame, [a + 6, press - 2, press + 6], [-60, 0, -30], clamp);
  return (
    <div style={{position: 'absolute', left: 540 - 70, top: 950, width: 140, height: 120, transform: `scale(${sx * (1 + 0.1 * p)}, ${sy * (1 - 0.25 * p)})`, transformOrigin: '50% 100%'}}>
      <svg width={140} height={110} viewBox="0 0 140 110" style={{overflow: 'visible'}}>
        <rect x={6} y={14} width={128} height={90} rx={45} fill="#B01E33" stroke={OUT} strokeWidth={SW} />
        <rect x={6} y={6} width={128} height={84} rx={42} fill="#FF4B5C" stroke={OUT} strokeWidth={SW} />
        <path d="M56,26 L92,48 L56,70 Z" fill="#fff" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      </svg>
      <div style={{position: 'absolute', left: 92, top: 40 - finger, fontSize: 80, transform: 'rotate(-20deg)'}}>👆</div>
    </div>
  );
};

const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const crore = at('करोड़ों');
  const phone = at('phone');
  const all = at('सब');
  const play = at('play');
  const crash = at('crash');
  const stream = at('stream');
  const n = frame < crore ? 0 : frame < play ? 5e7 * Math.pow(interpolate(frame, [crore, play], [0, 1], clamp), 2.2) * 0.9 : interpolate(frame, [play, play + 10], [4.5e7, 5e7], clamp);
  const sources: Pt[] = [...ORDER.map((w) => phonePt(X[w], FEET1, S)), ...FANS.map((f) => phonePt(f.x, FAN_FEET, FAN_S))];
  const excited = frame >= play && frame < crash;
  return (
    <Segment n={1}>
      <StreamScreen x={120} y={300} w={840} enter={3} scoreAt={at('last')} shake={frame >= crash && frame < crash + 20 ? 6 * (1 - (frame - crash) / 20) : 0} />
      <Burst at={play} x={540} y={540} size={200} len={28}>
        ▶️
      </Burst>
      <Pill at={crore} y={840} bg="#fff" size={52} rot={-1}>
        👀 Viewers: <span style={{color: frame >= play ? '#E8243C' : OUT}}>{inr(n)}{frame >= play ? '+' : ''}</span>
      </Pill>
      {frame >= play ? <Tag at={play + 6} until={stream} x={850} y={790} bg={YELLOW} size={34}>crores! 🤯</Tag> : null}
      {FANS.map((f) => (
        <Tag key={f.label} at={at(f.word)} until={all} x={f.x} y={1000} bg={SKYB}>
          {f.label}
        </Tag>
      ))}
      <PlayButton at={all} press={play} until={stream - 4} />
      <Pill at={crash} y={950} bg={CORAL} size={58} rot={-2}>
        Why doesn&apos;t it crash? 🤔
      </Pill>
      {FANS.map((f, i) => (
        <Friend key={f.label} who={f.who} colors={f.colors} x={f.x} y={FAN_FEET} s={FAN_S} enter={at(f.word)} phone="on" look="down" mood={excited ? 'shocked' : frame >= crash ? 'confused' : 'happy'} handUp={excited ? springAt(frame, play + i * 2, 8) * 0.8 : 0} />
      ))}
      {ORDER.map((w, i) => (
        <Friend
          key={w}
          who={w}
          x={X[w]}
          y={FEET1}
          s={S}
          enter={phone + i * 3}
          phone="on"
          look="down"
          mood={excited ? 'shocked' : frame >= crash ? 'confused' : 'happy'}
          question={frame >= crash + 4 && i % 2 === 0}
          handUp={excited ? springAt(frame, play + i * 2, 8) : 0}
        />
      ))}
      <PlayBurst at={play} from={sources} to={[540, 520]} per={2} />
      {frame >= play && frame < play + 10 ? <AbsoluteFill style={{background: '#fff', opacity: 0.5 * (1 - (frame - play) / 10)}} /> : null}
      <Sparkles at={play + 4} x={540} y={560} r={260} n={10} />
    </Segment>
  );
};

// ---------- 2. Problem ----------
const RING: Pt[] = [
  [170, 470],
  [150, 700],
  [190, 930],
  [910, 470],
  [925, 700],
  [890, 930],
  [320, 990],
  [760, 990],
];
const EDGE_SRC: Pt[] = [
  [-40, 300],
  [1120, 320],
  [-40, 820],
  [1120, 860],
  [300, 1300],
  [780, 1300],
  [540, 1340],
  [-40, 1100],
  [1120, 1120],
];

const Problem: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(2);
  const srv = at('server', 2);
  const shocked = at('आता', 2);
  const sweat = at('वो', 2);
  const sit = at('बैठ', 2);
  const many = at('करोड़ों', 2);
  const one = at('server,', 2);
  const load = at('load', 2);
  const big = at('बड़ा', 2);
  const mood = frame < shocked ? 'happy' : frame < sweat ? 'shocked' : frame < sit ? 'sweat' : 'dead';
  const target: Pt[] = [[540, 690]];
  return (
    <Segment n={2}>
      {RING.map((p2, i) => (
        <MiniPhone key={i} x={p2[0]} y={p2[1]} enter={at('video', 2) + i * 2} seed={i} tilt={i < 3 ? 8 : -8} />
      ))}
      <Flow from={RING} to={target} start={srv} per={3} period={34} />
      <Flow from={[...RING, ...EDGE_SRC]} to={target} start={many} per={4} period={28} color="#FF8FB8" r={10} />
      <ServerBot x={540} y={900} w={280} enter={a + 4} mood={mood} smoke={frame >= sit} wobble={frame >= sweat && frame < sit + 30 ? 4 : 0} sit={springAt(frame, sit + 4, 10)} seed={1} />
      <Burst at={sit} x={540} y={520} size={190} len={50}>
        💥
      </Burst>
      <Pill at={a + 4} until={one} y={290} bg={LILAC} size={58} rot={-2}>
        Just 1 server? 🤔
      </Pill>
      <Pill at={one} y={290} bg={YELLOW} size={50} rot={2}>
        1 server vs crores of requests
      </Pill>
      <Tag at={sit + 8} until={load} x={540} y={925} bg={CORAL} size={40}>
        Server down 😵
      </Tag>
      <Pill at={load} x={540} y={1010} bg={CORAL} size={50} rot={-3}>
        Load spike 📈
      </Pill>
      <SpikeGraph at={load + 4} big={big} x={140} y={1090} w={800} h={200} />
    </Segment>
  );
};

// ---------- 3. CDN ----------
const MX = 150;
const MY = 410;
const MS = 1.1;
const mp = (p2: Pt): Pt => [MX + p2[0] * MS, MY + p2[1] * MS];
const CITIES: {name: string; word: string; side: 'l' | 'r'}[] = [
  {name: 'Delhi', word: 'Delhi', side: 'l'},
  {name: 'Mumbai', word: 'Mumbai', side: 'l'},
  {name: 'Patna', word: 'Patna', side: 'r'},
  {name: 'Kolkata', word: 'हर', side: 'r'},
  {name: 'Chennai', word: 'शहर', side: 'r'},
  {name: 'Bengaluru', word: 'पास।', side: 'l'},
];
const SMALL: Pt[] = [
  [232, 80],
  [190, 255],
  [340, 262],
  [520, 262],
  [380, 320],
  [230, 340],
  [130, 345],
  [240, 470],
  [370, 425],
  [300, 470],
  [222, 525],
  [290, 620],
];
const YOU: Pt = [262, 628];

const Cdn: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(3);
  const copies = at('copies', 3);
  const thousands = at('हज़ारों', 3);
  const cdn = at('CDN', 3);
  const you = at('अपने', 3);
  const near = at('नज़दीकी', 3);
  const watch = at('देखते', 3);
  const o = mp(ORIGIN);
  const fly = (st: number, dest: Pt, s = 1) => {
    const t = interpolate(frame, [st, st + 20], [0, 1], clamp);
    if (frame < st || t >= 1) return null;
    const e = t * t * (3 - 2 * t);
    return <CopyTile key={`${st}-${dest[0]}`} x={o[0] + (dest[0] - o[0]) * e} y={o[1] - 30 + (dest[1] - 30 - o[1] + 30) * e - Math.sin(t * Math.PI) * 120} s={s} rot={t * 360} />;
  };
  const youP = mp(YOU);
  const bng = mp(CITY.Bengaluru);
  const redO = prog(frame, you + 4, 8) * (1 - prog(frame, near + 4, 10));
  const green = prog(frame, near, 10);
  return (
    <Segment n={3}>
      <Pill at={a + 4} until={cdn} y={290} bg={YELLOW} size={52} rot={-2}>
        Trick 1: bring video closer 🎬
      </Pill>
      <Pill at={cdn} y={290} bg={MINT} size={56} rot={2}>
        CDN: copies close to you
      </Pill>
      <IndiaMap x={MX} y={MY} s={MS} enter={a + 6} />
      {/* origin */}
      {frame >= a + 14 ? (
        <div style={{position: 'absolute', left: o[0] - 70, top: o[1] - 70, width: 140, transform: `scale(${squash(frame, a + 14)[0]}, ${squash(frame, a + 14)[1]})`}}>
          <div style={{background: '#5B6CFF', border: `${SW}px solid ${OUT}`, borderRadius: 24, height: 90, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 8px 0 ${OUT}`, transform: `scale(${1 + 0.08 * bump(frame, copies, 12)})`}}>
            <span style={{fontSize: 52}}>🎬</span>
          </div>
          <div style={{...txt(30, '#fff'), textAlign: 'center', marginTop: 10, WebkitTextStroke: `6px ${OUT}`, paintOrder: 'stroke fill'}}>Origin</div>
        </div>
      ) : null}
      {SMALL.map((p2, i) => (
        <EdgeServer key={i} x={mp(p2)[0]} y={mp(p2)[1]} at={thousands + i * 3 + 18} s={0.6} color={SKYB} />
      ))}
      {SMALL.map((p2, i) => fly(thousands + i * 3, mp(p2), 0.6))}
      {CITIES.map((c, i) => {
        const p2 = mp(CITY[c.name]);
        const land = copies + i * 5 + 18;
        const lab = at(c.word, 3);
        return (
          <React.Fragment key={c.name}>
            <EdgeServer x={p2[0]} y={p2[1] + 8} at={land} color={CORAL} />
            {frame >= lab ? (
              <div style={{position: 'absolute', top: p2[1] - 46, left: c.side === 'r' ? p2[0] + 30 : undefined, right: c.side === 'l' ? 1080 - p2[0] + 30 : undefined, transform: `scale(${squash(frame, lab)[0]}, ${squash(frame, lab)[1]})`}}>
                <div style={{background: '#fff', border: `4px solid ${OUT}`, borderRadius: 999, padding: '2px 14px', ...txt(30), whiteSpace: 'nowrap', boxShadow: `0 5px 0 ${OUT}`}}>📍 {c.name}</div>
              </div>
            ) : null}
          </React.Fragment>
        );
      })}
      {CITIES.map((c, i) => fly(copies + i * 5, [mp(CITY[c.name])[0], mp(CITY[c.name])[1] - 10]))}
      {/* you → far origin ✗, then nearest ✓ */}
      {redO > 0 ? (
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, opacity: redO}}>
          <line x1={youP[0]} y1={youP[1]} x2={o[0]} y2={o[1]} stroke="#FF4B5C" strokeWidth={9} strokeDasharray="16 12" strokeDashoffset={-frame * 2} />
          <text x={(youP[0] + o[0]) / 2 + 14} y={(youP[1] + o[1]) / 2} fontFamily={HEAD} fontWeight={700} fontSize={60} fill="#FF4B5C" stroke={OUT} strokeWidth={4} paintOrder="stroke">
            ✗ far
          </text>
        </svg>
      ) : null}
      {green > 0 ? (
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
          <line x1={youP[0]} y1={youP[1]} x2={youP[0] + (bng[0] - youP[0]) * green} y2={youP[1] + (bng[1] - 20 - youP[1]) * green} stroke={OUT} strokeWidth={18} strokeLinecap="round" />
          <line x1={youP[0]} y1={youP[1]} x2={youP[0] + (bng[0] - youP[0]) * green} y2={youP[1] + (bng[1] - 20 - youP[1]) * green} stroke="#3BE07A" strokeWidth={9} strokeLinecap="round" />
          {[0, 1].map((k) => {
            const t = ((frame - near + k * 9) % 18) / 18;
            return <circle key={k} cx={bng[0] + (youP[0] - bng[0]) * t} cy={bng[1] - 20 + (youP[1] - bng[1] + 20) * t} r={9} fill={YELLOW} stroke={OUT} strokeWidth={3} />;
          })}
        </svg>
      ) : null}
      {frame >= you ? (
        <div style={{position: 'absolute', left: youP[0] - 32, top: youP[1] - 32, width: 64, height: 64, borderRadius: 32, background: FRIENDS.priya.shirt, border: `5px solid ${OUT}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 34, transform: `scale(${squash(frame, you)[0]}, ${squash(frame, you)[1]})`, boxShadow: `0 0 0 ${8 + 8 * Math.abs(Math.sin(frame / 6))}px rgba(255,127,176,0.35)`}}>📱</div>
      ) : null}
      <Tag at={you + 2} x={youP[0] - 10} y={youP[1] + 46} bg={PINK} size={30}>
        You
      </Tag>
      <Pill at={near + 6} x={330} y={1200} bg={MINT} size={42} rot={-2}>
        nearest server ✓
      </Pill>
      <Friend who="priya" x={870} y={1440} s={0.62} enter={a + 10} phone="on" look="down" talk={[[watch, watch + 26]]} mood={frame >= near ? 'happy' : 'happy'} handUp={bump(frame, watch, 40)} />
      <Bubble at={watch} x={700} y={1080} tail={0.7} size={42}>
        No lag! ⚡
      </Bubble>
    </Segment>
  );
};

// ---------- 4. Scale out ----------
const GCOLS = [180, 360, 540, 720, 900];
const GROWS = [600, 800, 1000];
const GRID: {x: number; y: number; r: number; c: number}[] = GROWS.flatMap((y, r) => GCOLS.map((x, c) => ({x, y, r, c})));
const TIRED = 7; // row 1, col 2
const NEIGH = [2, 6, 8, 12];
const PH4: Pt[] = [150, 280, 410, 540, 670, 800, 930].map((x) => [x, 1150] as Pt);

const ScaleOut: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(4);
  const no = at('नहीं,', 4);
  const waves = [at('सैकड़ों', 4), at('छोटे', 4), at('servers', 4)];
  const scale = at('scale', 4);
  const loadF = at('Load', 4);
  const split = at('बँट', 4);
  const tired = at('थक', 4);
  const rest = at('बाकी', 4);
  const lvl = prog(frame, loadF + 8, 24);
  const loadOf = (i: number) => {
    if (i === TIRED) return 0.45 * lvl * (1 - prog(frame, tired, 14));
    const extra = NEIGH.includes(i) ? 0.22 * prog(frame, tired + 10, 16) : 0;
    return 0.45 * lvl + extra + (lvl > 0.9 ? Math.sin(frame / 7 + i) * 0.03 : 0);
  };
  const targets: Pt[] = GRID.map((g) => [g.x, g.y - 110]);
  return (
    <Segment n={4}>
      <Pill at={a + 4} until={scale} y={290} bg={YELLOW} size={54} rot={-2}>
        Trick 2: many small servers
      </Pill>
      <Pill at={scale} y={290} bg={MINT} size={76} rot={2}>
        Scale out ➡️➡️
      </Pill>
      <ServerBot x={540} y={1000} w={360} enter={a + 6} until={no} mood="sweat" load={1} wobble={3} seed={2} />
      <Poof at={no} x={540} y={760} />
      {GRID.map((g, i) => (
        <ServerBot key={i} x={g.x} y={g.y} w={128} enter={waves[g.r] + g.c * 2} mood={i === TIRED && frame >= tired ? 'sleepy' : 'happy'} load={frame >= loadF ? loadOf(i) : undefined} seed={i} color={['#5B6CFF', '#4CC47E', '#FF8A3D'][g.r]} />
      ))}
      {waves.map((w, k) => (
        <Tag key={k} at={w + 4} until={w + 26} x={[300, 780, 540][k]} y={GROWS[k] - 130} bg={YELLOW} size={44}>
          +100
        </Tag>
      ))}
      {PH4.map((p2, i) => (
        <MiniPhone key={i} x={p2[0]} y={p2[1]} s={0.75} enter={loadF - 10 + i * 2} seed={i} />
      ))}
      <Flow
        from={PH4}
        to={targets}
        start={loadF}
        per={4}
        period={30}
        arc={20}
        pick={(i, k, f) => {
          const idx = (i * 2 + k * 3) % GRID.length;
          if (f >= tired + 6 && idx === TIRED) return NEIGH[k % NEIGH.length];
          return idx;
        }}
      />
      <Tag at={split} until={rest} x={540} y={1225} bg={SKYB} size={42}>
        Load split evenly ⚖️
      </Tag>
      <Tag at={tired + 6} x={GCOLS[2]} y={GROWS[1] - 220} bg="#E9E4F2" size={30}>
        tired 😴
      </Tag>
      <Pill at={rest} y={1220} bg={MINT} size={50} rot={-2}>
        Others take over 💪
      </Pill>
    </Segment>
  );
};

// ---------- 5. Pre-scale ----------
const Clock: React.FC<{h: number; m: number}> = ({h, m}) => {
  const ma = (m / 60) * 360;
  const ha = ((h % 12) / 12) * 360 + (m / 60) * 30;
  const r = (d: number) => (d * Math.PI) / 180;
  return (
    <svg width={130} height={130} viewBox="0 0 130 130">
      <circle cx={65} cy={65} r={58} fill="#FFF6D6" stroke={OUT} strokeWidth={8} />
      {Array.from({length: 12}).map((_, i) => (
        <circle key={i} cx={65 + Math.sin(r(i * 30)) * 46} cy={65 - Math.cos(r(i * 30)) * 46} r={3.5} fill={OUT} />
      ))}
      <line x1={65} y1={65} x2={65 + Math.sin(r(ha)) * 28} y2={65 - Math.cos(r(ha)) * 28} stroke={OUT} strokeWidth={9} strokeLinecap="round" />
      <line x1={65} y1={65} x2={65 + Math.sin(r(ma)) * 42} y2={65 - Math.cos(r(ma)) * 42} stroke="#FF5D73" strokeWidth={6} strokeLinecap="round" />
      <circle cx={65} cy={65} r={7} fill={OUT} />
    </svg>
  );
};

const SCOLS = [180, 360, 540, 720, 900];
const Prescale: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(5);
  const time = at('time', 5);
  const eng = at('engineers', 5);
  const toss = at('toss', 5);
  const extra = at('extra', 5);
  const on = at('चालू', 5);
  const traffic = at('Traffic', 5);
  const ready = at('तैयार', 5);
  const crowd = at('भीड़', 5);
  const quality = at('quality', 5);
  const less = at('कम', 5);
  const stops = at('रुकता', 5);
  // clock: 6:30 → 7:00 (engineers) → 7:30 (traffic)
  const mins = 390 + 30 * prog(frame, eng, 20) + 30 * prog(frame, traffic, 20);
  const hh = Math.floor(mins / 60);
  const mm = Math.round(mins % 60);
  const nowLabel = `${hh - 12 > 0 ? hh - 12 : hh}:${mm < 10 ? '0' : ''}${mm === 60 ? '00' : mm} pm`;
  const lit = (i: number) => frame >= on + 4 + i * 5;
  const srcL: Pt[] = [
    [-40, 700],
    [-40, 820],
    [1120, 700],
    [1120, 820],
    [-40, 980],
    [1120, 980],
    [320, 1330],
    [760, 1330],
  ];
  const tgts: Pt[] = SCOLS.map((x) => [x, 720]);
  return (
    <Segment n={5}>
      <Flow from={srcL} to={tgts} start={traffic} per={4} period={32} color={YELLOW} />
      <Flow from={srcL} to={tgts} start={crowd} per={4} period={26} color="#FF8FB8" r={10} />
      <Pill at={a + 4} until={ready} y={290} bg={LILAC} size={56} rot={-2}>
        Smartest trick 🧠
      </Pill>
      <Pill at={ready} y={290} bg={YELLOW} size={52} rot={2}>
        Pre-scale for known spikes
      </Pill>
      <Card at={a + 10} x={120} y={410} w={840} style={{padding: '14px 26px', display: 'flex', alignItems: 'center', gap: 22, transform: undefined}}>
        <div style={{transform: `scale(${1 + 0.12 * bump(frame, time, 16)})`}}>
          <Clock h={hh} m={mm % 60} />
        </div>
        <div>
          <div style={{...txt(56), transform: `scale(${1 + 0.1 * bump(frame, time, 16)})`, transformOrigin: '0 50%'}}>
            Match: <span style={{color: '#E8243C'}}>7:30 pm</span> 🏏
          </div>
          <div style={{...txt(40, '#6C6585'), marginTop: 4}}>
            Now: <span style={{color: frame >= traffic ? '#1E9E58' : OUT}}>{nowLabel}</span>
            {frame >= traffic ? ' · LIVE 🔴' : frame >= eng ? ' · get ready!' : ''}
          </div>
        </div>
      </Card>
      {SCOLS.map((x, i) => (
        <React.Fragment key={x}>
          <ServerBot x={x} y={860} w={118} enter={time + 10 + i * 4} mood={!lit(i) ? 'off' : frame >= crowd + 10 && frame < quality ? 'sweat' : 'happy'} seed={i} color={['#5B6CFF', '#4CC47E', '#FF8A3D', '#FF7FB0', '#2EC4B6'][i]} load={lit(i) && frame >= traffic ? 0.35 + 0.3 * prog(frame, traffic, 30) + 0.25 * prog(frame, crowd, 20) - 0.3 * prog(frame, less, 20) : undefined} />
          <Sparkles at={on + 4 + i * 5} x={x} y={770} r={70} n={6} />
          <Tag at={ready + 4 + i * 3} x={x} y={622} bg={MINT} size={30}>
            ✓
          </Tag>
        </React.Fragment>
      ))}
      <Tag at={extra} until={traffic} x={540} y={600} bg={SKYB} size={36}>
        +extra servers at 7:00 pm
      </Tag>
      <Tag at={traffic + 6} until={crowd} x={540} y={900} bg="#fff" size={40}>
        Crowd arrives… all green ✓
      </Tag>
      <PowerSwitch x={540} y={960} at={eng + 8} flip={on} until={crowd} />
      <Bubble at={toss} until={on + 30} x={60} y={935} tail={0.4} size={40}>
        Before the toss!
      </Bubble>
      <StreamScreen x={300} y={900} w={480} enter={crowd + 4} lowQ={prog(frame, less, 16)} compact />
      <QualityBadge x={540} y={1200} at={quality} drop={less} />
      <Tag at={stops} x={540} y={1110} bg={YELLOW} size={40}>
        Match never stops 🏏
      </Tag>
      <Friend who="rahul" hat="hard" x={170} y={1450} s={0.78} enter={eng} handUp={springAt(frame, on - 6, 8) * (1 - prog(frame, on + 30, 10))} talk={[[toss, toss + 30]]} mood={frame >= crowd && frame < less ? 'shocked' : 'happy'} />
      <Friend who="aman" hat="headset" x={910} y={1450} s={0.78} enter={eng + 5} mirror look="right" wave={frame >= ready && frame < ready + 40} mood={frame >= crowd && frame < less ? 'shocked' : 'happy'} />
    </Segment>
  );
};

// ---------- 6. Takeaway ----------
const Takeaway: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(6);
  const know = at('अपना', 6);
  const chips = [
    {t: 'who?', w: at('कितने', 6)},
    {t: 'when?', w: at('कब', 6)},
    {t: 'how much?', w: at('कितना', 6)},
  ];
  const sc = at('scale', 6);
  const near = at('data', 6);
  const spike = at('spike', 6);
  const done = at('तैयार', 6);
  const CardRow: React.FC<{at: number; y: number; bg: string; n: number; children: React.ReactNode}> = ({at: a2, y, bg, n, children}) => (
    <Card at={a2} x={110} y={y} w={860} bg={bg} style={{padding: '14px 26px', display: 'flex', alignItems: 'center', gap: 20}}>
      <div style={{width: 64, height: 64, borderRadius: 32, background: OUT, color: '#fff', ...txt(40, '#fff'), display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{n}</div>
      <div style={txt(52)}>{children}</div>
    </Card>
  );
  return (
    <Segment n={6}>
      <Confetti at={a + 2} until={segTo(6) + 2} n={40} />
      <Sparkles at={done} x={540} y={1150} r={240} n={10} />
      <Pill at={a + 4} y={290} bg={YELLOW} size={70} rot={-2}>
        India wins! 🏆
      </Pill>
      <Tag at={at('chapter', 6)} x={540} y={405} bg={LILAC} size={34}>
        📘 DDIA · Chapter 2
      </Tag>
      <Card at={know} x={110} y={490} w={860} bg="#fff" style={{padding: '14px 26px'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
          <div style={{width: 64, height: 64, borderRadius: 32, background: OUT, ...txt(40, '#fff'), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>1</div>
          <div style={txt(52)}>Know your load</div>
        </div>
        <div style={{display: 'flex', gap: 14, marginTop: 12, marginLeft: 84}}>
          {chips.map((c) =>
            frame >= c.w ? (
              <div key={c.t} style={{background: SKYB, border: `4px solid ${OUT}`, borderRadius: 999, padding: '4px 18px', ...txt(36), transform: `scale(${squash(frame, c.w)[0]}, ${squash(frame, c.w)[1]})`}}>
                {c.t}
              </div>
            ) : (
              <div key={c.t} style={{width: 10, height: 50}} />
            ),
          )}
        </div>
      </Card>
      <CardRow at={sc} y={700} bg={MINT} n={2}>
        Scale out ➡️
      </CardRow>
      <CardRow at={near} y={830} bg={PINK} n={3}>
        Keep data near users 📍
      </CardRow>
      <CardRow at={spike} y={960} bg={YELLOW} n={4}>
        Prepare for known spikes 📅
      </CardRow>
      {ORDER.map((w, i) => (
        <Friend key={w} who={w} x={X[w]} y={1450} s={0.78} enter={a + i * 3} handUp={springAt(frame, a + 8 + i * 3, 8) * (frame < know ? 1 : 0.6 + 0.4 * Math.abs(Math.sin(frame / 10 + i)))} wave={frame >= done} mood={frame < a + 50 ? 'shocked' : 'happy'} talk={frame < a + 50 ? [[a + 6, a + 50]] : []} />
      ))}
      <Sparkles at={a + 6} x={540} y={330} r={260} n={10} />
    </Segment>
  );
};

// ---------- 7. CTA ----------
const Outro: React.FC = () => {
  const a = segFrom(7);
  return (
    <Segment n={7}>
      {ORDER.map((w, i) => (
        <Friend key={w} who={w} x={220 + i * 160} y={1640} s={0.6} enter={a + 6 + i * 4} wave mood="happy" phone={i % 2 ? 'on' : undefined} />
      ))}
    </Segment>
  );
};

const Backdrop: React.FC = () => {
  const frame = useCurrentFrame();
  const stad1 = 1 - prog(frame, segFrom(2) - 8, 16);
  const stad6 = prog(frame, segFrom(6) - 8, 16) * (1 - prog(frame, segFrom(7) - 8, 16));
  const stad = Math.max(stad1, stad6);
  const nightCta = prog(frame, segFrom(7) - 8, 16);
  const day = prog(frame, segFrom(3) - 8, 16) * (1 - prog(frame, segFrom(6) - 8, 16));
  const seg = frame < segFrom(2) ? 1 : frame < segFrom(3) ? 2 : frame < segFrom(6) ? 3 : frame < segFrom(7) ? 6 : 7;
  const ground =
    seg === 1 || seg === 6
      ? {color: '#4CB860', edge: '#3A9A4C'}
      : seg === 2
        ? {color: '#B9627E', edge: '#9C4C66'}
        : seg === 7
          ? {color: '#3B2B6B', edge: '#2E2157'}
          : {color: '#F3C892', edge: '#E3A96B'};
  return (
    <>
      <Sky
        scenes={[
          {from: 0, colors: ['#120B33', '#2B1F66 55%', '#4B2F86']},
          {from: segFrom(2), colors: ['#3A1F5C', '#B4436C 60%', '#FF9E7A']},
          {from: segFrom(3), colors: ['#7FD0FF', '#BDE8FF 55%', '#FFF3C4']},
          {from: segFrom(4), colors: ['#A996FF', '#E3CCFF 55%', '#FFE0EE']},
          {from: segFrom(5), colors: ['#5B3D9E', '#FF8E7A 60%', '#FFC98A']},
          {from: segFrom(6), colors: ['#140C3A', '#2E1F6E 55%', '#53358F']},
          {from: segFrom(7), colors: ['#24174D', '#3E2A78 60%', '#5B3D8F']},
        ]}
      />
      <Stars opacity={Math.max(stad, nightCta)} />
      <Clouds opacity={day} />
      <Stadium opacity={stad} cheer={stad6} />
      <div style={{position: 'absolute', left: 60, top: 180, width: 370, height: 54, borderRadius: 27, background: 'rgba(43,34,51,0.72)'}} />
      <Ground y={1450} color={ground.color} edge={ground.edge} />
    </>
  );
};

export const ReelCqStreamHi: React.FC = () => (
  <R.Shell series="DDIA · CHAPTER 2" glow={[]} noHook>
    <Backdrop />
    <Hook />
    <Problem />
    <Cdn />
    <ScaleOut />
    <Prescale />
    <Takeaway />
    <Outro />
    <R.Cta n={7} ask="Which match did you last watch live?" />
  </R.Shell>
);

/** Cartoon-style cover (1080×1920 still). */
export const ReelCqStreamCover: React.FC = () => (
  <AbsoluteFill style={{backgroundImage: 'linear-gradient(180deg, #120B33, #2B1F66 55%, #4B2F86)'}}>
    <Stars />
    <Stadium top={1000} cheer={1} />
    <Ground y={1450} color="#4CB860" edge="#3A9A4C" />
    <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center'}}>
      <div style={{...txt(140, '#fff'), WebkitTextStroke: `15px ${OUT}`, paintOrder: 'stroke fill', textShadow: `0 12px 0 ${OUT}`}}>Crores</div>
      <div style={{...txt(140, YELLOW), WebkitTextStroke: `15px ${OUT}`, paintOrder: 'stroke fill', textShadow: `0 12px 0 ${OUT}`}}>press play.</div>
      <div style={{display: 'inline-block', marginTop: 34, transform: 'rotate(-3deg)', background: YELLOW, border: `${SW}px solid ${OUT}`, borderRadius: 999, padding: '14px 56px', boxShadow: `0 12px 0 ${OUT}`, ...txt(96), fontStyle: 'italic'}}>Why no crash? 🤔</div>
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 880, textAlign: 'center'}}>
      <div style={{display: 'inline-block', background: '#fff', border: `${SW}px solid ${OUT}`, borderRadius: 999, padding: '10px 40px', ...txt(44), boxShadow: `0 8px 0 ${OUT}`}}>How live streams scale · DDIA Ch 2</div>
    </div>
    {[
      [150, 1020, -12],
      [930, 1010, 12],
      [540, 1050, 0],
    ].map(([x, y, r], i) => (
      <div key={i} style={{position: 'absolute', left: x - 40, top: y, transform: `rotate(${r}deg)`}}>
        <svg width={80} height={80} viewBox="-40 -40 80 80">
          <circle r={34} fill="#fff" stroke={OUT} strokeWidth={6} />
          <path d="M-11,-17 L18,0 L-11,17 Z" fill="#FF4B5C" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        </svg>
      </div>
    ))}
    {ORDER.map((w, i) => (
      <Friend key={w} who={w} x={X[w]} y={1480} s={0.85} phone="on" mood={i % 2 ? 'shocked' : 'happy'} look="down" handUp={i === 2 ? 1 : 0} />
    ))}
  </AbsoluteFill>
);
