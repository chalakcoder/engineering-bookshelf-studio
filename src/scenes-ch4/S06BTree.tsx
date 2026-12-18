import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, MONO, Reveal, prog} from '../common';
import {Label, Mono, S4, cues} from './kit';

const Page: React.FC<{keys: string[]; hot?: number; x: number; y: number; w: number; lit: boolean}> = ({keys, hot, x, y, w, lit}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, display: 'flex', border: `4px solid ${lit ? C.amber : C.ink}`, borderRadius: 12, overflow: 'hidden', backgroundColor: '#fff', fontFamily: MONO, fontSize: 26}}>
    {keys.map((k, i) => (
      <div key={i} style={{flex: 1, textAlign: 'center', padding: '8px 0', borderLeft: i ? `2px solid ${C.line}` : undefined, backgroundColor: lit && hot === i ? C.amber : undefined, color: lit && hot === i ? '#fff' : C.ink, fontWeight: lit && hot === i ? 700 : 400}}>
        {k}
      </div>
    ))}
  </div>
);

export const S06BTree: React.FC = () => {
  const c = cues(6);
  const frame = useCurrentFrame();
  const l1 = frame >= c.find + 15;
  const l2 = frame >= c.find + 35;
  const l3 = frame >= c.find + 55;
  return (
    <S4 n={6} kicker="B-trees" title="B-trees: pages in a balanced tree">
      <Reveal at={c.pages} style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080}}>
        <div style={{position: 'absolute', left: 120, top: 300}}>
          <Mono>LOOKING UP KEY 251 · PAGES OF 4–16 KB</Mono>
        </div>
        <Page x={420} y={360} w={460} keys={['100', '200', '→', '300', '400']} hot={2} lit={l1} />
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <line x1={650} y1={412} x2={650} y2={490} stroke={l2 ? C.amber : C.muted} strokeWidth={4} />
          <line x1={650} y1={542} x2={l3 ? 650 : 650} y2={620} stroke={l3 ? C.amber : C.muted} strokeWidth={4} />
          <line x1={520} y1={542} x2={300} y2={620} stroke={C.muted} strokeWidth={3} />
          <line x1={780} y1={542} x2={1000} y2={620} stroke={C.muted} strokeWidth={3} />
        </svg>
        <Page x={420} y={490} w={460} keys={['210', '230', '250', '→', '270']} hot={3} lit={l2} />
        <Page x={140} y={620} w={320} keys={['230', '238', '245']} lit={false} />
        <Page x={490} y={620} w={320} keys={['250', '251', '255']} hot={1} lit={l3} />
        <Page x={840} y={620} w={320} keys={['262', '270', '281']} lit={false} />
      </Reveal>
      <Reveal at={c.depth} style={{position: 'absolute', left: 1240, top: 300, width: 560}}>
        <Card style={{padding: 26}}>
          <Mono color={C.blue}>HOW SHALLOW?</Mono>
          <div style={{fontFamily: MONO, fontSize: 30, marginTop: 10, lineHeight: 1.5}}>
            4 KB pages
            <br />× 500 children each
            <br />× 4 levels
          </div>
          <Label size={48} color={C.blue} style={{marginTop: 6}}>
            ≈ 250 TB
          </Label>
        </Card>
      </Reveal>
      <Reveal at={c.split} style={{position: 'absolute', left: 1240, top: 620, width: 560}}>
        <Card style={{padding: 26}}>
          <Mono color={C.amber}>PAGE FULL → SPLIT</Mono>
          <div style={{fontFamily: MONO, fontSize: 26, marginTop: 10}}>[333 335 337 340 344] + 334</div>
          <div style={{fontFamily: MONO, fontSize: 26, marginTop: 6, color: C.good, opacity: prog(frame, c.split + 30)}}>→ [333 334 335] [337 340 344]</div>
        </Card>
      </Reveal>
      <Reveal at={c.wal} style={{position: 'absolute', left: 120, top: 790, width: 1060}}>
        <Card style={{padding: 26, borderColor: C.good}}>
          <Mono color={C.good}>CRASH SAFETY · WRITE-AHEAD LOG</Mono>
          <Label size={36} style={{marginTop: 6}}>Every change is appended to the WAL before pages are touched</Label>
        </Card>
      </Reveal>
      <div style={{position: 'absolute', left: 120, top: 720, fontFamily: MONO, fontSize: 26, color: C.amber, opacity: prog(frame, c.find + 60)}}>3 page reads → found 251</div>
    </S4>
  );
};
