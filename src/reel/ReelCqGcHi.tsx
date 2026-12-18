import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {HEAD, MONO} from '../common';
import {CHANNEL, LogoMark} from '../brand';
import data from '../reel-cq-gc-hi.json';
import {Big, Mono, Pop, Stagger, clamp, createReel, prog, springAt, wiggle} from './kit';

/** Curiosity reel · AWS Data · Garbage collection in Spark (Hinglish audio, English visuals).
 *  Own "Spark notebook" theme: cream graph paper, ink cards with hard offset shadows. */
const R = createReel(data);
const {segFrom, Segment} = R;
export const REELCQ_GC_FRAMES = R.FRAMES;

// ---------- Theme: Spark notebook ----------
const BG = '#FBF6EE';
const GRID = '#EADFCF';
const INK = '#1E2A3A';
const OR = '#E25A1C'; // Spark orange: driver, highlights
const TE = '#0E7C7B'; // teal: executors, done
const VI = '#6D4AFF'; // violet: shuffle / network
const CR = '#C2253D'; // crimson: warnings / skew
const MUT = '#7A6F63';
const W = '#FFFFFF';
const CREAM = '#FBF6EE';
const T_OR = '#FCE3D6';
const T_TE = '#D9EFEE';
const T_CR = '#F7DCE1';
const PAPER2 = '#F3EADC';
const TRACK = '#E7DDCF';
const GREY = '#B9AE9F';
const SH = `6px 6px 0 ${INK}`;
const GRID_BG: React.CSSProperties = {backgroundColor: BG, backgroundImage: `linear-gradient(${GRID} 1px, transparent 1px), linear-gradient(90deg, ${GRID} 1px, transparent 1px)`, backgroundSize: '40px 40px'};
const card = (border = INK, extra?: React.CSSProperties): React.CSSProperties => ({backgroundColor: W, border: `2px solid ${border}`, borderRadius: 14, boxShadow: SH, boxSizing: 'border-box', ...extra});

/** Start frame of the nth (0-based) word in segment `seg` that equals `word` (punctuation ignored). */
const atW = (word: string, seg: number, nth = 0) => {
  const ws = data.words.filter((w) => w.seg === seg && w.t.replace(/[।,:?.!]/g, '') === word);
  if (!ws[nth]) throw new Error(`word "${word}" #${nth} not found in segment ${seg}`);
  return Math.round(ws[nth].s * 30);
};

/** Characters of `text` typed so far (≈ cps chars/sec) from frame `a`. */
const typed = (text: string, frame: number, a: number, cps = 30) => text.slice(0, Math.max(0, Math.floor(((frame - a) / 30) * cps)));

// ---------- Small parts ----------
const Tick: React.FC<{at: number; size?: number; color?: string; mark?: string}> = ({at: a, size = 56, color = TE, mark = '✓'}) => {
  const frame = useCurrentFrame();
  const s = springAt(frame, a, 9);
  return (
    <div style={{width: size, height: size, borderRadius: size / 2, backgroundColor: color, border: `2px solid ${INK}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${s})`, opacity: Math.min(1, s * 2), flexShrink: 0}}>
      <Big size={size * 0.58} color={W}>
        {mark}
      </Big>
    </div>
  );
};

const Pill: React.FC<{at: number; color: string; ink?: string; size?: number; children: React.ReactNode}> = ({at: a, color, ink = W, size = 52, children}) => {
  const frame = useCurrentFrame();
  return (
    <Pop at={a}>
      <div style={{display: 'inline-block', backgroundColor: color, border: `2px solid ${INK}`, borderRadius: 14, padding: '10px 28px', boxShadow: SH, transform: `rotate(${wiggle(frame, a + 4, 3)}deg)`}}>
        <Big size={size} color={ink}>
          {children}
        </Big>
      </div>
    </Pop>
  );
};

/** White notebook panel with a paper header strip. */
const Panel: React.FC<{title: React.ReactNode; right?: React.ReactNode; border?: string; style?: React.CSSProperties; children: React.ReactNode}> = ({title, right, border = INK, style, children}) => (
  <div style={{...card(border), borderWidth: 3, overflow: 'hidden', position: 'relative', ...style}}>
    <div style={{height: 56, backgroundColor: PAPER2, borderBottom: `2px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 16px'}}>
      <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 26, color: INK, whiteSpace: 'nowrap'}}>{title}</div>
      {right}
    </div>
    {children}
  </div>
);

/** Dark code card with an orange offset shadow. */
const CodeCard: React.FC<{title: string; border?: string; style?: React.CSSProperties; children: React.ReactNode}> = ({title, border = INK, style, children}) => (
  <div style={{backgroundColor: INK, border: `3px solid ${border}`, borderRadius: 14, boxShadow: `6px 6px 0 ${OR}`, overflow: 'hidden', boxSizing: 'border-box', ...style}}>
    <div style={{height: 52, backgroundColor: '#2B3A4F', display: 'flex', alignItems: 'center', gap: 10, padding: '0 16px'}}>
      {[OR, '#3FC1BF', CREAM].map((c) => (
        <div key={c} style={{width: 14, height: 14, borderRadius: 7, backgroundColor: c}} />
      ))}
      <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 26, color: CREAM, marginLeft: 8}}>{title}</div>
    </div>
    {children}
  </div>
);

const Caret: React.FC<{color?: string}> = ({color = CREAM}) => {
  const frame = useCurrentFrame();
  return <span style={{display: 'inline-block', width: 14, height: '0.9em', marginLeft: 2, verticalAlign: '-0.1em', backgroundColor: color, opacity: Math.floor(frame / 12) % 2 ? 0 : 1}} />;
};

const Spinner: React.FC<{color?: string; size?: number}> = ({color = TE, size = 30}) => {
  const frame = useCurrentFrame();
  return <div style={{width: size, height: size, borderRadius: size / 2, border: `${Math.max(6, Math.round(size / 5))}px solid ${TRACK}`, borderTopColor: color, borderRightColor: color, boxSizing: 'border-box', transform: `rotate(${frame * 9}deg)`, flexShrink: 0}} />;
};

/** A bright band sweeping left → right over its (position: relative) parent. */
const Sweep: React.FC<{at: number; dur?: number; color?: string}> = ({at: a, dur = 30, color = 'rgba(226,90,28,0.45)'}) => {
  const frame = useCurrentFrame();
  const p = (frame - a) / dur;
  if (p <= 0 || p >= 1) return null;
  return <div style={{position: 'absolute', top: 0, bottom: 0, left: `${-35 + 135 * p}%`, width: '35%', background: `linear-gradient(90deg, transparent, ${color}, transparent)`, pointerEvents: 'none'}} />;
};

/** Dots travelling along a line, on a loop, while from ≤ frame ≤ until. */
const Packets: React.FC<{x1: number; y1: number; x2: number; y2: number; from: number; until?: number; color?: string; n?: number; size?: number; square?: boolean}> = ({x1, y1, x2, y2, from, until = 1e9, color = OR, n = 3, size = 22, square}) => {
  const frame = useCurrentFrame();
  // spacing of 28 frames between dots: a 0.5 s sample step never lands on a look-alike frame
  const period = 28 * n;
  if (frame < from || frame > until) return null;
  return (
    <>
      {Array.from({length: n}).map((_, i) => {
        const p = ((frame - from) / period + i / n) % 1;
        return <div key={i} style={{position: 'absolute', left: x1 + (x2 - x1) * p - size / 2, top: y1 + (y2 - y1) * p - size / 2, width: size, height: size, borderRadius: square ? 4 : size / 2, backgroundColor: color, border: `2px solid ${INK}`, boxSizing: 'border-box', opacity: Math.min(1, p * 6, (1 - p) * 6)}} />;
      })}
    </>
  );
};

// ---------- Background ----------
const Page: React.FC = () => (
  <AbsoluteFill style={GRID_BG}>
    <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: 10, backgroundColor: OR}} />
    <div style={{position: 'absolute', left: 56, top: 172, width: 372, height: 64, borderRadius: 32, backgroundColor: INK}} />
  </AbsoluteFill>
);

// ---------- Cover / opening card ----------
const HATCH = `repeating-linear-gradient(45deg, ${CR} 0 10px, #D9485E 10px 20px)`;
const CoverBar: React.FC = () => (
  <div style={{...card(), width: 880, padding: '24px 26px'}}>
    <div style={{display: 'flex', justifyContent: 'space-between'}}>
      <Mono size={28} color={INK} style={{letterSpacing: 0}}>
        task 14 · 4 min
      </Mono>
      <Mono size={28} color={CR} style={{letterSpacing: 0}}>
        GC 2.5 min
      </Mono>
    </div>
    <div style={{display: 'flex', marginTop: 14, height: 64, border: `3px solid ${INK}`, borderRadius: 10, overflow: 'hidden'}}>
      <div style={{width: '37.5%', backgroundColor: TE}} />
      <div style={{width: '62.5%', background: HATCH, borderLeft: `3px solid ${INK}`}} />
    </div>
  </div>
);

const CoverBody: React.FC<{inReel?: boolean}> = ({inReel}) => (
  <AbsoluteFill style={{fontFamily: HEAD, ...(inReel ? {} : GRID_BG)}}>
    {inReel ? null : (
      <>
        <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: 10, backgroundColor: OR}} />
        <div style={{position: 'absolute', left: 56, top: 172, width: 372, height: 64, borderRadius: 32, backgroundColor: INK}} />
        <div style={{position: 'absolute', left: 80, top: 190, fontFamily: MONO, fontSize: 30, fontWeight: 600, color: CREAM, letterSpacing: 2}}>AWS DATA · SPARK</div>
      </>
    )}
    <div style={{position: 'absolute', left: 80, top: 320, width: 920}}>
      <div style={{display: 'inline-block', backgroundColor: OR, border: `2px solid ${INK}`, boxShadow: `4px 4px 0 ${INK}`, borderRadius: 10, padding: '8px 22px', fontFamily: MONO, fontWeight: 600, fontSize: 34, color: W, letterSpacing: 2}}>APACHE SPARK ON AWS GLUE</div>
      <div style={{fontWeight: 700, fontSize: 98, lineHeight: 1.08, letterSpacing: -2, color: INK, marginTop: 30}}>
        <div>4 min task.</div>
        <div>2.5 min cleaning.</div>
        <div style={{color: CR}}>Why?</div>
      </div>
      <div style={{fontWeight: 500, fontSize: 52, color: MUT, marginTop: 18}}>Garbage collection, explained</div>
      <div style={{marginTop: 56}}>
        <CoverBar />
      </div>
    </div>
    <div style={{position: 'absolute', left: 80, top: 1450, display: 'flex', alignItems: 'center', gap: 20}}>
      <LogoMark size={76} bg />
      <div style={{fontWeight: 700, fontSize: 40, color: INK}}>{CHANNEL}</div>
    </div>
  </AbsoluteFill>
);

/** 1080×1920 cover still in the Spark notebook theme. */
export const ReelCqGcCover: React.FC = () => <CoverBody />;

/** Opening card: the cover, held ~1.8 s, then zooming away into the reel. */
const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const hold = 54;
  if (frame > hold + 12) return null;
  const o = interpolate(frame, [hold, hold + 12], [1, 0], clamp);
  const s = interpolate(frame, [0, hold, hold + 12], [1, 1.03, 1.12], clamp);
  return (
    <AbsoluteFill style={{opacity: o}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 250, bottom: 0, ...GRID_BG, backgroundPosition: '0 -250px'}} />
      <AbsoluteFill style={{transform: `scale(${s})`, transformOrigin: '50% 55%'}}>
        <CoverBody inReel />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/** Standard scene container (before the 120px shift). */
const Box: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => <div style={{position: 'absolute', left: 80, top: 285, width: 880, height: 1100, ...style}}>{children}</div>;

/** Slow, non-aliasing pulse 0..1 (period ≈ 27 frames). */
const pulse = (frame: number, a: number) => (frame < a ? 0 : 0.5 - 0.5 * Math.cos((frame - a) / 4.3));
const Title: React.FC<{at: number; children: React.ReactNode}> = ({at, children}) => (
  <Pop at={at}>
    <Big size={64} color={INK}>
      {children}
    </Big>
  </Pop>
);
/** One caption line that pops in on a word. */
const Line: React.FC<{at: number; size?: number; color?: string; children: React.ReactNode}> = ({at, size = 44, color = INK, children}) => (
  <Pop at={at}>
    <Big size={size} color={color} style={{marginTop: 10}}>
      {children}
    </Big>
  </Pop>
);

// ---------- 1. Hook: 4 min task, 2.5 min GC ----------
const fmtRun = (s: number) => `${Math.floor(s / 60)} min ${String(s % 60).padStart(2, '0')} s`;
const TROWS = [
  {id: 'task 13', d: '3.8 min', gc: '2.3 min'},
  {id: 'task 14', d: '', gc: ''},
  {id: 'task 15', d: '4.1 min', gc: '2.6 min'},
];
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const glue = atW('Glue', 1);
  const slow = atW('धीमा', 1);
  const spark = atW('Spark', 1);
  const task = atW('task', 1);
  const dur = atW('Duration', 1);
  const col = atW('column', 1);
  const g = atW('G', 1);
  const dhai = atW('ढाई', 1);
  const matlab = atW('मतलब', 1);
  const char2 = atW('चार', 1, 1);
  const nahi = atW('नहीं', 1);
  const saf = atW('सफ़ाई', 1);
  const run = 41 * 60 + 12 + Math.floor(frame / 3);
  const dv = 4 * prog(frame, dur, 20);
  const gv = 2.5 * prog(frame, dhai, 20);
  const gcW = 62.5 * prog(frame, char2, 40);
  const cols = [210, 260, 360];
  return (
    <Segment n={1}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <Pop at={glue}>
            <Panel title="Glue job · nightly_orders" style={{height: 150}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 16, height: 90, padding: '0 22px'}}>
                <Spinner color={OR} size={40} />
                <Big size={36} color={INK}>
                  Running
                </Big>
                <Mono size={32} color={INK} style={{letterSpacing: 0}}>
                  {fmtRun(run)}
                </Mono>
                <div style={{marginLeft: 'auto'}}>
                  <Pop at={slow}>
                    <div style={{backgroundColor: CR, border: `2px solid ${INK}`, borderRadius: 8, padding: '2px 14px'}}>
                      <Mono size={28} color={W} style={{letterSpacing: 0}}>
                        slow
                      </Mono>
                    </div>
                  </Pop>
                </div>
              </div>
            </Panel>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 184, width: 880}}>
          <Pop at={spark}>
            <Panel title="Spark UI · Stage 2 · Tasks" style={{height: 400}}>
              <div style={{display: 'flex', height: 62, alignItems: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 28, color: MUT, borderBottom: `2px solid ${TRACK}`}}>
                {['Task', 'Duration', 'GC Time'].map((h, i) => (
                  <div key={h} style={{width: cols[i], paddingLeft: 22, height: '100%', display: 'flex', alignItems: 'center', backgroundColor: i === 2 && frame >= col ? T_CR : undefined, color: i === 2 && frame >= g ? CR : MUT, opacity: i === 2 ? prog(frame, col, 8) : 1}}>
                    {h}
                  </div>
                ))}
              </div>
              {TROWS.map((r, i) => {
                const main = i === 1;
                const hl = main && frame >= task;
                return (
                  <div key={r.id} style={{display: 'flex', alignItems: 'center', height: 92, fontFamily: MONO, fontWeight: 600, fontSize: main ? 34 : 28, color: main ? INK : GREY, borderBottom: `2px solid ${TRACK}`, backgroundColor: hl ? T_OR : undefined, outline: hl ? `3px solid ${OR}` : undefined, outlineOffset: -3}}>
                    <div style={{width: cols[0], paddingLeft: 22}}>{r.id}</div>
                    <div style={{width: cols[1], paddingLeft: 22}}>{main ? (frame >= dur ? `${dv.toFixed(1)} min` : '') : r.d}</div>
                    <div style={{width: cols[2], paddingLeft: 22, display: 'flex', alignItems: 'center', gap: 14, opacity: prog(frame, col, 8)}}>
                      {main ? (
                        frame >= dhai ? (
                          <>
                            <span style={{color: CR}}>{gv.toFixed(1)} min</span>
                            <div style={{width: 140, height: 24, borderRadius: 6, backgroundColor: TRACK, overflow: 'hidden'}}>
                              <div style={{width: `${(gv / 4) * 100}%`, height: '100%', backgroundColor: CR}} />
                            </div>
                          </>
                        ) : frame >= g ? (
                          <Spinner color={CR} size={34} />
                        ) : null
                      ) : (
                        r.gc
                      )}
                    </div>
                  </div>
                );
              })}
            </Panel>
          </Pop>
        </div>
        {/* where the 4 minutes went */}
        <div style={{position: 'absolute', left: 0, top: 620, width: 880, opacity: prog(frame, matlab, 10)}}>
          <Mono size={30} color={INK} style={{letterSpacing: 0}}>
            task 14 · where did 4 min go?
          </Mono>
          <div style={{position: 'relative', display: 'flex', marginTop: 14, height: 86, border: `3px solid ${INK}`, borderRadius: 12, overflow: 'hidden', backgroundColor: TE, boxShadow: SH}}>
            <div style={{position: 'absolute', left: 18, top: 22}}>
              <Big size={34} color={W}>
                compute 1.5
              </Big>
            </div>
            <div style={{position: 'absolute', right: 0, top: 0, bottom: 0, width: `${gcW}%`, background: HATCH, borderLeft: gcW > 0 ? `3px solid ${INK}` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              {gcW > 40 ? (
                <Big size={38} color={W}>
                  GC 2.5 min
                </Big>
              ) : null}
            </div>
          </div>
        </div>
        <div style={{position: 'absolute', left: 0, top: 820, width: 880}}>
          <Line at={char2} size={58}>
            <span style={{color: CR}}>2.5</span> of 4 min =
          </Line>
          <Line at={nahi} size={58}>
            not computing,
          </Line>
          <Line at={saf} size={58} color={CR}>
            just cleaning 🧹
          </Line>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 2. What GC is ----------
const SLOTS = 60;
const MADE = 46;
const slotX = (i: number) => 20 + (i % 12) * 70;
const slotY = (i: number) => 18 + Math.floor(i / 12) * 62;
const DEAD = Array.from({length: MADE}, (_, i) => i).filter((i) => (i * 37) % MADE < 30);
const WhatGc: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(2);
  const exe = atW('executor', 2);
  const jvm = atW('J', 2);
  const mem = atW('memory', 2);
  const row = atW('row', 2);
  const proc = atW('process', 2);
  const bekar = atW('बेकार', 2);
  const gar = atW('Garbage', 2);
  const coll = atW('collector', 2);
  const find = atW('ढूँढना', 2);
  const khali = atW('ख़ाली', 2);
  const jagah = atW('जगह', 2);
  const sx = interpolate(frame, [coll, khali + 10], [-60, 900], clamp);
  const tc = (i: number) => row + i * 3;
  const deathAt = (i: number) => proc + DEAD.indexOf(i) * 1.6;
  const rmAt = (i: number) => coll + ((slotX(i) + 60) / 960) * (khali + 10 - coll);
  const freed = DEAD;
  const newAt = (i: number) => khali + 16 + freed.indexOf(i) * 2.4;
  let used = 0;
  const cells = Array.from({length: SLOTS}).map((_, i) => {
    const made = i < MADE && frame >= tc(i);
    const dead = DEAD.includes(i);
    const removed = dead && frame >= rmAt(i) + 8;
    const fresh = dead && frame >= newAt(i);
    let color: string | null = null;
    let s = 1;
    if (fresh) {
      color = VI;
      s = springAt(frame, newAt(i), 12);
    } else if (made && !removed) {
      color = dead && frame >= deathAt(i) ? GREY : TE;
      s = dead && frame >= rmAt(i) ? 1 - prog(frame, rmAt(i), 8) : springAt(frame, tc(i), 12);
    }
    if (color) used++;
    return {color, s};
  });
  const nRows = frame < row ? 0 : Math.floor(interpolate(frame, [row, proc], [0, 48210], clamp));
  return (
    <Segment n={2}>
      <Box>
        <Title at={a}>
          What is <span style={{color: OR}}>GC</span>?
        </Title>
        <div style={{position: 'absolute', left: 0, top: 96, width: 880}}>
          <Pop at={exe}>
            <Panel
              title={frame >= row ? `Executor 1 · rows read: ${nRows.toLocaleString('en-US')}` : 'Executor 1'}
              right={
                <Pop at={jvm}>
                  <div style={{backgroundColor: INK, borderRadius: 8, padding: '0 12px'}}>
                    <Mono size={28} color={CREAM} style={{letterSpacing: 1}}>
                      JVM
                    </Mono>
                  </div>
                </Pop>
              }
              style={{height: 470}}
            >
              <div style={{position: 'relative', height: 340, overflow: 'hidden'}}>
                <Sweep at={mem} dur={40} color="rgba(14,124,123,0.3)" />
                {cells.map((c, i) => (
                  <div key={i} style={{position: 'absolute', left: slotX(i), top: slotY(i), width: 60, height: 52, borderRadius: 8, border: `2px dashed ${GREY}`, boxSizing: 'border-box', opacity: prog(frame, jvm + i * 1.2, 6), backgroundColor: `rgba(14,124,123,${0.5 * (1 - prog(frame, jvm + i * 1.2 + 6, 14))})`}}>
                    {c.color ? <div style={{position: 'absolute', inset: -2, borderRadius: 8, backgroundColor: c.color, border: `2px solid ${INK}`, transform: `scale(${c.s})`}} /> : null}
                  </div>
                ))}
                {frame >= coll && frame <= khali + 14 ? (
                  <div style={{position: 'absolute', left: sx, top: 0, bottom: 0, width: 46, background: `linear-gradient(90deg, transparent, rgba(226,90,28,0.55))`, borderRight: `6px solid ${OR}`}} />
                ) : null}
              </div>
              <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '0 22px', height: 70, borderTop: `2px solid ${TRACK}`}}>
                <Mono size={28} color={INK} style={{letterSpacing: 0, width: 190}}>
                  memory
                </Mono>
                <div style={{flex: 1, height: 30, borderRadius: 8, backgroundColor: TRACK, border: `2px solid ${INK}`, overflow: 'hidden'}}>
                  <div style={{width: `${(used / SLOTS) * 100}%`, height: '100%', backgroundColor: used / SLOTS > 0.7 ? CR : TE}} />
                </div>
                <Mono size={28} color={INK} style={{letterSpacing: 0, width: 90, textAlign: 'right'}}>
                  {Math.round((used / SLOTS) * 100)}%
                </Mono>
              </div>
            </Panel>
          </Pop>
        </div>
        {/* three steps */}
        <div style={{position: 'absolute', left: 0, top: 600, width: 880, display: 'flex', gap: 20}}>
          {[
            {at: row, c: TE, t1: 'read a row', t2: '→ objects'},
            {at: bekar, c: GREY, t1: 'row done', t2: '→ garbage'},
            {at: khali, c: OR, t1: 'GC frees', t2: 'the memory'},
          ].map((s, k) => (
            <Pop key={k} at={s.at}>
              <div style={{...card(), width: 280, height: 170, padding: '16px 18px'}}>
                <div style={{display: 'flex', gap: 8}}>
                  {[0, 1, 2].map((j) => (
                    <div key={j} style={{width: 34, height: 30, borderRadius: 6, backgroundColor: k === 2 && j > 0 ? 'transparent' : s.c, border: k === 2 && j > 0 ? `2px dashed ${GREY}` : `2px solid ${INK}`, boxSizing: 'border-box'}} />
                  ))}
                </div>
                <Big size={34} color={INK} style={{marginTop: 14}}>
                  {s.t1}
                </Big>
                <Big size={32} color={k === 1 ? MUT : k === 2 ? OR : TE}>
                  {s.t2}
                </Big>
              </div>
            </Pop>
          ))}
        </div>
        <div style={{position: 'absolute', left: 0, top: 820, width: 880}}>
          <Line at={gar} size={50} color={OR}>
            Garbage collector:
          </Line>
          <Line at={find} size={50}>
            find dead objects,
          </Line>
          <Line at={khali} size={50}>
            free the memory
          </Line>
          <Line at={jagah} size={50} color={VI}>
            → room for new data
          </Line>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 3. Young vs old, stop the world ----------
const CYC = 34;
const YoungOld: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(3);
  const two = atW('दो', 3);
  const nae = atW('नए', 3);
  const young = atW('young', 3);
  const fast = atW('तेज़', 3);
  const lekin = atW('लेकिन', 3);
  const alive = atW('ज़िंदा', 3);
  const old = atW('old', 3);
  const bhar = atW('भर', 3);
  const full = atW('full', 3);
  const tasks = atW('tasks', 3);
  const stop = atW('stop', 3);
  const fe = Math.min(frame, full);
  const frozen = frame >= full;
  const cyc = fe >= nae ? (fe - nae) % CYC : -1;
  const yN = cyc < 0 ? 0 : Math.floor((cyc / CYC) * 18) + 1;
  const minor = cyc >= 0 && cyc < 5 && fe - nae >= CYC;
  const nMinor = fe >= nae ? Math.floor((fe - nae) / CYC) : 0;
  const sweepX = interpolate(frame, [full + 12, stop + 10], [-40, 520], clamp);
  const oldN = Math.round(interpolate(fe, [alive, bhar + 14], [3, 27], clamp));
  const oldKeep = 6;
  const survive = fe >= lekin && cyc >= 0 && cyc < 12 && !frozen;
  const sp = cyc / 12;
  const pauseS = frozen ? ((frame - full) / 30).toFixed(1) : '';
  return (
    <Segment n={3}>
      <Box>
        <Title at={a}>
          <span style={{color: TE}}>Young</span> vs <span style={{color: VI}}>Old</span>
        </Title>
        <div style={{position: 'absolute', left: 0, top: 96, width: 880}}>
          <Pop at={a + 6}>
            <Panel title="Executor memory" right={<Mono size={28} color={TE}>{nMinor > 0 ? `minor GCs: ${nMinor}` : ''}</Mono>} border={oldN >= 25 && !frozen ? CR : INK} style={{height: 330}}>
              <div style={{position: 'relative', height: 270}}>
                {/* young */}
                <div style={{position: 'absolute', left: 18, top: 50, width: 330, height: 190, borderRadius: 10, border: `3px solid ${TE}`, backgroundColor: minor ? T_TE : W, opacity: prog(frame, two, 8), boxSizing: 'border-box'}}>
                  {Array.from({length: 18}).map((_, i) => (
                    <div key={i} style={{position: 'absolute', left: 12 + (i % 6) * 51, top: 14 + Math.floor(i / 6) * 56, width: 42, height: 44, borderRadius: 6, backgroundColor: i < yN && !minor ? TE : 'transparent', border: i < yN && !minor ? `2px solid ${INK}` : `2px dashed ${TRACK}`, boxSizing: 'border-box'}} />
                  ))}
                  {minor ? (
                    <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center'}}>
                      <Big size={34} color={TE}>
                        minor GC ✓
                      </Big>
                    </div>
                  ) : null}
                </div>
                <div style={{position: 'absolute', left: 22, top: 4}}>
                  <Pop at={young}>
                    <Big size={34} color={TE}>
                      Young · new
                    </Big>
                  </Pop>
                </div>
                {/* old */}
                <div style={{position: 'absolute', left: 368, top: 50, width: 494, height: 190, borderRadius: 10, border: `3px solid ${VI}`, backgroundColor: oldN >= 25 ? T_CR : W, opacity: prog(frame, two + 6, 8), overflow: 'hidden', boxSizing: 'border-box'}}>
                  {Array.from({length: 27}).map((_, i) => {
                    const x = 12 + (i % 9) * 52;
                    const on = i < oldN && !(frozen && i >= oldKeep && x < sweepX);
                    return <div key={i} style={{position: 'absolute', left: x, top: 14 + Math.floor(i / 9) * 56, width: 42, height: 44, borderRadius: 6, backgroundColor: on ? VI : 'transparent', border: on ? `2px solid ${INK}` : `2px dashed ${TRACK}`, boxSizing: 'border-box'}} />;
                  })}
                  {frozen && frame < stop + 14 ? <div style={{position: 'absolute', left: sweepX, top: 0, bottom: 0, width: 40, background: 'linear-gradient(90deg, transparent, rgba(194,37,61,0.5))', borderRight: `6px solid ${CR}`}} /> : null}
                </div>
                <div style={{position: 'absolute', left: 372, top: 4}}>
                  <Pop at={old}>
                    <Big size={34} color={VI}>
                      Old · long-lived
                    </Big>
                  </Pop>
                </div>
                {survive ? <div style={{position: 'absolute', left: 300 + 160 * sp, top: 110 - 40 * Math.sin(Math.PI * sp), width: 40, height: 40, borderRadius: 6, backgroundColor: VI, border: `2px solid ${INK}`, zIndex: 3}} /> : null}
              </div>
            </Panel>
          </Pop>
        </div>
        {/* task lanes */}
        <div style={{position: 'absolute', left: 0, top: 460, width: 880}}>
          <Pop at={a + 12}>
            <Panel
              title="Executor 1 · 4 tasks"
              border={frozen ? CR : INK}
              right={
                frozen ? (
                  <Mono size={28} color={CR} style={{letterSpacing: 0}}>
                    ⏸ paused {pauseS} s
                  </Mono>
                ) : (
                  <Mono size={28} color={TE} style={{letterSpacing: 0}}>
                    running
                  </Mono>
                )
              }
              style={{height: 380, boxShadow: frozen ? `6px 6px 0 ${CR}` : SH}}
            >
              <div style={{padding: '14px 22px'}}>
                {[0.0016, 0.0013, 0.0018, 0.0011].map((v, i) => {
                  const w = Math.min(0.85, Math.max(0.02, (fe - a - 10) * v));
                  return (
                    <div key={i} style={{display: 'flex', alignItems: 'center', gap: 16, height: 74}}>
                      <Mono size={28} color={INK} style={{letterSpacing: 0, width: 110}}>
                        Task {i + 1}
                      </Mono>
                      <div style={{position: 'relative', width: 560, height: 44, borderRadius: 8, backgroundColor: TRACK, border: `2px solid ${INK}`, overflow: 'hidden', boxSizing: 'border-box'}}>
                        <div style={{width: `${w * 100}%`, height: '100%', backgroundColor: frozen ? GREY : TE}} />
                      </div>
                      {frozen ? (
                        frame >= tasks + i * 4 ? (
                          <Pop at={tasks + i * 4}>
                            <div style={{width: 48, height: 48, borderRadius: 8, backgroundColor: CR, border: `2px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6}}>
                              <div style={{width: 8, height: 24, backgroundColor: W}} />
                              <div style={{width: 8, height: 24, backgroundColor: W}} />
                            </div>
                          </Pop>
                        ) : null
                      ) : (
                        <Spinner color={TE} size={36} />
                      )}
                    </div>
                  );
                })}
              </div>
            </Panel>
          </Pop>
        </div>
        {frame >= stop ? (
          <div style={{position: 'absolute', left: 130, top: 590, zIndex: 6, transform: `rotate(-8deg) scale(${springAt(frame, stop)})`, border: `5px solid ${CR}`, borderRadius: 14, padding: '6px 26px', backgroundColor: W, boxShadow: SH}}>
            <Big size={66} color={CR}>
              STOP THE WORLD
            </Big>
          </div>
        ) : null}
        <div style={{position: 'absolute', left: 0, top: 870, width: 880}}>
          <Line at={fast} size={42}>
            <span style={{color: TE}}>Young:</span> quick minor GCs
          </Line>
          <Line at={old} size={42}>
            <span style={{color: VI}}>Old:</span> survivors pile up
          </Line>
          <Line at={full} size={42}>
            <span style={{color: CR}}>Old full → FULL GC:</span> all pause
          </Line>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 4. Why it gets bad ----------
const CauseCard: React.FC<{at: number; n: number; title: string; x: number; y: number; children: React.ReactNode}> = ({at, n, title, x, y, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 430}}>
    <Pop at={at}>
      <div style={{...card(), borderWidth: 3, height: 450, position: 'relative', overflow: 'hidden'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '18px 20px 0'}}>
          <div style={{width: 50, height: 50, borderRadius: 25, backgroundColor: OR, border: `2px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
            <Big size={30} color={W}>
              {n}
            </Big>
          </div>
          <Big size={36} color={INK}>
            {title}
          </Big>
        </div>
        <div style={{position: 'absolute', left: 24, top: 110, width: 380, height: 320}}>{children}</div>
      </div>
    </Pop>
  </div>
);
const DOTS = Array.from({length: 112}, (_, i) => i);
const Causes: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(4);
  const j1 = atW('जब', 4, 0);
  const j2 = atW('जब', 4, 1);
  const j3 = atW('जब', 4, 2);
  const j4 = atW('जब', 4, 3);
  const bahut = atW('बहुत', 4);
  const dat = atW('data', 4);
  const skew = atW('skew', 4);
  const part = atW('partition', 4);
  const zar = atW('ज़रूरत', 4);
  const cache = atW('cache', 4);
  const rdd = atW('RDD', 4);
  const obj = atW('objects', 4);
  const coll = atW('collect', 4);
  const sara = atW('सारा', 4);
  const kheech = atW('खींच', 4);
  const end = segFrom(5);
  const bigW = interpolate(frame, [bahut, part + 25], [40, 370], clamp);
  const cacheW = interpolate(frame, [zar, j3 - 6], [0.18, 0.96], clamp);
  const nDots = Math.floor(interpolate(frame, [rdd, obj + 20], [0, 112], clamp));
  const drvW = interpolate(frame, [sara, kheech + 10], [0.1, 1], clamp);
  return (
    <Segment n={4}>
      <Box>
        <Title at={a}>
          When does GC <span style={{color: CR, display: 'inline-block', transform: `scale(${1 + 0.12 * pulse(frame, a + 14)})`}}>hurt</span>?
        </Title>
        <CauseCard at={j1} n={1} title="Huge partition" x={0} y={96}>
          <Mono size={28} color={MUT} style={{letterSpacing: 0, opacity: prog(frame, dat, 8)}}>
            1 task, 10× the data
          </Mono>
          {[60, 74, -1, 52, 66].map((w, i) => (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 16}}>
              <div style={{width: w < 0 ? bigW : w, height: 30, borderRadius: 6, backgroundColor: w < 0 ? CR : TE, border: `2px solid ${INK}`, boxSizing: 'border-box'}} />
            </div>
          ))}
          <div style={{position: 'absolute', left: 150, top: 230}}>
            <Pill at={skew} color={CR} size={34}>
              skew
            </Pill>
          </div>
        </CauseCard>
        <CauseCard at={j2} n={2} title="Caching too much" x={450} y={96}>
          <Mono size={28} color={MUT} style={{letterSpacing: 0}}>
            executor memory
          </Mono>
          <div style={{position: 'relative', marginTop: 14, width: 370, height: 70, borderRadius: 10, backgroundColor: TRACK, border: `2px solid ${INK}`, boxSizing: 'border-box'}}>
            <div style={{width: `${cacheW * 100}%`, height: '100%', borderRadius: 8, backgroundColor: cacheW > 0.75 ? CR : VI}} />
            <div style={{position: 'absolute', left: 0.75 * 366, top: -14, width: 4, height: 94, backgroundColor: INK}} />
          </div>
          <div style={{marginTop: 34}}>
            <Pop at={cache}>
              <div style={{display: 'inline-block', backgroundColor: INK, borderRadius: 10, padding: '8px 16px', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: CREAM}}>
                df.<span style={{color: '#FF8A57'}}>cache</span>()
              </div>
            </Pop>
          </div>
          <Big size={32} color={CR} style={{marginTop: 22, opacity: prog(frame, cache + 12, 8)}}>
            more than it needs
          </Big>
        </CauseCard>
        <CauseCard at={j3} n={3} title="RDD / Python UDF" x={0} y={576}>
          <div style={{position: 'relative', height: 220}}>
            {DOTS.slice(0, nDots).map((i) => (
              <div key={i} style={{position: 'absolute', left: (i % 14) * 26 + 4 * Math.sin(frame / 3 + i), top: Math.floor(i / 14) * 26 + 4 * Math.cos(frame / 4 + i * 1.7), width: 16, height: 16, borderRadius: 8, backgroundColor: i % 3 ? VI : OR}} />
            ))}
          </div>
          <Big size={34} color={INK} style={{opacity: prog(frame, rdd, 8)}}>
            objects: <span style={{color: CR}}>{((nDots / 112) * 1.2).toFixed(1)} M</span>
          </Big>
        </CauseCard>
        <CauseCard at={j4} n={4} title="collect() to driver" x={450} y={576}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{position: 'absolute', left: 10 + i * 130, top: 0, width: 100, height: 60, borderRadius: 10, backgroundColor: T_TE, border: `2px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <Mono size={26} color={INK} style={{letterSpacing: 0}}>
                E{i + 1}
              </Mono>
            </div>
          ))}
          {[0, 1, 2].map((i) => (
            <Packets key={i} x1={60 + i * 130} y1={64} x2={190} y2={176} from={coll + i * 5} until={end} color={OR} n={2} size={22} square />
          ))}
          <div style={{position: 'absolute', left: 60, top: 180, width: 260, height: 120, borderRadius: 12, backgroundColor: W, border: `3px solid ${drvW > 0.85 ? CR : INK}`, padding: '10px 14px', boxSizing: 'border-box'}}>
            <Big size={32} color={INK}>
              driver
            </Big>
            <div style={{marginTop: 10, height: 28, borderRadius: 6, backgroundColor: TRACK, overflow: 'hidden'}}>
              <div style={{width: `${drvW * 100}%`, height: '100%', backgroundColor: CR}} />
            </div>
          </div>
        </CauseCard>
      </Box>
    </Segment>
  );
};

// ---------- 5. Spot it ----------
const EXROWS = [
  {e: '1', t: '40 min', g: '1.2 min', p: 3},
  {e: '2', t: '38 min', g: '1.5 min', p: 4},
  {e: '3', t: '42 min', g: '12 min', p: 29},
  {e: '4', t: '39 min', g: '1.1 min', p: 3},
];
const LOG1 = 'WARN  heartbeat timeout · executor 3';
const LOG2 = 'ERROR lost executor 3';
const Spot: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(5);
  const spark = atW('Spark', 5);
  const exs = atW('Executors', 5);
  const g = atW('G', 5);
  const task = atW('task', 5);
  const das = atW('दस', 5);
  const mem = atW('memory', 5);
  const logs = atW('logs', 5);
  const hb = atW('heartbeat', 5);
  const lost = atW('executor', 5);
  const pause = atW('pause', 5);
  const ruka = atW('Executor', 5);
  const mara = atW('मरा', 5);
  const cols = [150, 200, 200, 310];
  const dead = frame >= mara;
  const pauseS = Math.round(interpolate(frame, [pause, mara], [0, 130], clamp));
  return (
    <Segment n={5}>
      <Box>
        <Title at={a}>
          How to <span style={{color: OR}}>spot it</span>
        </Title>
        <div style={{position: 'absolute', left: 0, top: 96, width: 880}}>
          <Pop at={spark - 28}>
            <Panel title="Spark UI" style={{height: 516}}>
              <div style={{display: 'flex', gap: 8, padding: '10px 16px 0', borderBottom: `2px solid ${TRACK}`, height: 58, boxSizing: 'border-box'}}>
                {['Jobs', 'Stages', 'Storage', 'Executors'].map((t) => {
                  const on = t === 'Executors' && frame >= exs;
                  return (
                    <div key={t} style={{padding: '4px 14px', borderRadius: '8px 8px 0 0', backgroundColor: on ? OR : 'transparent', fontFamily: MONO, fontWeight: 600, fontSize: 26, color: on ? W : MUT}}>
                      {t}
                    </div>
                  );
                })}
              </div>
              <div style={{display: 'flex', height: 54, alignItems: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 26, color: MUT, borderBottom: `2px solid ${TRACK}`, opacity: prog(frame, exs, 8)}}>
                {['Exec', 'Task time', 'GC time', 'GC % of task'].map((h, i) => (
                  <div key={h} style={{width: cols[i], paddingLeft: 18, color: (i === 2 && frame >= g) || (i === 1 && frame >= task) ? INK : MUT}}>
                    {h}
                  </div>
                ))}
              </div>
              <Sweep at={exs + 14} dur={54} color="rgba(226,90,28,0.3)" />
              {EXROWS.map((r, k) => {
                const bad = r.p > 10 && frame >= g + 10;
                return (
                  <div key={r.e} style={{display: 'flex', alignItems: 'center', height: 74, fontFamily: MONO, fontWeight: 600, fontSize: 30, color: INK, borderBottom: `2px solid ${TRACK}`, backgroundColor: bad ? `rgba(194,37,61,${0.1 + 0.45 * pulse(frame, g + 10)})` : undefined, opacity: prog(frame, spark + k * 6, 8)}}>
                    <div style={{width: cols[0], paddingLeft: 18}}>{r.e}</div>
                    <div style={{width: cols[1], paddingLeft: 18}}>{r.t}</div>
                    <div style={{width: cols[2], paddingLeft: 18, color: r.p > 10 ? CR : INK, opacity: prog(frame, g, 8)}}>{r.g}</div>
                    <div style={{width: cols[3], paddingLeft: 18, position: 'relative', height: '100%', display: 'flex', alignItems: 'center', gap: 10}}>
                      <div style={{position: 'relative', width: 200, height: 26, borderRadius: 6, backgroundColor: TRACK}}>
                        <div style={{width: `${Math.min(100, (r.p / 30) * 100) * prog(frame, g + 6 + k * 3, 60)}%`, height: '100%', borderRadius: 6, backgroundColor: r.p > 10 ? CR : TE}} />
                      </div>
                      <span style={{color: r.p > 10 ? CR : INK, opacity: prog(frame, g + 10, 8)}}>{r.p}%</span>
                    </div>
                  </div>
                );
              })}
              {frame >= das ? <div style={{position: 'absolute', left: 150 + 200 + 200 + 18 + (10 / 30) * 200, top: 56 + 58 + 54 - 8, width: 4, height: 4 * 74 + 16, background: `repeating-linear-gradient(${OR} 0 10px, transparent 10px 16px)`, opacity: prog(frame, das, 8)}} /> : null}
              {frame >= das ? (
                <div style={{position: 'absolute', left: 150 + 200 + 200 + 18 + (10 / 30) * 200 - 40, top: 56 + 58 + 54 + 4 * 74 + 8}}>
                  <Pop at={das}>
                    <Mono size={26} color={OR} style={{letterSpacing: 0}}>
                      10% line
                    </Mono>
                  </Pop>
                </div>
              ) : null}
            </Panel>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 636}}>
          <Pop at={mem}>
            <div style={{border: `2px solid ${CR}`, borderRadius: 10, padding: '4px 16px', backgroundColor: T_CR}}>
              <Mono size={28} color={CR} style={{letterSpacing: 0}}>
                GC &gt; 10% of task time → memory pressure
              </Mono>
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 706, width: 880}}>
          <Pop at={logs - 24}>
            <CodeCard title="driver log" style={{height: 180}}>
              <div style={{padding: '12px 20px', fontFamily: MONO, fontWeight: 600, fontSize: 28, lineHeight: 1.7}}>
                <div style={{color: '#F2B33D', whiteSpace: 'nowrap', minHeight: 46}}>
                  {typed(LOG1, frame, logs, 32)}
                  {frame >= logs && frame < lost ? <Caret /> : null}
                </div>
                <div style={{color: '#FF6B81', whiteSpace: 'nowrap', minHeight: 46}}>
                  {typed(LOG2, frame, lost, 36)}
                  {frame >= lost && frame < lost + 30 ? <Caret /> : null}
                </div>
              </div>
            </CodeCard>
          </Pop>
        </div>
        {/* executor ↔ driver heartbeat */}
        <div style={{position: 'absolute', left: 0, top: 910, width: 880, height: 170}}>
          <Pop at={hb}>
            <div style={{position: 'relative', width: 880, height: 170}}>
              <div style={{position: 'absolute', left: 0, top: 10, width: 340, height: 150, borderRadius: 14, backgroundColor: dead ? PAPER2 : W, border: `3px solid ${frame >= pause ? CR : INK}`, boxShadow: SH, padding: '14px 18px', boxSizing: 'border-box'}}>
                <Big size={34} color={dead ? GREY : INK}>
                  Executor 3
                </Big>
                <Mono size={26} color={CR} style={{letterSpacing: 0, marginTop: 10, whiteSpace: 'nowrap', opacity: prog(frame, pause, 8)}}>
                  ⏸ paused {pauseS} s
                </Mono>
              </div>
              {dead ? (
                <div style={{position: 'absolute', left: 262, top: -24, transform: `rotate(-12deg) scale(${springAt(frame, mara) + 0.35 * pulse(frame, mara + 10)})`}}>
                  <Big size={110} color={CR}>
                    ✗
                  </Big>
                </div>
              ) : null}
              <div style={{position: 'absolute', left: 350, top: 84, width: 240, height: 4, background: `repeating-linear-gradient(90deg, ${GREY} 0 10px, transparent 10px 18px)`}} />
              <Packets x1={350} y1={86} x2={590} y2={86} from={hb} until={pause} color={VI} n={3} size={24} />
              {frame >= pause && !dead ? (
                <div style={{position: 'absolute', left: 380, top: 36}}>
                  <Mono size={26} color={MUT} style={{letterSpacing: 0}}>
                    no heartbeat…
                  </Mono>
                </div>
              ) : null}
              <div style={{position: 'absolute', left: 600, top: 10, width: 280, height: 150, borderRadius: 14, backgroundColor: T_OR, border: `3px solid ${INK}`, boxShadow: SH, padding: '14px 18px', boxSizing: 'border-box'}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                  <Big size={34} color={INK}>
                    Driver
                  </Big>
                  {frame >= ruka && !dead ? <Spinner color={OR} size={34} /> : null}
                </div>
                <Mono size={28} color={dead ? CR : MUT} style={{letterSpacing: 0, marginTop: 10}}>
                  {dead ? 'exec 3 = dead' : frame >= pause ? 'waiting…' : 'exec 3 ok'}
                </Mono>
              </div>
            </div>
          </Pop>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 6. Fixes ----------
const LOOSE = Array.from({length: 26}, (_, i) => ({x: (i * 53) % 130, y: (i * 37) % 104}));
const FixRow: React.FC<{at: number; y: number; title: string; sub: string; children: React.ReactNode}> = ({at, y, title, sub, children}) => (
  <div style={{position: 'absolute', left: 0, top: y, width: 880}}>
    <Pop at={at}>
      <div style={{...card(), height: 192, position: 'relative'}}>
        <div style={{position: 'absolute', left: 20, top: 22}}>
          <Tick at={at + 4} size={52} />
        </div>
        <div style={{position: 'absolute', left: 90, top: 22, width: 400}}>
          <Big size={38} color={INK}>
            {title}
          </Big>
          <Mono size={26} color={MUT} style={{letterSpacing: 0, marginTop: 8}}>
            {sub}
          </Mono>
        </div>
        <div style={{position: 'absolute', left: 500, top: 20, width: 360, height: 152}}>{children}</div>
      </div>
    </Pop>
  </div>
);
const Fixes: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(6);
  const p1 = atW('पहला', 6);
  const badhao = atW('बढ़ाओ', 6);
  const har = atW('हर', 6);
  const p2 = atW('दूसरा', 6);
  const rdd = atW('RDD', 6);
  const df = atW('DataFrame', 6);
  const compact = atW('compact', 6);
  const objs = atW('objects', 6);
  const p3 = atW('तीसरा', 6);
  const unp = atW('unpersist', 6);
  const coll = atW('collect', 6);
  const glue = atW('Glue', 6);
  const two = atW('two', 6);
  const dugni = atW('दुगुनी', 6);
  const sp = prog(frame, badhao, 20);
  const pieceW = (340 - 3 * 20 * sp) / 4;
  const work = interpolate(frame, [badhao + 22, p2], [0, 1], clamp);
  const cacheW = interpolate(frame, [unp, unp + 20], [0.8, 0.3], clamp);
  const strike = prog(frame, coll + 6, 14);
  const memW = interpolate(frame, [two, two + 20], [160, 340], clamp);
  const gcv = 2.5 - 0.7 * prog(frame, badhao + 20, 20) - 0.7 * prog(frame, objs, 20) - 0.4 * prog(frame, unp + 20, 20) - 0.4 * prog(frame, dugni, 20);
  return (
    <Segment n={6}>
      <Box>
        <Title at={a}>
          The <span style={{color: TE}}>fixes</span>
        </Title>
        <FixRow at={p1} y={92} title="More partitions" sub="less data per task">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} style={{position: 'absolute', left: 10 + i * (pieceW + 20 * sp), top: 16, width: pieceW, height: 100, borderRadius: 8, backgroundColor: sp < 0.5 ? CR : TE, border: `2px solid ${INK}`, borderLeftWidth: sp < 0.05 && i > 0 ? 0 : 2, boxSizing: 'border-box', overflow: 'hidden'}}>
              {sp >= 1 ? <div style={{position: 'absolute', left: 0, bottom: 0, width: '100%', height: `${work * 100}%`, backgroundColor: 'rgba(255,255,255,0.45)'}} /> : null}
            </div>
          ))}
          <Mono size={26} color={INK} style={{position: 'absolute', left: 10, top: 124, letterSpacing: 0, opacity: prog(frame, har, 8)}}>
            200 → 800 partitions
          </Mono>
        </FixRow>
        <FixRow at={p2} y={302} title="DataFrame, not RDD" sub="compact binary rows">
          <div style={{position: 'absolute', left: 0, top: 6, width: 150, height: 120, opacity: prog(frame, rdd, 8)}}>
            {LOOSE.map((d, i) => (
              <div key={i} style={{position: 'absolute', left: d.x + 6 * Math.sin(frame / 3.3 + i), top: d.y + 6 * Math.cos(frame / 2.9 + i * 1.3), width: 16, height: 16, borderRadius: 8, backgroundColor: VI}} />
            ))}
          </div>
          <Big size={44} color={INK} style={{position: 'absolute', left: 160, top: 34, opacity: prog(frame, df, 8)}}>
            →
          </Big>
          <div style={{position: 'absolute', left: 220, top: 10, width: 140}}>
            <Pop at={df}>
              <div style={{position: 'relative', height: 110, borderRadius: 8, border: `2px solid ${INK}`, background: `repeating-linear-gradient(${TE} 0 12px, #13A3A1 12px 18px)`, overflow: 'hidden'}}>
                <Sweep at={compact} dur={30} color="rgba(255,255,255,0.7)" />
              </div>
            </Pop>
          </div>
          <Mono size={26} color={MUT} style={{position: 'absolute', left: 0, top: 124, letterSpacing: 0, opacity: prog(frame, rdd, 8)}}>
            objects
          </Mono>
          <Mono size={26} color={TE} style={{position: 'absolute', left: 220, top: 124, letterSpacing: 0, opacity: prog(frame, compact, 8)}}>
            binary
          </Mono>
        </FixRow>
        <FixRow at={p3} y={512} title="Free the memory" sub="unpersist, skip collect">
          <div style={{position: 'absolute', left: 0, top: 10, width: 350, height: 50, borderRadius: 8, backgroundColor: TRACK, border: `2px solid ${INK}`, overflow: 'hidden', boxSizing: 'border-box'}}>
            <div style={{width: `${cacheW * 100}%`, height: '100%', backgroundColor: VI, display: 'flex', alignItems: 'center', paddingLeft: 12}}>
              <Mono size={26} color={W} style={{letterSpacing: 0}}>
                cache
              </Mono>
            </div>
          </div>
          <div style={{position: 'absolute', left: 0, top: 82, opacity: prog(frame, coll, 8)}}>
            <div style={{position: 'relative', display: 'inline-block', backgroundColor: INK, borderRadius: 10, padding: '6px 16px', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: CREAM}}>
              df.<span style={{color: '#FF8A57'}}>collect</span>()
              <div style={{position: 'absolute', left: 8, top: '50%', width: `${strike * 92}%`, height: 5, backgroundColor: CR}} />
            </div>
          </div>
        </FixRow>
        <FixRow at={glue} y={722} title="Bigger Glue worker" sub="G.1X → G.2X">
          <Mono size={28} color={INK} style={{position: 'absolute', left: 0, top: 4, letterSpacing: 0}}>
            {frame >= two + 10 ? '32 GB' : '16 GB'} per executor
          </Mono>
          <div style={{position: 'absolute', left: 0, top: 54, width: memW, height: 60, borderRadius: 10, backgroundColor: frame >= two + 10 ? TE : T_TE, border: `3px solid ${INK}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', paddingLeft: 14}}>
            <Big size={32} color={frame >= two + 10 ? W : INK}>
              {frame >= two + 10 ? 'G.2X' : 'G.1X'}
            </Big>
          </div>
          <Mono size={26} color={TE} style={{position: 'absolute', left: 0, top: 124, letterSpacing: 0, opacity: prog(frame, dugni, 8)}}>
            2× memory
          </Mono>
        </FixRow>
        <div style={{position: 'absolute', left: 0, top: 942, width: 880, opacity: prog(frame, a + 18, 10)}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'baseline'}}>
            <Mono size={30} color={INK} style={{letterSpacing: 0}}>
              GC time per task
            </Mono>
            <Big size={40} color={gcv < 1 ? TE : CR}>
              {gcv.toFixed(1)} min
            </Big>
          </div>
          <div style={{marginTop: 10, height: 56, borderRadius: 10, backgroundColor: TRACK, border: `3px solid ${INK}`, overflow: 'hidden', boxSizing: 'border-box'}}>
            <div style={{width: `${(gcv / 2.5) * 100}%`, height: '100%', background: gcv < 1 ? TE : HATCH}} />
          </div>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 7. CTA ----------
const Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(7);
  const dhima = atW('धीमा', 7);
  const comp = atW('compute', 7);
  const kabhi = atW('कभी-कभी', 7);
  const saf = atW('सफ़ाई', 7);
  const aap = atW('आपके', 7);
  const comment = atW('Comment', 7);
  const batao = atW('बताइए', 7);
  const follow = atW('Follow', 7);
  const breathe = frame >= follow + 12 ? 1 + 0.04 * Math.sin((frame - follow) / 5) : 1;
  const compW = interpolate(frame, [comp, kabhi], [0, 0.4], clamp);
  const gcW = interpolate(frame, [saf - 10, aap], [0, 0.6], clamp);
  return (
    <Segment n={7}>
      <Box>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center'}}>
          <Pop at={a + 2}>
            <div style={{...card(), borderWidth: 3, padding: '22px 30px', width: 880}}>
              <Big size={50} color={INK}>
                <Stagger text="A slow job isn't always computing." at={dhima} gap={6} />
              </Big>
              <Big size={50} color={CR} style={{marginTop: 6}}>
                <Stagger text="Sometimes it's cleaning." at={kabhi} gap={6} />
              </Big>
              <div style={{display: 'flex', marginTop: 18, height: 44, borderRadius: 10, border: `3px solid ${INK}`, overflow: 'hidden', backgroundColor: TRACK}}>
                <div style={{width: `${compW * 100}%`, backgroundColor: TE}} />
                <div style={{width: `${gcW * 100}%`, background: HATCH}} />
              </div>
            </div>
          </Pop>
          <Pop at={aap - 4} style={{marginTop: 44}}>
            <div style={{...card(OR), borderWidth: 4, padding: '30px 34px', position: 'relative', overflow: 'hidden'}}>
              <Sweep at={batao} dur={34} />
              <Big size={66} color={INK} style={{position: 'relative'}}>
                <Stagger text="What's your GC time?" at={aap} gap={8} color={(w) => (w === 'GC' ? CR : undefined)} />
              </Big>
              <div style={{position: 'relative', marginTop: 18, opacity: prog(frame, comment - 4, 10), transform: `translateY(${(1 - prog(frame, comment - 4, 12)) * 20}px)`}}>
                <Big size={48} color={OR}>
                  Tell me in the comments <span style={{display: 'inline-block', transform: `translateY(${frame >= comment ? 16 * Math.abs(Math.sin((frame - comment) / 7)) : 0}px)`}}>👇</span>
                </Big>
              </div>
            </div>
          </Pop>
          <Pop at={aap + 14} style={{marginTop: 40}}>
            <LogoMark size={160} bg grow={prog(frame, aap + 16, 90)} />
          </Pop>
          <Pop at={comment - 10} style={{marginTop: 24}}>
            <Big size={64} color={INK}>
              {CHANNEL}
            </Big>
            <Big size={46} color={MUT} style={{marginTop: 10}}>
              AWS Data · Spark
            </Big>
          </Pop>
          <Pop at={follow} style={{marginTop: 36}}>
            <div style={{backgroundColor: OR, border: `3px solid ${INK}`, borderRadius: 14, padding: '18px 56px', transform: `scale(${breathe})`, boxShadow: SH}}>
              <Big size={64} color={W}>
                Follow for more →
              </Big>
            </div>
          </Pop>
        </div>
      </Box>
    </Segment>
  );
};

export const ReelCqGcHi: React.FC = () => (
  <R.Shell series="AWS DATA · SPARK" glow={[]} noHook>
    <Page />
    <AbsoluteFill style={{transform: 'translateY(120px)'}}>
      <Hook />
      <WhatGc />
      <YoungOld />
      <Causes />
      <Spot />
      <Fixes />
      <Cta />
    </AbsoluteFill>
    <Intro />
  </R.Shell>
);
