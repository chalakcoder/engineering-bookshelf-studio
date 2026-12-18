import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Banner, C, Chip, MONO, Panel, S403, TRow, Txt, cues, drift, prog, spot} from './kit';

const BOOK = [
  ['Iyer', 'Anil', '98450…'],
  ['Iyer', 'Meera', '98861…'],
  ['Khan', 'Anil', '99001…'],
  ['Khan', 'Zoya', '97422…'],
  ['Rao', 'Anil', '98100…'],
  ['Rao', 'Divya', '99160…'],
];
const BW = [200, 220, 300];
const IDX = [
  ['3', 'Oct 02'],
  ['7', 'Sep 28'],
  ['7', 'Oct 03'],
  ['7', 'Oct 05'],
  ['7', 'Nov 01'],
  ['9', 'Oct 04'],
];

export const S09Concat: React.FC = () => {
  const c = cues(9);
  const frame = useCurrentFrame();
  const mode = frame >= c.anil ? 'anil' : frame >= c.iyer + 80 ? 'meera' : frame >= c.iyer ? 'iyer' : '';
  const hit = (i: number) => (mode === 'iyer' ? i < 2 : mode === 'meera' ? i === 1 : mode === 'anil' ? BOOK[i][1] === 'Anil' : false);
  const col = mode === 'anil' ? C.bad : C.good;
  const hitAt = mode === 'anil' ? c.anil : mode === 'meera' ? c.iyer + 80 : c.iyer;
  return (
    <S403 n={9} kicker="Multi-column indexes · 1 of 2" title="Concatenated index: the phone book">
      <Panel x={120} y={290} w={800} h={580} cap="phone book = index on (last, first)" color={C.blue} p={prog(frame, 0, 18)} s={spot(frame, 10, 0.1)}>
        <TRow head widths={BW} cells={['last', 'first', 'phone']} />
        {BOOK.map((r, i) => (
          <div key={i} style={{marginTop: 8}}>
            <TRow widths={BW} cells={r} color={col} s={hit(i) ? spot(frame, hitAt + i * 6, 0.45) : 0} p={prog(frame, 8 + i * 6, 14)} bg={hit(i) ? (mode === 'anil' ? C.badSoft : C.goodSoft) : C.card} />
          </div>
        ))}
      </Panel>
      {/* bracket for the Iyer range */}
      <div style={{position: 'absolute', left: 930, top: 410, width: 16, height: 132, borderRadius: 6, border: `5px solid ${C.good}`, borderLeft: 'none', opacity: frame >= c.iyer && frame < c.anil ? prog(frame, c.iyer, 14) : 0}} />
      <div style={{position: 'absolute', left: 120, top: 895, display: 'flex', gap: 18}}>
        <div style={{opacity: frame < c.anil ? prog(frame, c.iyer + 20, 16) : 0, position: 'absolute', left: 0, top: 0, whiteSpace: 'nowrap'}}>
          <Banner color={C.good} size={42}>
            "Iyer" / "Iyer, Meera": one range ✓
          </Banner>
        </div>
        <div style={{opacity: prog(frame, c.anil + 30, 16) * (1 - prog(frame, c.order, 16)), position: 'absolute', left: 0, top: 0, whiteSpace: 'nowrap'}}>
          <Banner color={C.bad} size={42}>
            Every "Anil": scattered, scan it all ✗
          </Banner>
        </div>
        <div style={{opacity: prog(frame, c.order, 16), position: 'absolute', left: 0, top: 0, whiteSpace: 'nowrap', transform: `scale(${1 + 0.03 * spot(frame, c.order, 0)})`}}>
          <Banner color={C.blue} size={42}>
            Column order = your queries
          </Banner>
        </div>
      </div>
      {/* the rule */}
      <Panel x={1000} y={290} w={800} h={250} cap="rule: only a prefix of the columns" color={C.amber} p={Math.max(0.3, prog(frame, c.prefix, 18))} s={spot(frame, c.prefix, 0.2)} style={{borderStyle: frame < c.prefix ? 'dashed' : 'solid'}}>
        {[
          {t: 'WHERE last = …', ok: true},
          {t: 'WHERE last = … AND first = …', ok: true},
          {t: 'WHERE first = …', ok: false},
        ].map((r, i) => (
          <Txt key={r.t} mono size={32} color={r.ok ? C.good : C.bad} style={{marginTop: i ? 6 : 0, opacity: prog(frame, c.prefix + 20 + i * 25, 14)}}>
            {r.ok ? '✓' : '✗'} {r.t}
          </Txt>
        ))}
      </Panel>
      {/* our app */}
      <Panel x={1000} y={570} w={800} h={400} cap="our app: index on (user_id, date)" color={C.blue} p={Math.max(0.3, prog(frame, c.orders, 18))} s={spot(frame, c.orders, 0.15)} style={{borderStyle: frame < c.orders ? 'dashed' : 'solid'}}>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 12}}>
          {IDX.map((r, i) => {
            const on = r[0] === '7' && r[1].startsWith('Oct');
            const s = on ? spot(frame, c.orders + 60 + i * 8, 0.45) : 0;
            return (
              <div
                key={i}
                style={{
                  width: 360,
                  boxSizing: 'border-box',
                  borderRadius: 12,
                  border: `3px solid ${s > 0.05 ? C.blue : C.line}`,
                  backgroundColor: on && frame >= c.orders + 60 ? C.blueSoft : C.card,
                  fontFamily: MONO,
                  fontWeight: 600,
                  fontSize: 32,
                  padding: '10px 18px',
                  opacity: prog(frame, c.orders + 10 + i * 6, 14),
                  transform: `scale(${1 + 0.04 * s}) translateY(${on ? drift(frame, i, 2) : 0}px)`,
                }}
              >
                ({r[0]}, {r[1]})
              </div>
            );
          })}
        </div>
        <div style={{marginTop: 18, opacity: prog(frame, c.orders + 100, 16)}}>
          <Chip color={C.blue} bg={C.blueSoft} size={32}>
            user 7, October → one range scan
          </Chip>
        </div>
      </Panel>
    </S403>
  );
};
