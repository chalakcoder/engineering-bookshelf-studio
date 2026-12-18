import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {KPage, Layer, LoopPacket, S402, Wire, cues} from './kit';

export const S17Recap: React.FC = () => {
  const c = cues(17);
  const frame = useCurrentFrame();
  const rows = [
    {t: 'Fixed pages, balanced: a few hops to any key', col: C.blue, at: c.r1},
    {t: 'Full page? Split, and grow at the top', col: C.amber, at: c.r2},
    {t: 'WAL or copy-on-write · latches', col: C.good, at: c.r3},
    {t: 'LSM: writes, space, SSDs · B-tree: reads, predictability', col: C.ink, at: c.r4},
    {t: 'Write amp & compaction: benchmark long', col: C.bad, at: c.r5},
  ];
  const nx = prog(frame, c.next, 22);
  const words = [
    {w: 'biryani', ids: '#12 #251 #334'},
    {w: 'pizza', ids: '#7 #251'},
    {w: 'dosa', ids: '#40 #88'},
  ];
  return (
    <S402 n={17} kicker="Recap · Part 2" title="B-trees vs LSM-trees, in one look">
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
                minHeight: 104,
                boxSizing: 'border-box',
                padding: '12px 22px',
                borderRadius: 20,
                backgroundColor: C.card,
                border: `4px solid ${s > 0.05 ? r.col : C.line}`,
                opacity: p * (1 - dim),
                transform: `translateX(${(1 - p) * -40 + drift(frame, i, 2)}px) scale(${1 + 0.03 * s})`,
                boxShadow: s > 0.02 ? `0 0 0 ${7 * s}px ${r.col}44` : undefined,
              }}
            >
              <div style={{width: 56, height: 56, flexShrink: 0, borderRadius: 28, backgroundColor: r.col, color: '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 32, textAlign: 'center', lineHeight: '56px'}}>{i + 1}</div>
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, lineHeight: 1.1}}>{r.t}</div>
            </div>
          );
        })}
      </div>
      {/* the running picture until the teaser */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: prog(frame, 10, 20) * (1 - nx)}}>
        <Layer>
          <Wire x1={1490} y1={386} x2={1330} y2={500} p={1} color={C.blue} dots={0} width={4} />
          <Wire x1={1530} y1={386} x2={1650} y2={500} p={1} color={C.blue} dots={0} width={4} />
        </Layer>
        <KPage x={1360} y={300} keys={['200', '300']} cellW={100} label="root" bob={drift(frame, 1, 2)} />
        <KPage x={1220} y={500} keys={['230', '251']} cellW={100} hl={1} bob={drift(frame, 2, 2)} />
        <KPage x={1540} y={500} keys={['334', '337']} cellW={100} color={C.amber} bob={drift(frame, 3, 2)} />
        <div style={{position: 'absolute', left: 1220, top: 680, display: 'flex', gap: 10}}>
          {['seg 3', 'seg 2', 'seg 1'].map((s, i) => (
            <div key={s} style={{width: 160 - i * 0, height: 60, borderRadius: 12, backgroundColor: C.amber, color: '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 30, lineHeight: '60px', textAlign: 'center', transform: `translateY(${drift(frame, i + 4, 3)}px)`}}>
              {s}
            </div>
          ))}
        </div>
        <div style={{position: 'absolute', left: 1220, top: 770, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>B-tree above · LSM below</div>
        <LoopPacket x1={1500} y1={330} x2={1330} y2={520} from={0} period={100} color={C.blue} label="251" />
      </div>
      {/* next part */}
      <div style={{position: 'absolute', left: 1200, top: 290, width: 600, height: 600, boxSizing: 'border-box', padding: '26px 30px', borderRadius: 28, backgroundColor: C.ink, color: '#fff', opacity: nx, transform: `translateY(${(1 - nx) * 40}px) scale(${1 + 0.03 * spot(frame, c.next, 0)})`}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: '#8FA8FF', letterSpacing: 2}}>UP NEXT · PART 3</div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 52, lineHeight: 1.08, marginTop: 12}}>Secondary, full-text &amp; vector indexes</div>
        <div style={{display: 'flex', flexDirection: 'column', gap: 14, marginTop: 30}}>
          {words.map((w, i) => {
            const p = prog(frame, c.next + 60 + i * 30, 16);
            return (
              <div key={w.w} style={{display: 'flex', alignItems: 'center', gap: 16, opacity: p, transform: `translateX(${(1 - p) * 30 + drift(frame, i, 2)}px)`}}>
                <div style={{width: 160, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#FFB938'}}>{w.w}</div>
                <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#5FD39A'}}>→ {w.ids}</div>
              </div>
            );
          })}
        </div>
      </div>
      <div style={{position: 'absolute', left: 120, top: 905, fontFamily: HEAD, fontWeight: 700, fontSize: 50, color: C.blue, opacity: prog(frame, c.thanks, 18), transform: `translateY(${(1 - prog(frame, c.thanks, 18)) * 20}px)`}}>
        Thanks for watching
      </div>
    </S402>
  );
};
