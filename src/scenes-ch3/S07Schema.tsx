import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, HEAD, Reveal, prog} from '../common';
import {Code, Label, Mono, S3, cues} from './kit';

const Flow: React.FC<{steps: string[]; color: string; at: number}> = ({steps, color, at}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{marginTop: 16}}>
      {steps.map((s, i) => (
        <div key={s} style={{opacity: prog(frame, at + i * 14)}}>
          {i ? <div style={{fontSize: 30, color: C.muted, marginLeft: 20}}>↓</div> : null}
          <div style={{fontSize: 32, fontWeight: 600, border: `3px solid ${color}`, borderRadius: 12, padding: '8px 18px', display: 'inline-block'}}>{s}</div>
        </div>
      ))}
    </div>
  );
};

export const S07Schema: React.FC = () => {
  const c = cues(7);
  const frame = useCurrentFrame();
  const strike = prog(frame, c.myth + 40, 15);
  const meet = prog(frame, c.conv + 10, 40);
  return (
    <S3 n={7} kicker="Schema" title="Schema on write, or on read?">
      <Reveal at={c.myth} style={{position: 'absolute', left: 120, top: 292, display: 'flex', gap: 30, alignItems: 'center'}}>
        <div style={{position: 'relative', fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: C.muted}}>
          “schemaless”
          <div style={{position: 'absolute', left: -4, top: '52%', height: 6, width: `${strike * 106}%`, backgroundColor: C.bad}} />
        </div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: C.blue, opacity: prog(frame, c.when)}}>→ the schema exists; the question is when it's checked</div>
      </Reveal>
      <Reveal at={c.write} style={{position: 'absolute', left: 120, top: 380, width: 800}}>
        <Card style={{padding: 28, height: 440, boxSizing: 'border-box'}}>
          <Mono color={C.blue}>SCHEMA-ON-WRITE · RELATIONAL</Mono>
          <Label size={38} style={{marginTop: 4}}>Like static typing</Label>
          <Flow at={c.write + 20} color={C.blue} steps={['app writes a row', 'DB checks it against the schema', 'every row has the same shape']} />
        </Card>
      </Reveal>
      <Reveal at={c.read} style={{position: 'absolute', left: 1000, top: 380, width: 800}}>
        <Card style={{padding: 28, height: 440, boxSizing: 'border-box'}}>
          <Mono color={C.amber}>SCHEMA-ON-READ · DOCUMENT</Mono>
          <Label size={38} style={{marginTop: 4}}>Like dynamic typing</Label>
          <Flow at={c.read + 20} color={C.amber} steps={['app writes any JSON', 'reader handles old + new formats']} />
          <Code size={24} style={{marginTop: 16, opacity: prog(frame, c.read + 60)}} lines={['if (!doc.first_name)', '  doc.first_name = doc.name.split(" ")[0]']} />
        </Card>
      </Reveal>
      <div style={{position: 'absolute', left: 120, top: 860, width: 1680, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24, opacity: prog(frame, c.conv)}}>
        <div style={{transform: `translateX(${(1 - meet) * -120}px)`, fontSize: 34, fontWeight: 700, color: C.blue, backgroundColor: C.blueSoft, borderRadius: 14, padding: '10px 22px'}}>Relational + JSON columns →</div>
        <Label size={36} style={{opacity: meet}}>converging</Label>
        <div style={{transform: `translateX(${(1 - meet) * 120}px)`, fontSize: 34, fontWeight: 700, color: C.amber, backgroundColor: C.amberSoft, borderRadius: 14, padding: '10px 22px'}}>← Document + joins</div>
      </div>
      <Reveal at={c.neither} style={{position: 'absolute', left: 120, top: 950, width: 1680, textAlign: 'center'}}>
        <Label size={34} color={C.muted}>Neither wins: pick what fits your data</Label>
      </Reveal>
    </S3>
  );
};
