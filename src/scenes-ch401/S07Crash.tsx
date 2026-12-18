import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Ring} from '../scenes-ch601/kit';
import {C, Chip, Cross, LoopPacket, MONO, Panel, Rec, S401, cues, drift, prog, spot} from './kit';

export const S07Crash: React.FC = () => {
  const c = cues(7);
  const frame = useCurrentFrame();
  const lost = prog(frame, c.lost, 16);
  const rebuilt = frame >= c.hint + 60;
  const segs = ['seg 1', 'seg 2', 'seg 3'];
  // slow rescan: each segment takes 80 frames; with hint files: 12 frames
  const scanFrom = c.rescan + 20;
  const hintFrom = c.hint + 30;
  const scanP = (i: number) => (frame < c.hint ? prog(frame, scanFrom + i * 75, 75) : 1);
  const ringV = frame < c.hint ? Math.min(1, (frame - scanFrom) / 225) : prog(frame, hintFrom, 30);
  const map = [
    {k: '1017', o: 12},
    {k: '1033', o: 36},
    {k: '1042', o: 24},
  ];
  const tornS = spot(frame, c.torn, 0.3);
  const crcP = (i: number) => prog(frame, c.crc + i * 25, 12);
  return (
    <S401 n={7} kicker="Hash index · crash recovery" title="Crashes and half-written records">
      <Panel x={120} y={290} w={480} h={340} label="RAM" sub="hash map" color={C.good} p={prog(frame, 0, 16)} s={spot(frame, c.lost, 0.1)} gap={10}>
        {map.map((m, i) => (
          <div key={m.k} style={{opacity: (1 - lost) + lost * (rebuilt ? prog(frame, c.hint + 60 + i * 8, 10) : 0)}}>
            <Rec k={`${m.k} → ${m.o}`} color={C.good} size={34} />
          </div>
        ))}
      </Panel>
      <Cross x={360} y={480} size={120} p={lost * (rebuilt ? 1 - prog(frame, c.hint + 60, 16) : 1)} />
      <div style={{position: 'absolute', left: 140, top: 560, opacity: prog(frame, c.crash, 10) * (1 - prog(frame, c.rescan, 16))}}>
        <Chip color="#fff" bg={C.bad} size={34}>
          POWER CUT
        </Chip>
      </div>
      <Panel x={640} y={290} w={760} h={340} label="Disk" sub={frame >= c.hint ? '+ hint files' : 'segments survive'} color={C.blue} p={prog(frame, 6, 16)} s={Math.max(spot(frame, c.rescan, 0.1), spot(frame, c.hint, 0.1))} gap={16}>
        {segs.map((sg, i) => (
          <div key={sg} style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <div style={{width: 110, fontFamily: MONO, fontWeight: 600, fontSize: 30}}>{sg}</div>
            <div style={{position: 'relative', width: 370, height: 46, borderRadius: 10, backgroundColor: C.blueSoft, border: `3px solid ${C.blue}`, overflow: 'hidden'}}>
              <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${scanP(i) * 100}%`, backgroundColor: frame < c.hint ? `${C.amber}66` : `${C.good}55`}} />
              {frame >= scanFrom && frame < c.hint && scanP(i) > 0 && scanP(i) < 1 && <div style={{position: 'absolute', left: `${scanP(i) * 100}%`, top: 0, bottom: 0, width: 6, backgroundColor: C.amber}} />}
            </div>
            <div style={{opacity: prog(frame, c.hint + 10 + i * 10, 12), transform: `scale(${1 + 0.1 * spot(frame, c.hint + 10 + i * 10, 0)})`}}>
              <Chip color="#fff" bg={C.good} size={30}>
                hint
              </Chip>
            </div>
          </div>
        ))}
      </Panel>
      <Ring x={1490} y={300} size={230} v={frame < scanFrom ? 0 : ringV} color={frame < c.hint ? C.amber : C.good} label={frame < c.hint ? 'slow' : 'fast'} opacity={prog(frame, c.rescan, 16)} />
      <div style={{position: 'absolute', left: 1440, top: 550, width: 330, textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: frame < c.hint ? C.amber : C.good, opacity: prog(frame, c.rescan, 16)}}>
        {frame < c.hint ? 'rescan every segment' : 'load map snapshots'}
      </div>
      {/* torn record */}
      <Panel x={120} y={670} w={940} h={300} label="Last records" sub="with checksums" color={C.bad} p={frame < c.torn ? 0.4 : prog(frame, c.torn, 16)} dashed={frame < c.torn} s={Math.max(tornS * 0.4, spot(frame, c.crc, 0.1))} gap={8}>
        {[
          {k: '1051', v: 'placed', ok: true},
          {k: '1033', v: 'picked', ok: true},
          {k: '1060', v: 'pla▒▒▒', ok: false},
        ].map((r, i) => (
          <div key={r.k} style={{display: 'flex', alignItems: 'center', gap: 16, opacity: prog(frame, c.torn + i * 12, 12)}}>
            <div style={{flex: 1}}>
              <Rec k={r.k} v={r.v} color={r.ok ? C.blue : C.bad} hl={r.ok ? undefined : C.badSoft} s={r.ok ? 0 : tornS} strike={r.ok ? 0 : prog(frame, c.crc + 80, 16)} />
            </div>
            <div style={{width: 330, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: r.ok ? C.good : C.bad, opacity: crcP(i)}}>{r.ok ? 'checksum ✓' : 'checksum ✗ skip'}</div>
          </div>
        ))}
      </Panel>
      {/* one writer, many readers */}
      <Panel x={1100} y={670} w={700} h={300} label="Concurrency" sub="no locks for reads" color={C.ink} p={frame < c.one ? 0.4 : prog(frame, c.one, 16)} dashed={frame < c.one} s={spot(frame, c.one, 0.1)} gap={8}>
        <div style={{position: 'relative', height: 190, opacity: prog(frame, c.one, 16)}}>
          <div style={{position: 'absolute', left: 0, top: 10}}>
            <Chip color="#fff" bg={C.amber} size={32}>
              1 writer
            </Chip>
          </div>
          <div style={{position: 'absolute', left: 230, top: 40, width: 200, height: 110, borderRadius: 14, border: `4px solid ${C.blue}`, backgroundColor: C.blueSoft, fontFamily: MONO, fontWeight: 600, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `translateY(${drift(frame, 3, 3)}px)`}}>
            segment
          </div>
          <div style={{position: 'absolute', left: 500, top: 10, display: 'flex', flexDirection: 'column', gap: 10}}>
            {['reader', 'reader', 'reader'].map((r, i) => (
              <Chip key={i} color={C.ink} bg={C.goodSoft} size={30}>
                {r}
              </Chip>
            ))}
          </div>
        </div>
      </Panel>
      <LoopPacket x1={1290} y1={790} x2={1350} y2={835} from={c.one + 20} period={70} color={C.amber} label="+1" />
      {[787, 851, 915].map((y, i) => (
        <LoopPacket key={y} x1={1615} y1={y} x2={1560} y2={845} from={c.one + 30 + i * 20} period={60} color={C.good} label="←" />
      ))}
    </S401>
  );
};
