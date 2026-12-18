import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Chip, Code, HEAD, MONO, S404, cues, drift, prog, spot} from './kit';

const N = 100;
const BW = 10;
const BG = 3;
const X0 = 120;
const USED = [1, 2, 3];

const Lane: React.FC<{y: number; title: string; color: string; lit: (j: number) => number; hScale?: number; label: string; labelP: number; labelS: number; on: boolean}> = ({
  y,
  title,
  color,
  lit,
  hScale = 1,
  label,
  labelP,
  labelS,
  on,
}) => (
  <>
    <div style={{position: 'absolute', left: X0, top: y, fontFamily: HEAD, fontWeight: 700, fontSize: 44, color: on ? C.ink : C.muted}}>{title}</div>
    <div style={{position: 'absolute', left: X0, top: y + 64, height: 120, display: 'flex', gap: BG, alignItems: 'flex-end'}}>
      {Array.from({length: N}).map((_, j) => {
        const v = lit(j);
        return <div key={j} style={{width: BW, height: 120 * (v > 0 ? hScale : 1), borderRadius: 3, backgroundColor: v > 0 ? color : '#E4E0D5', opacity: v > 0 ? 0.35 + 0.65 * v : 1}} />;
      })}
    </div>
    <div
      style={{
        position: 'absolute',
        left: X0 + N * (BW + BG) + 30,
        top: y + 80,
        fontFamily: HEAD,
        fontWeight: 700,
        fontSize: 60,
        color,
        opacity: labelP,
        transform: `scale(${1 + 0.08 * labelS})`,
        transformOrigin: 'left center',
        whiteSpace: 'nowrap',
      }}
    >
      {label}
    </div>
  </>
);

export const S05Bytes: React.FC = () => {
  const c = cues(5);
  const frame = useCurrentFrame();
  const rowSweep = prog(frame, c.rowread, 120);
  const rowGB = Math.round(800 * rowSweep);
  const colGB = Math.round(24 * prog(frame, c.colread, 40));
  const comp = prog(frame, c.comp, 30);
  const colLabel = frame >= c.comp ? (comp > 0.5 ? '≈ 5 GB' : `${colGB} GB`) : `${colGB} GB`;
  const ratioP = prog(frame, c.ratio, 18);
  const pulse = (j: number) => 0.75 + 0.25 * Math.sin(frame / 8 - j * 0.3);
  return (
    <S404 n={5} kicker="Trace one query" title="One query, bytes read">
      <Code x={120} y={280} w={1000} title="dashboard.sql" p={prog(frame, 0, 18)} s={spot(frame, c.q, 0.1)}>
        <span style={{color: '#8FA8FF'}}>SELECT</span> city, date, <span style={{color: '#FFB938'}}>COUNT(*)</span>
        {'\n'}
        <span style={{color: '#8FA8FF'}}>FROM</span> orders <span style={{color: '#8FA8FF'}}>WHERE</span> status = <span style={{color: '#5FD39A'}}>'delivered'</span>
        {'\n'}
        <span style={{color: '#8FA8FF'}}>GROUP BY</span> city, date
      </Code>
      <div style={{position: 'absolute', left: 1160, top: 290, display: 'flex', flexDirection: 'column', gap: 14, opacity: 1 - prog(frame, c.who - 10, 16)}}>
        {['1 billion rows', '100 columns', '8 bytes / value'].map((t, i) => (
          <div key={t} style={{opacity: prog(frame, c.size + i * 25, 14), transform: `translateX(${drift(frame, i, 3)}px) scale(${1 + 0.05 * spot(frame, c.size + i * 25, 0)})`}}>
            <Chip color={C.ink} bg={C.blueSoft} size={36}>
              {t}
            </Chip>
          </div>
        ))}
      </div>
      <Lane
        y={515}
        title="Row store: every column of every row"
        color={C.bad}
        on={frame >= c.rowread}
        lit={(j) => (frame < c.rowread ? 0 : j / N <= rowSweep ? (USED.includes(j) ? 1 : 0.55) : 0)}
        label={`${rowGB} GB`}
        labelP={prog(frame, c.rowread, 14)}
        labelS={spot(frame, c.rowread + 120, 0)}
      />
      <div style={{position: 'absolute', left: X0 + 160, top: 705, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.bad, opacity: prog(frame, c.rowread + 130, 16)}}>97% read, then thrown away</div>
      <Lane
        y={745}
        title="Column store: only city, date, status"
        color={C.good}
        on={frame >= c.colread}
        hScale={1 - 0.8 * comp}
        lit={(j) => (frame >= c.colread && USED.includes(j) ? pulse(j) : 0)}
        label={colLabel}
        labelP={prog(frame, c.colread, 14)}
        labelS={spot(frame, c.comp + 15, 0)}
      />
      <div style={{position: 'absolute', left: X0 + 160, top: 937, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: C.good, opacity: prog(frame, c.comp + 10, 16)}}>compressed 5× → bars shrink</div>
      {/* ratio + who */}
      <div
        style={{
          position: 'absolute',
          left: 1160,
          top: 452,
          padding: '10px 26px',
          borderRadius: 20,
          backgroundColor: C.ink,
          color: '#fff',
          fontFamily: HEAD,
          fontWeight: 700,
          fontSize: 56,
          lineHeight: 1.05,
          opacity: ratioP,
          transform: `translateY(${(1 - ratioP) * 30}px) scale(${1 + 0.06 * spot(frame, c.ratio, 0)})`,
          whiteSpace: 'nowrap',
        }}
      >
        ≈ 160×
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: '#D9DCE6'}}>less disk I/O</div>
      </div>
      <div style={{position: 'absolute', left: 1160, top: 300, width: 640, display: 'flex', flexWrap: 'wrap', gap: 14}}>
        {['Snowflake', 'BigQuery', 'Redshift', 'DuckDB', 'Parquet'].map((t, i) => (
          <div key={t} style={{opacity: prog(frame, c.who + i * 14, 14), transform: `translateY(${drift(frame, i + 4, 2)}px)`}}>
            <Chip color="#fff" bg={C.good} size={30}>
              {t}
            </Chip>
          </div>
        ))}
      </div>
    </S404>
  );
};
