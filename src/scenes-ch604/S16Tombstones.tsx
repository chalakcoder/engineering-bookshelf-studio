import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Item, S604, cues, lit, pulse} from './kit';

const card = (extra: React.CSSProperties): React.CSSProperties => ({
  position: 'absolute',
  boxSizing: 'border-box',
  borderRadius: 24,
  backgroundColor: C.card,
  border: `4px solid ${C.line}`,
  padding: '14px 22px',
  ...extra,
});

export const S16Tombstones: React.FC = () => {
  const c = cues(16);
  const frame = useCurrentFrame();
  const u = (k: number) => prog(frame, 120 + k * 25, 14);
  const zombie = frame >= c.keep + 220;
  const days = Math.min(14, Math.floor(prog(frame, c.keep + 30, 180) * 14));
  return (
    <S604 n={16} kicker="Detecting concurrency · merging" title="Merging siblings, and tombstones">
      {/* row 1: union */}
      <div style={card({left: 120, top: 290, width: 400, height: 150, opacity: prog(frame, 10, 18), transform: `translateY(${drift(frame, 0, 2)}px)`})}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.blue}}>sibling @3</div>
        <div style={{display: 'flex', gap: 10, marginTop: 10}}>
          <Item t="milk" />
          <Item t="flour" />
        </div>
      </div>
      <div style={{position: 'absolute', left: 535, top: 320, fontFamily: HEAD, fontWeight: 700, fontSize: 64, color: C.muted, opacity: prog(frame, 30, 14)}}>+</div>
      <div style={card({left: 590, top: 290, width: 540, height: 150, opacity: prog(frame, 30, 18), transform: `translateY(${drift(frame, 1, 2)}px)`})}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.blue}}>sibling @4</div>
        <div style={{display: 'flex', gap: 10, marginTop: 10}}>
          <Item t="eggs" />
          <Item t="milk" />
          <Item t="paneer" />
        </div>
      </div>
      <div style={{position: 'absolute', left: 1145, top: 320, fontFamily: HEAD, fontWeight: 700, fontSize: 64, color: C.good, opacity: prog(frame, 100, 14)}}>=</div>
      <div style={card({left: 1200, top: 290, width: 600, height: 150, border: `4px solid ${C.good}`, opacity: prog(frame, 100, 18), boxShadow: `0 0 0 ${8 * spot(frame, 110, 0.1)}px ${C.good}44`})}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.good}}>union</div>
        <div style={{display: 'flex', gap: 8, marginTop: 10}}>
          {['milk', 'flour', 'eggs', 'paneer'].map((t, k) => (
            <Item key={t} t={t} p={u(k)} size={30} />
          ))}
        </div>
      </div>
      {/* row 2: callback, then tombstone */}
      <div style={card({left: 120, top: 480, width: 760, height: 190, border: `4px solid ${C.bad}`, backgroundColor: C.badSoft, ...lit(frame, c.remove, c.tomb, C.bad).style})}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.bad}}>PART 3 CALLBACK</div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, lineHeight: 1.12, marginTop: 6, maxWidth: 540}}>Asha removes eggs… union brings it back</div>
        <div style={{position: 'absolute', right: 24, bottom: 20, opacity: 0.4 + 0.6 * pulse(frame, c.remove + 60, 40)}}>
          <Item t="eggs?" ghost />
        </div>
      </div>
      <div style={{position: 'absolute', left: 920, top: 480, width: 880, height: 190, boxSizing: 'border-box', borderRadius: 24, backgroundColor: C.ink, color: '#fff', padding: '16px 26px', display: 'flex', alignItems: 'center', gap: 30, ...lit(frame, c.tomb, c.keep, C.ink).style}}>
        <svg width={120} height={150} viewBox="0 0 120 150">
          <path d="M10 150 L10 60 Q10 10 60 10 Q110 10 110 60 L110 150 Z" fill="#39405A" stroke="#C8CCD8" strokeWidth={5} />
          <text x={60} y={78} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill="#fff">
            RIP
          </text>
        </svg>
        <div>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#FFB938'}}>TOMBSTONE</div>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 52, lineHeight: 1.05, marginTop: 6}}>eggs · deleted @v5</div>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#C8CCD8', marginTop: 8}}>a marker, not an erase</div>
        </div>
      </div>
      {/* row 3: merge with tombstone */}
      <div style={card({left: 120, top: 700, width: 1680, height: 120, display: 'flex', alignItems: 'center', gap: 16, border: `4px solid ${spot(frame, c.merge2, 0) > 0.05 ? C.good : C.line}`, ...lit(frame, c.merge2, c.keep, C.good).style})}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.muted, marginRight: 8}}>merge + tombstone →</div>
        {['milk', 'flour', 'paneer'].map((t) => (
          <Item key={t} t={t} color={C.good} />
        ))}
        <Item t="eggs" strike p={prog(frame, c.merge2 + 40, 14)} s={spot(frame, c.merge2 + 40, 0)} />
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 38, color: C.good, marginLeft: 12, opacity: prog(frame, c.merge2 + 70, 14)}}>stays deleted ✓</div>
      </div>
      {/* row 4: how long to keep it */}
      <div style={card({left: 120, top: 850, width: 1220, height: 140, ...lit(frame, c.keep, undefined, zombie ? C.bad : C.amber).style})}>
        <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontWeight: 600, fontSize: 30}}>
          <span style={{color: C.amber}}>tombstone kept 10 days (Cassandra default)</span>
          <span style={{color: zombie ? C.bad : C.muted}}>R3 offline: {days} d</span>
        </div>
        <div style={{position: 'relative', height: 44, marginTop: 14}}>
          <div style={{position: 'absolute', left: 0, top: 6, width: '100%', height: 32, borderRadius: 16, backgroundColor: '#F1EFEA'}} />
          <div style={{position: 'absolute', left: 0, top: 6, width: `${(10 / 14) * 100}%`, height: 32, borderRadius: 16, backgroundColor: C.amberSoft, border: `3px solid ${C.amber}`, boxSizing: 'border-box'}} />
          <div style={{position: 'absolute', left: 0, top: 14, width: `${(days / 14) * 100}%`, height: 16, borderRadius: 8, backgroundColor: zombie ? C.bad : C.blue}} />
        </div>
      </div>
      <div style={{position: 'absolute', left: 1380, top: 850, width: 420, height: 140, boxSizing: 'border-box', borderRadius: 24, padding: '14px 22px', backgroundColor: zombie && frame < c.crdt ? C.bad : C.blue, color: '#fff', opacity: prog(frame, c.keep + 220, 16), transform: `scale(${1 + 0.05 * spot(frame, frame < c.crdt ? c.keep + 220 : c.crdt, 0)})`}}>
        {frame < c.crdt ? (
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, lineHeight: 1.1}}>
            Tombstone gone → zombie eggs!
          </div>
        ) : (
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, lineHeight: 1.1}}>
            Riak CRDTs do this for you
          </div>
        )}
      </div>
    </S604>
  );
};
