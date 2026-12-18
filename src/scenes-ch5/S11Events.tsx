import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, MONO, Reveal, prog} from '../common';
import {Label, Mono, S5, cues} from './kit';

const STEPS = ['reserve stock', 'charge card', 'ship order'];

export const S11Events: React.FC = () => {
  const c = cues(11);
  const frame = useCurrentFrame();
  const crash = prog(frame, c.engines + 40, 10);
  const resume = prog(frame, c.engines + 90, 15);
  const flow = (frame % 50) / 50;
  return (
    <S5 n={11} kicker="Dataflow 3 & 4" title="Workflows and events">
      <Reveal at={c.durable} style={{position: 'absolute', left: 120, top: 300}}>
        <Card style={{padding: 28, width: 810, height: 600, boxSizing: 'border-box'}}>
          <Mono color={C.blue}>DURABLE EXECUTION · TEMPORAL, RESTATE</Mono>
          <div style={{marginTop: 20, display: 'flex', flexDirection: 'column', gap: 14}}>
            {STEPS.map((s, i) => {
              const done = i < 2 ? prog(frame, c.engines + i * 15) : resume;
              return (
                <div key={s} style={{display: 'flex', alignItems: 'center', gap: 18, fontSize: 34}}>
                  <div style={{width: 54, height: 54, borderRadius: 12, backgroundColor: done > 0.5 ? C.good : C.line, color: '#fff', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                    {done > 0.5 ? '✓' : i + 1}
                  </div>
                  <div style={{fontWeight: 600}}>{s}</div>
                  {i < 2 ? <div style={{fontFamily: MONO, fontSize: 24, color: C.muted, opacity: done}}>result logged</div> : null}
                </div>
              );
            })}
          </div>
          <div style={{marginTop: 18, fontSize: 30, fontWeight: 700, color: C.bad, opacity: crash * (1 - resume * 0.6)}}>⚡ crash after step 2</div>
          <div style={{marginTop: 6, fontSize: 30, fontWeight: 700, color: C.good, opacity: resume}}>↻ resume at step 3: card not charged twice</div>
          <div style={{marginTop: 22, fontFamily: MONO, fontSize: 26, color: C.ink, opacity: prog(frame, c.det), backgroundColor: C.amberSoft, borderRadius: 12, padding: '10px 16px'}}>
            code must be deterministic: it gets replayed
          </div>
        </Card>
      </Reveal>
      <Reveal at={c.async} style={{position: 'absolute', left: 960, top: 300}}>
        <Card style={{padding: 28, width: 840, height: 600, boxSizing: 'border-box'}}>
          <Mono color={C.good}>ASYNC MESSAGES · KAFKA, RABBITMQ</Mono>
          <svg width={780} height={300} viewBox="0 0 780 300" style={{marginTop: 14}}>
            <rect x={0} y={110} width={160} height={80} rx={14} fill={C.blue} />
            <text x={80} y={158} textAnchor="middle" fontSize={28} fontWeight={700} fill="#fff">
              sender
            </text>
            <rect x={300} y={90} width={180} height={120} rx={16} fill={C.ink} />
            <text x={390} y={145} textAnchor="middle" fontSize={28} fontWeight={700} fill="#fff">
              broker
            </text>
            <text x={390} y={178} textAnchor="middle" fontFamily={MONO} fontSize={20} fill="#C8CCD8">
              holds messages
            </text>
            <line x1={160} y1={150} x2={300} y2={150} stroke={C.muted} strokeWidth={4} />
            <rect x={160 + flow * 120} y={140} width={20} height={20} rx={4} fill={C.amber} />
            {[30, 150, 270].map((y, i) => (
              <g key={y} opacity={prog(frame, c.broker + 20 + i * 10)}>
                <line x1={480} y1={150} x2={620} y2={y} stroke={C.muted} strokeWidth={4} />
                <rect x={620} y={y - 30} width={150} height={60} rx={12} fill={C.good} />
                <text x={695} y={y + 9} textAnchor="middle" fontSize={24} fontWeight={700} fill="#fff">
                  consumer
                </text>
              </g>
            ))}
          </svg>
          <div style={{fontSize: 30, lineHeight: 1.45, marginTop: 6, opacity: prog(frame, c.broker)}}>
            <b>Sender doesn't wait</b> · one message, many consumers
          </div>
          <div style={{marginTop: 18, opacity: prog(frame, c.actors)}}>
            <Label size={32}>Actors: messages between actors on many nodes</Label>
            <div style={{fontFamily: MONO, fontSize: 24, color: C.muted, marginTop: 6}}>Akka · Orleans · Erlang/OTP</div>
          </div>
        </Card>
      </Reveal>
    </S5>
  );
};
