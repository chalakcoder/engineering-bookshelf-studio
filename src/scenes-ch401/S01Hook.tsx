import React from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {BODY, C, HEAD, MONO, Reveal, drift, prog, sceneTiming, spot} from '../common';

const DARK = '#1C2130';
const BLUE = '#8FA8FF';
const AMBER = '#FFB938';
const GREEN = '#5FD39A';
const RED = '#FF8A80';

const LINES = ['1042,placed', '1017,placed', '1042,cooking', '1033,placed', '1042,picked', '1017,cooking', '1051,placed', '1033,cooking'];

export const S01Hook: React.FC = () => {
  const t = sceneTiming(1, 401);
  const c = t.cues;
  const frame = useCurrentFrame();
  const story = 1 - prog(frame, c.ch - 10, 20);
  const title = prog(frame, c.ch, 24);
  const line = (at: number, txt: React.ReactNode) => {
    const p = prog(frame, at, 18);
    return <div style={{opacity: p, transform: `translateY(${(1 - p) * 24}px)`, marginTop: 20}}>{txt}</div>;
  };
  // lines appended to the file from `fast`
  const appended = Math.max(0, Math.min(LINES.length, Math.floor((frame - c.fast) / 16) + 1));
  const big = frame >= c.slow;
  const count = big ? Math.round(8 + (1_000_000 - 8) * prog(frame, c.slow, 60)) : appended;
  const scanT = big ? ((frame - c.slow - 30) % 90) / 90 : -1;
  const scanS = spot(frame, c.slow, 0.3);
  return (
    <AbsoluteFill style={{backgroundColor: C.ink, color: '#fff', fontFamily: BODY}}>
      <Audio src={staticFile(t.audio)} />
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,0.08) 1.6px, transparent 1.6px)', backgroundSize: '44px 44px'}} />
      <div style={{position: 'absolute', left: 140, top: 110, width: 1000}}>
        <Reveal at={0}>
          <div style={{fontFamily: MONO, fontSize: 38, color: BLUE, letterSpacing: 4, fontWeight: 600}}>DDIA · CHAPTER 4 · PART 1 OF 4</div>
        </Reveal>
      </div>
      {/* the story first */}
      <div style={{position: 'absolute', left: 140, top: 230, width: 900, fontFamily: HEAD, fontWeight: 700, fontSize: 72, lineHeight: 1.08, opacity: story}}>
        {line(6, 'Two shell functions.')}
        {line(40, <span style={{color: BLUE}}>Is that a database?</span>)}
        {line(c.fast, <span style={{fontSize: 54, color: GREEN}}>Writes: append one line. Very fast.</span>)}
        {line(c.slow, <span style={{fontSize: 54, color: RED}}>Reads: scan the whole file.</span>)}
      </div>
      {/* the title, once the chapter is named */}
      <div style={{position: 'absolute', left: 140, top: 230, width: 960, opacity: title, transform: `translateY(${(1 - title) * 30}px)`}}>
        <div style={{fontFamily: MONO, fontSize: 40, color: AMBER, fontWeight: 600, letterSpacing: 2}}>STORAGE &amp; RETRIEVAL · DEEP DIVE</div>
        <div style={{fontFamily: HEAD, fontSize: 112, fontWeight: 700, lineHeight: 1.0, letterSpacing: -3, marginTop: 18}}>
          Logs,
          <br />
          Hash Indexes
          <br />
          <span style={{color: AMBER}}>&amp;</span> LSM{'\u2011'}Trees
        </div>
      </div>
      <div style={{position: 'absolute', left: 140, top: 640, display: 'flex', gap: 30, opacity: story}}>
        {[
          {at: c.fast + 40, t: 'write', o: 'O(1)', col: GREEN},
          {at: c.slow + 40, t: 'read', o: 'O(n)', col: RED},
        ].map((b, i) => {
          const p = prog(frame, b.at, 16);
          const s = spot(frame, b.at, 0.2);
          return (
            <div key={b.t} style={{opacity: p, transform: `translateY(${(1 - p) * 30 + drift(frame, i, 3)}px) scale(${1 + 0.05 * s})`, width: 400, height: 250, borderRadius: 26, border: `5px solid ${b.col}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 0 ${10 * s}px ${b.col}33`}}>
              <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 38, color: '#D9DCE6'}}>one {b.t}</div>
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 110, color: b.col, lineHeight: 1}}>{b.o}</div>
            </div>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 140, top: 700, width: 960, display: 'flex', flexWrap: 'wrap', gap: 22}}>
        {[
          {at: c.promise + 90, t: 'Hash index', col: BLUE},
          {at: c.promise + 125, t: 'Compaction', col: GREEN},
          {at: c.promise + 150, t: 'SSTables', col: AMBER},
          {at: c.promise + 190, t: 'LSM-tree', col: RED},
        ].map((f, i) => {
          const p = prog(frame, f.at, 16);
          const s = spot(frame, f.at, 0.2);
          return (
            <div key={f.t} style={{opacity: p, transform: `translateY(${(1 - p) * 40 + drift(frame, i, 3)}px) scale(${1 + 0.05 * s})`, border: `4px solid ${f.col}`, borderRadius: 20, padding: '14px 26px', boxShadow: `0 0 0 ${10 * s}px ${f.col}33`}}>
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 46, color: f.col}}>{f.t}</div>
            </div>
          );
        })}
      </div>

      {/* right: the two-function database */}
      <div style={{position: 'absolute', left: 1150, top: 150 + drift(frame, 1, 4), width: 650}}>
        <div style={{borderRadius: 22, backgroundColor: DARK, border: '4px solid #39405A', overflow: 'hidden', opacity: prog(frame, 0, 20)}}>
          <div style={{display: 'flex', gap: 10, padding: '14px 20px', backgroundColor: '#262C3E', alignItems: 'center'}}>
            {[RED, AMBER, GREEN].map((col) => (
              <div key={col} style={{width: 18, height: 18, borderRadius: 9, backgroundColor: col}} />
            ))}
            <div style={{fontFamily: MONO, fontSize: 30, color: '#C8CCD8', marginLeft: 14}}>db.sh</div>
          </div>
          <div style={{padding: '16px 24px 22px', fontFamily: MONO, fontWeight: 600, fontSize: 32, lineHeight: 1.45}}>
            <div style={{opacity: prog(frame, 8, 16)}}>
              <span style={{color: BLUE}}>set</span> k v:
            </div>
            <div style={{opacity: prog(frame, 14, 16), color: GREEN, paddingLeft: 30}}>echo "k,v" &gt;&gt; db</div>
            <div style={{opacity: prog(frame, 30, 16), marginTop: 8}}>
              <span style={{color: BLUE}}>get</span> k:
            </div>
            <div style={{opacity: prog(frame, 36, 16), color: AMBER, paddingLeft: 30}}>grep "^k," db | tail -1</div>
          </div>
        </div>
        {/* the file */}
        <div style={{position: 'relative', marginTop: 28, height: 470, borderRadius: 22, backgroundColor: DARK, border: `4px solid ${scanS > 0.05 ? RED : '#39405A'}`, boxShadow: `0 0 0 ${10 * scanS}px ${RED}33`, overflow: 'hidden', opacity: prog(frame, c.fast - 10, 18)}}>
          <div style={{display: 'flex', justifyContent: 'space-between', padding: '12px 22px', backgroundColor: '#262C3E', fontFamily: MONO, fontWeight: 600, fontSize: 30}}>
            <span style={{color: '#C8CCD8'}}>db</span>
            <span style={{color: big ? RED : GREEN}}>{count.toLocaleString('en-US')} lines</span>
          </div>
          <div style={{padding: '10px 22px', display: 'flex', flexDirection: 'column', gap: 6}}>
            {LINES.map((l, i) => {
              const at = c.fast + i * 16;
              const p = prog(frame, at, 12);
              const last = i === appended - 1 && !big;
              return (
                <div key={i} style={{opacity: p, transform: `translateY(${(1 - p) * 20}px)`, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: last ? GREEN : '#D9DCE6'}}>
                  {l}
                  {last && <span style={{color: GREEN}}>  ← append</span>}
                </div>
              );
            })}
          </div>
          {big && scanT >= 0 && <div style={{position: 'absolute', left: 0, right: 0, top: 60 + scanT * 400, height: 44, backgroundColor: `${RED}44`, borderTop: `3px solid ${RED}`}} />}
        </div>
      </div>
      <Reveal at={c.promise + 220} style={{position: 'absolute', right: 140, bottom: 40, fontFamily: MONO, fontSize: 30, color: '#9AA0B4', textAlign: 'right', lineHeight: 1.4}}>
        Visual summary · DDIA 2nd ed. · Kleppmann &amp; Riccomini, O'Reilly
      </Reveal>
    </AbsoluteFill>
  );
};
