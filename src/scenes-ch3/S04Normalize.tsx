import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, Reveal, prog} from '../common';
import {Label, MiniTable, Mono, S3, cues} from './kit';

const PEOPLE = ['Meera', 'Arjun', 'Sara'];

export const S04Normalize: React.FC = () => {
  const c = cues(4);
  const frame = useCurrentFrame();
  const renamed = frame >= c.rename + 15;
  // Copies update one at a time; the crash stops the last one.
  const copyDone = (i: number) => frame >= c.crash + 10 + i * 20 && i < 2;
  const crashed = frame >= c.crash + 55;
  const green = C.goodSoft;
  return (
    <S3 n={4} kicker="Normalization" title="Store an ID, or copy the text?">
      <Reveal at={c.id} style={{position: 'absolute', left: 120, top: 300, width: 800}}>
        <Card style={{padding: 30, height: 520, boxSizing: 'border-box'}}>
          <Mono color={C.blue}>NORMALIZED · STORE AN ID</Mono>
          <div style={{display: 'flex', gap: 30, marginTop: 20, alignItems: 'center'}}>
            <MiniTable name="people" width={330} size={28} rows={PEOPLE.map((p) => [p, 'region 7'])} />
            <div style={{fontSize: 50, color: C.muted}}>→</div>
            <MiniTable name="regions" width={300} size={28} rows={[['7', renamed ? 'Mumbai' : 'Bombay']]} highlight={() => (renamed ? green : undefined)} />
          </div>
          <div style={{marginTop: 30, fontSize: 34, lineHeight: 1.45}}>
            <div style={{color: C.good, fontWeight: 700}}>✓ rename = change one row</div>
            <div style={{color: C.muted}}>✗ reads need a join or lookup</div>
          </div>
        </Card>
      </Reveal>
      <Reveal at={c.copy} style={{position: 'absolute', left: 1000, top: 300, width: 800}}>
        <Card style={{padding: 30, height: 520, boxSizing: 'border-box'}}>
          <Mono color={C.amber}>DENORMALIZED · COPY THE TEXT</Mono>
          <div style={{marginTop: 20}}>
            <MiniTable
              name="people"
              width={420}
              size={28}
              rows={PEOPLE.map((p, i) => [p, copyDone(i) ? 'Mumbai' : 'Bombay'])}
              highlight={(r, col) => (col === 1 ? (copyDone(r) ? green : r === 2 && crashed ? C.badSoft : undefined) : undefined)}
            />
          </div>
          <div style={{marginTop: 14, fontFamily: 'inherit', fontSize: 34, fontWeight: 700, color: C.bad, opacity: crashed ? 1 : 0}}>⚡ crash: copies now disagree</div>
          <div style={{marginTop: 10, fontSize: 34, lineHeight: 1.45}}>
            <div style={{color: C.good, fontWeight: 700}}>✓ reads: nothing to look up</div>
            <div style={{color: C.muted}}>✗ rename = touch every copy</div>
          </div>
        </Card>
      </Reveal>
      <Reveal at={c.derived} style={{position: 'absolute', left: 120, right: 120, top: 870, textAlign: 'center', opacity: prog(frame, c.derived)}}>
        <Label size={44}>
          Denormalized data = <span style={{color: C.amber}}>derived data</span>: it needs a process to keep it in sync
        </Label>
      </Reveal>
    </S3>
  );
};
