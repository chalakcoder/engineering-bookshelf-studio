import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Bar, Box, Chip, Cross, Packet, Panel, Rep, S604, Verdict, cues, lit, pulse, tick} from './kit';

const RX = [120, 500, 880];

export const S11StaleRestore: React.FC = () => {
  const c = cues(11);
  const frame = useCurrentFrame();
  const dead = prog(frame, 70, 12) * (1 - prog(frame, 200, 12));
  const restored = frame >= 220;
  const n8 = restored ? 1 : 2;
  const rp = prog(frame, c.monitor, 18);
  const days = tick(frame, c.repaironly + 30, 100, 1, 41);
  const topDim = prog(frame, c.monitor, 20) * 0.3;
  return (
    <S604 n={11} kicker="Where quorums break · 4" title="Stale restore, and measuring lag">
      <div style={{opacity: 1 - topDim}}>
        {[0, 1, 2].map((i) => {
          const v = i === 0 ? 8 : i === 1 ? (restored ? 7 : 8) : 7;
          return (
            <Rep
              key={i}
              x={RX[i]}
              y={300}
              w={340}
              h={150}
              name={`R${i + 1}`}
              v={i === 1 && dead > 0.5 ? null : v}
              vs={i === 1 ? spot(frame, 220, 0.1) : 0}
              status={i === 1 ? (dead > 0.5 ? 'disk failed' : restored ? 'restored' : 'replica') : 'replica'}
              statusColor={i === 1 && (dead > 0.5 || restored) ? C.bad : C.muted}
              down={i === 1 ? dead : 0}
              color={v === 8 ? C.good : C.blue}
              p={prog(frame, 6 + i * 8, 18)}
              s={i === 0 ? spot(frame, c.count, 0.15) : i === 1 ? spot(frame, 70, 0.1) : 0}
              bob={drift(frame, i, 2)}
            />
          );
        })}
        <Cross x={820} y={310} size={70} p={dead} />
        <Box x={500} y={490} w={340} h={130} title="Backup" sub="old copy: v7" color={C.muted} titleSize={44} p={prog(frame, 130, 16)} bob={drift(frame, 4, 2)} />
        <Packet x1={670} y1={490} x2={670} y2={455} at={170} len={40} color={C.muted} label="v7" />
        <div style={{position: 'absolute', left: 1260, top: 300, width: 540, height: 150, boxSizing: 'border-box', borderRadius: 24, backgroundColor: C.ink, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 34px', opacity: prog(frame, 40, 16), transform: `scale(${1 + 0.05 * spot(frame, c.count, 0.1)})`}}>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 34, color: '#C8CCD8'}}>nodes with v8</div>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 96, color: n8 < 2 ? '#FF8A80' : '#5FD39A', lineHeight: 1}}>{n8}</div>
        </div>
        <Verdict x={1260} y={480} p={prog(frame, c.count + 60, 16)} color={C.bad} s={spot(frame, c.count + 60, 0.1)} size={38}>
          1 &lt; w = 2 → guarantee gone
        </Verdict>
        <div style={{position: 'absolute', left: 120, top: 480, ...lit(frame, c.rebal, c.monitor, C.amber).style}}>
          <div style={{width: 330, fontFamily: HEAD, fontWeight: 700, fontSize: 36, lineHeight: 1.15, color: C.ink, backgroundColor: C.amberSoft, border: `4px solid ${C.amber}`, borderRadius: 18, padding: '10px 18px'}}>Rebalancing: which n nodes hold it?</div>
        </div>
      </div>
      {/* R2's history, until the staleness panel takes over */}
      <div style={{position: 'absolute', left: 120, top: 700, width: 1680, height: 250, boxSizing: 'border-box', borderRadius: 28, border: `4px solid ${C.line}`, backgroundColor: 'rgba(255,255,255,0.55)', opacity: prog(frame, 30, 18) * (1 - prog(frame, c.monitor - 20, 18))}}>
        <div style={{position: 'absolute', left: 30, top: 20, fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.muted}}>R2's story</div>
        <div style={{position: 'absolute', left: 30, top: 90, display: 'flex', alignItems: 'center', gap: 22}}>
          {[
            {t: 'had v7', at: 30, col: C.blue},
            {t: 'got v8 ✓', at: 50, col: C.good},
            {t: 'disk dies', at: 75, col: C.bad},
            {t: 'restore backup', at: 150, col: C.muted},
            {t: 'back to v7 ✕', at: 225, col: C.bad},
          ].map((st, k) => (
            <React.Fragment key={st.t}>
              {k > 0 && <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: C.muted, opacity: prog(frame, st.at, 12)}}>→</div>}
              <div style={{opacity: prog(frame, st.at, 14), transform: `scale(${1 + 0.08 * spot(frame, st.at, 0)})`}}>
                <Chip color="#fff" bg={st.col} size={38}>
                  {st.t}
                </Chip>
              </div>
            </React.Fragment>
          ))}
        </div>
        <div style={{position: 'absolute', left: 30, top: 180, fontFamily: HEAD, fontWeight: 700, fontSize: 38, color: C.bad, opacity: prog(frame, c.count + 100, 16)}}>a write that met w = 2 now lives on 1 node</div>
      </div>
      {/* measuring staleness */}
      <Panel x={120} y={680} w={1680} h={310} label="HOW STALE IS IT?" color={C.blue} p={rp} s={spot(frame, c.monitor, 0.1)} />
      <div style={{position: 'absolute', left: 160, top: 712, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, opacity: prog(frame, c.lead, 16)}}>leader-based</div>
      <Bar x={160} y={760} w={720} v={0.9} color={C.amberSoft} h={54} label="leader   #1045" opacity={prog(frame, c.lead + 10, 16)} />
      <Bar x={160} y={826} w={720} v={0.72} color={C.blueSoft} h={54} label="follower #1042" opacity={prog(frame, c.lead + 30, 16)} />
      <Verdict x={160} y={900} p={prog(frame, c.lead + 60, 16)} color={C.good} size={36} s={spot(frame, c.lead + 60, 0.1)}>
        lag = 3 entries ✓
      </Verdict>
      <div style={{position: 'absolute', left: 960, top: 712, width: 800, opacity: prog(frame, c.noorder, 18)}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>leaderless</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 14}}>
          {['R1', 'R2', 'R3'].map((r, k) => (
            <div key={r} style={{display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px', borderRadius: 14, border: `3px solid ${C.line}`, backgroundColor: '#fff', transform: `translateY(${drift(frame, k * 3, 6)}px)`}}>
              <span style={{fontFamily: MONO, fontWeight: 600, fontSize: 30}}>{r}</span>
              <span style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.bad}}>?</span>
            </div>
          ))}
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: C.bad, opacity: 0.6 + 0.4 * pulse(frame, c.noorder + 30, 50)}}>no log → lag = ?</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 960, top: 880, width: 800, ...lit(frame, c.repaironly, undefined, C.bad).style}}>
        <Chip color={C.bad} bg={C.badSoft} size={34}>
          read repair only: cold key stale {days} days
        </Chip>
      </div>
    </S604>
  );
};
