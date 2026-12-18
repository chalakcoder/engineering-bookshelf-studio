import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog} from '../common';
import {Box, Chip, Layer, LoopPacket, Mono, S6, Wire, cues, emph} from './kit';

const Row: React.FC<{p: number; color: string; children: React.ReactNode}> = ({p, color, children}) => (
  <div style={{opacity: p, transform: `translateX(${(1 - p) * -30}px)`, fontFamily: MONO, fontWeight: 600, fontSize: 32, color, marginTop: 14, whiteSpace: 'nowrap'}}>{children}</div>
);

export const S08Lag: React.FC = () => {
  const c = cues(8);
  const frame = useCurrentFrame();
  const eLag = emph(frame, c.lag, c.ryw);
  const eEv = emph(frame, c.eventual, c.ryw);
  const g = prog(frame, c.eventual, 150) * (1 - prog(frame, c.ryw + 60, 60));
  const lagS = 0.3 + 0.15 * Math.sin(frame / 20) + g * 119;
  const lagTxt = lagS < 60 ? `${lagS.toFixed(1)} s` : `${(lagS / 60).toFixed(1)} min`;
  const panels = [
    {k: 'ryw', n: 'mono', t: 'Read your writes', fix: 'read own data from leader'},
    {k: 'mono', n: 'prefix', t: 'Monotonic reads', fix: 'pin each user to 1 replica'},
    {k: 'prefix', n: undefined, t: 'Consistent prefix', fix: 'related writes → 1 shard'},
  ] as const;
  return (
    <S6 n={8} kicker="The price of async" title="Replication lag">
      <Layer>
        <Wire x1={460} y1={360} x2={990} y2={360} p={prog(frame, 5, 20)} color={C.blue} dots={0} dash />
      </Layer>
      <Box x={120} y={290} w={340} h={140} color={C.amber} title="Leader" sub="has it" p={prog(frame, 0, 18)} />
      <Box x={1000} y={290} w={340} h={140} color={C.blue} title="Follower" sub="not yet" p={prog(frame, 0, 18)} bob={drift(frame, 1, 3)} />
      <LoopPacket x1={470} y1={360} x2={985} y2={360} from={10} period={Math.round(90 + g * 200)} color={C.blue} label="change" />
      <Box x={1400} y={290} w={400} h={140} p={eLag.p} s={Math.max(eLag.s, eEv.s)} color={g > 0.3 ? C.bad : C.good} title={lagTxt} sub="lag" titleSize={56} />
      <div style={{position: 'absolute', left: 460, top: 400, width: 540, textAlign: 'center', opacity: eEv.p}}>
        <Mono color={C.bad} size={30}>eventually = no upper bound</Mono>
      </div>
      {panels.map((pn, i) => {
        const at = c[pn.k];
        const e = emph(frame, at, pn.n ? c[pn.n] : undefined);
        const r = (d: number) => prog(frame, at + d, 15);
        return (
          <Box key={pn.k} x={120 + i * 570} y={500} w={540} h={480} p={e.p} s={e.s} dim={e.dim * 0.6} color={i === 0 ? C.blue : i === 1 ? C.amber : C.bad} style={{justifyContent: 'flex-start', padding: '22px 26px'}}>
            <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44}}>{pn.t}</div>
            <div style={{height: 220, marginTop: 6}}>
              {i === 0 && (
                <>
                  <Row p={r(20)} color={C.good}>post → leader ✓</Row>
                  <Row p={r(70)} color={C.bad}>refresh → follower</Row>
                  <Row p={r(100)} color={C.bad}>your post: missing ✗</Row>
                </>
              )}
              {i === 1 && (
                <>
                  <Row p={r(20)} color={C.good}>read 1 → 1 comment</Row>
                  <Row p={r(60)} color={C.bad}>read 2 → 0 comments</Row>
                  <Row p={r(100)} color={C.bad}>time went backward ↺</Row>
                </>
              )}
              {i === 2 && (
                <>
                  <Row p={r(30)} color={C.bad}>A: "Yes, 4 pm."</Row>
                  <Row p={r(110)} color={C.ink}>Q: "Ship today?"</Row>
                  <Row p={r(150)} color={C.bad}>answer before question</Row>
                </>
              )}
            </div>
            <div style={{opacity: r(i === 0 ? 150 : i === 1 ? 170 : 200), marginTop: 'auto'}}>
              <Mono color={C.good} size={30}>FIX</Mono>
              <Chip color={C.good} bg={C.goodSoft} size={30} style={{marginTop: 8}}>
                {pn.fix}
              </Chip>
            </div>
          </Box>
        );
      })}
    </S6>
  );
};
