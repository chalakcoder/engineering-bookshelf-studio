import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Chip, HEAD, MONO, Panel, S403, TRow, cues, drift, prog, spot} from './kit';

const BAND = [
  {y: 290, label: 'Layer 2', sub: 'fast local', col: C.amber},
  {y: 500, label: 'Layer 1', sub: 'slow local', col: C.blue},
  {y: 710, label: 'Layer 0', sub: 'every vector', col: C.good},
];
const BH = 190;
const L2 = [300, 620, 960];
const L1 = [300, 420, 520, 620, 780, 880, 960];
const L0 = [300, 350, 420, 470, 520, 570, 620, 680, 730, 780, 835, 880, 920, 960, 1010];
const LAYERS = [L2, L1, L0];
const yOff = (x: number) => Math.round(Math.sin(x * 0.037) * 45);
const QX = 840;
// greedy path per layer
const PATH = [
  [300, 620, 960],
  [960, 880],
  [880, 835],
];

export const S15Hnsw: React.FC = () => {
  const c = cues(15);
  const frame = useCurrentFrame();
  const starts = [c.top + 60, c.hop + 60, c.bottom + 20];
  const segP = (layer: number, k: number) => prog(frame, starts[layer] + k * 45, 30);
  const node = (layer: number, x: number) => ({x: 120 + x, y: BAND[layer].y + BH / 2 + 10 + yOff(x + layer * 13)});
  const loop = frame > c.trade ? ((frame - c.trade) % 240) / 240 : -1;
  return (
    <S403 n={15} kicker="Vector search · 3 of 3" title="HNSW: a graph with express layers">
      {BAND.map((b, li) => {
        const on = frame >= starts[li] - 60;
        return (
          <div key={b.label} style={{position: 'absolute', left: 120, top: b.y, width: 1040, height: BH, boxSizing: 'border-box', borderRadius: 22, border: `4px solid ${on ? b.col : C.line}`, backgroundColor: C.card, opacity: prog(frame, li * 12, 18) * (on ? 1 : 0.55)}}>
            <div style={{position: 'absolute', left: 20, top: 16, fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: b.col}}>{b.label}</div>
            <div style={{position: 'absolute', left: 20, top: 72, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>{b.sub}</div>
          </div>
        );
      })}
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0}}>
        {LAYERS.map((xs, li) => (
          <g key={li} opacity={prog(frame, li * 12 + 10, 18)}>
            {xs.slice(1).map((x, i) => {
              const a = node(li, xs[i]);
              const b = node(li, x);
              return <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke={C.line} strokeWidth={4} />;
            })}
            {li === 1 && <path d={`M ${node(1, 300).x} ${node(1, 300).y} Q ${node(1, 620).x} ${node(1, 620).y - 110} ${node(1, 960).x} ${node(1, 960).y}`} fill="none" stroke={C.line} strokeWidth={4} />}
            {/* query position marker */}
            <line x1={120 + QX} y1={BAND[li].y + 10} x2={120 + QX} y2={BAND[li].y + BH - 10} stroke={C.bad} strokeWidth={3} strokeDasharray="8 8" opacity={0.6} />
          </g>
        ))}
        {/* path */}
        {PATH.map((seg, li) =>
          seg.slice(1).map((x, k) => {
            const a = node(li, seg[k]);
            const b = node(li, x);
            const p = segP(li, k);
            return <line key={`${li}-${k}`} x1={a.x} y1={a.y} x2={a.x + (b.x - a.x) * p} y2={a.y + (b.y - a.y) * p} stroke={BAND[li].col} strokeWidth={9} strokeLinecap="round" opacity={p > 0 ? 1 : 0} />;
          }),
        )}
        {/* drops between layers */}
        {[0, 1].map((li) => {
          const a = node(li, PATH[li][PATH[li].length - 1]);
          const b = node(li + 1, PATH[li][PATH[li].length - 1]);
          const p = prog(frame, starts[li + 1] - 30, 25);
          return <line key={`d${li}`} x1={a.x} y1={a.y} x2={a.x} y2={a.y + (b.y - a.y) * p} stroke={C.ink} strokeWidth={5} strokeDasharray="10 8" opacity={p > 0 ? 0.8 : 0} />;
        })}
        {LAYERS.map((xs, li) =>
          xs.map((x, i) => {
            const n = node(li, x);
            const final = li === 2 && x === 835 && frame >= c.bottom + 80;
            return <circle key={`${li}-${i}`} cx={n.x} cy={n.y + drift(frame, i + li, 1.5)} r={final ? 20 : 13} fill={final ? C.good : '#fff'} stroke={BAND[li].col} strokeWidth={5} opacity={prog(frame, li * 12 + 10, 18)} />;
          }),
        )}
        {/* travelling token once all is drawn */}
        {loop >= 0 && (() => {
          const pts = [node(0, 300), node(0, 620), node(0, 960), node(1, 960), node(1, 880), node(2, 880), node(2, 835)];
          const t = loop * (pts.length - 1);
          const i = Math.min(pts.length - 2, Math.floor(t));
          const f = t - i;
          return <circle cx={pts[i].x + (pts[i + 1].x - pts[i].x) * f} cy={pts[i].y + (pts[i + 1].y - pts[i].y) * f} r={14} fill={C.bad} />;
        })()}
      </svg>
      <div style={{position: 'absolute', left: 120 + QX - 60, top: 905, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.bad, opacity: prog(frame, 20, 16)}}>query ↑</div>
      {/* trade-offs */}
      <Panel x={1200} y={290} w={600} h={300} cap="trade-off" color={C.amber} p={Math.max(0.3, prog(frame, c.trade, 18))} style={{borderStyle: frame < c.trade ? 'dashed' : 'solid'}} s={spot(frame, c.trade, 0.15)}>
        {[
          {t: '✓ very fast', ok: true},
          {t: '✓ accurate', ok: true},
          {t: '✗ graph eats RAM', ok: false},
          {t: '✗ costly to build', ok: false},
        ].map((r, i) => (
          <div key={r.t} style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: r.ok ? C.good : C.bad, opacity: prog(frame, c.trade + 10 + i * 30, 14), lineHeight: 1.2}}>
            {r.t}
          </div>
        ))}
      </Panel>
      <div style={{position: 'absolute', left: 1200, top: 615, display: 'flex', gap: 12}}>
        {['Faiss', 'pgvector'].map((t, i) => (
          <div key={t} style={{opacity: prog(frame, c.real + i * 25, 14), transform: `translateY(${drift(frame, i, 2)}px) scale(${1 + 0.05 * spot(frame, c.real + i * 25, 0)})`}}>
            <Chip color="#fff" bg={C.ink} size={34}>
              {t}
            </Chip>
          </div>
        ))}
        <div style={{opacity: prog(frame, c.real + 60, 14), alignSelf: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>IVF + HNSW</div>
      </div>
      <Panel x={1200} y={700} w={600} h={290} cap="which one?" color={C.blue} p={Math.max(0.3, prog(frame, c.pick, 18))} style={{borderStyle: frame < c.pick ? 'dashed' : 'solid'}} s={spot(frame, c.pick, 0.15)}>
        {[
          ['exact', 'Flat'],
          ['less memory', 'IVF'],
          ['speed', 'HNSW'],
        ].map((r, i) => (
          <div key={r[0]} style={{marginTop: i ? 8 : 0}}>
            <TRow widths={[300, 230]} cells={[r[0], <b style={{color: C.blue}}>{r[1]}</b>]} p={prog(frame, c.pick + 20 + i * 35, 14)} s={spot(frame, c.pick + 20 + i * 35, 0)} color={C.blue} />
          </div>
        ))}
      </Panel>
    </S403>
  );
};
