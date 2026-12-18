import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, MONO, Reveal, prog} from '../common';
import {Label, Mono, S2, cues} from './kit';

const PRINCIPLES = [
  {k: 'op', name: 'Operability', sub: 'easy to keep running', pts: ['monitoring & metrics', 'predictable behaviour', 'good defaults'], color: C.blue},
  {k: 'simp', name: 'Simplicity', sub: 'easy to understand', pts: [], color: C.amber},
  {k: 'evo', name: 'Evolvability', sub: 'easy to change', pts: ['loose coupling', 'requirements always change', 'avoid irreversible steps'], color: C.good},
] as const;

const SQL_LAYERS = ['on-disk data structures', 'concurrent clients', 'crash recovery'];

export const S10Maintain: React.FC = () => {
  const c = cues(10);
  const frame = useCurrentFrame();
  const bar = prog(frame, c.cost, 40);
  return (
    <S2 n={10} kicker="Maintainability" title="Design for whoever comes next">
      <Reveal at={c.cost} style={{position: 'absolute', left: 120, top: 295, width: 1680}}>
        <Mono>WHERE SOFTWARE'S COST GOES</Mono>
        <div style={{display: 'flex', marginTop: 12, height: 64, borderRadius: 14, overflow: 'hidden', width: `${20 + 80 * bar}%`}}>
          <div style={{width: `${20 / (20 + 80 * bar) * 100}%`, backgroundColor: C.blue, color: '#fff', fontWeight: 700, fontSize: 30, display: 'flex', alignItems: 'center', paddingLeft: 18}}>build</div>
          <div style={{flex: 1, backgroundColor: C.amber, color: '#fff', fontWeight: 700, fontSize: 30, display: 'flex', alignItems: 'center', paddingLeft: 18, whiteSpace: 'nowrap', overflow: 'hidden'}}>
            maintenance: bugs · operations · migrations · new features
          </div>
        </div>
      </Reveal>
      <div style={{position: 'absolute', left: 120, top: 450, display: 'flex', gap: 30}}>
        {PRINCIPLES.map((p) => (
          <Reveal key={p.k} at={c[p.k]}>
            <Card style={{padding: 28, width: 540, height: 350, boxSizing: 'border-box', borderTop: `10px solid ${p.color}`}}>
              <Label size={48} color={p.color}>{p.name}</Label>
              <div style={{fontSize: 32, color: C.muted, marginTop: 4}}>{p.sub}</div>
              {p.k === 'simp' ? (
                <div style={{marginTop: 16, opacity: prog(frame, c.sql)}}>
                  <div style={{fontFamily: MONO, fontSize: 28, fontWeight: 600, backgroundColor: C.ink, color: '#fff', borderRadius: 10, padding: '8px 14px'}}>SELECT … WHERE …</div>
                  {SQL_LAYERS.map((l, i) => (
                    <div key={l} style={{fontSize: 26, color: C.muted, borderLeft: `4px solid ${C.amber}`, paddingLeft: 12, marginTop: 8, opacity: prog(frame, c.sql + 10 + i * 8)}}>
                      hidden: {l}
                    </div>
                  ))}
                </div>
              ) : (
                <div style={{marginTop: 18}}>
                  {p.pts.map((x) => (
                    <div key={x} style={{fontSize: 30, marginTop: 8}}>
                      • {x}
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </Reveal>
        ))}
      </div>
      <Reveal at={c.rev} style={{position: 'absolute', left: 120, top: 835, display: 'flex', gap: 30}}>
        <Card style={{padding: '22px 30px', width: 825, boxSizing: 'border-box', borderColor: C.good}}>
          <Label size={38} color={C.good}>old DB ⇄ new DB · reversible</Label>
          <div style={{fontSize: 30, color: C.muted, marginTop: 4}}>problem? switch back, so you can move fast</div>
        </Card>
        <Card style={{padding: '22px 30px', width: 825, boxSizing: 'border-box', borderColor: C.bad}}>
          <Label size={38} color={C.bad}>old DB → new DB ✗ · irreversible</Label>
          <div style={{fontSize: 30, color: C.muted, marginTop: 4}}>no way back, so every step is high-stakes</div>
        </Card>
      </Reveal>
    </S2>
  );
};
