import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, MONO, Reveal, prog} from '../common';
import {Label, Mono, S3, cues} from './kit';

const Node: React.FC<{x: number; y: number; w?: number; label: string; color: string; fill: string}> = ({x, y, w = 130, label, color, fill}) => (
  <g>
    <rect x={x - w / 2} y={y - 26} width={w} height={52} rx={12} fill={fill} stroke={color} strokeWidth={4} />
    <text x={x} y={y + 9} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={24} fill={C.ink}>
      {label}
    </text>
  </g>
);

const line = (x1: number, y1: number, x2: number, y2: number, p: number) => (
  <line x1={x1} y1={y1} x2={x1 + (x2 - x1) * p} y2={y1 + (y2 - y1) * p} stroke={C.muted} strokeWidth={3} />
);

const Box: React.FC<{tag: string; title: string; note: string; color: string; children: React.ReactNode}> = ({tag, title, note, color, children}) => (
  <Card style={{padding: 26, width: 530, height: 560, boxSizing: 'border-box', borderTop: `10px solid ${color}`}}>
    <Mono color={color}>{tag}</Mono>
    <Label size={42} style={{marginTop: 4}}>{title}</Label>
    <svg width={470} height={300} viewBox="0 0 470 300" style={{marginTop: 10}}>
      {children}
    </svg>
    <div style={{fontSize: 30, color: C.muted, lineHeight: 1.3}}>{note}</div>
  </Card>
);

export const S05Relations: React.FC = () => {
  const c = cues(5);
  const frame = useCurrentFrame();
  const p1 = prog(frame, c.one + 10, 25);
  const p2 = prog(frame, c.mto + 10, 25);
  const p3 = prog(frame, c.mtm + 10, 25);
  return (
    <S3 n={5} kicker="Relationships" title="Three kinds of relationship">
      <div style={{position: 'absolute', left: 120, top: 295, display: 'flex', gap: 30}}>
        <Reveal at={c.one}>
          <Box tag="ONE-TO-MANY" title="A tree" note="Children belong to one parent → documents" color={C.good}>
            {line(235, 60, 90, 220, p1)}
            {line(235, 60, 235, 220, p1)}
            {line(235, 60, 380, 220, p1)}
            <Node x={235} y={60} label="profile" color={C.good} fill={C.goodSoft} w={150} />
            <Node x={90} y={220} label="job 1" color={C.good} fill="#fff" />
            <Node x={235} y={220} label="job 2" color={C.good} fill="#fff" />
            <Node x={380} y={220} label="school" color={C.good} fill="#fff" />
          </Box>
        </Reveal>
        <Reveal at={c.mto}>
          <Box tag="MANY-TO-ONE" title="Many → one" note="Many people, one city → store an ID" color={C.blue}>
            {[90, 235, 380].map((x) => (
              <g key={x}>{line(x, 60, 235, 220, p2)}</g>
            ))}
            <Node x={90} y={60} label="Meera" color={C.blue} fill="#fff" />
            <Node x={235} y={60} label="Arjun" color={C.blue} fill="#fff" />
            <Node x={380} y={60} label="Sara" color={C.blue} fill="#fff" />
            <Node x={235} y={220} label="Pune" color={C.blue} fill={C.blueSoft} />
          </Box>
        </Reveal>
        <Reveal at={c.mtm}>
          <Box tag="MANY-TO-MANY" title="Many ↔ many" note="Join table, indexed both ways" color={C.amber}>
            {[90, 380].map((x) => (
              <g key={x}>
                {line(x, 50, 235, 150, p3)}
                {line(x, 250, 235, 150, p3)}
              </g>
            ))}
            <Node x={90} y={50} label="Meera" color={C.amber} fill="#fff" />
            <Node x={380} y={50} label="Arjun" color={C.amber} fill="#fff" />
            <Node x={235} y={150} label="positions" color={C.amber} fill={C.amberSoft} w={170} />
            <Node x={90} y={250} label="Tata" color={C.amber} fill="#fff" />
            <Node x={380} y={250} label="L&T" color={C.amber} fill="#fff" />
          </Box>
        </Reveal>
      </div>
      <Reveal at={c.cross} style={{position: 'absolute', left: 120, right: 120, top: 895, textAlign: 'center'}}>
        <Label size={42}>
          Lots of cross links → one self-contained document <span style={{color: C.bad}}>stops being enough</span>
        </Label>
      </Reveal>
    </S3>
  );
};
