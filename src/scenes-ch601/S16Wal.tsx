import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Chip, Cross, Layer, LoopPacket, S601, Wire, cues, lit} from './kit';

const RECS = ['blk 7731', 'blk 7731', 'blk 0412', 'blk 9020', 'blk 0412', 'blk 3318', 'blk 7731', 'blk 1207'];

/** One storage engine: an append-only WAL tape on top, the pages it updates below. */
const Engine: React.FC<{x: number; title: string; col: string; start: number; lagF?: number; p: number; s?: number}> = ({x, title, col, start, lagF = 0, p, s = 0}) => {
  const frame = useCurrentFrame();
  const shown = frame < start + lagF ? 0 : Math.floor((frame - start - lagF) / 30) + 1;
  const recent = shown > 0 ? RECS[(shown - 1) % RECS.length] : '';
  const visible = Array.from({length: Math.min(3, shown)}, (_, k) => RECS[(shown - Math.min(3, shown) + k) % RECS.length]);
  return (
    <div style={{position: 'absolute', left: x, top: 300, width: 640, height: 330, boxSizing: 'border-box', padding: '16px 24px', borderRadius: 24, backgroundColor: C.card, border: `4px solid ${s > 0.05 ? col : C.line}`, borderLeft: `14px solid ${col}`, opacity: p, transform: `translateY(${(1 - p) * 24 + drift(frame, x, 3)}px) scale(${1 + 0.03 * s})`, boxShadow: s > 0.02 ? `0 0 0 ${8 * s}px ${col}44` : '0 14px 40px rgba(20,24,33,0.08)'}}>
      <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 42}}>{title}</div>
      <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginTop: 6}}>WAL (append-only)</div>
      <div style={{display: 'flex', gap: 8, marginTop: 6, height: 52}}>
        {visible.map((r, i) => (
          <div key={`${shown}-${i}`} style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#fff', backgroundColor: i === visible.length - 1 ? col : C.muted, borderRadius: 10, padding: '6px 10px', whiteSpace: 'nowrap'}}>
            {r}
          </div>
        ))}
      </div>
      <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginTop: 12}}>pages</div>
      <div style={{display: 'flex', gap: 10, marginTop: 6}}>
        {['0412', '1207', '3318', '7731', '9020'].map((b) => {
          const hot = recent.endsWith(b);
          return (
            <div key={b} style={{width: 104, height: 50, borderRadius: 10, border: `3px solid ${hot ? col : C.line}`, backgroundColor: hot ? `${col}22` : '#F3F1EA', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: hot ? col : C.muted, textAlign: 'center', lineHeight: '44px'}}>
              {b}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const S16Wal: React.FC = () => {
  const c = cues(16);
  const frame = useCurrentFrame();
  const eBytes = lit(frame, c.bytes, undefined, C.ink);
  const eVer = lit(frame, c.version, c.ideal, C.bad);
  const eIdeal = lit(frame, c.ideal, undefined, C.good);
  const steps = ['upgrade followers', 'fail over', 'upgrade old leader'];
  return (
    <S601 n={16} kicker="Replication logs · 2 of 3" title="Write-ahead log shipping">
      <Engine x={120} title="Leader" col={C.amber} start={c.already} p={prog(frame, 0, 18)} s={spot(frame, c.already, 0.1)} />
      <Engine x={1160} title="Follower" col={C.blue} start={c.ship + 20} lagF={15} p={prog(frame, c.ship, 18)} s={spot(frame, c.ship + 40, 0.1)} />
      <Layer>
        <Wire x1={770} y1={470} x2={1150} y2={470} p={prog(frame, c.ship, 18)} color={C.amber} dots={0} />
      </Layer>
      <LoopPacket x1={770} y1={470} x2={1150} y2={470} from={c.ship + 10} period={60} color={C.amber} label="WAL bytes" />
      <div style={{position: 'absolute', left: 800, top: 520, width: 320, textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, opacity: prog(frame, c.ship + 30, 14)}}>
        same log, replayed
      </div>
      {/* real systems */}
      <div style={{position: 'absolute', left: 120, top: 665, display: 'flex', gap: 14}}>
        {['PostgreSQL streaming replication', 'Oracle'].map((t, i) => (
          <div key={t} style={{opacity: prog(frame, c.pg + i * 30, 14), transform: `translateY(${drift(frame, i, 2)}px)`}}>
            <Chip color={C.ink} bg={C.blueSoft} size={32}>
              {t}
            </Chip>
          </div>
        ))}
      </div>
      {/* what a record looks like */}
      <div style={{position: 'absolute', left: 1080, top: 655, width: 720, boxSizing: 'border-box', padding: '12px 22px', borderRadius: 20, backgroundColor: C.ink, ...eBytes.style}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: '#FFB938'}}>block 7731 · offset 112</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: '#E6E8F0'}}>bytes: 3f 9a 00 1c e2 07 …</div>
      </div>
      {/* version lock-in */}
      <div style={{position: 'absolute', left: 120, top: 785, width: 860, boxSizing: 'border-box', padding: '16px 24px', borderRadius: 24, backgroundColor: C.badSoft, border: `4px solid ${C.bad}`, ...eVer.style}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <Chip color="#fff" bg={C.amber} size={34}>
            leader: old ver
          </Chip>
          <div style={{fontFamily: MONO, fontSize: 36, color: C.bad}}>⇢</div>
          <Chip color="#fff" bg={C.blue} size={34}>
            follower: new ver
          </Chip>
        </div>
        <Cross x={760} y={50} size={70} p={prog(frame, c.version + 40, 12)} />
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 38, color: C.bad, marginTop: 14}}>Versions must match ⇒ downtime</div>
      </div>
      {/* the dream */}
      <div style={{position: 'absolute', left: 1020, top: 785, width: 780, boxSizing: 'border-box', padding: '16px 24px', borderRadius: 24, backgroundColor: C.goodSoft, border: `4px solid ${C.good}`, ...eIdeal.style}}>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 36, color: C.good}}>If the log crossed versions:</div>
        <div style={{display: 'flex', gap: 10, marginTop: 10, flexWrap: 'wrap'}}>
          {steps.map((t, i) => {
            const at = c.ideal + 50 + i * 45;
            return (
              <div key={t} style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#fff', backgroundColor: C.good, borderRadius: 12, padding: '6px 12px', opacity: prog(frame, at, 12), transform: `scale(${1 + 0.08 * spot(frame, at, 0)})`}}>
                {i + 1} {t}
              </div>
            );
          })}
        </div>
      </div>
    </S601>
  );
};
