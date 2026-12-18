import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {HEAD, MONO} from '../common';
import {CHANNEL, LogoMark} from '../brand';
import data from '../reel-cq-timetravel-hi.json';
import {Big, Mono, Pop, Stagger, clamp, createReel, prog, springAt, wiggle} from './kit';

/** Curiosity reel · AWS Data · Iceberg time travel and rollback (Hinglish audio, English visuals).
 *  Own "Ice" theme: icy blue-white strata, white cards with soft layered shadows, translucent ice slabs. */
const R = createReel(data);
const {segFrom, Segment} = R;
export const REELCQ_TIMETRAVEL_FRAMES = R.FRAMES;

// ---------- Theme: Ice ----------
const BG = '#F3F8FC';
const BG2 = '#E6F0F8';
const DEEP = '#0B4F8A'; // glacier deep: top rule, series pill
const NAVY = '#12263F'; // ink
const GB = '#1F7AE0'; // glacier blue
const CY = '#0FA3B1'; // teal-cyan
const AQ = '#7FD3E6'; // aqua highlight
const CO = '#E4572E'; // coral: half-written / wrong
const GR = '#2E9E6A'; // success
const MUT = '#5B7089';
const LINE = '#C9DCEC';
const W = '#FFFFFF';
const T_GB = '#E4F0FC';
const T_CO = '#FCE6DF';
const T_GR = '#DFF2E8';
const TRACK = '#E1EBF4';
const GREY = '#A9B9C9';
const SHADOW = '0 1px 2px rgba(18,38,63,0.06), 0 8px 18px rgba(18,38,63,0.10), 0 22px 40px rgba(18,38,63,0.07)';
const PAGE_BG: React.CSSProperties = {
  background: `radial-gradient(ellipse at 20% 12%, rgba(127,211,230,0.18), transparent 45%), radial-gradient(ellipse at 85% 70%, rgba(31,122,224,0.08), transparent 50%), repeating-linear-gradient(180deg, transparent 0 62px, rgba(31,122,224,0.055) 62px 64px), linear-gradient(180deg, ${BG} 0%, ${BG2} 100%)`,
};
const card = (border = LINE, extra?: React.CSSProperties): React.CSSProperties => ({backgroundColor: W, border: `1.5px solid ${border}`, borderRadius: 18, boxShadow: SHADOW, boxSizing: 'border-box', ...extra});

/** Start frame of the nth (0-based) word in segment `seg` that equals `word` (punctuation ignored). */
const atW = (word: string, seg: number, nth = 0) => {
  const ws = data.words.filter((w) => w.seg === seg && w.t.replace(/[।,:?.!]/g, '') === word);
  if (!ws[nth]) throw new Error(`word "${word}" #${nth} not found in segment ${seg}`);
  return Math.round(ws[nth].s * 30);
};
const typed = (text: string, frame: number, a: number, cps = 30) => text.slice(0, Math.max(0, Math.floor(((frame - a) / 30) * cps)));
/** Slow, non-aliasing pulse 0..1 (period ≈ 27 frames). */
const pulse = (frame: number, a: number) => (frame < a ? 0 : 0.5 - 0.5 * Math.cos((frame - a) / 4.3));

// ---------- Small parts ----------
const Spinner: React.FC<{color?: string; size?: number}> = ({color = GB, size = 30}) => {
  const frame = useCurrentFrame();
  return <div style={{width: size, height: size, borderRadius: size / 2, border: `${Math.max(5, Math.round(size / 5))}px solid ${TRACK}`, borderTopColor: color, borderRightColor: color, boxSizing: 'border-box', transform: `rotate(${frame * 9}deg)`, flexShrink: 0}} />;
};

const Tick: React.FC<{at: number; size?: number; color?: string; mark?: string}> = ({at: a, size = 48, color = GR, mark = '✓'}) => {
  const frame = useCurrentFrame();
  const s = springAt(frame, a, 9);
  return (
    <div style={{width: size, height: size, borderRadius: size / 2, backgroundColor: color, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${s})`, opacity: Math.min(1, s * 2), flexShrink: 0, boxShadow: '0 4px 10px rgba(18,38,63,0.18)'}}>
      <Big size={size * 0.56} color={W}>
        {mark}
      </Big>
    </div>
  );
};

/** Rounded label pill (glacier blue by default). */
const Chip: React.FC<{color?: string; ink?: string; size?: number; mono?: boolean; style?: React.CSSProperties; children: React.ReactNode}> = ({color = GB, ink = W, size = 28, mono, style, children}) => (
  <div style={{display: 'inline-block', backgroundColor: color, color: ink, borderRadius: 999, padding: '6px 20px', fontFamily: mono ? MONO : HEAD, fontWeight: mono ? 600 : 700, fontSize: size, whiteSpace: 'nowrap', boxShadow: '0 4px 12px rgba(18,38,63,0.12)', ...style}}>{children}</div>
);

const Panel: React.FC<{title: React.ReactNode; right?: React.ReactNode; border?: string; style?: React.CSSProperties; children: React.ReactNode}> = ({title, right, border = LINE, style, children}) => (
  <div style={{...card(border), overflow: 'hidden', position: 'relative', ...style}}>
    <div style={{height: 56, backgroundColor: T_GB, borderBottom: `1.5px solid ${LINE}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 18px'}}>
      <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 26, color: NAVY, whiteSpace: 'nowrap'}}>{title}</div>
      {right}
    </div>
    {children}
  </div>
);

/** Translucent ice slab: a stack of offset frosted layers with a label tab on its top edge. */
const Slab: React.FC<{tag?: string; color?: string; ghost?: boolean; style?: React.CSSProperties; children: React.ReactNode}> = ({tag, color = GB, ghost, style, children}) => (
  <div style={{position: 'relative', ...style}}>
    {[2, 1].map((k) => (
      <div key={k} style={{position: 'absolute', inset: 0, transform: `translate(${k * 9}px, ${k * 9}px)`, borderRadius: 18, backgroundColor: `rgba(127,211,230,${0.16 + 0.06 * (2 - k)})`, border: `1.5px solid rgba(31,122,224,0.16)`, opacity: ghost ? 0.4 : 1}} />
    ))}
    <div style={{position: 'absolute', inset: 0, borderRadius: 18, backgroundColor: ghost ? 'rgba(255,255,255,0.55)' : 'rgba(255,255,255,0.93)', border: `${ghost ? '2px dashed' : '2px solid'} ${ghost ? GREY : color}`, boxShadow: ghost ? 'none' : SHADOW, boxSizing: 'border-box', overflow: 'hidden', padding: '20px 22px 14px'}}>{children}</div>
    {tag ? (
      <div style={{position: 'absolute', left: 22, top: -19, backgroundColor: ghost ? GREY : color, color: W, borderRadius: 999, padding: '3px 16px', fontFamily: MONO, fontWeight: 600, fontSize: 26, letterSpacing: 1, whiteSpace: 'nowrap'}}>{tag}</div>
    ) : null}
  </div>
);

type FS = 'done' | 'loading' | 'partial' | 'orphan' | 'ghost' | 'skip' | 'hot';
const FileTile: React.FC<{name: string; sub?: string; state?: FS; w: number; h: number; style?: React.CSSProperties; badge?: React.ReactNode}> = ({name, sub, state = 'done', w, h, style, badge}) => {
  const dashed = state === 'loading' || state === 'partial' || state === 'ghost';
  const strip = state === 'partial' || state === 'orphan' ? CO : state === 'loading' || state === 'ghost' ? GREY : state === 'hot' ? GB : CY;
  const border = state === 'hot' ? GB : state === 'partial' || state === 'orphan' ? CO : dashed ? GREY : LINE;
  return (
    <div style={{position: 'relative', width: w, height: h, borderRadius: 14, backgroundColor: state === 'orphan' ? T_CO : state === 'hot' ? T_GB : dashed ? 'rgba(255,255,255,0.6)' : W, border: `${state === 'hot' ? 3 : 2}px ${dashed ? 'dashed' : 'solid'} ${border}`, boxShadow: state === 'hot' ? '0 0 0 6px rgba(31,122,224,0.18), 0 8px 18px rgba(18,38,63,0.12)' : dashed ? 'none' : '0 4px 12px rgba(18,38,63,0.08)', opacity: state === 'skip' ? 0.28 : state === 'ghost' ? 0.7 : 1, boxSizing: 'border-box', overflow: 'hidden', ...style}}>
      <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: 10, backgroundColor: strip}} />
      <div style={{position: 'absolute', left: 22, top: sub ? h / 2 - 34 : h / 2 - 18}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 28, color: state === 'partial' || state === 'orphan' ? CO : NAVY, whiteSpace: 'nowrap'}}>{name}</div>
        {sub ? <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 26, color: MUT, whiteSpace: 'nowrap'}}>{sub}</div> : null}
      </div>
      {state === 'loading' || state === 'partial' ? (
        <div style={{position: 'absolute', right: 12, top: h / 2 - 17}}>
          <Spinner color={state === 'partial' ? CO : GREY} size={34} />
        </div>
      ) : null}
      {badge ? <div style={{position: 'absolute', right: 10, top: h / 2 - 22}}>{badge}</div> : null}
    </div>
  );
};

/** Straight arrow drawn to fraction p. */
const Arrow: React.FC<{x1: number; y1: number; x2: number; y2: number; p?: number; color?: string; w?: number; dashed?: boolean}> = ({x1, y1, x2, y2, p = 1, color = GB, w = 5, dashed}) => {
  if (p <= 0) return null;
  const ex = x1 + (x2 - x1) * p;
  const ey = y1 + (y2 - y1) * p;
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const hl = 20;
  const pts = [
    [ex, ey],
    [ex - hl * Math.cos(ang - 0.45), ey - hl * Math.sin(ang - 0.45)],
    [ex - hl * Math.cos(ang + 0.45), ey - hl * Math.sin(ang + 0.45)],
  ];
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none', zIndex: 4}} width={1} height={1}>
      <line x1={x1} y1={y1} x2={ex - (hl * 0.6) * Math.cos(ang)} y2={ey - (hl * 0.6) * Math.sin(ang)} stroke={color} strokeWidth={w} strokeLinecap="round" strokeDasharray={dashed ? '12 10' : undefined} />
      <polygon points={pts.map((q) => q.join(',')).join(' ')} fill={color} />
    </svg>
  );
};

/** A bright band sweeping left → right over its (position: relative) parent. */
const Sweep: React.FC<{at: number; dur?: number; color?: string}> = ({at: a, dur = 30, color = 'rgba(127,211,230,0.55)'}) => {
  const frame = useCurrentFrame();
  const p = (frame - a) / dur;
  if (p <= 0 || p >= 1) return null;
  return <div style={{position: 'absolute', top: 0, bottom: 0, left: `${-35 + 135 * p}%`, width: '35%', background: `linear-gradient(90deg, transparent, ${color}, transparent)`, pointerEvents: 'none', zIndex: 5}} />;
};

const Title: React.FC<{at: number; children: React.ReactNode}> = ({at, children}) => (
  <Pop at={at}>
    <Big size={64} color={NAVY}>
      {children}
    </Big>
  </Pop>
);
const Line: React.FC<{at: number; size?: number; color?: string; children: React.ReactNode}> = ({at, size = 44, color = NAVY, children}) => (
  <Pop at={at}>
    <Big size={size} color={color} style={{marginTop: 10}}>
      {children}
    </Big>
  </Pop>
);

// ---------- Background ----------
/** Slowly falling frost flakes behind the cards (keeps every moment gently alive). */
const FLAKES = Array.from({length: 28}, (_, i) => ({x: (i * 397) % 1080, y0: (i * 683) % 1920, v: 1.6 + ((i * 7) % 5) * 0.25, s: 16 + ((i * 11) % 4) * 5, c: i % 3 ? 'rgba(31,122,224,0.30)' : 'rgba(15,163,177,0.34)', ph: i * 1.7}));
const Page: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={PAGE_BG}>
      {FLAKES.map((f, i) => {
        const y = ((f.y0 + frame * f.v) % 2000) - 40;
        const x = f.x + 18 * Math.sin(frame / 37 + f.ph);
        return <div key={i} style={{position: 'absolute', left: x, top: y, width: f.s, height: f.s, borderRadius: f.s / 2, background: `radial-gradient(circle, ${f.c} 0 55%, transparent 72%)`, border: `2px solid ${f.c}`, boxSizing: 'border-box'}} />;
      })}
      <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: 10, backgroundColor: DEEP}} />
      <div style={{position: 'absolute', left: 56, top: 172, width: 404, height: 64, borderRadius: 32, backgroundColor: DEEP}} />
    </AbsoluteFill>
  );
};

// ---------- Shared pieces for this reel ----------
type CL = {t: string; at: number; c?: string; bg?: string; cps?: number};
/** Dark SQL box; each line types in from its own frame. */
const CodeBox: React.FC<{lines: CL[]; size?: number}> = ({lines, size = 28}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{backgroundColor: NAVY, borderRadius: 12, padding: '10px 16px'}}>
      {lines.map((l, i) => {
        const s = typed(l.t, frame, l.at, l.cps ?? 36);
        const typing = frame >= l.at && s.length < l.t.length;
        return (
          <div key={i} style={{fontFamily: MONO, fontWeight: 600, fontSize: size, lineHeight: 1.5, minHeight: size * 1.5, whiteSpace: 'pre', color: l.c ?? AQ}}>
            <span style={{backgroundColor: s && l.bg ? l.bg : undefined, borderRadius: 6}}>{s}</span>
            {typing ? <span style={{display: 'inline-block', width: 12, height: '0.9em', marginLeft: 2, verticalAlign: '-0.1em', backgroundColor: AQ, opacity: Math.floor(frame / 10) % 2 ? 0 : 1}} /> : null}
          </div>
        );
      })}
    </div>
  );
};

/** One snapshot on a timeline. */
const SnapNode: React.FC<{id: string; x: number; y: number; at: number; color?: string; cur?: boolean; ghost?: boolean; op?: string; size?: number}> = ({id, x, y, at, color = GB, cur, ghost, op, size = 84}) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const s = springAt(frame, at, 11);
  const c = ghost ? GREY : color;
  return (
    <div style={{position: 'absolute', left: x - size / 2, top: y - size / 2, width: size, textAlign: 'center', transform: `scale(${s})`}}>
      <div style={{width: size, height: size, borderRadius: size / 2, backgroundColor: cur ? c : W, border: `3px solid ${c}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: cur ? `0 0 0 8px rgba(127,211,230,0.45), ${SHADOW}` : SHADOW, boxSizing: 'border-box'}}>
        <Big size={size * 0.36} color={cur ? W : c}>
          {id}
        </Big>
      </div>
      {op ? (
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 26, color: ghost ? GREY : color === CO ? CO : MUT, marginTop: 8, marginLeft: -40, width: size + 80, whiteSpace: 'nowrap'}}>{op}</div>
      ) : null}
    </div>
  );
};

const Catalog: React.FC<{cur: string; at: number; x?: number; y?: number; flashAt?: number}> = ({cur, at, x = 250, y = 96, flashAt = -100}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 380}}>
    <Pop at={at}>
      <div style={{...card(DEEP), borderWidth: 2, height: 100, padding: '12px 20px', textAlign: 'center', position: 'relative', overflow: 'hidden'}}>
        <Sweep at={flashAt} dur={26} />
        <Big size={34} color={NAVY}>
          Glue Data Catalog
        </Big>
        <Mono size={28} color={DEEP} style={{letterSpacing: 0, marginTop: 4}}>
          current = {cur}
        </Mono>
      </div>
    </Pop>
  </div>
);

// ---------- Cover / opening card ----------
const MiniTimeline: React.FC = () => (
  <div style={{...card(), position: 'relative', width: 880, height: 330}}>
    <div style={{position: 'absolute', left: 250, top: 22}}>
      <Chip color={DEEP} mono>
        catalog pointer
      </Chip>
    </div>
    <div style={{position: 'absolute', left: 90, right: 90, top: 214, height: 6, borderRadius: 3, backgroundColor: LINE}} />
    {['101', '102', '103', '104'].map((id, i) => {
      const x = 130 + i * 205;
      const del = i === 3;
      return (
        <div key={id} style={{position: 'absolute', left: x - 42, top: 175, width: 84, height: 84, borderRadius: 42, backgroundColor: i === 2 ? GB : W, border: `3px solid ${del ? CO : GB}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box', boxShadow: SHADOW}}>
          <Big size={30} color={i === 2 ? W : del ? CO : GB}>
            {id}
          </Big>
        </div>
      );
    })}
    <Arrow x1={400} y1={78} x2={540} y2={168} color={DEEP} w={7} />
    <Arrow x1={400} y1={78} x2={735} y2={168} color={GREY} w={4} dashed />
    <div style={{position: 'absolute', left: 600, top: 270}}>
      <Mono size={26} color={CO} style={{letterSpacing: 0}}>
        DELETE
      </Mono>
    </div>
  </div>
);

const CoverBody: React.FC<{inReel?: boolean}> = ({inReel}) => (
  <AbsoluteFill style={{fontFamily: HEAD, ...(inReel ? {} : PAGE_BG)}}>
    {inReel ? null : (
      <>
        <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: 10, backgroundColor: DEEP}} />
        <div style={{position: 'absolute', left: 56, top: 172, width: 404, height: 64, borderRadius: 32, backgroundColor: DEEP}} />
        <div style={{position: 'absolute', left: 80, top: 190, fontFamily: MONO, fontSize: 30, fontWeight: 600, color: W, letterSpacing: 2}}>AWS DATA · ICEBERG</div>
      </>
    )}
    <div style={{position: 'absolute', left: 80, top: 320, width: 920}}>
      <Chip color={GB} mono size={34} style={{letterSpacing: 2}}>
        APACHE ICEBERG ON AWS
      </Chip>
      <div style={{fontWeight: 700, fontSize: 92, lineHeight: 1.1, letterSpacing: -2, color: NAVY, marginTop: 30}}>
        <div>Bad DELETE</div>
        <div>wiped yesterday?</div>
        <div style={{color: GB}}>Rewind it.</div>
      </div>
      <div style={{fontWeight: 500, fontSize: 52, color: MUT, marginTop: 18}}>Iceberg time travel + rollback</div>
      <div style={{marginTop: 50}}>
        <MiniTimeline />
      </div>
    </div>
    <div style={{position: 'absolute', left: 80, top: 1450, display: 'flex', alignItems: 'center', gap: 20}}>
      <LogoMark size={76} bg />
      <div style={{fontWeight: 700, fontSize: 40, color: NAVY}}>{CHANNEL}</div>
    </div>
  </AbsoluteFill>
);

/** 1080×1920 cover still in the Ice theme. */
export const ReelCqTimetravelCover: React.FC = () => <CoverBody />;

const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const hold = 54;
  if (frame > hold + 12) return null;
  const o = interpolate(frame, [hold, hold + 12], [1, 0], clamp);
  const s = interpolate(frame, [0, hold, hold + 12], [1, 1.03, 1.12], clamp);
  return (
    <AbsoluteFill style={{opacity: o}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 250, bottom: 0, ...PAGE_BG}} />
      <AbsoluteFill style={{transform: `scale(${s})`, transformOrigin: '50% 55%'}}>
        <CoverBody inReel />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Box: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => <div style={{position: 'absolute', left: 80, top: 285, width: 880, height: 1100, ...style}}>{children}</div>;

// ---------- 1. Hook: the bad DELETE ----------
const YROWS = [
  {id: '#8812', t: 'test', amt: '₹1'},
  {id: '#8813', t: 'retail', amt: '₹2,400'},
  {id: '#8814', t: 'retail', amt: '₹860'},
  {id: '#8815', t: 'test', amt: '₹1'},
  {id: '#8816', t: 'retail', amt: '₹5,100'},
];
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const raat = atW('रात', 1);
  const cleanup = atW('cleanup', 1);
  const test = atW('test', 1);
  const filter = atW('filter', 1);
  const galat = atW('ग़लत', 1);
  const kal = atW('कल', 1);
  const subah = atW('सुबह', 1);
  const zero = atW('zero', 1);
  const plain = atW('Plain', 1);
  const backup = atW('backup', 1);
  const ice = atW('Iceberg', 1);
  const vapas = atW('वापस', 1);
  const kaise = atW('कैसे', 1);
  const secs = 2 + Math.floor(frame / 30);
  const delAt = (k: number) => kal + k * 10;
  return (
    <Segment n={1}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 290}}>
          <Pop at={raat}>
            <div style={{...card(), height: 130, padding: '16px 22px', backgroundColor: DEEP, border: 'none'}}>
              <Mono size={26} color={AQ} style={{letterSpacing: 1}}>
                tonight
              </Mono>
              <Big size={50} color={W} font={MONO}>
                3:00:{String(secs).padStart(2, '0')}
              </Big>
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 310, top: 0, width: 570}}>
          <Pop at={cleanup}>
            <div style={{...card(frame >= galat ? CO : LINE), height: 130, padding: '16px 22px'}}>
              <Big size={34} color={NAVY}>
                Glue job · cleanup_orders
              </Big>
              <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 16}}>
                {frame < subah ? <Spinner color={GB} size={34} /> : <Tick at={subah} size={34} color={MUT} />}
                <Mono size={28} color={MUT} style={{letterSpacing: 0}}>
                  {frame < subah ? 'running…' : 'finished · 0 errors'}
                </Mono>
              </div>
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 160, width: 880}}>
          <Pop at={cleanup + 10}>
            <Panel title="cleanup.sql" right={frame >= galat ? <Pop at={galat}><Chip color={CO} size={26}>wrong filter!</Chip></Pop> : null} border={frame >= galat ? CO : LINE} style={{height: 236}}>
              <div style={{padding: '14px 18px'}}>
                <CodeBox
                  lines={[
                    {t: 'DELETE FROM orders', at: test - 10},
                    {t: "WHERE order_type = 'test'", at: test + 8},
                    {t: '   OR order_date = yesterday', at: filter, c: frame >= galat ? W : AQ, bg: frame >= galat ? `rgba(228,87,46,${0.55 + 0.4 * pulse(frame, galat)})` : undefined},
                  ]}
                />
              </div>
            </Panel>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 426, width: 880}}>
          <Pop at={test}>
            <Panel title="orders · yesterday (12-16)" style={{height: 316}}>
              <div style={{padding: '4px 22px'}}>
                {YROWS.map((r, k) => {
                  const gone = frame >= delAt(k);
                  const g = prog(frame, delAt(k), 10);
                  return (
                    <div key={r.id} style={{position: 'relative', display: 'flex', alignItems: 'center', height: 50, borderBottom: `1.5px solid ${TRACK}`, fontFamily: MONO, fontWeight: 600, fontSize: 28, color: gone ? CO : NAVY, backgroundColor: gone ? `rgba(252,230,223,${1 - 0.6 * g})` : undefined, opacity: 1 - 0.55 * g}}>
                      <div style={{width: 200}}>{r.id}</div>
                      <div style={{width: 260}}>{r.t}</div>
                      <div style={{width: 200}}>{r.amt}</div>
                      {gone ? (
                        <div style={{position: 'absolute', left: 0, top: 24, width: `${g * 640}px`, height: 3, backgroundColor: CO}} />
                      ) : null}
                      {gone ? (
                        <div style={{marginLeft: 'auto'}}>
                          <Chip color={CO} size={26}>
                            deleted
                          </Chip>
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </Panel>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 770, width: 880}}>
          <Pop at={subah}>
            <div style={{...card(frame >= zero ? CO : LINE), borderWidth: 2, height: 130, padding: '0 26px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', backgroundColor: frame >= zero ? T_CO : W, transform: frame >= zero ? `translateX(${wiggle(frame, zero + 2, 6)}px)` : undefined}}>
              <div>
                <Mono size={26} color={MUT} style={{letterSpacing: 0}}>
                  morning dashboard
                </Mono>
                <Big size={40} color={NAVY}>
                  Revenue · yesterday
                </Big>
              </div>
              <Big size={76} color={frame >= zero ? CO : NAVY}>
                {frame >= zero ? '₹0' : '₹14.2 L'}
              </Big>
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 932, width: 880}}>
          <Pop at={plain}>
            <Chip color={W} ink={CO} size={32} style={{border: `2px solid ${CO}`}}>
              Plain S3 folder: hunt for backups{frame >= backup ? ' 🔍' : ''}
            </Chip>
          </Pop>
          <div style={{display: 'flex', alignItems: 'center', gap: 22, marginTop: 16}}>
            <Pop at={ice}>
              <Chip color={GB} size={32}>
                Iceberg: one query{frame >= vapas ? ' ✓ data back' : ''}
              </Chip>
            </Pop>
            <Pop at={kaise}>
              <Big size={60} color={GB}>
                How?
              </Big>
            </Pop>
          </div>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 2. Every commit is a snapshot ----------
const NODE_X = [110, 330, 550, 770];
const Snapshots: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(2);
  const write = atW('write', 2);
  const naya = atW('नया', 2);
  const pointer = atW('pointer', 2);
  const purana = atW('पुराना', 2);
  const mitta = atW('मिटता', 2);
  const files = atW('files', 2);
  const mans = atW('manifests', 2);
  const del = atW('Delete', 2);
  const list = atW('list', 2);
  const dat = atW('Data', 2);
  const sw = springAt(frame, pointer, 13);
  const tx = frame >= pointer ? NODE_X[2] + (NODE_X[3] - NODE_X[2]) * sw : NODE_X[2];
  return (
    <Segment n={2}>
      <Box>
        <Title at={a}>
          Every commit = a <span style={{color: GB}}>snapshot</span>
        </Title>
        <Catalog cur={frame >= pointer && sw > 0.5 ? 'snap 104' : 'snap 103'} at={a + 8} flashAt={pointer} />
        <div style={{position: 'absolute', left: 0, top: 250, width: 880}}>
          <Pop at={a + 12}>
            <Panel title="snapshots · orders" style={{height: 200}}>
              <div style={{position: 'relative', height: 140}}>
                <div style={{position: 'absolute', left: 90, right: 90, top: 58, height: 6, borderRadius: 3, backgroundColor: LINE}} />
                {['101', '102', '103', '104'].map((id, i) => (
                  <SnapNode key={id} id={id} x={NODE_X[i]} y={60} size={80} at={i < 3 ? a + 16 + i * 6 : naya} color={i === 3 ? CO : GB} cur={(i === 3 && sw > 0.5 && frame >= pointer) || (i === 2 && !(sw > 0.5 && frame >= pointer))} op={i === 3 ? 'DELETE' : 'append'} />
                ))}
                {frame >= write && frame < naya + 10 ? (
                  <div style={{position: 'absolute', left: 700, top: 10}}>
                    <Spinner size={36} />
                  </div>
                ) : null}
              </div>
            </Panel>
          </Pop>
        </div>
        <Arrow x1={440} y1={198} x2={tx} y2={300} p={prog(frame, a + 14, 10)} color={DEEP} w={7} />
        {/* under 103 and 104 */}
        {[0, 1].map((c) => {
          const at = c ? del : purana;
          const x = c ? 460 : 0;
          return (
            <div key={c} style={{position: 'absolute', left: x, top: 486, width: 420}}>
              <Pop at={at}>
                <Mono size={28} color={c ? CO : GR} style={{letterSpacing: 0}}>
                  {c ? 'snap 104 (DELETE)' : frame >= mitta ? 'snap 103 · not deleted ✓' : 'snap 103 (older)'}
                </Mono>
                <Slab tag="MANIFESTS" color={CY} style={{height: 92, marginTop: 34}}>
                  <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 28, color: NAVY, marginTop: -2, opacity: c ? 1 : prog(frame, mans, 8) * 0.6 + 0.4}}>{c ? 'manifest-a' : 'manifest-a, -b'}</div>
                </Slab>
                <div style={{display: 'flex', gap: 10, marginTop: 30}}>
                  {['12-14', '12-15', '12-16'].map((d, k) => {
                    const y = k === 2;
                    const omitted = c === 1 && y;
                    return omitted ? (
                      <div key={d} style={{width: 132, height: 100, borderRadius: 14, border: `2px dashed ${CO}`, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: prog(frame, list, 8), backgroundColor: `rgba(252,230,223,${0.3 + 0.4 * pulse(frame, list)})`}}>
                        <Mono size={26} color={CO} style={{letterSpacing: 0}}>
                          missing
                        </Mono>
                      </div>
                    ) : (
                      <div key={d} style={{opacity: c ? 1 : prog(frame, files + k * 4, 8)}}>
                        <FileTile name={d} sub="parquet" state={y && c === 0 ? 'hot' : 'done'} w={132} h={100} />
                      </div>
                    );
                  })}
                </div>
              </Pop>
            </div>
          );
        })}
        {/* S3 strip */}
        <div style={{position: 'absolute', left: 0, top: 846, width: 880}}>
          <Pop at={dat}>
            <Panel title="s3://shop-lake/orders/data/" right={<Chip color={GR} size={26}>Data still in S3</Chip>} style={{height: 190}}>
              <div style={{position: 'relative', display: 'flex', gap: 12, padding: '18px 18px', overflow: 'hidden'}}>
                <Sweep at={dat + 8} dur={40} />
                {['12-13', '12-14', '12-15', '12-16', '12-16'].map((d, k) => (
                  <div key={k} style={{opacity: prog(frame, dat + 4 + k * 4, 8)}}>
                    <FileTile name={d} sub="parquet" state={k >= 3 ? 'hot' : 'done'} w={156} h={96} />
                  </div>
                ))}
              </div>
            </Panel>
          </Pop>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 3. Time travel query ----------
const RROWS = [
  {id: '#8813', t: 'retail', amt: '₹2,400'},
  {id: '#8814', t: 'retail', amt: '₹860'},
  {id: '#8816', t: 'retail', amt: '₹5,100'},
  {id: '#8817', t: 'retail', amt: '₹1,250'},
];
const HROWS = [
  {s: '102', c: '12-16 23:10', o: 'append'},
  {s: '103', c: '12-17 01:30', o: 'append'},
  {s: '104', c: '12-17 03:00', o: 'delete'},
];
const TimeTravel: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(3);
  const ath = atW('Athena', 3);
  const select = atW('select', 3);
  const forW = atW('for', 3);
  const raat = atW('रात', 3);
  const aapko = atW('आपको', 3);
  const paanch = atW('पाँच', 3);
  const snap = atW('snapshot', 3);
  const for2 = atW('for', 3, 1);
  const history = atW('history', 3);
  const kaun = atW('कौन', 3);
  const kab = atW('कब', 3);
  const op = atW('operation', 3);
  return (
    <Segment n={3}>
      <Box>
        <Title at={a}>
          <span style={{color: GB}}>Time travel</span> query
        </Title>
        <div style={{position: 'absolute', left: 0, top: 92, width: 880}}>
          <Pop at={ath}>
            <Panel title="Athena · query editor" right={frame >= raat && frame < aapko ? <Spinner size={34} /> : null} style={{height: 226}}>
              <div style={{padding: '12px 18px'}}>
                <CodeBox
                  lines={[
                    {t: 'SELECT * FROM orders', at: select},
                    {t: 'FOR TIMESTAMP AS OF', at: forW, c: '#FFD27A'},
                    {t: "  TIMESTAMP '2026-12-17 02:55:00'", at: raat, c: '#FFD27A'},
                  ]}
                />
              </div>
            </Panel>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 344, width: 880}}>
          <Pop at={aapko - 4}>
            <Panel title="result · 12-16 orders are back" border={GR} right={frame >= paanch ? <Pop at={paanch}><Chip color={GR} size={26}>5 min before the DELETE</Chip></Pop> : null} style={{height: 290}}>
              <div style={{padding: '4px 22px'}}>
                {RROWS.map((r, k) => (
                  <div key={r.id} style={{display: 'flex', alignItems: 'center', height: 54, borderBottom: `1.5px solid ${TRACK}`, fontFamily: MONO, fontWeight: 600, fontSize: 28, color: NAVY, opacity: prog(frame, aapko + k * 6, 8), backgroundColor: frame >= aapko + k * 6 ? `rgba(223,242,232,${1 - prog(frame, aapko + k * 6 + 8, 30) * 0.6})` : undefined}}>
                    <div style={{width: 200}}>{r.id}</div>
                    <div style={{width: 220}}>{r.t}</div>
                    <div style={{width: 200}}>{r.amt}</div>
                    <div style={{marginLeft: 'auto'}}>
                      <Tick at={aapko + k * 6 + 4} size={36} />
                    </div>
                  </div>
                ))}
              </div>
            </Panel>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 662, width: 880}}>
          <Pop at={snap}>
            <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
              <Mono size={28} color={MUT} style={{letterSpacing: 0, width: 190}}>
                or by id:
              </Mono>
              <div style={{flex: 1}}>
                <CodeBox lines={[{t: 'SELECT * FROM orders FOR VERSION AS OF 103', at: for2 - 6, cps: 44}]} size={26} />
              </div>
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 780, width: 880}}>
          <Pop at={history}>
            <Panel title={'SELECT * FROM "orders$snapshots"'} style={{height: 286}}>
              <div style={{padding: '0 22px'}}>
                <div style={{display: 'flex', height: 50, alignItems: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 26, color: MUT, borderBottom: `1.5px solid ${TRACK}`}}>
                  <div style={{width: 200}}>snapshot</div>
                  <div style={{width: 340, opacity: prog(frame, kab, 8)}}>committed_at</div>
                  <div style={{opacity: prog(frame, op, 8)}}>operation</div>
                </div>
                {HROWS.map((r, k) => (
                  <div key={r.s} style={{display: 'flex', alignItems: 'center', height: 56, borderBottom: `1.5px solid ${TRACK}`, fontFamily: MONO, fontWeight: 600, fontSize: 28, color: r.o === 'delete' ? CO : NAVY, opacity: prog(frame, kaun + k * 6, 8)}}>
                    <div style={{width: 200}}>{r.s}</div>
                    <div style={{width: 340, opacity: prog(frame, kab + k * 4, 8)}}>{r.c}</div>
                    <div style={{opacity: prog(frame, op + k * 4, 8)}}>{r.o}</div>
                  </div>
                ))}
              </div>
            </Panel>
          </Pop>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 4. Rollback ----------
const RB1 = 'CALL glue_catalog.system.rollback_to_snapshot(';
const Rollback: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(4);
  const glue = atW('Glue', 4);
  const rb = atW('rollback', 4);
  const num = atW('number', 4);
  const ptr = atW('Pointer', 4);
  const copy = atW('copy', 4);
  const file = atW('file', 4);
  const sec = atW('सेकंड', 4);
  const table = atW('table', 4);
  const ath = atW('Athena', 4);
  const select = atW('select', 4);
  const insert = atW('insert', 4);
  const sw = springAt(frame, ptr, 12);
  const back = frame >= ptr;
  const tx = back ? NODE_X[3] + (NODE_X[2] - NODE_X[3]) * sw : NODE_X[3];
  const badges = [
    {at: copy, t1: 'No data', t2: 'copied'},
    {at: file, t1: 'No files', t2: 'rewritten'},
    {at: sec, t1: 'Done in', t2: 'seconds'},
  ];
  return (
    <Segment n={4}>
      <Box>
        <Title at={a}>
          <span style={{color: GB}}>Rollback</span>: move the pointer
        </Title>
        <div style={{position: 'absolute', left: 0, top: 92, width: 880}}>
          <Pop at={glue}>
            <Panel title="Glue job · Spark" right={frame >= rb && frame < ptr ? <Spinner size={34} /> : frame >= ptr ? <Tick at={ptr} size={36} /> : null} style={{height: 196}}>
              <div style={{padding: '12px 18px'}}>
                <CodeBox
                  lines={[
                    {t: RB1, at: rb, cps: 44},
                    {t: "  'sales.orders', 103)", at: num - 14, c: '#FFD27A'},
                  ]}
                />
              </div>
            </Panel>
          </Pop>
        </div>
        <Catalog cur={back && sw > 0.5 ? 'snap 103' : 'snap 104'} at={a + 8} y={318} flashAt={ptr} />
        <div style={{position: 'absolute', left: 0, top: 440, width: 880, height: 170}}>
          <div style={{position: 'absolute', left: 90, right: 90, top: 84, height: 6, borderRadius: 3, backgroundColor: LINE}} />
          {['101', '102', '103', '104'].map((id, i) => (
            <SnapNode key={id} id={id} x={NODE_X[i]} y={86} size={80} at={a + 12 + i * 4} color={i === 3 ? CO : GB} ghost={i === 3 && back && sw > 0.5} cur={(i === 2 && back && sw > 0.5) || (i === 3 && !(back && sw > 0.5))} op={i === 3 ? (back ? 'kept in history' : 'DELETE') : undefined} />
          ))}
        </div>
        <Arrow x1={440} y1={420} x2={tx} y2={480} p={prog(frame, a + 14, 10)} color={DEEP} w={7} />
        <div style={{position: 'absolute', left: 0, top: 650, width: 880, display: 'flex', gap: 20}}>
          {badges.map((b) => (
            <Pop key={b.t2} at={b.at}>
              <div style={{...card(GR), width: 280, height: 116, padding: '0 18px', display: 'flex', alignItems: 'center', gap: 14, backgroundColor: T_GR}}>
                <Tick at={b.at + 4} size={46} />
                <div>
                  <Big size={32} color={NAVY}>
                    {b.t1}
                  </Big>
                  <Big size={32} color={GR}>
                    {b.t2}
                  </Big>
                </div>
              </div>
            </Pop>
          ))}
        </div>
        <div style={{position: 'absolute', left: 0, top: 790, width: 880}}>
          <Line at={table} size={40} color={GR}>
            orders is back to 2:55 AM ✓
          </Line>
        </div>
        <div style={{position: 'absolute', left: 0, top: 870, width: 880}}>
          <Pop at={ath}>
            <Panel title="or, from Athena" style={{height: 210}}>
              <div style={{padding: '12px 18px'}}>
                <CodeBox
                  size={26}
                  lines={[
                    {t: 'INSERT INTO orders', at: insert - 6},
                    {t: 'SELECT * FROM orders FOR VERSION AS OF 103', at: select - 6, cps: 48},
                    {t: "WHERE order_date = DATE '2026-12-16'", at: select + 20, cps: 48},
                  ]}
                />
              </div>
            </Panel>
          </Pop>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 5. The catch: storage + expiry ----------
const BARS = 10;
const Catch: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(5);
  const purane = atW('पुराने', 5);
  const files = atW('files', 5);
  const updates = atW('updates', 5);
  const storage = atW('storage', 5);
  const expire = atW('expire', 5);
  const vacuum = atW('vacuum', 5);
  const def = atW('default', 5);
  const paanch = atW('पाँच', 5);
  const hatata = atW('हटाता', 5);
  const glue = atW('Glue', 5);
  const on = atW('on', 5);
  const exp2 = atW('expire', 5, 1);
  const time = atW('time', 5);
  const shrink = prog(frame, hatata, 24);
  const nBars = Math.floor(interpolate(frame, [purane, storage + 40], [1, BARS], clamp));
  const tb = (1.2 + 0.3 * (nBars - 1)) * (1 - 0.45 * shrink);
  const knob = prog(frame, on, 10);
  return (
    <Segment n={5}>
      <Box>
        <Title at={a}>
          The catch: <span style={{color: CO}}>storage</span>
        </Title>
        <div style={{position: 'absolute', left: 0, top: 92, width: 880}}>
          <Pop at={a + 8}>
            <Panel title="S3 storage · orders" right={<Mono size={30} color={shrink > 0.5 ? GR : CO} style={{letterSpacing: 0}}>{tb.toFixed(1)} TB</Mono>} style={{height: 270}}>
              <div style={{position: 'relative', height: 210, padding: '0 30px'}}>
                {Array.from({length: BARS}).map((_, i) => {
                  if (i >= nBars) return null;
                  const h = (40 + i * 15) * (i < 4 ? 1 - shrink * 0.85 : 1);
                  return <div key={i} style={{position: 'absolute', left: 30 + i * 80, bottom: 44, width: 56, height: h * springAt(frame, purane + i * 1, 12), borderRadius: '10px 10px 4px 4px', background: i < 4 && shrink > 0 ? GREY : `linear-gradient(180deg, ${AQ}, ${GB})`}} />;
                })}
                <div style={{position: 'absolute', left: 30, bottom: 4, opacity: prog(frame, files, 8)}}>
                  <Mono size={26} color={MUT} style={{letterSpacing: 0}}>
                    {frame >= updates ? 'daily updates → old files kept for every snapshot' : 'old snapshots = old files kept'}
                  </Mono>
                </div>
              </div>
            </Panel>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 384}}>
          <Pop at={expire}>
            <Chip color={CO} size={30}>
              so: expire old snapshots
            </Chip>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 460, width: 880}}>
          <Pop at={vacuum - 6}>
            <Panel title="Athena" style={{height: 186}}>
              <div style={{padding: '12px 18px'}}>
                <CodeBox
                  size={26}
                  lines={[
                    {t: 'VACUUM orders', at: vacuum},
                    {t: '-- default: expires snapshots older than 5 days', at: def, c: '#9FB6CC', cps: 50},
                  ]}
                />
              </div>
            </Panel>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 662}}>
          <Pop at={paanch}>
            <Chip color={T_GB} ink={DEEP} mono size={26}>
              vacuum_max_snapshot_age_seconds = 432000
            </Chip>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 736, width: 880}}>
          <Pop at={glue}>
            <div style={{...card(), height: 96, padding: '0 24px', display: 'flex', alignItems: 'center', gap: 18}}>
              <Mono size={28} color={MUT} style={{letterSpacing: 0}}>
                or
              </Mono>
              <Big size={30} color={NAVY}>
                Glue Catalog · snapshot retention
              </Big>
              <div style={{marginLeft: 'auto', width: 96, height: 50, borderRadius: 25, backgroundColor: knob > 0.5 ? GR : TRACK, position: 'relative', transition: 'none'}}>
                <div style={{position: 'absolute', top: 5, left: 5 + 46 * knob, width: 40, height: 40, borderRadius: 20, backgroundColor: W, boxShadow: SHADOW}} />
              </div>
              <Mono size={28} color={knob > 0.5 ? GR : MUT} style={{letterSpacing: 0, width: 56}}>
                {knob > 0.5 ? 'ON' : 'OFF'}
              </Mono>
            </div>
          </Pop>
        </div>
        {/* expiring snapshots */}
        <div style={{position: 'absolute', left: 0, top: 860, width: 880, height: 200}}>
          <div style={{position: 'absolute', left: 60, right: 60, top: 54, height: 6, borderRadius: 3, backgroundColor: LINE, opacity: prog(frame, def, 8)}} />
          {['097', '098', '099', '101', '103', '104'].map((id, i) => {
            const gone = i < 3 && frame >= hatata + i * 5;
            return (
              <React.Fragment key={id}>
                <SnapNode id={id} x={80 + i * 144} y={56} size={76} at={def + i * 3} ghost={gone} cur={i === 4} />
                {gone ? (
                  <div style={{position: 'absolute', left: 80 + i * 144 + 14, top: 4}}>
                    <Big size={30} color={MUT}>
                      🔒
                    </Big>
                  </div>
                ) : null}
              </React.Fragment>
            );
          })}
          {frame >= exp2 ? (
            <div style={{position: 'absolute', left: 0, top: 116}}>
              <Pop at={exp2}>
                <Chip color={CO} size={30} style={{transform: `scale(${1 + 0.05 * pulse(frame, time)})`}}>
                  expired = no time travel
                </Chip>
              </Pop>
            </div>
          ) : null}
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 6. Where it helps ----------
const UseCard: React.FC<{at: number; y: number; icon: string; title: string; sub: string; children: React.ReactNode}> = ({at, y, icon, title, sub, children}) => (
  <div style={{position: 'absolute', left: 0, top: y, width: 880}}>
    <Pop at={at}>
      <div style={{...card(), height: 296, position: 'relative', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 26, top: 26, width: 400}}>
          <div style={{width: 64, height: 64, borderRadius: 18, backgroundColor: T_GB, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <Big size={36} color={GB}>
              {icon}
            </Big>
          </div>
          <Big size={40} color={NAVY} style={{marginTop: 16}}>
            {title}
          </Big>
          <Mono size={26} color={MUT} style={{letterSpacing: 0, marginTop: 8}}>
            {sub}
          </Mono>
        </div>
        <div style={{position: 'absolute', left: 450, top: 26, width: 404, height: 244}}>{children}</div>
      </div>
    </Pop>
  </div>
);
const Uses: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(6);
  const galat = atW('ग़लत', 6);
  const undo = atW('undo', 6);
  const report = atW('report', 6);
  const dat = atW('data', 6);
  const audit = atW('audit', 6);
  const ml = atW('machine', 6);
  const model = atW('model', 6);
  const train = atW('train', 6);
  const pin = atW('pin', 6);
  return (
    <Segment n={6}>
      <Box>
        <Title at={a}>
          Where it <span style={{color: GB}}>helps</span>
        </Title>
        <UseCard at={galat} y={92} icon="↶" title="Undo a bad DELETE or UPDATE" sub="roll back in seconds">
          <div style={{position: 'absolute', left: 20, right: 20, top: 140, height: 6, borderRadius: 3, backgroundColor: LINE}} />
          {['102', '103', '104'].map((id, i) => (
            <SnapNode key={id} id={id} x={60 + i * 140} y={142} size={76} at={galat + 4 + i * 4} color={i === 2 ? CO : GB} cur={frame >= undo ? i === 1 : i === 2} ghost={i === 2 && frame >= undo} />
          ))}
          <Arrow x1={330} y1={80} x2={220} y2={80} p={prog(frame, undo, 14)} color={GB} w={6} />
          {frame >= undo ? (
            <div style={{position: 'absolute', left: 190, top: 16}}>
              <Pop at={undo}>
                <Chip size={26}>undo</Chip>
              </Pop>
            </div>
          ) : null}
        </UseCard>
        <UseCard at={report} y={410} icon="🧾" title="Audit: rerun a past report" sub="on that day's exact data">
          <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 40}}>
            <div style={{...card(DEEP), width: 150, height: 130, textAlign: 'center', paddingTop: 14}}>
              <Mono size={26} color={MUT} style={{letterSpacing: 0}}>
                report
              </Mono>
              <Big size={38} color={DEEP} style={{whiteSpace: 'nowrap'}}>
                Nov 30
              </Big>
            </div>
            <Big size={44} color={GB} style={{opacity: prog(frame, dat, 8)}}>
              →
            </Big>
            <div style={{position: 'relative', width: 120, height: 130}}>
              <SnapNode id="087" x={60} y={66} size={100} at={dat} cur />
            </div>
          </div>
          {frame >= audit ? (
            <div style={{position: 'absolute', left: 0, top: 200}}>
              <Pop at={audit}>
                <Chip color={GR} size={28}>
                  same numbers ✓ audit
                </Chip>
              </Pop>
            </div>
          ) : null}
        </UseCard>
        <UseCard at={ml} y={728} icon="🧠" title="ML: pin the training snapshot" sub="know what the model saw">
          <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 40}}>
            <div style={{...card(GB), width: 190, height: 130, padding: '14px 16px', opacity: prog(frame, model, 8)}}>
              <Mono size={26} color={MUT} style={{letterSpacing: 0}}>
                model
              </Mono>
              <Big size={32} color={NAVY}>
                churn v7
              </Big>
            </div>
            <Big size={44} color={GB} style={{opacity: prog(frame, train, 8)}}>
              →
            </Big>
            <div style={{position: 'relative', width: 120, height: 130}}>
              <SnapNode id="112" x={60} y={66} size={100} at={train} cur />
              {frame >= pin ? (
                <div style={{position: 'absolute', left: 74, top: -14, transform: `rotate(${wiggle(frame, pin + 2, 10)}deg) scale(${springAt(frame, pin)})`}}>
                  <Big size={44} color={CO}>
                    📌
                  </Big>
                </div>
              ) : null}
            </div>
          </div>
          {frame >= pin ? (
            <div style={{position: 'absolute', left: 0, top: 200}}>
              <Pop at={pin}>
                <Chip color={DEEP} size={28}>
                  trained on snap 112
                </Chip>
              </Pop>
            </div>
          ) : null}
        </UseCard>
      </Box>
    </Segment>
  );
};

// ---------- 7. CTA ----------
const Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(7);
  const ice = atW('Iceberg', 7);
  const purana = atW('पुराना', 7);
  const expire = atW('expire', 7);
  const aap = atW('आप', 7, 1);
  const comment = atW('Comment', 7);
  const batao = atW('बताइए', 7);
  const follow = atW('Follow', 7);
  const breathe = frame >= follow + 12 ? 1 + 0.04 * Math.sin((frame - follow) / 5) : 1;
  return (
    <Segment n={7}>
      <Box>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center'}}>
          <Pop at={a + 2}>
            <div style={{...card(), padding: '28px 30px', width: 880, position: 'relative', overflow: 'hidden'}}>
              <Sweep at={expire} dur={34} />
              <Big size={48} color={NAVY}>
                <Stagger text="In Iceberg, DELETE is just a new snapshot." at={ice} gap={5} color={(w) => (w === 'DELETE' ? CO : undefined)} />
              </Big>
              <Big size={48} color={GB} style={{marginTop: 10}}>
                <Stagger text="The old one lives until you expire it." at={purana} gap={5} />
              </Big>
            </div>
          </Pop>
          <Pop at={aap - 4} style={{marginTop: 50}}>
            <div style={{...card(GB), borderWidth: 3, padding: '28px 34px', position: 'relative', overflow: 'hidden'}}>
              <Sweep at={batao} dur={34} />
              <Big size={56} color={NAVY} style={{position: 'relative'}}>
                <Stagger text="How many days of snapshots do you keep?" at={aap} gap={6} color={(w) => (w === 'days' ? GB : undefined)} />
              </Big>
              <div style={{position: 'relative', marginTop: 18, opacity: prog(frame, comment - 4, 10), transform: `translateY(${(1 - prog(frame, comment - 4, 12)) * 20}px)`}}>
                <Big size={48} color={CY}>
                  Tell me in the comments <span style={{display: 'inline-block', transform: `translateY(${frame >= comment ? 16 * Math.abs(Math.sin((frame - comment) / 7)) : 0}px)`}}>👇</span>
                </Big>
              </div>
            </div>
          </Pop>
          <Pop at={aap + 14} style={{marginTop: 50}}>
            <LogoMark size={170} bg grow={prog(frame, aap + 16, 90)} />
          </Pop>
          <Pop at={comment - 10} style={{marginTop: 24}}>
            <Big size={64} color={NAVY}>
              {CHANNEL}
            </Big>
            <Big size={46} color={MUT} style={{marginTop: 10}}>
              AWS Data · Iceberg
            </Big>
          </Pop>
          <Pop at={follow} style={{marginTop: 44}}>
            <div style={{background: `linear-gradient(135deg, ${GB}, ${DEEP})`, borderRadius: 18, padding: '18px 56px', transform: `scale(${breathe})`, boxShadow: SHADOW}}>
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

export const ReelCqTimetravelHi: React.FC = () => (
  <R.Shell series="AWS DATA · ICEBERG" glow={[]} noHook>
    <Page />
    <AbsoluteFill style={{transform: 'translateY(120px)'}}>
      <Hook />
      <Snapshots />
      <TimeTravel />
      <Rollback />
      <Catch />
      <Uses />
      <Cta />
    </AbsoluteFill>
    <Intro />
  </R.Shell>
);
