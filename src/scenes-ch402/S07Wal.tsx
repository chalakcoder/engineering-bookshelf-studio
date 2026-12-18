import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Chip, Ghost, LoopPacket, Packet, Panel, S402, Slot, cues, pulse} from './kit';

const Tile: React.FC<{t: string; col: string; bg: string; s?: number; p?: number; dot?: boolean}> = ({t, col, bg, s = 0, p = 1, dot}) => (
  <div
    style={{
      position: 'relative',
      width: 170,
      height: 150,
      borderRadius: 14,
      backgroundColor: bg,
      border: `4px solid ${col}`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: MONO,
      fontWeight: 600,
      fontSize: 36,
      color: C.ink,
      opacity: p,
      transform: `scale(${1 + 0.06 * s})`,
      boxShadow: s > 0.02 ? `0 0 0 ${7 * s}px ${col}44` : undefined,
    }}
  >
    {t}
    {dot && <div style={{position: 'absolute', right: 8, top: 8, width: 18, height: 18, borderRadius: 9, backgroundColor: C.amber}} />}
  </div>
);

export const S07Wal: React.FC = () => {
  const c = cues(7);
  const frame = useCurrentFrame();
  const steps = [
    {at: c.first, n: '1', t: 'Append to WAL', col: C.blue},
    {at: c.fsync, n: '2', t: 'fsync: on disk', col: C.amber},
    {at: c.then, n: '3', t: 'Then the pages', col: C.good},
  ];
  const recs = [
    {t: '#900 …', at: 10},
    {t: '#901 …', at: 20},
    {t: '#902 split p42', at: c.first + 30},
    {t: '#903 334→p87', at: c.first + 70},
  ];
  const synced = frame >= c.fsync + 20;
  const replay = frame >= c.replay;
  const crashFlash = replay ? Math.max(0, 1 - (frame - c.replay) / 25) : 0;
  const replayIdx = replay ? Math.min(3, Math.floor((frame - c.replay - 30) / 20)) : -1;
  const consistent = frame >= c.replay + 120;
  const lazy = frame >= c.lazy;
  // dirty pages pile up in RAM, then go out in a batch every 150 frames
  const cyc = lazy ? (frame - c.lazy) % 150 : 0;
  const dirtyN = lazy ? Math.min(4, Math.floor(cyc / 25)) : frame >= c.then + 20 ? 1 : 0;
  return (
    <S402 n={7} kicker="B-trees · crash safety" title="The write-ahead log saves the tree">
      {steps.map((s, i) => {
        const p = prog(frame, s.at, 18);
        const sp = spot(frame, s.at, 0.15);
        const next = steps[i + 1]?.at ?? c.replay;
        return (
          <div
            key={s.n}
            style={{
              position: 'absolute',
              left: 120 + i * 570,
              top: 290,
              width: 540,
              height: 140,
              boxSizing: 'border-box',
              borderRadius: 24,
              backgroundColor: C.card,
              border: `4px solid ${sp > 0.05 ? s.col : C.line}`,
              borderLeft: `14px solid ${s.col}`,
              padding: '18px 26px',
              display: 'flex',
              alignItems: 'center',
              gap: 22,
              opacity: p * (1 - 0.35 * prog(frame, next, 20)),
              transform: `translateY(${(1 - p) * 24}px) scale(${1 + 0.04 * sp})`,
              boxShadow: sp > 0.02 ? `0 0 0 ${8 * sp}px ${s.col}44` : '0 14px 40px rgba(20,24,33,0.08)',
            }}
          >
            <div style={{width: 70, height: 70, borderRadius: 35, backgroundColor: s.col, color: '#fff', fontFamily: HEAD, fontWeight: 700, fontSize: 42, textAlign: 'center', lineHeight: '70px', flexShrink: 0}}>{s.n}</div>
            <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 46}}>{s.t}</div>
          </div>
        );
      })}

      {/* the log */}
      <div style={{position: 'absolute', left: 120, top: 470, opacity: prog(frame, 8, 18)}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginBottom: 10}}>write-ahead log · append-only</div>
        <div style={{display: 'flex', gap: 12}}>
          {recs.map((r, i) => {
            const isNew = i >= 2;
            const hit = replayIdx === i || (consistent && i >= 2);
            return (
              <Slot
                key={r.t}
                t={r.t}
                w={i < 2 ? 160 : 290}
                color={hit ? C.good : isNew ? C.blue : C.muted}
                p={prog(frame, r.at, 16)}
                s={Math.max(spot(frame, r.at, 0), replayIdx === i ? 0.8 : 0)}
              />
            );
          })}
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: C.amber, opacity: synced ? 1 : 0, transform: `scale(${1 + 0.1 * spot(frame, c.fsync + 20, 0)})`, alignSelf: 'center'}}>✓</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 1080, top: 478, opacity: prog(frame, c.fsync + 20, 16)}}>
        <Chip color={C.amber} bg={C.amberSoft} size={30}>durable</Chip>
      </div>
      <div style={{position: 'absolute', left: 1300, top: 470, display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-start'}}>
        {[
          {t: 'PostgreSQL: WAL', at: c.real},
          {t: 'InnoDB: redo log', at: c.real + 60},
          {t: '+ doublewrite area', at: c.real + 150},
        ].map((x, i) => (
          <div key={x.t} style={{opacity: prog(frame, x.at, 16), transform: `translateX(${(1 - prog(frame, x.at, 16)) * 30 + drift(frame, i, 2)}px) scale(${1 + 0.05 * spot(frame, x.at, 0)})`}}>
            <Chip color={i === 2 ? C.amber : C.ink} bg={i === 2 ? C.amberSoft : C.blueSoft} size={32}>
              {x.t}
            </Chip>
          </div>
        ))}
      </div>

      <Ghost x={120} y={680} w={820} h={290} p={prog(frame, 20, 20)} gone={prog(frame, c.then, 10)} label="RAM" />
      <Ghost x={980} y={680} w={820} h={290} p={prog(frame, 20, 20)} gone={prog(frame, c.then, 10)} label="disk" />
      {/* RAM buffer pool */}
      <Panel x={120} y={680} w={820} h={290} title="Buffer pool (RAM)" color={C.amber} p={prog(frame, c.then, 18)} s={spot(frame, c.lazy, 0.1)}>
        <div style={{display: 'flex', gap: 18, marginTop: 18}}>
          {['p42', 'p87', 'p88', 'p12'].map((t, i) => (
            <Tile key={t} t={t} col={i < dirtyN ? C.amber : C.line} bg={i < dirtyN ? C.amberSoft : C.card} dot={i < dirtyN} s={i === dirtyN - 1 && lazy ? Math.max(0, 1 - (cyc % 25) / 25) * 0.6 : 0} />
          ))}
        </div>
      </Panel>
      {/* disk */}
      <Panel x={980} y={680} w={820} h={290} title="Pages on disk" color={consistent ? C.good : C.blue} p={prog(frame, c.then, 18)} s={spot(frame, c.replay + 120, 0.1)}>
        <div style={{display: 'flex', gap: 18, marginTop: 18}}>
          {['p42', 'p87', 'p88', 'p12'].map((t, i) => (
            <Tile key={t} t={t} col={consistent && i < 3 ? C.good : C.line} bg={consistent && i < 3 ? C.goodSoft : C.card} s={consistent && i < 3 ? spot(frame, c.replay + 120 + i * 8, 0) : 0} />
          ))}
        </div>
      </Panel>
      {/* crash and replay */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, backgroundColor: C.ink, opacity: crashFlash * 0.45}} />
      <div style={{position: 'absolute', left: 1530, top: 700, fontFamily: HEAD, fontWeight: 700, fontSize: 36, color: consistent ? C.good : C.bad, opacity: prog(frame, c.replay, 14)}}>
        {consistent ? 'consistent ✓' : 'replaying…'}
      </div>
      <Packet x1={700} y1={570} x2={1290} y2={830} at={c.replay + 30} len={60} color={C.good} label="replay" />
      {lazy && <LoopPacket x1={860} y1={860} x2={1000} y2={860} from={c.lazy + 110} period={150} color={C.amber} label="batch" />}
      <div style={{position: 'absolute', left: 120, top: 640, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.amber, opacity: prog(frame, c.lazy + 20, 16), transform: `translateX(${pulse(frame, c.lazy + 20, 150) * 6}px)`}}>
        dirty pages wait, then flush lazily
      </div>
    </S402>
  );
};
