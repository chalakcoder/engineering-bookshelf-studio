import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, MONO, Reveal, prog} from '../common';
import {Chip, Mono, S5, V, cues} from './kit';

const YEARS = ['2021', '2022', '2023', '2024', '2025', '2026'];

const Step: React.FC<{at: number; head: React.ReactNode; body: React.ReactNode; color: string}> = ({at, head, body, color}) => (
  <Reveal at={at} dx={-30} dy={0}>
    <Card style={{padding: '18px 24px', width: 470, height: 170, boxSizing: 'border-box', borderTop: `8px solid ${color}`}}>
      <div style={{fontSize: 30, fontWeight: 700, display: 'flex', gap: 10, alignItems: 'center'}}>{head}</div>
      <div style={{fontFamily: MONO, fontSize: 28, marginTop: 14}}>{body}</div>
    </Card>
  </Reveal>
);

export const S09Databases: React.FC = () => {
  const c = cues(9);
  const frame = useCurrentFrame();
  const line = prog(frame, c.outlives, 60);
  return (
    <S5 n={9} kicker="Dataflow 1 · databases" title="Dataflow through databases">
      <Reveal at={c.future} style={{position: 'absolute', left: 120, top: 300, width: 1680}}>
        <Mono>WRITING = A MESSAGE TO YOUR FUTURE SELF · DATA OUTLIVES CODE</Mono>
        <div style={{position: 'relative', height: 170, marginTop: 14}}>
          {YEARS.map((y, i) => (
            <div key={y} style={{position: 'absolute', left: i * 300, top: 0, textAlign: 'center', width: 200, whiteSpace: 'nowrap'}}>
              <div style={{fontFamily: MONO, fontSize: 26, color: C.muted}}>{y}</div>
              <div style={{marginTop: 8, opacity: prog(frame, c.outlives + i * 10)}}>
                <span style={{fontFamily: MONO, fontSize: 26, fontWeight: 600, color: '#fff', backgroundColor: C.ink, borderRadius: 8, padding: '2px 12px'}}>deploy v{i + 1}</span>
              </div>
            </div>
          ))}
          <div style={{position: 'absolute', left: 0, top: 112, height: 40, width: 1660 * line, backgroundColor: C.blueSoft, border: `3px solid ${C.blue}`, borderRadius: 10, boxSizing: 'border-box', fontFamily: MONO, fontSize: 24, color: C.blue, fontWeight: 600, paddingLeft: 14, display: 'flex', alignItems: 'center', overflow: 'hidden', whiteSpace: 'nowrap'}}>
            row #42 written in 2021, still stored, still read
          </div>
        </div>
      </Reveal>
      <Reveal at={c.trap} style={{position: 'absolute', left: 120, top: 560}}>
        <Mono color={C.bad}>THE TRAP · OLD CODE REWRITES A NEWER RECORD</Mono>
      </Reveal>
      <div style={{position: 'absolute', left: 120, top: 610, display: 'flex', gap: 35, alignItems: 'center'}}>
        <Step
          at={c.trap}
          color={C.amber}
          head={
            <>
              Row written by <V v={2} />
            </>
          }
          body={
            <>
              name="Priya"
              <br />
              <b style={{color: C.amber}}>city="Pune"</b>
            </>
          }
        />
        <Step
          at={c.trap + 30}
          color={C.blue}
          head={
            <>
              <V v={1} /> code reads, edits
            </>
          }
          body={
            <>
              name="Priya S."
              <br />
              <span style={{color: C.muted}}>(no city field)</span>
            </>
          }
        />
        <Step
          at={c.trap + 60}
          color={C.bad}
          head={<>Writes it back</>}
          body={
            <>
              name="Priya S."
              <br />
              <b style={{color: C.bad}}>city lost ✗</b>
            </>
          }
        />
      </div>
      <Reveal at={c.lost} style={{position: 'absolute', left: 120, top: 830}}>
        <Chip color={C.good} bg={C.goodSoft} size={38}>
          ✓ Fix: decode, edit and re-encode while preserving unknown fields
        </Chip>
      </Reveal>
    </S5>
  );
};
