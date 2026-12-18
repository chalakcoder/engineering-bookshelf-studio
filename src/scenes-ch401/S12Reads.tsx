import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BODY, C, Check, Chip, Cross, Fact, HEAD, MONO, S401, cues, drift, prog, spot} from './kit';

const LAYERS = [
  {t: 'Memtable', sub: 'RAM · newest', col: C.good},
  {t: 'SSTable 3', sub: 'disk', col: C.blue},
  {t: 'SSTable 2', sub: 'disk', col: C.blue},
  {t: 'SSTable 1', sub: 'disk · oldest', col: C.blue},
];
const LY = (i: number) => 290 + i * 130;

export const S12Reads: React.FC = () => {
  const c = cues(12);
  const frame = useCurrentFrame();
  const missAt = (i: number) => c.miss + 30 + i * 30;
  const probeY = frame < c.hit ? LY(0) + 55 : frame < c.miss ? LY(0) + 55 : LY(Math.min(3, Math.max(0, Math.floor((frame - c.miss - 30) / 30)))) + 55;
  const showProbe = frame >= c.read + 30 && frame < c.bg + 20;
  const cmp = frame >= c.bg ? ((frame - c.bg) % 120) / 120 : 0;
  return (
    <S401 n={12} kicker="LSM-tree · reads" title="Reads across segments">
      {LAYERS.map((l, i) => {
        const p = prog(frame, 6 + i * 10, 16);
        const sweep = frame >= c.read && frame < c.hit ? spot(frame, c.read + 20 + i * 25, 0) : 0;
        const merging = i >= 2 && frame >= c.bg ? 0.5 + 0.5 * Math.sin(frame / 10) : 0;
        return (
          <div
            key={l.t}
            style={{
              position: 'absolute',
              left: 120,
              top: LY(i),
              width: 560,
              height: 110,
              boxSizing: 'border-box',
              borderRadius: 20,
              backgroundColor: C.card,
              border: `4px solid ${sweep > 0.05 || merging > 0.5 ? l.col : C.line}`,
              borderLeft: `14px solid ${l.col}`,
              padding: '0 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              opacity: p,
              transform: `translateY(${(1 - p) * 20}px) scale(${1 + 0.04 * sweep})`,
              boxShadow: merging > 0 ? `0 0 0 ${6 * merging}px ${C.amber}44` : undefined,
            }}
          >
            <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 46}}>{l.t}</div>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>{l.sub}</div>
          </div>
        );
      })}
      {/* order arrow */}
      <div style={{position: 'absolute', left: 60, top: 300, width: 6, height: 480, backgroundColor: C.ink, opacity: 0.3 * prog(frame, c.read + 10, 20), borderRadius: 3}} />
      <div style={{position: 'absolute', left: 46, top: 770, width: 0, height: 0, borderLeft: '17px solid transparent', borderRight: '17px solid transparent', borderTop: `26px solid ${C.ink}`, opacity: 0.3 * prog(frame, c.read + 10, 20)}} />
      {/* probe */}
      {showProbe && <div style={{position: 'absolute', left: 790, top: probeY - 16, width: 32, height: 32, borderRadius: 16, backgroundColor: frame < c.miss ? C.good : C.bad, boxShadow: '0 6px 16px rgba(20,24,33,0.25)'}} />}
      <Check x={730} y={LY(0) + 55} size={64} p={prog(frame, c.hit + 20, 12) * (1 - prog(frame, c.miss, 10))} />
      {LAYERS.map((_, i) => (
        <Cross key={i} x={730} y={LY(i) + 55} size={64} p={prog(frame, missAt(i), 10) * (1 - prog(frame, c.bg, 14))} />
      ))}
      {/* compaction in the background */}
      <div style={{position: 'absolute', left: 120, top: 830, width: 560, height: 130, boxSizing: 'border-box', borderRadius: 20, border: `4px ${frame >= c.bg ? 'solid' : 'dashed'} ${frame >= c.bg ? C.amber : C.muted}`, backgroundColor: frame >= c.bg ? C.amberSoft : 'transparent', opacity: frame >= c.bg ? prog(frame, c.bg, 16) : 0.35, padding: '14px 22px'}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, opacity: frame >= c.bg ? 1 : 0}}>⚙ compaction: 1 + 2 → 1</div>
        <div style={{marginTop: 12, height: 30, borderRadius: 15, backgroundColor: '#fff', overflow: 'hidden', opacity: frame >= c.bg ? 1 : 0}}>
          <div style={{width: `${cmp * 100}%`, height: '100%', backgroundColor: C.amber}} />
        </div>
      </div>
      {/* right column */}
      <Fact x={860} y={290} w={940} h={120} at={c.hit} next={c.miss} color={C.good} title="get 1042: hit in memtable" line="stop at the first match" size={42} seed={1} />
      <Fact x={860} y={430} w={940} h={120} at={c.miss} next={c.name} color={C.bad} title="get 1999: checks every file" line="missing keys are the slow case" size={42} seed={2} />
      <div
        style={{
          position: 'absolute',
          left: 860,
          top: 580,
          width: 940,
          height: 170,
          boxSizing: 'border-box',
          borderRadius: 24,
          padding: '20px 30px',
          backgroundColor: frame >= c.name ? C.ink : 'transparent',
          border: frame >= c.name ? `4px solid ${C.ink}` : `4px dashed ${C.muted}`,
          color: '#fff',
          opacity: frame >= c.name ? prog(frame, c.name, 18) : 0.35,
          transform: `scale(${1 + 0.03 * spot(frame, c.name, 0)}) translateY(${drift(frame, 4, 2)}px)`,
        }}
      >
        <div style={{opacity: frame >= c.name ? 1 : 0}}>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 64, color: '#FFB938', lineHeight: 1}}>LSM-tree</div>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, marginTop: 14, color: '#D9DCE6'}}>Log-Structured Merge-Tree</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 860, top: 780, width: 940, display: 'flex', flexWrap: 'wrap', gap: 14}}>
        {['LevelDB', 'RocksDB', 'Cassandra', 'ScyllaDB', 'HBase', 'Lucene'].map((t, i) => {
          const at = c.who + 10 + i * 22;
          return (
            <div key={t} style={{opacity: prog(frame, at, 14), transform: `translateY(${drift(frame, i, 2)}px) scale(${1 + 0.06 * spot(frame, at, 0)})`}}>
              <div style={{fontFamily: BODY, fontWeight: 700, fontSize: 36, padding: '10px 24px', borderRadius: 16, border: `4px solid ${i === 5 ? C.amber : C.blue}`, backgroundColor: C.card}}>{t}</div>
            </div>
          );
        })}
        <div style={{opacity: prog(frame, c.cloud, 14), transform: `scale(${1 + 0.05 * spot(frame, c.cloud, 0)})`}}>
          <Chip color="#fff" bg={C.good} size={34}>
            immutable → object storage
          </Chip>
        </div>
      </div>
    </S401>
  );
};
