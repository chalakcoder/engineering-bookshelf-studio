import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Fact, HEAD, MONO, Panel, S401, cues, drift, prog, spot} from './kit';

const FileBox: React.FC<{x: number; y: number; w: number; h: number; t: string; sub?: string; col: string; p?: number; s?: number; tag?: boolean; bob?: number}> = ({x, y, w, h, t, sub, col, p = 1, s = 0, tag, bob = 0}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      width: w,
      height: h,
      boxSizing: 'border-box',
      borderRadius: 16,
      border: `4px solid ${col}`,
      backgroundColor: C.card,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 16,
      opacity: p,
      transform: `translateY(${bob}px) scale(${1 + 0.05 * s})`,
      boxShadow: s > 0.02 ? `0 0 0 ${8 * s}px ${col}44` : '0 10px 30px rgba(20,24,33,0.06)',
    }}
  >
    <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40}}>{t}</div>
    {sub && <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>{sub}</div>}
    {tag && <div style={{position: 'absolute', right: 10, top: -22, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#fff', backgroundColor: C.amber, borderRadius: 10, padding: '0 10px'}}>1042</div>}
  </div>
);

export const S14SizeTiered: React.FC = () => {
  const c = cues(14);
  const frame = useCurrentFrame();
  const mergeP = prog(frame, c.ex + 40, 50);
  const t2 = prog(frame, c.ex + 80, 20);
  const tagOn = frame >= c.reads;
  const tagS = spot(frame, c.reads, 0.3);
  // disk usage during the merge: before, peak, after
  const bars = [
    {t: 'before', v: 1.0, at: c.space + 20, col: C.blue},
    {t: 'during', v: 1.9, at: c.space + 50, col: C.bad},
    {t: 'after', v: 0.9, at: c.space + 80, col: C.good},
  ];
  return (
    <S401 n={14} kicker="Compaction strategies · 1 of 2" title="Size-tiered compaction">
      <div style={{position: 'absolute', left: 120, top: 268, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, opacity: prog(frame, c.when, 16)}}>
        when, and which files, to merge?
      </div>
      {/* tier labels */}
      {['tier 1 · small', 'tier 2', 'tier 3 · big'].map((t, i) => (
        <div key={t} style={{position: 'absolute', left: 120, top: 330 + i * 160, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, opacity: prog(frame, c.st, 16)}}>
          {t}
        </div>
      ))}
      {/* tier 1: four 256 MB files that merge into one */}
      {[0, 1, 2, 3].map((i) => {
        const x0 = 120 + i * 245;
        const x = x0 + (400 - x0) * mergeP;
        const y = 370 + 160 * mergeP;
        return <FileBox key={i} x={x} y={y} w={225} h={90} t="256 MB" col={C.blue} p={prog(frame, c.st + 20 + i * 30, 14) * (1 - prog(frame, c.ex + 80, 14))} s={spot(frame, c.ex, 0.1)} bob={drift(frame, i, 2)} />;
      })}
      {[0, 1, 2].map((i) =>
        frame >= c.ex + 100 + i * 120 ? (
          <FileBox key={`new${i}`} x={120 + i * 245} y={370} w={225} h={90} t="new" col={C.blue} p={prog(frame, c.ex + 120 + i * 120, 14)} s={spot(frame, c.ex + 120 + i * 120, 0)} bob={drift(frame, 6 + i, 2)} />
        ) : null,
      )}
      <FileBox x={120} y={530} w={640} h={100} t="≈ 900 MB" sub="4 × 256, minus junk" col={C.good} p={t2} s={spot(frame, c.ex + 80, 0.1)} tag={tagOn} bob={drift(frame, 4, 2)} />
      <FileBox x={120} y={690} w={1000} h={110} t="3.5 GB" sub="older, biggest" col={C.ink} p={prog(frame, c.st + 10, 16)} tag={tagOn} bob={drift(frame, 5, 2)} />
      {tagOn && <div style={{position: 'absolute', left: 340, top: 360, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#fff', backgroundColor: C.amber, borderRadius: 10, padding: '2px 12px', transform: `scale(${1 + 0.2 * tagS})`}}>1042</div>}
      {/* disk space during a merge */}
      <Panel x={1200} y={320} w={600} h={480} label="Disk during merge" color={C.bad} p={frame < c.space ? 0.35 : prog(frame, c.space, 16)} dashed={frame < c.space} s={spot(frame, c.space, 0.1)}>
        <div style={{position: 'relative', flex: 1, display: 'flex', alignItems: 'flex-end', gap: 40, paddingLeft: 20}}>
          {bars.map((b) => {
            const p = prog(frame, b.at, 24);
            return (
              <div key={b.t} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8}}>
                <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: b.col, opacity: p}}>{b.v.toFixed(1)} GB</div>
                <div style={{width: 130, height: 160 * b.v * p, backgroundColor: b.col, borderRadius: 10}} />
                <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>{b.t}</div>
              </div>
            );
          })}
        </div>
      </Panel>
      {/* bottom facts */}
      <Fact x={120} y={840} w={540} h={130} at={c.writes} next={c.space} color={C.good} title="✓ Write-heavy" line="data rewritten less often" size={40} seed={1} />
      <Fact x={690} y={840} w={540} h={130} at={c.space} next={c.reads} color={C.bad} title="✗ Temp disk space" line="old + new files at once" size={40} seed={2} />
      <Fact x={1260} y={840} w={540} h={130} at={c.reads} next={c.who} color={C.bad} title="✗ Reads: more files" line="1 key, many tiers" size={40} seed={3} />
      <div style={{position: 'absolute', left: 1200, top: 262, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.blue, opacity: prog(frame, c.who, 16), transform: `scale(${1 + 0.05 * spot(frame, c.who, 0)})`, transformOrigin: 'left'}}>
        option in Cassandra · ScyllaDB
      </div>
    </S401>
  );
};
