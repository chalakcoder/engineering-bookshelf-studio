import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {B, Box, M, Overlay, Person, S14, T, Tag, Wire, cues, pulse} from './kit';

const Mic: React.FC<{x: number; y: number; on: number; f: number; col: string}> = ({x, y, on, f, col}) => (
  <g transform={`translate(${x} ${y})`} opacity={on}>
    <rect x={-10} y={-26} width={20} height={34} rx={10} fill={col} />
    <path d="M -18 0 A 18 18 0 0 0 18 0" fill="none" stroke={col} strokeWidth={4} />
    <line x1={0} y1={18} x2={0} y2={28} stroke={col} strokeWidth={4} />
    {[0, 1].map((k) => {
      const t = ((f / 30 + k * 0.5) % 1);
      return <circle key={k} cx={0} cy={-8} r={24 + t * 30} fill="none" stroke={col} strokeWidth={3} opacity={(1 - t) * 0.7} />;
    })}
  </g>
);

export const S07Surveil: React.FC = () => {
  const c = cues(7);
  const f = useCurrentFrame();
  const roles = f >= c.customer;
  const kinds = ['location', 'contacts', 'purchases', 'health'];
  const kc = [C.bad, C.blue, C.amber, C.good];
  const swapP = prog(f, c.creepy, 14);
  return (
    <S14 n={7} kicker="Privacy and tracking" title="From service to surveillance">
      <Box x={120} y={290} w={400} h={330} at={0} color={roles ? C.bad : C.ink} seed={0} style={{textAlign: 'center'}}>
        <svg width={350} height={130} viewBox="-175 -70 350 130">
          <Person x={0} y={20} s={2} color={roles ? C.bad : C.ink} />
        </svg>
        <T>You</T>
        <div style={{marginTop: 14, opacity: prog(f, c.customer + 30), transform: `scale(${1 + spot(f, c.customer + 30, 0) * 0.15})`}}>
          <Tag color={C.bad} size={32}>THE PRODUCT</Tag>
        </div>
      </Box>
      <Box x={700} y={290} w={440} h={330} at={10} color={C.blue} seed={1} style={{textAlign: 'center'}}>
        <M color={C.blue}>THE APP</M>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 88, lineHeight: 1.05, color: C.blue, marginTop: 6, transform: `scale(${1 + spot(f, 0, 0) * 0.08})`}}>
          FREE
          {f > 60 && f < c.ads ? <span style={{color: C.amber, opacity: 0.5 + 0.5 * pulse(f, 6)}}>?</span> : null}
        </div>
        <B color={C.muted}>₹0 · no subscription</B>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', marginTop: 14}}>
          {kinds.map((k, n) => (
            <div key={k} style={{opacity: prog(f, c.track + n * 20, 12), transform: `scale(${1 + spot(f, c.track + n * 20, 0) * 0.12})`}}>
              <Tag color={kc[n]} size={30}>
                {k}
              </Tag>
            </div>
          ))}
        </div>
      </Box>
      <Box x={1320} y={290} w={480} h={330} at={c.ads} color={roles ? C.good : C.amber} seed={2} style={{textAlign: 'center'}}>
        <M color={C.amber}>WHO PAYS</M>
        <T style={{marginTop: 14}} size={56}>Advertisers</T>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 44, color: C.amber, marginTop: 12}}>₹₹₹</div>
        <div style={{marginTop: 14, opacity: prog(f, c.customer), transform: `scale(${1 + spot(f, c.customer, 0) * 0.15})`}}>
          <Tag color={C.good} size={32}>THE CUSTOMER</Tag>
        </div>
      </Box>
      <Overlay>
        {/* money in */}
        <Wire x1={1312} y1={560} x2={1148} y2={560} at={c.ads + 10} color={C.amber} flow period={36} />
        {/* data out */}
        <Wire x1={528} y1={400} x2={692} y2={400} at={c.track - 30} color={C.ink} />
        <Wire x1={1148} y1={400} x2={1312} y2={400} at={c.track - 30} color={C.ink} />
        {f >= c.track &&
          kinds.map((k, i) => {
            const t = (((f - c.track) / 140 + i / 4) % 1);
            // path: user -> app -> advertisers, skipping inside the app box
            const x = t < 0.5 ? 528 + (692 - 528) * (t / 0.5) : 1148 + (1312 - 1148) * ((t - 0.5) / 0.5);
            const col = kc[i];
            const op = prog(f, c.track + i * 20, 10);
            return (
              <g key={k} opacity={op}>
                <circle cx={x} cy={400} r={11} fill={col} stroke="#fff" strokeWidth={3} />
              </g>
            );
          })}
      </Overlay>

      {/* a mic in every room */}
      <Box x={120} y={660} w={820} h={320} at={c.mic} next={c.swap} color={C.ink} seed={3}>
        <M>A MICROPHONE IN EVERY ROOM</M>
        <svg width={770} height={240} viewBox="0 0 770 240">
          <polygon points="10,90 385,10 760,90" fill="none" stroke={C.ink} strokeWidth={5} />
          {['phone', 'smart TV', 'speaker'].map((r, i) => {
            const x = 20 + i * 250;
            const on = prog(f, c.mic + 15 + i * 25, 12);
            return (
              <g key={r}>
                <rect x={x} y={90} width={230} height={140} rx={8} fill={C.bg} stroke={C.ink} strokeWidth={4} />
                <text x={x + 115} y={215} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={C.ink}>
                  {r}
                </text>
                <Mic x={x + 115} y={150} on={on} f={f + i * 10} col={C.bad} />
              </g>
            );
          })}
        </svg>
      </Box>

      {/* the word swap test */}
      <Box x={980} y={660} w={820} h={320} at={c.swap} color={swapP > 0.5 ? C.bad : C.blue} seed={4}>
        <M color={C.blue}>THE WORD-SWAP TEST</M>
        <div style={{position: 'relative', height: 130, marginTop: 24, fontFamily: HEAD, fontWeight: 700, fontSize: 50, lineHeight: 1.2}}>
          <div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - swapP, transform: `translateY(${-swapP * 20}px)`}}>
            We are a <span style={{color: C.blue}}>data</span>-driven
            <br />
            company.
          </div>
          <div style={{position: 'absolute', left: 0, top: 0, opacity: swapP, transform: `translateY(${(1 - swapP) * 20}px)`}}>
            We are a <span style={{color: C.bad}}>surveillance</span>-driven
            <br />
            company.
          </div>
        </div>
        <B color={C.bad} style={{marginTop: 18, fontWeight: 700, opacity: prog(f, c.creepy + 30), transform: `translateY(${drift(f, 2, 3)}px)`}}>
          Still sounds harmless?
        </B>
      </Box>
    </S14>
  );
};
