import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Fact, HEAD, MONO, S401, cues, prog} from './kit';

const N = 16;
const BW = 54;
const JUMPS = [3, 12, 6, 14, 1, 9, 4, 15, 7, 0, 11, 5];

const Track: React.FC<{y: number; label: string; color: string; head: number; filled: (i: number) => boolean; hot: number; p: number; note: string}> = ({y, label, color, head, filled, hot, p, note}) => (
  <div style={{position: 'absolute', left: 120, top: y, width: 1000, opacity: p}}>
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
      <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44, color}}>{label}</div>
      <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>{note}</div>
    </div>
    <div style={{position: 'relative', display: 'flex', gap: 8, marginTop: 14}}>
      {Array.from({length: N}).map((_, i) => (
        <div key={i} style={{width: BW, height: 58, borderRadius: 8, boxSizing: 'border-box', border: `3px solid ${i === hot ? color : C.line}`, backgroundColor: filled(i) ? color : '#fff', opacity: filled(i) ? 0.85 : 1}} />
      ))}
      {/* the disk head */}
      <div style={{position: 'absolute', left: head * (BW + 8) + BW / 2 - 14, top: 64, width: 0, height: 0, borderLeft: '14px solid transparent', borderRight: '14px solid transparent', borderBottom: `24px solid ${C.ink}`}} />
    </div>
  </div>
);

export const S08WhyAppend: React.FC = () => {
  const c = cues(8);
  const frame = useCurrentFrame();
  const t = Math.max(0, frame - c.seq);
  // random: the head jumps between scattered blocks, with a slow travel between them
  const step = Math.floor(t / 34) % JUMPS.length;
  const from = JUMPS[(step + JUMPS.length - 1) % JUMPS.length];
  const to = JUMPS[step];
  const tt = Math.min(1, (t % 34) / 24);
  const rHead = frame < c.seq ? 3 : from + (to - from) * tt;
  const rFilled = (i: number) => JUMPS.slice(0, Math.min(JUMPS.length, Math.floor(t / 34) + 1)).includes(i) && frame >= c.seq;
  // sequential: steady, fills in order and loops
  const sPos = frame < c.seq ? 0 : ((t / 8) % (N + 4));
  const sHead = Math.min(N - 1, sPos);
  const sFilled = (i: number) => frame >= c.seq && i < sPos;
  return (
    <S401 n={8} kicker="Design choice" title="Why append-only?">
      <Track y={290} label="Overwrite in place" color={C.bad} head={rHead} filled={rFilled} hot={to} p={prog(frame, 0, 18)} note="random I/O: head jumps" />
      <Track y={450} label="Append to a log" color={C.good} head={sHead} filled={sFilled} hot={Math.floor(sHead)} p={prog(frame, 20, 18)} note="sequential I/O" />
      <Fact x={1180} y={300} w={620} h={260} at={c.ssd} next={c.safe} color={C.blue} title="SSDs prefer it too" line={'sequential = whole blocks\nfilled and erased\n(the full story: Part 2)'} seed={1} />
      {/* reasons */}
      <Fact x={120} y={630} w={540} h={150} at={c.seq} next={c.limits} color={C.good} title="1 · Fast" line="sequential writes" seed={2} />
      <Fact x={690} y={630} w={540} h={150} at={c.safe} next={c.limits} color={C.good} title="2 · Crash-safe" line="no half-new value" seed={3} />
      <Fact x={1260} y={630} w={540} h={150} at={c.frag} next={c.limits} color={C.good} title="3 · No fragments" line="merges keep files tight" seed={4} />
      {/* limits */}
      <Fact x={120} y={810} w={820} h={160} at={c.limits} color={C.bad} title="Limit: keys must fit in RAM" size={42} seed={5} />
      <Fact x={980} y={810} w={820} h={160} at={c.range} color={C.bad} title="Limit: slow range queries" line="10000–20000 → 10,001 lookups" size={42} seed={6} />
    </S401>
  );
};
