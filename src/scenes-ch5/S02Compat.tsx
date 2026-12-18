import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, MONO, Reveal, prog} from '../common';
import {Chip, Label, Mono, S5, V, cues} from './kit';

const Flow: React.FC<{data: 1 | 2; code: 1 | 2}> = ({data, code}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 22, fontSize: 32}}>
    <div style={{border: `3px dashed ${C.muted}`, borderRadius: 12, padding: '10px 18px', display: 'flex', gap: 12, alignItems: 'center'}}>
      data <V v={data} />
    </div>
    <div style={{fontSize: 44, color: C.muted}}>→</div>
    <div style={{border: `3px solid ${C.ink}`, borderRadius: 12, padding: '10px 18px', display: 'flex', gap: 12, alignItems: 'center'}}>
      code <V v={code} />
    </div>
  </div>
);

export const S02Compat: React.FC = () => {
  const c = cues(2);
  const frame = useCurrentFrame();
  const upgraded = Math.floor(prog(frame, c.both, 90) * 3);
  return (
    <S5 n={2} kicker="Compatibility" title="Compatible in both directions">
      <div style={{position: 'absolute', left: 120, top: 310, display: 'flex', gap: 30}}>
        <Reveal at={c.back}>
          <Card style={{padding: 32, width: 825, height: 360, boxSizing: 'border-box', borderTop: `10px solid ${C.blue}`}}>
            <Mono color={C.blue}>BACKWARD COMPATIBLE</Mono>
            <Label size={44}>New code reads old data</Label>
            <Flow data={1} code={2} />
            <Chip color={C.good} bg={C.goodSoft} style={{marginTop: 24, opacity: prog(frame, c.easy)}}>
              ✓ usually easy: you know the old format
            </Chip>
          </Card>
        </Reveal>
        <Reveal at={c.fwd}>
          <Card style={{padding: 32, width: 825, height: 360, boxSizing: 'border-box', borderTop: `10px solid ${C.amber}`}}>
            <Mono color={C.amber}>FORWARD COMPATIBLE</Mono>
            <Label size={44}>Old code reads new data</Label>
            <Flow data={2} code={1} />
            <Chip color={C.bad} bg={C.badSoft} style={{marginTop: 24, opacity: prog(frame, c.harder)}}>
              ⚠ harder: must ignore fields it has never seen
            </Chip>
          </Card>
        </Reveal>
      </div>
      <Reveal at={c.both} style={{position: 'absolute', left: 120, top: 720, width: 1680}}>
        <Mono>ROLLING UPGRADE · ONE NODE AT A TIME</Mono>
        <div style={{display: 'flex', gap: 24, marginTop: 18, alignItems: 'center'}}>
          {[0, 1, 2, 3, 4].map((i) => {
            const v2 = i < upgraded;
            return (
              <div key={i} style={{width: 170, height: 110, borderRadius: 18, backgroundColor: v2 ? C.amber : C.blue, color: '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 36, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                node {i + 1}
                <br />
                {v2 ? 'v2' : 'v1'}
              </div>
            );
          })}
          <div style={{marginLeft: 30, fontFamily: MONO, fontSize: 32, fontWeight: 600, color: C.ink, lineHeight: 1.4}}>
            v1 + v2 share data
            <br />
            <span style={{color: C.blue}}>→ need both directions</span>
          </div>
        </div>
      </Reveal>
    </S5>
  );
};
