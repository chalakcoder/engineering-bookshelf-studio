import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Box, Layer, LoopPacket, Packet, Rep, S604, Ver, Verdict, Wire, cues, lit, pulse} from './kit';

const RX = [560, 960, 1360];

export const S10ReadDuringWrite: React.FC = () => {
  const c = cues(10);
  const frame = useCurrentFrame();
  const r1has = frame >= 90;
  const failed = prog(frame, c.partial + 60, 14);
  const flick = frame >= c.norollback + 90 ? Math.floor((frame - c.norollback - 90) / 30) % 2 === 0 : true;
  return (
    <S604 n={10} kicker="Where quorums break · 2 and 3" title="A read during a write">
      <Layer>
        <Wire x1={460} y1={380} x2={556} y2={380} p={prog(frame, 20, 14)} color={C.good} dots={0} />
        <Wire x1={740} y1={464} x2={900} y2={556} p={prog(frame, c.ra, 14)} color={C.blue} dots={0} />
        <Wire x1={1140} y1={464} x2={980} y2={556} p={prog(frame, c.ra, 14)} color={C.blue} dots={0} />
        <Wire x1={1140} y1={464} x2={1300} y2={556} p={prog(frame, c.rb, 14)} color={C.amber} dots={0} />
        <Wire x1={1540} y1={464} x2={1380} y2={556} p={prog(frame, c.rb, 14)} color={C.amber} dots={0} />
      </Layer>
      <Box x={120} y={300} w={340} h={160} title="Writer" sub={failed > 0.5 ? 'told: FAILED' : 'writing v8…'} subColor={failed > 0.5 ? C.bad : C.muted} color={failed > 0.5 ? C.bad : C.ink} titleSize={50} p={prog(frame, 0, 18)} s={spot(frame, c.partial + 60, 0.15)} bob={drift(frame, 0, 3)} />
      {RX.map((x, i) => (
        <Rep
          key={i}
          x={x}
          y={300}
          w={360}
          h={160}
          name={`R${i + 1}`}
          v={i === 0 && r1has ? 8 : 7}
          vs={i === 0 ? Math.max(spot(frame, 90, 0), spot(frame, c.norollback, 0.3) * (0.6 + 0.4 * pulse(frame, c.norollback, 40))) : 0}
          status={i === 0 ? (r1has ? (frame >= c.norollback ? 'kept v8!' : 'got v8') : 'replica') : frame >= c.partial + 60 ? 'never got v8' : 'v8 in flight…'}
          statusColor={i === 0 && frame >= c.norollback ? C.bad : i === 0 ? C.good : frame >= c.partial + 60 ? C.bad : C.muted}
          color={i === 0 ? C.good : C.blue}
          p={prog(frame, 6 + i * 8, 18)}
          s={i === 0 ? spot(frame, c.norollback, 0.2) : 0}
          bob={drift(frame, i + 1, 3)}
        />
      ))}
      <Packet x1={470} y1={380} x2={560} y2={380} at={50} len={30} color={C.good} label="v8" />
      {frame < c.partial + 60 && [1, 2].map((i) => <LoopPacket key={i} x1={470} y1={278} x2={RX[i] + 180} y2={278} from={40 + i * 20} period={200} color={C.muted} label="v8" />)}
      <div style={{position: 'absolute', left: 1180, top: 250, fontFamily: HEAD, fontWeight: 700, fontSize: 56, color: C.bad, opacity: failed}}>✕</div>
      <div style={{position: 'absolute', left: 1600, top: 250, fontFamily: HEAD, fontWeight: 700, fontSize: 56, color: C.bad, opacity: failed}}>✕</div>
      {/* readers */}
      <Box x={760} y={560} w={360} h={150} title="Reader A" sub="R1 + R2" color={C.blue} titleSize={44} p={prog(frame, c.ra, 18)} s={spot(frame, c.ra + 40, 0.1)} bob={drift(frame, 5, 2)}>
        <div style={{position: 'absolute', right: 20, top: 46}}>{frame >= c.ra + 40 && <Ver v={8} s={spot(frame, c.ra + 40, 0)} />}</div>
      </Box>
      <Box x={1180} y={560} w={360} h={150} title="Reader B" sub="R2 + R3" color={C.amber} titleSize={44} p={prog(frame, c.rb, 18)} s={spot(frame, c.rb + 40, 0.1)} bob={drift(frame, 6, 2)}>
        <div style={{position: 'absolute', right: 20, top: 46}}>{frame >= c.rb + 40 && <Ver v={7} s={spot(frame, c.rb + 40, 0)} />}</div>
      </Box>
      <div style={{position: 'absolute', left: 760, top: 750, width: 780, ...lit(frame, c.back, c.partial, C.bad).style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: C.bad, backgroundColor: C.badSoft, borderRadius: 18, padding: '12px 24px', textAlign: 'center'}}>v8, then v7: time went backwards ↺</div>
      </div>
      {/* half-done write */}
      <div style={{position: 'absolute', left: 120, top: 500, width: 560, ...lit(frame, c.partial, undefined, C.bad).style}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.muted, lineHeight: 1.4}}>
          OKs: R1 only
          <br />1 &lt; w = 2
        </div>
      </div>
      <Verdict x={120} y={620} p={failed} color={C.bad} s={spot(frame, c.partial + 60, 0.1)} size={40}>
        reported: FAILED
      </Verdict>
      <div style={{position: 'absolute', left: 120, top: 730, width: 600, ...lit(frame, c.norollback, undefined, C.bad).style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: C.ink}}>…but R1 is not rolled back</div>
      </div>
      {/* flicker strip */}
      <div style={{position: 'absolute', left: 120, top: 860, width: 1680, height: 120, boxSizing: 'border-box', borderRadius: 24, backgroundColor: C.ink, display: 'flex', alignItems: 'center', gap: 26, padding: '0 34px', opacity: prog(frame, c.norollback + 60, 18)}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 34, color: '#C8CCD8'}}>later reads:</div>
        {[8, 7, 8, 7, 8].map((v, k) => (
          <div key={k} style={{opacity: prog(frame, c.norollback + 80 + k * 18, 12)}}>
            <Ver v={v} size={38} s={k === 4 && flick ? 0.6 : 0} />
          </div>
        ))}
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: '#FFB938', marginLeft: 20, opacity: prog(frame, c.norollback + 190, 16)}}>the hook's ghost item</div>
      </div>
    </S604>
  );
};
