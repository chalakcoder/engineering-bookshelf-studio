import React from 'react';
import {useCurrentFrame} from 'remotion';
import {C, Card, MONO, Reveal, prog} from '../common';
import {Label, MiniTable, Mono, S4, cues} from './kit';

const PRODUCT = [69, 31, 31, 68, 31, 74, 31, 31, 68, 69, 31, 74];
const STORE = [3, 3, 1, 3, 2, 3, 3, 1, 3, 3, 3, 2];
const b1 = PRODUCT.map((v) => (v === 31 ? 1 : 0));
const b2 = STORE.map((v) => (v === 3 ? 1 : 0));
const both = b1.map((v, i) => v & b2[i]);

const Bits: React.FC<{label: string; bits: number[]; color: string; at: number}> = ({label, bits, color, at}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 10, opacity: prog(frame, at)}}>
      <div style={{width: 230, fontFamily: MONO, fontSize: 24, fontWeight: 600, color}}>{label}</div>
      {bits.map((b, i) => (
        <div key={i} style={{width: 44, height: 44, borderRadius: 8, fontFamily: MONO, fontSize: 24, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: b ? color : '#ECE9E0', color: b ? '#fff' : C.muted}}>
          {b}
        </div>
      ))}
    </div>
  );
};

export const S10Compress: React.FC = () => {
  const c = cues(10);
  return (
    <S4 n={10} kicker="Column tricks" title="Compress, sort, scan fast">
      <Reveal at={c.bitmap} style={{position: 'absolute', left: 120, top: 300, width: 1100}}>
        <Card style={{padding: 26}}>
          <Mono>ONE BITMAP PER VALUE · 12 ROWS</Mono>
          <Bits label="product = 31" bits={b1} color={C.blue} at={c.bitmap + 10} />
          <Bits label="store = 3" bits={b2} color={C.amber} at={c.and} />
          <Bits label="AND →" bits={both} color={C.good} at={c.and + 30} />
          <div style={{fontFamily: MONO, fontSize: 24, color: C.muted, marginTop: 14}}>WHERE product = 31 AND store = 3 · run-length: “1 zero, 2 ones, …”</div>
        </Card>
      </Reveal>
      <div style={{position: 'absolute', left: 1260, top: 300, width: 540, display: 'flex', flexDirection: 'column', gap: 20}}>
        <Reveal at={c.sort}>
          <Card style={{padding: 22}}>
            <Mono color={C.blue}>SORT BY DATE</Mono>
            <div style={{fontFamily: MONO, fontSize: 24, marginTop: 8}}>Mon Mon Mon Mon Tue Tue…</div>
            <div style={{fontSize: 28, fontWeight: 700, color: C.good, marginTop: 4}}>→ 4×Mon, 3×Tue, 5×Wed</div>
          </Card>
        </Reveal>
        <Reveal at={c.batch}>
          <Card style={{padding: 22}}>
            <Mono color={C.good}>VECTORISED EXECUTION</Mono>
            <Label size={32} style={{marginTop: 6}}>CPU works on whole batches of values at once</Label>
          </Card>
        </Reveal>
      </div>
      <Reveal at={c.cube} style={{position: 'absolute', left: 120, top: 700, display: 'flex', gap: 30, alignItems: 'center'}}>
        <MiniTable
          name="data cube · SUM(sales)"
          color={C.ink}
          width={620}
          size={24}
          rows={[
            ['', 'prod 31', 'prod 32', 'total'],
            ['Mon', '149', '31', '180'],
            ['Tue', '132', '48', '180'],
            ['total', '281', '79', '360'],
          ]}
        />
        <div style={{width: 900}}>
          <Label size={36}>Totals become lookups, not scans</Label>
          <div style={{fontSize: 30, color: C.bad, fontWeight: 600, marginTop: 8}}>…but only for dimensions you planned for</div>
        </div>
      </Reveal>
    </S4>
  );
};
