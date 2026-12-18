import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, MONO, drift, prog, spot} from '../common';
import {Chip, Ghost, Panel, S402, cues, pulse} from './kit';

type St = 'empty' | 'valid' | 'stale' | 'seg';
const Cellx: React.FC<{st: St; s?: number}> = ({st, s = 0}) => (
  <div
    style={{
      width: 80,
      height: 70,
      borderRadius: 8,
      boxSizing: 'border-box',
      border: `3px solid ${st === 'empty' ? C.line : st === 'stale' ? C.muted : st === 'seg' ? C.amber : C.blue}`,
      backgroundColor: st === 'valid' ? C.blue : st === 'seg' ? C.amber : st === 'stale' ? C.line : '#fff',
      backgroundImage: st === 'stale' ? `repeating-linear-gradient(45deg, transparent 0 8px, rgba(95,101,119,0.35) 8px 11px)` : undefined,
      transform: `scale(${1 + 0.1 * s})`,
    }}
  />
);
const Block: React.FC<{cells: St[]; label: string; erase?: number; s?: number}> = ({cells, label, erase = 0, s = 0}) => (
  <div style={{marginTop: 12}}>
    <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginBottom: 6}}>{label}</div>
    <div style={{display: 'flex', gap: 8, padding: 8, borderRadius: 14, border: `3px dashed ${erase > 0 ? C.good : C.line}`, backgroundColor: erase > 0 ? `rgba(23,143,87,${0.18 * erase})` : 'transparent', transform: `scale(${1 + 0.02 * s})`, width: 'fit-content'}}>
      {cells.map((st, i) => (
        <Cellx key={i} st={st} />
      ))}
    </div>
  </div>
);

export const S12Ssd: React.FC = () => {
  const c = cues(12);
  const frame = useCurrentFrame();
  // HDD head: random jumps, then a smooth sweep
  const randomPhase = frame < 170;
  const jumps = [-28, 22, -10, 30, -22, 8, 26];
  const ang = randomPhase ? jumps[Math.floor(frame / 24) % jumps.length] : -28 + ((frame - 170) % 120) * 0.5;
  const ssdP = prog(frame, c.ssd, 18);
  const pbP = prog(frame, c.pagesb, 18);
  // B-tree block choreography (starts at mixed)
  const m = c.mixed;
  const pattern: St[] = ['valid', 'stale', 'valid', 'stale', 'stale', 'valid', 'stale', 'valid'];
  const fillN = Math.min(8, Math.max(0, Math.floor((frame - m) / 10)));
  const staleOn = frame >= m + 100;
  const copyN = Math.min(4, Math.max(0, Math.floor((frame - (m + 170)) / 22)));
  const erased = frame >= m + 270;
  const b1: St[] = erased
    ? Array(8).fill('empty')
    : pattern.map((st, i) => (i < fillN ? (staleOn ? st : 'valid') : 'empty'));
  const b2: St[] = Array.from({length: 8}, (_, i) => (i < copyN ? 'valid' : 'empty'));
  // LSM: segment fills a whole block, then the whole block is erased
  const k = c.clean;
  const segN = Math.min(8, Math.max(0, Math.floor((frame - k) / 8)));
  const lsmStale = frame >= k + 110;
  const lsmErase = frame >= k + 170;
  const l1: St[] = Array.from({length: 8}, (_, i) => (lsmErase ? 'empty' : i < segN ? (lsmStale ? 'stale' : 'seg') : 'empty'));
  return (
    <S402 n={12} kicker="Showdown · round 2" title="Sequential wins, even on SSDs">
      {/* HDD */}
      <Panel x={120} y={290} w={800} h={290} title="Spinning disk" color={C.ink} p={prog(frame, 6, 18)} dim={ssdP * 0.35}>
        <svg width={220} height={200} viewBox="0 0 220 200" style={{position: 'absolute', left: 30, top: 74}}>
          <circle cx={100} cy={100} r={92} fill={C.blueSoft} stroke={C.blue} strokeWidth={4} />
          <circle cx={100} cy={100} r={60} fill="none" stroke={C.line} strokeWidth={3} />
          <circle cx={100} cy={100} r={30} fill="none" stroke={C.line} strokeWidth={3} />
          <circle cx={100} cy={100} r={10} fill={C.ink} />
          <g transform={`rotate(${ang} 205 185)`}>
            <line x1={205} y1={185} x2={110} y2={60} stroke={C.amber} strokeWidth={8} strokeLinecap="round" />
            <circle cx={110} cy={60} r={9} fill={C.amber} />
          </g>
        </svg>
        <div style={{position: 'absolute', left: 290, top: 90, display: 'flex', flexDirection: 'column', gap: 14}}>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: randomPhase ? C.bad : C.muted}}>random: seek… seek…</div>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: randomPhase ? C.muted : C.good, opacity: prog(frame, 160, 16)}}>sequential: just stream</div>
          <div style={{opacity: prog(frame, 220, 16)}}>
            <Chip color={C.amber} bg={C.amberSoft} size={30}>B-tree random · LSM sequential</Chip>
          </div>
        </div>
      </Panel>
      {/* SSD basics */}
      <Ghost x={960} y={290} w={840} h={290} p={prog(frame, 20, 20)} gone={prog(frame, c.ssd, 10)} label="SSD?" />
      <Panel x={960} y={290} w={840} h={290} title="SSD: no head. Still?" color={C.blue} p={ssdP} s={spot(frame, c.ssd, 0.1)}>
        <div style={{display: 'flex', gap: 22, marginTop: 22, opacity: pbP}}>
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, transform: `scale(${1 + 0.05 * spot(frame, c.pagesb, 0)})`}}>
            <Cellx st="valid" />
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.blue}}>write: 4 KB page</div>
          </div>
          <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, opacity: prog(frame, c.pagesb + 90, 16), transform: `scale(${1 + 0.05 * spot(frame, c.pagesb + 90, 0)})`}}>
            <div style={{display: 'flex', gap: 4, padding: 6, border: `3px dashed ${C.bad}`, borderRadius: 12}}>
              {Array.from({length: 6}).map((_, i) => (
                <div key={i} style={{width: 40, height: 66, borderRadius: 6, backgroundColor: C.blueSoft, border: `2px solid ${C.blue}`}} />
              ))}
            </div>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.bad}}>erase: ~512 KB block</div>
          </div>
        </div>
      </Panel>

      {/* B-tree on flash */}
      <Ghost x={120} y={610} w={820} h={360} p={prog(frame, 20, 20)} gone={prog(frame, m, 10)} label="random overwrites" />
      <Panel x={120} y={610} w={820} h={360} title="B-tree: in place" color={C.bad} p={prog(frame, m, 18)} s={spot(frame, m + 170, 0.1)} dim={prog(frame, k, 20) * 0.35}>
        <Block cells={b1} label={erased ? 'block A · erased' : staleOn ? 'block A · valid + stale mixed' : 'block A'} erase={erased ? 1 - prog(frame, m + 300, 30) : 0} />
        <Block cells={b2} label={copyN > 0 ? 'block B · GC copies live pages' : 'block B'} s={spot(frame, m + 170, 0)} />
      </Panel>
      {frame >= m + 170 && frame < m + 270 && (
        <div style={{position: 'absolute', left: 200 + ((frame - m - 170) % 22) * 8, top: 790, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#fff', backgroundColor: C.bad, borderRadius: 10, padding: '2px 12px'}}>copy</div>
      )}
      <div style={{position: 'absolute', left: 600, top: 626, opacity: prog(frame, m + 280, 16), transform: `translateY(${drift(frame, 2, 2)}px)`}}>
        <Chip color={C.bad} bg={C.badSoft} size={30}>bandwidth + wear</Chip>
      </div>
      {/* LSM on flash */}
      <Ghost x={980} y={610} w={820} h={360} p={prog(frame, 20, 20)} gone={prog(frame, k, 10)} label="whole segments" />
      <Panel x={980} y={610} w={820} h={360} title="LSM: whole segments" color={C.good} p={prog(frame, k, 18)} s={spot(frame, k + 170, 0.1)}>
        <Block cells={l1} label={lsmErase ? 'block A · erased clean' : lsmStale ? 'segment compacted away' : 'segment fills block A'} erase={lsmErase ? 1 - 0.5 * prog(frame, k + 200, 40) : 0} s={spot(frame, k + 170, 0)} />
        <div style={{marginTop: 26, opacity: prog(frame, k + 180, 16), transform: `scale(${1 + 0.05 * pulse(frame, k + 180, 80)})`, transformOrigin: 'left center'}}>
          <Chip color={C.good} bg={C.goodSoft} size={34}>no copying ✓</Chip>
        </div>
      </Panel>
    </S402>
  );
};
