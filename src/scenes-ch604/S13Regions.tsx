import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Box, Layer, LoopPacket, Packet, Panel, Rep, S604, Wire, cues, lit} from './kit';

export const S13Regions: React.FC = () => {
  const c = cues(13);
  const frame = useCurrentFrame();
  const fr = prog(frame, c.multi, 20);
  const fw = c.forward + 10;
  const bars = [
    {t: 'LOCAL_QUORUM', sub: 'few ms', v: 0.08, col: C.good, at: c.local},
    {t: 'global quorum', sub: '+100 ms or more', v: 0.92, col: C.bad, at: c.global},
  ];
  return (
    <S604 n={13} kicker="Leaderless · geography" title="One region or many">
      <Panel x={120} y={300} w={760} h={470} label="MUMBAI" color={C.blue} p={prog(frame, 0, 18)} s={spot(frame, c.local, 0.05)} />
      <Panel x={1040} y={300} w={760} h={470} label="FRANKFURT" color={C.amber} p={fr} s={spot(frame, c.global, 0.05)} />
      <Layer>
        <Wire x1={420} y1={410} x2={476} y2={410} p={prog(frame, 20, 14)} color={C.blue} dots={0} />
        {[270, 510, 750].map((x, i) => (
          <Wire key={i} x1={660} y1={470} x2={x} y2={576} p={prog(frame, 30, 16)} color={C.blue} dots={0} />
        ))}
        <Wire x1={840} y1={410} x2={1076} y2={410} p={prog(frame, c.forward, 18)} color={C.amber} dots={0} dash />
        {[1190, 1430, 1670].map((x, i) => (
          <Wire key={`f${i}`} x1={1260} y1={470} x2={x} y2={576} p={prog(frame, fw + 60, 16)} color={C.amber} dots={0} />
        ))}
      </Layer>
      <Box x={160} y={350} w={260} h={120} title="Client" color={C.ink} titleSize={44} p={prog(frame, 6, 18)} bob={drift(frame, 0, 2)} />
      <Box x={480} y={350} w={360} h={120} title="Coordinator" sub="local" color={C.blue} titleSize={42} p={prog(frame, 12, 18)} s={spot(frame, c.multi + 60, 0.1)} bob={drift(frame, 1, 2)} />
      {['M1', 'M2', 'M3'].map((n, i) => (
        <Rep key={n} x={160 + i * 240} y={580} w={220} h={120} size={44} name={n} p={prog(frame, 20 + i * 6, 18)} s={spot(frame, c.local + 20, 0.1)} bob={drift(frame, i + 2, 2)} />
      ))}
      {frame > 60 && [270, 510, 750].map((x, i) => <LoopPacket key={i} x1={660} y1={470} x2={x} y2={576} from={60} period={60} offset={i * 0.1} color={C.blue} label="w" />)}
      <div style={{position: 'absolute', left: 160, top: 715, fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.good, opacity: prog(frame, 60, 16)}}>round trips: a few ms</div>
      <Box x={1080} y={350} w={360} h={120} title="Coordinator" sub="remote" color={C.amber} titleSize={42} p={fr} s={spot(frame, fw + 40, 0.1)} bob={drift(frame, 5, 2)} />
      {['F1', 'F2', 'F3'].map((n, i) => (
        <Rep key={n} x={1080 + i * 240} y={580} w={220} h={120} size={44} name={n} color={C.amber} p={prog(frame, c.multi + 20 + i * 6, 18)} bob={drift(frame, i + 6, 2)} />
      ))}
      <Packet x1={850} y1={410} x2={1070} y2={410} at={fw} len={40} color={C.amber} label="1 copy" />
      {[1190, 1430, 1670].map((x, i) => (
        <Packet key={i} x1={1260} y1={480} x2={x} y2={576} at={fw + 70} len={26} color={C.amber} label="w" />
      ))}
      {frame > fw + 120 && <LoopPacket x1={850} y1={410} x2={1070} y2={410} from={fw + 120} period={100} color={C.amber} label="1 copy" />}
      {frame > fw + 120 && [1190, 1430, 1670].map((x, i) => <LoopPacket key={`lf${i}`} x1={1260} y1={480} x2={x} y2={576} from={fw + 150} period={100} offset={i * 0.1} color={C.amber} label="w" />)}
      <div style={{position: 'absolute', left: 1080, top: 715, fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.amber, opacity: prog(frame, fw + 100, 16)}}>sent once per region</div>
      {/* latency bars */}
      {bars.map((b, i) => {
        const l = lit(frame, b.at, i === 0 ? c.global : undefined, b.col);
        return (
          <div key={b.t} style={{position: 'absolute', left: 120, top: 810 + i * 90, width: 1060, display: 'flex', alignItems: 'center', gap: 18, ...l.style}}>
            <div style={{width: 300, fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.ink}}>{b.t}</div>
            <div style={{width: 440, height: 48, borderRadius: 24, backgroundColor: '#fff', border: `3px solid ${C.line}`, overflow: 'hidden'}}>
              <div style={{width: `${Math.max(0.05, b.v * prog(frame, b.at + 10, 50)) * 100}%`, height: '100%', backgroundColor: b.col, borderRadius: 24}} />
            </div>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: b.col, whiteSpace: 'nowrap'}}>{b.sub}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 1220, top: 805, width: 580, ...lit(frame, c.local + 120, c.global, C.bad).style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 34, color: C.bad}}>fast · Frankfurt may read stale</div>
      </div>
      <div style={{position: 'absolute', left: 1220, top: 880, width: 580, ...lit(frame, c.riak, undefined, C.blue).style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 34, lineHeight: 1.15, color: '#fff', backgroundColor: C.blue, borderRadius: 18, padding: '10px 20px'}}>Riak: quorum in one region, async between regions</div>
      </div>
    </S604>
  );
};
