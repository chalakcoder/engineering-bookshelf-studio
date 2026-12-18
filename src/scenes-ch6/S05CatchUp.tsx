import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, drift, prog} from '../common';
import {Box, Cell, Cross, Layer, Mono, Packet, S6, Wire, cues, emph} from './kit';

export const S05CatchUp: React.FC = () => {
  const c = cues(5);
  const frame = useCurrentFrame();
  const eNew = emph(frame, c.new, c.snap);
  const eSnap = emph(frame, c.snap, c.pos);
  const ePos = emph(frame, c.pos, c.after);
  const eAfter = emph(frame, c.after, c.live);
  const eLive = emph(frame, c.live, c.crash);
  const eCrash = emph(frame, c.crash);
  const live = frame >= c.live;
  const applied = frame < c.after ? 0 : Math.floor((frame - c.after) / 30) + 1;
  const crashDown = prog(frame, c.crash + 10, 12) * (1 - prog(frame, c.crash + 90, 15));
  const fSub = live ? 'LIVE · streaming' : frame >= c.after ? `applying #${882 + Math.min(applied, 4)}` : frame >= c.snap + 60 ? 'snapshot loaded' : 'empty';
  return (
    <S6 n={5} kicker="Single-leader" title="Adding a follower, catching up">
      {/* the leader's log keeps growing */}
      <div style={{position: 'absolute', left: 120, top: 290}}>
        <Mono color={C.amber}>LEADER LOG</Mono>
        <div style={{display: 'flex', gap: 12, marginTop: 10}}>
          {Array.from({length: 10}).map((_, k) => {
            const at = k < 3 ? 0 : 60 + (k - 3) * 55;
            const isPos = k === 2;
            const col = isPos && frame >= c.pos ? C.amber : k > 2 && frame >= c.after + (k - 3) * 30 ? C.good : C.blue;
            return <Cell key={k} t={`#${880 + k}`} w={150} color={col} p={prog(frame, at, 14)} s={isPos ? ePos.s : 0} size={32} />;
          })}
        </div>
      </div>
      <div style={{position: 'absolute', left: 120 + 2 * 162, top: 410, width: 300, opacity: ePos.p, fontFamily: 'inherit'}}>
        <svg width={40} height={30} viewBox="0 0 40 30" style={{marginLeft: 55}}>
          <polygon points="20,0 40,30 0,30" fill={C.amber} />
        </svg>
        <Mono color={C.amber} style={{whiteSpace: 'nowrap'}}>snapshot position</Mono>
      </div>
      <Layer>
        <Wire x1={545} y1={580} x2={1370} y2={580} p={prog(frame, c.snap, 20)} color={live ? C.good : C.blue} dots={live ? 3 : 0} period={60} />
        <Wire x1={1380} y1={800} x2={560} y2={640} p={prog(frame, c.crash + 100, 18)} color={C.amber} dots={0} dash />
      </Layer>
      <Box x={120} y={500} w={420} h={170} color={C.amber} title="Leader" sub="keeps writing" titleSize={52} bob={drift(frame, 0, 3)} p={prog(frame, 0, 18)} />
      <Box
        x={1380}
        y={500}
        w={420}
        h={170}
        p={eNew.p}
        s={Math.max(eNew.s, eSnap.s * 0.5, eLive.s)}
        color={live ? C.good : C.blue}
        title="New follower"
        sub={fSub}
        subColor={live ? C.good : C.muted}
        bob={drift(frame, 1, 3)}
      />
      <div style={{position: 'absolute', left: 640, top: 500, width: 660, textAlign: 'center', opacity: prog(frame, c.new + 70, 15) * (1 - prog(frame, c.snap, 15))}}>
        <Mono color={C.bad} size={32}>copy the files? they change mid-copy ✗</Mono>
      </div>
      <Packet x1={560} y1={580} x2={1370} y2={580} at={c.snap + 5} len={55} color={C.blue} label="snapshot @ #882" />
      {[0, 1, 2, 3].map((k) => (
        <Packet key={k} x1={560} y1={580} x2={1370} y2={580} at={c.after + k * 30} len={45} color={C.good} label={`#${883 + k}`} />
      ))}
      <div style={{position: 'absolute', left: 640, top: 505, width: 700, textAlign: 'center', opacity: eAfter.p * (1 - eAfter.dim * 0.4)}}>
        <Mono color={C.good} size={32}>"send me everything after #882"</Mono>
      </div>

      {/* crash and catch-up */}
      <Box x={1380} y={740} w={420} h={170} p={eCrash.p} s={eCrash.s} color={crashDown > 0.5 ? C.bad : C.blue} title="Follower 2" sub={crashDown > 0.5 ? 'crashed' : frame >= c.crash + 90 ? 'back: after #885?' : 'at #885'} subColor={crashDown > 0.5 ? C.bad : C.muted} />
      <Cross x={1770} y={750} size={70} p={crashDown} />
      <Packet x1={1370} y1={800} x2={560} y2={640} at={c.crash + 110} len={50} color={C.amber} label="after #885?" />
      <div
        style={{
          position: 'absolute',
          left: 120,
          top: 760,
          width: 900,
          boxSizing: 'border-box',
          padding: '20px 30px',
          borderRadius: 24,
          backgroundColor: C.ink,
          color: '#fff',
          opacity: prog(frame, c.crash + 150, 18),
        }}
      >
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44}}>Leader keeps its log</div>
        <div style={{fontSize: 36, color: '#C8CCD8', marginTop: 6}}>until every follower has it</div>
      </div>
    </S6>
  );
};
