import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {HEAD} from '../../common';
import {bump, clamp, prog, springAt} from '../kit';

/**
 * Reusable flat-cartoon parts (bright fills, thick dark outlines) for the cartoon reels.
 * Everything is driven by absolute frames so it can be timed to narration words.
 */

export const OUT = '#2B2233';
export const SW = 6; // outline width
const MOUTH = '#8A2E43';

export type Who = 'rahul' | 'priya' | 'aman' | 'neha' | 'kabir';
export type Mood = 'happy' | 'confused' | 'shocked' | 'sleepy';

export const FRIENDS: Record<Who, {name: string; skin: string; shirt: string; shirt2: string; hair: string; pants: string; seed: number}> = {
  rahul: {name: 'Rahul', skin: '#E9B48C', shirt: '#4D8DFF', shirt2: '#2F6BE0', hair: '#2E2230', pants: '#3E4A72', seed: 0},
  priya: {name: 'Priya', skin: '#D9A07A', shirt: '#FF7FB0', shirt2: '#E8578F', hair: '#3A2523', pants: '#5B4A8B', seed: 1},
  aman: {name: 'Aman', skin: '#C88B63', shirt: '#4CC47E', shirt2: '#2FA060', hair: '#2B2026', pants: '#3A4D6B', seed: 2},
  neha: {name: 'Neha', skin: '#E3AA82', shirt: '#FFC93C', shirt2: '#F2A516', hair: '#33211F', pants: '#E24C6B', seed: 3},
  kabir: {name: 'Kabir', skin: '#B97E5A', shirt: '#FF8A3D', shirt2: '#E86A1C', hair: '#2A1F22', pants: '#2F3E5C', seed: 4},
};
export const WHO: Who[] = ['rahul', 'priya', 'neha', 'aman', 'kabir'];

/** Squash-and-stretch pop: returns [scaleX, scaleY] for an element appearing at `a` (and leaving at `until`). */
export const squash = (frame: number, a: number, until = 1e9) => {
  const s = springAt(frame, a, 9);
  const b = bump(frame, a + 2, 14);
  const out = until < 1e9 ? 1 - prog(frame, until, 7) : 1;
  return [s * (1 + 0.09 * b) * out, s * (1 - 0.08 * b) * out] as const;
};

type Window = [number, number];
const inWin = (frame: number, w?: Window[]) => !!w?.some(([a, b]) => frame >= a && frame < b);

/** Thick outlined limb as a quadratic stroke (outline stroke, then colour stroke). */
const Limb: React.FC<{d: string; color: string; w?: number}> = ({d, color, w = 20}) => (
  <>
    <path d={d} stroke={OUT} strokeWidth={w + SW * 2} strokeLinecap="round" fill="none" />
    <path d={d} stroke={color} strokeWidth={w} strokeLinecap="round" fill="none" />
  </>
);

export type FriendProps = {
  who: Who;
  /** Feet position (px) and scale (1 ≈ 340 px tall). */
  x: number;
  y: number;
  s?: number;
  mood?: Mood;
  talk?: Window[];
  /** 'on' | 'off' | undefined (no phone). */
  phone?: 'on' | 'off';
  /** 0 = arm down, 1 = arm up (right arm). */
  handUp?: number;
  wave?: boolean;
  walk?: boolean;
  /** 0..1 crown drop progress (spring value). */
  crown?: number;
  /** 0..1 flip into a cartoon server box. */
  server?: number;
  zzz?: boolean;
  question?: boolean;
  sweat?: boolean;
  /** Pop in at this frame (squash and stretch). */
  enter?: number;
  /** Look down at the phone. */
  look?: 'down' | 'left' | 'right';
  opacity?: number;
  mirror?: boolean;
  shake?: number;
  /** Optional colour overrides (extra generic characters). */
  colors?: Partial<{skin: string; shirt: string; shirt2: string; hair: string; pants: string}>;
  /** Optional headwear drawn over the hair. */
  hat?: 'hard' | 'headset';
};

export const Friend: React.FC<FriendProps> = (p) => {
  const frame = useCurrentFrame();
  const c = p.colors ? {...FRIENDS[p.who], ...p.colors} : FRIENDS[p.who];
  const s = p.s ?? 1;
  const mood = p.mood ?? 'happy';
  const seed = c.seed;
  // Idle bob, walk bounce, entry squash.
  const walkPh = frame * 0.42 + seed;
  const bob = p.walk ? -Math.abs(Math.sin(walkPh)) * 10 : Math.sin(frame / 9 + seed * 1.7) * 4;
  const [ex, ey] = p.enter !== undefined ? squash(frame, p.enter) : [1, 1];
  if (ex <= 0.001) return null;
  const breathe = 1 + 0.012 * Math.sin(frame / 11 + seed);
  const blink = (frame + seed * 23) % 96 < 4;
  const talking = inWin(frame, p.talk);
  const mo = talking ? Math.max(0, Math.min(1, 0.45 + 0.55 * Math.sin(frame * 1.15 + seed) * Math.abs(Math.sin(frame * 0.37)))) : 0;
  const swing = p.walk ? Math.sin(walkPh) * 26 : 0;
  const shake = p.shake ? Math.sin(frame * 2.2) * p.shake : 0;
  const lookX = p.look === 'left' ? -5 : p.look === 'right' ? 5 : 0;
  const lookY = p.look === 'down' || (p.phone && !p.look) ? 3 : 0;

  // Right arm angle (deg from straight down, outward positive).
  const up = p.handUp ?? 0;
  const upE = p.wave ? Math.max(up, 1) : up;
  const thR = 16 + upE * 124 + (p.wave ? Math.sin(frame / 3.2 + seed) * 20 : 0) + (p.walk ? -swing * 0.8 : 0);
  const LR = 74 + upE * 14;
  const rad = (d: number) => (d * Math.PI) / 180;
  const SR = {x: 136, y: 178};
  const HR = {x: SR.x + Math.sin(rad(thR)) * LR, y: SR.y + Math.cos(rad(thR)) * LR};
  const CR = {x: (SR.x + HR.x) / 2 + 8, y: (SR.y + HR.y) / 2 + 4};
  const SL = {x: 64, y: 178};
  const thL = 16 + (p.walk ? swing * 0.8 : 0);
  const HL = p.phone ? {x: 92, y: 212} : {x: SL.x - Math.sin(rad(thL)) * 74, y: SL.y + Math.cos(rad(thL)) * 74};
  const CL = p.phone ? {x: 40, y: 228} : {x: (SL.x + HL.x) / 2 - 8, y: (SL.y + HL.y) / 2 + 4};

  const rightArm = (
    <g>
      <Limb d={`M${SR.x},${SR.y} Q${CR.x},${CR.y} ${HR.x},${HR.y}`} color={c.shirt} w={22} />
      <circle cx={HR.x} cy={HR.y} r={14} fill={c.skin} stroke={OUT} strokeWidth={5} />
    </g>
  );
  const srv = p.server ?? 0;
  const showServer = srv > 0.5;
  const flipX = Math.max(0.04, Math.abs(Math.cos(srv * Math.PI)));

  const W = 280 * s;
  const H = 440 * s;
  const crownY = -(1 - (p.crown ?? 0)) * 300;

  const sleepy = mood === 'sleepy';
  const eye = (cx: number, left: boolean) => {
    if (sleepy || (blink && mood !== 'shocked')) return <path key={cx} d={`M${cx - 10},${100} Q${cx},${108} ${cx + 10},${100}`} stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />;
    if (mood === 'shocked')
      return (
        <g key={cx}>
          <circle cx={cx} cy={97} r={15} fill="#fff" stroke={OUT} strokeWidth={4} />
          <circle cx={cx + lookX * 0.6} cy={98 + lookY * 0.6} r={6} fill={OUT} />
        </g>
      );
    const big = mood === 'confused' && left ? 1.15 : 1;
    return (
      <g key={cx}>
        <ellipse cx={cx + lookX} cy={98 + lookY} rx={8.5 * big} ry={11.5 * big} fill={OUT} />
        <circle cx={cx + lookX + 3} cy={93 + lookY} r={3.2} fill="#fff" />
      </g>
    );
  };
  const brows = () => {
    const raise = mood === 'shocked' ? -10 : 0;
    if (mood === 'confused')
      return (
        <>
          <path d="M66,72 Q78,62 90,70" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />
          <path d="M110,82 Q122,80 134,84" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />
        </>
      );
    if (sleepy)
      return (
        <>
          <path d="M68,86 L88,88" stroke={OUT} strokeWidth={5} strokeLinecap="round" />
          <path d="M112,88 L132,86" stroke={OUT} strokeWidth={5} strokeLinecap="round" />
        </>
      );
    return (
      <>
        <path d={`M68,${80 + raise} Q78,${74 + raise} 88,${79 + raise}`} stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d={`M112,${79 + raise} Q122,${74 + raise} 132,${80 + raise}`} stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />
      </>
    );
  };
  const mouth = () => {
    if (talking)
      return (
        <g>
          <ellipse cx={100} cy={130} rx={13 + mo * 2} ry={3 + mo * 12} fill={MOUTH} stroke={OUT} strokeWidth={4.5} />
          {mo > 0.4 ? <ellipse cx={100} cy={136 + mo * 3} rx={7} ry={3 + mo * 2} fill="#FF7A8A" /> : null}
        </g>
      );
    if (mood === 'shocked') return <ellipse cx={100} cy={134} rx={11} ry={15} fill={MOUTH} stroke={OUT} strokeWidth={4.5} />;
    if (mood === 'confused') return <path d="M84,134 Q92,126 100,134 Q108,142 116,132" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />;
    if (sleepy) return <ellipse cx={100} cy={133} rx={6} ry={4} fill={MOUTH} stroke={OUT} strokeWidth={4} />;
    return <path d="M82,124 Q100,150 118,124 Z" fill={MOUTH} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />;
  };

  const capHair = 'M33,100 Q26,26 100,24 Q174,26 167,100 Q154,62 100,58 Q46,62 33,100 Z';
  const hairFront = () => {
    switch (p.who) {
      case 'rahul':
        return <path d="M33,100 L24,64 L46,58 L40,30 L68,40 L76,10 L98,32 L118,6 L128,36 L156,24 L154,54 L178,62 L167,100 Q154,64 100,60 Q46,64 33,100 Z" fill={c.hair} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />;
      case 'priya':
        return <path d="M33,104 Q24,26 100,24 Q176,26 167,104 Q160,70 128,60 Q110,84 70,80 Q50,82 33,104 Z" fill={c.hair} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />;
      case 'neha':
        return <path d="M33,104 Q24,26 100,24 Q176,26 167,104 Q150,64 100,62 Q50,64 33,104 Z" fill={c.hair} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />;
      case 'aman':
        return <path d={capHair} fill={c.hair} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />;
      case 'kabir':
        return (
          <g>
            <path d="M33,100 Q30,70 40,62 L160,62 Q170,70 167,100 Q150,76 100,74 Q50,76 33,100 Z" fill={c.hair} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M30,74 Q30,14 100,14 Q170,14 170,74 Z" fill="#2EC4B6" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M100,16 Q104,46 102,74" stroke={OUT} strokeWidth={4} fill="none" />
            <path d="M120,68 L206,72 Q214,84 196,88 L120,82 Z" fill="#1FA396" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <circle cx={100} cy={14} r={7} fill="#1FA396" stroke={OUT} strokeWidth={4} />
          </g>
        );
    }
  };
  const hairBack = () => {
    if (p.who === 'priya') {
      const sw = Math.sin(frame / 7 + seed) * 6;
      return (
        <g transform={`rotate(${sw} 160 60)`}>
          <ellipse cx={186} cy={92} rx={24} ry={50} transform="rotate(-22 186 92)" fill={c.hair} stroke={OUT} strokeWidth={SW} />
          <circle cx={164} cy={52} r={11} fill="#FF4F8B" stroke={OUT} strokeWidth={4} />
        </g>
      );
    }
    if (p.who === 'neha')
      return (
        <g>
          <circle cx={100} cy={18} r={27} fill={c.hair} stroke={OUT} strokeWidth={SW} />
          <path d="M78,30 Q100,40 122,30" stroke="#FF5D73" strokeWidth={7} fill="none" strokeLinecap="round" />
        </g>
      );
    return null;
  };

  const torso = () => {
    if (p.who === 'neha')
      return (
        <g>
          <path d="M60,192 Q60,150 100,150 Q140,150 140,192 L154,300 Q100,314 46,300 Z" fill={c.shirt} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
          <path d="M84,152 L100,178 L116,152" stroke={OUT} strokeWidth={4} fill="#FF8FA3" strokeLinejoin="round" />
          <path d="M50,288 Q100,300 150,288" stroke={c.shirt2} strokeWidth={8} fill="none" />
          {[200, 226, 252].map((yy) => (
            <circle key={yy} cx={100} cy={yy} r={4} fill={c.shirt2} />
          ))}
        </g>
      );
    return (
      <g>
        <path d="M58,194 Q58,150 100,150 Q142,150 142,194 L146,266 Q100,280 54,266 Z" fill={c.shirt} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
        {p.who === 'rahul' ? (
          <g>
            <path d="M68,156 Q100,184 132,156" stroke={OUT} strokeWidth={5} fill={c.shirt2} />
            <line x1={90} y1={172} x2={88} y2={204} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
            <line x1={110} y1={172} x2={112} y2={204} stroke="#fff" strokeWidth={4} strokeLinecap="round" />
            <path d="M72,232 L128,232 L122,258 L78,258 Z" fill={c.shirt2} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
          </g>
        ) : null}
        {p.who === 'priya' ? <path d="M78,154 Q100,176 122,154" stroke={OUT} strokeWidth={4} fill={c.skin} /> : null}
        {p.who === 'aman' ? (
          <g>
            <path d="M82,153 Q100,166 118,153" stroke={OUT} strokeWidth={4} fill={c.skin} />
            <text x={100} y={232} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={34} fill="#fff" stroke={OUT} strokeWidth={2}>
              {'</>'}
            </text>
          </g>
        ) : null}
        {p.who === 'kabir' ? (
          <g>
            <path d="M80,152 L100,174 L92,186 L72,160 Z" fill="#fff" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            <path d="M120,152 L100,174 L108,186 L128,160 Z" fill="#fff" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            {[198, 222, 246].map((yy) => (
              <circle key={yy} cx={100} cy={yy} r={4.5} fill="#fff" stroke={OUT} strokeWidth={2} />
            ))}
          </g>
        ) : null}
      </g>
    );
  };

  const legs = () => {
    const leg = (hx: number, ang: number, key: string) => {
      const L = p.who === 'neha' ? 58 : 66;
      const top = p.who === 'neha' ? 282 : 256;
      const fx = hx + Math.sin(rad(ang)) * L;
      const fy = top + Math.cos(rad(ang)) * L;
      return (
        <g key={key}>
          <Limb d={`M${hx},${top} L${fx},${fy}`} color={c.pants} w={24} />
          <ellipse cx={fx + 8} cy={fy + 8} rx={20} ry={11} fill={OUT} transform={`rotate(${-ang * 0.4} ${fx} ${fy})`} />
          <ellipse cx={fx + 12} cy={fy + 4} rx={6} ry={3} fill="#fff" opacity={0.45} transform={`rotate(${-ang * 0.4} ${fx} ${fy})`} />
        </g>
      );
    };
    return (
      <>
        {leg(84, swing, 'l')}
        {leg(116, -swing, 'r')}
      </>
    );
  };

  const phone = () =>
    p.phone ? (
      <g transform={`rotate(-10 ${HL.x} ${HL.y - 22})`}>
        <rect x={HL.x - 17} y={HL.y - 52} width={34} height={56} rx={8} fill={OUT} />
        <rect x={HL.x - 12} y={HL.y - 46} width={24} height={42} rx={4} fill={p.phone === 'on' ? '#7FE3FF' : '#4A4560'} />
        {p.phone === 'on' ? <rect x={HL.x - 8} y={HL.y - 40} width={14} height={6} rx={3} fill="#fff" /> : null}
        {p.phone === 'on' ? <rect x={HL.x - 4} y={HL.y - 30} width={12} height={6} rx={3} fill="#FFD23F" /> : null}
      </g>
    ) : null;

  const serverBox = () => (
    <g>
      <rect x={28} y={20} width={144} height={318} rx={26} fill="#E6ECF7" stroke={OUT} strokeWidth={SW} />
      <rect x={28} y={20} width={144} height={46} rx={22} fill={c.shirt} stroke={OUT} strokeWidth={SW} />
      <ellipse cx={72} cy={112} rx={8} ry={blink ? 1.5 : 11} fill={OUT} />
      <ellipse cx={128} cy={112} rx={8} ry={blink ? 1.5 : 11} fill={OUT} />
      <path d="M84,140 Q100,158 116,140 Z" fill={MOUTH} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      <circle cx={56} cy={132} r={8} fill="#FF8FA3" opacity={0.6} />
      <circle cx={144} cy={132} r={8} fill="#FF8FA3" opacity={0.6} />
      {[196, 240, 284].map((yy, i) => (
        <g key={yy}>
          <rect x={48} y={yy} width={104} height={30} rx={8} fill="#C9D3E8" stroke={OUT} strokeWidth={4} />
          <circle cx={138} cy={yy + 15} r={6} fill={(Math.floor(frame / 4) + i + seed) % 3 === 0 ? '#3BE07A' : '#1E7A45'} />
          <line x1={60} y1={yy + 15} x2={112} y2={yy + 15} stroke={OUT} strokeWidth={4} strokeLinecap="round" />
        </g>
      ))}
    </g>
  );

  const zz = () =>
    p.zzz
      ? [0, 1, 2].map((i) => {
          const t = ((frame + i * 18 + seed * 7) % 54) / 54;
          return (
            <text key={i} x={150 + t * 50 + i * 4} y={30 - t * 90} fontFamily={HEAD} fontWeight={700} fontSize={30 + t * 26} fill="#6A7BFF" stroke="#fff" strokeWidth={5} paintOrder="stroke" opacity={Math.sin(t * Math.PI)}>
              z
            </text>
          );
        })
      : null;

  return (
    <div style={{position: 'absolute', left: p.x - 140 * s, top: p.y - 405 * s, width: W, height: H, opacity: p.opacity ?? 1, transform: p.mirror ? 'scaleX(-1)' : undefined}}>
      <svg width={W} height={H} viewBox="-40 -60 280 440" style={{overflow: 'visible'}}>
        <ellipse cx={100} cy={346} rx={74 * ex} ry={13} fill="rgba(43,34,51,0.22)" />
        <g transform={`translate(${100 + shake} 345) scale(${ex * flipX} ${ey * breathe}) translate(-100 ${-345 + bob})`}>
          {showServer ? (
            serverBox()
          ) : (
            <g>
              {hairBack()}
              {legs()}
              <Limb d={`M${SL.x},${SL.y} Q${CL.x},${CL.y} ${HL.x},${HL.y}`} color={c.shirt} w={22} />
              {torso()}
              {upE <= 0.3 ? rightArm : null}
              <circle cx={32} cy={104} r={13} fill={c.skin} stroke={OUT} strokeWidth={SW} />
              <circle cx={168} cy={104} r={13} fill={c.skin} stroke={OUT} strokeWidth={SW} />
              <circle cx={100} cy={98} r={68} fill={c.skin} stroke={OUT} strokeWidth={SW} />
              {hairFront()}
              {brows()}
              {eye(78, true)}
              {eye(122, false)}
              <path d="M96,112 Q100,118 104,112" stroke={OUT} strokeWidth={4} fill="none" strokeLinecap="round" />
              <circle cx={62} cy={122} r={10} fill="#FF7F96" opacity={0.5} />
              <circle cx={138} cy={122} r={10} fill="#FF7F96" opacity={0.5} />
              {mouth()}
              {p.hat === 'hard' ? (
                <g>
                  <path d="M28,58 Q28,-8 100,-8 Q172,-8 172,58 Z" fill="#FFC93C" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
                  <path d="M100,-8 L100,56 M70,-2 Q62,24 64,56 M130,-2 Q138,24 136,56" stroke={OUT} strokeWidth={4} fill="none" />
                  <path d="M14,52 L186,52 Q192,66 180,68 L20,68 Q8,66 14,52 Z" fill="#F2A516" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
                </g>
              ) : null}
              {p.hat === 'headset' ? (
                <g>
                  <path d="M30,100 Q24,4 100,6 Q176,4 170,100" stroke={OUT} strokeWidth={16} fill="none" strokeLinecap="round" />
                  <path d="M30,100 Q24,4 100,6 Q176,4 170,100" stroke="#5B6CFF" strokeWidth={7} fill="none" strokeLinecap="round" />
                  <rect x={14} y={80} width={30} height={46} rx={12} fill="#FF5D73" stroke={OUT} strokeWidth={5} />
                  <rect x={156} y={80} width={30} height={46} rx={12} fill="#FF5D73" stroke={OUT} strokeWidth={5} />
                  <path d="M28,124 Q36,150 76,148" stroke={OUT} strokeWidth={6} fill="none" strokeLinecap="round" />
                  <circle cx={80} cy={147} r={8} fill={OUT} />
                </g>
              ) : null}
              {p.who === 'aman' ? (
                <g>
                  <circle cx={78} cy={99} r={19} fill="rgba(255,255,255,0.25)" stroke={OUT} strokeWidth={5} />
                  <circle cx={122} cy={99} r={19} fill="rgba(255,255,255,0.25)" stroke={OUT} strokeWidth={5} />
                  <path d="M97,97 Q100,93 103,97" stroke={OUT} strokeWidth={5} fill="none" />
                </g>
              ) : null}
              {upE > 0.3 ? rightArm : null}
              {phone()}
              <circle cx={HL.x} cy={HL.y} r={14} fill={c.skin} stroke={OUT} strokeWidth={5} />
              {p.sweat ? <path d={`M172,${54 + (frame % 30)} q-10,16 0,22 q10,-6 0,-22 Z`} fill="#7FD3FF" stroke={OUT} strokeWidth={3} /> : null}
            </g>
          )}
          {(p.crown ?? 0) > 0.01 && !showServer ? (
            <g transform={`translate(0 ${crownY}) rotate(${Math.sin(frame / 8) * 4} 100 10) translate(100 34) scale(1.35) translate(-100 -34)`}>
              <path d="M58,34 L64,-8 L84,14 L100,-22 L116,14 L136,-8 L142,34 Z" fill="#FFD23F" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
              <circle cx={100} cy={16} r={7} fill="#FF4F8B" stroke={OUT} strokeWidth={3} />
              <circle cx={74} cy={22} r={5} fill="#4D8DFF" stroke={OUT} strokeWidth={3} />
              <circle cx={126} cy={22} r={5} fill="#4CC47E" stroke={OUT} strokeWidth={3} />
            </g>
          ) : null}
          {zz()}
          {p.question ? (
            <text x={176} y={-6 + Math.sin(frame / 5 + seed) * 8} fontFamily={HEAD} fontWeight={700} fontSize={76} fill="#FF5D73" stroke={OUT} strokeWidth={5} paintOrder="stroke" transform={`rotate(${Math.sin(frame / 6) * 10} 190 -30)`}>
              ?
            </text>
          ) : null}
        </g>
      </svg>
    </div>
  );
};

/** Speech or thought bubble with a tail; positioned by its top-left box. Pops with squash-and-stretch. */
export const Bubble: React.FC<{at: number; until?: number; x: number; y: number; tail?: number; kind?: 'speech' | 'thought'; size?: number; bg?: string; color?: string; children: React.ReactNode; w?: number}> = ({at: a, until, x, y, tail = 0.3, kind = 'speech', size = 50, bg = '#fff', color = OUT, children, w}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a, until);
  if (sx <= 0.01) return null;
  const tilt = Math.sin(frame / 14 + a) * 1.2;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, transformOrigin: `${tail * 100}% 120%`, transform: `scale(${sx}, ${sy}) rotate(${tilt}deg)`}}>
      <div style={{position: 'relative', display: 'inline-block', background: bg, border: `${SW}px solid ${OUT}`, borderRadius: kind === 'thought' ? 60 : 40, padding: '16px 30px', boxShadow: `0 8px 0 rgba(43,34,51,0.25)`, fontFamily: HEAD, fontWeight: 700, fontSize: size, color, lineHeight: 1.1, whiteSpace: 'nowrap', textAlign: 'center'}}>
        {children}
        {kind === 'speech' ? (
          <svg width={60} height={46} style={{position: 'absolute', left: `calc(${tail * 100}% - 30px)`, bottom: -40, overflow: 'visible'}}>
            <path d="M6,0 L30,40 L48,0" fill={bg} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <rect x={4} y={-8} width={46} height={10} fill={bg} />
          </svg>
        ) : (
          <svg width={60} height={70} style={{position: 'absolute', left: `calc(${tail * 100}% - 20px)`, bottom: -66, overflow: 'visible'}}>
            <circle cx={20} cy={14} r={12} fill={bg} stroke={OUT} strokeWidth={5} />
            <circle cx={30} cy={44} r={7} fill={bg} stroke={OUT} strokeWidth={4} />
          </svg>
        )}
      </div>
    </div>
  );
};

/** Chunky rounded caption pill centred on x. */
export const Pill: React.FC<{at: number; until?: number; x?: number; y: number; bg: string; color?: string; size?: number; rot?: number; children: React.ReactNode}> = ({at: a, until, x = 540, y, bg, color = OUT, size = 66, rot = -2, children}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a, until);
  if (sx <= 0.01) return null;
  const wig = frame < a + 30 ? Math.sin((frame - a) * 0.9) * 5 * (1 - (frame - a) / 30) : Math.sin(frame / 16) * 0.8;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translateX(-50%) scale(${sx}, ${sy}) rotate(${rot + wig}deg)`, transformOrigin: '50% 50%'}}>
      <div style={{background: bg, border: `${SW}px solid ${OUT}`, borderRadius: 999, padding: '12px 44px', boxShadow: `0 10px 0 ${OUT}`, fontFamily: HEAD, fontWeight: 700, fontSize: size, color, whiteSpace: 'nowrap', lineHeight: 1.15}}>{children}</div>
    </div>
  );
};

/** Burst of four-point stars. */
export const Sparkles: React.FC<{at: number; x: number; y: number; r?: number; n?: number; color?: string; loop?: boolean}> = ({at: a, x, y, r = 120, n = 7, color = '#FFE45C', loop}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const len = 30;
  const t0 = frame - a;
  if (!loop && t0 > len) return null;
  return (
    <svg style={{position: 'absolute', left: x - r * 1.5, top: y - r * 1.5, overflow: 'visible'}} width={r * 3} height={r * 3}>
      {Array.from({length: n}).map((_, i) => {
        const t = loop ? ((t0 + i * 9) % len) / len : t0 / len;
        const ang = (i / n) * Math.PI * 2 + 0.4;
        const d = r * (0.4 + 0.7 * t);
        const cx = r * 1.5 + Math.cos(ang) * d;
        const cy = r * 1.5 + Math.sin(ang) * d;
        const sz = 22 * Math.sin(Math.PI * Math.min(1, t)) + 2;
        return <path key={i} d={`M${cx},${cy - sz} Q${cx},${cy} ${cx + sz},${cy} Q${cx},${cy} ${cx},${cy + sz} Q${cx},${cy} ${cx - sz},${cy} Q${cx},${cy} ${cx},${cy - sz} Z`} fill={color} stroke={OUT} strokeWidth={3} />;
      })}
    </svg>
  );
};

/** Cartoon "poof" cloud at (x, y). */
export const Poof: React.FC<{at: number; x: number; y: number}> = ({at: a, x, y}) => {
  const frame = useCurrentFrame();
  const t = (frame - a) / 26;
  if (t < 0 || t > 1) return null;
  const o = interpolate(t, [0, 0.15, 0.7, 1], [0, 1, 1, 0], clamp);
  const puffs = [
    [0, 0, 70],
    [-80, 20, 50],
    [80, 16, 54],
    [-44, -60, 48],
    [50, -56, 52],
    [0, 60, 46],
  ];
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: o}}>
      <svg width={1} height={1} style={{overflow: 'visible'}}>
        {puffs.map(([dx, dy, r], i) => (
          <circle key={i} cx={dx * (0.6 + t)} cy={dy * (0.6 + t)} r={1.1 * r * (0.5 + 0.7 * Math.min(1, t * 2))} fill="#F4F1FA" stroke={OUT} strokeWidth={SW} />
        ))}
      </svg>
      <div style={{position: 'absolute', left: -120, top: -46, width: 240, textAlign: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 64, color: '#B04BFF', WebkitTextStroke: `3px ${OUT}`, transform: `scale(${0.6 + 0.6 * Math.min(1, t * 3)}) rotate(-8deg)`}}>POOF!</div>
    </div>
  );
};

/** Stopwatch with a ticking hand. */
export const Stopwatch: React.FC<{at: number; x: number; y: number; size?: number}> = ({at: a, x, y, size = 220}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a);
  const ang = Math.floor((frame - a) / 6) * 30;
  const k = size / 200;
  return (
    <svg width={size} height={size * 1.15} viewBox="0 -30 200 230" style={{position: 'absolute', left: x - size / 2, top: y, overflow: 'visible', transform: `scale(${sx}, ${sy}) rotate(${Math.sin(frame / 2) * 2}deg)`}}>
      <rect x={84} y={-26} width={32} height={22} rx={6} fill="#FF5D73" stroke={OUT} strokeWidth={SW / k} />
      <circle cx={100} cy={100} r={90} fill="#fff" stroke={OUT} strokeWidth={10} />
      <circle cx={100} cy={100} r={72} fill="#FFF6D6" />
      {Array.from({length: 12}).map((_, i) => (
        <line key={i} x1={100 + Math.sin((i * Math.PI) / 6) * 64} y1={100 - Math.cos((i * Math.PI) / 6) * 64} x2={100 + Math.sin((i * Math.PI) / 6) * 76} y2={100 - Math.cos((i * Math.PI) / 6) * 76} stroke={OUT} strokeWidth={5} strokeLinecap="round" />
      ))}
      <line x1={100} y1={100} x2={100 + Math.sin((ang * Math.PI) / 180) * 58} y2={100 - Math.cos((ang * Math.PI) / 180) * 58} stroke="#FF5D73" strokeWidth={9} strokeLinecap="round" />
      <circle cx={100} cy={100} r={10} fill={OUT} />
    </svg>
  );
};

/** Wi-Fi icon whose bars flicker (patchy network). */
export const Wifi: React.FC<{size?: number; flicker?: boolean}> = ({size = 120, flicker = true}) => {
  const frame = useCurrentFrame();
  const on = (i: number) => (!flicker ? true : (Math.floor(frame / 5) * 7 + i * 3) % 11 > 4 - i);
  return (
    <svg width={size} height={size} viewBox="0 0 120 120">
      {[50, 34, 18].map((r, i) => (
        <path key={r} d={`M${60 - r},${88 - r * 0.2} A${r},${r} 0 0 1 ${60 + r},${88 - r * 0.2}`} stroke={on(i) ? OUT : 'rgba(43,34,51,0.2)'} strokeWidth={11} fill="none" strokeLinecap="round" transform={`translate(0 ${-r * 0.55})`} />
      ))}
      <circle cx={60} cy={88} r={9} fill={OUT} />
    </svg>
  );
};

/** Simple shop sign with a striped awning. */
export const ShopSign: React.FC<{at: number; x: number; y: number; label: string; color: string; w?: number}> = ({at: a, x, y, label, color, w = 230}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a);
  const swing = Math.sin(frame / 10 + x) * 3;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, transform: `scale(${sx}, ${sy}) rotate(${swing}deg)`, transformOrigin: '50% 0%'}}>
      <svg width={w} height={34} viewBox={`0 0 ${w} 34`} style={{display: 'block'}}>
        {Array.from({length: 6}).map((_, i) => (
          <path key={i} d={`M${(i * w) / 6},0 L${((i + 1) * w) / 6},0 L${((i + 1) * w) / 6},22 Q${((i + 0.5) * w) / 6},36 ${(i * w) / 6},22 Z`} fill={i % 2 ? '#fff' : color} stroke={OUT} strokeWidth={4} />
        ))}
      </svg>
      <div style={{marginTop: 4, background: '#FFF8E7', border: `${SW}px solid ${OUT}`, borderRadius: 18, padding: '8px 0', textAlign: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 38, color: OUT, boxShadow: `0 8px 0 rgba(43,34,51,0.25)`}}>{label}</div>
    </div>
  );
};

/** Big outlined cartoon title; each line pops at its own frame. */
export const Title: React.FC<{lines: {text: React.ReactNode; at: number; color?: string}[]; y: number; size?: number; until?: number}> = ({lines, y, size = 92, until}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: 60, width: 960, top: y, textAlign: 'center'}}>
      {lines.map((l, i) => {
        if (frame < l.at) return <div key={i} style={{height: size * 1.12}} />;
        const [sx, sy] = squash(frame, l.at, until);
        return (
          <div key={i} style={{fontFamily: HEAD, fontWeight: 700, fontSize: size, lineHeight: 1.12, color: l.color ?? '#fff', WebkitTextStroke: `${Math.round(size / 9)}px ${OUT}`, paintOrder: 'stroke fill', textShadow: `0 ${size / 12}px 0 ${OUT}`, transform: `scale(${Math.max(0, sx)}, ${Math.max(0, sy)}) rotate(${Math.sin(frame / 15 + i) * 1.2}deg)`, whiteSpace: 'nowrap'}}>
            {l.text}
          </div>
        );
      })}
    </div>
  );
};
