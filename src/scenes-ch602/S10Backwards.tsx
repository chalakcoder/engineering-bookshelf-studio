import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Box, Layer, Packet, Phone, Row, S602, Wire, cues, lit} from './kit';

export const S10Backwards: React.FC = () => {
  const c = cues(10);
  const frame = useCurrentFrame();
  const seen = frame >= c.r1 + 40;
  const gone = prog(frame, c.gone, 16);
  // step chart geometry
  const CX = 640;
  const CY = 720;
  const CW = 1160;
  const CH = 270;
  const yOf = (v: number) => CY + 70 + (CH - 100) * (1 - (v - 1995) / 12);
  const x1 = CX + 300;
  const x2 = CX + 760;
  const p1 = prog(frame, c.r1 + 40, 20);
  const p2 = prog(frame, c.gone, 20);
  const back = prog(frame, c.back, 20);
  return (
    <S602 n={10} kicker="Anomaly 2 · Monotonic reads" title="Time goes backwards">
      <Phone x={120} y={280} w={460} h={480} title="Spice Hub · reviews">
        <Row color={C.muted} bg="#F1EFE8" size={32} p={prog(frame, 10, 16)}>
          Meera ★4 “Good dal”
        </Row>
        <Row color={gone > 0.5 ? C.bad : C.good} bg={gone > 0.5 ? C.badSoft : C.goodSoft} size={32} p={seen ? 1 - gone * 0.6 : 0} s={Math.max(spot(frame, c.r1 + 40, 0), spot(frame, c.gone, 0))} strike={gone > 0.5}>
          Ravi ★5 “Best biryani!”
        </Row>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: frame >= c.r2 ? C.bad : C.blue, textAlign: 'center', marginTop: 'auto', opacity: prog(frame, c.r1, 14)}}>
          {frame >= c.r2 ? 'refresh 2 → F2' : 'refresh 1 → F1'}
        </div>
      </Phone>
      <Layer>
        <Wire x1={930} y1={420} x2={930} y2={496} p={prog(frame, 30, 16)} color={C.blue} dots={1} period={50} />
        <Wire x1={1160} y1={400} x2={1236} y2={540} p={prog(frame, 30, 16)} color={C.blue} dots={1} period={160} dash />
      </Layer>
      <Box x={700} y={280} w={460} h={140} title="Leader @ #2005" color={C.amber} s={spot(frame, c.ravi, 0)} bob={drift(frame, 0, 3)} />
      <div style={{position: 'absolute', left: 1240, top: 280, width: 560, ...lit(frame, c.ravi, c.r1, C.amber).style}}>
        <Row color={C.amber} bg={C.amberSoft} size={36}>
          Ravi posts a review
          <div style={{fontFamily: MONO, fontSize: 30, color: C.muted}}>→ log #2005</div>
        </Row>
      </div>
      <Box x={700} y={500} w={460} h={150} title="Follower 1" sub="@ #2005 · fresh" subColor={C.good} color={C.blue} s={spot(frame, c.r1, 0)} bob={drift(frame, 1, 3)} />
      <Box x={1240} y={500} w={560} h={150} title="Follower 2" sub="@ #1999 · behind" subColor={C.bad} color={C.bad} s={spot(frame, c.r2, 0)} bob={drift(frame, 2, 3)} />
      <Packet x1={580} y1={520} x2={700} y2={575} at={c.r1} len={24} color={C.blue} label="read" />
      <Packet x1={580} y1={685} x2={1300} y2={655} at={c.r2} len={40} color={C.bad} label="read" />
      {/* what Asha has seen */}
      <div style={{position: 'absolute', left: CX, top: CY, width: CW, height: CH, boxSizing: 'border-box', borderRadius: 26, backgroundColor: C.card, border: `4px solid ${back > 0.5 ? C.bad : C.line}`, opacity: prog(frame, c.r1 + 20, 18)}}>
        <div style={{position: 'absolute', left: 26, top: 14, fontFamily: HEAD, fontWeight: 700, fontSize: 40}}>Newest data Asha has seen</div>
      </div>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={CX + 40} y1={yOf(1999)} x2={CX + 40 + (x1 - CX - 40) * p1} y2={yOf(1999)} stroke={C.line} strokeWidth={6} opacity={p1} />
        <line x1={x1} y1={yOf(1999)} x2={x1} y2={yOf(1999) + (yOf(2005) - yOf(1999)) * p1} stroke={C.good} strokeWidth={8} opacity={p1} />
        <line x1={x1} y1={yOf(2005)} x2={x1 + (x2 - x1) * p2} y2={yOf(2005)} stroke={C.good} strokeWidth={8} opacity={p1} />
        <line x1={x2} y1={yOf(2005)} x2={x2} y2={yOf(2005) + (yOf(1999) - yOf(2005)) * back} stroke={C.bad} strokeWidth={10} />
        {back > 0.95 && <polygon points={`${x2},${yOf(1999) + 14} ${x2 - 18},${yOf(1999) - 16} ${x2 + 18},${yOf(1999) - 16}`} fill={C.bad} />}
      </svg>
      {[
        {x: x1, v: '#2005', at: c.r1 + 50, col: C.good, y: yOf(2005) + 14},
        {x: x2, v: '#1999', at: c.back + 20, col: C.bad, y: yOf(1999) - 10},
      ].map((l) => (
        <div key={l.v} style={{position: 'absolute', left: l.x + 20, top: l.y, fontFamily: MONO, fontWeight: 600, fontSize: 32, color: l.col, opacity: prog(frame, l.at, 14)}}>
          {l.v}
        </div>
      ))}
      {[
        {x: x1, t: 'refresh 1 (F1)', at: c.r1 + 40},
        {x: x2, t: 'refresh 2 (F2)', at: c.gone},
      ].map((l) => (
        <div key={l.t} style={{position: 'absolute', left: l.x - 130, top: CY + 212, width: 260, textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, opacity: prog(frame, l.at, 14)}}>
          {l.t}
        </div>
      ))}
      <div style={{position: 'absolute', left: x2 + 150, top: CY + 110, fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: C.bad, opacity: prog(frame, c.back + 30, 16), lineHeight: 1.1}}>
        went
        <br />
        backwards!
      </div>
      <div style={{position: 'absolute', left: 120, top: 800, width: 460, height: 190, boxSizing: 'border-box', padding: '18px 24px', borderRadius: 24, backgroundColor: C.ink, color: '#fff', ...lit(frame, c.mono, undefined, C.good).style}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#5FD39A'}}>THE FIX’S NAME</div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 50, marginTop: 6}}>Monotonic reads</div>
      </div>
    </S602>
  );
};
