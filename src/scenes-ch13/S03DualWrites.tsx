import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, prog, spot} from '../common';
import {B, Box, Chip, LogStrip, Overlay, S13, SBox, T, Txt, Wire, along, cues} from './kit';

const A_COL = C.amber;
const B_COL = C.blue;

export const S03DualWrites: React.FC = () => {
  const c = cues(3);
  const f = useCurrentFrame();
  // ---- left: dual writes race ----
  const r0 = c.race + 40;
  const raceOn = f >= c.race;
  const appOp = 1 - prog(f, c.race, 12);
  const pk = [
    {from: [300, 455], to: [320, 640], t1: r0 + 60, lab: 'A', col: A_COL},
    {from: [300, 455], to: [720, 640], t1: r0 + 110, lab: 'A', col: A_COL},
    {from: [740, 455], to: [320, 640], t1: r0 + 110, lab: 'B', col: B_COL},
    {from: [740, 455], to: [720, 640], t1: r0 + 60, lab: 'B', col: B_COL},
  ];
  const dbVal = f >= r0 + 110 ? 'B' : f >= r0 + 60 ? 'A' : '—';
  const seVal = f >= r0 + 110 ? 'A' : f >= r0 + 60 ? 'B' : '—';
  const bad = f >= c.disagree;
  const valCol = (v: string) => (v === 'A' ? A_COL : v === 'B' ? B_COL : C.muted);
  // ---- right: one ordered log ----
  const k0 = c.cdc + 20;
  const rDb = f >= k0 + 70 ? 'B' : f >= k0 + 35 ? 'A' : '—';
  const rSe = f >= k0 + 190 ? 'B' : f >= k0 + 140 ? 'A' : '—';
  const good = f >= c.same;
  const s1 = spot(f, c.disagree, 0.2);
  const s2 = spot(f, c.same, 0.2);
  return (
    <S13 n={3} kicker="Keeping copies in sync" title="Dual writes vs one log">
      <Box x={120} y={290} w={800} h={560} at={0} next={c.cdc} hot={c.dual} color={bad ? C.bad : C.ink} seed={0}>
        <T color={bad ? C.bad : C.ink}>Dual writes</T>
      </Box>
      <Box x={1000} y={290} w={800} h={560} at={c.cdc} hot={c.cdc} color={good ? C.good : C.blue} seed={1}>
        <T color={good ? C.good : C.blue}>One ordered log</T>
      </Box>
      <Overlay>
        {/* left panel */}
        <g opacity={prog(f, 5) * (f > c.cdc + 15 ? 0.6 : 1)}>
          {appOp > 0 && (
            <g opacity={appOp}>
              <Chip x={520} y={430} label="App" color={C.ink} r={46} />
              <Wire x1={500} y1={470} x2={330} y2={632} at={20} color={C.muted} dashed />
              <Wire x1={540} y1={470} x2={710} y2={632} at={30} color={C.muted} dashed />
            </g>
          )}
          {raceOn &&
            pk.map((p, i) => (
              <line key={`l${i}`} x1={p.from[0]} y1={p.from[1]} x2={p.to[0]} y2={p.to[1]} stroke={p.col} strokeWidth={4} strokeDasharray="10 10" opacity={0.5 * prog(f, c.race)} />
            ))}
          {raceOn && (
            <g opacity={prog(f, c.race, 14)}>
              <Chip x={300} y={420} label="A" color={A_COL} r={36} />
              <Chip x={740} y={420} label="B" color={B_COL} r={36} />
              <Txt x={520} y={432} anchor="middle" color={C.muted}>
                same second
              </Txt>
            </g>
          )}
          {raceOn &&
            pk.map((p, i) => {
              const q = along(f, r0, p.t1, p.from[0], p.from[1], p.to[0], p.to[1]);
              if (q.k <= 0 || q.k >= 1) return null;
              return <Chip key={`p${i}`} x={q.x} y={q.y} label={p.lab} color={p.col} r={24} />;
            })}
          <SBox x={170} y={640} w={300} h={150} color={bad ? C.bad : C.ink} hot={r0 + 60} />
          <SBox x={570} y={640} w={300} h={150} color={bad ? C.bad : C.ink} hot={r0 + 60} />
          <Txt x={320} y={685} anchor="middle" color={C.muted}>
            DATABASE
          </Txt>
          <Txt x={720} y={685} anchor="middle" color={C.muted}>
            SEARCH
          </Txt>
          <Txt x={320} y={760} anchor="middle" size={56} font={HEAD} weight={700} color={valCol(dbVal)}>
            {dbVal === '—' ? '—' : `= ${dbVal}`}
          </Txt>
          <Txt x={720} y={760} anchor="middle" size={56} font={HEAD} weight={700} color={valCol(seVal)}>
            {seVal === '—' ? '—' : `= ${seVal}`}
          </Txt>
          {bad && (
            <g opacity={prog(f, c.disagree)} transform={`translate(520 725) scale(${1 + s1 * 0.2})`}>
              <Txt x={0} y={18} anchor="middle" size={60} font={HEAD} weight={700} color={C.bad}>
                ≠
              </Txt>
            </g>
          )}
          {bad && (
            <Txt x={520} y={830} anchor="middle" size={32} color={C.bad} op={prog(f, c.disagree + 15)}>
              they disagree forever
            </Txt>
          )}
        </g>
        {/* right panel */}
        {f >= c.cdc && (
          <g opacity={prog(f, c.cdc, 16)}>
            <line x1={1120} y1={455} x2={1180} y2={540} stroke={A_COL} strokeWidth={4} strokeDasharray="10 10" opacity={0.5} />
            <line x1={1280} y1={455} x2={1220} y2={540} stroke={B_COL} strokeWidth={4} strokeDasharray="10 10" opacity={0.5} />
            <Chip x={1120} y={420} label="A" color={A_COL} r={34} />
            <Chip x={1280} y={420} label="B" color={B_COL} r={34} />
            {[
              {x: 1120, t1: k0 + 35, lab: 'A', col: A_COL},
              {x: 1280, t1: k0 + 70, lab: 'B', col: B_COL},
            ].map((p) => {
              const q = along(f, p.t1 - 35, p.t1, p.x, 455, 1200, 540);
              return q.k > 0 && q.k < 1 ? <Chip key={p.lab} x={q.x} y={q.y} label={p.lab} color={p.col} r={22} /> : null;
            })}
            <SBox x={1050} y={540} w={300} h={130} color={good ? C.good : C.ink} hot={k0 + 35} />
            <Txt x={1200} y={583} anchor="middle" color={C.muted}>
              DATABASE
            </Txt>
            <Txt x={1200} y={650} anchor="middle" size={52} font={HEAD} weight={700} color={valCol(rDb)}>
              {rDb === '—' ? '—' : `= ${rDb}`}
            </Txt>
            <Wire x1={1355} y1={605} x2={1398} y2={605} at={k0 + 30} color={C.ink} width={5} />
            <Txt x={1405} y={550} color={C.blue}>
              CDC LOG
            </Txt>
            <LogStrip x={1410} y={570} labels={['1:A', '2:B']} times={[k0 + 40, k0 + 75]} cell={120} colors={[A_COL, B_COL]} read={f >= k0 + 190 ? 1 : f >= k0 + 140 ? 0 : undefined} />
            <Wire x1={1540} y1={648} x2={1540} y2={712} at={k0 + 110} color={C.ink} width={5} flow={good} period={40} />
            <SBox x={1390} y={720} w={330} h={110} color={good ? C.good : C.ink} hot={k0 + 140} />
            <Txt x={1460} y={788} color={C.muted}>
              SEARCH
            </Txt>
            <Txt x={1690} y={792} anchor="end" size={52} font={HEAD} weight={700} color={valCol(rSe)}>
              {rSe === '—' ? '—' : `= ${rSe}`}
            </Txt>
            {good && (
              <g transform={`translate(1200 760) scale(${1 + s2 * 0.15})`} opacity={prog(f, c.same)}>
                <Txt x={0} y={0} anchor="middle" size={34} color={C.good}>
                  ✓ same order,
                </Txt>
                <Txt x={0} y={44} anchor="middle" size={34} color={C.good}>
                  same result
                </Txt>
              </g>
            )}
          </g>
        )}
      </Overlay>
      <Box x={120} y={880} w={1680} h={110} at={c.xa} hot={c.xa} color={C.amber} bg={C.amberSoft} seed={2} style={{display: 'flex', alignItems: 'center', gap: 30}}>
        <T color={C.amber}>XA distributed transactions?</T>
        <B>possible, but slow and fragile under faults</B>
      </Box>
    </S13>
  );
};
