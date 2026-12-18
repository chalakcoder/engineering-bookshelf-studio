import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, HEAD, Reveal, prog} from '../common';
import {Label, Mono, S2, cues} from './kit';

const COLS = 8;
const ROWS = 5;
const dots = Array.from({length: COLS * ROWS}, (_, i) => ({x: 400 + (i % COLS) * 46, y: 40 + Math.floor(i / COLS) * 52}));

/** Hub on the left, 40 boxes on the right; edges draw one after another. */
const FanDiagram: React.FC<{at: number; mode: 'pull' | 'push'}> = ({at, mode}) => {
  const frame = useCurrentFrame();
  const color = mode === 'pull' ? C.bad : C.blue;
  const read = prog(frame, at + 110, 18);
  return (
    <svg width={760} height={300} viewBox="0 0 760 300">
      {dots.map((d, i) => {
        const p = prog(frame, at + i * 1.6, 12);
        const [x1, y1, x2, y2] = mode === 'pull' ? [d.x, d.y, 120, 150] : [120, 150, d.x, d.y];
        return (
          <g key={i}>
            <line x1={x1} y1={y1} x2={x1 + (x2 - x1) * p} y2={y1 + (y2 - y1) * p} stroke={color} strokeWidth={2.5} opacity={0.45} />
            <rect x={d.x - 15} y={d.y - 15} width={30} height={30} rx={6} fill={mode === 'push' && p > 0.9 ? C.blueSoft : '#fff'} stroke={mode === 'push' ? C.blue : C.line} strokeWidth={3} />
          </g>
        );
      })}
      {mode === 'push' ? (
        <rect x={dots[19].x - 21} y={dots[19].y - 21} width={42} height={42} rx={9} fill="none" stroke={C.good} strokeWidth={6} opacity={read} />
      ) : null}
      <circle cx={100} cy={150} r={62} fill={mode === 'pull' ? C.badSoft : C.blueSoft} stroke={color} strokeWidth={5} />
      <text x={100} y={146} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={30} fill={color}>
        {mode === 'pull' ? 'reader' : 'new'}
      </text>
      <text x={100} y={180} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={30} fill={color}>
        {mode === 'pull' ? '' : 'post'}
      </text>
    </svg>
  );
};

export const S02Timeline: React.FC = () => {
  const c = cues(2);
  const stats = [
    ['~6,000', 'posts per second'],
    ['~200', 'accounts followed each'],
    ['millions', 'of users refreshing'],
  ];
  return (
    <S2 n={2} kicker="Case study · home timeline" title="Home timeline: pull or push?">
      <div style={{position: 'absolute', left: 120, top: 292, display: 'flex', gap: 22}}>
        {stats.map(([a, b], i) => (
          <Reveal key={a} at={c.stats + i * 25} dy={20}>
            <div style={{display: 'flex', alignItems: 'baseline', gap: 14, backgroundColor: C.card, border: `3px solid ${C.line}`, borderRadius: 18, padding: '10px 26px'}}>
              <span style={{fontFamily: HEAD, fontWeight: 700, fontSize: 46, color: C.blue}}>{a}</span>
              <span style={{fontSize: 32, color: C.muted}}>{b}</span>
            </div>
          </Reveal>
        ))}
      </div>
      <div style={{position: 'absolute', left: 120, top: 410, display: 'flex', gap: 40}}>
        <Reveal at={c.pull}>
          <Card style={{width: 820, height: 560, padding: 30, boxSizing: 'border-box'}}>
            <Mono color={C.bad}>OPTION 1 · PULL</Mono>
            <Label size={50} style={{marginTop: 6}}>Compute on read</Label>
            <div style={{fontSize: 32, color: C.muted, marginTop: 6}}>Each refresh: ask ~200 accounts for posts</div>
            <FanDiagram at={c.pull + 20} mode="pull" />
            <Reveal at={c.pullMath} dy={14}>
              <Label color={C.bad} size={44}>≈ 400M lookups every second</Label>
            </Reveal>
          </Card>
        </Reveal>
        <Reveal at={c.push}>
          <Card style={{width: 820, height: 560, padding: 30, boxSizing: 'border-box'}}>
            <Mono color={C.blue}>OPTION 2 · PUSH</Mono>
            <Label size={50} style={{marginTop: 6}}>Compute on write</Label>
            <div style={{fontSize: 32, color: C.muted, marginTop: 6}}>Every post: copy it into each follower's timeline</div>
            <FanDiagram at={c.push + 20} mode="push" />
            <Reveal at={c.trivial} dy={14}>
              <Label color={C.good} size={44}>Reading = open your own box</Label>
            </Reveal>
          </Card>
        </Reveal>
      </div>
    </S2>
  );
};
