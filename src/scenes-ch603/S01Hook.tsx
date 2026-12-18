import React from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {BODY, C, HEAD, MONO, Reveal, drift, prog, sceneTiming, spot} from '../common';
import {Box, Layer, LoopPacket, Packet, Wire} from './kit';

const DARK = '#1C2130';
const BLUE = '#8FA8FF';
const AMBER = '#FFB938';
const GREEN = '#5FD39A';
const RED = '#FF8A80';

const PhoneCard: React.FC<{x: number; who: string; city: string; title: string; saved: number; lost: number; col: string; p: number; s: number}> = ({x, who, city, title, saved, lost, col, p, s}) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: 140,
      width: 330,
      height: 400,
      boxSizing: 'border-box',
      borderRadius: 44,
      border: `10px solid ${lost > 0.5 ? RED : '#39405A'}`,
      backgroundColor: DARK,
      padding: '36px 20px 20px',
      opacity: p,
      transform: `translateY(${(1 - p) * 30}px) scale(${1 + 0.04 * s})`,
      boxShadow: s > 0.02 ? `0 0 0 ${10 * s}px ${col}33` : undefined,
    }}
  >
    <div style={{position: 'absolute', top: 10, left: '50%', width: 90, height: 12, marginLeft: -45, borderRadius: 6, backgroundColor: '#39405A'}} />
    <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 46, color: col}}>{who}</div>
    <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#C8CCD8'}}>{city}</div>
    <div style={{marginTop: 22, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#9AA0B4'}}>trip title</div>
    <div
      style={{
        marginTop: 6,
        fontFamily: HEAD,
        fontWeight: 700,
        fontSize: 40,
        color: lost > 0.5 ? RED : '#fff',
        textDecoration: lost > 0.5 ? 'line-through' : undefined,
        lineHeight: 1.1,
      }}
    >
      {title}
    </div>
    <div
      style={{
        marginTop: 22,
        opacity: saved,
        transform: `translateX(${(1 - saved) * 30}px)`,
        backgroundColor: '#1F3A2E',
        borderLeft: `10px solid ${GREEN}`,
        borderRadius: 14,
        padding: '10px 14px',
        fontFamily: BODY,
        fontWeight: 700,
        fontSize: 32,
        color: GREEN,
      }}
    >
      Saved ✓
    </div>
  </div>
);

export const S01Hook: React.FC = () => {
  const t = sceneTiming(1, 603);
  const c = t.cues;
  const frame = useCurrentFrame();
  const story = 1 - prog(frame, c.ch - 10, 20);
  const title = prog(frame, c.ch, 24);
  const saved = prog(frame, c.ok, 16);
  const lost = prog(frame, c.gone + 60, 14);
  const line = (at: number, txt: React.ReactNode) => {
    const p = prog(frame, at, 18);
    return <div style={{opacity: p, transform: `translateY(${(1 - p) * 24}px)`, marginTop: 22}}>{txt}</div>;
  };
  const morning = prog(frame, c.gone, 18);
  return (
    <AbsoluteFill style={{backgroundColor: C.ink, color: '#fff', fontFamily: BODY}}>
      <Audio src={staticFile(t.audio)} />
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,0.08) 1.6px, transparent 1.6px)', backgroundSize: '44px 44px'}} />
      <div style={{position: 'absolute', left: 140, top: 110, width: 1000}}>
        <Reveal at={0}>
          <div style={{fontFamily: MONO, fontSize: 38, color: BLUE, letterSpacing: 4, fontWeight: 600}}>DDIA · CHAPTER 6 · PART 3 OF 4</div>
        </Reveal>
      </div>
      {/* the story first */}
      <div style={{position: 'absolute', left: 140, top: 220, width: 880, fontFamily: HEAD, fontWeight: 700, fontSize: 70, lineHeight: 1.08, opacity: story}}>
        {line(10, <span>Riya in Mumbai.</span>)}
        {line(60, <span>Kabir in Frankfurt.</span>)}
        {line(150, <span style={{fontSize: 52, color: '#D9DCE6'}}>Same trip, same title, same second.</span>)}
        {line(c.ok, <span style={{fontSize: 52, color: GREEN}}>Both phones: Saved ✓</span>)}
        {line(c.gone, <span style={{fontSize: 56, color: RED}}>Next morning, Riya's title is gone.</span>)}
        {line(c.gone + 90, <span style={{fontSize: 44, color: '#9AA0B4'}}>No error. No warning.</span>)}
      </div>
      {/* the title, once the part is named */}
      <div style={{position: 'absolute', left: 140, top: 230, width: 960, opacity: title, transform: `translateY(${(1 - title) * 30}px)`}}>
        <div style={{fontFamily: MONO, fontSize: 40, color: AMBER, fontWeight: 600, letterSpacing: 2}}>REPLICATION · DEEP DIVE</div>
        <div style={{fontFamily: HEAD, fontSize: 132, fontWeight: 700, lineHeight: 1.0, letterSpacing: -3, marginTop: 18}}>
          Multi-Leader
          <br />
          <span style={{color: AMBER}}>Replication</span>
        </div>
      </div>
      <div style={{position: 'absolute', left: 140, top: 640, width: 960, display: 'flex', flexWrap: 'wrap', gap: 22}}>
        {[
          {at: c.promise + 40, t: 'Why many leaders?', col: BLUE},
          {at: c.promise + 120, t: 'How they connect', col: GREEN},
          {at: c.promise + 190, t: 'Who wins a conflict?', col: RED},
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

      {/* right: two phones, two leaders, one silently lost edit */}
      <div style={{position: 'absolute', left: 0, top: drift(frame, 1, 4), width: 1920, height: 1080}}>
        <PhoneCard x={1080} who="Riya" city="Mumbai" title="Goa, Dec 20" saved={saved} lost={lost} col={AMBER} p={prog(frame, 10, 18)} s={spot(frame, c.gone + 60, 0.2)} />
        <PhoneCard x={1460} who="Kabir" city="Frankfurt" title="Goa, Dec 27" saved={saved} lost={0} col={BLUE} p={prog(frame, 60, 18)} s={0} />
        <Layer>
          <Wire x1={1245} y1={545} x2={1245} y2={640} p={prog(frame, 160, 16)} color={AMBER} dots={0} />
          <Wire x1={1625} y1={545} x2={1625} y2={640} p={prog(frame, 170, 16)} color={BLUE} dots={0} />
          <Wire x1={1370} y1={710} x2={1500} y2={710} p={prog(frame, c.ok + 30, 16)} color={'#9AA0B4'} dots={0} dash />
        </Layer>
        <Box x={1080} y={645} w={290} h={130} bg={DARK} ink="#fff" line="#39405A" color={AMBER} title="Leader A" sub="Mumbai" subColor="#C8CCD8" p={prog(frame, 150, 18)} titleSize={44} />
        <Box x={1500} y={645} w={290} h={130} bg={DARK} ink="#fff" line="#39405A" color={BLUE} title="Leader B" sub="Frankfurt" subColor="#C8CCD8" p={prog(frame, 160, 18)} titleSize={44} />
        <Packet x1={1245} y1={500} x2={1245} y2={680} at={180} len={40} color={AMBER} label="Dec 20" />
        <Packet x1={1625} y1={500} x2={1625} y2={680} at={186} len={40} color={BLUE} label="Dec 27" />
        <LoopPacket x1={1385} y1={690} x2={1485} y2={690} from={c.ok + 40} period={70} color={'#9AA0B4'} label="sync" />
        {/* next morning */}
        <div
          style={{
            position: 'absolute',
            left: 1080,
            top: 815,
            width: 710,
            boxSizing: 'border-box',
            padding: '16px 26px',
            borderRadius: 22,
            backgroundColor: DARK,
            border: `4px solid ${RED}`,
            opacity: morning,
            transform: `translateY(${(1 - morning) * 30}px)`,
            boxShadow: `0 0 0 ${10 * spot(frame, c.gone + 60, 0)}px ${RED}33`,
          }}
        >
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#9AA0B4'}}>next morning, everywhere:</div>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 48, color: '#fff'}}>
            title = <span style={{color: BLUE}}>"Goa, Dec 27"</span>
          </div>
        </div>
      </div>
      <Reveal at={c.promise + 220} style={{position: 'absolute', right: 140, bottom: 40, fontFamily: MONO, fontSize: 30, color: '#9AA0B4', textAlign: 'right', lineHeight: 1.4}}>
        Visual summary · DDIA 2nd ed. · Kleppmann &amp; Riccomini, O'Reilly
      </Reveal>
    </AbsoluteFill>
  );
};
