import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, drift, prog, spot} from '../common';
import {Check, Cross, Ghost, KPage, Layer, Panel, S402, Wire, cues, pulse} from './kit';

export const S06Crash: React.FC = () => {
  const c = cues(6);
  const frame = useCurrentFrame();
  const crashed = frame >= c.crash;
  const flash = crashed ? Math.max(0, 1 - (frame - c.crash) / 20) : 0;
  const writes = [
    {t: 'left half → page 87', a: 40, b: 100},
    {t: 'right half → page 88', a: 110, b: 180},
    {t: 'parent → page 42', a: 190, b: 260},
  ];
  const orphanP = prog(frame, c.orphan, 18);
  const tornP = prog(frame, c.torn, 18);
  const corruptP = prog(frame, c.corrupt, 18);
  const lsmP = prog(frame, c.lsm, 18);
  return (
    <S402 n={6} kicker="B-trees · the danger of overwriting" title="A crash in the middle of a split">
      {/* the three writes */}
      <Panel x={120} y={290} w={760} h={340} title="One split = 3 page writes" color={C.blue} p={prog(frame, 6, 18)} s={spot(frame, 8, 0.1)} dim={prog(frame, c.torn, 20) * 0.35}>
        <div style={{display: 'flex', flexDirection: 'column', gap: 16, marginTop: 18}}>
          {writes.map((w, i) => {
            const end = crashed && i === 2 ? c.crash : w.b;
            const v = Math.min(prog(frame, w.a, w.b - w.a), i === 2 && crashed ? prog(c.crash, w.a, w.b - w.a) : 1);
            const done = frame >= w.b && !(i === 2);
            const fail = i === 2 && crashed;
            return (
              <div key={w.t} style={{display: 'flex', alignItems: 'center', gap: 16, opacity: prog(frame, w.a - 20, 14)}}>
                <div style={{width: 400, fontFamily: MONO, fontWeight: 600, fontSize: 32, color: fail ? C.bad : C.ink}}>{w.t}</div>
                <div style={{width: 180, height: 30, borderRadius: 15, backgroundColor: C.line, overflow: 'hidden'}}>
                  <div style={{width: `${v * 100}%`, height: '100%', backgroundColor: fail ? C.bad : C.good}} />
                </div>
                <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, color: fail ? C.bad : C.good, width: 40}}>{done ? '✓' : fail ? '✗' : end > frame ? '' : ''}</div>
              </div>
            );
          })}
        </div>
      </Panel>
      {/* power cut flash */}
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, backgroundColor: C.ink, opacity: flash * 0.5, pointerEvents: 'none'}} />
      <div
        style={{
          position: 'absolute',
          left: 470,
          top: 650,
          fontFamily: HEAD,
          fontWeight: 700,
          fontSize: 48,
          color: '#fff',
          backgroundColor: C.bad,
          borderRadius: 16,
          padding: '6px 20px',
          opacity: prog(frame, c.crash, 10) * (1 - prog(frame, c.torn - 20, 16)),
          transform: `rotate(-4deg) scale(${1 + 0.1 * spot(frame, c.crash, 0)})`,
        }}
      >
        ⚡ power cut
      </div>

      {/* what's on disk */}
      <Panel x={940} y={290} w={860} h={340} title="On disk after the crash" color={C.bad} p={prog(frame, c.crash + 20, 18)} s={spot(frame, c.orphan, 0.1)} dim={prog(frame, c.torn, 20) * 0.35} />
      <Layer>
        <Wire x1={1150} y1={460} x2={1100} y2={520} p={prog(frame, c.crash + 40, 16)} color={C.blue} dots={0} width={5} />
      </Layer>
      <KPage x={970} y={375} keys={['300', '333', '345']} cellW={92} size={30} h={76} label="" p={prog(frame, c.crash + 30, 16)} />
      <div style={{position: 'absolute', left: 1330, top: 388, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, opacity: prog(frame, c.crash + 30, 16)}}>parent: old version</div>
      <KPage x={970} y={525} keys={['333', '334', '335']} cellW={92} size={30} h={76} p={prog(frame, c.crash + 40, 16)} />
      <KPage
        x={1370}
        y={525}
        keys={['337', '340', '344']}
        cellW={92}
        size={30}
        h={76}
        ghost={false}
        color={C.bad}
        full={frame >= c.orphan}
        p={prog(frame, c.crash + 50, 16)}
        s={spot(frame, c.orphan, 0.2)}
        bob={orphanP * drift(frame, 2, 4)}
      />
      <div style={{position: 'absolute', left: 1430, top: 470, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.bad, opacity: orphanP}}>orphan: no pointer</div>

      <Ghost x={120} y={660} w={760} h={310} p={prog(frame, 30, 20)} gone={prog(frame, c.torn, 10)} />
      <Ghost x={940} y={660} w={860} h={150} p={prog(frame, 30, 20)} gone={prog(frame, c.corrupt, 10)} />
      <Ghost x={940} y={830} w={860} h={140} p={prog(frame, 30, 20)} gone={prog(frame, c.lsm, 10)} />
      <Ghost x={940} y={290} w={860} h={340} p={prog(frame, 30, 20)} gone={prog(frame, c.crash + 20, 10)} />
      {/* torn page */}
      <Panel x={120} y={660} w={760} h={310} title="Torn page" color={C.amber} p={tornP} s={spot(frame, c.torn, 0.1)} dim={prog(frame, c.corrupt, 20) * 0.3}>
        <div style={{position: 'relative', display: 'flex', gap: 6, marginTop: 18}}>
          {[0, 1, 2, 3].map((k) => {
            const isNew = k < 2;
            const p = prog(frame, c.torn + 30 + k * 14, 12);
            return (
              <div key={k} style={{width: 168, height: 110, borderRadius: 10, backgroundColor: isNew ? C.amber : C.line, color: isNew ? '#fff' : C.muted, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 30, opacity: p}}>
                4 KB
                <div>{isNew ? 'new' : 'old'}</div>
              </div>
            );
          })}
          <div style={{position: 'absolute', left: 342, top: -10, width: 6, height: 130, backgroundColor: C.bad, transform: 'rotate(8deg)', opacity: prog(frame, c.torn + 100, 12)}} />
        </div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginTop: 14, opacity: prog(frame, c.torn + 90, 16)}}>one 16 KB page, half written</div>
      </Panel>

      {/* result */}
      <div
        style={{
          position: 'absolute',
          left: 940,
          top: 660,
          width: 860,
          height: 150,
          boxSizing: 'border-box',
          borderRadius: 24,
          backgroundColor: C.badSoft,
          border: `4px solid ${C.bad}`,
          padding: '18px 28px 18px 130px',
          opacity: corruptP,
          transform: `translateY(${(1 - corruptP) * 20}px) scale(${1 + 0.03 * spot(frame, c.corrupt, 0)})`,
          boxShadow: `0 0 0 ${8 * pulse(frame, c.corrupt, 50)}px ${C.bad}33`,
        }}
      >
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 50, color: C.bad}}>Tree corrupt</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.ink}}>#334, #337… may be lost</div>
      </div>
      <Cross x={1005} y={735} size={90} p={corruptP} />
      <div
        style={{
          position: 'absolute',
          left: 940,
          top: 830,
          width: 860,
          height: 140,
          boxSizing: 'border-box',
          borderRadius: 24,
          backgroundColor: C.goodSoft,
          border: `4px solid ${C.good}`,
          padding: '18px 28px 18px 130px',
          opacity: lsmP,
          transform: `translateY(${(1 - lsmP) * 20 + drift(frame, 3, 2)}px)`,
        }}
      >
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 46, color: C.good}}>LSM: never overwrites</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.ink}}>half-written file? just discard it</div>
      </div>
      <Check x={1005} y={900} size={80} p={lsmP} />
    </S402>
  );
};
