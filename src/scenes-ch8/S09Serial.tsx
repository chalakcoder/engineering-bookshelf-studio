import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, prog} from '../common';
import {Box, M, Overlay, S8, T, Tag, cues, pulse} from './kit';

const COLS = [C.blue, C.amber, C.good, C.bad];

export const S09Serial: React.FC = () => {
  const c = cues(9);
  const f = useCurrentFrame();
  const laneP = prog(f, c.serial, 18);
  const rot = f > c.dead ? (f - c.dead) * 2 : 0;
  return (
    <S8 n={9} kicker="Serializable, ways 1 and 2" title="One at a time, or lock">
      {/* one-at-a-time lane */}
      <div style={{position: 'absolute', left: 120, top: 290, width: 1680, height: 130, opacity: laneP}}>
        <M color={C.good}>SERIALIZABLE = SAME RESULT AS RUNNING ONE AT A TIME</M>
        <div style={{position: 'absolute', left: 0, top: 50, width: 1680, height: 70, borderRadius: 35, backgroundColor: '#EEECE4', overflow: 'hidden'}}>
          {[0, 1, 2, 3].map((i) => {
            const x = (((f / 3 + i * 420) % 1680) + 1680) % 1680;
            return (
              <div key={i} style={{position: 'absolute', left: x - 90, top: 10, width: 180, height: 50, borderRadius: 25, backgroundColor: COLS[i], color: '#fff', fontFamily: MONO, fontWeight: 600, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                txn {i + 1}
              </div>
            );
          })}
        </div>
      </div>
      <div style={{position: 'absolute', left: 120, top: 445, display: 'flex', gap: 16, opacity: prog(f, c.ways)}}>
        <Tag color={C.blue} size={32}>1 · serial</Tag>
        <Tag color={C.amber} size={32}>2 · two-phase locking</Tag>
        <Tag color={C.muted} bg="#EEECE4" size={32}>3 · SSI (next)</Tag>
      </div>

      {/* 1. actual serial execution */}
      <Box x={120} y={510} w={820} h={450} at={c.one} next={c.twopl} color={C.blue} seed={0}>
        <T>Actual serial execution</T>
        <M style={{marginTop: 4}}>VoltDB · Redis · Datomic</M>
        <div style={{position: 'relative', height: 150, marginTop: 20}}>
          {[0, 1, 2, 3].map((i) => {
            const x = 380 - ((f / 2.5 + i * 95) % 380);
            return <div key={i} style={{position: 'absolute', left: x, top: 45, width: 80, height: 60, borderRadius: 12, backgroundColor: COLS[i], opacity: x < 10 ? 0 : 1}} />;
          })}
          <div style={{position: 'absolute', left: 470, top: 10, width: 280, height: 130, borderRadius: 18, border: `4px solid ${C.blue}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: C.blueSoft}}>
            <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: C.blue}}>1 thread</div>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.blue}}>no locks</div>
          </div>
        </div>
        <div style={{display: 'flex', gap: 14, marginTop: 20}}>
          <div style={{opacity: prog(f, c.ram)}}>
            <Tag color={C.good} size={32}>✓ data fits in RAM</Tag>
          </div>
          <div style={{opacity: prog(f, c.ram + 50)}}>
            <Tag color={C.bad} size={32}>✗ one CPU core</Tag>
          </div>
        </div>
      </Box>

      {/* 2. two-phase locking */}
      <Box x={980} y={510} w={820} h={450} at={c.twopl} color={C.amber} seed={1}>
        <T>Two-phase locking (2PL)</T>
        <M style={{marginTop: 4}}>readers and writers block each other</M>
        <div style={{display: 'flex', gap: 30, marginTop: 20, alignItems: 'center'}}>
          <div style={{display: 'flex', flexDirection: 'column', gap: 12, opacity: prog(f, c.twopl + 30)}}>
            <Tag color={C.good} size={30}>read + read → share</Tag>
            <Tag color={C.bad} size={30}>write + any → wait</Tag>
            <Tag color={C.muted} size={30}>release at commit</Tag>
          </div>
          <div style={{opacity: prog(f, c.dead), position: 'relative', width: 260, height: 240}}>
            <svg width={260} height={240} viewBox="0 0 260 240" style={{position: 'absolute', left: 0, top: 0}}>
              <g transform={`rotate(${rot} 130 120)`}>
                <path d="M 60 60 A 90 90 0 0 1 200 60" fill="none" stroke={C.bad} strokeWidth={6} />
                <polygon points="200,60 182,52 194,74" fill={C.bad} />
                <path d="M 200 180 A 90 90 0 0 1 60 180" fill="none" stroke={C.bad} strokeWidth={6} />
                <polygon points="60,180 78,188 66,166" fill={C.bad} />
              </g>
              <circle cx={50} cy={120} r={42} fill={C.blue} />
              <circle cx={210} cy={120} r={42} fill={C.amber} />
              <text x={50} y={131} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill="#fff">T1</text>
              <text x={210} y={131} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill="#fff">T2</text>
            </svg>
            <div style={{position: 'absolute', left: 0, top: 205, width: 260, textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.bad, opacity: 0.6 + 0.4 * pulse(f, 8)}}>deadlock</div>
          </div>
        </div>
      </Box>
      <Overlay>{null}</Overlay>
    </S8>
  );
};
