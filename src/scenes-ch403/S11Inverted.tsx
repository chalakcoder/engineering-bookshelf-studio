import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Banner, C, Chip, MONO, Panel, S403, Slot, Txt, cues, drift, prog, spot} from './kit';

const DOCS = ['Fresh red apples', 'Green apples', 'Red chilli powder', 'Organic red apples'];
const TERMS: [string, number[]][] = [
  ['apple', [1, 2, 4]],
  ['chilli', [3]],
  ['fresh', [1]],
  ['green', [2]],
  ['organic', [4]],
  ['powder', [3]],
  ['red', [1, 3, 4]],
];

export const S11Inverted: React.FC = () => {
  const c = cues(11);
  const frame = useCurrentFrame();
  const tok = prog(frame, c.token, 18);
  const inv = prog(frame, c.inv, 18);
  const andP = prog(frame, c.and, 18);
  const bm = prog(frame, c.bitmap, 18);
  const luc = prog(frame, c.lucene, 18);
  const found = frame >= c.and + 90;
  const bits = (ids: number[]) => [1, 2, 3, 4].map((d) => (ids.includes(d) ? 1 : 0));
  return (
    <S403 n={11} kicker="Full-text search · 1 of 2" title="The inverted index">
      {/* documents */}
      {DOCS.map((d, i) => {
        const hit = found && (i === 0 || i === 3);
        const s = hit ? spot(frame, c.and + 90 + i * 6, 0.35) : 0;
        return (
          <div
            key={d}
            style={{
              position: 'absolute',
              left: 120,
              top: 290 + i * 78,
              width: 800,
              height: 66,
              boxSizing: 'border-box',
              borderRadius: 14,
              border: `3px solid ${hit ? C.good : C.line}`,
              backgroundColor: hit ? C.goodSoft : C.card,
              boxShadow: s > 0.02 ? `0 0 0 ${7 * s}px ${C.good}44` : undefined,
              display: 'flex',
              alignItems: 'center',
              gap: 20,
              paddingLeft: 18,
              opacity: prog(frame, 6 + i * 14, 16),
              transform: `translateX(${(1 - prog(frame, 6 + i * 14, 16)) * -30}px) scale(${1 + 0.03 * s})`,
            }}
          >
            <span style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>d{i + 1}</span>
            <span style={{fontFamily: 'inherit', fontWeight: 700, fontSize: 38}}>{d}</span>
          </div>
        );
      })}
      {/* tokenisation */}
      <Panel x={120} y={620} w={800} h={180} cap="tokenise · lowercase · stem" color={C.amber} p={tok} s={spot(frame, c.token, 0.15)}>
        <div style={{display: 'flex', gap: 14, alignItems: 'center'}}>
          <Slot t="fresh" w={150} color={C.amber} p={prog(frame, c.token + 40, 14)} />
          <Slot t="red" w={120} color={C.amber} p={prog(frame, c.token + 60, 14)} />
          <Slot t={frame >= c.token + 170 ? 'apple' : 'apples'} w={170} color={frame >= c.token + 170 ? C.good : C.amber} p={prog(frame, c.token + 80, 14)} s={spot(frame, c.token + 170, 0)} />
          <Txt mono size={30} color={C.muted} style={{opacity: prog(frame, c.token + 170, 14)}}>
            ← stemmed
          </Txt>
        </div>
      </Panel>
      {/* bitmaps */}
      <Panel x={120} y={825} w={800} h={170} cap="postings as bitmaps (d1 d2 d3 d4)" color={C.blue} p={bm} s={spot(frame, c.bitmap, 0.15)}>
        <div style={{display: 'flex', gap: 28, fontFamily: MONO, fontWeight: 600, fontSize: 34}}>
          <span>red {bits([1, 3, 4]).join('')}</span>
          <span>apple {bits([1, 2, 4]).join('')}</span>
          <span style={{color: C.good, opacity: prog(frame, c.bitmap + 60, 14)}}>AND 1001</span>
        </div>
      </Panel>
      {/* the inverted index */}
      <Panel x={980} y={290} w={820} h={520} cap="term → postings list (sorted terms)" color={C.blue} p={inv} s={spot(frame, c.inv, 0.15)}>
        {TERMS.map(([t, ids], i) => {
          const q = t === 'red' || t === 'apple';
          const s = q ? spot(frame, c.and + (t === 'red' ? 0 : 20), 0.4) : 0;
          const p = prog(frame, c.inv + 20 + i * 12, 14);
          return (
            <div key={t} style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: i ? 8 : 0, opacity: p * (andP > 0.5 && !q ? 0.45 : 1), transform: `translateX(${(1 - p) * 30}px) scale(${1 + 0.03 * s})`}}>
              <div style={{width: 190, fontFamily: MONO, fontWeight: 600, fontSize: 34, color: q && andP > 0.5 ? C.blue : C.ink}}>{t}</div>
              {ids.map((d) => (
                <div key={d} style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#fff', backgroundColor: found && q && (d === 1 || d === 4) ? C.good : C.blue, borderRadius: 10, padding: '6px 14px'}}>
                  d{d}
                </div>
              ))}
            </div>
          );
        })}
      </Panel>
      <div style={{position: 'absolute', left: 980, top: 850, opacity: andP * (1 - luc), transform: `scale(${1 + 0.03 * spot(frame, c.and + 90, 0)})`}}>
        <Banner color={C.good} size={42}>
          "red apples" = red ∩ apple → d1, d4
        </Banner>
      </div>
      <div style={{position: 'absolute', left: 980, top: 840, width: 820, display: 'flex', gap: 12, flexWrap: 'wrap'}}>
        {[
          {t: 'Lucene → Elasticsearch, Solr', at: c.lucene},
          {t: 'sorted files, merged like LSM', at: c.lucene + 80},
          {t: 'Postgres GIN', at: c.lucene + 300},
        ].map((f, i) => (
          <div key={f.t} style={{opacity: prog(frame, f.at, 14), transform: `translateY(${drift(frame, i, 2)}px) scale(${1 + 0.05 * spot(frame, f.at, 0)})`}}>
            <Chip color={C.ink} bg={i === 1 ? C.amberSoft : C.blueSoft} size={30}>
              {f.t}
            </Chip>
          </div>
        ))}
      </div>
    </S403>
  );
};
