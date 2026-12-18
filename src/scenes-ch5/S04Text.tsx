import React from 'react';
import {C, Card, MONO, Reveal} from '../common';
import {Code, Label, Mono, S5, cues} from './kit';

const Issue: React.FC<{at: number; tag: string; title: string; ex: string; color?: string}> = ({at, tag, title, ex, color = C.bad}) => (
  <Reveal at={at} dx={40} dy={0}>
    <Card style={{padding: '18px 26px', width: 960, boxSizing: 'border-box', borderLeft: `10px solid ${color}`}}>
      <div style={{display: 'flex', alignItems: 'baseline', gap: 18}}>
        <Mono color={color} size={26}>
          {tag}
        </Mono>
        <Label size={34}>{title}</Label>
      </div>
      <div style={{fontFamily: MONO, fontSize: 26, color: C.muted, marginTop: 6}}>{ex}</div>
    </Card>
  </Reveal>
);

export const S04Text: React.FC = () => {
  const c = cues(4);
  return (
    <S5 n={4} kicker="Textual formats" title="JSON, XML and CSV">
      <Reveal at={c.reach} style={{position: 'absolute', left: 120, top: 300}}>
        <Code
          size={28}
          lines={['{', '  "id": 9007199254740993,', '  "name": "Priya",', '  "photo": "iVBORw0KGgo…",', '  "city": "Pune"', '}']}
          style={{width: 560}}
        />
        <div style={{marginTop: 22, display: 'flex', gap: 14, flexWrap: 'wrap', width: 600}}>
          {['readable', 'every language', 'great for public APIs'].map((t) => (
            <span key={t} style={{fontSize: 28, fontWeight: 600, color: C.good, backgroundColor: C.goodSoft, borderRadius: 12, padding: '8px 16px'}}>
              ✓ {t}
            </span>
          ))}
        </div>
      </Reveal>
      <div style={{position: 'absolute', left: 840, top: 300, display: 'flex', flexDirection: 'column', gap: 18}}>
        <Issue at={c.num} tag="NUMBERS" title="Integer or float? JSON can't say" ex="JavaScript reads 9007199254740993 as …992 (past 2^53)" />
        <Issue at={c.b64} tag="BINARY" title="Bytes must be base64 text" ex="a 3 MB photo becomes 4 MB" color={C.amber} />
        <Issue at={c.schema} tag="SCHEMA" title="Optional, and complex to use" ex="JSON Schema / XML Schema: many apps skip them" color={C.amber} />
        <Issue at={c.csv} tag="CSV" title="No schema at all" ex={'42,Pune, India,7  ← one stray comma shifts every column'} />
      </div>
    </S5>
  );
};
