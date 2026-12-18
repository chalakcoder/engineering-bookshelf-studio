import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Chip, MONO, Packet, Panel, Rec, S401, Zone, cues, drift, prog, spot} from './kit';

const W = [
  {k: '1042', v: 'delivered'},
  {k: '1017', v: 'picked'},
  {k: '1060', v: 'placed'},
  {k: '1033', v: 'picked'},
];

export const S11WritePath: React.FC = () => {
  const c = cues(11);
  const frame = useCurrentFrame();
  const arrive = (i: number) => c.mem + 30 + i * 50;
  const flushed = prog(frame, c.flush + 50, 30);
  const discard = prog(frame, c.discard + 10, 24);
  const ROW = 58;
  return (
    <S401 n={11} kicker="LSM-tree" title="The LSM write path">
      {/* incoming writes, any order */}
      <Panel x={120} y={300} w={300} h={660} label="Writes" color={C.ink} p={prog(frame, 0, 16)} s={spot(frame, c.problem, 0.1)} gap={22}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.bad}}>any key order</div>
        {W.map((w, i) => (
          <div key={w.k} style={{opacity: prog(frame, 10 + i * 12, 12) * (frame >= arrive(i) + 10 ? 0.45 : 1), transform: `translateY(${drift(frame, i, 2)}px)`}}>
            <Rec k={w.k} v={w.v.slice(0, 4) + '…'} color={C.ink} size={30} s={spot(frame, arrive(i), 0)} />
          </div>
        ))}
        <div style={{marginTop: 'auto', opacity: prog(frame, c.newmem + 20, 14)}}>
          <Rec k="1070" v="plac…" color={C.amber} size={30} s={spot(frame, c.newmem + 20, 0)} />
        </div>
      </Panel>
      <Zone x={460} y={300} w={1340} h={300} label="RAM" color={C.good} p={prog(frame, 0, 16)} />
      <Zone x={460} y={650} w={1340} h={320} label="DISK" color={C.blue} p={prog(frame, 0, 16)} />
      {/* memtable */}
      <Panel x={490} y={320} w={680} h={260} label="Memtable" sub={frame >= c.flush ? 'flushing…' : 'sorted tree'} color={C.good} p={prog(frame, c.mem, 18)} s={Math.max(spot(frame, c.mem, 0.1), spot(frame, c.flush, 0.1))} gap={0}>
        <div style={{position: 'relative', flex: 1}}>
          {W.map((w, i) => {
            // sorted position among keys already inserted; two columns of two rows
            const idx = W.reduce((acc, o, j) => (o.k < w.k && frame >= arrive(j) ? acc + 1 : acc), 0);
            const col = idx >= 2 ? 1 : 0;
            const row = idx % 2;
            return (
              <div key={w.k} style={{position: 'absolute', left: col * 320, top: 12 + row * ROW, width: 300, opacity: prog(frame, arrive(i), 14) * (1 - flushed)}}>
                <Rec k={w.k} v={w.v} color={C.good} size={30} s={spot(frame, arrive(i), 0)} />
              </div>
            );
          })}
          <div style={{position: 'absolute', left: 0, bottom: 0, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, opacity: prog(frame, c.mem + 40, 14)}}>
            red-black tree / skip list
          </div>
        </div>
      </Panel>
      {/* new memtable */}
      <Panel x={1210} y={320} w={560} h={260} label="New memtable" color={C.amber} p={frame < c.newmem ? 0.35 : prog(frame, c.newmem, 16)} dashed={frame < c.newmem} s={spot(frame, c.newmem, 0.1)} gap={10}>
        <div style={{opacity: prog(frame, c.newmem + 30, 14)}}>
          <Rec k="1070" v="placed" color={C.amber} size={30} s={spot(frame, c.newmem + 30, 0)} />
        </div>
        <div style={{opacity: prog(frame, c.newmem + 80, 14)}}>
          <Rec k="1012" v="placed" color={C.amber} size={30} s={spot(frame, c.newmem + 80, 0)} />
        </div>
      </Panel>
      {/* WAL */}
      <Panel x={490} y={680} w={720} h={270} label="Write-ahead log" sub={frame >= c.discard + 10 ? 'discarded' : 'unsorted, append'} color={C.bad} p={frame < c.wal ? 0.35 : prog(frame, c.wal, 16) * (1 - 0.5 * discard)} dashed={frame < c.wal} s={spot(frame, c.wal, 0.1)} gap={10}>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 10}}>
          {W.map((w, i) => (
            <div key={w.k} style={{width: 320}}>
              <Rec k={w.k} v={w.v} color={C.bad} size={30} p={prog(frame, c.wal + 20 + i * 18, 12)} strike={discard} />
            </div>
          ))}
        </div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.bad, opacity: prog(frame, c.wal + 100, 14) * (1 - discard)}}>replayed only after a crash</div>
      </Panel>
      {/* SSTables */}
      <div style={{position: 'absolute', left: 1250, top: 672, width: 520, display: 'flex', flexDirection: 'column', gap: 10}}>
        {[
          {t: 'SSTable 3 · 1017…1060', at: c.flush + 60, col: C.good, isNew: true},
          {t: 'SSTable 2', at: 0, col: C.blue},
          {t: 'SSTable 1', at: 0, col: C.blue},
        ].map((s, i) => {
          const p = s.isNew ? prog(frame, s.at, 18) : prog(frame, 10 + i * 8, 16);
          const sp = s.isNew ? spot(frame, s.at, 0.2) : 0;
          return (
            <div
              key={s.t}
              style={{
                height: 74,
                boxSizing: 'border-box',
                borderRadius: 14,
                border: s.isNew && p === 0 ? `3px dashed ${C.muted}` : `4px solid ${s.col}`,
                backgroundColor: s.isNew && p === 0 ? 'transparent' : s.isNew ? C.goodSoft : C.blueSoft,
                display: 'flex',
                alignItems: 'center',
                paddingLeft: 20,
                fontFamily: MONO,
                fontWeight: 600,
                fontSize: 30,
                opacity: s.isNew ? 0.35 + 0.65 * p : p,
                transform: `scale(${1 + 0.04 * sp}) translateY(${drift(frame, i + 3, 2)}px)`,
                boxShadow: sp > 0.02 ? `0 0 0 ${8 * sp}px ${C.good}44` : undefined,
              }}
            >
              {s.isNew && p === 0 ? 'next flush' : s.t}
            </div>
          );
        })}
        <div style={{opacity: prog(frame, c.flush + 80, 14)}}>
          <Chip color="#fff" bg={C.good} size={30}>
            immutable once written
          </Chip>
        </div>
      </div>
      {/* packets */}
      {W.map((w, i) => (
        <React.Fragment key={w.k}>
          <Packet x1={400} y1={420 + i * 60} x2={620} y2={430} at={arrive(i) - 18} len={18} color={C.good} label={w.k} />
          <Packet x1={400} y1={420 + i * 60} x2={640} y2={760} at={Math.max(arrive(i) - 18, c.wal + 4 + i * 18)} len={22} color={C.bad} label={w.k} />
        </React.Fragment>
      ))}
      <Packet x1={830} y1={480} x2={1450} y2={717} at={c.flush + 20} len={40} color={C.good} label="flush (few MB)" />
    </S401>
  );
};
