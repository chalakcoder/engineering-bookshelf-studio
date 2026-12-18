import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, HEAD, MONO, Reveal, prog} from '../common';
import {Label, Mono, S2, cues} from './kit';

const W = 840;
const H = 440;
const rt = (u: number) => 1 / (1 - u); // single-queue model, in units of service time
const yOf = (v: number) => H - Math.min(v, 20) * (H / 20);
const pts = Array.from({length: 120}, (_, i) => {
  const u = (i / 119) * 0.96;
  return `${(u * W).toFixed(1)},${yOf(rt(u)).toFixed(1)}`;
});

const LOOP = [
  {t: 'Near capacity', c: C.amber},
  {t: 'Slow replies', c: C.amber},
  {t: 'Timeouts, retries', c: C.bad},
  {t: 'Even more load', c: C.bad},
];

export const S04Queues: React.FC = () => {
  const c = cues(4);
  const frame = useCurrentFrame();
  const draw = prog(frame, c.queue, 60);
  const u = 0.93 * prog(frame, c.queue + 10, 90);
  const spin = prog(frame, c.retry, 30);
  return (
    <S2 n={4} kicker="Performance" title="Why systems slow down near full">
      <div style={{position: 'absolute', left: 120, top: 300, width: 640, display: 'flex', flexDirection: 'column', gap: 24}}>
        <Reveal at={c.rt}>
          <Card style={{padding: 28}}>
            <Mono color={C.blue}>RESPONSE TIME · ms</Mono>
            <Label size={42} style={{marginTop: 6}}>How long a user waits</Label>
          </Card>
        </Reveal>
        <Reveal at={c.tp}>
          <Card style={{padding: 28}}>
            <Mono color={C.amber}>THROUGHPUT · req/s</Mono>
            <Label size={42} style={{marginTop: 6}}>How much you handle → your server bill</Label>
          </Card>
        </Reveal>
      </div>
      <div style={{position: 'absolute', left: 120, top: 700, width: 640, height: 290, opacity: spin}}>
        {LOOP.map((s, i) => {
          const pos = [
            [0, 0],
            [340, 0],
            [340, 160],
            [0, 160],
          ][i];
          return (
            <div
              key={s.t}
              style={{
                position: 'absolute',
                left: pos[0],
                top: pos[1],
                width: 300,
                height: 110,
                borderRadius: 18,
                backgroundColor: '#fff',
                border: `4px solid ${s.c}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: HEAD,
                fontWeight: 700,
                fontSize: 34,
                color: s.c,
                opacity: prog(frame, c.retry + i * 12),
              }}
            >
              {s.t}
            </div>
          );
        })}
        <div style={{position: 'absolute', left: 296, top: 30, fontSize: 44, color: C.muted}}>→</div>
        <div style={{position: 'absolute', left: 470, top: 112, fontSize: 44, color: C.muted}}>↓</div>
        <div style={{position: 'absolute', left: 296, top: 190, fontSize: 44, color: C.muted}}>←</div>
        <div style={{position: 'absolute', left: 130, top: 112, fontSize: 44, color: C.muted}}>↑</div>
      </div>
      <Reveal at={c.two} style={{position: 'absolute', left: 860, top: 300}}>
        <Card style={{padding: '28px 30px 20px 30px'}}>
          <Mono>RESPONSE TIME vs HOW BUSY THE SERVER IS</Mono>
          <svg width={W} height={H + 70} viewBox={`-10 -10 ${W + 20} ${H + 70}`} style={{marginTop: 14}}>
            <line x1={0} y1={H} x2={W} y2={H} stroke={C.line} strokeWidth={4} />
            <line x1={0} y1={0} x2={0} y2={H} stroke={C.line} strokeWidth={4} />
            <path d={`M ${pts.join(' L ')}`} fill="none" stroke={C.bad} strokeWidth={7} pathLength={1} strokeDasharray="1" strokeDashoffset={1 - draw} />
            <circle cx={u * W} cy={yOf(rt(u))} r={14} fill={C.ink} opacity={draw} />
            <text x={0} y={H + 44} fontFamily={MONO} fontSize={26} fill={C.muted}>0% busy</text>
            <text x={W} y={H + 44} textAnchor="end" fontFamily={MONO} fontSize={26} fill={C.muted}>100%</text>
            <text x={u * W - 20} y={yOf(rt(u)) - 30} textAnchor="end" fontFamily={HEAD} fontWeight={700} fontSize={34} fill={C.ink} opacity={draw}>
              {Math.round(rt(u) * 20)} ms
            </text>
            {Array.from({length: Math.min(8, Math.floor(rt(u) / 2))}, (_, i) => (
              <rect key={i} x={40 + i * 44} y={60} width={34} height={34} rx={6} fill={C.amber} opacity={0.85} />
            ))}
            <text x={40} y={130} fontFamily={MONO} fontSize={24} fill={C.amber} opacity={u > 0.6 ? 1 : 0}>
              queue
            </text>
          </svg>
        </Card>
      </Reveal>
      <Reveal at={c.storm} style={{position: 'absolute', left: 860, top: 920, width: 940}}>
        <Label color={C.bad} size={38}>Retry storm: stays broken after the spike is gone</Label>
      </Reveal>
    </S2>
  );
};
