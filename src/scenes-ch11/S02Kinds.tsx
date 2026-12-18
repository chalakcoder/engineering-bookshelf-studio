import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, prog} from '../common';
import {B, Box, In, M, Packet, S11, T, Tag, cues, pulse} from './kit';

const W = 484;

export const S02Kinds: React.FC = () => {
  const c = cues(2);
  const f = useCurrentFrame();
  const ms = 38 + Math.round(6 * Math.sin(f / 7));
  const tb = Math.max(0, (f - c.through) / 30) * 0.06 + 1.2;
  const bar = ((f - c.batch) / 150) % 1;
  const gearRot = f >= c.batch ? (f - c.batch) * 3 : 0;
  return (
    <S11 n={2} kicker="Three ways to process data" title="Online, batch, stream">
      {/* ONLINE */}
      <Box x={120} y={300} w={540} h={660} at={0} next={c.batch} color={C.blue} seed={0}>
        <T color={C.blue}>Online</T>
        <B color={C.muted} style={{marginTop: 6}}>one request → one answer</B>
        <svg width={W} height={250} style={{marginTop: 10}}>
          <circle cx={70} cy={125} r={50} fill={C.blueSoft} stroke={C.blue} strokeWidth={4} />
          <text x={70} y={136} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.blue}>user</text>
          <rect x={300} y={65} width={170} height={120} rx={18} fill="#fff" stroke={C.ink} strokeWidth={4} />
          <text x={385} y={136} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.ink}>service</text>
          <line x1={125} y1={105} x2={295} y2={105} stroke={C.line} strokeWidth={5} />
          <line x1={125} y1={145} x2={295} y2={145} stroke={C.line} strokeWidth={5} />
          <Packet pts={[[125, 105], [295, 105]]} start={10} period={50} color={C.blue} />
          <Packet pts={[[295, 145], [125, 145]]} start={35} period={50} color={C.good} />
        </svg>
        <M style={{marginTop: 20}}>MEASURE</M>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 48}}>response time</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 56, color: C.blue, marginTop: 8}}>{ms} ms</div>
      </Box>

      {/* BATCH */}
      <Box x={690} y={300} w={540} h={660} at={12} hot={c.batch} next={c.stream} color={C.amber} seed={1}>
        <T color={C.amber}>Batch</T>
        <B color={C.muted} style={{marginTop: 6}}>bounded input → output</B>
        <svg width={W} height={250} style={{marginTop: 10, opacity: prog(f, c.batch)}}>
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={20 + i * 10} y={40 + i * 12} width={110} height={120} rx={10} fill="#fff" stroke={C.amber} strokeWidth={4} />
          ))}
          <text x={95} y={240} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.muted}>input</text>
          <g transform={`translate(242 125) rotate(${gearRot})`}>
            <circle r={52} fill="none" stroke={C.ink} strokeWidth={16} strokeDasharray="14 10" />
            <circle r={26} fill={C.amber} />
          </g>
          <line x1={175} y1={125} x2={180} y2={125} stroke={C.ink} strokeWidth={5} />
          <rect x={330} y={70} width={140} height={110} rx={12} fill={C.amberSoft} stroke={C.ink} strokeWidth={4} />
          <rect x={330} y={70} width={140 * Math.max(0, bar)} height={110} rx={12} fill={C.amber} opacity={0.5} />
          <text x={400} y={240} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.muted}>output</text>
        </svg>
        <In at={c.through}>
          <M style={{marginTop: 20}}>MEASURE</M>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 48}}>throughput</div>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 56, color: C.amber, marginTop: 8}}>{tb.toFixed(1)} TB/h</div>
        </In>
        <In at={c.sched} style={{marginTop: 14, display: 'flex', gap: 12}}>
          <Tag color={C.ink} size={30}>nightly</Tag>
          <Tag color={C.amber} size={30}>mins → days</Tag>
        </In>
      </Box>

      {/* STREAM */}
      <Box x={1260} y={300} w={540} h={660} at={24} hot={c.stream} color={C.good} seed={2}>
        <T color={C.good}>Stream</T>
        <B color={C.muted} style={{marginTop: 6}}>input never ends</B>
        <svg width={W} height={250} style={{marginTop: 10, opacity: 0.25 + 0.75 * prog(f, c.stream)}}>
          <line x1={0} y1={125} x2={300} y2={125} stroke={C.line} strokeWidth={6} />
          {Array.from({length: 7}).map((_, i) => {
            const x = ((f * 2.5 + i * 45) % 315) - 15;
            return <circle key={i} cx={x} cy={125} r={14} fill={C.good} opacity={0.4 + 0.6 * (x / 300)} />;
          })}
          <rect x={300} y={65} width={170} height={120} rx={18} fill={C.goodSoft} stroke={C.good} strokeWidth={4} />
          <text x={385} y={136} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.good}>job</text>
          <text x={30} y={60} fontFamily={HEAD} fontWeight={700} fontSize={54} fill={C.good}>∞</text>
        </svg>
        <In at={c.stream + 20}>
          <M style={{marginTop: 20}}>MEASURE</M>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 48}}>latency</div>
          <div style={{marginTop: 18, opacity: 0.6 + 0.4 * pulse(f, 10)}}>
            <Tag color={C.good} size={32}>NEXT: CHAPTER 12</Tag>
          </div>
        </In>
      </Box>
    </S11>
  );
};
