import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {HEAD, MONO} from '../common';
import {CHANNEL, LogoMark} from '../brand';
import data from '../reel-cq-eks5-hi.json';
import {Big, Mono, Pop, clamp, createReel, prog, springAt} from './kit';

/** Curiosity reel · AWS EKS part 5 (Hinglish audio, English visuals). Harbour theme shared by all 6 parts. */
const R = createReel(data);
const {segFrom, Segment} = R;
export const REELCQ_EKS5_FRAMES = R.FRAMES;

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
const T_RD = '#F8DEDE';
const T_SD = '#F6EFE2';
const GREY = '#AFC0C8';
const TRACK = '#E3EDF0';
/** Container colours (pods). */
const SHADOW = '0 2px 4px rgba(20,50,74,0.06), 0 10px 24px rgba(20,50,74,0.10)';
const card = (border = LINE, extra?: React.CSSProperties): React.CSSProperties => ({backgroundColor: W, border: `2px solid ${border}`, borderRadius: 20, boxShadow: SHADOW, boxSizing: 'border-box', ...extra});

/** Start frame of the nth (0-based) word in segment `seg` that equals `word` (punctuation ignored). */
const atW = (word: string, seg: number, nth = 0) => {
  const ws = data.words.filter((w) => w.seg === seg && w.t.replace(/[।,:?.!]/g, '') === word);
  if (!ws[nth]) throw new Error(`word "${word}" #${nth} not found in segment ${seg}`);
  return Math.round(ws[nth].s * 30);
};
const typed = (text: string, frame: number, a: number, cps = 30) => text.slice(0, Math.max(0, Math.floor(((frame - a) / 30) * cps)));
const pulse = (frame: number, a: number) => (frame < a ? 0 : 0.5 - 0.5 * Math.cos((frame - a) / 4.3));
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

const Panel: React.FC<{title: React.ReactNode; right?: React.ReactNode; border?: string; style?: React.CSSProperties; children: React.ReactNode}> = ({title, right, border = LINE, style, children}) => (
  <div style={{...card(border), overflow: 'hidden', position: 'relative', ...style}}>
    <div style={{height: 58, backgroundColor: '#EAF3F5', borderBottom: `2px solid ${LINE}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px'}}>
      <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 27, color: NV, whiteSpace: 'nowrap'}}>{title}</div>
      {right}
    </div>
    {children}
  </div>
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

/** Thin line with dots travelling along it (orders, heartbeats). `stopAt` freezes and greys it. */
const Wire: React.FC<{pts: [number, number][]; from: number; color?: string; dots?: number; stopAt?: number; speed?: number}> = ({pts, from, color = TE, dots = 2, stopAt = 1e9, speed = 40}) => {
  const frame = useCurrentFrame();
  if (frame < from) return null;
  const dead = frame >= stopAt;
  const segs = pts.slice(1).map((q, i) => Math.hypot(q[0] - pts[i][0], q[1] - pts[i][1]));
  const total = segs.reduce((x, y) => x + y, 0);
  const at = (d: number): [number, number] => {
    let r = d;
    for (let i = 0; i < segs.length; i++) {
      if (r <= segs[i]) {
        const f = segs[i] ? r / segs[i] : 0;
        return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f];
      }
      r -= segs[i];
    }
    return pts[pts.length - 1];
  };
  const shown = total * prog(frame, from, 14);
  const d = pts.map((q, i) => `${i ? 'L' : 'M'}${q[0]},${q[1]}`).join(' ');
  return (
    <svg style={{position: 'absolute', left: 0, top: 0, overflow: 'visible', pointerEvents: 'none', zIndex: 3}} width={1} height={1}>
      <path d={d} fill="none" stroke={dead ? GREY : color} strokeWidth={4} strokeDasharray={dead ? '8 10' : `${shown} ${total + 10}`} strokeLinecap="round" opacity={0.8} />
      {!dead && shown >= total
        ? Array.from({length: dots}, (_, k) => {
            const f = (((frame - from) / speed + k / dots) % 1 + 1) % 1;
            const [x, y] = at(f * total);
            return <circle key={k} cx={x} cy={y} r={9} fill={color} stroke={W} strokeWidth={3} />;
          })
        : null}
    </svg>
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

/** The control plane as a port tower: antenna roof + navy header + body. */
const Tower: React.FC<{title: React.ReactNode; dark?: boolean; border?: string; style?: React.CSSProperties; children?: React.ReactNode}> = ({title, dark, border = NV, style, children}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{position: 'relative', ...style}}>
      <svg style={{position: 'absolute', left: '50%', top: -46, marginLeft: -30}} width={60} height={50}>
        <path d="M30 48 V10" stroke={dark ? GREY : NV} strokeWidth={5} />
        <circle cx={30} cy={10} r={8} fill={dark ? GREY : OR} opacity={dark ? 1 : 0.6 + 0.4 * pulse(frame, 0)} />
      </svg>
      <div style={{...card(dark ? RD : border), borderWidth: 3, overflow: 'hidden', height: '100%', backgroundColor: dark ? '#DDE4E8' : W, position: 'relative'}}>
        <div style={{height: 64, backgroundColor: dark ? '#7D8E98' : NV, display: 'flex', alignItems: 'center', gap: 14, padding: '0 20px', fontFamily: HEAD, fontWeight: 700, fontSize: 34, color: W, whiteSpace: 'nowrap'}}>{title}</div>
        {children}
      </div>
    </div>
  );
};

/** Our own ship-wheel glyph. */
const Helm: React.FC<{size?: number; color?: string}> = ({size = 60, color = NV}) => (
  <svg width={size} height={size} viewBox="0 0 64 64" style={{flexShrink: 0}}>
    <circle cx={32} cy={32} r={18} fill="none" stroke={color} strokeWidth={5} />
    <circle cx={32} cy={32} r={5} fill={color} />
    {Array.from({length: 8}, (_, k) => {
      const a = (k * Math.PI) / 4;
      return <line key={k} x1={32 + 6 * Math.cos(a)} y1={32 + 6 * Math.sin(a)} x2={32 + 29 * Math.cos(a)} y2={32 + 29 * Math.sin(a)} stroke={color} strokeWidth={5} strokeLinecap="round" />;
    })}
  </svg>
);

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
export const ReelCqEks5Cover: React.FC = () => <CoverBody />;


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

/** Terminal line card. */
const Term: React.FC<{lines: {t: string; at: number; color?: string; cps?: number}[]; h?: number; style?: React.CSSProperties}> = ({lines, h = 200, style}) => {
  const frame = useCurrentFrame();
  const shown = lines.filter((l) => frame >= l.at);
  return (
    <div style={{...card(NV), backgroundColor: NV, height: h, padding: '20px 26px', fontFamily: MONO, fontSize: 36, lineHeight: 1.5, color: '#E6F2F4', overflow: 'hidden', ...style}}>
      <div style={{display: 'flex', gap: 10, marginBottom: 6}}>
        {[RD, '#E2B23A', TE].map((c) => (
          <div key={c} style={{width: 16, height: 16, borderRadius: 8, backgroundColor: c}} />
        ))}
      </div>
      {shown.map((l, k) => (
        <div key={k} style={{color: l.color ?? '#E6F2F4', whiteSpace: 'nowrap'}}>
          {typed(l.t, frame, l.at, l.cps ?? 30)}
          {k === shown.length - 1 && Math.floor(frame / 12) % 2 ? '▌' : ''}
        </div>
      ))}
    </div>
  );
};


const COVER = {kicker: 'KUBERNETES ON AWS', l1: 'Should every pod', l2: 'read your S3?', sub: 'EKS security · Part 5'};

/** Our own storage-bucket glyph with a name. */
const Bucket: React.FC<{name: string; w?: number; locked?: boolean; color?: string}> = ({name, w = 180, locked, color = OR}) => (
  <div style={{width: w, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6}}>
    <svg width={w * 0.8} height={w * 0.75} viewBox="0 0 120 112">
      <ellipse cx={60} cy={16} rx={52} ry={12} fill={color} opacity={0.6} />
      <path d="M8 16 L20 100 Q60 116 100 100 L112 16 Q60 32 8 16 Z" fill={color} />
      <path d="M14 46 Q60 62 106 46" stroke={W} strokeOpacity={0.5} strokeWidth={4} fill="none" />
      {locked ? (
        <g transform="translate(42 50)">
          <rect x={0} y={16} width={36} height={28} rx={5} fill={NV} />
          <path d="M8 16 V10 A10 10 0 0 1 28 10 V16" stroke={NV} strokeWidth={6} fill="none" />
        </g>
      ) : null}
    </svg>
    <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, color: NV, whiteSpace: 'nowrap'}}>{name}</div>
  </div>
);

const PODS5 = [
  {n: 'invoice', c: TE},
  {n: 'cart', c: OR},
  {n: 'web', c: '#3D7CC9'},
  {n: 'search', c: '#8E5BB5'},
];
/** Ship geometry for 4 labelled pods: crate centres relative to the ship's top-left. */
const SW = 560;
const CB = 98;
const crateX = (i: number) => SW * 0.12 + (SW * 0.76 - (4 * CB + 3 * 4)) / 2 + CB / 2 + i * (CB + 4);

const PodShip: React.FC<{hacked?: number; dimOthers?: boolean; keyOn?: number; style?: React.CSSProperties}> = ({hacked = 1e9, dimOthers, keyOn = 1e9, style}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{position: 'relative', ...style}}>
      <Ship label="node-1" w={SW} crates={PODS5.map((p, i) => ({c: i === 1 && frame >= hacked ? RD : p.c, style: {opacity: dimOthers && i > 0 ? 0.45 : 1, transform: i === 1 && frame >= hacked ? `translateX(${3 * Math.sin(frame * 1.3)}px)` : undefined}}))} bw={CB} bh={72} deckH={90} phase={0.6} />
      {PODS5.map((p, i) => (
        <div key={p.n} style={{position: 'absolute', left: crateX(i) - CB / 2, top: -12, width: CB, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 21, color: i === 1 && frame >= hacked ? RD : NV}}>
          {i === 1 && frame >= hacked ? 'cart⚠' : p.n}
        </div>
      ))}
      {frame >= keyOn ? (
        <div style={{position: 'absolute', left: crateX(0) - 30, top: 18, transform: `scale(${springAt(frame, keyOn, 10)}) rotate(${10 * Math.sin(frame / 8)}deg)`, fontSize: 40}}>🔑</div>
      ) : null}
    </div>
  );
};

const CoverVisual: React.FC = () => (
  <>
    <div style={{position: 'absolute', left: 30, top: 120}}>
      <PodShip hacked={-100} />
    </div>
    <div style={{position: 'absolute', left: 670, top: 80}}>
      <Bucket name="invoices" w={190} />
    </div>
    <div style={{position: 'absolute', left: 560, top: 330}}>
      <Chip color={RD} size={30}>
        every pod? ✕
      </Chip>
    </div>
  </>
);

// ---------- 1. Hook ----------
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const inv = atW('Invoice', 1);
  const bucket = atW('bucket', 1);
  const node = atW('node', 1);
  const ijazat = atW('इजाज़त', 1);
  const kaam = atW('काम', 1);
  const har = atW('हर', 1);
  const hack = atW('hack', 1);
  const bhi = atW('भी', 1);
  const SX = 20;
  const SY = 270;
  return (
    <Segment n={1}>
      <Box>
        <Pop at={10}>
          <div style={{...card(), height: 640, position: 'relative', backgroundColor: '#EAF3F5'}}>
            <div style={{position: 'absolute', left: 22, top: 16}}>
              <Mono size={28} color={MUT}>
                {frame >= inv ? 'INVOICE POD NEEDS S3' : 'NODE-1'}
              </Mono>
            </div>
            {PODS5.map((p, i) => (
              <Wire key={p.n} pts={[[SX + crateX(i), SY + 40], [SX + crateX(i), 130 + i * 18], [680, 130 + i * 18]]} from={i === 0 ? bucket : har + i * 6} color={i === 0 ? TE : i === 1 && frame >= hack ? RD : OR} dots={1} speed={30} />
            ))}
            <div style={{position: 'absolute', left: SX, top: SY}}>
              <PodShip hacked={hack} />
            </div>
            <div style={{position: 'absolute', left: 670, top: 90, opacity: prog(frame, bucket - 10, 8)}}>
              <Bucket name="invoices" w={190} />
            </div>
            <div style={{position: 'absolute', left: SX + 60, top: SY + 250, opacity: prog(frame, node, 8), transform: `scale(${1 + 0.08 * bounce(frame, ijazat)})`}}>
              <Chip color={frame >= ijazat ? OR : NV} size={30}>
                🔑 node role {frame >= ijazat ? '+ S3 read' : ''}
              </Chip>
            </div>
            {frame >= kaam ? (
              <div style={{position: 'absolute', left: 600, top: SY + 250}}>
                <Pop at={kaam}>
                  <Chip color={TE} size={30}>
                    ✓ works!
                  </Chip>
                </Pop>
              </div>
            ) : null}
          </div>
        </Pop>
        <div style={{position: 'absolute', left: 0, top: 680, width: 880}}>
          <Ghost show={kaam} at={har}>
            <div style={{...card(RD), borderWidth: 3, height: 340, padding: '30px 26px', backgroundColor: frame >= hack ? T_RD : W}}>
              <Big size={46} color={NV}>
                But now <span style={{color: OR}}>every pod</span> on node-1 can read invoices.
              </Big>
              <Big size={46} color={RD} style={{marginTop: 18, opacity: 0.25 + 0.75 * prog(frame, hack, 8)}}>
                Even a hacked one{frame >= bhi ? ' ⚠' : '…'}
              </Big>
            </div>
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 2. Two questions ----------
const TwoQ: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(2);
  const do2 = atW('दो', 2);
  const q1 = atW('कौन', 2);
  const q2 = atW('कौन', 2, 1);
  const tools = atW('अलग', 2, 1);
  const Q = [
    {k: 'PEOPLE → CLUSTER', q: 'Who can do what in the cluster?', at: q1, from: '🧑‍💻', to: <Helm size={70} color={NV} />, tool: 'access entries + RBAC', c: NV},
    {k: 'PODS → AWS', q: 'What can each pod do in AWS?', at: q2, from: <Crate c={OR} w={80} h={62} />, to: <Bucket name="" w={90} />, tool: 'Pod Identity', c: TE},
  ];
  return (
    <Segment n={2}>
      <Box>
        {Q.map((x, k) => (
          <div key={x.k} style={{position: 'absolute', left: 0, top: k * 520, width: 880}}>
            <Ghost show={a + 4 + k * 10} at={k === 0 ? Math.min(do2 + 10, x.at) : x.at}>
              <div style={{...card(x.c), borderWidth: 3, height: 490, padding: '20px 26px', position: 'relative'}}>
                <Mono size={30} color={x.c}>
                  {k + 1} · {x.k}
                </Mono>
                <div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 40, marginTop: 30, height: 130}}>
                  <div style={{fontSize: 80, transform: `translateY(${4 * Math.sin(frame / 10 + k)}px)`}}>{x.from}</div>
                  <div style={{fontSize: 60, color: x.c, transform: `translateX(${frame >= x.at ? 8 * Math.sin(frame / 6) : 0}px)`}}>→</div>
                  <div>{x.to}</div>
                </div>
                <Big size={46} color={NV} style={{marginTop: 24, textAlign: 'center', opacity: 0.3 + 0.7 * prog(frame, x.at, 8)}}>
                  {x.q}
                </Big>
                <div style={{marginTop: 26, textAlign: 'center', opacity: prog(frame, tools + k * 8, 8), transform: `scale(${1 + 0.08 * bounce(frame, tools + k * 8)})`}}>
                  <Chip color={x.c} size={34}>
                    tool: {x.tool}
                  </Chip>
                </div>
              </div>
            </Ghost>
          </div>
        ))}
      </Box>
    </Segment>
  );
};

// ---------- 3. People ----------
const People: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(3);
  const login = atW('login', 3);
  const access = atW('access', 3);
  const jod = atW('जोड़ती', 3);
  const rbac = atW('R', 3);
  const cart = atW('cart', 3);
  const dekh = atW('देख', 3);
  const prod = atW('production', 3);
  const del = atW('delete', 3);
  const STEPS = [
    {t: 'IAM identity', s: 'you log in', at: login, c: NV},
    {t: 'access entry', s: 'maps the role', at: access, c: OR},
    {t: 'cluster user', s: 'cart-dev', at: jod, c: TE},
  ];
  return (
    <Segment n={3}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <Ghost show={a + 4} at={login}>
            <div style={{...card(), height: 270, padding: '18px 20px'}}>
              <Mono size={26} color={MUT}>
                PEOPLE · WHO ARE YOU IN THE CLUSTER?
              </Mono>
              <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 24}}>
                {STEPS.map((s, k) => (
                  <React.Fragment key={s.t}>
                    {k ? <div style={{fontSize: 40, color: frame >= s.at ? s.c : GREY, transform: `translateX(${frame >= s.at ? 8 * Math.sin(frame / 5 + k) : 0}px)`}}>→</div> : null}
                    <div style={{width: 240, height: 150, borderRadius: 16, border: `3px solid ${frame >= s.at ? s.c : GREY}`, backgroundColor: frame >= s.at ? W : '#EEF4F6', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, transform: `scale(${1 + 0.06 * bounce(frame, s.at)})`}}>
                      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, color: frame >= s.at ? NV : MUT, whiteSpace: 'nowrap'}}>{s.t}</div>
                      <div style={{fontFamily: HEAD, fontWeight: 600, fontSize: 24, color: s.c, opacity: prog(frame, s.at, 8)}}>{s.s}</div>
                    </div>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 300, width: 880}}>
          <Ghost show={a + 30} at={rbac}>
            <Panel title="RBAC rules · what you can do" border={TE} style={{height: 470}}>
              <div style={{padding: 18, display: 'flex', flexDirection: 'column', gap: 16}}>
                {[
                  {who: 'cart team', where: 'namespace: cart', what: 'view pods', ok: true, at: cart, res: dekh},
                  {who: 'cart team', where: 'namespace: production', what: 'delete pods', ok: false, at: prod, res: del},
                ].map((r) => (
                  <div key={r.where} style={{height: 170, borderRadius: 16, border: `3px solid ${frame >= r.res ? (r.ok ? TE : RD) : LINE}`, backgroundColor: frame >= r.res ? (r.ok ? T_TE : T_RD) : W, padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 18, opacity: 0.3 + 0.7 * prog(frame, r.at, 8)}}>
                    <div style={{flex: 1}}>
                      <Big size={36} color={NV}>
                        {r.who} · {r.what}
                      </Big>
                      <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 28, color: MUT, marginTop: 8}}>{r.where}</div>
                    </div>
                    <Tick at={r.res} color={r.ok ? TE : RD} mark={r.ok ? '✓' : '✕'} size={80} />
                  </div>
                ))}
              </div>
            </Panel>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 800, width: 880}}>
          <Ghost show={a + 60} at={dekh}>
            <Term
              lines={[
                {t: '$ kubectl get pods -n cart', at: dekh - 10, cps: 40},
                {t: '✓ 3 pods listed', at: dekh + 10, color: '#7FD6D0'},
                {t: '$ kubectl delete pod -n production', at: del - 16, cps: 50},
                {t: '✕ forbidden', at: del + 12, color: '#FF9C9C'},
              ]}
              h={260}
              style={{fontSize: 30}}
            />
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 4. Namespaces ----------
const Rooms: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(4);
  const ns = atW('Namespace', 4);
  const kamre = atW('कमरे', 4);
  const har = atW('हर', 4);
  const rbac = atW('R', 4);
  const galti = atW('ग़लती', 4);
  const doosre = atW('दूसरे', 4);
  const nahi = atW('नहीं', 4);
  const ROOMS = [
    {n: 'cart', c: OR},
    {n: 'payment', c: TE},
    {n: 'invoices', c: '#3D7CC9'},
  ];
  const ripple = frame >= galti ? Math.min(1, (frame - galti) / 30) : 0;
  return (
    <Segment n={4}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 50, width: 880}}>
          <Ghost show={a + 4} at={ns}>
            <Tower title={<><Helm size={40} color={W} /> cluster <span style={{marginLeft: 'auto', fontSize: 26, fontFamily: MONO, opacity: prog(frame, kamre, 8)}}>namespaces = rooms</span></>} style={{height: 740}}>
              <div style={{display: 'flex', gap: 14, padding: 16}}>
                {ROOMS.map((r, k) => {
                  const on = frame >= kamre + k * 6;
                  const bad = k === 0 && frame >= galti;
                  return (
                    <div key={r.n} style={{flex: 1, height: 620, borderRadius: 16, border: `5px solid ${on ? (bad ? RD : r.c) : GREY}`, backgroundColor: bad ? T_RD : on ? '#F7FAFB' : '#EEF4F6', padding: 14, boxSizing: 'border-box', position: 'relative', overflow: 'hidden', boxShadow: k === 1 && frame >= doosre && frame < nahi + 30 ? `inset 0 0 0 6px ${TE}` : undefined}}>
                      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: NV}}>{r.n}</div>
                      <div style={{display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 16}}>
                        {[0, 1, 2, 3].map((i) => (
                          <Crate key={i} c={bad && i === 1 ? RD : r.c} w={100} h={74} style={{opacity: on ? 1 : 0.3, transform: `translateY(${3 * Math.sin(frame / 14 + i + k)}px)`}} />
                        ))}
                      </div>
                      <div style={{marginTop: 22, borderRadius: 12, backgroundColor: SD, padding: '10px 12px', opacity: 0.3 + 0.7 * prog(frame, rbac + k * 6, 8)}}>
                        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, color: MUT}}>RBAC</div>
                        <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 26, color: NV}}>{r.n} team only</div>
                      </div>
                      <div style={{position: 'absolute', left: 14, bottom: 16, opacity: prog(frame, har + k * 5, 8)}}>
                        <Chip color={r.c} size={24}>
                          {r.n} team
                        </Chip>
                      </div>
                      {k === 0 && ripple > 0 ? <div style={{position: 'absolute', left: 120 - 300 * ripple, top: 200 - 300 * ripple, width: 600 * ripple, height: 600 * ripple, borderRadius: '50%', border: `6px solid ${RD}`, opacity: 1 - ripple * 0.6, pointerEvents: 'none'}} /> : null}
                    </div>
                  );
                })}
              </div>
            </Tower>
          </Ghost>
        </div>
        {frame >= galti ? (
          <div style={{position: 'absolute', left: 40, top: 540}}>
            <Pop at={galti}>
              <Chip color={RD} size={30}>
                oops!
              </Chip>
            </Pop>
          </div>
        ) : null}
        <div style={{position: 'absolute', left: 0, top: 830, width: 880}}>
          <Ghost show={a + 40} at={galti}>
            <div style={{...card(TE), borderWidth: 3, height: 200, padding: '0 26px', display: 'flex', alignItems: 'center', gap: 20}}>
              <Tick at={nahi} size={70} />
              <Big size={46} color={NV}>
                A mistake stays in <span style={{color: TE}}>its own room</span>.
              </Big>
            </div>
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 5. Pod Identity ----------
const Identity: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(5);
  const pi = atW('Pod', 5);
  const sa = atW('service', 5);
  const jod = atW('जोड़ते', 5);
  const sirf = atW('सिर्फ़', 5);
  const temp = atW('temporary', 5);
  const inv = atW('Invoice', 5);
  const bucket = atW('bucket', 5);
  const baaki = atW('बाक़ी', 5);
  const kuch = atW('कुछ', 5);
  const irsa = atW('I', 5, 1);
  const SX = 20;
  const SY = 230;
  return (
    <Segment n={5}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <Ghost show={a + 4} at={pi}>
            <div style={{...card(TE), borderWidth: 3, height: 210, padding: '16px 22px'}}>
              <Mono size={26} color={TE}>
                EKS POD IDENTITY
              </Mono>
              <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 20}}>
                <div style={{opacity: 0.3 + 0.7 * prog(frame, sa, 8)}}>
                  <Chip color={NV} size={32} mono>
                    service account: invoice-sa
                  </Chip>
                </div>
                <div style={{fontSize: 44, color: frame >= jod ? TE : GREY, transform: `scale(${1 + 0.3 * bounce(frame, jod)})`}}>⇄</div>
                <div style={{opacity: 0.3 + 0.7 * prog(frame, jod - 20, 8)}}>
                  <Chip color={OR} size={32} mono>
                    IAM role
                  </Chip>
                </div>
              </div>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 240, width: 880}}>
          <Ghost show={a + 20} at={sirf}>
            <div style={{...card(), height: 520, position: 'relative', backgroundColor: '#EAF3F5'}}>
              {PODS5.map((p, i) => (
                <Wire key={p.n} pts={[[SX + crateX(i), SY + 40], [SX + crateX(i), 110 + i * 18], [680, 110 + i * 18]]} from={i === 0 ? bucket - 10 : kuch} color={i === 0 ? TE : GREY} dots={i === 0 ? 2 : 0} speed={26} stopAt={i === 0 ? 1e9 : kuch + 14} />
              ))}
              <div style={{position: 'absolute', left: SX, top: SY}}>
                <PodShip dimOthers={frame >= sirf} keyOn={temp} />
              </div>
              <div style={{position: 'absolute', left: 680, top: 60, opacity: 0.4 + 0.6 * prog(frame, inv, 8)}}>
                <Bucket name="invoices" w={190} />
              </div>
              {frame >= temp ? (
                <div style={{position: 'absolute', left: 22, top: 16}}>
                  <Pop at={temp}>
                    <Chip color={TE} size={26}>
                      🔑 temporary credentials · invoice pod only
                    </Chip>
                  </Pop>
                </div>
              ) : null}
              {frame >= kuch + 14
                ? [1, 2, 3].map((i) => (
                    <div key={i} style={{position: 'absolute', left: SX + crateX(i) - 22, top: SY - 70}}>
                      <Tick at={kuch + 14 + i * 3} color={RD} mark="✕" size={44} />
                    </div>
                  ))
                : null}
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 790, width: 880}}>
          <Ghost show={a + 50} at={inv}>
            <div style={{...card(), height: 270, padding: '18px 26px', display: 'flex', flexDirection: 'column', gap: 14}}>
              <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
                <Tick at={bucket} size={46} />
                <Big size={38} color={NV}>
                  invoice pod: read 1 bucket
                </Big>
              </div>
              <div style={{display: 'flex', alignItems: 'center', gap: 14, opacity: 0.3 + 0.7 * prog(frame, baaki, 8)}}>
                <Tick at={baaki} color={RD} mark="✕" size={46} />
                <Big size={38} color={NV}>
                  other pods: nothing
                </Big>
              </div>
              <div style={{opacity: prog(frame, irsa, 8)}}>
                <Chip color={T_SD} ink={NV} size={26}>
                  older way: IRSA · same idea
                </Chip>
              </div>
            </div>
          </Ghost>
        </div>
      </Box>
    </Segment>
  );
};

// ---------- 6. Back to the hack ----------
const Denied: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(6);
  const hacked = atW('hacked', 6);
  const tries = atW('invoices', 6);
  const access = atW('access', 6);
  const mach = atW('machine', 6);
  const node = atW('node', 6);
  const image = atW('image', 6);
  const net = atW('networking', 6);
  const kam = atW('जितनी', 6);
  const SX = 20;
  const SY = 230;
  const st = springAt(frame, access, 8);
  return (
    <Segment n={6}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <Pop at={a + 4}>
            <div style={{...card(frame >= access ? RD : LINE), borderWidth: 3, height: 520, position: 'relative', backgroundColor: '#EAF3F5', overflow: 'hidden'}}>
              <div style={{position: 'absolute', left: 22, top: 16}}>
                <Mono size={28} color={RD}>
                  THE HACKED CART POD TRIES…
                </Mono>
              </div>
              <Wire pts={[[SX + crateX(1), SY + 40], [SX + crateX(1), 150], [680, 150]]} from={tries - 10} color={RD} dots={2} speed={20} stopAt={access} />
              <div style={{position: 'absolute', left: SX, top: SY}}>
                <PodShip hacked={hacked - 30} />
              </div>
              <div style={{position: 'absolute', left: 680, top: 70}}>
                <Bucket name="invoices" w={190} locked={frame >= access} />
              </div>
              {frame >= access ? (
                <div style={{position: 'absolute', left: 300, top: 300, transform: `rotate(-10deg) scale(${2 - st})`, opacity: Math.min(1, st * 1.5), border: `7px solid ${RD}`, borderRadius: 14, padding: '6px 22px', fontFamily: MONO, fontWeight: 800, fontSize: 64, color: RD, backgroundColor: 'rgba(255,255,255,0.85)', whiteSpace: 'nowrap', zIndex: 6}}>ACCESS DENIED</div>
              ) : null}
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 550, width: 880}}>
          <Ghost show={a + 30} at={mach - 30}>
            <div style={{...card(TE), borderWidth: 3, height: 200, padding: '0 26px', display: 'flex', alignItems: 'center', gap: 20}}>
              <div style={{fontSize: 70}}>🔑</div>
              <Big size={44} color={NV}>
                Permission is on the <span style={{color: TE}}>pod</span>, <span style={{opacity: 0.3 + 0.7 * prog(frame, mach, 8)}}>not the machine.</span>
              </Big>
            </div>
          </Ghost>
        </div>
        <div style={{position: 'absolute', left: 0, top: 780, width: 880}}>
          <Ghost show={a + 50} at={node}>
            <Panel title="node role · keep it small" right={frame >= kam ? <Chip color={TE} size={24}>less access, less damage</Chip> : undefined} style={{height: 290}}>
              <div style={{padding: '14px 22px', display: 'flex', flexDirection: 'column', gap: 12}}>
                {[
                  {t: 'pull images from ECR', at: image, ok: true},
                  {t: 'networking', at: net, ok: true},
                  {t: 'read invoices bucket', at: node + 20, ok: false},
                ].map((r) => (
                  <div key={r.t} style={{display: 'flex', alignItems: 'center', gap: 14, opacity: 0.3 + 0.7 * prog(frame, r.at, 8)}}>
                    <Tick at={r.at} color={r.ok ? TE : RD} mark={r.ok ? '✓' : '✕'} size={42} />
                    <Big size={36} color={r.ok ? NV : MUT} style={{textDecoration: r.ok ? undefined : 'line-through'}}>
                      {r.t}
                    </Big>
                  </div>
                ))}
              </div>
            </Panel>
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
  const people = atW('access', 7);
  const pods = atW('Pod', 7);
  const next = atW('आख़िरी', 7);
  const tap = atW('tap', 7);
  const db = atW('database', 7);
  const follow = atW('Follow', 7);
  const breathe = frame >= follow + 12 ? 1 + 0.04 * Math.sin((frame - follow) / 5) : 1;
  return (
    <Segment n={7}>
      <Box>
        <div style={{position: 'absolute', left: 0, top: 0, width: 880}}>
          <SeriesMap cur={5} at={a} />
        </div>
        <div style={{position: 'absolute', left: 0, top: 100, width: 880}}>
          <Pop at={a + 6}>
            <div style={{...card(TE), borderWidth: 3, height: 360, padding: '24px 26px', display: 'flex', flexDirection: 'column', gap: 26, justifyContent: 'center'}}>
              {[
                {k: 'People', v: 'access entries + RBAC', at: people, c: NV, icon: '🧑‍💻'},
                {k: 'Pods', v: 'Pod Identity', at: pods, c: TE, icon: '📦'},
              ].map((r) => (
                <div key={r.k} style={{display: 'flex', alignItems: 'center', gap: 18, opacity: 0.3 + 0.7 * prog(frame, r.at, 8)}}>
                  <div style={{fontSize: 56}}>{r.icon}</div>
                  <Chip color={r.c} size={34}>
                    {r.k}
                  </Chip>
                  <div style={{fontSize: 40, color: r.c}}>→</div>
                  <Big size={42} color={NV}>
                    {r.v}
                  </Big>
                </div>
              ))}
            </div>
          </Pop>
        </div>
        <div style={{position: 'absolute', left: 0, top: 490, width: 880}}>
          <Ghost show={a + 30} at={next}>
            <div style={{...card(NV), borderWidth: 3, height: 380, padding: '20px 26px'}}>
              <Mono size={28} color={MUT}>
                LAST PART · 6
              </Mono>
              <Big size={46} color={NV} style={{marginTop: 8}}>
                The full journey: from your tap to the database.
              </Big>
              <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 30}}>
                {['📱 tap', 'ALB', 'pod', 'DB'].map((t, k) => (
                  <React.Fragment key={t}>
                    {k ? <div style={{fontSize: 34, color: frame >= tap + k * 8 ? OR : GREY}}>→</div> : null}
                    <Chip color={frame >= (k === 3 ? db : tap + k * 8) ? NV : TRACK} ink={frame >= (k === 3 ? db : tap + k * 8) ? W : MUT} size={30}>
                      {t}
                    </Chip>
                  </React.Fragment>
                ))}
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

export const ReelCqEks5Hi: React.FC = () => (
  <R.Shell series="" glow={[]} noHook>
    <Page />
    <AbsoluteFill style={{transform: 'translateY(120px)'}}>
      <Hook />
      <TwoQ />
      <People />
      <Rooms />
      <Identity />
      <Denied />
      <Cta />
    </AbsoluteFill>
    <Intro />
  </R.Shell>
);
