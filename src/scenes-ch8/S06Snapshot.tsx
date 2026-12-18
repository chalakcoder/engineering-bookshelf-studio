import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, HEAD, MONO, prog, spot} from '../common';
import {B, Box, M, Overlay, S8, T, Tag, Wire, cues} from './kit';

const ROWS = [
  {acct: '1', bal: '$500', ins: '3', del: '13', old: true},
  {acct: '1', bal: '$600', ins: '13', del: '–', old: false},
  {acct: '2', bal: '$500', ins: '5', del: '13', old: true},
  {acct: '2', bal: '$400', ins: '13', del: '–', old: false},
];
const COLS = [130, 190, 230, 230];

export const S06Snapshot: React.FC = () => {
  const c = cues(6);
  const f = useCurrentFrame();
  // reader alternates between a txn that started before 13 committed and one after
  const early = f < c.txid || Math.floor((f - c.txid) / 100) % 2 === 0;
  const tableP = prog(f, c.si, 18);
  return (
    <S8 n={6} kicker="Weak isolation, level 2" title="Read skew → snapshot isolation">
      {/* read skew */}
      <Box x={120} y={300} w={360} h={170} at={c.aal} next={c.si} color={C.blue} seed={0}>
        <M>ACCOUNT 1</M>
        <T size={56} style={{marginTop: 6}}>{f > c.sees + 40 ? '$600' : '$500'}</T>
      </Box>
      <Box x={520} y={300} w={360} h={170} at={c.aal} next={c.si} color={C.blue} seed={1}>
        <M>ACCOUNT 2</M>
        <T size={56} style={{marginTop: 6}}>{f > c.sees + 40 ? '$400' : '$500'}</T>
      </Box>
      <Overlay>
        <Wire x1={600} y1={485} x2={320} y2={485} at={c.aal + 30} color={C.amber} flow />
      </Overlay>
      <div style={{position: 'absolute', left: 380, top: 495, opacity: prog(f, c.aal + 30)}}>
        <Tag color={C.amber}>transfer $100</Tag>
      </div>
      <Box x={120} y={570} w={760} h={220} at={c.sees} next={c.si} color={C.bad} seed={2}>
        <M color={C.bad}>AALIYAH READS EACH ACCOUNT ONCE</M>
        <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 14, fontFamily: MONO, fontWeight: 600, fontSize: 40}}>
          <span style={{opacity: prog(f, c.sees + 10)}}>$500</span>
          <span style={{opacity: prog(f, c.sees + 40)}}>+ $400</span>
          <span style={{opacity: prog(f, c.sees + 70), color: C.bad, fontSize: 56, fontFamily: HEAD, transform: `scale(${1 + spot(f, c.sees + 70, 0.2) * 0.2})`, display: 'inline-block'}}>= $900</span>
        </div>
        <B color={C.muted} style={{marginTop: 8, opacity: prog(f, c.sees + 80)}}>
          $100 seems to vanish
        </B>
      </Box>
      <Box x={120} y={820} w={760} h={140} at={c.backup} next={c.si} color={C.bad} bg={C.badSoft} seed={3}>
        <T size={44}>Backup? Restored wrong forever</T>
        <M color={C.bad} style={{marginTop: 6}}>harmless for a page refresh only</M>
      </Box>

      {/* MVCC */}
      <div style={{position: 'absolute', left: 940, top: 300, opacity: tableP}}>
        <M color={C.good}>MVCC · OLD VERSIONS ARE KEPT, TAGGED BY TXID</M>
      </div>
      <div style={{position: 'absolute', left: 940, top: 350, width: 860, opacity: tableP, transform: `translateY(${(1 - tableP) * 30}px)`, backgroundColor: '#fff', border: `4px solid ${C.good}`, borderRadius: 20, overflow: 'hidden', fontFamily: MONO, fontWeight: 600, fontSize: 32}}>
        <div style={{display: 'flex', backgroundColor: C.good, color: '#fff', padding: '10px 20px'}}>
          {['acct', 'balance', 'created', 'deleted'].map((h, j) => (
            <div key={h} style={{width: COLS[j]}}>{h}</div>
          ))}
        </div>
        {ROWS.map((r, i) => {
          const vis = f >= c.txid && r.old === early;
          return (
            <div key={i} style={{display: 'flex', padding: '12px 20px', borderTop: `3px solid ${C.line}`, backgroundColor: vis ? C.goodSoft : undefined, color: vis ? C.ink : f >= c.txid ? '#A9ACB6' : C.ink, opacity: prog(f, c.si + 15 + i * 10)}}>
              {[r.acct, r.bal, `txid ${r.ins}`, r.del === '–' ? '–' : `txid ${r.del}`].map((v, j) => (
                <div key={j} style={{width: COLS[j]}}>{v}</div>
              ))}
            </div>
          );
        })}
      </div>
      <Box x={940} y={720} w={860} h={105} at={c.txid} color={C.good} seed={4} style={{display: 'flex', alignItems: 'center', gap: 24, padding: '10px 24px'}}>
        <Tag color={early ? C.blue : C.amber} size={34}>
          reader txid {early ? 12 : 14}
        </Tag>
        <B size={38}>{early ? '$500 + $500' : '$600 + $400'} = $1,000 ✓</B>
      </Box>
      <Box x={940} y={845} w={860} h={115} at={c.noblock} color={C.ink} bg={C.ink} seed={5} style={{display: 'flex', alignItems: 'center'}}>
        <T size={44} color="#fff">
          Readers and writers never block
        </T>
      </Box>
    </S8>
  );
};
