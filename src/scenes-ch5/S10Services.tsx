import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, MONO, Reveal, prog} from '../common';
import {Label, Mono, S5, cues} from './kit';

const PROBLEMS = [
  {k: 'timeout', t: 'Timeouts', s: 'no reply: did it run or not?'},
  {k: 'retry', t: 'Retries', s: 'can charge twice unless idempotent'},
  {k: 'version', t: 'Old clients', s: 'keep API v1 alive for years'},
] as const;

export const S10Services: React.FC = () => {
  const c = cues(10);
  const frame = useCurrentFrame();
  const pkt = (frame % 45) / 45;
  return (
    <S5 n={10} kicker="Dataflow 2 · services" title="Dataflow through services">
      <Reveal at={c.svc} style={{position: 'absolute', left: 120, top: 300, width: 900}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 0}}>
          <div style={{width: 200, height: 140, borderRadius: 20, backgroundColor: C.blue, color: '#fff', fontSize: 34, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>client</div>
          <div style={{position: 'relative', width: 420, height: 140}}>
            <div style={{position: 'absolute', top: 50, left: 0, right: 0, borderTop: `4px dashed ${C.muted}`}} />
            <div style={{position: 'absolute', top: 90, left: 0, right: 0, borderTop: `4px dashed ${C.muted}`}} />
            <div style={{position: 'absolute', top: 36, left: pkt * 390, width: 30, height: 30, borderRadius: 6, backgroundColor: C.amber}} />
            <div style={{position: 'absolute', top: 76, left: (1 - pkt) * 390, width: 30, height: 30, borderRadius: 6, backgroundColor: C.good}} />
            <div style={{position: 'absolute', top: 0, left: 0, right: 0, textAlign: 'center', fontFamily: MONO, fontSize: 22, color: C.muted}}>request</div>
            <div style={{position: 'absolute', top: 108, left: 0, right: 0, textAlign: 'center', fontFamily: MONO, fontSize: 22, color: C.muted}}>response</div>
          </div>
          <div style={{width: 200, height: 140, borderRadius: 20, backgroundColor: C.ink, color: '#fff', fontSize: 34, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>server</div>
        </div>
      </Reveal>
      <div style={{position: 'absolute', left: 120, top: 480, display: 'flex', flexDirection: 'column', gap: 22, width: 840}}>
        <Reveal at={c.rest}>
          <Card style={{padding: 24}}>
            <Mono color={C.blue}>REST</Mono>
            <Label size={36}>JSON over HTTP, described with OpenAPI</Label>
          </Card>
        </Reveal>
        <Reveal at={c.rpc}>
          <Card style={{padding: 24}}>
            <Mono color={C.amber}>RPC · gRPC</Mono>
            <Label size={36}>Looks like a local function call…</Label>
            <div style={{fontSize: 32, fontWeight: 700, color: C.bad, marginTop: 6, opacity: prog(frame, c.rpc + 50)}}>…but the network makes it different</div>
          </Card>
        </Reveal>
      </div>
      <div style={{position: 'absolute', left: 1020, top: 300, display: 'flex', flexDirection: 'column', gap: 22}}>
        {PROBLEMS.map((p) => (
          <Reveal key={p.k} at={c[p.k]} dx={40} dy={0}>
            <Card style={{padding: '22px 28px', width: 780, boxSizing: 'border-box', borderLeft: `10px solid ${C.bad}`}}>
              <Label size={40}>{p.t}</Label>
              <div style={{fontSize: 32, color: C.muted, marginTop: 6}}>{p.s}</div>
            </Card>
          </Reveal>
        ))}
        <Reveal at={c.version + 40}>
          <div style={{fontFamily: MONO, fontSize: 26, color: C.ink, lineHeight: 1.5, marginTop: 6}}>
            Servers upgrade first, so: requests need <b style={{color: C.blue}}>backward</b>
            <br />
            compatibility, responses need <b style={{color: C.amber}}>forward</b> compatibility
          </div>
        </Reveal>
      </div>
    </S5>
  );
};
