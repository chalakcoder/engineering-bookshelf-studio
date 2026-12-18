import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, HEAD, MONO, Pill, Reveal, prog} from '../common';
import {Label, Mono, S2, cues} from './kit';

const BOXES = 7;

const Mailbox: React.FC<{x: number; filled: number}> = ({x, filled}) => (
  <g transform={`translate(${x} 0)`}>
    <rect x={0} y={190} width={72} height={60} rx={10} fill={filled > 0.5 ? C.blueSoft : '#fff'} stroke={C.ink} strokeWidth={4} />
    <rect x={32} y={250} width={8} height={60} fill={C.ink} />
    <rect x={14} y={200 - 22 * filled} width={44} height={30} rx={4} fill={C.amber} opacity={filled} />
  </g>
);

export const S03FanOut: React.FC = () => {
  const c = cues(3);
  const frame = useCurrentFrame();
  const count = Math.round(1e8 * prog(frame, c.hundredM, 50));
  return (
    <S2 n={3} kicker="Fan-out" title="One letter, many mailboxes">
      <div style={{position: 'absolute', left: 120, top: 300, width: 900}}>
        <svg width={900} height={330} viewBox="0 0 900 330">
          <circle cx={450} cy={60} r={50} fill={C.amberSoft} stroke={C.amber} strokeWidth={5} opacity={prog(frame, c.fan - 10)} />
          <text x={450} y={72} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={34} fill={C.amber} opacity={prog(frame, c.fan - 10)}>
            post
          </text>
          {Array.from({length: BOXES}, (_, i) => {
            const x = 20 + i * 112;
            const p = prog(frame, c.fan + 8 + i * 7, 22);
            return (
              <g key={i}>
                <line x1={450} y1={110} x2={450 + (x + 36 - 450) * p} y2={110 + 80 * p} stroke={C.amber} strokeWidth={3} strokeDasharray="8 6" />
                <Mailbox x={x} filled={p} />
              </g>
            );
          })}
          <text x={820} y={236} fontFamily={MONO} fontSize={26} fill={C.muted} opacity={prog(frame, c.fan + 60)}>
            +193
          </text>
        </svg>
        <Reveal at={c.mv} dy={16} style={{marginTop: 10}}>
          <Pill color={C.blue} bg={C.blueSoft}>Precomputed result = materialised view</Pill>
        </Reveal>
        <Reveal at={c.cost} dy={16} style={{marginTop: 26, display: 'flex', gap: 22}}>
          <Pill color={C.bad} bg={C.badSoft} style={{fontSize: 34, whiteSpace: 'nowrap'}}>writes ↑ more work</Pill>
          <Pill color={C.good} bg={C.goodSoft} style={{fontSize: 34, whiteSpace: 'nowrap'}}>reads ↓ far cheaper</Pill>
        </Reveal>
      </div>
      <Reveal at={c.celeb} dx={60} dy={0} style={{position: 'absolute', left: 1100, top: 300, width: 700}}>
        <Card style={{padding: 36}}>
          <Mono color={C.amber}>THE CATCH · CELEBRITIES</Mono>
          <Label size={52} style={{marginTop: 10}}>★ 100M followers</Label>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 64, color: C.bad, marginTop: 18, opacity: prog(frame, c.hundredM)}}>
            {count.toLocaleString('en-US')}
          </div>
          <div style={{fontSize: 34, color: C.muted, opacity: prog(frame, c.hundredM)}}>writes for one post</div>
        </Card>
        <Reveal at={c.hybrid} style={{marginTop: 28}}>
          <Card style={{padding: 32, borderColor: C.good}}>
            <Mono color={C.good}>FIX · HYBRID</Mono>
            <div style={{fontSize: 36, marginTop: 12, lineHeight: 1.4}}>
              Normal posts: <b style={{color: C.blue}}>push</b> on write
              <br />
              Celebrity posts: <b style={{color: C.amber}}>pull</b> and merge at read
            </div>
          </Card>
        </Reveal>
      </Reveal>
    </S2>
  );
};
