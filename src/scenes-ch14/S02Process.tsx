import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Box, M, Overlay, Person, S14, Stamp, T, a, cues} from './kit';

const items = ['Privacy policy', 'Consent banner', 'Legal sign-off', 'Ship it!'];

export const S02Process: React.FC = () => {
  const c = cues(2);
  const f = useCurrentFrame();
  const fail = f >= c.notenough;
  // the loop
  const cx = 1300;
  const cy = 560;
  const r = 200;
  const nodes = [
    {k: c.reflect, t: 'Reflect', s: 'consequences', ang: -90, col: C.blue},
    {k: c.talk, t: 'Talk', s: 'affected people', ang: 0, col: C.amber},
    {k: c.own, t: 'Own it', s: 'accountability', ang: 90, col: C.good},
    {k: c.revisit, t: 'Revisit', s: 'as things change', ang: 180, col: C.bad},
  ];
  const loopP = prog(f, c.reflect, 30);
  const orbit = ((f - c.reflect) / 120) * Math.PI * 2 - Math.PI / 2;
  return (
    <S14 n={2} kicker="Starting point" title="A process, not a checklist">
      <Box x={120} y={300} w={640} h={520} at={0} color={fail ? C.bad : C.ink} seed={0}>
        <M>THE EASY WAY</M>
        <T style={{marginTop: 6}}>Compliance checklist</T>
        <div style={{marginTop: 22, opacity: fail && f > c.reflect ? 0.55 : 1}}>
          {items.map((x, i) => {
            const at = 30 + i * 45;
            const p = prog(f, at, 12);
            return (
              <div key={x} style={{display: 'flex', alignItems: 'center', gap: 22, height: 74, opacity: prog(f, at - 20, 12)}}>
                <div style={{width: 54, height: 54, borderRadius: 12, border: `4px solid ${C.good}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: C.good, transform: `scale(${1 + spot(f, at, 0) * 0.15})`}}>
                  {p > 0.1 ? '✓' : ''}
                </div>
                <div style={{fontSize: 40, fontWeight: 600}}>{x}</div>
              </div>
            );
          })}
        </div>
        {fail && (
          <Stamp at={c.notenough} style={{left: 150, top: 410}}>
            NOT ENOUGH
          </Stamp>
        )}
      </Box>

      {/* the ongoing loop */}
      <Overlay>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke={C.line} strokeWidth={10} opacity={loopP} />
        <circle
          cx={cx}
          cy={cy}
          r={r}
          fill="none"
          stroke={C.ink}
          strokeWidth={6}
          strokeDasharray={`${2 * Math.PI * r * loopP} 4000`}
          transform={`rotate(-90 ${cx} ${cy})`}
          opacity={0.5}
        />
        {f > c.reflect + 20 && <circle cx={cx + r * Math.cos(orbit)} cy={cy + r * Math.sin(orbit)} r={14} fill={C.blue} stroke="#fff" strokeWidth={4} />}
        {f > c.revisit + 20 && <circle cx={cx + r * Math.cos(orbit + Math.PI)} cy={cy + r * Math.sin(orbit + Math.PI)} r={14} fill={C.amber} stroke="#fff" strokeWidth={4} />}
        {nodes.map((n) => {
          const rad = (n.ang * Math.PI) / 180;
          const nx = cx + r * Math.cos(rad) - 170 + (n.ang === 0 ? 110 : n.ang === 180 ? -110 : 0);
          const ny = cy + r * Math.sin(rad) - 56;
          return f >= n.k ? <rect key={n.t} x={nx} y={ny} width={340} height={112} rx={24} fill={C.bg} /> : null;
        })}
        <text x={cx} y={cy - 6} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={46} fill={C.ink} opacity={prog(f, c.reflect + 10)}>
          ongoing
        </text>
        <text x={cx} y={cy + 40} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.muted} opacity={prog(f, c.reflect + 10)}>
          never “done”
        </text>
      </Overlay>
      {nodes.map((n, i) => {
        const rad = (n.ang * Math.PI) / 180;
        const w = 340;
        const h = 112;
        const x = cx + r * Math.cos(rad) - w / 2 + (n.ang === 0 ? 110 : n.ang === 180 ? -110 : 0);
        const y = cy + r * Math.sin(rad) - h / 2;
        return (
          <Box key={n.t} x={x} y={y} w={w} h={h} at={n.k} next={nodes[i + 1]?.k ?? c.people} color={n.col} seed={i + 1} dy={0} style={{padding: '10px 18px', textAlign: 'center'}}>
            <T color={n.col} size={44}>
              {n.t}
            </T>
            <M style={{marginTop: 2}}>{n.s}</M>
          </Box>
        );
      })}

      {/* datasets are about people */}
      <div style={{position: 'absolute', left: 120, top: 860, width: 1680, height: 120, boxSizing: 'border-box', borderRadius: 22, backgroundColor: C.ink, color: '#fff', display: 'flex', alignItems: 'center', padding: '0 34px', gap: 30, opacity: prog(f, c.people, 16), transform: `translateY(${(1 - prog(f, c.people, 16)) * 30}px)`}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 46}}>Most datasets are about</div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 46, color: '#FFB938'}}>people</div>
        <svg width={760} height={100} viewBox="0 0 760 100">
          {Array.from({length: 11}).map((_, i) => {
            const p = prog(f, c.people + 10 + i * 5, 12);
            const cols = ['#8FA8FF', '#FFB938', '#5FD39A', '#FF6B61'];
            return <Person key={i} x={40 + i * 68} y={62 + drift(f, i, 4) - (1 - p) * 20} s={0.9} color={a(cols[i % 4], 1)} op={p} />;
          })}
        </svg>
      </div>
    </S14>
  );
};
