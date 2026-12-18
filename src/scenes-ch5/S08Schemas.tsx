import React from 'react';
import {C, Card, MONO, Reveal} from '../common';
import {Label, Mono, S5, cues} from './kit';

const TILES = [
  {k: 'compact', icon: '⇲', t: 'Compact', s: 'No field names in every record', col: C.blue},
  {k: 'doc', icon: '✎', t: 'Living documentation', s: 'The decoder uses it, so it never goes stale', col: C.amber},
  {k: 'registry', icon: '✓', t: 'Compatibility checks', s: 'A schema registry rejects breaking changes before deploy', col: C.good},
  {k: 'gen', icon: '{ }', t: 'Generated code', s: 'Typed classes in Java, Go, Rust, TypeScript…', col: C.bad},
] as const;

export const S08Schemas: React.FC = () => {
  const c = cues(8);
  return (
    <S5 n={8} kicker="Schemas" title="Why schemas pay off">
      <div style={{position: 'absolute', left: 120, top: 300, width: 1680, display: 'flex', flexWrap: 'wrap', gap: 30}}>
        {TILES.map((t) => (
          <Reveal key={t.k} at={c[t.k]}>
            <Card style={{width: 825, height: 220, boxSizing: 'border-box', padding: 30, display: 'flex', gap: 28, alignItems: 'center'}}>
              <div style={{width: 110, height: 110, flexShrink: 0, borderRadius: 24, backgroundColor: t.col, color: '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 52, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                {t.icon}
              </div>
              <div>
                <Label size={44}>{t.t}</Label>
                <div style={{fontSize: 30, color: C.muted, marginTop: 8, lineHeight: 1.3}}>{t.s}</div>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
      <Reveal at={c.flex} style={{position: 'absolute', left: 120, top: 830, width: 1680, textAlign: 'center'}}>
        <Label size={46}>
          Flexible like JSON, with <span style={{color: C.blue}}>far better tooling</span>
        </Label>
        <Mono size={26} style={{marginTop: 12}}>
          PROTOBUF · AVRO · THRIFT
        </Mono>
      </Reveal>
    </S5>
  );
};
