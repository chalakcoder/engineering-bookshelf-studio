import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, Reveal, Scene, sceneTiming, useP} from '../common';

const reasons = [
  {k: 'r1', t: 'Data is scattered across many systems', icon: '⋮'},
  {k: 'r2', t: 'Transaction layouts are poor for analytics', icon: '≠'},
  {k: 'r3', t: 'Big scans would slow real customers', icon: '!'},
  {k: 'r4', t: 'Prod networks are off-limits to analysts', icon: '⊘'},
] as const;

const silos = ['Orders', 'CRM', 'Payments', 'Logs'];

const Cyl: React.FC<{x: number; y: number; w: number; h: number; label: string; fill: string}> = ({x, y, w, h, label, fill}) => (
  <g>
    <rect x={x} y={y + 14} width={w} height={h - 28} fill={fill} />
    <ellipse cx={x + w / 2} cy={y + h - 14} rx={w / 2} ry={14} fill={fill} />
    <ellipse cx={x + w / 2} cy={y + 14} rx={w / 2} ry={14} fill="#fff" stroke={fill} strokeWidth={4} />
    <text x={x + w / 2} y={y + h / 2 + 18} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={600} fill="#fff">
      {label}
    </text>
  </g>
);

export const S04Warehouse: React.FC = () => {
  const c = sceneTiming(4).cues;
  const frame = useCurrentFrame();
  const siloP = useP(c.r1, 24);
  const whP = useP(c.wh, 24);
  const etlP = useP(c.etl, 20);
  const flow = -frame * 3;
  return (
    <Scene n={4} kicker="Data warehousing" title="Why not analyse in production?">
      <div style={{position: 'absolute', left: 120, top: 330, width: 880}}>
        {reasons.map((r, i) => (
          <Reveal key={r.k} at={c[r.k]} dx={-40} dy={0}>
            <div style={{display: 'flex', alignItems: 'center', gap: 30, height: 150}}>
              <div
                style={{
                  width: 96,
                  height: 96,
                  borderRadius: 48,
                  backgroundColor: C.badSoft,
                  color: C.bad,
                  fontFamily: HEAD,
                  fontSize: 56,
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {i + 1}
              </div>
              <div style={{fontSize: 48, fontWeight: 600, lineHeight: 1.2}}>{r.t}</div>
            </div>
          </Reveal>
        ))}
      </div>

      <svg style={{position: 'absolute', left: 1020, top: 300}} width={800} height={700} viewBox="0 0 800 700">
        <g opacity={siloP}>
          {silos.map((s, i) => (
            <Cyl key={s} x={10} y={30 + i * 160} w={200} h={120} label={s} fill={C.muted} />
          ))}
        </g>
        <g opacity={etlP}>
          {silos.map((s, i) => (
            <path
              key={s}
              d={`M 215 ${90 + i * 160} C 300 ${90 + i * 160}, 300 350, 360 350`}
              fill="none"
              stroke={C.blue}
              strokeWidth={6}
              strokeDasharray="14 12"
              strokeDashoffset={flow}
            />
          ))}
          <rect x={360} y={295} width={130} height={110} rx={20} fill={C.blue} />
          <text x={425} y={366} textAnchor="middle" fontFamily={HEAD} fontSize={44} fontWeight={700} fill="#fff">
            ETL
          </text>
          <path d="M 490 350 L 540 350" stroke={C.blue} strokeWidth={6} strokeDasharray="14 12" strokeDashoffset={flow} />
        </g>
        <g opacity={whP} transform={`translate(0 ${(1 - whP) * 40})`}>
          <polygon points="545,250 665,180 785,250" fill={C.amber} />
          <rect x={555} y={250} width={220} height={230} fill={C.amberSoft} stroke={C.amber} strokeWidth={5} />
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((k) => <rect key={`${r}${k}`} x={580 + k * 64} y={275 + r * 62} width={42} height={40} rx={6} fill={C.amber} opacity={0.7} />),
          )}
          <text x={665} y={540} textAnchor="middle" fontFamily={HEAD} fontSize={46} fontWeight={700} fill={C.ink}>
            Warehouse
          </text>
          <text x={665} y={585} textAnchor="middle" fontFamily={MONO} fontSize={28} fill={C.muted}>
            read-only copy
          </text>
        </g>
      </svg>
    </Scene>
  );
};
