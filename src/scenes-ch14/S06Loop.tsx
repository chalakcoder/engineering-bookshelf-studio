import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog} from '../common';
import {Box, M, Overlay, Person, S14, T, cues, pulse} from './kit';

export const S06Loop: React.FC = () => {
  const c = cues(6);
  const f = useCurrentFrame();
  const cx = 630;
  const cy = 640;
  const rx = 320;
  const r = 260;
  const red = f >= c.spiral;
  const nodes = [
    {k: 0, t: 'Emergency', s: '2 EMIs missed', ang: -90, col: C.amber},
    {k: c.score, t: 'Score ↓', s: 'credit report', ang: 0, col: C.bad},
    {k: c.job, t: 'Job rejected', s: 'credit check', ang: 90, col: C.bad},
    {k: c.debt, t: 'More debt', s: 'no income', ang: 180, col: C.bad},
  ];
  // score falls each time round
  const score = Math.round(
    f < c.score ? 780 : f < c.spiral ? interpolate(f, [c.score, c.score + 30], [780, 720], {extrapolateRight: 'clamp'}) : Math.max(480, 720 - ((f - c.spiral) / 120) * 60),
  );
  const loopP = prog(f, c.score, 40);
  const speed = red ? 70 : 120;
  const t0 = c.score;
  return (
    <S14 n={6} kicker="Systems thinking" title="Feedback loops">
      <Overlay>
        <ellipse cx={cx} cy={cy} rx={rx} ry={r} fill="none" stroke={red ? C.bad : C.ink} strokeWidth={6} pathLength={1} strokeDasharray={`${loopP} 2`} opacity={0.6} />
        {[45, 135, 225, 315].map((d, i) => {
          const rad = (d * Math.PI) / 180;
          const x = cx + rx * Math.cos(rad);
          const y = cy + r * Math.sin(rad);
          return (
            <polygon key={d} points="-14,-12 14,0 -14,12" fill={red ? C.bad : C.ink} transform={`translate(${x} ${y}) rotate(${d + 90})`} opacity={prog(f, c.score + 10 + i * 8)} />
          );
        })}
        {f > c.score + 30 &&
          [0, 0.5].map((k) => {
            const ang = (((f - t0) / speed + k) % 1) * Math.PI * 2 - Math.PI / 2;
            return <circle key={k} cx={cx + rx * Math.cos(ang)} cy={cy + r * Math.sin(ang)} r={13} fill={red ? C.bad : C.blue} stroke="#fff" strokeWidth={4} />;
          })}
        {/* centre gauge */}
        <g opacity={prog(f, 20)}>
          <circle cx={cx} cy={cy} r={130} fill="#fff" stroke={red ? C.bad : C.line} strokeWidth={5 + (red ? 3 * pulse(f, 10) : 0)} />
          <text x={cx} y={cy - 40} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.muted}>
            score
          </text>
          <text x={cx} y={cy + 30} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={84} fill={score < 700 ? C.bad : C.ink}>
            {score}
          </text>
          <text x={cx} y={cy + 80} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.bad} opacity={prog(f, c.spiral + 20)}>
            spiral ↓
          </text>
        </g>
      </Overlay>
      {nodes.map((n, i) => {
        const rad = (n.ang * Math.PI) / 180;
        const w = 340;
        const h = 112;
        return (
          <Box key={n.t} x={cx + rx * Math.cos(rad) - w / 2} y={cy + r * Math.sin(rad) - h / 2} w={w} h={h} at={n.k} color={n.col} seed={i} dy={0} style={{padding: '8px 18px', textAlign: 'center', boxShadow: red ? `0 0 0 ${4 + 4 * pulse(f + i * 10, 12)}px ${C.bad}33` : undefined}}>
            <T color={n.col}>{n.t}</T>
            <M style={{marginTop: 2}}>{n.s}</M>
          </Box>
        );
      })}

      {/* echo chamber */}
      <Box x={1160} y={290} w={640} h={330} at={c.echo} next={c.system} color={C.amber} seed={5} style={{overflow: 'hidden'}}>
        <M color={C.amber}>SAME LOOP, IN YOUR FEED</M>
        <T style={{marginTop: 4}}>Echo chamber</T>
        <svg width={590} height={190} viewBox="0 0 590 190" style={{marginTop: 8}}>
          {Array.from({length: 6}).map((_, i) => {
            const y = ((i * 46 - (f - c.echo) * 0.8) % 276 + 276) % 276 - 46;
            const conv = prog(f, c.echo + 30 + i * 10, 30);
            const base = [C.blue, C.good, C.amber, C.bad, C.blue, C.good][i];
            const col = conv > 0.5 ? C.amber : base;
            return (
              <g key={i}>
                <rect x={10} y={y} width={570} height={36} rx={10} fill={col} opacity={0.22} />
                <rect x={24} y={y + 11} width={200 + ((i * 71) % 180)} height={14} rx={7} fill={col} />
              </g>
            );
          })}
        </svg>
      </Box>

      {/* system boundary */}
      <Box x={1160} y={660} w={640} h={320} at={c.system} color={C.good} seed={6}>
        <M color={C.good}>DRAW THE BOUNDARY WIDER</M>
        <svg width={590} height={230} viewBox="0 0 590 230">
          {(() => {
            const p = prog(f, c.system + 30, 30);
            const x0 = interpolate(p, [0, 1], [190, 10]);
            const x1 = interpolate(p, [0, 1], [400, 580]);
            return <rect x={x0} y={20} width={x1 - x0} height={190} rx={20} fill="none" stroke={C.good} strokeWidth={5} strokeDasharray="14 10" />;
          })()}
          <rect x={210} y={45} width={170} height={90} rx={14} fill={C.blueSoft} stroke={C.blue} strokeWidth={4} />
          <text x={295} y={100} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.blue}>
            software
          </text>
          {[60, 130, 460, 530].map((x, i) => (
            <Person key={x} x={x} y={130 + drift(f, i, 4)} s={1.1} color={f > c.system + 50 ? C.good : C.muted} />
          ))}
          <text x={295} y={186} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.good} opacity={prog(f, c.system + 60)}>
            + people
          </text>
        </svg>
      </Box>
    </S14>
  );
};
