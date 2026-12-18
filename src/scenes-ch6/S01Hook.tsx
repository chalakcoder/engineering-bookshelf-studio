import React from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {BODY, C, HEAD, MONO, Reveal, drift, prog, sceneTiming, spot} from '../common';
import {Box, Cross, Layer, LoopPacket, Packet, Wire} from './kit';

const DARK = '#1C2130';
const BLUE = '#8FA8FF';
const AMBER = '#FFB938';
const GREEN = '#5FD39A';
const RED = '#FF8A80';

export const S01Hook: React.FC = () => {
  const t = sceneTiming(1, 6);
  const c = t.cues;
  const frame = useCurrentFrame();
  const refresh = 95;
  const arrive = c.hard + 10; // replication finally reaches the follower
  const story = 1 - prog(frame, c.ch - 10, 20);
  const fc = frame >= arrive ? 1 : 0;
  const sFol = spot(frame, c.copy, 0.3);
  const lagLbl = prog(frame, c.copy + 20, 18) * (1 - prog(frame, arrive, 15));
  const line = (at: number, txt: React.ReactNode, col = '#fff') => {
    const p = prog(frame, at, 18);
    return <div style={{opacity: p, transform: `translateY(${(1 - p) * 24}px)`, color: col, marginTop: 18}}>{txt}</div>;
  };
  return (
    <AbsoluteFill style={{backgroundColor: C.ink, color: '#fff', fontFamily: BODY}}>
      <Audio src={staticFile(t.audio)} />
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,0.08) 1.6px, transparent 1.6px)', backgroundSize: '44px 44px'}} />
      <div style={{position: 'absolute', left: 140, top: 110, width: 900}}>
        <Reveal at={0}>
          <div style={{fontFamily: MONO, fontSize: 38, color: BLUE, letterSpacing: 4, fontWeight: 600}}>DDIA · CHAPTER 6 EXPLAINED</div>
        </Reveal>
      </div>
      {/* the story, told first */}
      <div style={{position: 'absolute', left: 140, top: 240, width: 860, fontFamily: HEAD, fontWeight: 700, fontSize: 76, lineHeight: 1.08, opacity: story}}>
        {line(8, 'You post a comment.')}
        {line(refresh - 15, 'Refresh.', '#fff')}
        {line(refresh + 15, <span style={{color: RED}}>It's gone.</span>)}
        {line(c.nobug, <span style={{fontSize: 54, color: '#D9DCE6'}}>No bug. Your read hit a copy that hasn't caught up.</span>)}
      </div>
      {/* the title, after the chapter is named */}
      <div style={{position: 'absolute', left: 140, top: 250, width: 900, opacity: prog(frame, c.ch, 24), transform: `translateY(${(1 - prog(frame, c.ch, 24)) * 30}px)`}}>
        <div style={{fontFamily: HEAD, fontSize: 150, fontWeight: 700, lineHeight: 1.0, letterSpacing: -3}}>
          Repli<span style={{color: AMBER}}>cation</span>
        </div>
        <div style={{fontSize: 56, marginTop: 30, color: '#D9DCE6', lineHeight: 1.25}}>
          The same data on <b style={{color: BLUE}}>many machines</b>
        </div>
      </div>
      <div style={{position: 'absolute', left: 140, top: 760, display: 'flex', gap: 24}}>
        {[
          {at: c.hard, t: 'Copy once', s: 'easy', col: GREEN},
          {at: c.hard + 70, t: 'Keep copies in sync', s: 'hard', col: RED},
        ].map((f) => {
          const p = prog(frame, f.at, 16);
          const s = spot(frame, f.at, 0.2);
          return (
            <div key={f.t} style={{opacity: p, transform: `translateY(${(1 - p) * 40}px) scale(${1 + 0.05 * s})`, border: `4px solid ${f.col}`, borderRadius: 20, padding: '14px 28px', boxShadow: `0 0 0 ${10 * s}px ${f.col}33`}}>
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 48, color: f.col}}>{f.t}</div>
              <div style={{fontFamily: MONO, fontSize: 32, color: '#C8CCD8', marginTop: 4}}>{f.s}</div>
            </div>
          );
        })}
      </div>

      {/* illustration: phone, leader, follower */}
      <div style={{position: 'absolute', left: 0, top: drift(frame, 1, 4), width: 1920, height: 1080}}>
        <Layer>
          <Wire x1={1270} y1={590} x2={1450} y2={330} p={prog(frame, 6, 20)} color={AMBER} dots={0} />
          <Wire x1={1630} y1={400} x2={1630} y2={600} p={prog(frame, 60, 20)} color={BLUE} dots={0} dash />
          <Wire x1={1270} y1={690} x2={1450} y2={760} p={prog(frame, refresh - 10, 14)} color={RED} dots={0} />
        </Layer>
        <Box x={1060} y={560} w={230} h={160} bg={DARK} ink="#fff" line="#39405A" color={GREEN} title="You" sub="phone" subColor="#C8CCD8" p={prog(frame, 0, 20)} center />
        <Box x={1460} y={230} w={360} h={170} bg={DARK} ink="#fff" line="#39405A" color={AMBER} title="Copy A" sub={frame >= 50 ? 'comments: 1' : 'comments: 0'} subColor={frame >= 50 ? GREEN : '#C8CCD8'} p={prog(frame, 0, 20)} s={spot(frame, 50, 0.15)} />
        <Box
          x={1460}
          y={610}
          w={360}
          h={170}
          bg={DARK}
          ink="#fff"
          line="#39405A"
          color={fc ? GREEN : RED}
          title="Copy B"
          sub={fc ? 'comments: 1' : 'comments: 0'}
          subColor={fc ? GREEN : RED}
          p={prog(frame, 0, 20)}
          s={Math.max(sFol, spot(frame, arrive, 0.15))}
        />
        <Packet x1={1175} y1={600} x2={1640} y2={300} at={10} len={40} color={AMBER} label="comment" />
        <Packet x1={1640} y1={410} x2={1640} y2={600} at={100} len={arrive - 100} color={BLUE} label="copying…" stay={false} />
        <Packet x1={1175} y1={700} x2={1500} y2={760} at={refresh} len={26} color={RED} label="read" />
        <Cross x={1290} y={545} size={80} p={prog(frame, refresh + 30, 12) * (1 - prog(frame, arrive, 15))} />
        <div style={{position: 'absolute', left: 1150, top: 470, fontFamily: MONO, fontSize: 30, fontWeight: 600, color: AMBER, opacity: lagLbl}}>LAG</div>
        {/* gentle continuous traffic once the story is told */}
        <LoopPacket x1={1175} y1={600} x2={1640} y2={300} from={arrive + 20} period={120} color={AMBER} label="write" />
        <LoopPacket x1={1640} y1={410} x2={1640} y2={600} from={arrive + 60} period={120} color={BLUE} label="copy" />
      </div>
      <Reveal at={c.hard + 70} style={{position: 'absolute', right: 140, bottom: 60, fontFamily: MONO, fontSize: 30, color: '#9AA0B4', textAlign: 'right', lineHeight: 1.4}}>
        Visual summary · DDIA 2nd ed.
        <br />
        Kleppmann &amp; Riccomini, O'Reilly
      </Reveal>
    </AbsoluteFill>
  );
};
