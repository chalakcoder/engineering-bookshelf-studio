import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {HEAD} from '../../../common';
import {OUT, SW, squash} from '../Toon';

/**
 * AWS Networking #6 (VPC Endpoints) cast and world.
 * Ananya: backend developer, mid-20s, long straight hair in a low ponytail, oversized round glasses,
 *   mustard turtleneck, ID badge, tote of files.
 * Babu: cheerful office runner, 50s, grey crew cut, big moustache, white kurta-pyjama with a maroon
 *   sleeveless sweater, steel tiffin, old roadster cycle. He used to carry every file the long way.
 * World: a modern tech park in a raised 3/4 view: office tower (private subnet), S3 vault and
 *   DynamoDB building inside the same park, NAT toll booth and Internet Gateway arch at the main gate,
 *   a jammed public road outside, a glowing internal corridor (Gateway Endpoint), and an office
 *   interior with doorway kiosks (Interface Endpoints / ENIs) tunnelling to other services.
 * Everything is driven by absolute frames.
 */

const MOUTH = '#7A2238';
type Win = [number, number];
const inWin = (frame: number, w?: Win[]) => !!w?.some(([a, b]) => frame >= a && frame < b);
const talkOpen = (frame: number, seed: number) => Math.max(0, Math.min(1, 0.45 + 0.55 * Math.sin(frame * 1.2 + seed) * Math.abs(Math.sin(frame * 0.41 + seed))));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
type P2 = {x: number; y: number};
const mix = (a: P2, b: P2, t: number): P2 => ({x: lerp(a.x, b.x, t), y: lerp(a.y, b.y, t)});
const stxt = (size: number, color = OUT) => ({fontFamily: HEAD, fontWeight: 700, fontSize: size, fill: color}) as const;

const Limb: React.FC<{d: string; color: string; w?: number}> = ({d, color, w = 24}) => (
  <>
    <path d={d} stroke={OUT} strokeWidth={w + SW * 2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d={d} stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </>
);

type EyeS = 'open' | 'closed' | 'happy' | 'wide' | 'droop';
const Eye: React.FC<{cx: number; cy: number; r?: number; state: EyeS; lx?: number; ly?: number}> = ({cx, cy, r = 9, state, lx = 0, ly = 0}) => {
  if (state === 'closed') return <path d={`M${cx - r},${cy} Q${cx},${cy + 7} ${cx + r},${cy}`} stroke={OUT} strokeWidth={4.5} fill="none" strokeLinecap="round" />;
  if (state === 'happy') return <path d={`M${cx - r},${cy + 4} Q${cx},${cy - 10} ${cx + r},${cy + 4}`} stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />;
  if (state === 'droop')
    return (
      <g>
        <circle cx={cx + lx * 0.5} cy={cy + 3} r={r * 0.6} fill={OUT} />
        <path d={`M${cx - r - 2},${cy - 1} L${cx + r + 2},${cy - 3}`} stroke={OUT} strokeWidth={5} strokeLinecap="round" />
      </g>
    );
  const rr = state === 'wide' ? r * 1.3 : r;
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={rr} ry={rr * 1.1} fill="#fff" stroke={OUT} strokeWidth={4} />
      <circle cx={cx + lx} cy={cy + ly + 1} r={rr * 0.56} fill={OUT} />
      <circle cx={cx + lx + 2.5} cy={cy + ly - 2.5} r={2.4} fill="#fff" />
    </g>
  );
};

/** Feet at (x, y); figure ≈ 590 px tall at s = 1. */
const Rig: React.FC<{x: number; y: number; s: number; enter?: number; until?: number; mirror?: boolean; seed: number; shake?: number; hop?: number; children: (frame: number) => React.ReactNode}> = ({x, y, s, enter, until, mirror, seed, shake = 0, hop = 0, children}) => {
  const frame = useCurrentFrame();
  const [ex, ey] = enter !== undefined ? squash(frame, enter, until) : until !== undefined ? squash(frame, -100, until) : [1, 1];
  if (ex <= 0.001) return null;
  const breathe = 1 + 0.014 * Math.sin(frame / 11 + seed);
  const bob = Math.sin(frame / 9 + seed * 1.7) * 3 - hop * 40;
  const sh = shake ? Math.sin(frame * 2.3) * shake : 0;
  return (
    <div style={{position: 'absolute', left: x - 180 * s, top: y - 670 * s, width: 360 * s, height: 680 * s, transform: mirror ? 'scaleX(-1)' : undefined}}>
      <svg width={360 * s} height={680 * s} viewBox="-60 -80 360 680" style={{overflow: 'visible'}}>
        <ellipse cx={120} cy={588} rx={92 * ex * (1 - hop * 0.3)} ry={13} fill="rgba(43,34,51,0.22)" />
        <g transform={`translate(${120 + sh} 588) scale(${ex} ${ey * breathe}) translate(-120 ${-588 + bob})`}>{children(frame)}</g>
      </svg>
    </div>
  );
};

const Sweat: React.FC<{frame: number; x: number; y: number}> = ({frame, x, y}) => {
  const t = (frame % 32) / 32;
  return <path d={`M${x},${y + t * 40} q-10,16 0,22 q10,-6 0,-22 Z`} fill="#7FD3FF" stroke={OUT} strokeWidth={3.5} opacity={1 - t * 0.7} />;
};

const Bulb: React.FC<{frame: number; x: number; y: number}> = ({frame, x, y}) => (
  <g transform={`translate(${x} ${y + Math.sin(frame / 5) * 4})`}>
    {[0, 1, 2, 3, 4].map((i) => {
      const a = -Math.PI / 2 + (i - 2) * 0.55;
      return <line key={i} x1={Math.cos(a) * 34} y1={Math.sin(a) * 34} x2={Math.cos(a) * 48} y2={Math.sin(a) * 48} stroke="#FFD84A" strokeWidth={6} strokeLinecap="round" />;
    })}
    <circle r={22} fill="#FFE45C" stroke={OUT} strokeWidth={5} />
    <rect x={-10} y={18} width={20} height={14} rx={3} fill="#B8B3C8" stroke={OUT} strokeWidth={4} />
  </g>
);

// ================================================================== Ananya
export type AnanyaMood = 'calm' | 'curious' | 'worried' | 'happy' | 'aha';
export type AnanyaProps = {
  x: number;
  y: number;
  s?: number;
  mood?: AnanyaMood;
  talk?: Win[];
  tote?: boolean;
  /** 0..1 right arm pointing up-right. */
  point?: number;
  /** 0..1 hand at chin. */
  think?: number;
  wave?: boolean;
  cheer?: number;
  enter?: number;
  until?: number;
  mirror?: boolean;
  look?: 'left' | 'right' | 'up' | 'down';
  hop?: number;
};

const AN = {skin: '#D99A6C', skin2: '#BE7F52', hair: '#1B1420', hair2: '#43303F', top: '#E2A42B', top2: '#BF8418', pants: '#34405E', shoe: '#F4F4F8', stripe: '#E2485F', frame: '#5A2E1C', badge: '#3D7BFF', tote: '#F1E3C2', tote2: '#B9A276', tie: '#FF7B9C'};

export const Ananya: React.FC<AnanyaProps> = (p) => {
  const s = p.s ?? 1;
  const mood = p.mood ?? 'calm';
  const seed = 1.4;
  return (
    <Rig x={p.x} y={p.y} s={s} enter={p.enter} until={p.until} mirror={p.mirror} seed={seed} shake={mood === 'worried' ? 0.7 : 0} hop={p.hop}>
      {(frame) => {
        const blink = (frame + 23) % 97 < 4;
        const talking = inWin(frame, p.talk);
        const mo = talking ? talkOpen(frame, seed) : 0;
        const lx = p.look === 'left' ? -4 : p.look === 'right' ? 4 : 0;
        const ly = p.look === 'down' ? 4 : p.look === 'up' ? -4 : 0;
        const eye: EyeS = mood === 'happy' || mood === 'aha' ? 'happy' : blink ? 'closed' : mood === 'worried' || mood === 'curious' ? 'wide' : 'open';
        const SL = {x: 70, y: 224};
        const SR = {x: 170, y: 224};
        let EL = {x: 50, y: 300};
        let HL = {x: 58, y: 372};
        let ER = {x: 190, y: 300};
        let HR = {x: 182, y: 372};
        const pt = p.point ?? 0;
        if (pt > 0) {
          ER = mix(ER, {x: 224, y: 198}, pt);
          HR = mix(HR, {x: 264, y: 130}, pt);
        }
        const th = p.think ?? 0;
        if (th > 0) {
          ER = mix(ER, {x: 196, y: 268}, th);
          HR = mix(HR, {x: 150, y: 184}, th);
        }
        const ch = p.cheer ?? 0;
        if (ch > 0) {
          const w = Math.sin(frame / 3) * 8;
          EL = mix(EL, {x: 30, y: 180}, ch);
          HL = mix(HL, {x: 20 + w, y: 110}, ch);
          ER = mix(ER, {x: 210, y: 180}, ch);
          HR = mix(HR, {x: 220 - w, y: 110}, ch);
        }
        if (p.wave) {
          const w = Math.sin(frame / 3.3) * 16;
          ER = {x: 220, y: 184};
          HR = {x: 232 + w, y: 98};
        }
        const arm = (S: P2, E: P2, H: P2, key: string, finger?: boolean) => (
          <g key={key}>
            <Limb d={`M${S.x},${S.y} Q${E.x},${E.y} ${H.x},${H.y}`} color={AN.top} w={30} />
            <path d={`M${lerp(E.x, H.x, 0.82) - 12},${lerp(E.y, H.y, 0.82)} L${lerp(E.x, H.x, 0.82) + 12},${lerp(E.y, H.y, 0.82)}`} stroke={AN.top2} strokeWidth={5} strokeLinecap="round" />
            {finger ? <Limb d={`M${H.x},${H.y} L${H.x + 14},${H.y - 22}`} color={AN.skin} w={8} /> : null}
            <circle cx={H.x} cy={H.y} r={14} fill={AN.skin} stroke={OUT} strokeWidth={5} />
          </g>
        );
        const brows = () => {
          if (mood === 'worried') return <path d="M84,90 Q98,82 112,90 M128,90 Q142,82 156,90" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />;
          const up = mood === 'curious' ? -8 : mood === 'aha' || mood === 'happy' ? -5 : 0;
          return (
            <path d={`M84,${94 + up} Q98,${86 + up} 112,${92 + up} M128,${mood === 'curious' ? 90 : 92 + up} Q142,${mood === 'curious' ? 80 : 86 + up} 156,${94 + up}`} stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />
          );
        };
        const mouth = () => {
          if (talking)
            return (
              <g>
                <ellipse cx={120} cy={164} rx={11 + mo * 2} ry={3 + mo * 9} fill={MOUTH} stroke={OUT} strokeWidth={4} />
                {mo > 0.45 ? <ellipse cx={120} cy={169} rx={5} ry={2.5} fill="#FF7A8A" /> : null}
              </g>
            );
          if (mood === 'curious') return <ellipse cx={124} cy={164} rx={7} ry={8} fill={MOUTH} stroke={OUT} strokeWidth={4} />;
          if (mood === 'worried') return <path d="M106,168 Q120,158 134,168" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />;
          if (mood === 'happy' || mood === 'aha')
            return (
              <g>
                <path d="M100,154 Q120,188 140,154 Z" fill={MOUTH} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
                <path d="M105,156 L135,156 L133,162 L107,162 Z" fill="#fff" />
              </g>
            );
          return <path d="M106,158 Q120,170 134,158" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />;
        };
        const sway = Math.sin(frame / 12 + 1) * 4;
        return (
          <g>
            {/* low ponytail hanging down her back, peeking out on the right */}
            <path d={`M150,150 Q186,170 ${188 + sway},240 Q${192 + sway},300 ${180 + sway * 1.4},340 Q${170 + sway},300 168,240 Q162,190 140,170 Z`} fill={AN.hair} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            <ellipse cx={170} cy={178} rx={10} ry={7} fill={AN.tie} stroke={OUT} strokeWidth={3.5} transform="rotate(30 170 178)" />
            {/* trousers + sneakers */}
            <path d="M62,410 L178,410 L186,562 L128,562 L120,470 L112,562 L54,562 Z" fill={AN.pants} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <line x1={120} y1={430} x2={120} y2={470} stroke={OUT} strokeWidth={3} />
            {[86, 156].map((cx) => (
              <g key={cx}>
                <path d={`M${cx - 30},578 Q${cx - 30},556 ${cx},556 Q${cx + 30},556 ${cx + 32},578 Z`} fill={AN.shoe} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
                <path d={`M${cx - 18},568 L${cx + 16},562`} stroke={AN.stripe} strokeWidth={5} strokeLinecap="round" />
              </g>
            ))}
            {/* turtleneck sweater */}
            <path d="M66,224 Q66,194 120,190 Q174,194 174,224 L184,420 Q120,434 56,420 Z" fill={AN.top} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M58,402 Q120,414 182,402 L184,420 Q120,434 56,420 Z" fill={AN.top2} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            {[80, 100, 120, 140, 160].map((xx) => (
              <line key={xx} x1={xx} y1={408} x2={xx} y2={424} stroke={OUT} strokeWidth={2.5} opacity={0.5} />
            ))}
            <rect x={98} y={166} width={44} height={36} rx={12} fill={AN.top} stroke={OUT} strokeWidth={5} />
            {[108, 120, 132].map((xx) => (
              <line key={xx} x1={xx} y1={172} x2={xx} y2={196} stroke={AN.top2} strokeWidth={3} />
            ))}
            {/* tote strap behind the left arm */}
            {p.tote ? <path d="M84,206 Q64,270 52,336" stroke={OUT} strokeWidth={14} fill="none" strokeLinecap="round" /> : null}
            {p.tote ? <path d="M84,206 Q64,270 52,336" stroke={AN.tote2} strokeWidth={7} fill="none" strokeLinecap="round" /> : null}
            {/* lanyard + badge */}
            <path d="M104,200 L118,268 M136,200 L122,268" stroke={AN.badge} strokeWidth={5} fill="none" strokeLinecap="round" />
            <g transform={`rotate(${Math.sin(frame / 13) * 4} 120 268)`}>
              <rect x={102} y={266} width={36} height={46} rx={5} fill="#fff" stroke={OUT} strokeWidth={4} />
              <rect x={102} y={266} width={36} height={12} rx={4} fill={AN.badge} stroke={OUT} strokeWidth={3} />
              <circle cx={114} cy={292} r={6} fill={AN.skin} stroke={OUT} strokeWidth={2} />
              <line x1={123} y1={288} x2={133} y2={288} stroke="#9AA3B8" strokeWidth={3} strokeLinecap="round" />
              <line x1={123} y1={298} x2={131} y2={298} stroke="#9AA3B8" strokeWidth={3} strokeLinecap="round" />
            </g>
            {/* tote bag of files */}
            {p.tote ? (
              <g transform={`rotate(${Math.sin(frame / 15) * 2} 52 330)`}>
                <rect x={30} y={302} width={20} height={42} rx={3} fill="#FF7B72" stroke={OUT} strokeWidth={3.5} transform="rotate(-10 40 320)" />
                <rect x={50} y={298} width={20} height={44} rx={3} fill="#8FD3FF" stroke={OUT} strokeWidth={3.5} transform="rotate(6 60 320)" />
                <rect x={64} y={306} width={18} height={38} rx={3} fill="#7CE0A3" stroke={OUT} strokeWidth={3.5} />
                <path d="M14,328 L92,328 L98,424 L8,424 Z" fill={AN.tote} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
                <path d="M26,360 h54 M30,376 h46" stroke={AN.tote2} strokeWidth={4} strokeLinecap="round" />
                <circle cx={52} cy={398} r={10} fill="#E2485F" stroke={OUT} strokeWidth={3} />
              </g>
            ) : null}
            {arm(SL, EL, HL, 'al')}
            {arm(SR, ER, HR, 'ar', pt > 0.4)}
            {/* head */}
            <ellipse cx={120} cy={120} rx={60} ry={60} fill={AN.hair} stroke={OUT} strokeWidth={SW} />
            <ellipse cx={72} cy={130} rx={8} ry={12} fill={AN.skin} stroke={OUT} strokeWidth={4} />
            <ellipse cx={168} cy={130} rx={8} ry={12} fill={AN.skin} stroke={OUT} strokeWidth={4} />
            <circle cx={70} cy={146} r={4} fill="#9BE3FF" stroke={OUT} strokeWidth={2} />
            <path d="M72,120 Q70,172 120,184 Q170,172 168,120 Q166,82 120,80 Q74,82 72,120 Z" fill={AN.skin} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            {/* straight hair, centre parting, tucked behind the ears */}
            <path d="M66,132 Q58,58 120,56 Q182,58 174,132 Q170,100 150,84 Q132,76 120,70 Q108,76 90,84 Q70,100 66,132 Z" fill={AN.hair} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            <path d="M120,58 L120,72" stroke={AN.hair2} strokeWidth={4} strokeLinecap="round" />
            <path d="M98,66 Q86,74 80,92 M144,66 Q156,74 160,90" stroke={AN.hair2} strokeWidth={3.5} fill="none" strokeLinecap="round" />
            {brows()}
            <Eye cx={99} cy={124} r={8} state={eye} lx={lx} ly={ly} />
            <Eye cx={141} cy={124} r={8} state={eye} lx={lx} ly={ly} />
            {/* oversized round glasses */}
            <circle cx={99} cy={124} r={22} fill="rgba(220,245,255,0.22)" stroke={AN.frame} strokeWidth={5} />
            <circle cx={141} cy={124} r={22} fill="rgba(220,245,255,0.22)" stroke={AN.frame} strokeWidth={5} />
            <path d="M121,122 Q120,116 119,122 M77,120 L68,116 M163,120 L172,116" stroke={AN.frame} strokeWidth={4.5} fill="none" />
            <path d="M86,112 l6,-6 M128,112 l6,-6" stroke="#fff" strokeWidth={3} strokeLinecap="round" opacity={0.8} />
            <path d="M118,136 Q114,146 120,148" stroke={OUT} strokeWidth={3.5} fill="none" strokeLinecap="round" />
            <ellipse cx={86} cy={154} rx={9} ry={5} fill="#FF6F8E" opacity={mood === 'happy' || mood === 'aha' ? 0.6 : 0.32} />
            <ellipse cx={154} cy={154} rx={9} ry={5} fill="#FF6F8E" opacity={mood === 'happy' || mood === 'aha' ? 0.6 : 0.32} />
            {mouth()}
            {mood === 'worried' ? <Sweat frame={frame} x={168} y={84} /> : null}
            {mood === 'aha' ? <Bulb frame={frame} x={196} y={20} /> : null}
          </g>
        );
      }}
    </Rig>
  );
};

// ================================================================== Babu
export type BabuMood = 'happy' | 'tired' | 'surprised' | 'proud';
export type BabuProps = {
  x: number;
  y: number;
  s?: number;
  mood?: BabuMood;
  talk?: Win[];
  tiffin?: boolean;
  cycle?: boolean;
  wave?: boolean;
  thumbs?: number;
  /** 0..1 left arm pointing up-left. */
  point?: number;
  /** 0..1 wiping his brow with a hanky. */
  wipe?: number;
  enter?: number;
  until?: number;
  mirror?: boolean;
  look?: 'left' | 'right' | 'up' | 'down';
  hop?: number;
};

const BB = {skin: '#6E4128', skin2: '#55301C', hair: '#D3CFDA', hair2: '#A9A4B5', kurta: '#FBFAF3', kurta2: '#DDD8CA', sweater: '#A3324A', sweater2: '#7E2236', pyj: '#F2EFE6', chappal: '#8A5A32', steel: '#DCE1E9', steel2: '#A3ABBA', cyc: '#2E3550', cyc2: '#C9CFDB', hanky: '#7FD3FF'};

const CycleArt: React.FC<{frame: number}> = ({frame}) => {
  const spin = frame * 3;
  const wheel = (cx: number) => (
    <g>
      <circle cx={cx} cy={516} r={62} fill="none" stroke={OUT} strokeWidth={14} />
      <circle cx={cx} cy={516} r={62} fill="none" stroke="#4A4458" strokeWidth={7} />
      {[0, 45, 90, 135].map((a) => (
        <line key={a} x1={cx} y1={516} x2={cx + Math.cos(((a + spin) * Math.PI) / 180) * 56} y2={516 + Math.sin(((a + spin) * Math.PI) / 180) * 56} stroke={BB.cyc2} strokeWidth={2.5} transform={`rotate(0)`} />
      ))}
      {[0, 45, 90, 135].map((a) => (
        <line key={`b${a}`} x1={cx} y1={516} x2={cx - Math.cos(((a + spin) * Math.PI) / 180) * 56} y2={516 - Math.sin(((a + spin) * Math.PI) / 180) * 56} stroke={BB.cyc2} strokeWidth={2.5} />
      ))}
      <circle cx={cx} cy={516} r={8} fill={BB.cyc2} stroke={OUT} strokeWidth={3} />
    </g>
  );
  return (
    <g>
      {wheel(-6)}
      {wheel(252)}
      <path d="M-6,516 L80,420 L196,420 L252,516 M80,420 L126,516 L196,420 M-6,516 L126,516 M196,420 L214,360" stroke={OUT} strokeWidth={14} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M-6,516 L80,420 L196,420 L252,516 M80,420 L126,516 L196,420 M-6,516 L126,516 M196,420 L214,360" stroke={BB.cyc} strokeWidth={7} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M196,350 Q214,342 240,356" stroke={OUT} strokeWidth={10} fill="none" strokeLinecap="round" />
      <path d="M196,350 Q214,342 240,356" stroke={BB.cyc2} strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d="M60,404 L102,404 Q106,414 96,416 L64,416 Z" fill="#6B3E26" stroke={OUT} strokeWidth={4} />
      <path d="M-10,430 L60,430" stroke={OUT} strokeWidth={8} strokeLinecap="round" />
      <rect x={-6} y={396} width={52} height={32} rx={5} fill="#C98B5E" stroke={OUT} strokeWidth={4} />
      <path d="M2,404 h36" stroke="#8A5A32" strokeWidth={3} />
      <circle cx={242} cy={372} r={10} fill="#FFE45C" stroke={OUT} strokeWidth={3.5} />
    </g>
  );
};

const Tiffin: React.FC<{x: number; y: number}> = ({x, y}) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-20,8 Q0,-16 20,8" stroke={BB.steel2} strokeWidth={5} fill="none" />
    {[0, 1, 2].map((i) => (
      <rect key={i} x={-24} y={10 + i * 20} width={48} height={20} rx={6} fill={BB.steel} stroke={OUT} strokeWidth={4} />
    ))}
    <line x1={-24} y1={10} x2={-24} y2={70} stroke={BB.steel2} strokeWidth={4} />
    <line x1={24} y1={10} x2={24} y2={70} stroke={BB.steel2} strokeWidth={4} />
  </g>
);

export const Babu: React.FC<BabuProps> = (p) => {
  const s = p.s ?? 1;
  const mood = p.mood ?? 'happy';
  const seed = 3.7;
  return (
    <Rig x={p.x} y={p.y} s={s} enter={p.enter} until={p.until} mirror={p.mirror} seed={seed} shake={mood === 'surprised' ? 0.8 : 0} hop={p.hop}>
      {(frame) => {
        const blink = (frame + 47) % 89 < 4;
        const talking = inWin(frame, p.talk);
        const mo = talking ? talkOpen(frame, seed) : 0;
        const lx = p.look === 'left' ? -4 : p.look === 'right' ? 4 : 0;
        const ly = p.look === 'down' ? 4 : p.look === 'up' ? -4 : 0;
        const eye: EyeS = mood === 'proud' ? 'happy' : mood === 'tired' ? 'droop' : blink ? 'closed' : mood === 'surprised' ? 'wide' : 'open';
        const SL = {x: 64, y: 244};
        const SR = {x: 176, y: 244};
        let EL = {x: 44, y: 318};
        let HL = {x: 52, y: 390};
        let ER = {x: 196, y: 318};
        let HR = {x: 188, y: 390};
        if (p.cycle) {
          ER = {x: 214, y: 310};
          HR = {x: 222, y: 352};
        }
        const tb = p.thumbs ?? 0;
        if (tb > 0) {
          ER = mix(ER, {x: 220, y: 270}, tb);
          HR = mix(HR, {x: 232, y: 214}, tb);
        }
        const pt = p.point ?? 0;
        if (pt > 0) {
          EL = mix(EL, {x: 18, y: 220}, pt);
          HL = mix(HL, {x: -24, y: 150}, pt);
        }
        const wp = p.wipe ?? 0;
        if (wp > 0) {
          const w = Math.sin(frame / 3) * 10;
          EL = mix(EL, {x: 40, y: 210}, wp);
          HL = mix(HL, {x: 98 + w, y: 102}, wp);
        }
        if (p.wave) {
          const w = Math.sin(frame / 3.3) * 16;
          ER = {x: 222, y: 200};
          HR = {x: 234 + w, y: 116};
        }
        const arm = (S: P2, E: P2, H: P2, key: string, opt?: 'thumb' | 'finger') => (
          <g key={key}>
            <Limb d={`M${S.x},${S.y} Q${E.x},${E.y} ${H.x},${H.y}`} color={BB.kurta} w={32} />
            {opt === 'thumb' ? <Limb d={`M${H.x},${H.y} L${H.x},${H.y - 26}`} color={BB.skin} w={10} /> : null}
            {opt === 'finger' ? <Limb d={`M${H.x},${H.y} L${H.x - 16},${H.y - 22}`} color={BB.skin} w={8} /> : null}
            <circle cx={H.x} cy={H.y} r={15} fill={BB.skin} stroke={OUT} strokeWidth={5} />
          </g>
        );
        const mouth = () => {
          if (talking)
            return (
              <g>
                <ellipse cx={120} cy={178} rx={12 + mo * 2} ry={3 + mo * 9} fill={MOUTH} stroke={OUT} strokeWidth={4} />
              </g>
            );
          if (mood === 'surprised') return <ellipse cx={120} cy={180} rx={10} ry={12} fill={MOUTH} stroke={OUT} strokeWidth={4} />;
          if (mood === 'tired') return <path d="M104,182 q4,-5 8,0 q4,5 8,0 q4,-5 8,0 q4,5 8,0" stroke={OUT} strokeWidth={4.5} fill="none" strokeLinecap="round" />;
          return (
            <g>
              <path d="M98,170 Q120,200 142,170 Z" fill={MOUTH} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
              <path d="M103,172 L137,172 L135,177 L105,177 Z" fill="#fff" />
            </g>
          );
        };
        const browUp = mood === 'surprised' ? -10 : mood === 'tired' ? 4 : 0;
        return (
          <g>
            {p.cycle ? <CycleArt frame={frame} /> : null}
            {/* pyjama legs + chappals */}
            <path d="M74,440 L114,440 L110,566 L80,566 Z M126,440 L166,440 L160,566 L130,566 Z" fill={BB.pyj} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            <ellipse cx={92} cy={578} rx={28} ry={10} fill={BB.chappal} stroke={OUT} strokeWidth={4.5} />
            <ellipse cx={148} cy={578} rx={28} ry={10} fill={BB.chappal} stroke={OUT} strokeWidth={4.5} />
            <path d="M84,572 L98,566 L100,574 M140,572 L154,566 L156,574" stroke={OUT} strokeWidth={3} fill="none" />
            {/* neck */}
            <rect x={104} y={186} width={32} height={30} fill={BB.skin} stroke={OUT} strokeWidth={5} />
            {/* long kurta */}
            <path d="M58,246 Q60,212 120,208 Q180,212 182,246 L198,452 Q120,466 42,452 Z" fill={BB.kurta} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M58,452 L66,396 M182,452 L174,396" stroke={BB.kurta2} strokeWidth={4} strokeLinecap="round" />
            {/* sleeveless sweater with a V neck */}
            <path d="M62,246 Q64,218 120,214 Q176,218 178,246 L184,360 Q120,374 56,360 Z" fill={BB.sweater} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M58,344 Q120,358 182,344 L184,360 Q120,374 56,360 Z" fill={BB.sweater2} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            <path d="M96,216 L120,268 L144,216 Z" fill={BB.kurta} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
            <path d="M120,236 L120,262" stroke={BB.kurta2} strokeWidth={3} />
            {[84, 108, 132, 156].map((xx) => (
              <path key={xx} d={`M${xx},282 l8,10 l8,-10`} stroke={BB.sweater2} strokeWidth={3.5} fill="none" strokeLinecap="round" />
            ))}
            {/* pen in the kurta pocket */}
            <rect x={150} y={378} width={26} height={30} rx={4} fill={BB.kurta} stroke={BB.kurta2} strokeWidth={3} />
            <rect x={158} y={364} width={6} height={22} rx={3} fill="#3D7BFF" stroke={OUT} strokeWidth={2} />
            {arm(SL, EL, HL, 'al', pt > 0.4 ? 'finger' : undefined)}
            {arm(SR, ER, HR, 'ar', tb > 0.4 ? 'thumb' : undefined)}
            {p.tiffin && !p.wave && tb < 0.4 ? <Tiffin x={HR.x} y={HR.y + 4} /> : null}
            {wp > 0.3 ? <path d={`M${HL.x - 18},${HL.y - 8} q18,-14 36,0 l-6,26 q-12,-8 -24,0 Z`} fill={BB.hanky} stroke={OUT} strokeWidth={3.5} /> : null}
            {/* head: wide, kind, big ears */}
            <ellipse cx={64} cy={144} rx={12} ry={17} fill={BB.skin} stroke={OUT} strokeWidth={5} />
            <ellipse cx={176} cy={144} rx={12} ry={17} fill={BB.skin} stroke={OUT} strokeWidth={5} />
            <path d="M66,140 Q64,88 120,86 Q176,88 174,140 Q174,194 120,198 Q66,194 66,140 Z" fill={BB.skin} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            {/* grey crew cut */}
            <path d="M68,124 Q64,84 86,78 L154,78 Q176,84 172,124 Q166,104 150,100 L90,100 Q74,104 68,124 Z" fill={BB.hair} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
            {[84, 96, 108, 120, 132, 144, 156].map((xx, i) => (
              <line key={xx} x1={xx} y1={84 + (i % 2) * 3} x2={xx + 2} y2={94} stroke={BB.hair2} strokeWidth={2.5} strokeLinecap="round" />
            ))}
            <path d="M94,112 q26,-6 52,0" stroke={BB.skin2} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.7} />
            {/* bushy grey brows */}
            <path d={`M84,${128 + browUp} Q98,${118 + browUp} 112,${126 + browUp} M128,${126 + browUp} Q142,${118 + browUp} 156,${128 + browUp}`} stroke={BB.hair} strokeWidth={9} fill="none" strokeLinecap="round" />
            <path d={`M84,${128 + browUp} Q98,${118 + browUp} 112,${126 + browUp} M128,${126 + browUp} Q142,${118 + browUp} 156,${128 + browUp}`} stroke={OUT} strokeWidth={2} fill="none" strokeLinecap="round" opacity={0.6} />
            <Eye cx={99} cy={142} r={8} state={eye} lx={lx} ly={ly} />
            <Eye cx={141} cy={142} r={8} state={eye} lx={lx} ly={ly} />
            {/* round nose + big grey moustache */}
            <ellipse cx={120} cy={158} rx={11} ry={9} fill={BB.skin2} stroke={OUT} strokeWidth={4} />
            {mouth()}
            <path d="M120,166 Q100,160 84,172 Q90,180 104,176 Q114,172 120,170 Q126,172 136,176 Q150,180 156,172 Q140,160 120,166 Z" fill={BB.hair} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            <path d="M80,152 l-6,4 M160,152 l6,4" stroke={OUT} strokeWidth={2.5} strokeLinecap="round" opacity={0.5} />
            {mood === 'tired' ? <Sweat frame={frame} x={170} y={104} /> : null}
          </g>
        );
      }}
    </Rig>
  );
};

// ================================================================== Map tokens
/** Babu on his cycle, tiny, for riding along routes on the map. Ground at (x, y). */
export const MiniRider: React.FC<{x: number; y: number; s?: number; mirror?: boolean; tag?: string; tagBg?: string; tired?: boolean; label?: string}> = ({x, y, s = 1, mirror, tag, tagBg = '#fff', tired}) => {
  const frame = useCurrentFrame();
  const bob = Math.abs(Math.sin(frame / 3)) * 3;
  const sp = frame * 0.5;
  const leg = (ph: number) => {
    const px = Math.cos(sp + ph) * 8;
    const py = Math.sin(sp + ph) * 8;
    return `M-4,-34 L${4 + px * 0.5},${-20 + py * 0.4} L${4 + px},${-14 + py}`;
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={2} rx={34} ry={6} fill="rgba(43,34,51,0.25)" />
      <g transform={mirror ? 'scale(-1 1)' : undefined}>
        <g transform={`translate(0 ${-bob * 0.3})`}>
          {[-22, 22].map((cx) => (
            <g key={cx}>
              <circle cx={cx} cy={-13} r={13} fill="none" stroke={OUT} strokeWidth={5} />
              <line x1={cx} y1={-13} x2={cx + Math.cos(sp) * 11} y2={-13 + Math.sin(sp) * 11} stroke={OUT} strokeWidth={2} />
            </g>
          ))}
          <path d="M-22,-13 L-6,-30 L16,-30 L22,-13 M-6,-30 L2,-13 L16,-30 M16,-30 L19,-42" stroke={OUT} strokeWidth={4} fill="none" strokeLinejoin="round" />
          <rect x={-34} y={-38} width={20} height={14} rx={3} fill="#FFD84A" stroke={OUT} strokeWidth={3} />
          <path d={leg(0)} stroke={BB.pyj} strokeWidth={7} fill="none" strokeLinecap="round" />
          <path d={leg(Math.PI)} stroke={OUT} strokeWidth={2.5} fill="none" opacity={0.4} />
        </g>
        <g transform={`translate(0 ${-bob})`}>
          <path d="M-14,-34 Q-12,-62 2,-62 Q14,-60 14,-34 Z" fill={BB.kurta} stroke={OUT} strokeWidth={3.5} />
          <path d="M-11,-42 Q-10,-60 2,-60 Q12,-58 11,-42 Z" fill={BB.sweater} stroke={OUT} strokeWidth={3} />
          <path d="M8,-54 L20,-44" stroke={OUT} strokeWidth={9} strokeLinecap="round" />
          <path d="M8,-54 L20,-44" stroke={BB.kurta} strokeWidth={5} strokeLinecap="round" />
          <circle cx={4} cy={-72} r={11} fill={BB.skin} stroke={OUT} strokeWidth={3.5} />
          <path d="M-7,-75 Q-6,-86 4,-86 Q15,-86 15,-75 Z" fill={BB.hair} stroke={OUT} strokeWidth={3} />
          <path d="M4,-66 q5,-3 10,0" stroke={BB.hair} strokeWidth={4} strokeLinecap="round" />
          {tired ? <path d={`M16,${-82 + (frame % 20)} q-4,6 0,8 q4,-2 0,-8 Z`} fill="#7FD3FF" stroke={OUT} strokeWidth={2} /> : null}
        </g>
      </g>
      {tag ? (
        <g transform={`translate(0 ${-118 - bob})`}>
          <rect x={-tag.length * 8.6 - 14} y={-22} width={tag.length * 17.2 + 28} height={40} rx={20} fill={tagBg} stroke={OUT} strokeWidth={4} />
          <text x={0} y={9} textAnchor="middle" style={stxt(27)}>
            {tag}
          </text>
        </g>
      ) : null}
    </g>
  );
};

/** File folder token. */
export const FileTok: React.FC<{x: number; y: number; s?: number; c?: string; rot?: number}> = ({x, y, s = 1, c = '#FFD84A', rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M-26,-18 L-8,-18 L-3,-25 L26,-25 L26,20 L-26,20 Z" fill={c} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    <rect x={-18} y={-12} width={36} height={8} rx={3} fill="#fff" opacity={0.75} />
  </g>
);

/** Rupee coin. */
export const Coin: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={16} fill="#FFD84A" stroke={OUT} strokeWidth={4} />
    <text x={0} y={8} textAnchor="middle" style={stxt(22, '#B8860B')}>
      ₹
    </text>
  </g>
);

// ================================================================== Tech park world
export const PK = {x0: 40, x1: 1040, top: 470, wall: 1100, roadTop: 1132, roadBot: 1290};
export const OFFICE = {x0: 80, x1: 360, top: 530, base: 920, door: [220, 920] as [number, number]};
export const SERVER: [number, number] = [220, 828];
export const NAT: [number, number] = [220, 1036];
export const IGW: [number, number] = [220, 1112];
export const BACK: [number, number] = [842, 1112];
export const S3B = {x0: 620, x1: 960, top: 860, base: 1070};
export const S3: [number, number] = [790, 968];
export const DDB = {x0: 640, x1: 960, top: 560, base: 790};
export const DDB_PT: [number, number] = [800, 790];
export const ROAD_Y = 1212;
/** Corridor geometry (Gateway Endpoint). */
export const COR_MAIN = 'M362,850 C460,860 520,960 620,960';
export const COR_BRANCH = 'M470,893 C500,850 560,790 660,770';
export const COR_PTS_S3: [number, number][] = [
  [220, 828],
  [362, 850],
  [470, 893],
  [560, 948],
  [620, 960],
  [740, 966],
];
export const COR_PTS_DDB: [number, number][] = [
  [220, 828],
  [362, 850],
  [470, 893],
  [560, 810],
  [660, 770],
  [790, 760],
];

const Tree: React.FC<{x: number; y: number; s?: number; seed?: number}> = ({x, y, s = 1, seed = 0}) => {
  const frame = useCurrentFrame();
  const sw = Math.sin(frame / 20 + seed) * 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={30} ry={8} fill="rgba(43,34,51,0.18)" />
      <rect x={-6} y={-30} width={12} height={34} rx={4} fill="#8A5A3C" stroke={OUT} strokeWidth={4} />
      <g transform={`rotate(${sw} 0 -30)`}>
        <circle cx={0} cy={-58} r={32} fill={seed % 2 ? '#3FBF6A' : '#5ACB59'} stroke={OUT} strokeWidth={5} />
        <circle cx={-12} cy={-66} r={10} fill="#8BE07A" opacity={0.7} />
      </g>
    </g>
  );
};

const Car: React.FC<{x: number; y: number; c: string; mirror?: boolean; honk?: number}> = ({x, y, c, mirror, honk = 0}) => (
  <g transform={`translate(${x} ${y}) ${mirror ? 'scale(-1 1)' : ''}`}>
    <ellipse cx={0} cy={4} rx={50} ry={7} fill="rgba(0,0,0,0.25)" />
    <path d="M-48,-4 L-48,-22 Q-46,-30 -34,-30 L-22,-30 L-12,-46 L22,-46 L34,-30 L44,-28 Q50,-26 50,-18 L50,-4 Z" fill={c} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
    <path d="M-8,-42 L18,-42 L28,-30 L-16,-30 Z" fill="#CFEFFF" stroke={OUT} strokeWidth={3} />
    <circle cx={-28} cy={-4} r={11} fill="#3A3446" stroke={OUT} strokeWidth={4} />
    <circle cx={30} cy={-4} r={11} fill="#3A3446" stroke={OUT} strokeWidth={4} />
    <circle cx={46} cy={-20} r={4} fill="#FFE45C" />
    {honk > 0.05 ? (
      <g opacity={honk} transform="translate(56 -44)">
        <path d="M0,0 l14,-10 M2,8 l18,0 M0,16 l14,10" stroke="#FF4B5C" strokeWidth={4.5} strokeLinecap="round" />
      </g>
    ) : null}
  </g>
);

/** NAT Gateway as a toll booth with a barrier arm and a ₹ meter. Ground centre (x, y). */
export const NatBooth: React.FC<{x: number; y: number; meter?: number; arm?: number; off?: number; hot?: number}> = ({x, y, meter = 0, arm = 0, off = 0, hot = 0}) => {
  const frame = useCurrentFrame();
  const ang = -80 * arm;
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* barrier arm across the lane */}
      <g transform={`rotate(${ang} 46 -24)`}>
        <rect x={-74} y={-30} width={124} height={13} rx={6} fill="#fff" stroke={OUT} strokeWidth={4} />
        {[-62, -38, -14, 10].map((xx) => (
          <rect key={xx} x={xx} y={-30} width={12} height={13} fill="#FF4B5C" />
        ))}
      </g>
      <rect x={44} y={-34} width={16} height={34} rx={4} fill="#6E6A86" stroke={OUT} strokeWidth={4} />
      {/* hut */}
      <rect x={58} y={-88} width={96} height={88} rx={8} fill={off > 0.5 ? '#B9B3C6' : '#FFB938'} stroke={OUT} strokeWidth={SW} />
      <path d="M50,-88 L162,-88 L150,-110 L62,-110 Z" fill="#E8475F" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      <rect x={70} y={-76} width={46} height={34} rx={4} fill="#CFEFFF" stroke={OUT} strokeWidth={4} />
      <text x={106} y={-94} textAnchor="middle" style={stxt(22, '#fff')}>
        NAT
      </text>
      {/* meter */}
      <rect x={66} y={-36} width={82} height={28} rx={6} fill="#1E1A2E" stroke={OUT} strokeWidth={3.5} />
      <text x={107} y={-15} textAnchor="middle" style={{...stxt(20, hot > 0.1 && Math.floor(frame / 4) % 2 ? '#FFE45C' : '#7CE0A3'), fontVariantNumeric: 'tabular-nums'}}>
        ₹{Math.floor(meter).toString().padStart(4, '0')}
      </text>
      {off > 0.5 ? (
        <g transform="translate(106 -58) rotate(-8)">
          <rect x={-62} y={-16} width={124} height={30} rx={6} fill="#fff" stroke={OUT} strokeWidth={4} />
          <text x={0} y={6} textAnchor="middle" style={stxt(16, '#E8243C')}>
            NOT NEEDED
          </text>
        </g>
      ) : null}
    </g>
  );
};

/** The whole tech park. */
export const ParkWorld: React.FC<{corridor?: number; roadDim?: number; gateGlow?: number; backGlow?: number; meter?: number; boothArm?: number; boothOff?: number; meterHot?: number; jam?: number; serverGlow?: number}> = ({
  corridor = 0,
  roadDim = 0,
  gateGlow = 0,
  backGlow = 0,
  meter = 0,
  boothArm = 0,
  boothOff = 0,
  meterHot = 0,
  jam = 0,
  serverGlow = 0,
}) => {
  const frame = useCurrentFrame();
  const {x0, x1, top, wall, roadTop, roadBot} = PK;
  // traffic: two lanes; cars crawl when jam = 1
  const speed = 2.4 - 1.9 * jam;
  const lane = (k: number, n: number, dir: 1 | -1, y: number, cols: string[]) =>
    Array.from({length: n}).map((_, i) => {
      const span = 1300;
      const base = (i * span) / n + k * 90;
      const xx = dir > 0 ? ((base + frame * speed) % span) - 110 : span - 110 - ((base + frame * speed * 0.9) % span);
      const honk = jam > 0.5 ? Math.max(0, Math.sin(frame / 6 + i * 2)) * (i % 2) : 0;
      return <Car key={`${k}${i}`} x={xx} y={y} c={cols[i % cols.length]} mirror={dir < 0} honk={honk} />;
    });
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920}>
        <defs>
          <linearGradient id="epSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#FFCFA8" />
            <stop offset="1" stopColor="#FFF0D6" />
          </linearGradient>
          <pattern id="epLawn" width="60" height="60" patternUnits="userSpaceOnUse">
            <rect width="60" height="60" fill="#8FD889" />
            <path d="M8,14 l4,-8 l4,8 M38,44 l4,-8 l4,8" stroke="#6FBF6A" strokeWidth={3} fill="none" />
          </pattern>
          <pattern id="epPlaza" width="80" height="80" patternUnits="userSpaceOnUse">
            <rect width="80" height="80" fill="#F3DDB8" />
            <rect width="40" height="40" fill="#EFD3A8" />
            <rect x="40" y="40" width="40" height="40" fill="#EFD3A8" />
          </pattern>
        </defs>
        <rect width={1080} height={1920} fill="url(#epSky)" />
        {/* far hills + sun */}
        <circle cx={880} cy={300} r={70} fill="#FFE08A" opacity={0.9} />
        <path d="M0,440 Q160,330 320,420 Q480,340 660,420 Q840,330 1080,410 L1080,480 L0,480 Z" fill="#B8D9A8" stroke={OUT} strokeWidth={4} opacity={0.75} />
        {/* lawn */}
        <rect x={x0} y={top} width={x1 - x0} height={wall - top} fill="url(#epLawn)" stroke={OUT} strokeWidth={SW} />
        {/* paved walkways */}
        <path d={`M220,920 L220,${wall} M220,1000 L420,1000 Q520,1000 560,1060 L842,1070 L842,${wall}`} stroke="#F3E1BE" strokeWidth={30} fill="none" strokeLinejoin="round" />
        <path d="M420,1000 Q470,760 560,620 L640,620" stroke="#F3E1BE" strokeWidth={22} fill="none" strokeLinecap="round" />
        {/* fountain */}
        <g transform="translate(500 640)">
          <ellipse rx={46} ry={20} fill="#8FD3FF" stroke={OUT} strokeWidth={4.5} />
          <path d={`M0,-4 Q-10,${-34 - Math.sin(frame / 4) * 4} -22,-8 M0,-4 Q10,${-34 - Math.cos(frame / 4) * 4} 22,-8`} stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" />
        </g>
        <Tree x={450} y={560} seed={1} />
        <Tree x={580} y={540} s={0.8} seed={2} />
        <Tree x={410} y={790} s={0.85} seed={3} />
        <Tree x={1000} y={1040} s={0.7} seed={4} />
        <Tree x={540} y={1080} s={0.7} seed={5} />
        {/* ---------- office tower (private subnet) ---------- */}
        <g>
          <path d={`M${OFFICE.x1},${OFFICE.top} L${OFFICE.x1 + 40},${OFFICE.top - 26} L${OFFICE.x1 + 40},${OFFICE.base - 26} L${OFFICE.x1},${OFFICE.base} Z`} fill="#5B6CC9" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
          <path d={`M${OFFICE.x0},${OFFICE.top} L${OFFICE.x0 + 40},${OFFICE.top - 26} L${OFFICE.x1 + 40},${OFFICE.top - 26} L${OFFICE.x1},${OFFICE.top} Z`} fill="#A8B6FF" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
          <rect x={OFFICE.x0} y={OFFICE.top} width={OFFICE.x1 - OFFICE.x0} height={OFFICE.base - OFFICE.top} fill="#7C8CF0" stroke={OUT} strokeWidth={SW} />
          {Array.from({length: 4}).map((_, r) =>
            Array.from({length: 4}).map((__, c) => {
              const lit = (Math.floor(frame / 40) + r * 3 + c) % 7 === 0;
              return <rect key={`${r}${c}`} x={OFFICE.x0 + 22 + c * 64} y={OFFICE.top + 22 + r * 50} width={44} height={32} rx={4} fill={lit ? '#FFE9A0' : '#CFE6FF'} stroke={OUT} strokeWidth={3.5} />;
            }),
          )}
          {/* lobby cutaway with the server */}
          <rect x={OFFICE.x0 + 30} y={740} width={220} height={122} rx={10} fill="#EDE4FF" stroke={OUT} strokeWidth={5} />
          {serverGlow > 0 ? <rect x={OFFICE.x0 + 30} y={740} width={220} height={122} rx={10} fill="#FFE45C" opacity={serverGlow * (0.35 + 0.15 * Math.sin(frame / 4))} /> : null}
          <rect x={OFFICE.x0 + 30} y={846} width={220} height={16} fill="#C9B8EE" stroke={OUT} strokeWidth={3} />
          <g transform={`translate(${SERVER[0]} ${SERVER[1]})`}>
            <rect x={-34} y={-70} width={68} height={92} rx={8} fill="#5B6CFF" stroke={OUT} strokeWidth={4.5} />
            {[0, 1, 2].map((i) => (
              <g key={i}>
                <rect x={-26} y={-60 + i * 24} width={52} height={16} rx={3} fill="#3B47B8" stroke={OUT} strokeWidth={2.5} />
                <circle cx={18} cy={-52 + i * 24} r={3.5} fill={(Math.floor(frame / 5) + i) % 3 ? '#3BE07A' : '#1E7A45'} />
              </g>
            ))}
          </g>
          <rect x={OFFICE.door[0] - 22} y={870} width={44} height={50} rx={4} fill="#5A3F7E" stroke={OUT} strokeWidth={4} />
          <rect x={OFFICE.x0 + 70} y={OFFICE.top - 62} width={140} height={34} rx={8} fill="#fff" stroke={OUT} strokeWidth={4} />
          <text x={OFFICE.x0 + 140} y={OFFICE.top - 37} textAnchor="middle" style={stxt(24)}>
            OFFICE
          </text>
        </g>
        {/* ---------- DynamoDB building ---------- */}
        <g>
          <path d={`M${DDB.x0},${DDB.top} L${DDB.x0 + 30},${DDB.top - 22} L${DDB.x1 + 30},${DDB.top - 22} L${DDB.x1},${DDB.top} Z`} fill="#9EF0D6" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
          <path d={`M${DDB.x1},${DDB.top} L${DDB.x1 + 30},${DDB.top - 22} L${DDB.x1 + 30},${DDB.base - 22} L${DDB.x1},${DDB.base} Z`} fill="#1E9E78" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
          <rect x={DDB.x0} y={DDB.top} width={DDB.x1 - DDB.x0} height={DDB.base - DDB.top} fill="#3CCB9C" stroke={OUT} strokeWidth={SW} />
          <rect x={DDB.x0 + 20} y={DDB.top + 16} width={DDB.x1 - DDB.x0 - 40} height={48} rx={10} fill="#fff" stroke={OUT} strokeWidth={4} />
          <text x={(DDB.x0 + DDB.x1) / 2} y={DDB.top + 52} textAnchor="middle" style={stxt(34)}>
            DynamoDB
          </text>
          {Array.from({length: 3}).map((_, r) =>
            Array.from({length: 5}).map((__, c) => (
              <rect key={`${r}${c}`} x={DDB.x0 + 26 + c * 56} y={DDB.top + 82 + r * 34} width={46} height={24} rx={4} fill={(r + c + Math.floor(frame / 30)) % 4 ? '#D7FFF1' : '#FFE9A0'} stroke={OUT} strokeWidth={3} />
            )),
          )}
          <rect x={DDB_PT[0] - 26} y={DDB.base - 46} width={52} height={46} rx={4} fill="#1E6E58" stroke={OUT} strokeWidth={4} />
        </g>
        {/* ---------- S3 vault ---------- */}
        <g>
          <path d={`M${S3B.x0},${S3B.top} L${S3B.x0 + 30},${S3B.top - 22} L${S3B.x1 + 30},${S3B.top - 22} L${S3B.x1},${S3B.top} Z`} fill="#FFC7A0" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
          <path d={`M${S3B.x1},${S3B.top} L${S3B.x1 + 30},${S3B.top - 22} L${S3B.x1 + 30},${S3B.base - 22} L${S3B.x1},${S3B.base} Z`} fill="#C8572E" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
          <rect x={S3B.x0} y={S3B.top} width={S3B.x1 - S3B.x0} height={S3B.base - S3B.top} fill="#F27A45" stroke={OUT} strokeWidth={SW} />
          {[S3B.x0 + 30, S3B.x1 - 54].map((xx) => (
            <rect key={xx} x={xx} y={S3B.top + 12} width={24} height={S3B.base - S3B.top - 12} fill="#FFA06E" stroke={OUT} strokeWidth={3.5} />
          ))}
          <g transform={`translate(${S3[0]} ${S3[1] + 10})`}>
            <circle r={66} fill="#B8C3D6" stroke={OUT} strokeWidth={SW} />
            <circle r={50} fill="#DCE3EE" stroke={OUT} strokeWidth={4} />
            <g transform={`rotate(${frame * 0.6})`}>
              {[0, 60, 120].map((a) => (
                <line key={a} x1={Math.cos((a * Math.PI) / 180) * -38} y1={Math.sin((a * Math.PI) / 180) * -38} x2={Math.cos((a * Math.PI) / 180) * 38} y2={Math.sin((a * Math.PI) / 180) * 38} stroke={OUT} strokeWidth={6} strokeLinecap="round" />
              ))}
            </g>
            <circle r={14} fill="#FFD84A" stroke={OUT} strokeWidth={4} />
          </g>
          <rect x={S3[0] - 50} y={S3B.top - 70} width={100} height={52} rx={12} fill="#fff" stroke={OUT} strokeWidth={5} />
          <text x={S3[0]} y={S3B.top - 30} textAnchor="middle" style={stxt(40, '#C8572E')}>
            S3
          </text>
        </g>
        {/* ---------- public subnet zone + NAT booth ---------- */}
        <rect x={130} y={934} width={270} height={156} rx={16} fill="#FFE45C" opacity={0.18} stroke="#C99A00" strokeWidth={3} strokeDasharray="12 10" />
        <NatBooth x={NAT[0]} y={NAT[1]} meter={meter} arm={boothArm} off={boothOff} hot={meterHot} />
        {/* ---------- park wall with two gates ---------- */}
        {[
          [x0, 160],
          [280, 780],
          [900, x1],
        ].map(([a, b], i) => (
          <g key={i}>
            <rect x={a} y={wall - 6} width={b - a} height={26} fill="#E6D2C0" stroke={OUT} strokeWidth={4.5} />
            {Array.from({length: Math.floor((b - a) / 40)}).map((_, k) => (
              <line key={k} x1={a + 20 + k * 40} y1={wall - 6} x2={a + 20 + k * 40} y2={wall + 20} stroke="#BFA690" strokeWidth={3} />
            ))}
          </g>
        ))}
        {/* Internet Gateway arch (main gate) */}
        <g>
          {gateGlow > 0 ? <rect x={130} y={1044} width={180} height={96} rx={20} fill="#FFE45C" opacity={gateGlow * 0.6} /> : null}
          <rect x={146} y={1072} width={24} height={54} fill="#8E7AC8" stroke={OUT} strokeWidth={4.5} />
          <rect x={270} y={1072} width={24} height={54} fill="#8E7AC8" stroke={OUT} strokeWidth={4.5} />
          <path d="M136,1084 Q220,1040 304,1084 L304,1100 Q220,1058 136,1100 Z" fill="#B49CFF" stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
          <text x={220} y={1082} textAnchor="middle" style={stxt(15, OUT)}>
            INTERNET GATEWAY
          </text>
        </g>
        {/* back gate (S3 public entrance) */}
        <g>
          {backGlow > 0 ? <rect x={770} y={1050} width={144} height={86} rx={20} fill="#FFE45C" opacity={backGlow * 0.55} /> : null}
          <rect x={772} y={1064} width={18} height={60} fill="#C98B5E" stroke={OUT} strokeWidth={4} />
          <rect x={894} y={1064} width={18} height={60} fill="#C98B5E" stroke={OUT} strokeWidth={4} />
        </g>
        {/* ---------- public road ---------- */}
        <g opacity={1 - roadDim * 0.55}>
          <rect x={0} y={roadTop} width={1080} height={roadBot - roadTop} fill="#6E6A86" stroke={OUT} strokeWidth={5} />
          {Array.from({length: 9}).map((_, i) => (
            <rect key={i} x={((i * 140 - frame * 0.4) % 1260) - 90} y={ROAD_Y - 4} width={74} height={9} rx={4} fill="#FFE45C" />
          ))}
          {[
            [470, 1176, 30],
            [650, 1250, 36],
            [960, 1168, 26],
            [110, 1256, 24],
          ].map(([px, py, r], i) => (
            <g key={i}>
              <ellipse cx={px} cy={py} rx={r} ry={r * 0.42} fill="#3A3446" stroke={OUT} strokeWidth={4} />
              <ellipse cx={px - 4} cy={py + 3} rx={r * 0.6} ry={r * 0.2} fill="#5C7BA6" opacity={0.7} />
            </g>
          ))}
          {lane(0, 5, 1, 1190, ['#FF7B72', '#8FD3FF', '#FFD84A'])}
          {lane(1, 5, -1, 1276, ['#C9B5FF', '#7CE0A3', '#FF8A3D'])}
        </g>
        {/* footpath + plaza where the cast stands */}
        <rect x={0} y={roadBot} width={1080} height={30} fill="#D9D2E3" stroke={OUT} strokeWidth={4} />
        <rect x={0} y={roadBot + 30} width={1080} height={1920 - roadBot - 30} fill="url(#epPlaza)" />
        {/* corridor (Gateway Endpoint), glows in */}
        {corridor > 0 ? <Corridor p={corridor} /> : null}
      </svg>
    </AbsoluteFill>
  );
};

export const Corridor: React.FC<{p: number; tint?: string}> = ({p, tint = '#4FD8FF'}) => {
  const frame = useCurrentFrame();
  const draw = Math.min(1, p);
  const glow = 0.5 + 0.25 * Math.sin(frame / 6);
  const one = (d: string, k: number) => (
    <g key={k}>
      <path d={d} stroke={tint} strokeWidth={70} fill="none" strokeLinecap="round" opacity={glow * 0.35 * draw} pathLength={1} strokeDasharray={`${draw} 1`} />
      <path d={d} stroke={OUT} strokeWidth={48} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${draw} 1`} />
      <path d={d} stroke="#D8FAFF" strokeWidth={36} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={`${draw} 1`} />
      {draw > 0.98 ? <path d={d} stroke={tint} strokeWidth={10} fill="none" strokeLinecap="round" strokeDasharray="16 18" strokeDashoffset={-frame * 2.4} /> : null}
    </g>
  );
  return (
    <g>
      {one(COR_MAIN, 0)}
      {one(COR_BRANCH, 1)}
    </g>
  );
};

// ================================================================== Office interior (Interface Endpoints)
export const KIOSK_X = [430, 650, 870];
export const KIOSK_Y = 1240;
export const SVC_Y = 735;
export const IN_SERVER: [number, number] = [190, 1240];

export const InteriorWorld: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920}>
        <defs>
          <linearGradient id="epAws" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3A2F7A" />
            <stop offset="1" stopColor="#5A4BB0" />
          </linearGradient>
          <pattern id="epFloor" width="90" height="90" patternUnits="userSpaceOnUse">
            <rect width="90" height="90" fill="#E9DCC8" />
            <path d="M0,0 L90,0 M0,0 L0,90" stroke="#D6C5AC" strokeWidth={4} />
          </pattern>
        </defs>
        {/* AWS services zone */}
        <rect width={1080} height={810} fill="url(#epAws)" />
        {Array.from({length: 24}).map((_, i) => (
          <circle key={i} cx={(i * 173) % 1080} cy={300 + ((i * 97) % 480)} r={2.5 + (i % 3)} fill="#fff" opacity={0.25 + 0.2 * Math.sin(frame / 10 + i)} />
        ))}
        {/* wall of the office */}
        <rect x={0} y={806} width={1080} height={70} fill="#C9B8EE" stroke={OUT} strokeWidth={SW} />
        {Array.from({length: 14}).map((_, i) => (
          <line key={i} x1={i * 80} y1={806} x2={i * 80} y2={876} stroke="#A996D6" strokeWidth={3} />
        ))}
        {/* room */}
        <rect x={0} y={876} width={1080} height={300} fill="#FFF4E0" stroke={OUT} strokeWidth={5} />
        <rect x={0} y={1176} width={1080} height={1920 - 1176} fill="url(#epFloor)" stroke={OUT} strokeWidth={5} />
        <rect x={0} y={1170} width={1080} height={14} fill="#C98B5E" stroke={OUT} strokeWidth={4} />
        {/* window + plant for life */}
        <g>
          <rect x={70} y={920} width={200} height={130} rx={10} fill="#BFE7FF" stroke={OUT} strokeWidth={5} />
          <line x1={170} y1={920} x2={170} y2={1050} stroke={OUT} strokeWidth={4} />
          <circle cx={120 + Math.sin(frame / 30) * 20} cy={960} r={14} fill="#fff" opacity={0.8} />
        </g>
        {/* server desk */}
        <rect x={80} y={1160} width={230} height={22} rx={5} fill="#C98B5E" stroke={OUT} strokeWidth={4.5} />
      </svg>
    </AbsoluteFill>
  );
};

/** A service building in the AWS zone. kind picks the art. Ground centre (x, y). */
export const ServiceHut: React.FC<{x: number; y: number; kind: 'secrets' | 'sqs' | 'partner'; enter: number; glow?: number}> = ({x, y, kind, enter, glow = 0}) => {
  const frame = useCurrentFrame();
  if (frame < enter) return null;
  const [sx, sy] = squash(frame, enter);
  const label = kind === 'secrets' ? 'Secrets Manager' : kind === 'sqs' ? 'SQS' : 'Partner service';
  const col = kind === 'secrets' ? '#FF7B9C' : kind === 'sqs' ? '#FFB938' : '#7CE0A3';
  return (
    <g transform={`translate(${x} ${y}) scale(${sx} ${sy})`}>
      {glow > 0 ? <ellipse cx={0} cy={-90} rx={120} ry={110} fill={col} opacity={glow * (0.3 + 0.12 * Math.sin(frame / 5))} /> : null}
      <rect x={-90} y={-170} width={180} height={170} rx={14} fill={col} stroke={OUT} strokeWidth={SW} />
      {kind === 'secrets' ? (
        <g transform="translate(0 -92)">
          <rect x={-50} y={-50} width={100} height={92} rx={10} fill="#D8DEE9" stroke={OUT} strokeWidth={5} />
          <circle cx={0} cy={-6} r={24} fill="#fff" stroke={OUT} strokeWidth={4.5} />
          <g transform={`rotate(${Math.sin(frame / 12) * 50})`}>
            <line x1={0} y1={0} x2={0} y2={-18} stroke={OUT} strokeWidth={5} strokeLinecap="round" />
          </g>
          <path d="M-10,26 L10,26 L6,36 L-6,36 Z" fill={OUT} />
          <circle cx={0} cy={20} r={6} fill={OUT} />
        </g>
      ) : kind === 'sqs' ? (
        <g transform="translate(0 -92)">
          <rect x={-74} y={16} width={148} height={16} rx={8} fill="#6E6A86" stroke={OUT} strokeWidth={4} />
          {[0, 1, 2, 3].map((i) => {
            const xx = -70 + (((i * 42 + frame * 1.2) % 168) as number);
            return (
              <g key={i} transform={`translate(${xx} 0)`}>
                <rect x={-17} y={-12} width={34} height={24} rx={3} fill="#fff" stroke={OUT} strokeWidth={3.5} />
                <path d="M-17,-12 L0,2 L17,-12" stroke={OUT} strokeWidth={3} fill="none" />
              </g>
            );
          })}
          <path d="M-60,-40 L60,-40" stroke={OUT} strokeWidth={4} strokeDasharray="10 8" />
        </g>
      ) : (
        <g transform="translate(0 -92)">
          <rect x={-56} y={-50} width={112} height={92} rx={6} fill="#E8FFF1" stroke={OUT} strokeWidth={4.5} />
          {[0, 1].map((r) =>
            [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={-44 + c * 32} y={-38 + r * 36} width={24} height={24} rx={3} fill={(r + c + Math.floor(frame / 25)) % 3 ? '#9BD3FF' : '#FFE9A0'} stroke={OUT} strokeWidth={3} />),
          )}
          <path d={`M60,-50 L60,-96 L${92 + Math.sin(frame / 5) * 4},-86 L60,-76`} fill="#3D7BFF" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
        </g>
      )}
      <rect x={-118} y={8} width={236} height={44} rx={22} fill="#fff" stroke={OUT} strokeWidth={4.5} />
      <text x={0} y={40} textAnchor="middle" style={stxt(kind === 'secrets' ? 28 : 30)}>
        {label}
      </text>
    </g>
  );
};

/** Interface Endpoint: a doorway kiosk holding a network card (ENI) with a private IP. Ground centre (x, y). */
export const Kiosk: React.FC<{x: number; y: number; enter: number; cardAt?: number; ip?: string; ipAt?: number; glow?: number}> = ({x, y, enter, cardAt = -1, ip, ipAt = 1e9, glow = 0}) => {
  const frame = useCurrentFrame();
  if (frame < enter) return null;
  const [sx, sy] = squash(frame, enter);
  const swirl = frame * 3;
  return (
    <g transform={`translate(${x} ${y}) scale(${sx} ${sy})`}>
      <ellipse cx={0} cy={4} rx={80} ry={10} fill="rgba(43,34,51,0.2)" />
      {/* door frame */}
      <path d="M-62,0 L-62,-170 Q-62,-214 0,-214 Q62,-214 62,-170 L62,0 Z" fill="#5A4BB0" stroke={OUT} strokeWidth={SW} />
      <path d="M-44,0 L-44,-164 Q-44,-196 0,-196 Q44,-196 44,-164 L44,0 Z" fill="#2A1F5C" stroke={OUT} strokeWidth={4} />
      {/* swirling portal */}
      {[0, 1, 2].map((i) => (
        <ellipse key={i} cx={0} cy={-96} rx={34 - i * 10} ry={70 - i * 20} fill="none" stroke={i % 2 ? '#7CE0FF' : '#C9B5FF'} strokeWidth={5} opacity={0.5 + glow * 0.5} transform={`rotate(${(swirl + i * 40) % 360 > 180 ? 6 : -6} 0 -96)`} strokeDasharray="20 12" strokeDashoffset={-swirl * (i + 1) * 0.2} />
      ))}
      {/* network card (ENI) on top */}
      {frame >= cardAt ? (
      <g transform={`translate(0 ${-236 + Math.sin(frame / 8) * 3}) scale(${squash(frame, cardAt)[0]} ${squash(frame, cardAt)[1]})`}>
        <rect x={-50} y={-26} width={100} height={46} rx={5} fill="#2FA866" stroke={OUT} strokeWidth={4.5} />
        <rect x={-34} y={-16} width={30} height={24} rx={3} fill="#1E1A2E" stroke={OUT} strokeWidth={3} />
        <rect x={6} y={-16} width={30} height={10} rx={2} fill="#FFD84A" stroke={OUT} strokeWidth={2.5} />
        {[-40, -28, -16, -4, 8, 20, 32].map((xx) => (
          <rect key={xx} x={xx} y={20} width={8} height={10} fill="#FFD84A" stroke={OUT} strokeWidth={2} />
        ))}
        <text x={20} y={14} textAnchor="middle" style={stxt(16, '#fff')}>
          ENI
        </text>
      </g>
      ) : null}
      {ip && frame >= ipAt ? (
        <g transform={`translate(0 30) scale(${squash(frame, ipAt)[0]} ${squash(frame, ipAt)[1]})`}>
          <rect x={-86} y={-4} width={172} height={44} rx={22} fill="#FFD84A" stroke={OUT} strokeWidth={4.5} />
          <text x={0} y={28} textAnchor="middle" style={{...stxt(28), fontVariantNumeric: 'tabular-nums'}}>
            {ip}
          </text>
        </g>
      ) : null}
    </g>
  );
};
