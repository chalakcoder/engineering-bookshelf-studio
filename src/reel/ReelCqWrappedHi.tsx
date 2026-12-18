import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {MONO} from '../common';
import data from '../reel-cq-wrapped-hi.json';
import {AMBER, BLUE, Badge, Big, CARD, Count, DIM, Frame, GREEN, INK, LINE, Mono, PALE, Pop, RED, RuleCard, RuleHead, Stagger, bump, createReel, prog, springAt, wiggle} from './kit';

/** Curiosity reel · DDIA Ch11 · How a "year in music" recap gets built: batch processing (Hinglish audio, English visuals). */
const R = createReel(data);
const {at, segFrom, Segment} = R;
export const REELCQ_WRAPPED_FRAMES = R.FRAMES;

const PINK = '#FF5F9E';
const STORY_BG = `linear-gradient(160deg, ${PINK} 0%, #8B5CF6 55%, ${AMBER} 100%)`;

// ---------- 1. Hook ----------
/** Generic colourful year-in-music story card inside a phone. */
const StoryPhone: React.FC<{start: number; song: number; artist: number; mins: number; ghost?: boolean}> = ({start, song, artist, mins, ghost}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{width: 500, height: 690, boxSizing: 'border-box', borderRadius: 64, border: '10px solid #2A2F3F', backgroundColor: '#000', padding: 10, boxShadow: ghost ? undefined : `0 0 ${50 + 30 * bump(frame, mins + 30, 30)}px ${PINK}55`}}>
      <div style={{width: '100%', height: '100%', borderRadius: 46, background: STORY_BG, padding: '26px 30px', boxSizing: 'border-box', overflow: 'hidden', position: 'relative'}}>
        <div style={{display: 'flex', gap: 8}}>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} style={{flex: 1, height: 7, borderRadius: 4, backgroundColor: 'rgba(255,255,255,0.35)', overflow: 'hidden'}}>
              <div style={{height: '100%', width: `${100 * prog(frame, start + i * 110, 110)}%`, backgroundColor: '#fff'}} />
            </div>
          ))}
        </div>
        <Mono size={28} color="#fff" style={{marginTop: 26}}>
          YOUR YEAR IN MUSIC
        </Mono>
        <Big size={96} color="#fff" style={{marginTop: 4}}>
          2026
        </Big>
        {ghost ? null : (
          <>
            <Pop at={song} from="left" style={{marginTop: 22}}>
              <div style={{backgroundColor: 'rgba(15,18,26,0.82)', borderRadius: 24, padding: '14px 22px', transform: `rotate(${wiggle(frame, song + 4, 4)}deg)`}}>
                <Mono size={24} color={PINK}>
                  TOP SONG
                </Mono>
                <Big size={52}>🎵 Song A</Big>
              </div>
            </Pop>
            <Pop at={artist} from="right" style={{marginTop: 16}}>
              <div style={{backgroundColor: 'rgba(15,18,26,0.82)', borderRadius: 24, padding: '14px 22px', transform: `rotate(${wiggle(frame, artist + 4, 4)}deg)`}}>
                <Mono size={24} color={AMBER}>
                  TOP ARTIST
                </Mono>
                <Big size={52}>🎤 Artist X</Big>
              </div>
            </Pop>
            <Pop at={mins} style={{marginTop: 20}}>
              <Big size={84} color="#fff" style={{textShadow: `0 0 ${30 * bump(frame, mins + 30, 30)}px #fff`}}>
                <Count to={48210} at={mins} len={36} />
              </Big>
              <Mono size={30} color="#fff">
                MINUTES LISTENED
              </Mono>
            </Pop>
          </>
        )}
      </div>
    </div>
  );
};

const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const start = at('stories');
  const crores = at('करोड़ों');
  const fan = springAt(frame, crores, 13);
  return (
    <Segment n={1}>
      <div style={{position: 'absolute', left: 80, top: 280, width: 880}}>
        <Pop at={at('Spotify')}>
          <div style={{textAlign: 'center'}}>
            <Mono size={32} color={PINK}>
              DECEMBER · “SPOTIFY WRAPPED” SEASON
            </Mono>
          </div>
        </Pop>
        <div style={{position: 'relative', height: 690, marginTop: 24}}>
          {[-1, 1].map((d) => (
            <div key={d} style={{position: 'absolute', left: 190, top: 0, opacity: 0.55 * fan, transform: `translateX(${d * 210 * fan}px) rotate(${d * 9 * fan}deg) scale(0.8)`}}>
              <StoryPhone start={start} song={0} artist={0} mins={0} ghost />
            </div>
          ))}
          <Pop at={start} style={{position: 'absolute', left: 190, top: 0}}>
            <StoryPhone start={start} song={at('songs')} artist={at('artist')} mins={at('हज़ार')} />
          </Pop>
        </div>
        <div style={{marginTop: 36, textAlign: 'center'}}>
          <Big size={70}>
            <Stagger text="For crores of users," at={crores} color={(w) => (w === 'crores' ? AMBER : undefined)} />
          </Big>
          <Big size={70} style={{marginTop: 6}}>
            <Stagger text="all at once?" at={at('साथ')} color={(w) => (w === 'once?' ? PINK : undefined)} />
          </Big>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 2. Every play is logged ----------
const logLine = (i: number) => {
  if (i === 0) return {u: 'user_81', s: 'song_204', d: '3:12'};
  const u = (i * 37 + 81) % 97;
  const s = (i * 53 + 204) % 613;
  const sec = 90 + ((i * 71) % 180);
  return {u: `user_${u}`, s: `song_${s}`, d: `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`};
};

const Logged: React.FC = () => {
  const frame = useCurrentFrame();
  const first = at('line', 2);
  const fast = at('पूरे', 2);
  const who = at('user,', 2);
  const what = at('गाना,', 2);
  const long = at('कितनी', 2);
  const year = at('साल', 2);
  const billions = at('अरबों', 2);
  const slow = (Math.min(frame, fast) - first) / 14;
  const n = frame < first ? 0 : 1 + Math.floor(slow) + (frame > fast ? Math.floor((frame - fast) / 3) : 0);
  const VIS = 7;
  const lo = Math.max(0, n - VIS);
  const latest = frame < fast ? first + Math.floor(slow) * 14 : fast + Math.floor((frame - fast) / 3) * 3;
  const linesSoFar = Math.max(0, frame - year) * 23456789;
  const legend = [
    {t: 'who', c: BLUE, a: who},
    {t: 'which song', c: AMBER, a: what},
    {t: 'how long', c: GREEN, a: long},
  ];
  return (
    <Segment n={2}>
      <div style={{position: 'absolute', left: 80, top: 280, width: 880}}>
        <Big size={78}>
          <Stagger text="Every play ▶ one log line" at={segFrom(2) + 4} gap={3} color={(w) => (w === 'log' || w === 'line' ? AMBER : undefined)} />
        </Big>
        <Pop at={segFrom(2) + 14} style={{marginTop: 30}}>
          <Frame label="plays.log" color={LINE} height={470} style={{backgroundColor: '#0B0E15'}} glow={bump(frame, billions, 30)}>
            <div style={{position: 'relative', height: VIS * 54}}>
              {Array.from({length: n - lo}).map((_, k) => {
                const i = lo + k;
                const l = logLine(i);
                const isNew = i === n - 1;
                const p = isNew ? prog(frame, latest, 5) : 1;
                return (
                  <div key={i} style={{position: 'absolute', left: 0, right: 0, top: k * 54, height: 50, display: 'flex', alignItems: 'center', gap: 18, fontFamily: MONO, fontWeight: 600, fontSize: 38, opacity: p, transform: `translateX(${(1 - p) * -40}px)`, backgroundColor: isNew ? 'rgba(255,255,255,0.08)' : 'transparent', borderRadius: 10, paddingLeft: 12}}>
                    <span style={{color: frame >= who ? BLUE : PALE}}>{l.u}</span>
                    <span style={{color: DIM}}>·</span>
                    <span style={{color: frame >= what ? AMBER : PALE}}>{l.s}</span>
                    <span style={{color: DIM}}>·</span>
                    <span style={{color: frame >= long ? GREEN : PALE}}>{l.d}</span>
                  </div>
                );
              })}
            </div>
          </Frame>
        </Pop>
        <div style={{display: 'flex', gap: 20, marginTop: 24, height: 70}}>
          {legend.map((g) => (
            <Pop key={g.t} at={g.a}>
              <div style={{border: `4px solid ${g.c}`, borderRadius: 18, padding: '6px 22px', transform: `rotate(${wiggle(frame, g.a + 4, 4)}deg)`}}>
                <Mono size={34} color={g.c}>
                  {g.t}
                </Mono>
              </div>
            </Pop>
          ))}
        </div>
        <Pop at={year} style={{marginTop: 30}}>
          <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', backgroundColor: CARD, borderRadius: 24, padding: '16px 28px'}}>
            <Mono size={30}>LINES THIS YEAR</Mono>
            <Big size={60} color={PALE} style={{fontFamily: MONO}}>
              {linesSoFar.toLocaleString('en-IN')}
            </Big>
          </div>
        </Pop>
        <div style={{marginTop: 22, textAlign: 'center'}}>
          <Badge at={billions} color={AMBER} size={58}>
            BILLIONS of lines / year
          </Badge>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 3. Why not live ----------
const MONTHS = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
const WhyNotLive: React.FC = () => {
  const frame = useCurrentFrame();
  const play = at('play', 3);
  const live = at('live', 3);
  const costly = at('महँगा', 3);
  const needless = at('नहीं', 3);
  const wrapped = at('Wrapped', 3);
  const once = at('एक', 3);
  const batch = at('batch', 3);
  const dimA = frame >= wrapped ? 1 - 0.5 * prog(frame, wrapped, 12) : 1;
  return (
    <Segment n={3}>
      <div style={{position: 'absolute', left: 80, top: 280, width: 880}}>
        <Pop at={segFrom(3) + 4}>
          <Mono size={36} color={AMBER}>
            WHY NOT LIVE?
          </Mono>
          <Big size={70} style={{marginTop: 8}}>
            Keep the tally live?
          </Big>
        </Pop>
        <Pop at={segFrom(3) + 10} from="left" style={{marginTop: 30}}>
          <Frame label="OPTION A · UPDATE ON EVERY PLAY" color={RED} height={360} opacity={dimA} style={{backgroundColor: CARD}} glow={bump(frame, costly, 26)}>
            <div style={{display: 'flex', gap: 12, flexWrap: 'wrap', height: 150}}>
              {Array.from({length: 7}).map((_, i) => {
                const a = play + i * 6;
                return (
                  <Pop key={i} at={a}>
                    <div style={{width: 104, height: 140, borderRadius: 18, backgroundColor: '#0B0E15', border: `3px solid ${LINE}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6}}>
                      <div style={{fontSize: 40}}>▶</div>
                      <div style={{fontSize: 40, color: RED, opacity: prog(frame, Math.max(a, live), 6), transform: `rotate(${frame >= live ? (frame - live) * 14 : 0}deg)`}}>↻</div>
                    </div>
                  </Pop>
                );
              })}
            </div>
            <div style={{display: 'flex', gap: 20, marginTop: 22}}>
              <Badge at={costly} color={RED} size={50}>
                ✗ Costly
              </Badge>
              <Badge at={needless} color={RED} size={50}>
                ✗ Not needed
              </Badge>
            </div>
          </Frame>
        </Pop>
        <Pop at={wrapped} from="right" style={{marginTop: 36}}>
          <Frame label="OPTION B · ONCE A YEAR" color={GREEN} height={390} style={{backgroundColor: CARD}} glow={bump(frame, batch, 30)}>
            <Big size={54}>The recap comes once a year</Big>
            <div style={{display: 'flex', gap: 8, marginTop: 22}}>
              {MONTHS.map((m, i) => {
                const lit = i === 11 && frame >= once;
                return (
                  <div key={i} style={{flex: 1, height: 70, borderRadius: 12, backgroundColor: lit ? GREEN : '#0B0E15', border: `3px solid ${lit ? GREEN : LINE}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 30, color: lit ? INK : DIM, opacity: prog(frame, wrapped + i * 1.5, 6), transform: `scale(${1 + (lit ? 0.25 * bump(frame, once, 16) : 0)})`}}>
                    {m}
                  </div>
                );
              })}
            </div>
            <div style={{marginTop: 26}}>
              <Badge at={batch} color={GREEN} size={58}>
                ✓ One big batch
              </Badge>
            </div>
          </Frame>
        </Pop>
      </div>
    </Segment>
  );
};

// ---------- 4. Split the work ----------
const PARTIAL = [12, 5, 7, 3, 6, 4];
const Split: React.FC = () => {
  const frame = useCurrentFrame();
  const logAt = at('अरबों', 4);
  const cut = at('हज़ारों', 4);
  const machines = at('machines', 4);
  const send = at('बाँट', 4);
  const read = at('पढ़कर', 4);
  const count = at('गिनती', 4);
  const ask = at('इस', 4);
  const W = 880 / 6;
  return (
    <Segment n={4}>
      <div style={{position: 'absolute', left: 80, top: 280, width: 880}}>
        <Big size={84} color={AMBER}>
          <Stagger text="Batch processing" at={segFrom(4) + 4} />
        </Big>
        <div style={{position: 'relative', height: 650, marginTop: 30}}>
          <Pop at={logAt} style={{position: 'absolute', left: 0, top: 0}}>
            <Mono size={30} color={PALE}>
              plays.log · billions
            </Mono>
          </Pop>
          {PARTIAL.map((_, i) => {
            const col = i % 3;
            const row = Math.floor(i / 3);
            const mx = col * 303;
            const my = 140 + row * 260;
            return (
              <Pop key={i} at={machines + i * 2} style={{position: 'absolute', left: mx, top: my}}>
                <div style={{width: 273, height: 230, boxSizing: 'border-box', borderRadius: 22, border: `5px solid ${frame >= count ? GREEN : LINE}`, backgroundColor: CARD, padding: '12px 16px', transform: `translateY(${Math.sin(frame / 14 + i) * 3}px)`, boxShadow: `0 0 ${30 * bump(frame, count + i * 2, 24)}px ${GREEN}88`}}>
                  <Mono size={28}>🖥 machine {i + 1}</Mono>
                  <div style={{height: 52}} />
                  <div style={{height: 10, borderRadius: 5, backgroundColor: LINE, overflow: 'hidden', marginTop: 6}}>
                    <div style={{height: '100%', width: `${100 * prog(frame, read + i * 3, 24)}%`, backgroundColor: BLUE}} />
                  </div>
                  <div style={{marginTop: 12, opacity: prog(frame, count + i * 2, 8)}}>
                    <Mono size={24} color={PALE}>
                      u81 · s204
                    </Mono>
                    <Big size={46} color={GREEN}>
                      × <Count to={PARTIAL[i]} at={count + i * 2} len={14} />
                    </Big>
                  </div>
                </div>
              </Pop>
            );
          })}
          {PARTIAL.map((_, i) => {
            const col = i % 3;
            const row = Math.floor(i / 3);
            const gap = prog(frame, cut, 10) * 10;
            const s = springAt(frame, send + i * 3, 14);
            const x0 = i * W + gap / 2;
            const y0 = 50;
            const x1 = col * 303 + 16;
            const y1 = 140 + row * 260 + 58;
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: interpolate(s, [0, 1], [x0, x1]),
                  top: interpolate(s, [0, 1], [y0, y1]),
                  width: interpolate(s, [0, 1], [W - gap, 241]),
                  height: interpolate(s, [0, 1], [64, 40]),
                  borderRadius: 10,
                  opacity: prog(frame, logAt, 8),
                  backgroundColor: '#0B0E15',
                  border: `3px solid ${frame >= cut ? AMBER : DIM}`,
                  backgroundImage: `repeating-linear-gradient(180deg, ${PALE}55 0 3px, transparent 3px 9px)`,
                  backgroundSize: `100% 100%`,
                  boxSizing: 'border-box',
                }}
              />
            );
          })}
          <Pop at={cut} style={{position: 'absolute', right: 0, top: 0}}>
            <Mono size={30} color={AMBER}>
              ✂ split into chunks
            </Mono>
          </Pop>
        </div>
        <Pop at={machines + 14}>
          <Mono size={30} style={{textAlign: 'center'}}>
            … + thousands more machines
          </Mono>
        </Pop>
        <Pop at={ask} style={{marginTop: 26}}>
          <div style={{borderLeft: `12px solid ${GREEN}`, backgroundColor: CARD, borderRadius: 20, padding: '16px 26px'}}>
            <Big size={48}>
              How many times did <span style={{color: BLUE}}>this user</span> play <span style={{color: AMBER}}>this song</span>?
            </Big>
          </div>
        </Pop>
      </div>
    </Segment>
  );
};

// ---------- 5. Combine ----------
const SONGS = [
  {name: 'Song C', id: 'song_204', n: 37},
  {name: 'Song A', id: 'song_017', n: 52},
  {name: 'Song E', id: 'song_388', n: 18},
  {name: 'Song B', id: 'song_090', n: 44},
  {name: 'Song D', id: 'song_512', n: 29},
];
const RANK = [...SONGS].sort((a, b) => b.n - a.n).map((s) => s.id);
const Combine: React.FC = () => {
  const frame = useCurrentFrame();
  const same = at('same', 5);
  const gather = at('जगह', 5);
  const rowsAt = at('इकट्ठी', 5);
  const add = at('जोड़ी', 5);
  const sort = at('sort', 5);
  const top = at('Top', 5);
  const ready = at('तैयार', 5);
  const crores = at('करोड़ों', 5);
  const sorted = springAt(frame, sort + 4, 14);
  const ROW = 80;
  const BOX_Y = 120;
  const ROWS_Y = BOX_Y + 5 + 22 + 46;
  return (
    <Segment n={5}>
      <div style={{position: 'absolute', left: 80, top: 280, width: 880}}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 110}}>
          <Big size={90}>
            <Stagger text="Combine" at={segFrom(5) + 4} />
          </Big>
          <Badge at={top} color={GREEN} size={56}>
            TOP 5 {frame >= ready ? '✓' : ''}
          </Badge>
        </div>
        <Pop at={same}>
          <Mono size={32} color={PALE}>
            same user → <span style={{color: BLUE}}>one place</span>
          </Mono>
        </Pop>
        <div style={{position: 'relative', height: 690, marginTop: 24}}>
          <Pop at={same + 6} style={{position: 'absolute', left: 0, top: BOX_Y}}>
            <Frame label="user_81 · all counts" color={BLUE} height={500} style={{backgroundColor: CARD, width: 880}} glow={bump(frame, ready, 30)}>
              <div />
            </Frame>
          </Pop>
          {SONGS.map((s, u) => {
            const r = RANK.indexOf(s.id);
            const y = ROWS_Y + interpolate(sorted, [0, 1], [u * ROW, r * ROW]);
            const isMain = u === 0;
            return (
              <div key={s.id} style={{position: 'absolute', left: 32, top: y, width: 816, height: 68, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 18, backgroundColor: isMain ? 'rgba(255,185,56,0.12)' : '#0B0E15', borderRadius: 14, padding: '0 18px', opacity: isMain ? prog(frame, gather, 8) : prog(frame, rowsAt + u * 3, 8)}}>
                <div style={{width: 64, opacity: prog(frame, top, 8)}}>
                  <Big size={40} color={r === 0 ? AMBER : DIM}>
                    #{r + 1}
                  </Big>
                </div>
                <Big size={42}>{s.name}</Big>
                <Mono size={24}>{s.id}</Mono>
                <div style={{flex: 1}} />
                {isMain ? (
                  <Mono size={26} color={AMBER} style={{opacity: prog(frame, add, 8), letterSpacing: 0}}>
                    12+5+7+3+6+4 =
                  </Mono>
                ) : null}
                <Big size={44} color={isMain ? AMBER : PALE} style={{width: 70, textAlign: 'right', transform: `scale(${1 + (isMain ? 0.3 * bump(frame, add + 14, 16) : 0)})`}}>
                  {isMain ? frame >= add ? <Count to={37} at={add} len={14} /> : '…' : s.n}
                </Big>
              </div>
            );
          })}
          {PARTIAL.map((v, i) => {
            const s = springAt(frame, gather + i * 2, 14);
            const done = prog(frame, add - 4, 8);
            return (
              <div key={i} style={{position: 'absolute', left: interpolate(s, [0, 1], [i * 148, 700]), top: interpolate(s, [0, 1], [10, ROWS_Y + 8]), opacity: prog(frame, same + i * 2, 6) * (1 - done), transform: `scale(${1 - 0.4 * s})`}}>
                <div style={{backgroundColor: GREEN, borderRadius: 14, padding: '6px 12px', fontFamily: MONO, fontWeight: 600, fontSize: 28, color: INK, whiteSpace: 'nowrap'}}>m{i + 1} ×{v}</div>
              </div>
            );
          })}
        </div>
        <div style={{textAlign: 'center', marginTop: -40}}>
          <Badge at={crores} color={AMBER} size={58}>
            Crores of users · <span style={{opacity: prog(frame, at('घंटों', 5), 8)}}>in hours ⏱</span>
          </Badge>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 6. Takeaway ----------
const FLOW = [
  {icon: '✂', text: 'Split', key: 'बाँटो', c: AMBER},
  {icon: '⚙', text: 'Process in parallel', key: 'अलग', c: BLUE},
  {icon: 'Σ', text: 'Combine', key: 'जोड़', c: GREEN},
];
const Takeaway: React.FC = () => {
  const frame = useCurrentFrame();
  const tags = [
    {t: '🐢 Slow', a: at('धीमा', 6), c: DIM},
    {t: '✓ Reliable', a: at('भरोसेमंद', 6), c: GREEN},
    {t: '🌍 Huge scale', a: at('scale', 6), c: BLUE},
  ];
  return (
    <Segment n={6}>
      <div style={{position: 'absolute', left: 80, top: 290, width: 880, display: 'flex', flexDirection: 'column', gap: 34}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start'}}>
          <RuleHead at={segFrom(6) + 4} text="TAKEAWAY" />
          <Pop at={at('chapter', 6)}>
            <Mono size={30}>DDIA · Chapter 11</Mono>
          </Pop>
        </div>
        <RuleCard at={at('जब', 6)} label="No rush for the answer?" pick="Batch it" color={GREEN} />
        <Pop at={at('बड़े', 6)}>
          <div style={{backgroundColor: CARD, borderRadius: 24, padding: '24px 22px', display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
            {FLOW.map((f, i) => {
              const a = at(f.key, 6);
              return (
                <React.Fragment key={f.text}>
                  {i > 0 ? (
                    <div style={{fontSize: 50, color: DIM, opacity: prog(frame, a - 4, 8)}}>→</div>
                  ) : null}
                  <Pop at={a}>
                    <div style={{width: 240, height: 210, boxSizing: 'border-box', border: `4px solid ${f.c}`, borderRadius: 20, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 10, boxShadow: `0 0 ${30 * bump(frame, a + 4, 24)}px ${f.c}88`}}>
                      <div style={{fontSize: 60, color: f.c, transform: `rotate(${i === 1 ? (frame - a) * 3 : wiggle(frame, a + 4, 8)}deg)`}}>{f.icon}</div>
                      <Big size={44} style={{marginTop: 6}}>
                        {f.text}
                      </Big>
                    </div>
                  </Pop>
                </React.Fragment>
              );
            })}
          </div>
        </Pop>
        <div style={{display: 'flex', gap: 20, justifyContent: 'center', flexWrap: 'wrap'}}>
          {tags.map((t) => (
            <Badge key={t.t} at={t.a} color={t.c} size={50}>
              {t.t}
            </Badge>
          ))}
        </div>
      </div>
    </Segment>
  );
};

export const ReelCqWrappedHi: React.FC = () => (
  <R.Shell series="DDIA · CHAPTER 11" cq="wrapped" glow={[AMBER, BLUE, RED, GREEN, GREEN, AMBER, AMBER]}>
    <Hook />
    <Logged />
    <WhyNotLive />
    <Split />
    <Combine />
    <Takeaway />
    <R.Cta n={7} ask="What was your top song this year?" />
  </R.Shell>
);
