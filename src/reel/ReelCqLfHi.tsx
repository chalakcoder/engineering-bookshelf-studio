import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {HEAD, MONO} from '../common';
import {CHANNEL, LogoMark} from '../brand';
import data from '../reel-cq-lf-hi.json';
import {Big, Mono, Pop, Stagger, bump, clamp, createReel, prog, springAt, wiggle} from './kit';

/** Curiosity reel · AWS Data · How Lake Formation works (Hinglish audio, English visuals).
 *  Light, console-like theme (same look as the FGAC reel): own background, intro and CTA. */
const R = createReel(data);
const {segFrom, Segment} = R;
export const REELCQ_LF_FRAMES = R.FRAMES;

// ---------- Theme (console-like, light) ----------
const BG = '#F2F3F3';
const SQ = '#232F3E';
const TX = '#16191F';
const SUB = '#5F6B7A';
const OR = '#FF9900';
const ORT = '#EC7211';
const ORD = '#B4590A';
const BL = '#0073BB';
const OK = '#1D8102';
const ER = '#D13212';
const BD = '#D5DBDB';
const W = '#FFFFFF';
const T_OR = '#FFF4E5';
const T_BL = '#E6F2F8';
const T_OK = '#EAF5E6';
const T_ER = '#FDECEA';
const GREY = '#AAB7B8';
const SHADOW = '0 1px 4px rgba(0,28,36,0.16)';
const card = (border = BD, extra?: React.CSSProperties): React.CSSProperties => ({backgroundColor: W, border: `2px solid ${border}`, borderRadius: 10, boxShadow: SHADOW, boxSizing: 'border-box', ...extra});

/** Start frame of the nth (0-based) word in segment `seg` that equals `word` (punctuation ignored). */
const atW = (word: string, seg: number, nth = 0) => {
  const ws = data.words.filter((w) => w.seg === seg && w.t.replace(/[।,:?.!]/g, '') === word);
  if (!ws[nth]) throw new Error(`word "${word}" #${nth} not found in segment ${seg}`);
  return Math.round(ws[nth].s * 30);
};

/** Characters of `text` typed so far (≈ cps chars/sec) from frame `a`. */
const typed = (text: string, frame: number, a: number, cps = 30) => text.slice(0, Math.max(0, Math.floor(((frame - a) / 30) * cps)));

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

/** Console-style panel: squid-ink title strip + white body. */
const Console: React.FC<{title: React.ReactNode; right?: React.ReactNode; border?: string; glow?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({title, right, border = BD, glow = 0, style, children}) => (
  <div style={{...card(border), borderWidth: 3, overflow: 'hidden', boxShadow: `${SHADOW}, 0 0 ${36 * glow}px ${border}`, ...style}}>
    <div style={{height: 56, backgroundColor: SQ, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 16px'}}>
      <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 26, color: '#C6CDD5', whiteSpace: 'nowrap'}}>{title}</div>
      {right}
    </div>
    {children}
  </div>
);

/** Blinking text cursor. */
const Caret: React.FC<{color?: string}> = ({color = TX}) => {
  const frame = useCurrentFrame();
  return <span style={{display: 'inline-block', width: 14, height: '0.9em', marginLeft: 2, verticalAlign: '-0.1em', backgroundColor: color, opacity: Math.floor(frame / 12) % 2 ? 0 : 1}} />;
};

/** A bright band that sweeps left → right over its parent (parent must be position: relative). */
const Sweep: React.FC<{at: number; dur?: number; color?: string}> = ({at: a, dur = 30, color = 'rgba(255,153,0,0.55)'}) => {
  const frame = useCurrentFrame();
  const p = (frame - a) / dur;
  if (p <= 0 || p >= 1) return null;
  return <div style={{position: 'absolute', top: 0, bottom: 0, left: `${-35 + 135 * p}%`, width: '35%', background: `linear-gradient(90deg, transparent, ${color}, transparent)`, pointerEvents: 'none'}} />;
};

// ---------- Background ----------
const Page: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{backgroundColor: BG}}>
      <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(35,47,62,0.07) 2px, transparent 2px)', backgroundSize: '54px 54px', backgroundPosition: `${(frame * 0.3) % 54}px ${(frame * 0.6) % 54}px`}} />
      <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: 10, backgroundColor: OR}} />
      <div style={{position: 'absolute', left: 56, top: 172, width: 560, height: 64, borderRadius: 32, backgroundColor: SQ}} />
    </AbsoluteFill>
  );
};

// ---------- The gotcha, as a mini permission list (cover + hook) ----------
const PermRow: React.FC<{p: string; perm: string; res: string; color?: string; tint?: string; strike?: number; grey?: number; size?: number}> = ({p, perm, res, color = TX, tint = W, strike = 0, grey = 0, size = 28}) => (
  <div style={{display: 'flex', alignItems: 'center', height: size * 2.3, borderTop: `2px solid ${BD}`, backgroundColor: tint, position: 'relative', fontFamily: MONO, fontWeight: 600, fontSize: size, color: grey > 0.5 ? GREY : color, opacity: 1 - 0.35 * grey}}>
    <div style={{width: '42%', paddingLeft: 16}}>{p}</div>
    <div style={{width: '18%', paddingLeft: 8}}>{perm}</div>
    <div style={{width: '40%', paddingLeft: 8}}>{res}</div>
    <div style={{position: 'absolute', left: 10, top: '50%', height: 4, width: `${(100 - 2) * strike}%`, backgroundColor: ER, borderRadius: 2}} />
  </div>
);

// ---------- Cover / opening card ----------
const CoverBody: React.FC<{inReel?: boolean}> = ({inReel}) => (
  <AbsoluteFill style={{backgroundColor: inReel ? undefined : BG, fontFamily: HEAD}}>
    {inReel ? null : (
      <>
        <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(35,47,62,0.07) 2px, transparent 2px)', backgroundSize: '54px 54px'}} />
        <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: 10, backgroundColor: OR}} />
        <div style={{position: 'absolute', left: 56, top: 172, width: 560, height: 64, borderRadius: 32, backgroundColor: SQ}} />
        <div style={{position: 'absolute', left: 80, top: 190, fontFamily: MONO, fontSize: 30, fontWeight: 600, color: '#8C93A8', letterSpacing: 2}}>AWS DATA · LAKE FORMATION</div>
      </>
    )}
    <div style={{position: 'absolute', left: 80, top: 320, width: 920}}>
      <div style={{display: 'inline-block', backgroundColor: OR, borderRadius: 8, padding: '8px 22px', fontFamily: MONO, fontWeight: 600, fontSize: 36, color: TX, letterSpacing: 2}}>AWS LAKE FORMATION</div>
      <div style={{fontWeight: 700, fontSize: 110, lineHeight: 1.06, letterSpacing: -2, color: TX, marginTop: 26}}>
        <div>Granted 1 table.</div>
        <div>Analyst reads</div>
        <div style={{color: ORT}}>salary too?</div>
      </div>
      <div style={{fontWeight: 500, fontSize: 52, color: SUB, marginTop: 18}}>How Lake Formation really works</div>
      <div style={{marginTop: 50, width: 900}}>
        <Console title="Lake Formation › Data permissions">
          <PermRow p="analyst-role" perm="SELECT" res="sales_db.orders" color={OK} size={28} />
          <PermRow p="IAMAllowedPrincipals" perm="ALL" res="hr_db.salaries" color={ER} tint={T_ER} size={28} />
        </Console>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 18}}>
          <div style={{backgroundColor: ER, borderRadius: 10, padding: '6px 18px', fontWeight: 700, fontSize: 40, color: W}}>?!</div>
          <div style={{fontWeight: 700, fontSize: 38, color: ER}}>added by default on new tables</div>
        </div>
      </div>
    </div>
    <div style={{position: 'absolute', left: 80, top: 1450, display: 'flex', alignItems: 'center', gap: 20}}>
      <LogoMark size={76} bg />
      <div style={{fontWeight: 700, fontSize: 40, color: TX}}>{CHANNEL}</div>
    </div>
  </AbsoluteFill>
);

/** 1080×1920 cover still in the light AWS theme. */
export const ReelCqLfCover: React.FC = () => <CoverBody />;

/** Opening card: the cover, held ~1.8 s, then zooming away into the reel. */
const Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const hold = 54;
  if (frame > hold + 12) return null;
  const o = interpolate(frame, [hold, hold + 12], [1, 0], clamp);
  const s = interpolate(frame, [0, hold, hold + 12], [1, 1.03, 1.12], clamp);
  return (
    <AbsoluteFill style={{opacity: o}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 250, bottom: 0, backgroundColor: BG}} />
      <AbsoluteFill style={{transform: `scale(${s})`, transformOrigin: '50% 55%'}}>
        <CoverBody inReel />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- 1. Hook: granted one table, analyst reads salary ----------
const SAL = [
  ['Aarav', '₹18,40,000'],
  ['Meera', '₹22,10,000'],
  ['Kabir', '₹15,60,000'],
];
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const lf = atW('Lake', 1);
  const on = atW('on', 1);
  const sales = atW('sales', 1);
  const perm = atW('permission', 1);
  const next = atW('अगले', 1);
  const athena = atW('Athena', 1);
  const hr = atW('HR', 1);
  const read = atW('पढ़', 1);
  const broken = atW('ख़राब', 1);
  const no = atW('नहीं', 1);
  const gotcha = atW('gotcha', 1);
  const ye = atW('ये', 1);
  const first = atW('समझने', 1);
  const gText = 'SELECT on sales_db.orders → analyst-role';
  const gt = typed(gText, frame, on, 22);
  const title = atW('असल', 1);
  const q = 'SELECT * FROM hr_db.salaries;';
  const qt = typed(q, frame, athena + 8, 24);
  const run = read - 6;
  const ran = frame >= run;
  return (
    <Segment n={1}>
      <div style={{position: 'absolute', left: 80, top: 285, width: 880}}>
        <Pop at={lf}>
          <Console title="Lake Formation › Data permissions" right={<div style={{backgroundColor: frame >= on ? OK : GREY, borderRadius: 6, padding: '2px 12px', fontFamily: MONO, fontWeight: 600, fontSize: 26, color: W, transform: `scale(${1 + 0.2 * bump(frame, on, 12)})`}}>{frame >= on ? 'ON' : 'OFF'}</div>}>
            <div style={{display: 'flex', alignItems: 'center', gap: 18, padding: '26px 22px', height: 96, boxSizing: 'border-box'}}>
              <Mono size={30} color={SUB} style={{letterSpacing: 1}}>
                GRANT
              </Mono>
              <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 29, color: TX, flex: 1, whiteSpace: 'nowrap'}}>
                {gt.length < gText.length ? (
                  <>
                    {gt}
                    <Caret />
                  </>
                ) : (
                  <>
                    SELECT on <span style={{color: frame >= sales ? BL : TX, backgroundColor: frame >= sales ? T_BL : undefined, borderRadius: 6, padding: '0 6px'}}>sales_db.orders</span> → <span style={{color: ORD, backgroundColor: T_OR, borderRadius: 6}}>analyst-role</span>
                  </>
                )}
              </div>
            </div>
            <div style={{padding: '0 22px 18px', display: 'flex', alignItems: 'center', gap: 12, opacity: prog(frame, perm, 8)}}>
              <Tick at={perm} size={40} />
              <Mono size={28} color={OK} style={{letterSpacing: 1}}>
                Granted · only this table
              </Mono>
            </div>
          </Console>
        </Pop>
        <div style={{height: 90, display: 'flex', alignItems: 'center', marginTop: 10}}>
          <Pop at={next}>
            <div style={{...card(SQ), padding: '6px 18px'}}>
              <Mono size={34} color={TX}>
                NEXT DAY ☀
              </Mono>
            </div>
          </Pop>
        </div>
        <Pop at={athena}>
          <Console
            title="Athena › Query editor"
            border={ran ? ER : BD}
            glow={bump(frame, read + 8, 30)}
            right={
              <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 26, color: W, backgroundColor: BL, borderRadius: 6, padding: '2px 12px'}}>analyst-role</div>
            }
            style={{height: 500}}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '18px 22px', borderBottom: `2px solid ${BD}`}}>
              <div style={{flex: 1, fontFamily: MONO, fontWeight: 600, fontSize: 36, color: TX, whiteSpace: 'nowrap'}}>
                {qt.length > 14 ? (
                  <>
                    {qt.slice(0, 14)}
                    <span style={{color: frame >= hr ? ER : TX}}>{qt.slice(14)}</span>
                  </>
                ) : (
                  qt
                )}
                {!ran ? <Caret /> : null}
              </div>
              <div style={{backgroundColor: OR, borderRadius: 8, padding: '6px 18px', fontFamily: HEAD, fontWeight: 700, fontSize: 30, color: TX, transform: `scale(${1 - 0.12 * bump(frame, run, 10)})`}}>Run</div>
            </div>
            <div style={{padding: '10px 22px', position: 'relative'}}>
              {ran ? (
                <Mono size={26} color={OK} style={{letterSpacing: 1}}>
                  ✓ Completed · 3 rows
                </Mono>
              ) : (
                <Mono size={26} color={SUB} style={{letterSpacing: 1, opacity: prog(frame, athena + 6, 8)}}>
                  Ready
                </Mono>
              )}
              {SAL.map((r, i) => (
                <div key={r[0]} style={{display: 'flex', height: 80, alignItems: 'center', borderTop: `2px solid ${BD}`, marginTop: i === 0 ? 8 : 0, fontFamily: MONO, fontWeight: 600, fontSize: 40, color: TX, opacity: prog(frame, run + 6 + i * 5, 8), transform: `translateY(${(1 - prog(frame, run + 6 + i * 5, 10)) * 20}px)`}}>
                  <div style={{width: 300}}>{r[0]}</div>
                  <div style={{color: ER}}>{r[1]}</div>
                </div>
              ))}
              {frame >= read + 8 ? (
                <div style={{position: 'absolute', right: 30, top: 70}}>
                  <Pop at={read + 8}>
                    <div style={{width: 150, height: 150, borderRadius: 75, backgroundColor: ER, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `rotate(${wiggle(frame, read + 12, 10)}deg)`, boxShadow: SHADOW}}>
                      <Big size={80} color={W}>
                        ?!
                      </Big>
                    </div>
                  </Pop>
                </div>
              ) : null}
            </div>
          </Console>
        </Pop>
        <div style={{position: 'relative', height: 330, marginTop: 40}}>
          {frame >= broken && frame < no ? (
            <Pop at={broken} style={{position: 'absolute', left: 0, top: 0}}>
              <Big size={76} color={TX}>
                Lake Formation <span style={{color: ER}}>broken?</span>
              </Big>
            </Pop>
          ) : null}
          {frame >= no && frame < title ? (
            <div style={{position: 'absolute', left: 0, top: 0}}>
              <Pop at={no}>
                <Big size={76} color={OK}>
                  No.
                </Big>
              </Pop>
              <Big size={64} color={TX} style={{marginTop: 6}}>
                <Stagger text="The most famous" at={ye} gap={6} />
                <span style={{display: 'inline-block', color: ORT, backgroundColor: frame >= gotcha ? T_OR : undefined, border: frame >= gotcha ? `3px solid ${ORT}` : '3px solid transparent', borderRadius: 10, padding: '0 10px', opacity: prog(frame, gotcha - 4, 6), transform: `scale(${1 + 0.3 * bump(frame, gotcha, 18)}) rotate(${wiggle(frame, gotcha + 4, 4)}deg)`}}>gotcha</span>
              </Big>
              <div style={{display: 'flex', gap: 14, marginTop: 24}}>
                {['S3', 'Glue Data Catalog', 'Lake Formation'].map((t, i) => (
                  <Pop key={t} at={first + i * 8}>
                    <div style={{...card(i === 2 ? ORT : SQ), borderWidth: 3, padding: '10px 18px'}}>
                      <Mono size={32} color={TX}>
                        {t}
                      </Mono>
                    </div>
                  </Pop>
                ))}
              </div>
            </div>
          ) : null}
          {frame >= title ? (
            <div style={{position: 'absolute', left: 0, top: 0}}>
              <Big size={92} color={TX}>
                <Stagger text="How Lake Formation" at={title} />
              </Big>
              <Big size={92} color={ORT}>
                <Stagger text="really works" at={title + 10} />
              </Big>
            </div>
          ) : null}
        </div>
      </div>
    </Segment>
  );
};

// ---------- 2. Three layers + register location ----------
const Layers: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(2);
  const s3 = atW('S', 2);
  const pq = atW('Parquet', 2);
  const glue = atW('Glue', 2);
  const tables = atW('tables', 2);
  const cols = atW('columns', 2);
  const files = atW('files', 2, 1);
  const lf = atW('Lake', 2);
  const decide = atW('जो', 2);
  const karta = atW('करता', 2);
  const who = atW('कौन', 2, 2);
  const step = atW('पहला', 2);
  const loc = atW('location', 2);
  const reg = atW('register', 2);
  const role = atW('role', 2);
  const key = atW('चाबी', 2);
  const holds = atW('पास', 2);
  const LW = 820;
  const LY = {lf: 100, cat: 300, s3: 524};
  const kp = prog(frame, key - 4, 26);
  const ky = interpolate(kp, [0, 1], [LY.s3 + 54, LY.lf + 50]);
  const registered = frame >= reg;
  return (
    <Segment n={2}>
      <div style={{position: 'absolute', left: 80, top: 285, width: 880}}>
        <Pop at={a}>
          <Big size={64} color={TX}>
            Three layers
          </Big>
        </Pop>
        <div style={{position: 'relative', height: 1000}}>
          {/* Lake Formation */}
          <div style={{position: 'absolute', left: 0, top: LY.lf, width: LW}}>
            <Pop at={lf}>
              <div style={{height: 170, ...card(ORT), borderWidth: 3, borderLeft: `12px solid ${OR}`, display: 'flex', alignItems: 'center', padding: '0 24px', gap: 20, position: 'relative', overflow: 'hidden', boxShadow: `${SHADOW}, 0 0 ${36 * bump(frame, holds, 30)}px ${OR}`}}>
                <Sweep at={karta} dur={28} />
                <div style={{flex: 1}}>
                  <Big size={46} color={TX} style={{whiteSpace: 'nowrap'}}>
                    Lake Formation
                  </Big>
                  <Mono size={30} color={ORD} style={{letterSpacing: 1}}>
                    who sees what
                  </Mono>
                </div>
                <div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
                  {['analyst → orders ✓', 'intern → salaries ✗'].map((t, i) => (
                    <div key={t} style={{fontFamily: MONO, fontWeight: 600, fontSize: 26, whiteSpace: 'nowrap', color: i ? ER : OK, backgroundColor: i ? T_ER : T_OK, borderRadius: 6, padding: '2px 8px', opacity: prog(frame, i ? who : decide, 8), transform: `translateX(${(1 - prog(frame, i ? who : decide, 12)) * 60}px)`}}>
                      {t}
                    </div>
                  ))}
                </div>
                {frame >= holds - 10 ? <div style={{fontSize: 48, transform: `scale(${springAt(frame, holds - 10)})`}}>🔑</div> : null}
              </div>
            </Pop>
          </div>
          {/* Glue Data Catalog */}
          <div style={{position: 'absolute', left: 0, top: LY.cat, width: LW}}>
            <Pop at={glue}>
              <div style={{height: 190, ...card(BL), borderWidth: 3, borderLeft: `12px solid ${BL}`, display: 'flex', alignItems: 'center', padding: '0 24px', gap: 20}}>
                <div style={{width: 260}}>
                  <Big size={44} color={TX}>
                    Glue Data Catalog
                  </Big>
                  <Mono size={30} color={BL} style={{letterSpacing: 1, opacity: prog(frame, tables, 8)}}>
                    tables
                  </Mono>
                </div>
                <div style={{flex: 1, ...card(BD), padding: '10px 14px', opacity: prog(frame, tables, 10)}}>
                  <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: TX}}>orders</div>
                  <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 28, color: SUB, opacity: prog(frame, cols, 8)}}>[id, amount, city]</div>
                  <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 26, color: BL, opacity: prog(frame, files, 8)}}>→ s3://datalake/orders/</div>
                </div>
              </div>
            </Pop>
          </div>
          {/* S3 */}
          <div style={{position: 'absolute', left: 0, top: LY.s3, width: LW}}>
            <Pop at={s3}>
              <div style={{height: 170, ...card(SQ), borderWidth: 3, borderLeft: `12px solid ${SQ}`, display: 'flex', alignItems: 'center', padding: '0 24px', gap: 20}}>
                <div style={{width: 300}}>
                  <Big size={52} color={TX}>
                    S3
                  </Big>
                  <Mono size={28} color={SUB} style={{letterSpacing: 1}}>
                    the real data
                  </Mono>
                </div>
                <div style={{display: 'flex', gap: 14, alignItems: 'flex-end'}}>
                  {[0, 1, 2, 3, 4].map((i) => {
                    const s = springAt(frame, pq + i * 3, 10);
                    return (
                      <div key={i} style={{transform: `scale(${s})`, opacity: Math.min(1, s * 2)}}>
                        <FileIcon w={54} h={74} color={GREY} />
                      </div>
                    );
                  })}
                  <Mono size={26} color={SUB} style={{opacity: prog(frame, pq, 8), letterSpacing: 0}}>
                    .parquet
                  </Mono>
                </div>
              </div>
            </Pop>
          </div>
          {/* key rail */}
          <div style={{position: 'absolute', left: LW + 36, top: LY.lf + 20, width: 4, height: LY.s3 + 130 - LY.lf, background: `repeating-linear-gradient(${GREY} 0 14px, transparent 14px 26px)`, opacity: prog(frame, key - 10, 10)}} />
          {frame >= key - 10 && frame < holds - 8 ? (
            <div style={{position: 'absolute', left: LW + 6, top: ky, width: 64, height: 64, borderRadius: 32, backgroundColor: OR, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: SHADOW, opacity: prog(frame, key - 10, 6)}}>
              <div style={{fontSize: 36}}>🔑</div>
            </div>
          ) : null}
          {/* register step */}
          <div style={{position: 'absolute', left: 0, top: 734, width: 880}}>
            <Pop at={step}>
              <div style={{...card(registered ? OK : SQ), borderWidth: 3, padding: '18px 24px'}}>
                <Mono size={32} color={ORD} style={{letterSpacing: 1}}>
                  STEP 1 · REGISTER S3 LOCATION
                </Mono>
                <div style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 14, height: 76}}>
                  <div style={{...card(BD), padding: '10px 16px', opacity: prog(frame, loc - 4, 8), fontFamily: MONO, fontWeight: 600, fontSize: 36, color: TX}}>s3://datalake/</div>
                  <div style={{opacity: prog(frame, role, 8), whiteSpace: 'nowrap', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: BL, backgroundColor: T_BL, borderRadius: 8, padding: '8px 14px'}}>+ IAM role</div>
                  <div style={{flex: 1}} />
                  {registered ? <Tick at={reg} size={52} /> : null}
                  <Mono size={28} color={OK} style={{opacity: prog(frame, reg, 8), letterSpacing: 1}}>
                    Registered
                  </Mono>
                </div>
              </div>
            </Pop>
          </div>
          <div style={{position: 'absolute', left: 0, top: 944, width: 880}}>
            <Pill at={holds - 6} color={OR} ink={TX} size={46}>
              🔑 Lake Formation now holds the key
            </Pill>
          </div>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 3. Grants + slim IAM policy ----------
const Grants: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(3);
  const perms = atW('permissions', 3);
  const db = atW('database', 3);
  const sel = atW('select', 3);
  const an = atW('analyst', 3);
  const lv = [atW('Table', 3), atW('column', 3), atW('row', 3)];
  const fun = atW('मज़े', 3);
  const bucket = atW('bucket', 3);
  const nope = atW('नहीं', 3);
  const iam = atW('I', 3);
  const lfA = atW('Lake', 3);
  const glueA = atW('Glue', 3);
  const lines = ['GRANT SELECT', '  ON sales_db.orders', '  TO analyst-role;'];
  const full = lines.join('\n');
  const t = typed(full, frame, perms, 26);
  const shown = t.split('\n');
  const strike = prog(frame, nope, 12);
  return (
    <Segment n={3}>
      <div style={{position: 'absolute', left: 80, top: 285, width: 880}}>
        <div style={{display: 'flex', alignItems: 'baseline', gap: 20}}>
          <Pop at={a}>
            <Big size={64} color={TX}>
              Grants
            </Big>
          </Pop>
          <Pop at={db}>
            <Mono size={34} color={SUB} style={{letterSpacing: 1}}>
              like a database
            </Mono>
          </Pop>
        </div>
        <Pop at={a + 6} style={{marginTop: 16}}>
          <Console title="Lake Formation › Grant permissions" style={{height: 330}}>
            <div style={{padding: '24px 28px', fontFamily: MONO, fontWeight: 600, fontSize: 52, lineHeight: 1.35, color: TX, whiteSpace: 'pre'}}>
              {shown.map((l, i) => (
                <div key={i}>
                  {l.split(/(SELECT|analyst-role)/).map((p, j) => (
                    <span key={j} style={{color: p === 'SELECT' && frame >= sel ? BL : p === 'analyst-role' && frame >= an ? ORD : i === 0 && p.startsWith('GRANT') ? TX : undefined, backgroundColor: (p === 'SELECT' && frame >= sel) || (p === 'analyst-role' && frame >= an) ? (p === 'SELECT' ? T_BL : T_OR) : undefined, borderRadius: 6}}>
                      {p}
                    </span>
                  ))}
                  {i === shown.length - 1 && t.length < full.length ? <Caret /> : null}
                </div>
              ))}
            </div>
          </Console>
        </Pop>
        <div style={{display: 'flex', gap: 18, marginTop: 34, height: 100, alignItems: 'center'}}>
          <Mono size={32} color={SUB} style={{opacity: prog(frame, lv[0] - 6, 8), letterSpacing: 1}}>
            LEVEL:
          </Mono>
          {['Table', 'Column', 'Row'].map((l, i) => (
            <Pop key={l} at={lv[i]}>
              <div style={{...card(BL), borderWidth: 3, padding: '14px 30px', backgroundColor: frame >= lv[i] && frame < lv[i] + 14 ? T_BL : W}}>
                <Big size={44} color={BL}>
                  {l}
                </Big>
              </div>
            </Pop>
          ))}
        </div>
        <Pop at={fun} style={{marginTop: 34}}>
          <Console title="IAM › analyst-role › policy" border={frame >= iam ? OK : BD}>
            <div style={{padding: '12px 24px 18px'}}>
              <div style={{height: 88, position: 'relative', display: 'flex', alignItems: 'center', gap: 14, opacity: 1 - 0.45 * prog(frame, nope + 20, 12)}}>
                <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: frame >= bucket ? ER : TX, backgroundColor: frame >= bucket ? T_ER : undefined, borderRadius: 6, padding: '2px 8px'}}>&quot;s3:GetObject&quot; datalake/*</div>
                <div style={{position: 'absolute', left: 0, top: '50%', height: 4, width: `${62 * strike}%`, backgroundColor: ER}} />
                {frame >= nope ? <Tick at={nope} size={44} color={ER} mark="✗" /> : null}
                <Mono size={26} color={ER} style={{opacity: prog(frame, nope, 8)}}>
                  not needed
                </Mono>
              </div>
              {[
                {t: '"lakeformation:GetDataAccess"', at: lfA},
                {t: '"glue:GetTable", "glue:GetDatabase"…', at: glueA},
              ].map((r) => (
                <div key={r.t} style={{display: 'flex', alignItems: 'center', gap: 14, height: 88, opacity: prog(frame, r.at - 4, 8)}}>
                  <Tick at={r.at} size={46} />
                  <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 31, color: TX}}>{r.t}</div>
                </div>
              ))}
              <Mono size={28} color={SUB} style={{opacity: prog(frame, glueA + 14, 8), letterSpacing: 1, marginTop: 6}}>
                + Athena query permissions
              </Mono>
            </div>
          </Console>
        </Pop>
      </div>
    </Segment>
  );
};

// ---------- 4. Credential vending (sequence) ----------
const LX = [107, 330, 555, 775];
const ACTORS = [
  {t: 'Analyst', c: BL},
  {t: 'Athena', c: SQ},
  {t: 'Lake Formation', c: ORT},
  {t: 'S3', c: SQ},
];
const Msg: React.FC<{from: number; to: number; y: number; at: number; color?: string; label: React.ReactNode; dashed?: boolean}> = ({from, to, y, at: a, color = TX, label, dashed}) => {
  const frame = useCurrentFrame();
  const p = prog(frame, a, 12);
  if (p <= 0) return null;
  const x1 = LX[from];
  const x2 = LX[to];
  const xe = x1 + (x2 - x1) * p;
  const dir = Math.sign(x2 - x1);
  const mid = (x1 + x2) / 2;
  return (
    <>
      <svg width={880} height={1000} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
        <line x1={x1} y1={y} x2={xe} y2={y} stroke={color} strokeWidth={6} strokeDasharray={dashed ? '14 9' : undefined} />
        {p > 0.9 ? <polygon points={`${xe},${y} ${xe - 20 * dir},${y - 12} ${xe - 20 * dir},${y + 12}`} fill={color} /> : null}
      </svg>
      <div style={{position: 'absolute', left: mid, top: y - 58, transform: `translateX(-50%) scale(${0.8 + 0.2 * prog(frame, a + 4, 8)})`, opacity: prog(frame, a + 4, 8), whiteSpace: 'nowrap', ...card(color), padding: '2px 14px'}}>{label}</div>
    </>
  );
};
/** Small rotating ring = "working". */
const Spinner: React.FC<{color?: string; size?: number}> = ({color = BL, size = 30}) => {
  const frame = useCurrentFrame();
  return <div style={{width: size, height: size, borderRadius: size / 2, border: `5px solid ${BD}`, borderTopColor: color, borderRightColor: color, boxSizing: 'border-box', transform: `rotate(${frame * 14}deg)`, flexShrink: 0}} />;
};
const Vending: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(4);
  const analyst = atW('Analyst', 4);
  const query = atW('query', 4);
  const athena2 = atW('Athena', 4, 1);
  const lfW = atW('Lake', 4);
  const ask = atW('पूछता', 4);
  const kya = atW('क्या', 4);
  const lf2 = atW('Lake', 4, 1);
  const grants = atW('grants', 4);
  const yes = atW('हाँ', 4);
  const mins = atW('मिनटों', 4);
  const temp = atW('temporary', 4);
  const gives = atW('देता', 4);
  const only = atW('सिर्फ़', 4);
  const loc = atW('location', 4);
  const cv = atW('credential', 4);
  const ct = atW('CloudTrail', 4);
  const read = loc + 16;
  const back = read + 16;
  const res = cv - 4;
  const secs = Math.max(0, 900 - Math.floor(((frame - mins) / 30) * 60));
  const lbl = (t: string, c = TX) => (
    <Big size={30} color={c}>
      {t}
    </Big>
  );
  const askText = 'Can this role read orders?';
  const askT = typed(askText, frame, kya, 13);
  const scopeText = 'scope: s3://datalake/orders/ only';
  const scopeT = typed(scopeText, frame, only, 22);
  const pulse = [analyst, athena2, lfW, read];
  const pulse2 = [-1, -1, lf2, -1];
  const kp = prog(frame, gives, 22);
  const working = frame >= query + 12 && frame < res;
  const Y = {q: 175, ask: 272, tmp: 482, read: 690, data: 756, res: 822};
  return (
    <Segment n={4}>
      <div style={{position: 'absolute', left: 80, top: 285, width: 880}}>
        <Pop at={a}>
          <Big size={62} color={TX}>
            Credential <span style={{color: ORT, display: 'inline-block', backgroundColor: frame >= cv ? T_OR : undefined, borderRadius: 10, padding: '0 8px', transform: `scale(${1 + 0.15 * bump(frame, cv, 18)})`}}>vending</span>
          </Big>
        </Pop>
        <div style={{position: 'relative', height: 1040, marginTop: 6}}>
          {ACTORS.map((ac, i) => {
            const t0 = a + 6 + i * 5;
            const pb = Math.max(bump(frame, pulse[i], 24), pulse2[i] > 0 ? bump(frame, pulse2[i], 24) : 0);
            return (
              <React.Fragment key={ac.t}>
                <div style={{position: 'absolute', left: LX[i] - 2, top: 90, width: 4, height: 740 * prog(frame, t0 + 6, 20), background: `repeating-linear-gradient(${GREY} 0 12px, transparent 12px 22px)`}} />
                <div style={{position: 'absolute', left: LX[i] - 106, top: 0, width: 212}}>
                  <Pop at={t0}>
                    <div style={{height: 92, ...card(ac.c), borderWidth: 3 + 3 * pb, backgroundColor: pb > 0.2 ? (i === 2 ? '#FFE2B8' : T_BL) : i === 2 ? T_OR : W, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, textAlign: 'center', lineHeight: 1.05, transform: `scale(${1 + 0.16 * pb})`, boxShadow: `${SHADOW}, 0 0 ${30 * pb}px ${ac.c}`}}>
                      <Big size={31} color={TX}>
                        {ac.t}
                      </Big>
                      {i === 1 && working ? <Spinner /> : null}
                      {i === 1 && kp >= 1 ? <div style={{fontSize: 30, transform: `scale(${springAt(frame, gives + 22)})`}}>🔑</div> : null}
                    </div>
                  </Pop>
                </div>
              </React.Fragment>
            );
          })}
          <Msg from={0} to={1} y={Y.q} at={query} label={lbl('run query on orders')} />
          <Msg
            from={1}
            to={2}
            y={Y.ask}
            at={ask}
            color={ORT}
            label={
              <Big size={30} color={ORD}>
                {askT.length ? askT : '…'}
                {askT.length < askText.length && frame >= kya ? <Caret color={ORD} /> : null}
              </Big>
            }
          />
          {/* grant check */}
          <div style={{position: 'absolute', left: LX[2] - 195, top: 300, width: 410}}>
            <Pop at={grants}>
              <div style={{...card(frame >= yes ? OK : ORT), borderWidth: 3, padding: '8px 16px', backgroundColor: frame >= yes ? T_OK : W}}>
                <Mono size={28} color={SUB} style={{letterSpacing: 0}}>
                  grants
                </Mono>
                <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
                  <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 29, color: TX, whiteSpace: 'nowrap'}}>analyst · orders</div>
                  {frame >= yes ? <Tick at={yes} size={40} /> : null}
                </div>
              </div>
            </Pop>
          </div>
          <Msg
            from={2}
            to={1}
            y={Y.tmp}
            at={temp}
            color={OK}
            label={
              <span style={{display: 'flex', alignItems: 'center', gap: 8}}>
                <span style={{fontSize: 28}}>🔑</span>
                {lbl('temporary credentials', OK)}
              </span>
            }
          />
          {/* key travelling to Athena */}
          {frame >= gives && kp < 1 ? (
            <div style={{position: 'absolute', left: interpolate(kp, [0, 1], [LX[2], LX[1]]) - 32, top: Y.tmp - 32, width: 64, height: 64, borderRadius: 32, backgroundColor: OR, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: SHADOW}}>
              <div style={{fontSize: 34}}>🔑</div>
            </div>
          ) : null}
          {/* timer */}
          <div style={{position: 'absolute', left: LX[2] - 30, top: Y.tmp + 16, opacity: prog(frame, mins, 8)}}>
            <div style={{...card(ORT), padding: '2px 14px', fontFamily: MONO, fontWeight: 600, fontSize: 28, color: ORD}}>⏱ ~minutes {String(Math.floor(secs / 60)).padStart(2, '0')}:{String(secs % 60).padStart(2, '0')}</div>
          </div>
          {/* scope */}
          <div style={{position: 'absolute', left: LX[1] - 50, top: Y.tmp + 68, opacity: prog(frame, only - 2, 6)}}>
            <div style={{backgroundColor: T_OK, border: `3px dashed ${OK}`, borderRadius: 8, padding: '4px 14px', fontFamily: MONO, fontWeight: 600, fontSize: 27, color: OK, minWidth: 200, whiteSpace: 'nowrap', transform: `scale(${1 + 0.1 * bump(frame, loc, 16)})`, transformOrigin: 'left center'}}>
              {scopeT}
              {scopeT.length < scopeText.length ? <Caret color={OK} /> : null}
            </div>
          </div>
          <Msg from={1} to={3} y={Y.read} at={read} label={lbl('read orders/')} />
          <Msg from={3} to={1} y={Y.data} at={back} dashed label={lbl('data')} />
          <Msg from={1} to={0} y={Y.res} at={res} dashed color={BL} label={lbl('results ✓', BL)} />
          {/* CloudTrail */}
          <div style={{position: 'absolute', left: 0, top: 856, width: 880}}>
            <Pop at={ct - 6}>
              <Console title="CloudTrail · event history">
                <div style={{padding: '4px 18px 8px'}}>
                  {['GetDataAccess · analyst-role · orders', 'StartQueryExecution · analyst-role', 'GetTable · sales_db.orders'].map((l, i) => (
                    <div key={l} style={{height: 40, display: 'flex', alignItems: 'center', gap: 12, opacity: prog(frame, ct + i * 8, 6), transform: `translateX(${(1 - prog(frame, ct + i * 8, 10)) * -30}px)`}}>
                      <div style={{width: 14, height: 14, borderRadius: 7, backgroundColor: OK}} />
                      <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 28, color: TX}}>{l}</div>
                    </div>
                  ))}
                </div>
              </Console>
            </Pop>
          </div>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 5. The gotcha: IAMAllowedPrincipals ----------
const Gotcha: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(5);
  const old = atW('पुराने', 5);
  const def = atW('default', 5);
  const nt = atW('नई', 5);
  const group = atW('group', 5);
  const allowed = atW('Allowed', 5);
  const perm = atW('permission', 5);
  const all = atW('सब', 5);
  const see = atW('दिखेगा', 5);
  const grants = atW('grants', 5);
  const deco = atW('सजावट', 5);
  const setups = atW('setups', 5);
  const lfW = atW('Lake', 5);
  const access = atW('access', 5);
  const oldText = "so old setups don't break";
  const oldT = typed(oldText, frame, setups, 16);
  const rowIn = prog(frame, group, 14);
  const grey = prog(frame, grants, 12);
  return (
    <Segment n={5}>
      <div style={{position: 'absolute', left: 80, top: 285, width: 880}}>
        <Pop at={a}>
          <Big size={62} color={TX}>
            So how did the analyst read <span style={{color: ER}}>salary</span>?
          </Big>
        </Pop>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center', marginTop: 16, minHeight: 130}}>
          <Pop at={old}>
            <div style={{...card(SQ), padding: '6px 16px', minWidth: 120}}>
              <Mono size={30} color={TX}>
                {oldT.length ? oldT : '…'}
                {oldT.length < oldText.length && frame >= setups ? <Caret /> : null}
              </Mono>
            </div>
          </Pop>
          <Pop at={nt}>
            <div style={{...card(ER), borderWidth: 3, padding: '6px 16px', backgroundColor: T_ER}}>
              <Mono size={30} color={ER}>
                + new table: hr_db.salaries
              </Mono>
            </div>
          </Pop>
        </div>
        <Pop at={a + 6} style={{marginTop: 24}}>
          <Console title="Lake Formation › Data permissions" border={frame >= allowed ? ER : BD} glow={bump(frame, allowed, 30)} style={{position: 'relative'}}>
            <Sweep at={lfW} dur={30} />
            <div style={{display: 'flex', height: 56, alignItems: 'center', backgroundColor: '#FAFAFA', fontFamily: MONO, fontWeight: 600, fontSize: 28, color: SUB}}>
              <div style={{width: '42%', paddingLeft: 16}}>principal</div>
              <div style={{width: '18%', paddingLeft: 8}}>perm.</div>
              <div style={{width: '40%', paddingLeft: 8}}>resource</div>
            </div>
            <div style={{position: 'relative'}}>
              <PermRow p="analyst-role" perm="SELECT" res="sales_db.orders" color={OK} grey={grey} size={30} />
              {grey > 0.5 ? (
                <div style={{position: 'absolute', right: 20, top: 12, transform: `rotate(-6deg) scale(${springAt(frame, deco)})`, border: `3px solid ${SUB}`, borderRadius: 8, padding: '2px 12px', backgroundColor: W, fontFamily: MONO, fontWeight: 600, fontSize: 28, color: SUB}}>decoration</div>
              ) : null}
            </div>
            <div style={{height: 67 * rowIn, overflow: 'hidden', opacity: rowIn, position: 'relative'}}>
              <PermRow p="IAMAllowedPrincipals" perm="ALL" res="hr_db.salaries" color={ER} size={29} tint={frame >= allowed && Math.floor((frame - allowed) / 8) % 2 === 0 && frame < allowed + 48 ? '#F9D3CE' : T_ER} />
              <Sweep at={access} dur={44} color="rgba(209,50,18,0.45)" />
              {frame >= access ? (
                <div style={{position: 'absolute', left: '43%', top: 6, height: 54, width: 110, borderRadius: 8, backgroundColor: ER, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${springAt(frame, access, 9) * (1 + 0.25 * bump(frame, access + 10, 20))})`}}>
                  <Big size={34} color={W}>
                    ALL
                  </Big>
                </div>
              ) : null}
            </div>
          </Console>
        </Pop>
        <div style={{height: 56, marginTop: 10, opacity: prog(frame, def, 8)}}>
          <Mono size={30} color={ER} style={{letterSpacing: 1}}>
            ▲ added by default on every new table
          </Mono>
        </div>
        {/* meaning */}
        <div style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 34, height: 120}}>
          {[
            {t: 'IAM allows it', c: BL, at: perm},
            {t: 'IAMAllowedPrincipals', c: ER, at: perm + 8},
            {t: 'sees ALL', c: ER, at: all},
          ].map((s, i) => (
            <React.Fragment key={s.t}>
              {i > 0 ? (
                <Big size={40} color={SUB} style={{opacity: prog(frame, s.at, 6)}}>
                  →
                </Big>
              ) : null}
              <Pop at={s.at}>
                <div style={{...card(s.c), borderWidth: 3, padding: '14px 12px', backgroundColor: s.c === ER ? T_ER : T_BL}}>
                  <Big size={32} color={s.c}>
                    {s.t}
                  </Big>
                </div>
              </Pop>
            </React.Fragment>
          ))}
        </div>
        {/* replay */}
        <Pop at={see - 6} style={{marginTop: 40}}>
          <Console title="Athena · replay" border={ER} right={<div style={{fontFamily: MONO, fontWeight: 600, fontSize: 26, color: W, backgroundColor: BL, borderRadius: 6, padding: '2px 12px'}}>analyst-role</div>}>
            <div style={{padding: '18px 22px'}}>
              <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 36, color: TX}}>SELECT * FROM hr_db.salaries;</div>
              <div style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 14, opacity: prog(frame, see + 10, 8)}}>
                <Tick at={see + 10} size={46} color={ER} mark="!" />
                <Mono size={30} color={ER} style={{letterSpacing: 0}}>
                  3 rows · allowed via IAMAllowedPrincipals
                </Mono>
              </div>
            </div>
          </Console>
        </Pop>
      </div>
    </Segment>
  );
};

// ---------- 6. Fix + takeaway ----------
const CHECKS = [
  {t: 'Register location', w: 'register'},
  {t: 'Grant', w: 'grants'},
  {t: 'Remove default group', w: 'default'},
  {t: 'Audit in CloudTrail', w: 'CloudTrail'},
];
const CheckBox: React.FC<{on: boolean; size?: number}> = ({on, size = 40}) => (
  <div style={{width: size, height: size, borderRadius: 6, border: `3px solid ${on ? BL : GREY}`, backgroundColor: on ? BL : W, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
    {on ? (
      <Big size={size * 0.7} color={W}>
        ✓
      </Big>
    ) : null}
  </div>
);
const Fix: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(6);
  const settings = atW('Settings', 6);
  const dbs = atW('databases', 6);
  const tbls = atW('tables', 6);
  const un = atW('हटाओ', 6);
  const oldT = atW('पुरानी', 6);
  const allowed = atW('Allowed', 6);
  const revoke = atW('revoke', 6);
  const hybrid = atW('hybrid', 6);
  const recap = atW('याद', 6);
  const use = atW('use', 6);
  const control = atW('control', 6);
  const both = atW('दोनों', 6);
  const hl = interpolate(frame, [use - 16, control + 12], [0, 1], clamp);
  const replay = revoke + 22;
  const phaseB = prog(frame, recap - 6, 12);
  return (
    <Segment n={6}>
      <div style={{position: 'absolute', left: 80, top: 285, width: 880}}>
        <Pop at={a}>
          <Big size={68} color={TX}>
            The <span style={{color: OK}}>fix</span>
          </Big>
        </Pop>
        <div style={{position: 'relative', height: 1060}}>
          {/* phase A */}
          <div style={{position: 'absolute', left: 0, top: 10, width: 880, opacity: 1 - phaseB, transform: `translateY(${-40 * phaseB}px)`}}>
            <Pop at={settings - 4}>
              <Console title="Lake Formation › Data Catalog settings">
                <div style={{padding: '12px 20px 16px'}}>
                  {[
                    {t: 'Use only IAM access control for new databases', at: dbs, off: un},
                    {t: 'Use only IAM access control for new tables', at: tbls, off: un + 8},
                  ].map((c) => (
                    <div key={c.t} style={{display: 'flex', alignItems: 'center', gap: 16, height: 108, opacity: prog(frame, c.at - 6, 8), backgroundColor: frame >= c.off && frame < c.off + 12 ? T_BL : undefined}}>
                      <div style={{transform: `scale(${1 + 0.45 * bump(frame, both, 20) + 0.3 * bump(frame, c.off, 12)})`, borderRadius: 8, boxShadow: frame >= both && frame < c.off ? `0 0 0 5px ${OR}` : undefined}}>
                        <CheckBox on={frame < c.off} size={48} />
                      </div>
                      <Big size={31} color={frame >= c.off ? SUB : TX}>
                        <span style={{backgroundImage: 'linear-gradient(#FFC266, #FFC266)', backgroundRepeat: 'no-repeat', backgroundSize: `${hl * 100}% 100%`, borderRadius: 4}}>{c.t.slice(0, 27)}</span>
                        {c.t.slice(27)}
                      </Big>
                    </div>
                  ))}
                </div>
              </Console>
            </Pop>
            <Pop at={oldT} style={{marginTop: 34}}>
              <Console title="Existing tables · Data permissions" border={frame >= revoke ? OK : ER}>
                <PermRow p="IAMAllowedPrincipals" perm="ALL" res="hr_db.salaries" color={ER} size={29} tint={frame >= allowed && frame < revoke ? T_ER : W} strike={prog(frame, revoke, 14)} />
                <div style={{height: 0, position: 'relative'}}>
                  {frame >= revoke ? (
                    <div style={{position: 'absolute', right: 20, top: -60, transform: `rotate(-6deg) scale(${springAt(frame, revoke)})`, backgroundColor: ER, borderRadius: 8, padding: '4px 16px', fontFamily: MONO, fontWeight: 600, fontSize: 32, color: W}}>REVOKE</div>
                  ) : null}
                </div>
              </Console>
            </Pop>
            <Pop at={replay} style={{marginTop: 34}}>
              <Console title="Athena · replay" border={OK}>
                <div style={{padding: '16px 22px', display: 'flex', alignItems: 'center', gap: 18}}>
                  <div style={{flex: 1}}>
                    <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 34, color: TX}}>SELECT * FROM hr_db.salaries;</div>
                    <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 32, color: ER, marginTop: 10, opacity: prog(frame, replay + 12, 8)}}>AccessDeniedException</div>
                    <div style={{fontFamily: MONO, fontWeight: 500, fontSize: 27, color: SUB, marginTop: 4, opacity: prog(frame, replay + 16, 8)}}>Insufficient Lake Formation permission(s)</div>
                  </div>
                  <div style={{fontSize: 96, transform: `scale(${springAt(frame, replay + 18)})`}}>🛡️</div>
                </div>
              </Console>
            </Pop>
            <div style={{marginTop: 30}}>
              <Pill at={hybrid} color={BL} size={44}>
                Hybrid access mode = migrate gradually
              </Pill>
            </div>
          </div>
          {/* phase B: checklist */}
          {frame >= recap - 6 ? (
            <div style={{position: 'absolute', left: 0, top: 10, width: 880, opacity: phaseB}}>
              <Mono size={36} color={TX}>
                REMEMBER
              </Mono>
              <div style={{height: 6, width: 260 * prog(frame, recap, 16), backgroundColor: OR, borderRadius: 3, marginTop: 8, marginBottom: 26}} />
              {CHECKS.map((c, i) => {
                const t = atW(c.w, 6);
                const on = frame >= t;
                return (
                  <div key={c.t} style={{...card(on ? OK : BD), borderWidth: 3, height: 150, marginBottom: 24, display: 'flex', alignItems: 'center', gap: 20, padding: '0 24px', opacity: prog(frame, recap + i * 4, 8), transform: `translateX(${(1 - prog(frame, recap + i * 4, 12)) * -40}px) scale(${1 + 0.04 * bump(frame, t, 14)})`}}>
                    <div style={{width: 66, height: 66, borderRadius: 33, backgroundColor: on ? OK : W, border: `3px solid ${on ? OK : GREY}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
                      <Big size={38} color={on ? W : SUB}>
                        {on ? '✓' : String(i + 1)}
                      </Big>
                    </div>
                    <Big size={56} color={TX}>
                      {c.t}
                    </Big>
                  </div>
                );
              })}
              <div style={{...card(OK), borderWidth: 3, padding: '18px 22px', display: 'flex', alignItems: 'center', gap: 16, marginTop: 12, opacity: prog(frame, recap + 20, 10)}}>
                <div style={{fontSize: 56}}>🛡️</div>
                <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 29, color: TX, whiteSpace: 'nowrap'}}>
                  hr_db.salaries → <span style={{color: ER}}>AccessDenied</span> for analyst
                </div>
              </div>
            </div>
          ) : null}
        </div>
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
  const sab = atW('सबको', 7);
  const breathe = frame >= follow + 12 ? 1 + 0.04 * Math.sin((frame - follow) / 5) : 1;
  return (
    <Segment n={7}>
      <div style={{position: 'absolute', left: 80, top: 320, width: 880, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center'}}>
        <Pop at={a + 2}>
          <div style={{...card(frame >= sab ? ER : OR), borderWidth: 4 + 4 * bump(frame, sab, 24), borderRadius: 12, padding: '36px 36px', marginBottom: 56, transform: `scale(${1 + 0.06 * bump(frame, sab, 24)})`, boxShadow: `${SHADOW}, 0 0 ${40 * bump(frame, sab, 24)}px ${ER}`}}>
            <Big size={60} color={TX}>
              <Stagger text="Granted access in Lake Formation, but everyone could still see everything?" at={a + 4} gap={13} color={(w) => (w === 'Lake' || w === 'Formation,' ? ORT : (w === 'everyone' || w === 'everything?') && frame >= sab ? ER : undefined)} />
            </Big>
            <div style={{marginTop: 24, opacity: prog(frame, comment - 4, 10), transform: `translateY(${(1 - prog(frame, comment - 4, 12)) * 20}px)`}}>
              <Big size={50} color={ORD}>
                Tell me in the comments 👇
              </Big>
            </div>
          </div>
        </Pop>
        <Pop at={a + 10}>
          <LogoMark size={190} bg grow={prog(frame, a + 12, 45)} />
        </Pop>
        <Pop at={aws} style={{marginTop: 36}}>
          <Big size={76} color={TX}>
            {CHANNEL}
          </Big>
          <Big size={54} color={SUB} style={{marginTop: 16}}>
            AWS Data · Lake Formation
          </Big>
        </Pop>
        <Pop at={follow} style={{marginTop: 60}}>
          <div style={{backgroundColor: OR, borderRadius: 12, padding: '22px 60px', transform: `scale(${breathe})`, boxShadow: `0 4px ${14 + 300 * (breathe - 1)}px rgba(236,114,17,0.45)`}}>
            <Big size={70} color={TX}>
              Follow for more →
            </Big>
          </div>
        </Pop>
      </div>
    </Segment>
  );
};

export const ReelCqLfHi: React.FC = () => (
  <R.Shell series="AWS DATA · LAKE FORMATION" glow={[]} noHook>
    <Page />
    <AbsoluteFill style={{transform: 'translateY(120px)'}}>
      <Hook />
      <Layers />
      <Grants />
      <Vending />
      <Gotcha />
      <Fix />
      <Cta />
    </AbsoluteFill>
    <Intro />
  </R.Shell>
);
