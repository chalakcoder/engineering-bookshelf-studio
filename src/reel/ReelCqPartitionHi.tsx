import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {HEAD, MONO} from '../common';
import {CHANNEL, LogoMark} from '../brand';
import data from '../reel-cq-partition-hi.json';
import {Big, Mono, Pop, Stagger, clamp, createReel, prog, springAt, wiggle} from './kit';

/** Curiosity reel · AWS Data · Partitioning in S3 + Athena (Hinglish audio, English visuals).
 *  Own "Receipt" theme: warm dotted paper, torn-edge receipts with dotted leaders, rubber stamps. */
const R = createReel(data);
const {segFrom, Segment} = R;
export const REELCQ_PARTITION_FRAMES = R.FRAMES;

// ---------- Theme: Receipt ----------
const PAPER = '#FAF7F0';
const INK = '#23262B';
const GRN = '#1D6B4F'; // money green: savings
const RED = '#D1495B'; // bill red: expensive
const MUS = '#E0A526'; // mustard: highlight / warning
const SL = '#3D5A80'; // slate blue: folders / structure
const SL_D = '#2B4160'; // dark slate: series pill
const MUT = '#8A857A';
const W = '#FFFFFF';
const LINE = '#E4DED1';
const T_GRN = '#E3F0EA';
const T_RED = '#F9E3E6';
const T_MUS = '#FBF0D4';
const T_SL = '#E3E9F1';
const TRACK = '#EEE8DC';
const CODE_BG = '#F3EFE6';
const SHADOW = '0 2px 0 rgba(35,38,43,0.05), 0 10px 24px rgba(35,38,43,0.09)';
const PAGE_BG: React.CSSProperties = {
  backgroundColor: PAPER,
  backgroundImage: `radial-gradient(rgba(35,38,43,0.07) 1.1px, transparent 1.6px), linear-gradient(180deg, rgba(255,255,255,0.0), rgba(224,165,38,0.05))`,
  backgroundSize: '12px 12px, 100% 100%',
};
const card = (border = LINE, extra?: React.CSSProperties): React.CSSProperties => ({backgroundColor: W, border: `2px solid ${border}`, borderRadius: 12, boxShadow: SHADOW, boxSizing: 'border-box', ...extra});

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
const Spinner: React.FC<{color?: string; size?: number}> = ({color = INK, size = 34}) => {
  const frame = useCurrentFrame();
  return <div style={{width: size, height: size, borderRadius: size / 2, border: `${Math.max(6, Math.round(size / 5))}px solid ${TRACK}`, borderTopColor: color, borderRightColor: color, boxSizing: 'border-box', transform: `rotate(${frame * 9}deg)`, flexShrink: 0}} />;
};

const Tick: React.FC<{at: number; size?: number; color?: string; mark?: string}> = ({at: a, size = 44, color = GRN, mark = '✓'}) => {
  const frame = useCurrentFrame();
  const s = springAt(frame, a, 9);
  return (
    <div style={{width: size, height: size, borderRadius: size / 2, backgroundColor: color, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${s})`, opacity: Math.min(1, s * 2), flexShrink: 0}}>
      <Big size={size * 0.56} color={W}>
        {mark}
      </Big>
    </div>
  );
};

const Chip: React.FC<{color?: string; ink?: string; size?: number; mono?: boolean; style?: React.CSSProperties; children: React.ReactNode}> = ({color = SL, ink = W, size = 28, mono, style, children}) => (
  <div style={{display: 'inline-block', backgroundColor: color, color: ink, borderRadius: 8, padding: '6px 18px', fontFamily: mono ? MONO : HEAD, fontWeight: mono ? 600 : 700, fontSize: size, whiteSpace: 'nowrap', ...style}}>{children}</div>
);

/** Rubber stamp that slams in on `at`. */
const Stamp: React.FC<{at: number; color: string; rot?: number; size?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({at, color, rot = -10, size = 46, style, children}) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const p = prog(frame, at, 7);
  return (
    <div style={{position: 'absolute', zIndex: 8, transform: `rotate(${rot}deg) scale(${1.7 - 0.7 * p})`, opacity: 0.92 * Math.min(1, p * 1.5), border: `5px solid ${color}`, borderRadius: 10, padding: '2px 18px', boxShadow: `inset 0 0 0 3px ${PAPER}, inset 0 0 0 6px ${color}`, fontFamily: HEAD, fontWeight: 800, fontSize: size, letterSpacing: 3, color, whiteSpace: 'nowrap', mixBlendMode: 'multiply', backgroundColor: 'rgba(255,255,255,0.35)', ...style}}>
      {children}
    </div>
  );
};

/** Torn-edge receipt paper. */
const zig = (w: number, h: number, t = 16, d = 9) => {
  const n = Math.ceil(w / t);
  const top: string[] = [];
  const bot: string[] = [];
  for (let i = 0; i <= n; i++) top.push(`${Math.min(w, i * t)}px ${i % 2 ? 0 : d}px`);
  for (let i = 0; i <= n; i++) bot.push(`${Math.max(0, w - i * t)}px ${i % 2 ? h : h - d}px`);
  return `polygon(${top.join(',')},${bot.join(',')})`;
};
const Receipt: React.FC<{w: number; h: number; reveal?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({w, h, reveal = 1, style, children}) => (
  <div style={{position: 'relative', width: w, height: h * reveal, overflow: 'hidden', filter: 'drop-shadow(0 6px 10px rgba(35,38,43,0.14))', ...style}}>
    <div style={{position: 'absolute', left: 0, bottom: 0, width: w, height: h, backgroundColor: W, clipPath: zig(w, h), padding: '26px 24px', boxSizing: 'border-box'}}>{children}</div>
  </div>
);
const RLine: React.FC<{l: React.ReactNode; r: React.ReactNode; color?: string; size?: number; o?: number; bold?: boolean}> = ({l, r, color = INK, size = 28, o = 1, bold}) => (
  <div style={{display: 'flex', alignItems: 'baseline', fontFamily: MONO, fontWeight: bold ? 800 : 600, fontSize: size, color, opacity: o, marginTop: 10, whiteSpace: 'nowrap'}}>
    <span>{l}</span>
    <span style={{flex: 1, borderBottom: `3px dotted ${MUT}`, margin: '0 10px', transform: 'translateY(-7px)'}} />
    <span>{r}</span>
  </div>
);

/** Slate folder with a tab. */
const Folder: React.FC<{label: string; w: number; h?: number; color?: string; tint?: string; size?: number; style?: React.CSSProperties}> = ({label, w, h = 58, color = SL, tint = T_SL, size = 28, style}) => (
  <div style={{position: 'relative', width: w, height: h + 10, ...style}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: Math.min(110, w * 0.4), height: 16, borderRadius: '8px 8px 0 0', backgroundColor: color}} />
    <div style={{position: 'absolute', left: 0, top: 10, width: w, height: h, borderRadius: '0 10px 10px 10px', backgroundColor: tint, border: `2.5px solid ${color}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', paddingLeft: 16, fontFamily: MONO, fontWeight: 600, fontSize: size, color: INK, whiteSpace: 'nowrap', overflow: 'hidden'}}>{label}</div>
  </div>
);

/** SQL with light syntax colour. */
const KW = /^(SELECT|FROM|WHERE|AND|DATE|TIMESTAMP|SUM|CREATE|EXTERNAL|TABLE|PARTITIONED|BY|LOCATION|MSCK|REPAIR|TBLPROPERTIES|int)$/;
const Code: React.FC<{text: string}> = ({text}) => (
  <>
    {text.split(/('[^']*'?|\b\w+\b)/).map((p, i) => (
      <span key={i} style={{color: p.startsWith("'") ? GRN : KW.test(p) ? SL : /^\d+$/.test(p) ? RED : INK, fontWeight: KW.test(p) ? 800 : 600}}>
        {p}
      </span>
    ))}
  </>
);
type CL = {t: string; at: number; cps?: number; hl?: number};
const Editor: React.FC<{title?: string; right?: React.ReactNode; lines: CL[]; size?: number; h?: number; border?: string}> = ({title = 'Athena · query editor', right, lines, size = 28, h, border = LINE}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{...card(border), overflow: 'hidden', height: h}}>
      <div style={{height: 54, backgroundColor: T_SL, borderBottom: `2px solid ${LINE}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 18px'}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 26, color: SL_D}}>{title}</div>
        {right}
      </div>
      <div style={{margin: 14, backgroundColor: CODE_BG, borderRadius: 8, padding: '8px 14px'}}>
        {lines.map((l, i) => {
          const s = typed(l.t, frame, l.at, l.cps ?? 40);
          const typing = frame >= l.at && s.length < l.t.length;
          return (
            <div key={i} style={{fontFamily: MONO, fontSize: size, lineHeight: 1.5, minHeight: size * 1.5, whiteSpace: 'pre', backgroundColor: l.hl !== undefined && frame >= l.hl ? `rgba(224,165,38,${0.25 + 0.3 * pulse(frame, l.hl)})` : undefined, borderRadius: 6}}>
              <Code text={s} />
              {typing ? <span style={{display: 'inline-block', width: 12, height: '0.9em', marginLeft: 2, verticalAlign: '-0.1em', backgroundColor: INK, opacity: Math.floor(frame / 10) % 2 ? 0 : 1}} /> : null}
            </div>
          );
        })}
      </div>
    </div>
  );
};

const Sweep: React.FC<{at: number; dur?: number; color?: string}> = ({at: a, dur = 30, color = 'rgba(224,165,38,0.45)'}) => {
  const frame = useCurrentFrame();
  const p = (frame - a) / dur;
  if (p <= 0 || p >= 1) return null;
  return <div style={{position: 'absolute', top: 0, bottom: 0, left: `${-35 + 135 * p}%`, width: '35%', background: `linear-gradient(90deg, transparent, ${color}, transparent)`, pointerEvents: 'none', zIndex: 5}} />;
};

const Title: React.FC<{at: number; children: React.ReactNode}> = ({at, children}) => (
  <Pop at={at}>
    <Big size={64} color={INK}>
      {children}
    </Big>
  </Pop>
);
const Line: React.FC<{at: number; size?: number; color?: string; children: React.ReactNode}> = ({at, size = 44, color = INK, children}) => (
  <Pop at={at}>
    <Big size={size} color={color} style={{marginTop: 10}}>
      {children}
    </Big>
  </Pop>
);

// ---------- Background ----------
const Page: React.FC = () => (
  <AbsoluteFill style={PAGE_BG}>
    <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: 10, backgroundColor: GRN}} />
    <div style={{position: 'absolute', left: 56, top: 172, width: 392, height: 64, borderRadius: 12, backgroundColor: SL_D}} />
  </AbsoluteFill>
);

// ---------- Cover / opening card ----------
const MiniReceipt: React.FC<{t: string; gb: string; cost: string; color: string; stamp: string; rot: number}> = ({t, gb, cost, color, stamp, rot}) => (
  <div style={{position: 'relative'}}>
    <Receipt w={420} h={350}>
      <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 28, color: INK, textAlign: 'center'}}>{t}</div>
      <RLine l="Scanned" r={gb} />
      <RLine l="Rate" r="$5/TB" />
      <div style={{borderTop: `3px dashed ${LINE}`, marginTop: 14}} />
      <RLine l="TOTAL" r={cost} color={color} size={36} bold />
    </Receipt>
    <Stamp at={-100} color={color} rot={rot} size={40} style={{left: 70, top: 262}}>
      {stamp}
    </Stamp>
  </div>
);
const CoverBody: React.FC<{inReel?: boolean}> = ({inReel}) => (
  <AbsoluteFill style={{fontFamily: HEAD, ...(inReel ? {} : PAGE_BG)}}>
    {inReel ? null : (
      <>
        <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: 10, backgroundColor: GRN}} />
        <div style={{position: 'absolute', left: 56, top: 172, width: 392, height: 64, borderRadius: 12, backgroundColor: SL_D}} />
        <div style={{position: 'absolute', left: 80, top: 190, fontFamily: MONO, fontSize: 30, fontWeight: 600, color: W, letterSpacing: 2}}>AWS DATA · ATHENA</div>
      </>
    )}
    <div style={{position: 'absolute', left: 80, top: 320, width: 920}}>
      <Chip color={GRN} mono size={34} style={{letterSpacing: 2}}>
        AMAZON ATHENA + S3
      </Chip>
      <div style={{fontWeight: 700, fontSize: 100, lineHeight: 1.08, letterSpacing: -2, color: INK, marginTop: 30}}>
        <div>Same query.</div>
        <div>
          <span style={{color: RED}}>₹850</span> vs <span style={{color: GRN}}>₹2</span>.
        </div>
        <div style={{color: MUS}}>Why?</div>
      </div>
      <div style={{fontWeight: 500, fontSize: 52, color: MUT, marginTop: 18}}>Partitioning, explained</div>
      <div style={{display: 'flex', gap: 40, marginTop: 56}}>
        <MiniReceipt t="NO PARTITIONS" gb="2.00 TB" cost="₹850" color={RED} stamp="EXPENSIVE" rot={-10} />
        <MiniReceipt t="PARTITIONED" gb="5 GB" cost="₹2" color={GRN} stamp="PAID ₹2" rot={8} />
      </div>
    </div>
    <div style={{position: 'absolute', left: 80, top: 1450, display: 'flex', alignItems: 'center', gap: 20}}>
      <LogoMark size={76} bg />
      <div style={{fontWeight: 700, fontSize: 40, color: INK}}>{CHANNEL}</div>
    </div>
  </AbsoluteFill>
);

/** 1080×1920 cover still in the Receipt theme. */
export const ReelCqPartitionCover: React.FC = () => <CoverBody />;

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

// ---------- 1. Hook: two receipts ----------
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const ath = atW('Athena', 1);
  const kal = atW('कल', 1);
  const query = atW('query', 1);
  const result = atW('Result', 1);
  const dat = atW('data', 1);
  const tb = atW('terabyte', 1);
  const bill = atW('बिल', 1);
  const rupay = atW('रुपये', 1);
  const vahi = atW('वही', 1);
  const part = atW('partitions', 1);
  const panch = atW('पाँच', 1);
  const do2 = atW('दो', 1, 1);
  const rupay2 = atW('रुपये', 1, 1);
  const farq = atW('फ़र्क़', 1);
  const scanned = 2 * prog(frame, dat + 6, 30);
  const r1 = prog(frame, result + 8, 62);
  const r2 = prog(frame, vahi, 40);
  return (
    <Segment n={1}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <Pop at={ath - 4}>
            <Editor
              right={frame >= query && frame < result ? <Spinner size={34} /> : frame >= result ? <Pop at={result}><Chip color={GRN} size={26}>Completed in 2.1 s ✓</Chip></Pop> : null}
              lines={[
                {t: 'SELECT SUM(amount) FROM sales', at: ath + 4},
                {t: "WHERE sale_date = DATE '2026-12-16'", at: kal, hl: kal + 30},
              ]}
            />
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 226}}>
          <Receipt w={430} h={500} reveal={r1}>
            <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 28, color: INK, textAlign: 'center'}}>ATHENA · NO PARTITIONS</div>
            <div style={{borderTop: `3px dashed ${LINE}`, marginTop: 12}} />
            <RLine l="Data scanned" r={`${scanned.toFixed(2)} TB`} o={prog(frame, dat, 8)} color={frame >= tb ? RED : INK} />
            <RLine l="Files read" r="3 yrs" o={prog(frame, dat + 10, 8)} />
            <RLine l="Rate" r="$5 / TB" o={prog(frame, tb, 8)} />
            <RLine l="Cost" r="$10.00" o={prog(frame, tb + 10, 8)} />
            <div style={{borderTop: `3px dashed ${LINE}`, marginTop: 16}} />
            <RLine l="TOTAL" r="≈ ₹850" color={RED} size={38} bold o={prog(frame, bill, 8)} />
          </Receipt>
          <Stamp at={rupay} color={RED} rot={-12} size={50} style={{left: 50, top: 410}}>
            EXPENSIVE
          </Stamp>
        </div>
        <div style={{position: 'absolute', left: 450, top: 226}}>
          <Receipt w={430} h={500} reveal={r2}>
            <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 28, color: INK, textAlign: 'center'}}>ATHENA · PARTITIONED</div>
            <div style={{borderTop: `3px dashed ${LINE}`, marginTop: 12}} />
            <RLine l="Data scanned" r="5 GB" color={GRN} o={prog(frame, panch, 8)} />
            <RLine l="Files read" r="1 day" o={prog(frame, part, 8)} />
            <RLine l="Rate" r="$5 / TB" o={prog(frame, panch + 8, 8)} />
            <RLine l="Cost" r="$0.025" o={prog(frame, panch + 16, 8)} />
            <div style={{borderTop: `3px dashed ${LINE}`, marginTop: 16}} />
            <RLine l="TOTAL" r="≈ ₹2" color={GRN} size={38} bold o={prog(frame, do2, 8)} />
          </Receipt>
          <Stamp at={rupay2} color={GRN} rot={9} size={50} style={{left: 100, top: 410}}>
            PAID ₹2
          </Stamp>
        </div>
        {/* scanned bars */}
        <div style={{position: 'absolute', left: 0, top: 770, width: 880, opacity: prog(frame, dat, 10)}}>
          {[
            {l: 'no partitions', w: 520 * Math.min(1, scanned / 2), c: RED, v: `${scanned.toFixed(2)} TB`, o: 1},
            {l: 'partitioned', w: 520 * 0.0025 + 6, c: GRN, v: '5 GB', o: prog(frame, panch, 8)},
          ].map((b) => (
            <div key={b.l} style={{display: 'flex', alignItems: 'center', gap: 14, height: 56, opacity: b.o}}>
              <Mono size={26} color={MUT} style={{letterSpacing: 0, width: 236, whiteSpace: 'nowrap'}}>
                {b.l}
              </Mono>
              <div style={{width: b.w, height: 30, borderRadius: 6, backgroundColor: b.c}} />
              <Mono size={28} color={b.c} style={{letterSpacing: 0, whiteSpace: 'nowrap'}}>
                {b.v}
              </Mono>
            </div>
          ))}
        </div>
        <div style={{position: 'absolute', left: 0, top: 910, width: 880}}>
          <Line at={farq} size={60}>
            Where did the
          </Line>
          <Line at={farq + 8} size={60} color={MUS}>
            difference come from?
          </Line>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 2. Athena bills what it reads ----------
const YEARS = ['2024', '2025', '2026'];
const Bills: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(2);
  const hisab = atW('हिसाब', 2);
  const jitna = atW('जितना', 2);
  const dollar = atW('dollar', 2);
  const lagbhag = atW('लगभग', 2);
  const sales = atW('sales', 2);
  const folder = atW('folder', 2);
  const kal = atW('कल', 2);
  const teen = atW('तीन', 2);
  const har = atW('हर', 2);
  const filter = atW('Filter', 2);
  const padhna = atW('पढ़ना', 2);
  const beamX = interpolate(frame, [teen, har + 40], [-60, 880], clamp);
  const opened = Math.round(interpolate(frame, [teen, har + 40], [0, 1095], clamp));
  const swing = frame >= dollar ? wiggle(frame, dollar, 8, 40) : 0;
  return (
    <Segment n={2}>
      <Box>
        <Title at={a}>
          Athena bills what it <span style={{color: RED}}>reads</span>
        </Title>
        {/* price tag */}
        <div style={{position: 'absolute', left: 0, top: 96, width: 420}}>
          <Pop at={hisab}>
            <div style={{position: 'relative', height: 150, backgroundColor: T_MUS, border: `3px solid ${MUS}`, borderRadius: '14px 70px 70px 14px', boxShadow: SHADOW, padding: '18px 26px', transform: `rotate(${-3 + swing * 0.5}deg)`, transformOrigin: '95% 50%'}}>
              <div style={{position: 'absolute', right: 34, top: 58, width: 30, height: 30, borderRadius: 15, backgroundColor: PAPER, border: `3px solid ${MUS}`}} />
              <Mono size={26} color={MUT} style={{letterSpacing: 1}}>
                PRICE
              </Mono>
              <Big size={frame >= lagbhag ? 50 : 40} color={INK}>
                {frame >= lagbhag ? `$${Math.round(1 + 4 * prog(frame, lagbhag, 24))} / TB` : 'per TB scanned'}
              </Big>
              <Mono size={26} color={MUT} style={{letterSpacing: 0, opacity: prog(frame, dollar + 10, 8)}}>
                scanned ≈ ₹425 / TB
              </Mono>
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 450, top: 104, width: 430}}>
          <Pop at={jitna}>
            <Receipt w={430} h={140} reveal={prog(frame, jitna, 70)}>
              <RLine l="you pay" r="TB read" size={28} />
              <RLine l="queries run" r="free" size={28} color={GRN} />
            </Receipt>
          </Pop>
        </div>
        {/* one flat folder */}
        <div style={{position: 'absolute', left: 0, top: 290, width: 880}}>
          <Pop at={sales}>
            <div style={{...card(SL), borderWidth: 2.5, height: 480, overflow: 'hidden', position: 'relative'}}>
              <div style={{height: 56, backgroundColor: T_SL, borderBottom: `2px solid ${LINE}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 18px'}}>
                <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 28, color: SL_D}}>📁 s3://shop/sales/{frame >= folder ? '  (one folder)' : ''}</div>
                <Mono size={28} color={frame >= teen ? RED : MUT} style={{letterSpacing: 0}}>
                  {frame >= teen ? `opened ${opened.toLocaleString('en-US')}` : '1,095 files'}
                </Mono>
              </div>
              <div style={{position: 'relative', padding: '10px 18px'}}>
                {YEARS.map((y, yi) => (
                  <div key={y} style={{display: 'flex', alignItems: 'flex-start', marginTop: 8}}>
                    <Mono size={28} color={INK} style={{letterSpacing: 0, width: 92, marginTop: 30}}>
                      {y}
                    </Mono>
                    <div style={{display: 'grid', gridTemplateColumns: 'repeat(18, 36px)', gap: 6}}>
                      {Array.from({length: 36}).map((_, k) => {
                        const idx = yi * 36 + k;
                        const x = 92 + (k % 18) * 42;
                        const read = frame >= teen && x < beamX;
                        const yday = yi === 2 && k === 35;
                        return <div key={k} style={{width: 36, height: 36, borderRadius: 5, backgroundColor: yday && frame >= kal ? MUS : read ? '#C9C2B4' : T_SL, border: `2px solid ${yday && frame >= kal ? INK : read ? MUT : SL}`, boxSizing: 'border-box', opacity: prog(frame, sales + 4 + idx * 0.5, 6), transform: yday && frame >= kal ? `scale(${1 + 0.35 * pulse(frame, kal)})` : undefined}} />;
                      })}
                    </div>
                  </div>
                ))}
                {frame >= teen && frame <= har + 44 ? <div style={{position: 'absolute', left: beamX, top: 0, width: 26, height: 400, background: `linear-gradient(90deg, transparent, rgba(209,73,91,0.55))`, borderRight: `5px solid ${RED}`}} /> : null}
                {frame >= kal ? (
                  <div style={{position: 'absolute', right: 20, top: 352}}>
                    <Pop at={kal}>
                      <Chip color={MUS} ink={INK} size={26}>
                        ↑ the only day you need
                      </Chip>
                    </Pop>
                  </div>
                ) : null}
              </div>
            </div>
          </Pop>
        </div>
        {/* read first, filter later */}
        <div style={{position: 'absolute', left: 0, top: 806, width: 880, display: 'flex', alignItems: 'center', gap: 16}}>
          <Pop at={padhna}>
            <div style={{...card(RED), width: 400, height: 110, padding: '14px 20px', backgroundColor: T_RED}}>
              <Mono size={26} color={RED} style={{letterSpacing: 0}}>
                step 1 · first
              </Mono>
              <Big size={34} color={INK}>
                Read all 2 TB
              </Big>
            </div>
          </Pop>
          <Big size={44} color={MUT} style={{opacity: prog(frame, padhna, 8)}}>
            →
          </Big>
          <Pop at={filter}>
            <div style={{...card(), width: 400, height: 110, padding: '14px 20px'}}>
              <Mono size={26} color={MUT} style={{letterSpacing: 0}}>
                step 2 · later
              </Mono>
              <Big size={34} color={INK}>
                Filter to 1 day
              </Big>
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 950, width: 880}}>
          <Line at={padhna + 10} size={42}>
            Filter comes later, <span style={{color: RED}}>reading comes first.</span>
          </Line>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 3. Partitions are folders ----------
type TRow = {label: string; lvl: number; at: number; faded?: boolean; hl?: number};
const Tree: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(3);
  const folders = atW('folders', 3);
  const column = atW('column', 3);
  const year = atW('year', 3);
  const y26 = atW('छब्बीस', 3);
  const month = atW('month', 3);
  const m12 = atW('बारह', 3);
  const day = atW('day', 3);
  const d17 = atW('सत्रह', 3);
  const har = atW('हर', 3);
  const folder = atW('folder', 3);
  const table = atW('Table', 3);
  const part = atW('partition', 3);
  const janta = atW('जानता', 3);
  const kahan = atW('कहाँ', 3);
  const rows: TRow[] = [
    {label: 'sales/', lvl: 0, at: folders},
    {label: 'year=2024/', lvl: 1, at: year, faded: true},
    {label: 'year=2025/', lvl: 1, at: year + 4, faded: true},
    {label: 'year=2026/', lvl: 1, at: year + 8, hl: y26},
    {label: 'month=11/', lvl: 2, at: month, faded: true},
    {label: 'month=12/', lvl: 2, at: month + 4, hl: m12},
    {label: 'day=16/', lvl: 3, at: day, faded: true},
    {label: 'day=17/', lvl: 3, at: day + 4, hl: d17},
  ];
  return (
    <Segment n={3}>
      <Box>
        <Title at={a}>
          Partitions = <span style={{color: SL}}>folders</span>
        </Title>
        <div style={{position: 'absolute', left: 0, top: 92, width: 880}}>
          <Pop at={a + 6}>
            <div style={{...card(), height: 640, position: 'relative', padding: '20px 24px'}}>
              <div style={{position: 'absolute', right: 22, top: 18}}>
                <Pop at={column}>
                  <Chip color={T_SL} ink={SL_D} size={26}>
                    split by a column
                  </Chip>
                </Pop>
              </div>
              {rows.map((r, i) => {
                const y = 20 + i * 66;
                const x = 24 + r.lvl * 120;
                const lit = r.hl !== undefined && frame >= r.hl;
                return (
                  <React.Fragment key={r.label}>
                    {r.lvl > 0 ? <div style={{position: 'absolute', left: x - 70, top: y + 38, width: 60, height: 3, backgroundColor: LINE, opacity: prog(frame, r.at, 8)}} /> : null}
                    <div style={{position: 'absolute', left: x, top: y, opacity: prog(frame, r.at, 8) * (r.faded ? 0.45 : 1), transform: `translateX(${(1 - prog(frame, r.at, 12)) * -30}px)`}}>
                      <Folder label={r.label} w={r.lvl === 0 ? 220 : 270} color={lit ? MUS : SL} tint={lit ? T_MUS : T_SL} />
                    </div>
                  </React.Fragment>
                );
              })}
              {/* vertical connectors */}
              {[0, 1, 2].map((l) => (
                <div key={l} style={{position: 'absolute', left: 24 + l * 120 + 46, top: 20 + [1, 4, 6][l] * 66 - 14 - (l === 0 ? 0 : 0), width: 3, height: [3, 2, 2][l] * 66 - 14, backgroundColor: LINE, opacity: prog(frame, [year, month, day][l], 8)}} />
              ))}
              {/* files in day=17 */}
              <div style={{position: 'absolute', left: 24 + 4 * 120 - 60, top: 20 + 8 * 66, display: 'flex', gap: 10}}>
                {['part-0001', 'part-0002'].map((f, k) => (
                  <div key={f} style={{...card(), padding: '6px 12px', opacity: prog(frame, har + k * 6, 8), fontFamily: MONO, fontWeight: 600, fontSize: 26, color: INK}}>
                    {f}
                  </div>
                ))}
              </div>
              {frame >= folder ? (
                <div style={{position: 'absolute', left: 24, top: 20 + 8 * 66 + 4}}>
                  <Pop at={folder}>
                    <Chip color={GRN} size={26}>
                      one day = one folder
                    </Chip>
                  </Pop>
                </div>
              ) : null}
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 760, width: 880}}>
          <Pop at={table - 6}>
            <Editor
              title="CREATE TABLE"
              size={26}
              lines={[
                {t: 'CREATE EXTERNAL TABLE sales (...)', at: table, cps: 30},
                {t: 'PARTITIONED BY (year int, month int, day int)', at: table + 34, cps: 30, hl: part},
                {t: "LOCATION 's3://shop/sales/'", at: part + 10, cps: 30},
              ]}
            />
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 1006}}>
          <Pop at={janta}>
            <Chip color={GRN} size={32} style={{transform: `scale(${1 + 0.04 * pulse(frame, kahan)})`}}>
              Athena now knows where each day lives
            </Chip>
          </Pop>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 4. Pruning + the trap ----------
const GRID_N = 180;
const TARGET = 171;
const Pruning: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(4);
  const where = atW('where', 4);
  const ath = atW('Athena', 4);
  const baki = atW('बाकी', 4);
  const nahi = atW('नहीं', 4);
  const pruning = atW('pruning', 4);
  const filter = atW('filter', 4);
  const agar = atW('अगर', 4);
  const sab = atW('सब', 4);
  const full = frame >= sab;
  const gb = full ? interpolate(frame, [sab, sab + 20], [5, 2000], clamp) : interpolate(frame, [baki, nahi + 10], [2000, 5], clamp);
  const fmt = gb >= 100 ? `${(gb / 1000).toFixed(2)} TB` : `${Math.round(gb)} GB`;
  const tx = (TARGET % 20) * 42;
  const ty = Math.floor(TARGET / 20) * 42;
  return (
    <Segment n={4}>
      <Box>
        <Title at={a}>
          Partition <span style={{color: GRN}}>pruning</span>
        </Title>
        <div style={{position: 'absolute', left: 0, top: 92, width: 880}}>
          <Pop at={a + 6}>
            <Editor
              lines={[
                {t: 'SELECT SUM(amount) FROM sales', at: a + 8, cps: 60},
                {t: 'WHERE year=2026 AND month=12 AND day=17', at: where - 8, cps: 50},
              ]}
            />
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 290, width: 880}}>
          <Pop at={a + 12}>
            <div style={{...card(full ? RED : SL), borderWidth: 2.5, height: 500, overflow: 'hidden', position: 'relative'}}>
              <div style={{height: 56, backgroundColor: full ? T_RED : gb < 100 ? T_GRN : T_SL, borderBottom: `2px solid ${LINE}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 18px'}}>
                <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 28, color: SL_D}}>sales/ · 1,095 day folders</div>
                <Mono size={30} color={full ? RED : gb < 100 ? GRN : INK} style={{letterSpacing: 0}}>
                  scanned {fmt}
                </Mono>
              </div>
              <div style={{position: 'relative', margin: '18px 20px'}}>
                {Array.from({length: GRID_N}).map((_, i) => {
                  const x = (i % 20) * 42;
                  const y = Math.floor(i / 20) * 42;
                  const isT = i === TARGET;
                  const dist = Math.hypot(x - tx, y - ty);
                  const pruned = !isT && frame >= baki + dist / 14 && !full;
                  const red = full && frame >= sab + dist / 20;
                  const bg = red ? T_RED : isT && frame >= ath ? GRN : pruned ? TRACK : T_SL;
                  const bd = red ? RED : isT && frame >= ath ? INK : pruned ? LINE : SL;
                  return <div key={i} style={{position: 'absolute', left: x, top: y, width: 34, height: 30, borderRadius: '3px 8px 8px 8px', backgroundColor: bg, border: `2px solid ${bd}`, boxSizing: 'border-box', opacity: prog(frame, a + 14 + i * 0.15, 6) * (pruned ? 0.5 : 1), transform: isT && frame >= ath && !full ? `scale(${1.15 + 0.2 * pulse(frame, ath + 6)})` : undefined}} />;
                })}
                {frame >= ath && !full ? (
                  <div style={{position: 'absolute', left: tx - 70, top: ty + 36}}>
                    <Chip color={GRN} size={26}>
                      2026/12/17 only
                    </Chip>
                  </div>
                ) : null}
              </div>
              {!full ? (
                <Stamp at={pruning} color={SL} rot={-12} size={64} style={{left: 200, top: 190}}>
                  1,094 PRUNED
                </Stamp>
              ) : (
                <Stamp at={sab + 8} color={RED} rot={-10} size={64} style={{left: 230, top: 190}}>
                  FULL SCAN
                </Stamp>
              )}
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 812}}>
          <Pop at={filter}>
            <Chip color={MUS} ink={INK} size={30}>
              ⚠ filter must be on the partition column
            </Chip>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 890, width: 880}}>
          <Pop at={agar - 4}>
            <Editor border={full ? RED : LINE} title="same question, other column" lines={[{t: "WHERE order_ts >= TIMESTAMP '2026-12-17'", at: agar, cps: 44, hl: sab}]} />
          </Pop>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 5. Too many partitions ----------
const TINY = 360;
const TooMany: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(5);
  const nahi = atW('नहीं', 5);
  const cust = atW('customer', 5);
  const lakh = atW('लाखों', 5);
  const kb = atW('KB', 5);
  const list = atW('list', 5);
  const ab = atW('अब', 5);
  const files = atW('files', 5, 1);
  const rule = atW('Rule', 5);
  const column = atW('column', 5);
  const date = atW('date', 5);
  const mb = atW('MB', 5);
  const n = Math.floor(interpolate(frame, [cust, lakh, kb + 40], [1, 12, TINY], clamp));
  const listed = Math.round(interpolate(frame, [list, segFrom(6)], [0, 412000], clamp));
  const openedF = Math.round(interpolate(frame, [files, segFrom(6)], [0, 980000], clamp));
  const planning = Math.max(0, (frame - ab) / 30) * 3.1;
  return (
    <Segment n={5}>
      <Box>
        <div style={{display: 'flex', alignItems: 'center', gap: 24}}>
          <Title at={a}>
            Partition it <span style={{color: RED}}>all</span>?
          </Title>
        </div>
        <Stamp at={nahi} color={RED} rot={-14} size={70} style={{left: 600, top: -10}}>
          NO
        </Stamp>
        <div style={{position: 'absolute', left: 0, top: 96, width: 880}}>
          <Pop at={a + 16}>
            <div style={{...card(RED), borderWidth: 2.5, height: 360, overflow: 'hidden', position: 'relative'}}>
              <div style={{height: 56, backgroundColor: T_RED, borderBottom: `2px solid ${LINE}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 18px'}}>
                <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 28, color: INK}}>sales/customer_id=…/</div>
                <Mono size={28} color={RED} style={{letterSpacing: 0}}>
                  {frame >= lakh ? `${Math.round((n / TINY) * 812000).toLocaleString('en-US')} folders` : ''}
                </Mono>
              </div>
              <div style={{position: 'relative', margin: '14px 18px'}}>
                {Array.from({length: n}).map((_, i) => (
                  <div key={i} style={{position: 'absolute', left: (i % 30) * 28, top: Math.floor(i / 30) * 23, width: 22, height: 17, borderRadius: '2px 5px 5px 5px', backgroundColor: T_SL, border: `2px solid ${SL}`, boxSizing: 'border-box', transform: `scale(${Math.max(0, Math.min(1, 0.4 + 0.6 * ((frame - cust) / 10)))})`}} />
                ))}
              </div>
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 486, width: 880}}>
          <Pop at={kb - 10}>
            <div style={{...card(), height: 130, padding: '12px 20px'}}>
              <Mono size={28} color={SL_D} style={{letterSpacing: 0}}>
                📁 customer_id=10482/
              </Mono>
              <div style={{display: 'flex', gap: 14, marginTop: 12}}>
                {['part-0001 · 4 KB', 'part-0002 · 3 KB', 'part-0003 · 6 KB'].map((f, k) => (
                  <div key={f} style={{backgroundColor: T_RED, borderRadius: 8, padding: '4px 12px', fontFamily: MONO, fontWeight: 600, fontSize: 26, color: RED, opacity: prog(frame, kb + k * 5, 8), whiteSpace: 'nowrap'}}>
                    {f}
                  </div>
                ))}
              </div>
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 646, width: 880}}>
          <Pop at={ab}>
            <div style={{...card(MUS), height: 170, padding: '14px 22px'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
                <Spinner color={MUS} size={40} />
                <Big size={34} color={INK}>
                  Athena · planning…
                </Big>
                <Mono size={28} color={RED} style={{letterSpacing: 0, marginLeft: 'auto'}}>
                  {planning.toFixed(1)} s
                </Mono>
              </div>
              <Mono size={28} color={INK} style={{letterSpacing: 0, marginTop: 14}}>
                listing folders … {listed.toLocaleString('en-US')}
              </Mono>
              <Mono size={28} color={INK} style={{letterSpacing: 0, marginTop: 4, opacity: prog(frame, files, 8)}}>
                opening files … {openedF.toLocaleString('en-US')}
              </Mono>
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 846}}>
          <Pop at={rule}>
            <Receipt w={880} h={230}>
              <div style={{fontFamily: MONO, fontWeight: 800, fontSize: 30, color: INK, textAlign: 'center', letterSpacing: 4}}>RULE OF THUMB</div>
              <div style={{borderTop: `3px dashed ${LINE}`, marginTop: 10}} />
              <RLine l="Partition on" r={frame >= date ? 'what you filter most (date)' : 'what you filter most'} o={prog(frame, column, 8)} color={GRN} />
              <RLine l="Each partition" r="100s of MB" o={prog(frame, mb, 8)} color={GRN} />
            </Receipt>
          </Pop>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 6. New partitions every day ----------
const DAYS = ['15', '16', '17', '18', '19', '20', '21'];
const Daily: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(6);
  const roz = atW('रोज़', 6);
  const batana = atW('बताना', 6);
  const msck = atW('M', 6);
  const glue = atW('Glue', 6);
  const behtar = atW('बेहतर', 6);
  const proj = atW('projection', 6);
  const pattern = atW('pattern', 6);
  const ikt = atW('इकतीस', 6);
  const khud = atW('ख़ुद', 6);
  const reg = atW('register', 6);
  const ice = atW('Iceberg', 6);
  const hidden = atW('hidden', 6);
  const dayAt = (i: number) => roz + i * 14;
  return (
    <Segment n={6}>
      <Box>
        <Title at={a}>
          New day, <span style={{color: MUS}}>new partition</span>
        </Title>
        <div style={{position: 'absolute', left: 0, top: 96, width: 880, display: 'flex', gap: 10}}>
          {DAYS.map((d, i) => {
            const on = frame >= dayAt(i);
            const ok = frame >= khud;
            return (
              <div key={d} style={{...card(), width: 117, height: 150, padding: '8px 0', textAlign: 'center', position: 'relative', opacity: prog(frame, a + 6 + i * 2, 8)}}>
                <Mono size={26} color={MUT} style={{letterSpacing: 0}}>
                  Dec
                </Mono>
                <Big size={40} color={INK}>
                  {d}
                </Big>
                {on ? (
                  <div style={{marginTop: 6, display: 'flex', justifyContent: 'center', transform: `scale(${springAt(frame, dayAt(i), 11)})`}}>
                    <div style={{width: 48, height: 34, borderRadius: '3px 8px 8px 8px', backgroundColor: T_SL, border: `2.5px solid ${SL}`}} />
                  </div>
                ) : null}
                {on && frame >= batana ? (
                  <div style={{position: 'absolute', right: -8, top: -12}}>
                    {ok ? <Tick at={khud + i * 2} size={38} /> : <Tick at={batana + i * 2} size={38} color={MUS} mark="?" />}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
        <div style={{position: 'absolute', left: 0, top: 280, width: 880, display: 'flex', gap: 20}}>
          <Pop at={msck - 4}>
            <div style={{...card(), width: 430, height: 190, padding: '14px 18px', position: 'relative', overflow: 'hidden'}}>
              <div style={{backgroundColor: CODE_BG, borderRadius: 8, padding: '8px 12px', fontFamily: MONO, fontSize: 26}}>
                <Code text={typed('MSCK REPAIR TABLE sales', frame, msck, 40)} />
              </div>
              <div style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 18}}>
                <Big size={44} color={MUS} style={{transform: `rotate(${frame >= msck ? (frame - msck) * 6 : 0}deg)`}}>
                  ↻
                </Big>
                <Mono size={26} color={MUT} style={{letterSpacing: 0}}>
                  run after every load
                </Mono>
              </div>
            </div>
          </Pop>
          <Pop at={glue}>
            <div style={{...card(), width: 430, height: 190, padding: '14px 18px'}}>
              <Big size={36} color={INK}>
                Glue crawler
              </Big>
              <div style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 24}}>
                <Spinner color={SL} size={40} />
                <Mono size={26} color={MUT} style={{letterSpacing: 0}}>
                  scheduled · scans S3
                </Mono>
              </div>
            </div>
          </Pop>
        </div>
        <Stamp at={behtar} color={MUS} rot={-8} size={52} style={{left: 280, top: 430}}>
          DAILY CHORE
        </Stamp>
        <div style={{position: 'absolute', left: 0, top: 506, width: 880}}>
          <Pop at={proj}>
            <div style={{position: 'relative'}}>
              <Editor
                title="Partition projection · TBLPROPERTIES"
                size={28}
                lines={[
                  {t: "'projection.enabled'   = 'true'", at: pattern - 10, cps: 50},
                  {t: "'projection.day.type'  = 'integer'", at: pattern + 10, cps: 50},
                  {t: "'projection.day.range' = '1,31'", at: ikt - 16, cps: 50, hl: ikt},
                ]}
              />
              <Stamp at={reg} color={GRN} rot={-6} size={44} style={{left: 200, top: 236}}>
                NO REGISTRATION NEEDED
              </Stamp>
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 900, width: 880}}>
          <Pop at={ice}>
            <Chip color="#E4F0FC" ink="#0B4F8A" size={34} style={{border: '2px solid #1F7AE0', borderRadius: 999}}>
              🧊 Iceberg tables: hidden partitioning
            </Chip>
          </Pop>
          <div style={{marginTop: 18}}>
            <Pop at={hidden + 6}>
              <Mono size={30} color="#1F7AE0" style={{letterSpacing: 0}}>
                handled for you · see the Iceberg series →
              </Mono>
            </Pop>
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
  const ath = atW('Athena', 7);
  const data2 = atW('data', 7);
  const aapki = atW('आपकी', 7);
  const comment = atW('Comment', 7);
  const batao = atW('बताइए', 7);
  const follow = atW('Follow', 7);
  const breathe = frame >= follow + 12 ? 1 + 0.04 * Math.sin((frame - follow) / 5) : 1;
  return (
    <Segment n={7}>
      <Box>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center'}}>
          <Pop at={a + 2}>
            <div style={{position: 'relative'}}>
              <Receipt w={880} h={250}>
                <Big size={52} color={INK}>
                  <Stagger text="In Athena you pay for data read," at={ath} gap={5} color={(w) => (w === 'data' || w === 'read,' ? GRN : undefined)} />
                </Big>
                <Big size={52} color={RED} style={{marginTop: 8}}>
                  <Stagger text="not for queries." at={data2} gap={6} />
                </Big>
              </Receipt>
            </div>
          </Pop>
          <Pop at={aapki - 4} style={{marginTop: 50}}>
            <div style={{...card(MUS), borderWidth: 3, padding: '28px 34px', position: 'relative', overflow: 'hidden'}}>
              <Sweep at={batao} dur={34} />
              <Big size={58} color={INK} style={{position: 'relative'}}>
                <Stagger text="How much does your costliest query scan?" at={aapki} gap={6} color={(w) => (w === 'costliest' ? RED : undefined)} />
              </Big>
              <div style={{position: 'relative', marginTop: 18, opacity: prog(frame, comment - 4, 10), transform: `translateY(${(1 - prog(frame, comment - 4, 12)) * 20}px)`}}>
                <Big size={48} color={GRN}>
                  Tell me in the comments <span style={{display: 'inline-block', transform: `translateY(${frame >= comment ? 16 * Math.abs(Math.sin((frame - comment) / 7)) : 0}px)`}}>👇</span>
                </Big>
              </div>
            </div>
          </Pop>
          <Pop at={aapki + 14} style={{marginTop: 50}}>
            <LogoMark size={170} bg grow={prog(frame, aapki + 16, 90)} />
          </Pop>
          <Pop at={comment - 10} style={{marginTop: 24}}>
            <Big size={64} color={INK}>
              {CHANNEL}
            </Big>
            <Big size={46} color={MUT} style={{marginTop: 10}}>
              AWS Data · Athena
            </Big>
          </Pop>
          <Pop at={follow} style={{marginTop: 44}}>
            <div style={{backgroundColor: GRN, borderRadius: 12, padding: '18px 56px', transform: `scale(${breathe})`, boxShadow: SHADOW}}>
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

export const ReelCqPartitionHi: React.FC = () => (
  <R.Shell series="AWS DATA · ATHENA" glow={[]} noHook>
    <Page />
    <AbsoluteFill style={{transform: 'translateY(120px)'}}>
      <Hook />
      <Bills />
      <Tree />
      <Pruning />
      <TooMany />
      <Daily />
      <Cta />
    </AbsoluteFill>
    <Intro />
  </R.Shell>
);
