import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, MONO, Reveal, prog} from '../common';
import {Bytes, Label, Mono, S5, cues} from './kit';

const ROWS: {w: string; r: string; note: string; col: string; at: 'reader' | 'extra'}[] = [
  {w: 'user_name', r: 'user_name', note: 'matched by name', col: C.good, at: 'reader'},
  {w: 'favorite_number', r: '—', note: 'not in reader: ignored', col: C.muted, at: 'extra'},
  {w: 'interests', r: 'interests', note: 'matched by name', col: C.good, at: 'reader'},
  {w: '—', r: 'city', note: 'missing: default null', col: C.amber, at: 'extra'},
];

export const S07Avro: React.FC = () => {
  const c = cues(7);
  const frame = useCurrentFrame();
  return (
    <S5 n={7} kicker="Avro" title="Avro: writer vs reader schema">
      <Reveal at={c.values} style={{position: 'absolute', left: 120, top: 300, width: 1680}}>
        <Card style={{padding: 24}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 30}}>
            <Mono color={C.blue}>NO TAGS · VALUES BACK TO BACK · 32 BYTES</Mono>
          </div>
          <div style={{marginTop: 16}}>
            <Bytes
              size={22}
              show={prog(frame, c.values, 40)}
              cells={[
                {t: 'len 6', c: C.muted, w: 2},
                {t: 'Martin', c: C.ink, w: 3},
                {t: '1337', c: C.ink, w: 2},
                {t: 'count 2', c: C.muted, w: 2},
                {t: 'len 11', c: C.muted, w: 2},
                {t: 'daydreaming', c: C.ink, w: 4},
                {t: 'len 7', c: C.muted, w: 2},
                {t: 'hacking', c: C.ink, w: 3},
                {t: 'end', c: C.muted, w: 1},
              ]}
            />
          </div>
        </Card>
      </Reveal>
      <Reveal at={c.writer} style={{position: 'absolute', left: 120, top: 500, width: 1680}}>
        <div style={{display: 'flex', fontFamily: MONO, fontWeight: 600, fontSize: 28, gap: 20}}>
          <div style={{width: 420, color: C.blue}}>WRITER'S SCHEMA</div>
          <div style={{width: 420, color: C.amber, opacity: prog(frame, c.reader)}}>READER'S SCHEMA</div>
          <div style={{color: C.muted, opacity: prog(frame, c.reader)}}>RESOLUTION</div>
        </div>
        {ROWS.map((r, i) => {
          const p = prog(frame, (r.at === 'reader' ? c.reader : c.extra) + i * 8, 15);
          return (
            <div key={i} style={{display: 'flex', gap: 20, marginTop: 12, alignItems: 'center', fontFamily: MONO, fontSize: 30}}>
              <div style={{width: 420, boxSizing: 'border-box', padding: '10px 18px', borderRadius: 12, backgroundColor: r.w === '—' ? 'transparent' : C.blueSoft}}>{r.w}</div>
              <div style={{width: 420, boxSizing: 'border-box', padding: '10px 18px', borderRadius: 12, backgroundColor: r.r === '—' ? 'transparent' : C.amberSoft, opacity: prog(frame, c.reader)}}>
                {r.r}
              </div>
              <div style={{fontFamily: 'inherit', fontWeight: 600, color: r.col, opacity: p}}>→ {r.note}</div>
            </div>
          );
        })}
      </Reveal>
      <Reveal at={c.db} style={{position: 'absolute', left: 120, top: 905}}>
        <Label size={38} color={C.blue}>
          Great for schemas generated from database tables
        </Label>
      </Reveal>
    </S5>
  );
};
