import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, prog, spot} from '../common';
import {Big, Box, M, Overlay, Packet, S12, T, Tag, Wire, cues, pulse} from './kit';

export const S11Exactly: React.FC = () => {
  const c = cues(11);
  const f = useCurrentFrame();
  const crashAt = c.crash + 50;
  const crashed = f >= crashAt && f < c.retry + 40;
  const cS = spot(f, crashAt, 0);
  const cards = [
    {at: c.micro, next: c.checkpoint, t: 'Microbatch', s: 'Spark', col: C.blue},
    {at: c.checkpoint, next: c.atomic, t: 'Checkpoint', s: 'Flink', col: C.amber},
    {at: c.atomic, next: c.idem, t: 'Atomic commit', s: 'Kafka', col: C.good},
    {at: c.idem, next: undefined, t: 'Idempotence', s: 'at the edges', col: C.ink},
  ];
  return (
    <S12 n={11} kicker="Fault tolerance" title="Exactly-once, effectively">
      <Box x={120} y={300} w={380} h={220} at={c.crash} color={C.good} seed={0}>
        <M color={C.good}>EVENT</M>
        <T>Cashback ₹50</T>
      </Box>
      <Box x={700} y={290} w={440} h={240} at={c.crash + 10} hot={crashAt} color={crashed ? C.bad : C.blue} bg={crashed ? C.badSoft : C.card} seed={1}>
        <T color={crashed ? C.bad : C.blue}>Processor</T>
        <div style={{marginTop: 18, fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: crashed ? C.bad : C.good, transform: `rotate(${crashed ? Math.sin(f / 2) * 3 * cS : 0}deg)`}}>
          {f < crashAt ? 'processing…' : crashed ? '💥 crash before commit' : '↻ retry'}
        </div>
      </Box>
      <Box x={1340} y={280} w={460} h={260} at={c.crash + 20} hot={c.retry} color={C.ink} seed={2}>
        <T>Wallet</T>
        <div style={{marginTop: 12, opacity: prog(f, c.retry + 20), fontFamily: MONO, fontWeight: 600, fontSize: 34, color: C.bad, textDecoration: f >= c.retry + 90 ? 'line-through' : 'none'}}>₹50 + ₹50 = ₹100 ✗</div>
        <Big color={C.good} size={52} style={{marginTop: 12, opacity: prog(f, c.retry + 90)}}>
          ₹50, once ✓
        </Big>
      </Box>
      <div style={{position: 'absolute', left: 1340, top: 562, opacity: prog(f, c.retry + 130), transform: `scale(${1 + 0.06 * spot(f, c.retry + 130, 0)})`, transformOrigin: 'left center'}}>
        <Tag color={C.good} size={30}>runs twice, counts once</Tag>
      </div>
      <Overlay>
        <Wire x1={506} y1={410} x2={692} y2={410} at={c.crash + 10} color={C.good} />
        <Packet pts={[[506, 410], [692, 410]]} start={c.crash + 20} period={40} color={C.good} />
        <Wire x1={1146} y1={410} x2={1332} y2={410} at={c.retry + 20} color={crashed ? C.bad : C.blue} flow={!crashed} period={40} />
      </Overlay>
      {cards.map((x, i) => {
        const left = 120 + i * 425;
        return (
          <Box key={x.t} x={left} y={640} w={400} h={320} at={x.at} next={x.next} color={x.col} seed={3 + i}>
            <T color={x.col}>{x.t}</T>
            <M style={{marginTop: 2}}>{x.s}</M>
            <div style={{marginTop: 22, height: 150, position: 'relative'}}>
              {i === 0 && (
                <div style={{display: 'flex', gap: 10}}>
                  {[0, 1, 2, 3].map((k) => (
                    <div key={k} style={{width: 72, height: 72, borderRadius: 10, backgroundColor: C.blue, opacity: Math.floor((f - x.at) / 20) % 4 === k ? 1 : 0.3}} />
                  ))}
                </div>
              )}
              {i === 0 && <M style={{marginTop: 14}}>~1 s blocks</M>}
              {i === 1 && (
                <svg width={350} height={140}>
                  <line x1={0} x2={350} y1={50} y2={50} stroke={C.line} strokeWidth={6} />
                  {[0, 1, 2, 3, 4, 5, 6].map((k) => {
                    const xx = (k * 60 + (f - x.at) * 1.5) % 420 - 30;
                    return <circle key={k} cx={xx} cy={50} r={10} fill={C.amber} />;
                  })}
                  {[0, 1].map((k) => {
                    const bx = (k * 210 + (f - x.at) * 1.5) % 420 - 30;
                    return <rect key={k} x={bx} y={20} width={8} height={60} fill={C.ink} />;
                  })}
                  <text x={0} y={125} fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.muted}>
                    | = barrier → snap
                  </text>
                </svg>
              )}
              {i === 2 && (
                <div style={{border: `4px dashed ${C.good}`, borderRadius: 14, padding: 6, display: 'flex', flexDirection: 'column', gap: 4, transform: `scale(${1 + 0.03 * pulse(f, 10)})`, transformOrigin: 'left top'}}>
                  {['output', 'state', 'offset'].map((t) => (
                    <Tag key={t} color={C.good} size={30} style={{alignSelf: 'flex-start'}}>
                      {t}
                    </Tag>
                  ))}
                </div>
              )}
              {i === 3 && (
                <>
                  <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.bad, opacity: prog(f, x.at + 20)}}>count += 1 ✗</div>
                  <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.good, marginTop: 14, opacity: prog(f, x.at + 70), transform: `scale(${1 + 0.08 * spot(f, x.at + 70, 0)})`, transformOrigin: 'left center'}}>
                    count = 17
                    <br />
                    @ offset 52 ✓
                  </div>
                </>
              )}
            </div>
          </Box>
        );
      })}
    </S12>
  );
};
