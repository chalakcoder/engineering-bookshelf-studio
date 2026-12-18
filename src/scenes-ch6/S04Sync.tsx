import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, drift, prog} from '../common';
import {Box, Cross, Layer, LoopPacket, Mono, S6, Seg, Wire, cues, emph} from './kit';

// anchor points
const CL = {x: 380, y: 545};
const LD = {x: 560, y: 545};
const LR = {x: 940, y: 545};
const F1 = {x: 1260, y: 385};
const F2 = {x: 1260, y: 705};

export const S04Sync: React.FC = () => {
  const c = cues(4);
  const frame = useCurrentFrame();
  const P = 130;
  const eSync = emph(frame, c.sync, c.async);
  const eStall = emph(frame, c.stall, c.semi);
  const eAsync = emph(frame, c.async, c.semi);
  const eSemi = emph(frame, c.semi);
  const stalled = frame >= c.stall + 20 && frame < c.semi + 30;
  const waiting = stalled ? Math.min(9, Math.floor((frame - c.stall - 20) / 30) + 1) : 0;
  const lag = frame < c.async ? 0 : 1 + 2.5 * prog(frame, c.async, 120) + Math.sin(frame / 25) * 0.8;
  return (
    <S6 n={4} kicker="Single-leader" title="When does the leader say OK?">
      <Layer>
        <Wire x1={CL.x} y1={CL.y} x2={LD.x - 10} y2={LD.y} p={prog(frame, 10, 18)} color={C.amber} dots={0} />
        <Wire x1={LR.x} y1={LR.y - 20} x2={F1.x - 10} y2={F1.y} p={prog(frame, c.sync, 18)} color={stalled ? C.bad : C.blue} dots={0} />
        <Wire x1={LR.x} y1={LR.y + 20} x2={F2.x - 10} y2={F2.y} p={prog(frame, c.async, 18)} color={C.good} dots={0} dash />
      </Layer>
      <Box x={120} y={470} w={260} h={150} p={prog(frame, 0, 18)} color={C.ink} title="Client" sub={stalled ? 'waiting…' : 'write'} subColor={stalled ? C.bad : C.muted} s={emph(frame, c.ok).s} />
      <Box x={560} y={440} w={380} h={210} p={prog(frame, 6, 18)} color={C.amber} title="Leader" sub={stalled ? `${waiting} writes stuck` : 'OK after…?'} subColor={stalled ? C.bad : C.muted} titleSize={56} s={Math.max(emph(frame, c.ok).s, eStall.s * 0.5)} bob={drift(frame, 0, 3)} />
      <Box
        x={1260}
        y={300}
        w={540}
        h={170}
        p={eSync.p}
        s={Math.max(eSync.s, eStall.s, eSemi.s)}
        dim={eSync.dim * (1 - eSemi.p) * 0.4}
        color={stalled ? C.bad : C.blue}
        title="Follower 1"
        sub={stalled ? 'SYNC · stalled' : 'SYNC · leader waits'}
        subColor={stalled ? C.bad : C.blue}
      />
      <Cross x={1770} y={310} size={70} p={stalled ? prog(frame, c.stall + 20, 12) : 0} />
      <Box x={1260} y={620} w={540} h={170} p={eAsync.p} s={Math.max(eAsync.s, eSemi.s)} color={C.good} title="Follower 2" sub={`ASYNC · behind ${lag.toFixed(1)} s`} subColor={C.good} bob={drift(frame, 2, 3)} />

      {/* phase 0: client sends a write */}
      <LoopPacket x1={CL.x} y1={CL.y} x2={LD.x} y2={LD.y} from={20} period={P} color={C.amber} label="write" until={c.sync} />
      {/* phase 1: synchronous — write, copy, ack, OK */}
      {[
        {from: c.sync + 10, until: c.stall + 20},
        {from: c.semi + 30, until: Infinity},
      ].map((w, i) => (
        <React.Fragment key={i}>
          <Seg {...w} period={P} a={0} b={0.22} x1={CL.x} y1={CL.y - 30} x2={LD.x} y2={LD.y - 30} color={C.amber} label="write" />
          <Seg {...w} period={P} a={0.25} b={0.47} x1={LR.x} y1={LR.y - 20} x2={F1.x} y2={F1.y} color={C.blue} label="copy" />
          <Seg {...w} period={P} a={0.5} b={0.72} x1={F1.x} y1={F1.y + 40} x2={LR.x} y2={LR.y + 10} color={C.good} label="ack" />
          <Seg {...w} period={P} a={0.75} b={0.97} x1={LD.x} y1={LD.y + 40} x2={CL.x} y2={CL.y + 40} color={C.good} label="OK" />
        </React.Fragment>
      ))}
      {/* stall: writes pile up at the leader */}
      <LoopPacket x1={CL.x} y1={CL.y - 30} x2={LD.x} y2={LD.y - 30} from={c.stall + 20} period={30} color={C.bad} label="write" until={c.semi + 30} />
      {/* async: the leader never waits, follower 2 trails behind */}
      <LoopPacket x1={LR.x} y1={LR.y + 20} x2={F2.x} y2={F2.y} from={c.async + 20} period={160} color={C.good} label="copy" />
      <LoopPacket x1={LR.x} y1={LR.y + 20} x2={F2.x} y2={F2.y} from={c.async + 20} period={160} offset={0.5} color={C.good} label="copy" />

      <div style={{position: 'absolute', left: 120, top: 300, opacity: prog(frame, c.sync, 18) * (1 - prog(frame, c.stall, 15))}}>
        <Mono color={C.blue} size={32}>SYNC: DATA SURELY ON 2 NODES</Mono>
      </div>
      <div style={{position: 'absolute', left: 120, top: 300, opacity: prog(frame, c.stall, 15) * (1 - prog(frame, c.async, 15))}}>
        <Mono color={C.bad} size={32}>ONE SLOW FOLLOWER STALLS EVERY WRITE</Mono>
      </div>
      <div style={{position: 'absolute', left: 120, top: 300, opacity: prog(frame, c.async, 15) * (1 - prog(frame, c.semi, 15))}}>
        <Mono color={C.good} size={32}>ASYNC: FAST, BUT FOLLOWERS FALL BEHIND</Mono>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 120,
          top: 850,
          width: 1680,
          boxSizing: 'border-box',
          padding: '22px 34px',
          borderRadius: 24,
          backgroundColor: C.ink,
          color: '#fff',
          display: 'flex',
          alignItems: 'center',
          gap: 34,
          opacity: eSemi.p,
          transform: `translateY(${(1 - eSemi.p) * 40}px)`,
        }}
      >
        <Mono color="#8FA8FF" size={32}>SEMI-SYNC</Mono>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44}}>1 sync follower + the rest async → newest data on ≥ 2 nodes</div>
      </div>
    </S6>
  );
};
