import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, prog, spot} from '../common';
import {Box, M, Node, Overlay, S10, T, cues} from './kit';

const CX = 470;
const CY = 470;
const R = 150;
const PROPOSED = ['A', 'B', 'C', 'B', 'A'];

const PROPS = [
  {k: 'agreement', t: 'Agreement', s: 'same decision', col: C.blue},
  {k: 'integrity', t: 'Integrity', s: 'no take-backs', col: C.blue},
  {k: 'validity', t: 'Validity', s: 'really proposed', col: C.blue},
  {k: 'term', t: 'Termination', s: 'live nodes decide', col: C.amber},
] as const;

const HX = 1090;
const HY = 610;
const FACES = [
  {t: 'Compare-and-set', x: 930, y: 290, w: 460, ax: 1150, ay: 390},
  {t: 'Locks & leases', x: 1420, y: 290, w: 380, ax: 1560, ay: 390},
  {t: 'Total order broadcast', x: 1240, y: 540, w: 560, ax: 1240, ay: 610, sub: '= shared log, a.k.a. atomic broadcast'},
  {t: 'Uniqueness', x: 940, y: 860, w: 400, ax: 1100, ay: 860},
  {t: 'Atomic commit', x: 1400, y: 860, w: 400, ax: 1500, ay: 860},
];

export const S09Consensus: React.FC = () => {
  const c = cues(9);
  const f = useCurrentFrame();
  const decided = f > c.props;
  const order = [c.agreement, c.integrity, c.validity, c.term, c.faces];
  return (
    <S10 n={9} kicker="Consensus" title="One problem, many faces">
      <Overlay>
        {/* votes flowing to the middle */}
        {PROPOSED.map((_, i) => {
          const ang = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
          const x = CX + R * Math.cos(ang);
          const y = CY + R * Math.sin(ang);
          const d = ((f + i * 13) % 50) / 50;
          return (
            <g key={i} opacity={prog(f, 20)}>
              <line x1={x} y1={y} x2={CX} y2={CY} stroke={C.line} strokeWidth={4} />
              <circle cx={x + (CX - x) * d} cy={y + (CY - y) * d} r={7} fill={decided ? C.good : C.muted} />
            </g>
          );
        })}
        <g opacity={prog(f, c.props - 20)} transform={`scale(${1}) `}>
          <circle cx={CX} cy={CY} r={54 + 8 * spot(f, c.props, 0.2)} fill={C.goodSoft} stroke={C.good} strokeWidth={5} />
          <text x={CX} y={CY + 16} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={48} fill={C.good}>
            B
          </text>
        </g>
        {PROPOSED.map((v, i) => {
          const ang = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
          return (
            <Node key={i} x={CX + R * Math.cos(ang)} y={CY + R * Math.sin(ang)} r={52} at={i * 8} hot={decided ? c.props : undefined} label={decided ? 'B' : v} color={decided ? C.good : C.blue} seed={i} />
          );
        })}
      </Overlay>
      <div style={{position: 'absolute', left: 120, top: 290, opacity: prog(f, 30)}}>
        <M color={decided ? C.good : C.blue}>{decided ? 'ALL DECIDE: B' : 'EACH NODE PROPOSES'}</M>
      </div>
      {PROPS.map((p, i) => (
        <Box key={p.k} x={120 + (i % 2) * 400} y={690 + Math.floor(i / 2) * 142} w={380} h={128} at={c[p.k]} next={order[i + 1]} color={p.col} seed={i} style={{padding: '12px 22px'}}>
          <T size={44}>{p.t}</T>
          <M color={p.col}>{p.s}</M>
        </Box>
      ))}
      {/* many faces */}
      <Overlay>
        {FACES.map((x, i) => (
          <line key={i} x1={HX} y1={HY} x2={x.ax} y2={x.ay} stroke={C.ink} strokeWidth={5} opacity={prog(f, c.faces + 20 + i * 18) * 0.5} strokeDasharray="10 8" strokeDashoffset={-f} />
        ))}
        <g opacity={prog(f, c.faces)}>
          <circle cx={HX} cy={HY} r={95 + 6 * spot(f, c.faces, 0.3)} fill={C.ink} />
          <text x={HX} y={HY + 12} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={32} fill="#fff">
            Consensus
          </text>
        </g>
      </Overlay>
      {FACES.map((x, i) => (
        <Box key={x.t} x={x.x} y={x.y} w={x.w} h={x.sub ? 140 : 100} at={c.faces + 20 + i * 18} color={i === 2 ? C.good : C.ink} bg={i === 2 ? C.goodSoft : C.card} seed={i + 4} style={{padding: '14px 22px', textAlign: 'center'}}>
          <T size={44}>{x.t}</T>
          {x.sub && <M color={C.good}>= shared log</M>}
        </Box>
      ))}
    </S10>
  );
};
