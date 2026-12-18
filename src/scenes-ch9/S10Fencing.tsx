import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, prog, spot} from '../common';
import {Box, M, Overlay, S9, T, Tag, Wire, cues, pulse} from './kit';

const IMPL = ['Raft term', 'Kafka epoch', 'ZooKeeper zxid', 'etcd revision', 'Chubby sequencer'];

const At: React.FC<{x: number; y: number; at: number; children: React.ReactNode}> = ({x, y, at, children}) => {
  const f = useCurrentFrame();
  const p = prog(f, at, 14);
  return <div style={{position: 'absolute', left: x, top: y, opacity: p, transform: `scale(${0.8 + 0.2 * p})`}}>{children}</div>;
};

export const S10Fencing: React.FC = () => {
  const c = cues(10);
  const f = useCurrentFrame();
  const w34 = c.t34 + 90;
  const highest = f >= w34 + 20 ? '34' : 'none';
  const rej = f >= c.reject + 40;
  const rejS = spot(f, c.reject + 40, 0.3);
  const c1 = f >= c.reject ? {t: 'ZOMBIE', col: C.bad} : f >= c.t34 ? {t: 'paused · expired', col: C.amber} : f >= c.t33 + 50 ? {t: '⏸ paused', col: C.blue} : {t: 'holds lease', col: C.good};
  return (
    <S9 n={10} kicker="Coping, part 2" title="Fencing tokens">
      <Box x={120} y={330} w={380} h={300} at={c.zombie} next={c.reject} color={C.ink} seed={0}>
        <T>Lock service</T>
        <M style={{marginTop: 14}}>tokens only go up</M>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 80, color: C.blue, marginTop: 10}}>{f >= c.t34 ? 34 : 33}</div>
      </Box>
      <Box x={720} y={300} w={480} h={180} at={c.zombie + 15} hot={c.reject} color={c1.col} bg={f >= c.reject ? C.badSoft : C.card} seed={1}>
        <T>Client 1</T>
        <div style={{marginTop: 14}}>
          <Tag color={c1.col} size={34} style={{opacity: f >= c.t33 + 50 && f < c.t34 ? 0.6 + 0.4 * pulse(f, 8) : 1}}>
            {c1.t}
          </Tag>
        </div>
      </Box>
      <Box x={720} y={520} w={480} h={180} at={c.t34} color={C.good} seed={2}>
        <T>Client 2</T>
        <div style={{marginTop: 14}}>
          <Tag color={C.good} size={34}>
            new lease holder
          </Tag>
        </div>
      </Box>
      <Box x={1420} y={330} w={380} h={300} at={c.zombie + 30} hot={c.reject + 40} color={rej ? C.bad : C.ink} seed={3}>
        <T>Storage</T>
        <M style={{marginTop: 14}}>highest token seen</M>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 80, color: highest === '34' ? C.good : C.muted, marginTop: 10, transform: `scale(${1 + rejS * 0.12})`, transformOrigin: 'left center'}}>{highest}</div>
      </Box>
      <Overlay>
        <Wire x1={505} y1={420} x2={712} y2={395} at={c.t33} color={C.blue} flow period={40} stop={1} />
        <Wire x1={505} y1={560} x2={712} y2={600} at={c.t34} color={C.good} flow period={40} />
        <Wire x1={1208} y1={610} x2={1412} y2={540} at={w34} color={C.good} flow period={40} />
        <Wire x1={1208} y1={380} x2={1412} y2={410} at={c.reject} color={C.bad} />
        {rej && (
          <text x={1330} y={420} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={60} fill={C.bad} opacity={0.6 + 0.4 * pulse(f, 6)}>
            ✗
          </text>
        )}
      </Overlay>
      <At x={525} y={326} at={c.t33}>
        <Tag color={C.blue}>token 33</Tag>
      </At>
      <At x={525} y={612} at={c.t34}>
        <Tag color={C.good}>token 34</Tag>
      </At>
      <At x={1236} y={612} at={w34}>
        <Tag color={C.good}>write · 34 ✓</Tag>
      </At>
      <At x={1236} y={316} at={c.reject}>
        <Tag color={C.bad}>write · 33</Tag>
      </At>
      <At x={1400} y={694} at={c.reject + 40}>
        <Tag color={C.bad} size={34}>
          33 &lt; 34 → rejected
        </Tag>
      </At>

      <Box x={120} y={770} w={1680} h={190} at={c.resource} color={C.blue} bg={C.blueSoft} seed={4}>
        <T color={C.blue}>The resource itself checks the token</T>
        <div style={{display: 'flex', gap: 16, marginTop: 20}}>
          {IMPL.map((t, i) => {
            const at = c.resource + 40 + i * 14;
            const s = spot(f, at, 0.1);
            return (
              <span key={t} style={{opacity: prog(f, at), transform: `translateY(${Math.sin(f / 30 + i) * 3}px) scale(${1 + s * 0.08})`, display: 'inline-block'}}>
                <Tag color={C.ink} size={32}>
                  {t}
                </Tag>
              </span>
            );
          })}
        </div>
      </Box>
    </S9>
  );
};
