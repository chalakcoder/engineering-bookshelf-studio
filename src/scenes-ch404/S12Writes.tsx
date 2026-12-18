import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Cross, Fact, HEAD, Layer, LoopPacket, MONO, Packet, S404, Wire, Zone, cues, drift, prog, spot} from './kit';

const COLS = ['date', 'city', 'stat', 'amt', 'id'];
const MEM = [
  {t: '2001 · Wed · Pune', at: 0},
  {t: '2002 · Wed · Delhi', at: 40},
  {t: '2003 · Wed · Mumbai', at: 80},
];

const Strip: React.FC<{x: number; y: number; h: number; label?: string; color: string; p?: number; flash?: number; fresh?: boolean}> = ({x, y, h, color, p = 1, flash = 0, fresh}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: p, transform: `translateY(${(1 - p) * 30}px)`}}>
      <div
        style={{
          width: 64,
          height: h,
          boxSizing: 'border-box',
          borderRadius: 12,
          border: `4px solid ${flash > 0.05 ? C.bad : color}`,
          backgroundImage: `repeating-linear-gradient(180deg, ${color}55 0 18px, ${color}22 18px 36px)`,
          backgroundPositionY: fresh ? frame * 0.6 : 0,
          boxShadow: flash > 0.02 ? `0 0 0 ${8 * flash}px ${C.bad}55` : undefined,
        }}
      />
    </div>
  );
};

export const S12Writes: React.FC = () => {
  const c = cues(12);
  const frame = useCurrentFrame();
  const flash = frame >= c.ins + 60 && frame < c.mem ? 0.5 + 0.5 * Math.sin((frame - c.ins) / 5) : 0;
  const memP = prog(frame, c.mem, 18);
  const mergeP = prog(frame, c.merge, 20);
  const fresh = prog(frame, c.merge + 50, 24);
  const bothP = prog(frame, c.both, 18);
  const memRows = frame < c.mem ? 0 : MEM.filter((m) => frame >= c.mem + 20 + m.at).length;
  const drained = frame >= c.merge + 40;
  return (
    <S404 n={12} kicker="Writes" title="Writing into a column store">
      {/* the new order */}
      <div
        style={{
          position: 'absolute',
          left: 120,
          top: 290,
          width: 780,
          height: 110,
          boxSizing: 'border-box',
          borderRadius: 20,
          backgroundColor: C.card,
          border: `4px solid ${C.amber}`,
          borderLeft: `14px solid ${C.amber}`,
          padding: '10px 22px',
          opacity: prog(frame, 0, 16),
          transform: `translateY(${drift(frame, 0, 2)}px) scale(${1 + 0.03 * spot(frame, c.ins, 0)})`,
        }}
      >
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>new order arrives</div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44}}>2001 · Wed · Pune · ₹240</div>
      </div>
      {/* query box */}
      <div
        style={{
          position: 'absolute',
          left: 960,
          top: 290,
          width: 840,
          height: 110,
          boxSizing: 'border-box',
          borderRadius: 20,
          backgroundColor: frame < c.both ? 'transparent' : '#1C2130',
          border: frame < c.both ? `4px dashed ${C.muted}` : `4px solid ${C.blue}`,
          padding: '10px 22px',
          opacity: frame < c.both ? 0.35 : bothP,
        }}
      >
        {frame >= c.both && (
          <>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#9AA0B4'}}>dashboard query reads both</div>
            <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: '#fff'}}>RAM + column files</div>
          </>
        )}
      </div>

      {/* RAM */}
      <Zone x={120} y={450} w={780} h={270} label="RAM · sorted row store" color={frame >= c.mem ? C.good : C.muted} p={frame < c.mem ? 0.4 : 1} />
      <div style={{position: 'absolute', left: 150, top: 480, display: 'flex', flexDirection: 'column', gap: 10}}>
        {MEM.map((m, i) => {
          const refill = frame >= c.merge + 100;
          const shown = refill ? frame >= c.merge + 100 + i * 70 : i < memRows;
          const gone = drained && !refill ? prog(frame, c.merge + 40, 20) : 0;
          return (
            <div
              key={m.t}
              style={{
                width: 720,
                height: 62,
                boxSizing: 'border-box',
                borderRadius: 12,
                border: shown ? `3px solid ${C.good}` : `3px dashed ${C.muted}`,
                borderLeft: shown ? `10px solid ${C.good}` : undefined,
                backgroundColor: shown ? C.goodSoft : 'transparent',
                fontFamily: MONO,
                fontWeight: 600,
                fontSize: 32,
                display: 'flex',
                alignItems: 'center',
                paddingLeft: 16,
                opacity: shown ? (1 - gone) * memP : 0.35,
                transform: `translateX(${gone * 120}px)`,
              }}
            >
              {shown ? (refill ? m.t.replace('200', '201') : m.t) : ''}
            </div>
          );
        })}
      </div>

      {/* DISK */}
      <Zone x={960} y={450} w={840} h={540} label="DISK · column files" color={C.blue} p={prog(frame, 0, 18)} />
      {COLS.map((col, j) => (
        <Strip key={col} x={1420 + j * 76} y={500} h={330} label={col} color={C.blue} flash={flash} p={prog(frame, 6 + j * 4, 14)} />
      ))}
      <div style={{position: 'absolute', left: 1420, top: 880, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>sorted + compressed</div>
      {COLS.map((col, j) => (
        <Strip key={col} x={1000 + j * 66} y={500} h={330} label={col} color={C.good} p={frame < c.merge ? 0 : fresh} fresh />
      ))}
      {frame < c.merge + 50 && <div style={{position: 'absolute', left: 990, top: 490, width: 340, height: 350, boxSizing: 'border-box', borderRadius: 16, border: `4px dashed ${C.muted}`, opacity: 0.3}} />}
      <div style={{position: 'absolute', left: 1000, top: 880, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.good, opacity: fresh}}>new files, in bulk</div>
      <div style={{position: 'absolute', left: 1000, top: 930, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.bad, opacity: prog(frame, c.ins + 60, 14) * (1 - prog(frame, c.mem, 20))}}>insert in the middle → rewrite 100 files</div>

      <Layer>
        {/* the naive insert */}
        <Wire x1={520} y1={405} x2={1570} y2={640} p={frame < c.ins + 20 ? 0 : prog(frame, c.ins + 20, 30) * (1 - prog(frame, c.mem, 20))} color={C.bad} dots={0} dash />
        {/* bulk merge RAM -> disk */}
        <Wire x1={905} y1={665} x2={990} y2={665} p={mergeP} color={C.good} dots={0} />
        {/* query reads both */}
        <Wire x1={1100} y1={405} x2={860} y2={480} p={bothP} color={C.blue} dots={0} />
        <Wire x1={1600} y1={405} x2={1600} y2={490} p={bothP} color={C.blue} dots={0} />
      </Layer>
      <Cross x={840} y={522} p={prog(frame, c.nope, 14) * (1 - prog(frame, c.mem, 20))} />
      <div style={{position: 'absolute', left: 560, top: 470, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.bad, opacity: prog(frame, c.nope, 14) * (1 - prog(frame, c.mem, 20)), whiteSpace: 'nowrap'}}>update in place?</div>
      <Packet x1={520} y1={405} x2={300} y2={500} at={c.mem} len={30} color={C.amber} label="2001" />
      <LoopPacket x1={850} y1={665} x2={1160} y2={665} from={c.merge + 10} period={80} color={C.good} label="merge" until={c.both} />
      <LoopPacket x1={1100} y1={405} x2={860} y2={480} from={c.both + 20} period={90} color={C.blue} label="read" />
      <LoopPacket x1={1600} y1={405} x2={1600} y2={490} from={c.both + 40} period={60} color={C.blue} label="read" />

      <Fact x={120} y={745} w={780} h={115} at={c.small} next={c.cloud} color={C.bad} title="1 file per order? No." line="too many small files → batch" size={40} seed={2} />
      <Fact x={120} y={875} w={780} h={115} at={c.cloud} color={C.good} title="Immutable files fit S3" line="never edit, only add + merge" size={40} seed={3} />
    </S404>
  );
};
