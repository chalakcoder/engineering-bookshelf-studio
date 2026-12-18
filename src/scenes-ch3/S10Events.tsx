import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C, Card, MONO, Reveal, prog} from '../common';
import {Label, Mono, S3, cues} from './kit';

const EVENTS = [
  {t: 'RegistrationOpened', c: C.blue},
  {t: 'SeatsBooked Acme ×3', c: C.good},
  {t: 'SeatsBooked Ravi ×1', c: C.good},
  {t: 'BookingCancelled Ravi', c: C.bad},
  {t: 'RoomChanged cap=150', c: C.amber},
];
const VIEWS = ['Seats available', 'Organizer dashboard', 'Badge printer'];

export const S10Events: React.FC = () => {
  const c = cues(10);
  const frame = useCurrentFrame();
  // Bug: views go red, get deleted, then rebuilt by replaying the log.
  const broken = frame >= c.replay && frame < c.replay + 50;
  const rebuilt = interpolate(frame, [c.replay + 50, c.replay + 80], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const viewOpacity = frame < c.replay + 35 ? prog(frame, c.views) : frame < c.replay + 50 ? 0.15 : rebuilt;
  const replaying = frame >= c.replay + 40 && frame < c.replay + 85;
  return (
    <S3 n={10} kicker="Event sourcing · CQRS" title="Write one way, read many ways">
      <Reveal at={c.es} style={{position: 'absolute', left: 120, top: 300}}>
        <Mono color={C.ink}>APPEND-ONLY EVENT LOG · SOURCE OF TRUTH</Mono>
      </Reveal>
      <div style={{position: 'absolute', left: 120, top: 350, display: 'flex', gap: 12}}>
        {EVENTS.map((e, i) => {
          const p = prog(frame, c.append + i * 16, 14);
          const lit = replaying && Math.floor((frame - c.replay - 40) / 8) === i;
          return (
            <div
              key={e.t}
              style={{
                opacity: p,
                transform: `translateX(${(1 - p) * 60}px)`,
                width: 318,
                padding: '16px 14px',
                borderRadius: 14,
                backgroundColor: lit ? e.c : '#fff',
                color: lit ? '#fff' : C.ink,
                border: `4px solid ${e.c}`,
                fontFamily: MONO,
                fontSize: 24,
                fontWeight: 600,
                boxSizing: 'border-box',
              }}
            >
              <div style={{fontSize: 18, color: lit ? '#fff' : C.muted}}>#{i + 1}</div>
              {e.t}
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 120, top: 480, width: 1680, textAlign: 'center', fontSize: 40, color: C.muted, opacity: prog(frame, c.views)}}>
        ↓ ↓ ↓ {replaying ? <b style={{color: C.blue}}>replaying the log…</b> : 'projections'} ↓ ↓ ↓
      </div>
      <div style={{position: 'absolute', left: 120, top: 560, display: 'flex', gap: 30}}>
        {VIEWS.map((v) => (
          <Card key={v} style={{width: 540, padding: 26, boxSizing: 'border-box', opacity: viewOpacity, borderColor: broken ? C.bad : C.line}}>
            <Mono color={broken ? C.bad : C.blue}>READ VIEW</Mono>
            <Label size={38} style={{marginTop: 4}}>{v}</Label>
            <div style={{fontSize: 28, fontWeight: 700, color: broken ? C.bad : C.good, marginTop: 6}}>{broken ? '✗ bug!' : '✓ up to date'}</div>
          </Card>
        ))}
      </div>
      <Reveal at={c.cqrs} style={{position: 'absolute', left: 120, top: 790, width: 1680, display: 'flex', gap: 20, alignItems: 'center'}}>
        <Label size={38}>CQRS:</Label>
        <div style={{fontSize: 34}}>
          keep the <b>write log</b> separate from the <b>read views</b> built from it
        </div>
      </Reveal>
      <Reveal at={c.catch} style={{position: 'absolute', left: 120, top: 880, display: 'flex', gap: 20}}>
        {['events must replay in the same order', 'deleting personal data is harder'].map((x) => (
          <span key={x} style={{fontSize: 32, fontWeight: 600, color: C.bad, backgroundColor: C.badSoft, borderRadius: 12, padding: '10px 20px'}}>
            ⚠ {x}
          </span>
        ))}
      </Reveal>
    </S3>
  );
};
