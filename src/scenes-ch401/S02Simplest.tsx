import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Chip, MONO, Panel, Rec, S401, cues, drift, prog, spot, tick} from './kit';

export const S02Simplest: React.FC = () => {
  const c = cues(2);
  const frame = useCurrentFrame();
  const gap = (c.log - c.set) / 3;
  const rows = [
    {k: '1017', v: 'placed', at: 10},
    {k: '1042', v: 'placed', at: c.set + 20, me: true},
    {k: '1033', v: 'placed', at: c.set + gap * 0.6},
    {k: '1042', v: 'cooking', at: c.set + gap * 1.2, me: true},
    {k: '1017', v: 'cooking', at: c.set + gap * 1.8},
    {k: '1042', v: 'picked', at: c.set + gap * 2.4, me: true},
  ];
  // scan during get: one row every 22 frames, then the last match lights up
  const scanAt = c.get + 40;
  const scanRow = frame < scanAt ? -1 : Math.min(rows.length - 1, Math.floor((frame - scanAt) / 22));
  const scanDone = frame >= scanAt + rows.length * 22;
  const term = [
    {t: '# key = order id, value = status', col: C.muted, at: 20},
    {t: '$ set 1042 placed', col: C.ink, at: rows[1].at - 8},
    {t: '$ set 1042 cooking', col: C.ink, at: rows[3].at - 8},
    {t: '$ set 1042 picked', col: C.ink, at: rows[5].at - 8},
    {t: '$ get 1042', col: C.blue, at: c.get},
    {t: 'picked', col: C.good, at: scanAt + rows.length * 22},
  ];
  const costP = prog(frame, c.cost, 18);
  const lines = tick(frame, c.cost + 20, 120, 6, 1_000_000);
  const idxS = spot(frame, c.index, 0.3);
  return (
    <S401 n={2} kicker="Start here" title="The world's simplest database">
      {/* terminal */}
      <Panel x={120} y={290} w={780} h={350} label="Food-delivery app" sub="orders store" color={C.ink} p={prog(frame, 0, 18)} s={spot(frame, c.set, 0.1)} gap={4}>
        {term.map((l) => (
          <div key={l.t} style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: l.col, opacity: prog(frame, l.at, 12), lineHeight: 1.3}}>
            {l.t}
          </div>
        ))}
      </Panel>
      {/* cost panel */}
      <Panel x={120} y={680} w={780} h={290} label="Cost of one get" sub="O(n)" color={C.bad} dashed={frame < c.cost} p={frame < c.cost ? 0.45 : costP} s={spot(frame, c.cost, 0.1)}>
        <div style={{opacity: costP, display: 'flex', flexDirection: 'column', gap: 14}}>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 34}}>
            lines scanned: <span style={{color: C.bad}}>{lines.toLocaleString('en-US')}</span>
          </div>
          <div style={{width: 720, height: 40, borderRadius: 20, backgroundColor: '#fff', border: `3px solid ${C.line}`, overflow: 'hidden'}}>
            <div style={{width: `${prog(frame, c.cost + 20, 120) * 100}%`, height: '100%', backgroundColor: C.bad}} />
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, opacity: prog(frame, c.index, 16), transform: `scale(${1 + 0.05 * idxS})`, transformOrigin: 'left center'}}>
            <Chip color="#fff" bg={C.good} size={34}>
              Fix → an index
            </Chip>
          </div>
        </div>
      </Panel>
      {/* the file */}
      <Panel x={960} y={290} w={840} h={680} label="orders.db" sub={frame >= c.set + 20 ? 'append: O(1)' : 'on disk'} color={C.blue} p={prog(frame, 4, 18)} s={spot(frame, c.log, 0.1)} gap={12}>
        {rows.map((r, i) => {
          const scanned = scanRow >= i;
          const isLast = i === rows.length - 1;
          const hl = scanRow === i && !scanDone ? C.amberSoft : scanDone && isLast ? C.goodSoft : scanned && r.me ? C.amberSoft : undefined;
          return (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 16}}>
              <div style={{flex: 1}}>
                <Rec k={r.k} v={r.v} color={r.me ? C.amber : C.blue} p={prog(frame, r.at, 14)} s={Math.max(spot(frame, r.at, 0), scanDone && isLast ? spot(frame, scanAt + rows.length * 22, 0.2) : 0)} hl={hl} size={36} />
              </div>
              <div style={{width: 250, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: scanDone && isLast ? C.good : C.amber, opacity: scanRow === i || (scanDone && isLast) ? 1 : 0}}>
                {scanDone && isLast ? '← last match' : '← scanning'}
              </div>
            </div>
          );
        })}
        <div style={{display: 'flex', alignItems: 'center', gap: 16, opacity: 0.4 + 0.3 * Math.sin(frame / 12)}}>
          <div style={{flex: 1, height: 50, borderRadius: 10, border: `3px dashed ${C.muted}`, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, display: 'flex', alignItems: 'center', paddingLeft: 16}}>next write lands here</div>
          <div style={{width: 250}} />
        </div>
        <div style={{marginTop: 'auto', display: 'flex', gap: 14, opacity: prog(frame, c.log, 18), transform: `translateY(${drift(frame, 3, 3)}px)`}}>
          <Chip color={C.blue} bg={C.blueSoft} size={34}>
            log = append-only records
          </Chip>
          <Chip color={C.ink} bg={C.amberSoft} size={34}>
            never edited
          </Chip>
        </div>
      </Panel>
    </S401>
  );
};
