import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {HEAD, MONO} from '../../../common';
import {bump, prog} from '../../kit';
import {OUT, SW, squash} from '../Toon';

/**
 * AWS Networking #1 (VPC) cast and world.
 * Kavya: startup founder, late 20s, short curly hair, denim jacket over a yellow kurti, nose stud, sticker laptop.
 * Raju: cheerful site supervisor, 40s, orange hard hat, hi-vis vest, moustache, measuring tape.
 * World: a tech park seen from above (AWS Region), Kavya's walled plot (VPC), a building cutaway
 * (floors = subnets, wings = AZs), corridor signboards (route tables), main door (Internet Gateway),
 * envelope packets. Absolute-frame driven.
 */

const MOUTH = '#7E2340';
type Win = [number, number];
const inWin = (frame: number, w?: Win[]) => !!w?.some(([a, b]) => frame >= a && frame < b);
const talkOpen = (frame: number, seed: number) => Math.max(0, Math.min(1, 0.45 + 0.55 * Math.sin(frame * 1.15 + seed) * Math.abs(Math.sin(frame * 0.37 + seed))));
export const rnd = (i: number) => {
  const v = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return v - Math.floor(v);
};
export const ease = (v: number) => v * v * (3 - 2 * v);
export const txt = (size: number, color = OUT): React.CSSProperties => ({fontFamily: HEAD, fontWeight: 700, fontSize: size, color, lineHeight: 1.12});

const Limb: React.FC<{d: string; color: string; w?: number}> = ({d, color, w = 26}) => (
  <>
    <path d={d} stroke={OUT} strokeWidth={w + SW * 2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d={d} stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </>
);

/** Feet at (x, y); figure ≈ 590 px tall at s = 1. */
const Rig: React.FC<{x: number; y: number; s: number; enter?: number; until?: number; opacity?: number; mirror?: boolean; seed: number; hop?: number; children: (frame: number) => React.ReactNode}> = ({x, y, s, enter, until, opacity = 1, mirror, seed, hop = 0, children}) => {
  const frame = useCurrentFrame();
  const [ex, ey] = enter !== undefined ? squash(frame, enter, until) : until !== undefined ? squash(frame, -100, until) : [1, 1];
  if (ex <= 0.001) return null;
  const breathe = 1 + 0.014 * Math.sin(frame / 11 + seed);
  const bob = Math.sin(frame / 9 + seed * 1.7) * 3 - hop * 40;
  return (
    <div style={{position: 'absolute', left: x - 180 * s, top: y - 670 * s, width: 360 * s, height: 680 * s, opacity, transform: mirror ? 'scaleX(-1)' : undefined}}>
      <svg width={360 * s} height={680 * s} viewBox="-60 -80 360 680" style={{overflow: 'visible'}}>
        <ellipse cx={120} cy={588} rx={92 * ex * (1 - hop * 0.3)} ry={14} fill="rgba(43,34,51,0.22)" />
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

// ------------------------------------------------------------------ Kavya
export type KMood = 'smile' | 'curious' | 'excited' | 'worried' | 'wow' | 'proud';
export type KavyaProps = {
  x: number;
  y: number;
  s?: number;
  mood?: KMood;
  talk?: Win[];
  /** Holding her sticker-covered laptop at the chest. */
  laptop?: boolean;
  /** 0..1 right arm points along pointDeg (screen degrees, 0 = right, -90 = up). */
  point?: number;
  pointDeg?: number;
  wave?: boolean;
  cheer?: number;
  hop?: number;
  enter?: number;
  until?: number;
  opacity?: number;
  mirror?: boolean;
  look?: 'left' | 'right' | 'up' | 'down';
};

const KV = {skin: '#C68E66', skin2: '#A9714E', hair: '#2A1A1E', denim: '#4A78C2', denim2: '#335CA3', stitch: '#A9C8F2', kurti: '#FFC83D', kurti2: '#E8742A', legs: '#2E6E73', gold: '#F2C14E'};

export const Kavya: React.FC<KavyaProps> = (p) => {
  const s = p.s ?? 1;
  const mood = p.mood ?? 'smile';
  const seed = 5.3;
  return (
    <Rig x={p.x} y={p.y} s={s} enter={p.enter} until={p.until} opacity={p.opacity} mirror={p.mirror} seed={seed} hop={p.hop}>
      {(frame) => {
        const blink = (frame + 41) % 101 < 4;
        const talking = inWin(frame, p.talk);
        const mo = talking ? talkOpen(frame, seed) : 0;
        const lx = p.look === 'left' ? -4 : p.look === 'right' ? 4 : 0;
        const ly = p.look === 'up' ? -4 : p.look === 'down' || p.laptop ? 3 : 0;
        const SL = {x: 70, y: 226};
        const SR = {x: 170, y: 226};
        let EL: P = {x: 52, y: 292};
        let HL: P = {x: 58, y: 354};
        let ER: P = {x: 188, y: 292};
        let HR: P = {x: 182, y: 354};
        if (p.laptop) {
          EL = {x: 44, y: 300};
          HL = {x: 70, y: 318};
          ER = {x: 196, y: 300};
          HR = {x: 170, y: 318};
        }
        const pt = p.point ?? 0;
        if (pt > 0) {
          const [E, H] = pointArm(SR, p.pointDeg ?? -40, 150);
          ER = lerpP(ER, E, pt);
          HR = lerpP(HR, H, pt);
        }
        if (p.wave) {
          const w = Math.sin(frame / 3.4) * 18;
          ER = {x: 216, y: 182};
          HR = {x: 232 + w, y: 104};
        }
        const ch = p.cheer ?? 0;
        if (ch > 0) {
          ER = lerpP(ER, {x: 214, y: 150}, ch);
          HR = lerpP(HR, {x: 236 + Math.sin(frame / 4) * 6, y: 70}, ch);
          EL = lerpP(EL, {x: 26, y: 150}, ch);
          HL = lerpP(HL, {x: 4 - Math.sin(frame / 4) * 6, y: 70}, ch);
        }
        const arm = (S: P, E: P, H: P, key: string, finger?: boolean) => (
          <g key={key}>
            <Limb d={`M${S.x},${S.y} Q${E.x},${E.y} ${H.x},${H.y - 10}`} color={KV.denim} w={30} />
            {finger ? <Limb d={`M${H.x},${H.y} L${H.x + (H.x - S.x) * 0.16},${H.y + (H.y - S.y) * 0.16}`} color={KV.skin} w={8} /> : null}
            <circle cx={H.x} cy={H.y} r={15} fill={KV.skin} stroke={OUT} strokeWidth={5} />
          </g>
        );
        const eyeOpen = !blink && mood !== 'proud';
        const eyeR = mood === 'wow' ? 15 : 12.5;
        const eye = (cx: number) =>
          eyeOpen ? (
            <g key={cx}>
              <ellipse cx={cx} cy={112} rx={eyeR * 0.9} ry={eyeR} fill="#fff" stroke={OUT} strokeWidth={4} />
              <circle cx={cx + lx} cy={114 + ly} r={eyeR * 0.55} fill="#3B2216" />
              <circle cx={cx + lx} cy={114 + ly} r={eyeR * 0.28} fill={OUT} />
              <circle cx={cx + lx + 3} cy={110 + ly} r={2.6} fill="#fff" />
              <path d={`M${cx + (cx < 120 ? -12 : 12)},${104} l${cx < 120 ? -7 : 7},-6`} stroke={OUT} strokeWidth={4} strokeLinecap="round" />
            </g>
          ) : mood === 'proud' ? (
            <path key={cx} d={`M${cx - 12},${116} Q${cx},${102} ${cx + 12},${116}`} stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />
          ) : (
            <path key={cx} d={`M${cx - 12},${112} Q${cx},${120} ${cx + 12},${112}`} stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />
          );
        const browY = mood === 'wow' || mood === 'excited' ? -8 : mood === 'curious' ? -4 : 0;
        const brows =
          mood === 'worried' ? (
            <path d="M84,90 Q96,84 110,92 M130,92 Q144,84 156,90" stroke={OUT} strokeWidth={6} fill="none" strokeLinecap="round" />
          ) : mood === 'curious' ? (
            <path d={`M84,${90 + browY} Q97,${80 + browY} 110,${88 + browY} M130,94 Q143,90 156,94`} stroke={OUT} strokeWidth={6} fill="none" strokeLinecap="round" />
          ) : (
            <path d={`M84,${92 + browY} Q97,${84 + browY} 110,${90 + browY} M130,${90 + browY} Q143,${84 + browY} 156,${92 + browY}`} stroke={OUT} strokeWidth={6} fill="none" strokeLinecap="round" />
          );
        const mouth = () => {
          if (talking)
            return (
              <g>
                <ellipse cx={120} cy={150} rx={12 + mo * 2} ry={3 + mo * 10} fill={MOUTH} stroke={OUT} strokeWidth={4} />
                {mo > 0.45 ? <ellipse cx={120} cy={155 + mo * 2} rx={6} ry={2.5 + mo * 1.5} fill="#FF7A8A" /> : null}
              </g>
            );
          if (mood === 'excited' || mood === 'proud')
            return (
              <g>
                <path d="M100,142 Q120,176 140,142 Z" fill={MOUTH} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
                <path d="M106,144 L134,144 L132,150 L108,150 Z" fill="#fff" />
              </g>
            );
          if (mood === 'wow') return <ellipse cx={120} cy={152} rx={11} ry={15} fill={MOUTH} stroke={OUT} strokeWidth={4.5} />;
          if (mood === 'curious') return <ellipse cx={126} cy={150} rx={7} ry={6} fill={MOUTH} stroke={OUT} strokeWidth={4} />;
          if (mood === 'worried') return <path d="M104,152 q4,-5 8,0 q4,5 8,0 q4,-5 8,0 q4,5 8,0" stroke={OUT} strokeWidth={4.5} fill="none" strokeLinecap="round" />;
          return <path d="M104,144 Q120,160 136,144" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />;
        };
        const curlsBack = Array.from({length: 11}).map((_, i) => {
          const a = ((-200 + i * 22) * Math.PI) / 180;
          return <circle key={i} cx={120 + Math.cos(a) * 54} cy={104 + Math.sin(a) * 52} r={22 + (i % 2) * 3} fill={KV.hair} stroke={OUT} strokeWidth={SW} />;
        });
        const fringe = [
          [84, 66, 17],
          [106, 56, 18],
          [131, 56, 18],
          [154, 66, 17],
          [70, 84, 14],
          [170, 84, 14],
        ];
        return (
          <g>
            {curlsBack}
            {/* legs + sneakers */}
            <Limb d="M100,420 L96,562" color={KV.legs} w={30} />
            <Limb d="M140,420 L146,562" color={KV.legs} w={30} />
            <path d="M68,584 Q70,560 96,558 Q112,560 116,584 Z" fill="#fff" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            <path d="M124,584 Q128,560 150,558 Q172,560 174,584 Z" fill="#fff" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            <path d="M74,576 L112,576 M130,576 L170,576" stroke="#E8475F" strokeWidth={5} />
            {/* kurti */}
            <path d="M72,214 Q120,200 168,214 L192,452 Q120,466 48,452 Z" fill={KV.kurti} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            {Array.from({length: 7}).map((_, i) => (
              <circle key={i} cx={64 + i * 19} cy={440 + Math.sin(i * 1.3) * 2} r={4.5} fill={KV.kurti2} />
            ))}
            <path d="M110,206 L120,250 L130,206" stroke={KV.kurti2} strokeWidth={4} fill="none" />
            {/* neck */}
            <rect x={108} y={156} width={24} height={44} fill={KV.skin} stroke={OUT} strokeWidth={5} />
            {/* denim jacket panels */}
            <path d="M60,226 Q64,200 108,196 L102,372 Q78,378 54,370 Z" fill={KV.denim} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M180,226 Q176,200 132,196 L138,372 Q162,378 186,370 Z" fill={KV.denim} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M66,346 L100,348 M140,348 L174,346" stroke={KV.stitch} strokeWidth={3} strokeDasharray="6 5" />
            <rect x={70} y={270} width={26} height={22} rx={4} fill={KV.denim2} stroke={OUT} strokeWidth={3.5} />
            <rect x={144} y={270} width={26} height={22} rx={4} fill={KV.denim2} stroke={OUT} strokeWidth={3.5} />
            <path d="M108,196 L92,236 L104,240 M132,196 L148,236 L136,240" stroke={OUT} strokeWidth={4} fill={KV.denim2} strokeLinejoin="round" />
            <circle cx={156} cy={246} r={9} fill="#FF7FB0" stroke={OUT} strokeWidth={3} />
            {/* head */}
            <circle cx={66} cy={118} r={11} fill={KV.skin} stroke={OUT} strokeWidth={4.5} />
            <circle cx={174} cy={118} r={11} fill={KV.skin} stroke={OUT} strokeWidth={4.5} />
            <circle cx={66} cy={130} r={4} fill={KV.gold} stroke={OUT} strokeWidth={2} />
            <circle cx={174} cy={130} r={4} fill={KV.gold} stroke={OUT} strokeWidth={2} />
            <ellipse cx={120} cy={108} rx={56} ry={58} fill={KV.skin} stroke={OUT} strokeWidth={SW} />
            {fringe.map(([cx, cy, r], i) => (
              <circle key={i} cx={cx} cy={cy} r={r} fill={KV.hair} stroke={OUT} strokeWidth={4} />
            ))}
            <path d="M92,62 a6,6 0 0 1 10,-2 M122,52 a6,6 0 0 1 10,-2" stroke="#5A3A40" strokeWidth={3} fill="none" />
            <ellipse cx={90} cy={136} rx={11} ry={6} fill="#E87A7A" opacity={0.45} />
            <ellipse cx={150} cy={136} rx={11} ry={6} fill="#E87A7A" opacity={0.45} />
            {brows}
            {eye(97)}
            {eye(143)}
            <path d="M118,118 Q114,132 122,134" stroke={KV.skin2} strokeWidth={4.5} fill="none" strokeLinecap="round" />
            <circle cx={127} cy={130} r={3.8} fill={KV.gold} stroke={OUT} strokeWidth={1.8} />
            <circle cx={126} cy={129} r={1.2} fill="#fff" />
            {mouth()}
            {/* arms */}
            {arm(SL, EL, HL, 'l')}
            {p.laptop ? (
              <g transform={`rotate(${Math.sin(frame / 14) * 1.5} 120 300)`}>
                <rect x={52} y={240} width={136} height={96} rx={10} fill="#C9D1DC" stroke={OUT} strokeWidth={SW} />
                <circle cx={80} cy={266} r={12} fill="#FF7B72" stroke={OUT} strokeWidth={3} />
                <path d="M150,254 l5,10 11,1 -8,7 3,11 -11,-6 -10,6 3,-11 -8,-7 11,-1 Z" fill="#FFD84A" stroke={OUT} strokeWidth={2.5} strokeLinejoin="round" />
                <rect x={98} y={290} width={40} height={20} rx={10} fill="#7CE0A3" stroke={OUT} strokeWidth={3} transform="rotate(-10 118 300)" />
                <path d="M70,312 q8,-12 16,0 q-8,10 -16,0 Z" fill="#C9B5FF" stroke={OUT} strokeWidth={2.5} />
                <circle cx={164} cy={312} r={9} fill="#8FD3FF" stroke={OUT} strokeWidth={3} />
                <text x={120} y={276} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={20} fill={OUT}>
                  ☁
                </text>
              </g>
            ) : null}
            {arm(SR, ER, HR, 'r', pt > 0.5)}
          </g>
        );
      }}
    </Rig>
  );
};

// ------------------------------------------------------------------ Raju
export type RMood = 'smile' | 'laugh' | 'proud' | 'wow' | 'stern';
export type RajuProps = {
  x: number;
  y: number;
  s?: number;
  mood?: RMood;
  talk?: Win[];
  point?: number;
  pointDeg?: number;
  /** 0..1 how far the measuring tape is pulled out. */
  tape?: number;
  thumb?: number;
  wave?: boolean;
  hop?: number;
  enter?: number;
  until?: number;
  opacity?: number;
  mirror?: boolean;
  look?: 'left' | 'right' | 'up';
};

const RJ = {skin: '#8E5A3C', skin2: '#6E4229', hat: '#FF8A1E', hat2: '#E06A00', vest: '#C6EE3A', vest2: '#9DC21E', strip: '#E8EEF4', shirt: '#C2A56E', pants: '#5A4636', boot: '#3E2A20', hair: '#2A1C18', grey: '#9C9AA8'};

export const Raju: React.FC<RajuProps> = (p) => {
  const s = p.s ?? 1;
  const mood = p.mood ?? 'smile';
  const seed = 1.9;
  return (
    <Rig x={p.x} y={p.y} s={s} enter={p.enter} until={p.until} opacity={p.opacity} mirror={p.mirror} seed={seed} hop={p.hop}>
      {(frame) => {
        const blink = (frame + 13) % 89 < 4;
        const talking = inWin(frame, p.talk);
        const mo = talking ? talkOpen(frame, seed) : 0;
        const lx = p.look === 'left' ? -4 : p.look === 'right' ? 4 : 0;
        const ly = p.look === 'up' ? -4 : 0;
        const SL = {x: 58, y: 226};
        const SR = {x: 182, y: 226};
        let EL: P = {x: 34, y: 296};
        let HL: P = {x: 42, y: 360};
        let ER: P = {x: 206, y: 296};
        let HR: P = {x: 198, y: 360};
        const tape = p.tape ?? 0;
        if (tape > 0) {
          EL = {x: 30, y: 280};
          HL = {x: 10, y: 316};
        }
        const pt = p.point ?? 0;
        if (pt > 0) {
          const [E, H] = pointArm(SR, p.pointDeg ?? -40, 156);
          ER = lerpP(ER, E, pt);
          HR = lerpP(HR, H, pt);
        }
        const th = p.thumb ?? 0;
        if (th > 0) {
          ER = lerpP(ER, {x: 226, y: 270}, th);
          HR = lerpP(HR, {x: 196, y: 226}, th);
        }
        if (p.wave) {
          const w = Math.sin(frame / 3.6 + 1) * 18;
          ER = {x: 230, y: 180};
          HR = {x: 246 + w, y: 104};
        }
        const arm = (S: P, E: P, H: P, key: string, finger?: boolean) => (
          <g key={key}>
            <Limb d={`M${S.x},${S.y} Q${E.x},${E.y} ${H.x},${H.y - 10}`} color={RJ.shirt} w={32} />
            {finger ? <Limb d={`M${H.x},${H.y} L${H.x + (H.x - S.x) * 0.15},${H.y + (H.y - S.y) * 0.15}`} color={RJ.skin} w={9} /> : null}
            <circle cx={H.x} cy={H.y} r={17} fill={RJ.skin} stroke={OUT} strokeWidth={5} />
          </g>
        );
        const eyeState = mood === 'laugh' || mood === 'proud' ? 'happy' : blink ? 'closed' : 'open';
        const eye = (cx: number) =>
          eyeState === 'open' ? (
            <g key={cx}>
              <circle cx={cx} cy={104} r={mood === 'wow' ? 12 : 9} fill="#fff" stroke={OUT} strokeWidth={4} />
              <circle cx={cx + lx} cy={105 + ly} r={mood === 'wow' ? 6 : 5} fill={OUT} />
              <circle cx={cx + lx + 2} cy={102 + ly} r={1.8} fill="#fff" />
            </g>
          ) : eyeState === 'happy' ? (
            <path key={cx} d={`M${cx - 11},${108} Q${cx},${94} ${cx + 11},${108}`} stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />
          ) : (
            <path key={cx} d={`M${cx - 10},${104} Q${cx},${110} ${cx + 10},${104}`} stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />
          );
        const browUp = mood === 'wow' ? -8 : 0;
        return (
          <g>
            {/* boots + trousers */}
            <Limb d="M94,400 L90,556" color={RJ.pants} w={40} />
            <Limb d="M146,400 L150,556" color={RJ.pants} w={40} />
            <path d="M58,586 L60,556 L112,556 L118,586 Z" fill={RJ.boot} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            <path d="M122,586 L128,556 L180,556 L184,586 Z" fill={RJ.boot} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            {/* shirt body */}
            <path d="M52,220 Q120,196 188,220 L200,410 Q120,426 40,410 Z" fill={RJ.shirt} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            {[250, 290, 330, 370].map((yy) => (
              <circle key={yy} cx={120} cy={yy} r={4} fill="#8A6E3E" />
            ))}
            <rect x={66} y={396} width={108} height={18} fill="#4A3426" stroke={OUT} strokeWidth={4} />
            <rect x={110} y={394} width={20} height={22} rx={3} fill="#D9B85A" stroke={OUT} strokeWidth={3} />
            {/* hi-vis vest */}
            <path d="M52,222 Q78,206 104,206 L102,404 Q70,408 42,402 Z" fill={RJ.vest} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M188,222 Q162,206 136,206 L138,404 Q170,408 198,402 Z" fill={RJ.vest} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            {[312, 356].map((yy) => (
              <g key={yy}>
                <rect x={46} y={yy} width={56} height={16} fill={RJ.strip} stroke={OUT} strokeWidth={3.5} />
                <rect x={138} y={yy} width={56} height={16} fill={RJ.strip} stroke={OUT} strokeWidth={3.5} />
              </g>
            ))}
            <rect x={146} y={246} width={36} height={30} rx={4} fill={RJ.vest2} stroke={OUT} strokeWidth={3.5} />
            <path d="M152,246 L152,232 M164,246 L166,228" stroke="#2B6BE0" strokeWidth={5} strokeLinecap="round" />
            {/* neck + head */}
            <rect x={102} y={162} width={36} height={40} fill={RJ.skin} stroke={OUT} strokeWidth={5} />
            <circle cx={62} cy={112} r={12} fill={RJ.skin} stroke={OUT} strokeWidth={4.5} />
            <circle cx={178} cy={112} r={12} fill={RJ.skin} stroke={OUT} strokeWidth={4.5} />
            <rect x={64} y={54} width={112} height={124} rx={46} fill={RJ.skin} stroke={OUT} strokeWidth={SW} />
            <path d="M68,92 L68,122 M172,92 L172,122" stroke={RJ.grey} strokeWidth={9} strokeLinecap="round" />
            <path d={`M82,${88 + browUp} Q96,${80 + browUp} 110,${86 + browUp} M130,${86 + browUp} Q144,${80 + browUp} 158,${88 + browUp}`} stroke={RJ.hair} strokeWidth={9} fill="none" strokeLinecap="round" />
            {eye(96)}
            {eye(144)}
            {mood === 'laugh' || mood === 'proud' ? <path d="M78,116 l-8,4 M162,116 l8,4" stroke={OUT} strokeWidth={3} strokeLinecap="round" /> : null}
            <ellipse cx={120} cy={124} rx={13} ry={11} fill={RJ.skin2} stroke={OUT} strokeWidth={4} />
            {/* mouth under moustache */}
            {talking ? (
              <ellipse cx={120} cy={154} rx={13} ry={3 + mo * 10} fill={MOUTH} stroke={OUT} strokeWidth={4} />
            ) : mood === 'laugh' ? (
              <path d="M100,148 Q120,180 140,148 Z" fill={MOUTH} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
            ) : mood === 'wow' ? (
              <ellipse cx={120} cy={156} rx={10} ry={12} fill={MOUTH} stroke={OUT} strokeWidth={4} />
            ) : mood === 'stern' ? (
              <path d="M106,156 L134,156" stroke={OUT} strokeWidth={5} strokeLinecap="round" />
            ) : (
              <path d="M104,150 Q120,166 136,150" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />
            )}
            <path d={`M88,${140} Q104,${126 + Math.sin(frame / 7) * 1.5} 120,134 Q136,${126 + Math.sin(frame / 7) * 1.5} 152,140 Q140,152 120,143 Q100,152 88,140 Z`} fill={RJ.hair} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            {/* hard hat */}
            <path d="M60,82 Q60,6 120,4 Q180,6 180,82 Z" fill={RJ.hat} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M108,8 L108,80 M132,8 L132,80" stroke={RJ.hat2} strokeWidth={6} />
            <path d="M78,40 Q86,22 104,16" stroke="#FFC48A" strokeWidth={7} fill="none" strokeLinecap="round" />
            <ellipse cx={120} cy={82} rx={76} ry={13} fill={RJ.hat} stroke={OUT} strokeWidth={SW} />
            {/* arms */}
            {arm(SL, EL, HL, 'l')}
            {tape > 0 ? (
              <g>
                <rect x={-14 - 250 * tape} y={300} width={250 * tape} height={14} fill="#FFD84A" stroke={OUT} strokeWidth={3} />
                {Array.from({length: Math.floor(25 * tape)}).map((_, i) => (
                  <line key={i} x1={-14 - i * 10} y1={300} x2={-14 - i * 10} y2={i % 5 === 0 ? 312 : 306} stroke={OUT} strokeWidth={2} />
                ))}
                <rect x={-24 - 250 * tape} y={294} width={10} height={26} fill="#C0C6D0" stroke={OUT} strokeWidth={3} />
              </g>
            ) : null}
            <g transform={`translate(${HL.x} ${HL.y})`}>
              <rect x={-22} y={-24} width={44} height={44} rx={10} fill="#FFD84A" stroke={OUT} strokeWidth={4.5} />
              <circle cx={0} cy={-2} r={9} fill="#E8A520" stroke={OUT} strokeWidth={3} />
            </g>
            {arm(SR, ER, HR, 'r', pt > 0.5)}
            {th > 0.3 ? <Limb d={`M${HR.x - 2},${HR.y - 10} L${HR.x - 2},${HR.y - 30}`} color={RJ.skin} w={10} /> : null}
          </g>
        );
      }}
    </Rig>
  );
};

// ------------------------------------------------------------------ backdrops
/** Kavya's startup corner: peach wall, corkboard of sticky notes, a window, fairy lights, wooden floor. */
export const StartupNook: React.FC<{dim?: number}> = ({dim = 0}) => {
  const frame = useCurrentFrame();
  const notes = ['#FFE45C', '#FF9EC4', '#8FD3FF', '#7CE0A3', '#FFB938', '#C9B5FF'];
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #FFE3C8 0%, #FFD0A8 70%, #F2B888 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {/* window */}
        <rect x={600} y={300} width={400} height={470} rx={22} fill="#9ED8FF" stroke={OUT} strokeWidth={SW} />
        {[0, 1].map((i) => {
          const cx = 640 + ((frame * 0.6 + i * 220) % 460);
          return <ellipse key={i} cx={cx} cy={400 + i * 130} rx={70} ry={26} fill="#fff" opacity={0.9} />;
        })}
        <path d="M800,300 L800,770 M600,535 L1000,535" stroke={OUT} strokeWidth={SW} />
        <rect x={588} y={764} width={424} height={26} rx={8} fill="#E8A15C" stroke={OUT} strokeWidth={5} />
        {/* corkboard */}
        <rect x={70} y={320} width={430} height={430} rx={20} fill="#D9A066" stroke={OUT} strokeWidth={SW} />
        {Array.from({length: 9}).map((_, i) => {
          const c = i % 3;
          const r = Math.floor(i / 3);
          const x = 100 + c * 130 + rnd(i) * 16;
          const y = 350 + r * 130 + rnd(i + 4) * 12;
          return (
            <g key={i} transform={`rotate(${(rnd(i + 9) - 0.5) * 14 + Math.sin(frame / 20 + i) * 1.5} ${x + 50} ${y + 50})`}>
              <rect x={x} y={y} width={100} height={100} fill={notes[i % notes.length]} stroke={OUT} strokeWidth={4} />
              <path d={`M${x + 16},${y + 40} L${x + 82},${y + 40} M${x + 16},${y + 60} L${x + 66},${y + 60}`} stroke={OUT} strokeWidth={4} opacity={0.5} strokeLinecap="round" />
              <circle cx={x + 50} cy={y + 10} r={7} fill="#E8475F" stroke={OUT} strokeWidth={3} />
            </g>
          );
        })}
        {/* fairy lights */}
        <path d="M0,230 Q270,300 540,240 Q810,180 1080,250" stroke={OUT} strokeWidth={4} fill="none" />
        {Array.from({length: 12}).map((_, i) => {
          const t = i / 11;
          const x = t * 1080;
          const y = t < 0.5 ? 230 + Math.sin(t * 2 * Math.PI) * 40 + 10 : 240 - Math.sin((t - 0.5) * 2 * Math.PI) * 40 + 10;
          const on = (Math.floor(frame / 8) + i) % 3 !== 0;
          return <circle key={i} cx={x} cy={y} r={11} fill={['#FFD84A', '#FF7FB0', '#7CE0A3'][i % 3]} stroke={OUT} strokeWidth={3} opacity={on ? 1 : 0.45} />;
        })}
        {/* floor */}
        <rect x={0} y={1560} width={1080} height={360} fill="#C98B55" />
        {Array.from({length: 6}).map((_, i) => (
          <line key={i} x1={0} y1={1600 + i * 60} x2={1080} y2={1600 + i * 60} stroke="#A86E3D" strokeWidth={4} />
        ))}
        <line x1={0} y1={1560} x2={1080} y2={1560} stroke={OUT} strokeWidth={SW} />
        {/* plant */}
        <path d="M900,1560 L920,1440 L1010,1440 L1030,1560 Z" fill="#E8742A" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
        {[-40, -15, 10, 35].map((a, i) => (
          <ellipse key={i} cx={965 + a * 1.4} cy={1370 - Math.abs(a) * 0.6} rx={22} ry={60} fill="#3BC47A" stroke={OUT} strokeWidth={5} transform={`rotate(${a + Math.sin(frame / 18 + i) * 4} ${965} ${1440})`} />
        ))}
      </svg>
      {dim > 0 ? <AbsoluteFill style={{background: '#2B2233', opacity: dim}} /> : null}
    </AbsoluteFill>
  );
};

/** Daylight sky over the plot, used behind the building cutaway. */
export const SiteSky: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #7FC8FF 0%, #BDE5FF 55%, #E8F6FF 100%)'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        <circle cx={930} cy={300} r={70 + Math.sin(frame / 12) * 4} fill="#FFE45C" stroke={OUT} strokeWidth={SW} />
        {[0, 1, 2].map((i) => {
          const cx = ((frame * (0.4 + i * 0.15) + i * 400) % 1400) - 160;
          const cy = 290 + i * 70;
          return (
            <g key={i} opacity={0.85}>
              <ellipse cx={cx} cy={cy} rx={90} ry={30} fill="#fff" />
              <ellipse cx={cx + 40} cy={cy - 18} rx={50} ry={28} fill="#fff" />
            </g>
          );
        })}
        <rect x={0} y={1290} width={1080} height={630} fill="#9FD86B" />
        <rect x={0} y={1290} width={1080} height={22} fill="#7DBE4C" />
        {Array.from({length: 14}).map((_, i) => (
          <path key={i} d={`M${40 + i * 78},${1400 + (i % 3) * 120} l8,-18 l8,18`} stroke="#6AAE3E" strokeWidth={5} fill="none" strokeLinecap="round" />
        ))}
      </svg>
    </AbsoluteFill>
  );
};

/** Blueprint paper for the exam card. */
export const Blueprint: React.FC = () => {
  const frame = useCurrentFrame();
  const off = (frame * 0.5) % 60;
  return (
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 40%, #3A72C4 0%, #24508F 75%)'}}>
      <AbsoluteFill style={{backgroundImage: 'linear-gradient(rgba(255,255,255,0.12) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,0.12) 2px, transparent 2px)', backgroundSize: '60px 60px', backgroundPosition: `${off}px ${off}px`}} />
    </AbsoluteFill>
  );
};

// ------------------------------------------------------------------ tech park (top-down)
export const PARK = {
  cols: [70, 400, 730],
  rows: [440, 710, 980],
  w: 280,
  h: 220,
};
const ROOF = ['#FF9E7A', '#8FD3FF', '#C9B5FF', '#FFD06B', '#7CE0A3', '#FF8FB8', '#B9C3D6', '#FFB938'];
const PLOT_NAMES = ['Bank', 'Game studio', 'Food app', 'Ed-tech', '', 'Travel app', 'Hospital', 'Music app', 'Retail'];

/** Tech park seen from above. zoom/focus scale the whole map; `hi` (0..1) highlights the centre plot. */
export const ParkMap: React.FC<{zoom?: number; fx?: number; fy?: number; hi?: number; enter?: number; dimOthers?: number}> = ({zoom = 1, fx = 540, fy = 820, hi = 0, enter = -100, dimOthers = 0}) => {
  const frame = useCurrentFrame();
  const {cols, rows, w, h} = PARK;
  const roadsH = [rows[0] - 50, rows[1] - 50, rows[2] - 50, rows[2] + h];
  const roadsV = [cols[0] - 50, cols[1] - 50, cols[2] - 50, cols[2] + w];
  const grow = (i: number) => squash(frame, enter + i * 2)[0];
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'hidden'}}>
      <g transform={`translate(${fx} ${fy}) scale(${zoom}) translate(${-fx} ${-fy})`}>
        <rect x={-600} y={-600} width={2280} height={3200} fill="#9FD86B" />
        {Array.from({length: 30}).map((_, i) => (
          <circle key={i} cx={rnd(i) * 1080} cy={300 + rnd(i + 3) * 1100} r={18 + rnd(i + 7) * 10} fill="#8CC85A" />
        ))}
        {roadsH.map((y, i) => (
          <g key={`h${i}`}>
            <rect x={-600} y={y} width={2280} height={50} fill="#6E6A7E" />
            <line x1={-600} y1={y + 25} x2={1680} y2={y + 25} stroke="#fff" strokeWidth={4} strokeDasharray="22 18" strokeDashoffset={-frame * 1.5} />
          </g>
        ))}
        {roadsV.map((x, i) => (
          <g key={`v${i}`}>
            <rect x={x} y={-600} width={50} height={3200} fill="#6E6A7E" />
            <line x1={x + 25} y1={-600} x2={x + 25} y2={2600} stroke="#fff" strokeWidth={4} strokeDasharray="22 18" strokeDashoffset={frame * 1.5} />
          </g>
        ))}
        {/* cars */}
        {Array.from({length: 6}).map((_, i) => {
          const horiz = i % 2 === 0;
          const lane = horiz ? roadsH[(i / 2) % 4] : roadsV[((i - 1) / 2) % 4];
          const t = ((frame * (2.2 + rnd(i) * 1.6) + rnd(i + 2) * 1400) % 1400) - 160;
          const col = ['#FF4B5C', '#FFD84A', '#5B6CFF', '#FF8A3D', '#fff', '#3BC47A'][i];
          return horiz ? (
            <g key={i} transform={`translate(${t} ${lane + 9})`}>
              <rect width={50} height={30} rx={9} fill={col} stroke={OUT} strokeWidth={4} />
              <rect x={30} y={5} width={12} height={20} rx={3} fill="#BDE5FF" />
            </g>
          ) : (
            <g key={i} transform={`translate(${lane + 10} ${1500 - t})`}>
              <rect width={30} height={50} rx={9} fill={col} stroke={OUT} strokeWidth={4} />
              <rect x={5} y={8} width={20} height={12} rx={3} fill="#BDE5FF" />
            </g>
          );
        })}
        {rows.flatMap((y, r) =>
          cols.map((x, c) => {
            const i = r * 3 + c;
            const me = i === 4;
            const g = grow(i);
            if (g <= 0.01) return null;
            const op = me ? 1 : 1 - 0.55 * dimOthers;
            return (
              <g key={i} transform={`translate(${x + w / 2} ${y + h / 2}) scale(${g}) translate(${-x - w / 2} ${-y - h / 2})`} opacity={op}>
                <rect x={x} y={y} width={w} height={h} rx={14} fill={me ? '#E9D49C' : '#B8E28A'} stroke={OUT} strokeWidth={5} />
                <rect x={x + 8} y={y + 8} width={w - 16} height={h - 16} rx={10} fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="10 8" />
                {me ? (
                  <g>
                    <rect x={x - 8} y={y - 8} width={w + 16} height={h + 16} rx={20} fill="none" stroke="#FFD84A" strokeWidth={10 + 4 * Math.sin(frame / 4)} opacity={hi} />
                    <text x={x + w / 2} y={y + h / 2 + 12} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={34} fill="#8A6E3E" opacity={1 - hi}>
                      empty plot
                    </text>
                  </g>
                ) : (
                  <g>
                    <rect x={x + 40} y={y + 34} width={w - 80} height={h - 96} rx={8} fill={ROOF[i % ROOF.length]} stroke={OUT} strokeWidth={5} />
                    <rect x={x + 60} y={y + 52} width={36} height={26} rx={4} fill="#fff" stroke={OUT} strokeWidth={3} opacity={0.8} />
                    <circle cx={x + w - 70} cy={y + 70} r={14} fill="#D7DDEA" stroke={OUT} strokeWidth={3} />
                    <text x={x + w / 2} y={y + h - 22} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={28} fill={OUT} opacity={1 - dimOthers}>
                      {PLOT_NAMES[i]}
                    </text>
                  </g>
                )}
                <circle cx={x + 18} cy={y + h - 20} r={16} fill="#3BA55C" stroke={OUT} strokeWidth={4} />
                <circle cx={x + w - 18} cy={y + 20} r={14} fill="#3BA55C" stroke={OUT} strokeWidth={4} />
              </g>
            );
          }),
        )}
      </g>
    </svg>
  );
};

/** Brick wall drawn around a rect, with a gate gap at the bottom centre. `draw` 0..1 builds it. */
export const BrickWall: React.FC<{x: number; y: number; w: number; h: number; draw: number; gate?: number; thick?: number}> = ({x, y, w, h, draw, gate = 140, thick = 30}) => {
  if (draw <= 0) return null;
  const cx = x + w / 2;
  const d = `M${cx + gate / 2},${y + h} L${x + w},${y + h} L${x + w},${y} L${x},${y} L${x},${y + h} L${cx - gate / 2},${y + h}`;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <path d={d} stroke={OUT} strokeWidth={thick + SW * 2} fill="none" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - draw} />
      <path d={d} stroke="#D2603F" strokeWidth={thick} fill="none" strokeLinejoin="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - draw} />
      <path d={d} stroke="#F4D3BE" strokeWidth={3} fill="none" strokeDasharray="22 26" opacity={draw >= 1 ? 0.9 : 0} />
      {draw >= 1 && gate > 0 ? (
        <>
          <rect x={cx - gate / 2 - 22} y={y + h - 34} width={24} height={60} rx={6} fill="#A9442B" stroke={OUT} strokeWidth={5} />
          <rect x={cx + gate / 2 - 2} y={y + h - 34} width={24} height={60} rx={6} fill="#A9442B" stroke={OUT} strokeWidth={5} />
        </>
      ) : null}
    </svg>
  );
};

// ------------------------------------------------------------------ props
/** Earth with generic continents; customers dotted on it. SVG group, centre (cx, cy). */
export const Globe: React.FC<{cx: number; cy: number; r: number; id: string; pins?: number}> = ({cx, cy, r, id, pins = 0}) => {
  const frame = useCurrentFrame();
  const sh = (frame * 1.2) % (r * 4);
  const lands = [
    [-0.5, -0.3, 0.35, 0.25],
    [0.2, -0.45, 0.3, 0.18],
    [0.35, 0.15, 0.25, 0.35],
    [-0.35, 0.35, 0.22, 0.2],
    [1.3, -0.1, 0.35, 0.3],
    [1.6, 0.4, 0.25, 0.2],
  ];
  return (
    <g>
      <clipPath id={id}>
        <circle cx={cx} cy={cy} r={r} />
      </clipPath>
      <circle cx={cx} cy={cy} r={r} fill="#4DA3FF" />
      <g clipPath={`url(#${id})`}>
        {[0, 1].map((k) =>
          lands.map(([lx, ly, rx, ry], i) => <ellipse key={`${k}${i}`} cx={cx + lx * r - sh + k * r * 4 - r} cy={cy + ly * r} rx={rx * r} ry={ry * r} fill="#5CCB6E" stroke={OUT} strokeWidth={4} />),
        )}
        <ellipse cx={cx - r * 0.35} cy={cy - r * 0.45} rx={r * 0.3} ry={r * 0.14} fill="#fff" opacity={0.35} />
      </g>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={OUT} strokeWidth={SW + 1} />
      {Array.from({length: Math.floor(pins)}).map((_, i) => {
        const a = rnd(i) * Math.PI * 2;
        const d = Math.sqrt(rnd(i + 11)) * r * 0.88;
        const px = cx + Math.cos(a) * d;
        const py = cy + Math.sin(a) * d;
        const sz = 1 + 0.25 * Math.sin(frame / 5 + i);
        return (
          <g key={i} transform={`translate(${px} ${py}) scale(${sz})`}>
            <circle cy={-10} r={6} fill={['#FFD84A', '#FF7FB0', '#fff', '#FF8A3D'][i % 4]} stroke={OUT} strokeWidth={2.5} />
            <path d="M-8,4 Q0,-6 8,4 Z" fill={['#FFD84A', '#FF7FB0', '#fff', '#FF8A3D'][i % 4]} stroke={OUT} strokeWidth={2.5} />
          </g>
        );
      })}
    </g>
  );
};

/** Envelope packet with a face and little legs. SVG group at (x, y) = feet centre. */
export const Envelope: React.FC<{x: number; y: number; s?: number; color?: string; label?: string; labelColor?: string; mood?: 'happy' | 'confused' | 'ouch' | 'reading'; walking?: boolean; seed?: number; flip?: boolean}> = ({x, y, s = 1, color = '#fff', label, labelColor = '#FFD84A', mood = 'happy', walking, seed = 0}) => {
  const frame = useCurrentFrame();
  const ph = frame * 0.55 + seed;
  const bob = walking ? -Math.abs(Math.sin(ph)) * 8 : Math.sin(frame / 7 + seed) * 2;
  const leg = walking ? Math.sin(ph) * 10 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={0} rx={34} ry={7} fill="rgba(43,34,51,0.2)" />
      <path d={`M-12,-20 L${-12 - leg},0 M12,-20 L${12 + leg},0`} stroke={OUT} strokeWidth={6} strokeLinecap="round" />
      <g transform={`translate(0 ${bob})`}>
        <rect x={-44} y={-82} width={88} height={60} rx={8} fill={color} stroke={OUT} strokeWidth={5} />
        <path d="M-42,-80 L0,-48 L42,-80" fill="none" stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
        {mood === 'ouch' ? (
          <path d="M-20,-44 l8,6 l-8,6 M20,-44 l-8,6 l8,6" stroke={OUT} strokeWidth={4} fill="none" strokeLinecap="round" />
        ) : (
          <>
            <circle cx={-14} cy={-38} r={4.5} fill={OUT} />
            <circle cx={14} cy={-38} r={4.5} fill={OUT} />
          </>
        )}
        {mood === 'happy' || mood === 'reading' ? <path d="M-7,-30 Q0,-24 7,-30" stroke={OUT} strokeWidth={3.5} fill="none" strokeLinecap="round" /> : mood === 'ouch' ? <ellipse cx={0} cy={-28} rx={6} ry={4} fill={MOUTH} /> : <path d="M-6,-28 L6,-30" stroke={OUT} strokeWidth={3.5} strokeLinecap="round" />}
        {mood === 'confused' ? (
          <text x={34} y={-88} fontFamily={HEAD} fontWeight={700} fontSize={40} fill="#fff" stroke={OUT} strokeWidth={6} paintOrder="stroke" transform={`rotate(${Math.sin(frame / 4 + seed) * 12} 40 -100)`}>
            ?
          </text>
        ) : null}
        {label ? (
          <g>
            <rect x={-label.length * 7.6 - 14} y={-130} width={label.length * 15.2 + 28} height={40} rx={20} fill={labelColor} stroke={OUT} strokeWidth={4} />
            <text x={0} y={-100} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={26} fill={OUT}>
              {label}
            </text>
          </g>
        ) : null}
      </g>
    </g>
  );
};

/** Database cylinder with a face (SVG group, bottom centre). */
export const DbCyl: React.FC<{x: number; y: number; s?: number; mood?: 'happy' | 'calm'}> = ({x, y, s = 1}) => {
  const frame = useCurrentFrame();
  const b = Math.sin(frame / 8) * 2;
  return (
    <g transform={`translate(${x} ${y + b}) scale(${s})`}>
      <path d="M-46,-110 L-46,-14 Q0,6 46,-14 L46,-110 Z" fill="#8B6CFF" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      <path d="M-46,-78 Q0,-58 46,-78 M-46,-46 Q0,-26 46,-46" stroke="#5E43D6" strokeWidth={5} fill="none" />
      <ellipse cx={0} cy={-110} rx={46} ry={14} fill="#B6A2FF" stroke={OUT} strokeWidth={5} />
      <circle cx={-14} cy={-64} r={4.5} fill={OUT} />
      <circle cx={14} cy={-64} r={4.5} fill={OUT} />
      <path d="M-8,-52 Q0,-45 8,-52" stroke={OUT} strokeWidth={3.5} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** Payments safe with ₹ (SVG group, bottom centre). */
export const Safe: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => {
  const frame = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-48} y={-100} width={96} height={96} rx={10} fill="#8C93A8" stroke={OUT} strokeWidth={5} />
      <rect x={-38} y={-90} width={76} height={76} rx={6} fill="#A9B0C2" stroke={OUT} strokeWidth={3.5} />
      <g transform={`rotate(${frame * 2} 6 -52)`}>
        <circle cx={6} cy={-52} r={16} fill="#D7DDEA" stroke={OUT} strokeWidth={4} />
        <line x1={6} y1={-52} x2={6} y2={-64} stroke={OUT} strokeWidth={4} />
      </g>
      <text x={-24} y={-62} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={28} fill="#FFD84A" stroke={OUT} strokeWidth={4} paintOrder="stroke">
        ₹
      </text>
      <rect x={-40} y={-6} width={14} height={8} fill={OUT} />
      <rect x={26} y={-6} width={14} height={8} fill={OUT} />
    </g>
  );
};

/** Padlock (SVG group centred). */
export const Lock: React.FC<{x: number; y: number; s?: number; color?: string}> = ({x, y, s = 1, color = '#FFC83D'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-18,-8 L-18,-26 Q-18,-46 0,-46 Q18,-46 18,-26 L18,-8" stroke={OUT} strokeWidth={14} fill="none" />
    <path d="M-18,-8 L-18,-26 Q-18,-46 0,-46 Q18,-46 18,-26 L18,-8" stroke="#C0C6D0" strokeWidth={6} fill="none" />
    <rect x={-30} y={-12} width={60} height={48} rx={10} fill={color} stroke={OUT} strokeWidth={5} />
    <circle cx={0} cy={8} r={6} fill={OUT} />
    <rect x={-2.5} y={8} width={5} height={14} fill={OUT} />
  </g>
);

/** Reception desk (SVG group, bottom centre). */
export const Desk: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-70,0 L-70,-58 Q0,-76 70,-58 L70,0 Z" fill="#FF8A3D" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-76,-58 Q0,-80 76,-58" stroke={OUT} strokeWidth={10} fill="none" strokeLinecap="round" />
    <path d="M-76,-58 Q0,-80 76,-58" stroke="#FFD06B" strokeWidth={5} fill="none" strokeLinecap="round" />
    <rect x={30} y={-104} width={30} height={34} rx={4} fill="#3BC47A" stroke={OUT} strokeWidth={4} />
    <text x={0} y={-22} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={22} fill="#fff">
      WELCOME
    </text>
  </g>
);

/** Little visitor (SVG group, feet centre). */
export const Visitor: React.FC<{x: number; y: number; s?: number; seed?: number; walking?: boolean; mood?: 'happy' | 'ouch'}> = ({x, y, s = 1, seed = 0, walking = true, mood = 'happy'}) => {
  const frame = useCurrentFrame();
  const ph = frame * 0.5 + seed * 2;
  const bob = walking ? -Math.abs(Math.sin(ph)) * 6 : 0;
  const col = ['#FF7B72', '#5B6CFF', '#FFB938', '#2DB3A6', '#FF8FB8'][seed % 5];
  const skin = ['#E3AA82', '#B97E5A', '#D9A07A', '#8E5A3C', '#C68E66'][seed % 5];
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s})`}>
      <path d={`M-8,-28 L${-8 - (walking ? Math.sin(ph) * 6 : 0)},0 M8,-28 L${8 + (walking ? Math.sin(ph) * 6 : 0)},0`} stroke={OUT} strokeWidth={7} strokeLinecap="round" />
      <rect x={-20} y={-74} width={40} height={50} rx={14} fill={col} stroke={OUT} strokeWidth={4.5} />
      <circle cx={0} cy={-92} r={20} fill={skin} stroke={OUT} strokeWidth={4.5} />
      <path d={`M-20,-96 Q0,-122 20,-96 Q10,-104 0,-100 Q-10,-104 -20,-96 Z`} fill="#2A1F22" stroke={OUT} strokeWidth={3} />
      {mood === 'ouch' ? (
        <path d="M-10,-94 l5,4 l-5,4 M10,-94 l-5,4 l5,4" stroke={OUT} strokeWidth={3} fill="none" />
      ) : (
        <>
          <circle cx={-7} cy={-90} r={3} fill={OUT} />
          <circle cx={7} cy={-90} r={3} fill={OUT} />
          <path d="M-5,-82 Q0,-78 5,-82" stroke={OUT} strokeWidth={2.5} fill="none" />
        </>
      )}
    </g>
  );
};

/** Main double door (Internet Gateway). Absolute HTML box; `open` 0..1 swings the leaves. */
export const MainDoor: React.FC<{x: number; y: number; w: number; h: number; open: number; glow?: number}> = ({x, y, w, h, open, glow = 0}) => {
  const frame = useCurrentFrame();
  const leaf = Math.max(0.12, 1 - open * 0.88);
  return (
    <svg width={w + 60} height={h + 40} style={{position: 'absolute', left: x - 30, top: y - 30, overflow: 'visible'}}>
      {glow > 0 ? <rect x={10} y={10} width={w + 40} height={h + 20} rx={30} fill="#FFE45C" opacity={glow * (0.35 + 0.15 * Math.sin(frame / 4))} /> : null}
      <path d={`M30,${h + 30} L30,${60} Q30,30 ${30 + w / 2},30 Q${30 + w},30 ${30 + w},60 L${30 + w},${h + 30} Z`} fill="#FFF4B8" stroke={OUT} strokeWidth={SW} />
      <g transform={`translate(30 0) scale(${leaf} 1)`}>
        <rect x={0} y={44} width={w / 2} height={h - 14} fill="#3D7BFF" stroke={OUT} strokeWidth={5} />
        <circle cx={w / 2 - 12} cy={44 + h / 2} r={5} fill="#FFD84A" stroke={OUT} strokeWidth={2} />
      </g>
      <g transform={`translate(${30 + w} 0) scale(${-leaf} 1)`}>
        <rect x={0} y={44} width={w / 2} height={h - 14} fill="#3D7BFF" stroke={OUT} strokeWidth={5} />
        <circle cx={w / 2 - 12} cy={44 + h / 2} r={5} fill="#FFD84A" stroke={OUT} strokeWidth={2} />
      </g>
    </svg>
  );
};

/** Corridor signboard = route table. Rows appear at their own frames; `hl` per row 0..1 glows it. */
export type RouteRow = {dest: string; target: string; at: number; hl?: number; missing?: boolean};
export const RouteBoard: React.FC<{x: number; y: number; w: number; at: number; until?: number; title?: string; rows: RouteRow[]; size?: number}> = ({x, y, w, at: a, until, title = 'Route table', rows, size = 26}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a, until);
  if (sx <= 0.01) return null;
  const swing = Math.sin(frame / 13) * 1.2 + (frame < a + 30 ? Math.sin((frame - a) * 0.7) * 6 * (1 - (frame - a) / 30) : 0);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, transformOrigin: '50% -30px', transform: `scale(${sx}, ${sy}) rotate(${swing}deg)`}}>
      <svg width={w} height={34} style={{position: 'absolute', left: 0, top: -30, overflow: 'visible'}}>
        <path d={`M${w * 0.2},34 L${w * 0.5},0 L${w * 0.8},34`} stroke={OUT} strokeWidth={4} fill="none" />
        <circle cx={w * 0.5} cy={0} r={6} fill="#C0C6D0" stroke={OUT} strokeWidth={3} />
      </svg>
      <div style={{background: '#1F7A55', border: `${SW}px solid ${OUT}`, borderRadius: 18, boxShadow: `0 8px 0 ${OUT}`, padding: '8px 10px 12px', outline: '3px solid #fff', outlineOffset: -12}}>
        <div style={{...txt(size + 2, '#FFE45C'), textAlign: 'center', marginBottom: 4}}>🪧 {title}</div>
        {rows.map((r, i) => {
          if (frame < r.at) return null;
          const [rx] = squash(frame, r.at);
          const hl = r.hl ?? 0;
          return (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                padding: '4px 6px',
                marginTop: 4,
                borderRadius: 12,
                background: r.missing ? 'rgba(255,75,92,0.18)' : hl > 0 ? `rgba(255,228,92,${0.85 * hl})` : 'rgba(255,255,255,0.1)',
                border: r.missing ? '3px dashed #FF8A80' : hl > 0 ? `3px solid ${OUT}` : '3px solid transparent',
                transform: `scaleX(${rx}) scale(${1 + 0.05 * hl * Math.sin(frame / 3)})`,
                transformOrigin: '0 50%',
              }}
            >
              <span style={{fontFamily: MONO, fontWeight: 600, fontSize: size, color: r.missing ? '#FFB3AC' : hl > 0.5 ? OUT : '#fff', whiteSpace: 'nowrap'}}>{r.dest}</span>
              <span style={{...txt(size, r.missing ? '#FFB3AC' : hl > 0.5 ? OUT : '#FFE45C')}}>→</span>
              <span style={{...txt(size, r.missing ? '#FFB3AC' : hl > 0.5 ? OUT : '#fff'), whiteSpace: 'nowrap'}}>{r.target}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** A building floor in cutaway (HTML box). Kind tints the wall. */
export const FloorBox: React.FC<{x: number; y: number; w: number; h: number; kind: 'public' | 'private'; at: number; lit?: number; until?: number; children?: React.ReactNode}> = ({x, y, w, h, kind, at: a, lit = 0, until, children}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a, until);
  if (sx <= 0.01) return null;
  const wall = kind === 'public' ? '#DDF7E6' : '#E6DEFF';
  const edge = kind === 'public' ? '#3BC47A' : '#7C5CFF';
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transformOrigin: '50% 100%', transform: `scale(${sx}, ${sy})`}}>
      <div style={{position: 'absolute', inset: 0, background: wall, border: `${SW}px solid ${OUT}`, borderRadius: 10, overflow: 'hidden'}}>
        {/* windows strip */}
        {Array.from({length: Math.max(2, Math.floor(w / 140))}).map((_, i, arr) => (
          <div key={i} style={{position: 'absolute', left: 20 + (i * (w - 40)) / arr.length + 14, top: 18, width: (w - 40) / arr.length - 28, height: 56, background: '#BDE5FF', border: `4px solid ${OUT}`, borderRadius: 8, opacity: 0.55}} />
        ))}
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 18, background: '#B9A27A', borderTop: `4px solid ${OUT}`}} />
        {lit > 0 ? <div style={{position: 'absolute', inset: 0, background: edge, opacity: 0.25 * lit}} /> : null}
      </div>
      {lit > 0 ? <div style={{position: 'absolute', inset: -10, border: `8px solid ${edge}`, borderRadius: 18, opacity: lit * (0.6 + 0.4 * Math.sin(frame / 4))}} /> : null}
      {children}
    </div>
  );
};

/** Subnet name tag (HTML) at top-left of a floor. */
export const SubnetTag: React.FC<{x: number; y: number; at: number; kind: 'public' | 'private'; name: string; cidr?: string; size?: number; flip?: number}> = ({x, y, at: a, kind, name, cidr, size = 28, flip = 0}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a);
  const fl = flip > 0 ? Math.abs(Math.cos(flip * Math.PI)) : 1;
  return (
    <div style={{position: 'absolute', left: x, top: y, transformOrigin: '0 0', transform: `scale(${sx * Math.max(0.05, fl)}, ${sy}) rotate(${Math.sin(frame / 15) * 1}deg)`}}>
      <div style={{display: 'inline-block', background: kind === 'public' ? '#7CE0A3' : '#C9B5FF', border: `5px solid ${OUT}`, borderRadius: 14, padding: '4px 14px', boxShadow: `0 6px 0 ${OUT}`}}>
        <div style={{...txt(size), whiteSpace: 'nowrap'}}>{name}</div>
        {cidr ? <div style={{fontFamily: MONO, fontWeight: 600, fontSize: size - 2, color: OUT, whiteSpace: 'nowrap'}}>{cidr}</div> : null}
      </div>
    </div>
  );
};

/** Stamp (rotated outlined text block) popping at `at`. */
export const Stamp: React.FC<{x: number; y: number; at: number; color: string; children: React.ReactNode; size?: number; rot?: number}> = ({x, y, at: a, color, children, size = 40, rot = -8}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const t = prog(frame, a, 8);
  const sc = 1.8 - 0.8 * ease(t) + 0.06 * bump(frame, a + 8, 10);
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, -50%) scale(${sc}) rotate(${rot}deg)`, opacity: t, border: `6px solid ${color}`, borderRadius: 14, padding: '4px 18px', background: 'rgba(255,255,255,0.92)', ...txt(size, color), whiteSpace: 'nowrap', boxShadow: `0 6px 0 ${OUT}`}}>
      {children}
    </div>
  );
};
