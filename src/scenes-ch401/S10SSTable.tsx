import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Chip, MONO, Panel, Rec, S401, cues, drift, prog, spot} from './kit';

const A = [
  {k: '1017', v: 'placed', lose: true},
  {k: '1033', v: 'cooking'},
  {k: '1042', v: 'picked', lose: true},
  {k: '1060', v: 'placed'},
];
const B = [
  {k: '1017', v: 'picked'},
  {k: '1042', v: 'delivered'},
  {k: '1051', v: 'placed'},
];
const OUT = [
  {k: '1017', v: 'picked', from: 'B'},
  {k: '1033', v: 'cooking', from: 'A'},
  {k: '1042', v: 'delivered', from: 'B'},
  {k: '1051', v: 'placed', from: 'B'},
  {k: '1060', v: 'placed', from: 'A'},
];
// pointer positions per output step (index into A and B)
const PA = [0, 1, 2, 3, 3];
const PB = [0, 1, 1, 2, 3];

const BLOCKS = [
  {w: 250, lo: '1000', keys: null},
  {w: 870, lo: '1250', keys: ['1250', '1263', '1291', '1312', '1337', '1340', '1388', '1466']},
  {w: 250, lo: '1500', keys: null},
  {w: 250, lo: '1750', keys: null},
];

export const S10SSTable: React.FC = () => {
  const c = cues(10);
  const frame = useCurrentFrame();
  const stepLen = 55;
  const ms = c.mergesort + 30;
  const step = frame < ms ? -1 : Math.min(OUT.length - 1, Math.floor((frame - ms) / stepLen));
  const pa = step < 0 ? 0 : PA[step];
  const pb = step < 0 ? 0 : PB[step];
  const sortedP = prog(frame, 0, 18);
  const scanIdx = frame < c.scan ? -1 : Math.min(4, Math.floor((frame - c.scan) / 12));
  const hatch = prog(frame, c.compress, 20);
  let bx = 120;
  return (
    <S401 n={10} kicker="Sorted segments" title="SSTables and the sparse index">
      <Panel x={120} y={280} w={440} h={360} label="SSTable 1" sub="older" color={C.blue} p={sortedP} s={spot(frame, c.sst, 0.1)} gap={8}>
        {A.map((r, i) => (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 8}}>
            <div style={{width: 24, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.amber, opacity: step >= 0 && pa === i && step < OUT.length - 1 ? 1 : 0}}>▶</div>
            <div style={{flex: 1}}>
              <Rec k={r.k} v={r.v} color={C.blue} strike={r.lose ? prog(frame, ms + (r.k === '1017' ? 0 : 2) * stepLen + 20, 14) : 0} />
            </div>
          </div>
        ))}
      </Panel>
      <Panel x={590} y={280} w={440} h={360} label="SSTable 2" sub="newer" color={C.amber} p={prog(frame, 10, 18)} s={spot(frame, c.sst + 20, 0.1)} gap={8}>
        {B.map((r, i) => (
          <div key={i} style={{display: 'flex', alignItems: 'center', gap: 8}}>
            <div style={{width: 24, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.amber, opacity: step >= 0 && pb === i && step < OUT.length - 1 ? 1 : 0}}>▶</div>
            <div style={{flex: 1}}>
              <Rec k={r.k} v={r.v} color={C.amber} />
            </div>
          </div>
        ))}
        <div style={{marginTop: 'auto', opacity: prog(frame, c.sst + 60, 14)}}>
          <Chip color={C.ink} bg={C.amberSoft} size={30}>
            each key once per file
          </Chip>
        </div>
      </Panel>
      <Panel x={1100} y={280} w={700} h={360} label="Merged SSTable" sub={frame >= c.mergesort ? 'like mergesort' : ''} color={C.good} p={frame < c.mergesort ? 0.4 : prog(frame, c.mergesort, 18)} dashed={frame < c.mergesort} s={spot(frame, c.mergesort, 0.1)} gap={6}>
        <div style={{display: 'flex', gap: 20}}>
          <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 6}}>
            {OUT.map((r, i) => (
              <Rec key={i} k={r.k} v={r.v} color={r.from === 'B' ? C.amber : C.blue} size={30} p={prog(frame, ms + i * stepLen + 10, 12)} s={spot(frame, ms + i * stepLen + 10, 0)} />
            ))}
          </div>
          <div style={{width: 210, display: 'flex', flexDirection: 'column', gap: 12, paddingTop: 4}}>
            <div style={{opacity: prog(frame, ms + 40, 14)}}>
              <Chip color="#fff" bg={C.amber} size={30}>
                newest wins
              </Chip>
            </div>
            <div style={{opacity: prog(frame, c.big, 14), transform: `scale(${1 + 0.06 * spot(frame, c.big, 0)})`, transformOrigin: 'left'}}>
              <Chip color="#fff" bg={C.good} size={30}>
                files &gt; RAM: ok
              </Chip>
            </div>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, opacity: prog(frame, c.big + 30, 14)}}>all sequential</div>
          </div>
        </div>
      </Panel>
      {/* sparse index */}
      <div style={{position: 'absolute', left: 120, top: 655, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.good, opacity: prog(frame, c.sparse, 16)}}>
        sparse index in RAM: one key per few KB
      </div>
      {BLOCKS.map((b, i) => {
        const x = bx;
        bx += b.w + 20;
        const p = prog(frame, c.sparse + 20 + i * 12, 14);
        const target = i === 1 && frame >= c.find;
        return (
          <React.Fragment key={b.lo}>
            <div style={{position: 'absolute', left: x, top: 705, opacity: p, transform: `translateY(${drift(frame, i, 2)}px) scale(${1 + 0.05 * spot(frame, c.find + 40 + i * 10, 0) * (i === 1 || i === 2 ? 1 : 0)})`, transformOrigin: 'left'}}>
              <Chip color="#fff" bg={i === 1 && frame >= c.find + 40 ? C.amber : C.good} size={30}>
                {b.lo} @{i * 4}K
              </Chip>
            </div>
            <div
              style={{
                position: 'absolute',
                left: x,
                top: 785,
                width: b.w,
                height: 170,
                boxSizing: 'border-box',
                borderRadius: 16,
                border: `4px solid ${target ? C.amber : C.blue}`,
                backgroundColor: C.card,
                backgroundImage: hatch > 0 ? `repeating-linear-gradient(45deg, ${C.blue}${Math.round(hatch * 40).toString(16).padStart(2, '0')} 0 6px, transparent 6px 18px)` : undefined,
                opacity: 0.35 + 0.65 * prog(frame, c.sparse + 10, 16),
                padding: '12px 14px',
                display: 'flex',
                flexWrap: 'wrap',
                alignContent: 'flex-start',
                gap: 8,
                boxShadow: target ? `0 0 0 ${8 * spot(frame, c.find + 60, 0.3)}px ${C.amber}44` : undefined,
              }}
            >
              <div style={{width: '100%', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>block {i + 1}</div>
              {b.keys
                ? b.keys.map((k, j) => (
                    <div
                      key={k}
                      style={{
                        fontFamily: MONO,
                        fontWeight: 600,
                        fontSize: 30,
                        padding: '4px 8px',
                        borderRadius: 8,
                        backgroundColor: k === '1337' && scanIdx >= 4 ? C.good : scanIdx === j ? C.amberSoft : '#F1EFE7',
                        color: k === '1337' && scanIdx >= 4 ? '#fff' : C.ink,
                      }}
                    >
                      {k}
                    </div>
                  ))
                : <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>…</div>}
            </div>
          </React.Fragment>
        );
      })}
      {/* the query */}
      <div style={{position: 'absolute', left: 1020 - 300 * (1 - prog(frame, c.find + 30, 30)), top: 705, opacity: prog(frame, c.find, 14), transform: `translateY(${drift(frame, 5, 3)}px)`}}>
        <Chip color="#fff" bg={C.ink} size={32}>
          find 1337 ?
        </Chip>
      </div>
      <div style={{position: 'absolute', left: 1560, top: 645, opacity: prog(frame, c.compress, 14), transform: `scale(${1 + 0.06 * spot(frame, c.compress, 0)})`}}>
        <Chip color="#fff" bg={C.blue} size={30}>
          compressed
        </Chip>
      </div>
    </S401>
  );
};
