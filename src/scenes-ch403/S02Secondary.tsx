import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Arrow, Bar, C, Chip, HEAD, Layer, MONO, ORDERS, Panel, Pop, S403, TRow, Txt, cues, drift, prog, spot} from './kit';

const W = [150, 200, 230, 210];

export const S02Secondary: React.FC = () => {
  const c = cues(2);
  const frame = useCurrentFrame();
  const pkS = spot(frame, c.pk, 0.3);
  const scanning = frame >= c.ask && frame < c.sec;
  const scanP = prog(frame, c.ask + 30, c.sec - c.ask - 40);
  const secP = prog(frame, c.sec, 18);
  // rows y: header at 300, rows start 360, 74 apart
  const rowY = (i: number) => 360 + i * 74;
  const entries = [
    {u: 3, ids: [102, 104], at: c.sec + 40},
    {u: 7, ids: [101, 103], at: c.sec + 110},
  ];
  const hit = (u: number) => (frame >= c.sec + 110 && u === 7 ? 1 : frame >= c.sec + 40 && frame < c.sec + 110 && u === 3 ? 1 : 0);
  return (
    <S403 n={2} kicker="Secondary indexes · 1 of 4" title="Primary vs secondary index">
      {/* the orders table */}
      <div style={{position: 'absolute', left: 120, top: 300, width: 830}}>
        <TRow head widths={W} cells={[<span style={{color: pkS > 0.05 ? C.amber : C.muted}}>id (PK)</span>, <span style={{color: frame >= c.sec ? C.blue : C.muted}}>user_id</span>, 'amount', 'date']} p={prog(frame, 0, 16)} />
      </div>
      {ORDERS.map((o, i) => {
        const s = Math.max(scanning && Math.abs(scanP * 5 - i - 0.5) < 0.6 ? 0.8 : 0, hit(o.user) ? spot(frame, o.user === 7 ? c.sec + 110 : c.sec + 40, 0.4) : 0);
        return (
          <div key={o.id} style={{position: 'absolute', left: 120, top: rowY(i), width: 830}}>
            <TRow widths={W} cells={[o.id, o.user, o.amt, o.date]} color={scanning ? C.bad : C.blue} s={s} p={prog(frame, 8 + i * 8, 16)} />
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 120, top: rowY(4), width: 790, height: 62, borderRadius: 12, border: `3px dashed ${C.muted}`, opacity: 0.6 * prog(frame, 40, 16), fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, display: 'flex', alignItems: 'center', paddingLeft: 18, boxSizing: 'border-box'}}>
        … 10 crore more rows
      </div>
      <Pop x={120} y={750} at={c.pk} color={C.amber} style={frame >= c.ask ? {opacity: 0} : undefined}>
        <Chip color={C.amber} bg={C.amberSoft} size={32}>id → B-tree / LSM-tree (Parts 1–2)</Chip>
      </Pop>
      {/* the query and the full scan */}
      <Pop x={120} y={750} at={c.ask} color={C.bad}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 34, color: '#fff', backgroundColor: C.ink, borderRadius: 16, padding: '12px 22px'}}>SELECT * FROM orders WHERE user_id = 7</div>
      </Pop>
      <Bar x={120} y={860} w={790} v={scanP} color={frame >= c.sec ? C.muted : C.bad} label={frame >= c.sec ? 'no more full scans' : `full scan: ${Math.round(scanP * 100)}% of 10 crore rows`} opacity={prog(frame, c.ask + 20, 16) * (1 - 0.5 * secP)} h={56} />

      {/* secondary index */}
      <Panel x={1040} y={290} w={760} h={300} cap="secondary index on user_id" color={C.blue} p={secP} s={spot(frame, c.sec, 0.2)}>
        {entries.map((e) => {
          const p = prog(frame, e.at, 16);
          const s = spot(frame, e.at, 0.3);
          return (
            <div key={e.u} style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 14, opacity: p, transform: `translateX(${(1 - p) * 30}px)`}}>
              <div style={{width: 170, fontFamily: MONO, fontWeight: 600, fontSize: 36}}>user {e.u}</div>
              <div style={{fontFamily: MONO, fontSize: 36, color: C.muted}}>→</div>
              {e.ids.map((id) => (
                <div key={id} style={{fontFamily: MONO, fontWeight: 600, fontSize: 34, color: '#fff', backgroundColor: C.blue, borderRadius: 12, padding: '6px 16px', transform: `scale(${1 + 0.06 * s})`}}>
                  {id}
                </div>
              ))}
            </div>
          );
        })}
        <div style={{marginTop: 22, opacity: prog(frame, c.dup, 16)}}>
          <Chip color={C.bad} bg={C.badSoft} size={32}>
            user_id is not unique!
          </Chip>
        </div>
      </Panel>
      <Layer>
        {entries.map((e, k) =>
          ORDERS.map((o, i) =>
            o.user === e.u ? <Arrow key={`${k}-${i}`} x1={1040} y1={385 + k * 78} x2={952} y2={rowY(i) + 31} p={prog(frame, e.at + 10, 18)} color={e.u === 7 ? C.blue : '#8FA8FF'} width={4} /> : null,
          ),
        )}
      </Layer>

      {/* two ways to store non-unique keys */}
      <Panel x={1040} y={630} w={370} h={270} cap="A · postings" color={C.good} p={Math.max(0.3, prog(frame, c.two, 18))} s={spot(frame, c.two, 0.2)} style={{borderStyle: frame < c.two ? 'dashed' : 'solid'}}>
        <div style={{opacity: prog(frame, c.two, 18)}}>
        <Txt mono size={36}>7 → [101,103]</Txt>
        <Txt size={32} color={C.muted} bold={false} style={{marginTop: 14}}>
          one entry, many ids
        </Txt>
        </div>
      </Panel>
      <Panel x={1430} y={630} w={370} h={270} cap="B · key + row id" color={C.amber} p={Math.max(0.3, prog(frame, c.two + 140, 18))} s={spot(frame, c.two + 140, 0.2)} style={{borderStyle: frame < c.two + 140 ? 'dashed' : 'solid'}}>
        <div style={{opacity: prog(frame, c.two + 140, 18)}}>
        <Txt mono size={36}>(7, 101)</Txt>
        <Txt mono size={36}>(7, 103)</Txt>
        <Txt size={32} color={C.muted} bold={false} style={{marginTop: 8}}>
          each entry unique
        </Txt>
        </div>
      </Panel>
      <div style={{position: 'absolute', left: 1040, top: 925, display: 'flex', gap: 16}}>
        {['B-tree ✓', 'LSM-tree ✓'].map((t, i) => (
          <div key={t} style={{opacity: prog(frame, c.both + i * 20, 16), transform: `translateY(${drift(frame, i, 2)}px)`}}>
            <Chip color={C.good} bg={C.goodSoft} size={32}>
              {t}
            </Chip>
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left: 120, top: 940, fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: C.blue, opacity: prog(frame, c.sec + 160, 18)}}>
        Index jumps straight to user 7's rows
      </div>
    </S403>
  );
};
