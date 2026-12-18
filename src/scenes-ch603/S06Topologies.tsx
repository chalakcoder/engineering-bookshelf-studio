import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, prog, spot} from '../common';
import {Chip, S603, cues} from './kit';

type Pt = [number, number];
const W = 530;
const PANELS = [120, 695, 1270];
const PY = 300;

/** Point along a polyline of edges at fraction t (0..1 per edge, wraps through `path`). */
const along = (pts: Pt[], path: number[], t: number): Pt => {
  const seg = Math.min(path.length - 2, Math.floor(t));
  const f = t - seg;
  const a = pts[path[seg]];
  const b = pts[path[seg + 1]];
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
};

const Graph: React.FC<{
  ox: number;
  nodes: Pt[];
  edges: [number, number, boolean?][];
  p: number;
  s: number;
  dead?: number;
  deadIdx?: number;
  cut?: (e: [number, number, boolean?]) => boolean;
  col: string;
  labels: string[];
  packets?: {path: number[]; from: number; period: number; label?: string}[];
  frame: number;
}> = ({ox, nodes, edges, p, s, dead = 0, deadIdx = -1, cut, col, labels, packets = [], frame}) => {
  const pts = nodes.map(([x, y]) => [ox + x, PY + y] as Pt);
  return (
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: 0, opacity: p}}>
      {edges.map(([a, b, both], i) => {
        const [x1, y1] = pts[a];
        const [x2, y2] = pts[b];
        const isCut = dead > 0.5 && cut?.([a, b, both]);
        const ang = Math.atan2(y2 - y1, x2 - x1);
        const r = 62;
        const sx = x1 + Math.cos(ang) * r;
        const sy = y1 + Math.sin(ang) * r;
        const ex = x2 - Math.cos(ang) * r;
        const ey = y2 - Math.sin(ang) * r;
        const ah = 20;
        const c2 = isCut ? C.bad : col;
        return (
          <g key={i} opacity={isCut ? 0.55 : 0.85}>
            <line x1={sx} y1={sy} x2={ex} y2={ey} stroke={c2} strokeWidth={6} strokeDasharray={isCut ? '10 12' : undefined} />
            <polygon points={`${ex},${ey} ${ex - ah * Math.cos(ang - 0.45)},${ey - ah * Math.sin(ang - 0.45)} ${ex - ah * Math.cos(ang + 0.45)},${ey - ah * Math.sin(ang + 0.45)}`} fill={c2} />
            {both && (
              <polygon points={`${sx},${sy} ${sx + ah * Math.cos(ang - 0.45)},${sy + ah * Math.sin(ang - 0.45)} ${sx + ah * Math.cos(ang + 0.45)},${sy + ah * Math.sin(ang + 0.45)}`} fill={c2} />
            )}
          </g>
        );
      })}
      {packets.map((pk, i) => {
        if (frame < pk.from) return null;
        const t = (((frame - pk.from) % pk.period) / pk.period) * (pk.path.length - 1);
        const [x, y] = along(pts, pk.path, t);
        return <circle key={i} cx={x} cy={y} r={14} fill={C.amber} stroke="#fff" strokeWidth={3} />;
      })}
      {pts.map(([x, y], i) => {
        const isDead = i === deadIdx && dead > 0;
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${1 + 0.06 * s})`}>
            <circle r={56} fill={isDead ? C.badSoft : C.card} stroke={isDead ? C.bad : col} strokeWidth={7} />
            <text y={14} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={40} fill={C.ink}>
              {labels[i]}
            </text>
            {isDead && (
              <g opacity={dead} transform="translate(40 -40)">
                <circle r={26} fill={C.bad} />
                <path d="M-11 -11 L11 11 M11 -11 L-11 11" stroke="#fff" strokeWidth={6} strokeLinecap="round" />
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
};

export const S06Topologies: React.FC = () => {
  const c = cues(6);
  const frame = useCurrentFrame();
  const brk = prog(frame, c.break, 16);
  const allDead = prog(frame, c.all + 60, 16);
  const ring: Pt[] = [
    [135, 120],
    [395, 120],
    [395, 380],
    [135, 380],
  ];
  const star: Pt[] = [
    [265, 250],
    [265, 80],
    [90, 400],
    [440, 400],
  ];
  const panel = (i: number, title: string, at: number, col: string, note: string, noteAt: number, noteCol: string) => {
    const p = 0.25 + 0.75 * prog(frame, at, 18);
    const s = spot(frame, at, 0.1);
    return (
      <>
        <div
          style={{
            position: 'absolute',
            left: PANELS[i],
            top: PY - 20,
            width: W,
            height: 560,
            boxSizing: 'border-box',
            borderRadius: 28,
            backgroundColor: C.card,
            border: `4px solid ${s > 0.05 ? col : C.line}`,
            opacity: p,
            boxShadow: s > 0.02 ? `0 0 0 ${8 * s}px ${col}33` : '0 14px 40px rgba(20,24,33,0.06)',
          }}
        />
        <div style={{position: 'absolute', left: PANELS[i], top: 850, width: W, textAlign: 'center', opacity: p}}>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 50, color: col}}>{title}</div>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: noteCol, marginTop: 6, opacity: prog(frame, noteAt, 16), lineHeight: 1.2}}>{note}</div>
        </div>
      </>
    );
  };
  const loopOn = frame >= c.loop;
  return (
    <S603 n={6} kicker="Topologies" title="How the leaders are wired">
      {panel(0, 'Circular', c.circ, C.blue, 'one node down → chain broken', c.break, C.bad)}
      {panel(1, 'Star', c.star, C.amber, 'root down → nobody syncs', c.break + 40, C.bad)}
      {panel(2, 'All-to-all', c.all, C.good, 'one down → the rest carry on', c.all + 80, C.good)}
      <Graph
        frame={frame}
        ox={PANELS[0]}
        nodes={ring}
        edges={[
          [0, 1],
          [1, 2],
          [2, 3],
          [3, 0],
        ]}
        p={0.15 + 0.85 * prog(frame, c.circ, 18)}
        s={spot(frame, c.circ, 0)}
        col={C.blue}
        labels={['L1', 'L2', 'L3', 'L4']}
        dead={brk}
        deadIdx={1}
        cut={([a, b]) => a === 1 || b === 1}
        packets={brk > 0.5 ? [] : [{path: [0, 1, 2, 3, 0], from: c.circ + 20, period: 200}]}
      />
      <Graph
        frame={frame}
        ox={PANELS[1]}
        nodes={star}
        edges={[
          [0, 1, true],
          [0, 2, true],
          [0, 3, true],
        ]}
        p={0.15 + 0.85 * prog(frame, c.star, 18)}
        s={spot(frame, c.star, 0)}
        col={C.amber}
        labels={['root', 'L2', 'L3', 'L4']}
        dead={prog(frame, c.break + 40, 16)}
        deadIdx={0}
        cut={() => true}
        packets={frame >= c.break + 40 ? [] : [{path: [2, 0, 1], from: c.star + 20, period: 120}, {path: [2, 0, 3], from: c.star + 20, period: 120}]}
      />
      <Graph
        frame={frame}
        ox={PANELS[2]}
        nodes={ring}
        edges={[
          [0, 1, true],
          [1, 2, true],
          [2, 3, true],
          [3, 0, true],
          [0, 2, true],
          [1, 3, true],
        ]}
        p={0.15 + 0.85 * prog(frame, c.all, 18)}
        s={spot(frame, c.all, 0)}
        col={C.good}
        labels={['L1', 'L2', 'L3', 'L4']}
        dead={allDead}
        deadIdx={1}
        cut={([a, b]) => a === 1 || b === 1}
        packets={[
          {path: [0, 3], from: c.all + 20, period: 70},
          {path: [3, 2], from: c.all + 40, period: 70},
          {path: [0, 2], from: c.all + 30, period: 80},
        ]}
      />
      {/* loop prevention: the write carries the ids it has passed */}
      <div
        style={{
          position: 'absolute',
          left: PANELS[0],
          top: PY + 455,
          width: W,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 8,
          opacity: prog(frame, c.loop, 18) * (1 - brk),
        }}
      >
        {frame < c.loop + 220 ? (
          <>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginRight: 6}}>carries</div>
            {['L1', 'L2', 'L3', 'L4'].map((l, i) => (
              <div key={l} style={{opacity: loopOn ? prog(frame, c.loop + 30 + i * 40, 12) : 0}}>
                <Chip color="#fff" bg={i === 0 ? C.amber : C.blue} size={30}>
                  {l}
                </Chip>
              </div>
            ))}
          </>
        ) : (
          <div style={{transform: `scale(${1 + 0.05 * spot(frame, c.loop + 220, 0)})`}}>
            <Chip color="#fff" bg={C.amber} size={30}>
              back at L1: seen → ignore
            </Chip>
          </div>
        )}
      </div>
      <div
        style={{
          position: 'absolute',
          left: PANELS[1] + 30,
          top: PY + 485,
          width: 470,
          textAlign: 'center',
          opacity: prog(frame, c.break + 140, 16),
        }}
      >
        <Chip color="#fff" bg={C.bad} size={30}>
          often fixed by hand
        </Chip>
      </div>
    </S603>
  );
};
