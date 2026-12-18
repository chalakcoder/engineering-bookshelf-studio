import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Chip, Ghost, LoopPacket, Panel, S402, cues, pulse} from './kit';

const Step: React.FC<{t: string; col: string; bg: string; p: number; s?: number; strike?: boolean; w?: number}> = ({t, col, bg, p, s = 0, strike, w}) => (
  <div
    style={{
      width: w,
      textAlign: 'center',
      fontFamily: MONO,
      fontWeight: 600,
      fontSize: 30,
      color: col,
      backgroundColor: bg,
      border: `3px solid ${col}`,
      borderRadius: 12,
      padding: '8px 14px',
      opacity: p,
      transform: `translateY(${(1 - p) * 14}px) scale(${1 + 0.07 * s})`,
      textDecoration: strike ? 'line-through' : undefined,
      whiteSpace: 'nowrap',
      boxSizing: 'border-box',
    }}
  >
    {t}
  </div>
);
const Arr: React.FC<{p: number}> = ({p}) => <div style={{fontFamily: MONO, fontSize: 32, color: C.muted, opacity: p}}>→</div>;
const Row: React.FC<{label: string; p: number; children: React.ReactNode}> = ({label, p, children}) => (
  <div style={{marginTop: 22, opacity: p}}>
    <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginBottom: 10}}>{label}</div>
    <div style={{display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'nowrap'}}>{children}</div>
  </div>
);

export const S11Speed: React.FC = () => {
  const c = cues(11);
  const frame = useCurrentFrame();
  const r = c.lsmr;
  const checks = [
    {t: 'memtable', ok: false},
    {t: 'seg 3', ok: false},
    {t: 'seg 2', ok: false},
    {t: 'seg 1 ✓', ok: true},
  ];
  const thumbP = prog(frame, c.thumb, 18);
  const testP = prog(frame, c.test, 14);
  return (
    <S402 n={11} kicker="Showdown · round 1" title="Reads vs writes: the rule of thumb">
      <Panel x={120} y={290} w={820} h={510} title="LSM-tree" color={C.amber} p={prog(frame, 6, 18)} s={Math.max(spot(frame, c.lsmw, 0.1), spot(frame, c.lsmr, 0.1))} dim={prog(frame, c.btr, 20) * (1 - prog(frame, c.lsmr, 20)) * 0.4}>
        <Row label="write" p={prog(frame, c.lsmw, 16)}>
          <Step t="memtable (RAM)" col={C.amber} bg={C.amberSoft} p={prog(frame, c.lsmw + 20, 14)} />
          <div style={{fontFamily: MONO, fontSize: 32, color: C.muted, opacity: prog(frame, c.lsmw + 40, 14)}}>+</div>
          <Step t="log append" col={C.amber} bg={C.amberSoft} p={prog(frame, c.lsmw + 40, 14)} />
          <Step t="fast ✓" col={C.good} bg={C.goodSoft} p={prog(frame, c.lsmw + 90, 14)} s={spot(frame, c.lsmw + 90, 0)} />
        </Row>
        <Row label="read key 334" p={prog(frame, r, 16)}>
          {checks.map((ch, i) => (
            <React.Fragment key={ch.t}>
              {i > 0 && <Arr p={prog(frame, r + 30 + i * 30, 12)} />}
              <Step t={ch.t} col={ch.ok ? C.good : C.muted} bg={ch.ok ? C.goodSoft : C.card} p={prog(frame, r + 30 + i * 30, 12)} s={spot(frame, r + 30 + i * 30, 0)} strike={!ch.ok && frame >= r + 50 + i * 30} />
            </React.Fragment>
          ))}
        </Row>
        <div style={{display: 'flex', gap: 14, marginTop: 24}}>
          <div style={{opacity: prog(frame, r + 150, 16)}}>
            <Chip color={C.ink} bg={C.line} size={30}>Bloom filters help</Chip>
          </div>
          <div style={{opacity: prog(frame, r + 220, 16), transform: `scale(${1 + 0.05 * spot(frame, r + 220, 0)})`}}>
            <Chip color={C.bad} bg={C.badSoft} size={30}>range: merge every segment</Chip>
          </div>
        </div>
      </Panel>
      <Panel x={980} y={290} w={820} h={510} title="B-tree" color={C.blue} p={prog(frame, 12, 18)} s={spot(frame, c.btr, 0.1)} dim={prog(frame, c.lsmr, 20) * (1 - prog(frame, c.thumb, 20)) * 0.4}>
        <Row label="read key 334" p={prog(frame, c.btr, 16)}>
          {['root', 'interior', 'leaf ✓'].map((t, i) => (
            <React.Fragment key={t}>
              {i > 0 && <Arr p={prog(frame, c.btr + 20 + i * 25, 12)} />}
              <Step t={t} col={i === 2 ? C.good : C.blue} bg={i === 2 ? C.goodSoft : C.blueSoft} p={prog(frame, c.btr + 20 + i * 25, 12)} s={spot(frame, c.btr + 20 + i * 25, 0)} />
            </React.Fragment>
          ))}
        </Row>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.blue, marginTop: 14, opacity: prog(frame, c.btr + 100, 16)}}>each key lives in exactly one place</div>
        <Row label="write" p={prog(frame, c.btr + 60, 16) * 0.85}>
          <Step t="WAL" col={C.blue} bg={C.card} p={1} />
          <Arr p={1} />
          <Step t="find leaf" col={C.blue} bg={C.card} p={1} />
          <Arr p={1} />
          <Step t="rewrite page" col={C.blue} bg={C.card} p={1} />
        </Row>
      </Panel>
      <LoopPacket x1={170} y1={400} x2={620} y2={400} from={c.lsmw + 100} period={70} color={C.amber} label="w" until={c.lsmr} />
      <Ghost x={120} y={830} w={1680} h={130} p={prog(frame, 20, 20)} gone={prog(frame, c.thumb, 10)} label="the verdict" />
      {/* scoreboard */}
      <div style={{position: 'absolute', left: 120, top: 840, display: 'flex', gap: 24, alignItems: 'center', opacity: thumbP, transform: `translateY(${(1 - thumbP) * 20}px)`}}>
        <div style={{transform: `translateY(${drift(frame, 1, 2)}px) scale(${1 + 0.05 * spot(frame, c.thumb, 0)})`}}>
          <Chip color="#fff" bg={C.amber} size={40}>
            write-heavy → LSM
          </Chip>
        </div>
        <div style={{transform: `translateY(${drift(frame, 2, 2)}px) scale(${1 + 0.05 * spot(frame, c.thumb + 60, 0)})`, opacity: prog(frame, c.thumb + 60, 16)}}>
          <Chip color="#fff" bg={C.blue} size={40}>
            read-heavy → B-tree
          </Chip>
        </div>
      </div>
      <div
        style={{
          position: 'absolute',
          left: 1290,
          top: 830,
          fontFamily: HEAD,
          fontWeight: 700,
          fontSize: 44,
          color: C.bad,
          border: `5px solid ${C.bad}`,
          borderRadius: 16,
          padding: '6px 20px',
          opacity: testP,
          transform: `rotate(-4deg) scale(${1.3 - 0.3 * testP + 0.05 * pulse(frame, c.test + 20, 60)})`,
          whiteSpace: 'nowrap',
        }}
      >
        test YOUR workload
      </div>
    </S402>
  );
};
