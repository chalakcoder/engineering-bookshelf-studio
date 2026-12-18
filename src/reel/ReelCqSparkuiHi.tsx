import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {HEAD, MONO} from '../common';
import {CHANNEL, LogoMark} from '../brand';
import data from '../reel-cq-sparkui-hi.json';
import {Big, Mono, Pop, clamp, createReel, prog, springAt, wiggle} from './kit';

/** Curiosity reel (Hinglish audio, English visuals). Own "Spark notebook" theme: cream graph paper, ink cards with hard offset shadows. */
const R = createReel(data);
const {segFrom, Segment} = R;
export const REELCQ_SPARKUI_FRAMES = R.FRAMES;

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
export const ReelCqSparkuiCover: React.FC = () => <CoverBody />;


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
const COVER = {kicker: 'APACHE SPARK ON AWS GLUE', l1: '199 done.', l2: '1 stuck.', sub: 'Reading the Spark UI in 2 minutes'};

const TABS = ['Jobs', 'Stages', 'Storage', 'Environment', 'Executors', 'SQL'];
const TAB_FLEX: Record<string, number> = {Jobs: 0.9, Stages: 1.05, Storage: 1.1, Environment: 1.75, Executors: 1.45, SQL: 0.75};

/** Own-design mock of the Spark UI: browser chrome + six tabs. `active` lights one tab from `at`; `cycle` sweeps a soft highlight across all tabs. */
const Browser: React.FC<{h: number; active?: string; at?: number; cycle?: boolean; children?: React.ReactNode}> = ({h, active, at = -1e9, cycle, children}) => {
  const frame = useCurrentFrame();
  const cyc = TABS[Math.floor(frame / 16) % TABS.length];
  return (
    <div style={{...card(), borderWidth: 3, height: h, overflow: 'hidden', position: 'relative'}}>
      <div style={{height: 54, backgroundColor: PAPER2, borderBottom: `2px solid ${INK}`, display: 'flex', alignItems: 'center', gap: 10, padding: '0 16px'}}>
        {[CR, OR, TE].map((c) => (
          <div key={c} style={{width: 16, height: 16, borderRadius: 8, backgroundColor: c, border: `2px solid ${INK}`, boxSizing: 'border-box'}} />
        ))}
        <div style={{flex: 1, marginLeft: 10, height: 38, borderRadius: 19, backgroundColor: W, border: `2px solid ${TRACK}`, display: 'flex', alignItems: 'center', padding: '0 16px', fontFamily: MONO, fontSize: 24, color: MUT, whiteSpace: 'nowrap', overflow: 'hidden'}}>spark history server · job run</div>
      </div>
      <div style={{height: 66, display: 'flex', borderBottom: `2px solid ${INK}`, backgroundColor: W}}>
        {TABS.map((t) => {
          const on = t === active && frame >= at;
          const soft = cycle && t === cyc;
          return (
            <div key={t} style={{flex: TAB_FLEX[t], display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 28, color: on ? W : INK, backgroundColor: on ? OR : soft ? T_TE : 'transparent', borderRight: `1px solid ${TRACK}`, transform: on ? `scale(${1 + 0.08 * bounce(frame, at)})` : undefined}}>
              {t}
            </div>
          );
        })}
      </div>
      <div style={{position: 'relative', height: h - 54 - 66 - 8}}>{children}</div>
    </div>
  );
};

/** Mouse pointer that glides from (x1,y1) to (x2,y2) between frames a and b, clicks at b. */
const Cursor: React.FC<{x1: number; y1: number; x2: number; y2: number; a: number; b: number}> = ({x1, y1, x2, y2, a, b}) => {
  const frame = useCurrentFrame();
  if (frame < a) return null;
  const p = interpolate(frame, [a, b], [0, 1], clamp);
  const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
  const x = x1 + (x2 - x1) * e;
  const y = y1 + (y2 - y1) * e;
  const ring = frame >= b ? ((frame - b) % 40) / 40 : -1;
  return (
    <>
      {ring >= 0 ? <div style={{position: 'absolute', left: x - 40 * ring, top: y - 40 * ring, width: 80 * ring, height: 80 * ring, borderRadius: '50%', border: `4px solid ${OR}`, opacity: 1 - ring}} /> : null}
      <svg width={44} height={52} viewBox="0 0 22 26" style={{position: 'absolute', left: x - 4, top: y - 2}}>
        <path d="M2 2 L2 21 L7 16 L11 24 L14 22.5 L10 15 L17 15 Z" fill={W} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      </svg>
    </>
  );
};

const CellTxt: React.FC<{w: number | string; color?: string; size?: number; mono?: boolean; bold?: boolean; children: React.ReactNode}> = ({w, color = INK, size = 30, mono, bold = true, children}) => (
  <div style={{width: w, flexShrink: 0, fontFamily: mono ? MONO : HEAD, fontWeight: bold ? 700 : 500, fontSize: size, color, whiteSpace: 'nowrap'}}>{children}</div>
);

const CoverVisual: React.FC = () => (
  <>
    <div style={{position: 'absolute', left: 26, top: 24, width: 828}}>
      <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontWeight: 700, fontSize: 30, color: INK}}>
        <span>tasks</span>
        <span style={{color: CR}}>199 / 200</span>
      </div>
      <div style={{display: 'flex', flexWrap: 'wrap', gap: 5, marginTop: 12}}>
        {Array.from({length: 100}, (_, i) => (
          <div key={i} style={{width: 36, height: 22, borderRadius: 4, backgroundColor: i === 99 ? OR : TE, border: `2px solid ${INK}`, boxSizing: 'border-box'}} />
        ))}
      </div>
    </div>
    <div style={{position: 'absolute', left: 26, top: 260, width: 828, height: 130, ...card(), boxShadow: 'none', display: 'flex', overflow: 'hidden'}}>
      {TABS.map((t, i) => (
        <div key={t} style={{flex: TAB_FLEX[t], display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontWeight: 700, fontSize: 26, color: i === 1 ? W : INK, backgroundColor: i === 1 ? OR : W, borderRight: `1px solid ${TRACK}`}}>
          {t}
        </div>
      ))}
    </div>
  </>
);

// ---------- 1. Hook ----------
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const hours = atW('दो', 1);
  const n199 = atW('निन्यानवे', 1);
  const stuck = atW('अटका', 1);
  const ui = atW('Spark', 1);
  const six = atW('छह', 1);
  const where = atW('कहाँ', 1);
  const mins = atW('दो', 1, 2);
  const done = Math.round(interpolate(frame, [70, n199 + 10], [120, 199], clamp));
  const secs = 12 + Math.floor(frame / 30);
  return (
    <Segment n={1}>
      <Box>
        <Pop at={8}>
          <Panel title="Glue job · nightly-orders" right={<Spinner size={30} color={OR} />} style={{height: 370}}>
            <div style={{padding: '14px 20px'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
                <span style={{backgroundColor: T_TE, border: `2px solid ${TE}`, borderRadius: 8, padding: '2px 12px', fontFamily: MONO, fontWeight: 700, fontSize: 28, color: TE}}>RUNNING</span>
                <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 40, color: frame >= hours ? CR : INK, transform: `scale(${1 + 0.08 * bounce(frame, hours)})`, display: 'inline-block'}}>
                  2h 03m {String(secs % 60).padStart(2, '0')}s
                </span>
                <span style={{marginLeft: 'auto', fontFamily: MONO, fontWeight: 700, fontSize: 32, color: frame >= stuck ? CR : INK}}>{done} / 200 tasks</span>
              </div>
              <div style={{display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 18, width: 836}}>
                {Array.from({length: 200}, (_, i) => {
                  const last = i === 199;
                  const fill = last ? false : i < done;
                  return <div key={i} style={{width: 38, height: 18, borderRadius: 3, backgroundColor: last ? (frame >= stuck ? OR : TRACK) : fill ? TE : TRACK, border: `1.5px solid ${INK}`, boxSizing: 'border-box', transform: last && frame >= stuck ? `scale(${1 + 0.35 * pulse(frame, stuck)})` : undefined}} />;
                })}
              </div>
              <div style={{display: 'flex', justifyContent: 'flex-end', marginTop: 10, opacity: prog(frame, stuck, 8)}}>
                <span style={{fontFamily: HEAD, fontWeight: 800, fontSize: 32, color: CR}}>↑ 1 task stuck</span>
              </div>
            </div>
          </Panel>
        </Pop>
        <div style={{position: 'absolute', left: 0, top: 400, width: 880}}>
          <Ghost show={stuck + 6} at={ui}>
            <Browser h={520} cycle={frame >= six}>
              <div style={{padding: '24px 26px'}}>
                {[0.7, 0.9, 0.55, 0.8].map((w, i) => (
                  <div key={i} style={{height: 26, width: `${w * 70}%`, borderRadius: 8, backgroundColor: TRACK, marginBottom: 22}} />
                ))}
              </div>
              <div style={{position: 'absolute', right: 40, top: 30, width: 190, height: 190, borderRadius: 95, backgroundColor: OR, border: `3px solid ${INK}`, boxShadow: SH, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: prog(frame, where - 8, 8), transform: `scale(${springAt(frame, where - 8, 10)}) rotate(${8 * Math.sin(frame / 10)}deg)`}}>
                <Big size={130} color={W}>
                  ?
                </Big>
              </div>
              <div style={{position: 'absolute', left: 26, bottom: 30, opacity: prog(frame, where, 8)}}>
                <Big size={60} color={INK}>
                  Where do I look?
                </Big>
              </div>
              <div style={{position: 'absolute', left: 26, top: 210, opacity: prog(frame, six, 8)}}>
                <span style={{fontFamily: HEAD, fontWeight: 800, fontSize: 34, color: TE}}>6 tabs ↑</span>
              </div>
            </Browser>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 950, width: 880, display: 'flex', justifyContent: 'center'}}>
          <Ghost show={where} at={mins}>
            <div style={{display: 'flex', alignItems: 'center', gap: 14, backgroundColor: INK, borderRadius: 999, padding: '12px 30px', boxShadow: `5px 5px 0 ${OR}`}}>
              <span style={{fontSize: 40, display: 'inline-block', transform: `rotate(${frame * 6}deg)`}}>⏱</span>
              <Big size={42} color={CREAM}>
                Learn it in 2 minutes
              </Big>
            </div>
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 2. Jobs ----------
const Jobs: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(2);
  const tab = atW('Jobs', 2);
  const action = atW('action', 2);
  const fail = atW('fail', 2);
  const longest = atW('लंबा', 2);
  const click = atW('click', 2);
  const job = atW('job', 2);
  const ROWS = [
    {id: 0, d: 'count', dur: 0.06, t: '1.2 min', st: 'Succeeded', at: action},
    {id: 1, d: 'write parquet', dur: 1, t: '2.0 h', st: 'Running', at: atW('write', 2)},
    {id: 2, d: 'collect', dur: 0.14, t: '3 min', st: 'FAILED', at: atW('count', 2)},
    {id: 3, d: 'count', dur: 0.04, t: '40 s', st: 'Succeeded', at: job},
  ];
  const opened = frame >= click + 8;
  return (
    <Segment n={2}>
      <Box>
        <Pop at={a + 4}>
          <Browser h={1060} active="Jobs" at={tab}>
            <div style={{padding: '16px 18px'}}>
              <div style={{display: 'flex', gap: 16, padding: '0 14px', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: MUT}}>
                <CellTxt w={60} size={24} mono color={MUT}>ID</CellTxt>
                <CellTxt w={250} size={24} mono color={MUT}>ACTION</CellTxt>
                <CellTxt w={230} size={24} mono color={MUT}>DURATION</CellTxt>
                <CellTxt w={170} size={24} mono color={MUT}>STATUS</CellTxt>
              </div>
              <div style={{display: 'flex', flexDirection: 'column', gap: 12, marginTop: 10}}>
                {ROWS.map((r) => {
                  const bad = r.id === 2 && frame >= fail;
                  const long = r.id === 1 && frame >= longest;
                  const sel = r.id === 1 && opened;
                  return (
                    <div key={r.id} style={{height: 104, borderRadius: 12, border: `${bad || long ? 3 : 2}px solid ${bad ? CR : long ? OR : INK}`, backgroundColor: bad ? T_CR : sel ? '#FCE7DA' : W, display: 'flex', alignItems: 'center', gap: 16, padding: '0 14px', opacity: 0.25 + 0.75 * prog(frame, r.at, 8), transform: `translateX(${(1 - springAt(frame, r.at, 12)) * 40}px) scale(${1 + 0.03 * bounce(frame, r.id === 2 ? fail : r.id === 1 ? longest : 1e9)})`}}>
                      <CellTxt w={60} mono>{r.id}</CellTxt>
                      <CellTxt w={250}>{r.d}</CellTxt>
                      <div style={{width: 230, flexShrink: 0}}>
                        <div style={{height: 22, borderRadius: 6, backgroundColor: TRACK, overflow: 'hidden', border: `2px solid ${INK}`}}>
                          <div style={{width: `${100 * r.dur * prog(frame, r.at, 20)}%`, height: '100%', backgroundColor: r.id === 1 ? OR : TE, backgroundImage: r.st === 'Running' ? 'repeating-linear-gradient(45deg, rgba(255,255,255,0.35) 0 8px, transparent 8px 16px)' : undefined, backgroundPosition: `${frame * 1.5}px 0`}} />
                        </div>
                        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, color: r.id === 1 ? OR : INK, marginTop: 4}}>{r.t}</div>
                      </div>
                      <div style={{width: 170, flexShrink: 0, display: 'flex', alignItems: 'center', gap: 8}}>
                        {r.st === 'Running' ? <Spinner size={28} color={OR} /> : null}
                        <span style={{fontFamily: HEAD, fontWeight: 800, fontSize: 28, color: r.st === 'FAILED' ? CR : r.st === 'Running' ? OR : TE}}>{r.st}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div style={{display: 'flex', gap: 14, marginTop: 30, alignItems: 'center', opacity: prog(frame, job, 8)}}>
                <span style={{backgroundColor: INK, color: CREAM, borderRadius: 10, padding: '8px 18px', fontFamily: HEAD, fontWeight: 800, fontSize: 34}}>1 action = 1 job</span>
                {['write', 'count', 'collect'].map((w, i) => {
                  const hi = frame >= job + 8 && Math.floor((frame - job - 8) / 14) % 3 === i;
                  return (
                    <span key={w} style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, color: hi ? W : INK, backgroundColor: hi ? TE : PAPER2, border: `2px solid ${INK}`, borderRadius: 8, padding: '2px 12px', transform: `translateY(${hi ? -6 : 0}px)`, display: 'inline-block'}}>
                      {w}
                    </span>
                  );
                })}
              </div>
              <div style={{display: 'flex', gap: 24, marginTop: 26}}>
                <div style={{opacity: prog(frame, fail, 8), fontFamily: HEAD, fontWeight: 800, fontSize: 32, color: CR}}>✕ which job failed?</div>
                <div style={{opacity: prog(frame, longest, 8), fontFamily: HEAD, fontWeight: 800, fontSize: 32, color: OR}}>⏱ which ran longest?</div>
              </div>
              <div style={{marginTop: 26, opacity: prog(frame, click + 8, 8)}}>
                <Big size={38} color={INK}>
                  Click it → see its stages
                </Big>
              </div>
            </div>
            <Cursor x1={760} y1={860} x2={330} y2={215} a={click - 30} b={click + 6} />
          </Browser>
        </Pop>
      </Box>
    </Segment>
  );
};

// ---------- 3. Stages ----------
const Stages: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(3);
  const tab = atW('Stages', 3);
  const shuffle = atW('shuffle', 3);
  const newSt = atW('stage', 3);
  const slow = atW('धीमा', 3);
  const open = atW('खोलो', 3);
  const read = atW('Shuffle', 3);
  const write = atW('write', 3);
  const moved = atW('घूमा', 3);
  const spill = atW('spill', 3);
  const mem = atW('memory', 3);
  const ST = [
    {n: 'Stage 0', t: '12 min', x: 20, at: tab + 10},
    {n: 'Stage 1', t: '1.9 h', x: 337, at: newSt - 6},
    {n: 'Stage 2', t: '4 min', x: 654, at: newSt + 4},
  ];
  return (
    <Segment n={3}>
      <Box>
        <Pop at={a + 4}>
          <Browser h={1060} active="Stages" at={tab}>
            {ST.map((s, i) => {
              const hot = i === 1 && frame >= slow;
              return (
                <div key={s.n} style={{position: 'absolute', left: s.x, top: 40, width: 200, height: 140, borderRadius: 14, border: `3px solid ${hot ? OR : INK}`, backgroundColor: hot ? '#FCE7DA' : W, boxShadow: SH, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: prog(frame, s.at, 8), transform: `scale(${(0.6 + 0.4 * springAt(frame, s.at, 10)) * (1 + 0.06 * bounce(frame, i === 1 ? slow : 1e9))})`}}>
                  <Big size={36} color={INK}>
                    {s.n}
                  </Big>
                  <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: hot ? CR : MUT}}>{s.t}</div>
                </div>
              );
            })}
            {[0, 1].map((k) => (
              <React.Fragment key={k}>
                <div style={{position: 'absolute', left: 226 + k * 317, top: 108, width: 104, height: 6, backgroundColor: VI, opacity: prog(frame, shuffle + k * 8, 8)}} />
                <div style={{position: 'absolute', left: 222 + k * 317, top: 64, width: 112, textAlign: 'center', fontFamily: HEAD, fontWeight: 800, fontSize: 26, color: VI, opacity: prog(frame, shuffle + k * 8, 8)}}>shuffle</div>
                <Packets x1={230 + k * 317} y1={111} x2={326 + k * 317} y2={111} from={shuffle + k * 8} color={VI} n={2} size={20} />
              </React.Fragment>
            ))}
            {frame >= slow ? (
              <div style={{position: 'absolute', left: 337, top: 196, width: 200, textAlign: 'center'}}>
                <Pop at={slow}>
                  <span style={{backgroundColor: OR, color: W, border: `2px solid ${INK}`, borderRadius: 8, padding: '2px 14px', fontFamily: HEAD, fontWeight: 800, fontSize: 30}}>slowest</span>
                </Pop>
              </div>
            ) : null}
            <div style={{position: 'absolute', left: 20, top: 270, width: 834}}>
              <Ghost show={slow} at={open}>
                <div style={{...card(OR), borderWidth: 3, height: 580, overflow: 'hidden'}}>
                  <div style={{height: 60, backgroundColor: PAPER2, borderBottom: `2px solid ${INK}`, display: 'flex', alignItems: 'center', padding: '0 18px', fontFamily: MONO, fontWeight: 700, fontSize: 30, color: INK}}>Stage 1 · details</div>
                  <div style={{padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 16}}>
                    {[
                      {k: 'Shuffle Read', v: '48 GB', f: 0.85, at: read},
                      {k: 'Shuffle Write', v: '52 GB', f: 0.92, at: write},
                    ].map((r) => (
                      <div key={r.k} style={{display: 'flex', alignItems: 'center', gap: 18, opacity: 0.25 + 0.75 * prog(frame, r.at, 8)}}>
                        <CellTxt w={250}>{r.k}</CellTxt>
                        <div style={{flex: 1, height: 30, borderRadius: 8, border: `2px solid ${INK}`, backgroundColor: TRACK, overflow: 'hidden'}}>
                          <div style={{width: `${100 * r.f * prog(frame, r.at, 20)}%`, height: '100%', backgroundColor: VI}} />
                        </div>
                        <CellTxt w={120} mono color={VI}>{r.v}</CellTxt>
                      </div>
                    ))}
                    <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 32, color: VI, opacity: prog(frame, moved, 8)}}>↔ that much data crossed the network</div>
                    <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 14, opacity: 0.25 + 0.75 * prog(frame, spill, 8)}}>
                      <CellTxt w={250}>Spill (Disk)</CellTxt>
                      <span style={{backgroundColor: frame >= spill + 10 ? CR : TRACK, color: frame >= spill + 10 ? W : INK, border: `2px solid ${INK}`, borderRadius: 10, padding: '6px 20px', fontFamily: MONO, fontWeight: 800, fontSize: 36, transform: `scale(${frame >= spill + 10 ? 1 + 0.06 * pulse(frame, spill + 10) : 1})`, display: 'inline-block'}}>12 GB</span>
                      <span style={{fontSize: 44, display: 'inline-block', transform: `translateY(${frame >= spill ? 6 * Math.sin(frame / 6) : 0}px)`}}>💾</span>
                    </div>
                    <div style={{...card(CR), boxShadow: 'none', backgroundColor: T_CR, padding: '12px 18px', opacity: prog(frame, mem, 8)}}>
                      <Big size={38} color={CR}>
                        memory too small → spilling to disk
                      </Big>
                    </div>
                  </div>
                </div>
              </Ghost>
            </div>
          </Browser>
        </Pop>
      </Box>
    </Segment>
  );
};

// ---------- 4. Task summary ----------
const Summary: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(4);
  const ts = atW('summary', 4);
  const med = atW('Median', 4);
  const max = atW('max', 4);
  const skew = atW('skew', 4);
  const part = atW('partition', 4);
  const COLS = ['Min', '25th', 'Median', '75th', 'Max'];
  const DUR = ['8 s', '9 s', '10 s', '11 s', '40 min'];
  const SR = ['0.2 GB', '0.2 GB', '0.2 GB', '0.3 GB', '31 GB'];
  const H = Array.from({length: 40}, (_, i) => (i === 27 ? 1 : 0.05 + 0.03 * ((i * 7) % 5)));
  const scan = ((frame - a) % 80) / 80;
  const cell = (k: number, v: string, row: number) => {
    const isMed = k === 2 && frame >= med;
    const isMax = k === 4 && frame >= (row === 0 ? max : part);
    return (
      <div key={k} style={{width: 118, height: 70, flexShrink: 0, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 28, color: isMax ? W : INK, backgroundColor: isMax ? CR : isMed ? T_TE : W, border: `2px solid ${isMax ? INK : isMed ? TE : TRACK}`, transform: `scale(${isMax ? 1 + 0.06 * pulse(frame, row === 0 ? max : part) : 1})`, whiteSpace: 'nowrap'}}>
        {v}
      </div>
    );
  };
  return (
    <Segment n={4}>
      <Box>
        <Pop at={a + 4}>
          <Browser h={1060} active="Stages" at={a}>
            <div style={{padding: '16px 18px'}}>
              <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, color: INK, opacity: 0.3 + 0.7 * prog(frame, ts, 8)}}>
                {typed('Stage 1 · Summary metrics · 200 tasks', frame, a + 8, 22)}
                {frame < ts + 20 ? <Caret color={INK} /> : null}
              </div>
              <div style={{display: 'flex', gap: 8, marginTop: 16, opacity: 0.3 + 0.7 * prog(frame, ts, 8)}}>
                <div style={{width: 176, flexShrink: 0}} />
                {COLS.map((c) => (
                  <div key={c} style={{width: 118, textAlign: 'center', fontFamily: HEAD, fontWeight: 800, fontSize: 28, color: c === 'Median' && frame >= med ? TE : c === 'Max' && frame >= max ? CR : MUT}}>{c}</div>
                ))}
              </div>
              <div style={{display: 'flex', gap: 8, marginTop: 8, alignItems: 'center', opacity: 0.3 + 0.7 * prog(frame, ts, 8)}}>
                <CellTxt w={176} size={28}>Duration</CellTxt>
                {DUR.map((v, k) => cell(k, v, 0))}
              </div>
              <div style={{display: 'flex', gap: 8, marginTop: 8, alignItems: 'center', opacity: 0.25 + 0.75 * prog(frame, part, 8)}}>
                <CellTxt w={176} size={28}>Shuffle read</CellTxt>
                {SR.map((v, k) => cell(k, v, 1))}
              </div>
              <div style={{marginTop: 26, height: 430, borderRadius: 14, border: `2px solid ${INK}`, backgroundColor: PAPER2, position: 'relative', overflow: 'hidden', opacity: 0.3 + 0.7 * prog(frame, med, 8)}}>
                <div style={{position: 'absolute', left: 18, top: 12, fontFamily: MONO, fontWeight: 700, fontSize: 26, color: MUT}}>task durations</div>
                <div style={{position: 'absolute', left: 18, right: 18, bottom: 16, height: 330, display: 'flex', alignItems: 'flex-end', gap: 6}}>
                  {H.map((h, i) => {
                    const big = i === 27;
                    const hh = big ? 0.06 + 0.94 * prog(frame, max, 30) : h + 0.01 * Math.sin(frame / 7 + i);
                    return <div key={i} style={{flex: 1, height: `${hh * 100}%`, backgroundColor: big && frame >= max ? CR : TE, border: `2px solid ${INK}`, borderRadius: 4, boxSizing: 'border-box'}} />;
                  })}
                </div>
                <div style={{position: 'absolute', top: 50, bottom: 10, left: `${-10 + 110 * scan}%`, width: '10%', background: 'linear-gradient(90deg, rgba(255,255,255,0), rgba(255,255,255,0.55), rgba(255,255,255,0))'}} />
                <div style={{position: 'absolute', left: 30, top: 70, opacity: prog(frame, skew, 8), transform: `rotate(${-6 + wiggle(frame, skew, 3)}deg)`}}>
                  <span style={{backgroundColor: CR, color: W, border: `3px solid ${INK}`, borderRadius: 10, padding: '4px 20px', fontFamily: HEAD, fontWeight: 800, fontSize: 48}}>SKEW</span>
                </div>
              </div>
              <div style={{marginTop: 20, opacity: prog(frame, part, 8)}}>
                <Big size={40} color={INK}>
                  one partition much bigger than the rest
                </Big>
              </div>
            </div>
          </Browser>
        </Pop>
      </Box>
    </Segment>
  );
};

// ---------- 5. SQL ----------
const PlanBox: React.FC<{x: number; y: number; w: number; h?: number; title: string; rows?: string; rowsAt: number; at: number; color?: string; dim?: boolean; hot?: boolean}> = ({x, y, w, h = 110, title, rows, rowsAt, at, color = INK, dim, hot}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 12, border: `3px solid ${hot ? CR : color}`, backgroundColor: hot ? T_CR : W, boxShadow: dim ? 'none' : SH, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: (dim ? 0.3 : 1) * prog(frame, at, 8), transform: `scale(${0.7 + 0.3 * springAt(frame, at, 10)})`}}>
      <div style={{fontFamily: HEAD, fontWeight: 800, fontSize: 32, color: dim ? MUT : color, whiteSpace: 'nowrap', textDecoration: dim ? 'line-through' : undefined}}>{title}</div>
      {rows ? <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, color: hot ? CR : MUT, opacity: prog(frame, rowsAt, 8)}}>{rows}</div> : null}
    </div>
  );
};

const Sql: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(5);
  const tab = atW('SQL', 5);
  const plan = atW('plan', 5);
  const join = atW('Join', 5);
  const bhj = atW('Broadcast', 5);
  const smj = atW('Sort', 5);
  const rows = atW('rows', 5);
  const where = atW('कहाँ', 5);
  const isB = frame >= bhj && frame < smj;
  const k = isB ? springAt(frame, bhj, 10) : frame >= smj ? 1 - springAt(frame, smj, 10) : 0;
  return (
    <Segment n={5}>
      <Box>
        <Pop at={a + 4}>
          <Browser h={1060} active="SQL" at={tab}>
            <div style={{position: 'absolute', left: 20, top: 12, fontFamily: MONO, fontWeight: 700, fontSize: 26, color: MUT}}>query plan</div>
            {/* wires */}
            {[0, 1].map((s) => (
              <React.Fragment key={s}>
                <div style={{position: 'absolute', left: s ? 655 : 215, top: 300, width: 6, height: 120, backgroundColor: INK, opacity: prog(frame, plan, 8)}} />
                <div style={{position: 'absolute', left: s ? 655 : 215, top: 160, width: 6, height: 90, backgroundColor: INK, opacity: prog(frame, plan, 8)}} />
                <div style={{position: 'absolute', left: s ? 437 : 218, top: 156, width: 220, height: 6, backgroundColor: INK, opacity: prog(frame, plan, 8)}} />
                <Packets x1={s ? 658 : 218} y1={410} x2={s ? 658 : 218} y2={170} from={plan} color={s ? TE : OR} n={2} size={22} square />
              </React.Fragment>
            ))}
            <PlanBox x={217} y={56} w={440} title={isB ? 'BroadcastHashJoin' : 'SortMergeJoin'} rows="9 crore rows" rowsAt={rows + 14} at={join} color={isB ? TE : OR} hot={frame >= where} />
            <PlanBox x={38} y={240} w={360} h={96} title="Exchange" rows="shuffle" rowsAt={plan} at={plan + 6} dim={isB} />
            <PlanBox x={478} y={240} w={360} h={96} title={isB ? 'BroadcastExchange' : 'Exchange'} rows={isB ? 'small side copied' : 'shuffle'} rowsAt={plan} at={plan + 10} color={isB ? TE : INK} />
            <PlanBox x={38} y={410} w={360} title="Scan orders" rows="50 lakh rows" rowsAt={rows} at={plan + 2} />
            <PlanBox x={478} y={410} w={360} title="Scan stores" rows="500 rows" rowsAt={rows + 6} at={plan + 4} />
            {/* toggle */}
            <div style={{position: 'absolute', left: 38, top: 570, width: 800, height: 76, borderRadius: 38, border: `3px solid ${INK}`, backgroundColor: PAPER2, opacity: prog(frame, bhj - 10, 8)}}>
              <div style={{position: 'absolute', top: 4, left: 4 + 396 * (1 - k), width: 392, height: 62, borderRadius: 31, backgroundColor: k > 0.5 ? TE : OR, border: `2px solid ${INK}`, boxSizing: 'border-box'}} />
              <div style={{position: 'absolute', inset: 0, display: 'flex'}}>
                {['BroadcastHashJoin', 'SortMergeJoin'].map((t, i) => (
                  <div key={t} style={{flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: HEAD, fontWeight: 800, fontSize: 30, color: (i === 0) === k > 0.5 ? W : INK}}>{t}</div>
                ))}
              </div>
            </div>
            <div style={{position: 'absolute', left: 38, top: 660, width: 800, fontFamily: HEAD, fontWeight: 700, fontSize: 30, color: isB ? TE : MUT, opacity: prog(frame, bhj, 8)}}>{isB ? 'small table broadcast → no shuffle on either side' : 'both sides shuffled, then sorted'}</div>
            <div style={{position: 'absolute', left: 38, top: 730, width: 800, height: 160, ...card(CR), backgroundColor: T_CR, display: 'flex', alignItems: 'center', gap: 22, padding: '0 24px', opacity: prog(frame, where - 6, 8), transform: `translateY(${(1 - springAt(frame, where - 6, 12)) * 30}px)`}}>
              <div>
                <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 40, color: INK}}>50 lakh → 9 crore</div>
                <Big size={38} color={CR}>
                  data blew up here ↑
                </Big>
              </div>
              <div style={{marginLeft: 'auto', fontSize: 70, transform: `scale(${1 + 0.12 * pulse(frame, where)})`}}>💥</div>
            </div>
          </Browser>
        </Pop>
      </Box>
    </Segment>
  );
};

// ---------- 6. Executors + Environment ----------
const Execs: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(6);
  const tab = atW('Executors', 6);
  const gc = atW('GC', 6);
  const ten = atW('दस', 6);
  const press = atW('दबाव', 6);
  const died = atW('मरा', 6);
  const env = atW('Environment', 6);
  const cfg = atW('config', 6);
  const applied = atW('लगा', 6);
  const no = atW('नहीं', 6);
  const showEnv = frame >= env;
  const E = [
    {id: '1', task: '52 min', gc: '2 min', p: 4},
    {id: '2', task: '49 min', gc: '3 min', p: 6},
    {id: '3', task: '55 min', gc: '11 min', p: 20, hot: true},
    {id: '4', task: '31 min', gc: '9 min', p: 29, dead: true},
    {id: '5', task: '50 min', gc: '2 min', p: 4},
  ];
  return (
    <Segment n={6}>
      <Box>
        <Pop at={a + 4}>
          <Browser h={1060} active={showEnv ? 'Environment' : 'Executors'} at={showEnv ? env : tab}>
            {!showEnv ? (
              <div style={{padding: '16px 18px'}}>
                <div style={{display: 'flex', gap: 12, padding: '0 14px'}}>
                  {['EXECUTOR', 'TASK TIME', 'GC TIME', 'GC %', 'STATUS'].map((h, i) => (
                    <CellTxt key={h} w={[150, 170, 160, 120, 160][i]} size={24} mono color={i >= 2 && i <= 3 && frame >= gc ? OR : MUT}>
                      {h}
                    </CellTxt>
                  ))}
                </div>
                <div style={{display: 'flex', flexDirection: 'column', gap: 10, marginTop: 10}}>
                  {E.map((e, i) => {
                    const hot = e.hot && frame >= ten;
                    const dead = e.dead && frame >= died;
                    return (
                      <div key={e.id} style={{height: 92, borderRadius: 12, border: `${hot || dead ? 3 : 2}px solid ${hot ? CR : dead ? INK : TRACK}`, backgroundColor: dead ? '#E9E2D8' : hot ? T_CR : W, display: 'flex', alignItems: 'center', gap: 12, padding: '0 14px', opacity: prog(frame, tab + 6 + i * 5, 8)}}>
                        <CellTxt w={150} mono>exec {e.id}</CellTxt>
                        <CellTxt w={170} mono color={MUT}>{e.task}</CellTxt>
                        <CellTxt w={160} mono color={frame >= gc ? INK : MUT}>{e.gc}</CellTxt>
                        <CellTxt w={120} mono color={e.p > 10 && frame >= ten ? CR : INK}>
                          {e.p}%
                        </CellTxt>
                        <div style={{width: 160, display: 'flex', alignItems: 'center', gap: 8}}>
                          {dead ? (
                            <span style={{backgroundColor: CR, color: W, borderRadius: 8, padding: '2px 14px', fontFamily: HEAD, fontWeight: 800, fontSize: 30, transform: `scale(${1 + 0.08 * bounce(frame, died)})`, display: 'inline-block'}}>Dead ✕</span>
                          ) : (
                            <>
                              <Spinner size={26} color={TE} />
                              <span style={{fontFamily: HEAD, fontWeight: 700, fontSize: 28, color: TE}}>Active</span>
                            </>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div style={{display: 'flex', gap: 16, marginTop: 22, alignItems: 'center', opacity: prog(frame, ten, 8)}}>
                  <span style={{fontFamily: MONO, fontWeight: 800, fontSize: 32, color: W, backgroundColor: INK, borderRadius: 10, padding: '6px 16px'}}>GC &gt; 10% of task time</span>
                  <span style={{fontSize: 36, color: CR, display: 'inline-block', transform: `translateX(${5 * Math.sin(frame / 6)}px)`}}>→</span>
                  <Big size={38} color={CR} style={{opacity: prog(frame, press, 8)}}>
                    memory pressure
                  </Big>
                </div>
                <div style={{marginTop: 22, opacity: prog(frame, died, 8)}}>
                  <Big size={36} color={INK}>
                    …and here you see which executor <span style={{color: CR}}>died</span>.
                  </Big>
                </div>
              </div>
            ) : (
              <div style={{padding: '18px 20px'}}>
                <div style={{height: 64, borderRadius: 32, border: `2px solid ${INK}`, display: 'flex', alignItems: 'center', gap: 12, padding: '0 22px', fontFamily: MONO, fontSize: 30, color: INK}}>
                  <span>🔍</span>
                  {typed('shuffle.partitions', frame, env + 6, 24)}
                  <Caret color={INK} />
                </div>
                <div style={{marginTop: 24, fontFamily: MONO, fontWeight: 700, fontSize: 24, color: MUT}}>SPARK PROPERTIES</div>
                <div style={{marginTop: 10, height: 100, borderRadius: 12, border: `3px solid ${frame >= no ? CR : INK}`, backgroundColor: frame >= no ? T_CR : W, display: 'flex', alignItems: 'center', padding: '0 20px', opacity: prog(frame, env + 20, 8)}}>
                  <CellTxt w={560} mono size={30}>spark.sql.shuffle.partitions</CellTxt>
                  <CellTxt w={150} mono size={40} color={frame >= no ? CR : INK}>200</CellTxt>
                </div>
                <div style={{marginTop: 30, ...card(), padding: '18px 22px', opacity: prog(frame, cfg, 8)}}>
                  <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 30, color: MUT}}>what you set in the job:</div>
                  <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: INK, marginTop: 6}}>--conf spark.sql.shuffle.partitions=800</div>
                </div>
                <div style={{marginTop: 30, display: 'flex', alignItems: 'center', gap: 20, opacity: prog(frame, applied - 10, 8)}}>
                  <div style={{fontSize: 70, display: 'inline-block', transform: `translateX(${frame < no ? 20 * Math.sin(frame / 6) : 0}px)`}}>🔍</div>
                  <Big size={42} color={INK}>
                    Is your setting actually applied?
                  </Big>
                </div>
                <div style={{marginTop: 24, opacity: prog(frame, no, 8)}}>
                  <span style={{display: 'inline-block', backgroundColor: CR, color: W, border: `2px solid ${INK}`, borderRadius: 10, padding: '6px 20px', fontFamily: HEAD, fontWeight: 800, fontSize: 38, transform: `scale(${1 + 0.06 * pulse(frame, no)})`}}>✕ 800 asked · 200 running</span>
                </div>
              </div>
            )}
          </Browser>
        </Pop>
      </Box>
    </Segment>
  );
};

// ---------- 7. CTA ----------
const Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(7);
  const RECAP = [
    {t: 'Jobs', m: 'which one', at: atW('Jobs', 7)},
    {t: 'Stages', m: 'where', at: atW('Stages', 7)},
    {t: 'Summary', m: 'why', at: atW('Summary', 7)},
  ];
  const glue = atW('Glue', 7);
  const on = atW('चालू', 7);
  const q = atW('आप', 7);
  const comment = atW('Comment', 7);
  const follow = atW('Follow', 7);
  const flip = springAt(frame, on, 10);
  const breathe = frame >= follow + 12 ? 1 + 0.04 * Math.sin((frame - follow) / 5) : 1;
  return (
    <Segment n={7}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <Pop at={a + 4}>
            <div style={{...card(), borderWidth: 3, height: 370, padding: '18px 24px', display: 'flex', flexDirection: 'column', gap: 16}}>
              <Mono size={28} color={MUT} style={{letterSpacing: 0}}>
                REMEMBER
              </Mono>
              {RECAP.map((r, k) => (
                <div key={r.t} style={{display: 'flex', alignItems: 'center', gap: 18, opacity: 0.25 + 0.75 * prog(frame, r.at, 8)}}>
                  <span style={{width: 210, textAlign: 'center', backgroundColor: frame >= r.at ? OR : TRACK, color: W, border: `2px solid ${INK}`, borderRadius: 10, padding: '4px 0', fontFamily: HEAD, fontWeight: 800, fontSize: 38}}>{r.t}</span>
                  <span style={{fontSize: 40, color: OR, display: 'inline-block', transform: `translateX(${frame >= r.at ? 5 * Math.sin(frame / 6 + k) : 0}px)`}}>→</span>
                  <Big size={48} color={INK}>
                    {r.m}
                  </Big>
                </div>
              ))}
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 400, width: 880}}>
          <Ghost show={a + 30} at={glue}>
            <Panel title="Glue job settings" style={{height: 180}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 20, padding: '20px 22px'}}>
                <Big size={40} color={INK}>
                  Spark UI
                </Big>
                <div style={{width: 100, height: 52, borderRadius: 26, border: `2px solid ${INK}`, backgroundColor: flip > 0.5 ? TE : TRACK, position: 'relative', flexShrink: 0}}>
                  <div style={{position: 'absolute', top: 5, left: 5 + 46 * flip, width: 38, height: 38, borderRadius: 19, backgroundColor: W, border: `2px solid ${INK}`}} />
                </div>
                <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: TE, opacity: prog(frame, on, 8)}}>on · logs to S3</span>
              </div>
            </Panel>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 610, width: 880}}>
          <Ghost show={a + 50} at={q}>
            <div style={{...card(OR), borderWidth: 3, height: 310, padding: '18px 24px'}}>
              <Big size={46} color={INK}>
                Which tab do you open first?
              </Big>
              <div style={{display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 16}}>
                {TABS.map((t, k) => (
                  <span key={t} style={{backgroundColor: k % 2 ? T_TE : '#FCE7DA', border: `2px solid ${INK}`, borderRadius: 10, padding: '4px 16px', fontFamily: HEAD, fontWeight: 700, fontSize: 30, color: INK, transform: `translateY(${4 * Math.sin(frame / 8 + k)}px)`, display: 'inline-block'}}>{t}</span>
                ))}
              </div>
              <Big size={36} color={OR} style={{marginTop: 18, opacity: prog(frame, comment, 8)}}>
                Tell me in the comments <span style={{display: 'inline-block', transform: `translateY(${frame >= comment ? 10 * Math.abs(Math.sin((frame - comment) / 7)) : 0}px)`}}>👇</span>
              </Big>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 955, width: 880, display: 'flex', justifyContent: 'center'}}>
          <Ghost show={a + 70} at={follow}>
            <div style={{display: 'flex', alignItems: 'center', gap: 20, backgroundColor: INK, border: `3px solid ${INK}`, boxShadow: `6px 6px 0 ${OR}`, borderRadius: 999, padding: '16px 40px 16px 22px', transform: `scale(${breathe})`}}>
              <LogoMark size={80} bg />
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

export const ReelCqSparkuiHi: React.FC = () => (
  <R.Shell series="" glow={[]} noHook>
    <Page />
    <AbsoluteFill style={{transform: 'translateY(120px)'}}>
      <Hook />
      <Jobs />
      <Stages />
      <Summary />
      <Sql />
      <Execs />
      <Cta />
    </AbsoluteFill>
    <Intro />
  </R.Shell>
);
