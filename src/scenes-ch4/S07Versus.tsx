import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, Reveal, prog} from '../common';
import {Label, Mono, S4, cues} from './kit';

const BARS: {label: string; parts: [string, number, string][]}[] = [
  {label: 'App write', parts: [['value', 1, C.ink]]},
  {label: 'B-tree', parts: [['WAL', 1, C.amber], ['whole page rewritten', 4, C.bad]]},
  {label: 'LSM-tree', parts: [['log', 1, C.blue], ['flush', 1, C.blue], ['compact', 1, C.good], ['compact', 1, C.good]]},
];

export const S07Versus: React.FC = () => {
  const c = cues(7);
  const frame = useCurrentFrame();
  const amp = prog(frame, c.amp, 30);
  return (
    <S4 n={7} kicker="Showdown" title="B-tree vs LSM-tree">
      <div style={{position: 'absolute', left: 120, top: 300, display: 'flex', gap: 30}}>
        <Reveal at={c.rule}>
          <Card style={{padding: 26, width: 825, boxSizing: 'border-box', borderTop: `10px solid ${C.blue}`}}>
            <Mono color={C.blue}>LSM-TREE</Mono>
            <Label size={44}>Best for write-heavy work</Label>
            <div style={{fontSize: 30, marginTop: 10, color: C.muted, opacity: prog(frame, c.seq)}}>Sequential writes in big chunks: kinder to SSDs</div>
          </Card>
        </Reveal>
        <Reveal at={c.rule + 25}>
          <Card style={{padding: 26, width: 825, boxSizing: 'border-box', borderTop: `10px solid ${C.amber}`}}>
            <Mono color={C.amber}>B-TREE</Mono>
            <Label size={44}>Best for read-heavy work</Label>
            <div style={{fontSize: 30, marginTop: 10, color: C.muted, opacity: prog(frame, c.pages)}}>Rewrites a whole page, even for a tiny change</div>
          </Card>
        </Reveal>
      </div>
      <Reveal at={c.amp} style={{position: 'absolute', left: 120, top: 540, width: 1680}}>
        <Mono>WRITE AMPLIFICATION · ONE APP WRITE, MANY DISK WRITES (ILLUSTRATIVE)</Mono>
        {BARS.map((b) => (
          <div key={b.label} style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 16}}>
            <div style={{width: 200, fontSize: 32, fontWeight: 700}}>{b.label}</div>
            <div style={{display: 'flex', gap: 6}}>
              {b.parts.map(([n, w, col], i) => (
                <div key={i} style={{width: w * 150 * amp, height: 56, backgroundColor: col, borderRadius: 8, color: '#fff', fontSize: 24, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', whiteSpace: 'nowrap'}}>
                  {n}
                </div>
              ))}
            </div>
          </div>
        ))}
      </Reveal>
      <Reveal at={c.stall} style={{position: 'absolute', left: 120, top: 830, display: 'flex', gap: 20}}>
        <span style={{fontSize: 32, fontWeight: 600, color: C.bad, backgroundColor: C.badSoft, borderRadius: 12, padding: '10px 20px'}}>⚠ LSM: stalls if compaction falls behind</span>
        <span style={{fontSize: 32, fontWeight: 600, color: C.bad, backgroundColor: C.badSoft, borderRadius: 12, padding: '10px 20px', opacity: prog(frame, c.stall + 20)}}>⚠ B-tree: pages fragment over time</span>
      </Reveal>
      <Reveal at={c.test} style={{position: 'absolute', left: 120, top: 920}}>
        <Label size={40} color={C.blue}>Benchmark with your own workload.</Label>
      </Reveal>
    </S4>
  );
};
