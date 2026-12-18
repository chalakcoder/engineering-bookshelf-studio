import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, prog, spot} from '../common';
import {Big, Box, Ev, M, Overlay, Packet, S12, T, Tag, Wire, cues, pulse} from './kit';

/** Arrival list inside a store: values light up in the order they arrive. */
const Arrivals: React.FC<{items: {v: string; at: number; col: string}[]}> = ({items}) => {
  const f = useCurrentFrame();
  return (
    <div style={{display: 'flex', gap: 10, marginTop: 12, alignItems: 'center'}}>
      {items.map((x, i) => (
        <React.Fragment key={i}>
          {i > 0 && <span style={{fontSize: 34, color: C.muted, opacity: prog(f, x.at)}}>→</span>}
          <Tag color={x.col} size={32} style={{opacity: prog(f, x.at), transform: `scale(${1 + 0.15 * spot(f, x.at, 0)})`}}>
            ₹{x.v}
          </Tag>
        </React.Fragment>
      ))}
    </div>
  );
};

export const S06CDC: React.FC = () => {
  const c = cues(6);
  const f = useCurrentFrame();
  const r = c.race;
  const div = f >= c.diverge;
  const dS = spot(f, c.diverge, 0.3);
  const dim = f >= c.cdc ? 0.55 : 1;
  return (
    <S12 n={6} kicker="Keeping systems in sync" title="Dual writes vs CDC">
      <div style={{opacity: dim}}>
        <Box x={120} y={280} w={380} h={120} at={c.dual} hot={r} color={C.amber} seed={0}>
          <T color={C.amber}>Client 1</T>
          <M>sets price ₹499</M>
        </Box>
        <Box x={540} y={280} w={380} h={120} at={c.dual + 10} hot={r + 20} color={C.blue} seed={1}>
          <T color={C.blue}>Client 2</T>
          <M>sets price ₹399</M>
        </Box>
        <Box x={120} y={640} w={380} h={300} at={c.dual + 20} hot={c.diverge} color={div ? C.bad : C.ink} seed={2}>
          <T>Database</T>
          <Arrivals items={[{v: '499', at: r + 40, col: C.amber}, {v: '399', at: r + 80, col: C.blue}]} />
          <M style={{marginTop: 18}}>final</M>
          <Big color={C.blue} style={{opacity: prog(f, r + 100)}}>₹399</Big>
        </Box>
        <Box x={540} y={640} w={380} h={300} at={c.dual + 30} hot={c.diverge} color={div ? C.bad : C.ink} seed={3}>
          <T>Search index</T>
          <Arrivals items={[{v: '399', at: r + 60, col: C.blue}, {v: '499', at: r + 120, col: C.amber}]} />
          <M style={{marginTop: 18}}>final</M>
          <Big color={C.amber} style={{opacity: prog(f, r + 140)}}>₹499</Big>
        </Box>
      </div>
      <Overlay>
        <g opacity={dim}>
          <Wire x1={310} y1={404} x2={310} y2={630} at={c.dual + 20} color={C.amber} />
          <Wire x1={330} y1={404} x2={700} y2={630} at={c.dual + 30} color={C.amber} dashed />
          <Wire x1={730} y1={404} x2={730} y2={630} at={c.dual + 30} color={C.blue} />
          <Wire x1={710} y1={404} x2={340} y2={630} at={c.dual + 40} color={C.blue} dashed />
          {f >= r && f < c.cdc && (
            <>
              <Packet pts={[[330, 404], [700, 630]]} start={r} period={130} color={C.amber} />
              <Packet pts={[[710, 404], [340, 630]]} start={r} period={70} color={C.blue} />
            </>
          )}
        </g>
      </Overlay>
      <div style={{position: 'absolute', left: 230, top: 540, opacity: prog(f, c.diverge) * dim, transform: `scale(${1 + 0.08 * dS})`}}>
        <Tag color={C.bad} size={34}>₹399 ≠ ₹499 · and no error</Tag>
      </div>
      {/* CDC side */}
      <Box x={1000} y={280} w={800} h={150} at={c.cdc} color={C.good} seed={4}>
        <T color={C.good}>Database · the only leader</T>
        <M style={{marginTop: 6}}>decides the order: ₹499, then ₹399</M>
      </Box>
      <div style={{position: 'absolute', left: 1000, top: 480, opacity: prog(f, c.cdc + 30)}}>
        <M color={C.ink}>change log (CDC)</M>
      </div>
      <Ev x={1300} y={470} w={150} h={70} at={c.cdc + 40} color={C.amber}>
        ₹499
      </Ev>
      <Ev x={1470} y={470} w={150} h={70} at={c.cdc + 55} color={C.blue}>
        ₹399
      </Ev>
      {['Search', 'Cache', 'Warehouse'].map((n, i) => (
        <Box key={n} x={1000 + i * 268} y={700} w={264} h={240} style={{padding: '18px 14px'}} at={c.cdc + 70 + i * 10} hot={c.followers + i * 12} color={C.good} bg={f >= c.followers ? C.goodSoft : C.card} seed={5 + i}>
          <T size={44}>{n}</T>
          <M style={{marginTop: 4}}>follower</M>
          <Big color={C.blue} size={56} style={{marginTop: 14, opacity: prog(f, c.followers + i * 12)}}>
            ₹399 ✓
          </Big>
        </Box>
      ))}
      <Overlay>
        <Wire x1={1400} y1={434} x2={1400} y2={462} at={c.cdc + 30} color={C.good} head={false} />
        {[0, 1, 2].map((i) => (
          <Wire key={i} x1={1460} y1={548} x2={1132 + i * 268} y2={692} at={c.cdc + 70 + i * 10} color={C.good} flow={f >= c.followers} period={40} opacity={0.5 + 0.5 * pulse(f + i * 10, 14)} />
        ))}
      </Overlay>
    </S12>
  );
};
