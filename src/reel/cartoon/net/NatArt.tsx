import React from 'react';
import {useCurrentFrame} from 'remotion';
import {HEAD} from '../../../common';
import {bump} from '../../kit';
import {OUT, SW, squash} from '../Toon';

/**
 * AWS Networking #2 (Internet Gateway vs NAT Gateway) cast and world.
 * Cast: Sister Rekha (senior nurse), Imran (hospital IT), a shady stranger, monitor characters,
 * and the NAT Gateway drawn as a courier clerk at a one-way service window.
 * World: a hospital in cutaway (private records floor above, public ground floor below, main door on the street).
 * Everything is driven by absolute frames.
 */

const MOUTH = '#7E2440';
type Win = [number, number];
const inWin = (frame: number, w?: Win[]) => !!w?.some(([a, b]) => frame >= a && frame < b);
const talkOpen = (frame: number, seed: number) => Math.max(0, Math.min(1, 0.45 + 0.55 * Math.sin(frame * 1.2 + seed) * Math.abs(Math.sin(frame * 0.41 + seed))));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
type P2 = {x: number; y: number};
const mix = (a: P2, b: P2, t: number): P2 => ({x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t)});
const txt = (size: number, color = OUT) => ({fontFamily: HEAD, fontWeight: 700, fontSize: size, fill: color}) as const;

const Limb: React.FC<{d: string; color: string; w?: number}> = ({d, color, w = 24}) => (
  <>
    <path d={d} stroke={OUT} strokeWidth={w + SW * 2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d={d} stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </>
);

type EyeS = 'open' | 'closed' | 'happy' | 'wide';
/** Round button eye with a glossy pupil (this cast's eye style). */
const Eye: React.FC<{cx: number; cy: number; r?: number; state: EyeS; lx?: number; ly?: number}> = ({cx, cy, r = 10, state, lx = 0, ly = 0}) => {
  if (state === 'closed') return <path d={`M${cx - r},${cy} Q${cx},${cy + 7} ${cx + r},${cy}`} stroke={OUT} strokeWidth={4.5} fill="none" strokeLinecap="round" />;
  if (state === 'happy') return <path d={`M${cx - r},${cy + 4} Q${cx},${cy - 10} ${cx + r},${cy + 4}`} stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />;
  const rr = state === 'wide' ? r * 1.3 : r;
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={rr} ry={rr * 1.12} fill="#fff" stroke={OUT} strokeWidth={4} />
      <circle cx={cx + lx} cy={cy + ly + 1} r={rr * 0.58} fill={OUT} />
      <circle cx={cx + lx + 2.5} cy={cy + ly - 2.5} r={2.6} fill="#fff" />
    </g>
  );
};

/** Feet at (x, y); figure ≈ 590 px tall at s = 1. */
const Rig: React.FC<{x: number; y: number; s: number; enter?: number; until?: number; opacity?: number; mirror?: boolean; seed: number; shake?: number; hop?: number; children: (frame: number) => React.ReactNode}> = ({x, y, s, enter, until, opacity = 1, mirror, seed, shake = 0, hop = 0, children}) => {
  const frame = useCurrentFrame();
  const [ex, ey] = enter !== undefined ? squash(frame, enter, until) : until !== undefined ? squash(frame, -100, until) : [1, 1];
  if (ex <= 0.001) return null;
  const breathe = 1 + 0.014 * Math.sin(frame / 11 + seed);
  const bob = Math.sin(frame / 9 + seed * 1.7) * 3 - hop * 40;
  const sh = shake ? Math.sin(frame * 2.3) * shake : 0;
  return (
    <div style={{position: 'absolute', left: x - 180 * s, top: y - 670 * s, width: 360 * s, height: 680 * s, opacity, transform: mirror ? 'scaleX(-1)' : undefined}}>
      <svg width={360 * s} height={680 * s} viewBox="-60 -80 360 680" style={{overflow: 'visible'}}>
        <ellipse cx={120} cy={588} rx={88 * ex * (1 - hop * 0.3)} ry={13} fill="rgba(43,34,51,0.22)" />
        <g transform={`translate(${120 + sh} 588) scale(${ex} ${ey * breathe}) translate(-120 ${-588 + bob})`}>{children(frame)}</g>
      </svg>
    </div>
  );
};

const Sweat: React.FC<{frame: number; x: number; y: number}> = ({frame, x, y}) => {
  const t = (frame % 32) / 32;
  return <path d={`M${x},${y + t * 40} q-10,16 0,22 q10,-6 0,-22 Z`} fill="#7FD3FF" stroke={OUT} strokeWidth={3.5} opacity={1 - t * 0.7} />;
};

// ================================================================== Sister Rekha
export type RekhaMood = 'calm' | 'worried' | 'proud' | 'alarmed';
export type RekhaProps = {
  x: number;
  y: number;
  s?: number;
  mood?: RekhaMood;
  talk?: Win[];
  /** Clipboard held at the chest. */
  clip?: boolean;
  /** Pen ticks on the clipboard. */
  tick?: boolean;
  /** 0..1 right arm raised, pointing up-right. */
  point?: number;
  wave?: boolean;
  /** 0..1 both arms up (stop / guard pose). */
  stop?: number;
  enter?: number;
  until?: number;
  mirror?: boolean;
  look?: 'left' | 'right' | 'up' | 'down';
  hop?: number;
};

const RK = {skin: '#8E5A3C', hair: '#211A1F', grey: '#BDB6CB', white: '#FAFCFF', teal: '#1FA3A0', teal2: '#137D7A', stock: '#ECE8F3', board: '#B9783E', paper: '#FFFDF2', specs: '#155E73'};

export const Rekha: React.FC<RekhaProps> = (p) => {
  const s = p.s ?? 1;
  const mood = p.mood ?? 'calm';
  const seed = 2.3;
  return (
    <Rig x={p.x} y={p.y} s={s} enter={p.enter} until={p.until} mirror={p.mirror} seed={seed} shake={mood === 'alarmed' ? 0.9 : 0} hop={p.hop}>
      {(frame) => {
        const blink = (frame + 31) % 93 < 4;
        const talking = inWin(frame, p.talk);
        const mo = talking ? talkOpen(frame, seed) : 0;
        const lx = p.look === 'left' ? -4 : p.look === 'right' ? 4 : 0;
        const ly = p.look === 'down' ? 4 : p.look === 'up' ? -4 : 0;
        const eye: EyeS = mood === 'proud' ? 'happy' : blink ? 'closed' : mood === 'alarmed' ? 'wide' : 'open';
        const SL = {x: 68, y: 218};
        const SR = {x: 172, y: 218};
        let EL = {x: 48, y: 292};
        let HL = {x: 54, y: 356};
        let ER = {x: 192, y: 292};
        let HR = {x: 186, y: 356};
        if (p.clip) {
          EL = {x: 50, y: 300};
          HL = {x: 92, y: 300};
          if (p.tick) {
            const tk = Math.abs(Math.sin(frame * 0.45)) * 10;
            ER = {x: 194, y: 300};
            HR = {x: 140 + tk, y: 286 - tk * 0.6};
          }
        }
        const pt = p.point ?? 0;
        if (pt > 0) {
          ER = mix(ER, {x: 222, y: 196}, pt);
          HR = mix(HR, {x: 262, y: 128}, pt);
        }
        if (p.wave) {
          const w = Math.sin(frame / 3.3) * 16;
          ER = {x: 218, y: 182};
          HR = {x: 230 + w, y: 96};
        }
        const st = p.stop ?? 0;
        if (st > 0) {
          EL = mix(EL, {x: 24, y: 220}, st);
          HL = mix(HL, {x: 10, y: 150}, st);
          ER = mix(ER, {x: 216, y: 220}, st);
          HR = mix(HR, {x: 230, y: 150}, st);
        }
        const arm = (S: P2, E: P2, H: P2, key: string, finger?: boolean) => (
          <g key={key}>
            <Limb d={`M${S.x},${S.y} Q${E.x},${E.y} ${H.x},${H.y}`} color={RK.skin} w={22} />
            <Limb d={`M${S.x},${S.y} L${lerp(S.x, E.x, 0.45)},${lerp(S.y, E.y, 0.45)}`} color={RK.white} w={34} />
            <path d={`M${lerp(S.x, E.x, 0.38) - 14},${lerp(S.y, E.y, 0.42)} L${lerp(S.x, E.x, 0.38) + 14},${lerp(S.y, E.y, 0.42)}`} stroke={RK.teal} strokeWidth={6} strokeLinecap="round" />
            {finger ? <Limb d={`M${H.x},${H.y} L${H.x + 16},${H.y - 22}`} color={RK.skin} w={8} /> : null}
            <circle cx={H.x} cy={H.y} r={14} fill={RK.skin} stroke={OUT} strokeWidth={5} />
          </g>
        );
        const brows = () => {
          if (mood === 'worried') return <path d="M86,104 Q98,94 112,100 M128,100 Q142,94 154,104" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />;
          const up = mood === 'alarmed' ? -9 : mood === 'proud' ? -4 : 0;
          return <path d={`M86,${102 + up} Q99,${95 + up} 112,${100 + up} M128,${100 + up} Q141,${95 + up} 154,${102 + up}`} stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />;
        };
        const mouth = () => {
          if (talking)
            return (
              <g>
                <ellipse cx={120} cy={164} rx={11 + mo * 2} ry={3 + mo * 9} fill={MOUTH} stroke={OUT} strokeWidth={4} />
                {mo > 0.45 ? <ellipse cx={120} cy={169} rx={5} ry={2.5} fill="#FF7A8A" /> : null}
              </g>
            );
          if (mood === 'alarmed') return <ellipse cx={120} cy={164} rx={10} ry={13} fill={MOUTH} stroke={OUT} strokeWidth={4} />;
          if (mood === 'worried') return <path d="M106,166 q4,-5 7,0 q4,5 7,0 q4,-5 7,0 q4,5 7,0" stroke={OUT} strokeWidth={4.5} fill="none" strokeLinecap="round" />;
          if (mood === 'proud')
            return (
              <g>
                <path d="M102,156 Q120,186 138,156 Z" fill={MOUTH} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
                <path d="M107,158 L133,158 L131,163 L109,163 Z" fill="#fff" />
              </g>
            );
          return <path d="M106,158 Q120,171 134,158" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />;
        };
        return (
          <g>
            {/* hair mass behind the head */}
            <ellipse cx={120} cy={116} rx={58} ry={60} fill={RK.hair} stroke={OUT} strokeWidth={SW} />
            {/* stockings + shoes */}
            <rect x={92} y={460} width={22} height={112} rx={8} fill={RK.stock} stroke={OUT} strokeWidth={5} />
            <rect x={126} y={460} width={22} height={112} rx={8} fill={RK.stock} stroke={OUT} strokeWidth={5} />
            <ellipse cx={100} cy={578} rx={24} ry={11} fill={RK.teal2} stroke={OUT} strokeWidth={4.5} />
            <ellipse cx={142} cy={578} rx={24} ry={11} fill={RK.teal2} stroke={OUT} strokeWidth={4.5} />
            {/* neck */}
            <rect x={108} y={160} width={24} height={34} fill={RK.skin} stroke={OUT} strokeWidth={5} />
            {/* uniform dress */}
            <path d="M62,222 Q62,190 120,186 Q178,190 178,222 L198,474 Q120,492 42,474 Z" fill={RK.white} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M46,452 Q120,468 194,452 L198,474 Q120,492 42,474 Z" fill={RK.teal} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            <path d="M58,322 Q120,334 182,322 L184,342 Q120,354 56,342 Z" fill={RK.teal2} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            <rect x={110} y={326} width={20} height={20} rx={4} fill="#F2C14E" stroke={OUT} strokeWidth={3} />
            <line x1={120} y1={232} x2={120} y2={322} stroke={RK.teal} strokeWidth={4} strokeDasharray="2 14" strokeLinecap="round" />
            <path d="M96,188 L120,232 L104,240 L84,198 Z M144,188 L120,232 L136,240 L156,198 Z" fill={RK.teal} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            <rect x={136} y={252} width={30} height={30} rx={5} fill={RK.white} stroke={RK.teal} strokeWidth={4} />
            <rect x={144} y={240} width={6} height={22} rx={3} fill="#3D7BFF" stroke={OUT} strokeWidth={2} />
            {/* fob watch */}
            <g transform={`rotate(${Math.sin(frame / 10) * 8} 86 236)`}>
              <line x1={86} y1={236} x2={86} y2={256} stroke={RK.teal2} strokeWidth={3} />
              <circle cx={86} cy={264} r={10} fill="#fff" stroke={OUT} strokeWidth={3.5} />
              <line x1={86} y1={264} x2={86} y2={258} stroke={OUT} strokeWidth={2} />
            </g>
            {/* braid over her shoulder */}
            {Array.from({length: 8}).map((_, i) => (
              <ellipse key={i} cx={168 + i * 2 + Math.sin(frame / 14 + i * 0.5) * 1.5} cy={156 + i * 24} rx={14 - i * 0.7} ry={16} fill={RK.hair} stroke={OUT} strokeWidth={4} />
            ))}
            <ellipse cx={184} cy={344} rx={9} ry={6} fill={RK.teal} stroke={OUT} strokeWidth={3} />
            <path d="M178,350 Q184,374 192,352" fill={RK.hair} stroke={OUT} strokeWidth={3.5} />
            {p.clip ? null : arm(SL, EL, HL, 'al')}
            {arm(SR, ER, HR, 'ar', pt > 0.4)}
            {p.clip ? (
              <g>
                <g transform="rotate(-10 112 290)">
                  <rect x={74} y={238} width={82} height={108} rx={8} fill={RK.board} stroke={OUT} strokeWidth={5} />
                  <rect x={82} y={250} width={66} height={88} rx={3} fill={RK.paper} stroke={OUT} strokeWidth={3} />
                  <rect x={100} y={232} width={30} height={14} rx={4} fill="#C9C3D3" stroke={OUT} strokeWidth={3} />
                  {[268, 288, 308, 326].map((yy, i) => (
                    <g key={yy}>
                      <path d={`M88,${yy} l5,5 l8,-9`} stroke={i < 2 || p.tick ? '#1FA35A' : '#C9C3D3'} strokeWidth={3.5} fill="none" strokeLinecap="round" />
                      <line x1={106} y1={yy} x2={142} y2={yy} stroke="#9AA3B8" strokeWidth={3} strokeLinecap="round" />
                    </g>
                  ))}
                </g>
                {arm(SL, EL, HL, 'alc')}
                {p.tick ? <path d={`M${HR.x - 4},${HR.y - 6} L${HR.x - 22},${HR.y + 10}`} stroke="#3D7BFF" strokeWidth={6} strokeLinecap="round" /> : null}
              </g>
            ) : null}
            {/* ears + studs */}
            <ellipse cx={72} cy={128} rx={9} ry={13} fill={RK.skin} stroke={OUT} strokeWidth={4.5} />
            <ellipse cx={168} cy={128} rx={9} ry={13} fill={RK.skin} stroke={OUT} strokeWidth={4.5} />
            <circle cx={71} cy={142} r={4} fill="#F2C14E" stroke={OUT} strokeWidth={2} />
            <circle cx={169} cy={142} r={4} fill="#F2C14E" stroke={OUT} strokeWidth={2} />
            {/* oval face */}
            <ellipse cx={120} cy={126} rx={48} ry={57} fill={RK.skin} stroke={OUT} strokeWidth={SW} />
            <path d="M70,126 Q62,64 120,62 Q178,64 170,126 Q164,92 132,80 L120,70 L108,80 Q76,92 70,126 Z" fill={RK.hair} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            <path d="M112,72 Q94,80 84,102" stroke={RK.grey} strokeWidth={5} fill="none" strokeLinecap="round" />
            {/* nurse cap */}
            <g transform={`rotate(${-4 + Math.sin(frame / 16) * 1.5} 120 60)`}>
              <path d="M78,78 L162,78 L150,34 L90,34 Z" fill={RK.white} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
              <rect x={82} y={62} width={76} height={11} fill={RK.teal} stroke={OUT} strokeWidth={3} />
              <path d="M114,40 h12 v8 h8 v12 h-8 v8 h-12 v-8 h-8 v-12 h8 Z" fill={RK.teal} stroke={OUT} strokeWidth={2.5} transform="translate(0 -4) scale(1 0.72) translate(0 10)" />
            </g>
            <circle cx={120} cy={100} r={4.5} fill="#E8243C" stroke={OUT} strokeWidth={2} />
            {brows()}
            <Eye cx={100} cy={126} r={9} state={eye} lx={lx} ly={ly} />
            <Eye cx={140} cy={126} r={9} state={eye} lx={lx} ly={ly} />
            {/* spectacles */}
            <rect x={83} y={112} width={34} height={28} rx={10} fill="rgba(200,240,255,0.25)" stroke={RK.specs} strokeWidth={4.5} />
            <rect x={123} y={112} width={34} height={28} rx={10} fill="rgba(200,240,255,0.25)" stroke={RK.specs} strokeWidth={4.5} />
            <path d="M117,122 Q120,118 123,122 M83,120 L72,116 M157,120 L168,116" stroke={RK.specs} strokeWidth={4} fill="none" />
            {/* smile lines */}
            <path d="M80,146 l-5,3 M160,146 l5,3" stroke={OUT} strokeWidth={2.5} strokeLinecap="round" opacity={0.5} />
            <path d="M117,136 Q114,146 120,148 Q124,148 125,145" stroke={OUT} strokeWidth={3.5} fill="none" strokeLinecap="round" />
            <ellipse cx={88} cy={154} rx={9} ry={5} fill="#FF6F8E" opacity={mood === 'proud' ? 0.55 : 0.3} />
            <ellipse cx={152} cy={154} rx={9} ry={5} fill="#FF6F8E" opacity={mood === 'proud' ? 0.55 : 0.3} />
            {mouth()}
            {mood === 'worried' || mood === 'alarmed' ? <Sweat frame={frame} x={164} y={88} /> : null}
          </g>
        );
      }}
    </Rig>
  );
};

// ================================================================== Imran
export type ImranMood = 'happy' | 'explain' | 'nervous' | 'shock';
export type ImranProps = {
  x: number;
  y: number;
  s?: number;
  mood?: ImranMood;
  talk?: Win[];
  /** Red toolkit in his left hand. */
  kit?: boolean;
  /** 0..1 right arm pointing up-left. */
  point?: number;
  thumbs?: number;
  wave?: boolean;
  cheer?: number;
  enter?: number;
  until?: number;
  mirror?: boolean;
  look?: 'left' | 'right' | 'up' | 'down';
  hop?: number;
};

const IM = {skin: '#E0A97E', hair: '#1C1418', beard: '#2A1D1E', shirt: '#BFE3FF', vest: '#3FA65A', vest2: '#2D8446', pants: '#5F6480', shoe: '#5A3A26', lan: '#E8475F', box: '#E8475F', box2: '#B92E44'};

export const Imran: React.FC<ImranProps> = (p) => {
  const s = p.s ?? 1;
  const mood = p.mood ?? 'happy';
  const seed = 5.1;
  return (
    <Rig x={p.x} y={p.y} s={s} enter={p.enter} until={p.until} mirror={p.mirror} seed={seed} shake={mood === 'nervous' ? 0.8 : 0} hop={p.hop}>
      {(frame) => {
        const blink = (frame + 11) % 87 < 4;
        const talking = inWin(frame, p.talk) || (mood === 'explain' && !p.talk);
        const mo = talking ? talkOpen(frame, seed) : 0;
        const lx = p.look === 'left' ? -4 : p.look === 'right' ? 4 : 0;
        const ly = p.look === 'down' ? 4 : p.look === 'up' ? -4 : 0;
        const eye: EyeS = blink ? 'closed' : mood === 'shock' || mood === 'nervous' ? 'wide' : 'open';
        const SL = {x: 62, y: 222};
        const SR = {x: 178, y: 222};
        let EL = {x: 42, y: 296};
        let HL = {x: 48, y: 362};
        let ER = {x: 198, y: 296};
        let HR = {x: 192, y: 362};
        const pt = p.point ?? 0;
        if (pt > 0) {
          ER = mix(ER, {x: 222, y: 200}, pt);
          HR = mix(HR, {x: 258, y: 130}, pt);
        }
        const th = p.thumbs ?? 0;
        if (th > 0) {
          ER = mix(ER, {x: 220, y: 270}, th);
          HR = mix(HR, {x: 214, y: 214}, th);
        }
        if (p.wave) {
          const w = Math.sin(frame / 3.1) * 16;
          ER = {x: 220, y: 186};
          HR = {x: 232 + w, y: 100};
        }
        const ch = p.cheer ?? 0;
        if (ch > 0) {
          ER = mix(ER, {x: 220, y: 170}, ch);
          HR = mix(HR, {x: 244, y: 90}, ch);
          if (!p.kit) {
            EL = mix(EL, {x: 20, y: 170}, ch);
            HL = mix(HL, {x: -4, y: 90}, ch);
          }
        }
        const arm = (S: P2, E: P2, H: P2, key: string, extra?: 'finger' | 'thumb') => (
          <g key={key}>
            <Limb d={`M${S.x},${S.y} Q${E.x},${E.y} ${H.x},${H.y}`} color={IM.skin} w={24} />
            <Limb d={`M${S.x},${S.y} L${E.x},${E.y}`} color={IM.shirt} w={30} />
            <ellipse cx={E.x} cy={E.y} rx={18} ry={11} fill={IM.shirt} stroke={OUT} strokeWidth={4} transform={`rotate(${(Math.atan2(E.y - S.y, E.x - S.x) * 180) / Math.PI + 90} ${E.x} ${E.y})`} />
            {extra === 'finger' ? <Limb d={`M${H.x},${H.y} L${H.x + 16},${H.y - 22}`} color={IM.skin} w={8} /> : null}
            {extra === 'thumb' ? <Limb d={`M${H.x},${H.y - 4} L${H.x},${H.y - 26}`} color={IM.skin} w={9} /> : null}
            <circle cx={H.x} cy={H.y} r={15} fill={IM.skin} stroke={OUT} strokeWidth={5} />
          </g>
        );
        const mouth = () => {
          if (talking)
            return (
              <g>
                <ellipse cx={120} cy={168} rx={12 + mo * 2} ry={3 + mo * 9} fill={MOUTH} stroke={OUT} strokeWidth={4} />
                {mo > 0.45 ? <ellipse cx={120} cy={173} rx={6} ry={2.5} fill="#FF7A8A" /> : null}
              </g>
            );
          if (mood === 'shock') return <ellipse cx={120} cy={170} rx={10} ry={13} fill={MOUTH} stroke={OUT} strokeWidth={4} />;
          if (mood === 'nervous') return <path d="M104,170 L136,170" stroke={OUT} strokeWidth={5} strokeLinecap="round" />;
          return (
            <g>
              <path d="M100,160 Q120,190 140,160 Z" fill={MOUTH} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
              <path d="M105,162 L135,162 L133,167 L107,167 Z" fill="#fff" />
            </g>
          );
        };
        const browUp = mood === 'shock' || mood === 'nervous' ? -8 : 0;
        return (
          <g>
            {/* trousers + shoes */}
            <path d="M72,340 L168,340 L172,566 L130,566 L120,404 L110,566 L68,566 Z" fill={IM.pants} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <ellipse cx={90} cy={578} rx={28} ry={12} fill={IM.shoe} stroke={OUT} strokeWidth={4.5} />
            <ellipse cx={152} cy={578} rx={28} ry={12} fill={IM.shoe} stroke={OUT} strokeWidth={4.5} />
            <rect x={108} y={168} width={24} height={30} fill={IM.skin} stroke={OUT} strokeWidth={5} />
            {/* shirt + vest */}
            <path d="M56,226 Q58,192 120,188 Q182,192 184,226 L190,352 Q120,366 50,352 Z" fill={IM.shirt} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M68,214 Q92,202 104,200 L120,250 L136,200 Q148,202 172,214 L182,352 Q120,366 58,352 Z" fill={IM.vest} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M60,334 Q120,346 180,334 L182,352 Q120,366 58,352 Z" fill={IM.vest2} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            {Array.from({length: 12}).map((_, i) => (
              <line key={i} x1={66 + i * 10} y1={338 + Math.sin((i / 11) * Math.PI) * 6} x2={66 + i * 10} y2={352 + Math.sin((i / 11) * Math.PI) * 7} stroke={OUT} strokeWidth={2} opacity={0.35} />
            ))}
            <path d="M100,192 L112,206 L104,214 Z M140,192 L128,206 L136,214 Z" fill="#fff" stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" />
            {/* lanyard + ID */}
            <path d="M102,200 L116,282 M138,200 L124,282" stroke={IM.lan} strokeWidth={5} />
            <g transform={`rotate(${Math.sin(frame / 9) * 5} 120 282)`}>
              <rect x={102} y={280} width={36} height={46} rx={5} fill="#fff" stroke={OUT} strokeWidth={3.5} />
              <rect x={102} y={280} width={36} height={11} rx={4} fill="#3D7BFF" />
              <circle cx={120} cy={304} r={7} fill={IM.skin} stroke={OUT} strokeWidth={2} />
              <line x1={110} y1={318} x2={130} y2={318} stroke={OUT} strokeWidth={2.5} />
            </g>
            {/* left arm (toolkit or free) */}
            {p.kit ? (
              <g>
                {arm(SL, {x: 40, y: 296}, {x: 40, y: 368}, 'al')}
                <g transform={`rotate(${Math.sin(frame / 8) * 3} 40 368)`}>
                  <path d="M16,372 Q16,356 40,356 Q64,356 64,372" stroke={OUT} strokeWidth={6} fill="none" />
                  <rect x={-8} y={372} width={96} height={56} rx={9} fill={IM.box} stroke={OUT} strokeWidth={5} />
                  <rect x={-8} y={372} width={96} height={16} rx={6} fill={IM.box2} stroke={OUT} strokeWidth={4} />
                  <rect x={32} y={394} width={16} height={10} rx={2} fill="#F2C14E" stroke={OUT} strokeWidth={2.5} />
                  <path d="M76,372 l12,-22 l6,4 l-10,20" fill="#C9D3E8" stroke={OUT} strokeWidth={3} />
                </g>
                <circle cx={40} cy={364} r={15} fill={IM.skin} stroke={OUT} strokeWidth={5} />
              </g>
            ) : (
              arm(SL, EL, HL, 'al')
            )}
            {arm(SR, ER, HR, 'ar', pt > 0.4 ? 'finger' : th > 0.4 ? 'thumb' : undefined)}
            {/* ears */}
            <ellipse cx={64} cy={130} rx={10} ry={14} fill={IM.skin} stroke={OUT} strokeWidth={4.5} />
            <ellipse cx={176} cy={130} rx={10} ry={14} fill={IM.skin} stroke={OUT} strokeWidth={4.5} />
            {/* round face */}
            <circle cx={120} cy={128} r={57} fill={IM.skin} stroke={OUT} strokeWidth={SW} />
            {/* curly hair */}
            {Array.from({length: 9}).map((_, i) => {
              const a = Math.PI * (1.08 + (i / 8) * 0.84);
              return <circle key={i} cx={120 + Math.cos(a) * 50} cy={108 + Math.sin(a) * 46} r={19} fill={IM.hair} stroke={OUT} strokeWidth={4} />;
            })}
            <path d="M72,104 Q120,70 168,104 Q140,88 120,92 Q96,88 72,104 Z" fill={IM.hair} />
            {/* beard */}
            <path d="M64,128 Q66,204 120,206 Q174,204 176,128 Q170,160 156,164 Q138,154 120,156 Q102,154 84,164 Q70,160 64,128 Z" fill={IM.beard} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
            <path d="M98,158 Q120,146 142,158 Q130,156 120,158 Q110,156 98,158 Z" fill={IM.beard} stroke={OUT} strokeWidth={3} />
            <path d={`M84,${106 + browUp} Q98,${98 + browUp} 112,${104 + browUp} M128,${104 + browUp} Q142,${98 + browUp} 156,${106 + browUp}`} stroke={OUT} strokeWidth={7} fill="none" strokeLinecap="round" />
            <Eye cx={100} cy={124} r={11} state={eye} lx={lx} ly={ly} />
            <Eye cx={140} cy={124} r={11} state={eye} lx={lx} ly={ly} />
            <ellipse cx={120} cy={142} rx={9} ry={7} fill="#D08E64" stroke={OUT} strokeWidth={3.5} />
            {mouth()}
            {mood === 'nervous' ? <Sweat frame={frame} x={170} y={84} /> : null}
          </g>
        );
      }}
    </Rig>
  );
};

// ================================================================== Stranger
export type StrangerMood = 'sly' | 'dizzy' | 'sad';
export const Stranger: React.FC<{x: number; y: number; s?: number; mood?: StrangerMood; enter?: number; until?: number; mirror?: boolean; letter?: boolean; knock?: number; opacity?: number}> = (p) => {
  const s = p.s ?? 1;
  const mood = p.mood ?? 'sly';
  const C = {coat: '#6F6A8E', coat2: '#55507A', hat: '#3A3550', band: '#C9B5FF', skin: '#C7A07E', glass: '#1A1622'};
  return (
    <Rig x={p.x} y={p.y} s={s} enter={p.enter} until={p.until} mirror={p.mirror} seed={7.7} shake={mood === 'dizzy' ? 1.4 : 0} opacity={p.opacity}>
      {(frame) => {
        const kn = p.knock ?? 0;
        const tap = kn > 0 ? Math.abs(Math.sin(frame * 0.6)) * 14 * kn : 0;
        return (
          <g>
            <rect x={90} y={500} width={22} height={74} fill="#3A3550" stroke={OUT} strokeWidth={5} />
            <rect x={128} y={500} width={22} height={74} fill="#3A3550" stroke={OUT} strokeWidth={5} />
            <ellipse cx={96} cy={580} rx={26} ry={10} fill="#1E1A28" stroke={OUT} strokeWidth={4} />
            <ellipse cx={146} cy={580} rx={26} ry={10} fill="#1E1A28" stroke={OUT} strokeWidth={4} />
            {/* trench coat */}
            <path d="M60,224 Q62,192 120,188 Q178,192 180,224 L200,512 Q120,526 40,512 Z" fill={C.coat} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M120,200 L120,512" stroke={C.coat2} strokeWidth={5} />
            <path d="M52,330 Q120,344 188,330 L190,350 Q120,364 50,350 Z" fill={C.coat2} stroke={OUT} strokeWidth={4} />
            {[250, 290, 380, 430].map((yy) => (
              <circle key={yy} cx={134} cy={yy} r={5} fill="#2B2233" />
            ))}
            {/* raised collar */}
            <path d="M80,176 L104,236 L120,200 L136,236 L160,176 L150,216 L120,190 L90,216 Z" fill={C.coat2} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
            {/* arms */}
            {kn > 0 ? (
              <>
                <Limb d={`M176,226 Q${214 + tap * 0.3},${200} ${236 + tap},${150}`} color={C.coat} w={30} />
                <circle cx={236 + tap} cy={146} r={16} fill={C.skin} stroke={OUT} strokeWidth={5} />
              </>
            ) : (
              <Limb d="M176,226 Q196,290 170,346" color={C.coat} w={30} />
            )}
            {p.letter ? (
              <g transform={`rotate(${-12 + Math.sin(frame / 6) * 4} 40 300)`}>
                <Limb d="M64,226 Q30,270 40,310" color={C.coat} w={30} />
                <rect x={2} y={290} width={70} height={46} rx={5} fill="#fff" stroke={OUT} strokeWidth={4} />
                <path d="M2,292 L37,318 L72,292" stroke={OUT} strokeWidth={3.5} fill="none" />
                <circle cx={40} cy={310} r={14} fill={C.skin} stroke={OUT} strokeWidth={5} />
              </g>
            ) : (
              <Limb d="M64,226 Q44,290 70,346" color={C.coat} w={30} />
            )}
            {/* head */}
            <rect x={108} y={160} width={24} height={30} fill={C.skin} stroke={OUT} strokeWidth={5} />
            <path d="M74,120 Q74,60 120,60 Q166,60 166,120 Q166,184 120,186 Q74,184 74,120 Z" fill={C.skin} stroke={OUT} strokeWidth={SW} />
            {/* stubble */}
            {Array.from({length: 14}).map((_, i) => (
              <circle key={i} cx={88 + (i % 7) * 11} cy={160 + Math.floor(i / 7) * 10 + Math.sin(i) * 2} r={1.8} fill={OUT} opacity={0.5} />
            ))}
            {/* sunglasses */}
            <path d="M80,112 L114,112 Q112,134 96,134 Q80,134 80,112 Z M126,112 L160,112 Q160,134 144,134 Q128,134 126,112 Z" fill={C.glass} stroke={OUT} strokeWidth={4} />
            <path d="M114,114 L126,114" stroke={OUT} strokeWidth={4} />
            <path d="M86,116 l8,0" stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.7} />
            {mood === 'sly' ? <path d="M100,158 Q124,168 140,150" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" /> : mood === 'sad' ? <path d="M102,164 Q120,152 138,164" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" /> : <path d="M104,162 q5,-6 9,0 q5,6 9,0 q5,-6 9,0" stroke={OUT} strokeWidth={4.5} fill="none" strokeLinecap="round" />}
            {/* fedora */}
            <g transform={`rotate(${-6 + (mood === 'dizzy' ? Math.sin(frame / 3) * 10 : 0)} 120 70)`}>
              <ellipse cx={120} cy={74} rx={70} ry={14} fill={C.hat} stroke={OUT} strokeWidth={5} />
              <path d="M82,74 Q80,24 120,22 Q160,24 158,74 Z" fill={C.hat} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
              <path d="M84,58 L156,58 L157,70 L83,70 Z" fill={C.band} stroke={OUT} strokeWidth={3} />
              <path d="M108,26 Q120,36 132,26" stroke={OUT} strokeWidth={4} fill="none" />
            </g>
            {mood === 'dizzy'
              ? [0, 1, 2].map((i) => {
                  const a = frame / 5 + (i * Math.PI * 2) / 3;
                  return <path key={i} d="M0,-12 L3,-3 L12,0 L3,3 L0,12 L-3,3 L-12,0 L-3,-3 Z" transform={`translate(${120 + Math.cos(a) * 60} ${20 + Math.sin(a) * 14})`} fill="#FFE45C" stroke={OUT} strokeWidth={2.5} />;
                })
              : null}
          </g>
        );
      }}
    </Rig>
  );
};

// ================================================================== Monitor character (SVG group)
export type PcMood = 'happy' | 'sad' | 'sleep' | 'alert' | 'off' | 'proud';
/** Monitor with a face; (x, y) = bottom centre of its base, w = monitor width. Render inside an <svg>. */
export const Pc: React.FC<{x: number; y: number; w?: number; mood?: PcMood; enter?: number; until?: number; shield?: number; bar?: number; seed?: number; color?: string; grey?: number}> = (p) => {
  const frame = useCurrentFrame();
  const w = p.w ?? 120;
  const k = w / 120;
  const [sx, sy] = p.enter !== undefined ? squash(frame, p.enter, p.until) : p.until !== undefined ? squash(frame, -100, p.until) : [1, 1];
  if (sx <= 0.01) return null;
  const seed = p.seed ?? 0;
  const mood = p.mood ?? 'happy';
  const blink = (frame + seed * 19) % 80 < 4;
  const bob = mood === 'off' || mood === 'sleep' ? 0 : Math.sin(frame / 7 + seed) * 2.5;
  const scr = mood === 'off' ? '#4A4560' : mood === 'sad' ? '#B9C2E8' : mood === 'alert' ? '#FFE08A' : mood === 'sleep' ? '#8E9AC8' : '#9EF0C4';
  const body = p.color ?? '#EDEFF7';
  const sh = p.shield ?? 0;
  const eyes = () => {
    if (mood === 'off') return <path d="M-26,-62 L-12,-62 M12,-62 L26,-62" stroke="#2B2233" strokeWidth={5} strokeLinecap="round" />;
    if (mood === 'sleep' || blink) return <path d="M-28,-62 Q-19,-55 -10,-62 M10,-62 Q19,-55 28,-62" stroke={OUT} strokeWidth={4.5} fill="none" strokeLinecap="round" />;
    if (mood === 'proud') return <path d="M-28,-58 Q-19,-70 -10,-58 M10,-58 Q19,-70 28,-58" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />;
    const r = mood === 'alert' ? 9 : 7;
    return (
      <g>
        <ellipse cx={-19} cy={-63} rx={r} ry={r * 1.2} fill={OUT} />
        <ellipse cx={19} cy={-63} rx={r} ry={r * 1.2} fill={OUT} />
        <circle cx={-17} cy={-66} r={2.4} fill="#fff" />
        <circle cx={21} cy={-66} r={2.4} fill="#fff" />
      </g>
    );
  };
  const mouth = () => {
    if (mood === 'off') return null;
    if (mood === 'sad') return <path d="M-12,-36 Q0,-46 12,-36" stroke={OUT} strokeWidth={4.5} fill="none" strokeLinecap="round" />;
    if (mood === 'alert') return <ellipse cx={0} cy={-38} rx={7} ry={9} fill={MOUTH} stroke={OUT} strokeWidth={3.5} />;
    if (mood === 'sleep') return <ellipse cx={0} cy={-38} rx={5} ry={4} fill={MOUTH} stroke={OUT} strokeWidth={3} />;
    return <path d="M-13,-44 Q0,-26 13,-44 Z" fill={MOUTH} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />;
  };
  return (
    <g transform={`translate(${p.x} ${p.y}) scale(${k * sx} ${k * sy})`} opacity={1 - 0.5 * (p.grey ?? 0)}>
      <ellipse cx={0} cy={0} rx={46} ry={8} fill="rgba(43,34,51,0.25)" />
      <path d="M-34,0 Q-34,-12 0,-12 Q34,-12 34,0 Z" fill={body} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      <rect x={-10} y={-26} width={20} height={16} fill={body} stroke={OUT} strokeWidth={4.5} />
      <g transform={`translate(0 ${bob})`}>
        <rect x={-60} y={-124} width={120} height={100} rx={18} fill={body} stroke={OUT} strokeWidth={SW} />
        <rect x={-48} y={-112} width={96} height={72} rx={10} fill={scr} stroke={OUT} strokeWidth={4} />
        <rect x={-42} y={-107} width={26} height={7} rx={3.5} fill="#fff" opacity={0.55} />
        {eyes()}
        {mouth()}
        {mood === 'happy' || mood === 'proud' ? (
          <>
            <circle cx={-32} cy={-46} r={6} fill="#FF8FA3" opacity={0.6} />
            <circle cx={32} cy={-46} r={6} fill="#FF8FA3" opacity={0.6} />
          </>
        ) : null}
        <circle cx={44} cy={-31} r={4} fill={mood === 'off' ? '#5E5873' : (Math.floor(frame / 6) + seed) % 2 ? '#3BE07A' : '#1E7A45'} />
        {p.bar !== undefined ? (
          <g>
            <rect x={-40} y={-50} width={80} height={12} rx={6} fill="#fff" stroke={OUT} strokeWidth={3} />
            <rect x={-38} y={-48} width={Math.max(0, Math.min(1, p.bar)) * 76} height={8} rx={4} fill="#3D7BFF" />
          </g>
        ) : null}
        {mood === 'alert' ? (
          <text x={48} y={-120} {...txt(44, '#E8243C')} stroke={OUT} strokeWidth={4} paintOrder="stroke" transform={`rotate(${Math.sin(frame / 3) * 8} 54 -130)`}>
            !
          </text>
        ) : null}
        {mood === 'sleep'
          ? [0, 1].map((i) => {
              const t = ((frame + i * 20 + seed * 7) % 40) / 40;
              return (
                <text key={i} x={46 + t * 30} y={-110 - t * 50} {...txt(26 + t * 14, '#6A7BFF')} stroke="#fff" strokeWidth={5} paintOrder="stroke" opacity={Math.sin(t * Math.PI)}>
                  z
                </text>
              );
            })
          : null}
      </g>
      {sh > 0 ? (
        <g transform={`translate(52 -118) scale(${sh})`}>
          <path d="M0,-26 L22,-18 Q22,12 0,26 Q-22,12 -22,-18 Z" fill="#3BC47A" stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
          <path d="M-9,0 L-2,8 L10,-8" stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ) : null}
    </g>
  );
};

// ================================================================== NAT Gateway booth (SVG group)
export type ClerkMood = 'ok' | 'busy' | 'no' | 'off';
/**
 * Courier service window with a clerk. (x, y) = bottom centre; booth is 300 wide × 330 tall at s = 1.
 * stamp 0..1 brings the rubber stamp down; no 0..1 shakes the head; off 0..1 pulls the shutter down.
 */
export const NatBooth: React.FC<{x: number; y: number; s?: number; mood?: ClerkMood; stamp?: number; no?: number; off?: number; enter?: number; until?: number; label?: boolean; grey?: number}> = (p) => {
  const frame = useCurrentFrame();
  const s = p.s ?? 1;
  const [sx, sy] = p.enter !== undefined ? squash(frame, p.enter, p.until) : [1, 1];
  if (sx <= 0.01) return null;
  const mood = p.mood ?? 'ok';
  const stamp = p.stamp ?? 0;
  const no = p.no ?? 0;
  const off = p.off ?? 0;
  const shake = Math.sin(frame * 0.9) * 10 * no;
  const blink = (frame + 13) % 76 < 4;
  const C = {wall: '#FFE2B8', wall2: '#F4C98A', awn: '#2DB3A6', skin: '#C98B5E', vest: '#FF8A3D', visor: '#3BC47A'};
  return (
    <g transform={`translate(${p.x} ${p.y}) scale(${s * sx} ${s * sy})`} opacity={1 - 0.45 * (p.grey ?? 0)}>
      {/* booth body */}
      <rect x={-150} y={-300} width={300} height={300} rx={14} fill={C.wall} stroke={OUT} strokeWidth={SW} />
      <rect x={-150} y={-60} width={300} height={60} fill={C.wall2} stroke={OUT} strokeWidth={5} />
      {/* window interior */}
      <rect x={-110} y={-250} width={220} height={170} rx={12} fill="#CFEFFF" stroke={OUT} strokeWidth={5} />
      <rect x={-104} y={-140} width={208} height={54} fill="#9ED9F2" />
      {/* parcel shelf behind the clerk */}
      {[-84, -50, 60].map((bx, i) => (
        <rect key={i} x={bx} y={-156 - (i % 2) * 8} width={26} height={22 + (i % 2) * 8} rx={3} fill="#D9A46A" stroke={OUT} strokeWidth={3} />
      ))}
      {/* clerk */}
      <g transform={`translate(0 ${mood === 'off' ? 30 : Math.sin(frame / 8) * 2}) rotate(${shake * 0.5} 0 -150)`}>
        <path d="M-56,-84 Q-56,-128 0,-130 Q56,-128 56,-84 Z" fill={C.vest} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
        <path d="M-10,-128 L0,-108 L10,-128" fill="#fff" stroke={OUT} strokeWidth={3} />
        <circle cx={0} cy={-170} r={40} fill={C.skin} stroke={OUT} strokeWidth={5} />
        <path d="M-40,-176 Q-44,-150 -34,-140 M40,-176 Q44,-150 34,-140" stroke="#5A3A26" strokeWidth={9} fill="none" strokeLinecap="round" />
        {/* visor cap */}
        <path d="M-40,-190 Q0,-222 40,-190 L40,-184 L-40,-184 Z" fill={C.visor} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        <path d="M-44,-186 Q0,-178 54,-184 L50,-174 Q0,-168 -44,-178 Z" fill="#2A9A5E" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        {mood === 'off' || blink ? (
          <path d="M-22,-166 q8,6 16,0 M6,-166 q8,6 16,0" stroke={OUT} strokeWidth={4} fill="none" strokeLinecap="round" />
        ) : (
          <g>
            <circle cx={-14} cy={-166} r={6} fill={OUT} />
            <circle cx={14} cy={-166} r={6} fill={OUT} />
            <circle cx={-12} cy={-168} r={2} fill="#fff" />
            <circle cx={16} cy={-168} r={2} fill="#fff" />
          </g>
        )}
        {mood === 'no' ? <path d="M-26,-182 L-6,-176 M26,-182 L6,-176" stroke={OUT} strokeWidth={4.5} strokeLinecap="round" /> : null}
        {/* moustache + mouth */}
        <path d="M-22,-148 Q-10,-158 0,-150 Q10,-158 22,-148 Q12,-144 0,-146 Q-12,-144 -22,-148 Z" fill="#3A2420" stroke={OUT} strokeWidth={3} />
        {mood === 'no' ? <path d="M-10,-136 Q0,-142 10,-136" stroke={OUT} strokeWidth={4} fill="none" strokeLinecap="round" /> : mood === 'off' ? null : <path d="M-10,-140 Q0,-130 10,-140" stroke={OUT} strokeWidth={4} fill="none" strokeLinecap="round" />}
        {/* stamp hand */}
        <g transform={`translate(${70} ${-150 + stamp * 62})`}>
          <rect x={-12} y={-30} width={24} height={26} rx={8} fill="#8A4B2A" stroke={OUT} strokeWidth={3.5} />
          <rect x={-20} y={-6} width={40} height={14} rx={3} fill="#E8243C" stroke={OUT} strokeWidth={3.5} />
          <circle cx={0} cy={-34} r={13} fill={C.skin} stroke={OUT} strokeWidth={4} />
        </g>
      </g>
      {/* counter ledge */}
      <rect x={-130} y={-86} width={260} height={22} rx={6} fill="#FFFDF2" stroke={OUT} strokeWidth={5} />
      {stamp > 0.85 ? <circle cx={70} cy={-82} r={22 * stamp} fill="none" stroke="#E8243C" strokeWidth={4} opacity={0.6} /> : null}
      {/* shutter */}
      {off > 0 ? (
        <g>
          <rect x={-110} y={-250} width={220} height={170 * off} fill="#8C8399" stroke={OUT} strokeWidth={5} />
          {Array.from({length: Math.floor(8 * off)}).map((_, i) => (
            <line key={i} x1={-106} x2={106} y1={-250 + (i + 1) * 20} y2={-250 + (i + 1) * 20} stroke={OUT} strokeWidth={3} opacity={0.5} />
          ))}
        </g>
      ) : null}
      {/* awning */}
      <g transform={`translate(0 -300)`}>
        {Array.from({length: 6}).map((_, i) => (
          <path key={i} d={`M${-160 + i * 53.3},0 L${-160 + (i + 1) * 53.3},0 L${-160 + (i + 1) * 53.3},26 Q${-160 + (i + 0.5) * 53.3},42 ${-160 + i * 53.3},26 Z`} fill={i % 2 ? '#fff' : C.awn} stroke={OUT} strokeWidth={4} />
        ))}
      </g>
      {/* sign */}
      {p.label !== false ? (
        <g transform={`translate(0 -330) rotate(${Math.sin(frame / 14) * 1.2})`}>
          <rect x={-130} y={-34} width={260} height={56} rx={14} fill="#FFD84A" stroke={OUT} strokeWidth={5} />
          <text x={0} y={7} textAnchor="middle" {...txt(36)}>
            NAT Gateway
          </text>
        </g>
      ) : null}
    </g>
  );
};

// ================================================================== Updates truck (SVG group)
/** Delivery van; (x, y) = ground point under its middle. Faces right unless mirror. */
export const Truck: React.FC<{x: number; y: number; s?: number; mirror?: boolean; honk?: number; label?: string; spin?: number}> = ({x, y, s = 1, mirror, honk = 0, label = 'Updates', spin = 1}) => {
  const frame = useCurrentFrame();
  const rumble = Math.sin(frame * 1.3) * 1.5 * spin;
  const rot = frame * 9 * spin;
  return (
    <g transform={`translate(${x} ${y}) scale(${(mirror ? -1 : 1) * s} ${s})`}>
      <ellipse cx={0} cy={0} rx={110} ry={10} fill="rgba(43,34,51,0.25)" />
      <g transform={`translate(0 ${rumble - honk * 10})`}>
        <rect x={-110} y={-140} width={150} height={112} rx={12} fill="#FFB938" stroke={OUT} strokeWidth={SW} />
        <path d="M40,-104 L78,-104 Q100,-100 108,-70 L112,-28 L40,-28 Z" fill="#5B8CFF" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
        <path d="M52,-94 L76,-94 Q90,-90 96,-66 L52,-66 Z" fill="#CFEFFF" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        <rect x={-112} y={-38} width={226} height={14} rx={6} fill="#C9C3D3" stroke={OUT} strokeWidth={4} />
        <circle cx={108} cy={-48} r={6} fill="#FFE45C" stroke={OUT} strokeWidth={3} />
        {/* label + download arrow */}
        <g transform={mirror ? 'scale(-1 1) translate(70 0)' : undefined}>
          <text x={-35} y={-94} textAnchor="middle" {...txt(30)}>
            {label}
          </text>
          <path d="M-35,-84 L-35,-56 M-48,-68 L-35,-54 L-22,-68" stroke={OUT} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        {[-68, 70].map((wx) => (
          <g key={wx} transform={`translate(${wx} -18) rotate(${rot})`}>
            <circle r={22} fill="#3A3550" stroke={OUT} strokeWidth={5} />
            <circle r={9} fill="#C9C3D3" stroke={OUT} strokeWidth={3} />
            <line x1={-16} y1={0} x2={16} y2={0} stroke="#C9C3D3" strokeWidth={3} />
          </g>
        ))}
      </g>
      {honk > 0.05 ? (
        <g opacity={honk} transform={`translate(${130} -100)`}>
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M${10 + i * 12},${-20 - i * 6} q14,20 0,40`} stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />
          ))}
        </g>
      ) : null}
    </g>
  );
};

// ================================================================== tokens (SVG groups)
/** Envelope token centred at (x, y) with an optional tag above it (≥ 26 px text). */
export const Letter: React.FC<{x: number; y: number; s?: number; tag?: string; tagBg?: string; seal?: string; rot?: number}> = ({x, y, s = 1, tag, tagBg = '#fff', seal = '#E8243C', rot = 0}) => {
  const frame = useCurrentFrame();
  const tw = tag ? tag.length * 15 + 30 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot + Math.sin(frame / 4) * 4})`}>
      <rect x={-34} y={-24} width={68} height={48} rx={6} fill="#fff" stroke={OUT} strokeWidth={5} />
      <path d="M-34,-22 L0,6 L34,-22" stroke={OUT} strokeWidth={4} fill="none" strokeLinejoin="round" />
      <circle cx={0} cy={6} r={9} fill={seal} stroke={OUT} strokeWidth={3} />
      {tag ? (
        <g transform="translate(0 -52)">
          <rect x={-tw / 2} y={-22} width={tw} height={42} rx={21} fill={tagBg} stroke={OUT} strokeWidth={4} />
          <text x={0} y={9} textAnchor="middle" {...txt(26)}>
            {tag}
          </text>
        </g>
      ) : null}
    </g>
  );
};

/** Update parcel (box with a green shield) centred at (x, y). */
export const Parcel: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => {
  const frame = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot + Math.sin(frame / 5) * 5})`}>
      <rect x={-32} y={-28} width={64} height={56} rx={6} fill="#D9A46A" stroke={OUT} strokeWidth={5} />
      <path d="M-32,-12 L32,-12 M0,-28 L0,-12" stroke={OUT} strokeWidth={4} />
      <path d="M0,-6 L14,-1 Q14,16 0,24 Q-14,16 -14,-1 Z" fill="#3BC47A" stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" />
    </g>
  );
};

// ================================================================== Hospital world
/** Building + floor geometry shared by the reel. */
export const HB = {x0: 300, x1: 990, top: 596, slab: 928, slab2: 952, ground: 1320, doorX: 300, doorY: 1110};
export const PCS = [560, 720, 880];
export const PC_Y = 858;
export const NAT_X = 820;

const Cloud: React.FC<{x: number; y: number; w: number; fill?: string}> = ({x, y, w, fill = '#fff'}) => (
  <g transform={`translate(${x} ${y}) scale(${w / 200})`}>
    <path d="M-90,20 Q-100,-14 -64,-18 Q-58,-56 -16,-48 Q4,-78 44,-56 Q86,-62 84,-22 Q112,-12 96,20 Z" fill={fill} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
  </g>
);

/** Sky, street and the cutaway hospital (full-frame SVG). */
export const HospitalWorld: React.FC<{doorOpen?: number; lockGlow?: number; dim?: number; internet?: boolean}> = ({doorOpen = 0, lockGlow = 0, dim = 0, internet = true}) => {
  const frame = useCurrentFrame();
  const {x0, x1, top, slab, slab2, ground, doorY} = HB;
  const dw = 70 * (1 - 0.82 * doorOpen);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{position: 'absolute', left: 0, top: 0}}>
      <defs>
        <linearGradient id="natSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7FC8F8" />
          <stop offset="1" stopColor="#D8F1FF" />
        </linearGradient>
      </defs>
      <rect width={1080} height={1920} fill="url(#natSky)" />
      <circle cx={940} cy={300} r={58} fill="#FFE45C" stroke={OUT} strokeWidth={5} />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <line key={i} x1={940 + Math.cos(i * 0.785 + frame / 60) * 74} y1={300 + Math.sin(i * 0.785 + frame / 60) * 74} x2={940 + Math.cos(i * 0.785 + frame / 60) * 94} y2={300 + Math.sin(i * 0.785 + frame / 60) * 94} stroke="#FFC93C" strokeWidth={7} strokeLinecap="round" />
      ))}
      <Cloud x={((frame * 0.5) % 1400) - 200} y={430} w={160} />
      <Cloud x={((frame * 0.35 + 700) % 1400) - 200} y={300} w={120} />
      {/* internet cloud over the street */}
      {internet ? (
        <g transform={`translate(150 ${700 + Math.sin(frame / 20) * 6})`}>
          <Cloud x={0} y={0} w={250} fill="#EAF6FF" />
          <circle cx={0} cy={-40} r={22} fill="#8FD3FF" stroke={OUT} strokeWidth={4} />
          <path d="M-22,-40 L22,-40 M0,-62 Q-14,-40 0,-18 M0,-62 Q14,-40 0,-18" stroke={OUT} strokeWidth={3} fill="none" />
          <text x={0} y={14} textAnchor="middle" {...txt(32)}>
            Internet
          </text>
        </g>
      ) : null}
      {/* ground: road + plaza */}
      <rect x={0} y={ground} width={1080} height={110} fill="#6E6A86" stroke={OUT} strokeWidth={5} />
      {Array.from({length: 8}).map((_, i) => (
        <rect key={i} x={((i * 160 - frame * 0) % 1280) - 20} y={ground + 50} width={80} height={10} rx={5} fill="#FFE45C" />
      ))}
      <rect x={0} y={ground + 110} width={1080} height={1920 - ground - 110} fill="#9FD9A0" />
      <rect x={0} y={ground + 110} width={1080} height={26} fill="#D9D2E3" stroke={OUT} strokeWidth={4} />
      {[120, 960].map((hx) => (
        <g key={hx}>
          <ellipse cx={hx} cy={1600} rx={90} ry={44} fill="#5CB86A" stroke={OUT} strokeWidth={5} />
          <ellipse cx={hx + 40} cy={1584} rx={50} ry={30} fill="#6FCB7B" stroke={OUT} strokeWidth={4} />
        </g>
      ))}
      {/* street lamp */}
      <g>
        <rect x={34} y={1010} width={12} height={310} fill="#4A4560" stroke={OUT} strokeWidth={3} />
        <path d="M40,1012 Q40,980 74,980" stroke="#4A4560" strokeWidth={10} fill="none" strokeLinecap="round" />
        <ellipse cx={80} cy={986} rx={18} ry={10} fill="#FFE45C" stroke={OUT} strokeWidth={4} />
      </g>
      {/* building shell */}
      <rect x={x0 - 14} y={top - 40} width={x1 - x0 + 28} height={44} rx={8} fill="#C9B5FF" stroke={OUT} strokeWidth={SW} />
      <rect x={x0} y={top} width={x1 - x0} height={ground - top} fill="#F4EEF8" stroke={OUT} strokeWidth={SW} />
      {/* private floor interior */}
      <rect x={x0 + 18} y={top + 10} width={x1 - x0 - 36} height={slab - top - 10} fill="#E3EEFF" stroke={OUT} strokeWidth={4} />
      {Array.from({length: 6}).map((_, i) => (
        <line key={i} x1={x0 + 18 + (i + 1) * 108} y1={top + 10} x2={x0 + 18 + (i + 1) * 108} y2={slab} stroke="#CBDDF8" strokeWidth={3} />
      ))}
      {/* public floor interior */}
      <rect x={x0 + 18} y={slab2} width={x1 - x0 - 36} height={ground - slab2} fill="#FFF1D9" stroke={OUT} strokeWidth={4} />
      {Array.from({length: 7}).map((_, i) => (
        <line key={i} x1={x0 + 18 + i * 100} y1={ground - 6} x2={x0 + 60 + i * 100} y2={ground - 40} stroke="#F0D9B0" strokeWidth={3} />
      ))}
      <rect x={x0} y={slab} width={x1 - x0} height={slab2 - slab} fill="#B8AFC9" stroke={OUT} strokeWidth={5} />
      {/* potted plant + bench on the public floor */}
      <g transform={`translate(648 ${ground}) rotate(${Math.sin(frame / 20) * 2})`}>
        <path d="M0,-60 Q-40,-120 -30,-150 Q-6,-120 0,-70 Q6,-130 30,-150 Q40,-110 0,-60 Z" fill="#5CB86A" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        <path d="M-24,-62 L24,-62 L18,0 L-18,0 Z" fill="#E86A1C" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
      </g>
      <g>
        <rect x={392} y={ground - 58} width={60} height={14} rx={5} fill="#7FA6E0" stroke={OUT} strokeWidth={4} />
        <rect x={398} y={ground - 44} width={8} height={44} fill="#4A4560" />
        <rect x={438} y={ground - 44} width={8} height={44} fill="#4A4560" />
      </g>
      {/* hospital sign on the roof */}
      <g transform={`translate(860 ${top - 60})`}>
        <rect x={-110} y={-26} width={220} height={52} rx={14} fill="#fff" stroke={OUT} strokeWidth={5} />
        <path d="M-84,-12 h10 v-10 h12 v10 h10 v12 h-10 v10 h-12 v-10 h-10 Z" fill="#E8243C" stroke={OUT} strokeWidth={2.5} transform="translate(-6 6)" />
        <text x={18} y={12} textAnchor="middle" {...txt(30)}>
          Hospital
        </text>
      </g>
      {/* records room furniture: file cabinets + long desk */}
      {[340, 420].map((cx, i) => (
        <g key={cx}>
          <rect x={cx - 34} y={slab - 200} width={68} height={200} rx={6} fill={i ? '#8FB4E8' : '#7FA6E0'} stroke={OUT} strokeWidth={5} />
          {[0, 1, 2].map((d) => (
            <g key={d}>
              <rect x={cx - 26} y={slab - 190 + d * 64} width={52} height={54} rx={4} fill="#B8D0F2" stroke={OUT} strokeWidth={3} />
              <rect x={cx - 10} y={slab - 172 + d * 64} width={20} height={6} rx={3} fill={OUT} />
              <rect x={cx - 18} y={slab - 158 + d * 64} width={36} height={14} rx={2} fill="#fff" stroke={OUT} strokeWidth={2} />
            </g>
          ))}
        </g>
      ))}
      <rect x={470} y={PC_Y} width={492} height={18} rx={6} fill="#C98B5E" stroke={OUT} strokeWidth={5} />
      {[490, 940].map((lx) => (
        <rect key={lx} x={lx - 8} y={PC_Y + 18} width={16} height={slab - PC_Y - 18} fill="#A86C48" stroke={OUT} strokeWidth={4} />
      ))}
      {/* lock on the records wall */}
      <g transform={`translate(${x0} 760)`}>
        {lockGlow > 0 ? <circle r={60 + 6 * Math.sin(frame / 4)} fill="#FFE45C" opacity={0.45 * lockGlow} /> : null}
        <path d="M-20,-14 L-20,-34 Q-20,-56 0,-56 Q20,-56 20,-34 L20,-14" stroke={OUT} strokeWidth={9} fill="none" />
        <path d="M-20,-14 L-20,-34 Q-20,-56 0,-56 Q20,-56 20,-34 L20,-14" stroke="#C9C3D3" strokeWidth={4} fill="none" />
        <rect x={-30} y={-18} width={60} height={50} rx={9} fill="#FFC93C" stroke={OUT} strokeWidth={5} />
        <circle cx={0} cy={2} r={7} fill={OUT} />
        <rect x={-3} y={2} width={6} height={14} fill={OUT} />
      </g>
      {/* main door (Internet Gateway) in the left wall */}
      <g>
        <path d={`M${x0 - 62},${ground} L${x0 - 62},${doorY + 50} Q${x0 - 62},${doorY - 12} ${x0},${doorY - 12} Q${x0 + 62},${doorY - 12} ${x0 + 62},${doorY + 50} L${x0 + 62},${ground} Z`} fill="#4A3A5E" stroke={OUT} strokeWidth={SW} />
        <path d={`M${x0 - 48},${ground} L${x0 - 48},${doorY + 52} Q${x0 - 48},${doorY + 2} ${x0},${doorY + 2} Q${x0 + 48},${doorY + 2} ${x0 + 48},${doorY + 52} L${x0 + 48},${ground} Z`} fill="#FFF3C4" opacity={0.4 + 0.6 * doorOpen} />
        <g>
          <path d={`M${x0 - 48},${ground} L${x0 - 48},${doorY + 52} Q${x0 - 48},${doorY + 4} ${x0 - 48 + dw * 0.68},${doorY + 4} L${x0 - 48 + dw * 0.68},${ground} Z`} fill="#8A5A3C" stroke={OUT} strokeWidth={4} />
          <path d={`M${x0 + 48},${ground} L${x0 + 48},${doorY + 52} Q${x0 + 48},${doorY + 4} ${x0 + 48 - dw * 0.68},${doorY + 4} L${x0 + 48 - dw * 0.68},${ground} Z`} fill="#8A5A3C" stroke={OUT} strokeWidth={4} />
          {doorOpen < 0.5 ? (
            <>
              <circle cx={x0 - 8} cy={doorY + 120} r={5} fill="#FFC93C" stroke={OUT} strokeWidth={2} />
              <circle cx={x0 + 8} cy={doorY + 120} r={5} fill="#FFC93C" stroke={OUT} strokeWidth={2} />
            </>
          ) : null}
        </g>
      </g>
      {dim > 0 ? <rect width={1080} height={1920} fill="#FFF6E5" opacity={dim} /> : null}
    </svg>
  );
};

/** Two-way or one-way arrow badge centred at (x, y). */
export const ArrowBadge: React.FC<{x: number; y: number; kind: 'two' | 'out'; s?: number; color?: string}> = ({x, y, kind, s = 1, color = '#fff'}) => {
  const frame = useCurrentFrame();
  const n = Math.sin(frame / 5) * 5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-62} y={-34} width={124} height={68} rx={34} fill={color} stroke={OUT} strokeWidth={5} />
      {kind === 'two' ? (
        <g stroke={OUT} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={`M${-36 - n},-10 L${36 - n},-10 M${24 - n},-22 L${36 - n},-10 L${24 - n},2`} />
          <path d={`M${36 + n},12 L${-36 + n},12 M${-24 + n},0 L${-36 + n},12 L${-24 + n},24`} />
        </g>
      ) : (
        <g stroke={OUT} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={`M${-38 + n},0 L${34 + n},0 M${18 + n},-16 L${34 + n},0 L${18 + n},16`} />
        </g>
      )}
    </g>
  );
};

/** Big red X / green tick stamp at (x, y). */
export const Mark: React.FC<{x: number; y: number; at: number; ok?: boolean; r?: number; until?: number}> = ({x, y, at: a, ok, r = 60, until}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const [sx, sy] = squash(frame, a, until);
  if (sx <= 0.01) return null;
  const b = bump(frame, a, 16);
  return (
    <g transform={`translate(${x} ${y}) scale(${sx * (1 + 0.15 * b)} ${sy}) rotate(${ok ? 0 : -6})`}>
      <circle r={r} fill={ok ? '#3BC47A' : '#FF4B5C'} stroke={OUT} strokeWidth={SW} />
      {ok ? (
        <path d={`M${-r * 0.45},0 L${-r * 0.1},${r * 0.35} L${r * 0.5},${-r * 0.35}`} stroke="#fff" strokeWidth={r * 0.22} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <path d={`M${-r * 0.38},${-r * 0.38} L${r * 0.38},${r * 0.38} M${r * 0.38},${-r * 0.38} L${-r * 0.38},${r * 0.38}`} stroke="#fff" strokeWidth={r * 0.22} strokeLinecap="round" />
      )}
    </g>
  );
};
