import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, prog, spot} from '../common';
import {B, Box, M, Overlay, S10, T, Tag, cues, pulse} from './kit';

export const S06Cap: React.FC = () => {
  const c = cues(6);
  const f = useCurrentFrame();
  const cutAt = 30;
  const cut = f > cutAt;
  const lp = ((f % 60) / 60);
  const capP = prog(f, c.cap, 18);
  return (
    <S10 n={6} kicker="The cost" title="CAP, read correctly">
      <Box x={120} y={290} w={500} h={250} at={0} color={C.blue} seed={0}>
        <M color={C.blue}>REGION 1</M>
        <T style={{marginTop: 8}}>Leader</T>
        <B color={C.muted} style={{marginTop: 8}}>writes land here</B>
      </Box>
      <Box x={1000} y={290} w={500} h={250} at={10} color={f > c.ap ? C.amber : f > c.cp ? C.blue : C.ink} seed={1}>
        <M color={C.muted}>REGION 2</M>
        <T style={{marginTop: 8}}>Follower</T>
        <B color={f > c.ap ? C.amber : f > c.cp ? C.bad : C.muted} style={{marginTop: 8}}>
          {f > c.ap ? 'serves possibly stale x' : f > c.cp ? 'waits / returns error' : 'cut off from leader'}
        </B>
      </Box>
      <Overlay>
        {!cut && <line x1={620} y1={415} x2={1000} y2={415} stroke={C.good} strokeWidth={6} />}
        {!cut && <circle cx={620 + 380 * lp} cy={415} r={10} fill={C.good} />}
        {cut && (
          <g>
            <line x1={620} y1={415} x2={780} y2={415} stroke={C.bad} strokeWidth={6} strokeDasharray="12 10" />
            <line x1={840} y1={415} x2={1000} y2={415} stroke={C.bad} strokeWidth={6} strokeDasharray="12 10" />
            <circle cx={620 + 150 * Math.abs(Math.sin(f / 15))} cy={415} r={10} fill={C.bad} />
            <text x={810} y={432} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={52} fill={C.bad} opacity={0.6 + 0.4 * pulse(f, 8)}>
              ✗
            </text>
            <text x={810} y={370} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.bad}>
              partition
            </text>
          </g>
        )}
      </Overlay>
      {/* CAP misread */}
      <div style={{position: 'absolute', left: 1540, top: 290, width: 260, height: 250, boxSizing: 'border-box', borderRadius: 24, border: `4px dashed ${C.muted}`, opacity: capP, textAlign: 'center', padding: '20px 10px', transform: `scale(${1 + spot(f, c.cap, 0.1) * 0.06})`}}>
        <div style={{display: 'flex', justifyContent: 'center', gap: 10}}>
          {['C', 'A', 'P'].map((x) => (
            <div key={x} style={{width: 62, height: 62, borderRadius: 31, border: `4px solid ${C.muted}`, fontFamily: MONO, fontWeight: 600, fontSize: 34, lineHeight: '56px', color: C.muted}}>
              {x}
            </div>
          ))}
        </div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginTop: 18, textDecoration: 'line-through'}}>pick any 2</div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 36, color: C.bad, marginTop: 10}}>misleading</div>
      </div>
      <Box x={120} y={600} w={540} h={270} at={c.cp} next={c.ap} color={C.blue} seed={2}>
        <M color={C.blue}>CHOICE 1 · CP</M>
        <T style={{marginTop: 8}}>Consistent</T>
        <B style={{marginTop: 10}}>cut-off replicas wait or error</B>
        <div style={{marginTop: 14}}>
          <Tag color={C.bad} bg={C.badSoft}>unavailable</Tag>
        </div>
      </Box>
      <Box x={700} y={600} w={540} h={270} at={c.ap} next={c.cap} color={C.amber} seed={3}>
        <M color={C.amber}>CHOICE 2 · AP</M>
        <T style={{marginTop: 8}}>Available</T>
        <B style={{marginTop: 10}}>every replica keeps serving</B>
        <div style={{marginTop: 14}}>
          <Tag color={C.bad} bg={C.badSoft}>not linearizable</Tag>
        </div>
      </Box>
      <Box x={1280} y={600} w={520} h={270} at={c.speed} hot={c.speed} color={C.bad} seed={4}>
        <M color={C.bad}>THE REAL COST</M>
        <T style={{marginTop: 8}}>Always slower</T>
        <svg width={460} height={70} style={{marginTop: 6}}>
          {[0, 1, 2, 3, 4, 5, 6].map((i) => {
            const h = 16 + 54 * Math.abs(Math.sin(f / (9 + i * 1.7) + i));
            return <rect key={i} x={i * 64} y={70 - h} width={44} height={h} rx={8} fill={i % 3 === 0 ? C.bad : C.amber} opacity={0.8} />;
          })}
        </svg>
        <M color={C.ink} style={{marginTop: 2}}>latency ∝ delay jitter</M>
      </Box>
      <div style={{position: 'absolute', left: 120, top: 892, width: 1680, height: 70, boxSizing: 'border-box', borderRadius: 18, backgroundColor: C.ink, color: '#fff', display: 'flex', alignItems: 'center', padding: '0 28px', gap: 18, opacity: prog(f, c.cap + 40, 16)}}>
        <M color="#8FA8FF">REAL CAP</M>
        <div style={{fontSize: 36, fontWeight: 700}}>Partitions will happen. During one: consistent or available.</div>
      </div>
    </S10>
  );
};
