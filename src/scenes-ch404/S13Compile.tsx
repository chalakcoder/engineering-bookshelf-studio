import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Chip, Code, Fact, HEAD, MONO, Panel, S404, cues, drift, prog, spot} from './kit';

const STAGES = ['fetch', 'decode', 'exec', 'mem', 'write'];

export const S13Compile: React.FC = () => {
  const c = cues(13);
  const frame = useCurrentFrame();
  const rows = Math.floor(Math.max(0, frame - 10) * 2_731_117) % 1_000_000_000;
  const branchOn = frame >= c.branch;
  const cyc = (frame - c.branch) % 60;
  const flushing = branchOn && frame < c.two + 40 && cyc > 40;
  const hlLine = branchOn && frame < c.compile ? Math.floor(((frame - c.branch) % 90) / 30) + 1 : -1;
  const chain = [
    {t: 'SQL', s: 'this query'},
    {t: 'Generated', s: 'code for it'},
    {t: 'LLVM', s: 'compiler'},
    {t: 'Machine code', s: 'runs on columns'},
  ];
  const lines = ['for row in 0 .. 1,000,000,000:', '  v = get(city, row)        # call', "  if eq(v, 'Pune'):         # branch", '    if eq(get(status,row), …):', '      count += 1'];
  return (
    <S404 n={13} kicker="Query execution" title="When the CPU is the bottleneck">
      <Code x={120} y={280} w={1000} h={320} title={`row at a time · rows ${rows.toLocaleString('en-US')}`} p={prog(frame, 0, 18)} s={spot(frame, c.shift, 0.1)} color="#FF8A80">
        {lines.map((l, i) => (
          <div key={i} style={{color: hlLine === i ? '#FF8A80' : i === 0 ? '#8FA8FF' : '#E6E8EF', backgroundColor: hlLine === i ? 'rgba(255,138,128,0.15)' : 'transparent'}}>
            {l}
          </div>
        ))}
      </Code>
      {/* CPU pipeline */}
      <Panel x={1160} y={280} w={640} h={320} label="CPU pipeline" sub={flushing ? 'flush!' : branchOn ? 'branch?' : ''} color={flushing ? C.bad : C.blue} p={prog(frame, 6, 18)} s={spot(frame, c.branch, 0.1)} gap={8}>
        {STAGES.map((st, i) => {
          const filled = !flushing && Math.floor(frame / 8 + i) % 6 !== 0;
          return (
            <div key={st} style={{display: 'flex', alignItems: 'center', gap: 14}}>
              <div style={{width: 120, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>{st}</div>
              <div style={{flex: 1, height: 38, borderRadius: 8, backgroundColor: '#ECE9E0', overflow: 'hidden', position: 'relative'}}>
                <div style={{position: 'absolute', left: `${((frame * 3 + i * 40) % 100)}%`, width: '30%', height: '100%', borderRadius: 8, backgroundColor: flushing ? C.bad : filled ? C.blue : 'transparent', opacity: flushing ? 0.5 : 0.85}} />
              </div>
            </div>
          );
        })}
      </Panel>
      {/* way 1: query compilation */}
      <div style={{position: 'absolute', left: 120, top: 662, display: 'flex', alignItems: 'center', gap: 16}}>
        {chain.map((b, i) => {
          const at = c.compile + 20 + i * 45;
          const p = prog(frame, at, 16);
          const ghost = frame < at;
          return (
            <React.Fragment key={b.t}>
              <div
                style={{
                  width: 350,
                  height: 116,
                  boxSizing: 'border-box',
                  borderRadius: 20,
                  border: ghost ? `4px dashed ${C.muted}` : `4px solid ${spot(frame, at, 0) > 0.05 ? C.amber : C.line}`,
                  borderLeft: ghost ? undefined : `14px solid ${C.amber}`,
                  backgroundColor: ghost ? 'transparent' : C.card,
                  padding: '10px 20px',
                  opacity: ghost ? (frame >= c.two ? 0.5 : 0.25) : p,
                  transform: `translateY(${(1 - p) * 20 + (ghost ? 0 : drift(frame, i, 2))}px)`,
                }}
              >
                {!ghost && (
                  <>
                    <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 42, lineHeight: 1.05}}>{b.t}</div>
                    <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>{b.s}</div>
                  </>
                )}
              </div>
              {i < 3 && <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: frame >= at + 30 ? C.amber : C.line}}>→</div>}
            </React.Fragment>
          );
        })}
      </div>
      <div style={{position: 'absolute', left: 120, top: 614, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.amber, opacity: prog(frame, c.two, 16)}}>WAY ① · QUERY COMPILATION</div>
      <Code x={120} y={800} w={760} h={190} title="generated loop" p={frame < c.loop ? 0 : prog(frame, c.loop, 18)} s={spot(frame, c.loop, 0.1)} color="#5FD39A">
        {"for i in 0..n: cnt += (city[i]==P)\n                    & (stat[i]==X)"}
      </Code>
      {frame < c.loop && <div style={{position: 'absolute', left: 120, top: 800, width: 760, height: 190, boxSizing: 'border-box', borderRadius: 22, border: `4px dashed ${C.muted}`, opacity: 0.3}} />}
      <Panel x={920} y={800} w={420} h={190} label="Used by" color={C.blue} p={frame < c.who ? 0.35 : prog(frame, c.who, 16)} dashed={frame < c.who} s={spot(frame, c.who, 0.1)} gap={10}>
        <div style={{display: 'flex', gap: 12, opacity: frame < c.who ? 0 : 1}}>
          <Chip color="#fff" bg={C.blue} size={32}>
            Spark
          </Chip>
          <Chip color="#fff" bg={C.blue} size={32}>
            Redshift
          </Chip>
        </div>
      </Panel>
      <Fact x={1380} y={800} w={420} h={190} at={c.cost} color={C.bad} title="Cost" line={'compile time\nper new query'} seed={4} />
    </S404>
  );
};
