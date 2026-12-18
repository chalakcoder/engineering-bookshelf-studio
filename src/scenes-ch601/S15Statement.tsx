import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Chip, Layer, LoopPacket, S601, Slot, Wire, cues, lit} from './kit';

export const S15Statement: React.FC = () => {
  const c = cues(15);
  const frame = useCurrentFrame();
  const fixed = frame >= c.fix + 20;
  const eSql = lit(frame, c.stmt, undefined, C.blue);
  const nowS = spot(frame, c.now, 0.3);
  const eAuto = lit(frame, c.autoinc, c.trig, C.bad);
  const reps = [
    {t: 'Leader', v: '10:04:11.203', col: C.amber},
    {t: 'Follower 1', v: '10:04:11.950', col: C.blue},
    {t: 'Follower 2', v: '10:04:12.410', col: C.blue},
  ];
  return (
    <S601 n={15} kicker="Replication logs · 1 of 3" title="Statement-based: ship the SQL">
      {/* the statement */}
      <div style={{position: 'absolute', left: 120, top: 300, width: 1120, boxSizing: 'border-box', padding: '20px 28px', borderRadius: 22, backgroundColor: C.ink, ...eSql.style}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 33, color: '#E6E8F0', whiteSpace: 'nowrap'}}>
          UPDATE orders SET placed_at ={' '}
          <span style={{color: fixed ? '#5FD39A' : '#FFB938', backgroundColor: nowS > 0.05 && !fixed ? 'rgba(255,185,56,0.2)' : undefined, borderRadius: 8, padding: '0 6px'}}>{fixed ? "'10:04:11.203'" : 'NOW()'}</span>
          <br />
          WHERE id = 1043;
        </div>
      </div>
      <div style={{position: 'absolute', left: 560, top: 362, opacity: prog(frame, c.fix + 20, 14)}}>
        <Chip color="#fff" bg={C.good} size={30}>
          leader pins the value
        </Chip>
      </div>
      <Layer>
        {[290, 670, 1050].map((x, i) => (
          <Wire key={x} x1={600} y1={420} x2={x} y2={466} p={prog(frame, c.stmt + 60 + i * 10, 16)} color={C.blue} dots={0} width={5} />
        ))}
      </Layer>
      {reps.map((r, i) => {
        const at = c.now + 40 + i * 25;
        const bad = !fixed && i > 0;
        return (
          <div
            key={r.t}
            style={{
              position: 'absolute',
              left: 120 + i * 380,
              top: 470,
              width: 350,
              boxSizing: 'border-box',
              padding: '14px 20px',
              borderRadius: 20,
              backgroundColor: C.card,
              border: `4px solid ${frame >= at && bad ? C.bad : frame >= at ? C.good : C.line}`,
              borderLeft: `12px solid ${r.col}`,
              opacity: prog(frame, c.stmt + 60 + i * 10, 16),
              transform: `translateY(${drift(frame, i, 3)}px)`,
            }}
          >
            <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 38}}>{r.t}</div>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: fixed ? C.good : bad ? C.bad : C.ink, opacity: prog(frame, at, 12), transform: `scale(${1 + 0.06 * spot(frame, at, 0)})`, transformOrigin: 'left center'}}>
              {fixed ? '10:04:11.203' : r.v}
            </div>
          </div>
        );
      })}
      <LoopPacket x1={600} y1={420} x2={670} y2={466} from={c.stmt + 80} period={90} color={C.blue} label="SQL" />
      <div style={{position: 'absolute', left: 120, top: 640, ...lit(frame, c.now + 110, c.autoinc, C.bad).style, opacity: prog(frame, c.now + 110, 14) * (1 - prog(frame, c.fix + 20, 14))}}>
        <Chip color={C.bad} bg={C.badSoft} size={34}>
          same SQL → different data
        </Chip>
      </div>
      <div style={{position: 'absolute', left: 120, top: 640, opacity: prog(frame, c.fix + 30, 14)}}>
        <Chip color={C.good} bg={C.goodSoft} size={34}>
          fixed… until the next edge case
        </Chip>
      </div>
      {/* order-dependent statements */}
      <div style={{position: 'absolute', left: 1280, top: 300, width: 520, boxSizing: 'border-box', padding: '18px 24px', borderRadius: 24, backgroundColor: C.card, border: `4px solid ${C.bad}`, ...eAuto.style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, lineHeight: 1.1}}>Two concurrent INSERTs</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginTop: 12}}>leader runs A, then B</div>
        <div style={{display: 'flex', gap: 10, marginTop: 6}}>
          <Slot t="A→1044" w={200} color={C.amber} p={prog(frame, c.autoinc + 40, 12)} />
          <Slot t="B→1045" w={200} color={C.amber} p={prog(frame, c.autoinc + 60, 12)} />
        </div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginTop: 14}}>follower runs B, then A</div>
        <div style={{display: 'flex', gap: 10, marginTop: 6}}>
          <Slot t="B→1044" w={200} color={C.bad} p={prog(frame, c.autoinc + 110, 12)} s={spot(frame, c.autoinc + 110, 0)} />
          <Slot t="A→1045" w={200} color={C.bad} p={prog(frame, c.autoinc + 130, 12)} />
        </div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 34, color: C.bad, marginTop: 14, opacity: prog(frame, c.autoinc + 200, 14)}}>⇒ replay one at a time</div>
      </div>
      {/* other hazards */}
      <div style={{position: 'absolute', left: 120, top: 730, display: 'flex', gap: 14, flexWrap: 'wrap', width: 1120, ...lit(frame, c.trig, c.fix, C.amber).style}}>
        {['triggers', 'stored procedures', 'side effects'].map((t) => (
          <Chip key={t} color={C.ink} bg={C.amberSoft} size={32}>
            {t} may diverge
          </Chip>
        ))}
      </div>
      {/* who */}
      <div style={{position: 'absolute', left: 120, top: 890, display: 'flex', gap: 16}}>
        {['older MySQL: statement-based', 'today: row-based by default'].map((t, i) => (
          <div key={t} style={{opacity: prog(frame, c.who + i * 40, 14), transform: `translateY(${drift(frame, i + 3, 2)}px)`}}>
            <Chip color="#fff" bg={i === 0 ? C.muted : C.blue} size={32}>
              {t}
            </Chip>
          </div>
        ))}
      </div>
    </S601>
  );
};
