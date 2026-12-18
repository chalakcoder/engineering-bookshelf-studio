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

/** Memory bar: fill 0..1+, red near full, small live jitter so it never sits still. */
const MemBar: React.FC<{v: number; label?: string; w?: number | string; h?: number; color?: string; jit?: number}> = ({v, label, w = '100%', h = 34, color = TE, jit = 0.015}) => {
  const frame = useCurrentFrame();
  const vv = Math.max(0, v + jit * Math.sin(frame / 5));
  const full = vv >= 0.9;
  return (
    <div style={{width: w}}>
      {label ? (
        <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontWeight: 700, fontSize: 24, color: full ? CR : INK}}>
          <span>{label}</span>
          <span>{Math.min(100, Math.round(vv * 100))}%</span>
        </div>
      ) : null}
      <div style={{height: h, borderRadius: 8, border: `2px solid ${INK}`, backgroundColor: TRACK, overflow: 'hidden', marginTop: label ? 4 : 0}}>
        <div style={{width: `${Math.min(100, vv * 100)}%`, height: '100%', backgroundColor: full ? CR : color, backgroundImage: full ? 'repeating-linear-gradient(45deg, rgba(255,255,255,0.25) 0 8px, transparent 8px 16px)' : undefined}} />
      </div>
    </div>
  );
};
