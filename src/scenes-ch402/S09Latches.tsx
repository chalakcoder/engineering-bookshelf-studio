import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, MONO, drift, prog, spot} from '../common';
import {Box, Chip, Ghost, KPage, Layer, LoopPacket, Panel, S402, Wire, cues, pulse} from './kit';

export const S09Latches: React.FC = () => {
  const c = cues(9);
  const frame = useCurrentFrame();
  const halfP = prog(frame, c.half, 18);
  const latched = frame >= c.latch;
  const wrong = frame >= c.half + 60 && !latched;
  // after the latch: T1 holds it for a while, then T2 gets in
  const cyc = latched ? (frame - c.latch) % 160 : 0;
  const t1Holds = latched && cyc < 90;
  const lsmP = prog(frame, c.lsmeasy, 18);
  const merge = lsmP > 0 ? prog(frame, c.lsmeasy + 60, 60) : 0;
  const swapped = frame >= c.lsmeasy + 130;
  const abbrP = prog(frame, c.abbr, 18);
  const sibP = prog(frame, c.sib, 18);
  const scanX = frame >= c.sib + 30 ? ((frame - c.sib - 30) % 120) / 120 : -1;
  return (
    <S402 n={9} kicker="B-trees · concurrency & tricks" title="Latches, and smarter B-trees">
      {/* threads */}
      <Box x={120} y={300} w={400} h={130} title="Thread 1" sub={latched ? (t1Holds ? 'holds latch' : 'done') : 'splitting page'} subColor={C.amber} color={C.amber} p={prog(frame, 8, 16)} s={spot(frame, c.half, 0.1)} bob={drift(frame, 0, 2)} />
      <Box
        x={120}
        y={470}
        w={400}
        h={130}
        title="Thread 2"
        sub={latched ? (t1Holds ? 'waiting…' : 'reads ✓') : wrong ? 'read garbage ✗' : 'reading page'}
        subColor={latched ? (t1Holds ? C.muted : C.good) : wrong ? C.bad : C.muted}
        color={C.blue}
        p={prog(frame, 20, 16)}
        s={spot(frame, c.half + 60, 0.1)}
        bob={drift(frame, 1, 2)}
      />
      <Layer>
        <Wire x1={520} y1={365} x2={700} y2={440} p={prog(frame, 30, 16)} color={C.amber} dots={1} period={50} />
        <Wire x1={520} y1={535} x2={700} y2={480} p={prog(frame, 40, 16)} color={latched && t1Holds ? C.line : C.blue} dots={latched && t1Holds ? 0 : 1} period={50} dash={latched && t1Holds} />
      </Layer>
      <KPage
        x={704}
        y={420}
        keys={frame >= c.half ? ['333', '334', '···'] : ['333', '335', '337']}
        cellW={130}
        h={96}
        label="page #87"
        color={wrong ? C.bad : C.blue}
        full={wrong}
        hot={frame >= c.half ? [1] : []}
        p={prog(frame, 10, 16)}
        s={Math.max(spot(frame, c.half, 0.1), spot(frame, c.latch, 0.1))}
      />
      <div
        style={{
          position: 'absolute',
          left: 704,
          top: 540,
          fontFamily: MONO,
          fontWeight: 600,
          fontSize: 30,
          color: '#fff',
          backgroundColor: latched ? (t1Holds ? C.amber : C.good) : C.bad,
          borderRadius: 12,
          padding: '6px 16px',
          opacity: latched ? 1 : halfP,
          transform: `scale(${1 + 0.06 * spot(frame, c.latch, 0)})`,
          boxShadow: latched ? `0 0 0 ${7 * pulse(frame, c.latch, 160)}px ${C.amber}44` : undefined,
        }}
      >
        {latched ? (t1Holds ? 'latch: exclusive (T1)' : 'latch: shared (T2)') : 'half-changed!'}
      </div>

      {/* LSM: no latch dance */}
      <Ghost x={1240} y={290} w={560} h={330} p={prog(frame, 20, 20)} gone={prog(frame, c.lsmeasy, 10)} label="LSM?" />
      <Panel x={1240} y={290} w={560} h={330} title="LSM: easier" color={C.good} p={lsmP} s={spot(frame, c.lsmeasy, 0.1)} dim={prog(frame, c.abbr, 20) * 0.35}>
        <div style={{position: 'relative', height: 200, marginTop: 10}}>
          {[0, 1, 2].map((k) => (
              <div key={k} style={{position: 'absolute', left: 0, top: k * 56, width: 220 - merge * 40, height: 44, borderRadius: 10, backgroundColor: C.amber, opacity: swapped ? 0.3 : 1 - merge * 0.4, color: '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 30, lineHeight: '44px', paddingLeft: 12, boxSizing: 'border-box'}}>
                seg {3 - k}
              </div>
            ))}
          <div style={{position: 'absolute', left: 250, top: 40, width: 250, height: 70, borderRadius: 12, backgroundColor: swapped ? C.good : 'transparent', border: `4px ${swapped ? 'solid' : 'dashed'} ${C.good}`, opacity: merge, color: swapped ? '#fff' : C.good, fontFamily: MONO, fontWeight: 600, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box'}}>
            {swapped ? 'merged' : 'merging…'}
          </div>
          <div style={{position: 'absolute', left: 250, top: 130, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, opacity: prog(frame, c.lsmeasy + 130, 16), whiteSpace: 'nowrap'}}>
            one-step swap
          </div>
        </div>
      </Panel>

      {/* abbreviated keys */}
      <Ghost x={120} y={660} w={840} h={310} p={prog(frame, 20, 20)} gone={prog(frame, c.abbr, 10)} label="trick 1" />
      <Panel x={120} y={660} w={840} h={310} title="Abbreviated keys" color={C.blue} p={abbrP} s={spot(frame, c.abbr, 0.1)} dim={prog(frame, c.sib, 20) * 0.3}>
        <div style={{position: 'relative', height: 200}}>
          <KPage x={0} y={20} keys={['Bangalore', 'Bhopal', 'Chennai', 'Delhi']} cellW={175} size={30} h={76} p={prog(frame, c.abbr + 20, 16)} dim={prog(frame, c.abbr + 120, 20) * 0.6} />
          <KPage x={0} y={120} keys={['Ba', 'Bh', 'C', 'D', 'Gu', 'Hy', 'J', 'K']} cellW={70} size={30} h={76} color={C.good} cellBg={C.goodSoft} p={prog(frame, c.abbr + 110, 16)} s={spot(frame, c.abbr + 110, 0.1)} />
        </div>
      </Panel>
      <div style={{position: 'absolute', left: 700, top: 682, opacity: prog(frame, c.abbr + 170, 16), transform: `scale(${1 + 0.06 * spot(frame, c.abbr + 170, 0)})`}}>
        <Chip color={C.good} bg={C.goodSoft} size={30}>2× pointers</Chip>
      </div>

      {/* sibling pointers */}
      <Ghost x={1000} y={660} w={800} h={310} p={prog(frame, 20, 20)} gone={prog(frame, c.sib, 10)} label="trick 2" />
      <Panel x={1000} y={660} w={800} h={310} title="Sibling pointers" color={C.amber} p={sibP} s={spot(frame, c.sib, 0.1)} />
      <Layer>
        <Wire x1={1240} y1={863} x2={1294} y2={863} p={prog(frame, c.sib + 10, 12)} color={C.amber} dots={0} width={5} />
        <Wire x1={1496} y1={863} x2={1550} y2={863} p={prog(frame, c.sib + 18, 12)} color={C.amber} dots={0} width={5} />
      </Layer>
      {[0, 1, 2].map((k) => {
        const keys = [
          ['250', '251'],
          ['255', '262'],
          ['270', '281'],
        ][k];
        const cell = scanX >= 0 ? Math.floor(scanX * 6) : -1;
        const hl = cell >= k * 2 && cell < k * 2 + 2 ? cell - k * 2 : undefined;
        return <KPage key={k} x={1040 + k * 256} y={820} keys={keys} cellW={80} size={30} h={86} p={sibP} hl={hl} hlColor={C.amber} />;
      })}
      <div style={{position: 'absolute', left: 1040, top: 745, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, opacity: prog(frame, c.sib + 30, 16)}}>range scan, no trip back up</div>
      {scanX >= 0 && <LoopPacket x1={1040} y1={930} x2={1760} y2={930} from={c.sib + 30} period={120} color={C.amber} label="scan →" />}
    </S402>
  );
};
