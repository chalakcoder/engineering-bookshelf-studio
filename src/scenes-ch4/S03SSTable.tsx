import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, MONO, Reveal, prog} from '../common';
import {Label, Mono, S4, cues} from './kit';

const LOG = [
  ['0', '12,London'],
  ['18', '42,SF v1'],
  ['34', '7,Pune'],
  ['48', '42,SF v2'],
];
const BLOCKS = [
  {head: 'handbag', keys: ['handbag', 'handball', 'handbook']},
  {head: 'handcuffs', keys: ['handcuffs', 'handful', 'handiwork']},
  {head: 'handsome', keys: ['handsome', 'handstand', 'handwork']},
];

export const S03SSTable: React.FC = () => {
  const c = cues(3);
  const frame = useCurrentFrame();
  const find = prog(frame, c.find + 10, 20);
  return (
    <S4 n={3} kicker="Log-structured storage" title="Hash maps, then sorted files">
      <Reveal at={c.hash} style={{position: 'absolute', left: 120, top: 300, width: 760}}>
        <Card style={{padding: 28, height: 600, boxSizing: 'border-box'}}>
          <Mono color={C.amber}>IDEA 1 · HASH MAP IN MEMORY</Mono>
          <div style={{display: 'flex', gap: 30, marginTop: 20, alignItems: 'center'}}>
            <div style={{fontFamily: MONO, fontSize: 28, backgroundColor: C.amberSoft, border: `3px solid ${C.amber}`, borderRadius: 14, padding: 16, lineHeight: 1.6}}>
              <div style={{fontSize: 20, color: C.amber, fontWeight: 600}}>RAM</div>
              12 → 0<br />7 → 34<br />42 → 48
            </div>
            <div style={{fontFamily: MONO, fontSize: 26, border: `3px solid ${C.line}`, borderRadius: 14, padding: 16, lineHeight: 1.6, flex: 1}}>
              <div style={{fontSize: 20, color: C.muted, fontWeight: 600}}>DISK · byte offset</div>
              {LOG.map(([o, v]) => (
                <div key={o}>
                  <span style={{color: C.muted, display: 'inline-block', width: 54}}>{o}</span>
                  {v}
                </div>
              ))}
            </div>
          </div>
          <div style={{marginTop: 18, fontSize: 32, fontWeight: 700, color: C.good, opacity: prog(frame, c.jump)}}>✓ reads: one jump</div>
          <div style={{marginTop: 8, fontSize: 32, fontWeight: 700, color: C.bad, opacity: prog(frame, c.but)}}>✗ every key must fit in RAM</div>
          <div style={{marginTop: 8, fontSize: 32, fontWeight: 700, color: C.bad, opacity: prog(frame, c.but + 25)}}>✗ no range queries</div>
        </Card>
      </Reveal>
      <Reveal at={c.sorted} style={{position: 'absolute', left: 940, top: 300, width: 860}}>
        <Card style={{padding: 28, height: 600, boxSizing: 'border-box'}}>
          <Mono color={C.good}>IDEA 2 · SSTABLE: SORTED BY KEY</Mono>
          <div style={{display: 'flex', gap: 24, marginTop: 20}}>
            <div style={{fontFamily: MONO, fontSize: 24, backgroundColor: C.goodSoft, border: `3px solid ${C.good}`, borderRadius: 14, padding: 14, lineHeight: 2.3, opacity: prog(frame, c.sparse)}}>
              <div style={{fontSize: 20, color: C.good, fontWeight: 600, lineHeight: 1.4}}>sparse index</div>
              {BLOCKS.map((b, i) => (
                <div key={b.head} style={{color: i === 1 && find > 0 ? C.bad : C.ink, fontWeight: i === 1 && find > 0 ? 700 : 400}}>
                  {b.head} →
                </div>
              ))}
            </div>
            <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 12}}>
              {BLOCKS.map((b, i) => (
                <div key={b.head} style={{border: `3px solid ${i === 1 && find > 0 ? C.bad : C.line}`, borderRadius: 12, padding: '8px 14px', fontFamily: MONO, fontSize: 24, display: 'flex', gap: 14, flexWrap: 'wrap'}}>
                  {b.keys.map((k) => (
                    <span key={k} style={{backgroundColor: k === 'handiwork' && find > 0.5 ? C.bad : undefined, color: k === 'handiwork' && find > 0.5 ? '#fff' : C.ink, borderRadius: 6, padding: '0 6px'}}>
                      {k}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <div style={{marginTop: 26, opacity: prog(frame, c.find)}}>
            <Label size={34}>Find “handiwork”: jump to “handcuffs”, scan one small block</Label>
          </div>
          <div style={{marginTop: 14, fontSize: 32, fontWeight: 700, color: C.good, opacity: prog(frame, c.find + 40)}}>✓ few keys in RAM · ✓ range scans work</div>
        </Card>
      </Reveal>
    </S4>
  );
};
