import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, Reveal, Scene, Takeaway, sceneTiming, useP, useWindow} from '../common';

const reasons = ['Users on many devices', 'Survive hardware failure', 'More load than one box', 'Servers close to users', 'Data residency laws', '…and a few more'];

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

const Lane: React.FC<{at: number; kind: 0 | 1 | 2; label: string; timeoutAt: number}> = ({at, kind, label, timeoutAt}) => {
  const frame = useCurrentFrame();
  const L = 200;
  const R = 1440;
  const go = interpolate(frame, [at + 10, at + 50], [0, 1], clamp);
  const back = interpolate(frame, [at + 58, at + 98], [0, 1], clamp);
  const lostAt = 0.5;
  let dotX = L + (R - L) * go;
  let dotOp = go > 0 && go < 1 ? 1 : 0;
  if (kind === 0) {
    dotX = L + (R - L) * Math.min(go, lostAt);
    dotOp = go > 0 ? interpolate(go, [lostAt - 0.05, lostAt + 0.1], [1, 0], clamp) : 0;
  }
  let replyX = R - (R - L) * Math.min(back, lostAt);
  const replyOp = kind === 2 && back > 0 ? interpolate(back, [lostAt - 0.05, lostAt + 0.1], [1, 0], clamp) : 0;
  if (kind !== 2) replyX = R;
  const serverColor = kind === 1 && go >= 1 ? C.bad : kind === 2 && go >= 1 ? C.good : C.muted;
  const timeout = useP(timeoutAt, 14);
  const p = useP(at, 14);
  return (
    <div style={{position: 'relative', height: 190, opacity: p}}>
      <svg width={1680} height={190} style={{position: 'absolute', left: 0, top: 0}}>
        <line x1={L} x2={R} y1={110} y2={110} stroke={C.line} strokeWidth={5} strokeDasharray="12 10" />
        <rect x={0} y={60} width={L - 20} height={100} rx={20} fill={C.blue} />
        <text x={(L - 20) / 2} y={124} textAnchor="middle" fontFamily={HEAD} fontSize={38} fontWeight={700} fill="#fff">
          Client
        </text>
        <rect x={R + 20} y={60} width={200} height={100} rx={20} fill={serverColor} />
        <text x={R + 120} y={124} textAnchor="middle" fontFamily={HEAD} fontSize={38} fontWeight={700} fill="#fff">
          {kind === 1 && go >= 1 ? 'crashed' : 'Server'}
        </text>
        <circle cx={dotX} cy={110} r={18} fill={C.blue} opacity={dotOp} />
        <circle cx={replyX} cy={110} r={18} fill={C.good} opacity={replyOp} />
        <text x={(L + R) / 2} y={60} textAnchor="middle" fontFamily={HEAD} fontSize={42} fontWeight={700} fill={C.ink}>
          {label}
        </text>
      </svg>
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 150,
          fontFamily: MONO,
          fontSize: 30,
          fontWeight: 600,
          color: C.bad,
          opacity: timeout,
        }}
      >
        ⏱ timeout
      </div>
    </div>
  );
};

export const S09Distributed: React.FC = () => {
  const c = sceneTiming(9).cues;
  const phaseA = useWindow(c.reasons - 10, c.send);
  return (
    <Scene n={9} kicker="Distributed vs single-node" title="One machine, or many?">
      <div style={{position: 'absolute', left: 120, right: 120, top: 330, opacity: phaseA}}>
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 30}}>
          {reasons.map((r, i) => (
            <Reveal key={r} at={c.reasons + i * 38} dy={30}>
              <div
                style={{
                  height: 170,
                  borderRadius: 24,
                  backgroundColor: i === 5 ? 'transparent' : C.goodSoft,
                  border: `4px solid ${i === 5 ? C.line : C.good}`,
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0 34px',
                  fontFamily: HEAD,
                  fontSize: 48,
                  fontWeight: 700,
                  color: i === 5 ? C.muted : C.ink,
                }}
              >
                {r}
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal at={c.cost} style={{marginTop: 50}}>
          <div style={{fontFamily: HEAD, fontSize: 60, fontWeight: 700, color: C.bad}}>…but the network can fail in sneaky ways</div>
        </Reveal>
      </div>

      <div style={{position: 'absolute', left: 120, top: 320, width: 1680, opacity: useP(c.send - 5, 15)}}>
        <Lane at={c.f1} kind={0} label="1 · Request lost" timeoutAt={c.same} />
        <Lane at={c.f2} kind={1} label="2 · Server crashed mid-way" timeoutAt={c.same} />
        <Lane at={c.f3} kind={2} label="3 · Work done, reply lost" timeoutAt={c.same} />
      </div>

      <Reveal at={c.same} style={{position: 'absolute', left: 120, bottom: 64, display: 'flex', gap: 30, alignItems: 'center'}}>
        <span style={{fontFamily: HEAD, fontSize: 50, fontWeight: 700}}>All three look identical.</span>
        <span style={{fontSize: 44, fontWeight: 700, color: C.bad, backgroundColor: C.badSoft, padding: '8px 24px', borderRadius: 14, opacity: useP(c.retry, 15)}}>
          Blind retry → customer charged twice
        </span>
      </Reveal>

      <Takeaway at={c.advice}>Stay on one node until a real reason forces you off it</Takeaway>
    </Scene>
  );
};
