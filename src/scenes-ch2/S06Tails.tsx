import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, HEAD, MONO, Reveal, prog} from '../common';
import {Label, Mono, S2, cues} from './kit';

const SLOW = 37;

export const S06Tails: React.FC = () => {
  const c = cues(6);
  const frame = useCurrentFrame();
  const one = prog(frame, c.onePct);
  return (
    <S2 n={6} kicker="Tail latency · SLOs" title="One slow call, one slow page">
      <div style={{position: 'absolute', left: 120, top: 300, width: 860}}>
        <Reveal at={c.fan - 6}>
          <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
            <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 38, backgroundColor: C.ink, color: '#fff', borderRadius: 16, padding: '14px 26px', whiteSpace: 'nowrap'}}>1 page load</div>
            <div style={{fontSize: 32, color: C.muted, whiteSpace: 'nowrap'}}>→ 100 backend calls · wait for the slowest</div>
          </div>
        </Reveal>
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(20, 34px)', gap: 8, marginTop: 30}}>
          {Array.from({length: 100}, (_, i) => {
            const p = prog(frame, c.fan + i * 0.6, 10);
            const slow = i === SLOW && one > 0;
            return (
              <div
                key={i}
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 8,
                  opacity: p,
                  backgroundColor: slow ? C.bad : C.blueSoft,
                  border: `3px solid ${slow ? C.bad : C.blue}`,
                  transform: slow ? `scale(${1 + 0.25 * Math.abs(Math.sin(frame / 7))})` : undefined,
                }}
              />
            );
          })}
        </div>
        <Reveal at={c.onePct + 30} style={{marginTop: 34}}>
          <div style={{fontFamily: MONO, fontSize: 34, color: C.muted}}>1% of calls slow → chance a page is slow:</div>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 60, color: C.bad, marginTop: 6}}>1 − 0.99¹⁰⁰ ≈ 63%</div>
        </Reveal>
      </div>
      <div style={{position: 'absolute', left: 1080, top: 300, width: 720, display: 'flex', flexDirection: 'column', gap: 24}}>
        <Reveal at={c.slo} dx={50} dy={0}>
          <Card style={{padding: 30}}>
            <Mono color={C.blue}>SLO · THE OBJECTIVE</Mono>
            <div style={{fontSize: 38, marginTop: 12, lineHeight: 1.5}}>
              median &lt; <b>200 ms</b>
              <br />
              p99 &lt; <b>1 s</b>
              <br />
              ≥ <b>99.9%</b> non-error responses
            </div>
          </Card>
        </Reveal>
        <Reveal at={c.sla} dx={50} dy={0}>
          <Card style={{padding: 30}}>
            <Mono color={C.amber}>SLA · THE CONTRACT</Mono>
            <Label size={40} style={{marginTop: 8}}>Miss the SLO → refunds</Label>
          </Card>
        </Reveal>
      </div>
      <Reveal at={c.merge} style={{position: 'absolute', left: 1080, top: 800, width: 720}}>
        <div style={{fontSize: 34, lineHeight: 1.5}}>
          <span style={{color: C.bad, fontWeight: 700}}>✗ average the p99s of machines</span>
          <br />
          <span style={{color: C.good, fontWeight: 700}}>✓ merge histograms, then take p99</span>
        </div>
      </Reveal>
    </S2>
  );
};
