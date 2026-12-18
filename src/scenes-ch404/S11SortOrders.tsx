import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, CITY_COL, Fact, HEAD, Layer, LoopPacket, MONO, S404, Wire, cues, drift, prog, spot} from './kit';

const R: [string, string][] = [
  ['Mon', 'Delhi'],
  ['Wed', 'Pune'],
  ['Tue', 'Mumbai'],
  ['Mon', 'Pune'],
  ['Wed', 'Delhi'],
  ['Tue', 'Delhi'],
  ['Mon', 'Mumbai'],
  ['Wed', 'Pune'],
];
const DO: Record<string, number> = {Mon: 0, Tue: 1, Wed: 2};
const CO: Record<string, number> = {Delhi: 0, Mumbai: 1, Pune: 2};
const order = (key: 0 | 1) => {
  const idx = R.map((_, i) => i).sort((a, b) => (key === 0 ? DO[R[a][0]] - DO[R[b][0]] : CO[R[a][1]] - CO[R[b][1]]) || a - b);
  const pos: number[] = [];
  idx.forEach((i, k) => (pos[i] = k));
  return pos;
};
const POS_A = order(0);
const POS_B = order(1);
const DATE_COL: Record<string, string> = {Mon: C.blue, Tue: C.amber, Wed: C.good};
const SHORT: Record<string, string> = {Delhi: 'Del', Mumbai: 'Mum', Pune: 'Pune', Mon: 'Mon', Tue: 'Tue', Wed: 'Wed'};

const TX = 960;
const TW = 94;

const Copy: React.FC<{y: number; name: string; sortBy: string; pos: number[]; mv: number; hl: (r: [string, string]) => boolean; p: number; s: number; color: string}> = ({y, name, sortBy, pos, mv, hl, p, s, color}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: 820, top: y, width: 980, height: 300, opacity: p}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 24, backgroundColor: C.card, border: `4px solid ${s > 0.05 ? color : C.line}`, borderTop: `12px solid ${color}`, boxShadow: s > 0.02 ? `0 0 0 ${8 * s}px ${color}44` : '0 14px 40px rgba(20,24,33,0.07)'}} />
      <div style={{position: 'absolute', left: 24, top: 18, fontFamily: HEAD, fontWeight: 700, fontSize: 44}}>{name}</div>
      <div style={{position: 'absolute', right: 24, top: 26, fontFamily: MONO, fontWeight: 600, fontSize: 30, color}}>{sortBy}</div>
      {(['date', 'city'] as const).map((lab, row) => (
        <React.Fragment key={lab}>
          <div style={{position: 'absolute', left: 24, top: 100 + row * 95, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, lineHeight: '70px'}}>{lab}</div>
          {R.map((r, i) => {
            const x = TX - 820 + (i + (pos[i] - i) * mv) * (TW + 6);
            const v = r[row];
            const col = row === 0 ? DATE_COL[v] : CITY_COL[v];
            const on = hl(r);
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: x,
                  top: 100 + row * 95 + (row === 0 ? drift(frame, i, 1.5) : -drift(frame, i, 1.5)),
                  width: TW,
                  height: 70,
                  boxSizing: 'border-box',
                  borderRadius: 12,
                  backgroundColor: on ? col : col + '26',
                  border: `3px solid ${col}`,
                  color: on ? '#fff' : C.ink,
                  fontFamily: MONO,
                  fontWeight: 600,
                  fontSize: 30,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {SHORT[v]}
              </div>
            );
          })}
        </React.Fragment>
      ))}
    </div>
  );
};

export const S11SortOrders: React.FC = () => {
  const c = cues(11);
  const frame = useCurrentFrame();
  const mv = prog(frame, c.diff, 50);
  const pickP = prog(frame, c.pick, 20);
  const qs = [
    {t: "date = 'Mon'", y: 300, col: C.blue},
    {t: "city = 'Pune'", y: 450, col: C.good},
  ];
  return (
    <S404 n={11} kicker="Sort order" title="Several sort orders">
      {qs.map((q, i) => {
        const p = prog(frame, c.queries + i * 40, 16);
        return (
          <div
            key={q.t}
            style={{
              position: 'absolute',
              left: 120,
              top: q.y,
              width: 600,
              height: 120,
              boxSizing: 'border-box',
              borderRadius: 20,
              backgroundColor: '#1C2130',
              border: `4px solid ${q.col}`,
              padding: '12px 22px',
              opacity: p,
              transform: `translateY(${(1 - p) * 20 + drift(frame, i, 2)}px) scale(${1 + 0.04 * spot(frame, c.queries + i * 40, 0)})`,
            }}
          >
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#9AA0B4'}}>query {i + 1} · WHERE</div>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 40, color: '#fff'}}>{q.t}</div>
          </div>
        );
      })}
      <Copy y={290} name="Copy A" sortBy={frame >= c.diff ? 'sorted by date' : 'replica'} pos={POS_A} mv={mv} hl={(r) => frame >= c.pick && r[0] === 'Mon'} p={frame < c.copies ? 0.3 : prog(frame, c.copies, 18)} s={spot(frame, c.copies, 0.05) + spot(frame, c.diff, 0)} color={C.blue} />
      <Copy y={640} name="Copy B" sortBy={frame >= c.diff ? 'sorted by city' : 'replica'} pos={POS_B} mv={mv} hl={(r) => frame >= c.pick && r[1] === 'Pune'} p={frame < c.copies ? 0.3 : prog(frame, c.copies + 20, 18)} s={spot(frame, c.copies + 20, 0.05) + spot(frame, c.diff + 30, 0)} color={C.good} />
      <Layer>
        <Wire x1={725} y1={360} x2={812} y2={440} p={pickP} color={C.blue} dots={0} />
        <Wire x1={722} y1={540} x2={845} y2={655} p={pickP} color={C.good} dots={0} />
      </Layer>
      <LoopPacket x1={725} y1={360} x2={812} y2={440} from={c.pick + 20} period={70} color={C.blue} label="Q1" />
      <LoopPacket x1={722} y1={540} x2={845} y2={655} from={c.pick + 40} period={70} color={C.good} label="Q2" />
      <Fact x={120} y={620} w={640} h={170} at={c.vs} next={c.cost} color={C.amber} title="Not an index" line={'no pointers: each copy\nholds the full columns'} seed={2} />
      <Fact x={120} y={820} w={640} h={170} at={c.cost} color={C.bad} title="Cost" line={'every write goes into\nevery copy, in its order'} seed={3} />
    </S404>
  );
};
