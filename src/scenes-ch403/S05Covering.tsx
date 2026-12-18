import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Arrow, Bar, Banner, C, Chip, Cross, Layer, MONO, Panel, Pop, S403, TRow, Txt, cues, drift, prog, spot} from './kit';

const W = [200, 220, 260];
const ENTRIES = [
  {u: 3, id: 102, amt: '₹90'},
  {u: 3, id: 104, amt: '₹310'},
  {u: 7, id: 101, amt: '₹520'},
  {u: 7, id: 103, amt: '₹1,240'},
];
const TARGETS = ['table / PK', 'user_id index', 'date index', 'covering index'];

export const S05Covering: React.FC = () => {
  const c = cues(5);
  const frame = useCurrentFrame();
  const inc = prog(frame, c.inc, 18);
  const skip = prog(frame, c.skip, 18);
  const costP = prog(frame, c.cost, 20);
  const writeP = prog(frame, c.write, 18);
  return (
    <S403 n={5} kicker="Where does the row live? · 4 of 4" title="Covering index: answer from the index">
      <Pop x={120} y={290} at={c.q} color={C.ink}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: '#fff', backgroundColor: C.ink, borderRadius: 16, padding: '12px 22px'}}>SELECT SUM(amount) … WHERE user_id = 7</div>
      </Pop>
      <Pop x={1000} y={292} at={c.rule} color={C.blue} amp={3}>
        <Banner color={C.blue} size={40}>
          Index only what your queries need
        </Banner>
      </Pop>
      {/* covering index */}
      <Panel x={120} y={380} w={820} h={420} cap="index on user_id · INCLUDE amount" color={C.good} p={prog(frame, 6, 18)} s={spot(frame, c.inc, 0.2)}>
        <TRow head widths={W} cells={['user_id', 'order_id', <span style={{color: inc > 0.5 ? C.good : C.muted}}>amount</span>]} />
        {ENTRIES.map((e, i) => {
          const hit = e.u === 7 ? spot(frame, c.skip + i * 10, 0.4) : 0;
          return (
            <div key={e.id} style={{marginTop: 8}}>
              <TRow
                widths={W}
                cells={[e.u, e.id, <span style={{opacity: inc, color: C.good}}>{e.amt}</span>]}
                color={C.good}
                s={hit}
                p={prog(frame, 10 + i * 6, 14)}
              />
            </div>
          );
        })}
      </Panel>
      <Pop x={1000} y={585} at={c.skip + 50} color={C.good}>
        <Chip color="#fff" bg={C.good} size={36}>
          SUM = ₹1,760
        </Chip>
      </Pop>
      {/* the table that is never touched */}
      <Panel x={1000} y={380} w={800} h={190} cap="orders table" color={C.muted} p={prog(frame, 12, 18)} dim={skip}>
        <Txt mono size={32} color={C.muted}>
          id · user_id · amount · date …
        </Txt>
      </Panel>
      <Layer>
        <Arrow x1={940} y1={560} x2={1000} y2={480} p={prog(frame, c.q + 20, 18)} color={C.muted} dash width={4} opacity={1 - 0.6 * skip} />
      </Layer>
      <Cross x={1730} y={430} size={80} p={skip} />
      <Pop x={1330} y={585} at={c.skip + 20} color={C.good}>
        <Chip color={C.good} bg={C.goodSoft} size={32}>
          table never read
        </Chip>
      </Pop>
      {/* cost: space */}
      <div style={{position: 'absolute', left: 1000, top: 655, opacity: costP}}>
        <Txt mono size={30} color={C.muted}>
          disk space
        </Txt>
      </div>
      <Bar x={1000} y={700} w={800} v={0.45 + 0.3 * prog(frame, c.cost + 20, 40)} color={C.bad} label="table + every index copy" opacity={costP} h={56} />
      {/* cost: writes fan out */}
      <Panel x={760} y={910} w={330} h={76} color={C.ink} p={writeP} s={spot(frame, c.write, 0.2)} style={{display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 20px'}}>
        <Txt mono size={34}>INSERT #105</Txt>
      </Panel>
      <Layer>
        {TARGETS.map((t, i) => (
          <Arrow key={t} x1={925} y1={910} x2={315 + i * 420} y2={886} p={prog(frame, c.write + 30 + i * 18, 16)} color={C.bad} width={4} />
        ))}
      </Layer>
      {TARGETS.map((t, i) => {
        const p = prog(frame, c.write + 40 + i * 18, 16);
        return (
          <div
            key={t}
            style={{
              position: 'absolute',
              left: 120 + i * 420,
              top: 822 + drift(frame, i, 2),
              width: 390,
              height: 62,
              boxSizing: 'border-box',
              borderRadius: 14,
              border: `3px solid ${C.bad}`,
              backgroundColor: C.badSoft,
              fontFamily: MONO,
              fontWeight: 600,
              fontSize: 30,
              textAlign: 'center',
              lineHeight: '56px',
              opacity: p,
              transform: `scale(${1 + 0.05 * spot(frame, c.write + 40 + i * 18, 0)})`,
            }}
          >
            {t}
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 1180, top: 908, opacity: prog(frame, c.write + 140, 18), transform: `scale(${1 + 0.04 * spot(frame, c.write + 140, 0)})`}}>
        <Banner color={C.bad} size={44}>
          1 write → 4 writes
        </Banner>
      </div>
    </S403>
  );
};
