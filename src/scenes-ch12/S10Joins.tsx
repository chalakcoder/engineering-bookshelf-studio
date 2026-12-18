import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, drift, prog, spot} from '../common';
import {B, Box, M, S12, T, Tag, cues, pulse} from './kit';

const Line: React.FC<{at: number; children: React.ReactNode; style?: React.CSSProperties}> = ({at, children, style}) => {
  const f = useCurrentFrame();
  const p = prog(f, at, 14);
  return <div style={{marginTop: 14, opacity: p, transform: `translateX(${(1 - p) * -20}px) scale(${1 + 0.06 * spot(f, at, 0)})`, transformOrigin: 'left center', ...style}}>{children}</div>;
};

const Plus: React.FC<{at: number}> = ({at}) => {
  const f = useCurrentFrame();
  return <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: C.muted, marginTop: 6, marginLeft: 20, opacity: prog(f, at), lineHeight: 1}}>⋈</div>;
};

const Arrow: React.FC<{at: number; col: string}> = ({at, col}) => {
  const f = useCurrentFrame();
  return <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: col, marginLeft: 20, opacity: prog(f, at), transform: `translateY(${f > at + 20 ? 4 * pulse(f, 6) : 0}px)`, lineHeight: 1, marginTop: 8}}>↓</div>;
};

export const S10Joins: React.FC = () => {
  const c = cues(10);
  const f = useCurrentFrame();
  const P = [
    {at: c.ss, next: c.st, col: C.blue},
    {at: c.st, next: c.tt, col: C.amber},
    {at: c.tt, next: c.common, col: C.good},
  ];
  const wrong = f >= c.tax + 60;
  return (
    <S12 n={10} kicker="Joining streams" title="Three kinds of stream join">
      <Box x={120} y={280} w={540} h={390} at={P[0].at} next={P[0].next} color={P[0].col} seed={0}>
        <T color={C.blue}>Stream ⋈ stream</T>
        <Line at={c.ss + 30}>
          <Tag color={C.blue} size={32}>🔍 search: biryani</Tag>
        </Line>
        <Plus at={c.ss + 50} />
        <Line at={c.ss + 70}>
          <Tag color={C.blue} size={32}>👆 click: result 3</Tag>
        </Line>
        <Arrow at={c.ss + 100} col={C.blue} />
        <Line at={c.ss + 120}>
          <Tag color={C.good} size={32}>clicked ✓ · within 1 h</Tag>
        </Line>
      </Box>
      <Box x={690} y={280} w={540} h={390} at={P[1].at} next={P[1].next} color={P[1].col} seed={1}>
        <T color={C.amber}>Stream ⋈ table</T>
        <Line at={c.st + 30}>
          <Tag color={C.amber} size={32}>order #88 · user 7</Tag>
        </Line>
        <Plus at={c.st + 50} />
        <Line at={c.st + 70}>
          <Tag color={C.ink} size={32}>profiles (CDC copy)</Tag>
        </Line>
        <Arrow at={c.st + 110} col={C.amber} />
        <Line at={c.st + 130}>
          <Tag color={C.good} size={32}>order #88 · Pune · gold</Tag>
        </Line>
      </Box>
      <Box x={1260} y={280} w={540} h={390} at={P[2].at} next={P[2].next} color={P[2].col} seed={2}>
        <T color={C.good}>Table ⋈ table</T>
        <Line at={c.tt + 30}>
          <Tag color={C.good} size={32}>posts</Tag>
        </Line>
        <Plus at={c.tt + 40} />
        <Line at={c.tt + 50}>
          <Tag color={C.good} size={32}>follows</Tag>
        </Line>
        <Arrow at={c.tt + 70} col={C.good} />
        <Line at={c.tt + 90}>
          <Tag color={C.ink} size={32}>📱 your home timeline</Tag>
        </Line>
      </Box>
      <Box x={120} y={710} w={720} h={250} at={c.common} next={c.tax} color={C.ink} seed={3}>
        <T>Every join keeps state</T>
        <B style={{marginTop: 12}}>so the order of events matters</B>
        <div style={{display: 'flex', gap: 10, marginTop: 18}}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} style={{width: 70, height: 34, borderRadius: 8, backgroundColor: C.ink, opacity: 0.25 + 0.75 * pulse(f + i * 8, 7)}} />
          ))}
        </div>
      </Box>
      <Box x={880} y={710} w={920} h={250} at={c.tax} hot={c.tax + 60} color={wrong ? C.bad : C.amber} seed={4}>
        <T color={C.amber}>Which GST rate?</T>
        <div style={{display: 'flex', gap: 16, alignItems: 'center', marginTop: 14}}>
          <Tag color={C.ink} size={32}>sale · 10 Sep</Tag>
          <span style={{fontSize: 36}}>⋈</span>
          <span style={{opacity: prog(f, c.tax + 40), transform: `translateY(${drift(f, 1, 2)}px)`, display: 'inline-block'}}>
            <Tag color={C.bad} size={32}>today's rate 12% ✗</Tag>
          </span>
        </div>
        <div style={{display: 'flex', gap: 16, alignItems: 'center', marginTop: 14, opacity: prog(f, c.tax + 150)}}>
          <M color={C.good}>fix:</M>
          <Tag color={C.good} size={32}>rate_id v1 → 18% ✓</Tag>
        </div>
      </Box>
    </S12>
  );
};
