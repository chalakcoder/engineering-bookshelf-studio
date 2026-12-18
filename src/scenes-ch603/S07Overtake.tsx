import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Box, Msg, Op, S603, cues, lit, pulse} from './kit';

const X = [330, 900, 1470];

export const S07Overtake: React.FC = () => {
  const c = cues(7);
  const frame = useCurrentFrame();
  const ev = (x: number, y: number, at: number, color: string, txt: React.ReactNode, s = 0) => {
    const p = prog(frame, at, 16);
    return (
      <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%, ${(1 - p) * 20}px) scale(${1 + 0.06 * s})`, opacity: p}}>
        <Op color={color} size={34}>
          {txt}
        </Op>
      </div>
    );
  };
  const lateAt = c.race + 120;
  const missS = Math.max(spot(frame, c.miss, 0.2), pulse(frame, c.miss + 40, 50) * 0.5);
  return (
    <S603 n={7} kicker="Topologies · the catch" title="When messages overtake">
      {['Leader 1', 'Leader 2', 'Leader 3'].map((t, i) => (
        <React.Fragment key={t}>
          <div style={{position: 'absolute', left: X[i] - 3, top: 395, width: 6, height: 440, backgroundColor: C.line, opacity: prog(frame, i * 8, 18)}} />
          <Box x={X[i] - 170} y={285} w={340} h={110} title={t} titleSize={46} color={i === 2 ? C.bad : C.blue} center p={prog(frame, i * 8, 18)} s={i === 2 ? spot(frame, c.race, 0.2) : 0} bob={drift(frame, i, 2)} />
        </React.Fragment>
      ))}
      <div style={{position: 'absolute', left: 130, top: 720, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, opacity: prog(frame, 30, 16)}}>
        time ↓
      </div>
      {/* L1 inserts, L2 gets it and updates */}
      {ev(X[0], 420, c.ins, C.amber, 'INSERT row 7 · Riya', spot(frame, c.ins, 0.1))}
      <Msg x1={X[0]} y1={480} x2={X[1]} y2={510} at={c.ins + 60} len={30} color={C.amber} />
      <div style={{position: 'absolute', left: 640, top: 452, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.amber, opacity: prog(frame, c.ins + 70, 14)}}>insert</div>
      {ev(X[1], 525, c.upd, C.blue, 'UPDATE row 7 → ₹500 · Kabir', spot(frame, c.upd, 0.1))}
      {/* the race to L3: update takes the fast path, insert the slow one */}
      <Msg x1={X[1]} y1={590} x2={X[2]} y2={630} at={c.race} len={36} color={C.blue} />
      <div style={{position: 'absolute', left: 1225, top: 548, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.blue, opacity: prog(frame, c.race + 10, 14)}}>update · fast</div>
      <Msg x1={X[0]} y1={560} x2={X[2]} y2={800} at={c.race} len={130} color={C.amber} dash />
      <div style={{position: 'absolute', left: 400, top: 606, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.amber, opacity: prog(frame, c.race + 30, 14), transform: 'rotate(12deg)', transformOrigin: 'left center'}}>insert · slow path</div>
      {ev(X[2], 640, c.miss, C.bad, 'UPDATE row 7 → no such row!', missS)}
      {ev(X[2], 815, Math.max(lateAt, c.miss + 30), C.muted, 'INSERT row 7 (too late)')}
      {/* fixes */}
      <div style={{position: 'absolute', left: 120, top: 888, width: 820, height: 104, boxSizing: 'border-box', padding: '8px 24px', borderRadius: 22, backgroundColor: C.badSoft, border: `4px solid ${C.bad}`, ...lit(frame, c.clock, c.vv, C.bad).style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: C.bad}}>✗ Timestamps on writes?</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.ink}}>clocks aren't in sync enough to order</div>
      </div>
      <div style={{position: 'absolute', left: 980, top: 888, width: 820, height: 104, boxSizing: 'border-box', padding: '8px 24px', borderRadius: 22, backgroundColor: C.goodSoft, border: `4px solid ${C.good}`, ...lit(frame, c.vv, undefined, C.good).style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: C.good}}>✓ Version vectors</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.ink}}>track what each write depends on · Part 4</div>
      </div>
    </S603>
  );
};
