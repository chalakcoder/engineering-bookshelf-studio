import React from 'react';
import {AbsoluteFill, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {BODY, C, HEAD, MONO, Reveal, drift, prog, sceneTiming, spot} from '../common';

const BLUE = '#8FA8FF';
const AMB = '#FFB938';
const RED = '#FF6B61';
const GRN = '#5FD39A';

/** A transfer frozen mid-flight by a crash, then two users winning the same seat. */
const CrashArt: React.FC<{c: Record<string, number>}> = ({c}) => {
  const f = useCurrentFrame();
  const move = interpolate(f, [15, 75], [0, 0.42], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const crashed = f >= 75;
  const burst = spot(f, 75, 0.5, 30);
  const jit = crashed ? Math.sin(f * 1.3) * 3 : 0;
  const halfP = prog(f, c.half, 16);
  const raceP = prog(f, c.race, 18);
  const acct = (y: number, name: string, val: string, sub: string | null, col: string, k: number) => (
    <g transform={`translate(0 ${drift(f, k, 4)})`}>
      <rect x={40} y={y} width={560} height={150} rx={24} fill="#1C2130" stroke={col} strokeWidth={5} />
      <text x={74} y={y + 56} fontFamily={MONO} fontWeight={600} fontSize={32} fill="#C8CCD8">
        {name}
      </text>
      <text x={74} y={y + 118} fontFamily={HEAD} fontWeight={700} fontSize={56} fill="#fff">
        {val}
      </text>
      {sub && (
        <text x={566} y={y + 118} textAnchor="end" fontFamily={MONO} fontWeight={600} fontSize={34} fill={RED} opacity={halfP}>
          {sub}
        </text>
      )}
    </g>
  );
  const pktY = 170 + move * 340;
  return (
    <svg width={640} height={760} viewBox="0 0 640 760" style={{overflow: 'visible'}}>
      {acct(10, 'ACCOUNT A', halfP > 0.5 ? '₹4,000' : '₹5,000', '−₹1,000', halfP > 0.5 ? RED : BLUE, 0)}
      {acct(350, 'ACCOUNT B', '₹2,000', '+₹1,000 ?', BLUE, 1)}
      <line x1={320} y1={165} x2={320} y2={350} stroke="#5A6070" strokeWidth={5} strokeDasharray="12 10" />
      <g transform={`translate(${jit} 0)`}>
        <rect x={240} y={pktY - 30} width={160} height={60} rx={14} fill={crashed ? RED : GRN} />
        <text x={320} y={pktY + 12} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={32} fill="#14161E">
          ₹1,000
        </text>
      </g>
      {crashed && (
        <g opacity={0.6 + 0.4 * burst}>
          <text x={416} y={pktY + 14} fontFamily={HEAD} fontWeight={700} fontSize={44} fill={RED}>
            ✗ CRASH
          </text>
        </g>
      )}
      <g opacity={raceP} transform={`translate(0 ${(1 - raceP) * 30})`}>
        <rect x={260} y={580} width={120} height={120} rx={20} fill="#1C2130" stroke={AMB} strokeWidth={5} />
        <text x={320} y={655} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={34} fill={AMB}>
          12A
        </text>
        {[
          {x: 110, s: 1},
          {x: 530, s: -1},
        ].map((u, i) => {
          const d = ((f - c.race) / 40 + i * 0.5) % 1;
          return (
            <g key={i}>
              <circle cx={u.x} cy={640} r={40} fill={i ? AMB : BLUE} />
              <line x1={u.x + u.s * 48} y1={640} x2={320 - u.s * 66} y2={640} stroke="#5A6070" strokeWidth={5} />
              <circle cx={u.x + u.s * 48 + (320 - u.s * 66 - u.x - u.s * 48) * d} cy={640} r={9} fill="#fff" />
              <text x={u.x} y={730} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={32} fill={GRN} opacity={prog(f, c.race + 50)}>
                ✓ booked
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
};

export const S01Hook: React.FC = () => {
  const t = sceneTiming(1, 8);
  const c = t.cues;
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{backgroundColor: C.ink, color: '#fff', fontFamily: BODY}}>
      <Audio src={staticFile(t.audio)} />
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,0.08) 1.6px, transparent 1.6px)', backgroundSize: '44px 44px'}} />
      <div style={{position: 'absolute', left: 140, top: 110, width: 1020}}>
        <Reveal at={0}>
          <div style={{fontFamily: MONO, fontSize: 38, color: BLUE, letterSpacing: 4, fontWeight: 600}}>DDIA · CHAPTER 8 EXPLAINED</div>
        </Reveal>
        <Reveal at={8}>
          <div style={{fontFamily: HEAD, fontSize: 140, fontWeight: 700, lineHeight: 1.0, marginTop: 26, letterSpacing: -3}}>
            Transactions:
            <br />
            all <span style={{color: AMB}}>or nothing</span>
          </div>
        </Reveal>
        <Reveal at={c.ch}>
          <div style={{fontSize: 50, marginTop: 44, color: '#D9DCE6', lineHeight: 1.25}}>
            One tool hides <b style={{color: RED}}>crashes</b> and <b style={{color: AMB}}>races</b>.{' '}
            <span style={{opacity: prog(frame, c.cost)}}>
              But at <b style={{color: GRN}}>what cost?</b>
            </span>
          </div>
        </Reveal>
      </div>
      <div style={{position: 'absolute', right: 90, top: 150, opacity: prog(frame, 0, 24)}}>
        <CrashArt c={c} />
      </div>
      <div style={{position: 'absolute', left: 140, top: 790, display: 'flex', gap: 24}}>
        {[
          {at: c.ch + 20, t: 'ACID & isolation', s: 'read committed · snapshots', col: BLUE},
          {at: c.cost, t: 'Serializability', s: 'serial · 2PL · SSI · 2PC', col: GRN},
        ].map((x, i) => {
          const p = prog(frame, x.at, 16);
          return (
            <div key={x.t} style={{opacity: p, transform: `translateY(${(1 - p) * 40 + drift(frame, i, 4)}px)`, border: `4px solid ${x.col}`, borderRadius: 20, padding: '14px 28px'}}>
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: x.col}}>{x.t}</div>
              <div style={{fontFamily: MONO, fontSize: 30, color: '#C8CCD8', marginTop: 4}}>{x.s}</div>
            </div>
          );
        })}
      </div>
      <Reveal at={c.cost + 30} style={{position: 'absolute', right: 140, bottom: 50, fontFamily: MONO, fontSize: 30, color: '#9AA0B4', textAlign: 'right', lineHeight: 1.4}}>
        Visual summary · DDIA 2nd ed. · Kleppmann &amp; Riccomini
      </Reveal>
    </AbsoluteFill>
  );
};
