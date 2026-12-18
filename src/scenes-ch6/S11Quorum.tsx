import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog} from '../common';
import {Box, Chip, Cross, Layer, Packet, S6, Wire, cues, emph} from './kit';

const RY = [300, 500, 700];

export const S11Quorum: React.FC = () => {
  const c = cues(11);
  const frame = useCurrentFrame();
  const eNone = emph(frame, c.none, c.write);
  const eW = emph(frame, c.write, c.read);
  const eR = emph(frame, c.read, c.overlap);
  const eO = emph(frame, c.overlap, c.repair);
  const eRep = emph(frame, c.repair, c.not);
  const eNot = emph(frame, c.not);
  const r3down = prog(frame, c.write, 12) * (1 - prog(frame, c.read, 15));
  const repaired = frame >= c.repair + 60;
  const ver = (i: number) => {
    if (frame < c.write + 40) return 'v6';
    if (i === 2) return repaired ? 'v7 (repaired)' : frame >= c.read ? 'v6 (stale)' : 'down';
    return 'v7';
  };
  // continuous: a write fans out every 100 frames after the repair
  const cyc = frame > c.repair + 90 ? ((frame - c.repair - 90) % 100) / 100 : -1;
  return (
    <S6 n={11} kicker="Leaderless" title="No leader: quorums">
      <Layer>
        {RY.map((y, i) => (
          <Wire key={y} x1={380} y1={575} x2={690} y2={y + 75} p={prog(frame, 20 + i * 8, 16)} color={C.ink} dots={0} opacity={0.6} />
        ))}
      </Layer>
      <Box x={120} y={500} w={260} h={150} p={eNone.p} s={Math.max(eNone.s, eW.s * 0.5, eR.s * 0.5)} color={C.ink} title="Client" sub="no leader" bob={drift(frame, 0, 3)} />
      {RY.map((y, i) => {
        const bad = i === 2 && (r3down > 0.5 || (frame >= c.read && !repaired));
        return (
          <React.Fragment key={y}>
            <Box x={700} y={y} w={380} h={150} p={prog(frame, 10 + i * 8, 18)} s={i === 2 ? eRep.s : eW.s} color={bad ? C.bad : C.good} title={`Replica ${i + 1}`} sub={ver(i)} subColor={bad ? C.bad : C.muted} bob={drift(frame, i + 1, 3)} />
            {cyc >= 0 && <div style={{position: 'absolute', left: 380 + 310 * cyc, top: 575 + (y + 75 - 575) * cyc, width: 22, height: 22, borderRadius: 11, backgroundColor: C.blue, transform: 'translate(-50%,-50%)'}} />}
          </React.Fragment>
        );
      })}
      <Cross x={1060} y={712} size={70} p={r3down} />
      {RY.map((y, i) => (
        <Packet key={`w${y}`} x1={390} y1={575} x2={690} y2={y + 75} at={c.write + 5} len={35} color={C.blue} label="v7" />
      ))}
      {[0, 1].map((i) => (
        <Packet key={`a${i}`} x1={690} y1={RY[i] + 100} x2={390} y2={600} at={c.write + 55 + i * 10} len={30} color={C.good} label="OK" />
      ))}
      <div style={{position: 'absolute', left: 120, top: 680, opacity: prog(frame, c.write + 90, 15) * (1 - prog(frame, c.read, 15))}}>
        <Chip color={C.good} bg={C.goodSoft} size={34}>2 OKs ≥ w ✓</Chip>
      </div>
      <Packet x1={690} y1={RY[1] + 75} x2={390} y2={560} at={c.read + 20} len={35} color={C.good} label="v7" />
      <Packet x1={690} y1={RY[2] + 75} x2={390} y2={600} at={c.read + 30} len={35} color={C.bad} label="v6" />
      <div style={{position: 'absolute', left: 120, top: 680, opacity: prog(frame, c.read + 70, 15) * (1 - prog(frame, c.repair, 15))}}>
        <Chip color={C.blue} bg={C.blueSoft} size={34}>newest (v7) wins</Chip>
      </div>
      <Packet x1={390} y1={600} x2={690} y2={RY[2] + 75} at={c.repair + 20} len={40} color={C.amber} label="read repair: v7" />

      {/* quorum overlap */}
      <div style={{position: 'absolute', left: 1160, top: 290, width: 640, opacity: eO.p, transform: `scale(${1 + eO.s * 0.03})`, transformOrigin: 'left top'}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 60}}>
          w + r {'>'} n
        </div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.muted, marginTop: 4}}>n = 5 · w = 3 · r = 3</div>
        <div style={{display: 'flex', gap: 14, marginTop: 22}}>
          {[0, 1, 2, 3, 4].map((k) => {
            const inW = k < 3;
            const inR = k >= 2;
            const both = inW && inR;
            const pulse = both ? 1 + 0.08 * Math.sin(frame / 8) : 1;
            return (
              <div
                key={k}
                style={{
                  width: 100,
                  height: 100,
                  borderRadius: 18,
                  boxSizing: 'border-box',
                  backgroundColor: both ? C.good : inW ? C.blueSoft : C.amberSoft,
                  border: `6px solid ${both ? C.good : inW ? C.blue : C.amber}`,
                  transform: `scale(${pulse})`,
                  opacity: prog(frame, c.overlap + k * 8, 12),
                }}
              />
            );
          })}
        </div>
        <div style={{display: 'flex', gap: 24, marginTop: 14, fontFamily: MONO, fontWeight: 600, fontSize: 30}}>
          <span style={{color: C.blue}}>write set</span>
          <span style={{color: C.good}}>overlap</span>
          <span style={{color: C.amber}}>read set</span>
        </div>
      </div>
      <div style={{position: 'absolute', left: 1160, top: 640, display: 'flex', flexDirection: 'column', gap: 12, alignItems: 'flex-start'}}>
        {['Read repair', 'Hinted handoff', 'Anti-entropy'].map((t, i) => (
          <Chip key={t} color={C.ink} bg={C.amberSoft} size={34} style={{opacity: prog(frame, c.repair + i * 40, 15) * (1 - eRep.dim * 0.3)}}>
            {t}
          </Chip>
        ))}
      </div>
      <div
        style={{
          position: 'absolute',
          left: 120,
          top: 880,
          width: 1680,
          boxSizing: 'border-box',
          padding: '20px 34px',
          borderRadius: 24,
          backgroundColor: C.ink,
          color: '#fff',
          fontFamily: HEAD,
          fontWeight: 700,
          fontSize: 46,
          opacity: eNot.p,
          transform: `translateY(${(1 - eNot.p) * 40}px)`,
        }}
      >
        Quorums make stale reads <span style={{color: '#FFB938'}}>rarer</span>, not impossible
      </div>
    </S6>
  );
};
