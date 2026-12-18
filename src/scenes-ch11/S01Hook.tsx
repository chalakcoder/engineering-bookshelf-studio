import React from 'react';
import {AbsoluteFill, staticFile, useCurrentFrame} from 'remotion';
import {Audio} from '@remotion/media';
import {BODY, C, HEAD, MONO, Reveal, drift, prog, sceneTiming, spot} from '../common';

const BLUE = '#8FA8FF';
const AMB = '#FFB938';
const RED = '#FF6B61';
const GRN = '#5FD39A';

/** A results table corrupted by a bad deploy, then wiped and rebuilt by a rerun. */
const TableArt: React.FC<{c: Record<string, number>}> = ({c}) => {
  const f = useCurrentFrame();
  const ROWS = 7;
  const wipe = c.rerun + 45;
  const refill = c.rerun + 95;
  const rowState = (i: number) => {
    if (f >= refill + i * 14) return 'good';
    if (f >= wipe) return 'gone';
    if (f >= 25 + i * 22) return 'bad';
    return 'ok';
  };
  const scanY = 96 + ((f - c.db) / 70 % 1) * ROWS * 62;
  const steps = ['delete', 'fix', 'rerun'];
  return (
    <svg width={640} height={780} viewBox="0 0 640 780" style={{overflow: 'visible'}}>
      <text x={40} y={60} fontFamily={MONO} fontWeight={600} fontSize={32} fill="#C8CCD8">
        recommendations
      </text>
      <text x={600} y={60} textAnchor="end" fontFamily={MONO} fontWeight={600} fontSize={32} fill={RED} opacity={prog(f, 10) * (f < refill ? 1 : 0)}>
        ✗ deploy v2.1
      </text>
      {Array.from({length: ROWS}).map((_, i) => {
        const st = rowState(i);
        const col = st === 'bad' ? RED : st === 'good' ? GRN : BLUE;
        const o = st === 'gone' ? 0.12 : 1;
        const pop = st === 'good' ? spot(f, refill + i * 14, 0, 20) : st === 'bad' ? spot(f, 25 + i * 22, 0, 20) : 0;
        return (
          <g key={i} opacity={o} transform={`translate(${drift(f, i, 2)} 0)`}>
            {[0, 1, 2].map((k) => (
              <rect key={k} x={40 + k * 190} y={90 + i * 62} width={176} height={50} rx={10} fill="#1C2130" stroke={col} strokeWidth={3 + pop * 3} />
            ))}
            <rect x={60} y={108 + i * 62} width={70 + ((i * 37) % 60)} height={14} rx={7} fill={col} opacity={0.8} />
            <rect x={250} y={108 + i * 62} width={110} height={14} rx={7} fill={col} opacity={0.5} />
            <rect x={440} y={108 + i * 62} width={50 + ((i * 53) % 80)} height={14} rx={7} fill={col} opacity={0.5} />
          </g>
        );
      })}
      {f >= c.db && f < wipe && (
        <g opacity={prog(f, c.db)}>
          <rect x={30} y={scanY - 6} width={580} height={62} rx={12} fill="none" stroke={AMB} strokeWidth={5} />
          <text x={600} y={560} textAnchor="end" fontFamily={MONO} fontWeight={600} fontSize={32} fill={AMB}>
            live DB: fix row by row?
          </text>
        </g>
      )}
      {steps.map((s, i) => {
        const at = c.rerun + i * 45;
        const p = prog(f, at, 14);
        const sp = spot(f, at, 0.2);
        const loop = f > c.rerun + 160 && Math.floor((f - c.rerun) / 30) % 3 === i;
        return (
          <g key={s} opacity={p} transform={`translate(0 ${(1 - p) * 20})`}>
            <rect x={40 + i * 195} y={600} width={175} height={70} rx={16} fill={i === 2 ? GRN : '#1C2130'} stroke={i === 2 ? GRN : BLUE} strokeWidth={4 + (sp + (loop ? 0.6 : 0)) * 4} />
            <text x={127 + i * 195} y={647} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={32} fill={i === 2 ? '#14161E' : '#fff'}>
              {s}
            </text>
            {i < 2 && <text x={225 + i * 195} y={647} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={34} fill="#9AA0B4">→</text>}
          </g>
        );
      })}
      <text x={40} y={740} fontFamily={MONO} fontWeight={600} fontSize={32} fill={GRN} opacity={prog(f, refill + 100)}>
        ✓ output rebuilt from input
      </text>
    </svg>
  );
};

export const S01Hook: React.FC = () => {
  const t = sceneTiming(1, 11);
  const c = t.cues;
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{backgroundColor: C.ink, color: '#fff', fontFamily: BODY}}>
      <Audio src={staticFile(t.audio)} />
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(255,255,255,0.08) 1.6px, transparent 1.6px)', backgroundSize: '44px 44px'}} />
      <div style={{position: 'absolute', left: 140, top: 100, width: 1000}}>
        <Reveal at={0}>
          <div style={{fontFamily: MONO, fontSize: 38, color: BLUE, letterSpacing: 4, fontWeight: 600}}>DDIA · CHAPTER 11 EXPLAINED</div>
        </Reveal>
        <Reveal at={8}>
          <div style={{fontFamily: HEAD, fontSize: 128, fontWeight: 700, lineHeight: 1.0, marginTop: 26, letterSpacing: -3}}>
            Batch processing:
            <br />
            <span style={{color: AMB}}>just rerun it</span>
          </div>
        </Reveal>
        <Reveal at={20}>
          <div style={{fontSize: 50, marginTop: 44, color: '#D9DCE6', lineHeight: 1.25, height: 130}}>
            {frame < c.rerun ? (
              <>
                <b style={{color: RED}}>02:00 AM.</b> A bad deploy writes millions of wrong rows.
              </>
            ) : (
              <span style={{opacity: prog(frame, c.rerun)}}>
                Bad output? <b style={{color: RED}}>Delete</b>, <b style={{color: AMB}}>fix</b>, <b style={{color: GRN}}>run again</b>.
              </span>
            )}
          </div>
        </Reveal>
      </div>
      <div style={{position: 'absolute', right: 90, top: 140, opacity: prog(frame, 0, 24)}}>
        <TableArt c={c} />
      </div>
      <div style={{position: 'absolute', left: 140, top: 720, display: 'flex', gap: 24}}>
        {[
          {at: c.ch, t: 'One machine', s: 'cat | sort | uniq', col: BLUE},
          {at: c.scale + 30, t: 'Thousands', s: 'DFS · shuffle · Spark', col: GRN},
        ].map((x, i) => {
          const p = prog(frame, x.at, 16);
          const s = spot(frame, x.at, 0.2);
          return (
            <div key={x.t} style={{opacity: p, transform: `translateY(${(1 - p) * 40 + drift(frame, i, 4)}px) scale(${1 + s * 0.04})`, border: `4px solid ${x.col}`, borderRadius: 20, padding: '14px 28px'}}>
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 48, color: x.col}}>{x.t}</div>
              <div style={{fontFamily: MONO, fontSize: 32, color: '#C8CCD8', marginTop: 4}}>{x.s}</div>
            </div>
          );
        })}
        <div style={{alignSelf: 'center', fontFamily: HEAD, fontSize: 60, fontWeight: 700, color: '#9AA0B4', opacity: prog(frame, c.scale + 25), order: 0}} />
      </div>
      <Reveal at={c.scale + 60} style={{position: 'absolute', left: 140, bottom: 60, fontFamily: MONO, fontSize: 30, color: '#9AA0B4', lineHeight: 1.4}}>
        Visual summary · DDIA 2nd ed. · Kleppmann &amp; Riccomini
      </Reveal>
    </AbsoluteFill>
  );
};
