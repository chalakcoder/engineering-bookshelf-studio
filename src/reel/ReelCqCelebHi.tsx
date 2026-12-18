import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {MONO} from '../common';
import data from '../reel-cq-celeb-hi.json';
import {AMBER, BLUE, Badge, Big, CARD, Count, DIM, GREEN, INK, LINE, Mono, PALE, Pop, RED, RuleCard, RuleHead, Stagger, bump, clamp, createReel, prog, springAt, wiggle} from './kit';

/** Curiosity reel · DDIA Ch7 · One celebrity post, 10 lakh likes: hot spots and splitting the hot key (Hinglish audio, English visuals). */
const R = createReel(data);
const {at, segFrom, Segment} = R;
export const REELCQ_CELEB_FRAMES = R.FRAMES;

// ---------- shared shard row ----------
const COL_W = 200;
const COL_GAP = 26;
const colX = (i: number) => i * (COL_W + COL_GAP);
const colMid = (i: number) => colX(i) + COL_W / 2;
/** Deterministic pseudo-random 0..1. */
const rnd = (k: number) => {
  const x = Math.sin(k * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** One shard box with an optional load bar at the bottom. Position/size can be animated by the caller. */
const ShardBox: React.FC<{i: number; top: number; h: number; left?: number; width?: number; show: number; load?: number; hot?: number; dim?: number; labelO?: number; children?: React.ReactNode}> = ({i, top, h, left, width = COL_W, show, load, hot = 0, dim = 0, labelO = 1, children}) => {
  const frame = useCurrentFrame();
  const s = springAt(frame, show, 12);
  const shake = hot > 0.5 ? Math.sin(frame * 1.9) * 7 * hot : 0;
  const lc = load === undefined ? GREEN : load > 0.75 ? RED : load > 0.5 ? AMBER : GREEN;
  const border = hot > 0.5 ? RED : BLUE;
  return (
    <div
      style={{
        position: 'absolute',
        left: left ?? colX(i),
        top,
        width,
        height: h,
        boxSizing: 'border-box',
        borderRadius: 24,
        border: `5px solid ${border}`,
        backgroundColor: CARD,
        overflow: 'hidden',
        opacity: Math.min(1, s * 1.4) * (1 - 0.55 * dim),
        transform: `translateY(${(1 - s) * 40}px) translateX(${shake}px)`,
        boxShadow: hot > 0 ? `0 0 ${50 * hot}px ${RED}aa` : undefined,
      }}
    >
      <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 30, color: hot > 0.5 ? RED : PALE, textAlign: 'center', marginTop: 14, opacity: labelO}}>Shard {i}</div>
      <div style={{position: 'absolute', left: 12, right: 12, top: 60, bottom: load === undefined ? 12 : 64}}>{children}</div>
      {load === undefined ? null : (
        <div style={{position: 'absolute', left: 18, right: 18, bottom: 18, height: 30, borderRadius: 10, backgroundColor: '#0B0E15', border: `2px solid ${LINE}`, overflow: 'hidden'}}>
          <div style={{width: `${Math.max(0, Math.min(1, load)) * 100}%`, height: '100%', backgroundColor: lc, borderRadius: 8}} />
        </div>
      )}
    </div>
  );
};

/** Small post chip (mono). */
const PostChip: React.FC<{id: string; color?: string; size?: number; glow?: number; style?: React.CSSProperties}> = ({id, color = BLUE, size = 30, glow = 0, style}) => (
  <div style={{fontFamily: MONO, fontWeight: 600, fontSize: size, backgroundColor: color, color: INK, borderRadius: 12, padding: '6px 0', textAlign: 'center', boxShadow: glow ? `0 0 ${36 * glow}px ${color}` : undefined, ...style}}>{id}</div>
);

// ---------- 1. Hook: the celebrity post ----------
const Hearts: React.FC<{from: number}> = ({from}) => {
  const frame = useCurrentFrame();
  if (frame < from) return null;
  return (
    <>
      {Array.from({length: 18}, (_, k) => {
        const P = 50;
        const t = frame - from - k * 4;
        if (t < 0) return null;
        const u = (t % P) / P;
        const x = 60 + rnd(k) * 740 + Math.sin(u * 6 + k) * 20;
        const y = 330 - u * 330;
        return (
          <div key={k} style={{position: 'absolute', left: x, top: y, fontSize: 36 + rnd(k + 9) * 30, opacity: Math.sin(u * Math.PI), transform: `scale(${0.6 + 0.6 * u})`}}>
            ❤️
          </div>
        );
      })}
    </>
  );
};
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const race0 = 68;
  const race1 = at('likes।') + 10;
  const app = at('App');
  const eng = at('engineers');
  const dread = at('डरावना');
  const why = at('क्यों');
  const secs = Math.round(interpolate(frame, [race0, race1], [0, 60], clamp));
  const done = frame >= race1;
  return (
    <Segment n={1}>
      <div style={{position: 'absolute', left: 80, top: 290, width: 880}}>
        <Pop at={at('photo') - 10}>
          <div style={{backgroundColor: CARD, borderRadius: 34, border: `4px solid ${LINE}`, padding: 24}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 20, height: 96}}>
              <div style={{width: 88, height: 88, borderRadius: 44, background: `linear-gradient(135deg, ${AMBER}, ${RED})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 48}}>🏏</div>
              <Big size={46}>Star cricketer</Big>
              <div style={{width: 46, height: 46, borderRadius: 23, backgroundColor: BLUE, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <Big size={30} color={INK}>
                  ✓
                </Big>
              </div>
              <Mono size={28} style={{marginLeft: 'auto'}}>
                just now
              </Mono>
            </div>
            <div style={{position: 'relative', height: 330, marginTop: 18, borderRadius: 24, overflow: 'hidden', background: 'linear-gradient(180deg, #1E2C55 0%, #34508F 55%, #2E7A4E 56%, #24603D 100%)'}}>
              <div style={{position: 'absolute', left: 0, right: 0, top: 150, height: 180, borderRadius: '50% 50% 0 0', backgroundColor: '#3C9460', opacity: 0.6}} />
              <div style={{position: 'absolute', left: 80, top: 40, fontSize: 46, opacity: 0.8}}>💡</div>
              <div style={{position: 'absolute', right: 80, top: 40, fontSize: 46, opacity: 0.8}}>💡</div>
              <div style={{position: 'absolute', left: 0, right: 0, top: 70, textAlign: 'center', fontSize: 170}}>🏆</div>
              <Hearts from={race0} />
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: 18, height: 110, marginTop: 10}}>
              <div style={{fontSize: 64, transform: `scale(${1 + 0.25 * Math.abs(Math.sin(frame / 3)) * (frame >= race0 && !done ? 1 : 0)})`}}>❤️</div>
              <Big size={80} font={MONO} color={done ? RED : '#fff'} style={{transform: `scale(${1 + 0.12 * bump(frame, race1 - 4, 16)})`, transformOrigin: 'left'}}>
                <Count to={1000000} at={race0} len={race1 - race0} />
              </Big>
              <div style={{marginLeft: 'auto', backgroundColor: done ? RED : '#242A3B', borderRadius: 999, padding: '10px 24px', display: 'flex', alignItems: 'center', gap: 10}}>
                <div style={{fontSize: 36}}>⏱</div>
                <Big size={44} font={MONO} color={done ? INK : PALE}>
                  {secs >= 60 ? '1 min' : `0:${String(secs).padStart(2, '0')}`}
                </Big>
              </div>
            </div>
          </div>
        </Pop>
        <Pop at={app} style={{marginTop: 30}}>
          <Mono size={36} color={GREEN}>
            ✓ App fine for everyone else
          </Mono>
        </Pop>
        <Big size={76} style={{marginTop: 24, transform: `rotate(${wiggle(frame, dread, 2, 20)}deg)`, transformOrigin: 'left'}}>
          <Stagger text="Engineers dread this." at={eng} gap={4} color={(w) => (w === 'dread' ? RED : undefined)} />
        </Big>
        <Big size={120} color={AMBER} style={{marginTop: 10}}>
          <Stagger text="Why?" at={why} />
        </Big>
      </div>
    </Segment>
  );
};

// ---------- 2. Sharding: one DB splits, posts routed by ID ----------
const ROUTE: {id: string; to: number}[] = [
  {id: 'post_123', to: 1},
  {id: 'post_88', to: 0},
  {id: 'post_42', to: 3},
  {id: 'post_7', to: 2},
];
const Sharding: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(2);
  const machine = at('machine', 2);
  const split = at('टुकड़ों', 2);
  const shards = at('shards', 2);
  const post = at('post', 2);
  const id = at('ID', 2);
  const p = prog(frame, split, 22);
  const SH_TOP = 650;
  const SH_H = 300;
  return (
    <Segment n={2}>
      <div style={{position: 'absolute', left: 80, top: 0, width: 880, height: 1920}}>
        <Pop at={a + 4} style={{position: 'absolute', top: 290}}>
          <Mono color={BLUE}>SHARDING</Mono>
        </Pop>
        <Pop at={a + 6} style={{position: 'absolute', top: 340}}>
          <Big size={70}>
            Too much data for <span style={{color: frame >= machine ? RED : '#fff'}}>one machine</span>
          </Big>
        </Pop>
        {/* the four shard boxes start stacked as one database, then slide apart */}
        {[0, 1, 2, 3].map((i) => (
          <ShardBox key={i} i={i} top={SH_TOP} h={SH_H} show={a + 8} left={interpolate(p, [0, 1], [0, colX(i)])} width={interpolate(p, [0, 1], [880, COL_W])} labelO={p} />
        ))}
        <div style={{position: 'absolute', left: 0, width: 880, top: SH_TOP + 90, textAlign: 'center', opacity: (1 - p * 3) * prog(frame, a + 8, 10), transform: `rotate(${wiggle(frame, machine, 2, 20)}deg)`}}>
          <div style={{fontSize: 80}}>🗄️</div>
          <Big size={52} color={PALE}>
            ONE BIG DATABASE
          </Big>
        </div>
        {/* posts appear above, then drop into their shard by ID */}
        {ROUTE.map((r, k) => {
          const show = post + k * 4;
          const s = springAt(frame, show, 12);
          const m = prog(frame, id + k * 6, 20);
          const x = interpolate(m, [0, 1], [colX(k), colX(r.to)]);
          const y = interpolate(m, [0, 1], [530, SH_TOP + 80 + k * 0]) - Math.sin(m * Math.PI) * 40;
          return (
            <div key={r.id} style={{position: 'absolute', left: x + 10, top: y, width: COL_W - 20, opacity: Math.min(1, s * 1.5), transform: `scale(${0.6 + 0.4 * s})`, zIndex: 2}}>
              <PostChip id={r.id} color={m >= 1 ? GREEN : AMBER} />
            </div>
          );
        })}
        <div style={{position: 'absolute', top: SH_TOP + SH_H + 50, left: 0, width: 880}}>
          <Pop at={shards}>
            <Big size={64}>
              Data split into <span style={{color: BLUE}}>shards</span>
            </Big>
          </Pop>
          <Pop at={id} style={{marginTop: 14}}>
            <Big size={60} color={AMBER}>
              → routed by post ID
            </Big>
          </Pop>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 3. Normal day: likes everywhere, even load ----------
const DAY_POSTS = [
  ['post_88', 'post_12', 'post_904'],
  ['post_123', 'post_57', 'post_61'],
  ['post_7', 'post_310', 'post_29'],
  ['post_42', 'post_75', 'post_506'],
];
/** Hearts falling into the given columns from a strip above the shards. */
const Rain: React.FC<{from: number; top: number; h: number; cols: number[]; n?: number; period?: number; converge?: number; until?: number}> = ({from, top, h, cols, n = 16, period = 36, converge, until}) => {
  const frame = useCurrentFrame();
  if (frame < from || (until !== undefined && frame > until)) return null;
  return (
    <div style={{position: 'absolute', left: 0, top, width: 880, height: h, overflow: 'hidden'}}>
      {Array.from({length: n}, (_, k) => {
        const t = frame - from - (k * period) / n;
        if (t < 0) return null;
        const u = (t % period) / period;
        const target = converge !== undefined ? colMid(converge) : colMid(cols[k % cols.length]) + (rnd(k) - 0.5) * 120;
        const x0 = converge !== undefined ? 20 + rnd(k + 3) * 840 : target;
        const x = interpolate(u, [0, 1], [x0, target]);
        return (
          <div key={k} style={{position: 'absolute', left: x - 16, top: u * (h + 10) - 30, fontSize: 30, opacity: Math.min(1, u * 4)}}>
            ❤️
          </div>
        );
      })}
    </div>
  );
};
const NormalDay: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(3);
  const likes = at('likes', 3);
  const each = at('shard', 3);
  const load = at('Load', 3);
  const SH_TOP = 600;
  const lv = (i: number) => (0.32 + 0.05 * Math.sin(frame / 7 + i * 1.7)) * prog(frame, each, 20);
  return (
    <Segment n={3}>
      <div style={{position: 'absolute', left: 80, top: 0, width: 880, height: 1920}}>
        <Pop at={a + 4} style={{position: 'absolute', top: 290}}>
          <Mono color={GREEN}>A NORMAL DAY</Mono>
        </Pop>
        <div style={{position: 'absolute', top: 340, width: 880}}>
          <Big size={66}>
            <Stagger text="Likes spread over thousands of posts" at={likes} gap={3} color={(w) => (w === 'thousands' ? GREEN : undefined)} />
          </Big>
        </div>
        <Rain from={likes} top={500} h={110} cols={[0, 1, 2, 3]} n={16} period={32} />
        {[0, 1, 2, 3].map((i) => (
          <ShardBox key={i} i={i} top={SH_TOP} h={360} show={a + 4 + i * 3} load={lv(i)}>
            {DAY_POSTS[i].map((pid, k) => (
              <Pop key={pid} at={a + 8 + i * 3 + k * 3} style={{marginBottom: 12}}>
                <PostChip id={pid} size={27} color={BLUE} glow={bump(frame, likes + i * 4 + k * 9, 14)} />
              </Pop>
            ))}
          </ShardBox>
        ))}
        <div style={{position: 'absolute', top: 1000, left: 0}}>
          <Pop at={each}>
            <Big size={54} color={PALE}>
              A little work on every shard
            </Big>
          </Pop>
          <div style={{marginTop: 30}}>
            <Badge at={load} color={GREEN} size={62}>
              Load: even ✓
            </Badge>
          </div>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 4. Hot spot: one post, one shard on fire ----------
const HotSpot: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(4);
  const celeb = at('celebrity', 4);
  const oneId = at('ID', 4);
  const oneShard = at('shard', 4);
  const flood = at('दस', 4);
  const all = at('सारे', 4);
  const idle = at('खाली', 4);
  const burn = at('जल', 4);
  const hot = at('hot', 4);
  const SH_TOP = 620;
  const heat = prog(frame, flood, 50);
  const hotLoad = interpolate(heat, [0, 1], [0.34, 1]);
  const idleP = prog(frame, idle, 16);
  const calm = (i: number) => (0.32 + 0.04 * Math.sin(frame / 7 + i * 1.7)) * (1 - 0.8 * idleP);
  return (
    <Segment n={4}>
      <div style={{position: 'absolute', left: 80, top: 0, width: 880, height: 1920}}>
        <Pop at={a + 4} style={{position: 'absolute', top: 290}}>
          <Mono color={AMBER}>THE CELEBRITY POST</Mono>
        </Pop>
        <div style={{position: 'absolute', top: 345, width: 880, display: 'flex', alignItems: 'center', gap: 18, whiteSpace: 'nowrap'}}>
          <Pop at={celeb}>
            <PostChip id="post_7 ⭐" color={AMBER} size={40} style={{padding: '8px 20px'}} glow={bump(frame, celeb, 20)} />
          </Pop>
          <Pop at={oneId}>
            <Big size={52}>→ one ID</Big>
          </Pop>
          <Pop at={oneShard}>
            <Big size={52} color={AMBER}>
              → one shard
            </Big>
          </Pop>
        </div>
        <Rain from={flood} top={450} h={170} cols={[2]} n={34} period={24} converge={2} />
        {[0, 1, 2, 3].map((i) =>
          i === 2 ? (
            <ShardBox key={i} i={i} top={SH_TOP} h={360} show={a + 4} load={hotLoad} hot={prog(frame, all, 12)}>
              <PostChip id="post_7 ⭐" size={27} color={AMBER} glow={bump(frame, oneShard, 24) + (frame >= flood ? 0.4 : 0)} />
              {frame >= burn ? (
                <div style={{textAlign: 'center', fontSize: 90, marginTop: 30, transform: `scale(${springAt(frame, burn, 9) * (1 + 0.08 * Math.sin(frame / 2))})`}}>🔥</div>
              ) : null}
            </ShardBox>
          ) : (
            <ShardBox key={i} i={i} top={SH_TOP} h={360} show={a + 4 + i * 2} load={calm(i)} dim={idleP}>
              <PostChip id={DAY_POSTS[i][0]} size={27} color={BLUE} />
              {idleP > 0 ? <div style={{textAlign: 'center', marginTop: 40, opacity: idleP, fontFamily: MONO, fontSize: 32, color: DIM, fontWeight: 600}}>💤 idle</div> : null}
            </ShardBox>
          ),
        )}
        <div style={{position: 'absolute', top: 1015, left: 0, width: 880}}>
          <Pop at={flood}>
            <Big size={58} style={{whiteSpace: 'nowrap'}}>
              ❤️ <Count to={1000000} at={flood} len={40} style={{fontFamily: MONO, color: RED}} /> likes → Shard 2
            </Big>
          </Pop>
          <div style={{marginTop: 34}}>
            <Badge at={hot} color={RED} size={80}>
              HOT SPOT 🔥
            </Badge>
          </div>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 5. The fix: split the hot key ----------
const Fix: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(5);
  const key = at('key', 5);
  const split = at('तोड़ो', 5);
  const hundred = at('सौ', 5);
  const spread = at('shards', 5);
  const read = at('पढ़ते', 5);
  const sum = at('जोड़', 5);
  const writes = at('Writes', 5);
  const sp = prog(frame, split, 16);
  const SH_TOP = 600;
  const SH_H = 310;
  const fill = prog(frame, spread + 10, 24);
  return (
    <Segment n={5}>
      <div style={{position: 'absolute', left: 80, top: 0, width: 880, height: 1920}}>
        <Pop at={a + 4} style={{position: 'absolute', top: 290}}>
          <Mono color={GREEN}>THE FIX</Mono>
        </Pop>
        <div style={{position: 'absolute', top: 340, width: 880}}>
          <Big size={72}>
            <Stagger text="Split the hot key" at={key} gap={4} color={(w) => (w === 'hot' || w === 'key' ? RED : w === 'Split' ? GREEN : undefined)} />
          </Big>
        </div>
        {/* one hot counter... */}
        <div style={{position: 'absolute', top: 460, left: 0, width: 880, opacity: 1 - sp, transform: `scale(${1 + 0.1 * sp}) rotate(${wiggle(frame, key, 2, 16)}deg)`}}>
          <Pop at={a + 6}>
            <PostChip id="likes:post_7 = 10,00,000" color={RED} size={44} style={{padding: '12px 0'}} />
          </Pop>
        </div>
        {/* ...becomes many counters that drop into different shards */}
        {[0, 1, 2, 3].map((k) => {
          const s = springAt(frame, split + k * 3, 12);
          const m = prog(frame, spread + k * 4, 18);
          const y = interpolate(m, [0, 1], [460, SH_TOP + 70]);
          return (
            <div key={k} style={{position: 'absolute', left: colX(k) + 6, top: y, width: COL_W - 12, opacity: Math.min(1, s * 1.5) * (1 - prog(frame, spread + k * 4 + 18, 6)), transform: `scale(${0.6 + 0.4 * s})`, zIndex: 2}}>
              <PostChip id={`post_7#${k}`} color={AMBER} size={28} />
            </div>
          );
        })}
        <Pop at={hundred} style={{position: 'absolute', top: 530, right: 0}}>
          <Mono size={34} color={AMBER}>
            … up to post_7#99 · 100 counters
          </Mono>
        </Pop>
        {[0, 1, 2, 3].map((i) => (
          <ShardBox key={i} i={i} top={SH_TOP} h={SH_H} show={a + 4 + i * 2} load={0.4 * fill + 0.03 * Math.sin(frame / 6 + i)}>
            {[i, i + 4, i + 8].map((c, k) => (
              <div key={c} style={{opacity: prog(frame, spread + i * 4 + 16 + k * 4, 6), marginBottom: 8}}>
                <PostChip id={`#${c}`} size={26} color={AMBER} style={{padding: '3px 0'}} />
              </div>
            ))}
            <div style={{opacity: prog(frame, spread + i * 4 + 30, 6), textAlign: 'center', fontFamily: MONO, fontSize: 26, color: AMBER, fontWeight: 600}}>… 25 ❤</div>
          </ShardBox>
        ))}
        <div style={{position: 'absolute', top: SH_TOP + SH_H + 40, left: 0, width: 880}}>
          <Pop at={read}>
            <div style={{backgroundColor: CARD, border: `5px solid ${GREEN}`, borderRadius: 26, padding: '20px 30px', display: 'flex', alignItems: 'center', gap: 24, boxShadow: `0 0 ${40 * bump(frame, sum, 24)}px ${GREEN}88`}}>
              <div style={{fontSize: 60}}>📖</div>
              <div>
                <Mono size={30} color={DIM}>
                  READ = ADD ALL 100
                </Mono>
                <Big size={68} font={MONO} color={GREEN} style={{marginTop: 4}}>
                  Σ = <Count to={1000000} at={sum} len={22} />
                </Big>
              </div>
            </div>
          </Pop>
          <div style={{marginTop: 30}}>
            <Badge at={writes} color={GREEN} size={58}>
              Writes spread out ✓
            </Badge>
          </div>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 6. Takeaway ----------
const Takeaway: React.FC = () => {
  const frame = useCurrentFrame();
  const a = segFrom(6);
  const celeb = at('celebrity', 6);
  return (
    <Segment n={6}>
      <div style={{position: 'absolute', left: 80, top: 290, width: 880, display: 'flex', flexDirection: 'column', gap: 36}}>
        <div style={{display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between'}}>
          <RuleHead at={a + 4} text="TAKEAWAY" />
          <Pop at={at('chapter', 6)}>
            <Mono size={30} color={DIM}>
              DDIA · Chapter 7
            </Mono>
          </Pop>
        </div>
        <RuleCard at={at('data', 6)} label="Spreading data" pick="isn't enough" color={RED} pickSize={72} />
        <RuleCard at={at('load', 6)} label="Also needed" pick="Spread the load too" color={GREEN} pickSize={64} from="right" />
        <Pop at={celeb} style={{marginTop: 20}}>
          <div style={{border: `4px solid ${AMBER}`, borderRadius: 30, padding: '28px 34px', backgroundColor: CARD, boxShadow: `0 0 ${40 * bump(frame, celeb + 4, 26)}px ${AMBER}77`}}>
            <Big size={72}>
              Every system has a <span style={{color: AMBER}}>celebrity</span> ⭐
            </Big>
          </div>
        </Pop>
      </div>
    </Segment>
  );
};

export const ReelCqCelebHi: React.FC = () => (
  <R.Shell series="DDIA · CHAPTER 7" cq="celeb" glow={[AMBER, BLUE, GREEN, RED, GREEN, AMBER, AMBER]}>
    <Hook />
    <Sharding />
    <NormalDay />
    <HotSpot />
    <Fix />
    <Takeaway />
    <R.Cta n={7} ask="Whose post would be the biggest hot spot?" />
  </R.Shell>
);
