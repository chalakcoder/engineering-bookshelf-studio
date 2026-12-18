import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Chip, Ghost, Panel, S402, cues, pulse} from './kit';

// one B-tree page: slots that are live / dead / free
type Sl = 'live' | 'dead' | 'free';
const PAGES: Sl[][] = [
  ['live', 'live', 'free', 'free', 'free', 'free'],
  ['live', 'dead', 'live', 'dead', 'free', 'free'],
  ['live', 'live', 'live', 'live', 'live', 'dead'],
  ['dead', 'live', 'free', 'dead', 'free', 'free'],
];

export const S14Space: React.FC = () => {
  const c = cues(14);
  const frame = useCurrentFrame();
  const fragP = prog(frame, c.frag, 18);
  const vac = frame >= c.vacuum + 60;
  const sweepX = frame >= c.vacuum ? ((frame - c.vacuum) % 120) / 120 : -1;
  const compP = prog(frame, c.compact, 18);
  const merged = prog(frame, c.compact + 80, 40);
  const ghostP = prog(frame, c.ghost, 18);
  // the tombstone sinks one level every 90 frames after gdpr
  const lvl = frame >= c.gdpr + 30 ? Math.min(2, Math.floor((frame - c.gdpr - 30) / 90)) : 0;
  const purged = frame >= c.gdpr + 30 + 2 * 90 + 40;
  return (
    <S402 n={14} kicker="Showdown · round 4" title="Disk space and fragmentation">
      <Panel x={120} y={290} w={820} h={340} title="B-tree: gaps" color={C.bad} p={prog(frame, 6, 18)} s={spot(frame, c.frag, 0.1)} dim={prog(frame, c.compact, 20) * 0.35}>
        <div style={{display: 'flex', gap: 22, marginTop: 18}}>
          {PAGES.map((pg, i) => (
            <div key={i} style={{display: 'flex', flexDirection: 'column-reverse', gap: 4, padding: 6, width: 150, height: 180, boxSizing: 'border-box', borderRadius: 12, border: `4px solid ${C.line}`, backgroundColor: '#fff', opacity: prog(frame, c.frag + i * 14, 14)}}>
              {pg.map((s, k) => {
                const st = vac && s === 'dead' ? 'free' : s;
                return <div key={k} style={{flex: 1, borderRadius: 6, backgroundColor: st === 'live' ? C.blue : st === 'dead' ? C.line : 'transparent', backgroundImage: st === 'dead' ? 'repeating-linear-gradient(45deg, transparent 0 7px, rgba(210,63,54,0.45) 7px 10px)' : undefined, border: st === 'free' ? `2px dashed ${C.line}` : undefined}} />;
              })}
            </div>
          ))}
        </div>
        <div style={{position: 'absolute', left: 26, top: 272, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.bad, opacity: fragP}}>gaps after splits &amp; deletes</div>
      </Panel>
      {sweepX >= 0 && (
        <div style={{position: 'absolute', left: 150 + sweepX * 700, top: 380, width: 14, height: 180, borderRadius: 7, backgroundColor: C.good, opacity: Math.sin(sweepX * Math.PI)}} />
      )}
      <div style={{position: 'absolute', left: 660, top: 304, opacity: prog(frame, c.vacuum, 16), transform: `scale(${1 + 0.06 * spot(frame, c.vacuum, 0)})`}}>
        <Chip color="#fff" bg={C.good} size={32}>VACUUM</Chip>
      </div>

      <Ghost x={980} y={290} w={820} h={340} p={prog(frame, 20, 20)} gone={prog(frame, c.compact, 10)} label="LSM?" />
      <Panel x={980} y={290} w={820} h={340} title="LSM: compaction packs tight" color={C.good} p={compP} s={spot(frame, c.compact, 0.1)} dim={prog(frame, c.ghost, 20) * 0.35}>
        <div style={{position: 'relative', height: 220, marginTop: 10}}>
          {[0, 1, 2].map((k) => (
            <div key={k} style={{position: 'absolute', left: 0, top: k * 60, display: 'flex', gap: 4, opacity: 1 - merged * 0.7}}>
              {Array.from({length: 6}).map((_, j) => (
                <div key={j} style={{width: 44, height: 44, borderRadius: 6, backgroundColor: (j + k) % 3 === 0 ? C.line : C.amber}} />
              ))}
            </div>
          ))}
          <div style={{position: 'absolute', left: 340, top: 40, opacity: merged, transform: `scale(${0.8 + 0.2 * merged})`}}>
            <div style={{display: 'flex', gap: 3}}>
              {Array.from({length: 8}).map((_, j) => (
                <div key={j} style={{width: 36, height: 60, borderRadius: 6, backgroundColor: C.good}} />
              ))}
            </div>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.good, marginTop: 12}}>dense, sorted, compressed</div>
          </div>
          <div style={{position: 'absolute', left: 290, top: 60, fontFamily: MONO, fontSize: 40, color: C.muted, opacity: merged}}>→</div>
        </div>
      </Panel>

      {/* the lingering delete */}
      <Ghost x={120} y={660} w={1680} h={310} p={prog(frame, 20, 20)} gone={prog(frame, c.ghost, 10)} label="but…" />
      <Panel x={120} y={660} w={1680} h={310} title="A delete is just a tombstone" color={C.ink} p={ghostP} s={spot(frame, c.ghost, 0.1)} />
      {['L0', 'L1', 'L2'].map((l, i) => (
        <div key={l} style={{position: 'absolute', left: 150, top: 740 + i * 72, width: 1100, height: 60, borderRadius: 12, backgroundColor: C.bg, border: `3px solid ${C.line}`, display: 'flex', alignItems: 'center', opacity: ghostP}}>
          <div style={{width: 80, textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>{l}</div>
        </div>
      ))}
      {/* tombstone */}
      <div
        style={{
          position: 'absolute',
          left: 260 + lvl * 40,
          top: 746 + lvl * 72,
          fontFamily: MONO,
          fontWeight: 600,
          fontSize: 30,
          color: '#fff',
          backgroundColor: C.ink,
          borderRadius: 10,
          padding: '2px 14px',
          opacity: prog(frame, c.ghost + 30, 14),
          transform: `scale(${1 + 0.06 * spot(frame, c.ghost + 30, 0)})`,
        }}
      >
        user 42 ✕ tombstone
      </div>
      {/* old value at the bottom */}
      <div
        style={{
          position: 'absolute',
          left: 720,
          top: 890,
          fontFamily: MONO,
          fontWeight: 600,
          fontSize: 30,
          color: '#fff',
          backgroundColor: C.bad,
          borderRadius: 10,
          padding: '2px 14px',
          opacity: prog(frame, c.gdpr, 16) * (purged ? 1 - prog(frame, c.gdpr + 250, 20) : 1),
          boxShadow: `0 0 0 ${7 * pulse(frame, c.gdpr, 50)}px ${C.bad}44`,
        }}
      >
        user 42: Asha · phone · address
      </div>
      <div style={{position: 'absolute', left: 1300, top: 750, width: 470, opacity: prog(frame, c.gdpr + 60, 18), transform: `translateY(${drift(frame, 3, 2)}px)`}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 46, color: C.bad, lineHeight: 1.1}}>"Delete my data"</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.ink, marginTop: 10}}>{purged ? 'gone only after merges ✓' : 'still on disk… (GDPR)'}</div>
      </div>
    </S402>
  );
};
