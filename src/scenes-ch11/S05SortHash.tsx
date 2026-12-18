import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, prog} from '../common';
import {Box, M, S11, T, Tag, a, cues, pulse} from './kit';

const URLS = ['/home', '/blog', '/faq', '/about'];

export const S05SortHash: React.FC = () => {
  const c = cues(5);
  const f = useCurrentFrame();
  const counts = URLS.map((_, i) => (f < c.hash ? 0 : Math.floor(((f - c.hash) * (4 - i)) / 3) + 900 - i * 200));
  const hit = Math.floor((f - c.hash) / 12) % 4;
  // sort side
  const segs = [0, 1, 2, 3];
  const segAt = (i: number) => c.spill + 30 + i * 35;
  const mergeP = prog(f, c.merge + 20, 60);
  return (
    <S11 n={5} kicker="Two ways to count" title="Hash table vs sorting">
      {/* HASH */}
      <Box x={120} y={290} w={800} h={520} at={0} hot={c.hash} next={c.spill} color={C.blue} seed={0}>
        <M color={C.blue}>PYTHON SCRIPT</M>
        <T style={{marginTop: 4}}>In-memory hash table</T>
        <div style={{position: 'absolute', left: 24, top: 150, width: 740, height: 340, borderRadius: 18, border: `4px dashed ${C.blue}`, backgroundColor: a(C.blue, 0.05)}}>
          <div style={{position: 'absolute', right: 16, top: 10, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.blue}}>RAM</div>
          {URLS.map((u, i) => {
            const p = prog(f, c.hash + 20 + i * 15);
            const isHit = f > c.hash + 80 && hit === i;
            return (
              <div key={u} style={{position: 'absolute', left: 24, top: 56 + i * 66, width: 520, height: 56, borderRadius: 12, backgroundColor: '#fff', border: `3px solid ${isHit ? C.blue : C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 18px', boxSizing: 'border-box', opacity: p, fontFamily: MONO, fontWeight: 600, fontSize: 32}}>
                <span>{u}</span>
                <span style={{color: C.blue}}>{counts[i]}</span>
              </div>
            );
          })}
          <div style={{position: 'absolute', left: 570, top: 70, width: 150, opacity: prog(f, c.fits)}}>
            <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: C.good, lineHeight: 1.1}}>fits ✓</div>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginTop: 10}}>1 row per URL</div>
          </div>
        </div>
      </Box>
      {/* SORT */}
      <Box x={1000} y={290} w={800} h={520} at={12} hot={c.spill} color={C.amber} seed={1}>
        <M color={C.amber}>UNIX SORT</M>
        <T style={{marginTop: 4}}>Spill, then merge</T>
        <svg width={750} height={350} style={{position: 'absolute', left: 24, top: 150}}>
          <rect x={0} y={0} width={210} height={130} rx={16} fill={a(C.amber, 0.08)} stroke={C.amber} strokeWidth={4} strokeDasharray="12 8" />
          <text x={105} y={40} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.amber}>RAM</text>
          {f >= c.spill && [0, 1, 2].map((k) => (
            <rect key={k} x={30} y={60 + k * 20} width={((f - c.spill) * 4 + k * 40) % 150} height={12} rx={6} fill={C.amber} />
          ))}
          <text x={290} y={40} fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.muted} opacity={prog(f, c.spill + 20)}>DISK</text>
          {segs.map((i) => {
            const p = prog(f, segAt(i));
            const sx = 290 + i * 110;
            return (
              <g key={i} opacity={p}>
                <rect x={sx} y={60} width={90} height={110} rx={10} fill="#fff" stroke={C.amber} strokeWidth={4} />
                {[0, 1, 2, 3].map((k) => (
                  <rect key={k} x={sx + 12} y={74 + k * 22} width={20 + k * 14} height={10} rx={5} fill={C.amber} opacity={0.7} />
                ))}
                <text x={sx + 45} y={205} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.muted}>s{i + 1}</text>
                <g opacity={mergeP}>
                  <line x1={sx + 45} y1={215} x2={500} y2={250} stroke={C.ink} strokeWidth={3} />
                  {f > c.merge + 40 && (
                    <circle cx={sx + 45 + (500 - sx - 45) * (((f - c.merge) / 40 + i * 0.25) % 1)} cy={215 + 35 * (((f - c.merge) / 40 + i * 0.25) % 1)} r={7} fill={C.amber} />
                  )}
                </g>
              </g>
            );
          })}
          {f >= c.spill + 20 && <line x1={215} y1={65} x2={280} y2={95} stroke={C.ink} strokeWidth={4} />}
          <g opacity={prog(f, c.merge + 40)}>
            <rect x={290} y={250} width={420} height={60} rx={14} fill={C.amber} />
            <text x={500} y={291} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill="#fff">one sorted file</text>
          </g>
          <text x={290} y={346} fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.muted} opacity={prog(f, c.merge + 60)}>≈ LSM compaction</text>
          <g opacity={prog(f, c.big)}>
            <text x={0} y={220} fontFamily={HEAD} fontWeight={700} fontSize={40} fill={C.good}>data ≫ RAM</text>
            <text x={0} y={270} fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.good}>still works ✓</text>
          </g>
        </svg>
      </Box>
      {/* LIMIT */}
      <Box x={120} y={845} w={1680} h={115} at={30} hot={c.limit} color={f >= c.limit ? C.bad : C.line} seed={2} style={{display: 'flex', alignItems: 'center', gap: 24}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: f >= c.limit ? C.bad : C.muted}}>{f >= c.limit ? 'Limit: one machine’s disk' : 'Both run on one machine'}</div>
        <div style={{flex: 1, height: 14, borderRadius: 7, backgroundColor: C.line, overflow: 'hidden'}}>
          <div style={{height: '100%', width: `${Math.min(100, 30 + Math.max(0, f - c.big) * 0.5)}%`, backgroundColor: f >= c.limit ? C.bad : C.amber}} />
        </div>
        <div style={{opacity: prog(f, c.limit + 20) * (0.6 + 0.4 * pulse(f, 8))}}>
          <Tag color={C.blue} size={32}>→ cluster</Tag>
        </div>
      </Box>
    </S11>
  );
};
