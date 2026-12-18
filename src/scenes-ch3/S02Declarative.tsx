import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, Reveal, prog} from '../common';
import {Code, Label, Mono, S3, cues} from './kit';

const STEPS = ['open the orders list', 'loop over every row', "if status == 'late', keep it", 'sort the kept rows', 'return the first 10'];
const DECIDES = ['which index?', 'which join method?', 'what order?', 'how many cores?'];

export const S02Declarative: React.FC = () => {
  const c = cues(2);
  const frame = useCurrentFrame();
  return (
    <S3 n={2} kicker="Query languages" title="Say what, not how">
      <Reveal at={c.imp} style={{position: 'absolute', left: 120, top: 300, width: 780}}>
        <Card style={{padding: 32, height: 560, boxSizing: 'border-box'}}>
          <Mono color={C.amber}>IMPERATIVE · PYTHON, JAVA</Mono>
          <Label size={46} style={{marginTop: 6}}>You write the steps</Label>
          <div style={{marginTop: 20}}>
            {STEPS.map((s, i) => (
              <div key={s} style={{display: 'flex', gap: 18, alignItems: 'center', height: 70, opacity: prog(frame, c.imp + 20 + i * 14)}}>
                <div style={{width: 46, height: 46, borderRadius: 23, backgroundColor: C.amberSoft, color: C.amber, fontWeight: 700, fontSize: 28, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{i + 1}</div>
                <div style={{fontSize: 34}}>{s}</div>
              </div>
            ))}
          </div>
        </Card>
      </Reveal>
      <Reveal at={c.dec} style={{position: 'absolute', left: 960, top: 300, width: 840}}>
        <Card style={{padding: 32, height: 560, boxSizing: 'border-box'}}>
          <Mono color={C.blue}>DECLARATIVE · SQL</Mono>
          <Label size={46} style={{marginTop: 6}}>You describe the result</Label>
          <Code size={32} style={{marginTop: 20}} lines={['SELECT * FROM orders', "WHERE status = 'late'", 'ORDER BY due LIMIT 10;']} />
          <div style={{marginTop: 26, opacity: prog(frame, c.opt)}}>
            <Mono color={C.good}>THE QUERY OPTIMIZER DECIDES</Mono>
            <div style={{display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 12}}>
              {DECIDES.map((d, i) => (
                <span key={d} style={{fontSize: 30, fontWeight: 600, color: C.good, backgroundColor: C.goodSoft, borderRadius: 12, padding: '6px 16px', opacity: prog(frame, c.opt + 15 + i * 10)}}>
                  {d}
                </span>
              ))}
            </div>
          </div>
        </Card>
      </Reveal>
      <Reveal at={c.faster} style={{position: 'absolute', left: 120, right: 120, top: 900, textAlign: 'center'}}>
        <Label size={44} color={C.blue}>The database gets faster, and your query doesn't change.</Label>
      </Reveal>
    </S3>
  );
};
