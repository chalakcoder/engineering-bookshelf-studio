import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Box, Chip, Layer, LoopPacket, Packet, Row, S602, Slot, Wire, cues, lit} from './kit';

export const S13Shards: React.FC = () => {
  const c = cues(13);
  const frame = useCurrentFrame();
  const sh = prog(frame, c.shards, 20);
  const fix = prog(frame, c.fix, 20);
  const qArrive = c.qa + 330; // ~10 s of lag, scaled
  const qIn = frame >= qArrive;
  return (
    <S602 n={13} kicker="Consistent prefix · sharding" title="Why shards break the order">
      {/* single log: safe */}
      <div style={{position: 'absolute', left: 120, top: 280, width: 1680, height: 140, boxSizing: 'border-box', padding: '18px 28px', borderRadius: 26, backgroundColor: C.card, border: `4px solid ${C.good}`, display: 'flex', alignItems: 'center', gap: 24, ...lit(frame, 0, c.shards, C.good).style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44, width: 470}}>One leader, one log:</div>
        <Slot t="#301 ①" w={180} color={C.blue} p={prog(frame, 40, 14)} />
        <Slot t="#302 ②" w={180} color={C.good} p={prog(frame, 70, 14)} />
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.good, opacity: prog(frame, 110, 16)}}>every follower: ① then ② ✓</div>
      </div>
      {/* two shards */}
      <Layer>
        <Wire x1={450} y1={520} x2={556} y2={520} p={sh} color={C.blue} dots={0} dash />
        <Wire x1={450} y1={700} x2={556} y2={700} p={sh} color={C.good} dots={0} />
      </Layer>
      <Box x={120} y={455} w={330} h={135} title="Shard A" sub={frame >= c.qa ? 'leader: got ①' : 'leader'} color={C.blue} p={sh} s={spot(frame, c.qa, 0)} bob={drift(frame, 0, 2)} />
      <Box x={560} y={455} w={440} h={135} title="A follower" sub="lag: 10 s" subColor={C.bad} color={C.bad} p={sh} s={spot(frame, c.qa + 60, 0)} bob={drift(frame, 1, 2)} />
      <Box x={120} y={635} w={330} h={135} title="Shard B" sub={frame >= c.ab ? 'leader: got ②' : 'leader'} color={C.good} p={sh} s={spot(frame, c.ab, 0)} bob={drift(frame, 2, 2)} />
      <Box x={560} y={635} w={440} h={135} title="B follower" sub="fresh" subColor={C.good} color={C.good} p={sh} s={spot(frame, c.ab + 30, 0)} bob={drift(frame, 3, 2)} />
      <div style={{position: 'absolute', left: 120, top: 594, width: 880, textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.bad, opacity: prog(frame, c.shards + 120, 16)}}>no global order between shards</div>
      {frame >= c.qa && !qIn && (
        <div style={{position: 'absolute', left: 470 + 60 * ((frame - c.qa) / (qArrive - c.qa)), top: 520, transform: 'translate(-50%, -50%)', backgroundColor: C.blue, color: '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 30, padding: '6px 12px', borderRadius: 12}}>①</div>
      )}
      <Packet x1={450} y1={700} x2={560} y2={700} at={c.ab} len={20} color={C.good} label="②" />
      {/* agent reads both followers */}
      <div style={{position: 'absolute', left: 1180, top: 455, width: 620, height: 315, boxSizing: 'border-box', padding: '18px 24px', borderRadius: 26, backgroundColor: C.ink, color: '#fff', opacity: Math.max(0.3 * prog(frame, c.shards + 100, 20), prog(frame, c.read - 30, 18)), border: `5px solid ${spot(frame, c.read, 0) > 0.05 ? C.bad : '#39405A'}`}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#8FA8FF'}}>agent reads A + B followers</div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 12, marginTop: 14}}>
          <Row color={qIn ? C.blue : C.muted} bg={qIn ? C.blueSoft : '#2A3146'} size={32} p={prog(frame, c.read, 14)} style={{color: qIn ? C.ink : '#9AA0B4', border: qIn ? undefined : '3px dashed #9AA0B4'}}>
            ① {qIn ? 'Where’s my order?' : '(missing)'}
          </Row>
          <Row color={C.good} bg={C.goodSoft} size={32} p={prog(frame, c.read + 20, 14)} s={spot(frame, c.read + 20, 0.1)}>
            ② At your gate!
          </Row>
        </div>
      </div>
      <LoopPacket x1={1000} y1={520} x2={1180} y2={560} from={c.read - 20} period={90} color={C.ink} label="read" />
      <LoopPacket x1={1000} y1={700} x2={1180} y2={660} from={c.read - 20} period={90} offset={0.4} color={C.ink} label="read" />
      {/* fixes */}
      <div style={{position: 'absolute', left: 120, top: 810, width: 1060, height: 175, boxSizing: 'border-box', padding: '18px 28px', borderRadius: 26, backgroundColor: C.card, border: `4px solid ${C.good}`, ...lit(frame, c.fix, c.track, C.good).style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44}}>Fix: related writes → same shard</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 14}}>
          <Chip color={C.ink} bg={C.amberSoft} size={32}>shard by conversation #77</Chip>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.muted}}>→</div>
          <Slot t="①" w={90} color={C.blue} p={fix} />
          <Slot t="②" w={90} color={C.good} p={fix} />
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.good, opacity: fix}}>one log ✓</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 1220, top: 810, width: 580, height: 175, boxSizing: 'border-box', padding: '18px 26px', borderRadius: 26, backgroundColor: C.ink, color: '#fff', ...lit(frame, c.track, undefined, C.amber).style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, lineHeight: 1.1}}>Not always possible?</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#FFB938', marginTop: 10}}>track causal dependencies</div>
      </div>
    </S602>
  );
};
