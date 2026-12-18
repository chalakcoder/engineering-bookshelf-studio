import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, drift, prog} from '../common';
import {Box, Cell, Chip, Layer, LoopPacket, Mono, S6, Wire, cues, emph} from './kit';

const FY = [290, 485, 680];
const OPS = ['INSERT', 'UPDATE', 'DELETE', 'UPDATE', 'INSERT', 'UPDATE', 'DELETE'];
const OPCOL: Record<string, string> = {INSERT: C.good, UPDATE: C.amber, DELETE: C.bad};

export const S03Leader: React.FC = () => {
  const c = cues(3);
  const frame = useCurrentFrame();
  const eL = emph(frame, c.leader, c.log);
  const eW = emph(frame, c.writes, c.follow);
  const eLog = emph(frame, c.log, c.reads);
  const eF = emph(frame, c.follow, c.reads);
  const eR = emph(frame, c.reads, c.who);
  // log keeps growing: a new entry every 45 frames after the log cue, last 4 shown
  const n = frame < c.log ? 0 : Math.floor((frame - c.log) / 45) + 1;
  const shown = Array.from({length: Math.min(n, 4)}, (_, k) => n - Math.min(n, 4) + k);
  return (
    <S6 n={3} kicker="Single-leader" title="Leaders and followers">
      <Layer>
        {[385, 615].map((y, i) => (
          <Wire key={y} x1={360} y1={y} x2={470} y2={490} p={prog(frame, c.writes + i * 10, 16)} color={C.amber} dots={0} />
        ))}
        {FY.map((y, i) => (
          <Wire key={y} x1={905} y1={490} x2={1110} y2={y + 80} p={prog(frame, c.follow + i * 12, 18)} color={C.blue} dots={0} />
        ))}
        {FY.map((y, i) => (
          <Wire key={`r${y}`} x1={1575} y1={y + 80} x2={1485} y2={y + 80} p={prog(frame, c.reads + i * 10, 14)} color={C.good} dots={0} />
        ))}
      </Layer>
      {[330, 560].map((y, i) => (
        <Box key={y} x={120} y={y} w={240} h={110} p={prog(frame, c.writes + i * 10, 18)} s={eW.s} dim={eW.dim * 0.5} color={C.amber} title="client" sub="write" titleSize={44} style={{padding: '8px 20px'}} />
      ))}
      <Box x={480} y={380} w={420} h={220} p={eL.p} s={Math.max(eL.s, eW.s * 0.6)} color={C.amber} title="Leader" sub="accepts all writes" titleSize={60} bob={drift(frame, 0, 3)} />
      {/* replication log */}
      <div style={{position: 'absolute', left: 480, top: 640, opacity: eLog.p}}>
        <Mono color={C.amber}>REPLICATION LOG</Mono>
        <div style={{display: 'flex', flexDirection: 'column', gap: 10, marginTop: 10}}>
          {shown.map((k) => {
            const op = OPS[k % OPS.length];
            const at = c.log + (k === 0 ? 0 : k * 45);
            return <Cell key={k} t={`#${1041 + k} ${op}`} color={OPCOL[op]} p={prog(frame, at, 14)} s={eLog.s} w={420} size={32} />;
          })}
        </div>
      </div>
      {[385, 615].map((y, i) => (
        <LoopPacket key={`w${y}`} x1={360} y1={y} x2={470} y2={490} from={c.writes + 20} period={80} offset={i * 0.5} color={C.amber} label="w" />
      ))}
      {/* entries streaming to followers, same order */}
      {FY.map((y, i) => (
        <LoopPacket key={y} x1={905} y1={490} x2={1110} y2={y + 80} from={c.follow + 20 + i * 8} period={90} offset={i * 0.33} color={OPCOL[OPS[i]]} label={`#${1041 + i}`} />
      ))}
      {FY.map((y, i) => (
        <Box key={y} x={1120} y={y} w={360} h={160} p={prog(frame, c.follow + i * 12, 18)} s={Math.max(eF.s, eR.s * 0.6)} dim={eF.dim * 0.3} color={C.blue} title={`Follower ${i + 1}`} sub="read-only" bob={drift(frame, i + 2, 3)} />
      ))}
      {FY.map((y, i) => (
        <Box key={`r${y}`} x={1580} y={y + 25} w={220} h={110} p={prog(frame, c.reads + i * 10, 18)} s={eR.s} color={C.good} title="client" sub="read" style={{padding: '8px 18px'}} />
      ))}
      {FY.map((y, i) => (
        <LoopPacket key={`p${y}`} x1={1485} y1={y + 80} x2={1580} y2={y + 80} from={c.reads + 20} period={70 + i * 10} color={C.good} label="row" />
      ))}
      <div style={{position: 'absolute', left: 1120, top: 880, display: 'flex', gap: 18, alignItems: 'center', opacity: prog(frame, c.who, 18)}}>
        {['PostgreSQL', 'MySQL', 'Kafka'].map((t, i) => (
          <Chip key={t} color={C.ink} bg={C.blueSoft} size={36} style={{transform: `translateY(${(1 - prog(frame, c.who + i * 12, 16)) * 30}px)`}}>
            {t}
          </Chip>
        ))}
      </div>
    </S6>
  );
};
