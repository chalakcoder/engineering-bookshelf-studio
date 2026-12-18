import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Box, Chip, Cross, Packet, S602, cues, lit, pulse} from './kit';

const X0 = 360; // last write
const X1 = 1060; // +1 minute
const XE = 1760;
const TY = 560;
const lin = (f: number, a: number, len: number) => Math.max(0, Math.min(1, (f - a) / len));

export const S06Window: React.FC = () => {
  const c = cues(6);
  const frame = useCurrentFrame();
  const win = prog(frame, c.window, 30);
  const aft = prog(frame, c.after, 30);
  const cur = X0 + (XE - 40 - X0) * lin(frame, c.window + 20, c.monitor + 120 - c.window);
  const reads = [] as {x: number; at: number}[];
  for (let at = c.window + 40; at < c.guess + 200; at += 55) {
    const x = X0 + (XE - 40 - X0) * lin(at, c.window + 20, c.monitor + 120 - c.window);
    reads.push({x, at});
  }
  const mon = prog(frame, c.monitor, 18);
  const guess = prog(frame, c.guess, 20);
  return (
    <S602 n={6} kicker="Read your writes · fix 2" title="A time window after each write">
      <div style={{position: 'absolute', left: 120, top: 280, width: 560, height: 150, boxSizing: 'border-box', padding: '16px 24px', borderRadius: 22, backgroundColor: C.ink, color: '#fff', ...lit(frame, c.stamp, c.window, C.amber).style}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#9AA0B4'}}>Asha’s session</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 36, marginTop: 8}}>
          last_write = <span style={{color: '#FFB938'}}>10:00:00</span>
        </div>
      </div>
      <Box x={760} y={280} w={400} h={140} title="Leader" sub="fresh, but busy" color={C.amber} center bob={drift(frame, 0, 3)} s={spot(frame, c.window, 0)} />
      <div style={{position: 'absolute', left: 1240, top: 280, width: 560, height: 150, boxSizing: 'border-box', padding: '16px 24px', borderRadius: 22, backgroundColor: C.card, border: `4px solid ${C.line}`, ...lit(frame, c.window + 40, c.monitor, C.amber).style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, lineHeight: 1.15}}>
          now − last_write &lt; 60 s
          <br />
          <span style={{color: C.amber}}>→ leader</span>, else <span style={{color: C.blue}}>follower</span>
        </div>
      </div>
      {/* timeline */}
      <div style={{position: 'absolute', left: X0, top: TY - 60, width: (X1 - X0) * win, height: 120, borderRadius: 18, backgroundColor: C.amberSoft, border: win > 0 ? `4px solid ${C.amber}` : undefined, boxSizing: 'border-box'}} />
      <div style={{position: 'absolute', left: X1, top: TY - 60, width: (XE - X1) * aft, height: 120, borderRadius: 18, backgroundColor: C.goodSoft, border: aft > 0 ? `4px solid ${C.good}` : undefined, boxSizing: 'border-box'}} />
      <div style={{position: 'absolute', left: 160, top: TY - 4, width: (XE - 160) * prog(frame, 10, 40), height: 8, borderRadius: 4, backgroundColor: C.ink}} />
      <div style={{position: 'absolute', left: X0 + 20, top: TY - 54, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.amber, opacity: win}}>1 min: read from leader</div>
      <div style={{position: 'absolute', left: X1 + 20, top: TY - 54, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.good, opacity: aft}}>after: followers are fine</div>
      {[
        {x: X0, t: '10:00:00', at: c.stamp},
        {x: X1, t: '10:01:00', at: c.window},
      ].map((m) => (
        <div key={m.t} style={{position: 'absolute', left: m.x - 90, top: TY + 66, width: 180, textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.ink, opacity: prog(frame, m.at, 16)}}>
          {m.t}
        </div>
      ))}
      <div style={{position: 'absolute', left: X0 - 20, top: TY - 20, width: 40, height: 40, borderRadius: 20, backgroundColor: C.amber, opacity: prog(frame, c.stamp, 14), boxShadow: `0 0 0 ${10 * pulse(frame, c.stamp, 45)}px ${C.amber}44`}} />
      {/* "now" cursor and reads */}
      {frame >= c.window + 20 && <div style={{position: 'absolute', left: cur - 3, top: TY - 80, width: 6, height: 160, backgroundColor: C.ink, opacity: 1 - guess * 0.6}} />}
      {reads.map((r) => {
        const toLeader = r.x < X1;
        return <Packet key={r.at} x1={r.x} y1={TY - 70} x2={toLeader ? 960 : Math.round(r.at / 55) % 2 ? 960 : 370} y2={toLeader ? 430 : 790} at={r.at} len={28} color={toLeader ? C.amber : C.blue} label="read" />;
      })}
      {/* followers with lag monitoring */}
      {[
        {n: 'F1', lag: '0.3 s'},
        {n: 'F2', lag: '0.8 s'},
        {n: 'F3', lag: '75 s'},
      ].map((f, i) => {
        const bad = i === 2 && mon > 0.5;
        return (
          <Box key={f.n} x={120 + i * 590} y={800} w={500} h={170} title={f.n} sub={mon > 0.3 ? `lag ${f.lag}${bad ? ' → no reads' : ''}` : 'serves reads'} subColor={bad ? C.bad : C.muted} color={bad ? C.bad : C.blue} p={prog(frame, c.after + i * 12, 16)} s={i === 2 ? spot(frame, c.monitor + 30, 0) : 0} dim={bad ? 0.3 : 0} bob={drift(frame, i + 2, 3)} />
        );
      })}
      <Cross x={1770} y={820} size={70} p={prog(frame, c.monitor + 60, 14)} />
      {/* it's a guess */}
      <div style={{position: 'absolute', left: X1, top: TY + 120, width: 420 * guess, height: 14, borderRadius: 7, backgroundColor: C.bad}} />
      <div style={{position: 'absolute', left: X1 - 30, top: TY + 150, opacity: guess, transform: `scale(${1 + 0.05 * spot(frame, c.guess, 0)})`, zIndex: 2}}>
        <Chip color="#fff" bg={C.bad} size={34}>
          lag &gt; 1 min? stale again. It’s a guess.
        </Chip>
      </div>
    </S602>
  );
};
