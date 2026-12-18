import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {HEAD, MONO} from '../common';
import {CHANNEL, LogoMark} from '../brand';
import data from '../reel-cq-skew-hi.json';
import {Big, Mono, Pop, Stagger, bump, clamp, createReel, prog, springAt, wiggle} from './kit';

/** Curiosity reel · AWS Data · Data skew in Spark (Hinglish audio, English visuals).
 *  Own "Spark notebook" theme: cream graph paper, ink cards with hard offset shadows. */
const R = createReel(data);
const {segFrom, Segment} = R;
export const REELCQ_SKEW_FRAMES = R.FRAMES;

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
const T_VI = '#E9E3FF';
const T_CR = '#F7DCE1';
const PAPER2 = '#F3EADC';
const TRACK = '#E7DDCF';
const GREY = '#B9AE9F';
const SH = `6px 6px 0 ${INK}`;
const GRID_BG: React.CSSProperties = {backgroundColor: BG, backgroundImage: `linear-gradient(${GRID} 1px, transparent 1px), linear-gradient(90deg, ${GRID} 1px, transparent 1px)`, backgroundSize: '40px 40px'};
const card = (border = INK, extra?: React.CSSProperties): React.CSSProperties => ({backgroundColor: W, border: `2px solid ${border}`, borderRadius: 14, boxShadow: SH, boxSizing: 'border-box', ...extra});
const CITY = {
  P: {t: 'Pune', c: OR},
  D: {t: 'Delhi', c: TE},
  M: {t: 'Mumbai', c: VI},
};
type City = keyof typeof CITY;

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

/** Code text with simple syntax colours (strings teal, method calls orange). */
const Code: React.FC<{text: string}> = ({text}) => (
  <>
    {text.split(/("[^"]*"|\.[A-Za-z_]+(?=\())/).map((p, i) => (
      <span key={i} style={{color: p.startsWith('"') ? '#3FC1BF' : p.startsWith('.') ? '#FF8A57' : CREAM}}>
        {p}
      </span>
    ))}
  </>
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
const COVER_BARS = [70, 92, 60, 86, 780, 74, 66, 84];
const SkewBars: React.FC = () => (
  <div style={{...card(), width: 880, padding: '22px 24px', boxSizing: 'border-box'}}>
    {COVER_BARS.map((w, i) => (
      <div key={i} style={{display: 'flex', alignItems: 'center', height: 30}}>
        <div style={{width: w, height: 18, borderRadius: 6, backgroundColor: w > 300 ? CR : TE, border: `2px solid ${INK}`, boxSizing: 'border-box'}} />
      </div>
    ))}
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
      <div style={{fontWeight: 700, fontSize: 108, lineHeight: 1.06, letterSpacing: -2, color: INK, marginTop: 30}}>
        <div>199 tasks done.</div>
        <div>1 task stuck.</div>
        <div style={{color: CR}}>Why?</div>
      </div>
      <div style={{fontWeight: 500, fontSize: 52, color: MUT, marginTop: 18}}>Data skew, and how to fix it</div>
      <div style={{marginTop: 56}}>
        <SkewBars />
      </div>
    </div>
    <div style={{position: 'absolute', left: 80, top: 1450, display: 'flex', alignItems: 'center', gap: 20}}>
      <LogoMark size={76} bg />
      <div style={{fontWeight: 700, fontSize: 40, color: INK}}>{CHANNEL}</div>
    </div>
  </AbsoluteFill>
);

/** 1080×1920 cover still in the Spark notebook theme. */
export const ReelCqSkewCover: React.FC = () => <CoverBody />;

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

/** Slow, non-aliasing pulse 0..1 (period ≈ 27 frames, never a multiple of the 15-frame sample step). */
const pulse = (frame: number, a: number) => (frame < a ? 0 : 0.5 - 0.5 * Math.cos((frame - a) / 4.3));
const HATCH = `repeating-linear-gradient(45deg, ${CR} 0 7px, #F2B33D 7px 14px)`;

/** Floating z's (spacing 28 frames). */
const Zzz: React.FC<{from: number; until?: number; x: number; y: number; color?: string}> = ({from, until = 1e9, x, y, color = GREY}) => {
  const frame = useCurrentFrame();
  if (frame < from || frame > until) return null;
  return (
    <>
      {[0, 1, 2].map((j) => {
        const ph = ((frame - from) / 84 + j / 3) % 1;
        return (
          <div key={j} style={{position: 'absolute', left: x + j * 26, top: y - 60 * ph, opacity: Math.sin(Math.PI * ph)}}>
            <Big size={30 + j * 6} color={color}>
              z
            </Big>
          </div>
        );
      })}
    </>
  );
};

// ---------- 1. Hook: 199/200 done, one task stuck ----------
const STUCK = 137;
const rank = (i: number) => {
  const r = (i * 73) % 200;
  return r < 1 ? r : r - 1;
};
const fmtClock = (s: number) => `${Math.floor(s / 3600)} h ${String(Math.floor((s % 3600) / 60)).padStart(2, '0')} m ${String(s % 60).padStart(2, '0')} s`;
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const glue = atW('Glue', 1);
  const kal = atW('कल', 1);
  const aaj = atW('आज', 1);
  const dat = atW('data', 1);
  const spark = atW('Spark', 1);
  const dosau = atW('दो', 1, 1);
  const nin = atW('निन्यानवे', 1);
  const done = atW('done', 1);
  const bas = atW('बस', 1);
  const atka = atW('अटका', 1);
  const dat2 = atW('data', 1, 1);
  const skew = atW('skew', 1);
  const end = segFrom(2);
  const N = frame < dosau ? 0 : Math.min(199, Math.floor(interpolate(frame, [dosau, nin + 16], [0, 199], clamp)));
  const secs = 2 * 3600 + 3 * 60 + 14 + Math.max(0, Math.floor((frame - aaj) * 2));
  const today = interpolate(frame, [aaj, end], [0.15, 1], clamp);
  const stuckW = interpolate(frame, [atka, end], [60, 600], clamp);
  return (
    <Segment n={1}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <Pop at={glue}>
            <Panel title="Glue job · daily_sales · run history" style={{height: 262}}>
              <div style={{padding: '8px 22px'}}>
                {[
                  {k: 'Yesterday', at: kal},
                  {k: 'Today', at: aaj},
                ].map((r, i) => (
                  <div key={r.k} style={{display: 'flex', alignItems: 'center', gap: 14, height: 96, opacity: prog(frame, r.at, 8)}}>
                    <Big size={34} color={INK} style={{width: 190}}>
                      {r.k}
                    </Big>
                    <div style={{position: 'relative', flex: 1, height: 40, borderRadius: 8, backgroundColor: TRACK, border: `2px solid ${INK}`, overflow: 'hidden', boxSizing: 'border-box'}}>
                      <div style={{width: `${(i ? today : 0.15) * 100}%`, height: '100%', backgroundColor: i ? CR : TE}} />
                    </div>
                    <div style={{width: 290, display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'flex-end'}}>
                      {i ? <Spinner color={CR} size={36} /> : null}
                      <Mono size={30} color={i ? CR : TE} style={{letterSpacing: 0, whiteSpace: 'nowrap'}}>
                        {i ? fmtClock(secs) : '5 min ✓'}
                      </Mono>
                    </div>
                  </div>
                ))}
              </div>
            </Panel>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 284}}>
          <Pop at={dat}>
            <div style={{...card(), boxShadow: `4px 4px 0 ${INK}`, padding: '4px 16px'}}>
              <Mono size={28} color={MUT} style={{letterSpacing: 0}}>
                data: about the same size
              </Mono>
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 356, width: 880}}>
          <Pop at={spark}>
            <Panel title="Spark UI · Stage 3 · groupBy(city)" border={frame >= bas ? CR : INK} style={{height: 556}}>
              <div style={{padding: '12px 20px'}}>
                <div style={{display: 'flex', alignItems: 'center', height: 64, gap: 16}}>
                  <Big size={46} color={INK}>
                    Tasks: <span style={{color: N >= 199 ? TE : INK}}>{N}</span>/200
                  </Big>
                  {frame >= done ? (
                    <Pop at={done}>
                      <div style={{backgroundColor: TE, border: `2px solid ${INK}`, borderRadius: 8, padding: '2px 12px'}}>
                        <Mono size={28} color={W} style={{letterSpacing: 0}}>
                          199 done
                        </Mono>
                      </div>
                    </Pop>
                  ) : null}
                </div>
                <div style={{position: 'relative', height: 300, marginTop: 6}}>
                  {Array.from({length: 200}).map((_, i) => {
                    const stuck = i === STUCK;
                    const on = !stuck && rank(i) < N;
                    const s = stuck && frame >= bas ? 1 + 0.45 * pulse(frame, bas) : 1;
                    return <div key={i} style={{position: 'absolute', left: (i % 20) * 42, top: Math.floor(i / 20) * 30, width: 38, height: 24, borderRadius: 5, backgroundColor: stuck ? (frame >= dosau ? CR : TRACK) : on ? TE : TRACK, border: `2px solid ${INK}`, boxSizing: 'border-box', transform: `scale(${s})`, zIndex: stuck ? 2 : 1}} />;
                  })}
                </div>
                <div style={{display: 'flex', alignItems: 'center', gap: 14, height: 90, opacity: prog(frame, atka - 4, 8)}}>
                  <Mono size={28} color={CR} style={{letterSpacing: 0, width: 150}}>
                    Task 137
                  </Mono>
                  <div style={{position: 'relative', width: stuckW, height: 44, borderRadius: 8, backgroundColor: CR, border: `2px solid ${INK}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', paddingLeft: 14, overflow: 'hidden'}}>
                    {stuckW > 300 ? (
                      <Mono size={26} color={W} style={{letterSpacing: 0, whiteSpace: 'nowrap'}}>
                        still running…
                      </Mono>
                    ) : null}
                  </div>
                  <Spinner color={CR} size={40} />
                </div>
              </div>
            </Panel>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 950, width: 880}}>
          {frame >= dat2 ? (
            <Big size={104} color={INK}>
              <Stagger text="Data" at={dat2} />
              <span style={{display: 'inline-block', color: CR, transform: `scale(${springAt(frame, skew)}) rotate(${wiggle(frame, skew + 4, 5)}deg)`}}>skew</span>
            </Big>
          ) : null}
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 2. Why: one city, one task ----------
const BX = [0, 305, 610];
const BUCKET_Y = 300;
const SRC_X = 422;
const SRC_Y = 168;
const CHIPS = (() => {
  const list: {c: City; b: number; slot: number; t0: number; extra: boolean}[] = [];
  const count = [0, 0, 0];
  const order: City[] = ['P', 'D', 'M'];
  for (let i = 0; i < 18; i++) {
    const c = order[i % 3];
    const b = i % 3;
    list.push({c, b, slot: count[b]++, t0: i * 5, extra: false});
  }
  for (let i = 0; i < 30; i++) list.push({c: 'P', b: 0, slot: count[0]++, t0: i * 4.5, extra: true});
  return list;
})();
const LANES = ['Exec 1', 'Exec 2', 'Exec 3', 'Exec 4', 'Exec 5'];
const Why: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(2);
  const gb = atW('groupBy', 2);
  const sh = atW('shuffle', 2);
  const sale = atW('sale', 2);
  const saath = atW('साठ', 2);
  const pune2 = atW('Pune', 2, 1);
  const das = atW('दस', 2);
  const execs = atW('executors', 2);
  const khali = atW('खाली', 2);
  const job = atW('job', 2);
  const slow = atW('धीमा', 2);
  const end = segFrom(3);
  return (
    <Segment n={2}>
      <Box>
        <Pop at={a}>
          <Big size={64} color={INK}>
            Why it <span style={{color: CR}}>happens</span>
          </Big>
        </Pop>
        {/* shuffle source */}
        <div style={{position: 'absolute', left: 230, top: 92, width: 420}}>
          <Pop at={gb}>
            <div style={{...card(VI), borderWidth: 3, height: 76, backgroundColor: T_VI, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14}}>
              <Big size={34} color={VI}>
                shuffle · groupBy city
              </Big>
              {frame >= gb && frame < execs + 10 ? <Spinner color={VI} size={40} /> : null}
            </div>
          </Pop>
        </div>
        {/* buckets */}
        {(['P', 'D', 'M'] as City[]).map((c, b) => (
          <div key={c} style={{position: 'absolute', left: BX[b], top: BUCKET_Y, width: 270}}>
            <Pop at={sh + b * 4}>
              <div style={{...card(CITY[c].c), borderWidth: 3, height: 330, position: 'relative'}}>
                <div style={{position: 'absolute', left: 14, top: 10}}>
                  <Big size={30} color={INK}>
                    Task · <span style={{color: CITY[c].c}}>{CITY[c].t}</span>
                  </Big>
                </div>
              </div>
            </Pop>
          </div>
        ))}
        {/* chips flying into buckets */}
        {CHIPS.map((ch, i) => {
          const t0 = (ch.extra ? sale : sh + 6) + ch.t0;
          const p = prog(frame, t0, 22);
          if (frame < t0) return null;
          const dx = BX[ch.b] + 12 + (ch.slot % 6) * 42;
          const dy = BUCKET_Y + 330 - 12 - 36 - Math.floor(ch.slot / 6) * 42;
          return <div key={i} style={{position: 'absolute', left: SRC_X + (dx - SRC_X) * p, top: SRC_Y + (dy - SRC_Y) * p, width: 36, height: 36, borderRadius: 6, backgroundColor: CITY[ch.c].c, border: `2px solid ${INK}`, boxSizing: 'border-box', zIndex: 3}} />;
        })}
        <div style={{position: 'absolute', left: 0, top: 210, zIndex: 4}}>
          <Pill at={saath} color={OR} size={32}>
            60% of orders = Pune
          </Pill>
        </div>
        {frame >= das ? (
          <div style={{position: 'absolute', left: 120, top: 360, zIndex: 5, transform: `rotate(-8deg) scale(${springAt(frame, das)})`, backgroundColor: CR, border: `3px solid ${INK}`, borderRadius: 10, padding: '6px 16px', boxShadow: SH}}>
            <Big size={40} color={W}>
              10× bigger
            </Big>
          </div>
        ) : null}
        {frame >= pune2 ? <div style={{position: 'absolute', left: -6, top: BUCKET_Y - 6, width: 282, height: 342, borderRadius: 16, border: `4px solid ${CR}`, opacity: 0.4 + 0.6 * pulse(frame, pune2), boxSizing: 'border-box'}} /> : null}
        {/* executor lanes */}
        {LANES.map((l, i) => {
          const y = 664 + i * 66;
          const pune = i === 0;
          const w = pune ? 670 * interpolate(frame, [execs, end], [0.04, 0.95], clamp) : 670 * 0.12 * prog(frame, execs + i * 4, 30);
          const idle = !pune && frame >= khali;
          return (
            <div key={l} style={{position: 'absolute', left: 0, top: y, width: 880, height: 56, opacity: prog(frame, execs - 6 + i * 3, 8)}}>
              <div style={{position: 'absolute', left: 0, top: 10}}>
                <Mono size={28} color={pune ? CR : idle ? GREY : INK} style={{letterSpacing: 0}}>
                  {l}
                </Mono>
              </div>
              <div style={{position: 'absolute', left: 210, top: 6, width: 670, height: 44, borderRadius: 8, backgroundColor: TRACK, border: `2px solid ${INK}`, boxSizing: 'border-box'}} />
              <div style={{position: 'absolute', left: 210, top: 6, width: Math.max(10, w), height: 44, borderRadius: 8, backgroundColor: pune ? CR : TE, border: `2px solid ${INK}`, boxSizing: 'border-box', overflow: 'hidden', display: 'flex', alignItems: 'center', paddingLeft: 12}}>
                {pune && w > 140 ? (
                  <Mono size={26} color={W} style={{letterSpacing: 0, whiteSpace: 'nowrap'}}>
                    Pune task
                  </Mono>
                ) : null}
              </div>
              {pune ? (
                <div style={{position: 'absolute', left: 210 + w + 8, top: 10}}>
                  <Spinner color={CR} size={36} />
                </div>
              ) : frame >= execs + 34 + i * 4 ? (
                <div style={{position: 'absolute', left: 210 + w + 10, top: 6, display: 'flex', alignItems: 'center', gap: 12}}>
                  <Tick at={execs + 34 + i * 4} size={42} />
                  {idle ? (
                    <Pop at={khali + i * 3}>
                      <div style={{border: `2px solid ${GREY}`, borderRadius: 8, padding: '0 10px', backgroundColor: W}}>
                        <Mono size={26} color={MUT} style={{letterSpacing: 1}}>
                          idle
                        </Mono>
                      </div>
                    </Pop>
                  ) : null}
                </div>
              ) : null}
              {idle ? <Zzz from={khali + i * 7} until={end} x={460} y={0} /> : null}
            </div>
          );
        })}
        <div style={{position: 'absolute', left: 0, top: 1006, width: 880}}>
          <Pop at={job}>
            <div style={{...card(CR), borderWidth: 3, display: 'inline-block', padding: '10px 22px', position: 'relative', overflow: 'hidden'}}>
              <Sweep at={slow} dur={30} color="rgba(194,37,61,0.35)" />
              <Big size={48} color={INK} style={{position: 'relative'}}>
                Job time = <span style={{color: CR}}>slowest task</span>
              </Big>
            </div>
          </Pop>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 3. The damage ----------
const Damage: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(3);
  const slowW = atW('धीमेपन', 3);
  const us = atW('उस', 3);
  const mem = atW('memory', 3);
  const zyada = atW('ज़्यादा', 3);
  const gc = atW('Garbage', 3);
  const spill = atW('spill', 3);
  const oom = atW('out', 3);
  const lost = atW('lost', 3);
  const retry = atW('retry', 3);
  const fasta = atW('फँसता', 3);
  const isLost = frame >= lost;
  const memP = interpolate(frame, [us, zyada + 20], [0.12, 0.97], clamp);
  const tp = (f: number) => interpolate(f, [us, oom + 30], [0, 1], clamp);
  const cur = tp(frame) * 640;
  const gaps = [34, 28, 23, 19, 16, 14, 12, 11, 10, 9, 8, 8, 7, 7, 6, 6];
  const GCS: number[] = [];
  let g = gc;
  for (const d of gaps) {
    GCS.push(g);
    g += d;
  }
  const nGc = GCS.filter((s) => frame >= s && s <= oom + 30).length;
  const att = interpolate(frame, [retry + 6, fasta - 6], [0, 0.62], clamp);
  return (
    <Segment n={3}>
      <Box>
        <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
          <Pop at={a}>
            <Big size={64} color={INK}>
              The <span style={{color: CR}}>damage</span>
            </Big>
          </Pop>
          <Pop at={slowW}>
            <div style={{...card(), boxShadow: `4px 4px 0 ${INK}`, padding: '2px 14px'}}>
              <Mono size={28} color={MUT} style={{letterSpacing: 0}}>
                not just slow
              </Mono>
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 96, width: 880}}>
          <Pop at={a + 6}>
            <Panel
              title="Executor 1 · task 137 (Pune)"
              border={isLost ? CR : INK}
              right={isLost ? <Mono size={28} color={CR}>LOST</Mono> : <Spinner color={CR} size={36} />}
              style={{height: 410, transform: isLost ? `translateX(${wiggle(frame, lost, 6, 20) * 3}px)` : undefined, opacity: isLost ? 0.75 : 1}}
            >
              <div style={{padding: '16px 22px'}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 16, height: 100}}>
                  <Big size={32} color={INK} style={{width: 170}}>
                    Memory
                  </Big>
                  <div style={{position: 'relative', width: 640, height: 48}}>
                    <div style={{position: 'absolute', inset: 0, borderRadius: 8, backgroundColor: TRACK, border: `2px solid ${INK}`}} />
                    <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: Math.min(memP, 0.7) * 640, borderRadius: 8, backgroundColor: TE}} />
                    {memP > 0.7 ? <div style={{position: 'absolute', left: 448, top: 0, bottom: 0, width: (memP - 0.7) * 640, borderRadius: 8, backgroundColor: CR, transform: `translateY(${frame >= mem ? 3 * Math.sin(frame / 1.7) : 0}px)`}} /> : null}
                    <div style={{position: 'absolute', left: 446, top: -12, width: 4, height: 72, backgroundColor: INK}} />
                    <div style={{position: 'absolute', left: 456, top: -38}}>
                      <Mono size={26} color={INK} style={{letterSpacing: 0}}>
                        limit
                      </Mono>
                    </div>
                  </div>
                </div>
                <div style={{display: 'flex', alignItems: 'center', gap: 16, height: 100}}>
                  <Big size={32} color={INK} style={{width: 170}}>
                    Time
                  </Big>
                  <div style={{position: 'relative', width: 640, height: 56, borderRadius: 8, backgroundColor: TRACK, border: `2px solid ${INK}`, overflow: 'hidden', boxSizing: 'border-box'}}>
                    <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: cur, backgroundColor: T_TE}} />
                    {GCS.map((s, i) => {
                      if (frame < s || s > oom + 30) return null;
                      const x = tp(s) * 640;
                      return <div key={i} style={{position: 'absolute', left: x, top: 0, bottom: 0, width: Math.max(0, Math.min(20, cur - x)), background: HATCH}} />;
                    })}
                    <div style={{position: 'absolute', left: cur - 3, top: 0, bottom: 0, width: 6, backgroundColor: INK}} />
                  </div>
                </div>
                <div style={{display: 'flex', alignItems: 'center', gap: 16, height: 90}}>
                  <Pop at={gc}>
                    <div style={{display: 'flex', alignItems: 'center', gap: 10, border: `2px solid ${INK}`, borderRadius: 10, padding: '6px 14px', backgroundColor: W, boxShadow: `4px 4px 0 ${INK}`}}>
                      <div style={{width: 30, height: 30, borderRadius: 6, background: HATCH, border: `2px solid ${INK}`}} />
                      <Mono size={28} color={INK} style={{letterSpacing: 0}}>
                        GC pauses × {nGc}
                      </Mono>
                    </div>
                  </Pop>
                  <Pop at={spill}>
                    <div style={{border: `2px solid ${INK}`, borderRadius: 10, padding: '6px 14px', backgroundColor: T_OR, boxShadow: `4px 4px 0 ${INK}`}}>
                      <Mono size={28} color={INK} style={{letterSpacing: 0}}>
                        💾 spill to disk
                      </Mono>
                    </div>
                  </Pop>
                </div>
              </div>
            </Panel>
          </Pop>
        </div>
        {frame >= mem ? (
          <div style={{position: 'absolute', left: 600, top: 250}}>
            <Pop at={mem}>
              <div style={{backgroundColor: CR, border: `2px solid ${INK}`, borderRadius: 8, padding: '2px 12px'}}>
                <Mono size={26} color={W} style={{letterSpacing: 0}}>
                  data &gt; memory
                </Mono>
              </div>
            </Pop>
          </div>
        ) : null}
        {/* OOM */}
        <div style={{position: 'absolute', left: 0, top: 540, width: 880}}>
          <Pop at={oom}>
            <div style={{...card(CR), borderWidth: 4, backgroundColor: T_CR, padding: '16px 24px', transform: `rotate(${wiggle(frame, oom + 4, 2)}deg)`}}>
              <Big size={48} color={CR}>
                OutOfMemoryError
              </Big>
              <Big size={38} color={INK} style={{marginTop: 6, opacity: prog(frame, lost, 8)}}>
                ✗ executor lost
              </Big>
            </div>
          </Pop>
        </div>
        {/* retry */}
        <div style={{position: 'absolute', left: 0, top: 730, width: 880, opacity: prog(frame, retry - 4, 8)}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
            <Big size={56} color={OR} style={{transform: `rotate(${frame >= retry ? (frame - retry) * 9 : 0}deg)`}}>
              ↻
            </Big>
            <Big size={40} color={INK}>
              Job retries…
            </Big>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 34}}>
            <Mono size={28} color={INK} style={{letterSpacing: 0, width: 160}}>
              Attempt 2
            </Mono>
            <div style={{position: 'relative', width: 700, height: 50, borderRadius: 8, backgroundColor: TRACK, border: `2px solid ${INK}`, boxSizing: 'border-box'}}>
              <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: att * 696, borderRadius: 6, backgroundColor: TE}} />
              <div style={{position: 'absolute', left: 0.62 * 696 - 2, top: -16, width: 4, height: 78, background: `repeating-linear-gradient(${CR} 0 8px, transparent 8px 14px)`}} />
              {att >= 0.6 ? <div style={{position: 'absolute', left: 0.62 * 696 - 22, top: 3, width: 40, height: 40, borderRadius: 20, backgroundColor: CR, border: `2px solid ${INK}`, transform: `scale(${0.8 + 0.5 * pulse(frame, fasta - 6)})`}} /> : null}
            </div>
          </div>
          <div style={{position: 'absolute', left: 160 + 16 + 0.62 * 696 - 80, top: 156}}>
            <Mono size={26} color={CR} style={{letterSpacing: 0}}>
              stuck point
            </Mono>
          </div>
          <Pop at={fasta} style={{marginTop: 70}}>
            <Big size={46} color={CR}>
              retry → stuck again
            </Big>
          </Pop>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 4. Spot it ----------
const Spot: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(4);
  const spark = atW('Spark', 4);
  const stage = atW('stage', 4);
  const dur = atW('duration', 4);
  const median = atW('Median', 4);
  const max = atW('max', 4);
  const minute = atW('मिनट', 4);
  const sh = atW('shuffle', 4);
  const rd = atW('read', 4);
  const sau = atW('सौ', 4);
  const yahi = atW('यही', 4);
  const culprit = atW('culprit', 4);
  const nul = atW('null', 4);
  const lakhon = atW('लाखों', 4);
  const ekTask = atW('task', 4, 2);
  const end = segFrom(5);
  const rowsM = 2.4 * prog(frame, lakhon, 44);
  const cols = [280, 170, 200, 210];
  const cell = (txt: string, at: number, w: number, hot?: number) => (
    <div style={{width: w, height: 70, display: 'flex', alignItems: 'center', paddingLeft: 12, opacity: prog(frame, at, 8), boxSizing: 'border-box'}}>
      <div style={{padding: '2px 10px', borderRadius: 8, backgroundColor: hot !== undefined && frame >= hot ? `rgba(194,37,61,${0.25 + 0.75 * pulse(frame, hot)})` : undefined, color: hot !== undefined && frame >= hot ? W : INK}}>{txt}</div>
    </div>
  );
  return (
    <Segment n={4}>
      <Box>
        <Pop at={a}>
          <Big size={64} color={INK}>
            How to <span style={{color: OR}}>spot it</span>
          </Big>
        </Pop>
        <div style={{position: 'absolute', left: 0, top: 96, width: 880}}>
          <Pop at={spark}>
            <Panel title="Spark UI › Stage 3 › Summary metrics for tasks" style={{height: 390}}>
              <div style={{display: 'flex', height: 58, alignItems: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 28, color: MUT, borderBottom: `2px solid ${TRACK}`, opacity: prog(frame, stage, 8)}}>
                {['Metric', 'Min', 'Median', 'Max'].map((h, i) => (
                  <div key={h} style={{width: cols[i], paddingLeft: 22}}>
                    {h}
                  </div>
                ))}
              </div>
              {[
                {m: 'Duration', at: dur, v: ['8 s', '10 s', '20 min'], t: [dur + 4, median, max]},
                {m: 'Shuffle read', at: sh, v: ['40 MB', '50 MB', '5 GB'], t: [sh + 4, rd, sau]},
              ].map((r) => (
                <div key={r.m} style={{display: 'flex', alignItems: 'center', height: 86, fontFamily: MONO, fontWeight: 600, fontSize: 32, color: INK, borderBottom: `2px solid ${TRACK}`, paddingLeft: 10}}>
                  {cell(r.m, r.at, cols[0])}
                  {cell(r.v[0], r.t[0], cols[1])}
                  {cell(r.v[1], r.t[1], cols[2])}
                  {cell(r.v[2], r.t[2], cols[3], r.t[2] + 4)}
                </div>
              ))}
              <div style={{display: 'flex', gap: 16, padding: '16px 20px'}}>
                <Pop at={minute}>
                  <div style={{border: `2px solid ${CR}`, borderRadius: 10, padding: '4px 14px', backgroundColor: T_CR}}>
                    <Mono size={28} color={CR} style={{letterSpacing: 0}}>
                      max ÷ median = 120×
                    </Mono>
                  </div>
                </Pop>
                <Pop at={sau + 6}>
                  <div style={{border: `2px solid ${CR}`, borderRadius: 10, padding: '4px 14px', backgroundColor: T_CR}}>
                    <Mono size={28} color={CR} style={{letterSpacing: 0}}>
                      100× shuffle read
                    </Mono>
                  </div>
                </Pop>
              </div>
            </Panel>
          </Pop>
        </div>
        {frame >= yahi ? (
          <div style={{position: 'absolute', left: 620, top: -14, zIndex: 5, transform: `rotate(-10deg) scale(${springAt(frame, yahi)})`, border: `4px solid ${CR}`, borderRadius: 12, padding: '4px 18px', backgroundColor: W}}>
            <Big size={56} color={CR}>
              = SKEW
            </Big>
          </div>
        ) : null}
        {/* task duration bars */}
        <div style={{position: 'absolute', left: 0, top: 510, width: 880, opacity: prog(frame, stage, 8)}}>
          <Mono size={28} color={MUT} style={{letterSpacing: 0}}>
            task durations
          </Mono>
          {[70, 90, -1, 60, 80, 75].map((w, i) => (
            <div key={i} style={{marginTop: 8, width: w < 0 ? interpolate(frame, [stage, yahi], [40, 860], clamp) : w, height: 20, borderRadius: 6, backgroundColor: w < 0 ? CR : TE, border: `2px solid ${INK}`, boxSizing: 'border-box'}} />
          ))}
        </div>
        {/* null keys */}
        <div style={{position: 'absolute', left: 0, top: 740, width: 880}}>
          <Pop at={culprit}>
            <Panel title="Hidden culprit: null keys" border={frame >= nul ? CR : INK} style={{height: 290}}>
              <div style={{position: 'relative', height: 230}}>
                <div style={{position: 'absolute', left: 22, top: 36, opacity: prog(frame, nul, 8)}}>
                  <div style={{backgroundColor: INK, borderRadius: 10, padding: '8px 16px', fontFamily: MONO, fontWeight: 600, fontSize: 32, color: CREAM}}>
                    city = <span style={{color: '#FF8A57'}}>null</span>
                  </div>
                  <Big size={42} color={CR} style={{marginTop: 18, opacity: prog(frame, lakhon, 8)}}>
                    × {rowsM.toFixed(1)} M rows
                  </Big>
                </div>
                <Packets x1={300} y1={70} x2={600} y2={110} from={lakhon} until={end} color={GREY} n={3} size={26} square />
                <div style={{position: 'absolute', left: 610, top: 30, width: 240}}>
                  <Pop at={lakhon + 6}>
                    <div style={{...card(CR), borderWidth: 3, padding: '12px 16px'}}>
                      <Big size={34} color={INK}>
                        Task 0
                      </Big>
                      <div style={{marginTop: 10, height: 26, borderRadius: 6, backgroundColor: TRACK, border: `2px solid ${INK}`, overflow: 'hidden'}}>
                        <div style={{width: `${interpolate(frame, [lakhon + 6, end], [5, 100], clamp)}%`, height: '100%', backgroundColor: CR}} />
                      </div>
                    </div>
                  </Pop>
                </div>
                <div style={{position: 'absolute', left: 560, top: 170}}>
                  <Pop at={ekTask}>
                    <Big size={36} color={CR}>
                      all → one task
                    </Big>
                  </Pop>
                </div>
              </div>
            </Panel>
          </Pop>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 5. Fix 1: AQE + broadcast ----------
const AQE1 = 'spark.sql.adaptive.enabled = true';
const AQE2 = 'spark.sql.adaptive.skewJoin.enabled = true';
const FixAqe: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(5);
  const pehla = atW('पहला', 5);
  const aW = atW('A', 5);
  const adaptive = atW('adaptive', 5);
  const spark3 = atW('Spark', 5);
  const def = atW('default', 5);
  const glue = atW('Glue', 5);
  const baad = atW('बाद', 5);
  const join = atW('Join', 5);
  const bada = atW('बड़ा', 5);
  const chhote = atW('छोटे', 5);
  const bant = atW('बाँट', 5);
  const dusra = atW('दूसरा', 5);
  const bc = atW('broadcast', 5);
  const table = atW('table', 5);
  const copy = atW('copy', 5);
  const bhej = atW('भेज', 5);
  const shuf = atW('Shuffle', 5);
  const skew = atW('skew', 5);
  const end = segFrom(6);
  const t1 = typed(AQE1, frame, aW, 32);
  const t2 = typed(AQE2, frame, adaptive, 38);
  const blockO = 1 - prog(frame, bant + 20, 14);
  return (
    <Segment n={5}>
      <Box>
        <Pop at={a}>
          <Big size={62} color={INK}>
            Fix 1: <span style={{color: TE}}>AQE</span>
            {frame >= dusra ? <span style={{color: VI}}> + broadcast</span> : null}
          </Big>
        </Pop>
        <div style={{position: 'absolute', left: 0, top: 92, width: 880}}>
          <Pop at={pehla}>
            <CodeCard title="spark config" style={{height: 196}}>
              <div style={{padding: '16px 22px', fontFamily: MONO, fontWeight: 600, fontSize: 29, lineHeight: 1.75}}>
                {[
                  [t1, AQE1, aW],
                  [t2, AQE2, adaptive],
                ].map(([t, full, at], i) => (
                  <div key={i} style={{whiteSpace: 'nowrap', minHeight: 50}}>
                    <Code text={t as string} />
                    {frame >= (at as number) && (t as string).length < (full as string).length ? <Caret /> : null}
                  </div>
                ))}
              </div>
            </CodeCard>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 310, width: 880, display: 'flex', alignItems: 'center', gap: 14}}>
          <Mono size={28} color={MUT} style={{letterSpacing: 0, opacity: prog(frame, adaptive, 8)}}>
            Adaptive Query Execution
          </Mono>
        </div>
        <div style={{position: 'absolute', left: 0, top: 360, width: 880, display: 'flex', gap: 14}}>
          {[
            {t: 'Spark 3', at: spark3},
            {t: 'default on', at: def},
            {t: 'Glue 3.0+', at: glue},
          ].map((c) => (
            <Pop key={c.t} at={c.at}>
              <div style={{...card(TE), borderWidth: 3, boxShadow: `4px 4px 0 ${INK}`, backgroundColor: T_TE, padding: '4px 16px'}}>
                <Big size={32} color={INK}>
                  {c.t}
                </Big>
              </div>
            </Pop>
          ))}
        </div>
        {/* skewed join partition splits */}
        <div style={{position: 'absolute', left: 0, top: 466, width: 360, height: 212, opacity: blockO}}>
          <Pop at={join}>
            <div style={{...card(), height: 212, backgroundColor: CR, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 20px', transform: `scale(${1 + 0.1 * bump(frame, bada, 18)})`}}>
              <Big size={34} color={W}>
                join partition
              </Big>
              <Big size={44} color={W}>
                Pune · huge
              </Big>
            </div>
          </Pop>
        </div>
        {[0, 1, 2, 3].map((i) => {
          const t0 = bant + i * 5;
          const p = prog(frame, t0, 20);
          const land = t0 + 20;
          const fill = interpolate(frame, [land, land + 80], [0, 1], clamp);
          return (
            <React.Fragment key={i}>
              <div style={{position: 'absolute', left: 500, top: 458 + i * 58, width: 380}}>
                <Pop at={baad + i * 4}>
                  <div style={{...card(), boxShadow: `4px 4px 0 ${INK}`, height: 50, display: 'flex', alignItems: 'center', gap: 12, padding: '0 12px'}}>
                    <Mono size={26} color={INK} style={{letterSpacing: 0, width: 52}}>
                      E{i + 1}
                    </Mono>
                    <div style={{position: 'relative', flex: 1, height: 26, borderRadius: 6, backgroundColor: TRACK, overflow: 'hidden'}}>
                      {frame >= land ? <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${fill * 100}%`, backgroundColor: TE}} /> : null}
                    </div>
                  </div>
                </Pop>
              </div>
              {frame >= t0 && frame < land + 2 ? <div style={{position: 'absolute', left: 10 + (600 - 10) * p, top: 480 + i * 46 + (462 + i * 58 - 480 - i * 46) * p, width: 340 - 220 * p, height: 40, borderRadius: 8, backgroundColor: CR, border: `2px solid ${INK}`, boxSizing: 'border-box', zIndex: 3}} /> : null}
            </React.Fragment>
          );
        })}
        <div style={{position: 'absolute', left: 0, top: 700}}>
          <Pop at={chhote}>
            <div style={{border: `2px solid ${INK}`, borderRadius: 10, padding: '4px 14px', backgroundColor: W, boxShadow: `4px 4px 0 ${INK}`}}>
              <Mono size={28} color={INK} style={{letterSpacing: 0}}>
                AQE splits big <b>join</b> partitions → joins only
              </Mono>
            </div>
          </Pop>
        </div>
        {/* broadcast */}
        <div style={{position: 'absolute', left: 0, top: 790, width: 880}}>
          <Pop at={bc}>
            <Big size={40} color={VI}>
              Broadcast join
            </Big>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 860, width: 250}}>
          <Pop at={table}>
            <div style={{...card(VI), borderWidth: 3, height: 110, backgroundColor: T_VI, padding: '12px 16px'}}>
              <Big size={34} color={INK}>
                cities
              </Big>
              <Mono size={28} color={VI} style={{letterSpacing: 0}}>
                small · 2 MB
              </Mono>
            </div>
          </Pop>
        </div>
        {[0, 1, 2, 3].map((i) => {
          const x = 330 + i * 140;
          const t0 = copy + i * 6;
          const p = prog(frame, t0, 18);
          return (
            <React.Fragment key={i}>
              <div style={{position: 'absolute', left: x, top: 876, width: 120}}>
                <Pop at={bc + 10 + i * 3}>
                  <div style={{...card(), boxShadow: `4px 4px 0 ${INK}`, height: 90, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
                    <Mono size={26} color={INK} style={{letterSpacing: 0}}>
                      E{i + 1}
                    </Mono>
                    {frame >= t0 + 18 ? <div style={{width: 60, height: 18, borderRadius: 4, backgroundColor: VI, marginTop: 6}} /> : null}
                  </div>
                </Pop>
              </div>
              {frame >= t0 && frame < t0 + 18 ? <div style={{position: 'absolute', left: 200 + (x + 30 - 200) * p, top: 900, width: 60, height: 18, borderRadius: 4, backgroundColor: VI, zIndex: 3}} /> : null}
              <Packets x1={250} y1={858} x2={x + 60} y2={858} from={bhej + i * 7} until={end} color={VI} n={2} size={18} />
            </React.Fragment>
          );
        })}
        <div style={{position: 'absolute', left: 0, top: 1000, width: 880}}>
          <Pop at={shuf}>
            <Big size={42} color={INK}>
              no shuffle → <span style={{color: TE, display: 'inline-block', transform: `scale(${1 + 0.2 * bump(frame, skew, 18)})`}}>no skew</span>
            </Big>
          </Pop>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 6. Fix 2: salting ----------
const SALT1 = '.withColumn("salt", (rand()*10).cast("int"))';
const SALT2 = '.groupBy("city", "salt").sum("amount")';
const SHARE = 0.32;
const FixSalt: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(6);
  const aW = atW('A', 6);
  const salting = atW('salting', 6);
  const pune = atW('Pune', 6);
  const random = atW('random', 6);
  const zero = atW('zero', 6);
  const one = atW('one', 6);
  const nine = atW('nine', 6);
  const bant = atW('बँट', 6);
  const pehle = atW('पहले', 6);
  const sum = atW('sum', 6);
  const hatakar = atW('हटाकर', 6);
  const final = atW('आख़िरी', 6);
  const saath = atW('साथ', 6, 1);
  const job = atW('job', 6);
  const panch = atW('पाँच', 6);
  const t1 = typed(SALT1, frame, random, 30);
  const t2 = typed(SALT2, frame, pehle, 30);
  const tileAt = (k: number) => (k === 0 ? zero : k === 1 ? one : k === 9 ? nine : one + 3 + (k - 2) * 3);
  const redistrib = interpolate(frame, [zero, bant + 10], [0, 1], clamp);
  const fill = interpolate(frame, [sum, saath - 4], [0, 1], clamp);
  const p0 = interpolate(frame, [a, zero], [0.35, 0.97], clamp);
  return (
    <Segment n={6}>
      <Box>
        <Pop at={a}>
          <Big size={62} color={INK}>
            {frame >= salting ? (
              <>
                Fix 2: <span style={{color: OR}}>salting</span>
              </>
            ) : (
              <>
                But <span style={{color: CR}}>groupBy</span>?
              </>
            )}
          </Big>
        </Pop>
        <div style={{position: 'absolute', left: 0, top: 84}}>
          <Pop at={aW}>
            <div style={{border: `2px solid ${CR}`, borderRadius: 10, padding: '2px 14px', backgroundColor: T_CR}}>
              <Mono size={28} color={CR} style={{letterSpacing: 0}}>
                AQE doesn&apos;t help groupBy
              </Mono>
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 150, width: 880}}>
          <Pop at={salting}>
            <CodeCard title="salting.py" style={{height: 180}}>
              <div style={{padding: '14px 20px', fontFamily: MONO, fontWeight: 600, fontSize: 27, lineHeight: 1.7}}>
                {[
                  [t1, SALT1, random],
                  [t2, SALT2, pehle],
                ].map(([t, full, at], i) => (
                  <div key={i} style={{whiteSpace: 'nowrap', minHeight: 46}}>
                    <Code text={t as string} />
                    {frame >= (at as number) && (t as string).length < (full as string).length ? <Caret /> : null}
                  </div>
                ))}
              </div>
            </CodeCard>
          </Pop>
        </div>
        {/* key tiles */}
        <div style={{position: 'absolute', left: 0, top: 352, width: 880, height: 140}}>
          <div style={{position: 'absolute', left: 0, top: 30, width: 880, opacity: prog(frame, pune, 8) * (1 - prog(frame, zero, 10))}}>
            <div style={{...card(), backgroundColor: OR, height: 70, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <Big size={40} color={W}>
                key: Pune (hot)
              </Big>
            </div>
          </div>
          {Array.from({length: 10}).map((_, k) => (
            <div key={k} style={{position: 'absolute', left: (k % 5) * 178, top: Math.floor(k / 5) * 72, width: 164}}>
              <Pop at={tileAt(k)}>
                <div style={{...card(), boxShadow: `4px 4px 0 ${INK}`, backgroundColor: OR, height: 60, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <Big size={30} color={W}>
                    Pune_{k}
                  </Big>
                </div>
              </Pop>
            </div>
          ))}
        </div>
        {/* lanes */}
        {Array.from({length: 10}).map((_, i) => {
          const y = 516 + i * 34;
          const before = i === 0 ? p0 : 0;
          const w = before * (1 - redistrib) + SHARE * redistrib;
          const done = frame >= saath + i * 2;
          return (
            <div key={i} style={{position: 'absolute', left: 0, top: y, width: 880, height: 30, opacity: prog(frame, a + 4 + i * 2, 8)}}>
              <div style={{position: 'absolute', left: 0, top: 0}}>
                <Mono size={26} color={INK} style={{letterSpacing: 0}}>
                  E{i + 1}
                </Mono>
              </div>
              <div style={{position: 'absolute', left: 80, top: 3, width: 720, height: 24, borderRadius: 6, backgroundColor: TRACK}} />
              <div style={{position: 'absolute', left: 80, top: 3, width: 720 * w, height: 24, borderRadius: 6, backgroundColor: i === 0 && redistrib < 0.5 ? CR : T_OR, border: `2px solid ${INK}`, boxSizing: 'border-box', overflow: 'hidden'}}>
                <div style={{width: `${fill * 100}%`, height: '100%', backgroundColor: TE}} />
              </div>
              {i === 0 && frame < zero ? (
                <div style={{position: 'absolute', left: 80 + 720 * w + 6, top: 0}}>
                  <Spinner color={CR} size={30} />
                </div>
              ) : null}
              {done ? (
                <div style={{position: 'absolute', left: 80 + 720 * SHARE + 12, top: -6}}>
                  <Tick at={saath + i * 2} size={36} />
                </div>
              ) : null}
            </div>
          );
        })}
        <div style={{position: 'absolute', left: 0, top: 876, width: 880}}>
          <Pop at={pehle}>
            <Big size={36} color={INK}>
              <span style={{color: TE}}>1</span> · partial sum per salted key
            </Big>
          </Pop>
          <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 10}}>
            <Pop at={hatakar}>
              <Big size={36} color={INK}>
                <span style={{color: TE}}>2</span> · drop salt → final sum
              </Big>
            </Pop>
            <Pop at={final}>
              <div style={{backgroundColor: OR, border: `2px solid ${INK}`, borderRadius: 10, padding: '2px 14px', boxShadow: `4px 4px 0 ${INK}`}}>
                <Big size={32} color={W}>
                  Σ Pune
                </Big>
              </div>
            </Pop>
          </div>
        </div>
        <div style={{position: 'absolute', left: 0, top: 1000, width: 880}}>
          <Pop at={job}>
            <div style={{...card(frame >= panch ? TE : INK), borderWidth: 3, display: 'inline-flex', alignItems: 'center', gap: 18, padding: '10px 22px'}}>
              <Big size={36} color={INK}>
                Glue job · today:
              </Big>
              <Mono size={34} color={CR} style={{letterSpacing: 0, textDecoration: frame >= panch ? 'line-through' : undefined, opacity: frame >= panch ? 0.6 : 1}}>
                2 h 03 m
              </Mono>
              {frame >= panch ? (
                <Pop at={panch}>
                  <Big size={40} color={TE}>
                    5 min ✓
                  </Big>
                </Pop>
              ) : null}
            </div>
          </Pop>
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
  const aap = atW('आपके', 7);
  const hot = atW('hot', 7);
  const comment = atW('Comment', 7);
  const batao = atW('बताइए', 7);
  const follow = atW('Follow', 7);
  const breathe = frame >= follow + 12 ? 1 + 0.04 * Math.sin((frame - follow) / 5) : 1;
  const longW = interpolate(frame, [a, aap + 60], [40, 480], clamp);
  return (
    <Segment n={7}>
      <Box>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center'}}>
          <Pop at={a + 2}>
            <div style={{...card(CR), borderWidth: 3, padding: '18px 30px', position: 'relative', overflow: 'hidden'}}>
              <Sweep at={dhima} dur={30} color="rgba(194,37,61,0.3)" />
              <Big size={50} color={INK} style={{position: 'relative'}}>
                Job speed = <span style={{color: CR}}>slowest task</span>
              </Big>
              <div style={{position: 'relative', display: 'flex', alignItems: 'center', gap: 10, marginTop: 14}}>
                {[40, 46, 38, -1, 44, 40].map((w, i) => (
                  <div key={i} style={{width: w < 0 ? longW : w, height: 26, borderRadius: 6, backgroundColor: w < 0 ? CR : TE, border: `2px solid ${INK}`, boxSizing: 'border-box'}} />
                ))}
              </div>
            </div>
          </Pop>
          <Pop at={aap - 6} style={{marginTop: 46}}>
            <div style={{...card(OR), borderWidth: 4, padding: '30px 34px', position: 'relative', overflow: 'hidden'}}>
              <Sweep at={batao} dur={34} />
              <Big size={58} color={INK} style={{position: 'relative'}}>
                <Stagger text="What's the hottest key in your data?" at={aap} gap={7} color={(w) => (w === 'hottest' && frame >= hot ? CR : undefined)} />
              </Big>
              <div style={{position: 'relative', marginTop: 20, opacity: prog(frame, comment - 4, 10), transform: `translateY(${(1 - prog(frame, comment - 4, 12)) * 20}px)`}}>
                <Big size={48} color={OR}>
                  Tell me in the comments <span style={{display: 'inline-block', transform: `translateY(${frame >= comment ? 16 * Math.abs(Math.sin((frame - comment) / 7)) : 0}px)`}}>👇</span>
                </Big>
              </div>
            </div>
          </Pop>
          <Pop at={hot + 6} style={{marginTop: 34}}>
            <LogoMark size={150} bg grow={prog(frame, hot + 8, 90)} />
          </Pop>
          <Pop at={comment - 10} style={{marginTop: 24}}>
            <Big size={64} color={INK}>
              {CHANNEL}
            </Big>
            <Big size={48} color={MUT} style={{marginTop: 10}}>
              AWS Data · Spark
            </Big>
          </Pop>
          <Pop at={follow} style={{marginTop: 34}}>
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

export const ReelCqSkewHi: React.FC = () => (
  <R.Shell series="AWS DATA · SPARK" glow={[]} noHook>
    <Page />
    <AbsoluteFill style={{transform: 'translateY(120px)'}}>
      <Hook />
      <Why />
      <Damage />
      <Spot />
      <FixAqe />
      <FixSalt />
      <Cta />
    </AbsoluteFill>
    <Intro />
  </R.Shell>
);
