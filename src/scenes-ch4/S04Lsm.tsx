import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, MONO, Reveal, prog} from '../common';
import {Label, Mono, S4, cues} from './kit';

const Seg: React.FC<{name: string; keys: string; color: string; opacity?: number; tomb?: boolean}> = ({name, keys, color, opacity = 1, tomb}) => (
  <div style={{border: `3px solid ${color}`, borderRadius: 12, padding: '8px 14px', fontFamily: MONO, fontSize: 24, opacity, backgroundColor: '#fff'}}>
    <span style={{color, fontWeight: 600}}>{name}</span> {keys}
    {tomb ? <span style={{color: C.bad, fontWeight: 700}}> kiwi ✕</span> : null}
  </div>
);

export const S04Lsm: React.FC = () => {
  const c = cues(4);
  const frame = useCurrentFrame();
  const flushed = prog(frame, c.flush + 10, 15);
  const merged = prog(frame, c.compact + 30, 20);
  const readArrow = prog(frame, c.read, 15);
  return (
    <S4 n={4} kicker="LSM-tree" title="The LSM-tree write path">
      <div style={{position: 'absolute', left: 120, top: 300, display: 'flex', gap: 30}}>
        <Reveal at={c.mem}>
          <Card style={{padding: 26, width: 520, height: 470, boxSizing: 'border-box'}}>
            <Mono color={C.amber}>1 · MEMTABLE (RAM, SORTED)</Mono>
            <div style={{display: 'flex', flexDirection: 'column', gap: 10, marginTop: 16}}>
              {['apple=7', 'kiwi ✕ (tombstone)', 'mango=2'].map((k, i) => (
                <div key={k} style={{fontFamily: MONO, fontSize: 28, backgroundColor: C.amberSoft, borderRadius: 10, padding: '8px 14px', opacity: prog(frame, c.mem + 15 + i * 12) * (1 - flushed * 0.7)}}>
                  {k}
                </div>
              ))}
            </div>
            <div style={{fontSize: 30, color: C.muted, marginTop: 18}}>Writes arrive in any order, kept sorted in memory</div>
          </Card>
        </Reveal>
        <Reveal at={c.flush}>
          <Card style={{padding: 26, width: 520, height: 470, boxSizing: 'border-box'}}>
            <Mono color={C.blue}>2 · SSTABLES ON DISK (IMMUTABLE)</Mono>
            <div style={{display: 'flex', flexDirection: 'column', gap: 10, marginTop: 16}}>
              <Seg name="seg 3" keys="apple=7 mango=2" color={C.blue} opacity={flushed * (1 - merged * 0.65)} tomb />
              <Seg name="seg 2" keys="fig=9 kiwi=1" color={C.blue} opacity={1 - merged * 0.65} />
              <Seg name="seg 1" keys="apple=3 plum=4" color={C.blue} opacity={1 - merged * 0.65} />
            </div>
            <div style={{fontFamily: MONO, fontSize: 28, color: C.good, fontWeight: 600, marginTop: 18, opacity: readArrow}}>read: memtable → seg 3 → seg 2 → seg 1</div>
          </Card>
        </Reveal>
        <Reveal at={c.compact}>
          <Card style={{padding: 26, width: 580, height: 470, boxSizing: 'border-box'}}>
            <Mono color={C.good}>3 · MERGE & COMPACT (BACKGROUND)</Mono>
            <div style={{marginTop: 16, opacity: merged}}>
              <Seg name="merged" keys="apple=7 fig=9 mango=2 plum=4" color={C.good} />
            </div>
            <div style={{fontSize: 30, marginTop: 18, lineHeight: 1.4}}>
              Keep only the <b>newest</b> value per key.
              <br />
              <span style={{color: C.bad, fontWeight: 700, opacity: prog(frame, c.tomb)}}>Tombstone ✕ wipes the old kiwi.</span>
            </div>
          </Card>
        </Reveal>
      </div>
      <Reveal at={c.lsm} style={{position: 'absolute', left: 120, right: 120, top: 820, textAlign: 'center'}}>
        <Label size={46}>
          Log-Structured Merge tree = <span style={{color: C.blue}}>LSM-tree</span>
        </Label>
        <div style={{fontSize: 30, color: C.muted, marginTop: 10, fontFamily: MONO}}>+ a write-ahead log on disk rebuilds the memtable after a crash</div>
      </Reveal>
    </S4>
  );
};
