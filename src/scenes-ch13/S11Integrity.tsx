import React from 'react';
import {useCurrentFrame} from 'remotion';
import {BODY, C, HEAD, MONO, prog, spot} from '../common';
import {pulse, Box, M, S13, T, cues} from './kit';

const Row: React.FC<{l: string; v: string; col?: string; op?: number; bold?: boolean; hot?: number}> = ({l, v, col = C.ink, op = 1, bold, hot = 0}) => (
  <div
    style={{
      display: 'flex',
      justifyContent: 'space-between',
      fontFamily: BODY,
      fontSize: 38,
      fontWeight: bold ? 700 : 400,
      color: col,
      opacity: op,
      padding: '8px 14px',
      borderRadius: 12,
      borderTop: bold ? `3px solid ${C.line}` : undefined,
      backgroundColor: hot > 0 ? `rgba(23,143,87,${hot * 0.2})` : undefined,
    }}
  >
    <span>{l}</span>
    <span style={{fontFamily: MONO, fontWeight: 600}}>{v}</span>
  </div>
);

export const S11Integrity: React.FC = () => {
  const c = cues(11);
  const f = useCurrentFrame();
  const posted = f >= c.time + 150;
  const postHot = spot(f, c.time + 150, 0, 30);
  const sold = Math.min(185, 170 + Math.max(0, Math.floor((f - c.sorry) / 6)));
  const auditStep = f >= c.audit ? Math.floor((f - c.audit) / 30) % 3 : -1;
  return (
    <S13 n={11} kicker="What consistency really means" title="Timeliness vs integrity">
      <Box x={120} y={290} w={820} h={420} at={c.time} hot={c.time} next={c.integ} color={posted ? C.good : C.amber} seed={0}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
          <T color={posted ? C.good : C.amber}>Timeliness</T>
          <M>statement · 2 Dec</M>
        </div>
        <div style={{marginTop: 14}}>
          <Row l="Opening" v="₹10,000" />
          {posted ? (
            <Row l="Coffee (yesterday)" v="−₹250" hot={postHot} />
          ) : (
            <Row l="Coffee: pending…" v="" col={C.muted} op={0.4 + 0.4 * pulse(f, 10)} />
          )}
          <Row l="Closing" v={posted ? '₹9,750' : '₹10,000'} bold />
        </div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, marginTop: 14, color: posted ? C.good : C.amber, opacity: prog(f, c.time + 60)}}>
          {posted ? '✓ fixed itself, just wait' : '… just not posted yet'}
        </div>
      </Box>
      <Box x={980} y={290} w={820} h={420} at={c.integ} hot={c.integ} color={C.bad} seed={1}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
          <T color={C.bad}>Integrity</T>
          <M>statement · 2 Dec</M>
        </div>
        <div style={{marginTop: 14}}>
          <Row l="Opening" v="₹10,000" />
          <Row l="Coffee" v="−₹250" />
          <Row l="Closing" v="₹10,450 ✗" col={C.bad} bold />
        </div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, marginTop: 14, color: C.bad, opacity: prog(f, c.integ + 50)}}>
          ✗ waiting won&apos;t fix this
        </div>
      </Box>
      <Box x={120} y={740} w={820} h={250} at={c.sorry} hot={c.sorry} next={c.audit} color={C.blue} seed={2}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
          <T color={C.blue}>Apologize instead</T>
          <M color={sold > 180 ? C.bad : C.muted}>
            {sold} sold / 180 seats
          </M>
        </div>
        <svg width={770} height={150} style={{marginTop: 8}}>
          {Array.from({length: 36}).map((_, i) => {
            const filled = i < Math.round((sold / 185) * 36);
            return <rect key={i} x={(i % 18) * 30} y={14 + Math.floor(i / 18) * 44} width={22} height={34} rx={6} fill={filled ? C.blue : C.line} />;
          })}
          {f >= c.sorry + 100 && (
            <g opacity={prog(f, c.sorry + 100)} transform={`translate(0 ${Math.sin(f / 14) * 4})`}>
              <rect x={565} y={20} width={200} height={84} rx={16} fill={C.goodSoft} stroke={C.good} strokeWidth={4} />
              <text x={665} y={74} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={32} fill={C.good}>
                upgrade ↑
              </text>
            </g>
          )}
        </svg>
      </Box>
      <Box x={980} y={740} w={820} h={250} at={c.audit} hot={c.audit} color={C.good} seed={3}>
        <T color={C.good}>Trust, but verify</T>
        <div style={{display: 'flex', gap: 16, marginTop: 26, alignItems: 'center'}}>
          {['re-read', 'rerun', 'compare'].map((s, i) => (
            <React.Fragment key={s}>
              <div
                style={{
                  fontFamily: MONO,
                  fontWeight: 600,
                  fontSize: 32,
                  padding: '12px 20px',
                  borderRadius: 14,
                  border: `4px solid ${C.good}`,
                  backgroundColor: auditStep === i ? C.good : '#fff',
                  color: auditStep === i ? '#fff' : C.good,
                }}
              >
                {s}
              </div>
              {i < 2 && <div style={{fontFamily: HEAD, fontSize: 36, fontWeight: 700, color: C.muted}}>→</div>}
            </React.Fragment>
          ))}
          <div style={{fontFamily: HEAD, fontSize: 52, fontWeight: 700, color: C.good, transform: `rotate(${(f - c.audit) * 3}deg)`}}>↻</div>
        </div>
      </Box>
    </S13>
  );
};
