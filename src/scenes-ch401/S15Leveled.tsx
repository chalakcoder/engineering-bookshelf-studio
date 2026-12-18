import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Fact, HEAD, Layer, MONO, S401, cues, drift, prog, spot} from './kit';

const X0 = 230;
const WALL = 980;
const LEVELS = [
  {name: 'L0', y: 300, files: [[1200, 1600]], note: 'fresh flushes'},
  {name: 'L1', y: 450, files: [[1000, 1499], [1500, 1999]], note: '×10'},
  {name: 'L2', y: 600, files: [[1000, 1249], [1250, 1499], [1500, 1749], [1750, 1999]], note: '×10'},
  {
    name: 'L3',
    y: 750,
    files: [[1000, 1124], [1125, 1249], [1250, 1374], [1375, 1499], [1500, 1624], [1625, 1749], [1750, 1874], [1875, 1999]],
    note: '×10',
  },
];
const KEY = 1337;

export const S15Leveled: React.FC = () => {
  const c = cues(15);
  const frame = useCurrentFrame();
  const readOn = frame >= c.read && frame < c.cost;
  const costStep = frame >= c.cost ? Math.min(3, Math.floor((frame - c.cost) / 30)) : -1;
  return (
    <S401 n={15} kicker="Compaction strategies · 2 of 2" title="Leveled compaction">
      {LEVELS.map((L, li) => {
        const lp = prog(frame, li === 0 ? c.l0 - 40 : c.lv + 20 + li * 25, 16);
        const levS = spot(frame, c.levels + li * 25, 0);
        const n = L.files.length;
        const gap = 10;
        const fw = li === 0 ? 440 : (WALL - gap * (n - 1)) / n;
        return (
          <React.Fragment key={L.name}>
            <div style={{position: 'absolute', left: 120, top: L.y + 22, fontFamily: HEAD, fontWeight: 700, fontSize: 46, color: li === 0 ? C.amber : C.blue, opacity: 0.35 + 0.65 * lp, transform: `scale(${1 + 0.1 * levS})`}}>{L.name}</div>
            {L.files.map(([lo, hi], fi) => {
              const x = li === 0 ? X0 + 250 : X0 + fi * (fw + gap);
              const overlapL0 = li === 1 && frame >= c.l0 + 40 && frame < c.inc + 60;
              const hasKey = KEY >= lo && KEY <= hi;
              const readHit = readOn && hasKey && li > 0 && frame >= c.read + 20 + li * 25;
              const costHit = costStep >= li && hasKey;
              const hl = readHit || costHit || (overlapL0 && true) || (li === 0 && frame >= c.l0 && frame < c.inc + 60);
              const col = li === 0 ? C.amber : readHit ? C.good : costHit ? C.bad : C.blue;
              const s = readHit ? spot(frame, c.read + 20 + li * 25, 0.3) : costHit ? spot(frame, c.cost + li * 30, 0.3) : 0;
              return (
                <div
                  key={fi}
                  style={{
                    position: 'absolute',
                    left: x,
                    top: L.y + (li === 0 ? 0 : 0),
                    width: fw,
                    height: 110,
                    boxSizing: 'border-box',
                    borderRadius: 14,
                    border: `4px solid ${hl ? col : C.line}`,
                    borderTop: `10px solid ${col}`,
                    backgroundColor: hl ? (readHit ? C.goodSoft : costHit ? C.badSoft : li === 0 ? C.amberSoft : C.blueSoft) : C.card,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: MONO,
                    fontWeight: 600,
                    fontSize: 30,
                    lineHeight: 1.1,
                    opacity: lp,
                    transform: `translateY(${(1 - lp) * 20 + drift(frame, li * 3 + fi, 1.5)}px) scale(${1 + 0.06 * s})`,
                    boxShadow: s > 0.02 ? `0 0 0 ${7 * s}px ${col}44` : undefined,
                  }}
                >
                  <div>{lo}</div>
                  <div style={{color: C.muted}}>{n <= 4 ? `– ${hi}` : '…'}</div>
                </div>
              );
            })}
            <div style={{position: 'absolute', left: X0 + WALL - 200, top: L.y - 34, width: 200, textAlign: 'right', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, opacity: li === 0 ? 0 : prog(frame, c.levels + li * 25, 14)}}>{L.note}</div>
          </React.Fragment>
        );
      })}
      {/* merge arrows L0 -> overlapping L1 files */}
      <Layer>
        {[0, 1].map((k) => {
          const p = prog(frame, c.l0 + 40 + k * 10, 20);
          const x1 = X0 + 250 + 220;
          const x2 = X0 + 245 + k * 490;
          return frame >= c.l0 + 40 ? <line key={k} x1={x1} y1={410} x2={x1 + (x2 - x1) * p} y2={410 + 40 * p} stroke={C.amber} strokeWidth={6} opacity={0.8 * (1 - prog(frame, c.inc + 60, 20))} /> : null;
        })}
      </Layer>
      <div style={{position: 'absolute', left: X0 + 720, top: 320, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.amber, opacity: prog(frame, c.l0 + 50, 14) * (1 - prog(frame, c.inc + 60, 20))}}>
        merge only
        <br />
        overlapping files
      </div>
      {/* right column */}
      <Fact x={1270} y={300} w={530} h={130} at={c.inc} next={c.read} color={C.good} title="Incremental" line="small steps, less space" size={42} seed={1} />
      <Fact x={1270} y={450} w={530} h={130} at={c.read} next={c.cost} color={C.good} title={`Read ${KEY}`} line="1 file per level" size={42} seed={2} />
      <Fact x={1270} y={600} w={530} h={130} at={c.cost} next={c.who} color={C.bad} title="Cost: rewrites" line="copied down each level" size={42} seed={3} />
      <Fact x={1270} y={750} w={530} h={110} at={c.who} color={C.blue} title="LevelDB · RocksDB" size={40} seed={4} />
      {/* rule of thumb */}
      <div
        style={{
          position: 'absolute',
          left: 120,
          top: 890,
          width: 1680,
          height: 80,
          boxSizing: 'border-box',
          borderRadius: 20,
          backgroundColor: frame >= c.who + 60 ? C.ink : 'transparent',
          border: frame >= c.who + 60 ? 'none' : `4px dashed ${C.muted}`,
          opacity: frame >= c.who + 60 ? prog(frame, c.who + 60, 18) : 0.3,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 40,
          fontFamily: HEAD,
          fontWeight: 700,
          fontSize: 42,
          color: '#fff',
          transform: `scale(${1 + 0.03 * spot(frame, c.who + 60, 0)})`,
        }}
      >
        {frame >= c.who + 60 && (
          <>
            <span>
              write-heavy → <span style={{color: '#FFB938'}}>size-tiered</span>
            </span>
            <span style={{color: '#5F6577'}}>|</span>
            <span>
              read-heavy → <span style={{color: '#5FD39A'}}>leveled</span>
            </span>
          </>
        )}
      </div>
    </S401>
  );
};
