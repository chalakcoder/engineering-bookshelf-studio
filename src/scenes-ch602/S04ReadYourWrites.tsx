import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Box, Chip, Msg, Row, S602, Slot, cues, lit} from './kit';
import {NEW_ADDR, OLD_ADDR} from './kit';

const AX = 250;
const LX = 660;
const FX = 1070;

export const S04ReadYourWrites: React.FC = () => {
  const c = cues(4);
  const frame = useCurrentFrame();
  const repAt = c.write + 40;
  const repLen = 820;
  const arrived = frame >= repAt + repLen;
  const life = (x: number, i: number) => (
    <div key={x} style={{position: 'absolute', left: x - 3, top: 410, width: 0, height: 580 * prog(frame, 10 + i * 6, 30), borderLeft: `6px dashed ${C.line}`}} />
  );
  return (
    <S602 n={4} kicker="Anomaly 1 · Read your writes" title="Your own write vanishes">
      {[AX, LX, FX].map(life)}
      <Box x={120} y={280} w={260} h={130} title="Asha" sub="phone" color={C.ink} center bob={drift(frame, 0, 2)} />
      <Box x={520} y={280} w={280} h={130} title="Leader" sub={frame >= c.write + 30 ? '@ #2001' : '@ #2000'} color={C.amber} center s={spot(frame, c.write, 0)} bob={drift(frame, 1, 2)} />
      <Box
        x={920}
        y={280}
        w={300}
        h={130}
        title="Follower 2"
        sub={arrived ? '@ #2001' : '@ #1998'}
        subColor={arrived ? C.good : C.bad}
        color={C.blue}
        center
        s={spot(frame, c.stale, 0)}
        bob={drift(frame, 2, 2)}
      />
      {/* write → leader, OK back */}
      <Msg x1={AX} y1={480} x2={LX} y2={480} at={c.write} color={C.amber} label={`SET addr = ${NEW_ADDR}`} labelDy={-52} />
      <div style={{position: 'absolute', left: LX + 20, top: 450, opacity: prog(frame, c.write + 30, 14)}}>
        <Slot t="#2001" w={150} color={C.amber} s={spot(frame, c.write + 30, 0)} />
      </div>
      <Msg x1={LX} y1={570} x2={AX} y2={570} at={c.ok} color={C.good} label="OK ✓" labelDy={-50} />
      {/* slow replication */}
      <Msg x1={LX} y1={600} x2={FX} y2={960} at={repAt} len={repLen} color={C.blue} dash label="" />
      <div style={{position: 'absolute', left: 640, top: 930, opacity: prog(frame, repAt + 200, 16), fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.blue, transform: `translateY(${drift(frame, 3, 3)}px)`}}>#2001 in flight…</div>
      {/* read → follower 2 */}
      <Msg x1={AX} y1={680} x2={FX} y2={680} at={c.read} color={C.ink} label="GET addr (refresh)" labelDy={-50} />
      <div style={{position: 'absolute', left: FX + 20, top: 650, ...lit(frame, c.stale, c.old, C.bad).style}}>
        <Chip color="#fff" bg={C.bad}>only #1998</Chip>
      </div>
      <Msg x1={FX} y1={780} x2={AX} y2={780} at={c.old} color={C.bad} label={OLD_ADDR} labelDy={-50} />
      <div style={{position: 'absolute', left: 120, top: 830, width: 380}}>
        <Row p={prog(frame, c.old + 30, 16)} s={spot(frame, c.old + 30, 0.2)} color={C.bad} bg={C.badSoft} size={36}>
          “My change is gone?!”
        </Row>
      </div>
      <div style={{position: 'absolute', left: 120, top: 935, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, opacity: prog(frame, c.old + 120, 16)}}>
        lag: ms · refresh: faster
      </div>
      {/* the guarantee */}
      <div
        style={{
          position: 'absolute',
          left: 1320,
          top: 280,
          width: 480,
          height: 700,
          boxSizing: 'border-box',
          padding: '24px 28px',
          borderRadius: 26,
          backgroundColor: C.card,
          border: `4px solid ${C.good}`,
          borderTop: `16px solid ${C.good}`,
          ...lit(frame, c.need, undefined, C.good).style,
        }}
      >
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.good}}>GUARANTEE NEEDED</div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 46, lineHeight: 1.05, marginTop: 8}}>Read-after-write consistency</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginTop: 8}}>a.k.a. read-your-writes</div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 16, marginTop: 26}}>
          <Row p={prog(frame, c.need + 120, 16)} color={C.good} bg={C.goodSoft} size={36}>
            Your own writes: always visible
          </Row>
          <Row p={prog(frame, c.others, 16)} s={spot(frame, c.others, 0)} color={C.amber} bg={C.amberSoft} size={36}>
            Others’ writes: may lag a bit
          </Row>
        </div>
        <div style={{position: 'absolute', left: 28, right: 28, bottom: 24, display: 'flex', alignItems: 'center', justifyContent: 'space-between', opacity: prog(frame, c.others + 90, 16)}}>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>how? 3 fixes</div>
          <div style={{display: 'flex', gap: 10}}>
            {['1', '2', '3'].map((n, i) => (
              <div key={n} style={{width: 56, height: 56, borderRadius: 28, backgroundColor: C.good, color: '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 32, textAlign: 'center', lineHeight: '56px', transform: `translateY(${drift(frame, i, 4)}px)`}}>
                {n}
              </div>
            ))}
          </div>
        </div>
      </div>
    </S602>
  );
};
