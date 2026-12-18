import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, prog, spot} from '../common';
import {Box, Chip, LogStrip, M, Overlay, Phone, S13, SBox, T, Txt, Wire, along, cues} from './kit';

export const S08Paths: React.FC = () => {
  const c = cues(8);
  const f = useCurrentFrame();
  const wShare = f < c.move ? 0.35 : 0.35 + 0.35 * prog(f, c.move, 40) + 0.03 * Math.sin((f - c.move) / 20);
  // score events
  const e1 = c.score;
  const e2 = c.offline + 30;
  const recon = c.offline + 120;
  const score = (phone: number) => {
    let s = f >= e1 + 70 ? '188/4' : '182/4';
    if (f >= e2 + 70 && (phone !== 2 || f >= recon)) s = '192/4';
    return s;
  };
  const offline = f >= c.offline && f < recon;
  const ev = (start: number) => {
    const a = along(f, start, start + 20, 200, 840, 300, 840);
    const b = along(f, start + 20, start + 45, 520, 840, 600, 840);
    const d = along(f, start + 45, start + 70, 850, 840, 990, 840);
    if (a.k > 0 && a.k < 1) return a;
    if (b.k > 0 && b.k < 1) return b;
    if (d.k > 0 && d.k < 1) return d;
    return null;
  };
  const p1 = ev(e1);
  const p2 = ev(e2);
  return (
    <S13 n={8} kicker="Write path meets read path" title="Push it to the screen">
      <Box x={120} y={290} w={560} h={190} at={c.write} hot={c.write} color={C.blue} seed={0}>
        <T color={C.blue}>Write path</T>
        <M style={{marginTop: 6}}>eager · when data arrives</M>
        <M color={C.ink} style={{marginTop: 6}}>doc → tokenize → update</M>
      </Box>
      <Box x={760} y={290} w={400} h={190} at={0} hot={c.paths} color={C.ink} seed={1} style={{textAlign: 'center'}}>
        <T>Derived data</T>
        <M style={{marginTop: 10}}>index · cache</M>
      </Box>
      <Box x={1240} y={290} w={560} h={190} at={c.read} hot={c.read} color={C.amber} seed={2}>
        <T color={C.amber}>Read path</T>
        <M style={{marginTop: 6}}>lazy · when someone asks</M>
        <M color={C.ink} style={{marginTop: 6}}>query → look up → answer</M>
      </Box>
      <Overlay>
        <Wire x1={685} y1={385} x2={752} y2={385} at={c.write + 10} color={C.blue} flow period={35} />
        <Wire x1={1235} y1={385} x2={1168} y2={385} at={c.read + 10} color={C.amber} flow period={35} />
      </Overlay>
      <div style={{position: 'absolute', left: 120, top: 510, width: 1680, height: 80, opacity: prog(f, c.move), transform: `scale(${1 + spot(f, c.move, 0) * 0.02})`}}>
        <div style={{display: 'flex', height: 80, borderRadius: 18, overflow: 'hidden', border: `4px solid ${C.ink}`}}>
          <div style={{width: `${wShare * 100}%`, backgroundColor: C.blue, color: '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 32, display: 'flex', alignItems: 'center', paddingLeft: 24}}>
            work at write time
          </div>
          <div style={{flex: 1, backgroundColor: C.amber, color: '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 32, display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: 24}}>
            read time
          </div>
        </div>
      </div>
      <Box x={120} y={630} w={1680} h={360} at={c.screen} hot={c.screen} color={C.good} seed={3}>
        <T color={C.good}>Extend the write path to the phone</T>
      </Box>
      <Overlay>
        {f >= c.screen && (
          <g opacity={prog(f, c.screen + 5)}>
            <Txt x={1010} y={700} color={C.good} op={prog(f, c.score + 70)}>
              &lt; 1 s end to end
            </Txt>
            <Chip x={200} y={840} label="6" color={C.bad} r={42} op={f >= c.score ? 1 : 0.35} />
            <Txt x={200} y={920} anchor="middle" color={C.bad} op={prog(f, c.score)}>
              SIX!
            </Txt>
            <LogStrip x={300} y={805} labels={['e7', 'e8', 'e9']} times={[c.screen + 10, c.screen + 20, c.screen + 30]} cell={64} read={f >= e1 + 20 && f < e1 + 45 ? 2 : undefined} />
            <Txt x={300} y={790} color={C.blue}>
              log
            </Txt>
            <SBox x={600} y={790} w={245} h={100} label="stream job" size={30} color={C.ink} hot={e1 + 25} />
            <Wire x1={850} y1={840} x2={985} y2={840} at={c.screen + 20} color={C.good} width={5} />
            <Txt x={915} y={815} anchor="middle" color={C.good}>
              push
            </Txt>
            {p1 && <circle cx={p1.x} cy={p1.y} r={14} fill={C.bad} />}
            {p2 && <circle cx={p2.x} cy={p2.y} r={14} fill={C.bad} />}
            {[0, 1, 2].map((i) => {
              const isOff = i === 2 && offline;
              const upd = spot(f, i === 2 && f >= recon ? recon : f >= e2 + 70 ? e2 + 70 : e1 + 70, 0, 25);
              return (
                <Phone key={i} x={1010 + i * 260} y={712} w={190} h={270} screen={isOff ? '#D7D9DF' : '#fff'} stroke={upd > 0.1 ? C.good : C.ink}>
                  <text x={95} y={92} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.muted}>
                    IND
                  </text>
                  <text x={95} y={150} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={44 + upd * 6} fill={isOff ? C.muted : C.ink}>
                    {score(i)}
                  </text>
                  {isOff && (
                    <text x={95} y={205} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.bad}>
                      offline
                    </text>
                  )}
                  {i === 2 && f >= recon && (
                    <text x={95} y={205} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.good} opacity={prog(f, recon)}>
                      resumed
                    </text>
                  )}
                </Phone>
              );
            })}
            {f >= c.offline && (
              <Txt x={1790} y={700} anchor="end" color={offline ? C.bad : C.good} op={prog(f, c.offline)}>
                {offline ? 'offset 1042 saved' : 'resume @1042'}
              </Txt>
            )}
          </g>
        )}
      </Overlay>
    </S13>
  );
};
