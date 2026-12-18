import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {HEAD, MONO} from '../../../common';
import {prog} from '../../kit';
import {OUT, SW, squash} from '../Toon';

/**
 * AWS Networking #5 (VPC Peering vs Transit Gateway) cast and world.
 * Farhan: platform-team tech lead, 30s, tall, neat beard, short side-parted hair, olive bomber jacket, tablet.
 * Gurpreet: jolly bus-stand conductor, 40s, bright pink patka, khaki uniform, ticket punch, leather cash bag, whistle.
 * World: a toy-town map from above. Town islands (VPCs) in a sea, roads (peering), buses (packets),
 * a grand central bus stand (Transit Gateway), an on-premises office. Absolute-frame driven.
 */

const MOUTH = '#7E2340';
type Win = [number, number];
const inWin = (frame: number, w?: Win[]) => !!w?.some(([a, b]) => frame >= a && frame < b);
const talkOpen = (frame: number, seed: number) => Math.max(0, Math.min(1, 0.45 + 0.55 * Math.sin(frame * 1.15 + seed) * Math.abs(Math.sin(frame * 0.37 + seed))));
export const ease = (v: number) => v * v * (3 - 2 * v);
export const txt = (size: number, color = OUT): React.CSSProperties => ({fontFamily: HEAD, fontWeight: 700, fontSize: size, color, lineHeight: 1.12});
export type Pt = [number, number];

const Limb: React.FC<{d: string; color: string; w?: number}> = ({d, color, w = 26}) => (
  <>
    <path d={d} stroke={OUT} strokeWidth={w + SW * 2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d={d} stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </>
);

/** Feet at (x, y); figure about 640 px tall at s = 1. */
const Rig: React.FC<{x: number; y: number; s: number; enter?: number; until?: number; mirror?: boolean; seed: number; hop?: number; children: (frame: number) => React.ReactNode}> = ({x, y, s, enter, until, mirror, seed, hop = 0, children}) => {
  const frame = useCurrentFrame();
  const [ex, ey] = enter !== undefined ? squash(frame, enter, until) : until !== undefined ? squash(frame, -100, until) : [1, 1];
  if (ex <= 0.001) return null;
  const breathe = 1 + 0.014 * Math.sin(frame / 11 + seed);
  const bob = Math.sin(frame / 9 + seed * 1.7) * 3 - hop * 40;
  return (
    <div style={{position: 'absolute', left: x - 180 * s, top: y - 670 * s, width: 360 * s, height: 680 * s, transform: mirror ? 'scaleX(-1)' : undefined}}>
      <svg width={360 * s} height={680 * s} viewBox="-60 -80 360 680" style={{overflow: 'visible'}}>
        <ellipse cx={120} cy={588} rx={92 * ex * (1 - hop * 0.3)} ry={14} fill="rgba(43,34,51,0.25)" />
        <g transform={`translate(120 588) scale(${ex} ${ey * breathe}) translate(-120 ${-588 + bob})`}>{children(frame)}</g>
      </svg>
    </div>
  );
};

type P = {x: number; y: number};
const lerpP = (a: P, b: P, t: number): P => ({x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t});
const pointArm = (S: P, deg: number, len: number): [P, P] => {
  const r = (deg * Math.PI) / 180;
  const H = {x: S.x + Math.cos(r) * len, y: S.y + Math.sin(r) * len};
  const E = {x: S.x + Math.cos(r) * len * 0.5 + Math.sin(r) * 10, y: S.y + Math.sin(r) * len * 0.5 - Math.cos(r) * 10 + 8};
  return [E, H];
};

// ------------------------------------------------------------------ Farhan
export type FMood = 'smile' | 'stressed' | 'shocked' | 'relieved' | 'think';
export type FarhanProps = {
  x: number;
  y: number;
  s?: number;
  mood?: FMood;
  talk?: Win[];
  /** Holds his tablet at the chest; screen shows a network sketch (red when stressed). */
  tablet?: boolean;
  point?: number;
  pointDeg?: number;
  wave?: boolean;
  cheer?: number;
  /** 0..1 both hands clutch his head. */
  clutch?: number;
  sweat?: boolean;
  hop?: number;
  enter?: number;
  until?: number;
  mirror?: boolean;
  look?: 'left' | 'right' | 'up' | 'down';
};

const FH = {skin: '#D29A72', skin2: '#B27A52', hair: '#1F1716', beard: '#2A1D19', jacket: '#6F7F3A', jacket2: '#56652A', rib: '#3D4620', zip: '#C9C2A8', tee: '#F2EEE4', jeans: '#2F3A5A', shoe: '#7A4A2A', tab: '#2B2E3A'};

export const Farhan: React.FC<FarhanProps> = (p) => {
  const s = p.s ?? 1;
  const mood = p.mood ?? 'smile';
  const seed = 3.1;
  return (
    <Rig x={p.x} y={p.y} s={s} enter={p.enter} until={p.until} mirror={p.mirror} seed={seed} hop={p.hop}>
      {(frame) => {
        const blink = (frame + 23) % 97 < 4;
        const talking = inWin(frame, p.talk);
        const mo = talking ? talkOpen(frame, seed) : 0;
        const lx = p.look === 'left' ? -4 : p.look === 'right' ? 4 : 0;
        const ly = p.look === 'up' ? -4 : p.look === 'down' || p.tablet ? 3 : 0;
        const SL = {x: 70, y: 200};
        const SR = {x: 170, y: 200};
        let EL: P = {x: 50, y: 290};
        let HL: P = {x: 56, y: 366};
        let ER: P = {x: 190, y: 290};
        let HR: P = {x: 184, y: 366};
        if (p.tablet) {
          EL = {x: 40, y: 290};
          HL = {x: 70, y: 300};
          ER = {x: 200, y: 290};
          HR = {x: 172, y: 300};
        }
        const pt = p.point ?? 0;
        if (pt > 0) {
          const [E, H] = pointArm(SR, p.pointDeg ?? -40, 160);
          ER = lerpP(ER, E, pt);
          HR = lerpP(HR, H, pt);
        }
        if (p.wave) {
          const w = Math.sin(frame / 3.4) * 18;
          ER = {x: 218, y: 156};
          HR = {x: 234 + w, y: 76};
        }
        const ch = p.cheer ?? 0;
        if (ch > 0) {
          ER = lerpP(ER, {x: 214, y: 124}, ch);
          HR = lerpP(HR, {x: 236 + Math.sin(frame / 4) * 6, y: 40}, ch);
          EL = lerpP(EL, {x: 26, y: 124}, ch);
          HL = lerpP(HL, {x: 4 - Math.sin(frame / 4) * 6, y: 40}, ch);
        }
        const cl = p.clutch ?? 0;
        if (cl > 0) {
          const sh = Math.sin(frame / 2.5) * 3 * cl;
          EL = lerpP(EL, {x: 10, y: 150}, cl);
          HL = lerpP(HL, {x: 62 + sh, y: 64}, cl);
          ER = lerpP(ER, {x: 230, y: 150}, cl);
          HR = lerpP(HR, {x: 178 - sh, y: 64}, cl);
        }
        const arm = (S: P, E: P, H: P, key: string, finger?: boolean) => (
          <g key={key}>
            <Limb d={`M${S.x},${S.y} Q${E.x},${E.y} ${H.x},${H.y - 12}`} color={FH.jacket} w={32} />
            <circle cx={H.x + (S.x - H.x) * 0.1} cy={H.y - 14 + (S.y - H.y) * 0.1} r={17} fill={FH.rib} stroke={OUT} strokeWidth={4} />
            {finger ? <Limb d={`M${H.x},${H.y} L${H.x + (H.x - S.x) * 0.16},${H.y + (H.y - S.y) * 0.16}`} color={FH.skin} w={8} /> : null}
            <circle cx={H.x} cy={H.y} r={15} fill={FH.skin} stroke={OUT} strokeWidth={5} />
          </g>
        );
        const wide = mood === 'shocked';
        const happyEyes = mood === 'relieved';
        const eye = (cx: number) =>
          happyEyes ? (
            <path key={cx} d={`M${cx - 11},${96} Q${cx},${84} ${cx + 11},${96}`} stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />
          ) : blink ? (
            <path key={cx} d={`M${cx - 10},${94} Q${cx},${100} ${cx + 10},${94}`} stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />
          ) : (
            <g key={cx}>
              <ellipse cx={cx} cy={94} rx={wide ? 13 : 10} ry={wide ? 14 : 10} fill="#fff" stroke={OUT} strokeWidth={4} />
              <circle cx={cx + lx} cy={96 + ly} r={wide ? 5 : 5.5} fill={OUT} />
              <circle cx={cx + lx + 2} cy={93 + ly} r={2} fill="#fff" />
            </g>
          );
        const brows =
          mood === 'stressed' ? (
            <path d="M84,76 Q96,70 108,80 M132,80 Q144,70 156,76" stroke={FH.hair} strokeWidth={8} fill="none" strokeLinecap="round" />
          ) : mood === 'shocked' ? (
            <path d="M82,66 Q96,58 110,64 M130,64 Q144,58 158,66" stroke={FH.hair} strokeWidth={8} fill="none" strokeLinecap="round" />
          ) : mood === 'think' ? (
            <path d="M84,70 Q96,60 110,68 M130,76 Q144,74 156,78" stroke={FH.hair} strokeWidth={8} fill="none" strokeLinecap="round" />
          ) : (
            <path d="M84,76 Q96,68 110,74 M130,74 Q144,68 156,76" stroke={FH.hair} strokeWidth={8} fill="none" strokeLinecap="round" />
          );
        const mouth = () => {
          if (talking) return <ellipse cx={120} cy={140} rx={11 + mo * 2} ry={3 + mo * 9} fill={MOUTH} stroke={OUT} strokeWidth={4} />;
          if (mood === 'shocked') return <ellipse cx={120} cy={142} rx={10} ry={13} fill={MOUTH} stroke={OUT} strokeWidth={4} />;
          if (mood === 'stressed') return <path d="M104,142 q4,-5 8,0 q4,5 8,0 q4,-5 8,0 q4,5 8,0" stroke={OUT} strokeWidth={4.5} fill="none" strokeLinecap="round" />;
          if (mood === 'relieved')
            return (
              <g>
                <path d="M102,134 Q120,164 138,134 Z" fill={MOUTH} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
                <path d="M107,136 L133,136 L131,142 L109,142 Z" fill="#fff" />
              </g>
            );
          if (mood === 'think') return <path d="M108,142 Q118,138 132,144" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />;
          return <path d="M104,136 Q120,150 136,136" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />;
        };
        const sweatY = ((frame * 2) % 60) / 60;
        const red = mood === 'stressed' || mood === 'shocked';
        return (
          <g>
            {/* legs + shoes */}
            <Limb d="M100,400 L96,562" color={FH.jeans} w={32} />
            <Limb d="M140,400 L146,562" color={FH.jeans} w={32} />
            <path d="M62,586 Q64,560 96,556 Q114,558 118,586 Z" fill={FH.shoe} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            <path d="M122,586 Q126,558 150,556 Q178,560 180,586 Z" fill={FH.shoe} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            {/* bomber jacket */}
            <path d="M64,196 Q120,178 176,196 L190,396 Q120,410 50,396 Z" fill={FH.jacket} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M52,386 Q120,400 188,386 L190,414 Q120,428 50,414 Z" fill={FH.rib} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            {[66, 86, 106, 126, 146, 166].map((xx) => (
              <line key={xx} x1={xx} y1={394} x2={xx} y2={418} stroke="#2E3418" strokeWidth={3} />
            ))}
            <path d="M120,192 L120,392" stroke={FH.zip} strokeWidth={5} />
            <rect x={114} y={240} width={12} height={20} rx={3} fill={FH.zip} stroke={OUT} strokeWidth={3} />
            <path d="M76,300 L100,296 M140,296 L164,300" stroke={FH.jacket2} strokeWidth={6} strokeLinecap="round" />
            {/* collar rib + neck */}
            <rect x={106} y={146} width={28} height={44} fill={FH.skin} stroke={OUT} strokeWidth={5} />
            <path d="M90,190 Q120,206 150,190 L146,178 Q120,192 94,178 Z" fill={FH.rib} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
            {/* head: longer face */}
            <ellipse cx={68} cy={100} rx={10} ry={14} fill={FH.skin} stroke={OUT} strokeWidth={4.5} />
            <ellipse cx={172} cy={100} rx={10} ry={14} fill={FH.skin} stroke={OUT} strokeWidth={4.5} />
            <ellipse cx={120} cy={92} rx={52} ry={64} fill={FH.skin} stroke={OUT} strokeWidth={SW} />
            {/* neat beard + moustache */}
            <path d="M70,104 Q72,150 96,164 Q120,176 144,164 Q168,150 170,104 Q164,128 150,132 Q120,124 90,132 Q76,128 70,104 Z" fill={FH.beard} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            <path d="M98,128 Q120,120 142,128 Q132,134 120,130 Q108,134 98,128 Z" fill={FH.beard} />
            <ellipse cx={120} cy={141} rx={18} ry={9} fill={FH.skin} />
            {mouth()}
            {/* hair: short with side part */}
            <path d="M66,90 Q60,30 112,22 Q170,18 176,74 Q172,92 170,96 Q164,60 138,50 Q110,58 82,54 Q70,70 70,96 Z" fill={FH.hair} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M90,30 Q86,44 84,56" stroke="#5A4440" strokeWidth={4} fill="none" strokeLinecap="round" />
            <path d="M100,36 Q130,26 160,46" stroke="#3A2C29" strokeWidth={4} fill="none" strokeLinecap="round" />
            {brows}
            {eye(98)}
            {eye(142)}
            <path d="M118,100 Q112,116 122,118" stroke={FH.skin2} strokeWidth={4.5} fill="none" strokeLinecap="round" />
            {p.sweat || mood === 'stressed' ? <path d={`M172,${54 + sweatY * 30} q-9,14 0,20 q9,-6 0,-20 Z`} fill="#8FD3FF" stroke={OUT} strokeWidth={3} opacity={1 - sweatY * 0.6} /> : null}
            {/* arms + tablet */}
            {arm(SL, EL, HL, 'l')}
            {p.tablet ? (
              <g transform={`rotate(${Math.sin(frame / 14) * 1.5} 120 280)`}>
                <rect x={50} y={226} width={140} height={100} rx={12} fill={FH.tab} stroke={OUT} strokeWidth={SW} />
                <rect x={60} y={236} width={120} height={80} rx={6} fill={red ? '#FFDAD4' : '#D6F2FF'} />
                {[
                  [80, 256],
                  [160, 256],
                  [80, 298],
                  [160, 298],
                  [120, 276],
                ].map(([cx, cy], i) => (
                  <circle key={i} cx={cx} cy={cy} r={7} fill={red ? '#FF5D73' : '#3FA9D6'} stroke={OUT} strokeWidth={2} />
                ))}
                <path d={red ? 'M80,256 L160,298 M160,256 L80,298 M80,256 L160,256 M80,298 L160,298 M80,256 L80,298 M160,256 L160,298' : 'M80,256 L120,276 L160,256 M80,298 L120,276 L160,298'} stroke={OUT} strokeWidth={2.5} />
              </g>
            ) : null}
            {arm(SR, ER, HR, 'r', pt > 0.5)}
          </g>
        );
      }}
    </Rig>
  );
};

// ------------------------------------------------------------------ Gurpreet
export type GMood = 'smile' | 'laugh' | 'proud' | 'wow';
export type GurpreetProps = {
  x: number;
  y: number;
  s?: number;
  mood?: GMood;
  talk?: Win[];
  /** Blowing her whistle (hand at mouth, cheeks puffed, sound lines). */
  whistle?: boolean;
  /** Ticket punch in her right hand, clicking. */
  punch?: boolean;
  point?: number;
  pointDeg?: number;
  thumb?: number;
  wave?: boolean;
  hop?: number;
  enter?: number;
  until?: number;
  mirror?: boolean;
  look?: 'left' | 'right' | 'up';
};

const GP = {skin: '#A86E4B', skin2: '#8A5536', patka: '#FF3E9A', patka2: '#D21F78', patka3: '#FF8CC4', khaki: '#C9A866', khaki2: '#A8874A', trouser: '#B39253', bag: '#8A4F2A', bag2: '#6B3A1C', hair: '#241815', silver: '#D9DEE8', shoe: '#3B2A22'};

export const Gurpreet: React.FC<GurpreetProps> = (p) => {
  const s = p.s ?? 1;
  const mood = p.mood ?? 'smile';
  const seed = 7.7;
  return (
    <Rig x={p.x} y={p.y} s={s} enter={p.enter} until={p.until} mirror={p.mirror} seed={seed} hop={p.hop}>
      {(frame) => {
        const blink = (frame + 51) % 83 < 4;
        const talking = inWin(frame, p.talk);
        const mo = talking ? talkOpen(frame, seed) : 0;
        const lx = p.look === 'left' ? -4 : p.look === 'right' ? 4 : 0;
        const ly = p.look === 'up' ? -4 : 0;
        const SL = {x: 52, y: 262};
        const SR = {x: 188, y: 262};
        let EL: P = {x: 26, y: 330};
        let HL: P = {x: 34, y: 400};
        let ER: P = {x: 214, y: 330};
        let HR: P = {x: 206, y: 400};
        if (p.punch) {
          ER = {x: 224, y: 330};
          HR = {x: 196, y: 318};
        }
        const pt = p.point ?? 0;
        if (pt > 0) {
          const [E, H] = pointArm(SR, p.pointDeg ?? -40, 150);
          ER = lerpP(ER, E, pt);
          HR = lerpP(HR, H, pt);
        }
        const th = p.thumb ?? 0;
        if (th > 0) {
          ER = lerpP(ER, {x: 236, y: 300}, th);
          HR = lerpP(HR, {x: 210, y: 250}, th);
        }
        if (p.wave) {
          const w = Math.sin(frame / 3.6 + 1) * 18;
          ER = {x: 236, y: 210};
          HR = {x: 250 + w, y: 136};
        }
        if (p.whistle) {
          EL = {x: 30, y: 250};
          HL = {x: 104, y: 186};
        }
        const arm = (S: P, E: P, H: P, key: string, finger?: boolean) => (
          <g key={key}>
            <Limb d={`M${S.x},${S.y} Q${E.x},${E.y} ${H.x},${H.y - 10}`} color={GP.khaki} w={34} />
            {finger ? <Limb d={`M${H.x},${H.y} L${H.x + (H.x - S.x) * 0.15},${H.y + (H.y - S.y) * 0.15}`} color={GP.skin} w={9} /> : null}
            <circle cx={H.x} cy={H.y} r={17} fill={GP.skin} stroke={OUT} strokeWidth={5} />
          </g>
        );
        const happy = mood === 'laugh' || mood === 'proud';
        const eye = (cx: number) =>
          happy ? (
            <path key={cx} d={`M${cx - 11},${152} Q${cx},${138} ${cx + 11},${152}`} stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />
          ) : blink ? (
            <path key={cx} d={`M${cx - 10},${148} Q${cx},${154} ${cx + 10},${148}`} stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />
          ) : (
            <g key={cx}>
              <circle cx={cx} cy={148} r={mood === 'wow' ? 12 : 10} fill="#fff" stroke={OUT} strokeWidth={4} />
              <circle cx={cx + lx} cy={149 + ly} r={5.5} fill="#3B2216" />
              <circle cx={cx + lx} cy={149 + ly} r={2.6} fill={OUT} />
              <circle cx={cx + lx + 2} cy={146 + ly} r={2} fill="#fff" />
            </g>
          );
        const puff = p.whistle ? 1 : 0;
        const punchClick = p.punch ? Math.max(0, Math.sin(frame / 3)) : 0;
        return (
          <g>
            {/* trousers + shoes: shorter, sturdier figure */}
            <Limb d="M96,440 L92,560" color={GP.trouser} w={44} />
            <Limb d="M144,440 L148,560" color={GP.trouser} w={44} />
            <path d="M56,588 L60,560 L114,560 L118,588 Z" fill={GP.shoe} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            <path d="M122,588 L126,560 L180,560 L184,588 Z" fill={GP.shoe} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            {/* khaki uniform shirt, round belly */}
            <path d="M48,262 Q120,236 192,262 Q214,360 200,452 Q120,474 40,452 Q26,360 48,262 Z" fill={GP.khaki} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M120,250 L120,452" stroke={GP.khaki2} strokeWidth={4} />
            {[290, 330, 370, 410].map((yy) => (
              <circle key={yy} cx={120} cy={yy} r={4.5} fill="#7A5E2C" />
            ))}
            <rect x={140} y={296} width={40} height={34} rx={4} fill={GP.khaki2} stroke={OUT} strokeWidth={3.5} />
            <rect x={148} y={300} width={24} height={10} rx={2} fill="#4D8DFF" stroke={OUT} strokeWidth={2} />
            {/* epaulettes */}
            <rect x={44} y={250} width={44} height={14} rx={5} fill={GP.khaki2} stroke={OUT} strokeWidth={3.5} transform="rotate(-14 66 257)" />
            <rect x={152} y={250} width={44} height={14} rx={5} fill={GP.khaki2} stroke={OUT} strokeWidth={3.5} transform="rotate(14 174 257)" />
            {/* leather cash bag on cross strap */}
            <path d="M176,250 L60,430" stroke={GP.bag2} strokeWidth={14} strokeLinecap="round" />
            <path d="M176,250 L60,430" stroke={GP.bag} strokeWidth={8} strokeLinecap="round" />
            <g transform={`rotate(${Math.sin(frame / 9) * 3} 60 400)`}>
              <rect x={14} y={400} width={92} height={70} rx={12} fill={GP.bag} stroke={OUT} strokeWidth={SW} />
              <path d="M14,414 Q60,448 106,414 L106,410 Q106,400 94,400 L26,400 Q14,400 14,410 Z" fill={GP.bag2} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
              <rect x={52} y={426} width={16} height={14} rx={3} fill="#F2C14E" stroke={OUT} strokeWidth={3} />
              <text x={60} y={462} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={18} fill="#F2C14E">
                ₹
              </text>
            </g>
            {/* neck + whistle cord */}
            <rect x={104} y={204} width={32} height={46} fill={GP.skin} stroke={OUT} strokeWidth={5} />
            <path d="M104,232 Q120,262 136,232" stroke="#FF3E9A" strokeWidth={4} fill="none" />
            {!p.whistle ? (
              <g transform="translate(120 262)">
                <rect x={-12} y={-4} width={24} height={14} rx={6} fill={GP.silver} stroke={OUT} strokeWidth={3} />
              </g>
            ) : null}
            {/* round face */}
            <circle cx={60} cy={156} r={12} fill={GP.skin} stroke={OUT} strokeWidth={4.5} />
            <circle cx={180} cy={156} r={12} fill={GP.skin} stroke={OUT} strokeWidth={4.5} />
            <circle cx={60} cy={172} r={5} fill="#F2C14E" stroke={OUT} strokeWidth={2} />
            <circle cx={180} cy={172} r={5} fill="#F2C14E" stroke={OUT} strokeWidth={2} />
            <ellipse cx={120} cy={154} rx={62 + puff * 4} ry={60} fill={GP.skin} stroke={OUT} strokeWidth={SW} />
            <path d="M64,118 Q66,140 70,156 M176,118 Q174,140 170,156" stroke={GP.hair} strokeWidth={10} fill="none" strokeLinecap="round" />
            <ellipse cx={86} cy={176} rx={14 + puff * 6} ry={8 + puff * 5} fill="#E8706A" opacity={0.55} />
            <ellipse cx={154} cy={176} rx={14 + puff * 6} ry={8 + puff * 5} fill="#E8706A" opacity={0.55} />
            <path d="M84,128 Q96,120 110,126 M130,126 Q144,120 156,128" stroke={GP.hair} strokeWidth={7} fill="none" strokeLinecap="round" />
            {eye(97)}
            {eye(143)}
            {happy ? <path d="M78,154 l-8,3 M162,154 l8,3" stroke={OUT} strokeWidth={3} strokeLinecap="round" /> : null}
            <ellipse cx={120} cy={168} rx={11} ry={9} fill={GP.skin2} stroke={OUT} strokeWidth={4} />
            {p.whistle ? (
              <g transform={`translate(122 196) rotate(${Math.sin(frame) * 4})`}>
                <rect x={-4} y={-10} width={52} height={20} rx={8} fill={GP.silver} stroke={OUT} strokeWidth={4} />
                <circle cx={36} cy={0} r={5} fill={OUT} />
                {[0, 1, 2].map((i) => (
                  <path key={i} d={`M${62 + ((frame * 3 + i * 10) % 30)},${-24 + i * 18} l18,${-8 + i * 8}`} stroke={OUT} strokeWidth={5} strokeLinecap="round" />
                ))}
              </g>
            ) : talking ? (
              <ellipse cx={120} cy={196} rx={14} ry={3 + mo * 11} fill={MOUTH} stroke={OUT} strokeWidth={4} />
            ) : mood === 'laugh' ? (
              <g>
                <path d="M96,188 Q120,226 144,188 Z" fill={MOUTH} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
                <path d="M102,190 L138,190 L136,197 L104,197 Z" fill="#fff" />
              </g>
            ) : mood === 'wow' ? (
              <ellipse cx={120} cy={198} rx={10} ry={12} fill={MOUTH} stroke={OUT} strokeWidth={4} />
            ) : (
              <path d="M100,190 Q120,208 140,190" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />
            )}
            {/* bright pink patka: layered dome over the head */}
            <path d="M58,128 Q50,40 120,30 Q190,40 182,128 Q170,104 120,100 Q70,104 58,128 Z" fill={GP.patka} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M66,104 Q120,70 174,104" stroke={GP.patka2} strokeWidth={6} fill="none" strokeLinecap="round" />
            <path d="M72,78 Q120,48 168,78" stroke={GP.patka2} strokeWidth={6} fill="none" strokeLinecap="round" />
            <path d="M96,48 Q110,38 128,38" stroke={GP.patka3} strokeWidth={6} fill="none" strokeLinecap="round" />
            <circle cx={120} cy={26} r={14} fill={GP.patka} stroke={OUT} strokeWidth={5} />
            {/* arms */}
            {arm(SL, EL, HL, 'l')}
            {arm(SR, ER, HR, 'r', pt > 0.5)}
            {th > 0.3 ? <Limb d={`M${HR.x - 2},${HR.y - 10} L${HR.x - 2},${HR.y - 32}`} color={GP.skin} w={10} /> : null}
            {p.punch ? (
              <g transform={`translate(${HR.x + 6} ${HR.y - 30}) rotate(-20)`}>
                <path d={`M-6,0 L44,${-6 - punchClick * 8} L46,${4 - punchClick * 8} L-4,14 Z`} fill={GP.silver} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
                <path d="M-6,14 L44,22 L42,32 L-8,26 Z" fill={GP.silver} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
                <rect x={38} y={-2} width={22} height={34} rx={3} fill="#FFE07A" stroke={OUT} strokeWidth={3} transform="rotate(8 49 15)" />
              </g>
            ) : null}
          </g>
        );
      }}
    </Rig>
  );
};

// ------------------------------------------------------------------ world: sea + town islands
export const TEAMS = [
  {name: 'Payments', cidr: '10.1.0.0/16', roof: '#FF7B72'},
  {name: 'HR', cidr: '10.2.0.0/16', roof: '#FFB938'},
  {name: 'Analytics', cidr: '10.3.0.0/16', roof: '#C9B5FF'},
  {name: 'Search', cidr: '10.4.0.0/16', roof: '#8FD3FF'},
  {name: 'Orders', cidr: '10.5.0.0/16', roof: '#FF8FB8'},
  {name: 'Mobile', cidr: '10.6.0.0/16', roof: '#7CE0A3'},
  {name: 'Data', cidr: '10.7.0.0/16', roof: '#FFD84A'},
  {name: 'Billing', cidr: '10.8.0.0/16', roof: '#FF9E5A'},
  {name: 'Auth', cidr: '10.9.0.0/16', roof: '#6FA8FF'},
  {name: 'Shared', cidr: '10.10.0.0/16', roof: '#E58BFF'},
];

/** Ring of 10 islands (ellipse), first at top-left, clockwise. */
export const MAP = {cx: 540, cy: 720, rx: 300, ry: 330};
export const isle = (i: number, n = 10, m = MAP): Pt => {
  const ang = ((-108 + (360 / n) * i) * Math.PI) / 180;
  return [m.cx + Math.cos(ang) * m.rx, m.cy + Math.sin(ang) * m.ry];
};

/** Sea backdrop with drifting wave marks. */
export const Sea: React.FC<{tint?: number}> = ({tint = 0}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{backgroundImage: 'linear-gradient(180deg, #6FD3EA 0%, #4DB8DD 55%, #3AA0CF 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {Array.from({length: 34}).map((_, i) => {
          const x = ((i * 337 + frame * (0.6 + (i % 3) * 0.2)) % 1180) - 50;
          const y = ((i * 211) % 1800) + 60 + Math.sin(frame / 20 + i) * 6;
          return <path key={i} d={`M${x},${y} q14,-10 28,0 q14,10 28,0`} stroke="#E8FAFF" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.55} />;
        })}
      </svg>
      {tint > 0 ? <AbsoluteFill style={{background: `rgba(43,34,51,${tint})`}} /> : null}
    </AbsoluteFill>
  );
};

/** SVG text with a white halo for legibility on the map. */
export const SvgText: React.FC<{x: number; y: number; size: number; color?: string; halo?: string; anchor?: 'start' | 'middle' | 'end'; mono?: boolean; children: React.ReactNode; weight?: number}> = ({x, y, size, color = OUT, halo = '#fff', anchor = 'middle', mono, children, weight = 700}) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={mono ? MONO : HEAD} fontWeight={weight} fontSize={size} fill={color} stroke={halo} strokeWidth={size / 5} paintOrder="stroke fill" strokeLinejoin="round">
    {children}
  </text>
);

/** A little town island (one VPC). Centre (x, y), size r. Tag below with team name and CIDR. */
export const Isle: React.FC<{x: number; y: number; r?: number; name: string; cidr?: string; roof: string; enter?: number; until?: number; dim?: number; glow?: number; clash?: number; nameSize?: number; seed?: number; badge?: string}> = ({x, y, r = 52, name, cidr, roof, enter = -100, until, dim = 0, glow = 0, clash = 0, nameSize = 30, seed = 0, badge}) => {
  const frame = useCurrentFrame();
  const [sx, sy] = squash(frame, enter, until);
  if (sx <= 0.01) return null;
  const k = r / 52;
  const shake = clash > 0 ? Math.sin(frame * 1.7) * 5 * clash : 0;
  const bob = Math.sin(frame / 16 + seed) * 2;
  const tagW = Math.max(name.length * nameSize * 0.6, cidr ? cidr.length * 13 : 0) + 24;
  const tagH = cidr ? nameSize + 40 : nameSize + 16;
  return (
    <g transform={`translate(${x + shake} ${y + bob}) scale(${sx} ${sy})`} opacity={1 - dim * 0.7}>
      {glow > 0 ? <ellipse cx={0} cy={4} rx={r * 1.6} ry={r * 1.25} fill="#FFF27A" opacity={0.55 * glow} /> : null}
      <ellipse cx={0} cy={10 * k} rx={r * 1.3} ry={r * 0.98} fill="#F2D38C" stroke={OUT} strokeWidth={SW} />
      <ellipse cx={0} cy={2 * k} rx={r * 1.12} ry={r * 0.8} fill="#86D46E" stroke={OUT} strokeWidth={4} />
      {/* tiny houses */}
      {[
        [-26, -10],
        [4, -22],
        [26, 2],
      ].map(([hx, hy], i) => (
        <g key={i} transform={`translate(${hx * k} ${hy * k}) scale(${k})`}>
          <rect x={-11} y={-6} width={22} height={18} fill="#FFF8EE" stroke={OUT} strokeWidth={3} />
          <path d="M-15,-5 L0,-19 L15,-5 Z" fill={roof} stroke={OUT} strokeWidth={3} strokeLinejoin="round" />
          <rect x={-3} y={3} width={6} height={9} fill={OUT} />
        </g>
      ))}
      <g transform={`translate(${-6 * k} ${18 * k}) scale(${k})`}>
        <circle cx={0} cy={0} r={8} fill="#3FA34D" stroke={OUT} strokeWidth={3} />
      </g>
      {badge ? (
        <g transform={`translate(${-r * 1.05} ${-r * 0.75})`}>
          <circle cx={0} cy={0} r={28 * Math.max(1, k * 0.8)} fill={OUT} />
          <text x={0} y={12 * Math.max(1, k * 0.8)} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={36 * Math.max(1, k * 0.8)} fill="#FFD84A">
            {badge}
          </text>
        </g>
      ) : null}
      {/* tag */}
      <g transform={`translate(0 ${r * 0.98 + 4})`}>
        <rect x={-tagW / 2} y={0} width={tagW} height={tagH} rx={14} fill={clash > 0 ? '#FFE1DC' : '#fff'} stroke={clash > 0 ? '#E0314B' : OUT} strokeWidth={4} />
        <text x={0} y={nameSize + 2} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={nameSize} fill={OUT}>
          {name}
        </text>
        {cidr ? (
          <text x={0} y={nameSize + 31} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={26} fill={clash > 0 ? '#E0314B' : '#2F6BE0'}>
            {cidr}
          </text>
        ) : null}
      </g>
    </g>
  );
};

/** Point on a quadratic curve from a to b, bulging by `bend` px to the left of travel. */
export const qCtrl = (a: Pt, b: Pt, bend = 0): Pt => {
  const mx = (a[0] + b[0]) / 2;
  const my = (a[1] + b[1]) / 2;
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const L = Math.hypot(dx, dy) || 1;
  return [mx + (dy / L) * bend, my - (dx / L) * bend];
};
export const qPoint = (a: Pt, b: Pt, t: number, bend = 0): Pt => {
  const c = qCtrl(a, b, bend);
  const u = 1 - t;
  return [u * u * a[0] + 2 * u * t * c[0] + t * t * b[0], u * u * a[1] + 2 * u * t * c[1] + t * t * b[1]];
};

/** Road between two points, drawn up to t (0..1). Yellow centre dashes once complete. */
export const Road: React.FC<{a: Pt; b: Pt; t: number; bend?: number; w?: number; color?: string; dash?: boolean; opacity?: number}> = ({a, b, t, bend = 0, w = 26, color = '#8E8A9C', dash = true, opacity = 1}) => {
  const frame = useCurrentFrame();
  if (t <= 0) return null;
  const c = qCtrl(a, b, bend);
  const d = `M${a[0]},${a[1]} Q${c[0]},${c[1]} ${b[0]},${b[1]}`;
  const tt = Math.min(1, t);
  return (
    <g opacity={opacity}>
      <path d={d} pathLength={1} strokeDasharray={`${tt} 2`} stroke={OUT} strokeWidth={w + 10} fill="none" strokeLinecap="round" />
      <path d={d} pathLength={1} strokeDasharray={`${tt} 2`} stroke={color} strokeWidth={w} fill="none" strokeLinecap="round" />
      {dash && t >= 1 && w >= 14 ? <path d={d} stroke="#FFE45C" strokeWidth={Math.max(3, w / 6)} fill="none" strokeDasharray="14 14" strokeDashoffset={-frame * 0.8} /> : null}
    </g>
  );
};

/** Side-view toy bus (a packet). Centre (x, y). */
export const Bus: React.FC<{x: number; y: number; s?: number; color?: string; flip?: boolean; label?: string; stopped?: boolean; seed?: number}> = ({x, y, s = 1, color = '#FFC83D', flip, label, stopped, seed = 0}) => {
  const frame = useCurrentFrame();
  const bob = stopped ? 0 : Math.abs(Math.sin(frame / 3 + seed)) * -3;
  const spin = stopped ? 0 : frame * 12;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s})`}>
      <g transform={flip ? 'scale(-1 1)' : undefined}>
        <rect x={-46} y={-30} width={92} height={46} rx={12} fill={color} stroke={OUT} strokeWidth={5} />
        <rect x={-38} y={-22} width={18} height={16} rx={3} fill="#D6F2FF" stroke={OUT} strokeWidth={3} />
        <rect x={-16} y={-22} width={18} height={16} rx={3} fill="#D6F2FF" stroke={OUT} strokeWidth={3} />
        <rect x={6} y={-22} width={18} height={16} rx={3} fill="#D6F2FF" stroke={OUT} strokeWidth={3} />
        <path d="M28,-22 L40,-22 Q44,-22 44,-16 L44,-4 L28,-4 Z" fill="#D6F2FF" stroke={OUT} strokeWidth={3} />
        <rect x={-46} y={2} width={92} height={6} fill="rgba(43,34,51,0.2)" />
        <circle cx={44} cy={6} r={4} fill="#FFF6B0" stroke={OUT} strokeWidth={2} />
        {[-26, 24].map((wx) => (
          <g key={wx} transform={`translate(${wx} 16) rotate(${spin})`}>
            <circle r={10} fill={OUT} />
            <circle r={4} fill="#C0C6D0" />
            <rect x={-1.5} y={-9} width={3} height={6} fill="#C0C6D0" />
          </g>
        ))}
      </g>
      {label ? (
        <g transform="translate(0 -46)">
          <rect x={-label.length * 11 - 14} y={-34} width={label.length * 22 + 28} height={46} rx={23} fill="#fff" stroke={OUT} strokeWidth={4} />
          <text x={0} y={2} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={36} fill={OUT}>
            {label}
          </text>
        </g>
      ) : null}
    </g>
  );
};

/** Grand central bus stand (Transit Gateway). Centre (x, y). */
export const BusStand: React.FC<{x: number; y: number; s?: number; enter?: number; busy?: number}> = ({x, y, s = 1, enter = -100, busy = 0}) => {
  const frame = useCurrentFrame();
  const [sx, sy] = squash(frame, enter);
  if (sx <= 0.01) return null;
  const glow = 0.5 + 0.5 * Math.sin(frame / 8);
  return (
    <g transform={`translate(${x} ${y}) scale(${s * sx} ${s * sy})`}>
      <ellipse cx={0} cy={20} rx={190} ry={120} fill="#F2D38C" stroke={OUT} strokeWidth={SW} />
      <ellipse cx={0} cy={12} rx={172} ry={104} fill="#B9C3D6" stroke={OUT} strokeWidth={4} />
      {/* bays */}
      {[-110, -55, 0, 55, 110].map((bx, i) => (
        <rect key={i} x={bx - 20} y={38} width={40} height={52} rx={6} fill="#9AA3B8" stroke={OUT} strokeWidth={3} />
      ))}
      {/* building */}
      <rect x={-130} y={-50} width={260} height={84} rx={10} fill="#FFF8EE" stroke={OUT} strokeWidth={SW} />
      {[-96, -48, 0, 48, 96].map((wx) => (
        <rect key={wx} x={wx - 14} y={-30} width={28} height={30} rx={4} fill={busy > 0 ? `rgba(255,228,92,${0.5 + 0.5 * glow})` : '#D6F2FF'} stroke={OUT} strokeWidth={3} />
      ))}
      {/* striped canopy */}
      {Array.from({length: 8}).map((_, i) => (
        <path key={i} d={`M${-150 + i * 37.5},-58 L${-150 + (i + 1) * 37.5},-58 L${-150 + (i + 1) * 37.5},-44 Q${-150 + (i + 0.5) * 37.5},-30 ${-150 + i * 37.5},-44 Z`} fill={i % 2 ? '#fff' : '#FF3E9A'} stroke={OUT} strokeWidth={3.5} />
      ))}
      {/* signboard */}
      <rect x={-150} y={-132} width={300} height={70} rx={16} fill="#FFD84A" stroke={OUT} strokeWidth={SW} />
      <text x={0} y={-104} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={26} fill={OUT}>
        CENTRAL BUS STAND
      </text>
      <text x={0} y={-72} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={30} fill="#B0186A">
        Transit Gateway
      </text>
      {/* clock */}
      <g transform="translate(0 -152)">
        <circle r={20} fill="#fff" stroke={OUT} strokeWidth={4} />
        <line x1={0} y1={0} x2={Math.sin(frame / 10) * 13} y2={-Math.cos(frame / 10) * 13} stroke="#FF3E9A" strokeWidth={4} strokeLinecap="round" />
        <line x1={0} y1={0} x2={0} y2={-9} stroke={OUT} strokeWidth={4} strokeLinecap="round" />
      </g>
    </g>
  );
};

/** On-premises office building. Centre (x, y). */
export const Office: React.FC<{x: number; y: number; s?: number; enter?: number}> = ({x, y, s = 1, enter = -100}) => {
  const frame = useCurrentFrame();
  const [sx, sy] = squash(frame, enter);
  if (sx <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * sx} ${s * sy})`}>
      <rect x={-120} y={-10} width={240} height={86} rx={16} fill="#F2D38C" stroke={OUT} strokeWidth={5} />
      <rect x={-96} y={-74} width={192} height={110} rx={8} fill="#E9ECF5" stroke={OUT} strokeWidth={SW} />
      {[0, 1].map((r) =>
        [0, 1, 2, 3].map((c) => <rect key={`${r}${c}`} x={-80 + c * 42} y={-62 + r * 30} width={28} height={20} rx={3} fill={(r + c + Math.floor(frame / 20)) % 3 ? '#8FD3FF' : '#FFE45C'} stroke={OUT} strokeWidth={3} />),
      )}
      <rect x={-14} y={6} width={28} height={30} fill="#6B4A3A" stroke={OUT} strokeWidth={3} />
      <rect x={-130} y={40} width={260} height={42} rx={10} fill="#fff" stroke={OUT} strokeWidth={4} />
      <text x={0} y={72} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={32} fill={OUT}>
        Office (on-prem)
      </text>
    </g>
  );
};

/** Internet cloud (generic). */
export const NetCloud: React.FC<{x: number; y: number; s?: number; enter?: number; until?: number}> = ({x, y, s = 1, enter = -100, until}) => {
  const frame = useCurrentFrame();
  const [sx, sy] = squash(frame, enter, until);
  if (sx <= 0.01) return null;
  const dr = Math.sin(frame / 14) * 4;
  return (
    <g transform={`translate(${x + dr} ${y}) scale(${s * sx} ${s * sy})`}>
      <path d="M-110,30 Q-140,30 -136,0 Q-132,-30 -96,-26 Q-90,-66 -40,-62 Q-10,-96 36,-70 Q80,-84 96,-40 Q140,-40 136,0 Q136,30 104,30 Z" fill="#fff" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
      <text x={0} y={8} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={34} fill="#6A6F85">
        Internet
      </text>
    </g>
  );
};

/** Big red cross mark or green tick, popped at `at`. */
export const Mark: React.FC<{x: number; y: number; at: number; until?: number; ok?: boolean; s?: number}> = ({x, y, at: a, until, ok, s = 1}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a, until);
  if (sx <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * sx} ${s * sy}) rotate(${Math.sin(frame / 10) * 4})`}>
      <circle r={38} fill={ok ? '#3BC47A' : '#FF4D5E'} stroke={OUT} strokeWidth={SW} />
      {ok ? <path d="M-18,0 L-5,14 L20,-14" stroke="#fff" strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : <path d="M-15,-15 L15,15 M15,-15 L-15,15" stroke="#fff" strokeWidth={10} strokeLinecap="round" />}
    </g>
  );
};

/** Boom barrier (no through traffic). Pivot at (x, y); down = 0..1. */
export const Barrier: React.FC<{x: number; y: number; down: number; len?: number}> = ({x, y, down, len = 120}) => {
  const ang = -80 + 80 * down;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-12} y={-6} width={24} height={46} rx={4} fill="#5A6070" stroke={OUT} strokeWidth={4} />
      <g transform={`rotate(${ang})`}>
        <rect x={0} y={-9} width={len} height={18} rx={9} fill="#fff" stroke={OUT} strokeWidth={4} />
        {Array.from({length: Math.floor(len / 30)}).map((_, i) => (
          <rect key={i} x={10 + i * 30} y={-7} width={14} height={14} fill="#FF4D5E" />
        ))}
      </g>
      <circle r={9} fill="#FFD84A" stroke={OUT} strokeWidth={3} />
    </g>
  );
};

/** Gentle fade-in helper. */
export const fadeIn = (frame: number, a: number, len = 10) => prog(frame, a, len);
