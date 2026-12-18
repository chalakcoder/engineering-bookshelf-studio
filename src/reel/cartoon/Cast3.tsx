import React from 'react';
import {useCurrentFrame} from 'remotion';
import {HEAD} from '../../common';
import {OUT, SW, squash} from './Toon';

/**
 * Third cartoon cast: Mummy (saree + cardigan, reading glasses on a chain), her son Arjun
 * (cloud engineer in a hoodie), a Load Balancer gate guard and tiny shoppers with carts.
 * Almond eyes with coloured irises (distinct from the earlier casts). Absolute-frame driven.
 */

const MOUTH = '#7A2238';
type Win = [number, number];
const inWin = (frame: number, w?: Win[]) => !!w?.some(([a, b]) => frame >= a && frame < b);

const Limb: React.FC<{d: string; color: string; w?: number}> = ({d, color, w = 26}) => (
  <>
    <path d={d} stroke={OUT} strokeWidth={w + SW * 2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d={d} stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </>
);

type EyeState = 'open' | 'closed' | 'happy' | 'wide';
/** Almond eye with a brown iris. */
const Eye: React.FC<{cx: number; cy: number; w?: number; state: EyeState; lx?: number; ly?: number; iris?: string}> = ({cx, cy, w = 13, state, lx = 0, ly = 0, iris = '#5A341E'}) => {
  if (state === 'closed') return <path d={`M${cx - w},${cy} Q${cx},${cy + 8} ${cx + w},${cy}`} stroke={OUT} strokeWidth={4.5} fill="none" strokeLinecap="round" />;
  if (state === 'happy') return <path d={`M${cx - w},${cy + 4} Q${cx},${cy - 11} ${cx + w},${cy + 4}`} stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />;
  const h = state === 'wide' ? 13 : 9.5;
  const d = `M${cx - w},${cy} Q${cx},${cy - h * 1.5} ${cx + w},${cy} Q${cx},${cy + h * 1.3} ${cx - w},${cy} Z`;
  const id = `eye${Math.round(cx * 10)}${Math.round(cy)}`;
  return (
    <g>
      <clipPath id={id}>
        <path d={d} />
      </clipPath>
      <path d={d} fill="#fff" />
      <g clipPath={`url(#${id})`}>
        <circle cx={cx + lx} cy={cy + ly} r={h * 0.95} fill={iris} />
        <circle cx={cx + lx} cy={cy + ly} r={h * 0.48} fill={OUT} />
        <circle cx={cx + lx + 3} cy={cy + ly - 3} r={2.6} fill="#fff" />
      </g>
      <path d={d} fill="none" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      <path d={`M${cx - w - 1},${cy - 1} Q${cx},${cy - h * 1.6} ${cx + w + 2},${cy - 2}`} stroke={OUT} strokeWidth={5.5} fill="none" strokeLinecap="round" />
    </g>
  );
};

const talkOpen = (frame: number, seed: number) => Math.max(0, Math.min(1, 0.45 + 0.55 * Math.sin(frame * 1.15 + seed) * Math.abs(Math.sin(frame * 0.37 + seed))));

/** Feet at (x, y); 1 unit ≈ 1 px at s = 1 (figure ≈ 590 px tall). */
const Rig: React.FC<{x: number; y: number; s: number; enter?: number; until?: number; opacity?: number; mirror?: boolean; seed: number; shake?: number; children: (frame: number) => React.ReactNode}> = ({x, y, s, enter, until, opacity = 1, mirror, seed, shake = 0, children}) => {
  const frame = useCurrentFrame();
  const [ex, ey] = enter !== undefined ? squash(frame, enter, until) : until !== undefined ? squash(frame, -100, until) : [1, 1];
  if (ex <= 0.001) return null;
  const breathe = 1 + 0.013 * Math.sin(frame / 11 + seed);
  const bob = Math.sin(frame / 9 + seed * 1.7) * 3;
  const sh = shake ? Math.sin(frame * 2.3) * shake : 0;
  return (
    <div style={{position: 'absolute', left: x - 180 * s, top: y - 670 * s, width: 360 * s, height: 680 * s, opacity, transform: mirror ? 'scaleX(-1)' : undefined}}>
      <svg width={360 * s} height={680 * s} viewBox="-60 -80 360 680" style={{overflow: 'visible'}}>
        <ellipse cx={120} cy={588} rx={92 * ex} ry={14} fill="rgba(43,34,51,0.22)" />
        <g transform={`translate(${120 + sh} 588) scale(${ex} ${ey * breathe}) translate(-120 ${-588 + bob})`}>{children(frame)}</g>
      </svg>
    </div>
  );
};

const Sweat: React.FC<{frame: number; x: number; y: number}> = ({frame, x, y}) => {
  const t = (frame % 34) / 34;
  return <path d={`M${x},${y + t * 40} q-10,16 0,22 q10,-6 0,-22 Z`} fill="#7FD3FF" stroke={OUT} strokeWidth={3.5} opacity={1 - t * 0.7} />;
};

// ------------------------------------------------------------------ Mummy
export type MummyMood = 'smile' | 'excited' | 'anxious' | 'delighted';
export type MummyProps = {
  x: number;
  y: number;
  s?: number;
  mood?: MummyMood;
  talk?: Win[];
  /** Holding her phone at the chest. */
  phone?: boolean;
  /** 0..1 finger press onto the phone. */
  tap?: number;
  /** Reading glasses on the nose (otherwise hanging on the chain). */
  specs?: boolean;
  wave?: boolean;
  cheer?: number;
  enter?: number;
  until?: number;
  opacity?: number;
  mirror?: boolean;
  look?: 'left' | 'right' | 'down';
};

const MU = {skin: '#B9774F', hair: '#2E2228', grey: '#C9C3D3', saree: '#9B2242', saree2: '#78163A', gold: '#F2C14E', card: '#E3A93A', card2: '#C38A24', bangle: '#F2C14E'};

export const Mummy: React.FC<MummyProps> = (p) => {
  const s = p.s ?? 1;
  const mood = p.mood ?? 'smile';
  const seed = 3.7;
  const frame0 = useCurrentFrame();
  return (
    <Rig x={p.x} y={p.y} s={s} enter={p.enter} until={p.until} opacity={p.opacity} mirror={p.mirror} seed={seed} shake={mood === 'anxious' ? 0.8 : 0}>
      {(frame) => {
        const blink = (frame + 23) % 97 < 4;
        const talking = inWin(frame, p.talk);
        const mo = talking ? talkOpen(frame, seed) : 0;
        const lx = p.look === 'left' ? -4 : p.look === 'right' ? 4 : 0;
        const ly = p.look === 'down' || (p.phone && !p.look) ? 4 : 0;
        const eye: EyeState = mood === 'delighted' ? 'happy' : blink ? 'closed' : mood === 'excited' ? 'wide' : 'open';
        const cheer = p.cheer ?? 0;
        const tap = p.tap ?? 0;
        const SL = {x: 66, y: 216};
        const SR = {x: 174, y: 216};
        let EL = {x: 46, y: 292};
        let HL = {x: 52, y: 356};
        let ER = {x: 194, y: 292};
        let HR = {x: 188, y: 356};
        if (p.phone) {
          EL = {x: 46, y: 306};
          HL = {x: 98, y: 302};
          ER = {x: 200, y: 286};
          HR = {x: 152 - 8 * tap, y: 262 + 14 * tap};
        }
        if (p.wave || cheer > 0) {
          const w = p.wave ? Math.sin(frame / 3.4) * 16 : 0;
          const up = p.wave ? 1 : cheer;
          ER = {x: 194 + 24 * up, y: 292 - 110 * up};
          HR = {x: 188 + (40 + w) * up, y: 356 - 262 * up};
        }
        if (cheer > 0) {
          EL = {x: 46 - 24 * cheer, y: 292 - 110 * cheer};
          HL = {x: 52 - 40 * cheer, y: 356 - 262 * cheer};
        }
        const hand = (H: {x: number; y: number}, key: string, point?: boolean) => (
          <g key={key}>
            <ellipse cx={H.x} cy={H.y - 10} rx={15} ry={6} fill={MU.bangle} stroke={OUT} strokeWidth={3.5} />
            <ellipse cx={H.x} cy={H.y - 3} rx={15} ry={6} fill="#E8475F" stroke={OUT} strokeWidth={3.5} />
            {point ? <Limb d={`M${H.x - 4},${H.y + 4} L${H.x - 20},${H.y + 14}`} color={MU.skin} w={8} /> : null}
            <circle cx={H.x} cy={H.y + 8} r={14} fill={MU.skin} stroke={OUT} strokeWidth={5} />
          </g>
        );
        const arm = (S: {x: number; y: number}, E: {x: number; y: number}, H: {x: number; y: number}, key: string, point?: boolean) => (
          <g key={key}>
            <Limb d={`M${S.x},${S.y} Q${E.x},${E.y} ${H.x},${H.y - 12}`} color={MU.card} w={32} />
            {hand(H, key + 'h', point)}
          </g>
        );
        const brows = () => {
          if (mood === 'anxious') return <path d="M84,98 Q96,90 110,94 M130,94 Q144,90 156,98" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" transform="rotate(0)" />;
          const up = mood === 'excited' ? -7 : mood === 'delighted' ? -4 : 0;
          return <path d={`M84,${100 + up} Q97,${92 + up} 110,${98 + up} M130,${98 + up} Q143,${92 + up} 156,${100 + up}`} stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />;
        };
        const mouth = () => {
          if (talking)
            return (
              <g>
                <ellipse cx={120} cy={162} rx={12 + mo * 2} ry={3 + mo * 10} fill={MOUTH} stroke={OUT} strokeWidth={4} />
                {mo > 0.45 ? <ellipse cx={120} cy={167 + mo * 2} rx={6} ry={2.5 + mo * 1.5} fill="#FF7A8A" /> : null}
              </g>
            );
          if (mood === 'excited' || mood === 'delighted')
            return (
              <g>
                <path d="M100,152 Q120,186 140,152 Z" fill={MOUTH} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
                <path d="M106,154 L134,154 L132,160 L108,160 Z" fill="#fff" />
                <ellipse cx={120} cy={170} rx={8} ry={4} fill="#FF7A8A" />
              </g>
            );
          if (mood === 'anxious') return <path d="M106,162 q4,-5 7,0 q4,5 7,0 q4,-5 7,0 q4,5 7,0" stroke={OUT} strokeWidth={4.5} fill="none" strokeLinecap="round" />;
          return <path d="M106,156 Q120,170 134,156" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />;
        };
        const specs = p.specs;
        return (
          <g>
            {/* bun with a gajra */}
            <circle cx={120} cy={60} r={32} fill={MU.hair} stroke={OUT} strokeWidth={SW} />
            <path d="M100,52 Q112,40 128,44 M104,70 Q118,62 136,66" stroke={MU.grey} strokeWidth={4} fill="none" strokeLinecap="round" />
            {[-40, -20, 0, 20, 40].map((a, i) => (
              <circle key={i} cx={120 + Math.sin((a * Math.PI) / 180) * 34} cy={60 - Math.cos((a * Math.PI) / 180) * 34} r={7} fill="#FFFDF2" stroke={OUT} strokeWidth={3} />
            ))}
            {/* saree skirt */}
            <path d="M70,324 L170,324 Q190,440 206,566 Q120,582 34,566 Q50,440 70,324 Z" fill={MU.saree} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            {[100, 116, 132].map((x0, i) => (
              <path key={i} d={`M${x0},360 Q${x0 - 4 + i * 2},460 ${x0 - 10 + i * 6},560`} stroke={MU.saree2} strokeWidth={6} fill="none" strokeLinecap="round" />
            ))}
            <path d="M40,540 Q120,556 200,540 L204,566 Q120,582 36,566 Z" fill={MU.gold} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            {Array.from({length: 8}).map((_, i) => (
              <circle key={i} cx={52 + i * 20} cy={556 + Math.sin(i) * 1.5} r={3.6} fill={MU.saree2} />
            ))}
            {/* toes + chappals */}
            <ellipse cx={92} cy={580} rx={24} ry={9} fill="#7A4A2A" stroke={OUT} strokeWidth={4} />
            <ellipse cx={150} cy={580} rx={24} ry={9} fill="#7A4A2A" stroke={OUT} strokeWidth={4} />
            <rect x={108} y={164} width={24} height={28} fill={MU.skin} stroke={OUT} strokeWidth={5} />
            {/* cardigan + pallu */}
            <path d="M56,222 Q58,190 120,186 Q182,190 184,222 L194,344 Q120,360 46,344 Z" fill={MU.card} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            {[70, 86, 154, 170].map((x0) => (
              <line key={x0} x1={x0} y1={236} x2={x0 + (x0 < 120 ? -4 : 4)} y2={336} stroke={MU.card2} strokeWidth={4} opacity={0.7} />
            ))}
            <path d="M98,190 L142,190 L150,350 L92,350 Z" fill={MU.saree} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            <path d="M98,196 L150,300 M96,236 L148,344" stroke={MU.gold} strokeWidth={8} />
            <path d="M98,196 L150,300 M96,236 L148,344" stroke={OUT} strokeWidth={2} opacity={0.4} />
            {[244, 284, 324].map((yy) => (
              <circle key={yy} cx={88} cy={yy} r={5} fill="#7A4A2A" stroke={OUT} strokeWidth={2.5} />
            ))}
            {/* chain + glasses on chest */}
            {!specs ? (
              <g>
                <path d="M72,140 Q80,236 112,252 M168,140 Q160,236 128,252" stroke={MU.gold} strokeWidth={3} fill="none" strokeDasharray="4 3" />
                <g transform={`rotate(${Math.sin(frame / 12) * 6} 120 252)`}>
                  <circle cx={108} cy={258} r={11} fill="rgba(200,240,255,0.5)" stroke={OUT} strokeWidth={4} />
                  <circle cx={132} cy={258} r={11} fill="rgba(200,240,255,0.5)" stroke={OUT} strokeWidth={4} />
                  <path d="M119,256 L121,256" stroke={OUT} strokeWidth={4} />
                </g>
              </g>
            ) : (
              <path d="M72,140 Q76,230 120,236 Q164,230 168,140" stroke={MU.gold} strokeWidth={3} fill="none" strokeDasharray="4 3" />
            )}
            {p.phone ? null : arm(SL, EL, HL, 'al')}
            {p.phone ? null : arm(SR, ER, HR, 'ar')}
            {/* ears + jhumkas */}
            <ellipse cx={72} cy={126} rx={9} ry={13} fill={MU.skin} stroke={OUT} strokeWidth={4.5} />
            <ellipse cx={168} cy={126} rx={9} ry={13} fill={MU.skin} stroke={OUT} strokeWidth={4.5} />
            {[72, 168].map((ex, i) => (
              <g key={ex} transform={`rotate(${Math.sin(frame / 7 + i) * 10} ${ex} 138)`}>
                <line x1={ex} y1={138} x2={ex} y2={146} stroke={OUT} strokeWidth={3} />
                <path d={`M${ex - 8},${156} Q${ex},${140} ${ex + 8},${156} Z`} fill={MU.gold} stroke={OUT} strokeWidth={3} />
                <circle cx={ex} cy={160} r={3} fill={MU.gold} stroke={OUT} strokeWidth={2} />
              </g>
            ))}
            {/* face */}
            <ellipse cx={120} cy={124} rx={50} ry={54} fill={MU.skin} stroke={OUT} strokeWidth={SW} />
            <path d="M70,124 Q64,68 120,64 Q176,68 170,124 Q166,90 124,84 L120,74 L116,84 Q74,90 70,124 Z" fill={MU.hair} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            <path d="M120,66 L120,82" stroke="#E8243C" strokeWidth={4} strokeLinecap="round" />
            <path d="M80,104 Q78,90 92,82 M160,104 Q162,90 148,82" stroke={MU.grey} strokeWidth={3.5} fill="none" strokeLinecap="round" />
            <circle cx={120} cy={100} r={5.5} fill="#E8243C" stroke={OUT} strokeWidth={2} />
            {brows()}
            <Eye cx={101} cy={124} state={eye} lx={lx} ly={ly} />
            <Eye cx={139} cy={124} state={eye} lx={lx} ly={ly} />
            <path d="M117,134 Q114,144 120,146 Q124,146 125,143" stroke={OUT} strokeWidth={3.5} fill="none" strokeLinecap="round" />
            <ellipse cx={86} cy={150} rx={10} ry={6} fill="#FF6F8E" opacity={mood === 'delighted' || mood === 'excited' ? 0.6 : 0.38} />
            <ellipse cx={154} cy={150} rx={10} ry={6} fill="#FF6F8E" opacity={mood === 'delighted' || mood === 'excited' ? 0.6 : 0.38} />
            {mouth()}
            {specs ? (
              <g>
                <path d="M86,130 L112,130 Q112,142 99,142 Q86,142 86,130 Z" fill="rgba(200,240,255,0.35)" stroke={OUT} strokeWidth={4} />
                <path d="M128,130 L154,130 Q154,142 141,142 Q128,142 128,130 Z" fill="rgba(200,240,255,0.35)" stroke={OUT} strokeWidth={4} />
                <path d="M112,132 Q120,127 128,132 M86,131 L72,124 M154,131 L168,124" stroke={OUT} strokeWidth={3.5} fill="none" />
              </g>
            ) : null}
            {mood === 'anxious' ? <Sweat frame={frame0} x={164} y={92} /> : null}
            {p.phone ? (
              <g>
                <Limb d={`M${SL.x},${SL.y} Q${EL.x},${EL.y} ${HL.x},${HL.y - 6}`} color={MU.card} w={32} />
                <g transform="rotate(-8 120 290)">
                  <rect x={90} y={238} width={60} height={98} rx={11} fill={OUT} />
                  <rect x={96} y={248} width={48} height={78} rx={5} fill="#FFF3E0" />
                  <rect x={96} y={248} width={48} height={14} rx={5} fill="#FF7A2F" />
                  <circle cx={120} cy={286} r={12} fill="#C9D3E8" stroke={OUT} strokeWidth={2.5} />
                  <rect x={102} y={306} width={36} height={13} rx={6} fill="#FF7A2F" stroke={OUT} strokeWidth={2} />
                </g>
                {hand(HL, 'phl')}
                <Limb d={`M${SR.x},${SR.y} Q${ER.x},${ER.y} ${HR.x},${HR.y - 10}`} color={MU.card} w={32} />
                {hand(HR, 'phr', true)}
              </g>
            ) : null}
          </g>
        );
      }}
    </Rig>
  );
};

// ------------------------------------------------------------------ Arjun
export type ArjunMood = 'calm' | 'focused' | 'nervous' | 'relieved';
export type ArjunProps = {
  x: number;
  y: number;
  s?: number;
  mood?: ArjunMood;
  talk?: Win[];
  laptop?: boolean;
  /** Typing on the laptop. */
  typing?: boolean;
  mug?: boolean;
  wave?: boolean;
  cheer?: number;
  thumbs?: number;
  enter?: number;
  until?: number;
  opacity?: number;
  mirror?: boolean;
  look?: 'left' | 'right' | 'down' | 'up';
};

const AJ = {skin: '#A86C48', hair: '#1E1A22', hood: '#4C56C9', hood2: '#3840A0', jeans: '#2F4A7A', shoe: '#FFFFFF', phones: '#FF5D73'};

export const Arjun: React.FC<ArjunProps> = (p) => {
  const s = p.s ?? 1;
  const mood = p.mood ?? 'calm';
  const seed = 1.2;
  const frame0 = useCurrentFrame();
  return (
    <Rig x={p.x} y={p.y} s={s} enter={p.enter} until={p.until} opacity={p.opacity} mirror={p.mirror} seed={seed} shake={mood === 'nervous' ? 1 : 0}>
      {(frame) => {
        const blink = (frame + 47) % 89 < 4;
        const talking = inWin(frame, p.talk);
        const mo = talking ? talkOpen(frame, seed) : 0;
        const lx = p.look === 'left' ? -4 : p.look === 'right' ? 4 : 0;
        const ly = p.look === 'down' || (p.laptop && !p.look) || mood === 'focused' ? 4 : p.look === 'up' ? -4 : 0;
        const eye: EyeState = mood === 'relieved' ? 'closed' : blink ? 'closed' : mood === 'nervous' ? 'wide' : 'open';
        const cheer = p.cheer ?? 0;
        const th = p.thumbs ?? 0;
        const SL = {x: 62, y: 218};
        const SR = {x: 178, y: 218};
        let EL = {x: 42, y: 294};
        let HL = {x: 46, y: 360};
        let ER = {x: 198, y: 294};
        let HR = {x: 194, y: 360};
        const ty = p.typing ? Math.abs(Math.sin(frame * 0.9)) * 8 : 0;
        if (p.laptop) {
          EL = {x: 40, y: 320};
          HL = {x: 78, y: 336};
          ER = {x: 204, y: 318};
          HR = {x: 150, y: 318 - ty};
        }
        if (p.mug) {
          ER = {x: 214, y: 300};
          HR = {x: 172, y: 250};
        }
        if (th > 0) {
          ER = {x: 198 + 24 * th, y: 294 - 70 * th};
          HR = {x: 194 + 24 * th, y: 360 - 210 * th};
        }
        if (p.wave || cheer > 0) {
          const w = p.wave ? Math.sin(frame / 3.4 + 2) * 16 : 0;
          const up = p.wave ? 1 : cheer;
          ER = {x: 198 + 24 * up, y: 294 - 110 * up};
          HR = {x: 194 + (40 + w) * up, y: 360 - 262 * up};
        }
        if (cheer > 0) {
          EL = {x: 42 - 24 * cheer, y: 294 - 110 * cheer};
          HL = {x: 46 - 40 * cheer, y: 360 - 262 * cheer};
        }
        const arm = (S: {x: number; y: number}, E: {x: number; y: number}, H: {x: number; y: number}, key: string) => (
          <g key={key}>
            <Limb d={`M${S.x},${S.y} Q${E.x},${E.y} ${H.x},${H.y - 10}`} color={AJ.hood} w={34} />
            <path d={`M${H.x - 12},${H.y - 10} l24,0`} stroke={AJ.hood2} strokeWidth={10} strokeLinecap="round" />
            <circle cx={H.x} cy={H.y + 4} r={14} fill={AJ.skin} stroke={OUT} strokeWidth={5} />
          </g>
        );
        const brows = () => {
          if (mood === 'nervous') return <path d="M84,96 Q96,88 110,92 M130,92 Q144,88 156,96" stroke={OUT} strokeWidth={8} fill="none" strokeLinecap="round" />;
          if (mood === 'focused') return <path d="M84,94 L110,100 M130,100 L156,94" stroke={OUT} strokeWidth={8} fill="none" strokeLinecap="round" />;
          return <path d="M84,96 Q97,90 110,96 M130,96 Q143,90 156,96" stroke={OUT} strokeWidth={8} fill="none" strokeLinecap="round" />;
        };
        const mouth = () => {
          if (talking)
            return (
              <g>
                <ellipse cx={120} cy={162} rx={11 + mo * 2} ry={3 + mo * 10} fill={MOUTH} stroke={OUT} strokeWidth={4} />
              </g>
            );
          if (mood === 'nervous')
            return (
              <g>
                <rect x={104} y={152} width={32} height={16} rx={6} fill="#fff" stroke={OUT} strokeWidth={4} />
                <path d="M112,152 L112,168 M120,152 L120,168 M128,152 L128,168" stroke={OUT} strokeWidth={2.5} />
              </g>
            );
          if (mood === 'focused') return <path d="M108,160 L132,158" stroke={OUT} strokeWidth={5} strokeLinecap="round" />;
          if (mood === 'relieved') return <path d="M104,152 Q120,176 136,152 Z" fill={MOUTH} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />;
          return <path d="M106,154 Q122,168 136,152" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />;
        };
        const leg = (hx: number, fx: number, key: string) => (
          <g key={key}>
            <Limb d={`M${hx},344 L${fx},552`} color={AJ.jeans} w={42} />
            <path d={`M${hx - 2},380 L${fx - 2},540`} stroke="#4A6496" strokeWidth={3} strokeDasharray="8 8" />
            <path d={`M${fx - 34},572 Q${fx - 30},548 ${fx},548 Q${fx + 34},548 ${fx + 36},572 Z`} fill={AJ.shoe} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            <path d={`M${fx - 18},560 L${fx + 20},560`} stroke="#FF9A3D" strokeWidth={5} strokeLinecap="round" />
          </g>
        );
        return (
          <g>
            {leg(98, 92, 'l')}
            {leg(142, 148, 'r')}
            {/* hood behind neck */}
            <path d="M70,200 Q120,160 170,200 Q120,224 70,200 Z" fill={AJ.hood2} stroke={OUT} strokeWidth={5} />
            <rect x={108} y={164} width={24} height={28} fill={AJ.skin} stroke={OUT} strokeWidth={5} />
            {/* hoodie */}
            <path d="M52,224 Q56,192 120,190 Q184,192 188,224 L198,352 Q120,368 42,352 Z" fill={AJ.hood} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M48,334 Q120,350 192,334" stroke={AJ.hood2} strokeWidth={12} fill="none" />
            <path d="M84,300 L156,300 L166,338 L74,338 Z" fill={AJ.hood2} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            {/* cloud icon */}
            <path d="M96,262 Q92,246 106,244 Q110,230 126,234 Q138,226 146,240 Q158,242 154,256 Q158,264 148,266 L100,266 Q90,266 96,262 Z" fill="#fff" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            {/* drawstrings */}
            <path d={`M108,200 Q${106 + Math.sin(frame / 9) * 2},224 104,240 M132,200 Q${134 + Math.sin(frame / 9 + 1) * 2},224 136,240`} stroke="#fff" strokeWidth={4} fill="none" />
            {/* headphones round the neck */}
            <path d="M80,184 Q120,226 160,184" stroke={OUT} strokeWidth={16} fill="none" strokeLinecap="round" />
            <path d="M80,184 Q120,226 160,184" stroke="#3B3550" strokeWidth={8} fill="none" strokeLinecap="round" />
            <ellipse cx={76} cy={190} rx={17} ry={22} fill={AJ.phones} stroke={OUT} strokeWidth={5} transform="rotate(-20 76 190)" />
            <ellipse cx={164} cy={190} rx={17} ry={22} fill={AJ.phones} stroke={OUT} strokeWidth={5} transform="rotate(20 164 190)" />
            {p.laptop ? null : arm(SL, EL, HL, 'al')}
            {p.laptop ? null : arm(SR, ER, HR, 'ar')}
            {/* head */}
            <ellipse cx={72} cy={126} rx={9} ry={13} fill={AJ.skin} stroke={OUT} strokeWidth={4.5} />
            <ellipse cx={168} cy={126} rx={9} ry={13} fill={AJ.skin} stroke={OUT} strokeWidth={4.5} />
            <path d="M72,112 Q70,64 120,62 Q170,64 168,112 L166,150 Q152,182 120,184 Q88,182 74,150 Z" fill={AJ.skin} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M80,150 Q92,180 120,182 Q148,180 160,150 Q150,166 120,168 Q90,166 80,150 Z" fill="rgba(43,34,51,0.16)" />
            <path d="M68,112 Q58,66 88,54 L92,34 L108,48 L120,26 L132,46 L150,32 L152,56 Q182,66 172,112 Q164,82 138,84 Q120,72 102,84 Q76,82 68,112 Z" fill={AJ.hair} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            <path d="M100,50 L112,40 M128,40 L140,48" stroke="#4A4160" strokeWidth={4} strokeLinecap="round" />
            {brows()}
            <Eye cx={100} cy={122} w={12} state={eye} lx={lx} ly={ly} iris="#3A2414" />
            <Eye cx={140} cy={122} w={12} state={eye} lx={lx} ly={ly} iris="#3A2414" />
            <path d="M118,130 L114,144 L124,144" stroke={OUT} strokeWidth={3.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            {mouth()}
            {mood === 'nervous' ? <Sweat frame={frame0} x={166} y={90} /> : null}
            {mood === 'relieved'
              ? [0, 1].map((i) => {
                  const t = ((frame + i * 20) % 40) / 40;
                  return <circle key={i} cx={150 + t * 50} cy={170 - t * 16} r={6 + t * 10} fill="#fff" stroke={OUT} strokeWidth={3} opacity={1 - t} />;
                })
              : null}
            {p.mug ? (
              <g transform={`rotate(${Math.sin(frame / 14) * 3} ${HR.x} ${HR.y})`}>
                <rect x={HR.x - 46} y={HR.y - 40} width={40} height={46} rx={6} fill="#FFFDF2" stroke={OUT} strokeWidth={5} />
                <path d={`M${HR.x - 46},${HR.y - 28} q-16,0 -16,12 q0,12 16,12`} stroke={OUT} strokeWidth={5} fill="none" />
                <rect x={HR.x - 46} y={HR.y - 26} width={40} height={10} fill="#FF9A3D" />
                {[0, 1].map((i) => {
                  const t = ((frame + i * 22) % 44) / 44;
                  return <path key={i} d={`M${HR.x - 32 + i * 12},${HR.y - 48 - t * 40} q-8,-10 0,-20 q8,-10 0,-20`} stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" opacity={Math.sin(t * Math.PI)} />;
                })}
              </g>
            ) : null}
            {p.laptop ? (
              <g>
                <Limb d={`M${SL.x},${SL.y} Q${EL.x},${EL.y} ${HL.x},${HL.y}`} color={AJ.hood} w={34} />
                <path d="M40,336 L200,336 L214,356 L26,356 Z" fill="#B9C2D6" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
                <path d="M50,330 L190,330 L176,250 L64,250 Z" fill="#D7DDEA" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
                <path d="M104,278 Q102,268 112,268 Q116,258 128,262 Q138,262 136,272 Q142,276 136,282 L108,282 Q100,282 104,278 Z" fill="#fff" stroke={OUT} strokeWidth={3} />
                <rect x={76} y={296} width={30} height={18} rx={4} fill="#FFD84A" stroke={OUT} strokeWidth={3} transform="rotate(-8 90 305)" />
                <circle cx={HL.x} cy={HL.y + 2} r={14} fill={AJ.skin} stroke={OUT} strokeWidth={5} />
                <Limb d={`M${SR.x},${SR.y} Q${ER.x},${ER.y} ${HR.x},${HR.y}`} color={AJ.hood} w={34} />
                <circle cx={HR.x} cy={HR.y + 2} r={14} fill={AJ.skin} stroke={OUT} strokeWidth={5} />
              </g>
            ) : null}
          </g>
        );
      }}
    </Rig>
  );
};

// ------------------------------------------------------------------ Load Balancer guard
/**
 * Friendly gate guard ≈ 380 px tall at s = 1, feet at (x, y). `point` is the pointing arm's
 * angle in degrees (0 = right, 90 = down, 180 = left). `stop` raises the other palm.
 */
export const Guard: React.FC<{x: number; y: number; s?: number; enter?: number; point?: number; stop?: number; whistle?: number; sign?: boolean; mood?: 'happy' | 'stern'}> = ({x, y, s = 1, enter, point = 60, stop = 0, whistle = 0, sign = true, mood = 'happy'}) => {
  const frame = useCurrentFrame();
  const [ex, ey] = enter !== undefined ? squash(frame, enter) : [1, 1];
  if (ex <= 0.001) return null;
  const bob = Math.sin(frame / 8) * 3;
  const W = 340;
  const H = 420;
  const blink = frame % 83 < 4;
  const rad = (point * Math.PI) / 180;
  const S = {x: 214, y: 214};
  const E = {x: S.x + Math.cos(rad) * 62, y: S.y + Math.sin(rad) * 62};
  const Hd = {x: S.x + Math.cos(rad) * 118, y: S.y + Math.sin(rad) * 118};
  const SL = {x: 106, y: 214};
  const HL = stop > 0 ? {x: 70 - 20 * stop, y: 214 - 90 * stop} : {x: 66, y: 290};
  const puff = whistle;
  return (
    <div style={{position: 'absolute', left: x - (W / 2) * s, top: y - H * s, width: W * s, height: H * s}}>
      <svg width={W * s} height={H * s} viewBox="0 0 340 420" style={{overflow: 'visible'}}>
        <ellipse cx={170} cy={412} rx={96 * ex} ry={12} fill="rgba(43,34,51,0.25)" />
        <g transform={`translate(170 410) scale(${ex} ${ey}) translate(-170 ${-410 + bob})`}>
          {/* legs */}
          <rect x={122} y={330} width={36} height={72} rx={14} fill="#1F2A66" stroke={OUT} strokeWidth={SW} />
          <rect x={182} y={330} width={36} height={72} rx={14} fill="#1F2A66" stroke={OUT} strokeWidth={SW} />
          <ellipse cx={136} cy={404} rx={28} ry={12} fill={OUT} />
          <ellipse cx={204} cy={404} rx={28} ry={12} fill={OUT} />
          {/* body */}
          <path d="M98,214 Q100,180 170,176 Q240,180 242,214 L250,340 Q170,358 90,340 Z" fill="#2F4AA8" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
          <rect x={92} y={300} width={156} height={22} fill="#1F2A66" stroke={OUT} strokeWidth={4} />
          <rect x={158} y={298} width={26} height={26} rx={4} fill="#FFD84A" stroke={OUT} strokeWidth={4} />
          {[228, 260].map((yy) => (
            <circle key={yy} cx={170} cy={yy} r={6} fill="#FFD84A" stroke={OUT} strokeWidth={3} />
          ))}
          <path d="M140,210 L162,232 M200,210 L178,232" stroke="#FFD84A" strokeWidth={5} />
          <path d="M120,236 L148,236 L148,256 L120,256 Z" fill="#FFD84A" stroke={OUT} strokeWidth={3} />
          {/* whistle cord */}
          <path d="M150,180 Q140,214 156,236" stroke="#FF5D73" strokeWidth={4} fill="none" />
          {/* left arm (stop palm / or sign) */}
          <Limb d={`M${SL.x},${SL.y} Q${(SL.x + HL.x) / 2 - 20},${(SL.y + HL.y) / 2} ${HL.x},${HL.y}`} color="#2F4AA8" w={28} />
          {stop > 0 ? (
            <g transform={`translate(${HL.x} ${HL.y - 16}) scale(${0.6 + 0.4 * stop})`}>
              <rect x={-20} y={-30} width={40} height={46} rx={16} fill="#D99A6C" stroke={OUT} strokeWidth={5} />
              <path d="M-10,-30 L-10,-14 M0,-32 L0,-14 M10,-30 L10,-14" stroke={OUT} strokeWidth={3} />
            </g>
          ) : (
            <circle cx={HL.x} cy={HL.y + 4} r={14} fill="#D99A6C" stroke={OUT} strokeWidth={5} />
          )}
          {/* head */}
          <ellipse cx={170} cy={128} rx={56} ry={54} fill="#D99A6C" stroke={OUT} strokeWidth={SW} />
          <ellipse cx={114} cy={132} rx={10} ry={14} fill="#D99A6C" stroke={OUT} strokeWidth={4.5} />
          <ellipse cx={226} cy={132} rx={10} ry={14} fill="#D99A6C" stroke={OUT} strokeWidth={4.5} />
          {/* eyes */}
          {blink ? (
            <path d="M140,124 q10,6 20,0 M180,124 q10,6 20,0" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />
          ) : (
            <g>
              <circle cx={150} cy={122} r={8} fill={OUT} />
              <circle cx={190} cy={122} r={8} fill={OUT} />
              <circle cx={153} cy={119} r={2.6} fill="#fff" />
              <circle cx={193} cy={119} r={2.6} fill="#fff" />
            </g>
          )}
          <path d={mood === 'stern' ? 'M136,104 L162,112 M204,104 L178,112' : 'M136,106 Q150,98 162,104 M178,104 Q190,98 204,106'} stroke={OUT} strokeWidth={6} fill="none" strokeLinecap="round" />
          <ellipse cx={170} cy={140} rx={9} ry={7} fill="#C27E54" stroke={OUT} strokeWidth={3} />
          {/* moustache */}
          <path d="M170,152 Q150,144 134,158 Q146,166 170,158 Q194,166 206,158 Q190,144 170,152 Z" fill="#2E2228" stroke={OUT} strokeWidth={3} />
          <circle cx={134} cy={150} r={9} fill="#FF8FA3" opacity={0.4 + 0.4 * puff} />
          <circle cx={206} cy={150} r={9} fill="#FF8FA3" opacity={0.4 + 0.4 * puff} />
          {/* whistle */}
          <g transform={`translate(170 168) scale(${1 + 0.15 * puff})`}>
            <rect x={-4} y={-6} width={30} height={14} rx={6} fill="#C9D3E8" stroke={OUT} strokeWidth={3.5} />
            <circle cx={26} cy={6} r={9} fill="#C9D3E8" stroke={OUT} strokeWidth={3.5} />
          </g>
          {puff > 0.05 ? (
            <g opacity={puff}>
              <path d="M214,158 L244,146 M216,172 L250,172 M214,186 L242,198" stroke="#FFD84A" strokeWidth={7} strokeLinecap="round" />
              <text x={256} y={150} fontFamily={HEAD} fontWeight={700} fontSize={36} fill="#FFD84A" stroke={OUT} strokeWidth={6} paintOrder="stroke">
                TWEET!
              </text>
            </g>
          ) : null}
          {/* cap */}
          <path d="M110,96 Q110,52 170,50 Q230,52 230,96 Z" fill="#1F2A66" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
          <path d="M104,96 L236,96 Q246,108 222,108 L118,108 Q94,108 104,96 Z" fill="#141B47" stroke={OUT} strokeWidth={5} />
          <circle cx={170} cy={74} r={13} fill="#FFD84A" stroke={OUT} strokeWidth={4} />
          <path d="M170,66 l3,6 6,1 -4,4 1,6 -6,-3 -6,3 1,-6 -4,-4 6,-1 Z" fill="#FF9A3D" />
          {/* pointing arm + sign */}
          <Limb d={`M${S.x},${S.y} Q${E.x + 6},${E.y - 10} ${Hd.x},${Hd.y}`} color="#2F4AA8" w={28} />
          <g transform={`translate(${Hd.x} ${Hd.y}) rotate(${point})`}>
            <circle cx={0} cy={0} r={14} fill="#D99A6C" stroke={OUT} strokeWidth={5} />
            <path d="M8,-4 L34,-4" stroke={OUT} strokeWidth={14} strokeLinecap="round" />
            <path d="M8,-4 L34,-4" stroke="#D99A6C" strokeWidth={6} strokeLinecap="round" />
          </g>
          {sign ? (
            <g transform={`rotate(${Math.sin(frame / 10) * 3} 60 300)`}>
              <rect x={56} y={250} width={8} height={130} rx={4} fill="#8B5A3C" stroke={OUT} strokeWidth={3} />
              <rect x={-30} y={190} width={180} height={70} rx={14} fill="#fff" stroke={OUT} strokeWidth={5} />
              <text x={60} y={236} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={27} fill={OUT}>
                → free server
              </text>
            </g>
          ) : null}
        </g>
      </svg>
    </div>
  );
};

// ------------------------------------------------------------------ shoppers
const SHOP_COLS = ['#FF7B72', '#FFB938', '#7CE0A3', '#8FD3FF', '#C9B5FF', '#FF8FB8', '#5FD3C4'];
const SKINS = ['#E0A57E', '#B9774F', '#8E5A3A', '#D59266', '#A86C48'];
/** Tiny shopper pushing a cart; feet at (x, y), ≈ 90 px tall at s = 1. */
export const Shopper: React.FC<{x: number; y: number; s?: number; seed?: number; cart?: boolean; mirror?: boolean; opacity?: number; enter?: number; until?: number; happy?: boolean}> = ({x, y, s = 1, seed = 0, cart = true, mirror, opacity = 1, enter, until, happy = true}) => {
  const frame = useCurrentFrame();
  const [sx, sy] = enter !== undefined ? squash(frame, enter, until) : until !== undefined ? squash(frame, -100, until) : [1, 1];
  if (sx <= 0.01) return null;
  const col = SHOP_COLS[seed % SHOP_COLS.length];
  const skin = SKINS[(seed * 3) % SKINS.length];
  const step = Math.sin(frame / 3 + seed);
  const hop = Math.abs(Math.sin(frame / 6 + seed)) * 5;
  return (
    <svg width={130 * s} height={110 * s} viewBox="-30 -10 130 110" style={{position: 'absolute', left: x - 50 * s, top: y - 96 * s, overflow: 'visible', opacity, transform: `${mirror ? 'scaleX(-1) ' : ''}scale(${sx}, ${sy})`}}>
      <g transform={`translate(0 ${-hop})`}>
        <path d={`M14,80 L${10 + step * 6},96 M26,80 L${30 - step * 6},96`} stroke={OUT} strokeWidth={7} strokeLinecap="round" />
        <rect x={4} y={40} width={34} height={44} rx={14} fill={col} stroke={OUT} strokeWidth={4} />
        <circle cx={21} cy={26} r={17} fill={skin} stroke={OUT} strokeWidth={4} />
        <path d={`M${seed % 2 ? 6 : 4},22 Q8,6 22,8 Q36,8 38,${seed % 2 ? 24 : 18}`} fill={seed % 3 === 0 ? '#5A3A2A' : OUT} stroke={OUT} strokeWidth={3} />
        <circle cx={26} cy={26} r={2.6} fill={OUT} />
        <circle cx={34} cy={26} r={2.6} fill={OUT} />
        {happy ? <path d="M26,33 Q31,38 36,33" stroke={OUT} strokeWidth={2.6} fill="none" strokeLinecap="round" /> : <path d="M26,35 L36,35" stroke={OUT} strokeWidth={2.6} strokeLinecap="round" />}
        <path d="M34,56 L52,56" stroke={OUT} strokeWidth={6} strokeLinecap="round" />
      </g>
      {cart ? (
        <g>
          <path d="M50,50 L58,50 L64,84 L92,84 L98,58 L60,58" fill="#fff" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
          <rect x={66} y={50} width={14} height={12} rx={3} fill={SHOP_COLS[(seed + 2) % SHOP_COLS.length]} stroke={OUT} strokeWidth={2.5} />
          <rect x={80} y={46} width={12} height={16} rx={3} fill={SHOP_COLS[(seed + 4) % SHOP_COLS.length]} stroke={OUT} strokeWidth={2.5} />
          <circle cx={68} cy={92} r={5} fill={OUT} />
          <circle cx={88} cy={92} r={5} fill={OUT} />
        </g>
      ) : null}
    </svg>
  );
};
