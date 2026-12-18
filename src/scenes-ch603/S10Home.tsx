import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Box, Chip, Cross, Layer, LoopPacket, Region, S603, Wire, cues, lit, pulse, tick} from './kit';

const House: React.FC<{x: number; y: number; p: number; color?: string}> = ({x, y, p, color = C.good}) => (
  <svg width={70} height={64} viewBox="0 0 70 64" style={{position: 'absolute', left: x, top: y, opacity: p, transform: `translateY(${(1 - p) * -20}px)`}}>
    <polygon points="35,2 68,30 58,30 58,62 12,62 12,30 2,30" fill={color} />
    <rect x={28} y={40} width={14} height={22} fill="#fff" />
  </svg>
);

export const S10Home: React.FC = () => {
  const c = cues(10);
  const frame = useCurrentFrame();
  const moving = frame >= c.move;
  const homeX = moving ? 1150 + (230 - 1150) * prog(frame, c.move + 40, 60) : 1150;
  const idsP = prog(frame, c.ids, 18);
  const n = tick(frame, c.ids + 10, 150, 0, 4);
  return (
    <S603 n={10} kicker="Write conflicts · 2 of 5" title="Avoid it: one home leader per record">
      <Region x={120} y={300} w={760} h={330} label="FRANKFURT" color={C.blue} />
      <Region x={1040} y={300} w={760} h={330} label="MUMBAI" color={C.amber} />
      <Layer>
        <Wire x1={500} y1={530} x2={1150} y2={400} p={prog(frame, c.route, 22)} color={C.blue} dots={0} dash opacity={moving ? 1 - prog(frame, c.move, 20) : 1} />
      </Layer>
      <Box x={160} y={340} w={440} h={120} title="Leader B" sub="Frankfurt" color={C.blue} titleSize={46} bob={drift(frame, 1, 3)} />
      <Box x={1080} y={340} w={440} h={120} title="Leader A" sub="Mumbai" color={C.amber} titleSize={46} s={spot(frame, c.home, 0.2)} bob={drift(frame, 2, 3)} />
      <Cross x={1505} y={345} size={70} p={prog(frame, c.move + 10, 14)} />
      <House x={homeX + 390} y={370} p={prog(frame, c.home, 16)} />
      <Box x={160} y={490} w={440} h={110} title="Kabir" sub="edits Riya's trip" color={C.ink} titleSize={40} p={prog(frame, c.route - 20, 18)} />
      <Box x={1080} y={490} w={440} h={110} title="Riya" sub="owns the trip" color={C.ink} titleSize={40} p={prog(frame, c.home, 18)} />
      {frame >= c.route && frame < c.move && <LoopPacket x1={500} y1={530} x2={1150} y2={400} from={c.route + 20} period={120} color={C.blue} label="write → home" />}
      <div style={{position: 'absolute', left: 620, top: 440, width: 400, textAlign: 'center', ...lit(frame, c.route + 60, c.user, C.good).style, opacity: prog(frame, c.route + 60, 16) * (1 - prog(frame, c.move, 20))}}>
        <Chip color="#fff" bg={C.good} size={32}>
          slower, conflict-free
        </Chip>
      </div>
      <div style={{position: 'absolute', left: 1080, top: 640, ...lit(frame, c.user, c.ids, C.good).style}}>
        <Chip color={C.good} bg={C.goodSoft} size={32}>
          your data lives in your nearest region
        </Chip>
      </div>
      {/* odd / even ids */}
      <div style={{position: 'absolute', left: 120, top: 720, width: 820, height: 270, boxSizing: 'border-box', padding: '20px 28px', borderRadius: 26, backgroundColor: C.card, border: `4px solid ${C.line}`, opacity: idsP, transform: `translateY(${(1 - idsP) * 30}px)`}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44}}>Auto-increment without clashes</div>
        {[
          {l: 'Leader A', col: C.amber, f: (k: number) => 2 * k + 1},
          {l: 'Leader B', col: C.blue, f: (k: number) => 2 * k + 2},
        ].map((r) => (
          <div key={r.l} style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 14}}>
            <div style={{width: 190, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: r.col}}>{r.l}</div>
            {[0, 1, 2, 3].map((k) => (
              <div key={k} style={{width: 90, textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 32, color: '#fff', backgroundColor: r.col, borderRadius: 10, padding: '4px 0', opacity: k < n ? 1 : 0.15}}>
                {r.f(k)}
              </div>
            ))}
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>{r.l === 'Leader A' ? 'odd' : 'even'}</div>
          </div>
        ))}
      </div>
      {/* when home has to move */}
      <div
        style={{
          position: 'absolute',
          left: 980,
          top: 720,
          width: 820,
          height: 270,
          boxSizing: 'border-box',
          padding: '20px 28px',
          borderRadius: 26,
          backgroundColor: C.card,
          border: `4px solid ${C.bad}`,
          ...lit(frame, c.move, undefined, C.bad).style,
        }}
      >
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44}}>When the home must move</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginTop: 4}}>DC down · Riya moves to Berlin</div>
        <div style={{display: 'flex', marginTop: 14, height: 66, borderRadius: 16, overflow: 'hidden', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#fff'}}>
          <div style={{flex: 3, backgroundColor: C.amber, display: 'flex', alignItems: 'center', paddingLeft: 16}}>home: MUM</div>
          <div
            style={{
              flex: 2,
              backgroundColor: C.bad,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              opacity: 0.4 + 0.6 * prog(frame, c.back2, 16),
              boxShadow: `inset 0 0 0 ${6 * pulse(frame, c.back2, 45)}px #fff8`,
            }}
          >
            switching
          </div>
          <div style={{flex: 3, backgroundColor: C.blue, display: 'flex', alignItems: 'center', paddingLeft: 16}}>home: FRA</div>
        </div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.bad, marginTop: 14, opacity: prog(frame, c.back2, 14)}}>↑ concurrent writes → conflicts again</div>
      </div>
    </S603>
  );
};
