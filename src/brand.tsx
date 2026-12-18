// Channel kit for "The Engineering Bookshelf".
import React from 'react';
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from 'remotion';
import {BODY, C, HEAD, MONO, Seesaw, ease} from './common';

export const CHANNEL = 'The Engineering Bookshelf';
export const TAGLINE = 'Engineering books, sketched chapter by chapter.';
const INK = '#11141C';
const PALE = '#E9ECF5';
const SKY = '#8FA8FF';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;

/** Bookshelf mark: four spines on a shelf, tops joined like a graph. `grow` 0→1 animates it. */
export const LogoMark: React.FC<{size: number; grow?: number; bg?: boolean}> = ({size, grow = 1, bg = false}) => {
  const g = (i: number) => interpolate(grow, [i * 0.12, i * 0.12 + 0.5], [0, 1], {...clamp, easing: Easing.bezier(0.34, 1.4, 0.64, 1)});
  const edge = interpolate(grow, [0.55, 1], [0, 1], clamp);
  const spines = [
    {x: 22, w: 13, h: 40, fill: C.blue},
    {x: 38, w: 13, h: 52, fill: C.amber},
    {x: 54, w: 13, h: 34, fill: PALE},
  ];
  const tops = spines.map((s, i) => [s.x + s.w / 2, 76 - s.h * g(i)]);
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      {bg ? <rect width={100} height={100} rx={22} fill={INK} /> : null}
      {spines.map((s, i) => (
        <rect key={i} x={s.x} y={76 - s.h * g(i)} width={s.w} height={s.h * g(i)} rx={2.5} fill={s.fill} />
      ))}
      <g transform={`rotate(${16 * g(3)} 81 76)`}>
        <rect x={70} y={76 - 36 * g(3)} width={11} height={36 * g(3)} rx={2.5} fill={SKY} />
      </g>
      <rect x={16} y={76} width={70} height={5} rx={2.5} fill={PALE} />
      <polyline
        points={tops.map((p) => p.join(',')).join(' ')}
        fill="none"
        stroke={PALE}
        strokeWidth={2.2}
        pathLength={1}
        strokeDasharray="1"
        strokeDashoffset={1 - edge}
      />
      {tops.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={3.6} fill={INK} stroke={PALE} strokeWidth={2.2} opacity={edge} />
      ))}
    </svg>
  );
};

const Dots: React.FC<{opacity?: number}> = ({opacity = 0.09}) => (
  <AbsoluteFill
    style={{backgroundImage: `radial-gradient(rgba(255,255,255,${opacity}) 1.6px, transparent 1.6px)`, backgroundSize: '44px 44px'}}
  />
);

const Wordmark: React.FC<{size: number}> = ({size}) => (
  <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: size, lineHeight: 1, letterSpacing: -size * 0.025, color: '#fff'}}>
    The <span style={{color: '#FFB938'}}>Engineering</span> Bookshelf
  </div>
);

/** 800×800 profile picture (YouTube crops to a circle, so the mark sits centred). */
export const ProfileIcon: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: INK, alignItems: 'center', justifyContent: 'center'}}>
    <Dots opacity={0.07} />
    <LogoMark size={620} />
  </AbsoluteFill>
);

/** Faint outline diagrams for banner edges. */
const Ghost: React.FC<{x: number; y: number; kind: 'db' | 'boxes' | 'seesaw'}> = ({x, y, kind}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: 0.16}}>
    {kind === 'seesaw' ? (
      <Seesaw tilt={-8} size={360} color={PALE} />
    ) : (
      <svg width={380} height={260} viewBox="0 0 380 260" fill="none" stroke={PALE} strokeWidth={5}>
        {kind === 'db' ? (
          <>
            {[0, 1].map((i) => (
              <g key={i} transform={`translate(${20 + i * 190} 40)`}>
                <ellipse cx={70} cy={20} rx={70} ry={20} />
                <path d="M0 20 V150 A70 20 0 0 0 140 150 V20" />
              </g>
            ))}
          </>
        ) : (
          <>
            <rect x={10} y={30} width={130} height={80} rx={14} />
            <rect x={240} y={30} width={130} height={80} rx={14} />
            <rect x={125} y={170} width={130} height={80} rx={14} />
            <path d="M140 70 H240 M75 110 L170 170 M305 110 L210 170" />
          </>
        )}
      </svg>
    )}
  </div>
);

/** 2560×1440 channel banner. Everything important stays inside the 1546×423 centre safe area. */
export const Banner: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: INK, fontFamily: BODY}}>
    <Dots />
    <Ghost x={120} y={560} kind="db" />
    <Ghost x={2080} y={520} kind="boxes" />
    <Ghost x={2150} y={250} kind="seesaw" />
    <Ghost x={60} y={980} kind="boxes" />
    <div style={{position: 'absolute', left: 507, top: 508, width: 1546, height: 423, display: 'flex', alignItems: 'center', gap: 56}}>
      <LogoMark size={330} />
      <div>
        <Wordmark size={104} />
        <div style={{fontSize: 46, color: '#C8CCD8', marginTop: 24}}>{TAGLINE}</div>
        <div style={{fontFamily: MONO, fontSize: 32, color: SKY, marginTop: 26, letterSpacing: 2}}>
          DATA SYSTEMS · SYSTEM DESIGN · ARCHITECTURE
        </div>
      </div>
    </div>
  </AbsoluteFill>
);

export type ThumbProps = {book: string; kicker: string; accent: string; art?: 'seesaw' | 'bars' | 'graph' | 'tree' | 'versions'; hindi?: boolean};

/** Small B-tree of pages for storage thumbnails. */
const TreeArt: React.FC = () => (
  <svg width={560} height={460} viewBox="0 0 560 460">
    {[[280, 60], [130, 230], [430, 230]].map(([x, y], i) => (
      <line key={i} x1={280} y1={90} x2={x} y2={y} stroke={PALE} strokeWidth={6} opacity={i ? 0.6 : 0} />
    ))}
    {[70, 190, 370, 490].map((x, i) => (
      <line key={i} x1={i < 2 ? 130 : 430} y1={260} x2={x} y2={380} stroke={PALE} strokeWidth={6} opacity={0.6} />
    ))}
    {[[200, 30, 160, C.blue], [50, 200, 160, '#FFB938'], [350, 200, 160, '#FFB938'], [10, 360, 120, '#5FD39A'], [140, 360, 120, '#5FD39A'], [310, 360, 120, '#5FD39A'], [430, 360, 120, '#5FD39A']].map(([x, y, w, col], i) => (
      <rect key={i} x={x as number} y={y as number} width={w as number} height={60} rx={10} fill={col as string} stroke={INK} strokeWidth={6} />
    ))}
  </svg>
);

/** Old and new versions exchanging data, for the encoding thumbnail. */
const VersionsArt: React.FC = () => (
  <svg width={520} height={460} viewBox="0 0 520 460">
    {[[30, '#8FA8FF', 'v1'], [310, '#FFB938', 'v2']].map(([x, col, t]) => (
      <g key={t as string}>
        <rect x={x as number} y={60} width={180} height={340} rx={24} fill={col as string} stroke={INK} strokeWidth={8} />
        <text x={(x as number) + 90} y={250} textAnchor="middle" fontFamily={HEAD} fontWeight={700} fontSize={90} fill={INK}>{t as string}</text>
      </g>
    ))}
    <path d="M220 160 H300" stroke={PALE} strokeWidth={10} markerEnd="url(#vh)" />
    <path d="M300 300 H220" stroke={PALE} strokeWidth={10} markerEnd="url(#vh)" />
    <defs>
      <marker id="vh" markerWidth={4} markerHeight={4} refX={2} refY={2} orient="auto">
        <path d="M0 0 L4 2 L0 4 z" fill={PALE} />
      </marker>
    </defs>
  </svg>
);

/** Small node-link graph for data-model thumbnails. */
const GraphArt: React.FC = () => {
  const n = [[60, 300], [220, 120], [400, 220], [300, 400], [480, 420], [150, 470]];
  const e = [[0, 1], [1, 2], [2, 3], [3, 0], [2, 4], [3, 4], [0, 5], [5, 3]];
  const cols = [C.blue, '#FFB938', '#5FD39A', '#FF8A80', '#8FA8FF', '#C8A2FF'];
  return (
    <svg width={540} height={540} viewBox="0 0 540 540">
      {e.map(([a, b], i) => (
        <line key={i} x1={n[a][0]} y1={n[a][1]} x2={n[b][0]} y2={n[b][1]} stroke={PALE} strokeWidth={7} opacity={0.6} />
      ))}
      {n.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={38} fill={cols[i]} stroke={INK} strokeWidth={8} />
      ))}
    </svg>
  );
};

/** Sorted response-time bars with a red tail, for latency-themed thumbnails. */
const TailBars: React.FC = () => {
  const vals = Array.from({length: 18}, (_, i) => 30 + i * 6 + (i >= 13 ? Math.pow(i - 12, 2.3) * 14 : 0));
  const max = Math.max(...vals);
  return (
    <div style={{display: 'flex', alignItems: 'flex-end', gap: 8, height: 400}}>
      {vals.map((v, i) => (
        <div key={i} style={{width: 18, height: (v / max) * 400, borderRadius: 4, backgroundColor: i === 16 ? '#FF6B5E' : i >= 13 ? '#E98A84' : '#5B6172'}} />
      ))}
    </div>
  );
};

/** 1280×720 thumbnail template. */
// Long accent words used to run into the art: shrink the accent to fit the text column (≈0.6 em per wide capital).
const accentSize = (accent: string, width: number) => Math.min(150, Math.floor(width / (0.6 * Math.max(...accent.split(/\s+/).map((w) => w.length)))));
const ART_SCALE = 0.8;
export const Thumbnail: React.FC<ThumbProps> = ({book, kicker, accent, art = 'seesaw', hindi = false}) => (
  <AbsoluteFill style={{backgroundColor: INK, fontFamily: BODY}}>
    <Dots opacity={0.07} />
    <div
      style={{
        position: 'absolute',
        left: 60,
        top: 52,
        fontFamily: MONO,
        fontWeight: 600,
        fontSize: 30,
        color: '#fff',
        backgroundColor: C.blue,
        padding: '8px 20px',
        borderRadius: 12,
        letterSpacing: 2,
      }}
    >
      {book}
    </div>
    {hindi ? (
      <div
        style={{
          position: 'absolute',
          right: 50,
          top: 44,
          fontWeight: 700,
          fontSize: 46,
          color: INK,
          backgroundColor: '#FFB938',
          padding: '4px 26px 10px',
          borderRadius: 14,
          transform: 'rotate(2deg)',
          boxShadow: '0 10px 30px rgba(0,0,0,0.35)',
        }}
      >
        हिंदी में
      </div>
    ) : null}
    <div style={{position: 'absolute', left: 60, top: 160, width: 720}}>
      <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 70, color: '#fff', lineHeight: 1.02}}>{kicker}</div>
      <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: accentSize(accent, 720), color: '#FFB938', lineHeight: 0.95, letterSpacing: -4, marginTop: 6}}>
        {accent}
      </div>
    </div>
    {art === 'versions' ? (
      <div style={{position: 'absolute', right: 50, top: 150, transform: `scale(${ART_SCALE})`, transformOrigin: 'top right'}}>
        <VersionsArt />
      </div>
    ) : art === 'tree' ? (
      <div style={{position: 'absolute', right: 40, top: 170, transform: `scale(${ART_SCALE})`, transformOrigin: 'top right'}}>
        <TreeArt />
      </div>
    ) : art === 'graph' ? (
      <div style={{position: 'absolute', right: 40, top: 130, transform: `scale(${ART_SCALE})`, transformOrigin: 'top right'}}>
        <GraphArt />
      </div>
    ) : art === 'bars' ? (
      <div style={{position: 'absolute', right: 70, top: 230}}>
        <TailBars />
      </div>
    ) : (
      <div style={{position: 'absolute', right: 30, top: 340}}>
        <Seesaw tilt={-11} size={440} color={PALE} />
      </div>
    )}
    <div style={{position: 'absolute', left: 60, bottom: 44, display: 'flex', alignItems: 'center', gap: 16}}>
      <LogoMark size={64} />
      <div style={{fontFamily: HEAD, fontWeight: 700, fontSize: 32, color: '#C8CCD8'}}>{CHANNEL}</div>
    </div>
  </AbsoluteFill>
);

export const STING_FRAMES = 75;

/** ~2.5 s brand sting placed after the hook. */
export const IntroSting: React.FC = () => {
  const frame = useCurrentFrame();
  const grow = interpolate(frame, [0, 40], [0, 1], clamp);
  const text = interpolate(frame, [22, 42], [0, 1], {...clamp, easing: ease});
  const tag = interpolate(frame, [36, 54], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill style={{backgroundColor: INK, alignItems: 'center', justifyContent: 'center', fontFamily: BODY}}>
      <Dots />
      <div style={{display: 'flex', alignItems: 'center', gap: 50}}>
        <LogoMark size={300} grow={grow} />
        <div style={{opacity: text, transform: `translateX(${(1 - text) * -30}px)`}}>
          <Wordmark size={96} />
          <div style={{fontSize: 44, color: '#C8CCD8', marginTop: 20, opacity: tag}}>{TAGLINE}</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const END_FRAMES = 300;

/** 10 s end screen with space for YouTube's end-screen elements (video on the left, subscribe on the right). */
export type EndProps = {nextLabel?: string; nextTitle?: string};

export const EndScreen: React.FC<EndProps> = ({nextLabel = 'UP NEXT · CHAPTER 2', nextTitle = 'Fast, reliable, scalable?'}) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [0, 24], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill style={{backgroundColor: INK, fontFamily: BODY, color: '#fff'}}>
      <Dots />
      <div style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', opacity: p}}>
        <Wordmark size={84} />
        <div style={{fontSize: 42, color: '#C8CCD8', marginTop: 18}}>{TAGLINE}</div>
      </div>
      {/* Video element slot: 16:9 */}
      <div
        style={{
          position: 'absolute',
          left: 170,
          top: 420,
          width: 880,
          height: 495,
          borderRadius: 24,
          border: `4px dashed rgba(233,236,245,0.35)`,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: p,
        }}
      >
        <div style={{fontFamily: MONO, fontSize: 32, color: SKY, letterSpacing: 3}}>{nextLabel}</div>
        <div style={{fontFamily: HEAD, fontSize: 60, fontWeight: 700, marginTop: 14}}>{nextTitle}</div>
      </div>
      {/* Subscribe element slot: circle */}
      <div style={{position: 'absolute', left: 1230, top: 470, width: 400, height: 400, opacity: p}}>
        <div
          style={{
            width: 400,
            height: 400,
            borderRadius: 200,
            backgroundColor: '#1C2130',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: `0 0 0 ${8 + Math.sin(frame / 10) * 4}px rgba(35,80,216,0.45)`,
          }}
        >
          <LogoMark size={300} />
        </div>
        <div style={{fontFamily: HEAD, fontSize: 46, fontWeight: 700, textAlign: 'center', marginTop: 26}}>Subscribe</div>
      </div>
    </AbsoluteFill>
  );
};
