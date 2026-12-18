import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Chip, HEAD, MONO, Panel, S403, Txt, cues, drift, prog, spot} from './kit';

const CENTERS = [
  [170, 150],
  [660, 130],
  [440, 350],
  [200, 540],
  [700, 520],
];
const OFF = [
  [-50, -30],
  [40, -45],
  [-20, 40],
  [55, 25],
  [0, -5],
];
const PTS = CENTERS.flatMap(([cx, cy]) => OFF.map(([dx, dy]) => [cx + dx, cy + dy]));
const Q = {x1: 330, y1: 250, x2: 570, y2: 450};
const inQ = (x: number, y: number) => x >= Q.x1 && x <= Q.x2 && y >= Q.y1 && y <= Q.y2;

const CELL = 82;
const zCell = (z: number) => ({x: ((z >> 3) & 1) * 2 + ((z >> 1) & 1), y: ((z >> 2) & 1) * 2 + (z & 1)});

export const S10Geo: React.FC = () => {
  const c = cues(10);
  const frame = useCurrentFrame();
  const band = prog(frame, c.band, 20);
  const band2 = prog(frame, c.band + 90, 20);
  const bandsOff = prog(frame, c.rtree, 20);
  const curve = prog(frame, c.curve, 18);
  const path = prog(frame, c.curve + 160, 120);
  const nPath = Math.floor(path * 15);
  return (
    <S403 n={10} kicker="Multi-column indexes · 2 of 2" title="Shops near me: lat AND lng">
      <Panel x={120} y={290} w={900} h={700} color={C.ink} p={prog(frame, 0, 18)} style={{padding: 0, overflow: 'hidden'}}>
        <svg width={892} height={692} viewBox="0 0 892 692">
          {/* bands */}
          <rect x={0} y={Q.y1} width={892} height={Q.y2 - Q.y1} fill={C.amber} opacity={0.22 * band * (1 - bandsOff)} />
          <rect x={Q.x1} y={0} width={Q.x2 - Q.x1} height={692} fill={C.blue} opacity={0.18 * band2 * (1 - bandsOff)} />
          {/* R-tree boxes */}
          {CENTERS.map(([cx, cy], i) => {
            const hit = i === 2;
            const p = prog(frame, c.rtree + 20 + i * 12, 16);
            return (
              <g key={i} opacity={p * (hit ? 1 : 1 - 0.55 * prog(frame, c.rtree + 120, 20))}>
                <rect x={cx - 85} y={cy - 75} width={170} height={145} rx={14} fill="none" stroke={hit && frame >= c.rtree + 120 ? C.good : C.muted} strokeWidth={hit && frame >= c.rtree + 120 ? 7 : 4} strokeDasharray="12 8" />
              </g>
            );
          })}
          <rect x={60} y={50} width={720} height={230} rx={18} fill="none" stroke={C.ink} strokeWidth={3} opacity={0.5 * prog(frame, c.rtree + 90, 16)} />
          <rect x={90} y={250} width={730} height={400} rx={18} fill="none" stroke={C.ink} strokeWidth={3} opacity={0.5 * prog(frame, c.rtree + 90, 16)} />
          {/* stores */}
          {PTS.map(([x, y], i) => {
            const isIn = inQ(x, y);
            const lit = isIn && frame >= c.rtree + 150;
            return <circle key={i} cx={x} cy={y + drift(frame, i, 2)} r={lit ? 16 : 12} fill={lit ? C.good : C.amber} opacity={prog(frame, 6 + i * 2, 12)} />;
          })}
          {/* query box + user */}
          <rect x={Q.x1} y={Q.y1} width={Q.x2 - Q.x1} height={Q.y2 - Q.y1} fill="none" stroke={C.bad} strokeWidth={5} strokeDasharray="14 10" opacity={prog(frame, 40, 16)} />
          <circle cx={450} cy={350} r={14 + 5 * Math.sin(frame / 8)} fill={C.bad} opacity={prog(frame, 30, 16)} />
        </svg>
        <div style={{position: 'absolute', left: 20, top: 16, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>stores on a map · you are the red dot</div>
      </Panel>
      {/* band labels */}
      <div style={{position: 'absolute', left: 140, top: 300 + Q.y2 - 52, opacity: band * (1 - bandsOff)}}>
        <Chip color="#fff" bg={C.amber} size={30}>
          lat index: whole band
        </Chip>
      </div>
      <div style={{position: 'absolute', left: 120 + Q.x1 + 6, top: 920, opacity: band2 * (1 - bandsOff)}}>
        <Chip color="#fff" bg={C.blue} size={30}>
          lng index: whole band
        </Chip>
      </div>
      <div style={{position: 'absolute', left: 140, top: 920, opacity: prog(frame, c.rtree + 150, 16)}}>
        <Chip color="#fff" bg={C.good} size={32}>
          R-tree: search only overlapping boxes · PostGIS
        </Chip>
      </div>
      {/* space-filling curve */}
      <Panel x={1080} y={290} w={720} h={700} cap="space-filling curve (Z-order)" color={C.blue} p={Math.max(0.3, curve)} s={spot(frame, c.curve, 0.15)} style={{borderStyle: curve < 0.5 ? 'dashed' : 'solid'}}>
        <div style={{opacity: curve}}>
          <Txt mono size={36} style={{opacity: prog(frame, c.curve + 20, 14)}}>
            x = 2 → <span style={{color: C.blue}}>1 0</span>
          </Txt>
          <Txt mono size={36} style={{opacity: prog(frame, c.curve + 70, 14)}}>
            y = 3 → <span style={{color: C.amber}}>1 1</span>
          </Txt>
          <Txt mono size={36} style={{opacity: prog(frame, c.curve + 130, 14), marginTop: 6}}>
            interleave → <span style={{color: C.blue}}>1</span>
            <span style={{color: C.amber}}>1</span>
            <span style={{color: C.blue}}>0</span>
            <span style={{color: C.amber}}>1</span> = <span style={{color: C.bad, fontSize: 44}}>13</span>
          </Txt>
        </div>
        <svg width={CELL * 4 + 4} height={CELL * 4 + 4} style={{position: 'absolute', left: 30, top: 250, opacity: curve}}>
          {Array.from({length: 16}).map((_, z) => {
            const {x, y} = zCell(z);
            const target = z === 13;
            const on = target && frame >= c.curve + 130;
            return (
              <g key={z}>
                <rect x={2 + x * CELL} y={2 + y * CELL} width={CELL - 4} height={CELL - 4} rx={8} fill={on ? C.bad : z <= nPath ? C.blueSoft : '#fff'} stroke={C.line} strokeWidth={3} />
                <text x={2 + x * CELL + 8} y={2 + y * CELL + 30} textAnchor="start" fontFamily={MONO} fontWeight={600} fontSize={30} fill={on ? '#fff' : C.muted}>
                  {z}
                </text>
              </g>
            );
          })}
          <polyline
            points={Array.from({length: nPath + 1})
              .map((_, z) => {
                const {x, y} = zCell(z);
                return `${x * CELL + CELL / 2},${y * CELL + CELL / 2}`;
              })
              .join(' ')}
            fill="none"
            stroke={C.blue}
            strokeWidth={4}
            opacity={0.55}
          />
        </svg>
        <div style={{position: 'absolute', left: 390, top: 270, width: 300, opacity: prog(frame, c.curve + 250, 16)}}>
          <Txt size={34} style={{fontFamily: HEAD}}>
            Nearby cells → nearby numbers
          </Txt>
          <Txt size={32} color={C.blue} style={{marginTop: 14}}>
            one number = plain B-tree
          </Txt>
        </div>
        <div style={{position: 'absolute', left: 24, top: 600, display: 'flex', gap: 12, flexWrap: 'wrap', width: 670}}>
          {['Lucene: Bkd-trees', 'hex grids'].map((t, i) => (
            <div key={t} style={{opacity: prog(frame, c.more + i * 25, 14), transform: `scale(${1 + 0.05 * spot(frame, c.more + i * 25, 0)})`}}>
              <Chip color={C.ink} bg={C.amberSoft} size={32}>
                {t}
              </Chip>
            </div>
          ))}
        </div>
      </Panel>
    </S403>
  );
};
