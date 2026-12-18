import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BODY, C, HEAD, MONO, prog, spot} from '../common';
import {Chip, LoopPacket, S603, cues, pulse} from './kit';

const WORD = 'sunscreen';

const Tab: React.FC<{x: number; who: string; col: string; typed: string; caret: boolean; p: number; s: number; tag?: React.ReactNode}> = ({x, who, col, typed, caret, p, s, tag}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: 290,
      width: 540,
      height: 300,
      boxSizing: 'border-box',
      borderRadius: 22,
      border: `4px solid ${s > 0.05 ? col : C.line}`,
      backgroundColor: C.card,
      overflow: 'hidden',
      opacity: p,
      transform: `translateY(${(1 - p) * 30}px) scale(${1 + 0.03 * s})`,
      boxShadow: s > 0.02 ? `0 0 0 ${8 * s}px ${col}33` : '0 14px 40px rgba(20,24,33,0.08)',
    }}
  >
    <div style={{display: 'flex', alignItems: 'center', gap: 10, padding: '10px 18px', backgroundColor: '#EEEBE2'}}>
      {[C.bad, C.amber, C.good].map((k) => (
        <div key={k} style={{width: 16, height: 16, borderRadius: 8, backgroundColor: k}} />
      ))}
      <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: col, marginLeft: 10}}>{who}'s tab</div>
    </div>
    <div style={{padding: '14px 24px'}}>
      <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40}}>Goa packing list</div>
      <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 36, marginTop: 8}}>• towels</div>
      <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 36, marginTop: 4, minHeight: 44}}>
        • {typed}
        {caret && <span style={{display: 'inline-block', width: 4, height: 38, marginLeft: 3, backgroundColor: col, verticalAlign: 'middle'}} />}
      </div>
      {tag}
    </div>
  </div>
);

export const S05Collab: React.FC = () => {
  const c = cues(5);
  const frame = useCurrentFrame();
  const nT = Math.max(0, Math.min(WORD.length, Math.floor((frame - c.type - 30) / 9)));
  const nR = Math.max(0, Math.min(WORD.length, Math.floor((frame - c.send - 10) / 9)));
  const lockP = prog(frame, c.lock, 18);
  const tinyP = prog(frame, c.tiny, 18);
  const spin = (frame - c.slow) * 6;
  return (
    <S603 n={5} kicker="Why many leaders · 3 of 3" title="Collaborative editing">
      <Tab
        x={120}
        who="Riya"
        col={C.amber}
        typed={WORD.slice(0, nT)}
        caret={frame > c.type && frame % 30 < 18}
        p={prog(frame, 0, 18)}
        s={spot(frame, c.type, 0.15)}
        tag={
          <div style={{marginTop: 10, opacity: prog(frame, c.type + 60, 14)}}>
            <Chip color={C.good} bg={C.goodSoft} size={30}>
              applied locally · no wait
            </Chip>
          </div>
        }
      />
      <Tab x={690} who="Kabir" col={C.blue} typed={WORD.slice(0, nR)} caret={false} p={prog(frame, 10, 18)} s={spot(frame, c.send + 20, 0.1)} />
      <Tab x={1260} who="Asha" col={C.good} typed={WORD.slice(0, nR)} caret={false} p={prog(frame, 20, 18)} s={spot(frame, c.send + 30, 0.1)} />
      {frame >= c.send && (
        <>
          <LoopPacket x1={660} y1={440} x2={700} y2={440} from={c.send} period={36} color={C.amber} label="s" until={c.send + 100} />
          <LoopPacket x1={1230} y1={440} x2={1270} y2={440} from={c.send + 8} period={36} color={C.amber} label="s" until={c.send + 100} />
        </>
      )}
      <div style={{position: 'absolute', left: 120, top: 600, width: 1680, textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.muted, opacity: prog(frame, c.docs + 20, 18)}}>
        every open tab = a replica that accepts writes
      </div>
      {/* option 1: lock */}
      <div
        style={{
          position: 'absolute',
          left: 120,
          top: 660,
          width: 800,
          height: 320,
          boxSizing: 'border-box',
          padding: '20px 28px',
          borderRadius: 26,
          backgroundColor: C.card,
          border: `4px solid ${frame >= c.slow ? C.bad : C.line}`,
          opacity: lockP * (1 - 0.35 * prog(frame, c.tiny, 20)),
          transform: `translateY(${(1 - lockP) * 30}px)`,
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <svg width={48} height={56} viewBox="0 0 48 56">
            <path d="M12 24 V16 A12 12 0 0 1 36 16 V24" fill="none" stroke={C.ink} strokeWidth={6} />
            <rect x={4} y={24} width={40} height={30} rx={6} fill={C.amber} />
          </svg>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 46}}>Lock: one editor at a time</div>
        </div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginTop: 4}}>= single-leader with a lock</div>
        <div style={{display: 'flex', gap: 16, marginTop: 20}}>
          <Chip color="#fff" bg={C.amber} size={32}>
            Riya edits
          </Chip>
          {['Kabir', 'Asha'].map((w, i) => (
            <div key={w} style={{opacity: prog(frame, c.slow + i * 15, 14), display: 'flex', alignItems: 'center', gap: 10}}>
              <svg width={40} height={40} viewBox="0 0 40 40" style={{transform: `rotate(${spin + i * 90}deg)`}}>
                <circle cx={20} cy={20} r={15} fill="none" stroke={C.line} strokeWidth={6} />
                <path d="M20 5 A15 15 0 0 1 35 20" fill="none" stroke={C.bad} strokeWidth={6} strokeLinecap="round" />
              </svg>
              <Chip color={C.bad} bg={C.badSoft} size={32}>
                {w} waits
              </Chip>
            </div>
          ))}
        </div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.bad, marginTop: 22, opacity: prog(frame, c.slow + 40, 14)}}>no conflicts, but everyone else waits</div>
      </div>
      {/* option 2: tiny units, no locks */}
      <div
        style={{
          position: 'absolute',
          left: 960,
          top: 660,
          width: 840,
          height: 320,
          boxSizing: 'border-box',
          padding: '20px 28px',
          borderRadius: 26,
          backgroundColor: C.ink,
          color: '#fff',
          opacity: tinyP,
          transform: `translateY(${(1 - tinyP) * 30}px) scale(${1 + 0.02 * spot(frame, c.tiny, 0)})`,
        }}
      >
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 46}}>Unit of change = 1 keystroke</div>
        <div style={{position: 'relative', height: 70, marginTop: 14}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 32, height: 6, borderRadius: 3, backgroundColor: '#39405A'}} />
          {frame >= c.tiny &&
            ['s', 'u', 'n', 's', 'c'].map((k, i) => (
              <LoopPacket key={i} x1={20} y1={35} x2={760} y2={35} from={c.tiny + 10} period={100} offset={i * 0.2} color={C.amber} label={k} />
            ))}
        </div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: '#5FD39A', marginTop: 8, opacity: prog(frame, c.tiny + 150, 16)}}>no locks → multi-leader, just very fast</div>
        <div style={{marginTop: 16, opacity: prog(frame, c.conf, 16), transform: `scale(${1 + 0.05 * pulse(frame, c.conf, 60)})`, transformOrigin: 'left center'}}>
          <Chip color="#fff" bg={C.bad} size={32}>
            concurrent edits → conflicts (later in this part)
          </Chip>
        </div>
      </div>
    </S603>
  );
};
