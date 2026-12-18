import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Bar, Box, Cross, LoopPacket, Msg, S601, Slot, cues, lit, tick} from './kit';

const LOG = [879, 880, 881, 882, 883, 884, 885, 886, 887, 888];
const X0 = 160;
const SW = 150;
const GAP = 10;
const slotX = (i: number) => X0 + i * (SW + GAP);

export const S07FollowerCrash: React.FC = () => {
  const c = cues(7);
  const frame = useCurrentFrame();
  const down = prog(frame, 20, 12) * (1 - prog(frame, c.ask - 20, 15));
  const pos = frame < c.apply ? 882 : tick(frame, c.apply, 60, 882, 888);
  const keep = frame >= c.keep;
  const disk = prog(frame, c.full + 30, 160) * 0.95 + 0.25 * (1 - prog(frame, c.full + 30, 160));
  const eKeep = lit(frame, c.keep, c.full, C.amber);
  const eFull = lit(frame, c.full, c.reseed, C.bad);
  const eRe = lit(frame, c.reseed, undefined, C.blue);
  const markX = slotX(pos - 879) + SW / 2;
  return (
    <S601 n={7} kicker="Handling outages · followers" title="When a follower crashes">
      <div style={{position: 'absolute', left: X0, top: 288, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, opacity: prog(frame, 0, 16)}}>leader's replication log</div>
      <div style={{position: 'absolute', left: X0, top: 335, display: 'flex', gap: GAP}}>
        {LOG.map((id, i) => {
          const sent = frame >= c.apply && id > 882 && id <= pos;
          const old = keep && id <= 882;
          const must = keep && id > 882;
          return (
            <Slot
              key={id}
              t={`#${id}`}
              w={SW}
              color={old ? C.line : must ? C.amber : sent ? C.good : C.blue}
              p={prog(frame, 4 + i * 3, 14)}
              s={id === 882 ? spot(frame, c.last, 0.2) : sent ? spot(frame, c.apply + (id - 883) * 10, 0) : 0}
            />
          );
        })}
      </div>
      {/* bookmark: follower 2's last applied position, sliding along the log */}
      <div style={{position: 'absolute', left: markX - 60, top: 404, width: 120, textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#fff', backgroundColor: C.amber, borderRadius: 10, padding: '2px 0', opacity: prog(frame, c.last, 14), transform: `scale(${1 + 0.08 * spot(frame, c.last, 0)})`}}>
        ▲ F2
      </div>
      <Box
        x={500}
        y={470}
        w={440}
        h={160}
        title="Follower 2"
        sub={down > 0.5 ? 'power cut' : `last applied #${pos}`}
        subColor={down > 0.5 ? C.bad : pos === 888 ? C.good : C.amber}
        color={down > 0.5 ? C.bad : C.blue}
        p={prog(frame, 0, 18)}
        s={Math.max(spot(frame, c.last, 0.15), spot(frame, c.ask, 0.1))}
        bob={drift(frame, 0, 3)}
      />
      <Cross x={920} y={480} size={76} p={down} />
      <Box x={1360} y={470} w={420} h={160} title="Leader" sub={keep ? 'keeps #883 onward' : 'at #888'} subColor={keep ? C.amber : C.muted} color={C.amber} p={prog(frame, 0, 18)} s={eKeep.s} bob={drift(frame, 1, 3)} />
      <Msg x1={944} y1={515} x2={1356} y2={515} at={c.ask} color={C.amber} label="send after #882" />
      <LoopPacket x1={1356} y1={590} x2={944} y2={590} from={c.apply} period={45} until={c.apply + 75} color={C.good} label="#883…" />
      <LoopPacket x1={1356} y1={590} x2={944} y2={590} from={c.apply + 90} period={100} color={C.blue} label="live" />
      {/* cost 1: retention */}
      <div style={{position: 'absolute', left: 120, top: 680, width: 1080, boxSizing: 'border-box', padding: '14px 24px', borderRadius: 20, backgroundColor: C.amberSoft, border: `4px solid ${C.amber}`, ...eKeep.style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40}}>Leader keeps the log until every follower has it</div>
      </div>
      {/* cost 2: disk fills */}
      <div style={{position: 'absolute', left: 1250, top: 680, width: 530, height: 300, boxSizing: 'border-box', padding: '16px 24px', borderRadius: 22, backgroundColor: C.card, border: `4px solid ${C.bad}`, ...eFull.style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40}}>Leader disk</div>
        <div style={{position: 'relative', height: 60, marginTop: 12}}>
          <Bar x={0} y={0} w={470} v={disk} color={disk > 0.8 ? C.bad : C.amber} label={`${Math.round(disk * 100)}% · WAL`} h={54} />
        </div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.bad, marginTop: 14, lineHeight: 1.25}}>
          PostgreSQL slot keeps WAL
          <br />
          for a gone follower
        </div>
      </div>
      {/* cost 3: re-seed */}
      <div style={{position: 'absolute', left: 120, top: 830, width: 1080, boxSizing: 'border-box', padding: '14px 24px', borderRadius: 20, backgroundColor: C.blueSoft, border: `4px solid ${C.blue}`, ...eRe.style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40}}>Log already deleted? Rebuild from a snapshot</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginTop: 4}}>back to the previous scene's recipe</div>
      </div>
    </S601>
  );
};
