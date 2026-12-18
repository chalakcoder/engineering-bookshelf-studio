import React from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {BODY, C, HEAD, MONO, Reveal, drift, prog, sceneTiming, spot} from '../common';

const DARK = '#1C2130';
const BLUE = '#8FA8FF';
const AMBER = '#FFB938';
const GREEN = '#5FD39A';
const RED = '#FF8A80';

const QUERIES = [
  {q: 'Show my orders', idx: 'Secondary index', col: BLUE},
  {q: 'Shops near me', idx: 'R-tree / geo index', col: GREEN},
  {q: '“samsng phone”', idx: 'Inverted + fuzzy', col: AMBER},
  {q: 'something to keep tea warm', idx: 'Vector index', col: '#D6A3FF'},
];

export const S01Hook: React.FC = () => {
  const t = sceneTiming(1, 403);
  const c = t.cues;
  const frame = useCurrentFrame();
  const story = 1 - prog(frame, c.ch - 10, 20);
  const title = prog(frame, c.ch, 24);
  const qAt = [c.q, c.q + 55, c.q + 115, c.q + 185];
  const fail = prog(frame, c.fail, 16);
  const line = (at: number, txt: React.ReactNode) => {
    const p = prog(frame, at, 18);
    return <div style={{opacity: p, transform: `translateY(${(1 - p) * 24}px)`, marginTop: 22}}>{txt}</div>;
  };
  return (
    <AbsoluteFill style={{backgroundColor: C.ink, color: '#fff', fontFamily: BODY}}>
      <Audio src={staticFile(t.audio)} />
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,0.08) 1.6px, transparent 1.6px)', backgroundSize: '44px 44px'}} />
      <div style={{position: 'absolute', left: 140, top: 110, width: 1000}}>
        <Reveal at={0}>
          <div style={{fontFamily: MONO, fontSize: 38, color: BLUE, letterSpacing: 4, fontWeight: 600}}>DDIA · CHAPTER 4 · PART 3 OF 4</div>
        </Reveal>
      </div>
      {/* story first */}
      <div style={{position: 'absolute', left: 140, top: 230, width: 860, fontFamily: HEAD, fontWeight: 700, fontSize: 72, lineHeight: 1.08, opacity: story}}>
        {line(4, 'Diwali sale night.')}
        {line(60, <span style={{color: AMBER}}>Four questions hit your shop app in one second.</span>)}
        {line(c.fail, <span style={{fontSize: 54, color: RED}}>The only index is on order_id.</span>)}
        {line(c.fail + 90, <span style={{fontSize: 54, color: '#D9DCE6'}}>It can answer none of them.</span>)}
      </div>
      {/* title once the chapter is named */}
      <div style={{position: 'absolute', left: 140, top: 230, width: 960, opacity: title, transform: `translateY(${(1 - title) * 30}px)`}}>
        <div style={{fontFamily: MONO, fontSize: 40, color: AMBER, fontWeight: 600, letterSpacing: 2}}>STORAGE &amp; RETRIEVAL · DEEP DIVE</div>
        <div style={{fontFamily: HEAD, fontSize: 112, fontWeight: 700, lineHeight: 1.0, letterSpacing: -3, marginTop: 18}}>
          Secondary,
          <br />
          <span style={{color: AMBER}}>Full-text</span> &amp;
          <br />
          <span style={{color: BLUE}}>Vector</span> Indexes
        </div>
      </div>
      <div style={{position: 'absolute', left: 140, top: 690, width: 960, display: 'flex', flexWrap: 'wrap', gap: 22}}>
        {[
          {at: c.promise + 40, t: 'One question', col: BLUE},
          {at: c.promise + 80, t: 'One index', col: GREEN},
          {at: c.promise + 120, t: 'How it works inside', col: AMBER},
        ].map((f, i) => {
          const p = prog(frame, f.at, 16);
          const s = spot(frame, f.at, 0.2);
          return (
            <div key={f.t} style={{opacity: p, transform: `translateY(${(1 - p) * 40 + drift(frame, i, 3)}px) scale(${1 + 0.05 * s})`, border: `4px solid ${f.col}`, borderRadius: 20, padding: '16px 28px', boxShadow: `0 0 0 ${10 * s}px ${f.col}33`}}>
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 46, color: f.col}}>{f.t}</div>
            </div>
          );
        })}
      </div>

      {/* right: the four questions */}
      <div style={{position: 'absolute', left: 1110, top: 150, width: 690, fontFamily: MONO, fontSize: 30, color: '#9AA0B4', fontWeight: 600, opacity: prog(frame, 10, 18)}}>search box · 1 second · 4 queries</div>
      {QUERIES.map((q, i) => {
        const at = qAt[i];
        const p = prog(frame, at, 18);
        const s = spot(frame, at, 0.15);
        const fixed = prog(frame, c.promise + 30 + i * 45, 16);
        const y = 210 + i * 190;
        return (
          <div
            key={q.q}
            style={{
              position: 'absolute',
              left: 1110,
              top: y,
              width: 690,
              height: 166,
              boxSizing: 'border-box',
              borderRadius: 22,
              backgroundColor: DARK,
              border: `4px solid ${fixed > 0.5 ? q.col : fail > 0.5 ? RED : '#39405A'}`,
              boxShadow: s > 0.02 ? `0 0 0 ${10 * s}px ${q.col}33` : undefined,
              padding: '18px 26px',
              opacity: p,
              transform: `translateX(${(1 - p) * 60}px) translateY(${drift(frame, i, 3)}px) scale(${1 + 0.04 * s})`,
            }}
          >
            <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: '#fff', whiteSpace: 'nowrap'}}>{q.q}</div>
            <div style={{position: 'relative', height: 52, marginTop: 12}}>
              <div style={{position: 'absolute', left: 0, top: 0, fontFamily: MONO, fontWeight: 600, fontSize: 32, color: RED, opacity: fail * (1 - fixed)}}>✗ order_id index can't help</div>
              <div style={{position: 'absolute', left: 0, top: 0, fontFamily: MONO, fontWeight: 600, fontSize: 32, color: q.col, opacity: fixed}}>✓ {q.idx}</div>
            </div>
          </div>
        );
      })}
      <Reveal at={c.promise + 200} style={{position: 'absolute', right: 140, bottom: 40, fontFamily: MONO, fontSize: 30, color: '#9AA0B4', textAlign: 'right', lineHeight: 1.4}}>
        Visual summary · DDIA 2nd ed. · Kleppmann &amp; Riccomini, O'Reilly
      </Reveal>
    </AbsoluteFill>
  );
};
