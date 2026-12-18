import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {MONO} from '../common';
import data from '../reel-ch9-hi.json';
import {AMBER, BLUE, Badge, Big, CARD, Count, DIM, Frame, GREEN, INK, LINE, Mono, PALE, Pop, RED, RuleCard, RuleHead, Slot, Stagger, Step, bump, clamp, createReel, prog, wiggle} from './kit';

/** Reel · DDIA Ch9 · The zombie leader and the fencing token (Hinglish audio, English visuals). */
const R = createReel(data);
const {at, segFrom, segTo, Segment} = R;
export const REEL9_FRAMES = R.FRAMES;

const ICE = '#9FE3FF';

/** A node card: frozen (ice + pause), zombie (red) or normal. */
const Node: React.FC<{name: string; role: string; color: string; frozen?: number; icon: string; w?: number; h?: number; glow?: number}> = ({name, role, color, frozen = 0, icon, w = 400, h = 300, glow = 0}) => {
  const frame = useCurrentFrame();
  return (
    <div style={{position: 'relative', width: w, height: h, boxSizing: 'border-box', borderRadius: 30, border: `6px solid ${color}`, backgroundColor: CARD, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', boxShadow: `0 0 ${40 * glow}px ${color}88`}}>
      <div style={{fontSize: 96, lineHeight: 1}}>{icon}</div>
      <div style={{fontFamily: MONO, fontSize: 40, fontWeight: 600, color: PALE, marginTop: 12}}>{name}</div>
      <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 600, color, marginTop: 4}}>{role}</div>
      {frozen > 0 ? (
        <div style={{position: 'absolute', inset: 0, backgroundColor: `rgba(159,227,255,${0.28 * frozen})`, display: 'flex', alignItems: 'flex-start', justifyContent: 'flex-end', padding: 16}}>
          <div style={{fontSize: 56, opacity: frozen, transform: `rotate(${Math.sin(frame / 9) * 8}deg)`}}>❄️</div>
        </div>
      ) : null}
    </div>
  );
};

// ---------- 1. Hook ----------
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const freeze = at('freeze');
  const wake = at('जागा');
  const frozen = frame < wake ? prog(frame, freeze, 10) : 1 - prog(frame, wake, 8);
  const shake = frame >= freeze && frame < wake ? Math.sin(frame * 1.7) * 3 : 0;
  return (
    <Segment n={1}>
      <div style={{position: 'absolute', left: 80, top: 290, width: 880, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <Pop at={0}>
          <Big size={100} style={{textAlign: 'center'}}>
            Frozen for <Count to={15} at={freeze} len={Math.max(10, wake - freeze - 4)} suffix=" s" style={{color: ICE}} />
          </Big>
        </Pop>
        <Pop at={at('leader')} style={{marginTop: 60}}>
          <div style={{transform: `translateX(${shake}px) rotate(${wiggle(frame, wake, 5, 24)}deg)`}}>
            <Node name="node 1" role="LEADER" color={frame >= at('zombie') ? RED : BLUE} frozen={frozen} icon={frame >= at('zombie') ? '🧟' : frame >= wake ? '😎' : '⏸️'} w={600} h={420} glow={bump(frame, at('zombie'), 24)} />
          </div>
        </Pop>
        <div style={{height: 150, marginTop: 50}}>
          <Pop at={at('लगा')}>
            <div style={{backgroundColor: PALE, color: INK, borderRadius: 30, padding: '20px 36px', position: 'relative'}}>
              <Big size={54} color={INK}>
                “I'm still the leader!”
              </Big>
            </div>
          </Pop>
        </div>
        <div style={{marginTop: 20}}>
          <Badge at={at('zombie')} color={RED} size={96}>
            Zombie leader
          </Badge>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 2. Lease + check + GC pause ----------
const CODE: [string, string][] = [
  ['if (lease.isValid()) {', 'check'],
  ['  // ⏸ GC PAUSE here', 'GC'],
  ['  storage.write(x);', ''],
  ['}', ''],
];
const Lease: React.FC = () => {
  const frame = useCurrentFrame();
  const lease = at('lease', 2);
  const check = at('check', 2);
  const pass = at('pass', 2);
  const gc = at('GC', 2);
  const left = interpolate(frame, [lease, lease + 10 * 30], [10, 0], clamp);
  return (
    <Segment n={2}>
      <div style={{position: 'absolute', left: 80, top: 280, width: 880}}>
        <Pop at={at('lock', 2)}>
          <div style={{display: 'flex', alignItems: 'center', gap: 26}}>
            <div style={{fontSize: 90}}>🔐</div>
            <div>
              <Mono color={DIM}>LOCK SERVICE GRANTS</Mono>
              <Big size={76}>
                Lease: <span style={{color: AMBER}}>10 s</span>
              </Big>
            </div>
          </div>
        </Pop>
        <Pop at={lease} style={{marginTop: 26}}>
          <div style={{height: 64, borderRadius: 32, backgroundColor: CARD, border: `4px solid ${LINE}`, overflow: 'hidden', position: 'relative'}}>
            <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${left * 10}%`, backgroundColor: left > 3 ? GREEN : RED}} />
            <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 600, fontSize: 38, color: '#fff', textShadow: '0 2px 6px #000'}}>{left.toFixed(1)} s left</div>
          </div>
        </Pop>
        <div style={{marginTop: 40}}>
          <Pop at={at('Write', 2)}>
            <Frame label="leader.js" color={BLUE} height={430}>
              {CODE.map(([line, cue], i) => {
                const isGc = cue === 'GC';
                const show = isGc ? prog(frame, gc, 8) : 1;
                const hl = (cue === 'check' && frame >= check && frame < gc) || (isGc && frame >= gc);
                return (
                  <div key={i} style={{display: 'flex', alignItems: 'center', height: 80, fontFamily: MONO, fontSize: 46, whiteSpace: 'pre', color: isGc ? ICE : PALE, opacity: show, backgroundColor: hl ? (isGc ? 'rgba(159,227,255,0.16)' : 'rgba(95,211,154,0.16)') : undefined, borderRadius: 10, transform: isGc ? `scale(${1 + 0.08 * bump(frame, gc, 16)})` : undefined, transformOrigin: 'left center'}}>
                    {line}
                    {cue === 'check' && frame >= pass ? <span style={{marginLeft: 20, color: GREEN}}>✓</span> : null}
                  </div>
                );
              })}
            </Frame>
          </Pop>
        </div>
        <Slot height={140} style={{marginTop: 60}}>
          <Step from={check} until={gc} tag="STEP 1" text="Check: lease still valid ✓" color={GREEN} />
          <Step from={gc} until={segTo(2) + 2} tag="THEN, ON THE VERY NEXT LINE" text="Thread freezes: GC pause" color={ICE} />
        </Slot>
      </div>
    </Segment>
  );
};

// ---------- 3. The zombie writes ----------
const Storage: React.FC<{children: React.ReactNode; color: string; glow?: number; shake?: number}> = ({children, color, glow = 0, shake = 0}) => (
  <div style={{border: `6px solid ${color}`, borderRadius: 30, backgroundColor: CARD, padding: '22px 30px', boxShadow: `0 0 ${40 * glow}px ${color}88`, transform: `rotate(${shake}deg)`}}>
    <Mono color={color}>🗄 STORAGE</Mono>
    {children}
  </div>
);
const Zombie: React.FC = () => {
  const frame = useCurrentFrame();
  const s = segFrom(3);
  const exp = at('expire', 3);
  const n2 = at('node', 3);
  const wake = at('जागता', 3);
  const write = at('write', 3);
  const corrupt = at('corrupt', 3);
  const paused = interpolate(frame, [s, wake], [7, 15], clamp);
  const pkt = prog(frame, write - 4, 16);
  return (
    <Segment n={3}>
      <div style={{position: 'absolute', left: 80, top: 280, width: 880}}>
        <div style={{display: 'flex', justifyContent: 'space-between'}}>
          <div style={{transform: `rotate(${wiggle(frame, wake, 5)}deg)`}}>
            <Node name="node 1" role={frame >= wake ? 'ZOMBIE' : `paused ${paused.toFixed(1)} s`} color={frame >= wake ? RED : ICE} frozen={frame < wake ? 1 : 0} icon={frame >= wake ? '🧟' : '⏸️'} w={420} h={340} glow={bump(frame, wake, 20)} />
          </div>
          <Pop at={n2 - 4} from="right">
            <Node name="node 2" role="NEW LEADER" color={GREEN} icon="👑" w={420} h={340} glow={bump(frame, n2 + 6, 24)} />
          </Pop>
        </div>
        <div style={{height: 120, marginTop: 30, position: 'relative'}}>
          <Pop at={exp} style={{position: 'absolute', left: 0, top: 0}}>
            <div style={{border: `5px solid ${RED}`, borderRadius: 18, padding: '10px 26px', color: RED, fontFamily: MONO, fontWeight: 600, fontSize: 44}}>⏰ node 1 lease EXPIRED</div>
          </Pop>
          {frame >= write - 4 ? (
            <div style={{position: 'absolute', left: 120, top: 10 + pkt * 160, opacity: 1 - prog(frame, write + 14, 6), backgroundColor: RED, color: INK, borderRadius: 14, padding: '8px 20px', fontFamily: MONO, fontWeight: 600, fontSize: 38}}>write(x)</div>
          ) : null}
        </div>
        <div style={{marginTop: 110}}>
          <Storage color={frame >= corrupt ? RED : BLUE} glow={bump(frame, corrupt, 24)} shake={wiggle(frame, corrupt, 3, 26)}>
            <div style={{fontFamily: MONO, fontSize: 40, color: PALE, marginTop: 12, lineHeight: '58px'}}>
              <div>x = “from node 2” {frame >= write + 12 ? <span style={{color: RED}}>✗</span> : null}</div>
              <div style={{color: RED, opacity: prog(frame, write + 12, 8)}}>x = “stale, from node 1”</div>
            </div>
          </Storage>
        </div>
        <div style={{marginTop: 50}}>
          <Badge at={corrupt} color={RED} size={90}>
            💥 Data corrupt!
          </Badge>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 4. Fencing token ----------
const Token: React.FC<{n: number; color: string}> = ({n, color}) => (
  <span style={{display: 'inline-block', backgroundColor: color, color: INK, borderRadius: 16, padding: '4px 18px', fontFamily: MONO, fontWeight: 600, fontSize: 44}}>#{n}</span>
);
const Fencing: React.FC = () => {
  const frame = useCurrentFrame();
  const t33 = at('thirty-three', 4);
  const t34 = at('thirty-four', 4);
  const st = at('Storage', 4);
  const wr = at('write', 4);
  const rej = at('reject', 4);
  const fly = prog(frame, wr - 10, 22);
  const bounce = frame >= rej ? Math.sin(Math.min(1, (frame - rej) / 14) * Math.PI) * -60 : 0;
  return (
    <Segment n={4}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Big size={96} color={AMBER}>
          <Stagger text="Fencing token" at={at('fencing', 4)} />
        </Big>
        <Pop at={at('Lock', 4)} style={{marginTop: 18}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 20, backgroundColor: CARD, borderRadius: 24, padding: '16px 26px'}}>
            <div style={{fontSize: 60}}>🔐</div>
            <Big size={46}>Every lease gets a bigger number</Big>
          </div>
        </Pop>
        <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 44}}>
          <Pop at={t33 - 6} from="left">
            <div style={{width: 420, borderRadius: 26, border: `5px solid ${RED}`, backgroundColor: CARD, padding: '20px 24px', boxSizing: 'border-box', textAlign: 'center'}}>
              <Big size={48}>🧟 old leader</Big>
              <div style={{marginTop: 14, transform: `scale(${1 + 0.25 * bump(frame, t33, 16)})`}}>
                <Token n={33} color={RED} />
              </div>
            </div>
          </Pop>
          <Pop at={t34 - 6} from="right">
            <div style={{width: 420, borderRadius: 26, border: `5px solid ${GREEN}`, backgroundColor: CARD, padding: '20px 24px', boxSizing: 'border-box', textAlign: 'center'}}>
              <Big size={48}>👑 new leader</Big>
              <div style={{marginTop: 14, transform: `scale(${1 + 0.25 * bump(frame, t34, 16)})`}}>
                <Token n={34} color={GREEN} />
              </div>
            </div>
          </Pop>
        </div>
        <div style={{position: 'relative', height: 190}}>
          {frame >= wr - 10 ? (
            <div style={{position: 'absolute', left: 90, top: 30 + fly * 110 + bounce, opacity: frame >= rej + 20 ? 1 - prog(frame, rej + 20, 8) : 1, display: 'flex', alignItems: 'center', gap: 12, fontFamily: MONO, fontSize: 38, color: PALE}}>
              write(x) <Token n={33} color={RED} />
            </div>
          ) : null}
        </div>
        <Pop at={st - 4}>
          <Storage color={frame >= rej ? GREEN : BLUE} glow={bump(frame, rej, 24)}>
            <div style={{display: 'flex', alignItems: 'center', gap: 20, marginTop: 12}}>
              <Big size={50}>Highest token seen:</Big>
              <Token n={34} color={GREEN} />
            </div>
          </Storage>
        </Pop>
        <div style={{marginTop: 50}}>
          <Badge at={rej} color={RED} size={80}>
            ❌ #33 REJECTED
          </Badge>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 5. Takeaway ----------
const Takeaway: React.FC = () => (
  <Segment n={5}>
    <div style={{position: 'absolute', left: 80, top: 300, width: 880, display: 'flex', flexDirection: 'column', gap: 56}}>
      <RuleHead at={segFrom(5)} text="REMEMBER" />
      <Big size={96}>
        <Stagger text="A paused node never knows it paused." at={at('Paused', 5)} color={(w) => (w === 'paused' || w === 'paused.' ? ICE : undefined)} />
      </Big>
      <RuleCard at={at('इसलिए', 5)} label="Who must check?" pick="The storage itself" color={GREEN} pickSize={80} />
      <div>
        <Badge at={at('fencing', 5)} color={AMBER} size={84}>
          That's fencing 🛡
        </Badge>
      </div>
    </div>
  </Segment>
);

export const ReelCh9Hi: React.FC = () => (
  <R.Shell series="DDIA · CHAPTER 9" glow={[RED, ICE, RED, AMBER, GREEN, AMBER]}>
    <Hook />
    <Lease />
    <Zombie />
    <Fencing />
    <Takeaway />
    <R.Cta />
  </R.Shell>
);
