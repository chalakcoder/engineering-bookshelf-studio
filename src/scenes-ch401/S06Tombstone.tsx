import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Notif, Phone} from '../scenes-ch601/kit';
import {C, Fact, MONO, Packet, Panel, Rec, S401, cues, prog, spot} from './kit';

export const S06Tombstone: React.FC = () => {
  const c = cues(6);
  const frame = useCurrentFrame();
  const oldS = spot(frame, c.old, 0.3);
  const strike = prog(frame, c.mergeit + 50, 20);
  const OLD = [
    {k: '1017', v: 'placed'},
    {k: '1042', v: 'delivered'},
    {k: '1017', v: 'cooking'},
    {k: '1033', v: 'cooking'},
  ];
  const NEW = [
    {k: '1051', v: 'placed'},
    {k: '1033', v: 'picked'},
  ];
  const MERGED = [
    {k: '1033', v: 'picked'},
    {k: '1042', v: 'delivered'},
    {k: '1051', v: 'placed'},
  ];
  return (
    <S401 n={6} kicker="Hash index · deletes" title="Deletes are tombstones">
      <Panel x={120} y={300} w={420} h={400} label="Older seg" sub="closed" color={C.blue} p={prog(frame, 0, 18)} s={oldS} gap={8}>
        {OLD.map((r, i) => (
          <Rec key={i} k={r.k} v={r.v} color={r.k === '1017' ? C.bad : C.blue} hl={r.k === '1017' && frame >= c.old ? C.badSoft : undefined} s={r.k === '1017' ? oldS : 0} strike={r.k === '1017' ? strike : 0} p={prog(frame, 4 + i * 5, 12)} />
        ))}
        <div style={{marginTop: 'auto', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.bad, opacity: prog(frame, c.old + 20, 14)}}>1017 still on disk</div>
      </Panel>
      <Panel x={570} y={300} w={420} h={400} label="Newer seg" sub="active" color={C.amber} p={prog(frame, 10, 18)} s={spot(frame, c.tomb, 0.1)} gap={8}>
        {NEW.map((r, i) => (
          <Rec key={i} k={r.k} v={r.v} color={C.blue} p={prog(frame, 14 + i * 5, 12)} />
        ))}
        <Rec k="1017" v="TOMBSTONE" tomb p={prog(frame, c.tomb, 14)} s={spot(frame, c.tomb, 0.3)} />
        <div style={{marginTop: 'auto', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, opacity: prog(frame, c.tomb + 30, 14)}}>a special delete record</div>
      </Panel>
      <Panel x={1020} y={300} w={420} h={400} label="Merged" sub="new" color={C.good} p={frame < c.mergeit ? 0.4 : prog(frame, c.mergeit, 18)} dashed={frame < c.mergeit} s={spot(frame, c.mergeit, 0.1)} gap={8}>
        {MERGED.map((r, i) => (
          <Rec key={i} k={r.k} v={r.v} color={C.blue} p={prog(frame, c.mergeit + 30 + i * 18, 12)} />
        ))}
        <div style={{height: 48, borderRadius: 10, border: `3px dashed ${C.bad}`, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.bad, display: 'flex', alignItems: 'center', paddingLeft: 14, opacity: prog(frame, c.mergeit + 90, 14)}}>
          1017: gone for good
        </div>
      </Panel>
      <Packet x1={330} y1={700} x2={1230} y2={500} at={c.mergeit + 10} len={40} color={C.blue} label="merge" />
      <Packet x1={780} y1={700} x2={1230} y2={500} at={c.mergeit + 20} len={40} color={C.bad} label="tombstone wins" />
      <Phone x={1490} y={290} w={310} h={420} title="customer app" style={{opacity: prog(frame, 0, 18)}}>
        <Notif p={prog(frame, 20, 14)} color={C.blue} bg={C.blueSoft}>
          #1017 cooking
        </Notif>
        <Notif p={prog(frame, 70, 14)} color={C.bad} bg={C.badSoft} s={spot(frame, 70, 0)}>
          #1017 cancelled
        </Notif>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, textAlign: 'center', marginTop: 8, opacity: prog(frame, 130, 14)}}>
          delete key
          <br />
          1017
        </div>
      </Phone>
      <Fact x={120} y={760} w={820} h={200} at={c.readit} next={c.late} color={C.good} title="get 1017 → tombstone" line="answer: key not found" seed={1} />
      <Fact x={980} y={760} w={820} h={200} at={c.late} color={C.bad} title="Delete ≠ erased" line={'old values stay on disk\nuntil compaction runs'} seed={2} />
    </S401>
  );
};
