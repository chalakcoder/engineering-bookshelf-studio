import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {MONO} from '../common';
import data from '../reel-ch10-hi.json';
import {AMBER, BLUE, Badge, Big, CARD, DIM, GREEN, INK, LINE, Mono, PALE, Pop, RED, RuleCard, RuleHead, Slot, Stagger, Step, bump, clamp, createReel, prog, wiggle} from './kit';

/** Reel · DDIA Ch10 · The stale scoreboard: what linearizability forbids (Hinglish audio, English visuals). */
const R = createReel(data);
const {at, segFrom, segTo, Segment} = R;
export const REEL10_FRAMES = R.FRAMES;

/** Score screen: FINAL (green) or LIVE (red, blinking dot). */
const Score: React.FC<{final: boolean; size?: number}> = ({final, size = 1}) => {
  const frame = useCurrentFrame();
  return final ? (
    <div style={{textAlign: 'center'}}>
      <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 34 * size, color: GREEN, letterSpacing: 3}}>FINAL</div>
      <Big size={56 * size} color={PALE}>
        IND won 🏆
      </Big>
    </div>
  ) : (
    <div style={{textAlign: 'center'}}>
      <div style={{fontFamily: MONO, fontWeight: 600, fontSize: 34 * size, color: RED, letterSpacing: 3}}>
        <span style={{opacity: 0.4 + 0.6 * Math.abs(Math.sin(frame / 8))}}>●</span> LIVE
      </div>
      <Big size={56 * size} color={PALE}>
        1 ball left
      </Big>
    </div>
  );
};

const Phone: React.FC<{who: string; color: string; children: React.ReactNode; glow?: number; tilt?: number}> = ({who, color, children, glow = 0, tilt = 0}) => (
  <div style={{width: 410, height: 600, boxSizing: 'border-box', borderRadius: 54, border: `8px solid ${color}`, backgroundColor: '#0A0D14', padding: '26px 22px', display: 'flex', flexDirection: 'column', alignItems: 'center', boxShadow: `0 0 ${40 * glow}px ${color}88`, transform: `rotate(${tilt}deg)`}}>
    <div style={{width: 110, height: 14, borderRadius: 7, backgroundColor: LINE}} />
    <Big size={50} color={color} style={{marginTop: 24}}>
      {who}
    </Big>
    <div style={{flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%'}}>{children}</div>
  </div>
);

// ---------- 1. Hook ----------
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const fin = at('final');
  const refresh = at('refresh');
  const shows = at('दिखता');
  const spinning = frame >= refresh && frame < shows;
  return (
    <Segment n={1}>
      <div style={{position: 'absolute', left: 80, top: 280, width: 880}}>
        <Pop at={0}>
          <Big size={64}>
            🏏 IND vs AUS · <span style={{color: AMBER}}>last ball</span>
          </Big>
        </Pop>
        <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 40}}>
          <Pop at={at('Priya')} from="left">
            <Phone who="Priya" color={GREEN} glow={bump(frame, fin, 24)}>
              {frame >= fin ? (
                <Pop at={fin}>
                  <Score final />
                </Pop>
              ) : (
                <Score final={false} />
              )}
            </Phone>
          </Pop>
          <Pop at={at('Rahul')} from="right">
            <Phone who="Rahul" color={frame >= shows ? RED : BLUE} glow={bump(frame, shows, 24)} tilt={wiggle(frame, shows, 3)}>
              {spinning ? (
                <div style={{fontSize: 110, color: DIM, transform: `rotate(${(frame - refresh) * 14}deg)`}}>↻</div>
              ) : frame >= shows ? (
                <Pop at={shows}>
                  <Score final={false} />
                </Pop>
              ) : (
                <Mono size={34}>tap to refresh</Mono>
              )}
            </Phone>
          </Pop>
        </div>
        <div style={{height: 120, marginTop: 40, position: 'relative'}}>
          <Pop at={at('बताती')} from="left" style={{position: 'absolute', left: 120}}>
            <div style={{backgroundColor: GREEN, color: INK, borderRadius: '30px 30px 30px 6px', padding: '16px 34px'}}>
              <Big size={52} color={INK}>
                “India won!! 🎉” →
              </Big>
            </div>
          </Pop>
        </div>
        <div style={{marginTop: 30}}>
          <Badge at={at('live')} color={RED} size={76}>
            🤔 Still LIVE for Rahul?
          </Badge>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 2. Stale replica ----------
const Replica: React.FC<{name: string; final: boolean; color: string; glow?: number}> = ({name, final, color, glow = 0}) => (
  <div style={{width: 270, height: 290, boxSizing: 'border-box', borderRadius: 26, border: `6px solid ${color}`, backgroundColor: CARD, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10, boxShadow: `0 0 ${40 * glow}px ${color}88`}}>
    <Mono size={34} color={DIM}>
      🗄 {name}
    </Mono>
    <Score final={final} size={0.8} />
  </div>
);
const Stale: React.FC = () => {
  const frame = useCurrentFrame();
  const nw = at('नया', 2);
  const arrive = nw + 22;
  const rahul = at('Rahul', 2);
  const lag = at('पीछे', 2);
  const pkt = prog(frame, nw, 22);
  return (
    <Segment n={2}>
      <div style={{position: 'absolute', left: 80, top: 280, width: 880}}>
        <Big size={80}>
          <Stagger text="3 copies of the score" at={at('तीन', 2)} color={(w) => (w === '3' ? AMBER : undefined)} />
        </Big>
        <div style={{position: 'relative', height: 120, marginTop: 20}}>
          <Pop at={nw - 6} style={{position: 'absolute', left: 0, top: 20}}>
            <div style={{transform: `translate(${pkt * 0}px, ${pkt * 70}px)`, opacity: 1 - prog(frame, arrive - 4, 6), display: 'inline-block', backgroundColor: GREEN, color: INK, borderRadius: 16, padding: '8px 24px', fontFamily: MONO, fontWeight: 600, fontSize: 38}}>new score: FINAL ↓</div>
          </Pop>
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 10}}>
          {[0, 1, 2].map((i) => (
            <Pop key={i} at={at('replicas', 2) + i * 4}>
              <Replica name={`copy ${i + 1}`} final={i === 0 && frame >= arrive} color={i === 0 && frame >= arrive ? GREEN : i === 2 && frame >= rahul ? RED : BLUE} glow={i === 0 ? bump(frame, arrive, 20) : i === 2 ? bump(frame, lag, 24) : 0} />
            </Pop>
          ))}
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 24, height: 190}}>
          <Pop at={arrive + 6} style={{width: 270, textAlign: 'center'}}>
            <Big size={80} color={GREEN}>↑</Big>
            <Big size={56}>Priya</Big>
          </Pop>
          <div style={{width: 270}} />
          <Pop at={rahul} style={{width: 270, textAlign: 'center'}}>
            <Big size={80} color={RED}>↑</Big>
            <Big size={56}>Rahul</Big>
          </Pop>
        </div>
        <Slot height={140} style={{marginTop: 40}}>
          <Step from={nw} until={rahul} tag="REPLICATION LAG" text="New score reached only 1 replica" color={AMBER} />
          <Step from={rahul} until={segTo(2) + 2} tag="RAHUL'S READ" text="Hit a lagging replica → stale" color={RED} />
        </Slot>
      </div>
    </Segment>
  );
};

// ---------- 3. One copy ----------
const OneCopy: React.FC = () => {
  const frame = useCurrentFrame();
  const merge = at('जैसे', 3);
  const m = prog(frame, merge, 20);
  return (
    <Segment n={3}>
      <div style={{position: 'absolute', left: 80, top: 290, width: 880}}>
        <Big size={92} color={AMBER}>
          <Stagger text="Linearizability" at={at('Linearizability', 3)} />
        </Big>
        <Pop at={at('forbid', 3)} style={{marginTop: 14}}>
          <Big size={60}>
            forbids <span style={{color: RED}}>exactly this.</span>
          </Big>
        </Pop>
        <div style={{position: 'relative', height: 440, marginTop: 50}}>
          {[0, 1, 2].map((i) => {
            const x0 = i * 305;
            const x = interpolate(m, [0, 1], [x0, 305]);
            return (
              <div key={i} style={{position: 'absolute', left: x, top: 0, opacity: i === 1 ? 1 : 1 - m * 0.9, zIndex: i === 1 ? 2 : 1, transform: `scale(${1 + 0.4 * m})`, transformOrigin: 'top center'}}>
                <Replica name={m > 0.6 ? 'ONE copy' : `copy ${i + 1}`} final={m > 0.6} color={m > 0.6 ? GREEN : BLUE} glow={i === 1 ? bump(frame, merge + 16, 24) : 0} />
              </div>
            );
          })}
        </div>
        <Pop at={at('System', 3)} style={{marginTop: 40}}>
          <div style={{borderLeft: `14px solid ${GREEN}`, backgroundColor: CARD, borderRadius: 24, padding: '24px 34px'}}>
            <Big size={62}>
              Behave as if there's <span style={{color: GREEN}}>only ONE copy</span>
            </Big>
          </div>
        </Pop>
      </div>
    </Segment>
  );
};

// ---------- 4. The rule (recency) ----------
const Bar: React.FC<{who: string; x: number; w: number; at: number; result: React.ReactNode; color: string}> = ({who, x, w, at: a, result, color}) => {
  const frame = useCurrentFrame();
  const g = prog(frame, a, 14);
  return (
    <div style={{position: 'relative', height: 130, opacity: Math.min(1, g * 2)}}>
      <div style={{position: 'absolute', left: 0, top: 30, width: 170, fontFamily: MONO, fontWeight: 600, fontSize: 36, color: PALE}}>{who}</div>
      <div style={{position: 'absolute', left: 170 + x, top: 20, width: w * g, height: 90, borderRadius: 16, backgroundColor: color, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 38, color: INK, whiteSpace: 'nowrap'}}>
        {g > 0.8 ? result : null}
      </div>
    </div>
  );
};
const Rule: React.FC = () => {
  const frame = useCurrentFrame();
  const seen = at('देख', 4);
  const later = at('उसके', 4);
  const pr = at('Priya', 4);
  const rh = at('Rahul', 4);
  const time = at('Time', 4);
  const head = interpolate(frame, [segFrom(4), segTo(4)], [190, 820], clamp);
  return (
    <Segment n={4}>
      <div style={{position: 'absolute', left: 80, top: 280, width: 880}}>
        <Big size={88}>The rule</Big>
        <div style={{position: 'relative', marginTop: 30, backgroundColor: CARD, borderRadius: 28, padding: '26px 20px 20px', border: `4px solid ${LINE}`}}>
          <Bar who="write" x={0} w={330} at={segFrom(4)} result="score = FINAL" color={AMBER} />
          <Bar who="Priya" x={190} w={240} at={seen - 8} result="FINAL ✓" color={GREEN} />
          <Bar
            who="Rahul"
            x={430}
            w={210}
            at={later}
            result={frame >= pr ? 'FINAL ✓' : <span style={{textDecoration: 'line-through'}}>LIVE ✗</span>}
            color={frame >= pr ? GREEN : RED}
          />
          <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 16, marginLeft: 170}}>
            <div style={{flex: 1, height: 6, backgroundColor: DIM, borderRadius: 3}} />
            <Mono size={34}>time →</Mono>
          </div>
          <div style={{position: 'absolute', left: head, top: 10, bottom: 70, width: 5, backgroundColor: PALE, opacity: 0.5, borderRadius: 3}} />
        </div>
        <Slot height={150} style={{marginTop: 34}}>
          <Step from={at('जैसे', 4)} until={later} tag="ONCE ANY READ" text="sees the new value…" color={GREEN} />
          <Step from={later} until={rh} tag="EVERY LATER READ" text="must see it too (or newer)" color={AMBER} />
          <Step from={rh} until={segTo(4) + 2} tag="PRIYA SAW FINAL, SO" text="Rahul must see FINAL too" color={GREEN} />
        </Slot>
        <div style={{marginTop: 40, height: 100}}>
          <Badge at={time} color={AMBER} size={64}>
            ⏪ No going back in time
          </Badge>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 5. The price ----------
const Price: React.FC = () => (
  <Segment n={5}>
    <div style={{position: 'absolute', left: 80, top: 300, width: 880, display: 'flex', flexDirection: 'column', gap: 50}}>
      <RuleHead at={segFrom(5)} text="THE PRICE" />
      <RuleCard at={at('कीमत', 5)} label="Costs you" pick="Speed + availability" color={RED} pickSize={68} who="(when the network splits)" />
      <RuleCard at={at('Score', 5)} label="Cricket score?" pick="Stale is OK" color={AMBER} pickSize={76} from="right" />
      <RuleCard at={at('last', 5)} label="Last seat, bank balance?" pick="Must be linearizable" color={GREEN} pickSize={66} />
    </div>
  </Segment>
);

export const ReelCh10Hi: React.FC = () => (
  <R.Shell series="DDIA · CHAPTER 10" glow={[GREEN, RED, AMBER, GREEN, AMBER, AMBER]}>
    <Hook />
    <Stale />
    <OneCopy />
    <Rule />
    <Price />
    <R.Cta />
  </R.Shell>
);
