import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {MONO} from '../common';
import data from '../reel-ch7-hi.json';
import {AMBER, BLUE, Badge, Big, CARD, Count, DIM, GREEN, INK, LINE, Mono, PALE, Pop, RED, RuleCard, RuleHead, Slot, Stagger, Step, bump, clamp, createReel, prog, springAt, wiggle} from './kit';

/** Reel · DDIA Ch7 · Why hash mod N is a trap: 3 → 4 nodes moves 9 of 12 keys; fixed shards move only 3 (Hinglish audio, English visuals). */
const R = createReel(data);
const {at, segFrom, Segment} = R;
export const REEL7_FRAMES = R.FRAMES;

const KEYS = Array.from({length: 12}, (_, k) => k);
const ROW_H = 140;
const LABEL_W = 210;
const CHIP_W = 150;
const CHIP_GAP = 14;
const pos = (node: number, slot: number) => ({x: LABEL_W + slot * (CHIP_W + CHIP_GAP), y: node * ROW_H});
/** hash mod N placement: node = k mod N, slot = order within that node. */
const modPlace = (k: number, n: number): [number, number] => [k % n, Math.floor(k / n)];

/** Node rows (labels + lanes). `show[i]` is the pop-in frame of row i. */
const Rows: React.FC<{show: number[]; glowRow?: number; glowAt?: number; dashedNew?: boolean}> = ({show, glowRow = -1, glowAt = 0, dashedNew}) => {
  const frame = useCurrentFrame();
  return (
    <>
      {show.map((a, i) => {
        const s = springAt(frame, a, 12);
        const g = i === glowRow ? bump(frame, glowAt, 26) : 0;
        const isNew = dashedNew && i === 3;
        return (
          <div key={i} style={{position: 'absolute', left: 0, top: i * ROW_H, width: 880, height: ROW_H - 18, opacity: Math.min(1, s * 1.4), transform: `translateX(${(1 - s) * -80}px)`}}>
            <div style={{position: 'absolute', left: LABEL_W - 16, right: 0, top: 0, bottom: 0, borderRadius: 18, border: `3px ${isNew ? 'dashed' : 'solid'} ${isNew ? GREEN : LINE}`, backgroundColor: 'rgba(255,255,255,0.03)'}} />
            <div style={{position: 'absolute', left: 0, top: 0, width: LABEL_W - 34, height: ROW_H - 18, borderRadius: 18, backgroundColor: isNew ? GREEN : CARD, border: `4px solid ${isNew ? GREEN : BLUE}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 ${40 * g}px ${AMBER}`}}>
              <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 36, color: isNew ? INK : PALE}}>Node {i}</div>
            </div>
          </div>
        );
      })}
    </>
  );
};

type Chip = {id: number; label: string; from: [number, number]; to?: [number, number]; moveAt?: number; appear: number; color: string; hi?: number};
/** Chips that spring in, then glide (with a little hop) from `from` to `to` at `moveAt`. */
const Chips: React.FC<{chips: Chip[]}> = ({chips}) => {
  const frame = useCurrentFrame();
  return (
    <>
      {chips.map((c) => {
        const s = springAt(frame, c.appear, 12);
        const m = c.to && c.moveAt !== undefined ? prog(frame, c.moveAt, 22) : 0;
        const a = pos(...c.from);
        const b = c.to ? pos(...c.to) : a;
        const x = interpolate(m, [0, 1], [a.x, b.x]);
        const y = interpolate(m, [0, 1], [a.y, b.y]) - Math.sin(m * Math.PI) * 50;
        const hi = c.hi ?? 0;
        return (
          <div
            key={c.id}
            style={{
              position: 'absolute',
              left: x,
              top: y + 12,
              width: CHIP_W,
              height: ROW_H - 42,
              borderRadius: 16,
              backgroundColor: c.color,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: MONO,
              fontWeight: 600,
              fontSize: 46,
              color: INK,
              opacity: Math.min(1, s * 1.5),
              transform: `scale(${(0.6 + 0.4 * s) * (1 + 0.18 * hi)})`,
              boxShadow: hi > 0 ? `0 0 ${30 * hi}px ${AMBER}` : undefined,
              zIndex: hi > 0 || m > 0 ? 2 : 1,
            }}
          >
            {c.label}
          </div>
        );
      })}
    </>
  );
};

// ---------- 1. Hook: add one node, 9 of 12 keys run away ----------
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const three = at('तीन');
  const add = at('जोड़ा');
  const twelve = at('बारह');
  const nine = at('नौ');
  const run = at('भाग');
  const chips: Chip[] = KEYS.map((k) => {
    const from = modPlace(k, 3);
    const to = modPlace(k, 4);
    const moves = from[0] !== to[0] || from[1] !== to[1];
    const moved = frame >= nine + k * 2 && moves;
    return {id: k, label: `#${k}`, from, to: moves ? to : undefined, moveAt: nine + k * 2, appear: twelve + k * 2, color: moved ? RED : BLUE};
  });
  return (
    <Segment n={1}>
      <div style={{position: 'absolute', left: 80, top: 290, width: 880}}>
        <Big size={76}>
          <Stagger text="3 nodes → add 1 more" at={three} color={(w) => (w === '1' || w === 'more' ? GREEN : undefined)} />
        </Big>
        <div style={{position: 'relative', height: 4 * ROW_H, marginTop: 40, transform: `rotate(${wiggle(frame, run, 1.2, 30)}deg)`}}>
          <Rows show={[three, three + 4, three + 8, add]} dashedNew />
          <Chips chips={chips} />
        </div>
        <div style={{marginTop: 30, height: 120, display: 'flex', alignItems: 'center', gap: 26}}>
          <Pop at={nine}>
            <Big size={96} color={RED}>
              <Count to={9} at={nine} len={20} /> of 12
            </Big>
          </Pop>
          <Pop at={nine + 8}>
            <Big size={60} color={PALE}>
              keys moved
            </Big>
          </Pop>
        </div>
        <Big size={120} style={{marginTop: 20}}>
          <Stagger text="Why?" at={at('क्यों')} />
        </Big>
      </div>
    </Segment>
  );
};

/** Big formula line, e.g. "7 mod 3 = 1"; the result lands at `res`. */
const ModLine: React.FC<{a: number; n: number; at: number; res: number; color: string}> = ({a, n, at: start, res, color}) => {
  const frame = useCurrentFrame();
  const r = springAt(frame, res, 10);
  return (
    <Pop at={start}>
      <div style={{display: 'inline-flex', alignItems: 'baseline', gap: 22, backgroundColor: CARD, borderRadius: 24, padding: '16px 34px', border: `4px solid ${color}`}}>
        <Big size={76} font={MONO}>
          {a} mod {n}
        </Big>
        <Big size={76} font={MONO} color={color} style={{opacity: Math.min(1, r * 1.5), transform: `scale(${0.5 + 0.5 * r})`}}>
          = {a % n}
        </Big>
      </div>
    </Pop>
  );
};

// ---------- 2. Hash mod N with 3 nodes ----------
const ModN: React.FC = () => {
  const frame = useCurrentFrame();
  const formula = at('hash', 2);
  const three = at('तीन', 2);
  const seven = at('सात', 2);
  const because = at('क्योंकि', 2);
  const one = at('एक।', 2);
  const chips: Chip[] = KEYS.map((k) => ({id: k, label: `#${k}`, from: modPlace(k, 3), appear: three + 8 + k * 2, color: k === 7 && frame >= seven ? AMBER : BLUE, hi: k === 7 ? bump(frame, seven, 20) + bump(frame, one, 20) : 0}));
  return (
    <Segment n={2}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Pop at={segFrom(2)}>
          <Mono color={AMBER}>THE SIMPLE WAY</Mono>
        </Pop>
        <Big size={78} style={{marginTop: 10}}>
          <Stagger text="node = hash mod N" at={formula} gap={4} color={(w) => (w === 'mod' || w === 'N' ? AMBER : undefined)} />
        </Big>
        <div style={{position: 'relative', height: 3 * ROW_H, marginTop: 50}}>
          <Rows show={[three, three + 4, three + 8]} glowRow={1} glowAt={one} />
          <Chips chips={chips} />
        </div>
        <Slot height={200} style={{marginTop: 50}}>
          <Step from={seven} until={because} tag="EXAMPLE" text="A key whose hash is 7" color={AMBER} />
          <div style={{position: 'absolute', left: 0, top: 0}}>
            <ModLine a={7} n={3} at={because} res={one} color={AMBER} />
            <Pop at={one + 6} style={{marginTop: 20}}>
              <Big size={56} color={PALE}>
                → lives on <span style={{color: AMBER}}>Node 1</span>
              </Big>
            </Pop>
          </div>
        </Slot>
      </div>
    </Segment>
  );
};

// ---------- 3. Add a 4th node: 9 of 12 move ----------
const AddNode: React.FC = () => {
  const frame = useCurrentFrame();
  const four = at('चार', 3);
  const seven = at('सात', 3);
  const res = at('तीन।', 3);
  const same = at('वही', 3);
  const twelve = at('बारह', 3);
  const stay = at('keys', 3);
  const nine = at('नौ', 3);
  const net = at('network', 3);
  const chips: Chip[] = KEYS.map((k) => {
    const from = modPlace(k, 3);
    const to = modPlace(k, 4);
    const moves = from[0] !== to[0];
    const moveAt = k === 7 ? same : twelve + k * 3;
    const color = !moves ? (frame >= stay ? GREEN : BLUE) : frame >= moveAt + 4 ? RED : k === 7 && frame >= seven ? AMBER : BLUE;
    return {id: k, label: `#${k}`, from, to: moves ? to : undefined, moveAt, appear: segFrom(3) - 30, color, hi: k === 7 ? bump(frame, seven, 20) : 0};
  });
  return (
    <Segment n={3}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Big size={84}>
          Now <span style={{color: GREEN}}>N = 4</span>
        </Big>
        <div style={{position: 'relative', height: 4 * ROW_H, marginTop: 30, transform: `translateX(${Math.sin(frame / 3) * 6 * bump(frame, nine, 30)}px)`}}>
          <Rows show={[0, 0, 0, four]} dashedNew glowRow={3} glowAt={same} />
          <Chips chips={chips} />
        </div>
        <Slot height={250} style={{marginTop: 34}}>
          <div style={{position: 'absolute', left: 0, top: 0, opacity: interpolate(frame, [twelve - 8, twelve], [1, 0], clamp)}}>
            <ModLine a={7} n={4} at={seven} res={res} color={RED} />
            <Pop at={same} style={{marginTop: 20}}>
              <Big size={56} color={PALE}>
                → #7 jumps to <span style={{color: GREEN}}>Node 3</span>
              </Big>
            </Pop>
          </div>
          <div style={{position: 'absolute', left: 0, top: 0, display: 'flex', gap: 24}}>
            <Badge at={stay} color={GREEN} size={60}>
              3 stay ✓
            </Badge>
            <Badge at={nine} color={RED} size={60}>
              9 move ✗
            </Badge>
          </div>
          <div style={{position: 'absolute', left: 0, top: 120}}>
            <Pop at={net}>
              <Big size={54} color={RED}>
                = wasted network traffic
              </Big>
            </Pop>
          </div>
        </Slot>
      </div>
    </Segment>
  );
};

// ---------- 4. Fixed shards: only whole shards move ----------
const Fixed: React.FC = () => {
  const frame = useCurrentFrame();
  const twelve = at('बारह', 4);
  const key = at('Key', 4);
  const add = at('नया', 4);
  const grab = at('उठा', 4);
  const only = at('तीन।', 4);
  // 12 fixed shards: node n holds S(4n)…S(4n+3); the new node takes the last shard of each.
  const chips: Chip[] = KEYS.map((s) => {
    const from: [number, number] = [Math.floor(s / 4), s % 4];
    const moves = s % 4 === 3;
    const moveAt = grab + Math.floor(s / 4) * 8;
    return {id: s, label: `S${s}`, from, to: moves ? [3, Math.floor(s / 4)] : undefined, moveAt, appear: twelve + s * 2, color: moves && frame >= moveAt ? GREEN : BLUE, hi: moves ? bump(frame, add + 10, 24) : 0};
  });
  return (
    <Segment n={4}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Pop at={segFrom(4)}>
          <Mono color={GREEN}>THE BETTER WAY</Mono>
        </Pop>
        <Big size={84} style={{marginTop: 10}}>
          <Stagger text="12 fixed shards" at={at('shards', 4)} color={(w) => (w === 'fixed' ? GREEN : undefined)} />
        </Big>
        <div style={{position: 'relative', height: 4 * ROW_H, marginTop: 40}}>
          <Rows show={[segFrom(4) + 6, segFrom(4) + 10, segFrom(4) + 14, add]} dashedNew />
          <Chips chips={chips} />
        </div>
        <Slot height={190} style={{marginTop: 34}}>
          <Step from={key} until={add} tag="KEY → SHARD" text="Never changes" color={BLUE} />
          <Step from={add} until={only} tag="NEW NODE" text="Takes one whole shard from each" color={GREEN} />
          <div style={{position: 'absolute', left: 0, top: 0}}>
            <Badge at={only} color={GREEN} size={64}>
              Only 3 of 12 moved ✓
            </Badge>
          </div>
        </Slot>
      </div>
    </Segment>
  );
};

// ---------- 5. Takeaway ----------
const Bar: React.FC<{at: number; label: string; n: number; color: string}> = ({at: a, label, n, color}) => {
  const frame = useCurrentFrame();
  const w = prog(frame, a + 4, 24);
  return (
    <Pop at={a}>
      <Big size={54}>{label}</Big>
      <div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 10}}>
        <div style={{width: 640, height: 60, borderRadius: 14, backgroundColor: CARD, overflow: 'hidden'}}>
          <div style={{width: 640 * (n / 12) * w, height: '100%', backgroundColor: color, borderRadius: 14}} />
        </div>
        <Big size={54} color={color} font={MONO}>
          {n}/12
        </Big>
      </div>
    </Pop>
  );
};
const Takeaway: React.FC = () => (
  <Segment n={5}>
    <div style={{position: 'absolute', left: 80, top: 290, width: 880, display: 'flex', flexDirection: 'column', gap: 36}}>
      <RuleHead at={segFrom(5)} text="TAKEAWAY" />
      <Mono size={34} color={DIM}>
        KEYS MOVED WHEN 3 → 4 NODES
      </Mono>
      <Bar at={at('hash', 5)} label="hash mod N" n={9} color={RED} />
      <Bar at={at('Shards', 5)} label="fixed shards" n={3} color={GREEN} />
      <RuleCard at={at('बचो', 5)} label="hash mod N?" pick="Avoid it" color={RED} pickSize={70} from="right" />
      <RuleCard at={at('बदलें', 5)} label="Nodes change?" pick="Move whole shards" color={GREEN} pickSize={70} />
    </div>
  </Segment>
);

export const ReelCh7Hi: React.FC = () => (
  <R.Shell series="DDIA · CHAPTER 7" glow={[RED, AMBER, RED, GREEN, GREEN, AMBER]}>
    <Hook />
    <ModN />
    <AddNode />
    <Fixed />
    <Takeaway />
    <R.Cta />
  </R.Shell>
);
