import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, HEAD, Reveal, prog} from '../common';
import {Label, Mono, S2, cues} from './kit';

type NodeState = 'patching' | 'updated' | 'serving';
const stateAt = (step: number, node: number): NodeState => (node < step ? 'updated' : node === step ? 'patching' : 'serving');
const colorOf = (s: NodeState) => (s === 'patching' ? C.amber : s === 'updated' ? C.good : C.blue);

const CHECKS = ['Fast rollback of config changes', 'Gradual rollouts', 'Good monitoring', 'Blameless postmortems'];

export const S08People: React.FC = () => {
  const c = cues(8);
  const frame = useCurrentFrame();
  const step = frame < c.rolling ? -1 : Math.min(2, Math.floor((frame - c.rolling) / 40));
  const bar = prog(frame, c.people + 10, 40);
  return (
    <S2 n={8} kicker="Reliability" title="Redundancy, and the human factor">
      <Reveal at={c.red} style={{position: 'absolute', left: 120, top: 300, width: 800}}>
        <Card style={{padding: 30}}>
          <Mono color={C.blue}>REDUNDANCY IN SOFTWARE</Mono>
          <Label size={42} style={{marginTop: 6}}>A node dies? Another takes over.</Label>
          <div style={{fontSize: 32, color: C.muted, marginTop: 20}}>Rolling upgrade, one node at a time:</div>
          <div style={{display: 'flex', gap: 20, marginTop: 16}}>
            {[0, 1, 2].map((n) => {
              const s: NodeState = step < 0 ? 'serving' : stateAt(step, n);
              return (
                <div key={n} style={{flex: 1, borderRadius: 18, border: `4px solid ${colorOf(s)}`, padding: '18px 10px', textAlign: 'center'}}>
                  <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 36}}>node {n + 1}</div>
                  <div style={{fontSize: 30, fontWeight: 700, color: colorOf(s), marginTop: 6}}>{s}</div>
                </div>
              );
            })}
          </div>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 38, color: C.good, marginTop: 22, opacity: prog(frame, c.rolling + 30)}}>
            Zero downtime ✓
          </div>
        </Card>
      </Reveal>
      <Reveal at={c.people} style={{position: 'absolute', left: 1000, top: 300, width: 800}}>
        <Mono>LEADING CAUSE OF OUTAGES</Mono>
        <div style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 16}}>
          <div style={{width: 440 * bar, height: 56, backgroundColor: C.bad, borderRadius: 10}} />
          <Label size={34}>config changes</Label>
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 14}}>
          <div style={{width: 120 * bar, height: 56, backgroundColor: '#B9BFCE', borderRadius: 10}} />
          <Label size={34} color={C.muted}>hardware (10–25%)</Label>
        </div>
      </Reveal>
      <Reveal at={c.blame} style={{position: 'absolute', left: 1000, top: 520, width: 800}}>
        <Label size={44}>
          Fix the system, <span style={{color: C.bad}}>don't blame the person</span>
        </Label>
      </Reveal>
      <div style={{position: 'absolute', left: 1000, top: 640, width: 800}}>
        {CHECKS.map((t, i) => {
          const at = i === 3 ? c.post : c.list + i * 22;
          const p = prog(frame, at);
          return (
            <div key={t} style={{display: 'flex', alignItems: 'center', gap: 22, height: 82, opacity: p, transform: `translateX(${(1 - p) * 40}px)`}}>
              <div style={{width: 58, height: 58, borderRadius: 14, backgroundColor: C.good, color: '#fff', fontSize: 38, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>✓</div>
              <Label size={40}>{t}</Label>
            </div>
          );
        })}
      </div>
    </S2>
  );
};
