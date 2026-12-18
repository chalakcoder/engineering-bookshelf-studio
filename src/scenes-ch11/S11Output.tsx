import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, prog, spot} from '../common';
import {B, Box, M, Overlay, S11, T, Tag, Wire, cues, pulse} from './kit';

const LY = [290, 485, 680];
const LH = 170;

export const S11Output: React.FC = () => {
  const c = cues(11);
  const f = useCurrentFrame();
  const stress = f >= c.bad + 30 && f < c.stream ? 0.5 + 0.5 * pulse(f, 4) : 0;
  const ver = f >= c.swap + 30 ? 'v2' : 'v1';
  const swapS = spot(f, c.swap + 30, 0.1);
  return (
    <S11 n={11} kicker="Serving derived data" title="Getting output into production">
      <Box x={120} y={290} w={300} h={560} at={0} color={C.ink} seed={0}>
        <M>BATCH OUTPUT</M>
        <T style={{marginTop: 4}}>files in S3</T>
        <svg width={250} height={250} style={{marginTop: 20}}>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${30 + i * 24} ${20 + i * 30})`}>
              <rect width={130} height={160} rx={12} fill="#fff" stroke={C.ink} strokeWidth={4} />
              {[0, 1, 2, 3].map((k) => (
                <rect key={k} x={18} y={28 + k * 30} width={60 + ((k * 17 + i * 9) % 30)} height={12} rx={6} fill={C.good} opacity={0.7} />
              ))}
            </g>
          ))}
        </svg>
        <B color={C.muted}>recs, ML features, reports</B>
      </Box>
      <Box x={1500} y={290} w={300} h={560} at={10} color={f >= c.bad + 30 && f < c.stream ? C.bad : C.blue} seed={1} style={{textAlign: 'center'}}>
        <M>PRODUCTION</M>
        <svg width={250} height={230} style={{marginTop: 30}} transform={`translate(${stress * Math.sin(f * 2) * 4} 0)`}>
          <ellipse cx={125} cy={40} rx={90} ry={28} fill={stress ? C.badSoft : C.blueSoft} stroke={stress ? C.bad : C.blue} strokeWidth={5} />
          <path d="M35 40 V180 A90 28 0 0 0 215 180 V40" fill={stress ? C.badSoft : C.blueSoft} stroke={stress ? C.bad : C.blue} strokeWidth={5} />
          <text x={125} y={130} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={52} fill={stress ? C.bad : C.blue} transform={`scale(${1 + swapS * 0.2})`} style={{transformOrigin: '125px 115px'}}>
            {f >= c.bulk ? ver : 'DB'}
          </text>
        </svg>
        <B color={stress ? C.bad : C.muted}>{stress ? 'overloaded!' : 'live reads'}</B>
      </Box>
      {/* lane 1: row by row */}
      <Box x={460} y={LY[0]} w={1000} h={LH} at={20} hot={c.bad} next={c.stream} color={C.bad} seed={2}>
        <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
          <T color={C.bad} style={{width: 380}}>✗ Row by row</T>
          <div style={{display: 'flex', flexWrap: 'wrap', gap: 10, width: 520, opacity: prog(f, c.bad + 40)}}>
            <Tag color={C.bad} size={30}>slow</Tag>
            <Tag color={C.bad} size={30}>overloads DB</Tag>
            <Tag color={C.bad} size={30}>duplicate rows on retry</Tag>
          </div>
        </div>
      </Box>
      {/* lane 2: stream */}
      <Box x={460} y={LY[1]} w={1000} h={LH} at={30} hot={c.stream} next={c.bulk} color={C.amber} seed={3}>
        <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
          <div style={{width: 380}}>
            <T color={C.amber}>Via a stream</T>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginTop: 6}}>Kafka topic</div>
          </div>
          <div style={{width: 520, height: 70, borderRadius: 12, border: `4px solid ${C.amber}`, position: 'relative', overflow: 'hidden', opacity: prog(f, c.stream)}}>
            {Array.from({length: 9}).map((_, i) => {
              const x = (((i * 64 + (f - c.stream) * 2) % 576) + 576) % 576 - 56;
              return <div key={i} style={{position: 'absolute', left: x, top: 10, width: 48, height: 42, borderRadius: 8, backgroundColor: C.amber, opacity: 0.75}} />;
            })}
          </div>
        </div>
      </Box>
      {/* lane 3: bulk load */}
      <Box x={460} y={LY[2]} w={1000} h={LH} at={40} hot={c.bulk} next={c.sql} color={C.good} seed={4}>
        <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
          <div style={{width: 380}}>
            <T color={C.good}>✓ Bulk load</T>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.muted, marginTop: 6}}>job builds DB files</div>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, opacity: prog(f, c.bulk + 20)}}>
            {['v1', 'v2'].map((v) => {
              const live = v === ver;
              return (
                <div key={v} style={{width: 120, height: 80, borderRadius: 14, border: `4px solid ${live ? C.good : C.line}`, backgroundColor: live ? C.goodSoft : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 34, color: live ? C.good : C.muted}}>
                  {v}
                </div>
              );
            })}
            <div style={{opacity: prog(f, c.swap), transform: `scale(${1 + spot(f, c.swap, 0.1) * 0.1})`}}>
              <Tag color={C.good} size={32}>atomic swap</Tag>
            </div>
          </div>
        </div>
      </Box>
      <Overlay>
        {LY.map((y, i) => {
          const at = [c.bad, c.stream, c.bulk][i];
          const col = [C.bad, C.amber, C.good][i];
          return (
            <React.Fragment key={i}>
              <Wire x1={424} y1={y + LH / 2} x2={452} y2={y + LH / 2} at={at} color={col} width={5} head={false} />
              <Wire x1={1466} y1={y + LH / 2} x2={1494} y2={y + LH / 2} at={at + 10} color={col} width={5} flow={i === 0} period={12} />
            </React.Fragment>
          );
        })}
      </Overlay>
      <div style={{position: 'absolute', left: 120, top: 885, width: 1680, height: 80, boxSizing: 'border-box', borderRadius: 20, backgroundColor: C.ink, color: '#fff', display: 'flex', alignItems: 'center', gap: 20, padding: '0 28px', opacity: prog(f, c.sql), transform: `scale(${1 + spot(f, c.sql, 0) * 0.02})`}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#8FA8FF'}}>TODAY</div>
        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 40}}>SQL &amp; DataFrames</div>
        <div style={{fontSize: 36, color: '#C8CCD8'}}>batch engines + warehouses → lakehouse</div>
        <div style={{marginLeft: 'auto', width: 20, height: 20, borderRadius: 10, backgroundColor: C.good, opacity: pulse(f, 6)}} />
      </div>
    </S11>
  );
};
