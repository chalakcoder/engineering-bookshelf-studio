import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, prog, spot} from '../common';
import {B, Box, M, Overlay, S8, T, Wire, cues, pulse} from './kit';

const MAILS = [
  {t: 'Invoice #8812', unread: true},
  {t: 'Team lunch Friday', unread: false},
  {t: 'Build #4471 passed', unread: false},
];

export const S04Multi: React.FC = () => {
  const c = cues(4);
  const f = useCurrentFrame();
  const badgeHot = spot(f, c.dirty + 20, 0.4) + (f > c.dirty ? 0.25 * pulse(f, 10) : 0);
  const ackFail = f >= c.acklost + 40;
  return (
    <S8 n={4} kicker="Multi-object writes" title="Two writes, one unit">
      <Box x={120} y={290} w={780} h={440} at={c.two} next={c.retry} color={C.blue} seed={0}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <T>User 2's inbox</T>
          <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
            <M>UNREAD</M>
            <div style={{width: 76, height: 76, borderRadius: 38, backgroundColor: C.bad, color: '#fff', fontFamily: HEAD, fontWeight: 700, fontSize: 46, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 0 ${10 * badgeHot}px ${C.bad}44`}}>
              0
            </div>
          </div>
        </div>
        <div style={{marginTop: 20}}>
          {MAILS.map((m, i) => {
            const p = i === 0 ? prog(f, c.dirty, 18) : 1;
            return (
              <div key={m.t} style={{display: 'flex', alignItems: 'center', gap: 18, height: 84, borderTop: `3px solid ${C.line}`, opacity: p, transform: `translateX(${(1 - p) * -40}px)`}}>
                <div style={{width: 22, height: 22, borderRadius: 11, backgroundColor: m.unread ? C.blue : 'transparent', border: `3px solid ${m.unread ? C.blue : C.line}`}} />
                <B size={38} style={{fontWeight: m.unread ? 700 : 400}}>
                  {m.t}
                </B>
                {m.unread && <M color={C.blue}>NEW</M>}
              </div>
            );
          })}
        </div>
      </Box>
      <Box x={120} y={760} w={380} h={200} at={c.dirty + 30} next={c.atomic} color={C.bad} bg={C.badSoft} seed={1}>
        <M color={C.bad}>NO ISOLATION</M>
        <T size={44} style={{marginTop: 8}}>Dirty read</T>
        <B size={36} color={C.muted}>list ≠ badge</B>
      </Box>
      <Box x={520} y={760} w={380} h={200} at={c.atomic} next={c.retry} color={C.bad} bg={C.badSoft} seed={2}>
        <M color={C.bad}>NO ATOMICITY</M>
        <T size={44} style={{marginTop: 8}}>+1 fails</T>
        <B size={36} color={C.muted}>out of sync forever</B>
      </Box>

      {/* Retry traps */}
      <Box x={980} y={290} w={300} h={120} at={c.retry} color={C.ink} seed={3} style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <T>Client</T>
      </Box>
      <Box x={1500} y={290} w={300} h={120} at={c.retry} color={C.ink} seed={4} style={{display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <T>Database</T>
      </Box>
      <Overlay>
        <Wire x1={1290} y1={325} x2={1490} y2={325} at={c.retry + 10} color={C.blue} flow period={40} />
        <Wire x1={1490} y1={378} x2={1290} y2={378} at={c.acklost + 20} color={C.bad} stop={0.5} />
        {ackFail && (
          <text x={1390} y={392} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={56} fill={C.bad} opacity={0.6 + 0.4 * pulse(f, 8)}>
            ✗
          </text>
        )}
      </Overlay>
      <Box x={980} y={450} w={820} h={150} at={c.retry} next={c.acklost} color={C.blue} seed={5}>
        <T size={44}>↺ Abort, then retry</T>
        <B size={36} color={C.muted}>simple... but with traps</B>
      </Box>
      <Box x={980} y={625} w={820} h={150} at={c.acklost} next={c.email} color={C.amber} seed={6}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <T size={44}>Committed, ack lost</T>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 44, color: C.bad, opacity: prog(f, c.acklost + 70)}}>runs ×2</div>
        </div>
        <B size={36} color={C.muted}>retry repeats the work: dedupe it</B>
      </Box>
      <Box x={980} y={800} w={820} h={160} at={c.email} color={C.bad} seed={7}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <T size={44}>Email outside the DB</T>
          <div style={{display: 'flex', gap: 10}}>
            {[0, 1].map((i) => (
              <div key={i} style={{width: 76, height: 52, border: `4px solid ${C.bad}`, borderRadius: 8, position: 'relative', opacity: prog(f, c.email + 20 + i * 25), transform: `translateY(${Math.sin(f / 10 + i) * 4}px)`}}>
                <svg width={68} height={44} style={{position: 'absolute', left: 0, top: 0}}>
                  <polyline points="0,0 34,24 68,0" fill="none" stroke={C.bad} strokeWidth={4} />
                </svg>
              </div>
            ))}
          </div>
        </div>
        <B size={36} color={C.muted}>sent again on every retry</B>
      </Box>
    </S8>
  );
};
