import React from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {BODY, C, HEAD, MONO, Reveal, drift, prog, sceneTiming, spot} from '../common';
import {Box, Check, Cross, Layer, LoopPacket, Wire} from './kit';

const DARK = '#1C2130';
const BLUE = '#8FA8FF';
const AMBER = '#FFB938';
const GREEN = '#5FD39A';
const RED = '#FF8A80';

export const S01Hook: React.FC = () => {
  const t = sceneTiming(1, 604);
  const c = t.cues;
  const frame = useCurrentFrame();
  const story = 1 - prog(frame, c.ch - 10, 20);
  const title = prog(frame, c.ch, 24);
  const dead = prog(frame, 110, 14);
  const ghostOn = frame >= c.ghost + 60;
  const blink = ghostOn ? Math.floor((frame - c.ghost - 60) / 34) % 2 === 0 : false;
  const line = (at: number, txt: React.ReactNode) => {
    const p = prog(frame, at, 18);
    return <div style={{opacity: p, transform: `translateY(${(1 - p) * 24}px)`, marginTop: 20}}>{txt}</div>;
  };
  const items = [
    {t: 'Kurta ×1', at: 20},
    {t: 'Sweets box ×2', at: 150},
    {t: 'Diya lights ×4', at: 290},
  ];
  const reps = [
    {x: 1150, n: 'R1'},
    {x: 1375, n: 'R2'},
    {x: 1600, n: 'R3'},
  ];
  return (
    <AbsoluteFill style={{backgroundColor: C.ink, color: '#fff', fontFamily: BODY}}>
      <Audio src={staticFile(t.audio)} />
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,0.08) 1.6px, transparent 1.6px)', backgroundSize: '44px 44px'}} />
      <div style={{position: 'absolute', left: 140, top: 110, width: 1000}}>
        <Reveal at={0}>
          <div style={{fontFamily: MONO, fontSize: 38, color: BLUE, letterSpacing: 4, fontWeight: 600}}>DDIA · CHAPTER 6 · PART 4 OF 4</div>
        </Reveal>
      </div>
      {/* story */}
      <div style={{position: 'absolute', left: 140, top: 230, width: 900, fontFamily: HEAD, fontWeight: 700, fontSize: 72, lineHeight: 1.08, opacity: story}}>
        {line(6, 'Diwali sale. Midnight.')}
        {line(100, <span style={{color: RED}}>A database server dies.</span>)}
        {line(c.works, <span style={{fontSize: 56, color: GREEN}}>No failover. Carts keep working.</span>)}
        {line(c.ghost, <span style={{fontSize: 56, color: AMBER}}>"Add failed"… yet the item shows up. Sometimes.</span>)}
      </div>
      {/* title */}
      <div style={{position: 'absolute', left: 140, top: 230, width: 980, opacity: title, transform: `translateY(${(1 - title) * 30}px)`}}>
        <div style={{fontFamily: MONO, fontSize: 40, color: AMBER, fontWeight: 600, letterSpacing: 2}}>REPLICATION · DEEP DIVE · FINALE</div>
        <div style={{fontFamily: HEAD, fontSize: 128, fontWeight: 700, lineHeight: 1.0, letterSpacing: -3, marginTop: 18}}>
          Leaderless
          <br />
          <span style={{color: AMBER}}>&amp;</span> Quorums
        </div>
      </div>
      <div style={{position: 'absolute', left: 140, top: 660, width: 980, display: 'flex', flexWrap: 'wrap', gap: 22}}>
        {[
          {at: c.promise + 50, t: 'Writes without a leader', col: BLUE},
          {at: c.promise + 100, t: 'Quorum math', col: GREEN},
          {at: c.promise + 150, t: 'Where it breaks', col: RED},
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

      {/* right: the cart, and the three replicas behind it */}
      <div style={{position: 'absolute', left: 0, top: drift(frame, 1, 4), width: 1920, height: 1080}}>
        <div style={{position: 'absolute', left: 1150, top: 140, width: 650, borderRadius: 26, backgroundColor: DARK, border: '4px solid #39405A', opacity: prog(frame, 0, 20), overflow: 'hidden'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px', backgroundColor: '#262C3E'}}>
            <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44}}>My cart</div>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: AMBER}}>DIWALI SALE</div>
          </div>
          <div style={{padding: '16px 24px 22px', display: 'flex', flexDirection: 'column', gap: 12, height: 270}}>
            {items.map((it, i) => {
              const last = i === 2;
              const p = prog(frame, it.at, 16);
              const vis = last && ghostOn ? (blink ? 1 : 0.12) : p;
              return (
                <div
                  key={it.t}
                  style={{
                    opacity: vis,
                    transform: `translateX(${(1 - p) * 30}px)`,
                    fontFamily: MONO,
                    fontWeight: 600,
                    fontSize: 36,
                    padding: '10px 18px',
                    borderRadius: 12,
                    backgroundColor: last && ghostOn ? '#4A3A1A' : '#2A3146',
                    border: last && ghostOn ? `3px dashed ${AMBER}` : '3px solid transparent',
                    color: '#E6E8F0',
                  }}
                >
                  {it.t}
                </div>
              );
            })}
          </div>
        </div>
        {/* toast */}
        <div
          style={{
            position: 'absolute',
            left: 1570,
            top: 404,
            fontFamily: MONO,
            fontWeight: 600,
            fontSize: 32,
            padding: '10px 20px',
            borderRadius: 14,
            backgroundColor: RED,
            color: C.ink,
            opacity: prog(frame, c.ghost + 30, 14) * (1 - title),
            transform: `scale(${1 + 0.06 * spot(frame, c.ghost + 30, 0)})`,
          }}
        >
          ✕ failed
        </div>
        <Layer>
          {reps.map((r, i) => (
            <Wire key={r.n} x1={1475} y1={515} x2={r.x + 100} y2={680} p={prog(frame, 30 + i * 8, 18)} color={i === 2 && dead > 0.5 ? RED : BLUE} dots={0} dash={i === 2 && dead > 0.5} />
          ))}
        </Layer>
        {reps.map((r, i) => {
          const isDead = i === 2 && dead > 0.5;
          return (
            <Box
              key={r.n}
              x={r.x}
              y={685}
              w={200}
              h={150}
              bg={DARK}
              ink="#fff"
              line="#39405A"
              color={isDead ? RED : BLUE}
              title={r.n}
              sub={isDead ? 'down' : 'replica'}
              subColor={isDead ? RED : '#C8CCD8'}
              p={prog(frame, 20 + i * 8, 18)}
              s={i < 2 ? spot(frame, c.works + i * 10, 0.15) : 0}
              center
              titleSize={52}
            />
          );
        })}
        <Cross x={1780} y={695} size={70} p={dead} />
        <Check x={1330} y={695} size={56} p={prog(frame, c.works + 10, 12)} />
        <Check x={1555} y={695} size={56} p={prog(frame, c.works + 20, 12)} />
        {frame >= c.works &&
          [0, 1].map((i) => <LoopPacket key={i} x1={1475} y1={515} x2={reps[i].x + 100} y2={680} from={c.works} period={70} offset={i * 0.4} color={GREEN} label="add" />)}
        <div style={{position: 'absolute', left: 1150, top: 870, width: 650, textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 32, color: '#C8CCD8', opacity: prog(frame, c.works + 30, 16)}}>
          no leader · 2 of 3 say OK
        </div>
      </div>
      <Reveal at={c.promise + 200} style={{position: 'absolute', right: 140, bottom: 52, fontFamily: MONO, fontSize: 30, color: '#9AA0B4', textAlign: 'right', lineHeight: 1.4}}>
        Visual summary · DDIA 2nd ed.
        <br />
        Kleppmann &amp; Riccomini, O'Reilly
      </Reveal>
    </AbsoluteFill>
  );
};
