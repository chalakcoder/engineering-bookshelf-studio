import React from 'react';
import {useCurrentFrame} from 'remotion';
import {HEAD} from '../../../common';
import {bump} from '../../kit';
import {OUT, SW, squash} from '../Toon';

/**
 * AWS Networking #7 (Site-to-Site VPN vs Direct Connect) cast and world.
 * Cast: Lakshmi (factory plant manager, 40s) and Tenzin (young network engineer).
 * World: a Pune factory (left), AWS cloud city (right), a public highway with an armoured
 * glass IPsec tunnel (Site-to-Site VPN) and a private railway viaduct (Direct Connect) between them.
 * Everything is driven by absolute frames.
 */

const MOUTH = '#7E2440';
type Win = [number, number];
const inWin = (frame: number, w?: Win[]) => !!w?.some(([a, b]) => frame >= a && frame < b);
const talkOpen = (frame: number, seed: number) => Math.max(0, Math.min(1, 0.45 + 0.55 * Math.sin(frame * 1.2 + seed) * Math.abs(Math.sin(frame * 0.41 + seed))));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
type P2 = {x: number; y: number};
const mix = (a: P2, b: P2, t: number): P2 => ({x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t)});
export const vtxt = (size: number, color = OUT) => ({fontFamily: HEAD, fontWeight: 700, fontSize: size, fill: color}) as const;
const rnd = (i: number) => {
  const v = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
};

const Limb: React.FC<{d: string; color: string; w?: number}> = ({d, color, w = 24}) => (
  <>
    <path d={d} stroke={OUT} strokeWidth={w + SW * 2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d={d} stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </>
);

type EyeS = 'open' | 'closed' | 'happy' | 'wide';
/** Almond eye with a small pupil (this cast's eye style). */
const Eye: React.FC<{cx: number; cy: number; r?: number; state: EyeS; lx?: number; ly?: number}> = ({cx, cy, r = 10, state, lx = 0, ly = 0}) => {
  if (state === 'closed') return <path d={`M${cx - r},${cy} Q${cx},${cy + 6} ${cx + r},${cy}`} stroke={OUT} strokeWidth={4.5} fill="none" strokeLinecap="round" />;
  if (state === 'happy') return <path d={`M${cx - r},${cy + 4} Q${cx},${cy - 9} ${cx + r},${cy + 4}`} stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />;
  const rr = state === 'wide' ? r * 1.3 : r;
  return (
    <g>
      <path d={`M${cx - rr * 1.2},${cy} Q${cx},${cy - rr * 1.25} ${cx + rr * 1.2},${cy} Q${cx},${cy + rr * 1.1} ${cx - rr * 1.2},${cy} Z`} fill="#fff" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      <circle cx={cx + lx} cy={cy + ly} r={rr * 0.55} fill={OUT} />
      <circle cx={cx + lx + 2.2} cy={cy + ly - 2.2} r={2.3} fill="#fff" />
    </g>
  );
};

/** Feet at (x, y); figure ≈ 600 px tall at s = 1. */
const Rig: React.FC<{x: number; y: number; s: number; enter?: number; until?: number; mirror?: boolean; seed: number; shake?: number; hop?: number; children: (frame: number) => React.ReactNode}> = ({x, y, s, enter, until, mirror, seed, shake = 0, hop = 0, children}) => {
  const frame = useCurrentFrame();
  const [ex, ey] = enter !== undefined ? squash(frame, enter, until) : until !== undefined ? squash(frame, -100, until) : [1, 1];
  if (ex <= 0.001) return null;
  const breathe = 1 + 0.014 * Math.sin(frame / 11 + seed);
  const bob = Math.sin(frame / 9 + seed * 1.7) * 3 - hop * 40;
  const sh = shake ? Math.sin(frame * 2.3) * shake : 0;
  return (
    <div style={{position: 'absolute', left: x - 180 * s, top: y - 690 * s, width: 360 * s, height: 700 * s, transform: mirror ? 'scaleX(-1)' : undefined}}>
      <svg width={360 * s} height={700 * s} viewBox="-60 -100 360 700" style={{overflow: 'visible'}}>
        <ellipse cx={120} cy={588} rx={88 * ex} ry={13} fill="rgba(43,34,51,0.22)" />
        <g transform={`translate(${120 + sh} 588) scale(${ex} ${ey * breathe}) translate(-120 ${-588 + bob})`}>{children(frame)}</g>
      </svg>
    </div>
  );
};

const Sweat: React.FC<{frame: number; x: number; y: number}> = ({frame, x, y}) => {
  const t = (frame % 32) / 32;
  return <path d={`M${x},${y + t * 40} q-10,16 0,22 q10,-6 0,-22 Z`} fill="#7FD3FF" stroke={OUT} strokeWidth={3.5} opacity={1 - t * 0.7} />;
};

// ================================================================== Lakshmi
export type LakshmiMood = 'calm' | 'proud' | 'worried' | 'alarmed';
export type LakshmiProps = {
  x: number;
  y: number;
  s?: number;
  mood?: LakshmiMood;
  talk?: Win[];
  /** 0..1 walkie-talkie raised to her mouth (left hand). */
  radio?: number;
  /** 0..1 right arm pointing up-right. */
  point?: number;
  /** 0..1 right thumbs-up. */
  thumbs?: number;
  /** 0..1 hands on hips (confident). */
  hips?: number;
  wave?: boolean;
  enter?: number;
  until?: number;
  mirror?: boolean;
  look?: 'left' | 'right' | 'up' | 'down';
  hop?: number;
};

const LK = {skin: '#A0663F', skin2: '#8A5533', hair: '#1B1416', grey: '#C9C2CF', suit: '#26386E', suit2: '#1B2953', strip: '#FFD23F', helmet: '#FBFBF7', helmet2: '#D9DCE6', rim: '#8E99A8', boot: '#4A2E1E', radio: '#2E2A36'};

export const Lakshmi: React.FC<LakshmiProps> = (p) => {
  const s = p.s ?? 1;
  const mood = p.mood ?? 'calm';
  const seed = 3.7;
  return (
    <Rig x={p.x} y={p.y} s={s} enter={p.enter} until={p.until} mirror={p.mirror} seed={seed} shake={mood === 'alarmed' ? 0.9 : 0} hop={p.hop}>
      {(frame) => {
        const blink = (frame + 23) % 97 < 4;
        const talking = inWin(frame, p.talk);
        const mo = talking ? talkOpen(frame, seed) : 0;
        const lx = p.look === 'left' ? -4 : p.look === 'right' ? 4 : 0;
        const ly = p.look === 'down' ? 4 : p.look === 'up' ? -4 : 0;
        const eye: EyeS = mood === 'proud' && !talking ? 'happy' : blink ? 'closed' : mood === 'alarmed' ? 'wide' : 'open';
        const SL = {x: 64, y: 222};
        const SR = {x: 176, y: 222};
        let EL = {x: 44, y: 296};
        let HL = {x: 52, y: 362};
        let ER = {x: 196, y: 296};
        let HR = {x: 188, y: 362};
        const hp = p.hips ?? 0;
        if (hp > 0) {
          EL = mix(EL, {x: 14, y: 290}, hp);
          HL = mix(HL, {x: 58, y: 340}, hp);
          ER = mix(ER, {x: 226, y: 290}, hp);
          HR = mix(HR, {x: 182, y: 340}, hp);
        }
        const rd = p.radio ?? 0;
        if (rd > 0) {
          EL = mix(EL, {x: 40, y: 250}, rd);
          HL = mix(HL, {x: 86, y: 176}, rd);
        }
        const pt = p.point ?? 0;
        if (pt > 0) {
          ER = mix(ER, {x: 224, y: 198}, pt);
          HR = mix(HR, {x: 264, y: 128}, pt);
        }
        const th = p.thumbs ?? 0;
        if (th > 0) {
          ER = mix(ER, {x: 222, y: 272}, th);
          HR = mix(HR, {x: 216, y: 214}, th);
        }
        if (p.wave) {
          const w = Math.sin(frame / 3.2) * 16;
          ER = {x: 220, y: 184};
          HR = {x: 232 + w, y: 98};
        }
        const arm = (S: P2, E: P2, H: P2, key: string, extra?: 'finger' | 'thumb') => (
          <g key={key}>
            {/* rolled sleeve: navy upper arm, skin forearm */}
            <Limb d={`M${S.x},${S.y} Q${E.x},${E.y} ${H.x},${H.y}`} color={LK.skin} w={22} />
            <Limb d={`M${S.x},${S.y} L${E.x},${E.y}`} color={LK.suit} w={32} />
            <ellipse cx={E.x} cy={E.y} rx={19} ry={11} fill="#3B4E8C" stroke={OUT} strokeWidth={4} transform={`rotate(${(Math.atan2(E.y - S.y, E.x - S.x) * 180) / Math.PI + 90} ${E.x} ${E.y})`} />
            {extra === 'finger' ? <Limb d={`M${H.x},${H.y} L${H.x + 16},${H.y - 22}`} color={LK.skin} w={8} /> : null}
            {extra === 'thumb' ? <Limb d={`M${H.x},${H.y - 4} L${H.x},${H.y - 26}`} color={LK.skin} w={9} /> : null}
            <circle cx={H.x} cy={H.y} r={14} fill={LK.skin} stroke={OUT} strokeWidth={5} />
          </g>
        );
        const brows = () => {
          if (mood === 'worried') return <path d="M84,100 Q98,92 112,98 M128,98 Q142,92 156,100" stroke={OUT} strokeWidth={6} fill="none" strokeLinecap="round" />;
          const up = mood === 'alarmed' ? -9 : 0;
          // confident: slightly arched, outer ends down
          return <path d={`M84,${104 + up} Q98,${94 + up} 112,${98 + up} M128,${98 + up} Q142,${94 + up} 156,${104 + up}`} stroke={OUT} strokeWidth={6} fill="none" strokeLinecap="round" />;
        };
        const mouth = () => {
          if (talking)
            return (
              <g>
                <ellipse cx={120} cy={166} rx={11 + mo * 2} ry={3 + mo * 9} fill={MOUTH} stroke={OUT} strokeWidth={4} />
                {mo > 0.45 ? <ellipse cx={120} cy={171} rx={5} ry={2.5} fill="#FF7A8A" /> : null}
              </g>
            );
          if (mood === 'alarmed') return <ellipse cx={120} cy={166} rx={10} ry={13} fill={MOUTH} stroke={OUT} strokeWidth={4} />;
          if (mood === 'worried') return <path d="M106,170 Q120,160 134,170" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />;
          if (mood === 'proud')
            return (
              <g>
                <path d="M102,158 Q120,188 138,158 Z" fill={MOUTH} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
                <path d="M107,160 L133,160 L131,165 L109,165 Z" fill="#fff" />
              </g>
            );
          // calm: confident half smile
          return <path d="M104,162 Q122,174 138,158" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />;
        };
        const radio = (
          <g transform={`translate(${HL.x} ${HL.y}) rotate(${-10 + rd * 18})`}>
            <line x1={10} y1={-40} x2={14} y2={-78} stroke={OUT} strokeWidth={6} strokeLinecap="round" />
            <circle cx={14} cy={-80} r={5} fill="#E8243C" stroke={OUT} strokeWidth={2.5} />
            <rect x={-14} y={-46} width={34} height={70} rx={8} fill={LK.radio} stroke={OUT} strokeWidth={4.5} />
            <rect x={-8} y={-36} width={22} height={14} rx={3} fill={(frame >> 3) % 2 && rd > 0.5 ? '#7CF0A0' : '#4FB879'} stroke={OUT} strokeWidth={2} />
            {[0, 1, 2].map((i) => (
              <line key={i} x1={-6} y1={-12 + i * 9} x2={12} y2={-12 + i * 9} stroke="#8C8399" strokeWidth={3} strokeLinecap="round" />
            ))}
          </g>
        );
        return (
          <g>
            {/* high bun peeking behind the helmet */}
            <circle cx={150} cy={46} r={24} fill={LK.hair} stroke={OUT} strokeWidth={5} />
            <path d="M136,38 Q150,28 164,40" stroke={LK.grey} strokeWidth={4} fill="none" strokeLinecap="round" />
            {/* coverall legs + boots */}
            <path d="M68,330 L172,330 L178,560 L132,560 L120,410 L108,560 L62,560 Z" fill={LK.suit} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M64,470 L114,470 M128,470 L176,470" stroke={LK.strip} strokeWidth={10} />
            <path d="M64,470 L114,470 M128,470 L176,470" stroke={OUT} strokeWidth={2} opacity={0.3} />
            <path d="M58,556 L114,556 L116,584 L50,584 Q46,566 58,556 Z" fill={LK.boot} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
            <path d="M126,556 L182,556 Q194,566 190,584 L124,584 Z" fill={LK.boot} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
            <rect x={108} y={162} width={24} height={32} fill={LK.skin2} stroke={OUT} strokeWidth={5} />
            {/* coverall torso */}
            <path d="M58,226 Q60,190 120,186 Q180,190 182,226 L186,350 Q120,362 54,350 Z" fill={LK.suit} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M96,190 L120,226 L144,190" fill="#3B4E8C" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            <line x1={120} y1={226} x2={120} y2={350} stroke={LK.suit2} strokeWidth={4} />
            <rect x={56} y={318} width={130} height={20} fill={LK.suit2} stroke={OUT} strokeWidth={4} />
            <rect x={110} y={316} width={20} height={24} rx={4} fill="#C9C3D3" stroke={OUT} strokeWidth={3} />
            <path d="M58,286 L182,286" stroke={LK.strip} strokeWidth={10} />
            {/* name patch + pen */}
            <rect x={132} y={236} width={40} height={24} rx={4} fill="#fff" stroke={OUT} strokeWidth={3} />
            <line x1={138} y1={248} x2={166} y2={248} stroke={LK.suit} strokeWidth={3} />
            <rect x={78} y={232} width={8} height={30} rx={3} fill="#E8243C" stroke={OUT} strokeWidth={2} />
            {arm(SL, EL, HL, 'al')}
            {rd > 0 || hp < 0.5 ? radio : null}
            {arm(SR, ER, HR, 'ar', pt > 0.4 ? 'finger' : th > 0.4 ? 'thumb' : undefined)}
            {/* ears */}
            <ellipse cx={68} cy={128} rx={9} ry={13} fill={LK.skin} stroke={OUT} strokeWidth={4.5} />
            <ellipse cx={172} cy={128} rx={9} ry={13} fill={LK.skin} stroke={OUT} strokeWidth={4.5} />
            {/* squarish face */}
            <path d="M70,100 Q70,70 120,70 Q170,70 170,100 L168,150 Q164,186 120,188 Q76,186 72,150 Z" fill={LK.skin} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            {/* hair at temples */}
            <path d="M72,112 Q72,78 100,76 L92,104 Z M168,112 Q168,78 140,76 L148,104 Z" fill={LK.hair} stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" />
            <path d="M160,84 L164,108" stroke={LK.grey} strokeWidth={4} strokeLinecap="round" />
            {/* safety helmet */}
            <g transform={`rotate(${Math.sin(frame / 18) * 1.2} 120 70)`}>
              <path d="M62,84 Q62,22 120,20 Q178,22 178,84 Z" fill={LK.helmet} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
              <path d="M112,22 L112,84 M128,22 L128,84" stroke={LK.helmet2} strokeWidth={8} />
              <path d="M46,84 Q120,100 194,84 L194,94 Q120,110 46,94 Z" fill={LK.helmet} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
              <rect x={78} y={48} width={30} height={16} rx={4} fill="#3D7BFF" stroke={OUT} strokeWidth={3} />
            </g>
            {brows()}
            <Eye cx={100} cy={126} r={9} state={eye} lx={lx} ly={ly} />
            <Eye cx={140} cy={126} r={9} state={eye} lx={lx} ly={ly} />
            {/* steel-rimmed round glasses */}
            <circle cx={100} cy={126} r={17} fill="rgba(220,240,255,0.25)" stroke={LK.rim} strokeWidth={4.5} />
            <circle cx={140} cy={126} r={17} fill="rgba(220,240,255,0.25)" stroke={LK.rim} strokeWidth={4.5} />
            <path d="M117,124 Q120,120 123,124 M83,122 L70,118 M157,122 L170,118" stroke={LK.rim} strokeWidth={4} fill="none" />
            <path d="M117,138 Q113,150 120,151 Q125,151 126,147" stroke={OUT} strokeWidth={3.5} fill="none" strokeLinecap="round" />
            <circle cx={120} cy={104} r={3.5} fill="#C0283C" />
            <ellipse cx={88} cy={156} rx={9} ry={5} fill="#E0607A" opacity={mood === 'proud' ? 0.5 : 0.25} />
            <ellipse cx={152} cy={156} rx={9} ry={5} fill="#E0607A" opacity={mood === 'proud' ? 0.5 : 0.25} />
            {mouth()}
            {mood === 'worried' || mood === 'alarmed' ? <Sweat frame={frame} x={176} y={96} /> : null}
          </g>
        );
      }}
    </Rig>
  );
};

// ================================================================== Tenzin
export type TenzinMood = 'happy' | 'explain' | 'worried' | 'shock';
export type TenzinProps = {
  x: number;
  y: number;
  s?: number;
  mood?: TenzinMood;
  talk?: Win[];
  /** 0..1 right arm pointing up-left. */
  point?: number;
  thumbs?: number;
  cheer?: number;
  wave?: boolean;
  /** Cable bundle coiled over his shoulder. */
  cable?: boolean;
  enter?: number;
  until?: number;
  mirror?: boolean;
  look?: 'left' | 'right' | 'up' | 'down';
  hop?: number;
};

const TZ = {skin: '#E9C29A', skin2: '#D9A97C', hair: '#14111A', jacket: '#E8363F', jacket2: '#B9242D', jeans: '#36456E', shoe: '#F4F4F8', sole: '#9AA3B8', c1: '#2F8CFF', c2: '#FFD23F', c3: '#3BC47A'};

export const Tenzin: React.FC<TenzinProps> = (p) => {
  const s = p.s ?? 1;
  const mood = p.mood ?? 'happy';
  const seed = 8.3;
  const cable = p.cable ?? true;
  return (
    <Rig x={p.x} y={p.y} s={s} enter={p.enter} until={p.until} mirror={p.mirror} seed={seed} shake={mood === 'worried' ? 0.8 : 0} hop={p.hop}>
      {(frame) => {
        const blink = (frame + 41) % 83 < 4;
        const talking = inWin(frame, p.talk) || (mood === 'explain' && !p.talk);
        const mo = talking ? talkOpen(frame, seed) : 0;
        const lx = p.look === 'left' ? -4 : p.look === 'right' ? 4 : 0;
        const ly = p.look === 'down' ? 4 : p.look === 'up' ? -4 : 0;
        const eye: EyeS = blink ? 'closed' : mood === 'shock' || mood === 'worried' ? 'wide' : mood === 'happy' && !talking ? 'happy' : 'open';
        const SL = {x: 56, y: 226};
        const SR = {x: 184, y: 226};
        let EL = {x: 34, y: 300};
        let HL = {x: 44, y: 366};
        let ER = {x: 206, y: 300};
        let HR = {x: 196, y: 366};
        const pt = p.point ?? 0;
        if (pt > 0) {
          ER = mix(ER, {x: 226, y: 202}, pt);
          HR = mix(HR, {x: 262, y: 132}, pt);
        }
        const th = p.thumbs ?? 0;
        if (th > 0) {
          ER = mix(ER, {x: 226, y: 274}, th);
          HR = mix(HR, {x: 220, y: 216}, th);
        }
        const ch = p.cheer ?? 0;
        if (ch > 0) {
          ER = mix(ER, {x: 224, y: 170}, ch);
          HR = mix(HR, {x: 248, y: 88}, ch);
          EL = mix(EL, {x: 16, y: 170}, ch);
          HL = mix(HL, {x: -8, y: 88}, ch);
        }
        if (p.wave) {
          const w = Math.sin(frame / 3) * 16;
          ER = {x: 224, y: 186};
          HR = {x: 236 + w, y: 100};
        }
        const arm = (S: P2, E: P2, H: P2, key: string, extra?: 'finger' | 'thumb') => (
          <g key={key}>
            {/* puffy sleeve: thick red segments */}
            <Limb d={`M${S.x},${S.y} Q${E.x},${E.y} ${H.x},${H.y}`} color={TZ.jacket} w={36} />
            <circle cx={E.x} cy={E.y} r={20} fill={TZ.jacket2} stroke={OUT} strokeWidth={4} />
            <ellipse cx={lerp(E.x, H.x, 0.8)} cy={lerp(E.y, H.y, 0.8)} rx={17} ry={12} fill={TZ.jacket2} stroke={OUT} strokeWidth={4} />
            {extra === 'finger' ? <Limb d={`M${H.x},${H.y} L${H.x + 16},${H.y - 22}`} color={TZ.skin} w={8} /> : null}
            {extra === 'thumb' ? <Limb d={`M${H.x},${H.y - 4} L${H.x},${H.y - 26}`} color={TZ.skin} w={9} /> : null}
            <circle cx={H.x} cy={H.y} r={14} fill={TZ.skin} stroke={OUT} strokeWidth={5} />
          </g>
        );
        const mouth = () => {
          if (talking)
            return (
              <g>
                <ellipse cx={120} cy={168} rx={12 + mo * 2} ry={3 + mo * 10} fill={MOUTH} stroke={OUT} strokeWidth={4} />
                {mo > 0.45 ? <ellipse cx={120} cy={174} rx={6} ry={2.5} fill="#FF7A8A" /> : null}
              </g>
            );
          if (mood === 'shock') return <ellipse cx={120} cy={170} rx={11} ry={14} fill={MOUTH} stroke={OUT} strokeWidth={4} />;
          if (mood === 'worried') return <path d="M104,172 q4,-5 8,0 q4,5 8,0 q4,-5 8,0 q4,5 8,0" stroke={OUT} strokeWidth={4.5} fill="none" strokeLinecap="round" />;
          return (
            <g>
              <path d="M98,158 Q120,194 142,158 Z" fill={MOUTH} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
              <path d="M104,160 L136,160 L134,166 L106,166 Z" fill="#fff" />
            </g>
          );
        };
        const browUp = mood === 'shock' || mood === 'worried' ? -6 : 0;
        return (
          <g>
            {/* jeans + sneakers */}
            <path d="M74,380 L166,380 L170,560 L130,560 L120,430 L110,560 L70,560 Z" fill={TZ.jeans} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M54,560 L112,560 Q118,572 112,584 L50,584 Q44,570 54,560 Z" fill={TZ.shoe} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
            <path d="M128,560 L186,560 Q196,570 190,584 L128,584 Q122,572 128,560 Z" fill={TZ.shoe} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
            <path d="M50,580 L112,580 M128,580 L190,580" stroke={TZ.sole} strokeWidth={5} />
            <rect x={108} y={168} width={24} height={26} fill={TZ.skin2} stroke={OUT} strokeWidth={5} />
            {/* puffy jacket: stacked rounded bands */}
            {[0, 1, 2, 3].map((i) => (
              <path key={i} d={`M${48 - i * 2},${206 + i * 46} Q120,${194 + i * 46} ${192 + i * 2},${206 + i * 46} Q${206 + i * 2},${228 + i * 46} ${192 + i * 2},${252 + i * 46} Q120,${262 + i * 46} ${48 - i * 2},${252 + i * 46} Q${34 - i * 2},${228 + i * 46} ${48 - i * 2},${206 + i * 46} Z`} fill={i % 2 ? TZ.jacket2 : TZ.jacket} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            ))}
            <line x1={120} y1={196} x2={120} y2={396} stroke={OUT} strokeWidth={4} />
            <rect x={114} y={214} width={12} height={20} rx={3} fill="#C9C3D3" stroke={OUT} strokeWidth={2.5} />
            {/* collar */}
            <path d="M84,196 Q120,214 156,196 L150,176 Q120,190 90,176 Z" fill={TZ.jacket2} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
            {arm(SL, EL, HL, 'al')}
            {/* cable bundle over his left shoulder, across the chest */}
            {cable ? (
              <g transform={`rotate(${Math.sin(frame / 13) * 2} 70 220)`}>
                {[TZ.c1, TZ.c2, TZ.c3].map((c, i) => (
                  <ellipse key={c} cx={62 + i * 5} cy={262 + i * 3} rx={44 - i * 4} ry={62 - i * 4} fill="none" stroke={OUT} strokeWidth={13} transform="rotate(-24 66 262)" />
                ))}
                {[TZ.c1, TZ.c2, TZ.c3].map((c, i) => (
                  <ellipse key={`c${c}`} cx={62 + i * 5} cy={262 + i * 3} rx={44 - i * 4} ry={62 - i * 4} fill="none" stroke={c} strokeWidth={7} transform="rotate(-24 66 262)" />
                ))}
                <rect x={26} y={318} width={18} height={14} rx={3} fill="#fff" stroke={OUT} strokeWidth={3} transform="rotate(-30 35 325)" />
              </g>
            ) : null}
            {arm(SR, ER, HR, 'ar', pt > 0.4 ? 'finger' : th > 0.4 ? 'thumb' : undefined)}
            {/* ears */}
            <ellipse cx={66} cy={132} rx={9} ry={13} fill={TZ.skin} stroke={OUT} strokeWidth={4.5} />
            <ellipse cx={174} cy={132} rx={9} ry={13} fill={TZ.skin} stroke={OUT} strokeWidth={4.5} />
            {/* round soft face */}
            <ellipse cx={120} cy={132} rx={55} ry={54} fill={TZ.skin} stroke={OUT} strokeWidth={SW} />
            {/* straight black hair with a blunt fringe */}
            <path d={`M62,124 Q58,62 120,58 Q182,62 178,124 L170,124 L168,104 L72,104 L70,124 Z`} fill={TZ.hair} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            <path d={`M72,104 L168,104 L166,${110 + Math.sin(frame / 10) * 1.5} L74,${110 + Math.sin(frame / 10) * 1.5} Z`} fill={TZ.hair} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            {[86, 104, 122, 140, 156].map((xx) => (
              <line key={xx} x1={xx} y1={80} x2={xx + 2} y2={106} stroke="#3A3446" strokeWidth={3} strokeLinecap="round" />
            ))}
            <path d={`M86,${120 + browUp} L110,${118 + browUp} M130,${118 + browUp} L154,${120 + browUp}`} stroke={OUT} strokeWidth={5.5} fill="none" strokeLinecap="round" />
            <Eye cx={98} cy={136} r={9} state={eye} lx={lx} ly={ly} />
            <Eye cx={142} cy={136} r={9} state={eye} lx={lx} ly={ly} />
            <path d="M118,146 Q116,154 122,154" stroke={OUT} strokeWidth={3.5} fill="none" strokeLinecap="round" />
            <ellipse cx={84} cy={156} rx={10} ry={6} fill="#FF6F8E" opacity={0.45} />
            <ellipse cx={156} cy={156} rx={10} ry={6} fill="#FF6F8E" opacity={0.45} />
            {mouth()}
            {mood === 'worried' ? <Sweat frame={frame} x={176} y={92} /> : null}
          </g>
        );
      }}
    </Rig>
  );
};

// ================================================================== world geometry
/** Shared layout: factory left, AWS right, rail viaduct (Direct Connect) above the highway (VPN). */
export const VW = {
  ground: 1320,
  fx: 300, // factory right wall
  ax: 800, // AWS gate x
  roadTop: 1172,
  laneB: 1306, // truck lane ground
  tubeY: 1206, // tunnel centre
  tubeR: 28,
  railY: 960, // rail top
  stationX: 548,
  routerX: 300,
};

const Puff: React.FC<{x: number; y: number; w: number; fill?: string}> = ({x, y, w, fill = '#fff'}) => (
  <g transform={`translate(${x} ${y}) scale(${w / 200})`}>
    <path d="M-90,20 Q-100,-14 -64,-18 Q-58,-56 -16,-48 Q4,-78 44,-56 Q86,-62 84,-22 Q112,-12 96,20 Z" fill={fill} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
  </g>
);

/** Sky, factory yard, factory and AWS cloud city (full-frame SVG). */
export const VpnWorld: React.FC<{night?: number; dim?: number; gate?: 'vgw' | 'tgw' | 'none'; gateGlow?: number; railPortal?: boolean}> = ({night = 0, dim = 0, gate = 'none', gateGlow = 0, railPortal = true}) => {
  const frame = useCurrentFrame();
  const {ground, fx, ax} = VW;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
      <defs>
        <linearGradient id="vpnSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFB677" />
          <stop offset="0.45" stopColor="#FFD9A0" />
          <stop offset="1" stopColor="#CDEFFF" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#vpnSky)" />
      <rect width={1080} height={1920} fill="#1C1A4A" opacity={night * 0.82} />
      {night > 0
        ? Array.from({length: 22}).map((_, i) => (
            <circle key={i} cx={rnd(i) * 1080} cy={480 + rnd(i + 40) * 380} r={2 + rnd(i + 9) * 3} fill="#FFF6C8" opacity={night * (0.5 + 0.5 * Math.sin(frame / 7 + i))} />
          ))
        : null}
      {/* sun / moon */}
      <g opacity={1 - night}>
        <circle cx={560} cy={640} r={54} fill="#FFE45C" stroke={OUT} strokeWidth={5} />
      </g>
      <g opacity={night} transform={`translate(560 ${600 + Math.sin(frame / 25) * 4})`}>
        <circle r={46} fill="#FFF3B0" stroke={OUT} strokeWidth={5} />
        <circle cx={18} cy={-12} r={40} fill="#3A3570" />
      </g>
      <Puff x={((frame * 0.45) % 1400) - 200} y={560} w={130} fill={night > 0.5 ? '#9A97C8' : '#fff'} />
      <Puff x={((frame * 0.3 + 650) % 1400) - 200} y={500} w={100} fill={night > 0.5 ? '#9A97C8' : '#fff'} />
      {/* distant hills */}
      <path d="M0,1010 Q160,900 320,980 Q480,880 640,970 Q820,890 1080,980 L1080,1330 L0,1330 Z" fill="#9BD58C" stroke={OUT} strokeWidth={4} opacity={0.9} />
      <path d="M0,1080 Q200,1010 400,1070 Q620,1000 820,1070 Q960,1030 1080,1060 L1080,1330 L0,1330 Z" fill="#7CC36E" stroke={OUT} strokeWidth={4} />

      {/* ---------------- AWS cloud city (right) */}
      <g>
        <Puff x={935} y={690 + Math.sin(frame / 22) * 5} w={300} fill="#EAF2FF" />
        {[
          [836, 760, 70, '#B6A4FF'],
          [906, 640, 82, '#7FB2FF'],
          [990, 720, 80, '#9AE3D0'],
          [1050, 800, 60, '#FFB3C7'],
        ].map(([x, y, w, c], i) => (
          <g key={i}>
            <rect x={(x as number) - (w as number) / 2} y={y as number} width={w as number} height={ground - (y as number)} fill={c as string} stroke={OUT} strokeWidth={SW} />
            {Array.from({length: Math.floor((ground - (y as number) - 40) / 52)}).map((_, k) => (
              <g key={k}>
                <rect x={(x as number) - (w as number) / 2 + 12} y={(y as number) + 24 + k * 52} width={(w as number) / 2 - 18} height={26} rx={4} fill={(Math.floor(frame / 20) + k + i) % 5 === 0 ? '#FFF3B0' : '#E9F4FF'} stroke={OUT} strokeWidth={3} />
                <rect x={(x as number) + 6} y={(y as number) + 24 + k * 52} width={(w as number) / 2 - 18} height={26} rx={4} fill={(Math.floor(frame / 23) + k + i * 2) % 4 === 0 ? '#FFF3B0' : '#E9F4FF'} stroke={OUT} strokeWidth={3} />
              </g>
            ))}
          </g>
        ))}
        <g transform={`translate(908 ${598 + Math.sin(frame / 18) * 3})`}>
          <rect x={-74} y={-30} width={148} height={56} rx={16} fill="#FF9F1C" stroke={OUT} strokeWidth={SW} />
          <text x={0} y={12} textAnchor="middle" {...vtxt(38)}>
            AWS
          </text>
        </g>
      </g>

      {/* ---------------- factory (left) */}
      <g>
        {/* chimney + smoke */}
        <rect x={214} y={660} width={46} height={250} fill="#C9563C" stroke={OUT} strokeWidth={SW} />
        {[690, 750, 810].map((yy) => (
          <rect key={yy} x={214} y={yy} width={46} height={18} fill="#fff" stroke={OUT} strokeWidth={3} />
        ))}
        {[0, 1, 2, 3].map((i) => {
          const t = ((frame + i * 22) % 88) / 88;
          return <circle key={i} cx={237 + t * 70 + Math.sin(t * 6) * 8} cy={650 - t * 150} r={16 + t * 26} fill="#E4E0EC" stroke={OUT} strokeWidth={4} opacity={1 - t} />;
        })}
        {/* sawtooth roof */}
        <path d={`M20,900 L20,860 L100,820 L100,860 L180,820 L180,860 L${fx},820 L${fx},900 Z`} fill="#4E7FD1" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
        {/* main shed */}
        <rect x={20} y={898} width={fx - 20} height={ground - 898} fill="#F2B45A" stroke={OUT} strokeWidth={SW} />
        <rect x={40} y={918} width={fx - 60} height={48} rx={10} fill="#fff" stroke={OUT} strokeWidth={4} />
        <text x={(fx + 20) / 2} y={952} textAnchor="middle" {...vtxt(30)}>
          Pune Factory
        </text>
        {/* machine window */}
        <rect x={36} y={982} width={fx - 52} height={176} rx={8} fill="#2F3F63" stroke={OUT} strokeWidth={5} />
        {[0, 1].map((m) => {
          const mx = 58 + m * 118;
          return (
            <g key={m}>
              <rect x={mx} y={1030} width={92} height={96} rx={10} fill={m ? '#7CE0A3' : '#8FD3FF'} stroke={OUT} strokeWidth={4} />
              <circle cx={mx + 30} cy={1070} r={18} fill="#fff" stroke={OUT} strokeWidth={3.5} />
              <line x1={mx + 30} y1={1070} x2={mx + 30 + Math.cos(frame / 6 + m) * 14} y2={1070 + Math.sin(frame / 6 + m) * 14} stroke={OUT} strokeWidth={3} />
              {/* sensors */}
              {[0, 1, 2].map((k) => (
                <circle key={k} cx={mx + 64 + (k % 2) * 14} cy={1048 + k * 22} r={6} fill={(Math.floor(frame / 6) + k + m) % 3 === 0 ? '#FF4B5C' : '#FFE45C'} stroke={OUT} strokeWidth={2.5} />
              ))}
              <line x1={mx + 80} y1={1030} x2={mx + 86} y2={1004} stroke={OUT} strokeWidth={4} />
              <circle cx={mx + 86} cy={1002} r={6} fill={(frame >> 3) % 2 ? '#3BE07A' : '#1E7A45'} stroke={OUT} strokeWidth={2.5} />
            </g>
          );
        })}
        {/* conveyor belt */}
        <rect x={40} y={1132} width={fx - 60} height={20} rx={10} fill="#5E5873" stroke={OUT} strokeWidth={4} />
        {Array.from({length: 7}).map((_, i) => (
          <circle key={i} cx={52 + i * 36} cy={1142} r={6} fill="#C9C3D3" stroke={OUT} strokeWidth={2} transform={`rotate(${frame * 8} ${52 + i * 36} 1142)`} />
        ))}
        {[0, 1, 2].map((i) => {
          const bx = 40 + (((frame * 1.6 + i * 80) % 240) + 240) % 240;
          return bx < fx - 40 ? <rect key={i} x={bx} y={1110} width={26} height={22} rx={3} fill="#D9A46A" stroke={OUT} strokeWidth={3} /> : null;
        })}
        {/* office annex door */}
        <rect x={36} y={1180} width={110} height={ground - 1180} rx={6} fill="#FFE7B8" stroke={OUT} strokeWidth={5} />
        <text x={91} y={1214} textAnchor="middle" {...vtxt(26)}>
          Office
        </text>
        <rect x={168} y={1200} width={70} height={ground - 1200} rx={4} fill="#9B6B47" stroke={OUT} strokeWidth={5} />
      </g>

      {/* ---------------- AWS gate (highway end) */}
      <g>
        {gateGlow > 0 ? <ellipse cx={ax + 22} cy={1240} rx={90 + 8 * Math.sin(frame / 4)} ry={110} fill="#FFE45C" opacity={0.45 * gateGlow} /> : null}
        <path d={`M${ax - 10},${ground} L${ax - 10},1200 Q${ax - 10},1160 ${ax + 30},1160 Q${ax + 70},1160 ${ax + 70},1200 L${ax + 70},${ground} Z`} fill="#FF9F1C" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
        <path d={`M${ax + 4},${ground} L${ax + 4},1204 Q${ax + 4},1176 ${ax + 30},1176 Q${ax + 56},1176 ${ax + 56},1204 L${ax + 56},${ground} Z`} fill="#3A3550" stroke={OUT} strokeWidth={4} />
        {gate !== 'none' ? <GateSign gate={gate} /> : null}
      </g>
      {/* rail portal into AWS */}
      {railPortal ? (
        <g>
          <path d={`M${ax - 6},${VW.railY + 4} L${ax - 6},900 Q${ax - 6},868 ${ax + 30},868 Q${ax + 66},868 ${ax + 66},900 L${ax + 66},${VW.railY + 4} Z`} fill="#7FB2FF" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
          <path d={`M${ax + 8},${VW.railY + 4} L${ax + 8},904 Q${ax + 8},884 ${ax + 30},884 Q${ax + 52},884 ${ax + 52},904 L${ax + 52},${VW.railY + 4} Z`} fill="#2B2D6B" stroke={OUT} strokeWidth={4} />
        </g>
      ) : null}

      {/* ---------------- factory yard (cast stands here) */}
      <rect x={0} y={ground} width={1080} height={1920 - ground} fill="#CFC6B8" stroke={OUT} strokeWidth={5} />
      {Array.from({length: 12}).map((_, i) => (
        <path key={i} d={`M${i * 100 - 20},${ground + 34} l40,0 l-20,26 l-40,0 Z`} fill={i % 2 ? '#FFD23F' : OUT} opacity={0.85} />
      ))}
      <rect x={0} y={ground + 60} width={1080} height={8} fill="#B5AB9B" />
      {[[70, 1560], [1010, 1600]].map(([cx, cy], i) => (
        <g key={i} transform={`translate(${cx} ${cy})`}>
          <path d="M-22,40 L-6,-30 L6,-30 L22,40 Z" fill="#FF8A1F" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
          <rect x={-14} y={0} width={28} height={10} fill="#fff" />
          <rect x={-28} y={38} width={56} height={10} rx={3} fill="#FF8A1F" stroke={OUT} strokeWidth={4} />
        </g>
      ))}
      {dim > 0 ? <rect width={1080} height={1920} fill="#FFF6E5" opacity={dim} /> : null}
    </svg>
  );
};

/** "Virtual Private Gateway" / "Transit Gateway" sign by the AWS gate (render inside a full-frame svg). */
export const GateSign: React.FC<{gate: 'vgw' | 'tgw'}> = ({gate}) => {
  const frame = useCurrentFrame();
  return (
    <g transform={`translate(${VW.ax + 60} 1098) rotate(${Math.sin(frame / 15) * 1.2})`}>
      <line x1={-60} y1={30} x2={-60} y2={62} stroke={OUT} strokeWidth={5} />
      <line x1={60} y1={30} x2={60} y2={62} stroke={OUT} strokeWidth={5} />
      <rect x={-104} y={-40} width={208} height={72} rx={14} fill="#FFF3B0" stroke={OUT} strokeWidth={5} />
      <text x={0} y={-10} textAnchor="middle" {...vtxt(26)}>
        {gate === 'vgw' ? 'Virtual Private' : 'Transit'}
      </text>
      <text x={0} y={22} textAnchor="middle" {...vtxt(26)}>
        Gateway
      </text>
    </g>
  );
};

/** Highway between factory and AWS (render inside a full-frame svg). */
export const Highway: React.FC<{jam?: number}> = ({jam = 0}) => {
  const frame = useCurrentFrame();
  const {fx, ax, roadTop, ground} = VW;
  const dash = jam > 0.5 ? 0 : (frame * 3) % 60;
  return (
    <g>
      <rect x={fx - 4} y={roadTop} width={ax - fx + 14} height={ground - roadTop} fill="#6E6A86" stroke={OUT} strokeWidth={5} />
      <rect x={fx - 4} y={roadTop} width={ax - fx + 14} height={10} fill="#8C8399" />
      {Array.from({length: 9}).map((_, i) => (
        <rect key={i} x={fx + ((i * 60 + dash) % 500)} y={1252} width={30} height={8} rx={4} fill="#FFE45C" />
      ))}
      {/* potholes */}
      {[380, 540, 700].map((px, i) => (
        <g key={px}>
          <ellipse cx={px + i * 6} cy={1286} rx={20} ry={7} fill="#3A3550" stroke={OUT} strokeWidth={3} />
          <ellipse cx={px + i * 6 + 4} cy={1284} rx={10} ry={3} fill="#24203A" />
        </g>
      ))}
      <text x={fx + 60} y={roadTop - 10} {...vtxt(26, OUT)} opacity={0.85}>
        PUBLIC HIGHWAY
      </text>
    </g>
  );
};

/** Indian-style lorry, ground point (x, y), faces right. */
export const Lorry: React.FC<{x: number; y: number; s?: number; color?: string; honk?: number; seed?: number; spin?: number}> = ({x, y, s = 0.42, color = '#3BC47A', honk = 0, seed = 0, spin = 1}) => {
  const frame = useCurrentFrame();
  const rumble = Math.sin(frame * 1.4 + seed) * 2 * (0.3 + spin);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={120} ry={10} fill="rgba(43,34,51,0.25)" />
      <g transform={`translate(0 ${rumble - honk * 8})`}>
        <rect x={-120} y={-150} width={160} height={120} rx={8} fill={color} stroke={OUT} strokeWidth={SW} />
        {[0, 1, 2].map((i) => (
          <rect key={i} x={-108 + i * 50} y={-138} width={40} height={96} rx={4} fill="rgba(255,255,255,0.25)" stroke={OUT} strokeWidth={3} />
        ))}
        <path d="M40,-120 L90,-120 Q112,-114 116,-80 L118,-30 L40,-30 Z" fill="#FFD23F" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M54,-108 L86,-108 Q100,-104 102,-80 L54,-80 Z" fill="#CFEFFF" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        <rect x={-122} y={-38} width={244} height={14} rx={6} fill="#C9C3D3" stroke={OUT} strokeWidth={4} />
        {[-80, 76].map((wx) => (
          <g key={wx} transform={`translate(${wx} -18) rotate(${frame * 8 * spin})`}>
            <circle r={24} fill="#3A3550" stroke={OUT} strokeWidth={5} />
            <circle r={9} fill="#C9C3D3" stroke={OUT} strokeWidth={3} />
            <line x1={-18} y1={0} x2={18} y2={0} stroke="#C9C3D3" strokeWidth={3} />
          </g>
        ))}
      </g>
      {honk > 0.05 ? (
        <g opacity={honk} transform="translate(130 -110)">
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M${10 + i * 14},${-24 - i * 6} q16,24 0,48`} stroke={OUT} strokeWidth={7} fill="none" strokeLinecap="round" />
          ))}
        </g>
      ) : null}
    </g>
  );
};

/** Little data crate centred at (x, y). */
export const Crate: React.FC<{x: number; y: number; s?: number; lock?: boolean; color?: string; rot?: number}> = ({x, y, s = 1, lock, color = '#FFB938', rot = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>
    <rect x={-20} y={-17} width={40} height={34} rx={5} fill={color} stroke={OUT} strokeWidth={4} />
    <path d="M-20,-5 L20,-5 M-6,-17 L-6,-5" stroke={OUT} strokeWidth={3} />
    {lock ? (
      <g transform="translate(4 7)">
        <path d="M-6,-2 L-6,-7 Q-6,-13 0,-13 Q6,-13 6,-7 L6,-2" stroke={OUT} strokeWidth={3} fill="none" />
        <rect x={-9} y={-3} width={18} height={13} rx={3} fill="#FFE45C" stroke={OUT} strokeWidth={2.5} />
      </g>
    ) : (
      <text x={0} y={13} textAnchor="middle" style={{fontFamily: HEAD, fontWeight: 700, fontSize: 15}} fill={OUT}>
        01
      </text>
    )}
  </g>
);

/** Armoured glass tunnel on the highway's upper lane. p = build progress 0..1. */
export const Tunnel: React.FC<{p?: number; glow?: number; dimmed?: number}> = ({p = 1, glow = 0, dimmed = 0}) => {
  const frame = useCurrentFrame();
  if (p <= 0) return null;
  const {fx, ax, tubeY, tubeR} = VW;
  const x0 = fx;
  const x1 = fx + (ax - fx) * p;
  return (
    <g opacity={1 - dimmed * 0.55}>
      {glow > 0 ? <rect x={x0 - 6} y={tubeY - tubeR - 12} width={x1 - x0 + 12} height={tubeR * 2 + 24} rx={tubeR + 12} fill="#7CF0FF" opacity={glow * (0.35 + 0.15 * Math.sin(frame / 4))} /> : null}
      <rect x={x0} y={tubeY - tubeR} width={x1 - x0} height={tubeR * 2} rx={8} fill="rgba(170,235,255,0.55)" stroke={OUT} strokeWidth={5} />
      <line x1={x0 + 8} y1={tubeY - tubeR + 9} x2={x1 - 8} y2={tubeY - tubeR + 9} stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
      {Array.from({length: Math.floor((x1 - x0) / 56) + 1}).map((_, i) => (
        <g key={i}>
          <rect x={x0 + 10 + i * 56} y={tubeY - tubeR - 5} width={14} height={tubeR * 2 + 10} rx={4} fill="#8C93A8" stroke={OUT} strokeWidth={3.5} />
          <circle cx={x0 + 17 + i * 56} cy={tubeY - tubeR + 2} r={2.5} fill={OUT} />
          <circle cx={x0 + 17 + i * 56} cy={tubeY + tubeR - 2} r={2.5} fill={OUT} />
        </g>
      ))}
    </g>
  );
};

/** Factory router box on the factory wall where the tunnel starts (centred at x, y). */
export const Router: React.FC<{x: number; y: number; s?: number; pulse?: number}> = ({x, y, s = 1, pulse = 0}) => {
  const frame = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (1 + 0.12 * pulse)})`}>
      <line x1={-22} y1={-24} x2={-28} y2={-50} stroke={OUT} strokeWidth={5} strokeLinecap="round" />
      <line x1={22} y1={-24} x2={28} y2={-50} stroke={OUT} strokeWidth={5} strokeLinecap="round" />
      <rect x={-40} y={-26} width={80} height={44} rx={10} fill="#4A4560" stroke={OUT} strokeWidth={5} />
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} cx={-24 + i * 16} cy={-4} r={5} fill={(Math.floor(frame / 4) + i) % 3 ? '#3BE07A' : '#1E7A45'} stroke={OUT} strokeWidth={2} />
      ))}
    </g>
  );
};

/** Railway viaduct (Direct Connect line); p = build progress, broken = gap near x = 690. */
export const Rail: React.FC<{p?: number; fibre?: number; broken?: number; scaffold?: number}> = ({p = 1, fibre = 0, broken = 0, scaffold = 0}) => {
  const frame = useCurrentFrame();
  if (p <= 0) return null;
  const {fx, ax, railY, roadTop} = VW;
  const x0 = fx - 4;
  const x1 = fx - 4 + (ax - fx + 8) * p;
  const gap = broken > 0 ? 1 : 0;
  const pillars = [] as number[];
  for (let px = fx + 40; px < x1 - 10; px += 110) pillars.push(px);
  const deck = (a: number, b: number, k: string) => (
    <g key={k}>
      <rect x={a} y={railY} width={Math.max(0, b - a)} height={26} fill="#B8AFC9" stroke={OUT} strokeWidth={5} />
      {Array.from({length: Math.max(0, Math.floor((b - a) / 22))}).map((_, i) => (
        <rect key={i} x={a + 4 + i * 22} y={railY - 8} width={10} height={10} fill="#8A5A3C" />
      ))}
      <line x1={a} y1={railY - 6} x2={b} y2={railY - 6} stroke={OUT} strokeWidth={5} />
    </g>
  );
  const gx0 = 672;
  const gx1 = 712;
  return (
    <g>
      {pillars.map((px) => (
        <rect key={px} x={px - 14} y={railY + 26} width={28} height={roadTop - railY - 26} fill="#9C93B0" stroke={OUT} strokeWidth={4} />
      ))}
      {gap && x1 > gx1 ? (
        <>
          {deck(x0, gx0, 'a')}
          {deck(gx1, x1, 'b')}
          <path d={`M${gx0},${railY} l10,14 l-8,10 l12,10 M${gx1},${railY} l-8,12 l10,12 l-6,8`} stroke={OUT} strokeWidth={4} fill="none" />
          {[0, 1, 2, 3].map((i) => {
            const t = ((frame + i * 7) % 24) / 24;
            return <path key={i} d={`M${692 + (i - 1.5) * 10 * t * 4},${railY - t * 40} l6,-6`} stroke="#FFC93C" strokeWidth={5} strokeLinecap="round" opacity={(1 - t) * broken} />;
          })}
        </>
      ) : (
        deck(x0, x1, 'all')
      )}
      {fibre > 0 ? (
        <g opacity={fibre}>
          <line x1={x0} y1={railY + 16} x2={gap ? gx0 : x1} y2={railY + 16} stroke="#2B2D6B" strokeWidth={9} />
          <line x1={x0} y1={railY + 16} x2={gap ? gx0 : x1} y2={railY + 16} stroke="#5CF2FF" strokeWidth={5} strokeDasharray="14 10" strokeDashoffset={-frame * 3} />
          {gap ? null : <line x1={x0} y1={railY + 16} x2={x1} y2={railY + 16} stroke="#5CF2FF" strokeWidth={14} opacity={0.25 + 0.15 * Math.sin(frame / 4)} />}
        </g>
      ) : null}
      {scaffold > 0 ? (
        <g opacity={scaffold}>
          <rect x={x1 - 6} y={railY - 60} width={12} height={roadTop - railY + 60} fill="#FFB938" stroke={OUT} strokeWidth={3} />
          <path d={`M${x1 - 6},${railY - 50} L${x1 + 40},${roadTop} M${x1 + 40},${railY + 20} L${x1 - 6},${roadTop - 40}`} stroke="#FFB938" strokeWidth={8} />
          <path d={`M${x1 - 6},${railY - 50} L${x1 + 40},${roadTop} M${x1 + 40},${railY + 20} L${x1 - 6},${roadTop - 40}`} stroke={OUT} strokeWidth={2} />
        </g>
      ) : null}
    </g>
  );
};

/** "Direct Connect location" station sitting on the viaduct (behind the train). */
export const Station: React.FC<{s?: number}> = ({s = 1}) => {
  const frame = useCurrentFrame();
  const {stationX: x, railY} = VW;
  return (
    <g transform={`translate(${x} ${railY}) scale(${s}) translate(${-x} ${-railY})`}>
      <rect x={x - 70} y={railY - 96} width={140} height={90} fill="#FFF1D9" stroke={OUT} strokeWidth={5} />
      <path d={`M${x - 86},${railY - 94} L${x},${railY - 128} L${x + 86},${railY - 94} Z`} fill="#E8475F" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      <rect x={x - 54} y={railY - 80} width={30} height={30} rx={4} fill="#8FD3FF" stroke={OUT} strokeWidth={3} />
      <rect x={x + 24} y={railY - 80} width={30} height={30} rx={4} fill="#8FD3FF" stroke={OUT} strokeWidth={3} />
      <circle cx={x} cy={railY - 62} r={14} fill="#fff" stroke={OUT} strokeWidth={3} />
      <line x1={x} y1={railY - 62} x2={x + Math.cos(frame / 20) * 9} y2={railY - 62 + Math.sin(frame / 20) * 9} stroke={OUT} strokeWidth={2.5} />
      <g transform={`translate(${x} ${railY - 176}) rotate(${Math.sin(frame / 16) * 1.5})`}>
        <line x1={-40} y1={34} x2={-40} y2={52} stroke={OUT} strokeWidth={5} />
        <line x1={40} y1={34} x2={40} y2={52} stroke={OUT} strokeWidth={5} />
        <rect x={-118} y={-40} width={236} height={74} rx={14} fill="#fff" stroke={OUT} strokeWidth={5} />
        <text x={0} y={-10} textAnchor="middle" {...vtxt(26)}>
          Direct Connect
        </text>
        <text x={0} y={22} textAnchor="middle" {...vtxt(26)}>
          location
        </text>
      </g>
    </g>
  );
};

/** Sleek private train (engine + data wagon), front at x, wheels on rail y. Faces right. */
export const Train: React.FC<{x: number; y?: number; s?: number; armour?: number; crates?: boolean; stopped?: boolean}> = ({x, y = VW.railY - 6, s = 1, armour = 0, crates = true, stopped}) => {
  const frame = useCurrentFrame();
  const sway = stopped ? 0 : Math.sin(frame * 1.1) * 1.2;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g transform={`translate(0 ${sway})`}>
        {/* wagon */}
        <rect x={-210} y={-58} width={96} height={44} rx={8} fill="#7CE0A3" stroke={OUT} strokeWidth={5} />
        {crates ? (
          <>
            <Crate x={-186} y={-72} s={0.7} lock={armour > 0.5} />
            <Crate x={-140} y={-72} s={0.7} color="#8FD3FF" lock={armour > 0.5} />
          </>
        ) : null}
        {armour > 0 ? (
          <g opacity={armour}>
            <rect x={-216} y={-98} width={108} height={46} rx={14} fill="rgba(170,235,255,0.6)" stroke={OUT} strokeWidth={4} />
            <rect x={-178} y={-104} width={14} height={58} rx={4} fill="#8C93A8" stroke={OUT} strokeWidth={3} />
          </g>
        ) : null}
        <rect x={-116} y={-34} width={10} height={8} fill={OUT} />
        {/* engine (bullet nose) */}
        <path d="M-108,-14 L-108,-70 Q-108,-80 -96,-80 L-10,-80 Q30,-78 44,-40 Q50,-20 40,-14 Z" fill="#fff" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
        <path d="M-108,-40 L40,-40 Q46,-30 42,-24 L-108,-24 Z" fill="#2F8CFF" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        <path d="M-2,-74 Q24,-70 34,-46 L-2,-46 Z" fill="#2B2D6B" stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" />
        {[-92, -62, -32].map((wx) => (
          <rect key={wx} x={wx} y={-72} width={22} height={22} rx={5} fill="#CFEFFF" stroke={OUT} strokeWidth={3} />
        ))}
        <circle cx={36} cy={-30} r={5} fill="#FFE45C" stroke={OUT} strokeWidth={2} />
        {[-196, -128, -92, 0].map((wx) => (
          <g key={wx} transform={`translate(${wx} -10) rotate(${stopped ? 0 : frame * 14})`}>
            <circle r={9} fill="#3A3550" stroke={OUT} strokeWidth={3} />
            <line x1={-6} y1={0} x2={6} y2={0} stroke="#C9C3D3" strokeWidth={2} />
          </g>
        ))}
      </g>
    </g>
  );
};

/** Small construction worker with hammer (ground at x, y). */
export const Worker: React.FC<{x: number; y: number; s?: number; seed?: number; hat?: string}> = ({x, y, s = 1, seed = 0, hat = '#FF8A1F'}) => {
  const frame = useCurrentFrame();
  const sw = Math.sin(frame / 3 + seed) * 40;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-14} y={-40} width={10} height={40} fill="#36456E" stroke={OUT} strokeWidth={3} />
      <rect x={4} y={-40} width={10} height={40} fill="#36456E" stroke={OUT} strokeWidth={3} />
      <rect x={-20} y={-86} width={40} height={50} rx={10} fill="#FFB938" stroke={OUT} strokeWidth={4} />
      <path d="M-20,-62 L20,-62" stroke="#E8F0FF" strokeWidth={6} />
      <circle cx={0} cy={-104} r={18} fill="#B57A52" stroke={OUT} strokeWidth={4} />
      <path d="M-22,-110 Q-20,-132 0,-132 Q20,-132 22,-110 Z" fill={hat} stroke={OUT} strokeWidth={4} />
      <circle cx={6} cy={-104} r={3} fill={OUT} />
      <g transform={`rotate(${-30 + sw} 16 -76)`}>
        <line x1={16} y1={-76} x2={48} y2={-76} stroke={OUT} strokeWidth={8} strokeLinecap="round" />
        <line x1={44} y1={-76} x2={60} y2={-76} stroke="#8A5A3C" strokeWidth={5} />
        <rect x={56} y={-88} width={12} height={24} rx={2} fill="#8C93A8" stroke={OUT} strokeWidth={3} />
      </g>
    </g>
  );
};

/** Flip calendar card centred at (x, y); label = current page text. */
export const Calendar: React.FC<{x: number; y: number; s?: number; label: string; flip?: number; color?: string}> = ({x, y, s = 1, label, flip = 0, color = '#E8475F'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-110} y={-80} width={220} height={170} rx={16} fill="#fff" stroke={OUT} strokeWidth={SW} />
    <rect x={-110} y={-80} width={220} height={46} rx={14} fill={color} stroke={OUT} strokeWidth={5} />
    {[-60, 60].map((rx) => (
      <rect key={rx} x={rx - 6} y={-96} width={12} height={30} rx={5} fill="#C9C3D3" stroke={OUT} strokeWidth={3} />
    ))}
    <text x={0} y={36} textAnchor="middle" {...vtxt(44)}>
      {label}
    </text>
    {flip > 0 && flip < 1 ? (
      <g transform={`translate(0 -34) scale(1 ${1 - flip}) translate(0 34)`}>
        <rect x={-104} y={-34} width={208} height={118} rx={10} fill="#F4EEF8" stroke={OUT} strokeWidth={4} opacity={0.95} />
      </g>
    ) : null}
  </g>
);

/** Speedometer gauge centred at (x, y); v in 0..1. */
export const Gauge: React.FC<{x: number; y: number; v: number; s?: number; label?: string}> = ({x, y, v, s = 1, label = 'speed'}) => {
  const ang = Math.PI * (1 - Math.max(0, Math.min(1, v)));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-80,0 A80,80 0 0 1 80,0 Z" fill="#fff" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M-66,0 A66,66 0 0 1 -33,-57" stroke="#FF4B5C" strokeWidth={12} fill="none" />
      <path d="M-33,-57 A66,66 0 0 1 33,-57" stroke="#FFD23F" strokeWidth={12} fill="none" />
      <path d="M33,-57 A66,66 0 0 1 66,0" stroke="#3BC47A" strokeWidth={12} fill="none" />
      <line x1={0} y1={0} x2={Math.cos(ang) * 58} y2={-Math.sin(ang) * 58} stroke={OUT} strokeWidth={7} strokeLinecap="round" />
      <circle r={9} fill={OUT} />
      <text x={0} y={36} textAnchor="middle" {...vtxt(28)}>
        {label}
      </text>
    </g>
  );
};

/** Small "Internet" cloud badge centred at (x, y), optionally crossed out. */
export const NetCloud: React.FC<{x: number; y: number; s?: number; no?: number}> = ({x, y, s = 1, no = 0}) => {
  const frame = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y + Math.sin(frame / 15) * 4}) scale(${s})`}>
      <Puff x={0} y={0} w={220} fill="#EAF6FF" />
      <text x={0} y={10} textAnchor="middle" {...vtxt(30)}>
        Internet
      </text>
      {no > 0 ? (
        <g transform={`scale(${no})`}>
          <circle r={74} fill="none" stroke="#E8243C" strokeWidth={12} />
          <line x1={-52} y1={52} x2={52} y2={-52} stroke="#E8243C" strokeWidth={12} strokeLinecap="round" />
        </g>
      ) : null}
    </g>
  );
};

/** Old office server box with cobwebs, ground at (x, y). */
export const OldServer: React.FC<{x: number; y: number; s?: number; talk?: number}> = ({x, y, s = 1, talk = 0}) => {
  const frame = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-40} y={-120} width={80} height={120} rx={8} fill="#C9B79C" stroke={OUT} strokeWidth={5} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={-30} y={-108 + i * 34} width={60} height={24} rx={4} fill="#A8987F" stroke={OUT} strokeWidth={3} />
          <circle cx={20} cy={-96 + i * 34} r={4} fill={(Math.floor(frame / 9) + i) % 2 ? '#3BE07A' : '#1E7A45'} />
        </g>
      ))}
      <path d="M-40,-120 L-14,-120 M-40,-120 L-40,-94 M-40,-120 Q-30,-104 -14,-120 M-40,-94 Q-24,-106 -14,-120" stroke="#fff" strokeWidth={2.5} fill="none" opacity={0.9} />
      {talk > 0 ? (
        <g opacity={talk}>
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M${48 + i * 12},${-90 - i * 4} q12,18 0,36`} stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" opacity={(Math.floor(frame / 6) + i) % 3 ? 1 : 0.3} />
          ))}
        </g>
      ) : null}
    </g>
  );
};

/** Small padlock badge centred at (x, y). */
export const LockBadge: React.FC<{x: number; y: number; s?: number; open?: boolean}> = ({x, y, s = 1, open}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d={open ? 'M-18,-10 L-18,-34 Q-18,-56 4,-56 Q24,-56 26,-40' : 'M-18,-10 L-18,-32 Q-18,-54 0,-54 Q18,-54 18,-32 L18,-10'} stroke={OUT} strokeWidth={10} fill="none" />
    <path d={open ? 'M-18,-10 L-18,-34 Q-18,-56 4,-56 Q24,-56 26,-40' : 'M-18,-10 L-18,-32 Q-18,-54 0,-54 Q18,-54 18,-32 L18,-10'} stroke="#C9C3D3" strokeWidth={4} fill="none" />
    <rect x={-30} y={-14} width={60} height={50} rx={10} fill={open ? '#FF9AA6' : '#FFD23F'} stroke={OUT} strokeWidth={5} />
    <circle cx={0} cy={6} r={7} fill={OUT} />
    <rect x={-3} y={6} width={6} height={14} fill={OUT} />
  </g>
);

export const usePulse = (a: number, len = 16) => {
  const frame = useCurrentFrame();
  return bump(frame, a, len);
};
