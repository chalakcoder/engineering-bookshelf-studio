import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C, MONO, drift, prog, spot} from '../common';
import {Box, M, S12, T, Tag, a, clamp, cues, pulse} from './kit';

/** Inline message chip that pops in at `at`. */
const Msg: React.FC<{at: number; color?: string; hot?: number; children: React.ReactNode}> = ({at, color = C.blue, hot, children}) => {
  const f = useCurrentFrame();
  const p = prog(f, at, 12);
  const s = spot(f, hot ?? at, 0);
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: 78,
        height: 62,
        padding: '0 10px',
        boxSizing: 'border-box',
        borderRadius: 12,
        border: `4px solid ${color}`,
        backgroundColor: '#fff',
        fontFamily: MONO,
        fontWeight: 600,
        fontSize: 32,
        color,
        marginRight: 10,
        opacity: p,
        transform: `scale(${(0.6 + 0.4 * p) * (1 + 0.15 * s)})`,
        boxShadow: `0 0 0 ${8 * s}px ${a(color, 0.3)}`,
        whiteSpace: 'nowrap',
      }}
    >
      {children}
    </span>
  );
};

const Row: React.FC<{label: string; color?: string; children: React.ReactNode}> = ({label, color = C.ink, children}) => (
  <div style={{display: 'flex', alignItems: 'center', marginTop: 16}}>
    <div style={{width: 200, fontFamily: MONO, fontWeight: 600, fontSize: 32, color}}>{label}</div>
    {children}
  </div>
);

export const S04Fanout: React.FC = () => {
  const c = cues(4);
  const f = useCurrentFrame();
  const lbAt = (i: number) => c.lb + 40 + i * 18;
  const fanAt = (i: number) => c.fan + 20 + i * 10;
  // poison message bounces, then drops into the DLQ
  const loopT = ((f - c.dlq) / 30) % 1;
  const sink = interpolate(f, [c.dlq + 70, c.dlq + 100], [0, 1], clamp);
  const px = 60 + 260 * Math.sin(loopT * Math.PI) * (1 - sink);
  const py = 30 + 90 * sink;
  return (
    <S12 n={4} kicker="Many consumers, one topic" title="Load balancing and fan-out">
      <Box x={120} y={290} w={820} h={330} at={c.lb} next={c.fan} color={C.blue} seed={0}>
        <T color={C.blue}>Load balancing</T>
        <M style={{marginTop: 4}}>each order → one worker</M>
        <Row label="worker A">
          {[1, 3, 5].map((m, i) => (
            <Msg key={m} at={lbAt(i * 2)}>m{m}</Msg>
          ))}
        </Row>
        <Row label="worker B">
          {[2, 4, 6].map((m, i) => (
            <Msg key={m} at={lbAt(i * 2 + 1)}>m{m}</Msg>
          ))}
        </Row>
      </Box>
      <Box x={980} y={290} w={820} h={330} at={c.fan} next={c.ack} color={C.amber} seed={1}>
        <T color={C.amber}>Fan-out</T>
        <M style={{marginTop: 4}}>each event → every service</M>
        {['kitchen', 'analytics'].map((n) => (
          <Row key={n} label={n}>
            {[1, 2, 3, 4, 5].map((m, i) => (
              <Msg key={m} at={fanAt(i)} color={C.amber}>
                m{m}
              </Msg>
            ))}
          </Row>
        ))}
      </Box>
      <Box x={120} y={660} w={1140} h={300} at={c.ack} next={c.dlq} color={f >= c.order ? C.bad : C.good} seed={2}>
        <T>Ack &amp; redelivery</T>
        <Row label="worker A" color={C.good}>
          <Msg at={c.ack + 10} color={C.good}>m1 ✓</Msg>
          <Msg at={c.order} color={C.blue}>m4</Msg>
          <Msg at={c.order + 20} color={C.bad} hot={c.order + 20}>
            m3
          </Msg>
          <Msg at={c.order + 40} color={C.blue}>m5</Msg>
          <span style={{opacity: prog(f, c.order + 50), marginLeft: 6}}>
            <Tag color={C.bad} size={30}>out of order!</Tag>
          </span>
        </Row>
        <Row label="worker B" color={C.bad}>
          <Msg at={c.redeliver} color={C.bad} hot={c.redeliver + 30}>
            m3
          </Msg>
          <span style={{opacity: prog(f, c.redeliver + 30), fontSize: 46, transform: `rotate(${Math.sin(f / 3) * 6 * spot(f, c.redeliver + 30, 0)}deg)`, display: 'inline-block'}}>💥</span>
          <span style={{opacity: prog(f, c.redeliver + 40), marginLeft: 12}}>
            <Tag color={C.ink} size={30}>no ack → redeliver</Tag>
          </span>
        </Row>
      </Box>
      <Box x={1300} y={660} w={500} h={300} at={c.dlq} color={C.bad} bg={C.badSoft} seed={3}>
        <T color={C.bad}>Poison message</T>
        <div style={{position: 'relative', height: 200}}>
          <div style={{position: 'absolute', left: px, top: py, opacity: prog(f, c.dlq + 5) * (1 - sink)}}>
            <Tag color={C.bad} size={30}>{'{bad json}'}</Tag>
          </div>
          <div
            style={{
              position: 'absolute',
              left: 40,
              top: 120,
              width: 400,
              height: 64,
              boxSizing: 'border-box',
              borderRadius: 12,
              border: `4px dashed ${C.ink}`,
              fontFamily: MONO,
              fontWeight: 600,
              fontSize: 30,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: prog(f, c.dlq + 40),
              transform: `translateY(${drift(f, 4, 3)}px) scale(${1 + 0.05 * pulse(f, 10) * sink})`,
              backgroundColor: sink > 0.9 ? '#fff' : 'transparent',
            }}
          >
            {sink > 0.95 ? 'DLQ ← {bad json}' : 'dead letter queue'}
          </div>
        </div>
      </Box>
    </S12>
  );
};
