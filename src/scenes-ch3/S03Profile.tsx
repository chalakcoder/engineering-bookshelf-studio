import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, Pill, Reveal, prog} from '../common';
import {Code, Label, MiniTable, Mono, S3, cues} from './kit';

const TABLES: {name: string; rows: string[][]}[] = [
  {name: 'users', rows: [['77', 'Meera Rao']]},
  {name: 'positions', rows: [['77', 'Data Eng · Tata'], ['77', 'Design Eng · L&T']]},
  {name: 'education', rows: [['77', 'B.E. Mech · COEP']]},
  {name: 'contact_info', rows: [['77', 'meera.dev']]},
];

export const S03Profile: React.FC = () => {
  const c = cues(3);
  const frame = useCurrentFrame();
  return (
    <S3 n={3} kicker="Relational vs document" title="One profile, two shapes">
      <Reveal at={c.rel} style={{position: 'absolute', left: 120, top: 295, width: 800}}>
        <Mono color={C.blue}>RELATIONAL · 4 TABLES</Mono>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 18, marginTop: 14}}>
          {TABLES.map((t, i) => (
            <div key={t.name} style={{opacity: prog(frame, c.rel + 10 + i * 10)}}>
              <MiniTable name={t.name} rows={t.rows} width={380} firstCol={56} />
            </div>
          ))}
        </div>
        <div style={{marginTop: 18, opacity: prog(frame, c.rel + 60)}}>
          <Label size={38} color={C.amber}>Load profile = 4 lookups or a multi-way join</Label>
        </div>
      </Reveal>
      <Reveal at={c.doc} style={{position: 'absolute', left: 980, top: 295, width: 820}}>
        <Mono color={C.good}>DOCUMENT · 1 JSON TREE</Mono>
        <Code
          size={25}
          style={{marginTop: 14}}
          lines={['{ "user_id": 77, "name": "Meera Rao",', '  "positions": [', '    {"title": "Data Eng", "org": "Tata"},', '    {"title": "Design Eng", "org": "L&T"} ],', '  "education": [{"school": "COEP"}],', '  "contact": {"site": "meera.dev"} }']}
        />
        <div style={{marginTop: 18, opacity: prog(frame, c.doc + 40)}}>
          <Label size={38} color={C.good}>Load profile = 1 read, stored together</Label>
        </div>
      </Reveal>
      <Reveal at={c.fits} style={{position: 'absolute', left: 120, top: 760}}>
        <Pill color={C.good} bg={C.goodSoft} style={{fontSize: 36}}>
          Tree of one-to-many, loaded whole → document fits
        </Pill>
      </Reveal>
      <Reveal at={c.orm} style={{position: 'absolute', left: 120, top: 860, width: 1680}}>
        <Card style={{padding: '20px 30px', display: 'flex', alignItems: 'center', gap: 30}}>
          <Label size={36}>ORM: objects ⇄ rows</Label>
          <div style={{fontSize: 32, color: C.bad, fontWeight: 600}}>⚠ the N+1 trap: 1 query for comments + 1 per author</div>
        </Card>
      </Reveal>
    </S3>
  );
};
