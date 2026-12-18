import React from 'react';
import {useCurrentFrame} from 'remotion';
import {MONO} from '../common';
import data from '../reel-ch1-hi.json';
import {AMBER, BLUE, Badge, Big, CARD, Count, DIM, Frame, GREEN, INK, LINE, Mono, PALE, Pop, RED, RuleCard, RuleHead, Slot, Stagger, Step, bump, createReel, prog, springAt, wiggle} from './kit';

/** Reel · DDIA Ch1 · OLTP vs OLAP (Hinglish audio, English visuals). */
const R = createReel(data);
const {at, segFrom, segTo, Segment} = R;
export const REEL1_FRAMES = R.FRAMES;

// ---------- 1. Hook: two queries, one database ----------
const QueryCard: React.FC<{a: number; tag: string; text: string; color: string; res: number; resText: string; resColor: string; shake?: boolean; from: 'left' | 'right'}> = ({a, tag, text, color, res, resText, resColor, shake, from}) => {
  const frame = useCurrentFrame();
  return (
    <Pop at={a} from={from}>
      <div style={{border: `6px solid ${color}`, borderRadius: 30, padding: '26px 32px', backgroundColor: CARD, transform: shake ? `rotate(${wiggle(frame, res, 2.5, 30)}deg)` : undefined}}>
        <Mono color={color}>{tag}</Mono>
        <Big size={72} style={{marginTop: 6}}>
          {text}
        </Big>
        <div style={{marginTop: 16, height: 70}}>
          <Badge at={res} color={resColor} size={50}>
            {resText}
          </Badge>
        </div>
      </div>
    </Pop>
  );
};
const Hook: React.FC = () => (
  <Segment n={1}>
    <div style={{position: 'absolute', left: 80, top: 290, width: 880, display: 'flex', flexDirection: 'column', gap: 34}}>
      <Mono size={38} color={PALE} style={{opacity: 1}}>
        ONE DATABASE · TWO QUERIES
      </Mono>
      <QueryCard a={at('दो')} tag="APP" text="Show order 8812" color={BLUE} res={at('milliseconds')} resText="⚡ 3 ms" resColor={GREEN} from="left" />
      <QueryCard a={at('दूसरे')} tag="ANALYST" text="Revenue per store?" color={AMBER} res={at('slow')} resText="🐢 Everything slows" resColor={RED} shake from="right" />
      <Big size={110}>
        <Stagger text="Why?" at={at('ऐसा')} />
      </Big>
    </div>
  </Segment>
);

// ---------- Table grid shared by OLTP / OLAP ----------
const CELL_H = 54;
const Grid: React.FC<{cols: string[]; rows: string[][]; widths: number[]; appear: number; rowColor?: (i: number) => string | undefined; colOn?: (j: number) => number}> = ({cols, rows, widths, appear, rowColor, colOn}) => {
  const frame = useCurrentFrame();
  const cell = (t: string, w: number, j: number, head = false): React.ReactNode => (
    <div key={j} style={{width: w, flexShrink: 0, fontFamily: MONO, fontSize: 30, fontWeight: head ? 600 : 500, color: head ? DIM : PALE, padding: '0 10px', boxSizing: 'border-box', whiteSpace: 'nowrap', overflow: 'hidden', backgroundColor: colOn ? `rgba(255,185,56,${0.22 * colOn(j)})` : undefined, lineHeight: `${CELL_H}px`}}>
      {t}
    </div>
  );
  return (
    <div>
      <div style={{display: 'flex', borderBottom: `3px solid ${LINE}`}}>{cols.map((c, j) => cell(c, widths[j], j, true))}</div>
      {rows.map((r, i) => {
        const s = springAt(frame, appear + i * 3, 13);
        return (
          <div key={i} style={{display: 'flex', opacity: Math.min(1, s * 1.5), transform: `translateX(${(1 - s) * 60}px)`, backgroundColor: rowColor?.(i), borderRadius: 8}}>
            {r.map((t, j) => cell(t, widths[j], j))}
          </div>
        );
      })}
    </div>
  );
};

// ---------- 2. OLTP: one row, by key ----------
const ORDERS = [
  ['8807', 'Asha', '₹1,240'],
  ['8808', 'Ravi', '₹560'],
  ['8809', 'Neha', '₹2,310'],
  ['8810', 'Kabir', '₹980'],
  ['8811', 'Isha', '₹1,450'],
  ['8812', 'Dev', '₹3,120'],
  ['8813', 'Meera', '₹720'],
];
const Oltp: React.FC = () => {
  const frame = useCurrentFrame();
  const look = at('key', 2);
  const hit = springAt(frame, at('row', 2), 12);
  const target = 5;
  return (
    <Segment n={2}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Big size={100} color={BLUE}>
          OLTP
        </Big>
        <Mono style={{marginTop: 4}}>online transaction processing</Mono>
        <div style={{marginTop: 22}}>
          <Frame label="orders table" color={BLUE} height={540} glow={bump(frame, look, 24)}>
            <div style={{position: 'relative'}}>
              {/* the lookup highlight jumps straight to the row */}
              <div style={{position: 'absolute', left: 0, right: 0, top: CELL_H + 3 + target * CELL_H * hit, height: CELL_H, borderRadius: 8, border: `4px solid ${BLUE}`, backgroundColor: 'rgba(127,155,255,0.25)', opacity: hit, boxSizing: 'border-box'}} />
              <Grid cols={['order_id', 'customer', 'total']} widths={[260, 300, 260]} rows={ORDERS} appear={at('app', 2)} />
            </div>
          </Frame>
        </div>
        <Slot height={190}>
          <Step from={at('order', 2)} until={at('OLTP', 2)} tag="APP ASKS" text="Show order 8812" color={BLUE} />
          <div style={{position: 'absolute', left: 0, top: 0, right: 0}}>
            <Badge at={at('OLTP', 2)} color={GREEN} size={54}>
              ⚡ 1 row · by key · ms
            </Badge>
            <Pop at={at('हज़ारों', 2)} style={{marginTop: 20}}>
              <Big size={60} color={PALE}>
                <Count to={12000} at={at('हज़ारों', 2)} len={30} style={{color: BLUE}} /> lookups / sec
              </Big>
            </Pop>
          </div>
        </Slot>
      </div>
    </Segment>
  );
};

// ---------- 3. OLAP: scan everything, two columns ----------
const SALES = [
  ['8807', 'Pune', '2,310', 'Asha'],
  ['8808', 'Delhi', '560', 'Ravi'],
  ['8809', 'Pune', '1,240', 'Neha'],
  ['8810', 'Goa', '980', 'Kabir'],
  ['8811', 'Delhi', '1,450', 'Isha'],
  ['8812', 'Goa', '3,120', 'Dev'],
  ['8813', 'Pune', '720', 'Meera'],
];
const Olap: React.FC = () => {
  const frame = useCurrentFrame();
  const scanAt = at('scan', 3);
  const colsAt = at('columns', 3);
  const scanning = frame >= scanAt && frame < segTo(3);
  const y = scanning ? ((frame - scanAt) * 9) % (SALES.length * CELL_H) : -100;
  const colOn = (j: number) => (j === 1 || j === 2 ? prog(frame, colsAt, 12) : 0);
  return (
    <Segment n={3}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Big size={100} color={AMBER}>
          OLAP
        </Big>
        <Mono style={{marginTop: 4}}>online analytical processing</Mono>
        <div style={{marginTop: 22}}>
          <Frame label="sales · millions of rows" color={AMBER} height={540} glow={bump(frame, scanAt, 24)}>
            <div style={{position: 'relative'}}>
              <Grid cols={['order', 'store', 'revenue', 'who']} widths={[190, 220, 220, 190]} rows={SALES} appear={at('analyst', 3)} colOn={colOn} />
              {scanning ? <div style={{position: 'absolute', left: 0, right: 0, top: CELL_H + y, height: 6, backgroundColor: AMBER, boxShadow: `0 0 24px ${AMBER}`, borderRadius: 3}} /> : null}
            </div>
          </Frame>
        </div>
        <Slot height={190}>
          <Step from={at('पूछता', 3)} until={scanAt} tag="ANALYST ASKS" text="Revenue per store, last month?" color={AMBER} />
          <div style={{position: 'absolute', left: 0, top: 0, right: 0, opacity: frame >= scanAt ? 1 : 0}}>
            <Big size={58} color={PALE}>
              Rows scanned: <Count to={4200000} at={scanAt} len={70} style={{color: AMBER}} />
            </Big>
            <div style={{marginTop: 22}}>
              <Badge at={at('OLAP', 3)} color={AMBER} size={54}>
                📊 Millions of rows · 2 columns
              </Badge>
            </div>
          </div>
        </Slot>
      </div>
    </Segment>
  );
};

// ---------- 4. Separate warehouse ----------
const Warehouse: React.FC = () => {
  const frame = useCurrentFrame();
  const heavy = at('भारी', 4);
  const fix = at('इसलिए', 4);
  const etl = at('ETL', 4);
  const wh = at('warehouse', 4);
  const heavyIn = springAt(frame, heavy, 12) * (1 - prog(frame, fix, 14));
  const pain = bump(frame, at('slow', 4), 30);
  const flowing = frame >= etl;
  return (
    <Segment n={4}>
      <div style={{position: 'absolute', left: 80, top: 290, width: 880}}>
        <Frame label="OLTP DATABASE · serves customers" color={heavyIn > 0.3 ? RED : BLUE} height={300} glow={pain} style={{transform: `rotate(${wiggle(frame, at('slow', 4), 1.5, 30)}deg)`}}>
          <div style={{display: 'flex', gap: 18, fontSize: 64}}>
            {[0, 1, 2, 3, 4].map((i) => (
              <span key={i} style={{opacity: prog(frame, segFrom(4) + i * 4), filter: heavyIn > 0.3 ? 'grayscale(0.6)' : undefined}}>
                👤
              </span>
            ))}
          </div>
          <div style={{position: 'absolute', right: 26, bottom: 24, opacity: heavyIn, transform: `translateX(${(1 - heavyIn) * 300}px)`}}>
            <div style={{backgroundColor: RED, color: INK, borderRadius: 16, padding: '10px 22px'}}>
              <Big size={44} color={INK}>
                🏋 heavy analytics query
              </Big>
            </div>
          </div>
        </Frame>
        <div style={{position: 'relative', height: 120, overflow: 'hidden', opacity: prog(frame, etl - 6)}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 20, textAlign: 'center'}}>
            <Big size={60} color={DIM}>
              ↓ ETL copy
            </Big>
          </div>
          {flowing
            ? [0, 1, 2, 3].map((i) => {
                const yy = ((frame - etl) * 4 + i * 30) % 120;
                return <div key={i} style={{position: 'absolute', left: 180, top: yy - 10, width: 20, height: 20, borderRadius: 10, backgroundColor: AMBER}} />;
              })
            : null}
        </div>
        <Frame label="DATA WAREHOUSE · for analysts" color={AMBER} height={330} opacity={prog(frame, wh - 4)} glow={bump(frame, wh, 24)}>
          <div style={{display: 'flex', alignItems: 'flex-end', gap: 22, height: 130}}>
            {[60, 95, 70, 120, 85, 110].map((h, i) => (
              <div key={i} style={{width: 70, height: h * prog(frame, wh + 6 + i * 4, 16), backgroundColor: AMBER, borderRadius: 8, opacity: 0.85}} />
            ))}
          </div>
          <div style={{marginTop: 14, opacity: springAt(frame, fix + 40)}}>
            <Big size={46} color={PALE}>
              🏋 Heavy queries run here
            </Big>
          </div>
        </Frame>
        <Slot height={140}>
          <Step from={at('दोनों', 4)} until={fix} tag="PROBLEM" text="Heavy query slows customers" color={RED} />
          <Step from={fix} until={segTo(4)} tag="FIX" text="Copy data to a warehouse" color={GREEN} />
        </Slot>
      </div>
    </Segment>
  );
};

// ---------- 5. Rule of thumb ----------
const Rule: React.FC = () => (
  <Segment n={5}>
    <div style={{position: 'absolute', left: 80, top: 270, width: 880, display: 'flex', flexDirection: 'column', gap: 34}}>
      <RuleHead at={segFrom(5)} />
      <RuleCard at={at('App', 5)} label="Serving app traffic?" pick="OLTP database" color={BLUE} who="Postgres · MySQL" />
      <RuleCard at={at('analytics', 5)} label="Running analytics?" pick="Data warehouse" color={AMBER} who="BigQuery · Snowflake" from="right" />
      <Big size={74}>
        <Stagger text="Same data." at={at('Data', 5)} />
        <br />
        <Stagger text="Different shape of work." at={at('shape', 5)} color={() => GREEN} />
      </Big>
    </div>
  </Segment>
);

export const ReelCh1Hi: React.FC = () => {
  return (
    <R.Shell series="DDIA · CHAPTER 1" glow={[AMBER, BLUE, AMBER, RED, GREEN, AMBER]}>
      <Hook />
      <Oltp />
      <Olap />
      <Warehouse />
      <Rule />
      <R.Cta />
    </R.Shell>
  );
};
