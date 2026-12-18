import React from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {BODY, C, HEAD, MONO, Reveal, drift, prog, sceneTiming, spot} from '../common';

const BLUE = '#8FA8FF';
const AMB = '#FFB938';
const RED = '#FF6B61';
const GRN = '#5FD39A';
const CARD = '#1C2130';

/** Leader shows FINAL, a lagging replica still says LIVE; Aaliyah reads one, Bryce the other. */
const ScoreArt: React.FC<{c: Record<string, number>}> = ({c}) => {
  const f = useCurrentFrame();
  const db = (x: number, title: string, val: string, col: string, k: number) => (
    <g transform={`translate(0 ${drift(f, k, 4)})`}>
      <rect x={x} y={20} width={290} height={170} rx={24} fill={CARD} stroke={col} strokeWidth={5} />
      <text x={x + 145} y={72} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill="#C8CCD8">
        {title}
      </text>
      <text x={x + 145} y={150} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={56} fill={col}>
        {val}
      </text>
    </g>
  );
  // replication packet crawls but never quite arrives
  const rp = ((f % 150) / 150) * 0.7;
  const aRead = prog(f, c.score + 10, 20);
  const bRead = prog(f, c.bryce + 50, 20);
  const shout = prog(f, c.bryce, 16);
  const staleS = spot(f, c.stale, 0.4);
  const phone = (x: number, name: string, read: number, val: string, col: string, k: number, hot: number) => (
    <g transform={`translate(0 ${drift(f, k + 3, 5)})`} opacity={prog(f, k === 0 ? c.score : c.bryce, 16)}>
      <rect x={x} y={400} width={230} height={290} rx={30} fill={CARD} stroke={read > 0.5 ? col : '#5A6070'} strokeWidth={5 + hot * 6} />
      <text x={x + 115} y={470} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill="#C8CCD8">
        score
      </text>
      <text x={x + 115} y={560} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={50} fill={col} opacity={read}>
        {val}
      </text>
      <text x={x + 115} y={750} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={40} fill="#fff">
        {name}
      </text>
    </g>
  );
  return (
    <svg width={680} height={780} viewBox="0 0 680 780" style={{overflow: 'visible'}}>
      {db(10, 'LEADER', 'FINAL', GRN, 0)}
      {db(380, 'REPLICA · lag', 'LIVE', AMB, 1)}
      <line x1={300} y1={105} x2={380} y2={105} stroke="#5A6070" strokeWidth={5} strokeDasharray="10 10" />
      <circle cx={300 + 80 * rp} cy={105} r={9} fill={GRN} />
      {/* read paths */}
      <line x1={155} y1={190} x2={155} y2={190 + 210 * aRead} stroke={GRN} strokeWidth={6} opacity={aRead > 0 ? 1 : 0} />
      <line x1={525} y1={190} x2={525} y2={190 + 210 * bRead} stroke={AMB} strokeWidth={6} opacity={bRead > 0 ? 1 : 0} />
      {phone(40, 'Aaliyah', aRead, 'FINAL', GRN, 0, 0)}
      {phone(410, 'Bryce', bRead, 'LIVE', RED, 1, staleS)}
      {/* Aaliyah tells Bryce */}
      <g opacity={shout}>
        <line x1={280} y1={470} x2={280 + 120 * shout} y2={470} stroke={RED} strokeWidth={5} strokeDasharray="8 10" />
        <text x={340} y={372} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={30} fill={RED}>
          "it's over!"
        </text>
      </g>
      <g opacity={prog(f, c.stale, 16)}>
        <text x={525} y={640} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={38} fill={RED} opacity={0.6 + 0.4 * Math.abs(Math.sin(f / 12))}>
          ✗ stale
        </text>
      </g>
    </svg>
  );
};

export const S01Hook: React.FC = () => {
  const t = sceneTiming(1, 10);
  const c = t.cues;
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{backgroundColor: C.ink, color: '#fff', fontFamily: BODY}}>
      <Audio src={staticFile(t.audio)} />
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,0.08) 1.6px, transparent 1.6px)', backgroundSize: '44px 44px'}} />
      <div style={{position: 'absolute', left: 140, top: 110, width: 1020}}>
        <Reveal at={0}>
          <div style={{fontFamily: MONO, fontSize: 38, color: BLUE, letterSpacing: 4, fontWeight: 600}}>DDIA · CHAPTER 10 EXPLAINED</div>
        </Reveal>
        <Reveal at={8}>
          <div style={{fontFamily: HEAD, fontSize: 132, fontWeight: 700, lineHeight: 1.0, marginTop: 26, letterSpacing: -3}}>
            Consistency
            <br />
            <span style={{color: AMB}}>&amp; consensus</span>
          </div>
        </Reveal>
        <Reveal at={c.ch}>
          <div style={{fontSize: 50, marginTop: 44, color: '#D9DCE6', lineHeight: 1.25}}>
            Make many nodes <b style={{color: BLUE}}>act like one</b>.{' '}
            <span style={{opacity: prog(frame, c.cost)}}>
              But at <b style={{color: RED}}>what cost?</b>
            </span>
          </div>
        </Reveal>
      </div>
      <div style={{position: 'absolute', right: 90, top: 140, opacity: prog(frame, 0, 24)}}>
        <ScoreArt c={c} />
      </div>
      <div style={{position: 'absolute', left: 140, top: 790, display: 'flex', gap: 24}}>
        {[
          {at: c.one, t: 'Linearizability', s: 'one copy · fresh reads', col: BLUE},
          {at: c.cost, t: 'Consensus', s: 'agree despite faults', col: GRN},
        ].map((x, i) => {
          const p = prog(frame, x.at, 16);
          const s = spot(frame, x.at, 0.2);
          return (
            <div key={x.t} style={{opacity: p, transform: `translateY(${(1 - p) * 40 + drift(frame, i, 4)}px) scale(${1 + s * 0.04})`, border: `4px solid ${x.col}`, borderRadius: 20, padding: '14px 28px'}}>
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
