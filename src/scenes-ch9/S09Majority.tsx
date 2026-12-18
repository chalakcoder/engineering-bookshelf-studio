import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, prog, spot} from '../common';
import {B, Box, Node, Overlay, S9, T, Tag, cues, pulse} from './kit';

const CX = 560;
const CY = 640;
const PEERS = [
  {x: 230, y: 380, v: 'dead'},
  {x: 890, y: 380, v: 'dead'},
  {x: 230, y: 860, v: 'alive'},
  {x: 890, y: 860, v: 'dead'},
];

export const S09Majority: React.FC = () => {
  const c = cues(9);
  const f = useCurrentFrame();
  const votesIn = PEERS.map((_, i) => f >= c.votes + i * 18);
  const deadCount = PEERS.filter((p, i) => votesIn[i] && p.v === 'dead').length;
  const down = f >= c.votes + 80;
  return (
    <S9 n={9} kicker="Coping, part 1" title="The majority decides">
      <Overlay>
        {PEERS.map((p, i) => {
          const pr = prog(f, c.deaf + i * 10, 20);
          if (pr <= 0) return null;
          const mx = CX + (p.x - CX) * 0.55;
          const my = CY + (p.y - CY) * 0.55;
          const d = ((f - c.deaf) / 50 + i * 0.25) % 1;
          const px = CX + (mx - CX) * d;
          const py = CY + (my - CY) * d;
          return (
            <g key={i} opacity={pr}>
              <line x1={CX} y1={CY} x2={p.x} y2={p.y} stroke={C.line} strokeWidth={6} strokeDasharray="14 12" />
              <circle cx={px} cy={py} r={11} fill={C.blue} opacity={1 - d * 0.8} />
              <text x={mx + (p.x - CX) * 0.08} y={my + (p.y - CY) * 0.08 + 14} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={44} fill={C.bad}>
                ✗
              </text>
            </g>
          );
        })}
      </Overlay>
      {PEERS.map((p, i) => (
        <Node
          key={i}
          x={p.x}
          y={p.y}
          r={64}
          at={c.deaf + i * 10}
          hot={c.votes + i * 18}
          seed={i + 1}
          color={votesIn[i] ? (p.v === 'dead' ? C.bad : C.good) : C.ink}
          label={`N${i + 2}`}
          sub={votesIn[i] ? `vote: ${p.v}` : undefined}
          subColor={p.v === 'dead' ? C.bad : C.good}
        />
      ))}
      <Node x={CX} y={CY} r={80} at={c.alone} hot={down ? c.votes + 80 : c.alone} color={down ? C.muted : C.blue} fill={down ? '#EEECE4' : C.card} label="N1" />
      <div style={{position: 'absolute', left: CX - 200, width: 400, top: CY - 150, textAlign: 'center', opacity: prog(f, c.alone + 20)}}>
        <Tag color={down ? C.muted : C.blue} size={32}>
          {down ? 'steps down' : 'I feel fine!'}
        </Tag>
      </div>

      <Box x={1100} y={300} w={700} h={280} at={c.quorum} next={c.onlyone} color={C.blue} seed={5}>
        <T color={C.blue}>Quorum</T>
        <B style={{marginTop: 8}}>more than half the nodes decide</B>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 16, marginTop: 14, opacity: prog(f, c.votes)}}>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 64, color: deadCount >= 3 ? C.bad : C.ink}}>{deadCount} / 5</div>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: C.bad, opacity: deadCount >= 3 ? 1 : 0.2}}>say dead → it's dead</div>
        </div>
      </Box>

      <Box x={1100} y={620} w={700} h={340} at={c.onlyone} color={C.good} seed={6}>
        <T color={C.good}>Only one majority</T>
        <svg width={640} height={180} style={{marginTop: 14}}>
          {[0, 1, 2, 3, 4].map((i) => {
            const left = i < 3;
            const x = left ? 60 + i * 110 : 420 + (i - 3) * 110;
            const s = spot(f, c.onlyone + 20 + i * 8, 0.2);
            return <circle key={i} cx={x} cy={70} r={36 + s * 6} fill={left ? C.good : C.line} stroke={left ? C.good : C.muted} strokeWidth={4} />;
          })}
          <line x1={370} y1={10} x2={370} y2={130} stroke={C.bad} strokeWidth={5} strokeDasharray="10 8" opacity={0.6 + 0.4 * pulse(f, 10)} />
          <text x={170} y={168} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={36} fill={C.good}>
            3: majority ✓
          </text>
          <text x={475} y={168} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={36} fill={C.muted}>
            2: can't ✗
          </text>
        </svg>
        <B style={{marginTop: 4}} color={C.muted}>
          5 nodes tolerate 2 faults
        </B>
      </Box>
    </S9>
  );
};
