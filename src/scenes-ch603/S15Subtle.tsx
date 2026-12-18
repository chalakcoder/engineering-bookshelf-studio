import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, prog, spot} from '../common';
import {Check, Chip, S603, cues, lit, pulse} from './kit';

const Table: React.FC<{x: number; title: string; col: string; rows: {t: string; p: number; s?: number; mine?: boolean}[]; p: number}> = ({x, title, col, rows, p}) => (
  <div style={{position: 'absolute', left: x, top: 290, width: 800, height: 330, boxSizing: 'border-box', padding: '16px 26px', borderRadius: 26, backgroundColor: C.card, border: `4px solid ${col}`, opacity: p, transform: `translateY(${(1 - p) * 30}px)`}}>
    <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: col}}>{title}</div>
    <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginTop: 4}}>bookings · room · slot · who</div>
    <div style={{display: 'flex', flexDirection: 'column', gap: 12, marginTop: 14}}>
      {rows.map((r) => (
        <div
          key={r.t}
          style={{
            fontFamily: MONO,
            fontWeight: 600,
            fontSize: 34,
            padding: '10px 18px',
            borderRadius: 14,
            backgroundColor: r.mine ? `${col}22` : '#F1EEE6',
            borderLeft: `10px solid ${r.mine ? col : C.line}`,
            opacity: r.p,
            transform: `translateX(${(1 - r.p) * 30}px) scale(${1 + 0.03 * (r.s ?? 0)})`,
          }}
        >
          {r.t}
        </div>
      ))}
    </div>
  </div>
);

export const S15Subtle: React.FC = () => {
  const c = cues(15);
  const frame = useCurrentFrame();
  const dbl = prog(frame, c.double, 18);
  const sh = Math.sin(frame / 3) * 3 * pulse(frame, c.double + 20, 60);
  const hx = (h: number) => 420 + (h - 9) * 420; // 9:00 → 12:00 on the calendar strip
  return (
    <S603 n={15} kicker="Write conflicts · 5 of 5" title="Conflicts you can't see">
      <Table
        x={120}
        title="Leader A · Mumbai"
        col={C.amber}
        p={prog(frame, 0, 18)}
        rows={[
          {t: 'Room B · 9–10 · Asha', p: prog(frame, 10, 16)},
          {t: 'Room A · 10–11 · Riya', p: prog(frame, c.room, 16), s: spot(frame, c.room, 0.1), mine: true},
        ]}
      />
      <Table
        x={1000}
        title="Leader B · Frankfurt"
        col={C.blue}
        p={prog(frame, 8, 18)}
        rows={[
          {t: 'Room B · 9–10 · Asha', p: prog(frame, 18, 16)},
          {t: 'Room A · 10–11 · Kabir', p: prog(frame, c.room2, 16), s: spot(frame, c.room2, 0.1), mine: true},
        ]}
      />
      <Check x={850} y={540} size={64} p={prog(frame, c.room + 50, 12)} />
      <Check x={1730} y={540} size={64} p={prog(frame, c.room2 + 50, 12)} />
      <div style={{position: 'absolute', left: 120, top: 640, width: 1680, textAlign: 'center', ...lit(frame, c.diff, c.double, C.blue).style}}>
        <Chip color={C.ink} bg={C.blueSoft} size={34}>
          two different rows · no field written twice · each looks valid
        </Chip>
      </div>
      {/* the merged calendar */}
      <div style={{position: 'absolute', left: 120, top: 720, width: 1680, height: 260, boxSizing: 'border-box', padding: '16px 26px', borderRadius: 26, backgroundColor: C.card, border: `4px solid ${dbl > 0.5 ? C.bad : C.line}`, opacity: prog(frame, c.diff, 18), transform: `translateY(${(1 - prog(frame, c.diff, 18)) * 30}px)`}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44}}>{frame < c.double ? 'Room A, once the leaders sync…' : 'After sync: Room A'}</div>
        {[9, 10, 11, 12].map((h) => (
          <div key={h} style={{position: 'absolute', left: hx(h) - 120 - 40, top: 84, width: 80, textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>
            {h}:00
          </div>
        ))}
        <div style={{position: 'absolute', left: hx(9) - 120, top: 128, width: hx(12) - hx(9), height: 6, backgroundColor: C.line}} />
        {[
          {who: 'Riya', col: C.amber, dy: 0},
          {who: 'Kabir', col: C.blue, dy: 54},
        ].map((b, i) => (
          <div
            key={b.who}
            style={{
              position: 'absolute',
              left: hx(10) - 120,
              top: 142 + b.dy,
              width: hx(11) - hx(10),
              height: 48,
              boxSizing: 'border-box',
              borderRadius: 12,
              backgroundColor: b.col,
              color: '#fff',
              fontFamily: MONO,
              fontWeight: 600,
              fontSize: 30,
              paddingLeft: 16,
              lineHeight: '48px',
              transform: `translateX(${i === 0 ? sh : -sh}px)`,
              opacity: prog(frame, c.double + 10 + i * 20, 14),
            }}
          >
            {b.who} · 10–11
          </div>
        ))}
        <div style={{position: 'absolute', left: hx(11) - 60, top: 150, opacity: prog(frame, c.double + 60, 14), transform: `scale(${1 + 0.08 * pulse(frame, c.double + 60, 50)})`, transformOrigin: 'left center'}}>
          <Chip color="#fff" bg={C.bad} size={36}>
            double-booked!
          </Chip>
        </div>
        <div style={{position: 'absolute', right: 26, top: 16, ...lit(frame, c.later, undefined, C.ink).style}}>
          <Chip color="#fff" bg={C.ink} size={30}>
            needs constraints + coordination · Ch. 8
          </Chip>
        </div>
      </div>
    </S603>
  );
};
