import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {HEAD, MONO} from '../common';
import {CHANNEL, LogoMark} from '../brand';
import data from '../reel-cq-oom-hi.json';
import {Big, Mono, Pop, clamp, createReel, prog, springAt, wiggle} from './kit';

/** Curiosity reel (Hinglish audio, English visuals). Own "Spark notebook" theme: cream graph paper, ink cards with hard offset shadows. */
const R = createReel(data);
const {segFrom, Segment} = R;
export const REELCQ_OOM_FRAMES = R.FRAMES;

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
/** Graph paper, orange top rule, and the series pill (drawn here in cream so it stays readable). */
const Page: React.FC = () => (
  <AbsoluteFill style={GRID_BG}>
    <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: 10, backgroundColor: OR}} />
    <SeriesPill />
  </AbsoluteFill>
);
const SeriesPill: React.FC = () => (
  <>
    <div style={{position: 'absolute', left: 56, top: 172, width: 48 + SERIES.length * 20.5, height: 64, borderRadius: 32, backgroundColor: INK}} />
    <div style={{position: 'absolute', left: 80, top: 190, fontFamily: MONO, fontSize: 30, fontWeight: 600, color: CREAM, letterSpacing: 2, whiteSpace: 'nowrap'}}>{SERIES}</div>
  </>
);

/** 0→1 settle bump right after frame a. */
const bounce = (frame: number, a: number, len = 12) => (frame >= a ? 1 - prog(frame, a, len) : 0);

/** Shown dimmed (a placeholder) from `show`, comes fully alive at `at`. A soft light sheen moves across it while dimmed. */
const Ghost: React.FC<{show: number; at: number; style?: React.CSSProperties; children: React.ReactNode}> = ({show, at, style, children}) => {
  const frame = useCurrentFrame();
  const st = Math.min(show, at);
  if (frame < st) return null;
  const s = springAt(frame, st, 12);
  const on = prog(frame, at, 10);
  const band = ((frame - st) % 54) / 54;
  return (
    <div style={{position: 'relative', ...style, transform: `translateY(${(1 - s) * 30}px) scale(${1 + 0.04 * bounce(frame, at)})`}}>
      <div style={{opacity: Math.min(1, s * 1.5) * (0.3 + 0.7 * on), filter: on < 1 ? `grayscale(${1 - on})` : undefined}}>{children}</div>
      {on < 1 ? (
        <div style={{position: 'absolute', inset: 0, overflow: 'hidden', borderRadius: 14, pointerEvents: 'none', opacity: (1 - on) * Math.min(1, s * 1.5)}}>
          <div style={{position: 'absolute', top: 0, bottom: 0, left: `${-40 + 140 * band}%`, width: '40%', background: 'linear-gradient(90deg, rgba(14,124,123,0), rgba(14,124,123,0.07) 50%, rgba(14,124,123,0))'}} />
        </div>
      ) : null}
    </div>
  );
};

/** Memory bar: fill 0..1+, red near full, small live jitter so it never sits still. */
const MemBar: React.FC<{v: number; label?: string; w?: number | string; h?: number; color?: string; jit?: number}> = ({v, label, w = '100%', h = 34, color = TE, jit = 0.015}) => {
  const frame = useCurrentFrame();
  const vv = Math.max(0, v + jit * Math.sin(frame / 5));
  const full = vv >= 0.9;
  return (
    <div style={{width: w}}>
      {label ? (
        <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: full ? CR : INK}}>
          <span>{label}</span>
          <span>{Math.min(100, Math.round(vv * 100))}%</span>
        </div>
      ) : null}
      <div style={{height: h, borderRadius: 8, border: `2px solid ${INK}`, backgroundColor: TRACK, overflow: 'hidden', marginTop: label ? 4 : 0}}>
        <div style={{width: `${Math.min(100, vv * 100)}%`, height: '100%', backgroundColor: full ? CR : color, backgroundImage: full ? 'repeating-linear-gradient(45deg, rgba(255,255,255,0.25) 0 8px, transparent 8px 16px)' : undefined}} />
      </div>
    </div>
  );
};

/** Standard scene container (before the 120px shift). */
const Box: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => <div style={{position: 'absolute', left: 80, top: 285, width: 880, height: 1100, ...style}}>{children}</div>;

/** Slow, non-aliasing pulse 0..1 (period ≈ 27 frames). */
const pulse = (frame: number, a: number) => (frame < a ? 0 : 0.5 - 0.5 * Math.cos((frame - a) / 4.3));

// ---------- Cover / opening card ----------
const CoverBody: React.FC<{inReel?: boolean}> = ({inReel}) => (
  <AbsoluteFill style={{fontFamily: HEAD, ...(inReel ? {} : GRID_BG)}}>
    {inReel ? null : (
      <>
        <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: 10, backgroundColor: OR}} />
        <SeriesPill />
      </>
    )}
    <div style={{position: 'absolute', left: 80, top: 320, width: 920}}>
      <div style={{display: 'inline-block', backgroundColor: OR, border: `2px solid ${INK}`, boxShadow: `4px 4px 0 ${INK}`, borderRadius: 10, padding: '8px 22px', fontFamily: MONO, fontWeight: 600, fontSize: 34, color: W, letterSpacing: 2}}>{COVER.kicker}</div>
      <div style={{fontWeight: 700, fontSize: 96, lineHeight: 1.08, letterSpacing: -2, color: INK, marginTop: 30}}>
        <div>{COVER.l1}</div>
        <div style={{color: CR}}>{COVER.l2}</div>
      </div>
      <div style={{fontWeight: 500, fontSize: 52, color: TE, marginTop: 18}}>{COVER.sub}</div>
      <div style={{marginTop: 56}}>
        <div style={{...card(), width: 880, height: 420, position: 'relative', overflow: 'hidden'}}>
          <CoverVisual />
        </div>
      </div>
    </div>
    <div style={{position: 'absolute', left: 80, top: 1500, display: 'flex', alignItems: 'center', gap: 20}}>
      <LogoMark size={76} bg />
      <div style={{fontWeight: 700, fontSize: 40, color: INK}}>{CHANNEL}</div>
    </div>
  </AbsoluteFill>
);

/** 1080×1920 cover still in the Spark notebook theme. */
export const ReelCqOomCover: React.FC = () => <CoverBody />;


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

const SERIES = 'AWS DATA · SPARK';
const COVER = {kicker: 'APACHE SPARK ON AWS GLUE', l1: 'Java heap space.', l2: 'But whose heap?', sub: 'Spark out-of-memory, decoded'};
const ERR = 'java.lang.OutOfMemoryError: Java heap space';

/** Node card: driver (orange, the planner) or executor (teal, a worker), with its own memory bar. */
const NodeCard: React.FC<{kind: 'driver' | 'exec'; name: string; v: number; dead?: boolean; w?: number | string; h?: number; sub?: string; children?: React.ReactNode}> = ({kind, name, v, dead, w = '100%', h = 200, sub, children}) => {
  const c = kind === 'driver' ? OR : TE;
  return (
    <div style={{...card(dead ? CR : INK), borderWidth: 3, width: w, height: h, padding: '14px 18px', backgroundColor: dead ? T_CR : W, position: 'relative', overflow: 'hidden'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
        <div style={{width: 46, height: 46, borderRadius: 10, backgroundColor: dead ? CR : c, border: `2px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, flexShrink: 0}}>{dead ? '✕' : kind === 'driver' ? '📋' : '⚙'}</div>
        <div>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: INK, whiteSpace: 'nowrap'}}>{name}</div>
          {sub ? <div style={{fontFamily: HEAD, fontWeight: 600, fontSize: 24, color: MUT, whiteSpace: 'nowrap'}}>{sub}</div> : null}
        </div>
      </div>
      <div style={{marginTop: 14}}>
        <MemBar v={v} label="memory" color={c} />
      </div>
      {children}
    </div>
  );
};

/** Little stacked "rows" table. */
const Rows: React.FC<{w: number; h: number; color?: string}> = ({w, h, color = TE}) => (
  <div style={{width: w, height: h, border: `2px solid ${INK}`, borderRadius: 8, backgroundColor: W, backgroundImage: `repeating-linear-gradient(180deg, ${color} 0 6px, transparent 6px 14px)`, boxSizing: 'border-box', flexShrink: 0}} />
);

const CoverVisual: React.FC = () => (
  <>
    <div style={{position: 'absolute', left: 26, top: 24, width: 828}}>
      <CodeCard title="driver.log">
        <div style={{padding: '14px 18px', fontFamily: MONO, fontSize: 26, color: '#FF8FA0'}}>{ERR}</div>
      </CodeCard>
    </div>
    <div style={{position: 'absolute', left: 26, top: 200, width: 380}}>
      <NodeCard kind="driver" name="driver?" v={0.96} h={190} />
    </div>
    <div style={{position: 'absolute', left: 474, top: 200, width: 380}}>
      <NodeCard kind="exec" name="executor?" v={0.97} h={190} />
    </div>
  </>
);

// ---------- 1. Hook ----------
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const kal = atW('कल', 1);
  const aaj = atW('आज', 1);
  const java = atW('Java', 1);
  const oom = atW('Out', 1);
  const kiski = atW('किसकी', 1);
  const driver = atW('Driver', 1);
  const exec = atW('executor', 1);
  return (
    <Segment n={1}>
      <Box>
        <Pop at={10}>
          <Panel title="Glue · job run history" right={<Spinner size={30} color={OR} />} style={{height: 300}}>
            <div style={{padding: '14px 18px', display: 'flex', flexDirection: 'column', gap: 14}}>
              {[
                {d: 'yesterday', s: 'Succeeded', ok: true, at: kal, t: '14 min'},
                {d: 'today', s: 'Failed', ok: false, at: aaj, t: '9 min'},
              ].map((r) => (
                <div key={r.d} style={{height: 90, borderRadius: 12, border: `2px solid ${INK}`, backgroundColor: r.ok ? T_TE : T_CR, display: 'flex', alignItems: 'center', gap: 18, padding: '0 18px', opacity: 0.3 + 0.7 * prog(frame, r.at, 8), transform: `translateX(${(1 - springAt(frame, r.at, 12)) * -40}px)`}}>
                  <Tick at={r.at} color={r.ok ? TE : CR} mark={r.ok ? '✓' : '✕'} size={52} />
                  <Big size={40} color={INK}>
                    {r.d}
                  </Big>
                  <Big size={36} color={r.ok ? TE : CR}>
                    {r.s}
                  </Big>
                  <div style={{marginLeft: 'auto', fontFamily: MONO, fontSize: 26, color: MUT}}>{r.t}</div>
                </div>
              ))}
            </div>
          </Panel>
        </Pop>
        <div style={{position: 'absolute', left: 0, top: 330, width: 880}}>
          <Ghost show={aaj} at={java}>
            <CodeCard title="error log" border={frame >= java ? CR : INK} style={{height: 250}}>
              <div style={{padding: '16px 20px', fontFamily: MONO, fontSize: 32, lineHeight: 1.45, color: '#FF8FA0'}}>
                {typed(ERR, frame, java - 6, 40)}
                <Caret />
              </div>
              <div style={{padding: '0 20px', opacity: prog(frame, oom, 8)}}>
                <span style={{display: 'inline-block', backgroundColor: CR, color: W, fontFamily: MONO, fontWeight: 700, fontSize: 28, padding: '4px 14px', borderRadius: 8, transform: `scale(${1 + 0.06 * pulse(frame, oom)})`}}>OUT OF MEMORY</span>
              </div>
            </CodeCard>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 620, width: 880}}>
          <Ghost show={oom} at={kiski}>
            <div style={{...card(), height: 430, padding: '18px 22px'}}>
              <Big size={48} color={INK}>
                Whose memory ran out?
              </Big>
              <div style={{display: 'flex', gap: 24, marginTop: 24}}>
                {[
                  {t: 'Driver?', at: driver, c: OR, icon: '📋'},
                  {t: 'Executor?', at: exec, c: TE, icon: '⚙'},
                ].map((x) => (
                  <div key={x.t} style={{flex: 1, height: 260, borderRadius: 14, border: `3px solid ${INK}`, backgroundColor: frame >= x.at ? x.c : PAPER2, boxShadow: SH, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, transform: `rotate(${frame >= x.at ? wiggle(frame, x.at, 3) : 0}deg) scale(${1 + 0.06 * bounce(frame, x.at)})`}}>
                    <div style={{fontSize: 70}}>{x.icon}</div>
                    <Big size={54} color={frame >= x.at ? W : MUT}>
                      {x.t}
                    </Big>
                  </div>
                ))}
              </div>
            </div>
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 2. Two kinds of memory ----------
const TwoKinds: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(2);
  const driver = atW('driver', 2);
  const execs = atW('executors', 2);
  const alag = atW('अलग', 2);
  const log = atW('Error', 2);
  const dGira = atW('Driver', 2);
  const gaya = atW('गया', 2);
  const eGira = atW('Executor', 2);
  const retry = atW('retry', 2);
  const baar = atW('बार-बार', 2);
  const fail = atW('fail', 2);
  const dDead = frame >= dGira && frame < eGira - 10;
  const eDead = frame >= eGira;
  const retries = frame < retry ? 0 : Math.min(3, 1 + Math.floor((frame - retry) / 22));
  return (
    <Segment n={2}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <Ghost show={a + 4} at={driver}>
            <NodeCard kind="driver" name="driver" sub="the planner · splits work into tasks" v={dDead ? 1.05 : 0.42} dead={dDead} h={190} />
          </Ghost>
        </div>
        <Packets x1={440} y1={200} x2={440} y2={260} from={execs} color={OR} n={2} />
        <div style={{position: 'absolute', left: 0, top: 260, width: 880, display: 'flex', gap: 20}}>
          {[0, 1, 2].map((k) => (
            <Ghost key={k} show={a + 10 + k * 4} at={execs + k * 5} style={{flex: 1}}>
              <NodeCard kind="exec" name={`executor ${k + 1}`} v={k === 1 && eDead ? 1.05 : 0.5 + k * 0.08} dead={k === 1 && eDead && frame < fail} h={200} />
            </Ghost>
          ))}
        </div>
        {frame >= alag ? (
          <div style={{position: 'absolute', left: 560, top: 475}}>
            <Pop at={alag}>
              <div style={{backgroundColor: PAPER2, border: `2px solid ${INK}`, borderRadius: 10, padding: '4px 14px', fontFamily: HEAD, fontWeight: 700, fontSize: 26, color: INK}}>each has its own memory</div>
            </Pop>
          </div>
        ) : null}
        <div style={{position: 'absolute', left: 0, top: 560, width: 880}}>
          <Ghost show={a + 30} at={log}>
            <CodeCard title="read the error log: who fell?" style={{height: 500}}>
              <div style={{padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 18}}>
                <div style={{borderRadius: 12, border: `2px solid ${frame >= dGira ? OR : '#3B4C63'}`, padding: '12px 16px', opacity: 0.35 + 0.65 * prog(frame, dGira, 8)}}>
                  <div style={{fontFamily: MONO, fontSize: 28, color: '#FFB48A'}}>driver died</div>
                  <Big size={38} color={CREAM} style={{marginTop: 4}}>
                    → the whole job fails{frame >= gaya ? ' ✕' : ''}
                  </Big>
                </div>
                <div style={{borderRadius: 12, border: `2px solid ${frame >= eGira ? '#3FC1BF' : '#3B4C63'}`, padding: '12px 16px', opacity: 0.35 + 0.65 * prog(frame, eGira, 8)}}>
                  <div style={{fontFamily: MONO, fontSize: 28, color: '#7FE0DE'}}>executor died</div>
                  <div style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 8, flexWrap: 'wrap'}}>
                    <Big size={34} color={CREAM}>
                      → tasks retry
                    </Big>
                    {Array.from({length: retries}, (_, i) => (
                      <span key={i} style={{display: 'inline-block', fontSize: 34, color: '#FFB48A', transform: `rotate(${frame * 6}deg)`}}>↻</span>
                    ))}
                    {frame >= baar ? (
                      <Big size={34} color={CREAM}>
                        → again…
                      </Big>
                    ) : null}
                    {frame >= fail ? (
                      <span style={{backgroundColor: CR, color: W, fontFamily: HEAD, fontWeight: 800, fontSize: 32, padding: '2px 12px', borderRadius: 8}}>job fails</span>
                    ) : null}
                  </div>
                </div>
              </div>
            </CodeCard>
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 3. Inside an executor ----------
const Inside: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(3);
  const exe = atW('Execution', 3);
  const join = atW('join', 3);
  const storage = atW('Storage', 3);
  const cache = atW('cache', 3);
  const bahar = atW('बाहर', 3);
  const py = atW('Python', 3);
  const teen = atW('तीन', 3);
  const e1 = atW('Java', 3);
  const e1b = atW('भरा', 3);
  const e2 = atW('G', 3);
  const e2b = atW('सफ़ाई', 3);
  const e3 = atW('container', 3);
  const e3b = atW('ख़त्म', 3);
  const heapRed = frame >= e1 && frame < e2 + 40;
  const gc = frame >= e2 && frame < e3;
  const ohRed = frame >= e3;
  const fillE = heapRed ? 0.97 : 0.55 + 0.1 * Math.sin(frame / 9);
  const fillS = heapRed ? 0.95 : 0.4 + 0.08 * Math.sin(frame / 11 + 1);
  const fillO = ohRed ? 0.98 : 0.35 + 0.08 * Math.sin(frame / 10 + 2);
  const Block: React.FC<{name: string; sub: string; at: number; subAt: number; fill: number; c: string; red: boolean; h: number}> = ({name, sub, at, subAt, fill, c, red, h}) => (
    <div style={{height: h, borderRadius: 12, border: `3px solid ${red ? CR : INK}`, backgroundColor: frame >= at ? W : PAPER2, position: 'relative', overflow: 'hidden', opacity: 0.35 + 0.65 * prog(frame, at, 8), transform: `scale(${1 + 0.04 * bounce(frame, at)})`}}>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${Math.min(100, fill * 100)}%`, backgroundColor: red ? CR : c, opacity: 0.85, backgroundImage: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.18) 0 8px, transparent 8px 16px)'}} />
      <div style={{position: 'relative', padding: '12px 16px'}}>
        <Big size={40} color={INK}>
          {name}
        </Big>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 26, color: INK, opacity: prog(frame, subAt, 8), backgroundColor: 'rgba(255,255,255,0.8)', display: 'inline-block', padding: '2px 8px', borderRadius: 6, marginTop: 4}}>{sub}</div>
      </div>
    </div>
  );
  return (
    <Segment n={3}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <Pop at={a + 4}>
            <div style={{...card(), borderWidth: 3, height: 680, padding: '14px 18px', position: 'relative'}}>
              <Mono size={26} color={MUT} style={{letterSpacing: 0}}>
                ONE EXECUTOR · ITS MEMORY
              </Mono>
              <div style={{display: 'flex', gap: 16, marginTop: 12}}>
                <div style={{flex: 1, border: `3px dashed ${INK}`, borderRadius: 14, padding: 12, position: 'relative'}}>
                  <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, color: heapRed ? CR : INK, marginBottom: 10}}>JVM heap {gc ? <span style={{color: VI}}>· GC sweeping 🧹</span> : null}</div>
                  <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
                    <Block name="Execution" sub="join · sort · shuffle" at={exe} subAt={join} fill={fillE} c={OR} red={heapRed} h={270} />
                    <Block name="Storage" sub="cache" at={storage} subAt={cache} fill={fillS} c={VI} red={heapRed} h={220} />
                  </div>
                  {gc ? <div style={{position: 'absolute', top: 50, bottom: 10, left: `${10 + ((frame - e2) * 9) % 80}%`, width: 30, background: 'linear-gradient(90deg, transparent, rgba(109,74,255,0.6), transparent)'}} /> : null}
                </div>
                <div style={{width: 250}}>
                  <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, color: MUT, marginBottom: 10, opacity: prog(frame, bahar, 8)}}>outside the heap</div>
                  <Block name="Overhead" sub="Python workers" at={bahar + 10} subAt={py} fill={fillO} c={TE} red={ohRed} h={540} />
                </div>
              </div>
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 710, width: 880}}>
          <Ghost show={a + 40} at={teen}>
            <div style={{...card(), height: 360, padding: '14px 18px', display: 'flex', flexDirection: 'column', gap: 10}}>
              {[
                {e: 'Java heap space', m: 'heap full', at: e1, m2: e1b, c: OR},
                {e: 'GC overhead limit exceeded', m: 'all time spent cleaning', at: e2, m2: e2b, c: VI},
                {e: 'Container killed… exceeding memory limits', m: 'overhead full (not heap)', at: e3, m2: e3b, c: TE},
              ].map((r) => (
                <div key={r.e} style={{height: 104, borderRadius: 12, border: `2px solid ${frame >= r.at ? r.c : TRACK}`, backgroundColor: frame >= r.at ? W : PAPER2, padding: '8px 14px', opacity: 0.35 + 0.65 * prog(frame, r.at, 8)}}>
                  <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, color: CR, whiteSpace: 'nowrap'}}>{r.e}</div>
                  <Big size={34} color={r.c} style={{marginTop: 4, opacity: prog(frame, r.m2 - 10, 8)}}>
                    → {r.m}
                  </Big>
                </div>
              ))}
            </div>
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 4. Driver OOM ----------
const DriverOom: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(4);
  const kab = atW('कब', 4);
  const collect = atW('collect', 4);
  const pandas = atW('Pandas', 4);
  const bcast = atW('broadcast', 4);
  const lakhon = atW('लाखों', 4);
  const list = atW('list', 4);
  const end = atW('पड़ी', 4);
  const v = 0.3 + 0.28 * prog(frame, collect, 40) + 0.22 * prog(frame, bcast, 30) + 0.25 * prog(frame, lakhon, 60);
  const dead = frame >= end + 8;
  const FILES = Array.from({length: 40}, (_, i) => `s3://sales/day=…/part-${String(10233 + i * 37).padStart(6, '0')}.parquet`);
  const scroll = frame >= lakhon ? ((frame - lakhon) * 3) % (40 * 34) : 0;
  return (
    <Segment n={4}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <Ghost show={a + 4} at={kab}>
            <NodeCard kind="driver" name="driver" sub={dead ? 'OutOfMemoryError ✕' : 'one machine, one heap'} v={v} dead={dead} h={190} />
          </Ghost>
        </div>
        {[0, 1, 2].map((k) => (
          <React.Fragment key={k}>
            <Packets x1={140 + k * 300} y1={300} x2={440} y2={195} from={collect} until={bcast - 10} color={TE} n={3} size={26} square />
            <div style={{position: 'absolute', left: 40 + k * 300, top: 300, width: 200, height: 56, borderRadius: 10, border: `2px solid ${INK}`, backgroundColor: T_TE, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: INK, opacity: 0.4 + 0.6 * prog(frame, collect, 8)}}>executor {k + 1}</div>
          </React.Fragment>
        ))}
        <div style={{position: 'absolute', left: 0, top: 390, width: 880}}>
          <Ghost show={a + 20} at={collect}>
            <div style={{...card(frame >= collect ? OR : INK), borderWidth: 3, height: 190, padding: '14px 20px'}}>
              <div style={{display: 'flex', gap: 12}}>
                <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 32, color: W, backgroundColor: INK, borderRadius: 8, padding: '4px 12px'}}>df.collect()</div>
                <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 32, color: W, backgroundColor: INK, borderRadius: 8, padding: '4px 12px', opacity: 0.3 + 0.7 * prog(frame, pandas, 8)}}>df.toPandas()</div>
              </div>
              <Big size={36} color={INK} style={{marginTop: 16}}>
                pulls all the data into the driver
              </Big>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 600, width: 880}}>
          <Ghost show={a + 40} at={bcast}>
            <div style={{...card(frame >= bcast ? OR : INK), borderWidth: 3, height: 190, padding: '14px 20px', display: 'flex', alignItems: 'center', gap: 20}}>
              <Rows w={150} h={150} color={OR} />
              <div>
                <Big size={36} color={INK}>
                  broadcast a big table
                </Big>
                <div style={{fontFamily: HEAD, fontWeight: 600, fontSize: 28, color: MUT, marginTop: 8}}>it is built in the driver first</div>
              </div>
              <div style={{marginLeft: 'auto', fontSize: 50, transform: `translateY(${frame >= bcast ? -8 * Math.abs(Math.sin((frame - bcast) / 6)) : 0}px)`}}>📡</div>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 810, width: 880}}>
          <Ghost show={a + 60} at={lakhon}>
            <Panel title="driver lists every file" right={<span style={{fontFamily: HEAD, fontWeight: 700, fontSize: 24, color: CR, opacity: prog(frame, list, 8)}}>lakhs of small files</span>} style={{height: 250}}>
              <div style={{height: 190, overflow: 'hidden', position: 'relative'}}>
                <div style={{position: 'absolute', left: 16, right: 16, top: -scroll + 8}}>
                  {FILES.concat(FILES).map((f, i) => (
                    <div key={i} style={{height: 34, fontFamily: MONO, fontSize: 22, color: INK, whiteSpace: 'nowrap'}}>{f}</div>
                  ))}
                </div>
              </div>
            </Panel>
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 5. Executor OOM ----------
const ExecOom: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(5);
  const kab = atW('कब', 5);
  const part = atW('partition', 5);
  const skew = atW('skew', 5);
  const sp = atW('shuffle', 5);
  const kam = atW('कम', 5);
  const cache = atW('cache', 5);
  const explode = atW('explode', 5);
  const py = atW('Python', 5);
  const fula = atW('फुला', 5);
  const heap = 0.4 + 0.2 * prog(frame, part, 30) + 0.15 * prog(frame, sp, 30) + 0.2 * prog(frame, cache, 20);
  const oh = 0.3 + 0.65 * prog(frame, py, 40);
  const tile = (border: string): React.CSSProperties => ({...card(border), borderWidth: 3, height: 255, padding: '12px 16px', position: 'relative', overflow: 'hidden'});
  return (
    <Segment n={5}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <Ghost show={a + 4} at={kab}>
            <div style={{...card(), borderWidth: 3, height: 200, padding: '14px 18px', display: 'flex', gap: 20, alignItems: 'center'}}>
              <div style={{width: 56, height: 56, borderRadius: 10, backgroundColor: TE, border: `2px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30}}>⚙</div>
              <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 10}}>
                <MemBar v={heap} label="executor heap" color={OR} />
                <MemBar v={oh} label="overhead (Python)" color={TE} />
              </div>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 230, width: 880, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18}}>
          <Ghost show={a + 10} at={part}>
            <div style={tile(frame >= skew ? CR : INK)}>
              <Big size={34} color={INK}>
                1 giant partition
              </Big>
              <div style={{display: 'flex', alignItems: 'flex-end', gap: 8, marginTop: 14}}>
                {[0.25, 0.3, 1, 0.22, 0.28].map((h, i) => (
                  <div key={i} style={{width: 60, height: 130 * (i === 2 ? 0.3 + 0.7 * prog(frame, part, 30) : h), backgroundColor: i === 2 ? CR : TE, border: `2px solid ${INK}`, borderRadius: 6}} />
                ))}
                <span style={{marginLeft: 6, opacity: prog(frame, skew, 8)}}>
                  <Big size={32} color={CR}>
                    skew
                  </Big>
                </span>
              </div>
            </div>
          </Ghost>
          <Ghost show={a + 16} at={sp}>
            <div style={tile(frame >= kam ? CR : INK)}>
              <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, color: W, backgroundColor: INK, borderRadius: 8, padding: '6px 10px', whiteSpace: 'nowrap'}}>shuffle.partitions = 20</div>
              <Big size={32} color={CR} style={{marginTop: 10, opacity: 0.3 + 0.7 * prog(frame, kam, 8)}}>
                too low → huge chunks
              </Big>
              <div style={{display: 'flex', gap: 8, marginTop: 14}}>
                {[0, 1, 2].map((i) => (
                  <div key={i} style={{width: 110, height: 70, backgroundColor: OR, border: `2px solid ${INK}`, borderRadius: 6, transform: `scale(${1 + 0.05 * Math.sin(frame / 7 + i)})`}} />
                ))}
              </div>
            </div>
          </Ghost>
          <Ghost show={a + 22} at={cache}>
            <div style={tile(INK)}>
              <Big size={34} color={INK}>
                too much .cache()
              </Big>
              <div style={{display: 'flex', flexDirection: 'column-reverse', gap: 4, marginTop: 10, alignItems: 'flex-start'}}>
                {Array.from({length: 5}, (_, i) => (
                  <div key={i} style={{width: 200 + i * 20, height: 26, backgroundColor: VI, border: `2px solid ${INK}`, borderRadius: 5, opacity: prog(frame, cache + i * 6, 6), transform: `translateY(${(1 - springAt(frame, cache + i * 6, 10)) * -30}px)`}} />
                ))}
              </div>
            </div>
          </Ghost>
          <Ghost show={a + 28} at={explode}>
            <div style={tile(INK)}>
              <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: INK}}>explode()</div>
              <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 14}}>
                <div style={{width: 60, height: 40, backgroundColor: OR, border: `2px solid ${INK}`, borderRadius: 5}} />
                <div style={{fontSize: 40}}>→</div>
                <div style={{display: 'flex', flexWrap: 'wrap', gap: 4, width: 230}}>
                  {Array.from({length: 18}, (_, i) => (
                    <div key={i} style={{width: 34, height: 24, backgroundColor: OR, border: `2px solid ${INK}`, borderRadius: 4, opacity: frame >= explode + i * 2 ? 1 : 0}} />
                  ))}
                </div>
              </div>
              <div style={{fontFamily: HEAD, fontWeight: 600, fontSize: 24, color: MUT, marginTop: 6}}>1 row → many rows</div>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 790, width: 880}}>
          <Ghost show={a + 34} at={py}>
            <div style={{...card(frame >= fula ? CR : INK), borderWidth: 3, height: 230, padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 22}}>
              <div style={{width: 150 + 90 * prog(frame, py, 50), height: 150 + 40 * prog(frame, py, 50), borderRadius: 30, backgroundColor: TE, border: `3px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 28, color: W, transform: `scale(${1 + 0.03 * Math.sin(frame / 4)})`, flexShrink: 0}}>UDF 🐍</div>
              <div>
                <Big size={38} color={INK}>
                  Python UDF
                </Big>
                <div style={{fontFamily: HEAD, fontWeight: 600, fontSize: 30, color: CR, marginTop: 6, opacity: prog(frame, fula, 8)}}>bloats the overhead memory</div>
              </div>
            </div>
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 6. Fixes ----------
const Fixes: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(6);
  const F = [
    {c: 'collect()', f: 'write the result to S3', at: atW('Collect', 6), done: atW('लिखो', 6)},
    {c: 'big broadcast', f: 'lower autoBroadcastJoinThreshold', at: atW('Broadcast', 6), done: atW('घटाओ', 6)},
    {c: 'skew · few partitions', f: 'more shuffle partitions + salting', at: atW('Shuffle', 6), done: atW('salting', 6)},
    {c: 'too much cache', f: 'unpersist() what you don’t need', at: atW('cache', 6), done: atW('unpersist', 6)},
    {c: 'small files', f: 'group small files', at: atW('छोटी', 6), done: atW('group', 6)},
    {c: 'last resort', f: 'bigger worker: G.1X → G.2X', at: atW('worker', 6), done: atW('two', 6)},
  ];
  return (
    <Segment n={6}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880, display: 'flex', flexDirection: 'column', gap: 14}}>
          {F.map((r, k) => {
            const on = frame >= r.at;
            return (
              <Ghost key={r.c} show={a + 4 + k * 4} at={r.at}>
                <div style={{...card(on ? INK : GREY), borderWidth: 3, height: 152, padding: '0 18px', display: 'flex', alignItems: 'center', gap: 16, backgroundColor: frame >= r.done ? T_TE : W}}>
                  <div style={{width: 230, flexShrink: 0, backgroundColor: T_CR, border: `2px solid ${CR}`, borderRadius: 10, padding: '6px 10px', fontFamily: MONO, fontWeight: 700, fontSize: 27, color: CR}}>{r.c}</div>
                  <div style={{fontSize: 36, color: on ? OR : GREY, transform: `translateX(${on ? 5 * Math.sin(frame / 6 + k) : 0}px)`}}>→</div>
                  <Big size={k === 1 ? 31 : 35} color={INK} style={{flex: 1}}>
                    {r.f}
                  </Big>
                  <Tick at={r.done} size={52} />
                </div>
              </Ghost>
            );
          })}
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 7. CTA ----------
const Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(7);
  const err = atW('error', 7);
  const mem = atW('memory', 7);
  const q = atW('आख़िरी', 7);
  const comment = atW('Comment', 7);
  const follow = atW('Follow', 7);
  const breathe = frame >= follow + 12 ? 1 + 0.04 * Math.sin((frame - follow) / 5) : 1;
  return (
    <Segment n={7}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <Pop at={a + 4}>
            <div style={{...card(), borderWidth: 3, height: 470, padding: '20px 24px'}}>
              <Big size={52} color={INK}>
                Read the <span style={{color: CR}}>error</span> first.
              </Big>
              <Big size={42} color={TE} style={{marginTop: 8, opacity: 0.3 + 0.7 * prog(frame, mem, 8)}}>
                It tells you which memory to fix.
              </Big>
              <div style={{display: 'flex', flexDirection: 'column', gap: 10, marginTop: 22}}>
                {[
                  {e: 'Java heap space', m: 'heap', c: OR},
                  {e: 'GC overhead limit', m: 'heap (GC)', c: VI},
                  {e: 'Container killed', m: 'overhead', c: TE},
                ].map((r, k) => (
                  <div key={r.e} style={{display: 'flex', alignItems: 'center', gap: 14, opacity: prog(frame, err + k * 8, 8)}}>
                    <div style={{width: 380, fontFamily: MONO, fontWeight: 700, fontSize: 30, color: CR, whiteSpace: 'nowrap'}}>{r.e}</div>
                    <div style={{fontSize: 30, color: r.c, transform: `translateX(${4 * Math.sin(frame / 6 + k)}px)`}}>→</div>
                    <div style={{backgroundColor: r.c, color: W, border: `2px solid ${INK}`, borderRadius: 8, padding: '2px 14px', fontFamily: HEAD, fontWeight: 700, fontSize: 30}}>{r.m}</div>
                  </div>
                ))}
              </div>
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 500, width: 880}}>
          <Ghost show={a + 30} at={q}>
            <div style={{...card(OR), borderWidth: 3, height: 340, padding: '20px 24px'}}>
              <Big size={48} color={INK}>
                Where did your last OOM happen?
              </Big>
              <div style={{display: 'flex', gap: 14, marginTop: 20}}>
                {['driver', 'executor', 'overhead'].map((t, k) => (
                  <div key={t} style={{backgroundColor: [OR, TE, VI][k], color: W, border: `2px solid ${INK}`, borderRadius: 10, padding: '6px 18px', fontFamily: HEAD, fontWeight: 700, fontSize: 32, transform: `translateY(${4 * Math.sin(frame / 8 + k)}px)`}}>{t}?</div>
                ))}
              </div>
              <Big size={38} color={OR} style={{marginTop: 26, opacity: prog(frame, comment, 8)}}>
                Tell me in the comments <span style={{display: 'inline-block', transform: `translateY(${frame >= comment ? 10 * Math.abs(Math.sin((frame - comment) / 7)) : 0}px)`}}>👇</span>
              </Big>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 900, width: 880, display: 'flex', justifyContent: 'center'}}>
          <Ghost show={a + 50} at={follow}>
            <div style={{display: 'flex', alignItems: 'center', gap: 20, backgroundColor: INK, border: `3px solid ${INK}`, boxShadow: `6px 6px 0 ${OR}`, borderRadius: 999, padding: '18px 40px 18px 22px', transform: `scale(${breathe})`}}>
              <LogoMark size={86} bg />
              <Big size={46} color={CREAM}>
                Follow →
              </Big>
            </div>
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

export const ReelCqOomHi: React.FC = () => (
  <R.Shell series="" glow={[]} noHook>
    <Page />
    <AbsoluteFill style={{transform: 'translateY(120px)'}}>
      <Hook />
      <TwoKinds />
      <Inside />
      <DriverOom />
      <ExecOom />
      <Fixes />
      <Cta />
    </AbsoluteFill>
    <Intro />
  </R.Shell>
);
