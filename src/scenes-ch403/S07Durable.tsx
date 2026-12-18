import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Bar, C, Chip, HEAD, LoopPacket, MONO, Panel, Pop, S403, Slot, Txt, cues, drift, prog, spot} from './kit';

const LOG = ['set a', 'incr b', 'del c', 'set d', 'push e'];

export const S07Durable: React.FC = () => {
  const c = cues(7);
  const frame = useCurrentFrame();
  const cut = prog(frame, c.dur + 15, 20);
  const restart = prog(frame, c.rep + 110, 60);
  const ram = 1 - cut + restart;
  const bolt = prog(frame, c.dur, 10) * (1 - prog(frame, c.dur + 60, 20));
  return (
    <S403 n={7} kicker="In-memory databases · 2 of 2" title="Power cut: where does RAM go?">
      {/* Memcached */}
      <Panel x={120} y={290} w={500} h={240} cap="Memcached" color={C.muted} p={prog(frame, c.mc, 18)} s={spot(frame, c.mc, 0.15)}>
        <Txt size={40} style={{fontFamily: HEAD}}>Cache only</Txt>
        <Txt size={34} color={C.muted} bold={false} style={{marginTop: 8}}>
          lost on restart? fine
        </Txt>
      </Panel>
      {/* the in-memory DB */}
      <Panel x={700} y={290} w={520} h={240} cap="in-memory DB" color={cut > 0.5 && restart < 0.5 ? C.bad : C.blue} p={prog(frame, 0, 18)} s={Math.max(spot(frame, c.dur, 0.1), spot(frame, c.rep + 110, 0.1))}>
        <Txt mono size={30} color={C.muted}>
          RAM
        </Txt>
        <Bar x={24} y={118} w={460} v={ram} color={C.blue} h={60} label={ram < 0.1 ? 'empty!' : restart > 0.9 ? 'rebuilt' : 'all data'} />
      </Panel>
      <svg width={90} height={120} viewBox="0 0 60 80" style={{position: 'absolute', left: 1170, top: 250, opacity: bolt, transform: `scale(${0.6 + 0.4 * bolt})`}}>
        <polygon points="34,0 6,46 28,46 20,80 54,28 32,28" fill={C.amber} stroke={C.ink} strokeWidth={3} strokeLinejoin="round" />
      </svg>
      {/* replicas */}
      <Panel x={1300} y={290} w={500} h={240} cap="replicas" color={C.good} p={prog(frame, c.rep, 18)} s={spot(frame, c.rep, 0.15)}>
        <div style={{display: 'flex', gap: 20}}>
          {['node 2', 'node 3'].map((t, i) => (
            <div key={t} style={{width: 200, height: 110, borderRadius: 16, border: `4px solid ${C.good}`, backgroundColor: C.goodSoft, fontFamily: MONO, fontWeight: 600, fontSize: 32, textAlign: 'center', lineHeight: '102px', transform: `translateY(${drift(frame, i, 3)}px)`}}>
              {t}
            </div>
          ))}
        </div>
      </Panel>
      <LoopPacket x1={1220} y1={410} x2={1300} y2={410} from={c.rep + 20} period={70} color={C.good} label="copy" />
      {/* append-only log */}
      <Panel x={120} y={570} w={1100} h={150} cap="append-only log on disk" color={C.amber} p={prog(frame, c.log, 18)} s={spot(frame, c.log, 0.15)}>
        <div style={{display: 'flex', gap: 12}}>
          {LOG.map((t, i) => (
            <Slot key={t} t={t} w={190} color={C.amber} p={prog(frame, c.log + 20 + i * 18, 14)} s={spot(frame, c.log + 20 + i * 18, 0)} />
          ))}
        </div>
      </Panel>
      <Panel x={1300} y={570} w={500} h={150} cap="snapshot on disk" color={C.blue} p={prog(frame, c.snap, 18)} s={spot(frame, c.snap, 0.15)}>
        <Txt mono size={34}>periodic full copy</Txt>
      </Panel>
      {/* restart */}
      <div style={{position: 'absolute', left: 120, top: 760, display: 'flex', gap: 18, alignItems: 'center'}}>
        {[
          {t: 'restart', col: C.ink},
          {t: '① load snapshot', col: C.blue},
          {t: '② replay log after it', col: C.amber},
          {t: 'RAM rebuilt ✓', col: C.good},
        ].map((f, i) => {
          const at = c.rep + 90 + i * 35;
          return (
            <div key={f.t} style={{display: 'flex', alignItems: 'center', gap: 18, opacity: prog(frame, at, 16)}}>
              {i > 0 && <div style={{fontFamily: MONO, fontSize: 40, color: C.muted}}>→</div>}
              <div style={{transform: `scale(${1 + 0.05 * spot(frame, at, 0)})`}}>
                <Chip color="#fff" bg={f.col} size={36}>
                  {f.t}
                </Chip>
              </div>
            </div>
          );
        })}
      </div>
      {/* real systems */}
      <div style={{position: 'absolute', left: 120, top: 880, display: 'flex', gap: 14}}>
        {['VoltDB', 'SingleStore', 'Oracle TimesTen'].map((t, i) => (
          <div key={t} style={{opacity: prog(frame, c.volt + i * 20, 14), transform: `translateY(${drift(frame, i, 2)}px) scale(${1 + 0.05 * spot(frame, c.volt + i * 20, 0)})`}}>
            <Chip color={C.blue} bg={C.blueSoft} size={34}>
              {t}
            </Chip>
          </div>
        ))}
      </div>
      <div style={{position: 'absolute', left: 120, top: 950, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, opacity: prog(frame, c.volt + 60, 16)}}>in-memory relational, durable via log + snapshots</div>
      <Pop x={1060} y={862} at={c.redis} color={C.bad} amp={2}>
        <div style={{width: 740, boxSizing: 'border-box', borderRadius: 20, border: `4px solid ${C.bad}`, backgroundColor: C.badSoft, padding: '12px 22px'}}>
          <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40}}>Redis · Couchbase</div>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.bad, marginTop: 4}}>async writes: last ones can vanish</div>
        </div>
      </Pop>
    </S403>
  );
};
