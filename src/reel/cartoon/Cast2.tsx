import React from 'react';
import {useCurrentFrame} from 'remotion';
import {HEAD} from '../../common';
import {OUT, SW, squash} from './Toon';

/**
 * Second cartoon cast (taller, proportioned bodies; white-eyed faces): Meera, Dadaji,
 * a delivery rider on a scooter, and restaurant map pins. Absolute-frame driven.
 */

const MOUTH = '#8A2E43';
type Win = [number, number];
const inWin = (frame: number, w?: Win[]) => !!w?.some(([a, b]) => frame >= a && frame < b);

const Limb: React.FC<{d: string; color: string; w?: number}> = ({d, color, w = 26}) => (
  <>
    <path d={d} stroke={OUT} strokeWidth={w + SW * 2} strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d={d} stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </>
);

/** Outlined blob made of circles (merged outline): curly hair, white tufts, clouds. */
const Blob: React.FC<{c: [number, number, number][]; fill: string; sw?: number}> = ({c, fill, sw = SW}) => (
  <>
    {c.map(([x, y, r], i) => (
      <circle key={`o${i}`} cx={x} cy={y} r={r} fill={OUT} stroke={OUT} strokeWidth={sw * 2} />
    ))}
    {c.map(([x, y, r], i) => (
      <circle key={`f${i}`} cx={x} cy={y} r={r} fill={fill} />
    ))}
  </>
);

/** White-sclera cartoon eye (closed, happy arc, or open with a glinting pupil). */
const Eye: React.FC<{cx: number; cy: number; rx?: number; ry?: number; state: 'open' | 'closed' | 'happy' | 'wide'; lx?: number; ly?: number}> = ({cx, cy, rx = 10, ry = 12, state, lx = 0, ly = 0}) => {
  if (state === 'closed') return <path d={`M${cx - rx},${cy + 1} Q${cx},${cy + 7} ${cx + rx},${cy + 1}`} stroke={OUT} strokeWidth={4.5} fill="none" strokeLinecap="round" />;
  if (state === 'happy') return <path d={`M${cx - rx},${cy + 4} Q${cx},${cy - 10} ${cx + rx},${cy + 4}`} stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />;
  const k = state === 'wide' ? 1.25 : 1;
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={rx * k} ry={ry * k} fill="#fff" stroke={OUT} strokeWidth={4} />
      <circle cx={cx + lx} cy={cy + 1 + ly} r={rx * 0.62} fill={OUT} />
      <circle cx={cx + lx + 2.5} cy={cy - 2 + ly} r={2.4} fill="#fff" />
    </g>
  );
};

const talkOpen = (frame: number, seed: number) => Math.max(0, Math.min(1, 0.45 + 0.55 * Math.sin(frame * 1.15 + seed) * Math.abs(Math.sin(frame * 0.37 + seed))));

/** Shared wrapper: feet at (x, y); 1 unit ≈ 1 px at s = 1 (figure ≈ 590 px tall). */
const Rig: React.FC<{x: number; y: number; s: number; enter?: number; opacity?: number; mirror?: boolean; seed: number; children: (frame: number, ex: number) => React.ReactNode; shake?: number}> = ({
  x,
  y,
  s,
  enter,
  opacity = 1,
  mirror,
  seed,
  children,
  shake = 0,
}) => {
  const frame = useCurrentFrame();
  const [ex, ey] = enter !== undefined ? squash(frame, enter) : [1, 1];
  if (ex <= 0.001) return null;
  const breathe = 1 + 0.012 * Math.sin(frame / 11 + seed);
  const bob = Math.sin(frame / 9 + seed * 1.7) * 3;
  const sh = shake ? Math.sin(frame * 2.3) * shake : 0;
  return (
    <div style={{position: 'absolute', left: x - 180 * s, top: y - 670 * s, width: 360 * s, height: 680 * s, opacity, transform: mirror ? 'scaleX(-1)' : undefined}}>
      <svg width={360 * s} height={680 * s} viewBox="-60 -80 360 680" style={{overflow: 'visible'}}>
        <ellipse cx={120} cy={588} rx={92 * ex} ry={14} fill="rgba(43,34,51,0.22)" />
        <g transform={`translate(${120 + sh} 588) scale(${ex} ${ey * breathe}) translate(-120 ${-588 + bob})`}>{children(frame, ex)}</g>
      </svg>
    </div>
  );
};

const Zzz: React.FC<{frame: number; x: number; y: number}> = ({frame, x, y}) => (
  <>
    {[0, 1, 2].map((i) => {
      const t = ((frame + i * 18) % 54) / 54;
      return (
        <text key={i} x={x + t * 50 + i * 4} y={y - t * 90} fontFamily={HEAD} fontWeight={700} fontSize={30 + t * 26} fill="#6A7BFF" stroke="#fff" strokeWidth={5} paintOrder="stroke" opacity={Math.sin(t * Math.PI)}>
          z
        </text>
      );
    })}
  </>
);

// ------------------------------------------------------------------ Meera
export type MeeraMood = 'smile' | 'focus' | 'proud' | 'wow';
export type MeeraProps = {x: number; y: number; s?: number; mood?: MeeraMood; talk?: Win[]; phone?: boolean; wave?: boolean; enter?: number; opacity?: number; mirror?: boolean; look?: 'left' | 'right' | 'down'; cheer?: number};

const M = {skin: '#C98A64', hair: '#3A2420', top: '#2DB3A6', top2: '#1E8C82', pants: '#A796F0', slip: '#FF9EC4', scrunch: '#FF7A6B'};

export const Meera: React.FC<MeeraProps> = (p) => {
  const s = p.s ?? 1;
  const mood = p.mood ?? 'smile';
  const seed = 2.3;
  return (
    <Rig x={p.x} y={p.y} s={s} enter={p.enter} opacity={p.opacity} mirror={p.mirror} seed={seed}>
      {(frame) => {
        const blink = (frame + 31) % 101 < 4;
        const talking = inWin(frame, p.talk);
        const mo = talking ? talkOpen(frame, seed) : 0;
        const lx = p.look === 'left' ? -4 : p.look === 'right' ? 4 : 0;
        const ly = p.look === 'down' || mood === 'focus' || (p.phone && !p.look) ? 4 : 0;
        const eyeState = mood === 'proud' ? 'happy' : blink ? 'closed' : mood === 'wow' ? 'wide' : 'open';
        const cheer = p.cheer ?? 0;
        // Arms: [shoulder, elbow, hand]
        const SL = {x: 66, y: 214};
        const SR = {x: 174, y: 214};
        let EL = {x: 50, y: 290};
        let HL = {x: 54, y: 352};
        let ER = {x: 190, y: 290};
        let HR = {x: 186, y: 352};
        if (p.phone) {
          EL = {x: 50, y: 300};
          HL = {x: 100, y: 292};
          ER = {x: 190, y: 300};
          HR = {x: 140, y: 292};
        }
        if (p.wave || cheer > 0) {
          const w = p.wave ? Math.sin(frame / 3.4) * 16 : 0;
          const up = p.wave ? 1 : cheer;
          ER = {x: 190 + 22 * up, y: 290 - 110 * up};
          HR = {x: 186 + (40 + w) * up, y: 352 - 260 * up};
        }
        if (cheer > 0) {
          EL = {x: 50 - 22 * cheer, y: 290 - 110 * cheer};
          HL = {x: 54 - 40 * cheer, y: 352 - 260 * cheer};
        }
        const arm = (S: {x: number; y: number}, E: {x: number; y: number}, H: {x: number; y: number}) => (
          <g>
            <Limb d={`M${S.x},${S.y} Q${E.x},${E.y} ${H.x},${H.y}`} color={M.top} w={32} />
            <path d={`M${H.x - 4},${H.y - 6} l8,0`} stroke={M.top2} strokeWidth={10} strokeLinecap="round" />
            <circle cx={H.x} cy={H.y + 6} r={14} fill={M.skin} stroke={OUT} strokeWidth={5} />
          </g>
        );
        const mouth = () => {
          if (talking)
            return (
              <g>
                <ellipse cx={120} cy={160} rx={11 + mo * 2} ry={2.5 + mo * 10} fill={MOUTH} stroke={OUT} strokeWidth={4} />
                {mo > 0.45 ? <ellipse cx={120} cy={165 + mo * 2} rx={6} ry={2.5 + mo * 1.5} fill="#FF7A8A" /> : null}
              </g>
            );
          if (mood === 'wow') return <ellipse cx={120} cy={162} rx={9} ry={12} fill={MOUTH} stroke={OUT} strokeWidth={4} />;
          if (mood === 'focus')
            return (
              <g>
                <path d="M108,160 Q118,163 130,158" stroke={OUT} strokeWidth={4.5} fill="none" strokeLinecap="round" />
                <path d="M126,160 q4,8 9,2" fill="#FF7A8A" stroke={OUT} strokeWidth={3} />
              </g>
            );
          if (mood === 'proud') return <path d="M102,152 Q120,180 138,152 Z" fill={MOUTH} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />;
          return <path d="M106,154 Q120,168 134,154" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />;
        };
        const leg = (hx: number, fx: number, key: string) => (
          <g key={key}>
            <Limb d={`M${hx},350 L${fx},552`} color={M.pants} w={40} />
            {[0, 1, 2, 3].map((k) => (
              <circle key={k} cx={hx + ((fx - hx) * (k + 0.6)) / 4.4 + (k % 2 ? 7 : -7)} cy={372 + k * 46} r={4.5} fill="#fff" opacity={0.85} />
            ))}
            {/* fuzzy slipper */}
            <ellipse cx={fx + (fx < 120 ? -8 : 8)} cy={566} rx={32} ry={16} fill={M.slip} stroke={OUT} strokeWidth={5} />
            {[-22, -11, 0, 11, 22].map((d) => (
              <circle key={d} cx={fx + (fx < 120 ? -8 : 8) + d} cy={554 + Math.abs(d) * 0.15} r={6} fill="#FFC4DD" />
            ))}
          </g>
        );
        return (
          <g>
            {/* hair back + bun */}
            <circle cx={120} cy={30} r={26} fill={M.hair} stroke={OUT} strokeWidth={SW} />
            <Blob
              fill={M.hair}
              c={[
                [72, 96, 30],
                [66, 140, 28],
                [72, 180, 24],
                [168, 96, 30],
                [174, 140, 28],
                [168, 180, 24],
                [94, 66, 30],
                [146, 66, 30],
                [120, 58, 30],
                [86, 196, 18],
                [154, 196, 18],
              ]}
            />
            <ellipse cx={120} cy={52} rx={26} ry={10} fill={M.scrunch} stroke={OUT} strokeWidth={5} />
            <path d="M98,50 q5,-6 10,0 q5,6 10,0 q5,-6 10,0 q5,6 10,0" stroke="#FFC2B8" strokeWidth={3} fill="none" />
            {leg(100, 94, 'l')}
            {leg(140, 146, 'r')}
            {/* sweatshirt */}
            <rect x={108} y={164} width={24} height={26} fill={M.skin} stroke={OUT} strokeWidth={5} />
            <path d="M56,218 Q58,188 120,184 Q182,188 184,218 L196,358 Q120,376 44,358 Z" fill={M.top} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M50,344 Q120,362 190,344" stroke={M.top2} strokeWidth={10} fill="none" />
            <path d="M98,187 Q120,204 142,187" stroke={M.top2} strokeWidth={7} fill="none" strokeLinecap="round" />
            <path d="M110,262 a18,18 0 1 0 22,-20 a13,13 0 1 1 -22,20 Z" fill="#FFE066" stroke={OUT} strokeWidth={3.5} />
            <path d="M140,236 l3,7 7,1 -5,5 1,7 -6,-3 -6,3 1,-7 -5,-5 7,-1 Z" fill="#FFE066" stroke={OUT} strokeWidth={2.5} />
            {p.phone ? null : arm(SL, EL, HL)}
            {p.phone ? null : arm(SR, ER, HR)}
            {/* face */}
            <ellipse cx={120} cy={118} rx={48} ry={52} fill={M.skin} stroke={OUT} strokeWidth={SW} />
            <Blob
              fill={M.hair}
              sw={5}
              c={[
                [92, 76, 17],
                [112, 70, 18],
                [134, 70, 17],
                [152, 80, 14],
                [76, 92, 12],
              ]}
            />
            <path d="M88,100 Q99,94 110,99" stroke={OUT} strokeWidth={4.5} fill="none" strokeLinecap="round" />
            <path d="M130,99 Q141,94 152,100" stroke={OUT} strokeWidth={4.5} fill="none" strokeLinecap="round" />
            <Eye cx={100} cy={124} state={eyeState} lx={lx} ly={ly} />
            <Eye cx={140} cy={124} state={eyeState} lx={lx} ly={ly} />
            {/* round glasses */}
            <circle cx={100} cy={124} r={21} fill="rgba(255,255,255,0.16)" stroke={OUT} strokeWidth={5} />
            <circle cx={140} cy={124} r={21} fill="rgba(255,255,255,0.16)" stroke={OUT} strokeWidth={5} />
            <path d="M121,122 Q120,116 119,122" stroke={OUT} strokeWidth={5} fill="none" />
            <path d="M79,120 L70,116 M161,120 L170,116" stroke={OUT} strokeWidth={5} strokeLinecap="round" />
            <path d="M92,114 l8,-6" stroke="#fff" strokeWidth={4} strokeLinecap="round" opacity={0.7} />
            <path d="M117,140 Q120,145 124,140" stroke={OUT} strokeWidth={3.5} fill="none" strokeLinecap="round" />
            <ellipse cx={86} cy={152} rx={9} ry={6} fill="#FF7F96" opacity={0.45} />
            <ellipse cx={154} cy={152} rx={9} ry={6} fill="#FF7F96" opacity={0.45} />
            {mouth()}
            {p.phone ? (
              <g>
                <Limb d={`M${SL.x},${SL.y} Q${EL.x},${EL.y} ${HL.x},${HL.y}`} color={M.top} w={32} />
                <Limb d={`M${SR.x},${SR.y} Q${ER.x},${ER.y} ${HR.x},${HR.y}`} color={M.top} w={32} />
                <g transform={`rotate(-6 120 262)`}>
                  <rect x={94} y={222} width={52} height={84} rx={10} fill={OUT} />
                  <rect x={100} y={230} width={40} height={66} rx={5} fill="#9FE6FF" />
                  <rect x={104} y={236} width={32} height={8} rx={4} fill="#fff" />
                  <circle cx={118} cy={268} r={6} fill="#3D7BFF" stroke="#fff" strokeWidth={2} />
                  <path d="M106,282 l6,-8 6,8 Z M126,258 l5,-7 5,7 Z" fill="#FF5D73" />
                </g>
                <circle cx={HL.x} cy={HL.y + 4} r={14} fill={M.skin} stroke={OUT} strokeWidth={5} />
                <circle cx={HR.x} cy={HR.y + 4} r={14} fill={M.skin} stroke={OUT} strokeWidth={5} />
              </g>
            ) : null}
          </g>
        );
      }}
    </Rig>
  );
};

// ------------------------------------------------------------------ Dadaji
export type DadaMood = 'hungry' | 'curious' | 'delighted' | 'doze' | 'smile';
export type DadajiProps = {
  x: number;
  y: number;
  s?: number;
  mood?: DadaMood;
  talk?: Win[];
  /** Hand on belly. */
  belly?: boolean;
  /** Frame windows when the stomach growls (squiggle + "grrr"). */
  growl?: Win[];
  /** 0..1 thumbs-up raise. */
  thumbs?: number;
  /** Holding a plate with a dosa. */
  dosa?: boolean;
  wave?: boolean;
  zzz?: boolean;
  enter?: number;
  opacity?: number;
  mirror?: boolean;
  look?: 'left' | 'right';
};

const D = {skin: '#D9A47E', kurta: '#F4E6C6', kurta2: '#E2CFA4', jacket: '#8B5A3C', jacket2: '#6E432B', white: '#F8F6F0', stick: '#7A4A2A'};

export const Dadaji: React.FC<DadajiProps> = (p) => {
  const s = p.s ?? 1;
  const mood = p.mood ?? 'smile';
  const seed = 5.1;
  const frame0 = useCurrentFrame();
  const growling = inWin(frame0, p.growl);
  return (
    <Rig x={p.x} y={p.y} s={s} enter={p.enter} opacity={p.opacity} mirror={p.mirror} seed={seed} shake={growling ? 2.2 : 0}>
      {(frame) => {
        const blink = (frame + 57) % 113 < 4;
        const talking = inWin(frame, p.talk);
        const mo = talking ? talkOpen(frame, seed) : 0;
        const lx = p.look === 'left' ? -3 : p.look === 'right' ? 3 : mood === 'curious' ? 3 : 0;
        const eyeState = mood === 'delighted' ? 'happy' : mood === 'doze' || blink ? 'closed' : mood === 'curious' ? 'wide' : 'open';
        const th = p.thumbs ?? 0;
        const SR = {x: 174, y: 216};
        let ER = {x: 196, y: 296};
        let HR = {x: 192, y: 372};
        if (p.belly) {
          ER = {x: 204, y: 300};
          HR = {x: 150, y: 328};
        }
        if (p.dosa) {
          ER = {x: 206, y: 296};
          HR = {x: 214, y: 268};
        }
        if (th > 0) {
          ER = {x: 196 + 24 * th, y: 296 - 70 * th};
          HR = {x: 192 + 24 * th, y: 372 - 210 * th};
        }
        if (p.wave) {
          const w = Math.sin(frame / 3.4 + 1) * 16;
          ER = {x: 222, y: 224};
          HR = {x: 230 + w, y: 150};
        }
        const SL = {x: 66, y: 216};
        const EL = {x: 48, y: 290};
        const HL = {x: 40, y: 352};
        const brows = () => {
          if (mood === 'hungry')
            return (
              <>
                <path d="M80,100 Q94,90 108,96" stroke={OUT} strokeWidth={13} strokeLinecap="round" fill="none" />
                <path d="M80,100 Q94,90 108,96" stroke={D.white} strokeWidth={7} strokeLinecap="round" fill="none" />
                <path d="M132,96 Q146,90 160,100" stroke={OUT} strokeWidth={13} strokeLinecap="round" fill="none" />
                <path d="M132,96 Q146,90 160,100" stroke={D.white} strokeWidth={7} strokeLinecap="round" fill="none" />
              </>
            );
          const raiseR = mood === 'curious' ? -10 : mood === 'delighted' ? -5 : 0;
          return (
            <>
              <path d={`M80,${98 + (mood === 'delighted' ? -5 : 0)} Q94,${90 + (mood === 'delighted' ? -5 : 0)} 108,${96 + (mood === 'delighted' ? -5 : 0)}`} stroke={OUT} strokeWidth={13} strokeLinecap="round" fill="none" />
              <path d={`M80,${98 + (mood === 'delighted' ? -5 : 0)} Q94,${90 + (mood === 'delighted' ? -5 : 0)} 108,${96 + (mood === 'delighted' ? -5 : 0)}`} stroke={D.white} strokeWidth={7} strokeLinecap="round" fill="none" />
              <path d={`M132,${96 + raiseR} Q146,${88 + raiseR} 160,${98 + raiseR}`} stroke={OUT} strokeWidth={13} strokeLinecap="round" fill="none" />
              <path d={`M132,${96 + raiseR} Q146,${88 + raiseR} 160,${98 + raiseR}`} stroke={D.white} strokeWidth={7} strokeLinecap="round" fill="none" />
            </>
          );
        };
        const mouth = () => {
          if (talking)
            return (
              <g>
                <ellipse cx={120} cy={176} rx={11 + mo * 2} ry={2.5 + mo * 9} fill={MOUTH} stroke={OUT} strokeWidth={4} />
              </g>
            );
          if (mood === 'delighted')
            return (
              <g>
                <path d="M102,170 Q120,196 138,170 Z" fill={MOUTH} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
                <ellipse cx={120} cy={183} rx={7} ry={3.5} fill="#FF7A8A" />
              </g>
            );
          if (mood === 'hungry') return <path d="M106,178 q4,-5 8,0 q4,5 8,0 q4,-5 8,0" stroke={OUT} strokeWidth={4} fill="none" strokeLinecap="round" />;
          if (mood === 'doze') return <ellipse cx={120} cy={177} rx={5} ry={4} fill={MOUTH} stroke={OUT} strokeWidth={3.5} />;
          if (mood === 'curious') return <ellipse cx={122} cy={177} rx={6} ry={7} fill={MOUTH} stroke={OUT} strokeWidth={4} />;
          return <path d="M108,174 Q120,184 132,174" stroke={OUT} strokeWidth={4.5} fill="none" strokeLinecap="round" />;
        };
        const leg = (hx: number, fx: number, key: string) => (
          <g key={key}>
            <Limb d={`M${hx},420 L${fx},556`} color={D.white} w={38} />
            <ellipse cx={fx + (fx < 120 ? -6 : 6)} cy={572} rx={30} ry={10} fill={D.jacket2} stroke={OUT} strokeWidth={5} />
            <path d={`M${fx - 14},566 Q${fx},552 ${fx + 14},566`} stroke={OUT} strokeWidth={8} fill="none" strokeLinecap="round" />
          </g>
        );
        const thumbHand = th > 0.4 && !p.wave;
        return (
          <g>
            {/* walking stick (behind body, left hand) */}
            <path d={`M${HL.x - 4},${HL.y + 10} L${HL.x - 14},584`} stroke={OUT} strokeWidth={20} strokeLinecap="round" />
            <path d={`M${HL.x - 4},${HL.y + 10} L${HL.x - 14},584`} stroke={D.stick} strokeWidth={9} strokeLinecap="round" />
            <path d={`M${HL.x - 4},${HL.y + 12} Q${HL.x - 6},${HL.y - 26} ${HL.x + 22},${HL.y - 22} Q${HL.x + 36},${HL.y - 16} ${HL.x + 28},${HL.y - 4}`} stroke={OUT} strokeWidth={20} fill="none" strokeLinecap="round" />
            <path d={`M${HL.x - 4},${HL.y + 12} Q${HL.x - 6},${HL.y - 26} ${HL.x + 22},${HL.y - 22} Q${HL.x + 36},${HL.y - 16} ${HL.x + 28},${HL.y - 4}`} stroke={D.stick} strokeWidth={9} fill="none" strokeLinecap="round" />
            {leg(100, 98, 'l')}
            {leg(140, 142, 'r')}
            {/* kurta */}
            <rect x={108} y={170} width={24} height={24} fill={D.skin} stroke={OUT} strokeWidth={5} />
            <path d="M58,226 Q60,192 120,188 Q180,192 182,226 Q200,320 192,440 Q120,456 48,440 Q40,320 58,226 Z" fill={D.kurta} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M60,420 Q120,436 180,420" stroke={D.kurta2} strokeWidth={6} fill="none" />
            {/* Nehru jacket */}
            <path d="M62,226 Q66,196 104,192 L120,240 L120,378 Q88,382 58,372 Q52,300 62,226 Z" fill={D.jacket} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M178,226 Q174,196 136,192 L120,240 L120,378 Q152,382 182,372 Q188,300 178,226 Z" fill={D.jacket} stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
            <path d="M104,192 L120,240 L136,192 Q120,186 104,192 Z" fill={D.kurta} stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            <rect x={104} y={186} width={32} height={10} rx={4} fill={D.kurta2} stroke={OUT} strokeWidth={3} />
            {[262, 292, 322, 352].map((yy) => (
              <circle key={yy} cx={126} cy={yy} r={5} fill="#F2C14E" stroke={OUT} strokeWidth={2.5} />
            ))}
            <path d="M78,258 L100,258 L100,264 L78,264 Z" fill={D.jacket2} stroke={OUT} strokeWidth={3} />
            <path d="M82,258 l6,-12 6,12 Z" fill="#FF8A3D" stroke={OUT} strokeWidth={2.5} strokeLinejoin="round" />
            <path d="M142,330 L166,330" stroke={D.jacket2} strokeWidth={5} strokeLinecap="round" />
            {growling ? (
              <g>
                {[0, 1, 2].map((i) => {
                  const t = ((frame + i * 6) % 18) / 18;
                  return <path key={i} d={`M${170 + t * 30},${300 + i * 26} q8,-8 16,0 q8,8 16,0`} stroke="#FF5D73" strokeWidth={6} fill="none" strokeLinecap="round" opacity={1 - t * 0.6} />;
                })}
                <text x={208} y={290 + Math.sin(frame / 2) * 4} fontFamily={HEAD} fontWeight={700} fontSize={62} fill="#FFB938" stroke={OUT} strokeWidth={5} paintOrder="stroke" transform={`rotate(${-8 + Math.sin(frame) * 4} 230 280)`}>
                  grrr
                </text>
              </g>
            ) : null}
            {/* left arm (stick hand) */}
            <Limb d={`M${SL.x},${SL.y} Q${EL.x},${EL.y} ${HL.x},${HL.y}`} color={D.kurta} w={28} />
            <circle cx={HL.x} cy={HL.y + 4} r={14} fill={D.skin} stroke={OUT} strokeWidth={5} />
            {/* head */}
            <circle cx={72} cy={130} r={13} fill={D.skin} stroke={OUT} strokeWidth={5} />
            <circle cx={168} cy={130} r={13} fill={D.skin} stroke={OUT} strokeWidth={5} />
            <ellipse cx={120} cy={124} rx={50} ry={56} fill={D.skin} stroke={OUT} strokeWidth={SW} />
            <ellipse cx={104} cy={84} rx={16} ry={8} fill="#fff" opacity={0.35} transform="rotate(-20 104 84)" />
            <path d="M104,76 Q120,70 136,76 M108,86 Q120,82 132,86" stroke="#B9805C" strokeWidth={3} fill="none" strokeLinecap="round" />
            <Blob
              fill={D.white}
              sw={5}
              c={[
                [70, 106, 14],
                [64, 120, 12],
                [66, 136, 10],
                [170, 106, 14],
                [176, 120, 12],
                [174, 136, 10],
              ]}
            />
            {brows()}
            <Eye cx={98} cy={124} rx={8} ry={10} state={eyeState} lx={lx} />
            <Eye cx={142} cy={124} rx={8} ry={10} state={eyeState} lx={lx} />
            {/* square specs */}
            <rect x={80} y={110} width={36} height={28} rx={7} fill="rgba(255,255,255,0.15)" stroke={OUT} strokeWidth={5} />
            <rect x={124} y={110} width={36} height={28} rx={7} fill="rgba(255,255,255,0.15)" stroke={OUT} strokeWidth={5} />
            <path d="M116,120 L124,120 M80,118 L72,114 M160,118 L168,114" stroke={OUT} strokeWidth={5} strokeLinecap="round" />
            {/* nose */}
            <path d="M114,134 Q110,152 120,154 Q130,152 126,134" fill="#C98D66" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
            {mouth()}
            {/* moustache */}
            <path d="M120,158 Q104,148 88,156 Q76,166 64,158 Q66,176 92,172 Q108,170 120,164 Q132,170 148,172 Q174,176 176,158 Q164,166 152,156 Q136,148 120,158 Z" fill={D.white} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
            <ellipse cx={86} cy={152} rx={8} ry={5} fill="#FF7F96" opacity={0.35} />
            <ellipse cx={154} cy={152} rx={8} ry={5} fill="#FF7F96" opacity={0.35} />
            {/* right arm */}
            <Limb d={`M${SR.x},${SR.y} Q${ER.x},${ER.y} ${HR.x},${HR.y}`} color={D.kurta} w={28} />
            {p.dosa ? (
              <g transform={`translate(${HR.x} ${HR.y - 8})`}>
                <ellipse cx={0} cy={0} rx={74} ry={20} fill="#fff" stroke={OUT} strokeWidth={5} />
                <ellipse cx={0} cy={-2} rx={56} ry={12} fill="#E8F1F4" />
                <path d="M-60,-6 Q0,-40 64,-16 L56,0 Q0,-14 -60,-6 Z" fill="#F2B54A" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
                <path d="M-40,-14 Q0,-30 44,-16" stroke="#D98A2B" strokeWidth={4} fill="none" />
                <circle cx={-46} cy={4} r={9} fill="#FFFDF5" stroke={OUT} strokeWidth={3} />
                <circle cx={46} cy={6} r={9} fill="#E8743B" stroke={OUT} strokeWidth={3} />
                {[0, 1, 2].map((i) => {
                  const t = ((frame + i * 12) % 36) / 36;
                  return <path key={i} d={`M${-20 + i * 20},${-40 - t * 40} q-8,-10 0,-20 q8,-10 0,-20`} stroke="#fff" strokeWidth={5} fill="none" strokeLinecap="round" opacity={Math.sin(t * Math.PI) * 0.9} />;
                })}
              </g>
            ) : null}
            {thumbHand ? (
              <g>
                <rect x={HR.x - 16} y={HR.y - 10} width={32} height={30} rx={10} fill={D.skin} stroke={OUT} strokeWidth={5} />
                <rect x={HR.x - 8} y={HR.y - 36} width={14} height={30} rx={7} fill={D.skin} stroke={OUT} strokeWidth={5} />
              </g>
            ) : (
              <circle cx={HR.x} cy={HR.y + 4} r={14} fill={D.skin} stroke={OUT} strokeWidth={5} />
            )}
            {p.zzz ? <Zzz frame={frame} x={170} y={50} /> : null}
          </g>
        );
      }}
    </Rig>
  );
};

// ------------------------------------------------------------------ Rider on scooter
/** Delivery rider on a scooter facing left; (x, y) = ground under the middle. `moving` spins wheels. */
export const Rider: React.FC<{x: number; y: number; s?: number; moving?: boolean; enter?: number; talk?: Win[]; wave?: boolean}> = ({x, y, s = 1, moving, enter, talk, wave}) => {
  const frame = useCurrentFrame();
  const [ex, ey] = enter !== undefined ? squash(frame, enter) : [1, 1];
  if (ex <= 0.001) return null;
  const spin = moving ? frame * 24 : 0;
  const bounce = moving ? Math.abs(Math.sin(frame * 0.8)) * -4 : Math.sin(frame / 9) * 1.5;
  const blink = frame % 87 < 4;
  const talking = inWin(frame, talk);
  const mo = talking ? talkOpen(frame, 1.3) : 0;
  const wheel = (cx: number) => (
    <g>
      <circle cx={cx} cy={0} r={46} fill={OUT} />
      <circle cx={cx} cy={0} r={22} fill="#C9D3E8" stroke={OUT} strokeWidth={4} />
      <g transform={`rotate(${-spin} ${cx} 0)`}>
        <path d={`M${cx - 20},0 L${cx + 20},0 M${cx},-20 L${cx},20`} stroke={OUT} strokeWidth={4} />
      </g>
    </g>
  );
  const handY = wave ? -330 + Math.sin(frame / 3) * 14 : -196;
  const handX = wave ? -120 : -120;
  return (
    <div style={{position: 'absolute', left: x - 260 * s, top: y - 520 * s, width: 520 * s, height: 540 * s}}>
      <svg width={520 * s} height={540 * s} viewBox="-260 -520 520 540" style={{overflow: 'visible'}}>
        <ellipse cx={0} cy={0} rx={210 * ex} ry={14} fill="rgba(43,34,51,0.22)" />
        <g transform={`scale(${ex} ${ey}) translate(0 ${bounce - 46})`}>
          {/* thermal food box */}
          <rect x={60} y={-330} width={150} height={130} rx={16} fill="#FFB938" stroke={OUT} strokeWidth={SW} />
          <rect x={60} y={-330} width={150} height={30} rx={14} fill="#FF8A3D" stroke={OUT} strokeWidth={SW} />
          <path d="M118,-268 l0,44 M110,-268 l0,16 q8,8 16,0 l0,-16 M152,-268 q14,4 0,26 l0,18" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />
          {wheel(-150)}
          {wheel(150)}
          {/* scooter body */}
          <path d="M-200,-40 Q-210,-140 -150,-200 L-120,-200 L-110,-60 L60,-60 Q80,-140 170,-130 Q220,-120 210,-40 Z" fill="#FF5D73" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
          <path d="M-180,-60 L190,-60" stroke="#D94159" strokeWidth={8} />
          <rect x={20} y={-150} width={150} height={26} rx={12} fill="#3A2F45" stroke={OUT} strokeWidth={5} />
          <path d="M-150,-200 L-170,-290 L-130,-296" stroke={OUT} strokeWidth={10} fill="none" strokeLinecap="round" />
          <circle cx={-212} cy={-120} r={16} fill="#FFF3A8" stroke={OUT} strokeWidth={5} />
          {/* rider */}
          <path d="M60,-150 L-20,-150 L-40,-80" stroke={OUT} strokeWidth={44} strokeLinecap="round" fill="none" />
          <path d="M60,-150 L-20,-150 L-40,-80" stroke="#3E4A72" strokeWidth={32} strokeLinecap="round" fill="none" />
          <ellipse cx={-52} cy={-74} rx={26} ry={12} fill={OUT} />
          <path d="M20,-150 Q10,-280 60,-300 Q110,-300 100,-150 Z" fill="#4CC47E" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
          <path d="M40,-270 L-140,-284" stroke={OUT} strokeWidth={36} strokeLinecap="round" fill="none" style={{display: wave ? 'none' : undefined}} />
          <path d={`M40,-270 Q${handX + 60},${(handY - 270) / 2 - 20} ${handX},${handY}`} stroke={OUT} strokeWidth={36} strokeLinecap="round" fill="none" style={{display: wave ? undefined : 'none'}} />
          <path d={wave ? `M40,-270 Q${handX + 60},${(handY - 270) / 2 - 20} ${handX},${handY}` : 'M40,-270 L-140,-284'} stroke="#4CC47E" strokeWidth={24} strokeLinecap="round" fill="none" />
          <circle cx={wave ? handX : -140} cy={wave ? handY : -284} r={14} fill="#C88B63" stroke={OUT} strokeWidth={5} />
          {/* head + helmet */}
          <circle cx={50} cy={-350} r={46} fill="#C88B63" stroke={OUT} strokeWidth={SW} />
          <path d="M2,-352 Q0,-420 60,-418 Q110,-414 104,-350 L70,-350 L64,-380 L8,-380 Z" fill="#5B6CFF" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
          <path d="M6,-378 L66,-378 L70,-352" stroke="#BFE7FF" strokeWidth={8} fill="none" />
          <ellipse cx={30} cy={-344} rx={7} ry={blink ? 1.5 : 9} fill={OUT} />
          {talking ? <ellipse cx={26} cy={-318} rx={9} ry={2 + mo * 8} fill={MOUTH} stroke={OUT} strokeWidth={3.5} /> : <path d="M14,-322 Q26,-310 38,-322" stroke={OUT} strokeWidth={4.5} fill="none" strokeLinecap="round" />}
          <circle cx={58} cy={-326} r={8} fill="#FF7F96" opacity={0.5} />
        </g>
      </svg>
    </div>
  );
};

// ------------------------------------------------------------------ Map pins
export const PIN_COLORS = ['#FF5D73', '#FF8A3D', '#FFB938', '#B04BFF', '#2EC4B6', '#5B6CFF'];

/**
 * Restaurant map pin with a food emoji; (x, y) = tip. Drops in at `enter`, can hop at `hop`, bounce (loop) from `bounce`.
 * `face` adds tiny eyes and a smile on the pin.
 */
export const FoodPin: React.FC<{x: number; y: number; emoji: string; color?: string; s?: number; enter?: number; hop?: number; bounce?: number; face?: boolean; opacity?: number; glow?: boolean}> = ({
  x,
  y,
  emoji,
  color = '#FF5D73',
  s = 1,
  enter,
  hop,
  bounce,
  face,
  opacity = 1,
  glow,
}) => {
  const frame = useCurrentFrame();
  if (enter !== undefined && frame < enter) return null;
  const drop = enter !== undefined ? Math.max(0, 1 - (frame - enter) / 8) : 0;
  const [sx, sy] = enter !== undefined ? squash(frame, enter) : [1, 1];
  let dy = -drop * drop * 120;
  if (hop !== undefined && frame >= hop && frame < hop + 16) {
    const t = (frame - hop) / 16;
    dy -= Math.sin(t * Math.PI) * 70;
  }
  if (bounce !== undefined && frame >= bounce) dy -= Math.abs(Math.sin((frame - bounce) / 5)) * 26;
  const landSquash = hop !== undefined && frame >= hop + 14 && frame < hop + 22 ? Math.sin(((frame - hop - 14) / 8) * Math.PI) * 0.18 : 0;
  const blink = (frame + Math.round(x)) % 90 < 4;
  return (
    <svg
      width={100 * s}
      height={140 * s}
      viewBox="-50 -130 100 140"
      style={{position: 'absolute', left: x - 50 * s, top: y - 130 * s, overflow: 'visible', opacity, transform: `translateY(${dy * s}px) scale(${sx * (1 + landSquash)}, ${sy * (1 - landSquash)})`, transformOrigin: '50% 100%'}}
    >
      {glow ? <circle cx={0} cy={-80} r={52 + Math.sin(frame / 4) * 4} fill="#FFF27A" opacity={0.55} /> : null}
      <ellipse cx={0} cy={4} rx={20} ry={6} fill="rgba(43,34,51,0.25)" />
      <path d="M0,0 C-12,-24 -38,-48 -38,-80 A38,38 0 1 1 38,-80 C38,-48 12,-24 0,0 Z" fill={color} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
      <circle cx={0} cy={-82} r={27} fill="#fff" stroke={OUT} strokeWidth={4} />
      <text x={0} y={-71} textAnchor="middle" fontSize={32}>
        {emoji}
      </text>
      {face ? (
        <g>
          <ellipse cx={-8} cy={-38} rx={3.2} ry={blink ? 0.8 : 4} fill={OUT} />
          <ellipse cx={8} cy={-38} rx={3.2} ry={blink ? 0.8 : 4} fill={OUT} />
          <path d="M-7,-29 Q0,-22 7,-29" stroke={OUT} strokeWidth={3} fill="none" strokeLinecap="round" />
        </g>
      ) : null}
    </svg>
  );
};

/** Big friendly map-pin mascot with a face; (x, y) = tip. */
export const PinBuddy: React.FC<{x: number; y: number; s?: number; enter?: number; mood?: 'happy' | 'think' | 'sweat' | 'wow'; talk?: Win[]}> = ({x, y, s = 1, enter, mood = 'happy', talk}) => {
  const frame = useCurrentFrame();
  const [ex, ey] = enter !== undefined ? squash(frame, enter) : [1, 1];
  if (ex <= 0.001) return null;
  const bob = Math.sin(frame / 8) * 6;
  const blink = (frame + 13) % 80 < 4;
  const talking = inWin(frame, talk);
  const mo = talking ? talkOpen(frame, 0.7) : 0;
  return (
    <svg width={200 * s} height={260 * s} viewBox="-100 -250 200 260" style={{position: 'absolute', left: x - 100 * s, top: y - 250 * s, overflow: 'visible', transform: `scale(${ex}, ${ey})`, transformOrigin: '50% 100%'}}>
      <ellipse cx={0} cy={4} rx={44} ry={10} fill="rgba(43,34,51,0.25)" />
      <g transform={`translate(0 ${bob}) rotate(${Math.sin(frame / 12) * 4} 0 0)`}>
        <path d="M0,0 C-26,-50 -78,-90 -78,-150 A78,78 0 1 1 78,-150 C78,-90 26,-50 0,0 Z" fill="#FF5D73" stroke={OUT} strokeWidth={SW} strokeLinejoin="round" />
        <ellipse cx={-34} cy={-196} rx={16} ry={9} fill="#fff" opacity={0.45} transform="rotate(-30 -34 -196)" />
        {mood === 'wow' ? (
          <>
            <circle cx={-26} cy={-160} r={17} fill="#fff" stroke={OUT} strokeWidth={4} />
            <circle cx={26} cy={-160} r={17} fill="#fff" stroke={OUT} strokeWidth={4} />
            <circle cx={-26} cy={-158} r={8} fill={OUT} />
            <circle cx={26} cy={-158} r={8} fill={OUT} />
          </>
        ) : (
          <>
            <ellipse cx={-26} cy={-160} rx={13} ry={blink ? 2 : 15} fill="#fff" stroke={OUT} strokeWidth={4} />
            <ellipse cx={26} cy={-160} rx={13} ry={blink ? 2 : 15} fill="#fff" stroke={OUT} strokeWidth={4} />
            {blink ? null : <circle cx={-24 + (mood === 'think' ? 4 : 0)} cy={-158 - (mood === 'think' ? 5 : 0)} r={7} fill={OUT} />}
            {blink ? null : <circle cx={28 + (mood === 'think' ? 4 : 0)} cy={-158 - (mood === 'think' ? 5 : 0)} r={7} fill={OUT} />}
          </>
        )}
        {talking ? (
          <ellipse cx={0} cy={-118} rx={14} ry={3 + mo * 12} fill={MOUTH} stroke={OUT} strokeWidth={4} />
        ) : mood === 'think' ? (
          <path d="M-14,-116 Q0,-122 14,-112" stroke={OUT} strokeWidth={5} fill="none" strokeLinecap="round" />
        ) : mood === 'wow' ? (
          <ellipse cx={0} cy={-114} rx={10} ry={13} fill={MOUTH} stroke={OUT} strokeWidth={4} />
        ) : (
          <path d="M-18,-124 Q0,-98 18,-124 Z" fill={MOUTH} stroke={OUT} strokeWidth={4.5} strokeLinejoin="round" />
        )}
        <circle cx={-48} cy={-128} r={9} fill="#FFB3C0" opacity={0.7} />
        <circle cx={48} cy={-128} r={9} fill="#FFB3C0" opacity={0.7} />
        {mood === 'sweat' ? <path d={`M62,${-200 + (frame % 30)} q-10,16 0,22 q10,-6 0,-22 Z`} fill="#7FD3FF" stroke={OUT} strokeWidth={3} /> : null}
        {mood === 'think' ? (
          <text x={70} y={-210 + Math.sin(frame / 5) * 6} fontFamily={HEAD} fontWeight={700} fontSize={70} fill="#FFD84A" stroke={OUT} strokeWidth={5} paintOrder="stroke" transform={`rotate(${Math.sin(frame / 6) * 10} 90 -230)`}>
            ?
          </text>
        ) : null}
      </g>
    </svg>
  );
};
