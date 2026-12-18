import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {HEAD, MONO} from '../common';
import {CHANNEL, LogoMark} from '../brand';
import data from '../reel-cq-iceberg-hi.json';
import {Big, Mono, Pop, Stagger, clamp, createReel, prog, springAt, wiggle} from './kit';

/** Curiosity reel · AWS Data · How Apache Iceberg works (Hinglish audio, English visuals).
 *  Own "Ice" theme: icy blue-white strata, white cards with soft layered shadows, translucent ice slabs. */
const R = createReel(data);
const {segFrom, Segment} = R;
export const REELCQ_ICEBERG_FRAMES = R.FRAMES;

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

// ---------- Cover / opening card ----------
const MiniStack: React.FC = () => (
  <div style={{position: 'relative', width: 880, height: 400}}>
    <div style={{position: 'absolute', left: 0, top: 0}}>
      <Chip color={DEEP} mono>
        catalog
      </Chip>
    </div>
    <Arrow x1={200} y1={32} x2={318} y2={60} color={DEEP} />
    {[
      {t: 'metadata v2.json', c: GB},
      {t: 'snap-002', c: CY},
      {t: 'manifest-a.avro', c: CY},
      {t: 'part-0001.parquet', c: MUT},
    ].map((l, i) => (
      <div key={l.t} style={{position: 'absolute', left: 330 - i * 70, top: 40 + i * 88, width: 520}}>
        <Slab color={l.c} style={{height: 70}}>
          <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 28, color: NAVY, marginTop: -6}}>{l.t}</div>
        </Slab>
      </div>
    ))}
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
      <div style={{fontWeight: 700, fontSize: 88, lineHeight: 1.1, letterSpacing: -2, color: NAVY, marginTop: 30}}>
        <div>Query read</div>
        <div>half-written data?</div>
        <div style={{color: GB}}>Not on Iceberg.</div>
      </div>
      <div style={{fontWeight: 500, fontSize: 52, color: MUT, marginTop: 18}}>How Iceberg tables work</div>
      <div style={{marginTop: 50}}>
        <MiniStack />
      </div>
    </div>
    <div style={{position: 'absolute', left: 80, top: 1450, display: 'flex', alignItems: 'center', gap: 20}}>
      <LogoMark size={76} bg />
      <div style={{fontWeight: 700, fontSize: 40, color: NAVY}}>{CHANNEL}</div>
    </div>
  </AbsoluteFill>
);

/** 1080×1920 cover still in the Ice theme. */
export const ReelCqIcebergCover: React.FC = () => <CoverBody />;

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

// ---------- 1. Hook: 2 AM, half the files, wrong total ----------
const Q1 = 'SELECT SUM(amount) FROM orders';
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const raat = atW('रात', 1);
  const glue = atW('Glue', 1);
  const s3 = atW('S', 1);
  const ath = atW('Athena', 1);
  const q = atW('query', 1);
  const aadha = atW('आधा', 1);
  const q2 = atW('query', 1, 1);
  const total = atW('total', 1);
  const galat = atW('ग़लत', 1);
  const ice = atW('Iceberg', 1);
  const kyon = atW('क्यों', 1);
  const secs = 14 + Math.floor(frame / 30);
  const pct = frame < glue ? 0 : interpolate(frame, [glue, aadha, segFrom(2)], [0, 0.5, 0.56], clamp);
  const tAt = (k: number) => s3 + k * 16;
  const reading = frame >= q2;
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
                2:00:{String(secs).padStart(2, '0')}
              </Big>
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 310, top: 0, width: 570}}>
          <Pop at={glue}>
            <div style={{...card(), height: 130, padding: '16px 22px'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                <Big size={34} color={NAVY}>
                  Glue job · daily_orders
                </Big>
              </div>
              <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 16}}>
                <Spinner color={GB} size={34} />
                <div style={{flex: 1, height: 22, borderRadius: 11, backgroundColor: TRACK, overflow: 'hidden'}}>
                  <div style={{width: `${pct * 100}%`, height: '100%', background: `linear-gradient(90deg, ${CY}, ${GB})`}} />
                </div>
                <Mono size={28} color={NAVY} style={{letterSpacing: 0, width: 70}}>
                  {Math.round(pct * 100)}%
                </Mono>
              </div>
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 160, width: 880}}>
          <Pop at={s3 - 6}>
            <Panel title="s3://shop-lake/orders/" right={<Chip size={26}>writing</Chip>} style={{height: 380}}>
              <div style={{position: 'relative', height: 320}}>
                {Array.from({length: 9}).map((_, k) => {
                  if (frame < tAt(k)) return <div key={k} style={{position: 'absolute', left: 22 + (k % 3) * 284, top: 22 + Math.floor(k / 3) * 98, width: 266, height: 82, borderRadius: 14, border: `2px dashed ${TRACK}`, boxSizing: 'border-box'}} />;
                  const done = k < 6 && frame >= tAt(k) + 44;
                  const hl = reading && done;
                  return (
                    <div key={k} style={{position: 'absolute', left: 22 + (k % 3) * 284, top: 22 + Math.floor(k / 3) * 98, transform: `scale(${springAt(frame, tAt(k), 12)})`}}>
                      <FileTile name={`part-000${k + 1}`} state={hl ? 'hot' : done ? 'done' : 'loading'} w={266} h={82} badge={done && !hl ? <Tick at={tAt(k) + 44} size={36} /> : undefined} />
                    </div>
                  );
                })}
              </div>
            </Panel>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 570, width: 880}}>
          <Pop at={ath}>
            <Panel title="Athena · analyst" right={frame >= q && frame < total ? <Spinner size={34} /> : null} style={{height: 316}}>
              <div style={{padding: '16px 22px'}}>
                <div style={{backgroundColor: NAVY, borderRadius: 12, padding: '10px 16px', fontFamily: MONO, fontWeight: 600, fontSize: 28, color: AQ, minHeight: 40, whiteSpace: 'nowrap'}}>{typed(Q1, frame, q, 34)}</div>
                <div style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 14, opacity: prog(frame, q2, 8)}}>
                  <Mono size={28} color={NAVY} style={{letterSpacing: 0}}>
                    read: <span style={{color: CO}}>6 finished files</span> · 3 half-written skipped
                  </Mono>
                </div>
                <div style={{display: 'flex', alignItems: 'baseline', gap: 22, marginTop: 14, opacity: prog(frame, total, 8)}}>
                  <Big size={60} color={CO} style={{transform: `scale(${1 + 0.08 * pulse(frame, galat)})`, transformOrigin: 'left center'}}>
                    Total ₹38 L
                  </Big>
                  <Mono size={30} color={MUT} style={{letterSpacing: 0}}>
                    expected ₹71 L
                  </Mono>
                  {frame >= galat ? (
                    <Pop at={galat}>
                      <Chip color={CO}>wrong</Chip>
                    </Pop>
                  ) : null}
                </div>
              </div>
            </Panel>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 920, width: 880}}>
          <Line at={ice} size={64}>
            On <span style={{color: GB}}>Iceberg</span>: never.
          </Line>
          <Line at={kyon} size={64} color={GB}>
            Why?
          </Line>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 2. Plain folder ----------
const PARTIAL = [2, 5, 7];
const Folder: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(2);
  const table = atW('table', 2);
  const folder = atW('folder', 2);
  const query = atW('Query', 2);
  const list = atW('list', 2);
  const sab = atW('सब', 2);
  const pata = atW('पता', 2);
  const adhuri = atW('अधूरी', 2);
  const fail = atW('fail', 2);
  const aadhi = atW('आधी', 2);
  const padi = atW('पड़ी', 2, 1);
  const scanY = interpolate(frame, [list, sab], [-20, 320], clamp);
  return (
    <Segment n={2}>
      <Box>
        <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
          <Title at={a}>
            Old way: table = <span style={{color: GB}}>folder</span>
          </Title>
        </div>
        <div style={{position: 'absolute', left: 0, top: 100, width: 880}}>
          <Pop at={table}>
            <div style={{position: 'relative'}}>
              {/* folder tab */}
              <div style={{position: 'absolute', left: 0, top: -26, width: 260, height: 50, borderRadius: '16px 16px 0 0', backgroundColor: '#CFE3F5', border: `1.5px solid ${LINE}`}} />
              <Panel title={<>📁 s3://shop-lake/orders/</>} right={frame >= folder ? <Chip size={26}>= the table</Chip> : null} style={{height: 420}}>
                <div style={{position: 'relative', height: 360}}>
                  {Array.from({length: 9}).map((_, k) => {
                    const part = PARTIAL.includes(k);
                    const st: FS = part ? (frame >= aadhi ? 'orphan' : frame >= adhuri ? 'partial' : 'loading') : 'done';
                    const read = frame >= sab + k * 3;
                    return (
                      <div key={k} style={{position: 'absolute', left: 22 + (k % 3) * 284, top: 26 + Math.floor(k / 3) * 108, opacity: prog(frame, table + 4 + k * 3, 8), transform: part && frame >= aadhi ? `translateX(${4 * Math.sin((frame - aadhi) / 2.3)}px)` : undefined}}>
                        <FileTile name={`part-000${k + 1}`} state={st} w={266} h={86} badge={read && !(part && frame >= adhuri) ? <Tick at={sab + k * 3} size={36} color={GB} /> : undefined} />
                        {frame >= pata && frame < aadhi ? (
                          <div style={{position: 'absolute', right: -10, top: -16, width: 40, height: 40, borderRadius: 20, backgroundColor: NAVY, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${springAt(frame, pata + k * 2) * (1 + 0.15 * pulse(frame, pata + 10))})`}}>
                            <Big size={28} color={W}>
                              ?
                            </Big>
                          </div>
                        ) : null}
                        {part && frame >= aadhi ? (
                          <div style={{position: 'absolute', right: 12, top: -18}}>
                            <Chip color={CO} size={26} mono>
                              orphan
                            </Chip>
                          </div>
                        ) : null}
                      </div>
                    );
                  })}
                  {frame >= list && frame <= sab + 6 ? <div style={{position: 'absolute', left: 0, right: 0, top: scanY, height: 8, background: `linear-gradient(90deg, transparent, ${GB}, transparent)`, boxShadow: `0 0 18px ${AQ}`}} /> : null}
                </div>
              </Panel>
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 560, width: 880}}>
          <Pop at={query}>
            <Panel title="How a query reads a plain folder" style={{height: 250}}>
              <div style={{padding: '14px 22px'}}>
                {[
                  {at: list, t: '1  LIST every file in orders/', c: NAVY},
                  {at: sab, t: '2  read whatever it finds', c: NAVY},
                  {at: pata, t: '3  complete or half-written? no idea', c: CO},
                ].map((r) => (
                  <div key={r.t} style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: r.c, height: 56, display: 'flex', alignItems: 'center', opacity: prog(frame, r.at, 8), transform: `translateX(${(1 - prog(frame, r.at, 12)) * -30}px)`}}>
                    {r.t}
                  </div>
                ))}
              </div>
            </Panel>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 850, width: 880}}>
          <Pop at={fail}>
            <div style={{...card(CO), borderWidth: 2, backgroundColor: T_CO, padding: '18px 24px', display: 'flex', alignItems: 'center', gap: 18, transform: `translateX(${wiggle(frame, fail + 2, 6)}px)`}}>
              <Tick at={fail + 2} size={54} color={CO} mark="✗" />
              <div>
                <Big size={40} color={CO}>
                  Job failed at 50%
                </Big>
                <Mono size={28} color={NAVY} style={{letterSpacing: 0, marginTop: 6, opacity: prog(frame, padi - 10, 10)}}>
                  half-written files stay in the folder
                </Mono>
              </div>
            </div>
          </Pop>
          <Line at={padi + 8} size={42} color={CO}>
            → orphan junk the next query may read
          </Line>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 3. The layer stack ----------
const MAN = [
  {t: 'manifest-a.avro', d: ['06-01', '06-15'], m: ['₹120', '₹9,800']},
  {t: 'manifest-b.avro', d: ['06-16', '06-30'], m: ['₹90', '₹7,400']},
];
const Stack: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(3);
  const folder = atW('folder', 3);
  const list = atW('list', 3);
  const dat = atW('data', 3);
  const parquet = atW('Parquet', 3);
  const manifest = atW('manifest', 3);
  const file = atW('file', 3);
  const column = atW('column', 3);
  const min = atW('min', 3);
  const max = atW('max', 3);
  const mlist = atW('manifest', 3, 1);
  const snap = atW('snapshot', 3);
  const meta = atW('metadata', 3);
  const schema = atW('schema', 3);
  const snaps = atW('snapshots', 3);
  const glue = atW('Glue', 3);
  const pointer = atW('pointer', 3);
  const current = atW('current', 3);
  const chipsO = 1 - prog(frame, glue - 16, 12);
  const colHl = (c: number) => (c === 1 && frame >= min) || (c === 2 && frame >= max);
  return (
    <Segment n={3}>
      <Box>
        <Title at={a}>
          Iceberg: a <span style={{color: GB}}>list</span>, not a folder
        </Title>
        {/* temporary idea chips where the catalog will land */}
        {chipsO > 0 ? (
          <div style={{position: 'absolute', left: 0, top: 110, width: 880, display: 'flex', gap: 20, opacity: chipsO}}>
            <Pop at={folder}>
              <Chip color={CO} size={36}>
                table ≠ folder
              </Chip>
            </Pop>
            <Pop at={list}>
              <Chip color={GB} size={36} style={{transform: `scale(${1 + 0.06 * pulse(frame, list + 12)})`}}>
                table = list of files
              </Chip>
            </Pop>
          </div>
        ) : null}
        {/* catalog */}
        <div style={{position: 'absolute', left: 0, top: 104, width: 880}}>
          <Pop at={glue}>
            <Slab tag="CATALOG" color={DEEP} style={{height: 100}}>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <Big size={36} color={NAVY}>
                  Glue Data Catalog
                </Big>
                <div style={{opacity: prog(frame, current, 8), backgroundColor: `rgba(127,211,230,${0.25 + 0.5 * pulse(frame, current)})`, borderRadius: 10, padding: '4px 12px'}}>
                  <Mono size={28} color={DEEP} style={{letterSpacing: 0}}>
                    current → v1.json
                  </Mono>
                </div>
              </div>
            </Slab>
          </Pop>
        </div>
        <Arrow x1={440} y1={210} x2={440} y2={262} p={prog(frame, pointer, 12)} color={DEEP} w={7} />
        {/* metadata */}
        <div style={{position: 'absolute', left: 0, top: 270, width: 880}}>
          <Pop at={meta}>
            <Slab tag="METADATA FILE" color={GB} style={{height: 150}}>
              <Sweep at={meta + 6} dur={40} />
              <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: NAVY}}>metadata v1.json</div>
              <Mono size={26} color={MUT} style={{letterSpacing: 0, marginTop: 8, opacity: prog(frame, schema, 8)}}>
                schema: order_id · order_date · amount
              </Mono>
              <Mono size={26} color={MUT} style={{letterSpacing: 0, marginTop: 4, opacity: prog(frame, snaps, 8)}}>
                snapshots: snap-001 (current)
              </Mono>
            </Slab>
          </Pop>
        </div>
        <Arrow x1={440} y1={428} x2={440} y2={468} p={prog(frame, meta + 10, 10)} />
        {/* snapshot */}
        <div style={{position: 'absolute', left: 0, top: 476, width: 880}}>
          <Pop at={mlist}>
            <Slab tag="MANIFEST LIST = SNAPSHOT" color={CY} style={{height: 104}}>
              <Sweep at={snap} dur={36} />
              <div style={{display: 'flex', alignItems: 'baseline', gap: 20}}>
                <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: NAVY}}>snap-001</div>
                <Mono size={26} color={MUT} style={{letterSpacing: 0, opacity: prog(frame, snap, 8)}}>
                  → manifest-a, manifest-b
                </Mono>
              </div>
            </Slab>
          </Pop>
        </div>
        <Arrow x1={215} y1={588} x2={215} y2={624} p={prog(frame, mlist + 10, 10)} color={CY} />
        <Arrow x1={665} y1={588} x2={665} y2={624} p={prog(frame, mlist + 14, 10)} color={CY} />
        {/* manifests */}
        {MAN.map((m, i) => (
          <div key={m.t} style={{position: 'absolute', left: i * 450, top: 632, width: 430}}>
            <Pop at={manifest + i * 6}>
              <Slab tag="MANIFEST" color={CY} style={{height: 214}}>
                <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 28, color: NAVY}}>{m.t}</div>
                <div style={{marginTop: 8, opacity: prog(frame, column, 8)}}>
                  {[
                    ['column', 'min', 'max'],
                    ['order_date', m.d[0], m.d[1]],
                    ['amount', m.m[0], m.m[1]],
                  ].map((r, ri) => (
                    <div key={ri} style={{display: 'flex', height: 40, alignItems: 'center', borderTop: ri ? `1.5px solid ${TRACK}` : undefined}}>
                      {r.map((c, ci) => (
                        <div key={ci} style={{width: ci ? 108 : 170, fontFamily: MONO, fontWeight: 600, fontSize: 26, color: ri === 0 ? MUT : NAVY, backgroundColor: ci && colHl(ci) && ri ? `rgba(127,211,230,${0.35 + 0.35 * pulse(frame, ci === 1 ? min : max)})` : undefined, borderRadius: 6, paddingLeft: 6, whiteSpace: 'nowrap'}}>
                          {c}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </Slab>
            </Pop>
          </div>
        ))}
        {[0, 1, 2, 3].map((k) => (
          <Arrow key={k} x1={k < 2 ? 215 : 665} y1={854} x2={110 + k * 220} y2={892} p={prog(frame, file - 10 + k * 4, 10)} color={GREY} w={4} />
        ))}
        {/* data files */}
        <div style={{position: 'absolute', left: 0, top: 900, width: 880}}>
          <Pop at={dat}>
            <Slab tag="DATA FILES · PARQUET" color={MUT} style={{height: 160}}>
              <div style={{display: 'flex', gap: 14, marginTop: 4}}>
                {[0, 1, 2, 3].map((k) => (
                  <div key={k} style={{opacity: prog(frame, parquet + k * 5, 8), transform: `translateY(${(1 - prog(frame, parquet + k * 5, 12)) * 20}px)`}}>
                    <FileTile name={`part-000${k + 1}`} sub="parquet" w={198} h={104} />
                  </div>
                ))}
              </div>
            </Slab>
          </Pop>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 4. How a write works ----------
const COLX = [0, 500];
const COLW = 380;
const WriteScene: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(4);
  const parquet = atW('Parquet', 4);
  const reader = atW('reader', 4);
  const manifests = atW('manifests', 4);
  const snap = atW('snapshot', 4);
  const meta = atW('metadata', 4);
  const step = atW('step', 4);
  const flip = atW('version', 4, 1);
  const pehle = atW('पहले', 4, 1);
  const baad = atW('बाद', 4);
  const aadha = atW('आधा', 4);
  const fail = atW('fail', 4);
  const hila = atW('हिला', 4);
  const asar = atW('असर', 4);
  const sw = springAt(frame, flip, 13);
  const flipped = frame >= flip;
  const tx = 190 + (690 - 190) * (frame >= flip ? sw : 0);
  const layers = [
    {y: 270, h: 84, n: ['metadata v1.json', 'metadata v2.json'], at: meta, c: GB},
    {y: 380, h: 74, n: ['snap-001', 'snap-002'], at: snap, c: CY},
    {y: 480, h: 74, n: ['manifest-a', 'manifest-c'], at: manifests, c: CY},
  ];
  return (
    <Segment n={4}>
      <Box>
        <Title at={a}>
          How a <span style={{color: GB}}>write</span> works
        </Title>
        {/* catalog */}
        <div style={{position: 'absolute', left: 250, top: 96, width: 380}}>
          <Pop at={a + 8}>
            <div style={{...card(DEEP), borderWidth: 2, height: 100, padding: '12px 20px', textAlign: 'center', position: 'relative', overflow: 'hidden'}}>
              <Sweep at={flip} dur={26} />
              <Big size={34} color={NAVY}>
                Glue Data Catalog
              </Big>
              <Mono size={28} color={DEEP} style={{letterSpacing: 0, marginTop: 4}}>
                current = {flipped && sw > 0.5 ? 'v2' : 'v1'}
              </Mono>
            </div>
          </Pop>
        </div>
        <Arrow x1={440} y1={198} x2={tx} y2={262} p={prog(frame, a + 14, 10)} color={DEEP} w={8} />
        {frame >= step && frame < flip ? (
          <div style={{position: 'absolute', left: 646, top: 120}}>
            <Pop at={step}>
              <Chip color={DEEP} size={28}>
                one atomic step
              </Chip>
            </Pop>
          </div>
        ) : null}
        {[0, 1].map((c) =>
          layers.map((l, li) => {
            const ghost = c === 1 && !flipped;
            const vis = c === 0 ? prog(frame, a + 10 + li * 3, 8) : prog(frame, l.at, 8);
            return (
              <div key={`${c}-${li}`} style={{position: 'absolute', left: COLX[c], top: l.y, width: COLW, opacity: vis * (c === 0 && flipped ? 0.55 : 1), transform: `translateY(${(1 - vis) * 20}px)`}}>
                <Slab color={li === 0 ? (c ? (flipped ? GR : l.c) : flipped ? GREY : GR) : l.c} tag={li === 0 ? (c ? (flipped ? 'v2 · LIVE' : 'v2 · WRITING') : flipped ? 'v1 · OLD' : 'v1 · LIVE') : undefined} ghost={ghost} style={{height: l.h}}>
                  <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 28, color: ghost ? MUT : NAVY, marginTop: li === 0 ? 2 : -4}}>{l.n[c]}</div>
                </Slab>
              </div>
            );
          }),
        )}
        {/* data files row */}
        {[0, 1].map((c) => (
          <div key={c} style={{position: 'absolute', left: COLX[c], top: 584, width: COLW, display: 'flex', gap: 10}}>
            {[0, 1, 2].map((k) => {
              const at = c ? parquet + k * 8 : a + 16 + k * 3;
              const vis = prog(frame, at, 8);
              return (
                <div key={k} style={{opacity: vis * (c === 0 && flipped ? 0.55 : 1)}}>
                  <FileTile name={c ? `n-0${k + 1}` : `p-0${k + 1}`} state={c && !flipped ? 'ghost' : 'done'} w={120} h={76} />
                </div>
              );
            })}
          </div>
        ))}
        {frame >= reader && !flipped ? (
          <div style={{position: 'absolute', left: 520, top: 672}}>
            <Pop at={reader}>
              <Chip color={MUT} size={26}>
                👁 invisible to readers
              </Chip>
            </Pop>
          </div>
        ) : null}
        {/* readers */}
        {[
          {at: pehle, t: 'Before the flip', s: 'reader sees all v1'},
          {at: baad, t: 'After the flip', s: 'reader sees all v2'},
        ].map((r, i) => (
          <div key={r.t} style={{position: 'absolute', left: i * 450, top: 736, width: 430}}>
            <Pop at={r.at}>
              <div style={{...card(), height: 128, padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 16}}>
                <Tick at={r.at + 6} size={50} />
                <div>
                  <Big size={32} color={NAVY}>
                    {r.t}
                  </Big>
                  <Mono size={28} color={GR} style={{letterSpacing: 0, marginTop: 4}}>
                    {r.s}
                  </Mono>
                </div>
              </div>
            </Pop>
          </div>
        ))}
        <div style={{position: 'absolute', left: 0, top: 890, width: 880, display: 'flex', gap: 20, alignItems: 'center'}}>
          <Pop at={aadha}>
            <Chip color={GB} size={40} style={{transform: `scale(${1 + 0.05 * pulse(frame, aadha + 10)})`}}>
              Never half.
            </Chip>
          </Pop>
        </div>
        {/* failure path */}
        <div style={{position: 'absolute', left: 0, top: 980, width: 880}}>
          <Pop at={fail}>
            <div style={{...card(), backgroundColor: frame >= asar ? T_GR : W, height: 100, padding: '0 22px', display: 'flex', alignItems: 'center', gap: 16, position: 'relative', overflow: 'hidden'}}>
              <Chip color={CO} size={28}>
                ✗ job crashes
              </Chip>
              <Mono size={28} color={NAVY} style={{letterSpacing: 0, opacity: prog(frame, hila, 8)}}>
                pointer stays on v1
              </Mono>
              <div style={{marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10, opacity: prog(frame, asar, 8)}}>
                <Tick at={asar} size={44} />
                <Big size={30} color={GR}>
                  table fine
                </Big>
              </div>
              <Sweep at={asar} dur={30} color="rgba(46,158,106,0.25)" />
            </div>
          </Pop>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 5. How a read works ----------
const Q2 = 'SELECT * FROM orders WHERE order_date = current_date';
const DATES = ['06-01', '06-04', '06-07', '06-10', '06-13', '06-16', '06-18', '06-20', '06-24', '06-27', '06-30', '06-30'];
const MROWS = [
  {t: 'manifest-a', r: '06-01…06-10'},
  {t: 'manifest-b', r: '06-13…06-20'},
  {t: 'manifest-c', r: '06-24…06-30'},
];
const ReadScene: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(5);
  const query = atW('query', 5);
  const folder = atW('folder', 5);
  const cat = atW('Catalog', 5);
  const meta = atW('metadata', 5);
  const snap = atW('snapshot', 5);
  const man = atW('manifests', 5);
  const min = atW('min', 5);
  const aaj = atW('आज', 5);
  const baki = atW('बाकी', 5);
  const khole = atW('खोले', 5);
  const skip = atW('skip', 5);
  const plan = atW('planning', 5);
  const chain = [
    {y: 330, h: 80, t: 'Glue Data Catalog', at: cat, c: DEEP},
    {y: 440, h: 80, t: 'metadata v2.json', at: meta, c: GB},
    {y: 550, h: 80, t: 'snap-002', at: snap, c: CY},
  ];
  const lit = (at: number) => frame >= at;
  const skipped = (i: number) => (i < 4 ? frame >= baki + i * 2 : i < 8 ? frame >= baki + 10 + (i - 4) * 2 : i < 10 ? frame >= khole + (i - 8) * 3 : false);
  const opened = DATES.filter((_, i) => i >= 10).length;
  return (
    <Segment n={5}>
      <Box>
        <Title at={a}>
          How a <span style={{color: GB}}>read</span> works
        </Title>
        <div style={{position: 'absolute', left: 0, top: 96, width: 880}}>
          <Pop at={a + 6}>
            <Panel title="Athena" right={frame >= query && frame < skip ? <Spinner size={34} /> : <Tick at={skip} size={36} />} style={{height: 140}}>
              <div style={{padding: '14px 18px'}}>
                <div style={{backgroundColor: NAVY, borderRadius: 12, padding: '8px 14px', fontFamily: MONO, fontWeight: 600, fontSize: 26, color: AQ, minHeight: 36, whiteSpace: 'nowrap'}}>
                  {typed(Q2, frame, a + 8, 40)}
                </div>
              </div>
            </Panel>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 262}}>
          <Pop at={folder}>
            <Chip color={CO} size={28}>
              ✗ no folder LIST
            </Chip>
          </Pop>
        </div>
        {frame >= aaj ? (
          <div style={{position: 'absolute', left: 450, top: 262}}>
            <Pop at={aaj}>
              <Chip color={GB} size={28} mono>
                today = 06-30
              </Chip>
            </Pop>
          </div>
        ) : null}
        {/* metadata chain */}
        {chain.map((c, i) => (
          <React.Fragment key={c.t}>
            <div style={{position: 'absolute', left: 0, top: c.y, width: 400}}>
              <Pop at={query + i * 4}>
                <div style={{...card(lit(c.at) ? c.c : LINE), borderWidth: lit(c.at) ? 3 : 1.5, height: c.h, display: 'flex', alignItems: 'center', padding: '0 20px', boxShadow: lit(c.at) ? `0 0 0 6px rgba(127,211,230,0.35), ${SHADOW}` : SHADOW}}>
                  <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 28, color: NAVY}}>{c.t}</div>
                </div>
              </Pop>
            </div>
            <Arrow x1={200} y1={c.y + c.h + 2} x2={200} y2={c.y + c.h + 28} p={prog(frame, chain[i + 1]?.at ?? man, 8)} />
          </React.Fragment>
        ))}
        {/* traveller dot */}
        {(() => {
          const ys = [chain[0].y + 40, chain[1].y + 40, chain[2].y + 40, 700];
          const ts = [cat, meta, snap, man];
          if (frame < cat || frame > man + 20) return null;
          let y = ys[0];
          for (let k = 1; k < 4; k++) y = frame >= ts[k] ? ys[k] : frame > ts[k - 1] ? ys[k - 1] + (ys[k] - ys[k - 1]) * prog(frame, ts[k] - 12, 12) : y;
          return <div style={{position: 'absolute', left: 360, top: y - 14, width: 28, height: 28, borderRadius: 14, backgroundColor: GB, boxShadow: `0 0 0 8px rgba(127,211,230,0.5)`, zIndex: 7}} />;
        })()}
        {/* manifests with min/max */}
        <div style={{position: 'absolute', left: 0, top: 660, width: 400}}>
          <Pop at={query + 12}>
            <div style={{...card(lit(man) ? CY : LINE), borderWidth: lit(man) ? 3 : 1.5, height: 300, padding: '12px 18px', boxShadow: lit(man) ? `0 0 0 6px rgba(127,211,230,0.35), ${SHADOW}` : SHADOW}}>
              <Mono size={26} color={MUT} style={{letterSpacing: 0}}>
                manifests · min…max
              </Mono>
              {MROWS.map((m, i) => {
                const sk = i < 2 && frame >= baki + i * 10;
                const hit = i === 2 && frame >= aaj + 10;
                return (
                  <div key={m.t} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 78, borderTop: `1.5px solid ${TRACK}`, opacity: sk ? 0.45 : 1}}>
                    <div>
                      <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 26, color: NAVY}}>{m.t}</div>
                      <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 26, color: GB, opacity: prog(frame, min, 8)}}>{m.r}</div>
                    </div>
                    {sk ? (
                      <Chip color={CO} size={26}>
                        skip
                      </Chip>
                    ) : hit ? (
                      <Chip color={GR} size={26}>
                        match
                      </Chip>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </Pop>
        </div>
        {/* data files */}
        <div style={{position: 'absolute', left: 440, top: 330, width: 440, height: 580}}>
          {DATES.map((d, i) => {
            const sk = skipped(i);
            const hot = i >= 10 && frame >= skip;
            return (
              <div key={i} style={{position: 'absolute', left: (i % 3) * 150, top: Math.floor(i / 3) * 150, opacity: prog(frame, query + 16 + i * 2, 8), transform: hot ? `scale(${1 + 0.05 * pulse(frame, skip + 6)})` : undefined}}>
                <FileTile name={d} sub={sk ? 'skipped' : 'parquet'} state={hot ? 'hot' : sk ? 'skip' : 'done'} w={142} h={132} />
              </div>
            );
          })}
        </div>
        <div style={{position: 'absolute', left: 0, top: 984, width: 880}}>
          <Pop at={skip}>
            <Big size={44} color={NAVY}>
              Opened <span style={{color: GB}}>{opened} of 12</span> files · no listing
            </Big>
          </Pop>
          <Line at={plan} size={40} color={CY}>
            → fast planning, even on huge tables
          </Line>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 6. Two writers + snapshots ----------
const Writers: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(6);
  const jobs = atW('jobs', 6);
  const ptr = atW('pointer', 6);
  const win = atW('जीतता', 6);
  const dekh = atW('देखता', 6);
  const nae = atW('नए', 6);
  const commit = atW('commit', 6);
  const purane = atW('पुराने', 6);
  const expire = atW('expire', 6);
  const kal = atW('कल', 6);
  const time = atW('time', 6);
  const cur = frame >= commit ? 'v4' : frame >= win ? 'v3' : 'v2';
  const race = (k: number) => interpolate(frame, [jobs + 6, win - 2], [0.1, k ? 0.93 : 1], clamp);
  const redo = interpolate(frame, [nae, commit], [0, 1], clamp);
  const NX = [90, 300, 510, 720];
  const nodeAt = [a, a, win, commit];
  return (
    <Segment n={6}>
      <Box>
        <Title at={a}>
          Two writers at <span style={{color: CO}}>once</span>?
        </Title>
        <div style={{position: 'absolute', left: 250, top: 96, width: 380}}>
          <Pop at={a + 6}>
            <div style={{...card(DEEP), borderWidth: 2, height: 104, padding: '12px 20px', textAlign: 'center', position: 'relative', overflow: 'hidden'}}>
              <Sweep at={win} dur={24} />
              <Sweep at={commit} dur={24} />
              <Big size={34} color={NAVY}>
                Glue Data Catalog
              </Big>
              <Mono size={30} color={DEEP} style={{letterSpacing: 0, marginTop: 4}}>
                current = {cur}
              </Mono>
            </div>
          </Pop>
        </div>
        {/* race arrows */}
        <Arrow x1={190} y1={290} x2={300} y2={210} p={prog(frame, ptr, 12)} color={frame >= win ? GR : GB} dashed />
        <Arrow x1={690} y1={290} x2={580} y2={210} p={prog(frame, ptr + 4, 12)} color={frame >= commit ? GR : frame >= win ? CO : GB} dashed />
        {[0, 1].map((k) => {
          const won = k === 0 && frame >= win;
          const lost = k === 1 && frame >= dekh && frame < commit;
          const done2 = k === 1 && frame >= commit;
          const bar = k === 0 ? race(0) : frame >= nae ? redo : race(1);
          return (
            <div key={k} style={{position: 'absolute', left: k * 500, top: 300, width: 380}}>
              <Pop at={jobs + k * 6}>
                <div style={{...card(won || done2 ? GR : lost ? CO : LINE), borderWidth: 2, height: 220, padding: '18px 20px', transform: lost ? `translateX(${wiggle(frame, dekh + 2, 6)}px)` : undefined}}>
                  <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                    <Big size={38} color={NAVY}>
                      Job {k ? 'B' : 'A'}
                    </Big>
                    {won || done2 ? <Tick at={k ? commit : win} size={44} /> : lost ? <Tick at={dekh} size={44} color={CO} mark="✗" /> : <Spinner size={38} />}
                  </div>
                  <div style={{height: 22, borderRadius: 11, backgroundColor: TRACK, overflow: 'hidden', marginTop: 16}}>
                    <div style={{width: `${bar * 100}%`, height: '100%', backgroundColor: won || done2 ? GR : lost ? CO : GB}} />
                  </div>
                  <Mono size={28} color={won || done2 ? GR : lost ? CO : NAVY} style={{letterSpacing: 0, marginTop: 16}}>
                    {won ? 'committed v3' : done2 ? 'committed v4' : k === 1 && frame >= nae ? 're-apply on v3…' : lost ? 'v2 changed → v3' : 'flip v2 → ?'}
                  </Mono>
                </div>
              </Pop>
            </div>
          );
        })}
        {/* snapshot timeline */}
        <div style={{position: 'absolute', left: 0, top: 580, width: 880}}>
          <Pop at={a + 12}>
            <Panel title="snapshots" right={frame >= expire ? <Chip size={26}>kept until you expire them</Chip> : null} style={{height: 220}}>
              <div style={{position: 'relative', height: 160}}>
                <Sweep at={purane} dur={40} />
                <div style={{position: 'absolute', left: 90, right: 120, top: 68, height: 6, borderRadius: 3, backgroundColor: LINE}} />
                {NX.map((x, i) => {
                  const on = frame >= nodeAt[i];
                  const isCur = (i === 1 && cur === 'v2') || (i === 2 && cur === 'v3') || (i === 3 && cur === 'v4');
                  return (
                    <div key={i} style={{position: 'absolute', left: x - 40, top: 31, width: 80, textAlign: 'center', opacity: on ? 1 : 0, transform: `scale(${on ? springAt(frame, nodeAt[i], 11) : 0})`}}>
                      <div style={{width: 80, height: 80, borderRadius: 40, backgroundColor: isCur ? GB : W, border: `3px solid ${GB}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: frame >= purane ? `0 0 0 ${4 + 6 * pulse(frame, purane + i * 5)}px rgba(127,211,230,0.45)` : SHADOW}}>
                        <Big size={32} color={isCur ? W : GB}>
                          v{i + 1}
                        </Big>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Panel>
          </Pop>
        </div>
        {/* time travel */}
        <div style={{position: 'absolute', left: 0, top: 840, width: 880}}>
          <Pop at={kal}>
            <div style={{...card(), height: 92, padding: '0 22px', display: 'flex', alignItems: 'center', gap: 16}}>
              <Mono size={30} color={NAVY} style={{letterSpacing: 0}}>
                query yesterday&apos;s table → reads v2
              </Mono>
            </div>
          </Pop>
        </div>
        <Arrow x1={300} y1={836} x2={300} y2={760} p={prog(frame, kal + 8, 12)} color={GB} />
        <div style={{position: 'absolute', left: 0, top: 966}}>
          <Pop at={time}>
            <Chip color={DEEP} size={40} style={{transform: `scale(${1 + 0.05 * pulse(frame, time + 10)})`}}>
              ⏱ Time travel: next reel →
            </Chip>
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
  const ice = atW('Iceberg', 7);
  const ek = atW('एक', 7, 1);
  const list = atW('list', 7);
  const aap = atW('आपका', 7);
  const ice2 = atW('Iceberg', 7, 1);
  const comment = atW('Comment', 7);
  const batao = atW('बताइए', 7);
  const follow = atW('Follow', 7);
  const breathe = frame >= follow + 12 ? 1 + 0.04 * Math.sin((frame - follow) / 5) : 1;
  return (
    <Segment n={7}>
      <Box>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center'}}>
          <Pop at={a + 2}>
            <div style={{...card(), padding: '30px 30px', width: 880, position: 'relative', overflow: 'hidden'}}>
              <Sweep at={list} dur={34} />
              <Big size={50} color={NAVY}>
                <Stagger text="An Iceberg table isn't a folder." at={ice} gap={6} />
              </Big>
              <Big size={50} color={GB} style={{marginTop: 10}}>
                <Stagger text="It's a pointer to a list of files." at={ek} gap={6} />
              </Big>
            </div>
          </Pop>
          <Pop at={aap - 4} style={{marginTop: 56}}>
            <div style={{...card(GB), borderWidth: 3, padding: '30px 34px', position: 'relative', overflow: 'hidden'}}>
              <Sweep at={batao} dur={34} />
              <Big size={64} color={NAVY} style={{position: 'relative'}}>
                <Stagger text="Plain folders or Iceberg?" at={aap} gap={8} color={(w) => (w.startsWith('Iceberg') && frame >= ice2 ? GB : undefined)} />
              </Big>
              <div style={{position: 'relative', marginTop: 18, opacity: prog(frame, comment - 4, 10), transform: `translateY(${(1 - prog(frame, comment - 4, 12)) * 20}px)`}}>
                <Big size={48} color={CY}>
                  Tell me in the comments <span style={{display: 'inline-block', transform: `translateY(${frame >= comment ? 16 * Math.abs(Math.sin((frame - comment) / 7)) : 0}px)`}}>👇</span>
                </Big>
              </div>
            </div>
          </Pop>
          <Pop at={aap + 14} style={{marginTop: 56}}>
            <LogoMark size={190} bg grow={prog(frame, aap + 16, 90)} />
          </Pop>
          <Pop at={comment - 10} style={{marginTop: 24}}>
            <Big size={64} color={NAVY}>
              {CHANNEL}
            </Big>
            <Big size={46} color={MUT} style={{marginTop: 10}}>
              AWS Data · Iceberg
            </Big>
          </Pop>
          <Pop at={follow} style={{marginTop: 50}}>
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

export const ReelCqIcebergHi: React.FC = () => (
  <R.Shell series="AWS DATA · ICEBERG" glow={[]} noHook>
    <Page />
    <AbsoluteFill style={{transform: 'translateY(120px)'}}>
      <Hook />
      <Folder />
      <Stack />
      <WriteScene />
      <ReadScene />
      <Writers />
      <Cta />
    </AbsoluteFill>
    <Intro />
  </R.Shell>
);
