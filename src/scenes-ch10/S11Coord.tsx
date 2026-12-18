import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, prog, spot} from '../common';
import {Box, M, Node, Overlay, S10, T, Tag, cues, pulse} from './kit';

const ZK = [
  {x: 400, y: 430},
  {x: 680, y: 430},
  {x: 540, y: 560},
];
const W = Array.from({length: 10}, (_, i) => ({x: 150 + (i % 5) * 160, y: 760 + Math.floor(i / 5) * 110}));

export const S11Coord: React.FC = () => {
  const c = cues(11);
  const f = useCurrentFrame();
  const fleetP = prog(f, c.small + 40, 20);
  const token = f < c.fence + 40 ? 33 : 33 + Math.floor((f - c.fence - 40) / 90) + 1;
  const holder = Math.floor((f - c.lease) / 90) % 10;
  return (
    <S10 n={11} kicker="Consensus you can rent" title="Coordination services">
      <div style={{position: 'absolute', left: 120, top: 290, display: 'flex', gap: 14, opacity: prog(f, c.rent, 16)}}>
        {['ZooKeeper', 'etcd', 'Consul'].map((x, i) => (
          <span key={x} style={{opacity: prog(f, c.rent + i * 15), transform: `scale(${1 + spot(f, c.rent + i * 15, 0.1) * 0.1})`, display: 'inline-block'}}>
            <Tag color={C.blue} size={34}>
              {x}
            </Tag>
          </span>
        ))}
      </div>
      <Overlay>
        {/* ensemble links */}
        <g opacity={prog(f, c.small)}>
          {[
            [0, 1],
            [1, 2],
            [2, 0],
          ].map(([a, b], i) => (
            <line key={i} x1={ZK[a].x} y1={ZK[a].y} x2={ZK[b].x} y2={ZK[b].y} stroke={C.blue} strokeWidth={5} strokeDasharray="10 8" strokeDashoffset={-f} />
          ))}
        </g>
        {/* worker heartbeats: links first, boxes on top */}
        {W.map((w, i) => {
          const d = ((f + i * 17) % 80) / 80;
          const isHolder = f > c.lease && i === holder;
          return (
            <g key={i} opacity={fleetP}>
              <line x1={w.x + 60} y1={w.y} x2={540} y2={600} stroke={isHolder ? C.amber : C.line} strokeWidth={isHolder ? 4 : 3} />
              {f > c.watch && <circle cx={w.x + 60 + (540 - w.x - 60) * d} cy={w.y + (600 - w.y) * d} r={6} fill={C.good} />}
            </g>
          );
        })}
        {W.map((w, i) => {
          const isHolder = f > c.lease && i === holder;
          return (
            <g key={i} opacity={fleetP}>
              <rect x={w.x} y={w.y} width={120} height={70} rx={14} fill={isHolder ? C.amberSoft : '#fff'} stroke={isHolder ? C.amber : C.muted} strokeWidth={4} />
              <text x={w.x + 60} y={w.y + 46} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={32} fill={C.ink}>
                {isHolder ? 'lock' : `w${i + 1}`}
              </text>
            </g>
          );
        })}
        {ZK.map((z, i) => (
          <Node key={i} x={z.x} y={z.y} r={62} at={c.small + i * 10} hot={c.small + i * 10} label={`zk${i + 1}`} color={C.blue} fill={C.blueSoft} seed={i} />
        ))}
      </Overlay>
      <div style={{position: 'absolute', left: 750, top: 530, opacity: prog(f, c.small + 30)}}>
        <M color={C.blue}>3–5 nodes</M>
        <M color={C.blue}>run consensus</M>
      </div>

      <Box x={1000} y={290} w={800} h={130} at={c.lease} next={c.fence} color={C.amber} seed={3} style={{padding: '14px 24px'}}>
        <T size={44}>Locks &amp; leases</T>
        <M color={C.amber}>exactly one holder at a time</M>
      </Box>
      <Box x={1000} y={440} w={800} h={130} at={c.fence} next={c.watch} color={C.blue} seed={4} style={{padding: '14px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
        <div>
          <T size={44}>Fencing token</T>
          <M color={C.blue}>grows with every new lease</M>
        </div>
        <div key={token} style={{fontFamily: HEAD, fontWeight: 700, fontSize: 64, color: C.blue, transform: `scale(${1 + 0.15 * spot(f, c.fence + 40 + Math.max(0, Math.floor((f - c.fence - 40) / 90)) * 90, 0)})`}}>
          #{token}
        </div>
      </Box>
      <Box x={1000} y={590} w={800} h={130} at={c.watch} next={c.fit} color={C.good} seed={5} style={{padding: '14px 24px'}}>
        <T size={44}>Heartbeats &amp; watches</T>
        <M color={C.good}>detect dead clients, push changes</M>
      </Box>
      <Box x={1000} y={750} w={390} h={210} at={c.fit} color={C.good} bg={C.goodSoft} seed={6} style={{padding: '14px 22px'}}>
        <T size={44}>Great fit</T>
        <M color={C.ink} style={{marginTop: 8}}>leader election</M>
        <M color={C.ink}>shard assignment</M>
      </Box>
      <Box x={1410} y={750} w={390} h={210} at={c.cost} hot={c.cost} color={C.bad} bg={C.badSoft} seed={7} style={{padding: '14px 22px'}}>
        <T size={44}>Wrong tool</T>
        <M color={C.ink} style={{marginTop: 8}}>high-volume data</M>
        <M color={C.bad} style={{opacity: 0.6 + 0.4 * pulse(f, 9)}}>each write: quorum</M>
      </Box>
    </S10>
  );
};
