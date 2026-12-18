import React from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {BODY, C, HEAD, MONO, Reveal, drift, prog, sceneTiming, spot} from '../common';
import {pulse} from './kit';

const BLUE = '#8FA8FF';
const AMBER = '#FFB938';
const GREEN = '#5FD39A';
const LINE = '#39405A';

const ROWS = [190, 330, 470, 610, 750];
const nodeX = (r: number, i: number) => {
  const n = 2 * r + 1;
  const span = 84 * (n - 1);
  return 1475 - span / 2 + i * 84;
};
const PATH = [0, 1, 2, 2, 3];

export const S01Hook: React.FC = () => {
  const t = sceneTiming(1, 402);
  const c = t.cues;
  const frame = useCurrentFrame();
  const story = 1 - prog(frame, c.ch - 10, 20);
  const title = prog(frame, c.ch, 24);
  const hop = (r: number) => c.four + 20 + r * 26;
  const hops = [1, 2, 3, 4].filter((r) => frame >= hop(r)).length;
  const line = (at: number, txt: React.ReactNode) => {
    const p = prog(frame, at, 18);
    return <div style={{opacity: p, transform: `translateY(${(1 - p) * 24}px)`, marginTop: 22}}>{txt}</div>;
  };
  const treeP = prog(frame, 4, 30);
  return (
    <AbsoluteFill style={{backgroundColor: C.ink, color: '#fff', fontFamily: BODY}}>
      <Audio src={staticFile(t.audio)} />
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,0.08) 1.6px, transparent 1.6px)', backgroundSize: '44px 44px'}} />
      <div style={{position: 'absolute', left: 140, top: 110, width: 1000}}>
        <Reveal at={0}>
          <div style={{fontFamily: MONO, fontSize: 38, color: BLUE, letterSpacing: 4, fontWeight: 600}}>DDIA · CHAPTER 4 · PART 2 OF 4</div>
        </Reveal>
      </div>
      {/* the story */}
      <div style={{position: 'absolute', left: 140, top: 230, width: 900, fontFamily: HEAD, fontWeight: 700, fontSize: 72, lineHeight: 1.08, opacity: story}}>
        {line(6, '256 TB of orders.')}
        {line(70, <span style={{color: '#D9DCE6'}}>Find just one: order #251.</span>)}
        {line(c.four, <span style={{fontSize: 60, color: BLUE}}>How many steps? Thousands?</span>)}
        {line(c.four + 120, <span style={{fontSize: 110, color: AMBER}}>Just 4.</span>)}
        {line(c.btree, <span style={{fontSize: 52, color: GREEN}}>The B-tree · since 1970</span>)}
      </div>
      {/* title */}
      <div style={{position: 'absolute', left: 140, top: 230, width: 960, opacity: title, transform: `translateY(${(1 - title) * 30}px)`}}>
        <div style={{fontFamily: MONO, fontSize: 40, color: AMBER, fontWeight: 600, letterSpacing: 2}}>STORAGE &amp; RETRIEVAL · DEEP DIVE</div>
        <div style={{fontFamily: HEAD, fontSize: 124, fontWeight: 700, lineHeight: 1.0, letterSpacing: -3, marginTop: 18}}>
          B-trees <span style={{color: AMBER}}>vs</span>
          <br />
          LSM-trees
        </div>
        <div style={{opacity: prog(frame, c.rival, 18), transform: `translateY(${(1 - prog(frame, c.rival, 18)) * 20}px)`, marginTop: 26, fontFamily: MONO, fontWeight: 600, fontSize: 36, color: '#C8CCD8'}}>
          Part 1: LSM appends. Today: update in place.
        </div>
      </div>
      <div style={{position: 'absolute', left: 140, top: 700, width: 960, display: 'flex', flexWrap: 'wrap', gap: 22}}>
        {[
          {at: c.promise + 40, t: 'Pages & splits', col: BLUE},
          {at: c.promise + 80, t: 'Crash safety', col: GREEN},
          {at: c.promise + 130, t: 'Head to head', col: AMBER},
        ].map((f) => {
          const p = prog(frame, f.at, 16);
          const s = spot(frame, f.at, 0.2);
          return (
            <div key={f.t} style={{opacity: p, transform: `translateY(${(1 - p) * 40 + drift(frame, f.at, 3)}px) scale(${1 + 0.05 * s})`, border: `4px solid ${f.col}`, borderRadius: 20, padding: '16px 28px', boxShadow: `0 0 0 ${10 * s}px ${f.col}33`}}>
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 46, color: f.col}}>{f.t}</div>
            </div>
          );
        })}
      </div>

      {/* right: a wide, shallow tree with the lookup path */}
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position: 'absolute', left: 0, top: drift(frame, 1, 4), opacity: treeP}}>
        {ROWS.slice(0, -1).map((y, r) =>
          Array.from({length: 2 * r + 1}).map((_, i) =>
            [0, 1, 2].map((k) => {
              const onPath = PATH[r] === i && PATH[r + 1] === i + k;
              const lit = onPath && frame >= hop(r + 1);
              return (
                <line
                  key={`${r}-${i}-${k}`}
                  x1={nodeX(r, i)}
                  y1={y + 18}
                  x2={nodeX(r + 1, i + k)}
                  y2={ROWS[r + 1] - 18}
                  stroke={lit ? AMBER : LINE}
                  strokeWidth={lit ? 7 : 3}
                  strokeLinecap="round"
                />
              );
            }),
          ),
        )}
        {ROWS.map((y, r) =>
          Array.from({length: 2 * r + 1}).map((_, i) => {
            const on = PATH[r] === i && (r === 0 ? frame >= c.four : frame >= hop(r));
            return <rect key={`n${r}-${i}`} x={nodeX(r, i) - 31} y={y - 20} width={62} height={40} rx={10} fill={on ? AMBER : '#2A3146'} stroke={on ? AMBER : '#4A5272'} strokeWidth={3} />;
          }),
        )}
      </svg>
      <div style={{position: 'absolute', left: 1120, top: 820 + drift(frame, 1, 4), width: 720, display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: treeP}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 34, color: '#C8CCD8'}}>root → leaf</div>
        <div
          style={{
            fontFamily: HEAD,
            fontWeight: 700,
            fontSize: 64,
            color: hops === 4 ? AMBER : '#fff',
            transform: `scale(${1 + 0.1 * spot(frame, hop(4), 0)})`,
          }}
        >
          {hops} {hops === 1 ? 'hop' : 'hops'}
        </div>
        <div
          style={{
            fontFamily: MONO,
            fontWeight: 600,
            fontSize: 32,
            padding: '6px 16px',
            borderRadius: 12,
            backgroundColor: hops === 4 ? AMBER : 'transparent',
            color: C.ink,
            opacity: hops === 4 ? 1 : 0,
            boxShadow: `0 0 0 ${8 * pulse(frame, hop(4), 45)}px ${AMBER}44`,
          }}
        >
          #251
        </div>
      </div>
      {/* who uses it */}
      <div style={{position: 'absolute', left: 1120, top: 920, width: 720, display: 'flex', gap: 14, flexWrap: 'wrap'}}>
        {['PostgreSQL', 'MySQL', 'Oracle'].map((n, i) => {
          const p = prog(frame, c.btree + 60 + i * 18, 16);
          return (
            <div key={n} style={{opacity: p, transform: `translateY(${(1 - p) * 20}px)`, fontFamily: MONO, fontWeight: 600, fontSize: 32, color: GREEN, border: `3px solid ${GREEN}`, borderRadius: 14, padding: '6px 18px'}}>
              {n}
            </div>
          );
        })}
      </div>
      <Reveal at={c.promise + 180} style={{position: 'absolute', left: 140, bottom: 52, fontFamily: MONO, fontSize: 30, color: '#9AA0B4', lineHeight: 1.4}}>
        Visual summary · DDIA 2nd ed. · Kleppmann &amp; Riccomini, O'Reilly
      </Reveal>
    </AbsoluteFill>
  );
};
