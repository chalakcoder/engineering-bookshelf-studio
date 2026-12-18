import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {HEAD, MONO} from '../../../common';
import {bump, prog} from '../../kit';
import {OUT, SW, squash} from '../Toon';

/**
 * AWS Networking #4 (ALB vs NLB) cast and world.
 * Cast: Mrs. Fernandes (enquiry-counter clerk = ALB), Tara (teen traveller), GateBot (speedy turnstile robot = NLB),
 * tiny travellers carrying tickets, sealed parcels (packets).
 * World: railway concourse (arched iron roof, big clock, platform boards, enquiry booth) and a blue-tiled metro hall.
 * All absolute-frame driven.
 */

type Win = [number, number];
const inWin = (frame: number, w?: Win[]) => !!w?.some(([a, b]) => frame >= a && frame < b);
const rnd = (i: number) => {
  const v = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
};
const talkOpen = (frame: number, seed: number) => Math.max(0, Math.min(1, 0.45 + 0.55 * Math.sin(frame * 1.15 + seed) * Math.abs(Math.sin(frame * 0.37 + seed))));

const Limb: React.FC<{d: string; color: string; w?: number}> = ({d, color, w = 26}) => (
  <>
    <path d={d} stroke={OUT} strokeWidth={w + SW * 2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d={d} stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </>
);

/** Feet at (x, y); figure ≈ 590 px tall at s = 1. */
const Rig: React.FC<{x: number; y: number; s: number; enter?: number; until?: number; opacity?: number; mirror?: boolean; seed: number; shake?: number; children: (frame: number) => React.ReactNode}> = ({x, y, s, enter, until, opacity = 1, mirror, seed, shake = 0, children}) => {
  const frame = useCurrentFrame();
  const [ex, ey] = enter !== undefined ? squash(frame, enter, until) : until !== undefined ? squash(frame, -100, until) : [1, 1];
  if (ex <= 0.001) return null;
  const breathe = 1 + 0.014 * Math.sin(frame / 11 + seed);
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

type P = {x: number; y: number};

// ------------------------------------------------------------------ Mrs. Fernandes (ALB)
export type FernMood = 'smile' | 'reading' | 'stern' | 'delighted';
export type FernProps = {
  x: number;
  y: number;
  s?: number;
  mood?: FernMood;
  talk?: Win[];
  /** Holding a ticket + magnifying glass at desk height. */
  read?: boolean;
  /** Right arm points along this angle (deg, 0 = right, 90 = down). */
  point?: number;
  /** 0..1 rubber stamp (1 = down on the desk). */
  stamp?: number;
  wave?: boolean;
  enter?: number;
  until?: number;
  opacity?: number;
  mirror?: boolean;
};

const FE = {skin: '#E9B48C', skin2: '#D39A72', hair: '#B9B6C4', hair2: '#DEDCE6', glasses: '#D3266B', blouse: '#2BA39A', blouse2: '#1F857D', skirt: '#3C3F86', shoe: '#8A2E4A', lips: '#C9304F'};

const Flower: React.FC<{x: number; y: number; r?: number; c?: string}> = ({x, y, r = 7, c = '#FF8FB8'}) => (
  <g>
    {[0, 72, 144, 216, 288].map((a) => (
      <circle key={a} cx={x + Math.cos((a * Math.PI) / 180) * r} cy={y + Math.sin((a * Math.PI) / 180) * r} r={r * 0.75} fill={c} />
    ))}
    <circle cx={x} cy={y} r={r * 0.55} fill="#FFD84A" />
  </g>
);

export const Fernandes: React.FC<FernProps> = (p) => {
  const s = p.s ?? 1;
  const mood = p.mood ?? 'smile';
  const seed = 2.3;
  return (
    <Rig x={p.x} y={p.y} s={s} enter={p.enter} until={p.until} opacity={p.opacity} mirror={p.mirror} seed={seed}>
      {(frame) => {
        const blink = (frame + 31) % 101 < 4;
        const talking = inWin(frame, p.talk);
        const mo = talking ? talkOpen(frame, seed) : 0;
        const SL: P = {x: 70, y: 216};
        const SR: P = {x: 170, y: 216};
        let EL: P = {x: 50, y: 290};
        let HL: P = {x: 58, y: 352};
        let ER: P = {x: 190, y: 290};
        let HR: P = {x: 182, y: 352};
        const read = !!p.read;
        if (read) {
          EL = {x: 44, y: 300};
          HL = {x: 92, y: 300};
          ER = {x: 200, y: 296};
          HR = {x: 154, y: 284 + Math.sin(frame / 5) * 4};
        }
        if (p.point !== undefined) {
          const a = (p.point * Math.PI) / 180;
          HR = {x: SR.x + Math.cos(a) * 128, y: SR.y + Math.sin(a) * 128};
          ER = {x: SR.x + Math.cos(a) * 64 + 6, y: SR.y + Math.sin(a) * 64 + 10};
        }
        const st = p.stamp;
        if (st !== undefined) {
          HR = {x: 176, y: 180 + 130 * st};
          ER = {x: 214, y: 220 + 60 * st};
        }
        if (p.wave) {
          const w = Math.sin(frame / 3.4) * 16;
          ER = {x: 214, y: 176};
          HR = {x: 222 + w, y: 92};
        }
        const eyeY = mood === 'reading' || read ? 4 : 0;
        const eyes = () => {
          if (mood === 'delighted') return <path d="M88,124 Q98,114 108,124 M132,124 Q142,114 152,124" stroke={OUT} strokeWidth={4.5} fill="none" strokeLinecap="round" />;
          if (blink) return <path d="M88,122 Q98,127 108,122 M132,122 Q142,127 152,122" stroke={OUT} strokeWidth={4.5} fill="none" strokeLinecap="round" />;
          return (
            <g>
              <ellipse cx={98} cy={121 + eyeY} rx={5.5} ry={mood === 'reading' ? 4 : 6.5} fill={OUT} />
              <ellipse cx={142} cy={121 + eyeY} rx={5.5} ry={mood === 'reading' ? 4 : 6.5} fill={OUT} />
              <circle cx={100} cy={118 + eyeY} r={1.8} fill="#fff" />
              <circle cx={144} cy={118 + eyeY} r={1.8} fill="#fff" />
            </g>
          );
        };
        const brows = () => {
          if (mood === 'stern') return <path d="M82,100 Q96,104 110,106 M130,106 Q144,104 158,100" stroke="#8C8899" strokeWidth={5.5} fill="none" strokeLinecap="round" />;
          const up = mood === 'reading' ? -6 : mood === 'delighted' ? -4 : 0;
          return <path d={`M82,${100 + up} Q96,${92 + up} 110,${98 + up} M130,${96 + up - (mood === 'reading' ? 4 : 0)} Q144,${90 + up - (mood === 'reading' ? 4 : 0)} 158,${98 + up}`} stroke="#8C8899" strokeWidth={5.5} fill="none" strokeLinecap="round" />;
        };
        const mouth = () => {
          if (talking)
            return (
              <g>
                <ellipse cx={120} cy={160} rx={11 + mo * 2} ry={3 + mo * 9} fill="#7A2238" stroke={FE.lips} strokeWidth={4} />
              </g>
            );
          if (mood === 'delighted')
            return (
              <g>
                <path d="M102,152 Q120,180 138,152 Z" fill="#7A2238" stroke={FE.lips} strokeWidth={4.5} strokeLinejoin="round" />
                <path d="M107,154 L133,154 L131,159 L109,159 Z" fill="#fff" />
              </g>
            );
          if (mood === 'reading') return <path d="M108,160 Q120,156 132,160" stroke={FE.lips} strokeWidth={6} fill="none" strokeLinecap="round" />;
          if (mood === 'stern') return <path d="M108,162 L132,160" stroke={FE.lips} strokeWidth={6} fill="none" strokeLinecap="round" />;
          return <path d="M106,154 Q120,168 134,154" stroke={FE.lips} strokeWidth={6} fill="none" strokeLinecap="round" />;
        };
        const lens = (cx: number, flip: number) => {
          // cat-eye lens: upswept outer corner
          const o = flip; // -1 left lens (outer = left), +1 right lens
          return (
            <path
              d={`M${cx - 18 * o},${116} L${cx + 26 * o},${104} Q${cx + 22 * o},${132} ${cx + 2 * o},${134} Q${cx - 16 * o},${134} ${cx - 18 * o},${116} Z`}
              fill="rgba(210,245,255,0.35)"
              stroke={FE.glasses}
              strokeWidth={6}
              strokeLinejoin="round"
            />
          );
        };
        const hand = (H: P, key: string) => <circle key={key} cx={H.x} cy={H.y} r={14} fill={FE.skin} stroke={OUT} strokeWidth={5} />;
        return (
          <g>
            {/* legs + shoes */}
            <Limb d="M102,460 L100,566" color={FE.skin} w={20} />
            <Limb d="M138,460 L140,566" color={FE.skin} w={20} />
            <path d="M80,566 Q80,554 100,554 Q116,554 116,570 L80,572 Z" fill={FE.shoe} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
            <path d="M124,570 Q124,554 140,554 Q160,554 160,566 L160,572 Z" fill={FE.shoe} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
            {/* skirt */}
            <path d="M72,330 L168,330 L188,470 Q120,482 52,470 Z" fill={FE.skirt} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M96,350 L90,466 M144,350 L150,466" stroke="#2C2E66" strokeWidth={4} />
            {/* hair back (bob) */}
            <path d="M54,176 Q40,60 120,50 Q200,60 186,176 Q172,186 160,172 L80,172 Q68,186 54,176 Z" fill={FE.hair} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            {/* neck */}
            <rect x={108} y={160} width={24} height={36} fill={FE.skin2} stroke={OUT} strokeWidth={5} />
            {/* blouse */}
            <clipPath id="fern-blouse">
              <path d="M62,204 Q120,186 178,204 L184,338 Q120,350 56,338 Z" />
            </clipPath>
            <path d="M62,204 Q120,186 178,204 L184,338 Q120,350 56,338 Z" fill={FE.blouse} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <g clipPath="url(#fern-blouse)">
              {[
                [76, 230, '#FF8FB8'],
                [118, 250, '#FFFFFF'],
                [160, 232, '#FF8FB8'],
                [92, 286, '#FFFFFF'],
                [140, 298, '#FF8FB8'],
                [70, 326, '#FF8FB8'],
                [176, 320, '#FFFFFF'],
                [112, 330, '#FF8FB8'],
              ].map(([fx, fy, c], i) => (
                <Flower key={i} x={fx as number} y={fy as number} c={c as string} />
              ))}
            </g>
            <path d="M62,204 Q120,186 178,204 L184,338 Q120,350 56,338 Z" fill="none" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            {/* collar */}
            <path d="M96,196 Q104,222 120,206 Q136,222 144,196 Q120,190 96,196 Z" fill="#FFFDF4" stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
            <path d="M58,334 L182,334" stroke="#7A5A2A" strokeWidth={10} />
            <rect x={110} y={326} width={20} height={16} rx={3} fill="#F2C14E" stroke={OUT} strokeWidth={3} />
            {/* arms */}
            {read ? null : (
              <g>
                <Limb d={`M${SL.x},${SL.y} Q${EL.x},${EL.y} ${HL.x},${HL.y - 12}`} color={FE.blouse} w={28} />
                {hand(HL, 'hl')}
                <rect x={HL.x - 13} y={HL.y - 26} width={26} height={9} rx={4} fill="#F2C14E" stroke={OUT} strokeWidth={3} />
              </g>
            )}
            {/* face */}
            <ellipse cx={120} cy={122} rx={50} ry={56} fill={FE.skin} stroke={OUT} strokeWidth={SW} />
            {/* fringe, side-swept */}
            <path d="M68,118 Q64,62 122,58 Q176,62 172,118 Q166,94 146,86 Q118,98 86,92 Q72,100 68,118 Z" fill={FE.hair} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            <path d="M92,72 Q116,62 150,70 M84,86 Q104,78 126,80" stroke={FE.hair2} strokeWidth={5} fill="none" strokeLinecap="round" />
            {/* pencil behind right ear */}
            <g transform={`rotate(${-38 + Math.sin(frame / 20) * 2} 172 110)`}>
              <rect x={150} y={104} width={66} height={13} rx={3} fill="#FFC93C" stroke={OUT} strokeWidth={3.5} />
              <path d="M216,104 L232,110.5 L216,117 Z" fill="#F4D9B0" stroke={OUT} strokeWidth={3} strokeLinejoin="round" />
              <path d="M228,108.5 L232,110.5 L228,112.5 Z" fill={OUT} />
              <rect x={144} y={104} width={10} height={13} rx={3} fill="#FF7B9C" stroke={OUT} strokeWidth={3} />
            </g>
            {/* pearl earrings */}
            <circle cx={70} cy={150} r={6} fill="#FFFDF4" stroke={OUT} strokeWidth={3} />
            <circle cx={170} cy={150} r={6} fill="#FFFDF4" stroke={OUT} strokeWidth={3} />
            {brows()}
            {eyes()}
            {lens(98, -1)}
            {lens(142, 1)}
            <path d="M114,116 Q120,110 126,116" stroke={FE.glasses} strokeWidth={5} fill="none" />
            <path d="M116,130 Q112,142 120,144" stroke={OUT} strokeWidth={3.5} fill="none" strokeLinecap="round" />
            <ellipse cx={84} cy={146} rx={9} ry={5} fill="#FF6F8E" opacity={0.4} />
            <ellipse cx={156} cy={146} rx={9} ry={5} fill="#FF6F8E" opacity={0.4} />
            {mouth()}
            {read ? (
              <g>
                <Limb d={`M${SL.x},${SL.y} Q${EL.x},${EL.y} ${HL.x},${HL.y}`} color={FE.blouse} w={28} />
                <g transform={`rotate(${-6 + Math.sin(frame / 9) * 3} 96 290)`}>
                  <rect x={66} y={262} width={74} height={46} rx={6} fill="#FFF6C9" stroke={OUT} strokeWidth={4} />
                  <path d="M76,276 L128,276 M76,290 L114,290" stroke="#B38A3A" strokeWidth={4} strokeLinecap="round" />
                </g>
                {hand(HL, 'rhl')}
                <Limb d={`M${SR.x},${SR.y} Q${ER.x},${ER.y} ${HR.x},${HR.y}`} color={FE.blouse} w={28} />
                <g>
                  <path d={`M${HR.x},${HR.y} L${HR.x - 8},${HR.y - 40}`} stroke="#7A4A2A" strokeWidth={10} strokeLinecap="round" />
                  <circle cx={HR.x - 12} cy={HR.y - 66} r={28} fill="rgba(210,245,255,0.55)" stroke={OUT} strokeWidth={7} />
                  <path d={`M${HR.x - 24},${HR.y - 78} Q${HR.x - 18},${HR.y - 86} ${HR.x - 8},${HR.y - 84}`} stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" />
                </g>
                {hand(HR, 'rhr')}
              </g>
            ) : (
              <g>
                <Limb d={`M${SR.x},${SR.y} Q${ER.x},${ER.y} ${HR.x},${HR.y}`} color={FE.blouse} w={28} />
                {st !== undefined ? (
                  <g transform={`translate(${HR.x} ${HR.y})`}>
                    <rect x={-8} y={-44} width={16} height={34} rx={6} fill="#7A4A2A" stroke={OUT} strokeWidth={4} />
                    <circle cx={0} cy={-48} r={12} fill="#C9304F" stroke={OUT} strokeWidth={4} />
                    <rect x={-24} y={8} width={48} height={18} rx={4} fill="#C9304F" stroke={OUT} strokeWidth={4} />
                  </g>
                ) : null}
                {hand(HR, 'hr')}
                {p.point !== undefined ? <Limb d={`M${HR.x},${HR.y} L${HR.x + Math.cos((p.point * Math.PI) / 180) * 22},${HR.y + Math.sin((p.point * Math.PI) / 180) * 22}`} color={FE.skin} w={9} /> : null}
              </g>
            )}
          </g>
        );
      }}
    </Rig>
  );
};

// ------------------------------------------------------------------ Tara (teen traveller)
export type TaraMood = 'curious' | 'wow' | 'happy' | 'confused';
export type TaraProps = {
  x: number;
  y: number;
  s?: number;
  mood?: TaraMood;
  talk?: Win[];
  /** 0..1 right hand raised (asking a question). */
  handUp?: number;
  wave?: boolean;
  /** Holding a ticket at the chest with this label. */
  ticket?: string;
  look?: 'left' | 'right' | 'up';
  /** Walking bounce. */
  walk?: boolean;
  enter?: number;
  until?: number;
  opacity?: number;
  mirror?: boolean;
};

const TA = {skin: '#7B4B2E', hair: '#1A1220', hood: '#A88BFF', hood2: '#7E62E0', jeans: '#3B6FD1', pack: '#FF7B54', pack2: '#D95A36', phones: '#2EC4A0', phones2: '#1B8A70', scrunch: '#FFD84A'};

export const Tara: React.FC<TaraProps> = (p) => {
  const s = p.s ?? 1;
  const mood = p.mood ?? 'curious';
  const seed = 5.1;
  return (
    <Rig x={p.x} y={p.y} s={s} enter={p.enter} until={p.until} opacity={p.opacity} mirror={p.mirror} seed={seed}>
      {(frame) => {
        const blink = (frame + 13) % 83 < 4;
        const talking = inWin(frame, p.talk);
        const mo = talking ? talkOpen(frame, seed) : 0;
        const lx = p.look === 'left' ? -5 : p.look === 'right' ? 5 : 0;
        const ly = p.look === 'up' ? -5 : 0;
        const step = p.walk ? Math.sin(frame / 3.2) : 0;
        const SL: P = {x: 62, y: 222};
        const SR: P = {x: 178, y: 222};
        let EL: P = {x: 44, y: 300};
        let HL: P = {x: 52, y: 372};
        let ER: P = {x: 196, y: 300};
        let HR: P = {x: 188, y: 372};
        if (p.ticket) {
          EL = {x: 30, y: 316};
          HL = {x: 50, y: 300};
        }
        const up = p.handUp ?? 0;
        if (up > 0) {
          ER = {x: 196 + 20 * up, y: 300 - 120 * up};
          HR = {x: 188 + 20 * up, y: 372 - 296 * up};
        }
        if (p.wave) {
          const w = Math.sin(frame / 3.2) * 18;
          ER = {x: 220, y: 180};
          HR = {x: 230 + w, y: 92};
        }
        const pony = Math.sin(frame / 7 + (p.walk ? frame / 3 : 0)) * 9;
        const eye = (cx: number) => {
          if (mood === 'happy') return <path d={`M${cx - 12},${128} Q${cx},${114} ${cx + 12},${128}`} stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />;
          if (blink) return <path d={`M${cx - 12},${124} Q${cx},${130} ${cx + 12},${124}`} stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />;
          const r = mood === 'wow' ? 15 : 13;
          const pr = mood === 'wow' ? 6 : 8;
          return (
            <g>
              <circle cx={cx} cy={124} r={r} fill="#fff" stroke={OUT} strokeWidth={4.5} />
              <circle cx={cx + lx} cy={125 + ly} r={pr} fill="#3A2414" />
              <circle cx={cx + lx} cy={125 + ly} r={pr * 0.5} fill={OUT} />
              <circle cx={cx + lx + 3} cy={121 + ly} r={2.8} fill="#fff" />
            </g>
          );
        };
        const brows = () => {
          if (mood === 'confused') return <path d="M82,100 Q96,108 110,102 M130,98 Q144,90 158,96" stroke={OUT} strokeWidth={6} fill="none" strokeLinecap="round" />;
          if (mood === 'curious') return <path d="M82,96 Q96,84 110,94 M130,102 Q144,98 158,102" stroke={OUT} strokeWidth={6} fill="none" strokeLinecap="round" />;
          const u = mood === 'wow' ? -8 : -3;
          return <path d={`M82,${100 + u} Q96,${90 + u} 110,${98 + u} M130,${98 + u} Q144,${90 + u} 158,${100 + u}`} stroke={OUT} strokeWidth={6} fill="none" strokeLinecap="round" />;
        };
        const mouth = () => {
          if (talking) return <ellipse cx={120} cy={162} rx={10 + mo * 2} ry={3 + mo * 10} fill="#6A1E30" stroke={OUT} strokeWidth={4} />;
          if (mood === 'wow') return <ellipse cx={120} cy={164} rx={11} ry={13} fill="#6A1E30" stroke={OUT} strokeWidth={4.5} />;
          if (mood === 'happy')
            return (
              <g>
                <path d="M100,154 Q120,184 140,154 Z" fill="#6A1E30" stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
                <path d="M105,156 L135,156 L133,162 L107,162 Z" fill="#fff" />
              </g>
            );
          if (mood === 'confused') return <path d="M106,162 Q114,156 122,162 Q130,168 136,160" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />;
          return <ellipse cx={124} cy={162} rx={6} ry={6} fill="#6A1E30" stroke={OUT} strokeWidth={4} />;
        };
        return (
          <g>
            {/* backpack behind */}
            <rect x={40} y={196} width={160} height={176} rx={36} fill={TA.pack} stroke={OUT} strokeWidth={SW} />
            <path d="M92,196 Q120,166 148,196" stroke={OUT} strokeWidth={8} fill="none" />
            {/* legs (jeans) + sneakers */}
            <Limb d={`M100,404 L${98 - step * 8},556`} color={TA.jeans} w={34} />
            <Limb d={`M140,404 L${142 + step * 8},556`} color={TA.jeans} w={34} />
            <path d={`M${72 - step * 8},572 Q${72 - step * 8},548 ${98 - step * 8},548 Q${118 - step * 8},548 ${118 - step * 8},572 Z`} fill="#fff" stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
            <path d={`M${122 + step * 8},572 Q${122 + step * 8},548 ${142 + step * 8},548 Q${168 + step * 8},548 ${168 + step * 8},572 Z`} fill="#fff" stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
            <path d={`M${74 - step * 8},566 L${116 - step * 8},566 M${124 + step * 8},566 L${166 + step * 8},566`} stroke="#FF4B6E" strokeWidth={6} />
            {/* oversized hoodie */}
            <path d="M54,212 Q120,184 186,212 L206,410 Q120,428 34,410 Z" fill={TA.hood} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M36,396 Q120,414 204,396 L206,410 Q120,428 34,410 Z" fill={TA.hood2} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            <path d="M84,316 L156,316 L166,370 L74,370 Z" fill={TA.hood2} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
            {/* hood bunched behind neck */}
            <path d="M80,206 Q120,236 160,206 Q150,186 120,184 Q90,186 80,206 Z" fill={TA.hood2} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            <path d="M108,226 L104,282 M132,226 L136,282" stroke="#fff" strokeWidth={4} strokeLinecap="round" />
            <circle cx={104} cy={286} r={5} fill="#fff" stroke={OUT} strokeWidth={2.5} />
            <circle cx={136} cy={286} r={5} fill="#fff" stroke={OUT} strokeWidth={2.5} />
            {/* backpack straps */}
            <path d="M66,214 Q76,260 72,320 M174,214 Q164,260 168,320" stroke={TA.pack2} strokeWidth={14} fill="none" />
            <path d="M66,214 Q76,260 72,320 M174,214 Q164,260 168,320" stroke={OUT} strokeWidth={3} fill="none" opacity={0.5} />
            {/* neck */}
            <rect x={108} y={166} width={24} height={30} fill={TA.skin} stroke={OUT} strokeWidth={5} />
            {/* headphones round the neck */}
            <path d="M74,196 Q120,236 166,196" stroke={OUT} strokeWidth={16} fill="none" strokeLinecap="round" />
            <path d="M74,196 Q120,236 166,196" stroke={TA.phones} strokeWidth={8} fill="none" strokeLinecap="round" />
            <ellipse cx={72} cy={196} rx={16} ry={20} fill={TA.phones} stroke={OUT} strokeWidth={5} />
            <ellipse cx={168} cy={196} rx={16} ry={20} fill={TA.phones} stroke={OUT} strokeWidth={5} />
            <ellipse cx={72} cy={196} rx={7} ry={10} fill={TA.phones2} />
            <ellipse cx={168} cy={196} rx={7} ry={10} fill={TA.phones2} />
            {/* left arm */}
            <Limb d={`M${SL.x},${SL.y} Q${EL.x},${EL.y} ${HL.x},${HL.y - 14}`} color={TA.hood} w={36} />
            {/* ponytail */}
            <g transform={`rotate(${pony} 130 38)`}>
              <path d="M126,40 Q206,24 204,110 Q196,148 176,160 Q186,110 168,76 Q152,52 126,52 Z" fill={TA.hair} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
              <path d="M170,70 Q188,96 184,132" stroke="#3A2E48" strokeWidth={4} fill="none" strokeLinecap="round" />
            </g>
            {/* face */}
            <ellipse cx={120} cy={124} rx={56} ry={58} fill={TA.skin} stroke={OUT} strokeWidth={SW} />
            <ellipse cx={64} cy={130} rx={9} ry={13} fill={TA.skin} stroke={OUT} strokeWidth={4.5} />
            <ellipse cx={176} cy={130} rx={9} ry={13} fill={TA.skin} stroke={OUT} strokeWidth={4.5} />
            <circle cx={176} cy={146} r={4} fill="#FFD84A" stroke={OUT} strokeWidth={2} />
            {/* slick hair cap pulled up */}
            <path d="M64,124 Q58,58 120,52 Q182,58 176,124 Q172,92 150,82 Q120,74 92,82 Q70,94 64,124 Z" fill={TA.hair} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            <path d="M86,78 Q110,64 140,68" stroke="#3A2E48" strokeWidth={4} fill="none" strokeLinecap="round" />
            {/* scrunchie */}
            <ellipse cx={128} cy={44} rx={18} ry={12} fill={TA.scrunch} stroke={OUT} strokeWidth={4.5} />
            {brows()}
            {eye(98)}
            {eye(142)}
            <path d="M118,136 Q115,146 122,147" stroke={OUT} strokeWidth={3.5} fill="none" strokeLinecap="round" />
            {[
              [80, 146],
              [88, 152],
              [152, 146],
              [160, 152],
            ].map(([fx, fy], i) => (
              <circle key={i} cx={fx} cy={fy} r={2.4} fill="#4A2A18" />
            ))}
            <ellipse cx={84} cy={150} rx={11} ry={6} fill="#FF6F8E" opacity={0.35} />
            <ellipse cx={156} cy={150} rx={11} ry={6} fill="#FF6F8E" opacity={0.35} />
            {mouth()}
            {/* ticket in left hand */}
            {p.ticket ? (
              <g transform={`rotate(${-8 + Math.sin(frame / 10) * 3} 96 290)`}>
                <rect x={40} y={252} width={150} height={58} rx={8} fill="#FFF6C9" stroke={OUT} strokeWidth={4.5} />
                <path d="M62,252 L62,310" stroke="#E3A93A" strokeWidth={3} strokeDasharray="5 5" />
                <text x={122} y={292} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={26} fill={OUT}>
                  {p.ticket}
                </text>
              </g>
            ) : null}
            <circle cx={HL.x} cy={HL.y - 4} r={15} fill={TA.skin} stroke={OUT} strokeWidth={5} />
            {/* right arm */}
            <Limb d={`M${SR.x},${SR.y} Q${ER.x},${ER.y} ${HR.x},${HR.y - 14}`} color={TA.hood} w={36} />
            <circle cx={HR.x} cy={HR.y - 4} r={15} fill={TA.skin} stroke={OUT} strokeWidth={5} />
          </g>
        );
      }}
    </Rig>
  );
};

// ------------------------------------------------------------------ GateBot (NLB turnstile robot)
export type GateMood = 'happy' | 'zoom' | 'wink';
/** Turnstile robot; (x, y) = bottom centre of the cabinet. w ≈ cabinet width × 1.1. `spin` = degrees per frame. */
export const GateBot: React.FC<{x: number; y: number; w?: number; spin?: number; mood?: GateMood; enter?: number; until?: number; label?: string; face?: boolean; seed?: number; opacity?: number}> = ({x, y, w = 200, spin = 6, mood = 'happy', enter, until, label, face = true, seed = 0, opacity = 1}) => {
  const frame = useCurrentFrame();
  const [sx, sy] = enter !== undefined ? squash(frame, enter, until) : until !== undefined ? squash(frame, -100, until) : [1, 1];
  if (sx <= 0.01) return null;
  const k = w / 200;
  const rot = frame * spin + seed * 40;
  const bob = Math.sin(frame / 6 + seed) * 3;
  const blink = (frame + seed * 13) % 77 < 4;
  const fast = spin >= 12;
  const hub = {x: 96, y: -140};
  const arms = [0, 120, 240]
    .map((d) => {
      const a = ((rot + d) * Math.PI) / 180;
      return {a, depth: Math.cos(a), ex: hub.x + 64 + 34 * Math.cos(a), ey: hub.y - 58 * Math.sin(a)};
    })
    .sort((m, n) => m.depth - n.depth);
  return (
    <div style={{position: 'absolute', left: x - 170 * k, top: y - 420 * k, width: 420 * k, height: 440 * k, opacity, transform: `scale(${sx}, ${sy})`, transformOrigin: '40% 95%'}}>
      <svg width={420 * k} height={440 * k} viewBox="-170 -420 420 440" style={{overflow: 'visible'}}>
        <ellipse cx={0} cy={6} rx={120} ry={14} fill="rgba(43,34,51,0.25)" />
        <g transform={`translate(0 ${bob})`}>
          {/* speed streaks */}
          {fast
            ? [0, 1, 2, 3].map((i) => {
                const t = ((frame * 1.6 + i * 9) % 30) / 30;
                return <line key={i} x1={150 + t * 60} y1={-220 + i * 34} x2={210 + t * 60} y2={-220 + i * 34} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={1 - t} />;
              })
            : null}
          {/* antenna */}
          <line x1={0} y1={-330} x2={0} y2={-376} stroke={OUT} strokeWidth={7} />
          <circle cx={0} cy={-384} r={13} fill={Math.floor(frame / 6 + seed) % 2 ? '#FFD84A' : '#FF8A3D'} stroke={OUT} strokeWidth={5} />
          {/* little feet */}
          <rect x={-78} y={-12} width={50} height={18} rx={9} fill="#4A4560" stroke={OUT} strokeWidth={5} />
          <rect x={28} y={-12} width={50} height={18} rx={9} fill="#4A4560" stroke={OUT} strokeWidth={5} />
          {/* back arms of the tripod */}
          {arms
            .filter((m) => m.depth < 0)
            .map((m, i) => (
              <g key={`b${i}`}>
                <line x1={hub.x} y1={hub.y} x2={m.ex} y2={m.ey} stroke={OUT} strokeWidth={22} strokeLinecap="round" />
                <line x1={hub.x} y1={hub.y} x2={m.ex} y2={m.ey} stroke="#AEB6C8" strokeWidth={10} strokeLinecap="round" />
              </g>
            ))}
          {/* cabinet */}
          <rect x={-92} y={-236} width={184} height={230} rx={28} fill="#FF8A3D" stroke={OUT} strokeWidth={SW + 1} />
          <rect x={-92} y={-236} width={184} height={40} rx={20} fill="#E06A20" stroke={OUT} strokeWidth={SW} />
          <rect x={-64} y={-182} width={128} height={150} rx={18} fill="#FFB27A" stroke={OUT} strokeWidth={5} />
          {/* lightning bolt */}
          <g transform={`translate(0 -108) scale(${1 + 0.08 * Math.sin(frame / 3)})`}>
            <path d="M12,-62 L-34,8 L-4,8 L-16,62 L34,-12 L4,-12 Z" fill="#FFD84A" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
          </g>
          {/* hub + front arms */}
          <circle cx={hub.x} cy={hub.y} r={22} fill="#D7DDEA" stroke={OUT} strokeWidth={6} />
          {arms
            .filter((m) => m.depth >= 0)
            .map((m, i) => (
              <g key={`f${i}`}>
                <line x1={hub.x} y1={hub.y} x2={m.ex} y2={m.ey} stroke={OUT} strokeWidth={24} strokeLinecap="round" />
                <line x1={hub.x} y1={hub.y} x2={m.ex} y2={m.ey} stroke="#E9EEF7" strokeWidth={12} strokeLinecap="round" />
              </g>
            ))}
          <circle cx={hub.x} cy={hub.y} r={10} fill={OUT} />
          {/* head screen */}
          {face ? (
            <g>
              <rect x={-80} y={-336} width={160} height={104} rx={30} fill="#2B2D6B" stroke={OUT} strokeWidth={SW + 1} />
              {mood === 'zoom' ? (
                <path d="M-46,-300 L-24,-284 L-46,-268 M24,-300 L46,-284 L24,-268" stroke="#7CF5FF" strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
              ) : blink || mood === 'wink' ? (
                <path d={`M-48,-284 L-20,-284 ${mood === 'wink' ? 'M20,-296 L48,-296 L48,-272 L20,-272 Z' : 'M20,-284 L48,-284'}`} stroke="#7CF5FF" strokeWidth={8} fill={mood === 'wink' ? '#7CF5FF' : 'none'} strokeLinecap="round" />
              ) : (
                <g>
                  <rect x={-48} y={-302} width={26} height={34} rx={9} fill="#7CF5FF" />
                  <rect x={22} y={-302} width={26} height={34} rx={9} fill="#7CF5FF" />
                </g>
              )}
              <path d="M-22,-254 Q0,-240 22,-254" stroke="#7CF5FF" strokeWidth={6} fill="none" strokeLinecap="round" />
              <circle cx={-60} cy={-252} r={6} fill="#FF8FB8" opacity={0.7} />
              <circle cx={60} cy={-252} r={6} fill="#FF8FB8" opacity={0.7} />
            </g>
          ) : (
            <rect x={-80} y={-262} width={160} height={30} rx={14} fill="#2B2D6B" stroke={OUT} strokeWidth={SW} />
          )}
          {/* card-reader light */}
          <circle cx={-66} cy={-216} r={8} fill={(Math.floor(frame / 3) + seed) % 2 ? '#3BE07A' : '#1E7A45'} stroke={OUT} strokeWidth={3} />
        </g>
      </svg>
      {label ? (
        <div style={{position: 'absolute', left: 170 * k - 70, top: 400 * k - 10, width: 140, textAlign: 'center'}}>
          <span style={{display: 'inline-block', background: '#fff', border: `5px solid ${OUT}`, borderRadius: 999, padding: '2px 16px', fontFamily: HEAD, fontWeight: 700, fontSize: 30, color: OUT, boxShadow: `0 5px 0 ${OUT}`}}>{label}</span>
        </div>
      ) : null}
    </div>
  );
};

// ------------------------------------------------------------------ travellers + parcels (SVG groups)
const COATS = ['#FF7B72', '#FFB938', '#7CE0A3', '#8FD3FF', '#C9B5FF', '#FF8FB8', '#5BC0BE', '#F7A072'];
const SKINS = ['#F1C7A0', '#C98B62', '#8A5A3C', '#E3A97C', '#5E3A26'];

/** Tiny traveller with a ticket; feet at (x, y). Ticket text is drawn unscaled (26 px). */
export const TravellerG: React.FC<{x: number; y: number; s?: number; seed?: number; label?: string; step?: number; ticketBg?: string; mirror?: boolean; opacity?: number}> = ({x, y, s = 1, seed = 0, label, step = 0, ticketBg = '#FFF6C9', mirror, opacity = 1}) => {
  const coat = COATS[seed % COATS.length];
  const skin = SKINS[(seed * 3) % SKINS.length];
  const sw = Math.sin(step) * 10;
  const tw = label ? label.length * 15 + 26 : 0;
  return (
    <g opacity={opacity}>
      <g transform={`translate(${x} ${y}) scale(${mirror ? -s : s} ${s})`}>
        <ellipse cx={0} cy={2} rx={22} ry={5} fill="rgba(43,34,51,0.2)" />
        <line x1={-7} y1={-26} x2={-7 - sw * 0.6} y2={0} stroke={OUT} strokeWidth={8} strokeLinecap="round" />
        <line x1={7} y1={-26} x2={7 + sw * 0.6} y2={0} stroke={OUT} strokeWidth={8} strokeLinecap="round" />
        <rect x={-19} y={-74} width={38} height={54} rx={16} fill={coat} stroke={OUT} strokeWidth={4} />
        <circle cx={0} cy={-90} r={17} fill={skin} stroke={OUT} strokeWidth={4} />
        {seed % 3 === 0 ? <path d="M-17,-92 Q-16,-112 0,-110 Q16,-112 17,-92 Q8,-102 -17,-92 Z" fill="#2B2233" /> : seed % 3 === 1 ? <path d="M-18,-96 L18,-96 L14,-110 L-14,-110 Z" fill={COATS[(seed + 3) % COATS.length]} stroke={OUT} strokeWidth={3} /> : <circle cx={0} cy={-108} r={8} fill="#4A3A2A" stroke={OUT} strokeWidth={3} />}
        <circle cx={-6} cy={-91} r={2.4} fill={OUT} />
        <circle cx={6} cy={-91} r={2.4} fill={OUT} />
        <path d="M-5,-83 Q0,-79 5,-83" stroke={OUT} strokeWidth={2.2} fill="none" strokeLinecap="round" />
      </g>
      {label ? (
        <g transform={`translate(${x + 14 * s} ${y - 92 * s}) rotate(${-4 + Math.sin(step / 2) * 3})`}>
          <rect x={0} y={-22} width={tw} height={42} rx={8} fill={ticketBg} stroke={OUT} strokeWidth={4} />
          <line x1={12} y1={-22} x2={12} y2={20} stroke="#E3A93A" strokeWidth={2.5} strokeDasharray="4 4" />
          <text x={tw / 2 + 6} y={9} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={26} fill={OUT}>
            {label}
          </text>
        </g>
      ) : null}
    </g>
  );
};

/** Sealed parcel (a packet) centred at (x, y). Label drawn at 26 px. */
export const ParcelG: React.FC<{x: number; y: number; s?: number; label?: string; color?: string; streak?: number; rot?: number}> = ({x, y, s = 1, label, color = '#E8B16A', streak = 0, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    {streak > 0
      ? [-16, 0, 16].map((dy, i) => <line key={i} x1={-46 * s - 10} y1={dy} x2={-46 * s - 10 - streak * (1 - i * 0.2)} y2={dy} stroke="#fff" strokeWidth={6} strokeLinecap="round" opacity={0.85} />)
      : null}
    <rect x={-46 * s} y={-32 * s} width={92 * s} height={64 * s} rx={8} fill={color} stroke={OUT} strokeWidth={4.5} />
    <rect x={-8 * s} y={-32 * s} width={16 * s} height={64 * s} fill="#C98A3F" opacity={0.6} />
    {label ? (
      <g>
        <rect x={-34} y={-17} width={68} height={34} rx={6} fill="#fff" stroke={OUT} strokeWidth={3} />
        <text x={0} y={10} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={26} fill={OUT}>
          {label}
        </text>
      </g>
    ) : null}
  </g>
);

/** Walker along keyframes [frame, x, y]; hidden before the first and after the last (unless hold). */
export const Walker: React.FC<{keys: [number, number, number][]; label?: string; seed?: number; s?: number; hold?: boolean; ticketBg?: string}> = ({keys, label, seed = 0, s = 1, hold, ticketBg}) => {
  const frame = useCurrentFrame();
  const f0 = keys[0][0];
  const f1 = keys[keys.length - 1][0];
  if (frame < f0 || (!hold && frame > f1)) return null;
  let x = keys[keys.length - 1][1];
  let y = keys[keys.length - 1][2];
  let moving = false;
  for (let i = 0; i < keys.length - 1; i++) {
    const [a, ax, ay] = keys[i];
    const [b, bx, by] = keys[i + 1];
    if (frame >= a && frame <= b) {
      const t = b === a ? 1 : (frame - a) / (b - a);
      x = ax + (bx - ax) * t;
      y = ay + (by - ay) * t;
      moving = bx !== ax || by !== ay;
      break;
    }
  }
  const o = Math.min(1, (frame - f0) / 5, hold ? 1 : (f1 - frame) / 5);
  const hop = moving ? Math.abs(Math.sin(frame / 2.6)) * 8 : 0;
  const dir = keys[keys.length - 1][1] >= keys[0][1];
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <TravellerG x={x} y={y - hop} s={s} seed={seed} label={label} step={moving ? frame / 2.6 : 0} mirror={!dir} opacity={o} ticketBg={ticketBg} />
    </svg>
  );
};

/** Ticket-carrying travellers routed from `src` to destinations; trip k uses route pick(k). */
export const Route: React.FC<{src: [number, number]; dests: {to: [number, number]; label: string; bg?: string}[]; pick: (k: number) => number; start: number; end?: number; period: number; travel?: number; s?: number; seed?: number}> = ({src, dests, pick, start, end = 1e9, period, travel = 40, s = 0.9, seed = 0}) => {
  const frame = useCurrentFrame();
  if (frame < start || frame > end + travel) return null;
  const items: React.ReactNode[] = [];
  const kMax = Math.floor((Math.min(frame, end) - start) / period);
  for (let k = Math.max(0, kMax - Math.ceil(travel / period) - 1); k <= kMax; k++) {
    const sp = start + k * period;
    const t = (frame - sp) / travel;
    if (t < 0 || t > 1) continue;
    const d = dests[pick(k) % dests.length];
    const e = t * t * (3 - 2 * t);
    const x = src[0] + (d.to[0] - src[0]) * e;
    const y = src[1] + (d.to[1] - src[1]) * e - Math.abs(Math.sin(frame / 2.4 + k)) * 8;
    const o = Math.min(1, t * 8, (1 - t) * 8);
    items.push(<TravellerG key={k} x={x} y={y} s={s} seed={k + seed} label={d.label} step={frame / 2.4 + k} mirror={d.to[0] < src[0]} opacity={o} ticketBg={d.bg} />);
  }
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      {items}
    </svg>
  );
};

/** Sealed parcels whizzing along a line from x0 to x1 at y. */
export const PacketStream: React.FC<{x0: number; x1: number; y: number; start: number; end?: number; period: number; travel: number; labels?: string[]; colors?: string[]; s?: number; wave?: number}> = ({x0, x1, y, start, end = 1e9, period, travel, labels = ['TCP', 'UDP'], colors = ['#E8B16A', '#9FD7FF'], s = 0.9, wave = 10}) => {
  const frame = useCurrentFrame();
  if (frame < start || frame > end + travel) return null;
  const items: React.ReactNode[] = [];
  const kMax = Math.floor((Math.min(frame, end) - start) / period);
  for (let k = Math.max(0, kMax - Math.ceil(travel / period) - 1); k <= kMax; k++) {
    const t = (frame - start - k * period) / travel;
    if (t < 0 || t > 1) continue;
    const x = x0 + (x1 - x0) * t;
    const yy = y + Math.sin(k * 1.7) * wave;
    items.push(<ParcelG key={k} x={x} y={yy} s={s} label={labels[k % labels.length]} color={colors[k % colors.length]} streak={60} rot={Math.sin(k) * 4} />);
  }
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', opacity: prog(frame, start, 6) * (1 - prog(frame, end, 8))}}>
      {items}
    </svg>
  );
};

// ------------------------------------------------------------------ world pieces
/** Station clock; (x, y) centre. */
export const BigClock: React.FC<{x: number; y: number; r?: number; minutes: number; svg?: boolean}> = ({x, y, r = 70, minutes, svg}) => {
  const frame = useCurrentFrame();
  const h = ((minutes / 60) % 12) * 30;
  const m = (minutes % 60) * 6;
  const sec = (frame * 6) % 360;
  const g = (
    <g transform={`translate(${x} ${y})`}>
      <line x1={0} y1={-r - 40} x2={0} y2={-r} stroke={OUT} strokeWidth={8} />
      <circle r={r + 12} fill="#7A5C8F" stroke={OUT} strokeWidth={SW} />
      <circle r={r} fill="#FFFDF2" stroke={OUT} strokeWidth={4} />
      {Array.from({length: 12}).map((_, i) => (
        <line key={i} x1={Math.sin((i * Math.PI) / 6) * (r - 14)} y1={-Math.cos((i * Math.PI) / 6) * (r - 14)} x2={Math.sin((i * Math.PI) / 6) * (r - 4)} y2={-Math.cos((i * Math.PI) / 6) * (r - 4)} stroke={OUT} strokeWidth={i % 3 ? 3 : 6} strokeLinecap="round" />
      ))}
      <line x1={0} y1={0} x2={Math.sin((h * Math.PI) / 180) * r * 0.5} y2={-Math.cos((h * Math.PI) / 180) * r * 0.5} stroke={OUT} strokeWidth={9} strokeLinecap="round" />
      <line x1={0} y1={0} x2={Math.sin((m * Math.PI) / 180) * r * 0.78} y2={-Math.cos((m * Math.PI) / 180) * r * 0.78} stroke={OUT} strokeWidth={6} strokeLinecap="round" />
      <line x1={0} y1={8} x2={Math.sin((sec * Math.PI) / 180) * r * 0.84} y2={-Math.cos((sec * Math.PI) / 180) * r * 0.84} stroke="#E8243C" strokeWidth={3} strokeLinecap="round" />
      <circle r={7} fill="#E8243C" stroke={OUT} strokeWidth={3} />
    </g>
  );
  if (svg) return g;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      {g}
    </svg>
  );
};

/** Background silhouettes strolling along the back of the hall. */
const Strollers: React.FC<{y: number; n: number; color: string; speed?: number; s?: number; seed?: number}> = ({y, n, color, speed = 1.4, s = 0.7, seed = 0}) => {
  const frame = useCurrentFrame();
  const W = 1300;
  return (
    <g>
      {Array.from({length: n}).map((_, i) => {
        const dir = (i + seed) % 2 ? 1 : -1;
        const sp = speed * (0.7 + rnd(i + seed) * 0.6);
        const base = rnd(i * 7 + seed) * W;
        const xx = ((((base + dir * frame * sp) % W) + W) % W) - 110;
        const hop = Math.abs(Math.sin(frame / 4 + i)) * 4;
        const k = s * (0.85 + rnd(i + 3 + seed) * 0.3);
        return (
          <g key={i} transform={`translate(${xx} ${y - hop}) scale(${k})`} opacity={0.55}>
            <rect x={-18} y={-80} width={36} height={60} rx={16} fill={color} />
            <circle cx={0} cy={-96} r={16} fill={color} />
            <rect x={-12} y={-24} width={9} height={24} rx={4} fill={color} />
            <rect x={3} y={-24} width={9} height={24} rx={4} fill={color} />
            {i % 3 === 0 ? <rect x={dir * 18} y={-50} width={22} height={28} rx={5} fill={color} /> : null}
          </g>
        );
      })}
    </g>
  );
};

export const FLOOR = 1180;

/** Railway concourse: arched iron roof with skylights, cream wall, big clock, tiled floor, strolling crowd. */
export const Concourse: React.FC<{clock?: boolean; minutes?: number; dim?: number}> = ({clock = true, minutes = 9 * 60 + 40, dim = 0}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <linearGradient id="alb-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFE9C9" />
            <stop offset="1" stopColor="#FFD39E" />
          </linearGradient>
          <linearGradient id="alb-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9ED8FF" />
            <stop offset="1" stopColor="#D7F0FF" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1080} height={1920} fill="url(#alb-wall)" />
        {/* skylight roof */}
        <path d="M-60,620 Q540,-180 1140,620 L1140,0 L-60,0 Z" fill="url(#alb-sky)" />
        {Array.from({length: 11}).map((_, i) => {
          const x = -60 + i * 120;
          return <line key={i} x1={x} y1={0} x2={540 + (x - 540) * 1.25} y2={640} stroke="#FFFFFF" strokeWidth={6} opacity={0.8} />;
        })}
        {[120, 260, 400].map((yy, i) => (
          <path key={i} d={`M-60,${yy + 40} Q540,${yy - 300 + i * 60} 1140,${yy + 40}`} stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={0.7} />
        ))}
        {/* light shafts */}
        {[260, 540, 820].map((x, i) => (
          <path key={i} d={`M${x - 40},120 L${x + 40},120 L${x + 170},1180 L${x - 170},1180 Z`} fill="#FFFFFF" opacity={0.08 + 0.04 * Math.sin(frame / 40 + i)} />
        ))}
        {/* iron arch + ribs */}
        <path d="M-60,640 Q540,-160 1140,640" stroke={OUT} strokeWidth={34} fill="none" />
        <path d="M-60,640 Q540,-160 1140,640" stroke="#7A5C8F" strokeWidth={20} fill="none" />
        <path d="M-60,700 Q540,-60 1140,700" stroke={OUT} strokeWidth={16} fill="none" />
        <path d="M-60,700 Q540,-60 1140,700" stroke="#9C7DB0" strokeWidth={8} fill="none" />
        {Array.from({length: 13}).map((_, i) => {
          const t = i / 12;
          const x1 = (1 - t) * (1 - t) * -60 + 2 * (1 - t) * t * 540 + t * t * 1140;
          const y1 = (1 - t) * (1 - t) * 640 + 2 * (1 - t) * t * -160 + t * t * 640;
          const y2 = (1 - t) * (1 - t) * 700 + 2 * (1 - t) * t * -60 + t * t * 700;
          return <line key={i} x1={x1} y1={y1} x2={x1} y2={y2} stroke="#7A5C8F" strokeWidth={6} />;
        })}
        {/* pillars */}
        {[30, 1050].map((x) => (
          <g key={x}>
            <rect x={x - 26} y={560} width={52} height={FLOOR - 560} fill="#C9A6D8" stroke={OUT} strokeWidth={SW} />
            <rect x={x - 36} y={548} width={72} height={26} rx={6} fill="#7A5C8F" stroke={OUT} strokeWidth={5} />
          </g>
        ))}
        {/* wall dado band */}
        <rect x={0} y={FLOOR - 70} width={1080} height={70} fill="#F2B77A" />
        <line x1={0} y1={FLOOR - 70} x2={1080} y2={FLOOR - 70} stroke={OUT} strokeWidth={5} opacity={0.5} />
        {/* floor */}
        <rect x={0} y={FLOOR} width={1080} height={1920 - FLOOR} fill="#E9C39A" />
        {Array.from({length: 9}).map((_, r) =>
          Array.from({length: 12}).map((__, c) => {
            const y0 = FLOOR + Math.pow(r / 9, 1.6) * 740;
            const y1 = FLOOR + Math.pow((r + 1) / 9, 1.6) * 740;
            const sp = 1 + r * 0.25;
            const x0 = 540 + (c - 6) * 110 * sp;
            const x1 = 540 + (c - 5) * 110 * sp;
            return (r + c) % 2 ? <path key={`${r}-${c}`} d={`M${x0},${y0} L${x1},${y0} L${540 + (c - 5) * 110 * (1 + (r + 1) * 0.25)},${y1} L${540 + (c - 6) * 110 * (1 + (r + 1) * 0.25)},${y1} Z`} fill="#D9A877" /> : null;
          }),
        )}
        <line x1={0} y1={FLOOR} x2={1080} y2={FLOOR} stroke={OUT} strokeWidth={6} />
        <Strollers y={FLOOR + 6} n={9} color="#B98E70" speed={1.3} s={0.75} />
        <Strollers y={FLOOR + 120} n={6} color="#C79C7A" speed={1.8} s={0.95} seed={4} />
        {clock ? <BigClock x={930} y={160} r={62} minutes={minutes + frame / 30} svg /> : null}
      </svg>
      {dim > 0 ? <AbsoluteFill style={{background: '#2B2233', opacity: dim}} /> : null}
    </AbsoluteFill>
  );
};

/** Blue-tiled metro hall with an "M" roundel, LED strip and a tactile floor line. */
export const MetroHall: React.FC<{speed?: number}> = ({speed = 1}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <defs>
          <linearGradient id="alb-metro" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2F67C9" />
            <stop offset="1" stopColor="#5FA2F0" />
          </linearGradient>
        </defs>
        <rect x={0} y={0} width={1080} height={1920} fill="url(#alb-metro)" />
        {Array.from({length: 26}).map((_, r) => (
          <line key={`h${r}`} x1={0} y1={r * 50} x2={1080} y2={r * 50} stroke="#FFFFFF" strokeWidth={2} opacity={0.18} />
        ))}
        {Array.from({length: 23}).map((_, c) => (
          <line key={`v${c}`} x1={c * 50 + ((c % 2) * 0)} y1={0} x2={c * 50} y2={1280} stroke="#FFFFFF" strokeWidth={2} opacity={0.12} />
        ))}
        {/* speed streaks drifting across the wall */}
        {Array.from({length: 8}).map((_, i) => {
          const len = 140 + rnd(i) * 160;
          const xx = ((frame * (14 + rnd(i + 2) * 10) * speed + rnd(i + 5) * 1400) % 1500) - 300;
          return <rect key={i} x={xx} y={330 + i * 110} width={len} height={8} rx={4} fill="#FFFFFF" opacity={0.12} />;
        })}
        {/* LED strip */}
        <rect x={0} y={250} width={1080} height={16} fill="#1B3C80" />
        {Array.from({length: 27}).map((_, i) => (
          <circle key={i} cx={20 + i * 40} cy={258} r={5} fill={(i + Math.floor(frame / 2)) % 9 < 3 ? '#FFD84A' : '#4A6FC0'} />
        ))}
        {/* floor */}
        <rect x={0} y={1280} width={1080} height={640} fill="#9AA4B8" />
        <rect x={0} y={1280} width={1080} height={40} fill="#FFD84A" stroke={OUT} strokeWidth={5} />
        {Array.from({length: 27}).map((_, i) => (
          <circle key={i} cx={20 + i * 40} cy={1300} r={6} fill="#E3B92E" />
        ))}
        {Array.from({length: 7}).map((_, i) => (
          <line key={i} x1={540 + (i - 3) * 160} y1={1320} x2={540 + (i - 3) * 420} y2={1920} stroke="#8890A6" strokeWidth={4} />
        ))}
        {/* roundel */}
        <g transform="translate(930 150)">
          <circle r={64} fill="#E8243C" stroke={OUT} strokeWidth={SW} />
          <circle r={44} fill="#FFFFFF" stroke={OUT} strokeWidth={4} />
          <text x={0} y={20} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={58} fill="#2F67C9">
            M
          </text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/** Enquiry booth: back wall + sign, then `children` (the clerk), then the desk front. (x = centre, y = floor). */
export const EnquiryBooth: React.FC<{x: number; y: number; s?: number; at?: number; until?: number; bell?: number; children?: React.ReactNode; tag?: string}> = ({x, y, s = 1, at: a = -100, until, bell = -100, children, tag}) => {
  const frame = useCurrentFrame();
  const [sx, sy] = squash(frame, a, until);
  if (sx <= 0.01) return null;
  const W = 460 * s;
  const tr = `scale(${sx}, ${sy})`;
  const ring = bump(frame, bell, 16);
  const box: React.CSSProperties = {position: 'absolute', left: x - W / 2 - 40 * s, top: y - 680 * s, width: W + 80 * s, height: 680 * s, transform: tr, transformOrigin: '50% 100%'};
  return (
    <>
      <div style={box}>
        <svg width={W + 80 * s} height={680 * s} viewBox={`-270 -680 540 680`} style={{overflow: 'visible'}}>
          {/* back wall + window */}
          <rect x={-230} y={-560} width={460} height={420} rx={20} fill="#FFF3D6" stroke={OUT} strokeWidth={SW} />
          <rect x={-200} y={-530} width={400} height={330} rx={16} fill="#BFE6FF" stroke={OUT} strokeWidth={5} />
          <path d="M-200,-300 L200,-470" stroke="#fff" strokeWidth={16} opacity={0.5} />
          {/* timetable pinned on wall */}
          <rect x={120} y={-510} width={64} height={84} rx={6} fill="#fff" stroke={OUT} strokeWidth={4} />
          {[0, 1, 2, 3].map((i) => (
            <line key={i} x1={130} y1={-492 + i * 18} x2={174} y2={-492 + i * 18} stroke="#8C8399" strokeWidth={4} />
          ))}
          {/* sign */}
          <g transform={`rotate(${Math.sin(frame / 18) * 1.2} 0 -620)`}>
            <line x1={-150} y1={-680} x2={-150} y2={-650} stroke={OUT} strokeWidth={5} />
            <line x1={150} y1={-680} x2={150} y2={-650} stroke={OUT} strokeWidth={5} />
            <rect x={-220} y={-656} width={440} height={84} rx={18} fill="#B0122C" stroke={OUT} strokeWidth={SW} />
            <circle cx={-170} cy={-614} r={26} fill="#fff" stroke={OUT} strokeWidth={4} />
            <text x={-170} y={-600} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={40} fill="#B0122C">
              i
            </text>
            <text x={24} y={-596} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={56} fill="#fff">
              ENQUIRY
            </text>
          </g>
        </svg>
      </div>
      {children}
      <div style={box}>
        <svg width={W + 80 * s} height={680 * s} viewBox={`-270 -680 540 680`} style={{overflow: 'visible'}}>
          {/* desk front */}
          <rect x={-250} y={-226} width={500} height={34} rx={10} fill="#E0A066" stroke={OUT} strokeWidth={SW} />
          <rect x={-232} y={-194} width={464} height={194} rx={10} fill="#C9783F" stroke={OUT} strokeWidth={SW} />
          {[-150, 0, 150].map((px) => (
            <rect key={px} x={px - 60} y={-170} width={120} height={146} rx={10} fill="#B5662F" stroke={OUT} strokeWidth={4} />
          ))}
          {/* bell */}
          <g transform={`translate(-170 -226) rotate(${Math.sin(frame * 1.6) * 14 * ring})`}>
            <path d="M-26,0 Q-26,-34 0,-36 Q26,-34 26,0 Z" fill="#F2C14E" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            <circle cx={0} cy={-40} r={6} fill="#F2C14E" stroke={OUT} strokeWidth={4} />
            <rect x={-32} y={-4} width={64} height={8} rx={4} fill="#4A4560" stroke={OUT} strokeWidth={3} />
          </g>
          {ring > 0 ? <path d="M-212,-300 L-226,-320 M-170,-290 L-170,-318 M-128,-300 L-114,-320" stroke={OUT} strokeWidth={5} strokeLinecap="round" opacity={ring} /> : null}
          {/* ticket tray */}
          <rect x={110} y={-246} width={110} height={22} rx={6} fill="#8C8399" stroke={OUT} strokeWidth={4} />
        </svg>
        {tag ? (
          <div style={{position: 'absolute', left: 0, right: 0, top: 680 * s - 140 * s, textAlign: 'center'}}>
            <span style={{display: 'inline-block', background: '#3D7BFF', color: '#fff', border: `5px solid ${OUT}`, borderRadius: 999, padding: '2px 22px', fontFamily: HEAD, fontWeight: 700, fontSize: 34, boxShadow: `0 6px 0 ${OUT}`}}>{tag}</span>
          </div>
        ) : null}
      </div>
    </>
  );
};

/** Hanging platform board: "Platform N" header, a path line and what serves it. (x = centre, y = top). */
export const PlatformBoard: React.FC<{at: number; until?: number; x: number; y: number; w?: number; n: number; path?: string; kind: string; hl?: number; accent?: string}> = ({at: a, until, x, y, w = 260, n, path, kind, hl = -100, accent = '#FFD84A'}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a, until);
  if (sx <= 0.01) return null;
  const glow = bump(frame, hl, 20);
  const swing = Math.sin(frame / 16 + n) * 1.5;
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y, width: w, transform: `scale(${sx * (1 + 0.08 * glow)}, ${sy * (1 + 0.08 * glow)}) rotate(${swing}deg)`, transformOrigin: '50% 0%'}}>
      <div style={{position: 'absolute', left: w * 0.2, top: -34, width: 5, height: 34, background: OUT}} />
      <div style={{position: 'absolute', left: w * 0.8 - 5, top: -34, width: 5, height: 34, background: OUT}} />
      <div style={{border: `${SW}px solid ${OUT}`, borderRadius: 18, overflow: 'hidden', boxShadow: glow > 0 ? `0 0 ${30 * glow}px ${accent}, 0 8px 0 ${OUT}` : `0 8px 0 ${OUT}`, background: '#FFFDF2'}}>
        <div style={{background: '#1F5C4A', color: accent, fontFamily: HEAD, fontWeight: 700, fontSize: 30, textAlign: 'center', padding: '4px 0'}}>Platform {n}</div>
        {path ? <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 28, color: '#B0122C', textAlign: 'center', paddingTop: 6}}>{path}</div> : null}
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 28, color: OUT, textAlign: 'center', padding: path ? '0 0 8px' : '8px 0'}}>{kind}</div>
      </div>
    </div>
  );
};

/** Magnifying glass centred at (x, y). */
export const Magnifier: React.FC<{x: number; y: number; r?: number; rot?: number}> = ({x, y, r = 56, rot = 35}) => (
  <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <rect x={-12} y={r} width={24} height={r * 1.2} rx={10} fill="#7A4A2A" stroke={OUT} strokeWidth={5} />
      <circle r={r} fill="rgba(210,245,255,0.35)" stroke={OUT} strokeWidth={10} />
      <circle r={r} fill="none" stroke="#F2C14E" strokeWidth={4} />
      <path d={`M${-r * 0.55},${-r * 0.3} Q${-r * 0.45},${-r * 0.6} ${-r * 0.1},${-r * 0.62}`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" />
    </g>
  </svg>
);
