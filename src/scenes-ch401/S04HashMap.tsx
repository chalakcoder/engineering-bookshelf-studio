import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Chip, Fact, MONO, Packet, Panel, Rec, S401, Zone, cues, drift, prog, spot} from './kit';

const BPX = 22; // px per byte in the strip

export const S04HashMap: React.FC = () => {
  const c = cues(4);
  const frame = useCurrentFrame();
  const recs = [
    {off: 0, k: '1042', v: 'placed', at: c.w1, len: 12},
    {off: 12, k: '1017', v: 'placed', at: c.w2, len: 12},
    {off: 24, k: '1042', v: 'cooking', at: c.w3, len: 13},
  ];
  const updated = frame >= c.w3 + 10;
  const readS = spot(frame, c.read + 30, 0.25);
  const readDone = frame >= c.read + 70;
  return (
    <S401 n={4} kicker="Hash index · Bitcask" title="A hash map of byte offsets">
      <Zone x={120} y={300} w={600} h={470} label="RAM" color={C.good} p={prog(frame, 0, 18)} />
      <Zone x={790} y={300} w={1010} h={470} label="DISK" color={C.blue} p={prog(frame, 0, 18)} />
      <Panel x={150} y={340} w={540} h={400} label="Hash map" sub="key → offset" color={C.good} p={prog(frame, 6, 18)} s={spot(frame, c.map, 0.1)} gap={14}>
        <div style={{opacity: prog(frame, c.w1, 14)}}>
          <Rec
            k="1042"
            color={C.amber}
            size={40}
            s={Math.max(spot(frame, c.w1, 0), spot(frame, c.w3 + 10, 0), readS)}
            hl={readDone ? C.goodSoft : undefined}
          />
        </div>
        <div style={{opacity: prog(frame, c.w2, 14)}}>
          <Rec k="1017" color={C.blue} size={40} s={spot(frame, c.w2, 0)} />
        </div>
        <div style={{marginTop: 'auto', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, opacity: prog(frame, 20, 16)}}>
          one entry per key, newest wins
        </div>
      </Panel>
      {/* offsets drawn over the map rows */}
      <div style={{position: 'absolute', left: 400, top: 428, fontFamily: MONO, fontWeight: 600, fontSize: 40, display: 'flex', flexDirection: 'column', gap: 32}}>
        <div style={{opacity: prog(frame, c.w1, 14), display: 'flex', gap: 18, alignItems: 'center'}}>
          <span>→</span>
          <span style={{color: updated ? C.muted : C.ink, textDecoration: updated ? 'line-through' : undefined, fontSize: updated ? 32 : 40}}>0</span>
          {updated && <span style={{color: C.good, transform: `scale(${1 + 0.2 * spot(frame, c.w3 + 10, 0)})`}}>24</span>}
        </div>
        <div style={{opacity: prog(frame, c.w2, 14), display: 'flex', gap: 18}}>
          <span>→</span>
          <span>12</span>
        </div>
      </div>
      <Panel x={820} y={340} w={950} h={400} label="orders.db" sub="byte offset · record" color={C.blue} p={prog(frame, 10, 18)} gap={10}>
        {recs.map((r) => (
          <Rec key={r.off} off={r.off} k={r.k} v={r.v} color={r.k === '1042' ? C.amber : C.blue} p={prog(frame, r.at, 14)} s={Math.max(spot(frame, r.at, 0), r.off === 24 ? spot(frame, c.read + 50, 0.2) : 0)} hl={r.off === 24 && readDone ? C.goodSoft : undefined} />
        ))}
        {/* byte strip */}
        <div style={{position: 'relative', marginTop: 16, marginLeft: 20, height: 90}}>
          <div style={{display: 'flex'}}>
            {recs.map((r) => (
              <div
                key={r.off}
                style={{
                  width: r.len * BPX,
                  height: 46,
                  boxSizing: 'border-box',
                  border: `3px solid ${r.k === '1042' ? C.amber : C.blue}`,
                  backgroundColor: r.k === '1042' ? C.amberSoft : C.blueSoft,
                  opacity: prog(frame, r.at, 14),
                  fontFamily: MONO,
                  fontWeight: 600,
                  fontSize: 30,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {r.len} B
              </div>
            ))}
          </div>
          {[0, 12, 24, 37].map((o, i) => (
            <div key={o} style={{position: 'absolute', left: o * BPX - 20, top: 50, width: 40, textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: o === 24 && readDone ? C.good : C.muted, opacity: prog(frame, i === 0 ? c.w1 : recs[i - 1].at, 14)}}>
              {o}
            </div>
          ))}
        </div>
      </Panel>
      {/* the read */}
      <div style={{position: 'absolute', left: 160, top: 860, opacity: prog(frame, c.read, 14) * (1 - prog(frame, c.bitcask - 10, 12)), transform: `translateY(${drift(frame, 2, 3)}px)`}}>
        <Chip color="#fff" bg={C.good} size={34}>
          get 1042 → map says 24 → 1 seek
        </Chip>
      </div>
      <Packet x1={560} y1={455} x2={1200} y2={565} at={c.read + 30} len={36} color={C.good} label="seek 24" />
      {/* bottom */}
      <Fact x={120} y={810} w={820} h={160} at={c.bitcask} next={c.fit} color={C.amber} title="Bitcask" line="Riak's default storage engine" seed={1} />
      <Fact x={980} y={810} w={820} h={160} at={c.fit} color={C.good} title="All keys must fit in RAM" line="great for few keys, many updates" size={42} seed={2} />
    </S401>
  );
};
