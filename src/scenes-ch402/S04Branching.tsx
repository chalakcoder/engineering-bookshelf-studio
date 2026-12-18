import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Chip, S402, cues, pulse} from './kit';

const LY = [300, 420, 540, 660, 780];
const LW = [130, 270, 420, 570, 700];

export const S04Branching: React.FC = () => {
  const c = cues(4);
  const frame = useCurrentFrame();
  const at = [12, c.l1, c.l2, c.l3, c.total];
  const levels = [
    {short: '1', left: 'root', right: '1 page · 500 pointers'},
    {short: '500', left: 'step 1', right: '500 pages'},
    {short: '250 K', left: 'step 2', right: '250,000 pages'},
    {short: '125 M', left: 'step 3', right: '125 million pages'},
    {short: '62.5 B', left: 'step 4', right: '62.5 billion × 4 KB'},
  ];
  const cache = prog(frame, c.cache, 20);
  const travel = frame >= c.total + 40 ? ((frame - c.total - 40) % 120) / 120 : -1;
  return (
    <S402 n={4} kicker="B-trees · why so shallow" title="Branching factor: 4 steps, 256 TB">
      {/* the fan */}
      {levels.map((lv, k) => {
        const p = prog(frame, at[k], 20);
        const s = spot(frame, at[k], 0.15);
        const nextAt = at[k + 1] ?? c.log;
        const dim = k < 4 ? prog(frame, nextAt, 20) * 0.3 : 0;
        const w = LW[k];
        const col = k === 4 ? C.amber : C.blue;
        return (
          <div
            key={k}
            style={{
              position: 'absolute',
              left: 470 - (w * p) / 2,
              top: LY[k],
              width: w * p,
              height: 90,
              borderRadius: 14,
              backgroundColor: col,
              backgroundImage: k > 0 ? `repeating-linear-gradient(90deg, rgba(255,255,255,0) 0 ${22 - k * 4}px, rgba(255,255,255,0.35) ${22 - k * 4}px ${24 - k * 4}px)` : undefined,
              opacity: p * (1 - dim),
              boxShadow: s > 0.02 ? `0 0 0 ${8 * s}px ${col}44` : undefined,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              fontFamily: HEAD,
              fontWeight: 700,
              fontSize: 44,
              color: '#fff',
              textShadow: '0 2px 8px rgba(0,0,0,0.35)',
              whiteSpace: 'nowrap',
            }}
          >
            {lv.short}
          </div>
        );
      })}
      {/* a lookup dropping through the levels */}
      {travel >= 0 && (
        <div style={{position: 'absolute', left: 470 - 16, top: 300 + travel * 520, width: 32, height: 32, borderRadius: 16, backgroundColor: C.ink, border: '4px solid #fff', opacity: Math.sin(travel * Math.PI) * 0.9 + 0.1}} />
      )}
      {/* cached upper levels */}
      <div
        style={{
          position: 'absolute',
          left: 126,
          top: 284,
          width: 688,
          height: 362,
          boxSizing: 'border-box',
          border: `5px dashed ${C.good}`,
          borderRadius: 22,
          opacity: cache,
          boxShadow: `0 0 0 ${8 * pulse(frame, c.cache + 20, 50)}px ${C.good}33`,
        }}
      />
      <div style={{position: 'absolute', left: 142, top: 300, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.good, opacity: cache, lineHeight: 1.2}}>
        in
        <br />
        RAM
      </div>

      {/* the arithmetic */}
      {levels.map((lv, k) => {
        const p = prog(frame, at[k] + (k === 0 ? 30 : 0), 18);
        const s = spot(frame, at[k], 0.1);
        const last = k === 4;
        return (
          <div
            key={`r${k}`}
            style={{
              position: 'absolute',
              left: 900,
              top: LY[k] + 6,
              width: 900,
              height: 80,
              display: 'flex',
              alignItems: 'center',
              gap: 24,
              opacity: p,
              transform: `translateX(${(1 - p) * 40}px) scale(${1 + 0.03 * s})`,
              transformOrigin: 'left center',
            }}
          >
            <div style={{width: 150, fontFamily: MONO, fontWeight: 600, fontSize: 32, color: last ? C.amber : C.muted}}>{lv.left}</div>
            <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: last ? 52 : 48, color: last ? C.amber : C.ink}}>{lv.right}</div>
          </div>
        );
      })}
      {/* the total */}
      <div
        style={{
          position: 'absolute',
          left: 900,
          top: 890,
          display: 'flex',
          alignItems: 'center',
          gap: 20,
          opacity: prog(frame, c.total + 30, 18),
          transform: `translateY(${drift(frame, 3, 2)}px) scale(${1 + 0.05 * spot(frame, c.total + 30, 0)})`,
          transformOrigin: 'left center',
        }}
      >
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 64, color: '#fff', backgroundColor: C.amber, borderRadius: 18, padding: '4px 26px'}}>≈ 256 TB</div>
      </div>
      <div style={{position: 'absolute', left: 1290, top: 868, display: 'flex', flexDirection: 'column', gap: 12}}>
        <div style={{opacity: prog(frame, c.log, 18), transform: `scale(${1 + 0.05 * spot(frame, c.log, 0)})`, transformOrigin: 'left center'}}>
          <Chip color={C.blue} bg={C.blueSoft}>balanced · depth = O(log n)</Chip>
        </div>
        <div style={{opacity: prog(frame, c.log + 90, 18)}}>
          <Chip color={C.ink} bg={C.line}>data × 500 → one more step</Chip>
        </div>
      </div>
      <div style={{position: 'absolute', left: 120, top: 900, opacity: cache, transform: `scale(${1 + 0.05 * spot(frame, c.cache, 0)})`, transformOrigin: 'left center'}}>
        <Chip color={C.good} bg={C.goodSoft}>top levels cached → fewer disk reads</Chip>
      </div>
    </S402>
  );
};
