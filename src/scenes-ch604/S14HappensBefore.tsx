import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {S604, cues, lit, pulse} from './kit';

type Kind = 'ab' | 'ba' | 'cc';

const Mini: React.FC<{kind: Kind; frame: number; at: number}> = ({kind, frame, at}) => {
  const p = (d: number) => prog(frame, at + d, 18);
  const aX = 110;
  const bX = 410;
  const col = kind === 'cc' ? C.bad : C.good;
  const first = kind === 'ba' ? {x: bX, l: 'B'} : {x: aX, l: 'A'};
  const second = kind === 'ba' ? {x: aX, l: 'A'} : {x: bX, l: 'B'};
  return (
    <svg width={540} height={270} viewBox="0 0 540 270">
      {[aX, bX].map((x, i) => (
        <g key={x}>
          <text x={x} y={30} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.muted}>
            {i === 0 ? 'client A' : 'client B'}
          </text>
          <line x1={x} y1={44} x2={x} y2={260} stroke={C.line} strokeWidth={5} strokeDasharray="10 10" />
        </g>
      ))}
      <g opacity={p(0)}>
        <circle cx={first.x} cy={kind === 'cc' ? 130 : 80} r={26} fill={first.l === 'A' ? C.blue : C.amber} />
        <text x={first.x} y={(kind === 'cc' ? 130 : 80) + 10} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill="#fff">
          {first.l}
        </text>
      </g>
      {kind !== 'cc' && (
        <line x1={first.x} y1={106} x2={first.x + (second.x - first.x) * p(20)} y2={106 + 90 * p(20)} stroke={col} strokeWidth={6} strokeLinecap="round" opacity={p(20)} />
      )}
      <g opacity={p(40)}>
        <circle cx={second.x} cy={kind === 'cc' ? 150 : 222} r={26} fill={second.l === 'A' ? C.blue : C.amber} />
        <text x={second.x} y={(kind === 'cc' ? 150 : 222) + 10} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill="#fff">
          {second.l}
        </text>
      </g>
      {kind === 'cc' && (
        <text x={260} y={150} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={64} fill={C.bad} opacity={p(60)}>
          ?
        </text>
      )}
    </svg>
  );
};

export const S14HappensBefore: React.FC = () => {
  const c = cues(14);
  const frame = useCurrentFrame();
  const panels: {kind: Kind; t: string; cap: string; at: number; next?: number; col: string}[] = [
    {kind: 'ab', t: 'A → B', cap: 'B knew A: B overwrites', at: c.ab, next: c.ba, col: C.good},
    {kind: 'ba', t: 'B → A', cap: 'mirror: A overwrites', at: c.ba, next: c.concurrent, col: C.good},
    {kind: 'cc', t: 'A ∥ B', cap: 'nobody knew: conflict', at: c.concurrent, next: c.slow, col: C.bad},
  ];
  const T0 = 160;
  const TW = 1000;
  const tx = (s: number) => T0 + (s / 5) * TW;
  const msg = prog(frame, c.slow + 90, 90);
  return (
    <S604 n={14} kicker="Detecting concurrency" title="Happens-before">
      <div style={{position: 'absolute', left: 120, top: 270, fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.muted, opacity: prog(frame, 20, 16) * (1 - prog(frame, c.ab, 16))}}>two operations, A and B: only three options</div>
      {panels.map((pn, i) => {
        const l = lit(frame, pn.at, pn.next, pn.col);
        return (
          <div key={pn.t} style={{position: 'absolute', left: 120 + i * 570, top: 320, width: 540, height: 420, boxSizing: 'border-box', borderRadius: 26, backgroundColor: C.card, border: `4px solid ${l.s > 0.05 ? pn.col : C.line}`, borderTop: `14px solid ${pn.col}`, padding: '12px 0 0', ...l.style}}>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 52, color: pn.col, textAlign: 'center'}}>{pn.t}</div>
            <Mini kind={pn.kind} frame={frame} at={pn.at} />
            <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 36, textAlign: 'center', marginTop: -6}}>{pn.cap}</div>
          </div>
        );
      })}
      {/* time vs knowledge */}
      <div style={{position: 'absolute', left: 120, top: 780, width: 1120, height: 210, boxSizing: 'border-box', borderRadius: 26, border: `4px solid ${spot(frame, c.slow, 0) > 0.05 ? C.amber : C.line}`, backgroundColor: 'rgba(255,255,255,0.6)', opacity: prog(frame, c.slow, 18)}} />
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: prog(frame, c.slow, 18)}}>
        <line x1={T0} y1={900} x2={T0 + TW} y2={900} stroke={C.ink} strokeWidth={5} />
        {[0, 1, 2, 3, 4, 5].map((s) => (
          <g key={s}>
            <line x1={tx(s)} y1={890} x2={tx(s)} y2={910} stroke={C.ink} strokeWidth={4} />
            <text x={tx(s)} y={950} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.muted}>
              {s} s
            </text>
          </g>
        ))}
        <circle cx={tx(0.5)} cy={900} r={24} fill={C.blue} />
        <text x={tx(0.5)} y={850} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.blue}>
          A writes
        </text>
        <circle cx={tx(3.5)} cy={900} r={24} fill={C.amber} opacity={prog(frame, c.slow + 50, 14)} />
        <text x={tx(3.5)} y={850} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.amber} opacity={prog(frame, c.slow + 50, 14)}>
          B writes
        </text>
        {/* A's news crawls over a slow network, landing after B wrote */}
        <line x1={tx(0.5)} y1={876} x2={tx(0.5) + (tx(4.6) - tx(0.5)) * msg} y2={876} stroke={C.bad} strokeWidth={6} strokeDasharray="12 10" opacity={msg > 0 ? 1 : 0} />
        <text x={tx(4.6)} y={850} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.bad} opacity={prog(frame, c.slow + 180, 14)}>
          B learns of A
        </text>
      </svg>
      <div
        style={{
          position: 'absolute',
          left: 1280,
          top: 780,
          width: 520,
          height: 210,
          boxSizing: 'border-box',
          borderRadius: 26,
          backgroundColor: C.ink,
          color: '#fff',
          padding: '20px 26px',
          opacity: prog(frame, c.knowledge, 18),
          transform: `translateY(${(1 - prog(frame, c.knowledge, 18)) * 20 + drift(frame, 3, 3)}px) scale(${1 + 0.04 * spot(frame, c.knowledge, 0)})`,
          boxShadow: `0 0 0 ${10 * pulse(frame, c.knowledge + 30, 60)}px ${C.good}33`,
        }}
      >
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#FF8A80'}}>3 s apart: concurrent</div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 42, lineHeight: 1.1, marginTop: 14}}>
          Knowledge, <span style={{color: '#5FD39A'}}>not time</span>
        </div>
      </div>
    </S604>
  );
};
