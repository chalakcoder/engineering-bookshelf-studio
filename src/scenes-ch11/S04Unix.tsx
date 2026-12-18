import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, prog, spot} from '../common';
import {Box, M, Overlay, S11, T, Tag, Wire, a, cues, pulse} from './kit';

const X0 = 120;
const CW = 258;
const GAP = 26;
const cx = (i: number) => X0 + i * (CW + GAP);

export const S04Unix: React.FC = () => {
  const c = cues(4);
  const f = useCurrentFrame();
  const stages = [
    {cmd: 'cat', at: c.cat, rows: ['GET /home', 'GET /blog', 'GET /home', 'GET /faq', 'GET /home']},
    {cmd: "awk $7", at: c.awk, rows: ['/home', '/blog', '/home', '/faq', '/home']},
    {cmd: 'sort', at: c.sort, rows: ['/blog', '/faq', '/home', '/home', '/home']},
    {cmd: 'uniq -c', at: c.uniq, rows: ['1 /blog', '1 /faq', '3 /home']},
    {cmd: 'sort -rn', at: c.top, rows: ['3 /home', '1 /blog', '1 /faq']},
    {cmd: 'head -5', at: c.top + 50, rows: ['3 /home', '1 /blog', '1 /faq']},
  ];
  const nexts = [...stages.slice(1).map((s) => s.at), c.fast];
  return (
    <S11 n={4} kicker="Batch on one machine" title="The Unix pipeline">
      {stages.map((s, i) => {
        const sp = spot(f, s.at, 0.25);
        const on = f >= s.at;
        const dim = f >= nexts[i] && f < c.fast ? 0.7 : 1;
        const col = i === 5 ? C.good : i === 2 || i === 4 ? C.amber : C.blue;
        return (
          <React.Fragment key={s.cmd}>
            <div
              style={{
                position: 'absolute', left: cx(i), top: 290, width: CW, height: 86, boxSizing: 'border-box', borderRadius: 18,
                backgroundColor: on ? C.ink : '#fff', border: `4px solid ${on ? col : C.line}`, color: on ? '#fff' : C.muted,
                fontFamily: MONO, fontWeight: 600, fontSize: 34, display: 'flex', alignItems: 'center', justifyContent: 'center',
                opacity: prog(f, 10 + i * 6) * dim, transform: `scale(${1 + sp * 0.06})`, boxShadow: `0 0 0 ${8 * sp}px ${a(col, 0.3)}`,
              }}
            >
              {s.cmd}
            </div>
            <div style={{position: 'absolute', left: cx(i), top: 400, width: CW, height: 330, boxSizing: 'border-box', borderRadius: 18, backgroundColor: a(col, 0.08), border: `3px dashed ${a(col, on ? 0.6 : 0.2)}`, padding: '14px 12px', opacity: (0.35 + 0.65 * prog(f, s.at)) * dim}}>
              {s.rows.map((r, k) => {
                const p = prog(f, s.at + 8 + k * 6, 12);
                const hl = (i >= 2 && r.includes('/home')) || (i === 5 && k === 0);
                return (
                  <div key={k} style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, lineHeight: '58px', color: hl && on ? col : C.ink, opacity: on ? p : 0, whiteSpace: 'nowrap', transform: `translateX(${(1 - p) * -20}px)`}}>
                    {r}
                  </div>
                );
              })}
            </div>
          </React.Fragment>
        );
      })}
      <Overlay>
        {stages.slice(0, 5).map((s, i) => (
          <Wire key={i} x1={cx(i) + CW + 2} y1={333} x2={cx(i + 1) - 2} y2={333} at={stages[i + 1].at - 8} color={C.ink} width={5} flow period={30} head={false} />
        ))}
      </Overlay>
      <Box x={120} y={770} w={1040} h={190} at={c.log} color={C.ink} seed={1}>
        <M>ACCESS.LOG · 20 GB</M>
        <div style={{height: 110, overflow: 'hidden', marginTop: 6, position: 'relative', maskImage: 'linear-gradient(transparent, #000 25%, #000 75%, transparent)', WebkitMaskImage: 'linear-gradient(transparent, #000 25%, #000 75%, transparent)'}}>
          {Array.from({length: 6}).map((_, k) => {
            const y = (((k * 40 - f * 1.2) % 240) + 240) % 240 - 40;
            const urls = ['/home', '/blog', '/faq', '/home', '/about', '/home'];
            return (
              <div key={k} style={{position: 'absolute', top: y, left: 0, fontFamily: MONO, fontSize: 30, color: C.muted, whiteSpace: 'nowrap'}}>
                66.249.1.{k * 7} - [08/Dec 02:1{k}] "GET <b style={{color: C.blue}}>{urls[k]}</b> HTTP/1.1" 200
              </div>
            );
          })}
        </div>
      </Box>
      <Box x={1200} y={770} w={600} h={190} at={20} hot={c.fast} color={C.good} seed={2}>
        {f < c.fast ? (
          <>
            <M>QUESTION</M>
            <T style={{marginTop: 8}}>Top 5 pages?</T>
          </>
        ) : (
          <>
            <T color={C.good}>6 tiny tools</T>
            <div style={{display: 'flex', gap: 12, marginTop: 14, alignItems: 'center'}}>
              <Tag color={C.good} size={32}>GBs in seconds</Tag>
              <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: C.good, opacity: 0.5 + 0.5 * pulse(f, 8)}}>⚡</div>
            </div>
          </>
        )}
      </Box>
    </S11>
  );
};
