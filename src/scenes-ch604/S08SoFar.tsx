import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Chip, S604, cues, pulse} from './kit';

export const S08SoFar: React.FC = () => {
  const c = cues(8);
  const frame = useCurrentFrame();
  const cr = prog(frame, c.cracks, 24);
  const tiles = [
    {
      at: c.s1,
      n: '1',
      t: 'No leader',
      col: C.blue,
      art: (
        <svg width={460} height={150} viewBox="0 0 460 150" style={{marginTop: 14}}>
          {[30, 75, 120].map((y, k) => (
            <line key={k} x1={140} y1={75} x2={330} y2={y} stroke={C.blue} strokeWidth={5} opacity={0.6} />
          ))}
          <rect x={0} y={45} width={140} height={60} rx={14} fill={C.ink} />
          <text x={70} y={86} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill="#fff">
            client
          </text>
          {[0, 1, 2].map((k) => (
            <g key={k}>
              <rect x={330} y={8 + k * 48} width={110} height={40} rx={10} fill={C.blueSoft} stroke={C.blue} strokeWidth={4} />
              <text x={385} y={38 + k * 48} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.blue}>
                R{k + 1}
              </text>
            </g>
          ))}
          <circle cx={140 + ((frame % 60) / 60) * 190} cy={75 + ((frame % 60) / 60) * (Math.floor(frame / 60) % 3 === 0 ? -45 : Math.floor(frame / 60) % 3 === 1 ? 0 : 45)} r={10} fill={C.amber} />
        </svg>
      ),
    },
    {
      at: c.s2,
      n: '2',
      t: 'Catch-up',
      col: C.amber,
      art: (
        <div style={{display: 'flex', flexDirection: 'column', gap: 8, marginTop: 10, alignItems: 'flex-start'}}>
          {['read repair', 'hinted handoff', 'anti-entropy · Merkle'].map((t, k) => (
            <div key={t} style={{opacity: prog(frame, c.s2 + 40 + k * 40, 14)}}>
              <Chip color={C.amber} bg={C.amberSoft} size={32}>
                {t}
              </Chip>
            </div>
          ))}
        </div>
      ),
    },
    {
      at: c.s3,
      n: '3',
      t: 'Quorum',
      col: C.good,
      art: (
        <div style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 14}}>
          <svg width={200} height={140} viewBox="0 0 200 140">
            <circle cx={75} cy={70} r={58} fill={C.blue} opacity={0.35} />
            <circle cx={125} cy={70} r={58} fill={C.amber} opacity={0.35} />
            <circle cx={100} cy={70} r={14 + 4 * pulse(frame, c.s3 + 30, 40)} fill={C.good} />
          </svg>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 40, color: C.ink}}>w + r &gt; n</div>
        </div>
      ),
    },
  ];
  return (
    <S604 n={8} kicker="So far" title="Where we are">
      <div style={{position: 'absolute', left: 120, top: 300, display: 'flex', gap: 30, transform: `scale(${1 - cr * 0.05})`, transformOrigin: 'top center'}}>
        {tiles.map((tl, i) => {
          const p = prog(frame, tl.at, 18);
          const s = spot(frame, tl.at, 0.15);
          const next = tiles[i + 1]?.at ?? c.cracks;
          const dim = prog(frame, next, 20) * 0.3 + cr * 0.25;
          return (
            <div
              key={tl.t}
              style={{
                width: 540,
                height: 360,
                boxSizing: 'border-box',
                padding: '20px 28px',
                borderRadius: 26,
                backgroundColor: C.card,
                border: `4px solid ${s > 0.05 ? tl.col : C.line}`,
                borderTop: `14px solid ${tl.col}`,
                opacity: p * (1 - dim),
                transform: `translateY(${(1 - p) * 30 + drift(frame, i, 3)}px) scale(${1 + 0.04 * s})`,
                boxShadow: s > 0.02 ? `0 0 0 ${8 * s}px ${tl.col}44` : '0 14px 40px rgba(20,24,33,0.08)',
              }}
            >
              <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: tl.col}}>{tl.n}</div>
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 52, lineHeight: 1.1}}>{tl.t}</div>
              {tl.art}
            </div>
          );
        })}
      </div>
      {/* roadmap */}
      <div style={{position: 'absolute', left: 150, top: 720, width: 1620, opacity: prog(frame, c.s1, 20) * (1 - cr)}}>
        <div style={{position: 'absolute', left: 160, right: 160, top: 22, height: 8, borderRadius: 4, backgroundColor: C.line}} />
        <div style={{position: 'absolute', left: 160, top: 22, height: 8, borderRadius: 4, backgroundColor: C.good, width: (prog(frame, c.s2, 30) + prog(frame, c.s3, 30)) * 325}} />
        <div style={{display: 'flex', justifyContent: 'space-between'}}>
          {[
            {t: 'no leader', at: c.s1},
            {t: 'catch-up', at: c.s2},
            {t: 'quorums', at: c.s3},
            {t: 'edge cases', at: 99999},
            {t: 'concurrency', at: 99999},
          ].map((m, i) => {
            const done = frame >= m.at + 10;
            return (
              <div key={m.t} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', width: 320}}>
                <div style={{width: 52, height: 52, borderRadius: 26, backgroundColor: done ? C.good : '#fff', border: `5px solid ${done ? C.good : i === 3 ? C.bad : C.line}`, boxSizing: 'border-box', color: '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 30, textAlign: 'center', lineHeight: '42px'}}>{done ? '✓' : ''}</div>
                <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: done ? C.ink : C.muted, marginTop: 10, whiteSpace: 'nowrap'}}>{m.t}</div>
              </div>
            );
          })}
        </div>
      </div>
      {/* the cracks */}
      <div style={{position: 'absolute', left: 120, top: 680, width: 1680, height: 310, opacity: cr, transform: `translateY(${(1 - cr) * 40}px)`}}>
        <div style={{position: 'absolute', left: 0, top: 30, width: 620, height: 240, borderRadius: 28, backgroundColor: C.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 0 ${10 * pulse(frame, c.cracks + 30, 45)}px ${C.bad}44`}}>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 92, color: '#fff'}}>w + r &gt; n</div>
          <svg width={620} height={240} style={{position: 'absolute', left: 0, top: 0}}>
            <polyline points="300,0 280,60 320,110 290,170 310,240" fill="none" stroke={C.bad} strokeWidth={8} strokeDasharray="400" strokeDashoffset={400 * (1 - prog(frame, c.cracks + 60, 40))} />
            <polyline points="470,0 450,80 490,140" fill="none" stroke={C.bad} strokeWidth={6} strokeDasharray="200" strokeDashoffset={200 * (1 - prog(frame, c.cracks + 90, 30))} />
          </svg>
        </div>
        <div style={{position: 'absolute', left: 680, top: 20, width: 1000, display: 'flex', flexWrap: 'wrap', gap: 18}}>
          {['sloppy quorum', 'read during a write', 'half-done write', 'stale restore', 'concurrent writes'].map((t, i) => (
            <div key={t} style={{opacity: prog(frame, c.cracks + 80 + i * 22, 14), transform: `translateY(${drift(frame, i, 3)}px) scale(${1 + 0.06 * spot(frame, c.cracks + 80 + i * 22, 0)})`}}>
              <Chip color={C.bad} bg={C.badSoft} size={40}>
                {t}
              </Chip>
            </div>
          ))}
        </div>
      </div>
    </S604>
  );
};
