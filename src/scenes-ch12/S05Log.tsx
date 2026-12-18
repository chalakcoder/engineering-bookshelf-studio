import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {B, Box, S12, T, Tag, a, clamp, cues, pulse} from './kit';

const BALLS = ['1', '4', '•', '6', 'W', '2', '•', '1', '4', '•', '6', '1', '2', '•', '4'];
const ballCol = (b: string) => (b === '6' || b === '4' ? C.good : b === 'W' ? C.bad : C.blue);
const CX = (k: number) => 372 + (k - 30) * 92;
const LY = 440;

export const S05Log: React.FC = () => {
  const c = cues(5);
  const f = useCurrentFrame();
  const appearAt = (k: number) => (k <= 38 ? c.parts + (k - 30) * 6 : k <= 42 ? c.offset + 34 * (k - 38) : c.bookmark + 90 + (k - 43) * 70);
  const latest = BALLS.reduce((m, _b, i) => (f >= appearAt(30 + i) ? 30 + i : m), 29);
  const scoreAt = f < c.bookmark + 60 ? Math.min(latest, 42) : latest;
  const segDel = prog(f, c.lag + 40, 20);
  const hx = interpolate(f, [c.replay + 20, c.lag + 40], [130, 300], clamp);
  const missed = f >= c.lag + 40;
  const offP = prog(f, c.offset, 16);
  return (
    <S12 n={5} kicker="The chapter's hero" title="The log-based broker">
      <div style={{position: 'absolute', left: 120, top: 270, opacity: prog(f, c.log)}}>
        <Tag color={C.ink} size={32}>topic: live-score 🏏</Tag>
      </div>
      {/* old segment */}
      <div
        style={{
          position: 'absolute',
          left: 120,
          top: LY,
          width: 240,
          height: 100,
          boxSizing: 'border-box',
          borderRadius: 14,
          border: `4px ${segDel > 0.5 ? 'dashed' : 'solid'} ${segDel > 0.5 ? C.bad : C.muted}`,
          backgroundColor: segDel > 0.5 ? C.badSoft : C.line,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: MONO,
          fontWeight: 600,
          fontSize: 30,
          color: segDel > 0.5 ? C.bad : C.ink,
          opacity: prog(f, c.parts),
        }}
      >
        {segDel > 0.5 ? 'deleted' : 'balls 0–29'}
      </div>
      {BALLS.map((b, i) => {
        const k = 30 + i;
        const at = appearAt(k);
        const p = prog(f, at, 12);
        const col = ballCol(b);
        const s = k === 42 ? spot(f, c.bookmark, 0) : spot(f, at, 0);
        const head = k === latest;
        return (
          <React.Fragment key={k}>
            <div
              style={{
                position: 'absolute',
                left: CX(k),
                top: LY,
                width: 86,
                height: 100,
                boxSizing: 'border-box',
                borderRadius: 14,
                border: `4px solid ${col}`,
                backgroundColor: head ? a(col, 0.15) : '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: HEAD,
                fontWeight: 700,
                fontSize: 46,
                color: col,
                opacity: p,
                transform: `translateX(${(1 - p) * 40}px) scale(${1 + 0.12 * s})`,
                boxShadow: `0 0 0 ${8 * s}px ${a(col, 0.3)}`,
              }}
            >
              {b}
            </div>
            <div style={{position: 'absolute', left: CX(k), top: LY + 108, width: 86, textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: k === scoreAt && f >= c.bookmark ? C.blue : C.muted, opacity: p * offP}}>{k}</div>
          </React.Fragment>
        );
      })}
      {/* append arrow */}
      <div style={{position: 'absolute', left: CX(latest) + 96, top: LY + 22, fontFamily: HEAD, fontWeight: 700, fontSize: 48, color: C.ink, opacity: prog(f, c.parts + 30) * (0.4 + 0.6 * pulse(f, 6))}}>→</div>
      <div style={{position: 'absolute', left: 1060, top: 270, opacity: prog(f, c.parts + 40)}}>
        <Tag color={C.ink} bg={C.card} size={30} style={{border: `3px solid ${C.ink}`}}>
          append-only · reading never deletes
        </Tag>
      </div>
      {/* score app bookmark */}
      <div style={{position: 'absolute', left: Math.min(CX(scoreAt) - 120, 1470), top: 340 + drift(f, 1, 3), opacity: prog(f, c.bookmark)}}>
        <Tag color={C.blue} size={30}>Score app · 🔖 {scoreAt}</Tag>
      </div>
      <div style={{position: 'absolute', left: CX(scoreAt) + 30, top: 392 + drift(f, 1, 3), fontSize: 30, color: C.blue, lineHeight: 1, opacity: prog(f, c.bookmark)}}>▼</div>
      {/* highlights app replay */}
      <div style={{position: 'absolute', left: hx - 40, top: LY + 150, opacity: prog(f, c.replay), textAlign: 'left'}}>
        <div style={{fontSize: 30, color: missed ? C.bad : C.amber, lineHeight: 1, marginLeft: 30}}>▲</div>
        <Tag color={missed ? C.bad : C.amber} size={30}>
          {missed ? 'Highlights app · missed!' : 'Highlights app · replay from 0'}
        </Tag>
      </div>
      <Box x={120} y={730} w={820} h={230} at={c.offset} next={c.lag} color={C.blue} seed={2}>
        <T color={C.blue}>Offset = a bookmark</T>
        <B style={{marginTop: 12}}>order is guaranteed inside one partition</B>
        <B style={{marginTop: 6}}>crash? resume from the bookmark</B>
      </Box>
      <Box x={980} y={730} w={820} h={230} at={c.lag} color={C.bad} seed={3}>
        <T color={C.bad}>Disk = giant ring buffer</T>
        <B style={{marginTop: 12}}>old segments get deleted</B>
        <B style={{marginTop: 6}}>fall too far behind → you miss them</B>
      </Box>
    </S12>
  );
};
