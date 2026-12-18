import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, Reveal, prog} from '../common';
import {Label, MiniTable, Mono, S4, cues} from './kit';

const KINDS = [
  {k: 'where', tag: 'CLUSTERED', t: 'Row lives inside the index', ex: 'MySQL InnoDB', c: C.blue},
  {k: 'where2', tag: 'HEAP FILE', t: 'Index points to a separate heap', ex: 'Postgres', c: C.amber},
  {k: 'cover', tag: 'COVERING', t: 'A few columns copied in', ex: 'some queries skip the table', c: C.good},
];

export const S08Secondary: React.FC = () => {
  const c = cues(8);
  const frame = useCurrentFrame();
  const at = (k: string) => (k === 'where2' ? c.where + 50 : c[k]);
  return (
    <S4 n={8} kicker="Secondary indexes" title="More than one way in">
      <Reveal at={c.more} style={{position: 'absolute', left: 120, top: 300}}>
        <MiniTable
          name="orders (primary key: id)"
          width={560}
          size={28}
          rows={[
            ['101', 'user 7', '₹520'],
            ['102', 'user 3', '₹90'],
            ['103', 'user 7', '₹1,240'],
            ['104', 'user 3', '₹310'],
          ]}
          highlight={(r) => (prog(frame, c.sec + 30) > 0.5 && (r === 1 || r === 3) ? C.amberSoft : undefined)}
        />
      </Reveal>
      <Reveal at={c.sec} style={{position: 'absolute', left: 760, top: 300, width: 1040}}>
        <MiniTable name="secondary index on user_id" color={C.amber} width={620} size={28} rows={[['user 3', '→ 102, 104'], ['user 7', '→ 101, 103']]} />
        <div style={{fontSize: 30, color: C.muted, marginTop: 14}}>Secondary keys aren't unique, so each maps to a list of rows</div>
      </Reveal>
      <div style={{position: 'absolute', left: 120, top: 560, display: 'flex', gap: 30}}>
        {KINDS.map((k) => (
          <Reveal key={k.k} at={at(k.k)}>
            <Card style={{padding: 26, width: 540, height: 230, boxSizing: 'border-box', borderTop: `10px solid ${k.c}`}}>
              <Mono color={k.c}>{k.tag}</Mono>
              <Label size={38} style={{marginTop: 6}}>{k.t}</Label>
              <div style={{fontSize: 28, color: C.muted, marginTop: 8}}>{k.ex}</div>
            </Card>
          </Reveal>
        ))}
      </div>
      <Reveal at={c.mem} style={{position: 'absolute', left: 120, top: 840, width: 1680}}>
        <Card style={{padding: '20px 30px'}}>
          <Label size={36}>
            In-memory DBs: fast mainly because they <span style={{color: C.blue}}>skip encoding data into disk formats</span>
          </Label>
        </Card>
      </Reveal>
    </S4>
  );
};
