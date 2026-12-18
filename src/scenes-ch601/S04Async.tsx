import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Box, Check, Chip, Cross, Layer, LoopPacket, Notif, Packet, Phone, S601, Slot, Wire, cues, lit} from './kit';

const IDS = [1041, 1042, 1043, 1044, 1045];

export const S04Async: React.FC = () => {
  const c = cues(4);
  const frame = useCurrentFrame();
  const dead = prog(frame, c.crash, 12);
  const gone = frame >= c.gone;
  const okAt = (i: number) => c.trace + 40 + (i - 2) * 55; // #1043..#1045 acknowledged one by one
  const eF1 = lit(frame, c.f1, c.crash, C.bad);
  const rowLabel = (t: string, col: string, p: number) => (
    <div style={{width: 260, flexShrink: 0, fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: col, opacity: p}}>{t}</div>
  );
  return (
    <S601 n={4} kicker="Sync vs async · 2 of 3" title="Asynchronous: fast, until it isn't">
      <Layer>
        <Wire x1={400} y1={365} x2={556} y2={365} p={prog(frame, 6, 16)} color={C.amber} dots={0} />
        <Wire x1={960} y1={365} x2={1136} y2={365} p={prog(frame, 12, 16)} color={C.blue} dots={0} dash opacity={1 - dead * 0.7} />
      </Layer>
      <Box x={120} y={300} w={280} h={130} title="Client" sub="places order" color={C.ink} p={prog(frame, 0, 18)} bob={drift(frame, 0, 3)} />
      <Box
        x={560}
        y={300}
        w={400}
        h={130}
        title="Leader"
        sub={dead > 0.5 ? 'crashed' : 'writes, then OK at once'}
        subColor={dead > 0.5 ? C.bad : C.muted}
        color={dead > 0.5 ? C.bad : C.amber}
        p={prog(frame, 0, 18)}
        s={spot(frame, c.crash, 0.2)}
        bob={drift(frame, 1, 3)}
      />
      <Cross x={940} y={305} size={80} p={dead} />
      <Box x={1140} y={300} w={400} h={130} title="Follower 1" sub={frame >= c.trace ? 'at #1042' : 'catching up…'} color={C.blue} p={prog(frame, 6, 18)} s={eF1.s} bob={drift(frame, 2, 3)} />
      <Packet x1={260} y1={365} x2={700} y2={365} at={20} len={30} label="write" />
      <Packet x1={700} y1={410} x2={260} y2={410} at={55} len={26} color={C.good} label="OK" />
      <LoopPacket x1={960} y1={365} x2={1136} y2={365} from={c.behind} period={210} color={C.blue} label="…" until={c.crash} />
      <div style={{position: 'absolute', left: 1140, top: 445, ...lit(frame, c.behind, c.trace, C.amber).style}}>
        <Chip color={C.amber} bg={C.amberSoft} size={32}>lag: ms … minutes</Chip>
      </div>
      {/* the trace */}
      <div style={{position: 'absolute', left: 120, top: 540, display: 'flex', alignItems: 'center', gap: 12}}>
        {rowLabel('Leader', dead > 0.5 ? C.bad : C.amber, prog(frame, c.trace - 20, 16))}
        {IDS.map((id, i) => {
          const at = i < 2 ? c.trace - 20 : okAt(i);
          const lost = i >= 2 && gone;
          return <Slot key={id} t={`#${id}`} w={170} color={lost ? C.bad : i < 2 ? C.muted : C.amber} p={prog(frame, at, 14)} s={i >= 2 ? Math.max(spot(frame, at, 0), spot(frame, c.gone, 0.15)) : 0} strike={lost} />;
        })}
      </div>
      {IDS.slice(2).map((id, k) => (
        <Check key={id} x={392 + (k + 2) * 182 + 85} y={520} size={46} p={prog(frame, okAt(k + 2) + 8, 12) * (1 - prog(frame, c.gone, 12))} />
      ))}
      <div style={{position: 'absolute', left: 120, top: 660, display: 'flex', alignItems: 'center', gap: 12, ...eF1.style}}>
        {rowLabel('Follower 1', C.blue, 1)}
        {IDS.map((id, i) => (i < 2 ? <Slot key={id} t={`#${id}`} w={170} color={C.blue} /> : <Slot key={id} t="—" w={170} ghost />))}
      </div>
      <div style={{position: 'absolute', left: 756, top: 760, width: 534, textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.bad, borderTop: `5px solid ${C.bad}`, paddingTop: 8, opacity: prog(frame, c.f1 + 20, 16)}}>
        3 writes never copied
      </div>
      {/* customers' phones */}
      <Phone x={1480} y={462} h={508} title="notifications" style={{opacity: prog(frame, c.trace, 18)}}>
        {IDS.slice(2).map((id, k) => (
          <Notif key={id} p={prog(frame, okAt(k + 2) + 6, 14)} color={gone ? C.bad : C.good} bg={gone ? C.badSoft : C.goodSoft} s={spot(frame, c.gone + k * 8, 0)}>
            #{id} confirmed
          </Notif>
        ))}
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.bad, textAlign: 'center', opacity: prog(frame, c.gone + 30, 14), marginTop: 6}}>on no other replica!</div>
      </Phone>
      <div style={{position: 'absolute', left: 120, top: 828, ...lit(frame, c.gone + 20, c.still, C.bad).style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 52, color: '#fff', backgroundColor: C.bad, borderRadius: 20, padding: '12px 30px'}}>Acknowledged ≠ durable</div>
      </div>
      <div style={{position: 'absolute', left: 120, top: 935, display: 'flex', gap: 14}}>
        {['Still widely used', 'many followers', 'far-away regions'].map((t, i) => (
          <div key={t} style={{opacity: prog(frame, c.still + i * 25, 14), transform: `translateY(${drift(frame, i, 2)}px)`}}>
            <Chip color={C.ink} bg={i === 0 ? C.amberSoft : C.blueSoft} size={32}>
              {t}
            </Chip>
          </div>
        ))}
      </div>
    </S601>
  );
};
