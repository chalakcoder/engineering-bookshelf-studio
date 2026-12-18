import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Bar, Box, Chip, Layer, LoopPacket, S602, Wire, cues, lit, pulse} from './kit';

const POS = [1998, 1960, 1995, 2000, 1987];

export const S02Lag: React.FC = () => {
  const c = cues(2);
  const frame = useCurrentFrame();
  const syncOn = prog(frame, c.sync, 16) * (1 - prog(frame, c.lag, 16));
  const lagOn = prog(frame, c.lag, 18);
  const fx = (i: number) => 120 + i * 345;
  return (
    <S602 n={2} kicker="Why lag exists" title="Scale reads, pay with lag">
      {/* read-heavy */}
      <div style={{position: 'absolute', left: 120, top: 280, width: 560, height: 192, boxSizing: 'border-box', padding: '14px 26px', borderRadius: 24, backgroundColor: C.card, border: `4px solid ${C.line}`, ...lit(frame, 0, c.scale, C.blue).style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 48}}>Reads ≫ writes</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 14}}>
          <div style={{width: 140, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.blue}}>reads</div>
          <div style={{height: 36, borderRadius: 18, backgroundColor: C.blue, width: 330 * prog(frame, 20, 40)}} />
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 12}}>
          <div style={{width: 140, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.amber}}>writes</div>
          <div style={{height: 36, borderRadius: 18, backgroundColor: C.amber, width: 40 * prog(frame, 40, 30)}} />
        </div>
      </div>
      <div style={{position: 'absolute', left: 1240, top: 280, width: 560, height: 192, boxSizing: 'border-box', padding: '14px 26px', borderRadius: 24, backgroundColor: C.card, border: `4px solid ${C.line}`, opacity: prog(frame, 80, 18) * (1 - syncOn) * (1 - prog(frame, c.lag + 60, 16))}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 46}}>What people read</div>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12}}>
          {['menu', 'reviews', 'order status'].map((t, i) => (
            <div key={t} style={{opacity: prog(frame, 100 + i * 30, 14), transform: `translateY(${drift(frame, i, 2)}px)`}}>
              <Chip color={C.blue} bg={C.blueSoft} size={30}>{t}</Chip>
            </div>
          ))}
        </div>
      </div>
      {/* all-sync warning */}
      <div style={{position: 'absolute', left: 1240, top: 280, width: 560, height: 192, boxSizing: 'border-box', padding: '14px 26px', borderRadius: 24, backgroundColor: C.badSoft, border: `4px solid ${C.bad}`, opacity: syncOn, transform: `scale(${1 + 0.03 * spot(frame, c.sync, 0)})`}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 46, color: C.bad}}>All 5 synchronous?</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.ink, marginTop: 12, lineHeight: 1.3}}>F3 slow → every write waits</div>
      </div>
      <Layer>
        {POS.map((_, i) => (
          <Wire key={i} x1={960} y1={440} x2={fx(i) + 150} y2={576} p={prog(frame, c.scale + i * 20, 16)} color={C.blue} dots={frame >= c.lag ? 1 : 0} period={60 + i * 17} dash={frame >= c.async && frame < c.sync} />
        ))}
      </Layer>
      <Box
        x={760}
        y={290}
        w={400}
        h={150}
        title="Leader"
        sub={syncOn > 0.5 ? 'waiting for F3…' : lagOn > 0.5 ? '@ #2000' : 'all writes'}
        subColor={syncOn > 0.5 ? C.bad : C.muted}
        color={C.amber}
        center
        s={Math.max(spot(frame, c.scale, 0), spot(frame, c.lag, 0))}
        bob={drift(frame, 0, 3)}
      />
      <div style={{position: 'absolute', left: 960, top: 466, transform: 'translateX(-50%)', opacity: prog(frame, c.async, 16) * (1 - syncOn)}}>
        <Chip color="#fff" bg={C.blue} size={32}>
          async: leader never waits
        </Chip>
      </div>
      {POS.map((pos, i) => {
        const p = prog(frame, c.scale + 30 + i * 20, 18);
        const slow = i === 2 && syncOn > 0.5;
        const named = i < 2;
        const s = named ? spot(frame, c.lag + 40 + i * 110, 0.2) : 0;
        const col = slow ? C.bad : C.blue;
        return (
          <div key={i}>
            <Box x={fx(i)} y={580} w={300} h={230} title={`F${i + 1}`} titleSize={48} sub={slow ? 'slow…' : lagOn > 0.5 ? `#${pos}` : 'serves reads'} subColor={slow ? C.bad : lagOn > 0.5 && pos < 1990 ? C.bad : C.muted} color={col} p={p} s={Math.max(s, slow ? 0.6 * pulse(frame, c.sync, 30) : 0)} bob={drift(frame, i + 2, 3)}>
              <div style={{marginTop: 14, position: 'relative', width: 240, height: 34}}>
                <Bar x={0} y={0} w={240} h={34} v={lagOn * ((pos - 1950) / 50)} color={pos < 1990 ? C.bad : pos < 2000 ? C.amber : C.good} opacity={lagOn} />
              </div>
            </Box>
            <LoopPacket x1={fx(i) + 150} y1={930} x2={fx(i) + 150} y2={810} from={c.scale + 60 + i * 15} period={70 + i * 9} color={C.ink} label="read" />
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 120, top: 830, width: 1680, height: 150, borderRadius: 24, border: `3px dashed ${C.line}`, opacity: prog(frame, c.scale + 50, 18)}}>
        <div style={{position: 'absolute', left: 30, bottom: 16, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>users reading</div>
      </div>
      <div style={{position: 'absolute', left: 1240, top: 280, width: 560, height: 192, boxSizing: 'border-box', padding: '14px 26px', borderRadius: 24, backgroundColor: C.card, border: `4px solid ${C.bad}`, ...lit(frame, c.lag + 60, undefined, C.bad).style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 46}}>Lag of F2</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 36, color: C.bad, marginTop: 14}}>#2000 − #1960</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 36, color: C.bad}}>= 40 writes behind</div>
      </div>
    </S602>
  );
};
