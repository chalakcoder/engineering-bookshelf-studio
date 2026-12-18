import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, CITY_COL, Fact, HEAD, MONO, Panel, S404, cues, drift, prog, spot} from './kit';

// insertion order: [date, city, status]
const ROWS: [string, string, string][] = [
  ['Tue', 'Pune', 'ok'],
  ['Mon', 'Delhi', 'ok'],
  ['Wed', 'Delhi', 'ok'],
  ['Mon', 'Pune', 'cancel'],
  ['Wed', 'Mumbai', 'ok'],
  ['Tue', 'Delhi', 'ok'],
  ['Mon', 'Mumbai', 'ok'],
  ['Wed', 'Pune', 'ok'],
  ['Wed', 'Delhi', 'cancel'],
  ['Tue', 'Mumbai', 'ok'],
  ['Mon', 'Delhi', 'ok'],
  ['Wed', 'Delhi', 'ok'],
];
const D_ORD: Record<string, number> = {Mon: 0, Tue: 1, Wed: 2};
const C_ORD: Record<string, number> = {Delhi: 0, Mumbai: 1, Pune: 2};
const SORTED = ROWS.map((r, i) => ({r, i})).sort((a, b) => D_ORD[a.r[0]] - D_ORD[b.r[0]] || C_ORD[a.r[1]] - C_ORD[b.r[1]] || a.i - b.i);
const POS: number[] = [];
SORTED.forEach((s, k) => (POS[s.i] = k));
const DATE_COL: Record<string, string> = {Mon: C.blue, Tue: C.amber, Wed: C.good};

const Y0 = 340;
const RH = 54;
const X = {date: 250, city: 460, status: 690};
const W = {date: 190, city: 210, status: 180};

export const S10SortOrder: React.FC = () => {
  const c = cues(10);
  const frame = useCurrentFrame();
  const mv = prog(frame, c.sort, 50);
  const runsP = prog(frame, c.runs, 18);
  const secP = prog(frame, c.second, 18);
  // date runs after sort: Mon 4, Tue 3, Wed 5
  const dateRuns = [
    {n: 4, from: 0, t: '4×'},
    {n: 3, from: 4, t: '3×'},
    {n: 5, from: 7, t: '5×'},
  ];
  // city runs within each date (2,1,1 | 1,1,1 | 3,1,1)
  const cityRuns: {from: number; n: number}[] = [];
  SORTED.forEach((s, k) => {
    const prev = SORTED[k - 1];
    if (prev && prev.r[0] === s.r[0] && prev.r[1] === s.r[1]) cityRuns[cityRuns.length - 1].n += 1;
    else cityRuns.push({from: k, n: 1});
  });
  const blockSkip = frame >= c.range + 60;
  return (
    <S404 n={10} kicker="Sort order" title="Sorting makes long runs">
      <div style={{position: 'absolute', left: 120, top: 284, display: 'flex', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>
        <div style={{position: 'absolute', left: X.date - 120, color: frame >= c.sort ? C.blue : C.ink, whiteSpace: 'nowrap'}}>date{frame >= c.sort ? ' ①' : ''}</div>
        <div style={{position: 'absolute', left: X.city - 120, color: frame >= c.second ? C.amber : C.muted, whiteSpace: 'nowrap'}}>city{frame >= c.second ? ' ②' : ''}</div>
        <div style={{position: 'absolute', left: X.status - 120}}>status</div>
      </div>
      {/* whole-row band, emphasised at `whole` */}
      {ROWS.map((r, i) => {
        const y = Y0 + (i + (POS[i] - i) * mv) * RH;
        const ws = spot(frame, c.whole + i * 4, 0) * (frame < c.second ? 1 : 0);
        return (
          <div key={i} style={{position: 'absolute', left: 0, top: y, width: 1000, height: RH - 6, transform: `translateX(${ws * 14}px)`}}>
            {frame >= c.whole && frame < c.second && <div style={{position: 'absolute', left: X.date - 8, top: -3, width: X.status + W.status - X.date + 16, height: RH, borderRadius: 12, border: `3px solid ${C.ink}`, opacity: 0.25 + 0.5 * ws}} />}
            <div style={{position: 'absolute', left: X.date, width: W.date, height: RH - 6, boxSizing: 'border-box', borderRadius: 10, backgroundColor: frame >= c.runs ? DATE_COL[r[0]] + '33' : '#F1EFE7', borderLeft: `10px solid ${DATE_COL[r[0]]}`, fontFamily: MONO, fontWeight: 600, fontSize: 30, display: 'flex', alignItems: 'center', paddingLeft: 12, opacity: prog(frame, i * 3, 12), boxShadow: frame < c.sort && frame >= 20 ? `0 0 0 ${4 * spot(frame, 20 + i * 6, 0)}px ${C.bad}` : undefined}}>
              {r[0]}
            </div>
            <div style={{position: 'absolute', left: X.city, width: W.city, height: RH - 6, boxSizing: 'border-box', borderRadius: 10, backgroundColor: frame >= c.second ? CITY_COL[r[1]] + '33' : '#F1EFE7', borderLeft: `10px solid ${CITY_COL[r[1]]}`, fontFamily: MONO, fontWeight: 600, fontSize: 30, display: 'flex', alignItems: 'center', paddingLeft: 12, opacity: prog(frame, i * 3, 12)}}>
              {r[1]}
            </div>
            <div style={{position: 'absolute', left: X.status, width: W.status, height: RH - 6, boxSizing: 'border-box', borderRadius: 10, backgroundColor: r[2] === 'cancel' ? C.badSoft : '#F1EFE7', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: r[2] === 'cancel' ? C.bad : C.muted, display: 'flex', alignItems: 'center', paddingLeft: 12, opacity: prog(frame, i * 3, 12)}}>
              {r[2]}
            </div>
          </div>
        );
      })}
      {/* date run labels, left of the column */}
      {dateRuns.map((d, k) => (
        <div key={k} style={{position: 'absolute', left: 120, top: Y0 + d.from * RH, width: 110, height: d.n * RH - 6, boxSizing: 'border-box', borderRight: `5px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: C.blue, opacity: runsP, transform: `scale(${1 + 0.08 * spot(frame, c.runs + k * 15, 0)})`}}>
          {d.t}
        </div>
      ))}
      {/* city runs, right of city column */}
      {cityRuns.map((r, k) => (
        <div key={k} style={{position: 'absolute', left: X.city + W.city + 8, top: Y0 + r.from * RH + 4, width: 8, height: r.n * RH - 14, borderRadius: 4, backgroundColor: C.amber, opacity: secP}} />
      ))}
      {/* blocks with min/max at range */}
      {[0, 1].map((b) => (
        <div key={b} style={{position: 'absolute', left: X.date - 16, top: Y0 + b * 6 * RH - 8, width: X.status + W.status - X.date + 32, height: 6 * RH + 4, boxSizing: 'border-box', borderRadius: 16, border: `4px dashed ${C.ink}`, opacity: prog(frame, c.range, 18) * (blockSkip && b === 0 ? 0.4 : 1), backgroundColor: blockSkip && b === 0 ? 'rgba(95,101,119,0.12)' : 'transparent'}} />
      ))}

      {/* right column: explanations */}
      <Panel x={1000} y={290} w={800} h={170} label="date runs" sub="run-length" color={C.blue} p={frame < c.runs ? 0.35 : runsP} dashed={frame < c.runs} s={spot(frame, c.runs, 0.1)}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 36, opacity: runsP}}>(Mon,4) (Tue,3) (Wed,5)</div>
      </Panel>
      <Fact x={1000} y={485} w={800} h={140} at={c.whole} next={c.second} color={C.ink} title="Sort whole rows" line="never one column alone" seed={1} />
      <Fact x={1000} y={650} w={800} h={140} at={c.second} next={c.range} color={C.amber} title="2nd key: shorter runs" line="city runs: 2,1,1 · 1,1,1 · 3,1,1" seed={2} />
      <Panel x={1000} y={815} w={800} h={175} label="Block min / max" sub="date = Wed?" color={C.good} p={frame < c.range ? 0.35 : prog(frame, c.range, 16)} dashed={frame < c.range} s={spot(frame, c.range, 0.1)} gap={4}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, opacity: prog(frame, c.range + 20, 14), transform: `translateX(${drift(frame, 2, 3)}px)`}}>
          <span style={{color: C.muted}}>block 1: Mon–Tue</span>
          {blockSkip ? <span style={{color: C.bad}}> skip</span> : null}
          <br />
          <span>block 2: Tue–Wed</span>
          {blockSkip ? <span style={{color: C.good}}> read</span> : null}
        </div>
      </Panel>
    </S404>
  );
};
