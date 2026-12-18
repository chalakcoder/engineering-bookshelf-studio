import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {HEAD} from '../../../common';
import {OUT, SW, squash} from '../Toon';

/**
 * AWS Networking #3 cast + world (Security Group vs NACL).
 * Cast: Sunny (lanky pizza rider, red helmet), Kulkarni uncle (retired flat owner, round glasses,
 * checked half-sleeve shirt, newspaper) and Pawar (society gate guard, navy uniform, beret,
 * register book, baton), plus a hooded shady attacker.
 * World: a Pune housing society seen from the road (gate + booth = NACL), the flat corridor
 * (flat doors with smart lock panels = Security Groups), scooter, rule sheets.
 * Everything is absolute-frame driven.
 */

const MOUTH = '#6E1F33';
type Win = [number, number];
const inWin = (frame: number, w?: Win[]) => !!w?.some(([a, b]) => frame >= a && frame < b);
const talkOpen = (frame: number, seed: number) => Math.max(0, Math.min(1, 0.45 + 0.55 * Math.sin(frame * 1.2 + seed) * Math.abs(Math.sin(frame * 0.41 + seed))));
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

type P = {x: number; y: number};

/** Feet at (x, y); local space 240 wide, feet at local y 588 (≈ 1 px per unit at s = 1). */
const Rig: React.FC<{x: number; y: number; s: number; enter?: number; until?: number; opacity?: number; mirror?: boolean; seed: number; shake?: number; hop?: number; children: (frame: number) => React.ReactNode}> = ({x, y, s, enter, until, opacity = 1, mirror, seed, shake = 0, hop = 0, children}) => {
  const frame = useCurrentFrame();
  const [ex, ey] = enter !== undefined ? squash(frame, enter, until) : until !== undefined ? squash(frame, -100, until) : [1, 1];
  if (ex <= 0.001) return null;
  const breathe = 1 + 0.014 * Math.sin(frame / 10 + seed);
  const bob = Math.sin(frame / 8 + seed * 1.7) * 3 - hop;
  const sh = shake ? Math.sin(frame * 2.3) * shake : 0;
  return (
    <div style={{position: 'absolute', left: x - 180 * s, top: y - 670 * s, width: 360 * s, height: 680 * s, opacity, transform: mirror ? 'scaleX(-1)' : undefined}}>
      <svg width={360 * s} height={680 * s} viewBox="-60 -80 360 680" style={{overflow: 'visible'}}>
        <ellipse cx={120} cy={588} rx={86 * ex * (1 - Math.min(0.4, hop / 120))} ry={13} fill="rgba(43,34,51,0.22)" />
        <g transform={`translate(${120 + sh} 588) scale(${ex} ${ey * breathe}) translate(-120 ${-588 + bob})`}>{children(frame)}</g>
      </svg>
    </div>
  );
};

const Sweat: React.FC<{frame: number; x: number; y: number}> = ({frame, x, y}) => {
  const t = (frame % 30) / 30;
  return <path d={`M${x},${y + t * 36} q-10,16 0,22 q10,-6 0,-22 Z`} fill="#7FD3FF" stroke={OUT} strokeWidth={3.5} opacity={1 - t * 0.7} />;
};

// ================================================================== Sunny
export type SunnyMood = 'happy' | 'grin' | 'worried' | 'surprised';
export type SunnyProps = {
  x: number;
  y: number;
  s?: number;
  mood?: SunnyMood;
  talk?: Win[];
  /** Holding the insulated pizza bag in front. */
  bag?: boolean;
  walk?: boolean;
  wave?: boolean;
  /** Seated on the scooter, hands on the handlebar (to the right). */
  ride?: boolean;
  thumb?: boolean;
  enter?: number;
  until?: number;
  opacity?: number;
  mirror?: boolean;
  hop?: number;
};

const SU = {skin: '#C68A5E', skin2: '#A86E45', jersey: '#22A699', jersey2: '#178274', stripe: '#FFD84A', jeans: '#3B4F8C', helmet: '#E8323C', helmet2: '#B0202A', shoe: '#FFFFFF', bag: '#FFB22E', bag2: '#E08A12'};

export const Sunny: React.FC<SunnyProps> = (p) => {
  const s = p.s ?? 1;
  const mood = p.mood ?? 'happy';
  const seed = 1.3;
  return (
    <Rig x={p.x} y={p.y} s={s} enter={p.enter} until={p.until} opacity={p.opacity} mirror={p.mirror} seed={seed} hop={p.hop} shake={mood === 'worried' ? 0.6 : 0}>
      {(frame) => {
        const blink = (frame + 11) % 88 < 4;
        const talking = inWin(frame, p.talk);
        const mo = talking ? talkOpen(frame, seed) : 0;
        const wk = p.walk ? Math.sin(frame / 3) : 0;
        // legs
        const hipL = {x: 104, y: 372};
        const hipR = {x: 136, y: 372};
        let fL = {x: 98 + wk * 24, y: 566};
        let fR = {x: 142 - wk * 24, y: 566};
        let kL = {x: (hipL.x + fL.x) / 2 - 4, y: 470};
        let kR = {x: (hipR.x + fR.x) / 2 + 4, y: 470};
        if (p.ride) {
          kL = {x: 196, y: 380};
          kR = {x: 206, y: 386};
          fL = {x: 214, y: 470};
          fR = {x: 224, y: 476};
        }
        const shoe = (f: P, key: string) => (
          <g key={key} transform={`translate(${f.x} ${f.y + 2})`}>
            <path d="M-20,4 Q-22,-16 0,-16 L10,-14 Q34,-8 34,6 Z" fill={SU.shoe} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
            <path d="M-20,4 L34,6" stroke="#E8323C" strokeWidth={6} strokeLinecap="round" />
            <path d="M-4,-12 L4,-4 M4,-14 L12,-6" stroke={OUT} strokeWidth={2.5} />
          </g>
        );
        // arms
        const SL = {x: 84, y: 218};
        const SR = {x: 156, y: 218};
        let EL = {x: 66, y: 290};
        let HL = {x: 70, y: 360};
        let ER = {x: 174, y: 290};
        let HR = {x: 170, y: 360};
        if (p.bag) {
          EL = {x: 58, y: 286};
          HL = {x: 72, y: 318};
          ER = {x: 182, y: 286};
          HR = {x: 168, y: 318};
        }
        if (p.ride) {
          EL = {x: 220, y: 250};
          HL = {x: 310, y: 262};
          ER = {x: 236, y: 262};
          HR = {x: 330, y: 270};
        }
        if (p.wave) {
          const w = Math.sin(frame / 3.2) * 16;
          ER = {x: 196, y: 172};
          HR = {x: 218 + w, y: 96};
        }
        if (p.thumb) {
          ER = {x: 196, y: 250};
          HR = {x: 214, y: 196};
        }
        const arm = (S: P, E: P, H: P, key: string) => (
          <g key={key}>
            <Limb d={`M${S.x},${S.y} L${(S.x + E.x) / 2},${(S.y + E.y) / 2}`} color={SU.jersey} w={28} />
            <Limb d={`M${(S.x + E.x) / 2},${(S.y + E.y) / 2} Q${E.x},${E.y} ${H.x},${H.y}`} color={SU.skin} w={18} />
            <circle cx={H.x} cy={H.y} r={13} fill={SU.skin} stroke={OUT} strokeWidth={4.5} />
          </g>
        );
        const eye = (cx: number) => {
          if (blink || mood === 'grin') return <path d={`M${cx - 9},${150} Q${cx},${mood === 'grin' ? 140 : 156} ${cx + 9},${150}`} stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />;
          const big = mood === 'surprised' ? 1.25 : 1;
          return (
            <g>
              <ellipse cx={cx} cy={150} rx={7 * big} ry={11 * big} fill={OUT} />
              <circle cx={cx + 2.5} cy={145} r={3} fill="#fff" />
            </g>
          );
        };
        const mouth = () => {
          if (talking)
            return (
              <g>
                <path d={`M106,178 Q120,${180 + mo * 18} 134,178 Z`} fill={MOUTH} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
              </g>
            );
          if (mood === 'grin' || mood === 'happy')
            return (
              <g>
                <path d="M102,174 Q120,200 138,174 Z" fill={MOUTH} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
                <path d="M106,176 L134,176 L132,182 L108,182 Z" fill="#fff" />
              </g>
            );
          if (mood === 'surprised') return <ellipse cx={120} cy={182} rx={9} ry={12} fill={MOUTH} stroke={OUT} strokeWidth={4.5} />;
          return <path d="M106,184 q4,-6 7,0 q4,6 7,0 q4,-6 7,0 q4,6 7,0" stroke={OUT} strokeWidth={4.5} fill="none" strokeLinecap="round" />;
        };
        return (
          <g>
            {/* back arm when riding */}
            {p.ride ? arm(SL, EL, HL, 'al') : null}
            {/* legs */}
            <Limb d={`M${hipL.x},${hipL.y} Q${kL.x},${kL.y} ${fL.x},${fL.y - 10}`} color={SU.jeans} w={26} />
            <Limb d={`M${hipR.x},${hipR.y} Q${kR.x},${kR.y} ${fR.x},${fR.y - 10}`} color={SU.jeans} w={26} />
            {shoe(fL, 'sl')}
            {shoe(fR, 'sr')}
            {/* torso: delivery jersey */}
            <path d="M80,222 Q82,198 120,194 Q158,198 160,222 L164,384 Q120,396 76,384 Z" fill={SU.jersey} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M79,282 L161,282 L162,304 L78,304 Z" fill={SU.stripe} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            <path d="M104,200 L120,226 L136,200" fill="none" stroke={SU.jersey2} strokeWidth={7} strokeLinejoin="round" />
            <rect x={110} y={168} width={20} height={30} fill={SU.skin} stroke={OUT} strokeWidth={4.5} />
            {/* head */}
            <ellipse cx={78} cy={156} rx={9} ry={13} fill={SU.skin} stroke={OUT} strokeWidth={4.5} />
            <ellipse cx={162} cy={156} rx={9} ry={13} fill={SU.skin} stroke={OUT} strokeWidth={4.5} />
            <ellipse cx={120} cy={152} rx={42} ry={50} fill={SU.skin} stroke={OUT} strokeWidth={SW} />
            {/* chin tuft */}
            <path d="M112,196 Q120,208 128,196 Q120,200 112,196 Z" fill="#2A1E1A" />
            {/* helmet */}
            <path d="M70,140 Q64,58 120,54 Q176,58 170,140 Q152,122 120,120 Q88,122 70,140 Z" fill={SU.helmet} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M111,56 Q108,90 110,120 L130,120 Q132,90 129,56 Z" fill="#fff" stroke={OUT} strokeWidth={3.5} />
            <path d="M70,140 Q120,108 170,140 L172,128 Q120,96 68,128 Z" fill="#3A3346" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            <path d="M84,96 Q92,76 110,68" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} />
            <path d="M74,142 Q84,178 104,196 M166,142 Q156,178 136,196" stroke={OUT} strokeWidth={3.5} fill="none" />
            {eye(104)}
            {eye(136)}
            <path d={mood === 'worried' ? 'M94,136 L112,130 M128,130 L146,136' : 'M94,134 Q103,128 112,132 M128,132 Q137,128 146,134'} stroke={OUT} strokeWidth={4.5} fill="none" strokeLinecap="round" />
            <path d="M120,156 Q114,168 122,170" stroke={OUT} strokeWidth={4} fill="none" strokeLinecap="round" />
            <circle cx={92} cy={172} r={7} fill="#FF8FA3" opacity={0.5} />
            <circle cx={148} cy={172} r={7} fill="#FF8FA3" opacity={0.5} />
            {mouth()}
            {mood === 'worried' ? <Sweat frame={frame} x={162} y={118} /> : null}
            {/* arms */}
            {p.ride ? null : arm(SL, EL, HL, 'al')}
            {arm(SR, ER, HR, 'ar')}
            {p.thumb ? <path d={`M${HR.x - 2},${HR.y - 10} L${HR.x - 2},${HR.y - 30}`} stroke={OUT} strokeWidth={14} strokeLinecap="round" /> : null}
            {p.thumb ? <path d={`M${HR.x - 2},${HR.y - 10} L${HR.x - 2},${HR.y - 30}`} stroke={SU.skin} strokeWidth={6} strokeLinecap="round" /> : null}
            {/* pizza bag */}
            {p.bag ? (
              <g>
                <rect x={52} y={250} width={136} height={108} rx={14} fill={SU.bag} stroke={OUT} strokeWidth={SW} />
                <path d="M52,276 L188,276" stroke={SU.bag2} strokeWidth={6} />
                <rect x={70} y={292} width={100} height={42} rx={10} fill="#fff" stroke={OUT} strokeWidth={4} />
                <text x={120} y={322} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={24} fill="#E8323C">
                  PIZZA
                </text>
                {[0, 1, 2].map((i) => {
                  const t = ((frame + i * 12) % 36) / 36;
                  return <path key={i} d={`M${92 + i * 28},${242 - t * 40} q-8,-10 0,-20 q8,-10 0,-20`} stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.9 * (1 - t)} />;
                })}
                <circle cx={HL.x} cy={HL.y} r={13} fill={SU.skin} stroke={OUT} strokeWidth={4.5} />
                <circle cx={HR.x} cy={HR.y} r={13} fill={SU.skin} stroke={OUT} strokeWidth={4.5} />
              </g>
            ) : null}
          </g>
        );
      }}
    </Rig>
  );
};

// ================================================================== Kulkarni uncle
export type UncleMood = 'smile' | 'happy' | 'surprised' | 'stern' | 'think';
export type UncleProps = {
  x: number;
  y: number;
  s?: number;
  mood?: UncleMood;
  talk?: Win[];
  paper?: boolean;
  pizza?: boolean;
  wave?: boolean;
  point?: boolean;
  enter?: number;
  until?: number;
  opacity?: number;
  mirror?: boolean;
  nod?: number;
};

const UK = {skin: '#E2A77F', skin2: '#C98A62', hair: '#F4F1EA', shirt: '#9CC8F2', check: '#4F86C9', pants: '#C9A86A', chappal: '#7A4A2A'};

export const Uncle: React.FC<UncleProps> = (p) => {
  const s = p.s ?? 1;
  const mood = p.mood ?? 'smile';
  const seed = 4.1;
  return (
    <Rig x={p.x} y={p.y} s={s} enter={p.enter} until={p.until} opacity={p.opacity} mirror={p.mirror} seed={seed}>
      {(frame) => {
        const blink = (frame + 37) % 95 < 4;
        const talking = inWin(frame, p.talk);
        const mo = talking ? talkOpen(frame, seed) : 0;
        const nod = (p.nod ?? 0) * Math.sin(frame / 3) * 5;
        const SL = {x: 74, y: 282};
        const SR = {x: 166, y: 282};
        let EL = {x: 54, y: 350};
        let HL = {x: 60, y: 420};
        let ER = {x: 186, y: 350};
        let HR = {x: 180, y: 420};
        if (p.paper) {
          EL = {x: 48, y: 344};
          HL = {x: 78, y: 352};
        }
        if (p.pizza) {
          EL = {x: 52, y: 340};
          HL = {x: 70, y: 352};
          ER = {x: 188, y: 340};
          HR = {x: 170, y: 352};
        }
        if (p.wave) {
          const w = Math.sin(frame / 3.4) * 16;
          ER = {x: 206, y: 250};
          HR = {x: 222 + w, y: 176};
        }
        if (p.point) {
          ER = {x: 214, y: 300};
          HR = {x: 256, y: 270};
        }
        const arm = (S: P, E: P, H: P, key: string) => (
          <g key={key}>
            <Limb d={`M${S.x},${S.y} L${(S.x * 2 + E.x) / 3},${(S.y * 2 + E.y) / 3}`} color={UK.shirt} w={34} />
            <Limb d={`M${(S.x * 2 + E.x) / 3},${(S.y * 2 + E.y) / 3} Q${E.x},${E.y} ${H.x},${H.y}`} color={UK.skin} w={20} />
            <circle cx={H.x} cy={H.y} r={14} fill={UK.skin} stroke={OUT} strokeWidth={4.5} />
          </g>
        );
        const eyes = () => {
          if (mood === 'happy' || blink) return <path d="M92,206 Q100,198 108,206 M132,206 Q140,198 148,206" stroke={OUT} strokeWidth={4.5} fill="none" strokeLinecap="round" />;
          const r = mood === 'surprised' ? 7 : 5;
          return (
            <g>
              <circle cx={100} cy={205} r={r} fill={OUT} />
              <circle cx={140} cy={205} r={r} fill={OUT} />
              <circle cx={102} cy={203} r={1.8} fill="#fff" />
              <circle cx={142} cy={203} r={1.8} fill="#fff" />
            </g>
          );
        };
        const mouth = () => {
          if (talking) return <ellipse cx={120} cy={242} rx={11} ry={3 + mo * 9} fill={MOUTH} stroke={OUT} strokeWidth={4} />;
          if (mood === 'happy') return <path d="M104,236 Q120,258 136,236 Z" fill={MOUTH} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />;
          if (mood === 'surprised') return <circle cx={120} cy={244} r={8} fill={MOUTH} stroke={OUT} strokeWidth={4} />;
          if (mood === 'stern') return <path d="M108,244 L132,244" stroke={OUT} strokeWidth={5} strokeLinecap="round" />;
          return <path d="M106,238 Q120,250 134,238" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />;
        };
        return (
          <g>
            <defs>
              <pattern id="sgUncleCheck" width={24} height={24} patternUnits="userSpaceOnUse">
                <rect width={24} height={24} fill={UK.shirt} />
                <rect width={24} height={7} fill={UK.check} opacity={0.5} />
                <rect width={7} height={24} fill={UK.check} opacity={0.5} />
              </pattern>
            </defs>
            {/* legs */}
            <Limb d="M102,440 L98,566" color={UK.pants} w={36} />
            <Limb d="M138,440 L142,566" color={UK.pants} w={36} />
            <ellipse cx={94} cy={578} rx={28} ry={10} fill={UK.chappal} stroke={OUT} strokeWidth={4} />
            <ellipse cx={146} cy={578} rx={28} ry={10} fill={UK.chappal} stroke={OUT} strokeWidth={4} />
            <ellipse cx={94} cy={570} rx={16} ry={7} fill={UK.skin} stroke={OUT} strokeWidth={3.5} />
            <ellipse cx={146} cy={570} rx={16} ry={7} fill={UK.skin} stroke={OUT} strokeWidth={3.5} />
            {/* checked shirt with a belly */}
            <path d="M68,284 Q70,262 120,258 Q170,262 172,284 Q192,370 174,452 Q120,468 66,452 Q48,370 68,284 Z" fill="url(#sgUncleCheck)" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M120,266 L120,456" stroke={OUT} strokeWidth={3} />
            {[300, 340, 380, 420].map((yy) => (
              <circle key={yy} cx={128} cy={yy} r={4} fill="#fff" stroke={OUT} strokeWidth={2.5} />
            ))}
            <rect x={140} y={300} width={24} height={26} rx={3} fill={UK.shirt} stroke={OUT} strokeWidth={3.5} />
            <rect x={146} y={288} width={6} height={24} rx={2} fill="#E8323C" stroke={OUT} strokeWidth={2} />
            <path d="M98,262 L120,282 L142,262" fill="#fff" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            <g transform={`rotate(${nod} 120 250)`}>
              {/* head */}
              <ellipse cx={64} cy={208} rx={10} ry={15} fill={UK.skin} stroke={OUT} strokeWidth={4.5} />
              <ellipse cx={176} cy={208} rx={10} ry={15} fill={UK.skin} stroke={OUT} strokeWidth={4.5} />
              <ellipse cx={120} cy={196} rx={56} ry={60} fill={UK.skin} stroke={OUT} strokeWidth={SW} />
              <path d="M86,160 Q98,142 118,140" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.55} />
              {/* white side hair */}
              <path d="M66,186 q-18,4 -14,22 q-10,12 4,22 q8,10 20,0 Q70,208 72,186 Z" fill={UK.hair} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
              <path d="M174,186 q18,4 14,22 q10,12 -4,22 q-8,10 -20,0 Q170,208 168,186 Z" fill={UK.hair} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
              {/* bushy white brows */}
              <path d={mood === 'stern' ? 'M86,180 L112,186 M128,186 L154,180' : 'M86,182 Q99,174 112,180 M128,180 Q141,174 154,182'} stroke={OUT} strokeWidth={11} fill="none" strokeLinecap="round" />
              <path d={mood === 'stern' ? 'M86,180 L112,186 M128,186 L154,180' : 'M86,182 Q99,174 112,180 M128,180 Q141,174 154,182'} stroke={UK.hair} strokeWidth={6} fill="none" strokeLinecap="round" />
              {eyes()}
              {/* round glasses */}
              <circle cx={100} cy={205} r={18} fill="rgba(255,255,255,0.25)" stroke={OUT} strokeWidth={4.5} />
              <circle cx={140} cy={205} r={18} fill="rgba(255,255,255,0.25)" stroke={OUT} strokeWidth={4.5} />
              <path d="M118,203 Q120,198 122,203 M82,203 L66,198 M158,203 L174,198" stroke={OUT} strokeWidth={4} fill="none" />
              <ellipse cx={120} cy={222} rx={10} ry={8} fill={UK.skin2} stroke={OUT} strokeWidth={3.5} />
              {/* neat white moustache */}
              <path d="M120,232 Q104,226 96,236 Q108,240 120,236 Q132,240 144,236 Q136,226 120,232 Z" fill={UK.hair} stroke={OUT} strokeWidth={3} strokeLinejoin="round" />
              {mouth()}
              <circle cx={84} cy={228} r={7} fill="#FF8FA3" opacity={0.45} />
              <circle cx={156} cy={228} r={7} fill="#FF8FA3" opacity={0.45} />
            </g>
            {arm(SL, EL, HL, 'al')}
            {arm(SR, ER, HR, 'ar')}
            {p.point ? <Limb d={`M${HR.x + 8},${HR.y - 4} L${HR.x + 26},${HR.y - 12}`} color={UK.skin} w={8} /> : null}
            {p.paper ? (
              <g transform={`translate(${HL.x - 6} ${HL.y - 4}) rotate(${-12 + Math.sin(frame / 12) * 2})`}>
                <path d="M-10,-70 L56,-62 L50,34 L-16,26 Z" fill="#F2EFE6" stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
                <text x={20} y={-40} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={16} fill={OUT}>
                  NEWS
                </text>
                {[-24, -12, 0, 12].map((yy) => (
                  <path key={yy} d={`M-6,${yy} L46,${yy + 6}`} stroke="#9A93A8" strokeWidth={3} />
                ))}
                <circle cx={0} cy={6} r={14} fill={UK.skin} stroke={OUT} strokeWidth={4.5} />
              </g>
            ) : null}
            {p.pizza ? (
              <g>
                <path d="M40,330 L200,330 L212,354 L28,354 Z" fill="#F4D7A6" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
                <rect x={28} y={354} width={184} height={18} fill="#E9C48A" stroke={OUT} strokeWidth={4.5} />
                <text x={120} y={350} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={20} fill="#E8323C">
                  PIZZA
                </text>
                <circle cx={HL.x} cy={HL.y + 8} r={14} fill={UK.skin} stroke={OUT} strokeWidth={4.5} />
                <circle cx={HR.x} cy={HR.y + 8} r={14} fill={UK.skin} stroke={OUT} strokeWidth={4.5} />
              </g>
            ) : null}
          </g>
        );
      }}
    </Rig>
  );
};

// ================================================================== Pawar (gate guard)
export type PawarMood = 'stern' | 'happy' | 'puzzled' | 'angry';
export type PawarProps = {
  x: number;
  y: number;
  s?: number;
  mood?: PawarMood;
  talk?: Win[];
  /** Register book in the left arm; `write` scribbles in it. */
  book?: boolean;
  write?: boolean;
  /** 0..1 raises the baton horizontally (blocking). */
  block?: number;
  wave?: boolean;
  enter?: number;
  until?: number;
  opacity?: number;
  mirror?: boolean;
};

const PW = {skin: '#7E4E33', skin2: '#5F3824', uni: '#2E3F86', uni2: '#22306A', beret: '#8E1F3A', beard: '#5E5862', grey: '#D3CEDB', boot: '#1E1A24', belt: '#7A4A2A'};

export const Pawar: React.FC<PawarProps> = (p) => {
  const s = p.s ?? 1;
  const mood = p.mood ?? 'stern';
  const seed = 2.6;
  return (
    <Rig x={p.x} y={p.y} s={s} enter={p.enter} until={p.until} opacity={p.opacity} mirror={p.mirror} seed={seed} shake={mood === 'angry' ? 0.7 : 0}>
      {(frame) => {
        const blink = (frame + 5) % 80 < 4;
        const talking = inWin(frame, p.talk);
        const mo = talking ? talkOpen(frame, seed) : 0;
        const block = p.block ?? 0;
        const SL = {x: 80, y: 218};
        const SR = {x: 160, y: 218};
        let EL = {x: 62, y: 292};
        let HL = {x: 66, y: 362};
        let ER = {x: 178, y: 292};
        let HR = {x: 176, y: 362};
        if (p.book) {
          EL = {x: 56, y: 300};
          HL = {x: 96, y: 300};
        }
        if (p.write) {
          ER = {x: 176, y: 300};
          HR = {x: 128 + Math.sin(frame / 2) * 8, y: 284 + Math.cos(frame / 3) * 4};
        }
        if (block > 0) {
          ER = {x: 178 + 30 * block, y: 292 - 40 * block};
          HR = {x: 176 + 70 * block, y: 362 - 120 * block};
        }
        if (p.wave) {
          const w = Math.sin(frame / 3.3) * 16;
          ER = {x: 198, y: 172};
          HR = {x: 220 + w, y: 98};
        }
        const arm = (S: P, E: P, H: P, key: string) => (
          <g key={key}>
            <Limb d={`M${S.x},${S.y} Q${E.x},${E.y} ${H.x},${H.y}`} color={PW.uni} w={28} />
            <circle cx={H.x} cy={H.y} r={14} fill={PW.skin} stroke={OUT} strokeWidth={4.5} />
          </g>
        );
        const eyes = () => {
          if (mood === 'happy') return <path d="M96,136 Q105,128 114,136 M126,136 Q135,128 144,136" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />;
          if (blink) return <path d="M96,136 L114,136 M126,136 L144,136" stroke={OUT} strokeWidth={5} strokeLinecap="round" />;
          const ry = mood === 'puzzled' ? 8 : 5.5;
          return (
            <g>
              <ellipse cx={105} cy={136} rx={7} ry={ry} fill={OUT} />
              <ellipse cx={135} cy={136} rx={7} ry={mood === 'puzzled' ? 4 : ry} fill={OUT} />
            </g>
          );
        };
        const brows =
          mood === 'angry' || mood === 'stern' ? 'M92,116 L116,126 M124,126 L148,116' : mood === 'puzzled' ? 'M92,114 Q104,106 116,114 M124,122 L148,120' : 'M92,120 Q104,112 116,118 M124,118 Q136,112 148,120';
        // baton (in right hand)
        const batAng = p.wave ? -150 : -90 * block;
        return (
          <g>
            {/* legs + boots */}
            <Limb d="M104,376 L100,560" color={PW.uni2} w={30} />
            <Limb d="M136,376 L140,560" color={PW.uni2} w={30} />
            <path d="M78,560 L118,560 Q124,580 116,584 L72,584 Q66,570 78,560 Z" fill={PW.boot} stroke={OUT} strokeWidth={4} />
            <path d="M122,560 L162,560 Q174,570 168,584 L124,584 Q116,580 122,560 Z" fill={PW.boot} stroke={OUT} strokeWidth={4} />
            {/* uniform */}
            <path d="M76,224 Q78,196 120,192 Q162,196 164,224 L168,390 Q120,402 72,390 Z" fill={PW.uni} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <rect x={70} y={202} width={30} height={12} rx={4} fill={PW.beret} stroke={OUT} strokeWidth={3} />
            <rect x={140} y={202} width={30} height={12} rx={4} fill={PW.beret} stroke={OUT} strokeWidth={3} />
            <rect x={86} y={236} width={28} height={26} rx={4} fill={PW.uni2} stroke={OUT} strokeWidth={3.5} />
            <rect x={128} y={236} width={28} height={26} rx={4} fill={PW.uni2} stroke={OUT} strokeWidth={3.5} />
            <rect x={130} y={270} width={30} height={10} rx={3} fill="#FFD84A" stroke={OUT} strokeWidth={2.5} />
            <path d="M120,196 L120,360" stroke={PW.uni2} strokeWidth={4} />
            <rect x={72} y={352} width={96} height={18} fill={PW.belt} stroke={OUT} strokeWidth={4} />
            <rect x={110} y={350} width={20} height={22} rx={3} fill="#F2C14E" stroke={OUT} strokeWidth={3.5} />
            <rect x={110} y={166} width={20} height={30} fill={PW.skin} stroke={OUT} strokeWidth={4.5} />
            {/* head */}
            <ellipse cx={80} cy={140} rx={9} ry={13} fill={PW.skin} stroke={OUT} strokeWidth={4.5} />
            <ellipse cx={160} cy={140} rx={9} ry={13} fill={PW.skin} stroke={OUT} strokeWidth={4.5} />
            <path d="M82,116 Q82,84 120,82 Q158,84 158,116 L156,160 Q148,196 120,198 Q92,196 84,160 Z" fill={PW.skin} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            {/* salt-and-pepper beard */}
            <path d="M84,148 Q88,204 120,206 Q152,204 156,148 Q150,174 132,172 Q120,166 108,172 Q90,174 84,148 Z" fill={PW.beard} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            {Array.from({length: 12}).map((_, i) => (
              <circle key={i} cx={92 + rnd(i) * 56} cy={176 + rnd(i + 20) * 22} r={2.2} fill={PW.grey} />
            ))}
            <path d="M100,164 Q120,154 140,164 Q128,170 120,166 Q112,170 100,164 Z" fill="#2E2830" stroke={OUT} strokeWidth={3} />
            {talking ? <ellipse cx={120} cy={178} rx={10} ry={2 + mo * 8} fill={MOUTH} stroke={OUT} strokeWidth={3.5} /> : mood === 'happy' ? <path d="M108,174 Q120,186 132,174" stroke={OUT} strokeWidth={4.5} fill="none" strokeLinecap="round" /> : <path d="M110,178 L130,178" stroke={OUT} strokeWidth={4.5} strokeLinecap="round" />}
            {eyes()}
            <path d={brows} stroke={OUT} strokeWidth={8} fill="none" strokeLinecap="round" />
            <path d="M120,138 Q110,156 124,156" stroke={OUT} strokeWidth={4} fill="none" strokeLinecap="round" />
            {/* beret */}
            <path d="M76,108 Q64,70 112,62 Q174,56 170,96 Q160,110 124,108 Q96,108 76,108 Z" fill={PW.beret} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M78,106 Q120,98 164,104" stroke="#5E1226" strokeWidth={6} fill="none" />
            <circle cx={96} cy={88} r={10} fill="#F2C14E" stroke={OUT} strokeWidth={3.5} />
            {mood === 'puzzled' ? (
              <text x={176} y={70} fontFamily={HEAD} fontWeight={700} fontSize={54} fill="#FFD84A" stroke={OUT} strokeWidth={6} paintOrder="stroke" transform={`rotate(${Math.sin(frame / 6) * 8} 190 50)`}>
                ?
              </text>
            ) : null}
            {/* register book */}
            {p.book ? (
              <g transform={`rotate(-8 100 300)`}>
                {p.write ? (
                  <g>
                    <path d="M48,262 L100,270 L100,336 L48,326 Z" fill="#fff" stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
                    <path d="M100,270 L152,262 L152,326 L100,336 Z" fill="#fff" stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
                    {[282, 296, 310].map((yy) => (
                      <path key={yy} d={`M56,${yy} L94,${yy + 5} M106,${yy + 5} L144,${yy}`} stroke="#8FA3C9" strokeWidth={3} />
                    ))}
                  </g>
                ) : (
                  <g>
                    <rect x={46} y={258} width={74} height={92} rx={6} fill="#2F7D5B" stroke={OUT} strokeWidth={4.5} />
                    <rect x={56} y={286} width={54} height={18} rx={3} fill="#F2EFE6" stroke={OUT} strokeWidth={2.5} />
                  </g>
                )}
              </g>
            ) : null}
            {arm(SL, EL, HL, 'al')}
            {arm(SR, ER, HR, 'ar')}
            {p.write ? <path d={`M${HR.x},${HR.y} L${HR.x - 16},${HR.y + 18}`} stroke="#E8323C" strokeWidth={6} strokeLinecap="round" /> : null}
            {/* baton */}
            {p.write ? null : (
              <g transform={`translate(${HR.x} ${HR.y}) rotate(${batAng})`}>
                <rect x={-8} y={-20} width={16} height={130} rx={8} fill="#5A3A22" stroke={OUT} strokeWidth={4} />
                <rect x={-8} y={70} width={16} height={12} fill="#F2C14E" stroke={OUT} strokeWidth={3} />
              </g>
            )}
            <circle cx={HR.x} cy={HR.y} r={14} fill={PW.skin} stroke={OUT} strokeWidth={4.5} />
          </g>
        );
      }}
    </Rig>
  );
};

// ================================================================== Shady attacker
export const Shady: React.FC<{x: number; y: number; s?: number; enter?: number; until?: number; lunge?: number; mirror?: boolean; opacity?: number; sad?: boolean}> = ({x, y, s = 1, enter, until, lunge = 0, mirror, opacity, sad}) => (
  <Rig x={x} y={y} s={s} enter={enter} until={until} mirror={mirror} opacity={opacity} seed={7.7} shake={sad ? 0.5 : 0}>
    {(frame) => (
      <g transform={`rotate(${lunge * 10} 120 588)`}>
        <Limb d="M106,380 L100,566" color="#2E2A3A" w={26} />
        <Limb d="M134,380 L142,566" color="#2E2A3A" w={26} />
        <ellipse cx={96} cy={574} rx={24} ry={10} fill="#5E5873" stroke={OUT} strokeWidth={4} />
        <ellipse cx={146} cy={574} rx={24} ry={10} fill="#5E5873" stroke={OUT} strokeWidth={4} />
        <path d="M74,226 Q76,196 120,192 Q164,196 166,226 L170,392 Q120,404 70,392 Z" fill="#4A4458" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M92,330 L148,330 L144,360 L96,360 Z" fill="#3A3448" stroke={OUT} strokeWidth={3.5} />
        {/* hood + face */}
        <path d="M66,170 Q62,70 120,66 Q178,70 174,170 Q170,206 120,210 Q70,206 66,170 Z" fill="#4A4458" stroke={OUT} strokeWidth={SW} />
        <ellipse cx={120} cy={152} rx={40} ry={44} fill="#8C6A55" stroke={OUT} strokeWidth={4.5} />
        <path d="M84,138 L156,138 L152,156 Q138,162 124,152 L116,152 Q102,162 88,156 Z" fill="#1A1622" stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" />
        <path d="M92,144 L104,144" stroke="#fff" strokeWidth={3} opacity={0.6} />
        <path d={sad ? 'M106,182 Q120,172 134,182' : 'M104,176 Q122,188 136,172'} stroke={OUT} strokeWidth={4.5} fill="none" strokeLinecap="round" />
        <Limb d={`M84,228 Q60,300 ${70 + lunge * 20},${360 - lunge * 40}`} color="#4A4458" w={26} />
        <Limb d={`M156,228 Q${190 + lunge * 30},${270 - lunge * 20} ${200 + lunge * 50},${300 - lunge * 70}`} color="#4A4458" w={26} />
        <circle cx={200 + lunge * 50} cy={300 - lunge * 70} r={16} fill="#8C6A55" stroke={OUT} strokeWidth={4.5} />
        {sad ? null : <path d={`M${200 + lunge * 50},${300 - lunge * 70} l14,-14`} stroke={OUT} strokeWidth={3} opacity={0.4 + 0.3 * Math.sin(frame)} />}
      </g>
    )}
  </Rig>
);

// ================================================================== Scooter
/** Side-view delivery scooter facing right. (x, y) = centre bottom (ground). */
export const Scooter: React.FC<{x: number; y: number; s?: number; enter?: number; until?: number; ride?: boolean; color?: string}> = ({x, y, s = 1, enter, until, ride, color = '#4FB6F0'}) => {
  const frame = useCurrentFrame();
  const [ex, ey] = enter !== undefined ? squash(frame, enter, until) : until !== undefined ? squash(frame, -100, until) : [1, 1];
  if (ex <= 0.01) return null;
  const vib = ride ? Math.sin(frame * 2.1) * 2 : 0;
  const spin = ride ? frame * 14 : 0;
  const wheel = (cx: number) => (
    <g transform={`translate(${cx} -42) rotate(${spin})`}>
      <circle r={42} fill="#2B2233" stroke={OUT} strokeWidth={4} />
      <circle r={20} fill="#C9C3D3" stroke={OUT} strokeWidth={4} />
      <path d="M-16,0 L16,0 M0,-16 L0,16" stroke={OUT} strokeWidth={4} />
    </g>
  );
  return (
    <div style={{position: 'absolute', left: x - 200 * s, top: y - 280 * s, width: 400 * s, height: 290 * s}}>
      <svg width={400 * s} height={290 * s} viewBox="-200 -280 400 290" style={{overflow: 'visible'}}>
        <ellipse cx={0} cy={2} rx={180 * ex} ry={12} fill="rgba(43,34,51,0.25)" />
        <g transform={`scale(${ex} ${ey}) translate(0 ${vib})`}>
          {wheel(-118)}
          {wheel(122)}
          {/* rear body */}
          <path d="M-178,-70 Q-186,-150 -110,-156 L-20,-156 Q0,-150 -6,-110 L-6,-76 L60,-76 L60,-60 L-170,-56 Z" fill={color} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
          <path d="M-160,-120 Q-140,-140 -100,-140" stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.5} />
          {/* seat */}
          <rect x={-170} y={-182} width={150} height={30} rx={14} fill="#3A3346" stroke={OUT} strokeWidth={5} />
          {/* leg shield + stem */}
          <path d="M60,-60 L60,-90 Q90,-160 110,-214 L140,-214 Q132,-150 150,-90 Q160,-60 160,-60 Z" fill={color} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
          <path d="M126,-214 L118,-250" stroke={OUT} strokeWidth={10} strokeLinecap="round" />
          <path d="M96,-252 L150,-248" stroke={OUT} strokeWidth={12} strokeLinecap="round" />
          <circle cx={150} cy={-170} r={16} fill="#FFF6B0" stroke={OUT} strokeWidth={4.5} />
          {ride ? <path d={`M170,-176 L${220 + Math.sin(frame) * 4},-196 L${220 + Math.sin(frame) * 4},-146 Z`} fill="#FFF6B0" opacity={0.35} /> : null}
          {/* footboard */}
          <rect x={-10} y={-80} width={80} height={14} rx={5} fill="#3A3346" stroke={OUT} strokeWidth={4} />
          {/* exhaust puffs */}
          {ride
            ? [0, 1, 2].map((i) => {
                const t = ((frame + i * 9) % 27) / 27;
                return <circle key={i} cx={-196 - t * 70} cy={-60 - t * 16} r={8 + t * 16} fill="#E6E1EE" stroke={OUT} strokeWidth={3} opacity={1 - t} />;
              })
            : null}
        </g>
      </svg>
    </div>
  );
};

// ================================================================== World: society from the road
export type SocietyProps = {
  /** 0 closed .. 1 fully slid open. */
  gate?: number;
  /** Sign on the gate arch: society name or the NACL label. */
  nacl?: boolean;
  /** Flat 302 window glows. */
  hiWin?: number;
  /** Dashed "subnet" boundary around the society (0..1). */
  subnet?: number;
  /** Red alarm tint (attack). */
  alarm?: number;
  /** Gate pulse (check flash). */
  flash?: number;
};

const SKY = 'linear-gradient(180deg, #FFDDAE 0%, #FFC3A0 45%, #F79A9A 100%)';

export const Society: React.FC<SocietyProps> = ({gate = 0, nacl, hiWin = 0, subnet = 0, alarm = 0, flash = 0}) => {
  const frame = useCurrentFrame();
  const TX = 300;
  const TW = 480;
  const winCols = 4;
  const winRows = 8;
  const gateOff = gate * 330;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{backgroundImage: SKY}} />
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {/* sun + clouds */}
        <circle cx={860} cy={420} r={90} fill="#FFE98A" stroke={OUT} strokeWidth={SW} />
        {[0, 1, 2].map((i) => {
          const cx = ((rnd(i) * 1300 + frame * (0.4 + i * 0.2)) % 1400) - 160;
          const cy = 330 + i * 150;
          return (
            <g key={i} transform={`translate(${cx} ${cy})`}>
              <path d="M-70,20 Q-80,-10 -40,-14 Q-30,-46 10,-36 Q40,-56 60,-20 Q96,-16 84,20 Z" fill="#FFF6EC" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            </g>
          );
        })}
        {/* hills (Sahyadri) */}
        <path d="M0,1060 L120,940 L210,1000 L330,880 L460,990 L560,930 L700,1010 L820,900 L950,990 L1080,930 L1080,1240 L0,1240 Z" fill="#B98AA8" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
        <path d="M0,1120 L160,1040 L300,1090 L480,1030 L640,1100 L820,1040 L1080,1100 L1080,1240 L0,1240 Z" fill="#9A7CB0" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
        {/* apartment tower */}
        <rect x={TX + 140} y={330} width={70} height={50} fill="#5FB3E8" stroke={OUT} strokeWidth={5} />
        <rect x={TX} y={380} width={TW} height={860} fill="#F8E6C6" stroke={OUT} strokeWidth={SW} />
        <rect x={TX - 14} y={368} width={TW + 28} height={24} rx={6} fill="#E2B98A" stroke={OUT} strokeWidth={5} />
        {Array.from({length: winRows}).map((_, r) =>
          Array.from({length: winCols}).map((__, c) => {
            const wx = TX + 36 + c * 112;
            const wy = 420 + r * 100;
            const isHi = r === 5 && c === 2;
            const lit = (Math.floor(frame / 40) + r * 3 + c * 5) % 7 < 3;
            return (
              <g key={`${r}-${c}`}>
                <rect x={wx} y={wy} width={76} height={60} rx={6} fill={isHi && hiWin > 0 ? `rgba(255,216,74,${0.5 + 0.5 * hiWin})` : lit ? '#FFE9A8' : '#7FA7C9'} stroke={OUT} strokeWidth={4} />
                <rect x={wx - 6} y={wy + 58} width={88} height={10} rx={3} fill="#C98F5E" stroke={OUT} strokeWidth={3} />
                {isHi && hiWin > 0 ? <rect x={wx - 8} y={wy - 8} width={92} height={76} rx={10} fill="none" stroke="#FFD84A" strokeWidth={8 * hiWin} /> : null}
              </g>
            );
          }),
        )}
        {/* gulmohar trees */}
        {[
          [110, 1250, 1],
          [980, 1260, 0.9],
        ].map(([tx, ty, k], i) => (
          <g key={i} transform={`translate(${tx} ${ty}) scale(${k}) rotate(${Math.sin(frame / 20 + i) * 1.5})`}>
            <rect x={-16} y={-200} width={32} height={210} rx={10} fill="#8B5A3C" stroke={OUT} strokeWidth={5} />
            <path d="M-130,-200 Q-150,-290 -60,-300 Q-40,-370 40,-340 Q130,-350 130,-270 Q170,-200 100,-180 Q0,-150 -90,-170 Q-140,-170 -130,-200 Z" fill="#4FA35A" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            {Array.from({length: 16}).map((_, j) => (
              <circle key={j} cx={-110 + rnd(j + i * 20) * 220} cy={-320 + rnd(j + 40 + i * 20) * 140} r={9} fill="#FF5A36" stroke={OUT} strokeWidth={2.5} />
            ))}
          </g>
        ))}
        {/* compound wall */}
        {[
          [0, 300],
          [780, 300],
        ].map(([wx, ww], i) => (
          <g key={i}>
            <rect x={wx} y={1200} width={ww} height={280} fill="#F3D9A4" stroke={OUT} strokeWidth={SW} />
            <rect x={wx - 4} y={1186} width={ww + 8} height={24} fill="#D9A867" stroke={OUT} strokeWidth={5} />
            {Array.from({length: 5}).map((_, j) => (
              <rect key={j} x={wx + 20 + j * 60} y={1240} width={34} height={200} rx={4} fill="#E9C98E" opacity={0.6} />
            ))}
          </g>
        ))}
        {/* subnet boundary */}
        {subnet > 0 ? (
          <g opacity={subnet}>
            <rect x={30} y={300} width={1020} height={1190} rx={40} fill="rgba(95,211,154,0.12)" stroke="#1E9E58" strokeWidth={10} strokeDasharray="34 22" strokeDashoffset={-frame * 2} />
          </g>
        ) : null}
        {/* gate posts + sliding gate */}
        <g>
          <rect x={300} y={1000} width={70} height={480} fill="#E2B98A" stroke={OUT} strokeWidth={SW} />
          <rect x={710} y={1000} width={70} height={480} fill="#E2B98A" stroke={OUT} strokeWidth={SW} />
          <circle cx={335} cy={990} r={22} fill="#FFE98A" stroke={OUT} strokeWidth={5} />
          <circle cx={745} cy={990} r={22} fill="#FFE98A" stroke={OUT} strokeWidth={5} />
          <g clipPath="url(#sgGateClip)">
            <g transform={`translate(${gateOff} 0)`}>
              <rect x={370} y={1180} width={340} height={290} fill="none" />
              <path d="M370,1200 L710,1200 M370,1460 L710,1460" stroke="#3A3346" strokeWidth={14} />
              {Array.from({length: 10}).map((_, j) => (
                <g key={j}>
                  <rect x={380 + j * 33} y={1170} width={14} height={300} fill="#4A4458" stroke={OUT} strokeWidth={3} />
                  <path d={`M${380 + j * 33},${1170} L${387 + j * 33},${1150} L${394 + j * 33},${1170} Z`} fill="#4A4458" stroke={OUT} strokeWidth={3} />
                </g>
              ))}
              <rect x={370} y={1300} width={340} height={14} fill="#3A3346" />
            </g>
          </g>
          <defs>
            <clipPath id="sgGateClip">
              <rect x={370} y={1100} width={340} height={380} />
            </clipPath>
          </defs>
          {flash > 0 ? <rect x={370} y={1140} width={340} height={340} fill="#FFD84A" opacity={0.35 * flash} /> : null}
        </g>
        {/* arch sign */}
        <g transform={`rotate(${Math.sin(frame / 18) * 0.6} 540 960)`}>
          <rect x={270} y={900} width={540} height={96} rx={18} fill={nacl ? '#FFD84A' : '#FFF8E7'} stroke={OUT} strokeWidth={SW} />
          <text x={540} y={964} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={nacl ? 48 : 44} fill={OUT}>
            {nacl ? 'NACL · subnet gate' : 'Sahyadri Society'}
          </text>
        </g>
        {/* guard booth */}
        <g>
          <rect x={40} y={1180} width={220} height={300} fill="#F7F1E4" stroke={OUT} strokeWidth={SW} />
          <path d="M20,1190 L150,1120 L280,1190 Z" fill="#E8323C" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
          <rect x={70} y={1220} width={160} height={90} rx={8} fill="#8FD3FF" stroke={OUT} strokeWidth={5} />
          <path d="M150,1220 L150,1310" stroke={OUT} strokeWidth={4} />
          <rect x={64} y={1340} width={172} height={110} rx={8} fill="#2E3F86" stroke={OUT} strokeWidth={4} />
          {[1364, 1392, 1420].map((yy, j) => (
            <g key={yy}>
              <rect x={76} y={yy - 10} width={26} height={16} rx={3} fill={j === 2 ? '#FF7B72' : '#7CE0A3'} />
              <rect x={110} y={yy - 6} width={110} height={7} rx={3} fill="#C9D3F5" />
            </g>
          ))}
        </g>
        {/* road */}
        <rect x={0} y={1480} width={1080} height={440} fill="#9A95A8" stroke={OUT} strokeWidth={SW} />
        <rect x={0} y={1480} width={1080} height={30} fill="#C9C3D3" stroke={OUT} strokeWidth={4} />
        {Array.from({length: 6}).map((_, j) => (
          <rect key={j} x={((j * 220 - frame * 0) % 1320) - 40} y={1760} width={120} height={16} rx={8} fill="#F2EFE6" />
        ))}
      </svg>
      {alarm > 0 ? <AbsoluteFill style={{background: '#FF3B4A', opacity: 0.16 * alarm * (0.6 + 0.4 * Math.sin(frame / 3))}} /> : null}
    </AbsoluteFill>
  );
};

// ================================================================== World: flat corridor
export const Corridor: React.FC<{dim?: number}> = ({dim = 0}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, #FFE7C2 0%, #FCD9A8 100%)'}} />
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {/* ceiling + lamp */}
        <rect x={0} y={0} width={1080} height={250} fill="#F5D3A0" />
        <path d="M0,250 L1080,250" stroke={OUT} strokeWidth={5} />
        {[220, 860].map((lx, i) => (
          <g key={i}>
            <rect x={lx - 50} y={250} width={100} height={22} rx={8} fill="#FFF6B0" stroke={OUT} strokeWidth={4} />
            <path d={`M${lx - 50},272 L${lx - 140},560 L${lx + 140},560 L${lx + 50},272 Z`} fill="#FFF6B0" opacity={0.16 + 0.04 * Math.sin(frame / 7 + i)} />
          </g>
        ))}
        {/* wall dado tiles */}
        <rect x={0} y={1180} width={1080} height={320} fill="#E8C690" stroke={OUT} strokeWidth={4} />
        {Array.from({length: 12}).map((_, j) => (
          <path key={j} d={`M${j * 90},1180 L${j * 90},1500`} stroke="#D2AD74" strokeWidth={3} />
        ))}
        {/* floor */}
        <rect x={0} y={1500} width={1080} height={420} fill="#D9CBB8" stroke={OUT} strokeWidth={SW} />
        {Array.from({length: 8}).map((_, j) => (
          <path key={j} d={`M${540 + (j - 3.5) * 150},1500 L${540 + (j - 3.5) * 330},1920`} stroke="#BDAE9A" strokeWidth={4} />
        ))}
        {[1580, 1700, 1850].map((yy) => (
          <path key={yy} d={`M0,${yy} L1080,${yy}`} stroke="#BDAE9A" strokeWidth={4} />
        ))}
        {/* potted plant */}
        <g transform={`translate(70 1500)`}>
          <path d="M-36,-90 L36,-90 L28,0 L-28,0 Z" fill="#D9653B" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
          {[-30, -10, 10, 30].map((a, i) => (
            <path key={i} d={`M0,-90 Q${a},-170 ${a * 1.8},-${200 + i * 10}`} stroke="#3E9A4E" strokeWidth={14} fill="none" strokeLinecap="round" transform={`rotate(${Math.sin(frame / 15 + i) * 3} 0 -90)`} />
          ))}
        </g>
      </svg>
      {dim > 0 ? <AbsoluteFill style={{background: '#1B1236', opacity: dim}} /> : null}
    </AbsoluteFill>
  );
};

/** Flat door with toran, nameplate, rangoli and a smart lock panel (Security Group). (x, y) = door top-left; door is w × h. */
export const FlatDoor: React.FC<{
  x: number;
  y: number;
  w?: number;
  h?: number;
  num: string;
  name?: string;
  /** 0..1 swings the door open. */
  open?: number;
  /** Lock LED: idle (blue), ok (green), no (red), scan (blinking). */
  lock?: 'idle' | 'ok' | 'no' | 'scan';
  /** Small "SG" tag on the lock. */
  tag?: boolean;
  enter?: number;
  until?: number;
  pulse?: number;
}> = ({x, y, w = 300, h = 640, num, name, open = 0, lock = 'idle', tag, enter, until, pulse = 0}) => {
  const frame = useCurrentFrame();
  const [ex, ey] = enter !== undefined ? squash(frame, enter, until) : until !== undefined ? squash(frame, -100, until) : [1, 1];
  if (ex <= 0.01) return null;
  const k = w / 300;
  const led = lock === 'ok' ? '#3BE07A' : lock === 'no' ? '#FF4B5C' : lock === 'scan' ? (Math.floor(frame / 4) % 2 ? '#FFD84A' : '#8FD3FF') : '#5FB3E8';
  const leaf = 1 - 0.78 * open;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `scale(${ex}, ${ey})`, transformOrigin: '50% 100%'}}>
      <svg width={w + 140 * k} height={h + 60 * k} viewBox={`0 -40 ${440} ${(h / k) + 60}`} style={{position: 'absolute', left: 0, top: -40 * k, overflow: 'visible'}} preserveAspectRatio="xMinYMin meet">
        {/* frame */}
        <rect x={-18} y={-18} width={336} height={h / k + 18} fill="#7A4626" stroke={OUT} strokeWidth={SW} />
        {/* interior glow */}
        <rect x={0} y={0} width={300} height={h / k} fill="#FFE29A" stroke={OUT} strokeWidth={4} />
        <rect x={0} y={0} width={300} height={h / k} fill="#FFB347" opacity={0.3 + 0.1 * Math.sin(frame / 6)} />
        {/* door leaf (hinged left) */}
        <g transform={`scale(${leaf} 1)`}>
          <rect x={0} y={0} width={300} height={h / k} fill="#A8612F" stroke={OUT} strokeWidth={SW} />
          <rect x={34} y={40} width={232} height={h / k / 2 - 70} rx={10} fill="#93522A" stroke={OUT} strokeWidth={4} />
          <rect x={34} y={h / k / 2 + 10} width={232} height={h / k / 2 - 70} rx={10} fill="#93522A" stroke={OUT} strokeWidth={4} />
          <circle cx={262} cy={h / k / 2} r={13} fill="#F2C14E" stroke={OUT} strokeWidth={4} />
          {/* nameplate */}
          <rect x={70} y={h / k / 2 - 54} width={160} height={70} rx={10} fill="#F2C14E" stroke={OUT} strokeWidth={4.5} />
          <text x={150} y={h / k / 2 - 26} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={32} fill={OUT}>
            {num}
          </text>
          {name ? (
            <text x={150} y={h / k / 2 + 4} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={22} fill={OUT}>
              {name}
            </text>
          ) : null}
        </g>
        {/* toran */}
        <path d="M-20,-14 Q150,30 320,-14" stroke="#3E9A4E" strokeWidth={6} fill="none" />
        {Array.from({length: 9}).map((_, i) => {
          const tx = -4 + i * 38;
          const ty = -10 + Math.sin((i / 8) * Math.PI) * 22;
          return <path key={i} d={`M${tx},${ty} q-10,22 0,40 q10,-18 0,-40 Z`} fill={i % 2 ? '#F28C28' : '#4FA35A'} stroke={OUT} strokeWidth={2.5} transform={`rotate(${Math.sin(frame / 10 + i) * 6} ${tx} ${ty})`} />;
        })}
        {/* smart lock panel on the wall */}
        <g transform={`translate(340 ${h / k / 2 - 70}) scale(${1 + 0.12 * pulse})`}>
          <rect x={0} y={0} width={74} height={128} rx={14} fill="#2B2D3F" stroke={OUT} strokeWidth={5} />
          <rect x={10} y={12} width={54} height={40} rx={6} fill={led} opacity={0.9} />
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => <circle key={`${r}${c}`} cx={20 + c * 17} cy={70 + r * 17} r={5} fill="#8C93A8" />),
          )}
          {lock === 'ok' ? <path d="M22,32 L33,42 L52,22" stroke="#fff" strokeWidth={6} fill="none" strokeLinecap="round" /> : null}
          {lock === 'no' ? <path d="M24,22 L50,44 M50,22 L24,44" stroke="#fff" strokeWidth={6} strokeLinecap="round" /> : null}
          {tag ? (
            <g>
              <rect x={-6} y={-48} width={86} height={40} rx={20} fill="#7CE0A3" stroke={OUT} strokeWidth={4} />
              <text x={37} y={-19} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={26} fill={OUT}>
                SG
              </text>
            </g>
          ) : null}
        </g>
      </svg>
      {/* rangoli */}
      <svg width={w} height={60 * k} style={{position: 'absolute', left: 0, top: h + 6 * k, overflow: 'visible'}} viewBox="0 0 300 60">
        <g transform={`translate(150 30) rotate(${frame * 0.3})`}>
          {Array.from({length: 8}).map((_, i) => (
            <ellipse key={i} cx={0} cy={-18} rx={10} ry={20} fill={['#FF5A8A', '#FFD84A', '#7CE0A3', '#8FD3FF'][i % 4]} stroke={OUT} strokeWidth={2.5} transform={`rotate(${i * 45}) scale(1 0.5)`} />
          ))}
          <circle r={9} fill="#FF7B72" stroke={OUT} strokeWidth={2.5} />
        </g>
      </svg>
    </div>
  );
};

/** Packet token: little rounded parcel with a label, centred at (x, y). */
export const Packet: React.FC<{x: number; y: number; label: string; color?: string; s?: number; rot?: number; opacity?: number}> = ({x, y, label, color = '#FFD84A', s = 1, rot = 0, opacity = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${s}) rotate(${rot}deg)`, opacity, background: color, border: `${SW}px solid ${OUT}`, borderRadius: 20, padding: '6px 18px', fontFamily: HEAD, fontWeight: 700, fontSize: 32, color: OUT, whiteSpace: 'nowrap', boxShadow: `0 6px 0 ${OUT}`}}>{label}</div>
);
