import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {HEAD, MONO} from '../common';
import {CHANNEL, LogoMark} from '../brand';
import data from '../reel-cq-eks4-hi.json';
import {Big, Mono, Pop, clamp, createReel, prog, springAt} from './kit';

/** Curiosity reel · AWS EKS part 4 (Hinglish audio, English visuals). Harbour theme shared by all 6 parts. */
const R = createReel(data);
const {segFrom, Segment} = R;
export const REELCQ_EKS4_FRAMES = R.FRAMES;

/* =====================================================================
 * THEME "Harbour" for the 6-part EKS series. Copy this whole block
 * (down to "END THEME") into parts 2–6; change only the json import above.
 * Metaphor: control plane = port tower, worker nodes = ships, pods = containers.
 * ===================================================================== */
const BG = '#F2F7F8'; // sea mist
const NV = '#14324A'; // deep navy: text, hulls, pill
const TE = '#138A8A'; // sea teal: healthy, Kubernetes parts
const OR = '#EE7A2F'; // container orange
const RD = '#D64545'; // signal red
const SD = '#E9DCC4'; // sand
const MUT = '#5E7686';
const LINE = '#D3E2E6';
const W = '#FFFFFF';
const T_TE = '#DCF0EF';
const T_SD = '#F6EFE2';
const GREY = '#AFC0C8';
const TRACK = '#E3EDF0';
/** Container colours (pods). */
const BOX = [OR, TE, '#3D7CC9', '#E2B23A', '#8E5BB5'];
const SHADOW = '0 2px 4px rgba(20,50,74,0.06), 0 10px 24px rgba(20,50,74,0.10)';
const card = (border = LINE, extra?: React.CSSProperties): React.CSSProperties => ({backgroundColor: W, border: `2px solid ${border}`, borderRadius: 20, boxShadow: SHADOW, boxSizing: 'border-box', ...extra});

/** Start frame of the nth (0-based) word in segment `seg` that equals `word` (punctuation ignored). */
const atW = (word: string, seg: number, nth = 0) => {
  const ws = data.words.filter((w) => w.seg === seg && w.t.replace(/[।,:?.!]/g, '') === word);
  if (!ws[nth]) throw new Error(`word "${word}" #${nth} not found in segment ${seg}`);
  return Math.round(ws[nth].s * 30);
};
const typed = (text: string, frame: number, a: number, cps = 30) => text.slice(0, Math.max(0, Math.floor(((frame - a) / 30) * cps)));
const bounce = (frame: number, a: number, len = 12) => (frame >= a ? 1 - prog(frame, a, len) : 0);

const Tick: React.FC<{at: number; size?: number; color?: string; mark?: string}> = ({at: a, size = 44, color = TE, mark = '✓'}) => {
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

const Chip: React.FC<{color?: string; ink?: string; size?: number; mono?: boolean; style?: React.CSSProperties; children: React.ReactNode}> = ({color = NV, ink = W, size = 28, mono, style, children}) => (
  <div style={{display: 'inline-block', backgroundColor: color, color: ink, borderRadius: 999, padding: '6px 20px', fontFamily: mono ? MONO : HEAD, fontWeight: mono ? 600 : 700, fontSize: size, whiteSpace: 'nowrap', ...style}}>{children}</div>
);

/** Shown dimmed with a moving shimmer (a placeholder) from `show`, comes fully alive at `at`, so the frame is filled early. */
const Ghost: React.FC<{show: number; at: number; style?: React.CSSProperties; children: React.ReactNode}> = ({show, at, style, children}) => {
  const frame = useCurrentFrame();
  const st = Math.min(show, at);
  if (frame < st) return null;
  const s = springAt(frame, st, 12);
  const on = prog(frame, at, 10);
  const band = ((frame - st) % 54) / 54;
  return (
    <div style={{position: 'relative', ...style, opacity: Math.min(1, s * 1.5) * (0.3 + 0.7 * on), transform: `translateY(${(1 - s) * 30}px) scale(${1 + 0.04 * bounce(frame, at)})`, filter: on < 1 ? `grayscale(${1 - on})` : undefined}}>
      {children}
      {on < 1 ? (
        <div style={{position: 'absolute', inset: 0, overflow: 'hidden', borderRadius: 20, pointerEvents: 'none', zIndex: 10, opacity: 1 - on}}>
          <div style={{position: 'absolute', top: 0, bottom: 0, left: `${-40 + 140 * band}%`, width: '40%', background: 'linear-gradient(90deg, rgba(19,138,138,0), rgba(19,138,138,0.22) 50%, rgba(19,138,138,0))'}} />
        </div>
      ) : null}
    </div>
  );
};

/** One container (pod): a coloured block with corrugation stripes. */
const Crate: React.FC<{c: string; w?: number; h?: number; style?: React.CSSProperties}> = ({c, w = 40, h = 30, style}) => (
  <div style={{width: w, height: h, borderRadius: 5, backgroundColor: c, backgroundImage: 'repeating-linear-gradient(90deg, rgba(0,0,0,0.14) 0 2px, transparent 2px 8px)', border: '2px solid rgba(20,50,74,0.35)', boxSizing: 'border-box', flexShrink: 0, ...style}} />
);

/** A worker node as a ship: crates on deck, a navy hull with its name. Bobs gently. */
const Ship: React.FC<{label: string; w?: number; crates?: {c: string; style?: React.CSSProperties}[]; dim?: boolean; phase?: number; badge?: React.ReactNode; bw?: number; bh?: number; deckH?: number; style?: React.CSSProperties}> = ({label, w = 260, crates = [], dim, phase = 0, badge, bw = 40, bh = 30, deckH = 80, style}) => {
  const frame = useCurrentFrame();
  const y = dim ? 0 : 5 * Math.sin(frame / 15 + phase);
  const r = dim ? 0 : 1.2 * Math.sin(frame / 19 + phase);
  const hullH = Math.round(w * 0.27);
  return (
    <div style={{position: 'relative', width: w, height: deckH + hullH, transform: `translateY(${y}px) rotate(${r}deg)`, filter: dim ? 'grayscale(1) brightness(0.85)' : undefined, opacity: dim ? 0.55 : 1, ...style}}>
      <div style={{position: 'absolute', left: w * 0.12, right: w * 0.12, bottom: hullH, height: deckH, display: 'flex', flexWrap: 'wrap-reverse', alignContent: 'flex-start', justifyContent: 'center', gap: 4}}>
        {crates.map((k, i) => (
          <Crate key={i} c={k.c} w={bw} h={bh} style={k.style} />
        ))}
      </div>
      <svg style={{position: 'absolute', left: 0, bottom: 0}} width={w} height={hullH}>
        <path d={`M0 0 H${w} L${w - hullH * 0.8} ${hullH} H${hullH * 0.8} Z`} fill={dim ? GREY : NV} />
        <path d={`M${hullH * 0.4} ${hullH * 0.45} H${w - hullH * 0.4}`} stroke={W} strokeOpacity={0.25} strokeWidth={3} />
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: hullH * 0.14, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: Math.max(26, Math.round(hullH * 0.36)), color: W}}>{label}</div>
      {badge ? <div style={{position: 'absolute', right: -6, top: -10}}>{badge}</div> : null}
    </div>
  );
};

/** Background: sea mist with gently drifting water lines. */
const Page: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{backgroundColor: BG}}>
      <svg style={{position: 'absolute', left: 0, top: 0}} width={1080} height={1920}>
        {Array.from({length: 14}, (_, k) => {
          const y = 300 + k * 118;
          const off = ((frame * (0.5 + (k % 3) * 0.25) + k * 47) % 160) - 160;
          let d = `M${off} ${y}`;
          for (let x = off; x < 1240; x += 80) d += ` q 20 -10 40 0 t 40 0`;
          return <path key={k} d={d} fill="none" stroke={TE} strokeOpacity={0.12} strokeWidth={3} />;
        })}
      </svg>
      <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: 10, backgroundColor: NV}} />
      <div style={{position: 'absolute', left: 56, top: 172, width: 250, height: 64, borderRadius: 32, backgroundColor: NV}} />
      <div style={{position: 'absolute', left: 80, top: 190, fontFamily: MONO, fontSize: 30, fontWeight: 600, color: W, letterSpacing: 2}}>AWS · EKS</div>
    </AbsoluteFill>
  );
};

const Box: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => <div style={{position: 'absolute', left: 80, top: 285, width: 880, height: 1100, ...style}}>{children}</div>;
/* ============================== END THEME ============================== */

const crates = (n: number, seed = 0) => Array.from({length: n}, (_, i) => ({c: BOX[(i + seed) % BOX.length]}));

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

const Pointer: React.FC<{size?: number; color?: string}> = ({size = 54, color = NV}) => (
  <svg width={size} height={size} viewBox="0 0 54 54">
    <rect x={6} y={30} width={18} height={16} rx={3} fill={OR} />
    <path d="M18 26 Q24 8 44 10" fill="none" stroke={color} strokeWidth={4} />
    <path d="M36 4 L46 10 L38 18" fill="none" stroke={color} strokeWidth={4} />
  </svg>
);

const SpinIcon: React.FC<{size?: number; color?: string}> = ({size = 54, color = NV}) => {
  const frame = useCurrentFrame();
  return (
    <svg width={size} height={size} viewBox="0 0 54 54" style={{transform: `rotate(${frame * 4}deg)`}}>
      <path d="M27 8 A19 19 0 1 1 9 22" fill="none" stroke={color} strokeWidth={5} strokeLinecap="round" />
      <path d="M2 16 L9 24 L16 15" fill="none" stroke={color} strokeWidth={5} />
    </svg>
  );
};

const CoverBody: React.FC<{inReel?: boolean}> = ({inReel}) => (
  <AbsoluteFill style={{fontFamily: HEAD, ...(inReel ? {} : {backgroundColor: BG})}}>
    {inReel ? null : (
      <>
        <div style={{position: 'absolute', left: 0, top: 0, right: 0, height: 10, backgroundColor: NV}} />
        <div style={{position: 'absolute', left: 56, top: 172, width: 250, height: 64, borderRadius: 32, backgroundColor: NV}} />
        <div style={{position: 'absolute', left: 80, top: 190, fontFamily: MONO, fontSize: 30, fontWeight: 600, color: W, letterSpacing: 2}}>AWS · EKS</div>
      </>
    )}
    <div style={{position: 'absolute', left: 80, top: 320, width: 920}}>
      <Chip color={TE} mono size={34} style={{letterSpacing: 2}}>
        {COVER.kicker}
      </Chip>
      <div style={{fontWeight: 700, fontSize: 96, lineHeight: 1.08, letterSpacing: -2, color: NV, marginTop: 30}}>
        <div>{COVER.l1}</div>
        <div style={{color: RD}}>{COVER.l2}</div>
      </div>
      <div style={{fontWeight: 600, fontSize: 48, color: TE, marginTop: 18}}>{COVER.sub}</div>
      <div style={{marginTop: 46}}>
        <div style={{...card(), position: 'relative', width: 880, height: 440, overflow: 'hidden', backgroundColor: '#EAF3F5'}}>
          <CoverVisual />
        </div>
      </div>
    </div>
    <div style={{position: 'absolute', left: 80, top: 1540, display: 'flex', alignItems: 'center', gap: 20}}>
      <LogoMark size={76} bg />
      <div style={{fontWeight: 700, fontSize: 40, color: NV}}>{CHANNEL}</div>
    </div>
  </AbsoluteFill>
);

/** 1080×1920 cover still in the Harbour theme. */
export const ReelCqEks4Cover: React.FC = () => <CoverBody />;


/** Series map: where this part sits in the 6-part journey. */
const SeriesMap: React.FC<{cur: number; at: number}> = ({cur, at: a}) => {
  const frame = useCurrentFrame();
  const names = ['why', 'apply', 'network', 'scale', 'security', 'journey'];
  return (
    <div style={{display: 'flex', gap: 8}}>
      {names.map((t, k) => {
        const me = k + 1 === cur;
        const done = k + 1 < cur;
        return (
          <div key={t} style={{flex: 1, height: 64, borderRadius: 14, backgroundColor: me ? NV : done ? T_TE : W, border: `2px solid ${me ? NV : done ? TE : LINE}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, fontFamily: HEAD, fontWeight: 700, fontSize: 23, color: me ? W : done ? TE : MUT, opacity: prog(frame, a + k * 3, 8), transform: `scale(${me ? 1 + 0.06 * Math.sin(frame / 8) : 1})`, whiteSpace: 'nowrap'}}>
            {k + 1} · {t}
          </div>
        );
      })}
    </div>
  );
};

/** Outline of a pod that has no home yet. */
const Pending: React.FC<{w?: number; h?: number; label?: string; solid?: string; style?: React.CSSProperties}> = ({w = 110, h = 84, label, solid, style}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{width: w, height: h, borderRadius: 10, border: solid ? `3px solid rgba(20,50,74,0.35)` : `4px dashed ${OR}`, backgroundColor: solid ?? 'rgba(238,122,47,0.08)', backgroundImage: solid ? 'repeating-linear-gradient(90deg, rgba(0,0,0,0.14) 0 3px, transparent 3px 12px)' : undefined, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: solid ? W : OR, flexShrink: 0, opacity: solid ? 1 : 0.75 + 0.25 * Math.sin(frame / 7), ...style}}>
      {label}
    </div>
  );
};


const COVER = {kicker: 'KUBERNETES ON AWS', l1: 'Traffic ×10 at 8 PM.', l2: 'Who adds servers?', sub: 'EKS scaling · Part 4'};

/** Dark sky card with a clock and an optional chart/extra on the right. */
const Sky: React.FC<{time: string; h?: number; right?: React.ReactNode; children?: React.ReactNode}> = ({time, h = 130, right, children}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{...card(NV), height: h, backgroundColor: NV, position: 'relative', overflow: 'hidden', padding: '0 26px'}}>
      {Array.from({length: 12}, (_, k) => (
        <div key={k} style={{position: 'absolute', left: (k * 137) % 860, top: 14 + ((k * 53) % 100), width: 5, height: 5, borderRadius: 3, backgroundColor: W, opacity: 0.3 + 0.5 * Math.abs(Math.sin(frame / 14 + k))}} />
      ))}
      <div style={{display: 'flex', alignItems: 'center', gap: 22, height: 130, position: 'relative'}}>
        <div style={{width: 70, height: 70, borderRadius: 35, backgroundColor: '#F3E7C0', boxShadow: `inset -16px -6px 0 0 ${NV}`, flexShrink: 0}} />
        <Big size={60} color={W} font={MONO}>
          {time}
        </Big>
        {right ? <div style={{marginLeft: 'auto'}}>{right}</div> : null}
      </div>
      {children}
    </div>
  );
};

/** CPU gauge bar. */
const Cpu: React.FC<{v: number; w?: number}> = ({v, w = 200}) => (
  <div style={{width: w}}>
    <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: v > 0.75 ? RD : TE}}>
      <span>CPU</span>
      <span>{Math.round(v * 100)}%</span>
    </div>
    <div style={{height: 18, borderRadius: 9, backgroundColor: TRACK, overflow: 'hidden', marginTop: 4}}>
      <div style={{width: `${v * 100}%`, height: '100%', backgroundColor: v > 0.75 ? RD : TE}} />
    </div>
  </div>
);

/** Line chart drawn up to `p` (0..1). */
const Spark: React.FC<{pts: number[]; p: number; w: number; h: number; color?: string}> = ({pts, p, w, h, color = OR}) => {
  const n = pts.length - 1;
  const upto = p * n;
  const xy = pts.map((v, i) => [(i / n) * w, h - v * h] as [number, number]).filter((_, i) => i <= Math.ceil(upto));
  if (xy.length > 1) {
    const i = Math.floor(upto);
    const f = upto - i;
    if (i < n) xy[xy.length - 1] = [((i + f) / n) * w, h - (pts[i] + (pts[i + 1] - pts[i]) * f) * h];
  }
  return (
    <svg width={w} height={h} style={{overflow: 'visible'}}>
      <path d={xy.map((q, i) => `${i ? 'L' : 'M'}${q[0]},${q[1]}`).join(' ')} fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
      {xy.length ? <circle cx={xy[xy.length - 1][0]} cy={xy[xy.length - 1][1]} r={9} fill={color} /> : null}
    </svg>
  );
};

const CoverVisual: React.FC = () => (
  <>
    <div style={{position: 'absolute', left: 30, top: 30}}>
      <Spark pts={[0.05, 0.08, 0.1, 0.2, 0.5, 0.95]} p={1} w={360} h={150} color={RD} />
    </div>
    <div style={{position: 'absolute', left: 420, top: 30}}>
      <Chip color={RD} size={44}>
        ×10
      </Chip>
    </div>
    {[0, 1, 2].map((k) => (
      <div key={k} style={{position: 'absolute', left: 30 + k * 280, top: 250}}>
        <Ship label={`node-${k + 1}`} w={250} crates={crates(6, k)} bw={44} bh={34} deckH={76} phase={k} />
      </div>
    ))}
    <div style={{position: 'absolute', left: 600, top: 140}}>
      <Pending w={90} h={70} label="?" />
    </div>
  </>
);

// ---------- 1. Hook ----------
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const aath = atW('आठ', 1);
  const traffic = atW('traffic', 1);
  const das = atW('दस', 1);
  const teen = atW('तीन', 1);
  const cpu = atW('C', 1);
  const nabbe = atW('नब्बे', 1);
  const dheeme = atW('धीमे', 1);
  const chahiye = atW('चाहिए', 1);
  const saare = atW('सारे', 1);
  const bhare = atW('भरे', 1);
  const naye = atW('नए', 1);
  const v = interpolate(frame, [cpu, nabbe + 10], [0.3, 0.9], clamp);
  return (
    <Segment n={1}>
      <Box>
        <Pop at={10}>
          <Sky time={frame >= aath ? '8:00 PM' : '7:59 PM'} h={300} right={frame >= das ? <Chip color={RD} size={40}>traffic ×10</Chip> : null}>
            <div style={{position: 'absolute', left: 30, top: 140}}>
              <Spark pts={[0.05, 0.06, 0.08, 0.1, 0.25, 0.6, 0.95]} p={prog(frame, traffic - 10, 30)} w={800} h={130} color={RD} />
            </div>
          </Sky>
        </Pop>
        <div style={{position: 'absolute', left: 0, top: 330, width: 880}}>
          <Ghost show={das} at={teen}>
            <div style={{...card(frame >= nabbe ? RD : LINE), borderWidth: 3, height: 270, padding: '16px 24px'}}>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <Mono size={28} color={MUT}>
                  3 PODS
                </Mono>
                <span style={{opacity: prog(frame, dheeme, 8)}}>
                  <Chip color={RD} size={28}>
                    🐢 responses slow
                  </Chip>
                </span>
              </div>
              <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 24}}>
                {[0, 1, 2].map((k) => (
                  <div key={k} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14}}>
                    <Crate c={OR} w={110} h={84} style={{transform: frame >= nabbe ? `translateX(${2 * Math.sin(frame * 1.7 + k)}px)` : undefined}} />
                    <Cpu v={Math.min(0.99, v + 0.05 * Math.sin(frame / 4 + k * 2))} w={220} />
                  </div>
                ))}
              </div>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 630, width: 880}}>
          <Ghost show={chahiye} at={saare}>
            <div style={{...card(), height: 250, padding: '14px 22px', position: 'relative'}}>
              <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                <Big size={36} color={NV}>
                  Need more pods…
                </Big>
                <span style={{opacity: prog(frame, bhare, 8)}}>
                  <Chip color={RD} size={28}>
                    every ship is full
                  </Chip>
                </span>
              </div>
              <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 14}}>
                {[0, 1, 2].map((k) => (
                  <Ship key={k} label={`node-${k + 1}`} w={250} crates={crates(6, k)} bw={44} bh={32} deckH={72} phase={k} />
                ))}
              </div>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 910, width: 880}}>
          <Ghost show={bhare} at={naye}>
            <div style={{...card(OR), borderWidth: 3, height: 150, padding: '0 24px', display: 'flex', alignItems: 'center', gap: 20}}>
              <Pending w={100} h={76} label="new" />
              <Big size={46} color={NV}>
                Where do new pods go?
              </Big>
            </div>
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

/** HPA dial: needle shows current CPU, a tick marks the target. */
const Dial: React.FC<{v: number; target: number; on: boolean}> = ({v, target, on}) => {
  const ang = (x: number) => Math.PI * (1 - x);
  const R0 = 140;
  const cx = 160;
  const cy = 160;
  const pt = (x: number, r: number) => [cx + r * Math.cos(ang(x)), cy - r * Math.sin(ang(x))];
  const [tx, ty] = pt(target, R0 + 14);
  const [nx, ny] = pt(v, R0 - 20);
  return (
    <svg width={320} height={190}>
      <path d={`M${cx - R0} ${cy} A${R0} ${R0} 0 0 1 ${cx + R0} ${cy}`} fill="none" stroke={TRACK} strokeWidth={26} />
      <path d={`M${cx - R0} ${cy} A${R0} ${R0} 0 0 1 ${pt(Math.min(v, 1), R0)[0]} ${pt(Math.min(v, 1), R0)[1]}`} fill="none" stroke={v > 0.7 ? RD : TE} strokeWidth={26} />
      {on ? <circle cx={tx} cy={ty} r={12} fill={NV} /> : null}
      <line x1={cx} y1={cy} x2={nx} y2={ny} stroke={NV} strokeWidth={8} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={14} fill={NV} />
    </svg>
  );
};

// ---------- 2. HPA ----------
const Hpa: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(2);
  const hz = atW('Horizontal', 2);
  const saath = atW('साठ', 2);
  const har = atW('हर', 2);
  const upar = atW('ऊपर', 2);
  const repl = atW('replicas', 2);
  const six = atW('छह', 2);
  const ten = atW('दस', 2);
  const sirf = atW('सिर्फ़', 2);
  const mach = atW('machines', 2);
  const reps = frame >= ten ? 10 : frame >= six ? 6 : 3;
  const v = frame < upar ? 0.9 : interpolate(frame, [upar, ten + 30], [0.9, 0.62], clamp);
  return (
    <Segment n={2}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <Ghost show={a + 4} at={hz}>
            <div style={{...card(TE), borderWidth: 3, height: 420, padding: '18px 22px', display: 'flex', gap: 20, alignItems: 'center'}}>
              <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                <Dial v={v + 0.02 * Math.sin(frame / 6)} target={0.6} on={frame >= saath} />
                <Big size={52} color={v > 0.7 ? RD : TE} font={MONO}>
                  {Math.round(v * 100)}%
                </Big>
              </div>
              <div style={{flex: 1}}>
                <Big size={36} color={NV}>
                  Horizontal Pod Autoscaler
                </Big>
                <Chip color={NV} size={30} style={{marginTop: 10}}>
                  HPA
                </Chip>
                <div style={{display: 'flex', flexDirection: 'column', gap: 12, marginTop: 18}}>
                  <div style={{opacity: 0.3 + 0.7 * prog(frame, saath, 8)}}>
                    <Chip color={T_TE} ink={NV} size={28} style={{border: `2px solid ${TE}`}}>
                      ● target CPU 60%
                    </Chip>
                  </div>
                  <div style={{opacity: 0.3 + 0.7 * prog(frame, har, 8)}}>
                    <Chip color={T_SD} ink={NV} size={28}>
                      {Math.floor(frame / 15) % 2 && frame >= har ? '👁' : '◌'} checks every few seconds
                    </Chip>
                  </div>
                </div>
              </div>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 450, width: 880}}>
          <Ghost show={a + 30} at={repl}>
            <div style={{...card(), height: 340, padding: '16px 24px'}}>
              <div style={{display: 'flex', alignItems: 'baseline', gap: 16}}>
                <Big size={44} color={NV} font={MONO}>
                  replicas:
                </Big>
                <Big size={80} color={OR} font={MONO} style={{transform: `scale(${1 + 0.15 * (bounce(frame, six) + bounce(frame, ten))})`}}>
                  {reps}
                </Big>
                <div style={{marginLeft: 'auto', display: 'flex', gap: 8}}>
                  {['3', '6', '10'].map((t, k) => (
                    <Chip key={t} color={reps >= Number(t) ? OR : TRACK} ink={reps >= Number(t) ? W : MUT} size={26} mono>
                      {t}
                    </Chip>
                  ))}
                </div>
              </div>
              <div style={{display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 20}}>
                {Array.from({length: 10}, (_, k) => {
                  const on = k < reps;
                  const t0 = k < 3 ? 0 : k < 6 ? six + (k - 3) * 4 : ten + (k - 6) * 4;
                  return on ? <Crate key={k} c={BOX[k % 5]} w={150} h={88} style={{transform: `scale(${k < 3 ? 1 : springAt(frame, t0, 10)})`}} /> : <div key={k} style={{width: 150, height: 88, borderRadius: 6, border: `3px dashed ${GREY}`, boxSizing: 'border-box'}} />;
                })}
              </div>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 820, width: 880}}>
          <Ghost show={a + 60} at={sirf}>
            <div style={{...card(OR), borderWidth: 3, height: 220, padding: '0 26px', display: 'flex', alignItems: 'center', gap: 26}}>
              <div style={{position: 'relative'}}>
                <Ship label="node" w={200} crates={[]} deckH={20} phase={0} dim={frame >= mach} />
                {frame >= mach ? (
                  <div style={{position: 'absolute', left: 70, top: 0}}>
                    <Tick at={mach} color={RD} mark="✕" size={60} />
                  </div>
                ) : null}
              </div>
              <Big size={46} color={NV}>
                HPA adds <span style={{color: OR}}>pods</span> only. <span style={{opacity: prog(frame, mach, 8)}}>Not machines.</span>
              </Big>
            </div>
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 3. Pending ----------
const Stuck: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(3);
  const sch = atW('scheduler', 3);
  const khali = atW('ख़ाली', 3);
  const atak = atW('अटक', 3);
  const pending = atW('pending', 3);
  const pods = atW('Pods', 3);
  const jagah = atW('जगह', 3);
  const mach = atW('machines', 3);
  return (
    <Segment n={3}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <Ghost show={a + 4} at={sch}>
            <div style={{...card(NV), borderWidth: 3, height: 140, padding: '0 22px', display: 'flex', alignItems: 'center', gap: 18}}>
              <Pointer size={70} />
              <Big size={40} color={NV} font={MONO}>
                scheduler
              </Big>
              <div style={{fontFamily: HEAD, fontWeight: 600, fontSize: 30, color: MUT}}>placing 7 new pods…</div>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 170, width: 880, display: 'flex', justifyContent: 'space-between'}}>
          {[0, 1, 2].map((k) => (
            <div key={k} style={{position: 'relative'}}>
              <Pop at={a + 10 + k * 4}>
                <Ship label={`node-${k + 1}`} w={270} crates={crates(6, k)} bw={48} bh={36} deckH={80} phase={k} />
              </Pop>
              {frame >= khali + k * 5 ? (
                <div style={{position: 'absolute', left: 60, top: -50}}>
                  <Pop at={khali + k * 5}>
                    <Chip color={RD} size={26}>
                      no room ✕
                    </Chip>
                  </Pop>
                </div>
              ) : null}
            </div>
          ))}
        </div>
        <div style={{position: 'absolute', left: 0, top: 440, width: 880}}>
          <Ghost show={a + 20} at={atak}>
            <div style={{...card(OR), borderWidth: 3, height: 370, padding: '16px 22px', backgroundColor: 'rgba(253,231,216,0.5)'}}>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <Mono size={28} color={OR}>
                  WAITING ON THE DOCK
                </Mono>
                <span style={{opacity: prog(frame, pending, 8), transform: `scale(${1 + 0.1 * bounce(frame, pending)})`}}>
                  <Chip color={OR} size={30}>
                    Pending
                  </Chip>
                </span>
              </div>
              <div style={{display: 'flex', flexWrap: 'wrap', gap: 20, marginTop: 26, justifyContent: 'center'}}>
                {Array.from({length: 7}, (_, k) => (
                  <Pending key={k} w={180} h={110} label={frame >= pending ? 'Pending' : `pod-${k + 4}`} style={{transform: `translateY(${6 * Math.sin(frame / 12 + k)}px)`}} />
                ))}
              </div>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 840, width: 880}}>
          <Ghost show={a + 40} at={pods}>
            <div style={{...card(), height: 200, padding: '20px 26px'}}>
              <Big size={46} color={NV}>
                Pods are ready. <span style={{color: RD, opacity: 0.3 + 0.7 * prog(frame, jagah, 8)}}>No room.</span>
              </Big>
              <div style={{marginTop: 16, opacity: prog(frame, mach, 8), transform: `scale(${1 + 0.06 * bounce(frame, mach)})`, transformOrigin: 'left center'}}>
                <Chip color={TE} size={34}>
                  → we need more machines
                </Chip>
              </div>
            </div>
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 4. Karpenter ----------
const Karp: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(4);
  const node = atW('node', 4);
  const ca = atW('Cluster', 4);
  const ginti = atW('गिनती', 4);
  const types = atW('types', 4);
  const karp = atW('Karpenter', 4);
  const pend = atW('pending', 4);
  const naap = atW('नाप', 4);
  const launch = atW('launch', 4);
  const spot = atW('spot', 4);
  const fast = atW('जल्दी', 4);
  const rise = springAt(frame, launch, 14);
  const landed = (k: number) => frame >= launch + 16 + k * 3;
  return (
    <Segment n={4}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <Pop at={a + 4}>
            <div style={{...card(OR), borderWidth: 3, height: 120, padding: '0 18px', display: 'flex', alignItems: 'center', gap: 12}}>
              <Mono size={24} color={OR} style={{letterSpacing: 0, width: 140}}>
                {frame >= node ? 'NODE SCALING' : 'PENDING'}
              </Mono>
              {Array.from({length: 7}, (_, k) => (
                <Pending key={k} w={80} h={60} style={{opacity: frame >= launch && landed(k) ? 0.15 : 1}} />
              ))}
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 150, width: 425}}>
          <Ghost show={a + 20} at={ca}>
            <div style={{...card(), height: 650, padding: '16px 18px', backgroundColor: frame >= karp ? '#F3F6F7' : W}}>
              <Mono size={24} color={MUT} style={{letterSpacing: 0}}>
                OLD WAY
              </Mono>
              <Big size={36} color={NV}>
                Cluster Autoscaler
              </Big>
              <div style={{marginTop: 18, border: `3px dashed ${NV}`, borderRadius: 16, padding: 12}}>
                <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, color: NV}}>node group</div>
                <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 36, color: OR, marginTop: 6}}>count: {frame >= ginti + 10 ? 4 : 3}</div>
                <div style={{display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10}}>
                  {Array.from({length: frame >= ginti + 10 ? 4 : 3}, (_, k) => (
                    <Ship key={k} label="same" w={170} crates={[]} deckH={10} phase={k} style={k === 3 ? {transform: `scale(${springAt(frame, ginti + 10, 10)})`} : undefined} />
                  ))}
                </div>
              </div>
              <div style={{marginTop: 18, opacity: 0.3 + 0.7 * prog(frame, types, 8)}}>
                <Chip color={T_SD} ink={NV} size={26}>
                  fixed machine types
                </Chip>
              </div>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 455, top: 150, width: 425}}>
          <Ghost show={a + 40} at={karp}>
            <div style={{...card(TE), borderWidth: 3, height: 650, padding: '16px 18px', position: 'relative', overflow: 'hidden'}}>
              <Mono size={24} color={TE} style={{letterSpacing: 0}}>
                NEW WAY
              </Mono>
              <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
                <SpinIcon size={44} color={TE} />
                <Big size={40} color={NV}>
                  Karpenter
                </Big>
              </div>
              <div style={{display: 'flex', flexDirection: 'column', gap: 10, marginTop: 16}}>
                {[
                  {t: 'reads pending pods', at: pend},
                  {t: 'picks a size to fit', at: naap},
                  {t: 'launches EC2 directly', at: launch},
                ].map((x) => (
                  <div key={x.t} style={{display: 'flex', alignItems: 'center', gap: 10, opacity: 0.3 + 0.7 * prog(frame, x.at, 8)}}>
                    <Tick at={x.at} size={36} />
                    <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 28, color: NV}}>{x.t}</div>
                  </div>
                ))}
              </div>
              <div style={{position: 'absolute', left: 20, top: 330 + (1 - rise) * 300, opacity: frame >= launch ? 1 : 0}}>
                <Ship label="new · fits 7" w={380} crates={Array.from({length: 7}, (_, k) => ({c: landed(k) ? BOX[k % 5] : 'transparent', style: landed(k) ? undefined : {border: `3px dashed ${OR}`, backgroundImage: 'none'}}))} bw={50} bh={38} deckH={86} phase={0.4} />
              </div>
              <div style={{position: 'absolute', left: 20, bottom: 18, display: 'flex', gap: 10}}>
                <span style={{opacity: prog(frame, spot, 8)}}>
                  <Chip color={OR} size={26}>
                    spot · cheaper
                  </Chip>
                </span>
                <span style={{opacity: prog(frame, fast, 8)}}>
                  <Chip color={TE} size={26}>
                    ⚡ faster
                  </Chip>
                </span>
              </div>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 830, width: 880}}>
          <Ghost show={a + 60} at={karp}>
            <div style={{...card(), height: 200, padding: '0 26px', display: 'flex', alignItems: 'center', gap: 20}}>
              <Big size={42} color={NV}>
                Old: add one more <span style={{color: MUT}}>of the same</span>.<br />New: build the <span style={{color: TE}}>right ship</span> for the waiting pods.
              </Big>
            </div>
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 5. Node options ----------
const Options: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(5);
  const managed = atW('Managed', 5);
  const types = atW('machine', 5);
  const life = atW('lifecycle', 5);
  const farg = atW('Fargate', 5);
  const har = atW('हर', 5);
  const nodes = atW('nodes', 5);
  const auto = atW('Auto', 5);
  const launch = atW('launch', 5);
  const scaling = atW('scaling', 5);
  const upg = atW('upgrade', 5);
  return (
    <Segment n={5}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <Ghost show={a + 4} at={managed}>
            <div style={{...card(NV), borderWidth: 3, height: 330, padding: '16px 22px', position: 'relative'}}>
              <Mono size={26} color={MUT}>
                1 · YOU PICK, AWS CARES
              </Mono>
              <Big size={44} color={NV}>
                Managed node groups
              </Big>
              <div style={{display: 'flex', gap: 12, marginTop: 12}}>
                <span style={{opacity: 0.3 + 0.7 * prog(frame, types, 8)}}>
                  <Chip color={NV} size={26}>
                    you: machine types
                  </Chip>
                </span>
                <span style={{opacity: 0.3 + 0.7 * prog(frame, life, 8)}}>
                  <Chip color={OR} size={26}>
                    AWS: lifecycle
                  </Chip>
                </span>
              </div>
              <div style={{display: 'flex', gap: 20, marginTop: 14}}>
                {[0, 1, 2].map((k) => (
                  <Ship key={k} label="m-large" w={230} crates={crates(4, k)} bw={36} bh={26} deckH={40} phase={k} />
                ))}
              </div>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 355, width: 880}}>
          <Ghost show={a + 30} at={farg}>
            <div style={{...card(TE), borderWidth: 3, height: 330, padding: '16px 22px'}}>
              <Mono size={26} color={MUT}>
                2 · ONE POD, ONE SMALL BOAT
              </Mono>
              <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
                <Big size={44} color={NV}>
                  Fargate
                </Big>
                <span style={{opacity: 0.3 + 0.7 * prog(frame, nodes, 8)}}>
                  <Chip color={TE} size={26}>
                    no nodes to see
                  </Chip>
                </span>
              </div>
              <div style={{display: 'flex', gap: 14, marginTop: 20}}>
                {Array.from({length: 5}, (_, k) => (
                  <div key={k} style={{opacity: prog(frame, har + k * 5, 8)}}>
                    <Ship label="" w={150} crates={[{c: BOX[k]}]} bw={56} bh={42} deckH={50} phase={k * 0.8} />
                  </div>
                ))}
              </div>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 710, width: 880}}>
          <Ghost show={a + 60} at={auto}>
            <div style={{...card(OR), borderWidth: 3, height: 330, padding: '16px 22px'}}>
              <Mono size={26} color={MUT}>
                3 · AWS RUNS THE NODES TOO
              </Mono>
              <Big size={44} color={NV}>
                Auto Mode
              </Big>
              <div style={{display: 'flex', flexDirection: 'column', gap: 12, marginTop: 16}}>
                {[
                  {t: 'launch', at: launch},
                  {t: 'scaling', at: scaling},
                  {t: 'upgrades', at: upg},
                ].map((x) => (
                  <div key={x.t} style={{display: 'flex', alignItems: 'center', gap: 14, opacity: 0.3 + 0.7 * prog(frame, x.at, 8)}}>
                    <Tick at={x.at} color={OR} size={40} />
                    <Big size={34} color={NV}>
                      {x.t} → AWS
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

// ---------- 6. Night falls ----------
const Night2: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(6);
  const gira = atW('गिरा', 6);
  const das = atW('दस', 6);
  const teen = atW('तीन', 6);
  const khali = atW('ख़ाली', 6);
  const hata = atW('हटा', 6);
  const bill = atW('बिल', 6);
  const har = atW('हर', 6);
  const req = atW('requests', 6);
  const vahi = atW('वही', 6);
  const pods = frame >= teen ? 3 : 10;
  const gone = prog(frame, hata, 30);
  return (
    <Segment n={6}>
      <Box>
        <Pop at={a + 2}>
          <Sky time="12:00 AM" right={frame >= gira ? <Chip color={TE} size={30}>traffic ↓</Chip> : null} />
        </Pop>
        <div style={{position: 'absolute', left: 0, top: 160, width: 880}}>
          <Pop at={a + 8}>
            <div style={{...card(), height: 370, padding: '14px 22px', position: 'relative', overflow: 'hidden'}}>
              <div style={{display: 'flex', alignItems: 'baseline', gap: 14}}>
                <Mono size={28} color={MUT}>
                  HPA · PODS
                </Mono>
                <Big size={64} color={OR} font={MONO} style={{transform: `scale(${1 + 0.15 * bounce(frame, teen)})`}}>
                  {frame >= das ? (frame >= teen ? '3' : '10 → 3') : '10'}
                </Big>
                <span style={{marginLeft: 'auto', opacity: prog(frame, khali, 8)}}>
                  <Chip color={frame >= hata ? TE : OR} size={26}>
                    {frame >= hata ? 'Karpenter removes empty ships' : '2 ships empty'}
                  </Chip>
                </span>
              </div>
              <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 40}}>
                {[0, 1, 2, 3].map((k) => {
                  const empty = k >= 2 && pods === 3;
                  const n = k >= 2 ? (pods === 3 ? 0 : 2) : k === 0 ? (pods === 3 ? 2 : 4) : pods === 3 ? 1 : 4;
                  return (
                    <div key={k} style={{transform: empty ? `translateX(${gone * 300}px)` : undefined, opacity: empty ? 1 - gone : 1}}>
                      <Ship label={`node-${k + 1}`} w={200} crates={crates(n, k)} bw={36} bh={28} deckH={70} phase={k} dim={empty && frame >= khali} />
                    </div>
                  );
                })}
              </div>
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 560, width: 880}}>
          <Ghost show={a + 30} at={bill}>
            <div style={{...card(TE), borderWidth: 3, height: 220, padding: '14px 22px', position: 'relative'}}>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
                <Mono size={28} color={MUT}>
                  YOUR BILL · TONIGHT
                </Mono>
                <span style={{opacity: prog(frame, bill + 20, 8)}}>
                  <Chip color={TE} size={28}>
                    bill drops ↓
                  </Chip>
                </span>
              </div>
              <div style={{position: 'absolute', left: 30, top: 70}}>
                <Spark pts={[0.9, 0.92, 0.88, 0.9, 0.5, 0.3, 0.25]} p={prog(frame, bill - 30, 60)} w={800} h={120} color={TE} />
              </div>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 810, width: 880}}>
          <Ghost show={a + 60} at={har}>
            <div style={{...card(OR), borderWidth: 3, height: 250, padding: '14px 22px', display: 'flex', gap: 20, alignItems: 'center'}}>
              <div style={{fontFamily: MONO, fontSize: 30, lineHeight: 1.45, color: NV, backgroundColor: SD, borderRadius: 12, padding: '10px 16px', width: 400, height: 200, boxSizing: 'border-box'}}>
                {typed('resources:\n  requests:\n    cpu: 250m\n    memory: 256Mi', frame, req - 10, 40)
                  .split('\n')
                  .map((l, k) => (
                    <div key={k} style={{whiteSpace: 'pre'}}>{l}</div>
                  ))}
              </div>
              <div style={{flex: 1}}>
                <Big size={38} color={NV}>
                  Set CPU + memory requests right
                </Big>
                <div style={{marginTop: 10, fontFamily: HEAD, fontWeight: 600, fontSize: 28, color: TE, opacity: prog(frame, vahi, 8)}}>the base of scheduling and scaling</div>
              </div>
            </div>
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 7. CTA ----------
const Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(7);
  const hpa = atW('H', 7);
  const karp = atW('Karpenter', 7);
  const next = atW('अगले', 7);
  const mach = atW('machine', 7);
  const follow = atW('Follow', 7);
  const breathe = frame >= follow + 12 ? 1 + 0.04 * Math.sin((frame - follow) / 5) : 1;
  return (
    <Segment n={7}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <SeriesMap cur={4} at={a} />
        </div>
        <div style={{position: 'absolute', left: 0, top: 100, width: 880}}>
          <Pop at={a + 6}>
            <div style={{...card(TE), borderWidth: 3, height: 360, padding: '22px 26px', display: 'flex', flexDirection: 'column', gap: 24, justifyContent: 'center'}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 22, opacity: 0.3 + 0.7 * prog(frame, hpa, 8)}}>
                <div style={{display: 'flex', gap: 6, width: 200}}>
                  {[0, 1, 2].map((k) => (
                    <Crate key={k} c={BOX[k]} w={56} h={44} style={{transform: `translateY(${frame >= hpa ? -6 * Math.abs(Math.sin((frame - hpa) / 8 + k)) : 0}px)`}} />
                  ))}
                </div>
                <Big size={46} color={NV}>
                  HPA adds <span style={{color: OR}}>pods</span>.
                </Big>
              </div>
              <div style={{display: 'flex', alignItems: 'center', gap: 22, opacity: 0.3 + 0.7 * prog(frame, karp, 8)}}>
                <div style={{width: 200}}>
                  <Ship label="" w={190} crates={crates(3, 2)} bw={36} bh={28} deckH={36} phase={0} />
                </div>
                <Big size={46} color={NV}>
                  Karpenter adds <span style={{color: TE}}>machines</span>.
                </Big>
              </div>
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 490, width: 880}}>
          <Ghost show={a + 30} at={next}>
            <div style={{...card(NV), borderWidth: 3, height: 380, padding: '20px 26px', display: 'flex', gap: 24, alignItems: 'center'}}>
              <div style={{fontSize: 90, flexShrink: 0, transform: `rotate(${frame >= mach ? 10 * Math.sin((frame - mach) / 6) : 0}deg)`}}>🔑</div>
              <div>
                <Mono size={28} color={MUT}>
                  NEXT · PART 5
                </Mono>
                <Big size={44} color={NV} style={{marginTop: 8}}>
                  One pod needs S3. Give the whole machine access?
                </Big>
              </div>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 960, width: 880, display: 'flex', justifyContent: 'center'}}>
          <Ghost show={a + 50} at={follow}>
            <div style={{display: 'flex', alignItems: 'center', gap: 20, backgroundColor: NV, borderRadius: 999, padding: '18px 40px 18px 22px', transform: `scale(${breathe})`}}>
              <LogoMark size={86} bg />
              <Big size={46} color={W}>
                Follow →
              </Big>
            </div>
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

export const ReelCqEks4Hi: React.FC = () => (
  <R.Shell series="" glow={[]} noHook>
    <Page />
    <AbsoluteFill style={{transform: 'translateY(120px)'}}>
      <Hook />
      <Hpa />
      <Stuck />
      <Karp />
      <Options />
      <Night2 />
      <Cta />
    </AbsoluteFill>
    <Intro />
  </R.Shell>
);
