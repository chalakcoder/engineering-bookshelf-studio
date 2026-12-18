import React from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {BODY, C, HEAD, MONO, Reveal, drift, prog, sceneTiming, spot} from '../common';
import {Box, Layer, Packet, Wire} from './kit';
import {NEW_ADDR, OLD_ADDR} from './kit';

const DARK = '#1C2130';
const BLUE = '#8FA8FF';
const AMBER = '#FFB938';
const GREEN = '#5FD39A';
const RED = '#FF8A80';

export const S01Hook: React.FC = () => {
  const t = sceneTiming(1, 602);
  const c = t.cues;
  const frame = useCurrentFrame();
  const story = 1 - prog(frame, c.ch - 10, 20);
  const title = prog(frame, c.ch, 24);
  const saved = prog(frame, 40, 16);
  const refreshing = frame >= c.refresh && frame < c.old;
  const old = prog(frame, c.old, 14);
  const oldS = spot(frame, c.old, 0.25);
  const nodes = prog(frame, c.notlost, 18);
  const line = (at: number, txt: React.ReactNode) => {
    const p = prog(frame, at, 18);
    return <div style={{opacity: p, transform: `translateY(${(1 - p) * 24}px)`, marginTop: 20}}>{txt}</div>;
  };
  const spin = refreshing ? (frame - c.refresh) * 12 : 0;
  return (
    <AbsoluteFill style={{backgroundColor: C.ink, color: '#fff', fontFamily: BODY}}>
      <Audio src={staticFile(t.audio)} />
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,0.08) 1.6px, transparent 1.6px)', backgroundSize: '44px 44px'}} />
      <div style={{position: 'absolute', left: 140, top: 110, width: 1000}}>
        <Reveal at={0}>
          <div style={{fontFamily: MONO, fontSize: 38, color: BLUE, letterSpacing: 4, fontWeight: 600}}>DDIA · CHAPTER 6 · PART 2 OF 4</div>
        </Reveal>
      </div>
      {/* the story first */}
      <div style={{position: 'absolute', left: 140, top: 230, width: 900, fontFamily: HEAD, fontWeight: 700, fontSize: 72, lineHeight: 1.08, opacity: story}}>
        {line(6, 'You change your address.')}
        {line(40, <span style={{color: GREEN}}>“Saved!”</span>)}
        {line(c.refresh, <span style={{fontSize: 60}}>You refresh…</span>)}
        {line(c.old, <span style={{color: RED}}>The old address is back.</span>)}
        {line(c.notlost, <span style={{fontSize: 50, color: AMBER}}>Nothing lost. The read hit a lagging follower.</span>)}
      </div>
      {/* the title, once the chapter is named */}
      <div style={{position: 'absolute', left: 140, top: 230, width: 960, opacity: title, transform: `translateY(${(1 - title) * 30}px)`}}>
        <div style={{fontFamily: MONO, fontSize: 40, color: AMBER, fontWeight: 600, letterSpacing: 2}}>REPLICATION · DEEP DIVE</div>
        <div style={{fontFamily: HEAD, fontSize: 132, fontWeight: 700, lineHeight: 1.0, letterSpacing: -3, marginTop: 18}}>
          Replication
          <br />
          <span style={{color: AMBER}}>Lag</span>
        </div>
      </div>
      <div style={{position: 'absolute', left: 140, top: 640, width: 960, display: 'flex', flexWrap: 'wrap', gap: 22}}>
        {[
          {at: c.promise + 50, t: 'Read your writes', col: BLUE},
          {at: c.promise + 85, t: 'Monotonic reads', col: GREEN},
          {at: c.promise + 120, t: 'Consistent prefix', col: RED},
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

      {/* right: the app screen, and where the read went */}
      <div style={{position: 'absolute', left: 0, top: drift(frame, 1, 4), width: 1920, height: 1080}}>
        <div
          style={{
            position: 'absolute',
            left: 1150,
            top: 130,
            width: 640,
            borderRadius: 26,
            backgroundColor: DARK,
            border: `4px solid ${oldS > 0.05 ? RED : '#39405A'}`,
            boxShadow: `0 0 0 ${10 * oldS}px ${RED}33`,
            opacity: prog(frame, 0, 20),
            overflow: 'hidden',
          }}
        >
          <div style={{display: 'flex', gap: 10, padding: '14px 20px', backgroundColor: '#262C3E', alignItems: 'center'}}>
            <div style={{fontFamily: MONO, fontSize: 30, color: '#C8CCD8'}}>food app · my profile</div>
            <div style={{marginLeft: 'auto', width: 34, height: 34, borderRadius: 17, border: `5px solid ${refreshing ? BLUE : '#39405A'}`, borderTopColor: 'transparent', transform: `rotate(${spin}deg)`}} />
          </div>
          <div style={{padding: '22px 26px 26px'}}>
            <div style={{fontFamily: MONO, fontSize: 30, color: '#9AA0B4'}}>Delivery address</div>
            <div
              style={{
                marginTop: 10,
                fontFamily: HEAD,
                fontWeight: 700,
                fontSize: 60,
                color: old > 0.5 ? RED : '#fff',
                opacity: refreshing ? 0.25 : 1,
              }}
            >
              {old > 0.5 ? OLD_ADDR : NEW_ADDR}
            </div>
            <div
              style={{
                marginTop: 18,
                display: 'inline-block',
                fontFamily: MONO,
                fontWeight: 600,
                fontSize: 32,
                padding: '8px 18px',
                borderRadius: 12,
                backgroundColor: old > 0.5 ? RED : GREEN,
                color: DARK,
                opacity: saved,
              }}
            >
              {old > 0.5 ? '? my change is gone' : '✓ saved'}
            </div>
          </div>
        </div>
        <Layer>
          <Wire x1={1430} y1={700} x2={1516} y2={700} p={prog(frame, c.notlost + 20, 18)} color={BLUE} dots={1} period={90} dash />
        </Layer>
        <Box x={1150} y={600} w={280} h={200} bg={DARK} ink="#fff" line="#39405A" color={AMBER} title="Leader" sub={<>#2001<br />{NEW_ADDR}</>} subColor={GREEN} p={nodes} titleSize={44} />
        <Box
          x={1520}
          y={600}
          w={270}
          h={200}
          bg={DARK}
          ink="#fff"
          line="#39405A"
          color={BLUE}
          title="Follower"
          sub={<>#1998<br />{OLD_ADDR}</>}
          subColor={RED}
          p={nodes}
          s={spot(frame, c.notlost + 40, 0.25)}
          titleSize={44}
        />
        <Packet x1={1655} y1={455} x2={1655} y2={600} at={c.notlost + 30} len={30} color={BLUE} label="read" />
        <div style={{position: 'absolute', left: 1150, top: 830, width: 640, textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 32, color: AMBER, opacity: prog(frame, c.notlost + 60, 16)}}>
          3 writes behind
        </div>
      </div>
      <Reveal at={c.promise + 160} style={{position: 'absolute', right: 140, bottom: 52, fontFamily: MONO, fontSize: 30, color: '#9AA0B4', textAlign: 'right', lineHeight: 1.4}}>
        Visual summary · DDIA 2nd ed.
        <br />
        Kleppmann &amp; Riccomini, O'Reilly
      </Reveal>
    </AbsoluteFill>
  );
};
