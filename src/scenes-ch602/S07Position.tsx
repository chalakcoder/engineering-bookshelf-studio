import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Box, Chip, Layer, Note, Packet, Phone, Row, S602, Wire, cues, lit, tick} from './kit';
import {NEW_ADDR} from './kit';

export const S07Position: React.FC = () => {
  const c = cues(7);
  const frame = useCurrentFrame();
  const f2pos = tick(frame, c.wait + 20, 90, 1998, 2001);
  const f2ok = f2pos >= 2001;
  const mono = (t: React.ReactNode, col: string, p: number, s = 0) => (
    <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 34, color: col, marginTop: 6, opacity: p, transform: `scale(${1 + 0.05 * s})`, transformOrigin: 'left center'}}>{t}</div>
  );
  return (
    <S602 n={7} kicker="Read your writes · fix 3" title="Remember your write’s position">
      <Phone x={120} y={280} w={430} h={470} title="Asha’s app">
        <Row p={prog(frame, c.pos, 16)} s={spot(frame, c.pos, 0.15)} color={C.amber} bg={C.amberSoft} mono>
          last write: #2001
        </Row>
        <Row p={prog(frame, c.ask, 16)} s={spot(frame, c.ask, 0)} color={C.blue} bg={C.blueSoft} mono size={30}>
          GET addr
          <br />
          need ≥ #2001
        </Row>
        <Row p={prog(frame, c.route + 60, 16)} color={C.good} bg={C.goodSoft} mono>
          {NEW_ADDR} ✓
        </Row>
      </Phone>
      <Layer>
        <Wire x1={550} y1={520} x2={1056} y2={380} p={prog(frame, c.route, 16)} color={C.good} dots={frame >= c.route + 60 ? 1 : 0} period={70} />
        <Wire x1={550} y1={560} x2={1056} y2={620} p={prog(frame, c.ask, 16)} color={C.blue} dots={0} dash />
      </Layer>
      <Packet x1={550} y1={560} x2={1060} y2={620} at={c.ask + 10} len={30} color={C.blue} label="≥ #2001?" />
      <Packet x1={550} y1={520} x2={1060} y2={380} at={c.route + 10} len={30} color={C.good} label="≥ #2001?" />
      <Packet x1={1060} y1={620} x2={550} y2={600} at={c.wait + 120} len={30} color={C.good} label={NEW_ADDR} />
      <Box x={1060} y={280} w={740} h={200} title="Follower 1 @ #2003" color={C.good} s={spot(frame, c.route, 0.15)} bob={drift(frame, 0, 3)}>
        {mono('2003 ≥ 2001 ✓  serve it', C.good, prog(frame, c.route + 30, 16))}
      </Box>
      <Box x={1060} y={510} w={740} h={230} title={`Follower 2 @ #${f2pos}`} color={f2ok ? C.good : C.bad} s={Math.max(spot(frame, c.ask + 40, 0), spot(frame, c.wait, 0))} bob={drift(frame, 1, 3)}>
        {mono(f2ok ? '2001 ≥ 2001 ✓  now serve' : '1998 < 2001 ✗  too stale', f2ok ? C.good : C.bad, prog(frame, c.ask + 40, 16))}
        {mono(frame >= c.wait ? 'option B: wait, catch up…' : 'option A: send elsewhere', C.muted, prog(frame, c.route, 16))}
      </Box>
      {/* what kind of timestamp */}
      <Note x={120} y={790} w={540} h={195} title="Logical: log position" line="#2001 · no clocks ✓" color={C.good} style={lit(frame, c.logical, c.mongo, C.good).style} size={42} />
      <Note x={690} y={790} w={540} h={195} title="Wall clock: 10:00:03" line="needs synced clocks → Ch 9" color={C.amber} style={lit(frame, c.logical + 110, c.mongo, C.amber).style} size={42} />
      <div style={{position: 'absolute', left: 1260, top: 790, width: 540, height: 195, boxSizing: 'border-box', padding: '16px 24px', borderRadius: 22, backgroundColor: C.ink, color: '#fff', ...lit(frame, c.mongo, undefined, C.blue).style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40}}>Real systems</div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 8, marginTop: 8, alignItems: 'flex-start'}}>
          <div style={{transform: `translateY(${drift(frame, 2, 2)}px)`}}>
            <Chip color={C.ink} bg="#5FD39A" size={30}>
              MongoDB causal sessions
            </Chip>
          </div>
          <div style={{opacity: prog(frame, c.mongo + 80, 14), transform: `translateY(${drift(frame, 3, 2)}px)`}}>
            <Chip color={C.ink} bg="#8FA8FF" size={30}>
              Postgres: replayed LSN
            </Chip>
          </div>
        </div>
      </div>
    </S602>
  );
};
