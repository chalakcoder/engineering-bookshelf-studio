import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, prog} from '../common';
import {B, Box, M, S9, T, Tag, cues, pulse} from './kit';

// round-trip time histogram with a long tail
const BARS = Array.from({length: 24}, (_, i) => {
  const x = (i + 0.5) / 24;
  const core = Math.exp(-Math.pow((x - 0.2) / 0.09, 2));
  const tail = 0.12 * Math.exp(-(x - 0.2) * 3.2);
  return Math.max(0.03, Math.min(1, core + (x > 0.2 ? tail : 0)));
});

const STATIONS = ['Sender', 'Switch', 'OS', 'VM'];

export const S04Timeouts: React.FC = () => {
  const c = cues(4);
  const f = useCurrentFrame();
  const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
  let tx = interpolate(f, [c.short, c.short + 30, c.long, c.long + 30, c.measure, c.measure + 30], [0.55, 0.24, 0.24, 0.92, 0.92, 0.62], clamp);
  if (f > c.phi) tx += 0.05 * Math.sin((f - c.phi) / 14) * prog(f, c.phi, 20);
  const W = 920;
  const H = 300;
  const bw = W / 24;
  const shortPhase = f >= c.short && f < c.long;
  const longPhase = f >= c.long && f < c.measure;
  const lineCol = shortPhase ? C.bad : longPhase ? C.amber : f >= c.measure ? C.good : C.ink;
  return (
    <S9 n={4} kicker="Hazard 1, continued" title="Timeouts and unbounded delays">
      <Box x={120} y={300} w={1000} h={420} at={c.timeout} color={lineCol} seed={0}>
        <M>ROUND-TRIP TIMES · LIVE NODE</M>
        <svg width={W} height={H + 40} style={{marginTop: 10, overflow: 'visible'}}>
          {BARS.map((h, i) => {
            const x = i * bw;
            const late = (i + 0.5) / 24 > tx;
            const wob = 1 + 0.06 * Math.sin(f / 11 + i);
            const bh = h * (H - 40) * wob * prog(f, c.timeout + i, 12);
            return <rect key={i} x={x + 3} y={H - bh} width={bw - 6} height={bh} rx={4} fill={late && shortPhase ? C.bad : C.blue} opacity={late && shortPhase ? 0.9 : 0.75} />;
          })}
          <line x1={0} y1={H} x2={W} y2={H} stroke={C.ink} strokeWidth={4} />
          <line x1={tx * W} y1={0} x2={tx * W} y2={H} stroke={lineCol} strokeWidth={8} />
          <text x={tx * W} y={H + 38} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={lineCol}>
            timeout
          </text>
          <text x={W} y={H + 38} textAnchor="end" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.muted} opacity={tx < 0.75 ? 1 : 0}>
            RTT →
          </text>
        </svg>
      </Box>

      <Box x={1160} y={300} w={640} h={200} at={c.short} next={c.long} color={C.bad} seed={1}>
        <T color={C.bad}>Too short</T>
        <B style={{marginTop: 10}}>live node declared dead → cascade</B>
      </Box>
      <Box x={1160} y={520} w={640} h={200} at={c.long} next={c.measure} color={C.amber} seed={2}>
        <T color={C.amber}>Too long</T>
        <B style={{marginTop: 10}}>users wait on a dead node</B>
      </Box>
      <Box x={1160} y={750} w={640} h={210} at={c.measure} color={C.good} bg={C.goodSoft} seed={3}>
        <T color={C.good}>Measure RTTs</T>
        <div style={{marginTop: 18, opacity: prog(f, c.phi)}}>
          <Tag color={C.good} size={34}>
            Phi Accrual: adaptive
          </Tag>
        </div>
      </Box>

      <Box x={120} y={750} w={1000} h={210} at={c.queues} color={C.ink} seed={4}>
        <M>QUEUES EVERYWHERE → UNBOUNDED DELAY</M>
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 14, marginTop: 14}}>
          {STATIONS.map((s, i) => {
            const n = 1 + Math.floor(2.5 + 2.5 * Math.sin(f / (16 + i * 5) + i * 1.3));
            const p = prog(f, c.queues + 12 + i * 14, 14);
            return (
              <React.Fragment key={s}>
                <div style={{width: 190, opacity: p, display: 'flex', alignItems: 'center', gap: 10}}>
                  <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 34, color: C.ink, width: 120}}>{s}</div>
                  <div style={{display: 'flex', flexDirection: 'column-reverse', gap: 4, height: 92, justifyContent: 'flex-start'}}>
                    {Array.from({length: n}).map((_, k) => (
                      <div key={k} style={{width: 44, height: 14, borderRadius: 4, backgroundColor: n >= 5 && k === n - 1 ? C.bad : C.amber, opacity: 0.6 + 0.4 * pulse(f + k * 7, 10)}} />
                    ))}
                  </div>
                </div>
                {i < 3 && <div style={{fontSize: 40, color: C.muted, opacity: p, alignSelf: 'center'}}>→</div>}
              </React.Fragment>
            );
          })}
        </div>
      </Box>
    </S9>
  );
};
