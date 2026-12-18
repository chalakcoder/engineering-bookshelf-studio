import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {HEAD, MONO} from '../common';
import {CHANNEL, LogoMark} from '../brand';
import data from '../reel-cq-fgac-hi.json';
import {Big, Mono, Pop, Stagger, bump, clamp, createReel, prog, springAt, wiggle} from './kit';

/** Curiosity reel · AWS Data · Glue fine-grained access control with Lake Formation (Hinglish audio, English visuals).
 *  Own light, console-like theme (not the dark reel look): it paints its own background, intro and CTA. */
const R = createReel(data);
const {segFrom, Segment} = R;
export const REELCQ_FGAC_FRAMES = R.FRAMES;

// ---------- Theme (console-like, light) ----------
const BG = '#F2F3F3';
const SQ = '#232F3E'; // squid ink: bars, headers
const TX = '#16191F'; // primary text
const SUB = '#5F6B7A'; // secondary text
const OR = '#FF9900'; // accent fill
const ORT = '#EC7211'; // orange for borders / big text
const ORD = '#B4590A'; // orange for small text on light
const BL = '#0073BB';
const OK = '#1D8102';
const ER = '#D13212';
const BD = '#D5DBDB';
const W = '#FFFFFF';
const T_OR = '#FFF4E5';
const T_BL = '#E6F2F8';
const T_ER = '#FDECEA';
const SHADOW = '0 1px 4px rgba(0,28,36,0.16)';
const card = (border = BD, extra?: React.CSSProperties): React.CSSProperties => ({backgroundColor: W, border: `2px solid ${border}`, borderRadius: 10, boxShadow: SHADOW, boxSizing: 'border-box', ...extra});

/** Start frame of the nth (0-based) word in segment `seg` that equals `word` (punctuation ignored). */
const atW = (word: string, seg: number, nth = 0) => {
  const ws = data.words.filter((w) => w.seg === seg && w.t.replace(/[।,:?.!]/g, '') === word);
  if (!ws[nth]) throw new Error(`word "${word}" #${nth} not found in segment ${seg}`);
  return Math.round(ws[nth].s * 30);
};

/** Value that eases between keyframed targets: [[frame, value], ...]. */
const track = (frame: number, keys: [number, number][], len = 10) => {
  let v = keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    const [t, val] = keys[i];
    if (frame >= t) v = v + (val - v) * prog(frame, t, len);
  }
  return v;
};

const HATCH = `repeating-linear-gradient(45deg, #C8CFCF 0 10px, #EEF0F0 10px 20px)`;

type Row = {n: string; c: string; s: string; k: string};
const ROWS: Row[] = [
  {n: 'Aarav', c: 'Pune', s: '₹18,40,000', k: '₹18.4L'},
  {n: 'Meera', c: 'Delhi', s: '₹22,10,000', k: '₹22.1L'},
  {n: 'Kabir', c: 'Pune', s: '₹15,60,000', k: '₹15.6L'},
  {n: 'Riya', c: 'Mumbai', s: '₹19,80,000', k: '₹19.8L'},
  {n: 'Dev', c: 'Pune', s: '₹12,30,000', k: '₹12.3L'},
];
const pune = (r: Row) => r.c === 'Pune';
const COLS = [
  {n: 'name', t: 'string'},
  {n: 'city', t: 'string'},
  {n: 'salary', t: 'decimal'},
];

/** The Iceberg table "employees" as a catalog view. hide: non-Pune rows collapse; dim: they fade; blank: salary hatched out. */
const EmpTable: React.FC<{cols: [number, number, number]; rowH: number; font: number; crumb?: React.ReactNode; types?: boolean; hide?: number; dim?: number; blank?: number; short?: boolean; border?: string; glow?: number; colHi?: number[]; puneGlow?: number; icebergAt?: number}> = ({cols, rowH, font, crumb, types, hide = 0, dim = 0, blank = 0, short, border = BD, glow = 0, colHi = [0, 0, 0], puneGlow = 0, icebergAt = 1}) => {
  const w = cols[0] + cols[1] + cols[2];
  const cell = (width: number, children: React.ReactNode, style?: React.CSSProperties) => (
    <div style={{width, flexShrink: 0, paddingLeft: 16, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative', ...style}}>{children}</div>
  );
  return (
    <div style={{width: w + 8, ...card(border), borderWidth: 4, overflow: 'hidden', boxShadow: `${SHADOW}, 0 0 ${36 * glow}px ${border}`}}>
      <div style={{height: 56, backgroundColor: SQ, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 14px 0 16px'}}>
        <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 26, color: '#C6CDD5', whiteSpace: 'nowrap'}}>{crumb ?? <span style={{color: W}}>employees</span>}</div>
        <div style={{backgroundColor: OR, borderRadius: 6, padding: '2px 12px', fontFamily: MONO, fontWeight: 600, fontSize: 26, color: TX, opacity: icebergAt, transform: `scale(${0.7 + 0.3 * icebergAt})`}}>Iceberg</div>
      </div>
      <div style={{display: 'flex', height: types ? 86 : 54, backgroundColor: '#FAFAFA', borderTop: `2px solid ${BD}`}}>
        {COLS.map((c, i) => {
          const struck = i === 2 && blank > 0.5;
          return (
            <React.Fragment key={c.n}>
              {cell(
                cols[i],
                <>
                  <div style={{fontFamily: MONO, fontWeight: 600, fontSize: Math.max(28, font * 0.68), color: struck ? ER : TX, textDecoration: struck ? 'line-through' : undefined}}>{c.n}</div>
                  {types ? <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 26, color: SUB}}>{c.t}</div> : null}
                  <div style={{position: 'absolute', left: 12, bottom: 0, height: 6, width: (cols[i] - 24) * colHi[i], backgroundColor: OR, borderRadius: 3}} />
                </>,
              )}
            </React.Fragment>
          );
        })}
      </div>
      {ROWS.map((r, i) => {
        const p = pune(r);
        const h = p ? 1 : 1 - hide;
        const o = p ? 1 : (1 - hide) * (1 - 0.75 * dim);
        return (
          <div key={i} style={{display: 'flex', height: rowH * h, opacity: o, overflow: 'hidden', borderTop: h > 0.05 ? `2px solid ${BD}` : 'none', fontFamily: MONO, fontWeight: 600, fontSize: font, color: TX, backgroundColor: p && puneGlow > 0 ? `rgba(0,115,187,${0.12 * puneGlow})` : W}}>
            {cell(cols[0], r.n)}
            {cell(cols[1], <span style={{color: p && puneGlow > 0.5 ? BL : TX}}>{r.c}</span>)}
            {cell(
              cols[2],
              <>
                <span style={{opacity: 1 - blank, color: OK}}>{short ? r.k : r.s}</span>
                <div style={{position: 'absolute', left: 12, right: 12, top: '24%', bottom: '24%', borderRadius: 6, background: HATCH, transform: `scaleX(${blank})`, transformOrigin: 'left'}} />
              </>,
            )}
          </div>
        );
      })}
    </div>
  );
};

/** Tick (or other mark) in a filled circle. */
const Tick: React.FC<{at: number; size?: number; color?: string; mark?: string; ink?: string}> = ({at: a, size = 56, color = OK, mark = '✓', ink = W}) => {
  const frame = useCurrentFrame();
  const s = springAt(frame, a, 9);
  return (
    <div style={{width: size, height: size, borderRadius: size / 2, backgroundColor: color, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${s})`, opacity: Math.min(1, s * 2), flexShrink: 0}}>
      <Big size={size * 0.62} color={ink}>
        {mark}
      </Big>
    </div>
  );
};

/** Solid pill badge with a small wiggle when it lands. */
const Pill: React.FC<{at: number; color: string; ink?: string; size?: number; children: React.ReactNode}> = ({at: a, color, ink = W, size = 52, children}) => {
  const frame = useCurrentFrame();
  return (
    <Pop at={a}>
      <div style={{display: 'inline-block', backgroundColor: color, borderRadius: 10, padding: '10px 28px', boxShadow: SHADOW, transform: `rotate(${wiggle(frame, a + 4, 3)}deg)`}}>
        <Big size={size} color={ink}>
          {children}
        </Big>
      </div>
    </Pop>
  );
};

/** A file shape with a folded corner. */
const FileIcon: React.FC<{w: number; h: number; color: string}> = ({w, h, color}) => (
  <div style={{width: w, height: h, backgroundColor: color, clipPath: 'polygon(0 0, 68% 0, 100% 24%, 100% 100%, 0 100%)', borderRadius: 4, flexShrink: 0}} />
);

// ---------- Background: light page, thin orange top rule, squid-ink pill behind the Shell's series tag ----------
const Page: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{backgroundColor: BG}}>
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(35,47,62,0.07) 2px, transparent 2px)', backgroundSize: '54px 54px', backgroundPosition: `${(frame * 0.3) % 54}px ${(frame * 0.6) % 54}px`}} />
      <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: 10, backgroundColor: OR}} />
      <div style={{position: 'absolute', left: 56, top: 172, width: 352, height: 64, borderRadius: 32, backgroundColor: SQ}} />
    </AbsoluteFill>
  );
};

// ---------- Cover / opening card ----------
const CoverBody: React.FC<{inReel?: boolean}> = ({inReel}) => (
  <AbsoluteFill style={{backgroundColor: inReel ? undefined : BG, fontFamily: HEAD}}>
    {inReel ? null : (
      <>
        <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(35,47,62,0.07) 2px, transparent 2px)', backgroundSize: '54px 54px'}} />
        <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: 10, backgroundColor: OR}} />
        <div style={{position: 'absolute', left: 56, top: 172, width: 352, height: 64, borderRadius: 32, backgroundColor: SQ}} />
      </>
    )}
    {inReel ? null : <div style={{position: 'absolute', left: 80, top: 190, fontFamily: MONO, fontSize: 30, fontWeight: 600, color: '#8C93A8', letterSpacing: 2}}>AWS DATA · GLUE</div>}
    <div style={{position: 'absolute', left: 80, top: 320, width: 920}}>
      <div style={{display: 'inline-block', backgroundColor: OR, borderRadius: 8, padding: '8px 22px', fontFamily: MONO, fontWeight: 600, fontSize: 36, color: TX, letterSpacing: 2}}>AWS GLUE</div>
      <div style={{fontWeight: 700, fontSize: 104, lineHeight: 1.06, letterSpacing: -2, color: TX, marginTop: 26}}>
        <div>1 Iceberg table.</div>
        <div>3 teams, 3 views.</div>
        <div style={{color: ORT}}>How?</div>
      </div>
      <div style={{fontWeight: 500, fontSize: 52, color: SUB, marginTop: 18}}>Fine-grained access control</div>
      <div style={{marginTop: 46}}>
        <EmpTable cols={[270, 270, 350]} rowH={58} font={34} types crumb={<>Glue Data Catalog › hr_db › <span style={{color: W}}>employees</span></>} />
      </div>
      <div style={{display: 'flex', gap: 16, marginTop: 22}}>
        {[
          {t: 'HR team', c: OK},
          {t: 'Pune analytics', c: BL},
          {t: 'Data science', c: ORT},
        ].map((x) => (
          <div key={x.t} style={{...card(x.c), borderWidth: 3, padding: '8px 18px', fontWeight: 700, fontSize: 34, color: x.c === ORT ? ORD : x.c}}>
            {x.t}
          </div>
        ))}
      </div>
    </div>
    <div style={{position: 'absolute', left: 80, top: 1450, display: 'flex', alignItems: 'center', gap: 20}}>
      <LogoMark size={76} bg />
      <div style={{fontWeight: 700, fontSize: 40, color: TX}}>{CHANNEL}</div>
    </div>
  </AbsoluteFill>
);

/** 1080×1920 cover still in the light AWS theme. */
export const ReelCqFgacCover: React.FC = () => <CoverBody />;

/** Opening card: the cover, held ~1.8 s, then zooming away into the reel. */
const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const hold = 54;
  if (frame > hold + 12) return null;
  const o = interpolate(frame, [hold, hold + 12], [1, 0], clamp);
  const s = interpolate(frame, [0, hold, hold + 12], [1, 1.03, 1.12], clamp);
  return (
    <AbsoluteFill style={{opacity: o}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 256, bottom: 0, backgroundColor: BG}} />
      <AbsoluteFill style={{transform: `scale(${s})`, transformOrigin: '50% 55%'}}>
        <CoverBody inReel />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- 1. Hook: one Iceberg table, three teams, three views ----------
const TEAMS = [
  {who: 'HR team', sub: 'sees all', color: OK},
  {who: 'Pune analytics', sub: 'Pune rows only', color: BL},
  {who: 'Data science', sub: 'no salary', color: ORT},
];
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const ice = atW('Iceberg', 1);
  const tbl = atW('table', 1);
  const name = atW('name', 1);
  const city = atW('city', 1);
  const salary = atW('salary', 1);
  const all = atW('सब', 1);
  const hr = atW('HR', 1);
  const pn = atW('Pune', 1);
  const ds = atW('data', 1);
  const one = atW('Table', 1);
  const views3 = atW('नज़ारे', 1);
  const how = atW('कैसे', 1);
  const fg = atW('fine-grained', 1);
  const glue = atW('Glue', 1, 1);
  const spark = atW('Spark', 1);
  // 0 = all, 1 = Pune only, 2 = no salary
  const views: [number, number][] = [
    [0, 0],
    [pn, 1],
    [ds, 2],
    [views3, 0],
    [views3 + 16, 1],
    [views3 + 32, 2],
    [views3 + 48, 0],
    [fg + 30, 1],
    [fg + 75, 2],
    [fg + 120, 0],
  ];
  const hide = track(frame, views.map(([t, v]) => [t, v === 1 ? 1 : 0]), 12);
  const blank = track(frame, views.map(([t, v]) => [t, v === 2 ? 1 : 0]), 12);
  const active = frame < hr ? -1 : hide > 0.5 ? 1 : blank > 0.5 ? 2 : 0;
  const chipAt = [hr, pn, ds];
  const flash = Math.max(bump(frame, pn, 20), bump(frame, ds, 20), bump(frame, hr, 20));
  const colHi0 = [name, city, salary].map((t) => prog(frame, t, 8) * (1 - prog(frame, hr, 8)));
  const salAgain = atW('salary', 1, 1);
  const colHi = [colHi0[0], colHi0[1], Math.max(colHi0[2], prog(frame, salAgain, 8) * (1 - prog(frame, one, 10)))];
  const puneGlow = prog(frame, atW('सिर्फ़', 1), 10) * (1 - prog(frame, ds, 10)) * (0.6 + 0.4 * Math.sin(frame / 5));
  return (
    <Segment n={1}>
      <div style={{position: 'absolute', left: 80, top: 285, width: 880}}>
        <div style={{display: 'flex', justifyContent: 'space-between', height: 116}}>
          {TEAMS.map((v, i) => {
            const on = active === i;
            return (
              <Pop key={v.who} at={chipAt[i]}>
                <div style={{width: 288, height: 112, ...card(on ? v.color : BD), borderWidth: 3, backgroundColor: on ? v.color : W, display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingLeft: 18, transform: `scale(${on ? 1.04 : 0.97})`}}>
                  <Big size={34} color={on ? W : TX}>
                    {v.who}
                  </Big>
                  <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 26, color: on ? W : SUB, marginTop: 4}}>{v.sub}</div>
                </div>
              </Pop>
            );
          })}
        </div>
        <div style={{height: 40, display: 'flex', justifyContent: 'space-around'}}>
          {[0, 1, 2].map((i) => (
            <div key={i} style={{width: 6, height: 40 * (active === i ? 1 : 0), backgroundColor: TEAMS[i].color, borderRadius: 3}} />
          ))}
        </div>
        <Pop at={2}>
          <div style={{height: 600}}>
            <EmpTable
              cols={[250, 250, 370]}
              rowH={82}
              font={44}
              types
              crumb={
                <>
                  Glue Data Catalog › hr_db › <span style={{color: frame >= atW('employees', 1) ? OR : W}}>employees</span>
                </>
              }
              icebergAt={springAt(frame, ice, 10)}
              hide={hide}
              blank={blank}
              border={active >= 0 ? TEAMS[active].color : frame >= tbl ? SQ : BD}
              glow={flash}
              colHi={colHi}
              puneGlow={puneGlow}
            />
          </div>
        </Pop>
        <div style={{position: 'relative', height: 250, marginTop: 20}}>
          {frame >= all && frame < one ? (
            <Pop at={all} style={{position: 'absolute', left: 0, top: 10}}>
              <Mono size={36} color={SUB}>
                ONE TABLE · EVERY COLUMN · EVERY ROW
              </Mono>
            </Pop>
          ) : null}
          {frame >= one && frame < how ? (
            <div style={{position: 'absolute', left: 0, top: 0}}>
              <Big size={90} color={TX}>
                <Stagger text="1 table · 3 views" at={one} color={(w) => (w === '3' ? ORT : undefined)} />
              </Big>
            </div>
          ) : null}
          {frame >= how && frame < fg ? (
            <Pop at={how} style={{position: 'absolute', left: 0, top: 0}}>
              <Big size={110} color={ORT} style={{transform: `rotate(${wiggle(frame, how + 6, 5)}deg)`, display: 'inline-block'}}>
                How?
              </Big>
            </Pop>
          ) : null}
          {frame >= fg ? (
            <div style={{position: 'absolute', left: 0, top: 0}}>
              <Big size={80} color={ORT}>
                <Stagger text="Fine-grained" at={fg} />
              </Big>
              <Big size={80} color={TX}>
                <Stagger text="access control" at={fg + 8} />
              </Big>
              <div style={{display: 'flex', gap: 20, alignItems: 'center', marginTop: 14}}>
                <Pop at={glue}>
                  <Mono size={38} color={BL}>
                    · AWS GLUE
                  </Mono>
                </Pop>
                <Pop at={spark}>
                  <div style={{...card(BL), borderWidth: 3, padding: '2px 16px'}}>
                    <Mono size={32} color={BL}>
                      Spark jobs
                    </Mono>
                  </div>
                </Pop>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </Segment>
  );
};

// ---------- 2. Why IAM is not enough ----------
const COPIES = [
  {team: 'HR', file: 'employees_hr'},
  {team: 'PUNE', file: 'employees_pune'},
  {team: 'DATA SCI', file: 'employees_no_salary'},
];
const Iam: React.FC = () => {
  const frame = useCurrentFrame();
  const s3 = atW('S', 2);
  const pq = atW('Parquet', 2);
  const big = atW('हर', 2);
  const crack = atW('file', 2) + 4;
  const colsAt = atW('columns', 2);
  const rowsAt = atW('rows', 2);
  const iam = atW('IAM', 2);
  const pol = atW('policy', 2);
  const say = atW('बोल', 2);
  const r1 = atW('पढ़', 2);
  const r2 = atW('नहीं', 2);
  const r3 = atW('Salary', 2);
  const hit = atW('छोड़', 2);
  const q = atW('उसके', 2);
  const so = atW('इसलिए', 2);
  const team = atW('team', 2);
  const copy = atW('copy', 2);
  const age = atW('धीरे-धीरे', 2);
  const stale = atW('पुरानी', 2);
  const open = prog(frame, crack, 18);
  const dimA = 1 - 0.55 * prog(frame, iam, 12);
  const dimB = 1 - 0.55 * prog(frame, so, 12);
  const pill = frame >= r3 ? 3 : frame >= r2 ? 2 : frame >= r1 ? 1 : 0;
  const pillAt = [0, r1, r2, r3][pill];
  const enter = interpolate(frame, [pillAt, pillAt + 14], [-320, 12], clamp);
  const bounce = pill === 3 ? -36 * bump(frame, hit, 14) : pill === 2 ? -40 * bump(frame, r2 + 14, 12) : 0;
  const pillText = ['', 'read file', 'read file', 'read file minus salary'][pill];
  const pillColor = [BD, OK, ER, ORD][pill];
  const lit = pill === 1 && frame >= r1 + 12 ? 0 : pill === 2 && frame >= r2 + 12 ? 1 : -1;
  const confused = frame >= q;
  return (
    <Segment n={2}>
      <div style={{position: 'absolute', left: 80, top: 280, width: 880}}>
        {/* Row A: bucket + the cracked file */}
        <div style={{display: 'flex', justifyContent: 'space-between', height: 350, opacity: dimA, position: 'relative'}}>
          <Pop at={segFrom(2)} from="left">
            <div style={{width: 340, height: 340, position: 'relative'}}>
              <Mono size={32} color={frame >= s3 ? ORD : TX}>
                S3 BUCKET
              </Mono>
              <svg width={340} height={290} style={{position: 'absolute', left: 0, top: 50}}>
                <path d="M 10 30 L 330 30 L 305 280 L 35 280 Z" fill={W} stroke={frame >= s3 ? ORT : SQ} strokeWidth={5} strokeLinejoin="round" />
                <ellipse cx={170} cy={30} rx={160} ry={22} fill="#EAEDED" stroke={frame >= s3 ? ORT : SQ} strokeWidth={5} />
              </svg>
              <div style={{position: 'absolute', left: 50, top: 130, display: 'flex', gap: 16}}>
                {[0, 1, 2].map((i) => {
                  const s = springAt(frame, pq + i * 4, 10);
                  return (
                    <div key={i} style={{transform: `scale(${s}) translateY(${i === 1 ? -14 * bump(frame, big, 14) : 0}px)`, opacity: Math.min(1, s * 2)}}>
                      <FileIcon w={68} h={96} color={i === 1 && frame >= big ? OR : '#AAB7B8'} />
                    </div>
                  );
                })}
              </div>
              <div style={{position: 'absolute', left: 0, right: 0, top: 262, textAlign: 'center', opacity: prog(frame, pq, 10)}}>
                <Mono size={28} color={TX}>
                  .parquet files
                </Mono>
              </div>
            </div>
          </Pop>
          {frame < big + 4 ? (
            <div style={{width: 500, height: 340, position: 'absolute', left: 380, top: 0, opacity: prog(frame, segFrom(2) + 4, 10) * (1 - prog(frame, big - 4, 8))}}>
              <div style={{...card(SQ), padding: '20px 24px', marginTop: 60}}>
                <Mono size={28} color={SUB}>
                  ICEBERG TABLE
                </Mono>
                <Big size={40} color={TX} style={{marginTop: 8}}>
                  data lives in S3 as
                </Big>
                <Big size={40} color={ORT}>
                  Parquet files ↓
                </Big>
              </div>
            </div>
          ) : null}
          <Pop at={big} from="right">
            <div style={{width: 500, height: 340, position: 'relative'}}>
              <div style={{position: 'absolute', left: 0, top: 0, opacity: open}}>
                <div style={{...card(frame >= colsAt ? ORT : BD), borderWidth: 3, overflow: 'hidden', width: 490}}>
                  <div style={{display: 'flex', height: 44, fontFamily: MONO, fontWeight: 600, fontSize: 26, color: frame >= colsAt ? TX : W, backgroundColor: frame >= colsAt ? OR : SQ}}>
                    {['name', 'city', 'salary'].map((c) => (
                      <div key={c} style={{width: 160, paddingLeft: 16, display: 'flex', alignItems: 'center'}}>
                        {c}
                      </div>
                    ))}
                  </div>
                  {ROWS.map((r, i) => (
                    <div key={i} style={{display: 'flex', height: 42, alignItems: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 26, color: TX, borderTop: `2px solid ${BD}`, backgroundColor: frame >= rowsAt + i * 3 ? T_OR : W}}>
                      <div style={{width: 160, paddingLeft: 16}}>{r.n}</div>
                      <div style={{width: 160, paddingLeft: 16}}>{r.c}</div>
                      <div style={{width: 160, paddingLeft: 16, color: OK}}>{r.k}</div>
                    </div>
                  ))}
                </div>
                <div style={{marginTop: 12, display: 'flex', gap: 14}}>
                  <Pop at={colsAt}>
                    <Mono size={30} color={ORD}>
                      ALL columns
                    </Mono>
                  </Pop>
                  <Pop at={rowsAt}>
                    <Mono size={30} color={ORD}>
                      · ALL rows
                    </Mono>
                  </Pop>
                </div>
              </div>
              {open < 1
                ? (['L', 'R'] as const).map((side) => (
                    <div
                      key={side}
                      style={{
                        position: 'absolute',
                        left: 90,
                        top: 0,
                        width: 300,
                        height: 320,
                        backgroundColor: OR,
                        borderRadius: 12,
                        clipPath: side === 'L' ? 'polygon(0 0, 52% 0, 46% 20%, 56% 40%, 45% 60%, 55% 80%, 48% 100%, 0 100%)' : 'polygon(52% 0, 100% 0, 100% 100%, 48% 100%, 55% 80%, 45% 60%, 56% 40%, 46% 20%)',
                        transform: `translateX(${(side === 'L' ? -1 : 1) * 160 * open}px) rotate(${(side === 'L' ? -1 : 1) * 22 * open}deg)`,
                        opacity: 1 - open,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Big size={56} color={TX}>
                        part-01.parquet
                      </Big>
                    </div>
                  ))
                : null}
            </div>
          </Pop>
        </div>
        {/* Row B: the IAM gate */}
        <div style={{marginTop: 16, opacity: dimB}}>
          <Pop at={iam}>
            <div style={{height: 330, ...card(BL), borderWidth: 3, padding: '16px 24px', position: 'relative', overflow: 'hidden'}}>
              <div style={{display: 'flex', gap: 16, alignItems: 'baseline'}}>
                <Mono size={34} color={BL}>
                  IAM
                </Mono>
                <Mono size={30} color={TX} style={{opacity: prog(frame, pol - 6, 10)}}>
                  · bucket policy
                </Mono>
              </div>
              <div style={{position: 'absolute', left: 14, top: 120, width: 450, height: 110, overflow: 'hidden'}}>
                {pill ? (
                  <div style={{position: 'absolute', left: enter + bounce, top: 14, transform: `rotate(${pill === 3 ? wiggle(frame, hit, 8) : 0}deg)`, ...card(pillColor), borderWidth: 3, padding: '10px 16px', whiteSpace: 'nowrap'}}>
                    <Big size={pill === 3 ? 31 : 40} color={pillColor}>
                      {pillText}
                    </Big>
                  </div>
                ) : (
                  <div style={{position: 'absolute', left: 30, top: 30, opacity: prog(frame, say, 10)}}>
                    <Mono size={30} color={SUB}>
                      only two answers →
                    </Mono>
                  </div>
                )}
              </div>
              <div style={{position: 'absolute', left: 476, top: 80, width: 10, height: 230, borderRadius: 5, backgroundColor: frame >= hit && pill === 3 ? ER : BL, boxShadow: `0 0 ${30 * bump(frame, hit, 16)}px ${ER}`}} />
              <div style={{position: 'absolute', left: 510, top: 74, width: 330, display: 'flex', flexDirection: 'column', gap: 12}}>
                {[
                  {t: 'Read file ✓', c: OK},
                  {t: 'Deny ✗', c: ER},
                ].map((b, i) => (
                  <Pop key={b.t} at={say + i * 6}>
                    <div style={{height: 72, borderRadius: 10, border: `3px solid ${b.c}`, backgroundColor: lit === i ? b.c : W, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.06 * (lit === i ? 1 : 0)})`, opacity: confused ? 0.55 : 1}}>
                      <Big size={38} color={lit === i ? W : b.c}>
                        {b.t}
                      </Big>
                    </div>
                  </Pop>
                ))}
                <div style={{height: 72, opacity: prog(frame, hit + 4, 10)}}>
                  <div style={{height: 72, boxSizing: 'border-box', borderRadius: 10, border: `3px dashed ${ORT}`, backgroundColor: T_OR, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14, transform: `rotate(${wiggle(frame, q, 5)}deg)`}}>
                    <Big size={34} color={ORD}>
                      minus salary
                    </Big>
                    {confused ? <Tick at={q} size={52} color={ORT} mark="?" /> : null}
                  </div>
                </div>
              </div>
            </div>
          </Pop>
        </div>
        {/* Row C: copies that go stale */}
        <div style={{marginTop: 16, height: 300}}>
          <Pop at={so}>
            <Mono size={32} color={ER}>
              OLD WORKAROUND: A COPY PER TEAM
            </Mono>
          </Pop>
          <div style={{display: 'flex', flexDirection: 'column', gap: 12, marginTop: 16}}>
            {COPIES.map((c, i) => {
              const days = Math.round(interpolate(frame, [age, age + 50], [0, 30 + i * 31], clamp));
              const old = frame >= stale + i * 4;
              return (
                <Pop key={c.file} at={team + i * 8} from="left">
                  <div style={{height: 72, display: 'flex', alignItems: 'center', gap: 16, ...card(old ? ER : BD), padding: '0 18px', backgroundColor: old ? T_ER : W, transform: `rotate(${old ? wiggle(frame, stale + i * 4, 2) : 0}deg)`}}>
                    <div style={{width: 150, fontFamily: MONO, fontWeight: 600, fontSize: 26, color: SUB}}>{c.team}</div>
                    <div style={{opacity: prog(frame, copy + i * 5, 8), display: 'flex', alignItems: 'center', gap: 14, flex: 1}}>
                      <FileIcon w={32} h={42} color={old ? ER : '#AAB7B8'} />
                      <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 28, color: TX}}>{c.file}</div>
                    </div>
                    <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 28, color: old ? ER : OK, opacity: prog(frame, copy + i * 5 + 6, 8), whiteSpace: 'nowrap'}}>{frame < age ? 'fresh' : `${days}d old`}</div>
                  </div>
                </Pop>
              );
            })}
          </div>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 3. Lake Formation: one rule, every engine ----------
const ENGINES = ['Athena', 'Redshift', 'EMR', 'Glue'];
const Lf: React.FC = () => {
  const frame = useCurrentFrame();
  const lf = atW('Lake', 3);
  const rule = atW('rule', 3);
  const once = atW('बार', 3);
  const table = atW('table', 3);
  const colP = atW('Column', 3);
  const sal = atW('salary', 3);
  const rowP = atW('Row', 3);
  const puneAt = atW('Pune', 3);
  const pune2 = atW('Pune', 3, 1);
  const fan = atW('यही', 3);
  const eng = ENGINES.map((e) => atW(e, 3));
  const all = atW('सब', 3);
  const same = atW('लागू', 3);
  const chipX = [0, 227, 454, 681];
  const CW = 199;
  const OX = 655;
  const OY = 600;
  const CY = 790;
  return (
    <Segment n={3}>
      <div style={{position: 'absolute', left: 80, top: 285, width: 880}}>
        <Pop at={lf}>
          <Big size={76} color={ORT}>
            Lake Formation
          </Big>
        </Pop>
        <div style={{height: 44, marginTop: 6}}>
          <Pop at={once}>
            <Mono size={32} color={TX}>
              WRITE THE RULE ONCE · ON THE TABLE
            </Mono>
          </Pop>
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 22, height: 440}}>
          <Pop at={lf + 10} from="left">
            <EmpTable cols={[136, 130, 144]} rowH={64} font={30} short blank={prog(frame, sal, 14)} dim={prog(frame, puneAt, 14)} puneGlow={prog(frame, pune2, 10)} border={frame >= table ? ORT : BD} />
          </Pop>
          <Pop at={rule} from="right">
            <div style={{width: 440, height: 432, ...card(BD), borderLeft: `10px solid ${OR}`, padding: '22px 26px', boxShadow: `${SHADOW}, 0 0 ${36 * bump(frame, fan, 30)}px ${OR}`}}>
              <Mono size={28} color={SUB}>
                RULES · employees
              </Mono>
              <Pop at={colP} style={{marginTop: 16}}>
                <Mono size={28} color={ORD}>
                  COLUMN
                </Mono>
                <Big size={42} color={TX} style={{marginTop: 6}}>
                  Hide <span style={{color: ER}}>salary</span> from data science
                </Big>
              </Pop>
              <Pop at={rowP} style={{marginTop: 24}}>
                <Mono size={28} color={ORD}>
                  ROW FILTER
                </Mono>
                <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 34, color: BL, marginTop: 6}}>city = &apos;Pune&apos;</div>
                <Big size={40} color={TX} style={{marginTop: 4}}>
                  for the Pune team
                </Big>
              </Pop>
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880, height: 1000, pointerEvents: 'none'}}>
          <svg width={880} height={1000} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
            {chipX.map((x, i) => {
              const p = prog(frame, (i === 0 ? fan : eng[i]) - 8, 14);
              const tx = x + CW / 2;
              const d = `M ${OX} ${OY} C ${OX} ${OY + 90}, ${tx} ${CY - 90}, ${tx} ${CY}`;
              return p > 0 ? <path key={i} d={d} fill="none" stroke={frame >= all + i * 5 ? OK : ORT} strokeWidth={5} pathLength={1} strokeDasharray={`${p} 1`} /> : null;
            })}
            {frame >= fan
              ? chipX.map((x, i) => {
                  const t = ((frame - fan + i * 9) % 36) / 36;
                  const tx = x + CW / 2;
                  const mt = 1 - t;
                  const px = mt ** 3 * OX + 3 * mt ** 2 * t * OX + 3 * mt * t * t * tx + t ** 3 * tx;
                  const py = mt ** 3 * OY + 3 * mt ** 2 * t * (OY + 90) + 3 * mt * t * t * (CY - 90) + t ** 3 * CY;
                  return frame >= eng[i] ? <circle key={i} cx={px} cy={py} r={10} fill={OR} stroke={W} strokeWidth={2} /> : null;
                })
              : null}
          </svg>
          <div style={{position: 'absolute', left: OX - 70, top: OY - 6, opacity: prog(frame, fan, 10)}}>
            <div style={{backgroundColor: OR, borderRadius: 8, padding: '2px 14px', fontFamily: MONO, fontWeight: 600, fontSize: 26, color: TX}}>1 rule</div>
          </div>
          {ENGINES.map((e, i) => (
            <div key={e} style={{position: 'absolute', left: chipX[i], top: CY, width: CW}}>
              <Pop at={eng[i]}>
                <div style={{height: 130, ...card(frame >= all + i * 5 ? OK : SQ), borderWidth: 3, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative'}}>
                  <Big size={40} color={TX}>
                    {e}
                  </Big>
                  <Mono size={26} color={SUB} style={{letterSpacing: 1}}>
                    engine
                  </Mono>
                  <div style={{position: 'absolute', right: -14, top: -22}}>
                    <Tick at={all + i * 5} size={52} />
                  </div>
                </div>
              </Pop>
            </div>
          ))}
          <div style={{position: 'absolute', left: 0, top: CY + 168, width: 880, textAlign: 'center'}}>
            <Pill at={same} color={OK} size={52}>
              Same rule, every engine
            </Pill>
          </div>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 4. Why Spark is tricky ----------
const KeyChip: React.FC<{scale?: number}> = ({scale = 1}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 10, backgroundColor: OR, borderRadius: 10, padding: '10px 20px', transform: `scale(${scale})`, transformOrigin: 'left center', whiteSpace: 'nowrap', boxShadow: SHADOW}}>
    <div style={{fontSize: 40}}>🔑</div>
    <Big size={34} color={TX}>
      S3 credentials
    </Big>
  </div>
);
const Spark: React.FC = () => {
  const frame = useCurrentFrame();
  const title = atW('Spark', 4);
  const problem = atW('दिक्कत', 4);
  const athena = atW('Athena', 4);
  const aws = atW('AWS', 4);
  const spark = atW('Spark', 4, 1);
  const execs = atW('executors', 4);
  const code = atW('code', 4);
  const ifAt = atW('अगर', 4);
  const keyIn = atW('चाबी', 4);
  const code2 = atW('code', 4, 1);
  const raw = atW('raw', 4);
  const filt = atW('filter', 4);
  const byp = atW('bypass', 4);
  const snatch = atW('चाबी', 4, 1);
  const never = atW('नहीं', 4);
  const keyMove = prog(frame, keyIn, 18);
  const back = prog(frame, snatch, 18);
  const kx = 460 + 160 * back;
  const ky = 362 - 30 * back;
  const kScale = 0.85 + 0.15 * bump(frame, keyIn, 16);
  const held = keyMove > 0.9 && back < 0.5;
  const redP = prog(frame, raw - 14, 30);
  const cut = frame >= snatch + 10;
  const execX = [358, 533, 708];
  return (
    <Segment n={4}>
      <div style={{position: 'absolute', left: 80, top: 285, width: 880}}>
        <Pop at={title}>
          <Big size={76} color={TX}>
            Why <span style={{color: BL}}>Spark</span> is tricky
          </Big>
        </Pop>
        <div style={{position: 'relative', height: 960, marginTop: 10}}>
          <svg width={880} height={960} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
            <path d="M 150 470 L 150 690" fill="none" stroke={OK} strokeWidth={7} pathLength={1} strokeDasharray={`${prog(frame, aws + 6, 20)} 1`} />
            <path d="M 785 340 L 785 490 Q 785 505 805 512 L 845 525 L 845 690 Q 845 745 790 745 L 645 745" fill="none" stroke={cut ? '#AAB7B8' : ER} strokeWidth={7} pathLength={1} strokeDasharray={cut ? '0.03 0.025' : `${redP} 1`} style={{filter: cut ? undefined : `drop-shadow(0 0 ${4 + 8 * bump(frame, byp, 20)}px ${ER})`}} />
          </svg>
          <div style={{position: 'absolute', left: 0, top: 90, width: 300}}>
            <Pop at={athena} from="left">
              <div style={{height: 380, ...card(OK), borderWidth: 3, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10}}>
                <Big size={52} color={TX}>
                  Athena
                </Big>
                <div style={{fontSize: 70}}>🔒</div>
                <Mono size={28} color={OK} style={{opacity: prog(frame, aws, 10), letterSpacing: 1}}>
                  AWS code only
                </Mono>
                <Mono size={26} color={SUB} style={{opacity: prog(frame, aws + 8, 10), letterSpacing: 1}}>
                  sealed engine
                </Mono>
              </div>
            </Pop>
          </div>
          <div style={{position: 'absolute', left: 340, top: 90, width: 540}}>
            <Pop at={spark} from="right">
              <div style={{height: 380, ...card(BL), borderWidth: 3, position: 'relative'}}>
                <div style={{position: 'absolute', left: 22, top: 14}}>
                  <Mono size={30} color={BL}>
                    SPARK
                  </Mono>
                </div>
                <div style={{position: 'absolute', left: 170, top: 16, width: 200, height: 56, borderRadius: 8, border: `2px solid ${SQ}`, backgroundColor: '#FAFAFA', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <Mono size={28} color={TX}>
                    driver
                  </Mono>
                </div>
                {execX.map((x, i) => {
                  const s = springAt(frame, execs + i * 4, 11);
                  const hot = frame >= code2 && i === 2 && !cut;
                  return (
                    <div key={i} style={{position: 'absolute', left: x - 340, top: 80, width: 155, height: 170, boxSizing: 'border-box', borderRadius: 8, border: `3px solid ${hot ? ER : held ? ORT : SQ}`, backgroundColor: hot ? T_ER : held ? T_OR : W, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0', transform: `scale(${s})`, opacity: Math.min(1, s * 2)}}>
                      <Mono size={26} color={TX} style={{letterSpacing: 0}}>
                        executor
                      </Mono>
                      <div style={{opacity: prog(frame, code + i * 4, 8), backgroundColor: hot ? ER : BL, borderRadius: 6, padding: '6px 8px', whiteSpace: 'nowrap', transform: `scale(${1 + 0.15 * bump(frame, code + i * 4, 12)})`}}>
                        <Big size={28} color={W}>
                          your code
                        </Big>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Pop>
          </div>
          <div style={{position: 'absolute', left: 0, top: 515, width: 720}}>
            <Pop at={problem}>
              <div style={{height: 84, borderRadius: 10, border: `3px dashed ${ORT}`, backgroundColor: T_OR, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 ${30 * bump(frame, filt, 20)}px ${OR}`}}>
                <Mono size={32} color={ORD}>
                  LAKE FORMATION FILTER
                </Mono>
              </div>
            </Pop>
          </div>
          <div style={{position: 'absolute', left: 168, top: 474, opacity: prog(frame, aws + 20, 10)}}>
            <Mono size={28} color={OK}>
              ✓ filtered
            </Mono>
          </div>
          <div style={{position: 'absolute', left: 120, top: 690, width: 525}}>
            <Pop at={problem + 8}>
              <div style={{height: 110, ...card(frame >= raw && !cut ? ER : SQ), borderWidth: 3, display: 'flex', alignItems: 'center', gap: 18, padding: '0 20px'}}>
                <FileIcon w={52} h={70} color="#AAB7B8" />
                <div>
                  <Big size={36} color={TX}>
                    S3 · raw Parquet
                  </Big>
                  <Mono size={26} color={SUB} style={{letterSpacing: 1}}>
                    all rows · all columns
                  </Mono>
                </div>
              </div>
            </Pop>
          </div>
          <div style={{position: 'absolute', left: 500, top: 606, opacity: cut ? 0 : 1}}>
            <Pill at={byp} color={ER} size={46}>
              bypass!
            </Pill>
          </div>
          <div style={{position: 'absolute', left: kx, top: ky, opacity: (0.45 + 0.55 * keyMove) * prog(frame, ifAt, 10) * (1 - back)}}>
            <div style={{transform: `rotate(${wiggle(frame, snatch, 10)}deg)`}}>
              <KeyChip scale={kScale} />
            </div>
          </div>
          {cut ? (
            <div style={{position: 'absolute', left: 809, top: 590}}>
              <Tick at={snatch + 10} size={72} color={ER} mark="✗" />
            </div>
          ) : null}
          <div style={{position: 'absolute', left: 0, top: 840, width: 880, textAlign: 'center'}}>
            <Pill at={never - 30} color={OK} size={50}>
              Your code never gets the key
            </Pill>
          </div>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 5. Two spaces ----------
const PY = 190;
const UX = 0;
const SX = 460;
const PW = 420;
const GY = PY + 262;
const CELL = [120, 120, 140];
const RH = 50;
const PH = 620;
const S3Y = 850;
const LB = 94;
const Pane: React.FC<{x: number; at: number; color: string; ink: string; title: string; driver: string; execAt: number; glow: number; children?: React.ReactNode}> = ({x, at: a, color, ink, title, driver, execAt, glow, children}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{position: 'absolute', left: x, top: PY, width: PW}}>
      <Pop at={a} from={x === 0 ? 'left' : 'right'}>
        <div style={{height: PH, ...card(color), borderWidth: 3, position: 'relative', boxShadow: `${SHADOW}, 0 0 ${36 * glow}px ${color}`}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 58, backgroundColor: color === BL ? T_BL : T_OR, borderRadius: '8px 8px 0 0'}} />
          <div style={{position: 'absolute', left: 22, top: 12}}>
            <Mono size={32} color={ink}>
              {title}
            </Mono>
          </div>
          <div style={{position: 'absolute', left: 22, right: 22, top: 70, height: 54, borderRadius: 8, border: `2px solid ${SQ}`, backgroundColor: '#FAFAFA', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: prog(frame, execAt - 10, 10)}}>
            <Mono size={28} color={TX} style={{letterSpacing: 1}}>
              {driver}
            </Mono>
          </div>
          <div style={{position: 'absolute', left: 22, right: 22, top: 140, display: 'flex', justifyContent: 'space-between'}}>
            {[0, 1, 2].map((i) => {
              const s = springAt(frame, execAt + i * 4, 11);
              return (
                <div key={i} style={{width: 112, height: 50, borderRadius: 8, border: `2px solid ${color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${s})`, opacity: Math.min(1, s * 2)}}>
                  <Mono size={26} color={ink} style={{letterSpacing: 0}}>
                    exec
                  </Mono>
                </div>
              );
            })}
          </div>
          {children}
        </div>
      </Pop>
    </div>
  );
};
const TwoSpaces: React.FC = () => {
  const frame = useCurrentFrame();
  const glue = atW('Glue', 5);
  const five = atW('five', 5);
  const split = atW('बँट', 5);
  const user = atW('User', 5);
  const ucode = atW('code', 5);
  const noKey = atW('चाबी', 5);
  const sys = atW('System', 5);
  const sysExec = atW('executors', 5);
  const sys2 = atW('System', 5, 1);
  const lake = atW('Lake', 5);
  const ask = atW('पूछता', 5);
  const answer = atW('दिखाना', 5);
  const s3 = atW('S', 5, 1);
  const read = atW('पढ़ता', 5);
  const sal = atW('salary', 5);
  const drop = atW('हटाता', 5);
  const cities = atW('शहरों', 5);
  const rowDrop = atW('हटाता', 5, 1);
  const rest = atW('बचा', 5);
  const send = atW('आपके', 5);
  const joins = atW('joins', 5);
  const agg = atW('aggregations', 5);
  const ok = atW('चलते', 5);
  const single = frame >= glue + 8 && frame < split + 8;
  const rise = prog(frame, read - 4, 22);
  const colDrop = prog(frame, drop, 26);
  const salGone = prog(frame, drop + 22, 10);
  const rowGone = prog(frame, rowDrop, 16);
  const travel = prog(frame, send - 6, 34);
  const gx = SX + 25 - (SX - UX) * travel;
  const gy = GY + (1 - rise) * (S3Y - GY);
  const askOn = frame >= ask && frame < answer;
  const ansOn = frame >= answer;
  return (
    <Segment n={5}>
      <div style={{position: 'absolute', left: 80, top: 275, width: 880}}>
        <Pop at={glue}>
          <Big size={64} color={TX}>
            Glue <span style={{color: ORT, display: 'inline-block', transform: `scale(${1 + 0.25 * bump(frame, five, 14)})`}}>5.0</span>: two spaces
          </Big>
        </Pop>
        <div style={{position: 'relative', width: 880, height: 1000}}>
          <div style={{position: 'absolute', left: SX, top: 10, width: PW}}>
            <Pop at={lake} from="right">
              <div style={{height: 84, borderRadius: 10, backgroundColor: OR, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `${SHADOW}, 0 0 ${30 * bump(frame, answer, 24)}px ${OR}`}}>
                <Big size={40} color={TX}>
                  Lake Formation
                </Big>
              </div>
            </Pop>
          </div>
          <svg width={880} height={1000} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
            {frame >= ask ? <line x1={SX + 40} y1={PY} x2={SX + 40} y2={LB + (PY - LB) * (1 - prog(frame, ask, 12))} stroke={SQ} strokeWidth={5} /> : null}
            {ansOn ? <line x1={SX + PW - 40} y1={LB} x2={SX + PW - 40} y2={LB + (PY - LB) * prog(frame, answer, 12)} stroke={OK} strokeWidth={5} /> : null}
            {frame >= read - 6 ? <line x1={SX + PW / 2} y1={S3Y} x2={SX + PW / 2} y2={S3Y - (S3Y - (PY + PH)) * prog(frame, read - 6, 10)} stroke={ORT} strokeWidth={5} /> : null}
          </svg>
          {askOn ? (
            <div style={{position: 'absolute', left: SX + 58, top: 110}}>
              <Pop at={ask}>
                <div style={{...card(SQ), padding: '8px 12px', whiteSpace: 'nowrap'}}>
                  <Big size={28} color={TX}>
                    What can this role see?
                  </Big>
                </div>
              </Pop>
            </div>
          ) : null}
          {ansOn ? (
            <div style={{position: 'absolute', left: SX + 58, top: 110}}>
              <Pop at={answer}>
                <div style={{...card(OK), padding: '8px 14px', display: 'flex', gap: 10, alignItems: 'center'}}>
                  <div style={{fontSize: 30}}>🔑</div>
                  <Big size={30} color={OK}>
                    creds + filters
                  </Big>
                </div>
              </Pop>
            </div>
          ) : null}
          {single ? (
            <div style={{position: 'absolute', left: 0, top: PY, width: 880, opacity: 1 - prog(frame, split, 8), transform: `scaleX(${1 - 0.1 * prog(frame, split, 8)})`}}>
              <Pop at={glue + 8}>
                <div style={{height: PH, ...card(SQ), borderWidth: 3, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <Big size={64} color={TX}>
                    One Glue job
                  </Big>
                </div>
              </Pop>
            </div>
          ) : null}
          {frame >= split ? (
            <div style={{position: 'absolute', left: 440 - 3, top: PY + 20, width: 6, height: PH - 40, borderRadius: 3, background: `repeating-linear-gradient(${SUB} 0 18px, transparent 18px 32px)`, opacity: prog(frame, split, 10) * 0.8}} />
          ) : null}
          {frame >= split && frame < sys + 6 ? (
            <div style={{position: 'absolute', left: SX, top: PY, width: PW, height: PH, boxSizing: 'border-box', borderRadius: 10, border: `3px dashed #AAB7B8`, opacity: prog(frame, split, 10) * (1 - prog(frame, sys, 6)), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <Big size={90} color="#AAB7B8">
                ?
              </Big>
            </div>
          ) : null}
          <Pane x={UX} at={user} color={BL} ink={BL} title="USER SPACE" driver="your driver" execAt={ucode} glow={bump(frame, joins, 30)}>
            <div style={{position: 'absolute', left: 22, top: 206, opacity: prog(frame, noKey - 6, 10), display: 'flex', alignItems: 'center', gap: 10}}>
              <div style={{fontSize: 34}}>🔒</div>
              <Big size={30} color={ER}>
                no S3 credentials
              </Big>
            </div>
          </Pane>
          <Pane x={SX} at={sys} color={ORT} ink={ORD} title="SYSTEM SPACE" driver="AWS driver" execAt={sysExec - 10} glow={bump(frame, sys2, 30)}>
            <div style={{position: 'absolute', left: 22, top: 206, opacity: prog(frame, answer + 10, 10), display: 'flex', alignItems: 'center', gap: 10}}>
              <div style={{fontSize: 34}}>🔑</div>
              <Big size={30} color={OK}>
                has creds + filters
              </Big>
            </div>
          </Pane>
          <div style={{position: 'absolute', left: SX, top: S3Y, width: PW}}>
            <Pop at={s3}>
              <div style={{height: 100, ...card(ORT), borderWidth: 3, display: 'flex', alignItems: 'center', gap: 16, padding: '0 20px'}}>
                <FileIcon w={44} h={60} color="#AAB7B8" />
                <div>
                  <Big size={34} color={TX}>
                    S3 · employees
                  </Big>
                  <Mono size={26} color={SUB} style={{letterSpacing: 1}}>
                    full table
                  </Mono>
                </div>
              </div>
            </Pop>
          </div>
          {frame >= read - 4 ? (
            <div style={{position: 'absolute', left: gx, top: gy, opacity: Math.min(1, rise * 2), transform: `scale(${0.6 + 0.4 * rise})`, transformOrigin: 'top left'}}>
              <div style={{display: 'flex', boxShadow: `${SHADOW}, 0 0 ${30 * bump(frame, rest, 24)}px ${OK}`}}>
                {(['n', 'c', 's'] as const).map((k, ci) => {
                  const isSal = k === 's';
                  const w = isSal ? CELL[ci] * (1 - salGone) : CELL[ci];
                  return (
                    <div
                      key={k}
                      style={{
                        width: w,
                        overflow: isSal ? 'visible' : 'hidden',
                        transform: isSal ? `translate(${40 * colDrop}px, ${300 * colDrop * colDrop}px) rotate(${30 * colDrop}deg)` : undefined,
                        opacity: isSal ? 1 - colDrop : 1,
                        boxShadow: isSal ? `0 0 ${24 * bump(frame, sal, 20)}px ${ER}` : undefined,
                      }}
                    >
                      <div style={{width: CELL[ci], height: RH, boxSizing: 'border-box', backgroundColor: isSal && frame >= sal ? ER : SQ, border: `1px solid ${BD}`, fontFamily: MONO, fontWeight: 600, fontSize: 28, color: W, display: 'flex', alignItems: 'center', paddingLeft: 12}}>
                        {['name', 'city', 'salary'][ci]}
                      </div>
                      {ROWS.map((r, ri) => {
                        const gone = pune(r) ? 0 : rowGone;
                        const mark = !pune(r) && frame >= cities;
                        return (
                          <div key={ri} style={{width: CELL[ci], height: RH * (1 - gone), opacity: 1 - gone, overflow: 'hidden', boxSizing: 'border-box', backgroundColor: mark ? T_ER : W, border: `1px solid ${BD}`, fontFamily: MONO, fontWeight: 600, fontSize: 28, color: mark ? ER : k === 's' ? OK : TX, display: 'flex', alignItems: 'center', paddingLeft: 12}}>
                            {k === 'n' ? r.n : k === 'c' ? r.c : r.k}
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null}
          <div style={{position: 'absolute', left: UX + 20, top: GY + 4 * RH + 14, width: PW - 40}}>
            <Pop at={joins}>
              <div style={{display: 'flex', alignItems: 'center', gap: 12, backgroundColor: BL, borderRadius: 10, padding: '10px 16px'}}>
                <div style={{fontSize: 34, transform: `rotate(${frame >= joins ? (frame - joins) * 8 : 0}deg)`}}>⚙️</div>
                <Big size={32} color={W} style={{flex: 1}}>
                  join · groupBy
                </Big>
                <Tick at={ok} size={46} color={OK} />
              </div>
            </Pop>
          </div>
          <div style={{position: 'absolute', left: UX + 24, top: GY + 4 * RH + 92, width: PW - 40, opacity: prog(frame, agg + 6, 10)}}>
            <Mono size={26} color={TX} style={{letterSpacing: 1}}>
              Pune · 3 employees
            </Mono>
          </div>
          <div style={{position: 'absolute', left: SX + 24, top: GY + 4 * RH + 20, opacity: prog(frame, rowDrop + 8, 10) * (1 - prog(frame, send, 10))}}>
            <Mono size={28} color={OK}>
              ✓ only allowed data
            </Mono>
          </div>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 6. Takeaway ----------
const BENEFITS = [
  {t: 'One policy, every engine', w: 'policy'},
  {t: 'No data copies', w: 'copy'},
  {t: 'Every access in CloudTrail', w: 'CloudTrail'},
];
const Takeaway: React.FC = () => {
  const frame = useCurrentFrame();
  const a0 = segFrom(6);
  const glue = atW('Glue', 6);
  const five = atW('five', 6);
  const newer = atW('नया', 6);
  const job = atW('job', 6);
  const tru = atW('true', 6);
  const ben = atW('फ़ायदा', 6);
  const cost = atW('क़ीमत', 6);
  const workers = atW('workers', 6);
  const nudge = frame >= glue + 10 ? Math.max(0, Math.sin((frame - glue) / 5)) * 14 : 0;
  return (
    <Segment n={6}>
      <div style={{position: 'absolute', left: 80, top: 285, width: 880, display: 'flex', flexDirection: 'column', gap: 20}}>
        <Pop at={a0}>
          <Mono size={40} color={TX}>
            TAKEAWAY
          </Mono>
          <div style={{height: 6, width: 300 * prog(frame, a0 + 4, 18), backgroundColor: OR, borderRadius: 3, marginTop: 8}} />
        </Pop>
        <Pop at={glue} from="left">
          <div style={{...card(BD), borderLeft: `10px solid ${OR}`, padding: '20px 30px', boxShadow: `${SHADOW}, 0 0 ${30 * bump(frame, glue + 6, 26)}px ${OR}`}}>
            <Big size={52} color={TX}>
              Glue version
            </Big>
            <Big size={62} color={ORT} style={{marginTop: 4}}>
              <span style={{display: 'inline-block', transform: `translateX(${nudge}px)`, marginRight: 20}}>→</span>5.0 or newer
            </Big>
          </div>
        </Pop>
        <div style={{display: 'flex', gap: 16, height: 64}}>
          {['3.0', '4.0', '5.0', 'newer'].map((v, i) => {
            const on = i === 2 ? five : i === 3 ? newer : 0;
            const lit = i >= 2 && frame >= on;
            return (
              <div key={v} style={{opacity: prog(frame, glue + 4 + i * 4, 8), transform: `scale(${1 + 0.18 * bump(frame, on, 14)})`, fontFamily: MONO, fontWeight: 600, fontSize: 32, padding: '10px 24px', borderRadius: 10, border: `3px solid ${lit ? OK : BD}`, backgroundColor: W, color: lit ? OK : SUB, textDecoration: i < 2 && frame >= five ? 'line-through' : 'none'}}>
                {i === 3 ? 'newer →' : `Glue ${v}`}
              </div>
            );
          })}
        </div>
        <Pop at={job} from="right">
          <div style={{...card(BD), borderLeft: `10px solid ${BL}`, padding: '18px 30px', boxShadow: `${SHADOW}, 0 0 ${30 * bump(frame, tru, 26)}px ${OK}`}}>
            <Mono size={28} color={SUB}>
              JOB PARAMETER
            </Mono>
            <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 38, color: TX, marginTop: 8, lineHeight: 1.3}}>
              {(() => {
                const full = '--enable-lakeformation-fine-grained-access';
                const n = Math.round(interpolate(frame, [atW('enable', 6) - 4, atW('access', 6) + 6], [2, full.length], clamp));
                const t = full.slice(0, n);
                const cut = '--enable-lakeformation-'.length;
                const caret = n < full.length && frame % 16 < 9 ? <span style={{color: OR}}>▍</span> : null;
                return t.length <= cut ? <>{t}{caret}<br />&nbsp;</> : <>{t.slice(0, cut)}<br />{t.slice(cut)}{caret}{' '}</>;
              })()}
              <span style={{color: OK, display: 'inline-block', opacity: prog(frame, tru - 4, 8), transform: `scale(${1 + 0.3 * bump(frame, tru, 14)})`}}>true</span>
            </div>
          </div>
        </Pop>
        <div style={{...card(BD), padding: '16px 28px', opacity: prog(frame, ben - 4, 10)}}>
          <Mono size={30} color={OK}>
            BENEFITS
          </Mono>
          {BENEFITS.map((b) => {
            const a = atW(b.w, 6);
            return (
              <div key={b.t} style={{display: 'flex', alignItems: 'center', gap: 18, height: 66, opacity: prog(frame, a - 4, 8), transform: `translateX(${(1 - prog(frame, a - 4, 12)) * -40}px)`}}>
                <Tick at={a} size={46} />
                <Big size={42} color={TX}>
                  {b.t}
                </Big>
              </div>
            );
          })}
        </div>
        <Pop at={cost} from="left">
          <div style={{...card(BD), borderLeft: `10px solid ${ER}`, padding: '16px 30px', display: 'flex', alignItems: 'center', gap: 20}}>
            <div style={{flex: 1}}>
              <Mono size={28} color={ER}>
                COST
              </Mono>
              <Big size={42} color={TX} style={{marginTop: 4}}>
                Extra workers for system space
              </Big>
            </div>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(2, 40px)', gap: 8}}>
              {[0, 1, 2, 3].map((i) => {
                const s = i < 2 ? springAt(frame, cost + 6, 11) : springAt(frame, workers + (i - 2) * 5, 11);
                return <div key={i} style={{width: 40, height: 40, borderRadius: 6, backgroundColor: i < 2 ? BL : OR, transform: `scale(${s})`, opacity: Math.min(1, s * 2)}} />;
              })}
            </div>
          </div>
        </Pop>
      </div>
    </Segment>
  );
};

// ---------- 7. CTA (light theme) ----------
const Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(7);
  const comment = atW('Comment', 7);
  const aws = atW('AWS', 7);
  const follow = atW('Follow', 7);
  const breathe = frame >= follow + 12 ? 1 + 0.04 * Math.sin((frame - follow) / 5) : 1;
  return (
    <Segment n={7}>
      <div style={{position: 'absolute', left: 80, top: 300, width: 880, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center'}}>
        <Pop at={a + 2}>
          <div style={{...card(OR), borderWidth: 4, borderRadius: 12, padding: '34px 40px', marginBottom: 50}}>
            <Big size={62} color={TX}>
              <Stagger text="How does your team control access to its data lake?" at={a + 4} gap={2} />
            </Big>
            <div style={{marginTop: 20, opacity: prog(frame, comment - 4, 10), transform: `translateY(${(1 - prog(frame, comment - 4, 12)) * 20}px)`}}>
              <Big size={48} color={ORD}>
                Tell me in the comments 👇
              </Big>
            </div>
          </div>
        </Pop>
        <Pop at={a + 10}>
          <LogoMark size={170} bg grow={prog(frame, a + 12, 45)} />
        </Pop>
        <Pop at={aws} style={{marginTop: 34}}>
          <Big size={72} color={TX}>
            {CHANNEL}
          </Big>
          <Big size={54} color={SUB} style={{marginTop: 16}}>
            AWS Data · Glue
          </Big>
        </Pop>
        <Pop at={follow} style={{marginTop: 56}}>
          <div style={{backgroundColor: OR, borderRadius: 12, padding: '18px 56px', transform: `scale(${breathe})`, boxShadow: `0 4px ${14 + 300 * (breathe - 1)}px rgba(236,114,17,0.45)`}}>
            <Big size={70} color={TX}>
              Follow for more →
            </Big>
          </div>
        </Pop>
      </div>
    </Segment>
  );
};

export const ReelCqFgacHi: React.FC = () => (
  <R.Shell series="AWS DATA · GLUE" glow={[]} noHook>
    <Page />
    <AbsoluteFill style={{transform: 'translateY(120px)'}}>
      <Hook />
      <Iam />
      <Lf />
      <Spark />
      <TwoSpaces />
      <Takeaway />
      <Cta />
      <Intro />
    </AbsoluteFill>
  </R.Shell>
);
