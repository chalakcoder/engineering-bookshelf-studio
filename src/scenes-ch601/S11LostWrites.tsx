import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Chip, Notif, Phone, S601, Slot, cues, lit} from './kit';

const X0 = 452;
const SW = 190;
const STEP = 202;
const colX = (i: number) => X0 + i * STEP;

export const S11LostWrites: React.FC = () => {
  const c = cues(11);
  const frame = useCurrentFrame();
  const drop = prog(frame, c.discard + 20, 40);
  const broken = frame >= c.broken;
  const eClash = lit(frame, c.clash, c.discard, C.bad);
  const label = (t: string, sub: string, col: string, y: number, p: number) => (
    <div style={{position: 'absolute', left: 120, top: y, width: 310, opacity: p}}>
      <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: col, lineHeight: 1.1}}>{t}</div>
      <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>{sub}</div>
    </div>
  );
  const newRows = [
    {id: 1043, dish: 'pizza', at: c.newl + 120},
    {id: 1044, dish: 'momos', at: c.newl + 165},
  ];
  const oldRows = [
    {id: 1043, dish: 'dosa'},
    {id: 1044, dish: 'biryani'},
    {id: 1045, dish: 'thali'},
  ];
  return (
    <S601 n={11} kicker="What goes wrong · 1" title="Lost writes, and a leader returns">
      {label('New leader', 'was Follower 1', C.good, 310, prog(frame, c.newl, 16))}
      <div style={{position: 'absolute', left: X0, top: 305, display: 'flex', gap: STEP - SW}}>
        <Slot t="#1041" w={SW} color={C.blue} p={prog(frame, c.newl, 14)} sub="shared" />
        <Slot t="#1042" w={SW} color={C.blue} p={prog(frame, c.newl + 6, 14)} sub="shared" />
        {newRows.map((r) => (
          <Slot key={r.id} t={`#${r.id}`} w={SW} color={C.good} p={prog(frame, r.at, 14)} s={Math.max(spot(frame, r.at, 0), eClash.s)} sub={r.dish} />
        ))}
      </div>
      {label('Old leader', 'back online', C.amber, 520, prog(frame, c.ret, 16))}
      <div style={{position: 'absolute', left: X0, top: 515, display: 'flex', gap: STEP - SW}}>
        <Slot t="#1041" w={SW} color={C.blue} p={prog(frame, c.ret, 14)} sub="shared" />
        <Slot t="#1042" w={SW} color={C.blue} p={prog(frame, c.ret + 6, 14)} sub="shared" />
        {oldRows.map((r, i) => (
          <div key={r.id} style={{transform: `translate(${drop * (i * 10)}px, ${drop * 270}px) rotate(${drop * (i - 1) * 4}deg)`, opacity: 1 - drop * 0.25}}>
            <Slot t={`#${r.id}`} w={SW} color={frame >= c.discard + 40 ? C.bad : C.amber} p={prog(frame, c.ret + 40 + i * 25, 14)} s={eClash.s} sub={r.dish} strike={frame >= c.discard + 60} />
          </div>
        ))}
      </div>
      {/* the old leader re-syncs from the new leader */}
      <div style={{position: 'absolute', left: colX(2), top: 515, display: 'flex', gap: STEP - SW}}>
        {newRows.map((r, i) => (
          <Slot key={r.id} t={`#${r.id}`} w={SW} color={C.good} p={prog(frame, c.discard + 90 + i * 20, 14)} sub={r.dish} />
        ))}
      </div>
      <div style={{position: 'absolute', left: colX(2), top: 618, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.good, opacity: prog(frame, c.discard + 140, 14)}}>↑ copied from new leader</div>
      {/* clash markers between rows */}
      {[2, 3].map((i) => (
        <div key={i} style={{position: 'absolute', left: colX(i) + SW / 2 - 4, top: 420, width: 8, height: 90, backgroundColor: C.bad, borderRadius: 4, opacity: eClash.p * (1 - drop)}} />
      ))}
      <div style={{position: 'absolute', left: colX(2) - 10, top: 438, ...eClash.style, opacity: eClash.p * (1 - drop)}}>
        <Chip color="#fff" bg={C.bad} size={32}>
          same position, two histories
        </Chip>
      </div>
      {/* the bin */}
      <div style={{position: 'absolute', left: colX(2) - 20, top: 760, width: 3 * STEP + 30, height: 200, boxSizing: 'border-box', borderRadius: 24, border: `5px dashed ${C.bad}`, backgroundColor: 'rgba(251,227,225,0.6)', ...lit(frame, c.discard, undefined, C.bad).style}}>
        <div style={{position: 'absolute', left: 20, bottom: 12, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.bad}}>discarded · pg_rewind</div>
      </div>
      {/* customers */}
      <Phone x={1480} y={300} w={320} h={430} title="customers" style={{opacity: prog(frame, c.ret + 40, 18)}}>
        {oldRows.map((r, i) => (
          <Notif key={r.id} p={prog(frame, c.ret + 50 + i * 25, 14)} color={broken ? C.bad : C.good} bg={broken ? C.badSoft : C.goodSoft} s={spot(frame, c.broken + i * 8, 0)}>
            {r.dish}: {broken ? 'gone' : 'confirmed'}
          </Notif>
        ))}
      </Phone>
      <div style={{position: 'absolute', left: 120, top: 790, width: 560, ...lit(frame, c.broken, undefined, C.bad).style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 50, lineHeight: 1.1, color: '#fff', backgroundColor: C.bad, borderRadius: 22, padding: '18px 28px', transform: `translateY(${drift(frame, 0, 3)}px)`}}>
          Confirmed orders, silently gone
        </div>
      </div>
    </S601>
  );
};
