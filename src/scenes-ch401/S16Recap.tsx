import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, LoopPacket, MONO, S401, cues, drift, prog, spot} from './kit';

export const S16Recap: React.FC = () => {
  const c = cues(16);
  const frame = useCurrentFrame();
  const rows = [
    {t: 'Append-only log: cheap writes, O(n) reads', col: C.blue, at: c.r1},
    {t: 'Hash index; compaction + tombstones', col: C.good, at: c.r2},
    {t: 'SSTables: sorted, sparse index, ranges', col: C.amber, at: c.r3},
    {t: 'LSM: memtable + WAL → flush → merge; Bloom', col: C.bad, at: c.r4},
    {t: 'Size-tiered for writes, leveled for reads', col: C.ink, at: c.r5},
  ];
  const nx = prog(frame, c.next, 22);
  const lsm = [
    {t: 'Memtable', col: C.good},
    {t: 'SSTable 3', col: C.blue},
    {t: 'SSTable 2', col: C.blue},
    {t: 'SSTable 1', col: C.blue},
  ];
  // B-tree teaser: root -> 3 children
  const kids = [0, 1, 2];
  const pathK = Math.floor(((frame - c.next) % 120) / 40);
  return (
    <S401 n={16} kicker="Recap · Part 1" title="Logs to LSM-trees, in one look">
      <div style={{position: 'absolute', left: 120, top: 290, width: 1040, display: 'flex', flexDirection: 'column', gap: 16}}>
        {rows.map((r, i) => {
          const p = prog(frame, r.at, 18);
          const s = spot(frame, r.at, 0.1);
          const next = rows[i + 1]?.at ?? c.next;
          const dim = prog(frame, next, 20) * 0.25;
          return (
            <div
              key={r.t}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 20,
                height: 104,
                boxSizing: 'border-box',
                padding: '0 22px',
                borderRadius: 20,
                backgroundColor: C.card,
                border: `4px ${p > 0 ? 'solid' : 'dashed'} ${s > 0.05 ? r.col : C.line}`,
                opacity: 0.3 + 0.7 * p * (1 - dim),
                transform: `translateX(${(1 - p) * -40 + drift(frame, i, 2)}px) scale(${1 + 0.03 * s})`,
                boxShadow: s > 0.02 ? `0 0 0 ${7 * s}px ${r.col}44` : undefined,
              }}
            >
              <div style={{width: 60, height: 60, flexShrink: 0, borderRadius: 30, backgroundColor: r.col, color: '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 32, textAlign: 'center', lineHeight: '60px', opacity: p}}>{i + 1}</div>
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, lineHeight: 1.1, opacity: p}}>{r.t}</div>
            </div>
          );
        })}
      </div>
      {/* running picture: the LSM stack */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: prog(frame, 10, 20) * (1 - nx)}}>
        {lsm.map((l, i) => (
          <div
            key={l.t}
            style={{
              position: 'absolute',
              left: 1240,
              top: 300 + i * 150,
              width: 560,
              height: 110,
              boxSizing: 'border-box',
              borderRadius: 20,
              backgroundColor: C.card,
              border: `4px solid ${C.line}`,
              borderLeft: `14px solid ${l.col}`,
              display: 'flex',
              alignItems: 'center',
              paddingLeft: 26,
              fontFamily: HEAD,
              fontWeight: 700,
              fontSize: 46,
              transform: `translateY(${drift(frame, i + 5, 3)}px)`,
            }}
          >
            {l.t}
          </div>
        ))}
        <LoopPacket x1={1520} y1={410} x2={1520} y2={450} from={0} period={70} color={C.good} label="flush" />
        <LoopPacket x1={1700} y1={710} x2={1700} y2={750} from={30} period={90} color={C.amber} label="merge" />
      </div>
      {/* next part */}
      <div style={{position: 'absolute', left: 1220, top: 290, width: 580, height: 580, boxSizing: 'border-box', padding: '26px 30px', borderRadius: 28, backgroundColor: C.ink, color: '#fff', opacity: nx, transform: `translateY(${(1 - nx) * 40}px) scale(${1 + 0.03 * spot(frame, c.next, 0)})`}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: '#8FA8FF', letterSpacing: 2}}>UP NEXT · PART 2</div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 50, lineHeight: 1.08, marginTop: 12}}>B{'\u2011'}trees vs LSM{'\u2011'}trees</div>
        <svg width={520} height={280} viewBox="0 0 520 280" style={{marginTop: 16}}>
          {kids.map((k) => (
            <line key={k} x1={260} y1={80} x2={90 + k * 170} y2={200} stroke={frame >= c.next && pathK === k ? '#FFB938' : '#5F6577'} strokeWidth={6} />
          ))}
          <rect x={170} y={20} width={180} height={64} rx={12} fill="#262C3E" stroke="#FFB938" strokeWidth={4} />
          <text x={260} y={63} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill="#fff">
            root
          </text>
          {kids.map((k) => (
            <g key={k}>
              <rect x={20 + k * 170} y={200} width={140} height={64} rx={12} fill={frame >= c.next && pathK === k ? '#FFB938' : '#262C3E'} stroke="#8FA8FF" strokeWidth={4} />
              <text x={90 + k * 170} y={243} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill="#fff">
                page
              </text>
            </g>
          ))}
        </svg>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#D9DCE6', whiteSpace: 'nowrap'}}>pages, updated in place</div>
      </div>
      <div style={{position: 'absolute', left: 120, top: 890, fontFamily: HEAD, fontWeight: 700, fontSize: 50, color: C.blue, opacity: prog(frame, c.thanks, 18), transform: `translateY(${(1 - prog(frame, c.thanks, 18)) * 20}px)`}}>
        Thanks for watching
      </div>
    </S401>
  );
};
