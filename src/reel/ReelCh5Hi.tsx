import React from 'react';
import {useCurrentFrame} from 'remotion';
import {MONO} from '../common';
import data from '../reel-ch5-hi.json';
import {AMBER, BLUE, Badge, Big, CARD, DIM, Frame, GREEN, INK, Mono, PALE, Pop, RED, RuleCard, RuleHead, Slot, Stagger, Step, bump, createReel, prog, springAt, wiggle} from './kit';

/** Reel · DDIA Ch5 · Add a field without breaking prod (Hinglish audio, English visuals). */
const R = createReel(data);
const {at, segFrom, segTo, Segment} = R;
export const REEL5_FRAMES = R.FRAMES;

const Server: React.FC<{v: 1 | 2; crashed?: number; label?: string; w?: number}> = ({v, crashed = 0, label, w = 160}) => {
  const col = crashed > 0.5 ? RED : v === 2 ? AMBER : BLUE;
  return (
    <div style={{width: w, height: 150, boxSizing: 'border-box', borderRadius: 22, border: `5px solid ${col}`, backgroundColor: crashed > 0.5 ? 'rgba(255,138,128,0.18)' : CARD, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{fontSize: 44}}>{crashed > 0.5 ? '💥' : '🖥'}</div>
      <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 600, color: col}}>{label ?? `v${v}`}</div>
    </div>
  );
};

// ---------- 1. Hook ----------
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const crash = at('crash');
  return (
    <Segment n={1}>
      <div style={{position: 'absolute', left: 80, top: 290, width: 880}}>
        <Pop at={at('field')}>
          <Frame label="user.proto" color={AMBER} height={316}>
            <div style={{fontFamily: MONO, fontSize: 32, lineHeight: '46px', color: PALE, whiteSpace: 'pre'}}>
              {'message User {\n  string name = 1;\n  string city = 2;\n'}
              <span style={{color: GREEN, backgroundColor: 'rgba(95,211,154,0.15)', opacity: prog(frame, at('add'))}}>{'+ string nickname = 3;'}</span>
              {'\n}'}
            </div>
          </Frame>
        </Pop>
        <div style={{marginTop: 26, height: 80}}>
          <Badge at={at('deploy')} color={GREEN} size={56}>
            🚀 Deployed
          </Badge>
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 30}}>
          {[0, 1, 2, 3, 4].map((i) => {
            const c = prog(frame, crash + i * 5, 6);
            return (
              <Pop key={i} at={at('पुराने') + i * 3}>
                <div style={{transform: `rotate(${wiggle(frame, crash + i * 5, 6, 26)}deg)`}}>
                  <Server v={1} crashed={c} label={c > 0.5 ? 'crash' : 'old'} />
                </div>
              </Pop>
            );
          })}
        </div>
        <div style={{marginTop: 60}}>
          <Big size={110}>
            <Stagger text="Why?" at={at('क्यों')} />
          </Big>
        </div>
      </div>
    </Segment>
  );
};

// ---------- 2. Rolling upgrade ----------
const Rolling: React.FC = () => {
  const frame = useCurrentFrame();
  const start = at('Rolling', 2);
  const upgraded = Math.min(3, Math.floor(Math.max(0, frame - start) / 22));
  const read = at('data', 2);
  const flow = frame >= read;
  return (
    <Segment n={2}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Big size={88}>Rolling upgrade</Big>
        <Mono style={{marginTop: 8}}>one node at a time</Mono>
        <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 40}}>
          {[0, 1, 2, 3, 4].map((i) => {
            const v2 = i < upgraded;
            const flip = bump(frame, start + (i + 1) * 22, 12);
            return (
              <Pop key={i} at={at('nodes', 2) - 20 + i * 3}>
                <div style={{transform: `scale(${1 + 0.12 * (i < 3 ? flip : 0)})`}}>
                  <Server v={v2 ? 2 : 1} />
                </div>
              </Pop>
            );
          })}
        </div>
        <svg width={880} height={150} style={{display: 'block'}}>
          {[0, 1, 2, 3, 4].map((i) => {
            const x = 80 + i * 180;
            return <line key={i} x1={x} y1={0} x2={440} y2={140} stroke={i < upgraded ? AMBER : BLUE} strokeWidth={5} strokeDasharray="14 12" strokeDashoffset={flow ? -(frame - read) * 2 : 0} opacity={prog(frame, read - 4)} />;
          })}
        </svg>
        <Pop at={read - 4} style={{display: 'flex', justifyContent: 'center'}}>
          <svg width={300} height={200} viewBox="0 0 300 200">
            <ellipse cx={150} cy={36} rx={130} ry={30} fill={CARD} stroke={GREEN} strokeWidth={6} />
            <path d="M20 36 V160 A130 30 0 0 0 280 160 V36" fill={CARD} stroke={GREEN} strokeWidth={6} />
            <ellipse cx={150} cy={36} rx={130} ry={30} fill={CARD} stroke={GREEN} strokeWidth={6} />
            <text x={150} y={120} textAnchor="middle" fontFamily={MONO} fontSize={30} fontWeight={600} fill={GREEN}>
              shared data
            </text>
          </svg>
        </Pop>
        <Slot height={140}>
          <Step from={at('कुछ', 2)} until={segTo(2)} tag="DURING A DEPLOY" text="Old and new code run together" color={AMBER} />
        </Slot>
      </div>
    </Segment>
  );
};

// ---------- 3. Both directions ----------
const V: React.FC<{v: 1 | 2}> = ({v}) => <span style={{backgroundColor: v === 1 ? BLUE : AMBER, color: INK, borderRadius: 10, padding: '2px 14px', fontFamily: MONO, fontWeight: 600, fontSize: 34}}>v{v}</span>;
const Flow: React.FC<{data: 1 | 2; code: 1 | 2; at: number}> = ({data, code, at: a}) => {
  const frame = useCurrentFrame();
  const arrow = prog(frame, a + 10, 14);
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 18, fontFamily: MONO, fontSize: 36, color: PALE}}>
      <div style={{border: `4px dashed ${DIM}`, borderRadius: 14, padding: '10px 18px', display: 'flex', gap: 12, alignItems: 'center'}}>
        data <V v={data} />
      </div>
      <div style={{fontSize: 50, color: DIM, opacity: arrow, transform: `translateX(${(1 - arrow) * -20}px)`}}>→</div>
      <div style={{border: `4px solid ${PALE}`, borderRadius: 14, padding: '10px 18px', display: 'flex', gap: 12, alignItems: 'center', opacity: arrow}}>
        code <V v={code} />
      </div>
    </div>
  );
};
const Directions: React.FC = () => {
  const back = at('Backward', 3);
  const fwd = at('Forward', 3);
  const ign = at('ignore', 3);
  return (
    <Segment n={3}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880, display: 'flex', flexDirection: 'column', gap: 30}}>
        <Big size={84}>
          <Stagger text="Compatible both ways" at={at('compatibility', 3)} color={(w) => (w === 'both' ? AMBER : undefined)} />
        </Big>
        <Pop at={back} from="left">
          <div style={{borderTop: `12px solid ${BLUE}`, backgroundColor: CARD, borderRadius: 26, padding: '26px 32px'}}>
            <Mono color={BLUE}>BACKWARD</Mono>
            <Big size={62} style={{marginTop: 6}}>
              New code reads old data
            </Big>
            <Flow data={1} code={2} at={back} />
          </div>
        </Pop>
        <Pop at={fwd} from="right">
          <div style={{borderTop: `12px solid ${AMBER}`, backgroundColor: CARD, borderRadius: 26, padding: '26px 32px'}}>
            <Mono color={AMBER}>FORWARD</Mono>
            <Big size={62} style={{marginTop: 6}}>
              Old code reads new data
            </Big>
            <Flow data={2} code={1} at={fwd} />
            <div style={{marginTop: 20, height: 70}}>
              <Badge at={ign} color={GREEN} size={46}>
                ✓ Ignore unknown fields
              </Badge>
            </div>
          </div>
        </Pop>
      </div>
    </Segment>
  );
};

// ---------- 4. Field tags ----------
const FIELDS: [string, string, string, boolean][] = [
  ['1', 'name', '"Priya"', false],
  ['2', 'city', '"Pune"', false],
  ['3', 'nickname', '"Pri"', true],
];
const Tags: React.FC = () => {
  const frame = useCurrentFrame();
  const tags = at('tags', 4);
  const num = at('number', 4);
  const old = at('पुराना', 4);
  const unknown = at('अनजान', 4);
  const skip = at('skip', 4);
  const scanY = frame >= old ? Math.min(2, (frame - old) / 14) : -1;
  return (
    <Segment n={4}>
      <div style={{position: 'absolute', left: 80, top: 270, width: 880}}>
        <Big size={96} color={AMBER}>
          Field tags
        </Big>
        <Mono style={{marginTop: 6}}>Protocol Buffers</Mono>
        <div style={{marginTop: 26}}>
          <Frame label="ENCODED RECORD (new code wrote it)" color={AMBER} height={420} glow={bump(frame, tags, 24)}>
            <div style={{position: 'relative'}}>
              {FIELDS.map(([tag, name, val, isNew], i) => {
                const s = springAt(frame, num + i * 6, 12);
                const isSkip = isNew && frame >= skip;
                const checked = !isNew && scanY >= i;
                return (
                  <div key={tag} style={{display: 'flex', alignItems: 'center', gap: 22, height: 96, opacity: Math.min(1, s * 1.5) * (isSkip ? 0.45 : 1), transform: `translateX(${(1 - s) * 60 + (isSkip ? 30 * prog(frame, skip, 12) : 0)}px)`}}>
                    <div style={{width: 120, height: 72, borderRadius: 16, backgroundColor: isNew ? AMBER : BLUE, color: INK, fontFamily: MONO, fontWeight: 600, fontSize: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${1 + 0.15 * bump(frame, tags + i * 4, 12)})`}}>
                      #{tag}
                    </div>
                    <div style={{fontFamily: MONO, fontSize: 36, color: PALE, width: 220, textDecoration: isSkip ? 'line-through' : undefined}}>{name}</div>
                    <div style={{fontFamily: MONO, fontSize: 36, color: DIM, width: 200}}>{val}</div>
                    <div style={{fontSize: 44, width: 70}}>{checked ? '✅' : isSkip ? '⏭' : isNew && frame >= unknown ? '❓' : ''}</div>
                  </div>
                );
              })}
              {scanY >= 0 && frame < skip ? <div style={{position: 'absolute', left: 0, right: 0, top: 96 * Math.min(scanY + 0.5, 2.5), height: 6, backgroundColor: BLUE, boxShadow: `0 0 20px ${BLUE}`, borderRadius: 3}} /> : null}
            </div>
          </Frame>
        </div>
        <Slot height={190}>
          <Step from={tags} until={old} tag="EACH FIELD" text="has a number, its tag" color={AMBER} />
          <Step from={old} until={skip} tag="OLD CODE READS" text="Unknown tag #3?" color={BLUE} />
          <div style={{position: 'absolute', left: 0, top: 0}}>
            <Badge at={skip} color={GREEN} size={56}>
              ⏭ Just skip it. No crash.
            </Badge>
          </div>
        </Slot>
      </div>
    </Segment>
  );
};

// ---------- 5. Rule of thumb ----------
const Rule: React.FC = () => (
  <Segment n={5}>
    <div style={{position: 'absolute', left: 80, top: 270, width: 880, display: 'flex', flexDirection: 'column', gap: 30}}>
      <RuleHead at={segFrom(5)} />
      <RuleCard at={at('optional', 5)} label="Adding a field?" pick="Optional or default" color={GREEN} pickSize={66} />
      <RuleCard at={at('हटाओ', 5)} label="Removing a field?" pick="Never reuse its tag" color={RED} pickSize={66} from="right" />
      <RuleCard at={at('type', 5)} label="Changing a type?" pick="Think twice" color={AMBER} pickSize={66} />
    </div>
  </Segment>
);

export const ReelCh5Hi: React.FC = () => (
  <R.Shell series="DDIA · CHAPTER 5" glow={[RED, AMBER, BLUE, AMBER, GREEN, AMBER]}>
    <Hook />
    <Rolling />
    <Directions />
    <Tags />
    <Rule />
    <R.Cta />
  </R.Shell>
);

