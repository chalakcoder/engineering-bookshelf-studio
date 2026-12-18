import React from 'react';
import {useCurrentFrame} from 'remotion';
import {Arrow, C, Chip, HEAD, Layer, LoopPacket, MONO, Panel, Pop, S403, Txt, cues, drift, prog, spot} from './kit';

export const S06InMemory: React.FC = () => {
  const c = cues(6);
  const frame = useCurrentFrame();
  const cheap = prog(frame, c.cheap, 20);
  const myth = prog(frame, c.myth, 18);
  const bust = prog(frame, c.bust, 18);
  const real = prog(frame, c.real, 18);
  const ds = prog(frame, c.ds, 18);
  const stage = (x: number, t: string, sub: string, col: string, at: number, struck?: boolean) => {
    const p = prog(frame, at, 16);
    const s = spot(frame, at, 0.15);
    return (
      <div
        style={{
          position: 'absolute',
          left: x,
          top: 730,
          width: 320,
          height: 170,
          boxSizing: 'border-box',
          borderRadius: 20,
          border: `4px solid ${struck && real > 0.5 ? C.bad : col}`,
          backgroundColor: struck && real > 0.5 ? C.badSoft : C.card,
          padding: '14px 18px',
          opacity: p,
          transform: `translateY(${(1 - p) * 20 + drift(frame, x, 2)}px) scale(${1 + 0.04 * s})`,
        }}
      >
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, lineHeight: 1.05, textDecoration: struck && real > 0.5 ? 'line-through' : undefined}}>{t}</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginTop: 8}}>{sub}</div>
      </div>
    );
  };
  return (
    <S403 n={6} kicker="In-memory databases · 1 of 2" title="Why in-memory is really faster">
      {/* RAM is cheap */}
      <Panel x={120} y={290} w={500} h={330} cap="whole dataset in RAM?" color={C.blue} p={prog(frame, 0, 18)} s={spot(frame, c.cheap, 0.15)}>
        <div style={{display: 'flex', gap: 14, marginTop: 6}}>
          {[0, 1, 2].map((m) => (
            <div key={m} style={{width: 136, height: 170, borderRadius: 14, border: `4px solid ${C.ink}`, position: 'relative', overflow: 'hidden', opacity: prog(frame, c.cheap + m * 12, 14)}}>
              <div style={{position: 'absolute', left: 0, bottom: 0, width: '100%', height: `${80 * prog(frame, c.cheap + 40 + m * 20, 40)}%`, backgroundColor: C.blue, opacity: 0.85}} />
              <div style={{position: 'absolute', left: 0, top: 6, width: '100%', textAlign: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 30}}>RAM</div>
            </div>
          ))}
        </div>
        <Txt size={32} color={C.blue} style={{marginTop: 14, opacity: cheap}}>
          a few hundred GB fits
        </Txt>
      </Panel>
      {/* myth */}
      <div style={{position: 'absolute', left: 660, top: 290, width: 520, height: 330, boxSizing: 'border-box', borderRadius: 24, border: `4px solid ${bust > 0.5 ? C.bad : C.amber}`, backgroundColor: bust > 0.5 ? C.badSoft : C.amberSoft, padding: '22px 28px', opacity: myth, transform: `translateY(${(1 - myth) * 24}px) scale(${1 + 0.03 * Math.max(spot(frame, c.myth, 0), spot(frame, c.bust, 0))})`}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>common belief</div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 46, lineHeight: 1.08, marginTop: 10, textDecoration: bust > 0.5 ? 'line-through' : undefined}}>"Fast because it never reads the disk"</div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: C.bad, marginTop: 16, opacity: bust}}>Not the real reason</div>
      </div>
      {/* disk DB with page cache */}
      <Panel x={1220} y={290} w={580} h={330} cap="disk DB + lots of RAM" color={C.good} p={prog(frame, c.bust, 18)} s={spot(frame, c.bust + 30, 0.15)}>
        <div style={{display: 'flex', gap: 16, alignItems: 'center', marginTop: 20}}>
          <div style={{width: 220, height: 120, borderRadius: 16, backgroundColor: C.goodSoft, border: `4px solid ${C.good}`, fontFamily: MONO, fontWeight: 600, fontSize: 30, textAlign: 'center', paddingTop: 22, boxSizing: 'border-box'}}>
            OS page
            <br />
            cache
          </div>
          <div style={{width: 60}} />
          <div style={{width: 200, height: 120, borderRadius: 60, border: `4px solid ${C.muted}`, fontFamily: MONO, fontWeight: 600, fontSize: 30, textAlign: 'center', paddingTop: 22, boxSizing: 'border-box', color: C.muted}}>
            disk
            <br />
            reads ≈ 0
          </div>
        </div>
      </Panel>
      <LoopPacket x1={1358} y1={600} x2={1358} y2={500} from={c.bust + 40} period={60} color={C.good} label="read" />
      {/* the real saving: encoding */}
      <div style={{position: 'absolute', left: 120, top: 660, fontFamily: MONO, fontWeight: 600, fontSize: 32, color: C.blue, opacity: real}}>the real saving: no encoding into disk format</div>
      {stage(120, 'In-memory object', 'tree, hash map', C.blue, c.real)}
      {stage(480, 'Encode to page format', 'serialize', C.amber, c.real + 30, true)}
      {stage(840, 'Disk page', '4 KB blocks', C.muted, c.real + 60, true)}
      <Layer>
        <Arrow x1={440} y1={815} x2={476} y2={815} p={prog(frame, c.real + 30, 14)} color={C.ink} width={5} />
        <Arrow x1={800} y1={815} x2={836} y2={815} p={prog(frame, c.real + 60, 14)} color={C.ink} width={5} />
      </Layer>
      <Pop x={120} y={920} at={c.real + 110} color={C.good}>
        <Chip color="#fff" bg={C.good} size={34}>
          in-memory DB: stop at step 1
        </Chip>
      </Pop>
      {/* data structures */}
      <Panel x={1220} y={660} w={580} h={330} cap="Redis data structures" color={C.bad} p={ds} s={spot(frame, c.ds, 0.2)}>
        <div style={{display: 'flex', gap: 26}}>
          <div>
            <Txt mono size={30} color={C.muted}>
              set
            </Txt>
            <div style={{marginTop: 8, fontFamily: MONO, fontWeight: 600, fontSize: 34, border: `4px solid ${C.bad}`, borderRadius: 40, padding: '18px 20px', whiteSpace: 'nowrap'}}>{'{7, 3, 9}'}</div>
          </div>
          <div style={{position: 'relative', width: 280, height: 220}}>
            <Txt mono size={30} color={C.muted}>
              priority queue
            </Txt>
            <svg width={280} height={180} style={{position: 'absolute', left: 0, top: 40}}>
              <line x1={140} y1={34} x2={70} y2={120} stroke={C.ink} strokeWidth={4} />
              <line x1={140} y1={34} x2={210} y2={120} stroke={C.ink} strokeWidth={4} />
              {[
                [140, 34, '1'],
                [70, 128, '4'],
                [210, 128, '6'],
              ].map(([x, y, t], i) => (
                <g key={i} transform={`translate(0 ${drift(frame, i, 2)})`}>
                  <circle cx={x as number} cy={y as number} r={32} fill={i === 0 ? C.bad : '#fff'} stroke={C.bad} strokeWidth={4} />
                  <text x={x as number} y={(y as number) + 11} textAnchor="middle" fontFamily={MONO} fontWeight={600} fontSize={32} fill={i === 0 ? '#fff' : C.ink}>
                    {t}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </div>
      </Panel>
    </S403>
  );
};
