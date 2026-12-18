import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Box, Layer, Packet, S604, Verdict, Wire, cues, lit} from './kit';

const A = {t: 'Asha: qty = 4', col: C.blue};
const R = {t: 'Ravi: qty = 2', col: C.amber};

export const S12Concurrent: React.FC = () => {
  const c = cues(12);
  const frame = useCurrentFrame();
  const o = c.order;
  const arrivals = [
    {y: 290, name: 'R1', seq: [A, R], at: [o + 40, o + 110]},
    {y: 630, name: 'R2', seq: [R, A], at: [o + 50, o + 120]},
  ];
  const div = prog(frame, c.diverge, 18);
  const dropP = prog(frame, c.drop, 16);
  return (
    <S604 n={12} kicker="Where quorums break · 5" title="Concurrent writes">
      <Layer>
        <Wire x1={420} y1={375} x2={636} y2={400} p={prog(frame, 20, 16)} color={C.blue} dots={0} />
        <Wire x1={420} y1={395} x2={636} y2={700} p={prog(frame, 20, 16)} color={C.blue} dots={0} />
        <Wire x1={420} y1={695} x2={636} y2={440} p={prog(frame, 30, 16)} color={C.amber} dots={0} />
        <Wire x1={420} y1={715} x2={636} y2={740} p={prog(frame, 30, 16)} color={C.amber} dots={0} />
      </Layer>
      <Box x={120} y={300} w={300} h={150} title="Asha" sub="same key, 4" color={C.blue} titleSize={50} p={prog(frame, 0, 18)} s={spot(frame, 20, 0.1)} bob={drift(frame, 0, 3)} />
      <Box x={120} y={620} w={300} h={150} title="Ravi" sub="same key, 2" color={C.amber} titleSize={50} p={prog(frame, 8, 18)} s={spot(frame, 40, 0.1)} bob={drift(frame, 1, 3)} />
      <Packet x1={430} y1={380} x2={630} y2={405} at={o + 10} len={30} color={C.blue} label="4" />
      <Packet x1={430} y1={700} x2={630} y2={735} at={o + 20} len={30} color={C.amber} label="2" />
      <Packet x1={430} y1={700} x2={630} y2={445} at={o + 80} len={30} color={C.amber} label="2" />
      <Packet x1={430} y1={400} x2={630} y2={705} at={o + 90} len={30} color={C.blue} label="4" />
      {arrivals.map((rep, i) => {
        const last = rep.seq[1];
        return (
          <div
            key={rep.name}
            style={{
              position: 'absolute',
              left: 640,
              top: rep.y,
              width: 540,
              height: 250,
              boxSizing: 'border-box',
              padding: '14px 24px',
              borderRadius: 24,
              backgroundColor: C.card,
              border: `4px solid ${div > 0.5 ? C.bad : C.line}`,
              borderLeft: `12px solid ${C.ink}`,
              opacity: prog(frame, 10 + i * 8, 18),
              transform: `translateY(${drift(frame, i + 3, 3)}px)`,
            }}
          >
            <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 48}}>{rep.name}</div>
            {rep.seq.map((s, k) => (
              <div key={k} style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 8, opacity: prog(frame, rep.at[k], 14)}}>
                <span style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>{k + 1}.</span>
                <span style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: '#fff', backgroundColor: s.col, borderRadius: 10, padding: '2px 12px', opacity: k === 0 && div > 0.5 ? 0.45 : 1}}>{s.t}</span>
              </div>
            ))}
            <div style={{position: 'absolute', right: 22, top: 18, fontFamily: MONO, fontWeight: 600, fontSize: 32, color: last.col, opacity: div, transform: `scale(${1 + 0.1 * spot(frame, c.diverge, 0)})`}}>keeps {last === A ? '4' : '2'}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 860, top: 552, fontFamily: HEAD, fontWeight: 700, fontSize: 72, color: C.bad, opacity: div, lineHeight: 1}}>≠</div>
      <div style={{position: 'absolute', left: 950, top: 568, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.bad, opacity: prog(frame, c.diverge + 30, 16)}}>forever</div>
      {/* LWW */}
      <div style={{position: 'absolute', left: 1240, top: 290, width: 560, height: 580, boxSizing: 'border-box', padding: '20px 26px', borderRadius: 26, backgroundColor: C.ink, color: '#fff', ...lit(frame, c.lww, undefined, C.amber).style}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#FFB938', letterSpacing: 1}}>LAST WRITE WINS</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#C8CCD8', marginTop: 16}}>timestamps</div>
        {[
          {t: 'Asha 10:00:00.250', loser: true},
          {t: 'Ravi 10:00:00.251', loser: false},
        ].map((r, k) => (
          <div key={r.t} style={{fontFamily: MONO, fontWeight: 600, fontSize: 34, marginTop: 10, color: r.loser && dropP > 0.5 ? '#FF8A80' : '#fff', textDecoration: r.loser && dropP > 0.5 ? 'line-through' : undefined, opacity: prog(frame, c.lww + 30 + k * 25, 14)}}>
            {r.t} {!r.loser && frame > c.lww + 110 ? '✓' : ''}
          </div>
        ))}
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: '#5FD39A', marginTop: 16, opacity: prog(frame, c.lww + 110, 16)}}>every replica: 2</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#C8CCD8', marginTop: 10, opacity: prog(frame, c.lww + 150, 16)}}>Cassandra · ScyllaDB</div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 36, color: '#FF8A80', marginTop: 22, opacity: dropP}}>Asha's 4: silently dropped</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#FFB938', marginTop: 12, lineHeight: 1.3, opacity: prog(frame, c.drop + 120, 16)}}>
          clock skew → even non-concurrent writes lost
        </div>
      </div>
      <Verdict x={1240} y={900} p={prog(frame, c.need, 16)} color={C.blue} size={38} s={spot(frame, c.need, 0.1)}>
        First: concurrent or not?
      </Verdict>
    </S604>
  );
};
