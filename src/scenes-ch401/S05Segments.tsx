import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Chip, Dot, HEAD, LoopPacket, MONO, Packet, Panel, Rec, S401, cues, drift, prog, spot} from './kit';

type R = {k: string; v: string; dup?: boolean};
const SEG1: R[] = [
  {k: '1042', v: 'placed', dup: true},
  {k: '1017', v: 'placed'},
  {k: '1042', v: 'cooking', dup: true},
  {k: '1033', v: 'placed'},
  {k: '1042', v: 'picked'},
];
const SEG2: R[] = [
  {k: '1017', v: 'cooking'},
  {k: '1033', v: 'cooking'},
  {k: '1042', v: 'delivered'},
  {k: '1017', v: 'picked'},
];
const SEG3: R[] = [
  {k: '1051', v: 'placed'},
  {k: '1033', v: 'picked'},
  {k: '1060', v: 'placed'},
];
const MERGED: R[] = [
  {k: '1017', v: 'picked'},
  {k: '1033', v: 'cooking'},
  {k: '1042', v: 'delivered'},
];
const col = (k: string) => (k === '1042' ? C.amber : k === '1017' ? C.bad : k === '1033' ? C.good : C.blue);

export const S05Segments: React.FC = () => {
  const c = cues(5);
  const frame = useCurrentFrame();
  const fill = frame < c.swap ? 0.35 + 0.57 * prog(frame, 10, 150) : 0.92 - 0.42 * prog(frame, c.swap + 20, 40);
  const fullS = spot(frame, 40, 0.2);
  const closed = frame >= c.seg + 20;
  const gone = prog(frame, c.swap + 20, 24);
  const strike = prog(frame, c.compact + 40, 20);
  const steps = [
    {t: 'close', at: c.seg + 20},
    {t: 'compact', at: c.compact},
    {t: 'merge', at: c.merge},
    {t: 'swap + delete', at: c.swap},
    {t: 'read newest first', at: c.maps},
  ];
  const mapChip = (x: number, y: number, label = 'hash map') => (
    <div style={{position: 'absolute', left: x, top: y, opacity: prog(frame, c.maps + 10, 14), transform: `translateY(${drift(frame, x, 2)}px)`}}>
      <Chip color="#fff" bg={C.good} size={30}>
        {label}
      </Chip>
    </div>
  );
  return (
    <S401 n={5} kicker="Hash index · disk space" title="Segments and compaction">
      {/* disk usage */}
      <div style={{position: 'absolute', left: 120, top: 280, width: 1680, display: 'flex', alignItems: 'center', gap: 20}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, width: 90}}>disk</div>
        <div style={{flex: 1, height: 40, borderRadius: 20, border: `3px solid ${C.line}`, backgroundColor: '#fff', overflow: 'hidden', boxShadow: fullS > 0.05 ? `0 0 0 ${6 * fullS}px ${C.bad}44` : undefined}}>
          <div style={{width: `${fill * 100}%`, height: '100%', backgroundColor: fill > 0.8 ? C.bad : C.good}} />
        </div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: fill > 0.8 ? C.bad : C.good, width: 110, textAlign: 'right'}}>{Math.round(fill * 100)}%</div>
      </div>
      <Panel x={120} y={360} w={380} h={420} label="Seg 1" sub={closed ? 'closed' : ''} color={C.blue} p={prog(frame, 0, 18) * (1 - 0.75 * gone)} s={Math.max(spot(frame, c.compact, 0.1), spot(frame, c.seg + 20, 0))} gap={8}>
        {SEG1.map((r, i) => (
          <Rec key={i} k={r.k} v={r.v} color={col(r.k)} strike={r.dup ? strike : 0} p={prog(frame, 4 + i * 6, 12)} />
        ))}
      </Panel>
      <Panel x={530} y={360} w={380} h={420} label="Seg 2" sub={closed ? 'closed' : ''} color={C.blue} p={prog(frame, 30, 18) * (1 - 0.75 * gone)} s={spot(frame, c.seg + 20, 0)} gap={8}>
        {SEG2.map((r, i) => (
          <Rec key={i} k={r.k} v={r.v} color={col(r.k)} p={prog(frame, 34 + i * 6, 12)} />
        ))}
      </Panel>
      <Panel x={940} y={360} w={380} h={420} label="Seg 3" sub="active" color={C.amber} p={prog(frame, c.seg + 30, 18)} s={spot(frame, c.seg + 30, 0.1)} gap={8} dashed={frame < c.seg + 30}>
        {SEG3.map((r, i) => (
          <Rec key={i} k={r.k} v={r.v} color={col(r.k)} p={prog(frame, c.seg + 60 + i * 50, 12)} s={spot(frame, c.seg + 60 + i * 50, 0)} />
        ))}
        <div style={{height: 48, borderRadius: 10, border: `3px dashed ${C.amber}`, opacity: 0.5 + 0.4 * Math.sin(frame / 10), fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.amber, display: 'flex', alignItems: 'center', paddingLeft: 14}}>new writes ↓</div>
      </Panel>
      <Panel x={1390} y={360} w={410} h={420} label="Merged" sub={frame >= c.swap + 20 ? 'live' : 'building…'} color={C.good} p={frame < c.merge ? 0.4 : prog(frame, c.merge, 18)} dashed={frame < c.merge} s={Math.max(spot(frame, c.merge, 0.1), spot(frame, c.swap + 20, 0.1))} gap={8}>
        {MERGED.map((r, i) => (
          <Rec key={i} k={r.k} v={r.v} color={col(r.k)} p={prog(frame, c.merge + 40 + i * 25, 12)} s={spot(frame, c.merge + 40 + i * 25, 0)} />
        ))}
        <div style={{marginTop: 'auto', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.good, opacity: prog(frame, c.merge + 120, 14)}}>latest value per key</div>
      </Panel>
      {/* merge packets */}
      {[0, 1, 2].map((i) => (
        <React.Fragment key={i}>
          <Packet x1={310} y1={760} x2={1595} y2={480 + i * 58} at={c.merge + 20 + i * 25} len={40} color={C.blue} label="seg 1" />
          <Packet x1={720} y1={760} x2={1595} y2={480 + i * 58} at={c.merge + 30 + i * 25} len={40} color={C.blue} label="seg 2" />
        </React.Fragment>
      ))}
      {/* background thread: reads keep flowing to old segments while merging */}
      <LoopPacket x1={310} y1={830} x2={310} y2={700} from={c.bg + 30} until={c.swap + 10} period={80} color={C.ink} label="read" />
      <LoopPacket x1={720} y1={830} x2={720} y2={700} from={c.bg + 60} until={c.swap + 10} period={80} color={C.ink} label="read" />
      <LoopPacket x1={1730} y1={870} x2={1730} y2={800} from={c.swap + 30} period={80} color={C.good} label="read" />
      <div style={{position: 'absolute', left: 1000, top: 800, opacity: prog(frame, c.bg, 16) * (1 - prog(frame, c.swap, 16))}}>
        <Chip color={C.ink} bg={C.amberSoft} size={30}>
          ⚙ background thread
        </Chip>
      </div>
      {/* deleted stamps */}
      {[120, 530].map((x) => (
        <div key={x} style={{position: 'absolute', left: x + 60, top: 520, transform: `rotate(-12deg) scale(${0.8 + 0.2 * gone})`, opacity: gone, fontFamily: HEAD, fontWeight: 700, fontSize: 60, color: C.bad, border: `6px solid ${C.bad}`, borderRadius: 16, padding: '4px 20px', backgroundColor: '#ffffffcc'}}>
          deleted
        </div>
      ))}
      {mapChip(960, 800)}
      {mapChip(1410, 800)}
      {/* steps */}
      <div style={{position: 'absolute', left: 120, top: 880, width: 1680, display: 'flex', gap: 16}}>
        {steps.map((st, i) => {
          const p = prog(frame, st.at, 16);
          const s = spot(frame, st.at, 0.1);
          const dim = steps[i + 1] ? prog(frame, steps[i + 1].at, 20) * 0.3 : 0;
          return (
            <div key={st.t} style={{flex: 1, display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px', borderRadius: 18, backgroundColor: C.card, border: `4px solid ${s > 0.05 ? C.blue : C.line}`, opacity: 0.3 + 0.7 * p * (1 - dim), transform: `scale(${1 + 0.04 * s})`}}>
              <Dot t={i + 1} color={p > 0.5 ? C.blue : C.muted} size={52} />
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 34, lineHeight: 1.05}}>{st.t}</div>
            </div>
          );
        })}
      </div>
    </S401>
  );
};
