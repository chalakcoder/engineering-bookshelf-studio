import React from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {BODY, C, HEAD, MONO, Reveal, drift, prog, sceneTiming, spot} from '../common';
import {Box, Cross, Crown, Layer, LoopPacket, Packet, Wire} from './kit';

const DARK = '#1C2130';
const BLUE = '#8FA8FF';
const AMBER = '#FFB938';
const GREEN = '#5FD39A';
const RED = '#FF8A80';

export const S01Hook: React.FC = () => {
  const t = sceneTiming(1, 601);
  const c = t.cues;
  const frame = useCurrentFrame();
  const story = 1 - prog(frame, c.ch - 10, 20);
  const title = prog(frame, c.ch, 24);
  const leakS = spot(frame, 20, 0.25);
  const dead = prog(frame, c.promote, 14);
  const crown = prog(frame, c.promote + 40, 16);
  const line = (at: number, txt: React.ReactNode) => {
    const p = prog(frame, at, 18);
    return <div style={{opacity: p, transform: `translateY(${(1 - p) * 24}px)`, marginTop: 20}}>{txt}</div>;
  };
  const rows = [
    {t: 'asha/dotfiles', mine: true},
    {t: 'asha/notes', mine: true},
    {t: 'ravi/salary-sheet', mine: false},
  ];
  return (
    <AbsoluteFill style={{backgroundColor: C.ink, color: '#fff', fontFamily: BODY}}>
      <Audio src={staticFile(t.audio)} />
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,0.08) 1.6px, transparent 1.6px)', backgroundSize: '44px 44px'}} />
      <div style={{position: 'absolute', left: 140, top: 110, width: 1000}}>
        <Reveal at={0}>
          <div style={{fontFamily: MONO, fontSize: 38, color: BLUE, letterSpacing: 4, fontWeight: 600}}>DDIA · CHAPTER 6 · PART 1 OF 4</div>
        </Reveal>
      </div>
      {/* the story first */}
      <div style={{position: 'absolute', left: 140, top: 230, width: 860, fontFamily: HEAD, fontWeight: 700, fontSize: 72, lineHeight: 1.08, opacity: story}}>
        {line(6, 'You open GitHub.')}
        {line(70, <span style={{color: RED}}>Someone else's private repo is on your screen.</span>)}
        {line(c.nohack, <span style={{fontSize: 52, color: '#D9DCE6'}}>No hacker. Nothing stolen.</span>)}
        {line(c.promote, <span style={{fontSize: 52, color: AMBER}}>Just a lagging follower, promoted to leader.</span>)}
      </div>
      {/* the title, once the chapter is named */}
      <div style={{position: 'absolute', left: 140, top: 230, width: 960, opacity: title, transform: `translateY(${(1 - title) * 30}px)`}}>
        <div style={{fontFamily: MONO, fontSize: 40, color: AMBER, fontWeight: 600, letterSpacing: 2}}>REPLICATION · DEEP DIVE</div>
        <div style={{fontFamily: HEAD, fontSize: 132, fontWeight: 700, lineHeight: 1.0, letterSpacing: -3, marginTop: 18}}>
          Leaders <span style={{color: AMBER}}>&amp;</span>
          <br />
          Followers
        </div>
      </div>
      <div style={{position: 'absolute', left: 140, top: 640, width: 960, display: 'flex', flexWrap: 'wrap', gap: 22}}>
        {[
          {at: c.promise + 60, t: 'How writes flow', col: BLUE},
          {at: c.promise + 110, t: 'New followers', col: GREEN},
          {at: c.promise + 165, t: 'Failover', col: RED},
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

      {/* right: the leaked screen, and the failover that caused it */}
      <div style={{position: 'absolute', left: 0, top: drift(frame, 1, 4), width: 1920, height: 1080}}>
        <div
          style={{
            position: 'absolute',
            left: 1150,
            top: 150,
            width: 640,
            borderRadius: 22,
            backgroundColor: DARK,
            border: `4px solid ${leakS > 0.05 ? RED : '#39405A'}`,
            boxShadow: `0 0 0 ${10 * leakS}px ${RED}33`,
            opacity: prog(frame, 0, 20),
            overflow: 'hidden',
          }}
        >
          <div style={{display: 'flex', gap: 10, padding: '14px 20px', backgroundColor: '#262C3E', alignItems: 'center'}}>
            {[RED, AMBER, GREEN].map((col) => (
              <div key={col} style={{width: 18, height: 18, borderRadius: 9, backgroundColor: col}} />
            ))}
            <div style={{fontFamily: MONO, fontSize: 30, color: '#C8CCD8', marginLeft: 14}}>signed in as asha</div>
          </div>
          <div style={{padding: '14px 22px 20px', display: 'flex', flexDirection: 'column', gap: 12}}>
            {rows.map((r, i) => {
              const at = r.mine ? 10 + i * 10 : 60;
              const p = prog(frame, at, 16);
              const s = r.mine ? 0 : spot(frame, at, 0.3);
              return (
                <div
                  key={r.t}
                  style={{
                    opacity: p,
                    transform: `translateX(${(1 - p) * 30}px) scale(${1 + 0.04 * s})`,
                    fontFamily: MONO,
                    fontWeight: 600,
                    fontSize: 34,
                    padding: '10px 16px',
                    borderRadius: 12,
                    color: r.mine ? '#E6E8F0' : '#fff',
                    backgroundColor: r.mine ? '#2A3146' : RED,
                    display: 'flex',
                    justifyContent: 'space-between',
                  }}
                >
                  <span>{r.t}</span>
                  {!r.mine && <span>PRIVATE</span>}
                </div>
              );
            })}
          </div>
        </div>
        <Layer>
          <Wire x1={1310} y1={655} x2={1310} y2={765} p={prog(frame, c.nohack + 20, 18)} color={BLUE} dots={0} dash opacity={1 - dead * 0.7} />
          <Wire x1={1560} y1={825} x2={1440} y2={825} p={prog(frame, c.promote + 60, 18)} color={AMBER} dots={0} />
        </Layer>
        <Box x={1150} y={520} w={330} h={135} bg={DARK} ink="#fff" line="#39405A" color={dead > 0.5 ? RED : AMBER} title="Leader" sub={dead > 0.5 ? 'crashed' : 'id 5005'} subColor={dead > 0.5 ? RED : '#C8CCD8'} p={prog(frame, c.nohack, 18)} titleSize={44} />
        <Cross x={1460} y={530} size={70} p={dead} />
        <Box
          x={1150}
          y={765}
          w={330}
          h={135}
          bg={DARK}
          ink="#fff"
          line="#39405A"
          color={crown > 0.5 ? AMBER : BLUE}
          title={crown > 0.5 ? 'New leader' : 'Follower'}
          sub={crown > 0.5 ? 'reuses id 5004' : 'behind: 5003'}
          subColor={crown > 0.5 ? RED : '#C8CCD8'}
          p={prog(frame, c.nohack + 10, 18)}
          s={spot(frame, c.promote, 0.25)}
          titleSize={44}
        />
        <Crown x={1315} y={738} p={crown} />
        <Box x={1560} y={765} w={230} h={135} bg={DARK} ink="#fff" line="#39405A" color={RED} title="Cache" sub="by id" subColor="#C8CCD8" p={prog(frame, c.promote + 60, 18)} titleSize={44} center />
        <Packet x1={1310} y1={590} x2={1310} y2={800} at={c.nohack + 40} len={60} color={BLUE} label="copying…" />
        <LoopPacket x1={1480} y1={832} x2={1560} y2={832} from={c.promote + 80} period={80} color={RED} label="5004" />
      </div>
      <Reveal at={c.promise + 200} style={{position: 'absolute', right: 140, bottom: 52, fontFamily: MONO, fontSize: 30, color: '#9AA0B4', textAlign: 'right', lineHeight: 1.4}}>
        Visual summary · DDIA 2nd ed.
        <br />
        Kleppmann &amp; Riccomini, O'Reilly
      </Reveal>
    </AbsoluteFill>
  );
};
