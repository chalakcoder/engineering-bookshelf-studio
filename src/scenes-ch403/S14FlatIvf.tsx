import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Banner, C, Chip, MONO, Panel, S403, cues, drift, prog, spot, tick} from './kit';

// deterministic pseudo-random points
const rnd = (i: number) => {
  const v = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
  return v - Math.floor(v);
};
const FLAT = Array.from({length: 36}).map((_, i) => ({x: 40 + rnd(i) * 690, y: 30 + rnd(i + 100) * 370}));
const FQ = {x: 380, y: 215};

const CENT = [
  {x: 190, y: 120},
  {x: 580, y: 110},
  {x: 200, y: 320},
  {x: 580, y: 320},
];
const CL = CENT.flatMap((cn, k) =>
  Array.from({length: 7}).map((_, i) => ({x: cn.x + (rnd(k * 10 + i) - 0.5) * 220, y: cn.y + (rnd(k * 10 + i + 50) - 0.5) * 140, k})),
);
const IQ = {x: 360, y: 95}; // query, in cluster 0 near the border
const TRUE_NN = {x: 410, y: 100}; // true nearest, just across the border in cluster 1

const star = (x: number, y: number, r: number) =>
  Array.from({length: 10})
    .map((_, i) => {
      const a = (Math.PI / 5) * i - Math.PI / 2;
      const rr = i % 2 ? r * 0.45 : r;
      return `${x + rr * Math.cos(a)},${y + rr * Math.sin(a)}`;
    })
    .join(' ');

export const S14FlatIvf: React.FC = () => {
  const c = cues(14);
  const frame = useCurrentFrame();
  const flatP = prog(frame, c.flat, 18);
  const lines = prog(frame, c.flat + 30, 120);
  const slow = prog(frame, c.slow, 18);
  const ivf = prog(frame, c.ivf, 18);
  const probe = prog(frame, c.probe, 18);
  const pick = frame >= c.probe + 90;
  const miss = prog(frame, c.miss, 18);
  const probesMany = frame >= c.miss + 200;
  const count = tick(frame, c.slow, 90, 0, 10000000).toLocaleString('en-IN');
  return (
    <S403 n={14} kicker="Vector search · 2 of 3" title="Flat vs IVF">
      <div style={{position: 'absolute', left: 120, top: 290, display: 'flex', gap: 16, opacity: prog(frame, 10, 16)}}>
        <Chip color={C.good} bg={C.goodSoft} size={32}>
          R-tree: 2–3 dims ✓
        </Chip>
        <div style={{opacity: prog(frame, 120, 16), transform: `scale(${1 + 0.05 * spot(frame, 120, 0)})`}}>
          <Chip color={C.bad} bg={C.badSoft} size={32}>
            1,000 dims ✗ useless
          </Chip>
        </div>
      </div>
      {/* flat */}
      <Panel x={120} y={370} w={820} h={520} cap="Flat: compare with every vector · exact" color={C.blue} p={Math.max(0.3, flatP)} s={spot(frame, c.flat, 0.15)} style={{borderStyle: flatP < 0.5 ? 'dashed' : 'solid'}}>
        <svg width={770} height={420} style={{position: 'absolute', left: 22, top: 70, opacity: flatP}}>
          {FLAT.map((p, i) => {
            const on = lines * FLAT.length > i;
            return <line key={`l${i}`} x1={FQ.x} y1={FQ.y} x2={p.x} y2={p.y} stroke={C.blue} strokeWidth={2} opacity={on ? 0.35 + 0.3 * Math.sin(frame / 6 + i) : 0} />;
          })}
          {FLAT.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y + drift(frame, i, 2)} r={9} fill={C.muted} />
          ))}
          <circle cx={FQ.x} cy={FQ.y} r={16} fill={C.bad} />
        </svg>
      </Panel>
      <div style={{position: 'absolute', left: 140, top: 910, opacity: slow, transform: `scale(${1 + 0.03 * spot(frame, c.slow, 0)})`}}>
        <Banner color={C.bad} size={40}>
          {count} comparisons / query
        </Banner>
      </div>
      {/* IVF */}
      <Panel x={980} y={370} w={820} h={520} cap="IVF: clusters + centroids · approximate" color={C.good} p={Math.max(0.3, ivf)} s={spot(frame, c.ivf, 0.15)} style={{borderStyle: ivf < 0.5 ? 'dashed' : 'solid'}}>
        <svg width={770} height={420} style={{position: 'absolute', left: 22, top: 70, opacity: ivf}}>
          <line x1={385} y1={0} x2={385} y2={420} stroke={C.ink} strokeWidth={3} strokeDasharray="10 8" opacity={0.5} />
          <line x1={0} y1={215} x2={770} y2={215} stroke={C.ink} strokeWidth={3} strokeDasharray="10 8" opacity={0.5} />
          {/* probe lines to centroids */}
          {CENT.map((cn, k) => (
            <line key={`p${k}`} x1={IQ.x} y1={IQ.y} x2={cn.x} y2={cn.y} stroke={k === 0 && pick ? C.good : C.bad} strokeWidth={k === 0 && pick ? 5 : 3} opacity={probe * (pick && k !== 0 ? 0.25 : 0.8)} />
          ))}
          {CL.map((p, i) => {
            const lit = pick && p.k === 0;
            return <circle key={i} cx={p.x} cy={p.y + drift(frame, i, 2)} r={lit ? 11 : 9} fill={lit ? C.good : C.muted} opacity={pick && p.k !== 0 ? 0.45 : 1} />;
          })}
          {CENT.map((cn, k) => (
            <polygon key={k} points={star(cn.x, cn.y, 22)} fill={C.amber} stroke={C.ink} strokeWidth={2} />
          ))}
          {/* the true nearest, across the border */}
          <circle cx={TRUE_NN.x} cy={TRUE_NN.y} r={11} fill={C.blue} />
          <circle cx={TRUE_NN.x} cy={TRUE_NN.y} r={26 + 4 * Math.sin(frame / 7)} fill="none" stroke={C.bad} strokeWidth={5} opacity={miss} />
          <text x={TRUE_NN.x - 30} y={TRUE_NN.y + 62} fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.bad} opacity={miss}>
            true nearest: missed!
          </text>
          <circle cx={IQ.x} cy={IQ.y} r={16} fill={C.bad} />
        </svg>
      </Panel>
      <div style={{position: 'absolute', left: 1000, top: 910, display: 'flex', gap: 14, opacity: prog(frame, c.miss + 140, 16)}}>
        <div style={{opacity: probesMany ? 0.45 : 1}}>
          <Chip color="#fff" bg={C.amber} size={32}>
            1 probe: fast, can miss
          </Chip>
        </div>
        <div style={{opacity: probesMany ? 1 : 0.45, transform: `scale(${1 + 0.05 * spot(frame, c.miss + 200, 0)})`}}>
          <Chip color="#fff" bg={C.good} size={32}>
            more probes: accurate
          </Chip>
        </div>
      </div>
    </S403>
  );
};
