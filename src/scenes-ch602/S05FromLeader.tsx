import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Bar, Box, Chip, Layer, LoopPacket, S602, Wire, cues, lit} from './kit';

const EDITABLE = ['profile', 'address', 'cart', 'orders', 'reviews', 'settings'];

export const S05FromLeader: React.FC = () => {
  const c = cues(5);
  const frame = useCurrentFrame();
  const heavy = prog(frame, c.catch, 60);
  const leaderLoad = 0.25 + 0.7 * heavy;
  const folLoad = 0.7 - 0.55 * heavy;
  return (
    <S602 n={5} kicker="Read your writes · fix 1" title="Read your own data from the leader">
      <Layer>
        <Wire x1={400} y1={375} x2={556} y2={375} p={prog(frame, 10, 16)} color={C.ink} dots={0} />
        <Wire x1={1080} y1={340} x2={1276} y2={355} p={prog(frame, c.profile, 16)} color={C.amber} dots={0} />
        <Wire x1={1080} y1={420} x2={1276} y2={575} p={prog(frame, c.menu, 16)} color={C.blue} dots={0} />
      </Layer>
      <Box x={120} y={300} w={280} h={150} title="App" sub="Asha reads" color={C.ink} center bob={drift(frame, 0, 3)} />
      <Box x={560} y={280} w={520} h={200} title="Router" sub="whose data is this?" color={C.good} center s={spot(frame, c.fix1, 0.15)} bob={drift(frame, 1, 3)} />
      <Box
        x={1280}
        y={280}
        w={520}
        h={150}
        title="Leader"
        sub={heavy > 0.5 ? 'overloaded!' : 'Asha’s own data'}
        subColor={heavy > 0.5 ? C.bad : C.muted}
        color={heavy > 0.5 ? C.bad : C.amber}
        s={Math.max(spot(frame, c.profile, 0), spot(frame, c.catch + 40, 0))}
        bob={drift(frame, 2, 3)}
      />
      {['F1', 'F2', 'F3'].map((f, i) => (
        <Box key={f} x={1280 + i * 180} y={500} w={160} h={150} title={f} sub={heavy > 0.5 ? 'idle' : 'others'} color={C.blue} center p={prog(frame, c.menu + i * 10, 16)} s={spot(frame, c.menu, 0)} bob={drift(frame, 3 + i, 3)} />
      ))}
      {/* requests flowing */}
      <LoopPacket x1={400} y1={340} x2={560} y2={340} from={c.profile} period={80} color={C.amber} label="addr" />
      <LoopPacket x1={1080} y1={340} x2={1280} y2={355} from={c.profile + 40} period={80} color={C.amber} label="addr" />
      <LoopPacket x1={400} y1={420} x2={560} y2={420} from={c.menu} period={80} offset={0.5} color={C.blue} label="menu" />
      <LoopPacket x1={1080} y1={420} x2={1280} y2={575} from={c.menu + 40} period={80} offset={0.5} color={C.blue} label="menu" />
      {/* the rule */}
      <div style={{position: 'absolute', left: 120, top: 520, width: 1000, boxSizing: 'border-box', padding: '20px 28px', borderRadius: 24, backgroundColor: C.ink, color: '#fff', ...lit(frame, c.rule, c.catch, C.good).style}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 34, lineHeight: 1.45}}>
          <span style={{color: '#8FA8FF'}}>if</span> data.owner == current_user:
          <br />
          &nbsp;&nbsp;&nbsp;&nbsp;read from <span style={{color: '#FFB938'}}>leader</span>
          <br />
          <span style={{color: '#8FA8FF'}}>else</span>: read from <span style={{color: '#5FD39A'}}>any follower</span>
        </div>
      </div>
      <div style={{position: 'absolute', left: 1280, top: 680, width: 520, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, opacity: prog(frame, c.rule + 60, 16) * (1 - prog(frame, c.catch, 16))}}>
        no DB query needed: the app knows the owner
      </div>
      {/* the catch */}
      <div style={{position: 'absolute', left: 120, top: 760, width: 1680, height: 225, boxSizing: 'border-box', padding: '20px 28px', borderRadius: 26, backgroundColor: C.card, border: `4px solid ${heavy > 0.5 ? C.bad : C.line}`, opacity: prog(frame, c.profile + 60, 20)}}>
        <div style={{display: 'flex', gap: 40}}>
          <div style={{width: 760}}>
            {[
              {n: 'Leader load', v: leaderLoad, col: leaderLoad > 0.7 ? C.bad : C.amber},
              {n: 'Followers load', v: folLoad, col: C.blue},
            ].map((r, i) => (
              <div key={r.n} style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: i ? 22 : 6}}>
                <div style={{width: 290, fontFamily: MONO, fontWeight: 600, fontSize: 30}}>{r.n}</div>
                <div style={{position: 'relative', width: 440, height: 48}}>
                  <Bar x={0} y={0} w={440} h={48} v={r.v} color={r.col} label={`${Math.round(r.v * 100)}%`} />
                </div>
              </div>
            ))}
          </div>
          <div style={{flex: 1}}>
            <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, opacity: prog(frame, c.catch, 16)}}>Editable by the user:</div>
            <div style={{display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 10}}>
              {EDITABLE.map((t, i) => (
                <div key={t} style={{opacity: prog(frame, c.catch + 20 + i * 18, 12), transform: `translateY(${drift(frame, i, 2)}px)`}}>
                  <Chip color={C.ink} bg={C.amberSoft} size={30}>
                    {t}
                  </Chip>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 1260, top: 680, opacity: prog(frame, c.lost, 16), transform: `scale(${1 + 0.06 * spot(frame, c.lost, 0)})`}}>
        <Chip color="#fff" bg={C.bad} size={40}>
          read scaling: gone
        </Chip>
      </div>
    </S602>
  );
};
