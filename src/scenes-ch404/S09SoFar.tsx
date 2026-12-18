import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Bit, C, CITY, CITY_COL, Dot, Fact, MONO, S404, cues, drift, prog, spot} from './kit';

export const S09SoFar: React.FC = () => {
  const c = cues(9);
  const frame = useCurrentFrame();
  const facts = [
    {at: c.s1, next: c.s2, col: C.blue, t: 'Many rows, few columns', l: 'the analytics access pattern'},
    {at: c.s2, next: c.s3, col: C.good, t: 'Read only needed columns', l: 'one file per column'},
    {at: c.s3, next: c.s4, col: C.amber, t: 'Bitmaps + run-length', l: 'filters = bitwise AND'},
  ];
  const scan = Math.floor(frame / 10) % 12;
  return (
    <S404 n={9} kicker="Checkpoint" title="So far">
      {facts.map((f, i) => (
        <Fact key={i} x={120} y={290 + i * 150} w={1000} h={130} at={f.at} next={f.next} color={f.col} title={f.t} line={f.l} icon={<Dot t={i + 1} color={f.col} />} seed={i} />
      ))}
      <Fact x={120} y={750} w={1000} h={110} at={c.s4} next={c.twist} color={C.bad} title="Long runs? New writes?" icon={<Dot t="?" color={C.bad} />} seed={4} />
      <Fact x={120} y={880} w={1000} h={110} at={c.twist} color={C.good} title="Sort order + LSM" icon={<Dot t="→" color={C.good} />} seed={5} />
      {/* running picture: a column store, scanning */}
      <div style={{position: 'absolute', left: 1180, top: 290, width: 620, height: 700, boxSizing: 'border-box', borderRadius: 26, backgroundColor: C.card, border: `4px solid ${C.line}`, borderTop: `12px solid ${C.ink}`, opacity: prog(frame, 6, 20), padding: '16px 24px'}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>city.file → bitmaps</div>
        <div style={{display: 'flex', gap: 18, marginTop: 14}}>
          <div style={{display: 'flex', flexDirection: 'column', gap: 4}}>
            {CITY.map((ct, i) => (
              <div key={i} style={{width: 170, height: 44, boxSizing: 'border-box', borderRadius: 8, borderLeft: `8px solid ${CITY_COL[ct]}`, backgroundColor: scan === i ? CITY_COL[ct] + '33' : '#F1EFE7', fontFamily: MONO, fontWeight: 600, fontSize: 30, paddingLeft: 10, display: 'flex', alignItems: 'center'}}>
                {ct}
              </div>
            ))}
          </div>
          {['Delhi', 'Mumbai', 'Pune'].map((city, k) => (
            <div key={city} style={{display: 'flex', flexDirection: 'column', gap: 4, transform: `translateY(${drift(frame, k, 2)}px)`}}>
              {CITY.map((ct, i) => (
                <Bit key={i} v={ct === city ? 1 : 0} on={CITY_COL[city]} w={90} h={44} size={30} s={scan === i && ct === city ? spot(frame, Math.floor(frame / 10) * 10, 0) : 0} hl={scan === i ? C.ink : undefined} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </S404>
  );
};
