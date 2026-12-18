import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Box, Chip, Cross, Layer, LoopPacket, S602, Slot, Wire, cues, lit} from './kit';

const USERS = [
  {n: 'asha', to: 0},
  {n: 'ravi', to: 2},
  {n: 'meera', to: 1},
];
const REPS = [
  {n: 'F1', pos: 2005},
  {n: 'F2', pos: 1999},
  {n: 'F3', pos: 2007},
];
const RY = (i: number) => 540 + i * 150;
const UY = (i: number) => 560 + i * 150;

export const S11Pin: React.FC = () => {
  const c = cues(11);
  const frame = useCurrentFrame();
  const hp = prog(frame, c.hash, 18);
  const calc = prog(frame, c.calc, 18);
  const fail = prog(frame, c.fail, 14);
  const careful = prog(frame, c.careful, 18);
  const ashaTo = fail > 0.5 ? 1 : 0;
  return (
    <S602 n={11} kicker="Monotonic reads · fix" title="Pin each user to one replica">
      {/* the promise */}
      <div style={{position: 'absolute', left: 120, top: 280, width: 820, height: 210, boxSizing: 'border-box', padding: '18px 26px', borderRadius: 26, backgroundColor: C.card, border: `4px solid ${C.good}`, ...lit(frame, 0, c.hash, C.good).style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44}}>Never older than what you saw</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 18}}>
          {[
            {t: '#2005', col: C.good, at: 60},
            {t: '#2005', col: C.good, at: 100},
            {t: '#2007', col: C.good, at: 140},
            {t: '#1999', col: C.bad, at: 190},
          ].map((s, i) => (
            <React.Fragment key={i}>
              {i > 0 && <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.muted, opacity: prog(frame, s.at, 12)}}>→</div>}
              <div style={{opacity: prog(frame, s.at, 14)}}>
                <Slot t={s.t} w={130} color={s.col} strike={i === 3} />
              </div>
            </React.Fragment>
          ))}
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.bad, opacity: prog(frame, 200, 12)}}>✗</div>
        </div>
      </div>
      {/* the ladder */}
      <div style={{position: 'absolute', left: 980, top: 280, width: 820, height: 210, ...lit(frame, c.ladder, c.hash, C.blue).style}}>
        {[
          {t: 'Eventual', h: 70, col: C.muted},
          {t: 'Monotonic', h: 130, col: C.good},
          {t: 'Strong', h: 190, col: C.ink},
        ].map((s, i) => (
          <div
            key={s.t}
            style={{
              position: 'absolute',
              left: i * 275,
              bottom: 0,
              width: 265,
              height: s.h * prog(frame, c.ladder + i * 25, 20),
              borderRadius: 18,
              backgroundColor: i === 1 ? C.good : '#fff',
              border: `4px solid ${s.col}`,
              boxSizing: 'border-box',
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'center',
              paddingTop: 10,
              overflow: 'hidden',
              transform: `scale(${1 + (i === 1 ? 0.05 * spot(frame, c.ladder + 60, 0.2) : 0)})`,
            }}
          >
            <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 36, color: i === 1 ? '#fff' : s.col, whiteSpace: 'nowrap'}}>{s.t}</div>
          </div>
        ))}
      </div>
      {/* hashing */}
      <Layer>
        {USERS.map((u, i) => (
          <Wire key={u.n} x1={420} y1={UY(i) + 50} x2={556} y2={750} p={hp} color={i === 0 ? C.amber : C.line} dots={0} />
        ))}
        {USERS.map((u, i) => {
          const to = i === 0 ? ashaTo : u.to;
          return <Wire key={u.n + 'r'} x1={1080} y1={750} x2={1296} y2={RY(to) + 65} p={prog(frame, c.calc + i * 20, 16)} color={i === 0 ? (careful > 0.5 ? C.bad : C.amber) : C.line} dots={0} />;
        })}
      </Layer>
      {USERS.map((u, i) => (
        <div key={u.n} style={{position: 'absolute', left: 120, top: UY(i), width: 300, height: 100, boxSizing: 'border-box', borderRadius: 20, backgroundColor: i === 0 ? C.amberSoft : C.card, border: `4px solid ${i === 0 ? C.amber : C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 36, opacity: prog(frame, c.hash + i * 15, 16), transform: `translateY(${drift(frame, i, 3)}px)`}}>
          user: {u.n}
        </div>
      ))}
      <div style={{position: 'absolute', left: 560, top: 620, width: 520, height: 260, boxSizing: 'border-box', padding: '20px 26px', borderRadius: 26, backgroundColor: C.ink, color: '#fff', opacity: hp, transform: `scale(${1 + 0.03 * spot(frame, c.hash, 0)})`}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#9AA0B4'}}>router</div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 42, marginTop: 4}}>hash(user) → replica</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 34, color: '#FFB938', marginTop: 16, opacity: calc}}>hash(asha) → {fail > 0.5 ? 'F2?' : 'F1'}</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#9AA0B4', marginTop: 6, opacity: calc}}>same user, same replica</div>
      </div>
      {REPS.map((r, i) => {
        const bad = i === 1 && careful > 0.5;
        return (
          <Box
            key={r.n}
            x={1300}
            y={RY(i)}
            w={500}
            h={130}
            title={`${r.n} @ #${r.pos}`}
            sub={i === 0 && fail > 0.5 ? 'down' : bad ? 'behind what Asha saw!' : i === ashaTo && calc > 0.5 ? 'all of Asha’s reads' : 'replica'}
            subColor={bad || (i === 0 && fail > 0.5) ? C.bad : C.muted}
            color={bad ? C.bad : i === 0 ? C.amber : C.blue}
            p={prog(frame, c.hash + 20 + i * 12, 16)}
            s={i === ashaTo ? Math.max(spot(frame, c.calc + 30, 0), spot(frame, c.careful, 0)) : 0}
            dim={i === 0 ? fail : 0}
            bob={drift(frame, i + 3, 3)}
          />
        );
      })}
      <Cross x={1770} y={RY(0) + 20} size={70} p={fail} />
      <LoopPacket x1={1080} y1={750} x2={1300} y2={RY(ashaTo) + 65} from={c.calc + 40} period={80} color={careful > 0.5 ? C.bad : C.amber} label="asha" />
      <div style={{position: 'absolute', left: 560, top: 905, opacity: careful, transform: `scale(${1 + 0.05 * spot(frame, c.careful + 40, 0)})`}}>
        <Chip color="#fff" bg={C.bad} size={34}>
          reroute only to a replica ≥ #2005
        </Chip>
      </div>
    </S602>
  );
};
