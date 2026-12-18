import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {MONO} from '../common';
import data from '../reel-ch11-hi.json';
import {AMBER, BLUE, Badge, Big, CARD, Count, DIM, Frame, GREEN, INK, LINE, Mono, PALE, Pop, RED, RuleCard, Stagger, bump, createReel, prog, springAt, wiggle} from './kit';

/** Reel · DDIA Ch11 · The shuffle: hash(key) mod R so equal keys meet (Hinglish audio, English visuals). */
const R = createReel(data);
const {at, segFrom, Segment} = R;
export const REEL11_FRAMES = R.FRAMES;

const CITY: Record<string, string> = {Pune: AMBER, Delhi: BLUE, Kochi: GREEN, Agra: RED};

/** A record pill: city (+ optional amount). */
const Chip: React.FC<{city: string; amt?: number; dim?: number; glow?: number; size?: number}> = ({city, amt, dim = 0, glow = 0, size = 32}) => (
  <div style={{display: 'inline-block', backgroundColor: CITY[city], color: INK, borderRadius: 12, padding: '4px 14px', fontFamily: MONO, fontWeight: 600, fontSize: size, opacity: 1 - dim * 0.75, boxShadow: `0 0 ${30 * glow}px ${CITY[city]}`, whiteSpace: 'nowrap'}}>
    {city}
    {amt !== undefined ? <span style={{opacity: 0.75}}> ₹{amt}</span> : null}
  </div>
);

// ---------- 1. Hook ----------
const MACHINES = [
  ['Pune', 'Delhi', 'Kochi'],
  ['Delhi', 'Pune', 'Agra'],
  ['Kochi', 'Agra', 'Pune'],
  ['Pune', 'Delhi', 'Agra'],
  ['Agra', 'Kochi', 'Pune'],
  ['Delhi', 'Pune', 'Kochi'],
];
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const pune = at('Pune');
  const pulse = frame >= pune ? 0.6 + 0.4 * Math.sin((frame - pune) / 5) : 0;
  return (
    <Segment n={1}>
      <div style={{position: 'absolute', left: 80, top: 280, width: 880}}>
        <Big size={68}>
          <Stagger text="Crores of UPI payments" at={at('करोड़ों')} color={(w) => (w === 'UPI' ? AMBER : undefined)} />
        </Big>
        <Pop at={at('machines')} style={{marginTop: 10}}>
          <Mono size={38}>spread over 100 machines</Mono>
        </Pop>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 30, marginTop: 34}}>
          {MACHINES.map((recs, i) => (
            <Pop key={i} at={at('machines') + i * 3}>
              <div style={{width: 273, height: 250, boxSizing: 'border-box', borderRadius: 22, border: `5px solid ${LINE}`, backgroundColor: CARD, padding: '14px 16px', transform: `translateY(${Math.sin(frame / 14 + i) * 4}px)`}}>
                <Mono size={30}>🖥 m{i + 1}</Mono>
                <div style={{display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10}}>
                  {recs.map((c, k) => (
                    <Chip key={k} city={c} size={34} dim={frame >= pune && c !== 'Pune' ? prog(frame, pune, 8) : 0} glow={c === 'Pune' ? pulse : 0} />
                  ))}
                </div>
              </div>
            </Pop>
          ))}
        </div>
        <div style={{position: 'relative', height: 130, marginTop: 40}}>
          <div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - prog(frame, at('कैसे') - 8, 6)}}>
            <Pop at={at('city')}>
              <Big size={76}>
                Total per <span style={{color: AMBER}}>city?</span>
              </Big>
            </Pop>
          </div>
          <div style={{position: 'absolute', left: 0, top: 0}}>
            <Badge at={at('कैसे') - 2} color={AMBER} size={72}>
              How do Punes meet?
            </Badge>
          </div>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 2. Split by hash ----------
const RECS = ['Pune', 'Delhi', 'Kochi', 'Pune', 'Agra', 'Delhi'];
const BUCKET: Record<string, number> = {Delhi: 0, Agra: 2, Pune: 1, Kochi: 1};
const Split: React.FC = () => {
  const frame = useCurrentFrame();
  const hash = at('hash', 2);
  const mod = at('mod', 2);
  const go = at('बाँटता', 2);
  const counts = [0, 0, 0];
  return (
    <Segment n={2}>
      <div style={{position: 'absolute', left: 80, top: 280, width: 880}}>
        <Big size={96} color={AMBER}>
          <Stagger text="The shuffle" at={at('shuffle', 2)} />
        </Big>
        <Pop at={at('formula', 2) - 6} style={{marginTop: 26}}>
          <div style={{backgroundColor: CARD, borderRadius: 24, padding: '22px 28px', border: `4px solid ${LINE}`, fontFamily: MONO, fontWeight: 600, fontSize: 46, color: PALE}}>
            reducer = <span style={{color: AMBER, display: 'inline-block', transform: `scale(${1 + 0.2 * bump(frame, hash, 16)})`}}>hash(key)</span> <span style={{color: GREEN, display: 'inline-block', transform: `scale(${1 + 0.25 * bump(frame, mod, 16)})`}}>mod R</span>
          </div>
        </Pop>
        <div style={{position: 'relative', height: 620, marginTop: 40}}>
          <Pop at={at('mapper', 2)} style={{position: 'absolute', left: 0, top: 0}}>
            <div style={{width: 880, height: 150, boxSizing: 'border-box', borderRadius: 22, border: `5px solid ${PALE}`, backgroundColor: CARD, padding: '10px 18px'}}>
              <Mono size={32} color={PALE}>
                🖥 one mapper's output
              </Mono>
            </div>
          </Pop>
          {[0, 1, 2].map((r) => (
            <Pop key={r} at={go - 6 + r * 3} style={{position: 'absolute', left: r * 305, top: 280}}>
              <div style={{width: 270, height: 320, boxSizing: 'border-box', borderRadius: 22, border: `5px dashed ${DIM}`, padding: '14px 16px'}}>
                <Mono size={32} color={PALE}>
                  reducer {r}
                </Mono>
              </div>
            </Pop>
          ))}
          {RECS.map((c, i) => {
            const b = BUCKET[c];
            const slot = counts[b]++;
            const s = springAt(frame, go + 8 + i * 7, 13);
            const x0 = 18 + i * 142;
            const y0 = 70;
            const x1 = b * 305 + 22;
            const y1 = 350 + slot * 64;
            return (
              <div key={i} style={{position: 'absolute', left: interpolate(s, [0, 1], [x0, x1]), top: interpolate(s, [0, 1], [y0, y1]), opacity: prog(frame, at('mapper', 2), 8)}}>
                <Chip city={c} size={36} />
              </div>
            );
          })}
        </div>
      </div>
    </Segment>
  );
};

// ---------- 3. Worked example ----------
const MAPPERS = [
  ['Pune', 'Delhi'],
  ['Delhi', 'Pune'],
  ['Pune', 'Delhi'],
];
const Example: React.FC = () => {
  const frame = useCurrentFrame();
  const h = at('Hash', 3);
  const one = at('one', 3);
  const puneGo = at('mapper', 3);
  const delhiGo = at('Delhi', 3);
  const same = at('Same', 3);
  const fly = (start: number, i: number) => springAt(frame, start + i * 5, 14);
  return (
    <Segment n={3}>
      <div style={{position: 'absolute', left: 80, top: 280, width: 880}}>
        <Big size={76}>
          R = <span style={{color: GREEN}}>3</span> reducers
        </Big>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 18, fontFamily: MONO, fontWeight: 600, fontSize: 42, color: PALE, height: 70}}>
          <Pop at={h}>
            <span>
              hash(<span style={{color: AMBER}}>"Pune"</span>) mod 3
            </span>
          </Pop>
          <Pop at={one}>
            <span style={{display: 'inline-block', backgroundColor: AMBER, color: INK, borderRadius: 12, padding: '2px 18px'}}>= 1</span>
          </Pop>
        </div>
        <div style={{position: 'relative', height: 650, marginTop: 30}}>
          {[0, 1, 2].map((m) => (
            <Pop key={`m${m}`} at={segFrom(3) + m * 3} style={{position: 'absolute', left: m * 305, top: 0}}>
              <div style={{width: 270, height: 160, boxSizing: 'border-box', borderRadius: 22, border: `5px solid ${LINE}`, backgroundColor: CARD, padding: '12px 16px'}}>
                <Mono size={30} color={PALE}>
                  mapper {m + 1}
                </Mono>
              </div>
            </Pop>
          ))}
          {[0, 1, 2].map((r) => {
            const hit = (r === 1 && frame >= puneGo) || (r === 0 && frame >= delhiGo);
            const col = r === 1 && frame >= puneGo ? AMBER : r === 0 && frame >= delhiGo ? BLUE : DIM;
            return (
              <Pop key={`r${r}`} at={at('reducers', 3) + r * 3} style={{position: 'absolute', left: r * 305, top: 340}}>
                <div style={{width: 270, height: 290, boxSizing: 'border-box', borderRadius: 22, border: `5px solid ${col}`, backgroundColor: hit ? CARD : 'transparent', padding: '12px 16px', boxShadow: `0 0 ${36 * (r === 1 ? bump(frame, puneGo + 24, 24) : r === 0 ? bump(frame, delhiGo + 24, 24) : 0)}px ${col}`}}>
                  <Mono size={30} color={col === DIM ? PALE : col}>
                    reducer {r}
                  </Mono>
                </div>
              </Pop>
            );
          })}
          {MAPPERS.map((recs, m) =>
            recs.map((c, k) => {
              const isPune = c === 'Pune';
              const s = fly(isPune ? puneGo : delhiGo, m);
              const x0 = m * 305 + 16 + k * 124;
              const y0 = 76;
              const x1 = (isPune ? 305 : 0) + 24;
              const y1 = 400 + m * 72;
              return (
                <div key={`${m}${k}`} style={{position: 'absolute', left: interpolate(s, [0, 1], [x0, x1]), top: interpolate(s, [0, 1], [y0, y1]), opacity: prog(frame, segFrom(3) + 6 + m * 3, 8)}}>
                  <Chip city={c} size={36} />
                </div>
              );
            }),
          )}
        </div>
        <div style={{marginTop: 20}}>
          <Badge at={same} color={GREEN} size={54}>
            Same key → same reducer
          </Badge>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 4. Merge sort in the reducer ----------
const FILES: [string, number][][] = [
  [
    ['Kochi', 300],
    ['Pune', 500],
  ],
  [
    ['Pune', 200],
    ['Pune', 650],
  ],
  [
    ['Kochi', 600],
    ['Pune', 800],
  ],
];
const MERGED: [string, number][] = [
  ['Kochi', 300],
  ['Kochi', 600],
  ['Pune', 500],
  ['Pune', 200],
  ['Pune', 650],
  ['Pune', 800],
];
const Merge: React.FC = () => {
  const frame = useCurrentFrame();
  const fetch = at('लाता', 4);
  const ms = at('merge-sort', 4);
  const all = at('सारे', 4);
  const loop = at('Total', 4) - 12;
  return (
    <Segment n={4}>
      <div style={{position: 'absolute', left: 80, top: 280, width: 880}}>
        <Big size={76}>
          Reducer 1: <span style={{color: AMBER}}>merge-sort</span>
        </Big>
        <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 30}}>
          {FILES.map((f, i) => (
            <Pop key={i} at={fetch - 10 + i * 5} from="up">
              <div style={{width: 270, boxSizing: 'border-box', borderRadius: 20, border: `4px solid ${LINE}`, backgroundColor: CARD, padding: '12px 14px', opacity: frame >= ms + 20 ? 0.5 : 1}}>
                <Mono size={30}>from m{i + 1}</Mono>
                {f.map(([c, a], k) => (
                  <div key={k} style={{marginTop: 10}}>
                    <Chip city={c} amt={a} size={32} />
                  </div>
                ))}
              </div>
            </Pop>
          ))}
        </div>
        <div style={{textAlign: 'center', fontSize: 70, color: AMBER, height: 90, opacity: prog(frame, ms - 4, 8), transform: `translateY(${Math.sin(frame / 6) * 6}px)`}}>⇩</div>
        <Frame label="sorted by key" color={AMBER} height={250} glow={bump(frame, all, 24)}>
          <div style={{display: 'flex', flexWrap: 'wrap', gap: 14}}>
            {MERGED.map(([c, a], i) => {
              const s = springAt(frame, ms + 4 + i * 5, 12);
              const isPune = c === 'Pune';
              return (
                <div key={i} style={{opacity: Math.min(1, s * 1.5), transform: `translateY(${(1 - s) * -60}px) scale(${1 + (isPune ? 0.08 * bump(frame, all + (i - 2) * 4, 12) : 0)})`}}>
                  <Chip city={c} amt={a} size={38} />
                </div>
              );
            })}
          </div>
        </Frame>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 24, marginTop: 40}}>
          <Pop at={loop}>
            <div style={{backgroundColor: GREEN, color: INK, borderRadius: 20, padding: '10px 26px', fontFamily: MONO, fontWeight: 600, fontSize: 52}}>
              Kochi = ₹<Count to={900} at={loop} len={24} />
            </div>
          </Pop>
          <Pop at={loop + 6}>
            <div style={{backgroundColor: AMBER, color: INK, borderRadius: 20, padding: '10px 26px', fontFamily: MONO, fontWeight: 600, fontSize: 52, transform: `rotate(${wiggle(frame, loop + 34, 3)}deg)`}}>
              Pune = ₹<Count to={2150} at={loop + 6} len={28} />
            </div>
          </Pop>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 5. Takeaway: post office ----------
const LETTERS = ['411001', '110001', '411001', '110001', '411001'];
const Takeaway: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(5);
  const fill = [0, 0];
  return (
    <Segment n={5}>
      <div style={{position: 'absolute', left: 80, top: 280, width: 880}}>
        <Big size={76}>
          Like a <span style={{color: RED}}>post office</span> 📮
        </Big>
        <div style={{position: 'relative', height: 560, marginTop: 30}}>
          {[0, 1].map((b) => (
            <Pop key={b} at={a + 4 + b * 4} style={{position: 'absolute', left: b * 470, top: 170}}>
              <div style={{width: 410, height: 360, boxSizing: 'border-box', borderRadius: '30px 30px 90px 90px', border: `6px solid ${b === 0 ? AMBER : BLUE}`, backgroundColor: CARD, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 26}}>
                                <Mono size={42} color={b === 0 ? AMBER : BLUE}>
                  PIN {b === 0 ? '411001' : '110001'}
                </Mono>
              </div>
            </Pop>
          ))}
          {LETTERS.map((pin, i) => {
            const b = pin === '411001' ? 0 : 1;
            const slot = fill[b]++;
            const s = springAt(frame, at('चिट्ठियाँ', 5) - 6 + i * 6, 14);
            const x0 = 10 + i * 172;
            const x1 = b * 470 + (slot === 1 ? 210 : slot === 2 ? 120 : 30);
            const y1 = 190 + (slot === 2 ? 110 : 0);
            return (
              <div key={i} style={{position: 'absolute', left: interpolate(s, [0, 1], [x0, x1]), top: interpolate(s, [0, 1], [0, y1]), transform: `rotate(${(1 - s) * (i % 2 ? 12 : -12)}deg)`, opacity: Math.min(1, s * 3), zIndex: 3}}>
                <div style={{width: 168, height: 100, boxSizing: 'border-box', borderRadius: 10, backgroundColor: PALE, border: `4px solid ${b === 0 ? AMBER : BLUE}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: INK, lineHeight: 1.1}}><span>✉</span><span>{pin}</span></div>
              </div>
            );
          })}
        </div>
        <div style={{marginTop: 40}}>
          <RuleCard at={at('GROUP', 5)} label="Every GROUP BY & JOIN" pick="runs on the shuffle" color={GREEN} pickSize={66} />
        </div>
      </div>
    </Segment>
  );
};

export const ReelCh11Hi: React.FC = () => (
  <R.Shell series="DDIA · CHAPTER 11" glow={[AMBER, GREEN, AMBER, BLUE, GREEN, AMBER]}>
    <Hook />
    <Split />
    <Example />
    <Merge />
    <Takeaway />
    <R.Cta />
  </R.Shell>
);
