import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, LoopPacket, MONO, S404, cues, drift, prog, spot} from './kit';

export const S03Unbundled: React.FC = () => {
  const c = cues(3);
  const frame = useCurrentFrame();
  const layers = [
    {k: 'qe', t: 'Query engine', sub: 'Trino · Spark · DuckDB', what: 'SQL, in parallel', col: C.blue},
    {k: 'cat', t: 'Catalog', sub: 'Unity · Polaris', what: 'which tables exist', col: C.muted},
    {k: 'table', t: 'Table format', sub: 'Iceberg · Delta', what: 'which files = a table', col: C.good},
    {k: 'fmt', t: 'Storage format', sub: 'Parquet · ORC', what: 'rows → bytes', col: C.amber},
    {k: 's3', t: 'Object storage', sub: 'S3 · GCS', what: 'immutable files', col: C.ink},
  ];
  const mono = 1 - prog(frame, c.s3, 30);
  const sepP = prog(frame, c.sep, 20);
  const L = 820;
  const W = 880;
  const H = 120;
  const G = 18;
  const Y0 = 290;
  return (
    <S404 n={3} kicker="The modern data stack" title="The cloud warehouse, unbundled">
      {/* left: the old monolith, then compute vs storage */}
      <div
        style={{
          position: 'absolute',
          left: 120,
          top: 290,
          width: 620,
          height: 360,
          boxSizing: 'border-box',
          borderRadius: 26,
          backgroundColor: C.card,
          border: `4px ${mono > 0.5 ? 'solid' : 'dashed'} ${mono > 0.5 ? C.amber : C.muted}`,
          borderTop: mono > 0.5 ? `14px solid ${C.amber}` : undefined,
          opacity: prog(frame, 0, 18) * (0.35 + 0.65 * mono),
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 12,
          transform: `scale(${1 + 0.03 * spot(frame, 0, 0)}) translateY(${drift(frame, 0, 2)}px)`,
        }}
      >
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>before</div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 56}}>One warehouse</div>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>one product, one box</div>
      </div>
      {/* arrow from monolith to stack */}
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, pointerEvents: 'none', opacity: prog(frame, c.s3, 20)}}>
        <line x1={750} y1={470} x2={800} y2={470} stroke={C.muted} strokeWidth={6} />
        <polygon points="812,470 792,458 792,482" fill={C.muted} />
      </svg>
      {/* compute vs storage, at sep */}
      <div style={{position: 'absolute', left: 120, top: 690, width: 620, height: 300, boxSizing: 'border-box', borderRadius: 26, backgroundColor: C.ink, color: '#fff', padding: '18px 26px', opacity: frame < c.sep ? 0 : sepP, transform: `translateY(${(1 - sepP) * 30}px) scale(${1 + 0.03 * spot(frame, c.sep, 0)})`}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#8FA8FF'}}>Snowflake · BigQuery</div>
        <div style={{display: 'flex', gap: 30, marginTop: 18, alignItems: 'flex-end'}}>
          <div style={{flex: 1}}>
            <div style={{display: 'flex', gap: 10, height: 110, alignItems: 'flex-end'}}>
              {[0, 1, 2, 3].map((i) => {
                const on = (Math.floor((frame - c.sep) / 30) % 4) >= i;
                return <div key={i} style={{width: 48, height: 100, borderRadius: 10, backgroundColor: on ? '#8FA8FF' : '#39405A'}} />;
              })}
            </div>
            <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, marginTop: 10}}>compute</div>
          </div>
          <div style={{flex: 1}}>
            <div style={{height: 110, borderRadius: 12, backgroundColor: '#5F6577', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 30}}>S3</div>
            <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40, marginTop: 10}}>storage</div>
          </div>
        </div>
      </div>
      {frame < c.sep && <div style={{position: 'absolute', left: 120, top: 690, width: 620, height: 300, boxSizing: 'border-box', borderRadius: 26, border: `4px dashed ${C.muted}`, opacity: 0.3}} />}

      {/* right: the stack, built bottom-up */}
      {layers.map((l, i) => {
        const at = c[l.k];
        const y = Y0 + i * (H + G);
        const p = prog(frame, at, 18);
        const s = spot(frame, at, 0.08);
        const next = layers.map((q) => c[q.k]).filter((a) => a > at).sort((a, b) => a - b)[0] ?? c.sep;
        const dim = prog(frame, next, 20) * 0.3;
        return (
          <React.Fragment key={l.k}>
            {p < 1 && <div style={{position: 'absolute', left: L, top: y, width: W, height: H, boxSizing: 'border-box', borderRadius: 20, border: `4px dashed ${C.muted}`, opacity: 0.35 * (1 - p)}} />}
            <div
              style={{
                position: 'absolute',
                left: L,
                top: y,
                width: W,
                height: H,
                boxSizing: 'border-box',
                borderRadius: 20,
                backgroundColor: C.card,
                border: `4px solid ${s > 0.05 ? l.col : C.line}`,
                borderLeft: `16px solid ${l.col}`,
                boxShadow: s > 0.02 ? `0 0 0 ${8 * s}px ${l.col}44` : '0 10px 30px rgba(20,24,33,0.06)',
                padding: '0 26px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                opacity: p * (1 - dim),
                transform: `translateY(${(1 - p) * 30 + drift(frame, i, 1.5)}px) scale(${1 + 0.025 * s})`,
              }}
            >
              <div>
                <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 46, lineHeight: 1.05}}>{l.t}</div>
                <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted}}>{l.what}</div>
              </div>
              <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: l.col === C.muted ? C.ink : l.col, textAlign: 'right'}}>{l.sub}</div>
            </div>
          </React.Fragment>
        );
      })}
      {/* SQL packets travelling down the stack once the engine is there */}
      <LoopPacket x1={1758} y1={Y0 + 20} x2={1758} y2={Y0 + 4 * (H + G) + 60} from={c.qe + 30} period={100} color={C.blue} label="SQL" />
      <LoopPacket x1={1758} y1={Y0 + 4 * (H + G) + 60} x2={1758} y2={Y0 + 20} from={c.qe + 80} period={100} offset={0.5} color={C.amber} label="cols" />
    </S404>
  );
};
