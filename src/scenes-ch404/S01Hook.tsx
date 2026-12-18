import React from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {BODY, C, HEAD, MONO, Reveal, drift, prog, sceneTiming, spot} from '../common';

const DARK = '#1C2130';
const BLUE = '#8FA8FF';
const AMBER = '#FFB938';
const GREEN = '#5FD39A';
const RED = '#FF8A80';

const CITIES = [
  {c: 'Delhi', v: 0.92},
  {c: 'Mumbai', v: 0.78},
  {c: 'Bengaluru', v: 0.7},
  {c: 'Pune', v: 0.42},
];

export const S01Hook: React.FC = () => {
  const t = sceneTiming(1, 404);
  const c = t.cues;
  const frame = useCurrentFrame();
  const story = 1 - prog(frame, c.ch - 10, 20);
  const title = prog(frame, c.ch, 24);
  const line = (at: number, txt: React.ReactNode) => {
    const p = prog(frame, at, 18);
    return <div style={{opacity: p, transform: `translateY(${(1 - p) * 24}px)`, marginTop: 22}}>{txt}</div>;
  };
  const scan = frame >= c.run;
  const scanT = scan ? ((frame - c.run) % 60) / 60 : -1;
  const latency = scan ? Math.min(4200, Math.round(40 + 4160 * prog(frame, c.run + 20, 90))) : 40;
  const badS = spot(frame, c.run, 0.3);
  const clock = 21 * 60 + Math.floor(frame / 30);
  return (
    <AbsoluteFill style={{backgroundColor: C.ink, color: '#fff', fontFamily: BODY}}>
      <Audio src={staticFile(t.audio)} />
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,0.08) 1.6px, transparent 1.6px)', backgroundSize: '44px 44px'}} />
      <div style={{position: 'absolute', left: 140, top: 110, width: 1000}}>
        <Reveal at={0}>
          <div style={{fontFamily: MONO, fontSize: 38, color: BLUE, letterSpacing: 4, fontWeight: 600}}>DDIA · CHAPTER 4 · PART 4 OF 4</div>
        </Reveal>
      </div>
      {/* story */}
      <div style={{position: 'absolute', left: 140, top: 220, width: 900, fontFamily: HEAD, fontWeight: 700, fontSize: 72, lineHeight: 1.08, opacity: story}}>
        {line(6, <span style={{color: AMBER}}>Diwali sale · 9:00 PM</span>)}
        {line(60, 'Orders per city, per hour?')}
        {line(c.run, <span style={{fontSize: 56, color: RED}}>Ran on the orders DB → checkouts stuck</span>)}
        {line(c.why, <span style={{fontSize: 56, color: GREEN}}>Right query. Wrong place.</span>)}
      </div>
      {/* title */}
      <div style={{position: 'absolute', left: 140, top: 230, width: 960, opacity: title, transform: `translateY(${(1 - title) * 30}px)`}}>
        <div style={{fontFamily: MONO, fontSize: 40, color: AMBER, fontWeight: 600, letterSpacing: 2}}>STORAGE &amp; RETRIEVAL · DEEP DIVE</div>
        <div style={{fontFamily: HEAD, fontSize: 112, fontWeight: 700, lineHeight: 1.0, letterSpacing: -3, marginTop: 18}}>
          Column Storage
          <br />
          <span style={{color: AMBER}}>for</span> Analytics
        </div>
      </div>
      <div style={{position: 'absolute', left: 140, top: 640, width: 960, display: 'flex', flexWrap: 'wrap', gap: 22}}>
        {[
          {at: c.promise + 80, t: 'Column storage', col: BLUE},
          {at: c.promise + 120, t: 'Compression', col: GREEN},
          {at: c.promise + 160, t: 'Vectorised execution', col: AMBER},
          {at: c.promise + 220, t: 'Data cubes', col: RED},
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

      {/* right: the dashboard, and the orders DB it hits */}
      <div style={{position: 'absolute', left: 1150, top: 120 + drift(frame, 1, 4), width: 650}}>
        <div style={{borderRadius: 22, backgroundColor: DARK, border: '4px solid #39405A', overflow: 'hidden', opacity: prog(frame, 0, 20)}}>
          <div style={{display: 'flex', justifyContent: 'space-between', padding: '12px 22px', backgroundColor: '#262C3E', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#C8CCD8'}}>
            <span>orders / city / hour</span>
            <span style={{color: AMBER}}>
              {Math.floor(clock / 60)}:{String(clock % 60).padStart(2, '0')}
            </span>
          </div>
          <div style={{padding: '18px 24px 22px', display: 'flex', flexDirection: 'column', gap: 14}}>
            {CITIES.map((r, i) => {
              const grow = prog(frame, 20 + i * 12, 40);
              const wob = scan ? 0 : 0.04 * Math.sin(frame / 14 + i);
              return (
                <div key={r.c} style={{display: 'flex', alignItems: 'center', gap: 16}}>
                  <div style={{width: 190, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#D9DCE6'}}>{r.c}</div>
                  <div style={{flex: 1, height: 40, borderRadius: 10, backgroundColor: '#262C3E', overflow: 'hidden'}}>
                    <div style={{width: `${Math.max(0, (r.v + wob) * grow) * 100}%`, height: '100%', backgroundColor: scan ? '#5F6577' : [BLUE, AMBER, GREEN, RED][i], borderRadius: 10}} />
                  </div>
                </div>
              );
            })}
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: scan ? RED : '#9AA0B4', opacity: prog(frame, 40, 16)}}>{scan ? 'scanning 1,000,000,000 rows…' : 'live'}</div>
          </div>
        </div>
        {/* the orders DB */}
        <div
          style={{
            position: 'relative',
            marginTop: 30,
            height: 400,
            borderRadius: 22,
            backgroundColor: DARK,
            border: `4px solid ${badS > 0.05 ? RED : '#39405A'}`,
            boxShadow: `0 0 0 ${10 * badS}px ${RED}33`,
            overflow: 'hidden',
            opacity: prog(frame, 30, 18),
          }}
        >
          <div style={{display: 'flex', justifyContent: 'space-between', gap: 16, padding: '12px 22px', backgroundColor: '#262C3E', fontFamily: MONO, fontWeight: 600, fontSize: 30}}>
            <span style={{color: '#C8CCD8'}}>orders DB</span>
            <span style={{color: scan ? RED : GREEN}}>checkout {latency.toLocaleString('en-US')} ms</span>
          </div>
          <div style={{padding: '14px 22px', display: 'flex', flexDirection: 'column', gap: 10}}>
            {['pay 1042', 'pay 1043', 'pay 1044', 'pay 1045', 'pay 1046'].map((l, i) => {
              const stuck = scan && frame > c.run + 30 + i * 10;
              const blink = 0.6 + 0.4 * Math.sin(frame / 6 + i);
              return (
                <div key={l} style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#D9DCE6', opacity: prog(frame, 40 + i * 10, 12)}}>
                  <span>{l}</span>
                  <span style={{color: stuck ? RED : GREEN, opacity: stuck ? blink : 1}}>{stuck ? 'waiting…' : '✓ 40 ms'}</span>
                </div>
              );
            })}
          </div>
          {scanT >= 0 && <div style={{position: 'absolute', left: 0, right: 0, top: 60 + scanT * 320, height: 50, backgroundColor: `${RED}44`, borderTop: `3px solid ${RED}`}} />}
        </div>
      </div>
      <Reveal at={c.ch + 60} style={{position: 'absolute', right: 140, bottom: 40, fontFamily: MONO, fontSize: 30, color: '#9AA0B4', textAlign: 'right', lineHeight: 1.4}}>
        Visual summary · DDIA 2nd ed. · Kleppmann &amp; Riccomini, O'Reilly
      </Reveal>
    </AbsoluteFill>
  );
};
