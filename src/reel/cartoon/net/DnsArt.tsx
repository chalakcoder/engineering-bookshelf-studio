import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {HEAD, MONO} from '../../../common';
import {bump, prog} from '../../kit';
import {OUT, SW, squash} from '../Toon';
import {CITY, INDIA_PATH} from '../Props';

/**
 * AWS Networking #8 (Route 53 routing policies) cast and world.
 * Cast: Zoya (pizza-chain call-centre operator = Route 53), Mr. Bhalla (hungry customer with a keypad phone).
 * World: old-school-meets-modern pizza call centre: giant plug switchboard, wall map of India with outlet pins,
 * a flipping phone book (DNS), cute pizza-shop outlets with server ovens and heartbeat monitors.
 * All absolute-frame driven.
 */

type Win = [number, number];
const inWin = (frame: number, w?: Win[]) => !!w?.some(([a, b]) => frame >= a && frame < b);
const rnd = (i: number) => {
  const v = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
};
const talkOpen = (frame: number, seed: number) => Math.max(0, Math.min(1, 0.45 + 0.55 * Math.sin(frame * 1.15 + seed) * Math.abs(Math.sin(frame * 0.37 + seed))));
const txt = (size: number, color = OUT): React.CSSProperties => ({fontFamily: HEAD, fontWeight: 700, fontSize: size, color, lineHeight: 1.12});
const mono = (size: number, color = OUT): React.CSSProperties => ({fontFamily: MONO, fontWeight: 600, fontSize: size, color, lineHeight: 1.2});

const Limb: React.FC<{d: string; color: string; w?: number}> = ({d, color, w = 26}) => (
  <>
    <path d={d} stroke={OUT} strokeWidth={w + SW * 2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d={d} stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </>
);

/** Feet at (x, y); figure ≈ 590 px tall at s = 1. */
const Rig: React.FC<{x: number; y: number; s: number; enter?: number; until?: number; opacity?: number; mirror?: boolean; seed: number; shake?: number; hop?: number; children: (frame: number) => React.ReactNode}> = ({x, y, s, enter, until, opacity = 1, mirror, seed, shake = 0, hop = 0, children}) => {
  const frame = useCurrentFrame();
  const [ex, ey] = enter !== undefined ? squash(frame, enter, until) : until !== undefined ? squash(frame, -100, until) : [1, 1];
  if (ex <= 0.001) return null;
  const breathe = 1 + 0.014 * Math.sin(frame / 11 + seed);
  const bob = Math.sin(frame / 9 + seed * 1.7) * 3 - Math.abs(Math.sin(frame / 4)) * hop;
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

type P = {x: number; y: number};

/** Tiny pizza slice (tip at the bottom), centred at (x, y). */
export const SliceG: React.FC<{x: number; y: number; s?: number; rot?: number; bite?: boolean}> = ({x, y, s = 1, rot = 0, bite}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-26,-22 Q0,-34 26,-22 L0,30 Z" fill="#FFC94A" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-28,-24 Q0,-38 28,-24 Q30,-16 24,-14 Q0,-26 -24,-14 Q-30,-16 -28,-24 Z" fill="#D9893A" stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" />
    <circle cx={-8} cy={-6} r={5.5} fill="#E8402E" stroke={OUT} strokeWidth={2} />
    <circle cx={8} cy={2} r={5} fill="#E8402E" stroke={OUT} strokeWidth={2} />
    <circle cx={-1} cy={14} r={3.5} fill="#E8402E" stroke={OUT} strokeWidth={2} />
    {bite ? <circle cx={22} cy={-20} r={10} fill="#FFF7E6" /> : null}
  </g>
);

// ------------------------------------------------------------------ Zoya (operator = Route 53)
export type ZoyaMood = 'smile' | 'focus' | 'delighted' | 'worried';
export type ZoyaProps = {
  x: number;
  y: number;
  s?: number;
  mood?: ZoyaMood;
  talk?: Win[];
  /** 0..1 right arm reaches up-right holding a plug. */
  plug?: number;
  /** Quick hands working at chest height. */
  busy?: boolean;
  /** Right arm points along this angle (deg, 0 = right, 90 = down). */
  point?: number;
  wave?: boolean;
  /** Thumbs-up with the left hand. */
  thumb?: boolean;
  sweat?: boolean;
  look?: 'left' | 'right' | 'up';
  enter?: number;
  until?: number;
  opacity?: number;
  mirror?: boolean;
  hop?: number;
};

const ZO = {skin: '#C68A62', skin2: '#AE7350', hair: '#8E1F3F', hair2: '#C0456A', polo: '#E8413C', polo2: '#B92A2A', pants: '#2D3047', shoe: '#FFFFFF', set: '#2F3442', lips: '#9C3348'};

export const Zoya: React.FC<ZoyaProps> = (p) => {
  const s = p.s ?? 1;
  const mood = p.mood ?? 'smile';
  const seed = 3.7;
  return (
    <Rig x={p.x} y={p.y} s={s} enter={p.enter} until={p.until} opacity={p.opacity} mirror={p.mirror} seed={seed} hop={p.hop}>
      {(frame) => {
        const blink = (frame + 17) % 89 < 4;
        const talking = inWin(frame, p.talk);
        const mo = talking ? talkOpen(frame, seed) : 0;
        const lx = p.look === 'left' ? -5 : p.look === 'right' ? 5 : 0;
        const ly = p.look === 'up' ? -5 : 0;
        const SL: P = {x: 68, y: 222};
        const SR: P = {x: 172, y: 222};
        let EL: P = {x: 46, y: 296};
        let HL: P = {x: 56, y: 362};
        let ER: P = {x: 194, y: 296};
        let HR: P = {x: 184, y: 362};
        if (p.busy) {
          const a = Math.sin(frame / 2.2);
          const b = Math.sin(frame / 2.6 + 1.3);
          EL = {x: 40, y: 300};
          HL = {x: 98 + a * 14, y: 296 + Math.abs(b) * 10};
          ER = {x: 200, y: 300};
          HR = {x: 146 + b * 14, y: 300 + Math.abs(a) * 10};
        }
        if (p.thumb) {
          EL = {x: 30, y: 280};
          HL = {x: 52, y: 226};
        }
        const pl = p.plug ?? 0;
        if (pl > 0) {
          ER = {x: 210 + 20 * pl, y: 296 - 110 * pl};
          HR = {x: 190 + 74 * pl, y: 362 - 250 * pl};
        }
        if (p.point !== undefined) {
          const a = (p.point * Math.PI) / 180;
          HR = {x: SR.x + Math.cos(a) * 130, y: SR.y + Math.sin(a) * 130};
          ER = {x: SR.x + Math.cos(a) * 66 + 6, y: SR.y + Math.sin(a) * 66 + 10};
        }
        if (p.wave) {
          const w = Math.sin(frame / 3.3) * 18;
          ER = {x: 218, y: 180};
          HR = {x: 226 + w, y: 90};
        }
        const mid = (A: P, B: P, t: number): P => ({x: A.x + (B.x - A.x) * t, y: A.y + (B.y - A.y) * t});
        const arm = (S: P, E: P, H: P, key: string) => (
          <g key={key}>
            <Limb d={`M${S.x},${S.y} Q${E.x},${E.y} ${H.x},${H.y}`} color={ZO.skin} w={22} />
            <Limb d={`M${S.x},${S.y} L${mid(S, E, 0.62).x},${mid(S, E, 0.62).y}`} color={ZO.polo} w={34} />
            <circle cx={H.x} cy={H.y} r={14} fill={ZO.skin} stroke={OUT} strokeWidth={5} />
          </g>
        );
        const eye = (cx: number) => {
          if (mood === 'delighted') return <path key={cx} d={`M${cx - 12},126 Q${cx},112 ${cx + 12},126`} stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />;
          if (blink) return <path key={cx} d={`M${cx - 12},122 Q${cx},128 ${cx + 12},122`} stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />;
          const ry = mood === 'focus' ? 6 : 9;
          return (
            <g key={cx}>
              <ellipse cx={cx} cy={122} rx={11} ry={ry + 2} fill="#fff" stroke={OUT} strokeWidth={4} />
              <circle cx={cx + lx} cy={123 + ly} r={6.5} fill="#3B1D14" />
              <circle cx={cx + lx + 2.5} cy={120 + ly} r={2.2} fill="#fff" />
              <path d={`M${cx - 13},${116 - ry * 0.3} Q${cx},${108 - ry * 0.3} ${cx + 14},${114 - ry * 0.3} L${cx + 19},${109 - ry * 0.3}`} stroke={OUT} strokeWidth={4.5} fill="none" strokeLinecap="round" />
            </g>
          );
        };
        const brows = () => {
          if (mood === 'worried') return <path d="M84,98 Q96,90 110,96 M130,96 Q144,90 156,98" stroke={ZO.hair} strokeWidth={6} fill="none" strokeLinecap="round" />;
          if (mood === 'focus') return <path d="M84,100 Q98,94 110,100 M130,92 Q144,84 158,92" stroke={ZO.hair} strokeWidth={6} fill="none" strokeLinecap="round" />;
          return <path d="M84,98 Q96,88 110,94 M130,94 Q144,88 158,96" stroke={ZO.hair} strokeWidth={6} fill="none" strokeLinecap="round" />;
        };
        const mouth = () => {
          if (talking) return <ellipse cx={120} cy={160} rx={10 + mo * 2} ry={3 + mo * 9} fill="#6E1C2C" stroke={ZO.lips} strokeWidth={4} />;
          if (mood === 'delighted')
            return (
              <g>
                <path d="M100,150 Q120,178 140,150 Z" fill="#6E1C2C" stroke={ZO.lips} strokeWidth={4.5} strokeLinejoin="round" />
                <path d="M105,152 L135,152 L133,158 L107,158 Z" fill="#fff" />
              </g>
            );
          if (mood === 'worried') return <path d="M106,162 Q120,152 134,162" stroke={ZO.lips} strokeWidth={6} fill="none" strokeLinecap="round" />;
          if (mood === 'focus') return <path d="M108,158 Q122,164 134,154" stroke={ZO.lips} strokeWidth={6} fill="none" strokeLinecap="round" />;
          return <path d="M104,152 Q120,168 136,152" stroke={ZO.lips} strokeWidth={6} fill="none" strokeLinecap="round" />;
        };
        const sway = Math.sin(frame / 8 + seed) * 3;
        return (
          <g>
            {/* legs + sneakers */}
            <Limb d="M100,352 L96,560" color={ZO.pants} w={32} />
            <Limb d="M140,352 L144,560" color={ZO.pants} w={32} />
            <path d="M70,574 Q70,548 98,548 Q118,548 118,574 Z" fill={ZO.shoe} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
            <path d="M122,574 Q122,548 142,548 Q170,548 170,574 Z" fill={ZO.shoe} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
            <path d="M72,568 L116,568 M124,568 L168,568" stroke={ZO.polo} strokeWidth={6} />
            {/* hair back: asymmetric bob (long on the left, short on the right) */}
            <g transform={`rotate(${sway * 0.4} 120 80)`}>
              <path d="M58,196 Q34,70 122,50 Q200,56 186,146 Q184,166 168,160 L84,168 Q80,204 58,196 Z" fill={ZO.hair} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            </g>
            {/* neck */}
            <rect x={108} y={164} width={24} height={36} fill={ZO.skin2} stroke={OUT} strokeWidth={5} />
            {/* polo */}
            <path d="M62,210 Q120,192 178,210 L184,356 Q120,368 56,356 Z" fill={ZO.polo} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M58,340 Q120,352 182,340 L184,356 Q120,368 56,356 Z" fill={ZO.polo2} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            <path d="M120,206 L120,262" stroke={ZO.polo2} strokeWidth={5} />
            <circle cx={120} cy={232} r={4} fill="#fff" stroke={OUT} strokeWidth={2} />
            <circle cx={120} cy={252} r={4} fill="#fff" stroke={OUT} strokeWidth={2} />
            {/* collar flaps */}
            <path d="M94,198 L120,208 L104,236 Z" fill={ZO.polo2} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
            <path d="M146,198 L120,208 L136,236 Z" fill={ZO.polo2} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
            {/* pizza-slice badge */}
            <circle cx={152} cy={272} r={20} fill="#FFF4DA" stroke={OUT} strokeWidth={4} />
            <SliceG x={152} y={273} s={0.5} />
            {/* left arm */}
            {arm(SL, EL, HL, 'l')}
            {p.thumb ? <Limb d={`M${HL.x},${HL.y - 4} L${HL.x + 2},${HL.y - 24}`} color={ZO.skin} w={9} /> : null}
            {/* face: soft heart shape */}
            <path d="M72,112 Q72,60 120,60 Q168,60 168,112 Q168,162 120,180 Q72,162 72,112 Z" fill={ZO.skin} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <ellipse cx={168} cy={126} rx={8} ry={12} fill={ZO.skin} stroke={OUT} strokeWidth={4.5} />
            {/* fringe sweeping left + long left lock */}
            <path d="M70,134 Q60,56 126,52 Q180,54 174,104 Q154,78 124,82 Q98,90 86,118 Q80,130 70,134 Z" fill={ZO.hair} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            <path d="M70,104 Q58,164 74,204 Q88,200 88,170 Q84,140 86,112 Z" fill={ZO.hair} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            <path d="M96,68 Q126,58 158,72 M84,86 Q100,76 118,76" stroke={ZO.hair2} strokeWidth={5} fill="none" strokeLinecap="round" />
            {/* headset: band, right ear cup, mic boom */}
            <path d="M70,104 Q120,6 176,104" stroke={OUT} strokeWidth={14} fill="none" strokeLinecap="round" />
            <path d="M70,104 Q120,6 176,104" stroke={ZO.set} strokeWidth={7} fill="none" strokeLinecap="round" />
            <rect x={164} y={100} width={24} height={40} rx={10} fill={ZO.set} stroke={OUT} strokeWidth={4.5} />
            <rect x={170} y={108} width={12} height={24} rx={5} fill={ZO.polo} />
            <path d="M172,138 Q170,170 140,170" stroke={OUT} strokeWidth={9} fill="none" strokeLinecap="round" />
            <path d="M172,138 Q170,170 140,170" stroke={ZO.set} strokeWidth={4} fill="none" strokeLinecap="round" />
            <ellipse cx={136} cy={170} rx={9} ry={7} fill={ZO.polo} stroke={OUT} strokeWidth={3.5} />
            {brows()}
            {eye(98)}
            {eye(142)}
            <path d="M118,132 Q114,144 122,146" stroke={OUT} strokeWidth={3.5} fill="none" strokeLinecap="round" />
            <ellipse cx={84} cy={146} rx={9} ry={5} fill="#E35A6E" opacity={0.4} />
            <ellipse cx={156} cy={146} rx={9} ry={5} fill="#E35A6E" opacity={0.4} />
            {mouth()}
            {p.sweat ? <path d={`M176,${78 + ((frame * 1.5) % 30)} q8,14 0,20 q-8,-6 0,-20 Z`} fill="#8FD3FF" stroke={OUT} strokeWidth={3} /> : null}
            {/* right arm (with plug when reaching) */}
            {arm(SR, ER, HR, 'r')}
            {pl > 0.05 ? (
              <g transform={`translate(${HR.x} ${HR.y}) rotate(-35)`}>
                <rect x={-7} y={-40} width={14} height={30} rx={4} fill="#F2C14E" stroke={OUT} strokeWidth={3.5} />
                <rect x={-3} y={-56} width={6} height={18} rx={2} fill="#C9CCD6" stroke={OUT} strokeWidth={2.5} />
              </g>
            ) : null}
            {pl > 0.05 ? <path d={`M${HR.x},${HR.y + 10} Q${HR.x + 30},${HR.y + 200} ${HR.x - 60},${HR.y + 320}`} stroke="#E8413C" strokeWidth={8} fill="none" strokeLinecap="round" /> : null}
            {p.point !== undefined ? <Limb d={`M${HR.x},${HR.y} L${HR.x + Math.cos((p.point * Math.PI) / 180) * 22},${HR.y + Math.sin((p.point * Math.PI) / 180) * 22}`} color={ZO.skin} w={9} /> : null}
          </g>
        );
      }}
    </Rig>
  );
};

// ------------------------------------------------------------------ Mr. Bhalla (hungry customer)
export type BhallaMood = 'happy' | 'hungry' | 'wow' | 'eating' | 'puzzled';
export type BhallaProps = {
  x: number;
  y: number;
  s?: number;
  mood?: BhallaMood;
  talk?: Win[];
  /** Keypad phone: held to the ear, or in front while dialling. */
  phone?: 'ear' | 'dial';
  /** Holding a pizza slice in the right hand. */
  slice?: boolean;
  wave?: boolean;
  /** Pat the belly. */
  pat?: boolean;
  look?: 'left' | 'right' | 'up';
  enter?: number;
  until?: number;
  opacity?: number;
  mirror?: boolean;
  hop?: number;
};

const BH = {skin: '#E9BE95', skin2: '#D3A47A', kurta: '#F6EED6', kurta2: '#E3D6B2', card: '#B8743A', card2: '#94592A', cap: '#7A6A58', cap2: '#5E5042', white: '#FBFBF7', shoe: '#7A3B22', phone: '#6E7487'};

const KeypadPhone: React.FC<{x: number; y: number; rot?: number; lit?: boolean}> = ({x, y, rot = 0, lit}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={14} y={-62} width={6} height={22} rx={3} fill={OUT} />
    <rect x={-20} y={-44} width={42} height={86} rx={9} fill={BH.phone} stroke={OUT} strokeWidth={4.5} />
    <rect x={-13} y={-36} width={28} height={22} rx={3} fill={lit ? '#B8F5A0' : '#8FB39A'} stroke={OUT} strokeWidth={2.5} />
    {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={-13 + c * 10} y={-6 + r * 11} width={7} height={7} rx={2} fill="#E9ECF5" />))}
  </g>
);

export const Bhalla: React.FC<BhallaProps> = (p) => {
  const s = p.s ?? 1;
  const mood = p.mood ?? 'happy';
  const seed = 8.2;
  return (
    <Rig x={p.x} y={p.y} s={s} enter={p.enter} until={p.until} opacity={p.opacity} mirror={p.mirror} seed={seed} hop={p.hop}>
      {(frame) => {
        const blink = (frame + 41) % 97 < 4;
        const talking = inWin(frame, p.talk);
        const mo = talking ? talkOpen(frame, seed) : 0;
        const lx = p.look === 'left' ? -4 : p.look === 'right' ? 4 : 0;
        const ly = p.look === 'up' ? -4 : 0;
        const chew = mood === 'eating' ? Math.abs(Math.sin(frame / 2.5)) : 0;
        const SL: P = {x: 46, y: 232};
        const SR: P = {x: 194, y: 232};
        let EL: P = {x: 20, y: 310};
        let HL: P = {x: 34, y: 378};
        let ER: P = {x: 220, y: 310};
        let HR: P = {x: 206, y: 378};
        if (p.phone === 'ear') {
          EL = {x: 6, y: 210};
          HL = {x: 52, y: 138};
        }
        if (p.phone === 'dial') {
          EL = {x: 30, y: 320};
          HL = {x: 100, y: 290};
          const tap = Math.abs(Math.sin(frame / 2.4));
          ER = {x: 210, y: 320};
          HR = {x: 130, y: 270 + tap * 14};
        }
        if (p.pat) {
          ER = {x: 230, y: 300};
          HR = {x: 170, y: 340 + Math.sin(frame / 3) * 10};
        }
        if (p.slice) {
          ER = {x: 226, y: 290};
          HR = {x: 176, y: 214 - (mood === 'eating' ? 20 * chew : 0)};
        }
        if (p.wave) {
          const w = Math.sin(frame / 3.4) * 18;
          ER = {x: 236, y: 190};
          HR = {x: 240 + w, y: 100};
        }
        const eye = (cx: number) => {
          if (mood === 'happy' || mood === 'eating') return <path key={cx} d={`M${cx - 11},128 Q${cx},116 ${cx + 11},128`} stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />;
          if (blink) return <path key={cx} d={`M${cx - 10},124 Q${cx},129 ${cx + 10},124`} stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />;
          const r = mood === 'wow' ? 12 : 9;
          return (
            <g key={cx}>
              <circle cx={cx} cy={124} r={r} fill="#fff" stroke={OUT} strokeWidth={4} />
              <circle cx={cx + lx} cy={125 + ly} r={mood === 'wow' ? 5 : 5.5} fill={OUT} />
              <circle cx={cx + lx + 2} cy={122 + ly} r={1.8} fill="#fff" />
            </g>
          );
        };
        const brows = () => {
          const u = mood === 'wow' ? -10 : mood === 'hungry' ? -4 : 0;
          if (mood === 'puzzled') return <path d="M78,100 Q94,108 110,102 M130,96 Q146,86 162,94" stroke={BH.white} strokeWidth={11} fill="none" strokeLinecap="round" />;
          return <path d={`M78,${102 + u} Q94,${92 + u} 110,${100 + u} M130,${100 + u} Q146,${92 + u} 162,${102 + u}`} stroke={BH.white} strokeWidth={11} fill="none" strokeLinecap="round" />;
        };
        const mouth = () => {
          if (talking) return <ellipse cx={120} cy={170} rx={12 + mo * 2} ry={3 + mo * 9} fill="#6E1C2C" stroke={OUT} strokeWidth={4} />;
          if (mood === 'wow') return <ellipse cx={120} cy={172} rx={12} ry={13} fill="#6E1C2C" stroke={OUT} strokeWidth={4.5} />;
          if (mood === 'eating') return <ellipse cx={120} cy={170} rx={14 - chew * 4} ry={4 + chew * 5} fill="#6E1C2C" stroke={OUT} strokeWidth={4} />;
          if (mood === 'hungry')
            return (
              <g>
                <path d="M104,164 Q120,182 136,164 Z" fill="#6E1C2C" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
                <ellipse cx={130 + Math.sin(frame / 4) * 4} cy={176} rx={8} ry={7} fill="#FF7B9C" stroke={OUT} strokeWidth={3} />
              </g>
            );
          if (mood === 'puzzled') return <path d="M108,172 Q116,166 124,172 Q132,178 138,170" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />;
          return <path d="M102,164 Q120,186 138,164 Z" fill="#6E1C2C" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />;
        };
        const hand = (H: P, key: string) => <circle key={key} cx={H.x} cy={H.y} r={16} fill={BH.skin} stroke={OUT} strokeWidth={5} />;
        const mw = Math.sin(frame / 6) * 2;
        return (
          <g>
            {/* legs: churidar + juttis */}
            <Limb d="M98,470 L96,560" color={BH.kurta} w={26} />
            <Limb d="M142,470 L144,560" color={BH.kurta} w={26} />
            <path d="M64,576 Q60,556 82,552 L108,552 Q114,566 108,576 Z" fill={BH.shoe} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
            <path d="M132,576 Q126,566 132,552 L158,552 Q180,556 176,576 Z" fill={BH.shoe} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
            <path d="M64,576 Q54,566 58,556" stroke={OUT} strokeWidth={4} fill="none" strokeLinecap="round" />
            <path d="M176,576 Q186,566 182,556" stroke={OUT} strokeWidth={4} fill="none" strokeLinecap="round" />
            {/* round kurta body */}
            <path d="M120,206 Q232,214 226,340 Q222,450 196,486 Q120,500 44,486 Q18,450 14,340 Q8,214 120,206 Z" fill={BH.kurta} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M120,218 L120,300" stroke={BH.kurta2} strokeWidth={5} />
            {[236, 258, 280].map((yy) => (
              <circle key={yy} cx={120} cy={yy} r={3.5} fill="#D9A43A" stroke={OUT} strokeWidth={2} />
            ))}
            {/* open cardigan panels */}
            <path d="M120,208 Q40,212 22,290 Q12,380 34,454 L84,460 Q92,360 100,226 Z" fill={BH.card} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M120,208 Q200,212 218,290 Q228,380 206,454 L156,460 Q148,360 140,226 Z" fill={BH.card} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M34,440 L84,446 M206,440 L156,446" stroke={BH.card2} strokeWidth={8} />
            {[290, 340, 390].map((yy) => (
              <circle key={yy} cx={92} cy={yy} r={5.5} fill="#5E3A1E" stroke={OUT} strokeWidth={2} />
            ))}
            <rect x={160} y={370} width={36} height={30} rx={5} fill={BH.card2} stroke={OUT} strokeWidth={3.5} />
            <path d="M170,368 L170,352 M178,368 L182,350" stroke="#E8413C" strokeWidth={4} strokeLinecap="round" />
            {/* left arm */}
            {p.phone === 'ear' ? null : (
              <g>
                <Limb d={`M${SL.x},${SL.y} Q${EL.x},${EL.y} ${HL.x},${HL.y}`} color={BH.card} w={34} />
                {p.phone === 'dial' ? <KeypadPhone x={HL.x + 4} y={HL.y - 10} rot={-8} lit /> : null}
                {hand(HL, 'hl')}
              </g>
            )}
            {/* neck + head */}
            <rect x={102} y={178} width={36} height={34} fill={BH.skin2} stroke={OUT} strokeWidth={5} />
            <ellipse cx={56} cy={132} rx={10} ry={15} fill={BH.skin} stroke={OUT} strokeWidth={4.5} />
            <ellipse cx={184} cy={132} rx={10} ry={15} fill={BH.skin} stroke={OUT} strokeWidth={4.5} />
            <ellipse cx={120} cy={128} rx={64} ry={62} fill={BH.skin} stroke={OUT} strokeWidth={SW} />
            <path d="M92,186 Q120,198 148,186" stroke={BH.skin2} strokeWidth={5} fill="none" strokeLinecap="round" />
            {/* white side hair */}
            <path d="M58,104 Q52,124 62,146 Q70,128 70,108 Z" fill={BH.white} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            <path d="M182,104 Q188,124 178,146 Q170,128 170,108 Z" fill={BH.white} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            {/* flat cap */}
            <path d="M52,104 Q52,46 120,40 Q194,42 194,98 Q194,106 186,108 L58,110 Q50,110 52,104 Z" fill={BH.cap} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            {[70, 92, 114, 136, 158, 178].map((xx) => (
              <path key={xx} d={`M${xx},50 L${xx - 4},106`} stroke={BH.cap2} strokeWidth={3} opacity={0.6} />
            ))}
            {[64, 82].map((yy) => (
              <path key={yy} d={`M56,${yy} Q120,${yy - 14} 192,${yy}`} stroke={BH.cap2} strokeWidth={3} fill="none" opacity={0.6} />
            ))}
            <path d="M120,40 Q124,34 128,40" stroke={OUT} strokeWidth={6} fill="none" />
            <path d="M58,106 Q130,98 210,112 Q214,124 198,124 Q124,114 62,120 Q52,116 58,106 Z" fill={BH.cap2} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            {brows()}
            {eye(96)}
            {eye(144)}
            {/* big round nose */}
            <ellipse cx={120} cy={142} rx={14} ry={12} fill={BH.skin2} stroke={OUT} strokeWidth={4} />
            <ellipse cx={76} cy={156} rx={13} ry={8} fill="#F06C7E" opacity={0.45} />
            <ellipse cx={164} cy={156} rx={13} ry={8} fill="#F06C7E" opacity={0.45} />
            {mouth()}
            {/* huge white moustache */}
            <g transform={`translate(120 156) rotate(${mw * 0.5}) translate(-120 -156)`}>
              <path d={`M120,154 Q100,144 80,152 Q62,160 46,${146 + mw} Q46,${172 + mw} 76,174 Q102,174 120,162 Q138,174 164,174 Q194,${172 - mw} 194,${146 - mw} Q178,160 160,152 Q140,144 120,154 Z`} fill={BH.white} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
              <path d="M84,162 Q96,166 108,162 M132,162 Q144,166 156,162" stroke="#D9D6CE" strokeWidth={3} fill="none" strokeLinecap="round" />
            </g>
            {/* phone at the ear (drawn after the head) */}
            {p.phone === 'ear' ? (
              <g>
                <KeypadPhone x={50} y={130} rot={-14} lit={Math.floor(frame / 8) % 2 === 0} />
                <Limb d={`M${SL.x},${SL.y} Q${EL.x},${EL.y} ${HL.x - 6},${HL.y + 18}`} color={BH.card} w={34} />
                {hand({x: HL.x - 4, y: HL.y + 16}, 'he')}
              </g>
            ) : null}
            {/* right arm */}
            <Limb d={`M${SR.x},${SR.y} Q${ER.x},${ER.y} ${HR.x},${HR.y}`} color={BH.card} w={34} />
            {p.slice ? <SliceG x={HR.x - 6} y={HR.y - 40} s={1.3} rot={-20} bite={mood === 'eating'} /> : null}
            {hand(HR, 'hr')}
          </g>
        );
      }}
    </Rig>
  );
};

// ------------------------------------------------------------------ World: call centre backdrop
export const FLOOR = 1310;

const Lamp: React.FC<{x: number; seed: number; len?: number}> = ({x, seed, len = 120}) => {
  const frame = useCurrentFrame();
  const a = Math.sin(frame / 26 + seed) * 4;
  return (
    <g transform={`rotate(${a} ${x} 0)`}>
      <line x1={x} y1={0} x2={x} y2={len} stroke={OUT} strokeWidth={5} />
      <path d={`M${x - 52},${len + 46} Q${x},${len - 12} ${x + 52},${len + 46} Z`} fill="#E8413C" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
      <ellipse cx={x} cy={len + 48} rx={20} ry={9} fill="#FFF3B0" stroke={OUT} strokeWidth={4} />
      <path d={`M${x - 30},${len + 50} L${x + 30},${len + 50} L${x + 150},${len + 560} L${x - 150},${len + 560} Z`} fill="#FFF6C9" opacity={0.13 + 0.03 * Math.sin(frame / 9 + seed)} />
    </g>
  );
};

/** Warm call-centre wall, red-tiled wainscot, checkered floor, swinging lamps and a neon sign. */
export const CallCentre: React.FC<{dim?: number; neon?: boolean}> = ({dim = 0, neon = true}) => {
  const frame = useCurrentFrame();
  const on = Math.floor(frame / 40) % 7 !== 3;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <linearGradient id="dns-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFF0D2" />
            <stop offset="1" stopColor="#FFD6A0" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1080} height={1920} fill="url(#dns-wall)" />
        {/* polka wallpaper */}
        {Array.from({length: 14}).map((_, r) =>
          Array.from({length: 10}).map((__, c) => <circle key={`${r}-${c}`} cx={c * 120 + (r % 2 ? 60 : 0)} cy={60 + r * 90} r={8} fill="#F7C98A" opacity={0.55} />),
        )}
        {/* wainscot */}
        <rect x={0} y={FLOOR - 120} width={1080} height={120} fill="#E8583F" />
        {Array.from({length: 18}).map((_, i) => (
          <rect key={i} x={i * 64 + 4} y={FLOOR - 112} width={56} height={48} rx={4} fill="#F07A5E" opacity={0.6} />
        ))}
        <line x1={0} y1={FLOOR - 120} x2={1080} y2={FLOOR - 120} stroke={OUT} strokeWidth={6} />
        {/* floor */}
        <rect x={0} y={FLOOR} width={1080} height={1920 - FLOOR} fill="#FFF3DE" />
        {Array.from({length: 8}).map((_, r) =>
          Array.from({length: 14}).map((__, c) => {
            const y0 = FLOOR + Math.pow(r / 8, 1.5) * 620;
            const y1 = FLOOR + Math.pow((r + 1) / 8, 1.5) * 620;
            const sp0 = 1 + r * 0.22;
            const sp1 = 1 + (r + 1) * 0.22;
            return (r + c) % 2 ? <path key={`${r}-${c}`} d={`M${540 + (c - 7) * 90 * sp0},${y0} L${540 + (c - 6) * 90 * sp0},${y0} L${540 + (c - 6) * 90 * sp1},${y1} L${540 + (c - 7) * 90 * sp1},${y1} Z`} fill="#E9564A" opacity={0.85} /> : null;
          }),
        )}
        <line x1={0} y1={FLOOR} x2={1080} y2={FLOOR} stroke={OUT} strokeWidth={6} />
        <Lamp x={170} seed={0} len={70} />
        <Lamp x={910} seed={2} len={70} />
      </svg>
      {neon ? (
        <div style={{position: 'absolute', left: 620, top: 196, transform: 'rotate(-3deg)', border: `6px solid ${OUT}`, background: '#3A2448', borderRadius: 20, padding: '4px 20px', ...txt(36, on ? '#FFE45C' : '#7C6A8A'), textShadow: on ? '0 0 14px #FFB938' : 'none', whiteSpace: 'nowrap'}}>
          🍕 OPEN 24×7
        </div>
      ) : null}
      {dim > 0 ? <AbsoluteFill style={{background: '#2B2233', opacity: dim}} /> : null}
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ Switchboard
const JACK_COLS = 6;
const JACK_ROWS = 3;
/** Giant plug switchboard; (x, y) = bottom centre; height ≈ 0.78 w. `lit` = jack index glowing. */
export const Switchboard: React.FC<{x: number; y: number; w?: number; at?: number; until?: number; lit?: number; label?: string; busy?: boolean}> = ({x, y, w = 460, at: a = -100, until, lit = -1, label = 'ROUTE 53', busy}) => {
  const frame = useCurrentFrame();
  const [sx, sy] = squash(frame, a, until);
  if (sx <= 0.01) return null;
  const h = w * 0.78;
  const k = w / 460;
  const jack = (i: number) => {
    const c = i % JACK_COLS;
    const r = Math.floor(i / JACK_COLS);
    return {x: 60 + c * 68, y: 124 + r * 76};
  };
  const cables = [
    {i: 1, c: '#E8413C'},
    {i: 8, c: '#3D7BFF'},
    {i: 15, c: '#2DB36A'},
    {i: 10, c: '#FFB938'},
  ];
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y - h, width: w, height: h, transform: `scale(${sx}, ${sy})`, transformOrigin: '50% 100%'}}>
      <svg width={w} height={h} viewBox={`0 0 460 ${460 * 0.78}`} style={{overflow: 'visible'}}>
        <rect x={6} y={30} width={448} height={330} rx={22} fill="#A0603A" stroke={OUT} strokeWidth={SW / k} />
        <rect x={26} y={84} width={408} height={232} rx={14} fill="#3A2F45" stroke={OUT} strokeWidth={4 / k} />
        {/* brass plate */}
        <rect x={130} y={8} width={200} height={56} rx={14} fill="#F2C14E" stroke={OUT} strokeWidth={SW / k} />
        <text x={230} y={47} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={32} fill={OUT}>
          {label}
        </text>
        {Array.from({length: JACK_COLS * JACK_ROWS}).map((_, i) => {
          const j = jack(i);
          const blink = busy ? Math.floor(frame / 5 + rnd(i) * 9) % 4 === 0 : (Math.floor(frame / 12) + i) % 9 === 0;
          const hot = i === lit;
          return (
            <g key={i}>
              <circle cx={j.x} cy={j.y - 30} r={8} fill={hot ? '#7CFF9B' : blink ? '#FFE45C' : '#6A5A70'} stroke={OUT} strokeWidth={2.5} />
              {hot ? <circle cx={j.x} cy={j.y} r={24 + 6 * Math.sin(frame / 3)} fill="#7CFF9B" opacity={0.35} /> : null}
              <circle cx={j.x} cy={j.y} r={14} fill="#D9A43A" stroke={OUT} strokeWidth={3} />
              <circle cx={j.x} cy={j.y} r={6} fill={OUT} />
            </g>
          );
        })}
        {/* desk ledge */}
        <rect x={-4} y={322} width={468} height={36} rx={10} fill="#C17A48" stroke={OUT} strokeWidth={SW / k} />
        {cables.map((cb, n) => {
          const j = jack(cb.i);
          const sag = 40 + 14 * Math.sin(frame / 14 + n);
          const ex = 80 + n * 100;
          return (
            <g key={n}>
              <path d={`M${j.x},${j.y} Q${(j.x + ex) / 2},${j.y + 120 + sag} ${ex},${336}`} stroke={OUT} strokeWidth={13} fill="none" strokeLinecap="round" />
              <path d={`M${j.x},${j.y} Q${(j.x + ex) / 2},${j.y + 120 + sag} ${ex},${336}`} stroke={cb.c} strokeWidth={7} fill="none" strokeLinecap="round" />
              <rect x={j.x - 7} y={j.y - 4} width={14} height={20} rx={3} fill={cb.c} stroke={OUT} strokeWidth={3} />
            </g>
          );
        })}
      </svg>
    </div>
  );
};

// ------------------------------------------------------------------ Wall map of India with outlet pins
export const PIN_CITIES = ['Delhi', 'Mumbai', 'Kolkata', 'Bengaluru'] as const;
export type PinCity = (typeof PIN_CITIES)[number];
const LABEL_SIDE: Record<PinCity, [number, number, 'start' | 'end']> = {
  Delhi: [-34, -40, 'end'],
  Mumbai: [-36, 10, 'end'],
  Kolkata: [34, -26, 'start'],
  Bengaluru: [36, 30, 'start'],
};
/** Map position of a city in screen px for a WallMap at (x, y, s). */
export const pinAt = (city: PinCity, x: number, y: number, s: number): [number, number] => [x + (CITY[city][0] + 0) * s, y + CITY[city][1] * s];

/** Paper wall map in a wooden frame; (x, y) top-left of the 600×700 map box, scale s. */
export const WallMap: React.FC<{x: number; y: number; s: number; at: number; until?: number; hl?: PinCity[]; down?: PinCity[]; labels?: boolean}> = ({x, y, s, at: a, until, hl = [], down = [], labels = true}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a, until);
  if (sx <= 0.01) return null;
  return (
    <svg width={600 * s} height={700 * s} viewBox="0 0 600 700" style={{position: 'absolute', left: x, top: y, overflow: 'visible', transform: `scale(${sx}, ${sy}) rotate(${Math.sin(frame / 30) * 0.6}deg)`}}>
      <rect x={-40} y={-30} width={680} height={760} rx={26} fill="#FFF8E6" stroke="#8A5530" strokeWidth={22} />
      <rect x={-40} y={-30} width={680} height={760} rx={26} fill="none" stroke={OUT} strokeWidth={SW / s} />
      {[
        [-14, -6],
        [614, -6],
        [-14, 708],
        [614, 708],
      ].map(([px, py], i) => (
        <circle key={i} cx={px} cy={py} r={11} fill="#E8413C" stroke={OUT} strokeWidth={4} />
      ))}
      <path d={INDIA_PATH} fill="rgba(43,34,51,0.18)" transform="translate(8 12)" />
      <path d={INDIA_PATH} fill="#A8E6B8" stroke={OUT} strokeWidth={SW / s} strokeLinejoin="round" />
      {PIN_CITIES.map((c) => {
        const [cx, cy] = CITY[c];
        const isHl = hl.includes(c);
        const isDown = down.includes(c);
        const pulse = isHl ? 1 + 0.15 * Math.abs(Math.sin(frame / 4)) : 1;
        const [lx, ly, anchor] = LABEL_SIDE[c];
        return (
          <g key={c}>
            {isHl ? <circle cx={cx} cy={cy} r={38 + 10 * Math.sin(frame / 4)} fill="#FFE45C" opacity={0.5} /> : null}
            <g transform={`translate(${cx} ${cy - 4}) scale(${pulse})`}>
              <path d="M0,24 C-26,-4 -24,-40 0,-40 C24,-40 26,-4 0,24 Z" fill={isDown ? '#8A8496' : '#E8413C'} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" transform="translate(0 -6)" />
              <SliceG x={0} y={-26} s={0.38} />
            </g>
            {labels ? (
              <text x={cx + lx} y={cy + ly} textAnchor={anchor} fontFamily={HEAD} fontWeight={700} fontSize={36} fill={isDown ? '#8A8496' : OUT} stroke="#FFF8E6" strokeWidth={8} paintOrder="stroke">
                {c}
              </text>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
};

// ------------------------------------------------------------------ Phone book (DNS)
/** Big yellow phone book; (x, y) top-left; rows of name → number. A page flips every `period` frames from `flipFrom`. */
export const PhoneBook: React.FC<{x: number; y: number; w: number; at: number; until?: number; rows: [string, string][]; hl?: number; numAt?: number[]; flipFrom?: number; flips?: number}> = ({x, y, w, at: a, until, rows, hl = -1, numAt = [], flipFrom = -100, flips = 3}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a, until);
  if (sx <= 0.01) return null;
  const h = w * 0.62;
  const pageW = w / 2 - 18;
  const period = 12;
  const t = frame - flipFrom;
  const flipping = t >= 0 && t < period * flips;
  const ang = flipping ? ((t % period) / period) * 180 : 0;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `scale(${sx}, ${sy}) rotate(${Math.sin(frame / 20) * 0.8}deg)`, perspective: 1600}}>
      {/* cover */}
      <div style={{position: 'absolute', left: -14, top: -14, right: -14, bottom: -20, background: '#F2B51E', border: `${SW}px solid ${OUT}`, borderRadius: 22, boxShadow: `0 12px 0 ${OUT}`}} />
      {/* pages */}
      <div style={{position: 'absolute', left: 8, top: 6, width: pageW, height: h - 18, background: '#FFFBEA', border: `4px solid ${OUT}`, borderRadius: '14px 4px 4px 14px', padding: '16px 18px', boxSizing: 'border-box'}}>
        <div style={{...txt(40, '#C0392B')}}>📖 Phone book</div>
        {['A', 'B', 'C', 'D'].map((l, i) => (
          <div key={l} style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 10}}>
            <span style={{...txt(28, '#fff'), background: '#E8413C', borderRadius: 8, padding: '0 10px', border: `3px solid ${OUT}`}}>{l}</span>
            <div style={{flex: 1, height: 8, borderRadius: 4, background: '#E7DDBF', width: 120 - i * 14}} />
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left: w / 2 + 10, top: 6, width: pageW, height: h - 18, background: '#FFFBEA', border: `4px solid ${OUT}`, borderRadius: '4px 14px 14px 4px', padding: '14px 14px', boxSizing: 'border-box'}}>
        {rows.map(([n, ip], i) => {
          const on = i === hl;
          const showIp = numAt[i] === undefined || frame >= numAt[i];
          return (
            <div key={i} style={{background: on ? '#FFE45C' : 'transparent', border: `4px solid ${on ? OUT : 'transparent'}`, borderRadius: 12, padding: '4px 8px', marginTop: i ? 6 : 0, transform: on ? `scale(${1 + 0.05 * Math.sin(frame / 4)})` : undefined}}>
              <div style={mono(36)}>{n}</div>
              <div style={{...mono(32, '#1F6FD1'), opacity: showIp ? 1 : 0.15}}>→ {showIp ? ip : '?.?.?.?'}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: w / 2 - 6, top: 0, width: 12, height: h - 8, background: '#D99A12', borderLeft: `3px solid ${OUT}`, borderRight: `3px solid ${OUT}`}} />
      {flipping ? (
        <div style={{position: 'absolute', left: w / 2, top: 6, width: pageW, height: h - 18, background: '#FFF4CF', border: `4px solid ${OUT}`, borderRadius: '4px 14px 14px 4px', transformOrigin: '0% 50%', transform: `rotateY(${-ang}deg)`, boxShadow: '0 0 30px rgba(0,0,0,0.15)'}} />
      ) : null}
    </div>
  );
};

// ------------------------------------------------------------------ Outlet (pizza shop with a server oven)
/** Cute pizza shop; (x, y) = bottom centre. w = width; height ≈ 1.05 w. */
export const Outlet: React.FC<{x: number; y: number; w?: number; at: number; until?: number; label: string; color?: string; down?: number; busy?: number; tag?: string}> = ({x, y, w = 300, at: a, until, label, color = '#E8413C', down = 1e9, busy = 1e9, tag}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a, until);
  if (sx <= 0.01) return null;
  const isDown = frame >= down;
  const shake = isDown && frame < down + 18 ? Math.sin(frame * 2.4) * 6 : 0;
  const hot = frame >= busy && !isDown;
  const h = w * 1.05;
  const k = w / 300;
  const scallops = 6;
  const grey = isDown ? 'grayscale(0.85) brightness(0.85)' : undefined;
  const flame = 0.7 + 0.3 * Math.sin(frame / 2.5);
  return (
    <div style={{position: 'absolute', left: x - w / 2 + shake, top: y - h, width: w, height: h, transform: `scale(${sx}, ${sy})`, transformOrigin: '50% 100%'}}>
      <svg width={w} height={h} viewBox="0 0 300 315" style={{overflow: 'visible', filter: grey}}>
        {/* building */}
        <rect x={16} y={70} width={268} height={240} rx={10} fill="#FFE7C2" stroke={OUT} strokeWidth={SW / k} />
        {/* sign */}
        <rect x={40} y={4} width={220} height={58} rx={14} fill={color} stroke={OUT} strokeWidth={SW / k} />
        <text x={150} y={44} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={label.length > 9 ? 28 : 34} fill="#fff">
          {label}
        </text>
        {/* scalloped awning */}
        <rect x={6} y={66} width={288} height={34} fill="#fff" stroke={OUT} strokeWidth={4 / k} />
        {Array.from({length: scallops}).map((_, i) => {
          const sw = 288 / scallops;
          const x0 = 6 + i * sw;
          return <path key={i} d={`M${x0},100 L${x0},66 L${x0 + sw / 2},66 L${x0 + sw / 2},100 Q${x0 + sw / 4},122 ${x0},100 Z`} fill={color} stroke={OUT} strokeWidth={3.5 / k} strokeLinejoin="round" />;
        })}
        {Array.from({length: scallops}).map((_, i) => {
          const sw = 288 / scallops;
          const x0 = 6 + i * sw + sw / 2;
          return <path key={i} d={`M${x0},100 Q${x0 + sw / 4},122 ${x0 + sw / 2},100`} fill="#fff" stroke={OUT} strokeWidth={3.5 / k} />;
        })}
        {/* server oven in the window */}
        <rect x={40} y={136} width={140} height={150} rx={12} fill="#3A2F45" stroke={OUT} strokeWidth={5 / k} />
        {[0, 1, 2].map((r) => (
          <g key={r}>
            <rect x={52} y={148 + r * 30} width={116} height={22} rx={5} fill="#57496A" stroke={OUT} strokeWidth={2.5} />
            {[0, 1, 2].map((c) => (
              <circle key={c} cx={64 + c * 14} cy={159 + r * 30} r={4} fill={isDown ? '#5A5466' : (Math.floor(frame / (hot ? 3 : 8)) + r + c) % 3 ? '#7CFF9B' : '#2DB36A'} />
            ))}
          </g>
        ))}
        {/* oven mouth + flames */}
        <path d="M58,280 Q110,236 162,280 Z" fill={isDown ? '#2B2233' : '#3B1A12'} stroke={OUT} strokeWidth={4} />
        {isDown ? null : (
          <g>
            {[78, 98, 118, 138].map((fx, i) => (
              <path key={i} d={`M${fx - 8},278 Q${fx},${278 - 26 * flame * (0.7 + 0.3 * Math.sin(frame / 2 + i))} ${fx + 8},278 Z`} fill={i % 2 ? '#FFB938' : '#FF6B2C'} />
            ))}
          </g>
        )}
        {/* cute face on the oven */}
        {isDown ? (
          <path d="M84,218 L98,232 M98,218 L84,232 M124,218 L138,232 M138,218 L124,232" stroke="#FF6B6B" strokeWidth={5} strokeLinecap="round" />
        ) : (
          <g>
            <circle cx={92} cy={224} r={6} fill="#fff" />
            <circle cx={130} cy={224} r={6} fill="#fff" />
            <path d="M100,238 Q111,248 122,238" stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" />
          </g>
        )}
        {/* door */}
        <rect x={198} y={170} width={70} height={140} rx={8} fill={color} stroke={OUT} strokeWidth={5 / k} />
        <rect x={208} y={184} width={50} height={46} rx={6} fill="#BEE7FF" stroke={OUT} strokeWidth={3} />
        <circle cx={256} cy={250} r={5} fill="#F2C14E" stroke={OUT} strokeWidth={2} />
        <rect x={-4} y={300} width={308} height={14} rx={6} fill="#C17A48" stroke={OUT} strokeWidth={4 / k} />
      </svg>
      {tag ? (
        <div style={{position: 'absolute', left: '50%', top: h + 14, transform: 'translateX(-50%) rotate(-2deg)', background: '#fff', border: `5px solid ${OUT}`, borderRadius: 999, padding: '2px 16px', ...txt(30), whiteSpace: 'nowrap', boxShadow: `0 5px 0 ${OUT}`}}>{tag}</div>
      ) : null}
      {isDown ? <Smoke x={w * 0.36} y={h * 0.38} at={down} /> : null}
    </div>
  );
};

/** Grey smoke puffs rising from (x, y) inside a positioned parent. */
export const Smoke: React.FC<{x: number; y: number; at: number}> = ({x, y, at: a}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  return (
    <svg width={10} height={10} style={{position: 'absolute', left: x, top: y, overflow: 'visible'}}>
      {Array.from({length: 6}).map((_, i) => {
        const t = ((frame - a + i * 9) % 54) / 54;
        const r = 16 + t * 34;
        return <circle key={i} cx={Math.sin(t * 6 + i) * 18 + t * 20} cy={-t * 220} r={r} fill="#7E7A88" stroke={OUT} strokeWidth={3} opacity={(1 - t) * 0.85} />;
      })}
    </svg>
  );
};

// ------------------------------------------------------------------ Heartbeat monitor (health check)
/** Monitor with a scrolling ECG line; flatlines red from `down`. (x, y) top-left. */
export const Heartbeat: React.FC<{x: number; y: number; w?: number; at: number; until?: number; down?: number; label?: string}> = ({x, y, w = 260, at: a, until, down = 1e9, label}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a, until);
  if (sx <= 0.01) return null;
  const h = w * 0.5;
  const dead = frame >= down;
  const flat = prog(frame, down, 10);
  const N = 60;
  const pts = Array.from({length: N + 1}).map((_, i) => {
    const xx = 14 + (i / N) * (w - 28);
    const ph = ((i * 4 + frame * 3) % 60) / 60;
    let v = 0;
    if (ph > 0.4 && ph < 0.45) v = -0.25;
    else if (ph >= 0.45 && ph < 0.5) v = 1;
    else if (ph >= 0.5 && ph < 0.55) v = -0.55;
    else if (ph >= 0.6 && ph < 0.7) v = 0.18;
    const amp = (h * 0.32) * (1 - flat);
    return `${xx},${h * 0.58 - v * amp}`;
  });
  const beat = dead ? 1 : 1 + 0.18 * bump(frame % 20, 0, 8);
  const col = dead ? '#FF5D5D' : '#7CFF9B';
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `scale(${sx}, ${sy})`, transformOrigin: '50% 100%'}}>
      <div style={{position: 'absolute', inset: 0, background: '#21202E', border: `${SW}px solid ${OUT}`, borderRadius: 18, boxShadow: `0 8px 0 ${OUT}`, overflow: 'hidden', outline: dead && Math.floor(frame / 6) % 2 ? '6px solid #FF5D5D' : undefined}}>
        <svg width={w} height={h} style={{position: 'absolute', left: -SW, top: -SW}}>
          {[0.25, 0.5, 0.75].map((f) => (
            <line key={f} x1={0} y1={h * f} x2={w} y2={h * f} stroke="#2F3D3A" strokeWidth={2} />
          ))}
          <polyline points={pts.join(' ')} fill="none" stroke={col} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" style={{filter: `drop-shadow(0 0 6px ${col})`}} />
        </svg>
        <div style={{position: 'absolute', right: 10, top: 4, ...txt(30, col), transform: `scale(${beat})`}}>{dead ? '✗' : '♥'}</div>
        {label ? <div style={{position: 'absolute', left: 12, top: 6, ...mono(22, '#C8F5D4')}}>{label}</div> : null}
      </div>
    </div>
  );
};

// ------------------------------------------------------------------ Calls travelling (requests)
/** Little ringing-call tokens travelling from src to one of the dests, a new one every `period` frames. */
export const CallFlow: React.FC<{src: [number, number]; dests: [number, number][]; pick: (k: number) => number; start: number; end?: number; period: number; travel?: number; arc?: number; s?: number; icon?: string}> = ({src, dests, pick, start, end = 1e9, period, travel = 30, arc = 80, s = 1, icon = '📞'}) => {
  const frame = useCurrentFrame();
  if (frame < start) return null;
  const items: React.ReactNode[] = [];
  const kMax = Math.floor((Math.min(frame, end) - start) / period);
  for (let k = Math.max(0, kMax - Math.ceil(travel / period) - 1); k <= kMax; k++) {
    const t0 = start + k * period;
    const t = (frame - t0) / travel;
    if (t < 0 || t > 1) continue;
    const d = dests[pick(k) % dests.length];
    const e = 1 - (1 - t) * (1 - t);
    const xx = src[0] + (d[0] - src[0]) * e;
    const yy = src[1] + (d[1] - src[1]) * e - Math.sin(t * Math.PI) * arc;
    const sc = s * (t > 0.85 ? 1 - (t - 0.85) * 5 : Math.min(1, t * 8));
    items.push(
      <div key={k} style={{position: 'absolute', left: xx - 30, top: yy - 30, width: 60, height: 60, borderRadius: 30, background: '#FFE45C', border: `4px solid ${OUT}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, transform: `scale(${sc}) rotate(${Math.sin(frame / 2 + k) * 12}deg)`, boxShadow: `0 4px 0 ${OUT}`}}>
        {icon}
      </div>,
    );
  }
  return <AbsoluteFill>{items}</AbsoluteFill>;
};

// ------------------------------------------------------------------ Pizza pie chart (weighted split)
/** Pizza as a pie chart: `frac` of it is the "new" slice. (x, y) centre, r radius. */
export const PizzaPie: React.FC<{x: number; y: number; r: number; at: number; frac: number; until?: number}> = ({x, y, r, at: a, frac, until}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a, until);
  if (sx <= 0.01) return null;
  const f = Math.max(0.001, Math.min(0.999, frac));
  const ang = f * Math.PI * 2;
  const rr = r - 18;
  const sxp = Math.sin(0) * rr;
  const ex = Math.sin(ang) * rr;
  const ey = -Math.cos(ang) * rr;
  const large = f > 0.5 ? 1 : 0;
  const pop = 14;
  const mx = Math.sin(ang / 2) * pop;
  const my = -Math.cos(ang / 2) * pop;
  return (
    <svg width={r * 2 + 60} height={r * 2 + 60} viewBox={`${-r - 30} ${-r - 30} ${r * 2 + 60} ${r * 2 + 60}`} style={{position: 'absolute', left: x - r - 30, top: y - r - 30, overflow: 'visible', transform: `scale(${sx}, ${sy}) rotate(${Math.sin(frame / 25) * 3}deg)`}}>
      <circle r={r} fill="#D9893A" stroke={OUT} strokeWidth={SW} />
      <circle r={rr} fill="#FFC94A" stroke={OUT} strokeWidth={3} />
      {/* big part: old */}
      <path d={`M0,0 L${ex},${ey} A${rr},${rr} 0 ${1 - large} 1 ${sxp},${-rr} Z`} fill="#FFC94A" />
      {Array.from({length: 9}).map((_, i) => {
        const aa = ang + ((i + 0.5) / 9) * (Math.PI * 2 - ang);
        const d = rr * (0.45 + 0.3 * rnd(i));
        return <circle key={i} cx={Math.sin(aa) * d} cy={-Math.cos(aa) * d} r={r * 0.09} fill="#E8402E" stroke={OUT} strokeWidth={2.5} />;
      })}
      {/* new slice, popped out */}
      <g transform={`translate(${mx} ${my})`}>
        <path d={`M0,0 L${sxp},${-rr} A${rr},${rr} 0 ${large} 1 ${ex},${ey} Z`} fill="#8FE38F" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        {f > 0.06
          ? Array.from({length: Math.max(1, Math.round(f * 8))}).map((_, i, arr) => {
              const aa = ((i + 0.5) / arr.length) * ang;
              return <circle key={i} cx={Math.sin(aa) * rr * 0.62} cy={-Math.cos(aa) * rr * 0.62} r={r * 0.07} fill="#2DB36A" stroke={OUT} strokeWidth={2.5} />;
            })
          : null}
      </g>
    </svg>
  );
};

// ------------------------------------------------------------------ Flags + chips
export const Flag: React.FC<{kind: 'in' | 'us'; w?: number}> = ({kind, w = 60}) => {
  const h = w * 0.66;
  if (kind === 'in')
    return (
      <svg width={w} height={h} viewBox="0 0 60 40" style={{display: 'inline-block', verticalAlign: 'middle', overflow: 'visible'}}>
        <rect x={0} y={0} width={60} height={13.3} fill="#FF9933" />
        <rect x={0} y={13.3} width={60} height={13.4} fill="#fff" />
        <rect x={0} y={26.7} width={60} height={13.3} fill="#138808" />
        <circle cx={30} cy={20} r={5} fill="none" stroke="#1A3A9C" strokeWidth={1.8} />
        <rect x={0} y={0} width={60} height={40} rx={3} fill="none" stroke={OUT} strokeWidth={3.5} />
      </svg>
    );
  return (
    <svg width={w} height={h} viewBox="0 0 60 40" style={{display: 'inline-block', verticalAlign: 'middle', overflow: 'visible'}}>
      {Array.from({length: 7}).map((_, i) => (
        <rect key={i} x={0} y={(i * 40) / 7} width={60} height={40 / 14} fill="#D93A3A" />
      ))}
      <rect x={0} y={0} width={26} height={21} fill="#2F4A9C" />
      <rect x={0} y={0} width={60} height={40} rx={3} fill="none" stroke={OUT} strokeWidth={3.5} />
    </svg>
  );
};
