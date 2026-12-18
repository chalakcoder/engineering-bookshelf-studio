import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, MONO, Reveal, prog} from '../common';
import {Label, Mono, S4, cues} from './kit';

const SET = new Set([1, 2, 4, 9, 13]);
const QUERY = [2, 6, 11];

export const S05Bloom: React.FC = () => {
  const c = cues(5);
  const frame = useCurrentFrame();
  const q = prog(frame, c.bloom + 60, 15);
  return (
    <S4 n={5} kicker="LSM-tree" title="Bloom filters and compaction">
      <Reveal at={c.bloom} style={{position: 'absolute', left: 120, top: 300, width: 1680}}>
        <Card style={{padding: 28}}>
          <Mono color={C.blue}>BLOOM FILTER · 16 BITS, “handbag” + “handsome” ADDED</Mono>
          <div style={{display: 'flex', gap: 8, marginTop: 20}}>
            {Array.from({length: 16}, (_, i) => {
              const on = SET.has(i);
              const asked = QUERY.includes(i) && q > 0;
              return (
                <div key={i} style={{textAlign: 'center'}}>
                  <div style={{width: 88, height: 70, borderRadius: 12, fontFamily: MONO, fontSize: 36, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: on ? C.blue : '#ECE9E0', color: on ? '#fff' : C.muted, outline: asked ? `5px solid ${on ? C.good : C.bad}` : undefined, outlineOffset: 3}}>
                    {on ? 1 : 0}
                  </div>
                  <div style={{fontFamily: MONO, fontSize: 20, color: C.muted, marginTop: 6}}>{i}</div>
                </div>
              );
            })}
          </div>
          <div style={{marginTop: 18, opacity: q}}>
            <Label size={36}>
              “handheld” → bits 2, 6, 11. Bits 6 and 11 are 0, so it's <span style={{color: C.bad}}>definitely not here</span>: skip this file.
            </Label>
          </div>
        </Card>
      </Reveal>
      <div style={{position: 'absolute', left: 120, top: 610, display: 'flex', gap: 30}}>
        <Reveal at={c.size}>
          <Card style={{padding: 26, width: 825, boxSizing: 'border-box'}}>
            <Mono color={C.amber}>SIZE-TIERED · WRITE-HEAVY</Mono>
            <div style={{display: 'flex', alignItems: 'flex-end', gap: 14, marginTop: 14}}>
              {[40, 40, 40, 40].map((w, i) => (
                <div key={i} style={{width: w, height: 40, backgroundColor: C.amber, borderRadius: 6}} />
              ))}
              <div style={{fontSize: 36, color: C.muted}}>→</div>
              <div style={{width: 140, height: 70, backgroundColor: C.amber, borderRadius: 8}} />
              <div style={{fontSize: 36, color: C.muted}}>→</div>
              <div style={{width: 300, height: 100, backgroundColor: C.amber, borderRadius: 8}} />
            </div>
            <div style={{fontSize: 28, color: C.muted, marginTop: 12}}>small files merge into ever-bigger ones</div>
          </Card>
        </Reveal>
        <Reveal at={c.level}>
          <Card style={{padding: 26, width: 825, boxSizing: 'border-box'}}>
            <Mono color={C.good}>LEVELED · READ-HEAVY</Mono>
            <div style={{marginTop: 14, fontFamily: MONO, fontSize: 22}}>
              {[
                ['L0', ['new', 'new']],
                ['L1', ['a–m', 'n–z']],
                ['L2', ['a–d', 'e–h', 'i–m', 'n–r', 's–z']],
              ].map(([l, fs]) => (
                <div key={l as string} style={{display: 'flex', gap: 8, marginTop: 6, alignItems: 'center'}}>
                  <span style={{width: 40, color: C.muted}}>{l}</span>
                  {(fs as string[]).map((f, i) => (
                    <span key={i} style={{backgroundColor: C.goodSoft, border: `2px solid ${C.good}`, borderRadius: 6, padding: '2px 12px'}}>
                      {f}
                    </span>
                  ))}
                </div>
              ))}
            </div>
            <div style={{fontSize: 28, color: C.muted, marginTop: 10}}>fixed-size files split by key range</div>
          </Card>
        </Reveal>
      </div>
      <Reveal at={c.who} style={{position: 'absolute', left: 120, top: 930, fontFamily: MONO, fontSize: 30, color: C.muted}}>
        Used by RocksDB · Cassandra · ScyllaDB · HBase · Lucene
      </Reveal>
    </S4>
  );
};
